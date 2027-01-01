// Original low-poly vehicles: sedan, sports car, taxi, police cruiser, van,
// big rig and motorcycle. Each vehicle renders as 1 merged body mesh +
// 1 instanced wheel mesh + a soft blob shadow.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cbox, ccyl, taperedBox, place, beamGeo } from './geo.js';

let vehMat = null, wheelMat = null, shadowMat = null, sirenRedMat = null, sirenBlueMat = null;
const geoCache = new Map();

const GLASS = 0x162d3d, DARK = 0x20252a, CHROME = 0xb8c0c6, FRONT_LIGHT = 0xfff2c2, REAR_LIGHT = 0xdc322c;

export const VEHICLE_TYPES = {
  sedan: {
    label: 'Brickhaven B70', maxSpeed: 27, accel: 10.5, brake: 22, reverse: 8.5, steerRate: 2.0, grip: 6.5, mass: 1.0,
    radius: 1.5, halfW: 0.98, halfL: 2.48, wheelR: 0.36, wheelW: 0.25, seatY: 0.78, headlightY: 0.72,
    wheels: [[0.86, 0.36, 1.42, 1], [-0.86, 0.36, 1.42, 1], [0.86, 0.36, -1.42, 0], [-0.86, 0.36, -1.42, 0]],
  },
  sports: {
    label: 'Vortex GT', maxSpeed: 36, accel: 14.5, brake: 25, reverse: 10, steerRate: 2.45, grip: 7.3, mass: 0.9,
    radius: 1.5, halfW: 1.0, halfL: 2.5, wheelR: 0.36, wheelW: 0.28, seatY: 0.7, headlightY: 0.66,
    wheels: [[0.88, 0.36, 1.42, 1], [-0.88, 0.36, 1.42, 1], [0.88, 0.36, -1.42, 0], [-0.88, 0.36, -1.42, 0]],
  },
  taxi: {
    label: 'City Cab', maxSpeed: 27, accel: 10.5, brake: 22, reverse: 8.5, steerRate: 2.05, grip: 6.5, mass: 1.0,
    radius: 1.5, halfW: 0.98, halfL: 2.48, wheelR: 0.36, wheelW: 0.25, seatY: 0.78, headlightY: 0.72,
    wheels: [[0.86, 0.36, 1.42, 1], [-0.86, 0.36, 1.42, 1], [0.86, 0.36, -1.42, 0], [-0.86, 0.36, -1.42, 0]],
  },
  police: {
    label: 'Brickhaven PD Cruiser', maxSpeed: 31, accel: 12.5, brake: 24, reverse: 9, steerRate: 2.2, grip: 6.9, mass: 1.1,
    radius: 1.52, halfW: 0.98, halfL: 2.48, wheelR: 0.36, wheelW: 0.26, seatY: 0.78, headlightY: 0.72,
    wheels: [[0.86, 0.36, 1.42, 1], [-0.86, 0.36, 1.42, 1], [0.86, 0.36, -1.42, 0], [-0.86, 0.36, -1.42, 0]],
  },
  van: {
    label: 'Hauler Van', maxSpeed: 23, accel: 8.2, brake: 19, reverse: 7, steerRate: 1.75, grip: 5.7, mass: 1.6,
    radius: 1.8, halfW: 1.1, halfL: 3.05, wheelR: 0.42, wheelW: 0.3, seatY: 0.95, headlightY: 0.82,
    wheels: [[0.98, 0.42, 1.78, 1], [-0.98, 0.42, 1.78, 1], [0.98, 0.42, -1.62, 0], [-0.98, 0.42, -1.62, 0]],
  },
  truck: {
    label: 'Big Rig', maxSpeed: 21, accel: 6.2, brake: 17, reverse: 5.5, steerRate: 1.45, grip: 5.2, mass: 2.8,
    radius: 2.45, halfW: 1.3, halfL: 4.85, wheelR: 0.5, wheelW: 0.36, seatY: 1.25, headlightY: 0.95,
    wheels: [[1.1, 0.5, 3.35, 1], [-1.1, 0.5, 3.35, 1], [1.1, 0.5, -1.55, 0], [-1.1, 0.5, -1.55, 0], [1.1, 0.5, -2.95, 0], [-1.1, 0.5, -2.95, 0]],
  },
  bike: {
    label: 'Stingray 650', maxSpeed: 35, accel: 16, brake: 24, reverse: 4, steerRate: 3.4, grip: 6.8, mass: 0.35,
    radius: 0.95, halfW: 0.5, halfL: 1.2, wheelR: 0.33, wheelW: 0.16, seatY: 0.74, headlightY: 0.96, isBike: true,
    wheels: [[0, 0.33, 0.78, 1], [0, 0.33, -0.78, 0]],
  },
};

