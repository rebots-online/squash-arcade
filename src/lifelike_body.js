// One continuous skinned human driven by the existing athlete rig.
// Reads the finished hip, grip and shoe targets. It never writes to
// gameplay state, the racket or the original pivots. ?body=classic switches back.
import * as T from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const V = (x=0,y=0,z=0) => new T.Vector3(x,y,z);
function initialChoice() {
  // Node has no page to show a body on, and no way to fetch the model.
  if (typeof location === 'undefined') return false;
  const known = v => v === 'lifelike' || v === 'classic';
  let choice = new URLSearchParams(location.search).get('body');
  if (!known(choice)) {
    try { choice = localStorage.getItem('body'); } catch { choice = null; }
  }
  return choice !== 'classic';
}
export let lifelikeBody = initialChoice();

export function chooseBody(lifelike) {
  lifelikeBody = lifelike;
  // Blocked storage only costs the memory of the choice, not the switch.
  try { localStorage.setItem('body',lifelike ? 'lifelike' : 'classic'); } catch {}
}

let source;
// Relative so subfolder and Tauri builds resolve it. A failure is kept, and reported once.
export const loadBody = () => source ??= new GLTFLoader().loadAsync('./assets/models/athlete.glb')
  .catch(error => {
    console.error('Lifelike body unavailable; keeping the original athlete',error);
    return null;
  });

// Right-handed basis: x along the segment, y the hinge axis made square to it.
const bx = V(), by = V(), bz = V(), m4 = new T.Matrix4();
function frame(out, along, hinge) {
  bx.copy(along).normalize();
  by.copy(hinge).addScaledVector(bx,-hinge.dot(bx)).normalize();
  bz.crossVectors(bx,by);
  return out.setFromRotationMatrix(m4.makeBasis(bx,by,bz));
}
const between = (rest, pose) => pose.clone().multiply(rest.clone().invert());

const NOISE = `
  varying vec3 vRest;
  float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
  vec3 bump(vec3 n, vec3 pos, float h, float face){
    vec3 dx=dFdx(pos),dy=dFdy(pos),a=cross(dy,n),b=cross(n,dx);float d=dot(dx,a)*face;
    return normalize(abs(d)*n-sign(d)*(dFdx(h)*a+dFdy(h)*b));}`;
function procedural(material, colour, height) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRest;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE)
      .replace('#include <color_fragment>',colour)
      .replace('#include <normal_fragment_maps>',`{float fade=1.-smoothstep(.0008,.004,length(fwidth(vRest)));
        normal=bump(normal,-vViewPosition,(${height})*fade,faceDirection);}`);
  };
  material.customProgramCacheKey = () => colour+height;
  return material;
}
function materials(kit) {
  const glsl = c => `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`;
  const cloth = (base, colour) => procedural(new T.MeshPhysicalMaterial({
    color:base, roughness:.78, sheen:.35, sheenRoughness:.5, sheenColor:base.clone().lerp(new T.Color(1,1,1),.35)
  }), colour, 'sin(vRest.x*2600.)*sin(vRest.y*2600.)*.00012+vn(vRest*160.)*.00025');
  return {
    skin: procedural(new T.MeshPhysicalMaterial({color:kit.skin.color, roughness:.56, specularIntensity:.55,
      sheen:.25, sheenRoughness:.6, sheenColor:new T.Color(0xff9a78)}), `
      float mottled=vn(vRest*38.)*.6+vn(vRest*130.)*.4;
      diffuseColor.rgb*=mix(vec3(.90,.84,.81),vec3(1.05,1.03,1.02),mottled);`,
      'vn(vRest*900.)*.00022+vn(vRest*300.)*.0003'),
    jersey: cloth(kit.shirt.color, `
      float panel=smoothstep(.0,.006,abs(vRest.x)-(.138+.03*smoothstep(1.02,1.3,vRest.y)))*(1.-smoothstep(1.27,1.30,vRest.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.42,panel);
      float piping=1.-smoothstep(.002,.0035,abs(abs(vRest.x)-(.138+.03*smoothstep(1.02,1.3,vRest.y))));
      diffuseColor.rgb=mix(diffuseColor.rgb,${glsl(kit.accent.color)},piping*(1.-smoothstep(1.27,1.28,vRest.y)));
      float collar=smoothstep(.0,.002,vRest.y-(1.527-.045*clamp((vRest.z+.02)/.1,0.,1.)))*(1.-step(.13,abs(vRest.x)));
      diffuseColor.rgb=mix(diffuseColor.rgb,${glsl(kit.accent.color)},collar);
      diffuseColor.rgb*=.95+.08*vn(vRest*26.);`),
    shorts: cloth(kit.shorts.color, `
      diffuseColor.rgb*=.92+.14*vn(vRest*30.);`),
    socks: cloth(kit.white.color, `
      diffuseColor.rgb*=.86+.14*smoothstep(-.6,.4,sin(atan(vRest.z,abs(vRest.x)-.18)*44.));`)
  };
}

