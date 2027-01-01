// Landmark blocks (part A): diner, ammo store, burger joint, safehouse, parks,
// hospital, bank, police precinct and the construction site.
import { cbox, ccyl, gableRoof, facadeBox, tiledBox, place } from '../geo.js';
import { addBuilding } from './urban.js';

const Y0 = 0.15;

function addTree(ctx, x, z, s = 1) { ctx.trees.push({ x, z, s }); }

function table(ctx, x, z) {
  const { B } = ctx;
  B.addColored(ccyl(0.1, 0.14, 0.78, 6, x, 0.55, z, 0x3a3f44));
  B.addColored(ccyl(0.8, 0.8, 0.1, 10, x, 0.98, z, 0xe9e2d3));
  B.addColored(ccyl(0.07, 0.07, 2.5, 5, x + 0.3, 1.3, z, 0xe9e2d3));
  B.addColored(ccyl(0.12, 1.55, 0.55, 8, x + 0.3, 2.75, z, 0xd94b3d));
  B.addColored(ccyl(1.55, 1.58, 0.08, 8, x + 0.3, 2.45, z, 0xf7eedb));
}

export function dinerBlock(ctx, cx, cz) {
  const { B, signs } = ctx;
  const x = cx, z = cz - 4, w = 44, d = 40, h = 8.6;
  const topY = addBuilding(ctx, { x, z, w, d, h, mat: 'stuccoA', plinth: 0x8f2f27 });
  const fz = z + d / 2;
  // Checkerboard style red band and a long retro awning
  B.addColored(cbox(w + 0.2, 0.8, 0.28, x, Y0 + 2.25, fz + 0.08, 0xc73f34));
  B.addColored(cbox(w * 0.86, 0.3, 2.4, x, Y0 + 3.5, fz + 1.05, 0xd94b3d));
  for (let k = -4; k <= 4; k++) B.addColored(cbox(1.7, 0.32, 2.42, x + k * 4.2, Y0 + 3.51, fz + 1.05, 0xf5ead5));
  B.addColored(cbox(5.4, 2.55, 0.18, x, Y0 + 1.3, fz + 0.1, 0x1a3441));
  B.addColored(cbox(0.18, 2.55, 0.22, x, Y0 + 1.3, fz + 0.12, 0xe9dfc9));
  signs.add({ text: 'RUSTY ANCHOR', x, y: Y0 + 6.0, z: fz + 0.18, w: 21, h: 5.0, ry: 0, bg: '#14384a', fg: '#ffe9c4', accent: '#ffb03a', sub: 'DINER • SINCE 1974' });
  // rooftop sign frame
  B.addColored(cbox(w * 0.72 + 0.7, 0.25, 0.3, x, Y0 + 8.75, fz - 3.0, 0x23404e));
  for (const s of [-1, 1]) {
    B.addColored(cbox(0.32, 2.6, 0.32, x + s * w * 0.35, Y0 + 9.8, fz - 3.0, 0x23404e));
    B.addColored(cbox(0.2, 2.2, 0.2, x + s * w * 0.15, Y0 + 9.55, fz - 3.0, 0x23404e));
  }
  // roof diner sign
  signs.add({ text: 'EAT', x, y: Y0 + 10.1, z: fz - 2.82, w: 7.0, h: 2.3, ry: 0, bg: '#d94b3d', fg: '#fff3dc', accent: '#14384a', sub: 'OPEN 24 HRS', border: true });
  // retro stripes on the side wall (west)
  for (let k = 0; k < 3; k++) B.addColored(cbox(0.2, 0.55, d * 0.82, x - w / 2 - 0.08, Y0 + 2.1 + k * 0.72, z, k === 1 ? 0xf3e6cf : 0x1f8a8f));
  // outdoor picnic tables
  table(ctx, cx - 14.5, cz + 20.5);
  table(ctx, cx + 14.5, cz + 20.5);
  ctx.points.dinerContact = { x: cx, z: cz + 28 };
  ctx.points.diner = { x: cx, z: cz + 28 };
  ctx.shops.push({ id: 'diner', type: 'health', name: 'Rusty Anchor Diner', pos: [cx, cz + 28], radius: 3.0, price: 20, color: '#ff8a3d', blip: 'diner' });
  addTree(ctx, cx + 25, cz - 24, 1.0);
  addTree(ctx, cx + 20, cz - 27, 0.85);
}

