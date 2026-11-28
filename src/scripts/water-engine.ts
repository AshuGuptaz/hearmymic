/**
 * Water eject engine: plays a low tone through the speaker for a fixed time.
 * No DOM access in here apart from the silent-switch helper. Every sound is
 * generated on the device, nothing is downloaded, and a run always ends on
 * its own so a forgotten tab can't keep a speaker working at full volume.
 *
 * The specs are stated openly on the page, so keep these numbers in sync
 * with the copy in src/data/pages/water.ts.
 */

export type WaterMode = 'tone' | 'pulse' | 'sweep';

/** The tone most water eject tools use. */
export const TONE_HZ = 165;
/** Length of one run. */
export const RUN_SECONDS = 60;
/** Pulse: the tone switches on and off this many times a second. */
export const PULSE_PER_SECOND = 2;
/** Sweep: glides between these two pitches and back. */
export const SWEEP_FROM_HZ = 120;
export const SWEEP_TO_HZ = 250;
export const SWEEP_CYCLE_SECONDS = 4;
/** Safety guidance on the page: no more than this many runs in a row. */
export const MAX_RUNS = 3;

/** Slider 0..100 -> gain. Squared, so the lower half of the slider is gentle. */
export const gainFor = (volume: number): number => {
  const v = Math.min(1, Math.max(0, volume / 100));
  return v * v * 0.9;
};

export function checkSupport(): boolean {
  return typeof window !== 'undefined' && Boolean(window.AudioContext ?? (window as any).webkitAudioContext);
}

export const isIOS = (): boolean =>
  typeof navigator !== 'undefined' &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
    // iPadOS reports itself as a Mac with touch.
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));

/**
 * A short silent WAV, built in memory. Playing it through an <audio> element
 * while the tone plays moves Web Audio onto the media channel on older iOS
 * versions, where the ring switch would otherwise mute it.
 */
function silentWavUrl(): string {
  const rate = 8000;
  const samples = rate / 2;
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
  };
  write(0, 'RIFF');
  view.setUint32(4, 36 + samples * 2, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, rate, true);
  view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples * 2, true);
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

export interface RunOptions {
  mode: WaterMode;
  /** 0..100 */
  volume: number;
  /** Called with 0..1 as the run progresses, and the current pitch in Hz. */
  onTick: (progress: number, hz: number, level: number) => void;
  /** Called once when the run ends by itself. */
  onEnd: () => void;
  /** Checked after the browser has unlocked audio. Return true to skip playing. */
  cancelled?: () => boolean;
}

