import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Court metres: the handle's butt is y=0, the string face is in the XY
// plane, and +Y runs towards the tip. Gameplay owns the actor's racketPivot.
const STATIONS = [
  [.310, 0], [.353, .049], [.410, .080], [.480, .094],
  [.550, .094], [.610, .077], [.655, .046], [.678, 0]
];
const ANCHORS = Object.freeze({ grip: .0976, throat: .310, center: .500, tip: .686 });
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function mesh(group, geometry, material, name) {
  const item = new THREE.Mesh(geometry, material);
  item.name = name;
  item.castShadow = item.receiveShadow = true;
  group.add(item);
  return item;
}

function cylinder(group, material, name, bottom, top, bottomRadius, topRadius, sides = 12) {
  const item = mesh(group, new THREE.CylinderGeometry(topRadius, bottomRadius, top - bottom, sides), material, name);
  item.position.y = (bottom + top) / 2;
  return item;
}

// Intersect a grid line with the same sampled contour used for the hoop.
// Stop each string just inside the tube so it enters its frame rather than
// leaving a gap, but cannot protrude through the outer edge.
function intersections(contour, axis, value) {
  const across = axis === 'x' ? 'y' : 'x';
  const hits = [];
  for (let i = 1; i < contour.length; i++) {
    const a = contour[i - 1], b = contour[i];
    if ((a[axis] <= value && value < b[axis]) || (b[axis] <= value && value < a[axis])) {
      const t = (value - a[axis]) / (b[axis] - a[axis]);
      hits.push(THREE.MathUtils.lerp(a[across], b[across], t));
    }
  }
  if (hits.length < 2) return null;
  const start = Math.min(...hits) + .004;
  const end = Math.max(...hits) - .004;
  return end - start >= .012 ? [start, end] : null;
}

function stringGeometry(a, b) {
  const direction = new THREE.Vector3().subVectors(b, a);
  const string = new THREE.CylinderGeometry(.00085, .00085, direction.length(), 6);
  const rotation = new THREE.Quaternion().setFromUnitVectors(Y_AXIS, direction.normalize());
  string.applyQuaternion(rotation);
  string.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return string;
}

export function createSquashRacquet(paletteKey) {
  const group = new THREE.Group();
  group.name = 'SquashRacquet';
  group.userData.racquetAnchors = { ...ANCHORS };

  const graphite = new THREE.Color(0x343b43);
  const accentColor = new THREE.Color(paletteKey === 'p2' ? 0x37aef7 : 0xf45a4d);
  const frame = new THREE.MeshStandardMaterial({ color: graphite, roughness: .57, metalness: .20 });
  const rim = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .57, metalness: .20 });
  const accent = new THREE.MeshStandardMaterial({ color: accentColor, roughness: .55, metalness: .12 });
  const grip = new THREE.MeshStandardMaterial({ color: 0x222329, roughness: .95 });
  const wrap = new THREE.MeshStandardMaterial({ color: 0x41414a, roughness: .90 });
  const strings = new THREE.MeshStandardMaterial({ color: 0xe1e6dc, roughness: .65 });

  const points = STATIONS.map(([y, x]) => new THREE.Vector3(x, y, 0));
  const mirrored = STATIONS.slice(1, -1).reverse().map(([y, x]) => new THREE.Vector3(-x, y, 0));
  const curve = new THREE.CatmullRomCurve3([...points, ...mirrored], true, 'centripetal');
  const radialSegments = 12, tubularSegments = 160;
  const hoop = new THREE.TubeGeometry(curve, tubularSegments, .008, radialSegments, true);
  const colors = [];
  for (let i = 0; i <= tubularSegments; i++) {
    const at = curve.getPointAt(i / tubularSegments);
    // Mirror the accent along both shoulders; both faces stay recognisable.
    const t = THREE.MathUtils.smoothstep(at.y, .550, .568) *
      (1 - THREE.MathUtils.smoothstep(at.y, .615, .630));
    const color = graphite.clone().lerp(accentColor, t);
    for (let j = 0; j <= radialSegments; j++) colors.push(color.r, color.g, color.b);
  }
  hoop.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  mesh(group, hoop, rim, 'TeardropFrame');

  cylinder(group, frame, 'Shaft', .155, .310, .0085, .0075);
  cylinder(group, grip, 'Grip', .012, .174, .016, .015, 12);
  cylinder(group, frame, 'ButtCap', 0, .014, .019, .017, 12);
  cylinder(group, accent, 'Collar', .170, .183, .0155, .0095);
  // The thin helical seam gives the overgrip its wrapped appearance.
  const seam = [];
  for (let i = 0; i <= 120; i++) {
    const t = i / 120;
    const angle = t * 9 * Math.PI * 2;
    const radius = THREE.MathUtils.lerp(.016, .015, t);
    seam.push(new THREE.Vector3(radius * Math.cos(angle), .016 + .150 * t, radius * Math.sin(angle)));
  }
  mesh(group, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(seam), 160, .0008, 5, false), wrap, 'GripWrap');

  // Thin crossed strings share one geometry and one material. The tiny Z
  // separation prevents coplanar intersections while reading as one bed.
  const contour = curve.getSpacedPoints(tubularSegments);
  const segments = [];
  for (let col = -6; col <= 6; col++) {
    const x = col * .0135;
    const limits = intersections(contour, 'x', x);
    if (!limits) continue;
    segments.push(stringGeometry(
      new THREE.Vector3(x, limits[0], .00075),
      new THREE.Vector3(x, limits[1], .00075)
    ));
  }
  for (let row = 0; row < 22; row++) {
    const y = .331 + row * .0155;
    const limits = intersections(contour, 'y', y);
    if (!limits) continue;
    segments.push(stringGeometry(
      new THREE.Vector3(limits[0], y, -.00075),
      new THREE.Vector3(limits[1], y, -.00075)
    ));
  }
  mesh(group, mergeGeometries(segments), strings, 'StringBed');
  segments.forEach(segment => segment.dispose());

  return group;
}
