import * as THREE from 'three';
import { subscribePortrait } from './portraits.js';

// Millimetres, from chin to crown. Each cross section gives height,
// half-width, front and rear depth, with a receding jaw behind the chin.
const sections = [
  [-116, 1, 72, 71], [-111, 24, 82, 34], [-92, 48, 84, -15],
  [-66, 63, 85, -47], [-36, 73, 84, -84], [-14, 77, 83, -98],
  [4, 76, 80, -105], [20, 76, 86, -108], [52, 79, 83, -104],
  [78, 72, 72, -93], [102, 53, 49, -71], [116, 30, 29, -45], [121, 1, -8, -9]
];
const { sin, cos, PI, exp, hypot } = Math;
const { lerp, clamp, smoothstep } = THREE.MathUtils;
function section(y) {
  const i = Math.max(1, sections.findIndex(row => row[0] >= y));
  const a = sections[i - 1], b = sections[i];
  const f = (y - a[0]) / (b[0] - a[0]);
  return [1, 2, 3].map(j => lerp(a[j], b[j], f));
}

function relief(x, y) {
  const hump = (cx, cy, w, h) => exp(-(((Math.abs(x) - cx) / w) ** 2 + ((y - cy) / h) ** 2));
  return 19 * hump(0, -34, 11, 13) + 11 * hump(0, -11, 9, 27)
    + 7 * hump(11, -39, 9, 7) + 4 * hump(0, -68, 23, 9)
    - 6 * hump(31, 2, 19, 12) + 4 * hump(40, -24, 21, 18);
}

function fit(points) {
  const height = points[152].y - points[10].y;
  const width = points[454].x - points[234].x;
  if (!(height > .22 && width > .15 && width / height < 1.25)) return null;
  const cx = (points[454].x + points[234].x) / 2;
  const ratio = clamp(width / height * 1.25, .9, 1.1);
  const scaleX = 152 * ratio / width;
  const scaleY = 186 / height;
  return {
    ratio,
    uv: (x, y) => [cx + x / scaleX, points[152].y - (y + 116) / scaleY],
    samples: points.slice(0, 468).map(p => [
      (p.x - cx) * scaleX, (points[152].y - p.y) * scaleY - 116,
      103 + (points[1].z - p.z) * scaleX
    ])
  };
}

// Smoothly blend measured depths into the cranium. Local interpolation also
// covers gaps between landmarks at the eyes and lips, without cutout holes.
function depth(samples, x, y, base) {
  let total = 0, weighted = 0;
  for (const [px, py, z] of samples) {
    const d = (px - x) ** 2 + (py - y) ** 2;
    if (d > 500) continue;
    const w = 1 / ((d + 15) ** 2);
    total += w;
    weighted += w * z;
  }
  return total ? lerp(base, clamp(weighted / total, base - 21, base + 21),
    .87 * smoothstep(total, 0, .00018)) : base;
}

