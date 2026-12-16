(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Gr="160",Kl=0,qo=1,Zl=2,Da=1,Ia=2,mn=3,Bn=0,kt=1,zt=2,Un=0,pi=1,Ko=2,Zo=3,jo=4,jl=5,Zn=100,$l=101,Jl=102,$o=103,Jo=104,Ql=200,eh=201,th=202,nh=203,Pr=204,Lr=205,ih=206,sh=207,rh=208,oh=209,ah=210,ch=211,lh=212,hh=213,uh=214,dh=0,fh=1,ph=2,Ps=3,mh=4,gh=5,_h=6,vh=7,Na=0,xh=1,Sh=2,On=0,Mh=1,yh=2,Eh=3,Ua=4,Th=5,wh=6,Oa=300,gi=301,_i=302,Dr=303,Ir=304,Fs=306,Nr=1e3,tn=1001,Ur=1002,Pt=1003,Qo=1004,Mr=1005,Zt=1006,Ah=1007,Qi=1008,Fn=1009,bh=1010,Rh=1011,Xr=1012,Fa=1013,In=1014,Nn=1015,es=1016,Ba=1017,za=1018,jn=1020,Ch=1021,nn=1023,Ph=1024,Lh=1025,$n=1026,vi=1027,Dh=1028,ka=1029,Ih=1030,Ha=1031,Va=1033,yr=33776,Er=33777,Tr=33778,wr=33779,ea=35840,ta=35841,na=35842,ia=35843,Wa=36196,sa=37492,ra=37496,oa=37808,aa=37809,ca=37810,la=37811,ha=37812,ua=37813,da=37814,fa=37815,pa=37816,ma=37817,ga=37818,_a=37819,va=37820,xa=37821,Ar=36492,Sa=36494,Ma=36495,Nh=36283,ya=36284,Ea=36285,Ta=36286,Ga=3e3,Jn=3001,Uh=3200,Oh=3201,Xa=0,Fh=1,$t="",ut="srgb",Mn="srgb-linear",Yr="display-p3",Bs="display-p3-linear",Ls="linear",it="srgb",Ds="rec709",Is="p3",ui=7680,wa=519,Bh=512,zh=513,kh=514,Ya=515,Hh=516,Vh=517,Wh=518,Gh=519,Aa=35044,ba="300 es",Or=1035,xn=2e3,Ns=2001;class xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const Ts=Math.PI/180,Us=180/Math.PI;function ss(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function qa(i,e){return(i%e+e)%e}function Ku(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zu(i,e,t){return i!==e?(t-i)/(e-i):0}function ws(i,e,t){return(1-t)*i+t*e}function ju(i,e,t,n){return ws(i,e,1-Math.exp(-t*n))}function $u(i,e=1){return e-Math.abs(qa(i,e*2)-e)}function Ju(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ed(i,e){return i+Math.floor(Math.random()*(e-i+1))}function td(i,e){return i+Math.random()*(e-i)}function nd(i){return i*(.5-Math.random())}function id(i){i!==void 0&&(Ac=i);let e=Ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function sd(i){return i*Ts}function rd(i){return i*Us}function Ra(i){return(i&i-1)===0&&i!==0}function od(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ad(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),f=r((e-n)/2),u=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ae={DEG2RAD:Ts,RAD2DEG:Us,generateUUID:ss,clamp:At,euclideanModulo:qa,mapLinear:Ku,inverseLerp:Zu,lerp:ws,damp:ju,pingpong:$u,smoothstep:Ju,smootherstep:Qu,randInt:ed,randFloat:td,randFloatSpread:nd,seededRandom:id,degToRad:sd,radToDeg:rd,isPowerOfTwo:Ra,ceilPowerOfTwo:od,floorPowerOfTwo:Fr,setQuaternionFromProperEuler:ad,normalize:Ut,denormalize:qi};class we{constructor(e=0,t=0){we.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,t,n,s,r,a,o,c,l){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],E=s[7],C=s[2],R=s[5],A=s[8];return r[0]=a*_+o*M+c*C,r[3]=a*m+o*x+c*R,r[6]=a*p+o*E+c*A,r[1]=l*_+h*M+f*C,r[4]=l*m+h*x+f*R,r[7]=l*p+h*E+f*A,r[2]=u*_+d*M+g*C,r[5]=u*m+d*x+g*R,r[8]=u*p+d*E+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,g=t*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ro.makeScale(e,t)),this}rotate(e){return this.premultiply(ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new ke;function Xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){const i=Br("canvas");return i.style.display="block",i}const bc={};function As(i){i in bc||(bc[i]=!0,console.warn(i))}const Rc=new ke().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cc=new ke().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ys={[Mn]:{transfer:Ls,primaries:Ds,toReference:i=>i,fromReference:i=>i},[ut]:{transfer:it,primaries:Ds,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Bs]:{transfer:Ls,primaries:Is,toReference:i=>i.applyMatrix3(Cc),fromReference:i=>i.applyMatrix3(Rc)},[Yr]:{transfer:it,primaries:Is,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Cc),fromReference:i=>i.applyMatrix3(Rc).convertLinearToSRGB()}},cd=new Set([Mn,Bs]),Je={enabled:!0,_workingColorSpace:Mn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!cd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;const n=Ys[e].toReference,s=Ys[t].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ys[i].primaries},getTransfer:function(i){return i===$t?Ls:Ys[i].transfer}};function $i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ai;class Ka{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=Br("canvas")),Ai.width=e.width,Ai.height=e.height;const n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Br("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($i(t[n]/255)*255):t[n]=$i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ld=0;class Za{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=ss(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ao(s[a].image)):r.push(ao(s[a]))}else r=ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hd=0;class Ht extends xi{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=tn,s=tn,r=Zt,a=Qi,o=nn,c=Fn,l=Ht.DEFAULT_ANISOTROPY,h=$t){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ss(),this.name="",this.source=new Za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Jn?ut:$t),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case tn:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case tn:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ut?Jn:Ga}set encoding(e){As("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Jn?ut:$t}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Oa;Ht.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,E=(d+1)/2,C=(p+1)/2,R=(h+u)/4,A=(f+_)/4,L=(g+m)/4;return x>E&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=A/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=L/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((l+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n.encoding!==void 0&&(As("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Jn?ut:$t),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ht(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Za(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ti extends qh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ja extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kh extends Ht{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}let zn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3];const u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=u,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==u||l!==d||h!==g){let m=1-o;const p=c*u+l*d+h*g+f*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),R=Math.atan2(C,p*M);m=Math.sin(m*R)/C,o=Math.sin(o*R)/C}const E=o*M;if(c=c*m+u*E,l=l*m+d*E,h=h*m+g*E,f=f*m+_*E,m===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=C,l*=C,h*=C,f*=C}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*f+c*d-l*u,e[t+1]=c*g+h*u+l*f-o*d,e[t+2]=l*g+h*d+o*u-c*f,e[t+3]=h*g-o*f-c*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),n*Math.sin(r),n*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},v=class Zh{constructor(e=0,t=0,n=0){Zh.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};const co=new v,Pc=new zn;class rs{constructor(e=new v(1/0,1/0,1/0),t=new v(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(us),Ks.subVectors(this.max,us),bi.subVectors(e.a,us),Ri.subVectors(e.b,us),Ci.subVectors(e.c,us),kn.subVectors(Ri,bi),Hn.subVectors(Ci,Ri),oi.subVectors(bi,Ci);let t=[0,-kn.z,kn.y,0,-Hn.z,Hn.y,0,-oi.z,oi.y,kn.z,0,-kn.x,Hn.z,0,-Hn.x,oi.z,0,-oi.x,-kn.y,kn.x,0,-Hn.y,Hn.x,0,-oi.y,oi.x,0];return!lo(t,bi,Ri,Ci,Ks)||(t=[1,0,0,0,1,0,0,0,1],!lo(t,bi,Ri,Ci,Ks))?!1:(Zs.crossVectors(kn,Hn),t=[Zs.x,Zs.y,Zs.z],lo(t,bi,Ri,Ci,Ks))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Tn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Tn=[new v,new v,new v,new v,new v,new v,new v,new v],on=new v,qs=new rs,bi=new v,Ri=new v,Ci=new v,kn=new v,Hn=new v,oi=new v,us=new v,Ks=new v,Zs=new v,ai=new v;function lo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ai.fromArray(i,r);const o=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),c=e.dot(ai),l=t.dot(ai),h=n.dot(ai);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ud=new rs,ds=new v,ho=new v;class zs{constructor(e=new v,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ud.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);const t=ds.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(ho)),this.expandByPoint(ds.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const wn=new v,uo=new v,js=new v,Vn=new v,fo=new v,$s=new v,po=new v;class $a{constructor(e=new v,t=new v(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uo.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(uo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(js),o=Vn.dot(this.direction),c=-Vn.dot(js),l=Vn.lengthSq(),h=Math.abs(1-a*a);let f,u,d,g;if(h>0)if(f=a*c-o,u=a*o-c,g=r*h,f>=0)if(u>=-g)if(u<=g){const _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uo).addScaledVector(js,u),d}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){fo.subVectors(t,e),$s.subVectors(n,e),po.crossVectors(fo,$s);let a=this.direction.dot(po),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);const c=o*this.direction.dot($s.crossVectors(Vn,$s));if(c<0)return null;const l=o*this.direction.dot(fo.cross(Vn));if(l<0||c+l>a)return null;const h=-o*Vn.dot(po);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,s,r,a,o,c,l,h,f,u,d,g,_,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,d,g,_,m)}set(e,t,n,s,r,a,o,c,l,h,f,u,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Pi.setFromMatrixColumn(e,0).length(),r=1/Pi.setFromMatrixColumn(e,1).length(),a=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=a*h,d=a*f,g=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=d+g*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=g+d*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,d=c*f,g=l*h,_=l*f;t[0]=u+_*o,t[4]=g*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,d=c*f,g=l*h,_=l*f;t[0]=u-_*o,t[4]=-a*f,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,d=a*f,g=o*h,_=o*f;t[0]=c*h,t[4]=g*l-d,t[8]=u*l+_,t[1]=c*f,t[5]=_*l+u,t[9]=d*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-u*f,t[8]=g*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*f+g,t[10]=u-_*f}else if(e.order==="XZY"){const u=a*c,d=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-g,t[2]=g*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dd,e,fd)}lookAt(e,t,n){const s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Wn.crossVectors(n,Yt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Wn.crossVectors(n,Yt)),Wn.normalize(),Js.crossVectors(Yt,Wn),s[0]=Wn.x,s[4]=Js.x,s[8]=Yt.x,s[1]=Wn.y,s[5]=Js.y,s[9]=Yt.y,s[2]=Wn.z,s[6]=Js.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],E=n[11],C=n[15],R=s[0],A=s[4],L=s[8],S=s[12],T=s[1],N=s[5],F=s[9],O=s[13],P=s[2],I=s[6],B=s[10],X=s[14],Y=s[3],K=s[7],Q=s[11],se=s[15];return r[0]=a*R+o*T+c*P+l*Y,r[4]=a*A+o*N+c*I+l*K,r[8]=a*L+o*F+c*B+l*Q,r[12]=a*S+o*O+c*X+l*se,r[1]=h*R+f*T+u*P+d*Y,r[5]=h*A+f*N+u*I+d*K,r[9]=h*L+f*F+u*B+d*Q,r[13]=h*S+f*O+u*X+d*se,r[2]=g*R+_*T+m*P+p*Y,r[6]=g*A+_*N+m*I+p*K,r[10]=g*L+_*F+m*B+p*Q,r[14]=g*S+_*O+m*X+p*se,r[3]=M*R+x*T+E*P+C*Y,r[7]=M*A+x*N+E*I+C*K,r[11]=M*L+x*F+E*B+C*Q,r[15]=M*S+x*O+E*X+C*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+_*(+t*c*d-t*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+m*(+t*l*f-t*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-t*c*f+t*o*u+s*a*f-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=f*m*l-_*u*l+_*c*d-o*m*d-f*c*p+o*u*p,x=g*u*l-h*m*l-g*c*d+a*m*d+h*c*p-a*u*p,E=h*_*l-g*f*l+g*o*d-a*_*d-h*o*p+a*f*p,C=g*f*c-h*_*c-g*o*u+a*_*u+h*o*m-a*f*m,R=t*M+n*x+s*E+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=M*A,e[1]=(_*u*r-f*m*r-_*s*d+n*m*d+f*s*p-n*u*p)*A,e[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*A,e[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*A,e[4]=x*A,e[5]=(h*m*r-g*u*r+g*s*d-t*m*d-h*s*p+t*u*p)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*A,e[7]=(a*u*r-h*c*r+h*s*l-t*u*l-a*s*d+t*c*d)*A,e[8]=E*A,e[9]=(g*f*r-h*_*r-g*n*d+t*_*d+h*n*p-t*f*p)*A,e[10]=(a*_*r-g*o*r+g*n*l-t*_*l-a*n*p+t*o*p)*A,e[11]=(h*o*r-a*f*r-h*n*l+t*f*l+a*n*d-t*o*d)*A,e[12]=C*A,e[13]=(h*_*s-g*f*s+g*n*u-t*_*u-h*n*m+t*f*m)*A,e[14]=(g*o*s-a*_*s-g*n*c+t*_*c+a*n*m-t*o*m)*A,e[15]=(a*f*s-h*o*s+h*n*c-t*f*c-a*n*u+t*o*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,g=r*f,_=a*h,m=a*f,p=o*f,M=c*l,x=c*h,E=c*f,C=n.x,R=n.y,A=n.z;return s[0]=(1-(_+p))*C,s[1]=(d+E)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(d-E)*R,s[5]=(1-(u+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+x)*A,s[9]=(m-M)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Pi.set(s[0],s[1],s[2]).length();const a=Pi.set(s[4],s[5],s[6]).length(),o=Pi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],an.copy(this);const l=1/r,h=1/a,f=1/o;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=f,an.elements[9]*=f,an.elements[10]*=f,t.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=xn){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let d,g;if(o===xn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ns)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=xn){const c=this.elements,l=1/(t-e),h=1/(n-s),f=1/(a-r),u=(t+e)*l,d=(n+s)*h;let g,_;if(o===xn)g=(a+r)*f,_=-2*f;else if(o===Ns)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Pi=new v,an=new ct,dd=new v(0,0,0),fd=new v(1,1,1),Wn=new v,Js=new v,Yt=new v,Lc=new ct,Dc=new zn;class mt{constructor(e=0,t=0,n=0,s=mt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dc.setFromEuler(this),this.setFromQuaternion(Dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mt.DEFAULT_ORDER="XYZ";class Ja{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pd=0;const Ic=new v,Li=new zn,An=new ct,Qs=new v,fs=new v,md=new v,gd=new zn,Nc=new v(1,0,0),Uc=new v(0,1,0),Oc=new v(0,0,1),_d={type:"added"},vd={type:"removed"};class vt extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new v,t=new mt,n=new zn,s=new v(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ke}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Nc,e)}rotateY(e){return this.rotateOnAxis(Uc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Ic.copy(e).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nc,e)}translateY(e){return this.translateOnAxis(Uc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qs.copy(e):Qs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(fs,Qs,this.up):An.lookAt(Qs,fs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(An),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(_d)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vd)),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),An.multiply(e.parent.matrixWorld)),e.applyMatrix4(An),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,gd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++){const r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++){const o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new v(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new v,bn=new v,mo=new v,Rn=new v,Di=new v,Ii=new v,Fc=new v,go=new v,_o=new v,vo=new v;let er=!1;class en{constructor(e=new v,t=new v,n=new v){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),cn.subVectors(e,t),s.cross(cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){cn.subVectors(s,t),bn.subVectors(n,t),mo.subVectors(e,t);const a=cn.dot(cn),o=cn.dot(bn),c=cn.dot(mo),l=bn.dot(bn),h=bn.dot(mo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getUV(e,t,n,s,r,a,o,c){return er===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),er=!0),this.getInterpolation(e,t,n,s,r,a,o,c)}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(a,Rn.y),c.addScaledVector(o,Rn.z),c)}static isFrontFacing(e,t,n,s){return cn.subVectors(n,t),bn.subVectors(e,t),cn.cross(bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),cn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,s,r){return er===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),er=!0),en.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}getInterpolation(e,t,n,s,r){return en.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Di.subVectors(s,n),Ii.subVectors(r,n),go.subVectors(e,n);const c=Di.dot(go),l=Ii.dot(go);if(c<=0&&l<=0)return t.copy(n);_o.subVectors(e,s);const h=Di.dot(_o),f=Ii.dot(_o);if(h>=0&&f<=h)return t.copy(s);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(Di,a);vo.subVectors(e,r);const d=Di.dot(vo),g=Ii.dot(vo);if(g>=0&&d<=g)return t.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ii,o);const m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Fc.subVectors(r,s),o=(f-h)/(f-h+(d-g)),t.copy(s).addScaledVector(Fc,o);const p=1/(m+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Di,a).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function xo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Je.workingColorSpace){if(e=qa(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=xo(a,r,e+1/3),this.g=xo(a,r,e),this.b=xo(a,r,e-1/3)}return Je.toWorkingColorSpace(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){const n=jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=oo(e.r),this.g=oo(e.g),this.b=oo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return Je.fromWorkingColorSpace(Ct.copy(this),e),Math.round(At(Ct.r*255,0,255))*65536+Math.round(At(Ct.g*255,0,255))*256+Math.round(At(Ct.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Ct.copy(this),t);const n=Ct.r,s=Ct.g,r=Ct.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=ut){Je.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,n=Ct.g,s=Ct.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(tr);const n=ws(Gn.h,tr.h,t),s=ws(Gn.s,tr.s,t),r=ws(Gn.l,tr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new qe;qe.NAMES=jh;let xd=0;class Si extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=pi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pr,this.blendDst=Lr,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pr&&(n.blendSrc=this.blendSrc),this.blendDst!==Lr&&(n.blendDst=this.blendDst),this.blendEquation!==Zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class os extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new v,nr=new we;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Aa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXY(t,nr.x,nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Aa&&(e.usage=this.usage),e}}class Qa extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ec extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class je extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sd=0;const Qt=new ct,So=new vt,Ni=new v,qt=new rs,ps=new rs,Tt=new v;class Mt extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?ec:Qa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return So.lookAt(e),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=[];for(let n=0,s=e.length;n<s;n++){const r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new je(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new v(-1/0,-1/0,-1/0),new v(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new v,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(qt.min,ps.min),qt.expandByPoint(Tt),Tt.addVectors(qt.max,ps.max),qt.expandByPoint(Tt)):(qt.expandByPoint(ps.min),qt.expandByPoint(ps.max))}qt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Tt.fromBufferAttribute(o,l),c&&(Ni.fromBufferAttribute(e,l),Tt.add(Ni)),s=Math.max(s,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*o),4));const c=this.getAttribute("tangent").array,l=[],h=[];for(let T=0;T<o;T++)l[T]=new v,h[T]=new v;const f=new v,u=new v,d=new v,g=new we,_=new we,m=new we,p=new v,M=new v;function x(T,N,F){f.fromArray(s,T*3),u.fromArray(s,N*3),d.fromArray(s,F*3),g.fromArray(a,T*2),_.fromArray(a,N*2),m.fromArray(a,F*2),u.sub(f),d.sub(f),_.sub(g),m.sub(g);const O=1/(_.x*m.y-m.x*_.y);isFinite(O)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(O),M.copy(d).multiplyScalar(_.x).addScaledVector(u,-m.x).multiplyScalar(O),l[T].add(p),l[N].add(p),l[F].add(p),h[T].add(M),h[N].add(M),h[F].add(M))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let T=0,N=E.length;T<N;++T){const F=E[T],O=F.start,P=F.count;for(let I=O,B=O+P;I<B;I+=3)x(n[I+0],n[I+1],n[I+2])}const C=new v,R=new v,A=new v,L=new v;function S(T){A.fromArray(r,T*3),L.copy(A);const N=l[T];C.copy(N),C.sub(A.multiplyScalar(A.dot(N))).normalize(),R.crossVectors(L,N);const O=R.dot(h[T])<0?-1:1;c[T*4]=C.x,c[T*4+1]=C.y,c[T*4+2]=C.z,c[T*4+3]=O}for(let T=0,N=E.length;T<N;++T){const F=E[T],O=F.start,P=F.count;for(let I=O,B=O+P;I<B;I+=3)S(n[I+0]),S(n[I+1]),S(n[I+2])}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new v,r=new v,a=new v,o=new v,c=new v,l=new v,h=new v,f=new v;if(e)for(let u=0,d=e.count;u<d;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new un(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){const u=l[h],d=e(u,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const d=l[f];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new ct,ci=new $a,ir=new zs,zc=new v,Ui=new v,Oi=new v,Fi=new v,Mo=new v,sr=new v,rr=new we,or=new we,ar=new we,kc=new v,Hc=new v,Vc=new v,cr=new v,lr=new v;let Lt=class extends vt{constructor(e=new Mt,t=new os){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){sr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],f=r[c];h!==0&&(Mo.fromBufferAttribute(f,e),a?sr.addScaledVector(Mo,h):sr.addScaledVector(Mo.sub(t),h))}t.add(sr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(r),ci.copy(e.ray).recast(e.near),!(ir.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ir,zc)===null||ci.origin.distanceToSquared(zc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),ci.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,C=x;E<C;E+=3){const R=o.getX(E),A=o.getX(E+1),L=o.getX(E+2);s=hr(this,p,e,n,l,h,f,R,A,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const M=o.getX(m),x=o.getX(m+1),E=o.getX(m+2);s=hr(this,a,e,n,l,h,f,M,x,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let E=M,C=x;E<C;E+=3){const R=E,A=E+1,L=E+2;s=hr(this,p,e,n,l,h,f,R,A,L),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,E=m+2;s=hr(this,a,e,n,l,h,f,M,x,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Md(i,e,t,n,s,r,a,o){let c;if(e.side===kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Bn,o),c===null)return null;lr.copy(o),lr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lr);return l<t.near||l>t.far?null:{distance:l,point:lr.clone(),object:i}}function hr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ui),i.getVertexPosition(c,Oi),i.getVertexPosition(l,Fi);const h=Md(i,e,t,n,Ui,Oi,Fi,cr);if(h){s&&(rr.fromBufferAttribute(s,o),or.fromBufferAttribute(s,c),ar.fromBufferAttribute(s,l),h.uv=en.getInterpolation(cr,Ui,Oi,Fi,rr,or,ar,new we)),r&&(rr.fromBufferAttribute(r,o),or.fromBufferAttribute(r,c),ar.fromBufferAttribute(r,l),h.uv1=en.getInterpolation(cr,Ui,Oi,Fi,rr,or,ar,new we),h.uv2=h.uv1),a&&(kc.fromBufferAttribute(a,o),Hc.fromBufferAttribute(a,c),Vc.fromBufferAttribute(a,l),h.normal=en.getInterpolation(cr,Ui,Oi,Fi,kc,Hc,Vc,new v),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new v,materialIndex:0};en.getNormal(Ui,Oi,Fi,f.normal),h.face=f}return h}class Mi extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],f=[];let u=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(f,2));function g(_,m,p,M,x,E,C,R,A,L,S){const T=E/A,N=C/L,F=E/2,O=C/2,P=R/2,I=A+1,B=L+1;let X=0,Y=0;const K=new v;for(let Q=0;Q<B;Q++){const se=Q*N-O;for(let oe=0;oe<I;oe++){const G=oe*T-F;K[_]=G*M,K[m]=se*x,K[p]=P,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=R>0?1:-1,h.push(K.x,K.y,K.z),f.push(oe/A),f.push(1-Q/L),X+=1}}for(let Q=0;Q<L;Q++)for(let se=0;se<A;se++){const oe=u+se+I*Q,G=u+se+I*(Q+1),J=u+(se+1)+I*(Q+1),Z=u+(se+1)+I*Q;c.push(oe,G,Z),c.push(G,J,Z),Y+=6}o.addGroup(d,Y,S),d+=Y,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ts(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=ts(i[t]);for(const s in n)e[s]=n[s]}return e}function yd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){return i.getRenderTarget()===null?i.outputColorSpace:Je.workingColorSpace}const Jh={clone:ts,merge:Ot};var Ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ed,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class tc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class jt extends tc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,zi=1;class Qh extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(Bi,zi,e,t);s.layers=this.layers,this.add(s);const r=new jt(Bi,zi,e,t);r.layers=this.layers,this.add(r);const a=new jt(Bi,zi,e,t);a.layers=this.layers,this.add(a);const o=new jt(Bi,zi,e,t);o.layers=this.layers,this.add(o);const c=new jt(Bi,zi,e,t);c.layers=this.layers,this.add(c);const l=new jt(Bi,zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class nc extends Ht{constructor(e,t,n,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:gi,super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eu extends ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];t.encoding!==void 0&&(As("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Jn?ut:$t),this.texture=new nc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mi(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Un});r.uniforms.tEquirect.value=t;const a=new Lt(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Zt),new Qh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const yo=new v,wd=new v,Ad=new ke;class qn{constructor(e=new v(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=yo.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(yo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ad.getNormalMatrix(e),s=this.coplanarPoint(yo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new zs,ur=new v;class qr{constructor(e=new qn,t=new qn,n=new qn,s=new qn,r=new qn,a=new qn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],x=s[14],E=s[15];if(n[0].setComponents(c-r,u-l,m-d,E-p).normalize(),n[1].setComponents(c+r,u+l,m+d,E+p).normalize(),n[2].setComponents(c+a,u+h,m+g,E+M).normalize(),n[3].setComponents(c-a,u-h,m-g,E-M).normalize(),n[4].setComponents(c-o,u-f,m-_,E-x).normalize(),t===xn)n[5].setComponents(c+o,u+f,m+_,E+x).normalize();else if(t===Ns)n[5].setComponents(o,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){return li.center.set(0,0,0),li.radius=.7071067811865476,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ur.x=s.normal.x>0?e.max.x:e.min.x,ur.y=s.normal.y>0?e.max.y:e.min.y,ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ur)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bd(i,e){const t=e.isWebGL2,n=new WeakMap;function s(l,h){const f=l.array,u=l.usage,d=f.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,f,u),l.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:d}}function r(l,h,f){const u=h.array,d=h._updateRange,g=h.updateRanges;if(i.bindBuffer(f,l),d.count===-1&&g.length===0&&i.bufferSubData(f,0,u),g.length!==0){for(let _=0,m=g.length;_<m;_++){const p=g[_];t?i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):i.bufferSubData(f,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u,d.offset,d.count):i.bufferSubData(f,d.offset*u.BYTES_PER_ELEMENT,u.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){const u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const f=n.get(l);if(f===void 0)n.set(l,s(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,l,h),f.version=l.version}}return{get:a,remove:o,update:c}}class ks extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const M=p*u-a;for(let x=0;x<l;x++){const E=x*f-r;g.push(E,-M,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const x=M+l*p,E=M+l*(p+1),C=M+1+l*(p+1),R=M+1+l*p;d.push(x,E,R),d.push(E,C,R)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.width,e.height,e.widthSegments,e.heightSegments)}}var Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Od=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Vd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_f=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Uf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Gf=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ip=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_p=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ep=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Up=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Op=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Zp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Qp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,om=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,am=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Be={alphahash_fragment:Rd,alphahash_pars_fragment:Cd,alphamap_fragment:Pd,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Id,aomap_fragment:Nd,aomap_pars_fragment:Ud,batching_pars_vertex:Od,batching_vertex:Fd,begin_vertex:Bd,beginnormal_vertex:zd,bsdfs:kd,iridescence_fragment:Hd,bumpmap_pars_fragment:Vd,clipping_planes_fragment:Wd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:Yd,color_fragment:qd,color_pars_fragment:Kd,color_pars_vertex:Zd,color_vertex:jd,common:$d,cube_uv_reflection_fragment:Jd,defaultnormal_vertex:Qd,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:of,envmap_fragment:af,envmap_common_pars_fragment:cf,envmap_pars_fragment:lf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:yf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_fragment:_f,lightmap_pars_fragment:vf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:Sf,lights_pars_begin:Mf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Tf,lights_phong_fragment:wf,lights_phong_pars_fragment:Af,lights_physical_fragment:bf,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:Pf,lights_fragment_end:Lf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Uf,map_fragment:Of,map_pars_fragment:Ff,map_particle_fragment:Bf,map_particle_pars_fragment:zf,metalnessmap_fragment:kf,metalnessmap_pars_fragment:Hf,morphcolor_vertex:Vf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:qf,normal_pars_fragment:Kf,normal_pars_vertex:Zf,normal_vertex:jf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:ep,iridescence_pars_fragment:tp,opaque_fragment:np,packing:ip,premultiplied_alpha_fragment:sp,project_vertex:rp,dithering_fragment:op,dithering_pars_fragment:ap,roughnessmap_fragment:cp,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:hp,shadowmap_pars_vertex:up,shadowmap_vertex:dp,shadowmask_pars_fragment:fp,skinbase_vertex:pp,skinning_pars_vertex:mp,skinning_vertex:gp,skinnormal_vertex:_p,specularmap_fragment:vp,specularmap_pars_fragment:xp,tonemapping_fragment:Sp,tonemapping_pars_fragment:Mp,transmission_fragment:yp,transmission_pars_fragment:Ep,uv_pars_fragment:Tp,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:bp,background_vert:Rp,background_frag:Cp,backgroundCube_vert:Pp,backgroundCube_frag:Lp,cube_vert:Dp,cube_frag:Ip,depth_vert:Np,depth_frag:Up,distanceRGBA_vert:Op,distanceRGBA_frag:Fp,equirect_vert:Bp,equirect_frag:zp,linedashed_vert:kp,linedashed_frag:Hp,meshbasic_vert:Vp,meshbasic_frag:Wp,meshlambert_vert:Gp,meshlambert_frag:Xp,meshmatcap_vert:Yp,meshmatcap_frag:qp,meshnormal_vert:Kp,meshnormal_frag:Zp,meshphong_vert:jp,meshphong_frag:$p,meshphysical_vert:Jp,meshphysical_frag:Qp,meshtoon_vert:em,meshtoon_frag:tm,points_vert:nm,points_frag:im,shadow_vert:sm,shadow_frag:rm,sprite_vert:om,sprite_frag:am},he={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},ln={basic:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Ot([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Ot([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Ot([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new qe(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Ot([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Ot([he.points,he.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Ot([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Ot([he.common,he.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Ot([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Ot([he.sprite,he.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:Ot([he.common,he.displacementmap,{referencePosition:{value:new v},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:Ot([he.lights,he.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};ln.physical={uniforms:Ot([ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};const dr={r:0,b:0,g:0};function cm(i,e,t,n,s,r,a){const o=new qe(0);let c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(m,p){let M=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Fs)?(h===void 0&&(h=new Lt(new Mi(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ts(ln.backgroundCube.uniforms),vertexShader:ln.backgroundCube.vertexShader,fragmentShader:ln.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Je.getTransfer(x.colorSpace)!==it,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Lt(new ks(2,2),new ni({name:"BackgroundMaterial",uniforms:ts(ln.background.uniforms),vertexShader:ln.background.vertexShader,fragmentShader:ln.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Je.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(dr,$h(i)),n.buffers.color.setClear(dr.r,dr.g,dr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function lm(i,e,t,n){const s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null);let l=c,h=!1;function f(P,I,B,X,Y){let K=!1;if(a){const Q=_(X,B,I);l!==Q&&(l=Q,d(l.object)),K=p(P,X,B,Y),K&&M(P,X,B,Y)}else{const Q=I.wireframe===!0;(l.geometry!==X.id||l.program!==B.id||l.wireframe!==Q)&&(l.geometry=X.id,l.program=B.id,l.wireframe=Q,K=!0)}Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,L(P,I,B,X),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function u(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function d(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function _(P,I,B){const X=B.wireframe===!0;let Y=o[P.id];Y===void 0&&(Y={},o[P.id]=Y);let K=Y[I.id];K===void 0&&(K={},Y[I.id]=K);let Q=K[X];return Q===void 0&&(Q=m(u()),K[X]=Q),Q}function m(P){const I=[],B=[],X=[];for(let Y=0;Y<s;Y++)I[Y]=0,B[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:X,object:P,attributes:{},index:null}}function p(P,I,B,X){const Y=l.attributes,K=I.attributes;let Q=0;const se=B.getAttributes();for(const oe in se)if(se[oe].location>=0){const J=Y[oe];let Z=K[oe];if(Z===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(Z=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(Z=P.instanceColor)),J===void 0||J.attribute!==Z||Z&&J.data!==Z.data)return!0;Q++}return l.attributesNum!==Q||l.index!==X}function M(P,I,B,X){const Y={},K=I.attributes;let Q=0;const se=B.getAttributes();for(const oe in se)if(se[oe].location>=0){let J=K[oe];J===void 0&&(oe==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),oe==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));const Z={};Z.attribute=J,J&&J.data&&(Z.data=J.data),Y[oe]=Z,Q++}l.attributes=Y,l.attributesNum=Q,l.index=X}function x(){const P=l.newAttributes;for(let I=0,B=P.length;I<B;I++)P[I]=0}function E(P){C(P,0)}function C(P,I){const B=l.newAttributes,X=l.enabledAttributes,Y=l.attributeDivisors;B[P]=1,X[P]===0&&(i.enableVertexAttribArray(P),X[P]=1),Y[P]!==I&&((n.isWebGL2?i:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,I),Y[P]=I)}function R(){const P=l.newAttributes,I=l.enabledAttributes;for(let B=0,X=I.length;B<X;B++)I[B]!==P[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function A(P,I,B,X,Y,K,Q){Q===!0?i.vertexAttribIPointer(P,I,B,Y,K):i.vertexAttribPointer(P,I,B,X,Y,K)}function L(P,I,B,X){if(n.isWebGL2===!1&&(P.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const Y=X.attributes,K=B.getAttributes(),Q=I.defaultAttributeValues;for(const se in K){const oe=K[se];if(oe.location>=0){let G=Y[se];if(G===void 0&&(se==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),se==="instanceColor"&&P.instanceColor&&(G=P.instanceColor)),G!==void 0){const J=G.normalized,Z=G.itemSize,re=t.get(G);if(re===void 0)continue;const ne=re.buffer,ge=re.type,_e=re.bytesPerElement,Me=n.isWebGL2===!0&&(ge===i.INT||ge===i.UNSIGNED_INT||G.gpuType===Fa);if(G.isInterleavedBufferAttribute){const Re=G.data,k=Re.stride,dt=G.offset;if(Re.isInstancedInterleavedBuffer){for(let Te=0;Te<oe.locationSize;Te++)C(oe.location+Te,Re.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let Te=0;Te<oe.locationSize;Te++)E(oe.location+Te);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Te=0;Te<oe.locationSize;Te++)A(oe.location+Te,Z/oe.locationSize,ge,J,k*_e,(dt+Z/oe.locationSize*Te)*_e,Me)}else{if(G.isInstancedBufferAttribute){for(let Re=0;Re<oe.locationSize;Re++)C(oe.location+Re,G.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Re=0;Re<oe.locationSize;Re++)E(oe.location+Re);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Re=0;Re<oe.locationSize;Re++)A(oe.location+Re,Z/oe.locationSize,ge,J,Z*_e,Z/oe.locationSize*Re*_e,Me)}}else if(Q!==void 0){const J=Q[se];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(oe.location,J);break;case 3:i.vertexAttrib3fv(oe.location,J);break;case 4:i.vertexAttrib4fv(oe.location,J);break;default:i.vertexAttrib1fv(oe.location,J)}}}}R()}function S(){F();for(const P in o){const I=o[P];for(const B in I){const X=I[B];for(const Y in X)g(X[Y].object),delete X[Y];delete I[B]}delete o[P]}}function T(P){if(o[P.id]===void 0)return;const I=o[P.id];for(const B in I){const X=I[B];for(const Y in X)g(X[Y].object),delete X[Y];delete I[B]}delete o[P.id]}function N(P){for(const I in o){const B=o[I];if(B[P.id]===void 0)continue;const X=B[P.id];for(const Y in X)g(X[Y].object),delete X[Y];delete B[P.id]}}function F(){O(),h=!0,l!==c&&(l=c,d(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:F,resetDefaultState:O,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:E,disableUnusedAttributes:R}}function hm(i,e,t,n){const s=n.isWebGL2;let r;function a(h){r=h}function o(h,f){i.drawArrays(r,h,f),t.update(f,r,1)}function c(h,f,u){if(u===0)return;let d,g;if(s)d=i,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,f,u),t.update(f,r,u)}function l(h,f,u){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<u;g++)this.render(h[g],f[g]);else{d.multiDrawArraysWEBGL(r,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=f[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function um(i,e,t){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext";let o=t.precision!==void 0?t.precision:"highp";const c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,E=a||e.has("OES_texture_float"),C=x&&E,R=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:x,floatFragmentTextures:E,floatVertexTextures:C,maxSamples:R}}function dm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new qn,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const M=r?0:n,x=M*4;let E=p.clippingState||null;c.value=E,E=h(g,u,x,d);for(let C=0;C!==x;++C)E[C]=t[C];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=d+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,E=d;x!==_;++x,E+=4)a.copy(f[x]).applyMatrix4(M,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function fm(i){let e=new WeakMap;function t(a,o){return o===Dr?a.mapping=gi:o===Ir&&(a.mapping=_i),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Dr||o===Ir)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new eu(c.height/2);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class ic extends tc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ki=4,Wc=[.125,.215,.35,.446,.526,.582],fi=20,Eo=new ic,Gc=new qe;let To=null,wo=0,Ao=0;const di=(1+Math.sqrt(5))/2,ki=1/di,Xc=[new v(1,1,1),new v(-1,1,1),new v(1,1,-1),new v(-1,1,-1),new v(0,di,ki),new v(0,di,-ki),new v(ki,0,di),new v(-ki,0,di),new v(di,ki,0),new v(-di,ki,0)];class Ca{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(To,wo,Ao),e.scissorTest=!1,fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gi||e.mapping===_i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel();const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:es,format:nn,colorSpace:Mn,depthBuffer:!1},s=Yc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,s){const o=new jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Gc),h.toneMapping=On,h.autoClear=!1;const d=new os({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new Lt(new Mi,d);let _=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Gc),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;fr(s,M*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===gi||e.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;fr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xc[(s-1)%Xc.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Lt(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*fi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):fi;m>fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fi}`);const p=[];let M=0;for(let A=0;A<fi;++A){const L=A/_,S=Math.exp(-L*L/2);p.push(S),A===0?M+=S:A<m&&(M+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const E=this._sizeLods[s],C=3*E*(s>x-Ki?s-x+Ki:0),R=4*(this._cubeSize-E);fr(t,C,R,3*E,2*E),c.setRenderTarget(t),c.render(f,Eo)}}function pm(i){const e=[],t=[],n=[];let s=i;const r=i-Ki+1+Wc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ki?c=Wc[a-i+Ki-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*d),x=new Float32Array(m*g*d),E=new Float32Array(p*g*d);for(let R=0;R<d;R++){const A=R%3*2/3-1,L=R>2?0:-1,S=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];M.set(S,_*g*R),x.set(u,m*g*R);const T=[R,R,R,R,R,R];E.set(T,p*g*R)}const C=new Mt;C.setAttribute("position",new un(M,_)),C.setAttribute("uv",new un(x,m)),C.setAttribute("faceIndex",new un(E,p)),e.push(C),s>Ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yc(i,e,t){const n=new ti(i,e,t);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){const n=new Float32Array(fi),s=new v(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function qc(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Kc(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Dr||c===Ir,h=c===gi||c===_i;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new Ca(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{const f=o.image;if(l&&f&&f.height>0||h&&f&&s(f)){t===null&&(t=new Ca(i));const u=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _m(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){const s=t(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){const s={},r=new WeakMap;function a(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];const d=r.get(u);d&&(e.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(f){const u=f.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const d=f.morphAttributes;for(const g in d){const _=d[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(f){const u=[],d=f.index,g=f.attributes.position;let _=0;if(d!==null){const M=d.array;_=d.version;for(let x=0,E=M.length;x<E;x+=3){const C=M[x+0],R=M[x+1],A=M[x+2];u.push(C,R,R,A,A,C)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,E=M.length/3-1;x<E;x+=3){const C=x+0,R=x+1,A=x+2;u.push(C,R,R,A,A,C)}}else return;const m=new(Xh(u)?ec:Qa)(u,1);m.version=_;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function h(f){const u=r.get(f);if(u){const d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function xm(i,e,t,n){const s=n.isWebGL2;let r;function a(d){r=d}let o,c;function l(d){o=d.type,c=d.bytesPerElement}function h(d,g){i.drawElements(r,g,o,d*c),t.update(g,r,1)}function f(d,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,d*c,_),t.update(g,r,_)}function u(d,g,_){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(d[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,d,0,_);let p=0;for(let M=0;M<_;M++)p+=g[M];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=f,this.renderMultiDraw=u}function Sm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e){return i[0]-e[0]}function ym(i,e){return Math.abs(e[1])-Math.abs(i[1])}function Em(i,e,t){const n={},s=new Float32Array(8),r=new WeakMap,a=new _t,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,f){const u=l.morphTargetInfluences;if(e.isWebGL2===!0){const g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let m=r.get(h);if(m===void 0||m.count!==_){let I=function(){O.dispose(),r.delete(h),h.removeEventListener("dispose",I)};var d=I;m!==void 0&&m.texture.dispose();const x=h.morphAttributes.position!==void 0,E=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],L=h.morphAttributes.color||[];let S=0;x===!0&&(S=1),E===!0&&(S=2),C===!0&&(S=3);let T=h.attributes.position.count*S,N=1;T>e.maxTextureSize&&(N=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const F=new Float32Array(T*N*4*_),O=new ja(F,T,N,_);O.type=Nn,O.needsUpdate=!0;const P=S*4;for(let B=0;B<_;B++){const X=R[B],Y=A[B],K=L[B],Q=T*N*4*B;for(let se=0;se<X.count;se++){const oe=se*P;x===!0&&(a.fromBufferAttribute(X,se),F[Q+oe+0]=a.x,F[Q+oe+1]=a.y,F[Q+oe+2]=a.z,F[Q+oe+3]=0),E===!0&&(a.fromBufferAttribute(Y,se),F[Q+oe+4]=a.x,F[Q+oe+5]=a.y,F[Q+oe+6]=a.z,F[Q+oe+7]=0),C===!0&&(a.fromBufferAttribute(K,se),F[Q+oe+8]=a.x,F[Q+oe+9]=a.y,F[Q+oe+10]=a.z,F[Q+oe+11]=K.itemSize===4?a.w:1)}}m={count:_,texture:O,size:new we(T,N)},r.set(h,m),h.addEventListener("dispose",I)}let p=0;for(let x=0;x<u.length;x++)p+=u[x];const M=h.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",M),f.getUniforms().setValue(i,"morphTargetInfluences",u),f.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}else{const g=u===void 0?0:u.length;let _=n[h.id];if(_===void 0||_.length!==g){_=[];for(let E=0;E<g;E++)_[E]=[E,0];n[h.id]=_}for(let E=0;E<g;E++){const C=_[E];C[0]=E,C[1]=u[E]}_.sort(ym);for(let E=0;E<8;E++)E<g&&_[E][1]?(o[E][0]=_[E][0],o[E][1]=_[E][1]):(o[E][0]=Number.MAX_SAFE_INTEGER,o[E][1]=0);o.sort(Mm);const m=h.morphAttributes.position,p=h.morphAttributes.normal;let M=0;for(let E=0;E<8;E++){const C=o[E],R=C[0],A=C[1];R!==Number.MAX_SAFE_INTEGER&&A?(m&&h.getAttribute("morphTarget"+E)!==m[R]&&h.setAttribute("morphTarget"+E,m[R]),p&&h.getAttribute("morphNormal"+E)!==p[R]&&h.setAttribute("morphNormal"+E,p[R]),s[E]=A,M+=A):(m&&h.hasAttribute("morphTarget"+E)===!0&&h.deleteAttribute("morphTarget"+E),p&&h.hasAttribute("morphNormal"+E)===!0&&h.deleteAttribute("morphNormal"+E),s[E]=0)}const x=h.morphTargetsRelative?1:1-M;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Tm(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}class rc extends Ht{constructor(e,t,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:$n,h!==$n&&h!==vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$n&&(n=In),n===void 0&&h===vi&&(n=jn),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pt,this.minFilter=c!==void 0?c:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const nu=new Ht,iu=new rc(1,1);iu.compareFunction=Ya;const su=new ja,ru=new Kh,ou=new nc,Zc=[],jc=[],$c=new Float32Array(16),Jc=new Float32Array(9),Qc=new Float32Array(4);function as(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Zc[s];if(r===void 0&&(r=new Float32Array(s),Zc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function St(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Kr(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),St(t,e)}}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),St(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),St(t,e)}}function Cm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),St(t,n)}}function Pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),St(t,n)}}function Lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),St(t,e)}else{if(xt(t,n))return;$c.set(n),i.uniformMatrix4fv(this.addr,!1,$c),St(t,n)}}function Dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),St(t,e)}}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),St(t,e)}}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),St(t,e)}}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),St(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),St(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),St(t,e)}}function km(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);const r=this.type===i.SAMPLER_2D_SHADOW?iu:nu;t.setTexture2D(e||r,s)}function Hm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function Vm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||ou,s)}function Wm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function Gm(i){switch(i){case 5126:return wm;case 35664:return Am;case 35665:return bm;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Im;case 35668:case 35672:return Nm;case 35669:case 35673:return Um;case 5125:return Om;case 36294:return Fm;case 36295:return Bm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Wm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function Ym(i,e){const t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){const t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Km(i,e){const t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function Zm(i,e){const t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jm(i,e){const t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $m(i,e){const t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jm(i,e){i.uniform1iv(this.addr,e)}function Qm(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function og(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||nu,r[a])}function ag(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ru,r[a])}function cg(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ou,r[a])}function lg(i,e,t){const n=this.cache,s=e.length,r=Kr(t,s);xt(n,r)||(i.uniform1iv(this.addr,r),St(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||su,r[a])}function hg(i){switch(i){case 5126:return Xm;case 35664:return Ym;case 35665:return qm;case 35666:return Km;case 35674:return Zm;case 35675:return jm;case 35676:return $m;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}class ug{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gm(t.type)}}class dg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}}class fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const bo=/(\w+)(\])?(\[|\.)?/g;function el(i,e){i.seq.push(e),i.map[e.id]=e}function pg(i,e,t){const n=i.name,s=n.length;for(bo.lastIndex=0;;){const r=bo.exec(n),a=bo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){el(t,l===void 0?new ug(o,i,e):new dg(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new fg(o),el(t,f)),t=f}}}class br{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);pg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function tl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const mg=37297;let gg=0;function _g(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function vg(i){const e=Je.getPrimaries(Je.workingColorSpace),t=Je.getPrimaries(i);let n;switch(e===t?n="":e===Is&&t===Ds?n="LinearDisplayP3ToLinearSRGB":e===Ds&&t===Is&&(n="LinearSRGBToLinearDisplayP3"),i){case Mn:case Bs:return[n,"LinearTransferOETF"];case ut:case Yr:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function nl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+_g(i.getShaderSource(e),a)}else return s}function xg(i,e){const t=vg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Sg(i,e){let t;switch(e){case Mh:t="Linear";break;case yh:t="Reinhard";break;case Eh:t="OptimizedCineon";break;case Ua:t="ACESFilmic";break;case wh:t="AgX";break;case Th:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Mg(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Zi).join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Zi).join(`
`)}function Eg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zi(i){return i!==""}function il(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pa(i){return i.replace(wg,bg)}const Ag=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function bg(i,e){let t=Be[e];if(t===void 0){const n=Ag.get(e);if(n!==void 0)t=Be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Pa(t)}const Rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rl(i){return i.replace(Rg,Cg)}function Cg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ol(i){let e="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Pg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Da?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ia?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gi:case _i:e="ENVMAP_TYPE_CUBE";break;case Fs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_i&&(e="ENVMAP_MODE_REFRACTION"),e}function Ig(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Na:e="ENVMAP_BLENDING_MULTIPLY";break;case xh:e="ENVMAP_BLENDING_MIX";break;case Sh:e="ENVMAP_BLENDING_ADD";break}return e}function Ng(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ug(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Pg(t),l=Lg(t),h=Dg(t),f=Ig(t),u=Ng(t),d=t.isWebGL2?"":Mg(t),g=yg(t),_=Eg(r),m=s.createProgram();let p,M,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Zi).join(`
`),M.length>0&&(M+=`
`)):(p=[ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),M=[d,ol(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Be.tonemapping_pars_fragment:"",t.toneMapping!==On?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,xg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Pa(a),a=il(a,t),a=sl(a,t),o=Pa(o),o=il(o,t),o=sl(o,t),a=rl(a),o=rl(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===ba?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ba?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const E=x+p+a,C=x+M+o,R=tl(s,s.VERTEX_SHADER,E),A=tl(s,s.FRAGMENT_SHADER,C);s.attachShader(m,R),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function L(F){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(m).trim(),P=s.getShaderInfoLog(R).trim(),I=s.getShaderInfoLog(A).trim();let B=!0,X=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,R,A);else{const Y=nl(s,R,"vertex"),K=nl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+Y+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||I==="")&&(X=!1);X&&(F.diagnostics={runnable:B,programLog:O,vertexShader:{log:P,prefix:p},fragmentShader:{log:I,prefix:M}})}s.deleteShader(R),s.deleteShader(A),S=new br(s,m),T=Tg(s,m)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,mg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=A,this}let Og=0;class Fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Bg(e),t.set(e,n)),n}}class Bg{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}}function zg(i,e,t,n,s,r,a){const o=new Ja,c=new Fg,l=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function m(S,T,N,F,O){const P=F.fog,I=O.geometry,B=S.isMeshStandardMaterial?F.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||B),Y=X&&X.mapping===Fs?X.image.height:null,K=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,se=Q!==void 0?Q.length:0;let oe=0;I.morphAttributes.position!==void 0&&(oe=1),I.morphAttributes.normal!==void 0&&(oe=2),I.morphAttributes.color!==void 0&&(oe=3);let G,J,Z,re;if(K){const It=ln[K];G=It.vertexShader,J=It.fragmentShader}else G=S.vertexShader,J=S.fragmentShader,c.update(S),Z=c.getVertexShaderID(S),re=c.getFragmentShaderID(S);const ne=i.getRenderTarget(),ge=O.isInstancedMesh===!0,_e=O.isBatchedMesh===!0,Me=!!S.map,Re=!!S.matcap,k=!!X,dt=!!S.aoMap,Te=!!S.lightMap,Le=!!S.bumpMap,ye=!!S.normalMap,ve=!!S.displacementMap,$=!!S.emissiveMap,w=!!S.metalnessMap,y=!!S.roughnessMap,z=S.anisotropy>0,te=S.clearcoat>0,ee=S.iridescence>0,j=S.sheen>0,ce=S.transmission>0,le=z&&!!S.anisotropyMap,me=te&&!!S.clearcoatMap,Ae=te&&!!S.clearcoatNormalMap,Oe=te&&!!S.clearcoatRoughnessMap,ie=ee&&!!S.iridescenceMap,Qe=ee&&!!S.iridescenceThicknessMap,Ge=j&&!!S.sheenColorMap,Ne=j&&!!S.sheenRoughnessMap,be=!!S.specularMap,Se=!!S.specularColorMap,ze=!!S.specularIntensityMap,$e=ce&&!!S.transmissionMap,ot=ce&&!!S.thicknessMap,Ve=!!S.gradientMap,ue=!!S.alphaMap,D=S.alphaTest>0,fe=!!S.alphaHash,pe=!!S.extensions,De=!!I.attributes.uv1,Ce=!!I.attributes.uv2,et=!!I.attributes.uv3;let tt=On;return S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(tt=i.toneMapping),{isWebGL2:h,shaderID:K,shaderType:S.type,shaderName:S.name,vertexShader:G,fragmentShader:J,defines:S.defines,customVertexShaderID:Z,customFragmentShaderID:re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:_e,instancing:ge,instancingColor:ge&&O.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Mn,map:Me,matcap:Re,envMap:k,envMapMode:k&&X.mapping,envMapCubeUVHeight:Y,aoMap:dt,lightMap:Te,bumpMap:Le,normalMap:ye,displacementMap:u&&ve,emissiveMap:$,normalMapObjectSpace:ye&&S.normalMapType===Fh,normalMapTangentSpace:ye&&S.normalMapType===Xa,metalnessMap:w,roughnessMap:y,anisotropy:z,anisotropyMap:le,clearcoat:te,clearcoatMap:me,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Oe,iridescence:ee,iridescenceMap:ie,iridescenceThicknessMap:Qe,sheen:j,sheenColorMap:Ge,sheenRoughnessMap:Ne,specularMap:be,specularColorMap:Se,specularIntensityMap:ze,transmission:ce,transmissionMap:$e,thicknessMap:ot,gradientMap:Ve,opaque:S.transparent===!1&&S.blending===pi,alphaMap:ue,alphaTest:D,alphaHash:fe,combine:S.combine,mapUv:Me&&_(S.map.channel),aoMapUv:dt&&_(S.aoMap.channel),lightMapUv:Te&&_(S.lightMap.channel),bumpMapUv:Le&&_(S.bumpMap.channel),normalMapUv:ye&&_(S.normalMap.channel),displacementMapUv:ve&&_(S.displacementMap.channel),emissiveMapUv:$&&_(S.emissiveMap.channel),metalnessMapUv:w&&_(S.metalnessMap.channel),roughnessMapUv:y&&_(S.roughnessMap.channel),anisotropyMapUv:le&&_(S.anisotropyMap.channel),clearcoatMapUv:me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&_(S.sheenRoughnessMap.channel),specularMapUv:be&&_(S.specularMap.channel),specularColorMapUv:Se&&_(S.specularColorMap.channel),specularIntensityMapUv:ze&&_(S.specularIntensityMap.channel),transmissionMapUv:$e&&_(S.transmissionMap.channel),thicknessMapUv:ot&&_(S.thicknessMap.channel),alphaMapUv:ue&&_(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ye||z),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,vertexUv1s:De,vertexUv2s:Ce,vertexUv3s:et,pointsUvs:O.isPoints===!0&&!!I.attributes.uv&&(Me||ue),fog:!!P,useFog:S.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:O.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:oe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&Je.getTransfer(S.map.colorSpace)===it,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===zt,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:pe&&S.extensions.derivatives===!0,extensionFragDepth:pe&&S.extensions.fragDepth===!0,extensionDrawBuffers:pe&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:pe&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pe&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){const T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(const N in S.defines)T.push(N),T.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(M(T,S),x(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function M(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function x(S,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function E(S){const T=g[S.type];let N;if(T){const F=ln[T];N=Jh.clone(F.uniforms)}else N=S.uniforms;return N}function C(S,T){let N;for(let F=0,O=l.length;F<O;F++){const P=l[F];if(P.cacheKey===T){N=P,++N.usedTimes;break}}return N===void 0&&(N=new Ug(i,T,S,r),l.push(N)),N}function R(S){if(--S.usedTimes===0){const T=l.indexOf(S);l[T]=l[l.length-1],l.pop(),S.destroy()}}function A(S){c.remove(S)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:C,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:L}}function kg(){let i=new WeakMap;function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function t(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:e,remove:t,update:n,dispose:s}}function Hg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function al(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,u,d,g,_,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),e++,p}function o(f,u,d,g,_,m){const p=a(f,u,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(f,u,d,g,_,m){const p=a(f,u,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(f,u){t.length>1&&t.sort(f||Hg),n.length>1&&n.sort(u||al),s.length>1&&s.sort(u||al)}function h(){for(let f=e,u=i.length;f<u;f++){const d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Vg(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new cl,i.set(n,[a])):s>=r.length?(a=new cl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new v,color:new qe};break;case"SpotLight":t={position:new v,direction:new v,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new v,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new v,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new v,halfWidth:new v,halfHeight:new v};break}return i[e.id]=t,t}}}function Gg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Xg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qg(i,e){const t=new Wg,n=Gg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new v);const r=new v,a=new ct,o=new ct;function c(h,f){let u=0,d=0,g=0;for(let F=0;F<9;F++)s.probe[F].set(0,0,0);let _=0,m=0,p=0,M=0,x=0,E=0,C=0,R=0,A=0,L=0,S=0;h.sort(Yg);const T=f===!0?Math.PI:1;for(let F=0,O=h.length;F<O;F++){const P=h[F],I=P.color,B=P.intensity,X=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=I.r*B*T,d+=I.g*B*T,g+=I.b*B*T;else if(P.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(P.sh.coefficients[K],B);S++}else if(P.isDirectionalLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*T),P.castShadow){const Q=P.shadow,se=n.get(P);se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,s.directionalShadow[_]=se,s.directionalShadowMap[_]=Y,s.directionalShadowMatrix[_]=P.shadow.matrix,E++}s.directional[_]=K,_++}else if(P.isSpotLight){const K=t.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(I).multiplyScalar(B*T),K.distance=X,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,s.spot[p]=K;const Q=P.shadow;if(P.map&&(s.spotLightMap[A]=P.map,A++,Q.updateMatrices(P),P.castShadow&&L++),s.spotLightMatrix[p]=Q.matrix,P.castShadow){const se=n.get(P);se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,s.spotShadow[p]=se,s.spotShadowMap[p]=Y,R++}p++}else if(P.isRectAreaLight){const K=t.get(P);K.color.copy(I).multiplyScalar(B),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),s.rectArea[M]=K,M++}else if(P.isPointLight){const K=t.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*T),K.distance=P.distance,K.decay=P.decay,P.castShadow){const Q=P.shadow,se=n.get(P);se.shadowBias=Q.bias,se.shadowNormalBias=Q.normalBias,se.shadowRadius=Q.radius,se.shadowMapSize=Q.mapSize,se.shadowCameraNear=Q.camera.near,se.shadowCameraFar=Q.camera.far,s.pointShadow[m]=se,s.pointShadowMap[m]=Y,s.pointShadowMatrix[m]=P.shadow.matrix,C++}s.point[m]=K,m++}else if(P.isHemisphereLight){const K=t.get(P);K.skyColor.copy(P.color).multiplyScalar(B*T),K.groundColor.copy(P.groundColor).multiplyScalar(B*T),s.hemi[x]=K,x++}}M>0&&(e.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=d,s.ambient[2]=g;const N=s.hash;(N.directionalLength!==_||N.pointLength!==m||N.spotLength!==p||N.rectAreaLength!==M||N.hemiLength!==x||N.numDirectionalShadows!==E||N.numPointShadows!==C||N.numSpotShadows!==R||N.numSpotMaps!==A||N.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=M,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=E,s.directionalShadowMap.length=E,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=E,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=R+A-L,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=S,N.directionalLength=_,N.pointLength=m,N.spotLength=p,N.rectAreaLength=M,N.hemiLength=x,N.numDirectionalShadows=E,N.numPointShadows=C,N.numSpotShadows=R,N.numSpotMaps=A,N.numLightProbes=S,s.version=Xg++)}function l(h,f){let u=0,d=0,g=0,_=0,m=0;const p=f.matrixWorldInverse;for(let M=0,x=h.length;M<x;M++){const E=h[M];if(E.isDirectionalLight){const C=s.directional[u];C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),u++}else if(E.isSpotLight){const C=s.spot[g];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const C=s.rectArea[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),o.identity(),a.copy(E.matrixWorld),a.premultiply(p),o.extractRotation(a),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const C=s.point[d];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){const C=s.hemi[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function ll(i,e){const t=new qg(i,e),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function c(f){t.setup(n,f)}function l(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Kg(i,e){let t=new WeakMap;function n(r,a=0){const o=t.get(r);let c;return o===void 0?(c=new ll(i,e),t.set(r,[c])):a>=o.length?(c=new ll(i,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:n,dispose:s}}class au extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cu extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $g(i,e,t){let n=new qr;const s=new we,r=new we,a=new _t,o=new au({depthPacking:Oh}),c=new cu,l={},h=t.maxTextureSize,f={[Bn]:kt,[kt]:Bn,[zt]:zt},u=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Zg,fragmentShader:jg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const g=new Mt;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let p=this.type;this.render=function(R,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Un),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=p!==mn&&this.type===mn,P=p===mn&&this.type!==mn;for(let I=0,B=R.length;I<B;I++){const X=R[I],Y=X.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const K=Y.getFrameExtents();if(s.multiply(K),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,Y.mapSize.y=r.y)),Y.map===null||O===!0||P===!0){const se=this.type!==mn?{minFilter:Pt,magFilter:Pt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new ti(s.x,s.y,se),Y.map.texture.name=X.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const Q=Y.getViewportCount();for(let se=0;se<Q;se++){const oe=Y.getViewport(se);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),F.viewport(a),Y.updateMatrices(X,se),n=Y.getFrustum(),E(A,L,Y.camera,X,this.type)}Y.isPointLightShadow!==!0&&this.type===mn&&M(Y,L),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,T,N)};function M(R,A){const L=e.update(_);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ti(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,L,u,_,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,L,d,_,null)}function x(R,A,L,S){let T=null;const N=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)T=N;else if(T=L.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=T.uuid,O=A.uuid;let P=l[F];P===void 0&&(P={},l[F]=P);let I=P[O];I===void 0&&(I=T.clone(),P[O]=I,A.addEventListener("dispose",C)),T=I}if(T.visible=A.visible,T.wireframe=A.wireframe,S===mn?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:f[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const F=i.properties.get(T);F.light=L}return T}function E(R,A,L,S,T){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===mn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const O=e.update(R),P=R.material;if(Array.isArray(P)){const I=O.groups;for(let B=0,X=I.length;B<X;B++){const Y=I[B],K=P[Y.materialIndex];if(K&&K.visible){const Q=x(R,K,S,T);R.onBeforeShadow(i,R,A,L,O,Q,Y),i.renderBufferDirect(L,null,O,Q,R,Y),R.onAfterShadow(i,R,A,L,O,Q,Y)}}}else if(P.visible){const I=x(R,P,S,T);R.onBeforeShadow(i,R,A,L,O,I,null),i.renderBufferDirect(L,null,O,I,R,null),R.onAfterShadow(i,R,A,L,O,I,null)}}const F=R.children;for(let O=0,P=F.length;O<P;O++)E(F[O],A,L,S,T)}function C(R){R.target.removeEventListener("dispose",C);for(const L in l){const S=l[L],T=R.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function Jg(i,e,t){const n=t.isWebGL2;function s(){let D=!1;const fe=new _t;let pe=null;const De=new _t(0,0,0,0);return{setMask:function(Ce){pe!==Ce&&!D&&(i.colorMask(Ce,Ce,Ce,Ce),pe=Ce)},setLocked:function(Ce){D=Ce},setClear:function(Ce,et,tt,yt,It){It===!0&&(Ce*=yt,et*=yt,tt*=yt),fe.set(Ce,et,tt,yt),De.equals(fe)===!1&&(i.clearColor(Ce,et,tt,yt),De.copy(fe))},reset:function(){D=!1,pe=null,De.set(-1,0,0,0)}}}function r(){let D=!1,fe=null,pe=null,De=null;return{setTest:function(Ce){Ce?_e(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Ce){fe!==Ce&&!D&&(i.depthMask(Ce),fe=Ce)},setFunc:function(Ce){if(pe!==Ce){switch(Ce){case dh:i.depthFunc(i.NEVER);break;case fh:i.depthFunc(i.ALWAYS);break;case ph:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case mh:i.depthFunc(i.EQUAL);break;case gh:i.depthFunc(i.GEQUAL);break;case _h:i.depthFunc(i.GREATER);break;case vh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Ce}},setLocked:function(Ce){D=Ce},setClear:function(Ce){De!==Ce&&(i.clearDepth(Ce),De=Ce)},reset:function(){D=!1,fe=null,pe=null,De=null}}}function a(){let D=!1,fe=null,pe=null,De=null,Ce=null,et=null,tt=null,yt=null,It=null;return{setTest:function(nt){D||(nt?_e(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(nt){fe!==nt&&!D&&(i.stencilMask(nt),fe=nt)},setFunc:function(nt,Nt,dn){(pe!==nt||De!==Nt||Ce!==dn)&&(i.stencilFunc(nt,Nt,dn),pe=nt,De=Nt,Ce=dn)},setOp:function(nt,Nt,dn){(et!==nt||tt!==Nt||yt!==dn)&&(i.stencilOp(nt,Nt,dn),et=nt,tt=Nt,yt=dn)},setLocked:function(nt){D=nt},setClear:function(nt){It!==nt&&(i.clearStencil(nt),It=nt)},reset:function(){D=!1,fe=null,pe=null,De=null,Ce=null,et=null,tt=null,yt=null,It=null}}}const o=new s,c=new r,l=new a,h=new WeakMap,f=new WeakMap;let u={},d={},g=new WeakMap,_=[],m=null,p=!1,M=null,x=null,E=null,C=null,R=null,A=null,L=null,S=new qe(0,0,0),T=0,N=!1,F=null,O=null,P=null,I=null,B=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,K=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=K>=1):Q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=K>=2);let se=null,oe={};const G=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),Z=new _t().fromArray(G),re=new _t().fromArray(J);function ne(D,fe,pe,De){const Ce=new Uint8Array(4),et=i.createTexture();i.bindTexture(D,et),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<pe;tt++)n&&(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)?i.texImage3D(fe,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(fe+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return et}const ge={};ge[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(ge[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),_e(i.DEPTH_TEST),c.setFunc(Ps),$(!1),w(qo),_e(i.CULL_FACE),ye(Un);function _e(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Me(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Re(D,fe){return d[D]!==fe?(i.bindFramebuffer(D,fe),d[D]=fe,n&&(D===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=fe),D===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=fe)),!0):!1}function k(D,fe){let pe=_,De=!1;if(D)if(pe=g.get(fe),pe===void 0&&(pe=[],g.set(fe,pe)),D.isWebGLMultipleRenderTargets){const Ce=D.texture;if(pe.length!==Ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let et=0,tt=Ce.length;et<tt;et++)pe[et]=i.COLOR_ATTACHMENT0+et;pe.length=Ce.length,De=!0}}else pe[0]!==i.COLOR_ATTACHMENT0&&(pe[0]=i.COLOR_ATTACHMENT0,De=!0);else pe[0]!==i.BACK&&(pe[0]=i.BACK,De=!0);De&&(t.isWebGL2?i.drawBuffers(pe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(pe))}function dt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}const Te={[Zn]:i.FUNC_ADD,[$l]:i.FUNC_SUBTRACT,[Jl]:i.FUNC_REVERSE_SUBTRACT};if(n)Te[$o]=i.MIN,Te[Jo]=i.MAX;else{const D=e.get("EXT_blend_minmax");D!==null&&(Te[$o]=D.MIN_EXT,Te[Jo]=D.MAX_EXT)}const Le={[Ql]:i.ZERO,[eh]:i.ONE,[th]:i.SRC_COLOR,[Pr]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[rh]:i.DST_COLOR,[ih]:i.DST_ALPHA,[nh]:i.ONE_MINUS_SRC_COLOR,[Lr]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[sh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[lh]:i.ONE_MINUS_CONSTANT_COLOR,[hh]:i.CONSTANT_ALPHA,[uh]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(D,fe,pe,De,Ce,et,tt,yt,It,nt){if(D===Un){p===!0&&(Me(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),D!==jl){if(D!==M||nt!==N){if((x!==Zn||R!==Zn)&&(i.blendEquation(i.FUNC_ADD),x=Zn,R=Zn),nt)switch(D){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,C=null,A=null,L=null,S.set(0,0,0),T=0,M=D,N=nt}return}Ce=Ce||fe,et=et||pe,tt=tt||De,(fe!==x||Ce!==R)&&(i.blendEquationSeparate(Te[fe],Te[Ce]),x=fe,R=Ce),(pe!==E||De!==C||et!==A||tt!==L)&&(i.blendFuncSeparate(Le[pe],Le[De],Le[et],Le[tt]),E=pe,C=De,A=et,L=tt),(yt.equals(S)===!1||It!==T)&&(i.blendColor(yt.r,yt.g,yt.b,It),S.copy(yt),T=It),M=D,N=!1}function ve(D,fe){D.side===zt?Me(i.CULL_FACE):_e(i.CULL_FACE);let pe=D.side===kt;fe&&(pe=!pe),$(pe),D.blending===pi&&D.transparent===!1?ye(Un):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),o.setMask(D.colorWrite);const De=D.stencilWrite;l.setTest(De),De&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),z(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function w(D){D!==Kl?(_e(i.CULL_FACE),D!==O&&(D===qo?i.cullFace(i.BACK):D===Zl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),O=D}function y(D){D!==P&&(Y&&i.lineWidth(D),P=D)}function z(D,fe,pe){D?(_e(i.POLYGON_OFFSET_FILL),(I!==fe||B!==pe)&&(i.polygonOffset(fe,pe),I=fe,B=pe)):Me(i.POLYGON_OFFSET_FILL)}function te(D){D?_e(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function ee(D){D===void 0&&(D=i.TEXTURE0+X-1),se!==D&&(i.activeTexture(D),se=D)}function j(D,fe,pe){pe===void 0&&(se===null?pe=i.TEXTURE0+X-1:pe=se);let De=oe[pe];De===void 0&&(De={type:void 0,texture:void 0},oe[pe]=De),(De.type!==D||De.texture!==fe)&&(se!==pe&&(i.activeTexture(pe),se=pe),i.bindTexture(D,fe||ge[D]),De.type=D,De.texture=fe)}function ce(){const D=oe[se];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Qe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ne(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ze(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function $e(D){re.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),re.copy(D))}function ot(D,fe){let pe=f.get(fe);pe===void 0&&(pe=new WeakMap,f.set(fe,pe));let De=pe.get(D);De===void 0&&(De=i.getUniformBlockIndex(fe,D.name),pe.set(D,De))}function Ve(D,fe){const De=f.get(fe).get(D);h.get(fe)!==De&&(i.uniformBlockBinding(fe,De,D.__bindingPointIndex),h.set(fe,De))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,oe={},d={},g=new WeakMap,_=[],m=null,p=!1,M=null,x=null,E=null,C=null,R=null,A=null,L=null,S=new qe(0,0,0),T=0,N=!1,F=null,O=null,P=null,I=null,B=null,Z.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:_e,disable:Me,bindFramebuffer:Re,drawBuffers:k,useProgram:dt,setBlending:ye,setMaterial:ve,setFlipSided:$,setCullFace:w,setLineWidth:y,setPolygonOffset:z,setScissorTest:te,activeTexture:ee,bindTexture:j,unbindTexture:ce,compressedTexImage2D:le,compressedTexImage3D:me,texImage2D:be,texImage3D:Se,updateUBOMapping:ot,uniformBlockBinding:Ve,texStorage2D:Ge,texStorage3D:Ne,texSubImage2D:Ae,texSubImage3D:Oe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Qe,scissor:ze,viewport:$e,reset:ue}}function Qg(i,e,t,n,s,r,a){const o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap;let f;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return d?new OffscreenCanvas(w,y):Br("canvas")}function _(w,y,z,te){let ee=1;if((w.width>te||w.height>te)&&(ee=te/Math.max(w.width,w.height)),ee<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap){const j=y?Fr:Math.floor,ce=j(ee*w.width),le=j(ee*w.height);f===void 0&&(f=g(ce,le));const me=z?g(ce,le):f;return me.width=ce,me.height=le,me.getContext("2d").drawImage(w,0,0,ce,le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+ce+"x"+le+")."),me}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),w;return w}function m(w){return Ra(w.width)&&Ra(w.height)}function p(w){return o?!1:w.wrapS!==tn||w.wrapT!==tn||w.minFilter!==Pt&&w.minFilter!==Zt}function M(w,y){return w.generateMipmaps&&y&&w.minFilter!==Pt&&w.minFilter!==Zt}function x(w){i.generateMipmap(w)}function E(w,y,z,te,ee=!1){if(o===!1)return y;if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=y;if(y===i.RED&&(z===i.FLOAT&&(j=i.R32F),z===i.HALF_FLOAT&&(j=i.R16F),z===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(j=i.R8UI),z===i.UNSIGNED_SHORT&&(j=i.R16UI),z===i.UNSIGNED_INT&&(j=i.R32UI),z===i.BYTE&&(j=i.R8I),z===i.SHORT&&(j=i.R16I),z===i.INT&&(j=i.R32I)),y===i.RG&&(z===i.FLOAT&&(j=i.RG32F),z===i.HALF_FLOAT&&(j=i.RG16F),z===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RGBA){const ce=ee?Ls:Je.getTransfer(te);z===i.FLOAT&&(j=i.RGBA32F),z===i.HALF_FLOAT&&(j=i.RGBA16F),z===i.UNSIGNED_BYTE&&(j=ce===it?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function C(w,y,z){return M(w,z)===!0||w.isFramebufferTexture&&w.minFilter!==Pt&&w.minFilter!==Zt?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function R(w){return w===Pt||w===Qo||w===Mr?i.NEAREST:i.LINEAR}function A(w){const y=w.target;y.removeEventListener("dispose",A),S(y),y.isVideoTexture&&h.delete(y)}function L(w){const y=w.target;y.removeEventListener("dispose",L),N(y)}function S(w){const y=n.get(w);if(y.__webglInit===void 0)return;const z=w.source,te=u.get(z);if(te){const ee=te[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&T(w),Object.keys(te).length===0&&u.delete(z)}n.remove(w)}function T(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const z=w.source,te=u.get(z);delete te[y.__cacheKey],a.memory.textures--}function N(w){const y=w.texture,z=n.get(w),te=n.get(y);if(te.__webglTexture!==void 0&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(z.__webglFramebuffer[ee]))for(let j=0;j<z.__webglFramebuffer[ee].length;j++)i.deleteFramebuffer(z.__webglFramebuffer[ee][j]);else i.deleteFramebuffer(z.__webglFramebuffer[ee]);z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer[ee])}else{if(Array.isArray(z.__webglFramebuffer))for(let ee=0;ee<z.__webglFramebuffer.length;ee++)i.deleteFramebuffer(z.__webglFramebuffer[ee]);else i.deleteFramebuffer(z.__webglFramebuffer);if(z.__webglDepthbuffer&&i.deleteRenderbuffer(z.__webglDepthbuffer),z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(z.__webglMultisampledFramebuffer),z.__webglColorRenderbuffer)for(let ee=0;ee<z.__webglColorRenderbuffer.length;ee++)z.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(z.__webglColorRenderbuffer[ee]);z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(z.__webglDepthRenderbuffer)}if(w.isWebGLMultipleRenderTargets)for(let ee=0,j=y.length;ee<j;ee++){const ce=n.get(y[ee]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(y[ee])}n.remove(y),n.remove(w)}let F=0;function O(){F=0}function P(){const w=F;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),F+=1,w}function I(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function B(w,y){const z=n.get(w);if(w.isVideoTexture&&ve(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const te=w.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,w,y);return}}t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function X(w,y){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Z(z,w,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function Y(w,y){const z=n.get(w);if(w.version>0&&z.__version!==w.version){Z(z,w,y);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function K(w,y){const z=n.get(w);if(w.version>0&&z.__version!==w.version){re(z,w,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}const Q={[Nr]:i.REPEAT,[tn]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},se={[Pt]:i.NEAREST,[Qo]:i.NEAREST_MIPMAP_NEAREST,[Mr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Ah]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},oe={[Bh]:i.NEVER,[Gh]:i.ALWAYS,[zh]:i.LESS,[Ya]:i.LEQUAL,[kh]:i.EQUAL,[Wh]:i.GEQUAL,[Hh]:i.GREATER,[Vh]:i.NOTEQUAL};function G(w,y,z){if(z?(i.texParameteri(w,i.TEXTURE_WRAP_S,Q[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Q[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Q[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,se[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,se[y.minFilter])):(i.texParameteri(w,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(w,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(y.wrapS!==tn||y.wrapT!==tn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(w,i.TEXTURE_MAG_FILTER,R(y.magFilter)),i.texParameteri(w,i.TEXTURE_MIN_FILTER,R(y.minFilter)),y.minFilter!==Pt&&y.minFilter!==Zt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){const te=e.get("EXT_texture_filter_anisotropic");if(y.magFilter===Pt||y.minFilter!==Mr&&y.minFilter!==Qi||y.type===Nn&&e.has("OES_texture_float_linear")===!1||o===!1&&y.type===es&&e.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||n.get(y).__currentAnisotropy)&&(i.texParameterf(w,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy)}}function J(w,y){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",A));const te=y.source;let ee=u.get(te);ee===void 0&&(ee={},u.set(te,ee));const j=I(y);if(j!==w.__cacheKey){ee[j]===void 0&&(ee[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[j].usedTimes++;const ce=ee[w.__cacheKey];ce!==void 0&&(ee[w.__cacheKey].usedTimes--,ce.usedTimes===0&&T(y)),w.__cacheKey=j,w.__webglTexture=ee[j].texture}return z}function Z(w,y,z){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);const ee=J(w,y),j=y.source;t.bindTexture(te,w.__webglTexture,i.TEXTURE0+z);const ce=n.get(j);if(j.version!==ce.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);const le=Je.getPrimaries(Je.workingColorSpace),me=y.colorSpace===$t?null:Je.getPrimaries(y.colorSpace),Ae=y.colorSpace===$t||le===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);const Oe=p(y)&&m(y.image)===!1;let ie=_(y.image,Oe,!1,s.maxTextureSize);ie=$(y,ie);const Qe=m(ie)||o,Ge=r.convert(y.format,y.colorSpace);let Ne=r.convert(y.type),be=E(y.internalFormat,Ge,Ne,y.colorSpace,y.isVideoTexture);G(te,y,Qe);let Se;const ze=y.mipmaps,$e=o&&y.isVideoTexture!==!0&&be!==Wa,ot=ce.__version===void 0||ee===!0,Ve=C(y,ie,Qe);if(y.isDepthTexture)be=i.DEPTH_COMPONENT,o?y.type===Nn?be=i.DEPTH_COMPONENT32F:y.type===In?be=i.DEPTH_COMPONENT24:y.type===jn?be=i.DEPTH24_STENCIL8:be=i.DEPTH_COMPONENT16:y.type===Nn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===$n&&be===i.DEPTH_COMPONENT&&y.type!==Xr&&y.type!==In&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=In,Ne=r.convert(y.type)),y.format===vi&&be===i.DEPTH_COMPONENT&&(be=i.DEPTH_STENCIL,y.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=jn,Ne=r.convert(y.type))),ot&&($e?t.texStorage2D(i.TEXTURE_2D,1,be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,Ge,Ne,null));else if(y.isDataTexture)if(ze.length>0&&Qe){$e&&ot&&t.texStorage2D(i.TEXTURE_2D,Ve,be,ze[0].width,ze[0].height);for(let ue=0,D=ze.length;ue<D;ue++)Se=ze[ue],$e?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ge,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,ue,be,Se.width,Se.height,0,Ge,Ne,Se.data);y.generateMipmaps=!1}else $e?(ot&&t.texStorage2D(i.TEXTURE_2D,Ve,be,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,Ge,Ne,ie.data)):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,Ge,Ne,ie.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$e&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,be,ze[0].width,ze[0].height,ie.depth);for(let ue=0,D=ze.length;ue<D;ue++)Se=ze[ue],y.format!==nn?Ge!==null?$e?t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,ie.depth,Ge,Se.data,0,0):t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,be,Se.width,Se.height,ie.depth,0,Se.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Se.width,Se.height,ie.depth,Ge,Ne,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,be,Se.width,Se.height,ie.depth,0,Ge,Ne,Se.data)}else{$e&&ot&&t.texStorage2D(i.TEXTURE_2D,Ve,be,ze[0].width,ze[0].height);for(let ue=0,D=ze.length;ue<D;ue++)Se=ze[ue],y.format!==nn?Ge!==null?$e?t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ge,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Se.width,Se.height,Ge,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,ue,be,Se.width,Se.height,0,Ge,Ne,Se.data)}else if(y.isDataArrayTexture)$e?(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,be,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ge,Ne,ie.data)):t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ie.width,ie.height,ie.depth,0,Ge,Ne,ie.data);else if(y.isData3DTexture)$e?(ot&&t.texStorage3D(i.TEXTURE_3D,Ve,be,ie.width,ie.height,ie.depth),t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ge,Ne,ie.data)):t.texImage3D(i.TEXTURE_3D,0,be,ie.width,ie.height,ie.depth,0,Ge,Ne,ie.data);else if(y.isFramebufferTexture){if(ot)if($e)t.texStorage2D(i.TEXTURE_2D,Ve,be,ie.width,ie.height);else{let ue=ie.width,D=ie.height;for(let fe=0;fe<Ve;fe++)t.texImage2D(i.TEXTURE_2D,fe,be,ue,D,0,Ge,Ne,null),ue>>=1,D>>=1}}else if(ze.length>0&&Qe){$e&&ot&&t.texStorage2D(i.TEXTURE_2D,Ve,be,ze[0].width,ze[0].height);for(let ue=0,D=ze.length;ue<D;ue++)Se=ze[ue],$e?t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ge,Ne,Se):t.texImage2D(i.TEXTURE_2D,ue,be,Ge,Ne,Se);y.generateMipmaps=!1}else $e?(ot&&t.texStorage2D(i.TEXTURE_2D,Ve,be,ie.width,ie.height),t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Ne,ie)):t.texImage2D(i.TEXTURE_2D,0,be,Ge,Ne,ie);M(y,Qe)&&x(te),ce.__version=j.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function re(w,y,z){if(y.image.length!==6)return;const te=J(w,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const j=n.get(ee);if(ee.version!==j.__version||te===!0){t.activeTexture(i.TEXTURE0+z);const ce=Je.getPrimaries(Je.workingColorSpace),le=y.colorSpace===$t?null:Je.getPrimaries(y.colorSpace),me=y.colorSpace===$t||ce===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ae=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,ie=[];for(let ue=0;ue<6;ue++)!Ae&&!Oe?ie[ue]=_(y.image[ue],!1,!0,s.maxCubemapSize):ie[ue]=Oe?y.image[ue].image:y.image[ue],ie[ue]=$(y,ie[ue]);const Qe=ie[0],Ge=m(Qe)||o,Ne=r.convert(y.format,y.colorSpace),be=r.convert(y.type),Se=E(y.internalFormat,Ne,be,y.colorSpace),ze=o&&y.isVideoTexture!==!0,$e=j.__version===void 0||te===!0;let ot=C(y,Qe,Ge);G(i.TEXTURE_CUBE_MAP,y,Ge);let Ve;if(Ae){ze&&$e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Se,Qe.width,Qe.height);for(let ue=0;ue<6;ue++){Ve=ie[ue].mipmaps;for(let D=0;D<Ve.length;D++){const fe=Ve[D];y.format!==nn?Ne!==null?ze?t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D,0,0,fe.width,fe.height,Ne,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D,Se,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D,0,0,fe.width,fe.height,Ne,be,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D,Se,fe.width,fe.height,0,Ne,be,fe.data)}}}else{Ve=y.mipmaps,ze&&$e&&(Ve.length>0&&ot++,t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Se,ie[0].width,ie[0].height));for(let ue=0;ue<6;ue++)if(Oe){ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ie[ue].width,ie[ue].height,Ne,be,ie[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Se,ie[ue].width,ie[ue].height,0,Ne,be,ie[ue].data);for(let D=0;D<Ve.length;D++){const pe=Ve[D].image[ue].image;ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D+1,0,0,pe.width,pe.height,Ne,be,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D+1,Se,pe.width,pe.height,0,Ne,be,pe.data)}}else{ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ne,be,ie[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Se,Ne,be,ie[ue]);for(let D=0;D<Ve.length;D++){const fe=Ve[D];ze?t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D+1,0,0,Ne,be,fe.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,D+1,Se,Ne,be,fe.image[ue])}}}M(y,Ge)&&x(i.TEXTURE_CUBE_MAP),j.__version=ee.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function ne(w,y,z,te,ee,j){const ce=r.convert(z.format,z.colorSpace),le=r.convert(z.type),me=E(z.internalFormat,ce,le,z.colorSpace);if(!n.get(y).__hasExternalTextures){const Oe=Math.max(1,y.width>>j),ie=Math.max(1,y.height>>j);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,me,Oe,ie,y.depth,0,ce,le,null):t.texImage2D(ee,j,me,Oe,ie,0,ce,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),ye(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,n.get(z).__webglTexture,0,Le(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,n.get(z).__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(w,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let te=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(z||ye(y)){const ee=y.depthTexture;ee&&ee.isDepthTexture&&(ee.type===Nn?te=i.DEPTH_COMPONENT32F:ee.type===In&&(te=i.DEPTH_COMPONENT24));const j=Le(y);ye(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,te,y.width,y.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,j,te,y.width,y.height)}else i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){const te=Le(y);z&&ye(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,y.width,y.height):ye(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,i.DEPTH24_STENCIL8,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,w)}else{const te=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let ee=0;ee<te.length;ee++){const j=te[ee],ce=r.convert(j.format,j.colorSpace),le=r.convert(j.type),me=E(j.internalFormat,ce,le,j.colorSpace),Ae=Le(y);z&&ye(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,me,y.width,y.height):ye(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),B(y.depthTexture,0);const te=n.get(y.depthTexture).__webglTexture,ee=Le(y);if(y.depthTexture.format===$n)ye(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(y.depthTexture.format===vi)ye(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Me(w){const y=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");_e(y.__webglFramebuffer,w)}else if(z){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]=i.createRenderbuffer(),ge(y.__webglDepthbuffer[te],w,!1)}else t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=i.createRenderbuffer(),ge(y.__webglDepthbuffer,w,!1);t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(w,y,z){const te=n.get(w);y!==void 0&&ne(te.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Me(w)}function k(w){const y=w.texture,z=n.get(w),te=n.get(y);w.addEventListener("dispose",L),w.isWebGLMultipleRenderTargets!==!0&&(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,a.memory.textures++);const ee=w.isWebGLCubeRenderTarget===!0,j=w.isWebGLMultipleRenderTargets===!0,ce=m(w)||o;if(ee){z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(o&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[le]=[];for(let me=0;me<y.mipmaps.length;me++)z.__webglFramebuffer[le][me]=i.createFramebuffer()}else z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)z.__webglFramebuffer[le]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(j)if(s.drawBuffers){const le=w.texture;for(let me=0,Ae=le.length;me<Ae;me++){const Oe=n.get(le[me]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&ye(w)===!1){const le=j?y:[y];z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let me=0;me<le.length;me++){const Ae=le[me];z.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[me]);const Oe=r.convert(Ae.format,Ae.colorSpace),ie=r.convert(Ae.type),Qe=E(Ae.internalFormat,Oe,ie,Ae.colorSpace,w.isXRRenderTarget===!0),Ge=Le(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,Qe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,z.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),G(i.TEXTURE_CUBE_MAP,y,ce);for(let le=0;le<6;le++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ne(z.__webglFramebuffer[le][me],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,me);else ne(z.__webglFramebuffer[le],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);M(y,ce)&&x(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){const le=w.texture;for(let me=0,Ae=le.length;me<Ae;me++){const Oe=le[me],ie=n.get(Oe);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),G(i.TEXTURE_2D,Oe,ce),ne(z.__webglFramebuffer,w,Oe,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),M(Oe,ce)&&x(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?le=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(le,te.__webglTexture),G(le,y,ce),o&&y.mipmaps&&y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)ne(z.__webglFramebuffer[me],w,y,i.COLOR_ATTACHMENT0,le,me);else ne(z.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,le,0);M(y,ce)&&x(le),t.unbindTexture()}w.depthBuffer&&Me(w)}function dt(w){const y=m(w)||o,z=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let te=0,ee=z.length;te<ee;te++){const j=z[te];if(M(j,y)){const ce=w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,le=n.get(j).__webglTexture;t.bindTexture(ce,le),x(ce),t.unbindTexture()}}}function Te(w){if(o&&w.samples>0&&ye(w)===!1){const y=w.isWebGLMultipleRenderTargets?w.texture:[w.texture],z=w.width,te=w.height;let ee=i.COLOR_BUFFER_BIT;const j=[],ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(w),me=w.isWebGLMultipleRenderTargets===!0;if(me)for(let Ae=0;Ae<y.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Ae=0;Ae<y.length;Ae++){j.push(i.COLOR_ATTACHMENT0+Ae),w.depthBuffer&&j.push(ce);const Oe=le.__ignoreDepthValues!==void 0?le.__ignoreDepthValues:!1;if(Oe===!1&&(w.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),me&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[Ae]),Oe===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[ce]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[ce])),me){const ie=n.get(y[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,z,te,0,0,z,te,ee,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ae=0;Ae<y.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,le.__webglColorRenderbuffer[Ae]);const Oe=n.get(y[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}}function Le(w){return Math.min(s.maxSamples,w.samples)}function ye(w){const y=n.get(w);return o&&w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ve(w){const y=a.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function $(w,y){const z=w.colorSpace,te=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Or||z!==Mn&&z!==$t&&(Je.getTransfer(z)===it?o===!1?e.has("EXT_sRGB")===!0&&te===nn?(w.format=Or,w.minFilter=Zt,w.generateMipmaps=!1):y=Ka.sRGBToLinear(y):(te!==nn||ee!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=K,this.rebindTextures=Re,this.setupRenderTarget=k,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ye}function lu(i,e,t){const n=t.isWebGL2;function s(r,a=$t){let o;const c=Je.getTransfer(a);if(r===Fn)return i.UNSIGNED_BYTE;if(r===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(r===za)return i.UNSIGNED_SHORT_5_5_5_1;if(r===bh)return i.BYTE;if(r===Rh)return i.SHORT;if(r===Xr)return i.UNSIGNED_SHORT;if(r===Fa)return i.INT;if(r===In)return i.UNSIGNED_INT;if(r===Nn)return i.FLOAT;if(r===es)return n?i.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ch)return i.ALPHA;if(r===nn)return i.RGBA;if(r===Ph)return i.LUMINANCE;if(r===Lh)return i.LUMINANCE_ALPHA;if(r===$n)return i.DEPTH_COMPONENT;if(r===vi)return i.DEPTH_STENCIL;if(r===Or)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Dh)return i.RED;if(r===ka)return i.RED_INTEGER;if(r===Ih)return i.RG;if(r===Ha)return i.RG_INTEGER;if(r===Va)return i.RGBA_INTEGER;if(r===yr||r===Er||r===Tr||r===wr)if(c===it)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===yr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Er)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Tr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===wr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===yr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Er)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Tr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===wr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ea||r===ta||r===na||r===ia)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===ea)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ta)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===na)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ia)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Wa)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sa||r===ra)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===sa)return c===it?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===ra)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===oa||r===aa||r===ca||r===la||r===ha||r===ua||r===da||r===fa||r===pa||r===ma||r===ga||r===_a||r===va||r===xa)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===oa)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===aa)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ca)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===la)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ha)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ua)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===da)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fa)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pa)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ma)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ga)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===_a)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===va)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===xa)return c===it?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ar||r===Sa||r===Ma)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Ar)return c===it?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Sa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ma)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Nh||r===ya||r===Ea||r===Ta)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ar)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ya)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ta)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===jn?n?i.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}class hu extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}let ys=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}};const e0={type:"move"};class Ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new v,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new v),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new v,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new v),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ys;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class t0 extends xi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null;const _=t.getContextAttributes();let m=null,p=null;const M=[],x=[],E=new we;let C=null;const R=new jt;R.layers.enable(1),R.viewport=new _t;const A=new jt;A.layers.enable(2),A.viewport=new _t;const L=[R,A],S=new hu;S.layers.enable(1),S.layers.enable(2);let T=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=M[G];return J===void 0&&(J=new Ro,M[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=M[G];return J===void 0&&(J=new Ro,M[G]=J),J.getGripSpace()},this.getHand=function(G){let J=M[G];return J===void 0&&(J=new Ro,M[G]=J),J.getHandSpace()};function F(G){const J=x.indexOf(G.inputSource);if(J===-1)return;const Z=M[J];Z!==void 0&&(Z.update(G.inputSource,G.frame,l||a),Z.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",P);for(let G=0;G<M.length;G++){const J=x[G];J!==null&&(x[G]=null,M[G].disconnect(J))}T=null,N=null,e.setRenderTarget(m),d=null,u=null,f=null,s=null,p=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const J={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new ti(d.framebufferWidth,d.framebufferHeight,{format:nn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let J=null,Z=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=_.stencil?vi:$n,Z=_.stencil?jn:In);const ne={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(ne),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new ti(u.textureWidth,u.textureHeight,{format:nn,type:Fn,depthTexture:new rc(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});const ge=e.properties.get(p);ge.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(G){for(let J=0;J<G.removed.length;J++){const Z=G.removed[J],re=x.indexOf(Z);re>=0&&(x[re]=null,M[re].disconnect(Z))}for(let J=0;J<G.added.length;J++){const Z=G.added[J];let re=x.indexOf(Z);if(re===-1){for(let ge=0;ge<M.length;ge++)if(ge>=x.length){x.push(Z),re=ge;break}else if(x[ge]===null){x[ge]=Z,re=ge;break}if(re===-1)break}const ne=M[re];ne&&ne.connect(Z)}}const I=new v,B=new v;function X(G,J,Z){I.setFromMatrixPosition(J.matrixWorld),B.setFromMatrixPosition(Z.matrixWorld);const re=I.distanceTo(B),ne=J.projectionMatrix.elements,ge=Z.projectionMatrix.elements,_e=ne[14]/(ne[10]-1),Me=ne[14]/(ne[10]+1),Re=(ne[9]+1)/ne[5],k=(ne[9]-1)/ne[5],dt=(ne[8]-1)/ne[0],Te=(ge[8]+1)/ge[0],Le=_e*dt,ye=_e*Te,ve=re/(-dt+Te),$=ve*-dt;J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX($),G.translateZ(ve),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();const w=_e+ve,y=Me+ve,z=Le-$,te=ye+(re-$),ee=Re*Me/y*w,j=k*Me/y*w;G.projectionMatrix.makePerspective(z,te,ee,j,w,y),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function Y(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;S.near=A.near=R.near=G.near,S.far=A.far=R.far=G.far,(T!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,N=S.far);const J=G.parent,Z=S.cameras;Y(S,J);for(let re=0;re<Z.length;re++)Y(Z[re],J);Z.length===2?X(S,R,A):S.projectionMatrix.copy(R.projectionMatrix),K(G,S,J)};function K(G,J,Z){Z===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(Z.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Us*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(G){c=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)};let Q=null;function se(G,J){if(h=J.getViewerPose(l||a),g=J,h!==null){const Z=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let re=!1;Z.length!==S.cameras.length&&(S.cameras.length=0,re=!0);for(let ne=0;ne<Z.length;ne++){const ge=Z[ne];let _e=null;if(d!==null)_e=d.getViewport(ge);else{const Re=f.getViewSubImage(u,ge);_e=Re.viewport,ne===0&&(e.setRenderTargetTextures(p,Re.colorTexture,u.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(p))}let Me=L[ne];Me===void 0&&(Me=new jt,Me.layers.enable(ne),Me.viewport=new _t,L[ne]=Me),Me.matrix.fromArray(ge.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(ge.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(_e.x,_e.y,_e.width,_e.height),ne===0&&(S.matrix.copy(Me.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),re===!0&&S.cameras.push(Me)}}for(let Z=0;Z<M.length;Z++){const re=x[Z],ne=M[Z];re!==null&&ne!==void 0&&ne.update(re,J,l||a)}Q&&Q(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const oe=new tu;oe.setAnimationLoop(se),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}}function n0(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$h(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,M,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=e.get(p).envMap;if(M&&(m.envMap.value=M,m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;const x=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i0(i,e,t,n){let s={},r={},a=[];const o=t.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(M,x){const E=x.program;n.uniformBlockBinding(M,E)}function l(M,x){let E=s[M.id];E===void 0&&(g(M),E=h(M),s[M.id]=E,M.addEventListener("dispose",m));const C=x.program;n.updateUBOMapping(M,C);const R=e.render.frame;r[M.id]!==R&&(u(M),r[M.id]=R)}function h(M){const x=f();M.__bindingPointIndex=x;const E=i.createBuffer(),C=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,E),E}function f(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,A=E.length;R<A;R++){const L=Array.isArray(E[R])?E[R]:[E[R]];for(let S=0,T=L.length;S<T;S++){const N=L[S];if(d(N,R,S,C)===!0){const F=N.__offset,O=Array.isArray(N.value)?N.value:[N.value];let P=0;for(let I=0;I<O.length;I++){const B=O[I],X=_(B);typeof B=="number"||typeof B=="boolean"?(N.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,F+P,N.__data)):B.isMatrix3?(N.__data[0]=B.elements[0],N.__data[1]=B.elements[1],N.__data[2]=B.elements[2],N.__data[3]=0,N.__data[4]=B.elements[3],N.__data[5]=B.elements[4],N.__data[6]=B.elements[5],N.__data[7]=0,N.__data[8]=B.elements[6],N.__data[9]=B.elements[7],N.__data[10]=B.elements[8],N.__data[11]=0):(B.toArray(N.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,x,E,C){const R=M.value,A=x+"_"+E;if(C[A]===void 0)return typeof R=="number"||typeof R=="boolean"?C[A]=R:C[A]=R.clone(),!0;{const L=C[A];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return C[A]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(M){const x=M.uniforms;let E=0;const C=16;for(let A=0,L=x.length;A<L;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,N=S.length;T<N;T++){const F=S[T],O=Array.isArray(F.value)?F.value:[F.value];for(let P=0,I=O.length;P<I;P++){const B=O[P],X=_(B),Y=E%C;Y!==0&&C-Y<X.boundary&&(E+=C-Y),F.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=E,E+=X.storage}}}const R=E%C;return R>0&&(E+=C-R),M.__size=E,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const E=a.indexOf(x.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class oc{constructor(e={}){const{canvas:t=Yh(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;const d=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ut,this._useLegacyLights=!1,this.toneMapping=On,this.toneMappingExposure=1;const x=this;let E=!1,C=0,R=0,A=null,L=-1,S=null;const T=new _t,N=new _t;let F=null;const O=new qe(0);let P=0,I=t.width,B=t.height,X=1,Y=null,K=null;const Q=new _t(0,0,I,B),se=new _t(0,0,I,B);let oe=!1;const G=new qr;let J=!1,Z=!1,re=null;const ne=new ct,ge=new we,_e=new v,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Re(){return A===null?X:1}let k=n;function dt(b,U){for(let V=0;V<b.length;V++){const W=b[V],H=t.getContext(W,U);if(H!==null)return H}return null}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gr}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",fe,!1),k===null){const U=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&U.shift(),k=dt(U,b),k===null)throw dt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Te,Le,ye,ve,$,w,y,z,te,ee,j,ce,le,me,Ae,Oe,ie,Qe,Ge,Ne,be,Se,ze,$e;function ot(){Te=new _m(k),Le=new um(k,Te,e),Te.init(Le),Se=new lu(k,Te,Le),ye=new Jg(k,Te,Le),ve=new Sm(k),$=new kg,w=new Qg(k,Te,ye,$,Le,Se,ve),y=new fm(x),z=new gm(x),te=new bd(k,Le),ze=new lm(k,Te,te,Le),ee=new vm(k,te,ve,ze),j=new Tm(k,ee,te,ve),Ge=new Em(k,Le,w),Oe=new dm($),ce=new zg(x,y,z,Te,Le,ze,Oe),le=new n0(x,$),me=new Vg,Ae=new Kg(Te,Le),Qe=new cm(x,y,z,ye,j,u,c),ie=new $g(x,j,Le),$e=new i0(k,ve,Le,ye),Ne=new hm(k,Te,ve,Le),be=new xm(k,Te,ve,Le),ve.programs=ce.programs,x.capabilities=Le,x.extensions=Te,x.properties=$,x.renderLists=me,x.shadowMap=ie,x.state=ye,x.info=ve}ot();const Ve=new t0(x,k);this.xr=Ve,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=Te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(b){b!==void 0&&(X=b,this.setSize(I,B,!1))},this.getSize=function(b){return b.set(I,B)},this.setSize=function(b,U,V=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=b,B=U,t.width=Math.floor(b*X),t.height=Math.floor(U*X),V===!0&&(t.style.width=b+"px",t.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(I*X,B*X).floor()},this.setDrawingBufferSize=function(b,U,V){I=b,B=U,X=V,t.width=Math.floor(b*V),t.height=Math.floor(U*V),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(Q)},this.setViewport=function(b,U,V,W){b.isVector4?Q.set(b.x,b.y,b.z,b.w):Q.set(b,U,V,W),ye.viewport(T.copy(Q).multiplyScalar(X).floor())},this.getScissor=function(b){return b.copy(se)},this.setScissor=function(b,U,V,W){b.isVector4?se.set(b.x,b.y,b.z,b.w):se.set(b,U,V,W),ye.scissor(N.copy(se).multiplyScalar(X).floor())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){ye.setScissorTest(oe=b)},this.setOpaqueSort=function(b){Y=b},this.setTransparentSort=function(b){K=b},this.getClearColor=function(b){return b.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(b=!0,U=!0,V=!0){let W=0;if(b){let H=!1;if(A!==null){const xe=A.texture.format;H=xe===Va||xe===Ha||xe===ka}if(H){const xe=A.texture.type,Ee=xe===Fn||xe===In||xe===Xr||xe===jn||xe===Ba||xe===za,Pe=Qe.getClearColor(),Ie=Qe.getClearAlpha(),He=Pe.r,Ue=Pe.g,Fe=Pe.b;Ee?(d[0]=He,d[1]=Ue,d[2]=Fe,d[3]=Ie,k.clearBufferuiv(k.COLOR,0,d)):(g[0]=He,g[1]=Ue,g[2]=Fe,g[3]=Ie,k.clearBufferiv(k.COLOR,0,g))}else W|=k.COLOR_BUFFER_BIT}U&&(W|=k.DEPTH_BUFFER_BIT),V&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),me.dispose(),Ae.dispose(),$.dispose(),y.dispose(),z.dispose(),j.dispose(),ze.dispose(),$e.dispose(),ce.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",It),Ve.removeEventListener("sessionend",nt),re&&(re.dispose(),re=null),Nt.stop()};function ue(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const b=ve.autoReset,U=ie.enabled,V=ie.autoUpdate,W=ie.needsUpdate,H=ie.type;ot(),ve.autoReset=b,ie.enabled=U,ie.autoUpdate=V,ie.needsUpdate=W,ie.type=H}function fe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pe(b){const U=b.target;U.removeEventListener("dispose",pe),De(U)}function De(b){Ce(b),$.remove(b)}function Ce(b){const U=$.get(b).programs;U!==void 0&&(U.forEach(function(V){ce.releaseProgram(V)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,V,W,H,xe){U===null&&(U=Me);const Ee=H.isMesh&&H.matrixWorld.determinant()<0,Pe=Gu(b,U,V,W,H);ye.setMaterial(W,Ee);let Ie=V.index,He=1;if(W.wireframe===!0){if(Ie=ee.getWireframeAttribute(V),Ie===void 0)return;He=2}const Ue=V.drawRange,Fe=V.attributes.position;let lt=Ue.start*He,Xt=(Ue.start+Ue.count)*He;xe!==null&&(lt=Math.max(lt,xe.start*He),Xt=Math.min(Xt,(xe.start+xe.count)*He)),Ie!==null?(lt=Math.max(lt,0),Xt=Math.min(Xt,Ie.count)):Fe!=null&&(lt=Math.max(lt,0),Xt=Math.min(Xt,Fe.count));const Et=Xt-lt;if(Et<0||Et===1/0)return;ze.setup(H,W,Pe,V,Ie);let En,rt=Ne;if(Ie!==null&&(En=te.get(Ie),rt=be,rt.setIndex(En)),H.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*Re()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(H.isLine){let We=W.linewidth;We===void 0&&(We=1),ye.setLineWidth(We*Re()),H.isLineSegments?rt.setMode(k.LINES):H.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else H.isPoints?rt.setMode(k.POINTS):H.isSprite&&rt.setMode(k.TRIANGLES);if(H.isBatchedMesh)rt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)rt.renderInstances(lt,Et,H.count);else if(V.isInstancedBufferGeometry){const We=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,to=Math.min(V.instanceCount,We);rt.renderInstances(lt,Et,to)}else rt.render(lt,Et)};function et(b,U,V){b.transparent===!0&&b.side===zt&&b.forceSinglePass===!1?(b.side=kt,b.needsUpdate=!0,Xs(b,U,V),b.side=Bn,b.needsUpdate=!0,Xs(b,U,V),b.side=zt):Xs(b,U,V)}this.compile=function(b,U,V=null){V===null&&(V=b),m=Ae.get(V),m.init(),M.push(m),V.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),b!==V&&b.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights(x._useLegacyLights);const W=new Set;return b.traverse(function(H){const xe=H.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){const Pe=xe[Ee];et(Pe,V,H),W.add(Pe)}else et(xe,V,H),W.add(xe)}),M.pop(),m=null,W},this.compileAsync=function(b,U,V=null){const W=this.compile(b,U,V);return new Promise(H=>{function xe(){if(W.forEach(function(Ee){$.get(Ee).currentProgram.isReady()&&W.delete(Ee)}),W.size===0){H(b);return}setTimeout(xe,10)}Te.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let tt=null;function yt(b){tt&&tt(b)}function It(){Nt.stop()}function nt(){Nt.start()}const Nt=new tu;Nt.setAnimationLoop(yt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(b){tt=b,Ve.setAnimationLoop(b),b===null?Nt.stop():Nt.start()},Ve.addEventListener("sessionstart",It),Ve.addEventListener("sessionend",nt),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(U),U=Ve.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,U,A),m=Ae.get(b,M.length),m.init(),M.push(m),ne.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),G.setFromProjectionMatrix(ne),Z=this.localClippingEnabled,J=Oe.init(this.clippingPlanes,Z),_=me.get(b,p.length),_.init(),p.push(_),dn(b,U,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(Y,K),this.info.render.frame++,J===!0&&Oe.beginShadows();const V=m.state.shadowsArray;if(ie.render(V,b,U),J===!0&&Oe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Qe.render(_,b),m.setupLights(x._useLegacyLights),U.isArrayCamera){const W=U.cameras;for(let H=0,xe=W.length;H<xe;H++){const Ee=W[H];Sc(_,b,Ee,Ee.viewport)}}else Sc(_,b,U);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(x,b,U),ze.resetDefaultState(),L=-1,S=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function dn(b,U,V,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)m.pushLight(b),b.castShadow&&m.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||G.intersectsSprite(b)){W&&_e.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ne);const Ee=j.update(b),Pe=b.material;Pe.visible&&_.push(b,Ee,Pe,V,_e.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||G.intersectsObject(b))){const Ee=j.update(b),Pe=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_e.copy(b.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),_e.copy(Ee.boundingSphere.center)),_e.applyMatrix4(b.matrixWorld).applyMatrix4(ne)),Array.isArray(Pe)){const Ie=Ee.groups;for(let He=0,Ue=Ie.length;He<Ue;He++){const Fe=Ie[He],lt=Pe[Fe.materialIndex];lt&&lt.visible&&_.push(b,Ee,lt,V,_e.z,Fe)}}else Pe.visible&&_.push(b,Ee,Pe,V,_e.z,null)}}const xe=b.children;for(let Ee=0,Pe=xe.length;Ee<Pe;Ee++)dn(xe[Ee],U,V,W)}function Sc(b,U,V,W){const H=b.opaque,xe=b.transmissive,Ee=b.transparent;m.setupLightsView(V),J===!0&&Oe.setGlobalState(x.clippingPlanes,V),xe.length>0&&Wu(H,xe,U,V),W&&ye.viewport(T.copy(W)),H.length>0&&Gs(H,U,V),xe.length>0&&Gs(xe,U,V),Ee.length>0&&Gs(Ee,U,V),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Wu(b,U,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;const xe=Le.isWebGL2;re===null&&(re=new ti(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")?es:Fn,minFilter:Qi,samples:xe?4:0})),x.getDrawingBufferSize(ge),xe?re.setSize(ge.x,ge.y):re.setSize(Fr(ge.x),Fr(ge.y));const Ee=x.getRenderTarget();x.setRenderTarget(re),x.getClearColor(O),P=x.getClearAlpha(),P<1&&x.setClearColor(16777215,.5),x.clear();const Pe=x.toneMapping;x.toneMapping=On,Gs(b,V,W),w.updateMultisampleRenderTarget(re),w.updateRenderTargetMipmap(re);let Ie=!1;for(let He=0,Ue=U.length;He<Ue;He++){const Fe=U[He],lt=Fe.object,Xt=Fe.geometry,Et=Fe.material,En=Fe.group;if(Et.side===zt&&lt.layers.test(W.layers)){const rt=Et.side;Et.side=kt,Et.needsUpdate=!0,Mc(lt,V,W,Xt,Et,En),Et.side=rt,Et.needsUpdate=!0,Ie=!0}}Ie===!0&&(w.updateMultisampleRenderTarget(re),w.updateRenderTargetMipmap(re)),x.setRenderTarget(Ee),x.setClearColor(O,P),x.toneMapping=Pe}function Gs(b,U,V){const W=U.isScene===!0?U.overrideMaterial:null;for(let H=0,xe=b.length;H<xe;H++){const Ee=b[H],Pe=Ee.object,Ie=Ee.geometry,He=W===null?Ee.material:W,Ue=Ee.group;Pe.layers.test(V.layers)&&Mc(Pe,U,V,Ie,He,Ue)}}function Mc(b,U,V,W,H,xe){b.onBeforeRender(x,U,V,W,H,xe),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(x,U,V,W,b,xe),H.transparent===!0&&H.side===zt&&H.forceSinglePass===!1?(H.side=kt,H.needsUpdate=!0,x.renderBufferDirect(V,U,W,H,b,xe),H.side=Bn,H.needsUpdate=!0,x.renderBufferDirect(V,U,W,H,b,xe),H.side=zt):x.renderBufferDirect(V,U,W,H,b,xe),b.onAfterRender(x,U,V,W,H,xe)}function Xs(b,U,V){U.isScene!==!0&&(U=Me);const W=$.get(b),H=m.state.lights,xe=m.state.shadowsArray,Ee=H.state.version,Pe=ce.getParameters(b,H.state,xe,U,V),Ie=ce.getProgramCacheKey(Pe);let He=W.programs;W.environment=b.isMeshStandardMaterial?U.environment:null,W.fog=U.fog,W.envMap=(b.isMeshStandardMaterial?z:y).get(b.envMap||W.environment),He===void 0&&(b.addEventListener("dispose",pe),He=new Map,W.programs=He);let Ue=He.get(Ie);if(Ue!==void 0){if(W.currentProgram===Ue&&W.lightsStateVersion===Ee)return Ec(b,Pe),Ue}else Pe.uniforms=ce.getUniforms(b),b.onBuild(V,Pe,x),b.onBeforeCompile(Pe,x),Ue=ce.acquireProgram(Pe,Ie),He.set(Ie,Ue),W.uniforms=Pe.uniforms;const Fe=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Fe.clippingPlanes=Oe.uniform),Ec(b,Pe),W.needsLights=Yu(b),W.lightsStateVersion=Ee,W.needsLights&&(Fe.ambientLightColor.value=H.state.ambient,Fe.lightProbe.value=H.state.probe,Fe.directionalLights.value=H.state.directional,Fe.directionalLightShadows.value=H.state.directionalShadow,Fe.spotLights.value=H.state.spot,Fe.spotLightShadows.value=H.state.spotShadow,Fe.rectAreaLights.value=H.state.rectArea,Fe.ltc_1.value=H.state.rectAreaLTC1,Fe.ltc_2.value=H.state.rectAreaLTC2,Fe.pointLights.value=H.state.point,Fe.pointLightShadows.value=H.state.pointShadow,Fe.hemisphereLights.value=H.state.hemi,Fe.directionalShadowMap.value=H.state.directionalShadowMap,Fe.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Fe.spotShadowMap.value=H.state.spotShadowMap,Fe.spotLightMatrix.value=H.state.spotLightMatrix,Fe.spotLightMap.value=H.state.spotLightMap,Fe.pointShadowMap.value=H.state.pointShadowMap,Fe.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=Ue,W.uniformsList=null,Ue}function yc(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=br.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Ec(b,U){const V=$.get(b);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Gu(b,U,V,W,H){U.isScene!==!0&&(U=Me),w.resetTextureUnits();const xe=U.fog,Ee=W.isMeshStandardMaterial?U.environment:null,Pe=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Mn,Ie=(W.isMeshStandardMaterial?z:y).get(W.envMap||Ee),He=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ue=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!V.morphAttributes.position,lt=!!V.morphAttributes.normal,Xt=!!V.morphAttributes.color;let Et=On;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Et=x.toneMapping);const En=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rt=En!==void 0?En.length:0,We=$.get(W),to=m.state.lights;if(J===!0&&(Z===!0||b!==S)){const Jt=b===S&&W.id===L;Oe.setState(W,b,Jt)}let at=!1;W.version===We.__version?(We.needsLights&&We.lightsStateVersion!==to.state.version||We.outputColorSpace!==Pe||H.isBatchedMesh&&We.batching===!1||!H.isBatchedMesh&&We.batching===!0||H.isInstancedMesh&&We.instancing===!1||!H.isInstancedMesh&&We.instancing===!0||H.isSkinnedMesh&&We.skinning===!1||!H.isSkinnedMesh&&We.skinning===!0||H.isInstancedMesh&&We.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&We.instancingColor===!1&&H.instanceColor!==null||We.envMap!==Ie||W.fog===!0&&We.fog!==xe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Oe.numPlanes||We.numIntersection!==Oe.numIntersection)||We.vertexAlphas!==He||We.vertexTangents!==Ue||We.morphTargets!==Fe||We.morphNormals!==lt||We.morphColors!==Xt||We.toneMapping!==Et||Le.isWebGL2===!0&&We.morphTargetsCount!==rt)&&(at=!0):(at=!0,We.__version=W.version);let si=We.currentProgram;at===!0&&(si=Xs(W,U,H));let Tc=!1,hs=!1,no=!1;const bt=si.getUniforms(),ri=We.uniforms;if(ye.useProgram(si.program)&&(Tc=!0,hs=!0,no=!0),W.id!==L&&(L=W.id,hs=!0),Tc||S!==b){bt.setValue(k,"projectionMatrix",b.projectionMatrix),bt.setValue(k,"viewMatrix",b.matrixWorldInverse);const Jt=bt.map.cameraPosition;Jt!==void 0&&Jt.setValue(k,_e.setFromMatrixPosition(b.matrixWorld)),Le.logarithmicDepthBuffer&&bt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&bt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,hs=!0,no=!0)}if(H.isSkinnedMesh){bt.setOptional(k,H,"bindMatrix"),bt.setOptional(k,H,"bindMatrixInverse");const Jt=H.skeleton;Jt&&(Le.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),bt.setValue(k,"boneTexture",Jt.boneTexture,w)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(bt.setOptional(k,H,"batchingTexture"),bt.setValue(k,"batchingTexture",H._matricesTexture,w));const io=V.morphAttributes;if((io.position!==void 0||io.normal!==void 0||io.color!==void 0&&Le.isWebGL2===!0)&&Ge.update(H,V,si),(hs||We.receiveShadow!==H.receiveShadow)&&(We.receiveShadow=H.receiveShadow,bt.setValue(k,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(ri.envMap.value=Ie,ri.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),hs&&(bt.setValue(k,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&Xu(ri,no),xe&&W.fog===!0&&le.refreshFogUniforms(ri,xe),le.refreshMaterialUniforms(ri,W,X,B,re),br.upload(k,yc(We),ri,w)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(br.upload(k,yc(We),ri,w),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&bt.setValue(k,"center",H.center),bt.setValue(k,"modelViewMatrix",H.modelViewMatrix),bt.setValue(k,"normalMatrix",H.normalMatrix),bt.setValue(k,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Jt=W.uniformsGroups;for(let so=0,qu=Jt.length;so<qu;so++)if(Le.isWebGL2){const wc=Jt[so];$e.update(wc,si),$e.bind(wc,si)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return si}function Xu(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Yu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,U,V){$.get(b.texture).__webglTexture=U,$.get(b.depthTexture).__webglTexture=V;const W=$.get(b);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,U){const V=$.get(b);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,V=0){A=b,C=U,R=V;let W=!0,H=null,xe=!1,Ee=!1;if(b){const Ie=$.get(b);Ie.__useDefaultFramebuffer!==void 0?(ye.bindFramebuffer(k.FRAMEBUFFER,null),W=!1):Ie.__webglFramebuffer===void 0?w.setupRenderTarget(b):Ie.__hasExternalTextures&&w.rebindTextures(b,$.get(b.texture).__webglTexture,$.get(b.depthTexture).__webglTexture);const He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ee=!0);const Ue=$.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?H=Ue[U][V]:H=Ue[U],xe=!0):Le.isWebGL2&&b.samples>0&&w.useMultisampledRTT(b)===!1?H=$.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?H=Ue[V]:H=Ue,T.copy(b.viewport),N.copy(b.scissor),F=b.scissorTest}else T.copy(Q).multiplyScalar(X).floor(),N.copy(se).multiplyScalar(X).floor(),F=oe;if(ye.bindFramebuffer(k.FRAMEBUFFER,H)&&Le.drawBuffers&&W&&ye.drawBuffers(b,H),ye.viewport(T),ye.scissor(N),ye.setScissorTest(F),xe){const Ie=$.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ie.__webglTexture,V)}else if(Ee){const Ie=$.get(b.texture),He=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.__webglTexture,V||0,He)}L=-1},this.readRenderTargetPixels=function(b,U,V,W,H,xe,Ee){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=$.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){ye.bindFramebuffer(k.FRAMEBUFFER,Pe);try{const Ie=b.texture,He=Ie.format,Ue=Ie.type;if(He!==nn&&Se.convert(He)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Fe=Ue===es&&(Te.has("EXT_color_buffer_half_float")||Le.isWebGL2&&Te.has("EXT_color_buffer_float"));if(Ue!==Fn&&Se.convert(Ue)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ue===Nn&&(Le.isWebGL2||Te.has("OES_texture_float")||Te.has("WEBGL_color_buffer_float")))&&!Fe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&V>=0&&V<=b.height-H&&k.readPixels(U,V,W,H,Se.convert(He),Se.convert(Ue),xe)}finally{const Ie=A!==null?$.get(A).__webglFramebuffer:null;ye.bindFramebuffer(k.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(b,U,V=0){const W=Math.pow(2,-V),H=Math.floor(U.image.width*W),xe=Math.floor(U.image.height*W);w.setTexture2D(U,0),k.copyTexSubImage2D(k.TEXTURE_2D,V,0,0,b.x,b.y,H,xe),ye.unbindTexture()},this.copyTextureToTexture=function(b,U,V,W=0){const H=U.image.width,xe=U.image.height,Ee=Se.convert(V.format),Pe=Se.convert(V.type);w.setTexture2D(V,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment),U.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,W,b.x,b.y,H,xe,Ee,Pe,U.image.data):U.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,W,b.x,b.y,U.mipmaps[0].width,U.mipmaps[0].height,Ee,U.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,W,b.x,b.y,Ee,Pe,U.image),W===0&&V.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),ye.unbindTexture()},this.copyTextureToTexture3D=function(b,U,V,W,H=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const xe=b.max.x-b.min.x+1,Ee=b.max.y-b.min.y+1,Pe=b.max.z-b.min.z+1,Ie=Se.convert(W.format),He=Se.convert(W.type);let Ue;if(W.isData3DTexture)w.setTexture3D(W,0),Ue=k.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)w.setTexture2DArray(W,0),Ue=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const Fe=k.getParameter(k.UNPACK_ROW_LENGTH),lt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xt=k.getParameter(k.UNPACK_SKIP_PIXELS),Et=k.getParameter(k.UNPACK_SKIP_ROWS),En=k.getParameter(k.UNPACK_SKIP_IMAGES),rt=V.isCompressedTexture?V.mipmaps[H]:V.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,rt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,rt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,b.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,b.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,b.min.z),V.isDataTexture||V.isData3DTexture?k.texSubImage3D(Ue,H,U.x,U.y,U.z,xe,Ee,Pe,Ie,He,rt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),k.compressedTexSubImage3D(Ue,H,U.x,U.y,U.z,xe,Ee,Pe,Ie,rt.data)):k.texSubImage3D(Ue,H,U.x,U.y,U.z,xe,Ee,Pe,Ie,He,rt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Fe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,lt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Et),k.pixelStorei(k.UNPACK_SKIP_IMAGES,En),H===0&&W.generateMipmaps&&k.generateMipmap(Ue),ye.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){C=0,R=0,A=null,ye.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Yr?"display-p3":"srgb",t.unpackColorSpace=Je.workingColorSpace===Bs?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ut?Jn:Ga}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Jn?ut:Mn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class uu extends oc{}uu.prototype.isWebGL1Renderer=!0;class Zr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new Zr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class du extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}}class ac extends Si{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hl=new v,ul=new v,dl=new ct,Co=new $a,pr=new zs;class fu extends vt{constructor(e=new Mt,t=new ac){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)hl.fromBufferAttribute(t,s-1),ul.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hl.distanceTo(ul);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(s),pr.radius+=r,e.ray.intersectsSphere(pr)===!1)return;dl.copy(s).invert(),Co.copy(e.ray).applyMatrix4(dl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new v,h=new v,f=new v,u=new v,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){const p=Math.max(0,a.start),M=Math.min(g.count,a.start+a.count);for(let x=p,E=M-1;x<E;x+=d){const C=g.getX(x),R=g.getX(x+1);if(l.fromBufferAttribute(m,C),h.fromBufferAttribute(m,R),Co.distanceSqToSegment(l,h,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);const L=e.ray.origin.distanceTo(u);L<e.near||L>e.far||t.push({distance:L,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{const p=Math.max(0,a.start),M=Math.min(m.count,a.start+a.count);for(let x=p,E=M-1;x<E;x+=d){if(l.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Co.distanceSqToSegment(l,h,u,f)>c)continue;u.applyMatrix4(this.matrixWorld);const R=e.ray.origin.distanceTo(u);R<e.near||R>e.far||t.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}const fl=new v,pl=new v;class pu extends fu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fl.fromBufferAttribute(t,s),pl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fl.distanceTo(pl);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cc extends Ht{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new we:new v);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new v,s=[],r=[],a=[],o=new v,c=new ct;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new v)}r[0]=new v,a[0]=new v;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(At(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(At(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lc extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){const n=t||new we,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mu extends lc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function hc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const mr=new v,Po=new hc,Lo=new hc,Do=new hc;class uc extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new v){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),l=mr);const f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Po.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,g,_,m),Lo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,g,_,m),Do.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Po.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Lo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Do.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Po.calc(c),Lo.calc(c),Do.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new v().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ml(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function s0(i,e){const t=1-i;return t*t*e}function r0(i,e){return 2*(1-i)*i*e}function o0(i,e){return i*i*e}function bs(i,e,t,n){return s0(i,e)+r0(i,t)+o0(i,n)}function a0(i,e){const t=1-i;return t*t*t*e}function c0(i,e){const t=1-i;return 3*t*t*i*e}function l0(i,e){return 3*(1-i)*i*i*e}function h0(i,e){return i*i*i*e}function Rs(i,e,t,n,s){return a0(i,e)+c0(i,t)+l0(i,n)+h0(i,s)}class gu extends yn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _u extends yn{constructor(e=new v,t=new v,n=new v,s=new v){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new v){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y),Rs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vu extends yn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends yn{constructor(e=new v,t=new v){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new v){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new v){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Su extends yn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(e,s.x,r.x,a.x),bs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dc extends yn{constructor(e=new v,t=new v,n=new v){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new v){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(bs(e,s.x,r.x,a.x),bs(e,s.y,r.y,a.y),bs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mu extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ml(o,c.x,l.x,h.x,f.x),ml(o,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new we().fromArray(s))}return this}}var u0=Object.freeze({__proto__:null,ArcCurve:mu,CatmullRomCurve3:uc,CubicBezierCurve:gu,CubicBezierCurve3:_u,EllipseCurve:lc,LineCurve:vu,LineCurve3:xu,QuadraticBezierCurve:Su,QuadraticBezierCurve3:dc,SplineCurve:Mu});class Os extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],u=[],d=[];let g=0;const _=[],m=n/2;let p=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function M(){const E=new v,C=new v;let R=0;const A=(t-e)/n;for(let L=0;L<=r;L++){const S=[],T=L/r,N=T*(t-e)+e;for(let F=0;F<=s;F++){const O=F/s,P=O*c+o,I=Math.sin(P),B=Math.cos(P);C.x=N*I,C.y=-T*n+m,C.z=N*B,f.push(C.x,C.y,C.z),E.set(I,A,B).normalize(),u.push(E.x,E.y,E.z),d.push(O,1-T),S.push(g++)}_.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){const T=_[S][L],N=_[S+1][L],F=_[S+1][L+1],O=_[S][L+1];h.push(T,N,O),h.push(N,F,O),R+=6}l.addGroup(p,R,0),p+=R}function x(E){const C=g,R=new we,A=new v;let L=0;const S=E===!0?e:t,T=E===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),g++;const N=g;for(let F=0;F<=s;F++){const P=F/s*c+o,I=Math.cos(P),B=Math.sin(P);A.x=S*B,A.y=m*T,A.z=S*I,f.push(A.x,A.y,A.z),u.push(0,T,0),R.x=I*.5+.5,R.y=B*.5*T+.5,d.push(R.x,R.y),g++}for(let F=0;F<s;F++){const O=C+F,P=N+F;E===!0?h.push(P,P+1,O):h.push(P+1,P,O),L+=3}l.addGroup(p,L,E===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hs extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let f=e;const u=(t-e)/s,d=new v,g=new we;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){const m=_*(n+1);for(let p=0;p<n;p++){const M=p+m,x=M,E=M+n+1,C=M+n+2,R=M+1;o.push(x,E,R),o.push(E,C,R)}}this.setIndex(o),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class yi extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],f=new v,u=new v,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let E=0;p===0&&a===0?E=.5/t:p===n&&c===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){const R=C/t;f.x=-e*Math.cos(s+R*r)*Math.sin(a+x*o),f.y=e*Math.cos(a+x*o),f.z=e*Math.sin(s+R*r)*Math.sin(a+x*o),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(R+E,1-x),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){const x=h[p][M+1],E=h[p][M],C=h[p+1][M],R=h[p+1][M+1];(p!==0||a>0)&&d.push(x,E,R),(p!==n-1||c<Math.PI)&&d.push(E,C,R)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jr extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new v,f=new v,u=new v;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,M=(s+1)*d+g;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class $r extends Mt{constructor(e=new dc(new v(-1,-1,0),new v(-1,1,0),new v(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new v,c=new v,l=new we;let h=new v;const f=[],u=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(u,3)),this.setAttribute("uv",new je(d,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),M(),p()}function m(x){h=e.getPointAt(x/t,h);const E=a.normals[x],C=a.binormals[x];for(let R=0;R<=s;R++){const A=R/s*Math.PI*2,L=Math.sin(A),S=-Math.cos(A);c.x=S*E.x+L*C.x,c.y=S*E.y+L*C.y,c.z=S*E.z+L*C.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let E=1;E<=s;E++){const C=(s+1)*(x-1)+(E-1),R=(s+1)*x+(E-1),A=(s+1)*x+E,L=(s+1)*(x-1)+E;g.push(C,R,L),g.push(R,A,L)}}function M(){for(let x=0;x<=t;x++)for(let E=0;E<=s;E++)l.x=x/t,l.y=E/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new $r(new u0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}let Jr=class extends Si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};class fc extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}class yu extends fc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Io=new ct,gl=new v,_l=new v;class d0{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gl.setFromMatrixPosition(e.matrixWorld),t.position.copy(gl),_l.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_l),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class f0 extends d0{constructor(){super(new ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pc extends fc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new f0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gr);const p0=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ua,AddEquation:Zn,AddOperation:Sh,AdditiveBlending:Ko,AgXToneMapping:wh,AlphaFormat:Ch,AlwaysCompare:Gh,AlwaysDepth:fh,AlwaysStencilFunc:wa,ArcCurve:mu,ArrayCamera:hu,BackSide:kt,BasicDepthPacking:Uh,Box3:rs,BoxGeometry:Mi,BufferAttribute:un,BufferGeometry:Mt,ByteType:bh,Camera:tc,CanvasTexture:cc,CatmullRomCurve3:uc,CineonToneMapping:Eh,ClampToEdgeWrapping:tn,Color:qe,ColorManagement:Je,ConstantAlphaFactor:hh,ConstantColorFactor:ch,CubeCamera:Qh,CubeReflectionMapping:gi,CubeRefractionMapping:_i,CubeTexture:nc,CubeUVReflectionMapping:Fs,CubicBezierCurve:gu,CubicBezierCurve3:_u,CullFaceBack:qo,CullFaceFront:Zl,CullFaceNone:Kl,Curve:yn,CustomBlending:jl,CustomToneMapping:Th,CylinderGeometry:Os,Data3DTexture:Kh,DataArrayTexture:ja,DepthFormat:$n,DepthStencilFormat:vi,DepthTexture:rc,DirectionalLight:pc,DisplayP3ColorSpace:Yr,DoubleSide:zt,DstAlphaFactor:ih,DstColorFactor:rh,EllipseCurve:lc,EqualCompare:kh,EqualDepth:mh,EquirectangularReflectionMapping:Dr,EquirectangularRefractionMapping:Ir,Euler:mt,EventDispatcher:xi,Float32BufferAttribute:je,FloatType:Nn,Fog:Zr,FrontSide:Bn,Frustum:qr,GLSL3:ba,GreaterCompare:Hh,GreaterDepth:_h,GreaterEqualCompare:Wh,GreaterEqualDepth:gh,Group:ys,HalfFloatType:es,HemisphereLight:yu,ImageUtils:Ka,IntType:Fa,KeepStencilOp:ui,Layers:Ja,LessCompare:zh,LessDepth:ph,LessEqualCompare:Ya,LessEqualDepth:Ps,Light:fc,Line:fu,LineBasicMaterial:ac,LineCurve:vu,LineCurve3:xu,LineSegments:pu,LinearDisplayP3ColorSpace:Bs,LinearEncoding:Ga,LinearFilter:Zt,LinearMipmapLinearFilter:Qi,LinearMipmapNearestFilter:Ah,LinearSRGBColorSpace:Mn,LinearToneMapping:Mh,LinearTransfer:Ls,LuminanceAlphaFormat:Lh,LuminanceFormat:Ph,Material:Si,MathUtils:ae,Matrix3:ke,Matrix4:ct,MaxEquation:Jo,Mesh:Lt,MeshBasicMaterial:os,MeshDepthMaterial:au,MeshDistanceMaterial:cu,MeshStandardMaterial:Jr,MinEquation:$o,MirroredRepeatWrapping:Ur,MixOperation:xh,MultiplyBlending:jo,MultiplyOperation:Na,NearestFilter:Pt,NearestMipmapLinearFilter:Mr,NearestMipmapNearestFilter:Qo,NeverCompare:Bh,NeverDepth:dh,NoBlending:Un,NoColorSpace:$t,NoToneMapping:On,NormalBlending:pi,NotEqualCompare:Vh,NotEqualDepth:vh,Object3D:vt,ObjectSpaceNormalMap:Fh,OneFactor:eh,OneMinusConstantAlphaFactor:uh,OneMinusConstantColorFactor:lh,OneMinusDstAlphaFactor:sh,OneMinusDstColorFactor:oh,OneMinusSrcAlphaFactor:Lr,OneMinusSrcColorFactor:nh,OrthographicCamera:ic,P3Primaries:Is,PCFShadowMap:Da,PCFSoftShadowMap:Ia,PMREMGenerator:Ca,PerspectiveCamera:jt,Plane:qn,PlaneGeometry:ks,QuadraticBezierCurve:Su,QuadraticBezierCurve3:dc,Quaternion:zn,RED_GREEN_RGTC2_Format:Ea,RED_RGTC1_Format:Nh,REVISION:Gr,RGBADepthPacking:Oh,RGBAFormat:nn,RGBAIntegerFormat:Va,RGBA_ASTC_10x10_Format:_a,RGBA_ASTC_10x5_Format:pa,RGBA_ASTC_10x6_Format:ma,RGBA_ASTC_10x8_Format:ga,RGBA_ASTC_12x10_Format:va,RGBA_ASTC_12x12_Format:xa,RGBA_ASTC_4x4_Format:oa,RGBA_ASTC_5x4_Format:aa,RGBA_ASTC_5x5_Format:ca,RGBA_ASTC_6x5_Format:la,RGBA_ASTC_6x6_Format:ha,RGBA_ASTC_8x5_Format:ua,RGBA_ASTC_8x6_Format:da,RGBA_ASTC_8x8_Format:fa,RGBA_BPTC_Format:Ar,RGBA_ETC2_EAC_Format:ra,RGBA_PVRTC_2BPPV1_Format:ia,RGBA_PVRTC_4BPPV1_Format:na,RGBA_S3TC_DXT1_Format:Er,RGBA_S3TC_DXT3_Format:Tr,RGBA_S3TC_DXT5_Format:wr,RGB_BPTC_SIGNED_Format:Sa,RGB_BPTC_UNSIGNED_Format:Ma,RGB_ETC1_Format:Wa,RGB_ETC2_Format:sa,RGB_PVRTC_2BPPV1_Format:ta,RGB_PVRTC_4BPPV1_Format:ea,RGB_S3TC_DXT1_Format:yr,RGFormat:Ih,RGIntegerFormat:Ha,Ray:$a,Rec709Primaries:Ds,RedFormat:Dh,RedIntegerFormat:ka,ReinhardToneMapping:yh,RenderTarget:qh,RepeatWrapping:Nr,ReverseSubtractEquation:Jl,RingGeometry:Hs,SIGNED_RED_GREEN_RGTC2_Format:Ta,SIGNED_RED_RGTC1_Format:ya,SRGBColorSpace:ut,SRGBTransfer:it,Scene:du,ShaderChunk:Be,ShaderLib:ln,ShaderMaterial:ni,ShortType:Rh,Source:Za,Sphere:zs,SphereGeometry:yi,SplineCurve:Mu,SrcAlphaFactor:Pr,SrcAlphaSaturateFactor:ah,SrcColorFactor:th,StaticDrawUsage:Aa,SubtractEquation:$l,SubtractiveBlending:Zo,TangentSpaceNormalMap:Xa,Texture:Ht,TorusGeometry:jr,Triangle:en,TubeGeometry:$r,UVMapping:Oa,Uint16BufferAttribute:Qa,Uint32BufferAttribute:ec,UniformsLib:he,UniformsUtils:Jh,UnsignedByteType:Fn,UnsignedInt248Type:jn,UnsignedIntType:In,UnsignedShort4444Type:Ba,UnsignedShort5551Type:za,UnsignedShortType:Xr,VSMShadowMap:mn,Vector2:we,Vector3:v,Vector4:_t,WebGL1Renderer:uu,WebGLCoordinateSystem:xn,WebGLCubeRenderTarget:eu,WebGLRenderTarget:ti,WebGLRenderer:oc,WebGLUtils:lu,WebGPUCoordinateSystem:Ns,ZeroFactor:Ql,_SRGBAFormat:Or,createCanvasElement:Yh,sRGBEncoding:Jn},Symbol.toStringTag,{value:"Module"})),q=Object.freeze({LENGTH:9.75,HALF_LENGTH:4.875,FRONT_WALL_Z:-4.875,BACK_WALL_Z:4.875,WIDTH:6.4,HALF_WIDTH:3.2,LEFT_WALL_X:-3.2,RIGHT_WALL_X:3.2,FRONT_WALL_OUT_Y:4.57,BACK_WALL_OUT_Y:2.13,SERVICE_LINE_Y:1.78,TIN_HEIGHT_Y:.48,SHORT_LINE_Z:.565,SERVICE_BOX_SIZE:1.6,T_INTERSECTION:Object.freeze({x:0,y:0,z:.565}),T_POS:Object.freeze({x:0,y:0,z:.92}),LINE_WIDTH:.05,BALL_RADIUS:.02});function m0(i){const e=ae.clamp((i-q.FRONT_WALL_Z)/q.LENGTH,0,1);return ae.lerp(q.FRONT_WALL_OUT_Y,q.BACK_WALL_OUT_Y,e)}class No{static evaluateWallFloorNick(e,t={}){const n=t.ballPhysics||{},s=q.BALL_RADIUS*1.65,r=Number(n.nickToleranceMeters??.048),a=Number(n.nickVerticalEnergyLoss??.91),o=Number(n.nickLateralRollBoost??1.18),c=Math.abs(e.pos.x),l=Math.max(0,q.HALF_WIDTH-s-c),h=Math.max(0,e.pos.y-s),f=Math.max(0,e.pos.z-(q.FRONT_WALL_Z+s)),u=Math.hypot(l,h),d=e.pos.x<0&&e.vel.x<-.35||e.pos.x>0&&e.vel.x>.35||l<=r*.65,g=e.vel.y<-.35;if(e.hitFrontWallThisShot&&u<=r&&g&&d){const _=1-u/Math.max(.005,r),m=_>=.32,p=e.pos.x>=0?1:-1,M=Math.max(.02,(1-a)*(1-_*.75)),x=Math.hypot(e.vel.x,e.vel.z);e.pos.y=s+.002,e.pos.x=p*(q.HALF_WIDTH-s-.004);const E=Math.min(.28,Math.abs(e.vel.y)*M),C=-p*Math.max(1.6,Math.abs(e.vel.x)*.74*o),R=e.vel.z*.82;return e.vel.set(C,E,R),e.spin.set(0,0,p*28),{triggered:!0,quality:m?"ROLLOUT_NICK":"CLING_NICK",precision:_,corner:f<1.85?"FRONT_CORNER_NICK":"SIDE_NICK",incomingSpeedMps:x,reboundApexEstimateMeters:E*E/(2*(n.gravity||9.81))}}return{triggered:!1,quality:"NONE",precision:0}}static evaluateFrontCornerJunction(e,t={}){const n=t.ballPhysics||{},s=Number(n.cornerBevelMeters??.055),r=q.BALL_RADIUS*1.65,a=Math.abs(e.pos.z-(q.FRONT_WALL_Z+r)),o=Math.abs(q.HALF_WIDTH-r-Math.abs(e.pos.x));return a<=s&&o<=s&&e.pos.y>(t.rulesAndView?.tinHeightMeters??.48)?(e.vel.multiplyScalar(.86),{triggered:!0,distFront:a,distSide:o}):{triggered:!1}}static getNickLabScenario(e="demo_a_kill"){switch(e){case"demo_a_kill":return{id:"demo_a_kill",title:"Demo A — Spectacular Volley Kill",subtitle:"High-speed flat kill catching the front-left nick after front wall impact",hitter:"opponent",shotType:"KILL",cutAngleDeg:3,pos:new v(-.55,1.38,-.35),vel:new v(-7.28,-1.55,-24.2),spin:new v(8,-6,0)};case"demo_b_soft_drop":return{id:"demo_b_soft_drop",title:"Demo B — Impossible Gentle Drop",subtitle:"Disguised open-face (+36° cut) soft drop floating into the front-left nick",hitter:"opponent",shotType:"DISGUISED_DROP",cutAngleDeg:36,pos:new v(-.55,1.12,-.35),vel:new v(-3.85,1.48,-10.35),spin:new v(-24,-8,0)};case"tight_rail":return{id:"tight_rail",title:"Deep Dying Length (Tight Rail)",subtitle:"Straight drive hugging the left wall whose second bounce dies before the back glass",hitter:"player",shotType:"DRIVE",cutAngleDeg:4,pos:new v(-2.45,.95,1.25),vel:new v(-.92,3.35,-21.8),spin:new v(10,0,0)};case"two_wall_boast":return{id:"two_wall_boast",title:"Attacking Side-Front-Nick Boast",subtitle:"Angled off the right side wall onto the front wall and rolling dead in the opposite left nick",hitter:"player",shotType:"BOAST",cutAngleDeg:24,pos:new v(1.65,.88,1.85),vel:new v(24.15,.94,-23.77),spin:new v(-12,14,0)};case"off_back_wall_drive":return{id:"off_back_wall_drive",title:"Deep Drive → Off-Back-Wall Rising Return",subtitle:"Bounces once on floor, hits Back Glass (+Z=4.875m), and pops forward & upward for a rising strike",hitter:"opponent",shotType:"DRIVE",cutAngleDeg:2,pos:new v(-2.35,.95,1.15),vel:new v(-.75,3.65,-24.6),spin:new v(14,0,0)};case"back_wall_boast":return{id:"back_wall_boast",title:"Back-Wall Recovery Boast",subtitle:"Struck into the rear glass wall (+Z) & side wall when trapped at the back to reach the front wall",hitter:"player",shotType:"BACK_WALL_BOAST",cutAngleDeg:28,pos:new v(-2.35,.85,3.55),vel:new v(-6.8,5.15,33.5),spin:new v(-14,-8,0)};case"skills_serve":return{id:"skills_serve",title:"Skills — Lob Serve",subtitle:"Arcing serve off the front wall dropping into the opposite left service quarter",hitter:"opponent",shotType:"SERVE",cutAngleDeg:8,pos:new v(1.85,2.05,1.5),vel:new v(-6.8,.9,-16.5),spin:new v(6,0,0)};case"skills_crosscourt_drive":return{id:"skills_crosscourt_drive",title:"Skills — Cross-Court Drive",subtitle:"Diagonal drive running the full width of the court into deep left territory",hitter:"opponent",shotType:"DRIVE",cutAngleDeg:6,pos:new v(1.55,1.05,1.4),vel:new v(-12.8,1.6,-21),spin:new v(4,0,0)};case"skills_lob":return{id:"skills_lob",title:"Skills — Defensive Lob",subtitle:"High-arcing lob over the opponent dying in the deep back quarter",hitter:"opponent",shotType:"LOB",cutAngleDeg:12,pos:new v(-1.9,1.25,2.9),vel:new v(2.6,8.2,-12.6),spin:new v(-16,0,0)};case"skills_nick_finish":return{id:"skills_nick_finish",title:"Skills — Nick Finish",subtitle:"Low flat kill into the front-right side-wall/floor nick junction",hitter:"opponent",shotType:"KILL",cutAngleDeg:4,pos:new v(.6,.85,1),vel:new v(5.9,-.6,-25),spin:new v(2,-4,0)};default:return this.getNickLabScenario("demo_a_kill")}}}const vl=new v,ms={sitUpBaseMps:1.9,rollCheck:.4,hotSpeedMps:6,hotLossPerMps:.05,minCorScale:.75};class zr{static stepBallPhysics(e,t,n,s,r={}){if(!e||!e.inPlay)return[];const a=n.ballPhysics||{},o=n.rulesAndView||{},c=s?s.getTemperatureBounceFactor(n):Math.max(.76,Math.min(1.18,1+((a.ballTemperatureC??36)-36)*.011)),l=Number(a.gravity??9.81),h=Number(a.airDrag??.018),f=Number(a.magnusSpinCoupling??.012),u=Number(a.surfaceFriction??.8),d=Number(a.spinSurfaceBite??.024),g=Number(o.tinHeightMeters??q.TIN_HEIGHT_Y),_=q.BALL_RADIUS*1.65,m=4,p=t/m,M=[];e.timeSinceHitSec=Number(e.timeSinceHitSec||0)+t;for(let x=0;x<m;x++){const E=e.vel.length(),C=Math.max(0,1-h*E*p);e.vel.multiplyScalar(C),e.vel.y-=(l+e.spin.x*f*8.5)*p,e.vel.x+=e.spin.y*f*6*p,vl.copy(e.vel).multiplyScalar(p),e.pos.add(vl);const R=q.FRONT_WALL_Z+_;if(e.pos.z<=R&&e.vel.z<0){const S=e.pos.clone();S.z=q.FRONT_WALL_Z;const T=Math.abs(e.vel.z),N=e.pos.y<=g+_*.5,F=e.pos.y>=q.FRONT_WALL_OUT_Y;e.pos.z=R+.002;const O=Math.min(.88,ae.lerp(.88,.66,ae.clamp((T-13)/15,0,1))*c);e.vel.z=-e.vel.z*(N?.32:O),e.vel.x*=u,e.vel.y=e.vel.y*u+e.spin.x*d,e.spin.multiplyScalar(.68),e.hitFrontWallThisShot=!N&&!F,e.wallHitCountThisShot=(e.wallHitCountThisShot||0)+1,No.evaluateFrontCornerJunction(e,n);const P={surface:N?"tin":"front_wall",pos:S,speed:T,isTin:N,isOut:F,isNick:!1};M.push(P),r.onCollision&&r.onCollision(P)}const A=q.HALF_WIDTH-_;if(Math.abs(e.pos.x)>=A){const S=e.pos.x>0;if(S&&e.vel.x>0||!S&&e.vel.x<0){const T=e.pos.clone();T.x=S?q.RIGHT_WALL_X:q.LEFT_WALL_X;const N=Math.abs(e.vel.x),F=m0(e.pos.z),O=e.pos.y>=F,P=No.evaluateWallFloorNick(e,n);if(P.triggered){e.bounceCountOnFloor=(e.bounceCountOnFloor||0)+1,e.lastBounceWasNick=!0;const X={surface:"nick",pos:T,speed:N,isTin:!1,isOut:!1,isNick:!0,nickData:P};M.push(X),r.onCollision&&r.onCollision(X);continue}e.pos.x=(S?1:-1)*(A-.002);const I=Math.min(.86,(a.sideWallRestitution??.66)*c);e.vel.x=-e.vel.x*I,e.vel.z*=u,e.vel.y*=u,e.spin.multiplyScalar(.75),e.wallHitCountThisShot=(e.wallHitCountThisShot||0)+1;const B={surface:S?"side_wall_right":"side_wall_left",pos:T,speed:N,isTin:!1,isOut:O,isNick:!1};M.push(B),r.onCollision&&r.onCollision(B)}}const L=q.BACK_WALL_Z-_;if(e.pos.z>=L&&e.vel.z>0){const S=e.pos.clone();S.z=q.BACK_WALL_Z;const T=Math.abs(e.vel.z),N=e.pos.y>=q.BACK_WALL_OUT_Y;e.pos.z=L-.002;const F=ae.clamp(1-Math.max(0,T-ms.hotSpeedMps)*ms.hotLossPerMps,ms.minCorScale,1),O=Math.min(.86,(a.backWallRestitution??.64)*c*F);e.vel.z=-e.vel.z*O,e.vel.x*=u;const P=Number(a.backWallSitUpLift??1.05);if((e.bounceCountOnFloor||0)===1&&!N&&P>0){const B=Math.max(0,e.spin.x),X=(ms.sitUpBaseMps+Math.min(.9,T*.08+B*.03))*P*c;e.vel.y=Math.max(e.vel.y*u,X),e.vel.z*=ms.rollCheck}else e.vel.y*=u*.92;e.spin.multiplyScalar(.72),e.hitBackWallThisShot=!N,e.wallHitCountThisShot=(e.wallHitCountThisShot||0)+1;const I={surface:"back_wall",pos:S,speed:T,isTin:!1,isOut:N,isNick:!1};M.push(I),r.onCollision&&r.onCollision(I)}if(e.pos.y<=_&&e.vel.y<0){const S=e.pos.clone();S.y=0;const T=Math.abs(e.vel.y),N=No.evaluateWallFloorNick(e,n);if(N.triggered){e.bounceCountOnFloor=(e.bounceCountOnFloor||0)+1,e.lastBounceWasNick=!0;const I={surface:"nick",pos:S,speed:T,isTin:!1,isOut:!1,isNick:!0,nickData:N};M.push(I),r.onCollision&&r.onCollision(I);continue}e.pos.y=_;const F=Math.min(.82,(a.floorRestitution??.56)*c),O=e.spin.x<0?.84:.94;e.vel.y=-e.vel.y*F,e.vel.x*=u,e.vel.z*=u*O,e.vel.z>3&&e.spin.x>=-4?e.spin.x=Math.max(e.spin.x*.75,Math.min(20,e.vel.z*1.05)):e.spin.multiplyScalar(.65),e.bounceCountOnFloor=(e.bounceCountOnFloor||0)+1;const P={surface:"floor",pos:S,speed:T,isTin:!1,isOut:!1,isNick:!1,bounceNumber:e.bounceCountOnFloor};M.push(P),r.onCollision&&r.onCollision(P)}}return M}static simulateTrajectory(e,t,n=null,{maxTimeSec:s=2.8,dt:r=1/120}={}){const a={pos:e.pos.clone(),vel:e.vel.clone(),spin:e.spin?e.spin.clone():new v,inPlay:!0,hitFrontWallThisShot:!!e.hitFrontWallThisShot,hitBackWallThisShot:!!e.hitBackWallThisShot,bounceCountOnFloor:Number(e.bounceCountOnFloor||0),wallHitCountThisShot:Number(e.wallHitCountThisShot||0),lastBounceWasNick:!1},o=[],c=[];let l=null,h=null,f=null,u=!1,d=null,g=0,_=!1,m=null;const p=Math.floor(s/r);for(let x=0;x<p;x++){const E=x*r;if(this.stepBallPhysics(a,r,t,n,{onCollision:C=>{c.push({t:E,...C}),C.isNick?(_=!0,m=C.nickData,l||(l=C.pos.clone())):C.surface==="back_wall"&&!C.isOut?(f||(f=C.pos.clone()),a.bounceCountOnFloor<=1&&(u=!0)):C.surface==="floor"&&(C.bounceNumber===1&&!l?l=C.pos.clone():C.bounceNumber===2&&!h&&(h=C.pos.clone()))}}),a.bounceCountOnFloor===1&&a.pos.y>g&&(g=a.pos.y),u&&a.hitBackWallThisShot&&a.bounceCountOnFloor<=1&&a.vel.z<0){const C=q.BACK_WALL_Z-a.pos.z;(!d||C>=.35&&C<=1.2&&a.vel.y>=-.6&&a.pos.y>=d.y)&&(d=a.pos.clone())}if(x%2===0&&o.push({t:E,pos:a.pos.clone(),vel:a.vel.clone(),bounceCount:a.bounceCountOnFloor,hitBackWall:!!a.hitBackWallThisShot}),a.bounceCountOnFloor>=2&&o.length>20)break}const M=u&&d?d.clone():l?l.clone():o.length>0?o[o.length-1].pos.clone():e.pos.clone();return{samples:o,events:c,firstFloorBouncePos:l,secondFloorBouncePos:h,backWallImpactPos:f,willHitBackWallBeforeSecondBounce:u,optimalBackWallStrikePos:d,optimalInterceptPos:M,maxBounceHeightAfterFirst:g,nickTriggered:_,nickInfo:m,finalPos:a.pos.clone()}}}function kr(i,e,t,n){if(!t)return!0;const s=e.x-i.x,r=e.z-i.z,a=ae.clamp(((t.x-i.x)*s+(t.z-i.z)*r)/(s*s+r*r||1),0,1);return Math.hypot(t.x-i.x-a*s,t.z-i.z-a*r)>=n}function Eu(i,e,t=0){const n=Math.sign(i.x||1),s=Math.abs(Number(t))>.25;let r=s?Math.sign(t):Math.sign(e?.x||0)===n?-n:n;const a=new v(r*2.55,.85,q.FRONT_WALL_Z);return!kr(i,a,e,.55)&&(s||(r=-r,a.x=r*2.55,!kr(i,a,e,.55)))?null:r}function mc({actor:i,opponent:e,ball:t,predictedTrajectory:n,params:s={},requestedShot:r={}}){if(!i||!t?.inPlay||t.lastHitter===i.role||t.bounceCountOnFloor!==0)return null;const a=s.movementAndAI||{},o=Math.min(Number(a.playerMaxSpeedMps??6.8),i.maxSpeed||1/0),c=Number(a.playerAccelerationMps2??18.5),l=Number(t.timeSinceHitSec||0),h=t.hitFrontWallThisShot?-1/0:n?.events?.find(d=>d.surface==="front_wall"&&!d.isOut&&!d.isTin)?.t;if(h===void 0)return null;const f=Number(r.maxWaitSec??.75),u=Number(r.reactionSec||0);for(const d of n?.samples||[]){const g=d.t-l,_=d.pos;if(g<.045||g>f||d.t<h||d.bounceCount!==0||_.y<.28||_.y>Number(s.shotMechanics?.contactHeightReachMeters??2.15))continue;const m=g-u-.07;if(m<0)continue;const p=_.x-i.pos.x,M=_.z-i.pos.z,x=Math.hypot(p,M),E=Math.max(0,((i.vel?.x||0)*p+(i.vel?.z||0)*M)/(x||1)),C=Math.min(m,Math.max(0,o-E)/c),R=E*C+.5*c*C*C+o*(m-C);if(x>R+.88)continue;const A=new v(ae.clamp(_.x-Math.sign(_.x||1)*.38,-2.78,2.78),0,ae.clamp(_.z+.12,-3.9,4.45));if(!kr(i.pos,A,e?.pos,.65)||!kr(A,_,e?.pos,.68))continue;const L=Eu(_,e?.pos,r.dirX);if(L===null)continue;const S=new v(L*2.55,.85,q.FRONT_WALL_Z),T=e?.pos?Math.hypot(e.pos.x-S.x,e.pos.z-S.z):0,N=.45+Math.abs(_.z-S.z)/14,F=T>Math.max(4.2,4.8*(N+.2)),O=r.shotType||(F?"drop":"topspin");return{contactTimeSec:g,contactPos:_.clone(),targetPos:A,shotType:O,targetCornerSign:L}}return null}const Hi=new v;class Ft{static getTRecoveryPosition(e={},t="player"){const n=e.movementAndAI||{},s=Number(n.tTargetX??q.T_POS.x),r=Number(n.tTargetZ??q.T_POS.z),a=t==="player"?-.18:.18,o=t==="player"?.08:-.08;return new v(s+a,0,r+o)}static _estimateContactTimeSec(e,t,n){if(n?.hitBackWallThisShot&&n.vel?.z<0){const r=Math.hypot(t.x-n.pos.x,t.z-n.pos.z),a=Math.max(.6,Math.hypot(n.vel.x,n.vel.z));return r/a}const s=e?.samples;if(s?.length){const r=Math.max(0,Number(n?.timeSinceHitSec)||0);let a=r,o=1/0;for(const c of s){if(c.t<r||c.bounceCount>=2)continue;const l=Math.hypot(c.pos.x-t.x,c.pos.z-t.z);l<o&&(o=l,a=c.t)}return Math.max(0,a-r)}return 0}static remainingBounceContact(e,t){const n=Math.max(0,Number(t?.timeSinceHitSec)||0);return e?.samples?.find(r=>r.t>=n&&r.bounceCount===1&&r.pos.y>=.12&&r.pos.y<=1.32)?.pos||t.pos}static _applyTimedArrival(e,t,n,s={}){const r=s.movementAndAI||{},a=Math.min(Number(r.playerMaxSpeedMps??6.8),e.maxSpeed||1/0),o=e.targetPos.x-e.pos.x,c=e.targetPos.z-e.pos.z,l=Math.hypot(o,c);if(l<.02)return;const h=l/Math.max(1,a),f=n-.1,u=f>0?h/f:1;if(u<1){const _=Math.max(.16,u),m=(1-_)*.35,p=q.T_POS.x-e.pos.x,M=q.T_POS.z-e.pos.z,x=Math.hypot(p,M)||1;e.targetPos.set(e.pos.x+o*_+p/x*m,0,e.pos.z+c*_+M/x*m),e._stagedApproach=!0}else e._stagedApproach=!1;const d=ae.clamp(1-n/.55,0,1),g=e.handedness==="left"?1:-1;e.strokeWindupYaw=.42*d*d*g}static updatePlayerRallyTarget({player:e,opponent:t,ball:n,keysDown:s,poseLungeOffset:r,params:a,interceptPoint:o,predictedTrajectory:c,requestedShot:l={}}){const f=(a.movementAndAI||{}).autoTReturn!==!1;e.strokeWindupYaw=0;let u=0,d=0;if(s&&((s.has("KeyA")||s.has("ArrowLeft"))&&(u-=1),(s.has("KeyD")||s.has("ArrowRight"))&&(u+=1),(s.has("KeyW")||s.has("ArrowUp"))&&(d-=1),(s.has("KeyS")||s.has("ArrowDown"))&&(d+=1)),u!==0||d!==0){const _=Math.hypot(u,d)||1;e.targetPos.set(ae.clamp(e.pos.x+u/_*1.4,-2.78,2.78),0,ae.clamp(e.pos.z+d/_*1.4,-4.1,4.48));return}if(r&&r.active){const _=this.getTRecoveryPosition(a,"player");e.targetPos.set(ae.clamp(_.x+r.x*2.6,-2.78,2.78),0,ae.clamp(_.z+r.z*2.5,-3.8,4.42));return}if(n&&n.inPlay&&n.lastHitter==="opponent"){if(f){const _=mc({actor:e,opponent:t,ball:n,predictedTrajectory:c,params:a,requestedShot:l});if(_){e.targetPos.copy(_.targetPos);return}const m=!!(c?.willHitBackWallBeforeSecondBounce&&c?.optimalBackWallStrikePos);let p=o||n.pos;n.hitBackWallThisShot&&n.vel.z<0?p=n.pos:m?p=c.optimalBackWallStrikePos:p=this.remainingBounceContact(c,n);const M=p.x>=0?-.42:.42,x=m||n.hitBackWallThisShot?.12:.18;e.targetPos.set(ae.clamp(p.x+M,-2.78,2.78),0,ae.clamp(p.z+x,-4.1,4.46));const E=Ft._estimateContactTimeSec(c,p,n);Ft._applyTimedArrival(e,p,E,a)}return}if(n&&n.inPlay&&n.lastHitter==="player")if(f){const _=this.getTRecoveryPosition(a,"player"),m=n.pos.x>=0?-1:1;e.targetPos.set(ae.clamp(_.x+m*.55,-2.4,2.4),0,ae.clamp(_.z+.22,-4.1,4.46))}else e.targetPos.copy(e.pos)}static stepActorLocomotion(e,t,n,s={},r=!1){const a=s.movementAndAI||{},o=Number(a.playerMaxSpeedMps??6.8),c=Number(a.playerAccelerationMps2??18.5),l=r?Number(a.tRecoverySpeedScale??.86):1,h=Math.min(o,e.maxSpeed||o)*l,f=e.strokeMotion?.phase==="swing"&&e.strokeMotion.stepTargetWorld?e.strokeMotion.stepTargetWorld:e.targetPos,u=f.x-e.pos.x,d=f.z-e.pos.z,g=Math.hypot(u,d);if(g>.04){const L=Math.min(1,g/.55),S=h*L;Hi.set(u/g*S,0,d/g*S)}else Hi.set(0,0,0);const _=Hi.x-e.vel.x,m=Hi.z-e.vel.z,p=Math.hypot(_,m),M=c*n;if(p>M&&p>1e-5?(e.vel.x+=_/p*M,e.vel.z+=m/p*M):(e.vel.x=Hi.x,e.vel.z=Hi.z),t&&t!==e){const L=e.pos.x-t.pos.x,S=e.pos.z-t.pos.z,T=Math.hypot(L,S),N=.62;if(T>.001&&T<N){const F=(N-T)*3.2*n;e.pos.x+=L/T*F,e.pos.z+=S/T*F}}e.pos.x+=e.vel.x*n,e.pos.z+=e.vel.z*n;const x=.4,E=.34;e.pos.x=ae.clamp(e.pos.x,q.LEFT_WALL_X+x,q.RIGHT_WALL_X-x),e.pos.z=ae.clamp(e.pos.z,q.FRONT_WALL_Z+.65,q.BACK_WALL_Z-E);const C=Math.hypot(e.vel.x,e.vel.z);C>.12&&(e.stridePhase=(e.stridePhase||0)+C*n*4.4);let R=Math.PI+ae.clamp(-e.vel.x*.06,-.35,.35),A=1-Math.exp(-10*n);if(e.swingTimer>0&&e.swingDuration>0){const L=1-e.swingTimer/e.swingDuration,S=e.swingType==="backhand"?.45:e.swingType==="smash"?.3:-.45,T=ae.smoothstep(L,.3,.82);R=Math.PI+S*(1-T)+-S*.18*T,A=1-Math.exp(-(10+30*T)*n)}else e.strokeWindupYaw&&(R+=e.strokeWindupYaw,A=1-Math.exp(-7*n));e.root.rotation.set(0,e.strokeMotion&&e.strokeMotion.phase!=="idle"?e.strokeMotion.yawRad:ae.lerp(e.root.rotation.y,R,A),0),e.root.position.copy(e.pos)}}const Vi=new v(-.36,.9,.16),Cn=new mt(.36,-.22,.48,"XYZ"),gs=new v(.33,.82,.14);new v(.36,.89,.16);new v(.3,.93,.18);const g0=new v(0,.345,0),_0=new v(0,.545,0),v0=new v(0,.755,0),xl=new v(0,0,1),x0=new v(0,.42,.08),S0=new v(0,.66,.12),M0=new v(0,.92,.16),Sl=new v,y0=new v,Ml=new v;new v;new v;const gr=new ke;function Xe(i,e,t){return Math.max(e,Math.min(t,i))}function Wi(i){const e=Xe(i,0,1);return e*e*e*(e*(e*6-15)+10)}function Uo(i,e,t,n,s){const r=Xe(s,0,1),a=1-r,o=a*a,c=2*a*r,l=r*r;return i.set(e.x*o+t.x*c+n.x*l,e.y*o+t.y*c+n.y*l,e.z*o+t.z*c+n.z*l),i}function E0(i,e=!1){if(e)return"serve";const t=String(i||"topspin").trim().toLowerCase();return t==="serve"?"serve":t==="slice"||t==="cut"||t==="backspin"?"slice":t==="lob"||t==="scoop"?"lob":t==="smash"||t==="power"||t==="overhead"?"smash":t==="flat"||t==="drive"?"flat":"topspin"}function T0(i,e="topspin",t=!1){if(t||e==="serve"||e==="smash"){const s=String(i||"").trim().toLowerCase();return s==="forehand"||s==="backhand"?e==="serve"?"overhead":s:"overhead"}const n=String(i||"forehand").trim().toLowerCase();return n==="backhand"||n==="left"||n==="bh"?"backhand":n==="overhead"||n==="smash"||n==="serve"?"overhead":"forehand"}function w0(i){const e=String(i||"sweet").trim().toLowerCase();return e.includes("early")?"early":e.includes("late")?"late":"sweet"}const Rr={topspin:{forehand:{baseDuration:.33,peakSpeedBase:23.5,windupPos:new v(-.48,.66,-.22),apexPos:new v(-.54,.84,.24),contactPos:new v(-.44,.98,.48),carryPos:new v(-.04,1.22,.5),followPos:new v(.36,1.32,.28),windupRot:new v(-.48,-.68,.68),lagRot:new v(-.62,-.82,.82),contactRot:new v(.42,.24,.68),followRot:new v(.86,1.18,-.82),offHandWindup:new v(.3,.96,.32),offHandContact:new v(.36,1.02,.24),offHandFollow:new v(.34,1.18,.2),arcRot:new mt(-Math.PI*.32,-.28,.22,"XYZ")},backhand:{baseDuration:.33,peakSpeedBase:23.2,windupPos:new v(.48,.68,-.2),apexPos:new v(.54,.84,.24),contactPos:new v(.44,.98,.48),carryPos:new v(.04,1.2,.5),followPos:new v(-.44,1.28,.3),windupRot:new v(-.48,.68,-.68),lagRot:new v(-.62,.82,-.82),contactRot:new v(.42,-.24,-.68),followRot:new v(.86,-1.18,.82),offHandWindup:new v(.42,.72,-.16),offHandContact:new v(.38,.98,.44),offHandFollow:new v(.44,1.04,-.18),arcRot:new mt(-Math.PI*.32,.28,-.22,"XYZ")}},slice:{forehand:{baseDuration:.35,peakSpeedBase:21.5,windupPos:new v(-.46,1.28,-.18),apexPos:new v(-.5,1.08,.2),contactPos:new v(-.42,.9,.46),carryPos:new v(-.04,.78,.44),followPos:new v(.32,.72,.36),windupRot:new v(-.65,-.56,.62),lagRot:new v(-.74,-.68,.72),contactRot:new v(-.36,.22,.66),followRot:new v(-.18,1.02,-.72),offHandWindup:new v(.3,1.06,.24),offHandContact:new v(.38,.92,.14),offHandFollow:new v(.42,.84,.04),arcRot:new mt(-Math.PI*.44,-.14,-.24,"XYZ")},backhand:{baseDuration:.35,peakSpeedBase:21.5,windupPos:new v(.46,1.28,-.18),apexPos:new v(.5,1.08,.2),contactPos:new v(.42,.9,.46),carryPos:new v(.04,.78,.44),followPos:new v(-.44,.72,.36),windupRot:new v(-.65,.56,-.62),lagRot:new v(-.74,.68,-.72),contactRot:new v(-.36,-.22,-.66),followRot:new v(-.18,-1.04,.72),offHandWindup:new v(.4,1.22,-.14),offHandContact:new v(.38,.96,.28),offHandFollow:new v(.46,.88,-.22),arcRot:new mt(-Math.PI*.44,.14,.24,"XYZ")}},flat:{forehand:{baseDuration:.28,peakSpeedBase:30.5,windupPos:new v(-.52,.96,-.24),apexPos:new v(-.56,.98,.24),contactPos:new v(-.46,1,.52),carryPos:new v(-.04,1.04,.48),followPos:new v(.36,1.06,.32),windupRot:new v(-.32,-.76,.66),lagRot:new v(-.46,-.94,.78),contactRot:new v(.48,.3,.7),followRot:new v(.82,1.28,-.78),offHandWindup:new v(.32,1.02,.34),offHandContact:new v(.4,.98,.22),offHandFollow:new v(.36,1.04,.2),arcRot:new mt(-Math.PI*.46,-.12,.12,"XYZ")},backhand:{baseDuration:.28,peakSpeedBase:30.2,windupPos:new v(.52,.96,-.24),apexPos:new v(.56,.98,.24),contactPos:new v(.46,1,.52),carryPos:new v(.04,1.04,.48),followPos:new v(-.46,1.06,.34),windupRot:new v(-.32,.76,-.66),lagRot:new v(-.46,.94,-.78),contactRot:new v(.48,-.3,-.7),followRot:new v(.82,-1.28,.78),offHandWindup:new v(.44,.94,-.18),offHandContact:new v(.4,.98,.44),offHandFollow:new v(.46,1.02,-.18),arcRot:new mt(-Math.PI*.46,.12,-.12,"XYZ")},overhead:{baseDuration:.28,peakSpeedBase:32.5,windupPos:new v(-.28,1.52,-.18),apexPos:new v(-.32,1.58,.18),contactPos:new v(-.3,1.48,.42),carryPos:new v(-.06,1.16,.44),followPos:new v(.26,.86,.32),windupRot:new v(-.88,-.34,.42),lagRot:new v(-1.05,-.44,.52),contactRot:new v(.28,.16,.28),followRot:new v(.92,.68,-.58),offHandWindup:new v(.22,1.42,.34),offHandContact:new v(.34,1.06,.24),offHandFollow:new v(.38,.82,.12),arcRot:new mt(-Math.PI*.18,-.32,.42,"XYZ")}},smash:{overhead:{baseDuration:.28,peakSpeedBase:33,windupPos:new v(-.28,1.52,-.18),apexPos:new v(-.32,1.58,.18),contactPos:new v(-.3,1.48,.42),carryPos:new v(-.06,1.16,.44),followPos:new v(.26,.86,.32),windupRot:new v(-.88,-.34,.42),lagRot:new v(-1.05,-.44,.52),contactRot:new v(.28,.16,.28),followRot:new v(.92,.68,-.58),offHandWindup:new v(.22,1.42,.34),offHandContact:new v(.34,1.06,.24),offHandFollow:new v(.38,.82,.12),arcRot:new mt(-Math.PI*.18,-.32,.42,"XYZ")},forehand:{baseDuration:.28,peakSpeedBase:31.2,windupPos:new v(-.46,1.36,-.2),apexPos:new v(-.5,1.28,.22),contactPos:new v(-.42,1.16,.5),carryPos:new v(-.02,.88,.44),followPos:new v(.32,.66,.3),windupRot:new v(-.76,-.58,.56),lagRot:new v(-.94,-.72,.68),contactRot:new v(.54,.28,.58),followRot:new v(1.18,1.04,-.72),offHandWindup:new v(.26,1.32,.32),offHandContact:new v(.38,.98,.22),offHandFollow:new v(.4,.78,.12),arcRot:new mt(-Math.PI*.24,-.26,.34,"XYZ")},backhand:{baseDuration:.28,peakSpeedBase:30.8,windupPos:new v(.46,1.36,-.2),apexPos:new v(.5,1.28,.22),contactPos:new v(.42,1.16,.5),carryPos:new v(.02,.88,.44),followPos:new v(-.44,.66,.32),windupRot:new v(-.76,.58,-.56),lagRot:new v(-.94,.72,-.68),contactRot:new v(.54,-.28,-.58),followRot:new v(1.18,-1.04,.72),offHandWindup:new v(.4,1.28,-.14),offHandContact:new v(.38,1.1,.42),offHandFollow:new v(.44,.84,-.18),arcRot:new mt(-Math.PI*.24,.26,-.34,"XYZ")}},lob:{forehand:{baseDuration:.38,peakSpeedBase:19.8,windupPos:new v(-.44,.52,-.18),apexPos:new v(-.48,.68,.22),contactPos:new v(-.4,.88,.46),carryPos:new v(-.04,1.26,.46),followPos:new v(.28,1.48,.34),windupRot:new v(-.78,-.46,.68),lagRot:new v(-.92,-.58,.82),contactRot:new v(-.42,.18,.64),followRot:new v(.36,.84,-.62),offHandWindup:new v(.32,.78,.26),offHandContact:new v(.38,1.02,.28),offHandFollow:new v(.34,1.32,.22),arcRot:new mt(-Math.PI*.22,-.36,.38,"XYZ")},backhand:{baseDuration:.38,peakSpeedBase:19.6,windupPos:new v(.44,.52,-.18),apexPos:new v(.48,.68,.22),contactPos:new v(.4,.88,.46),carryPos:new v(.04,1.26,.46),followPos:new v(-.38,1.48,.34),windupRot:new v(-.78,.46,-.68),lagRot:new v(-.92,.58,-.82),contactRot:new v(-.42,-.18,-.64),followRot:new v(.36,-.84,.62),offHandWindup:new v(.38,.56,-.14),offHandContact:new v(.36,.88,.4),offHandFollow:new v(.42,1.24,-.16),arcRot:new mt(-Math.PI*.22,.36,-.38,"XYZ")}},serve:{overhead:{baseDuration:.36,peakSpeedBase:31.8,windupPos:new v(-.28,1.46,-.16),apexPos:new v(-.32,1.54,.16),contactPos:new v(-.3,1.52,.42),carryPos:new v(-.02,1.02,.44),followPos:new v(.3,.64,.28),windupRot:new v(-.88,-.35,.45),lagRot:new v(-1.14,-.46,.62),contactRot:new v(.48,.18,.26),followRot:new v(1.32,.92,-.68),offHandWindup:new v(.26,1.46,.36),offHandContact:new v(.32,1.06,.24),offHandFollow:new v(.38,.78,.14),arcRot:new mt(-Math.PI*.16,-.28,.44,"XYZ")}}};function Oo(i,e){const t=Rr[i]||Rr.topspin;return t[e]||t.forehand||t.overhead||Rr.topspin.forehand}function La(i){if(!i)return{tipWorld:new v(0,1.5,0),throatWorld:new v(0,1.1,0),centerWorld:new v(0,1.3,0),normalWorld:new v(0,0,-1),whipSpeed:0,shotType:"topspin"};i.root&&typeof i.root.updateMatrixWorld=="function"&&i.root.updateMatrixWorld(!0);const e=i.racketKinematics,t=e?.rimPoints?.tipWorld||new v,n=e?.rimPoints?.throatWorld||new v,s=e?.rimPoints?.centerWorld||new v,r=e?.rimPoints?.normalWorld||new v(0,0,1);if(i.racketMesh&&i.racketMesh.matrixWorld){const l=i.racketMesh.matrixWorld;n.copy(g0).applyMatrix4(l),s.copy(_0).applyMatrix4(l),t.copy(v0).applyMatrix4(l),gr.getNormalMatrix(l),r.copy(xl).applyMatrix3(gr).normalize()}else if(i.racketPivot&&i.racketPivot.matrixWorld){const l=i.racketPivot.matrixWorld;n.copy(x0).applyMatrix4(l),s.copy(S0).applyMatrix4(l),t.copy(M0).applyMatrix4(l),gr.getNormalMatrix(l),r.copy(xl).applyMatrix3(gr).normalize()}else{const l=i.pos||new v;n.set(l.x+.36,l.y+1.12,l.z),s.set(l.x+.36,l.y+1.32,l.z),t.set(l.x+.36,l.y+1.54,l.z),r.set(0,0,i.sideSign>0?-1:1)}const a=e?e.currentWhipSpeed:0,o=e?e.swingShotType:i.swingType||"topspin",c={tipWorld:t,throatWorld:n,centerWorld:s,normalWorld:r,whipSpeed:a,shotType:o};return e&&(e.rimPoints=c),c}class A0{constructor(e={}){this.posSpringStiffness=e.posSpringStiffness??195,this.posSpringDamping=e.posSpringDamping??21.5,this.rotSpringStiffness=e.rotSpringStiffness??240,this.rotSpringDamping=e.rotSpringDamping??22,this.anticipationRangeMeters=e.anticipationRangeMeters??8.5,this.recoilFrequencyHz=e.recoilFrequencyHz??45,this.recoilDurationSec=e.recoilDurationSec??.11,this._actorCounter=0}initActor(e){if(!e)return null;if(e.racketKinematics)return e.racketKinematics;e.racketMesh&&e.racketMesh.rotation&&e.racketMesh.rotation.set(0,0,0);const t=e.role==="player"?0:e.role==="player_partner"?1.37:e.role==="opponent"?2.74:4.11+this._actorCounter++*.91,n={wristSpringPos:new v(0,0,0),wristSpringVel:new v(0,0,0),wristSpringEuler:new v(0,0,0),wristSpringOmega:new v(0,0,0),idleTwitchTimer:t*.5,idleTwitchPhase:t,idleSpinAngle:0,idleSpinVel:0,idleSpinCooldown:.85+t%1.1,microWaggleAmp:1,activeStanceSide:"forehand",stanceSideBlend:0,rallyTurnOriginX:e.pos?e.pos.x:0,lastBallHitter:"",lastVisualSwingTimestamp:0,anticipationCharge:0,anticipationSide:"forehand",anticipationHeight:1.05,prepCharge:0,prepSide:"forehand",swingActive:!1,swingElapsed:0,swingDuration:.33,swingProgress:0,swingPhase:"idle",swingShotType:"topspin",swingSide:"forehand",swingSpeedMult:1.15,timingQuality:"sweet",isServe:!1,aimDirX:0,startChargeAtSwing:0,whipSnapImpulseApplied:!1,recoilTimer:0,recoilIntensity:0,recoilPhase:0,currentWhipSpeed:1.8,peakWhipSpeed:0,handGripTargetPos:Vi.clone(),handGripTargetRot:Cn.clone(),offHandTargetPos:gs.clone(),handGripOffset:new v(0,0,0),offHandOffset:new v(0,0,0),prevActorVel:new v(0,0,0),prevTipWorld:new v(0,0,0),hasPrevTipWorld:!1,lastSyncedSwingTimer:0,rimPoints:{tipWorld:new v,throatWorld:new v,centerWorld:new v,normalWorld:new v(0,0,1),whipSpeed:0,shotType:"topspin"},getRacketRimWorldPoints:()=>this.getRacketRimWorldPoints(e)};return e.racketKinematics=n,n}initAllActors(...e){return e.flat().filter(Boolean).map(t=>this.initActor(t))}triggerSwing(e,t={}){if(!e)return null;const n=e.racketKinematics||this.initActor(e);e.racketMesh&&e.racketMesh.rotation&&e.racketMesh.rotation.set(0,0,0);const s=!!(t.isServe||String(t.shotType||"").toLowerCase()==="serve"),r=E0(t.shotType,s);let a=t.side&&t.side!=="auto"?t.side:s?"overhead":n.anticipationCharge>.12?n.anticipationSide:e.swingType||n.activeStanceSide||"forehand";const o=e._engineRef||t.engine||null;if((!t.side||t.side==="auto")&&!s&&r!=="smash"&&a!=="overhead"&&!t.isPracticeSwing&&o&&o.phase==="RALLY"&&!o.showcaseMode&&o.ball&&o.ball.inPlay){const p=(e.sideSign||1)>=0?1:-1,M=o.ball.pos.x*p,x=o.ball.targetLanding&&typeof o.ball.targetLanding.x=="number"?o.ball.targetLanding.x*p:M,E=(typeof n.rallyTurnOriginX=="number"?n.rallyTurnOriginX:0)*p,C=M-E,R=(o.ball.pos.x-(e.pos?.x||0))*p,A=Number(t.dirX??0)*p;n.anticipationCharge>.15&&(n.anticipationSide==="forehand"||n.anticipationSide==="backhand")?a=n.anticipationSide:M<-.22||x<-.25||C<-.28||Math.abs(M)<=.25&&A<-.15||Math.abs(M)<=.25&&R<-.04?a="backhand":(M>.22||x>.25||C>.28||Math.abs(M)<=.25&&A>.15||Math.abs(M)<=.25&&R>=-.04)&&(a="forehand")}const c=T0(a,r,s),l=Xe(Number(t.speed??1.15),.78,1.85),h=w0(t.timing),f=Oo(r,c),u=Xe(Math.pow(l/1.15,.55),.8,1.32),d=Xe(f.baseDuration/u,.22,.44);n.swingStartPos=(e.racketPivot?.position||Vi).clone();const g=e.handedness==="left"?-1:1;n.swingStartPos.x*=g;const _=e.racketPivot?.rotation||Cn;n.swingStartRot=new v(_.x,_.y*g,_.z*g),n.swingStartOffHand=n.offHandTargetPos.clone(),n.swingStartOffHand.x*=g,n.swingActive=!0,n.swingElapsed=0,n.swingDuration=d,n.swingProgress=0,n.swingPhase="windup",n.swingShotType=r,n.swingSide=c,(c==="forehand"||c==="backhand")&&(n.activeStanceSide=c,n.anticipationSide=c,n.prepSide=c),n.swingSpeedMult=l,n.timingQuality=h,n.isServe=s,n.aimDirX=Xe(Number(t.dirX??0),-1,1),n.startChargeAtSwing=n.anticipationCharge,n.whipSnapImpulseApplied=!1,n.peakWhipSpeed=0;const m=c==="backhand"?-1:1;return n.wristSpringPos.set(0,0,0),n.wristSpringEuler.set(0,0,0),n.wristSpringVel.set(-.35*m*l,0,-1.1*l),n.wristSpringOmega.set(-5.2*l,-5.8*m*l,4.5*m*l),e.swingType=s?"serve":r==="smash"||c==="overhead"?"smash":c,e.swingDuration=d,e.swingTimer=d,n.lastSyncedSwingTimer=d,e.arcVisibleTimer=Math.max(e.arcVisibleTimer||0,d+.06),e.swingArcMesh&&(e.swingArcMesh.visible=!0),n}triggerImpactRecoil(e,t=1){if(!e)return null;const n=e.racketKinematics||this.initActor(e),s=Xe(Number(t??1),.25,2.25);n.recoilTimer=this.recoilDurationSec,n.recoilIntensity=s,n.recoilPhase=0;const r=n.swingSide==="backhand"?-1:1;return n.wristSpringVel.z-=1.45*s,n.wristSpringVel.y+=.65*s,n.wristSpringOmega.x-=9.5*s,n.wristSpringOmega.y-=7.2*r*s,n.wristSpringOmega.z+=8.4*r*s,n}getRacketRimWorldPoints(e){return La(e)}_resolveLiveInput(e,t={}){const n=t.liveInput||{};let s=Number(n.tiltPitch??n.pitch??0),r=Number(n.tiltRoll??n.roll??0),a=Number(n.tiltYaw??n.yaw??0),o=Number(n.mouseVelX??n.vx??0),c=Number(n.mouseVelY??n.vy??0),l=Number(n.accelMag??0);const h=t.motionController,f=e.role==="player"||e.role==="player_partner"||t.isMultiplayer&&(e.role==="opponent"||e.role==="opponent_partner");if(h&&f){const u=e.role==="opponent"||e.role==="opponent_partner",d=u?h.p2PhoneState:h.phoneState;if(d&&d.connected&&d.orientation&&(n.tiltPitch||(s=Number(d.orientation.pitch||0)*.01745),n.tiltRoll||(r=Number(d.orientation.roll||0)*.01745),n.tiltYaw||(a=Number(d.orientation.yaw||0)*.01745),n.accelMag||(l=Number(d.orientation.accelMag||0))),!u){if(!n.mouseVelX&&h.mouseTrail&&h.mouseTrail.length>=2){const g=h.mouseTrail.length,_=h.mouseTrail[g-1],m=h.mouseTrail[Math.max(0,g-3)],p=Math.max(8,_.t-m.t);o=(_.x-m.x)/p*1.8,c=(_.y-m.y)/p*1.8}else!n.mouseVelX&&h.webcamActive&&h.motionVector&&(o=Number(h.motionVector.vx||0)*1.6,c=Number(h.motionVector.vy||0)*1.6,l=Math.max(l,Number(h.motionVector.mag||0)*1.5));!n.tiltYaw&&typeof h.aimBiasX=="number"&&(a+=h.aimBiasX*.35)}}return Math.abs(s)>3.2&&(s*=Math.PI/180),Math.abs(r)>3.2&&(r*=Math.PI/180),Math.abs(a)>3.2&&(a*=Math.PI/180),{tiltPitch:Xe(s,-1.2,1.2),tiltRoll:Xe(r,-1.2,1.2),tiltYaw:Xe(a,-1.2,1.2),mouseVelX:Xe(o,-6,6),mouseVelY:Xe(c,-6,6),accelMag:Xe(l,0,8)}}update(e,t,n={}){if(!e)return null;const s=e.racketKinematics||this.initActor(e),r=Xe(Number(t||1/60),5e-4,.05);e.racketMesh&&e.racketMesh.rotation&&e.racketMesh.rotation.set(0,0,0);const a=n.ball||null,o=n.phase||"RALLY",c=!!(n.isServer??(n.server&&n.server===e.role)),l=this._resolveLiveInput(e,n);a&&a.inPlay&&a.lastHitter!==s.lastBallHitter?(s.lastBallHitter=a.lastHitter||"",e.pos&&(s.rallyTurnOriginX=e.pos.x)):(!a||!a.inPlay)&&(s.lastBallHitter="",e.pos&&(s.rallyTurnOriginX=e.pos.x));const h=n.motionController;if(e.role==="player"&&h&&h.lastVisualSwing&&h.lastVisualSwing.timestamp>s.lastVisualSwingTimestamp&&(s.lastVisualSwingTimestamp=h.lastVisualSwing.timestamp,!s.swingActive&&o==="RALLY")){const ve=h.lastVisualSwing,$=ve.type==="backhand"?"backhand":ve.type==="smash"?"overhead":"forehand";this.triggerSwing(e,{shotType:ve.shotType||"topspin",side:$,speed:ve.speed||1.18,dirX:ve.dirX||0,isPracticeSwing:!0})}if(!s.swingActive&&typeof e.swingTimer=="number"&&e.swingTimer>.24&&e.swingTimer>s.lastSyncedSwingTimer+.04&&o!=="REPLAY"){const ve=e.swingType||"forehand",$=ve==="serve"||o==="SERVE_TOSS",w=$?"serve":ve==="smash"?"smash":a&&a.shotType?String(a.shotType).toLowerCase():"topspin";this.triggerSwing(e,{shotType:w,side:ve==="backhand"?"backhand":ve==="smash"?"overhead":"forehand",speed:a?.isPowerShot?1.38:1.18,isServe:$})}const f=e.vel||Sl.set(0,0,0),u=f.x-s.prevActorVel.x,d=f.z-s.prevActorVel.z;s.prevActorVel.copy(f);const g=e.sideSign>0?-1:1,_=f.x*g,m=f.z*g,p=Xe(u*g/r,-42,42),M=Xe(d*g/r,-42,42);s.wristSpringVel.x-=p*.0085*r,s.wristSpringVel.z-=M*.0085*r,s.wristSpringOmega.z+=p*.068*r,s.wristSpringOmega.x-=M*.062*r,s.wristSpringOmega.y-=p*.045*r;const x=l.mouseVelX*g,E=Sl.set(Xe(-_*.012+x*.018-l.tiltRoll*.055,-.09,.09),Xe(Math.abs(_)*.008-l.mouseVelY*.016+l.tiltPitch*.05,-.08,.08),Xe(-m*.012+l.accelMag*.015,-.08,.08)),C=y0.set(Xe(l.tiltPitch*.65-l.mouseVelY*.14-m*.032,-.58,.58),Xe(l.tiltYaw*.55+x*.16-_*.035,-.65,.65),Xe(-l.tiltRoll*.72-x*.18+_*.045,-.68,.68)),R=this.posSpringStiffness,A=this.posSpringDamping;s.wristSpringVel.x+=((E.x-s.wristSpringPos.x)*R-s.wristSpringVel.x*A)*r,s.wristSpringVel.y+=((E.y-s.wristSpringPos.y)*R-s.wristSpringVel.y*A)*r,s.wristSpringVel.z+=((E.z-s.wristSpringPos.z)*R-s.wristSpringVel.z*A)*r,s.wristSpringPos.addScaledVector(s.wristSpringVel,r);const L=this.rotSpringStiffness,S=this.rotSpringDamping;s.wristSpringOmega.x+=((C.x-s.wristSpringEuler.x)*L-s.wristSpringOmega.x*S)*r,s.wristSpringOmega.y+=((C.y-s.wristSpringEuler.y)*L-s.wristSpringOmega.y*S)*r,s.wristSpringOmega.z+=((C.z-s.wristSpringEuler.z)*L-s.wristSpringOmega.z*S)*r,s.wristSpringEuler.addScaledVector(s.wristSpringOmega,r);let T=typeof e.manualPrepCharge=="number"&&e.manualPrepCharge>0?Xe(e.manualPrepCharge,0,1):0;const N=(e.sideSign||1)>=0?1:-1;if(a&&a.inPlay&&o==="RALLY"&&!s.swingActive&&(a.lastHitter&&a.lastHitter!==e.role||e.sideSign>0&&a.vel.z>.4||e.sideSign<0&&a.vel.z<-.4)){const $=a.pos.x-e.pos.x,w=a.pos.z-e.pos.z,y=Math.hypot($,w),z=a.pos.x*N,te=a.targetLanding&&typeof a.targetLanding.x=="number"?a.targetLanding.x*N:z,ee=s.rallyTurnOriginX*N,j=z-ee,ce=$*N;a.pos.y>1.85&&y<5.5?s.anticipationSide="overhead":te<-.18||z<-.18||j<-.25||Math.abs(z)<=.22&&ce<-.06?(s.anticipationSide="backhand",s.activeStanceSide="backhand"):(te>.18||z>.18||j>.25||Math.abs(z)<=.22&&ce>=-.06)&&(s.anticipationSide="forehand",s.activeStanceSide="forehand");const le=e.sideSign>0?w:-w;if(y<=this.anticipationRangeMeters&&le<=3.5){s.anticipationHeight=ae.lerp(s.anticipationHeight,Xe(a.pos.y,.45,2.2),1-Math.exp(-12*r));const me=1-(y-1.25)/(this.anticipationRangeMeters-1.25);T=Math.max(T,Wi(Xe(me,0,1)))}}!s.swingActive&&T<.15&&o==="RALLY"?_>1.25||l.mouseVelX*N<-1.8?s.activeStanceSide="backhand":(_<-1.25||l.mouseVelX*N>1.8)&&(s.activeStanceSide="forehand"):(o==="SERVE_STANCE"||o==="SERVE_TOSS")&&(s.activeStanceSide="forehand"),!s.swingActive&&e.strokeMotion?.phase==="prepare"&&(s.anticipationSide=e.strokeMotion.side,s.activeStanceSide=e.strokeMotion.side,T=e.strokeMotion.prepareWeight);const F=s.activeStanceSide==="backhand"?1:0;s.stanceSideBlend=ae.lerp(s.stanceSideBlend,F,1-Math.exp(-14*r));const O=T>s.anticipationCharge?11.5:7.5;s.anticipationCharge=ae.lerp(s.anticipationCharge,T,1-Math.exp(-O*r)),s.prepCharge=s.anticipationCharge,s.prepSide=s.anticipationSide;const P=Ml.copy(Vi),I=gs.clone(),B=Cn.x,X=Cn.y,Y=Cn.z,K=f.length(),Q=(o==="RALLY"&&a?.inPlay?1.22:1)+s.anticipationCharge*.38+Xe(K*.04,0,.35)+Xe(l.accelMag*.12,0,.35);s.microWaggleAmp=ae.lerp(s.microWaggleAmp,Q,1-Math.exp(-10*r)),s.idleTwitchTimer+=r*(1+s.anticipationCharge*.28),s.idleSpinCooldown-=r,s.idleSpinCooldown<=0&&!s.swingActive&&(s.idleSpinCooldown=1.25+s.idleTwitchPhase*.73%1.15,s.idleSpinVel=(Math.sin(s.idleTwitchTimer*3.7)>=0?1:-1)*5.2),s.idleSpinVel+=(-s.idleSpinAngle*140-s.idleSpinVel*14)*r,s.idleSpinAngle+=s.idleSpinVel*r;const se=s.idleTwitchTimer,oe=s.idleTwitchPhase,G=Math.sin(se*9.5+oe)+.45*Math.sin(se*17.2+oe*1.7),J=Math.cos(se*4.75+oe*.85)+.38*Math.sin(se*13.4+oe*2.1),Z=Math.sin(se*11.8+oe*1.3)*.65+s.idleSpinAngle,re=new v,ne=new v,ge=new v;let _e=0;if(s.swingActive){s.swingElapsed+=r;const ve=Xe(s.swingElapsed/Math.max(.001,s.swingDuration),0,1);s.swingProgress=ve,e.swingTimer=Math.max(0,s.swingDuration-s.swingElapsed),s.lastSyncedSwingTimer=e.swingTimer;const $=Oo(s.swingShotType,s.swingSide),w=s.swingSide==="backhand"?-1:1,y=s.swingStartPos||Vi,z=s.swingStartRot||Cn,te=s.swingStartOffHand||gs,ee=s.timingQuality==="early"?.18*w:s.timingQuality==="late"?-.18*w:0;if(ve<.18){s.swingPhase="windup";const j=Wi(ve/.18),ce=j;re.lerpVectors(y,$.windupPos,ce),re.z-=Math.sin(j*Math.PI)*.05,ne.x=ae.lerp(z.x,$.windupRot.x,ce),ne.y=ae.lerp(z.y,$.windupRot.y,ce),ne.z=ae.lerp(z.z,$.windupRot.z,ce),ge.lerpVectors(te,$.offHandWindup,ce),_e=(5.5+8.5*j)*s.swingSpeedMult}else if(ve<.46){s.swingPhase="whip";const j=Xe((ve-.18)/.28,0,1),ce=Xe(Math.pow(j,1.35)*(2.35-1.35*j),0,1);if(!s.whipSnapImpulseApplied&&ve>=.3&&(s.whipSnapImpulseApplied=!0,s.wristSpringOmega.x+=12.5*s.swingSpeedMult,s.wristSpringOmega.y+=14*w*s.swingSpeedMult,s.wristSpringOmega.z-=14*w*s.swingSpeedMult),ce<.58){const me=ce/.58;Uo(re,$.windupPos,$.apexPos,$.contactPos,me)}else{const me=(ce-.58)/.42;Uo(re,$.contactPos,$.carryPos,$.followPos,me*.55)}if(j<.32){const me=Wi(j/.32);ne.lerpVectors($.windupRot,$.lagRot,me)}else{const me=Xe((j-.32)/.68,0,1),Ae=1-Math.pow(1-me,2.65);if(ne.lerpVectors($.lagRot,$.contactRot,Xe(Ae*1.25,0,1)),Ae>.72){const Oe=(Ae-.72)/.28;ne.lerp($.followRot,Oe*.45)}}ne.y+=ee+s.aimDirX*.16,ge.lerpVectors($.offHandWindup,$.offHandContact,ce);const le=Math.exp(-Math.pow((ve-.34)/.085,2));_e=(10.5+($.peakSpeedBase-10.5)*le)*s.swingSpeedMult}else{s.swingPhase="follow_through";const j=Xe((ve-.46)/.54,0,1);if(j<.48){const ce=Wi(j/.48);Uo(re,$.contactPos,$.carryPos,$.followPos,.55+.45*ce);const le=Math.sin(ce*Math.PI)*.055*s.swingSpeedMult;re.x+=w*le,re.y+=le*.65,ne.lerpVectors($.contactRot,$.followRot,ce),ne.y+=w*le*2.2,ne.z-=w*le*1.8,ge.lerpVectors($.offHandContact,$.offHandFollow,ce),_e=ae.lerp($.peakSpeedBase*.62,5.2,ce)*s.swingSpeedMult}else{const ce=Wi((j-.48)/.52);re.lerpVectors($.followPos,P,ce),ne.x=ae.lerp($.followRot.x,B,ce),ne.y=ae.lerp($.followRot.y,X,ce),ne.z=ae.lerp($.followRot.z,Y,ce),ge.lerpVectors($.offHandFollow,I,ce),_e=ae.lerp(5.2,2,ce)}}e.swingArcMesh&&$.arcRot&&e.swingArcMesh.rotation.copy($.arcRot),s.swingElapsed>=s.swingDuration&&(s.swingActive=!1,s.swingPhase="idle",s.swingProgress=0,s.anticipationCharge=0,s.prepCharge=0,e.swingTimer=0,s.lastSyncedSwingTimer=0)}else{s.swingPhase="idle";const ve=s.microWaggleAmp;if(re.copy(P),re.x+=J*.018*ve,re.y+=G*.024*ve+Math.sin(this.posSpringStiffness*.02+se*4.2)*.012,re.z+=J*.015*ve,ne.set(B+G*.085*ve,X+J*.095*ve,Y+Z*.078*ve),ge.copy(I),ge.y+=G*.016*ve,ge.z+=J*.014*ve,o==="SERVE_STANCE"&&c){const $=Math.sin(se*7.8)+.35*Math.sin(se*15.6);re.set(-.28,.94+$*.032,.24),ne.set(.45+$*.11,-.32,.28+Z*.08),ge.set(.2,.92+Math.cos(se*7.8)*.025,.26)}else if(o==="SERVE_TOSS"&&c){const $=Rr.serve.overhead,w=a?Xe((a.pos.y-1.15)/1.65,0,1):.85,y=Wi(w);re.lerpVectors(Vi,$.windupPos,y),re.y+=G*.015,ne.set(ae.lerp(Cn.x,$.windupRot.x,y)+G*.06,ae.lerp(Cn.y,$.windupRot.y,y)+J*.05,ae.lerp(Cn.z,$.windupRot.z,y)+Z*.05),ge.lerpVectors(gs,$.offHandWindup,y)}else if(s.anticipationCharge>.01){const $=Oo("topspin",s.anticipationSide),w=s.anticipationCharge;re.lerp($.windupPos,w*.88);const y=Xe((s.anticipationHeight-1.05)*.22,-.14,.24)*w;re.y+=y,ne.x=ae.lerp(ne.x,$.windupRot.x,w*.88)+G*.065*w,ne.y=ae.lerp(ne.y,$.windupRot.y,w*.88)+J*.065*w,ne.z=ae.lerp(ne.z,$.windupRot.z,w*.88)+Z*.055*w,ge.lerp($.offHandWindup,w*.9)}_e=1.65*ve+s.wristSpringVel.length()*1.4+s.wristSpringOmega.length()*.65+s.anticipationCharge*3.2}e.handedness==="left"&&(re.x=-re.x,ne.y=-ne.y,ne.z=-ne.z,ge.x=-ge.x);let Me=0,Re=0,k=0,dt=0;if(s.recoilTimer>0){s.recoilTimer=Math.max(0,s.recoilTimer-r),s.recoilPhase+=r*this.recoilFrequencyHz*Math.PI*2;const ve=Math.pow(s.recoilTimer/this.recoilDurationSec,1.35)*s.recoilIntensity,$=Math.sin(s.recoilPhase),w=Math.cos(s.recoilPhase*1.15);Me=-Math.abs($)*.032*ve,Re=w*.018*ve,k=$*.16*ve,dt=w*.14*ve}if(s.handGripTargetPos.set(re.x+s.wristSpringPos.x,re.y+s.wristSpringPos.y+Re,re.z+s.wristSpringPos.z+Me),s.handGripTargetRot.set(ne.x+s.wristSpringEuler.x+k,ne.y+s.wristSpringEuler.y,ne.z+s.wristSpringEuler.z+dt,"XYZ"),s.offHandTargetPos.set(ge.x+s.wristSpringPos.x*.35,ge.y+s.wristSpringPos.y*.35,ge.z+s.wristSpringPos.z*.35),s.handGripOffset.subVectors(s.handGripTargetPos,Vi),s.offHandOffset.subVectors(s.offHandTargetPos,gs),s.isSwinging=s.swingActive,s.swingType=s.swingSide==="backhand"?"backhand":s.swingShotType==="smash"||s.isServe?"smash":"forehand",n.applyToRig!==!1&&(e.racketPivot&&(e.racketPivot.position.copy(s.handGripTargetPos),e.racketPivot.rotation.copy(s.handGripTargetRot)),!e.rig)){const ve=e.parts?.handR;ve&&ve.userData?.basePos&&ve.position.copy(ve.userData.basePos).add(s.handGripOffset);const $=e.parts?.handL;$&&$.userData?.basePos&&$.position.copy($.userData.basePos).add(s.offHandOffset)}const Te=this.getRacketRimWorldPoints(e);let Le=0;if(s.hasPrevTipWorld&&(!s.swingActive||s.swingElapsed>r*1.4)){const ve=Ml.subVectors(Te.tipWorld,s.prevTipWorld).length();ve<1.8&&(Le=ve/r)}s.prevTipWorld.copy(Te.tipWorld),s.hasPrevTipWorld=!0;const ye=s.swingActive?_e*.72+Math.min(Le,38)*.28:Xe(Le*.65+_e*.45,1.2,16);return s.currentWhipSpeed=ae.lerp(s.currentWhipSpeed,ye,s.swingActive?.75:.38),s.swingActive&&s.currentWhipSpeed>s.peakWhipSpeed&&(s.peakWhipSpeed=s.currentWhipSpeed),Te.whipSpeed=s.currentWhipSpeed,Te.shotType=s.swingShotType,s}updateAll(e,t,n={}){if(!e)return;const s=Array.isArray(e)?e:Object.values(e);for(const r of s)r&&this.update(r,t,n)}static getRacketRimWorldPoints(e){return La(e)}}const gn=Math.PI,_s=.34,Yn=ae.clamp,fn=i=>{const e=Yn(i,0,1);return e*e*(3-2*e)},b0=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),Gi=(i,e,t)=>i+b0(i,e)*t;function vs(i){return i.strokeMotion||(i.strokeMotion={phase:"idle",side:"forehand",handedness:"right",yawRad:i.root?.rotation.y??gn,prepareWeight:0,elapsedSec:0,contactDelaySec:.1,followThroughSec:.24,recoverSec:.16,progress:0,racketDurationSec:.34,contactEmitted:!1,pending:null,contactPos:null,leadFoot:"left",supportFoot:"right",leadStartWorld:null,leadPlantWorld:null,supportPlantWorld:null,stepTargetWorld:null,startYawRad:i.root?.rotation.y??gn,recoverYawRad:gn}),i.strokeMotion}function yl(i,e,t,n={}){const s=i.racketKinematics;if(s?.swingActive&&["forehand","backhand","overhead"].includes(s.swingSide))return s.swingSide;if(n.side==="overhead"||n.shotType==="smash")return"overhead";if(["forehand","backhand"].includes(n.side))return n.side;const r=t==="left"?-1:1;return(e.pos.x-i.pos.x)*r<-.05?"backhand":"forehand"}function Fo(i){return(i.side==="backhand"?1:-1)*(i.handedness==="left"?-1:1)}function El(i){const e=i.side==="backhand"!=(i.handedness==="left");i.leadFoot=e?"right":"left",i.supportFoot=e?"left":"right"}function _r(i,e){return i.rig?.[e==="left"?"footLPivot":"footRPivot"]}function Bo(i,e){!i?.parent||!e||i.position.copy(i.parent.worldToLocal(e.clone()))}class Pn{static readyYaw(e,t){return gn-Math.atan2((t?.pos.x??e.pos.x)-e.pos.x,3.5)*.28}static prepare(e,t,{ball:n,phase:s,handedness:r=e.handedness||"right",predictedContactSec:a}={}){const o=vs(e);if(o.phase==="swing"||o.phase==="recover")return;const c=s==="RALLY"&&n?.inPlay&&n.lastHitter!==e.role,l=c?Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z):1/0,h=c?Yn((3.2-l)/1.6,0,1):0,f=1-Math.exp(-10*Math.max(0,t));o.prepareWeight+=(h-o.prepareWeight)*f,o.handedness=r,c&&(o.side=yl(e,n,r)),El(o),o.phase=o.prepareWeight>.002?"prepare":"idle",Number.isFinite(a)&&(o.predictedContactSec=a);const u=this.readyYaw(e,n),d=o.side==="overhead"?u:Gi(u,gn+Fo(o)*Math.PI/2,o.prepareWeight);o.yawRad=Gi(o.yawRad,d,f)}static request(e,{ball:t,inputEvent:n={},prepSnapshot:s={},isAuto:r=!1,handedness:a=e.handedness||"right",gravity:o=9.81}={}){const c=vs(e);if(c.pending)return!0;if(!t?.inPlay||t.bounceCountOnFloor>=2)return!1;c.handedness=a,c.side=yl(e,t,a,n),El(c),c.phase="swing",c.elapsedSec=0,c.progress=0,c.contactEmitted=!1,c.contactDelaySec=.1;const l=Math.max(.001,Number(o)||9.81);if(t.vel.y<0){const u=Math.max(0,t.pos.y-q.BALL_RADIUS*1.65),d=(t.vel.y+Math.sqrt(t.vel.y**2+2*l*u))/l;c.contactDelaySec=Math.max(.001,Math.min(.1,.6*d))}c.startYawRad=c.yawRad,c.contactPos=null,c.pending={inputEvent:structuredClone(n),prepSnapshot:structuredClone(s),isAuto:r,ballRef:t,rallyStrokeCount:t.rallyStrokeCount,lastHitter:t.lastHitter},e.root?.updateMatrixWorld(!0);const h=_r(e,c.leadFoot),f=_r(e,c.supportFoot);return c.leadStartWorld=h?.getWorldPosition(new v)??null,c.leadPlantWorld=c.leadStartWorld?.clone().add(new v(0,0,-.28))??null,c.supportPlantWorld=f?.getWorldPosition(new v)??null,c.stepTargetWorld=e.pos.clone(),c.stepTargetWorld.z=Yn(e.pos.z-.28,q.FRONT_WALL_Z+.65,q.BACK_WALL_Z-.34),c.stepTargetWorld.x=Yn(e.pos.x,q.LEFT_WALL_X+.4,q.RIGHT_WALL_X-.4),!0}static update(e,t,{ball:n,phase:s}={}){const r=vs(e);if(s!=="RALLY"||!n?.inPlay||n.bounceCountOnFloor>=2)return this.reset(e),null;const a=r.pending;if(a&&(a.ballRef!==n||a.lastHitter!==n.lastHitter||a.rallyStrokeCount!==n.rallyStrokeCount))return this.reset(e),null;if(r.phase!=="swing"&&r.phase!=="recover")return null;r.elapsedSec+=Math.max(0,t);const o=r.elapsedSec-r.contactDelaySec,c=r.contactDelaySec+r.followThroughSec,l=Fo(r);if(r.elapsedSec<c){if(r.phase="swing",r.progress=o<0?_s*r.elapsedSec/r.contactDelaySec:_s+(1-_s)*Yn(o/r.followThroughSec,0,1),r.side!=="overhead")if(o<0){const h=Yn(r.elapsedSec/r.contactDelaySec,0,1),f=gn+l*Math.PI/2,u=fn(h/.35),d=fn((h-.35)/.65),g=Gi(r.startYawRad,f,u);r.yawRad=Gi(g,gn+l*ae.degToRad(55),d)}else r.yawRad=Gi(gn+l*ae.degToRad(55),gn-l*.16,fn(o/r.followThroughSec))}else r.phase!=="recover"&&(r.recoverYawRad=r.side==="overhead"?r.yawRad:gn-l*.16,r.yawRad=r.recoverYawRad),r.phase="recover",r.progress=1,r.elapsedSec>=c+r.recoverSec&&this.reset(e);return a&&!r.contactEmitted&&o>=-1e-9?(r.contactEmitted=!0,r.pending=null,r.contactPos=n.pos.clone(),a):null}static applyPose(e,t){const n=vs(e);if(n.phase==="idle")return!1;const s=n.phase==="swing"||n.phase==="recover",r=n.phase==="recover"?fn((n.elapsedSec-n.contactDelaySec-n.followThroughSec)/n.recoverSec):0,a=s?1-r:n.prepareWeight,o=this.readyYaw(e,t);e.root.rotation.set(0,n.phase==="recover"?Gi(n.recoverYawRad,o,r):n.yawRad,0),n.phase==="recover"&&(n.yawRad=e.root.rotation.y);const c=e.rig;if(!c)return!0;const l=c.hipPivot,h=Fo(n),f=s?Yn(n.elapsedSec/n.contactDelaySec,0,1):0,u=Yn((n.elapsedSec-n.contactDelaySec)/n.followThroughSec,0,1);if(l&&(l.position.y-=.06*(s?1-fn(u):n.prepareWeight)*(1-r),l.position.z+=.08*(s?fn(f):0)*(1-r),l.rotation.y=ae.lerp(l.rotation.y,h*(s?.16*(1-f)-.12*u:.16),a)),e.root.updateMatrixWorld(!0),s){const g=_r(e,n.leadFoot),_=_r(e,n.supportFoot);if(g&&n.leadStartWorld){const m=g.getWorldPosition(new v),p=new v().lerpVectors(n.leadStartWorld,n.leadPlantWorld,fn(f));p.y+=Math.sin(Math.PI*f)*.1,Bo(g,p.lerp(m,r))}if(_&&n.supportPlantWorld){const m=_.getWorldPosition(new v),p=n.supportPlantWorld.clone();p.z+=.1*fn(u),p.y+=.035*Math.sin(Math.PI*u),Bo(_,p.lerp(m,r)),_.rotation.x+=.22*Math.sin(Math.PI*u)*(1-r)}}const d=n.contactPos||t?.pos;if(s&&e.racketPivot?.parent&&d){e.root.updateMatrixWorld(!0);const g=La(e).centerWorld.clone(),_=d.clone().sub(g),p=(n.progress<_s?fn((n.progress-.08)/(_s-.08)):1-fn((n.progress-.38)/.3))*(1-r);_.length()>2.5&&_.setLength(2.5);const M=e.racketPivot.getWorldPosition(new v);Bo(e.racketPivot,M.addScaledVector(_,p))}return e.root.updateMatrixWorld(!0),!0}static reset(e){const t=vs(e);t.phase="idle",t.prepareWeight=0,t.elapsedSec=0,t.contactDelaySec=.1,t.followThroughSec=.24,t.recoverSec=.16,t.progress=0,t.racketDurationSec=.34,t.contactEmitted=!1,t.pending=null,t.contactPos=null,t.leadStartWorld=null,t.leadPlantWorld=null,t.supportPlantWorld=null,t.stepTargetWorld=null}}const R0={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1},C0="2.0.0-physical-chess",Ln=(i,e)=>{try{const t=R0?.[i];if(t==null||t==="")return e;const n=Number(t);return Number.isFinite(n)?n:e}catch{return e}};function P0(i=20261015){let e=(Number(i)||20261015)>>>0;return{next(){e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},range(t,n){return t+(n-t)*this.next()},getSeed(){return i}}}const _n={ballPhysics:{gravity:9.81,airDrag:.018,magnusSpinCoupling:.012,ballTemperatureC:36,frontWallRestitution:.68,sideWallRestitution:.66,backWallRestitution:.64,backWallSitUpLift:1.05,floorRestitution:.56,surfaceFriction:.8,spinSurfaceBite:.024,nickToleranceMeters:.048,nickVerticalEnergyLoss:.91,nickLateralRollBoost:1.18,cornerBevelMeters:.055,trajectoryRibbonLength:48,showFloorBounceMarkers:!0},shotMechanics:{baseDriveSpeedMps:24.5,maxKillSpeedMps:31,softDropSpeedMps:11.4,defaultDriveCutDeg:2,defaultDropCutDeg:34,lobLaunchAngleDeg:38,prepFullChargeSec:.42,timingSweetWindowSec:.18,placementAssistStrength:.45,contactHeightReachMeters:2.15,spinMagnitudeScale:1,biomechUncertainThreshold:.2,biomechLockThreshold:.48},movementAndAI:{autoTReturn:!0,showTCoverageGuide:!0,playerMaxSpeedMps:6.8,playerAccelerationMps2:18.5,tRecoverySpeedScale:.86,tTargetZ:.92,tTargetX:0,aiAnticipationStrength:Ln("VITE_SA_AI_ANTICIPATION",.68),aiReactionDelayMs:Ln("VITE_SA_AI_REACTION_DELAY_MS",195),aiPatternMemoryLength:4,aiWinnerMarginChance:.2,aiAttackYawDeg:.75,aiAttackElevationDeg:.5,aiAttackPaceVariation:.02,aiAggression:Ln("VITE_SA_AI_AGGRESSION",.55),aiFrontCourtCreep:Ln("VITE_SA_AI_FRONT_COURT_CREEP",.38),aiServeWrongBoxChance:Ln("VITE_SA_AI_SERVE_WRONG_BOX_CHANCE",.04),aiServeSelfCorrectChance:Ln("VITE_SA_AI_SERVE_SELF_CORRECT_CHANCE",.55),aiServeFootFaultChance:Ln("VITE_SA_AI_SERVE_FOOT_FAULT_CHANCE",.001),aiExecutionSkill:Ln("VITE_SA_AI_EXECUTION_SKILL",.65),aiFlairAttemptChance:Ln("VITE_SA_AI_FLAIR_ATTEMPT_CHANCE",.04),aiFatiguePerGame:.04,aiFatiguePerPoint:.004,aiFatiguePerRallyStroke:.015,aiFatigueCap:1.6},rulesAndView:{courtTheme:"psa_glass",scoringMode:"PAR_11",tinHeightMeters:.48,interferenceRule:"LET_STROKE",handedness:"right",refereeVoiceEnabled:!0,refereeVoicePitch:.72,deterministicSeed:20261015}},Tl=Object.freeze({LOB:Object.freeze({minPaceMps:9,maxPaceMps:15.5,emergentContactBandM:Object.freeze([4.1,4.9])}),KILL:Object.freeze({minPaceMps:24,maxPaceMps:31,emergentContactBandM:null}),DROP:Object.freeze({minPaceMps:6,maxPaceMps:9.5,emergentContactBandM:null}),DRIVE:null,BOAST:null}),wl={"Physical Chess (Default)":structuredClone(_n),"Arcade Accessible (Forgiving Nick & Fast Footwork)":(()=>{const i=structuredClone(_n);return i.ballPhysics.ballTemperatureC=40,i.ballPhysics.nickToleranceMeters=.068,i.ballPhysics.nickVerticalEnergyLoss=.94,i.shotMechanics.placementAssistStrength=.78,i.movementAndAI.playerMaxSpeedMps=7.6,i.movementAndAI.playerAccelerationMps2=22,i.movementAndAI.aiReactionDelayMs=240,i})(),"PSA Tour Simulation (Strict Pro)":(()=>{const i=structuredClone(_n);return i.ballPhysics.ballTemperatureC=37.5,i.ballPhysics.nickToleranceMeters=.036,i.ballPhysics.nickVerticalEnergyLoss=.92,i.shotMechanics.placementAssistStrength=.18,i.movementAndAI.playerMaxSpeedMps=6.5,i.movementAndAI.aiAnticipationStrength=.82,i.movementAndAI.aiReactionDelayMs=155,i.movementAndAI.aiAggression=.72,i.rulesAndView.tinHeightMeters=.43,i})(),"Cold Dead Ball (Winter Club)":(()=>{const i=structuredClone(_n);return i.ballPhysics.ballTemperatureC=22,i.ballPhysics.floorRestitution=.48,i.ballPhysics.frontWallRestitution=.6,i.rulesAndView.courtTheme="hardwood_club",i})()},Al="argon_squash_tuning_presets_v2";class L0{constructor(){this.version=C0,this.presets=structuredClone(wl),this.activePresetName="Physical Chess (Default)",this.comparePresetName="Arcade Accessible (Forgiving Nick & Fast Footwork)",this.params=structuredClone(_n),this.listeners=new Set,this.experimentHistory=[],this._loadPersistedPresets()}_loadPersistedPresets(){if(!(typeof window>"u"||!window.localStorage))try{const e=window.localStorage.getItem(Al);if(e){const t=JSON.parse(e);t&&typeof t.presets=="object"&&(this.presets={...structuredClone(wl),...t.presets}),t&&t.activePresetName&&this.presets[t.activePresetName]&&(this.activePresetName=t.activePresetName,this.params=this._mergeWithDefaults(this.presets[this.activePresetName]))}}catch(e){console.warn("[TuningConfigStore] Could not load persisted presets:",e)}}_persistPresets(){if(!(typeof window>"u"||!window.localStorage))try{window.localStorage.setItem(Al,JSON.stringify({version:this.version,activePresetName:this.activePresetName,presets:this.presets}))}catch{}}_mergeWithDefaults(e){const t=structuredClone(_n);if(!e||typeof e!="object")return t;for(const n of Object.keys(t))e[n]&&typeof e[n]=="object"&&Object.assign(t[n],e[n]);return t}get(){return this.params}getTemperatureBounceFactor(e=this.params){const t=Number(e?.ballPhysics?.ballTemperatureC??36);return Math.max(.76,Math.min(1.18,1+(t-36)*.011))}setParam(e,t,n){this.params[e]&&(this.params[e][t]=n,this.presets[this.activePresetName]=structuredClone(this.params),this._persistPresets(),this._emitChange({section:e,key:t,value:n}))}selectPreset(e){return this.presets[e]?(this.activePresetName=e,this.params=this._mergeWithDefaults(this.presets[e]),this._persistPresets(),this._emitChange({type:"preset_select",name:e}),!0):!1}savePresetAs(e){const t=String(e||"").trim()||`Custom Preset ${Object.keys(this.presets).length+1}`;return this.presets[t]=structuredClone(this.params),this.activePresetName=t,this._persistPresets(),this._emitChange({type:"preset_save",name:t}),t}duplicateActivePreset(e=null){const t=e||`${this.activePresetName} (Copy)`;return this.savePresetAs(t)}resetModule(e){_n[e]&&(this.params[e]=structuredClone(_n[e]),this.presets[this.activePresetName]=structuredClone(this.params),this._persistPresets(),this._emitChange({type:"reset_module",section:e}))}resetAll(){this.params=structuredClone(_n),this.presets[this.activePresetName]=structuredClone(this.params),this._persistPresets(),this._emitChange({type:"reset_all"})}exportJSON(){return JSON.stringify({simVersion:this.version,exportedAt:new Date().toISOString(),presetName:this.activePresetName,params:this.params},null,2)}importJSON(e){const t=JSON.parse(e),n=t.params||t,s=t.presetName||`Imported ${new Date().toLocaleTimeString()}`;return this.params=this._mergeWithDefaults(n),this.presets[s]=structuredClone(this.params),this.activePresetName=s,this._persistPresets(),this._emitChange({type:"import_json",name:s}),s}recordExperimentResult(e){const t={id:`EXP-${this.experimentHistory.length+1}`,timestamp:new Date().toISOString(),simVersion:this.version,presetName:this.activePresetName,seed:this.params.rulesAndView.deterministicSeed,paramsSnapshot:structuredClone(this.params),...e};return this.experimentHistory.unshift(t),this.experimentHistory.length>25&&this.experimentHistory.pop(),t}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}_emitChange(e){for(const t of this.listeners)try{t(this.params,e,this)}catch(n){console.error("[TuningConfigStore] Listener error:",n)}}}new L0;const Cs=q.BALL_RADIUS*1.65,zo=q.HALF_WIDTH-Cs,bl=q.FRONT_WALL_Z+Cs,Rl=55,D0=i=>i.surface==="floor"||i.surface==="nick"||i.isNick,ko=i=>i.surface.startsWith("side_wall");class Cl{static solveDrive({contactPos:e,spin:t,params:n,isCrossRequest:s=!1}){return this._solve({contactPos:e,spin:t,params:n,isBoast:!1,isCrossRequest:s})}static solveBoast({contactPos:e,spin:t,params:n}){return this._solve({contactPos:e,spin:t,params:n,isBoast:!0,isCrossRequest:!1})}static _seed({contactPos:e,spin:t,params:n,isBoast:s,isCrossRequest:r}){const a=n.ballPhysics||{},o=Number(a.surfaceFriction??.8),c=Number(a.gravity??9.81),l=Number(a.magnusSpinCoupling??.012),h=Number(a.spinSurfaceBite??.024),f=s?.78:2.05,u=s?-3.5:3.8,d=s?-3.145:r?-2.8:2.8,g=e.z-bl,_=u-bl,m=c+t.x*l*8.5;let p;if(s){const x=Math.max(.76,Math.min(1.18,1+((a.ballTemperatureC??36)-36)*.011)),E=Math.min(.86,(a.sideWallRestitution??.66)*x),C=.88,R=zo-e.x,A=(2*zo+E/o*R)/(E/o*g+E/C*_)+.04,L=c+.75*t.x*l*8.5,S=c+.75*.68*t.x*l*8.5,T=P=>{const I=R/(A*P),B=(g-R/A)/(o*P),X=_/(o*C*P),Y=(f-e.y+m*(.5*I*I+o*I*B)+.5*L*B*B)/(I+o*B),K=o*(o*(Y-m*I)-L*B)+.75*t.x*h;return{vy:Y,floorY:f+K*X-.5*S*X*X}};let N=4,F=30,O=(N+F)/2;for(let P=0;P<20;P++)O=(N+F)/2,T(O).floorY>Cs?F=O:N=O;p=new v(A*O*1.14,T(O).vy,-O*1.14)}else{const x=_/(.82*g),E=c+.68*t.x*l*8.5,C=.5*o*m*x+.5*E*x*x,R=-t.x*h*x,A=Cs-f-o*x*(f-e.y),L=(-R+Math.sqrt(R*R-4*C*A))/(2*C),S=1.19*g/L;p=new v((d-e.x)*S/(g+o/.82*_),(f-e.y+.5*m*L*L)/L,-S)}if(p.toArray().every(Number.isFinite))return p;const M=Math.max(.25,Math.abs(g)/15);return new v((d-e.x)/(2*M),(f-e.y+.5*9.81*M*M)/M,-Math.max(1,Math.abs(g))/M)}static _probe({contactPos:e,vel:t,spin:n,params:s,isBoast:r,isCrossRequest:a}){const o=zr.simulateTrajectory({pos:e,vel:t,spin:n},s,null,{dt:.008333333333333333,maxTimeSec:3.3}),c=r?.78:2.05,l=r?-3.145:a?-2.8:2.8,h=r?-3.5:3.8,f=o.events.findIndex(O=>O.surface==="front_wall"||O.surface==="tin"),u=o.events.findIndex(D0),d=o.events[f],g=o.events[u],_=o.events.slice(0,u<0?void 0:u+1),m=o.events.slice(0,u<0?void 0:u),p=o.firstFloorBouncePos||o.finalPos;let M=p.x,x=p.z;m.some(O=>O.surface==="back_wall")&&(x=2*(q.BACK_WALL_Z-Cs)-x),r&&m.some(O=>ko(O)&&O.pos.x<0)&&(M=-2*zo-M);const E=[3*((d?d.pos.y:o.finalPos.y)-c),M-l,x-h].map(O=>Number.isFinite(O)?O:100),C=_.every(O=>!O.isOut&&!O.isTin&&O.surface!=="tin"),R=m.filter(ko),A=r?R.length===1&&R[0].pos.x>0&&o.events.indexOf(R[0])<f&&!m.some(O=>O.surface==="back_wall"):f===0&&!m.some(O=>ko(O)||O.surface==="back_wall"),L=!!d&&!!g&&!!o.firstFloorBouncePos&&f<u&&C&&A,S=!!g&&(g.surface==="nick"||g.isNick),T=S&&o.maxBounceHeightAfterFirst<.1&&!!o.secondFloorBouncePos&&o.secondFloorBouncePos.z<-1.5,N=L&&Math.abs(d.pos.y-c)<=.04&&Math.abs(x-h)<=.12&&(r?T:Math.abs(M-l)<=.06),F=E.reduce((O,P)=>O+P*P,0)+(L?0:50)+(r&&!S?.1:0);return{vel:t.clone(),residual:E,score:F,valid:L,converged:N,trueNick:S}}static _linearStep(e,t){const n=e.map((r,a)=>[...r,-t[a]]);if(!n.flat().every(Number.isFinite))return null;for(let r=0;r<3;r++){let a=r;for(let c=r+1;c<3;c++)Math.abs(n[c][r])>Math.abs(n[a][r])&&(a=c);if(Math.abs(n[a][r])<1e-9)return null;[n[r],n[a]]=[n[a],n[r]];const o=n[r][r];for(let c=r;c<4;c++)n[r][c]/=o;for(let c=0;c<3;c++){if(c===r)continue;const l=n[c][r];for(let h=r;h<4;h++)n[c][h]-=l*n[r][h]}}const s=n.map(r=>r[3]);return s.every(Number.isFinite)?s:null}static _solve(e){const t=e.contactPos.x<0?-1:1,n=e.contactPos.clone();n.x=Math.abs(n.x);const s=e.spin.clone();s.y*=t;const r={...e,contactPos:n,spin:s};let a=0,o=null,c=null;const l=d=>{a++;const g=this._probe({...r,vel:d});return(!c||g.score<c.score)&&(c=g),g.valid&&(!o||e.isBoast&&g.trueNick&&!o.trueNick||g.trueNick===o.trueNick&&g.score<o.score)&&(o=g),g};let h=l(this._seed(r));const f=[.16,.12,.16];for(let d=0;d<9&&!h.converged&&a+3<Rl;d++){const g=[[],[],[]];for(let M=0;M<3;M++){const x=h.vel.clone();x.setComponent(M,x.getComponent(M)+f[M]);const E=l(x);for(let C=0;C<3;C++)g[C][M]=(E.residual[C]-h.residual[C])/f[M]}const _=this._linearStep(g,h.residual);if(!_)break;const m=new v(ae.clamp(_[0],-3,3),ae.clamp(_[1],-2,2),ae.clamp(_[2],-3,3));let p=null;for(const M of[1,.5,.25]){if(a>=Rl)break;const x=l(h.vel.clone().addScaledVector(m,M));if(x.score<h.score){p=x;break}}if(!p)break;h=p}const u=(o||c).vel.clone();return u.x*=t,u}}const ht=Object.freeze({STRAIGHT_DRIVE:"STRAIGHT_DRIVE",CROSS_DRIVE:"CROSS_DRIVE",OFF_BACK_WALL_DRIVE:"OFF_BACK_WALL_DRIVE",VOLLEY_KILL:"VOLLEY_KILL",DISGUISED_DROP:"DISGUISED_DROP",COUNTER_DROP:"COUNTER_DROP",TWO_WALL_BOAST:"TWO_WALL_BOAST",BACK_WALL_BOAST:"BACK_WALL_BOAST",HIGH_LOB:"HIGH_LOB",SERVE:"SERVE"}),I0=Object.freeze({minPaceMps:9,maxPaceMps:15.5}),vr=Object.freeze({x:2.35,z:4.2}),Pl=Object.freeze([.5,2.5]),N0=2.6,Ll=1.14,U0=Object.freeze([30,35,40,45,50,55,60,65]),Dl=2,O0=Object.freeze([30,35,40,45,50,55,60,65,70,75,80]);class F0{constructor(e=Math.random){this.randomSource=e,this.prepStates={player:this._createPrepState(),opponent:this._createPrepState()}}_createPrepState(){return{active:!1,startedAt:0,durationSec:0,chargeNormalized:0,intendedFaceMode:"AUTO",aimBiasX:0}}getPrepState(e="player"){return this.prepStates[e]||this.prepStates.player}beginPreparation(e="player",t=0,n={}){const s=this.getPrepState(e);return s.active=!0,s.startedAt=t,s.durationSec=0,s.chargeNormalized=.15,n.faceMode&&(s.intendedFaceMode=n.faceMode),s}updatePreparation(e="player",t=.016,n={}){const s=this.getPrepState(e);if(!s.active)return s;const r=Number(n.shotMechanics?.prepFullChargeSec??.42);return s.durationSec+=t,s.chargeNormalized=Math.min(1,s.durationSec/Math.max(.1,r)),s}clearPreparation(e="player"){const t=this.getPrepState(e),n={...t};return t.active=!1,t.durationSec=0,t.chargeNormalized=0,n}computeServeExecution({actor:e,serviceSide:t="right",inputEvent:n={},params:s={}}){s.shotMechanics;const r=ae.clamp(Number(n.speed??1.15),.85,1.55),a=t==="left",o=a?1:-1,c=e.pos.clone().add(new v(a?.25:-.25,1.18,-.18)),l=o*(.45+Math.abs(Number(n.dirX||0))*.65),h=n.shotType==="lob"?3.25:2.38,f=q.FRONT_WALL_Z-c.z,u=l-c.x,d=h-c.y,g=ae.clamp(.32/Math.pow(r,.7),.22,.42),_=Number(s.ballPhysics?.gravity??9.81),m=u/g,p=f/g,M=(d+.5*_*g*g)/g;return{shotId:ht.SERVE,label:n.shotType==="lob"?"LOB SERVE":"CRISP SERVE",vel:new v(m,M,p),spin:new v(6,o*4,0),cutAngleDeg:8,forearmPronationDegPerSec:420*r,isDisguised:!1,timingGrade:"SWEET SPOT",speedKmh:Math.round(Math.hypot(m,M,p)*3.6)}}computeShotExecution({actor:e,ball:t,opponent:n,inputEvent:s={},prepSnapshot:r=null,params:a={}}){const o=a.shotMechanics||{},c=a.ballPhysics||{},l=Number(c.gravity??9.81),h=Number(o.spinMagnitudeScale??1),f=ae.clamp(Number(o.placementAssistStrength??.45),0,1),u=r?r.chargeNormalized:Number(s.prepCharge??.45),d=t.pos.clone();d.y=ae.clamp(d.y,q.BALL_RADIUS*1.65,Number(o.contactHeightReachMeters??2.15));const g=d.x>=0?1:-1,_=(t.bounceCountOnFloor||0)===0;d.z>2.65&&Math.abs(d.x)>1.55;const m=!!(t.hitBackWallThisShot&&t.vel.z<0),p=!!(m&&t.vel.y>=-.35),M=String(s.shotType||"").toLowerCase(),x=!!s.cutModifier||M==="slice"||M==="drop"||M==="disguised_drop"||!M&&Number(s.dirY??0)>.25&&Number(s.speed??1)<1.18,E=M==="boast"||M==="two_wall_boast"||M==="back_wall_boast"||!M&&Math.abs(Number(s.dirX??0))>.72,C=M==="lob"||!M&&Number(s.dirY??0)<-.62&&!_,R=M==="smash"||M==="kill"||!M&&_&&d.y>1.12&&Number(s.speed??1.15)>=1.25&&!x,A=M==="cross"||Number(s.dirX??0)*g<-.28&&!E,L=u>=.65&&(x||E);let S=ht.STRAIGHT_DRIVE,T="STRAIGHT DRIVE",N=Number(o.defaultDriveCutDeg??2),F=540,O=new v,P=new v,I=null;const B=q.FRONT_WALL_Z-d.z,X=M==="back_wall_boast"||d.z>=3.1&&!m&&Math.abs(d.x)>1.15||d.z>=3.48&&!m;if(E&&X){S=ht.BACK_WALL_BOAST,T="BACK-WALL BOAST",N=28,F=390;const Z=Math.max(.45,q.BACK_WALL_Z-d.z);O.set(g*6.8,5.15+Math.max(0,(.85-d.y)*1.4),Math.max(33.5,29+Z*2.2)),P.set(-14*h,g*8*h,0)}else if(E){S=ht.TWO_WALL_BOAST,T=L?"DISGUISED NICK BOAST":m?"OFF-BACK-WALL NICK BOAST":"SIDE-FRONT NICK BOAST",N=24,F=430;const Z=this._computeSideFrontNickBoastVector(d,g,a);O.copy(Z.vel),P.copy(Z.spin)}else if(x){S=L?ht.DISGUISED_DROP:ht.COUNTER_DROP,T=L?"DISGUISED DROP":m?"BACK-WALL DROP":_?"VOLLEY DROP":"SOFT CUT DROP",N=Number(o.defaultDropCutDeg??34),F=185;const Z=Math.abs(Number(s.dirX??0))>.25?Math.sign(Number(s.dirX)):_&&(s.volleyTargetCornerSign||Eu(d,n?.pos))||g,re=Z*ae.lerp(2.42,2.68,f),ne=ae.lerp(.88,.82,f),ge=Number(o.softDropSpeedMps??11.4),_e=ae.clamp(Math.abs(B)/ge,.36,.62),Me=re-d.x,Re=ne-d.y;O.set(Me/_e,(Re+.5*l*_e*_e)/_e,B/_e),P.set(-22*h,-Z*8*h,0)}else if(C){S=ht.HIGH_LOB,T=m?"BACK-WALL LOB":"HIGH LOB",N=Number(o.lobLaunchAngleDeg??38),F=240;const Z=this.solveCornerLob({contactPos:d,chargeNormalized:u,params:a});O.copy(Z.vel),P.copy(Z.spin),I={solveStatus:Z.solveStatus,solvedContactY:Z.solvedContactY,paceMps:Z.paceMps,cornerSign:Z.cornerSign}}else if(R){S=ht.VOLLEY_KILL,T="VOLLEY KILL",N=3,F=780;const Z=Math.abs(Number(s.dirX??0))>.2?Math.sign(Number(s.dirX)):g,re=Z*ae.lerp(2.58,2.76,f),ne=ae.lerp(.72,.66,f),ge=Number(o.maxKillSpeedMps??31),_e=ae.clamp(Math.abs(B)/ge,.16,.28),Me=re-d.x,Re=ne-d.y;O.set(Me/_e,(Re+.5*l*_e*_e)/_e,B/_e),P.set(10*h,-Z*6*h,0)}else{S=m?ht.OFF_BACK_WALL_DRIVE:A?ht.CROSS_DRIVE:ht.STRAIGHT_DRIVE,m?T=p?A?"RISING BACK-WALL CROSS":"RISING OFF-BACK-WALL DRIVE":A?"OFF-BACK-WALL CROSS":"OFF-BACK-WALL DRIVE":T=A?"CROSS-COURT DRIVE":"TIGHT RAIL DRIVE",N=Number(o.defaultDriveCutDeg??2),F=p?660:610;const Z=g*ae.lerp(2.65,2.92,f),re=-g*ae.lerp(2.25,2.65,f),ne=A?re:Z,ge=p?1.07:1,_e=Number(o.baseDriveSpeedMps??24.5)*ae.clamp(Number(s.speed??1.12),.92,1.32)*ge,Me=ae.clamp((m?1.82:1.72)+24.5/_e*.22,1.42,2.28),Re=ae.clamp(Math.abs(B)/_e,.24,.44),k=ne-d.x,dt=Me-d.y;O.set(k/Re,(dt+.5*l*Re*Re)/Re,B/Re),P.set(14*h,0,0),(m||_)&&O.copy(this._computeBackWallDriveVelocity({contactPos:d,spin:P,params:a,isCrossRequest:A}))}if(I)s.aiErrorMode==="OUT"&&(O.multiplyScalar(Ll),I.paceMps*=Ll,Object.assign(I,this.classifyExecutedLob({contactPos:d,vel:O,spin:P,cornerSign:I.cornerSign,params:a})),I.solveStatus==="ATTEMPT_OUT"&&(T=`${T} (OVERHIT OUT)`));else if(s.aiErrorMode==="TIN"&&B<-.5){const Z=Math.max(.18,Math.abs(B)/Math.max(10,Math.abs(O.z))),re=.24+this.randomSource()*.18;O.y=(re-d.y+.5*l*Z*Z)/Z,T=`${T} (TIN ERROR)`}else if(s.aiErrorMode==="OUT"&&B<-.5){const Z=Math.max(.22,Math.abs(B)/Math.max(10,Math.abs(O.z))),re=q.FRONT_WALL_OUT_Y+.14+this.randomSource()*.32;O.y=(re-d.y+.5*l*Z*Z)/Z,T=`${T} (OVERHIT OUT)`}else if(s.aiExecution&&s.aiWinnerMargin&&B<-.5&&!E){const Z=Math.max(.2,Math.abs(B)/Math.max(10,Math.abs(O.z))),re=.56+this.randomSource()*.1;O.y=(re-d.y+.5*l*Z*Z)/Z}const Y=x||R||S===ht.TWO_WALL_BOAST;let K=1;const Q=e?.pos&&Y&&!s.aiExecution&&!s.aiErrorMode;if(Q){const Z=Math.abs(d.x-e.pos.x),re=d.z-e.pos.z,ne=Math.max(0,Math.abs(Z-.55)-.16)/.5,ge=Math.max(0,Math.abs(re+.25)-.12)/.65,_e=Math.max(0,Math.hypot(e.vel?.x||0,e.vel?.z||0)-2)/4,Me=Math.max(0,.4-d.y,d.y-1.7)/.7;K=1-ae.clamp(Math.max(ne,ge,_e,Me),0,1),O.y+=(1-K)*1.15,O.multiplyScalar(1+(1-K)*.035)}if(s.aiExecution&&Y&&!s.aiErrorMode){const Z=a.movementAndAI||{},re=ae.degToRad((this.randomSource()*2-1)*Number(Z.aiAttackYawDeg??.75)),ne=ae.degToRad((this.randomSource()*2-1)*Number(Z.aiAttackElevationDeg??.5)),ge=1+(this.randomSource()*2-1)*Number(Z.aiAttackPaceVariation??.02),_e=O.length()*ge,Me=Math.atan2(O.x,-O.z)+re,Re=Math.atan2(O.y,Math.hypot(O.x,O.z))+ne;O.set(Math.sin(Me)*Math.cos(Re),Math.sin(Re),-Math.cos(Me)*Math.cos(Re)).multiplyScalar(_e)}_&&!T.includes("VOLLEY")&&(T=`${L?"DISGUISED ":""}VOLLEY ${x?"DROP":T.replace("DISGUISED ","")}`);const se=Math.round(O.length()*3.6),oe=I?null:s.aiErrorMode,G=oe==="TIN"?"CLIPPED TIN!":oe==="OUT"?"OVERHIT OUT!":Q?K>=.9?"BALANCED CONTACT ★":K>=.55?"LATE CONTACT • MORE MARGIN":"STRETCHED / RUSHED • LOOSE BALL":p?"RISING OFF BACK WALL ★":m?"OFF BACK WALL RETURN":L?"DISGUISED HOLD!":Math.abs(N)>=24?`OPEN CUT ${Math.round(N)}°`:"SWEET SPOT",J=I?`${G} • LOB ${I.solveStatus}${I.solvedContactY!==null?` @ ${I.solvedContactY.toFixed(2)}M`:""}`:G;return{shotId:S,label:T,vel:O,spin:P,cutAngleDeg:N,forearmPronationDegPerSec:F,isDisguised:L,isVolley:_,contactQuality:K,isOffBackWall:m,isRisingOffBackWall:p,prepDurationSec:r?r.durationSec:0,timingGrade:J,speedKmh:se,solveStatus:I?I.solveStatus:null,solvedContactY:I?I.solvedContactY:null,lobPaceMps:I?I.paceMps:null}}_computeBackWallDriveVelocity({contactPos:e,spin:t,params:n,isCrossRequest:s=!1}){return Cl.solveDrive({contactPos:e,spin:t,params:n,isCrossRequest:s})}solveCornerLob({contactPos:e,chargeNormalized:t,params:n}){const s=Tl&&Tl.LOB||I0,r=Number(s.minPaceMps??9),a=Number(s.maxPaceMps??15.5),o=ae.clamp(Number(t??.45),0,1),c=ae.lerp(r,a,o),l=new v(-2.5,0,0),h=[];for(const R of[-2,0,2]){const A=ae.clamp(c+R,r,a);h.some(L=>Math.abs(L-A)<1e-9)||h.push(A)}const f=35,u=[1,-1].map(R=>{const A={x:R*vr.x,z:vr.z};let L=A.x;const S=2*q.FRONT_WALL_Z-A.z;for(let T=0;T<2;T++){const N=this._simulateLobCandidate(e,this._lobLaunchVelocity(e,L,S,f,c),l,n);if(!N.landingPos)break;L-=N.landingPos.x-A.x}return{cornerSign:R,corner:A,aimX:L,mirrorZ:S}}),d=(R,A)=>{const L=[];for(const{cornerSign:S,corner:T,aimX:N,mirrorZ:F}of u)for(const O of R)for(const P of A){const I=this._lobLaunchVelocity(e,N,F,O,P),B=this._simulateLobCandidate(e,I,l,n);L.push({vel:I,paceMps:P,cornerSign:S,...this._scoreLobCandidate(B,T)})}return L},g=R=>R.reduce((A,L)=>A===null||L.cornerDist<A.cornerDist?L:A,null),_=R=>R.reduce((A,L)=>A===null||L.descentDeg>A.descentDeg+Dl||Math.abs(L.descentDeg-A.descentDeg)<=Dl&&L.paceMps<A.paceMps?L:A,null),m=R=>_(R.filter(A=>A.inCornerZone&&A.isLegalContact)),p=d(U0,h),M=[];for(let R=r;R<a;R+=1)M.push(R);M.push(a);const x=d(O0,M);let E=m([...p,...x]);const C=[...p,...x];return E=E||g(C.filter(R=>R.reachesCorner))||g(C),{vel:E.vel,spin:l,cornerSign:E.cornerSign,solvedContactY:E.solvedContactY,paceMps:E.paceMps,solveStatus:this._lobStatus(E)}}classifyExecutedLob({contactPos:e,vel:t,spin:n,cornerSign:s,params:r}){const a={x:s*vr.x,z:vr.z},o=this._scoreLobCandidate(this._simulateLobCandidate(e,t,n,r),a);return{solvedContactY:o.solvedContactY,solveStatus:this._lobStatus(o)}}_lobLaunchVelocity(e,t,n,s,r){const a=t-e.x,o=n-e.z,c=Math.max(.8,Math.hypot(a,o)),l=s*Math.PI/180,h=r*Math.cos(l);return new v(a/c*h,r*Math.sin(l),o/c*h)}_simulateLobCandidate(e,t,n,s){const r=.008333333333333333,a={pos:e.clone(),vel:t.clone(),spin:n.clone(),inPlay:!0,bounceCountOnFloor:0,wallHitCountThisShot:0};let o=null,c=null,l=1/0,h=-1/0,f=!1;for(let u=0;u<3/r&&!c;u++){const d=a.vel.clone();zr.stepBallPhysics(a,r,s,null,{onCollision:g=>{!o&&(g.surface==="front_wall"||g.surface==="tin")?o={y:g.pos.y,isTin:g.surface==="tin"}:!c&&g.surface==="back_wall"?f=!0:!c&&(g.surface==="floor"||g.surface==="nick")&&(c=g.pos.clone(),h=Math.atan2(-d.y,Math.hypot(d.x,d.z))*180/Math.PI)}}),o&&!c&&a.pos.z>=Pl[0]&&a.pos.z<=Pl[1]&&(l=Math.min(l,a.pos.y))}return{frontContact:o,landingPos:c,postWallTBandMinY:l,descentDeg:h,backWallBeforeLanding:f,finalPos:a.pos.clone()}}_scoreLobCandidate(e,t){const n=e.landingPos||e.finalPos,s=!!e.landingPos&&!e.backWallBeforeLanding&&Math.abs(e.landingPos.x)>=1.6&&Math.sign(e.landingPos.x)===Math.sign(t.x)&&e.landingPos.z>=3,r=e.frontContact?e.frontContact.y:null;return{solvedContactY:r,isLegalContact:!!e.frontContact&&!e.frontContact.isTin&&r<q.FRONT_WALL_OUT_Y,inCornerZone:s,reachesCorner:s&&Number.isFinite(e.postWallTBandMinY)&&e.postWallTBandMinY>N0,cornerDist:Math.hypot(n.x-t.x,n.z-t.z),descentDeg:e.descentDeg}}_lobStatus(e){return e.isLegalContact&&e.reachesCorner?"LEGAL_CORNER":e.isLegalContact&&e.inCornerZone?"CATCHABLE_CORNER":this._classifyLobAttempt(e)}_classifyLobAttempt(e){return e.solvedContactY!==null&&e.solvedContactY>=q.FRONT_WALL_OUT_Y?"ATTEMPT_OUT":"ATTEMPT_SHORT"}_computeSideFrontNickBoastVector(e,t,n={}){const s=Number(n.shotMechanics?.spinMagnitudeScale??1),r=new v(-12*s,t*14*s,0);return{vel:Cl.solveBoast({contactPos:e,spin:r,params:n}),spin:r}}}const Ho=new v,xs=new v,Il=new zn,Nl=new zn;function B0(i,e){const t=i.rig;if(!t||!i.racketPivot||!i.racketKinematics)return;const n=i.handedness==="left",s=n?t.handLPivot:t.handRPivot,r=n?t.handRPivot:t.handLPivot;if(!s?.parent||!r?.parent)return;i.root.updateMatrixWorld(!0);const a=i.racketMesh||i.racketPivot;Ho.set(0,.08,0),a.localToWorld(Ho),s.position.copy(s.parent.worldToLocal(Ho)),a.getWorldQuaternion(Il),s.parent.getWorldQuaternion(Nl),s.quaternion.copy(Nl.invert().multiply(Il));const o=i.racketKinematics,c=i.strokeMotion?.phase!=="idle"?i.strokeMotion?.side:o.swingActive?o.swingSide:o.anticipationSide;xs.copy(o.offHandTargetPos),c==="backhand"&&!(o.isServe&&o.swingActive)&&xs.set(n?-.42:.42,.88,-.28),i.racketPivot.parent.localToWorld(xs),r.parent.worldToLocal(xs),(!i.freeHandPose||i.freeHandSide!==i.handedness)&&(i.freeHandPose=r.position.clone(),i.freeHandSide=i.handedness),i.freeHandPose.lerp(xs,1-Math.exp(-16*Math.max(0,e))),r.position.copy(i.freeHandPose),i.root.updateMatrixWorld(!0)}class z0{constructor(e="opponent",t=Math.random){this.role=e,this.randomSource=t,this.resetMemory()}resetMemory(){this.playerShotHistory=[],this.ownShotHistory=[],this.anticipatedBiasZ=0,this.anticipatedBiasX=0,this.reactionTimerSec=0,this.currentIntercept=new v(0,.8,1.8),this.hasValidIntercept=!1,this.lastObservedStrokeCount=-1,this.lastLetAppealStroke=-1}recordPlayerShot(e,t,n={}){const s=n.movementAndAI||{},r=Math.max(1,Number(s.aiPatternMemoryLength??4)),a=Number(s.aiAnticipationStrength??.68),o=Number(s.aiReactionDelayMs??195)/1e3,c=e.shotId===ht.STRAIGHT_DRIVE||e.shotId===ht.CROSS_DRIVE||e.shotId===ht.OFF_BACK_WALL_DRIVE||e.shotId===ht.HIGH_LOB,l=e.shotId===ht.DISGUISED_DROP||e.shotId===ht.COUNTER_DROP||e.shotId===ht.TWO_WALL_BOAST||e.shotId===ht.BACK_WALL_BOAST||e.shotId===ht.VOLLEY_KILL,f=this.playerShotHistory.filter(m=>m.isDeepDrive).length>=2&&(this.anticipatedBiasZ>.18||l),u=this.playerShotHistory.length>0&&this.playerShotHistory[this.playerShotHistory.length-1].sideX!==Math.sign(t.pos.x||1);for(l&&(e.isDisguised||f)?this.reactionTimerSec=o*(1.45+a*.55):l&&u?this.reactionTimerSec=o*1.15:this.reactionTimerSec=o*.52,this.playerShotHistory.push({shotId:e.shotId,isDeepDrive:c,isShortAttack:l,sideX:Math.sign(t.pos.x||1)});this.playerShotHistory.length>r;)this.playerShotHistory.shift();const d=this.playerShotHistory.filter(m=>m.isDeepDrive).length/Math.max(1,this.playerShotHistory.length),g=this.playerShotHistory.filter(m=>m.isShortAttack).length/Math.max(1,this.playerShotHistory.length),_=Number(s.aiFrontCourtCreep??.38);this.anticipatedBiasZ=(d*.62-g*_)*a,this.anticipatedBiasX=(this.randomSource()-.5)*.28}observePlayerPreparation(e,t,n,s={}){if(!n||!n.active)return;const r=e?.role||this.role||"opponent",a=Number(s.movementAndAI?.aiAnticipationStrength??.68);if(n.chargeNormalized>.55){const o=Ft.getTRecoveryPosition(s,r),c=.35*n.chargeNormalized*a;e.targetPos.set(o.x-Math.sign(t.pos.x||1)*.25,0,ae.clamp(o.z+this.anticipatedBiasZ+c,-1.5,3.2))}}updateAI({opponent:e,player:t,ball:n,dt:s,params:r,predictedTrajectory:a,rulesEngine:o=null,onCallAILet:c=null,onPlanAIShot:l=null,onExecuteAIShot:h}){if(!n||!n.inPlay||!e)return;const f=e.role||this.role||"opponent";if(n.lastHitter===f){e.strokeWindupYaw=0;const A=Ft.getTRecoveryPosition(r,f),L=n.pos.x>=0?-1:1;e.targetPos.set(ae.clamp(A.x+this.anticipatedBiasX+L*.55,-1.8,1.8),0,ae.clamp(A.z+this.anticipatedBiasZ+.22,-1.2,3.1));return}if(this.reactionTimerSec>0){this.reactionTimerSec=Math.max(0,this.reactionTimerSec-s);return}const u=mc({actor:e,opponent:t,ball:n,predictedTrajectory:a,params:r});if(u){e.strokeMotion?.pending||l?.(u),this.currentIntercept.copy(u.contactPos),e.targetPos.copy(u.targetPos);const A=Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z);if(u.contactTimeSec<=.12&&A<=1.15&&n.hitFrontWallThisShot&&e.swingCooldown<=0){const L=this.chooseTacticalShot({opponent:e,player:t,ball:n,params:r,distXZ:A,volleyPlan:u});h?.(L)}return}const d=!!(a?.willHitBackWallBeforeSecondBounce&&a?.optimalBackWallStrikePos);if(n.hitBackWallThisShot&&n.vel.z<0){this.currentIntercept.copy(n.pos);const A=this.currentIntercept.x>=0?-.38:.38;e.targetPos.set(ae.clamp(this.currentIntercept.x+A,-2.78,2.78),0,ae.clamp(this.currentIntercept.z+.12,-3.9,4.45))}else if(d){this.currentIntercept.copy(a.optimalBackWallStrikePos);const A=this.currentIntercept.x>=0?-.38:.38;e.targetPos.set(ae.clamp(this.currentIntercept.x+A,-2.78,2.78),0,ae.clamp(this.currentIntercept.z+.12,-3.9,4.45))}else{this.currentIntercept.copy(Ft.remainingBounceContact(a,n));const A=this.currentIntercept.x>=0?-.38:.38;e.targetPos.set(ae.clamp(this.currentIntercept.x+A,-2.78,2.78),0,ae.clamp(this.currentIntercept.z+.15,-3.9,4.45))}{const A=Ft._estimateContactTimeSec(a,this.currentIntercept,n);Ft._applyTimedArrival(e,this.currentIntercept,A,r)}if(!n.hitFrontWallThisShot||e.swingCooldown>0||d&&!n.hitBackWallThisShot&&n.pos.z>.85&&n.vel.z>2.2||n.hitBackWallThisShot&&n.vel.z<0&&q.BACK_WALL_Z-n.pos.z<.32&&n.vel.y>.45)return;const g=Math.hypot(n.pos.x-e.pos.x,n.pos.z-e.pos.z),_=n.pos.y>=.12&&n.pos.y<=2.15,p=!!(n.hitBackWallThisShot&&n.vel.z<0)||n.vel.z>-2.5||n.bounceCountOnFloor>=1,M=n.bounceCountOnFloor===0&&n.pos.y>1.02&&n.pos.y<=1.9&&n.pos.z<1.4&&(t?.pos?.z??0)>1.6,x=n.pos.y>1.02,E=n.hitBackWallThisShot&&n.vel.z<0,C=n.pos.y<=.72||n.pos.y<1.15&&n.vel.y<-.35;if(!(n.bounceCountOnFloor===0&&x&&!M||E&&!C)&&g<=1.72&&_&&p){if(o&&typeof c=="function"&&this.lastLetAppealStroke!==n.rallyStrokeCount){const L=o.evaluateInterference(e,t,n);if(L&&L.interference&&(this.lastLetAppealStroke=n.rallyStrokeCount,this.randomSource()<.78)){c(f,L);return}}const A=this.chooseTacticalShot({opponent:e,player:t,ball:n,params:r,distXZ:g});typeof h=="function"&&h(A)}}chooseTacticalShot({opponent:e,player:t,ball:n,params:s={},distXZ:r=1,volleyPlan:a=null}){const o=Number(s.movementAndAI?.aiAggression??.58),c=t.pos.z-q.FRONT_WALL_Z,l=Math.abs(t.pos.x-e.pos.x),h=n.pos.z<1.05,f=n.bounceCountOnFloor===0&&n.pos.y>1.08&&n.pos.z<1.25,u=!!(n.hitBackWallThisShot&&n.vel.z<0),d=Number(n.rallyStrokeCount||0);let g=0;for(let L=this.ownShotHistory.length-1;L>=0;L--){const S=this.ownShotHistory[L];if(S==="topspin"||S==="cross")g++;else break}const _=this.ownShotHistory[this.ownShotHistory.length-1]||"",m=r>1.32||n.pos.y<.42||this.reactionTimerSec>.01,p=Math.min(.08,Math.max(0,(d-4)*.012)),M=(m?.095:.045)+p;let x=null;const E=g>=2||d>=4&&this.randomSource()<.52||this.randomSource()<.34;if(a)x={shotType:a.shotType,speed:a.shotType==="drop"?.86:1.16,cutModifier:a.shotType==="drop",dirX:a.shotType==="drop"?a.targetCornerSign*.62:Math.sign(n.pos.x||1)*.34,prepCharge:.78};else if(u){const L=this.randomSource(),S=n.pos.x>=0?.34:-.34;L<.55?x={shotType:"topspin",speed:1.18+this.randomSource()*.16,dirX:S,prepCharge:.85}:L<.7?x={shotType:"cross",speed:1.15+this.randomSource()*.14,dirX:-S*1.85,prepCharge:.82}:L<.82?x={shotType:"lob",speed:1.06,dirX:n.pos.x>=0?-.58:.58,prepCharge:.65}:L<.91?x={shotType:"boast",speed:1.18,dirX:n.pos.x>=0?.82:-.82,prepCharge:.76}:x={shotType:"disguised_drop",cutModifier:!0,speed:.92,dirX:-S*1.8,prepCharge:.85}}else if(f&&this.randomSource()<Math.max(.48,o*.88))x=this.randomSource()<.35?{shotType:"disguised_drop",cutModifier:!0,speed:.86,dirX:n.pos.x>=0?.68:-.68,prepCharge:.78}:{shotType:"kill",speed:1.34+this.randomSource()*.12,dirX:(this.randomSource()<.4?-1:1)*(n.pos.x>=0?.72:-.72),prepCharge:.42};else if(c>5.15&&h||E&&n.pos.z<2.2){const L=this.randomSource();L<.44?x={shotType:"disguised_drop",cutModifier:!0,speed:.86+this.randomSource()*.08,dirX:(this.randomSource()<.3?-1:1)*(n.pos.x>=0?.62:-.62),prepCharge:.88}:L<.76?x={shotType:"boast",speed:1.16+this.randomSource()*.08,dirX:n.pos.x>=0?.78:-.78,prepCharge:.75}:L<.9?x={shotType:"kill",speed:1.32,dirX:n.pos.x>=0?-.68:.68,prepCharge:.55}:x={shotType:"lob",speed:1.05,dirX:n.pos.x>=0?-.65:.65,prepCharge:.7}}else if(n.pos.z>1.55&&Math.abs(n.pos.x)>1.45||E){const L=e.pos.z>=3.15||n.pos.z>=3.05,S=this.randomSource();S<.42?x={shotType:L?"back_wall_boast":"boast",speed:1.16,dirX:n.pos.x>=0?.85:-.85,prepCharge:.68}:S<.68?x={shotType:"disguised_drop",cutModifier:!0,speed:.88,dirX:n.pos.x>=0?.58:-.58,prepCharge:.84}:S<.85&&(x={shotType:"lob",speed:1.06,dirX:n.pos.x>=0?-.62:.62,prepCharge:.64})}if(!x){const L=_==="topspin"?this.randomSource()<.64:l<.95&&this.randomSource()<.48;x={shotType:L?"cross":"topspin",speed:1.12+this.randomSource()*.16,dirX:L?n.pos.x>=0?-.58:.58:n.pos.x>=0?.35:-.35,prepCharge:.78}}this.ownShotHistory.push(x.shotType),this.ownShotHistory.length>5&&this.ownShotHistory.shift();const C=x.shotType==="disguised_drop"||x.shotType==="drop"||x.shotType==="kill"||x.shotType==="boast",R=x.shotType==="lob"||x.shotType==="cross"||x.shotType==="topspin",A=this.randomSource();return C&&A<M*1.15?x.aiErrorMode="TIN":R&&A<M*.85?x.aiErrorMode="OUT":C&&this.randomSource()<Number(s.movementAndAI?.aiWinnerMarginChance??.2)&&(x.aiWinnerMargin=!0),x.aiExecution=!0,x}}const{Vector3:Bt,Quaternion:k0,Group:Tu,Mesh:H0,MeshStandardMaterial:wu}=p0,Au=new Bt(0,1,0),mi=Math.PI*2,Vt=ae.clamp,Qn=i=>{const e=Vt(i,0,1);return e*e*(3-2*e)},Vo=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ke=Array.from({length:24},()=>new Bt),Ul=new k0,V0=new yi(1,24,16),W0=new yi(1,12,8),G0={player:{skin:"#c49171",hair:"#33251e",jersey:"#cb3d3c",shorts:"#26292e",handedness:"right"},opponent:{skin:"#855b43",hair:"#201b1b",jersey:"#277cb9",shorts:"#252f41",handedness:"right"}};function Kt(i,e=.85,t=0){return new wu({color:i,roughness:e,metalness:t})}function pt(i,e,t=0,n=0,s=0){const r=new Tu;return r.name=e,r.position.set(t,n,s),i.add(r),r}function Wt(i,e,t,n){const s=new H0(t,n);return s.name=e,s.castShadow=s.receiveShadow=!0,i.add(s),s}function st(i,e,t,n,s,r,a,o,c,l=!0){const h=Wt(i,e,l?V0:W0,t);return h.position.set(n,s,r),h.scale.set(a,o,c),h}function pn(i,e=24){const t=[],n=[];for(const[r,a,o,c=0]of i)for(let l=0;l<e;l++){const h=l*mi/e;t.push(Math.sin(h)*a,r,Math.cos(h)*o+c)}for(let r=0;r<i.length-1;r++)for(let a=0;a<e;a++){const o=r*e+a,c=r*e+(a+1)%e,l=(r+1)*e+a,h=(r+1)*e+(a+1)%e;n.push(o,c,l,c,h,l)}const s=new Mt;return s.setAttribute("position",new je(t,3)),s.setIndex(n),s.computeVertexNormals(),s}const wt={pelvis:pn([[-.14,.001,.001],[-.125,.11,.088],[-.09,.165,.112],[-.025,.174,.116],[.08,.148,.099],[.09,.001,.001]]),waist:pn([[-.025,.001,.001],[0,.145,.102],[.08,.135,.09],[.14,.146,.095],[.15,.001,.001]]),chest:pn([[-.025,.001,.001],[0,.14,.1],[.075,.157,.108],[.16,.188,.123],[.225,.207,.115],[.265,.193,.1],[.295,.105,.08],[.307,.001,.001]]),thigh:pn([[0,.075,.08],[.13,.091,.095],[.35,.083,.084],[.65,.061,.067],[.87,.049,.054],[1,.043,.048]]),short:pn([[0,.085,.087],[.1,.104,.108],[.38,.09,.096],[.64,.073,.077],[.69,.07,.075]]),shin:pn([[0,.047,.05],[.2,.06,.065,-.008],[.37,.066,.064,-.014],[.64,.045,.046,-.008],[.88,.03,.032],[1,.028,.031]]),sock:pn([[.78,.038,.04],[.82,.037,.039],[.92,.033,.035],[1,.033,.037]]),upperArm:pn([[0,.051,.05],[.15,.063,.058],[.38,.057,.054],[.65,.045,.043],[.87,.035,.036],[1,.032,.033]],18),sleeve:pn([[0,.066,.067],[.15,.073,.069],[.3,.067,.064],[.43,.059,.056]],18),forearm:pn([[0,.033,.034],[.18,.045,.043],[.4,.041,.038],[.7,.029,.027],[1,.023,.024]],18)},Ji={x:.084,y:.116,z:.093};function ji(i,e){return Ji.z*Math.sqrt(Math.max(0,1-(i/Ji.x)**2-(e/Ji.y)**2))}function X0(){const i=[0,0,ji(0,0)+.0015],e=[.5,.5],t=[],n=16,s=64,r=.076,a=.102;for(let c=1;c<=n;c++)for(let l=0;l<s;l++){const h=l*mi/s,f=c/n,u=a*f*Math.sin(h),d=r*f*Math.cos(h)*(u<-.035?1+.22*(u+.035)/.067:1);i.push(d,u,ji(d,u)+.002),e.push(.5+d/(2*r),.5+u/(2*a))}for(let c=0;c<s;c++)t.push(0,1+c,1+(c+1)%s);for(let c=1;c<n;c++)for(let l=0;l<s;l++){const h=1+(c-1)*s+l,f=1+(c-1)*s+(l+1)%s,u=h+s,d=f+s;t.push(h,u,f,f,u,d)}const o=new Mt;return o.setAttribute("position",new je(i,3)),o.setAttribute("uv",new je(e,2)),o.setIndex(t),o.computeVertexNormals(),o}function Y0(){const i=[],e=[];for(let r=0;r<=20;r++)for(let a=0;a<=48;a++){const o=a*mi/48,c=(Math.cos(o)+1)/2,l=ae.lerp(1.87,.92,c**1.9)+Math.sin(o*3)*.024*c,h=r/20*l,f=1+.018*Math.sin(o*7+h*4)*Math.sin(h);i.push(Math.sin(o)*Math.sin(h)*.089*f,Math.cos(h)*.122,Math.cos(o)*Math.sin(h)*.1*f)}for(let r=0;r<20;r++)for(let a=0;a<48;a++){const o=r*49+a,c=o+1,l=o+48+1,h=l+1;e.push(o,l,c,c,l,h)}const s=new Mt;return s.setAttribute("position",new je(i,3)),s.setIndex(e),s.computeVertexNormals(),s}function q0(i,e){st(i,"Cranium",e.skin,0,0,0,Ji.x,Ji.y,Ji.z);for(const o of[-1,1])st(i,"Ear",e.skin,o*.084,-.01,.005,.015,.032,.023),st(i,"Ear shadow",e.lip,o*.093,-.011,.018,.0045,.016,.007,!1);const t=Wt(i,"Hair cap",Y0(),e.hair);t.material.side=zt;const n=pt(i,"Procedural facial features"),s=pt(n,"Eyes");for(const o of[-1,1]){const c=o*.034,l=.013,h=ji(c,l)-.001;st(s,"Eye socket",e.lip,c,l,h,.021,.012,.007,!1),st(s,"Eye white",e.eye,c,l,h+.006,.018,.008,.007,!1),st(s,"Iris",e.iris,c,l,h+.012,.0065,.0065,.003,!1),st(s,"Pupil",e.pupil,c,l,h+.014,.0033,.0033,.0015,!1),st(s,"Glint",e.eye,c-.0015,l+.002,h+.015,.0016,.0016,.001,!1);const f=st(n,"Brow",e.hair,c,.035,ji(c,.035)+.002,.021,.004,.004,!1);f.rotation.z=o*-.085}st(n,"Nasal bridge",e.skin,0,-.007,.094,.012,.031,.013),st(n,"Nose tip",e.skin,0,-.026,.111,.018,.012,.012);for(const o of[-1,1])st(n,"Nose ala",e.skin,o*.011,-.032,.103,.008,.008,.01,!1);st(n,"Upper lip",e.lip,0,-.059,ji(0,-.059)+.004,.025,.0045,.006,!1),st(n,"Lower lip",e.lip,0,-.065,ji(0,-.065)+.006,.024,.005,.007,!1);const r=new wu({color:16777215,roughness:.9,transparent:!0,depthWrite:!1,side:zt,polygonOffset:!0,polygonOffsetFactor:-1}),a=Wt(i,"Local photo face projection",X0(),r);return a.visible=!1,a.castShadow=!1,a.renderOrder=2,{head:i,features:n,patch:a,hair:t}}function K0(i){let e=null,t=null,n=0,s={scale:1,x:0,y:0};function r(){if(!e)return;const a=document.createElement("canvas");a.width=512,a.height=512;const o=a.getContext("2d"),c=e.naturalWidth||e.width,l=e.naturalHeight||e.height,h=Math.max(a.width/c,a.height/l)*s.scale,f=c*h,u=l*h;o.drawImage(e,(512-f)*.5-s.x*Math.max(0,f-512)*.5,(512-u)*.5-s.y*Math.max(0,u-512)*.5,f,u),o.globalCompositeOperation="destination-in";const d=o.createRadialGradient(256,256,175,256,256,256);d.addColorStop(0,"rgba(0,0,0,1)"),d.addColorStop(.75,"rgba(0,0,0,1)"),d.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=d,o.fillRect(0,0,512,512),t?.dispose(),t=new cc(a),t.colorSpace=ut,t.anisotropy=4,i.patch.material.map=t,i.patch.material.needsUpdate=!0,i.features.visible=!1,i.patch.visible=!0}return{version:1,anchor:i.head,get hasPhoto(){return!!e},get crop(){return{...s}},async setPhoto(a){if(!a||!/^image\/(jpeg|png|webp)$/i.test(a.type))throw new Error("Choose a JPEG, PNG or WebP portrait.");if(a.size>20*1024*1024)throw new Error("Choose an image smaller than 20 MB.");const o=++n,c=URL.createObjectURL(a),l=new Image;try{return l.src=c,await l.decode(),o!==n?!1:(e=l,s={scale:1,x:0,y:0},r(),!0)}finally{URL.revokeObjectURL(c)}},setCrop(a){return s={scale:Vt(Number(a.scale??s.scale)||1,1,3),x:Vt(Number(a.x??s.x)||0,-1,1),y:Vt(Number(a.y??s.y)||0,-1,1)},r(),{...s}},clear(){++n,e=null,s={scale:1,x:0,y:0},t?.dispose(),t=null,i.patch.material.map=null,i.patch.material.needsUpdate=!0,i.patch.visible=!1,i.features.visible=!0},dispose(){this.clear()}}}function Z0(i,e){st(i,"Rubber outsole",e.sole,0,-.063,.068,.059,.013,.135),st(i,"Court shoe upper",e.shoe,0,-.026,.058,.056,.043,.126),st(i,"Heel",e.shoe,0,-.017,-.033,.049,.059,.068),st(i,"Toe cap",e.sole,0,-.042,.137,.054,.021,.048);for(let t=0;t<3;t++)st(i,"Lace",e.sole,0,.014-t*.005,.039+t*.022,.036,.003,.004,!1)}function j0(i,e,t=1){st(i,"Closed hand",e.skin,0,0,0,.043,.056,.034),st(i,"Thumb",e.skin,.033*t,-.007,.021,.016,.037,.016,!1).rotation.z=-.3*t;for(let n=0;n<3;n++)st(i,"Finger knuckle",e.skin,-.025*t,-.027+n*.023,.026,.021,.011,.017,!1)}function $0(i,e){const t=pt(i,"Racket mesh"),n=Kt(1974823,.75),s=Kt(e,.43,.24),r=new ac({color:14082528,transparent:!0,opacity:.82}),a=Wt(t,"Wrapped grip",new Os(.015,.019,.17,12),n);a.position.y=.085;for(let u=0;u<9;u++){const d=Wt(t,"Grip wrap",new jr(.0165,.0012,6,12),n);d.rotation.x=Math.PI/2,d.position.y=.02+u*.017}const o=Wt(t,"Graphite shaft",new Os(.008,.012,.205,12),s);o.position.y=.227;const c=(u,d,g=.006)=>{const _=new uc(d);return Wt(t,u,new $r(_,Math.max(8,d.length*3),g,8,_.closed),s)};c("Yoke L",[new Bt(0,.255,0),new Bt(-.032,.315,0),new Bt(-.068,.384,0)],.008),c("Yoke R",[new Bt(0,.255,0),new Bt(.032,.315,0),new Bt(.068,.384,0)],.008);const l=[];for(let u=0;u<=48;u++){const d=u/48*mi;l.push(new Bt(.128*Math.cos(d),.55+.205*Math.sin(d),0))}c("Racket hoop",l,.008);const h=[];for(let u=-.105;u<=.105+1e-4;u+=.014){const d=.196*Math.sqrt(1-(u/.119)**2);h.push(u,.55-d,0,u,.55+d,0)}for(let u=-.18;u<=.18+1e-4;u+=.015){const d=.119*Math.sqrt(1-(u/.196)**2);h.push(-d,.55+u,0,d,.55+u,0)}const f=new Mt;return f.setAttribute("position",new je(h,3)),t.add(new pu(f,r)),t}function xr(i,e,t,n,s,r,a,o,c){const l=pt(i,e+" upper segment"),h=pt(i,e+" lower segment");Wt(l,e+" upper anatomy",t,a.skin),s&&Wt(l,e+" clothing",s,c?a.shorts:a.jersey),Wt(h,e+" lower anatomy",n,a.skin),r&&Wt(h,e+" sock",r,a.sole);const f=st(i,e+(c?" knee":" elbow"),a.skin,0,0,0,c?.048:.033,c?.049:.033,c?.052:.037,!1),u=st(i,e+(c?" hip":" shoulder"),c?a.shorts:a.jersey,0,0,0,c?.086:.063,c?.074:.063,c?.079:.062,!1);return c?Z0(o,a):j0(o,a,e.startsWith("Left")?-1:1),{upper:l,lower:h,joint:f,ball:u,endPivot:o}}function Ol(i,e=new Bt,t={}){const n={...G0[i==="player"?"player":"opponent"],...t,version:1},s=new Tu;s.name=i+" athlete root",s.position.copy(e),s.rotation.y=Math.PI;const r=pt(s,"Anatomical presentation"),a={skin:Kt(n.skinColor||n.skin,.87),hair:Kt(n.hairColor||n.hair,.91),jersey:Kt(n.jerseyColor||n.shirtColor||n.jersey,.9),shorts:Kt(n.shorts,.91),lip:Kt(8409411,.9),eye:Kt(15523792,.4),iris:Kt(4535082,.38),pupil:Kt(1446931,.4),shoe:Kt(13555158,.9),sole:Kt(15329243,.99),trim:Kt(15725550,.8)},o=pt(r,"Pelvic anchor",0,.94,0);Wt(o,"Pelvis and shorts",wt.pelvis,a.shorts);const c=pt(o,"Waist",0,.055,0);Wt(c,"Abdominal shirt",wt.waist,a.jersey);const l=pt(c,"Independent thorax",0,.14,0);Wt(l,"Thorax shirt",wt.chest,a.jersey).scale.y=1.17,st(l,"Neckline",a.trim,0,.34,0,.072,.024,.075);const h=pt(l,"Cervical anchor",0,.34,0);st(h,"Neck",a.skin,0,.042,0,.054,.072,.054);const f=pt(h,"Head attachment",0,.139,0),u=q0(f,a),d=pt(r,"Left ankle",.17,.078,.02),g=pt(r,"Right ankle",-.17,.078,.02),_=pt(r,"Left hand",.35,1.05,.22),m=pt(r,"Right hand",-.35,1.05,.22),p=pt(l,"Left shoulder",.189,.282,0),M=pt(l,"Right shoulder",-.189,.282,0),x=pt(o,"Left hip",.098,-.075,0),E=pt(o,"Right hip",-.098,-.075,0),C=xr(r,"Left leg",wt.thigh,wt.shin,wt.short,wt.sock,a,d,!0),R=xr(r,"Right leg",wt.thigh,wt.shin,wt.short,wt.sock,a,g,!0),A=xr(r,"Left arm",wt.upperArm,wt.forearm,wt.sleeve,null,a,_,!1),L=xr(r,"Right arm",wt.upperArm,wt.forearm,wt.sleeve,null,a,m,!1),S=pt(s,"Racket pivot",-.34,1.05,.22),T=$0(S,i==="player"?14248523:4685742),N={hipPivot:o,waist:c,chest:l,neckPivot:h,head:f,footLPivot:d,footRPivot:g,handLPivot:_,handRPivot:m,hipL:x,hipR:E,shoulderL:p,shoulderR:M,legL:C,legR:R,armL:A,armR:L,mats:a,face:K0(u),gait:[{mode:null,anchor:new Bt,start:new Bt},{mode:null,anchor:new Bt,start:new Bt}],walkBlend:0,thoraxYaw:0,headYaw:0,headPitch:0,diagnostics:{},footYaw:[0,0],lastPhase:"idle"},F={role:i,sideSign:1,handedness:n.handedness==="left"?"left":"right",root:s,model:r,parts:{head:f,torso:l,handL:_,handR:m,footL:d,footR:g},racketPivot:S,racketMesh:T,rig:N,profile:n,pos:e.clone(),vel:new Bt,targetPos:e.clone(),maxSpeed:6.8,stridePhase:0,swingTimer:0,swingDuration:.34,swingType:"forehand",swingCooldown:0};return Ru(F,1/120),Cu(F,null),F}function J0(i,e={}){const t=i.profile,n={skin:e.skin??e.skinColor,hair:e.hair??e.hairColor,jersey:e.jersey??e.jerseyColor??e.shirtColor,shorts:e.shorts??e.shortsColor};for(const[s,r]of Object.entries(n))r!=null&&(i.rig.mats[s].color.set(r),t[s]=r);return(e.handedness==="left"||e.handedness==="right")&&(i.handedness=e.handedness,t.handedness=e.handedness),{...t}}const Q0=(i,e)=>i.rig.face.setPhoto(e),bu=(i,e)=>i.rig.face.setCrop(e),e_=i=>i.rig.face.clear();function Fl(i,e,t,n,s){const r=i.rig,a=e?r.footRPivot:r.footLPivot,o=r.gait[e],c=e?-1:1,l=r.walkBlend,f=((i.stridePhase+e*Math.PI)%mi+mi)%mi,u=f<Math.PI?"stance":"swing",d=Ke[0].set(c*.16,.078,.03);if(i.model.localToWorld(d),t==="swing"||t==="recover"||l<.08){o.mode=null;const m=n>.2?Math.cos(f)*.17*l:0;a.position.set(c*.16,.078+Math.max(0,-Math.sin(f))*.075*l,.025+m),a.rotation.set(0,c*.07,0);return}o.mode||(o.anchor.copy(a.getWorldPosition(Ke[1])),o.start.copy(o.anchor),o.mode=u),u!==o.mode&&(o.start.copy(a.getWorldPosition(Ke[1])),u==="stance"&&o.anchor.copy(o.start),o.mode=u);const g=Ke[2].copy(i.vel);if(g.y=0,n>.01&&g.multiplyScalar(1/n),u==="stance")o.anchor.distanceTo(d)>.43&&o.anchor.copy(d).addScaledVector(g,-.15),Ke[3].copy(o.anchor);else{const m=(f-Math.PI)/Math.PI,p=(1-m)*Math.PI/4.4,M=Ke[4].copy(d).addScaledVector(g,p+.19*l);Ke[3].lerpVectors(o.start,M,Qn(m)),Ke[3].y=d.y+Math.sin(Math.PI*m)*(.11+.04*l)}Ke[3].lerp(d,1-l);const _=Ke[6].subVectors(Ke[3],d);_.y=0,_.length()>.44&&(_.setLength(.44),Ke[3].x=d.x+_.x,Ke[3].z=d.z+_.z),a.position.copy(i.model.worldToLocal(Ke[3])),a.rotation.set(u==="swing"?-.17*Math.sin(f-Math.PI)*l:0,c*.07,0)}function Ru(i,e=1/120,t){const n=i.rig,s=i.strokeMotion,r=s?.phase??"idle",a=Math.hypot(i.vel.x,i.vel.z),o=Vt(a/2,0,1);n.walkBlend=ae.lerp(n.walkBlend,o,1-Math.exp(-12*Math.max(e,0)));const c=Ke[5].copy(i.vel).applyAxisAngle(Au,-i.root.rotation.y),l=s?.prepareWeight??0,h=Math.sin(i.stridePhase*2)*.015*n.walkBlend;n.hipPivot.position.set(c.x*.008,.94-.045*n.walkBlend-.02*l+h,0),n.hipPivot.rotation.set(.06+.055*n.walkBlend,Math.sin(i.stridePhase)*.06*n.walkBlend,-Vt(c.x*.025,-.12,.12)),n.waist.rotation.set(.035+.04*n.walkBlend,0,0);const f=(s?.side==="backhand"?1:-1)*(i.handedness==="left"?-1:1),u=s?.progress??0;let d=f*.25*l;if(r==="swing")d=f*(.38*(1-Qn(u/.34))-.36*Qn((u-.22)/.62));else if(r==="recover"){const g=Vt((s.elapsedSec-s.contactDelaySec-s.followThroughSec)/s.recoverSec,0,1);d=f*-.36*(1-Qn(g))}else r==="idle"&&(d=Math.sin(i.stridePhase+Math.PI)*.09*n.walkBlend);n.thoraxYaw=ae.lerp(n.thoraxYaw,d,1-Math.exp(-22*Math.max(e,0))),n.chest.rotation.set(.04+.03*n.walkBlend,n.thoraxYaw,Vt(c.x*.012,-.08,.08)),n.neckPivot.rotation.set(-.07,0,0),n.handLPivot.position.set(.35,1.09,.21),n.handRPivot.position.set(-.35,1.09,.21),n.handLPivot.rotation.set(0,0,-.12),n.handRPivot.rotation.set(0,0,.12),i.root.updateMatrixWorld(!0),Fl(i,0,r,a),Fl(i,1,r,a),r==="swing"&&n.lastPhase!=="swing"&&(n.footYaw[0]=i.root.rotation.y+n.footLPivot.rotation.y,n.footYaw[1]=i.root.rotation.y+n.footRPivot.rotation.y),n.lastPhase=r,i.root.updateMatrixWorld(!0)}function Dn(i,e,t){return e.getWorldPosition(t),i.model.worldToLocal(t)}function Bl(i,e,t){i.position.copy(e);const n=Ke[17].subVectors(t,e),s=n.length();if(s<.001){i.scale.set(1,.001,1);return}n.divideScalar(s),Ul.setFromUnitVectors(Au,n),i.quaternion.copy(Ul),i.scale.set(1,s,1)}function Sr(i,e,t,n,s,r,a,o,c=!1){const l=Dn(i,t,Ke[8]),h=Dn(i,n,Ke[9]),f=Ke[10].subVectors(h,l);let u=f.length();u<1e-4?(f.set(0,-1,0),u=1e-4):f.divideScalar(u);const d=r+a;if(c&&u>d-.015){const R=Vt(u-d+.015,0,.055);l.addScaledVector(f,R),u-=R}const g=Math.max(1,(u+1e-4)/d),_=r*g,m=a*g,p=Vt(u,Math.abs(_-m)+1e-4,_+m-1e-4),M=(_*_-m*m+p*p)/(2*p),x=Math.sqrt(Math.max(0,_*_-M*M)),E=Ke[11].copy(s).addScaledVector(f,-s.dot(f));E.lengthSq()<1e-5&&(E.set(0,0,1).addScaledVector(f,-f.z),E.lengthSq()<1e-5&&E.set(1,0,0).addScaledVector(f,-f.x)),E.normalize();const C=Ke[12].copy(l).addScaledVector(f,M).addScaledVector(E,x);Bl(e.upper,l,C),Bl(e.lower,C,h),e.joint.position.copy(C),e.ball.position.copy(l),i.rig.diagnostics[o+"OverreachM"]=Math.max(0,u-d),i.rig.diagnostics[o+"UpperM"]=l.distanceTo(C),i.rig.diagnostics[o+"LowerM"]=C.distanceTo(h)}function t_(i,e){const t=i.rig,n=i.strokeMotion;let r=e==="swing"||e==="recover"?1:0;if(e==="swing"&&(r=.25+.75*Qn((n.progress??0)/.25)),e==="recover"&&(r=1-Qn((n.elapsedSec-n.contactDelaySec-n.followThroughSec)/n.recoverSec)),r<.001)return;const a=Ke[19].addVectors(t.footLPivot.position,t.footRPivot.position).multiplyScalar(.5);a.y=0;const o=Ke[20].subVectors(a,t.hipPivot.position);o.y=0,o.multiplyScalar(.64*r),o.length()>.27&&o.setLength(.27),t.hipPivot.position.add(o),i.root.updateMatrixWorld(!0);const c=Dn(i,t.footLPivot,Ke[19]),l=Dn(i,t.footRPivot,Ke[20]),h=Dn(i,t.hipL,Ke[21]),f=Dn(i,t.hipR,Ke[22]);let u=0;for(const[R,A]of[[h,c],[f,l]]){const L=Math.hypot(R.x-A.x,R.z-A.z),S=Math.sqrt(Math.max(.025,.81**2-L*L));u=Math.max(u,R.y-A.y-S)}const d=i.handedness==="left"?t.handLPivot:t.handRPivot,g=i.handedness==="left"?t.shoulderL:t.shoulderR,_=Dn(i,g,Ke[19]),m=Dn(i,d,Ke[20]),p=m.x-_.x,M=m.z-_.z,x=Math.hypot(p,M);if(x>.39){const R=Vt((x-.39)*1.5,0,.57)*r;t.waist.rotation.x+=M/x*R,t.waist.rotation.z-=p/x*R}i.root.updateMatrixWorld(!0),Dn(i,g,_);const E=Math.hypot(m.x-_.x,m.z-_.z),C=Math.sqrt(Math.max(.025,.58**2-E*E));u=Math.max(u,_.y-m.y-C),t.hipPivot.position.y-=Vt(u,0,.34)*r,i.root.updateMatrixWorld(!0)}function Cu(i,e){const t=i.rig,n=i.strokeMotion,s=n?.phase??"idle";if(s==="swing"||s==="recover"){const u=n?.progress??0,d=s==="recover"?Qn((n.elapsedSec-n.contactDelaySec-n.followThroughSec)/n.recoverSec):0,g=n.leadFoot==="left";for(let _=0;_<2;_++){const m=_?t.footRPivot:t.footLPivot,p=_===0===g,M=m.rotation.y,x=p?0:(n.side==="backhand"?-1:1)*(i.handedness==="left"?-1:1)*Qn((u-.34)/.66)*.45,E=Vo(t.footYaw[_]-i.root.rotation.y+x);m.rotation.y=E+Vo(M-E)*d}}i.root.updateMatrixWorld(!0),t_(i,s);const r=Ke[13].set(.1,0,1),a=Ke[14].set(-.1,0,1),o=n?.side??"forehand",c=Ke[15].set(.65,-1,o==="backhand"?-.22:-.38),l=Ke[16].set(-.65,-1,o==="backhand"?-.22:-.38);Sr(i,t.legL,t.hipL,t.footLPivot,r,.405,.415,"leftLeg"),Sr(i,t.legR,t.hipR,t.footRPivot,a,.405,.415,"rightLeg"),Sr(i,t.armL,t.shoulderL,t.handLPivot,c,.295,.275,"leftArm",!0),Sr(i,t.armR,t.shoulderR,t.handRPivot,l,.295,.275,"rightArm",!0);let h=0,f=0;if(e?.pos){const u=Ke[18].copy(e.pos);t.neckPivot.worldToLocal(u),u.y-=.139,h=Vt(Math.atan2(u.x,u.z),-.8,.8),f=Vt(-Math.atan2(u.y,Math.hypot(u.x,u.z)),-.46,.55)}t.headYaw+=Vo(h-t.headYaw)*.16,t.headPitch+=(f-t.headPitch)*.16,t.head.rotation.set(t.headPitch,t.headYaw,0,"YXZ"),i.root.updateMatrixWorld(!0)}const Ss=1/120,zl=.12,kl=1.15,Hl=24,n_=.8,i_=new Set(["auto","forehand","backhand","overhead"]),s_=new Set(["drive","topspin","cross","drop","disguised_drop","lob","boast","back_wall_boast","kill","smash"]),Xi=i=>i==="player"?"opponent":"player",hi=i=>i.strokeMotion?.phase==="swing"||i.strokeMotion?.phase==="recover",Wo=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Vl=ae.clamp;class r_{constructor(e={}){this.params=structuredClone(_n),this.settings={autoT:!0,autoPlay:!0,shotType:"drive",strokeSide:"auto",selectedRole:"player",...e.settings},this.actors=[Ol("player",new v(-.8,0,1.9),e.playerProfile),Ol("opponent",new v(1.65,0,1.55),e.opponentProfile)],this.player=this.actors[0],this.opponent=this.actors[1],this.ball={pos:new v,vel:new v,spin:new v,targetLanding:new v,inPlay:!1,rallyStrokeCount:0},this.keysDown=new Set,this.touchKeys=new Set,this.events=[],this.status={},this.accumulator=0,this.seed=e.seed??20261015,this.racketController=new A0,this.reset()}actor(e){return this.actors.find(t=>t.role===e)}setSetting(e,t){return e==="autoT"||e==="autoPlay"?(this.settings[e]=!!t,e==="autoT"&&(this.params.movementAndAI.autoTReturn=this.settings.autoT)):e==="selectedRole"&&this.actor(t)?(this.settings.selectedRole=t,this.keysDown.clear(),this.touchKeys.clear()):e==="strokeSide"&&i_.has(t)?this.settings.strokeSide=t:e==="shotType"&&s_.has(t)&&(this.settings.shotType=t),this.settings[e]}setHandedness(e,t){const n=this.actor(e);return!n||!["left","right"].includes(t)?!1:(hi(n)?n.pendingHandedness=t:(n.handedness=t,n.profile&&(n.profile.handedness=t)),!0)}setMove(e=0,t=0){this.touchKeys.clear(),e<-.15&&this.touchKeys.add("KeyA"),e>.15&&this.touchKeys.add("KeyD"),t<-.15&&this.touchKeys.add("KeyW"),t>.15&&this.touchKeys.add("KeyS")}requestStroke(e=this.settings.selectedRole){const t=this.actor(e);return!t||!this.ball.inPlay||this.ball.lastHitter===e||hi(t)?!1:(this.manualRequests[e]=this.simTime+n_,this._event("input","Stroke queued",{role:e}),!0)}reset(){this.simTime=0,this.accumulator=0,this.totalShots=0,this.points=0,this.pointResult="",this.lastShot=null,this.lastHitter=null,this.events.length=0,this.manualRequests={player:-1/0,opponent:-1/0},this.keysDown.clear(),this.touchKeys.clear();const e=P0(this.seed);this.shotController=new F0(()=>e.next()),this.ai=new z0("opponent",()=>e.next()),this.params.movementAndAI.autoTReturn=this.settings.autoT!==!1;for(const t of this.actors)t.pos.set(t.role==="player"?-.8:1.65,0,t.role==="player"?1.9:1.55),t.vel.set(0,0,0),t.targetPos.copy(t.pos),t.root.position.copy(t.pos),t.root.rotation.set(0,Math.PI,0),t.stridePhase=0,t.swingTimer=0,t.swingCooldown=0,t.swingDuration=.34,t.swingType="forehand",t.strokeWindupYaw=0,t.manualPrepCharge=0,t.freeHandPose=null,t.pendingHandedness=null,t.strokeMotion=null,t.racketKinematics=null,Pn.reset(t),this.racketController.initActor(t),t._engineRef=this;this._feed("opponent"),this._pose(Ss),this._updateStatus()}tick(e){if(!Number.isFinite(e)||e<=0)return 0;this.accumulator=Math.min(this.accumulator+e,Hl*Ss);let t=0;for(;this.accumulator+1e-9>=Ss&&t<Hl;)this.accumulator=Math.max(0,this.accumulator-Ss),this._step(Ss),t++;return t}_event(e,t,n={}){this.events.push({type:e,label:t,t:this.simTime,...n}),this.events.length>80&&this.events.shift()}_feed(e){const t=this.actor(e),n=t.pos.x<0?"left":"right",s=this.shotController.computeServeExecution({actor:t,serviceSide:n,inputEvent:{speed:.93,dirX:.15},params:this.params});this.ball.pos.copy(t.pos).add(new v(n==="left"?.25:-.25,1.18,-.18)),Object.assign(this.ball,{inPlay:!0,lastHitter:e,rallyStrokeCount:0,bounceCountOnFloor:0,hitFrontWallThisShot:!1,hitBackWallThisShot:!1,wallHitCountThisShot:0,timeSinceHitSec:0,lastBounceWasNick:!1,shotType:"serve",isPowerShot:!1}),this.ball.vel.copy(s.vel),this.ball.spin.copy(s.spin),this.phase="RALLY",this.refeedAt=1/0,this.manualRequests.player=this.manualRequests.opponent=-1/0;for(const r of this.actors)Pn.reset(r),r.racketKinematics.swingActive=!1,r.swingTimer=r.swingCooldown=r.manualPrepCharge=0,this.shotController.clearPreparation(r.role);this._predict(),this._event("feed","Practice feed",{role:e})}_predict(){this.predicted=zr.simulateTrajectory(this.ball,this.params),this.ball.targetLanding.copy(this.predicted.firstFloorBouncePos||this.predicted.optimalInterceptPos)}_endPoint(e){if(this.phase==="RALLY"){this.phase="POINT_OVER",this.ball.inPlay=!1,this.pointResult=e,this.points++,this.refeedAt=this.simTime+1.05,this._event("point",e);for(const t of this.actors)this.shotController.clearPreparation(t.role),Pn.reset(t),t.racketKinematics.swingActive=!1,t.swingTimer=0,t.targetPos.copy(t.pos)}}_manualKeys(e){return e.role===this.settings.selectedRole?new Set([...this.keysDown,...this.touchKeys]):null}_choice(e){const t=e.role===this.settings.selectedRole,n=t?this.settings.shotType:this.totalShots%6===3||this.totalShots%6===4?"cross":"drive",s=n==="drive"?"topspin":n;let r=t?this.settings.strokeSide:"auto";return s==="smash"&&(r="overhead"),{shotType:s,side:r,speed:s.includes("drop")?.9:1.12,cutModifier:s.includes("drop"),dirX:s==="cross"?-Math.sign(this.ball.pos.x||1)*.6:s.includes("boast")?Math.sign(this.ball.pos.x||1)*.8:0}}_contactFuture(e){const t=this.ball;let n=.1;if(t.vel.y<0){const a=this.params.ballPhysics.gravity,o=Math.max(0,t.pos.y-q.BALL_RADIUS*1.65);n=Math.max(.001,Math.min(.1,.6*((t.vel.y+Math.sqrt(t.vel.y**2+2*a*o))/a)))}const s=t.timeSinceHitSec+n;let r=null;for(const a of this.predicted?.samples||[]){if(a.t>=s){if(r&&r.bounceCount===a.bounceCount){const o=Vl((s-r.t)/(a.t-r.t),0,1);return{pos:r.pos.clone().lerp(a.pos,o),bounceCount:a.bounceCount,delay:n}}return{pos:a.pos,bounceCount:a.bounceCount,delay:n}}r=a}return null}_canRequest(e,t){const n=this.ball;if(!n.inPlay||n.lastHitter===e.role||!n.hitFrontWallThisShot||n.bounceCountOnFloor>=2||e.swingCooldown>0||hi(e))return!1;const s=this._contactFuture(e);if(!s||s.bounceCount>=2||Math.hypot(e.vel.x,e.vel.z)>6.4)return!1;const r=this.params.shotMechanics.contactHeightReachMeters;if(s.pos.y<zl||s.pos.y>r||t.side==="overhead"&&s.pos.y<1.28)return!1;if(t.side==="forehand"||t.side==="backhand"){const o=(e.handedness==="left"?-1:1)*(t.side==="forehand"?1:-1);if((s.pos.x-e.pos.x)*o<-.08)return!1}const a=e.pos.clone().addScaledVector(e.vel,s.delay*.5);return a.z-=.1,!(Wo(a,s.pos)>kl-.1||Wo(e.pos,n.pos)>1.7)}_beginStroke(e,t,n){if(!this._canRequest(e,t))return!1;const s=this._contactFuture(e);if(t.side==="auto"){const o=e.handedness==="left"?-1:1;t.side=s.pos.y>1.68&&t.shotType==="smash"?"overhead":(s.pos.x-e.pos.x)*o<-.05?"backhand":"forehand"}const r=this.shotController.clearPreparation(e.role);return this.racketController.triggerSwing(e,t),Pn.request(e,{ball:this.ball,inputEvent:t,prepSnapshot:r,isAuto:n,handedness:e.handedness,gravity:this.params.ballPhysics.gravity})?(e.swingCooldown=.48,e.manualPrepCharge=0,this.manualRequests[e.role]=-1/0,this._event("prepare","Stroke requested",{role:e.role,side:e.strokeMotion.side}),!0):(e.racketKinematics.swingActive=!1,!1)}_commit(e,t){const n=this.ball;if(!(n.inPlay&&n.hitFrontWallThisShot&&n.lastHitter!==e.role&&n.bounceCountOnFloor<2&&n.pos.y>=zl&&n.pos.y<=this.params.shotMechanics.contactHeightReachMeters&&Wo(n.pos,e.pos)<=kl)){Pn.reset(e),e.racketKinematics.swingActive=!1,e.swingCooldown=e.swingTimer=0,this._event("miss","Contact missed",{role:e.role});return}const r=this.shotController.computeShotExecution({actor:e,ball:n,opponent:this.actor(Xi(e.role)),inputEvent:t.inputEvent,prepSnapshot:t.prepSnapshot,params:this.params});n.vel.copy(r.vel),n.spin.copy(r.spin),Object.assign(n,{lastHitter:e.role,rallyStrokeCount:n.rallyStrokeCount+1,bounceCountOnFloor:0,hitFrontWallThisShot:!1,hitBackWallThisShot:!1,wallHitCountThisShot:0,timeSinceHitSec:0,lastBounceWasNick:!1,shotType:r.shotId,isPowerShot:r.speedKmh>95}),this.totalShots++,this.lastHitter=e.role,this.lastShot={...r,role:e.role,side:e.strokeMotion.side,handedness:e.handedness},this.racketController.triggerImpactRecoil(e,1),e.role==="player"&&this.ai.recordPlayerShot(r,n,this.params),this._predict(),this._event("contact",r.label,{role:e.role,side:e.strokeMotion.side,speedKmh:r.speedKmh,handedness:e.handedness})}_step(e){if(this.simTime+=e,this.phase=this.phase||"RALLY",this.phase==="RALLY"){let t=null;zr.stepBallPhysics(this.ball,e,this.params,null,{onCollision:n=>{(n.surface==="front_wall"||n.surface==="back_wall"||n.surface==="floor"||n.isNick||n.isTin||n.isOut)&&this._event("bounce",n.isTin?"Tin":n.isOut?"Out":n.surface,{surface:n.surface,pos:n.pos.toArray(),bounceNumber:n.bounceNumber}),t||(n.isTin?t="Tin":n.isOut?t="Out":(n.surface==="floor"||n.isNick)&&!this.ball.hitFrontWallThisShot?t="Down before front wall":this.ball.bounceCountOnFloor>=2&&(t="Second bounce"))}}),(t||this.ball.bounceCountOnFloor>=2)&&this._endPoint(t||"Second bounce")}for(const t of this.actors){t.swingCooldown=Math.max(0,(t.swingCooldown||0)-e),!hi(t)&&t.pendingHandedness&&(t.handedness=t.pendingHandedness,t.profile&&(t.profile.handedness=t.handedness),t.pendingHandedness=null),Pn.prepare(t,e,{ball:this.ball,phase:this.phase,handedness:t.handedness});const n=this.shotController.getPrepState(t.role);this.phase==="RALLY"&&this.ball.lastHitter!==t.role&&!hi(t)?(!n.active&&t.strokeMotion.prepareWeight>.08&&this.shotController.beginPreparation(t.role,this.simTime),n.active&&this.shotController.updatePreparation(t.role,e,this.params)):n.active&&this.shotController.clearPreparation(t.role);const s=Pn.update(t,e,{ball:this.ball,phase:this.phase});s&&this._commit(t,s)}if(this.phase==="RALLY")this._moveAndAsk(e);else{for(const t of this.actors)Ft.stepActorLocomotion(t,this.actor(Xi(t.role)),e,this.params,!1);if(this.simTime>=this.refeedAt){const t=Xi(this.ball.lastHitter);this._feed(t)}}this._pose(e),this._updateStatus()}_practiceStance(e,t){const n=this._choice(e);if(e.role!==this.settings.selectedRole||!this.settings.autoT||t?.size||!["forehand","backhand"].includes(n.side)||hi(e)||this.ball.lastHitter===e.role)return;const s=this.ball,r=e.handedness==="left"?-1:1,a=(n.side==="forehand"?1:-1)*r,c=mc({actor:e,opponent:this.actor(Xi(e.role)),ball:s,predictedTrajectory:this.predicted,params:this.params,requestedShot:n})?.contactPos||(s.hitBackWallThisShot&&s.vel.z<0?s.pos:this.predicted?.optimalBackWallStrikePos||Ft.remainingBounceContact(this.predicted,s)),l=c.x-a*.42;if(Math.abs(l)>2.78)return;e.targetPos.set(l,0,Vl(c.z+.15,-4.1,4.46));const h=Ft._estimateContactTimeSec(this.predicted,c,s);Ft._applyTimedArrival(e,c,h,this.params)}_moveAndAsk(e){const t=this.player,n=this.opponent,s=this.ball,r=this._manualKeys(t),a=this._manualKeys(n);Ft.updatePlayerRallyTarget({player:t,opponent:n,ball:s,keysDown:r,params:this.params,interceptPoint:this.predicted?.optimalInterceptPos,predictedTrajectory:this.predicted,requestedShot:this._choice(t)}),a?.size?Ft.updatePlayerRallyTarget({player:n,opponent:t,ball:s,keysDown:a,params:this.params,predictedTrajectory:this.predicted}):s.lastHitter==="opponent"&&!this.settings.autoT?n.targetPos.copy(n.pos):(this.settings.autoT||n.role!==this.settings.selectedRole)&&this.ai.updateAI({opponent:n,player:t,ball:s,dt:e,params:this.params,predictedTrajectory:this.predicted}),this._practiceStance(t,r),this._practiceStance(n,a);for(const o of this.actors)Ft.stepActorLocomotion(o,this.actor(Xi(o.role)),e,this.params,s.lastHitter===o.role&&this.settings.autoT);for(const o of this.actors){const c=this.settings.autoPlay||o.role!==this.settings.selectedRole,l=this.manualRequests[o.role]>=this.simTime;(c||l)&&!hi(o)&&this._beginStroke(o,this._choice(o),!l)}}_pose(e){for(const t of this.actors){const n=t.strokeMotion,s=t.racketKinematics;n.phase==="swing"&&(s.swingElapsed=n.progress*n.racketDurationSec-e,s.swingDuration=n.racketDurationSec,s.swingActive=!0,t.swingDuration=n.racketDurationSec,t.swingTimer=(1-n.progress)*n.racketDurationSec),this.racketController.update(t,e,{phase:this.phase,ball:this.ball,elapsedTime:this.simTime}),Ru(t,e,this.ball),Pn.applyPose(t,this.ball)||t.root.rotation.set(0,Pn.readyYaw(t,this.ball),0),B0(t,e),Cu(t,this.ball),t.root.updateMatrixWorld(!0)}}_updateStatus(){Object.assign(this.status,{phase:this.phase,receiver:this.phase==="RALLY"?Xi(this.ball.lastHitter):null,shots:this.totalShots,rallyShots:this.ball.rallyStrokeCount,point:this.points,pointResult:this.pointResult,lastShot:this.lastShot?.label||"Practice feed",lastShotData:this.lastShot,lastHitter:this.lastHitter,simTime:this.simTime,events:this.events,preparation:Object.fromEntries(this.actors.map(e=>[e.role,e.strokeMotion?.prepareWeight||0])),actorPhases:Object.fromEntries(this.actors.map(e=>[e.role,e.strokeMotion?.phase||"idle"]))})}}class o_{constructor(e,{fps:t=30,seconds:n=12}={}){this.nodes=e,this.fps=t,this.capacity=Math.ceil(t*n)+1,this.stride=e.length*10,this.data=new Float32Array(this.capacity*this.stride),this.times=new Float64Array(this.capacity),this.reset()}reset(){this.count=0,this.head=0,this.last=-1/0,this.active=!1,this.live=null,this.offset=0}snapshot(e,t=0){let n=t;for(const s of this.nodes)s.position.toArray(e,n),s.quaternion.toArray(e,n+3),s.scale.toArray(e,n+7),n+=10}record(e){this.active||e-this.last<1/this.fps-.001||(this.last=e,this.snapshot(this.data,this.head*this.stride),this.times[this.head]=e,this.head=(this.head+1)%this.capacity,this.count=Math.min(this.capacity,this.count+1))}slot(e){return(this.head-this.count+e+this.capacity)%this.capacity}get duration(){return this.count>1?this.times[this.slot(this.count-1)]-this.times[this.slot(0)]:0}enter(){return this.count<2?!1:(this.live=new Float64Array(this.stride),this.snapshot(this.live),this.active=!0,this.offset=0,this.seek(0),!0)}seek(e){if(!this.active)return;this.offset=Math.max(0,Math.min(this.duration,e));const t=this.times[this.slot(0)]+this.offset;let n=0,s=this.count-1;for(;n<s;){const l=n+s>>1;this.times[this.slot(l)]<t?n=l+1:s=l}const r=this.slot(n),a=this.slot(Math.max(0,n-1)),o=this.times[r]-this.times[a],c=o?Math.max(0,Math.min(1,(t-this.times[a])/o)):0;for(let l=0;l<this.nodes.length;l++){const h=this.nodes[l],f=a*this.stride+l*10,u=r*this.stride+l*10,d=this.data;h.position.set(d[f]+(d[u]-d[f])*c,d[f+1]+(d[u+1]-d[f+1])*c,d[f+2]+(d[u+2]-d[f+2])*c),this.quaternionScratch??=new Float32Array(4),h.quaternion.constructor.slerpFlat(this.quaternionScratch,0,d,f+3,d,u+3,c),h.quaternion.fromArray(this.quaternionScratch),h.scale.set(d[f+7]+(d[u+7]-d[f+7])*c,d[f+8]+(d[u+8]-d[f+8])*c,d[f+9]+(d[u+9]-d[f+9])*c)}}exit(){if(this.active){for(let e=0;e<this.nodes.length;e++){const t=this.nodes[e],n=e*10;t.position.fromArray(this.live,n),t.quaternion.fromArray(this.live,n+3),t.scale.fromArray(this.live,n+7)}this.active=!1,this.live=null}}}function Pu(i,e){const t=URL.createObjectURL(i),n=document.createElement("a");n.href=t,n.download=e,n.click(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}const Lu=()=>new Date().toISOString().replace(/[:.]/g,"-");function a_(i){return new Promise((e,t)=>i.toBlob(n=>{if(!n){t(new Error("Unable to encode PNG"));return}Pu(n,"squash-"+Lu()+".png"),e(n.size)},"image/png"))}class c_{constructor(e,t){this.canvas=e,this.onStatus=t,this.recorder=null,this.stream=null,this.chunks=[]}get supported(){return typeof MediaRecorder<"u"&&typeof this.canvas.captureStream=="function"}get recording(){return this.recorder?.state==="recording"}start(){if(!this.supported)throw new Error("Canvas recording is unavailable in this browser.");if(this.recorder&&this.recorder.state!=="inactive")return;if(this.finishing)throw new Error("Previous clip is still encoding.");const t=["video/webm;codecs=vp8","video/webm;codecs=vp9","video/webm","video/mp4"].find(n=>MediaRecorder.isTypeSupported(n));this.stream=this.canvas.captureStream(24),this.chunks=[];try{this.recorder=new MediaRecorder(this.stream,{...t?{mimeType:t}:{},videoBitsPerSecond:28e5});const n=this.recorder;n.ondataavailable=s=>{s.data.size&&this.chunks.push(s.data)},n.onerror=s=>{this.failed=!0,this.onStatus("Recording failed: "+(s.error?.message||"encoder error")),n.state!=="inactive"?n.stop():this.release()},n.onstop=()=>{const s=n.mimeType||this.chunks[0]?.type||t||"video/webm",r=new Blob(this.chunks,{type:s});this.chunks=[],this.release(),this.finishing=!1,!this.failed&&r.size?(Pu(r,"squash-"+Lu()+(s.includes("mp4")?".mp4":".webm")),this.onStatus("Clip downloaded · "+(r.size/1048576).toFixed(2)+" MB")):this.onStatus("No video data could be encoded."),this.failed=!1,this.finishing=!1},this.failed=!1,n.start(1e3),this.onStatus("Recording court view")}catch(n){throw this.release(),n}}stop(){this.recording&&(this.finishing=!0,this.recorder.stop(),this.onStatus("Encoding clip…"))}release(){this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null}dispose(){this.stop(),this.release()}}const de=i=>document.getElementById(i),ii=i=>[...document.querySelectorAll(i)],Hr=de("canvasMount");de("viewport");let Gt;try{Gt=new oc({antialias:!0,preserveDrawingBuffer:!0})}catch(i){throw de("courtStatus").textContent="WebGL unavailable: "+i.message,i}Gt.setPixelRatio(Math.min(devicePixelRatio,1.7));Gt.shadowMap.enabled=!0;Gt.shadowMap.type=Ia;Gt.outputColorSpace=ut;Gt.toneMapping=Ua;Gt.toneMappingExposure=1.22;Hr.appendChild(Gt.domElement);const Dt=new du;Dt.background=new qe("#1b2d37");Dt.fog=new Zr("#1b2d37",23,55);const ei=new jt(47,1,.06,100),l_=new yu(15135999,11770498,2.25);Dt.add(l_);const Ei=new pc(16774889,3.3);Ei.position.set(-3,8,3.5);Ei.castShadow=!0;Object.assign(Ei.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:25});Ei.shadow.mapSize.set(2048,2048);Ei.shadow.normalBias=.025;Ei.shadow.bias=-3e-4;Dt.add(Ei);const Du=new pc(12904703,1.55);Du.position.set(4,4,-5);Dt.add(Du);const ns=document.createElement("canvas");ns.width=1024;ns.height=1536;const Kn=ns.getContext("2d");let Go=34;const Ms=()=>(Go=Go*1664525+1013904223|0,(Go>>>0)/4294967296);Kn.fillStyle="#bc935d";Kn.fillRect(0,0,ns.width,ns.height);for(let i=0;i<1024;i+=34){let e=-Math.floor(Ms()*180);for(;e<1536;){const t=150+Math.floor(Ms()*200),n=174+Math.floor(Ms()*29);Kn.fillStyle=`rgb(${n+23},${n-7},${n-43})`,Kn.fillRect(i,e,33,t-1),Kn.fillStyle="rgba(100,66,40,.075)";for(let s=0;s<14;s++){const r=i+Ms()*32;Kn.fillRect(r,e,1,t-Ms()*40)}Kn.strokeStyle="rgba(83,57,33,.16)",Kn.strokeRect(i+.5,e+.5,33,t-1),e+=t}}const gc=new cc(ns);gc.colorSpace=ut;gc.anisotropy=8;const _c=new Lt(new ks(q.WIDTH,q.LENGTH),new Jr({map:gc,roughness:.64,metalness:.03}));_c.rotation.x=-Math.PI/2;_c.receiveShadow=!0;Dt.add(_c);const Ti=(i,e={})=>new Jr({color:i,roughness:.75,...e}),rn=(i,e,t,n,s,r,a)=>{const o=new Lt(new Mi(i,e,t),n);return o.position.set(s,r,a),o.receiveShadow=!0,Dt.add(o),o},cs=Ti(12399683,{roughness:.7}),h_=Ti(12108991,{roughness:.96}),Iu=Ti(8301753,{transparent:!0,opacity:.13,depthWrite:!1,roughness:.22,metalness:.05,side:zt}),u_=rn(q.WIDTH,4.6,.1,h_,0,2.3,q.FRONT_WALL_Z-.05),d_=rn(q.WIDTH,q.TIN_HEIGHT_Y,.035,Ti(6912897),0,q.TIN_HEIGHT_Y/2,q.FRONT_WALL_Z+.014);rn(q.WIDTH,.045,.03,cs,0,q.TIN_HEIGHT_Y,q.FRONT_WALL_Z+.043);rn(q.WIDTH,.045,.03,cs,0,q.SERVICE_LINE_Y,q.FRONT_WALL_Z+.043);rn(q.WIDTH,.045,.03,cs,0,q.FRONT_WALL_OUT_Y,q.FRONT_WALL_Z+.043);for(const i of[-1,1]){const e=i*(q.HALF_WIDTH+.02),t=new Mt;t.setAttribute("position",new je([e,0,-q.HALF_LENGTH,e,q.FRONT_WALL_OUT_Y,-q.HALF_LENGTH,e,q.BACK_WALL_OUT_Y,q.HALF_LENGTH,e,0,-q.HALF_LENGTH,e,q.BACK_WALL_OUT_Y,q.HALF_LENGTH,e,0,q.HALF_LENGTH],3)),t.computeVertexNormals(),Dt.add(new Lt(t,Iu));const n=rn(.035,.04,q.LENGTH,cs,e,2.13,0);n.position.y=(q.FRONT_WALL_OUT_Y+q.BACK_WALL_OUT_Y)/2,n.rotation.x=Math.atan2(q.FRONT_WALL_OUT_Y-q.BACK_WALL_OUT_Y,q.LENGTH);for(let s=-4.8;s<=4.9;s+=2.43)rn(.05,2.13,.035,Ti(7179669),e,1.065,s)}rn(q.WIDTH,2.13,.035,Iu,0,1.065,q.BACK_WALL_Z+.02);rn(q.WIDTH,.04,.035,cs,0,q.BACK_WALL_OUT_Y,q.BACK_WALL_Z+.035);for(const i of[-3.2,-1.6,0,1.6,3.2])rn(.038,2.13,.035,Ti(7179669),i,1.065,q.BACK_WALL_Z+.04);const Vr=(i,e,t,n)=>rn(i,.009,e,cs,t,.006,n);Vr(q.WIDTH,.046,0,q.SHORT_LINE_Z);Vr(.046,q.BACK_WALL_Z-q.SHORT_LINE_Z,0,(q.BACK_WALL_Z+q.SHORT_LINE_Z)/2);for(const i of[-1,1]){const e=i*(q.HALF_WIDTH-q.SERVICE_BOX_SIZE);Vr(.045,q.SERVICE_BOX_SIZE,e,q.SHORT_LINE_Z+q.SERVICE_BOX_SIZE/2),Vr(q.SERVICE_BOX_SIZE,.045,i*(q.HALF_WIDTH-q.SERVICE_BOX_SIZE/2),q.SHORT_LINE_Z+q.SERVICE_BOX_SIZE)}const vc=new Lt(new Hs(.28,.3,50),new os({color:16775123,transparent:!0,opacity:.7,side:zt}));vc.rotation.x=-Math.PI/2;vc.position.set(q.T_POS.x,.012,q.T_POS.z);Dt.add(vc);rn(12,.2,15,Ti(3359563),0,-.12,0);const Ze=new r_;for(const i of Ze.actors)Dt.add(i.root);const Vs=new Lt(new yi(q.BALL_RADIUS*1.65,24,20),new Jr({color:1516837,roughness:.58,emissive:11722820,emissiveIntensity:.3}));Vs.castShadow=!0;Dt.add(Vs);for(const i of[-1,1]){const e=new Lt(new yi(.006,10,8),new os({color:16116805}));e.position.set(i*.014,.028,.009),Vs.add(e)}const Qr=new Lt(new Hs(.065,.075,24),new os({color:15333019,transparent:!0,opacity:.7,side:zt,depthWrite:!1}));Qr.rotation.x=-Math.PI/2;Dt.add(Qr);const xc=[];for(const i of Ze.actors)i.root.traverse(e=>xc.push(e));xc.push(Vs,Qr);const Ye=new o_(xc);let sn=!1,Sn=!0,Es="court",gt="player",Nu=!1;const Wl=new v,Yi=new v,Xn=new v,Gl=new v,Xl=new zn;let Yl=!0,ql=performance.now(),hn={},is={player:{scale:1,x:0,y:0},opponent:{scale:1,x:0,y:0}},Cr=new Set;const ls=()=>Ze.actor(gt),vn=new c_(Gt.domElement,i=>{de("mediaStatus").textContent=i,Wr()});function Wr(){de("record").classList.toggle("recording",vn.recording),de("recordLabel").textContent=vn.recording?"Stop & download":vn.finishing?"Encoding…":"Record clip",de("record").disabled=!vn.supported||vn.finishing}vn.supported||(de("record").title="Recording unavailable in this browser",de("mediaStatus").textContent="Recording unavailable; PNG and replay available");Wr();function Uu(){const i=Hr.clientWidth,e=Hr.clientHeight;!i||!e||(Gt.setSize(i,e,!1),ei.aspect=i/e,ei.updateProjectionMatrix())}new ResizeObserver(Uu).observe(Hr);Uu();function eo(){Vs.position.copy(Ze.ball.pos),Qr.position.set(Ze.ball.pos.x,.015,Ze.ball.pos.z)}function Ou(i){Es=i,ii("[data-camera]").forEach(e=>e.classList.toggle("active",e.dataset.camera===i))}function Fu(i){const e=ls();if(e.root.updateMatrixWorld(!0),Es==="face"){const s=e.rig.head||e.rig.neckPivot;s.getWorldPosition(Xn),Xn.y-=.005,s.getWorldQuaternion(Xl),Gl.set(0,.06,1).applyQuaternion(Xl),Yi.copy(Xn).addScaledVector(Gl,.82)}else Es==="stroke"?(e.root.getWorldPosition(Xn),Xn.y=1.02,Yi.copy(Xn).add(new v(2.8,1.4,-2.8))):(Xn.set(0,.83,-.35),Yi.set(4.8,6.15,10.05),ei.aspect<1.16&&Yi.set(5.5,6.8,11.6));const t=Yi.z<q.FRONT_WALL_Z+.3||Es==="face";u_.visible=!t,d_.visible=!t;const n=Yl||Es==="face"?1:1-Math.exp(-6*i);ei.position.lerp(Yi,n),Wl.lerp(Xn,n),ei.lookAt(Wl),Yl=!1}function Xo(i){const e=i.strokeMotion?.phase||"idle";return e==="idle"&&Ze.ball.lastHitter===i.role&&i.vel.length()>.35?"return":e}function Yo(i){return{idle:"Ready",prepare:"Racket up",swing:"Plant & strike",recover:"Follow-through",return:"T recovery"}[i]||i}function f_(){const i=Xo(ls()),e=Ze.status;de("modeLabel").textContent=Ye.active?"INSTANT REPLAY":sn?"PAUSED":"LIVE PRACTICE",de("stateDot").style.background=Ye.active?"#f0b55a":sn?"#a3b0b7":"",Ye.active?(de("courtStatus").textContent="Replay · "+Ye.offset.toFixed(1)+"s / "+Ye.duration.toFixed(1)+"s",de("p1phase").textContent="RECORDED",de("p2phase").textContent="RECORDED",ii("#motionRail [data-phase]").forEach(t=>t.classList.remove("active")),de("scrub").value=String(Ye.offset),de("replayTime").value=Ye.offset.toFixed(1)+"s"):(de("hits").textContent=String(e.rallyShots??Ze.ball.rallyStrokeCount??0),de("p1phase").textContent=Yo(Xo(Ze.player)).toUpperCase(),de("p2phase").textContent=Yo(Xo(Ze.opponent)).toUpperCase(),de("courtStatus").textContent=sn?"Practice paused":e.phase==="POINT_OVER"?e.pointResult||"Rally ended":Yo(i)+(e.lastShot?" · "+e.lastShot:""),ii("#motionRail [data-phase]").forEach(t=>t.classList.toggle("active",t.dataset.phase===i))),de("pause").textContent=(Ye.active?!Sn:sn)?"▶":"Ⅱ",de("pause").setAttribute("aria-label",(Ye.active?!Sn:sn)?"Resume":"Pause"),de("replay").disabled=Ye.active||Ye.count<2}function Bu(i){const e=Math.min(.15,Math.max(0,(i-ql)/1e3));ql=i,Ye.active?Sn&&(Ye.seek(Ye.offset+e*Number(de("replaySpeed").value)),Ye.offset>=Ye.duration&&(Sn=!1,de("playReplay").textContent="▶")):sn||(Ze.tick(e),eo(),Ye.record(Ze.simTime)),Fu(e),Dt.updateMatrixWorld(!0),Gt.render(Dt,ei),f_(),requestAnimationFrame(Bu)}function Ws(){const i=ls();i.profile;const e=is[gt];for(const n of["skin","hair","jersey","shorts"])de(n).value="#"+i.rig.mats[n].color.getHexString();de("hand").value=i.pendingHandedness||i.handedness,de("faceScale").value=e.scale,de("faceX").value=e.x,de("faceY").value=e.y;const t=de("photoPreview");if(t.replaceChildren(),hn[gt]){const n=document.createElement("img");n.src=hn[gt],n.alt="Selected athlete portrait",t.append(n),de("photoStatus").textContent="Local portrait applied"}else t.textContent="No photo",de("photoStatus").textContent="No photo selected";de("clearPhoto").disabled=!hn[gt]||Ye.active;for(const n of["faceScale","faceX","faceY"])de(n).disabled=!hn[gt]||Ye.active;ii("[data-role]").forEach(n=>n.classList.toggle("active",n.dataset.role===gt))}function wi(){return Ye.active?(de("mediaStatus").textContent="Return live to edit or play.",!1):!0}ii("[data-role]").forEach(i=>i.addEventListener("click",()=>{gt=i.dataset.role,Ze.setSetting("selectedRole",gt),Ws()}));ii("[data-camera]").forEach(i=>i.addEventListener("click",()=>Ou(i.dataset.camera)));de("photo").addEventListener("change",async i=>{const e=i.target.files[0];if(i.target.value="",!e||!wi())return;const t=gt,n=Ze.actor(t);if(!Cr.has(t)){Cr.add(t),de("photoStatus").textContent="Decoding image…";try{if(await Q0(n,e)===!1)return;hn[t]&&URL.revokeObjectURL(hn[t]),hn[t]=URL.createObjectURL(e),is[t]={scale:1,x:0,y:0},bu(n,is[t]),Ye.reset(),t===gt&&(Ws(),Ou("face"))}catch(s){de("photoStatus").textContent="Photo not applied: "+s.message}finally{Cr.delete(t)}}});de("clearPhoto").addEventListener("click",()=>{wi()&&(e_(ls()),hn[gt]&&URL.revokeObjectURL(hn[gt]),delete hn[gt],is[gt]={scale:1,x:0,y:0},Ye.reset(),Ws())});for(const[i,e]of[["faceScale","scale"],["faceX","x"],["faceY","y"]])de(i).addEventListener("input",()=>{wi()&&(is[gt][e]=Number(de(i).value),bu(ls(),is[gt]),Ye.reset())});for(const i of["skin","hair","jersey","shorts"])de(i).addEventListener("input",()=>{wi()&&(J0(ls(),{[i]:de(i).value}),Ye.reset())});de("hand").addEventListener("change",()=>{wi()&&Ze.setHandedness(gt,de("hand").value)});de("side").addEventListener("change",()=>Ze.setSetting("strokeSide",de("side").value));de("shot").addEventListener("change",()=>Ze.setSetting("shotType",de("shot").value));de("autoPlay").addEventListener("change",()=>Ze.setSetting("autoPlay",de("autoPlay").checked));de("autoT").addEventListener("change",()=>Ze.setSetting("autoT",de("autoT").checked));function zu(){wi()&&!Ze.requestStroke(gt)&&(de("mediaStatus").textContent="Stroke not queued: wait until selected athlete is receiving.")}de("strike").addEventListener("click",zu);function ku(){Ye.active?(Sn=!Sn,Sn&&Ye.offset>=Ye.duration&&Ye.seek(0),de("playReplay").textContent=Sn?"Ⅱ":"▶"):sn=!sn}de("pause").addEventListener("click",ku);de("playReplay").addEventListener("click",ku);de("reset").addEventListener("click",()=>{Ye.active&&Vu(),Ze.reset(),Ye.reset(),eo(),sn=!1});de("screenshot").addEventListener("click",async()=>{try{Gt.render(Dt,ei);const i=await a_(Gt.domElement);de("mediaStatus").textContent="PNG downloaded · "+Math.round(i/1024)+" KB"}catch(i){de("mediaStatus").textContent=i.message}});de("record").addEventListener("click",()=>{try{vn.recording?vn.stop():vn.start(),Wr()}catch(i){de("mediaStatus").textContent=i.message,Wr()}});function Hu(i){for(const e of["photo","skin","hair","jersey","shorts","hand","side","shot","autoPlay","autoT","strike"])de(e).disabled=i;ii("[data-role], [data-move]").forEach(e=>e.disabled=i),Ws()}function Vu(){Ye.exit(),sn=Nu,eo(),de("replayPanel").hidden=!0,Hu(!1),de("mediaStatus").textContent="Returned to live practice"}de("replay").addEventListener("click",()=>{if(Cr.size){de("mediaStatus").textContent="Wait for portrait decoding";return}Ye.enter()&&(Nu=sn,sn=!0,Ze.keysDown.clear(),Ze.setMove(0,0),Sn=!0,de("playReplay").textContent="Ⅱ",de("scrub").max=String(Ye.duration),de("replayPanel").hidden=!1,Hu(!0),de("mediaStatus").textContent="Reviewing recorded transforms")});de("exitReplay").addEventListener("click",Vu);de("scrub").addEventListener("input",()=>{Sn=!1,de("playReplay").textContent="▶",Ye.seek(Number(de("scrub").value))});const p_=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]);window.addEventListener("keydown",i=>{["INPUT","SELECT","TEXTAREA","BUTTON"].includes(i.target.tagName)||Ye.active||(p_.has(i.code)&&(i.preventDefault(),Ze.keysDown.add(i.code)),i.code==="Space"&&!i.repeat&&(i.preventDefault(),zu()))});window.addEventListener("keyup",i=>Ze.keysDown.delete(i.code));window.addEventListener("blur",()=>{Ze.keysDown.clear(),Ze.setMove(0,0)});ii("[data-move]").forEach(i=>{i.addEventListener("pointerdown",e=>{e.preventDefault(),wi()&&(i.setPointerCapture(e.pointerId),Ze.setMove(...i.dataset.move.split(",").map(Number)))});for(const e of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(e,()=>Ze.setMove(0,0))});window.addEventListener("pagehide",()=>{vn.dispose();for(const i of Object.values(hn))URL.revokeObjectURL(i)});Ws();eo();Fu(1);requestAnimationFrame(Bu);window.squashLab={runner:Ze,replay:Ye,scene:Dt,camera:ei,renderer:Gt};
