// Procedural, 100% original textures. Everything is painted to small canvases at boot:
// no image downloads, no copyrighted material, tiny memory footprint.
import * as THREE from 'three';
import { TAU, mulberry32 } from './utils.js';

export const TILE_METERS = 8; // every facade texture tiles every 8m x 8m (2 bays x 2 floors)

function mkCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function finishTex(canvas, { repeat = true, aniso = 1 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
  }
  t.anisotropy = aniso;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  return t;
}

function noise(ctx, w, h, rng, count, colors, minS = 1, maxS = 3, alpha = 0.35) {
  for (let i = 0; i < count; i++) {
    ctx.globalAlpha = alpha * (0.4 + rng() * 0.6);
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    const s = minS + rng() * (maxS - minS);
    ctx.fillRect(rng() * w, rng() * h, s, s);
  }
  ctx.globalAlpha = 1;
}

function drawGrass(ctx, w, h, rng) {
  ctx.fillStyle = '#5d8a3f'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    ctx.fillStyle = ['#6d9c48', '#507d35', '#7cab51', '#486f2f'][i % 4];
    ctx.globalAlpha = 0.6;
    const x = rng() * w, y = rng() * h;
    ctx.fillRect(x, y, 2, 4 + rng() * 5);
  }
  ctx.globalAlpha = 1;
}

function drawAsphalt(ctx, w, h, rng) {
  ctx.fillStyle = '#3c4047'; ctx.fillRect(0, 0, w, h);
  noise(ctx, w, h, rng, 1600, ['#555a62', '#2d3036', '#484c53', '#696e74'], 1, 2.4, 0.5);
  // faint tar repair lines
  ctx.strokeStyle = 'rgba(25,27,31,0.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(10, h * 0.2); ctx.lineTo(w * 0.6, h * 0.24); ctx.stroke();
}

function drawConcrete(ctx, w, h, rng) {
  ctx.fillStyle = '#bdb5a5'; ctx.fillRect(0, 0, w, h);
  noise(ctx, w, h, rng, 900, ['#d0c9bb', '#a9a191', '#c7bfb0', '#9c9486'], 1, 2.5, 0.5);
  ctx.strokeStyle = 'rgba(105,98,86,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * w / 2, 0); ctx.lineTo(i * w / 2, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * h / 2); ctx.lineTo(w, i * h / 2); ctx.stroke();
  }
}

function drawSand(ctx, w, h, rng) {
  ctx.fillStyle = '#e3c88c'; ctx.fillRect(0, 0, w, h);
  noise(ctx, w, h, rng, 1200, ['#f1dca8', '#d2b478', '#ecd49b', '#c9aa6d'], 1, 3, 0.45);
  ctx.strokeStyle = 'rgba(180,150,95,0.25)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, i * 32 + Math.sin(x * 0.12 + i) * 5 + 8);
    ctx.stroke();
  }
}

function drawRoof(ctx, w, h, rng) {
  ctx.fillStyle = '#4d5157'; ctx.fillRect(0, 0, w, h);
  noise(ctx, w, h, rng, 500, ['#666b71', '#393c41', '#5b6067', '#747980'], 1, 3, 0.55);
  ctx.strokeStyle = 'rgba(30,32,36,0.35)'; ctx.lineWidth = 2; ctx.strokeRect(2, 2, w - 4, h - 4);
}

function drawWater(ctx, w, h, rng) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#17617e'); g.addColorStop(0.5, '#1e7c9b'); g.addColorStop(1, '#17617e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) {
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(190,240,245,0.30)' : 'rgba(10,60,84,0.30)';
    ctx.lineWidth = 1.5 + rng() * 2;
    const y = rng() * h, x = rng() * w, len = 14 + rng() * 40;
    ctx.beginPath(); ctx.moveTo(x - len / 2, y);
    ctx.quadraticCurveTo(x - len / 4, y - 4, x, y);
    ctx.quadraticCurveTo(x + len / 4, y + 4, x + len / 2, y);
    ctx.stroke();
  }
}

