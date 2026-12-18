import * as THREE from 'three';
import {OrbitControls} from './assets/OrbitControls.js';
const host=document.getElementById('robot-canvas');
try{init()}catch(error){console.warn('3D fallback:',error);window.dispatchEvent(new Event('robot-unavailable'))}
function init(){
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off';
let renderer;try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})}catch{renderer=new SoftwareRenderer()}renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.append(renderer.domElement);host.classList.add('webgl-ready');
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(7,5.8,9);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.055;controls.enablePan=false;controls.enableZoom=false;controls.minPolarAngle=.4;controls.maxPolarAngle=1.52;controls.target.set(0,1,0);controls.autoRotate=!reduce;controls.autoRotateSpeed=.45;controls.update();
renderer.domElement.setAttribute('aria-label','Drag to rotate the conceptual Mini Garbage Collector robot. Use the collection cycle and exploded view buttons below for more views.');renderer.domElement.setAttribute('role','img');
const ambient=new THREE.HemisphereLight(0xa1bac9,0x171717,2);scene.add(ambient);const key=new THREE.DirectionalLight(0xf5e9e1,5);key.position.set(1,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-6;key.shadow.camera.right=6;key.shadow.camera.top=6;key.shadow.camera.bottom=-6;key.shadow.normalBias=.03;scene.add(key);const rim=new THREE.DirectionalLight(0xf51f47,7);rim.position.set(-5,3,-3);scene.add(rim);const fill=new THREE.PointLight(0xb1d1f9,55,18);fill.position.set(5,2,-1);scene.add(fill);const sweep=new THREE.SpotLight(0xf92e4a,0,28,.3,.65,1.2);sweep.position.set(-6,4,3);scene.add(sweep,sweep.target);
const metal=new THREE.MeshStandardMaterial({color:0x9b9fa2,metalness:.86,roughness:.31});const darkMetal=new THREE.MeshStandardMaterial({color:0x25232a,metalness:.75,roughness:.36});const tire=new THREE.MeshStandardMaterial({color:0x161419,roughness:.87});const treadMat=new THREE.MeshStandardMaterial({color:0x272329,roughness:.85});const red=new THREE.MeshStandardMaterial({color:0x8d1024,metalness:.6,roughness:.3});const brightRed=new THREE.MeshStandardMaterial({color:0xc12740,metalness:.4,roughness:.3});const board=new THREE.MeshStandardMaterial({color:0x163f37,roughness:.56,metalness:.3});const black=new THREE.MeshStandardMaterial({color:0x0d0d11,roughness:.5,metalness:.4});const brass=new THREE.MeshStandardMaterial({color:0xb79149,metalness:.75,roughness:.35});const glow=new THREE.MeshStandardMaterial({color:0xff5266,emissive:0xeb1638,emissiveIntensity:2});
const robot=new THREE.Group();scene.add(robot);robot.rotation.y=-.25;const chassis=new THREE.Group(),wheelsGroup=new THREE.Group(),electronics=new THREE.Group(),arm=new THREE.Group();robot.add(chassis,wheelsGroup,electronics,arm);const parts=[chassis,wheelsGroup,electronics,arm];const wheels=[];
function box(w,h,d,mat,parent,x=0,y=0,z=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh}
function cyl(r,h,mat,parent,x,y,z,rx=0,rz=0,r2=r){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r2,h,32),mat);m.position.set(x,y,z);m.rotation.set(rx,0,rz);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function beam(a,b,r,mat,parent){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b);const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,va.distanceTo(vb),12),mat);mesh.position.copy(va).add(vb).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),vb.sub(va).normalize());mesh.castShadow=true;parent.add(mesh);return mesh}
box(2.65,.14,3.5,darkMetal,chassis,0,.78,0);box(2.58,.12,3.4,metal,chassis,0,1.23,0);for(const x of [-1.27,1.27]){box(.07,.38,3.5,red,chassis,x,1.03,0);box(.09,.08,3.55,metal,chassis,x,1.3,0);for(const z of [-1.57,-.6,.6,1.57]){cyl(.045,.55,metal,chassis,x,1.07,z);cyl(.085,.045,metal,chassis,x,1.38,z);}}
for(const z of [-1.15,1.15]){cyl(.07,3.45,metal,wheelsGroup,0,.67,z,0,Math.PI/2);for(const x of [-1.52,1.52]){const wheel=new THREE.Group();wheel.position.set(x,.66,z);wheelsGroup.add(wheel);wheels.push(wheel);cyl(.65,.44,tire,wheel,0,0,0,0,Math.PI/2);cyl(.42,.475,metal,wheel,0,0,0,0,Math.PI/2);cyl(.32,.49,darkMetal,wheel,0,0,0,0,Math.PI/2);cyl(.12,.54,metal,wheel,0,0,0,0,Math.PI/2);for(let i=0;i<16;i++){let a=i*Math.PI*2/16;const t=box(.47,.09,.16,treadMat,wheel,0,Math.sin(a)*.63,Math.cos(a)*.63);t.rotation.x=-a;}
for(let i=0;i<6;i++){const a=i*Math.PI/3;const spoke=box(.51,.085,.27,metal,wheel,0,Math.sin(a)*.22,Math.cos(a)*.22);spoke.rotation.x=-a;}box(.44,.26,.3,darkMetal,wheelsGroup,x*.65,.75,z);}}
box(1.15,.08,1.0,board,electronics,0,1.46,-.9);box(.65,.11,.55,darkMetal,electronics,0,1.55,-.87);box(.27,.09,.35,metal,electronics,.35,1.58,-.65);for(let j=0;j<2;j++)for(let i=0;i<10;i++)box(.025,.06,.04,brass,electronics,(j===0?-.49:.49),1.56,-1.3+i*.08);for(let i=0;i<4;i++)box(.1,.05,.04,glow,electronics,-.23+i*.14,1.59,-.4);
for(let i=0;i<3;i++){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(-.4+i*.12,1.57,-.3),new THREE.Vector3(-.9+i*.13,1.8,.3),new THREE.Vector3(-.52+i*.12,1.5,.7)]);const wire=new THREE.Mesh(new THREE.TubeGeometry(curve,14,.018,6,false),i===0?brightRed:brass);electronics.add(wire)}
box(.8,.48,.57,black,electronics,0,1.5,.25);box(.65,.03,.45,red,electronics,0,1.76,.25);
// Small rear collection tray, shown as a design concept.
box(1.85,.05,.8,darkMetal,chassis,0,1.43,-1.2);box(1.85,.42,.045,red,chassis,0,1.65,-1.63);for(const x of [-.91,.91])box(.045,.42,.8,red,chassis,x,1.65,-1.23);
arm.position.set(0,1.36,.6);cyl(.23,.75,metal,arm,0,0,0,0,Math.PI/2);for(const x of [-.34,.34]){beam([x,0,0],[x,.95,.72],.075,metal,arm);beam([x,.95,.72],[x,.72,1.6],.065,metal,arm);cyl(.15,.1,red,arm,x,.95,.72,0,Math.PI/2);cyl(.12,.1,darkMetal,arm,x,.72,1.6,0,Math.PI/2)}box(.45,.4,.36,black,arm,0,.04,.09);box(.31,.24,.32,red,arm,0,.04,.3);box(.68,.12,.35,metal,arm,0,.72,1.6);
const gripLeft=new THREE.Group(),gripRight=new THREE.Group();gripLeft.position.set(-.19,.72,1.7);gripRight.position.set(.19,.72,1.7);arm.add(gripLeft,gripRight);for(const [jaw,sign] of [[gripLeft,-1],[gripRight,1]]){box(.13,.18,.63,brightRed,jaw,sign*.12,0,.2);box(.28,.18,.12,metal,jaw,0,0,.53);for(let i=0;i<3;i++)box(.06,.19,.05,darkMetal,jaw,-sign*.1,0,.42+i*.08)}
// Printed-style team badge on the front panel.
const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=128;const ctx=labelCanvas.getContext('2d');ctx.fillStyle='#790e25';ctx.fillRect(0,0,512,128);ctx.fillStyle='#f7eeea';ctx.font='bold 58px Arial';ctx.textAlign='center';ctx.fillText('TITAN FORGE',256,91);const texture=new THREE.CanvasTexture(labelCanvas);texture.colorSpace=THREE.SRGBColorSpace;const label=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.375),new THREE.MeshStandardMaterial({map:texture,roughness:.55,metalness:.3}));label.position.set(0,1.06,1.758);chassis.add(label);for(const x of [-1.05,1.05])box(.18,.055,.04,glow,chassis,x,1.08,1.78);
const ground=new THREE.Mesh(new THREE.CircleGeometry(5.8,80),new THREE.ShadowMaterial({opacity:.45}));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;scene.add(ground);
const platform=new THREE.Mesh(new THREE.CylinderGeometry(3.5,3.65,.08,96),new THREE.MeshStandardMaterial({color:0x151116,metalness:.45,roughness:.6,transparent:true,opacity:.8}));platform.position.y=-.08;platform.receiveShadow=true;scene.add(platform);
for(const r of [3.1,3.6]){const torus=new THREE.Mesh(new THREE.TorusGeometry(r,.011,6,100),new THREE.MeshBasicMaterial({color:0x777777,transparent:true,opacity:.6}));torus.rotation.x=Math.PI/2;torus.position.y=-.02;scene.add(torus)}
// Dry litter props: paper is collectible; bottle and cardboard remain visible nearby.
const debris=new THREE.Group();scene.add(debris);
const paperGeometry=new THREE.IcosahedronGeometry(.22,1);const pp=paperGeometry.attributes.position;for(let i=0;i<pp.count;i++){const scale=.8+.24*Math.sin(i*19.73);pp.setXYZ(i,pp.getX(i)*scale,pp.getY(i)*scale,pp.getZ(i)*scale)}paperGeometry.computeVertexNormals();
const paper=new THREE.Mesh(paperGeometry,new THREE.MeshStandardMaterial({color:0xd5c9b4,roughness:1}));paper.name='collectible-paper';paper.position.set(0,.2,2.96);paper.rotation.set(.1,.45,.25);paper.castShadow=true;debris.add(paper);
const bottle=new THREE.Group();bottle.name='discarded-plastic-bottle';bottle.position.set(1.25,.2,2.85);bottle.rotation.set(0,.4,Math.PI/2);debris.add(bottle);const plastic=new THREE.MeshStandardMaterial({color:0x9bc3cb,roughness:.48,metalness:.12});cyl(.12,.53,plastic,bottle,0,0,0);cyl(.075,.12,plastic,bottle,0,.32,0);cyl(.08,.065,new THREE.MeshStandardMaterial({color:0x2369ae,roughness:.6}),bottle,0,.4,0);for(const y of [-.17,-.06,.06,.17])cyl(.126,.025,plastic,bottle,0,y,0);
const cardboard=box(.45,.025,.31,new THREE.MeshStandardMaterial({color:0x9b6a36,roughness:1}),debris,-1.2,.035,2.6);cardboard.name='cardboard-scrap';cardboard.rotation.y=-.4;
const gripPoint=new THREE.Vector3(0,.72,2.15),trayPoint=new THREE.Vector3(0,1.65,-1.2),dropFrom=new THREE.Vector3();let paperCollected=false;host.dataset.trashState='ready';

