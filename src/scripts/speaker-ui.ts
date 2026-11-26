/**
 * Speaker test UI: wires the markup in SpeakerTool.astro to the speaker engine.
 * Buttons toggle a sound; the two speaker icons light up for the channel in use.
 */
import {
  SpeakerEngine,
  checkSupport,
  FREQ_SWEEP_FROM,
  FREQ_SWEEP_TO,
  FREQ_SWEEP_SECONDS,
  PAN_SWEEP_SECONDS,
  TONE_SECONDS,
  type Mode,
  type Wave,
} from './speaker-engine';

const STORE_KEY = 'hearmymic:speaker';

/** Screen reader announcement and the short label shown between the speakers. */
const LABELS: Record<Mode, { status: string; readout: string; hint: string }> = {
  left: {
    status: 'Playing the left speaker',
    readout: 'Left',
    hint: 'You should hear this only from your left speaker or left ear.',
  },
  right: {
    status: 'Playing the right speaker',
    readout: 'Right',
    hint: 'You should hear this only from your right speaker or right ear.',
  },
  both: {
    status: 'Playing both speakers',
    readout: 'Both',
    hint: 'You should hear this equally from both sides, as if it comes from the middle.',
  },
  'pan-sweep': {
    status: 'Sound moving from left to right and back',
    readout: 'Left ↔ Right',
    hint: 'The sound should glide smoothly from left to right and back, with no gap in the middle.',
  },
  'freq-sweep': {
    status: 'Sweeping from low to high pitch',
    readout: `${FREQ_SWEEP_FROM} Hz`,
    hint: 'Listen for rattling, buzzing or gaps as the pitch rises. The very top may be too high to hear.',
  },
};

// The pitch slider is logarithmic, like hearing: equal steps sound equally far apart.
const FREQ_MIN = 100;
const FREQ_MAX = 8000;
const FREQ_DEFAULT = 440;
const hzFromSlider = (x: number, max: number): number => {
  const hz = FREQ_MIN * Math.pow(FREQ_MAX / FREQ_MIN, x / max);
  return hz < 1000 ? Math.round(hz / 5) * 5 : Math.round(hz / 50) * 50;
};
const sliderFromHz = (hz: number, max: number): number =>
  Math.round((Math.log(hz / FREQ_MIN) / Math.log(FREQ_MAX / FREQ_MIN)) * max);

