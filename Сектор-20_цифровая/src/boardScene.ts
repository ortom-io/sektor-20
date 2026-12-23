import Phaser from 'phaser';
import { GameEngine } from './engine';
import { AudioManager } from './audio';
import {
  BIOMASS_ZONES,
  MAX_TURRETS,
  ROCKET_FUEL_TARGET,
  SWARM_UNITS,
  canLogistMove1,
  canLogistMove2,
  getBaseZoneCells,
  getChasmAhead,
  getEmptyBaseZoneCoords,
  getShootableBugs,
  getSpawnPointCell,
  getZoneBandForCell,
} from './rules';
import { LaneId, SwarmKind, VisualEvent } from './types';

const BOARD_SCALE = 1.25;
const SILO_H_RAW = 176;
const ROW_H_RAW = 88;
const BOARD_TOTAL_H = 1980 * BOARD_SCALE; // 2475
const LANE_OFFSET_X = 58;

export type PreviewAction =
  | 'none'
  | 'move1'
  | 'move2'
  | 'power'
  | 'stay'
  | 'back'
  | 'chasm'
  | 'rocket'
  | 'turret'
  | 'mine'
  | 'shoot'
  | 'sapper'
  | 'spawn_l'
  | 'spawn_r'
  | 'rush';

export type BoardPickMode =
  | { type: 'none' }
  | { type: 'mine_cell'; onPick: (lane: LaneId, pos: number) => void }
  | { type: 'shoot_bug'; onPick: (swarmId: number) => void };

interface VfxParticle {
  kind: 'smoke' | 'spark' | 'ember' | 'spore';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  grow: number;
  color: number;
  alpha: number;
  life: number;
  maxLife: number;
  drag: number;
}

interface VfxArc {
  points: { x: number; y: number }[];
  color: number;
  width: number;
  life: number;
  maxLife: number;
}

interface VfxDecal {
  kind: 'scorch' | 'acid';
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
}

interface ChasmBuildBeam {
  chasmId: number;
  cell: number;
  segmentIndex: number;
  totalSegments: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  elapsed: number;
  delay: number;
  duration: number;
  landed: boolean;
  isFinal: boolean;
}

interface ChasmVisualState {
  displayInvested: number;
  weldFlash: number;
  weldX: number;
  weldY: number;
  completeFlash: number;
  lockAnim: number;
}

interface BaseTreadMark {
  x: number;
  y: number;
  dir: number;
  color: number;
  life: number;
  maxLife: number;
}

interface CellStepFlash {
  cell: number;
  color: number;
  life: number;
  maxLife: number;
  dir: number;
}

interface MineVisual {
  container: Phaser.GameObjects.Container;
  radar: Phaser.GameObjects.Arc;
  led: Phaser.GameObjects.Arc;
  ledGlow: Phaser.GameObjects.Arc;
  lane: LaneId;
  pos: number;
}

interface SwarmVisual {
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  acidGlow?: Phaser.GameObjects.Arc;
  shadow: Phaser.GameObjects.Ellipse;
  sprite: Phaser.GameObjects.Image;
  badge: Phaser.GameObjects.Text;
  kind: SwarmKind;
}

export class BoardScene extends Phaser.Scene {
  private engine!: GameEngine;
  private audio!: AudioManager;
  private onReadyCallback?: () => void;

  private worldLampGfx!: Phaser.GameObjects.Graphics;
  private worldLamps: { x: number; y: number; color: number; phase: number; radius: number }[] = [];
  private worldVentAcc = 0;
  private boardImage!: Phaser.GameObjects.Image;
  private conveyorGfx!: Phaser.GameObjects.Graphics;
  private zoneGfx!: Phaser.GameObjects.Graphics;
  private decalGfx!: Phaser.GameObjects.Graphics;
  private cellHighlightGfx!: Phaser.GameObjects.Graphics;
  private chasmUnderGfx!: Phaser.GameObjects.Graphics;
  private chasmGfx!: Phaser.GameObjects.Graphics;
  private chasmBeamGfx!: Phaser.GameObjects.Graphics;
  private siloVfxGfx!: Phaser.GameObjects.Graphics;
  private vfxGfx!: Phaser.GameObjects.Graphics;

  // Chasm raster sprites & progressive bridge build animation state
  private chasmSprites: Map<number, Phaser.GameObjects.Image> = new Map();
  private chasmBadges: Map<number, Phaser.GameObjects.Text> = new Map();
  private chasmVisuals: Map<number, ChasmVisualState> = new Map();
  private chasmBuildBeams: ChasmBuildBeam[] = [];
  private chasmMistAcc = 0;

  // Swarm spore nest sprites at Spawn Point
  private nestLeft!: Phaser.GameObjects.Image;
  private nestRight!: Phaser.GameObjects.Image;

  // Shared Base container (spans both tracks)
  private baseContainer!: Phaser.GameObjects.Container;
  private baseUnderGfx!: Phaser.GameObjects.Graphics;
  private baseCrawlerSprite!: Phaser.GameObjects.Image;
  private baseCoreGfx!: Phaser.GameObjects.Graphics;
  private logistSprite!: Phaser.GameObjects.Image;
  private defenderSprite!: Phaser.GameObjects.Image;
  private baseLabel!: Phaser.GameObjects.Text;
  private baseTurretContainer!: Phaser.GameObjects.Container;
  private turretSprites: Phaser.GameObjects.Image[] = [];
  private baseMoveMotionTimer = 0;
  private baseHitFlashTimer = 0;
  private basePowerSurgeTimer = 0;
  private basePowerHitTimer = 0;
  private baseShieldFlashTimer = 0;
  private siloFuelFlashTimer = 0;
  private siloLastFueledIdx = -1;
  private swarmRushLinesTimer = 0;
  private pendingTurretAnimIdx = -1;
  private animatingSwarms: Set<number> = new Set();
  private animatingMines: Set<number> = new Set();
  private steamEmitAcc = 0;
  private ambientEmitAcc = 0;
  private lastVisualBasePos = 2;
  private baseMoveTween?: Phaser.Tweens.Tween;
  private baseTreadPhase = 0;
  private basePrevY = 0;
  private baseMoveDir = 0;
  private baseMoveIsBoost = false;
  private baseMoveIsRollback = false;
  private baseEngineGlow = 0;
  private baseTreadMarkAcc = 0;
  private baseDustAcc = 0;
  private pendingBaseMoveDelay = 0;
  private treadMarks: BaseTreadMark[] = [];
  private cellStepFlashes: CellStepFlash[] = [];

  // Zone badges
  private baseZoneBadge!: Phaser.GameObjects.Text;
  private spawnPointBadge!: Phaser.GameObjects.Text;
  private rocketFuelBadge!: Phaser.GameObjects.Text;

  // World-space animated D6 die near the Base
  private boardDieContainer!: Phaser.GameObjects.Container;
  private boardDieGfx!: Phaser.GameObjects.Graphics;
  private boardDieTag!: Phaser.GameObjects.Text;
  private boardDieRolling = false;
  private boardDieFace = 1;
  private boardDieTimer = 0;
  private boardDieVisibleTimer = 0;
  private boardDieTone: 'neutral' | 'good' = 'neutral';

  // Entity pools
  private minePool: Map<number, MineVisual> = new Map();
  private swarmPool: Map<number, SwarmVisual> = new Map();

  // Ambient world-space smog motes & dynamic VFX pools
  private smogMotes: { x: number; y: number; r: number; vx: number; vy: number; alpha: number; color: number }[] = [];
  private smogGfx!: Phaser.GameObjects.Graphics;
  private particles: VfxParticle[] = [];
  private arcs: VfxArc[] = [];
  private decals: VfxDecal[] = [];

  private previewAction: PreviewAction = 'none';
  private pickMode: BoardPickMode = { type: 'none' };

  public overviewMode = false;
  private targetScrollY = 1800;
  private targetZoom = 1;
  private manualFocusCell: number | null = null;
  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartScrollY = 0;

  private launchRocketGfx?: Phaser.GameObjects.Graphics;
  private launchActive = false;
  private launchProgress = 0;
  private elapsedTime = 0;

  constructor() {
    super('BoardScene');
  }

  public initDeps(engine: GameEngine, audio: AudioManager, onReady?: () => void): void {
    this.engine = engine;
    this.audio = audio;
    this.onReadyCallback = onReady;
  }

  public setPickMode(mode: BoardPickMode): void {
    this.pickMode = mode;
  }

  public setPreviewAction(action: PreviewAction): void {
    this.previewAction = action;
  }

  public preload(): void {
    this.load.image('bg_sector_reactor', 'assets/backgrounds/bg_sector_reactor.png');
    this.load.image('bg_sector_quarry', 'assets/backgrounds/bg_sector_quarry.png');
    this.load.image('bg_sector_chem', 'assets/backgrounds/bg_sector_chem.png');
    this.load.image('bg_sector_foundry', 'assets/backgrounds/bg_sector_foundry.png');
    this.load.image('bg_sector_silo', 'assets/backgrounds/bg_sector_silo.png');
    this.load.image('board_tower', 'assets/sprites/board_tower.png');
    this.load.image('base_crawler', 'assets/sprites/base_crawler.png');
    this.load.image('chasm_ravine', 'assets/sprites/chasm_ravine.png');
    this.load.image('swarm_nest', 'assets/sprites/swarm_nest.png');
    this.load.image('turret_mounted', 'assets/sprites/turret_mounted.png');
    this.load.image('engineer_1', 'assets/sprites/engineer_1.png');
    this.load.image('engineer_2', 'assets/sprites/engineer_2.png');
    this.load.image('turret', 'assets/sprites/turret.png');
    this.load.image('mine', 'assets/sprites/mine.png');
    this.load.image('part_token', 'assets/sprites/part_token.png');
    this.load.image('swarm', 'assets/sprites/swarm.png');
    this.load.image('swarm_acid', 'assets/sprites/swarm_acid.png');
    this.load.image('swarm_brute', 'assets/sprites/swarm_brute.png');
    this.load.image('power_tower', 'assets/sprites/power_tower.png');
    this.load.image('module_chem', 'assets/sprites/module_chem.png');
    this.load.image('module_steam', 'assets/sprites/module_steam.png');
    this.load.image('base_rig', 'assets/sprites/base_rig.png');
    this.load.image('quarry_cliff', 'assets/sprites/quarry_cliff.png');

    this.load.audio('bgm_quarry', 'assets/audio/bgm_quarry.mp3');
    this.load.audio('sfx_click', 'assets/audio/sfx_click.wav');
    this.load.audio('sfx_dice', 'assets/audio/sfx_dice.wav');
    this.load.audio('sfx_move', 'assets/audio/sfx_move.wav');
    this.load.audio('sfx_turret', 'assets/audio/sfx_turret.wav');
    this.load.audio('sfx_power', 'assets/audio/sfx_power.wav');
    this.load.audio('sfx_part', 'assets/audio/sfx_part.wav');
    this.load.audio('sfx_alarm', 'assets/audio/sfx_alarm.wav');
    this.load.audio('sfx_swarm', 'assets/audio/sfx_swarm.wav');
    this.load.audio('sfx_launch', 'assets/audio/sfx_launch.wav');
    this.load.audio('sfx_explosion', 'assets/audio/sfx_explosion.wav');
  }

  public create(): void {
    this.swarmPool.clear();
    this.minePool.clear();
    this.chasmSprites.clear();
    this.chasmBadges.clear();
    this.chasmVisuals.clear();
    this.chasmBuildBeams = [];
    this.chasmMistAcc = 0;
    this.turretSprites = [];
    this.worldLamps = [];
    this.worldVentAcc = 0;
    this.smogMotes = [];
    this.particles = [];
    this.arcs = [];
    this.decals = [];
    this.treadMarks = [];
    this.cellStepFlashes = [];
    this.animatingSwarms.clear();
    this.animatingMines.clear();
    this.launchActive = false;
    this.launchProgress = 0;
    this.launchRocketGfx = undefined;
    this.previewAction = 'none';
    this.pickMode = { type: 'none' };
    this.boardDieRolling = false;
    this.boardDieFace = 1;
    this.boardDieTimer = 0;
    this.boardDieVisibleTimer = 0;
    this.boardDieTone = 'neutral';
    this.overviewMode = false;
    this.targetScrollY = 1800;
    this.targetZoom = 1;
    this.manualFocusCell = null;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartScrollY = 0;
    this.baseMoveMotionTimer = 0;
    this.baseHitFlashTimer = 0;
    this.basePowerSurgeTimer = 0;
    this.basePowerHitTimer = 0;
    this.baseShieldFlashTimer = 0;
    this.siloFuelFlashTimer = 0;
    this.siloLastFueledIdx = -1;
    this.swarmRushLinesTimer = 0;
    this.pendingTurretAnimIdx = -1;
    this.steamEmitAcc = 0;
    this.ambientEmitAcc = 0;
    this.lastVisualBasePos = this.engine.state.basePos;
    this.baseMoveTween = undefined;
    this.baseTreadPhase = 0;
    this.baseMoveDir = 0;
    this.baseMoveIsBoost = false;
    this.baseMoveIsRollback = false;
    this.baseEngineGlow = 0;
    this.baseTreadMarkAcc = 0;
    this.baseDustAcc = 0;
    this.pendingBaseMoveDelay = 0;
    this.elapsedTime = 0;

    // 1 & 2. Seamless full-length world-space industrial quarry/canyon environment + flanking props & conduits
    this.buildWorldEnvironment();

    // 3. Centerpiece 0..20 board
    this.boardImage = this.add
      .image(0, 0, 'board_tower')
      .setOrigin(0.5, 0)
      .setScale(BOARD_SCALE)
      .setDepth(4);

    // 4. Board rails, biomass zones & cell labels
    this.drawBoardLabels();

    // 5. Dynamic graphics layers
    this.conveyorGfx = this.add.graphics().setDepth(4.4);
    this.zoneGfx = this.add.graphics().setDepth(4.8);
    this.decalGfx = this.add.graphics().setDepth(5.2);
    this.cellHighlightGfx = this.add.graphics().setDepth(5.6);
    this.chasmUnderGfx = this.add.graphics().setDepth(5.9);
    this.chasmGfx = this.add.graphics().setDepth(6.6);
    this.siloVfxGfx = this.add.graphics().setDepth(7.2);
    this.chasmBeamGfx = this.add.graphics().setDepth(15.5);
    this.vfxGfx = this.add.graphics().setDepth(16.5);

    // 5b. Swarm Spore Nests at Spawn Point (Left & Right tracks)
    const initSpY = this.getCellY(0);
    this.nestLeft = this.add.image(-LANE_OFFSET_X, initSpY, 'swarm_nest').setScale(0.34).setDepth(5.1).setAlpha(0.92);
    this.nestRight = this.add
      .image(LANE_OFFSET_X, initSpY, 'swarm_nest')
      .setScale(0.34)
      .setFlipX(true)
      .setDepth(5.1)
      .setAlpha(0.92);

    // 6. Shared Base container (Multi-layered Mobile Industrial Crawler Fortress)
    const startY = this.getCellY(Math.max(0, this.engine.state.basePos));
    this.basePrevY = startY;
    this.baseContainer = this.add.container(0, startY).setDepth(9);
    this.baseUnderGfx = this.add.graphics();
    this.baseCrawlerSprite = this.add.image(0, 0, 'base_crawler').setScale(0.56);
    this.baseCoreGfx = this.add.graphics();
    this.logistSprite = this.add.image(-76, -8, 'engineer_1').setScale(0.44);
    this.defenderSprite = this.add.image(76, -8, 'engineer_2').setScale(0.44);
    this.baseTurretContainer = this.add.container(0, 34);
    this.baseLabel = this.add
      .text(0, -82, '⚙ БАЗА (кл. 2)', {
        fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
        fontSize: '12px',
        color: '#fef3c7',
        backgroundColor: '#0f172af2',
        padding: { x: 8, y: 2 },
      })
      .setOrigin(0.5);
    this.baseContainer.add([
      this.baseUnderGfx,
      this.baseCrawlerSprite,
      this.baseCoreGfx,
      this.logistSprite,
      this.defenderSprite,
      this.baseTurretContainer,
      this.baseLabel,
    ]);

    // 7. Zone & Rocket badges
    this.baseZoneBadge = this.add
      .text(-166, this.getCellY(1), '🛡 ЗОНА БАЗЫ', {
        fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
        fontSize: '10.5px',
        color: '#bae6fd',
        backgroundColor: '#0c4a6eee',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(1, 0.5)
      .setDepth(11.5);

    this.spawnPointBadge = this.add
      .text(-166, this.getCellY(0), '🥚 ТОЧКА ВЫПУСКА', {
        fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
        fontSize: '10.5px',
        color: '#fecaca',
        backgroundColor: '#7f1d1dee',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(1, 0.5)
      .setDepth(11.5);

    this.rocketFuelBadge = this.add
      .text(0, 26, `⛽ ЗАПРАВКА РАКЕТЫ: 0/${ROCKET_FUEL_TARGET}`, {
        fontFamily: 'SteelMono, monospace',
        fontSize: '11.5px',
        color: '#fef08a',
        backgroundColor: '#0f172ae6',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(11.5);

    // 8. World-space D6 visualizer
    this.boardDieContainer = this.add.container(0, 0).setDepth(19).setVisible(false);
    this.boardDieGfx = this.add.graphics();
    this.boardDieTag = this.add
      .text(0, 34, '', {
        fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
        fontSize: '12px',
        color: '#ffffff',
        backgroundColor: '#0f172aee',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5);
    this.boardDieContainer.add([this.boardDieGfx, this.boardDieTag]);

    // 9. Camera pan + board click picking
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartScrollY = this.cameras.main.scrollY;
    });
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dist = Math.hypot(pointer.x - this.dragStartX, pointer.y - this.dragStartY);
      if (dist > 7) this.dragMoved = true;
      if (this.overviewMode) return;
      if (this.dragMoved) {
        this.manualFocusCell = null;
        const dy = (this.dragStartY - pointer.y) / Math.max(0.4, this.cameras.main.zoom);
        this.targetScrollY = Phaser.Math.Clamp(this.camStartScrollY + dy, -100, BOARD_TOTAL_H + 100);
      }
    });
    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const wasClick = this.isDragging && !this.dragMoved;
      this.isDragging = false;
      if (wasClick) {
        this.handleBoardClick(pointer);
      }
    });
    this.input.on('wheel', (_ptr: unknown, _objs: unknown, _dx: number, dy: number) => {
      if (this.overviewMode) return;
      this.manualFocusCell = null;
      this.targetScrollY = Phaser.Math.Clamp(this.targetScrollY + dy * 0.65, -80, BOARD_TOTAL_H + 80);
    });

    const onResize = (): void => {
      this.updateCameraFraming(true);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });

    this.engine.off('stateChanged', this.onEngineStateChanged, this);
    this.engine.off('visualEvent', this.handleVisualEvent, this);
    this.engine.on('stateChanged', this.onEngineStateChanged, this);
    this.engine.on('visualEvent', this.handleVisualEvent, this);

    this.syncFromState();
    this.updateCameraFraming(true);

    if (this.onReadyCallback) {
      this.onReadyCallback();
    }
  }

  private drawBaseDynamicOverlays(timeSec: number): void {
    const st = this.engine.state;
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.5);
    const fastPulse = 0.5 + 0.5 * Math.sin(timeSec * 12);
    const isMoving = this.baseMoveMotionTimer > 0;
    const engBoost = this.baseEngineGlow;

    // 1. Underglow, grounded shadow, directional headlamps & exhaust glow beneath crawler
    const ug = this.baseUnderGfx;
    ug.clear();
    // Drop shadow
    ug.fillStyle(0x020617, 0.58);
    ug.fillRoundedRect(-146, -64, 292, 138, 12);
    // Role-tinted perimeter rim under crawler
    const roleCol =
      st.activeRole === 'logist' ? 0xf59e0b : st.activeRole === 'defender' ? 0x38bdf8 : 0xc084fc;
    ug.lineStyle(2.5, roleCol, 0.42 + 0.35 * pulse);
    ug.strokeRoundedRect(-144, -68, 288, 136, 10);

    // Directional headlights (advancing up) or reverse warning lamps (backing down)
    if (isMoving && this.baseMoveDir < 0) {
      const beamCol = this.baseMoveIsBoost ? 0xfdba74 : 0xbae6fd;
      const beamAlpha = (0.16 + 0.14 * fastPulse) * Math.max(0.4, engBoost);
      for (const hx of [-64, 64]) {
        ug.fillStyle(beamCol, beamAlpha);
        ug.fillTriangle(hx - 8, -64, hx + 8, -64, hx - 28, -118);
        ug.fillTriangle(hx - 8, -64, hx + 8, -64, hx + 28, -118);
        ug.fillStyle(0xffffff, 0.85);
        ug.fillCircle(hx, -64, 4);
      }
    } else if (isMoving && this.baseMoveDir > 0) {
      const revCol = this.baseMoveIsRollback ? 0xef4444 : 0xfbbf24;
      for (const rx of [-64, 64]) {
        ug.fillStyle(revCol, 0.25 + 0.45 * fastPulse);
        ug.fillCircle(rx, 66, 14 + fastPulse * 5);
        ug.fillStyle(0xfef08a, 0.9);
        ug.fillCircle(rx, 64, 4);
      }
    }

    // Exhaust glow / thruster flare at rear twin vents when moving or high power
    if (isMoving || st.power >= 4) {
      const heatAlpha = isMoving ? 0.55 + 0.35 * engBoost : 0.22 + 0.12 * pulse;
      const heatCol = this.baseMoveIsRollback
        ? 0xef4444
        : this.baseMoveIsBoost
        ? 0xf97316
        : isMoving
        ? 0xfbbf24
        : 0x38bdf8;
      const rOuter = isMoving ? (this.baseMoveIsBoost ? 22 : 16) + fastPulse * 4 : 10;
      for (const ex of [-94, 94]) {
        ug.fillStyle(heatCol, heatAlpha);
        ug.fillCircle(ex, 62, rOuter);
        if (isMoving) {
          ug.fillStyle(0xfef08a, 0.75 * engBoost);
          ug.fillCircle(ex, 62, rOuter * 0.45);
          // Distinct twin afterburner flame cones for +2 Overdrive boost!
          if (this.baseMoveIsBoost && this.baseMoveDir < 0) {
            const flameLen = 46 + fastPulse * 26;
            ug.fillStyle(0xf97316, 0.85 * Math.max(0.45, engBoost));
            ug.fillTriangle(ex - 13, 64, ex + 13, 64, ex, 64 + flameLen);
            ug.fillStyle(0xfef08a, 0.95 * Math.max(0.5, engBoost));
            ug.fillTriangle(ex - 6, 64, ex + 6, 64, ex, 64 + flameLen * 0.65);
          }
        }
      }
    }

