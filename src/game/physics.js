// Collision world: static AABBs (buildings), circles (fountain, hills), broad-phase grid.
export class CollisionWorld {
  constructor(cell = 40) {
    this.cell = cell;
    this.boxes = [];
    this.circles = [];
    this.cells = new Map();
  }
  _key(cx, cz) { return cx * 10007 + cz; }
  _insert(idx, b, pad = 2.5) {
    const c = this.cell;
    const x0 = Math.floor((b.minX - pad) / c), x1 = Math.floor((b.maxX + pad) / c);
    const z0 = Math.floor((b.minZ - pad) / c), z1 = Math.floor((b.maxZ + pad) / c);
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const k = this._key(cx, cz);
      let arr = this.cells.get(k);
      if (!arr) { arr = []; this.cells.set(k, arr); }
      arr.push(idx);
    }
  }
  addBox(minX, maxX, minZ, maxZ, maxY = 12, tag = 'building') {
    const idx = this.boxes.length;
    const b = { minX, maxX, minZ, maxZ, maxY, tag };
    this.boxes.push(b);
    this._insert(idx, b);
    return idx;
  }
  addCircle(x, z, r, maxY = 8, tag = 'prop') {
    const c = { x, z, r, maxY, tag };
    this.circles.push(c);
    return c;
  }
  // Query nearby boxes into out array (reused).
  query(x, z, r, out = []) {
    out.length = 0;
    const c = this.cell;
    const rr = r + 2.5;
    const x0 = Math.floor((x - rr) / c), x1 = Math.floor((x + rr) / c);
    const z0 = Math.floor((z - rr) / c), z1 = Math.floor((z + rr) / c);
    for (let cx = x0; cx <= x1; cx++) for (let cz = z0; cz <= z1; cz++) {
      const arr = this.cells.get(this._key(cx, cz));
      if (!arr) continue;
      for (let k = 0; k < arr.length; k++) {
        const b = this.boxes[arr[k]];
        if (!out.includes(b)) out.push(b);
      }
    }
    return out;
  }
  // True when a point is inside a solid building (used by the camera boom).
  solidAt(x, y, z) {
    const c = this.cell;
    const arr = this.cells.get(this._key(Math.floor(x / c), Math.floor(z / c)));
    if (arr) {
      for (let k = 0; k < arr.length; k++) {
        const b = this.boxes[arr[k]];
        if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ && y < b.maxY) return true;
      }
    }
    for (const ci of this.circles) {
      if (y < ci.maxY && (x - ci.x) ** 2 + (z - ci.z) ** 2 < ci.r * ci.r) return true;
    }
    return false;
  }
  // Push a circle out of all intersecting solids. Returns {x,z,nx,nz,hit, depth}.
  resolveCircle(x, z, r, out = []) {
    let hit = false, hnx = 0, hnz = 0, hbx = 0, hbz = 0, htag = '';
    this.query(x, z, r, out);
    for (let iter = 0; iter < 2; iter++) {
      for (let k = 0; k < out.length; k++) {
        const b = out[k];
        if (x + r <= b.minX || x - r >= b.maxX || z + r <= b.minZ || z - r >= b.maxZ) continue;
        // nearest point on AABB
        const nx = Math.max(b.minX, Math.min(x, b.maxX));
        const nz = Math.max(b.minZ, Math.min(z, b.maxZ));
        let dx = x - nx, dz = z - nz;
        let d2 = dx * dx + dz * dz;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          if (d < r) {
            const push = r - d;
            x += (dx / d) * push; z += (dz / d) * push;
            hit = true; hnx = dx / d; hnz = dz / d; hbx = nx; hbz = nz; htag = b.tag;
          }
        } else {
          // center is inside the box: exit through the nearest face
          const dl = x - b.minX, dr = b.maxX - x, dn = z - b.minZ, ds = b.maxZ - z;
          const m = Math.min(dl, dr, dn, ds);
          if (m === dl) { x = b.minX - r; hnx = -1; hnz = 0; }
          else if (m === dr) { x = b.maxX + r; hnx = 1; hnz = 0; }
          else if (m === dn) { z = b.minZ - r; hnx = 0; hnz = -1; }
          else { z = b.maxZ + r; hnx = 0; hnz = 1; }
          hit = true; hbx = nx; hbz = nz; htag = b.tag;
        }
      }
      for (let k = 0; k < this.circles.length; k++) {
        const c = this.circles[k];
        let dx = x - c.x, dz = z - c.z;
        const rr = r + c.r;
        const d2 = dx * dx + dz * dz;
        if (d2 < rr * rr) {
          let d = Math.sqrt(d2);
          if (d < 1e-5) { dx = 1; dz = 0; d = 1; }
          const push = rr - d;
          x += (dx / d) * push; z += (dz / d) * push;
          hit = true; hnx = dx / d; hnz = dz / d; hbx = c.x; hbz = c.z; htag = c.tag;
        }
      }
    }
    return { x, z, hit, nx: hnx, nz: hnz, bx: hbx, bz: hbz, tag: htag };
  }
  // Ray vs axis-aligned boxes; returns nearest hit distance or maxT.
  rayBoxes(ox, oz, dx, dz, maxT) {
    let best = maxT;
    // sample nearby boxes along ray using a coarse grid walk
    const step = this.cell * 0.75;
    const seen = new Set();
    for (let t = 0; t <= maxT + step; t += step) {
      const px = ox + dx * Math.min(t, maxT), pz = oz + dz * Math.min(t, maxT);
      const arr = this.cells.get(this._key(Math.floor(px / this.cell), Math.floor(pz / this.cell)));
      if (arr) for (const idx of arr) {
        if (seen.has(idx)) continue; seen.add(idx);
        const b = this.boxes[idx];
        const hit = raySlab(ox, oz, dx, dz, b.minX, b.maxX, b.minZ, b.maxZ);
        if (hit !== null && hit < best) best = hit;
      }
      if (t >= maxT) break;
    }
    return best;
  }
}

export function raySlab(ox, oz, dx, dz, minX, maxX, minZ, maxZ) {
  let tmin = 0, tmax = Infinity;
  if (Math.abs(dx) < 1e-8) {
    if (ox < minX || ox > maxX) return null;
  } else {
    let t1 = (minX - ox) / dx, t2 = (maxX - ox) / dx;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  if (Math.abs(dz) < 1e-8) {
    if (oz < minZ || oz > maxZ) return null;
  } else {
    let t1 = (minZ - oz) / dz, t2 = (maxZ - oz) / dz;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  return tmin;
}

// Ray-sphere intersect: returns t or -1.
export function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const lx = cx - ox, ly = cy - oy, lz = cz - oz;
  const tca = lx * dx + ly * dy + lz * dz;
  if (tca < 0) return -1;
  const d2 = lx * lx + ly * ly + lz * lz - tca * tca;
  const r2 = r * r;
  if (d2 > r2) return -1;
  const thc = Math.sqrt(r2 - d2);
  return tca - thc;
}
