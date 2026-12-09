/* V5 — local section controls. Hero code is untouched. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rail=$('#portfolio-rail'),prev=$('#rail-prev'),next=$('#rail-next'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function updateRail(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;}
function move(dir){const card=rail.querySelector('.portfolio-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+14),behavior:motion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail,{passive:true});updateRail();
})();

/* V16 — scroll-to-draw, time-based brand finale (no scroll locking). */
(()=>{'use strict';
const track=document.querySelector('#facade-track');if(!track)return;
const sticky=track.querySelector('.facade-sticky'),photo=track.querySelector('.facade-photo'),paths=[...track.querySelectorAll('.facade-line')],brand=track.querySelector('#facade-brand-motion'),typeMask=track.querySelector('#facade-type-mask'),step=track.querySelector('#facade-step'),label=track.querySelector('#facade-label'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),TRIGGER=.74,REARM=.54,DURATION=1950;
let raf=0,geometry=null,active=false,decoded=false,lastDraw=-1,lastPhase='',state='draw',started=0,archTotal=0,brandTotal=0;
const weights=paths.map(el=>{let length=1;try{length=el.getTotalLength()}catch{}const w=Math.max(10,Math.min(550,length)),isBrand=!!el.closest('[data-part="marca"]'),start=isBrand?brandTotal:archTotal;if(isBrand)brandTotal+=w;else archTotal+=w;return {el,w,start,isBrand,last:null}});
function phase(name){if(name===lastPhase)return;lastPhase=name;step.textContent=name==='draw'?'01 / 03':name==='final'?'03 / 03':'02 / 03';label.textContent=({draw:'Role para desenhar a fachada',fill:'Aplicando a identidade visual',glow:'Iluminando a marca',zoom:'Identidade em destaque',reveal:'Revelando a fachada',final:'Fachada revelada'})[name];}
function draw(p){p=clamp(p);if(p===lastDraw)return;lastDraw=p;
 const arch=p>=.71?1:clamp(p/.71),type=p>=.81?1:clamp((p-.71)/.10),logo=p>=1?1:clamp((p-.81)/.19);
 for(const item of weights){const q=item.isBrand?logo:arch,progress=q*(item.isBrand?brandTotal:archTotal),f=q>=1?1:clamp((progress-item.start)/item.w),z=(1-f).toFixed(5),key=f<=0?'hidden':f>=1?'complete':z;if(key!==item.last){item.last=key;item.el.style.visibility=f<=0?'hidden':'visible';item.el.style.strokeDasharray=f>=1?'none':'1 1';item.el.style.strokeDashoffset=f>=1?'0':z}}
 typeMask.setAttribute('width',(141*type).toFixed(3));
}
function brandVisual(fill,glow,scale,reveal,progress){
 track.style.setProperty('--brand-fill',fill.toFixed(4));track.style.setProperty('--brand-glow',(glow*.88).toFixed(4));track.style.setProperty('--brand-halo',(glow*.68).toFixed(4));track.style.setProperty('--brand-glow-radius',(glow*8).toFixed(2)+'px');brand.classList.toggle('brand-lit',glow>.001);track.style.setProperty('--brand-scale',scale.toFixed(4));track.style.setProperty('--trace-reveal',reveal.toFixed(4));track.style.setProperty('--trace-progress',progress.toFixed(4));
}
function finale(ms){
 ms=Math.max(0,Math.min(DURATION,ms));
 const fill=ms>=240?1:ease(clamp(ms/240));
 const rise=ease(clamp((ms-240)/530)),fall=ease(clamp((ms-770)/530));
 const pulse=ms<240||ms>=1300?0:ms<=770?rise:1-fall;
 const scale=1+.24*pulse,glow=pulse,reveal=ms>=1300?ease(clamp((ms-1300)/650)):0;
 brandVisual(fill,glow,scale,reveal,.74+.26*(ms/DURATION));
 phase(ms<240?'fill':ms<770?'glow':ms<1300?'zoom':ms<DURATION?'reveal':'final');
}
function measure(){const y=scrollY,r=track.getBoundingClientRect(),top=parseFloat(getComputedStyle(sticky).top)||0;const start=r.top+y-top;geometry={start,end:Math.max(start+1,r.bottom+y-sticky.offsetHeight-top)};}
function paint(now){raf=0;if(!active||document.hidden)return;if(!geometry)measure();const p=clamp((scrollY-geometry.start)/(geometry.end-geometry.start));
 if(state==='playing'){const elapsed=Math.max(0,now-started);finale(elapsed);if(elapsed>=DURATION){state='done';}else{queue();return;}}
 if(state==='done'){if(p>REARM)return;state='draw';lastDraw=-1;}
 if(p>=TRIGGER){draw(1);state='playing';started=now;finale(0);queue();return;}
 draw(p/TRIGGER);brandVisual(0,0,1,0,p);phase('draw');
}
function queue(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(paint);}
function invalidate(){geometry=null;queue();}
function configure(){if(raf)cancelAnimationFrame(raf);raf=0;active=decoded&&!reduce.matches;track.classList.toggle('is-enhanced',active);geometry=null;lastDraw=-1;lastPhase='';state='draw';if(!active){draw(1);brandVisual(1,0,1,1,1);phase('final');return;}measure();paint(performance.now());}
async function ready(){if(!photo.naturalWidth)return;try{await photo.decode()}catch{}decoded=photo.naturalWidth>0;configure();}
if(photo.complete)ready();else photo.addEventListener('load',ready,{once:true});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',invalidate,{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else invalidate();});reduce.addEventListener('change',configure);if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(track);
})();