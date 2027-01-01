// Generic city blocks: skyscrapers, apartments, shops and suburban houses.
import {
  blockCenter, blockBounds,
} from '../constants.js';
import {
  cbox, ccyl, gableRoof, facadeBox, tiledBox, place,
} from '../geo.js';
import { ROOF_COLORS, AWNING_COLORS, HOUSE_FACADES, SHOP_NAMES } from './materials.js';

export function addBuilding(ctx, { x, z, w, d, h, mat, y0 = 0.14, collider = true, roofColor = null, plinth = null }) {
  const { B, cw } = ctx;
  B.add(mat, place(facadeBox(w, h, d), x, y0 + h / 2, z));
  B.add('roof', place(tiledBox(w + 0.8, 0.42, d + 0.8, 4), x, y0 + h + 0.21, z));
  if (collider) cw.addBox(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y0 + h + 0.5, 'building');
  if (plinth || roofColor) {
    B.addColored(cbox(w + 0.16, 0.9, d + 0.16, x, y0 + 0.45, z, plinth || 0x5d5852));
  }
  return y0 + h + 0.42;
}

export function storefront(ctx, { x, z, w, d, h, mat, y0 = 0.14, dir = 1, sign = true, awning = true }) {
  // dir: -1 => shop front faces -Z (north), +1 => faces +Z (south)
  const { B } = ctx;
  const faceZ = z + dir * (d / 2);
  B.addColored(cbox(w + 0.14, 2.65, d + 0.14, x, y0 + 1.33, z, 0x172d39));
  // window mullions on the shop band
  for (let k = -1; k <= 1; k++) B.addColored(cbox(0.22, 2.5, 0.18, x + k * (w * 0.28), y0 + 1.35, faceZ + dir * 0.1, 0xd9cdb8));
  B.addColored(cbox(w + 0.3, 0.26, 0.38, x, y0 + 2.72, faceZ + dir * 0.08, awning ? 0xf0e3cb : 0x3a3f44));
  if (awning) {
    const aw = AWNING_COLORS[Math.floor(ctx.rng() * AWNING_COLORS.length)];
    B.addColored(cbox(w * 0.64, 0.24, 1.35, x, y0 + 3.02, faceZ + dir * 0.62, aw));
    B.addColored(cbox(w * 0.64, 0.1, 0.16, x, y0 + 2.86, faceZ + dir * 1.3, 0xf5ecd8));
  }
  if (sign) {
    const s = SHOP_NAMES[Math.floor(ctx.rng() * SHOP_NAMES.length)];
    const sw = Math.min(w - 2.5, 9.4), sh = sw / 4.0;
    ctx.signs.add({
      text: s[0], x, y: y0 + 4.15, z: faceZ + dir * 0.16, w: sw, h: sh,
      ry: dir < 0 ? Math.PI : 0, bg: s[1], fg: s[2], accent: s[3],
    });
  }
}

function roofStuff(ctx, x, z, topY, w, d, rng, kind = 'urban') {
  const { B } = ctx;
  // rooftop AC units / water tanks / vents
  const n = 1 + Math.floor(rng() * 2.2);
  for (let k = 0; k < n; k++) {
    const ax = x + (rng() - 0.5) * w * 0.45, az = z + (rng() - 0.5) * d * 0.45;
    const aw = 1.8 + rng() * 2.2, ah = 1.1 + rng() * 1.5;
    B.addColored(cbox(aw, ah, aw * (0.7 + rng() * 0.5), ax, topY + ah / 2, az, k % 2 ? 0x7f858b : 0x9aa0a5));
  }
  if (kind === 'tower') {
    const hh = 5 + rng() * 8;
    B.addColored(ccyl(0.16, 0.3, hh, 6, x + (rng() - 0.5) * w * 0.3, topY + hh / 2, z + (rng() - 0.5) * d * 0.3, 0x8c9499));
    B.addColored(ccyl(0.5, 0.7, 2.2, 6, x - w * 0.16, topY + 1.1, z + d * 0.1, 0xa7adb2));
  }
}

