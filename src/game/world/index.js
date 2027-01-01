// World orchestrator. Generates Brickhaven deterministically and bakes it into
// merged static meshes (a few dozen draw calls for the whole city).
import * as THREE from 'three';
import {
  WORLD_BOUNDS, COUNTRY, CITY, blockCenter, isCountryRoad, isCountry, groundAt, surfaceAt, zoneAt,
} from '../constants.js';
import { StaticBatch, cbox, ccyl, place, tiledBox, setGeoColor } from '../geo.js';
import { createWorldMaterials, SignBoard } from './materials.js';
import { CollisionWorld } from '../physics.js';
import { mulberry32, pick } from '../utils.js';
import { buildBase, FIELDS } from './base.js';
import {
  addUrbanBlock, addResidentialBlock, addParkingLot, storefront, addBuilding,
} from './urban.js';
import {
  dinerBlock, ammoBlock, burgerBlock, safehouseBlock, parkBlock, hospitalBlock, bankBlock, policeBlock, constructionBlock,
} from './special_a.js';
import {
  garageBlock, freightBlock, docksBlock, liquorBlock, beachBlock, countryBuildings,
} from './special_b.js';

const SPECIAL = {
  '2,1': dinerBlock,
  '3,1': ammoBlock,
  '5,1': burgerBlock,
  '2,2': safehouseBlock,
  '2,3': (c, x, z) => parkBlock(c, x, z, 0),
  '2,4': hospitalBlock,
  '4,2': constructionBlock,
  '4,3': bankBlock,
  '4,5': policeBlock,
  '3,6': garageBlock,
  '1,6': freightBlock,
  '2,7': docksBlock,
  '6,6': liquorBlock,
  '6,7': (c, x, z) => beachBlock(c, x, z, 0),
  '7,7': (c, x, z) => beachBlock(c, x, z, 1),
  '6,4': (c, x, z) => parkBlock(c, x, z, 1),
};

function districtOf(i, j) {
  if (j >= 6 && i <= 5) return 'Harbor District';
  if (i <= 1 && j <= 5) return 'Maple Heights';
  if (j <= 1 && i >= 2 && i <= 4) return 'Market District';
  if (j <= 1 && i >= 5) return 'Northside';
  if (i >= 3 && i <= 5 && j >= 2 && j <= 5) return 'Downtown';
  if (i >= 6 && j >= 4) return 'Eastside';
  return 'Midtown';
}

function buildStreetLamps(B) {
  const pole = 0x2f353a, glow = 0xffd68c;
  const skip = (v) => [-320, -240, -160, -80, 0, 80, 160, 240, 320].some((r) => Math.abs(v - r) < 11);
  for (const c of [-320, -240, -160, -80, 0, 80, 160, 240, 320]) {
    for (let v = -300; v <= 300; v += 30) {
      if (skip(v)) continue;
      // along E-W road z=c
      for (const s of [-1, 1]) {
        const z = c + s * 6.8;
        B.addColored(ccyl(0.1, 0.15, 5.3, 5, v, 2.75, z, pole));
        B.addColored(cbox(0.12, 0.12, 1.5, v, 5.32, z - s * 0.6, pole));
        B.add('glow', cbox(0.42, 0.16, 0.75, v, 5.25, z - s * 1.2, glow));
      }
      // along N-S road x=c
      for (const s of [-1, 1]) {
        const x = c + s * 6.8;
        B.addColored(ccyl(0.1, 0.15, 5.3, 5, x, 2.75, v, pole));
        B.addColored(cbox(1.5, 0.12, 0.12, x - s * 0.6, 5.32, v, pole));
        B.add('glow', cbox(0.75, 0.16, 0.42, x - s * 1.2, 5.25, v, glow));
      }
    }
  }
}

