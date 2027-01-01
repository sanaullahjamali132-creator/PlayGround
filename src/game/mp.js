// LAN multiplayer: hosts/joins a room on the Brickhaven relay (server.mjs),
// discovers relays on the local network and syncs player + vehicle snapshots.
// No accounts, no internet — just a WiFi hotspot and the room code.
import * as THREE from 'three';
import { createCharacterRig, animateCharacter, attachWeapon, remoteOutfit } from './characters.js';
import { groundAt } from './constants.js';
import { clamp, dampAngle } from './utils.js';

const $ = (id) => document.getElementById(id);
const COLORS = ['#ff8a3d', '#1fb5a8', '#ffd257', '#6fb0f0', '#e05fa8', '#8ad66b'];
const COLOR_NAMES = ['Orange', 'Teal', 'Gold', 'Blue', 'Pink', 'Green'];
const GATEWAYS = [
  '192.168.43.1:3100', '192.168.1.1:3100', '192.168.0.1:3100', '192.168.137.1:3100',
  '172.20.10.1:3100', '10.0.0.1:3100', '10.42.0.1:3100', '192.168.2.1:3100', '192.168.8.1:3100',
];
const STATE_HZ = 12;

function hexToNum(c) {
  if (typeof c === 'number') return c;
  if (typeof c === 'string' && c[0] === '#') return parseInt(c.slice(1), 16);
  return 0x1fb5a8;
}

function sanitizeName(raw, fallback = 'Player') {
  const s = String(raw ?? '').replace(/[^\w \-.]/g, '').trim().slice(0, 14);
  return s || fallback;
}

