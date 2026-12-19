const cacheName = 'squash-portrait-1.23.07592', files = ["/arcade-briefing.css","/companion.html","/court-hud.css","/deployment.json","/favicon.ico","/icon-192.png","/icon-512.png","/index.html","/manifest.webmanifest","/styles.css","/assets/index-BBGCJPhy.js","/assets/landmarks-DfZFOD5P.js","/assets/player_gallery-B-Z5K5lE.js","/assets/portraits-PuXqsj-D.css","/assets/vision_bundle-DEDNGMSR.js","/assets/vision_wasm_internal-D72jwFTx.js","/assets/vision_wasm_internal-owMZG9c9.wasm","/icons/red-mii-racquet.svg","/assets/face/face_landmarker.task","/assets/face/players.json","/assets/face/players.png","/assets/models/stadium_court.glb","/assets/models/tennis_ball.glb","/assets/models/tennis_net.glb","/assets/models/tennis_racket.glb","/assets/mediapipe/hands/hand_landmark_full.tflite","/assets/mediapipe/hands/hand_landmark_lite.tflite","/assets/mediapipe/hands/hands.binarypb","/assets/mediapipe/hands/hands_solution_packed_assets.data","/assets/mediapipe/hands/hands_solution_simd_wasm_bin.wasm","/assets/mediapipe/hands/hands_solution_wasm_bin.wasm"];
// cacheName and files are injected by Vite. Never cache room, API or portrait data.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('squash-portrait-') && key !== cacheName)
      .map(key => caches.delete(key))
  )));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== 'GET') return;
  const path = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!files.includes(path)) return;
  event.respondWith(caches.open(cacheName).then(async cache =>
    (await cache.match(path)) || fetch(event.request)));
});