export function ammoBlock(ctx, cx, cz) {
  const { B, signs } = ctx;
  const x = cx, z = cz - 4, w = 40, d = 38, h = 10.4;
  addBuilding(ctx, { x, z, w, d, h, mat: 'brick', plinth: 0x2a332c });
  const fz = z + d / 2;
  B.addColored(cbox(w + 0.14, 2.7, d + 0.14, x, Y0 + 1.35, z, 0x18261f));
  for (const k of [-1, 0, 1]) B.addColored(cbox(0.22, 2.6, 0.2, x + k * 9.5, Y0 + 1.35, fz + 0.12, 0xd8cdb8));
  B.addColored(cbox(w * 0.56, 0.28, 1.5, x, Y0 + 3.1, fz + 0.68, 0x53603a));
  B.addColored(cbox(3.6, 2.5, 0.22, x, Y0 + 1.3, fz + 0.13, 0x101b16));
  signs.add({ text: 'AMMO NATION', x, y: Y0 + 5.85, z: fz + 0.2, w: 14.5, h: 3.6, ry: 0, bg: '#1b211b', fg: '#f4e7c9', accent: '#ffb03a', sub: 'FIREARMS • AMMO • SURPLUS' });
  // sandbag / crate guard stack beside the door
  B.addColored(cbox(1.8, 1.0, 1.2, x + 5.8, Y0 + 0.5, fz + 0.85, 0x8f7a52));
  B.addColored(cbox(1.3, 0.9, 1.0, x + 6.3, Y0 + 1.45, fz + 0.85, 0x9c865b));
  B.addColored(cbox(1.6, 0.9, 1.1, x - 5.6, Y0 + 0.45, fz + 0.8, 0x7e8b62));
  ctx.points.ammoContact = { x: cx, z: cz + 29 };
  ctx.points.ammo = { x: cx, z: cz + 29 };
  ctx.shops.push({ id: 'ammo', type: 'ammo', name: 'AmmoNation', pos: [cx, cz + 29], radius: 3.0, price: 60, color: '#ffb03a', blip: 'ammo' });
  addTree(ctx, cx - 25, cz - 25, 0.95);
}

export function burgerBlock(ctx, cx, cz) {
  const { B, signs } = ctx;
  const x = cx, z = cz - 4, w = 38, d = 38, h = 9.2;
  addBuilding(ctx, { x, z, w, d, h, mat: 'stuccoB', plinth: 0x3a2c26 });
  const fz = z + d / 2;
  B.addColored(cbox(w + 0.14, 2.7, d + 0.14, x, Y0 + 1.35, z, 0x1d2f38));
  B.addColored(cbox(w * 0.62, 0.3, 1.6, x, Y0 + 3.15, fz + 0.72, 0xffc247));
  B.addColored(cbox(4.4, 2.5, 0.2, x, Y0 + 1.3, fz + 0.12, 0x14252d));
  signs.add({ text: 'BIG BITE', x, y: Y0 + 5.9, z: fz + 0.2, w: 13.5, h: 3.5, ry: 0, bg: '#2b1511', fg: '#ffe8a8', accent: '#ff5b3d', sub: 'BURGERS • SHAKES • FRIES' });
  // giant burger sculpture on the roof corner
  B.addColored(ccyl(1.05, 1.05, 0.42, 10, x - 12.5, Y0 + 9.75, fz - 4.5, 0xd99a45));
  B.addColored(ccyl(1.2, 1.2, 0.22, 10, x - 12.5, Y0 + 10.1, fz - 4.5, 0x4c8a3c));
  B.addColored(ccyl(1.15, 1.15, 0.3, 10, x - 12.5, Y0 + 10.36, fz - 4.5, 0x6d3a22));
  B.addColored(ccyl(1.05, 0.9, 0.55, 10, x - 12.5, Y0 + 10.78, fz - 4.5, 0xe0a04e));
  ctx.points.burgerContact = { x: cx, z: cz + 29 };
  ctx.points.burger = { x: cx, z: cz + 29 };
  ctx.shops.push({ id: 'burger', type: 'health', name: 'Big Bite Burgers', pos: [cx, cz + 29], radius: 3.0, price: 25, color: '#ff5b3d', blip: 'diner' });
  addTree(ctx, cx + 25, cz - 25, 0.9);
}