export function setBody(actor, lifelike) {
  if (!actor.rig) return;
  actor.wantsLifelike = lifelike;
  if (actor.lifelike) showBody(actor);
  else if (lifelike) loadBody().then(gltf => {
    // Built after the caller finishes, so the YOU jersey marks already exist.
    if (!gltf) return;
    actor.lifelike ??= buildBody(actor,gltf);
    showBody(actor);
  }).catch(error => console.error('Lifelike body could not be built',error));
}

function showBody(actor) {
  const body = actor.lifelike, on = actor.wantsLifelike;
  if (body.group.visible === on) return;
  body.group.visible = on;
  if (on) body.restore = hideClassic(actor);
  else body.restore();
}

// Hide only the parts replaced here: the photo head and court shoes stay.
// Returns the way back to exactly what was showing before.
function hideClassic(actor) {
  const {rig} = actor, undo = [];
  const hide = o => {
    const was = o.visible;
    o.visible = false;
    undo.push(() => { o.visible = was; });
  };
  for (const part of rig.limbs) {
    hide(part.upper); hide(part.lower);
    if (part.arm) part.end.children.forEach(hide);
  }
  for (const c of rig.hipPivot.children) {
    if (c === actor.parts.head) continue;
    if (/^YouJersey/.test(c.name)) {
      const was = c.position.z;
      c.position.z = Math.sign(was)*.166;
      undo.push(() => { c.position.z = was; });
    } else hide(c);
  }
  return () => undo.forEach(f => f());
}

function buildBody(actor, gltf) {
  const {rig, model} = actor;
  const body = {bones:{}, rest:{}, side:{}};
  const mats = materials(rig.kit), nodes = [], inverse = [];
  const group = body.group = new T.Group();
  group.name = 'LifelikeBody';
  group.visible = false;
  gltf.scene.updateMatrixWorld(true);
  const meshes = [];
  gltf.scene.traverse(o => { if (o.isSkinnedMesh) meshes.push(o); });
  for (const b of meshes[0].skeleton.bones) {
    const bone = new T.Bone();
    bone.name = b.name; bone.matrixAutoUpdate = false;
    body.bones[b.name] = bone; nodes.push(bone); group.add(bone);
    const h = b.getWorldPosition(V());
    body.rest[b.name] = {h, t:V().fromArray(b.userData.tail)};
    inverse.push(new T.Matrix4().makeTranslation(-h.x,-h.y,-h.z));
  }
  const skeleton = new T.Skeleton(nodes,inverse);
  for (const s of meshes) {
    const mesh = new T.SkinnedMesh(s.geometry,mats[s.name]);
    mesh.name = s.name;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    group.add(mesh);
    mesh.bind(skeleton,new T.Matrix4());
  }
  for (const s of ['l','r']) body.side[s] = restSide(body.rest,s);
  model.add(group);
  // Pose whenever matrices refresh, so point replays follow the rig as well.
  group.updateMatrixWorld = function(force) {
    if (group.visible) poseBody(actor);
    T.Group.prototype.updateMatrixWorld.call(this,force);
  };
  return body;
}

