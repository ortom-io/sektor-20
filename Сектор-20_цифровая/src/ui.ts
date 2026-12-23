import { GameEngine } from './engine';
import { AudioManager } from './audio';
import { BoardScene, PreviewAction } from './boardScene';
import {
  MAX_BIOMASS,
  MAX_MINES,
  MAX_ROUNDS,
  MAX_SPAWNS_PER_TURN,
  MAX_TURRETS,
  ROCKET_FUEL_TARGET,
  ROLE_HINT_CARDS,
  RULES_HTML,
  SWARM_KINDS_ORDER,
  SWARM_RUSH_COST,
  SWARM_UNITS,
  canDefenderBuyMine,
  canDefenderBuyTurret,
  canDefenderSapper,
  canDefenderShoot,
  canLogistDismantleBack,
  canLogistDismantleStay,
  canLogistFuelRocket,
  canLogistInvestChasm,
  canLogistMove1,
  canLogistMove2,
  canLogistUpgradePower,
  canOverseerRush,
  canOverseerSpawn,
  formatCoord,
  getActiveChasmAt,
  getBaseZoneCells,
  getBiomassIncome,
  getChasmAhead,
  getEmptyBaseZoneCoords,
  getMinesInBaseZone,
  getShootableBugs,
  getSpawnPointCell,
  getZoneBandForCell,
  isInBaseZone,
} from './rules';
import { BoardGameState, LaneId, RoleId, SwarmKind, VisualEvent } from './types';

const DICE_PIPS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72],
  ],
  3: [
    [28, 28],
    [50, 50],
    [72, 72],
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76],
  ],
};