export function safehouseBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  // --- Corner 24 Market on the west edge -------------------------------
  const sx = cx - 21, sz = cz; // (-141,-120)
  addBuilding(ctx, { x: sx, z: sz, w: 14, d: 32, h: 7.4, mat: 'stuccoD', plinth: 0x2f463d });
  B.addColored(cbox(14.14, 2.7, 32.14, sx, Y0 + 1.35, sz, 0x15302a));
  for (const k of [-1, 0, 1]) B.addColored(cbox(0.2, 2.55, 0.2, sx - 7.1, Y0 + 1.35, sz + k * 9, 0xe1d6c0));
  B.addColored(cbox(1.35, 0.26, 22, sx - 7.55, Y0 + 3.05, sz, 0x2f9e78));
  B.addColored(cbox(0.16, 0.1, 22, sx - 8.2, Y0 + 2.92, sz, 0xf4ecd9));
  signs.add({ text: 'CORNER 24', x: sx - 7.18, y: Y0 + 4.85, z: sz, w: 12.5, h: 3.1, ry: -Math.PI / 2, bg: '#0f2c25', fg: '#eaf6ed', accent: '#39c28f', sub: 'MARKET • OPEN LATE' });
  // --- Vega family safehouse -------------------------------------------
  const hx = cx + 9.5, hz = cz - 2, w = 22, d = 20, h = 7.4;
  B.add('stuccoA', place(facadeBox(w, h, d), hx, 0.16 + h / 2, hz));
  B.add('roof', place(tiledBox(w + 0.8, 0.38, d + 0.8, 4), hx, 0.16 + h + 0.19, hz));
  const roof = gableRoof(d + 1.4, w + 1.4, 2.9, 0x8f4b36);
  place(roof, 0, 0, 0, 0, Math.PI / 2, 0);
  roof.translate(hx, 0.16 + h + 0.38, hz);
  B.addColored(roof);
  cw.addBox(hx - w / 2, hx + w / 2, hz - d / 2, hz + d / 2, 0.16 + h + 3.4, 'safehouse');
  const fz = hz + d / 2;
  // garage + front door + porch
  B.addColored(cbox(6.2, 2.7, 0.2, hx + 5.6, 0.16 + 1.35, fz + 0.08, 0xcfc3ac));
  for (let k = 0; k < 4; k++) B.addColored(cbox(6.0, 0.08, 0.24, hx + 5.6, 0.16 + 0.5 + k * 0.62, fz + 0.1, 0x9b8f79));
  B.addColored(cbox(1.1, 2.2, 0.18, hx - 5.6, 0.16 + 1.1, fz + 0.09, 0x5a3421));
  B.addColored(cbox(3.8, 0.18, 2.0, hx - 5.6, 0.16 + 2.85, fz + 0.85, 0xf1e7d3));
  for (const px of [-7.5, -3.7]) B.addColored(cbox(0.2, 2.7, 0.2, hx + px, 0.16 + 1.45, fz + 1.7, 0xe8dcc7));
  B.addColored(cbox(5.0, 0.2, 2.0, hx - 5.6, 0.16 + 0.1, fz + 0.95, 0xc7b9a3));
  signs.add({ text: 'VEGA', x: hx - 5.6, y: 0.16 + 3.45, z: fz + 0.12, w: 2.4, h: 0.62, ry: 0, bg: '#152a35', fg: '#ffe2b0', accent: '#ffb03a', border: false });
  // front yard concrete apron down to the sidewalk
  B.add('concrete', place(tiledBox(23, 0.03, 18.4, 4), hx, 0.158, fz + 9.2));
  // low garden walls / hedges
  B.addColored(cbox(4.2, 0.7, 0.65, hx - 8.8, 0.16 + 0.35, hz - 3, 0x3f7a3d));
  B.addColored(cbox(3.2, 0.85, 0.85, hx + 9.6, 0.16 + 0.42, fz + 0.8, 0x417b40));
  addTree(ctx, hx + 10.2, hz - 6.6, 0.82);
  addTree(ctx, cx - 24.5, cz - 27.5, 0.9);
  ctx.points.safehouse = { x: hx, z: fz + 18 };
  ctx.points.corner24 = { x: sx - 9.7, z: sz };
  ctx.points.corner24Shop = { x: sx - 10.0, z: sz };
  ctx.shops.push({ id: 'corner24', type: 'health', name: 'Corner 24 Market', pos: [sx - 10.0, sz], radius: 2.6, price: 15, color: '#39c28f', blip: 'diner' });
}

