// Original low-poly characters with articulated limbs and procedural animation:
// idle, walk, run, jump, swim, melee, shooting, seated bike pose and death.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cbox, ccyl, place, setGeoColor } from './geo.js';
import { damp, clamp } from './utils.js';

let charMat = null;
let blobMat = null;
let weaponMat = null;
const geoCache = new Map();

export function initCharacterResources(tex) {
  if (charMat) return;
  charMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  weaponMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  blobMat = new THREE.MeshBasicMaterial({ map: tex.shadow, transparent: true, depthWrite: false, opacity: 0.8, color: 0x000000 });
}

const HERO = {
  id: 'hero', skin: 0xb97a54, hair: 0x17130f, top: 0x1c6d78, sleeve: 0x1c6d78, forearm: 0x1c6d78,
  trim: 0xf2e5ca, pants: 0x24324a, shoes: 0xf4f0e6, accent: 0xffb03a, style: 'fade', belt: 0x1a1a1a,
};
const COP = {
  id: 'cop', skin: 0xd09a72, hair: 0x2a211a, top: 0x1e3a5f, sleeve: 0x1e3a5f, forearm: 0x1e3a5f,
  trim: 0x9fc0e0, pants: 0x18273d, shoes: 0x121418, accent: 0xf2c94c, style: 'cap', hat: 0x14263f, belt: 0x0f141b,
};
const PEDS = [
  { id: 'ped0', skin: 0xe0b08a, hair: 0x3b2a1c, top: 0xc9483a, sleeve: 0xc9483a, forearm: 0xe0b08a, trim: 0xf4ecd9, pants: 0x2b3d55, shoes: 0xe9e4d8, style: 'short' },
  { id: 'ped1', skin: 0x8a5a3c, hair: 0x12100e, top: 0x3c9c6e, sleeve: 0x3c9c6e, forearm: 0x3c9c6e, trim: 0xf1e5ca, pants: 0x3a3a44, shoes: 0x2a2d31, style: 'fade' },
  { id: 'ped2', skin: 0xf0c19c, hair: 0xc98b3a, top: 0xe7b23a, sleeve: 0xe7b23a, forearm: 0xf0c19c, trim: 0x2d3e52, pants: 0x5b6d86, shoes: 0xf5f1e8, style: 'long' },
  { id: 'ped3', skin: 0x6f4630, hair: 0x0f0d0c, top: 0x7d4aa8, sleeve: 0x7d4aa8, forearm: 0x6f4630, trim: 0xffd166, pants: 0x25252b, shoes: 0xf0ede4, style: 'short' },
  { id: 'ped4', skin: 0xd8a57f, hair: 0x5a3d27, top: 0x2e7fa3, sleeve: 0x2e7fa3, forearm: 0x2e7fa3, trim: 0xf6f0e2, pants: 0x8a7658, shoes: 0x4a3a2c, style: 'cap', hat: 0xd94b3d },
  { id: 'ped5', skin: 0xf2c9a8, hair: 0x1c1512, top: 0xe58b9a, sleeve: 0xe58b9a, forearm: 0xf2c9a8, trim: 0xffffff, pants: 0x3d4a63, shoes: 0xf2eee4, style: 'long' },
  { id: 'ped6', skin: 0x9a6848, hair: 0x231a15, top: 0x5a6470, sleeve: 0x5a6470, forearm: 0x5a6470, trim: 0xe9b23c, pants: 0x2c3440, shoes: 0x1d1f22, style: 'beanie', hat: 0xe9b23c },
  { id: 'ped7', skin: 0xe6b590, hair: 0x6d4a2e, top: 0xf0e2c8, sleeve: 0xf0e2c8, forearm: 0xe6b590, trim: 0x2d8a8f, pants: 0x3c5a72, shoes: 0xe8e1d3, style: 'short' },
  { id: 'ped8', skin: 0x5d3b29, hair: 0x0d0b0a, top: 0xd9742e, sleeve: 0xd9742e, forearm: 0x5d3b29, trim: 0xf3e7cc, pants: 0x303b4c, shoes: 0xf1ede2, style: 'fade' },
  { id: 'ped9', skin: 0xdba882, hair: 0x8a8f96, top: 0x4d8a5a, sleeve: 0x4d8a5a, forearm: 0x4d8a5a, trim: 0xf0e5cd, pants: 0x5a5146, shoes: 0x2e2a26, style: 'long' },
];
const THUGS = [
  { id: 'thug0', skin: 0xb47a54, hair: 0x11100e, top: 0x2b2b31, sleeve: 0x2b2b31, forearm: 0xb47a54, trim: 0xd63b2f, pants: 0x1e2228, shoes: 0x121315, style: 'bandana', hat: 0xd63b2f, belt: 0xd63b2f },
  { id: 'thug1', skin: 0x8c5c3e, hair: 0x0e0d0c, top: 0x3c2b2b, sleeve: 0x3c2b2b, forearm: 0x8c5c3e, trim: 0xd63b2f, pants: 0x23262c, shoes: 0xe7e2d8, style: 'beanie', hat: 0x1c1c20 },
  { id: 'thug2', skin: 0xd6a07a, hair: 0x2a1d15, top: 0x1f3138, sleeve: 0x1f3138, forearm: 0xd6a07a, trim: 0xffb03a, pants: 0x2a3038, shoes: 0x17191c, style: 'short' },
];
const OUT = { hero: HERO, cop: COP };
PEDS.forEach((o) => { OUT[o.id] = o; });
THUGS.forEach((o) => { OUT[o.id] = o; });
for (let k = 0; k < 8; k++) {
  const base = { ...PEDS[(k * 3 + 1) % PEDS.length] };
  base.id = 'remote' + k;
  base.top = [0xe74c3c, 0x27ae60, 0x2980b9, 0xf39c12, 0x8e44ad, 0x16a085, 0xd35400, 0xc0392b][k];
  base.sleeve = base.top;
  base.trim = 0xfff1d6;
  OUT[base.id] = base;
}

