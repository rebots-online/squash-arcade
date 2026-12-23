// A seated crowd on dark tiers around the court. Three instanced parts per
// pose (cloth, skin, dark trousers and hair) keep it to a few draw calls.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const V = (...p) => new T.Vector3(...p);
const seeded = n => { const v = Math.sin(n*127.1)*43758.5453; return v-Math.floor(v); };

function ball(x,y,z,w,h,d) { return new T.SphereGeometry(1,10,8).scale(w,h,d).translate(x,y,z); }
function bone(a,b,ra,rb) {
  const d = b.clone().sub(a), g = new T.CylinderGeometry(rb,ra,d.length(),8,1);
  return g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())).translate(...a.clone().add(b).multiplyScalar(.5));
}
// Origin on the seat; the person faces +Z. `lean` and `hands` vary the pose.
function person(lean,hands) {
  const chest = V(0,.40,-.02+lean), neck = V(0,.55,lean*1.25);
  const cloth = [ball(0,.10,-.02,.17,.13,.13), ball(chest.x,chest.y-.12,chest.z-lean*.35,.165,.20,.115), ball(chest.x,chest.y,chest.z,.195,.15,.115)];
  const skin = [bone(neck.clone().add(V(0,-.06,0)),neck.clone().add(V(0,.08,.01)),.055,.05), ball(neck.x,neck.y+.17,neck.z+.03,.075,.105,.092)];
  // Hair: a cap around the same centre as the head, tilted back off the face.
  const hair = new T.SphereGeometry(1,20,10,0,2*Math.PI,0,Math.PI*.5).rotateX(-.9)
    .scale(.075*1.08,.105*1.08,.092*1.08).translate(neck.x,neck.y+.17,neck.z+.03);
  const dark = [hair];
  for (const s of [-1,1]) {
    const shoulder = V(s*.19,.46,chest.z), elbow = V(s*.25,.20,chest.z+.08), hand = V(s*hands[0],hands[1],.27+lean+hands[2]);
    cloth.push(ball(...shoulder,.065,.07,.065), bone(shoulder,elbow,.056,.045), bone(elbow,elbow.clone().lerp(hand,.7),.044,.036));
    skin.push(bone(elbow.clone().lerp(hand,.68),hand,.03,.026), ball(...hand,.038,.03,.05));
    const hip = V(s*.09,.04,0), knee = V(s*.13,.06,.43), foot = V(s*.13,-.40,.46);
    dark.push(bone(hip,knee,.085,.062), ball(...knee,.062,.062,.062), bone(knee,foot,.056,.04), ball(foot.x,foot.y-.03,foot.z+.06,.045,.04,.12));
  }
  return [cloth,skin,dark].map(parts => mergeGeometries(parts));
}

export function createSeatedCrowd(low) {
  const group = new T.Group(), seats = [], steps = [];
  group.name = 'SeatedCrowd';
  const rows = low ? 4 : 6, pitch = low ? .72 : .58, rise = .36, depth = .82;
  for (let row=0;row<rows;row++) {
    const y = .42+row*rise;
    for (const side of [-1,1]) {
      const x = side*(4.5+row*depth);
      steps.push([x,(y-.42)/2-.02,-.5,depth,Math.max(.04,y-.42),15]);
      for (let z=-7.6;z<6.6;z+=pitch) seats.push([x,y,z,-side*Math.PI/2]);
    }
    const z = -6.6-row*depth;
    steps.push([0,(y-.42)/2-.02,z,8.2,Math.max(.04,y-.42),depth]);
    for (let x=-3.9;x<4;x+=pitch) seats.push([x,y,z,0]);
  }
  const tier = new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x07090d,roughness:.9}),steps.length);
  steps.forEach(([x,y,z,w,h,d],i) => tier.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z)));
  group.add(tier);
  // Muted clothes: a real crowd in the dark is mostly navy, black and grey.
  const clothes = [0x1b2233,0x0f1218,0x3a3f49,0x24314d,0x5d6470,0x4a2a2e,0x7d8794,0x2b3a35,0x15181f];
  const skins = [0xc08a68,0x7f4b32,0xe0ab8a,0x593629,0xa87050];
  const darks = [0x14171d,0x1d2430,0x2a211c,0x0e0f12];
  const poses = [person(.02,[.12,.13,.02]),person(.10,[.05,.14,.10]),person(-.02,[.16,.12,-.03])];
  const taken = seats.filter((_,i) => seeded(i+3) > .07), dummy = new T.Object3D();
  poses.forEach((parts,p) => {
    const mine = taken.map((s,i) => [s,i]).filter(([,i]) => i%3 === p);
    parts.forEach((geometry,part) => {
      const mesh = new T.InstancedMesh(geometry,new T.MeshStandardMaterial({roughness:.85,envMapIntensity:.35}),mine.length);
      mine.forEach(([[x,y,z,yaw],i],n) => {
        dummy.position.set(x+(seeded(i)-.5)*.06,y,z+(seeded(i+9)-.5)*.10);
        dummy.rotation.set(0,yaw+(seeded(i+5)-.5)*.5,0);
        dummy.scale.setScalar(.95+.12*seeded(i+2));
        dummy.updateMatrix();
        mesh.setMatrixAt(n,dummy.matrix);
        const palette = [clothes,skins,darks][part];
        mesh.setColorAt(n,new T.Color(palette[Math.floor(seeded(i*1.7+part)*palette.length)]).multiplyScalar(.42));
      });
      mesh.computeBoundingSphere();
      group.add(mesh);
    });
  });
  return group;
}
