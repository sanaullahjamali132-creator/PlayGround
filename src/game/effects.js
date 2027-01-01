// Pooled visual effects: bullet tracers, sparks, smoke puffs and mission markers.
import * as THREE from 'three';
import { groundAt } from './constants.js';
import { clamp } from './utils.js';

export class Effects {
  constructor(scene, tex) {
    this.scene = scene;
    this.tex = tex;
    // ----- tracers
    this.tracers = [];
    for (let i = 0; i < 14; i++) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
      const mat = new THREE.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false; line.visible = false; line.renderOrder = 3;
      scene.add(line);
      this.tracers.push({ line, life: 0, maxLife: 0.07, active: false });
    }
    // ----- particle sprites
    this.parts = [];
    for (let i = 0; i < 70; i++) {
      const mat = new THREE.SpriteMaterial({ map: tex.glow, color: 0xffffff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
      const sp = new THREE.Sprite(mat);
      sp.visible = false; sp.renderOrder = 4;
      scene.add(sp);
      this.parts.push({ sp, life: 0, maxLife: 1, vx: 0, vy: 0, vz: 0, gravity: 0, size: 1, active: false, drag: 0 });
    }
    this.partIdx = 0;
    // ----- mission marker
    this.marker = null;
    this.markerPulse = 0;
  }

  tracer(ax, ay, az, bx, by, bz, color = 0xffe2a0, life = 0.07) {
    const t = this.tracers.find((x) => !x.active) || this.tracers[0];
    const pos = t.line.geometry.attributes.position;
    pos.setXYZ(0, ax, ay, az); pos.setXYZ(1, bx, by, bz); pos.needsUpdate = true;
    t.line.material.color.setHex(color);
    t.line.material.opacity = 0.95;
    t.life = life; t.maxLife = life; t.active = true; t.line.visible = true;
  }

  burst(x, y, z, { count = 5, color = 0xffc060, speed = 3.2, life = 0.35, size = 0.55, gravity = 6, drag = 1.2, spread = 1, up = 0.6 } = {}) {
    for (let i = 0; i < count; i++) {
      const p = this.parts[this.partIdx];
      this.partIdx = (this.partIdx + 1) % this.parts.length;
      const a = Math.random() * Math.PI * 2, e = (Math.random() * 0.9 + 0.1);
      const sp = speed * (0.35 + Math.random() * 0.8);
      p.vx = Math.cos(a) * sp * spread; p.vz = Math.sin(a) * sp * spread; p.vy = (e * 0.8 + up) * sp;
      p.life = p.maxLife = life * (0.65 + Math.random() * 0.6);
      p.gravity = gravity; p.size = size * (0.6 + Math.random() * 0.8); p.drag = drag;
      p.sp.position.set(x + (Math.random() - 0.5) * 0.25, y + (Math.random() - 0.5) * 0.25, z + (Math.random() - 0.5) * 0.25);
      p.sp.material.color.setHex(color);
      p.sp.material.opacity = 1;
      p.sp.scale.setScalar(p.size);
      p.sp.visible = true; p.active = true;
    }
  }

  muzzle(x, y, z, dx, dz) {
    this.burst(x, y, z, { count: 3, color: 0xffd27a, speed: 1.6, life: 0.09, size: 0.55, gravity: 0, drag: 3 });
  }

  sparks(x, y, z, color = 0xffc060) {
    this.burst(x, y, z, { count: 6, color, speed: 4.2, life: 0.3, size: 0.42, gravity: 9, drag: 0.6 });
  }

  smoke(x, y, z, dark = false) {
    this.burst(x, y, z, { count: 1, color: dark ? 0x3a3d42 : 0xb9bdc2, speed: 1.2, life: 1.1, size: 1.6, gravity: -1.2, drag: 1.5, up: 1.2 });
  }

  fire(x, y, z) {
    this.burst(x, y, z, { count: 2, color: Math.random() < 0.5 ? 0xff8a2a : 0xffcf5a, speed: 1.6, life: 0.4, size: 1.0, gravity: -3, drag: 1.5, up: 1.5 });
  }

  update(dt) {
    for (const t of this.tracers) {
      if (!t.active) continue;
      t.life -= dt;
      t.line.material.opacity = Math.max(0, t.life / t.maxLife) * 0.95;
      if (t.life <= 0) { t.active = false; t.line.visible = false; }
    }
    for (const p of this.parts) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) { p.active = false; p.sp.visible = false; continue; }
      p.vy -= p.gravity * dt;
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vz *= k; p.vy *= k;
      p.sp.position.x += p.vx * dt; p.sp.position.y += p.vy * dt; p.sp.position.z += p.vz * dt;
      const f = p.life / p.maxLife;
      p.sp.material.opacity = clamp(f * 1.4, 0, 1);
      p.sp.scale.setScalar(p.size * (0.6 + f * 0.9));
    }
    if (this.marker) {
      this.markerPulse += dt;
      const m = this.marker;
      const s = 1 + Math.sin(this.markerPulse * 3.2) * 0.08;
      m.ring.scale.set(s, s, 1);
      m.beam.material.opacity = 0.17 + Math.sin(this.markerPulse * 2.6) * 0.05;
      m.disc.material.opacity = 0.26 + Math.sin(this.markerPulse * 3.2) * 0.08;
      m.ring2.rotation.z += dt * 0.6;
    }
  }

  _disposeMarker() {
    if (!this.marker) return;
    const m = this.marker;
    this.scene.remove(m.group);
    m.group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
    this.marker = null;
  }

  setMarker(pos, { color = 0xffb03a, radius = 2.6, label = '', tall = true, contact = false } = {}) {
    if (!pos) { this._disposeMarker(); return; }
    this._disposeMarker();
    const group = new THREE.Group();
    const y = groundAt(pos.x, pos.z) + 0.06;
    const col = new THREE.Color(color);
    const ringGeo = new THREE.RingGeometry(radius - 0.22, radius, 40);
    ringGeo.rotateX(-Math.PI / 2);
    const ring = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    ring.position.y = 0.05; ring.renderOrder = 2;
    group.add(ring);
    const ring2Geo = new THREE.RingGeometry(radius * 0.62, radius * 0.72, 28, 1, 0, Math.PI * 1.4);
    ring2Geo.rotateX(-Math.PI / 2);
    const ring2 = new THREE.Mesh(ring2Geo, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    ring2.position.y = 0.07; ring2.renderOrder = 2;
    group.add(ring2);
    const discGeo = new THREE.CircleGeometry(radius * 0.92, 32);
    discGeo.rotateX(-Math.PI / 2);
    const disc = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.28, depthWrite: false, toneMapped: false }));
    disc.position.y = 0.04; disc.renderOrder = 1;
    group.add(disc);
    let beam;
    if (tall) {
      const h = 26;
      const beamGeo = new THREE.CylinderGeometry(radius * 0.55, radius * 0.85, h, 16, 1, true);
      beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, blending: THREE.AdditiveBlending }));
      beam.position.y = h / 2;
      group.add(beam);
    } else {
      beam = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.02), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 }));
      group.add(beam);
    }
    // floating diamond
    const gemGeo = new THREE.OctahedronGeometry(0.42, 0);
    const gem = new THREE.Mesh(gemGeo, new THREE.MeshBasicMaterial({ color: col, toneMapped: false }));
    gem.position.y = contact ? 3.4 : 5.2; gem.scale.y = 1.5;
    gem.name = 'marker-gem';
    group.add(gem);
    group.position.set(pos.x, y, pos.z);
    this.scene.add(group);
    this.markerPulse = 0;
    this.marker = { group, ring, ring2, disc, beam, gem, label };
  }
}
