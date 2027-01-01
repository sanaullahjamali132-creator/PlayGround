// Brickhaven — game bootstrap and main loop. Connects the renderer, the
// procedural world, the player controller and every gameplay system.
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-800.css';
import './styles.css';

import * as THREE from 'three';
import { clamp, fmtMoney } from './game/utils.js';
import {
  SPAWN_STORY, SPAWN_FREE, SPAWN_MP, groundAt, isLand, WORLD_BOUNDS,
} from './game/constants.js';
import { loadSettings, saveSettings, loadSave, writeSave } from './game/save.js';
import { createTextures } from './game/textures.js';
import { initCharacterResources, attachWeapon } from './game/characters.js';
import { initVehicleResources } from './game/vehicles.js';
import { createWorld } from './game/world/index.js';
import { AudioSys } from './game/audio.js';
import { UI } from './game/ui.js';
import { Controls } from './game/controls.js';
import { CameraRig } from './game/camera.js';
import { Effects } from './game/effects.js';
import { PickupManager } from './game/pickups.js';
import { VehicleManager } from './game/traffic.js';
import { ActorManager } from './game/actors.js';
import { MissionSystem, STORY_MISSIONS } from './game/missions.js';
import { MPManager } from './game/mp.js';
import { Player, WEAPONS } from './game/player.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));

class Game {
  constructor() {
    this.state = 'loading';
    this.mode = 'free';
    this.time = 0;
    this.clockMin = 16 * 60 + 40;
    this.wanted = 0;
    this.wantedDecayT = 0;
    this.copSpawnT = 0;
    this.copCarSpawnT = 0;
    this.downState = null;
    this.downT = 0;
    this.mpAllowWorld = false;
    this.touchOn = false;
    this.panel = 'main';
    this.settingsReturn = 'main';
    this.mapReturn = 'pause';
    this._shop = null;
    this._nearSafehouse = false;
    this._lastTime = 0;
    this._flashTimer = 0;
    this._interactT = 0;
    this.settings = loadSettings();
    this.player = null;
  }