const filmHost=document.querySelector('.film-visual');
if(filmHost) {
  try { installFilm(filmHost); } catch { /* The concept image remains visible. */ }
}

function installFilm(mount) {
  const film=document.getElementById('home');
  if(!film?.classList.contains('robot-film')) return;
  const filmScene=new THREE.Scene();
  const filmCamera=new THREE.PerspectiveCamera(35,1,.1,80);
  const filmRenderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
  filmRenderer.setPixelRatio(Math.min(1.45,devicePixelRatio));
  filmRenderer.setClearColor(0,0);
  filmRenderer.toneMapping=THREE.ACESFilmicToneMapping;
  filmRenderer.toneMappingExposure=1.16;
  filmRenderer.shadowMap.enabled=true;
  filmRenderer.shadowMap.type=THREE.PCFSoftShadowMap;
  filmRenderer.domElement.setAttribute('aria-hidden','true');

  const filmRobot=robot.clone(true);
  const counterpart=(source,target,object)=>{
    if(source===object) return target;
    for(let i=0;i<source.children.length;i++){
      const found=counterpart(source.children[i],target.children[i],object);
      if(found) return found;
    }
  };
  const filmArm=counterpart(robot,filmRobot,arm);
  const filmLeft=counterpart(robot,filmRobot,gripLeft);
  const filmRight=counterpart(robot,filmRobot,gripRight);
  const filmWheels=wheels.map(wheel=>counterpart(robot,filmRobot,wheel));
  const filmPaper=paper.clone();
  const filmPlatform=platform.clone();
  filmPlatform.material=platform.material.clone();
  filmPlatform.material.opacity=1;
  filmScene.add(filmRobot,filmPaper,filmPlatform,bottle.clone(true),cardboard.clone());
  const rim=new THREE.Mesh(new THREE.TorusGeometry(3.51,.015,8,100),new THREE.MeshBasicMaterial({color:0xff394d}));
  rim.rotation.x=-Math.PI/2;
  rim.position.y=-.02;
  filmScene.add(rim,new THREE.HemisphereLight(0xffded9,0x17070e,1.08));
  for(const [color,power,point] of [[0xffe7df,3.15,[2,6,5]],[0xff0c32,6.3,[-4,3,-5]],[0xff263c,3.5,[5,1,-2]]]){
    const lamp=new THREE.DirectionalLight(color,power);
    lamp.position.set(...point);
    if(color===0xffe7df){
      lamp.castShadow=true;
      lamp.shadow.mapSize.set(1024,1024);
      Object.assign(lamp.shadow.camera,{left:-6,right:6,top:6,bottom:-6,far:25});
      lamp.shadow.normalBias=.035;
      lamp.shadow.bias=-.00015;
    }
    filmScene.add(lamp);
  }

  const stage=film.querySelector('.film-stage');
  const chapters=[...film.querySelectorAll('.film-chapter')];
  const buttons=[...film.querySelectorAll('[data-film-step]')];
  const meter=film.querySelector('.film-meter');
  const reduce=()=>document.documentElement.dataset.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limit=(value)=>THREE.MathUtils.clamp(value,0,1);
  let frame=null, active=-1, visible=true, aspect=1;
  const floorPaper=paper.position.clone();
  const dropPosition=new THREE.Vector3();
  const target=new THREE.Vector3();
  const angles=[.68,.29,-.47,-1.69,-2.37];
  const heights=[5.8,4.7,6.3,5.5,4.2];
  const ranges=[10.4,9.4,9.5,9.2,10.2];
  function paint(){
    frame=null;
    if(!visible)return;
    const span=film.offsetHeight-stage.offsetHeight;
    const threshold=parseFloat(getComputedStyle(stage).top)||0;
    const p=reduce()?0:limit((threshold-film.getBoundingClientRect().top)/Math.max(1,span));
    const segment=p*4;
    const step=Math.min(3,Math.floor(segment));
    const mix=segment-step;
    const chapter=Math.min(3,Math.floor(p*4));
    if(chapter!==active){
      film.dataset.chapter=String(chapter);
      chapters.forEach((item,i)=>{item.hidden=i!==chapter});
      buttons.forEach((item,i)=>{if(i===chapter)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')});
      active=chapter;
    }
    meter.style.transform='scaleX('+p+')';
    const t=p*9.5;
    const move=t<1.4?smooth(0,.4,t/1.4):t>8?smooth(.4,0,(t-8)/1.5):.4;
    filmRobot.position.z=move;
    filmWheels.forEach(w=>{w.rotation.x=-move*1.5});
    filmArm.rotation.x=t<2.8?smooth(0,.85,(t-1.4)/1.4):t<3.4?.85:t<4.8?smooth(.85,-.45,(t-3.4)/1.4):t<7.6?-.45:smooth(-.45,0,(t-7.6)/1.6);
    filmArm.rotation.y=t<4.8?0:t<6.2?smooth(0,Math.PI,(t-4.8)/1.4):t<7.6?Math.PI:smooth(Math.PI,0,(t-7.6)/1.6);
    const jaw=t<2.8?.5:t<3.4?smooth(.5,.035,(t-2.8)/.6):t<6.4?.035:smooth(.035,.5,(t-6.4)/.4);
    filmLeft.rotation.y=-jaw;
    filmRight.rotation.y=jaw;
    filmRobot.updateMatrixWorld(true);
    filmPaper.position.copy(floorPaper);
    if(t>=3.3&&t<6.4)filmPaper.position.copy(filmArm.localToWorld(gripPoint.clone()));
    if(t>=6.4){
      const tray=filmRobot.localToWorld(trayPoint.clone());
      dropPosition.set(0,2.8,-1.55).add(filmRobot.position);
      filmPaper.position.copy(dropPosition).lerp(tray,smooth(0,1,t-6.4));
    }
    const angle=smooth(angles[step],angles[step+1],mix);
    const range=smooth(ranges[step],ranges[step+1],mix)*Math.max(1,1.05/aspect);
    filmCamera.position.set(Math.sin(angle)*range,smooth(heights[step],heights[step+1],mix),Math.cos(angle)*range);
    target.set(0,1,0);
    filmCamera.lookAt(target);
    filmPlatform.material.color.setHex(chapter===2?0x30131b:0x170e15);
    filmRenderer.render(filmScene,filmCamera);
  }
  const queue=()=>{if(frame===null&&visible)frame=requestAnimationFrame(paint)};
  const fit=()=>{
    const w=mount.clientWidth,h=mount.clientHeight;
    if(!w||!h)return;
    aspect=w/h; filmCamera.aspect=aspect;
    filmCamera.updateProjectionMatrix();
    filmRenderer.setSize(w,h);
    queue();
  };
  mount.append(filmRenderer.domElement);
  mount.classList.add('film-rendering');
  film.classList.add('film-ready');
  buttons.forEach((button,i)=>button.addEventListener('click',()=>{
    const offset=(parseFloat(getComputedStyle(stage).top)||0);
    const top=window.scrollY+film.getBoundingClientRect().top-offset;
    window.scrollTo({top:top+(film.offsetHeight-stage.offsetHeight)*(i/4+.003),behavior:reduce()?'instant':'smooth'});
  }));
  filmRenderer.domElement.addEventListener('webglcontextlost',()=>mount.classList.remove('film-rendering'));
  new ResizeObserver(fit).observe(mount);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;queue()}).observe(stage);
  addEventListener('scroll',queue,{passive:true});
  addEventListener('forge-motion',queue);
  fit();
}

