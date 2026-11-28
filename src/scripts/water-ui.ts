/**
 * Water eject UI: wires the markup in WaterTool.astro to the water engine.
 * One big button toggles a 60-second run. A ring shows time left, droplets
 * fly while it plays, and a counter nudges people to stop after three runs.
 */
import { WaterEngine, checkSupport, isIOS, MAX_RUNS, RUN_SECONDS, type WaterMode } from './water-engine';

const STORE_KEY = 'hearmymic:water';

const MODE_LABEL: Record<WaterMode, string> = {
  tone: 'Tone',
  pulse: 'Pulse',
  sweep: 'Sweep',
};

function load(): { volume?: number; mode?: WaterMode } {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}');
  } catch {
    return {};
  }
}
function save(data: { volume: number; mode: WaterMode }): void {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    /* storage blocked: settings just won't be remembered */
  }
}

const clock = (seconds: number) => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

export function initWaterTool(root: HTMLElement): void {
  const $ = <T extends HTMLElement = HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const all = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel));

  const airpods = root.dataset.preset === 'airpods';
  const engine = new WaterEngine();
  const status = $('[data-status]');
  const stage = $('[data-stage]');
  const ring = $<HTMLElement>('[data-ring]') as unknown as SVGCircleElement;
  const circumference = Number(ring.dataset.circumference);
  const go = $<HTMLButtonElement>('[data-go]');
  const goLabel = $('[data-go-label]');
  const goSub = $('[data-go-sub]');
  const iconIdle = $('[data-icon-idle]');
  const iconStop = $('[data-icon-stop]');
  const readout = $('[data-readout]');
  const hint = $('[data-hint]');
  const idleHint = hint.textContent ?? '';
  const stopBtn = $<HTMLButtonElement>('[data-stop]');
  const volume = $<HTMLInputElement>('[data-volume]');
  const volumeOut = $('[data-volume-out]');
  const modeInputs = all<HTMLInputElement>('input[name="water-mode"]');
  const dots = all('[data-dot]');
  const runsText = $('[data-runs-text]');
  const unsupported = $('[data-unsupported]');

  if (!checkSupport()) {
    unsupported.hidden = false;
    go.disabled = true;
    return;
  }
  const iosHint = root.querySelector<HTMLElement>('[data-ios-hint]');
  if (iosHint && isIOS()) iosHint.hidden = false;

  const feedback = $('[data-feedback]');
  const feedbackAnswer = $('[data-feedback-answer]');
  const resetFeedback = () => {
    feedback.hidden = true;
    feedbackAnswer.hidden = true;
    feedbackAnswer.textContent = '';
  };
  const answer = (html: string) => {
    feedbackAnswer.innerHTML = html;
    feedbackAnswer.hidden = false;
  };
  // The checklist and drying sections on the page, if present.
  const muffledLink = document.getElementById('still-muffled-after-water-eject')
    ? ' <a class="link" href="#still-muffled-after-water-eject">See the still muffled checklist.</a>'
    : '';
  const NEXT_MODE: Record<WaterMode, WaterMode> = { tone: 'pulse', pulse: 'sweep', sweep: 'pulse' };

  // Remembered settings. The AirPods page always starts at its moderate default.
  const saved = load();
  if (!airpods && typeof saved.volume === 'number') volume.value = String(saved.volume);
  if (saved.mode) modeInputs.forEach((i) => (i.checked = i.value === saved.mode));

  const mode = (): WaterMode => (modeInputs.find((i) => i.checked)?.value as WaterMode) ?? 'tone';
  const showVolume = () => {
    volumeOut.textContent = `${volume.value}%`;
    volume.style.setProperty('--fill', `${volume.value}%`);
  };
  showVolume();

  let runs = 0;
  let starting = 0;
  const showRuns = () => {
    dots.forEach((d, i) => {
      d.toggleAttribute('data-on', i < Math.min(runs, MAX_RUNS));
      d.toggleAttribute('data-over', runs > MAX_RUNS && i === MAX_RUNS - 1);
    });
    runsText.textContent = `${runs} of ${MAX_RUNS}`;
  };

  const setRing = (progress: number) => {
    ring.setAttribute('stroke-dashoffset', String(circumference * (1 - progress)));
  };

  const setIdle = (message: string) => {
    root.removeAttribute('data-playing');
    go.setAttribute('aria-pressed', 'false');
    iconIdle.hidden = false;
    iconStop.hidden = true;
    goLabel.textContent = runs > 0 ? 'Run again' : 'Eject water';
    goSub.textContent = `Tap to start · ${RUN_SECONDS}s`;
    stopBtn.disabled = true;
    modeInputs.forEach((i) => (i.disabled = false));
    stage.style.setProperty('--level', '0');
    go.style.setProperty('--level', '0');
    readout.textContent = '';
    hint.textContent = message;
    setRing(0);
  };

  const afterRun = (): string => {
    if (runs >= MAX_RUNS)
      return airpods
        ? `That’s ${runs} runs. Stop here: wipe the AirPods with a dry, lint-free cloth and let them dry for at least 2 hours.`
        : `That’s ${runs} runs. Stop here and let the phone air-dry. More runs won’t help and only work the speaker harder.`;
    return airpods
      ? 'Done. Wipe the mesh with a dry, lint-free cloth. Still muffled? Try one more run in Pulse or Sweep.'
      : 'Done. Tap the phone gently against your palm, speaker down. Still muffled? Run once more, or try Pulse or Sweep.';
  };

  const start = async () => {
    const token = ++starting;
    root.setAttribute('data-playing', '');
    go.setAttribute('aria-pressed', 'true');
    iconIdle.hidden = true;
    iconStop.hidden = false;
    goLabel.textContent = clock(RUN_SECONDS);
    goSub.textContent = 'Tap to stop';
    stopBtn.disabled = false;
    modeInputs.forEach((i) => (i.disabled = true));
    resetFeedback();
    const m = mode();
    hint.textContent = airpods
      ? 'Playing. Keep the AirPods out of your ears, mesh facing down.'
      : 'Playing. Keep the speaker facing down. You may see droplets come out of the grille.';
    status.textContent = `Water eject started: ${MODE_LABEL[m]}, ${RUN_SECONDS} seconds.`;

    try {
      await engine.run({
        mode: m,
        volume: Number(volume.value),
        cancelled: () => token !== starting,
        onTick: (progress, hz, level) => {
          setRing(progress);
          goLabel.textContent = clock(RUN_SECONDS * (1 - progress));
          readout.textContent = `${MODE_LABEL[m]} · ${hz} Hz`;
          go.style.setProperty('--level', level.toFixed(3));
        },
        onEnd: () => {
          runs++;
          showRuns();
          const message = afterRun();
          setIdle(message);
          feedback.hidden = false;
          status.textContent = `Run finished. ${message} Is the sound clear now?`;
        },
      });
    } catch (err) {
      console.error('HearMyMic: could not play the tone', err);
      setIdle('The tone couldn’t start. Check that your volume is up and try again.');
    }
  };

  const stop = () => {
    starting++;
    engine.stop();
    setIdle(runs > 0 ? afterRun() : idleHint);
    status.textContent = 'Stopped.';
  };

  go.addEventListener('click', () => {
    if (root.hasAttribute('data-playing')) stop();
    else void start();
  });
  stopBtn.addEventListener('click', stop);

  $('[data-feedback-yes]').addEventListener('click', () => {
    answer(
      airpods
        ? 'Great. Let them dry for at least 2 hours before you wear them or put them back in the case.'
        : 'Great. Let the phone air-dry for a while, and wait at least 30 minutes before charging it with a cable.',
    );
  });
  $('[data-feedback-no]').addEventListener('click', () => {
    if (runs >= MAX_RUNS) {
      answer(
        (airpods
          ? 'Stop here. Wipe them and let them dry for at least 2 hours, then listen again.'
          : 'Stop here and let it air-dry. Water deeper inside can take a few hours to clear.') + muffledLink,
      );
      return;
    }
    const next = NEXT_MODE[mode()];
    modeInputs.forEach((i) => (i.checked = i.value === next));
    persist();
    answer(`Try one more run in <strong>${MODE_LABEL[next]}</strong>. It’s selected, just tap Run again.`);
  });

  volume.addEventListener('input', () => {
    showVolume();
    engine.setVolume(Number(volume.value));
  });
  const persist = () => save({ volume: Number(volume.value), mode: mode() });
  volume.addEventListener('change', persist);
  modeInputs.forEach((i) => i.addEventListener('change', persist));

  // Stop when the tab is hidden: a tone nobody is watching shouldn't keep playing.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && root.hasAttribute('data-playing')) stop();
  });
  window.addEventListener('pagehide', () => void engine.close());

  showRuns();
}