export function outfitFor(key) { return OUT[key] || OUT.ped0; }
export function pedOutfit(index) { return PEDS[((index % PEDS.length) + PEDS.length) % PEDS.length].id; }
export function thugOutfit(index) { return THUGS[((index % THUGS.length) + THUGS.length) % THUGS.length].id; }
export function remoteOutfit(index) { return 'remote' + (((index % 8) + 8) % 8); }

function parts(list) {
  const merged = mergeGeometries(list, false);
  list.forEach((g) => g.dispose());
  return merged;
}

function torsoGeo(o) {
  const p = [];
  p.push(cbox(0.42, 0.2, 0.27, 0, -0.01, 0, o.pants));
  p.push(cbox(0.47, 0.075, 0.285, 0, 0.105, 0, o.belt || 0x222222));
  p.push(cbox(0.52, 0.47, 0.29, 0, 0.375, 0, o.top));
  p.push(cbox(0.55, 0.12, 0.31, 0, 0.585, 0, o.trim || o.top)); // collar / shoulder yoke
  p.push(cbox(0.05, 0.4, 0.025, 0, 0.36, 0.15, o.trim || o.top)); // zip
  p.push(cbox(0.13, 0.12, 0.15, 0, 0.7, 0, o.skin));
  p.push(cbox(0.3, 0.3, 0.29, 0, 0.855, 0.01, o.skin));
  p.push(cbox(0.21, 0.09, 0.25, 0, 0.73, 0.04, o.skin));
  p.push(cbox(0.06, 0.045, 0.025, -0.072, 0.885, 0.158, 0x1a1310));
  p.push(cbox(0.06, 0.045, 0.025, 0.072, 0.885, 0.158, 0x1a1310));
  p.push(cbox(0.032, 0.055, 0.035, 0, 0.845, 0.16, o.skin));
  // hair / headgear
  if (o.style === 'cap' || o.style === 'beanie') {
    const hat = o.hat || 0x222222;
    p.push(cbox(0.325, 0.13, 0.315, 0, 1.005, 0.0, hat));
    if (o.style === 'cap') p.push(cbox(0.28, 0.035, 0.18, 0, 0.948, 0.23, hat));
    p.push(cbox(0.31, 0.12, 0.07, 0, 0.9, -0.15, o.hair));
  } else if (o.style === 'bandana') {
    p.push(cbox(0.33, 0.1, 0.31, 0, 1.005, 0, o.hat || 0xd63b2f));
    p.push(cbox(0.31, 0.16, 0.065, 0, 0.92, -0.15, o.hair));
    p.push(cbox(0.08, 0.2, 0.07, 0.18, 0.9, -0.14, o.hat || 0xd63b2f));
  } else {
    const long = o.style === 'long';
    p.push(cbox(0.32, 0.105, 0.305, 0, 0.998, -0.015, o.hair));
    p.push(cbox(0.32, long ? 0.26 : 0.17, 0.07, 0, long ? 0.88 : 0.92, -0.155, o.hair));
    p.push(cbox(0.045, long ? 0.22 : 0.1, 0.25, -0.16, long ? 0.885 : 0.94, -0.03, o.hair));
    p.push(cbox(0.045, long ? 0.22 : 0.1, 0.25, 0.16, long ? 0.885 : 0.94, -0.03, o.hair));
    if (o.style === 'fade') p.push(cbox(0.33, 0.045, 0.2, 0, 1.035, 0.04, o.hair));
  }
  return parts(p);
}
function upperArmGeo(o) {
  return parts([
    cbox(0.17, 0.12, 0.19, 0, -0.01, 0, o.sleeve || o.top),
    cbox(0.15, 0.31, 0.17, 0, -0.18, 0, o.sleeve || o.top),
  ]);
}
function foreArmGeo(o) {
  const lower = o.forearm || o.skin;
  const p = [
    cbox(0.165, 0.09, 0.185, 0, -0.045, 0, o.trim || o.top),
    cbox(0.13, 0.25, 0.145, 0, -0.2, 0, lower),
    cbox(0.135, 0.13, 0.145, 0, -0.38, 0, o.skin),
  ];
  return parts(p);
}
function thighGeo(o) { return parts([cbox(0.195, 0.45, 0.215, 0, -0.22, 0, o.pants)]); }
function shinGeo(o) {
  return parts([
    cbox(0.165, 0.38, 0.185, 0, -0.18, 0, o.pants),
    cbox(0.175, 0.12, 0.31, 0, -0.425, 0.055, o.shoes),
    cbox(0.18, 0.045, 0.32, 0, -0.487, 0.055, 0x2a2c30),
  ]);
}