export function initVehicleResources(tex) {
  if (vehMat) return;
  vehMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  wheelMat = new THREE.MeshLambertMaterial({ color: 0x181a1d });
  shadowMat = new THREE.MeshBasicMaterial({ map: tex.shadow, transparent: true, depthWrite: false, opacity: 0.85, color: 0x000000 });
  sirenRedMat = new THREE.MeshBasicMaterial({ color: 0xff3328, toneMapped: false });
  sirenBlueMat = new THREE.MeshBasicMaterial({ color: 0x2f7dff, toneMapped: false });
}

function merge(parts) {
  const g = mergeGeometries(parts, false);
  parts.forEach((p) => p.dispose());
  return g;
}

function carParts(body, sports = false) {
  const p = [];
  if (!sports) {
    p.push(cbox(1.82, 0.5, 4.42, 0, 0.64, 0, body));
    p.push(cbox(1.84, 0.18, 4.46, 0, 0.4, 0, DARK));
    p.push(cbox(1.7, 0.12, 1.28, 0, 0.92, 1.42, body));
    p.push(cbox(1.7, 0.14, 0.98, 0, 0.93, -1.65, body));
    p.push(place(taperedBox(1.72, 2.45, 1.36, 1.62, 0.56, GLASS), 0, 0.88, -0.18));
    p.push(cbox(1.4, 0.1, 1.55, 0, 1.47, -0.18, body));
    p.push(cbox(0.12, 0.44, 0.12, 0.74, 1.14, -0.2, body));
    p.push(cbox(0.12, 0.44, 0.12, -0.74, 1.14, -0.2, body));
    p.push(cbox(0.17, 0.1, 0.24, 0.99, 1.02, 0.62, body));
    p.push(cbox(0.17, 0.1, 0.24, -0.99, 1.02, 0.62, body));
    p.push(cbox(1.4, 0.06, 0.06, 0, 0.94, -2.1, CHROME));
  } else {
    p.push(cbox(1.88, 0.36, 4.44, 0, 0.58, 0, body));
    p.push(cbox(1.9, 0.16, 4.5, 0, 0.38, 0, DARK));
    p.push(cbox(1.76, 0.12, 1.52, 0, 0.8, 1.38, body));
    p.push(cbox(1.74, 0.14, 0.92, 0, 0.82, -1.74, body));
    p.push(place(taperedBox(1.66, 2.05, 1.2, 1.22, 0.46, GLASS), 0, 0.8, -0.26));
    p.push(cbox(1.26, 0.08, 1.22, 0, 1.3, -0.26, body));
    p.push(cbox(0.12, 0.36, 0.1, 0.68, 1.02, -0.28, body));
    p.push(cbox(0.12, 0.36, 0.1, -0.68, 1.02, -0.28, body));
    // racing stripe + spoiler
    p.push(cbox(0.36, 0.03, 1.5, 0, 0.875, 1.36, 0xf5e8ca));
    p.push(cbox(0.36, 0.03, 0.9, 0, 0.905, -1.74, 0xf5e8ca));
    p.push(cbox(1.76, 0.075, 0.42, 0, 1.2, -2.12, body));
    p.push(cbox(0.08, 0.32, 0.2, 0.66, 1.04, -2.08, DARK));
    p.push(cbox(0.08, 0.32, 0.2, -0.66, 1.04, -2.08, DARK));
    p.push(cbox(0.07, 0.1, 0.34, 0.962, 0.66, 0.1, 0xf5e8ca));
    p.push(cbox(0.07, 0.1, 0.34, -0.962, 0.66, 0.1, 0xf5e8ca));
    p.push(cbox(0.17, 0.09, 0.22, 1.0, 0.95, 0.58, body));
    p.push(cbox(0.17, 0.09, 0.22, -1.0, 0.95, 0.58, body));
  }
  // bumpers, grille, lamps, plates
  p.push(cbox(1.88, 0.2, 0.25, 0, 0.5, 2.28, DARK));
  p.push(cbox(1.88, 0.2, 0.25, 0, 0.5, -2.28, DARK));
  p.push(cbox(0.86, 0.18, 0.08, 0, 0.74, sports ? 2.22 : 2.225, 0x121518));
  for (const s of [-1, 1]) {
    p.push(cbox(0.4, 0.16, 0.1, s * 0.62, sports ? 0.7 : 0.74, sports ? 2.2 : 2.21, FRONT_LIGHT));
    p.push(cbox(0.42, 0.15, 0.08, s * 0.62, 0.78, sports ? -2.23 : -2.22, REAR_LIGHT));
    p.push(cbox(0.06, 0.11, 0.24, s * 0.94, 0.62, 1.3, REAR_LIGHT));
    p.push(cbox(0.06, 0.11, 0.24, s * 0.94, 0.62, -1.3, REAR_LIGHT));
  }
  p.push(cbox(0.42, 0.13, 0.035, 0, 0.48, 2.43, 0xefe4c8));
  p.push(cbox(0.42, 0.13, 0.035, 0, 0.52, -2.425, 0xefe4c8));
  // exhaust pipes
  p.push(ccyl(0.045, 0.045, 0.22, 6, 0.45, 0.32, -2.3, CHROME, Math.PI / 2, 0, 0));
  p.push(ccyl(0.045, 0.045, 0.22, 6, -0.45, 0.32, -2.3, CHROME, Math.PI / 2, 0, 0));
  return p;
}

