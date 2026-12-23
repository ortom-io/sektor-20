import EventEmitter from 'eventemitter3';
import {
  BoardGameState,
  LaneId,
  LogEntry,
  RoleId,
  SwarmEntity,
  SwarmKind,
  VisualEvent,
} from './types';
import {
  INITIAL_CHASMS,
  MAX_BIOMASS,
  MAX_MINES,
  MAX_ROUNDS,
  MAX_SPAWNS_PER_TURN,
  MAX_TURRETS,
  ROCKET_FUEL_TARGET,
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
  getBiomassIncome,
  getMineAt,
  getMinesInBaseZone,
  getPowerUpgradeCost,
  getSpawnPointCell,
  isInBaseZone,
  isInShootRange,
} from './rules';

interface ScheduledStep {
  delay: number;
  fn: () => void;
}

export class GameEngine extends EventEmitter {
  public state: BoardGameState;
  private queue: ScheduledStep[] = [];
  public fastForward = false;

  constructor() {
    super();
    this.state = this.buildInitialState('title');
  }

  private buildInitialState(screen: 'title' | 'playing'): BoardGameState {
    const st: BoardGameState = {
      screen,
      round: 1,
      activeRole: 'logist',
      subPhase: 'logist_dice',

      basePos: 2,
      power: 2,
      parts: 2,
      turrets: 0,
      rocketFuel: 0,

      chasms: INITIAL_CHASMS.map((c) => ({ ...c, invested: 0, cleared: false })),
      mines: [],
      swarms: [],
      nextMineId: 1,
      nextSwarmId: 1,

      biomass: 2,
      spawnsThisTurn: 0,
      rushUsedThisTurn: false,

      lastDice: null,
      defenderActionDone: false,
      phaseBusy: false,

      result: null,
      logs: [],
      nextLogId: 1,
    };

    this.pushLogTo(
      st,
      null,
      'info',
      `Партия начата (2 против 1): База на кл. 2 (Мощн. 2, 2 Дет.). Обрывы: 7 (3Д), 12 (4Д), 17 (4Д). Лимит: ${MAX_ROUNDS} раундов.`
    );
    return st;
  }

  public startNewGame(): void {
    this.queue = [];
    this.fastForward = false;
    this.state = this.buildInitialState('playing');
    this.emit('stateChanged', this.state);
  }

  private pushLogTo(
    st: BoardGameState,
    role: RoleId | null,
    tone: LogEntry['tone'],
    text: string
  ): void {
    st.logs.unshift({
      id: st.nextLogId++,
      round: st.round,
      role,
      tone,
      text,
    });
    if (st.logs.length > 90) {
      st.logs.length = 90;
    }
  }

  private log(role: RoleId | null, tone: LogEntry['tone'], text: string): void {
    this.pushLogTo(this.state, role, tone, text);
  }

  private emitVisual(ev: VisualEvent): void {
    this.emit('visualEvent', ev);
  }

  // ==================== TURN 1: LOGIST ====================

  public rollLogistDice(forcedRoll?: number): void {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'logist' ||
      this.state.subPhase !== 'logist_dice' ||
      this.state.phaseBusy
    ) {
      return;
    }

    const roll =
      forcedRoll !== undefined
        ? Math.max(1, Math.min(6, Math.floor(forcedRoll)))
        : 1 + Math.floor(Math.random() * 6);

    const inSilo = this.state.basePos === 20;
    const baseParts = inSilo ? 3 : 1;
    const bonusPart = roll <= this.state.power;
    const totalParts = baseParts + (bonusPart ? 1 : 0);

    this.state.parts += totalParts;

    const summary = bonusPart
      ? `+${totalParts} Дет. (база +${baseParts}, D6≤${this.state.power} +1)`
      : `+${totalParts} Дет. (D6>${this.state.power})`;

    this.state.lastDice = {
      roll,
      baseParts,
      bonusPart,
      totalParts,
      inSilo,
      summary,
    };

    this.log('logist', bonusPart ? 'good' : 'info', `🎲 Логист выбросил [${roll}]: ${summary}. Всего: ${this.state.parts} Дет.`);
    this.emitVisual({ type: 'dice', roll, baseParts, bonusPart, totalParts });
    this.emitVisual({ type: 'partGain', amount: totalParts, source: 'dice' });

