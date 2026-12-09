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
const sticky=track.querySelector('.facade-sticky'),photo=track.querySelector('.facade-photo'),paths=[...track.querySelectorAll('.facade-line')],brand=track.querySelector('#facade-brand-motion'),typeMask=track.querySelector('#facade-type-mask'),step=track.querySelector('#facade-step'),label=track.querySelector('#facade-label'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x);let raf=0,geometry=null,active=false,decoded=false,lastP=-1,lastPhase='';let archTotal=0,brandTotal=0;
const weights=paths.map(el=>{let length=1;try{length=el.getTotalLength()}catch{}const w=Math.max(10,Math.min(550,length));const isBrand=!!el.closest('[data-part="marca"]');const start=isBrand?brandTotal:archTotal;if(isBrand)brandTotal+=w;else archTotal+=w;return {el,w,start,isBrand,last:null}});
function visual(p){
 p=clamp(p);if(p===lastP)return;lastP=p;
 const arch=p>=.49?1:clamp(p/.49),type=p>=.56?1:clamp((p-.49)/.07),logo=p>=.69?1:clamp((p-.56)/.13),fill=p>=.74?1:ease(clamp((p-.69)/.05)),glow=p<.74||p>.82?0:Math.sin(Math.PI*clamp((p-.74)/.08)),scale=1+.24*(p<.82||p>.91?0:Math.sin(Math.PI*clamp((p-.82)/.09))),reveal=ease(clamp((p-.91)/.09));
 for(const item of weights){const q=item.isBrand?logo:arch,progress=q*(item.isBrand?brandTotal:archTotal);const f=q>=1?1:clamp((progress-item.start)/item.w);const z=(1-f).toFixed(5),key=f<=0?'hidden':f>=1?'complete':z;if(key!==item.last){item.last=key;item.el.style.visibility=f<=0?'hidden':'visible';item.el.style.strokeDasharray=f>=1?'none':'1 1';item.el.style.strokeDashoffset=f>=1?'0':z}}
 typeMask.setAttribute('width',(141*type).toFixed(3));
 track.style.setProperty('--brand-fill',fill.toFixed(4));track.style.setProperty('--brand-glow',(glow*.65).toFixed(4));track.style.setProperty('--brand-glow-radius',(glow*5).toFixed(2)+'px');brand.classList.toggle('brand-lit',glow>0.001);
 track.style.setProperty('--brand-scale',scale.toFixed(4));track.style.setProperty('--trace-reveal',reveal.toFixed(4));track.style.setProperty('--trace-progress',p.toFixed(4));
 const phase=p<.69?'draw':p<.74?'fill':p<.82?'glow':p<.91?'zoom':p<1?'reveal':'final';
 if(phase!==lastPhase){lastPhase=phase;step.textContent=phase==='draw'?'01 / 03':phase==='final'?'03 / 03':'02 / 03';label.textContent=({draw:'Role para desenhar a fachada',fill:'Aplicando a identidade visual',glow:'Iluminando a marca',zoom:'Identidade em destaque',reveal:'Revelando a fachada',final:'Fachada revelada'})[phase];}
}
function measure(){const y=scrollY,r=track.getBoundingClientRect(),top=parseFloat(getComputedStyle(sticky).top)||0;const start=r.top+y-top;geometry={start,end:Math.max(start+1,r.bottom+y-sticky.offsetHeight-top),top:r.top+y,bottom:r.bottom+y};}
function paint(){raf=0;if(!active||document.hidden)return;if(!geometry)measure();const y=scrollY;const p=clamp((y-geometry.start)/(geometry.end-geometry.start));visual(p);}
function queue(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(paint)}
function invalidate(){geometry=null;queue()}
function configure(){active=decoded&&!reduce.matches;track.classList.toggle('is-enhanced',active);geometry=null;lastP=-1;lastPhase='';if(!active){if(raf)cancelAnimationFrame(raf);raf=0;visual(1);return}measure();paint()}
async function ready(){if(!photo.naturalWidth)return;try{await photo.decode()}catch{}decoded=photo.naturalWidth>0;configure()}
if(photo.complete)ready();else photo.addEventListener('load',ready,{once:true});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',invalidate,{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else invalidate()});reduce.addEventListener('change',configure);if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(track);
})();