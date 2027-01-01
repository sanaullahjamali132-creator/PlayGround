// DOM HUD, menus, minimap and full map rendering. Everything here is plain
// canvas + DOM so the game keeps its tiny bundle and stays fully offline.
import { clamp, fmtMoney, pad } from './utils.js';
import { zoneAt, GRID_ROADS, CITY, COUNTRY, isBeach, isBridge } from './constants.js';

const $ = (id) => document.getElementById(id);

const STREET_NAMES = ['Harbor Row', 'Maple Avenue', 'Cedar Street', 'Vega Street', 'Mission Boulevard', 'Market Street', 'Northside Avenue', 'Sunset Boulevard', 'Riverside Way'];

const WEAPON_ICONS = {
  fists: '<svg viewBox="0 0 64 40"><rect x="14" y="14" width="34" height="19" rx="6"/><rect x="18" y="9" width="8" height="12" rx="4"/><rect x="27" y="7" width="8" height="14" rx="4"/><rect x="36" y="9" width="8" height="12" rx="4"/><rect x="8" y="20" width="12" height="9" rx="4" transform="rotate(-24 8 20)"/></svg>',
  bat: '<svg viewBox="0 0 64 40"><polygon points="10,31 15,34 23,28 22,25"/><polygon points="21,28 48,9 52,10 53,15 26,32"/><rect x="7" y="29" width="9" height="7" rx="2" transform="rotate(35 11 32)"/></svg>',
  pistol: '<svg viewBox="0 0 64 40"><rect x="8" y="11" width="42" height="10" rx="2"/><polygon points="14,21 25,21 22,37 13,36"/><rect x="26" y="21" width="8" height="6"/><rect x="48" y="13" width="6" height="5"/></svg>',
  smg: '<svg viewBox="0 0 64 40"><rect x="6" y="12" width="46" height="9" rx="2"/><rect x="51" y="14" width="8" height="5"/><polygon points="26,21 34,21 32,31 25,30"/><rect x="16" y="21" width="7" height="15" rx="2"/><rect x="36" y="21" width="7" height="12" rx="2"/><rect x="10" y="8" width="16" height="5" rx="2"/></svg>',
};

export class UI {
  constructor(game) {
    this.game = game;
    this.obj = null;
    this.el = {
      hud: $('hud'), menu: $('menu'), loading: $('loading'), loadingFill: $('loading-fill'), loadingText: $('loading-text'),
      touchUI: $('touch-ui'), rotateHint: $('rotate-hint'), fps: $('fps'),
      hpFill: $('hud-health-fill'), armorFill: $('hud-armor-fill'), hpMeter: document.querySelector('.meter.health'), armorMeter: document.querySelector('.meter.armor'),
      money: $('hud-money'), stars: $('hud-stars'),
      objective: $('hud-objective'), objTag: $('obj-tag'), objTitle: $('obj-title'), objText: $('obj-text'), objDist: $('obj-dist'),
      zoneName: $('hud-zone-name'), street: $('hud-street'), clock: $('hud-clock'),
      mpChip: $('hud-mp'), radio: $('hud-radio'),
      weaponCard: $('hud-weapon'), weaponIcon: $('weapon-icon'), weaponName: $('hud-weapon-name'), ammo: $('hud-ammo'),
      vehicleCard: $('hud-vehicle'), vehicleName: $('hud-vehicle-name'), speed: $('hud-speed'), vehFill: $('hud-veh-fill'), vehBar: document.querySelector('.veh-bar'),
      prompt: $('prompt'), toasts: $('toasts'), banner: $('banner'), bannerKicker: $('banner-kicker'), bannerTitle: $('banner-title'), bannerSub: $('banner-sub'),
      bigtext: $('bigtext'), bigtextMain: $('bigtext-main'), bigtextSub: $('bigtext-sub'), timer: $('mission-timer'),
      minimap: $('minimap'), fullmap: $('fullmap'), mapPanel: document.querySelector('.panel-map'),
      bannerTimer: null, bigtextTimer: null, toastId: 0,
      starEls: [],
    };
    // HUD refresh timers/state live on the UI instance (not the element map).
    this.fpsAcc = 0; this.fpsFrames = 0; this.hudT = 0; this.lastZone = ''; this.lastStreet = '';
    this.lastWeapon = null; this.lastObjDist = null;
    // pre-build the 5 wanted stars
    for (let i = 0; i < 5; i++) {
      const s = document.createElement('i');
      s.textContent = '★';
      this.el.stars.appendChild(s);
      this.el.starEls.push(s);
    }
    this.mm = this.el.minimap ? this.el.minimap.getContext('2d') : null;
    this.fm = this.el.fullmap ? this.el.fullmap.getContext('2d') : null;
    this.loadingDone = false;
  }

