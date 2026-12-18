import * as T from 'three';
import { createHead } from './head.js';

const up = new T.Vector3(0,1,0);
const sphere = new T.SphereGeometry(1,20,14);
const fabric = color => new T.MeshStandardMaterial({color, roughness: .82});

function shape(parent, geometry, material, x=0, y=0, z=0) {
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x,y,z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function oval(parent, material, x,y,z, w,h,d) {
  const mesh = shape(parent,sphere,material,x,y,z);
  mesh.scale.set(w,h,d);
  return mesh;
}
function pivot(parent, x,y,z) {
  const node = new T.Group();
  node.position.set(x,y,z);
  parent.add(node);
  return node;
}

// Rings are measured from the proximal joint in fractions of segment length.
function form(parent, material, rings, depth=1) {
  const profile = rings.map(([y,x]) => new T.Vector2(x,y));
  const mesh = shape(parent,new T.LatheGeometry(profile,24),material);
  mesh.scale.z = depth;
  return mesh;
}

function limb(model, hip, sign, arm, kit) {
  const {skin, shirt, shorts, white, accent} = kit;
  const end = pivot(model,sign*(arm? 0.32:.21),arm? 0.97:.082,arm? 0.22:sign*.07);
  const top = pivot(hip, sign*(arm? 0.195:.099),arm? 0.51:0,0);
  const upper = pivot(model,0,0,0);
  const lower = pivot(model,0,0,0);
  if (arm) {
    form(upper,shirt,[[-.18,0],[-.14,.052],[.04,.081],[.44,.066],[.44,0]]);
    form(upper,accent,[[.38,.07],[.44,.068]]);
    form(upper,skin,[[.41,.058],[.59,.062],[.91,.045],[1,.043]]);
    form(lower,skin,[[0,.043],[.24,.052],[.45,.047],[.92,.029],[1,.03]]);
    form(lower,white,[[.72,.039],[.87,.035]]);
    oval(end,skin,0,0,0,.045,.058,.048);
    oval(end,skin,-sign*.033,.017,.016,.019,.036,.025);
  } else {
    form(upper,shorts,[[-.1,.081],[.2,.105],[.6,.098],[.6,0]],1.13);
    form(upper,shirt,[[.54,.1],[.59,.1]],1.14);
    form(upper,skin,[[.56,.086],[.82,.074],[1,.058]]);
    form(lower,skin,[[0,.058],[.28,.067],[.48,.058],[.9,.036],[1,.037]],1.09);
    form(lower,white,[[.63,.056],[.94,.043],[1,.044]]);
    form(lower,shirt,[[.68,.055],[.73,.054]]);
    oval(end,white,0,-.022,.04,.058,.057,.137);
    oval(end,shorts,0,-.058,.04,.062,.023,.145);
    oval(end,accent,0,-.027,-.064,.056,.031,.039);
  }
  const radius = arm? 0.044:.061;
  oval(lower,skin,0,0,0,radius,radius,radius);
  return {sign, arm, top, upper, lower, end};
}

const start = new T.Vector3(), direction = new T.Vector3(), bend = new T.Vector3();
function align(group, from, to) {
  group.position.copy(from);
  direction.subVectors(to,from);
  group.scale.y = Math.max(.001,direction.length());
  group.quaternion.setFromUnitVectors(up,direction.normalize());
}

// Solve after planted feet and grip targets. Never move the game's contact point.
function solve({sign,arm,top,upper,lower,end},model) {
  model.worldToLocal(top.getWorldPosition(start));
  direction.subVectors(end.position,start);
  const half = direction.length()*.5;
  direction.normalize();
  bend.set(sign*(arm? 0.72:.2),arm?-.72:0,arm?-.84:1);
  bend.addScaledVector(direction,-bend.dot(direction)).normalize();
  const length = arm? 0.334:.435;
  bend.multiplyScalar(Math.sqrt(Math.max(0,length*length-half*half)));
  bend.addScaledVector(direction,half).add(start);
  align(upper,start,bend);
  align(lower,bend,end.position);
  // Keep spherical joint caps round as segment lengths change.
  lower.children.at(-1).scale.y = lower.children.at(-1).scale.x/lower.scale.y;
}

export function attachAthlete(actor,side) {
  const kit = {
    skin:fabric(side==='p1'?0xc08767:0x8d5740),
    shirt:fabric(side==='p1'?0xd92e40:0x1360cf),
    shorts:fabric(0x132440), white:fabric(0xf6f8ff),
    accent:fabric(side==='p1'?0xffbd53:0x58f1dd)
  };
  const model = actor.model = pivot(actor.root,0,0,0);
  const hip = pivot(model,0,.89,0);
  const rig = actor.rig = {hipPivot:hip, limbs:[], kit, stride:0, reaction:0, expressionTime:0};
  oval(hip,kit.shorts,0,.004,0,.191,.125,.134);
  form(hip,kit.shirt,[[-.002,.18],[.06,.187],[.19,.158],[.33,.187],[.45,.212],[.51,.221],[.561,.164],[.59,.078],[.59,0]],.649);
  form(hip,kit.accent,[[.055,.189],[.071,.187]],.65);
  form(hip,kit.white,[[.501,.222],[.514,.221],[.532,.203]],.66);
  oval(hip,kit.skin,0,.629,.009,.066,.118,.073);
  oval(hip,kit.accent,0,.583,0,.102,.018,.084);
  actor.parts.torso=hip;
  const head = actor.parts.head = createHead(side);
  hip.add(head);
  head.position.set(0,.747,.027);
  for(const sign of [-1,1]) {
    for(const arm of [true,false]) {
      const part=limb(model,hip,sign,arm,kit);
      rig.limbs.push(part);
      const key=(arm?'hand':'foot')+(sign<0?'R':'L');
      rig[key+'Pivot']=actor.parts[key]=part.end;
    }
  }
  const shade = shape(model,new T.CircleGeometry(1,32),new T.MeshBasicMaterial({
    color:0x11182c, transparent:true, opacity:.21, depthWrite:false
  }),0,.006,0);
  shade.castShadow=false;
  shade.rotation.x=-Math.PI/2;
  shade.scale.set(.37,.24,1);
  finishPose(actor);
}

export function finishPose(actor) {
  if(!actor.rig)return;
  for(const part of actor.rig.limbs) solve(part,actor.model);
}

export class AthleteMotion {
  triggerPointReaction(actor,outcome) {
    if(actor.rig) actor.rig.reaction=outcome==='win'?1:-1;
  }
  setExpression(actor,name,duration) {
    if(!actor.rig)return;
    actor.rig.expression=name;
    actor.rig.expressionTime=duration;
  }
  animate(actor,dt,{elapsedTime:t,ball}) {
    actor.root.position.copy(actor.pos);
    const rig=actor.rig;
    if(!rig)return;
    const head=actor.parts.head;
    if(head.userData.skinColor)rig.kit.skin.color.set(head.userData.skinColor);
    const speed=Math.hypot(actor.vel.x,actor.vel.z);
    const run=Math.min(1,speed/3);
    rig.stride+=dt*Math.min(21,speed*5.2);
    const reaction=Math.sin(rig.reaction*Math.PI);
    rig.reaction-=Math.sign(rig.reaction)*Math.min(dt,Math.abs(rig.reaction));
    const bounce=.026*run*Math.cos(2*rig.stride)+.007*Math.sin(t*3.2);
    const hip=rig.hipPivot;
    hip.position.set(.024*run*Math.sin(rig.stride),.89+bounce-.043*run+.035*reaction,0);
    hip.rotation.set(.14+.14*run-.13*reaction,.13*run*Math.sin(rig.stride),actor.vel.x*-.021);
    for(const {arm,sign,end} of rig.limbs) {
      if(arm)continue;
      const step=sign*Math.sin(rig.stride);
      const lift=Math.max(0,sign*Math.cos(rig.stride))*run;
      end.position.set(sign*.204-step*actor.vel.x*.048,.082+lift*.133,sign*.067-step*actor.vel.z*.052);
      end.rotation.set(lift*.32,sign*.17,0);
    }
    direction.copy(ball.pos);
    actor.root.worldToLocal(direction);
    const yaw=T.MathUtils.clamp(Math.atan2(direction.x,Math.max(.7,direction.z)),-1,1);
    head.rotation.y=T.MathUtils.lerp(head.rotation.y,yaw,1-Math.exp(-dt*10));
    rig.expressionTime=Math.max(0,rig.expressionTime-dt);
    const focus=rig.expressionTime>0&&rig.expression==='focused_squint'? 0.1:0;
    head.rotation.x=T.MathUtils.clamp((1.6-direction.y)*.15,-.44,.33)-hip.rotation.x-.23*reaction+focus;
    head.rotation.z=-hip.rotation.z*.7;
  }
}

export function createSpectators() {
  const crowd=new T.Group();
  const mesh=new T.InstancedMesh(new T.SphereGeometry(1,10,8),fabric(0xffffff),2*5*36*3);
  const pose=new T.Object3D();
  let index=0;
  function seat(x,y,z,w,h,d,color) {
    pose.position.set(x,y,z);
    pose.scale.set(w,h,d);
    pose.updateMatrix();
    mesh.setMatrixAt(index,pose.matrix);
    mesh.setColorAt(index++,new T.Color(color));
  }
  const colors=[0x2584b0,0x952939,0x22345d,0xf3efdc,0x198278,0x46414e,0xe3982c];
  const tones=[0xbc7a56,0x7f4b32,0xebb499,0x593629];
  for(const side of [-1,1])for(let row=0;row<5;row++)for(let i=0;i<36;i++){
    const x=side*(13.2+row*.88), z=(i-17.5)*.69;
    const y=1.94+row*.48+.055*Math.sin(index*31);
    const n=Math.floor(1000*Math.abs(Math.sin(index+side)));
    seat(x,y,z,.16,.36,.24,colors[n%colors.length]);
    seat(x-side*.04,y+.43,z,.117,.147,.107,tones[n%tones.length]);
    seat(x-side*.018,y+.493,z,.116,.105,.111,0x2c2221);
  }
  crowd.add(mesh);
  return crowd;
}
