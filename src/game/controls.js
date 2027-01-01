// Keyboard + mouse + touchscreen input. Touch UI is driven through DOM buttons
// declared in index.html; everything here works with mouse pointers too so the
// mobile layout can be tested on desktop.
import { clamp } from './utils.js';

export class Controls {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.joy = { active: false, id: null, x: 0, y: 0 };
    this.lookDX = 0; this.lookDY = 0;
    this.touchActive = false;
    this.drag = null;
    this.enabled = true;
    this.state = {
      attackPressed: false, attackHeld: false, jumpPressed: false,
      enterPressed: false, interactPressed: false, switchPressed: false, reloadPressed: false,
      pausePressed: false, mapPressed: false, hornPressed: false, weaponIndex: -1,
      sprintHeld: false, handbrakeHeld: false, gasHeld: false, brakeHeld: false,
      touchFire: false,
    };
    this._bindKeyboard();
    this._bindPointer();
    this._bindTouchDom();
  }

  _typing(e) {
    const t = e.target;
    return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  }

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      if (!this.enabled || this._typing(e)) return;
      const k = e.code;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(k)) e.preventDefault();
      this.keys.add(k);
      if (e.repeat) return;
      const s = this.state;
      if (k === 'Space') { s.jumpPressed = true; s.handbrakeHeld = true; }
      if (k === 'KeyF') s.enterPressed = true;
      if (k === 'KeyE') s.interactPressed = true;
      if (k === 'KeyQ') s.switchPressed = true;
      if (k === 'KeyR') s.reloadPressed = true;
      if (k === 'KeyH') s.hornPressed = true;
      if (k === 'KeyM' || k === 'Tab') s.mapPressed = true;
      if (k === 'Escape' || k === 'KeyP') s.pausePressed = true;
      if (k === 'KeyJ' || k === 'KeyK') { s.attackPressed = true; s.pressedKeysAttack = true; }
      if (k === 'Digit1') s.weaponIndex = 0;
      if (k === 'Digit2') s.weaponIndex = 1;
      if (k === 'Digit3') s.weaponIndex = 2;
      if (k === 'Digit4') s.weaponIndex = 3;
    });
    window.addEventListener('keyup', (e) => {
      const k = e.code;
      this.keys.delete(k);
      if (k === 'Space') this.state.handbrakeHeld = false;
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.state.handbrakeHeld = false; });
  }

  _bindPointer() {
    const c = this.canvas;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      this.touchActive = this.touchActive || e.pointerType === 'touch';
      if (e.pointerType === 'mouse' && e.button === 2) { this.state.attackHeld = true; return; }
      if (e.pointerType === 'mouse' && e.button === 0) {
        this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, t: performance.now(), mouse: true };
        try { c.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      } else if (e.pointerType === 'touch') {
        this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, t: performance.now(), mouse: false };
      }
    });
    c.addEventListener('pointermove', (e) => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.x, dy = e.clientY - d.y;
      d.x = e.clientX; d.y = e.clientY;
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6) d.moved = true;
      if (d.moved) { this.lookDX += dx; this.lookDY += dy; }
    });
    const endDrag = (e) => {
      const d = this.drag;
      if (!d || d.id !== e.pointerId) return;
      this.drag = null;
      if (d.mouse && !d.moved && e.type === 'pointerup' && performance.now() - d.t < 420) {
        this.state.attackPressed = true;
      }
    };
    c.addEventListener('pointerup', endDrag);
    c.addEventListener('pointercancel', endDrag);
    window.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'mouse' && e.button === 2) this.state.attackHeld = false;
    });
    c.addEventListener('wheel', (e) => {
      if (!this.enabled) return;
      e.preventDefault();
      this.zoomDelta = (this.zoomDelta || 0) + Math.sign(e.deltaY);
    }, { passive: false });
  }

  _bindTouchDom() {
    const s = this.state;
    const joyZone = document.getElementById('joy-zone');
    const joyBase = document.getElementById('joy-base');
    const joyKnob = document.getElementById('joy-knob');
    if (joyZone && joyBase) {
      const MAX = 46;
      const update = (e) => {
        const r = joyBase.getBoundingClientRect();
        let dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        const len = Math.hypot(dx, dy);
        if (len > MAX) { dx = dx / len * MAX; dy = dy / len * MAX; }
        this.joy.x = dx / MAX; this.joy.y = dy / MAX;
        joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      };
      joyZone.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.touchActive = true;
        this.joy.active = true; this.joy.id = e.pointerId;
        joyZone.classList.add('active');
        try { joyZone.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        update(e);
      });
      joyZone.addEventListener('pointermove', (e) => { if (this.joy.active && this.joy.id === e.pointerId) update(e); });
      const end = (e) => {
        if (!this.joy.active || (e.pointerId !== undefined && this.joy.id !== e.pointerId)) return;
        this.joy.active = false; this.joy.id = null; this.joy.x = 0; this.joy.y = 0;
        joyKnob.style.transform = 'translate(0px, 0px)';
        joyZone.classList.remove('active');
      };
      joyZone.addEventListener('pointerup', end);
      joyZone.addEventListener('pointercancel', end);
    }
    const hold = (id, onDown, onUp) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        this.touchActive = true;
        el.classList.add('pressed');
        try { el.setPointerCapture(e.pointerId); } catch { /* ignore */ }
        onDown(e);
      });
      const up = (e) => { el.classList.remove('pressed'); if (onUp) onUp(e); };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && e.buttons) up(e); });
    };
    hold('tb-fire', () => { s.attackPressed = true; s.touchFire = true; s.attackHeld = true; }, () => { s.touchFire = false; s.attackHeld = false; });
    hold('tb-jump', () => { s.jumpPressed = true; });
    hold('tb-sprint', () => {}, () => {});
    hold('tb-enter', () => { s.enterPressed = true; }, () => {});
    hold('tb-exit', () => { s.enterPressed = true; }, () => {});
    hold('tb-switch', () => { s.switchPressed = true; });
    hold('tb-reload', () => { s.reloadPressed = true; });
    hold('tb-gas', () => { s.gasHeld = true; }, () => { s.gasHeld = false; });
    hold('tb-brake', () => { s.brakeHeld = true; }, () => { s.brakeHeld = false; });
    hold('tb-handbrake', () => { s.handbrakeHeld = true; }, () => { s.handbrakeHeld = false; });
    // sprint button state is read from its .pressed class
    this._sprintEl = document.getElementById('tb-sprint');
  }

  getMove() {
    const k = this.keys;
    const tx = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0) + this.joy.x;
    const ty = (k.has('KeyW') ? 1 : 0) - (k.has('KeyS') ? 1 : 0) - this.joy.y;
    return { x: clamp(tx, -1, 1), y: clamp(ty, -1, 1) };
  }
  getThrottle() {
    const k = this.keys;
    let t = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    if (this.state.gasHeld) t += 1;
    if (this.state.brakeHeld) t -= 1;
    return clamp(t, -1, 1);
  }
  getSteer() {
    const k = this.keys;
    return clamp((k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0) + this.joy.x, -1, 1);
  }
  isSprinting() {
    return this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || (this._sprintEl && this._sprintEl.classList.contains('pressed'));
  }
  isHandbrake() {
    return this.state.handbrakeHeld || this.keys.has('Space') || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchHandbrake === true;
  }
  isAttackHeld() { return this.state.attackHeld || this.state.touchFire || this.keys.has('KeyJ') || this.keys.has('KeyK'); }
  getCameraKeys() {
    const k = this.keys;
    let x = 0, y = 0;
    if (k.has('ArrowLeft') || k.has('KeyQ')) x -= 1; // Q is weapon switch in game, camera on arrows only
    if (k.has('ArrowRight')) x += 1;
    if (k.has('ArrowUp')) y -= 1;
    if (k.has('ArrowDown')) y += 1;
    return { x, y };
  }
  consumeLook() {
    const r = [this.lookDX, this.lookDY, this.zoomDelta || 0];
    this.lookDX = 0; this.lookDY = 0; this.zoomDelta = 0;
    return r;
  }
  endFrame() {
    const s = this.state;
    s.attackPressed = false; s.jumpPressed = false; s.enterPressed = false; s.interactPressed = false;
    s.switchPressed = false; s.reloadPressed = false; s.pausePressed = false; s.mapPressed = false;
    s.hornPressed = false; s.weaponIndex = -1;
  }
}
