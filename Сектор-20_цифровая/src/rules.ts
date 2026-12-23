import {
  BoardGameState,
  ChasmState,
  LaneId,
  MineEntity,
  RoleId,
  SwarmEntity,
  SwarmKind,
  SwarmUnitDef,
} from './types';

export const MAX_ROUNDS = 29;
export const ROCKET_FUEL_TARGET = 4;
export const MAX_TURRETS = 3;
export const MAX_MINES = 4;
export const MAX_POWER = 6;
export const MAX_BIOMASS = 9;
export const MAX_SPAWNS_PER_TURN = 2;
export const SWARM_RUSH_COST = 3;

export const INITIAL_CHASMS: readonly { id: number; cell: number; cost: number }[] = [
  { id: 1, cell: 7, cost: 3 },
  { id: 2, cell: 12, cost: 4 },
  { id: 3, cell: 17, cost: 4 },
];

export const SWARM_UNITS: Record<SwarmKind, SwarmUnitDef> = {
  roevik: {
    kind: 'roevik',
    name: 'Роевик',
    shortName: 'Роев.',
    cost: 2,
    maxHp: 1,
    speed: 3,
    damage: 1,
    ranged: false,
    diesOnAttack: true,
    desc: '1 HP • шаг +3 • ближний бой (1 урон, погибает)',
  },
  plevaka: {
    kind: 'plevaka',
    name: 'Плевака',
    shortName: 'Плев.',
    cost: 4,
    maxHp: 1,
    speed: 2,
    damage: 1,
    ranged: true,
    diesOnAttack: false,
    desc: '1 HP • шаг +2 • стоп в Зоне Базы, стреляет со след. хода (1 урон, НЕ погибает)',
  },
  begemot: {
    kind: 'begemot',
    name: 'Бегемот',
    shortName: 'Бег.',
    cost: 5,
    maxHp: 2,
    speed: 3,
    damage: 2,
    ranged: false,
    diesOnAttack: true,
    desc: '2 HP • шаг +3 • ближний бой (2 урона, погибает; раненый всё равно бьёт на 2)',
  },
};

export const SWARM_KINDS_ORDER: SwarmKind[] = ['roevik', 'plevaka', 'begemot'];

export interface ZoneBandDef {
  id: number;
  minCell: number;
  maxCell: number;
  label: string;
  bioIncome: number;
  color: string;
}

export const BIOMASS_ZONES: ZoneBandDef[] = [
  { id: 0, minCell: 0, maxCell: 4, label: 'Зона I (+2 Био)', bioIncome: 2, color: '#eab308' },
  { id: 1, minCell: 5, maxCell: 12, label: 'Зона II (+3 Био)', bioIncome: 3, color: '#f97316' },
  { id: 2, minCell: 13, maxCell: 19, label: 'Зона III (+4 Био)', bioIncome: 4, color: '#a855f7' },
  { id: 3, minCell: 20, maxCell: 20, label: 'Шахта (+6 Био, +3Д)', bioIncome: 6, color: '#ef4444' },
];

export function getBiomassIncome(basePos: number): number {
  if (basePos >= 20) return 6;
  if (basePos >= 13) return 4;
  if (basePos >= 5) return 3;
  return 2;
}

export function getZoneBandForCell(cell: number): ZoneBandDef {
  if (cell >= 20) return BIOMASS_ZONES[3];
  if (cell >= 13) return BIOMASS_ZONES[2];
  if (cell >= 5) return BIOMASS_ZONES[1];
  return BIOMASS_ZONES[0];
}

/** 3 cells directly below Base (Base itself is NOT included). Empty if basePos <= 0. */
export function getBaseZoneCells(basePos: number): number[] {
  const cells: number[] = [];
  const minCell = Math.max(0, basePos - 3);
  const maxCell = basePos - 1;
  for (let c = minCell; c <= maxCell; c++) {
    if (c >= 0 && c <= 20) cells.push(c);
  }
  return cells;
}

export function isInBaseZone(basePos: number, cell: number): boolean {
  return cell >= Math.max(0, basePos - 3) && cell <= basePos - 1 && cell >= 0;
}

/** True if cell is on Base, in Base Zone, OR in Spawn Point (whole Base Zone Ruler — 4 cells below Base). */
export function isInShootRange(basePos: number, cell: number): boolean {
  return cell >= Math.max(0, basePos - 4) && cell <= basePos && cell >= 0;
}