function renderDiceFaceSvg(face: number | null, pipColor = '#0f172a'): string {
  if (face === null || face < 1 || face > 6) {
    return `<span style="font-family:SteelMono,monospace;font-size:20px;color:#334155">D6</span>`;
  }
  const pips = DICE_PIPS[face]
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="10.5" fill="${pipColor}" />`)
    .join('');
  return `<svg viewBox="0 0 100 100" class="dice-svg" aria-label="D6 ${face}">${pips}</svg>`;
}

type DefenderSubMode =
  | { type: 'none' }
  | { type: 'buy_mine_pick_old' }
  | { type: 'buy_mine_place'; relocateMineId?: number }
  | { type: 'shoot_pick' }
  | { type: 'sapper_pick_old' }
  | { type: 'sapper_place'; relocateMineId?: number };

export class HudController {
  private root: HTMLElement;
  private engine: GameEngine;
  private audio: AudioManager;
  private scene: BoardScene;
  private onMuteChanged: (muted: boolean) => void;

  private showRulesModal = false;
  private showRoleCardsModal = false;
  private hintCollapsed = false;
  private selectedHintRole: RoleId = 'logist';
  private lastActiveRole: RoleId = 'logist';
  private pendingHudPulses: { id: string; cls: string }[] = [];
  private chasmBuildOpen = false;
  private defenderMode: DefenderSubMode = { type: 'none' };

  private diceRolling = false;
  private diceTickFace = 1;
  private diceTimer: number | null = null;
  private diceCycleInterval: number | null = null;

  constructor(
    root: HTMLElement,
    engine: GameEngine,
    audio: AudioManager,
    scene: BoardScene,
    onMuteChanged: (muted: boolean) => void
  ) {
    this.root = root;
    this.engine = engine;
    this.audio = audio;
    this.scene = scene;
    this.onMuteChanged = onMuteChanged;
    this.selectedHintRole = engine.state.activeRole;
    this.lastActiveRole = engine.state.activeRole;

    this.engine.on('visualEvent', (ev: VisualEvent) => {
      this.queueHudPulseForEvent(ev);
    });

    this.engine.on('stateChanged', () => {
      this.clearDiceTimers();
      this.chasmBuildOpen = false;
      this.defenderMode = { type: 'none' };
      if (this.engine.state.activeRole !== this.lastActiveRole) {
        this.lastActiveRole = this.engine.state.activeRole;
        this.selectedHintRole = this.engine.state.activeRole;
      }
      this.syncScenePickMode();
      this.render();
      this.flushHudPulses();
    });
    this.render();
  }

  private queueHudPulseForEvent(ev: VisualEvent): void {
    switch (ev.type) {
      case 'partGain':
        this.pendingHudPulses.push({ id: 'hud-parts-box', cls: 'hud-pulse-gold' });
        break;
      case 'powerUp':
        this.pendingHudPulses.push({ id: 'hud-power-track', cls: 'hud-pulse-cyan' });
        break;
      case 'powerHit':
        this.pendingHudPulses.push({ id: 'hud-power-track', cls: 'hud-pulse-danger' });
        break;
      case 'rocketFuel':
        this.pendingHudPulses.push({ id: 'hud-fuel-badge', cls: 'hud-pulse-green' });
        break;
      case 'turretBuilt':
        this.pendingHudPulses.push({ id: 'hud-turrets-box', cls: 'hud-pulse-green' });
        break;
      case 'turretBlock':
        this.pendingHudPulses.push({ id: 'hud-turrets-box', cls: 'hud-pulse-cyan' });
        break;
      case 'biomassGain':
      case 'swarmRush':
        this.pendingHudPulses.push({ id: 'hud-bio-track', cls: 'hud-pulse-swarm' });
        break;
      case 'baseRollback':
        this.pendingHudPulses.push({ id: 'hud-base-card', cls: 'hud-pulse-danger' });
        break;
    }
  }

  private flushHudPulses(): void {
    if (this.pendingHudPulses.length === 0) return;
    const pulses = this.pendingHudPulses.splice(0, this.pendingHudPulses.length);
    for (const p of pulses) {
      const el = document.getElementById(p.id);
      if (!el) continue;
      el.classList.remove(p.cls);
      void el.offsetWidth;
      el.classList.add(p.cls);
    }
  }

  private clearDiceTimers(): void {
    if (this.diceTimer !== null) {
      window.clearTimeout(this.diceTimer);
      this.diceTimer = null;
    }
    if (this.diceCycleInterval !== null) {
      window.clearInterval(this.diceCycleInterval);
      this.diceCycleInterval = null;
    }
    this.diceRolling = false;
  }

  private syncScenePickMode(): void {
    const m = this.defenderMode;
    if (m.type === 'buy_mine_place') {
      this.scene.setPickMode({
        type: 'mine_cell',
        onPick: (lane, pos) => {
          this.engine.doDefenderBuyMine(lane, pos, m.relocateMineId);
        },
      });
    } else if (m.type === 'sapper_place') {
      this.scene.setPickMode({
        type: 'mine_cell',
        onPick: (lane, pos) => {
          this.engine.doDefenderSapper(lane, pos, m.relocateMineId);
        },
      });
    } else if (m.type === 'shoot_pick') {
      this.scene.setPickMode({
        type: 'shoot_bug',
        onPick: (swarmId) => {
          this.engine.doDefenderShoot(swarmId);
        },
      });
    } else {
      this.scene.setPickMode({ type: 'none' });
    }
  }

  public toggleRules(): void {
    this.showRulesModal = !this.showRulesModal;
    if (this.showRulesModal) this.showRoleCardsModal = false;
    this.render();
  }

  public toggleRoleCards(role?: RoleId): void {
    if (role) {
      this.selectedHintRole = role;
      this.showRoleCardsModal = true;
    } else {
      this.showRoleCardsModal = !this.showRoleCardsModal;
      if (this.showRoleCardsModal) {
        this.selectedHintRole = this.engine.state.activeRole;
      }
    }
    if (this.showRoleCardsModal) this.showRulesModal = false;
    this.render();
  }

  public triggerDiceRoll(forcedRoll?: number): void {
    const st = this.engine.state;
    if (st.screen !== 'playing' || st.activeRole !== 'logist' || st.subPhase !== 'logist_dice' || this.diceRolling) {
      return;
    }
    this.audio.unlockAndStartBgm();
    if (forcedRoll !== undefined) {
      this.engine.rollLogistDice(forcedRoll);
      return;
    }

    this.diceRolling = true;
    this.diceTickFace = 1 + Math.floor(Math.random() * 6);
    this.scene.startDiceRollVisual();
    this.render();

    this.diceCycleInterval = window.setInterval(() => {
      this.diceTickFace = 1 + ((this.diceTickFace + Math.floor(Math.random() * 4)) % 6);
      const box = document.getElementById('dice-box-el');
      if (box) {
        box.innerHTML = renderDiceFaceSvg(this.diceTickFace, '#b45309');
      }
    }, 68);

    this.diceTimer = window.setTimeout(() => {
      this.clearDiceTimers();
      this.engine.rollLogistDice();
    }, 480);
  }

  public render(): void {
    const st = this.engine.state;
    if (st.screen === 'title') {
      this.root.innerHTML = `
        ${this.renderTitleOverlay()}
        ${this.showRulesModal ? this.renderRulesModal() : ''}
        ${this.showRoleCardsModal ? this.renderRoleCardsModal(st) : ''}
      `;
      this.bindEvents();
      return;
    }

    const bzCells = getBaseZoneCells(st.basePos);
    const bzTxt =
      bzCells.length > 0 ? `кл. ${bzCells[0]}–${bzCells[bzCells.length - 1]}` : 'нет';
    const spCell = getSpawnPointCell(st.basePos);

    this.root.innerHTML = `
      ${this.renderTopBar(st)}
      <div class="hud-body">
        <div class="sidebar-left">
          ${this.renderBaseCard(st)}
          ${this.renderRadarCard(st)}
        </div>

        <div class="center-spacer">
          <div class="grid-banner ${st.activeRole === 'overseer' ? 'swarm-turn' : ''}">
            <span>🛡 Зона Базы: <b>${bzTxt}</b> • 🥚 Точка выпуска: <b>кл. ${spCell}</b> • Урон: Турель → Мощность → Откат −1</span>
          </div>
        </div>

        <div class="sidebar-right">
          ${this.renderSwarmCard(st)}
          ${this.renderRoleHintCard(st)}
          ${this.renderLogCard(st)}
        </div>

        ${this.renderCommandDock(st)}
      </div>

      ${st.screen === 'gameover' && st.result ? this.renderGameOverModal(st) : ''}
      ${this.showRulesModal ? this.renderRulesModal() : ''}
      ${this.showRoleCardsModal ? this.renderRoleCardsModal(st) : ''}
    `;

    this.bindEvents();
  }

  private renderTopBar(st: BoardGameState): string {
    const roles: { id: BoardGameState['activeRole']; label: string }[] = [
      { id: 'logist', label: '1. Логист' },
      { id: 'defender', label: '2. Защитник' },
      { id: 'overseer', label: '3. Повелитель Роя' },
    ];
    const roleIdx = roles.findIndex((r) => r.id === st.activeRole);
    const stepperHtml = roles
      .map((r, idx) => {
        const cls = idx === roleIdx ? (r.id === 'overseer' ? 'active swarm-active' : 'active') : idx < roleIdx ? 'done' : '';
        return `<div class="phase-pill ${cls}">${r.label}</div>`;
      })
      .join('');

    const roundCls = st.round >= 27 ? 'critical' : st.round >= 23 ? 'warn' : '';
    const roundIcon = st.round >= 27 ? '🔥 ' : st.round >= 23 ? '⚠️ ' : '';

    const fuelPips = [1, 2, 3, 4]
      .map((n) => `<span class="fuel-pip ${st.rocketFuel >= n ? 'filled' : ''}"></span>`)
      .join('');

    return `
      <header class="top-bar steel-plate hud-interactive">
        <div class="brand-group">
          <span class="brand-title">⚙ СЕКТОР 20</span>
          <span class="round-badge ${roundCls}" title="Таймер раундов: после ${MAX_ROUNDS}-го раунда побеждает Повелитель Роя">${roundIcon}Раунд ${st.round}/${MAX_ROUNDS}</span>
          <span id="hud-fuel-badge" class="fuel-badge ${st.rocketFuel > 0 ? 'charging' : ''}" title="Заправка Ракеты: в Шахте (кл. 20) при Мощности 4+ нужно 4/4">
            <span>🚀 Заправка</span>
            <span class="fuel-pips">${fuelPips}</span>
            <span>${st.rocketFuel}/${ROCKET_FUEL_TARGET}</span>
          </span>
        </div>
        <div class="phase-stepper">${stepperHtml}</div>
        <div class="top-actions">
          <button id="btn-overview" class="btn-steel btn-sm ${this.scene.overviewMode ? 'btn-brass' : ''}">
            ${this.scene.overviewMode ? '🔍 Фокус' : '🗺 Обзор'}
          </button>
          <button id="btn-role-cards" class="btn-steel btn-sm ${this.showRoleCardsModal ? 'btn-brass' : ''}" title="Подсказки для каждого участника [P]">📋 Памятка</button>
          <button id="btn-rules" class="btn-steel btn-sm">❓ Правила</button>
          <button id="btn-mute" class="btn-steel btn-sm">${this.audio.muted ? '🔇' : '🔊'}</button>
          <button id="btn-restart-top" class="btn-steel btn-sm">↻ Заново</button>
        </div>
      </header>
    `;
  }

  private renderBaseCard(st: BoardGameState): string {
    const isEngTurn = st.screen === 'playing' && (st.activeRole === 'logist' || st.activeRole === 'defender');
    const activeCls =
      st.activeRole === 'logist' ? 'active-p1' : st.activeRole === 'defender' ? 'active-p2' : '';
    const turnBadge =
      st.activeRole === 'logist'
        ? `<span class="turn-tag">ЛОГИСТ</span>`
        : st.activeRole === 'defender'
        ? `<span class="turn-tag p2">ЗАЩИТНИК</span>`
        : '';

    let powerPips = '';
    for (let lvl = 0; lvl <= 6; lvl++) {
      const filled = lvl <= st.power;
      const current = lvl === st.power;
      const siloOk = lvl >= 4;
      const tileImg = lvl > 0 ? `<img src="assets/sprites/power_tile_${lvl}.png" alt="" />` : '';
      powerPips += `
        <div class="power-pip ${filled ? 'filled' : ''} ${current ? 'current' : ''} ${siloOk ? 'silo-ok' : ''}" title="Мощность ${lvl}${siloOk ? ' (нужна 4+ для Ракеты; апгрейд 1 Дет.)' : ' (уровни 1–3 стоят 0 Дет.)'}">
          ${tileImg}
          <span>${lvl}</span>
        </div>
      `;
    }

    const turretHtml = [0, 1, 2]
      .map((idx) => {
        const armed = idx < st.turrets;
        return `
          <div class="turret-slot-card ${armed ? 'armed' : 'empty'}">
            <img src="assets/sprites/${armed ? 'turret.png' : 'turret_slot.png'}" alt="" />
            <div class="turret-slot-caption">${armed ? 'Готова' : 'Пусто'}</div>
          </div>
        `;
      })
      .join('');

    const zoneMines = getMinesInBaseZone(st).length;

    return `
      <section id="hud-base-card" class="player-card steel-plate hud-interactive is-powered ${isEngTurn ? activeCls : ''}">
        <div class="player-header">
          <img class="player-avatar" src="assets/sprites/${st.activeRole === 'defender' ? 'engineer_2.png' : 'engineer_1.png'}" alt="Инженеры" />
          <div class="player-meta">
            <div class="player-name-row">
              <span class="player-name">База Инженеров</span>
              ${turnBadge}
            </div>
            <div class="player-pos-line">
              Позиция: <b style="color:#fbbf24">Кл. ${st.basePos}/20</b> • ${st.basePos === 20 ? 'Шахта (+3Д)' : 'Дорожка (+1Д)'}
            </div>
          </div>
        </div>

        <div class="section-label">
          <span>Мощность Завода</span>
          <span style="color:#e2e8f0">${st.power}/6 ${st.power >= 4 ? '✓ Ракета 4+' : '(нужно 4+)'}</span>
        </div>
        <div id="hud-power-track" class="power-track">${powerPips}</div>

        <div class="resources-row-base">
          <div id="hud-parts-box" class="parts-box">
            <img class="parts-box-bg" src="assets/sprites/warehouse.png" alt="" />
            <div class="section-label" style="font-size:9.5px">Детали</div>
            <div class="parts-val-row">
              <img class="parts-icon" src="assets/sprites/part_token.png" alt="" />
              <span class="parts-num">${st.parts}</span>
            </div>
          </div>
          <div id="hud-turrets-box" class="turret-slots-3">${turretHtml}</div>
        </div>

        <div class="mine-status-bar">
          <span>💣 Мины на поле: <b>${st.mines.length}/${MAX_MINES}</b></span>
          <span>В Зоне: <b>${zoneMines}</b></span>
        </div>
      </section>
    `;
  }

  private renderSwarmCard(st: BoardGameState): string {
    const isSwarmTurn = st.screen === 'playing' && st.activeRole === 'overseer';
    const bioIncome = getBiomassIncome(st.basePos);

    let bioPips = '';
    for (let i = 1; i <= MAX_BIOMASS; i++) {
      bioPips += `<div class="bio-pip ${i <= st.biomass ? 'filled' : ''}">${i}</div>`;
    }

    const counts = {
      roevik: st.swarms.filter((s) => s.kind === 'roevik').length,
      plevaka: st.swarms.filter((s) => s.kind === 'plevaka').length,
      begemot: st.swarms.filter((s) => s.kind === 'begemot').length,
    };

    return `
      <section class="player-card steel-plate hud-interactive swarm-card ${isSwarmTurn ? 'active-swarm' : ''}">
        <div class="player-header">
          <img class="player-avatar" src="assets/sprites/swarm_brute.png" alt="Повелитель Роя" />
          <div class="player-meta">
            <div class="player-name-row">
              <span class="player-name" style="color:#f5d0fe">Повелитель Роя</span>
              ${isSwarmTurn ? `<span class="turn-tag swarm-tag">ХОД РОЯ</span>` : ''}
            </div>
            <div class="player-pos-line">
              Доход на кл. ${st.basePos}: <b style="color:#d8b4fe">+${bioIncome} Био</b> • Жуков: <b>${st.swarms.length}</b>
            </div>
          </div>
        </div>

        <div class="section-label">
          <span>Биомасса (макс. ${MAX_BIOMASS})</span>
          <span style="color:#f5d0fe">${st.biomass}/${MAX_BIOMASS}</span>
        </div>
        <div id="hud-bio-track" class="bio-track">${bioPips}</div>

        <div class="swarm-roster">
          <div class="roster-chip" title="${SWARM_UNITS.roevik.desc}">
            <img src="assets/sprites/swarm.png" alt="" />
            <div><b>Роевик</b> <span>2Б • +3</span></div>
            <span class="roster-cnt">${counts.roevik}</span>
          </div>
          <div class="roster-chip" title="${SWARM_UNITS.plevaka.desc}">
            <img src="assets/sprites/swarm_acid.png" alt="" />
            <div><b>Плевака</b> <span>3Б • +2</span></div>
            <span class="roster-cnt">${counts.plevaka}</span>
          </div>
          <div class="roster-chip" title="${SWARM_UNITS.begemot.desc}">
            <img src="assets/sprites/swarm_brute.png" alt="" />
            <div><b>Бегемот</b> <span>5Б • 2HP</span></div>
            <span class="roster-cnt">${counts.begemot}</span>
          </div>
        </div>
      </section>
    `;
  }

  private renderRoleHintCard(st: BoardGameState): string {
    const roles: RoleId[] = ['logist', 'defender', 'overseer'];
    const card = ROLE_HINT_CARDS[this.selectedHintRole];
    const tabsHtml = roles
      .map((r) => {
        const c = ROLE_HINT_CARDS[r];
        const isSel = r === this.selectedHintRole;
        const isLive = st.screen === 'playing' && st.activeRole === r;
        return `
          <button class="role-tab-btn tab-${r} ${isSel ? 'active' : ''}" data-hint-role="${r}" title="Памятка: ${c.title}">
            ${isLive ? '<span class="role-live-dot"></span>' : ''}
            <span>${c.icon} ${c.shortLabel}</span>
          </button>
        `;
      })
      .join('');

    const sectionsHtml = card.sections
      .map(
        (sec) => `
        <div>
          <div class="role-hint-sec-title">${sec.heading}</div>
          <ul class="role-hint-list">
            ${sec.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `
      )
      .join('');

    return `
      <section class="role-hint-card steel-plate hud-interactive accent-${card.accent}">
        <div class="role-hint-top">
          <div class="role-hint-tabs">${tabsHtml}</div>
          <div class="role-hint-ctrls">
            <button id="btn-hint-expand" class="role-ctrl-btn" title="Открыть крупную карточку роли">⤢</button>
            <button id="btn-hint-collapse" class="role-ctrl-btn" title="${this.hintCollapsed ? 'Развернуть памятку' : 'Свернуть памятку'}">${this.hintCollapsed ? '+' : '−'}</button>
          </div>
        </div>
        ${
          this.hintCollapsed
            ? ''
            : `
          <div class="role-hint-body">
            <div class="role-hint-goal"><b>Цель:</b> ${card.goal}</div>
            ${sectionsHtml}
            <div class="role-hint-tip">💡 ${card.tip}</div>
          </div>
        `
        }
      </section>
    `;
  }

  private renderRadarCard(st: BoardGameState): string {
    const spCell = getSpawnPointCell(st.basePos);
    let rows = '';
    for (let c = 20; c >= 0; c--) {
      const z = getZoneBandForCell(c);
      const isBase = st.basePos === c;
      const inBz = isInBaseZone(st.basePos, c);
      const isSp = spCell === c;
      const ch = getActiveChasmAt(st, c);
      const minesHere = st.mines.filter((m) => m.pos === c);
      const bugsL = st.swarms.filter((s) => s.lane === 0 && s.pos === c);
      const bugsR = st.swarms.filter((s) => s.lane === 1 && s.pos === c);

      let tokens = '';
      if (isBase) tokens += `<span class="tok-dot tok-p1">БАЗА</span>`;
      if (ch) tokens += `<span class="tok-dot tok-chasm">ОБР ${ch.invested}/${ch.cost}</span>`;
      if (minesHere.length > 0) {
        const mLbl = minesHere.map((m) => (m.lane === 0 ? 'Л' : 'П')).join('');
        tokens += `<span class="tok-dot tok-mine">💣${mLbl}</span>`;
      }
      if (bugsL.length > 0) tokens += `<span class="tok-dot tok-swarm">Л×${bugsL.length}</span>`;
      if (bugsR.length > 0) tokens += `<span class="tok-dot tok-swarm">П×${bugsR.length}</span>`;

      const rowCls = [
        'radar-row',
        ch ? 'has-chasm' : '',
        inBz ? 'in-bz' : '',
        isSp ? 'is-sp' : '',
      ]
        .filter(Boolean)
        .join(' ');

      const secLbl = c === 20 ? 'Шахта (+6Б)' : isSp ? 'Точка вып.' : inBz ? 'Зона Базы' : `+${z.bioIncome} Био`;

      rows += `
        <div class="${rowCls}" data-radar-cell="${c}" style="border-left-color:${z.color}">
          <span class="radar-num">${c}</span>
          <span class="radar-sec">${secLbl}</span>
          <span class="radar-tokens">${tokens}</span>
        </div>
      `;
    }

    return `
      <section class="radar-card steel-plate hud-interactive">
        <div class="section-label">
          <span>Карта трека (0–20)</span>
          <span style="font-size:9.5px">Клик — камера</span>
        </div>
        <div class="radar-list">${rows}</div>
      </section>
    `;
  }

  private renderLogCard(st: BoardGameState): string {
    const items = st.logs
      .map(
        (l) => `
        <div class="log-item ${l.tone}">
          <span style="opacity:0.65;font-family:SteelMono,monospace;font-size:10px">[Р${l.round}]</span> ${l.text}
        </div>
      `
      )
      .join('');
    return `
      <section class="log-card steel-plate hud-interactive">
        <div class="section-label">
          <span>Журнал раунда</span>
          <span>Мины: ${st.mines.length} • Рой: ${st.swarms.length}</span>
        </div>
        <div class="log-list">${items}</div>
      </section>
    `;
  }

  private renderLogistOddsStrip(st: BoardGameState): string {
    const base = st.basePos === 20 ? 3 : 1;
    const pills: string[] = [];
    for (let n = 1; n <= 6; n++) {
      const bonus = n <= st.power;
      const total = base + (bonus ? 1 : 0);
      pills.push(
        `<div class="odds-pip ${bonus ? 'is-part' : ''}" title="Грань ${n}: +${total} Дет."><b>${n}</b><span>+${total}Д</span></div>`
      );
    }
    return `<div class="dice-odds-strip">${pills.join('')}</div>`;
  }

  private renderCommandDock(st: BoardGameState): string {
    // 1. LOGIST — DICE ROLL
    if (st.activeRole === 'logist' && st.subPhase === 'logist_dice') {
      const faceToShow = this.diceRolling ? this.diceTickFace : null;
      const diceHtml = renderDiceFaceSvg(faceToShow, this.diceRolling ? '#b45309' : '#0f172a');
      const baseInc = st.basePos === 20 ? 3 : 1;
      const hint = `Доход: <b>+${baseInc} Дет.</b>${
        st.power > 0 ? ` (+1 Дет., если на D6 выпадет <b>1–${st.power}</b>)` : ' (при Мощности 0 бонуса D6 нет)'
      }`;

      return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title">⚙ Ход 1: Логист — Шаг 1. Доход (D6)</span>
            <span class="cmd-sub">${hint}</span>
          </div>
          <div class="phase1-row">
            <div id="dice-box-el" class="dice-box ${this.diceRolling ? 'rolling' : ''}">${diceHtml}</div>
            <div style="display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <button id="btn-roll-dice" class="btn-steel btn-brass" style="padding:8px 18px;font-size:13.5px" ${
                  this.diceRolling ? 'disabled' : ''
                }>
                  ${this.diceRolling ? '🎲 Крутим кубик...' : '🎲 Бросить кубик D6'}
                </button>
                <span style="font-size:11px;color:#94a3b8">[Пробел] или [Enter]</span>
              </div>
              ${this.renderLogistOddsStrip(st)}
            </div>
          </div>
        </section>
      `;
    }

    // 2. LOGIST — CHOOSE ONE ACTION
    if (st.activeRole === 'logist' && st.subPhase === 'logist_action') {
      const m1 = canLogistMove1(st);
      const m2 = canLogistMove2(st);
      const pwr = canLogistUpgradePower(st);
      const canStay = canLogistDismantleStay(st);
      const canBack = canLogistDismantleBack(st);
      const chasmAhead = getChasmAhead(st);
      const chasmCheck = canLogistInvestChasm(st);
      const rocketCheck = canLogistFuelRocket(st);

      let diceChip = '';
      if (st.lastDice) {
        const ld = st.lastDice;
        diceChip = `
          <div class="dice-result-chip ${ld.bonusPart ? 'outcome-part' : ''}">
            <div class="dice-mini">${renderDiceFaceSvg(ld.roll, ld.bonusPart ? '#166534' : '#0f172a')}</div>
            <span>[${ld.roll}] ${ld.summary}</span>
          </div>
        `;
      }

      const chasmBtn = chasmAhead
        ? `<button id="btn-log-chasm" data-preview="chasm" class="btn-steel btn-sm btn-brass" ${
            chasmCheck.allowed ? '' : 'disabled'
          } title="${chasmCheck.reason ?? `Вложить Детали в Обрыв (кл. ${chasmAhead.cell})`}">
            🧱 Обрыв (${chasmAhead.invested}/${chasmAhead.cost})
          </button>`
        : '';

      const rocketBtn =
        st.basePos === 20
          ? `<button id="btn-log-rocket" data-preview="rocket" class="btn-steel btn-sm btn-brass" ${
              rocketCheck.allowed ? '' : 'disabled'
            } title="${rocketCheck.reason ?? 'Заправить Ракету (+1 за 1 Деталь)'}">
              🚀 Ракета +1 (1Д) [${st.rocketFuel}/${ROCKET_FUEL_TARGET}]
            </button>`
          : '';

      let subPicker = '';
      if (this.chasmBuildOpen && chasmCheck.allowed && chasmCheck.chasm) {
        const ch = chasmCheck.chasm;
        const remaining = ch.cost - ch.invested;
        let btns = '';
        for (let amt = 1; amt <= chasmCheck.maxInvest; amt++) {
          const closes = amt >= remaining;
          btns += `<button class="btn-steel btn-sm ${closes ? 'btn-brass' : 'btn-teal'}" data-chasm-parts="${amt}">${
            closes ? `Убрать Обрыв + Шаг (${amt}Д)` : `${amt} Дет.`
          }</button>`;
        }
        subPicker = `
          <div class="sub-picker" style="border-color:#f97316">
            <span style="font-size:11px">Обрыв кл. ${ch.cell} (${ch.invested}/${ch.cost}, осталось ${remaining}Д):</span>
            ${btns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">Отмена</button>
          </div>
        `;
      }

      return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title">⚙ Ход 1: Логист — Шаг 2. Выберите ОДНО действие</span>
            ${diceChip}
          </div>
          <div class="phase2-groups">
            <div class="action-row">
              ${chasmBtn}
              ${rocketBtn}
              <button id="btn-log-move1" data-preview="move1" class="btn-steel btn-sm btn-teal" ${
                m1.allowed ? '' : 'disabled'
              } title="${m1.reason ?? `Продвинуть Базу на кл. ${m1.targetPos} (бесплатно)`}">
                ▶ Ехать +1 (0Д)
              </button>
              <button id="btn-log-move2" data-preview="move2" class="btn-steel btn-sm btn-brass" ${
                m2.allowed ? '' : 'disabled'
              } title="${m2.reason ?? `Продвинуть Базу на кл. ${m2.targetPos} (1 Деталь)`}">
                🔥 Ехать +2 (1Д)
              </button>
              <button id="btn-log-power" data-preview="power" class="btn-steel btn-sm btn-teal" ${
                pwr.allowed ? '' : 'disabled'
              } title="${pwr.reason ?? `Поднять Мощность до ${st.power + 1} (${pwr.cost} Дет.)`}">
                🔋 Завод +1 (${pwr.cost}Д)
              </button>
              <button id="btn-log-stay" data-preview="stay" class="btn-steel btn-sm" ${
                canStay ? '' : 'disabled'
              } title="${canStay ? 'Разборка на месте: +1 Деталь' : 'Разборка недоступна в Шахте (кл. 20)'}">
                🔧 Разборка (+1Д)
              </button>
              <button id="btn-log-back" data-preview="back" class="btn-steel btn-sm" ${
                canBack ? '' : 'disabled'
              } title="${canBack ? 'Отъехать на -1 клетку и взять +2 Детали' : 'Недоступно на кл. 0 или в Шахте'}">
                🔧 Спуск −1 (+2Д)
              </button>
            </div>
            ${subPicker}
          </div>
        </section>
      `;
    }

    // 3. DEFENDER TURN
    if (st.activeRole === 'defender' && st.subPhase === 'defender_turn') {
      const canTurret = canDefenderBuyTurret(st);
      const canMine = canDefenderBuyMine(st);
      const canShoot = canDefenderShoot(st);
      const sapper = canDefenderSapper(st);
      const noBasicPossible = !canShoot && !sapper.allowed;
      const canEndTurn = st.defenderActionDone || noBasicPossible;

      const sapperLabel =
        sapper.mode === 'free_new'
          ? '🔧 Сапёр: Новая Мина (0Д)'
          : sapper.mode === 'relocate_zone' || sapper.mode === 'relocate_old_for_free'
          ? '🔧 Сапёр: Переставить Мину (0Д)'
          : '🔧 Сапёр (0Д)';

      let subPicker = '';
      if (this.defenderMode.type === 'buy_mine_pick_old') {
        const mineBtns = st.mines
          .map(
            (m) =>
              `<button class="btn-steel btn-sm btn-brass" data-pick-old-mine="buy:${m.id}">Мина ${formatCoord(m.lane, m.pos)}</button>`
          )
          .join('');
        subPicker = `
          <div class="sub-picker">
            <span style="font-size:11px">На поле уже ${MAX_MINES} мины — выберите старую мину для перестановки (1Д):</span>
            ${mineBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">Отмена</button>
          </div>
        `;
      } else if (this.defenderMode.type === 'buy_mine_place' || this.defenderMode.type === 'sapper_place') {
        const isBuy = this.defenderMode.type === 'buy_mine_place';
        const coords = getEmptyBaseZoneCoords(st);
        const cellBtns = coords
          .map(
            (c) =>
              `<button class="btn-steel btn-sm btn-teal" data-place-mine="${c.lane}:${c.pos}">${formatCoord(c.lane, c.pos)}</button>`
          )
          .join('');
        subPicker = `
          <div class="sub-picker" style="border-color:#22c55e">
            <span style="font-size:11px">${isBuy ? 'Куда поставить Мину (1Д)' : 'Сапёр (0Д) — выберите клетку'} (или кликните на поле):</span>
            ${cellBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">Отмена</button>
          </div>
        `;
      } else if (this.defenderMode.type === 'sapper_pick_old') {
        const pool = getMinesInBaseZone(st).length > 0 ? getMinesInBaseZone(st) : st.mines;
        const mineBtns = pool
          .map(
            (m) =>
              `<button class="btn-steel btn-sm btn-brass" data-pick-old-mine="sapper:${m.id}">Мина ${formatCoord(m.lane, m.pos)}</button>`
          )
          .join('');
        subPicker = `
          <div class="sub-picker">
            <span style="font-size:11px">Сапёр (0Д): выберите Мину для перестановки:</span>
            ${mineBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">Отмена</button>
          </div>
        `;
      } else if (this.defenderMode.type === 'shoot_pick') {
        const bugs = getShootableBugs(st);
        const bugBtns = bugs
          .map((sw) => {
            const u = SWARM_UNITS[sw.kind];
            const hpTxt = sw.maxHp > 1 ? ` ${sw.hp}/${sw.maxHp}HP` : '';
            return `<button class="btn-steel btn-sm btn-danger" data-shoot-id="${sw.id}">${u.name}${hpTxt} (${formatCoord(sw.lane, sw.pos)})</button>`;
          })
          .join('');
        subPicker = `
          <div class="sub-picker" style="border-color:#38bdf8">
            <span style="font-size:11px">Выстрел (−1 HP) — выберите цель (или кликните жука на поле):</span>
            ${bugBtns}
            <button id="btn-cancel-sub" class="btn-steel btn-sm">Отмена</button>
          </div>
        `;
      }

      return `
        <section class="command-dock steel-plate hud-interactive">
          <div class="hazard-bar"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#7dd3fc">🛡 Ход 2: Защитник — Покупки и 1 базовое действие</span>
            <button id="btn-end-defender" class="btn-steel btn-sm ${canEndTurn ? 'btn-brass' : ''}" title="Передать ход Повелителю Роя">
              ${st.defenderActionDone ? '▶ Далее: Ход Роя →' : noBasicPossible ? '▶ Передать ход Рою →' : '▶ Пропустить и передать Рою →'}
            </button>
          </div>
          <div class="phase2-groups">
            <div class="action-row">
              <span class="row-tag">Покупки:</span>
              <button id="btn-def-turret" class="btn-steel btn-sm btn-teal" ${
                canTurret ? '' : 'disabled'
              } title="Купить Турель на Базу за 1 Деталь (макс. ${MAX_TURRETS})">
                🛡 Турель (1Д) [${st.turrets}/${MAX_TURRETS}]
              </button>
              <button id="btn-def-mine" class="btn-steel btn-sm btn-brass" ${
                canMine ? '' : 'disabled'
              } title="Купить Мину за 1 Деталь и поставить в Зоне Базы (макс. ${MAX_MINES})">
                💣 Мина (1Д) [${st.mines.length}/${MAX_MINES}]
              </button>
              <span style="font-size:11px;color:#94a3b8;margin-left:4px">Общие Детали: <b style="color:#fbbf24">${st.parts}</b></span>
            </div>
            <div class="action-row">
              <span class="row-tag">${st.defenderActionDone ? '✓ Сделано:' : 'Базовое:'}</span>
              <button id="btn-def-shoot" class="btn-steel btn-sm btn-danger" ${
                canShoot ? '' : 'disabled'
              } title="1 урон любому жуку в Зоне Базы или на самой Базе (0 Дет.)">
                🎯 Выстрел (0Д)
              </button>
              <button id="btn-def-sapper" class="btn-steel btn-sm btn-teal" ${
                sapper.allowed ? '' : 'disabled'
              } title="${sapper.reason ?? 'Переставить 1 Мину в Зоне Базы или поставить новую за 0 Дет. при 0 мин в зоне'}">
                ${sapperLabel}
              </button>
            </div>
            ${subPicker}
          </div>
        </section>
      `;
    }

    // 4. OVERSEER — SPAWN
    if (st.activeRole === 'overseer' && st.subPhase === 'overseer_spawn') {
      const spCell = getSpawnPointCell(st.basePos);
      const unitRows = SWARM_KINDS_ORDER.map((kind) => {
        const u = SWARM_UNITS[kind];
        const ok = canOverseerSpawn(st, kind);
        return `
          <div class="spawn-unit-pill">
            <span class="spawn-unit-name" title="${u.desc}"><b>${u.name}</b> (${u.cost}Б)</span>
            <button class="btn-steel btn-sm btn-swarm" data-spawn="${kind}:0" data-preview="spawn_l" ${ok ? '' : 'disabled'}>Л${spCell}</button>
            <button class="btn-steel btn-sm btn-swarm" data-spawn="${kind}:1" data-preview="spawn_r" ${ok ? '' : 'disabled'}>П${spCell}</button>
          </div>
        `;
      }).join('');

      return `
        <section class="command-dock steel-plate hud-interactive swarm-dock">
          <div class="hazard-bar swarm-hazard"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#e9d5ff">🦂 Ход 3: Повелитель Роя — Выпуск жуков (${st.spawnsThisTurn}/${MAX_SPAWNS_PER_TURN})</span>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="round-badge" style="border-color:#a855f7;color:#f5d0fe">🧬 Био: ${st.biomass}/${MAX_BIOMASS}</span>
              <button id="btn-over-to-move" class="btn-steel btn-sm btn-brass">▶ Далее: Движение →</button>
            </div>
          </div>
          <div class="spawn-row">
            ${unitRows}
          </div>
        </section>
      `;
    }

    // 5. OVERSEER — MOVE & RUSH
    if (st.activeRole === 'overseer' && st.subPhase === 'overseer_move') {
      const unmoved = st.swarms.filter((s) => !s.movedThisTurn);
      const canRush = canOverseerRush(st);

      const bugBtns = unmoved
        .map((sw) => {
          const u = SWARM_UNITS[sw.kind];
          const hpTxt = sw.maxHp > 1 ? ` ${sw.hp}/${sw.maxHp}HP` : '';
          return `<button class="btn-steel btn-sm btn-swarm" data-move-bug="${sw.id}" title="Двинуть первым (+${u.speed} кл.)">${u.shortName}${hpTxt} ${formatCoord(sw.lane, sw.pos)}</button>`;
        })
        .join('');

      return `
        <section class="command-dock steel-plate hud-interactive swarm-dock">
          <div class="hazard-bar swarm-hazard"></div>
          <div class="cmd-header">
            <span class="cmd-title" style="color:#e9d5ff">🦂 Повелитель Роя — Движение жуков (${st.swarms.length - unmoved.length}/${st.swarms.length})</span>
            <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
              <button id="btn-over-move-all" class="btn-steel btn-sm btn-teal" ${unmoved.length === 0 ? 'disabled' : ''}>
                🦂 Двигать всех (${unmoved.length})
              </button>
              <button id="btn-over-rush" class="btn-steel btn-sm btn-danger" ${canRush ? '' : 'disabled'} title="За ${SWARM_RUSH_COST} Био (1 раз за ход): ВСЕ жуки делают +1 шаг вверх">
                ⚡ Рывок Роя (${SWARM_RUSH_COST}Б)
              </button>
              <button id="btn-over-attack" class="btn-steel btn-sm btn-brass">
                ▶ Далее: Атака →
              </button>
            </div>
          </div>
          <div class="action-row">
            ${
              unmoved.length > 0
                ? `<span class="row-tag">Порядок:</span>${bugBtns}`
                : `<span class="cmd-sub">${
                    st.swarms.length === 0
                      ? 'На поле нет жуков. Нажмите «Далее: Атака» для завершения раунда.'
                      : 'Все жуки передвинуты. Можно применить «Рывок Роя» (3 Био) или перейти к Атаке.'
                  }</span>`
            }
          </div>
        </section>
      `;
    }

    // 6. OVERSEER — ATTACK RESOLUTION
    return `
      <section class="command-dock steel-plate hud-interactive swarm-dock">
        <div class="hazard-bar swarm-hazard"></div>
        <div class="cmd-header">
          <span class="cmd-title" style="color:#fca5a5">💥 Атака Роя по Базе (кл. ${st.basePos})</span>
          <button id="btn-speedup" class="btn-steel btn-sm btn-brass">⏩ Ускорить</button>
        </div>
        <div class="cmd-sub">Сначала стреляют Плеваки из Зоны Базы, затем бьют Роевики и Бегемоты на клетке Базы...</div>
      </section>
    `;
  }

  private renderTitleOverlay(): string {
    return `
      <div class="modal-backdrop">
        <div class="title-card steel-plate">
          <div class="hazard-bar"></div>
          <div class="title-hero">
            <img src="assets/sprites/engineer_1.png" alt="Логист" />
            <div>
              <h1 class="title-h1">СЕКТОР 20</h1>
              <p class="title-sub">Выживание 2 против 1 • Инженеры против Роя • Команда «Периферия»</p>
            </div>
            <img src="assets/sprites/swarm_brute.png" alt="Повелитель Роя" />
          </div>
          <div class="title-summary">
            <p style="margin:0 0 6px 0"><b>Инженеры (Логист + Защитник):</b> проведите общую Базу от кл. 2 до <b>Шахты (кл. 20)</b> сквозь <b>3 Обрыва</b> (кл. 7, 12, 17), держите <b>Мощность 4+</b> и завершите <b>Заправку Ракеты 4/4</b> не позже <b>${MAX_ROUNDS}-го раунда</b>!</p>
            <p style="margin:0"><b>Повелитель Роя:</b> копите Биомассу, выпускайте <b>Роевиков</b>, <b>Плевак</b> и <b>Бегемотов</b>, пробивайте Мины и Турели — откатите Базу <b>ниже кл. 0</b> ИЛИ продержитесь все <b>${MAX_ROUNDS} раундов</b>!</p>
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button id="btn-start-game" class="btn-steel btn-brass" style="padding:11px 28px;font-size:15px">
              🚀 НАЧАТЬ ПАРТИЮ
            </button>
            <button id="btn-title-roles" class="btn-steel btn-teal" style="padding:11px 18px;font-size:14px">
              📋 ПАМЯТКИ РОЛЕЙ
            </button>
            <button id="btn-title-rules" class="btn-steel" style="padding:11px 18px;font-size:14px">
              ❓ ПРАВИЛА ИГРЫ
            </button>
          </div>
          <div class="hazard-bar"></div>
        </div>
      </div>
    `;
  }

  private renderGameOverModal(st: BoardGameState): string {
    const res = st.result!;
    const engWin = res.winner === 'engineers';

    return `
      <div class="modal-backdrop">
        <div class="title-card steel-plate">
          <div class="hazard-bar ${engWin ? '' : 'swarm-hazard'}"></div>
          <h2 class="title-h1" style="font-size:26px;color:${engWin ? '#4ade80' : '#f87171'}">${res.title}</h2>
          <p class="title-sub" style="font-size:13.5px;color:#f1f5f9">${res.reason}</p>
          <div class="round-badge" style="align-self:center">Финал на раунде: ${st.round} / ${MAX_ROUNDS} • Заправка: ${st.rocketFuel}/${ROCKET_FUEL_TARGET}</div>
          <div class="title-summary" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div>
              <b style="color:#fbbf24">Инженеры (База)</b><br/>
              Позиция: кл. ${st.basePos}/20<br/>
              Мощность: ${st.power}/6<br/>
              Детали: <b>${st.parts}</b> • Турели: ${st.turrets}/${MAX_TURRETS}
            </div>
            <div>
              <b style="color:#d8b4fe">Повелитель Роя</b><br/>
              Биомасса: ${st.biomass}/${MAX_BIOMASS}<br/>
              Жуков на поле: ${st.swarms.length}<br/>
              Мин на поле: ${st.mines.length}/${MAX_MINES}
            </div>
          </div>
          <div style="display:flex;gap:12px;justify-content:center">
            <button id="btn-play-again" class="btn-steel btn-brass" style="padding:11px 24px;font-size:14px">
              ↻ СЫГРАТЬ ЕЩЁ РАЗ
            </button>
          </div>
        </div>
      </div>
    `;
  }

  private renderRulesModal(): string {
    return `
      <div class="modal-backdrop" id="rules-backdrop">
        <div class="modal-card steel-plate">
          <div class="cmd-header">
            <span class="cmd-title" style="font-size:15.5px">📖 ПРАВИЛА: «СЕКТОР 20» • Команда «Периферия»</span>
            <button id="btn-close-rules" class="btn-steel btn-sm btn-brass">Закрыть ✕</button>
          </div>
          <div class="modal-scroll">${RULES_HTML}</div>
        </div>
      </div>
    `;
  }

  private renderRoleCardsModal(st: BoardGameState): string {
    const roles: RoleId[] = ['logist', 'defender', 'overseer'];
    const card = ROLE_HINT_CARDS[this.selectedHintRole];
    const tabsHtml = roles
      .map((r) => {
        const c = ROLE_HINT_CARDS[r];
        const isSel = r === this.selectedHintRole;
        const isLive = st.screen === 'playing' && st.activeRole === r;
        return `
          <button class="role-tab-btn tab-${r} ${isSel ? 'active' : ''}" data-hint-role="${r}">
            ${isLive ? '<span class="role-live-dot"></span>' : ''}
            <span>${c.icon} ${c.shortLabel}</span>
          </button>
        `;
      })
      .join('');

    const sectionsHtml = card.sections
      .map(
        (sec) => `
        <div>
          <div class="role-hint-sec-title">${sec.heading}</div>
          <ul class="role-hint-list">
            ${sec.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      `
      )
      .join('');

    const activeBadge =
      st.screen === 'playing' && st.activeRole === card.id
        ? `<span class="turn-tag ${card.id === 'defender' ? 'p2' : card.id === 'overseer' ? 'swarm-tag' : ''}">СЕЙЧАС ХОДИТ</span>`
        : '';

    return `
      <div class="modal-backdrop" id="role-cards-backdrop">
        <div class="modal-card steel-plate">
          <div class="cmd-header">
            <span class="cmd-title" style="font-size:15.5px">📋 ПАМЯТКА УЧАСТНИКА — «СЕКТОР 20» • Команда «Периферия»</span>
            <button id="btn-close-role-cards" class="btn-steel btn-sm btn-brass">Закрыть ✕</button>
          </div>
          <div class="role-modal-tabs">${tabsHtml}</div>
          <div class="modal-scroll">
            <div class="role-modal-sheet accent-${card.accent}">
              <div class="role-modal-header">
                <div>
                  <div class="role-modal-title">${card.icon} ${card.title}</div>
                  <div class="role-modal-sub">${card.subtitle}</div>
                </div>
                ${activeBadge}
              </div>
              <div class="role-hint-goal"><b>Цель:</b> ${card.goal}</div>
              ${sectionsHtml}
              <div class="role-hint-tip">💡 <b>Совет:</b> ${card.tip}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    const on = (id: string, fn: () => void) => {
      document.getElementById(id)?.addEventListener('click', () => {
        this.audio.unlockAndStartBgm();
        this.audio.play('sfx_click', 0.45);
        fn();
      });
    };

    on('btn-start-game', () => this.engine.startNewGame());
    on('btn-play-again', () => this.engine.startNewGame());
    on('btn-restart-top', () => this.engine.startNewGame());
    on('btn-title-rules', () => this.toggleRules());
    on('btn-title-roles', () => this.toggleRoleCards('logist'));
    on('btn-rules', () => this.toggleRules());
    on('btn-close-rules', () => this.toggleRules());
    on('btn-role-cards', () => this.toggleRoleCards());
    on('btn-close-role-cards', () => this.toggleRoleCards());
    on('btn-hint-expand', () => this.toggleRoleCards(this.selectedHintRole));
    on('btn-hint-collapse', () => {
      this.hintCollapsed = !this.hintCollapsed;
      this.render();
    });

    document.querySelectorAll<HTMLElement>('[data-hint-role]').forEach((el) => {
      el.addEventListener('click', () => {
        const r = el.dataset.hintRole as RoleId | undefined;
        if (!r) return;
        this.audio.unlockAndStartBgm();
        this.audio.play('sfx_click', 0.35);
        this.selectedHintRole = r;
        this.hintCollapsed = false;
        this.render();
      });
    });

    document.getElementById('rules-backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'rules-backdrop') {
        this.toggleRules();
      }
    });

    document.getElementById('role-cards-backdrop')?.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).id === 'role-cards-backdrop') {
        this.toggleRoleCards();
      }
    });

    on('btn-mute', () => {
      const m = this.audio.toggleMute();
      this.onMuteChanged(m);
      this.render();
    });

    on('btn-overview', () => {
      this.scene.toggleOverview();
      this.render();
    });

    // Logist controls
    on('btn-roll-dice', () => this.triggerDiceRoll());
    on('btn-log-move1', () => this.engine.doLogistMove1());
    on('btn-log-move2', () => this.engine.doLogistMove2());
    on('btn-log-power', () => this.engine.doLogistUpgradePower());
    on('btn-log-stay', () => this.engine.doLogistDismantleStay());
    on('btn-log-back', () => this.engine.doLogistDismantleBack());
    on('btn-log-rocket', () => this.engine.doLogistFuelRocket());
    on('btn-log-chasm', () => {
      const check = canLogistInvestChasm(this.engine.state);
      if (!check.allowed) return;
      if (check.maxInvest === 1) {
        this.engine.doLogistInvestChasm(1);
      } else {
        this.chasmBuildOpen = !this.chasmBuildOpen;
        this.render();
      }
    });

    document.querySelectorAll<HTMLElement>('[data-chasm-parts]').forEach((el) => {
      el.addEventListener('click', () => {
        const amt = Number(el.dataset.chasmParts || '1');
        this.audio.play('sfx_click', 0.45);
        this.engine.doLogistInvestChasm(amt);
      });
    });

    // Defender controls
    on('btn-def-turret', () => this.engine.doDefenderBuyTurret());
    on('btn-def-mine', () => {
      const st = this.engine.state;
      if (!canDefenderBuyMine(st)) return;
      if (st.mines.length >= MAX_MINES) {
        this.defenderMode =
          this.defenderMode.type === 'buy_mine_pick_old' ? { type: 'none' } : { type: 'buy_mine_pick_old' };
      } else {
        this.defenderMode =
          this.defenderMode.type === 'buy_mine_place' ? { type: 'none' } : { type: 'buy_mine_place' };
      }
      this.syncScenePickMode();
      this.render();
    });

    on('btn-def-shoot', () => {
      if (!canDefenderShoot(this.engine.state)) return;
      const bugs = getShootableBugs(this.engine.state);
      if (bugs.length === 1) {
        this.engine.doDefenderShoot(bugs[0].id);
        return;
      }
      this.defenderMode = this.defenderMode.type === 'shoot_pick' ? { type: 'none' } : { type: 'shoot_pick' };
      this.syncScenePickMode();
      this.render();
    });

    on('btn-def-sapper', () => {
      const check = canDefenderSapper(this.engine.state);
      if (!check.allowed) return;
      if (check.mode === 'free_new') {
        this.defenderMode =
          this.defenderMode.type === 'sapper_place' ? { type: 'none' } : { type: 'sapper_place' };
      } else {
        const pool =
          check.mode === 'relocate_zone' ? getMinesInBaseZone(this.engine.state) : this.engine.state.mines;
        if (pool.length === 1) {
          this.defenderMode = { type: 'sapper_place', relocateMineId: pool[0].id };
        } else {
          this.defenderMode =
            this.defenderMode.type === 'sapper_pick_old' ? { type: 'none' } : { type: 'sapper_pick_old' };
        }
      }
      this.syncScenePickMode();
      this.render();
    });

    on('btn-end-defender', () => this.engine.finishDefenderTurn());

    on('btn-cancel-sub', () => {
      this.chasmBuildOpen = false;
      this.defenderMode = { type: 'none' };
      this.syncScenePickMode();
      this.render();
    });

    document.querySelectorAll<HTMLElement>('[data-pick-old-mine]').forEach((el) => {
      el.addEventListener('click', () => {
        const [kind, idStr] = (el.dataset.pickOldMine || '').split(':');
        const id = Number(idStr);
        this.audio.play('sfx_click', 0.45);
        this.defenderMode =
          kind === 'buy'
            ? { type: 'buy_mine_place', relocateMineId: id }
            : { type: 'sapper_place', relocateMineId: id };
        this.syncScenePickMode();
        this.render();
      });
    });

    document.querySelectorAll<HTMLElement>('[data-place-mine]').forEach((el) => {
      el.addEventListener('click', () => {
        const [laneStr, posStr] = (el.dataset.placeMine || '').split(':');
        const lane = Number(laneStr) as LaneId;
        const pos = Number(posStr);
        this.audio.play('sfx_click', 0.45);
        if (this.defenderMode.type === 'buy_mine_place') {
          this.engine.doDefenderBuyMine(lane, pos, this.defenderMode.relocateMineId);
        } else if (this.defenderMode.type === 'sapper_place') {
          this.engine.doDefenderSapper(lane, pos, this.defenderMode.relocateMineId);
        }
      });
    });

    document.querySelectorAll<HTMLElement>('[data-shoot-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.shootId || '0');
        this.audio.play('sfx_click', 0.45);
        this.engine.doDefenderShoot(id);
      });
    });

    // Overseer controls
    document.querySelectorAll<HTMLElement>('[data-spawn]').forEach((el) => {
      el.addEventListener('click', () => {
        const [kind, laneStr] = (el.dataset.spawn || '').split(':');
        this.audio.play('sfx_click', 0.45);
        this.engine.doOverseerSpawn(kind as SwarmKind, Number(laneStr) as LaneId);
      });
    });

    on('btn-over-to-move', () => this.engine.finishOverseerSpawn());
    on('btn-over-move-all', () => this.engine.doOverseerMoveAll());
    on('btn-over-rush', () => this.engine.doOverseerRush());
    on('btn-over-attack', () => this.engine.startOverseerAttack());
    on('btn-speedup', () => this.engine.speedUpPending());

    document.querySelectorAll<HTMLElement>('[data-move-bug]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = Number(el.dataset.moveBug || '0');
        this.audio.play('sfx_click', 0.4);
        this.engine.doOverseerMoveBug(id);
      });
    });

    // Hover previews
    document.querySelectorAll<HTMLElement>('[data-preview]').forEach((el) => {
      const act = (el.dataset.preview || 'none') as PreviewAction;
      el.addEventListener('mouseenter', () => this.scene.setPreviewAction(act));
      el.addEventListener('focus', () => this.scene.setPreviewAction(act));
      el.addEventListener('mouseleave', () => this.scene.setPreviewAction('none'));
      el.addEventListener('blur', () => this.scene.setPreviewAction('none'));
    });

    // Radar clicks
    document.querySelectorAll<HTMLElement>('[data-radar-cell]').forEach((el) => {
      el.addEventListener('click', () => {
        const cell = Number(el.dataset.radarCell || '0');
        this.audio.play('sfx_click', 0.35);
        this.scene.focusCell(cell);
        this.render();
      });
    });
  }
}
