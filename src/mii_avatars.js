// Compatibility entry points for the existing HTML and HUD.
import { setPortrait, subscribePortrait } from './portraits.js';

const icons = {
  p1: ['setup-mii-player', 'mii-icon-player', 'plate-mii-player', 'victory-mii-icon', 'face-p1'],
  p2: ['setup-mii-opponent', 'mii-icon-opponent', 'face-p2']
};
const current = {};
let mounted = false;

function draw(canvas, slot, photo) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2, 0, Math.PI*2);
  ctx.clip();
  ctx.fillStyle = slot === 'p1' ? '#ad3029' : '#185ac2';
  ctx.fillRect(0, 0, size, size);
  if (photo) {
    ctx.drawImage(photo, 0, 0, size, size);
  } else {
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + Math.round(size*.46) + 'px system-ui';
    ctx.fillText(slot.toUpperCase(), size/2, size/2);
  }
  ctx.restore();
}

export function renderMiiAvatar(canvas, id) {
  const slot = /opponent|player2|p2/i.test(id) ? 'p2' : 'p1';
  draw(canvas, slot, current[slot]);
}

export function renderAllHudMiiAvatars() {
  const card = document.querySelector('#title-modal .wii-logo-header');
  if (!card || mounted) return;
  mounted = true;
  void import('./portraits.css');
  const players = document.createElement('button');
  players.type = 'button';
  players.id = 'btn-players';
  players.className = 'hud-tactical-pill';
  players.textContent = 'Players';
  players.setAttribute('aria-haspopup', 'dialog');
  players.onclick = async () => {
    players.disabled = true;
    try {
      const { showPlayers } = await import('./player_gallery.js');
      showPlayers(openStudio);
    } finally {
      players.disabled = false;
    }
  };
  document.getElementById('btn-mobile-menu')?.before(players);
  const row = document.createElement('div');
  row.className = 'portrait-row';
  card.after(row);
  for (const slot of Object.keys(icons)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<canvas width="96" height="96" aria-hidden="true" id="face-' + slot + '"></canvas><span></span>';
    button.addEventListener('click', () => openStudio(slot));
    row.append(button);
    subscribePortrait(slot, photo => {
      current[slot] = photo;
      for (const id of icons[slot]) draw(document.getElementById(id), slot, photo);
      button.lastChild.textContent = (photo ? 'Edit ' : 'Add ') + slot.toUpperCase() + ' face';
    });
    draw(document.getElementById('mii-icon-' + (slot === 'p1' ? 'player' : 'opponent') + '-2'), slot, null);
  }
}

