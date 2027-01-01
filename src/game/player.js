// Player controller: on-foot movement, swimming, melee & gun combat, weapon
// handling and vehicle enter/exit. The Game object owns mode/state around it.
import * as THREE from 'three';
import { createCharacterRig, animateCharacter, attachWeapon, getMuzzleWorld } from './characters.js';
import { groundAt, isLand, WORLD_BOUNDS } from './constants.js';
import { clamp, damp, dampAngle } from './utils.js';

export const WEAPONS = {
  fists: { id: 'fists', name: 'FISTS', kind: 'melee', damage: 9, range: 2.0, arc: Math.PI * 0.42, rate: 0.42, auto: false },
  bat: { id: 'bat', name: 'BALL BAT', kind: 'melee', damage: 22, range: 2.55, arc: Math.PI * 0.5, rate: 0.56, auto: false },
  pistol: { id: 'pistol', name: '9MM PISTOL', kind: 'gun', damage: 25, rate: 0.27, range: 46, spread: 0.018, cone: 0.86, magSize: 12, reload: 1.2, auto: false },
  smg: { id: 'smg', name: 'VK SMG', kind: 'gun', damage: 15, rate: 0.085, range: 38, spread: 0.05, cone: 0.8, magSize: 30, reload: 1.65, auto: true },
};
export const WEAPON_ORDER = ['fists', 'bat', 'pistol', 'smg'];

const _v = new THREE.Vector3();
const _out = [];

export class Player {
  constructor(game) {
    this.game = game;
    this.rig = createCharacterRig('hero');
    game.scene.add(this.rig.root);
    this.maxHp = 100;
    this.maxArmor = 100;
    this._waterEl = document.getElementById('water-tint');
    this._swingN = 0;
    this.reset({ x: 0, z: 0, heading: Math.PI });
  }

  reset({ x = 0, z = 0, heading = Math.PI } = {}) {
    this.x = x; this.z = z; this.y = groundAt(x, z); this.heading = heading;
    this.hp = this.maxHp; this.armor = 0; this.money = 0;
    this.weapons = {
      fists: { owned: true },
      bat: { owned: true },
      pistol: { owned: false, mag: 0, reserve: 0 },
      smg: { owned: false, mag: 0, reserve: 0 },
    };
    this.currentWeapon = 'fists';
    this.reloadT = 0; this.fireCd = 0;
    this.attacking = false; this.attackT = 0; this.attackDur = 0.4; this.attackKind = 'punchR';
    this.attackHit = false; this.attackHitT = 0.17; this.attackCd = 0; this._swingWeapon = 'fists';
    this.inVehicle = null; this.state = 'alive'; this.speed = 0;
    this.vy = 0; this.onGround = true; this.swimming = false;
    this.knockX = 0; this.knockZ = 0; this.invulnT = 0; this.vehicleHitCd = 0; this.hurtT = 0;
    this.emptyToastT = 0;
    attachWeapon(this.rig, 'fists');
    this._setWaterTint(false);
    const r = this.rig.root;
    r.rotation.set(0, heading, 0);
    r.visible = true;
    this.syncRig();
  }

  _setWaterTint(on) {
    if (this._waterEl) this._waterEl.classList.toggle('on', !!on);
  }

  syncRig() {
    const r = this.rig.root;
    if (r.parent !== this.game.scene) return;
    r.position.set(this.x, this.y, this.z);
    r.rotation.y = this.heading;
    r.visible = true;
  }

  // ------------------------------ weapons ---------------------------------
  setWeapon(id) {
    if (!id || !WEAPONS[id] || !this.weapons[id] || !this.weapons[id].owned) return;
    if (this.currentWeapon === id) return;
    this.currentWeapon = id;
    this.reloadT = 0;
    this.attacking = false; this.attackT = 0;
    attachWeapon(this.rig, id);
    this.game.audio.ui();
  }

  cycleWeapon(dir = 1) {
    const i = WEAPON_ORDER.indexOf(this.currentWeapon);
    for (let k = 1; k <= WEAPON_ORDER.length; k++) {
      const id = WEAPON_ORDER[(i + dir * k + WEAPON_ORDER.length * 4) % WEAPON_ORDER.length];
      if (this.weapons[id] && this.weapons[id].owned) { this.setWeapon(id); return; }
    }
  }

