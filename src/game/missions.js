// Story mode: "The Vega Ledger" — a chain of six original missions that tours
// Brickhaven. Steps are data-driven: goto, collect, getVehicle, driveTo, kill, escape.
import { fmtMoney } from './utils.js';

const GOLD = 0xffb03a, RED = 0xff5148, YELLOW = 0xffd257, BLUE = 0x5aa2ff;

export const STORY_MISSIONS = [
  {
    id: 'homecoming',
    title: 'BACK IN BRICKHAVEN',
    brief: 'Marco Vega is home. Rosa is waiting at the Rusty Anchor Diner.',
    contact: (g) => ({ ...g.world.points.dinerContact ?? { x: -120, z: -172 }, label: 'Rosa · Rusty Anchor Diner' }),
    steps: (g) => [
      { type: 'goto', ...g.world.points.safehouse, r: 3.2, label: 'Drop your bags at the Vega house on Vega Street' },
    ],
    reward: 50,
  },
  {
    id: 'delivery',
    title: 'SPECIAL DELIVERY',
    brief: 'Rosa needs a sealed envelope delivered across town to Duke at Auto Fix Garage.',
    contact: (g) => ({ ...g.world.points.dinerContact ?? { x: -120, z: -172 }, label: 'Rosa · Rusty Anchor Diner' }),
    steps: (g) => [
      { type: 'goto', ...g.world.points.garage, r: 3.4, label: 'Deliver the envelope to Duke at Auto Fix Garage' },
    ],
    reward: 150,
  },
  {
    id: 'cornerrun',
    title: 'CORNER STORE RUN',
    brief: 'Three shopkeepers owe the Vegas money. Collect the envelopes — and watch for collectors.',
    contact: (g) => ({ ...g.world.points.garage, label: 'Duke · Auto Fix Garage' }),
    steps: (g) => [
      {
        type: 'collect',
        color: YELLOW,
        label: 'Collect the debt envelopes',
        points: [
          { ...g.world.points.corner24, r: 2.6, label: 'Corner 24 Market' },
          { ...g.world.points.ammoContact, r: 2.6, label: 'AmmoNation' },
          { ...g.world.points.park, r: 2.6, label: 'Memorial Park' },
        ],
      },
      {
        type: 'kill', color: RED, label: 'Deal with the collectors in Memorial Park',
        spawns: (g) => {
          const p = g.world.points.park;
          return [
            { x: p.x + 6, z: p.z + 4, scatter: 6 },
            { x: p.x - 5, z: p.z - 6, scatter: 6, gun: true },
            { x: p.x + 9, z: p.z - 8, scatter: 6 },
          ];
        },
      },
      { type: 'goto', ...g.world.points.corner24, r: 2.8, label: 'Drop the envelopes off at Corner 24 Market' },
    ],
    reward: 250,
  },
  {
    id: 'cargo',
    title: 'WRONG CARGO',
    brief: 'Duke has a van at Harbor Freight that needs to reach Briar Farm. Somebody wants it back.',
    contact: (g) => ({ ...g.world.points.safehouse, label: 'Vega house · safehouse' }),
    steps: (g) => {
      const pts = g.world.points;
      return [
        { type: 'goto', ...pts.freight, r: 4.2, label: 'Go to Harbor Freight in the Harbor District' },
        {
          type: 'getVehicle', label: 'Take the Hauler Van parked at the loading yard',
          onStart: (m) => {
            const v = g.vehicles.spawnMissionVehicle({ type: 'van', color: 0xf0e4c8, name: 'Hauler Van', x: pts.freight.x + 4, z: pts.freight.z - 5, heading: Math.PI / 2 });
            m.data.vehicleId = v.id;
          },
        },
        {
          type: 'driveTo', color: 0x4fd18b, label: 'Haul the cargo to Briar Farm in the county',
          target: () => ({ x: g.world.points.farm.x - 2, z: g.world.points.farm.z - 2, r: 7.5 }),
          onStart: (m) => {
            m.data.chasers = [];
            const pv = g.player.inVehicle;
            const bx = pv ? pv.x : pts.freight.x, bz = pv ? pv.z : pts.freight.z;
            const fx = Math.sin(pv ? pv.heading : Math.PI / 2), fz = Math.cos(pv ? pv.heading : Math.PI / 2);
            for (const [back, side, ms] of [[26, -5, 21], [42, 5, 22.5]]) {
              const cx = bx - fx * back + fz * side, cz = bz - fz * back - fx * side;
              const c = g.vehicles.spawnChaser(cx, cz, Math.atan2(fx, fz), { color: 0x4a221f, maxSpeed: ms });
              m.data.chasers.push(c);
            }
            g.ui.toast('Collectors are on your tail — keep the van moving!', 'bad');
          },
        },
      ];
    },
    reward: 400,
    failOnVehicleLost: true,
  },
  {
    id: 'trust',
    title: 'THE TRUST JOB',
    brief: "Mace's crew is already inside Brickhaven Trust. Hit them first, grab the take, and lose the cops.",
    contact: (g) => ({ ...g.world.points.farm, label: 'Briar Farm · county' }),
    steps: (g) => {
      const pts = g.world.points;
      return [
        { type: 'goto', x: 42, z: -12, r: 4.2, label: 'Meet the crew outside Brickhaven Trust (Downtown)' },
        {
          type: 'kill', color: RED, label: "Take down Mace and his crew",
          onStart: (m) => {
            g.addWanted(2);
            m.data.thugs = [
              g.actors.spawnThug(42, -24, { boss: true, gun: true, mission: true }),
              g.actors.spawnThug(28, -18, { gun: true, mission: true }),
              g.actors.spawnThug(55, -18, { mission: true }),
              g.actors.spawnThug(24, -12, { mission: true }),
              g.actors.spawnThug(60, -12, { mission: true }),
              g.actors.spawnThug(48, -22, { gun: true, mission: true }),
            ];
            g.ui.toast('Mace: "You picked the wrong bank, Vega!"', 'bad');
          },
        },
        {
          type: 'escape', color: BLUE, label: 'Lose the cops',
          onStart: (m) => { m.data.wantedAtStart = g.wanted; if (g.wanted < 2) g.addWanted(2); },
        },
        { type: 'goto', ...pts.garage, r: 3.6, label: 'Bring the take to Duke at Auto Fix Garage' },
      ];
    },
    reward: 900,
  },
  {
    id: 'countyline',
    title: 'COUNTY LINE',
    brief: "Silas, Mace's boss, is waiting at Briar Farm with what's left of the crew. End this.",
    contact: (g) => ({ ...g.world.points.garage, label: 'Duke · Auto Fix Garage' }),
    steps: (g) => {
      const pts = g.world.points;
      return [
        { type: 'goto', x: pts.farm.x + 2, z: pts.farm.z - 2, r: 6.5, label: 'Drive out to Briar Farm in Briar Farmlands' },
        {
          type: 'kill', color: RED, label: 'Finish Silas and his crew',
          onStart: (m) => {
            m.data.thugs = [
              g.actors.spawnThug(pts.farm.x, pts.farm.z + 12, { boss: true, gun: true, mission: true, hp: 230 }),
              g.actors.spawnThug(pts.farm.x - 10, pts.farm.z + 2, { gun: true, mission: true }),
              g.actors.spawnThug(pts.farm.x + 11, pts.farm.z + 1, { mission: true }),
              g.actors.spawnThug(pts.farm.x - 7, pts.farm.z + 9, { mission: true }),
              g.actors.spawnThug(pts.farm.x + 8, pts.farm.z + 10, { gun: true, mission: true }),
              g.actors.spawnThug(pts.farm.x - 14, pts.farm.z - 4, { mission: true }),
            ];
            g.ui.toast('Silas: "Briar County is mine, Vega. Come get it."', 'bad');
          },
        },
        { type: 'goto', ...pts.safehouse, r: 3.4, label: 'Head home to Vega Street and close the ledger' },
      ];
    },
    reward: 2500,
  },
];