/** 4th cell below Base, clamped to >= 0. */
export function getSpawnPointCell(basePos: number): number {
  return Math.max(0, basePos - 4);
}

export function getLaneName(lane: LaneId): string {
  return lane === 0 ? 'Левая' : 'Правая';
}

export function getLaneShort(lane: LaneId): string {
  return lane === 0 ? 'Л' : 'П';
}

export function formatCoord(lane: LaneId, pos: number): string {
  return `${getLaneShort(lane)}${pos}`;
}

export function getActiveChasmAt(state: BoardGameState, cell: number): ChasmState | undefined {
  return state.chasms.find((c) => !c.cleared && c.cell === cell);
}

export function getChasmAhead(state: BoardGameState): ChasmState | undefined {
  return getActiveChasmAt(state, state.basePos + 1);
}

// ==================== LOGIST ACTION CHECKS ====================

export function canLogistMove1(state: BoardGameState): { allowed: boolean; targetPos: number; reason?: string } {
  if (state.basePos >= 20) {
    return { allowed: false, targetPos: 20, reason: 'База уже в Шахте (кл. 20)' };
  }
  const targetPos = state.basePos + 1;
  const chasm = getActiveChasmAt(state, targetPos);
  if (chasm) {
    return {
      allowed: false,
      targetPos: state.basePos,
      reason: `Впереди Обрыв на кл. ${targetPos} (${chasm.invested}/${chasm.cost} Д.) — используйте действие «Обрыв»`,
    };
  }
  return { allowed: true, targetPos };
}

export function canLogistMove2(state: BoardGameState): { allowed: boolean; targetPos: number; reason?: string } {
  if (state.basePos >= 20) {
    return { allowed: false, targetPos: 20, reason: 'База уже в Шахте (кл. 20)' };
  }
  if (state.parts < 1) {
    return { allowed: false, targetPos: state.basePos, reason: 'Нужна 1 Деталь для хода +2' };
  }
  if (state.basePos === 19) {
    return { allowed: false, targetPos: 20, reason: 'До Шахты 1 клетка — используйте бесплатный ход +1' };
  }
  const c1 = getActiveChasmAt(state, state.basePos + 1);
  if (c1) {
    return { allowed: false, targetPos: state.basePos, reason: `СТОП перед Обрывом на кл. ${c1.cell}` };
  }
  const targetPos = state.basePos + 2;
  const c2 = getActiveChasmAt(state, targetPos);
  if (c2) {
    return { allowed: false, targetPos: state.basePos, reason: `На кл. ${c2.cell} Обрыв — нельзя зайти или перепрыгнуть` };
  }
  return { allowed: true, targetPos };
}

/** Levels 1-3 (power 0->1, 1->2, 2->3) cost 0 Parts; levels 4-6 (3->4, 4->5, 5->6) cost 1 Part. */
export function getPowerUpgradeCost(power: number): number {
  return power >= 3 ? 1 : 0;
}

export function canLogistUpgradePower(state: BoardGameState): { allowed: boolean; cost: number; reason?: string } {
  const cost = getPowerUpgradeCost(state.power);
  if (state.power >= MAX_POWER) {
    return { allowed: false, cost: 0, reason: 'Достигнута максимальная Мощность 6' };
  }
  if (state.parts < cost) {
    return { allowed: false, cost, reason: `Нужна ${cost} Деталь для подъёма Мощности до ${state.power + 1}` };
  }
  return { allowed: true, cost };
}

export function canLogistDismantleStay(state: BoardGameState): boolean {
  return state.basePos < 20;
}

export function canLogistDismantleBack(state: BoardGameState): boolean {
  return state.basePos > 0 && state.basePos < 20;
}

export function canLogistInvestChasm(state: BoardGameState): {
  allowed: boolean;
  chasm: ChasmState | null;
  maxInvest: number;
  reason?: string;
} {
  const chasm = getChasmAhead(state);
  if (!chasm) {
    return { allowed: false, chasm: null, maxInvest: 0, reason: 'База не стоит перед Обрывом' };
  }
  const remaining = Math.max(0, chasm.cost - chasm.invested);
  if (state.parts < 1) {
    return {
      allowed: false,
      chasm,
      maxInvest: 0,
      reason: `Нужна минимум 1 Деталь для Обрыва на кл. ${chasm.cell}`,
    };
  }
  return {
    allowed: remaining > 0,
    chasm,
    maxInvest: Math.min(state.parts, remaining),
  };
}

