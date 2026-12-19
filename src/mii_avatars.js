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
    if (document.querySelector(".player-gallery[open]")) return;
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
      <canvas width="768" height="768" aria-label="Position photo using drag or arrow keys"></canvas>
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
      <p class="portrait-note">Drag the photo or use the arrow keys to line up your face.</p>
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
  const zoom = find('[type=range]');
  let panX = 0, panY = 0, drag = null, cameraTimer;
  const size = preview.width;
  let source = current[slot];
  let generation = 0;
  const stop = stream => stream?.getTracks().forEach(track => track.stop());

  function stopCamera() {
    generation++;
    clearTimeout(cameraTimer);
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
    ctx.drawImage(source, (size-w)/2 + panX*w, (size-h)/2 + panY*h, w, h);
  }

  // Keep offsets in source fractions so the selected center survives zoom.
  function pan(dx, dy) {
    if (!source) return;
    const scale = preview.getBoundingClientRect().width * zoom.valueAsNumber / Math.min(source.width, source.height);
    const limit = value => Math.max(-.5, Math.min(.5, value));
    panX = limit(panX + dx / (scale * source.width));
    panY = limit(panY + dy / (scale * source.height));
    paint();
  }
  for (const type of ['pointerdown','pointermove','pointerup','pointercancel','mousedown','mousemove','mouseup','touchstart','touchmove','touchend']) {
    preview.addEventListener(type, event => event.stopPropagation());
  }
  preview.onpointerdown = event => {
    if (!source || !event.isPrimary || event.button !== 0) return;
    preview.focus({preventScroll:true});
    preview.setPointerCapture(event.pointerId);
    drag = event;
  };
  preview.onpointermove = event => {
    if (event.pointerId !== drag?.pointerId) return;
    pan(event.clientX - drag.clientX, event.clientY - drag.clientY);
    drag = event;
  };
  preview.onlostpointercapture = () => { drag = null; };
  preview.onkeydown = event => {
    const delta = {ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1]}[event.key];
    if (!delta) return;
    event.preventDefault();
    const step = event.shiftKey ? 12 : 2;
    pan(delta[0] * step, delta[1] * step);
  };

  // A playing stream can still yield a blank frame during camera warm-up.
  function hasDetail(canvas) {
    const probe = document.createElement('canvas');
    probe.width = probe.height = 32;
    const ctx = probe.getContext('2d');
    ctx.drawImage(canvas, 0, 0, 32, 32);
    const data = ctx.getImageData(8, 8, 16, 16).data;
    let low = 765, high = 0;
    for (let i=0; i<data.length; i+=4) {
      const light = data[i]+data[i+1]+data[i+2];
      low = Math.min(low, light);
      high = Math.max(high, light);
    }
    return high - low > 8;
  }

  function review(image) {
    source = image;
    zoom.value = '1';
    panX = panY = 0;
    preview.tabIndex = source ? 0 : -1;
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
  apply.onclick = async () => {
    if (!source || preview.hidden) return;
    paint();
    if (!hasDetail(preview)) {
      status.textContent = 'The center looks blank. Reposition your face or try a new photo.';
      return;
    }
    const frozen = document.createElement('canvas');
    frozen.width = frozen.height = size;
    frozen.getContext('2d').drawImage(preview, 0, 0);
    setPortrait(slot, frozen);
    close();
    if (!document.querySelector('.player-gallery[open]')) {
      const { showPlayers } = await import('./player_gallery.js');
      if (!document.querySelector('.player-gallery[open]')) showPlayers(openStudio);
    }
    const gallery = document.querySelector('.player-gallery[open]');
    const angle = gallery?.querySelector('input[type=range]');
    if (angle) {
      angle.value = '0';
      angle.dispatchEvent(new Event('input', {bubbles:true}));
    }
    window.dispatchEvent(new CustomEvent('portrait-applied', {detail:{slot}}));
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
      status.textContent = 'Starting camera…';
      cameraTimer = setTimeout(() => {
        stopCamera();
        status.textContent = 'No camera frame received. Retry or upload a photo.';
      }, 12000);
      stream.getVideoTracks()[0]?.addEventListener('ended', () => {
        if (request !== generation) return;
        stopCamera();
        status.textContent = 'The camera disconnected. Retry or upload a photo.';
      });
      await video.play();
      function ready() {
        if (request !== generation) return;
        if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
          requestAnimationFrame(ready);
          return;
        }
        clearTimeout(cameraTimer);
        status.textContent = '';
        capture.hidden = false;
        capture.focus();
      }
      if (request !== generation) return;
      if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(ready);
      else requestAnimationFrame(ready);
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
    try {
      if (video.readyState < 2 || !frame.width || !frame.height) throw Error();
      frame.getContext('2d').drawImage(video, 0, 0);
      if (!hasDetail(frame)) throw Error();
    } catch {
      status.textContent = 'Blank camera frame. Check your lighting and take another photo.';
      return;
    }
    review(frame);
    preview.focus({preventScroll:true});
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