function gazebo(ctx, cx, cz) {
  const { B } = ctx;
  // small octagonal bandstand in Eastside Park
  B.addColored(ccyl(4.4, 4.6, 0.35, 8, cx, 0.33, cz, 0xcabda7));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    B.addColored(cbox(0.22, 3.0, 0.22, cx + Math.cos(a) * 3.7, 2.0, cz + Math.sin(a) * 3.7, 0xf0e6d3));
  }
  B.addColored(ccyl(0.25, 5.2, 2.0, 8, cx, 4.55, cz, 0x2f7d78));
  B.addColored(ccyl(0.1, 0.45, 0.8, 6, cx, 5.85, cz, 0xe3b23c));
  ctx.cw.addCircle(cx, cz, 4.3, 6, 'gazebo');
}

export function parkBlock(ctx, cx, cz, variant = 0) {
  const { B, cw, signs } = ctx;
  B.add('grass', place(tiledBox(57, 0.04, 57, 6), cx, 0.16, cz));
  // cross paths
  B.add('concrete', place(tiledBox(57, 0.035, 3.4, 4), cx, 0.172, cz));
  B.add('concrete', place(tiledBox(3.4, 0.035, 57, 4), cx, 0.173, cz));
  if (variant === 0) {
    // Memorial Park fountain
    B.addColored(ccyl(3.7, 4.0, 0.55, 14, cx, 0.42, cz, 0xbcb19d));
    B.addColored(ccyl(3.25, 3.25, 0.16, 14, cx, 0.74, cz, 0x4aa6c4));
    B.addColored(ccyl(0.55, 0.75, 1.8, 10, cx, 1.5, cz, 0xcfc5b2));
    B.addColored(ccyl(1.45, 0.7, 0.35, 12, cx, 2.45, cz, 0xbcb19d));
    B.addColored(ccyl(1.2, 1.2, 0.12, 12, cx, 2.64, cz, 0x66bcd5));
    B.addColored(ccyl(0.2, 0.28, 1.1, 8, cx, 3.1, cz, 0xd8cdb9));
    cw.addCircle(cx, cz, 3.9, 2.8, 'fountain');
    for (const [dx, dz] of [[-20, -19], [19, -20], [-21, 18], [20, 19], [-25, 0], [25, 2]]) addTree(ctx, cx + dx, cz + dz, 0.85 + ((dx + dz + 50) % 5) * 0.05);
    for (const [dx, dz, ry] of [[-7, 0, Math.PI / 2], [7, 0, -Math.PI / 2], [0, -7, 0], [0, 7, Math.PI]]) {
      B.addColored(cbox(2.0, 0.12, 0.6, cx + dx, 0.7, cz + dz, 0x8a623e, ry));
      B.addColored(cbox(0.14, 0.65, 0.55, cx + dx + (ry === Math.PI / 2 ? 0 : 0), 0.5, cz + dz, 0x3a3f44, ry));
    }
    signs.add({ text: 'MEMORIAL PARK', x: cx, y: 0.16 + 3.2, z: cz - 31.4, w: 12, h: 2.8, ry: Math.PI, bg: '#1d4434', fg: '#f3e9cf', accent: '#e6b23c', sub: 'EST. 1946' });
    for (const s of [-1, 1]) B.addColored(cbox(0.3, 2.2, 0.3, cx + s * 5.4, 1.25, cz - 31.0, 0x7c5a3a));
    ctx.points.park = { x: cx - 10, z: cz + 0 };
  } else {
    // Eastside Park with a bandstand gazebo
    gazebo(ctx, cx, cz - 9);
    for (const [dx, dz] of [[-19, -20], [19, -21], [-22, 16], [21, 19], [-9, 22], [12, 23]]) addTree(ctx, cx + dx, cz + dz, 0.9 + ((dx + dz + 60) % 4) * 0.06);
    signs.add({ text: 'EASTSIDE PARK', x: cx, y: 0.16 + 3.1, z: cz - 31.4, w: 12, h: 2.8, ry: Math.PI, bg: '#173a4a', fg: '#ffeccb', accent: '#2fb5a8', sub: 'COMMUNITY GREEN' });
    for (const s of [-1, 1]) B.addColored(cbox(0.3, 2.1, 0.3, cx + s * 5.4, 1.2, cz - 31.0, 0x7c5a3a));
    ctx.points.eastsidePark = { x: cx, z: cz + 8 };
  }
}