export class MissionSystem {
  constructor(game) {
    this.game = game;
    this.active = null;
    this.storyIndex = 0;
    this.contact = null;
    this.contactLabel = '';
    this.marker = null;
    this.objective = '';
    this.failT = 0;
    this.pending = null;
    this.cooldown = 0;
    this.totalSteps = 0;
  }

  reset(storyIndex = 0, showContact = true) {
    this.abort(true);
    this.storyIndex = storyIndex;
    this.contact = null;
    this.pending = null;
    this.failT = 0;
    if (showContact) this._showContact();
    else this._clearMarker();
  }

  _clearMarker() {
    this.marker = null;
    this.game.effects.setMarker(null);
    this.game.ui.setObjective(null);
  }

  _showContact() {
    const g = this.game;
    this.active = null;
    this.objective = '';
    if (this.storyIndex >= STORY_MISSIONS.length) {
      this.contact = null;
      this._clearMarker();
      return;
    }
    const def = STORY_MISSIONS[this.storyIndex];
    const c = def.contact(g);
    this.contact = { x: c.x, z: c.z, label: c.label, def };
    this.marker = { x: c.x, z: c.z, r: 2.4, color: GOLD, label: 'Mission contact' };
    g.effects.setMarker(this.contact, { color: GOLD, radius: 2.4, contact: true });
    g.ui.setObjective({ tag: 'STORY · MISSION ' + (this.storyIndex + 1) + ' OF ' + STORY_MISSIONS.length, title: def.title, text: 'Meet ' + c.label, dist: true });
  }