export function canLogistFuelRocket(state: BoardGameState): { allowed: boolean; reason?: string } {
  if (state.basePos !== 20) {
    return { allowed: false, reason: 'Заправка Ракеты доступна только в Шахте (кл. 20)' };
  }
  if (state.power < 4) {
    return { allowed: false, reason: 'Нужна Мощность 4+ (заправка на паузе до ремонта завода)' };
  }
  if (state.rocketFuel >= ROCKET_FUEL_TARGET) {
    return { allowed: false, reason: 'Ракета уже заправлена (4/4)' };
  }
  if (state.parts < 1) {
    return { allowed: false, reason: 'Нужна 1 Деталь для заправки Ракеты' };
  }
  return { allowed: true };
}

// ==================== DEFENDER ACTION CHECKS ====================

export function getMineAt(state: BoardGameState, lane: LaneId, pos: number): MineEntity | undefined {
  return state.mines.find((m) => m.lane === lane && m.pos === pos);
}

export function getEmptyBaseZoneCoords(state: BoardGameState): { lane: LaneId; pos: number }[] {
  const cells = getBaseZoneCells(state.basePos);
  const res: { lane: LaneId; pos: number }[] = [];
  for (const pos of cells) {
    for (const lane of [0, 1] as LaneId[]) {
      const hasMine = state.mines.some((m) => m.lane === lane && m.pos === pos);
      const hasBug = state.swarms.some((s) => s.lane === lane && s.pos === pos);
      if (!hasMine && !hasBug) {
        res.push({ lane, pos });
      }
    }
  }
  return res;
}

export function getMinesInBaseZone(state: BoardGameState): MineEntity[] {
  return state.mines.filter((m) => isInBaseZone(state.basePos, m.pos));
}

export function getShootableBugs(state: BoardGameState): SwarmEntity[] {
  return state.swarms.filter((s) => isInShootRange(state.basePos, s.pos));
}

export function canDefenderBuyTurret(state: BoardGameState): boolean {
  return state.parts >= 1 && state.turrets < MAX_TURRETS;
}

export function canDefenderBuyMine(state: BoardGameState): boolean {
  return state.parts >= 1 && getEmptyBaseZoneCoords(state).length > 0;
}

export function canDefenderShoot(state: BoardGameState): boolean {
  return !state.defenderActionDone && getShootableBugs(state).length > 0;
}

export function canDefenderSapper(state: BoardGameState): {
  allowed: boolean;
  mode: 'free_new' | 'relocate_zone' | 'relocate_old_for_free' | 'none';
  reason?: string;
} {
  if (state.defenderActionDone) {
    return { allowed: false, mode: 'none', reason: 'Базовое действие уже выполнено в этом ходу' };
  }
  const emptyCoords = getEmptyBaseZoneCoords(state);
  if (emptyCoords.length === 0) {
    return { allowed: false, mode: 'none', reason: 'Нет пустых клеток в Зоне Базы' };
  }
  const zoneMines = getMinesInBaseZone(state);
  if (zoneMines.length === 0) {
    if (state.mines.length < MAX_MINES) {
      return { allowed: true, mode: 'free_new' };
    }
    // All 4 mines are outside Base Zone -> allow relocating an old mine into Base Zone for 0 Parts
    return { allowed: true, mode: 'relocate_old_for_free' };
  }
  return { allowed: true, mode: 'relocate_zone' };
}

// ==================== OVERSEER ACTION CHECKS ====================

export const MAX_UNIT_COUNTS: Record<SwarmKind, number> = {
  roevik: 8,
  plevaka: 3,
  begemot: 3,
};

export function canOverseerSpawn(state: BoardGameState, kind: SwarmKind): boolean {
  if (state.spawnsThisTurn >= MAX_SPAWNS_PER_TURN) return false;
  if (state.biomass < SWARM_UNITS[kind].cost) return false;
  const onBoard = state.swarms.filter((s) => s.kind === kind).length;
  return onBoard < MAX_UNIT_COUNTS[kind];
}

export function canOverseerRush(state: BoardGameState): boolean {
  if (state.rushUsedThisTurn) return false;
  if (state.biomass < SWARM_RUSH_COST) return false;
  return state.swarms.length > 0;
}