export function hospitalBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx, z = cz + 3, w = 44, d = 38, h = 22;
  addBuilding(ctx, { x, z, w, d, h, mat: 'civic', plinth: 0x7d7466 });
  const fz = z - d / 2; // north face
  B.addColored(cbox(44.2, 0.9, 38.2, x, Y0 + 5.1, z, 0x9f3540));
  B.addColored(cbox(5.4, 2.7, 0.18, x, Y0 + 1.35, fz - 0.08, 0x183746));
  // red cross emblem
  B.addColored(cbox(1.1, 4.0, 0.22, x, Y0 + 15.5, fz - 0.1, 0xe4483f));
  B.addColored(cbox(4.0, 1.1, 0.22, x, Y0 + 15.5, fz - 0.1, 0xe4483f));
  signs.add({ text: 'BRICKHAVEN GENERAL', x, y: Y0 + 10.2, z: fz - 0.2, w: 22, h: 4.8, ry: Math.PI, bg: '#122d3d', fg: '#f4f1e8', accent: '#e4483f', sub: 'EMERGENCY • 24 HOURS' });
  // entrance canopy and columns
  B.addColored(cbox(13, 0.32, 5.2, x, Y0 + 4.35, fz - 2.3, 0xe9e2d4));
  B.addColored(cbox(13.2, 0.35, 0.3, x, Y0 + 4.25, fz - 4.9, 0xe4483f));
  for (const px of [-5.6, 5.6]) {
    B.addColored(ccyl(0.3, 0.34, 4.2, 8, x + px, Y0 + 2.1, fz - 4.4, 0xe3dccf));
    cw.addCircle(x + px, fz - 4.4, 0.45, 5, 'column');
  }
  // ambulance drop-off markings
  B.add('asphalt', place(tiledBox(9, 0.025, 14, 4), x + 14, 0.15, fz - 9));
  for (let k = 0; k < 3; k++) B.addColored(cbox(0.25, 0.02, 7, x + 11 + k * 3, 0.172, fz - 9, 0xe9e1d1));
  ctx.points.hospital = { x: x, z: fz - 6.5 };
  ctx.points.respawn = { x: x, z: fz - 9.0, heading: Math.PI };
  addTree(ctx, cx - 25.5, cz + 26, 0.9);
  addTree(ctx, cx + 25.5, cz + 26, 0.9);
}