  startReload() {
    const wd = WEAPONS[this.currentWeapon], st = this.weapons[this.currentWeapon];
    if (!wd || wd.kind !== 'gun' || !st) return;
    if (this.reloadT > 0 || st.mag >= wd.magSize || st.reserve <= 0) return;
    this.reloadT = wd.reload;
    this.attacking = false; this.attackT = 0;
    this.game.audio.reload();
  }

  // ------------------------------ vehicles --------------------------------
  enterVehicle(v) {
    const g = this.game;
    if (!v || v.dead || v.removed || this.inVehicle) return;
    this.inVehicle = v;
    v.kind = 'player';
    v.isPlayer = true; v.driver = 'player'; v.ai = null; v.lockPlayer = true;
    this.rig.root.visible = false;
    g.vehicles.seatRig(v, this.rig);
    this.x = v.x; this.z = v.z; this.y = v.y; this.heading = v.heading; this.speed = 0;
    this.attacking = false; this.reloadT = 0; this.swimming = false; this.onGround = true; this.vy = 0;
    this.knockX = 0; this.knockZ = 0;
    this._setWaterTint(false);
    g.audio.door(); g.audio.engineSet(true);
    document.body.classList.add('mode-vehicle');
    g.cam.resetBehind(v.heading);
  }

  exitVehicle(silent = false) {
    const g = this.game, v = this.inVehicle;
    if (!v) return;
    this.inVehicle = null;
    g.audio.engineSet(false);
    if (!silent) g.audio.door();
    // step out on the driver's side, or the other side if that is water / blocked
    const side = v.cfg.halfW + 1.15;
    const ox = Math.cos(v.heading) * side, oz = -Math.sin(v.heading) * side;
    let nx = v.x + ox, nz = v.z + oz;
    let res = g.world.colliders.resolveCircle(nx, nz, 0.42, _out);
    nx = res.x; nz = res.z;
    if (!isLand(nx, nz) || Math.hypot(nx - v.x, nz - v.z) > side + 3) {
      nx = v.x - ox; nz = v.z - oz;
      res = g.world.colliders.resolveCircle(nx, nz, 0.42, _out);
      nx = res.x; nz = res.z;
    }
    this.x = nx; this.z = nz; this.y = Math.max(groundAt(nx, nz), isLand(nx, nz) ? groundAt(nx, nz) : -1.04);
    this.heading = v.heading; this.speed = 0; this.vy = 0;
    this.onGround = isLand(nx, nz);
    g.vehicles.unseatRig(v, this.rig);
    if (this.rig.root.parent !== g.scene) g.scene.add(this.rig.root);
    this.rig.root.visible = true;
    v.driver = null; v.isPlayer = false; v.rig = null; v.lockPlayer = false;
    v.kind = 'parked';
    v.speed = 0; v.vx = 0; v.vz = 0; v.steer = 0;
    document.body.classList.remove('mode-vehicle');
    this.syncRig();
  }

