/** Transform-only rolling recording. It never retains or advances live game state. */
export class ReplayBuffer {
  constructor(nodes, {fps=30, seconds=12}={}) {
    this.nodes=nodes; this.fps=fps; this.capacity=Math.ceil(fps*seconds)+1;
    this.stride=nodes.length*10;
    this.data=new Float32Array(this.capacity*this.stride);
    this.times=new Float64Array(this.capacity);
    this.reset();
  }
  reset(){this.count=0;this.head=0;this.last=-Infinity;this.active=false;this.live=null;this.offset=0;}
  snapshot(target,offset=0){
    let i=offset;
    for(const n of this.nodes){
      n.position.toArray(target,i);n.quaternion.toArray(target,i+3);n.scale.toArray(target,i+7);
      i+=10;
    }
  }
  record(t){
    if(this.active||t-this.last<1/this.fps-.001)return;
    this.last=t; this.snapshot(this.data,this.head*this.stride);
    this.times[this.head]=t;this.head=(this.head+1)%this.capacity;
    this.count=Math.min(this.capacity,this.count+1);
  }
  slot(i){return (this.head-this.count+i+this.capacity)%this.capacity;}
  get duration(){return this.count>1?this.times[this.slot(this.count-1)]-this.times[this.slot(0)]:0;}
  enter(){if(this.count<2)return false;this.live=new Float64Array(this.stride);this.snapshot(this.live);
    this.active=true;this.offset=0;this.seek(0);return true;}
  seek(offset){
    if(!this.active)return;
    this.offset=Math.max(0,Math.min(this.duration,offset));
    const t=this.times[this.slot(0)]+this.offset;
    let lo=0,hi=this.count-1;
    while(lo<hi){const mid=(lo+hi)>>1;if(this.times[this.slot(mid)]<t)lo=mid+1;else hi=mid;}
    const b=this.slot(lo),a=this.slot(Math.max(0,lo-1)),delta=this.times[b]-this.times[a];
    const u=delta?Math.max(0,Math.min(1,(t-this.times[a])/delta)):0;
    for(let j=0;j<this.nodes.length;j++){
      const n=this.nodes[j],x=a*this.stride+j*10,y=b*this.stride+j*10,d=this.data;
      n.position.set(d[x]+(d[y]-d[x])*u,d[x+1]+(d[y+1]-d[x+1])*u,d[x+2]+(d[y+2]-d[x+2])*u);
      // slerpFlat performs shortest-path quaternion interpolation, including opposing signs.
      this.quaternionScratch??=new Float32Array(4);
      n.quaternion.constructor.slerpFlat(this.quaternionScratch,0,d,x+3,d,y+3,u);
      n.quaternion.fromArray(this.quaternionScratch);
      n.scale.set(d[x+7]+(d[y+7]-d[x+7])*u,d[x+8]+(d[y+8]-d[x+8])*u,d[x+9]+(d[y+9]-d[x+9])*u);
    }
  }
  exit(){
    if(!this.active)return;
    for(let i=0;i<this.nodes.length;i++){const n=this.nodes[i],x=i*10;
      n.position.fromArray(this.live,x);n.quaternion.fromArray(this.live,x+3);n.scale.fromArray(this.live,x+7);}
    this.active=false;this.live=null;
  }
}
function save(blob,base){
  const uri=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=uri;a.download=base;a.click();setTimeout(()=>URL.revokeObjectURL(uri),2000);
}
const timestamp=()=>new Date().toISOString().replace(/[:.]/g,'-');
export function screenshot(canvas){
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(!blob){reject(new Error('Unable to encode PNG'));return;}save(blob,'squash-'+timestamp()+'.png');resolve(blob.size);
  },'image/png'));
}
export class CanvasRecorder{
  constructor(canvas,onStatus){this.canvas=canvas;this.onStatus=onStatus;this.recorder=null;this.stream=null;this.chunks=[];}
  get supported(){return typeof MediaRecorder!=='undefined'&&typeof this.canvas.captureStream==='function';}
  get recording(){return this.recorder?.state==='recording';}
  start(){
    if(!this.supported)throw new Error('Canvas recording is unavailable in this browser.');
    if(this.recorder&&this.recorder.state!=='inactive')return;
    if(this.finishing)throw new Error('Previous clip is still encoding.');
    const types=['video/webm;codecs=vp8','video/webm;codecs=vp9','video/webm','video/mp4'];
    const mimeType=types.find(t=>MediaRecorder.isTypeSupported(t));
    this.stream=this.canvas.captureStream(24);this.chunks=[];
    try{
      this.recorder=new MediaRecorder(this.stream,{...(mimeType?{mimeType}:{}),videoBitsPerSecond:2800000});
      const recorder=this.recorder;
      recorder.ondataavailable=e=>{if(e.data.size)this.chunks.push(e.data);};
      recorder.onerror=e=>{this.failed=true;this.onStatus('Recording failed: '+(e.error?.message||'encoder error'));if(recorder.state!=='inactive')recorder.stop();else this.release();};
      recorder.onstop=()=>{
        const type=recorder.mimeType||this.chunks[0]?.type||mimeType||'video/webm';
        const blob=new Blob(this.chunks,{type});this.chunks=[];this.release();this.finishing=false;
        if(!this.failed&&blob.size){save(blob,'squash-'+timestamp()+(type.includes('mp4')?'.mp4':'.webm'));this.onStatus('Clip downloaded · '+(blob.size/1048576).toFixed(2)+' MB');}
        else this.onStatus('No video data could be encoded.');
        this.failed=false;this.finishing=false;
      };
      this.failed=false;recorder.start(1000);this.onStatus('Recording court view');
    }catch(e){this.release();throw e;}
  }
  stop(){if(this.recording){this.finishing=true;this.recorder.stop();this.onStatus('Encoding clip…');}}
  release(){this.stream?.getTracks().forEach(t=>t.stop());this.stream=null;}
  dispose(){this.stop();this.release();}
}