function rigGeos(outfitId) {
  if (geoCache.has(outfitId)) return geoCache.get(outfitId);
  const o = outfitFor(outfitId);
  const g = {
    torso: torsoGeo(o), upperArm: upperArmGeo(o), foreArm: foreArmGeo(o),
    thigh: thighGeo(o), shin: shinGeo(o),
  };
  geoCache.set(outfitId, g);
  return g;
}

export function createCharacterRig(outfitId = 'hero', { shadow = true } = {}) {
  const g = rigGeos(outfitId);
  const root = new THREE.Group(); root.name = 'character';
  const hips = new THREE.Group(); hips.position.y = 0.93; root.add(hips);
  const torso = new THREE.Group(); hips.add(torso);
  const torsoMesh = new THREE.Mesh(g.torso, charMat); torso.add(torsoMesh);

  const mkArm = (x) => {
    const arm = new THREE.Group(); arm.position.set(x, 0.57, 0); torso.add(arm);
    arm.add(new THREE.Mesh(g.upperArm, charMat));
    const fore = new THREE.Group(); fore.position.y = -0.33; arm.add(fore);
    fore.add(new THREE.Mesh(g.foreArm, charMat));
    return { arm, fore };
  };
  const armR = mkArm(0.33), armL = mkArm(-0.33);
  const mkLeg = (x) => {
    const leg = new THREE.Group(); leg.position.set(x, 0, 0); hips.add(leg);
    leg.add(new THREE.Mesh(g.thigh, charMat));
    const knee = new THREE.Group(); knee.position.y = -0.44; leg.add(knee);
    knee.add(new THREE.Mesh(g.shin, charMat));
    return { leg, knee };
  };
  const legR = mkLeg(0.125), legL = mkLeg(-0.125);

  let shadowMesh = null;
  if (shadow) {
    const sg = new THREE.PlaneGeometry(1.35, 1.35); sg.rotateX(-Math.PI / 2);
    shadowMesh = new THREE.Mesh(sg, blobMat);
    shadowMesh.position.y = 0.045; shadowMesh.renderOrder = 1;
    root.add(shadowMesh);
  }
  root.scale.setScalar(0.95);
  const rig = {
    root, hips, torso,
    armR: armR.arm, armL: armL.arm, foreR: armR.fore, foreL: armL.fore,
    legR: legR.leg, legL: legL.leg, kneeR: legR.knee, kneeL: legL.knee,
    shadow: shadowMesh, phase: Math.random() * 6, weapon: null, weaponType: 'fists', baseScale: 0.95,
  };
  return rig;
}