// ==================== PER-ROLE HINT CARDS ====================

export interface RoleHintSection {
  heading: string;
  items: string[];
}

export interface RoleHintCard {
  id: RoleId;
  shortLabel: string;
  icon: string;
  title: string;
  subtitle: string;
  goal: string;
  accent: 'logist' | 'defender' | 'overseer';
  sections: RoleHintSection[];
  tip: string;
}

export const ROLE_HINT_CARDS: Record<RoleId, RoleHintCard> = {
  logist: {
    id: 'logist',
    shortLabel: 'Логист',
    icon: '⚙',
    title: 'Игрок 1 — ЛОГИСТ',
    subtitle: 'Производство, движение Базы и запуск Ракеты',
    goal: 'К концу раунда (до 29-го) стоять в Шахте (кл. 20) с Мощностью 4+ и Заправкой Ракеты 4/4.',
    accent: 'logist',
    sections: [
      {
        heading: 'Шаг 1. Доход (кубик D6)',
        items: [
          'На кл. <b>0–19</b>: <b>+1 Дет.</b> (+1 Дет., если <b>D6 ≤ Мощности</b>).',
          'В <b>Шахте (кл. 20)</b>: <b>+3 Дет.</b> (+1 Дет., если <b>D6 ≤ Мощности</b>).',
        ],
      },
      {
        heading: 'Шаг 2. Выберите ОДНО действие',
        items: [
          '<b>Ехать:</b> +1 кл. (0 Д.) или +2 кл. (1 Д.) — СТОП перед Обрывом (кл. 7/12/17).',
          '<b>Завод:</b> Мощность +1 (макс. 6). Ур. 1–3 стоят <b>0 Д.</b>; ур. 4–6 (и 3→4) — <b>1 Д.</b>',
          '<b>Разборка (не в Шахте):</b> стоять (+1 Д.) или спуск −1 кл. (+2 Д.).',
          '<b>Обрыв (кл. 6/11/16):</b> вложите ≥1 Д. (цена 3/4/4 Д.). Закрыли — База сразу шагает на кл. Обрыва!',
          '<b>Ракета (кл. 20, Мощн. 4+):</b> 1 Д. → Заправка +1 (цель 4/4).',
        ],
      },
    ],
    tip: 'Детали общие с Защитником: оставляйте 1–2 Д. на Турели и Мины перед прорывом Роя.',
  },
  defender: {
    id: 'defender',
    shortLabel: 'Защитник',
    icon: '🛡',
    title: 'Игрок 2 — ЗАЩИТНИК',
    subtitle: 'Оборона Базы, Турели и минные поля',
    goal: 'Прикрывать общую Базу от атак Роя, не давая пробить Мощность и откатить Базу ниже кл. 0.',
    accent: 'defender',
    sections: [
      {
        heading: '1. Покупки за общие Детали (сколько угодно)',
        items: [
          '<b>Турель (1 Д., макс. 3):</b> гасит 1 урон по Базе и снимается (можно купить снова).',
          '<b>Мина (1 Д., макс. 4 на поле):</b> на пустую клетку в Зоне Базы. Взрыв = <b>−1 HP ВСЕМ</b> жукам на клетке. 5-я переставляет старую.',
        ],
      },
      {
        heading: '2. Одно базовое действие (0 Дет.)',
        items: [
          '<b>Выстрел:</b> −1 HP любому жуку на Базе, в Зоне Базы или в Точке выпуска (до 4 кл. под Базой).',
          '<b>Сапёр:</b> переставить 1 Мину в Зоне Базы <b>ИЛИ</b> поставить новую за 0 Д. (если в Зоне 0 мин).',
        ],
      },
    ],
    tip: 'Порядок урона по Базе: 1) Турель → 2) Мощность −1 → 3) при Мощн. 0 откат Базы на −1 кл.',
  },
  overseer: {
    id: 'overseer',
    shortLabel: 'Рой',
    icon: '🦂',
    title: 'Игрок 3 — ПОВЕЛИТЕЛЬ РОЯ',
    subtitle: 'Биомасса, волны жуков и штурм Базы',
    goal: 'Откатить Базу ниже кл. 0 ИЛИ продержаться все 29 раундов, сорвав запуск Ракеты.',
    accent: 'overseer',
    sections: [
      {
        heading: 'Шаги 1–2. Биомасса (макс. 9) и Выпуск (до 2/ход)',
        items: [
          'Доход по кл. Базы: 0–4 (<b>+2Б</b>), 5–12 (<b>+3Б</b>), 13–19 (<b>+4Б</b>), Шахта 20 (<b>+6Б</b>).',
          'Точка выпуска — 4-я кл. под Базой (≥0), Л/П; новые ходят сразу:',
          '• <b>Роевик (2Б):</b> 1 HP, шаг +3, ближний бой 1 урон (погибает).',
          '• <b>Плевака (4Б):</b> 1 HP, шаг +2, стоп в Зоне Базы, стреляет со след. хода (1 урон, выживает).',
          '• <b>Бегемот (5Б):</b> 2 HP, шаг +3, ближний бой 2 урона (раненый всё равно бьёт на 2).',
        ],
      },
      {
        heading: 'Шаги 3–4. Движение и Атака',
        items: [
          'Жуки идут по 1 кл. вверх (порядок выбираете вы; Обрывы не мешают).',
          '<b>«Рывок Роя» (3Б, 1/ход):</b> ВСЕ жуки делают +1 шаг вверх.',
          'Атака: сперва Плеваки из Зоны Базы, затем ближний бой на Базе.',
        ],
      },
    ],
    tip: 'Пускайте Бегемота первым на заминированную дорожку — он переживёт взрыв (2 HP) и расчистит путь!',
  },
};

