// Opened from the popup, because Chrome can't show the permission prompt inside a popup.
// Ask for the mic and camera together once; after that the popup can use both directly.
import { classifyError } from './mic.js';
import { openChromeSettings } from './ui.js';

const $ = (id) => document.getElementById(id);
const show = (id) => ['asking', 'done', 'denied'].forEach((s) => ($(s).hidden = s !== id));
let timer = 0;

async function ask() {
  show('asking');
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });
  } catch (e) {
    // No camera (or it's busy): the mic alone is still worth allowing.
    if (['not-found', 'in-use'].includes(classifyError(e))) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (e2) {
        return failed(e2);
      }
    } else {
      return failed(e);
    }
  }
  stream.getTracks().forEach((t) => t.stop());
  done();
}

function failed(e) {
  const kind = classifyError(e);
  $('denied-title').textContent =
    kind === 'not-found' ? 'No microphone found' : kind === 'in-use' ? 'Your microphone is busy' : 'Access was blocked';
  show('denied');
}

function done() {
  show('done');
  let n = 5;
  timer = setInterval(async () => {
    $('count').textContent = String(--n);
    if (n > 0) return;
    clearInterval(timer);
    const tab = await chrome.tabs.getCurrent();
    if (tab?.id != null) chrome.tabs.remove(tab.id);
  }, 1000);
}

$('ask').addEventListener('click', ask);
$('retry').addEventListener('click', ask);
$('open-mic-settings').addEventListener('click', () => openChromeSettings('microphone'));
$('open-cam-settings').addEventListener('click', () => openChromeSettings('camera'));
$('stay').addEventListener('click', () => {
  clearInterval(timer);
  $('closing').hidden = true;
});

ask();
