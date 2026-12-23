import Phaser from 'phaser';
import { GameEngine } from './engine';
import { AudioManager } from './audio';
import { BoardScene } from './boardScene';
import { HudController } from './ui';
import { loadPrefs, savePrefs } from './platform';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as any)?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function bootstrap(): Promise<void> {
  const prefs = await loadPrefs();
  const engine = new GameEngine();
  const audio = new AudioManager();
  const boardScene = new BoardScene();

  const hudHost = document.getElementById('hud-overlay');
  if (!hudHost) throw new Error('Missing #hud-overlay');

  let hud: HudController | null = null;
  let paused = false;

  boardScene.initDeps(engine, audio, () => {
    audio.bind(boardScene.sound, prefs.muted);
    hud?.render();
  });

  const phaserConfig: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'phaser-host',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0d1013',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [boardScene],
  };

  const phaserGame = new Phaser.Game(phaserConfig);

  hud = new HudController(hudHost, engine, audio, boardScene, (muted) => {
    prefs.muted = muted;
    void savePrefs(prefs);
  });

  engine.on('stateChanged', () => {
    const st = engine.state;
    if (st.screen === 'gameover' && st.result) {
      if (st.result.winner === 'engineers') prefs.launches += 1;
      else prefs.explosions += 1;
      void savePrefs(prefs);
    }
    syncWindowGameHandle();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyM') {
      const m = audio.toggleMute();
      prefs.muted = m;
      void savePrefs(prefs);
      hud?.render();
      return;
    }
    if (e.code === 'KeyH' || e.key === '?') {
      hud?.toggleRules();
      return;
    }
    if (e.code === 'KeyP') {
      hud?.toggleRoleCards();
      return;
    }
    if (e.code === 'KeyO') {
      boardScene.toggleOverview();
      hud?.render();
      return;
    }
    if (e.code === 'Space' || e.code === 'Enter') {
      const st = engine.state;
      if (st.screen === 'title') {
        audio.unlockAndStartBgm();
        engine.startNewGame();
        return;
      }
      if (st.screen === 'playing') {
        if (st.activeRole === 'logist' && st.subPhase === 'logist_dice') {
          e.preventDefault();
          hud?.triggerDiceRoll();
        } else if (st.activeRole === 'overseer' && st.subPhase === 'overseer_attack') {
          e.preventDefault();
          engine.speedUpPending();
        }
      }
      return;
    }
    if (
      engine.state.screen === 'playing' &&
      engine.state.activeRole === 'logist' &&
      engine.state.subPhase === 'logist_action'
    ) {
      if (e.key === '1') engine.doLogistMove1();
      else if (e.key === '2') engine.doLogistMove2();
      else if (e.key === '3') engine.doLogistUpgradePower();
      else if (e.key === '4') engine.doLogistDismantleStay();
      else if (e.key === '5') engine.doLogistDismantleBack();
    }
  });

  window.addEventListener(
    'pointerdown',
    () => {
      audio.unlockAndStartBgm();
    },
    { once: true }
  );

  if (document.fonts && document.fonts.ready) {
    void document.fonts.ready.then(() => {
      hud?.render();
    });
  }

  function syncWindowGameHandle(): void {
    const st = engine.state;
    window.game = {
      state: {
        screen: st.screen,
        score: st.basePos + st.rocketFuel * 5,
        lives: st.power + st.turrets,
        player: {
          role: st.activeRole,
          pos: st.basePos,
          power: st.power,
          parts: st.parts,
          turrets: st.turrets,
        },
        round: st.round,
        activeRole: st.activeRole,
        subPhase: st.subPhase,
        basePos: st.basePos,
        power: st.power,
        parts: st.parts,
        turrets: st.turrets,
        rocketFuel: st.rocketFuel,
        biomass: st.biomass,
        chasms: st.chasms.map((c) => ({ ...c })),
        mines: st.mines.map((m) => ({ ...m })),
        swarms: st.swarms.map((s) => ({ ...s })),
        result: st.result ? { ...st.result } : null,
      },
      sim(seconds: number): void {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          engine.stepTime(dt);
          if (boardScene.scene.isActive()) {
            boardScene.simUpdate(dt);
          }
        }
      },
      pause(): void {
        paused = true;
        phaserGame.loop.sleep();
      },
      resume(): void {
        if (!paused) return;
        paused = false;
        phaserGame.loop.wake();
      },
      rollDice(forcedRoll?: number): void {
        hud?.triggerDiceRoll(forcedRoll);
      },
      startGame(): void {
        engine.startNewGame();
      },
    };
  }

  syncWindowGameHandle();
}

void bootstrap();
