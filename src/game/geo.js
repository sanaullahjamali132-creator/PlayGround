// Lightweight geometry helpers: everything in Brickhaven is built from boxes,
// cylinders and prisms and merged into a handful of draw calls.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TILE_METERS } from './textures.js';

const _c = new THREE.Color();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();

export function setGeoColor(geo, hexOrColor) {
  _c.set(hexOrColor);
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { arr[i * 3] = _c.r; arr[i * 3 + 1] = _c.g; arr[i * 3 + 2] = _c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geo;
}

export function tintColors(geo, hexOrColor) { return setGeoColor(geo, hexOrColor); }

// Transform a geometry in place: optional euler rotation and translation.
export function place(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _m.compose(new THREE.Vector3(x, y, z), _q, new THREE.Vector3(sx, sy, sz));
  geo.applyMatrix4(_m);
  return geo;
}

export function cbox(w, h, d, x, y, z, color, ry = 0, rx = 0, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  setGeoColor(g, color);
  if (ry || rx || rz) place(g, 0, 0, 0, rx, ry, rz);
  g.translate(x, y, z);
  return g;
}

export function ccyl(rt, rb, h, seg, x, y, z, color, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1);
  setGeoColor(g, color);
  if (ry || rx || rz) place(g, 0, 0, 0, rx, ry, rz);
  g.translate(x, y, z);
  return g;
}

export function csphere(r, ws, hs, x, y, z, color, sy = 1) {
  const g = new THREE.SphereGeometry(r, ws, hs);
  setGeoColor(g, color);
  if (sy !== 1) g.scale(1, sy, 1);
  g.translate(x, y, z);
  return g;
}

// Deform a box into a frustum: bottom wb x db, top wt x dt, height h, sitting on y=0.
export function taperedBox(wb, db, wt, dt, h, color) {
  const g = new THREE.BoxGeometry(wb, h, db);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 0) { p.setX(i, p.getX(i) * (wt / wb)); p.setZ(i, p.getZ(i) * (dt / db)); }
  }
  g.translate(0, h / 2, 0);
  g.computeVertexNormals();
  setGeoColor(g, color);
  return g;
}

// A gable roof prism (ridge along Z). Base width w, depth d, rise rh.
export function gableRoof(w, d, rh, color) {
  const hw = w / 2, hd = d / 2;
  const v = [
    // left slope
    -hw, 0, -hd, 0, rh, -hd, 0, rh, hd, -hw, 0, hd,
    // right slope
    hw, 0, -hd, hw, 0, hd, 0, rh, hd, 0, rh, -hd,
    // back gable (z=-hd)
    -hw, 0, -hd, hw, 0, -hd, 0, rh, -hd,
    // front gable (z=+hd)
    -hw, 0, hd, 0, rh, hd, hw, 0, hd,
    // bottom
    -hw, 0, -hd, -hw, 0, hd, hw, 0, hd, hw, 0, -hd,
  ];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  const uv = [];
  for (let i = 0; i < v.length / 3; i++) uv.push(0, 0);
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex([...Array(v.length / 3).keys()]);
  g.computeVertexNormals();
  setGeoColor(g, color);
  return g;
}

// Box with UVs scaled so facade textures tile every `tile` meters.
export function facadeBox(w, h, d, tile = TILE_METERS) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const su = [d / tile, d / tile, w / tile, w / tile, w / tile, w / tile];
  const sv = [h / tile, h / tile, d / tile, d / tile, h / tile, h / tile];
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * su[f], uv.getY(i) * sv[f]);
    }
  }
  return g;
}

// Box with planar UVs scaled by meters/tileMeters (for ground slabs using tiling textures).
export function tiledBox(w, h, d, tile = 4, topOnlyUV = false) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const su = [d / tile, d / tile, w / tile, w / tile, w / tile, w / tile];
  const sv = [h / tile, h / tile, d / tile, d / tile, h / tile, h / tile];
  for (let f = 0; f < 6; f++) {
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, uv.getX(i) * su[f], uv.getY(i) * sv[f]);
    }
  }
  return g;
}

export function tiledPlane(w, d, tile = 4) {
  const g = new THREE.PlaneGeometry(w, d, 1, 1);
  g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (w / tile), uv.getY(i) * (d / tile));
  return g;
}

// A rounded beam (cylinder) between two 3D points, vertex-coloured.
export function beamGeo(ax, ay, az, bx, by, bz, radius, color, seg = 5) {
  const a = new THREE.Vector3(ax, ay, az), b = new THREE.Vector3(bx, by, bz);
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(radius, radius, len, seg, 1);
  setGeoColor(g, color);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  _m.compose(mid, q, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(_m);
  return g;
}

export class StaticBatch {
  constructor() { this.groups = new Map(); }
  add(key, geo) {
    let arr = this.groups.get(key);
    if (!arr) { arr = []; this.groups.set(key, arr); }
    arr.push(geo);
    return geo;
  }
  addColored(geo, key = 'prop') { return this.add(key, geo); }
  build(materials) {
    const group = new THREE.Group();
    group.name = 'static-world';
    for (const [key, arr] of this.groups) {
      const mat = materials[key];
      if (!mat) { console.warn('Missing static material', key); continue; }
      const merged = mergeGeometries(arr, false);
      if (!merged) { console.warn('Merge failed for', key); continue; }
      merged.computeBoundingSphere();
      const mesh = new THREE.Mesh(merged, mat);
      mesh.matrixAutoUpdate = false;
      mesh.frustumCulled = true;
      if (key === 'glow' || key === 'markings') mesh.renderOrder = 1;
      group.add(mesh);
      arr.forEach((g) => g.dispose());
    }
    return group;
  }
}
