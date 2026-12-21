/// <reference types="vite/client" />
import * as THREE from 'three';
import logoUrl from '../assets/rochefavico.webp';

let logoPromise;

/** Decode the exact operator-supplied mark once, before either banner is created. */
export function loadStadiumLogo() {
  return logoPromise ??= (async () => {
    try {
      const image = new Image();
      image.src = logoUrl;
      await image.decode();
      return image;
    } catch (error) {
      console.warn('[StadiumBranding] Could not decode the supplied stadium logo; retaining the wordmark:', error);
      return null;
    }
  })();
}

/** Draw the source mark with its original aspect ratio and alpha, without new artwork. */
function drawOriginalLogo(ctx, logo, centerX, centerY) {
  if (!logo?.naturalWidth || !logo?.naturalHeight) return;
  const scale = Math.min(256 / logo.naturalWidth, 256 / logo.naturalHeight);
  const width = logo.naturalWidth * scale;
  const height = logo.naturalHeight * scale;
  ctx.drawImage(logo, centerX - width / 2, centerY - height / 2, width, height);
}

/** Shared banner canvas composition; retain the GLTF and plane UV flips. */
export function createRocheSquashStadiumBannerTexture(renderer, logo, { flipY = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawOriginalLogo(ctx, logo, 232, 256);
  drawOriginalLogo(ctx, logo, 1816, 256);

  // Existing central stadium wordmark, unchanged.
  const text = 'ROCHE SQUASH';
  const centerX = 1024;
  const centerY = 264;
  const maxTextWidth = 1090;

  ctx.save();
  ctx.font = 'italic 900 148px "Inter", "Segoe UI", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  // Extruded 3D stadium drop-shadow layers matching the classic show-court signage
  for (let d = 14; d >= 4; d -= 2) {
    ctx.fillStyle = d > 9 ? 'rgba(22, 42, 30, 0.55)' : '#4e6354';
    ctx.fillText(text, centerX + d, centerY + d * 0.95, maxTextWidth);
  }

  // Subtle dark-emerald outline for crisp stadium separation
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#3b4f41';
  ctx.strokeText(text, centerX, centerY, maxTextWidth);

  // Pure luminous white face
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, centerX, centerY, maxTextWidth);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = flipY;
  if (renderer?.capabilities?.getMaxAnisotropy) {
    tex.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  }
  tex.needsUpdate = true;
  return tex;
}