  startMission(def) {
    const g = this.game;
    this.contact = null;
    this.active = { def, stepIndex: -1, step: null, data: {}, stepT: 0, timer: 0, collected: [], thugs: [], finished: false };
    this.totalSteps = def.steps(g).length;
    g.audio.success();
    g.ui.banner('MISSION STARTED', def.title, def.brief, 'gold');
    this._nextStep();
  }

  _nextStep() {
    const g = this.game, m = this.active;
    m.stepIndex++;
    const steps = m.def.steps(g);
    if (m.stepIndex >= steps.length) { this._completeMission(); return; }
    const st = steps[m.stepIndex];
    // m.data persists across the steps of one mission (e.g. the cargo van id
    // chosen in getVehicle is needed again by the following driveTo step).
    m.step = st; m.stepT = 0; m.thugs = []; m.collected = [];
    m.timer = st.time || 0;
    g.audio.pickup('chime');
    if (st.onStart) st.onStart(m);
    if (st.type === 'driveTo' && m.data.vehicleId) {
      const v = g.vehicles.byId.get(m.data.vehicleId);
      if (v) m.data.vehicleHp = v.maxHp;
    }
    if (st.type === 'kill' && st.spawns) {
      m.thugs = st.spawns(g).map((s) => g.actors.spawnThug(s.x, s.z, { ...s, mission: true })).filter(Boolean);
    }
    this._refreshMarker();
    this._refreshObjective();
  }

  _refreshMarker() {
    const g = this.game, m = this.active;
    if (!m) return;
    const st = m.step;
    let mk = null;
    if (st.type === 'goto') mk = { x: st.x, z: st.z, r: st.r || 2.6, color: st.color || GOLD };
    else if (st.type === 'driveTo') { const t = st.target(); mk = { x: t.x, z: t.z, r: t.r || 5, color: st.color || 0x4fd18b }; }
    else if (st.type === 'collect') {
      for (let i = 0; i < st.points.length; i++) if (!m.collected[i]) { const p = st.points[i]; mk = { x: p.x, z: p.z, r: p.r || 2.4, color: st.color || YELLOW }; break; }
    } else if (st.type === 'getVehicle') {
      const v = g.vehicles.byId.get(m.data.vehicleId);
      if (v) mk = { x: v.x, z: v.z, r: 2.6, color: 0x4fd18b };
    } else if (st.type === 'kill') {
      const alive = m.thugs.find((a) => !a.dead && !a.removed);
      if (alive) mk = { x: alive.x, z: alive.z, r: 1.8, color: RED, tall: false };
    } else if (st.type === 'custom' && st.marker) mk = st.marker(g, m);
    if (mk) {
      const prev = this.marker;
      const changed = !prev || Math.abs(prev.x - mk.x) > 0.4 || Math.abs(prev.z - mk.z) > 0.4 || prev.color !== mk.color;
      this.marker = { ...mk, label: st.label };
      if (changed) g.effects.setMarker({ x: mk.x, z: mk.z }, { color: mk.color, radius: mk.r, tall: mk.tall !== false });
    } else if (st.type !== 'kill' && st.type !== 'escape') {
      this.marker = null; g.effects.setMarker(null);
    } else this.marker = null;
  }