const count=90,positions=new Float32Array(count*3);for(let i=0;i<count;i++){positions[i*3]=(Math.random()-.5)*13;positions[i*3+1]=Math.random()*7;positions[i*3+2]=(Math.random()-.5)*11}const pointsGeometry=new THREE.BufferGeometry();pointsGeometry.setAttribute('position',new THREE.BufferAttribute(positions,3));const sparks=new THREE.Points(pointsGeometry,new THREE.PointsMaterial({size:.018,color:0xffffff,transparent:true,opacity:.65}));scene.add(sparks);
let wakeStart=0,wakeSeen=false,wakePhase='',wakeStage=document.getElementById('model-stage');const awakeButton=document.getElementById('robot-awaken'),restCamera=camera.position.clone();function finishWake(complete=false){wakeStart=0;renderer.cinemaGain=1;ambient.intensity=2;key.intensity=5;fill.intensity=55;sweep.intensity=0;controls.autoRotate=!reduce&&!demoStart;awakeButton.disabled=false;awakeButton.setAttribute('aria-busy','false');wakeStage.dataset.awakening='ready';if(complete){camera.position.copy(restCamera);document.getElementById('scene-status').textContent='Robot awake. Drag to inspect it, or play a collection cycle.';}}function awaken(){if(reduce||demoStart)return;wakeSeen=true;ignitionStart=0;explode=false;document.getElementById('explode').setAttribute('aria-pressed','false');document.getElementById('explode').textContent='Exploded view';wakeStart=performance.now();wakePhase='';awakeButton.disabled=true;awakeButton.setAttribute('aria-busy','true');controls.autoRotate=false;camera.position.copy(restCamera).multiplyScalar(1.22);wakeStage.dataset.awakening='silhouette';document.getElementById('scene-status').textContent='Awakening the robot: silhouette, light sweep, gripper, backlight.';}awakeButton.onclick=()=>{awaken();wakeStage.scrollIntoView({behavior:reduce?'instant':'smooth'})};let scrollOrbit=.5,scrollOrbitTarget=.5,userOrbit=false;controls.addEventListener('start',()=>{userOrbit=true;if(wakeStart)finishWake()});window.addEventListener('model-scroll',e=>{scrollOrbitTarget=e.detail});let impactPower=0;window.addEventListener('forge-impact',()=>{if(visible)impactPower=1});let ignitionStart=0,ignitionBase=-.25;const arrivalStart=performance.now();let visible=true,explode=false,explodeFactor=0,demoStart=0,partHighlight=null,lastTime=performance.now(),frameHandle;const originalMaterials=new Map();robot.traverse(m=>{if(m.isMesh)originalMaterials.set(m,m.material)});
const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()};new ResizeObserver(resize).observe(host);resize();
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible&&wakeStart)finishWake();if(visible){if(!wakeSeen&&!reduce)awaken();lastTime=performance.now();if(!frameHandle)frameHandle=requestAnimationFrame(frame)}},{threshold:0}).observe(host);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&visible&&!frameHandle){lastTime=performance.now();frameHandle=requestAnimationFrame(frame)}});
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.classList.remove('webgl-ready');window.dispatchEvent(new Event('robot-unavailable'))});
window.addEventListener('robot-part',e=>{partHighlight=e.detail;const group={drive:wheelsGroup,brain:electronics,arm:arm,chassis:chassis}[partHighlight];robot.traverse(m=>{if(m.isMesh){if(m.material!==originalMaterials.get(m))m.material.dispose();m.material=originalMaterials.get(m)}});if(group){group.traverse(m=>{if(m.isMesh){const mat=originalMaterials.get(m).clone();mat.emissive=new THREE.Color(0xffffff);mat.emissiveIntensity=.35;m.material=mat}});document.getElementById('scene-status').textContent='Highlighted in the 3D model: '+({drive:'four-wheel drive',brain:'ESP32-S3 electronics',arm:'lift and gripper',chassis:'chassis platform'}[partHighlight])}});
document.getElementById('robot-spin').onclick=()=>{if(wakeStart)finishWake();window.dispatchEvent(new Event('robot-orbit'));document.getElementById('model-stage').scrollIntoView({behavior:reduce?'instant':'smooth'})};window.addEventListener('forge-motion',e=>{reduce=!e.detail;controls.autoRotate=!reduce&&!demoStart;if(reduce){if(wakeStart)finishWake();ignitionStart=0;robot.rotation.y=-.25;robot.position.y=0;rim.intensity=7}});window.addEventListener('robot-orbit',()=>{if(reduce)return;ignitionStart=performance.now();ignitionBase=robot.rotation.y;controls.autoRotate=false;});
document.getElementById('explode').onclick=()=>{if(wakeStart)finishWake();explode=!explode;document.getElementById('explode').setAttribute('aria-pressed',explode);document.getElementById('explode').textContent=explode?'Assembled view':'Exploded view';document.getElementById('scene-status').textContent=explode?'Exploded concept view: drive, chassis, electronics and arm.':'Assembled concept model.';document.getElementById('model-stage').scrollIntoView({behavior:reduce?'instant':'smooth'})};
document.getElementById('play-demo').onclick=()=>{if(demoStart)return;if(wakeStart)finishWake();explode=false;document.getElementById('explode').setAttribute('aria-pressed','false');document.getElementById('explode').textContent='Exploded view';demoStart=performance.now();robot.rotation.y=0;paper.position.set(0,.2,2.96);host.dataset.trashState='collecting';paperCollected=false;document.getElementById('play-demo').disabled=true;document.getElementById('scene-status').textContent='Trash collection: approach the paper, grip, lift, turn and deposit in the tray.';document.querySelector('.model-label small').textContent='Collection cycle · approach / grip / lift / release';document.getElementById('model-stage').scrollIntoView({behavior:reduce?'instant':'smooth'});controls.autoRotate=false};
function smooth(a,b,t){t=Math.max(0,Math.min(1,t));return a+(b-a)*t*t*(3-2*t)}
function frame(now){frameHandle=null;if(!visible||document.hidden)return;if(renderer.software&&now-lastTime<55){frameHandle=requestAnimationFrame(frame);return}const dt=Math.min((now-lastTime)/1000,.05);lastTime=now;explodeFactor=reduce?Number(explode):THREE.MathUtils.damp(explodeFactor,Number(explode),4,dt);chassis.position.y=explodeFactor*.65;electronics.position.y=explodeFactor*1.5;arm.position.y=1.36+explodeFactor*2.2;wheelsGroup.children.forEach(m=>{if(m.type==='Group')m.position.x=Math.sign(m.position.x)*(1.52+explodeFactor*.6)});
if(demoStart){
 const t=(now-demoStart)/1000;const move=t<1.4?smooth(0,.4,t/1.4):t>8?smooth(.4,0,(t-8)/1.5):.4;robot.position.z=move;wheels.forEach(w=>w.rotation.x=-move*1.5);
 arm.rotation.x=t<2.8?smooth(0,.85,(t-1.4)/1.4):t<3.4?.85:t<4.8?smooth(.85,-.45,(t-3.4)/1.4):t<7.6?-.45:smooth(-.45,0,(t-7.6)/1.6);
 arm.rotation.y=t<4.8?0:t<6.2?smooth(0,Math.PI,(t-4.8)/1.4):t<7.6?Math.PI:smooth(Math.PI,0,(t-7.6)/1.6);
 const grip=t<2.8?.5:t<3.4?smooth(.5,.035,(t-2.8)/.6):t<6.4?.035:smooth(.035,.5,(t-6.4)/.4);gripLeft.rotation.y=-grip;gripRight.rotation.y=grip;
 robot.updateMatrixWorld(true);
 if(t>=3.3&&t<6.4){paper.position.copy(arm.localToWorld(gripPoint.clone()));dropFrom.copy(paper.position);host.dataset.trashState='gripped'}
 if(t>=6.4&&t<7.4){paper.position.copy(dropFrom).lerp(robot.localToWorld(trayPoint.clone()),smooth(0,1,(t-6.4)/1));host.dataset.trashState='depositing'}
 if(t>=7.4){paper.position.copy(robot.localToWorld(trayPoint.clone()));host.dataset.trashState='collected'}
 if(t>=9.5){paperCollected=true;demoStart=0;robot.position.z=0;arm.rotation.set(0,0,0);robot.updateMatrixWorld(true);paper.position.copy(robot.localToWorld(trayPoint.clone()));controls.autoRotate=!reduce;document.getElementById('play-demo').disabled=false;document.getElementById('scene-status').textContent='Paper collected in the rear tray. Bottle and cardboard show other dry-litter test objects. This is a concept demonstration.';document.querySelector('.model-label small').textContent='Collection complete · paper in the tray'}
}else{gripLeft.rotation.y=-.35;gripRight.rotation.y=.35}

if(!reduce&&!userOrbit&&!ignitionStart&&!demoStart){scrollOrbit=THREE.MathUtils.damp(scrollOrbit,scrollOrbitTarget,3,dt);robot.rotation.y=-.25+(scrollOrbit-.5)*1.15;}if(ignitionStart){const p=Math.min(1,(now-ignitionStart)/3000),ease=1-Math.pow(1-p,3);robot.rotation.y=ignitionBase+Math.PI*2*ease;robot.position.y=Math.sin(p*Math.PI)*.2;rim.intensity=7+Math.sin(p*Math.PI)*5;glow.emissiveIntensity=2+Math.sin(p*Math.PI)*2;if(p>=1){ignitionStart=0;robot.rotation.y=ignitionBase;controls.autoRotate=!reduce&&!demoStart;robot.position.y=0}}else if(!demoStart&&!reduce){robot.position.y=Math.sin(now*.0013)*.035;}if(!reduce){const arrival=Math.min(1,(now-arrivalStart)/1800);robot.scale.setScalar(.88+.12*(1-Math.pow(1-arrival,3)));sparks.rotation.y+=dt*.035;}else robot.scale.setScalar(1);if(wakeStart){const t=(now-wakeStart)/1000,p=Math.min(1,t/5.8),illum=smooth(.08,1,(t-1)/3.8);renderer.cinemaGain=illum;ambient.intensity=.12+1.88*illum;key.intensity=.15+4.85*illum;fill.intensity=3+52*illum;sweep.intensity=38*Math.sin(Math.min(1,Math.max(0,(t-.5)/4.2))*Math.PI);sweep.position.x=-6+12*smooth(0,1,(t-.6)/3.5);sweep.target.position.set(-1.3+2.6*p,1,0);wakeStage.style.setProperty('--model-sweep',(-120+250*p)+'%');camera.position.copy(restCamera).multiplyScalar(1.22-.22*smooth(0,1,p));gripLeft.rotation.y=-smooth(0,.44,(t-2)/2.5);gripRight.rotation.y=smooth(0,.44,(t-2)/2.5);arm.rotation.x=-Math.sin(p*Math.PI)*.08;const phase=t<1?'silhouette':t<2.7?'light-sweep':t<4.5?'gripper':'backlight';if(phase!==wakePhase){wakePhase=phase;wakeStage.dataset.awakening=phase}if(t>=5.8)finishWake(true);}if(impactPower>.001){impactPower=Math.max(0,impactPower-dt*3.5);rim.intensity=7+impactPower*5;robot.rotation.z=Math.sin(now*.06)*impactPower*.009}else{robot.rotation.z=0;if(!ignitionStart)rim.intensity=7}if(!demoStart&&paperCollected){robot.updateMatrixWorld(true);paper.position.copy(chassis.localToWorld(trayPoint.clone()))}controls.update(dt);renderer.render(scene,camera);frameHandle=requestAnimationFrame(frame)}
frameHandle=requestAnimationFrame(frame);
}

