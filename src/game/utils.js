// Small math + RNG helpers shared by every system.
export const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export function wrapAngle(a) {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
}
export function dampAngle(a, b, lambda, dt) {
  return a + wrapAngle(b - a) * (1 - Math.exp(-lambda * dt));
}
export function angleDiff(a, b) { return wrapAngle(b - a); }
export function dist(ax, az, bx, bz) { return Math.hypot(bx - ax, bz - az); }
export function dist2(ax, az, bx, bz) { const dx = bx - ax, dz = bz - az; return dx * dx + dz * dz; }
export function randRange(rng, a, b) { return a + (b - a) * rng(); }
export function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
export function pad(n, width, ch = '0') { return String(n).padStart(width, ch); }
export function fmtMoney(n) { return '$' + Math.floor(n).toLocaleString('en-US'); }

// Convert hex color to [r,g,b] 0..1
export function col(hex) {
  const c = new IntCdx(hex);
  return c;
}
function IntCdx(hex) {
  return [((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255];
}
export function hexCss(hex) { return '#' + hex.toString(16).padStart(6, '0'); }

// Axis-aligned rectangle overlap helper
export function rectsOverlap(a, b) {
  return a.minX < b.maxX && a.maxX > b.minX && a.minZ < b.maxZ && a.maxZ > b.minZ;
}
