import * as THREE from 'three';
import { subscribePortrait } from './portraits.js';

// Millimetres, from chin to crown. Each cross section gives height,
// half-width, front and rear depth, with a receding jaw behind the chin.
const sections = [
  [-116, 1, 72, 71], [-112, 25, 84, 45], [-102, 43, 85, 19], [-84, 58, 83, -23],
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

function fit(points, aspect = 1) {
  const height = points[152].y - points[10].y;
  const width = points[454].x - points[234].x;
  if (!(height > .22 && width > .15 && width / height < 1.25)) return null;
  const cx = (points[454].x + points[234].x) / 2;
  const ratio = clamp(width * aspect / height * 1.25, .9, 1.1);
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

// Confirm the actual texture belongs to the session image, without putting
// personal imagery into Three.js userData, serialization, or replay records.
const textureSource = new WeakMap();
export function usesPortrait(head, canvas) {
  if (!canvas || !head) return false;
  return !!head.children[0]?.children.some(mesh =>
    mesh.visible && mesh.material?.visible && textureSource.get(mesh.material.map) === canvas);
}

function paint(canvas, mapping, color) {
  const { width, height } = canvas;
  const dst = document.createElement('canvas');
  dst.width = width;
  dst.height = height;
  const ctx = dst.getContext('2d');
  ctx.drawImage(canvas, 0, 0);
  const [u, v] = mapping.uv(31, -32);
  const pixels = ctx.getImageData(clamp(Math.round(u * width) - 4, 0, width - 8),
    clamp(Math.round(v * height) - 4, 0, height - 8), 8, 8).data;
  const rgb = [0, 0, 0];
  for (let i = 0; i < pixels.length; i += 4) {
    for (let j = 0; j < 3; j++) rgb[j] += pixels[i + j] / (64 * 255);
  }
  color.setRGB(rgb[0], rgb[1], rgb[2], THREE.SRGBColorSpace);
  const texture = new THREE.CanvasTexture(dst);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  textureSource.set(texture, canvas);
  return texture;
}

// Shared starter portraits never enter the user's session store or invoke ML.
// Precomputed coordinates are relative to each half, including non-square crops.
let starters;
function loadStarters() {
  if (starters) return starters;
  const image = new Image();
  image.src = '/assets/face/players.png';
  starters = Promise.all([
    image.decode(),
    fetch('/assets/face/players.json').then(response => {
      if (!response.ok) throw new Error('Starter face data unavailable');
      return response.json();
    })
  ]).then(([, data]) => [0, 1].map(index => {
    const canvas = document.createElement('canvas');
    const width = image.naturalWidth / 2;
    canvas.width = width;
    canvas.height = image.naturalHeight;
    canvas.getContext('2d').drawImage(image, index * width, 0, width, canvas.height,
      0, 0, width, canvas.height);
    const points = data[index];
    if (points?.length < 468 || !points.every(p => [p.x, p.y, p.z].every(Number.isFinite))) {
      throw new Error('Invalid starter landmark data');
    }
    return { canvas, points };
  })).catch(error => {
    starters = null;
    throw error;
  });
  return starters;
}

// Ring a swept crown with fine ridges, or shape irregular coils in a shorter crop.
// Vertex pigmentation follows the strands, darkening the roots and valleys.
function hairGeometry(ratio, second) {
  const cols = 166, rows = 54;
  const cap = new THREE.PlaneGeometry(1, 1, cols, rows);
  const shades = [];
  for (let k = 0; k < cap.attributes.position.count; k++) {
    const a = (k % (cols + 1) / cols * 2 - 1) * PI;
    const t = Math.floor(k / (cols + 1)) / rows;
    const c = cos(a);
    const front = smoothstep(c, .15, .88);
    const end = -49 + 66 * smoothstep(c, -.75, .13)
      + 51 * smoothstep(c, .32, .72) + 4 * sin(5 * a) + 1.3 * sin(31 * a);
    const y = lerp(121, end, t);
    const [radius, f, b] = section(y);
    const grain = sin(67*a + 8*t + sin(30*t)) * sin(49*t + 13*a);
    const wave = second ? sin(37*a + 3*sin(t*23)) * sin(39*t + 2*sin(19*a))
      : sin(27*a + 9*t + 1.3*sin(6*t + 4*a));
    const strands = (.6 * wave + .4 * grain) * smoothstep(t, 0, .24);
    const bulk = second ? 8 + 4 * strands : 9 + 10 * front + 3 * strands;
    const lift = (1 - smoothstep(t, .4, 1)) * bulk;
    const margin = (2.9 + .47 * lift + strands * 1.8) * smoothstep(t, 0, .12) * (1 - .92 * smoothstep(t, .89, 1));
    cap.attributes.position.setXYZ(k,
      sin(a) * (radius * ratio + margin) + (second ? 0 : -.28 * lift * front),
      y + lift * smoothstep(t, 0, .18) + (second ? 8 : 13) * (1 - smoothstep(t, 0, .18)),
      lerp(b, f, (1 + c) / 2) + margin * c);
    const shade = .85 + .65 * strands - .36 * t;
    shades.push(shade, shade, shade);
  }
  cap.setAttribute('color', new THREE.Float32BufferAttribute(shades, 3));
  cap.computeVertexNormals();
  return cap;
}

function sculpt(canvas, points, color, second) {
  const group = new THREE.Group();
  const fitted = points && fit(points, canvas.width / canvas.height);
  const mapping = fitted || { ratio: 1, uv: (x, y) => [.5 + x / 205, .5 - (y + 23) / 210] };
  const texture = canvas && paint(canvas, mapping, color);
  const skin = new THREE.MeshStandardMaterial({ color, roughness: .74 });
  const hair = new THREE.MeshStandardMaterial({ color: second ? 0x211a1c : 0x3b281f, vertexColors: true, roughness: .77 });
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
  if (texture) {
    // A single opaque surface survives depth prepasses and transparent-object
    // sorting. The fourth vertex component fades the photo into the skin.
    skull.setAttribute('color', new THREE.Float32BufferAttribute(alpha, 4));
    const face = new THREE.MeshStandardMaterial({
      color, map: texture, roughness: .88, vertexColors: true
    });
    face.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <map_fragment>', `
          vec4 portrait = texture2D(map, vMapUv);
          diffuseColor.rgb = mix(diffuseColor.rgb, portrait.rgb, vColor.a * portrait.a);
        `)
        .replace('#include <color_fragment>', '');
    };
    mesh(skull, face);
  } else {
    mesh(skull, skin);
  }
  mesh(hairGeometry(mapping.ratio, second), hair);
  const fold = new THREE.MeshStandardMaterial({ color: color.clone().multiplyScalar(.55) });
  for (const side of [-1, 1]) {
    const x = side * 75 * mapping.ratio;
    const ear = oval(skin, x, -17, -5, 10, 26, 13);
    ear.rotation.z = -.14 * side;
    oval(fold, x + side * 5, -16, 2, 5, 15, 5).rotation.z = -.12 * side;
    oval(skin, x + side * 3, -23, 6, 4, 8, 4);
    oval(skin, x + side, -37, -1, 6, 8, 8);
    if (!canvas) {
      // Restrained eyelid and brow relief for loading and asset failures.
      const brow = new THREE.MeshStandardMaterial({ color: 0x39251b });
      oval(brow, side * 31, 15, 76, 17, 2.6, 3).rotation.y = side * .45;
      oval(fold, side * 31, 0, 69, 13, 1.4, 3).rotation.y = side * .45;
      oval(fold, side * 8, -41, 96, 3, 1.3, 2);
    }
  }
  if (!canvas) {
    const lips = new THREE.MeshStandardMaterial({color: color.clone().multiply(new THREE.Color(0xcf8882))});
    oval(lips, 0, -67, 86, 21, 3.8, 3.5);
    oval(fold, 0, -67, 89, 17, .8, 1);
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
  const unsubscribe = subscribePortrait(slot, canvas => {
    const current = ++revision;
    replace(canvas, null);
    if (!canvas) {
      if (typeof Image !== 'undefined') loadStarters().then(pair => {
        if (current !== revision) return;
        const starter = pair[slot === 'p2' ? 1 : 0];
        replace(starter.canvas, starter.points);
        head.userData.fit = 'default';
      }).catch(() => { /* The in-memory neutral athlete remains playable. */ });
      return;
    }
    import("./landmarks.js").then(module => module.landmarks(canvas)).then(points => {
      if (current === revision && points) replace(canvas, points);
    }).catch(() => { /* Keep the sculpted projection if the model chunk is unavailable. */ });
  });
  head.userData.unsubscribe = () => {
    ++revision;
    unsubscribe();
  };
  return head;
}
