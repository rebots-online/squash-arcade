// Lifelike court themes: light, materials and surroundings only. Every theme
// shares one court, camera and physics. Themes not listed here keep the
// original scene. Add a look by adding an entry to LOOKS.
import * as T from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { COURT_SPECS as C } from './CourtGeometry.js';
import { createSeatedCrowd } from './SeatedCrowd.js';

// Panels: x, y, z, width, depth, brightness, colour.
export const LOOKS = {
  psa_glass: {
    background: 0x040506, exposure: .92, base: '#0b0f16', crowd: true, rig: true, mirror: .2,
    panels: [[0,7,-3,7,1.2,14,'#eaf2ff'],[0,7,1,7,1.2,14,'#eaf2ff'],[-6,5,0,2,6,3,'#9fb8e0'],[6,5,0,2,6,3,'#9fb8e0']],
    materials: {
      floor: {map:null, color:0x082a78, roughness:.5, metalness:0, envMapIntensity:.35},
      arenaFloor: {color:0x05070b, roughness:.9, envMapIntensity:.2},
      frontWall: {color:0x13294d, roughness:.2, metalness:0, clearcoat:.6, clearcoatRoughness:.35, envMapIntensity:.9},
      sideWall: {color:0x6f8db5, opacity:.10, roughness:.04, metalness:0, envMapIntensity:1.5},
      backGlass: {color:0x9fc0e0, opacity:.05, roughness:.03},
      tinPlate: {color:0xc9d0d8, metalness:.1, roughness:.5},
      courtLine: {color:0xf4f7fb}, outLine: {color:0xc4232c}, backOutLine: {color:0xc4232c, transparent:true, opacity:.28, depthWrite:false}
    },
    lights: [
      {type:'hemi', sky:0xcfe0ff, ground:0x1b2c50, power:.55},
      {type:'sun', color:0xf4f8ff, power:1.9, at:[1.5,11,3], shadow:true},
      {type:'sun', color:0xbfd4ff, power:.7, at:[-5,6,-7]},
      {type:'spot', color:0xdfeaff, power:110, at:[0,7.5,0], to:[0,1.8,-4.9], angle:.75, soft:.9, reach:14}
    ]
  },
  studio_dark: {
    background: 0x030303, fog: [0x0b0e12,.016], exposure: 1.2, base: '#07090c', beam: true, mirror: .16,
    panels: [[0,7,-5,5,.8,5,'#bcd2ff'],[-7,3,-4,1,5,4,'#9fc0ff'],[7,3,-4,1,5,4,'#9fc0ff']],
    materials: {
      floor: {map:null, color:0x26292e, roughness:.55, metalness:0, envMapIntensity:.7},
      arenaFloor: {color:0x010101, roughness:1, envMapIntensity:0},
      frontWall: {color:0x3d424b, roughness:.6, metalness:0, clearcoat:0, envMapIntensity:.9},
      sideWall: {color:0x1b1e23, opacity:1, transparent:false, depthWrite:true, roughness:.6, metalness:0, envMapIntensity:.5},
      backGlass: {color:0x9fc0e0, opacity:.04, roughness:.03},
      tinPlate: {color:0x5a5f67, metalness:.1, roughness:.6},
      courtLine: {color:0xd9dde2}, outLine: {color:0x8e2428}, backOutLine: {color:0x8e2428, transparent:true, opacity:.28, depthWrite:false}
    },
    lights: [
      {type:'hemi', sky:0x9db4d8, ground:0x15171b, power:.95},
      {type:'sun', color:0xffeedd, power:.55, at:[1,5,12]},
      {type:'spot', color:0xfff2df, power:330, at:[.6,8.6,1.2], to:[-.3,0,-.4], angle:.62, soft:.8, reach:20, shadow:true},
      {type:'spot', color:0x9fc4ff, power:60, at:[-3,5.5,-4.6], to:[0,.8,1.2], angle:.75, soft:.7, reach:18},
      {type:'spot', color:0x9fc4ff, power:60, at:[3,5.5,-4.6], to:[0,.8,1.2], angle:.75, soft:.7, reach:18},
      {type:'spot', color:0xbcd0ee, power:75, at:[0,7,-1], to:[0,1.6,-4.9], angle:.8, soft:1, reach:14}
    ]
  }
};

/** Phones and tablets get no floor mirror, smaller shadows and fewer spectators. */
function lightTier() {
  const asked = new URLSearchParams(location.search).get('quality');
  return asked ? asked === 'low' : matchMedia('(pointer: coarse)').matches;
}

export class CourtLook {
  constructor(engine) {
    this.engine = engine;
    this.low = lightTier();
    this.built = {};
    this.current = null;
  }

