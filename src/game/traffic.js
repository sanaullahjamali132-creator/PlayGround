// Vehicles: arcade physics, AI traffic on the city grid, countryside path
// traffic, mission chasers, police cruisers and enter/exit handling.
import * as THREE from 'three';
import { createVehicleVisual, getVehicleConfig, updateWheels, updateSiren } from './vehicles.js';
import { groundAt, surfaceAt, isLand, GRID_ROADS } from './constants.js';
import { clamp, damp, wrapAngle, mulberry32, pick } from './utils.js';

const G = GRID_ROADS;
const LAST = G.length - 1;
const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // +Z, +X, -Z, -X
const LANE = 3.9;
const OFFS = [[-LANE, 0], [0, LANE], [LANE, 0], [0, -LANE]];

const CAR_COLORS = [0x2a6b9c, 0xb83a2e, 0x3e4852, 0xe5dfd2, 0x6d3d8c, 0x2f7d55, 0xd8a62d, 0x8a8f96, 0x1c9a93, 0xdd6a2c, 0x33475c, 0x9a3b52, 0x4a6f8a];
const TRAFFIC_TYPES = ['sedan', 'sedan', 'sedan', 'taxi', 'van', 'sports', 'bike', 'van'];

const _out = [];

export class VehicleManager {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.list = [];
    this.byId = new Map();
    this.nextId = 1;
    this.trafficTimer = 0;
    this.countryTimer = 0;
    this.sirenT = 0;
    this.rng = mulberry32(4242);
    this.trafficTarget = 10;
    this.countryTarget = 2;
    this.lastChaseHonk = 0;
  }

  setQuality(q) {
    this.trafficTarget = q === 'low' ? 6 : q === 'high' ? 16 : 10;
    this.countryTarget = q === 'low' ? 1 : 2;
  }

  createVehicle({ type = 'sedan', color = 0xb83a2e, name, x = 0, z = 0, heading = 0, kind = 'parked', id = null, hp, sirenColor = 0xf2f0e8 }) {
    const cfg = getVehicleConfig(type);
    const col = type === 'police' ? sirenColor : color;
    const vis = createVehicleVisual(type, col, name);
    this.scene.add(vis.group);
    const v = {
      id: id || this.nextId++, type, cfg, vis, name: name || cfg.label, color: col,
      x, z, y: groundAt(x, z), heading, speed: 0, vx: 0, vz: 0, steer: 0,
      driver: null, rig: null, ai: null, kind, hp: hp ?? (cfg.mass * 110 + 40), maxHp: hp ?? (cfg.mass * 110 + 40),
      dead: false, burnT: 0, isPlayer: false, remote: false, sirenOn: false, crashCd: 0, hornCd: 0,
      smokeT: 0, seatLocked: false, lockPlayer: false,
    };
    if (kind === 'parked') v.hp = v.maxHp = 250;
    vis.group.position.set(x, v.y, z);
    vis.group.rotation.y = heading;
    this.list.push(v);
    this.byId.set(v.id, v);
    return v;
  }

  spawnParked(parked) {
    for (const p of parked) {
      const v = this.createVehicle({ type: p.type, color: p.color, name: p.name, x: p.x, z: p.z, heading: p.heading, kind: 'parked' });
      v.hp = v.maxHp = 300;
    }
  }

  remove(v) {
    if (!v || v.removed) return;
    v.removed = true;
    const i = this.list.indexOf(v);
    if (i >= 0) this.list.splice(i, 1);
    this.byId.delete(v.id);
    if (v.rig && v.rig.root.parent === v.vis.group) v.vis.group.remove(v.rig.root);
    this.scene.remove(v.vis.group);
    if (v.vis.wheels) v.vis.wheels.dispose?.();
  }

  // Spawn the mission vehicle for "Wrong Cargo" (exempt from grand-theft heat).
  spawnMissionVehicle({ type = 'van', color = 0xf0e4c8, name = 'Hauler Van', x = 0, z = 0, heading = 0 } = {}) {
    const v = this.createVehicle({ type, color, name, x, z, heading, kind: 'parked' });
    v.missionVehicle = true;
    v.hp = v.maxHp = 460;
    return v;
  }

  // Remove all non-parked, non-remote vehicles (used when resetting a mode).
  // Mission vehicles are cleaned up too, even if they were left parked.
  clearTransient() {
    for (const v of [...this.list]) {
      if (v.remote) continue;
      if (v.kind === 'parked' && !v.missionVehicle) continue;
      this.remove(v);
    }
  }

  /** Attach a character rig to a vehicle seat (only visible on bikes / open vehicles). */
  seatRig(v, rig) {
    v.rig = rig;
    rig.root.visible = false;
    rig.root.rotation.set(0, 0, 0);
    if (v.cfg.isBike && rig.root.parent !== v.vis.group) {
      v.vis.group.add(rig.root);
      rig.root.position.set(0, v.cfg.seatY - 0.21, -0.18);
      rig.root.visible = true;
    }
  }

  unseatRig(v, rig) {
    if (!rig) return;
    if (rig.root.parent === v.vis.group) v.vis.group.remove(rig.root);
    rig.root.visible = true;
    rig.root.rotation.set(0, 0, 0);
    rig.root.position.set(0, 0, 0);
    if (rig.shadow) rig.shadow.visible = true;
    v.rig = null;
  }

  // ------------------------------ nearest ---------------------------------
  nearestEnterable(x, z, maxDist = 4.2, exclude = null) {
    let best = null, bestD = Infinity;
    for (const v of this.list) {
      if (v.dead || v.removed || v.remote || v === exclude) continue;
      if (v.lockPlayer) continue;
      const d = Math.hypot(v.x - x, v.z - z) - v.cfg.radius * 0.55;
      if (d < maxDist && d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  // ------------------------------ spawning --------------------------------
  spawnTrafficAt(x, z, heading, type, dir = 0, kind = 'traffic') {
    const color = pick(this.rng, CAR_COLORS);
    const cfg = getVehicleConfig(type);
    const v = this.createVehicle({ type, color, x, z, heading, kind, name: cfg.label });
    return v;
  }

  _spawnGridTraffic(px, pz, kind = 'traffic', colorOverride = null) {
    for (let attempt = 0; attempt < 14; attempt++) {
      const ix = Math.floor(this.rng() * G.length), iz = Math.floor(this.rng() * G.length);
      const cx = G[ix], cz = G[iz];
      const d = Math.hypot(cx - px, cz - pz);
      if (kind === 'traffic' && (d < 62 || d > 125)) continue;
      const dir = Math.floor(this.rng() * 4);
      const off = OFFS[dir], dv = DIRS[dir];
      // choose a target intersection that exists in the grid
      let nix = ix + dv[0], niz = iz + dv[1];
      if (nix < 0 || nix > LAST || niz < 0 || niz > LAST) {
        nix = ix - dv[0]; niz = iz - dv[1];
        if (nix < 0 || nix > LAST || niz < 0 || niz > LAST) continue;
      }
      const along = 5 + this.rng() * 10;
      const x = cx + off[0] + dv[0] * along, z = cz + off[1] + dv[1] * along;
      let blocked = false;
      for (const o of this.list) { if ((o.x - x) ** 2 + (o.z - z) ** 2 < 36) { blocked = true; break; } }
      if (blocked) continue;
      const type = kind === 'police' ? 'police' : pick(this.rng, TRAFFIC_TYPES);
      const color = kind === 'police' ? 0xf2f0e8 : (colorOverride ?? pick(this.rng, CAR_COLORS));
      const aiDir = (nix === ix + dv[0] && niz === iz + dv[1]) ? dir : (dir + 2) % 4;
      const v = this.createVehicle({ type, color, x, z, heading: Math.atan2(DIRS[aiDir][0], DIRS[aiDir][1]), kind });
      v.driver = 'ai';
      v.ai = {
        mode: kind === 'police' ? 'patrol' : 'grid', ix, iz, dir: aiDir, tix: nix, tiz: niz,
        cruise: 7.5 + this.rng() * 4.5, blockedT: 0, honkT: 2 + this.rng() * 4, idle: 0,
        baseSpeed: 0.62 + this.rng() * 0.25,
      };
      v.speed = v.ai.cruise * 0.6;
      v.vx = Math.sin(v.heading) * v.speed; v.vz = Math.cos(v.heading) * v.speed;
      return v;
    }
    return null;
  }

  spawnCop(px, pz, minDist = 70, maxDist = 130) {
    for (let attempt = 0; attempt < 16; attempt++) {
      const ix = Math.floor(this.rng() * G.length), iz = Math.floor(this.rng() * G.length);
      const cx = G[ix], cz = G[iz];
      const d = Math.hypot(cx - px, cz - pz);
      if (d < minDist || d > maxDist) continue;
      const dir = Math.floor(this.rng() * 4);
      const dv = DIRS[dir];
      const x = cx + OFFS[dir][0] - dv[0] * 8, z = cz + OFFS[dir][1] - dv[1] * 8;
      let blocked = false;
      for (const o of this.list) { if ((o.x - x) ** 2 + (o.z - z) ** 2 < 49) { blocked = true; break; } }
      if (blocked) continue;
      const v = this.createVehicle({ type: 'police', x, z, heading: Math.atan2(dv[0], dv[1]), kind: 'police' });
      v.driver = 'cop';
      v.ai = { mode: 'chase', stopDist: 10, exitDone: false, maxSpeed: 20, cruise: 17, chaseT: 0 };
      return v;
    }
    return null;
  }

  /** Spawns a hostile car that chases (and rams) the player. */
  spawnChaser(x, z, heading, { color = 0x5a2020, type = 'sedan', maxSpeed = 24, kind = 'chaser', gun = false } = {}) {
    const v = this.createVehicle({ type, color, x, z, heading, kind });
    v.driver = 'chaser';
    v.ai = { mode: 'chase', stopDist: 6.5, exitDone: false, maxSpeed, cruise: maxSpeed, gun, chaseT: 0 };
    v.speed = 9;
    return v;
  }

  _countryRoute() {
    // three simple countryside routes starting on the bridge road heading east
    const r = this.rng();
    if (r < 0.45) return [[436, 3.9], [756, 3.9]];
    if (r < 0.72) return [[436, 3.9], [650, 3.9], [666.1, 8.5], [666.1, 226]];
    return [[436, 3.9], [650, 3.9], [673.9, 1.5], [673.9, -226]];
  }

  spawnCountryCar(px, pz) {
    const path = this._countryRoute();
    const x = path[0][0], z = path[0][1];
    for (const o of this.list) { if ((o.x - x) ** 2 + (o.z - z) ** 2 < 110) return null; }
    const type = pick(this.rng, ['sedan', 'van', 'sports', 'taxi']);
    const v = this.createVehicle({ type, color: pick(this.rng, CAR_COLORS), x, z, heading: Math.PI / 2, kind: 'traffic' });
    v.driver = 'ai';
    v.ai = { mode: 'path', path, wp: 1, cruise: 11 + this.rng() * 4, blockedT: 0, honkT: 5, idle: 0, baseSpeed: 0.8 };
    v.speed = 8;
    return v;
  }

  // ------------------------------ AI steering ------------------------------
  _aiTarget(v) {
    const ai = v.ai, dv = DIRS[ai.dir], off = OFFS[ai.dir];
    if (ai.mode === 'path') {
      const p = ai.path[Math.min(ai.wp, ai.path.length - 1)];
      return { x: p[0], z: p[1] };
    }
    return { x: G[ai.tix] + off[0], z: G[ai.tiz] + off[1] };
  }

  _gridAdvance(v) {
    const ai = v.ai;
    ai.ix = ai.tix; ai.iz = ai.tiz;
    const options = [];
    const order = [ai.dir, (ai.dir + 3) % 4, (ai.dir + 1) % 4]; // straight, right, left
    const weights = [0.5, 0.27, 0.23];
    for (let k = 0; k < 3; k++) {
      const d = order[k], n = DIRS[d];
      const nx = ai.ix + n[0], nz = ai.iz + n[1];
      if (nx >= 0 && nx <= LAST && nz >= 0 && nz <= LAST) options.push({ d, nx, nz, w: weights[k] });
    }
    if (!options.length) { ai.dir = (ai.dir + 2) % 4; ai.tix = ai.ix + DIRS[ai.dir][0]; ai.tiz = ai.iz + DIRS[ai.dir][1]; return; }
    let r = this.rng() * options.reduce((s, o) => s + o.w, 0);
    let chosen = options[0];
    for (const o of options) { if (r < o.w) { chosen = o; break; } r -= o.w; }
    ai.dir = chosen.d; ai.tix = chosen.nx; ai.tiz = chosen.nz;
  }

  _updateAI(v, dt, px, pz, pSpeed) {
    const ai = v.ai, cfg = v.cfg;
    if (ai.mode === 'chase' || ai.mode === 'patrol') {
      this._updateChaseAI(v, dt, px, pz, pSpeed);
      return;
    }
    // ---- waypoint / grid driving
    const T = this._aiTarget(v);
    const dx = T.x - v.x, dz = T.z - v.z;
    const dist = Math.hypot(dx, dz);
    if (ai.mode === 'grid' && dist < 3.4) this._gridAdvance(v);
    else if (ai.mode === 'path' && dist < 4.2) {
      ai.wp++;
      if (ai.wp >= ai.path.length) { this._despawnFar(v); return; }
    }
    const T2 = this._aiTarget(v);
    const desired = Math.atan2(T2.x - v.x, T2.z - v.z);
    const diff = wrapAngle(desired - v.heading);
    const maxTurn = (cfg.steerRate * 0.8 + 0.5) * dt;
    v.heading += clamp(diff, -maxTurn, maxTurn);
    v.steer = clamp(diff * 1.6, -1, 1);
    let targetSpeed = ai.cruise;
    if (Math.abs(diff) > 0.35) targetSpeed = Math.min(targetSpeed, 5.2);
    if (Math.abs(diff) > 0.9) targetSpeed = Math.min(targetSpeed, 3.4);
    // look ahead for obstacles
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    let blockDist = Infinity;
    const aheadMax = 6 + v.speed * 0.62;
    for (const o of this.list) {
      if (o === v || o.removed) continue;
      const rx = o.x - v.x, rz = o.z - v.z;
      const ahead = rx * fx + rz * fz;
      if (ahead <= 0 || ahead > aheadMax) continue;
      const lat = Math.abs(rx * fz - rz * fx);
      if (lat < (o.cfg.halfW + cfg.halfW + 0.45)) { blockDist = Math.min(blockDist, ahead); }
    }
    // stop for the player on foot / in a car in front
    {
      const rx = px - v.x, rz = pz - v.z;
      const ahead = rx * fx + rz * fz;
      if (ahead > 0 && ahead < aheadMax && Math.abs(rx * fz - rz * fx) < 1.6) blockDist = Math.min(blockDist, ahead);
    }
    if (blockDist < Infinity) {
      targetSpeed = Math.min(targetSpeed, Math.max(0, (blockDist - 3.2) * 1.5));
      if (blockDist < 5 && v.speed < 1.5) {
        ai.blockedT += dt;
        if (ai.blockedT > ai.honkT) { ai.blockedT = 0; ai.honkT = 4 + this.rng() * 7; if ((v.x - px) ** 2 + (v.z - pz) ** 2 < 3600) this.game.audio.horn(); }
      }
    } else ai.blockedT = 0;
    // accelerate / brake
    if (v.speed < targetSpeed) v.speed = Math.min(targetSpeed, v.speed + cfg.accel * 0.5 * dt);
    else v.speed = Math.max(targetSpeed, v.speed - cfg.brake * 0.42 * dt);
    // integrate (no drift for AI)
    const offroad = !['road', 'lot'].includes(surfaceAt(v.x, v.z));
    if (offroad) v.speed = Math.min(v.speed, 6);
    v.vx = fx * v.speed; v.vz = fz * v.speed;
    v.x += v.vx * dt; v.z += v.vz * dt;
    if (v.x < -336 || v.x > 782 || v.z < -350 || v.z > 300 && v.x < 400) { this._despawnFar(v); }
  }

  _updateChaseAI(v, dt, px, pz, pSpeed) {
    const ai = v.ai, cfg = v.cfg;
    const dx = px - v.x, dz = pz - v.z;
    const dist = Math.hypot(dx, dz);
    ai.chaseT += dt;
    if (ai.mode === 'patrol') {
      // police patrol: drive on the grid until the player has heat
      const wanted = this.game.wanted || 0;
      if (wanted <= 0) {
        // simple loop: follow grid lanes toward the next intersection target
        if (!ai.ix) { ai.ix = 4; ai.iz = 4; ai.dir = 1; ai.tix = 5; ai.tiz = 4; }
        const T = { x: G[ai.tix] + OFFS[ai.dir][0], z: G[ai.tiz] + OFFS[ai.dir][1] };
        const ddx = T.x - v.x, ddz = T.z - v.z;
        if (Math.hypot(ddx, ddz) < 3.4) {
          ai.ix = ai.tix; ai.iz = ai.tiz;
          const opts = [ai.dir, (ai.dir + 3) % 4, (ai.dir + 1) % 4].filter((d) => {
            const nx = ai.ix + DIRS[d][0], nz = ai.iz + DIRS[d][1];
            return nx >= 0 && nx <= LAST && nz >= 0 && nz <= LAST;
          });
          ai.dir = opts.length ? opts[Math.floor(this.rng() * opts.length)] : (ai.dir + 2) % 4;
          ai.tix = ai.ix + DIRS[ai.dir][0]; ai.tiz = ai.iz + DIRS[ai.dir][1];
        }
        const desired = Math.atan2(T.x - v.x, T.z - v.z);
        v.heading += clamp(wrapAngle(desired - v.heading), -2 * dt, 2 * dt);
        v.steer = clamp(wrapAngle(desired - v.heading) * 1.5, -1, 1);
        const ts = 9;
        v.speed += clamp(ts - v.speed, -cfg.brake * 0.5 * dt, cfg.accel * 0.5 * dt);
        v.vx = Math.sin(v.heading) * v.speed; v.vz = Math.cos(v.heading) * v.speed;
        v.x += v.vx * dt; v.z += v.vz * dt;
        return;
      }
      // heat is on: switch to chase
      ai.mode = 'chase'; ai.stopDist = 9.5; ai.exitDone = false; ai.maxSpeed = 19 + wanted * 1.6; ai.cruise = ai.maxSpeed;
    }
    // ---- chase: steer straight at the target
    const desired = Math.atan2(dx, dz);
    const diff = wrapAngle(desired - v.heading);
    const maxTurn = (cfg.steerRate * 0.95 + 0.7) * dt + Math.min(1, ai.chaseT) * 0.002;
    v.heading += clamp(diff, -maxTurn, maxTurn);
    v.steer = clamp(diff * 1.8, -1, 1);
    let targetSpeed = ai.maxSpeed;
    if (Math.abs(diff) > 0.5) targetSpeed = Math.min(targetSpeed, 7);
    // ramming or stopping based on kind
    let stopDist = ai.stopDist ?? 6.5;
    if (ai.mode === 'chase' && v.kind === 'chaser') stopDist = Math.max(2.6, 2.5 + v.speed * 0.22);
    if (dist < stopDist) targetSpeed = 0;
    else if (dist < stopDist + 8) targetSpeed = Math.min(targetSpeed, (dist - stopDist) * 1.8);
    // avoid piling into buildings: if very close & moving, steer around by checking a point ahead
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    const hitD = this.game.world.colliders.rayBoxes(v.x, v.z, fx, fz, 5 + v.speed * 0.25);
    if (hitD < 5 + v.speed * 0.25) {
      // ray intersected a building; veer to whichever side is clearer
      const leftD = this.game.world.colliders.rayBoxes(v.x, v.z, Math.sin(v.heading - 0.7), Math.cos(v.heading - 0.7), 14);
      const rightD = this.game.world.colliders.rayBoxes(v.x, v.z, Math.sin(v.heading + 0.7), Math.cos(v.heading + 0.7), 14);
      v.heading += (leftD > rightD ? -1 : 1) * 2.4 * dt;
      targetSpeed = Math.min(targetSpeed, 5.5);
    }
    if (v.speed < targetSpeed) v.speed = Math.min(targetSpeed, v.speed + cfg.accel * 0.78 * dt);
    else v.speed = Math.max(targetSpeed, v.speed - cfg.brake * 0.8 * dt);
    v.vx = fx * v.speed; v.vz = fz * v.speed;
    v.x += v.vx * dt; v.z += v.vz * dt;
    // far away and not needed → clean up
    if (dist > 230 && v.kind !== 'police') this._despawnFar(v);
  }

  _despawnFar(v) {
    if (v.driver === 'player' || v.isPlayer) return;
    this.remove(v);
  }

  // ------------------------------ player driving ---------------------------
  drivePlayer(v, dt, inp) {
    const cfg = v.cfg;
    const fwdX = Math.sin(v.heading), fwdZ = Math.cos(v.heading);
    const surf = surfaceAt(v.x, v.z);
    const inWater = !isLand(v.x, v.z);
    const offroad = surf === 'sand' || surf === 'grass';
    const throttle = inWater ? 0 : inp.throttle;
    let accel = 0;
    if (throttle > 0.04) {
      if (v.speed < -0.4) accel = cfg.brake * throttle;
      else accel = cfg.accel * throttle * (1 - clamp(v.speed / cfg.maxSpeed, 0, 1) * 0.82);
    } else if (throttle < -0.04) {
      if (v.speed > 0.4) accel = cfg.brake * throttle; // brake
      else accel = cfg.accel * 0.62 * throttle * (1 - clamp(-v.speed / cfg.reverse, 0, 1) * 0.85);
    } else {
      accel = -Math.sign(v.speed) * Math.min(Math.abs(v.speed), 2.4 * dt / Math.max(dt, 0.001));
      accel = -Math.sign(v.speed) * 2.4;
    }
    if (inp.handbrake) accel -= Math.sign(v.speed) * cfg.brake * 0.75;
    if (inWater) { accel = -v.speed * 3.2; }
    v.speed += accel * dt;
    // rolling resistance / off-road drag
    const roll = (offroad ? 2.6 : 0.55) + Math.abs(v.speed) * 0.045;
    v.speed -= Math.sign(v.speed) * Math.min(Math.abs(v.speed), roll * dt);
    const maxAllowed = inWater ? 1.5 : cfg.maxSpeed * (offroad ? 0.74 : 1);
    v.speed = clamp(v.speed, -cfg.reverse * 0.8, maxAllowed);

    v.steer = damp(v.steer, inp.steer, 8, dt);
    const spdN = clamp(Math.abs(v.speed) / cfg.maxSpeed, 0, 1);
    const steerAuthority = clamp(Math.abs(v.speed) / 6.5, 0, 1) * (1 - spdN * 0.38);
    const dir = v.speed >= 0 ? 1 : -1;
    v.heading += v.steer * cfg.steerRate * steerAuthority * dir * dt * (inp.handbrake ? 1.3 : 1);

    const nfx = Math.sin(v.heading), nfz = Math.cos(v.heading);
    const grip = inp.handbrake ? cfg.grip * 0.26 : cfg.grip * (offroad ? 0.7 : 1);
    const k = 1 - Math.exp(-grip * dt);
    v.vx += (nfx * v.speed - v.vx) * k;
    v.vz += (nfz * v.speed - v.vz) * k;
    v.x += v.vx * dt; v.z += v.vz * dt;
    const dx = nfx, dz = nfz;

    // ----- static collision (front / middle / rear probes)
    const halfL = cfg.halfL, r = cfg.halfW + 0.1;
    let impact = 0, hnx = 0, hnz = 0;
    for (const s of [0.74, 0.1, -0.72]) {
      const px = v.x + dx * halfL * s, pz = v.z + dz * halfL * s;
      const res = this.game.world.colliders.resolveCircle(px, pz, r, _out);
      if (res.hit) {
        v.x += res.x - px; v.z += res.z - pz;
        const vn = v.vx * res.nx + v.vz * res.nz;
        if (vn < 0) {
          v.vx -= res.nx * vn * 1.25; v.vz -= res.nz * vn * 1.25;
          impact = Math.max(impact, -vn); hnx = res.nx; hnz = res.nz;
        }
      }
    }
    if (impact > 0.5) {
      const headOn = -(dx * hnx + dz * hnz) > 0.55;
      if (impact > 6 && headOn) v.speed = -Math.sign(v.speed) * Math.min(Math.abs(v.speed) * 0.28, 5);
      else v.speed *= 0.72;
      if (v.crashCd <= 0 && impact > 2.2) {
        v.crashCd = 0.28;
        this._damage(v, Math.min(40, impact * 1.15), true);
        if (Math.abs(v.x - this.game.player.x) + Math.abs(v.z - this.game.player.z) < 60) {
          this.game.audio.crash(clamp(impact / 12, 0.35, 1.2));
          this.game.cam.addShake(clamp(impact * 0.035, 0.08, 0.55));
          this.game.effects.sparks(v.x + dx * halfL * 0.8 + hnx * r, 0.9, v.z + dz * halfL * 0.8 + hnz * r, 0xffc060);
        }
      }
    }
    this._finalize(v, dt, inp);
  }

  _finalize(v, dt, inp) {
    // ground height & water
    const gy = groundAt(v.x, v.z);
    const inWater = !isLand(v.x, v.z);
    const targetY = inWater ? -0.34 : gy;
    v.y = damp(v.y, targetY, inWater ? 3 : 14, dt);
    if (inWater && Math.abs(v.speed) > 2 && Math.random() < dt * 8) this.game.effects.burst(v.x, 0.1, v.z, { count: 2, color: 0xbfe8f2, speed: 2.2, life: 0.5, size: 0.6, gravity: 7 });
    // visuals
    updateWheels(v.vis, dt, v.speed, v.steer);
    const cfg = v.cfg;
    const lean = cfg.isBike ? clamp(-v.steer * clamp(Math.abs(v.speed) / cfg.maxSpeed, 0, 1) * 0.55, -0.6, 0.6) : clamp(v.steer * clamp(Math.abs(v.speed) / cfg.maxSpeed, 0, 1) * 0.055, -0.08, 0.08);
    v.vis.group.position.set(v.x, v.y, v.z);
    v.vis.group.rotation.y = v.heading;
    v.vis.lean = damp(v.vis.lean, lean, 8, dt);
    v.vis.group.rotation.z = v.vis.lean;
    // damage smoke / fire
    if (v.hp < v.maxHp * 0.35 && !v.dead) {
      v.smokeT -= dt;
      if (v.smokeT <= 0) {
        v.smokeT = v.hp < v.maxHp * 0.15 ? 0.07 : 0.22;
        const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
        if (v.hp < v.maxHp * 0.15) this.game.effects.fire(v.x + fx * cfg.halfL * 0.6, v.y + 1.0, v.z + fz * cfg.halfL * 0.6);
        this.game.effects.smoke(v.x + fx * cfg.halfL * 0.6, v.y + 1.2, v.z + fz * cfg.halfL * 0.6, v.hp < v.maxHp * 0.15);
      }
    }
    // burning wreck countdown
    if (v.dead) {
      v.burnT -= dt;
      v.smokeT -= dt;
      if (v.smokeT <= 0) { v.smokeT = 0.06; const fx = Math.sin(v.heading), fz = Math.cos(v.heading); this.game.effects.fire(v.x + fx * cfg.halfL * 0.5, v.y + 1.0, v.z + fz * cfg.halfL * 0.5); this.game.effects.smoke(v.x + fx * cfg.halfL * 0.5, v.y + 1.5, v.z + fz * cfg.halfL * 0.5, true); }
      if (v.burnT <= 0) this._explode(v);
    }
    if (v.sirenOn) updateSiren(v.vis, true, this.game.time);
    else if (v.vis.sirenRed) updateSiren(v.vis, false, 0);
  }

  _damage(v, amount, fromPlayer = false) {
    if (v.dead) return;
    v.hp -= amount;
    if (v.hp <= 0) {
      v.hp = 0; v.dead = true; v.burnT = 3.2; v.speed = 0;
      if (v.driver === 'player') this.game.onPlayerVehicleWrecked(v);
    }
  }

  _explode(v) {
    const { x, z, y } = v;
    this.game.effects.burst(x, y + 1.2, z, { count: 22, color: 0xff8a2a, speed: 9, life: 0.75, size: 1.9, gravity: 3, drag: 1.2, up: 0.8 });
    this.game.effects.burst(x, y + 1.0, z, { count: 8, color: 0x555a60, speed: 5, life: 1.6, size: 2.6, gravity: -1.5, drag: 1.4, up: 1.5 });
    const pd = Math.hypot(this.game.player.x - x, this.game.player.z - z);
    if (pd < 90) { this.game.audio.explosion(); this.game.cam.addShake(clamp(0.9 - pd / 60, 0.1, 0.9)); }
    this.game.onVehicleExploded(v);
    if (v.driver === 'player') this.game.onPlayerVehicleWrecked(v);
    this.remove(v);
  }

  // ------------------------------ main update ------------------------------
  update(dt, time) {
    const g = this.game;
    const p = g.player;
    const pv = p.inVehicle;
    const px = p.x, pz = p.z;
    this.sirenT += dt;

    // spawn management
    if (g.mode !== 'multiplayer') {
      this.trafficTimer -= dt;
      if (this.trafficTimer <= 0) {
        this.trafficTimer = 0.9;
        let city = 0;
        for (const v of this.list) if (v.kind === 'traffic' && v.ai && v.ai.mode === 'grid') city++;
        if (city < this.trafficTarget) this._spawnGridTraffic(px, pz, 'traffic');
      }
      if (px > 320) {
        this.countryTimer -= dt;
        if (this.countryTimer <= 0) {
          this.countryTimer = 2.4;
          let n = 0;
          for (const v of this.list) if (v.ai && v.ai.mode === 'path') n++;
          if (n < this.countryTarget) this.spawnCountryCar(px, pz);
        }
      }
    }

    // find police siren state
    let sirenNear = false;

    for (let i = this.list.length - 1; i >= 0; i--) {
      const v = this.list[i];
      if (v.removed) continue;
      if (v.remote) continue; // driven by network snapshots
      v.crashCd = Math.max(0, v.crashCd - dt);
      if (v.dead) { this._finalize(v, dt, null); continue; }
      if (v.isPlayer) {
        // physics handled in drivePlayer each frame; nothing else here
        continue;
      }
      if (v.ai) {
        const d2 = (v.x - px) ** 2 + (v.z - pz) ** 2;
        if (d2 > 260 * 260 && v.kind !== 'police') { this._despawnFar(v); continue; }
        if (d2 < 190 * 190) this._updateAI(v, dt, px, pz, pv ? Math.abs(pv.speed) : 0);
        // integrate visuals
        const gy = groundAt(v.x, v.z);
        v.y = damp(v.y, isLand(v.x, v.z) ? gy : -0.34, 10, dt);
        // police lights + siren
        if (v.kind === 'police') {
          const chase = v.ai.mode === 'chase';
          v.sirenOn = chase || (g.wanted || 0) > 0;
          if (v.sirenOn && d2 < 75 * 75) sirenNear = true;
        }
        updateWheels(v.vis, dt, v.speed, v.steer);
        v.vis.group.position.set(v.x, v.y, v.z);
        v.vis.group.rotation.y = v.heading;
        v.vis.lean = damp(v.vis.lean, v.cfg.isBike ? -v.steer * 0.3 : -v.steer * clamp(v.speed / 20, 0, 1) * 0.04, 6, dt);
        v.vis.group.rotation.z = v.vis.lean;
        if (v.sirenOn) updateSiren(v.vis, true, time + v.id * 0.13);
        else if (v.vis.sirenRed) updateSiren(v.vis, false, 0);
        // AI car damage smoke
        if (v.hp < v.maxHp * 0.3) {
          v.smokeT -= dt;
          if (v.smokeT <= 0) { v.smokeT = 0.3; this.effectsSmoke(v); }
        }
      } else {
        // parked or stationary: keep on the ground
        if (v.kind === 'parked') { v.vis.group.position.y = groundAt(v.x, v.z); }
      }
    }

    // police siren audio (only when wanted or chasing nearby)
    g.audio.sirenSet(sirenNear && g.state === 'playing');

    // vehicle ↔ vehicle collisions
    this._collideVehicles(dt);

    // player-on-foot vs parked/moving vehicles
    if (!pv) {
      for (const v of this.list) {
        if (v.remote) continue;
        const dx = p.x - v.x, dz = p.z - v.z;
        const rr = v.cfg.radius + 0.42;
        const d2 = dx * dx + dz * dz;
        if (d2 > rr * rr || d2 < 1e-6) continue;
        const d = Math.sqrt(d2);
        const sp = Math.hypot(v.vx, v.vz);
        if (sp > 4.2 && p.y < v.y + 1.8) {
          // run over
          if ((p.vehicleHitCd || 0) <= 0) {
            p.vehicleHitCd = 0.7;
            const dmg = clamp(sp * 2.1, 10, 62);
            g.hurtPlayer(dmg, 'vehicle');
            p.knockX = (dx / d) * sp * 0.55; p.knockZ = (dz / d) * sp * 0.55;
            g.audio.crash(0.8);
          }
        } else if (sp < 4.2) {
          // solid standing vehicle: push player out
          const push = rr - d;
          p.x += (dx / d) * push; p.z += (dz / d) * push;
        }
      }
    }
  }

  effectsSmoke(v) {
    const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
    this.game.effects.smoke(v.x + fx * v.cfg.halfL * 0.5, v.y + 1.1, v.z + fz * v.cfg.halfL * 0.5, v.hp < v.maxHp * 0.12);
    if (v.hp < v.maxHp * 0.12) this.game.effects.fire(v.x + fx * v.cfg.halfL * 0.5, v.y + 0.9, v.z + fz * v.cfg.halfL * 0.5);
  }

  _collideVehicles(dt) {
    const list = this.list;
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      if (a.removed || a.remote) continue;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j];
        if (b.removed || b.remote) continue;
        const dx = b.x - a.x, dz = b.z - a.z;
        const rr = a.cfg.radius + b.cfg.radius;
        const d2 = dx * dx + dz * dz;
        if (d2 >= rr * rr || d2 < 1e-6) continue;
        const d = Math.sqrt(d2);
        const nx = dx / d, nz = dz / d;
        const overlap = rr - d;
        const ma = a.cfg.mass, mb = b.cfg.mass, sum = ma + mb;
        const pushA = overlap * (mb / sum), pushB = overlap * (ma / sum);
        const aStatic = !a.isPlayer && !a.ai;
        const bStatic = !b.isPlayer && !b.ai;
        if (!aStatic) { a.x -= nx * pushA * (bStatic ? 1 : 0.85); a.z -= nz * pushA * (bStatic ? 1 : 0.85); }
        if (!bStatic) { b.x += nx * pushB * (aStatic ? 1 : 0.85); b.z += nz * pushB * (aStatic ? 1 : 0.85); }
        const rel = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
        if (rel < 0) {
          const imp = -rel;
          const jImp = imp * 0.9;
          if (!aStatic) { a.vx -= nx * jImp * (mb / sum) * 1.4; a.vz -= nz * jImp * (mb / sum) * 1.4; }
          if (!bStatic) { b.vx += nx * jImp * (ma / sum) * 1.4; b.vz += nz * jImp * (ma / sum) * 1.4; }
          if (imp > 3) {
            const midX = a.x + nx * a.cfg.radius, midZ = a.z + nz * a.cfg.radius;
            // translate velocity impulse into forward speed change for player/AI cars
            for (const [v, sgn] of [[a, -1], [b, 1]]) {
              if (v.isPlayer || (v.ai && !v.dead)) {
                const fx = Math.sin(v.heading), fz = Math.cos(v.heading);
                const dv = (v.vx * fx + v.vz * fz) - v.speed;
                v.speed += dv * 0.9;
              }
              if (imp > 6 && (v.isPlayer || Math.random() < 0.5)) this._damage(v, Math.min(38, imp * 0.95));
            }
            if (a.isPlayer || b.isPlayer) {
              this.game.audio.crash(clamp(imp / 14, 0.35, 1.2));
              this.game.cam.addShake(clamp(imp * 0.03, 0.06, 0.5));
              this.game.effects.sparks(midX, 0.85, midZ, 0xffc060);
            }
            const pv = a.isPlayer ? a : b.isPlayer ? b : null;
            if (pv && a.dead === false) {
              // player ramming an AI car in a cop chase is fine; hitting parked cars lightly raises no heat
            }
          }
        }
      }
    }
  }

  // ------------------------------ remote vehicles --------------------------
  getRemote(id) {
    let v = this.byId.get(id);
    if (v && v.remote) return v;
    return null;
  }

  setRemoteVehicle(id, data) {
    // data: {type,color,name,x,z,heading,speed,steer}
    let v = this.byId.get(id);
    if (!v) {
      v = this.createVehicle({ type: data.type || 'sedan', color: data.color ?? 0x2a6b9c, name: data.name, x: data.x, z: data.z, heading: data.heading || 0, kind: 'remote', id });
      v.remote = true;
      v.driver = 'remote';
      v.hp = v.maxHp = 99999;
    }
    v.tx = data.x; v.tz = data.z; v.tHead = data.heading; v.tSpeed = data.speed; v.tSteer = data.steer;
    if (v.x === undefined || !v.hasSnap) { v.x = data.x; v.z = data.z; v.heading = data.heading; v.hasSnap = true; }
  }

  updateRemote(dt) {
    for (const v of this.list) {
      if (!v.remote || v.tx === undefined) continue;
      const k = 1 - Math.exp(-14 * dt);
      const px = v.x, pz = v.z;
      v.x += (v.tx - v.x) * k; v.z += (v.tz - v.z) * k;
      v.heading += wrapAngle(v.tHead - v.heading) * k;
      const sp = Math.hypot(v.x - px, v.z - pz) / Math.max(dt, 0.001);
      v.speed = damp(v.speed, sp, 10, dt);
      v.steer = damp(v.steer, v.tSteer || 0, 10, dt);
      v.y = damp(v.y, isLand(v.x, v.z) ? groundAt(v.x, v.z) : -0.2, 10, dt);
      updateWheels(v.vis, dt, v.speed, v.steer);
      v.vis.group.position.set(v.x, v.y, v.z);
      v.vis.group.rotation.y = v.heading;
    }
  }

  removeRemote(id) {
    const v = this.byId.get(id);
    if (v && v.remote) this.remove(v);
  }

  clearRemotes() {
    for (const v of [...this.list]) if (v.remote) this.remove(v);
  }
}