  // ====================================================================== boot
  async init() {
    const ui = new UI(this);
    this.ui = ui;
    ui.setLoading(6, 'Waking the renderer…');

    const canvas = $('game-canvas');
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: this.settings.quality !== 'low', powerPreference: 'high-performance' });
    } catch (err) {
      this._fatal('WebGL could not start on this device.', err);
      return;
    }
    this.renderer = renderer;
    renderer.setClearColor(0x8fb9d8, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x8fb9d8);
    this.scene.fog = new THREE.Fog(0xa9c8da, 170, 640);
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 1100);
    this.cam = new CameraRig(this.camera);
    this.audio = new AudioSys(this.settings);
    this.controls = new Controls(canvas);
    this.effects = null;

    this._addLights();
    await nextFrame();

    ui.setLoading(18, 'Painting textures…');
    this.tex = createTextures(renderer);
    initCharacterResources(this.tex);
    initVehicleResources(this.tex);
    await nextFrame();

    ui.setLoading(36, 'Building Brickhaven and Briar County…');
    await nextFrame();
    this.world = createWorld(this.scene, this.tex, renderer);

    ui.setLoading(68, 'Starting traffic and pedestrians…');
    await nextFrame();
    this.effects = new Effects(this.scene, this.tex);
    this.pickups = new PickupManager(this, this.tex);
    this.vehicles = new VehicleManager(this);
    this.vehicles.spawnParked(this.world.parked);
    this.actors = new ActorManager(this);
    this.missions = new MissionSystem(this);
    this.mp = new MPManager(this);
    await nextFrame();

    ui.setLoading(84, 'Waking up Marco Vega…');
    await nextFrame();
    this.player = new Player(this);
    this.player.rig.root.visible = false;

    this._bindUI();
    this._applyQuality();
    this._applyTouchMode();
    this._initSettingsUI();
    this._bindAudioUnlock();
    this._bindResize();
    this.refreshMenu();

    // Frame the main menu camera on a nice skyline view.
    this.cam.orbit = 0;
    this.camera.position.set(70, 62, 285);
    this.camera.lookAt(55, 24, -8);

    ui.setLoading(100, 'Ready.');
    await nextFrame();

    this.state = 'menu';
    this.ui.showHUD(false);
    this.ui.showTouchUI(false);
    this.ui.showMenuPanel('main');
    this.ui.hideLoading();

    this._lastTime = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _fatal(msg, err) {
    console.error('[Brickhaven]', err || msg);
    const f = $('fatal');
    const t = $('fatal-text');
    if (t) t.textContent = msg || 'Your browser may not support WebGL.';
    if (f) f.classList.remove('hidden');
    const l = $('loading');
    if (l) l.classList.add('hidden');
  }

  _addLights() {
    const hemi = new THREE.HemisphereLight(0xfff3dd, 0x4a4f45, 1.15);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfff0d2, 1.85);
    sun.position.set(140, 210, 90);
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9cc8ff, 0.4);
    fill.position.set(-120, 80, -140);
    this.scene.add(fill);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.22));
  }

  _bindAudioUnlock() {
    const unlock = () => {
      this.audio.unlock();
      if (this.state === 'menu' && this.audio.ready) { this.audio.musicStart(); this.audio.musicSetIntensity(0); }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock);
  }

  _bindResize() {
    const onResize = () => {
      const w = window.innerWidth, h = Math.max(1, window.innerHeight);
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this._updateRotateHint();
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', () => setTimeout(onResize, 120));
    onResize();
  }

  // ================================================================== settings
  _applyQuality() {
    const q = this.settings.quality;
    const cap = q === 'low' ? 1 : q === 'high' ? 2 : 1.5;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    if (this.renderer) this.renderer.setPixelRatio(dpr);
    this.actors?.setQuality(q);
    this.vehicles?.setQuality(q);
    if (this.scene?.fog) { this.scene.fog.far = q === 'low' ? 460 : q === 'high' ? 760 : 640; }
  }

  _applyTouchMode() {
    const coarse = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || (navigator.maxTouchPoints || 0) > 0;
    const on = this.settings.touch === 'on' || (this.settings.touch === 'auto' && coarse);
    this.touchOn = on;
    document.body.classList.toggle('touch-on', on);
    this._updateTouchVisibility();
    this._updateRotateHint();
  }

  _updateTouchVisibility() {
    const show = this.touchOn && (this.state === 'playing' || this.state === 'down');
    this.ui?.showTouchUI(show);
  }

  _updateRotateHint() {
    const el = $('rotate-hint');
    if (!el) return;
    const portrait = window.innerHeight > window.innerWidth && window.innerWidth <= 700;
    const show = this.touchOn && portrait && (this.state === 'playing' || this.state === 'paused');
    document.body.classList.toggle('force-rotate', show);
    el.classList.toggle('hidden', !show);
  }

  _initSettingsUI() {
    const s = this.settings;
    const bindRange = (id, outId, get, set, fmt) => {
      const el = $(id), out = $(outId);
      if (!el) return;
      el.value = String(get());
      if (out) out.textContent = fmt(get());
      el.addEventListener('input', () => {
        set(Number(el.value));
        if (out) out.textContent = fmt(get());
        this._settingsChanged();
      });
    };
    bindRange('set-master', 'out-master', () => Math.round(s.master * 100), (v) => { s.master = v / 100; }, (v) => v + '%');
    bindRange('set-music', 'out-music', () => Math.round(s.music * 100), (v) => { s.music = v / 100; }, (v) => v + '%');
    bindRange('set-sfx', 'out-sfx', () => Math.round(s.sfx * 100), (v) => { s.sfx = v / 100; }, (v) => v + '%');
    bindRange('set-sens', 'out-sens', () => Math.round(clamp(s.sens * 100, 30, 220)), (v) => { s.sens = v / 100; }, (v) => v + '%');

    const seg = (containerId, key, onChange) => {
      const box = $(containerId);
      if (!box) return;
      const sync = () => box.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === s[key]));
      sync();
      box.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
        s[key] = b.dataset.v;
        sync();
        this.audio.ui();
        onChange?.();
        this._settingsChanged();
      }));
    };
    seg('set-quality', 'quality', () => this._applyQuality());
    seg('set-touch', 'touch', () => this._applyTouchMode());

    const inv = $('set-invert');
    if (inv) { inv.checked = !!s.invertY; inv.addEventListener('change', () => { s.invertY = inv.checked; this._settingsChanged(); }); }
    const fps = $('set-fps');
    if (fps) { fps.checked = !!s.showFps; fps.addEventListener('change', () => { s.showFps = fps.checked; this._settingsChanged(); }); }
  }

  _settingsChanged() {
    saveSettings(this.settings);
    this.audio.applySettings(this.settings);
  }

  persistSettings() { this._settingsChanged(); }

  // ======================================================================= UI
  _bindUI() {
    const click = (id, fn) => { const el = $(id); if (el) el.addEventListener('click', (e) => { e.preventDefault(); fn(e); }); };

    click('btn-story', () => { this.audio.ui(); this.startGame('story'); });
    click('btn-continue', () => { this.audio.ui(); this.loadAndStart(); });
    click('btn-free', () => { this.audio.ui(); this.startGame('free'); });
    click('btn-multi', () => { this.audio.ui(); this.showPanel('mp'); });
    click('btn-settings', () => { this.audio.ui(); this.settingsReturn = 'main'; this.showPanel('settings'); });
    click('btn-help', () => { this.audio.ui(); this.showPanel('help'); });

    document.querySelectorAll('[data-back]').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      this.audio.uiBack();
      const target = el.dataset.back;
      if (this.state === 'paused' && this.settingsReturn === 'pause' && this.panel === 'settings') this.settingsReturn = 'pause';
      if (this.panel === 'settings' && this.settingsReturn === 'pause') this.showPanel('pause');
      else this.showPanel(target || 'main');
    }));

    click('btn-pause', () => this.pauseGame());
    click('btn-map', () => this.openMap('game'));
    click('btn-resume', () => { this.audio.ui(); this.resumeGame(); });
    click('btn-pause-map', () => { this.audio.ui(); this.openMap('pause'); });
    click('btn-save', () => this.saveGame(false));
    click('btn-load', () => { this.audio.ui(); this.loadAndStart(); });
    click('btn-pause-settings', () => { this.audio.ui(); this.settingsReturn = 'pause'; this.showPanel('settings'); });
    click('btn-quit', () => { this.audio.uiBack(); this.quitToMenu(); });
    click('map-close', () => { this.audio.uiBack(); this.closeMap(); });

    // LAN multiplayer hooks
    this.mp.onSessionStart = (players) => this._onMpSessionStart(players);
    this.mp.onSessionEnd = (reason) => this._onMpSessionEnd(reason);
  }

  showPanel(name) {
    this.panel = name;
    this.ui.showMenuPanel(name);
    if (name === 'mp' && this.mp) this.mp.panelOpened();
  }

  refreshMenu() {
    const save = loadSave();
    const btn = $('btn-continue');
    const sub = $('continue-sub');
    const note = $('menu-save-note');
    if (btn) btn.disabled = !save;
    if (sub) {
      if (!save) sub.textContent = 'No saved game yet';
      else if (save.mode === 'story') {
        const idx = clamp(save.storyIndex || 0, 0, STORY_MISSIONS.length - 1);
        sub.textContent = `Story ${idx + 1}/${STORY_MISSIONS.length} · ${fmtMoney(save.money || 0)}`;
      } else sub.textContent = `Free Roam · ${fmtMoney(save.money || 0)}`;
    }
    if (note) {
      if (!save || !save.savedAt) note.textContent = '';
      else {
        const d = new Date(save.savedAt);
        note.textContent = 'Last save: ' + d.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      }
    }
  }

  // ===================================================================== game
  weaponDef() { return WEAPONS[this.player?.currentWeapon] || WEAPONS.fists; }

  scare(x, z, radius) { this.actors?.scare(x, z, radius); }

  _cleanupWorld() {
    const p = this.player;
    if (p?.inVehicle) p.exitVehicle(true);
    this.audio.engineSet(false);
    this.audio.sirenSet(false);
    if (this.effects) this.effects.setMarker(null);
    if (this.actors) {
      this.actors.clearMissionActors();
      this.actors.clearFaction('thug');
      this.actors.clearFaction('cop');
    }
    this.vehicles?.clearTransient();
    this.pickups?.clearDrops();
    this.pickups?.resetStatic();
    this.setWanted(0, true);
    if (this.missions) { this.missions.abort(true); this.missions.pending = null; this.missions.cooldown = 0; }
    document.body.classList.remove('mode-vehicle');
  }

  startGame(mode = 'story', opts = {}) {
    const save = opts.save || null;
    this.audio.unlock();
    if (!opts.keepMp) {
      // A normal (single-player) game start from the menu: leave any LAN room.
      if (this.mp?.session || this.mp?.ws) this.mp.leave(true);
    }
    this._cleanupWorld();
    this.ui.hideMenu();
    this.ui.hideBigtext();
    this.ui.setTimer(null);
    this.ui.prompt('');
    const toasts = $('toasts');
    if (toasts) toasts.innerHTML = '';

    const p = this.player;
    this.mode = mode;
    this.mpAllowWorld = mode === 'multiplayer';
    this.downState = null;
    this.downT = 0;
    this.clockMin = 16 * 60 + 40;
    this.wanted = 0; this.wantedDecayT = 0;

    const spawn = mode === 'story' ? SPAWN_STORY : mode === 'multiplayer' ? SPAWN_MP : SPAWN_FREE;
    p.reset(spawn);

    if (save) this._applySave(save);

    this.missions.reset(save ? clamp(save.storyIndex || 0, 0, STORY_MISSIONS.length) : 0, mode === 'story');

    if (mode === 'story') {
      if (save) {
        const title = this.missions.contact?.def?.title || STORY_MISSIONS[Math.min(this.missions.storyIndex, STORY_MISSIONS.length - 1)].title;
        this.ui.banner('CONTINUE STORY', title, `Mission ${Math.min(this.missions.storyIndex + 1, STORY_MISSIONS.length)} of ${STORY_MISSIONS.length}`, 'gold', 2800);
      } else {
        this.ui.banner('THE VEGA LEDGER', 'BRICKHAVEN', 'Follow the yellow marker to meet Rosa at the Rusty Anchor Diner', 'gold', 4200);
      }
    } else if (mode === 'free') {
      this.ui.toast(save ? 'Save loaded — Free Roam' : 'Free Roam — explore Brickhaven at your own pace', 'gold', 3200);
    }

    this.state = 'playing';
    this.ui.showHUD(true);
    this._updateTouchVisibility();
    this._updateRotateHint();
    this.ui.setMP(mode === 'multiplayer' && this.mp.session ? `LAN CO-OP · ${this.mp.peers.size + 1} players` : '');
    this.audio.musicSetIntensity(1);
    this.cam.pitch = 0.26;
    this.cam.zoom = 6.2;
    this.cam.curDist = 6.2;
    this.cam.manualT = 0;
    this.cam.resetBehind(p.heading);
    this.cam.snap(p.x, p.y, p.z);
    this.controls.endFrame();
  }

  _applySave(save) {
    const p = this.player;
    const x = clamp(Number(save.x) || 0, WORLD_BOUNDS.minX + 7, WORLD_BOUNDS.maxX - 7);
    const z = clamp(Number(save.z) || 0, WORLD_BOUNDS.minZ + 7, WORLD_BOUNDS.maxZ - 7);
    const res = this.world.colliders.resolveCircle(x, z, 0.42, []);
    p.x = res.x; p.z = res.z;
    p.y = isLand(p.x, p.z) ? groundAt(p.x, p.z) : -1.04;
    p.onGround = isLand(p.x, p.z);
    p.heading = Number.isFinite(save.heading) ? save.heading : Math.PI;
    p.hp = clamp(Number(save.hp) || p.maxHp, 1, p.maxHp);
    p.armor = clamp(Number(save.armor) || 0, 0, p.maxArmor);
    p.money = Math.max(0, Number(save.money) || 0);
    p.state = 'alive';
    p.swimming = !isLand(p.x, p.z);
    if (save.weapons && typeof save.weapons === 'object') {
      for (const id of ['fists', 'bat', 'pistol', 'smg']) {
        const src = save.weapons[id];
        if (!src || !p.weapons[id]) continue;
        if (id === 'fists' || id === 'bat') { p.weapons[id].owned = true; continue; }
        p.weapons[id].owned = !!src.owned;
        p.weapons[id].mag = clamp(Number(src.mag) || 0, 0, WEAPONS[id].magSize);
        p.weapons[id].reserve = Math.max(0, Number(src.reserve) || 0);
      }
    }
    const cw = WEAPONS[save.currentWeapon] && p.weapons[save.currentWeapon]?.owned ? save.currentWeapon : 'fists';
    p.currentWeapon = cw;
    attachWeapon(p.rig, cw);
    this.clockMin = Number.isFinite(save.clockMin) ? save.clockMin : this.clockMin;
    this.wanted = clamp(Math.round(Number(save.wanted) || 0), 0, 5);
    this.wantedDecayT = this.wanted > 0 ? 22 : 0;
    p.syncRig();
  }

  saveGame(silent = false) {
    if (this.state !== 'playing' && this.state !== 'paused') return false;
    if (this.mode === 'multiplayer') {
      if (!silent) this.ui.toast('Saving is disabled during LAN co-op', 'bad');
      return false;
    }
    const p = this.player;
    const data = {
      mode: this.mode === 'story' ? 'story' : 'free',
      x: +p.x.toFixed(2), z: +p.z.toFixed(2), heading: +p.heading.toFixed(3),
      hp: Math.round(p.hp), armor: Math.round(p.armor), money: Math.floor(p.money),
      weapons: {
        fists: { owned: true },
        bat: { owned: true },
        pistol: { owned: !!p.weapons.pistol.owned, mag: p.weapons.pistol.mag, reserve: p.weapons.pistol.reserve },
        smg: { owned: !!p.weapons.smg.owned, mag: p.weapons.smg.mag, reserve: p.weapons.smg.reserve },
      },
      currentWeapon: p.currentWeapon,
      wanted: this.wanted,
      clockMin: this.clockMin,
      storyIndex: this.mode === 'story' && this.missions ? this.missions.storyIndex : 0,
    };
    const ok = writeSave(data);
    if (ok) {
      const sub = $('save-sub');
      if (sub) sub.textContent = 'Saved just now';
      this.refreshMenu();
      if (!silent) this.ui.toast('Game saved', 'good', 2000);
    } else if (!silent) {
      this.ui.toast('Could not save — device storage is unavailable', 'bad');
    }
    return ok;
  }

  loadAndStart() {
    if (this.mp?.session) { this.ui.toast('Leave LAN co-op before loading a save', 'bad'); return; }
    const save = loadSave();
    if (!save) { this.ui.toast('No saved game found', 'bad'); return; }
    this.audio.ui();
    this.startGame(save.mode === 'story' ? 'story' : 'free', { save });
  }

  pauseGame() {
    if (this.state !== 'playing') return;
    this.state = 'paused';
    this.settingsReturn = 'main';
    this.ui.prompt('');
    this.ui.setTimer(null);
    this._updateTouchVisibility();
    this._fillPauseStats();
    this.audio.musicSetIntensity(0);
    this.audio.engineSet(false);
    this.showPanel('pause');
    const sub = $('save-sub');
    if (sub) sub.textContent = this.mode === 'multiplayer' ? 'Unavailable in LAN co-op' : 'Progress is stored on this device';
    this._updateRotateHint();
  }

  _fillPauseStats() {
    const box = $('pause-stats');
    if (!box) return;
    const p = this.player;
    const modeName = this.mode === 'story' ? 'Story' : this.mode === 'multiplayer' ? 'LAN Co-op' : 'Free Roam';
    const wantedTxt = this.wanted > 0 ? '★'.repeat(this.wanted) : 'Clear';
    const m = this.missions;
    let missionTxt = '—';
    if (this.mode === 'story') {
      if (m.active) missionTxt = `${m.active.def.title} (${Math.min(m.storyIndex + 1, STORY_MISSIONS.length)}/${STORY_MISSIONS.length})`;
      else missionTxt = m.storyIndex >= STORY_MISSIONS.length ? 'Complete' : `${Math.min(m.storyIndex + 1, STORY_MISSIONS.length)}/${STORY_MISSIONS.length}`;
    }
    const chips = [
      ['MODE', modeName], ['CASH', fmtMoney(p.money)], ['HEALTH', Math.round(p.hp) + '%'],
      ['WANTED', wantedTxt], ['MISSION', missionTxt],
    ];
    box.innerHTML = chips.map(([k, v]) => `<span class="stat-chip">${k}<b>${String(v).replace(/</g, '&lt;')}</b></span>`).join('');
  }

  resumeGame() {
    if (this.state !== 'paused') return;
    this.state = 'playing';
    this.panel = 'main';
    this.controls.endFrame();
    this.ui.hideMenu();
    this.ui.showHUD(true);
    this._updateTouchVisibility();
    this._updateRotateHint();
    this.audio.musicSetIntensity(1);
    this.cam.resetBehind(this.player.heading);
    this.controls.endFrame();
  }

  openMap(returnTo = 'game') {
    if (this.state !== 'playing' && this.state !== 'paused') return;
    this.mapReturn = returnTo;
    if (this.state === 'playing') {
      this.state = 'paused';
      this.ui.prompt('');
      this.ui.setTimer(null);
      this._updateTouchVisibility();
      this.audio.musicSetIntensity(0);
      this.audio.engineSet(false);
    }
    this.showPanel('map');
    this.ui.drawFullMap();
    this._updateRotateHint();
  }

  closeMap() {
    if (this.panel !== 'map') return;
    if (this.mapReturn === 'pause') {
      this._fillPauseStats();
      this.showPanel('pause');
    } else {
      this.resumeGame();
    }
  }

  quitToMenu(skipMp = false) {
    if (!skipMp && this.mp) this.mp.leave(true);
    this._cleanupWorld();
    if (this.mp) this.mp._setLobbyVisible?.(false);
    this.state = 'menu';
    this.mode = 'free';
    this.mpAllowWorld = false;
    this.downState = null;
    this.wanted = 0;
    this.player.rig.root.visible = false;
    document.body.classList.remove('mode-vehicle');
    this.ui.hideBigtext();
    this.ui.setTimer(null);
    this.ui.prompt('');
    this.ui.setMP('');
    this.ui.showHUD(false);
    this.ui.showTouchUI(false);
    this.audio.musicSetIntensity(0);
    this.audio.engineSet(false);
    this.audio.sirenSet(false);
    this.cam.pitch = 0.26;
    this.cam.zoom = 6.2;
    this.cam.curDist = 6.2;
    this.showPanel('main');
    this.refreshMenu();
    this._updateRotateHint();
  }

  // ================================================================ multiplayer
  _onMpSessionStart(players) {
    const mine = (this.mp?.lobby || []).find((p) => p.id === this.mp.selfId)
      || (players || []).find((p) => p.id === this.mp?.selfId);
    if (mine) {
      this.mp.name = mine.name;
      this.mp.color = mine.color;
    }
    this.startGame('multiplayer', { keepMp: true });
    const n = this.mp?.peers?.size + 1 || players?.length || 1;
    this.ui.banner('LAN CO-OP', 'BRICKHAVEN', `${n} player${n === 1 ? '' : 's'} connected · Free roam together`, 'gold', 3400);
  }

  _onMpSessionEnd(reason) {
    if (this.state === 'playing' || this.state === 'paused' || this.state === 'down') {
      this.quitToMenu(true);
      if (reason && reason !== 'left') this.ui.toast(reason, 'bad', 3600);
      this.showPanel('mp');
    }
  }

  // ================================================================ wanted/heat
  addWanted(n, silent = false) {
    if (this.mode === 'multiplayer') return;
    if (this.state !== 'playing' && this.state !== 'down') return;
    const next = clamp((this.wanted || 0) + n, 0, 5);
    if (next > this.wanted) {
      this.wanted = next;
      this.wantedDecayT = 20 + next * 5;
      if (!silent) this.audio.star();
    }
  }

  setWanted(n, silent = false) {
    const next = clamp(Math.round(n) || 0, 0, 5);
    const prev = this.wanted;
    this.wanted = next;
    if (next <= 0) {
      this.wantedDecayT = 0;
      // Any police cruisers still chasing switch back to patrol.
      for (const v of this.vehicles?.list || []) {
        if (v.kind === 'police' && v.ai && v.ai.mode === 'chase' && v.driver === 'cop') {
          v.ai.mode = 'patrol'; v.ai.ix = 0; v.ai.iz = 0; v.ai.chaseT = 0; v.sirenOn = false;
        }
      }
    } else {
      if (this.wantedDecayT <= 0) this.wantedDecayT = 20 + next * 5;
      if (!silent && next > prev) this.audio.star();
    }
  }

  updateWanted(dt) {
    if (this.wanted <= 0 || this.mode === 'multiplayer') return;
    const p = this.player;
    // Is any cop close enough to keep the heat on?
    let copNear = false;
    for (const a of this.actors.list) {
      if (a.faction === 'cop' && !a.dead && !a.removed && Math.hypot(a.x - p.x, a.z - p.z) < 42) { copNear = true; break; }
    }
    if (!copNear) {
      for (const v of this.vehicles.list) {
        if (v.kind === 'police' && v.driver === 'cop' && !v.dead && Math.hypot(v.x - p.x, v.z - p.z) < 55) { copNear = true; break; }
      }
    }
    if (copNear) this.wantedDecayT = Math.max(this.wantedDecayT, 9 + this.wanted * 2);
    else this.wantedDecayT -= dt;

    if (this.wantedDecayT <= 0) {
      const next = this.wanted - 1;
      this.setWanted(next, true);
      if (next <= 0) this.ui.toast('You lost the cops', 'good', 2600);
      else { this.wantedDecayT = 12 + next * 3; this.ui.toast('Heat is cooling down…', '', 1800); }
    }

    // foot officers
    this.copSpawnT -= dt;
    if (this.copSpawnT <= 0) {
      this.copSpawnT = Math.max(1.6, 3.4 - this.wanted * 0.3);
      const alive = this.actors.count('cop');
      const wantCops = Math.min(7, 1 + this.wanted);
      if (alive < wantCops) this._spawnCopNearPlayer();
    }
    // patrol cruisers joining the chase
    this.copCarSpawnT -= dt;
    if (this.copCarSpawnT <= 0) {
      this.copCarSpawnT = 4.2;
      let cruisers = 0;
      for (const v of this.vehicles.list) if (v.kind === 'police' && !v.remote && v.ai) cruisers++;
      const wantCars = Math.min(4, Math.ceil(this.wanted * 0.8));
      if (cruisers < wantCars) this.vehicles.spawnCop(p.x, p.z, 62, 128);
    }
  }

  _spawnCopNearPlayer() {
    const p = this.player;
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = 24 + Math.random() * 22;
      const x = clamp(p.x + Math.cos(a) * d, WORLD_BOUNDS.minX + 10, WORLD_BOUNDS.maxX - 10);
      const z = clamp(p.z + Math.sin(a) * d, WORLD_BOUNDS.minZ + 10, WORLD_BOUNDS.maxZ - 10);
      if (!isLand(x, z)) continue;
      const res = this.world.colliders.resolveCircle(x, z, 0.5, []);
      if (res.hit && Math.hypot(res.x - x, res.z - z) > 1.2) continue;
      if (!isLand(res.x, res.z)) continue;
      let blocked = false;
      for (const v of this.vehicles.list) {
        if ((v.x - res.x) ** 2 + (v.z - res.z) ** 2 < 5) { blocked = true; break; }
      }
      if (blocked) continue;
      this.actors.spawnCop(res.x, res.z, { gun: true });
      return true;
    }
    return false;
  }

  // ==================================================================== damage
  hurtPlayer(amount, source = '') {
    if (this.state !== 'playing') return;
    const p = this.player;
    if (p.state === 'dead' || p.invulnT > 0) return;
    let dmg = Math.max(0, amount);
    if (p.inVehicle) {
      const v = p.inVehicle;
      if (v && !v.dead && typeof this.vehicles._damage === 'function') {
        this.vehicles._damage(v, dmg * 0.9);
      }
      dmg *= 0.45;
    }
    if (dmg <= 0) return;
    if (p.armor > 0) {
      const absorbed = Math.min(p.armor, dmg);
      p.armor -= absorbed; dmg -= absorbed;
      if (p.armor <= 0) { p.armor = 0; this.ui.toast('Armor broken', 'bad', 1400); }
    }
    p.hp -= dmg;
    p.hurtT = 0.32;
    p.invulnT = 0.18;
    this.audio.hurt();
    this.cam.addShake(clamp(dmg * 0.012, 0.06, 0.4));
    this._flashDamage();
    if (p.hp <= 0) { p.hp = 0; this.wasted(); }
  }

  _flashDamage() {
    const el = $('damage-flash');
    if (!el) return;
    el.classList.add('on');
    clearTimeout(this._flashTimer);
    this._flashTimer = setTimeout(() => el.classList.remove('on'), 90);
  }

  wasted() {
    if (this.state !== 'playing') return;
    const p = this.player;
    if (p.inVehicle) p.exitVehicle(true);
    p.state = 'dead';
    p.hp = 0; p.attacking = false; p.reloadT = 0;
    this.downState = 'wasted';
    this.downT = 3.3;
    this.state = 'down';
    this.audio.engineSet(false);
    this.audio.sirenSet(false);
    this.audio.musicSetIntensity(0);
    this.ui.prompt('');
    this.ui.setTimer(null);
    this._updateTouchVisibility();
    this._updateRotateHint();
    if (this.missions.active) this.missions.onPlayerDeath();
    this._clearPolice();
    let loss = 0;
    if (this.mode !== 'multiplayer') {
      loss = Math.min(Math.floor(p.money), Math.max(50, Math.floor(p.money * 0.1)));
      loss = Math.min(loss, Math.floor(p.money));
      p.money -= loss;
    }
    p.armor = 0;
    const sub = loss > 0 ? `Hospital bill ${fmtMoney(loss)} · Brickhaven General` : 'Brickhaven General will patch you up';
    this.ui.bigtext('wasted', 'WASTED', sub, 3.2);
  }

  busted() {
    if (this.state !== 'playing') return;
    const p = this.player;
    if (p.state === 'dead') return;
    if (p.inVehicle) p.exitVehicle(true);
    p.state = 'dead';
    p.attacking = false; p.reloadT = 0;
    this.downState = 'busted';
    this.downT = 3.1;
    this.state = 'down';
    const wantedBefore = Math.max(1, this.wanted);
    this.audio.engineSet(false);
    this.audio.sirenSet(false);
    this.audio.musicSetIntensity(0);
    this.ui.prompt('');
    this.ui.setTimer(null);
    this._updateTouchVisibility();
    this._updateRotateHint();
    if (this.missions.active) this.missions.onPlayerDeath();
    this._clearPolice();
    let fine = 0;
    if (this.mode !== 'multiplayer') {
      fine = Math.min(Math.floor(p.money), 100 + wantedBefore * 40);
      p.money -= fine;
    }
    // Confiscate firearms.
    for (const id of ['pistol', 'smg']) {
      const st = p.weapons[id];
      if (st) { st.owned = false; st.mag = 0; st.reserve = 0; }
    }
    if (WEAPONS[p.currentWeapon]?.kind === 'gun') {
      p.currentWeapon = 'fists';
      attachWeapon(p.rig, 'fists');
    }
    const sub = `${fine > 0 ? `Bail ${fmtMoney(fine)} · ` : ''}Firearms confiscated`;
    this.ui.bigtext('busted', 'BUSTED', sub, 3.0);
  }

  _clearPolice() {
    this.setWanted(0, true);
    this.actors.clearFaction('cop');
    this.actors.clearFaction('thug');
  }

  _finishDown() {
    const p = this.player;
    const state = this.downState;
    let r;
    if (state === 'busted') {
      const pol = this.world.points.police || { x: 42, z: 100 };
      r = { x: pol.x + 6, z: pol.z + 6, heading: Math.PI };
    } else {
      r = this.world.points.respawn || { x: -120, z: 0, heading: Math.PI };
    }
    let x = clamp(r.x, WORLD_BOUNDS.minX + 8, WORLD_BOUNDS.maxX - 8);
    let z = clamp(r.z, WORLD_BOUNDS.minZ + 8, WORLD_BOUNDS.maxZ - 8);
    if (!isLand(x, z)) { x = -120; z = 20; }
    const res = this.world.colliders.resolveCircle(x, z, 0.45, []);
    x = res.x; z = res.z;
    p.x = x; p.z = z; p.y = isLand(x, z) ? groundAt(x, z) : -1.04;
    p.heading = r.heading ?? Math.PI;
    p.hp = p.maxHp; p.armor = 0;
    p.state = 'alive'; p.swimming = !isLand(x, z);
    p.vy = 0; p.onGround = isLand(x, z); p.knockX = 0; p.knockZ = 0; p.speed = 0;
    p.attacking = false; p.reloadT = 0; p.invulnT = 2.6; p.hurtT = 0;
    p._setWaterTint(p.swimming);
    p.rig.root.visible = true;
    p.rig.root.rotation.set(0, p.heading, 0);
    p.syncRig();
    this.downState = null;
    this.state = 'playing';
    this.ui.hideBigtext();
    this.ui.showHUD(true);
    this._updateTouchVisibility();
    this._updateRotateHint();
    this.audio.musicSetIntensity(1);
    this.cam.pitch = 0.26;
    this.cam.resetBehind(p.heading);
    this.cam.snap(p.x, p.y, p.z);
    this.ui.toast(state === 'busted' ? 'Released from Brickhaven PD' : 'Discharged from Brickhaven General', '', 2400);
  }

  onPlayerVehicleWrecked(v) {
    const p = this.player;
    if (p.inVehicle === v && this.state === 'playing') {
      const bike = !!v.cfg.isBike;
      p.exitVehicle(true);
      this.ui.toast('Your vehicle is wrecked!', 'bad', 2200);
      this.hurtPlayer(bike ? 34 : 18, 'vehicle');
    }
  }

  onVehicleExploded(v) {
    const { x, z, y } = v;
    // Damage nearby actors.
    for (const a of [...this.actors.list]) {
      if (a.dead || a.removed) continue;
      const d = Math.hypot(a.x - x, a.z - z);
      if (d < 8.5) this.actors.damage(a, clamp(150 - d * 12, 25, 150), { type: 'vehicle', x, z, knock: 9 });
    }
    // Chain-damage nearby vehicles.
    for (const o of [...this.vehicles.list]) {
      if (o === v || o.dead || o.removed) continue;
      const d = Math.hypot(o.x - x, o.z - z);
      if (d < 7) this.vehicles._damage(o, Math.max(25, 95 - d * 10));
    }
    const p = this.player;
    const pd = Math.hypot(p.x - x, p.z - z);
    if (pd < 8 && this.state === 'playing') {
      this.hurtPlayer(clamp(75 - pd * 8, 12, 70), 'explosion');
    }
    if (v.kind !== 'police' && Math.random() < 0.55) {
      const cash = Math.random() < 0.5 ? 'cash' : 'health';
      this.pickups.add(cash, x + (Math.random() - 0.5) * 2, z + (Math.random() - 0.5) * 2, { value: 55, ttl: 40 });
    }
    this.scare(x, z, 26);
  }

  onActorKilled(a, src = {}) {
    if (this.pickups && a.faction !== 'ped') this.pickups.dropLoot(a.x, a.z, a.faction);
    else if (this.pickups) this.pickups.dropLoot(a.x, a.z, 'ped');
    const byPlayer = src && (src.type === 'player' || src.type === 'vehicle');
    if (!byPlayer) return;
    if (a.faction === 'ped') this.addWanted(1);
    else if (a.faction === 'cop') this.addWanted(2);
  }

  addMoney(amount, label = '', silent = false) {
    const p = this.player;
    const val = Math.round(amount);
    p.money = Math.max(0, p.money + val);
    if (!silent) {
      const cls = val >= 0 ? 'gold' : '';
      this.ui.toast(`${val >= 0 ? '+' : '−'}${fmtMoney(Math.abs(val))}${label ? ' · ' + label : ''}`, cls, 2200);
    }
  }

  onStoryProgress(index) {
    this.storyIndex = index;
    this.refreshMenu();
  }

  // ================================================================= shops etc.
  _shopAction(shop) {
    const p = this.player;
    let price = shop.price || 0;
    let label = shop.name;
    let canAfford = true;
    if (shop.type === 'health') {
      if (p.hp >= p.maxHp - 0.5) return { text: 'Health is full', price: 0, disabled: true };
      label = `Eat at ${shop.name}`;
    } else if (shop.type === 'ammo') {
      if (!p.weapons.pistol.owned) { price = 60; label = 'Buy 9MM Pistol'; }
      else if (!p.weapons.smg.owned) { price = 180; label = 'Buy VK SMG'; }
      else {
        price = shop.price || 60;
        label = 'Refill ammo';
        const pFull = p.weapons.pistol.reserve >= 96 && p.weapons.smg.reserve >= 180;
        if (pFull) return { text: 'Ammo is full', price: 0, disabled: true };
      }
    } else if (shop.type === 'repair') {
      const v = p.inVehicle || this._nearestRepairVehicle();
      if (!v) return { text: 'Auto Fix · bring a vehicle', price: 0, disabled: true };
      if (v.hp >= v.maxHp - 0.5) return { text: 'Vehicle already repaired', price: 0, disabled: true };
      label = 'Repair vehicle';
      price = shop.price || 50;
    }
    canAfford = p.money >= price;
    return { text: label, price, disabled: false, canAfford };
  }

  _nearestRepairVehicle() {
    const p = this.player;
    let best = null, bd = 14;
    for (const v of this.vehicles.list) {
      if (v.remote || v.dead || v.removed) continue;
      const d = Math.hypot(v.x - p.x, v.z - p.z);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }

  _useShop(shop) {
    const p = this.player;
    const act = this._shopAction(shop);
    if (act.disabled) { this.ui.toast(act.text, '', 1600); return; }
    if (!act.canAfford) { this.audio.empty(); this.ui.toast(`Not enough cash — need ${fmtMoney(act.price)}`, 'bad', 1800); return; }
    if (shop.type === 'health') {
      this.addMoney(-act.price, null, true);
      p.hp = p.maxHp;
      this.audio.heal();
      this.effects.burst(p.x, p.y + 1.1, p.z, { count: 10, color: 0x4fd18b, speed: 2.6, life: 0.55, size: 0.7 });
      this.ui.toast(`${shop.name}: patched up (−${fmtMoney(act.price)})`, 'good', 2000);
    } else if (shop.type === 'ammo') {
      this.addMoney(-act.price, null, true);
      if (!p.weapons.pistol.owned) {
        p.weapons.pistol.owned = true; p.weapons.pistol.mag = WEAPONS.pistol.magSize; p.weapons.pistol.reserve = 36;
        this.audio.pickup('weapon');
        this.ui.toast('Bought 9MM Pistol — press Q to equip', 'good', 2600);
      } else if (!p.weapons.smg.owned) {
        p.weapons.smg.owned = true; p.weapons.smg.mag = WEAPONS.smg.magSize; p.weapons.smg.reserve = 90;
        this.audio.pickup('weapon');
        this.ui.toast('Bought VK SMG — press Q to cycle weapons', 'good', 2600);
      } else {
        const pw = p.weapons.pistol, sw = p.weapons.smg;
        pw.reserve = Math.min(96, pw.reserve + 24);
        sw.reserve = Math.min(180, sw.reserve + 45);
        this.audio.pickup('ammo');
        this.ui.toast('Ammo refilled', 'good', 1800);
      }
    } else if (shop.type === 'repair') {
      const v = p.inVehicle || this._nearestRepairVehicle();
      if (!v) return;
      this.addMoney(-act.price, null, true);
      v.hp = v.maxHp;
      this.audio.pickup('chime');
      this.effects.burst(v.x, v.y + 1.1, v.z, { count: 10, color: 0xffd25a, speed: 2.6, life: 0.5, size: 0.7 });
      this.ui.toast(`Auto Fix: vehicle repaired (−${fmtMoney(act.price)})`, 'good', 2000);
    }
  }

  _updateInteraction(dt) {
    const p = this.player;
    const c = this.controls;
    let shop = null, best = Infinity;
    for (const s of this.world.shops) {
      const d = Math.hypot(p.x - s.pos[0], p.z - s.pos[1]);
      let r = (s.radius || 3) + 0.9;
      if (p.inVehicle) {
        if (s.type !== 'repair') continue;
        r += 3.2;
      }
      if (d < r && d < best) { best = d; shop = s; }
    }
    const sh = this.world.points.safehouse;
    const nearSafe = !p.inVehicle && sh && Math.hypot(p.x - sh.x, p.z - sh.z) < 3.4;
    this._shop = shop;
    this._nearSafehouse = !!nearSafe;

    let html = '';
    if (shop) {
      const act = this._shopAction(shop);
      const key = this.touchOn ? '<kbd>CAR</kbd>' : '<kbd>E</kbd>';
      if (act.disabled) html = `<span class="muted-inline">${act.text}</span>`;
      else if (!act.canAfford) html = `${key} ${act.text} <span class="no">${fmtMoney(act.price)}</span>`;
      else html = `${key} ${act.text} <span class="cost">${fmtMoney(act.price)}</span>`;
    } else if (nearSafe) {
      html = `${this.touchOn ? '<kbd>E</kbd>' : '<kbd>E</kbd>'} Save at the Vega safehouse`;
    } else if (!p.inVehicle) {
      const nv = this.vehicles.nearestEnterable(p.x, p.z, 4.5);
      if (nv) html = `<kbd>${this.touchOn ? 'CAR' : 'F'}</kbd> Get in ${nv.name || nv.cfg.label}`;
      else if (p.swimming) html = 'Swim back to shore';
    }
    this.ui.prompt(html);

    if (c.state.interactPressed) {
      if (shop) this._useShop(shop);
      else if (nearSafe) {
        if (this.saveGame(true)) {
          this.ui.toast('Game saved at the Vega safehouse', 'good', 2200);
          this.audio.pickup('chime');
        } else if (this.mode === 'multiplayer') {
          this.ui.toast('Saving is disabled during LAN co-op', 'bad');
        }
      }
    }
  }

  // ==================================================================== update
  _loop(now) {
    requestAnimationFrame(this._loop);
    const rawDt = (now - this._lastTime) / 1000;
    this._lastTime = now;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0.0001, 0.05);
    this.time += dt;

    try {
      this._update(dt);
    } catch (err) {
      console.error('[Brickhaven] update error', err);
    }

    this.controls.endFrame();
    this.renderer.render(this.scene, this.camera);
  }

  _update(dt) {
    const c = this.controls, s = c.state;

    // ---- global pause / map keys
    if (s.pausePressed) {
      if (this.state === 'playing') this.pauseGame();
      else if (this.state === 'paused') {
        if (this.panel === 'map') this.closeMap();
        else if (this.panel === 'settings') {
          if (this.settingsReturn === 'pause') this.showPanel('pause'); else this.showPanel('main');
        } else if (this.panel === 'pause') this.resumeGame();
      } else if (this.state === 'menu' && this.panel !== 'main') {
        this.showPanel('main');
      }
    }
    if (s.mapPressed) {
      if (this.state === 'playing') this.openMap('game');
      else if (this.state === 'paused' && this.panel === 'map') this.closeMap();
    }

    if (this.state === 'menu' || this.state === 'loading') {
      this.cam.menu(dt);
      this.world?.update(dt);
      this.audio.update();
      return;
    }

    if (this.state === 'paused') {
      // Keep the HUD/map fresh while paused so the full map can redraw.
      this.ui.update(dt, this);
      this.audio.update();
      return;
    }

    const p = this.player;

    if (this.state === 'playing') {
      this.clockMin += dt * 0.6;

      // camera look input: drag + arrows (on foot only, arrows double as throttle)
      const [ldx, ldy, zoom] = c.consumeLook();
      let lookDX = ldx, lookDY = ldy;
      if (!p.inVehicle) {
        if (c.keys.has('ArrowLeft')) lookDX += 300 * dt;
        if (c.keys.has('ArrowRight')) lookDX -= 300 * dt;
        if (c.keys.has('ArrowUp')) lookDY -= 170 * dt;
        if (c.keys.has('ArrowDown')) lookDY += 170 * dt;
      }

      const prevVehicle = p.inVehicle;
      if (p.state !== 'dead') p.update(dt);
      else p.updateDown(dt);

      // Crime: stealing a car (mission vehicles are exempt).
      if (!prevVehicle && p.inVehicle) {
        const v = p.inVehicle;
        if (v && !v.missionVehicle && !v._stolen && this.mode !== 'multiplayer') {
          v._stolen = true;
          this.addWanted(v.type === 'police' ? 2 : 1);
        }
      }

      this.world.update(dt);
      this.vehicles.update(dt, this.time);
      if (this.mp.session) this.vehicles.updateRemote(dt);
      this.actors.update(dt, this.time);
      this.pickups.update(dt, this.time);
      this.effects.update(dt);
      this.missions.update(dt);
      this.updateWanted(dt);
      this._updateInteraction(dt);
      this.mp.update(dt, this.time);
      this.audio.update();

      if (this.mode === 'multiplayer' && this.mp.session) {
        this.ui.setMP(`LAN CO-OP · ${this.mp.peers.size + 1} players`);
      }

      this.ui.update(dt, this);

      // camera follow
      this.cam.update(dt, {
        x: p.x, y: p.y, z: p.z, heading: p.heading,
        speed: p.inVehicle ? Math.abs(p.inVehicle.speed) : p.speed,
        inVehicle: !!p.inVehicle, follow: true,
        sens: this.settings.sens, invertY: this.settings.invertY,
        colliders: this.world.colliders, groundAt,
      }, lookDX, lookDY, zoom);
      return;
    }

    if (this.state === 'down') {
      c.consumeLook();
      p.updateDown(dt);
      this.world.update(dt);
      this.vehicles.update(dt, this.time);
      if (this.mp.session) this.vehicles.updateRemote(dt);
      this.actors.update(dt, this.time);
      this.pickups.update(dt, this.time);
      this.effects.update(dt);
      this.mp.update(dt, this.time);
      this.ui.update(dt, this);
      this.downT -= dt;
      if (this.downT <= 0) this._finishDown();

      this.cam.update(dt, {
        x: p.x, y: p.y, z: p.z, heading: p.heading, speed: 0,
        inVehicle: false, follow: true,
        sens: this.settings.sens, invertY: this.settings.invertY,
        colliders: this.world.colliders, groundAt,
      }, 0, 0, 0);
    }
  }
}

const game = new Game();
window.__brickhaven = game;
game.init().catch((err) => game._fatal('Brickhaven could not start: ' + (err?.message || err), err));