function openStudio(slot, parent = document.getElementById('title-modal')) {
  const dialog = document.createElement('dialog');
  dialog.className = 'portrait-studio';
  dialog.setAttribute('aria-labelledby', 'portrait-title');
  dialog.innerHTML = `
    <header><h2 id="portrait-title">Player ${slot[1]} portrait</h2><button data-close aria-label="Close">×</button></header>
    <p>Use a front-facing photo. Fit your face inside the oval.</p>
    <div class="portrait-frame">
      <canvas width="768" height="768"></canvas>
      <video muted autoplay playsinline hidden></video>
    </div>
    <div class="portrait-pair">
      <button data-camera>Use camera</button>
      <button data-file>Upload photo</button>
      <input type="file" accept="image/jpeg,image/png,image/webp" hidden>
    </div>
    <button data-capture hidden>Take photo</button>
    <div data-adjust hidden>
      <label>Zoom<input type="range" min="0.7" max="5" value="1" step="0.01"></label>
      <label>Horizontal<input type="range" min="-1" max="1" value="0" step="0.005"></label>
      <label>Vertical<input type="range" min="-1" max="1" value="0" step="0.005"></label>
    </div>
    <p role="status"></p>
    <p class="portrait-note">Photos stay in this tab and clear on reload. Other devices won't see them.</p>
    <div class="portrait-pair">
      <button data-remove>Remove face</button><button data-apply disabled>Use face</button>
    </div>`;
  parent.append(dialog);
  const find = selector => dialog.querySelector(selector);
  const video = find('video');
  const preview = find('canvas');
  const file = find('[type=file]');
  const capture = find('[data-capture]');
  const adjust = find('[data-adjust]');
  const apply = find('[data-apply]');
  const status = find('[role=status]');
  const [zoom, horizontal, vertical] = dialog.querySelectorAll('[type=range]');
  const size = preview.width;
  let source = current[slot];
  let generation = 0;
  const stop = stream => stream?.getTracks().forEach(track => track.stop());

  function stopCamera() {
    generation++;
    stop(video.srcObject);
    video.srcObject = null;
    video.hidden = capture.hidden = true;
    preview.hidden = false;
    apply.disabled = adjust.hidden = !source;
    status.textContent = '';
  }

  function paint() {
    if (!source) return draw(preview, slot, null);
    const scale = size * zoom.valueAsNumber / Math.min(source.width, source.height);
    const w = source.width * scale, h = source.height * scale;
    const ctx = preview.getContext('2d');
    ctx.fillStyle = '#172739';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(source, (size-w)/2 + horizontal.valueAsNumber*w/2,
      (size-h)/2 + vertical.valueAsNumber*h/2, w, h);
  }

  function review(image) {
    source = image;
    zoom.value = '1';
    horizontal.value = vertical.value = '0';
    stopCamera();
    paint();
  }

  function close() {
    stopCamera();
    source = null;
    window.removeEventListener('pagehide', close);
    document.removeEventListener('visibilitychange', onHide);
    dialog.close();
    dialog.remove();
  }
  function onHide() {
    if (document.hidden) stopCamera();
  }
  window.addEventListener('pagehide', close);
  document.addEventListener('visibilitychange', onHide);
  dialog.oncancel = close;
  dialog.onkeydown = dialog.onkeyup = event => event.stopPropagation();
  find('[data-close]').onclick = close;
  find('[data-remove]').disabled = !current[slot];
  find('[data-remove]').onclick = () => { setPortrait(slot, null); close(); };
  adjust.oninput = paint;
  apply.onclick = () => {
    setPortrait(slot, preview);
    close();
  };

  find('[data-camera]').onclick = async () => {
    stopCamera();
    const request = generation;
    status.textContent = 'Waiting for camera permission…';
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 } }, audio: false
      });
      if (request !== generation) return stop(stream);
      video.srcObject = stream;
      video.hidden = false;
      preview.hidden = apply.disabled = adjust.hidden = true;
      await video.play();
      if (request !== generation) return;
      status.textContent = '';
      capture.hidden = false;
      capture.focus();
    } catch {
      if (request !== generation) return;
      stopCamera();
      status.textContent = 'Camera unavailable. Allow camera access on HTTPS or upload a photo.';
    }
  };
  capture.onclick = () => {
    const frame = document.createElement('canvas');
    frame.width = video.videoWidth;
    frame.height = video.videoHeight;
    if (!frame.width || !frame.height) return;
    frame.getContext('2d').drawImage(video, 0, 0);
    review(frame);
  };
  find('[data-file]').onclick = () => { stopCamera(); file.click(); };
  file.onchange = async () => {
    const photo = file.files[0];
    file.value = '';
    if (!photo) return;
    stopCamera();
    const request = generation;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(photo.type) || photo.size > 20*1024*1024) {
      status.textContent = 'Choose a JPEG, PNG or WebP up to 20 MB.';
      return;
    }
    try {
      const image = await createImageBitmap(photo);
      if (request !== generation) return image.close();
      review(image);
    } catch {
      if (request === generation) status.textContent = 'Cannot read this photo. Please try another.';
    }
  };
  review(source);
  dialog.showModal();
}
