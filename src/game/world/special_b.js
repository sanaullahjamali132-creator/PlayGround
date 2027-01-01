// Landmark blocks (part B): garage, harbor warehouses, docks, liquor store,
// beach promenade and the Briar County countryside.
import * as THREE from 'three';
import { cbox, ccyl, csphere, gableRoof, tiledBox, place } from '../geo.js';
import { addBuilding } from './urban.js';
import { setGeoColor } from '../geo.js';

const Y0 = 0.15;

export function garageBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx - 1, z = cz - 11, w = 42, d = 34, h = 8.0;
  addBuilding(ctx, { x, z, w, d, h, mat: 'warehouse', plinth: 0x3d474e });
  const fz = z + d / 2; // 286
  // big red roller door
  B.addColored(cbox(24, 3.8, 0.25, x, Y0 + 1.9, fz + 0.13, 0xc94336));
  for (let k = 0; k < 5; k++) B.addColored(cbox(24, 0.12, 0.28, x, Y0 + 0.5 + k * 0.72, fz + 0.14, 0x8f2c23));
  B.addColored(cbox(30, 0.28, 2.6, x, Y0 + 4.25, fz + 1.15, 0x39444b));
  B.addColored(cbox(8.6, 2.5, 0.2, x + 14, Y0 + 1.25, fz + 0.12, 0x1b3945));
  signs.add({ text: 'AUTO FIX', x, y: Y0 + 6.15, z: fz + 0.24, w: 16, h: 3.9, ry: 0, bg: '#16181c', fg: '#ffd25a', accent: '#e4483f', sub: 'REPAIRS • RESPRAY • TOWING' });
  // forecourt asphalt & painted bays
  B.add('asphalt', place(tiledBox(60, 0.035, 24.5, 5), cx, 0.155, cz + 19.2));
  for (let k = 0; k < 5; k++) B.addColored(cbox(0.15, 0.02, 5.6, cx - 26 + k * 4.6, 0.185, cz + 26.6, 0xe3ded1));
  B.addColored(cbox(19, 0.02, 0.15, cx - 16.8, 0.185, cz + 23.8, 0xe3ded1));
  // tire stacks & crates at the edges
  const tire = 0x24272b;
  for (const [tx, tz, n] of [[cx + 24, cz + 12, 3], [cx + 23.2, cz + 15, 2], [cx - 26, cz + 9, 2]]) {
    for (let i = 0; i < n; i++) B.addColored(ccyl(0.62, 0.62, 0.34, 9, tx, 0.35 + i * 0.36, tz, tire));
  }
  cw.addCircle(cx + 24, cz + 12, 0.9, 2, 'tires');
  for (const [bx, bz, s] of [[cx + 20.5, cz + 20, 1.5], [cx - 25, cz + 21, 1.2]]) {
    B.addColored(cbox(s, s, s, bx, 0.16 + s / 2, bz, 0x8f6b42));
  }
  ctx.points.garage = { x: cx + 3, z: cz + 19.5 };
  ctx.shops.push({ id: 'garage', type: 'repair', name: 'Auto Fix Garage', pos: [cx - 17, cz + 15], radius: 3.4, price: 50, color: '#ffd25a', blip: 'garage' });
}

export function freightBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx, z = cz - 13, w = 52, d = 34, h = 11.5;
  addBuilding(ctx, { x, z, w, d, h, mat: 'warehouse', plinth: 0x46525a });
  const fz = z + d / 2; // 284
  for (const dx of [-14, 0, 14]) {
    B.addColored(cbox(6.4, 4.4, 0.25, x + dx, Y0 + 2.2, fz + 0.13, 0x25343c));
    for (let k = 0; k < 5; k++) B.addColored(cbox(6.4, 0.08, 0.28, x + dx, Y0 + 0.55 + k * 0.82, fz + 0.14, 0x4f606a));
  }
  B.addColored(cbox(26, 0.3, 2.6, x, Y0 + 4.8, fz + 1.15, 0x39444b));
  signs.add({ text: 'HARBOR FREIGHT', x, y: Y0 + 8.1, z: fz + 0.24, w: 22, h: 5.2, ry: 0, bg: '#102535', fg: '#ffe8c2', accent: '#f08a2e', sub: 'LOGISTICS • BERTH 7 • NO TRESPASSING' });
  // container yard
  B.add('asphalt', place(tiledBox(62, 0.035, 26.5, 5), cx, 0.155, cz + 18.2));
  const ccols = [0xc4472f, 0x2b6f95, 0xd8a62d, 0x2f7d55, 0x8a4d9c];
  const cont = [[cx - 25, cz + 18, 2.5, 6.2, 2.6, ccols[0]], [cx - 25, cz + 24.5, 2.5, 6.2, 2.6, ccols[1]], [cx + 25, cz + 18, 2.5, 6.2, 2.6, ccols[2]], [cx + 25, cz + 24.5, 2.5, 6.2, 2.6, ccols[3]], [cx + 25, cz + 21.2, 2.5, 6.2, 2.6, ccols[4]], [cx - 17, cz + 26.5, 6.2, 2.5, 2.6, ccols[2]]];
  cont.forEach(([bx, bz, bw, bd, bh, bc], i) => {
    const base = i === 4 ? 0.16 + 2.65 : 0.16;
    B.addColored(cbox(bw, bh, bd, bx, base + bh / 2, bz, bc));
    B.addColored(cbox(bw + 0.08, 0.22, bd + 0.08, bx, base + bh - 0.3, bz, 0x2c3338));
    cw.addBox(bx - bw / 2, bx + bw / 2, bz - bd / 2, bz + bd / 2, 4, 'container');
  });
  ctx.points.freight = { x: cx, z: cz + 19.5 };
}

