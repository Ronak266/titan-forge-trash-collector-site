(()=>{
const host=document.querySelector('.cinematic-hero');
if(!host||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const layer=document.createElement('div');layer.className='atmosphere';layer.setAttribute('aria-hidden','true');
const canvas=document.createElement('canvas');layer.append(canvas);host.append(layer);
const ctx=canvas.getContext('2d');if(!ctx)return;
let w=0,h=0,visible=true,seed=71,last=0;
function random(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646}
const drops=Array.from({length:125},()=>({x:random(),y:random(),speed:.18+random()*.43,len:7+random()*24,alpha:.08+random()*.18}));
function resize(){const r=host.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);w=r.width;h=r.height;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
new ResizeObserver(resize).observe(host);resize();
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(host);
function frame(t){const dt=Math.min(.04,(t-last)/1000||0);last=t;if(visible){ctx.clearRect(0,0,w,h);ctx.lineWidth=1;
for(const d of drops){d.y+=dt*d.speed;d.x-=dt*d.speed*.12;if(d.y>1.03){d.y=-.04;d.x=random()}if(d.x<0)d.x=1;
let x=d.x*w,y=d.y*h;ctx.strokeStyle='rgba(255,179,145,'+d.alpha+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-3,y+d.len);ctx.stroke()}
}requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