  // ------------------------------ frame update ----------------------------
  update(dt) {
    const g = this.game, c = g.controls, s = c.state;
    this.invulnT = Math.max(0, this.invulnT - dt);
    this.vehicleHitCd = Math.max(0, this.vehicleHitCd - dt);
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.fireCd = Math.max(0, this.fireCd - dt);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.emptyToastT = Math.max(0, this.emptyToastT - dt);
    if (this.state === 'dead') { this._animate(dt); this.syncRig(); return; }

    // weapon switching + reload (allowed in or out of a vehicle)
    if (s.weaponIndex >= 0) this.setWeapon(WEAPON_ORDER[s.weaponIndex] || null);
    if (s.switchPressed) this.cycleWeapon(1);
    if (s.reloadPressed) this.startReload();
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        this.reloadT = 0;
        const wd = WEAPONS[this.currentWeapon], st = this.weapons[this.currentWeapon];
        if (wd && wd.kind === 'gun' && st) {
          const take = Math.min(wd.magSize - st.mag, st.reserve);
          st.mag += take; st.reserve -= take;
        }
      }
    }

    if (this.inVehicle) {
      if (s.enterPressed) { this.exitVehicle(); return; }
      this._drive(dt);
      return;
    }
    if (s.enterPressed) {
      const v = g.vehicles.nearestEnterable(this.x, this.z, 4.5);
      if (v) { this.enterVehicle(v); this._drive(dt); return; }
    }
    this._onFoot(dt);
  }

  // Called while the player is knocked out (wasted / busted) — no input.
  updateDown(dt) {
    this.invulnT = Math.max(0, this.invulnT - dt);
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.attacking = false;
    this._animate(dt);
    this.syncRig();
  }

  _drive(dt) {
    const g = this.game, v = this.inVehicle, c = g.controls;
    if (!v || v.removed) {
      this.inVehicle = null;
      document.body.classList.remove('mode-vehicle');
      g.audio.engineSet(false);
      return;
    }
    const throttle = c.getThrottle();
    const steer = c.getSteer();
    const handbrake = c.isHandbrake();
    g.vehicles.drivePlayer(v, dt, { throttle, steer, handbrake });
    // keep vehicles inside the world bounds
    const bx = clamp(v.x, WORLD_BOUNDS.minX + 8, WORLD_BOUNDS.maxX - 8);
    const bz = clamp(v.z, WORLD_BOUNDS.minZ + 8, WORLD_BOUNDS.maxZ - 8);
    if (bx !== v.x) { v.x = bx; v.vx = 0; v.speed *= 0.4; }
    if (bz !== v.z) { v.z = bz; v.vz = 0; v.speed *= 0.4; }
    this.x = v.x; this.z = v.z; this.y = v.y; this.heading = v.heading;
    this.speed = Math.abs(v.speed);
    this.swimming = false;
    if (c.state.hornPressed) g.audio.horn();
    g.audio.engineUpdate(clamp(Math.abs(v.speed) / v.cfg.maxSpeed, 0, 1) + (throttle > 0 ? 0.12 : 0), Math.abs(throttle), true);
    if (v.cfg.isBike) {
      if (this.rig.root.parent !== v.vis.group) g.vehicles.seatRig(v, this.rig);
      animateCharacter(this.rig, { mode: 'seated', weaponType: 'fists' }, dt, g.time);
      if (this.rig.shadow) this.rig.shadow.visible = false;
    } else if (this.rig.root.visible) {
      this.rig.root.visible = false;
    }
  }

  _onFoot(dt) {
    const g = this.game, c = g.controls, cam = g.cam, s = c.state;
    const mv = c.getMove();
    const fwd = cam.getForward();
    const rx = -fwd.z, rz = fwd.x;
    let mx = fwd.x * mv.y + rx * mv.x;
    let mz = fwd.z * mv.y + rz * mv.x;
    const mlen = Math.hypot(mx, mz);
    if (mlen > 1) { mx /= mlen; mz /= mlen; }
    const moving = mlen > 0.1;

    const wasSwimming = this.swimming;
    const inWater = !isLand(this.x, this.z);
    const sprint = c.isSprinting() && mv.y > 0.15 && !inWater;
    const speed = inWater ? 3.4 : sprint ? 7.2 : 4.55;

    this.x += (mx * speed + this.knockX) * dt;
    this.z += (mz * speed + this.knockZ) * dt;
    const kb = Math.exp(-6.5 * dt);
    this.knockX *= kb; this.knockZ *= kb;
    this.x = clamp(this.x, WORLD_BOUNDS.minX + 6, WORLD_BOUNDS.maxX - 6);
    this.z = clamp(this.z, WORLD_BOUNDS.minZ + 6, WORLD_BOUNDS.maxZ - 6);
    const res = g.world.colliders.resolveCircle(this.x, this.z, 0.4, _out);
    if (res.hit) { this.x = res.x; this.z = res.z; }
    this.speed = damp(this.speed, moving ? speed : 0, 12, dt);

    const wdef = WEAPONS[this.currentWeapon];
    const pressed = s.attackPressed || (c.isAttackHeld() && wdef.auto);
    if (moving && !inWater && !pressed) {
      this.heading = dampAngle(this.heading, Math.atan2(mx, mz), 11, dt);
    } else if (pressed && !inWater && wdef.kind === 'gun' && !this.attacking) {
      this.heading = Math.atan2(fwd.x, fwd.z);
    } else if (moving && !inWater) {
      this.heading = dampAngle(this.heading, Math.atan2(mx, mz), 11, dt);
    }

    // water / vertical motion
    const gy = groundAt(this.x, this.z);
    const water = !isLand(this.x, this.z);
    if (water !== wasSwimming) {
      if (water) {
        g.audio.splashIn();
        g.effects.burst(this.x, 0.2, this.z, { count: 10, color: 0xbfe8f2, speed: 3.2, life: 0.55, size: 0.7, gravity: 8 });
      } else {
        g.effects.burst(this.x, Math.max(0.25, gy + 0.2), this.z, { count: 6, color: 0xbfe8f2, speed: 2.6, life: 0.45, size: 0.6, gravity: 8 });
      }
      this._setWaterTint(water);
    }
    this.swimming = water;
    if (water) {
      const targetY = -1.04 + Math.sin(g.time * 2.1) * 0.05;
      this.y = damp(this.y, targetY, 6, dt);
      this.vy = 0; this.onGround = false;
    } else {
      if (this.onGround) {
        this.y = gy;
        if (s.jumpPressed) { this.vy = 6.4; this.onGround = false; }
      }
      if (!this.onGround) {
        this.vy -= 21 * dt;
        this.y += this.vy * dt;
        if (this.y <= gy && this.vy <= 0) { this.y = gy; this.vy = 0; this.onGround = true; }
      }
    }

    if (!this.swimming) this._handleAttack(dt, pressed, fwd);
    else { this.attacking = false; this.attackT = 0; }

    this._animate(dt);
    this.syncRig();
  }

  // ------------------------------ combat ----------------------------------
  _handleAttack(dt, pressed, fwd) {
    const g = this.game, wdef = WEAPONS[this.currentWeapon], st = this.weapons[this.currentWeapon];
    // progress an in-flight melee swing / shot animation
    if (this.attacking) {
      this.attackT += dt;
      if (wdef.kind === 'melee' && !this.attackHit && this.attackT >= this.attackHitT) {
        this.attackHit = true;
        this._applyMelee(WEAPONS[this._swingWeapon] || wdef);
      }
      if (this.attackT >= this.attackDur) { this.attacking = false; this.attackT = 0; }
    }
    if (wdef.kind === 'melee') {
      if (pressed && this.attackCd <= 0 && !this.attacking) this._swing(wdef, fwd);
      return;
    }
    // guns
    if (this.reloadT > 0 || this.fireCd > 0) return;
    if (!pressed) return;
    if (st.mag <= 0) {
      if (st.reserve > 0) this.startReload();
      else {
        g.audio.empty();
        if (this.emptyToastT <= 0) {
          this.emptyToastT = 1.6;
          g.ui.toast('Out of ammo — visit AmmoNation', 'bad', 1800);
        }
      }
      return;
    }
    this._shoot(wdef, st, fwd);
  }

  _swing(wdef, fwd) {
    const g = this.game;
    if (fwd) this.heading = Math.atan2(fwd.x, fwd.z);
    this._swingWeapon = wdef.id;
    this.attackDur = wdef.rate;
    this.attackHitT = wdef.rate * 0.42;
    this.attackT = 0; this.attackHit = false; this.attacking = true;
    this.attackCd = wdef.rate * 1.04;
    this.attackKind = wdef.id === 'bat' ? 'swing' : ['punchR', 'punchL', 'kick'][(this._swingN = (this._swingN + 1) % 3)];
    g.audio.swing();
  }

  _applyMelee(wdef) {
    const g = this.game;
    const hits = g.actors.melee(this.x, this.z, this.heading, wdef.range, wdef.arc);
    let hitAny = false;
    for (const a of hits.slice(0, 3)) {
      g.actors.damage(a, wdef.damage, { type: 'player', x: this.x, z: this.z, knock: wdef.id === 'bat' ? 5 : 3 });
      g.effects.burst(a.x, 1.1, a.z, { count: 5, color: 0xffd27a, speed: 3, life: 0.28, size: 0.5 });
      hitAny = true;
    }
    if (hitAny) {
      g.audio.punch(wdef.id === 'bat');
      g.cam.addShake(wdef.id === 'bat' ? 0.16 : 0.07);
      g.ui.burstText?.(this.x, 1.7, this.z, 'HIT');
    }
  }

  _shoot(wdef, st, fwd) {
    const g = this.game;
    let ax = fwd.x, az = fwd.z;
    const target = g.actors.findAimTarget(this.x, this.z, ax, az, wdef.range, wdef.cone);
    let targetActor = null;
    if (target) {
      const dx = target.x - this.x, dz = target.z - this.z, d = Math.hypot(dx, dz) || 1;
      const wall = g.world.colliders.rayBoxes(this.x, this.z, dx / d, dz / d, d);
      if (wall >= d - 0.5) {
        ax = dx / d; az = dz / d; targetActor = target;
        this.heading = Math.atan2(ax, az);
      }
    }
    if (!targetActor) this.heading = Math.atan2(fwd.x, fwd.z);
    // spread
    if (wdef.spread) {
      const a = (Math.random() - 0.5) * 2 * wdef.spread;
      const ca = Math.cos(a), sa = Math.sin(a);
      const nx = ax * ca - az * sa, nz = ax * sa + az * ca;
      ax = nx; az = nz;
    }
    const wallD = g.world.colliders.rayBoxes(this.x, this.z, ax, az, wdef.range);
    let hitD = wallD, hitActor = null;
    if (targetActor) {
      const dx = targetActor.x - this.x, dz = targetActor.z - this.z;
      const along = dx * ax + dz * az;
      const perp = Math.abs(dx * az - dz * ax);
      if (along > 0 && along < hitD && perp < 1.15 + along * 0.03) { hitD = along; hitActor = targetActor; }
    }
    if (!hitActor) {
      const rh = g.actors.raycast(this.x, this.z, ax, az, hitD);
      if (rh) { hitActor = rh.actor; hitD = rh.t; }
    }
    this.rig.root.updateMatrixWorld(true);
    const muzzle = getMuzzleWorld(this.rig, _v);
    const ex = this.x + ax * hitD, ez = this.z + az * hitD;
    const ey = hitActor ? 1.15 : 1.05;
    g.effects.tracer(muzzle.x, muzzle.y, muzzle.z, ex, ey, ez, 0xffe2a0, 0.06);
    g.effects.muzzle(muzzle.x, muzzle.y, muzzle.z, ax, az);
    g.audio.shot(wdef.id); g.audio.shell();
    g.cam.addShake(wdef.id === 'smg' ? 0.06 : 0.13);
    st.mag--;
    this.fireCd = wdef.rate;
    this.attackKind = 'shoot'; this.attackT = 0; this.attackDur = Math.min(0.15, wdef.rate * 0.9);
    this.attackHit = true; this.attacking = true;
    if (hitActor) {
      g.actors.damage(hitActor, wdef.damage, { type: 'player', x: this.x, z: this.z, knock: wdef.id === 'smg' ? 2 : 4 });
      g.effects.burst(ex, ey, ez, { count: 5, color: 0xff6b5a, speed: 2.6, life: 0.3, size: 0.5 });
    } else if (wallD < wdef.range) {
      g.effects.sparks(ex, 1.2, ez, 0xffd27a);
    }
    g.scare(this.x + ax * 6, this.z + az * 6, 18);
  }

  _animate(dt) {
    const g = this.game;
    let mode = 'idle';
    if (this.state === 'dead') mode = 'dead';
    else if (this.swimming) mode = 'swim';
    else if (!this.onGround) mode = this.vy > 0.4 ? 'jump' : 'fall';
    else if (this.speed > 5.4) mode = 'run';
    else if (this.speed > 0.35) mode = 'walk';
    animateCharacter(this.rig, {
      mode, speed: this.speed, weaponType: this.currentWeapon,
      attacking: this.attacking, attackT: this.attackT, attackDur: this.attackDur,
      attackKind: this.attackKind, hurtT: this.hurtT,
    }, dt, g.time);
  }
}