export function docksBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx - 1, z = cz - 14, w = 50, d = 32, h = 10.5;
  addBuilding(ctx, { x, z, w, d, h, mat: 'warehouse', plinth: 0x46525a });
  const fz = z + d / 2; // 282
  for (const dx of [-13, 0, 13]) {
    B.addColored(cbox(5.8, 4.0, 0.25, x + dx, Y0 + 2.0, fz + 0.13, 0x22323a));
    for (let k = 0; k < 4; k++) B.addColored(cbox(5.8, 0.08, 0.28, x + dx, Y0 + 0.55 + k * 0.85, fz + 0.14, 0x4d5e68));
  }
  signs.add({ text: 'PIER 9 DOCKS', x, y: Y0 + 7.4, z: fz + 0.24, w: 21, h: 4.8, ry: 0, bg: '#0f2b3a', fg: '#fff0d0', accent: '#ffb03a', sub: 'CARGO • CUSTOMS • STORAGE' });
  B.add('asphalt', place(tiledBox(58, 0.035, 27, 5), cx, 0.155, cz + 18.5));
  // a few crates and containers along the edges, keeping the pier approach wide open
  const crates = [[cx + 25, cz + 14, 4.2, 2.5, 4.2, 0x2f6f8a], [cx + 26, cz + 21, 3.2, 1.7, 3.2, 0xb9823a], [cx - 25.5, cz + 15.5, 3.4, 2.2, 3.4, 0x96512f]];
  for (const [bx, bz, bw, bh, bd, bc] of crates) {
    B.addColored(cbox(bw, bh, bd, bx, 0.16 + bh / 2, bz, bc));
    B.addColored(cbox(bw + 0.08, 0.18, bd + 0.08, bx, 0.16 + bh - 0.2, bz, 0x2c3338));
    cw.addBox(bx - bw / 2, bx + bw / 2, bz - bd / 2, bz + bd / 2, 3.5, 'crate');
  }
  // painted path to the pier
  for (let k = 0; k < 4; k++) B.addColored(cbox(0.3, 0.02, 2.4, cx - 1, 0.188, cz + 5 + k * 5.5, 0xdcd6c8));
  ctx.points.package = { x: -120, z: 374 };
}

export function liquorBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx - 12, z = cz - 14, w = 28, d = 24, h = 8.2;
  addBuilding(ctx, { x, z, w, d, h, mat: 'stuccoB', plinth: 0x2d2a2a });
  const fz = z + d / 2; // 198
  B.addColored(cbox(w + 0.14, 2.7, d + 0.14, x, Y0 + 1.35, z, 0x1c2226));
  for (const k of [-1, 0, 1]) B.addColored(cbox(0.22, 2.6, 0.2, x + k * 8.5, Y0 + 1.35, fz + 0.12, 0xd8cdb8));
  B.addColored(cbox(w * 0.58, 0.28, 1.4, x, Y0 + 3.1, fz + 0.65, 0x2f8d9a));
  signs.add({ text: 'SUNSET LIQUOR', x, y: Y0 + 5.6, z: fz + 0.22, w: 13.5, h: 3.4, ry: 0, bg: '#1a1410', fg: '#ffe0a3', accent: '#ef4d6f', sub: 'COLD BEER • ICE • LOTTO' });
  // parking pad on the east side
  B.add('asphalt', place(tiledBox(18, 0.035, 22, 5), cx + 19, 0.157, cz + 6));
  for (let k = 0; k < 3; k++) B.addColored(cbox(0.15, 0.02, 5.4, cx + 12 + k * 5.6, 0.186, cz + 6, 0xe3ded1));
  ctx.points.liquor = { x, z: fz + 13 };
  ctx.shops.push({ id: 'liquor', type: 'health', name: 'Sunset Liquor', pos: [x, fz + 13], radius: 3.2, price: 20, color: '#ef4d6f', blip: 'diner' });
}