    // 2. Dynamic Core, Power LEDs, Engineer Halos & Spinning Tank Treads on top of chassis
    const cg = this.baseCoreGfx;
    cg.clear();

    // Central reactor core glow scaled by Power (0..6) + movement engine surge
    const powerRatio = st.power / 6;
    if (st.power === 0) {
      // Critical flickering red/amber short-circuit warning
      cg.fillStyle(0xef4444, 0.3 + 0.45 * fastPulse);
      cg.fillCircle(0, -4, 18 + fastPulse * 5);
      cg.lineStyle(2, 0xfca5a5, 0.7 * fastPulse);
      cg.strokeCircle(0, -4, 22);
    } else {
      const coreCol = this.baseMoveIsBoost && isMoving ? 0xf97316 : st.power >= 4 ? 0x22d3ee : 0x38bdf8;
      const surgeBoost =
        (this.basePowerSurgeTimer > 0 ? 14 * (this.basePowerSurgeTimer / 0.65) : 0) + engBoost * 11;
      cg.fillStyle(coreCol, (0.2 + 0.28 * powerRatio + 0.22 * engBoost) * (0.75 + 0.25 * pulse));
      cg.fillCircle(0, -4, 18 + powerRatio * 14 + surgeBoost);
      cg.fillStyle(0xe0f2fe, 0.58 + 0.35 * pulse);
      cg.fillCircle(0, -4, 6 + powerRatio * 4 + engBoost * 3);
      // Glowing conduit pulse lines radiating from reactor core to both tread drives
      cg.lineStyle(2 + engBoost * 1.5, coreCol, 0.38 + 0.4 * Math.max(pulse * powerRatio, engBoost));
      cg.lineBetween(-106, -4, -14, -4);
      cg.lineBetween(14, -4, 106, -4);
      if (st.power >= 4 || isMoving) {
        cg.lineStyle(1.6, this.baseMoveIsBoost && isMoving ? 0xfef08a : 0x67e8f9, 0.55 * pulse + 0.3 * engBoost);
        cg.strokeCircle(0, -4, 24 + pulse * 4 + engBoost * 4);
      }
    }

    // Mechanical gear-ring pulse around reactor core during Factory Power Upgrade
    if (this.basePowerSurgeTimer > 0) {
      const sr = this.basePowerSurgeTimer / 0.65;
      const gearR = 26 + (1 - sr) * 32;
      cg.lineStyle(3, 0x67e8f9, 0.85 * sr);
      cg.strokeCircle(0, -4, gearR);
      const teeth = 8;
      const rot = timeSec * 7;
      for (let t = 0; t < teeth; t++) {
        const a = rot + (t * Math.PI * 2) / teeth;
        cg.lineStyle(3.5, 0xfef08a, 0.9 * sr);
        cg.lineBetween(
          Math.cos(a) * (gearR - 4),
          -4 + Math.sin(a) * (gearR - 4),
          Math.cos(a) * (gearR + 7),
          -4 + Math.sin(a) * (gearR + 7)
        );
      }
    }

    // Diegetic 6-segment Power Bar LEDs along upper bulkhead (with surge sweep / hit flicker)
    const ledStartX = -35;
    const ledY = -44;
    cg.fillStyle(0x0f172a, 0.88);
    cg.fillRoundedRect(ledStartX - 5, ledY - 5, 80, 10, 3);
    const surgeSweep = this.basePowerSurgeTimer > 0 ? (1 - this.basePowerSurgeTimer / 0.65) * 6 : -1;
    for (let i = 0; i < 6; i++) {
      const lx = ledStartX + i * 14;
      const lit = i < st.power;
      let ledColor = lit ? (i >= 3 ? 0x22d3ee : 0x38bdf8) : 0x1e293b;
      if (this.basePowerHitTimer > 0 && (i === st.power || (lit && Math.sin(timeSec * 48 + i) > 0.2))) {
        ledColor = 0xef4444;
      } else if (surgeSweep >= 0 && lit && Math.abs(i - surgeSweep) < 1.3) {
        ledColor = 0xfef08a;
      }
      cg.fillStyle(ledColor, lit || this.basePowerHitTimer > 0 ? 0.95 : 0.75);
      cg.fillRect(lx, ledY - 3, 10, 6);
      if (lit) {
        cg.fillStyle(0xffffff, 0.45 * pulse);
        cg.fillRect(lx + 1, ledY - 2, 8, 2);
      }
    }

    // Emerald energy shield barrier arc when a Turret absorbs Swarm damage
    if (this.baseShieldFlashTimer > 0) {
      const sf = this.baseShieldFlashTimer / 0.55;
      cg.lineStyle(10, 0x22c55e, 0.28 * sf);
      cg.beginPath();
      cg.arc(0, 18, 126, 0.12 * Math.PI, 0.88 * Math.PI, false);
      cg.strokePath();
      cg.lineStyle(4, 0x86efac, 0.95 * sf);
      cg.beginPath();
      cg.arc(0, 18, 126, 0.12 * Math.PI, 0.88 * Math.PI, false);
      cg.strokePath();
      cg.lineStyle(2, 0xffffff, 0.85 * sf);
      cg.beginPath();
      cg.arc(0, 18, 122, 0.18 * Math.PI, 0.82 * Math.PI, false);
      cg.strokePath();
    }

    // Active engineer deck highlight ring
    if (st.activeRole === 'logist') {
      cg.lineStyle(2, 0xfbbf24, 0.65 + 0.3 * pulse);
      cg.strokeCircle(-76, 4, 22 + pulse * 2);
      cg.fillStyle(0xfbbf24, 0.14);
      cg.fillCircle(-76, 4, 20);
    } else if (st.activeRole === 'defender') {
      cg.lineStyle(2, 0x38bdf8, 0.65 + 0.3 * pulse);
      cg.strokeCircle(76, 4, 22 + pulse * 2);
      cg.fillStyle(0x38bdf8, 0.14);
      cg.fillCircle(76, 4, 20);
    }

    // Velocity-synced Animated Caterpillar Treads (left & right track housings)
    const treadSpacing = 13;
    const treadOffset = ((this.baseTreadPhase % treadSpacing) + treadSpacing) % treadSpacing;
    const cleatCol = !isMoving
      ? 0x94a3b8
      : this.baseMoveIsRollback
      ? 0xf87171
      : this.baseMoveIsBoost
      ? 0xfbbf24
      : 0x7dd3fc;
    const cleatAlpha = isMoving ? 0.92 : 0.28;

    for (const side of [-1, 1]) {
      const tx0 = side < 0 ? -136 : 112;
      const tw = 24;
      // Subtle dark tread channel highlight when moving so rolling bars pop crisply
      if (isMoving) {
        cg.fillStyle(0x090d14, 0.45);
        cg.fillRect(tx0, -58, tw, 116);
      }
      for (let ty = -56 + treadOffset; ty <= 54; ty += treadSpacing) {
        // Dark steel grouser groove
        cg.fillStyle(0x0f172a, isMoving ? 0.88 : 0.35);
        cg.fillRect(tx0 + 1, ty - 2, tw - 2, 5);
        // Bright specular metallic / heat-lit tread cleat
        cg.fillStyle(cleatCol, cleatAlpha);
        cg.fillRect(tx0 + 2, ty - 1, tw - 4, 2.5);
      }
      // Front & rear drive sprocket glow indicators while treads spin
      if (isMoving) {
        cg.lineStyle(1.8, cleatCol, 0.55 + 0.35 * fastPulse);
        cg.strokeRect(tx0, -58, tw, 116);
        cg.fillStyle(cleatCol, 0.75 * fastPulse);
        cg.fillRect(tx0 + 4, -56, tw - 8, 4);
        cg.fillRect(tx0 + 4, 52, tw - 8, 4);
      }
    }

