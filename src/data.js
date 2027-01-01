// Crimson Shores - game data. All names, places and brands are original.

export const GAME_TITLE = 'CRIMSON SHORES';
export const SAVE_PREFIX = 'crimson_shores_save_';
export const SETTINGS_KEY = 'crimson_shores_settings_v1';

export const COLORS = {
  crimson: '#ff355e',
  orange: '#ff8a3d',
  gold: '#ffc857',
  aqua: '#27e0c2',
  navy: '#0b1020',
  ink: '#11172b',
  cream: '#fff4e0',
};

export const WEAPONS = {
  fists: {
    id: 'fists', name: 'Fists', short: 'FISTS', dmg: 16, range: 2.35, cooldown: 0.4,
    auto: false, melee: true, icon: '✊', unlockText: 'Always ready',
  },
  pistol: {
    id: 'pistol', name: '9mm Sidearm', short: '9MM', dmg: 34, range: 42, cooldown: 0.3,
    auto: false, spread: 0.008, mag: 12, reserve: 60, reload: 1.05, pellets: 1, recoil: 0.018,
    price: 350, ammoPrice: 40, ammoAmount: 24, sfx: 'pistol', icon: '🔫', unlockText: 'Reliable, accurate sidearm',
  },
  smg: {
    id: 'smg', name: 'Viper SMG', short: 'SMG', dmg: 17, range: 34, cooldown: 0.095,
    auto: true, spread: 0.045, mag: 30, reserve: 120, reload: 1.6, pellets: 1, recoil: 0.012,
    price: 950, ammoPrice: 90, ammoAmount: 60, sfx: 'smg', icon: '🔫', unlockText: 'Fast full-auto fire',
  },
  shotgun: {
    id: 'shotgun', name: 'Dockside Shotgun', short: 'SHOTGUN', dmg: 13, range: 20, cooldown: 0.82,
    auto: false, spread: 0.085, mag: 6, reserve: 24, reload: 1.85, pellets: 8, recoil: 0.055,
    price: 1350, ammoPrice: 110, ammoAmount: 12, sfx: 'shotgun', icon: '🔫', unlockText: 'Devastating up close',
  },
};

export const VEHICLE_SPECS = {
  sedan: {
    id: 'sedan', name: 'Kestrel Sedan', accel: 11.5, maxSpeed: 28, reverse: 9, brake: 26, drag: 0.38,
    steer: 0.55, grip: 7.2, wheelbase: 2.65, width: 1.92, length: 4.35, wheelR: 0.36, mass: 1.2, horn: 1,
  },
  coupe: {
    id: 'coupe', name: 'Vesper GT', accel: 17, maxSpeed: 36, reverse: 9, brake: 30, drag: 0.32,
    steer: 0.5, grip: 6.3, wheelbase: 2.6, width: 1.96, length: 4.35, wheelR: 0.35, mass: 1.1, horn: 1.15,
  },
  taxi: {
    id: 'taxi', name: 'Sunset Cab', accel: 12, maxSpeed: 29, reverse: 9, brake: 26, drag: 0.37,
    steer: 0.56, grip: 7.2, wheelbase: 2.65, width: 1.92, length: 4.35, wheelR: 0.36, mass: 1.2, horn: 1.05,
  },
  police: {
    id: 'police', name: 'CSPD Cruiser', accel: 16.5, maxSpeed: 34, reverse: 10, brake: 31, drag: 0.33,
    steer: 0.55, grip: 7.5, wheelbase: 2.65, width: 1.95, length: 4.4, wheelR: 0.37, mass: 1.35, horn: 1.25,
  },
  pickup: {
    id: 'pickup', name: 'Ridgeline Pickup', accel: 10, maxSpeed: 25, reverse: 8, brake: 25, drag: 0.4,
    steer: 0.52, grip: 7, wheelbase: 3.0, width: 2.0, length: 4.9, wheelR: 0.4, mass: 1.5, horn: 0.9,
  },
  van: {
    id: 'van', name: 'Coastline Van', accel: 8.5, maxSpeed: 22, reverse: 7, brake: 23, drag: 0.44,
    steer: 0.5, grip: 7.2, wheelbase: 2.95, width: 2.05, length: 4.8, wheelR: 0.38, mass: 1.6, horn: 0.85,
  },
  truck: {
    id: 'truck', name: 'Hauler 6000', accel: 6.5, maxSpeed: 19, reverse: 6, brake: 21, drag: 0.46,
    steer: 0.45, grip: 7.5, wheelbase: 3.8, width: 2.35, length: 6.7, wheelR: 0.48, mass: 2.8, horn: 0.7,
  },
  motorcycle: {
    id: 'motorcycle', name: 'Riptide 650', accel: 16, maxSpeed: 34, reverse: 3, brake: 29, drag: 0.33,
    steer: 0.82, grip: 6.2, wheelbase: 1.55, width: 0.85, length: 2.25, wheelR: 0.33, mass: 0.55, bike: true, horn: 1.3,
  },
  bicycle: {
    id: 'bicycle', name: 'Pier Bicycle', accel: 5.2, maxSpeed: 9.5, reverse: 1, brake: 14, drag: 0.2,
    steer: 0.95, grip: 8, wheelbase: 1.1, width: 0.6, length: 1.75, wheelR: 0.34, mass: 0.25, bike: true, bicycle: true, horn: 1.5,
  },
};

