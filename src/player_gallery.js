import * as THREE from 'three';
import { createHead, usesPortrait } from './head.js';
import { subscribePortrait } from './portraits.js';

// Match and gallery use separate WebGL contexts. Copy the actual sculpt but
// own every disposable GPU resource, retaining only the read-only canvas.
function copySculpt(source) {
  const copy = source.clone();
  copy.traverse(mesh => {
    if (!mesh.isMesh) return;
    mesh.geometry = mesh.geometry.clone();
    const material = mesh.material;
    mesh.material = material.clone();
    mesh.material.onBeforeCompile = material.onBeforeCompile;
    if (material.map) {
      const map = new THREE.CanvasTexture(material.map.image);
      map.colorSpace = material.map.colorSpace;
      map.anisotropy = material.map.anisotropy;
      mesh.material.map = map;
    }
  });
  return copy;
}

function dispose(group) {
  const resources = new Set();
  group.traverse(item => {
    if (!item.isMesh) return;
    resources.add(item.geometry);
    resources.add(item.material);
    if (item.material.map) resources.add(item.material.map);
  });
  for (const resource of resources) resource.dispose();
}

function releaseFallback(actor) {
  if (!actor.fallback) return;
  actor.fallback.userData.unsubscribe();
  dispose(actor.fallback);
  actor.fallback = null;
}

export function showPlayers(edit) {
  const dialog = document.createElement('dialog');
  dialog.className = 'portrait-studio player-gallery';
  dialog.setAttribute('aria-labelledby', 'gallery-title');
  dialog.innerHTML = `
    <header><h2 id="gallery-title">Players</h2><button data-close aria-label="Close players">×</button></header>
    <p role="status">Take a photo or upload one to see your face on court.</p>
    <div class="gallery-stage">
      <canvas aria-label="Three-dimensional portraits of players one and two"></canvas>
      <span>Player 1</span><span>Player 2</span>
    </div>
    <div class="portrait-pair">
      <button aria-label="Change Player 1 face">Change face</button>
      <button aria-label="Change Player 2 face">Change face</button>
    </div>
    <label>Turn heads<input type="range" min="-80" max="80" value="0"></label>
    <p class="portrait-note">Your photos stay in this tab. Reload to clear both portraits.</p>`;
  dialog.onkeydown = dialog.onkeyup = event => event.stopPropagation();
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.querySelectorAll('.portrait-pair button').forEach((button, index) => {
    button.onclick = () => edit(index ? 'p2' : 'p1', document.body);
  });
  document.body.append(dialog);
  dialog.showModal();

  const canvas = dialog.querySelector('canvas');
  const angle = dialog.querySelector('input');
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-.34, .34, .17, -.17, .01, 2);
  camera.position.z = 1;
  scene.add(new THREE.HemisphereLight(0xfff6f1, 0xe4efff, 1.55));
  const key = new THREE.DirectionalLight(0xffefdc, 1.8);
  key.position.set(2, 3, 4);
  const rim = new THREE.DirectionalLight(0xbbeeff, 3);
  rim.position.set(-2, 1, -2);
  scene.add(key, rim);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  } catch {
    dialog.querySelector('.gallery-stage').replaceChildren('3D preview unavailable on this device.');
    angle.parentElement.hidden = true;
    dialog.onclose = () => dialog.remove();
    return;
  }
  renderer.setSize(1120, 560, false);
  const status = dialog.querySelector('[role=status]');
  const actors = ['p1', 'p2'].map((slot, i) => {
    const head = new THREE.Group();
    const x = i ? .17 : -.17;
    head.position.set(x, .008, 0);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(.044, .058, .10, 32),
      new THREE.MeshStandardMaterial());
    neck.position.set(x, -.116, -.016);
    const shoulders = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24),
      new THREE.MeshStandardMaterial({color:i ? 0x207ae5 : 0xda433f}));
    shoulders.position.set(x, -.196, -.008);
    shoulders.scale.set(.16, .067, .108);
    scene.add(head, neck, shoulders);
    const actor = { slot, head, neck, last:null, fallback:null, image:null, label:'Player ' + (i+1) };
    actor.unsubscribe = subscribePortrait(slot, image => { actor.image = image; });
    return actor;
  });
  let frame, previous;
  function applied(event) {
    if (actors.some(actor => actor.slot === event.detail?.slot)) {
      angle.value = '0';
      previous = null;
    }
  }
  window.addEventListener('portrait-applied', applied);
  function update() {
    if (!dialog.open) return;
    frame = requestAnimationFrame(update);
    let dirty = previous !== angle.value;
    previous = angle.value;
    const messages = [];
    for (const actor of actors) {
      const engine = window.__argonSquash;
      const live = (actor.slot === 'p1' ? engine?.player : engine?.opponent)?.parts?.head;
      const available = !!live?.children[0];
      if (available) releaseFallback(actor);
      const source = available ? live : (actor.fallback ??= createHead(actor.slot));
      const mesh = source.children[0];
      if (actor.last !== mesh) {
        actor.last = mesh;
        dispose(actor.head);
        actor.head.clear();
        actor.head.add(copySculpt(mesh));
        actor.neck.material.color.copy(source.userData.skinColor);
        dirty = true;
      }
      actor.head.rotation.y = THREE.MathUtils.degToRad(angle.valueAsNumber);
      if (actor.image) {
        const matched = usesPortrait(source, actor.image);
        messages.push(!matched ? 'Updating ' + actor.label + '…'
          : available ? 'Your photo is on ' + actor.label + ' in the match.'
          : actor.label + ' photo preview. Waiting for the court.');
      }
    }
    const text = messages.join(' ') || 'Take a photo or upload one to see your face on court.';
    if (text !== status.textContent) status.textContent = text;
    if (dirty) renderer.render(scene, camera);
  }
  dialog.onclose = () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('portrait-applied', applied);
    for (const actor of actors) {
      actor.unsubscribe();
      releaseFallback(actor);
    }
    dispose(scene);
    renderer.dispose();
    renderer.forceContextLoss();
    dialog.remove();
  };
  update();
}