function buildCountryTrees(ctx) {
  const { rng } = ctx;
  const inField = (x, z, pad = 5) => FIELDS.some((f) => x > f.minX - pad && x < f.maxX + pad && z > f.minZ - pad && z < f.maxZ + pad);
  const nearRoad = (x, z) => (
    Math.abs(z) <= 11 ||
    (Math.abs(x - 670) <= 10 && Math.abs(z) <= 238) ||
    (Math.abs(z + 160) <= 8 && x >= 550 && x <= 680) ||
    (Math.abs(z - 170) <= 8 && x >= 550 && x <= 680)
  );
  let placed = 0, tries = 0;
  while (placed < 185 && tries < 4000) {
    tries++;
    const x = 434 + rng() * 332, z = -332 + rng() * 664;
    if (nearRoad(x, z) || inField(x, z)) continue;
    if (x > 602 && x < 704 && z > -82 && z < 80) continue; // farmyard
    if (x < 472 && Math.abs(z) < 30) continue; // bridge approach
    if ((x - 598) ** 2 + (z - 84) ** 2 < 64) continue;
    ctx.trees.push({ x, z, s: 0.95 + rng() * 0.7, pine: rng() < 0.3, wild: true });
    placed++;
  }
  // a few feature trees around the farmhouse and fields
  for (const [x, z, s] of [[630, 8, 1.05], [700, 30, 1.15], [690, -20, 1.0], [606, 68, 0.95], [462, 60, 1.1], [476, -42, 1.0]]) {
    ctx.trees.push({ x, z, s, wild: true });
  }
}

function createTreeInstances(trees, scene, rng) {
  const trunkGeo = new THREE.CylinderGeometry(0.16, 0.26, 1, 5);
  trunkGeo.translate(0, 0.5, 0);
  const leafGeo = new THREE.IcosahedronGeometry(1, 0);
  const pineGeo = new THREE.ConeGeometry(1, 1, 6);
  const trunkMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
  const leafMat = new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true });
  const pines = trees.filter((t) => t.pine);
  const broad = trees.filter((t) => !t.pine);
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, trees.length);
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, Math.max(1, broad.length));
  const cones = new THREE.InstancedMesh(pineGeo, leafMat, Math.max(1, pines.length));
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
  const c = new THREE.Color();
  const greens = [0x4d8c3d, 0x5f9c45, 0x3f7a3a, 0x6ea34a, 0x7aa54a, 0x4a8447];
  const autumn = [0xcf8a32, 0xc3653a, 0xd6a63b];
  let ti = 0, li = 0, pi = 0;
  for (const t of trees) {
    const sc = t.s || 1;
    const pine = !!t.pine;
    const h = (pine ? 2.6 : 3.1) * sc;
    p.set(t.x, groundAt(t.x, t.z) - 0.05, t.z); q.identity(); s.set(sc, h, sc);
    m.compose(p, q, s); trunks.setMatrixAt(ti, m);
    c.setHex(pick(rng, [0x6b4a2f, 0x765336, 0x5f442b])); trunks.setColorAt(ti, c);
    ti++;
    if (pine) {
      p.set(t.x, groundAt(t.x, t.z) + 4.0 * sc, t.z); s.set(1.85 * sc, 5.2 * sc, 1.85 * sc);
      m.compose(p, q, s); cones.setMatrixAt(pi, m);
      c.setHex(pick(rng, [0x2f6a46, 0x397653, 0x2a5d40])); cones.setColorAt(pi, c);
      pi++;
    } else {
      const r = 2.05 * sc * (0.9 + rng() * 0.25);
      p.set(t.x + (rng() - 0.5) * 0.3, groundAt(t.x, t.z) + 4.1 * sc, t.z + (rng() - 0.5) * 0.3);
      s.set(r * 1.08, r * 1.14, r * 1.05);
      m.compose(p, q, s); leaves.setMatrixAt(li, m);
      c.setHex(t.wild && rng() < 0.13 ? pick(rng, autumn) : pick(rng, greens)); leaves.setColorAt(li, c);
      li++;
    }
  }
  // hide unused pine instances (when there are none) by zero-scaling them
  for (let k = pi; k < cones.count; k++) { m.makeScale(0, 0, 0); cones.setMatrixAt(k, m); }
  for (let k = li; k < leaves.count; k++) { m.makeScale(0, 0, 0); leaves.setMatrixAt(k, m); }
  for (const inst of [trunks, leaves, cones]) {
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.matrixAutoUpdate = false;
    inst.frustumCulled = false;
    inst.name = 'trees-instanced';
    scene.add(inst);
  }
  return { trunks, leaves, cones };
}

