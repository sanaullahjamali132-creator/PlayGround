// Pedestrians, gang thugs and police officers. Low-poly rigs with procedural
// animation, sidewalk patrols, panic AI, melee & ranged combat.
import * as THREE from 'three';
import {
  createCharacterRig, animateCharacter, attachWeapon, getMuzzleWorld, pedOutfit, thugOutfit,
} from './characters.js';
import {
  groundAt, blockCenter, blockIndexAt, blockBounds, sidewalkCorner, GRID_ROADS, isLand, zoneAt,
} from './constants.js';
import { clamp, damp, dampAngle, wrapAngle, mulberry32, pick } from './utils.js';

const _out = [];
const _v = new THREE.Vector3(), _v2 = new THREE.Vector3();
const BLOCK_I = [0, 1, 2, 3, 4, 5, 6, 7];

export class ActorManager {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.list = [];
    this.nextId = 1;
    this.rng = mulberry32(99173);
    this.pedTarget = 16;
    this.spawnTimer = 0;
    this.copLeaveT = 0;
  }

  setQuality(q) {
    this.pedTarget = q === 'low' ? 9 : q === 'high' ? 22 : 16;
  }

  // ------------------------------ spawning --------------------------------
  _baseActor(rig, faction, x, z, heading) {
    return {
      id: this.nextId++, faction, rig, x, z, y: groundAt(x, z), heading, speed: 0, hp: 40, maxHp: 40,
      state: 'walk', attackCd: 0, attackT: 0, attackDur: 0.45, attackKind: 'punchR', attackHit: false, attacking: false,
      hurtT: 0, deadT: 0, knockX: 0, knockZ: 0, armed: 'fists', gunCd: 0.6, aggro: false, boss: false, missionActor: false,
      blockI: 0, blockJ: 0, corner: 0, tx: 0, tz: 0, idleT: 0, fleeT: 0, fleeX: 0, fleeZ: 0, arrestT: 0, homeX: x, homeZ: z,
      voiceT: 1 + Math.random() * 3, stride: 1.3 + this.rng() * 0.35, removed: false, lookT: 0,
    };
  }

  spawnPed(px, pz, minDist = 46, maxDist = 96) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const bi = Math.floor(this.rng() * 8), bj = Math.floor(this.rng() * 8);
      const c = Math.floor(this.rng() * 4);
      const p = sidewalkCorner(bi, bj, c);
      const d = Math.hypot(p.x - px, p.z - pz);
      if (d < minDist || d > maxDist) continue;
      // avoid spawning inside the player's view bubble on top of vehicles
      const rig = createCharacterRig(pedOutfit(Math.floor(this.rng() * 10)));
      this.scene.add(rig.root);
      const a = this._baseActor(rig, 'ped', p.x, p.z, 0);
      a.blockI = bi; a.blockJ = bj; a.corner = c; a.hp = a.maxHp = 34;
      const nc = (c + 1) % 4;
      const nt = sidewalkCorner(bi, bj, nc);
      a.tx = nt.x; a.tz = nt.z;
      a.heading = Math.atan2(nt.x - p.x, nt.z - p.z);
      a.speed = a.stride;
      this.list.push(a);
      return a;
    }
    return null;
  }

  spawnThug(x, z, { gun = false, boss = false, mission = false, hp = null, heading = 0, scatter = 0 } = {}) {
    if (scatter) { x += (this.rng() - 0.5) * scatter; z += (this.rng() - 0.5) * scatter; }
    const rig = createCharacterRig(thugOutfit(Math.floor(this.rng() * 3)));
    this.scene.add(rig.root);
    const a = this._baseActor(rig, 'thug', x, z, heading);
    a.hostile = true; a.aggro = true; a.missionActor = mission;
    a.armed = gun ? (boss ? 'smg' : 'pistol') : (this.rng() < 0.22 ? 'bat' : 'fists');
    if (boss) { a.armed = 'smg'; a.boss = true; a.hp = a.maxHp = hp || 190; }
    else { a.hp = a.maxHp = hp || 62; }
    attachWeapon(rig, a.armed);
    a.state = 'idle'; a.idleT = 0.2 + this.rng() * 0.8;
    this.list.push(a);
    return a;
  }

  spawnCop(x, z, { gun = true, boss = false } = {}) {
    const rig = createCharacterRig('cop');
    this.scene.add(rig.root);
    const a = this._baseActor(rig, 'cop', x, z, 0);
    a.hostile = true; a.aggro = true; a.armed = gun ? 'pistol' : 'fists';
    attachWeapon(rig, a.armed || 'fists');
    a.hp = a.maxHp = boss ? 110 : 58;
    a.state = 'chase';
    this.list.push(a);
    return a;
  }

  removeActor(a) {
    if (a.removed) return;
    a.removed = true;
    this.scene.remove(a.rig.root);
    const i = this.list.indexOf(a);
    if (i >= 0) this.list.splice(i, 1);
  }

  countAlive(faction, missionOnly = false) {
    let n = 0;
    for (const a of this.list) if (!a.removed && a.faction === faction && !a.dead && (!missionOnly || a.missionActor)) n++;
    return n;
  }

  count(faction, includeDead = false) {
    let n = 0;
    for (const a of this.list) if (!a.removed && a.faction === faction && (includeDead || !a.dead)) n++;
    return n;
  }

  clearFaction(faction, missionOnly = false) {
    for (const a of [...this.list]) {
      if (a.faction !== faction) continue;
      if (missionOnly && !a.missionActor) continue;
      this.removeActor(a);
    }
  }

  clearMissionActors() {
    for (const a of [...this.list]) if (a.missionActor) this.removeActor(a);
  }

  // Legacy alias used across the game.
  clearCops() { this.clearFaction('cop'); }

  // ------------------------------ events -----------------------------------
  damage(a, amount, src = {}) {
    if (a.dead || a.removed) return false;
    a.hp -= amount;
    a.hurtT = 0.28;
    if (src.x !== undefined) {
      const dx = a.x - src.x, dz = a.z - src.z, d = Math.hypot(dx, dz) || 1;
      a.knockX += (dx / d) * (src.knock ?? 2.2);
      a.knockZ += (dz / d) * (src.knock ?? 2.2);
    }
    if (a.hp <= 0) {
      this._kill(a, src);
      return true;
    }
    if (src.type === 'player' || src.type === 'vehicle') {
      // nearby peds panic
      if (a.faction === 'ped') {
        a.state = 'flee'; a.fleeT = 7; a.fleeX = src.x ?? this.game.player.x; a.fleeZ = src.z ?? this.game.player.z;
      }
      if (a.faction === 'thug') { a.aggro = true; a.state = 'chase'; }
      if (a.faction === 'cop') { a.aggro = true; a.state = 'chase'; }
    }
    return false;
  }

  _kill(a, src = {}) {
    a.dead = true; a.state = 'dead'; a.deadT = 16; a.hp = 0; a.attackT = 0; a.attacking = false;
    a.rig.shadow && (a.rig.shadow.visible = true);
    if (a.rig.weapon) { a.rig.foreR.remove(a.rig.weapon); a.rig.weapon = null; }
    this.game.onActorKilled(a, src);
  }

  scare(x, z, radius) {
    const r2 = radius * radius;
    for (const a of this.list) {
      if (a.dead || a.faction !== 'ped') continue;
      if ((a.x - x) ** 2 + (a.z - z) ** 2 < r2) {
        a.state = 'flee'; a.fleeT = 5 + this.rng() * 3; a.fleeX = x; a.fleeZ = z;
      }
    }
  }

  // ------------------------------ queries ----------------------------------
  raycast(ox, oz, dx, dz, maxDist, opts = {}) {
    let best = null, bestT = maxDist;
    const skipFaction = opts.skipFaction || null;
    for (const a of this.list) {
      if (a.dead || a.removed) continue;
      if (skipFaction && a.faction === skipFaction) continue;
      const cx = a.x - ox, cz = a.z - oz;
      const t = cx * dx + cz * dz;
      if (t < 0.3 || t > bestT) continue;
      const px = cx - dx * t, pz = cz - dz * t;
      if (px * px + pz * pz > 0.46 * 0.46) continue;
      bestT = t; best = a;
    }
    return best ? { actor: best, t: bestT } : null;
  }

  // Best auto-aim target for the player's gun within a cone.
  findAimTarget(ox, oz, dx, dz, maxDist, cosCone = 0.82) {
    let best = null, bestScore = -Infinity;
    for (const a of this.list) {
      if (a.dead || a.removed) continue;
      const cx = a.x - ox, cz = a.z - oz;
      const d = Math.hypot(cx, cz);
      if (d < 0.8 || d > maxDist) continue;
      const c = (cx * dx + cz * dz) / d;
      if (c < cosCone) continue;
      // prefer hostiles & close targets
      const hostile = a.faction !== 'ped' ? 1 : 0;
      const score = c * 2 + hostile * 0.9 - d * 0.028 + (a.hostile ? 0.4 : 0);
      if (score > bestScore) { bestScore = score; best = a; }
    }
    return best;
  }

  melee(x, z, heading, range, arc) {
    const hits = [];
    const fx = Math.sin(heading), fz = Math.cos(heading);
    for (const a of this.list) {
      if (a.dead || a.removed) continue;
      const cx = a.x - x, cz = a.z - z;
      const d = Math.hypot(cx, cz);
      if (d > range + 0.35) continue;
      if (d > 0.5) {
        const c = (cx * fx + cz * fz) / d;
        if (c < Math.cos(arc)) continue;
      }
      hits.push({ a, d });
    }
    hits.sort((p, q) => p.d - q.d);
    return hits.map((h) => h.a);
  }

  // ------------------------------ per-frame update --------------------------
  update(dt, time) {
    const g = this.game, p = g.player;
    // ----- pedestrian population management
    if (g.mode !== 'multiplayer' || g.mpAllowWorld) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnTimer = 0.35;
        let peds = 0;
        for (const a of this.list) if (a.faction === 'ped' && !a.dead) peds++;
        if (peds < this.pedTarget) this.spawnPed(p.x, p.z);
      }
      // remove far pedestrians
      for (const a of [...this.list]) {
        if (a.dead || a.faction !== 'ped') continue;
        if (Math.hypot(a.x - p.x, a.z - p.z) > 135) this.removeActor(a);
      }
    }

    const wanted = g.wanted || 0;
    for (const a of [...this.list]) {
      if (a.removed) continue;
      const dxp = p.x - a.x, dzp = p.z - a.z;
      const distP = Math.hypot(dxp, dzp);
      a.attackCd = Math.max(0, a.attackCd - dt);
      a.gunCd = Math.max(0, a.gunCd - dt);
      a.hurtT = Math.max(0, a.hurtT - dt);
      a.voiceT -= dt;
      if (a.dead) {
        a.deadT -= dt;
        animateCharacter(a.rig, { mode: 'dead' }, dt, time);
        a.rig.root.position.set(a.x, a.y, a.z);
        a.rig.root.rotation.y = a.heading;
        if (a.deadT <= 0) this.removeActor(a);
        continue;
      }

      let vx = 0, vz = 0, animMode = 'idle', animSpeed = 0, moveSpeed = 0;
      let desiredHeading = a.heading, wantMove = false;

      if (a.faction === 'ped') {
        if (a.state === 'flee') {
          a.fleeT -= dt;
          const fx = a.x - a.fleeX, fz = a.z - a.fleeZ;
          const fl = Math.hypot(fx, fz) || 1;
          // add a bit of tangential jitter so they fan out
          const jitter = Math.sin(a.id * 12.9 + time * 1.3) * 0.5;
          const nx = fx / fl, nz = fz / fl;
          let mx = nx - nz * jitter, mz = nz + nx * jitter;
          const ml = Math.hypot(mx, mz) || 1; mx /= ml; mz /= ml;
          vx = mx * 4.4; vz = mz * 4.4; wantMove = true; moveSpeed = 4.4;
          desiredHeading = Math.atan2(mx, mz);
          animMode = 'run'; animSpeed = 4.4;
          if (a.voiceT <= 0) { a.voiceT = 4 + this.rng() * 4; if (distP < 30) g.audio.punch(false); }
          if (a.fleeT <= 0) {
            // settle onto the nearest sidewalk loop
            const bi = clamp(Math.round((a.x + 320) / 80), 0, 7), bj = clamp(Math.round((a.z + 320) / 80), 0, 7);
            a.blockI = bi; a.blockJ = bj; a.corner = Math.floor(this.rng() * 4);
            const nt = sidewalkCorner(bi, bj, (a.corner + 1) % 4);
            a.tx = nt.x; a.tz = nt.z; a.state = 'walk';
          }
        } else {
          const tx = a.tx - a.x, tz = a.tz - a.z;
          const td = Math.hypot(tx, tz);
          if (td < 0.8) {
            a.corner = (a.corner + 1) % 4;
            const nt = sidewalkCorner(a.blockI, a.blockJ, (a.corner + 1) % 4);
            a.tx = nt.x; a.tz = nt.z;
          } else {
            vx = (tx / td) * a.stride; vz = (tz / td) * a.stride; wantMove = true; moveSpeed = a.stride;
            desiredHeading = Math.atan2(tx, tz);
            animMode = 'walk'; animSpeed = a.stride;
          }
          // dodge very fast vehicles bearing down on them
          for (const v of g.vehicles.list) {
            if (v.remote || Math.abs(v.speed) < 6) continue;
            const rx = a.x - v.x, rz = a.z - v.z;
            const dd = rx * rx + rz * rz;
            if (dd < 70) {
              const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
              const ahead = (a.x - v.x) * fx + (a.z - v.z) * fz;
              if (ahead > 0 && ahead < 11 && Math.abs(rx * fz - rz * fx) < 1.8) {
                a.state = 'flee'; a.fleeT = 2.2; a.fleeX = v.x + fx * 6; a.fleeZ = v.z + fz * 6;
              }
            }
          }
        }
      } else {
        // ------------------------------------------------ thugs & cops
        const hostile = a.faction === 'thug' || (a.faction === 'cop');
        if (a.faction === 'cop' && wanted <= 0) {
          // heat is off — hang around briefly then leave
          a.aggro = false;
          a.state = 'idle';
        }
        // decide aggro
        const aggroRange = a.faction === 'thug' ? (a.missionActor ? 38 : 22) : 120;
        if (!a.aggro && distP < aggroRange) { a.aggro = true; a.state = 'chase'; }
        if (a.faction === 'cop' && wanted > 0) a.aggro = true;

        if (a.aggro && (wanted > 0 || a.faction === 'thug' || a.missionActor)) {
          a.state = 'chase';
          const armedGun = a.armed === 'pistol' || a.armed === 'smg';
          const meleeRange = 1.65;
          const gunRange = a.faction === 'cop' ? (wanted >= 2 ? 15 : 0) : (a.armed === 'smg' ? 16 : 13);
          const attackRange = armedGun ? Math.max(meleeRange, gunRange * 0.72) : meleeRange;

          if (a.attackT > 0) {
            // mid-swing: apply damage once at the hit frame
            a.attackT += dt;
            if (!a.attackHit && a.attackT >= 0.2) {
              a.attackHit = true;
              if (a.faction === 'cop') {
                if (distP < 2.3 && !p.inVehicle && p.state !== 'dead') {
                  if ((wanted <= 1 || a.armed === 'fists') && p.speed < 2.6) { g.busted(); }
                  else g.hurtPlayer(7, 'cop');
                }
              } else if (distP < 2.25 && !p.inVehicle && p.state !== 'dead') {
                g.hurtPlayer(a.boss ? 15 : 9, 'thug');
              }
            }
            if (a.attackT >= a.attackDur) { a.attackT = 0; a.attacking = false; a.attackCd = 0.55 + this.rng() * 0.3; }
          } else {
            // movement & attack decisions
            const canShoot = armedGun && gunRange > 0;
            const wantShoot = canShoot && distP < gunRange && distP > 3.0;
            if (wantShoot) {
              // hold position, face player, shoot
              desiredHeading = Math.atan2(dxp, dzp);
              a.heading = dampAngle(a.heading, desiredHeading, 8, dt);
              if (a.gunCd <= 0 && p.state !== 'dead') {
                a.gunCd = (a.armed === 'smg' ? 0.32 : 1.05) + this.rng() * 0.35;
                this._shoot(a, p);
              }
              if (distP < 4.2) { // back off a little
                vx = -(dxp / (distP || 1)) * 2.2; vz = -(dzp / (distP || 1)) * 2.2; wantMove = true; moveSpeed = 2.2; animMode = 'walk'; animSpeed = 2.2;
              }
            } else if (distP > attackRange) {
              const sp = a.boss ? 4.4 : 4.7;
              vx = (dxp / (distP || 1)) * sp; vz = (dzp / (distP || 1)) * sp; wantMove = true; moveSpeed = sp;
              animMode = 'run'; animSpeed = sp; desiredHeading = Math.atan2(dxp, dzp);
            } else {
              // in range: melee swing (cops with guns at wanted>=2 keep their distance & shoot)
              desiredHeading = Math.atan2(dxp, dzp);
              a.heading = dampAngle(a.heading, desiredHeading, 10, dt);
              if (a.attackCd <= 0) {
                const kind = !armedGun || Math.random() < 0.6 ? pick(this.rng, ['punchR', 'punchL', 'kick']) : 'swing';
                a.attackKind = kind; a.attackDur = kind === 'kick' ? 0.5 : 0.42; a.attackT = 0.001; a.attackHit = false; a.attacking = true;
                g.audio.swing();
              }
            }
          }
        } else {
          // idle at home / waiting for heat to return
          a.idleT += dt;
          a.heading += Math.sin(time * 0.6 + a.id) * 0.2 * dt;
        }
        // cops give up & despawn when heat is gone
        if (a.faction === 'cop' && wanted <= 0) {
          a.leaveT = (a.leaveT || 0) + dt;
          if (a.leaveT > 7 || distP > 120) { this.removeActor(a); continue; }
        } else a.leaveT = 0;
      }

      // ----- knockback
      if (Math.abs(a.knockX) + Math.abs(a.knockZ) > 0.05) {
        vx += a.knockX; vz += a.knockZ;
        const k = Math.exp(-7 * dt); a.knockX *= k; a.knockZ *= k;
        wantMove = true;
        if (animMode === 'idle') { animMode = 'walk'; animSpeed = Math.hypot(vx, vz); }
      }
      if (wantMove) {
        a.heading = dampAngle(a.heading, desiredHeading, 9, dt);
        a.x += vx * dt; a.z += vz * dt;
        // world bounds & collisions
        a.x = clamp(a.x, -385, 835); a.z = clamp(a.z, -405, 425);
        const res = g.world.colliders.resolveCircle(a.x, a.z, 0.36, _out);
        if (res.hit) { a.x = res.x; a.z = res.z; }
        // keep out of water
        if (!isLand(a.x, a.z)) { a.x -= vx * dt; a.z -= vz * dt; if (a.faction === 'ped') { a.state = 'flee'; a.fleeT = 1; a.fleeX = a.x + (a.x - p.x); a.fleeZ = a.z + (a.z - p.z); } }
        a.speed = damp(a.speed, moveSpeed, 10, dt);
      } else a.speed = damp(a.speed, 0, 10, dt);
      a.y = damp(a.y, groundAt(a.x, a.z), 16, dt);

      // ----- animate
      const anim = {
        mode: animMode, speed: animSpeed, weaponType: a.armed, attacking: a.attacking, attackT: a.attackT,
        attackDur: a.attackDur, attackKind: a.attackKind, hurtT: a.hurtT,
      };
      animateCharacter(a.rig, anim, dt, time);
      a.rig.root.position.set(a.x, a.y, a.z);
      a.rig.root.rotation.y = a.heading;
    }

    // ----- vehicles running people over
    if (g.mode !== 'multiplayer' || g.mpAllowWorld) {
      for (const v of g.vehicles.list) {
        if (v.remote || v.removed) continue;
        const sp = Math.hypot(v.vx, v.vz);
        if (sp < 3.2) continue;
        const reach = v.cfg.radius * 0.86;
        for (const a of [...this.list]) {
          if (a.dead || a.removed) continue;
          const dx = a.x - v.x, dz = a.z - v.z;
          if (dx * dx + dz * dz > reach * reach) continue;
          // don't let cops' own cars run over cops constantly; allow everything else
          if (v.driver === 'cop' && a.faction === 'cop') continue;
          const src = { type: v.isPlayer ? 'player' : 'vehicle', x: v.x, z: v.z, knock: 6 + sp * 0.4, vehicle: v };
          this.scare(a.x, a.z, 14);
          this.damage(a, sp * 6.5, src);
          // push the body out of the car
          const d = Math.hypot(dx, dz) || 1;
          a.x += (dx / d) * (reach - d + 0.6); a.z += (dz / d) * (reach - d + 0.6);
          a.knockX += (v.vx / Math.max(1, sp)) * 5; a.knockZ += (v.vz / Math.max(1, sp)) * 5;
        }
      }
    }
  }

  _shoot(a, p) {
    const g = this.game;
    const ox = a.x, oz = a.z;
    const dx = p.x - ox, dz = p.z - oz;
    const d = Math.hypot(dx, dz) || 1;
    getMuzzleWorld(a.rig, _v);
    const range = a.armed === 'smg' ? 22 : 17;
    // accuracy: closer = more likely to hit; moving player is harder to hit
    const pHit = clamp(0.72 - d * 0.022 - (p.speed > 4 ? 0.14 : 0) - (p.inVehicle ? 0.08 : 0), 0.16, 0.68);
    const hit = this.rng() < pHit;
    let tx, ty, tz;
    if (hit && !p.inVehicle) { tx = p.x; ty = p.y + 1.1; tz = p.z; }
    else if (hit && p.inVehicle) { tx = p.x; ty = p.y + 1.1; tz = p.z; }
    else {
      const side = (this.rng() - 0.5) * 2.6;
      const dist = Math.min(range, d + (this.rng() - 0.3) * 3);
      tx = ox + (dx / d) * dist + (-dz / d) * side; ty = 0.9 + this.rng() * 0.8; tz = oz + (dz / d) * dist + (dx / d) * side;
    }
    g.effects.tracer(_v.x, _v.y, _v.z, tx, ty, tz, 0xffd27a, 0.06);
    g.audio.shot(a.armed === 'smg' ? 'smg' : 'pistol');
    g.effects.muzzle(_v.x, _v.y, _v.z, dx / d, dz / d);
    g.scare(a.x, a.z, 16);
    if (hit) {
      g.hurtPlayer(a.armed === 'smg' ? 6 : 9, a.faction);
    } else {
      // near miss spark? leave
    }
  }
}