// ==================== RULES HTML ====================

export const RULES_HTML = `
  <div class="rule-block">
    <h4>🎯 Суть игры (2 против 1) — «Сектор 20» (Команда «Периферия»)</h4>
    <p>Асимметричное выживание для 3 игроков: Инженеры (<b>Логист</b> + <b>Защитник</b>) против <b>Повелителя Роя</b>.</p>
    <p>• <b>Цель Инженеров:</b> к концу любого раунда (не позже <b>29-го</b>) стоять в <b>Шахте (кл. 20)</b> с <b>Мощностью 4+</b> и <b>Заправкой Ракеты 4/4</b>.</p>
    <p>• <b>Цель Повелителя Роя:</b> откатить Базу <b>ниже кл. 0</b> ИЛИ продержаться все <b>29 раундов</b>.</p>
  </div>

  <div class="rule-block">
    <h4>🗺 Поле, словарь и подготовка</h4>
    <p><b>Поле:</b> 2 дорожки (<b>Левая</b> и <b>Правая</b>), клетки <b>0–20</b>. <b>База</b> — общая фишка Инженеров (обе дорожки). На одной клетке может стоять сколько угодно жуков.</p>
    <p><b>Подготовка:</b> Таймер раундов — <b>1/29</b>, Заправка Ракеты — <b>0/4</b>. Обрывы на кл. <b>7</b> (3 Дет.), кл. <b>12</b> (4 Дет.) и кл. <b>17</b> (4 Дет.). База на <b>кл. 2</b>, Мощность — <b>2</b>, общие Детали — <b>2</b>, Турели — <b>0</b> (макс. 3), Мины — <b>0</b> (макс. 4). Биомасса Роя — <b>2</b> (макс. 9).</p>
    <p>• <b>Обрывы (кл. 7, 12, 17):</b> преграды только для Базы — жуки проходят свободно.</p>
    <p>• <b>Зона Базы:</b> 3 клетки под Базой (обе дорожки; сама База не входит) — дальность Мин, Выстрела и Плевак.</p>
    <p>• <b>Точка выпуска:</b> 4-я клетка под Базой (не ниже кл. 0) — куда Рой ставит новых жуков.</p>
    <p>• <b>Урон по Базе:</b> каждый 1 урон бьёт по очереди: <b>1) Турель</b> (снимается) → <b>2) Мощность −1</b> → <b>3) при Мощности 0 откат Базы на −1 клетку</b> (ниже кл. 0 = победа Роя!).</p>
  </div>

  <div class="rule-block">
    <h4>⚙ Ход Игрока 1 — ЛОГИСТ (Производство и Движение)</h4>
    <p><b>Шаг 1. Доход (D6):</b><br/>
    • На кл. <b>0–19</b>: возьмите <b>1 Дет.</b> (+1 Дет., если на D6 ≤ Мощности).<br/>
    • В <b>Шахте (кл. 20)</b>: возьмите <b>3 Дет.</b> (+1 Дет., если на D6 ≤ Мощности).</p>
    <p><b>Шаг 2. Выберите ОДНО действие:</b><br/>
    1) <b>Ехать:</b> +1 клетка вверх (0 Дет.) или +2 клетки вверх (1 Дет.) — СТОП перед Обрывом.<br/>
    2) <b>Завод:</b> Мощность +1 (макс. 6). Уровни 1–3 стоят <b>0 Дет.</b>; уровни 4–6 (включая переход 3→4) стоят <b>1 Дет.</b><br/>
    3) <b>Разборка (не в Шахте):</b> стоять на месте (+1 Дет.) или отъехать на 1 клетку вниз (+2 Дет.).<br/>
    4) <b>Обрыв (стоя прямо перед ним — кл. 6, 11 или 16):</b> положите на Обрыв 1 или больше Деталей. Набралась цена (3 или 4 Дет.) — уберите Обрыв и детали, а <b>База сразу в этот же ход шагает на освободившуюся клетку</b>.<br/>
    5) <b>Ракета (в Шахте при Мощности 4+):</b> сбросьте 1 Дет. → Заправка Ракеты +1 (нужно 4/4). При Мощности ниже 4 заправка на паузе до ремонта завода.</p>
  </div>

  <div class="rule-block">
    <h4>🛡 Ход Игрока 2 — ЗАЩИТНИК (Оборона и Мины)</h4>
    <p>Выполните оба пункта (Детали общие с Логистом):</p>
    <p><b>1) Покупки за Детали (сколько угодно, можно 0):</b><br/>
    • <b>Турель на Базу (1 Дет., макс. 3):</b> гасит 1 урон при атаке жуков и снимается (потом можно купить снова).<br/>
    • <b>Мина (1 Дет., макс. 4 на всё поле):</b> сразу ставится на пустую клетку (без жуков и мин) в Зоне Базы. Взрывается на <b>1 урон ВСЕМ жукам на клетке</b>. Старые мины остаются; ставя 5-ю, просто переставьте любую старую.</p>
    <p><b>2) Выберите ОДНО базовое действие (0 Дет.):</b><br/>
    • <b>Выстрел:</b> 1 урон любому жуку на Базе, в Зоне Базы или в Точке выпуска (до 4 клеток под Базой).<br/>
    • <b>Сапёр:</b> переставить 1 Мину в Зоне Базы ИЛИ поставить новую за 0 Дет. (если в Зоне Базы 0 мин).</p>
  </div>

  <div class="rule-block">
    <h4>🦂 Ход Игрока 3 — ПОВЕЛИТЕЛЬ РОЯ</h4>
    <p><b>Шаг 1. Биомасса (макс. 9 в запасе)</b> по клетке Базы: кл. 0–4 (<b>+2</b>), кл. 5–12 (<b>+3</b>), кл. 13–19 (<b>+4</b>), Шахта кл. 20 (<b>+6</b>).</p>
    <p><b>Шаг 2. Выпуск жуков (до 2 жуков за ход)</b> в Точку выпуска на Левую или Правую дорожку (встал на Мину — взрыв сразу; новые ходят в этот же ход):<br/>
    • <b>Роевик (2 Био):</b> 1 HP, шаг +3, ближний бой на Базе (1 урон, погибает).<br/>
    • <b>Плевака (4 Био):</b> 1 HP, шаг +2, останавливается в Зоне Базы и стреляет со след. хода (в ход выпуска не стреляет; 1 урон, НЕ погибает).<br/>
    • <b>Бегемот (5 Био):</b> 2 HP, шаг +3, ближний бой на Базе (2 урона, погибает; раненый с 1 HP идёт дальше и всё равно бьёт на 2 урона).</p>
    <p><b>Шаг 3. Движение (порядок жуков выбираете вы):</b> жуки идут по клетке вверх. На Мине — 1 урон всем жукам на клетке.<br/>
    • <b>«Рывок Роя» (3 Био за всех, 1 раз за ход):</b> ВСЕ жуки делают +1 шаг вверх (Плеваки в Зоне Базы могут стоять).</p>
    <p><b>Шаг 4. Атака:</b> сначала стреляют Плеваки в Зоне Базы, затем ближний бой на Базе. В конце раунда проверяется победа Инженеров; если нет — сдвиньте Таймер раундов на +1 (после 29-го побеждает Рой).</p>
  </div>
`;
