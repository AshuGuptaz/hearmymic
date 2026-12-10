// Shared audio code for the popup and the full test page.
// Everything runs locally: audio is analysed in this browser and never sent anywhere.

export const MIN_DB = -60;
export const SITE = 'https://hearmymic.com';

/** Link to the website with a source tag, so visits from the extension can be told apart. */
export const siteLink = (path = '/') => `${SITE}${path}?utm_source=chrome-extension`;

/** Map the browser's error names to a few states we can explain. */
export function classifyError(err) {
  switch (err?.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return 'denied';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
    case 'OverconstrainedError':
      return 'not-found';
    case 'NotReadableError':
    case 'TrackStartError':
    case 'AbortError':
      return 'in-use';
    default:
      return 'unknown';
  }
}

export const ERROR_TEXT = {
  mic: {
    denied: {
      title: 'Microphone access is blocked',
      body: 'In Chrome settings, find HearMyMic under “Not allowed to use your microphone” and change it to Allow. If it isn’t listed there, check your computer’s privacy settings.',
      fix: '/fix/mic-permission-blocked',
    },
    'not-found': {
      title: 'No microphone found',
      body: 'Plug in a mic or headset, or check that it is turned on, then try again.',
      fix: '/fix/mic-not-working',
    },
    'in-use': {
      title: 'Your microphone is busy',
      body: 'Another app (Zoom, Teams, Discord…) may be using it. Close it and try again.',
      fix: '/fix/mic-not-working',
    },
    unknown: {
      title: 'Something went wrong',
      body: 'The browser could not open the microphone. Try again, or restart the browser.',
      fix: '/fix/mic-not-working',
    },
  },
  camera: {
    denied: { title: 'Camera access is blocked', body: 'In Chrome settings, find HearMyMic under “Not allowed to use your camera” and change it to Allow. If it isn’t listed there, check your computer’s privacy settings.' },
    'not-found': { title: 'No camera found', body: 'Connect a webcam, or check that it is turned on, then try again.' },
    'in-use': { title: 'Your camera is busy', body: 'Another app may be using it. Close it and try again.' },
    unknown: { title: 'Something went wrong', body: 'The browser could not open the camera. Try again.' },
  },
};

/** 'granted' | 'denied' | 'prompt' (or 'prompt' when the browser can't tell us). */
export async function permissionState(name) {
  try {
    return (await navigator.permissions.query({ name })).state;
  } catch {
    return 'prompt';
  }
}

export async function listDevices(kind) {
  const all = await navigator.mediaDevices.enumerateDevices();
  return all.filter((d) => d.kind === kind && d.deviceId);
}

/** Fill a <select> with devices and pick `current` if it is there. */
export function fillSelect(select, devices, current, fallback) {
  select.replaceChildren(
    ...devices.map((d, i) => {
      const o = document.createElement('option');
      o.value = d.deviceId;
      o.textContent = d.label || `${fallback} ${i + 1}`;
      return o;
    }),
  );
  if (current && devices.some((d) => d.deviceId === current)) select.value = current;
}

export class Mic {
  stream = null;
  ctx = null;
  source = null;
  analyser = null;
  buf = null;
  monitorNodes = null;

  async start(deviceId) {
    this.stop();
    const audio = deviceId ? { deviceId: { exact: deviceId } } : true;
    this.stream = await navigator.mediaDevices.getUserMedia({ audio });
    this.ctx = new AudioContext();
    this.source = this.ctx.createMediaStreamSource(this.stream);
    this.analyser = this.ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.6;
    this.source.connect(this.analyser);
    this.buf = new Float32Array(this.analyser.fftSize);
  }

  get track() {
    return this.stream?.getAudioTracks()[0] ?? null;
  }

  /** Frequency magnitudes (0..255) into `out`, a Uint8Array of analyser.frequencyBinCount. */
  spectrum(out) {
    if (this.analyser) this.analyser.getByteFrequencyData(out);
    else out.fill(0);
    return out;
  }

  get binHz() {
    return this.ctx ? this.ctx.sampleRate / this.analyser.fftSize : 23.4;
  }

  /** RMS level in dBFS (MIN_DB..0) and the highest sample (0..1). */
  level() {
    if (!this.analyser) return { db: MIN_DB, peak: 0 };
    this.analyser.getFloatTimeDomainData(this.buf);
    let sum = 0;
    let peak = 0;
    for (const v of this.buf) {
      sum += v * v;
      const a = Math.abs(v);
      if (a > peak) peak = a;
    }
    const rms = Math.sqrt(sum / this.buf.length);
    const db = rms > 0 ? Math.max(MIN_DB, 20 * Math.log10(rms)) : MIN_DB;
    return { db, peak };
  }

  info() {
    const t = this.track;
    if (!t) return null;
    const s = t.getSettings();
    return {
      label: t.label || 'Microphone',
      sampleRate: s.sampleRate ?? this.ctx?.sampleRate ?? null,
      channelCount: s.channelCount ?? null,
      echoCancellation: s.echoCancellation ?? null,
      noiseSuppression: s.noiseSuppression ?? null,
      autoGainControl: s.autoGainControl ?? null,
    };
  }

  /** Record `ms` milliseconds and resolve with an audio Blob. */
  record(ms) {
    return new Promise((resolve, reject) => {
      if (!this.stream) return reject(new Error('not started'));
      const rec = new MediaRecorder(this.stream);
      const chunks = [];
      rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      rec.onstop = () => resolve(new Blob(chunks, { type: rec.mimeType }));
      rec.onerror = (e) => reject(e.error ?? e);
      rec.start();
      setTimeout(() => rec.state !== 'inactive' && rec.stop(), ms);
    });
  }

  /** Play the mic back through the speakers, `delay` seconds late. */
  setMonitor(on, delay = 1) {
    if (!this.ctx) return;
    if (this.monitorNodes) {
      this.monitorNodes.forEach((n) => n.disconnect());
      this.monitorNodes = null;
    }
    if (!on) return;
    const d = this.ctx.createDelay(5);
    d.delayTime.value = delay;
    this.source.connect(d);
    d.connect(this.ctx.destination);
    this.monitorNodes = [d];
    this.ctx.resume();
  }

  stop() {
    this.setMonitor(false);
    this.stream?.getTracks().forEach((t) => t.stop());
    this.ctx?.close();
    this.stream = this.ctx = this.source = this.analyser = this.buf = null;
  }
}

/** Shared meter logic: updates a bar, a dB readout and a status line. */
export function meterVerdict(db, peak, heardRecently) {
  if (peak >= 0.99) return { state: 'loud', text: 'Too loud – move the mic back' };
  if (heardRecently) return { state: 'ok', text: 'Your mic is working' };
  return { state: 'idle', text: 'Say something in your normal voice…' };
}

export const HEARD_DB = -45;