function paint(canvas, mapping, color) {
  const size = canvas.width;
  const dst = document.createElement('canvas');
  dst.width = dst.height = size;
  const ctx = dst.getContext('2d');
  ctx.drawImage(canvas, 0, 0);
  const [u, v] = mapping.uv(31, -32);
  const pixels = ctx.getImageData(clamp(Math.round(u * size) - 4, 0, size - 8),
    clamp(Math.round(v * size) - 4, 0, size - 8), 8, 8).data;
  const rgb = [0, 0, 0];
  for (let i = 0; i < pixels.length; i += 4) {
    for (let j = 0; j < 3; j++) rgb[j] += pixels[i + j] / (64 * 255);
  }
  color.setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);
  const texture = new THREE.CanvasTexture(dst);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function sculpt(canvas, points, color, second) {
  const group = new THREE.Group();
  const fitted = points && fit(points);
  const mapping = fitted || { ratio: 1, uv: (x, y) => [.5 + x / 205, .5 - (y + 23) / 210] };
  const texture = canvas && paint(canvas, mapping, color);
  const skin = new THREE.MeshStandardMaterial({ color, roughness: .74 });
  const hair = new THREE.MeshStandardMaterial({ color: second ? 0x281914 : 0x39291f, roughness: .88 });
  const mesh = (geo, mat) => {
    const part = new THREE.Mesh(geo, mat);
    part.castShadow = true;
    group.add(part);
    return part;
  };
  const oval = (mat, x, y, z, w, h, d) => {
    const part = mesh(new THREE.SphereGeometry(1, 16, 12), mat);
    part.position.set(x, y, z);
    part.scale.set(w, h, d);
    return part;
  };
  const cols = 104, rows = 84;
  const skull = new THREE.PlaneGeometry(1, 1, cols, rows);
  const alpha = [];
  for (let j = 0; j <= rows; j++) {
    const y = lerp(121, -116, j / rows);
    const [radius, front, back] = section(y);
    for (let i = 0; i <= cols; i++) {
      const k = j * (cols + 1) + i;
      const theta = (i / cols * 2 - 1) * PI;
      const c = cos(theta), x = sin(theta) * radius * mapping.ratio;
      let z = lerp(back, front, (1 + c) / 2);
      z += Math.max(c, 0) * relief(x, y);
      const edge = hypot(x / (76 * mapping.ratio), (y + 23) / 96);
      const blend = smoothstep(c, .15, .56) * (1 - smoothstep(edge, .84, 1));
      if (fitted && blend) z = lerp(z, depth(fitted.samples, x, y, z), blend);
      skull.attributes.position.setXYZ(k, x, y, z);
      const [u, v] = mapping.uv(x, y);
      skull.attributes.uv.setXY(k, u, 1 - v);
      alpha.push(1, 1, 1, blend * smoothstep(Math.min(u, v, 1-u, 1-v), 0, .035));
    }
  }
  skull.computeVertexNormals();
  mesh(skull, skin);
  if (texture) {
    skull.setAttribute('color', new THREE.Float32BufferAttribute(alpha, 4));
    mesh(skull, new THREE.MeshStandardMaterial({
      map: texture, roughness: .92, vertexColors: true, transparent: true,
      depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
    }));
  }
  const cap = new THREE.PlaneGeometry(1, 1, 80, 28);
  for (let k = 0; k < cap.attributes.position.count; k++) {
    const a = (k % 81 / 80 * 2 - 1) * PI;
    const end = -43 + 66 * smoothstep(cos(a), -.88, .15)
      + 41 * smoothstep(cos(a), .35, .82) + 4 * sin(6 * a);
    const t = Math.floor(k / 81) / 28;
    const y = lerp(121, end, t);
    const [r, f, b] = section(y);
    const lift = (second ? 4 : 8) * (1 - t) + 1.5 * sin(29*a + 4*t) * t;
    cap.attributes.position.setXYZ(k, sin(a) * (r * mapping.ratio + 3 + lift),
      y + lift, lerp(b, f, (1 + cos(a)) / 2) + (3 + lift) * cos(a));
  }
  cap.computeVertexNormals();
  mesh(cap, hair);
  for (const side of [-1, 1]) {
    const ear = oval(skin, side * 75 * mapping.ratio, -17, -5, 10, 26, 13);
    ear.rotation.z = -.14 * side;
    if (!canvas) {
      const white = new THREE.MeshStandardMaterial({ color: 0xd7cbc0 });
      oval(white, side * 31, 0, 68, 12, 4.7, 5).rotation.y = side * .45;
      oval(hair, side * 31, 0, 73, 4, 4, 2);
      oval(hair, side * 31, 15, 76, 17, 2.8, 3).rotation.y = side * .45;
      oval(hair, side * 8, -41, 96, 3, 1.3, 2);
    }
  }
  if (!canvas) {
    const lips = new THREE.MeshStandardMaterial({color: color.clone().multiply(new THREE.Color(0xcf8882))});
    oval(lips, 0, -67, 86, 21, 3.8, 3.5);
    oval(hair, 0, -67, 89, 17, .8, 1);
  }
  group.scale.setScalar(.001);
  return group;
}

export function createHead(slot) {
  const head = new THREE.Group();
  const base = slot === 'p2' ? 0x97583d : 0xc98a64;
  const skin = head.userData.skinColor = new THREE.Color(base);
  let revision = 0;
  function replace(canvas, points) {
    const next = sculpt(canvas, points, skin.setHex(base), slot === 'p2');
    const resources = new Set();
    head.traverse(child => {
      if (child.isMesh) {
        resources.add(child.geometry);
        resources.add(child.material);
        if (child.material.map) resources.add(child.material.map);
      }
    });
    head.clear();
    for (const resource of resources) resource.dispose();
    head.add(next);
    head.userData.fit = points && fit(points) ? 'landmarks' : canvas ? 'projection' : 'default';
  }
  head.userData.unsubscribe = subscribePortrait(slot, canvas => {
    const current = ++revision;
    replace(canvas, null);
    if (canvas) import("./landmarks.js").then(module => module.landmarks(canvas)).then(points => {
      if (current === revision && points) replace(canvas, points);
    }).catch(() => { /* Keep the sculpted projection if the model chunk is unavailable. */ });
  });
  return head;
}