    // Turret hardpoint status rings (green LED on active turrets, dim amber on empty sockets)
    const socketXs = [-42, 0, 42];
    for (let i = 0; i < MAX_TURRETS; i++) {
      const sx = socketXs[i];
      const sy = 34;
      const active = i < st.turrets;
      if (active) {
        cg.lineStyle(1.8, 0x4ade80, 0.55 + 0.35 * pulse);
        cg.strokeCircle(sx, sy, 17);
      } else {
        cg.lineStyle(1.2, 0x64748b, 0.35);
        cg.strokeCircle(sx, sy, 13);
      }
    }
  }

  private handleBoardClick(pointer: Phaser.Input.Pointer): void {
    const st = this.engine.state;
    if (st.screen !== 'playing' || st.phaseBusy) return;

    const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
    const wx = worldPt.x;
    const wy = worldPt.y;

    // 1. Active pick mode: Mine placement cell
    if (this.pickMode.type === 'mine_cell') {
      const coords = getEmptyBaseZoneCoords(st);
      let best: { lane: LaneId; pos: number; dist: number } | null = null;
      for (const c of coords) {
        const cx = c.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const cy = this.getCellY(c.pos);
        const d = Math.hypot(wx - cx, wy - cy);
        if (d < 54 && (!best || d < best.dist)) {
          best = { lane: c.lane, pos: c.pos, dist: d };
        }
      }
      if (best) {
        this.audio.play('sfx_click', 0.45);
        this.pickMode.onPick(best.lane, best.pos);
      }
      return;
    }

    // 2. Active pick mode: Defender Shot target bug
    if (this.pickMode.type === 'shoot_bug') {
      const bugs = getShootableBugs(st);
      let bestId: number | null = null;
      let bestDist = 48;
      for (const sw of bugs) {
        const sv = this.swarmPool.get(sw.id);
        if (!sv) continue;
        const d = Math.hypot(wx - sv.container.x, wy - sv.container.y);
        if (d < bestDist) {
          bestDist = d;
          bestId = sw.id;
        }
      }
      if (bestId !== null) {
        this.audio.play('sfx_click', 0.45);
        this.pickMode.onPick(bestId);
      }
      return;
    }

    // 3. Overseer Move step: clicking an unmoved bug moves it!
    if (st.activeRole === 'overseer' && st.subPhase === 'overseer_move') {
      let bestId: number | null = null;
      let bestDist = 46;
      for (const sw of st.swarms) {
        if (sw.movedThisTurn) continue;
        const sv = this.swarmPool.get(sw.id);
        if (!sv) continue;
        const d = Math.hypot(wx - sv.container.x, wy - sv.container.y);
        if (d < bestDist) {
          bestDist = d;
          bestId = sw.id;
        }
      }
      if (bestId !== null) {
        this.audio.play('sfx_click', 0.4);
        this.engine.doOverseerMoveBug(bestId);
      }
    }
  }

  private onEngineStateChanged = (): void => {
    this.previewAction = 'none';
    this.syncFromState();
  };

  public startDiceRollVisual(): void {
    if (!this.boardDieContainer || !this.boardDieContainer.active) return;
    this.boardDieRolling = true;
    this.boardDieTone = 'neutral';
    this.boardDieTimer = 0;
    this.boardDieVisibleTimer = 1.6;
    this.boardDieFace = 1 + Math.floor(Math.random() * 6);
    const cellY = this.getCellY(this.engine.state.basePos) - 22;
    this.boardDieContainer.setPosition(-158, cellY).setScale(0.95).setAlpha(1).setVisible(true);
    this.boardDieTag.setText('БРОСОК D6...').setBackgroundColor('#1e293bee').setColor('#fde68a');
    this.redrawBoardDie();
  }

  private showLandedBoardDie(roll: number, bonusPart: boolean, totalParts: number): void {
    if (!this.boardDieContainer || !this.boardDieContainer.active) return;
    this.boardDieRolling = false;
    this.boardDieFace = roll;
    this.boardDieVisibleTimer = 1.6;
    this.boardDieTone = bonusPart ? 'good' : 'neutral';

    const cellY = this.getCellY(this.engine.state.basePos) - 22;
    this.boardDieContainer.setPosition(-158, cellY).setRotation(0).setAlpha(1).setVisible(true);

    if (bonusPart) {
      this.boardDieTag
        .setText(`[${roll}] +${totalParts} ДЕТ. (БОНУС!)`)
        .setBackgroundColor('#065f46f0')
        .setColor('#bbf7d0');
    } else {
      this.boardDieTag
        .setText(`[${roll}] +${totalParts} ДЕТ.`)
        .setBackgroundColor('#1e293bf0')
        .setColor('#e2e8f0');
    }

    this.redrawBoardDie();
    this.boardDieContainer.setScale(1.25);
    this.tweens.add({
      targets: this.boardDieContainer,
      scale: 1,
      duration: 240,
      ease: 'Back.easeOut',
    });
  }

  private redrawBoardDie(): void {
    const g = this.boardDieGfx;
    if (!g || !g.active) return;
    g.clear();
    const size = 42;
    const half = size / 2;
    const borderCol = this.boardDieTone === 'good' ? 0x22c55e : this.boardDieRolling ? 0xfbbf24 : 0x94a3b8;
    const glowCol = this.boardDieTone === 'good' ? 0x4ade80 : this.boardDieRolling ? 0xf59e0b : 0x64748b;

    g.fillStyle(glowCol, 0.38);
    g.fillRoundedRect(-half - 5, -half - 5, size + 10, size + 10, 10);
    g.fillStyle(0xf8fafc, 1);
    g.fillRoundedRect(-half, -half, size, size, 7);
    g.lineStyle(3, borderCol, 1);
    g.strokeRoundedRect(-half, -half, size, size, 7);

    const pipOffsets: Record<number, [number, number][]> = {
      1: [[0, 0]],
      2: [
        [-10, -10],
        [10, 10],
      ],
      3: [
        [-10, -10],
        [0, 0],
        [10, 10],
      ],
      4: [
        [-10, -10],
        [10, -10],
        [-10, 10],
        [10, 10],
      ],
      5: [
        [-10, -10],
        [10, -10],
        [0, 0],
        [-10, 10],
        [10, 10],
      ],
      6: [
        [-10, -11],
        [10, -11],
        [-10, 0],
        [10, 0],
        [-10, 11],
        [10, 11],
      ],
    };
    const pipColor = this.boardDieTone === 'good' ? 0x15803d : 0x0f172a;
    g.fillStyle(pipColor, 1);
    for (const [px, py] of pipOffsets[this.boardDieFace] || pipOffsets[1]) {
      g.fillCircle(px, py, 3.8);
    }
  }

  private ensureFeatheredBiomeTexture(
    srcKey: string,
    outKey: string,
    fadeTopFrac: number,
    fadeBottomFrac: number,
    fadeSideFrac = 0
  ): string {
    if (this.textures.exists(outKey)) return outKey;
    const srcTex = this.textures.get(srcKey);
    const srcImg = srcTex?.getSourceImage() as HTMLImageElement | HTMLCanvasElement | undefined;
    if (!srcImg) return srcKey;

    const tw = 1024;
    const th = 512;
    const canvasTex = this.textures.createCanvas(outKey, tw, th);
    if (!canvasTex) return srcKey;
    const ctx = canvasTex.getContext();
    ctx.clearRect(0, 0, tw, th);
    ctx.drawImage(srcImg, 0, 0, tw, th);

    if (fadeTopFrac > 0 || fadeBottomFrac > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';
      const gradV = ctx.createLinearGradient(0, 0, 0, th);
      if (fadeTopFrac > 0) {
        gradV.addColorStop(0, 'rgba(255,255,255,0)');
        gradV.addColorStop(Math.min(0.46, fadeTopFrac), 'rgba(255,255,255,1)');
      } else {
        gradV.addColorStop(0, 'rgba(255,255,255,1)');
      }
      if (fadeBottomFrac > 0) {
        gradV.addColorStop(Math.max(0.54, 1 - fadeBottomFrac), 'rgba(255,255,255,1)');
        gradV.addColorStop(1, 'rgba(255,255,255,0)');
      } else {
        gradV.addColorStop(1, 'rgba(255,255,255,1)');
      }
      ctx.fillStyle = gradV;
      ctx.fillRect(0, 0, tw, th);
      ctx.restore();
    }

    if (fadeSideFrac > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-in';
      const gradH = ctx.createLinearGradient(0, 0, tw, 0);
      gradH.addColorStop(0, 'rgba(255,255,255,0)');
      gradH.addColorStop(Math.min(0.44, fadeSideFrac), 'rgba(255,255,255,1)');
      gradH.addColorStop(Math.max(0.56, 1 - fadeSideFrac), 'rgba(255,255,255,1)');
      gradH.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gradH;
      ctx.fillRect(0, 0, tw, th);
      ctx.restore();
    }

    canvasTex.refresh();
    return outKey;
  }

  private buildWorldEnvironment(): void {
    const WORLD_BG_W = 8000;

    // Ensure power-of-two feathered biome textures for seamless vertical transitions
    const chemKey = this.ensureFeatheredBiomeTexture('bg_sector_chem', 'bg_sector_chem_feather', 0.2, 0.2, 0);
    const quarryKey = this.ensureFeatheredBiomeTexture('bg_sector_quarry', 'bg_sector_quarry_feather', 0.24, 0.24, 0);
    const siloKey = this.ensureFeatheredBiomeTexture('bg_sector_silo', 'bg_sector_silo_feather', 0.22, 0.22, 0.18);

    // 1. Full-length world-space evolving biome stack (scrollFactor = 1, moves & zooms with board)
    // Upper base: High-tech / nuclear foundry plating (y = -1800 .. 1600)
    this.add
      .tileSprite(0, -100, WORLD_BG_W, 3400, 'bg_sector_foundry')
      .setTileScale(0.65, 0.65)
      .setTint(0xc0c8d2)
      .setDepth(0.0);

    // Lower base: Dark industrial reactor foundation (y = 1800 .. 4200, extends well below cell 0)
    this.add
      .tileSprite(0, 3000, WORLD_BG_W, 2400, 'bg_sector_reactor')
      .setTileScale(0.65, 0.65)
      .setTint(0xbac2cc)
      .setDepth(0.05);

    // Sectors 3-4 (cells 5-12): Grimy chemical pipes & grates trench (y = 840 .. 2020)
    this.add
      .tileSprite(0, 1430, WORLD_BG_W, 1180, chemKey)
      .setTileScale(0.72, 1180 / 512)
      .setTint(0xc4cabf)
      .setDepth(0.2);

    // Sectors 1-2 (cells 1-4): Dusty earthy industrial quarry canyon (y = 1720 .. 2460)
    this.add
      .tileSprite(0, 2090, WORLD_BG_W, 740, quarryKey)
      .setTileScale(0.72, 740 / 512)
      .setTint(0xd2c3b2)
      .setDepth(0.3);

    // Cell 20 Rocket Silo: Reinforced launchpad / blast-deflector complex framing the Silo
    this.add
      .image(0, this.getCellY(20), siloKey)
      .setDisplaySize(1580, 790)
      .setTint(0xd6d1c6)
      .setDepth(0.45);

    // 2. Subtle world-space sector transition seams & horizontal drainage trenches
    const terrainDetailGfx = this.add.graphics().setDepth(1.2);
    const sectorSeams = [
      { y: 220, col: 0x38bdf8 },   // Silo perimeter bulkhead
      { y: 990, col: 0x84cc16 },   // Foundry <-> Chemical trench bulkhead
      { y: 1870, col: 0xd97706 },  // Chemical trench <-> Quarry canyon berm
      { y: 2310, col: 0xf59e0b },  // Quarry canyon <-> Reactor foundation dock
    ];
    for (const seam of sectorSeams) {
      terrainDetailGfx.fillStyle(0x090c10, 0.42);
      terrainDetailGfx.fillRect(-1600, seam.y - 7, 3200, 14);
      terrainDetailGfx.lineStyle(2, 0x334155, 0.55);
      terrainDetailGfx.lineBetween(-1600, seam.y - 6, 1600, seam.y - 6);
      terrainDetailGfx.lineBetween(-1600, seam.y + 6, 1600, seam.y + 6);
      // Bolted expansion joints along the bulkhead seam
      for (let sx = -1200; sx <= 1200; sx += 120) {
        if (Math.abs(sx) < 195) continue;
        terrainDetailGfx.fillStyle(0x1e293b, 0.72);
        terrainDetailGfx.fillRect(sx - 18, seam.y - 5, 36, 10);
        terrainDetailGfx.fillStyle(seam.col, 0.26);
        terrainDetailGfx.fillRect(sx - 12, seam.y - 1.5, 24, 3);
      }
    }

    // 3. World-space ambient drifting smog & canyon mist (moves with camera)
    this.smogGfx = this.add.graphics().setDepth(1.6);
    for (let i = 0; i < 46; i++) {
      const sy = -220 + Math.random() * (BOARD_TOTAL_H + 540);
      const col =
        sy < 320
          ? 0x94a3b8 // Launchpad exhaust haze
          : sy < 1000
          ? 0x38bdf8 // Foundry cool vapor
          : sy < 1880
          ? 0x84cc16 // Chemical sector smog
          : sy < 2320
          ? 0xd97706 // Quarry ochre dust
          : 0x65a30d; // Reactor pit fumes
      this.smogMotes.push({
        x: (Math.random() - 0.5) * 2200,
        y: sy,
        r: 28 + Math.random() * 68,
        vx: (Math.random() - 0.5) * 16,
        vy: -5 - Math.random() * 11,
        alpha: 0.028 + Math.random() * 0.042,
        color: col,
      });
    }

    // 4. Flanking world-space quarry structures, machinery & cliffs with grounded shadows
    const propShadowGfx = this.add.graphics().setDepth(1.9);
    const placeProp = (
      x: number,
      y: number,
      key: string,
      scale: number,
      depth: number,
      alpha = 0.92,
      flipX = false
    ) => {
      const rShadow = 140 * scale;
      propShadowGfx.fillStyle(0x04070b, 0.52);
      propShadowGfx.fillEllipse(x + 8, y + 10, rShadow * 2.1, rShadow * 1.55);
      const img = this.add.image(x, y, key).setScale(scale).setDepth(depth).setAlpha(alpha);
      if (flipX) img.setFlipX(true);
    };

    // Near-flank industrial installations integrated along the track
    placeProp(-305, this.getCellY(0) + 12, 'base_rig', 0.39, 2.2, 0.94, true);
    placeProp(308, this.getCellY(1) + 10, 'module_steam', 0.36, 2.2, 0.9, true);
    placeProp(-292, this.getCellY(4), 'module_steam', 0.41, 2.2, 0.94, false);
    placeProp(296, this.getCellY(7), 'module_chem', 0.41, 2.2, 0.94, false);
    placeProp(292, this.getCellY(12), 'power_tower', 0.52, 2.5, 0.95, false);
    placeProp(-308, this.getCellY(14) + 8, 'module_chem', 0.38, 2.2, 0.9, false);

    // Mid/outer canyon props so wide & overview framing feels richly built-out
    placeProp(-392, this.getCellY(9) - 10, 'module_chem', 0.35, 2.1, 0.86, true);
    placeProp(-322, this.getCellY(18) + 12, 'power_tower', 0.44, 2.4, 0.92, true);
    placeProp(336, this.getCellY(17) - 8, 'module_steam', 0.38, 2.2, 0.9, true);
    placeProp(470, this.getCellY(14) + 20, 'base_rig', 0.35, 2.1, 0.84, false);
    placeProp(-340, this.getCellY(20) + 10, 'base_rig', 0.34, 2.2, 0.9, true);
    placeProp(340, this.getCellY(20) + 10, 'base_rig', 0.34, 2.2, 0.9, false);

    // 5. Track Embankment, Retaining Walls, Caution Stripes, Industrial Pipes & Power Cables
    const envGfx = this.add.graphics().setDepth(3.2);
    const trackTop = -26;
    const trackBot = BOARD_TOTAL_H + 38;
    const trackH = trackBot - trackTop;

    // Grounded drop shadow under the entire track structure
    envGfx.fillStyle(0x02060c, 0.62);
    envGfx.fillRoundedRect(-204, trackTop - 6, 408, trackH + 16, 12);

    // Reinforced steel & concrete track foundation shoulders
    envGfx.fillStyle(0x1b222c, 0.96);
    envGfx.fillRoundedRect(-190, trackTop, 380, trackH, 8);
    envGfx.lineStyle(2.5, 0x334155, 0.9);
    envGfx.strokeRoundedRect(-190, trackTop, 380, trackH, 8);

    // Side structural buttress ribs every cell
    for (let c = 0; c <= 20; c++) {
      const cy = this.getCellY(c);
      for (const side of [-1, 1]) {
        const bx = side < 0 ? -198 : 178;
        envGfx.fillStyle(0x283240, 0.95);
        envGfx.fillRect(bx, cy - 12, 20, 24);
        envGfx.lineStyle(1.2, 0x475569, 0.7);
        envGfx.strokeRect(bx, cy - 12, 20, 24);
        // Rivet bolt dots
        envGfx.fillStyle(0x64748b, 0.8);
        envGfx.fillCircle(bx + 5, cy - 7, 1.8);
        envGfx.fillCircle(bx + 15, cy + 7, 1.8);
      }
    }

    // Helper to draw diagonal yellow-black caution stripe curbs
    const drawHazardStrip = (x: number, y: number, w: number, h: number) => {
      envGfx.fillStyle(0x0f172a, 0.94);
      envGfx.fillRect(x, y, w, h);
      envGfx.fillStyle(0xd97706, 0.85);
      const step = 12;
      for (let sy = y - w; sy < y + h; sy += step) {
        const y1 = Math.max(y, sy);
        const y2 = Math.min(y + h, sy + 6);
        if (y2 > y1) {
          envGfx.fillRect(x + 1, y1, w - 2, y2 - y1);
        }
      }
      envGfx.lineStyle(1, 0x475569, 0.8);
      envGfx.strokeRect(x, y, w, h);
    };

    // Caution aprons at Reactor Dock (cell 0), Chasm abutments (7, 12, 17), and Silo (cell 20)
    drawHazardStrip(-188, this.getCellY(0) - 44, 12, 96);
    drawHazardStrip(176, this.getCellY(0) - 44, 12, 96);
    for (const chCell of [7, 12, 17]) {
      const cy = this.getCellY(chCell);
      drawHazardStrip(-188, cy - 42, 12, 84);
      drawHazardStrip(176, cy - 42, 12, 84);
    }
    drawHazardStrip(-188, 12, 14, SILO_H_RAW * BOARD_SCALE - 24);
    drawHazardStrip(174, 12, 14, SILO_H_RAW * BOARD_SCALE - 24);

    // Parallel industrial coolant pipes & insulated power cable conduits flanking the track
    const pipeRuns = [
      { x: -206, w: 7, col: 0x475569, hi: 0x94a3b8 }, // Left main steam pipe
      { x: -217, w: 4, col: 0x78350f, hi: 0xd97706 }, // Left copper power cable
      { x: 202, w: 6, col: 0x334155, hi: 0x64748b },  // Right main coolant pipe
      { x: 211, w: 3.5, col: 0x1e3a5f, hi: 0x38bdf8 }, // Right high-voltage conduit
    ];
    for (const pr of pipeRuns) {
      envGfx.fillStyle(0x05080d, 0.55);
      envGfx.fillRect(pr.x - pr.w * 0.5 + 2, trackTop + 14, pr.w, trackH - 28);
      envGfx.fillStyle(pr.col, 0.94);
      envGfx.fillRect(pr.x - pr.w * 0.5, trackTop + 12, pr.w, trackH - 24);
      envGfx.fillStyle(pr.hi, 0.32);
      envGfx.fillRect(pr.x - pr.w * 0.5 + 1, trackTop + 12, Math.max(1.5, pr.w * 0.35), trackH - 24);
    }

    // Pipe flange clamps & junction boxes along the pipes
    for (let py = 80; py <= BOARD_TOTAL_H - 40; py += 165) {
      for (const px of [-206, 202]) {
        envGfx.fillStyle(0x1e293b, 0.96);
        envGfx.fillRoundedRect(px - 7, py - 4, 14, 8, 2);
        envGfx.lineStyle(1, 0x64748b, 0.75);
        envGfx.strokeRoundedRect(px - 7, py - 4, 14, 8, 2);
      }
    }

    // Branching feeder pipes / cables connecting the track embankment to flanking machinery
    const feeders: [number, number, number, number, number][] = [
      [-217, this.getCellY(0) + 12, -295, this.getCellY(0) + 12, 0xd97706],
      [-206, this.getCellY(4), -280, this.getCellY(4), 0x64748b],
      [202, this.getCellY(7), 282, this.getCellY(7), 0x84cc16],
      [211, this.getCellY(12), 280, this.getCellY(12), 0x38bdf8],
      [-217, this.getCellY(18) + 12, -310, this.getCellY(18) + 12, 0x38bdf8],
      [202, this.getCellY(17) - 8, 320, this.getCellY(17) - 8, 0x94a3b8],
      [-206, this.getCellY(20) + 10, -325, this.getCellY(20) + 10, 0xf59e0b],
      [202, this.getCellY(20) + 10, 325, this.getCellY(20) + 10, 0xf59e0b],
    ];
    for (const [x1, y1, x2, y2, accent] of feeders) {
      envGfx.lineStyle(7, 0x090d14, 0.65);
      envGfx.lineBetween(x1, y1 + 2, x2, y2 + 2);
      envGfx.lineStyle(4.5, 0x334155, 0.95);
      envGfx.lineBetween(x1, y1, x2, y2);
      envGfx.lineStyle(1.4, accent, 0.55);
      envGfx.lineBetween(x1, y1 - 1, x2, y2 - 1);
    }

    // 6. Trackside industrial stanchion lamps (mounted along both sides, animated in simUpdate)
    this.worldLampGfx = this.add.graphics().setDepth(3.6);
    for (let c = 0; c <= 20; c += 2) {
      const cy = this.getCellY(c);
      const lampCol =
        c === 20
          ? 0xf59e0b // Silo launchpad gold floodlights
          : c >= 13
          ? 0x38bdf8 // Foundry cyan lamps
          : c >= 5
          ? 0x84cc16 // Chemical sector olive-lime beacons
          : c >= 1
          ? 0xf97316 // Quarry sodium-orange work lamps
          : 0xfbbf24; // Reactor amber work lights
      for (const side of [-1, 1]) {
        const lx = side < 0 ? -194 : 194;
        envGfx.fillStyle(0x0f172a, 0.95);
        envGfx.fillCircle(lx, cy, 6.5);
        envGfx.lineStyle(1.4, 0x64748b, 0.85);
        envGfx.strokeCircle(lx, cy, 6.5);
        this.worldLamps.push({
          x: lx,
          y: cy,
          color: lampCol,
          phase: c * 0.7 + (side > 0 ? 1.5 : 0),
          radius: c === 20 ? 30 : 22,
        });
      }
    }
  }

  private drawWorldLamps(timeSec: number): void {
    if (!this.worldLampGfx) return;
    const g = this.worldLampGfx;
    g.clear();
    for (const lamp of this.worldLamps) {
      const pulse = 0.55 + 0.45 * Math.sin(timeSec * 2.2 + lamp.phase);
      g.fillStyle(lamp.color, 0.08 + 0.07 * pulse);
      g.fillCircle(lamp.x, lamp.y, lamp.radius + pulse * 4);
      g.fillStyle(lamp.color, 0.22 + 0.16 * pulse);
      g.fillCircle(lamp.x, lamp.y, lamp.radius * 0.45);
      g.fillStyle(0xfef9c3, 0.65 + 0.3 * pulse);
      g.fillCircle(lamp.x, lamp.y, 2.8);
    }
  }

  public getCellY(cell: number): number {
    if (cell >= 20) {
      return SILO_H_RAW * 0.5 * BOARD_SCALE;
    }
    const clamped = Math.max(-1, Math.min(19, cell));
    return (SILO_H_RAW + (19 - clamped + 0.5) * ROW_H_RAW) * BOARD_SCALE;
  }

  private drawBoardLabels(): void {
    const railGfx = this.add.graphics().setDepth(4);
    for (const z of BIOMASS_ZONES) {
      const topY = z.maxCell === 20 ? 12 : this.getCellY(z.maxCell) - 52;
      const botY = z.minCell === 20 ? SILO_H_RAW * BOARD_SCALE - 6 : this.getCellY(z.minCell) + 52;
      const col = Phaser.Display.Color.HexStringToColor(z.color).color;
      railGfx.fillStyle(col, 0.85);
      railGfx.fillRect(-162, topY, 6, Math.max(24, botY - topY));
      railGfx.fillRect(156, topY, 6, Math.max(24, botY - topY));

      const midY = (topY + botY) * 0.5;
      this.add
        .text(218, midY, `+${z.bioIncome} Био`, {
          fontFamily: 'SteelMono, monospace',
          fontSize: '11px',
          color: '#f8fafc',
          backgroundColor: '#1e1b4be0',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0, 0.5)
        .setDepth(5);
    }

    // Track column headers at top and bottom
    for (const yPos of [SILO_H_RAW * BOARD_SCALE + 6, this.getCellY(0) + 56]) {
      this.add
        .text(-LANE_OFFSET_X, yPos, 'ЛЕВАЯ (Л)', {
          fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
          fontSize: '11px',
          color: '#fde68a',
          backgroundColor: '#0f172ad9',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(5.2);
      this.add
        .text(LANE_OFFSET_X, yPos, 'ПРАВАЯ (П)', {
          fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
          fontSize: '11px',
          color: '#bae6fd',
          backgroundColor: '#0f172ad9',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(5.2);
    }

    // Cell numbers 0..20 on right rail
    for (let c = 0; c <= 20; c++) {
      const cy = this.getCellY(c);
      const z = getZoneBandForCell(c);
      this.add
        .text(168, cy, c === 20 ? '20 ★' : `${c}`, {
          fontFamily: 'SteelMono, monospace',
          fontSize: c === 20 || c === 0 ? '14px' : '12px',
          color: c === 20 ? '#fca5a5' : c === 0 ? '#94a3b8' : '#e2e8f0',
          backgroundColor: '#0f172acc',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0, 0.5)
        .setDepth(5);

      railGfx.lineStyle(1, Phaser.Display.Color.HexStringToColor(z.color).color, 0.25);
      railGfx.lineBetween(-150, cy - 55, 150, cy - 55);
    }
  }

  public focusCell(cell: number): void {
    this.overviewMode = false;
    this.manualFocusCell = cell;
    this.updateCameraFraming(false);
  }

  public toggleOverview(): boolean {
    this.overviewMode = !this.overviewMode;
    this.manualFocusCell = null;
    this.updateCameraFraming(false);
    return this.overviewMode;
  }

  private getOpenCenterRect(): { cx: number; cy: number; w: number; h: number } {
    const w = this.scale.width;
    const h = this.scale.height;
    if (h <= 520) {
      const left = 204;
      const right = w - 204;
      const top = 66;
      const bot = h - 122;
      return { cx: (left + right) / 2, cy: (top + bot) / 2, w: Math.max(180, right - left), h: Math.max(120, bot - top) };
    }
    if (w > 1080) {
      const left = 292;
      const right = w - 292;
      const top = 88;
      const bot = h - 196;
      return { cx: (left + right) / 2, cy: (top + bot) / 2, w: right - left, h: bot - top };
    }
    if (w > 760) {
      const left = 238;
      const right = w - 238;
      const top = 88;
      const bot = h - 188;
      return { cx: (left + right) / 2, cy: (top + bot) / 2, w: right - left, h: bot - top };
    }
    const top = 198;
    const bot = h - 186;
    return { cx: w / 2, cy: (top + bot) / 2, w: w - 20, h: Math.max(180, bot - top) };
  }

  private updateCameraFraming(immediate: boolean): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const box = this.getOpenCenterRect();
    const w = this.scale.width;
    const h = this.scale.height;

    if (this.overviewMode) {
      const zoomH = (box.h - 20) / BOARD_TOTAL_H;
      const zoomW = (box.w - 40) / 520;
      this.targetZoom = Phaser.Math.Clamp(Math.min(zoomH, zoomW), 0.18, 0.9);
      const boardMidY = BOARD_TOTAL_H * 0.5;
      const shiftX = (w / 2 - box.cx) / this.targetZoom;
      const shiftY = (h / 2 - box.cy) / this.targetZoom;
      cam.scrollX = -w / 2 + shiftX;
      this.targetScrollY = boardMidY - h / 2 + shiftY;
    } else {
      const st = this.engine.state;
      const hasChasmAhead = st.screen === 'playing' && getChasmAhead(st) !== null;
      const autoCell =
        st.screen === 'title' ? 2 : Math.max(0.8, st.basePos - (hasChasmAhead ? 0.9 : 1.6));
      const focusY = this.manualFocusCell !== null ? this.getCellY(this.manualFocusCell) : this.getCellY(autoCell);

      const idealZoom = Phaser.Math.Clamp(Math.min(box.w / 540, box.h / 680), 0.4, 0.92);
      this.targetZoom = idealZoom;
      const shiftX = (w / 2 - box.cx) / idealZoom;
      const shiftY = (h / 2 - box.cy) / idealZoom;
      cam.scrollX = -w / 2 + shiftX;
      this.targetScrollY = Phaser.Math.Clamp(focusY - h / 2 + shiftY, -140, BOARD_TOTAL_H - 120);
    }

    if (immediate) {
      cam.zoom = this.targetZoom;
      cam.scrollY = this.targetScrollY;
    }
  }

  public syncFromState(): void {
    if (!this.baseContainer) return;
    const st = this.engine.state;

    // 1. Move Shared Base container (if not already animated by baseMove / baseRollback visual event)
    const baseY = this.getCellY(Math.max(0, st.basePos));
    if (st.basePos !== this.lastVisualBasePos) {
      if (this.baseMoveTween) {
        this.baseMoveTween.stop();
        this.baseMoveTween = undefined;
      }
      this.baseContainer.y = baseY;
      this.basePrevY = baseY;
      this.baseCrawlerSprite.x = 0;
      this.baseCrawlerSprite.y = 0;
      this.baseMoveDir = 0;
      this.lastVisualBasePos = st.basePos;
    }

    const roleTag =
      st.activeRole === 'logist'
        ? '⚙ БАЗА • ЛОГИСТ'
        : st.activeRole === 'defender'
        ? '🛡 БАЗА • ЗАЩИТНИК'
        : '⚙ БАЗА';
    this.baseLabel.setText(`${roleTag} (кл. ${st.basePos})`);

    // Update up to 3 Turrets mounted on Base's 3 hardpoint sockets
    this.baseTurretContainer.removeAll(true);
    this.turretSprites = [];
    const socketXs = [-42, 0, 42];
    const animIdx = this.pendingTurretAnimIdx;
    this.pendingTurretAnimIdx = -1;
    for (let t = 0; t < Math.min(MAX_TURRETS, st.turrets); t++) {
      const ts = this.add.image(socketXs[t] ?? 0, 0, 'turret_mounted').setScale(0.155);
      this.baseTurretContainer.add(ts);
      this.turretSprites.push(ts);
      if (t === animIdx) {
        ts.setPosition(socketXs[t] ?? 0, -34).setScale(0.28).setAlpha(0.4);
        this.tweens.add({
          targets: ts,
          y: 0,
          scale: 0.155,
          alpha: 1,
          duration: 300,
          ease: 'Back.easeOut',
          onComplete: () => {
            if (!ts.active) return;
            this.tweens.add({
              targets: ts,
              rotation: 0.55,
              duration: 120,
              yoyo: true,
              ease: 'Sine.easeInOut',
            });
          },
        });
      }
    }

    // 2. Position Base Zone, Spawn Point badges & Spore Nest sprites
    const bzCells = getBaseZoneCells(st.basePos);
    if (bzCells.length > 0) {
      const midCell = (bzCells[0] + bzCells[bzCells.length - 1]) * 0.5;
      this.baseZoneBadge.setPosition(-166, this.getCellY(midCell)).setVisible(true);
    } else {
      this.baseZoneBadge.setVisible(false);
    }

    const spCell = getSpawnPointCell(st.basePos);
    const spY = this.getCellY(spCell);
    const spBadgeY = spY + (bzCells.includes(spCell) ? 26 : 0);
    this.spawnPointBadge.setPosition(-166, spBadgeY).setVisible(true);
    this.tweens.add({
      targets: [this.nestLeft, this.nestRight],
      y: spY,
      duration: 280,
      ease: 'Cubic.easeOut',
    });

    // 3. Rocket Fuel badge at Silo (cell 20)
    if (this.rocketFuelBadge) {
      const fuel = st.rocketFuel;
      const pausedTxt = st.basePos === 20 && st.power < 4 ? ' (ПАУЗА: МОЩН. < 4)' : '';
      this.rocketFuelBadge.setText(`⛽ ЗАПРАВКА РАКЕТЫ: ${fuel}/${ROCKET_FUEL_TARGET}${pausedTxt}`);
      if (fuel >= ROCKET_FUEL_TARGET) {
        this.rocketFuelBadge.setBackgroundColor('#14532df0').setColor('#bbf7d0');
      } else if (fuel > 0) {
        this.rocketFuelBadge.setBackgroundColor('#065f46f0').setColor('#6ee7b7');
      } else {
        this.rocketFuelBadge.setBackgroundColor('#0f172ae6').setColor('#fde68a');
      }
    }

    // 4. Sync Chasm sprites & badges (animated bridge/beacons drawn in simUpdate)
    this.syncChasmSprites();

    // 5. Sync Mines (with animated radar + pulsing hazard LED)
    const activeMineIds = new Set(st.mines.map((m) => m.id));
    for (const [id, mv] of this.minePool.entries()) {
      if (!activeMineIds.has(id)) {
        mv.container.destroy();
        this.minePool.delete(id);
        this.animatingMines.delete(id);
      }
    }
    for (const m of st.mines) {
      const mx = m.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
      const my = this.getCellY(m.pos);
      let mv = this.minePool.get(m.id);
      if (!mv) {
        const cont = this.add.container(mx, my).setDepth(7.8);
        const shadow = this.add.circle(0, 3, 25, 0x020617, 0.55);
        const radar = this.add.circle(0, 0, 24, 0xef4444, 0.14).setStrokeStyle(1.8, 0xf59e0b, 0.85);
        const img = this.add.image(0, 0, 'mine').setScale(0.2);
        const ledGlow = this.add.circle(0, 0, 11, 0xef4444, 0.45);
        const led = this.add.circle(0, 0, 4.5, 0xfef08a, 0.95);
        cont.add([shadow, radar, img, ledGlow, led]);
        if (this.animatingMines.has(m.id)) {
          // Hidden briefly while parabolic mine drop projectile flies in
          cont.setScale(0.2).setAlpha(0);
        } else {
          cont.setScale(0.35);
          this.tweens.add({ targets: cont, scale: 1, duration: 220, ease: 'Back.easeOut' });
        }
        mv = { container: cont, radar, led, ledGlow, lane: m.lane, pos: m.pos };
        this.minePool.set(m.id, mv);
      } else {
        mv.lane = m.lane;
        mv.pos = m.pos;
        if (!this.animatingMines.has(m.id)) {
          this.tweens.add({ targets: mv.container, x: mx, y: my, duration: 260, ease: 'Cubic.easeOut' });
        }
      }
    }

    // 6. Sync Swarms (grouped by lane + pos so multiple bugs on one cell fan cleanly)
    const grouped = new Map<string, number[]>();
    for (const sw of st.swarms) {
      const key = `${sw.lane}:${sw.pos}`;
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)!.push(sw.id);
    }

    const activeSwarmIds = new Set(st.swarms.map((s) => s.id));
    for (const [id, sv] of this.swarmPool.entries()) {
      if (!activeSwarmIds.has(id)) {
        sv.container.destroy();
        this.swarmPool.delete(id);
        this.animatingSwarms.delete(id);
      }
    }

    for (const [, ids] of grouped.entries()) {
      ids.forEach((id, stackIdx) => {
        const sw = st.swarms.find((s) => s.id === id)!;
        const laneX = sw.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const sameAsBase = st.basePos === sw.pos;
        const spreadX = ids.length > 1 ? ((stackIdx % 3) - Math.min(2, ids.length - 1) * 0.5) * 24 : 0;
        const spreadY = Math.floor(stackIdx / 3) * 18;
        const ox = laneX + spreadX;
        const oy = this.getCellY(sw.pos) + (sameAsBase ? 42 : 4) + spreadY;

        const texKey =
          sw.kind === 'plevaka' ? 'swarm_acid' : sw.kind === 'begemot' ? 'swarm_brute' : 'swarm';
        const baseScale = sw.kind === 'begemot' ? 0.31 : sw.kind === 'plevaka' ? 0.30 : 0.16;
        const spriteOffsetY = sw.kind === 'plevaka' ? -8 : sw.kind === 'begemot' ? -6 : 0;

        let sv = this.swarmPool.get(id);
        if (!sv) {
          const cont = this.add.container(ox, oy + 20).setDepth(10.5);
          const ring = this.add.circle(0, 0, 27, 0xfbbf24, 0).setStrokeStyle(2.2, 0xfbbf24, 0.92).setVisible(false);
          const shadow = this.add.ellipse(0, 15, 42, 17, 0x020617, 0.58);
          let acidGlow: Phaser.GameObjects.Arc | undefined;
          if (sw.kind === 'plevaka') {
            acidGlow = this.add.circle(0, 2, 22, 0x84cc16, 0.22);
          }
          const img = this.add.image(0, spriteOffsetY, texKey).setScale(baseScale);
          if (sw.lane === 0) img.setFlipX(true);

          const tagBg =
            sw.kind === 'plevaka' ? '#365314ee' : sw.kind === 'begemot' ? '#9a3412ee' : '#7f1d1dee';
          const tagCol =
            sw.kind === 'plevaka' ? '#d9f99d' : sw.kind === 'begemot' ? '#fed7aa' : '#fecaca';
          const badge = this.add
            .text(0, -28, '', {
              fontFamily: 'SteelMono, monospace',
              fontSize: '10.5px',
              color: tagCol,
              backgroundColor: tagBg,
              padding: { x: 4, y: 1 },
            })
            .setOrigin(0.5);

          const children: Phaser.GameObjects.GameObject[] = acidGlow
            ? [ring, shadow, acidGlow, img, badge]
            : [ring, shadow, img, badge];
          cont.add(children);
          // Burrow emergence squash-and-stretch pop-up
          cont.setScale(1.3, 0.2).setAlpha(0.2);
          this.tweens.add({
            targets: cont,
            y: oy,
            scaleX: 1,
            scaleY: 1,
            alpha: 1,
            duration: 320,
            ease: 'Back.easeOut',
          });

          sv = { container: cont, ring, acidGlow, shadow, sprite: img, badge, kind: sw.kind };
          this.swarmPool.set(id, sv);
        } else if (!this.animatingSwarms.has(id)) {
          this.tweens.add({ targets: sv.container, x: ox, y: oy, duration: 280, ease: 'Cubic.easeOut' });
        }

        this.updateSwarmVisual(sv, sw.kind, sw.hp, sw.maxHp, sw.movedThisTurn);
      });
    }

    this.manualFocusCell = null;
    this.updateCameraFraming(false);
  }

  private updateSwarmVisual(
    sv: SwarmVisual,
    kind: SwarmKind,
    hp: number,
    maxHp: number,
    moved: boolean
  ): void {
    const hpStr = maxHp > 1 ? ` ${'♥'.repeat(hp)}${'♡'.repeat(maxHp - hp)}` : '';
    const shortTag = kind === 'plevaka' ? 'П' : kind === 'begemot' ? 'Б' : 'Р';
    sv.badge.setText(`${shortTag}${hpStr}`);

    const showMoveRing =
      this.engine.state.activeRole === 'overseer' &&
      this.engine.state.subPhase === 'overseer_move' &&
      !moved;
    sv.ring.setVisible(showMoveRing);
  }

  private getOrCreateChasmVisual(chasmId: number, initialInvested: number): ChasmVisualState {
    let vis = this.chasmVisuals.get(chasmId);
    if (!vis) {
      vis = {
        displayInvested: initialInvested,
        weldFlash: 0,
        weldX: 0,
        weldY: 0,
        completeFlash: 0,
        lockAnim: 0,
      };
      this.chasmVisuals.set(chasmId, vis);
    }
    return vis;
  }

  private onChasmBeamLanded(b: ChasmBuildBeam): void {
    const vis = this.getOrCreateChasmVisual(b.chasmId, b.segmentIndex);
    vis.displayInvested = Math.max(vis.displayInvested, b.segmentIndex + 1);
    vis.weldFlash = 1.0;
    vis.weldX = b.targetX;
    vis.weldY = b.targetY;

    const cy = this.getCellY(b.cell);
    // Welding sparks & electric arcs at left and right rail joints
    this.spawnElectricArc(-128, b.targetY, -LANE_OFFSET_X, b.targetY, 0xfef08a, 2.6);
    this.spawnElectricArc(LANE_OFFSET_X, b.targetY, 128, b.targetY, 0xfef08a, 2.6);
    for (const wx of [-92, 0, 92]) {
      this.emitParticles('spark', wx, b.targetY, 9, {
        color: 0xfef08a,
        speedMin: 55,
        speedMax: 165,
        sizeMin: 2.8,
        sizeMax: 5.2,
        lifeMin: 0.2,
        lifeMax: 0.45,
      });
      this.emitParticles('ember', wx, b.targetY, 4, {
        color: 0xf97316,
        speedMin: 30,
        speedMax: 95,
        lifeMin: 0.22,
        lifeMax: 0.46,
      });
    }
    this.emitParticles('smoke', 0, b.targetY, 5, {
      color: 0xcbd5e1,
      speedMin: 16,
      speedMax: 55,
      sizeMin: 8,
      sizeMax: 15,
      grow: 18,
      alpha: 0.38,
    });

    if (b.isFinal) {
      vis.completeFlash = 1.0;
      vis.lockAnim = 0.05;
      this.audio.play('sfx_power', 0.82);
      this.cameras.main.shake(190, 0.0075);
      this.spawnShockwave(0, cy, 0x22c55e, 118);
      this.spawnShockwave(0, cy, 0xfef08a, 74);
      this.emitParticles('spark', -126, cy, 18, { color: 0x4ade80, speedMin: 60, speedMax: 180 });
      this.emitParticles('spark', 126, cy, 18, { color: 0xfbbf24, speedMin: 60, speedMax: 180 });
      this.spawnFloatingText(0, cy - 52, '✅ МОСТ ЗАМКНУТ! БАЗА ЕДЕТ!', '#bbf7d0', '#14532df2');
    } else {
      this.audio.play('sfx_click', 0.7);
      this.cameras.main.shake(65, 0.0028);
      this.spawnShockwave(0, b.targetY, 0xf59e0b, 48);
    }
    this.syncChasmSprites();
  }

  private animateBaseMove(
    from: number,
    to: number,
    opts: { boost?: boolean; rollback?: boolean; delay?: number } = {}
  ): void {
    if (!this.baseContainer) return;
    const fromClamped = Math.max(0, from);
    const toClamped = Math.max(0, to);
    const toY = this.getCellY(toClamped);
    const dir = toClamped > fromClamped ? -1 : toClamped < fromClamped ? 1 : 0; // -1 = up, +1 = down
    const distCells = Math.abs(toClamped - fromClamped);
    const delayMs = opts.delay ?? 0;
    const duration = opts.boost ? 760 : opts.rollback ? 540 : Math.max(480, distCells * 520);

    this.lastVisualBasePos = to;
    this.baseMoveDir = dir;
    this.baseMoveIsBoost = !!opts.boost;
    this.baseMoveIsRollback = !!opts.rollback;
    this.baseMoveMotionTimer = Math.max(this.baseMoveMotionTimer, (duration + delayMs) / 1000 + 0.22);
    this.baseEngineGlow = 1.0;

    if (this.baseMoveTween) {
      this.baseMoveTween.stop();
      this.baseMoveTween = undefined;
    }

    const stepColor = opts.rollback
      ? 0xef4444
      : opts.boost
      ? 0xf97316
      : dir > 0
      ? 0xfbbf24
      : 0x38bdf8;
    let midCellFlashed = false;
    const midCell = distCells === 2 ? Math.round((fromClamped + toClamped) * 0.5) : null;
    const midY = midCell !== null ? this.getCellY(midCell) : 0;

    this.baseMoveTween = this.tweens.add({
      targets: this.baseContainer,
      y: toY,
      duration,
      delay: delayMs,
      ease: 'Cubic.easeInOut',
      onStart: () => {
        this.baseEngineGlow = 1.0;
        this.cellStepFlashes.push({
          cell: fromClamped,
          color: stepColor,
          life: 0.75,
          maxLife: 0.75,
          dir,
        });
        // Weighty gear-engage recoil kick
        this.tweens.add({
          targets: this.baseCrawlerSprite,
          scaleY: 0.535,
          duration: 95,
          yoyo: true,
          ease: 'Quad.easeOut',
        });
        // Initial exhaust & tread grip burst
        const curY = this.baseContainer.y;
        for (const tx of [-120, 120]) {
          this.emitParticles('spark', tx, curY - dir * 48, opts.boost ? 12 : 7, {
            color: opts.rollback ? 0xef4444 : opts.boost ? 0xfbbf24 : 0x7dd3fc,
            speedMin: 45,
            speedMax: 135,
            lifeMin: 0.2,
            lifeMax: 0.42,
          });
        }
        for (const ex of [-94, 94]) {
          this.emitParticles('smoke', ex, curY + 54, opts.boost ? 7 : 4, {
            color: opts.boost ? 0xfdba74 : 0x94a3b8,
            speedMin: 22,
            speedMax: 68,
            sizeMin: 8,
            sizeMax: 15,
            grow: 20,
            lifeMin: 0.45,
            lifeMax: 0.85,
            alpha: 0.52,
          });
        }
      },
      onUpdate: () => {
        // Subtle chassis mechanical rumble while tracks grind
        const vib = opts.boost || opts.rollback ? 2.2 : 1.1;
        this.baseCrawlerSprite.x = (Math.random() - 0.5) * vib;
        // Mid-cell flash when advancing +2 cells
        if (midCell !== null && !midCellFlashed) {
          const crossed = dir < 0 ? this.baseContainer.y <= midY + 12 : this.baseContainer.y >= midY - 12;
          if (crossed) {
            midCellFlashed = true;
            this.cellStepFlashes.push({
              cell: midCell,
              color: stepColor,
              life: 0.9,
              maxLife: 0.9,
              dir,
            });
            this.spawnShockwave(0, midY, stepColor, 58);
          }
        }
      },
      onComplete: () => {
        this.baseCrawlerSprite.x = 0;
        this.baseMoveDir = 0;
        this.baseMoveTween = undefined;
        // Arrival cell lock-in flash & hydraulic brake settle
        this.cellStepFlashes.push({
          cell: toClamped,
          color: stepColor,
          life: 1.05,
          maxLife: 1.05,
          dir,
        });
        this.tweens.add({
          targets: this.baseCrawlerSprite,
          y: dir * 3.5,
          duration: 75,
          yoyo: true,
          ease: 'Quad.easeOut',
          onComplete: () => {
            if (this.baseCrawlerSprite) this.baseCrawlerSprite.y = 0;
          },
        });
      },
    });
  }

  private syncChasmSprites(): void {
    const st = this.engine.state;
    for (const ch of st.chasms) {
      const cy = this.getCellY(ch.cell);
      const vis = this.getOrCreateChasmVisual(ch.id, ch.invested);
      // Only snap displayInvested upward when no beams are in flight for this chasm
      const hasActiveBeams = this.chasmBuildBeams.some((b) => b.chasmId === ch.id);
      if (!hasActiveBeams) {
        vis.displayInvested = ch.cleared ? ch.cost : ch.invested;
        if (ch.cleared && vis.lockAnim < 1) vis.lockAnim = 1;
      }

      let sprite = this.chasmSprites.get(ch.id);
      if (!sprite) {
        sprite = this.add
          .image(0, cy, 'chasm_ravine')
          .setDisplaySize(324, 108)
          .setDepth(6.1);
        this.chasmSprites.set(ch.id, sprite);
      } else {
        sprite.setPosition(0, cy);
      }
      const visuallyCleared = ch.cleared && vis.displayInvested >= ch.cost;
      sprite.setAlpha(visuallyCleared ? 0.58 : 0.96);

      let badge = this.chasmBadges.get(ch.id);
      if (visuallyCleared) {
        if (badge) badge.setVisible(false);
      } else {
        const shownInv = Math.min(ch.cost, Math.floor(vis.displayInvested));
        const labelText = `⛔ ОБРЫВ • ${shownInv}/${ch.cost} Д.`;
        if (!badge) {
          badge = this.add
            .text(0, cy - 36, labelText, {
              fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
              fontSize: '11px',
              color: '#ffedd5',
              backgroundColor: '#7c2d12f2',
              padding: { x: 8, y: 2 },
            })
            .setOrigin(0.5)
            .setDepth(11.2);
          this.chasmBadges.set(ch.id, badge);
        } else {
          badge.setText(labelText).setPosition(0, cy - 36).setVisible(true);
        }
      }
    }
  }

  private drawChasmOverlays(timeSec: number): void {
    if (!this.chasmGfx || !this.chasmUnderGfx) return;
    this.chasmUnderGfx.clear();
    this.chasmGfx.clear();
    const st = this.engine.state;
    const beaconPulse = 0.5 + 0.5 * Math.sin(timeSec * 6.5);
    const slowPulse = 0.5 + 0.5 * Math.sin(timeSec * 2.4);
    const halfW = 156;
    const halfH = 46;

    for (const ch of st.chasms) {
      const cy = this.getCellY(ch.cell);
      const vis = this.getOrCreateChasmVisual(ch.id, ch.invested);
      const shownInv = Math.min(ch.cost, vis.displayInvested);
      const visuallyCleared = ch.cleared && shownInv >= ch.cost;

      // === LAYER A (chasmUnderGfx, depth 5.9): Deep Abyssal Rift cutting BOTH tracks ===
      // Pitch-dark abyssal trench completely severing the underlying board rails
      this.chasmUnderGfx.fillStyle(0x030508, 0.97);
      this.chasmUnderGfx.fillRect(-halfW - 2, cy - halfH, (halfW + 2) * 2, halfH * 2);

      // Stepped receding cliff depth ledges inside the pit
      this.chasmUnderGfx.fillStyle(0x111827, 0.85);
      this.chasmUnderGfx.fillRect(-halfW + 4, cy - halfH + 3, (halfW - 4) * 2, 11);
      this.chasmUnderGfx.fillRect(-halfW + 4, cy + halfH - 14, (halfW - 4) * 2, 11);
      this.chasmUnderGfx.fillStyle(0x070a0f, 0.96);
      this.chasmUnderGfx.fillEllipse(0, cy + 2, 260, 62);

      // Glowing toxic / industrial geothermal fissure deep in the abyss
      const abyssAlpha = visuallyCleared ? 0.05 : 0.14 + 0.1 * slowPulse;
      this.chasmUnderGfx.fillStyle(0x65a30d, abyssAlpha * 0.85);
      this.chasmUnderGfx.fillEllipse(-44, cy + 4, 130, 34);
      this.chasmUnderGfx.fillStyle(0xea580c, abyssAlpha);
      this.chasmUnderGfx.fillEllipse(34, cy - 2, 145, 36);

      // Severed track rails & jagged broken concrete lips at top & bottom of rift
      for (const edgeDir of [-1, 1]) {
        const edgeY = cy + edgeDir * halfH;
        // Concrete parapet lip
        this.chasmUnderGfx.fillStyle(0x334155, 0.96);
        this.chasmUnderGfx.fillRect(-halfW, edgeY - 5, halfW * 2, 10);
        // Diagonal yellow-black industrial hazard stripes along both chasm lips
        this.chasmUnderGfx.fillStyle(0xf59e0b, visuallyCleared ? 0.32 : 0.88);
        for (let sx = -halfW + 6; sx < halfW - 14; sx += 22) {
          this.chasmUnderGfx.fillRect(sx, edgeY - 4, 11, 8);
        }
        // Severed metal track rails jutting out into the abyss on Left & Right tracks
        if (!visuallyCleared) {
          for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
            for (const railOff of [-24, 20]) {
              const rx = lx + railOff;
              this.chasmUnderGfx.fillStyle(0x64748b, 0.95);
              this.chasmUnderGfx.fillRect(rx, edgeY - edgeDir * 12, 5, 14);
              // Bent twisted rebar tip overhanging the void
              this.chasmUnderGfx.lineStyle(2, 0x94a3b8, 0.9);
              this.chasmUnderGfx.lineBetween(
                rx + 2,
                edgeY - edgeDir * 10,
                rx + (railOff < 0 ? -4 : 6),
                edgeY - edgeDir * 20
              );
            }
          }
        }
      }

      // === LAYER B (chasmGfx, depth 6.6): Progressive Bridge Deck Bays, Welding & Beacons ===
      const segCount = Math.max(1, ch.cost);
      const bridgeTop = cy - 42;
      const bridgeBot = cy + 42;
      const segH = (bridgeBot - bridgeTop) / segCount;

      if (visuallyCleared) {
        // Completed heavy reinforced steel bridge spanning both tracks
        this.chasmGfx.fillStyle(0x1e293b, 0.9);
        this.chasmGfx.fillRoundedRect(-144, bridgeTop, 288, bridgeBot - bridgeTop, 4);

        // Restored continuous twin steel track rails across both lanes
        for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
          this.chasmGfx.fillStyle(0x334155, 0.95);
          this.chasmGfx.fillRect(lx - 32, bridgeTop, 64, bridgeBot - bridgeTop);
          this.chasmGfx.fillStyle(0x94a3b8, 0.95);
          this.chasmGfx.fillRect(lx - 26, bridgeTop, 6, bridgeBot - bridgeTop);
          this.chasmGfx.fillRect(lx + 20, bridgeTop, 6, bridgeBot - bridgeTop);
          // Cross-ties along track deck
          this.chasmGfx.lineStyle(2, 0x475569, 0.85);
          for (let ty = bridgeTop + 8; ty < bridgeBot - 4; ty += 12) {
            this.chasmGfx.lineBetween(lx - 24, ty, lx + 24, ty);
          }
        }

        // Outer structural steel side-girders & cross-bracing trusses
        this.chasmGfx.fillStyle(0x475569, 0.95);
        this.chasmGfx.fillRect(-144, bridgeTop, 14, bridgeBot - bridgeTop);
        this.chasmGfx.fillRect(130, bridgeTop, 14, bridgeBot - bridgeTop);
        this.chasmGfx.lineStyle(2, 0x94a3b8, 0.65);
        for (let ty = bridgeTop + 4; ty < bridgeBot - 12; ty += 18) {
          this.chasmGfx.lineBetween(-142, ty, -132, ty + 14);
          this.chasmGfx.lineBetween(-132, ty, -142, ty + 14);
          this.chasmGfx.lineBetween(132, ty, 142, ty + 14);
          this.chasmGfx.lineBetween(142, ty, 132, ty + 14);
        }

        // Hydraulic pylon lock clamps on 4 corners
        const lockSlide = 1 - vis.lockAnim;
        this.chasmGfx.fillStyle(0x22c55e, 0.85);
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            const cx = sx * (142 + lockSlide * 14);
            const py = cy + sy * 36;
            this.chasmGfx.fillRoundedRect(cx - 8, py - 5, 16, 10, 2);
          }
        }

        // Completion lock-in energy flash across the entire bridge
        if (vis.completeFlash > 0) {
          this.chasmGfx.fillStyle(0x4ade80, 0.38 * vis.completeFlash);
          this.chasmGfx.fillRoundedRect(-146, bridgeTop - 2, 292, bridgeBot - bridgeTop + 4, 5);
          this.chasmGfx.lineStyle(3.5, 0xbbf7d0, 0.95 * vis.completeFlash);
          this.chasmGfx.strokeRoundedRect(-146, bridgeTop - 2, 292, bridgeBot - bridgeTop + 4, 5);
        }

        // Green clearance frame & steady pulsing emerald beacons
        this.chasmGfx.lineStyle(2, 0x22c55e, 0.7);
        this.chasmGfx.strokeRoundedRect(-144, bridgeTop, 288, bridgeBot - bridgeTop, 4);
        for (const bx of [-148, 148]) {
          this.chasmGfx.fillStyle(0x22c55e, 0.32 + 0.35 * beaconPulse);
          this.chasmGfx.fillCircle(bx, cy, 9);
          this.chasmGfx.fillStyle(0xbbf7d0, 0.95);
          this.chasmGfx.fillCircle(bx, cy, 3.5);
        }
        continue;
      }

      // Uncleared chasm: draw progressive bridge bays from south lip (Base side) northward
      for (let seg = 0; seg < segCount; seg++) {
        const bayBot = bridgeBot - seg * segH;
        const bayTop = bayBot - segH;
        const built = seg < shownInv;

        if (built) {
          // Solid riveted steel bridge deck bay
          this.chasmGfx.fillStyle(0x334155, 0.94);
          this.chasmGfx.fillRect(-138, bayTop + 1, 276, segH - 2);
          // Warm freshly-welded amber steel girders & rivets
          this.chasmGfx.lineStyle(2, 0xfbbf24, 0.9);
          this.chasmGfx.strokeRect(-138, bayTop + 1, 276, segH - 2);
          // Restored track rails inside this completed bay
          for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
            this.chasmGfx.fillStyle(0x94a3b8, 0.95);
            this.chasmGfx.fillRect(lx - 26, bayTop + 1, 6, segH - 2);
            this.chasmGfx.fillRect(lx + 20, bayTop + 1, 6, segH - 2);
          }
          // Cross-bracing struts
          this.chasmGfx.lineStyle(1.6, 0xf59e0b, 0.72);
          this.chasmGfx.lineBetween(-134, bayTop + 3, -96, bayBot - 3);
          this.chasmGfx.lineBetween(-96, bayTop + 3, -134, bayBot - 3);
          this.chasmGfx.lineBetween(96, bayTop + 3, 134, bayBot - 3);
          this.chasmGfx.lineBetween(134, bayTop + 3, 96, bayBot - 3);
        } else {
          // Unbuilt blueprint slot guides so player sees remaining bays clearly
          this.chasmGfx.lineStyle(1.2, 0xf97316, 0.28 + 0.14 * beaconPulse);
          this.chasmGfx.strokeRect(-134, bayTop + 2, 268, segH - 4);
        }
      }

      // Active welding arc starburst when a bridge beam just slammed in
      if (vis.weldFlash > 0) {
        const wf = vis.weldFlash;
        this.chasmGfx.fillStyle(0xfef08a, 0.55 * wf);
        this.chasmGfx.fillEllipse(0, vis.weldY, 260 * wf, 18 * wf);
        this.chasmGfx.fillStyle(0xffffff, 0.9 * wf);
        this.chasmGfx.fillCircle(-LANE_OFFSET_X, vis.weldY, 10 * wf);
        this.chasmGfx.fillCircle(LANE_OFFSET_X, vis.weldY, 10 * wf);
      }

      // Outer hazard warning border
      this.chasmGfx.lineStyle(2.8, 0xf97316, 0.72 + 0.25 * beaconPulse);
      this.chasmGfx.strokeRoundedRect(-halfW, cy - halfH, halfW * 2, halfH * 2, 5);

      // Left & right alternating industrial red/amber strobe beacons
      for (const side of [-1, 1]) {
        const bx = side * (halfW - 2);
        const altPulse = side < 0 ? beaconPulse : 1 - beaconPulse;
        this.chasmGfx.fillStyle(0x1c1917, 0.96);
        this.chasmGfx.fillCircle(bx, cy, 9);
        this.chasmGfx.fillStyle(0xef4444, 0.25 + 0.58 * altPulse);
        this.chasmGfx.fillCircle(bx, cy, 15 + altPulse * 6);
        this.chasmGfx.fillStyle(0xfef08a, 0.55 + 0.45 * altPulse);
        this.chasmGfx.fillCircle(bx, cy, 4.2);
      }
    }
  }

  private drawRocketSiloVfx(timeSec: number): void {
    if (!this.siloVfxGfx) return;
    const g = this.siloVfxGfx;
    g.clear();

    const st = this.engine.state;
    const siloY = this.getCellY(20);
    const fuel = st.rocketFuel;
    const pulse = 0.5 + 0.5 * Math.sin(timeSec * 4.2);
    const fastPulse = 0.5 + 0.5 * Math.sin(timeSec * 9);
    const powerPaused = st.basePos === 20 && st.power < 4;

    // 4 Fueling umbilical pipes feeding into the Silo pit (top-left, top-right, bottom-left, bottom-right)
    const pipeAnchors: [number, number][] = [
      [-128, siloY - 46],
      [128, siloY - 46],
      [-128, siloY + 48],
      [128, siloY + 48],
    ];

    for (let i = 0; i < ROCKET_FUEL_TARGET; i++) {
      const [px, py] = pipeAnchors[i];
      const lit = i < fuel;
      const midX = px * 0.45;
      const midY = siloY + (py - siloY) * 0.45;

      // Pipe casing
      g.lineStyle(7, 0x1e293b, 0.88);
      g.lineBetween(px, py, midX, midY);
      g.lineStyle(3.5, lit ? 0x22c55e : 0x475569, lit ? 0.9 : 0.6);
      g.lineBetween(px, py, midX, midY);

      // Animated flowing fuel pulse traveling along lit conduit into the silo
      if (lit) {
        const flowT = (timeSec * 1.1 + i * 0.25) % 1;
        const fx = Phaser.Math.Linear(px, midX, flowT);
        const fy = Phaser.Math.Linear(py, midY, flowT);
        g.fillStyle(0x4ade80, 0.9);
        g.fillCircle(fx, fy, 4.5);
        g.fillStyle(0xbbf7d0, 0.95);
        g.fillCircle(fx, fy, 2.2);
      }

      // Conduit manifold node
      g.fillStyle(0x0f172a, 0.95);
      g.fillCircle(px, py, 8);
      g.fillStyle(lit ? 0x22c55e : 0x64748b, lit ? 0.85 + 0.15 * pulse : 0.55);
      g.fillCircle(px, py, 4.5);
    }

    // Central Silo Fuel Charge Ring (4 quadrants lighting up as fuel progresses 0/4 -> 4/4)
    const ringR = 54;
    g.lineStyle(5, 0x1e293b, 0.72);
    g.strokeCircle(0, siloY, ringR);

    for (let seg = 0; seg < ROCKET_FUEL_TARGET; seg++) {
      const startA = -Math.PI * 0.5 + seg * (Math.PI * 0.5) + 0.12;
      const endA = startA + Math.PI * 0.5 - 0.24;
      const lit = seg < fuel;
      if (lit) {
        const isFresh = seg === this.siloLastFueledIdx && this.siloFuelFlashTimer > 0;
        const freshRatio = isFresh ? this.siloFuelFlashTimer / 0.85 : 0;
        const segCol = fuel >= ROCKET_FUEL_TARGET ? 0xfbbf24 : 0x22c55e;
        g.lineStyle(8 + freshRatio * 10, isFresh ? 0xfef08a : segCol, 0.28 + 0.18 * pulse + freshRatio * 0.45);
        g.beginPath();
        g.arc(0, siloY, ringR + freshRatio * 4, startA, endA, false);
        g.strokePath();

        g.lineStyle(4 + freshRatio * 3, isFresh ? 0xffffff : fuel >= ROCKET_FUEL_TARGET ? 0xfef08a : 0x4ade80, 0.95);
        g.beginPath();
        g.arc(0, siloY, ringR, startA, endA, false);
        g.strokePath();
      }
    }

    // Silo core glow & ignition readiness aura
    if (fuel > 0) {
      const ready = fuel >= ROCKET_FUEL_TARGET && st.power >= 4;
      const glowCol = ready ? 0xf59e0b : 0x22c55e;
      const glowAlpha = (0.12 + 0.08 * fuel) * (0.75 + 0.25 * pulse);
      g.fillStyle(glowCol, glowAlpha);
      g.fillCircle(0, siloY, 32 + fuel * 6);
      if (ready) {
        g.lineStyle(2.5, 0xfef08a, 0.65 + 0.35 * fastPulse);
        g.strokeCircle(0, siloY, 64 + fastPulse * 6);
      }
    }

    // Power-low pause warning strobes when Base is at Silo with Power < 4
    if (powerPaused) {
      g.lineStyle(3, 0xf97316, 0.5 + 0.45 * fastPulse);
      g.strokeCircle(0, siloY, 68);
    }
  }

  private emitParticles(
    kind: VfxParticle['kind'],
    x: number,
    y: number,
    count: number,
    opts: {
      color: number;
      speedMin?: number;
      speedMax?: number;
      sizeMin?: number;
      sizeMax?: number;
      grow?: number;
      lifeMin?: number;
      lifeMax?: number;
      angleMin?: number;
      angleMax?: number;
      drag?: number;
      alpha?: number;
    }
  ): void {
    const speedMin = opts.speedMin ?? 30;
    const speedMax = opts.speedMax ?? 110;
    const sizeMin = opts.sizeMin ?? 3;
    const sizeMax = opts.sizeMax ?? 7;
    const lifeMin = opts.lifeMin ?? 0.3;
    const lifeMax = opts.lifeMax ?? 0.65;
    const angleMin = opts.angleMin ?? 0;
    const angleMax = opts.angleMax ?? Math.PI * 2;
    const grow = opts.grow ?? 0;
    const drag = opts.drag ?? 0.92;
    const alpha = opts.alpha ?? 0.9;

    for (let i = 0; i < count; i++) {
      if (this.particles.length > 260) this.particles.shift();
      const angle = angleMin + Math.random() * (angleMax - angleMin);
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      const maxLife = lifeMin + Math.random() * (lifeMax - lifeMin);
      this.particles.push({
        kind,
        x: x + (Math.random() - 0.5) * 8,
        y: y + (Math.random() - 0.5) * 8,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: sizeMin + Math.random() * (sizeMax - sizeMin),
        grow,
        color: opts.color,
        alpha,
        life: maxLife,
        maxLife,
        drag,
      });
    }
  }

  private spawnElectricArc(x1: number, y1: number, x2: number, y2: number, color: number, width = 2.4): void {
    const segs = 6;
    const pts: { x: number; y: number }[] = [{ x: x1, y: y1 }];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const jitter = 14;
      pts.push({
        x: Phaser.Math.Linear(x1, x2, t) + (Math.random() - 0.5) * jitter,
        y: Phaser.Math.Linear(y1, y2, t) + (Math.random() - 0.5) * jitter,
      });
    }
    pts.push({ x: x2, y: y2 });
    this.arcs.push({ points: pts, color, width, life: 0.24, maxLife: 0.24 });
  }

  private spawnDecal(kind: 'scorch' | 'acid', x: number, y: number, radius: number): void {
    if (this.decals.length > 18) this.decals.shift();
    this.decals.push({ kind, x, y, radius, life: 5.5, maxLife: 5.5 });
  }

  private flashBaseDamage(): void {
    this.baseHitFlashTimer = 0.22;
    this.baseCrawlerSprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.FILL);
    this.tweens.add({
      targets: this.baseContainer,
      x: 7,
      duration: 45,
      yoyo: true,
      repeat: 2,
      onComplete: () => {
        if (this.baseContainer) this.baseContainer.x = 0;
      },
    });
  }

  private spawnAcidProjectile(x1: number, y1: number, x2: number, y2: number): void {
    // Muzzle acid burst at Плевака position
    this.emitParticles('spore', x1, y1, 8, {
      color: 0xbef264,
      speedMin: 22,
      speedMax: 75,
      sizeMin: 2.5,
      sizeMax: 5.5,
      lifeMin: 0.16,
      lifeMax: 0.3,
    });

    const glob = this.add.container(x1, y1).setDepth(17);
    const halo = this.add.circle(0, 0, 16, 0x65a30d, 0.35);
    const outer = this.add.circle(0, 0, 10, 0x84cc16, 0.78);
    const inner = this.add.circle(0, 0, 5.5, 0xecfccb, 0.98);
    glob.add([halo, outer, inner]);

    this.tweens.add({
      targets: glob,
      x: x2,
      y: y2,
      duration: 240,
      ease: 'Quad.easeIn',
      onUpdate: () => {
        if (Math.random() < 0.75) {
          this.emitParticles('spore', glob.x, glob.y, 1, {
            color: 0xa3e635,
            speedMin: 10,
            speedMax: 32,
            sizeMin: 3,
            sizeMax: 6,
            lifeMin: 0.18,
            lifeMax: 0.32,
          });
        }
      },
      onComplete: () => {
        glob.destroy();
        this.spawnShockwave(x2, y2, 0x84cc16, 52);
        this.emitParticles('spore', x2, y2, 16, {
          color: 0xa3e635,
          speedMin: 40,
          speedMax: 135,
          sizeMin: 3.5,
          sizeMax: 7.5,
          lifeMin: 0.25,
          lifeMax: 0.55,
        });
        this.spawnDecal('acid', x2, y2, 24);
      },
    });
  }

  private spawnFlyingPartTokens(
    fromX: number,
    fromY: number,
    count: number,
    mode: 'dice' | 'dismantle' | 'chasm',
    targetX?: number,
    targetY?: number
  ): void {
    const n = Math.max(1, Math.min(4, count));
    for (let i = 0; i < n; i++) {
      const delay = i * 90;
      const spread = (i - (n - 1) * 0.5) * 34;
      const sx = fromX + (mode === 'dismantle' ? (i % 2 === 0 ? -78 : 78) : spread * 0.4);
      const sy = fromY + (mode === 'dismantle' ? -6 : -14);

      const tok = this.add.image(sx, sy, 'part_token').setScale(0.08).setDepth(20.5).setAlpha(0);
      const destX =
        targetX !== undefined
          ? targetX + spread * 0.5
          : mode === 'dismantle'
          ? sx + (i % 2 === 0 ? -55 : 55)
          : fromX - 185 + spread * 0.35;
      const destY =
        targetY !== undefined
          ? targetY
          : mode === 'dismantle'
          ? sy - 82
          : sy - 115;

      const ctrlX = (sx + destX) * 0.5 + (mode === 'dismantle' ? (i % 2 === 0 ? -42 : 42) : -35);
      const ctrlY = Math.min(sy, destY) - (mode === 'dismantle' ? 54 : 46);
      const prog = { t: 0 };

      this.tweens.add({
        targets: prog,
        t: 1,
        duration: mode === 'chasm' ? 320 : 520,
        delay,
        ease: 'Cubic.easeInOut',
        onStart: () => {
          if (!tok.active) return;
          tok.setAlpha(1).setScale(0.32);
          this.emitParticles('spark', sx, sy, 5, {
            color: 0xfef08a,
            speedMin: 35,
            speedMax: 95,
            sizeMin: 2.5,
            sizeMax: 4.5,
            lifeMin: 0.16,
            lifeMax: 0.32,
          });
        },
        onUpdate: () => {
          if (!tok.active) return;
          const t = prog.t;
          const inv = 1 - t;
          tok.x = inv * inv * sx + 2 * inv * t * ctrlX + t * t * destX;
          tok.y = inv * inv * sy + 2 * inv * t * ctrlY + t * t * destY;
          tok.rotation = t * Math.PI * (mode === 'dismantle' ? 3.5 : 2.2);
          const sc = 0.28 + Math.sin(t * Math.PI) * 0.14;
          tok.setScale(sc);
          if (Math.random() < 0.45) {
            this.emitParticles('spark', tok.x, tok.y, 1, {
              color: 0xfbbf24,
              speedMin: 8,
              speedMax: 28,
              sizeMin: 2,
              sizeMax: 3.5,
              lifeMin: 0.14,
              lifeMax: 0.26,
            });
          }
        },
        onComplete: () => {
          if (!tok.active) return;
          this.spawnShockwave(tok.x, tok.y, 0xfbbf24, 24);
          tok.destroy();
        },
      });
    }
  }

  private spawnBiomassOrbs(fromY: number, amount: number): void {
    const orbCount = Math.max(2, Math.min(6, amount));
    for (let i = 0; i < orbCount; i++) {
      const startX = (i % 2 === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X) + (Math.random() - 0.5) * 26;
      const startY = fromY + (Math.random() - 0.5) * 18;
      const destX = 225;
      const destY = fromY - 120 - i * 12;
      const ctrlX = startX + 120;
      const ctrlY = startY - 95;

      const orb = this.add.container(startX, startY).setDepth(19.5).setAlpha(0);
      const glow = this.add.circle(0, 0, 11, 0xa855f7, 0.38);
      const core = this.add.circle(0, 0, 5.5, 0xf0abfc, 0.96);
      orb.add([glow, core]);

      const prog = { t: 0 };
      this.tweens.add({
        targets: prog,
        t: 1,
        duration: 540,
        delay: i * 65,
        ease: 'Cubic.easeInOut',
        onStart: () => {
          if (orb.active) orb.setAlpha(1);
        },
        onUpdate: () => {
          if (!orb.active) return;
          const t = prog.t;
          const inv = 1 - t;
          orb.x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * destX;
          orb.y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * destY;
          orb.setScale(0.85 + Math.sin(t * Math.PI) * 0.45);
          if (Math.random() < 0.55) {
            this.emitParticles('spore', orb.x, orb.y, 1, {
              color: 0xc084fc,
              speedMin: 8,
              speedMax: 26,
              sizeMin: 2.5,
              sizeMax: 5,
              lifeMin: 0.16,
              lifeMax: 0.32,
            });
          }
        },
        onComplete: () => {
          if (!orb.active) return;
          this.spawnShockwave(orb.x, orb.y, 0xc084fc, 22);
          orb.destroy();
        },
      });
    }
  }

  private spawnFuelCellSurge(fuelIndex: number): void {
    const siloY = this.getCellY(20);
    const pipeAnchors: [number, number][] = [
      [-128, siloY - 46],
      [128, siloY - 46],
      [-128, siloY + 48],
      [128, siloY + 48],
    ];
    const [px, py] = pipeAnchors[Math.max(0, Math.min(3, fuelIndex))] ?? [-128, siloY + 48];
    const startY = this.baseContainer ? this.baseContainer.y - 16 : siloY + 34;

    const cell = this.add.container(0, startY).setDepth(18.5);
    const halo = this.add.circle(0, 0, 16, 0x22c55e, 0.38);
    const body = this.add.rectangle(0, 0, 12, 20, 0x4ade80, 0.96).setStrokeStyle(2, 0xfef08a, 0.95);
    cell.add([halo, body]);

    // Stage 1: Base reactor -> Umbilical manifold node
    this.tweens.add({
      targets: cell,
      x: px,
      y: py,
      duration: 210,
      ease: 'Quad.easeOut',
      onUpdate: () => {
        if (Math.random() < 0.7) {
          this.emitParticles('spark', cell.x, cell.y, 1, {
            color: 0x4ade80,
            speedMin: 15,
            speedMax: 45,
            sizeMin: 2.5,
            sizeMax: 4.5,
            lifeMin: 0.14,
            lifeMax: 0.28,
          });
        }
      },
      onComplete: () => {
        if (!cell.active) return;
        this.spawnShockwave(px, py, 0x4ade80, 32);
        // Stage 2: Umbilical pipe -> Silo core
        this.tweens.add({
          targets: cell,
          x: 0,
          y: siloY,
          scale: 0.55,
          duration: 240,
          ease: 'Cubic.easeIn',
          onUpdate: () => {
            if (Math.random() < 0.75) {
              this.emitParticles('spark', cell.x, cell.y, 1, {
                color: 0xfef08a,
                speedMin: 20,
                speedMax: 60,
                sizeMin: 2.5,
                sizeMax: 5,
                lifeMin: 0.15,
                lifeMax: 0.3,
              });
            }
          },
          onComplete: () => {
            if (!cell.active) return;
            cell.destroy();
            this.siloLastFueledIdx = fuelIndex;
            this.siloFuelFlashTimer = 0.85;
            this.spawnShockwave(0, siloY, 0x22c55e, 98);
            this.spawnShockwave(0, siloY, 0xfef08a, 58);
            this.emitParticles('spark', 0, siloY, 22, { color: 0x4ade80, speedMin: 50, speedMax: 165 });
          },
        });
      },
    });
  }

  private spawnMineDropOrRelocate(
    mineId: number | undefined,
    toLane: LaneId,
    toPos: number,
    relocated: boolean,
    fromLane?: LaneId,
    fromPos?: number
  ): void {
    const tx = toLane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
    const ty = this.getCellY(toPos);
    const sx =
      relocated && fromLane !== undefined
        ? fromLane === 0
          ? -LANE_OFFSET_X
          : LANE_OFFSET_X
        : 76;
    const sy =
      relocated && fromPos !== undefined
        ? this.getCellY(fromPos)
        : this.baseContainer
        ? this.baseContainer.y + 8
        : this.getCellY(this.engine.state.basePos) + 8;

    if (mineId !== undefined) {
      this.animatingMines.add(mineId);
    }

    if (relocated) {
      // Lift-off pulse at old tile + magnetic relocation arc
      this.spawnShockwave(sx, sy, 0x38bdf8, 36);
      this.emitParticles('spark', sx, sy, 8, { color: 0x38bdf8, speedMin: 25, speedMax: 75 });
      this.drawTrailBeam(sx, sy, tx, ty, 0xf59e0b, 4);
    } else if (this.defenderSprite) {
      // Defender toss bounce
      this.tweens.add({
        targets: this.defenderSprite,
        scaleX: 0.5,
        scaleY: 0.4,
        duration: 100,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
    }

    const flyShadow = this.add.circle(sx, sy + 6, 12, 0x020617, 0.42).setDepth(14.5);
    const flyMine = this.add.image(sx, sy, 'mine').setScale(0.24).setDepth(17.5);
    const ctrlX = (sx + tx) * 0.5 + (tx >= sx ? 24 : -24);
    const ctrlY = Math.min(sy, ty) - 48;
    const prog = { t: 0 };

    this.tweens.add({
      targets: prog,
      t: 1,
      duration: relocated ? 340 : 300,
      ease: 'Quad.easeInOut',
      onUpdate: () => {
        if (!flyMine.active) return;
        const t = prog.t;
        const inv = 1 - t;
        const arcX = inv * inv * sx + 2 * inv * t * ctrlX + t * t * tx;
        const arcY = inv * inv * sy + 2 * inv * t * ctrlY + t * t * ty;
        flyMine.setPosition(arcX, arcY);
        flyMine.rotation = t * Math.PI * 2;
        flyMine.setScale(0.2 + Math.sin(t * Math.PI) * 0.11);
        flyShadow.setPosition(Phaser.Math.Linear(sx, tx, t), Phaser.Math.Linear(sy, ty, t) + 5);
        flyShadow.setScale(0.75 + 0.45 * t);
      },
      onComplete: () => {
        flyMine.destroy();
        flyShadow.destroy();
        if (mineId !== undefined) {
          this.animatingMines.delete(mineId);
          const mv = this.minePool.get(mineId);
          if (mv && mv.container.active) {
            mv.container.setPosition(tx, ty).setAlpha(1).setScale(1.25);
            this.tweens.add({
              targets: mv.container,
              scale: 1,
              duration: 180,
              ease: 'Back.easeOut',
            });
          }
        }
        // Heavy thud dust + double arming pulse
        this.spawnShockwave(tx, ty, 0xf59e0b, 48);
        this.time.delayedCall(90, () => {
          this.spawnShockwave(tx, ty, 0xef4444, 34);
        });
        this.emitParticles('spark', tx, ty, 12, { color: 0xfbbf24, speedMin: 35, speedMax: 105 });
        this.emitParticles('smoke', tx, ty, 5, {
          color: 0x94a3b8,
          speedMin: 14,
          speedMax: 42,
          sizeMin: 5,
          sizeMax: 10,
          grow: 12,
          alpha: 0.4,
        });
      },
    });
  }

  private spawnDefenderBullet(
    bx: number,
    by: number,
    tx: number,
    ty: number,
    swarmId: number,
    kind: SwarmKind,
    killed: boolean
  ): void {
    // Defender recoil animation
    if (this.defenderSprite) {
      this.tweens.add({
        targets: this.defenderSprite,
        scaleX: 0.49,
        scaleY: 0.39,
        duration: 85,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
    }

    // Muzzle flash cone toward target
    const angle = Math.atan2(ty - by, tx - bx);
    const muzzle = this.add.graphics().setDepth(17.5);
    muzzle.fillStyle(0xfef08a, 0.95);
    muzzle.fillCircle(bx, by, 10);
    muzzle.fillStyle(0x38bdf8, 0.72);
    muzzle.fillTriangle(
      bx + Math.cos(angle + 0.5) * 7,
      by + Math.sin(angle + 0.5) * 7,
      bx + Math.cos(angle - 0.5) * 7,
      by + Math.sin(angle - 0.5) * 7,
      bx + Math.cos(angle) * 32,
      by + Math.sin(angle) * 32
    );
    this.tweens.add({
      targets: muzzle,
      alpha: 0,
      duration: 150,
      onComplete: () => muzzle.destroy(),
    });

    // High-speed plasma bolt + laser trail
    const bolt = this.add.container(bx, by).setDepth(18);
    const boltHalo = this.add.circle(0, 0, 10, 0x38bdf8, 0.48);
    const boltCore = this.add.rectangle(0, 0, 18, 5, 0xffffff, 0.98).setRotation(angle);
    bolt.add([boltHalo, boltCore]);
    this.drawLaserTracer(bx, by, tx, ty, 0x38bdf8);

    this.tweens.add({
      targets: bolt,
      x: tx,
      y: ty,
      duration: 130,
      ease: 'Linear',
      onComplete: () => {
        bolt.destroy();
        this.cameras.main.shake(killed ? 120 : 75, killed ? 0.005 : 0.003);
        this.spawnShockwave(tx, ty, 0x38bdf8, killed ? 58 : 42);
        this.emitParticles('spark', tx, ty, killed ? 22 : 12, {
          color: killed ? 0xfbbf24 : 0x7dd3fc,
          speedMin: 55,
          speedMax: 185,
        });
        if (killed) {
          this.emitParticles('spore', tx, ty, 14, {
            color: kind === 'plevaka' ? 0x84cc16 : kind === 'begemot' ? 0xf97316 : 0xa855f7,
            speedMin: 40,
            speedMax: 140,
            sizeMin: 4,
            sizeMax: 9,
          });
          this.spawnDecal(kind === 'plevaka' ? 'acid' : 'scorch', tx, ty, 20);
        } else {
          // Surviving Begemot hit-flash & recoil
          const sv = this.swarmPool.get(swarmId);
          if (sv && sv.sprite.active) {
            sv.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.FILL);
            this.time.delayedCall(180, () => {
              if (sv.sprite && sv.sprite.active) {
                sv.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
              }
            });
            this.tweens.add({
              targets: sv.container,
              y: sv.container.y + 10,
              duration: 75,
              yoyo: true,
              ease: 'Quad.easeOut',
            });
          }
        }
      },
    });
  }

  private animateSwarmStepByStep(
    swarmId: number,
    lane: LaneId,
    from: number,
    to: number,
    kind: SwarmKind,
    isRush: boolean
  ): void {
    const sv = this.swarmPool.get(swarmId);
    if (!sv || !sv.container.active || to <= from) return;

    this.animatingSwarms.add(swarmId);
    this.tweens.killTweensOf(sv.container);

    const steps = to - from;
    const stepMs = isRush ? 135 : 175;
    const laneX = lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
    const sporeCol = isRush ? 0xf59e0b : kind === 'plevaka' ? 0x84cc16 : kind === 'begemot' ? 0xf97316 : 0xc084fc;

    const doStep = (stepIdx: number): void => {
      if (!sv.container.active || !this.swarmPool.has(swarmId)) {
        this.animatingSwarms.delete(swarmId);
        return;
      }
      if (stepIdx >= steps) {
        this.animatingSwarms.delete(swarmId);
        // Settle cleanly into final stacked position
        this.syncFromState();
        return;
      }

      const cell = from + stepIdx + 1;
      const sameAsBase = this.engine.state.basePos === cell;
      const targetY = this.getCellY(cell) + (sameAsBase ? 42 : 4);
      const wiggleDir = stepIdx % 2 === 0 ? 1 : -1;

      this.tweens.add({
        targets: sv.container,
        x: laneX,
        y: targetY,
        duration: stepMs,
        ease: 'Quad.easeInOut',
        onStart: () => {
          if (!sv.sprite.active) return;
          // Squash-and-stretch hop + slight crawl wiggle
          this.tweens.add({
            targets: sv.sprite,
            scaleX: sv.sprite.scaleX * 0.86,
            scaleY: sv.sprite.scaleY * 1.18,
            angle: wiggleDir * 8,
            duration: stepMs * 0.5,
            yoyo: true,
            ease: 'Sine.easeOut',
            onComplete: () => {
              if (sv.sprite.active) sv.sprite.setAngle(0);
            },
          });
        },
        onComplete: () => {
          if (!sv.container.active) return;
          this.emitParticles('spore', sv.container.x, sv.container.y + 12, isRush ? 5 : 3, {
            color: sporeCol,
            speedMin: 14,
            speedMax: 48,
            sizeMin: 3,
            sizeMax: 6,
            lifeMin: 0.16,
            lifeMax: 0.34,
          });
          doStep(stepIdx + 1);
        },
      });
    };

    doStep(0);
  }

  private spawnMeleeLunge(lane: LaneId, pos: number, kind: SwarmKind): void {
    const lx = lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
    const baseY = this.getCellY(Math.max(0, pos));
    const startY = baseY + 54;
    const impactY = baseY + 12;
    const isBrute = kind === 'begemot';
    const texKey = isBrute ? 'swarm_brute' : 'swarm';
    const baseScale = isBrute ? 0.34 : 0.19;

    const phantom = this.add.image(lx, startY, texKey).setScale(baseScale).setDepth(17.2);
    if (lane === 0) phantom.setFlipX(true);

    // Rear back then lunge violently into Base hull
    this.tweens.add({
      targets: phantom,
      y: startY + 14,
      scaleX: baseScale * 1.2,
      scaleY: baseScale * 0.8,
      duration: 85,
      ease: 'Quad.easeOut',
      onComplete: () => {
        if (!phantom.active) return;
        this.tweens.add({
          targets: phantom,
          y: impactY,
          scaleX: baseScale * 0.85,
          scaleY: baseScale * 1.32,
          duration: 115,
          ease: 'Cubic.easeIn',
          onComplete: () => {
            if (!phantom.active) return;
            phantom.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
            this.tweens.add({
              targets: phantom,
              scaleX: baseScale * 1.5,
              scaleY: baseScale * 1.5,
              alpha: 0,
              duration: 140,
              onComplete: () => phantom.destroy(),
            });
          },
        });
      },
    });
  }

  private handleVisualEvent = (ev: VisualEvent): void => {
    switch (ev.type) {
      case 'dice': {
        this.audio.play('sfx_dice', 0.65);
        this.showLandedBoardDie(ev.roll, ev.bonusPart, ev.totalParts);
        break;
      }
      case 'baseMove': {
        const delayMs = this.pendingBaseMoveDelay;
        this.pendingBaseMoveDelay = 0;
        const fromY = this.getCellY(Math.max(0, ev.from));
        const toY = this.getCellY(Math.max(0, ev.to));
        const col = ev.rollback ? 0xef4444 : ev.boost ? 0xf97316 : ev.to < ev.from ? 0xfbbf24 : 0x38bdf8;
        this.animateBaseMove(ev.from, ev.to, {
          boost: ev.boost,
          rollback: ev.rollback,
          delay: delayMs,
        });

        const triggerTrailAndLabel = (): void => {
          this.audio.play('sfx_move', ev.boost ? 0.72 : 0.6);
          this.drawTrailBeam(-LANE_OFFSET_X, fromY, -LANE_OFFSET_X, toY, col, ev.boost ? 12 : 7);
          this.drawTrailBeam(LANE_OFFSET_X, fromY, LANE_OFFSET_X, toY, col, ev.boost ? 12 : 7);
          if (this.logistSprite && !ev.rollback) {
            this.tweens.add({
              targets: this.logistSprite,
              scaleY: 0.5,
              duration: 110,
              yoyo: true,
              ease: 'Quad.easeOut',
            });
          }
          if (ev.boost) {
            this.cameras.main.shake(170, 0.006);
            this.spawnShockwave(0, fromY + 42, 0xf97316, 92);
            this.spawnElectricArc(-122, fromY - 20, -122, toY + 20, 0xfef08a, 3);
            this.spawnElectricArc(122, fromY - 20, 122, toY + 20, 0xfef08a, 3);
          }
          const diff = ev.to - ev.from;
          if (diff === 2) {
            this.spawnFloatingText(0, toY - 78, '🔥 ФОРСАЖ +2 КЛЕТКИ!', '#fed7aa', '#9a3412ee');
          } else if (diff === 1) {
            this.spawnFloatingText(0, toY - 78, '▶ БАЗА +1 КЛЕТКА', '#bae6fd', '#0c4a6eee');
          } else if (diff < 0 && !ev.rollback) {
            this.spawnFloatingText(0, toY - 78, '🔧 СПУСК -1 (+2 ДЕТ.)', '#fde68a', '#78350fee');
          }
        };

        if (delayMs > 0) {
          this.time.delayedCall(delayMs, triggerTrailAndLabel);
        } else {
          triggerTrailAndLabel();
        }
        break;
      }
      case 'partGain': {
        this.audio.play('sfx_part', 0.58);
        const py = this.getCellY(this.engine.state.basePos);
        if (ev.source === 'dismantle') {
          // Mechanical dismantling shudder + flank cutting sparks + popping parts
          this.cameras.main.shake(110, 0.004);
          if (this.baseCrawlerSprite) {
            this.tweens.add({
              targets: this.baseCrawlerSprite,
              x: 5,
              duration: 45,
              yoyo: true,
              repeat: 3,
              onComplete: () => {
                if (this.baseCrawlerSprite) this.baseCrawlerSprite.x = 0;
              },
            });
          }
          this.spawnShockwave(0, py, 0xf59e0b, 64);
          this.emitParticles('spark', -92, py, 14, {
            color: 0xfef08a,
            speedMin: 60,
            speedMax: 165,
            angleMin: Math.PI * 0.65,
            angleMax: Math.PI * 1.35,
          });
          this.emitParticles('spark', 92, py, 14, {
            color: 0xfef08a,
            speedMin: 60,
            speedMax: 165,
            angleMin: -Math.PI * 0.35,
            angleMax: Math.PI * 0.35,
          });
          this.spawnFlyingPartTokens(0, py, ev.amount, 'dismantle');
          this.spawnFloatingText(0, py - 94, `🔧 РАЗБОРКА: +${ev.amount} ДЕТ.`, '#fef08a', '#78350fee');
        } else {
          // Dice income: part_token gears fly out of the landed die/reactor toward HUD counter
          this.spawnFlyingPartTokens(-110, py - 18, ev.amount, 'dice');
          this.spawnFloatingText(0, py - 94, `⚙ +${ev.amount} ДЕТ.`, '#fef08a', '#713f12ee');
          this.emitParticles('spark', -110, py - 18, 12, {
            color: 0xfbbf24,
            speedMin: 45,
            speedMax: 120,
            sizeMin: 3,
            sizeMax: 6,
            lifeMin: 0.28,
            lifeMax: 0.55,
          });
        }
        break;
      }
      case 'powerUp': {
        this.audio.play('sfx_power', 0.65);
        this.basePowerSurgeTimer = 0.65;
        const py = this.getCellY(this.engine.state.basePos);
        if (this.logistSprite) {
          this.tweens.add({
            targets: this.logistSprite,
            scaleX: 0.52,
            scaleY: 0.52,
            duration: 140,
            yoyo: true,
            ease: 'Back.easeOut',
          });
        }
        this.spawnShockwave(0, py - 4, 0x22d3ee, 88);
        this.spawnShockwave(0, py - 4, 0xfef08a, 54);
        this.spawnElectricArc(-96, py - 8, 0, py - 4, 0x38bdf8, 2.8);
        this.spawnElectricArc(96, py - 8, 0, py - 4, 0x38bdf8, 2.8);
        this.emitParticles('spark', 0, py - 4, 20, {
          color: 0x67e8f9,
          speedMin: 55,
          speedMax: 155,
          sizeMin: 3,
          sizeMax: 6,
          lifeMin: 0.3,
          lifeMax: 0.6,
        });
        this.emitParticles('spark', -76, py - 8, 10, {
          color: 0xfef08a,
          speedMin: 40,
          speedMax: 110,
          lifeMin: 0.22,
          lifeMax: 0.42,
        });
        this.emitParticles('smoke', -92, py + 48, 6, {
          color: 0xe0f2fe,
          speedMin: 20,
          speedMax: 60,
          sizeMin: 7,
          sizeMax: 14,
          grow: 20,
          lifeMin: 0.45,
          lifeMax: 0.85,
          alpha: 0.45,
        });
        this.emitParticles('smoke', 92, py + 48, 6, {
          color: 0xe0f2fe,
          speedMin: 20,
          speedMax: 60,
          sizeMin: 7,
          sizeMax: 14,
          grow: 20,
          lifeMin: 0.45,
          lifeMax: 0.85,
          alpha: 0.45,
        });
        this.spawnFloatingText(0, py - 84, `🔋 МОЩНОСТЬ ${ev.power}/6`, '#bae6fd', '#075985ee');
        break;
      }
      case 'chasmInvest': {
        const ch = this.engine.state.chasms.find((c) => c.cell === ev.cell);
        const chasmId = ch ? ch.id : ev.cell;
        const cy = this.getCellY(ev.cell);
        const startSeg = Math.max(0, ev.invested - ev.amount);
        const vis = this.getOrCreateChasmVisual(chasmId, startSeg);
        // Hold visual progress at pre-investment count until flying bridge beams slam in
        vis.displayInvested = Math.min(vis.displayInvested, startSeg);

        const baseDeckY = this.baseContainer ? this.baseContainer.y - 34 : this.getCellY(ev.cell - 1) - 34;
        const segH = 84 / Math.max(1, ev.cost);
        const staggerSec = 0.11;
        const beamDurSec = 0.3;

        // Visible part tokens launching from Base into the chasm alongside the bridge segments
        this.spawnFlyingPartTokens(0, baseDeckY + 12, ev.amount, 'chasm', 0, cy);

        for (let k = 0; k < ev.amount; k++) {
          const segIdx = startSeg + k;
          // Build bridge bays progressively from south lip (Base side) northward across the chasm
          const targetY = cy + 42 - (segIdx + 0.5) * segH;
          const isFinal = ev.cleared && k === ev.amount - 1;
          this.chasmBuildBeams.push({
            chasmId,
            cell: ev.cell,
            segmentIndex: segIdx,
            totalSegments: ev.cost,
            startX: (k % 2 === 0 ? -1 : 1) * 32,
            startY: baseDeckY,
            targetX: 0,
            targetY,
            elapsed: 0,
            delay: k * staggerSec,
            duration: beamDurSec,
            landed: false,
            isFinal,
          });
        }

        // Launch sparks from Base crane deck
        this.audio.play('sfx_part', 0.58);
        this.emitParticles('spark', 0, baseDeckY, 10, {
          color: 0xfbbf24,
          speedMin: 35,
          speedMax: 100,
          angleMin: -Math.PI * 0.85,
          angleMax: -Math.PI * 0.15,
          lifeMin: 0.18,
          lifeMax: 0.36,
        });

        if (ev.cleared) {
          // Delay Base roll-on slightly so the final bridge beam locks into place first!
          const totalBuildMs = Math.round(((ev.amount - 1) * staggerSec + beamDurSec + 0.14) * 1000);
          this.pendingBaseMoveDelay = totalBuildMs;
        } else {
          this.spawnFloatingText(0, cy - 48, `🧱 МОСТ: ${ev.invested}/${ev.cost} Д.`, '#fed7aa', '#7c2d12f2');
        }
        break;
      }
      case 'rocketFuel': {
        this.audio.play('sfx_power', 0.78);
        const sy = this.getCellY(20);
        this.spawnFuelCellSurge(Math.max(0, ev.fuel - 1));
        this.emitParticles('smoke', -58, sy + 10, 6, {
          color: 0xe2e8f0,
          speedMin: 20,
          speedMax: 60,
          sizeMin: 8,
          sizeMax: 16,
          grow: 22,
          alpha: 0.48,
        });
        this.emitParticles('smoke', 58, sy + 10, 6, {
          color: 0xe2e8f0,
          speedMin: 20,
          speedMax: 60,
          sizeMin: 8,
          sizeMax: 16,
          grow: 22,
          alpha: 0.48,
        });
        this.spawnFloatingText(0, sy - 46, `🚀 ЗАПРАВКА: ${ev.fuel}/${ROCKET_FUEL_TARGET}!`, '#bbf7d0', '#065f46f2');
        break;
      }
      case 'turretBuilt': {
        this.audio.play('sfx_turret', 0.62);
        this.pendingTurretAnimIdx = Math.max(0, ev.turrets - 1);
        const socketXs = [-42, 0, 42];
        const sx = socketXs[this.pendingTurretAnimIdx] ?? 0;
        const py = this.getCellY(this.engine.state.basePos) + 34;
        if (this.defenderSprite) {
          this.tweens.add({
            targets: this.defenderSprite,
            scaleX: 0.52,
            scaleY: 0.52,
            duration: 130,
            yoyo: true,
            ease: 'Back.easeOut',
          });
        }
        this.spawnShockwave(sx, py, 0x22c55e, 58);
        this.spawnShockwave(sx, py, 0xfef08a, 32);
        this.emitParticles('spark', sx, py, 18, { color: 0x4ade80, speedMin: 45, speedMax: 140 });
        this.spawnFloatingText(0, py - 92, `🛡 +1 ТУРЕЛЬ (${ev.turrets}/${MAX_TURRETS})`, '#bbf7d0', '#14532dee');
        break;
      }
      case 'minePlaced': {
        this.audio.play('sfx_click', 0.65);
        const mx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const my = this.getCellY(ev.pos);
        this.spawnMineDropOrRelocate(ev.mineId, ev.lane, ev.pos, !!ev.relocated, ev.fromLane, ev.fromPos);
        this.spawnFloatingText(
          mx,
          my - 36,
          ev.relocated ? '🔧 МИНА ПЕРЕСТАВЛЕНА' : '💣 МИНА УСТАНОВЛЕНА',
          '#fde68a',
          '#78350fee'
        );
        break;
      }
      case 'mineExplode': {
        this.audio.play('sfx_explosion', 0.78);
        const mx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const my = this.getCellY(ev.pos);
        this.cameras.main.shake(190, 0.009);
        this.spawnDecal('scorch', mx, my, 32);
        this.spawnShockwave(mx, my, 0xfef08a, 46);
        this.spawnShockwave(mx, my, 0xf97316, 86);
        this.emitParticles('ember', mx, my, 20, {
          color: 0xf97316,
          speedMin: 45,
          speedMax: 175,
          sizeMin: 5,
          sizeMax: 11,
          lifeMin: 0.25,
          lifeMax: 0.55,
        });
        this.emitParticles('spark', mx, my, 18, {
          color: 0xfef08a,
          speedMin: 80,
          speedMax: 220,
          sizeMin: 3,
          sizeMax: 6,
          lifeMin: 0.2,
          lifeMax: 0.48,
        });
        this.emitParticles('smoke', mx, my, 10, {
          color: 0x334155,
          speedMin: 15,
          speedMax: 65,
          sizeMin: 12,
          sizeMax: 22,
          grow: 26,
          lifeMin: 0.5,
          lifeMax: 0.95,
          alpha: 0.58,
        });
        this.spawnFloatingText(mx, my - 40, '💥 ВЗРЫВ МИНЫ (−1 HP)!', '#fef08a', '#9a3412f2');
        break;
      }
      case 'defenderShot': {
        this.audio.play('sfx_turret', 0.78);
        const bx = 76;
        const by = this.getCellY(this.engine.state.basePos) + 12;
        const tx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const ty = this.getCellY(ev.pos);
        this.spawnDefenderBullet(bx, by, tx, ty, ev.swarmId, ev.kind, ev.killed);
        this.spawnFloatingText(
          tx,
          ty - 36,
          ev.killed ? `🎯 ${SWARM_UNITS[ev.kind].name} УНИЧТОЖЕН!` : '🎯 ВЫСТРЕЛ (−1 HP)',
          '#bae6fd',
          '#0c4a6ef2'
        );
        break;
      }
      case 'biomassGain': {
        this.audio.play('sfx_swarm', 0.48);
        const sy = this.getCellY(getSpawnPointCell(this.engine.state.basePos));
        // Organic pulse on both Spore Nests + absorbing biomass orbs
        if (this.nestLeft && this.nestRight) {
          this.tweens.add({
            targets: [this.nestLeft, this.nestRight],
            scale: 0.44,
            duration: 170,
            yoyo: true,
            ease: 'Back.easeOut',
          });
        }
        this.spawnShockwave(-LANE_OFFSET_X, sy, 0xa855f7, 52);
        this.spawnShockwave(LANE_OFFSET_X, sy, 0xa855f7, 52);
        this.spawnBiomassOrbs(sy, ev.amount);
        this.emitParticles('spore', -LANE_OFFSET_X, sy, 10, {
          color: 0xc084fc,
          speedMin: 25,
          speedMax: 80,
          sizeMin: 4,
          sizeMax: 8,
          lifeMin: 0.4,
          lifeMax: 0.8,
        });
        this.emitParticles('spore', LANE_OFFSET_X, sy, 10, {
          color: 0xc084fc,
          speedMin: 25,
          speedMax: 80,
          sizeMin: 4,
          sizeMax: 8,
          lifeMin: 0.4,
          lifeMax: 0.8,
        });
        this.spawnFloatingText(0, sy - 46, `🧬 +${ev.amount} БИОМАССЫ (${ev.total}/9)`, '#e9d5ff', '#581c87ee');
        break;
      }
      case 'swarmSpawn': {
        this.audio.play('sfx_swarm', 0.6);
        const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const sy = this.getCellY(ev.pos);
        const nest = ev.lane === 0 ? this.nestLeft : this.nestRight;
        if (nest) {
          this.tweens.add({
            targets: nest,
            scale: 0.46,
            duration: 160,
            yoyo: true,
            ease: 'Back.easeOut',
          });
        }
        // Burrow portal vortex rings + erupting dirt & spores
        const portalCol = ev.kind === 'plevaka' ? 0x84cc16 : ev.kind === 'begemot' ? 0xf97316 : 0xa855f7;
        this.spawnShockwave(lx, sy, portalCol, 64);
        this.time.delayedCall(90, () => {
          this.spawnShockwave(lx, sy, 0xf0abfc, 40);
        });
        this.emitParticles('spore', lx, sy, 18, {
          color: portalCol,
          speedMin: 40,
          speedMax: 135,
          sizeMin: 4,
          sizeMax: 8.5,
        });
        this.emitParticles('smoke', lx, sy + 8, 7, {
          color: 0x3f3f46,
          speedMin: 18,
          speedMax: 58,
          sizeMin: 6,
          sizeMax: 12,
          grow: 14,
          alpha: 0.48,
        });
        this.spawnFloatingText(lx, sy - 40, `🥚 +${SWARM_UNITS[ev.kind].name.toUpperCase()}`, '#f3e8ff', '#581c87ee');
        break;
      }
      case 'swarmMove': {
        this.audio.play('sfx_swarm', 0.4);
        const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const fromY = this.getCellY(ev.from);
        const toY = this.getCellY(ev.to);
        const col = ev.isRush ? 0xf59e0b : ev.kind === 'plevaka' ? 0x84cc16 : 0xef4444;
        this.drawTrailBeam(lx, fromY, lx, toY, col, ev.isRush ? 8 : 5);
        this.animateSwarmStepByStep(ev.swarmId, ev.lane, ev.from, ev.to, ev.kind, !!ev.isRush);
        break;
      }
      case 'swarmRush': {
        this.audio.play('sfx_alarm', 0.68);
        this.swarmRushLinesTimer = 0.72;
        const py = this.getCellY(Math.max(0, this.engine.state.basePos - 2));
        this.cameras.main.shake(180, 0.0075);
        this.spawnShockwave(0, py, 0xef4444, 150);
        this.spawnShockwave(0, py, 0xa855f7, 105);
        // Flash crimson-purple surge aura on every active bug
        for (const sv of this.swarmPool.values()) {
          if (!sv.container.active) continue;
          this.spawnShockwave(sv.container.x, sv.container.y, 0xd946ef, 42);
          this.emitParticles('ember', sv.container.x, sv.container.y, 8, {
            color: 0xf43f5e,
            speedMin: 45,
            speedMax: 130,
          });
        }
        this.emitParticles('ember', 0, py, 24, { color: 0xf59e0b, speedMin: 60, speedMax: 185 });
        this.spawnFloatingText(0, py - 48, '⚡ РЫВОК РОЯ (+1 ШАГ ВСЕМ)!', '#fef08a', '#991b1bf2');
        break;
      }
      case 'acidShot': {
        this.audio.play('sfx_swarm', 0.65);
        const sx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const sy = this.getCellY(ev.fromPos);
        const ty = this.getCellY(Math.max(0, ev.toPos)) + 16;
        // Brief spit lunge animation on the firing Плевака
        for (const sw of this.engine.state.swarms) {
          if (sw.kind === 'plevaka' && sw.lane === ev.lane && sw.pos === ev.fromPos) {
            const sv = this.swarmPool.get(sw.id);
            if (sv) {
              this.tweens.add({
                targets: sv.sprite,
                scaleX: 0.37,
                scaleY: 0.37,
                y: -16,
                duration: 115,
                yoyo: true,
                ease: 'Quad.easeOut',
              });
            }
          }
        }
        this.spawnAcidProjectile(sx, sy - 10, sx * 0.45, ty);
        break;
      }
      case 'meleeAttack': {
        this.audio.play('sfx_swarm', 0.74);
        const lx = ev.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const py = this.getCellY(Math.max(0, ev.pos)) + 20;
        const isBrute = ev.kind === 'begemot';
        this.spawnMeleeLunge(ev.lane, ev.pos, ev.kind);
        if (isBrute) {
          this.cameras.main.shake(190, 0.0095);
          this.spawnShockwave(lx, py, 0xf97316, 80);
        } else {
          this.spawnShockwave(lx, py, 0xef4444, 52);
        }
        // Claw impact slash arc
        const slash = this.add.graphics().setDepth(17.5);
        slash.lineStyle(isBrute ? 5.5 : 3.8, isBrute ? 0xf97316 : 0xfca5a5, 0.95);
        slash.lineBetween(lx - 24, py + 18, lx + 24, py - 18);
        slash.lineBetween(lx - 14, py + 22, lx + 28, py - 8);
        this.tweens.add({
          targets: slash,
          alpha: 0,
          duration: 300,
          onComplete: () => slash.destroy(),
        });
        this.emitParticles('spore', lx, py, isBrute ? 20 : 14, {
          color: isBrute ? 0xf97316 : 0xef4444,
          speedMin: 45,
          speedMax: 155,
          sizeMin: 4,
          sizeMax: 8.5,
        });
        break;
      }
      case 'turretBlock': {
        this.audio.play('sfx_turret', 0.8);
        this.baseShieldFlashTimer = 0.55;
        const py = this.getCellY(Math.max(0, ev.pos)) + 34;
        // Counter-fire muzzle flash + defensive emerald shield absorption burst
        this.drawLaserTracer(0, py, 0, py + 48, 0x4ade80);
        this.spawnShockwave(0, py, 0x22c55e, 78);
        this.emitParticles('spark', 0, py, 20, { color: 0x4ade80, speedMin: 50, speedMax: 165 });
        this.emitParticles('smoke', 0, py, 7, {
          color: 0x94a3b8,
          speedMin: 20,
          speedMax: 65,
          sizeMin: 8,
          sizeMax: 15,
          grow: 18,
          alpha: 0.48,
        });
        this.spawnFloatingText(0, py - 102, `🛡 ТУРЕЛЬ ПОГЛОТИЛА УРОН (${ev.turretsLeft}/${MAX_TURRETS})`, '#bbf7d0', '#14532df2');
        break;
      }
      case 'powerHit': {
        this.audio.play('sfx_alarm', 0.72);
        this.basePowerHitTimer = 0.65;
        const py = this.getCellY(Math.max(0, ev.pos));
        this.flashBaseDamage();
        this.cameras.main.shake(175, 0.008);
        this.spawnShockwave(0, py, 0xf97316, 76);
        this.spawnElectricArc(-72, py - 18, 68, py + 12, 0x38bdf8, 2.6);
        this.spawnElectricArc(58, py - 24, -44, py + 24, 0xf97316, 2.6);
        this.emitParticles('spark', 0, py, 22, { color: 0xf97316, speedMin: 60, speedMax: 190 });
        this.emitParticles('smoke', 0, py, 8, {
          color: 0x1e293b,
          speedMin: 20,
          speedMax: 65,
          sizeMin: 10,
          sizeMax: 18,
          grow: 20,
          alpha: 0.52,
        });
        this.spawnFloatingText(0, py - 86, `💥 МОЩНОСТЬ −1 (${ev.powerLeft}/6)`, '#fed7aa', '#9a3412f2');
        break;
      }
      case 'baseRollback': {
        this.audio.play('sfx_alarm', 0.9);
        const py = this.getCellY(Math.max(0, ev.to));
        this.flashBaseDamage();
        this.animateBaseMove(ev.from, ev.to, { rollback: true });
        this.cameras.main.shake(270, 0.013);
        this.spawnShockwave(0, py, 0xef4444, 96);
        this.spawnElectricArc(-90, py - 14, 90, py + 16, 0xef4444, 3);
        this.emitParticles('ember', 0, py, 24, { color: 0xef4444, speedMin: 60, speedMax: 200 });
        this.emitParticles('smoke', 0, py + 10, 12, {
          color: 0x1e293b,
          speedMin: 25,
          speedMax: 80,
          sizeMin: 12,
          sizeMax: 22,
          grow: 24,
          alpha: 0.55,
        });
        this.spawnFloatingText(0, py - 90, `💀 ОТКАТ БАЗЫ: КЛ. ${ev.from} → ${ev.to}!`, '#fecaca', '#7f1d1df2');
        break;
      }
      case 'launch':
        this.audio.play('sfx_launch', 0.85);
        this.manualFocusCell = 20;
        this.updateCameraFraming(false);
        this.cameras.main.shake(500, 0.01);
        this.launchActive = true;
        this.launchProgress = 0;
        break;
      case 'swarmVictory': {
        this.audio.play('sfx_explosion', 0.9);
        const by = this.getCellY(Math.max(0, this.engine.state.basePos));
        this.manualFocusCell = Math.max(0, this.engine.state.basePos);
        this.updateCameraFraming(false);
        this.flashBaseDamage();
        this.cameras.main.shake(500, 0.02);
        this.spawnShockwave(0, by, 0xef4444, 145);
        this.spawnShockwave(0, by, 0xf97316, 95);
        this.emitParticles('ember', 0, by, 40, { color: 0xef4444, speedMin: 70, speedMax: 240, sizeMin: 5, sizeMax: 12 });
        this.emitParticles('smoke', 0, by, 18, {
          color: 0x1e293b,
          speedMin: 30,
          speedMax: 95,
          sizeMin: 14,
          sizeMax: 26,
          grow: 28,
          alpha: 0.62,
        });
        break;
      }
    }
  };

  private spawnFloatingText(
    x: number,
    y: number,
    text: string,
    color = '#ffffff',
    bgColor = '#0f172aee'
  ): void {
    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'SteelDisplay, DejaVu Sans, sans-serif',
        fontSize: '12.5px',
        color,
        backgroundColor: bgColor,
        padding: { x: 7, y: 3 },
      })
      .setOrigin(0.5)
      .setDepth(21)
      .setScale(0.75);

    this.tweens.add({
      targets: txt,
      y: y - 34,
      scale: 1.04,
      duration: 240,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: txt,
          y: y - 58,
          alpha: 0,
          duration: 740,
          delay: 260,
          ease: 'Cubic.easeIn',
          onComplete: () => txt.destroy(),
        });
      },
    });
  }

  private spawnShockwave(x: number, y: number, color: number, maxRadius: number): void {
    const ring = this.add.circle(x, y, 10, color, 0).setStrokeStyle(3, color, 0.95).setDepth(16);
    this.tweens.add({
      targets: ring,
      radius: maxRadius,
      alpha: 0,
      duration: 340,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private drawTrailBeam(x1: number, y1: number, x2: number, y2: number, color: number, width: number): void {
    const beam = this.add.graphics().setDepth(14);
    beam.lineStyle(width + 4, color, 0.26);
    beam.lineBetween(x1, y1, x2, y2);
    beam.lineStyle(width, color, 0.88);
    beam.lineBetween(x1, y1, x2, y2);
    this.tweens.add({
      targets: beam,
      alpha: 0,
      duration: 420,
      ease: 'Cubic.easeOut',
      onComplete: () => beam.destroy(),
    });
  }

  private drawLaserTracer(x1: number, y1: number, x2: number, y2: number, color = 0x22c55e): void {
    const tracer = this.add.graphics().setDepth(16);
    tracer.lineStyle(9, color, 0.32);
    tracer.lineBetween(x1, y1, x2, y2);
    tracer.lineStyle(3.5, color, 1);
    tracer.lineBetween(x1, y1, x2, y2);
    tracer.lineStyle(1.5, 0xffffff, 1);
    tracer.lineBetween(x1, y1, x2, y2);
    this.tweens.add({
      targets: tracer,
      alpha: 0,
      duration: 300,
      onComplete: () => tracer.destroy(),
    });
  }

  private updateParticlesAndVfx(dt: number): void {
    // 1. Decals (scorch marks, acid splatters), Base tread marks & cell step flashes
    this.decalGfx.clear();

    // Stamped parallel caterpillar tread marks along Base movement path
    for (let i = this.treadMarks.length - 1; i >= 0; i--) {
      const tm = this.treadMarks[i];
      tm.life -= dt;
      if (tm.life <= 0) {
        this.treadMarks.splice(i, 1);
        continue;
      }
      const ratio = Math.min(1, tm.life / (tm.maxLife * 0.55));
      // Left & right heavy caterpillar tread bars
      for (const side of [-120, 120]) {
        this.decalGfx.fillStyle(0x090d14, 0.52 * ratio);
        this.decalGfx.fillRect(side - 15, tm.y - 3, 30, 6);
        this.decalGfx.fillStyle(tm.color, 0.28 * ratio);
        this.decalGfx.fillRect(side - 13, tm.y - 1.5, 26, 3);
      }
      // Subtle directional chevron in center between treads
      const chevDir = tm.dir; // -1 up, +1 down
      this.decalGfx.lineStyle(2.2, tm.color, 0.34 * ratio);
      this.decalGfx.beginPath();
      this.decalGfx.moveTo(-18, tm.y - chevDir * 5);
      this.decalGfx.lineTo(0, tm.y + chevDir * 5);
      this.decalGfx.lineTo(18, tm.y - chevDir * 5);
      this.decalGfx.strokePath();
    }

    // Step-by-step cell highlight flashes as Base leaves / passes / arrives
    for (let i = this.cellStepFlashes.length - 1; i >= 0; i--) {
      const fl = this.cellStepFlashes[i];
      fl.life -= dt;
      if (fl.life <= 0) {
        this.cellStepFlashes.splice(i, 1);
        continue;
      }
      const ratio = fl.life / fl.maxLife;
      const cy = this.getCellY(Math.max(0, fl.cell));
      this.decalGfx.fillStyle(fl.color, 0.14 * ratio);
      this.decalGfx.fillRoundedRect(-144, cy - 45, 288, 90, 6);
      this.decalGfx.lineStyle(2.6, fl.color, 0.72 * ratio);
      this.decalGfx.strokeRoundedRect(-144, cy - 45, 288, 90, 6);
      // Corner lock-in brackets
      const br = 16;
      this.decalGfx.lineStyle(3.5, 0xffffff, 0.55 * ratio);
      for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
          const cx = sx * 144;
          const by = cy + sy * 45;
          this.decalGfx.lineBetween(cx, by, cx - sx * br, by);
          this.decalGfx.lineBetween(cx, by, cx, by - sy * br);
        }
      }
    }

    for (let i = this.decals.length - 1; i >= 0; i--) {
      const d = this.decals[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.decals.splice(i, 1);
        continue;
      }
      const ratio = Math.min(1, d.life / 1.5);
      if (d.kind === 'scorch') {
        this.decalGfx.fillStyle(0x090b10, 0.52 * ratio);
        this.decalGfx.fillCircle(d.x, d.y, d.radius);
        this.decalGfx.fillStyle(0x7c2d12, 0.22 * ratio);
        this.decalGfx.fillCircle(d.x, d.y, d.radius * 0.65);
      } else {
        this.decalGfx.fillStyle(0x4d7c0f, 0.45 * ratio);
        this.decalGfx.fillEllipse(d.x, d.y, d.radius * 1.9, d.radius * 1.3);
        this.decalGfx.fillStyle(0xa3e635, 0.35 * ratio);
        this.decalGfx.fillCircle(d.x + 5, d.y - 3, d.radius * 0.4);
      }
    }

    // 1b. Flying Chasm Bridge Beams & welding impact choreography
    if (this.chasmBeamGfx) {
      this.chasmBeamGfx.clear();
      for (let i = this.chasmBuildBeams.length - 1; i >= 0; i--) {
        const b = this.chasmBuildBeams[i];
        if (b.delay > 0) {
          b.delay -= dt;
          continue;
        }
        b.elapsed += dt;
        const t = Math.min(1, b.elapsed / b.duration);
        const ease = 1 - Math.pow(1 - t, 3);
        const arcLift = Math.sin(t * Math.PI) * 28;
        const bx = Phaser.Math.Linear(b.startX, b.targetX, ease);
        const by = Phaser.Math.Linear(b.startY, b.targetY, ease) - arcLift;
        const scale = 0.72 + 0.34 * Math.sin(t * Math.PI) + 0.28 * ease;
        const beamW = 266 * Math.min(1.06, scale);
        const beamH = (82 / Math.max(1, b.totalSegments)) * 0.92;

        // Drop shadow over abyss
        this.chasmBeamGfx.fillStyle(0x020617, 0.45 * (1 - 0.3 * Math.sin(t * Math.PI)));
        this.chasmBeamGfx.fillRoundedRect(bx - beamW * 0.5 + 4, by + arcLift * 0.55 - beamH * 0.5 + 8, beamW, beamH, 3);

        // Heavy steel bridge deck segment flying into place
        this.chasmBeamGfx.fillStyle(0x334155, 0.96);
        this.chasmBeamGfx.fillRoundedRect(bx - beamW * 0.5, by - beamH * 0.5, beamW, beamH, 3);
        this.chasmBeamGfx.fillStyle(0xf59e0b, 0.9);
        this.chasmBeamGfx.fillRect(bx - beamW * 0.5 + 4, by - beamH * 0.5 + 2, beamW - 8, 4);
        this.chasmBeamGfx.fillRect(bx - beamW * 0.5 + 4, by + beamH * 0.5 - 6, beamW - 8, 4);
        this.chasmBeamGfx.lineStyle(2.2, 0xfef08a, 0.95);
        this.chasmBeamGfx.strokeRoundedRect(bx - beamW * 0.5, by - beamH * 0.5, beamW, beamH, 3);

        // Twin glowing rail connectors on the flying deck module
        for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
          this.chasmBeamGfx.fillStyle(0x94a3b8, 0.95);
          this.chasmBeamGfx.fillRect(bx + lx - 24, by - beamH * 0.5, 6, beamH);
          this.chasmBeamGfx.fillRect(bx + lx + 18, by - beamH * 0.5, 6, beamH);
        }

        if (t >= 1 && !b.landed) {
          b.landed = true;
          this.onChasmBeamLanded(b);
          this.chasmBuildBeams.splice(i, 1);
        }
      }
    }

    // 2. Dynamic particles & electric arcs
    this.vfxGfx.clear();
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      const t = p.life / p.maxLife;
      const dragPow = Math.pow(p.drag, dt * 60);
      p.vx *= dragPow;
      p.vy *= dragPow;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.size = Math.max(0.5, p.size + p.grow * dt);
      const a = p.alpha * t;

      if (p.kind === 'spark') {
        const tailX = p.x - p.vx * 0.045;
        const tailY = p.y - p.vy * 0.045;
        this.vfxGfx.lineStyle(p.size * 0.65, p.color, a);
        this.vfxGfx.lineBetween(p.x, p.y, tailX, tailY);
        this.vfxGfx.fillStyle(0xffffff, a * 0.85);
        this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.35);
      } else if (p.kind === 'ember') {
        this.vfxGfx.fillStyle(p.color, a * 0.45);
        this.vfxGfx.fillCircle(p.x, p.y, p.size * 1.45);
        this.vfxGfx.fillStyle(0xfef08a, a);
        this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.65);
      } else if (p.kind === 'spore') {
        this.vfxGfx.fillStyle(p.color, a * 0.38);
        this.vfxGfx.fillCircle(p.x, p.y, p.size * 1.35);
        this.vfxGfx.fillStyle(p.color, a);
        this.vfxGfx.fillCircle(p.x, p.y, p.size * 0.6);
      } else {
        // smoke / steam
        this.vfxGfx.fillStyle(p.color, a);
        this.vfxGfx.fillCircle(p.x, p.y, p.size);
      }
    }

    for (let i = this.arcs.length - 1; i >= 0; i--) {
      const arc = this.arcs[i];
      arc.life -= dt;
      if (arc.life <= 0) {
        this.arcs.splice(i, 1);
        continue;
      }
      const a = arc.life / arc.maxLife;
      this.vfxGfx.lineStyle(arc.width + 3, arc.color, a * 0.35);
      this.vfxGfx.beginPath();
      this.vfxGfx.moveTo(arc.points[0].x, arc.points[0].y);
      for (let k = 1; k < arc.points.length; k++) {
        this.vfxGfx.lineTo(arc.points[k].x, arc.points[k].y);
      }
      this.vfxGfx.strokePath();

      this.vfxGfx.lineStyle(arc.width * 0.7, 0xffffff, a * 0.95);
      this.vfxGfx.beginPath();
      this.vfxGfx.moveTo(arc.points[0].x, arc.points[0].y);
      for (let k = 1; k < arc.points.length; k++) {
        this.vfxGfx.lineTo(arc.points[k].x, arc.points[k].y);
      }
      this.vfxGfx.strokePath();
    }

    // 3. Global red-purple speed lines during «Рывок Роя»
    if (this.swarmRushLinesTimer > 0) {
      const ratio = this.swarmRushLinesTimer / 0.72;
      const centerY = this.baseContainer ? this.baseContainer.y + 120 : this.getCellY(2);
      const waveY = centerY + (ratio - 0.5) * 420;
      this.vfxGfx.fillStyle(0xa855f7, 0.14 * ratio);
      this.vfxGfx.fillRect(-156, waveY - 38, 312, 76);
      this.vfxGfx.lineStyle(3, 0xf43f5e, 0.75 * ratio);
      this.vfxGfx.lineBetween(-156, waveY - 38, 156, waveY - 38);

      for (let s = 0; s < 14; s++) {
        const sx = -140 + ((s * 53) % 280);
        const sy = centerY - 260 + ((s * 97 + this.elapsedTime * 780) % 520);
        const len = 36 + (s % 4) * 16;
        const lineCol = s % 2 === 0 ? 0xf43f5e : 0xc084fc;
        this.vfxGfx.lineStyle(2.4, lineCol, 0.68 * ratio);
        this.vfxGfx.lineBetween(sx, sy, sx, sy + len);
      }
      for (const sv of this.swarmPool.values()) {
        if (!sv.container.active) continue;
        this.vfxGfx.lineStyle(2.5, 0xf43f5e, 0.8 * ratio);
        this.vfxGfx.lineBetween(sv.container.x - 16, sv.container.y - 10, sv.container.x - 16, sv.container.y + 34);
        this.vfxGfx.lineStyle(2.5, 0xc084fc, 0.8 * ratio);
        this.vfxGfx.lineBetween(sv.container.x + 16, sv.container.y - 10, sv.container.x + 16, sv.container.y + 34);
      }
    }

    // 4. Overdrive speed streaks around Base during +2 Boost
    if (this.baseMoveIsBoost && this.baseMoveMotionTimer > 0 && this.baseContainer) {
      const by = this.baseContainer.y;
      const bAlpha = Math.min(1, this.baseMoveMotionTimer * 2);
      for (let s = 0; s < 6; s++) {
        const side = s % 2 === 0 ? -1 : 1;
        const sx = side * (126 + (s % 3) * 14);
        const sy = by - 50 + ((s * 41 + this.elapsedTime * 640) % 140);
        this.vfxGfx.lineStyle(2.2, 0xfdba74, 0.72 * bAlpha);
        this.vfxGfx.lineBetween(sx, sy, sx, sy + 32);
      }
    }
  }

  public simUpdate(dt: number): void {
    this.elapsedTime += dt;
    const timeSec = this.elapsedTime;
    const w = this.scale.width;
    const h = this.scale.height;
    const st = this.engine.state;
    const pulse = 0.65 + 0.35 * Math.sin(timeSec * 4.5);

    // Timers for Base & Chasm VFX states
    if (this.baseMoveMotionTimer > 0) this.baseMoveMotionTimer = Math.max(0, this.baseMoveMotionTimer - dt);
    if (this.baseEngineGlow > 0) this.baseEngineGlow = Math.max(0, this.baseEngineGlow - dt * 1.15);
    if (this.basePowerSurgeTimer > 0) this.basePowerSurgeTimer = Math.max(0, this.basePowerSurgeTimer - dt);
    if (this.basePowerHitTimer > 0) this.basePowerHitTimer = Math.max(0, this.basePowerHitTimer - dt);
    if (this.baseShieldFlashTimer > 0) this.baseShieldFlashTimer = Math.max(0, this.baseShieldFlashTimer - dt);
    if (this.siloFuelFlashTimer > 0) this.siloFuelFlashTimer = Math.max(0, this.siloFuelFlashTimer - dt);
    if (this.swarmRushLinesTimer > 0) this.swarmRushLinesTimer = Math.max(0, this.swarmRushLinesTimer - dt);
    if (this.baseHitFlashTimer > 0) {
      this.baseHitFlashTimer -= dt;
      if (this.baseHitFlashTimer <= 0 && this.baseCrawlerSprite) {
        this.baseCrawlerSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }
    }
    for (const vis of this.chasmVisuals.values()) {
      if (vis.weldFlash > 0) vis.weldFlash = Math.max(0, vis.weldFlash - dt * 3.2);
      if (vis.completeFlash > 0) vis.completeFlash = Math.max(0, vis.completeFlash - dt * 1.35);
      if (vis.lockAnim < 1 && vis.completeFlash > 0) {
        vis.lockAnim = Math.min(1, vis.lockAnim + dt * 3.4);
      }
    }

    // Track actual Base velocity -> spin treads 1:1 with ground, stamp tread marks & kick up dust/exhaust
    if (this.baseContainer) {
      const curY = this.baseContainer.y;
      const dy = curY - this.basePrevY;
      this.basePrevY = curY;
      const absDy = Math.abs(dy);
      if (absDy > 0.08 && absDy < 180) {
        // Negative dy = climbing UP -> cleats scroll downward (+phase) relative to hull
        this.baseTreadPhase -= dy * 1.25;
        const moveDir = dy < 0 ? -1 : 1;
        this.baseTreadMarkAcc += absDy;
        if (this.baseTreadMarkAcc >= 14) {
          this.baseTreadMarkAcc = 0;
          const trailCol = this.baseMoveIsRollback
            ? 0xef4444
            : this.baseMoveIsBoost
            ? 0xf97316
            : moveDir > 0
            ? 0xfbbf24
            : 0x38bdf8;
          if (this.treadMarks.length > 56) this.treadMarks.shift();
          this.treadMarks.push({
            x: 0,
            y: curY - moveDir * 42,
            dir: moveDir,
            color: trailCol,
            life: 2.6,
            maxLife: 2.6,
          });
        }

        this.baseDustAcc += dt;
        if (this.baseDustAcc >= 0.032) {
          this.baseDustAcc = 0;
          const rearY = curY - moveDir * 52;
          const sprayAngleCenter = moveDir < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
          for (const side of [-120, 120]) {
            this.emitParticles('smoke', side, rearY, 1, {
              color: this.baseMoveIsBoost ? 0xd97706 : 0x78716c,
              speedMin: 22,
              speedMax: 65,
              sizeMin: 5,
              sizeMax: 11,
              grow: 16,
              angleMin: sprayAngleCenter - 0.55,
              angleMax: sprayAngleCenter + 0.55,
              lifeMin: 0.32,
              lifeMax: 0.62,
              alpha: 0.44,
            });
            if (Math.random() < (this.baseMoveIsBoost || this.baseMoveIsRollback ? 0.85 : 0.45)) {
              this.emitParticles('spark', side, rearY, 1, {
                color: this.baseMoveIsRollback ? 0xef4444 : this.baseMoveIsBoost ? 0xfbbf24 : 0x7dd3fc,
                speedMin: 40,
                speedMax: 115,
                sizeMin: 2.5,
                sizeMax: 4.5,
                angleMin: sprayAngleCenter - 0.6,
                angleMax: sprayAngleCenter + 0.6,
                lifeMin: 0.16,
                lifeMax: 0.34,
              });
            }
          }
          // Twin exhaust stacks billowing while engine drives the crawler
          for (const ex of [-94, 94]) {
            this.emitParticles('smoke', ex, curY + 56, 1, {
              color: this.baseMoveIsBoost ? 0xfdba74 : this.baseMoveIsRollback ? 0x64748b : 0xcbd5e1,
              speedMin: 28,
              speedMax: 72,
              sizeMin: 6,
              sizeMax: 12,
              grow: 18,
              angleMin: Math.PI * 0.32,
              angleMax: Math.PI * 0.68,
              lifeMin: 0.38,
              lifeMax: 0.72,
              alpha: this.baseMoveIsBoost ? 0.55 : 0.38,
            });
            if (this.baseMoveIsBoost) {
              this.emitParticles('ember', ex, curY + 54, 1, {
                color: 0xf97316,
                speedMin: 45,
                speedMax: 110,
                sizeMin: 3,
                sizeMax: 5.5,
                angleMin: Math.PI * 0.38,
                angleMax: Math.PI * 0.62,
                lifeMin: 0.16,
                lifeMax: 0.32,
              });
            }
          }
        }
      }
    }

    // 1. Ambient world-space smog motes, trackside industrial lamps & steam vents
    this.smogGfx.clear();
    const smogMinY = -280;
    const smogMaxY = BOARD_TOTAL_H + 340;
    for (const m of this.smogMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < smogMinY) {
        m.y = smogMaxY;
        m.x = (Math.random() - 0.5) * 2200;
      }
      if (m.x < -1180) m.x = 1180;
      if (m.x > 1180) m.x = -1180;
      this.smogGfx.fillStyle(m.color, m.alpha);
      this.smogGfx.fillCircle(m.x, m.y, m.r);
    }

    this.drawWorldLamps(timeSec);

    // Subtle periodic steam / smog puffs from trackside industrial pipe vents
    this.worldVentAcc += dt;
    if (this.worldVentAcc >= 0.42) {
      this.worldVentAcc = 0;
      const ventCells = [0, 4, 7, 12, 16, 20];
      const vc = ventCells[Math.floor(Math.random() * ventCells.length)];
      const side = Math.random() < 0.5 ? -212 : 208;
      const vy = this.getCellY(vc) + (Math.random() - 0.5) * 24;
      const ventCol = vc >= 13 ? 0xcffafe : vc >= 5 ? 0xa3e635 : 0xd6d3d1;
      this.emitParticles('smoke', side, vy, 1, {
        color: ventCol,
        speedMin: 10,
        speedMax: 24,
        sizeMin: 5,
        sizeMax: 10,
        grow: 15,
        angleMin: side < 0 ? Math.PI * 0.72 : -Math.PI * 0.28,
        angleMax: side < 0 ? Math.PI * 1.28 : Math.PI * 0.28,
        lifeMin: 0.75,
        lifeMax: 1.35,
        alpha: 0.19,
      });
    }

    // 2. Ambient Base steam vents, Chasm toxic mist, Spore Nest spores & Silo cryogenic steam
    this.steamEmitAcc += dt;
    const steamInterval = this.baseMoveMotionTimer > 0 ? 0.08 : st.power >= 4 ? 0.22 : 0.36;
    if (this.steamEmitAcc >= steamInterval && this.baseContainer) {
      this.steamEmitAcc = 0;
      const by = this.baseContainer.y;
      const smokeCol = st.power === 0 ? 0x334155 : st.power >= 4 ? 0xcffafe : 0xcbd5e1;
      for (const side of [-94, 94]) {
        this.emitParticles('smoke', side, by + 56, 1, {
          color: smokeCol,
          speedMin: 14,
          speedMax: 34,
          sizeMin: 5,
          sizeMax: 9,
          grow: 14,
          angleMin: Math.PI * 0.32,
          angleMax: Math.PI * 0.68,
          lifeMin: 0.5,
          lifeMax: 0.9,
          alpha: this.baseMoveMotionTimer > 0 ? 0.42 : 0.24,
        });
      }
    }

    // Rising toxic industrial mist & embers from uncleared chasms
    this.chasmMistAcc += dt;
    if (this.chasmMistAcc >= 0.24) {
      this.chasmMistAcc = 0;
      for (const ch of st.chasms) {
        if (ch.cleared) continue;
        const cy = this.getCellY(ch.cell);
        const rx = (Math.random() - 0.5) * 230;
        const ry = cy + (Math.random() - 0.5) * 44;
        this.emitParticles('smoke', rx, ry, 1, {
          color: Math.random() < 0.55 ? 0x65a30d : 0xd97706,
          speedMin: 8,
          speedMax: 22,
          sizeMin: 7,
          sizeMax: 15,
          grow: 14,
          angleMin: -Math.PI * 0.8,
          angleMax: -Math.PI * 0.2,
          lifeMin: 0.7,
          lifeMax: 1.25,
          alpha: 0.2,
        });
        if (Math.random() < 0.35) {
          this.emitParticles('ember', rx * 0.7, cy + 8, 1, {
            color: 0xf97316,
            speedMin: 14,
            speedMax: 38,
            sizeMin: 2,
            sizeMax: 4,
            angleMin: -Math.PI * 0.75,
            angleMax: -Math.PI * 0.25,
            lifeMin: 0.45,
            lifeMax: 0.85,
            alpha: 0.7,
          });
        }
      }
    }

    this.ambientEmitAcc += dt;
    if (this.ambientEmitAcc >= 0.28) {
      this.ambientEmitAcc = 0;
      // Rising toxic spores from Spawn Point nests
      if (this.nestLeft && this.nestRight) {
        const nestX = Math.random() < 0.5 ? this.nestLeft.x : this.nestRight.x;
        const nestY = this.nestLeft.y;
        this.emitParticles('spore', nestX, nestY, 1, {
          color: 0xc084fc,
          speedMin: 12,
          speedMax: 30,
          sizeMin: 2.5,
          sizeMax: 5,
          angleMin: -Math.PI * 0.85,
          angleMax: -Math.PI * 0.15,
          lifeMin: 0.65,
          lifeMax: 1.1,
          alpha: 0.65,
        });
      }
      // Cryogenic steam from Rocket Silo when fueled >= 1
      if (st.rocketFuel > 0) {
        const sy = this.getCellY(20);
        const side = Math.random() < 0.5 ? -52 : 52;
        this.emitParticles('smoke', side, sy + 18, 1, {
          color: st.rocketFuel >= ROCKET_FUEL_TARGET ? 0xfef3c7 : 0xd1fae5,
          speedMin: 12,
          speedMax: 28,
          sizeMin: 6,
          sizeMax: 11,
          grow: 14,
          angleMin: -Math.PI * 0.8,
          angleMax: -Math.PI * 0.2,
          lifeMin: 0.55,
          lifeMax: 0.95,
          alpha: 0.28,
        });
      }
    }

    // 3. Animate Base overlays, engineer idle breathing & turret tracking
    if (this.baseContainer) {
      this.drawBaseDynamicOverlays(timeSec);
      const bob = Math.sin(timeSec * 3.4) * 1.6;
      this.logistSprite.y = -8 + bob;
      this.defenderSprite.y = -8 - bob;

      // Subtle swivel of mounted turrets toward nearest swarm threat
      let nearestX = 0;
      let nearestY = this.baseContainer.y + 180;
      let bestDist = Infinity;
      for (const sw of st.swarms) {
        const sx = sw.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const sy = this.getCellY(sw.pos);
        const d = Math.hypot(sx, sy - this.baseContainer.y);
        if (d < bestDist) {
          bestDist = d;
          nearestX = sx;
          nearestY = sy;
        }
      }
      for (const ts of this.turretSprites) {
        if (bestDist < 500) {
          const dx = nearestX - ts.x;
          const dy = nearestY - (this.baseContainer.y + 34);
          const targetRot = Phaser.Math.Clamp(Math.atan2(dy, dx) - Math.PI * 0.5, -0.75, 0.75);
          ts.rotation = Phaser.Math.Linear(ts.rotation, targetRot, Math.min(1, dt * 6));
        } else {
          ts.rotation = Math.sin(timeSec * 1.4 + ts.x * 0.05) * 0.16;
        }
      }
    }

    // 4. Animate Spore Nests breathing & Mine pulsing LEDs
    if (this.nestLeft && this.nestRight) {
      const nestScale = 0.33 + 0.02 * Math.sin(timeSec * 3.6);
      this.nestLeft.setScale(nestScale);
      this.nestRight.setScale(nestScale);
    }

    for (const mv of this.minePool.values()) {
      const threatNear = st.swarms.some(
        (s) => s.lane === mv.lane && Math.abs(s.pos - mv.pos) <= 1
      );
      const blinkSpeed = threatNear ? 13 : 5;
      const blink = 0.5 + 0.5 * Math.sin(timeSec * blinkSpeed + mv.pos);
      mv.led.setAlpha(0.45 + 0.55 * blink);
      mv.ledGlow.setAlpha(0.18 + 0.55 * blink);
      mv.ledGlow.setScale(0.85 + 0.35 * blink);
      mv.radar.setScale(0.88 + 0.18 * blink);
      mv.radar.setStrokeStyle(1.8, threatNear ? 0xef4444 : 0xf59e0b, 0.45 + 0.5 * blink);
    }

    // 5. Board world-space D6 roll animation
    if (this.boardDieVisibleTimer > 0) {
      this.boardDieVisibleTimer -= dt;
      if (this.baseContainer) {
        this.boardDieContainer.setPosition(-158, this.baseContainer.y - 20);
      }
      if (this.boardDieRolling) {
        this.boardDieTimer += dt;
        if (this.boardDieTimer >= 0.065) {
          this.boardDieTimer = 0;
          this.boardDieFace = 1 + ((this.boardDieFace + Math.floor(Math.random() * 4)) % 6);
          this.redrawBoardDie();
        }
        this.boardDieContainer.setRotation(Math.sin(timeSec * 30) * 0.22);
      } else if (this.boardDieVisibleTimer <= 0.35) {
        this.boardDieContainer.setAlpha(Math.max(0, this.boardDieVisibleTimer / 0.35));
      }
      if (this.boardDieVisibleTimer <= 0) {
        this.boardDieContainer.setVisible(false);
      }
    }

    // 6. Smooth camera lerp
    const cam = this.cameras.main;
    if (cam) {
      const lerp = 1 - Math.exp(-7 * dt);
      cam.zoom = Phaser.Math.Linear(cam.zoom, this.targetZoom, lerp);
      cam.scrollY = Phaser.Math.Linear(cam.scrollY, this.targetScrollY, lerp);
      const box = this.getOpenCenterRect();
      cam.scrollX = -w / 2 + (w / 2 - box.cx) / Math.max(0.15, cam.zoom);
    }

    // 7. Upward conveyor chevrons along Left & Right tracks
    this.conveyorGfx.clear();
    const beltPhase = (timeSec * 24) % 55;
    this.conveyorGfx.lineStyle(2, 0x38bdf8, 0.16);
    for (const lx of [-LANE_OFFSET_X, LANE_OFFSET_X]) {
      for (let c = 0; c <= 19; c++) {
        const cy = this.getCellY(c) + 28 - beltPhase * 0.85;
        this.conveyorGfx.beginPath();
        this.conveyorGfx.moveTo(lx - 12, cy + 5);
        this.conveyorGfx.lineTo(lx, cy - 4);
        this.conveyorGfx.lineTo(lx + 12, cy + 5);
        this.conveyorGfx.strokePath();
      }
    }

    // 8. Base Zone (3 cells below Base) & Spawn Point (4th cell below Base) overlays
    this.zoneGfx.clear();
    const bzCells = getBaseZoneCells(st.basePos);
    for (const c of bzCells) {
      const cy = this.getCellY(c);
      this.zoneGfx.fillStyle(0x0ea5e9, 0.1 + 0.04 * pulse);
      this.zoneGfx.fillRoundedRect(-144, cy - 48, 288, 96, 5);
      this.zoneGfx.lineStyle(1.6, 0x38bdf8, 0.48);
      this.zoneGfx.strokeRoundedRect(-144, cy - 48, 288, 96, 5);
    }

    const spCell = getSpawnPointCell(st.basePos);
    const spY = this.getCellY(spCell);
    this.zoneGfx.fillStyle(0x9333ea, 0.11 + 0.05 * pulse);
    this.zoneGfx.fillRoundedRect(-146, spY - 48, 292, 96, 5);
    this.zoneGfx.lineStyle(2, 0xc084fc, 0.65 * pulse);
    this.zoneGfx.strokeRoundedRect(-146, spY - 48, 292, 96, 5);

    // 9. Animated Chasm overlays (bridges + flashing beacons) & Rocket Silo overlays
    this.drawChasmOverlays(timeSec);
    this.drawRocketSiloVfx(timeSec);

    // 10. Interactive pick highlights & hover previews
    this.cellHighlightGfx.clear();

    // Pick mode: Mine empty cell targets in Base Zone
    if (this.pickMode.type === 'mine_cell') {
      for (const c of getEmptyBaseZoneCoords(st)) {
        const cx = c.lane === 0 ? -LANE_OFFSET_X : LANE_OFFSET_X;
        const cy = this.getCellY(c.pos);
        this.cellHighlightGfx.fillStyle(0x22c55e, 0.24 * pulse);
        this.cellHighlightGfx.fillRoundedRect(cx - 46, cy - 42, 92, 84, 6);
        this.cellHighlightGfx.lineStyle(2.8, 0x4ade80, 0.95);
        this.cellHighlightGfx.strokeRoundedRect(cx - 46, cy - 42, 92, 84, 6);
      }
    }

    // Pulse Плевака acid aura
    for (const sv of this.swarmPool.values()) {
      if (sv.acidGlow) {
        sv.acidGlow.setAlpha(0.18 + 0.14 * pulse);
        sv.acidGlow.setScale(0.95 + 0.1 * pulse);
      }
    }

    // Pick mode: Defender Shot bug targets
    if (this.pickMode.type === 'shoot_bug') {
      for (const sw of getShootableBugs(st)) {
        const sv = this.swarmPool.get(sw.id);
        if (!sv) continue;
        this.cellHighlightGfx.lineStyle(3, 0x38bdf8, 0.95 * pulse);
        this.cellHighlightGfx.strokeCircle(sv.container.x, sv.container.y, 26 + Math.sin(timeSec * 8) * 3);
      }
    }

    // Hover previews
    if (st.screen === 'playing' && this.previewAction !== 'none') {
      if (this.previewAction === 'move1' && st.basePos < 20) {
        const ok = canLogistMove1(st).allowed;
        const ty = this.getCellY(st.basePos + 1);
        const col = ok ? 0x2dd4bf : 0xef4444;
        this.cellHighlightGfx.fillStyle(col, 0.2 * pulse);
        this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
        this.cellHighlightGfx.lineStyle(3, col, 0.95);
        this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
      } else if (this.previewAction === 'move2' && st.basePos < 19) {
        const ok = canLogistMove2(st).allowed;
        const ty = this.getCellY(st.basePos + 2);
        const col = ok ? 0xf97316 : 0xef4444;
        this.cellHighlightGfx.fillStyle(col, 0.22 * pulse);
        this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
        this.cellHighlightGfx.lineStyle(3, col, 0.95);
        this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
      } else if (this.previewAction === 'chasm') {
        const ch = getChasmAhead(st);
        if (ch) {
          const ty = this.getCellY(ch.cell);
          this.cellHighlightGfx.fillStyle(0xfbbf24, 0.22 * pulse);
          this.cellHighlightGfx.fillRoundedRect(-156, ty - 46, 312, 92, 6);
          this.cellHighlightGfx.lineStyle(3.5, 0xfbbf24, 0.95);
          this.cellHighlightGfx.strokeRoundedRect(-156, ty - 46, 312, 92, 6);
        }
      } else if (this.previewAction === 'back' && st.basePos > 0 && st.basePos < 20) {
        const ty = this.getCellY(st.basePos - 1);
        this.cellHighlightGfx.fillStyle(0xfbbf24, 0.2 * pulse);
        this.cellHighlightGfx.fillRoundedRect(-138, ty - 44, 276, 88, 6);
        this.cellHighlightGfx.lineStyle(3, 0xfbbf24, 0.95);
        this.cellHighlightGfx.strokeRoundedRect(-138, ty - 44, 276, 88, 6);
      } else if (this.previewAction === 'spawn_l' || this.previewAction === 'spawn_r') {
        const sx = this.previewAction === 'spawn_l' ? -LANE_OFFSET_X : LANE_OFFSET_X;
        this.cellHighlightGfx.fillStyle(0xc084fc, 0.28 * pulse);
        this.cellHighlightGfx.fillRoundedRect(sx - 46, spY - 42, 92, 84, 6);
        this.cellHighlightGfx.lineStyle(3, 0xe879f9, 0.95);
        this.cellHighlightGfx.strokeRoundedRect(sx - 46, spY - 42, 92, 84, 6);
      }
    }

    // 11. Rocket launch animation on Engineers victory
    if (this.launchActive) {
      this.launchProgress += dt;
      if (!this.launchRocketGfx) {
        this.launchRocketGfx = this.add.graphics().setDepth(20);
      }
      const g = this.launchRocketGfx;
      g.clear();
      const siloY = this.getCellY(20);
      const liftY = siloY - Math.pow(this.launchProgress, 1.45) * 190;

      // Billowing launch pad smoke & embers
      if (this.launchProgress < 2.2) {
        this.emitParticles('smoke', 0, Math.min(siloY + 12, liftY + 42), 2, {
          color: 0xe2e8f0,
          speedMin: 35,
          speedMax: 110,
          sizeMin: 12,
          sizeMax: 24,
          grow: 28,
          alpha: 0.55,
        });
        this.emitParticles('ember', 0, liftY + 38, 2, {
          color: 0xf97316,
          speedMin: 40,
          speedMax: 120,
          angleMin: Math.PI * 0.3,
          angleMax: Math.PI * 0.7,
          sizeMin: 4,
          sizeMax: 9,
        });
      }

      // Thruster flame cone
      g.fillStyle(0xf97316, 0.88);
      g.fillTriangle(-22, liftY + 32, 22, liftY + 32, 0, liftY + 115 + Math.random() * 32);
      g.fillStyle(0xfef08a, 0.96);
      g.fillTriangle(-11, liftY + 32, 11, liftY + 32, 0, liftY + 76 + Math.random() * 18);

      // Side boosters & hull
      g.fillStyle(0x94a3b8, 1);
      g.fillRoundedRect(-24, liftY - 8, 10, 40, 3);
      g.fillRoundedRect(14, liftY - 8, 10, 40, 3);
      g.fillStyle(0xe2e8f0, 1);
      g.fillRoundedRect(-15, liftY - 42, 30, 74, 6);
      // Hazard band
      g.fillStyle(0xf59e0b, 1);
      g.fillRect(-15, liftY + 8, 30, 7);
      // Nosecone
      g.fillStyle(0xef4444, 1);
      g.fillTriangle(-15, liftY - 42, 15, liftY - 42, 0, liftY - 76);
      // Cockpit window
      g.fillStyle(0x38bdf8, 1);
      g.fillCircle(0, liftY - 16, 6.5);
      g.lineStyle(2, 0x0f172a, 0.9);
      g.strokeCircle(0, liftY - 16, 6.5);
    }

    // 12. Update & render all dynamic VFX particles, arcs & decals
    this.updateParticlesAndVfx(dt);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.1, delta / 1000);
    this.engine.stepTime(dt);
    this.simUpdate(dt);
  }
}