function drawMapCanvas(ctx, backdrop) {
  const W = WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX, H = WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const X = (x) => x - WORLD_BOUNDS.minX, Z = (z) => z - WORLD_BOUNDS.minZ;
  const rect = (x0, z0, x1, z1, fill) => { g.fillStyle = fill; g.fillRect(X(x0), Z(z0), x1 - x0, z1 - z0); };
  rect(WORLD_BOUNDS.minX, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxX, WORLD_BOUNDS.maxZ, '#12475f');
  // subtle water stripes
  g.strokeStyle = 'rgba(160,220,230,0.08)'; g.lineWidth = 2;
  for (let y = 0; y < H; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + 14); g.stroke(); }
  rect(CITY.minX, CITY.minZ, CITY.maxX, CITY.maxZ, '#bdb4a3');
  rect(COUNTRY.minX, COUNTRY.minZ, COUNTRY.maxX, COUNTRY.maxZ, '#6f8e4d');
  rect(-258, 329, 182, 374, '#e3c88c');
  rect(-134, 329, -106, 386, '#9b7048');
  rect(326, -8.4, 432, 8.4, '#71503c');
  // fields
  for (const f of FIELDS) {
    rect(f.minX, f.minZ, f.maxX, f.maxZ, '#92a54b');
    g.strokeStyle = 'rgba(70,90,35,0.45)'; g.lineWidth = 1;
    for (let z = f.minZ; z < f.maxZ; z += 8) { g.beginPath(); g.moveTo(X(f.minX), Z(z)); g.lineTo(X(f.maxX), Z(z)); g.stroke(); }
  }
  // blocks
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const { x: cx, z: cz } = blockCenter(i, j);
    const key = i + ',' + j;
    const b = { x0: cx - 32, z0: cz - 32, x1: cx + 32, z1: cz + 32 };
    rect(b.x0, b.z0, b.x1, b.z1, '#d3cab8');
    let inner = '#c1b7a5';
    const dist = SPECIAL[key] ? null : districtOf(i, j);
    if (key === '2,3' || key === '6,4') inner = '#6f9a53';
    else if (key === '6,7' || key === '7,7') inner = '#e3c88c';
    else if (key === '4,2' || key === '3,6') inner = '#a79b88';
    else if (dist === 'Maple Heights' || ((i >= 6 && i <= 7) && j <= 1)) inner = '#86a35e';
    else if (dist === 'Harbor District') inner = '#9a948a';
    else if (dist === 'Downtown') inner = '#aca69b';
    else if (dist === 'Market District' || dist === 'Northside') inner = '#c9b9a0';
    rect(b.x0 + 3.5, b.z0 + 3.5, b.x1 - 3.5, b.z1 - 3.5, inner);
    if (key === '2,2' || key === '2,4' || key === '4,3' || key === '4,5' || key === '1,6' || key === '2,7' || key === '6,6' || key === '2,1' || key === '3,1' || key === '5,1' || key === '3,6' || key === '6,7') {
      // landmark footprints for a readable radar
      g.fillStyle = '#736c61';
      if (key === '2,2') { g.fillRect(X(cx - 27), Z(cz - 14), 14, 28); g.fillRect(X(cx - 2), Z(cz - 10), 22, 20); }
      if (key === '2,1') g.fillRect(X(cx - 22), Z(cz - 24), 44, 40);
      if (key === '3,1' || key === '5,1') g.fillRect(X(cx - 20), Z(cz - 23), 40, 38);
      if (key === '2,4') g.fillRect(X(cx - 22), Z(cz - 16), 44, 38);
      if (key === '4,3') g.fillRect(X(cx - 16), Z(cz - 22), 36, 32);
      if (key === '4,5') g.fillRect(X(cx - 24), Z(cz - 14), 48, 40);
      if (key === '1,6') g.fillRect(X(cx - 26), Z(cz - 28), 52, 34);
      if (key === '2,7') g.fillRect(X(cx - 26), Z(cz - 30), 50, 32);
      if (key === '3,6') g.fillRect(X(cx - 22), Z(cz - 28), 42, 34);
      if (key === '6,6') g.fillRect(X(cx - 26), Z(cz - 26), 28, 24);
    }
  }
  // roads
  const road = (x0, z0, x1, z1) => rect(x0, z0, x1, z1, '#4a4e55');
  for (const c of [-320, -240, -160, -80, 0, 80, 160, 240, 320]) {
    road(c - 8, -330, c + 8, 330); road(-330, c - 8, 330, c + 8);
  }
  road(330, -7, 434, 7);
  road(426, -7, 763, 7);
  road(664, -232, 676, 232);
  road(560, -165, 676, -155);
  road(560, 165, 676, 175);
  g.strokeStyle = 'rgba(240,205,90,0.55)'; g.lineWidth = 1;
  for (const c of [-320, -240, -160, -80, 0, 80, 160, 240, 320]) {
    g.beginPath(); g.moveTo(X(-330), Z(c)); g.lineTo(X(330), Z(c)); g.stroke();
    g.beginPath(); g.moveTo(X(c), Z(-330)); g.lineTo(X(c), Z(330)); g.stroke();
  }
  g.beginPath(); g.moveTo(X(330), Z(0)); g.lineTo(X(762), Z(0)); g.stroke();
  g.beginPath(); g.moveTo(X(670), Z(-232)); g.lineTo(X(670), Z(232)); g.stroke();
  // bridge steel outline
  g.strokeStyle = '#e06a3e'; g.lineWidth = 3; g.strokeRect(X(326), Z(-8.4), 106, 16.8);
  // district labels
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const label = (text, x, z, size = 20, alpha = 0.8) => {
    g.font = `${size}px "Bebas Neue", Impact, sans-serif`;
    g.fillStyle = `rgba(20,26,34,${alpha})`; g.fillText(text, X(x) + 1, Z(z) + 1);
    g.fillStyle = `rgba(255,246,226,${alpha})`; g.fillText(text, X(x), Z(z));
  };
  label('MAPLE HEIGHTS', -200, 100, 24); label('MARKET', -80, -245, 22); label('NORTHSIDE', 160, -255, 22);
  label('DOWNTOWN', 40, 40, 28); label('EASTSIDE', 240, 120, 24); label('HARBOR DISTRICT', -40, 345, 22);
  label('SUNSET BEACH', 40, 392, 24); label('BRIAR COUNTY', 650, -255, 32); label('BRIAR FARMLANDS', 660, 235, 26);
  label('RIVERSIDE BRIDGE', 379, -28, 16);
  // grid lines for coordinates awareness (very faint)
  return c;
}