  // ----------------------------- loading ----------------------------------
  setLoading(pct, text) {
    if (this.el.loadingFill) this.el.loadingFill.style.width = pct + '%';
    if (text && this.el.loadingText) this.el.loadingText.textContent = text;
  }
  hideLoading() {
    if (this.loadingDone) return;
    this.loadingDone = true;
    this.el.loading.classList.add('done');
    setTimeout(() => this.el.loading.classList.add('hidden'), 650);
  }

  // ----------------------------- HUD pieces -------------------------------
  setObjective(obj) {
    if (!obj) {
      this.obj = null;
      this.el.objective.classList.add('hidden');
      return;
    }
    this.obj = obj;
    this.el.objective.classList.remove('hidden');
    this.el.objTag.textContent = obj.tag || '';
    this.el.objTitle.textContent = obj.title || '';
    this.el.objTitle.style.display = obj.title ? '' : 'none';
    this.el.objText.textContent = obj.text || '';
    if (obj.dist) this.el.objDist.classList.remove('hidden'); else this.el.objDist.classList.add('hidden');
    this.lastObjDist = null;
  }

  setTimer(sec) {
    const el = this.el.timer;
    if (sec === null || sec === undefined) { if (!el.classList.contains('hidden')) el.classList.add('hidden'); return; }
    el.classList.remove('hidden');
    const s = Math.max(0, Math.ceil(sec));
    el.textContent = pad(Math.floor(s / 60), 2) + ':' + pad(s % 60, 2);
    el.classList.toggle('warn', s <= 10);
  }

