/* Trier editorial motion: official GSAP plugins, native touch and reduced-motion fallback. */
(()=>{
'use strict';
const g=window.gsap, ST=window.ScrollTrigger, SS=window.ScrollSmoother;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
const root=document.documentElement;
const nodes=[...document.querySelectorAll('#lp > section:not(.hero) .v7-reveal')];
let smoother=null,triggers=[],initialized=false,refreshFrame=0;
const revealed=new Set(), animated=new Set();
function fallback(){
 if(reduced.matches||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.remove('v7-wait');io.unobserve(e.target)}}},{rootMargin:'0px 0px 60px 0px'});
 for(const el of nodes){if(el.getBoundingClientRect().top>innerHeight+60){el.classList.add('v7-wait');io.observe(el)}}
}
function reveal(els,immediate=false){
 const pending=els.filter(el=>!revealed.has(el));
 if(!pending.length)return;
 pending.forEach(el=>{revealed.add(el);animated.add(el);});
 g.to(pending,{opacity:1,y:0,duration:immediate?0:.78,ease:'power3.out',stagger:immediate?0:.075,overwrite:true,clearProps:'opacity,transform',onComplete:()=>pending.forEach(el=>animated.delete(el))});
}
function resetReveal(els){
 for(const el of els){
  if(el.contains(document.activeElement))continue;
  revealed.delete(el);animated.delete(el);g.killTweensOf(el);
  g.set(el,{opacity:0,y:desktop.matches?22:14});
 }
}
function clearMotion(){
 triggers.forEach(t=>t.kill());triggers=[];
 for(const el of nodes){g.killTweensOf(el);g.set(el,{clearProps:'opacity,transform'});el.classList.remove('v7-wait');}
 animated.clear();revealed.clear();
 if(smoother){smoother.kill();smoother=null;}
 root.classList.remove('trier-smooth','trier-motion');
 root.style.removeProperty('scroll-behavior');document.body.style.removeProperty('scroll-behavior');
}
function build(){
 clearMotion();
 if(reduced.matches)return;
 root.classList.add('trier-motion');
 if(desktop.matches&&SS&& !document.body.classList.contains('hero-preview-only')){
  root.classList.add('trier-smooth');
  try{smoother=SS.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:.8,smoothTouch:0,effects:false,normalizeScroll:false,onUpdate:()=>window.updateSticky?.()});}
  catch(e){SS.get()?.kill();smoother=null;root.classList.remove('trier-smooth');root.style.removeProperty('scroll-behavior');document.body.style.removeProperty('scroll-behavior');}
 }
 for(const el of nodes){
  const r=el.getBoundingClientRect();
  if((r.top<innerHeight&&r.bottom>0)||el.contains(document.activeElement))revealed.add(el);
  else resetReveal([el]);
 }
 if(nodes.length)triggers=ST.batch(nodes,{start:'top bottom',end:'bottom top',interval:.045,batchMax:4,onEnter:batch=>reveal(batch),onEnterBack:batch=>reveal(batch),onLeave:batch=>resetReveal(batch),onLeaveBack:batch=>resetReveal(batch)});
 ST.refresh();
}
function queueRefresh(){cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>ST.refresh());}
function targetFor(hash){try{return hash&&hash!=='#'?document.getElementById(decodeURIComponent(hash.slice(1))):null}catch{return null}}
function init(){
 if(initialized)return;initialized=true;
 if(!g||!ST){fallback();return;}
 g.registerPlugin(ST);if(SS)g.registerPlugin(SS);
 try{build();}catch(e){clearMotion();fallback();return;}
 desktop.addEventListener('change',build);reduced.addEventListener('change',build);
 document.addEventListener('focusin',e=>{const el=e.target.closest('.v7-reveal');if(!el)return;if(!revealed.has(el))reveal([el],true);else if(animated.has(el)){g.killTweensOf(el);g.set(el,{clearProps:'opacity,transform'});animated.delete(el);}});
 document.addEventListener('click',e=>{
  if(!smoother||e.defaultPrevented||e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  const a=e.target.closest('a[href^="#"]');if(!a)return;
  const hash=a.getAttribute('href'),target=targetFor(hash);
  if(!target||!document.getElementById('smooth-content').contains(target))return;
  e.preventDefault();
  if(hash!==location.hash)history.pushState(null,'',hash);
  if(!target.matches('a,button,input,select,textarea,[tabindex]'))target.setAttribute('tabindex','-1');
  const before=smoother.scrollTop();target.focus({preventScroll:true});
  smoother.scrollTop(before);
  ST.refresh();smoother.scrollTo(target,true,'top top');
 });
 addEventListener('hashchange',()=>{const target=targetFor(location.hash);if(smoother&&target)smoother.scrollTo(target,true,'top top');});
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS')queueRefresh()},true);
 document.fonts?.ready.then(queueRefresh);
 addEventListener('load',queueRefresh,{once:true});
 if(smoother&&targetFor(location.hash))smoother.scrollTo(targetFor(location.hash),false,'top top');
}
if(document.querySelector('.tw-intro')){
 document.addEventListener('trier:intro-prepare',init,{once:true});
 document.addEventListener('trier:intro-end',init,{once:true});
 setTimeout(init,5800);
}else init();
})();
