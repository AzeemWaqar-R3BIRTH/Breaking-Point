// Procedural Web Audio engine for Rex Media 3D experiences
// Zero external audio fetches; iOS/iPadOS/Android playback session & 1-sample WAV unlock

const SILENT_PCM_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const STATION_CHORDS_HZ: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7
  [293.66, 349.23, 440.0, 523.25], // Dm7
  [329.63, 392.0, 493.88, 587.33], // Em7
  [349.23, 440.0, 523.25, 659.25], // Fmaj7
  [392.0, 493.88, 587.33, 698.46], // G7sus4
  [440.0, 523.25, 659.25, 783.99], // Am7
  [246.94, 293.66, 369.99, 440.0], // Bm7
  [261.63, 329.63, 392.0, 587.33], // Cmaj9
];

const PAD_PROGRESSION_HZ: number[][] = [
  [130.81, 196.0, 246.94, 329.63],
  [146.83, 220.0, 261.63, 349.23],
  [164.81, 246.94, 293.66, 392.0],
  [174.61, 261.63, 329.63, 440.0],
];

class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmthFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private padTimer: number | null = null;
  private padStep = 0;
  private active = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession && 'type' in nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore unsupported audioSession
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.25;

      const warmth = ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 2600;
      warmth.Q.value = 0.7;

      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const delayFeedback = ctx.createGain();
      delayFeedback.gain.value = 0.24;
      const delayFilter = ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 1400;

      const master = ctx.createGain();
      master.gain.value = 0.34;

      warmth.connect(compressor);
      warmth.connect(delay);
      delay.connect(delayFilter);
      delayFilter.connect(delayFeedback);
      delayFeedback.connect(delay);
      delayFilter.connect(compressor);

      compressor.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.warmthFilter = warmth;
      this.delayNode = delay;
      this.masterGain = master;
    }

    return this.ctx;
  }

  /**
   * Synchronously unlocks Web Audio inside the user's first tap/click gesture
   * using a 1-sample silent PCM WAV data URI alongside AudioContext.resume().
   */
  public unlockFromGesture(): void {
    try {
      const audio = new Audio(SILENT_PCM_WAV_DATA_URI);
      audio.volume = 0.01;
      void audio.play().catch(() => {});
    } catch {
      // Ignore silent WAV fallback failures
    }
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }
  }

  public setEnabled(enabled: boolean): void {
    this.active = enabled;
    if (enabled) {
      this.unlockFromGesture();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.34, this.ctx.currentTime, 0.08);
      }
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.06);
      }
    }
  }

  private startAmbientPad(): void {
    if (this.padTimer !== null || typeof window === 'undefined') return;
    this.playPadChord();
    this.padTimer = window.setInterval(() => {
      if (this.active) {
        this.playPadChord();
      }
    }, 3600);
  }

  private stopAmbientPad(): void {
    if (this.padTimer !== null && typeof window !== 'undefined') {
      window.clearInterval(this.padTimer);
      this.padTimer = null;
    }
  }

  private playPadChord(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.warmthFilter || !this.active) return;
    const chord = PAD_PROGRESSION_HZ[this.padStep % PAD_PROGRESSION_HZ.length];
    this.padStep += 1;

    const now = ctx.currentTime;
    chord.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.028, now + 0.9);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

      osc.connect(gain);
      gain.connect(this.warmthFilter!);
      osc.start(now);
      osc.stop(now + 3.55);
    });
  }

  public playDiveCue(): void {
    if (!this.active) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.warmthFilter) return;

    const now = ctx.currentTime;
    const impactAt = now + 0.56;

    // 1. Sledgehammer whoosh before impact
    const whooshOsc = ctx.createOscillator();
    const whooshGain = ctx.createGain();
    whooshOsc.type = 'sine';
    whooshOsc.frequency.setValueAtTime(160, now + 0.25);
    whooshOsc.frequency.exponentialRampToValueAtTime(65, impactAt);
    whooshGain.gain.setValueAtTime(0.0001, now + 0.25);
    whooshGain.gain.linearRampToValueAtTime(0.08, impactAt - 0.04);
    whooshGain.gain.exponentialRampToValueAtTime(0.0001, impactAt + 0.08);
    whooshOsc.connect(whooshGain);
    whooshGain.connect(this.warmthFilter);
    whooshOsc.start(now + 0.25);
    whooshOsc.stop(impactAt + 0.1);

    // 2. Heavy crate impact thud + crisp crystalline shatter shimmer
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'triangle';
    thudOsc.frequency.setValueAtTime(145, impactAt);
    thudOsc.frequency.exponentialRampToValueAtTime(42, impactAt + 0.26);
    thudGain.gain.setValueAtTime(0.24, impactAt);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, impactAt + 0.28);
    thudOsc.connect(thudGain);
    thudGain.connect(this.warmthFilter);
    thudOsc.start(impactAt);
    thudOsc.stop(impactAt + 0.3);

    // Short filtered noise burst for ceramic/glass shatter texture
    const noiseLen = Math.floor(ctx.sampleRate * 0.28);
    const noiseBuffer = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const channelData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      channelData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    const bandFilter = ctx.createBiquadFilter();
    bandFilter.type = 'bandpass';
    bandFilter.frequency.setValueAtTime(2400, impactAt);
    bandFilter.Q.setValueAtTime(1.4, impactAt);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.18, impactAt);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, impactAt + 0.28);
    noiseSrc.connect(bandFilter);
    bandFilter.connect(noiseGain);
    noiseGain.connect(this.warmthFilter);
    noiseSrc.start(impactAt);

    // 3. Ascending warm Rhodes chime after breaking into the box
    const cueNotes = [261.63, 329.63, 392.0, 523.25, 659.25];
    cueNotes.forEach((freq, i) => {
      const start = impactAt + 0.14 + i * 0.18;
      const osc = ctx.createOscillator();
      const bell = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      bell.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      bell.frequency.setValueAtTime(freq * 2, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.35);

      osc.connect(gain);
      bell.connect(gain);
      gain.connect(this.warmthFilter!);
      osc.start(start);
      bell.start(start);
      osc.stop(start + 1.4);
      bell.stop(start + 1.4);
    });
  }

  public playStationChime(stationIndex: number): void {
    if (!this.active) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.warmthFilter) return;

    const chord = STATION_CHORDS_HZ[Math.abs(stationIndex) % STATION_CHORDS_HZ.length];
    const now = ctx.currentTime;
    chord.forEach((freq, idx) => {
      const start = now + idx * 0.045;
      const osc = ctx.createOscillator();
      const tine = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      tine.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      tine.frequency.setValueAtTime(freq * 2.0, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.085, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.05);

      osc.connect(gain);
      tine.connect(gain);
      gain.connect(this.warmthFilter!);
      osc.start(start);
      tine.start(start);
      osc.stop(start + 1.1);
      tine.stop(start + 1.1);
    });
  }

  public dispose(): void {
    this.stopAmbientPad();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.warmthFilter = null;
    this.delayNode = null;
  }
}

export const audioEngine = new ProceduralAudioEngine();
