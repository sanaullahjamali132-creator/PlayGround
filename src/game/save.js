// Persistent settings + save-game helpers (localStorage, fully offline).
const SETTINGS_KEY = 'brickhaven_settings_v1';
const SAVE_KEY = 'brickhaven_save_v1';

export const DEFAULT_SETTINGS = {
  master: 0.8,
  music: 0.35,
  sfx: 0.8,
  sens: 1.0,
  quality: 'medium',
  touch: 'auto',
  invertY: false,
  showFps: false,
  name: '',
};

export function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return { ...DEFAULT_SETTINGS, ...raw };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(s) {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch { /* storage may be unavailable */ }
}

export function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!raw || raw.version !== 1) return null;
    return raw;
  } catch {
    return null;
  }
}

export function writeSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 1, savedAt: Date.now(), ...data }));
    return true;
  } catch {
    return false;
  }
}

export function clearSave() {
  try { localStorage.removeItem(SAVE_KEY); } catch { /* ignore */ }
}

export function hasSave() { return !!loadSave(); }
