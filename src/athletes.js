import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

// A continuous contour through the traps, pectorals and waist. Side gussets,
// piping and the shadows beneath fabric folds share the shirt's vertices.
function jersey(hip, kit) {
  const stations = [
    [0,.177,.119],[.026,.182,.12],[.088,.171,.111],[.165,.156,.107],
    [.245,.166,.11],[.329,.19,.123],[.399,.208,.129],[.463,.218,.125],
    [.504,.227,.116],[.527,.216,.105],[.549,.181,.095],
    [.564,.136,.085],[.588,.082,.072],[.589,.054,.053]
  ];
  const curve = new T.CatmullRomCurve3(stations.map(([y,x,z])=>new T.Vector3(x,y,z)));
  const rows = curve.getSpacedPoints(84);
  const mesh = new T.LatheGeometry(rows.map(p=>new T.Vector2(p.x,p.y)),96);
  const pos = mesh.attributes.position;
  const color = new T.Color(), rgb = [];
  for(let i=0;i<pos.count;i++) {
    const row=rows[i%rows.length];
    const a=Math.floor(i/rows.length)*Math.PI/48;
    const x=Math.sin(a), z=Math.cos(a), y=row.y;
    const folds=Math.exp(-((y-.093)**2)/.009);
    const wave=Math.sin(87*y+3*x+2*z)+.42*Math.cos(139*y-6*x);
    const crease=folds*.004*wave+.0014*Math.cos(17*a+6*y);
    const chest=Math.exp(-((y-.422)**2)/.003);
    const neck=Math.max(0,(y-.546)/.043);
    const dip=neck*.036*Math.max(0,z)**3;
    pos.setXYZ(i,x*(row.x+crease),y-dip,
      z*(row.z+crease)+.006*chest*Math.sin(4*x)**2-.006*Math.sin(y*9));
    const seam=Math.abs(x)-(.831+.071*Math.sin(8*y));
    const edge=y>.573 || y<.012;
    color.copy(edge || Math.abs(seam)<.015 ? kit.accent.color : kit.shirt.color);
    const shade=seam>0 && !edge ? .48 : 1;
    color.multiplyScalar(shade*(.94+folds*.109*wave-.13*neck+.043*Math.sin(a*54+y*47)));
    rgb.push(color.r,color.g,color.b);
  }
  mesh.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
  mesh.computeVertexNormals();
  shape(hip,mesh,new T.MeshStandardMaterial({vertexColors:true,roughness:.94}));
}

function bareHand(end, skin, sign) {
  // Palm behind the shaft, curled fingers wrapping across its front.
  oval(end,skin,sign*.018,0,-.016,.029,.052,.032).rotation.z=sign*.14;
  for(let i=0;i<4;i++) {
    const y=.034-i*.021;
    const length=[.034,.037,.034,.029][i];
    oval(end,skin,sign*.023,y,.009,.014,.012,.027).rotation.y=-sign*.28;
    oval(end,skin,-.002*sign,y,.027,length,.011,.012).rotation.z=sign*.08;
  }
  oval(end,skin,-sign*.023,.005,-.014,.022,.039,.021).rotation.z=sign*.37;
  oval(end,skin,-sign*.026,.027,.009,.014,.016,.032).rotation.x=-.48;
}

// Loft a shoe along the foot, with a flatter outsole, raised toe and a
// padded heel. The lateral offset of the toe box mirrors between feet.
function courtShoe(end, sign, {white,shorts,accent,shirt}) {
  const slices=[
    [-.091,.006,-.056],[-.083,.037,.006],[-.062,.045,.028],
    [-.024,.046,.022],[.013,.045,.028],[.048,.043,.017],
    [.078,.048,-.009],[.104,.053,-.017],[.141,.052,-.023],
    [.165,.043,-.025],[.184,.023,-.032],[.19,.003,-.038]
  ];
  for(const [material,bottom,top] of [[shorts,-.081,-.073],[white,-.073,-.053],[white,-.053,null]]) {
    const points=slices.map(([z,w])=>new T.Vector2(w,z));
    const geo=new T.LatheGeometry(points,24);
    const p=geo.attributes.position;
    for(let i=0;i<p.count;i++) {
      const [z,w,h]=slices[i%slices.length];
      const a=Math.floor(i/slices.length)*Math.PI/12;
      const flatten=v=>Math.sign(v)*Math.abs(v)**(top===null ? 0.68:.39);
      const lift=.016*Math.max(0,(z-.125)/.065)**2;
      const y=T.MathUtils.lerp(bottom,top??h,.5-.5*flatten(Math.cos(a)));
      p.setXYZ(i, w*flatten(Math.sin(a))*(top===null ? 0.964:1)-sign*.009*Math.max(0,z/.19),y+lift,z);
    }
    geo.computeVertexNormals();
    shape(end,geo,material);
  }
  oval(end,shirt,0,-.018,-.07,.046,.021,.021);
  oval(end,accent,sign*.044,-.032,.023,.005,.009,.058).rotation.x=.31;
  for(let i=0;i<4;i++) {
    const lace=oval(end,shorts,0,.026-i*.008,.034+i*.013,.029,.0025,.003);
    lace.rotation.y=(i%2?1:-1)*.16;
  }
}

