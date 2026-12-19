import * as THREE from 'three';
import { createHead } from './head.js';

// Use the match generator with its live local portrait subscription. One shared
// viewport shows both athletes, and draws only when geometry or angle changes.
export function showPlayers(edit) {
  const dialog = document.createElement('dialog');
  dialog.className = 'portrait-studio player-gallery';
  dialog.setAttribute('aria-labelledby', 'gallery-title');
  dialog.innerHTML = `
    <header><h2 id="gallery-title">Players</h2><button data-close aria-label="Close players">×</button></header>
    <p>Take a photo or upload one to see your face on court.</p>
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
  const actors = ['p1', 'p2'].map((slot, i) => {
    const head = createHead(slot);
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
    return { head, neck, last:null };
  });
  let frame, previous;
  function update() {
    if (!dialog.open) return;
    frame = requestAnimationFrame(update);
    if (previous === angle.value && actors.every(a => a.last === a.head.children[0])) return;
    previous = angle.value;
    for (const actor of actors) {
      actor.last = actor.head.children[0];
      actor.head.rotation.y = THREE.MathUtils.degToRad(angle.valueAsNumber);
      actor.neck.material.color.copy(actor.head.userData.skinColor);
    }
    renderer.render(scene, camera);
  }
  dialog.onclose = () => {
    cancelAnimationFrame(frame);
    for (const {head} of actors) head.userData.unsubscribe();
    const resources = new Set();
    scene.traverse(item => {
      if (!item.isMesh) return;
      resources.add(item.geometry);
      resources.add(item.material);
      if (item.material.map) resources.add(item.material.map);
    });
    for (const resource of resources) resource.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    dialog.remove();
  };
  update();
}
