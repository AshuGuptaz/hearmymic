import {
  Mic, ERROR_TEXT, classifyError, permissionState, listDevices, fillSelect, siteLink,
} from './mic.js';
import {
  runMeter, wireRecorder, playTone, Camera, MIC_ICON, openChromeSettings, watchDevices,
} from './ui.js';

const $ = (id) => document.getElementById(id);
const TABS = ['mic', 'cam', 'spk'];
const mic = new Mic();
const cam = new Camera();
let stopMeter = () => {};
let perm = { mic: 'prompt', cam: 'prompt' };
let current = null;

$('ring-icon').innerHTML = MIC_ICON;
$('guides').href = siteLink('/fix/mic-not-working');
// Show the keyboard shortcut (the user may have changed it in chrome://extensions/shortcuts).
chrome.commands?.getAll((cmds) => {
  const key = cmds.find((c) => c.name === '_execute_action')?.shortcut;
  if (key) $('shortcut').textContent = `Shortcut: ${key}`;
});
$('full').addEventListener('click', () => chrome.tabs.create({ url: 'test.html' }));

// The "allow once" card, used on both the mic and camera tabs.
for (const id of ['mic-ask', 'cam-ask']) {
  $(id).append($('ask-tpl').content.cloneNode(true));
  $(id).querySelector('.allow').addEventListener('click', () => chrome.tabs.create({ url: 'grant.html' }));
}

/* ---------- Tabs ---------- */

function selectTab(name) {
  if (current === name) return;
  current = name;
  localStorage.setItem('tab', name);
  TABS.forEach((t, i) => {
    const on = t === name;
    $(`tab-${t}`).setAttribute('aria-selected', String(on));
    $(`tab-${t}`).tabIndex = on ? 0 : -1;
    const panel = $(`p-${t}`);
    panel.hidden = !on;
    if (on) {
      panel.classList.remove('enter');
      void panel.offsetWidth;
      panel.classList.add('enter');
      document.querySelector('.tabs').style.setProperty('--i', i);
    }
  });
  // Only keep the device that's on screen running.
  if (name === 'mic') openMic(); else closeMic();
  if (name === 'cam') openCam(); else closeCam();
}

document.querySelectorAll('[role="tab"]').forEach((b) => {
  b.addEventListener('click', () => selectTab(b.dataset.tab));
  b.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = TABS[(TABS.indexOf(current) + step + TABS.length) % TABS.length];
    selectTab(next);
    $(`tab-${next}`).focus();
  });
});

/* ---------- Microphone ---------- */

const micView = (v) => ['mic-ask', 'mic-live', 'mic-err'].forEach((id) => ($(id).hidden = id !== `mic-${v}`));

function micError(kind) {
  const t = ERROR_TEXT.mic[kind] ?? ERROR_TEXT.mic.unknown;
  $('mic-err-title').textContent = t.title;
  $('mic-err-body').textContent = t.body;
  $('mic-err-fix').href = siteLink(t.fix);
  $('mic-settings').hidden = kind !== 'denied';
  micView('err');
}

function setMonitor(on) {
  $('monitor').setAttribute('aria-pressed', String(on));
  $('monitor').textContent = on ? 'Stop' : 'Hear myself';
  $('monitor-tip').hidden = !on;
  mic.setMonitor(on, 1);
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
  fillSelect($('mic-device'), await listDevices('audioinput'), id, 'Microphone');
  stopMeter = runMeter(mic, { canvas: $('ring'), db: $('db'), status: $('status') });
}

function openMic() {
  if (perm.mic === 'granted') startMic(localStorage.getItem('micId'));
  else if (perm.mic === 'denied') micError('denied');
  else micView('ask');
}
function closeMic() {
  stopMeter();
  setMonitor(false);
  mic.stop();
}

$('mic-device').addEventListener('change', (e) => startMic(e.target.value));
$('mic-retry').addEventListener('click', () => startMic(localStorage.getItem('micId')));
$('mic-settings').addEventListener('click', () => openChromeSettings('microphone'));
$('monitor').addEventListener('click', () => setMonitor($('monitor').getAttribute('aria-pressed') !== 'true'));
wireRecorder(mic, $('rec'), $('playback'));
watchDevices('audioinput', {
  select: $('mic-device'),
  currentId: () => (current === 'mic' && mic.track ? mic.track.getSettings().deviceId : null),
  restart: startMic,
  label: 'Microphone',
});

/* ---------- Camera ---------- */

const camView = (v) => ['cam-ask', 'cam-live', 'cam-err'].forEach((id) => ($(id).hidden = id !== `cam-${v}`));

async function startCam(deviceId) {
  try {
    const s = await cam.start($('video'), deviceId || undefined);
    localStorage.setItem('camId', s.deviceId ?? '');
    $('cam-info').textContent = `${s.width ?? '?'}×${s.height ?? '?'}${s.fps ? ` · ${Math.round(s.fps)} fps` : ''}`;
    camView('live');
    fillSelect($('cam-device'), await listDevices('videoinput'), s.deviceId, 'Camera');
  } catch (e) {
    if (deviceId && e?.name === 'OverconstrainedError') return startCam(null);
    const t = ERROR_TEXT.camera[classifyError(e)] ?? ERROR_TEXT.camera.unknown;
    $('cam-err-title').textContent = t.title;
    $('cam-err-body').textContent = t.body;
    $('cam-settings').hidden = classifyError(e) !== 'denied';
    camView('err');
  }
}

function openCam() {
  if (perm.cam === 'granted') startCam(localStorage.getItem('camId'));
  else if (perm.cam === 'denied') {
    $('cam-err-title').textContent = ERROR_TEXT.camera.denied.title;
    $('cam-err-body').textContent = ERROR_TEXT.camera.denied.body;
    $('cam-settings').hidden = false;
    camView('err');
  } else camView('ask');
}
const closeCam = () => cam.stop($('video'));

$('cam-device').addEventListener('change', (e) => startCam(e.target.value));
$('cam-retry').addEventListener('click', () => startCam(localStorage.getItem('camId')));
$('cam-settings').addEventListener('click', () => openChromeSettings('camera'));
watchDevices('videoinput', {
  select: $('cam-device'),
  currentId: () => (current === 'cam' && cam.stream ? cam.stream.getVideoTracks()[0]?.getSettings().deviceId : null),
  restart: startCam,
  label: 'Camera',
});
$('mirror').addEventListener('change', (e) => $('video').classList.toggle('mirror', e.target.checked));

/* ---------- Speakers ---------- */

document.querySelectorAll('[data-pan]').forEach((b) =>
  b.addEventListener('click', () => playTone(Number(b.dataset.pan), b)),
);

/* ---------- Start ---------- */

(async () => {
  [perm.mic, perm.cam] = await Promise.all([permissionState('microphone'), permissionState('camera')]);
  const saved = localStorage.getItem('tab');
  selectTab(TABS.includes(saved) ? saved : 'mic');
})();

addEventListener('pagehide', () => {
  closeMic();
  closeCam();
});