function drawField(ctx, w, h) {
  ctx.fillStyle = '#6f8538'; ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 16) {
    ctx.fillStyle = '#8ea146'; ctx.fillRect(0, y, w, 8);
    ctx.fillStyle = '#5b7030'; ctx.fillRect(0, y + 8, w, 4);
  }
  for (let x = 0; x < w; x += 32) {
    ctx.fillStyle = 'rgba(50,66,30,0.3)'; ctx.fillRect(x, 0, 3, h);
  }
}

function drawWood(ctx, w, h, rng) {
  ctx.fillStyle = '#8c5e3c'; ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? '#966745' : '#7e5234';
    ctx.fillRect(x, 0, 15, h);
    ctx.fillStyle = 'rgba(45,25,12,0.45)'; ctx.fillRect(x + 15, 0, 1, h);
  }
  noise(ctx, w, h, rng, 200, ['#6f472c', '#a27650'], 1, 8, 0.25);
}

function windowBay(ctx, x, y, w, h, rng, opts = {}) {
  const { frame = '#d9d4c8', glassA = '#1f4a63', glassB = '#3f7d99', litChance = 0.18, sill = true } = opts;
  ctx.fillStyle = frame; ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
  const g = ctx.createLinearGradient(x, y, x + w, y + h);
  g.addColorStop(0, glassB); g.addColorStop(0.55, glassA); g.addColorStop(1, '#122c3d');
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  if (rng() < litChance) {
    ctx.fillStyle = 'rgba(255,208,120,0.72)'; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
  } else {
    // sky reflection slash
    ctx.fillStyle = 'rgba(255,196,130,0.22)';
    ctx.beginPath(); ctx.moveTo(x + 4, y + h * 0.65); ctx.lineTo(x + w * 0.6, y + 2); ctx.lineTo(x + w - 4, y + 2); ctx.lineTo(x + 4, y + h - 4); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = 'rgba(16,30,40,0.65)';
  ctx.fillRect(x + w / 2 - 1.5, y, 3, h);
  ctx.fillRect(x, y + h * 0.48, w, 3);
  if (sill) { ctx.fillStyle = 'rgba(70,66,58,0.6)'; ctx.fillRect(x - 6, y + h + 4, w + 12, 4); }
}

function facadeTex(kind, rng, aniso) {
  const S = 256, c = mkCanvas(S, S), ctx = c.getContext('2d');
  const bay = S / 2;
  if (kind === 'glass') {
    ctx.fillStyle = '#112b40'; ctx.fillRect(0, 0, S, S);
    for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) {
      const x = gx * bay + 8, y = gy * bay + 10, w = bay - 16, h = bay - 24;
      const g = ctx.createLinearGradient(x, y, x + w, y + h);
      if (rng() < 0.13) { g.addColorStop(0, '#ffd489'); g.addColorStop(1, '#d8964a'); }
      else { g.addColorStop(0, '#4f93b5'); g.addColorStop(0.45, '#245a7d'); g.addColorStop(1, '#10324c'); }
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath(); ctx.moveTo(x, y + h * 0.7); ctx.lineTo(x + w * 0.65, y); ctx.lineTo(x + w, y); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#9fb2bf'; ctx.fillRect(x + w / 2 - 2, y, 4, h);
    }
    ctx.fillStyle = '#a9b7c2';
    for (let i = 0; i <= 2; i++) { ctx.fillRect(i * bay - 4, 0, 8, S); }
    ctx.fillStyle = '#0c2235'; for (let i = 0; i <= 2; i++) ctx.fillRect(0, i * bay - 5, S, 10);
  } else if (kind === 'office') {
    ctx.fillStyle = '#b3a894'; ctx.fillRect(0, 0, S, S);
    noise(ctx, S, S, rng, 300, ['#c3b9a6', '#9f9480', '#bcb19d'], 1, 3, 0.4);
    for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) {
      windowBay(ctx, gx * bay + 30, gy * bay + 26, bay - 60, bay - 62, rng, { frame: '#8c8272', litChance: 0.2 });
    }
    ctx.fillStyle = 'rgba(90,82,70,0.45)'; for (let i = 0; i < 3; i++) ctx.fillRect(0, i * bay - 2, S, 4);
  } else if (kind === 'brick') {
    ctx.fillStyle = '#964b3b'; ctx.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 10) {
      ctx.fillStyle = 'rgba(220,190,170,0.16)'; ctx.fillRect(0, y, S, 2);
      for (let x = (y / 10 % 2) * 14; x < S; x += 28) {
        ctx.fillStyle = 'rgba(70,30,24,0.22)'; ctx.fillRect(x, y, 2, 10);
        if (rng() < 0.25) { ctx.fillStyle = 'rgba(190,110,80,0.25)'; ctx.fillRect(x + 2, y + 2, 24, 8); }
      }
    }
    for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) {
      const wx = gx * bay + 32, wy = gy * bay + 28, ww = bay - 64, wh = bay - 66;
      ctx.fillStyle = '#d8c9ad'; ctx.fillRect(wx - 8, wy - 8, ww + 16, wh + 16);
      windowBay(ctx, wx, wy, ww, wh, rng, { frame: '#3a2e29', litChance: 0.15, sill: false });
      ctx.fillStyle = '#e5d8c0'; ctx.fillRect(wx - 12, wy + wh + 8, ww + 24, 7);
    }
  } else if (kind.startsWith('stucco')) {
    const pal = {
      stuccoA: ['#e3cfaa', '#f0e0c0', '#b79c72'],
      stuccoB: ['#cf8166', '#e3a086', '#9e5a44'],
      stuccoC: ['#9bb7c4', '#b7ced8', '#6f8c9a'],
      stuccoD: ['#a8c19d', '#c1d6b8', '#7e9976'],
    }[kind];
    ctx.fillStyle = pal[0]; ctx.fillRect(0, 0, S, S);
    noise(ctx, S, S, rng, 320, [pal[1], pal[2], pal[0]], 1, 4, 0.35);
    for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) {
      ctx.fillStyle = pal[2]; ctx.fillRect(gx * bay, gy * bay + bay - 6, bay, 6);
      const wx = gx * bay + 34, wy = gy * bay + 26, ww = bay - 68, wh = bay - 64;
      ctx.fillStyle = '#f3ead8'; ctx.fillRect(wx - 7, wy - 7, ww + 14, wh + 14);
      windowBay(ctx, wx, wy, ww, wh, rng, { frame: '#6d533f', glassA: '#24475b', glassB: '#5b91a8', litChance: 0.16, sill: false });
      // shutters
      ctx.fillStyle = pal[2]; ctx.fillRect(wx - 22, wy, 13, wh); ctx.fillRect(wx + ww + 9, wy, 13, wh);
      ctx.fillStyle = '#f1e3c8'; ctx.fillRect(wx - 10, wy + wh + 7, ww + 20, 6);
    }
  } else if (kind === 'warehouse') {
    ctx.fillStyle = '#7c8b93'; ctx.fillRect(0, 0, S, S);
    for (let x = 0; x < S; x += 12) {
      ctx.fillStyle = x % 24 === 0 ? '#8d9ba3' : '#6c7b84'; ctx.fillRect(x, 0, 7, S);
      ctx.fillStyle = 'rgba(35,45,52,0.3)'; ctx.fillRect(x + 7, 0, 2, S);
    }
    ctx.fillStyle = '#55646c'; ctx.fillRect(0, 0, S, 20); ctx.fillRect(0, S - 16, S, 16);
    for (let gx = 0; gx < 2; gx++) {
      const x = gx * bay + 16, y = 30, w = bay - 32, h = 34;
      ctx.fillStyle = '#263b48'; ctx.fillRect(x, y, w, h);
      const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#7aa3b8'); g.addColorStop(1, '#213b4d');
      ctx.fillStyle = g; ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
      ctx.fillStyle = 'rgba(240,210,150,0.25)'; ctx.fillRect(x + w * 0.4, y + 3, 8, h - 6);
    }
    // roller door hint
    ctx.fillStyle = '#47565e'; ctx.fillRect(S - 12, 80, 8, S - 96);
  } else if (kind === 'civic') {
    ctx.fillStyle = '#d5cbb8'; ctx.fillRect(0, 0, S, S);
    noise(ctx, S, S, rng, 300, ['#e5dccb', '#c3b8a3', '#dbd1bf'], 1, 3, 0.35);
    ctx.fillStyle = '#b8ac97'; for (let i = 0; i <= 2; i++) ctx.fillRect(0, i * bay - 5, S, 10);
    for (let gy = 0; gy < 2; gy++) for (let gx = 0; gx < 2; gx++) {
      const x = gx * bay + 44, y = gy * bay + 22, w = bay - 88, h = bay - 48;
      ctx.fillStyle = '#efe7d7'; ctx.fillRect(x - 7, y - 7, w + 14, h + 14);
      const g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, '#78a7bf'); g.addColorStop(0.5, '#305d78'); g.addColorStop(1, '#19394d');
      ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#5e6a70'; ctx.fillRect(x + w / 2 - 1.5, y, 3, h); ctx.fillRect(x, y + h * 0.4, w, 3);
    }
  } else {
    ctx.fillStyle = '#777'; ctx.fillRect(0, 0, S, S);
  }
  return finishTex(c, { aniso });
}