// ------------------------------ weapons ---------------------------------
const weaponGeos = {};
function weaponGeo(type) {
  if (weaponGeos[type]) return weaponGeos[type];
  let p = [];
  if (type === 'pistol') {
    p.push(cbox(0.07, 0.36, 0.1, 0, -0.53, 0.02, 0x2d3238));
    p.push(cbox(0.075, 0.14, 0.085, 0, -0.37, -0.02, 0x4a3525));
    p.push(cbox(0.05, 0.1, 0.05, 0, -0.415, 0.04, 0x1a1d20));
    p.push(cbox(0.04, 0.08, 0.04, 0, -0.7, 0.02, 0x15181b));
  } else if (type === 'smg') {
    p.push(cbox(0.085, 0.58, 0.12, 0, -0.62, 0.03, 0x24292e));
    p.push(cbox(0.06, 0.24, 0.06, 0, -0.98, 0.03, 0x15181b));
    p.push(cbox(0.07, 0.24, 0.1, 0, -0.48, -0.08, 0x4a3525));
    p.push(cbox(0.07, 0.26, 0.075, 0, -0.62, 0.14, 0x33393f));
    p.push(cbox(0.1, 0.1, 0.2, 0, -0.52, 0.02, 0x3b4248));
  } else if (type === 'bat') {
    p.push(ccyl(0.035, 0.045, 0.34, 7, 0, -0.5, 0, 0x2a2d31));
    p.push(ccyl(0.08, 0.045, 0.82, 7, 0, -1.05, 0, 0xb98548));
    p.push(ccyl(0.085, 0.085, 0.05, 7, 0, -1.45, 0, 0x9c6c37));
    p.push(ccyl(0.05, 0.05, 0.04, 7, 0, -0.34, 0, 0x1e2124));
  } else return null;
  const g = parts(p);
  weaponGeos[type] = g;
  return g;
}

export function attachWeapon(rig, type) {
  if (rig.weapon) { rig.foreR.remove(rig.weapon); rig.weapon = null; }
  rig.weaponType = type || 'fists';
  const g = weaponGeo(rig.weaponType);
  if (!g) return;
  const mesh = new THREE.Mesh(g, weaponMat);
  mesh.position.set(0, -0.34, 0.03);
  rig.foreR.add(mesh);
  rig.weapon = mesh;
}

export function setRigVisible(rig, visible) {
  rig.root.visible = visible;
}

// Muzzle position in world space (used for tracers and muzzle flashes).
const _v = new THREE.Vector3();
export function getMuzzleWorld(rig, out = new THREE.Vector3()) {
  if (!rig.weapon) { rig.foreR.getWorldPosition(out); return out; }
  rig.foreR.updateWorldMatrix(true, false);
  _v.set(0, -1.02, 0.04).applyMatrix4(rig.foreR.matrixWorld);
  return out.copy(_v);
}

// ---------------------------- animation ---------------------------------
function dTo(o, key, target, lambda, dt) { o[key] = damp(o[key], target, lambda, dt); }
function dRot(o, axis, target, lambda, dt) { o.rotation[axis] = damp(o.rotation[axis], target, lambda, dt); }