function buildVehicleGeo(type, colorHex) {
  const key = type + ':' + colorHex;
  if (geoCache.has(key)) return geoCache.get(key);
  const body = colorHex;
  let parts;
  if (type === 'sports') {
    parts = carParts(body, true);
  } else if (type === 'taxi') {
    parts = carParts(body, false);
    parts.push(cbox(0.95, 0.24, 0.34, 0, 1.66, -0.18, 0xfff0bd));
    parts.push(cbox(0.5, 0.16, 0.36, 0, 1.67, -0.18, 0x17191c));
    for (const s of [-1, 1]) {
      for (let k = 0; k < 6; k++) parts.push(cbox(0.03, 0.14, 0.26, s * 0.94, 0.72, -0.9 + k * 0.36 + (s > 0 ? 0.18 : 0), k % 2 ? 0x1a1a1a : 0xf0b23a));
    }
  } else if (type === 'police') {
    parts = carParts(0xece9e1, false);
    for (const s of [-1, 1]) {
      parts.push(cbox(0.035, 0.47, 2.15, s * 0.938, 0.63, -0.02, 0x18263c));
      parts.push(cbox(0.04, 0.2, 0.55, s * 0.946, 0.64, 0.52, 0xe7b33a));
    }
    parts.push(cbox(1.5, 0.12, 0.1, 0, 0.62, 2.47, 0x1b1e22));
    parts.push(cbox(0.1, 0.42, 0.1, -0.55, 0.72, 2.47, 0x1b1e22));
    parts.push(cbox(0.1, 0.42, 0.1, 0.55, 0.72, 2.47, 0x1b1e22));
    parts.push(cbox(1.15, 0.1, 0.32, 0, 1.55, -0.18, 0x23272c));
    parts.push(cbox(0.46, 0.1, 0.28, -0.3, 1.66, -0.18, 0x7a1f1a)); // dark lenses (glow meshes overlay)
    parts.push(cbox(0.46, 0.1, 0.28, 0.3, 1.66, -0.18, 0x1a3a78));
  } else if (type === 'van') {
    parts = [
      cbox(2.04, 1.85, 4.7, 0, 1.26, -0.15, body),
      cbox(2.06, 0.3, 4.86, 0, 0.45, 0, DARK),
      cbox(1.98, 0.1, 4.66, 0, 2.22, -0.15, 0xdcd4c2),
      cbox(1.94, 0.42, 0.74, 0, 0.86, 2.55, body),
      cbox(2.08, 0.24, 0.25, 0, 0.56, 2.95, DARK),
      cbox(2.08, 0.24, 0.25, 0, 0.56, -2.6, DARK),
      cbox(1.86, 0.7, 0.08, 0, 1.66, 2.21, GLASS),
      cbox(0.85, 0.62, 0.08, 0, 1.64, 2.205, 0x223d50, 0, 0, 0.0),
      cbox(0.06, 0.62, 1.25, 1.04, 1.66, 1.05, GLASS),
      cbox(0.06, 0.62, 1.25, -1.04, 1.66, 1.05, GLASS),
      cbox(0.065, 0.09, 4.2, 1.04, 1.15, -0.3, 0xd8d0bf),
      cbox(0.065, 0.09, 4.2, -1.04, 1.15, -0.3, 0xd8d0bf),
      cbox(1.2, 0.1, 0.08, 0, 2.3, -2.52, 0x343a40),
      cbox(0.1, 1.65, 0.08, 0, 1.26, -2.52, 0x343a40),
      cbox(1.6, 0.08, 2.3, 0, 2.36, -0.35, 0x3b4046),
    ];
    for (const s of [-1, 1]) {
      parts.push(cbox(0.36, 0.22, 0.08, s * 0.68, 0.88, 2.55, FRONT_LIGHT));
      parts.push(cbox(0.22, 0.45, 0.08, s * 0.82, 1.02, -2.52, REAR_LIGHT));
    }
    parts.push(cbox(0.42, 0.13, 0.035, 0, 0.62, 3.08, 0xefe4c8));
  } else if (type === 'truck') {
    parts = [
      cbox(2.36, 2.25, 2.15, 0, 1.75, 3.1, body),
      cbox(2.08, 0.74, 0.08, 0, 2.36, 4.19, GLASS),
      cbox(2.42, 0.16, 0.6, 0, 2.92, 4.0, body),
      cbox(1.55, 0.82, 0.1, 0, 1.38, 4.19, 0x2a2f34),
      cbox(2.46, 0.34, 0.28, 0, 0.66, 4.32, CHROME),
      cbox(2.08, 0.32, 7.3, 0, 0.72, -0.35, 0x2c3136),
      cbox(2.48, 2.9, 7.0, 0, 2.2, -1.35, 0xe8e1d2),
      cbox(2.52, 0.42, 7.04, 0, 1.38, -1.35, body),
      cbox(2.5, 0.14, 7.04, 0, 3.6, -1.35, 0xd1c9b8),
      cbox(0.1, 2.8, 0.08, 0, 2.2, -4.87, 0x4a5056),
      cbox(2.2, 0.1, 0.1, 0, 2.95, -4.88, 0x4a5056),
      cbox(2.2, 0.1, 0.1, 0, 1.45, -4.88, 0x4a5056),
    ];
    for (const s of [-1, 1]) {
      parts.push(cbox(0.38, 0.24, 0.08, s * 0.86, 0.94, 4.2, FRONT_LIGHT));
      parts.push(cbox(0.28, 0.26, 0.08, s * 0.92, 0.92, -4.87, REAR_LIGHT));
      parts.push(ccyl(0.09, 0.09, 2.6, 6, s * 1.02, 2.5, 2.05, CHROME));
      parts.push(ccyl(0.38, 0.38, 1.35, 8, s * 1.06, 0.72, 0.35, 0x8a9196, 0, 0, Math.PI / 2));
      parts.push(cbox(0.14, 0.1, 0.3, s * 1.08, 2.05, 3.9, 0x2a2f34));
      parts.push(cbox(0.36, 0.12, 0.78, s * 0.88, 1.6, 3.72, 0x262b30, 0, 0, 0));
    }
    parts.push(cbox(1.55, 0.62, 0.1, 0, 2.2, 4.2, 0x2a2f34));
    parts.push(cbox(0.42, 0.14, 0.04, 0, 0.7, 4.48, 0xefe4c8));
  } else if (type === 'bike') {
    parts = [
      cbox(0.28, 0.28, 1.45, 0, 0.72, 0, DARK),
      place(taperedBox(0.44, 0.95, 0.32, 0.72, 0.36, body), 0, 0.82, 0.16),
      cbox(0.4, 0.14, 0.74, 0, 0.96, -0.42, 0x1c1f22),
      cbox(0.46, 0.36, 0.56, 0, 0.58, 0.04, 0x454c53),
      cbox(0.12, 0.12, 0.95, 0.3, 0.46, -0.38, CHROME),
      cbox(0.74, 0.07, 0.07, 0, 1.1, 0.7, 0x22262a),
      cbox(0.28, 0.24, 0.2, 0, 0.95, 0.92, 0xfff0bd),
      cbox(0.2, 0.1, 0.08, 0, 0.86, -0.94, REAR_LIGHT),
      cbox(0.3, 0.14, 0.85, 0, 0.62, -0.72, 0x15181b),
      cbox(0.3, 0.12, 0.55, 0, 0.62, 0.68, body),
    ];
    for (const s of [-1, 1]) {
      parts.push(beamGeo(s * 0.14, 0.36, 0.78, s * 0.28, 1.1, 0.7, 0.045, CHROME, 5));
      parts.push(beamGeo(s * 0.14, 0.36, -0.78, s * 0.2, 0.82, -0.32, 0.05, DARK, 5));
    }
  } else {
    parts = carParts(body, false);
  }
  const g = merge(parts);
  geoCache.set(key, g);
  return g;
}