export const VEHICLE_COLORS = [
  '#e8e2d4', '#c5cbd3', '#222a3a', '#b8323f', '#2c7d8a', '#e0a12b', '#3e6b4b', '#7a4d8f',
  '#d4633b', '#4a6fa5', '#8f979f', '#f0d264', '#19384a', '#a52a3b', '#5b7b5e', '#f2ede2',
];

export const AI_CAR_TYPES = [
  { type: 'sedan', w: 30 }, { type: 'taxi', w: 14 }, { type: 'coupe', w: 14 },
  { type: 'pickup', w: 14 }, { type: 'van', w: 12 }, { type: 'truck', w: 6 },
];

export const PED_FIRST_NAMES = [
  'Maya', 'Diego', 'Tessa', 'Marcus', 'Ivy', 'Hector', 'Nina', 'Omar', 'Lena', 'Jules',
  'Rosa', 'Kai', 'Priya', 'Theo', 'Zara', 'Milo', 'June', 'Andre', 'Cleo', 'Ravi',
  'Sofia', 'Dante', 'Mika', 'Wes', 'Nora', 'Enzo', 'Imani', 'Luca',
];
export const PED_SHIRTS = ['#e86a5b', '#4e9aa8', '#e7c15a', '#8e6cb8', '#5a9c6b', '#e7e2d8', '#d77b3a', '#42648f', '#c85b88', '#7b8b9a', '#bd4a4a', '#3b8f82'];
export const PED_PANTS = ['#26324a', '#3d4b60', '#5b4a3c', '#23272e', '#6b7280', '#384d3f', '#4a3b53'];
export const PED_SKINS = ['#f1c7a5', '#d9a27b', '#b97c55', '#8a5a3c', '#6b432c', '#f4d3b8', '#caa07a'];
export const PED_HAIRS = ['#1d1714', '#3a271b', '#6b4a2a', '#b08a4e', '#8e8e8e', '#282828', '#c65a3a'];

export const PED_TALK = [
  "Beautiful sunset, huh?", "Did you see the Vultures down by the docks?", "Careful at the bridge, traffic's wild today.",
  "Mama Rosa's pizza is the best on the coast.", "I heard Meridian Tower is looking for trouble.", "Nice ride!",
  "Don't cause any trouble near me, pal.", "The pier is open late tonight.", "CSPD's been circling all morning.",
  "You look like someone who knows their way around.", "Stay out of the water after dark.", "Busy day in the city, huh?",
  "If you need work, Rocco's garage is just down the block.", "I'm just here for the sunset.", "Watch the crosswalks!",
];
export const PED_FLEE_LINES = ["Help!", "Call the cops!", "He's got a gun!", "Get away from me!", "Somebody stop him!", "Ahh!"];
export const GANG_TALK = ["Wrong block, outsider.", "Vultures own these docks.", "You're gonna regret that.", "Get him!", "Silas says hello."];

export const WEATHER = { fogColor: 0xf29a6f, fogNear: 95, fogFar: 290 };

export const STORY_INFO = [
  { id: 'm1', title: 'FIRST GEAR', chapter: 'CHAPTER 1', giver: 'Rocco', color: '#27e0c2' },
  { id: 'm2', title: 'CURBSIDE ORDER', chapter: 'CHAPTER 2', giver: 'Mama Rosa', color: '#ffc857' },
  { id: 'm3', title: 'IRONWORKS', chapter: 'CHAPTER 3', giver: 'Rocco', color: '#ff8a3d' },
  { id: 'm4', title: 'HEAT', chapter: 'CHAPTER 4', giver: 'Rocco', color: '#ff355e' },
  { id: 'm5', title: 'CROSSFIRE', chapter: 'CHAPTER 5', giver: 'Detective Hale', color: '#4da3ff' },
  { id: 'm6', title: 'KINGPIN', chapter: 'FINALE', giver: 'Rocco', color: '#ff355e' },
];

export const GRAPHICS_PRESETS = {
  low: { label: 'Performance', pixelRatio: 1, shadows: false, antialias: false, fogNear: 70, fogFar: 190, traffic: 7, peds: 11, windowsDensity: 0.68, drawDistance: 190, shadowMap: 512 },
  medium: { label: 'Balanced', pixelRatio: 1.35, shadows: true, antialias: true, fogNear: 85, fogFar: 250, traffic: 12, peds: 20, windowsDensity: 1, drawDistance: 250, shadowMap: 1024 },
  high: { label: 'Cinematic', pixelRatio: 2, shadows: true, antialias: true, fogNear: 100, fogFar: 310, traffic: 16, peds: 28, windowsDensity: 1.15, drawDistance: 310, shadowMap: 2048 },
};

export const DEFAULT_SETTINGS = {
  graphics: 'medium',
  music: 0.55,
  sfx: 0.8,
  sensitivity: 1.0,
  touchControls: 'auto', // auto | on | off
  showFps: false,
};