export function initSpeakerTool(root: HTMLElement): void {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const all = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

  const engine = new SpeakerEngine();
  const status = $('[data-status]');
  const readout = $('[data-readout]');
  const progress = $('[data-progress]');
  const hint = $('[data-hint]');
  const idleHint = hint.innerHTML;
  const stopBtn = $<HTMLButtonElement>('[data-stop]');
  const freq = $<HTMLInputElement>('[data-freq]');
  const freqOut = $('[data-freq-out]');
  const volume = $<HTMLInputElement>('[data-volume]');
  const volumeOut = $('[data-volume-out]');
  const unsupported = $('[data-unsupported]');
  const playButtons = all<HTMLButtonElement>('[data-play]');
  const waveInputs = all<HTMLInputElement>('input[name="wave"]');
  const speakers = { left: $('[data-speaker="left"]'), right: $('[data-speaker="right"]') };

  if (!checkSupport()) {
    unsupported.hidden = false;
    playButtons.forEach((b) => (b.disabled = true));
    return;
  }

  let active: Mode | null = null;
  /** Bumped on every start and stop, so a slow start can tell it has been overtaken. */
  let run = 0;
  let startedAt = 0;
  let raf = 0;

  const freqMax = +freq.max;
  const hz = () => hzFromSlider(+freq.value, freqMax);
  const wave = (): Wave => (waveInputs.find((i) => i.checked)?.value as Wave) ?? 'tone';

  // Remember the visitor's settings on this device only.
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}') as { v?: number; f?: number; w?: Wave };
    if (typeof saved.v === 'number') volume.value = String(Math.min(100, Math.max(0, saved.v)));
    if (typeof saved.f === 'number') {
      freq.value = String(sliderFromHz(Math.min(FREQ_MAX, Math.max(FREQ_MIN, saved.f)), freqMax));
    }
    if (saved.w === 'tone' || saved.w === 'noise') waveInputs.forEach((i) => (i.checked = i.value === saved.w));
  } catch {
    /* private mode or bad data: settings last for this page only */
    freq.value = String(sliderFromHz(FREQ_DEFAULT, freqMax));
  }
  const save = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ v: +volume.value, f: hz(), w: wave() }));
    } catch {
      /* ignore */
    }
  };

  const light = (left: number, right: number) => {
    speakers.left.style.setProperty('--level', String(left));
    speakers.right.style.setProperty('--level', String(right));
  };
  const fill = (input: HTMLInputElement) => {
    const pct = ((+input.value - +input.min) / (+input.max - +input.min)) * 100;
    input.style.setProperty('--fill', `${pct}%`);
  };

  const showFreq = () => {
    const text = `${hz().toLocaleString('en-US')} Hz`;
    freqOut.textContent = text;
    freq.setAttribute('aria-valuetext', text);
    fill(freq);
  };
  const showVolume = () => {
    volumeOut.textContent = `${volume.value}%`;
    volume.setAttribute('aria-valuetext', `${volume.value} percent`);
    fill(volume);
  };

  function render(): void {
    playButtons.forEach((b) => {
      const on = b.dataset.play === active;
      b.setAttribute('aria-pressed', String(on));
      const label = b.querySelector<HTMLElement>('[data-label]');
      if (label) label.textContent = on ? 'Stop' : (label.dataset.idle ?? '');
    });
    stopBtn.disabled = active === null;
    // The pitch slider only applies to a steady tone.
    freq.disabled = wave() !== 'tone';
    root.toggleAttribute('data-playing', active !== null);
  }

  const secondsFor = (mode: Mode) =>
    mode === 'pan-sweep' ? PAN_SWEEP_SECONDS : mode === 'freq-sweep' ? FREQ_SWEEP_SECONDS : TONE_SECONDS;

  function frame(): void {
    if (!active) return;
    const p = Math.min(1, (performance.now() - startedAt) / 1000 / secondsFor(active));
    progress.style.transform = `scaleX(${p})`;
    if (active === 'pan-sweep') {
      const pan = p < 0.5 ? -1 + 4 * p : 3 - 4 * p;
      light((1 - pan) / 2, (1 + pan) / 2);
    } else if (active === 'freq-sweep') {
      const f = FREQ_SWEEP_FROM * Math.pow(FREQ_SWEEP_TO / FREQ_SWEEP_FROM, p);
      readout.textContent = f >= 1000 ? `${(f / 1000).toFixed(1)} kHz` : `${Math.round(f)} Hz`;
    }
    raf = requestAnimationFrame(frame);
  }

  function setIdle(announce = ''): void {
    run++;
    cancelAnimationFrame(raf);
    active = null;
    light(0, 0);
    readout.textContent = '';
    hint.innerHTML = idleHint;
    progress.style.transform = 'scaleX(0)';
    status.textContent = announce;
    render();
  }

  function stop(): void {
    engine.stop();
    setIdle('Stopped');
  }

  async function start(mode: Mode): Promise<void> {
    const id = ++run;
    active = mode;
    light(mode === 'right' ? 0 : 1, mode === 'left' ? 0 : 1);
    readout.textContent = LABELS[mode].readout;
    hint.textContent = LABELS[mode].hint;
    progress.style.transform = 'scaleX(0)';
    status.textContent = LABELS[mode].status;
    render();
    cancelAnimationFrame(raf);
    try {
      await engine.play({
        mode,
        wave: wave(),
        frequency: hz(),
        volume: +volume.value,
        cancelled: () => run !== id,
        onEnd: () => {
          if (run === id) setIdle('Finished');
        },
      });
      if (run !== id) return;
      // Time the animation from when sound actually starts.
      startedAt = performance.now();
      raf = requestAnimationFrame(frame);
    } catch {
      if (run === id) setIdle('Your browser could not play sound.');
    }
  }

  playButtons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const mode = btn.dataset.play as Mode;
      if (active === mode) stop();
      else void start(mode);
    }),
  );
  stopBtn.addEventListener('click', stop);
  // Escape stops the sound from anywhere in the tool.
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && active) stop();
  });

  volume.addEventListener('input', () => {
    showVolume();
    engine.setVolume(+volume.value);
    save();
  });
  freq.addEventListener('input', () => {
    showFreq();
    engine.setFrequency(hz());
    save();
  });
  waveInputs.forEach((i) =>
    i.addEventListener('change', () => {
      save();
      // Restart so the new sound is heard right away.
      if (active && active !== 'freq-sweep' && active !== 'pan-sweep') void start(active);
      else render();
    }),
  );

  // Never keep playing in a background tab.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && active) stop();
  });
  window.addEventListener('pagehide', () => {
    if (active) setIdle();
    void engine.close();
  });

  showFreq();
  showVolume();
  render();
}
