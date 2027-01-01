// Procedural audio: every sound effect and the synth soundtrack are generated
// live with the Web Audio API — zero audio files, zero downloads.
import { clamp } from './utils.js';

const NOTE = { A2: 110, F2: 87.31, C3: 130.81, G2: 98, E2: 82.41, A3: 220, C4: 261.63, E4: 329.63, F3: 174.61, G3: 196, B3: 246.94, D4: 293.66, E3: 164.81 };

export class AudioSys {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.ready = false;
    this.engine = null;
    this.sirenNode = null;
    this.sirenOn = false;
    this.sirenPhase = 0;
    this.musicOn = false;
    this.musicIntensity = 0; // 0 menu, 1 gameplay
    this.step = 0;
    this.nextStepTime = 0;
    this.bpm = 94;
    this._lastHorn = 0;
  }

  unlock() {
    if (this.ready) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.musicGain = ctx.createGain();
      this.sfxGain = ctx.createGain();
      this.musicFilter = ctx.createBiquadFilter();
      this.musicFilter.type = 'lowpass';
      this.musicFilter.frequency.value = 2600;
      this.musicFilter.Q.value = 0.4;
      this.musicGain.connect(this.musicFilter);
      this.musicFilter.connect(this.master);
      this.sfxGain.connect(this.master);
      this.master.connect(ctx.destination);
      this.noiseBuf = this._makeNoise(ctx, 1.2);
      this.ready = true;
      this.applySettings(this.settings);
      this.nextStepTime = ctx.currentTime + 0.15;
    } catch {
      this.ready = false;
    }
  }

  applySettings(s) {
    this.settings = s;
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    this.master.gain.setTargetAtTime(clamp(s.master, 0, 1), t, 0.03);
    this.musicGain.gain.setTargetAtTime(clamp(s.music, 0, 1) * 0.9, t, 0.05);
    this.sfxGain.gain.setTargetAtTime(clamp(s.sfx, 0, 1), t, 0.03);
  }

  _makeNoise(ctx, sec) {
    const len = Math.floor(ctx.sampleRate * sec);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  _noise({ dur = 0.2, vol = 0.4, freq = 1200, q = 0.8, type = 'bandpass', delay = 0, sweepTo = 0, dest = null, rate = 1 }) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = rate;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweepTo), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(dest || this.sfxGain);
    src.start(t0); src.stop(t0 + dur + 0.05);
    src.onended = () => { try { f.disconnect(); g.disconnect(); } catch { /* ignore */ } };
  }

  _tone({ freq = 440, to = 0, type = 'sine', dur = 0.2, vol = 0.3, delay = 0, attack = 0.005, dest = null, curve = 'exp' }) {
    if (!this.ready) return;
    const ctx = this.ctx, t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t0 + attack);
    if (curve === 'exp') g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    else g.gain.linearRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || this.sfxGain);
    o.start(t0); o.stop(t0 + dur + 0.05);
    o.onended = () => { try { g.disconnect(); } catch { /* ignore */ } };
  }

  // ------------------------------ SFX ------------------------------------
  ui() { this._tone({ freq: 620, to: 880, type: 'triangle', dur: 0.07, vol: 0.18 }); }
  uiBack() { this._tone({ freq: 520, to: 340, type: 'triangle', dur: 0.08, vol: 0.16 }); }
  pickup(kind = 'cash') {
    if (kind === 'health') { this._tone({ freq: 523, type: 'sine', dur: 0.12, vol: 0.24 }); this._tone({ freq: 784, type: 'sine', dur: 0.2, vol: 0.22, delay: 0.08 }); }
    else if (kind === 'ammo' || kind === 'weapon') { this._tone({ freq: 300, to: 180, type: 'square', dur: 0.08, vol: 0.16 }); this._tone({ freq: 420, to: 260, type: 'square', dur: 0.1, vol: 0.16, delay: 0.09 }); }
    else { this._tone({ freq: 880, type: 'triangle', dur: 0.09, vol: 0.22 }); this._tone({ freq: 1320, type: 'triangle', dur: 0.16, vol: 0.22, delay: 0.07 }); }
  }
  cash() {
    this._tone({ freq: 1318, type: 'triangle', dur: 0.1, vol: 0.22 });
    this._tone({ freq: 1760, type: 'triangle', dur: 0.22, vol: 0.22, delay: 0.08 });
    this._tone({ freq: 988, type: 'sine', dur: 0.18, vol: 0.12 });
  }
  punch(heavy = false) {
    this._noise({ dur: heavy ? 0.16 : 0.1, vol: heavy ? 0.6 : 0.42, freq: heavy ? 420 : 700, q: 0.7, sweepTo: 140 });
    this._tone({ freq: heavy ? 110 : 150, to: 50, type: 'sine', dur: 0.14, vol: heavy ? 0.5 : 0.34 });
  }
  swing() { this._noise({ dur: 0.12, vol: 0.16, freq: 900, q: 1.2, sweepTo: 2400, type: 'bandpass' }); }
  shot(weapon = 'pistol') {
    const smg = weapon === 'smg';
    this._noise({ dur: smg ? 0.11 : 0.2, vol: smg ? 0.55 : 0.7, freq: smg ? 1900 : 1400, q: 0.6, sweepTo: smg ? 500 : 260, type: 'lowpass' });
    this._tone({ freq: smg ? 170 : 130, to: 44, type: 'square', dur: smg ? 0.08 : 0.13, vol: 0.34 });
    this._noise({ dur: 0.05, vol: 0.3, freq: 4200, q: 1, type: 'highpass', delay: 0.005 });
  }
  shell() { this._tone({ freq: 2100, to: 1500, type: 'triangle', dur: 0.06, vol: 0.07, delay: 0.16 }); }
  empty() { this._tone({ freq: 240, type: 'square', dur: 0.05, vol: 0.12 }); }
  reload() { this._tone({ freq: 320, type: 'square', dur: 0.05, vol: 0.14 }); this._noise({ dur: 0.08, vol: 0.2, freq: 1500, q: 1, delay: 0.22 }); this._tone({ freq: 460, to: 300, type: 'square', dur: 0.06, vol: 0.14, delay: 0.32 }); }
  crash(intensity = 1) {
    const v = clamp(intensity, 0.3, 1.4);
    this._noise({ dur: 0.24, vol: 0.55 * v, freq: 900, q: 0.5, sweepTo: 180, type: 'lowpass' });
    this._tone({ freq: 90, to: 38, type: 'sine', dur: 0.22, vol: 0.5 * v });
    this._noise({ dur: 0.12, vol: 0.25 * v, freq: 3600, q: 1.2, type: 'bandpass' });
  }
  explosion() {
    this._noise({ dur: 0.9, vol: 0.95, freq: 1400, q: 0.5, sweepTo: 70, type: 'lowpass' });
    this._tone({ freq: 70, to: 26, type: 'sine', dur: 0.8, vol: 0.8 });
    this._noise({ dur: 0.35, vol: 0.5, freq: 3200, q: 0.6, type: 'highpass', delay: 0.02 });
  }
  hurt() { this._tone({ freq: 220, to: 110, type: 'sawtooth', dur: 0.16, vol: 0.22 }); this._noise({ dur: 0.08, vol: 0.25, freq: 600, q: 0.8 }); }
  splash() { this._noise({ dur: 0.4, vol: 0.4, freq: 700, q: 0.4, sweepTo: 2600, type: 'bandpass' }); }
  door() { this._tone({ freq: 120, to: 70, type: 'square', dur: 0.08, vol: 0.2 }); this._noise({ dur: 0.08, vol: 0.22, freq: 240, q: 1, type: 'lowpass', delay: 0.05 }); }
  horn() {
    if (!this.ready) return;
    const now = performance.now();
    if (now - this._lastHorn < 350) return;
    this._lastHorn = now;
    this._tone({ freq: 392, type: 'sawtooth', dur: 0.34, vol: 0.2, attack: 0.01, curve: 'lin' });
    this._tone({ freq: 494, type: 'sawtooth', dur: 0.34, vol: 0.16, attack: 0.01, curve: 'lin' });
  }
  success() {
    const seq = [523.25, 659.25, 783.99, 1046.5];
    seq.forEach((f, i) => { this._tone({ freq: f, type: 'triangle', dur: 0.28, vol: 0.24, delay: i * 0.11 }); this._tone({ freq: f / 2, type: 'sine', dur: 0.3, vol: 0.16, delay: i * 0.11 }); });
  }
  fail() {
    const seq = [392, 329.63, 261.63, 196];
    seq.forEach((f, i) => { this._tone({ freq: f, type: 'sawtooth', dur: 0.32, vol: 0.16, delay: i * 0.15 }); });
  }
  star() { this._tone({ freq: 1040, type: 'square', dur: 0.07, vol: 0.12 }); this._tone({ freq: 780, type: 'square', dur: 0.09, vol: 0.12, delay: 0.07 }); }
  heal() { this._tone({ freq: 440, to: 880, type: 'sine', dur: 0.35, vol: 0.2 }); }
  splashIn() { this._noise({ dur: 0.3, vol: 0.35, freq: 1100, q: 0.5, sweepTo: 400, type: 'bandpass' }); }
  sirenSet(on) {
    if (!this.ready) { this.sirenOn = on; return; }
    if (on === this.sirenOn) return;
    this.sirenOn = on;
    if (on) {
      const ctx = this.ctx;
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 720;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.value = 0.055;
      o.connect(f); f.connect(g); g.connect(this.sfxGain); o.start();
      this.sirenNode = { o, g, f };
    } else if (this.sirenNode) {
      try { this.sirenNode.o.stop(); this.sirenNode.o.disconnect(); this.sirenNode.g.disconnect(); this.sirenNode.f.disconnect(); } catch { /* ignore */ }
      this.sirenNode = null;
    }
  }
  engineSet(on) {
    if (!this.ready) return;
    if (on && !this.engine) {
      const ctx = this.ctx;
      const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 52;
      const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 26;
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 340; f.Q.value = 1.2;
      const g = ctx.createGain(); g.gain.value = 0.0;
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.sfxGain);
      o1.start(); o2.start();
      this.engine = { o1, o2, f, g };
    } else if (!on && this.engine) {
      const e = this.engine; this.engine = null;
      try { e.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05); e.o1.stop(this.ctx.currentTime + 0.3); e.o2.stop(this.ctx.currentTime + 0.3); } catch { /* ignore */ }
    }
  }
  engineUpdate(rpm, throttle, on) {
    if (!this.ready || !this.engine) return;
    const e = this.engine, t = this.ctx.currentTime;
    const base = 42 + rpm * 128 + throttle * 10;
    e.o1.frequency.setTargetAtTime(base, t, 0.05);
    e.o2.frequency.setTargetAtTime(base * 0.5, t, 0.05);
    e.f.frequency.setTargetAtTime(260 + rpm * 900 + throttle * 200, t, 0.06);
    e.g.gain.setTargetAtTime(on ? 0.06 + rpm * 0.07 + throttle * 0.03 : 0, t, 0.08);
  }

  // ------------------------------ MUSIC ----------------------------------
  musicStart() {
    if (!this.ready) return;
    this.musicOn = true;
    this.nextStepTime = Math.max(this.nextStepTime, this.ctx.currentTime + 0.1);
  }
  musicSetIntensity(i) { this.musicIntensity = i; }
  update() {
    if (!this.ready || !this.musicOn) return;
    if (this.sirenNode) {
      const t = this.ctx.currentTime;
      const ph = Math.floor(t / 0.3) % 2;
      this.sirenNode.o.frequency.setTargetAtTime(ph ? 940 : 690, t, 0.03);
    }
    const stepDur = 60 / this.bpm / 4; // 16th notes
    let guard = 0;
    while (this.nextStepTime < this.ctx.currentTime + 0.14 && guard++ < 8) {
      this._scheduleStep(this.step, this.nextStepTime, stepDur);
      this.step = (this.step + 1) % 64;
      this.nextStepTime += stepDur;
    }
  }
  _scheduleStep(step, t, sd) {
    const ctx = this.ctx;
    // 4-bar progression: Am, F, C, G
    const bar = Math.floor(step / 16) % 4;
    const s = step % 16;
    const roots = [NOTE.A2, NOTE.F2, NOTE.C3, NOTE.G2];
    const root = roots[bar];
    const game = this.musicIntensity >= 1;
    const delay = Math.max(0, t - ctx.currentTime);
    const dest = this.musicGain;
    // ----- drums
    if (game) {
      if (s === 0 || s === 8 || s === 10 || (bar === 3 && s === 14)) {
        this._tone({ freq: 135, to: 42, type: 'sine', dur: 0.2, vol: 0.85, delay, dest });
      }
      if (s === 4 || s === 12) {
        this._noise({ dur: 0.14, vol: 0.34, freq: 1800, q: 0.7, type: 'bandpass', delay, dest });
        this._tone({ freq: 190, to: 120, type: 'triangle', dur: 0.09, vol: 0.2, delay, dest });
      }
      if (s % 2 === 0) this._noise({ dur: 0.035, vol: s % 4 === 2 ? 0.16 : 0.09, freq: 7600, q: 0.9, type: 'highpass', delay, dest });
      if (s === 14 && bar % 2 === 1) this._noise({ dur: 0.22, vol: 0.15, freq: 5200, q: 0.8, type: 'highpass', delay, dest });
    }
    // ----- bass
    const bassPat = [1, 0, 0, 1, 0, 0, 1.5, 0, 0, 0, 1, 0, 0, 1.5, 0, 1.5];
    if (bassPat[s]) {
      const oct = s === 6 || s === 13 ? 2 : 1;
      this._tone({ freq: root * oct, type: 'sawtooth', dur: sd * 1.7, vol: 0.26, delay, dest, attack: 0.01 });
      this._tone({ freq: root * oct * 1.005, type: 'square', dur: sd * 1.5, vol: 0.08, delay, dest, attack: 0.01 });
    }
    // ----- pad chord each bar
    if (s === 0) {
      const chords = [[NOTE.A3, NOTE.C4, NOTE.E4], [NOTE.F3, NOTE.A3, NOTE.C4], [NOTE.C4, NOTE.E4, 392], [NOTE.G3, NOTE.B3, NOTE.D4]];
      chords[bar].forEach((f) => this._tone({ freq: f, type: 'triangle', dur: sd * 16, vol: 0.085, delay, dest, attack: 0.5, curve: 'lin' }));
      chords[bar].forEach((f) => this._tone({ freq: f * 2, type: 'sine', dur: sd * 16, vol: 0.035, delay, dest, attack: 0.8, curve: 'lin' }));
    }
    // ----- melody pluck (pentatonic-ish) when in game
    const mel = {
      0: { 2: 659.25, 6: 783.99, 11: 880 },
      1: { 2: 698.46, 7: 659.25, 12: 523.25 },
      2: { 0: 783.99, 5: 659.25, 10: 587.33, 14: 523.25 },
      3: { 3: 587.33, 8: 659.25, 13: 783.99 },
    }[bar];
    if (mel && mel[s] !== undefined && (game || s % 2 === 0)) {
      this._tone({ freq: mel[s], type: 'triangle', dur: 0.28, vol: game ? 0.16 : 0.12, delay, dest, attack: 0.01 });
      this._tone({ freq: mel[s] * 2, type: 'sine', dur: 0.18, vol: 0.05, delay, dest, attack: 0.01 });
    }
  }
}
