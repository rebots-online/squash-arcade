/**
 * Anatomical athlete presentation adapter.
 * Legacy contract: model faces local +Z; anatomical right = local -X;
 * pivots are meter-space anchors, not game bodies.
 *
 * Call prepareBasePose() after racket kinematics, then legacy StrokeMotion.applyPose()
 * and syncRacketGrip(), then solveAnatomy(). The renderer never writes actor.pos,
 * actor.vel, the ball, or shot state. Only scene nodes and presentation diagnostics.
 */
import * as THREE from 'three';

const { Vector3, Quaternion, Group, Mesh, MeshStandardMaterial } = THREE;
const Y = new Vector3(0, 1, 0);
const TAU = Math.PI * 2;
const clamp = THREE.MathUtils.clamp;
const ease = t => { const u = clamp(t, 0, 1); return u * u * (3 - 2 * u); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const scratch = Array.from({length: 24}, () => new Vector3());
const segQ = new Quaternion();
const sphere = new THREE.SphereGeometry(1, 24, 16);
const smallSphere = new THREE.SphereGeometry(1, 12, 8);

const defaults = {
  player: { skin: '#c49171', hair: '#33251e', jersey: '#cb3d3c', shorts: '#26292e', handedness: 'right' },
  opponent: { skin: '#855b43', hair: '#201b1b', jersey: '#277cb9', shorts: '#252f41', handedness: 'right' }
};

function standard(color, roughness=.85, metalness=0) {
  return new MeshStandardMaterial({color, roughness, metalness});
}

function group(parent, name, x=0,y=0,z=0) {
  const g = new Group();
  g.name = name;
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}

function mesh(parent, name, geom, mat) {
  const m = new Mesh(geom, mat);
  m.name = name; m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}

function ellipsoid(parent, name, mat, x,y,z, sx,sy,sz, detail=true) {
  const m = mesh(parent,name,detail?sphere:smallSphere,mat);
  m.position.set(x,y,z); m.scale.set(sx,sy,sz);
  return m;
}

// Elliptical cross-sections along local +Y. Each ring has [y, x radius, z radius, z offset].
// Geometry is immutable and reused across every pose.
function sections(rings, n=24) {
  const positions=[], indices=[];
  for (const [y,rx,rz,dz=0] of rings) {
    for(let j=0;j<n;j++) {
      const a=j*TAU/n;
      positions.push(Math.sin(a)*rx,y,Math.cos(a)*rz+dz);
    }
  }
  for(let i=0;i<rings.length-1;i++) for(let j=0;j<n;j++) {
    const a=i*n+j,b=i*n+(j+1)%n,c=(i+1)*n+j,d=(i+1)*n+(j+1)%n;
    indices.push(a,b,c,b,d,c);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setIndex(indices);g.computeVertexNormals();
  return g;
}
const bodyShapes={
  pelvis: sections([[-.14,.001,.001],[-.125,.11,.088],[-.09,.165,.112],[-.025,.174,.116],[.08,.148,.099],[.09,.001,.001]]),
  waist: sections([[-.025,.001,.001],[0,.145,.102],[.08,.135,.09],[.14,.146,.095],[.15,.001,.001]]),
  chest: sections([[-.025,.001,.001],[0,.14,.10],[.075,.157,.108],[.16,.188,.123],[.225,.207,.115],[.265,.193,.10],[.295,.105,.08],[.307,.001,.001]]),
  thigh: sections([[0,.075,.080],[.13,.091,.095],[.35,.083,.084],[.65,.061,.067],[.87,.049,.054],[1,.043,.048]]),
  short: sections([[0,.085,.087],[.1,.104,.108],[.38,.09,.096],[.64,.073,.077],[.69,.070,.075]]),
  shin:sections([[0,.047,.05],[.20,.060,.065,-.008],[.37,.066,.064,-.014],[.64,.045,.046,-.008],[.88,.030,.032],[1,.028,.031]]),
  sock:sections([[.78,.038,.040],[.82,.037,.039],[.92,.033,.035],[1,.033,.037]]),
  upperArm:sections([[0,.051,.05],[.15,.063,.058],[.38,.057,.054],[.65,.045,.043],[.87,.035,.036],[1,.032,.033]],18),
  sleeve:sections([[0,.066,.067],[.15,.073,.069],[.30,.067,.064],[.43,.059,.056]],18),
  forearm:sections([[0,.033,.034],[.18,.045,.043],[.4,.041,.038],[.7,.029,.027],[1,.023,.024]],18)
};

const HEAD={x:.084,y:.116,z:.093};

function faceZ(x,y) {
  return HEAD.z*Math.sqrt(Math.max(0,1-(x/HEAD.x)**2-(y/HEAD.y)**2));
}

/** Stable, UV-mapped curved projection surface. The provider can be swapped
 * for a retargeted mesh at the same head anchor (metres, +Z facial front). */
function faceSurface() {
  const vertices=[0,0,faceZ(0,0)+.0015], uvs=[.5,.5], ids=[];
  const rings=16, sides=64, rx=.076, ry=.102;
  for(let j=1;j<=rings;j++) for(let k=0;k<sides;k++) {
    const u=k*TAU/sides,r=j/rings;
    // Narrow toward mandibular edge.
    const yy=ry*r*Math.sin(u);
    const xx=rx*r*Math.cos(u)*(yy<-.035?1+.22*(yy+.035)/.067:1);
    vertices.push(xx,yy,faceZ(xx,yy)+.002);
    uvs.push(.5+xx/(2*rx),.5+yy/(2*ry));
  }
  for(let k=0;k<sides;k++) ids.push(0,1+k,1+(k+1)%sides);
  for(let j=1;j<rings;j++) for(let k=0;k<sides;k++) {
    const a=1+(j-1)*sides+k,b=1+(j-1)*sides+(k+1)%sides,c=a+sides,d=b+sides;
    ids.push(a,c,b,b,c,d);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  g.setIndex(ids);g.computeVertexNormals();
  return g;
}

function hairGeometry() {
  const vertices=[],ids=[], n=48,m=20;
  for(let i=0;i<=m;i++) for(let j=0;j<=n;j++) {
    const phi=j*TAU/n, frontal=(Math.cos(phi)+1)/2;
    const maxPolar=THREE.MathUtils.lerp(1.87,.92,frontal**1.9)+Math.sin(phi*3)*.024*frontal;
    const polar=(i/m)*maxPolar;
    const wave=1+.018*Math.sin(phi*7+polar*4)*Math.sin(polar);
    vertices.push(Math.sin(phi)*Math.sin(polar)*.089*wave,Math.cos(polar)*.122,Math.cos(phi)*Math.sin(polar)*.100*wave);
  }
  for(let i=0;i<m;i++) for(let j=0;j<n;j++) {
    const a=i*(n+1)+j,b=a+1,c=a+n+1,d=c+1;ids.push(a,c,b,b,c,d);
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(ids);g.computeVertexNormals();
  return g;
}

function buildHead(head, mat) {
  ellipsoid(head,'Cranium',mat.skin,0,0,0,HEAD.x,HEAD.y,HEAD.z);
  for(const s of [-1,1]) {
    ellipsoid(head,'Ear',mat.skin,s*.084,-.010,.005,.015,.032,.023);
    ellipsoid(head,'Ear shadow',mat.lip,s*.093,-.011,.018,.0045,.016,.007,false);
  }
  const hair=mesh(head,'Hair cap',hairGeometry(),mat.hair);
  hair.material.side=THREE.DoubleSide;
  const features=group(head,'Procedural facial features');
  const eyes=group(features,'Eyes');
  for(const s of [-1,1]){
    const x=s*.034,y=.013,z=faceZ(x,y)-.001;
    ellipsoid(eyes,'Eye socket',mat.lip,x,y,z,.021,.012,.007,false);
    ellipsoid(eyes,'Eye white',mat.eye,x,y,z+.006,.018,.008,.007,false);
    ellipsoid(eyes,'Iris',mat.iris,x,y,z+.012,.0065,.0065,.003,false);
    ellipsoid(eyes,'Pupil',mat.pupil,x,y,z+.014,.0033,.0033,.0015,false);
    ellipsoid(eyes,'Glint',mat.eye,x-.0015,y+.002,z+.015,.0016,.0016,.001,false);
    const brow=ellipsoid(features,'Brow',mat.hair,x,.035,faceZ(x,.035)+.002,.021,.004,.004,false);
    brow.rotation.z=s*-.085;
  }
  ellipsoid(features,'Nasal bridge',mat.skin,0,-.007,.094,.012,.031,.013);
  ellipsoid(features,'Nose tip',mat.skin,0,-.026,.111,.018,.012,.012);
  for (const s of [-1,1]) ellipsoid(features,'Nose ala',mat.skin,s*.011,-.032,.103,.008,.008,.010,false);
  ellipsoid(features,'Upper lip',mat.lip,0,-.059,faceZ(0,-.059)+.004,.025,.0045,.006,false);
  ellipsoid(features,'Lower lip',mat.lip,0,-.065,faceZ(0,-.065)+.006,.024,.005,.007,false);
  const patchMat = new MeshStandardMaterial({color:0xffffff, roughness:.90, transparent:true, depthWrite:false, side:THREE.DoubleSide, polygonOffset:true, polygonOffsetFactor:-1});
  const patch=mesh(head,'Local photo face projection',faceSurface(),patchMat);
  patch.visible=false;patch.castShadow=false;patch.renderOrder=2;
  return {head,features,patch,hair};
}

/**
 * Per-actor local photo provider. Tightly frame the face, looking straight
 * into the camera. Image bytes are never sent anywhere. Topology is stable:
 * material updates and visibility toggles are the only changes.
 */
export function createFaceProvider(nodes) {
  let source=null, texture=null, token=0;
  let crop={scale:1,x:0,y:0};
  function refresh(){
    if(!source) return;
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
    const ctx=canvas.getContext('2d');
    const width=source.naturalWidth||source.width;
    const height=source.naturalHeight||source.height;
    // Fit the face source to cover the portrait UVs, then zoom and pan.
    // x/y span the available extra image extent; at 1.0 no blank edges.
    const fit=Math.max(canvas.width/width,canvas.height/height)*crop.scale;
    const w=width*fit,h=height*fit;
    ctx.drawImage(source,(512-w)*.5-crop.x*Math.max(0,w-512)*.5,(512-h)*.5-crop.y*Math.max(0,h-512)*.5,w,h);
    ctx.globalCompositeOperation='destination-in';
    const mask=ctx.createRadialGradient(256,256,175,256,256,256);
    mask.addColorStop(0,'rgba(0,0,0,1)');mask.addColorStop(.75,'rgba(0,0,0,1)');mask.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=mask;ctx.fillRect(0,0,512,512);
    texture?.dispose();
    texture=new THREE.CanvasTexture(canvas);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=4;
    nodes.patch.material.map=texture;nodes.patch.material.needsUpdate=true;
    nodes.features.visible=false;nodes.patch.visible=true;
  }
  return {
    version:1,
    anchor:nodes.head,
    get hasPhoto(){return !!source;},
    get crop(){return {...crop};},
    async setPhoto(file){
      if(!file || !/^image\/(jpeg|png|webp)$/i.test(file.type)) throw new Error('Choose a JPEG, PNG or WebP portrait.');
      if(file.size>20*1024*1024) throw new Error('Choose an image smaller than 20 MB.');
      const generation=++token, url=URL.createObjectURL(file);
      const image=new Image();
      try {
        image.src=url;
        await image.decode();
        if(generation!==token)return false;
        source=image;crop={scale:1,x:0,y:0};refresh();
        return true;
      } finally {URL.revokeObjectURL(url);}
    },
    setCrop(next){
      crop={scale:clamp(Number(next.scale??crop.scale)||1,1,3),x:clamp(Number(next.x??crop.x)||0,-1,1),y:clamp(Number(next.y??crop.y)||0,-1,1)};
      refresh();
      return {...crop};
    },
    clear(){
      ++token;source=null;crop={scale:1,x:0,y:0};
      texture?.dispose();texture=null;
      nodes.patch.material.map=null;nodes.patch.material.needsUpdate=true;
      nodes.patch.visible=false;nodes.features.visible=true;
    },
    dispose(){this.clear();}
  };
}

function shoe(pivot,mat) {
  ellipsoid(pivot,'Rubber outsole',mat.sole,0,-.063,.068,.059,.013,.135);
  ellipsoid(pivot,'Court shoe upper',mat.shoe,0,-.026,.058,.056,.043,.126);
  ellipsoid(pivot,'Heel',mat.shoe,0,-.017,-.033,.049,.059,.068);
  ellipsoid(pivot,'Toe cap',mat.sole,0,-.042,.137,.054,.021,.048);
  for(let i=0;i<3;i++) {
    ellipsoid(pivot,'Lace',mat.sole,0,.014-i*.005,.039+i*.022,.036,.003,.004,false);
  }
}

function palm(pivot,mat,mirror=1) {
  ellipsoid(pivot,'Closed hand',mat.skin,0,0,0,.043,.056,.034);
  ellipsoid(pivot,'Thumb',mat.skin,.033*mirror,-.007,.021,.016,.037,.016,false).rotation.z=-.3*mirror;
  for(let i=0;i<3;i++) ellipsoid(pivot,'Finger knuckle',mat.skin,-.025*mirror,-.027+i*.023,.026,.021,.011,.017,false);
}

function buildRacket(pivot, accent){
  const racket=group(pivot,'Racket mesh');
  // Authority points in getRacketRimWorldPoints(): y=.345/.545/.755
  const black=standard(0x1e2227,.75), frame=standard(accent,.43,.24), string= new THREE.LineBasicMaterial({color:0xd6e1e0,transparent:true,opacity:.82});
  const handle=mesh(racket,'Wrapped grip',new THREE.CylinderGeometry(.015,.019,.17,12),black);handle.position.y=.085;
  for(let i=0;i<9;i++){
    const seam=mesh(racket,'Grip wrap',new THREE.TorusGeometry(.0165,.0012,6,12),black);seam.rotation.x=Math.PI/2;seam.position.y=.02+i*.017;
  }
  const shaft=mesh(racket,'Graphite shaft',new THREE.CylinderGeometry(.008,.012,.205,12),frame);shaft.position.y=.227;
  const tube=(name,points,r=.006) => {
    const path=new THREE.CatmullRomCurve3(points);
    return mesh(racket,name,new THREE.TubeGeometry(path,Math.max(8,points.length*3),r,8,path.closed),frame);
  };
  tube('Yoke L',[new Vector3(0,.255,0),new Vector3(-.032,.315,0),new Vector3(-.068,.384,0)],.008);
  tube('Yoke R',[new Vector3(0,.255,0),new Vector3(.032,.315,0),new Vector3(.068,.384,0)],.008);
  const rimPoints=[];
  for(let i=0;i<=48;i++) {
    const a=i/48*TAU;rimPoints.push(new Vector3(.128*Math.cos(a),.55+.205*Math.sin(a),0));
  }
  tube('Racket hoop',rimPoints,.008);
  const lines=[];
  for(let x=-.105;x<=.105+.0001;x+=.014) {
    const h=.196*Math.sqrt(1-(x/.119)**2);
    lines.push(x,.55-h,0,x,.55+h,0);
  }
  for(let y=-.18;y<=.18+.0001;y+=.015) {
    const w=.119*Math.sqrt(1-(y/.196)**2);
    lines.push(-w,.55+y,0,w,.55+y,0);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(lines,3));
  racket.add(new THREE.LineSegments(geo,string));
  return racket;
}

function limb(model, name, upperShape, lowerShape, upperCloth, lowerCloth, mats, endPivot, isLeg) {
  const upper=group(model,name+' upper segment'),lower=group(model,name+' lower segment');
  mesh(upper,name+' upper anatomy',upperShape,mats.skin);
  if(upperCloth)mesh(upper,name+' clothing',upperCloth,isLeg?mats.shorts:mats.jersey);
  mesh(lower,name+' lower anatomy',lowerShape,mats.skin);
  if(lowerCloth)mesh(lower,name+' sock',lowerCloth,mats.sole);
  const joint=ellipsoid(model,name+(isLeg?' knee':' elbow'),mats.skin,0,0,0,isLeg?.048:.033,isLeg?.049:.033,isLeg?.052:.037,false);
  const ball=ellipsoid(model,name+(isLeg?' hip':' shoulder'),isLeg?mats.shorts:mats.jersey,0,0,0,isLeg?.086:.063,isLeg?.074:.063,isLeg?.079:.062,false);
  if(isLeg)shoe(endPivot,mats);
  else palm(endPivot,mats,name.startsWith('Left')?-1:1);
  return {upper,lower,joint,ball,endPivot};
}

export function createAthlete(role, position=new Vector3(), profile={}) {
  const p={...defaults[role==='player'?'player':'opponent'],...profile,version:1};
  const root=new Group();root.name=role+' athlete root';root.position.copy(position);root.rotation.y=Math.PI;
  const model=group(root,'Anatomical presentation');
  const mats={
    skin:standard(p.skinColor||p.skin,.87),hair:standard(p.hairColor||p.hair,.91),jersey:standard(p.jerseyColor||p.shirtColor||p.jersey,.9),shorts:standard(p.shorts,.91),
    lip:standard(0x805143,.90),eye:standard(0xecdfd0,.4),iris:standard(0x45332a,.38),pupil:standard(0x161413,.4),
    shoe:standard(0xced5d6,.9),sole:standard(0xe9e7db,.99),trim:standard(0xeff3ee,.8)
  };
  const hipPivot=group(model,'Pelvic anchor',0,.94,0);
  mesh(hipPivot,'Pelvis and shorts',bodyShapes.pelvis,mats.shorts);
  const waist=group(hipPivot,'Waist',0,.055,0);
  mesh(waist,'Abdominal shirt',bodyShapes.waist,mats.jersey);
  const chest=group(waist,'Independent thorax',0,.14,0);
  mesh(chest,'Thorax shirt',bodyShapes.chest,mats.jersey).scale.y=1.17;
  ellipsoid(chest,'Neckline',mats.trim,0,.34,0,.072,.024,.075);
  const neckPivot=group(chest,'Cervical anchor',0,.34,0);
  ellipsoid(neckPivot,'Neck',mats.skin,0,.042,0,.054,.072,.054);
  const head=group(neckPivot,'Head attachment',0,.139,0);
  const faceNodes=buildHead(head,mats);
  const footLPivot=group(model,'Left ankle',.17,.078,.02);
  const footRPivot=group(model,'Right ankle',-.17,.078,.02);
  const handLPivot=group(model,'Left hand',.35,1.05,.22);
  const handRPivot=group(model,'Right hand',-.35,1.05,.22);
  const shoulderL=group(chest,'Left shoulder',.189,.282,0);
  const shoulderR=group(chest,'Right shoulder',-.189,.282,0);
  const hipL=group(hipPivot,'Left hip',.098,-.075,0);
  const hipR=group(hipPivot,'Right hip',-.098,-.075,0);
  const L=limb(model,'Left leg',bodyShapes.thigh,bodyShapes.shin,bodyShapes.short,bodyShapes.sock,mats,footLPivot,true);
  const R=limb(model,'Right leg',bodyShapes.thigh,bodyShapes.shin,bodyShapes.short,bodyShapes.sock,mats,footRPivot,true);
  const armL=limb(model,'Left arm',bodyShapes.upperArm,bodyShapes.forearm,bodyShapes.sleeve,null,mats,handLPivot,false);
  const armR=limb(model,'Right arm',bodyShapes.upperArm,bodyShapes.forearm,bodyShapes.sleeve,null,mats,handRPivot,false);
  const racketPivot=group(root,'Racket pivot',-.34,1.05,.22),racketMesh=buildRacket(racketPivot,role==='player'?0xd96a4b:0x477fae);
  const rig={hipPivot,waist,chest,neckPivot,head,footLPivot,footRPivot,handLPivot,handRPivot,hipL,hipR,shoulderL,shoulderR,legL:L,legR:R,armL,armR,mats,
    face:createFaceProvider(faceNodes),gait:[{mode:null,anchor:new Vector3(),start:new Vector3()},{mode:null,anchor:new Vector3(),start:new Vector3()}],
    walkBlend:0,thoraxYaw:0,headYaw:0,headPitch:0,diagnostics:{},footYaw:[0,0],lastPhase:'idle'
  };
  const actor={role,sideSign:1,handedness:p.handedness==='left'?'left':'right',
    root,model,parts:{head,torso:chest,handL:handLPivot,handR:handRPivot,footL:footLPivot,footR:footRPivot},
    racketPivot,racketMesh, rig, profile:p,pos:position.clone(),vel:new Vector3(),targetPos:position.clone(),maxSpeed:6.8,stridePhase:0,swingTimer:0,swingDuration:.34,swingType:'forehand',swingCooldown:0};
  prepareBasePose(actor,1/120,null);solveAnatomy(actor,null);
  return actor;
}

export function setAppearance(actor,values={}) {
  const p=actor.profile;
  const aliases={skin:values.skin??values.skinColor,hair:values.hair??values.hairColor,jersey:values.jersey??values.jerseyColor??values.shirtColor,shorts:values.shorts??values.shortsColor};
  for(const [name,value] of Object.entries(aliases)) if(value!=null) {
    actor.rig.mats[name].color.set(value);p[name]=value;
  }
  if(values.handedness==='left'||values.handedness==='right'){
    actor.handedness=values.handedness;p.handedness=values.handedness;
  }
  return {...p};
}
export const setFacePhoto = (actor,file) => actor.rig.face.setPhoto(file);
export const setFaceCrop = (actor,crop) => actor.rig.face.setCrop(crop);
export const clearFacePhoto = actor => actor.rig.face.clear();
/** Provider interface is deliberately independent of simulation or limb solving. */
export function replaceFaceProvider(actor,provider) {
  if(!provider || typeof provider.setPhoto!=='function' || typeof provider.setCrop!=='function' || typeof provider.clear!=='function')
    throw new TypeError('A face provider must implement setPhoto, setCrop and clear.');
  actor.rig.face.dispose?.();
  actor.rig.face=provider;
  return provider;
}
export function disposeAthlete(actor){
  actor.rig.face.dispose?.();actor.root.traverse(n=>{
    if(n.geometry && ![sphere,smallSphere,...Object.values(bodyShapes)].includes(n.geometry)) n.geometry.dispose();
    if(n.material) n.material.dispose();
  });
}

// A world-space stance anchor outside committed motion. The original
// StrokeMotion takes over the ankle targets at request/applyPose.
function gaitFoot(actor,index,phase,speed,dt) {
  const rig=actor.rig, p=index?rig.footRPivot:rig.footLPivot, state=rig.gait[index], s=index?-1:1;
  const alpha=rig.walkBlend,angle=actor.stridePhase+index*Math.PI;
  const step=(angle%TAU+TAU)%TAU;
  const mode=step<Math.PI?'stance':'swing';
  const ideal=scratch[0].set(s*.16,.078,.03);
  actor.model.localToWorld(ideal);
  if(phase==='swing'||phase==='recover'||alpha<.08){
    state.mode=null;
    const z=speed>.2? Math.cos(step)*.17*alpha:0;
    p.position.set(s*.16,.078+Math.max(0,-Math.sin(step))*.075*alpha,.025+z);
    p.rotation.set(0,s*.07,0);return;
  }
  if(!state.mode){
    state.anchor.copy(p.getWorldPosition(scratch[1]));
    state.start.copy(state.anchor);state.mode=mode;
  }
  if(mode!==state.mode){
    state.start.copy(p.getWorldPosition(scratch[1]));
    if(mode==='stance')state.anchor.copy(state.start);
    state.mode=mode;
  }
  const v=scratch[2].copy(actor.vel);v.y=0;
  if(speed>.01)v.multiplyScalar(1/speed);
  if(mode==='stance') {
    // Do not allow a stale gait anchor to pull the visible leg into a split.
    if(state.anchor.distanceTo(ideal)>.43)state.anchor.copy(ideal).addScaledVector(v,-.15);
    scratch[3].copy(state.anchor);
  } else {
    const u=(step-Math.PI)/Math.PI;
    const remaining=(1-u)*Math.PI/4.4;
    const destination=scratch[4].copy(ideal).addScaledVector(v,remaining+.19*alpha);
    scratch[3].lerpVectors(state.start,destination,ease(u));
    scratch[3].y=ideal.y+Math.sin(Math.PI*u)*(.11+.04*alpha);
  }
  scratch[3].lerp(ideal,1-alpha);
  const legReach=scratch[6].subVectors(scratch[3],ideal);legReach.y=0;
  if(legReach.length()>.44){
    legReach.setLength(.44);scratch[3].x=ideal.x+legReach.x;scratch[3].z=ideal.z+legReach.z;
  }
  p.position.copy(actor.model.worldToLocal(scratch[3]));
  p.rotation.set(mode==='swing'?-.17*Math.sin(step-Math.PI)*alpha:0,s*.07,0);
}

export function prepareBasePose(actor,dt=1/120,ball) {
  const r=actor.rig, m=actor.strokeMotion, phase=m?.phase??'idle';
  const speed=Math.hypot(actor.vel.x,actor.vel.z);
  const moving=clamp(speed/2,0,1);
  r.walkBlend=THREE.MathUtils.lerp(r.walkBlend,moving,1-Math.exp(-12*Math.max(dt,0)));
  const localVelocity=scratch[5].copy(actor.vel).applyAxisAngle(Y,-actor.root.rotation.y);
  // Establish an ordinary crouched athlete pose before additive legacy stroke.
  const prep=m?.prepareWeight??0;
  const bob=Math.sin(actor.stridePhase*2)*.015*r.walkBlend;
  r.hipPivot.position.set(localVelocity.x*.008,.94-.045*r.walkBlend-.020*prep+bob,0);
  r.hipPivot.rotation.set(.06+.055*r.walkBlend,Math.sin(actor.stridePhase)*.06*r.walkBlend,-clamp(localVelocity.x*.025,-.12,.12));
  r.waist.rotation.set(.035+.04*r.walkBlend,0,0);
  const sign=(m?.side==='backhand'?1:-1)*(actor.handedness==='left'?-1:1);
  const p=m?.progress??0;
  let desired=sign*.25*prep;
  if(phase==='swing') {
    // Pelvis initiates; thorax remains loaded briefly then rotates past hips.
    desired=sign*(.38*(1-ease(p/.34))-.36*ease((p-.22)/.62));
  } else if(phase==='recover') {
    const u=clamp((m.elapsedSec-m.contactDelaySec-m.followThroughSec)/m.recoverSec,0,1);
    desired=sign*-.36*(1-ease(u));
  } else if(phase==='idle')desired=Math.sin(actor.stridePhase+Math.PI)*.09*r.walkBlend;
  r.thoraxYaw=THREE.MathUtils.lerp(r.thoraxYaw,desired,1-Math.exp(-22*Math.max(dt,0)));
  r.chest.rotation.set(.04+.03*r.walkBlend,r.thoraxYaw,clamp(localVelocity.x*.012,-.08,.08));
  r.neckPivot.rotation.set(-.07,0,0);
  // Reset target rotations and locations; authoritative grip synchronization follows.
  r.handLPivot.position.set(.35,1.09,.21);r.handRPivot.position.set(-.35,1.09,.21);
  r.handLPivot.rotation.set(0,0,-.12);r.handRPivot.rotation.set(0,0,.12);
  actor.root.updateMatrixWorld(true);
  gaitFoot(actor,0,phase,speed,dt);gaitFoot(actor,1,phase,speed,dt);
  if(phase==='swing'&&r.lastPhase!=='swing'){
    r.footYaw[0]=actor.root.rotation.y+r.footLPivot.rotation.y;
    r.footYaw[1]=actor.root.rotation.y+r.footRPivot.rotation.y;
  }
  r.lastPhase=phase;
  actor.root.updateMatrixWorld(true);
}

function localAnchor(actor,node,out){node.getWorldPosition(out);return actor.model.worldToLocal(out);}

function aimSegment(segment,a,b) {
  segment.position.copy(a);
  const direction=scratch[17].subVectors(b,a),length=direction.length();
  if(length<.001){segment.scale.set(1,.001,1);return;}
  direction.divideScalar(length);
  segQ.setFromUnitVectors(Y,direction);
  segment.quaternion.copy(segQ);segment.scale.set(1,length,1);
}

/** Two link analytic IK. In-range joint positions preserve nominal bone lengths.
 * If legacy grip/plant is outside nominal reach, retain contact target and record
 * overreach; visual lengths extend just enough to connect (never alter physics).
 */
function solveChain(actor,limb,startNode,endNode,bendHint,upperLen,lowerLen,name,shoulder=false){
  const a=localAnchor(actor,startNode,scratch[8]),b=localAnchor(actor,endNode,scratch[9]);
  const axis=scratch[10].subVectors(b,a);
  let d=axis.length();
  if(d<.0001){axis.set(0,-1,0);d=.0001;}else axis.divideScalar(d);
  const nominalMax=upperLen+lowerLen;
  // Protract the shoulder slightly for a far reach; bounded and purely visual.
  if(shoulder&&d>nominalMax-.015){
    const offset=clamp(d-nominalMax+.015,0,.055);
    a.addScaledVector(axis,offset);d-=offset;
  }
  const stretch=Math.max(1,(d+.0001)/nominalMax);
  const l1=upperLen*stretch,l2=lowerLen*stretch;
  const safe=clamp(d,Math.abs(l1-l2)+.0001,l1+l2-.0001);
  const along=(l1*l1-l2*l2+safe*safe)/(2*safe);
  const height=Math.sqrt(Math.max(0,l1*l1-along*along));
  const bend=scratch[11].copy(bendHint).addScaledVector(axis,-bendHint.dot(axis));
  if(bend.lengthSq()<.00001){
    bend.set(0,0,1).addScaledVector(axis,-axis.z);
    if(bend.lengthSq()<.00001)bend.set(1,0,0).addScaledVector(axis,-axis.x);
  }
  bend.normalize();
  const mid=scratch[12].copy(a).addScaledVector(axis,along).addScaledVector(bend,height);
  aimSegment(limb.upper,a,mid);aimSegment(limb.lower,mid,b);
  limb.joint.position.copy(mid);limb.ball.position.copy(a);
  actor.rig.diagnostics[name+'OverreachM']=Math.max(0,d-nominalMax);
  actor.rig.diagnostics[name+'UpperM']=a.distanceTo(mid);
  actor.rig.diagnostics[name+'LowerM']=mid.distanceTo(b);
}

/** A lunge lowers the actual visual pelvis and tilts the linked trunk toward
 * the grip before IK. The ankle and grip anchors remain exact. This is
 * a bounded compensation for legacy actor-size and reach differences only.
 */
function anatomicalLunge(actor,phase) {
  const r=actor.rig,m=actor.strokeMotion;
  // Gait is ordinary motion; contact/through/release get a deeper lunge.
  const active=phase==='swing'||phase==='recover';
  let w=active?1:0;
  if(phase==='swing') w=.25+.75*ease((m.progress??0)/.25);
  if(phase==='recover')w=1-ease((m.elapsedSec-m.contactDelaySec-m.followThroughSec)/m.recoverSec);
  if(w<.001)return;
  // Center visible pelvis over the feet, but remain near the game actor.
  const mid=scratch[19].addVectors(r.footLPivot.position,r.footRPivot.position).multiplyScalar(.5);
  mid.y=0;
  const shift=scratch[20].subVectors(mid,r.hipPivot.position);shift.y=0;
  shift.multiplyScalar(.64*w);
  if(shift.length()>.27)shift.setLength(.27);
  r.hipPivot.position.add(shift);
  actor.root.updateMatrixWorld(true);
  const footL=localAnchor(actor,r.footLPivot,scratch[19]);
  const footR=localAnchor(actor,r.footRPivot,scratch[20]);
  const hipL=localAnchor(actor,r.hipL,scratch[21]);
  const hipR=localAnchor(actor,r.hipR,scratch[22]);
  let drop=0;
  for(const [hip,foot] of [[hipL,footL],[hipR,footR]]){
    const h=Math.hypot(hip.x-foot.x,hip.z-foot.z);
    const vertical=Math.sqrt(Math.max(.025,.81**2-h*h));
    drop=Math.max(drop,hip.y-foot.y-vertical);
  }
  const dominant=actor.handedness==='left'?r.handLPivot:r.handRPivot;
  const shoulder=actor.handedness==='left'?r.shoulderL:r.shoulderR;
  const armStart=localAnchor(actor,shoulder,scratch[19]);
  const armEnd=localAnchor(actor,dominant,scratch[20]);
  const dx=armEnd.x-armStart.x,dz=armEnd.z-armStart.z;
  const h=Math.hypot(dx,dz);
  // Linked waist tilt contributes up to ~0.20 m of shoulder reach.
  if(h>.39){
    const tilt=clamp((h-.39)*1.5,0,.57)*w;
    r.waist.rotation.x+=dz/h*tilt;
    r.waist.rotation.z-=dx/h*tilt;
  }
  actor.root.updateMatrixWorld(true);
  localAnchor(actor,shoulder,armStart);
  const hAfter=Math.hypot(armEnd.x-armStart.x,armEnd.z-armStart.z);
  const armVertical=Math.sqrt(Math.max(.025,.58**2-hAfter*hAfter));
  drop=Math.max(drop,(armStart.y-armEnd.y)-armVertical);
  r.hipPivot.position.y-=clamp(drop,0,.34)*w;
  actor.root.updateMatrixWorld(true);
}

export function solveAnatomy(actor,ball) {
  const r=actor.rig,m=actor.strokeMotion,phase=m?.phase??'idle';
  // A planted shoe maintains its world-space yaw while the pelvis rotates.
  // Support foot swivels into follow-through; recovery blends back to gait.
  if(phase==='swing'||phase==='recover'){
    const progress=m?.progress??0;
    const recover=phase==='recover'?ease((m.elapsedSec-m.contactDelaySec-m.followThroughSec)/m.recoverSec):0;
    const leadIsLeft=m.leadFoot==='left';
    for(let i=0;i<2;i++){
      const foot=i?r.footRPivot:r.footLPivot,isLead=(i===0)===leadIsLeft;
      const ordinary=foot.rotation.y;
      const turn=isLead?0:(m.side==='backhand'?-1:1)*(actor.handedness==='left'?-1:1)*ease((progress-.34)/.66)*.45;
      const committed=wrap(r.footYaw[i]-actor.root.rotation.y+turn);
      foot.rotation.y=committed+wrap(ordinary-committed)*recover;
    }
  }
  actor.root.updateMatrixWorld(true);
  anatomicalLunge(actor,phase);
  // Local +Z = forward; place knee in front of the leg and elbow low/outward.
  const kneeL=scratch[13].set(.1,0,1),kneeR=scratch[14].set(-.1,0,1);
  const side=m?.side??'forehand';
  const elbowL=scratch[15].set(.65,-1,side==='backhand'?-.22:-.38);
  const elbowR=scratch[16].set(-.65,-1,side==='backhand'?-.22:-.38);
  solveChain(actor,r.legL,r.hipL,r.footLPivot,kneeL,.405,.415,'leftLeg');
  solveChain(actor,r.legR,r.hipR,r.footRPivot,kneeR,.405,.415,'rightLeg');
  solveChain(actor,r.armL,r.shoulderL,r.handLPivot,elbowL,.295,.275,'leftArm',true);
  solveChain(actor,r.armR,r.shoulderR,r.handRPivot,elbowR,.295,.275,'rightArm',true);
  // Face tracks the ball but does not reach implausible cervical extremes.
  let desiredYaw=0,desiredPitch=0;
  if(ball?.pos){
    const target=scratch[18].copy(ball.pos);
    r.neckPivot.worldToLocal(target);
    target.y-=.139;
    desiredYaw=clamp(Math.atan2(target.x,target.z),-.80,.80);
    desiredPitch=clamp(-Math.atan2(target.y,Math.hypot(target.x,target.z)),-.46,.55);
  }
  r.headYaw+=wrap(desiredYaw-r.headYaw)*.16;
  r.headPitch+=(desiredPitch-r.headPitch)*.16;
  r.head.rotation.set(r.headPitch,r.headYaw,0,'YXZ');
  actor.root.updateMatrixWorld(true);
}
