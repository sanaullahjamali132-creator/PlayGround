// World layout constants + shared spatial queries.
export const PITCH = 80;
export const BLOCK_SIZE = 64;
export const BLOCK_HALF = 32;
export const ROAD_HALF = 8;
export const SIDEWALK = 3.5;
export const LOT_HALF = 28.5;
export const GRID_ROADS = [-320, -240, -160, -80, 0, 80, 160, 240, 320];
export const CITY = { minX: -330, maxX: 330, minZ: -330, maxZ: 330 };
export const COUNTRY = { minX: 428, maxX: 772, minZ: -336, maxZ: 336 };
export const BEACH = { minX: -258, maxX: 182, minZ: 329, maxZ: 374 };
export const PIER = { minX: -134, maxX: -106, minZ: 329, maxZ: 386 };
export const BRIDGE = { minX: 326, maxX: 432, halfW: 8.4 };
export const WORLD_BOUNDS = { minX: -390, maxX: 840, minZ: -410, maxZ: 430 };
export const FARM = { x: 646, z: 24 };
export const SPAWN_STORY = { x: -112, z: -94, heading: Math.PI };
export const SPAWN_FREE = { x: -112, z: -68, heading: Math.PI }; // near safehouse, by the street
export const SPAWN_MP = { x: -120, z: -88, heading: Math.PI / 2 };

export function blockCenter(i, j) { return { x: (i - 3.5) * PITCH, z: (j - 3.5) * PITCH }; }
export function blockBounds(i, j) {
  const x = (i - 3.5) * PITCH, z = (j - 3.5) * PITCH;
  return { minX: x - BLOCK_HALF, maxX: x + BLOCK_HALF, minZ: z - BLOCK_HALF, maxZ: z + BLOCK_HALF };
}
export function blockIndexAt(x, z) {
  return {
    i: Math.max(0, Math.min(7, Math.floor((x + 320) / PITCH))),
    j: Math.max(0, Math.min(7, Math.floor((z + 320) / PITCH))),
  };
}

export function isCityLand(x, z) { return x >= CITY.minX && x <= CITY.maxX && z >= CITY.minZ && z <= CITY.maxZ; }
export function isBeach(x, z) { return x >= BEACH.minX && x <= BEACH.maxX && z >= BEACH.minZ && z <= BEACH.maxZ; }
export function isPier(x, z) { return x >= PIER.minX && x <= PIER.maxX && z >= PIER.minZ && z <= PIER.maxZ; }
export function isBridge(x, z) { return x >= BRIDGE.minX && x <= BRIDGE.maxX && Math.abs(z) <= BRIDGE.halfW; }
export function isCountry(x, z) { return x >= COUNTRY.minX && x <= COUNTRY.maxX && z >= COUNTRY.minZ && z <= COUNTRY.maxZ; }
export function isLand(x, z) { return isCityLand(x, z) || isBeach(x, z) || isPier(x, z) || isBridge(x, z) || isCountry(x, z); }

export function isCityRoad(x, z) {
  if (!isCityLand(x, z)) return false;
  for (const c of GRID_ROADS) {
    if (Math.abs(x - c) <= ROAD_HALF && Math.abs(z) <= 324) return true;
    if (Math.abs(z - c) <= ROAD_HALF && Math.abs(x) <= 324) return true;
  }
  return false;
}
export function isCountryRoad(x, z) {
  if (!isCountry(x, z)) return false;
  if (Math.abs(z) <= 7 && x >= 426 && x <= 762) return true; // main road from bridge
  if (Math.abs(x - 670) <= 6 && z >= -232 && z <= 232) return true; // north-south farm road
  if (Math.abs(z + 160) <= 5 && x >= 560 && x <= 670) return true;
  if (Math.abs(z - 170) <= 5 && x >= 560 && x <= 670) return true;
  return false;
}
export function isRoad(x, z) { return isCityRoad(x, z) || isCountryRoad(x, z) || isBridge(x, z); }
export function isPaved(x, z) {
  if (isBridge(x, z) || isRoad(x, z)) return true;
  if (isCityLand(x, z)) return true;
  if (isPier(x, z)) return true;
  if (isBeach(x, z)) return z < 334;
  return false;
}

// Height of the walkable surface. Water returns -0.55 (swimming is handled by actors).
export function groundAt(x, z) {
  if (isBridge(x, z)) return 0.08;
  if (isPier(x, z) && (x >= PIER.minX && x <= PIER.maxX && z >= 329 && z <= 386)) return 0.16;
  if (isCityLand(x, z)) {
    if (z > 325 && isBeach(x, z)) return 0.14; // boardwalk strip
    return isCityRoad(x, z) ? 0.03 : 0.14;
  }
  if (isBeach(x, z)) return 0.13;
  if (isCountry(x, z)) return isCountryRoad(x, z) ? 0.06 : 0.08;
  return -0.55;
}

export function surfaceAt(x, z) {
  if (!isLand(x, z)) return 'water';
  if (isBridge(x, z) || isRoad(x, z)) return 'road';
  if (isPier(x, z)) return 'wood';
  if (isBeach(x, z)) return 'sand';
  if (isCountry(x, z)) return 'grass';
  const { i, j } = blockIndexAt(x, z);
  if ((i === 2 && j === 3) || (i === 6 && j === 4)) return 'grass';
  return 'lot';
}

export function zoneAt(x, z) {
  if (isBridge(x, z) || (x > 330 && x < 426 && Math.abs(z) < 30)) return 'Riverside Bridge';
  if (x >= COUNTRY.minX) {
    if (x > 590 && z > 90) return 'Briar Farmlands';
    if (x > 590) return 'Briar County';
    return 'Riverside Fields';
  }
  if (x > 182 && x < 330 && z > 320) return 'Sunset Beach';
  if (isBeach(x, z) || (isCityLand(x, z) && z > 312 && x >= 168 && x <= 330)) return 'Sunset Beach';
  if (isPier(x, z) || (isCityLand(x, z) && z > 312 && x <= 168)) return 'Harbor Docks';
  if (isCityLand(x, z)) {
    const { i, j } = blockIndexAt(x, z);
    if (j >= 6 && i <= 5) return 'Harbor District';
    if (i <= 1 && j <= 5) return 'Maple Heights';
    if (j <= 1 && i >= 2 && i <= 4) return 'Market District';
    if (j <= 1 && i >= 5) return 'Northside';
    if (i >= 3 && i <= 5 && j >= 2 && j <= 5) return 'Downtown';
    if (i >= 6 && j >= 4) return 'Eastside';
    return 'Midtown';
  }
  return 'Brickhaven';
}

// Sidewalk loop path around a city block (clockwise offset from block edge).
export function sidewalkCorner(i, j, corner) {
  const b = blockBounds(i, j);
  const inset = 1.75; // middle of the 3.5m pavement ring
  const pts = [
    [b.minX - inset, b.minZ - inset], // NW
    [b.maxX + inset, b.minZ - inset], // NE
    [b.maxX + inset, b.maxZ + inset], // SE
    [b.minX - inset, b.maxZ + inset], // SW
  ];
  return { x: pts[corner][0], z: pts[corner][1] };
}