export function addUrbanBlock(ctx, i, j, district) {
  const { x: cx, z: cz } = blockCenter(i, j);
  const { rng } = ctx;
  const downtown = district === 'Downtown';
  const harbor = district === 'Harbor District';
  const market = district === 'Market District';
  const north = district === 'Northside';
  const east = district === 'Eastside';
  const mid = district === 'Midtown';
  const quads = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

  if (harbor) {
    // Warehouses, container yards and a small office.
    for (let q = 0; q < quads.length; q++) {
      const [sx, sz] = quads[q];
      if (q === 0 && rng() < 0.5) continue;
      const big = q === 2 || q === 3;
      const w = big ? 25 : 21 + rng() * 2, d = big ? 21 : 18 + rng() * 2;
      const h = big ? 9 + rng() * 2.5 : 6.5 + rng() * 2.5;
      const x = cx + sx * 14.8, z = cz + sz * 14.2;
      const topY = addBuilding(ctx, { x, z, w, d, h, mat: 'warehouse', plinth: 0x56626a });
      // loading dock canopy on the street side
      const dir = sz < 0 ? -1 : 1;
      B_dock(ctx, x, z + dir * (d / 2 + 0.9), w * 0.72, dir, 0.14 + 2.9);
      if (rng() < 0.6) roofStuff(ctx, x, z, topY, w, d, rng, 'ware');
      if (rng() < 0.55) {
        const cols = [0xc4472f, 0x2b6f95, 0xd8a62d, 0x2f7d55, 0x8a4d9c, 0xc86a28];
        const cxp = x + (sx > 0 ? -w * 0.22 : w * 0.22), czp = z + (sz > 0 ? -d * 0.15 : d * 0.15);
        ctx.B.addColored(cbox(2.5, 2.6, 6.1, cxp, 1.5, czp, cols[Math.floor(rng() * cols.length)]));
        ctx.B.addColored(cbox(2.58, 0.3, 6.18, cxp, 2.3, czp, 0x2a2f34));
        ctx.cw.addBox(cxp - 1.25, cxp + 1.25, czp - 3.05, czp + 3.05, 3, 'container');
      }
    }
    // chain-link style front fence posts on the north edge
    for (let k = -26; k <= 26; k += 5.2) {
      ctx.B.addColored(cbox(0.16, 1.7, 0.16, cx + k, 1.0, cz - 29.6, 0x6d747a));
    }
    ctx.B.addColored(cbox(55, 0.1, 0.08, cx, 1.5, cz - 29.6, 0x7e868c));
    return;
  }

  // heights and materials by district
  const quad = (sx, sz) => {
    const x = cx + sx * 14.8, z = cz + sz * 14.2;
    let w, d, h, mat;
    if (downtown) {
      w = 24 + rng() * 1.4; d = 21 + rng() * 1.6;
      h = 44 + rng() * (mid ? 55 : 68);
      const r = rng();
      mat = r < 0.5 ? 'glass' : r < 0.82 ? 'office' : 'brick';
      if (mid && h < 52) h = 52 + rng() * 30;
    } else if (mid || east) {
      w = 22 + rng() * 1.8; d = 19 + rng() * 2.2;
      h = (mid ? 17 : 12) + rng() * (mid ? 24 : 17);
      const r = rng();
      mat = r < 0.34 ? 'brick' : r < 0.62 ? 'office' : r < 0.8 ? 'stuccoA' : r < 0.9 ? 'stuccoC' : 'glass';
    } else {
      w = 21 + rng() * 2.6; d = 18 + rng() * 2.6;
      h = 9.5 + rng() * 9.5;
      const r = rng();
      mat = r < 0.3 ? 'brick' : r < 0.55 ? 'stuccoA' : r < 0.72 ? 'stuccoB' : r < 0.86 ? 'stuccoD' : 'office';
    }
    return { x, z, w, d, h, mat, sx, sz };
  };

  for (const [sx, sz] of quads) {
    // occasional pocket parking lot instead of one building
    if (!downtown && ((sx === 1 && sz === 1 && rng() < 0.35) || (sx === -1 && sz === 1 && rng() < 0.2))) {
      const px = cx + sx * 14.8, pz = cz + sz * 14.2;
      addParkingLot(ctx, px, pz, 24, 22, rng, 1);
      continue;
    }
    const q = quad(sx, sz);
    const landmark = i === 5 && j === 4 && sx === -1 && sz === -1;
    if (landmark) { q.w = 25.2; q.d = 22.4; q.h = 100; q.mat = 'glass'; }
    let topY = addBuilding(ctx, { ...q, plinth: downtown ? 0x4a4f55 : (rng() < 0.5 ? 0x6b6258 : null) });
    roofStuff(ctx, q.x, q.z, topY, q.w, q.d, rng, downtown ? 'tower' : 'urban');
    if (downtown) {
      // crown band and stepped penthouse on taller towers
      if (q.h > 70) {
        B_band(ctx, q.x, q.z, q.w, q.d, topY, 0x2c3e4d);
        ctx.B.add('roof', place(tiledBox(q.w * 0.55, 3.2, q.d * 0.55, 4), q.x, topY + 1.6, q.z));
        ctx.B.addColored(cbox(q.w * 0.56, 0.3, q.d * 0.56, q.x, topY + 3.3, q.z, 0xb9c2c7));
      }
    } else {
      const shopChance = market || north ? 0.95 : mid || east ? 0.55 : 0.2;
      if (rng() < shopChance) {
        storefront(ctx, { x: q.x, z: q.z, w: q.w, d: q.d, h: q.h, mat: q.mat, dir: sz < 0 ? -1 : 1, awning: market || north || rng() < 0.6 });
      }
    }
  }

  // Brickhaven Tower — the tallest landmark in the city (glass crown above the 100m base)
  if (i === 5 && j === 4) {
    const tx = cx - 14.8, tz = cz - 14.2;
    const baseTop = 0.14 + 100.42;
    ctx.B.add('glass', place(facadeBox(15.5, 37, 14.2), tx, baseTop + 18.5, tz));
    ctx.B.add('roof', place(tiledBox(16.3, 0.5, 15.0, 4), tx, baseTop + 37.25, tz));
    ctx.B.addColored(cbox(2.4, 12, 2.4, tx, baseTop + 37 + 6, tz, 0x265f83));
    ctx.B.addColored(ccyl(0.2, 0.38, 16, 6, tx, baseTop + 37 + 20, tz, 0xcfd6da));
    ctx.B.addColored(cbox(0.9, 0.9, 0.9, tx, baseTop + 37 + 28.5, tz, 0xff5a3c));
    ctx.signs.add({ text: 'BRICKHAVEN TOWER', x: tx, y: baseTop - 5.5, z: tz + 22.4 / 2 + 0.72, w: 14.5, h: 3.6, ry: 0, bg: '#0e2233', fg: '#e8f4f8', accent: '#ffb03a', sub: 'OBSERVATION DECK • 1962' });
  }
}