function normalizeBase(input) {
  let s = String(input || '').trim();
  if (!s) return '';
  if (!/^https?:\/\//i.test(s)) s = 'http://' + s;
  try {
    const u = new URL(s);
    if (!u.port && u.protocol === 'http:') u.port = '3100';
    return u.origin;
  } catch { return ''; }
}

function baseToWs(base) { return base.replace(/^http/i, 'ws').replace(/\/+$/, '') + '/ws'; }

function makeNameTag(name, colorCss) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 64;
  const g = c.getContext('2d');
  g.font = '700 30px Inter, Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const w = Math.min(240, g.measureText(name).width + 36);
  g.fillStyle = 'rgba(6,11,17,0.72)';
  g.beginPath(); g.roundRect((256 - w) / 2, 14, w, 38, 12); g.fill();
  g.strokeStyle = colorCss; g.lineWidth = 3; g.stroke();
  g.fillStyle = '#fff6e2';
  g.fillText(name, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(3.2, 0.8, 1);
  sp.renderOrder = 8;
  return sp;
}

export class MPManager {
  constructor(game) {
    this.game = game;
    this.ws = null;
    this.selfId = null;
    this.roomHostId = null;
    this.isHost = false;
    this.roomCode = '';
    this.name = 'Player';
    this.color = COLORS[0];
    this.lobby = [];
    this.ready = false;
    this.started = false;
    this.session = null;
    this.peers = new Map();
    this.stateT = 0;
    this.stateSeq = 0;
    this.preferredRelay = '';
    this.relayInfo = null;
    this.relays = new Map();
    this.scanning = false;
    this.connecting = false;
    this.onSessionStart = null;
    this.onSessionEnd = null;
    this._pending = null;
    this._nameLookup = new Map();
    this._visuals = new Map();
    this._bindDom();
  }

  // ------------------------------ DOM --------------------------------------
  _bindDom() {
    const click = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', (e) => { e.preventDefault(); fn(e); }); };
    click('btn-mp-host', () => this.host());
    click('btn-mp-join', () => this.join());
    click('btn-mp-scan', () => this.scanUI());
    click('btn-mp-start', () => this.startRoom());
    click('btn-mp-lobby-start', () => this.startRoom());
    click('btn-mp-close', () => this.leave());
    click('btn-mp-leave', () => this.leave());
    click('btn-mp-lobby-ready', () => this.toggleReady());
    const codeEl = $('mp-join-code');
    if (codeEl) codeEl.addEventListener('input', () => { codeEl.value = codeEl.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4); });
    for (const id of ['mp-host-name', 'mp-join-name']) {
      const el = $(id);
      if (el) el.addEventListener('input', () => { el.value = el.value.slice(0, 14); });
    }
    const addrEl = $('mp-join-addr');
    if (addrEl) addrEl.addEventListener('input', () => {
      const norm = normalizeBase(addrEl.value);
      if (norm) this.preferredRelay = norm;
    });
  }

  _status(id, text, cls = '') {
    const el = $(id);
    if (!el) return;
    el.textContent = text;
    el.className = 'mp-status ' + cls;
  }

  _setLobbyVisible(show) {
    const l = $('mp-lobby');
    if (l) l.classList.toggle('hidden', !show);
  }

  _fillNames() {
    const n = this.game.settings.name || '';
    for (const id of ['mp-host-name', 'mp-join-name']) {
      const el = $(id);
      if (el && !el.value) el.value = n;
    }
  }

  // Called every time the LAN panel is shown.
  async panelOpened() {
    this._fillNames();
    if (this.session) return;
    if (this.connecting) return;
    this._status('mp-host-status', 'Relay: checking…', 'busy');
    this._status('mp-join-status', '', '');
    const found = await this.probeRelay(location.origin);
    if (found) {
      this.preferredRelay = found.base;
      this.relayInfo = found.info;
      this._setRelayOnline(found);
    } else {
      this._status('mp-host-status', 'Relay offline here. Run "npm run lan" on a PC/phone on this WiFi, or scan the LAN.', 'err');
      this._status('mp-join-status', 'Enter a relay address, or scan for a relay on your network.', '');
    }
  }

  _setRelayOnline(found) {
    const rooms = found.info.rooms || [];
    const open = rooms.filter((r) => !r.started && r.players < 6);
    const where = found.base.replace(/^https?:\/\//, '');
    this._status('mp-host-status', `Relay online at ${where} · ${open.length} open room${open.length === 1 ? '' : 's'}`, 'ok');
    this._status('mp-join-status', `Relay online at ${where}. Enter a room code or scan.`, 'ok');
    const hostBox = $('mp-host-box');
    if (hostBox && this.roomCode) hostBox.classList.remove('hidden');
  }

  // ------------------------------ discovery --------------------------------
  async probeRelay(base, timeoutMs = 1100) {
    if (!base) return null;
    const clean = normalizeBase(base);
    if (!clean) return null;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), timeoutMs);
      const res = await fetch(clean + '/api/info', { signal: ctrl.signal, cache: 'no-store', mode: 'cors' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const info = await res.json();
      if (!info || info.app !== 'brickhaven') return null;
      return { base: clean, info };
    } catch { return null; }
  }

  async _localIpv4s() {
    const ips = new Set();
    try {
      if (typeof RTCPeerConnection === 'undefined') return [];
      const pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel('brickhaven');
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await new Promise((resolve) => {
        const done = () => resolve();
        const timer = setTimeout(done, 900);
        pc.onicecandidate = (e) => {
          if (!e.candidate) { clearTimeout(timer); done(); return; }
          const m = /([0-9]{1,3}(?:\.[0-9]{1,3}){3})/.exec(e.candidate.candidate || '');
          if (m) {
            const ip = m[1];
            if (!ip.startsWith('0.') && !ip.startsWith('127.')) ips.add(ip);
          }
        };
      });
      try { pc.close(); } catch { /* ignore */ }
    } catch { /* ignore */ }
    return [...ips];
  }

  _candidateBases(localIps, deep) {
    const bases = new Set();
    if (/^https?:$/.test(location.protocol)) bases.add(location.origin);
    for (const g of GATEWAYS) bases.add('http://' + g);
    if (deep) {
      const subnets = new Set();
      for (const ip of localIps) subnets.add(ip.split('.').slice(0, 3).join('.'));
      for (const g of GATEWAYS) subnets.add(g.split('.').slice(0, 3).join('.'));
      for (const pre of subnets) {
        for (let h = 1; h <= 254; h++) {
          const ip = `${pre}.${h}`;
          if (localIps.includes(ip)) continue;
          bases.add(`http://${ip}:3100`);
        }
      }
    }
    return [...bases];
  }

  async discover({ deep = true, onFound = null, onProgress = null, maxBases = 620 } = {}) {
    const localIps = deep ? await this._localIpv4s() : [];
    let bases = this._candidateBases(localIps, deep).filter((b) => !this.relays.has(b));
    if (bases.length > maxBases) bases = bases.slice(0, maxBases);
    const found = [];
    let idx = 0, done = 0;
    const total = bases.length;
    const worker = async () => {
      while (idx < total) {
        const base = bases[idx++];
        const res = await this.probeRelay(base, 850);
        done++;
        if (onProgress) onProgress(done, total);
        if (res) {
          this.relays.set(res.base, res.info);
          found.push(res);
          if (!this.preferredRelay) this.preferredRelay = res.base;
          if (onFound) onFound(res);
        }
      }
    };
    const workers = [];
    for (let i = 0; i < Math.min(44, total); i++) workers.push(worker());
    await Promise.all(workers);
    return found;
  }

  _renderScanResults(list) {
    const box = $('mp-scan-results');
    if (!box) return;
    box.innerHTML = '';
    const relays = list || [...this.relays.entries()].map(([base, info]) => ({ base, info }));
    if (!relays.length) {
      const d = document.createElement('div');
      d.className = 'muted small';
      d.textContent = 'No relay found yet. Make sure a device runs "npm run lan" on the same WiFi, then scan again.';
      box.appendChild(d);
      return;
    }
    for (const { base, info } of relays) {
      const where = base.replace(/^https?:\/\//, '');
      const rooms = (info.rooms || []).filter((r) => !r.started && r.players < 6);
      if (!rooms.length) {
        const item = document.createElement('div');
        item.className = 'scan-item';
        item.innerHTML = `<div><b>RELAY</b><small>${where} · no open rooms</small></div><span>Use as host</span>`;
        item.addEventListener('click', () => {
          this.preferredRelay = base;
          const addr = $('mp-join-addr'); if (addr) addr.value = where;
          this._status('mp-join-status', `Relay ${where} selected. Host a room or enter a code.`, 'ok');
        });
        box.appendChild(item);
        continue;
      }
      for (const r of rooms) {
        const item = document.createElement('div');
        item.className = 'scan-item';
        item.innerHTML = `<div><b>${r.code}</b><small>${where} · ${r.players} player${r.players === 1 ? '' : 's'} · host ${r.host || 'Player'}</small></div><span>Join →</span>`;
        item.addEventListener('click', () => {
          this.preferredRelay = base;
          const addr = $('mp-join-addr'); if (addr) addr.value = where;
          const code = $('mp-join-code'); if (code) code.value = r.code;
          this._status('mp-join-status', `Selected ${r.code} on ${where}. Press JOIN ROOM.`, 'ok');
        });
        box.appendChild(item);
      }
    }
  }

  async scanUI() {
    if (this.scanning) return;
    this.scanning = true;
    this.relays.clear();
    const btn = $('btn-mp-scan');
    if (btn) { btn.disabled = true; }
    this._status('mp-join-status', 'Scanning local WiFi for relays…', 'busy');
    const box = $('mp-scan-results');
    if (box) box.innerHTML = '<div class="muted small">Looking for relays on your network…</div>';
    try {
      const found = await this.discover({
        deep: true,
        onProgress: (d, t) => { if (d % 12 === 0 || d === t) this._status('mp-join-status', `Scanning local WiFi… ${d}/${t}`, 'busy'); },
      });
      this._renderScanResults(found);
      if (found.length) {
        const first = found[0];
        this._setRelayOnline(first);
        const addr = $('mp-join-addr'); if (addr && !addr.value) addr.value = first.base.replace(/^https?:\/\//, '');
        const open = found.reduce((n, f) => n + (f.info.rooms || []).filter((r) => !r.started).length, 0);
        this._status('mp-join-status', `Found ${found.length} relay${found.length === 1 ? '' : 's'} · ${open} open room${open === 1 ? '' : 's'}. Pick a room or host one.`, 'ok');
      } else {
        this._status('mp-join-status', 'No relay found. Start "npm run lan" on a device on this WiFi, or type its address.', 'err');
      }
    } finally {
      this.scanning = false;
      if (btn) btn.disabled = false;
    }
  }

  // ------------------------------ connection -------------------------------
  _pickJoinRelay(addrInput) {
    const typed = normalizeBase(addrInput);
    if (typed) return typed;
    if (this.preferredRelay) return this.preferredRelay;
    if (/^https?:$/.test(location.protocol)) return location.origin;
    return '';
  }

  _openSocket(base, firstMsg, timeoutMs = 7000) {
    return new Promise((resolve, reject) => {
      let ws;
      try { ws = new WebSocket(baseToWs(base)); } catch (err) { reject(new Error('Could not open the relay connection')); return; }
      let settled = false;
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        try { ws.close(); } catch { /* ignore */ }
        reject(new Error('The relay did not answer. Check the address and WiFi network.'));
      }, timeoutMs);
      const fail = (err) => {
        if (settled) return;
        settled = true; clearTimeout(timer);
        try { ws.close(); } catch { /* ignore */ }
        reject(err instanceof Error ? err : new Error(String(err)));
      };
      ws.onopen = () => { try { ws.send(JSON.stringify(firstMsg)); } catch { fail(new Error('Could not talk to the relay')); } };
      ws.onerror = () => { fail(new Error('Cannot reach the relay at ' + base.replace(/^https?:\/\//, ''))); };
      ws.onclose = () => { fail(new Error('Relay closed the connection')); };
      ws.onmessage = (ev) => {
        let msg;
        try { msg = JSON.parse(ev.data); } catch { return; }
        if (!settled) {
          if (msg.t === 'hosted' || msg.t === 'joined') {
            settled = true; clearTimeout(timer);
            resolve({ ws, msg });
          } else if (msg.t === 'error') {
            fail(new Error(msg.message || 'The relay refused the request'));
          }
          return;
        }
      };
    });
  }

  _attachSocket(ws, msg) {
    this.ws = ws;
    this.selfId = msg.id;
    this.roomCode = msg.code;
    this.roomHostId = msg.hostId;
    this.isHost = msg.hostId === msg.id;
    this.lobby = msg.players || [];
    this.started = !!msg.started;
    this.ready = false;
    const mine = this.lobby.find((p) => p.id === this.selfId);
    if (mine) { this.color = mine.color; this._nameLookup.set(mine.id, mine.name); }
    ws.onmessage = (ev) => {
      let m; try { m = JSON.parse(ev.data); } catch { return; }
      this._handleMessage(m);
    };
    ws.onclose = () => { if (this.ws === ws) this._onSocketClosed(); };
    ws.onerror = () => { /* close handler follows */ };
    ws.onopen = null;
  }

  _rememberPlayers(players) {
    for (const p of players || []) this._nameLookup.set(p.id, p.name);
  }

  _handleMessage(msg) {
    switch (msg.t) {
      case 'lobby': {
        this.lobby = msg.players || [];
        this.roomHostId = msg.hostId;
        this.isHost = this.roomHostId === this.selfId;
        this.started = !!msg.started;
        this._rememberPlayers(this.lobby);
        this._renderLobby();
        break;
      }
      case 'started': {
        this.lobby = msg.players || this.lobby;
        this.started = true;
        this._rememberPlayers(this.lobby);
        this._startSession();
        break;
      }
      case 'relay': {
        if (this.session && msg.from && msg.from !== this.selfId) this._onRelay(msg.from, msg.data);
        break;
      }
      case 'peer-left': {
        this._removePeer(msg.id);
        break;
      }
      case 'closed': {
        const reason = msg.reason || 'The room was closed';
        const wasInGame = !!this.session;
        this._teardownSession();
        this._clearRoomState();
        this._setLobbyVisible(false);
        this._status('mp-host-status', reason, 'err');
        this._status('mp-join-status', reason, 'err');
        const box = $('mp-host-box'); if (box) box.classList.add('hidden');
        this.game.ui.toast(reason, 'bad');
        if (wasInGame && this.onSessionEnd) this.onSessionEnd(reason);
        break;
      }
      case 'error': {
        this.game.ui.toast(msg.message || 'Relay error', 'bad');
        break;
      }
      default: break;
    }
    if (msg.players) this._rememberPlayers(msg.players);
  }

  _onSocketClosed() {
    const wasInGame = !!this.session;
    const wasInRoom = !!this.roomCode;
    this._teardownSession();
    this._clearRoomState();
    this._setLobbyVisible(false);
    if (wasInRoom) {
      this._status('mp-host-status', 'Disconnected from relay.', 'err');
      this._status('mp-join-status', 'Disconnected from relay.', 'err');
      const box = $('mp-host-box'); if (box) box.classList.add('hidden');
      this.game.ui.toast('LAN connection lost', 'bad');
      if (wasInGame && this.onSessionEnd) this.onSessionEnd('LAN connection lost');
    }
  }

  _clearRoomState() {
    this.ws = null; this.selfId = null; this.roomHostId = null; this.isHost = false;
    this.roomCode = ''; this.lobby = []; this.ready = false; this.started = false; this.connecting = false;
    this._pending = null;
  }

  // ------------------------------ lobby actions ----------------------------
  _myName(inputId) {
    const raw = $(inputId)?.value || '';
    const name = sanitizeName(raw, this.game.settings.name || 'Player');
    this.game.settings.name = name;
    this.game.persistSettings?.();
    return name;
  }

  async _resolveRelayForHost(addrHint) {
    const typed = normalizeBase(addrHint);
    if (typed) { const ok = await this.probeRelay(typed); if (ok) return ok.base; }
    if (this.preferredRelay) {
      const ok = await this.probeRelay(this.preferredRelay);
      if (ok) return ok.base;
    }
    if (/^https?:$/.test(location.protocol)) {
      const ok = await this.probeRelay(location.origin);
      if (ok) return ok.base;
    }
    this._status('mp-host-status', 'Looking for a LAN relay…', 'busy');
    const found = await this.discover({ deep: false });
    if (found.length) return found[0].base;
    return '';
  }

  async host() {
    if (this.connecting || this.session) return;
    this.connecting = true;
    const btn = $('btn-mp-host'); if (btn) btn.disabled = true;
    try {
      const name = this._myName('mp-host-name');
      this._status('mp-host-status', 'Looking for the LAN relay…', 'busy');
      const base = await this._resolveRelayForHost($('mp-join-addr')?.value);
      if (!base) {
        this._status('mp-host-status', 'No relay found. Run "npm run lan" on a PC/phone on this WiFi, then scan or enter its address.', 'err');
        return;
      }
      this._status('mp-host-status', `Opening room on ${base.replace(/^https?:\/\//, '')}…`, 'busy');
      const { ws, msg } = await this._openSocket(base, { t: 'host', name });
      this.preferredRelay = base;
      this._attachSocket(ws, msg);
      this.relayInfo = { base };
      const box = $('mp-host-box');
      if (box) box.classList.remove('hidden');
      this._setLobbyVisible(true);
      this._renderLobby();
      this._status('mp-host-status', `Room open on ${base.replace(/^https?:\/\//, '')}. Share code ${this.roomCode}.`, 'ok');
      this._status('mp-join-status', '', '');
    } catch (err) {
      this._status('mp-host-status', err.message || 'Could not host on this network.', 'err');
    } finally {
      this.connecting = false;
      if (btn) btn.disabled = false;
    }
  }

  async join() {
    if (this.connecting || this.session) return;
    const code = ($('mp-join-code')?.value || '').toUpperCase().trim();
    if (code.length !== 4) {
      this._status('mp-join-status', 'Enter the 4-character room code.', 'err');
      return;
    }
    this.connecting = true;
    const btn = $('btn-mp-join'); if (btn) btn.disabled = true;
    try {
      const name = this._myName('mp-join-name');
      this._status('mp-join-status', 'Looking for the relay…', 'busy');
      let base = this._pickJoinRelay($('mp-join-addr')?.value);
      if (base) {
        const ok = await this.probeRelay(base);
        if (!ok) {
          if (!($('mp-join-addr')?.value || '').trim()) base = '';
          else throw new Error('No relay answered at ' + base.replace(/^https?:\/\//, ''));
        }
      }
      if (!base) {
        const found = await this.discover({ deep: true });
        if (!found.length) throw new Error('No relay found. Start "npm run lan" on this WiFi or enter the relay address.');
        base = found[0].base;
        this._renderScanResults(found);
      }
      this.preferredRelay = base;
      this._status('mp-join-status', `Joining room ${code}…`, 'busy');
      const { ws, msg } = await this._openSocket(base, { t: 'join', code, name });
      this._attachSocket(ws, msg);
      this._setLobbyVisible(true);
      this._renderLobby();
      this._status('mp-join-status', `Connected to room ${this.roomCode}.`, 'ok');
      this._status('mp-host-status', `Relay online at ${base.replace(/^https?:\/\//, '')}`, 'ok');
    } catch (err) {
      this._status('mp-join-status', err.message || 'Could not join that room.', 'err');
      this._setLobbyVisible(false);
    } finally {
      this.connecting = false;
      if (btn) btn.disabled = false;
    }
  }

  toggleReady() {
    if (!this.ws || this.isHost) return;
    this.ready = !this.ready;
    this._send({ t: 'ready', ready: this.ready });
    this._renderLobby();
  }

  startRoom() {
    if (!this.ws || !this.isHost || this.started) return;
    this._send({ t: 'start' });
  }

  leave(silent = false) {
    const wasInGame = !!this.session;
    const ws = this.ws;
    if (ws && ws.readyState === 1) { try { ws.send(JSON.stringify({ t: 'leave' })); } catch { /* ignore */ } }
    if (ws) { try { ws.onclose = null; ws.close(); } catch { /* ignore */ } }
    this._teardownSession();
    this._clearRoomState();
    this._setLobbyVisible(false);
    const box = $('mp-host-box'); if (box) box.classList.add('hidden');
    this._status('mp-host-status', '', '');
    this._status('mp-join-status', '', '');
    if (wasInGame && !silent && this.onSessionEnd) this.onSessionEnd('left');
  }

  _send(obj) {
    if (!this.ws || this.ws.readyState !== 1) return false;
    try { this.ws.send(JSON.stringify(obj)); return true; } catch { return false; }
  }

  _renderLobby() {
    if (!this.roomCode) { this._setLobbyVisible(false); return; }
    const players = this.lobby || [];
    const hostName = this._nameLookup.get(this.roomHostId) || players.find((p) => p.host)?.name || 'Host';
    const title = $('mp-lobby-title'); if (title) title.textContent = `ROOM · ${hostName.toUpperCase()}`;
    const codeEl = $('mp-lobby-code'); if (codeEl) codeEl.textContent = this.roomCode;
    const list = $('mp-lobby-players');
    if (list) {
      list.innerHTML = '';
      for (const p of players) {
        const row = document.createElement('div');
        row.className = 'lobby-player';
        const isHost = p.id === this.roomHostId;
        const me = p.id === this.selfId;
        const tag = isHost ? '<span class="tag">HOST</span>' : (p.ready ? '<span class="tag ready">READY</span>' : '<span class="tag wait">WAITING</span>');
        row.innerHTML = `<span><i class="dotc" style="background:${p.color || '#ffb03a'}"></i>${escapeHtml(p.name || 'Player')}${me ? ' (you)' : ''}</span>${tag}`;
        list.appendChild(row);
      }
    }
    const hostBox = $('mp-host-box');
    if (hostBox) hostBox.classList.toggle('hidden', !this.isHost);
    const rc = $('mp-room-code'); if (rc) rc.textContent = this.roomCode || '----';
    const hp = $('mp-host-players');
    if (hp) hp.innerHTML = players.map((p) => `<span class="stat-chip">${escapeHtml(p.name || 'Player')}${p.id === this.roomHostId ? ' · host' : p.ready ? ' · ready' : ''}</span>`).join('');
    const startBtn = $('btn-mp-lobby-start'); if (startBtn) startBtn.classList.toggle('hidden', !this.isHost);
    const readyBtn = $('btn-mp-lobby-ready'); if (readyBtn) {
      readyBtn.classList.toggle('hidden', this.isHost);
      const b = readyBtn.querySelector('b'); if (b) b.textContent = this.ready ? 'NOT READY' : 'READY';
      readyBtn.classList.toggle('btn-primary', this.ready);
    }
    const hostStart = $('btn-mp-start'); if (hostStart) hostStart.disabled = players.length < 1;
  }

  // ------------------------------ session ----------------------------------
  _startSession() {
    this._setLobbyVisible(false);
    this.session = { peers: this.peers, startedAt: performance.now() };
    this.stateT = 0;
    // initialise peers for everyone except us
    for (const p of this.lobby) {
      if (p.id === this.selfId) continue;
      this._ensurePeer(p.id, { name: p.name, color: p.color });
    }
    const box = $('mp-host-box'); if (box) box.classList.add('hidden');
    if (this.onSessionStart) this.onSessionStart(this.lobby.slice());
  }

  _teardownSession() {
    if (!this.session) return;
    this.session = null;
    this.peers.clear();
    this._clearPeerVisuals();
    this.game.vehicles?.clearRemotes();
  }

  _clearPeerVisuals() {
    if (this._visuals) {
      for (const v of this._visuals.values()) {
        if (v.rig) this.game.scene.remove(v.rig.root);
        if (v.tag) {
          this.game.scene.remove(v.tag);
          v.tag.material.map?.dispose();
          v.tag.material.dispose();
        }
      }
      this._visuals.clear();
    }
  }

  _ensurePeer(id, info = {}) {
    let peer = this.peers.get(id);
    if (peer) return peer;
    const idx = this.peers.size + 1;
    peer = {
      id, name: sanitizeName(info.name || this._nameLookup.get(id) || 'Player'), color: info.color || COLORS[idx % COLORS.length],
      x: 0, y: 0, z: 0, heading: 0, tx: 0, ty: 0, tz: 0, th: 0, has: false, inVehicle: false,
      weapon: 'fists', speed: 0, moving: '', lastSeen: performance.now(), vType: 'sedan',
    };
    peer.colorNum = hexToNum(peer.color);
    this.peers.set(id, peer);
    if (!this.session) return peer;
    if (!this._visuals) this._visuals = new Map();
    if (!this._visuals.has(id)) {
      const rig = createCharacterRig(remoteOutfit(idx));
      const tag = makeNameTag(peer.name, peer.color);
      rig.root.visible = false;
      this.game.scene.add(rig.root);
      this.game.scene.add(tag);
      this._visuals.set(id, { rig, tag });
    }
    return peer;
  }

  _removePeer(id) {
    const peer = this.peers.get(id);
    if (!peer) return;
    this.peers.delete(id);
    this.lobby = this.lobby.filter((p) => p.id !== id);
    this._nameLookup.delete(id);
    const vis = this._visuals?.get(id);
    if (vis) {
      this.game.scene.remove(vis.rig.root);
      this.game.scene.remove(vis.tag);
      vis.tag.material.map?.dispose();
      vis.tag.material.dispose();
      this._visuals.delete(id);
    }
    this.game.vehicles?.removeRemote('mp_' + id);
    this._renderLobby();
  }

  _onRelay(from, data) {
    if (!data || typeof data !== 'object') return;
    const peer = this._ensurePeer(from, { name: data.name, color: this._nameLookup.get(from) });
    peer.lastSeen = performance.now();
    if (data.k === 'state') {
      if (!peer.has) {
        peer.x = peer.tx = data.x; peer.y = peer.ty = data.y ?? 1; peer.z = peer.tz = data.z; peer.heading = peer.th = data.h || 0;
        peer.has = true;
      }
      peer.tx = data.x; peer.ty = data.y ?? 1; peer.tz = data.z; peer.th = data.h || 0;
      peer.inVehicle = !!data.inV;
      peer.weapon = data.wp || 'fists';
      peer.vType = data.vType || 'sedan';
      peer.vColor = data.vColor ?? 0x2a6b9c;
      peer.vName = data.vName || '';
      peer.vSpeed = data.vSpeed || 0;
      peer.vSteer = data.vSteer || 0;
      if (peer.inVehicle) {
        this.game.vehicles.setRemoteVehicle('mp_' + from, {
          type: peer.vType, color: peer.vColor, name: peer.vName, x: data.x, z: data.z,
          heading: data.vHeading ?? data.h ?? 0, speed: data.vSpeed || 0, steer: data.vSteer || 0,
        });
      } else if (this.game.vehicles.getRemote('mp_' + from)) {
        this.game.vehicles.removeRemote('mp_' + from);
      }
    }
  }

  // Called every frame from the main loop after gameplay has updated.
  update(dt, time) {
    if (!this.session) return;
    const g = this.game, p = g.player;
    // ----- send our snapshot at a fixed rate
    this.stateT -= dt;
    if (this.stateT <= 0) {
      this.stateT = 1 / STATE_HZ;
      const v = p.inVehicle;
      this.stateSeq++;
      this._send({
        t: 'relay',
        data: {
          k: 'state', seq: this.stateSeq, name: this.name,
          x: +p.x.toFixed(2), y: +p.y.toFixed(2), z: +p.z.toFixed(2), h: +p.heading.toFixed(3),
          inV: !!v, vType: v ? v.type : '', vColor: v ? v.color : 0, vName: v ? (v.name || '') : '',
          vHeading: v ? +v.heading.toFixed(3) : 0, vSpeed: v ? +v.speed.toFixed(2) : 0, vSteer: v ? +v.steer.toFixed(2) : 0,
          wp: p.currentWeapon || 'fists',
        },
      });
    }
    // ----- smooth & animate peers
    if (!this._visuals) this._visuals = new Map();
    const k = 1 - Math.exp(-11 * dt);
    for (const peer of this.peers.values()) {
      const vis = this._visuals.get(peer.id);
      if (!vis) continue;
      const px = peer.x, pz = peer.z;
      peer.x += (peer.tx - peer.x) * k;
      peer.y += ((peer.ty ?? 1) - peer.y) * k;
      peer.z += (peer.tz - peer.z) * k;
      peer.heading = dampAngle(peer.heading, peer.th, 12, dt);
      const moved = Math.hypot(peer.x - px, peer.z - pz) / Math.max(dt, 0.0001);
      peer.speed += (moved - peer.speed) * (1 - Math.exp(-10 * dt));
      const { rig, tag } = vis;
      if (peer.inVehicle) {
        rig.root.visible = false;
        tag.visible = false;
        continue;
      }
      rig.root.visible = true;
      if (rig.weaponType !== peer.weapon) attachWeapon(rig, peer.weapon);
      const mode = peer.speed > 5.0 ? 'run' : peer.speed > 0.35 ? 'walk' : 'idle';
      animateCharacter(rig, { mode, speed: peer.speed, weaponType: peer.weapon }, dt, time);
      const gy = groundAt(peer.x, peer.z);
      rig.root.position.set(peer.x, Math.min(peer.y, gy + 0.3), peer.z);
      rig.root.rotation.y = peer.heading;
      tag.visible = true;
      tag.position.set(peer.x, rig.root.position.y + 2.25, peer.z);
    }
  }

  get playerCount() { return this.lobby.length || (this.session ? this.peers.size + 1 : 0); }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
