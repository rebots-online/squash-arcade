import * as THREE from 'three';
import { PracticeRunner } from './runner.js';
import { setAppearance, setFacePhoto, setFaceCrop, clearFacePhoto } from './rig.js';
import { ReplayBuffer, CanvasRecorder, screenshot } from './media.js';
import { COURT_SPECS as C } from '../../src/squash/CourtGeometry.js';

const $=id=>document.getElementById(id), $$=q=>[...document.querySelectorAll(q)];
const mount=$('canvasMount'), viewport=$('viewport');
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});}
catch(e){$('courtStatus').textContent='WebGL unavailable: '+e.message;throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.22;
mount.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#1b2d37');scene.fog=new THREE.Fog('#1b2d37',23,55);
const camera=new THREE.PerspectiveCamera(47,1,.06,100);
const ambient=new THREE.HemisphereLight(0xe6f4ff,0xb39a82,2.25);scene.add(ambient);
const sun=new THREE.DirectionalLight(0xfff6e9,3.3);sun.position.set(-3,8,3.5);sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:25});
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025;sun.shadow.bias=-.0003;scene.add(sun);
const fill=new THREE.DirectionalLight(0xc4e8ff,1.55);fill.position.set(4,4,-5);scene.add(fill);
const wood=document.createElement('canvas');wood.width=1024;wood.height=1536;
const ctx=wood.getContext('2d');
let seed=34;const rnd=()=>{seed=(seed*1664525+1013904223)|0;return(seed>>>0)/4294967296;};
ctx.fillStyle='#bc935d';ctx.fillRect(0,0,wood.width,wood.height);
for(let x=0;x<1024;x+=34){let y=-Math.floor(rnd()*180);while(y<1536){const len=150+Math.floor(rnd()*200),v=174+Math.floor(rnd()*29);
ctx.fillStyle=`rgb(${v+23},${v-7},${v-43})`;ctx.fillRect(x,y,33,len-1);
ctx.fillStyle='rgba(100,66,40,.075)';for(let i=0;i<14;i++){const px=x+rnd()*32;ctx.fillRect(px,y,1,len-rnd()*40);}ctx.strokeStyle='rgba(83,57,33,.16)';ctx.strokeRect(x+.5,y+.5,33,len-1);y+=len;}}
const woodTex=new THREE.CanvasTexture(wood);woodTex.colorSpace=THREE.SRGBColorSpace;woodTex.anisotropy=8;
const floor=new THREE.Mesh(new THREE.PlaneGeometry(C.WIDTH,C.LENGTH),new THREE.MeshStandardMaterial({map:woodTex,roughness:.64,metalness:.03}));
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const mat=(color,opts={})=>new THREE.MeshStandardMaterial({color,roughness:.75,...opts});
const box=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.receiveShadow=true;scene.add(b);return b;};
const lineMat=mat(0xbd3443,{roughness:.7});
const wallmat=mat(0xb8c4bf,{roughness:.96});
const glass=mat(0x7eacb9,{transparent:true,opacity:.13,depthWrite:false,roughness:.22,metalness:.05,side:THREE.DoubleSide});
const front=box(C.WIDTH,4.6,.10,wallmat,0,2.3,C.FRONT_WALL_Z-.05);
const tin=box(C.WIDTH,C.TIN_HEIGHT_Y,.035,mat(0x697b81),0,C.TIN_HEIGHT_Y/2,C.FRONT_WALL_Z+.014);
box(C.WIDTH,.045,.03,lineMat,0,C.TIN_HEIGHT_Y,C.FRONT_WALL_Z+.043);
box(C.WIDTH,.045,.03,lineMat,0,C.SERVICE_LINE_Y,C.FRONT_WALL_Z+.043);
box(C.WIDTH,.045,.03,lineMat,0,C.FRONT_WALL_OUT_Y,C.FRONT_WALL_Z+.043);
for(const sign of [-1,1]){
  const x=sign*(C.HALF_WIDTH+.02);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([x,0,-C.HALF_LENGTH,x,C.FRONT_WALL_OUT_Y,-C.HALF_LENGTH,x,C.BACK_WALL_OUT_Y,C.HALF_LENGTH,x,0,-C.HALF_LENGTH,x,C.BACK_WALL_OUT_Y,C.HALF_LENGTH,x,0,C.HALF_LENGTH],3));g.computeVertexNormals();scene.add(new THREE.Mesh(g,glass));
  const rail=box(.035,.04,C.LENGTH,lineMat,x,2.13,0);
  rail.position.y=(C.FRONT_WALL_OUT_Y+C.BACK_WALL_OUT_Y)/2;
  rail.rotation.x=Math.atan2(C.FRONT_WALL_OUT_Y-C.BACK_WALL_OUT_Y,C.LENGTH);
  for(let z=-4.8;z<=4.9;z+=2.43)box(.05,2.13,.035,mat(0x6d8d95),x,1.065,z);
}
box(C.WIDTH,2.13,.035,glass,0,1.065,C.BACK_WALL_Z+.02);
box(C.WIDTH,.04,.035,lineMat,0,C.BACK_WALL_OUT_Y,C.BACK_WALL_Z+.035);
for(const x of [-3.2,-1.6,0,1.6,3.2])box(.038,2.13,.035,mat(0x6d8d95),x,1.065,C.BACK_WALL_Z+.04);
const floorLine=(w,d,x,z)=>box(w,.009,d,lineMat,x,.006,z);
floorLine(C.WIDTH,.046,0,C.SHORT_LINE_Z);floorLine(.046,C.BACK_WALL_Z-C.SHORT_LINE_Z,0,(C.BACK_WALL_Z+C.SHORT_LINE_Z)/2);
for(const sign of [-1,1]){const innerX=sign*(C.HALF_WIDTH-C.SERVICE_BOX_SIZE);floorLine(.045,C.SERVICE_BOX_SIZE,innerX,C.SHORT_LINE_Z+C.SERVICE_BOX_SIZE/2);floorLine(C.SERVICE_BOX_SIZE,.045,sign*(C.HALF_WIDTH-C.SERVICE_BOX_SIZE/2),C.SHORT_LINE_Z+C.SERVICE_BOX_SIZE);}
const tRing=new THREE.Mesh(new THREE.RingGeometry(.28,.30,50),new THREE.MeshBasicMaterial({color:0xfff7d3,transparent:true,opacity:.7,side:THREE.DoubleSide}));tRing.rotation.x=-Math.PI/2;tRing.position.set(C.T_POS.x,.012,C.T_POS.z);scene.add(tRing);
box(12,.2,15,mat(0x33434b),0,-.12,0);
const runner=new PracticeRunner();
for(const a of runner.actors)scene.add(a.root);
const ballMesh=new THREE.Mesh(new THREE.SphereGeometry(C.BALL_RADIUS*1.65,24,20),new THREE.MeshStandardMaterial({color:0x172525,roughness:.58,emissive:0xb2e044,emissiveIntensity:.3}));
ballMesh.castShadow=true;scene.add(ballMesh);
for(const sign of [-1,1]){const dot=new THREE.Mesh(new THREE.SphereGeometry(.006,10,8),new THREE.MeshBasicMaterial({color:0xf5ec45}));dot.position.set(sign*.014,.028,.009);ballMesh.add(dot);}
// A small visibility ring is visual only and never enters collision detection.
const ballMarker=new THREE.Mesh(new THREE.RingGeometry(.065,.075,24),new THREE.MeshBasicMaterial({color:0xe9f69b,transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false}));ballMarker.rotation.x=-Math.PI/2;scene.add(ballMarker);
const nodes=[];for(const a of runner.actors)a.root.traverse(n=>nodes.push(n));nodes.push(ballMesh,ballMarker);
const replay=new ReplayBuffer(nodes);let paused=false,replayPlaying=true,view='court',selected='player',resumePaused=false;
const camTarget=new THREE.Vector3(),nextCam=new THREE.Vector3(),nextTarget=new THREE.Vector3(),temp=new THREE.Vector3(),q=new THREE.Quaternion();
let firstCam=true,previous=performance.now(),previewURLs={},photoState={player:{scale:1,x:0,y:0},opponent:{scale:1,x:0,y:0}},photoBusy=new Set();
const actor=()=>runner.actor(selected);
const recorder=new CanvasRecorder(renderer.domElement,status=>{$('mediaStatus').textContent=status;updateRecordButton();});
function updateRecordButton(){$('record').classList.toggle('recording',recorder.recording);$('recordLabel').textContent=recorder.recording?'Stop & download':recorder.finishing?'Encoding…':'Record clip';$('record').disabled=!recorder.supported||recorder.finishing;}
if(!recorder.supported){$('record').title='Recording unavailable in this browser';$('mediaStatus').textContent='Recording unavailable; PNG and replay available';}updateRecordButton();
function resize(){const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(mount);resize();
function positionBall(){ballMesh.position.copy(runner.ball.pos);ballMarker.position.set(runner.ball.pos.x,.015,runner.ball.pos.z);}
function chooseCamera(mode){view=mode;$$('[data-camera]').forEach(b=>b.classList.toggle('active',b.dataset.camera===mode));}
function updateCamera(dt){const who=actor();who.root.updateMatrixWorld(true);
  if(view==='face'){
    const h=who.rig.head||who.rig.neckPivot;h.getWorldPosition(nextTarget);
    // Head attachment typically sits at the skull or base of neck. Face center uses model geometry.
    nextTarget.y-=.005;
    h.getWorldQuaternion(q);temp.set(0,.06,1).applyQuaternion(q);
    nextCam.copy(nextTarget).addScaledVector(temp,.82);
  }else if(view==='stroke'){who.root.getWorldPosition(nextTarget);nextTarget.y=1.02;
    nextCam.copy(nextTarget).add(new THREE.Vector3(2.8,1.4,-2.8));}
  else {nextTarget.set(0,.83,-.35);nextCam.set(4.8,6.15,10.05);if(camera.aspect<1.16)nextCam.set(5.5,6.8,11.6);}
  // Front wall is solid from behind, but a face close-up must not be occluded by it.
  const outside=nextCam.z<C.FRONT_WALL_Z+.3||view==='face';front.visible=!outside;tin.visible=!outside;
  const f=firstCam||view==='face'?1:1-Math.exp(-6*dt);camera.position.lerp(nextCam,f);camTarget.lerp(nextTarget,f);camera.lookAt(camTarget);firstCam=false;
}
function poseStatus(a){const m=a.strokeMotion?.phase||'idle';return m==='idle'&&runner.ball.lastHitter===a.role&&a.vel.length()>.35?'return':m;}
function phaseName(p){return({idle:'Ready',prepare:'Racket up',swing:'Plant & strike',recover:'Follow-through',return:'T recovery'})[p]||p;}
function updateHUD(){
  const ph=poseStatus(actor()),s=runner.status;
  $('modeLabel').textContent=replay.active?'INSTANT REPLAY':paused?'PAUSED':'LIVE PRACTICE';
  $('stateDot').style.background=replay.active?'#f0b55a':paused?'#a3b0b7':'';
  if(!replay.active){
    $('hits').textContent=String(s.rallyShots??runner.ball.rallyStrokeCount??0);
    $('p1phase').textContent=phaseName(poseStatus(runner.player)).toUpperCase();
    $('p2phase').textContent=phaseName(poseStatus(runner.opponent)).toUpperCase();
    $('courtStatus').textContent=paused?'Practice paused':s.phase==='POINT_OVER'?(s.pointResult||'Rally ended'):phaseName(ph)+(s.lastShot?' · '+s.lastShot:'');
    $$('#motionRail [data-phase]').forEach(n=>n.classList.toggle('active',n.dataset.phase===ph));
  }else{
    $('courtStatus').textContent='Replay · '+replay.offset.toFixed(1)+'s / '+replay.duration.toFixed(1)+'s';
    $('p1phase').textContent='RECORDED';$('p2phase').textContent='RECORDED';
    $$('#motionRail [data-phase]').forEach(n=>n.classList.remove('active'));
    $('scrub').value=String(replay.offset);$('replayTime').value=replay.offset.toFixed(1)+'s';
  }
  $('pause').textContent=(replay.active?!replayPlaying:paused)?'▶':'Ⅱ';
  $('pause').setAttribute('aria-label',(replay.active?!replayPlaying:paused)?'Resume':'Pause');
  $('replay').disabled=replay.active||replay.count<2;
}
function loop(now){const dt=Math.min(.15,Math.max(0,(now-previous)/1000));previous=now;
  if(replay.active){if(replayPlaying){replay.seek(replay.offset+dt*Number($('replaySpeed').value));if(replay.offset>=replay.duration){replayPlaying=false;$('playReplay').textContent='▶';}}}
  else if(!paused){runner.tick(dt);positionBall();replay.record(runner.simTime);}
  updateCamera(dt);scene.updateMatrixWorld(true);renderer.render(scene,camera);updateHUD();requestAnimationFrame(loop);
}
function refreshIdentity(){
  const a=actor(),p=a.profile||{},c=photoState[selected];
  for(const id of ['skin','hair','jersey','shorts']){$(id).value='#'+a.rig.mats[id].color.getHexString();}
  $('hand').value=a.pendingHandedness||a.handedness;
  $('faceScale').value=c.scale;$('faceX').value=c.x;$('faceY').value=c.y;
  const preview=$('photoPreview');preview.replaceChildren();
  if(previewURLs[selected]){const img=document.createElement('img');img.src=previewURLs[selected];img.alt='Selected athlete portrait';preview.append(img);$('photoStatus').textContent='Local portrait applied';}
  else {preview.textContent='No photo';$('photoStatus').textContent='No photo selected';}
  $('clearPhoto').disabled=!previewURLs[selected]||replay.active;
  for(const id of ['faceScale','faceX','faceY'])$(id).disabled=!previewURLs[selected]||replay.active;
  $$('[data-role]').forEach(b=>b.classList.toggle('active',b.dataset.role===selected));
}
function ensureLive(){if(replay.active){$('mediaStatus').textContent='Return live to edit or play.';return false;}return true;}
$$('[data-role]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.role;runner.setSetting('selectedRole',selected);refreshIdentity();}));
$$('[data-camera]').forEach(btn=>btn.addEventListener('click',()=>chooseCamera(btn.dataset.camera)));
$('photo').addEventListener('change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file||!ensureLive())return;
  const role=selected,a=runner.actor(role);if(photoBusy.has(role))return;photoBusy.add(role);
  $('photoStatus').textContent='Decoding image…';
  try{const applied=await setFacePhoto(a,file);if(applied===false)return;if(previewURLs[role])URL.revokeObjectURL(previewURLs[role]);
    previewURLs[role]=URL.createObjectURL(file);photoState[role]={scale:1,x:0,y:0};setFaceCrop(a,photoState[role]);replay.reset();
    if(role===selected){refreshIdentity();chooseCamera('face');}
  }catch(error){$('photoStatus').textContent='Photo not applied: '+error.message;}
  finally{photoBusy.delete(role);}
});
$('clearPhoto').addEventListener('click',()=>{if(!ensureLive())return;clearFacePhoto(actor());if(previewURLs[selected])URL.revokeObjectURL(previewURLs[selected]);delete previewURLs[selected];photoState[selected]={scale:1,x:0,y:0};replay.reset();refreshIdentity();});
for(const [id,key] of [['faceScale','scale'],['faceX','x'],['faceY','y']])$(id).addEventListener('input',()=>{if(!ensureLive())return;photoState[selected][key]=Number($(id).value);setFaceCrop(actor(),photoState[selected]);replay.reset();});
for(const id of ['skin','hair','jersey','shorts'])$(id).addEventListener('input',()=>{if(!ensureLive())return;setAppearance(actor(),{[id]:$(id).value});replay.reset();});
$('hand').addEventListener('change',()=>{if(ensureLive())runner.setHandedness(selected,$('hand').value);});
$('side').addEventListener('change',()=>runner.setSetting('strokeSide',$('side').value));
$('shot').addEventListener('change',()=>runner.setSetting('shotType',$('shot').value));
$('autoPlay').addEventListener('change',()=>runner.setSetting('autoPlay',$('autoPlay').checked));
$('autoT').addEventListener('change',()=>runner.setSetting('autoT',$('autoT').checked));
function strike(){if(ensureLive()&&!runner.requestStroke(selected))$('mediaStatus').textContent='Stroke not queued: wait until selected athlete is receiving.';}
$('strike').addEventListener('click',strike);
function togglePause(){if(replay.active){replayPlaying=!replayPlaying;if(replayPlaying&&replay.offset>=replay.duration)replay.seek(0);$('playReplay').textContent=replayPlaying?'Ⅱ':'▶';}else paused=!paused;}
$('pause').addEventListener('click',togglePause);$('playReplay').addEventListener('click',togglePause);
$('reset').addEventListener('click',()=>{if(replay.active)leaveReplay();runner.reset();replay.reset();positionBall();paused=false;});
$('screenshot').addEventListener('click',async()=>{try{renderer.render(scene,camera);const size=await screenshot(renderer.domElement);$('mediaStatus').textContent='PNG downloaded · '+Math.round(size/1024)+' KB';}catch(e){$('mediaStatus').textContent=e.message;}});
$('record').addEventListener('click',()=>{try{recorder.recording?recorder.stop():recorder.start();updateRecordButton();}catch(e){$('mediaStatus').textContent=e.message;updateRecordButton();}});
function lockEdits(lock){for(const id of ['photo','skin','hair','jersey','shorts','hand','side','shot','autoPlay','autoT','strike'])$(id).disabled=lock;$$('[data-role], [data-move]').forEach(b=>b.disabled=lock);refreshIdentity();}
function leaveReplay(){replay.exit();paused=resumePaused;positionBall();$('replayPanel').hidden=true;lockEdits(false);$('mediaStatus').textContent='Returned to live practice';}
$('replay').addEventListener('click',()=>{if(photoBusy.size){$('mediaStatus').textContent='Wait for portrait decoding';return;}if(replay.enter()){resumePaused=paused;paused=true;runner.keysDown.clear();runner.setMove(0,0);replayPlaying=true;$('playReplay').textContent='Ⅱ';$('scrub').max=String(replay.duration);$('replayPanel').hidden=false;lockEdits(true);$('mediaStatus').textContent='Reviewing recorded transforms';}});
$('exitReplay').addEventListener('click',leaveReplay);
$('scrub').addEventListener('input',()=>{replayPlaying=false;$('playReplay').textContent='▶';replay.seek(Number($('scrub').value));});
const moveKeys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight']);
window.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName)||replay.active)return;if(moveKeys.has(e.code)){e.preventDefault();runner.keysDown.add(e.code);}if(e.code==='Space'&&!e.repeat){e.preventDefault();strike();}});
window.addEventListener('keyup',e=>runner.keysDown.delete(e.code));
window.addEventListener('blur',()=>{runner.keysDown.clear();runner.setMove(0,0);});
$$('[data-move]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();if(!ensureLive())return;b.setPointerCapture(e.pointerId);runner.setMove(...b.dataset.move.split(',').map(Number));});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>runner.setMove(0,0));});
window.addEventListener('pagehide',()=>{recorder.dispose();for(const url of Object.values(previewURLs))URL.revokeObjectURL(url);});
refreshIdentity();positionBall();updateCamera(1);requestAnimationFrame(loop);
// Read-only local diagnostics for observed lab verification.
window.squashLab={runner,replay,scene,camera,renderer};