// Batch fixed details by material so fingers and laces do not each consume a
// draw call, shadow pass or pose record. Keep the hand and foot pivots intact.
function batchDetails(end) {
  const batches = new Map();
  for(const child of end.children) {
    child.updateMatrix();
    if(!batches.has(child.material)) batches.set(child.material,[]);
    batches.get(child.material).push(child.geometry.clone().applyMatrix4(child.matrix));
  }
  end.clear();
  for(const [material,geometry] of batches) shape(end,mergeGeometries(geometry),material);
}

function limb(model, hip, sign, arm, kit) {
  const {skin, shirt, shorts, white, accent} = kit;
  const end = pivot(model,sign*(arm? 0.32:.21),arm? 0.97:.082,arm? 0.22:sign*.07);
  const top = pivot(hip, sign*(arm? 0.195:.099),arm? 0.51:0,0);
  const upper = pivot(model,0,0,0);
  const lower = pivot(model,0,0,0);
  if (arm) {
    form(upper,shirt,[[-.205,0],[-.18,.044],[-.115,.069],[-.02,.079],
      [.11,.08],[.22,.073],[.31,.068],[.35,.071],[.39,.067],[.4,0]],1.07);
    form(upper,accent,[[.345,.072],[.364,.071]],1.07);
    form(upper,skin,[[.38,.056],[.48,.058],[.565,.059],[.67,.056],
      [.77,.049],[.86,.042],[.94,.039],[1,.037]],1.12);
    form(lower,skin,[[0,.037],[.09,.042],[.2,.048],[.29,.049],
      [.42,.045],[.6,.036],[.76,.029],[.86,.026],[.935,.027],[1,.026]],1.06);
    form(lower,white,[[.684,.033],[.689,.036],[.74,.034],[.83,.032],[.842,.028]]);
    form(lower,shirt,[[.73,.035],[.76,.0345]]);
    bareHand(end,skin,sign);
  } else {
    form(upper,shorts,[[-.115,.067],[0,.094],[.12,.101],[.23,.099],
      [.34,.095],[.39,.097],[.47,.092],[.522,.093],[.524,0]],1.16);
    form(upper,shirt,[[.45,.095],[.49,.094]],1.17);
    form(upper,accent,[[.49,.094],[.502,.094]],1.17);
    form(upper,skin,[[.5,.079],[.61,.077],[.72,.069],[.815,.064],
      [.88,.054],[.94,.052],[1,.052]],1.12);
    form(lower,skin,[[0,.052],[.09,.051],[.17,.057],[.25,.061],
      [.33,.062],[.44,.056],[.51,.049],[.63,.04],[.82,.031],[1,.034]],1.125);
    form(lower,white,[[.575,.045],[.58,.05],[.61,.049],[.72,.04],
      [.84,.036],[.9,.038],[1,.04],[1.06,.042]],1.1);
    form(lower,shirt,[[.614,.05],[.64,.048]],1.1);
    form(lower,shirt,[[.657,.046],[.67,.045]],1.1);
    courtShoe(end,sign,kit);
  }
  batchDetails(end);
  const radius = arm ? .039 : .053;
  const joint = oval(lower,skin,0,0,0,radius,radius,radius*1.1);
  return {sign, arm, top, upper, lower, end, joint};
}

const start = new T.Vector3(), direction = new T.Vector3(), bend = new T.Vector3();
function align(group, from, to) {
  group.position.copy(from);
  direction.subVectors(to,from);
  group.scale.y = Math.max(.001,direction.length());
  group.quaternion.setFromUnitVectors(up,direction.normalize());
}

// Solve after planted feet and grip targets. Never move the game's contact point.
function solve({sign,arm,top,upper,lower,end,joint},model) {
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
  joint.scale.y = joint.scale.x * 1.12 / lower.scale.y;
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
  jersey(hip,kit);
  oval(hip,kit.skin,0,.609,.006,.063,.121,.069);
  for(const sign of [-1,1]) {
    const tendon=oval(hip,kit.skin,sign*.046,.613,.018,.013,.074,.026);
    tendon.rotation.z=-sign*.18;
    tendon.rotation.x=-.35;
  }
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
