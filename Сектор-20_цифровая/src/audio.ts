import Phaser from 'phaser';

export type SfxKey =
  | 'sfx_click'
  | 'sfx_dice'
  | 'sfx_move'
  | 'sfx_turret'
  | 'sfx_power'
  | 'sfx_part'
  | 'sfx_alarm'
  | 'sfx_swarm'
  | 'sfx_launch'
  | 'sfx_explosion';

export class AudioManager {
  private sound?: Phaser.Sound.BaseSoundManager;
  private bgm?: Phaser.Sound.BaseSound;
  public muted = false;
  private unlocked = false;

  public bind(soundManager: Phaser.Sound.BaseSoundManager, muted: boolean): void {
    this.sound = soundManager;
    this.muted = muted;
    this.sound.mute = muted;
  }

  public unlockAndStartBgm(): void {
    if (!this.sound) return;
    this.unlocked = true;
    try {
      const ctx = (this.sound as unknown as { context?: AudioContext }).context;
      if (ctx && ctx.state === 'suspended') {
        void ctx.resume();
      }
    } catch {
      // Ignore WebAudio context resume errors
    }
    if (!this.bgm && this.sound.game.cache.audio.exists('bgm_quarry')) {
      this.bgm = this.sound.add('bgm_quarry', { loop: true, volume: 0.28 });
      this.bgm.play();
    } else if (this.bgm && !this.bgm.isPlaying) {
      this.bgm.play();
    }
  }

  public play(key: SfxKey, volume = 0.6): void {
    if (!this.sound || this.muted || !this.unlocked) return;
    if (!this.sound.game.cache.audio.exists(key)) return;
    this.sound.play(key, { volume });
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.sound) {
      this.sound.mute = this.muted;
    }
    return this.muted;
  }
}