export function bankBlock(ctx, cx, cz) {
  const { B, signs, cw } = ctx;
  const x = cx + 2, z = cz - 6, w = 36, d = 32, h = 96;
  addBuilding(ctx, { x, z, w, d, h, mat: 'office', plinth: 0x655d52 });
  const fz = z + d / 2; // south face
  B.addColored(cbox(w + 0.3, 1.3, d + 0.3, x, Y0 + 1.8, z, 0x6e6558));
  B.addColored(cbox(7.0, 3.8, 0.2, x, Y0 + 2.0, fz + 0.12, 0x162f3e));
  B.addColored(cbox(8.2, 0.35, 0.3, x, Y0 + 4.15, fz + 0.14, 0xd8b25a));
  signs.add({ text: 'BRICKHAVEN TRUST', x, y: Y0 + 9.6, z: fz + 0.2, w: 22, h: 5.2, ry: 0, bg: '#122737', fg: '#f3ecd9', accent: '#f0b83c', sub: 'FOUNDED 1921 • VAULT • LOANS' });
  // marble columns along the forecourt
  for (const px of [-13, -4.5, 4.5, 13]) {
    const colX = x + px, colZ = fz + 9.0;
    B.addColored(cbox(1.5, 0.5, 1.5, colX, 0.42, colZ, 0xd3cab8));
    B.addColored(ccyl(0.55, 0.65, 8.0, 10, colX, 4.65, colZ, 0xe6dfd0));
    B.addColored(cbox(1.4, 0.45, 1.4, colX, 8.85, colZ, 0xd3cab8));
    cw.addCircle(colX, colZ, 0.8, 9, 'column');
  }
  // forecourt paving
  B.add('concrete', place(tiledBox(56, 0.03, 21, 4.5), x, 0.156, fz + 10.2));
  // steps
  B.addColored(cbox(14, 0.22, 2.2, x, 0.26, fz + 1.3, 0xd7cfbe));
  B.addColored(cbox(12, 0.22, 2.2, x, 0.42, fz + 0.7, 0xe2dac9));
  ctx.points.bankTruck = { x: 32, z: -18, heading: 0 };
  addTree(ctx, cx - 25.5, cz + 25.5, 0.9);
  addTree(ctx, cx + 25.5, cz + 25.5, 0.9);
}

export function policeBlock(ctx, cx, cz) {
  const { B, signs } = ctx;
  const x = cx, z = cz + 6, w = 48, d = 40, h = 20;
  addBuilding(ctx, { x, z, w, d, h, mat: 'civic', plinth: 0x3e4f61 });
  const fz = z - d / 2;
  B.addColored(cbox(w + 0.2, 1.5, d + 0.2, x, Y0 + 2.0, z, 0x25415f));
  B.addColored(cbox(6.2, 2.9, 0.2, x, Y0 + 1.45, fz - 0.1, 0x142b3d));
  B.addColored(cbox(7.4, 0.32, 0.32, x, Y0 + 4.1, fz - 0.18, 0x9fb8ce));
  B.addColored(cbox(4.2, 4.6, 0.3, x, Y0 + 12.8, fz - 0.12, 0x24466a));
  signs.add({ text: 'BRICKHAVEN PD', x, y: Y0 + 12.8, z: fz - 0.32, w: 9.6, h: 2.4, ry: Math.PI, bg: '#10233e', fg: '#f0f4f8', accent: '#6fb0f0', sub: '9TH PRECINCT' });
  signs.add({ text: 'POLICE', x, y: Y0 + 7.4, z: fz - 0.22, w: 9.5, h: 2.6, ry: Math.PI, bg: '#f0ede4', fg: '#16304d', accent: '#2f6fb5', sub: 'PROTECT & SERVE' });
  // blue light strips beside the door
  for (const s of [-1, 1]) B.add('glow', cbox(0.5, 0.5, 0.3, x + s * 4.2, Y0 + 3.4, fz - 0.2, 0x58a8ff));
  // flag pole
  B.addColored(cbox(0.18, 12, 0.18, x - 19, 6.2, fz - 6.5, 0xc9ced3));
  B.addColored(cbox(2.8, 1.6, 0.08, x - 17.65, 11.2, fz - 6.5, 0xe7b33a));
  B.addColored(cbox(0.7, 1.6, 0.1, x - 17.65, 11.2, fz - 6.5, 0x234d8a));
  ctx.points.police = { x, z: fz - 5 };
}

