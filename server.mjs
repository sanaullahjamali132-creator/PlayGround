#!/usr/bin/env node
// Brickhaven LAN server: serves the built game (dist/) and hosts the WebSocket
// room relay used for local WiFi / hotspot multiplayer. No internet required.
//
//   npm run build && npm run lan          -> http://<this-device-ip>:3100
//   PORT=8080 npm run lan                 -> custom port
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { networkInterfaces } from 'node:os';
import { randomBytes } from 'node:crypto';
import { WebSocketServer } from 'ws';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 3100);
const HOST = process.env.HOST || '0.0.0.0';
const MAX_PLAYERS = 6;
const COLORS = ['#ff8a3d', '#1fb5a8', '#ffd257', '#6fb0f0', '#e05fa8', '#8ad66b'];
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.wasm': 'application/wasm', '.map': 'application/json',
  '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8',
};

// Ensure the game is built before serving it.
if (!existsSync(join(DIST, 'index.html'))) {
  console.log('[brickhaven] dist/ not found — building the game first…');
  try {
    const { build } = await import('vite');
    await build({ root: ROOT, base: './', logLevel: 'warn' });
  } catch (err) {
    console.error('[brickhaven] Could not build dist/. Run "npm install && npm run build" first.');
    console.error(err?.message || err);
    process.exit(1);
  }
}

function lanIps() {
  const out = [];
  try {
    for (const list of Object.values(networkInterfaces())) {
      for (const ni of list || []) {
        if (ni.family === 'IPv4' && !ni.internal) out.push(ni.address);
      }
    }
  } catch { /* ignore */ }
  return out;
}

// ------------------------------ rooms --------------------------------------
const rooms = new Map(); // code -> { code, hostId, started, clients: Map<id, client>, createdAt }
const clients = new Map(); // ws -> client

function newId() { return randomBytes(5).toString('hex'); }
function newCode() {
  for (let tries = 0; tries < 200; tries++) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE_ALPHABET[Math.floor(Math.random() * CODE_ALPHABET.length)];
    if (!rooms.has(c)) return c;
  }
  return 'B' + randomBytes(2).toString('hex').toUpperCase().slice(0, 3);
}
function sanitizeName(raw, fallback = 'Player') {
  const s = String(raw ?? '').replace(/[^\w \-.]/g, '').trim().slice(0, 14);
  return s || fallback;
}
function log(...args) { console.log('[brickhaven]', ...args); }

function send(client, obj) {
  const ws = client?.ws || client;
  if (ws && ws.readyState === 1) {
    try { ws.send(JSON.stringify(obj)); } catch { /* ignore */ }
  }
}

function playerList(room) {
  return [...room.clients.values()].map((c) => ({
    id: c.id, name: c.name, color: c.color, ready: c.ready, host: c.id === room.hostId,
  }));
}
function lobbyMessage(room) {
  return { t: 'lobby', code: room.code, hostId: room.hostId, started: room.started, players: playerList(room) };
}
function broadcast(room, obj, exceptId = null) {
  for (const c of room.clients.values()) {
    if (exceptId && c.id === exceptId) continue;
    send(c, obj);
  }
}
function broadcastLobby(room) { broadcast(room, lobbyMessage(room)); }

function pickColor(room) {
  const used = new Set([...room.clients.values()].map((c) => c.color));
  return COLORS.find((c) => !used.has(c)) || COLORS[room.clients.size % COLORS.length];
}

function leaveRoom(client, reason = 'left') {
  const room = client.room;
  client.room = null;
  client.ready = false;
  if (!room || !rooms.has(room.code)) return;
  room.clients.delete(client.id);
  if (client.id === room.hostId) {
    // Host left: close the room for everyone.
    log(`room ${room.code} closed (host left)`);
    for (const other of room.clients.values()) {
      other.room = null; other.ready = false;
      send(other, { t: 'closed', reason: 'The host closed the room' });
    }
    rooms.delete(room.code);
    return;
  }
  if (room.clients.size === 0) { rooms.delete(room.code); return; }
  broadcast(room, { t: 'peer-left', id: client.id });
  broadcastLobby(room);
}