export function makeSignTexture(text, { bg = '#151515', fg = '#ffe9b0', accent = '#ff5b3d', sub = '', border = true } = {}) {
  const W = 640, H = 160, c = mkCanvas(W, H), ctx = c.getContext('2d');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  if (border) {
    ctx.strokeStyle = accent; ctx.lineWidth = 8; ctx.strokeRect(7, 7, W - 14, H - 14);
  }
  ctx.fillStyle = accent; ctx.fillRect(0, 0, 20, H); ctx.fillRect(W - 20, 0, 20, H);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  const size = sub ? 76 : 92;
  ctx.font = `${size}px "Bebas Neue", Impact, "Arial Narrow", sans-serif`;
  ctx.fillText(text.toUpperCase(), W / 2, sub ? H * 0.42 : H * 0.52);
  if (sub) {
    ctx.font = '700 22px Inter, Arial, sans-serif';
    ctx.fillStyle = accent;
    ctx.fillText(sub.toUpperCase(), W / 2, H * 0.8);
  }
  return finishTex(c, { repeat: false });
}

export function makeBillboardTexture(lines, { bg = '#101b2d', fg = '#fff4de', accent = '#ffb03a' } = {}) {
  const W = 512, H = 256, c = mkCanvas(W, H), ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, bg); g.addColorStop(1, '#243b5a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = accent; ctx.lineWidth = 10; ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    ctx.fillStyle = i === 0 ? accent : fg;
    ctx.font = `${i === 0 ? 92 : 46}px "Bebas Neue", Impact, sans-serif`;
    ctx.fillText(ln, W / 2, H * (lines.length === 1 ? 0.5 : 0.34 + i * 0.36));
  });
  return finishTex(c, { repeat: false });
}

