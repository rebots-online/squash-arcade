/// <reference types="vite/client" />
import loader from '@mediapipe/tasks-vision/vision_wasm_internal.js?url';
import binary from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url';

let loading;

async function initialize() {
  const { FaceLandmarker } = await import('@mediapipe/tasks-vision');
  return FaceLandmarker.createFromOptions(
    { wasmLoaderPath: loader, wasmBinaryPath: binary },
    {
      baseOptions: { modelAssetPath: './assets/face/face_landmarker.task' },
      runningMode: 'IMAGE',
      numFaces: 1
    }
  );
}

// Doubles partners share a canvas. Keep the result only while its portrait exists.
const fits = new WeakMap();
export function landmarks(canvas) {
  if (!fits.has(canvas)) {
    loading ??= initialize().catch(error => {
      loading = null;
      throw error;
    });
    fits.set(canvas, loading.then(model => model.detect(canvas).faceLandmarks[0] ?? null)
      .catch(() => null));
  }
  return fits.get(canvas);
}