const HAND = ['index','middle','ring','pinky'];
function restSide(rest,s) {
  const r = n => rest[`${n}_${s}`];
  const dir = (a,b) => b.clone().sub(a);
  const o = {};
  const ua = dir(r('upperarm').h,r('lowerarm').h), la = dir(r('lowerarm').h,r('hand').h);
  const th = dir(r('thigh').h,r('calf').h), ca = dir(r('calf').h,r('foot').h);
  o.len = [ua,la,th,ca].map(x => x.length());
  const n = V().crossVectors(ua,la).normalize();
  o.upper = frame(new T.Quaternion(),ua,n); o.lower = frame(new T.Quaternion(),la,n);
  o.upperDir = ua.normalize(); o.lowerDir = la.normalize();
  const side = V(1,0,0);
  o.thigh = frame(new T.Quaternion(),th,side); o.calf = frame(new T.Quaternion(),ca,side);
  o.thighDir = th.normalize(); o.calfDir = ca.normalize();
  // Hand: x towards the knuckles, y from little finger to index along the shaft.
  const fwd = dir(r('hand').h,r('middle_01').h), across = dir(r('pinky_01').h,r('index_01').h);
  o.palmLength = fwd.length();
  o.hand = frame(new T.Quaternion(),fwd,across);
  const f = V(1,0,0).applyQuaternion(o.hand), a = V(0,1,0).applyQuaternion(o.hand), p = V(0,0,1).applyQuaternion(o.hand);
  const curl = dir(r('middle_01').h,r('middle_03').t);
  o.palm = Math.sign(curl.dot(p)) || 1;
  // Finger poses are fixed in the hand, so solve their chains once.
  o.finger = {};
  for (const [name,angles,thumb] of [['grip',[.95,1.25,.75],[.55,.45,.5]],['rest',[.42,.62,.34],[.3,.2,.15]]]) {
    const pose = o.finger[name] = {};
    for (const digit of [...HAND,'thumb']) {
      const q = new T.Quaternion(), at = V().copy(r(digit+'_01').h);
      const axis = digit === 'thumb' ? f.clone().multiplyScalar(-o.palm*.75).addScaledVector(a,o.palm*.65).normalize()
        : a.clone().multiplyScalar(-o.palm);
      (digit === 'thumb' ? thumb : angles).forEach((angle,i) => {
        const bone = r(`${digit}_0${i+1}`), next = i<2 ? r(`${digit}_0${i+2}`).h : bone.t;
        q.premultiply(new T.Quaternion().setFromAxisAngle(axis,angle));
        pose[`${digit}_0${i+1}_${s}`] = {q:q.clone(), at:at.clone().sub(r('hand').h)};
        at.add(next.clone().sub(bone.h).applyQuaternion(q));
      });
    }
  }
  o.gripAt = f.clone().multiplyScalar(o.palmLength*.83).addScaledVector(p,o.palm*.030);
  return o;
}

const I = new T.Quaternion(), one = V(1,1,1);
function put(body,name,at,q,axis,stretch=1) {
  const e = body.bones[name].matrix.compose(at,q,one).elements;
  if (stretch !== 1) {
    // Stretch along the rest segment only, preserving the limb's thickness.
    const k = stretch-1, d = [axis.x,axis.y,axis.z];
    for (let i=0;i<3;i++) {
      const row = e[i]*d[0]+e[4+i]*d[1]+e[8+i]*d[2];
      for (let j=0;j<3;j++) e[4*j+i] += k*row*d[j];
    }
  }
}
// Two-bone solve. Longer reaches than anatomy allows are shared as stretch.
function joint(from,to,a,b,pole) {
  const d = to.clone().sub(from), far = d.length(), k = Math.max(1,far/((a+b)*.998));
  a *= k; b *= k; d.normalize();
  const x = (a*a-b*b+far*far)/(2*far), h = Math.sqrt(Math.max(0,a*a-x*x));
  const p = pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
  return {mid:from.clone().addScaledVector(d,x).addScaledVector(p,h), k, hinge:V().crossVectors(d,p)};
}

