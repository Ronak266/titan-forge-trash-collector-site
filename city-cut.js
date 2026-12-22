(()=>{
'use strict';
const section=document.getElementById('city-sequence'),canvas=document.getElementById('city-canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),audio=document.getElementById('score');
const clamp=x=>Math.min(1,Math.max(0,x));
let seed=713;function rand(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
const layers=Array.from({length:4},(_,l)=>Array.from({length:32},(_,i)=>({x:i*65-100,w:24+rand()*51,h:48+rand()*(90+l*46),antenna:rand()>.68,windows:rand()})));
const streaks=Array.from({length:55},()=>({x:rand()*1500,y:rand()*700,l:10+rand()*95}));
let w=0,h=0,visible=false,raf=0,px=0,py=0;
function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.6);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw(0)}
function draw(t){if(!w||!h)return;const rect=section.getBoundingClientRect(),p=clamp(-rect.top/Math.max(1,section.offsetHeight-innerHeight)),motion=reduced.matches?0:p;
const pulse=reduced.matches?0:Number(getComputedStyle(document.documentElement).getPropertyValue('--beat'))||0;
ctx.clearRect(0,0,w,h);ctx.fillStyle='#a92d25';ctx.fillRect(0,0,w,h);
ctx.save();ctx.translate(w*.5,h*.5);ctx.scale(w/1400,h/760);ctx.translate(-700,-380);
const sx=960-motion*300+px*15,sy=295+py*10;
ctx.fillStyle='#f04c35';ctx.beginPath();ctx.arc(sx,sy,185+12*pulse,0,Math.PI*2);ctx.fill();
ctx.save();ctx.beginPath();ctx.arc(sx,sy,185+12*pulse,0,Math.PI*2);ctx.clip();ctx.strokeStyle='#aa3027';ctx.lineWidth=2;
for(let y=sy+40;y<sy+195;y+=9){ctx.beginPath();ctx.moveTo(sx-210,y);ctx.lineTo(sx+210,y);ctx.stroke()}ctx.restore();
layers.forEach((layer,l)=>{const base=490+l*62,shift=motion*(l+1)*55+px*(l+1)*8;ctx.fillStyle=['#823026','#57241e','#281a18','#141413'][l];
layer.forEach(b=>{let x=b.x-shift;while(x<-110)x+=2080;const y=base-b.h;ctx.fillRect(x,y,b.w,b.h);if(b.antenna)ctx.fillRect(x+b.w*.5,y-21,2,22);
if(l<3&&b.windows>.42){ctx.fillStyle=['#a53c2c','#813025','#5d2820'][l];for(let yy=y+12;yy<base-8;yy+=15)for(let xx=x+7;xx<x+b.w-5;xx+=12)ctx.fillRect(xx,yy,3,6);ctx.fillStyle=['#823026','#57241e','#281a18'][l]}})});
ctx.fillStyle='#141413';ctx.fillRect(0,665,1400,130);
ctx.strokeStyle='rgba(244,90,56,'+(.18+pulse*.22)+')';ctx.lineWidth=1.4;streaks.forEach(s=>{let x=((s.x-motion*850)%1500+1500)%1500-50;ctx.beginPath();ctx.moveTo(x,s.y);ctx.lineTo(x+s.l,s.y-4);ctx.stroke()});ctx.restore();
section.style.setProperty('--cut-progress',p);section.dataset.chapter=String(Math.min(2,Math.floor(p*3)));
}
function tick(t){raf=0;if(!visible)return;draw(t);if(!reduced.matches)raf=requestAnimationFrame(tick)}
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!raf)raf=requestAnimationFrame(tick)}).observe(section);
new ResizeObserver(resize).observe(canvas);
section.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=section.getBoundingClientRect();px=(e.clientX-r.left)/r.width-.5;py=(e.clientY%Math.max(1,innerHeight))/innerHeight-.5},{passive:true});
section.addEventListener('pointerleave',()=>{px=py=0});
})();
