// Shared UI pieces: the voice ring, recording, camera and tones.
import { MIN_DB, HEARD_DB, meterVerdict, listDevices, fillSelect } from './mic.js';

const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

/** Parse "#rrggbb" into [r, g, b]. */
const rgb = (hex) => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgba = (c, a = 1) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

/**
 * The voice ring: a circle of bars around the mic that follows the voice's frequencies.
 * Low frequencies sit at the top and the ring is mirrored left/right, so it looks balanced.
 * Bars rise quickly and fall slowly; with no sound the ring breathes gently.
 */
export function voiceRing(canvas, { bars = 48 } = {}) {
  const ctx = canvas.getContext('2d');
  const half = bars / 2;
  const vals = new Float32Array(half); // smoothed 0..1 per band
  let glow = 0; // smoothed overall level 0..1
  let warm = 0; // 0 = blue, 1 = amber (eases between them)
  let colors;
  const readColors = () => {
    colors = {
      a: rgb(cssVar('--ring-a') || '#2563eb'),
      b: rgb(cssVar('--ring-b') || '#60a5fa'),
      warn: rgb(cssVar('--warn') || '#d97706'),
      core: cssVar('--blue') || '#2563eb',
      track: cssVar('--track') || '#e2e8f0',
    };
  };
  readColors();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', readColors);

  let size = 0;
  let dpr = 1;
  const fit = () => {
    const r = canvas.getBoundingClientRect();
    dpr = devicePixelRatio || 1;
    size = Math.min(r.width, r.height);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
  };
  new ResizeObserver(fit).observe(canvas);

  // Band edges spaced on a log scale from ~90 Hz to ~5 kHz, where speech lives.
  let edges = null;
  const bandEdges = (binHz, binCount) => {
    const lo = 90;
    const hi = 5000;
    return Array.from({ length: half + 1 }, (_, i) =>
      Math.min(binCount - 1, Math.max(1, Math.round((lo * (hi / lo) ** (i / half)) / binHz))),
    );
  };

  return {
    /**
     * Draw one frame.
     * spec: Uint8Array from Mic.spectrum, binHz: Hz per bin, level: 0..1, state: 'idle' | 'ok' | 'loud'.
     */
    frame(spec, binHz, level, state, now) {
      if (!size) return;
      edges ??= bandEdges(binHz, spec.length);
      const breathe = reducedMotion.matches ? 0 : 1;

      for (let i = 0; i < half; i++) {
        let sum = 0;
        let n = 0;
        for (let b = edges[i]; b <= Math.max(edges[i], edges[i + 1] - 1); b++) {
          sum += spec[b];
          n++;
        }
        // Map the useful part of the analyser's range (quiet room → loud voice) to 0..1,
        // lift the weaker high bands slightly, and keep loud and quiet speech distinct.
        const raw = Math.max(0, (sum / n - 95) / 135) * (1 + (i / half) * 0.35);
        const t = Math.min(1, raw) ** 1.6 * (0.45 + 0.55 * level);
        vals[i] += (t - vals[i]) * (t > vals[i] ? 0.42 : 0.08);
      }
      glow += (level - glow) * (level > glow ? 0.35 : 0.06);
      warm += ((state === 'loud' ? 1 : 0) - warm) * 0.35;

      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const s = size * dpr;
      const core = s * 0.2; // mic circle radius
      const inner = core + s * 0.07; // where bars start
      const maxLen = s * 0.17;
      const thick = Math.max(2 * dpr, ((2 * Math.PI * inner) / bars) * 0.52);
      const idle = state === 'idle';

      ctx.clearRect(0, 0, W, H);

      // Soft halo that swells with the voice.
      const haloR = core * (1.15 + glow * 0.9);
      const halo = ctx.createRadialGradient(cx, cy, core * 0.8, cx, cy, haloR + s * 0.08);
      const hc = warm > 0.5 ? colors.warn : colors.a;
      halo.addColorStop(0, rgba(hc, 0.28 + glow * 0.25));
      halo.addColorStop(1, rgba(hc, 0));
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR + s * 0.08, 0, Math.PI * 2);
      ctx.fill();

      // Bars around the circle.
      ctx.lineCap = 'round';
      ctx.lineWidth = thick;
      for (let i = 0; i < bars; i++) {
        const band = i < half ? i : bars - 1 - i;
        const v = vals[band];
        const wave = idle ? breathe * (0.5 + 0.5 * Math.sin(now / 520 - band * 0.45)) * 0.06 : 0;
        const len = (v + wave) * maxLen;
        const a = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const col = mix(colors.a, colors.b, band / half);
        ctx.strokeStyle = rgba(col, 0.3 + Math.min(1, v * 2) * 0.7);
        ctx.beginPath();
        ctx.moveTo(cx + cos * inner, cy + sin * inner);
        ctx.lineTo(cx + cos * (inner + len), cy + sin * (inner + len));
        ctx.stroke();
      }

      // The mic circle, breathing slightly with the level.
      const coreR = core * (1 + glow * 0.06);
      ctx.fillStyle = colors.core;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();
      // Too loud: amber fades in on top (no muddy colour in between).
      if (warm > 0.01) {
        ctx.fillStyle = rgba(colors.warn, warm);
        ctx.fill();
      }
    },
  };
}

/**
 * Runs the meter loop for a started Mic: voice ring, dB readout and status pill.
 * Returns a stop() function.
 */