/**
 * anim: { mode:'idle'|'walk'|'run'|'jump'|'fall'|'swim'|'dead'|'seated', speed, weaponType, attacking, attackT, attackDur, attackKind, hurtT }
 */
export function animateCharacter(rig, anim, dt, time = 0) {
  const mode = anim.mode || 'idle';
  const wp = anim.weaponType || rig.weaponType || 'fists';
  const gun = wp === 'pistol' || wp === 'smg';
  const bat = wp === 'bat';
  const speed = anim.speed || 0;
  const T = {
    hipsY: 0.93, torsoX: 0, torsoY: 0, torsoZ: 0,
    armRx: [0, 0], armRz: [0, 0], armRy: [0, 0], foreRx: [-0.12, -0.12],
    legRx: [0, 0], legRz: [0, 0], kneeRx: [0, 0],
  }; // index 0 = R, 1 = L
  let rootRX = 0, rootRZ = 0, lambda = 14;
  let shadowVisible = true;

  if (mode === 'idle') {
    const b = Math.sin(time * 2.1 + rig.phase);
    T.hipsY = 0.93 + b * 0.008;
    T.torsoX = 0.02 + b * 0.01;
    T.armRx[0] = 0.04 + b * 0.03; T.armRx[1] = -0.04 - b * 0.03;
    T.armRz[0] = 0.07; T.armRz[1] = -0.07;
    T.foreRx[0] = -0.16; T.foreRx[1] = -0.16;
  } else if (mode === 'walk' || mode === 'run') {
    const run = mode === 'run';
    rig.phase += dt * (run ? Math.max(8.5, speed * 1.95) : Math.max(5.2, speed * 3.2));
    const p = rig.phase, s = Math.sin(p), c = Math.cos(p);
    const legAmp = run ? 0.95 : 0.46, armAmp = run ? 0.8 : 0.36;
    T.legRx[0] = -s * legAmp; T.legRx[1] = s * legAmp;
    T.kneeRx[0] = Math.max(0, Math.sin(p + Math.PI * 0.5 + 0.4)) * (run ? 1.35 : 0.62);
    T.kneeRx[1] = Math.max(0, Math.sin(p + Math.PI * 1.5 + 0.4)) * (run ? 1.35 : 0.62);
    T.armRx[0] = s * armAmp; T.armRx[1] = -s * armAmp;
    T.foreRx[0] = -0.25 - (run ? 0.9 : 0.2) * Math.max(0, s);
    T.foreRx[1] = -0.25 - (run ? 0.9 : 0.2) * Math.max(0, -s);
    T.hipsY = 0.93 + (run ? 0.065 : 0.025) * Math.abs(c);
    T.torsoX = run ? 0.16 : 0.045;
    T.torsoY = s * (run ? 0.1 : 0.05);
    T.torsoZ = c * (run ? 0.03 : 0.015);
    lambda = 19;
  } else if (mode === 'jump' || mode === 'fall') {
    T.legRx[0] = -0.45; T.legRx[1] = 0.25;
    T.kneeRx[0] = 0.95; T.kneeRx[1] = 0.55;
    T.armRx[0] = -1.4; T.armRx[1] = -1.1;
    T.armRz[0] = 0.35; T.armRz[1] = -0.35;
    T.foreRx[0] = -0.35; T.foreRx[1] = -0.35;
    T.torsoX = mode === 'jump' ? 0.12 : -0.05;
    T.hipsY = 0.95;
    lambda = 12;
  } else if (mode === 'swim') {
    rig.phase += dt * 4.2;
    const s = Math.sin(rig.phase);
    T.armRx[0] = -1.55 + s * 1.1; T.armRx[1] = -1.55 - s * 1.1;
    T.armRz[0] = 0.3; T.armRz[1] = -0.3;
    T.foreRx[0] = -0.25; T.foreRx[1] = -0.25;
    T.legRx[0] = Math.sin(rig.phase * 2) * 0.28; T.legRx[1] = -Math.sin(rig.phase * 2) * 0.28;
    T.kneeRx[0] = 0.12; T.kneeRx[1] = 0.12;
    T.torsoY = s * 0.16; T.hipsY = 0.9;
    rootRX = 1.18; shadowVisible = false; lambda = 8;
  } else if (mode === 'seated') {
    T.hipsY = 0.18;
    T.legRx[0] = -1.2; T.legRx[1] = -1.2;
    T.legRz[0] = 0.3; T.legRz[1] = -0.46;
    T.kneeRx[0] = 1.45; T.kneeRx[1] = 1.45;
    T.torsoX = 0.25; T.torsoY = 0;
    T.armRx[0] = -1.3; T.armRx[1] = -1.3;
    T.armRz[0] = 0.28; T.armRz[1] = -0.28;
    T.foreRx[0] = -0.32; T.foreRx[1] = -0.32;
    lambda = 16;
  } else if (mode === 'dead') {
    rootRZ = 1.48; shadowVisible = true; lambda = 9;
    T.hipsY = 0.95; T.torsoX = 0; T.torsoZ = 0.1;
    T.legRx[0] = -0.25; T.legRx[1] = 0.35; T.legRz[0] = 0.2; T.legRz[1] = -0.25;
    T.kneeRx[0] = 0.5; T.kneeRx[1] = 0.2;
    T.armRx[0] = 0.35; T.armRx[1] = -0.4; T.armRz[0] = 0.85; T.armRz[1] = -0.9;
    T.foreRx[0] = -0.35; T.foreRx[1] = -0.5;
  }

  // weapon carry / aiming overrides for locomotion & idle
  if ((mode === 'idle' || mode === 'walk' || mode === 'run') && gun && !(anim.attacking && anim.attackKind === 'kick')) {
    T.armRx[0] = -1.42; T.armRz[0] = 0.08; T.foreRx[0] = -0.14;
    T.armRx[1] = wp === 'smg' ? -1.22 : -0.95; T.armRz[1] = -0.5; T.foreRx[1] = -0.55;
    T.torsoY *= 0.35;
  } else if ((mode === 'idle' || mode === 'walk' || mode === 'run') && bat) {
    T.armRx[0] = -0.42; T.armRz[0] = 0.18; T.foreRx[0] = -1.42;
  }

  // melee / shooting action overlay
  if (anim.attacking) {
    const p = clamp(anim.attackT / Math.max(0.12, anim.attackDur || 0.4), 0, 1);
    const e = Math.sin(p * Math.PI);
    const kind = anim.attackKind || 'punchR';
    lambda = 30;
    if (kind === 'shoot') {
      T.armRx[0] = -1.42 + 0.3 * e; T.foreRx[0] = -0.14 - 0.18 * e;
      T.torsoX -= 0.05 * e;
      if (wp === 'smg') { T.armRx[1] = -1.22 + 0.2 * e; T.foreRx[1] = -0.55 - 0.1 * e; }
    } else if (kind === 'punchR' || kind === 'punchL') {
      const i = kind === 'punchR' ? 0 : 1;
      const o = 1 - i;
      const snap = Math.sin(Math.min(1, p * 1.55) * Math.PI);
      T.armRx[i] = -0.35 - 1.48 * snap;
      T.foreRx[i] = -1.35 + 1.28 * snap;
      T.armRz[i] = (i === 0 ? 0.18 : -0.18) - (i === 0 ? 0.32 : -0.32) * snap;
      T.torsoY = (i === 0 ? -0.48 : 0.48) * e;
      T.torsoX = 0.1 + 0.12 * snap;
      T.armRx[o] = -0.5 - 0.25 * snap; T.foreRx[o] = -1.25;
      T.legRx[i] = -0.25 * snap; T.legRx[o] = 0.2 * snap;
    } else if (kind === 'kick') {
      const snap = Math.sin(Math.min(1, p * 1.5) * Math.PI);
      T.legRx[0] = -1.45 * snap; T.kneeRx[0] = 0.9 * (1 - snap) + 0.08;
      T.legRx[1] = 0.12; T.kneeRx[1] = 0.22;
      T.torsoX = -0.22 * snap; T.torsoY = 0.18 * snap;
      T.armRx[0] = -0.6 - 0.5 * snap; T.armRx[1] = 0.45 * snap; T.armRz[0] = 0.45; T.armRz[1] = -0.55;
      T.foreRx[0] = -1.0; T.foreRx[1] = -0.8;
    } else if (kind === 'swing') {
      T.armRx[0] = -1.15 - 0.75 * e; T.armRz[0] = 0.22 + 0.55 * Math.sin(p * Math.PI * 2);
      T.foreRx[0] = -0.9 + 0.75 * e;
      T.torsoY = -0.55 * e; T.torsoX = 0.12 * e;
      T.armRx[1] = -0.5 - 0.3 * e; T.foreRx[1] = -0.9;
      T.legRx[0] = -0.18 * e; T.legRx[1] = 0.16 * e;
    }
  }
  if (anim.hurtT > 0) {
    const h = Math.min(1, anim.hurtT * 4);
    T.torsoX -= 0.28 * h; T.armRx[0] += 0.5 * h; T.armRx[1] += 0.5 * h; T.armRz[0] += 0.3 * h; T.armRz[1] -= 0.3 * h;
  }

  dTo(rig.hips.position, 'y', T.hipsY, lambda, dt);
  dRot(rig.torso, 'x', T.torsoX, lambda, dt);
  dRot(rig.torso, 'y', T.torsoY, lambda, dt);
  dRot(rig.torso, 'z', T.torsoZ, lambda, dt);
  dRot(rig.armR, 'x', T.armRx[0], lambda, dt); dRot(rig.armL, 'x', T.armRx[1], lambda, dt);
  dRot(rig.armR, 'z', T.armRz[0], lambda, dt); dRot(rig.armL, 'z', T.armRz[1], lambda, dt);
  dRot(rig.armR, 'y', T.armRy[0], lambda, dt); dRot(rig.armL, 'y', T.armRy[1], lambda, dt);
  dRot(rig.foreR, 'x', T.foreRx[0], lambda * 1.15, dt); dRot(rig.foreL, 'x', T.foreRx[1], lambda * 1.15, dt);
  dRot(rig.legR, 'x', T.legRx[0], lambda, dt); dRot(rig.legL, 'x', T.legRx[1], lambda, dt);
  dRot(rig.legR, 'z', T.legRz[0], lambda, dt); dRot(rig.legL, 'z', T.legRz[1], lambda, dt);
  dRot(rig.kneeR, 'x', T.kneeRx[0], lambda * 1.1, dt); dRot(rig.kneeL, 'x', T.kneeRx[1], lambda * 1.1, dt);
  rig.root.rotation.x = damp(rig.root.rotation.x, rootRX, 7, dt);
  rig.root.rotation.z = damp(rig.root.rotation.z, rootRZ, mode === 'dead' ? 7 : 10, dt);
  if (rig.shadow) rig.shadow.visible = shadowVisible;
}

