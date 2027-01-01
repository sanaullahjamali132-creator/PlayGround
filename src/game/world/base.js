// Terrain, roads, road markings, bridge, pier, beach, fields.
import * as THREE from 'three';
import {
  GRID_ROADS, ROAD_HALF, CITY, BEACH, PIER, BRIDGE, blockCenter, isCityLand, isBeach, isCountry,
} from '../constants.js';
import { cbox, ccyl, csphere, gableRoof, place, tiledBox, beamGeo, setGeoColor } from '../geo.js';

export const FIELDS = [
  { minX: 486, maxX: 586, minZ: -228, maxZ: -86 },
  { minX: 706, maxX: 752, minZ: -125, maxZ: 85 },
  { minX: 458, maxX: 548, minZ: 92, maxZ: 214 },
];

function slabTop(B, key, w, h, d, x, top, z, tile = 4) {
  B.add(key, place(tiledBox(w, h, d, tile), x, top - h / 2, z));
}

function palm(B, x, z, s = 1, lean = 0.12) {
  const trunkH = 5.2 * s;
  for (let i = 0; i < 4; i++) {
    const t = i / 4;
    B.addColored(ccyl(0.17 * s - t * 0.02, 0.22 * s - t * 0.02, trunkH / 4 + 0.15, 5,
      x + Math.sin(lean) * (t * trunkH), 0.1 + trunkH * (t + 0.125), z, i % 2 ? 0x7d5b3d : 0x8b6746, 0, 0, -lean));
  }
  const cx = x + Math.sin(lean) * trunkH, cy = 0.1 + trunkH + 0.1, cz = z;
  const frondGeo = () => {
    const g = new THREE.BoxGeometry(0.85 * s, 0.12 * s, 3.3 * s);
    setCol(g, 0x4a8f45);
    g.translate(0, 0, 1.65 * s);
    return g;
  };
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + x * 0.3;
    const g = frondGeo();
    place(g, 0, 0, 0, 0.5 + (i % 2) * 0.18, a, 0);
    g.translate(cx, cy, cz);
    if (i % 2) setCol(g, 0x3d7d3c);
    B.addColored(g);
  }
  B.addColored(csphere(0.28 * s, 6, 4, cx, cy - 0.1, cz, 0x6b4a2c));
  B.addColored(csphere(0.25 * s, 6, 4, cx + 0.35, cy - 0.15, cz + 0.2, 0x6b4a2c));
}

function setCol(geo, color) {
  return setGeoColor(geo, color);
}

function roadLines(B, { axis, center, from, to, crossings, laneOffsets = [-4, 4], y, dash = true }) {
  // axis 'x' means the road runs along X at z=center
  const yellow = 0xe2b23a, white = 0xd8d4c8;
  const half = axis === 'x' ? 0.17 : 0.17;
  // continuous double yellow, split around crossings
  const cuts = [...crossings].sort((a, b) => a - b);
  let start = from;
  const spans = [];
  for (const c of cuts) {
    if (c - 10 > start) spans.push([start, Math.min(c - 10, to)]);
    start = Math.max(start, c + 10);
  }
  if (start < to) spans.push([start, to]);
  for (const [a, b] of spans) {
    const len = b - a, mid = (a + b) / 2;
    for (const off of [-half, half]) {
      if (axis === 'x') B.add('glow', cbox(len, 0.022, 0.12, mid, y, center + off, yellow));
      else B.add('glow', cbox(0.12, 0.022, len, center + off, y, mid, yellow));
    }
    if (dash) {
      const step = 8, dashLen = 3.1;
      let p = a + 1.5;
      while (p + dashLen <= b) {
        for (const off of laneOffsets) {
          if (axis === 'x') B.add('glow', cbox(dashLen, 0.022, 0.14, p + dashLen / 2, y, center + off, white));
          else B.add('glow', cbox(0.14, 0.022, dashLen, center + off, y, p + dashLen / 2, white));
        }
        p += step;
      }
    }
  }
}