  // The original scene is recorded once, so its themes return unchanged.
  _remember() {
    const {scene, renderer, courtGeometry:{materials}, ball} = this.engine;
    this.original = {
      background:scene.background, fog:scene.fog, exposure:renderer.toneMappingExposure,
      lights:scene.children.filter(o => o.isLight),
      ball:ball.mesh?.material?.color?.getHex(),
      materials:Object.fromEntries(Object.entries(materials).map(([name,m]) => [name,
        Object.fromEntries(['roughness','metalness','clearcoat','clearcoatRoughness','envMapIntensity','opacity','transparent','depthWrite']
          .filter(k => k in m).map(k => [k,m[k]]).concat([['color',m.color.getHex()]]))]))
    };
  }

  apply(id) {
    const {engine} = this;
    if (!engine.crowdScene || !engine.ball.mesh) return;   // called again once loaded
    if (!this.original) this._remember();
    if (this.current === id) return this.dress();
    if (this.built[this.current]) this.built[this.current].visible = false;
    this.current = id;
    const look = this.look = LOOKS[id], {scene, renderer} = engine, was = this.original;
    const lifelike = !!look;
    for (const o of [engine.crowdScene,engine.stadiumScene,engine.skyDome,...was.lights]) if (o) o.visible = !lifelike;
    engine.plainEffects = lifelike;
    const {tTargetRing, tRecoveryArrow} = engine.courtGeometry;
    for (const guide of [tTargetRing,tRecoveryArrow]) if (guide) {
      guide.userData.originalOpacity ??= guide.material.opacity;
      guide.material.transparent = true;
      guide.material.opacity = guide.userData.originalOpacity * (lifelike ? .35 : 1);
    }
    const vfx = engine.swingVfx;
    for (const name of ['spawnStarBurst','spawnImpactBurst']) {
      if (lifelike) vfx[name] = () => {}; else delete vfx[name];
    }
    engine.ball.mesh.traverse(o => {
      if (!o.isMesh || !o.material.color || o.material.transparent) return;
      o.userData.originalColor ??= o.material.color.getHex();
      o.material.color.setHex(lifelike ? 0xf7f8f4 : o.userData.originalColor);
    });
    if (!lifelike) {
      scene.background = was.background; scene.fog = was.fog; scene.environment = null;
      renderer.toneMappingExposure = was.exposure;
      this._materials(was.materials,true);
      return;
    }
    const set = this.built[id] ??= this._build(look);
    set.visible = true;
    scene.background = new T.Color(look.background);
    scene.fog = look.fog ? new T.FogExp2(...look.fog) : null;
    scene.environment = set.userData.environment;
    renderer.toneMappingExposure = look.exposure;
    this.dress();
  }

  /** Reapply surfaces after the court resets its own, such as leaving the front-wall camera. */
  dress() {
    if (!this.look) return;
    const skip = this.engine._frontWallTransparent ? ['frontWall','tinPlate'] : [];
    this._materials(Object.fromEntries(Object.entries(this.look.materials).filter(([n]) => !skip.includes(n))));
  }

  _materials(values,keepColor=false) {
    const {materials} = this.engine.courtGeometry;
    for (const [name,{color,...rest}] of Object.entries(values)) {
      Object.assign(materials[name],rest);
      if (!keepColor) materials[name].color.setHex(color);
      materials[name].needsUpdate = true;
    }
  }

  _build(look) {
    const {scene, renderer} = this.engine, set = new T.Group();
    set.name = 'CourtLook';
    const surroundings = new T.Scene();
    surroundings.background = new T.Color(look.base);
    for (const [x,y,z,w,d,k,color] of look.panels) {
      const panel = new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({color:new T.Color(color).multiplyScalar(k),side:T.DoubleSide}));
      panel.position.set(x,y,z); panel.lookAt(0,0,0); surroundings.add(panel);
    }
    const pmrem = new T.PMREMGenerator(renderer);
    set.userData.environment = pmrem.fromScene(surroundings,.02).texture;
    pmrem.dispose();
    for (const l of look.lights) set.add(...this._light(l));
    if (look.rig) set.add(lightingRig(), glassJoints());
    if (look.crowd) set.add(createSeatedCrowd(this.low));
    if (look.beam) set.add(beam(look.lights.find(l => l.shadow)));
    if (look.mirror && !this.low) set.add(floorMirror(look.mirror));
    scene.add(set);
    return set;
  }

  _light(l) {
    if (l.type === 'hemi') return [new T.HemisphereLight(l.sky,l.ground,l.power)];
    const light = l.type === 'sun' ? new T.DirectionalLight(l.color,l.power)
      : new T.SpotLight(l.color,l.power,l.reach,l.angle,l.soft,2);
    light.position.set(...l.at);
    light.target.position.set(...(l.to || [0,0,0]));
    if (l.shadow) {
      const {shadow} = light;
      light.castShadow = true;
      shadow.mapSize.setScalar(this.low ? 1024 : 2048);
      if (light.isDirectionalLight) Object.assign(shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.5,far:30});
      shadow.bias = -.0004; shadow.normalBias = .012; shadow.radius = 5;
    }
    return [light,light.target];
  }
}