export class WaterEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private stopCurrent: ((immediate?: boolean) => void) | null = null;
  private silent: HTMLAudioElement | null = null;
  private wakeLock: { release: () => Promise<void> } | null = null;

  /** Must be called from a click or tap so the browser allows sound. */
  private async context(): Promise<AudioContext> {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as any).webkitAudioContext;
      // iOS 16.4+: ask for media playback, so the ring switch doesn't mute the tone.
      try {
        const session = (navigator as any).audioSession;
        if (session) session.type = 'playback';
      } catch {
        /* not supported */
      }
      this.ctx = new Ctor() as AudioContext;
      this.master = this.ctx.createGain();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 512;
      this.master.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    return this.ctx;
  }

  /** Older iOS: a silent <audio> track keeps Web Audio on the media channel. */
  private startSilentTrack(): void {
    if (!isIOS()) return;
    try {
      if (!this.silent) {
        this.silent = new Audio(silentWavUrl());
        this.silent.loop = true;
        this.silent.setAttribute('playsinline', '');
      }
      void this.silent.play().catch(() => {});
    } catch {
      /* best effort */
    }
  }

  /** Keep the screen on during a run, where the browser allows it. */
  private async holdScreen(): Promise<void> {
    try {
      const wl = (navigator as any).wakeLock;
      if (wl && !this.wakeLock) this.wakeLock = await wl.request('screen');
    } catch {
      /* not allowed or not supported */
    }
  }

  private releaseScreen(): void {
    this.wakeLock?.release().catch(() => {});
    this.wakeLock = null;
  }

  get playing(): boolean {
    return this.stopCurrent !== null;
  }

  setVolume(volume: number): void {
    if (!this.ctx || !this.master) return;
    this.master.gain.setTargetAtTime(gainFor(volume), this.ctx.currentTime, 0.05);
  }

  stop(): void {
    this.stopCurrent?.();
  }

  async run(opts: RunOptions): Promise<void> {
    this.stopCurrent?.(true);
    this.startSilentTrack();
    const ctx = await this.context();
    if (opts.cancelled?.()) return;
    this.stopCurrent?.(true);
    void this.holdScreen();

    const master = this.master!;
    const analyser = this.analyser!;
    const now = ctx.currentTime;
    const end = now + RUN_SECONDS;

    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(gainFor(opts.volume), now);

    // Fade in and out, so the speaker cone never jumps.
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(1, now + 0.3);
    envelope.gain.setValueAtTime(1, end - 0.3);
    envelope.gain.linearRampToValueAtTime(0, end);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(opts.mode === 'sweep' ? SWEEP_FROM_HZ : TONE_HZ, now);

    if (opts.mode === 'sweep') {
      const half = SWEEP_CYCLE_SECONDS / 2;
      for (let t = now; t < end; t += SWEEP_CYCLE_SECONDS) {
        osc.frequency.linearRampToValueAtTime(SWEEP_TO_HZ, Math.min(end, t + half));
        osc.frequency.linearRampToValueAtTime(SWEEP_FROM_HZ, Math.min(end, t + SWEEP_CYCLE_SECONDS));
      }
    }

    // Pulse: a gate that opens and closes with short ramps (no clicks).
    const gate = ctx.createGain();
    gate.gain.setValueAtTime(1, now);
    if (opts.mode === 'pulse') {
      const period = 1 / PULSE_PER_SECOND;
      const ramp = 0.02;
      gate.gain.setValueAtTime(0, now);
      for (let t = now; t < end; t += period) {
        gate.gain.setValueAtTime(0, t);
        gate.gain.linearRampToValueAtTime(1, t + ramp);
        gate.gain.setValueAtTime(1, t + period / 2 - ramp);
        gate.gain.linearRampToValueAtTime(0, t + period / 2);
      }
    }

    osc.connect(gate);
    gate.connect(envelope);
    envelope.connect(master);

    const data = new Uint8Array(analyser.fftSize);
    let raf = 0;
    const tick = () => {
      analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i] - 128));
      const progress = Math.min(1, (ctx.currentTime - now) / RUN_SECONDS);
      opts.onTick(progress, Math.round(osc.frequency.value), Math.min(1, peak / 100));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    let done = false;
    const finish = (natural: boolean) => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      try {
        osc.stop();
      } catch {
        /* already stopped */
      }
      osc.disconnect();
      gate.disconnect();
      envelope.disconnect();
      this.silent?.pause();
      this.releaseScreen();
      if (this.stopCurrent === stopper) this.stopCurrent = null;
      if (natural) opts.onEnd();
    };

    const stopper = (immediate = false) => {
      if (done) return;
      if (immediate) {
        finish(false);
        return;
      }
      const t = ctx.currentTime;
      envelope.gain.cancelScheduledValues(t);
      envelope.gain.setValueAtTime(envelope.gain.value, t);
      envelope.gain.linearRampToValueAtTime(0, t + 0.15);
      window.setTimeout(() => finish(false), 180);
    };
    this.stopCurrent = stopper;

    osc.onended = () => finish(true);
    osc.start(now);
    osc.stop(end + 0.05);
  }

  async close(): Promise<void> {
    this.stopCurrent?.(true);
    this.releaseScreen();
    if (this.ctx && this.ctx.state !== 'closed') await this.ctx.close();
    this.ctx = null;
    this.master = null;
    this.analyser = null;
  }
}