function handleMessage(client, msg) {
  if (!msg || typeof msg !== 'object') return;
  switch (msg.t) {
    case 'ping': send(client, { t: 'pong', time: Date.now() }); break;
    case 'host': {
      if (client.room) leaveRoom(client);
      const name = sanitizeName(msg.name);
      client.name = name;
      client.ready = false;
      const code = newCode();
      const room = { code, hostId: client.id, started: false, clients: new Map(), createdAt: Date.now() };
      room.clients.set(client.id, client);
      client.room = room;
      client.color = COLORS[0];
      rooms.set(code, room);
      send(client, { t: 'hosted', id: client.id, code, hostId: room.hostId, started: false, players: playerList(room) });
      log(`room ${code} opened by ${name}`);
      break;
    }
    case 'join': {
      const code = String(msg.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      const room = rooms.get(code);
      if (!room) { send(client, { t: 'error', message: `Room ${code || '????'} was not found. Check the code and try again.` }); break; }
      if (room.started) { send(client, { t: 'error', message: 'That game is already in progress.' }); break; }
      if (room.clients.size >= MAX_PLAYERS) { send(client, { t: 'error', message: 'That room is full (6 players max).' }); break; }
      if (client.room) leaveRoom(client);
      client.name = sanitizeName(msg.name);
      client.ready = false;
      client.room = room;
      client.color = pickColor(room);
      room.clients.set(client.id, client);
      send(client, { t: 'joined', id: client.id, code: room.code, hostId: room.hostId, started: room.started, players: playerList(room) });
      broadcastLobby(room);
      log(`${client.name} joined room ${room.code} (${room.clients.size} players)`);
      break;
    }
    case 'ready': {
      if (!client.room) break;
      client.ready = !!msg.ready;
      broadcastLobby(client.room);
      break;
    }
    case 'start': {
      const room = client.room;
      if (!room) break;
      if (client.id !== room.hostId) { send(client, { t: 'error', message: 'Only the host can start the session.' }); break; }
      if (room.started) break;
      room.started = true;
      broadcast(room, { t: 'started', code: room.code, hostId: room.hostId, players: playerList(room), startedAt: Date.now() });
      log(`room ${room.code} started with ${room.clients.size} players`);
      break;
    }
    case 'relay': {
      const room = client.room;
      if (!room || msg.data === undefined) break;
      // Keep relay traffic tiny: state snapshots only.
      let payload;
      try { payload = JSON.stringify({ t: 'relay', from: client.id, data: msg.data }); } catch { break; }
      if (payload.length > 6000) break;
      for (const other of room.clients.values()) {
        if (other.id === client.id) continue;
        if (other.ws.readyState === 1) { try { other.ws.send(payload); } catch { /* ignore */ } }
      }
      break;
    }
    case 'leave': {
      leaveRoom(client);
      break;
    }
    default: break;
  }
}

// ------------------------------ HTTP ----------------------------------------
function json(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

const server = createServer((req, res) => {
  let url;
  try { url = new URL(req.url, 'http://localhost'); } catch { res.writeHead(400); res.end('Bad request'); return; }
  const pathname = decodeURIComponent(url.pathname);

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '600',
    });
    res.end(); return;
  }

  if (pathname === '/api/info') {
    json(res, 200, {
      app: 'brickhaven', name: 'Brickhaven LAN Relay', version: '1.0.0', port: PORT,
      ips: lanIps(),
      rooms: [...rooms.values()].map((r) => ({
        code: r.code, players: r.clients.size, host: r.clients.get(r.hostId)?.name || 'Host', started: r.started,
      })),
      time: Date.now(),
    });
    return;
  }
  if (pathname === '/api/ping') { json(res, 200, { ok: true, app: 'brickhaven', time: Date.now() }); return; }
  if (pathname.startsWith('/api/')) { json(res, 404, { error: 'not_found' }); return; }

  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); res.end('Method not allowed'); return; }

  let rel = pathname === '/' ? '/index.html' : pathname;
  let file = resolve(DIST, '.' + rel);
  if (file !== DIST && !file.startsWith(DIST + sep)) { res.writeHead(403); res.end('Forbidden'); return; }
  try {
    let st = existsSync(file) ? statSync(file) : null;
    if (!st || st.isDirectory()) {
      if (!extname(rel)) { file = join(DIST, 'index.html'); st = statSync(file); }
      else { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Not found'); return; }
    }
    const ext = extname(file).toLowerCase();
    const cache = ext === '.html' ? 'no-cache' : 'public, max-age=3600';
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': st.size,
      'Cache-Control': cache,
    });
    if (req.method === 'HEAD') { res.end(); return; }
    res.end(readFileSync(file));
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found');
  }
});

// ------------------------------ WebSocket -----------------------------------
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 32 * 1024 });
wss.on('connection', (ws, req) => {
  const client = { id: newId(), name: 'Player', color: COLORS[0], room: null, ready: false, ws, alive: true };
  clients.set(ws, client);
  ws.on('pong', () => { client.alive = true; });
  ws.on('message', (raw) => {
    client.alive = true;
    if (raw.length > 8000) return;
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return; }
    try { handleMessage(client, msg); } catch (err) { log('message error:', err?.message || err); }
  });
  ws.on('close', () => {
    leaveRoom(client);
    clients.delete(ws);
  });
  ws.on('error', () => { try { ws.terminate(); } catch { /* ignore */ } });
});

const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    const client = clients.get(ws);
    if (!client) continue;
    if (!client.alive) { try { ws.terminate(); } catch { /* ignore */ } continue; }
    client.alive = false;
    try { ws.ping(); } catch { /* ignore */ }
  }
}, 20000);
heartbeat.unref?.();

server.listen(PORT, HOST, () => {
  const ips = lanIps();
  log(`Brickhaven LAN server listening on port ${PORT}`);
  log(`  Local:   http://localhost:${PORT}`);
  for (const ip of ips) log(`  Network: http://${ip}:${PORT}`);
  if (!ips.length) log('  (No LAN IPv4 address detected — connect to WiFi/hotspot to play with others.)');
});

function shutdown() {
  log('Shutting down…');
  clearInterval(heartbeat);
  for (const room of rooms.values()) {
    for (const c of room.clients.values()) send(c, { t: 'closed', reason: 'The relay is shutting down' });
  }
  try { wss.close(); } catch { /* ignore */ }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 800).unref();
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
