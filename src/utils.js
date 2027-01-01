import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const choice = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function angleDiff(target, current) {
  let d = (target - current) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return d;
}
export function lerpAngle(a, b, t) {
  return a + angleDiff(b, a) * t;
}
export function dampAngle(a, b, lambda, dt) {
  return a + angleDiff(b, a) * (1 - Math.exp(-lambda * dt));
}
export function dist2d(ax, az, bx, bz) {
  const dx = ax - bx;
  const dz = az - bz;
  return Math.hypot(dx, dz);
}
export function formatMoney(n) {
  return '$' + Math.max(0, Math.round(n)).toLocaleString('en-US');
}
export function hash2(x, z) {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
/** Deterministic seeded random generator so every device gets the same city. */
export function makeRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text).split(' ');
  let line = '';
  let yy = y;
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, yy);
      line = w;
      yy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, yy);
  return yy;
}
export function makeCanvasTexture(width, height, draw, opts = {}) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  draw(ctx, width, height);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy ?? 4;
  if (opts.repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(opts.repeat[0], opts.repeat[1]);
  }
  tex.needsUpdate = true;
  return tex;
}

/** Build a flat text plane texture. */
export function makeTextTexture(text, opts = {}) {
  const {
    bg = '#131a2b',
    fg = '#fff4e0',
    accent = '#ff355e',
    width = 512,
    height = 128,
    font = 'Bebas Neue',
    fontScale = 0.62,
    border = true,
    sub = null,
    align = 'center',
  } = opts;
  return makeCanvasTexture(width, height, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    if (bg) {
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, bg);
      g.addColorStop(1, '#080c18');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    if (border) {
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(4, h * 0.055);
      ctx.strokeRect(ctx.lineWidth / 2, ctx.lineWidth / 2, w - ctx.lineWidth, h - ctx.lineWidth);
    }
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = fg;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    const fs = Math.floor(h * (sub ? fontScale * 0.72 : fontScale));
    ctx.font = `${fs}px "${font}", "Arial Narrow", sans-serif`;
    ctx.fillText(text, align === 'center' ? w / 2 : 24, sub ? h * 0.4 : h * 0.52);
    if (sub) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = accent;
      ctx.font = `600 ${Math.floor(h * 0.18)}px "Manrope", sans-serif`;
      ctx.fillText(sub, align === 'center' ? w / 2 : 24, h * 0.76);
    }
  });
}

export function disposeObject(root) {
  root.traverse((o) => {
    if (o.geometry && !o.userData.sharedGeometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        if (!m.userData?.sharedMaterial) {
          if (m.map && !m.userData?.sharedMap) m.map.dispose();
          m.dispose();
        }
      }
    }
  });
}

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
export function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

/** Pick a random item in a list of {weight}. */
export function weighted(items, r = Math.random) {
  const total = items.reduce((s, i) => s + (i.w ?? 1), 0);
  let v = r() * total;
  for (const it of items) {
    v -= it.w ?? 1;
    if (v <= 0) return it;
  }
  return items[items.length - 1];
}
