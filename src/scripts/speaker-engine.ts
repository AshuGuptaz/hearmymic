/**
 * Speaker engine: generates test sounds with the Web Audio API.
 * No DOM access in here. Every sound is made on the device, nothing is
 * downloaded, and it always ends: a sound stops on its own after a few
 * seconds so a forgotten tab can't blast a speaker.
 */

export type Channel = 'left' | 'right' | 'both';
export type Wave = 'tone' | 'noise';
export type Mode = Channel | 'pan-sweep' | 'freq-sweep';

export const TONE_SECONDS = 6;
export const PAN_SWEEP_SECONDS = 8;
export const FREQ_SWEEP_SECONDS = 12;
export const FREQ_SWEEP_FROM = 50;
export const FREQ_SWEEP_TO = 16000;

/** Slider 0..100 -> gain. Squared so the lower half of the slider is gentle. */
export const gainFor = (volume: number): number => {
  const v = Math.min(1, Math.max(0, volume / 100));
  return v * v * 0.8;
};

export interface PlayOptions {
  mode: Mode;
  wave: Wave;
  /** Hz, used by single-channel tones. */
  frequency: number;
  /** 0..100 */
  volume: number;
  /** Called once when the sound ends by itself. */
  onEnd: () => void;
  /** Checked after the browser has unlocked audio. Return true to skip playing. */
  cancelled?: () => boolean;
}

interface Voice {
  stop: (immediate?: boolean) => void;
}

export function checkSupport(): boolean {
  return typeof window !== 'undefined' && Boolean(window.AudioContext ?? (window as any).webkitAudioContext);
}

export class SpeakerEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voice: Voice | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  /** Must be called from a click or tap so the browser allows sound. */
  private async context(): Promise<AudioContext> {
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as any).webkitAudioContext;
      // On iPhone and iPad, ask for media playback so the test can be heard
      // even when the ring switch is on silent (Safari 16.4 and later).
      try {
        const session = (navigator as any).audioSession;
        if (session) session.type = 'playback';
      } catch {
        /* not supported: the silent switch still applies */
      }
      this.ctx = new Ctor() as AudioContext;
      this.master = this.ctx.createGain();
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    return this.ctx;
  }

  get playing(): boolean {
    return this.voice !== null;
  }

  /** Change the volume while a sound plays. */
  setVolume(volume: number): void {
    if (!this.ctx || !this.master) return;
    this.master.gain.setTargetAtTime(gainFor(volume), this.ctx.currentTime, 0.03);
  }

  /** Change the tone frequency while a single-channel tone plays. */
  setFrequency(frequency: number): void {
    this.liveFrequency?.(frequency);
  }
  private liveFrequency: ((f: number) => void) | null = null;

  stop(): void {
    this.voice?.stop();
  }

  /** Pink noise sounds like steady "shhh". Easier to place in a room than a pure tone. */
  private noise(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Paul Kellet's economy pink noise filter.
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  async play(opts: PlayOptions): Promise<void> {
    this.voice?.stop(true);
    const ctx = await this.context();
    // Unlocking audio can take a moment. If Stop or another button was pressed
    // meanwhile, don't start, and never let two sounds overlap.
    if (opts.cancelled?.()) return;
    this.voice?.stop(true);
    const master = this.master!;
    const now = ctx.currentTime;

    const sweep = opts.mode === 'freq-sweep';
    const panSweep = opts.mode === 'pan-sweep';
    const seconds = sweep ? FREQ_SWEEP_SECONDS : panSweep ? PAN_SWEEP_SECONDS : TONE_SECONDS;
    // Sweeps are always a tone. Left, right and both can be a tone or noise.
    const useNoise = opts.wave === 'noise' && !sweep;

    // master -> destination is permanent; the voice has its own fade envelope.
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(gainFor(opts.volume), now);

    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(1, now + 0.04);
    envelope.gain.setValueAtTime(1, now + seconds - 0.08);
    envelope.gain.linearRampToValueAtTime(0, now + seconds);

    const panner = ctx.createStereoPanner();
    const pan = opts.mode === 'left' ? -1 : opts.mode === 'right' ? 1 : 0;
    panner.pan.setValueAtTime(panSweep ? -1 : pan, now);
    if (panSweep) {
      // Left to right, then back, so you can follow the sound across the room.
      panner.pan.linearRampToValueAtTime(1, now + seconds / 2);
      panner.pan.linearRampToValueAtTime(-1, now + seconds);
    }

    let source: AudioScheduledSourceNode;
    this.liveFrequency = null;
    if (useNoise) {
      const src = ctx.createBufferSource();
      src.buffer = this.noise(ctx);
      src.loop = true;
      source = src;
    } else {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      if (sweep) {
        osc.frequency.setValueAtTime(FREQ_SWEEP_FROM, now);
        osc.frequency.exponentialRampToValueAtTime(FREQ_SWEEP_TO, now + seconds);
      } else {
        osc.frequency.setValueAtTime(opts.frequency, now);
        this.liveFrequency = (f) => osc.frequency.setTargetAtTime(f, ctx.currentTime, 0.02);
      }
      source = osc;
    }

    source.connect(panner);
    panner.connect(envelope);
    envelope.connect(master);

    let done = false;
    const finish = (natural: boolean) => {
      if (done) return;
      done = true;
      try {
        source.stop();
      } catch {
        /* already stopped */
      }
      source.disconnect();
      panner.disconnect();
      envelope.disconnect();
      this.liveFrequency = null;
      if (this.voice === voice) this.voice = null;
      if (natural) opts.onEnd();
    };

    const voice: Voice = {
      stop: (immediate = false) => {
        if (done) return;
        if (immediate) {
          finish(false);
          return;
        }
        // Short fade so stopping never clicks.
        const t = ctx.currentTime;
        envelope.gain.cancelScheduledValues(t);
        envelope.gain.setValueAtTime(envelope.gain.value, t);
        envelope.gain.linearRampToValueAtTime(0, t + 0.06);
        window.setTimeout(() => finish(false), 80);
      },
    };
    this.voice = voice;

    source.onended = () => finish(true);
    source.start(now);
    source.stop(now + seconds + 0.05);
  }

  /** Release the audio device when the page is left. */
  async close(): Promise<void> {
    this.voice?.stop(true);
    if (this.ctx && this.ctx.state !== 'closed') await this.ctx.close();
    this.ctx = null;
    this.master = null;
  }
}
