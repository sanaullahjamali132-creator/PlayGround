// Collectible pickups scattered around Brickhaven: cash, health, ammo and
// armor. Static pickups respawn after a short cooldown; loot dropped by
// defeated actors disappears after a while.
import * as THREE from 'three';
import { groundAt } from './constants.js';
import { createPickupMesh } from './characters.js';

const COLORS = { cash: 0x4fd18b, health: 0xff6b5a, ammo: 0xffd257, armor: 0x5aa2ff };

// Hand placed around landmarks, sidewalks and the countryside.
const STATIC_SPOTS = [
  // safehouse / Vega Street
  ['health', -104.5, -95.5], ['cash', -118, -96], ['armor', -116, -101],
  // diner
  ['cash', -131, -175], ['cash', -108, -175],
  // hospital
  ['health', -131, 16.5], ['armor', -109, 16.5], ['health', -120, 8],
  // ammo store
  ['ammo', -30, -168],
  // burger joint
  ['cash', 126, -175],
  // memorial park
  ['cash', -124, -35], ['health', -137, -46],
  // eastside park
  ['health', 209, 46], ['cash', 190, 50],
  // construction site (sidewalk)
  ['cash', 24, -85],
  // bank forecourt
  ['cash', 49, -15],
  // police precinct
  ['armor', 14, 100], ['ammo', 68, 100],
  // garage forecourt
  ['cash', -21, 224],
  // harbor docks / freight
  ['cash', -112, 302], ['health', -142, 296], ['ammo', -198, 232],
  // eastside liquor store block
  ['cash', 172, 186],
  // sunset beach & pier
  ['health', 0, 332.5], ['cash', -60, 334], ['cash', 60, 336], ['armor', 120, 334],
  ['health', -90, 336], ['cash', -120, 383],
  // Briar County farm
  ['cash', 642, 31], ['health', 658, 31], ['armor', 650, 21],
  // Riverside fields
  ['cash', 520, 22],
];

const _v = new THREE.Vector3();

export class PickupManager {
  constructor(game, tex) {
    this.game = game;
    this.scene = game.scene;
    this.tex = tex;
    this.list = [];
    this.ringGeo = new THREE.RingGeometry(0.55, 0.72, 22);
    this.ringGeo.rotateX(-Math.PI / 2);
    for (const [type, x, z] of STATIC_SPOTS) {
      this.add(type, x, z, { respawn: 45 });
    }
  }

