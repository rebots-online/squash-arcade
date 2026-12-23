import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createHead } from './head.js';
import { attachBody, lifelikeBody } from './lifelike_body.js';
import { keepInside, keepHandInside } from './squash/RacketGrip.js';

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
  rig.legs = rig.limbs.filter(part => !part.arm);
  for (const leg of rig.legs) {
    leg.home = new T.Vector3();
    leg.takeoff = new T.Vector3();
    leg.target = new T.Vector3();
  }
  const shade = shape(model,new T.CircleGeometry(1,32),new T.MeshBasicMaterial({
    color:0x11182c, transparent:true, opacity:.21, depthWrite:false
  }),0,.006,0);
  shade.castShadow=false;
  shade.rotation.x=-Math.PI/2;
  shade.scale.set(.37,.24,1);
  finishPose(actor);
  if(lifelikeBody) attachBody(actor);
}

const MAX_TURN = Math.PI/2;   // furthest a travelling body turns from the front wall: square to the side wall

// Hold support shoes in court coordinates. The engine writes final yaw after
// animate(), so convert anchors to the final local frame again in finishPose.
function placeShoe(actor, leg) {
  const {end, anchor, sign} = leg;
  const yaw = actor.root.rotation.y;
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const x = anchor.x - actor.pos.x, z = anchor.z - actor.pos.z;
  end.position.set(c*x - s*z, .082 + anchor.y, s*x + c*z);
  end.rotation.y = sign*.16 + T.MathUtils.clamp(Math.atan2(
    Math.sin(leg.heading-yaw), Math.cos(leg.heading-yaw)), -.59, .59);
}