// Add a weapon-pickup or health style floating prop helper (used by pickups).
export function createPickupMesh(type) {
  const group = new THREE.Group();
  let mesh;
  if (type === 'cash') {
    const geo = parts([cbox(0.62, 0.1, 0.34, 0, 0, 0, 0x2f8f5c), cbox(0.68, 0.04, 0.4, 0, 0, 0, 0x3fae70), cbox(0.16, 0.12, 0.16, 0, 0, 0, 0xf3e4b0)]);
    mesh = new THREE.Mesh(geo, charMat);
  } else if (type === 'health') {
    const geo = parts([cbox(0.62, 0.62, 0.2, 0, 0, 0, 0xf4efe5), cbox(0.14, 0.46, 0.24, 0, 0, 0, 0xd8372f), cbox(0.46, 0.14, 0.24, 0, 0, 0, 0xd8372f)]);
    mesh = new THREE.Mesh(geo, charMat);
  } else {
    const geo = parts([cbox(0.62, 0.42, 0.36, 0, 0, 0, 0x4d5a3b), cbox(0.66, 0.1, 0.4, 0, 0.13, 0, 0x7f8a52), cbox(0.2, 0.1, 0.4, 0, 0.04, 0, 0xf0b03a)]);
    mesh = new THREE.Mesh(geo, charMat);
  }
  group.add(mesh);
  return group;
}