export function beachBlock(ctx, cx, cz, variant = 0) {
  const { B, signs, cw } = ctx;
  B.add('sand', place(tiledBox(57, 0.04, 57, 6), cx, 0.16, cz));
  if (variant === 0) {
    // Surf Shack kiosk
    const x = cx + 14, z = cz + 8, w = 12, d = 8, h = 4.1;
    addBuilding(ctx, { x, z, w, d, h, mat: 'stuccoD', plinth: 0x2a4f5e });
    const fz = z + d / 2;
    B.addColored(cbox(w + 0.12, 2.5, d + 0.12, x, Y0 + 1.25, z, 0x183c4b));
    B.addColored(cbox(w * 0.8, 0.28, 1.8, x, Y0 + 2.95, fz + 0.8, 0x27a3b8));
    signs.add({ text: 'SURF SHACK', x, y: Y0 + 4.35, z: fz + 0.2, w: 8.5, h: 2.1, ry: 0, bg: '#0f4d60', fg: '#fff0c9', accent: '#ffd257', sub: 'RENTALS • SHAVED ICE' });
    // surfboard rack beside the shack
    for (let k = 0; k < 4; k++) {
      B.addColored(cbox(0.55, 2.6, 0.2, x - 8.2, 1.5, z + 1.6 + k * 0.65, [0xffcb4a, 0xff6b55, 0x35c4b5, 0xf3efe5][k], 0, 0, 0.12));
    }
    cw.addBox(x - 8.6, x - 7.8, z + 1.2, z + 4.2, 3, 'surf-rack');
    cw.addCircle(x - 15.5, cz - 10, 1.6, 2, 'palapa');
    // palapa umbrella
    B.addColored(ccyl(0.18, 0.22, 3.4, 6, x - 15.5, 1.85, cz - 10, 0x8a623e));
    B.addColored(ccyl(0.3, 3.4, 1.3, 8, x - 15.5, 4.0, cz - 10, 0xd8b35e));
    B.addColored(csphere(0.35, 6, 4, x - 15.5, 4.85, cz - 10, 0x8a623e));
    ctx.points.surfShack = { x, z: fz + 8 };
  } else {
    // volleyball court + cabanas on the second promenade block
    B.add('sand', place(tiledBox(18, 0.02, 12, 5), cx, 0.19, cz));
    for (const s of [-1, 1]) {
      B.addColored(cbox(0.16, 2.6, 0.16, cx + s * 6.5, 1.48, cz, 0xf1eadc));
      B.addColored(cbox(0.08, 0.08, 3.2, cx + s * 6.5, 1.55, cz, 0xf1eadc));
    }
    B.addColored(cbox(13, 0.9, 0.06, cx, 2.3, cz, 0xf4eee3));
    B.addColored(cbox(13, 0.1, 0.08, cx, 2.78, cz, 0x2b6fa0));
    for (const [hx, hz, c] of [[cx - 14, cz - 15, 0xe16a4a], [cx + 14, cz - 15, 0x2b8ea8]]) {
      B.addColored(cbox(4.6, 2.6, 4.0, hx, 1.46, hz, c));
      B.addColored(cbox(5.2, 0.26, 4.6, hx, 2.86, hz, 0xf2e7d3));
      B.addColored(cbox(1.2, 1.9, 0.15, hx, 1.2, hz + 2.05, 0x1b3441));
      cw.addBox(hx - 2.4, hx + 2.4, hz - 2.1, hz + 2.1, 3, 'cabana');
    }
    ctx.points.volleyball = { x: cx, z: cz + 9 };
  }
}