function radialTexture(size, stops) {
  const c = mkCanvas(size, size), ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  stops.forEach(([p, col]) => g.addColorStop(p, col));
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  return finishTex(c, { repeat: false });
}

export function createTextures(renderer) {
  const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const rng = mulberry32(90210);
  const mk = (draw) => {
    const c = mkCanvas(128, 128), ctx = c.getContext('2d');
    draw(ctx, 128, 128, rng);
    return finishTex(c, { aniso: Math.min(2, aniso) });
  };
  const facades = {};
  ['glass', 'office', 'brick', 'stuccoA', 'stuccoB', 'stuccoC', 'stuccoD', 'warehouse', 'civic'].forEach((k) => {
    facades[k] = facadeTex(k, rng, aniso);
  });
  return {
    grass: mk(drawGrass),
    asphalt: mk(drawAsphalt),
    concrete: mk(drawConcrete),
    sand: mk(drawSand),
    roof: mk(drawRoof),
    water: mk(drawWater),
    field: mk(drawField),
    wood: mk(drawWood),
    facades,
    shadow: radialTexture(128, [[0, 'rgba(0,0,0,0.55)'], [0.55, 'rgba(0,0,0,0.3)'], [1, 'rgba(0,0,0,0)']]),
    glow: radialTexture(64, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.7)'], [1, 'rgba(255,255,255,0)']]),
    smoke: radialTexture(64, [[0, 'rgba(255,255,255,0.75)'], [0.6, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,0)']]),
    aniso,
  };
}