// A small projected-mesh renderer preserves orbit and mechanism controls on devices without WebGL.
function SoftwareRenderer(){
this.software=true;this.domElement=document.createElement('canvas');this.shadowMap={};let width=1,height=1,dpr=1;const context=this.domElement.getContext('2d');const cache=new WeakMap();
this.setPixelRatio=n=>dpr=Math.min(n,1.2);this.setClearColor=()=>{};this.setSize=(w,h)=>{width=w;height=h;this.domElement.width=w*dpr;this.domElement.height=h*dpr;this.domElement.style.width=w+'px';this.domElement.style.height=h+'px'};
this.render=(scene,camera)=>{
scene.updateMatrixWorld();camera.updateMatrixWorld();camera.matrixWorldInverse.copy(camera.matrixWorld).invert();const vp=new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);const tris=[];const toLight=new THREE.Vector3(.3,.9,.6).normalize(),rimLight=new THREE.Vector3(-.8,.3,-.4).normalize();
scene.traverse(mesh=>{if(!mesh.isMesh||!mesh.visible||mesh.material.isShadowMaterial)return;let parent=mesh.parent;while(parent){if(!parent.visible)return;parent=parent.parent}const geometry=mesh.geometry,mat=Array.isArray(mesh.material)?mesh.material[0]:mesh.material;if(mat.opacity===0)return;let data=cache.get(geometry);if(!data){const p=geometry.attributes.position,idx=geometry.index;data={points:[],faces:[]};for(let i=0;i<p.count;i++)data.points.push(new THREE.Vector3().fromBufferAttribute(p,i));const n=idx?idx.count:p.count;for(let i=0;i<n;i+=3){let a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,c=idx?idx.getX(i+2):i+2;data.faces.push([a,b,c])}cache.set(geometry,data)}const projected=data.points.map(p=>p.clone().applyMatrix4(mesh.matrixWorld).applyMatrix4(vp));const normalMatrix=new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);const color=mat.color||new THREE.Color(0x777777);for(const f of data.faces){const a=projected[f[0]],b=projected[f[1]],c=projected[f[2]];if(a.z>1||b.z>1||c.z>1)continue;const cross=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);if(cross<=0&&mat.side!==THREE.DoubleSide)continue;const normal=new THREE.Vector3().subVectors(data.points[f[1]],data.points[f[0]]).cross(new THREE.Vector3().subVectors(data.points[f[2]],data.points[f[0]])).normalize().applyMatrix3(normalMatrix).normalize();let light=.4+Math.max(0,normal.dot(toLight))*.8;const rim=Math.max(0,normal.dot(rimLight))*.45;let col=color.clone().multiplyScalar(light*(this.cinemaGain??1));col.r+=rim*.24;const emissive=mat.emissive;if(emissive)col.add(emissive.clone().multiplyScalar(Math.min(mat.emissiveIntensity||0,.65)));col.convertLinearToSRGB();const rgb=`rgb(${Math.min(255,col.r*255)|0},${Math.min(255,col.g*255)|0},${Math.min(255,col.b*255)|0})`;tris.push({a,b,c,z:(a.z+b.z+c.z)/3,color:rgb,opacity:mat.transparent?mat.opacity:1})}});
context.setTransform(dpr,0,0,dpr,0,0);context.clearRect(0,0,width,height);const grad=context.createRadialGradient(width*.5,height*.66,2,width*.5,height*.66,width*.35);grad.addColorStop(0,'#0008');grad.addColorStop(1,'#0000');context.fillStyle=grad;context.fillRect(0,0,width,height);tris.sort((a,b)=>b.z-a.z);for(const t of tris){context.globalAlpha=t.opacity;context.fillStyle=t.color;context.beginPath();context.moveTo((t.a.x+1)*width/2,(1-t.a.y)*height/2);context.lineTo((t.b.x+1)*width/2,(1-t.b.y)*height/2);context.lineTo((t.c.x+1)*width/2,(1-t.c.y)*height/2);context.closePath();context.fill();context.strokeStyle=t.color;context.lineWidth=.45;context.stroke()}context.globalAlpha=1;
};
}