  add(type, x, z, { value = null, respawn = 0, ttl = 0 } = {}) {
    const group = new THREE.Group();
    const mesh = createPickupMesh(type === 'armor' ? 'health' : type);
    mesh.scale.setScalar(0.95);
    mesh.position.y = 0.15;
    group.add(mesh);
    const ring = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({
      color: COLORS[type] || 0xffffff, transparent: true, opacity: 0.55, depthWrite: false,
      side: THREE.DoubleSide, toneMapped: false,
    }));
    ring.position.y = 0.04;
    ring.renderOrder = 2;
    group.add(ring);
    // armor crates get a blue-ish glow sprite so they read differently from med kits
    if (type === 'armor') {
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: this.tex.glow, color: 0x4f9dff, transparent: true, opacity: 0.4,
        depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      }));
      glow.scale.setScalar(2.1);
      glow.position.y = 0.35;
      group.add(glow);
    }
    const y = groundAt(x, z);
    group.position.set(x, y, z);
    group.rotation.y = Math.random() * 6.28;
    this.scene.add(group);
    const baseValue = { cash: 40, health: 45, ammo: 1, armor: 55 };
    const p = {
      type, x, z, y, group, mesh, ring, active: true, respawnT: 0, ttl: 0,
      value: value ?? baseValue[type] ?? 1, respawn, phase: Math.random() * 6.28, spawnT: 0,
      removeMe: false,
    };
    if (ttl > 0) { p.ttl = ttl; p.respawn = 0; }
    this.list.push(p);
    return p;
  }

  _setActive(p, on) {
    p.active = on;
    p.group.visible = on;
    if (on) p.spawnT = 0;
  }

  update(dt, time) {
    const g = this.game, pl = g.player;
    const canCollect = g.state === 'playing' && !pl.inVehicle && pl.state !== 'dead';
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      if (p.removeMe) { this._dispose(p); this.list.splice(i, 1); continue; }
      if (!p.active) {
        if (p.ttl > 0) { p.ttl -= dt; if (p.ttl <= 0) { p.removeMe = true; } continue; }
        p.respawnT -= dt;
        if (p.respawnT <= 0) { this._setActive(p, true); }
        continue;
      }
      p.spawnT += dt;
      // bob + spin
      p.group.rotation.y += dt * 1.6;
      const y = p.y + 0.85 + Math.sin(time * 2.2 + p.phase) * 0.12;
      p.group.position.y = y;
      p.ring.material.opacity = 0.38 + Math.sin(time * 3 + p.phase) * 0.16;
      const s = p.spawnT < 0.35 ? 0.3 + (p.spawnT / 0.35) * 0.7 : 1;
      p.group.scale.setScalar(s);
      if (!canCollect) continue;
      const dx = pl.x - p.x, dz = pl.z - p.z;
      if (dx * dx + dz * dz > 1.55 * 1.55) continue;
      if (this._collect(p)) {
        if (p.ttl > 0) { p.removeMe = true; }
        else { this._setActive(p, false); p.respawnT = p.respawn || 45; }
      }
    }
  }

  _collect(p) {
    const g = this.game, pl = g.player;
    switch (p.type) {
      case 'cash': {
        const amount = Math.round(p.value);
        g.addMoney(amount, null, true);
        g.audio.cash();
        g.effects.burst(p.x, p.y + 0.9, p.z, { count: 8, color: 0x4fd18b, speed: 3, life: 0.5, size: 0.6 });
        g.ui.toast(`+$${amount}`, 'good', 1800);
        return true;
      }
      case 'health': {
        if (pl.hp >= pl.maxHp - 0.5) return false;
        const heal = Math.min(p.value, pl.maxHp - pl.hp);
        pl.hp = Math.min(pl.maxHp, pl.hp + p.value);
        g.audio.heal();
        g.effects.burst(p.x, p.y + 0.9, p.z, { count: 8, color: 0xff6b5a, speed: 2.6, life: 0.5, size: 0.6 });
        g.ui.toast(`+${Math.round(heal)} health`, 'good', 1600);
        return true;
      }
      case 'armor': {
        if (pl.armor >= pl.maxArmor - 0.5) return false;
        pl.armor = Math.min(pl.maxArmor, pl.armor + p.value);
        g.audio.pickup('weapon');
        g.effects.burst(p.x, p.y + 0.9, p.z, { count: 8, color: 0x5aa2ff, speed: 2.6, life: 0.5, size: 0.6 });
        g.ui.toast('Body armor acquired', 'good', 1600);
        return true;
      }
      case 'ammo': {
        const pw = pl.weapons.pistol, sw = pl.weapons.smg;
        const hasGun = (pw && pw.owned) || (sw && sw.owned);
        if (!hasGun) return false;
        let given = 0;
        if (pw && pw.owned) { const add = Math.min(24, 96 - pw.reserve); pw.reserve += add; given += add; }
        if (sw && sw.owned) { const add = Math.min(45, 180 - sw.reserve); sw.reserve += add; given += add; }
        if (given <= 0) return false;
        g.audio.pickup('ammo');
        g.effects.burst(p.x, p.y + 0.9, p.z, { count: 8, color: 0xffd257, speed: 2.6, life: 0.5, size: 0.6 });
        g.ui.toast('Ammo collected', 'good', 1600);
        return true;
      }
      default:
        return false;
    }
  }

  // Drop loot from defeated actors or wrecked vehicles.
  dropLoot(x, z, faction) {
    const rng = Math.random();
    if (faction === 'ped') {
      if (rng < 0.3) this.add('cash', x, z, { value: 12 + Math.floor(Math.random() * 24), ttl: 35 });
    } else if (faction === 'cop') {
      this.add('ammo', x, z, { ttl: 40 });
      if (rng < 0.6) this.add('cash', x + 0.7, z, { value: 30 + Math.floor(Math.random() * 40), ttl: 35 });
    } else {
      if (rng < 0.75) this.add('cash', x, z, { value: 45 + Math.floor(Math.random() * 70), ttl: 45 });
      else if (rng < 0.9) this.add('health', x, z, { ttl: 45 });
    }
  }

  _dispose(p) {
    this.scene.remove(p.group);
    p.group.traverse((o) => { if (o.material && o.material.dispose) o.material.dispose(); });
  }

  clearDrops() {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i];
      if (p.ttl > 0 || p.removeMe) { this._dispose(p); this.list.splice(i, 1); }
    }
  }

  resetStatic() {
    for (const p of this.list) {
      if (p.ttl <= 0) { p.removeMe = false; this._setActive(p, true); }
    }
  }
}