export function poseBody(actor) {
  const {lifelike:body, rig} = actor;
  if (!body) return;
  const {rest, side} = body, hip = rig.hipPivot;
  const Q = hip.quaternion, P = hip.position;
  // Match the original rig's shoulder height, 510 mm above its hip pivot.
  const base = rest.upperarm_l.h.y - .51;
  const toHip = p => V(p.x,p.y-base,p.z).applyQuaternion(Q).add(P);
  const chest = rest.spine_03;
  let pin = toHip(chest.h);
  put(body,'spine_03',pin,Q);
  // Spread the lean through the back; the pelvis tips less than the chest.
  const hipOnly = new T.Quaternion().setFromEuler(new T.Euler(Q.x*.5,hip.rotation.y*.6,Q.z*.6));
  let above = chest.h;
  for (const [name,w] of [['spine_02',.78],['spine_01',.45],['pelvis',.12]]) {
    const q = hipOnly.clone().slerp(Q,w);
    const at = rest[name].h.clone().sub(above).applyQuaternion(q).add(pin);
    put(body,name,at,q);
    pin = at; above = rest[name].h;
    body.pelvis = {q,at};
  }
  const head = actor.parts.head;
  const look = Q.clone().multiply(head.quaternion);
  put(body,'neck_01',toHip(rest.neck_01.h),Q.clone().slerp(look,.35));
  put(body,'head',toHip(rest.head.h),Q.clone().slerp(look,.75));

  const dominant = actor.handedness === 'left' ? 1 : -1;
  for (const part of rig.limbs) {
    const s = part.sign > 0 ? 'l' : 'r', o = side[s], end = part.end;
    if (part.arm) {
      const target = end.position;
      // Lift and swing the shoulder blade a little before the arm extends.
      const root0 = toHip(rest[`clavicle_${s}`].h), rest0 = toHip(rest[`upperarm_${s}`].h);
      const reach = target.clone().sub(rest0), want = reach.clone().normalize();
      const blade = rest0.clone().sub(root0), moved = blade.clone().addScaledVector(want,.035*Math.min(1,reach.length()/.6));
      const cq = new T.Quaternion().setFromUnitVectors(blade.clone().normalize(),moved.clone().normalize());
      put(body,`clavicle_${s}`,root0,cq.clone().multiply(Q));
      const shoulder = root0.clone().add(blade.applyQuaternion(cq));
      const pole = V(part.sign*.72,-.72,-.84).applyQuaternion(I.clone().slerp(Q,.6));
      const gripping = part.sign === dominant && actor.racketPivot;
      let wrist = target.clone(), handQ, solved;
      const shaft = V(0,1,0).applyQuaternion(end.quaternion);
      for (let i=0;i<3;i++) {
        solved = joint(shoulder,wrist,o.len[0],o.len[1],pole);
        const fore = wrist.clone().sub(solved.mid).normalize();
        if (gripping) {
          // Shaft lies diagonally across the palm; knuckles follow the forearm.
          const fwd = fore.clone().addScaledVector(shaft,-fore.dot(shaft)*.8);
          handQ = between(o.hand,frame(new T.Quaternion(),shaft.clone().cross(fwd).cross(shaft),shaft));
          wrist = target.clone().sub(o.gripAt.clone().applyQuaternion(handQ));
        } else {
          const thumbUp = solved.hinge.clone().negate().lerp(V(0,1,0),.4);
          handQ = between(o.hand,frame(new T.Quaternion(),fore,thumbUp));
          wrist = target.clone().addScaledVector(fore,-o.palmLength*.8);
        }
      }
      solved = joint(shoulder,wrist,o.len[0],o.len[1],pole);
      const {mid,k,hinge} = solved;
      const up = mid.clone().sub(shoulder), low = wrist.clone().sub(mid);
      const uq = between(o.upper,frame(new T.Quaternion(),up,hinge));
      const lq = between(o.lower,frame(new T.Quaternion(),low,hinge));
      const swing = Q.clone().premultiply(new T.Quaternion().setFromUnitVectors(
        o.upperDir.clone().applyQuaternion(Q),up.clone().normalize()));
      put(body,`upperarm_${s}`,shoulder,swing.slerp(uq,.4),o.upperDir,k);
      put(body,`upperarm_twist_${s}`,shoulder,uq,o.upperDir,k);
      const roll = new T.Quaternion().setFromUnitVectors(
        o.lowerDir.clone().applyQuaternion(handQ),low.clone().normalize()).multiply(handQ);
      put(body,`lowerarm_${s}`,mid,lq.clone().slerp(roll,.2),o.lowerDir,k);
      put(body,`lowerarm_twist_${s}`,mid,lq.clone().slerp(roll,.88),o.lowerDir,k);
      put(body,`hand_${s}`,wrist,handQ);
      const fingers = o.finger[gripping ? 'grip' : 'rest'];
      for (const name in fingers) {
        const f = fingers[name];
        put(body,name,f.at.clone().applyQuaternion(handQ).add(wrist),handQ.clone().multiply(f.q));
      }
    } else {
      const {q,at} = body.pelvis;
      const from = rest[`thigh_${s}`].h.clone().sub(rest.pelvis.h).applyQuaternion(q).add(at);
      const toe = V(0,0,1).applyQuaternion(end.quaternion);
      const pole = V(part.sign*.12,.25,0).add(toe);
      const {mid,k,hinge} = joint(from,end.position,o.len[2],o.len[3],pole);
      hinge.negate();
      const up = mid.clone().sub(from), low = end.position.clone().sub(mid);
      if (hinge.dot(V(1,0,0).applyQuaternion(end.quaternion)) < 0) hinge.negate();
      put(body,`thigh_${s}`,from,between(o.thigh,frame(new T.Quaternion(),up,hinge)),o.thighDir,k);
      put(body,`calf_${s}`,mid,between(o.calf,frame(new T.Quaternion(),low,hinge)),o.calfDir,k);
      put(body,`foot_${s}`,end.position,end.quaternion);
      put(body,`ball_${s}`,rest[`ball_${s}`].h.clone().sub(rest[`foot_${s}`].h).applyQuaternion(end.quaternion).add(end.position),end.quaternion);
    }
  }
}
