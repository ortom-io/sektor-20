export type RoleId = 'logist' | 'defender' | 'overseer';
export type LaneId = 0 | 1; // 0 = Левая (Л), 1 = Правая (П)
export type ScreenState = 'title' | 'playing' | 'gameover';

export type TurnSubPhase =
  | 'logist_dice'
  | 'logist_action'
  | 'defender_turn'
  | 'overseer_spawn'
  | 'overseer_move'
  | 'overseer_attack';

export type SwarmKind = 'roevik' | 'plevaka' | 'begemot';

export interface SwarmUnitDef {
  kind: SwarmKind;
  name: string;
  shortName: string;
  cost: number;
  maxHp: number;
  speed: number;
  damage: number;
  ranged: boolean;
  diesOnAttack: boolean;
  desc: string;
}

export interface SwarmEntity {
  id: number;
  kind: SwarmKind;
  lane: LaneId;
  pos: number; // 0..20
  hp: number;
  maxHp: number;
  movedThisTurn: boolean;
  justSpawned?: boolean;
}

export interface MineEntity {
  id: number;
  lane: LaneId;
  pos: number; // 0..20
}

export interface ChasmState {
  id: number;
  cell: number;
  cost: number;
  invested: number;
  cleared: boolean;
}

export interface DiceOutcome {
  roll: number;
  baseParts: number;
  bonusPart: boolean;
  totalParts: number;
  inSilo: boolean;
  summary: string;
}

export interface LogEntry {
  id: number;
  round: number;
  role: RoleId | null;
  tone: 'info' | 'good' | 'warn' | 'danger' | 'swarm';
  text: string;
}

export interface GameResult {
  winner: 'engineers' | 'swarm';
  title: string;
  reason: string;
}

export interface BoardGameState {
  screen: ScreenState;
  round: number; // 1..29
  activeRole: RoleId;
  subPhase: TurnSubPhase;

  // Shared Engineer Base state
  basePos: number; // starts 2, 0..20 (can dip < 0 on fatal rollback)
  power: number; // 0..6, starts 2
  parts: number; // shared currency, starts 2
  turrets: number; // 0..3, starts 0
  rocketFuel: number; // 0..4, starts 0

  // Board entities
  chasms: ChasmState[];
  mines: MineEntity[];
  swarms: SwarmEntity[];
  nextMineId: number;
  nextSwarmId: number;

  // Swarm Overseer state
  biomass: number; // 0..9, starts 2
  spawnsThisTurn: number; // 0..2
  rushUsedThisTurn: boolean;

  // Turn flags
  lastDice: DiceOutcome | null;
  defenderActionDone: boolean;
  phaseBusy: boolean;

  // Outcome & log
  result: GameResult | null;
  logs: LogEntry[];
  nextLogId: number;
}

export type VisualEvent =
  | {
      type: 'dice';
      roll: number;
      baseParts: number;
      bonusPart: boolean;
      totalParts: number;
    }
  | { type: 'baseMove'; from: number; to: number; boost?: boolean; rollback?: boolean }
  | { type: 'partGain'; amount: number; source: 'dice' | 'dismantle' }
  | { type: 'powerUp'; power: number }
  | {
      type: 'chasmInvest';
      cell: number;
      amount: number;
      invested: number;
      cost: number;
      cleared: boolean;
    }
  | { type: 'rocketFuel'; fuel: number }
  | { type: 'turretBuilt'; turrets: number }
  | {
      type: 'minePlaced';
      lane: LaneId;
      pos: number;
      relocated?: boolean;
      fromLane?: LaneId;
      fromPos?: number;
      mineId?: number;
    }
  | { type: 'mineExplode'; lane: LaneId; pos: number; killedCount: number; woundedCount: number }
  | { type: 'defenderShot'; swarmId: number; lane: LaneId; pos: number; killed: boolean; kind: SwarmKind }
  | { type: 'biomassGain'; amount: number; total: number }
  | { type: 'swarmSpawn'; swarmId: number; lane: LaneId; pos: number; kind: SwarmKind }
  | {
      type: 'swarmMove';
      swarmId: number;
      lane: LaneId;
      from: number;
      to: number;
      kind: SwarmKind;
      isRush?: boolean;
    }
  | { type: 'swarmRush' }
  | { type: 'acidShot'; lane: LaneId; fromPos: number; toPos: number }
  | { type: 'meleeAttack'; lane: LaneId; pos: number; kind: SwarmKind; damage: number }
  | { type: 'turretBlock'; turretsLeft: number; pos: number }
  | { type: 'powerHit'; powerLeft: number; pos: number }
  | { type: 'baseRollback'; from: number; to: number }
  | { type: 'launch' }
  | { type: 'swarmVictory' };

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: {
      role: RoleId;
      pos: number;
      power: number;
      parts: number;
      turrets: number;
    };
    round: number;
    activeRole: RoleId;
    subPhase: TurnSubPhase;
    basePos: number;
    power: number;
    parts: number;
    turrets: number;
    rocketFuel: number;
    biomass: number;
    chasms: ChasmState[];
    mines: MineEntity[];
    swarms: SwarmEntity[];
    result: GameResult | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  rollDice(forcedRoll?: number): void;
  startGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
      };
      gamepad?: unknown;
      multiplayer?: unknown;
    };
  }
}
