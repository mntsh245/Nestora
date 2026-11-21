// Procedural Web Audio API sound synthesizer for NESTORA
// Pure synthesized audio - zero external audio assets

export type SoundEffectType = 'pop' | 'tick' | 'success' | 'error';

class SoundSynthesizer {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private volume: number = 0.15; // gentle default volume
  private lastSoundTime: number = 0;
  private minIntervalMs: number = 40; // throttle interval

  constructor() {
    if (typeof window !== 'undefined') {
      const storedMute = localStorage.getItem('nestora_sound_muted');
      if (storedMute !== null) {
        this.isMuted = storedMute === 'true';
      } else {
        // Check prefers-reduced-motion
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionQuery.matches) {
          this.isMuted = true;
        }
      }
    }
  }

  // Ensure AudioContext is initialized and resumed on user gesture
  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (typeof window !== 'undefined') {
      localStorage.setItem('nestora_sound_muted', String(muted));
    }
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
  }

  public play(type: SoundEffectType, options?: { pitchMultiplier?: number; volumeMultiplier?: number }) {
    if (this.isMuted) return;

    const now = performance.now();
    if (now - this.lastSoundTime < this.minIntervalMs && type === 'pop') {
      return; // prevent click noise stacking
    }
    this.lastSoundTime = now;

    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Add slight organic pitch jitter (+/- 4%) so rapid clicks feel natural
      const jitter = 1 + (Math.random() * 0.08 - 0.04);
      const pitch = (options?.pitchMultiplier || 1) * jitter;
      const vol = this.volume * (options?.volumeMultiplier || 1);

      switch (type) {
        case 'pop':
          this.playPop(ctx, pitch, vol);
          break;
        case 'tick':
          this.playTick(ctx, pitch, vol * 0.7);
          break;
        case 'success':
          this.playSuccess(ctx, pitch, vol * 1.1);
          break;
        case 'error':
          this.playError(ctx, pitch, vol * 1.2);
          break;
      }
    } catch {
      // Gracefully suppress any browser audio playback errors
    }
  }

  /**
   * "pop": Soft water-drop style tone.
   * Sine wave sweeping up briefly then exponentially decaying through a lowpass filter.
   */
  private playPop(ctx: AudioContext, pitchMultiplier: number, volume: number) {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    const baseFreq = 440 * pitchMultiplier;
    osc.frequency.setValueAtTime(baseFreq * 0.8, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.6, t + 0.02);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.5, t + 0.08);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, t);
    filter.Q.setValueAtTime(2, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.085);
  }

  /**
   * "tick": Very short, soft micro-click for subtle hover / tab changes.
   */
  private playTick(ctx: AudioContext, pitchMultiplier: number, volume: number) {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1600 * pitchMultiplier, t);
    osc.frequency.exponentialRampToValueAtTime(800 * pitchMultiplier, t + 0.015);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, t);
    filter.Q.setValueAtTime(4, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume * 0.6, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.02);
  }

  /**
   * "success": Gentle two-note chime (C5 to G5 arpeggio with soft bell resonance).
   */
  private playSuccess(ctx: AudioContext, pitchMultiplier: number, volume: number) {
    const t = ctx.currentTime;

    const playChimeTone = (freq: number, startDelay: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * pitchMultiplier, t + startDelay);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(3200, t + startDelay);

      gain.gain.setValueAtTime(0.0001, t + startDelay);
      gain.gain.linearRampToValueAtTime(volume * 0.8, t + startDelay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + startDelay + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t + startDelay);
      osc.stop(t + startDelay + duration + 0.01);
    };

    // Note 1: C5 (~523 Hz)
    playChimeTone(523.25, 0, 0.16);
    // Note 2: G5 (~783.99 Hz)
    playChimeTone(783.99, 0.08, 0.28);
  }

  /**
   * "error": Soft low thud (85Hz sweeping down to 42Hz).
   */
  private playError(ctx: AudioContext, pitchMultiplier: number, volume: number) {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(85 * pitchMultiplier, t);
    osc.frequency.exponentialRampToValueAtTime(42 * pitchMultiplier, t + 0.12);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, t);

    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume * 1.2, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.14);
  }
}

// Global singleton instance
export const soundEngine = new SoundSynthesizer();