function B_band(ctx, x, z, w, d, topY, color) {
  ctx.B.addColored(cbox(w + 1.0, 0.9, d + 1.0, x, topY + 0.45, z, color));
}

function B_dock(ctx, x, z, w, dir, roofY) {
  const cy = roofY + 0.9;
  ctx.B.addColored(cbox(w, 0.24, 2.4, x, cy, z, 0x47535b));
  ctx.B.addColored(cbox(w, 0.85, 0.2, x, cy - 0.2, z + dir * 1.15, 0xc8552f));
  for (const s of [-1, 1]) {
    ctx.B.addColored(cbox(0.2, cy - 0.14, 0.2, x + s * (w / 2 - 0.3), 0.14 + (cy - 0.14) / 2, z + dir * 1.0, 0x39444b));
  }
}

// Fill a parking lot with painted bays and return the spots.
export function addParkingLot(ctx, x, z, w, d, rng, rows = 2, cars = []) {
  const { B, cw } = ctx;
  B.add('asphalt', place(tiledBox(w, 0.04, d, 5), x, 0.16, z));
  // white bay lines
  const cols = 4, bayW = (w - 6) / cols;
  for (let r = 0; r < rows; r++) {
    const rz = z + (r === 0 ? -d * 0.24 : d * 0.24);
    B.addColored(cbox(w - 5, 0.02, 0.14, x, 0.188, rz - 2.8, 0xd8d4c8));
    B.addColored(cbox(w - 5, 0.02, 0.14, x, 0.188, rz + 2.8, 0xd8d4c8));
    for (let c = 0; c <= cols; c++) {
      B.addColored(cbox(0.14, 0.02, 5.6, x - (w - 6) / 2 + c * bayW, 0.188, rz, 0xd8d4c8));
    }
  }
  return { cols, rows };
}