export function countryBuildings(ctx) {
  const { B, signs, cw, scene } = ctx;
  // Welcome sign
  signs.add({ text: 'BRIAR COUNTY', x: 438.2, y: 3.6, z: 13.6, w: 10.5, h: 2.8, ry: -Math.PI / 2, bg: '#1c4730', fg: '#fff0cf', accent: '#ffb03a', sub: 'WELCOME • DRIVE SAFELY' });
  for (const pz of [9.2, 18.0]) B.addColored(cbox(0.3, 3.6, 0.3, 438.3, 1.85, pz, 0x7a5a3a));

  // ---- Barn -------------------------------------------------------------
  const bx = 620, bz = -52, bw = 28, bd = 21, bh = 9.2;
  addBuilding(ctx, { x: bx, z: bz, w: bw, d: bd, h: bh, mat: 'brick', plinth: 0x4a2a22 });
  const roof = gableRoof(bd + 1.8, bw + 1.6, 5.2, 0x555c64);
  place(roof, 0, 0, 0, 0, Math.PI / 2, 0);
  roof.translate(bx, 0.16 + bh + 0.42, bz);
  B.addColored(roof);
  // white barn trim, doors, cupola
  const bfz = bz + bd / 2;
  B.addColored(cbox(8.4, 6.4, 0.22, bx, 0.16 + 3.2, bfz + 0.1, 0x4f2e22));
  B.addColored(cbox(8.8, 0.36, 0.28, bx, 0.16 + 6.5, bfz + 0.14, 0xf0e6d2));
  B.addColored(cbox(0.32, 6.4, 0.28, bx, 0.16 + 3.2, bfz + 0.14, 0xf0e6d2));
  B.addColored(cbox(12.0, 0.3, 0.26, bx, 0.16 + 6.7, bfz + 0.12, 0xf0e6d2));
  B.addColored(cbox(0.8, 3.2, 0.8, bx, 0.16 + bh + 6.2, bz, 0x8c2f26));
  B.addColored(placeZ(bx, 0.16 + bh + 4.75, bz)(gableRoof(2.6, 2.6, 1.2, 0x464c53)));
  // silo
  B.addColored(ccyl(4.5, 4.5, 16, 12, 643, 8.2, -58, 0xbfc3c4));
  B.addColored(ccyl(4.56, 4.6, 0.5, 12, 643, 5.2, -58, 0x8f979b));
  B.addColored(ccyl(4.56, 4.6, 0.5, 12, 643, 11.2, -58, 0x8f979b));
  B.addColored(csphere(4.5, 12, 6, 643, 16.2, -58, 0x9aa1a4, 0.55));
  cw.addCircle(643, -58, 4.8, 18, 'silo');

  // ---- Farmhouse --------------------------------------------------------
  const fx = 650, fz = 49, fw = 19, fd = 14, fh = 6.2;
  addBuilding(ctx, { x: fx, z: fz, w: fw, d: fd, h: fh, mat: 'stuccoA', plinth: 0x6d5548 });
  const froof = gableRoof(fd + 1.8, fw + 1.7, 3.2, 0x8f4b36);
  place(froof, 0, 0, 0, 0, Math.PI / 2, 0);
  froof.translate(fx, 0.16 + fh + 0.42, fz);
  B.addColored(froof);
  const ffz = fz - fd / 2 - 0.7; // north porch line
  // porch
  B.addColored(cbox(8.6, 0.25, 2.6, fx - 2.5, 0.16 + 3.0, ffz - 0.5, 0xf1e5d0));
  for (const px of [-6.2, 1.4]) B.addColored(cbox(0.24, 2.9, 0.24, fx + px, 0.16 + 1.5, ffz - 1.5, 0xe7dbc6));
  B.addColored(cbox(1.2, 2.25, 0.2, fx - 2.5, 0.16 + 1.12, ffz + 0.68, 0x4f3323));
  // white window frames
  for (const wx of [-7.2, 4.2]) {
    B.addColored(cbox(0.2, 2.2, 0.24, fx + wx, 0.16 + 3.9, ffz + 0.68, 0xf5ecd9));
    B.addColored(cbox(2.4, 0.2, 0.24, fx + wx, 0.16 + 4.95, ffz + 0.68, 0xf5ecd9));
    B.addColored(cbox(2.4, 0.2, 0.24, fx + wx, 0.16 + 2.85, ffz + 0.68, 0xf5ecd9));
    B.addColored(cbox(0.8, 1.95, 0.25, fx + wx, 0.16 + 3.9, ffz + 0.7, 0x3e7a8f));
  }
  B.addColored(cbox(0.9, 2.6, 0.9, fx + 5.4, 0.16 + fh + 3.6, fz - 1, 0x8f5a4a));
  signs.add({ text: 'BRIAR FARM', x: fx - 2.5, y: 0.16 + 3.45, z: ffz - 0.95, w: 4.8, h: 1.2, ry: Math.PI, bg: '#284a34', fg: '#ffeccb', accent: '#e9b24a', border: false });
  ctx.points.farm = { x: 650, z: 24 };

  // ---- Windmill (rotor animated) ---------------------------------------
  const wx = 598, wz = 84;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    B.addColored(cbox(0.24, 13.5, 0.24, wx + Math.cos(a) * 0.9, 6.9, wz + Math.sin(a) * 0.9, 0x8c6a45, 0, 0.055 * Math.cos(a), -0.055 * Math.sin(a)));
  }
  for (const yy of [3.5, 7.2, 10.5]) {
    B.addColored(cbox(2.5 - yy * 0.08, 0.2, 2.5 - yy * 0.08, wx, yy, wz, 0x7c5c3d));
  }
  B.addColored(cbox(3.0, 0.32, 3.0, wx, 13.8, wz, 0x6e5135));
  cw.addCircle(wx, wz, 1.8, 14, 'windmill');
  // rotor group
  const rotor = new THREE.Group();
  const hubMat = new THREE.MeshLambertMaterial({ color: 0x5a3d28 });
  const bladeMat = new THREE.MeshLambertMaterial({ color: 0xe8dcc3, side: THREE.DoubleSide });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.0, 8), hubMat);
  hub.rotation.x = Math.PI / 2; rotor.add(hub);
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    const spar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 8.0, 0.18), hubMat); spar.position.y = 4.0; arm.add(spar);
    const sail = new THREE.Mesh(new THREE.BoxGeometry(1.1, 5.8, 0.08), bladeMat); sail.position.set(0.45, 5.0, 0.05); arm.add(sail);
    arm.rotation.z = (i / 4) * Math.PI * 2;
    rotor.add(arm);
  }
  rotor.position.set(wx, 16.0, wz + 1.7);
  rotor.name = 'windmill-rotor';
  scene.add(rotor);
  ctx.dynamic.windmill = rotor;

  // ---- Hay bales, tractor, fences --------------------------------------
  for (const [hx, hz, ry] of [[604, -28, 0.2], [607, -25.5, 0.5], [640, -34, 1.2], [636, -36, 0.8]]) {
    B.addColored(ccyl(1.15, 1.15, 1.6, 10, hx, 1.15, hz, 0xd9b25c, Math.PI / 2, ry, 0));
    cw.addCircle(hx, hz, 1.2, 2.5, 'hay');
  }
  // tractor
  const tx = 674, tz = 29;
  B.addColored(cbox(2.0, 1.25, 3.6, tx, 1.15, tz, 0x2f7d4a));
  B.addColored(cbox(1.7, 1.5, 1.6, tx, 2.15, tz - 0.6, 0x26693e));
  B.addColored(cbox(1.45, 0.9, 0.2, tx, 2.25, tz + 0.24, 0x213d4b));
  B.addColored(cbox(1.2, 0.9, 0.05, tx, 2.2, tz - 1.42, 0x213d4b));
  for (const [sx, sz, r, w] of [[-1.05, -1.0, 0.95, 0.55], [1.05, -1.0, 0.95, 0.55], [-0.95, 1.25, 0.55, 0.4], [0.95, 1.25, 0.55, 0.4]]) {
    B.addColored(ccyl(r, r, w, 10, tx + sx, r, tz + sz, 0x23262a, 0, 0, Math.PI / 2));
    B.addColored(ccyl(r * 0.45, r * 0.45, w + 0.06, 8, tx + sx, r, tz + sz, 0xd8b04a, 0, 0, Math.PI / 2));
  }
  B.addColored(ccyl(0.14, 0.18, 1.8, 6, tx + 0.65, 2.75, tz + 1.0, 0x34393e));
  cw.addBox(tx - 1.4, tx + 1.4, tz - 2.0, tz + 2.0, 3.2, 'tractor');

  // farm fence with a driveway gap
  const fenceCol = 0xa58a66;
  for (const [x0, x1, zz] of [[628, 643, 18], [657, 692, 18]]) {
    for (let x = x0; x <= x1 + 0.1; x += 4) B.addColored(cbox(0.2, 1.3, 0.2, x, 0.72, zz, fenceCol));
    B.addColored(cbox(x1 - x0, 0.14, 0.1, (x0 + x1) / 2, 0.95, zz, fenceCol));
    B.addColored(cbox(x1 - x0, 0.14, 0.1, (x0 + x1) / 2, 0.52, zz, fenceCol));
  }
  for (const xx of [628, 692]) {
    for (let z = 18; z <= 62; z += 4.5) B.addColored(cbox(0.2, 1.3, 0.2, xx, 0.72, z, fenceCol));
    B.addColored(cbox(0.1, 0.14, 44, xx, 0.95, 40, fenceCol));
    B.addColored(cbox(0.1, 0.14, 44, xx, 0.52, 40, fenceCol));
  }
}

function placeZ(x, y, z) {
  return (geo) => { geo.translate(x, y, z); return geo; };
}