// Soft reflection of players, walls and light panels in the court floor.
function floorMirror(strength) {
  const mirror = new Reflector(new T.PlaneGeometry(C.WIDTH,C.LENGTH),{textureWidth:1024,textureHeight:576,clipBias:.003,multisample:0});
  const m = mirror.material;
  m.fragmentShader = `uniform sampler2D tDiffuse; varying vec4 vUv;
    void main(){ vec3 c=vec3(0.); float w=0.;
      for(int i=-2;i<=2;i++)for(int j=-4;j<=4;j++){
        vec2 o=vec2(float(i)*.0013,float(j)*.0024); float k=exp(-float(i*i)/3.-float(j*j)/7.);
        c+=k*min(texture2D(tDiffuse,vUv.xy/vUv.w+o).rgb,vec3(.6)); w+=k; }
      gl_FragColor=vec4(c/w*${strength.toFixed(3)},1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
  m.blending = T.AdditiveBlending; m.transparent = true; m.depthWrite = false;
  mirror.rotation.x = -Math.PI/2; mirror.position.y = .002; mirror.renderOrder = 1;
  return mirror;
}

function instances(geometry, material, matrices) {
  const mesh = new T.InstancedMesh(geometry,material,matrices.length);
  matrices.forEach((m,i) => mesh.setMatrixAt(i,m));
  mesh.frustumCulled = false;
  return mesh;
}
const box = new T.BoxGeometry(1,1,1);
const block = (x,y,z,w,h,d) => new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z);

function lightingRig() {
  const rig = new T.Group(), steel = [], lamps = [];
  for (const x of [-2.5,2.5]) for (const y of [6.9,7.25]) steel.push(block(x,y,-.8,.05,.05,10));
  for (const z of [-4.8,-1.6,1.6]) for (const y of [6.9,7.25]) steel.push(block(0,y,z,7.4,.05,.05));
  for (let i=0;i<24;i++) for (const x of [-2.5,2.5]) steel.push(
    new T.Matrix4().makeRotationX(i%2 ? .7 : -.7).multiply(new T.Matrix4().makeScale(.025,.46,.025)).setPosition(x,7.07,-5.6+i*.41));
  for (const z of [-4.8,-3.2,-1.6,0,1.6]) for (const x of [-1.9,-.65,.65,1.9]) lamps.push(block(x,6.8,z,.8,.05,.32));
  rig.add(instances(box,new T.MeshStandardMaterial({color:0x14171c,roughness:.5,metalness:.7}),steel));
  rig.add(instances(box,new T.MeshBasicMaterial({color:new T.Color(0xf2f7ff).multiplyScalar(3)}),lamps));
  return rig;
}

// Panel seams and steel fittings make the walls read as glass.
function glassJoints() {
  const seams = [], fittings = [];
  const top = z => T.MathUtils.lerp(C.FRONT_WALL_OUT_Y,C.BACK_WALL_OUT_Y,(z-C.FRONT_WALL_Z)/C.LENGTH);
  for (const side of [-1,1]) for (let i=1;i<6;i++) {
    const z = C.FRONT_WALL_Z+i*C.LENGTH/6, h = top(z), x = side*(C.HALF_WIDTH+.012);
    seams.push(block(x,h/2,z,.012,h,.008));
    for (let y=.35;y<h;y+=1.05) fittings.push(block(x,y,z,.03,.09,.075));
  }
  for (const i of [-2,-1,0,1,2]) {
    const x = i*C.WIDTH/6, h = C.FRONT_WALL_OUT_Y;
    seams.push(block(x,h/2+.25,C.FRONT_WALL_Z+.002,.007,h-.5,.004));
    for (let y=1.1;y<h;y+=1.05) fittings.push(block(x,y,C.FRONT_WALL_Z+.004,.06,.06,.008));
  }
  const group = new T.Group();
  group.add(instances(box,new T.MeshStandardMaterial({color:0x9db6d6,transparent:true,opacity:.35,roughness:.2,depthWrite:false}),seams));
  group.add(instances(box,new T.MeshStandardMaterial({color:0xb9c2cd,roughness:.3,metalness:.8}),fittings));
  return group;
}

function beam({at,to,angle}) {
  const from = new T.Vector3(...at), length = from.distanceTo(new T.Vector3(...to));
  const geometry = new T.ConeGeometry(Math.tan(angle)*length*.8,length,48,1,true).translate(0,-length/2,0);
  const cone = new T.Mesh(geometry,new T.ShaderMaterial({
    transparent:true, depthWrite:false, side:T.DoubleSide, blending:T.AdditiveBlending,
    vertexShader:'varying vec3 n,v;varying float h;void main(){h=uv.y;n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}',
    fragmentShader:'varying vec3 n,v;varying float h;void main(){float f=pow(abs(dot(normalize(n),normalize(v))),2.5);gl_FragColor=vec4(vec3(.75,.82,1.)*f*h*h*.07,1.);}'
  }));
  cone.position.copy(from);
  cone.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),new T.Vector3(...to).sub(from).normalize());
  return cone;
}