export function createWorld(scene, tex, renderer) {
  const materials = createWorldMaterials(tex);
  const B = new StaticBatch();
  const cw = new CollisionWorld(40);
  const signs = new SignBoard(scene);
  const rng = mulberry32(19770412);
  const ctx = {
    scene, B, cw, signs, rng, tex, trees: [], shops: [], points: {}, dynamic: {}, parked: [], materials,
  };
  buildBase(ctx);
  // city blocks
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
    const { x: cx, z: cz } = blockCenter(i, j);
    B.add('concrete', place(tiledBox(64, 0.14, 64, 4), cx, 0.07, cz));
    const key = i + ',' + j;
    if (SPECIAL[key]) { SPECIAL[key](ctx, cx, cz); continue; }
    const residential = (i <= 1 && j <= 5) || (i >= 6 && j <= 1);
    if (residential) addResidentialBlock(ctx, i, j);
    else addUrbanBlock(ctx, i, j, districtOf(i, j));
  }
  buildStreetLamps(B);
  countryBuildings(ctx);
  buildCountryTrees(ctx);

  // A couple of roadside billboards to advertise the county
  ctx.signs.add({ text: 'SUNSET BEACH', x: 512, y: 7.4, z: 13.5, w: 15, h: 3.8, ry: -Math.PI / 2, bg: '#0f4a5e', fg: '#fff1cf', accent: '#ffb03a', sub: 'SURF • SUN • 5 MI WEST' });
  for (const pz of [9.0, 18.0]) ctx.B.addColored(cbox(0.36, 8.2, 0.36, 512.2, 4.2, pz, 0x6b4c30));

  // Static world meshes
  const group = B.build(materials);
  scene.add(group);

  // Trees instanced
  const treeMeshes = createTreeInstances(ctx.trees, scene, rng);

  // Ambient parked vehicles (deterministic; synced by index in multiplayer).
  const parked = [
    { x: -92, z: -176, heading: 0.15, type: 'sedan', color: 0x2a6b9c, name: 'Brickhaven B70' },
    { x: -22.5, z: -176.5, heading: 1.5, type: 'sedan', color: 0xb83a2e, name: 'Brickhaven B70' },
    { x: 101, z: -177, heading: -1.45, type: 'taxi', color: 0xe9b52b, name: 'City Cab' },
    { x: -118.5, z: -99.2, heading: 1.57, type: 'sports', color: 0x1c9a93, name: 'Vortex GT' },
    { x: 24.5, z: 97.5, heading: Math.PI, type: 'police', color: 0xf2f0e8, name: 'Brickhaven PD' },
    { x: 54.5, z: 97.5, heading: Math.PI, type: 'police', color: 0xf2f0e8, name: 'Brickhaven PD' },
    { x: 56.5, z: 299, heading: 1.57, type: 'van', color: 0xe6ddc8, name: 'Hauler Van' },
    { x: 64.5, z: 299, heading: -1.57, type: 'sedan', color: 0x3e4852, name: 'Brickhaven B70' },
    { x: 214.9, z: 206, heading: 0, type: 'bike', color: 0xd63b2f, name: 'Stingray 650' },
    { x: 225.7, z: 206, heading: 0, type: 'sedan', color: 0xe5dfd2, name: 'Brickhaven B70' },
    { x: 223, z: 301.5, heading: 0.5, type: 'van', color: 0xf0e4c8, name: 'Surf Van' },
    { x: 266, z: 300, heading: 1.57, type: 'sports', color: 0xe2722a, name: 'Vortex GT' },
    { x: 276, z: 300, heading: 1.57, type: 'bike', color: 0x33475c, name: 'Stingray 650' },
    { x: 664, z: 15.5, heading: 1.6, type: 'van', color: 0x8c3a2b, name: 'Farm Truck' },
    { x: -238, z: 162.5, heading: 0, type: 'truck', color: 0x375a78, name: 'Big Rig' },
    { x: 230.5, z: -238, heading: 1.57, type: 'sedan', color: 0x6d3d8c, name: 'Brickhaven B70' },
  ];
  // map + label coordinates
  const mapCanvas = drawMapCanvas(ctx);
  const world = {
    group, materials, signs, colliders: cw, shops: ctx.shops, points: ctx.points,
    parked, dynamic: ctx.dynamic, waterMat: ctx.waterMat, trees: ctx.trees, treeMeshes,
    map: {
      canvas: mapCanvas,
      ox: WORLD_BOUNDS.minX, oz: WORLD_BOUNDS.minZ,
      w: WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX, h: WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ,
      groundAt, surfaceAt, zoneAt,
    },
    update(dt) {
      // gentle water drift
      tex.water.offset.x = (tex.water.offset.x + dt * 0.006) % 1;
      tex.water.offset.y = (tex.water.offset.y + dt * 0.0035) % 1;
      if (ctx.dynamic.windmill) ctx.dynamic.windmill.rotation.z += dt * 0.75;
    },
  };
  return world;
}
