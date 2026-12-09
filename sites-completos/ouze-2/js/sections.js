/* V5 — local section controls. Hero code is untouched. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rail=$('#portfolio-rail'),prev=$('#rail-prev'),next=$('#rail-next'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function updateRail(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;}
function move(dir){const card=rail.querySelector('.portfolio-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+14),behavior:motion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail,{passive:true});updateRail();
})();

/* V12 — exact shared frame, sequential SVG stroke drawing and photo reveal driven by scroll. */
(()=>{'use strict';
const track=document.querySelector('#facade-track');if(!track)return;
const sticky=track.querySelector('.facade-sticky'),photo=track.querySelector('.facade-photo'),paths=[...track.querySelectorAll('.facade-line')],step=track.querySelector('#facade-step'),label=track.querySelector('#facade-label'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x);let raf=0,geometry=null,active=false,decoded=false,lastP=-1,lastPhase='',total=0;
const weights=paths.map(el=>{let length=1;try{length=el.getTotalLength()}catch{}const w=Math.max(10,Math.min(550,length));const start=total;total+=w;return {el,w,start,last:null}});
function visual(p){p=clamp(p);if(p===lastP)return;lastP=p;const progress=clamp(p/.72)*total,reveal=ease(clamp((p-.84)/.16));for(const item of weights){const f=p>=.72?1:clamp((progress-item.start)/item.w);const v=(1-f).toFixed(5),key=f<=0?'hidden':f>=1?'complete':v;if(key!==item.last){item.last=key;item.el.style.visibility=f<=0?'hidden':'visible';item.el.style.strokeDasharray=f>=1?'none':'1 1';item.el.style.strokeDashoffset=f>=1?'0':v}}track.style.setProperty('--trace-reveal',reveal.toFixed(4));track.style.setProperty('--trace-progress',p.toFixed(4));const phase=p<.72?'draw':p<.84?'complete':p<1?'reveal':'final';if(phase!==lastPhase){lastPhase=phase;step.textContent=phase==='draw'||phase==='complete'?'01 / 03':phase==='reveal'?'02 / 03':'03 / 03';label.textContent=phase==='draw'?'Role para desenhar a fachada':phase==='complete'?'Traçado concluído':phase==='reveal'?'Revelando a fachada':'Fachada revelada';}}
function measure(){const y=scrollY,r=track.getBoundingClientRect(),top=parseFloat(getComputedStyle(sticky).top)||0;const start=r.top+y-top;geometry={start,end:Math.max(start+1,r.bottom+y-sticky.offsetHeight-top),top:r.top+y,bottom:r.bottom+y};}
function paint(){raf=0;if(!active||document.hidden)return;if(!geometry)measure();const y=scrollY;const p=clamp((y-geometry.start)/(geometry.end-geometry.start));visual(p);}
function queue(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(paint)}
function invalidate(){geometry=null;queue()}
function configure(){active=decoded&&!reduce.matches;track.classList.toggle('is-enhanced',active);geometry=null;lastP=-1;lastPhase='';if(!active){if(raf)cancelAnimationFrame(raf);raf=0;visual(1);return}measure();paint()}
async function ready(){if(!photo.naturalWidth)return;try{await photo.decode()}catch{}decoded=photo.naturalWidth>0;configure()}
if(photo.complete)ready();else photo.addEventListener('load',ready,{once:true});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',invalidate,{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else invalidate()});reduce.addEventListener('change',configure);if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(track);
})();