  _refreshObjective() {
    const g = this.game, m = this.active;
    if (!m) return;
    const st = m.step;
    let text = st.label || '';
    if (st.type === 'collect') text = `${st.label} (${m.collected.filter(Boolean).length}/${st.points.length})`;
    if (st.type === 'kill') {
      const alive = m.thugs.filter((a) => !a.dead && !a.removed).length;
      text = `${st.label} — ${alive} left`;
    }
    this.objective = text;
    g.ui.setObjective({ tag: `MISSION ${this.storyIndex + 1}/${STORY_MISSIONS.length} · ${m.def.title}`, title: '', text, dist: !!this.marker, step: `${m.stepIndex + 1}/${this.totalSteps}` });
  }

  _completeStep() {
    const g = this.game, m = this.active;
    if (!m || m.finished) return;
    g.audio.pickup('cash');
    if (m.step.onDone) m.step.onDone(m);
    this._nextStep();
  }

  _completeMission() {
    const g = this.game, m = this.active;
    if (!m || m.finished) return;
    m.finished = true;
    const def = m.def;
    this.storyIndex = Math.max(this.storyIndex, STORY_MISSIONS.findIndex((d) => d.id === def.id) + 1);
    g.addMoney(def.reward, 'Mission reward');
    g.audio.success();
    const done = this.storyIndex >= STORY_MISSIONS.length;
    g.ui.bigtext('passed', done ? 'STORY COMPLETE' : 'MISSION PASSED', done ? 'Brickhaven is yours — free roam unlocked' : `${def.title} · ${fmtMoney(def.reward)}`, 3.4);
    if (done) g.ui.toast('Thanks for playing The Vega Ledger! Free roam is always open.', 'gold', 6000);
    g.actors.clearMissionActors();
    this.active = null;
    this.marker = null;
    this.objective = '';
    g.effects.setMarker(null);
    g.ui.setObjective(null);
    this.cooldown = 3.6;
    g.onStoryProgress(this.storyIndex);
    g.saveGame(true);
  }

  fail(reason = 'Mission failed') {
    const g = this.game, m = this.active;
    if (!m || m.finished || this.pending) return;
    m.finished = true;
    g.audio.fail();
    g.ui.banner('MISSION FAILED', m.def.title, reason, 'fail');
    this.pending = { def: m.def, t: 3.2 };
    this._clearTransient();
    this.active = null;
    this.marker = null;
    g.effects.setMarker(null);
    g.ui.setObjective(null);
  }

  _clearTransient() {
    const g = this.game;
    if (g.player.inVehicle && g.player.inVehicle.kind !== 'parked') g.exitVehicle(true);
    g.actors.clearMissionActors();
    g.actors.clearFaction('cop');
    g.vehicles.clearTransient();
    g.setWanted(0, true);
  }

  abort(silent = false) {
    if (this.active && !silent) this._clearTransient();
    this.active = null;
    this.pending = null;
    this.marker = null;
  }

  onActorKilled(actor, src) {
    const m = this.active;
    if (!m) return;
    if (m.step && m.step.type === 'kill' && actor.missionActor) {
      // handled in update via remaining count
    }
  }

  onPlayerDeath() {
    if (this.active) this.fail('You were taken out');
  }