export function runMeter(mic, { canvas, db: dbEl, status }) {
  const ring = canvas._ring ?? (canvas._ring = voiceRing(canvas));
  const spec = new Uint8Array(mic.analyser.frequencyBinCount);
  let raf = 0;
  let shown = MIN_DB;
  let lastHeard = 0;
  let lastText = 0;
  let lastLoud = -1e9;
  const clips = [];
  const loop = (now) => {
    const { db, peak } = mic.level();
    if (db > HEARD_DB) lastHeard = now;
    shown = Math.max(db, shown - 0.5); // rise fast, fall slowly
    // "Too loud" = a consistently hot signal, or real clipping several times in half a second.
    // (Single samples touching full scale are normal when the browser's auto gain is on.)
    if (peak >= 0.999) clips.push(now);
    while (clips.length && now - clips[0] > 500) clips.shift();
    if (db > -7 || clips.length >= 6) lastLoud = now;
    const v = meterVerdict(db, now - lastLoud < 900 ? 1 : 0, now - lastHeard < 1500);
    ring.frame(mic.spectrum(spec), mic.binHz, (db - MIN_DB) / -MIN_DB, v.state, now);
    // The number changes ~8 times a second, so it can be read.
    if (now - lastText > 120) {
      dbEl.textContent = shown <= MIN_DB ? '–∞ dB' : `${Math.round(shown)} dB`;
      lastText = now;
    }
    if (status.dataset.state !== v.state) {
      status.dataset.state = v.state;
      status.textContent = v.text;
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

/** Open Chrome's own permission page for the mic or camera (only an extension can open chrome:// pages). */
export const openChromeSettings = (what) =>
  chrome.tabs.create({ url: `chrome://settings/content/${what === 'camera' ? 'camera' : 'microphone'}` });

/**
 * Follow plugged/unplugged devices while a test is open.
 * A newly connected device is switched to straight away (people plug a headset in to test it);
 * if the one in use disappears, fall back to the default. Otherwise just refresh the list.
 */
export function watchDevices(kind, { select, currentId, restart, label }) {
  let known = null;
  const remember = async () => (known = new Set((await listDevices(kind)).map((d) => d.deviceId)));
  remember();
  navigator.mediaDevices.addEventListener('devicechange', async () => {
    const list = await listDevices(kind);
    const ids = list.map((d) => d.deviceId);
    const added = known ? ids.filter((id) => !known.has(id) && id !== 'default' && id !== 'communications') : [];
    known = new Set(ids);
    const cur = currentId();
    if (cur == null) return; // this test isn't running
    if (added.length) return restart(added[0]);
    if (!ids.includes(cur)) return restart(null);
    fillSelect(select, list, cur, label);
  });
}

/** Wire a "Record 5 seconds" button to a Mic and an <audio> element. */
export function wireRecorder(mic, button, audio) {
  const label = button.querySelector('.label');
  let url = null;
  button.addEventListener('click', async () => {
    if (button.classList.contains('recording')) return;
    button.classList.add('recording');
    let left = 5;
    label.textContent = `Recording… ${left}`;
    const tick = setInterval(() => (label.textContent = `Recording… ${--left}`), 1000);
    try {
      const blob = await mic.record(5000);
      if (url) URL.revokeObjectURL(url);
      url = URL.createObjectURL(blob);
      audio.src = url;
      audio.hidden = false;
      audio.classList.add('enter');
      audio.play().catch(() => {});
    } catch {
      label.textContent = 'Recording failed';
    } finally {
      clearInterval(tick);
      button.classList.remove('recording');
      // Restart the fill animation next time.
      const fill = button.querySelector('.fill');
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
      if (label.textContent.startsWith('Recording…')) label.textContent = 'Record again';
    }
  });
}

/** Play a 1-second tone on the left (-1), both (0) or right (1) channel. */
let toneCtx = null;
export function playTone(pan, button) {
  toneCtx ??= new AudioContext();
  const t = toneCtx.currentTime;
  const osc = toneCtx.createOscillator();
  const gain = toneCtx.createGain();
  const panner = toneCtx.createStereoPanner();
  osc.frequency.value = 440;
  panner.pan.value = pan;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.25, t + 0.05);
  gain.gain.setValueAtTime(0.25, t + 0.9);
  gain.gain.linearRampToValueAtTime(0, t + 1);
  osc.connect(gain).connect(panner).connect(toneCtx.destination);
  osc.start(t);
  osc.stop(t + 1.05);
  if (button) {
    button.classList.remove('playing');
    void button.offsetWidth;
    button.classList.add('playing');
    setTimeout(() => button.classList.remove('playing'), 1000);
  }
}

/** Camera helper: start/stop a preview on a <video>. */
export class Camera {
  stream = null;
  async start(video, deviceId) {
    this.stop(video);
    const size = { width: { ideal: 1280 }, height: { ideal: 720 } };
    this.stream = await navigator.mediaDevices.getUserMedia({
      video: deviceId ? { ...size, deviceId: { exact: deviceId } } : size,
    });
    video.srcObject = this.stream;
    await video.play().catch(() => {});
    const track = this.stream.getVideoTracks()[0];
    const s = track.getSettings();
    return { label: track.label || 'Camera', deviceId: s.deviceId, width: s.width, height: s.height, fps: s.frameRate };
  }
  stop(video) {
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (video) video.srcObject = null;
  }
}

export const MIC_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>';