export function buildBase(ctx) {
  const { B, cw, tex } = ctx;
  // ------------------------------- water --------------------------------
  const waterGeo = new THREE.PlaneGeometry(1640, 1180, 1, 1);
  waterGeo.rotateX(-Math.PI / 2);
  const uv = waterGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 36, uv.getY(i) * 26);
  tex.water.repeat.set(1, 1);
  const waterMat = new THREE.MeshPhongMaterial({ map: tex.water, color: 0xffffff, shininess: 80, specular: new THREE.Color(0x8fc5d6) });
  const water = new THREE.Mesh(waterGeo, waterMat);
  water.position.set(220, -0.52, -25);
  water.matrixAutoUpdate = false; water.updateMatrix();
  water.name = 'bay-water';
  ctx.scene.add(water);
  ctx.waterMat = waterMat;

  // ------------------------------ landmasses -----------------------------
  slabTop(B, 'concrete', 660, 1.4, 660, 0, 0.0, 0, 4); // city plinth
  slabTop(B, 'grass', 344, 1.25, 672, 600, 0.05, 0, 7); // countryside
  slabTop(B, 'sand', 440, 0.6, 45, -38, 0.10, 351.5, 5); // sunset beach
  slabTop(B, 'wood', 440, 0.10, 5.2, -38, 0.16, 331.6, 3); // boardwalk
  // beach side sea wall
  B.addColored(cbox(440, 0.5, 0.5, -38, -0.05, 374.25, 0xb8ad98));

  // ------------------------------- city roads ----------------------------
  for (const c of GRID_ROADS) {
    slabTop(B, 'asphalt', 648, 0.06, 16, 0, 0.03, c, 6); // east-west
    slabTop(B, 'asphalt', 16, 0.06, 648, c, 0.034, 0, 6); // north-south
  }
  const markY = 0.062;
  for (const c of GRID_ROADS) {
    roadLines(B, { axis: 'x', center: c, from: -324, to: 324, crossings: GRID_ROADS, laneOffsets: [-4, 4], y: markY });
    roadLines(B, { axis: 'z', center: c, from: -324, to: 324, crossings: GRID_ROADS, laneOffsets: [-4, 4], y: markY });
  }
  // zebra crossings around every intersection
  for (const rx of GRID_ROADS) for (const rz of GRID_ROADS) {
    for (let k = -2; k <= 2; k++) {
      const off = k * 2.35;
      B.add('glow', cbox(0.6, 0.024, 2.5, rx + off, markY, rz - 10.4, 0xdcd8cc));
      B.add('glow', cbox(0.6, 0.024, 2.5, rx + off, markY, rz + 10.4, 0xdcd8cc));
      B.add('glow', cbox(2.5, 0.024, 0.6, rx - 10.4, markY, rz + off, 0xdcd8cc));
      B.add('glow', cbox(2.5, 0.024, 0.6, rx + 10.4, markY, rz + off, 0xdcd8cc));
    }
  }

  // ----------------------------- country roads ---------------------------
  slabTop(B, 'asphalt', 338, 0.06, 14, 594, 0.075, 0, 6);
  slabTop(B, 'asphalt', 12, 0.06, 464, 670, 0.076, 0, 6);
  slabTop(B, 'asphalt', 110, 0.06, 10, 615, 0.076, -160, 6);
  slabTop(B, 'asphalt', 110, 0.06, 10, 615, 0.076, 170, 6);
  const cy = 0.098;
  roadLines(B, { axis: 'x', center: 0, from: 434, to: 760, crossings: [670], laneOffsets: [-3.4, 3.4], y: cy, dash: true });
  roadLines(B, { axis: 'z', center: 670, from: -230, to: 230, crossings: [-160, 0, 170], laneOffsets: [-2.6, 2.6], y: cy, dash: true });
  roadLines(B, { axis: 'x', center: -160, from: 562, to: 664, crossings: [], laneOffsets: [], y: cy, dash: false });
  roadLines(B, { axis: 'x', center: 170, from: 562, to: 664, crossings: [], laneOffsets: [], y: cy, dash: false });

  // ------------------------------- fields --------------------------------
  for (const f of FIELDS) {
    const w = f.maxX - f.minX, d = f.maxZ - f.minZ;
    B.add('field', place(tiledBox(w, 0.03, d, 10), (f.minX + f.maxX) / 2, 0.064, (f.minZ + f.maxZ) / 2));
    // fence posts & rail
    const col = 0x8a6a45;
    for (let x = f.minX; x <= f.maxX + 0.1; x += 8) {
      B.addColored(cbox(0.24, 1.25, 0.24, x, 0.68, f.minZ, col));
      B.addColored(cbox(0.24, 1.25, 0.24, x, 0.68, f.maxZ, col));
    }
    for (let z = f.minZ; z <= f.maxZ + 0.1; z += 8) {
      B.addColored(cbox(0.24, 1.25, 0.24, f.minX, 0.68, z, col));
      B.addColored(cbox(0.24, 1.25, 0.24, f.maxX, 0.68, z, col));
    }
    B.addColored(cbox(w, 0.13, 0.12, (f.minX + f.maxX) / 2, 0.92, f.minZ, col));
    B.addColored(cbox(w, 0.13, 0.12, (f.minX + f.maxX) / 2, 0.92, f.maxZ, col));
    B.addColored(cbox(0.12, 0.13, d, f.minX, 0.92, (f.minZ + f.maxZ) / 2, col));
    B.addColored(cbox(0.12, 0.13, d, f.maxX, 0.92, (f.minZ + f.maxZ) / 2, col));
  }

  // ------------------------------- bridge --------------------------------
  const steel = 0xc8552f, steelDark = 0x9a3e24;
  slabTop(B, 'asphalt', 108, 0.26, 16.6, 379, 0.06, 0, 6);
  // underside girder arches
  for (const z of [-5.2, 0, 5.2]) B.addColored(cbox(104, 0.9, 0.7, 379, -0.5, z, steelDark));
  // railings
  for (const z of [-8.25, 8.25]) {
    B.addColored(cbox(104, 0.16, 0.2, 379, 1.2, z, steel));
    B.addColored(cbox(104, 0.1, 0.14, 379, 0.72, z, steel));
    for (let x = 328; x <= 430; x += 4.5) B.addColored(cbox(0.18, 1.2, 0.18, x, 0.68, z, steel));
  }
  // towers
  for (const tx of [352, 406]) {
    for (const z of [-9.4, 9.4]) {
      B.addColored(cbox(1.5, 27, 1.5, tx, 12.6, z, steel));
      B.addColored(cbox(2.1, 1.0, 2.1, tx, 0.45, z, steelDark));
    }
    B.addColored(cbox(1.3, 1.3, 20.2, tx, 25.6, 0, steel));
    B.addColored(cbox(0.9, 0.9, 19.0, tx, 11.2, 0, steelDark));
    B.addColored(cbox(0.7, 0.7, 1.6, tx, 25.6, -10.6, 0xffc857));
    B.addColored(cbox(0.7, 0.7, 1.6, tx, 25.6, 10.6, 0xffc857));
  }
  // suspension cables
  const cableR = 0.115;
  for (const z of [-9.4, 9.4]) {
    B.addColored(beamGeo(326, 1.3, z, 352, 25.4, z, cableR * 1.3, steelDark, 5));
    B.addColored(beamGeo(432, 1.3, z, 406, 25.4, z, cableR * 1.3, steelDark, 5));
    let prev = { x: 352, y: 25.2 };
    for (let i = 1; i <= 8; i++) {
      const x = 352 + (54 * i) / 8;
      const t = Math.abs(x - 379) / 27;
      const y = 6.2 + 19 * Math.pow(t, 1.15);
      B.addColored(beamGeo(prev.x, prev.y, z, x, y, z, cableR, 0xe06a3e, 5));
      if (i > 0 && i < 8) {
        B.addColored(cbox(0.1, y - 0.3, 0.1, x, 0.5 + (y - 0.3) / 2, z, steelDark));
      }
      prev = { x, y };
    }
  }
  // vertical suspenders on side spans
  for (let x = 332; x <= 348; x += 5.3) {
    const y = 1.3 + (x - 326) / 26 * 24.1;
    for (const z of [-9.4, 9.4]) B.addColored(cbox(0.09, y - 0.2, 0.09, x, 0.55 + (y - 0.2) / 2, z, steelDark));
  }
  for (let x = 410; x <= 428; x += 5.3) {
    const y = 1.3 + (432 - x) / 26 * 24.1;
    for (const z of [-9.4, 9.4]) B.addColored(cbox(0.09, y - 0.2, 0.09, x, 0.55 + (y - 0.2) / 2, z, steelDark));
  }
  // bridge name plates on towers
  ctx.signs.add({ text: 'RIVERSIDE BRIDGE', x: 352, y: 14.6, z: 10.24, w: 7.2, h: 1.8, ry: 0, bg: '#7e2e1b', fg: '#ffe9c2', accent: '#ffc857', sub: 'EST. 1958' });

  // --------------------------- harbor pier --------------------------------
  slabTop(B, 'wood', 28, 0.18, 57, -120, 0.16, 357.5, 3);
  for (const x of [-131.5, -108.5]) {
    for (let z = 336; z <= 383; z += 7.5) {
      B.addColored(ccyl(0.42, 0.5, 7.5, 6, x, -2.9, z, 0x5a3c28));
      B.addColored(ccyl(0.47, 0.47, 0.3, 6, x, 0.45, z, 0x3c2a1d));
    }
    B.addColored(cbox(0.28, 0.22, 54, x, 1.02, 357.5, 0x6b4a30));
    for (let z = 333; z <= 382; z += 7) B.addColored(cbox(0.2, 1.0, 0.2, x, 0.66, z, 0x6b4a30));
  }
  // gantry crane straddling the pier
  const orange = 0xe0732c, orangeD = 0xb5561f;
  for (const gx of [-132.2, -107.8]) {
    for (const gz of [337.5, 349.5]) {
      B.addColored(cbox(0.95, 12.6, 0.95, gx, 6.45, gz, orange));
      cw.addCircle(gx, gz, 0.75, 13, 'crane');
    }
    B.addColored(cbox(1.0, 1.05, 14.2, gx, 12.9, 343.5, orange));
    B.addColored(beamGeo(gx, 8.6, 338.2, gx, 11.8, 348.8, 0.24, orangeD, 5));
  }
  B.addColored(cbox(26.4, 1.1, 1.05, -120, 13.0, 337.5, orange));
  B.addColored(cbox(26.4, 1.1, 1.05, -120, 13.0, 349.5, orange));
  B.addColored(cbox(2.8, 1.3, 4.2, -115.5, 12.1, 343.5, 0x2f3940));
  B.addColored(cbox(0.25, 4.0, 0.25, -115.5, 9.9, 343.5, 0x23282c));
  B.addColored(cbox(2.5, 2.6, 5.6, -115.5, 7.0, 343.5, 0x2b7b95));
  B.addColored(cbox(2.58, 0.35, 5.68, -115.5, 7.4, 343.5, 0x1f5f73));
  // crate stacks on the pier edges
  for (const [x, z, w, h, d, c] of [[-129.5, 371, 4.2, 2.4, 4.2, 0xb9823a], [-129.7, 366, 3.2, 1.7, 3.2, 0x8d6a3d], [-110.3, 376, 4.4, 2.7, 4.4, 0x2f6f8a], [-110.2, 371.5, 3.0, 1.5, 3.0, 0x9a5636]]) {
    B.addColored(cbox(w, h, d, x, 0.16 + h / 2, z, c));
    cw.addBox(x - w / 2, x + w / 2, z - d / 2, z + d / 2, 3, 'crate');
  }
  ctx.signs.add({ text: 'PIER 9', x: -106.0, y: 6.0, z: 343.5, w: 5.5, h: 1.4, ry: Math.PI / 2, bg: '#173142', fg: '#ffe8c4', accent: '#ffb03a', sub: 'HARBOR DOCKS' });

  // ------------------------------- beach props ----------------------------
  // lifeguard towers
  for (const [hx, hz] of [[-10, 360], [102, 362], [160, 358]]) {
    const wood = 0xd8b98c, woodD = 0xc29f70;
    for (const dx of [-1.6, 1.6]) for (const dz of [-1.6, 1.6]) B.addColored(cbox(0.22, 3.2, 0.22, hx + dx, 1.72, hz + dz, woodD));
    B.addColored(cbox(4.3, 0.25, 4.3, hx, 3.42, hz, wood));
    B.addColored(cbox(3.4, 2.0, 3.4, hx, 4.55, hz, 0x8fd0d6));
    B.addColored(cbox(3.8, 0.22, 3.8, hx, 5.68, hz, 0xe16a4a));
    B.addColored(placeAt(hx, 5.76, hz)(gableRoof(4.5, 4.5, 1.0, 0xd9583f)), 'prop');
    B.addColored(cbox(1.2, 0.1, 0.4, hx, 4.7, hz + 1.72, 0x1e3d4d));
    cw.addBox(hx - 1.9, hx + 1.9, hz - 1.9, hz + 1.9, 6, 'lifeguard');
  }
  // umbrellas & towels
  const umbrellaCols = [0xe34c3c, 0x2b8ea8, 0xf2b632, 0xdf5c8e, 0x3c9c6e, 0xf07f2e];
  const rngU = ctx.rng;
  for (let i = 0; i < 26; i++) {
    const ux = -240 + rngU() * 405;
    const uz = 338 + rngU() * 30;
    if (Math.abs(ux + 120) < 17 && uz > 335) continue; // keep the pier approach clear
    const c = umbrellaCols[i % umbrellaCols.length];
    B.addColored(ccyl(0.07, 0.09, 2.9, 5, ux, 1.55, uz, 0xf0e6d2));
    B.addColored(ccyl(0.1, 2.3, 0.75, 8, ux, 3.08, uz, c));
    B.addColored(ccyl(2.3, 2.34, 0.1, 8, ux, 2.74, uz, 0xfff3dd));
    const ta = rngU() * 0.8 - 0.4;
    B.addColored(cbox(1.0, 0.06, 2.1, ux + 1.2, 0.16, uz + 0.6, [0x2c7fa0, 0xe8d7b5, 0xe0614d, 0x47a07b][i % 4], ta));
  }
  // surf shack on the promenade (inside block 6,7 handled in blocks too) — add a few palms
  const palmSpots = [[-244, 337], [-205, 344], [-182, 357], [-150, 351], [-72, 345], [-40, 363], [18, 349], [52, 360], [132, 344], [176, 354]];
  for (const [px, pz] of palmSpots) palm(B, px, pz, 0.95 + ((px * 7) % 5) * 0.04, (px % 3 === 0 ? 0.1 : -0.08));
  // beach sign
  ctx.signs.add({ text: 'SUNSET BEACH', x: 148, y: 2.4, z: 336.2, w: 12, h: 3, ry: 0, bg: '#0f5566', fg: '#fff0cc', accent: '#ffb03a', sub: 'BRICKHAVEN PARKS DEPT.' });
  B.addColored(cbox(0.35, 3.4, 0.35, 143.5, 1.8, 336.0, 0x7c5a3a));
  B.addColored(cbox(0.35, 3.4, 0.35, 152.5, 1.8, 336.0, 0x7c5a3a));

  // keep some static colliders for the lifeguard towers / containers handled above
  ctx.palms = palmSpots;
}

function placeAt(x, y, z) {
  return (geo) => { geo.translate(x, y, z); return geo; };
}


