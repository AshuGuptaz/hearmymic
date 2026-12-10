import { Mic, ERROR_TEXT, classifyError, listDevices, fillSelect, siteLink } from './mic.js';
import {
  runMeter, wireRecorder, playTone, Camera, MIC_ICON, openChromeSettings, watchDevices,
} from './ui.js';

const $ = (id) => document.getElementById(id);
$('site').href = siteLink('/');
$('guides').href = siteLink('/fix/mic-not-working');
$('ring-icon').innerHTML = MIC_ICON;

/* ---------- Microphone ---------- */

const mic = new Mic();
let stopMeter = () => {};

const micView = (v) => ['mic-idle', 'mic-live', 'mic-err'].forEach((id) => ($(id).hidden = id !== `mic-${v}`));

function micError(kind) {
  const t = ERROR_TEXT.mic[kind] ?? ERROR_TEXT.mic.unknown;
  $('mic-err-title').textContent = t.title;
  $('mic-err-body').textContent = t.body;
  $('mic-err-fix').href = siteLink(t.fix);
  $('mic-settings').hidden = kind !== 'denied';
  micView('err');
}

const yesNo = (v) => (v == null ? '–' : v ? 'On' : 'Off');

function showInfo() {
  const i = mic.info();
  if (!i) return;
  const rows = [
    ['Device', i.label],
    ['Sample rate', i.sampleRate ? `${i.sampleRate} Hz` : '–'],
    ['Channels', i.channelCount ?? '–'],
    ['Echo cancellation', yesNo(i.echoCancellation)],
    ['Noise suppression', yesNo(i.noiseSuppression)],
    ['Auto gain control', yesNo(i.autoGainControl)],
  ];
  $('mic-info').replaceChildren(
    ...rows.flatMap(([k, v]) => {
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      return [dt, dd];
    }),
  );
}

async function startMic(deviceId) {
  stopMeter();
  setMonitor(false);
  try {
    await mic.start(deviceId || undefined);
  } catch (e) {
    if (deviceId && e?.name === 'OverconstrainedError') return startMic(null);
    return micError(classifyError(e));
  }
  const id = mic.track?.getSettings().deviceId;
  if (id) localStorage.setItem('micId', id);
  micView('live');
  $('mic-live').classList.add('enter');
  fillSelect($('mic-device'), await listDevices('audioinput'), id, 'Microphone');
  showInfo();
  stopMeter = runMeter(mic, { canvas: $('ring'), db: $('mic-db'), status: $('mic-status') });
}

function setMonitor(on) {
  const b = $('mic-monitor');
  b.setAttribute('aria-pressed', String(on));
  b.textContent = on ? 'Stop hearing myself' : 'Hear myself';
  $('monitor-tip').hidden = !on;
  mic.setMonitor(on, Number($('mic-delay').value));
}

$('mic-start').addEventListener('click', () => startMic(localStorage.getItem('micId')));
$('mic-retry').addEventListener('click', () => startMic(localStorage.getItem('micId')));
$('mic-device').addEventListener('change', (e) => startMic(e.target.value));
$('mic-monitor').addEventListener('click', () =>
  setMonitor($('mic-monitor').getAttribute('aria-pressed') !== 'true'),
);
$('mic-delay').addEventListener('change', () => {
  if ($('mic-monitor').getAttribute('aria-pressed') === 'true') setMonitor(true);
});
wireRecorder(mic, $('mic-rec'), $('mic-playback'));
$('mic-settings').addEventListener('click', () => openChromeSettings('microphone'));
watchDevices('audioinput', {
  select: $('mic-device'),
  currentId: () => (mic.track ? mic.track.getSettings().deviceId : null),
  restart: startMic,
  label: 'Microphone',
});

/* ---------- Webcam ---------- */

const cam = new Camera();
const camLive = ['cam-wrap', 'cam-stop', 'cam-device', 'mirror-wrap'];

function stopCam() {
  cam.stop($('cam-video'));
  camLive.forEach((id) => ($(id).hidden = true));
  $('cam-start').hidden = false;
}

async function startCam(deviceId) {
  $('cam-err').hidden = true;
  try {
    const s = await cam.start($('cam-video'), deviceId || undefined);
    localStorage.setItem('camId', s.deviceId ?? '');
    $('cam-info').textContent = `${s.label} · ${s.width ?? '?'}×${s.height ?? '?'}${s.fps ? ` · ${Math.round(s.fps)} fps` : ''}`;
    fillSelect($('cam-device'), await listDevices('videoinput'), s.deviceId, 'Camera');
    camLive.forEach((id) => ($(id).hidden = false));
    $('cam-wrap').classList.add('enter');
    $('cam-start').hidden = true;
  } catch (e) {
    if (deviceId && e?.name === 'OverconstrainedError') return startCam(null);
    stopCam();
    const t = ERROR_TEXT.camera[classifyError(e)] ?? ERROR_TEXT.camera.unknown;
    $('cam-err-title').textContent = t.title;
    $('cam-err-body').textContent = t.body;
    $('cam-settings').hidden = classifyError(e) !== 'denied';
    $('cam-err').hidden = false;
  }
}

$('cam-start').addEventListener('click', () => startCam(localStorage.getItem('camId')));
$('cam-stop').addEventListener('click', stopCam);
$('cam-device').addEventListener('change', (e) => startCam(e.target.value));
$('cam-settings').addEventListener('click', () => openChromeSettings('camera'));
watchDevices('videoinput', {
  select: $('cam-device'),
  currentId: () => (cam.stream ? cam.stream.getVideoTracks()[0]?.getSettings().deviceId : null),
  restart: startCam,
  label: 'Camera',
});
$('mirror').addEventListener('change', (e) => $('cam-video').classList.toggle('mirror', e.target.checked));

/* ---------- Speakers ---------- */

document.querySelectorAll('[data-pan]').forEach((b) =>
  b.addEventListener('click', () => playTone(Number(b.dataset.pan), b)),
);

/* ---------- Start ---------- */

if (new URLSearchParams(location.search).get('start') === 'mic') startMic(null);

addEventListener('pagehide', () => {
  stopMeter();
  mic.stop();
  stopCam();
});