  toast(text, kind = '', dur = 3200) {
    const box = this.el.toasts;
    if (!box) return;
    while (box.children.length >= 4) box.removeChild(box.firstChild);
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = text;
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 380); }, dur);
  }

  banner(kicker, title, sub = '', kind = '', dur = 3400) {
    const b = this.el.banner;
    clearTimeout(this.el.bannerTimer);
    this.el.bannerKicker.textContent = kicker || '';
    this.el.bannerTitle.textContent = title || '';
    this.el.bannerSub.textContent = sub || '';
    b.className = 'banner ' + kind;
    // retrigger the entry animation
    void b.offsetWidth;
    this.el.bannerTimer = setTimeout(() => b.classList.add('hidden'), dur);
  }

  bigtext(kind, main, sub = '', dur = 3.2) {
    const b = this.el.bigtext;
    clearTimeout(this.el.bigtextTimer);
    this.el.bigtextMain.textContent = main;
    this.el.bigtextSub.textContent = sub;
    b.className = 'bigtext ' + kind;
    void b.offsetWidth;
    this.el.bigtextTimer = setTimeout(() => b.classList.add('hidden'), dur * 1000);
  }

  hideBigtext() {
    clearTimeout(this.el.bigtextTimer);
    this.el.bigtext.classList.add('hidden');
  }

  prompt(html) {
    const p = this.el.prompt;
    if (!p) return;
    if (!html) {
      if (!p.classList.contains('hidden')) { p.classList.add('hidden'); p.innerHTML = ''; }
      return;
    }
    p.classList.remove('hidden');
    if (p.innerHTML !== html) p.innerHTML = html;
  }

  setMP(text) {
    const c = this.el.mpChip;
    if (!c) return;
    if (!text) { c.classList.add('hidden'); c.innerHTML = ''; return; }
    c.classList.remove('hidden');
    if (c.innerHTML !== text) c.innerHTML = text;
  }

  // ----------------------------- visibility --------------------------------
  showHUD(show) {
    this.el.hud.classList.toggle('hidden', !show);
  }
  showTouchUI(show) {
    this.el.touchUI.classList.toggle('hidden', !show);
  }
  showMenuPanel(panel) {
    // panel: 'main' | 'mp' | 'settings' | 'help' | 'pause' | 'map'
    this.el.menu.classList.remove('hidden');
    this.el.menu.classList.toggle('no-shade', panel !== 'main' && panel !== 'mp');
    document.querySelectorAll('#menu .panel').forEach((p) => {
      p.classList.toggle('hidden', p.dataset.panel !== panel);
    });
  }
  hideMenu() {
    this.el.menu.classList.add('hidden');
    const lobby = document.getElementById('mp-lobby');
    if (lobby) lobby.classList.add('hidden');
  }

  // ----------------------------- minimap / map ------------------------------
  _drawBlip(ctx, x, y, color, { r = 4, shape = 'circle', stroke = '#061018', glow = false } = {}) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.6;
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = 9; }
    if (shape === 'square') {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
    } else if (shape === 'diamond') {
      ctx.beginPath(); ctx.moveTo(x, y - r * 1.3); ctx.lineTo(x + r * 1.1, y); ctx.lineTo(x, y + r * 1.3); ctx.lineTo(x - r * 1.1, y); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (shape === 'star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? r * 0.5 : r * 1.25, a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  _drawArrow(ctx, x, y, heading, size, color = '#fff6e2') {
    const a = Math.PI - heading;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#0a121b';
    ctx.lineWidth = Math.max(1.5, size * 0.16);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.72, size * 0.82);
    ctx.lineTo(0, size * 0.42);
    ctx.lineTo(-size * 0.72, size * 0.82);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  _drawWorldBlips(ctx, g, toXY, opts = {}) {
    const world = g.world, p = g.player;
    const sizeMul = opts.sizeMul || 1;
    const inRange = opts.inRange || null; // function(x,y) -> bool
    const ok = (x, y) => !inRange || inRange(x, y);
    // shops
    for (const s of world.shops) {
      const [x, y] = toXY(s.pos[0], s.pos[1]);
      if (!ok(x, y)) continue;
      const col = s.type === 'repair' ? '#ffd25a' : s.type === 'ammo' ? '#ffd257' : '#ff7a45';
      this._drawBlip(ctx, x, y, col, { r: 4.2 * sizeMul, shape: s.type === 'repair' ? 'square' : 'circle' });
    }
    // safehouse
    const sh = world.points.safehouse;
    if (sh) {
      const [x, y] = toXY(sh.x, sh.z);
      if (ok(x, y)) this._drawBlip(ctx, x, y, '#4fd18b', { r: 4.6 * sizeMul, shape: 'diamond' });
    }
    // police station
    const pol = world.points.police;
    if (pol) {
      const [x, y] = toXY(pol.x, pol.z);
      if (ok(x, y)) this._drawBlip(ctx, x, y, '#4d8dff', { r: 4.2 * sizeMul, shape: 'square' });
    }
    // active money pickups
    if (g.pickups) {
      for (const pk of g.pickups.list) {
        if (!pk.active || pk.type !== 'cash') continue;
        const [x, y] = toXY(pk.x, pk.z);
        if (ok(x, y)) this._drawBlip(ctx, x, y, '#3fae70', { r: 3.4 * sizeMul, shape: 'diamond' });
      }
    }
    // objective marker (mission marker or contact)
    const mk = g.missions ? (g.missions.marker || g.missions.contact) : null;
    if (mk && g.mode === 'story') {
      const [x, y] = toXY(mk.x, mk.z);
      if (ok(x, y)) this._drawBlip(ctx, x, y, '#ffb03a', { r: 5.4 * sizeMul, shape: 'star', glow: true });
    }
    // multiplayer peers
    if (g.mp && g.mp.session) {
      for (const peer of g.mp.session.peers.values()) {
        const [x, y] = toXY(peer.x, peer.z);
        if (ok(x, y)) this._drawBlip(ctx, x, y, peer.color || '#1fb5a8', { r: 4.4 * sizeMul });
      }
    }
    // player
    const [px, py] = toXY(p.x, p.z);
    this._drawArrow(ctx, px, py, p.heading, 8.5 * sizeMul, '#fff6e2');
  }

  drawMinimap() {
    const ctx = this.mm;
    if (!ctx) return;
    const g = this.game, map = g.world.map, p = g.player;
    const S = 360, RANGE = 190; // metres shown across the radar
    const scale = S / RANGE;
    ctx.save();
    ctx.clearRect(0, 0, S, S);
    ctx.beginPath(); ctx.arc(S / 2, S / 2, S / 2, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#15506b'; ctx.fillRect(0, 0, S, S);
    const left = p.x - RANGE / 2, top = p.z - RANGE / 2;
    const sx = left - map.ox, sy = top - map.oz;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(map.canvas, sx, sy, RANGE, RANGE, 0, 0, S, S);
    const toXY = (x, z) => [(x - left) * scale, (z - top) * scale];
    const inRange = (x, y) => x > -16 && x < S + 16 && y > -16 && y < S + 16;
    this._drawWorldBlips(ctx, g, toXY, { sizeMul: 1.12, inRange });
    // compass north marker text is DOM; add subtle radial vignette
    const grd = ctx.createRadialGradient(S / 2, S / 2, S * 0.3, S / 2, S / 2, S * 0.52);
    grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(4,10,18,0.5)');
    ctx.fillStyle = grd; ctx.fillRect(0, 0, S, S);
    ctx.restore();
  }

  drawFullMap() {
    const ctx = this.fm;
    if (!ctx) return;
    const g = this.game, map = g.world.map, p = g.player;
    const W = this.el.fullmap.width, H = this.el.fullmap.height;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(map.canvas, 0, 0, W, H);
    const sx = W / map.w, sy = H / map.h;
    const toXY = (x, z) => [(x - map.ox) * sx, (z - map.oz) * sy];
    ctx.save();
    this._drawWorldBlips(ctx, g, toXY, { sizeMul: 1.35 });
    // district coordinates grid hint + title
    ctx.fillStyle = 'rgba(6,11,17,0.72)';
    ctx.fillRect(14, 14, 236, 34);
    ctx.fillStyle = '#ffb03a';
    ctx.font = '700 14px Inter, Arial, sans-serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('BRICKHAVEN · BRIAR COUNTY', 26, 32);
    ctx.restore();
  }

  // ----------------------------- per-frame HUD ------------------------------
  update(dt, g) {
    const p = g.player, e = this.el;
    // health / armor
    const hpPct = clamp(p.hp / p.maxHp, 0, 1) * 100;
    e.hpFill.style.width = hpPct + '%';
    e.hpMeter.classList.toggle('mid', hpPct < 55 && hpPct >= 28);
    e.hpMeter.classList.toggle('low', hpPct < 28);
    const arPct = p.maxArmor ? clamp(p.armor / p.maxArmor, 0, 1) * 100 : 0;
    e.armorFill.style.width = arPct + '%';
    e.armorMeter.classList.toggle('empty', p.armor <= 0);
    e.money.textContent = fmtMoney(p.money);
    const wanted = g.wanted || 0;
    for (let i = 0; i < 5; i++) e.starEls[i].classList.toggle('on', i < wanted);
    e.stars.classList.toggle('flash', wanted >= 3 && g.state === 'playing');

    // weapon card
    const wdef = g.weaponDef ? g.weaponDef() : null;
    if (wdef) {
      const wid = wdef.id;
      if (this.lastWeapon !== wid) {
        this.lastWeapon = wid;
        e.weaponIcon.innerHTML = WEAPON_ICONS[wid] || '';
        e.weaponName.textContent = wdef.name;
      }
      if (wdef.kind === 'gun') {
        const st = p.weapons[wid];
        const txt = p.reloadT > 0 ? 'RELOADING' : `${st.mag} <small>/ ${st.reserve}</small>`;
        if (e.ammo.innerHTML !== txt) e.ammo.innerHTML = txt;
      } else {
        const txt = p.attacking ? '...' : 'READY';
        if (e.ammo.textContent !== txt) e.ammo.textContent = txt;
      }
    }

    // vehicle card
    const v = p.inVehicle;
    e.vehicleCard.classList.toggle('hidden', !v);
    if (v) {
      e.vehicleName.textContent = v.name || v.cfg.label;
      e.speed.textContent = String(Math.round(Math.abs(v.speed) * 2.23694));
      const vp = clamp(v.hp / v.maxHp, 0, 1) * 100;
      e.vehFill.style.width = vp + '%';
      e.vehBar.classList.toggle('warn', vp < 35);
    }

    // objective distance (updated when an objective with distance is active)
    if (this.obj && this.obj.dist) {
      const mk = g.missions ? (g.missions.marker || g.missions.contact) : null;
      if (mk) {
        const d = Math.round(Math.hypot(p.x - mk.x, p.z - mk.z));
        if (d !== this.lastObjDist) { this.lastObjDist = d; e.objDist.textContent = d + ' m'; }
      } else if (this.lastObjDist !== null) { this.lastObjDist = null; e.objDist.textContent = ''; }
    }

    // zone / street / clock (throttled to 4Hz)
    this.hudT -= dt;
    if (this.hudT <= 0) {
      this.hudT = 0.25;
      const zn = zoneAt(p.x, p.z);
      if (zn !== this.lastZone) { this.lastZone = zn; e.zoneName.textContent = zn; }
      const st = this.streetName(p.x, p.z);
      if (st !== this.lastStreet) { this.lastStreet = st; e.street.textContent = st; }
      const mins = Math.floor(g.clockMin) % 1440;
      e.clock.textContent = pad(Math.floor(mins / 60), 2) + ':' + pad(mins % 60, 2);
    }

    // fps
    if (g.settings.showFps) {
      e.fps.classList.remove('hidden');
      this.fpsAcc += dt; this.fpsFrames++;
      if (this.fpsAcc >= 0.5) {
        e.fps.textContent = Math.round(this.fpsFrames / this.fpsAcc) + ' FPS';
        this.fpsAcc = 0; this.fpsFrames = 0;
      }
    } else if (!e.fps.classList.contains('hidden')) e.fps.classList.add('hidden');

    // radar
    this.drawMinimap();
    // full map overlay if visible
    if (!e.menu.classList.contains('hidden') && e.mapPanel && !e.mapPanel.classList.contains('hidden')) this.drawFullMap();
  }

  streetName(x, z) {
    if (x > 330) {
      if (Math.abs(z) <= 16) return 'Briar Bridge Road';
      if (Math.abs(x - 670) <= 15) return 'Farm Route 9';
      if (Math.abs(z + 160) <= 13 || Math.abs(z - 170) <= 13) return 'Orchard Lane';
      return 'Briar County';
    }
    if (z > 330) return isBeach(x, z) || !isBridge(x, z) ? 'Sunset Promenade' : 'Pier 9';
    let best = Infinity, name = 'Brickhaven';
    for (let i = 0; i < GRID_ROADS.length; i++) {
      const c = GRID_ROADS[i];
      if (x >= CITY.minX && x <= CITY.maxX && x >= -324 && x <= 324) {
        const dz = Math.abs(z - c);
        if (dz < best && dz <= 18) { best = dz; name = STREET_NAMES[i] + ' (E–W)'; }
        const dx = Math.abs(x - c);
        if (dx < best && dx <= 18) { best = dx; name = STREET_NAMES[i] + ' (N–S)'; }
      }
    }
    return name;
  }
}