    this.state.subPhase = 'logist_action';
    this.emit('stateChanged', this.state);
  }

  public doLogistMove1(): boolean {
    if (!this.isLogistActionReady()) return false;
    const check = canLogistMove1(this.state);
    if (!check.allowed) return false;

    const from = this.state.basePos;
    this.state.basePos = check.targetPos;
    this.log('logist', 'info', `▶ Логист: Ехать +1 (0 Дет.): База кл. ${from} → ${this.state.basePos}.`);
    this.emitVisual({ type: 'baseMove', from, to: this.state.basePos, boost: false });
    this.startDefenderTurn();
    return true;
  }

  public doLogistMove2(): boolean {
    if (!this.isLogistActionReady()) return false;
    const check = canLogistMove2(this.state);
    if (!check.allowed) return false;

    const from = this.state.basePos;
    this.state.parts -= 1;
    this.state.basePos = check.targetPos;
    this.log('logist', 'good', `🔥 Логист: Ехать +2 (1 Дет.): База кл. ${from} → ${this.state.basePos}.`);
    this.emitVisual({ type: 'baseMove', from, to: this.state.basePos, boost: true });
    this.startDefenderTurn();
    return true;
  }

  public doLogistUpgradePower(): boolean {
    if (!this.isLogistActionReady()) return false;
    const check = canLogistUpgradePower(this.state);
    if (!check.allowed) return false;

    this.state.parts -= check.cost;
    this.state.power += 1;
    const costTxt = check.cost > 0 ? `${check.cost} Дет.` : '0 Дет.';
    this.log('logist', 'good', `🔋 Логист: Завод (${costTxt}) → Мощность ${this.state.power}/6.`);
    this.emitVisual({ type: 'powerUp', power: this.state.power });
    this.startDefenderTurn();
    return true;
  }

  public doLogistDismantleStay(): boolean {
    if (!this.isLogistActionReady() || !canLogistDismantleStay(this.state)) return false;

    this.state.parts += 1;
    this.log('logist', 'good', `🔧 Логист: Разборка на месте → +1 Деталь (всего ${this.state.parts}).`);
    this.emitVisual({ type: 'partGain', amount: 1, source: 'dismantle' });
    this.startDefenderTurn();
    return true;
  }

  public doLogistDismantleBack(): boolean {
    if (!this.isLogistActionReady() || !canLogistDismantleBack(this.state)) return false;

    const from = this.state.basePos;
    this.state.basePos -= 1;
    this.state.parts += 2;
    this.log('logist', 'good', `🔧 Логист: Разборка со спуском (кл. ${from} → ${this.state.basePos}) → +2 Детали!`);
    this.emitVisual({ type: 'baseMove', from, to: this.state.basePos, boost: false });
    this.emitVisual({ type: 'partGain', amount: 2, source: 'dismantle' });
    this.startDefenderTurn();
    return true;
  }

  public doLogistInvestChasm(amount: number): boolean {
    if (!this.isLogistActionReady()) return false;
    const check = canLogistInvestChasm(this.state);
    if (!check.allowed || !check.chasm) return false;

    const cleanAmount = Math.max(1, Math.min(check.maxInvest, Math.floor(amount)));
    if (cleanAmount < 1) return false;

    const chasm = check.chasm;
    this.state.parts -= cleanAmount;
    chasm.invested += cleanAmount;

    if (chasm.invested >= chasm.cost) {
      chasm.cleared = true;
      const from = this.state.basePos;
      this.state.basePos = chasm.cell;
      this.log(
        'logist',
        'good',
        `🧱 Логист вложил ${cleanAmount} Дет. в Обрыв (кл. ${chasm.cell}) — ОБРЫВ УБРАН! База сразу шагнула на кл. ${chasm.cell}!`
      );
      this.emitVisual({
        type: 'chasmInvest',
        cell: chasm.cell,
        amount: cleanAmount,
        invested: chasm.invested,
        cost: chasm.cost,
        cleared: true,
      });
      this.emitVisual({ type: 'baseMove', from, to: this.state.basePos, boost: false });
    } else {
      this.log(
        'logist',
        'good',
        `🧱 Логист вложил ${cleanAmount} Дет. в Обрыв (кл. ${chasm.cell}): ${chasm.invested}/${chasm.cost}.`
      );
      this.emitVisual({
        type: 'chasmInvest',
        cell: chasm.cell,
        amount: cleanAmount,
        invested: chasm.invested,
        cost: chasm.cost,
        cleared: false,
      });
    }

    this.startDefenderTurn();
    return true;
  }

  public doLogistFuelRocket(): boolean {
    if (!this.isLogistActionReady()) return false;
    const check = canLogistFuelRocket(this.state);
    if (!check.allowed) return false;

    this.state.parts -= 1;
    this.state.rocketFuel += 1;
    this.log(
      'logist',
      'good',
      `🚀 Логист: Заправка Ракеты (-1 Дет.) → ${this.state.rocketFuel}/${ROCKET_FUEL_TARGET}!`
    );
    this.emitVisual({ type: 'rocketFuel', fuel: this.state.rocketFuel });
    this.startDefenderTurn();
    return true;
  }

  private isLogistActionReady(): boolean {
    return (
      this.state.screen === 'playing' &&
      this.state.activeRole === 'logist' &&
      this.state.subPhase === 'logist_action' &&
      !this.state.phaseBusy
    );
  }

  // ==================== TURN 2: DEFENDER ====================

  private startDefenderTurn(): void {
    this.state.activeRole = 'defender';
    this.state.subPhase = 'defender_turn';
    this.state.defenderActionDone = false;
    this.log('defender', 'info', `🛡 Ход переходит к Защитнику (общие Детали: ${this.state.parts}).`);
    this.emit('stateChanged', this.state);
  }

  private isDefenderReady(): boolean {
    return (
      this.state.screen === 'playing' &&
      this.state.activeRole === 'defender' &&
      this.state.subPhase === 'defender_turn' &&
      !this.state.phaseBusy
    );
  }

  private isCellEmptyForMine(lane: LaneId, pos: number): boolean {
    if (!isInBaseZone(this.state.basePos, pos)) return false;
    const hasMine = this.state.mines.some((m) => m.lane === lane && m.pos === pos);
    const hasBug = this.state.swarms.some((s) => s.lane === lane && s.pos === pos);
    return !hasMine && !hasBug;
  }

  public doDefenderBuyTurret(): boolean {
    if (!this.isDefenderReady() || !canDefenderBuyTurret(this.state)) return false;

    this.state.parts -= 1;
    this.state.turrets += 1;
    this.log('defender', 'good', `🛡 Защитник купил Турель (1 Дет.) → на Базе ${this.state.turrets}/${MAX_TURRETS}.`);
    this.emitVisual({ type: 'turretBuilt', turrets: this.state.turrets });
    this.emit('stateChanged', this.state);
    return true;
  }

  public doDefenderBuyMine(lane: LaneId, pos: number, relocateMineId?: number): boolean {
    if (!this.isDefenderReady() || !canDefenderBuyMine(this.state)) return false;
    if (!this.isCellEmptyForMine(lane, pos)) return false;

    if (this.state.mines.length >= MAX_MINES) {
      const targetMine =
        relocateMineId !== undefined
          ? this.state.mines.find((m) => m.id === relocateMineId)
          : this.state.mines[0];
      if (!targetMine) return false;
      const fromLane = targetMine.lane;
      const fromPos = targetMine.pos;
      const oldCoord = formatCoord(fromLane, fromPos);
      this.state.parts -= 1;
      targetMine.lane = lane;
      targetMine.pos = pos;
      this.log(
        'defender',
        'good',
        `💣 Защитник купил Мину (1 Дет., лимит ${MAX_MINES}): переставлена ${oldCoord} → ${formatCoord(lane, pos)}.`
      );
      this.emitVisual({
        type: 'minePlaced',
        lane,
        pos,
        relocated: true,
        fromLane,
        fromPos,
        mineId: targetMine.id,
      });
    } else {
      this.state.parts -= 1;
      const newMineId = this.state.nextMineId++;
      this.state.mines.push({ id: newMineId, lane, pos });
      this.log(
        'defender',
        'good',
        `💣 Защитник купил Мину (1 Дет.) и поставил на ${formatCoord(lane, pos)} (${this.state.mines.length}/${MAX_MINES}).`
      );
      this.emitVisual({ type: 'minePlaced', lane, pos, relocated: false, mineId: newMineId });
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  public doDefenderShoot(swarmId: number): boolean {
    if (!this.isDefenderReady() || !canDefenderShoot(this.state)) return false;

    const idx = this.state.swarms.findIndex((s) => s.id === swarmId);
    if (idx === -1) return false;
    const sw = this.state.swarms[idx];
    if (!isInShootRange(this.state.basePos, sw.pos)) return false;

    const unit = SWARM_UNITS[sw.kind];
    sw.hp -= 1;
    const killed = sw.hp <= 0;
    if (killed) {
      this.state.swarms.splice(idx, 1);
    }
    this.state.defenderActionDone = true;

    this.log(
      'defender',
      'good',
      killed
        ? `🎯 Защитник: Выстрел (0 Дет.) уничтожил ${unit.name} на ${formatCoord(sw.lane, sw.pos)}!`
        : `🎯 Защитник: Выстрел (0 Дет.) ранил ${unit.name} на ${formatCoord(sw.lane, sw.pos)} (осталось ${sw.hp}/${sw.maxHp} HP).`
    );
    this.emitVisual({ type: 'defenderShot', swarmId: sw.id, lane: sw.lane, pos: sw.pos, killed, kind: sw.kind });
    this.emit('stateChanged', this.state);
    return true;
  }

  public doDefenderSapper(lane: LaneId, pos: number, relocateMineId?: number): boolean {
    if (!this.isDefenderReady()) return false;
    const check = canDefenderSapper(this.state);
    if (!check.allowed) return false;
    if (!this.isCellEmptyForMine(lane, pos)) return false;

    if (check.mode === 'free_new') {
      const newMineId = this.state.nextMineId++;
      this.state.mines.push({ id: newMineId, lane, pos });
      this.state.defenderActionDone = true;
      this.log(
        'defender',
        'good',
        `🔧 Защитник (Сапёр, 0 Дет.): в зоне 0 мин — поставил новую Мину на ${formatCoord(lane, pos)}!`
      );
      this.emitVisual({ type: 'minePlaced', lane, pos, relocated: false, mineId: newMineId });
    } else {
      const pool =
        check.mode === 'relocate_zone' ? getMinesInBaseZone(this.state) : this.state.mines;
      const mine =
        relocateMineId !== undefined ? pool.find((m) => m.id === relocateMineId) : pool[0];
      if (!mine) return false;
      const fromLane = mine.lane;
      const fromPos = mine.pos;
      const oldCoord = formatCoord(fromLane, fromPos);
      mine.lane = lane;
      mine.pos = pos;
      this.state.defenderActionDone = true;
      this.log(
        'defender',
        'good',
        `🔧 Защитник (Сапёр, 0 Дет.): переставил Мину ${oldCoord} → ${formatCoord(lane, pos)}.`
      );
      this.emitVisual({
        type: 'minePlaced',
        lane,
        pos,
        relocated: true,
        fromLane,
        fromPos,
        mineId: mine.id,
      });
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  public finishDefenderTurn(): void {
    if (!this.isDefenderReady()) return;
    this.startOverseerTurn();
  }

  // ==================== TURN 3: SWARM OVERSEER ====================

  private startOverseerTurn(): void {
    this.state.activeRole = 'overseer';
    this.state.subPhase = 'overseer_spawn';
    this.state.spawnsThisTurn = 0;
    this.state.rushUsedThisTurn = false;
    for (const sw of this.state.swarms) {
      sw.justSpawned = false;
    }

    const gain = getBiomassIncome(this.state.basePos);
    const prev = this.state.biomass;
    this.state.biomass = Math.min(MAX_BIOMASS, prev + gain);
    const actualGain = this.state.biomass - prev;

    this.log(
      'overseer',
      'swarm',
      `🦂 Ход Повелителя Роя: +${actualGain} Био (доход +${gain} на кл. ${this.state.basePos}) → запас ${this.state.biomass}/${MAX_BIOMASS}.`
    );
    this.emitVisual({ type: 'biomassGain', amount: actualGain, total: this.state.biomass });
    this.emit('stateChanged', this.state);
  }

  private detonateMineAt(lane: LaneId, pos: number): void {
    const mineIdx = this.state.mines.findIndex((m) => m.lane === lane && m.pos === pos);
    if (mineIdx === -1) return;

    this.state.mines.splice(mineIdx, 1);

    let killedCount = 0;
    let woundedCount = 0;
    const survivors: SwarmEntity[] = [];

    for (const sw of this.state.swarms) {
      if (sw.lane === lane && sw.pos === pos) {
        sw.hp -= 1;
        if (sw.hp <= 0) {
          killedCount += 1;
        } else {
          woundedCount += 1;
          survivors.push(sw);
        }
      } else {
        survivors.push(sw);
      }
    }
    this.state.swarms = survivors;

    const partsTxt: string[] = [];
    if (killedCount > 0) partsTxt.push(`уничтожено: ${killedCount}`);
    if (woundedCount > 0) partsTxt.push(`ранено: ${woundedCount}`);
    this.log(
      null,
      'good',
      `💥 МИНА на ${formatCoord(lane, pos)} взорвалась (−1 HP всем жукам на клетке: ${partsTxt.join(', ') || '0'})!`
    );
    this.emitVisual({ type: 'mineExplode', lane, pos, killedCount, woundedCount });
  }

  public doOverseerSpawn(kind: SwarmKind, lane: LaneId): boolean {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_spawn' ||
      this.state.phaseBusy
    ) {
      return false;
    }
    if (!canOverseerSpawn(this.state, kind)) return false;

    const unit = SWARM_UNITS[kind];
    const spawnPos = getSpawnPointCell(this.state.basePos);
    this.state.biomass -= unit.cost;
    this.state.spawnsThisTurn += 1;

    const sw: SwarmEntity = {
      id: this.state.nextSwarmId++,
      kind,
      lane,
      pos: spawnPos,
      hp: unit.maxHp,
      maxHp: unit.maxHp,
      movedThisTurn: false,
      justSpawned: true,
    };
    this.state.swarms.push(sw);

    this.log(
      'overseer',
      'swarm',
      `🥚 Повелитель Роя выпустил ${unit.name} (${unit.cost} Био) на ${formatCoord(lane, spawnPos)}.`
    );
    this.emitVisual({ type: 'swarmSpawn', swarmId: sw.id, lane, pos: spawnPos, kind });

    // Immediate mine detonation if spawned on a mine
    if (getMineAt(this.state, lane, spawnPos)) {
      this.detonateMineAt(lane, spawnPos);
    }

    if (this.state.spawnsThisTurn >= MAX_SPAWNS_PER_TURN) {
      this.enterOverseerMove();
      return true;
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  public finishOverseerSpawn(): void {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_spawn' ||
      this.state.phaseBusy
    ) {
      return;
    }
    this.enterOverseerMove();
  }

  private enterOverseerMove(): void {
    this.state.subPhase = 'overseer_move';
    for (const sw of this.state.swarms) {
      sw.movedThisTurn = false;
    }
    if (this.state.swarms.length === 0) {
      // No bugs to move or attack — let Overseer see or proceed directly
      this.emit('stateChanged', this.state);
      return;
    }
    this.emit('stateChanged', this.state);
  }

  private moveBugSteps(sw: SwarmEntity, steps: number, isRush = false): void {
    const unit = SWARM_UNITS[sw.kind];
    const startPos = sw.pos;
    const baseZoneMin = Math.max(0, this.state.basePos - 3);

    for (let s = 0; s < steps; s++) {
      // Verify bug is still alive
      if (!this.state.swarms.some((b) => b.id === sw.id)) break;

      if (unit.ranged) {
        // Плевака stops immediately upon entering Base Zone (or if already in Base Zone / on Base)
        if (sw.pos >= baseZoneMin) break;
      } else {
        // Melee bugs stop at Base cell
        if (sw.pos >= this.state.basePos) break;
      }

      sw.pos = Math.min(20, sw.pos + 1);

      // Check mine on entered cell
      if (getMineAt(this.state, sw.lane, sw.pos)) {
        this.detonateMineAt(sw.lane, sw.pos);
        // If bug died from mine, stop stepping
        if (!this.state.swarms.some((b) => b.id === sw.id)) break;
      }

      // Stop check after stepping
      if (unit.ranged && sw.pos >= baseZoneMin) break;
      if (!unit.ranged && sw.pos >= this.state.basePos) break;
    }

    if (sw.pos !== startPos) {
      this.emitVisual({
        type: 'swarmMove',
        swarmId: sw.id,
        lane: sw.lane,
        from: startPos,
        to: sw.pos,
        kind: sw.kind,
        isRush,
      });
    }
  }

  public doOverseerMoveBug(swarmId: number): boolean {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_move' ||
      this.state.phaseBusy
    ) {
      return false;
    }
    const sw = this.state.swarms.find((b) => b.id === swarmId && !b.movedThisTurn);
    if (!sw) return false;

    const unit = SWARM_UNITS[sw.kind];
    const from = sw.pos;
    sw.movedThisTurn = true;
    this.moveBugSteps(sw, unit.speed, false);

    const alive = this.state.swarms.some((b) => b.id === swarmId);
    if (alive) {
      if (sw.pos !== from) {
        this.log('overseer', 'swarm', `🦂 ${unit.name}: ${formatCoord(sw.lane, from)} → ${formatCoord(sw.lane, sw.pos)}.`);
      } else {
        this.log('overseer', 'info', `🦂 ${unit.name} остался на позиции ${formatCoord(sw.lane, sw.pos)}.`);
      }
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  public doOverseerMoveAll(): boolean {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_move' ||
      this.state.phaseBusy
    ) {
      return false;
    }

    // Move Begemots first (smart default for soaking mines), then Roeviks, then Plevakas, highest pos first
    const priority: Record<SwarmKind, number> = { begemot: 0, roevik: 1, plevaka: 2 };
    const unmovedIds = this.state.swarms
      .filter((b) => !b.movedThisTurn)
      .sort((a, b) => priority[a.kind] - priority[b.kind] || b.pos - a.pos)
      .map((b) => b.id);

    if (unmovedIds.length === 0) return false;

    let movedCount = 0;
    for (const id of unmovedIds) {
      const sw = this.state.swarms.find((b) => b.id === id);
      if (!sw || sw.movedThisTurn) continue;
      sw.movedThisTurn = true;
      const from = sw.pos;
      this.moveBugSteps(sw, SWARM_UNITS[sw.kind].speed, false);
      if (sw.pos !== from) movedCount += 1;
    }

    this.log('overseer', 'swarm', `🦂 Движение Роя: перемещено жуков — ${movedCount}.`);
    this.emit('stateChanged', this.state);
    return true;
  }

  public doOverseerRush(): boolean {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_move' ||
      this.state.phaseBusy
    ) {
      return false;
    }
    if (!canOverseerRush(this.state)) return false;

    this.state.biomass -= SWARM_RUSH_COST;
    this.state.rushUsedThisTurn = true;
    this.emitVisual({ type: 'swarmRush' });

    const priority: Record<SwarmKind, number> = { begemot: 0, roevik: 1, plevaka: 2 };
    const bugIds = this.state.swarms
      .slice()
      .sort((a, b) => priority[a.kind] - priority[b.kind] || b.pos - a.pos)
      .map((b) => b.id);

    for (const id of bugIds) {
      const sw = this.state.swarms.find((b) => b.id === id);
      if (!sw) continue;
      this.moveBugSteps(sw, 1, true);
    }

    this.log('overseer', 'warn', `⚡ РЫВОК РОЯ (${SWARM_RUSH_COST} Био): все жуки сделали +1 шаг вверх!`);
    this.emit('stateChanged', this.state);
    return true;
  }

  public startOverseerAttack(): void {
    if (
      this.state.screen !== 'playing' ||
      this.state.activeRole !== 'overseer' ||
      this.state.subPhase !== 'overseer_move' ||
      this.state.phaseBusy
    ) {
      return;
    }

    // Ensure any unmoved bugs complete their mandatory movement first
    if (this.state.swarms.some((b) => !b.movedThisTurn)) {
      this.doOverseerMoveAll();
    }

    this.state.subPhase = 'overseer_attack';
    this.state.phaseBusy = true;

    // Order: 1) Плеваки in Base Zone (or on Base) that were NOT spawned this turn, 2) Melee bugs on Base cell
    const rangedIds = this.state.swarms
      .filter(
        (s) =>
          s.kind === 'plevaka' &&
          !s.justSpawned &&
          (isInBaseZone(this.state.basePos, s.pos) || s.pos === this.state.basePos)
      )
      .map((s) => s.id);
    const meleeIds = this.state.swarms
      .filter((s) => s.kind !== 'plevaka' && s.pos === this.state.basePos)
      .map((s) => s.id);

    const attackerQueue = [...rangedIds, ...meleeIds];

    if (attackerQueue.length === 0) {
      this.log('overseer', 'info', '🦂 Атака Роя: ни один жук не достал до Базы.');
      this.emit('stateChanged', this.state);
      this.schedule(0.35, () => this.finishRound());
      return;
    }

    this.emit('stateChanged', this.state);
    this.schedule(0.28, () => this.resolveNextAttacker(attackerQueue));
  }

  private resolveNextAttacker(attackerQueue: number[]): void {
    if (this.state.screen !== 'playing') return;
    if (attackerQueue.length === 0) {
      this.schedule(0.35, () => this.finishRound());
      return;
    }

    const id = attackerQueue.shift()!;
    const idx = this.state.swarms.findIndex((s) => s.id === id);
    if (idx === -1) {
      this.resolveNextAttacker(attackerQueue);
      return;
    }

    const sw = this.state.swarms[idx];
    const unit = SWARM_UNITS[sw.kind];

    if (unit.ranged) {
      this.emitVisual({
        type: 'acidShot',
        lane: sw.lane,
        fromPos: sw.pos,
        toPos: this.state.basePos,
      });
      this.log(
        'overseer',
        'danger',
        `🧪 Плевака с ${formatCoord(sw.lane, sw.pos)} выстрелила по Базе (1 урон, остаётся в Зоне Базы)!`
      );
      const fatal = this.applyDamageToBase(1);
      if (fatal) return;
    } else {
      // Melee bug dies on attack
      this.state.swarms.splice(idx, 1);
      this.emitVisual({
        type: 'meleeAttack',
        lane: sw.lane,
        pos: this.state.basePos,
        kind: sw.kind,
        damage: unit.damage,
      });
      this.log(
        'overseer',
        'danger',
        `💥 ${unit.name} на Базе (кл. ${this.state.basePos}) нанёс ${unit.damage} урон(а) и погиб!`
      );
      const fatal = this.applyDamageToBase(unit.damage);
      if (fatal) return;
    }

    this.emit('stateChanged', this.state);
    this.schedule(0.48, () => this.resolveNextAttacker(attackerQueue));
  }

  /** Applies `amount` damage to Base, 1 point at a time: Turret -> Power -1 -> Base -1. Returns true if Swarm wins. */
  private applyDamageToBase(amount: number): boolean {
    for (let i = 0; i < amount; i++) {
      if (this.state.turrets > 0) {
        this.state.turrets -= 1;
        this.log(null, 'good', `🛡 Турель погасила 1 урон и снята (осталось ${this.state.turrets}/${MAX_TURRETS}).`);
        this.emitVisual({ type: 'turretBlock', turretsLeft: this.state.turrets, pos: this.state.basePos });
      } else if (this.state.power > 0) {
        this.state.power -= 1;
        this.log(null, 'warn', `⚡ Повреждён завод! Мощность снижена до ${this.state.power}/6.`);
        this.emitVisual({ type: 'powerHit', powerLeft: this.state.power, pos: this.state.basePos });
      } else {
        const from = this.state.basePos;
        this.state.basePos -= 1;
        this.log(null, 'danger', `💀 Мощность 0 — БАЗА ОТКАТИЛАСЬ: кл. ${from} → ${this.state.basePos}!`);
        this.emitVisual({ type: 'baseRollback', from, to: this.state.basePos });

        if (this.state.basePos < 0) {
          this.triggerSwarmVictory(
            '🦂 ПОБЕДА ПОВЕЛИТЕЛЯ РОЯ!',
            'База откатилась ниже клетки 0! Рой прорвал периметр и уничтожил инженерную платформу.'
          );
          return true;
        }
      }
    }
    return false;
  }

  // ==================== END OF ROUND & VICTORY/DEFEAT ====================

  private finishRound(): void {
    if (this.state.screen !== 'playing') return;
    this.state.phaseBusy = false;
    this.fastForward = false;

    // Check Engineers Victory
    if (
      this.state.basePos === 20 &&
      this.state.power >= 4 &&
      this.state.rocketFuel >= ROCKET_FUEL_TARGET
    ) {
      this.triggerEngineersVictory();
      return;
    }

    // Check Round Timer Limit (after round 29 -> Swarm wins)
    if (this.state.round >= MAX_ROUNDS) {
      this.triggerSwarmVictory(
        '🦂 ПОБЕДА ПОВЕЛИТЕЛЯ РОЯ!',
        `Истекли все ${MAX_ROUNDS} раундов! Инженеры не успели запустить Ракету (База: кл. ${this.state.basePos}, Мощн. ${this.state.power}, Заправка ${this.state.rocketFuel}/${ROCKET_FUEL_TARGET}).`
      );
      return;
    }

    // Advance Round -> Player 1 (Логист)
    this.state.round += 1;
    this.state.activeRole = 'logist';
    this.state.subPhase = 'logist_dice';
    this.state.lastDice = null;
    this.state.defenderActionDone = false;
    this.log(
      'logist',
      'info',
      `═══ Раунд ${this.state.round} / ${MAX_ROUNDS}: ход Логиста ═══`
    );
    this.emit('stateChanged', this.state);
  }

  private triggerEngineersVictory(): void {
    this.queue = [];
    this.state.phaseBusy = false;
    this.state.screen = 'gameover';
    this.state.result = {
      winner: 'engineers',
      title: '🚀 ПОБЕДА ИНЖЕНЕРОВ! ЗАПУСК РАКЕТЫ!',
      reason: `На раунде ${this.state.round}/${MAX_ROUNDS} Логист и Защитник удержали Шахту (кл. 20) с Мощностью ${this.state.power}/6 и полной Заправкой ${ROCKET_FUEL_TARGET}/${ROCKET_FUEL_TARGET}!`,
    };
    this.log(null, 'good', '🚀 РАКЕТА ЗАПУЩЕНА! Победа Инженеров (Логист + Защитник)!');
    this.emitVisual({ type: 'launch' });
    this.emit('stateChanged', this.state);
  }

  private triggerSwarmVictory(title: string, reason: string): void {
    this.queue = [];
    this.state.phaseBusy = false;
    this.state.screen = 'gameover';
    this.state.result = {
      winner: 'swarm',
      title,
      reason,
    };
    this.log('overseer', 'danger', `${title} ${reason}`);
    this.emitVisual({ type: 'swarmVictory' });
    this.emit('stateChanged', this.state);
  }

  public speedUpPending(): void {
    this.fastForward = true;
    this.stepTime(10);
  }

  private schedule(delay: number, fn: () => void): void {
    if (this.fastForward) {
      fn();
      return;
    }
    this.queue.push({ delay, fn });
  }

  public stepTime(dt: number): void {
    if (this.queue.length === 0) return;
    let remaining = dt;
    while (this.queue.length > 0 && remaining >= 0) {
      const head = this.queue[0];
      if (remaining >= head.delay) {
        remaining -= head.delay;
        this.queue.shift();
        head.fn();
      } else {
        head.delay -= remaining;
        break;
      }
    }
  }
}