export function addResidentialBlock(ctx, i, j) {
  const { x: cx, z: cz } = blockCenter(i, j);
  const { rng, B, cw } = ctx;
  // lawn slab over the inner lot (sidewalk ring stays concrete)
  B.add('grass', place(tiledBox(56.6, 0.03, 56.6, 6), cx, 0.155, cz));
  const homes = [[-17, -16, -1], [17, -16, -1], [-17, 16, 1], [17, 16, 1]];
  for (let k = 0; k < homes.length; k++) {
    const [ox, oz, dir] = homes[k];
    const x = cx + ox, z = cz + oz;
    const w = 15.2 + rng() * 0.8, d = 10.4 + rng() * 1.0;
    const h = 3.9 + rng() * 1.3;
    const mat = HOUSE_FACADES[Math.floor(rng() * HOUSE_FACADES.length)];
    const roofColor = ROOF_COLORS[Math.floor(rng() * ROOF_COLORS.length)];
    const rh = 2.3 + rng() * 0.8;
    const y0 = 0.16;
    B.add(mat, place(facadeBox(w, h, d), x, y0 + h / 2, z));
    // gable roof, ridge along X
    const roof = gableRoof(d + 1.5, w + 1.4, rh, roofColor);
    place(roof, 0, 0, 0, 0, Math.PI / 2, 0);
    roof.translate(x, y0 + h, z);
    B.addColored(roof);
    cw.addBox(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y0 + h + rh, 'house');
    // front door + porch + step
    const fz = z + dir * (d / 2);
    B.addColored(cbox(1.05, 2.05, 0.16, x, y0 + 1.04, fz + dir * 0.06, k % 2 ? 0x5b3a26 : 0x2f4c5a));
    B.addColored(cbox(1.3, 0.14, 0.3, x, y0 + 2.12, fz + dir * 0.08, 0xf0e6d2));
    B.addColored(cbox(4.6, 0.2, 2.1, x, y0 + 0.1, fz + dir * 1.0, 0xc9bca6));
    B.addColored(cbox(4.8, 0.18, 2.3, x, y0 + 2.78, fz + dir * 1.05, 0xf1e7d3));
    for (const px of [-2.15, 2.15]) B.addColored(cbox(0.2, 2.6, 0.2, x + px, y0 + 1.45, fz + dir * 1.95, 0xe8dcc7));
    // chimney
    B.addColored(cbox(0.85, 2.4, 0.85, x + (k % 2 ? 3.7 : -3.7), y0 + h + rh * 0.62, z + 1.4, 0x94594a));
    // driveway from the street side to the porch
    const driveX = x - 4.5;
    const driveLen = 6.2;
    B.add('asphalt', place(tiledBox(3.2, 0.028, driveLen, 4), driveX, 0.174, fz + dir * (1.5 + driveLen / 2 - 0.9)));
    // a little hedge / low wall beside the porch
    B.addColored(cbox(3.6, 0.75, 0.7, x + 4.4, y0 + 0.38, fz + dir * 0.55, 0x3f7a3d));
    // yard tree (+ occasional extra tree in the central strips)
    ctx.trees.push({ x: cx + (ox > 0 ? 27.4 : -27.4) + (rng() - 0.5) * 0.6, z: cz + oz + (dir < 0 ? 5.5 : -5.5), s: 0.85 + rng() * 0.3 });
    if (k === 0) ctx.trees.push({ x: cx + 1.5, z: cz + 25.2, s: 0.8 + rng() * 0.3 });
    if (k === 1) ctx.trees.push({ x: cx - 1.0, z: cz - 25.4, s: 0.85 + rng() * 0.3 });
    if (k === 2) ctx.trees.push({ x: cx + 25.6, z: cz - 1.5, s: 0.75 + rng() * 0.3 });
  }
  // sidewalk trees in tree pits
  if (rng() < 0.7) ctx.trees.push({ x: cx - 14, z: cz - 31.0, s: 0.65 + rng() * 0.2 });
  if (rng() < 0.7) ctx.trees.push({ x: cx + 19, z: cz + 31.0, s: 0.65 + rng() * 0.2 });
}
