(()=>{
const film=document.getElementById('opening-film'),hero=document.getElementById('home'),toggle=document.getElementById('opening-toggle'),bar=document.getElementById('opening-progress'),clock=document.getElementById('opening-time'),score=document.getElementById('score');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let inView=true,userPaused=false;
function update(){
 const t=film.currentTime||0,d=film.duration||24;
 bar.style.width=(100*t/d)+'%';clock.textContent='00:'+String(Math.floor(t)).padStart(2,'0');
 hero.dataset.title=(t<5||t>d-2||reduced.matches)?'on':'off';
}
function play(){if(!userPaused&&!reduced.matches)film.play().catch(()=>{})}
function controls(){toggle.textContent=film.paused?'▶':'Ⅱ';toggle.setAttribute('aria-label',film.paused?'Play cinematic sequence':'Pause cinematic sequence')}
film.addEventListener('timeupdate',update);film.addEventListener('play',controls);film.addEventListener('pause',controls);
toggle.onclick=()=>{userPaused=!film.paused;if(userPaused)film.pause();else play()};
new IntersectionObserver(([e])=>{inView=e.isIntersecting;if(inView)play();else film.pause()}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden)film.pause();else if(inView)play()});
reduced.addEventListener?.('change',()=>{if(reduced.matches)film.pause();else play();update()});
if(reduced.matches)film.pause();else play();update();
})();
