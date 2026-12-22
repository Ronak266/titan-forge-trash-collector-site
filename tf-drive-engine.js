(()=>{'use strict';
const board=document.getElementById('drive-canvas');if(!board)return;
const ctx=board.getContext('2d');if(!ctx)return;
const section=document.getElementById('forge-drive'),msg=document.getElementById('drive-message'),count=document.getElementById('drive-clean'),cargoText=document.getElementById('drive-state'),mode=document.getElementById('drive-mode'),keys=new Set(),touch=new Set(),buttons=[...section.querySelectorAll('[data-drive]')];
const W=960,H=600,bin={x:107,y:110,w:100,h:105},obstacles=[{x:355,y:180,w:132,h:50},{x:620,y:350,w:49,h:142},{x:265,y:420,w:112,h:44}];
const clamp=(x,l,h)=>Math.max(l,Math.min(h,x));const hypot=(x,y)=>Math.hypot(x,y);
let robot,items,cargo,visible=false,raf=0,last=0,stamp=0,tread=0,path=[],scoreGlow=0,changed=true;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function reset(){robot={x:145,y:475,a:-Math.PI/2,v:0};items=[{x:255,y:255,kind:0},{x:560,y:108,kind:1},{x:795,y:275,kind:2},{x:790,y:475,kind:1}];cargo=null;tread=0;path=[];changed=true;keys.clear();touch.clear();buttons.forEach(b=>b.dataset.held='false');update('Drive to the highlighted litter.');render(0)}
function update(message){if(message)msg.textContent=message;count.textContent=items.length+(cargo?1:0)+' items remaining';cargoText.textContent=cargo?'GRIPPER HOLDING LITTER':'GRIPPER EMPTY';if(items.length===0&&!cargo){msg.textContent='Collection complete — all litter delivered.';mode.textContent='STREET CLEARED'}else mode.textContent='VIRTUAL DRIVE'}
function front(){return {x:robot.x+Math.cos(robot.a)*42,y:robot.y+Math.sin(robot.a)*42}}
function pick(){if(cargo){update('Already holding an item. Return to the sorting zone.');return}const f=front();let k=-1,d=54;items.forEach((a,i)=>{let n=hypot(a.x-f.x,a.y-f.y);if(n<d){d=n;k=i}});if(k===-1){update('Move the gripper closer to a litter item.');return}cargo=items.splice(k,1)[0];changed=true;scoreGlow=.75;update('Item collected. Return to the sorting zone.');render(0)}
function deposit(){if(!cargo){update('Collect a piece of litter first.');return}const f=front();if(f.x>bin.x-70&&f.x<bin.x+bin.w+34&&f.y>bin.y-55&&f.y<bin.y+bin.h+35){cargo=null;changed=true;scoreGlow=1;update('Litter deposited. Find the next item.');render(0)}else update('Bring the gripper into the marked sorting zone.')}
function collide(x,y){if(x<53||x>W-53||y<53||y>H-53)return true;for(const o of obstacles){let cx=clamp(x,o.x,o.x+o.w),cy=clamp(y,o.y,o.y+o.h);if(hypot(x-cx,y-cy)<38)return true}return false}
const map={KeyW:'forward',ArrowUp:'forward',KeyS:'back',ArrowDown:'back',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right'};
function held(x){return keys.has(x)||touch.has(x)}
function tick(dt){let throttle=Number(held('forward'))-Number(held('back')),turn=Number(held('right'))-Number(held('left'));const goal=throttle*162;robot.v+=(goal-robot.v)*Math.min(1,dt*15);if(!throttle)robot.v=0;robot.a+=turn*dt*2.55;const nx=robot.x+Math.cos(robot.a)*robot.v*dt,ny=robot.y+Math.sin(robot.a)*robot.v*dt;
 if(!collide(nx,ny)){if(Math.abs(robot.v)>1){robot.x=nx;robot.y=ny;tread+=robot.v*dt*.19;if(!reduced.matches&&path.length<120&&Math.random()>.68)path.push({x:nx,y:ny,age:1.0})}}else if(throttle)robot.v=0;
 for(const p of path)p.age-=dt*.75;path=path.filter(p=>p.age>0);scoreGlow=Math.max(0,scoreGlow-dt*1.8);}
function line(x1,y1,x2,y2,color,w=1){ctx.strokeStyle=color;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function disc(x,y,r,fill,stroke){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.stroke()}}
function item(a,selected=false){ctx.save();ctx.translate(a.x,a.y);ctx.rotate(a.kind*.72+.45);ctx.shadowColor='#f2bc76';ctx.shadowBlur=selected?9:0;
 if(a.kind===0){rect(-7,-13,14,26,'#ecdcc5');line(-6,-8,5,7,'#9f8c83',1);line(-7,3,3,11,'#a49586',1)}
 else if(a.kind===1){rect(-8,-15,16,31,'#b8c3c9');rect(-5,-10,10,16,'#ad3f43');rect(-5,-17,10,4,'#d4d2c5')}
 else{rect(-11,-8,22,16,'#b0d0ba');rect(-9,-5,17,10,'#688d83');rect(9,-4,5,8,'#d8d9bc')}
 ctx.restore();disc(a.x,a.y,25,null,selected?'#f8bd79':'#b5967155')}
function render(){ctx.clearRect(0,0,W,H);const bg=ctx.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#1f222c');bg.addColorStop(.45,'#151922');bg.addColorStop(1,'#10131c');ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
 // detailed industrial street markings are genuine simulation coordinates
 for(let x=20;x<W;x+=34)for(let y=20;y<H;y+=34){rect(x,y,1,1,'#59606b33')}
 rect(28,28,W-56,4,'#8e383f');rect(28,H-32,W-56,4,'#8e383f');rect(28,28,4,H-56,'#8e383f');rect(W-32,28,4,H-56,'#8e383f');
 for(let x=40;x<W-40;x+=80){rect(x,300,44,2,'#b8a89b26')}
 for(const o of obstacles){rect(o.x+8,o.y+12,o.w,o.h,'#04070d67');rect(o.x,o.y,o.w,o.h,'#323844');ctx.strokeStyle='#777d80';ctx.lineWidth=1.6;ctx.strokeRect(o.x,o.y,o.w,o.h);for(let i=10;i<o.w;i+=18)line(o.x+i,o.y+4,o.x+i,o.y+o.h-4,'#5c60685e',2)}
 rect(bin.x,bin.y,bin.w,bin.h,'#8b51472f');ctx.setLineDash([7,5]);ctx.strokeStyle='#f19b81';ctx.lineWidth=2;ctx.strokeRect(bin.x,bin.y,bin.w,bin.h);ctx.setLineDash([]);ctx.font='bold 12px monospace';ctx.fillStyle='#f0c2af';ctx.textAlign='center';ctx.fillText('SORTING',bin.x+bin.w/2,bin.y+bin.h/2-3);ctx.fillText('ZONE',bin.x+bin.w/2,bin.y+bin.h/2+14);
 const near=items.reduce((a,b)=>!a||hypot(robot.x-b.x,robot.y-b.y)<hypot(robot.x-a.x,robot.y-a.y)?b:a,null);items.forEach(a=>item(a,a===near&&!cargo));
 for(const p of path)disc(p.x,p.y,7,'rgba(239,77,74,'+(p.age*.095)+')');
 const f=front(),target=cargo?{x:bin.x+bin.w/2,y:bin.y+bin.h/2}:near;
 if(target){ctx.setLineDash([4,9]);line(f.x,f.y,target.x,target.y,'#ffc5ac48',1);ctx.setLineDash([])}
 ctx.save();ctx.translate(robot.x,robot.y);ctx.rotate(robot.a);ctx.shadowColor='#f73549';ctx.shadowBlur=15+scoreGlow*20;rect(-24,-26,48,52,'#772f38');ctx.shadowBlur=0;
 for(const x of [-20,20])for(const y of [-32,32]){rect(x-12,y-10,24,20,'#0b0d14');ctx.strokeStyle='#8e9599';ctx.lineWidth=1;ctx.strokeRect(x-12,y-10,24,20);for(let j=0;j<3;j++){let pos=(-10+(j*7+tread)%21+21)%21-10;line(x+pos,y-8,x+pos,y+8,'#474e54',2)}}
 rect(-29,-21,58,42,'#b9c9d333');ctx.strokeStyle='#dee5de';ctx.lineWidth=2;ctx.strokeRect(-29,-21,58,42);rect(-17,-13,22,26,'#14474b');rect(-13,-9,11,18,'#1c7581');rect(8,-7,14,14,'#242c31');for(let j=0;j<4;j++){line(-18,-17+j*5,12,14-j*5,j%2?'#f08355':'#e34f55',1.8)}
 line(23,-16,44,-15,'#d9e6e4',5);line(23,16,44,15,'#d9e6e4',5);line(44,-15,49,cargo?-5:-19,'#ecf2ef',4);line(44,15,49,cargo?5:19,'#ecf2ef',4);if(cargo){ctx.save();ctx.translate(44,0);item({x:0,y:0,kind:cargo.kind});ctx.restore()}disc(0,0,4,'#ff6663');ctx.restore();
 ctx.font='10px monospace';ctx.fillStyle='#e8bfb7';ctx.textAlign='left';ctx.fillText('TITAN FORGE / SIMULATION',49,H-40);
 if(!reduced.matches){const vignette=ctx.createRadialGradient(W/2,H/2,120,W/2,H/2,W*.7);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#05070e75');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H)}
}
function loop(t){raf=0;if(!visible||document.hidden)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;tick(dt);render();if(visible)raf=requestAnimationFrame(loop)}
function start(){if(!raf&&visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
function clearInputs(){keys.clear();touch.clear();buttons.forEach(b=>b.dataset.held='false');robot.v=0}
function isActive(){return section.contains(document.activeElement)}
document.addEventListener('keydown',e=>{if(!visible||!isActive()||document.documentElement.dataset.director==='on')return;const dir=map[e.code];if(dir){e.preventDefault();keys.add(dir);start()}else if((e.code==='KeyE'||e.code==='Space')&&!e.repeat&&document.activeElement===board){e.preventDefault();e.code==='KeyE'?pick():deposit()}});
document.addEventListener('keyup',e=>{const d=map[e.code];if(d)keys.delete(d)});
buttons.forEach(b=>{const dir=b.dataset.drive;const down=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);touch.add(dir);b.dataset.held='true';start()};const up=()=>{touch.delete(dir);b.dataset.held='false'};b.addEventListener('pointerdown',down);['pointerup','pointercancel','lostpointercapture'].forEach(k=>b.addEventListener(k,up));b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();touch.add(dir);b.dataset.held='true';start()}});b.addEventListener('keyup',e=>{if(e.key==='Enter'||e.key===' ')up()});b.addEventListener('blur',up)});
document.getElementById('drive-pick').addEventListener('click',pick);document.getElementById('drive-drop').addEventListener('click',deposit);document.getElementById('drive-reset').addEventListener('click',reset);
window.addEventListener('blur',clearInputs);section.addEventListener('focusout',e=>{if(!section.contains(e.relatedTarget))clearInputs()});document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInputs();if(raf)cancelAnimationFrame(raf);raf=0}else start()});
if('IntersectionObserver'in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{clearInputs();if(raf)cancelAnimationFrame(raf);raf=0}},{threshold:.05}).observe(board);else visible=true;
reset();start();
})();