// Advance by court displacement, not elapsed time. Targets can be reissued
// every simulation tick as the ball rebounds, so keep the current step until
// a genuine cut or reversal. A stopped runner finishes just the airborne shoe.
function footwork(actor, dt, run, load, ball) {
  const {rig, pos, targetPos, strokeMotion:motion} = actor;
  const {clamp, smoothstep} = T.MathUtils;
  const gait = rig.gait ??= {
    last:pos.clone(), yaw:actor.root.rotation.y,
    index:-1, distance:0, path:0, side:0, struck:0, moving:false
  };
  const dx = pos.x-gait.last.x, dz = pos.z-gait.last.z;
  const moved = Math.hypot(dx,dz);
  gait.last.copy(pos);
  const vx = moved > .0001 ? dx : actor.vel.x*dt;
  const vz = moved > .0001 ? dz : actor.vel.z*dt;
  const tx = targetPos ? targetPos.x-pos.x : vx;
  const tz = targetPos ? targetPos.z-pos.z : vz;
  const remaining = Math.hypot(tx,tz);
  const receiving = ball?.inPlay && ball.lastHitter !== actor.role;
  const swinging = motion?.phase === 'swing';
  const speed = moved / Math.max(dt,.001);
  const teleport = moved > 1.1;
  const moving = !teleport && !swinging && speed > .16;
  const cut = moving && gait.moving && (vx*gait.fx + vz*gait.fz) < -.4*moved;
  if (teleport || swinging) {
    gait.moving = false;
    gait.path = 0;
    gait.index = -1;
    gait.yaw = actor.root.rotation.y;
  }
  if (moving && (!gait.moving || cut)) {
    gait.distance = 0;
    // Staging advances a temporary target before revealing the deep
    // intercept. Reserve room for the second stride, never change feet
    // midway through the first when that temporary target is replaced.
    gait.deep = !!(receiving && actor._stagedApproach && tz > .6 && targetPos.z > 2.6);
    gait.path = gait.deep ? Math.hypot(2.72*Math.sign(targetPos.x)-pos.x,4.45-pos.z) : remaining + moved;
    gait.index = -1;
    gait.moving = true;
    gait.arrived = false;
    gait.side = Math.sign(Math.abs(tx) > .12 ? tx : vx) || 1;
    gait.steps = Math.max(gait.deep ? 3 : 1, Math.ceil(gait.path/1.55));
    gait.lead = gait.side;
  }
  if (moving) {
    gait.fx = vx/moved;
    gait.fz = vz/moved;
    gait.distance += moved;
    // A staged intercept may be well short of the eventual corner.
    if (remaining + gait.distance > gait.path+.30) {
      gait.path = remaining + gait.distance;
      gait.steps = Math.max(gait.steps, Math.ceil(gait.path/1.55));
    }
  }
  const travelling = gait.moving && !swinging;
  const enteringWall = receiving && Math.abs(pos.x) > 1.7 && gait.side*pos.x > 0;
  const closing = travelling && receiving && remaining < 1.35 && (!actor._stagedApproach || enteringWall);
  gait.wall = enteringWall && (gait.arrived || closing) ? gait.side : 0;
  const loaded = motion?.phase === 'prepare' && motion.side !== 'overhead';
  const wall = gait.wall || (loaded ? (motion.leadFoot === 'left' ? 1 : -1) : gait.side);
  const ready = Math.PI - Math.atan2(ball.pos.x-pos.x,3.5)*.28;
  let facing = ready;
  // After a stroke the body keeps turning the same way round: never back
  // toward the hitting side while the player still drifts outward.
  if (swinging) gait.struck = motion.side === 'overhead' ? 0 : motion.leadFoot === 'left' ? 1 : -1;
  else if (receiving || (travelling && gait.fx*gait.struck <= 0)) gait.struck = 0;
  if (travelling && !gait.struck) {
    // Chest toward the front wall. Moving back, hold the side chosen at the
    // start of the run so a nearly straight retreat cannot flip the body.
    const side = gait.fz > 0 ? gait.side : Math.sign(gait.fx);
    facing = Math.PI - side*Math.min(MAX_TURN,Math.acos(clamp(-gait.fz,-1,1)));
  }
  const turn = gait.wall && gait.arrived ? 1 : closing ? 1-smoothstep(remaining,.18,1.35) : 0;
  const near = 1-smoothstep(Math.hypot(ball.pos.x-pos.x,ball.pos.z-pos.z),1.2,2.2);
  const windup = loaded ? Math.max(near,motion.prepareWeight * (travelling ? 1-smoothstep(remaining,.35,1.5) : 1)) : 0;
  // Blend offsets from PI, not the shortest difference, so a 180-degree turn
  // always passes through the front wall and never the back.
  const off = (x) => Math.atan2(Math.sin(x-Math.PI),Math.cos(x-Math.PI));
  const toward = (a,b,w) => Math.PI + off(a) + (off(b)-off(a))*w;
  if (turn || windup) facing = toward(facing,wall*Math.PI/2,Math.max(turn,windup));
  if (!swinging) {
    gait.yaw = toward(gait.yaw,facing,1-Math.exp(-dt*17));
    actor.root.rotation.set(0,gait.yaw,0);
  }
  const yaw = actor.root.rotation.y, c = Math.cos(yaw), s = Math.sin(yaw);
  const span = travelling ? Math.max(.40,gait.path/gait.steps) : 1;
  const progress = travelling ? Math.min(gait.steps,gait.distance/span) : 0;
  const index = travelling ? Math.min(gait.steps-1,Math.floor(progress)) : -1;
  if (travelling && index !== gait.index) {
    gait.index = index;
    gait.swing = index === 0 ? gait.lead * (gait.steps%2 ? 1 : -1) : -gait.swing;
    gait.fraction = 0;
    for (const leg of rig.legs) if (leg.anchor) leg.takeoff.copy(leg.anchor);
  }
  if (travelling) {
    const lunge = receiving && index === gait.steps-1;
    const fraction = lunge ? (progress-index-.12)/.88 : (progress-index)/.94;
    gait.fraction = moving ? Math.max(gait.fraction,clamp(fraction,0,1))
      : Math.min(1,gait.fraction + dt*8);
    rig.stride = (index+gait.fraction)*Math.PI;
  }
  const final = travelling && index === gait.steps-1;
  for (const leg of rig.legs) {
    const x = leg.sign*(.223-.065*run+.025*load);
    const z = leg.sign*.062;
    leg.home.set(pos.x+c*x+s*z,0,pos.z-s*x+c*z);
    if (!leg.anchor || teleport) {
      leg.anchor = leg.home.clone();
      leg.takeoff.copy(leg.anchor);
      leg.heading = yaw;
    }
    leg.end.rotation.x = 0;
    // Set down a shoe that a finished stroke left in the air.
    if (!swinging && leg.sign !== gait.swing) leg.anchor.y *= Math.exp(-dt*18);
    if (travelling && leg.sign === gait.swing) {
      const u = gait.fraction;
      const reach = final && receiving ? .39 : final ? 0 : .29;
      // Extend into the side wall off the opposite leg; the supporting
      // shoe stays anchored until the next transfer.
      leg.target.copy(leg.home);
      leg.target.x += reach*(final ? wall : gait.fx);
      leg.target.z += reach*(final ? -.67 : gait.fz);
      leg.target.x = clamp(leg.target.x,-3.06,3.06);
      leg.target.z = clamp(leg.target.z,-4.70,4.70);
      const lift = Math.sin(Math.PI*u);
      leg.anchor.lerpVectors(leg.takeoff,leg.target,u*u*(3-2*u));
      leg.anchor.y = (.078+.095*run)*lift;
      leg.heading = toward(leg.heading,yaw,u);
      leg.end.rotation.x = run*.31*Math.sin(2*Math.PI*u);
    }
    placeShoe(actor,leg);
  }
  if (travelling && final && receiving && gait.distance > .28 && gait.fraction > .52) {
    gait.arrived = true;
  }
  if (travelling && !moving && gait.fraction >= 1) {
    const trail = rig.legs.find(leg => leg.sign !== gait.swing);
    const behind = Math.hypot(trail.anchor.x-trail.home.x, trail.anchor.z-trail.home.z);
    // A clean stop can leave the back shoe behind: add one closing step to
    // bring it under the hips. A receiver keeps the stance as it landed.
    if (!receiving && behind > .12) {
      gait.steps = index+2;
      gait.path = gait.steps*span;
      gait.distance = (index+1)*span;
    } else gait.moving = false;
  }
  if (!receiving && !swinging) gait.arrived = false;
  if (swinging) gait.yaw = motion.yawRad;
}
export function finishPose(actor) {
  const rig=actor.rig;
  if(!rig)return;
  const phase = actor.strokeMotion?.phase;
  const hip = rig.hipPivot;
  // Carry the chest toward a wide or low grip before extending the elbow.
  // Only the presentation skeleton moves; racket and root remain untouched.
  const dominantSign = actor.handedness === 'left' ? 1 : -1;
  const striking = rig.limbs.find(part => part.arm && part.sign === dominantSign);
  if (actor.racketPivot && actor.racketKinematics && rig.legs[0].anchor) {
    actor.model.worldToLocal(striking.top.getWorldPosition(start));
    direction.subVectors(striking.end.position,start);
    const extension = Math.min(.15, Math.max(0,direction.length()-.654));
    direction.normalize().multiplyScalar(extension);
    hip.position.x += direction.x*.54;
    hip.position.z += direction.z*.54;
    hip.position.y += Math.min(.035,direction.y*.71);
    hip.rotation.x += direction.z*.88;
    hip.rotation.z -= direction.x*.88;
  }
  keepInside(actor);
  for (const leg of rig.legs) {
    // Dedicated stroke choreography owns both steps during contact/recovery.
    if (leg.anchor && phase !== 'swing' && phase !== 'recover') placeShoe(actor,leg);
    const foot = leg.end.position;
    const x = hip.position.x + .099*leg.sign;
    const z = hip.position.z;
    const distance = Math.hypot(foot.x-x, foot.z-z);
    // Stop a stranded foot stretching the trailing knee during hard cuts.
    const limit = Math.sqrt(Math.max(.08,.86**2 - (hip.position.y-foot.y)**2));
    if (distance > limit) {
      // Between steps an overstretched shoe leaves the floor, heel up. Into
      // contact the back toe stays down and drags, as in a real lunge.
      const trail = distance-limit;
      const stroke = actor.strokeMotion;
      const lunging = stroke?.phase === 'swing' && stroke.progress < .4;
      foot.y += Math.min(lunging ? .02 : .24,trail*.7);
      leg.end.rotation.x += Math.min(.9,trail*1.8);
      foot.x = x + (foot.x-x)*limit/distance;
      foot.z = z + (foot.z-z)*limit/distance;
    }
  }
  for (const part of rig.limbs) {
    if (part.arm && part !== striking && actor.freeHandPose) {
      // Free arm counter-swings while the grip stays on the game racket.
      actor.model.worldToLocal(part.top.getWorldPosition(start));
      part.end.position.copy(actor.freeHandPose);
      part.end.position.z += rig.counterSwing || 0;
      direction.subVectors(part.end.position,start).clampLength(0,.661);
      part.end.position.copy(start).add(direction);
      keepHandInside(part.end);
    }
    solve(part,actor.model);
  }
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
    const blend=1-Math.exp(-dt*13);
    const run=rig.run=T.MathUtils.lerp(rig.run || 0, Math.min(1,speed/3.8),blend);
    const brake=Math.max(0,run-Math.min(1,speed/3.8));
    const reaction=Math.sin(rig.reaction*Math.PI);
    rig.reaction-=Math.sign(rig.reaction)*Math.min(dt,Math.abs(rig.reaction));
    direction.copy(ball.pos);
    actor.root.worldToLocal(direction);
    const phase=actor.strokeMotion?.phase;
    const committed=phase==='swing' || phase==='recover';
    const low=1-T.MathUtils.smoothstep(direction.y,.23,1.26);
    const reach=committed ? 1 : actor.strokeMotion?.prepareWeight || 0;
    const load=rig.load=T.MathUtils.lerp(rig.load || 0, reach*(.38+.62*low),blend);
    footwork(actor,dt,run,load,ball);
    direction.copy(ball.pos);
    actor.root.worldToLocal(direction);
    const lane=T.MathUtils.clamp(direction.x,-1,1);
    const heading=actor.root.rotation.y;
    const lateral=(Math.cos(heading)*actor.vel.x-Math.sin(heading)*actor.vel.z)/Math.max(3,speed);
    const forward=(Math.sin(heading)*actor.vel.x+Math.cos(heading)*actor.vel.z)/Math.max(3,speed);
    const drive=run*Math.sin(rig.stride);
    const bounce=.024*run*Math.cos(2*rig.stride)+.005*Math.sin(t*3.2);
    const hip=rig.hipPivot;
    hip.position.set(-.032*drive+.074*lane*load,.847+bounce-.038*run-.097*load-.06*brake+.046*reaction,
      -.043+.046*forward+.065*load);
    hip.rotation.set(.21+.11*forward+.23*load-.18*reaction,
      .14*drive+.13*lane*load,-.115*lateral-.14*lane*load+.032*drive);
    rig.counterSwing=(actor.handedness==='left' ? -1 : 1)*drive*.155*(1-reach);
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
