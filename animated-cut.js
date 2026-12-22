(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const panels=[...document.querySelectorAll('[data-cut-scene]')].map(el=>{
 const c=document.createElement('canvas');c.className='cut-canvas';c.setAttribute('aria-hidden','true');el.prepend(c);
 return {el,c,ctx:c.getContext('2d'),visible:false,w:0,h:0,x:0,y:0};
});
let seed=92;function rand(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
const skyline=Array.from({length:46},(_,i)=>({x:i*40-120,w:22+rand()*42,h:45+rand()*180,a:rand(),n:rand()}));
const dust=Array.from({length:90},()=>({x:rand()*1600,y:rand()*800,l:rand()*85+8}));
function poly(g,pts,color){g.fillStyle=color;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill()}
function resize(p){let r=p.el.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);p.w=r.width;p.h=p.el.clientHeight;p.c.width=p.w*d;p.c.height=p.h*d;p.ctx.setTransform(d,0,0,d,0,0)}
function robot(g,x,y,s,t){
 g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*2)*.012);
 poly(g,[[-155,66],[-55,30],[157,51],[76,102]],'#120f10');
 for(const [wx,wy] of [[-115,38],[105,48],[-72,86],[148,78]]){
  g.fillStyle='#111112';g.beginPath();g.ellipse(wx,wy,27,35,-.2,0,7);g.fill();
  g.strokeStyle='#e85a3a';g.lineWidth=3;g.beginPath();g.ellipse(wx+4,wy,14,25,-.2,0,7);g.stroke();
  for(let k=0;k<8;k++){let a=k*Math.PI/4+t*4;g.fillStyle='#e85a3a';g.fillRect(wx+4+Math.cos(a)*10,wy+Math.sin(a)*19,3,3)}
 }
 poly(g,[[-130,23],[-41,-24],[135,-3],[62,44]],'#ef5b3e');
 poly(g,[[-130,23],[62,44],[62,67],[-130,43]],'#8a3027');
 poly(g,[[62,44],[135,-3],[135,19],[62,67]],'#431f1e');
 poly(g,[[-110,15],[-37,-11],[102,3],[49,30]],'#25191a');
 poly(g,[[-38,-17],[-12,-31],[34,-25],[10,-10]],'#f9b57d');
 poly(g,[[-38,-17],[10,-10],[10,5],[-38,-3]],'#b84230');
 g.strokeStyle='#f6a36e';g.lineWidth=7;g.beginPath();g.moveTo(-72,21);g.lineTo(-133,-12);g.lineTo(-171,15);g.stroke();
 g.strokeStyle='#ff7652';g.lineWidth=5;g.beginPath();g.moveTo(-171,15);g.lineTo(-189,34);g.lineTo(-177,48);g.moveTo(-154,25);g.lineTo(-160,47);g.lineTo(-149,52);g.stroke();g.restore();
}
function draw(p,now){
 if(!p.w||!p.h)return;const g=p.ctx,w=p.w,h=p.h,beat=reduced.matches?0:(Number(getComputedStyle(document.documentElement).getPropertyValue('--beat'))||0);
 const r=p.el.getBoundingClientRect(),prog=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)));
 const t=reduced.matches?0:now/1000,film=document.getElementById('film-video'),direct=p.el.id==='field-test'&&film&&!film.paused?film.currentTime/Math.max(1,film.duration):prog,phase=p.el.id==='field-test'?Math.min(2.999,direct*3):(t/5)%3,variant=Math.floor(phase);
 g.clearRect(0,0,w,h);g.save();g.scale(w/1400,h/760);
 g.fillStyle=['#a22d25','#171516','#842920'][variant];g.fillRect(0,0,1400,760);
 let sun=970+Math.sin(t*.5)*30-prog*110;
 g.fillStyle=variant===1?'#ea5035':'#f06340';g.beginPath();g.arc(sun,300,195+beat*8,0,Math.PI*2);g.fill();
 g.save();g.clip();g.fillStyle=variant===1?'#171516':'#a22d25';for(let y=330;y<520;y+=12)g.fillRect(sun-210,y,420,3);g.restore();
 for(let l=0;l<3;l++){
  g.fillStyle=['#66241f','#38201e','#171516'][l];
  for(let b of skyline){let x=b.x-(prog*180+t*7+p.x*18)*(l+1)*.25;while(x< -65)x+=1840;
   let base=480+l*82,height=b.h*(.65+l*.23);g.fillRect(x,base-height,b.w,height);
   if(b.a>.6)g.fillRect(x+b.w*.5,base-height-22,2,23);
   if(l<2&&b.n>.4){g.fillStyle=l?'#9c3928':'#b7472d';for(let yy=base-height+11;yy<base-9;yy+=16)for(let xx=x+6;xx<x+b.w-4;xx+=12)g.fillRect(xx,yy,3,6);g.fillStyle=['#66241f','#38201e','#171516'][l]}
  }
 }
 poly(g,[[0,650],[1400,592],[1400,760],[0,760]],'#171516');
 g.strokeStyle='rgba(235,82,48,.48)';g.lineWidth=2;
 for(let i=-5;i<15;i++){g.beginPath();g.moveTo(790+i*16,610);g.lineTo(i*150,760);g.stroke()}
 if(p.el.dataset.cutScene==='robot')robot(g,1010+Math.sin(t*.8)*16,505,1.25+beat*.025,t);
 else robot(g,1090-direct*180,555,.72+direct*.22,t);
 g.strokeStyle='rgba(255,113,70,'+(.23+beat*.18)+')';g.lineWidth=1.4;
 for(const d of dust){let x=((d.x-t*90-prog*350)%1600+1600)%1600-100;g.beginPath();g.moveTo(x,d.y);g.lineTo(x+d.l*(1+beat),d.y-3);g.stroke()}
 g.fillStyle='rgba(12,10,10,.12)';for(let y=0;y<760;y+=5)g.fillRect(0,y,1400,1);
 g.restore();
 p.el.dataset.variant=String(variant);
}
new ResizeObserver(()=>panels.forEach(resize)).observe(document.body);
const io=new IntersectionObserver(entries=>entries.forEach(e=>{let p=panels.find(p=>p.el===e.target);if(p){p.visible=e.isIntersecting;if(p.visible)resize(p)}}));
panels.forEach(p=>{io.observe(p.el);p.el.addEventListener('pointermove',e=>{p.x=e.clientX/innerWidth-.5;p.y=e.clientY/innerHeight-.5},{passive:true});p.el.addEventListener('pointerleave',()=>p.x=p.y=0)});
function loop(t){panels.forEach(p=>{if(p.visible)draw(p,t)});requestAnimationFrame(loop)}requestAnimationFrame(loop);
})();