export function getVehicleConfig(type) { return VEHICLE_TYPES[type] || VEHICLE_TYPES.sedan; }

export function createVehicleVisual(type, colorHex = 0xb83a2e, name) {
  const cfg = getVehicleConfig(type);
  const group = new THREE.Group(); group.name = 'vehicle-' + type;
  group.rotation.order = 'YXZ';
  const bodyGeo = buildVehicleGeo(type, colorHex);
  const body = new THREE.Mesh(bodyGeo, vehMat);
  body.matrixAutoUpdate = false; body.updateMatrix();
  group.add(body);
  // wheels: unit cylinder rotated so its axis is X, instanced
  const wg = new THREE.CylinderGeometry(1, 1, 1, 10, 1);
  wg.rotateZ(Math.PI / 2);
  const wheels = new THREE.InstancedMesh(wg, wheelMat, cfg.wheels.length);
  wheels.frustumCulled = false;
  group.add(wheels);
  // blob shadow
  const sg = new THREE.PlaneGeometry(1, 1); sg.rotateX(-Math.PI / 2);
  const shadow = new THREE.Mesh(sg, shadowMat);
  shadow.scale.set(cfg.halfW * 2.0 + 0.9, 1, cfg.halfL * 2.0 + 0.7);
  shadow.position.y = 0.07; shadow.renderOrder = 1;
  group.add(shadow);
  let sirenRed = null, sirenBlue = null;
  if (type === 'police') {
    sirenRed = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.24), sirenRedMat);
    sirenBlue = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.15, 0.24), sirenBlueMat);
    sirenRed.position.set(-0.31, 1.72, -0.18); sirenBlue.position.set(0.31, 1.72, -0.18);
    sirenRed.visible = false; sirenBlue.visible = false;
    group.add(sirenRed, sirenBlue);
  }
  const visual = {
    type, name: name || cfg.label, color: colorHex, cfg, group, body, wheels, shadow, sirenRed, sirenBlue,
    roll: 0, lean: 0, sirenOn: false, wheelCount: cfg.wheels.length,
  };
  updateWheels(visual, 0, 0, 0);
  return visual;
}

const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _s = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0), _xAxis = new THREE.Vector3(1, 0, 0);

export function updateWheels(visual, dt, speed, steer) {
  const cfg = visual.cfg;
  visual.roll += (speed / cfg.wheelR) * dt;
  const steerAngle = steer * 0.48;
  for (let i = 0; i < cfg.wheels.length; i++) {
    const w = cfg.wheels[i];
    _p.set(w[0], w[1], w[2]);
    _q.setFromAxisAngle(_yAxis, w[3] ? steerAngle : 0);
    _q2.setFromAxisAngle(_xAxis, visual.roll);
    _q.multiply(_q2);
    _s.set(cfg.wheelW, cfg.wheelR, cfg.wheelR);
    _m.compose(_p, _q, _s);
    visual.wheels.setMatrixAt(i, _m);
  }
  visual.wheels.instanceMatrix.needsUpdate = true;
}

export function updateSiren(visual, on, t) {
  if (!visual.sirenRed) return;
  visual.sirenOn = on;
  const phase = Math.floor(t * 7) % 2;
  visual.sirenRed.visible = on && phase === 0;
  visual.sirenBlue.visible = on && phase === 1;
}