export function constructionBlock(ctx, cx, cz) {
  const { B, cw } = ctx;
  B.add('sand', place(tiledBox(57, 0.035, 57, 6), cx, 0.158, cz));
  // construction fence along the north side with a gap in the middle
  for (let k = -27; k <= 27; k += 4.5) {
    if (Math.abs(k - 4) < 6) continue;
    B.addColored(cbox(0.18, 2.0, 0.18, cx + k, 1.16, cz - 30.6, 0x6f777d));
  }
  B.addColored(cbox(22, 0.12, 0.12, cx - 15, 1.9, cz - 30.6, 0x6f777d));
  // unfinished concrete frame
  const fx = cx + 20, fz = cz - 15, fw = 16, fd = 22, floors = 3, fh = 4.6;
  for (const px of [-fw / 2, 0, fw / 2]) for (const pz of [-fd / 2, 0, fd / 2]) {
    B.addColored(cbox(0.7, floors * fh + 1.2, 0.7, fx + px, (floors * fh + 1.2) / 2 + 0.14, fz + pz, 0xaaa397));
  }
  for (let f = 1; f <= floors; f++) {
    B.addColored(cbox(fw + 1.2, 0.4, fd + 1.2, fx, 0.14 + f * fh, fz, 0x9f988c));
    // safety netting / orange rail on the top
    if (f === floors) {
      B.addColored(cbox(fw + 1.3, 0.16, 0.16, fx, 0.14 + f * fh + 1.25, fz - fd / 2 - 0.5, 0xf08a2e));
      B.addColored(cbox(fw + 1.3, 0.16, 0.16, fx, 0.14 + f * fh + 1.25, fz + fd / 2 + 0.5, 0xf08a2e));
      B.addColored(cbox(0.16, 0.16, fd + 1.2, fx - fw / 2 - 0.5, 0.14 + f * fh + 1.25, fz, 0xf08a2e));
    }
  }
  // rebar / mast
  B.addColored(cbox(1.0, 8, 1.0, fx - fw / 2, 0.14 + floors * fh + 4.3, fz - fd / 2, 0x999286));
  B.addColored(ccyl(0.1, 0.14, 5, 5, fx - fw / 2, 0.14 + floors * fh + 10.5, fz - fd / 2, 0x5e6469));
  cw.addBox(fx - fw / 2 - 0.6, fx + fw / 2 + 0.6, fz - fd / 2 - 0.6, fz + fd / 2 + 0.6, 16, 'construction');
  // site office container, barriers, dirt piles
  B.addColored(cbox(5.6, 2.6, 2.5, cx - 19, 1.46, cz - 22, 0xe4e0d4));
  B.addColored(cbox(5.7, 0.25, 2.6, cx - 19, 2.86, cz - 22, 0x2f7c8e));
  B.addColored(cbox(1.2, 0.8, 0.1, cx - 17.5, 1.9, cz - 20.72, 0x294c5c));
  cw.addBox(cx - 21.8, cx - 16.2, cz - 23.25, cz - 20.75, 3, 'site-office');
  const barrels = [[cx - 10, cz + 14, 0xe07a2e], [cx - 8.4, cz + 15.2, 0x3b72a8], [cx - 12.5, cz - 15, 0xd8a22c], [cx - 16, cz + 5, 0x4f8a51]];
  for (const [bx, bz, bc] of barrels) B.addColored(ccyl(0.42, 0.42, 1.15, 8, bx, 0.74, bz, bc));
  // hazard barriers near the open lot
  for (const [bx, bz, ry] of [[cx - 8, cz - 10, 0.2], [cx - 3, cz - 22, -0.3], [cx + 4, cz + 20, 0.5]]) {
    B.addColored(cbox(3.4, 0.35, 0.3, bx, 1.15, bz, 0xf2b134, ry));
    B.addColored(cbox(0.16, 1.1, 0.16, bx - 1.4, 0.7, bz, 0xe9e2d2, ry));
    B.addColored(cbox(0.16, 1.1, 0.16, bx + 1.4, 0.7, bz, 0xe9e2d2, ry));
  }
  ctx.points.construction = { x: cx - 8, z: cz };
}