  update(dt) {
    const g = this.game, p = g.player;
    if (this.cooldown > 0) {
      this.cooldown -= dt;
      if (this.cooldown <= 0 && !this.active && !this.pending && g.mode === 'story') this._showContact();
    }
    if (this.pending) {
      this.pending.t -= dt;
      if (this.pending.t <= 0) {
        const def = this.pending.def;
        this.pending = null;
        if (g.state === 'playing' && g.mode === 'story') {
          const idx = STORY_MISSIONS.findIndex((d) => d.id === def.id);
          this.storyIndex = Math.max(0, Math.min(this.storyIndex, idx));
          this._showContact();
        }
      }
      return;
    }
    if (!this.active) {
      // contact trigger
      if (this.contact && this.storyIndex < STORY_MISSIONS.length && g.state === 'playing') {
        const d = Math.hypot(p.x - this.contact.x, p.z - this.contact.z);
        if (d < 2.4) {
          const def = STORY_MISSIONS[this.storyIndex];
          if (def && def.id === this.contact.def.id) this.startMission(def);
        }
      }
      return;
    }
    const m = this.active, st = m.step;
    if (!st) return;
    m.stepT += dt;
    // mission timer
    if (m.timer > 0) {
      m.timer -= dt;
      g.ui.setTimer(Math.max(0, m.timer));
      if (m.timer <= 0) { g.ui.setTimer(null); this.fail('Out of time'); return; }
    } else g.ui.setTimer(null);

    // vehicle failure checks
    if (m.def.failOnVehicleLost && m.data.vehicleId) {
      const vid = m.data.vehicleId;
      const exists = g.vehicles.byId.get(vid) && !g.vehicles.byId.get(vid).dead;
      if (!exists) { this.fail('The cargo van was destroyed'); return; }
    }

    let done = false;
    const distP = (x, z) => Math.hypot(p.x - x, p.z - z);
    switch (st.type) {
      case 'goto': {
        if (distP(st.x, st.z) < (st.r || 2.6)) {
          if (st.byVehicle && !p.inVehicle) break;
          if (st.onFoot && p.inVehicle) break;
          done = true;
        }
        break;
      }
      case 'collect': {
        for (let i = 0; i < st.points.length; i++) {
          if (m.collected[i]) continue;
          const pt = st.points[i];
          if (distP(pt.x, pt.z) < (pt.r || 2.4)) {
            m.collected[i] = true;
            g.audio.cash();
            g.effects.burst(pt.x, 1.2, pt.z, { count: 10, color: 0xffd257, speed: 4, life: 0.5, size: 0.8 });
            g.ui.toast(`${pt.label}: envelope collected (${m.collected.filter(Boolean).length}/${st.points.length})`, 'gold');
            this._refreshMarker();
            break;
          }
        }
        done = m.collected.filter(Boolean).length === st.points.length;
        break;
      }
      case 'getVehicle': {
        const v = g.vehicles.byId.get(m.data.vehicleId);
        if (!v || v.dead) { this.fail('The Hauler Van was destroyed'); return; }
        this._refreshMarker();
        if (p.inVehicle === v) done = true;
        break;
      }
      case 'driveTo': {
        const t = st.target();
        // keep marker on the van if the player wandered off; otherwise on the destination
        if (m.data.vehicleId && p.inVehicle && p.inVehicle.id === m.data.vehicleId) {
          if (distP(t.x, t.z) < (t.r || 5)) done = true;
        }
        break;
      }
      case 'kill': {
        const alive = m.thugs.filter((a) => !a.dead && !a.removed).length;
        this._refreshMarker();
        done = alive === 0 && m.stepT > 0.4;
        break;
      }
      case 'escape': {
        if (g.wanted === 0) done = true;
        break;
      }
      case 'custom': {
        if (st.marker) this._refreshMarker();
        done = !!st.update(dt, g, m);
        break;
      }
      default: done = true;
    }
    if (done) { g.ui.setTimer(null); this._completeStep(); return; }
    // keep dynamic objective text fresh
    if (st.type === 'kill' || st.type === 'collect') {
      const alive = m.thugs.filter((a) => !a.dead && !a.removed).length;
      if (st.type === 'kill') g.ui.setObjective({ tag: `MISSION ${this.storyIndex + 1}/${STORY_MISSIONS.length} · ${m.def.title}`, title: '', text: `${st.label} — ${alive} left`, dist: !!this.marker, step: `${m.stepIndex + 1}/${this.totalSteps}` });
      else {
        const text = `${st.label} (${m.collected.filter(Boolean).length}/${st.points.length})`;
        if (this.objective !== text) { this.objective = text; g.ui.setObjective({ tag: `MISSION ${this.storyIndex + 1}/${STORY_MISSIONS.length} · ${m.def.title}`, title: '', text, dist: !!this.marker, step: `${m.stepIndex + 1}/${this.totalSteps}` }); }
      }
    }
  }
}
