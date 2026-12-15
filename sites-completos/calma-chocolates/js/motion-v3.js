/* C'Alma V3: local GSAP 3.13.0, adapted from the library OUZE-2.
 * Native document scroll; no fixed scroll container or continuous parallax.
 */
(()=>{
'use strict';
const g=window.gsap,ST=window.ScrollTrigger,SP=window.ScrollToPlugin;
if(!g||!ST||!SP)return;
g.registerPlugin(ST,SP);
g.config({autoSleep:60});
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)');
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
let scrollTween=null,desiredY=scrollY,lastWheel=0,refreshFrame=0;
let motionContext=null;
const seen=new WeakSet(),accordions=all('.faq details,.kit-details'),active=new Map();
const originalNames=new Map(accordions.map(d=>[d,d.getAttribute('name')]));
function refresh(){
 if(refreshFrame)return;
 refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;ST.refresh();});
}
function cancelScroll(){
 if(scrollTween){const t=scrollTween;scrollTween=null;t.kill();}
 desiredY=scrollY;
}
function moveTo(y,duration,onDone){
 cancelScroll();
 desiredY=Math.max(0,Math.min(y,root.scrollHeight-innerHeight));
 scrollTween=g.to(window,{scrollTo:{y:desiredY,autoKill:true,onAutoKill:cancelScroll},duration,ease:'power3.out',overwrite:'auto',onComplete:()=>{scrollTween=null;desiredY=scrollY;if(onDone)onDone();}});
}
function wheel(e){
 if(reduced.matches||!desktop.matches||e.defaultPrevented||!e.cancelable||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
 const el=e.target instanceof Element?e.target:null;
 if(el?.closest('input,select,textarea,button,[contenteditable],dialog,.masthead nav')){cancelScroll();return;}
 for(let n=el;n&&n!==document.body;n=n.parentElement){
  const c=getComputedStyle(n);
  if(/auto|scroll/.test(c.overflowY)&&n.scrollHeight>n.clientHeight+2){cancelScroll();return;}
 }
 if(e.deltaMode===0&&Math.abs(e.deltaY)<45){cancelScroll();return;}
 const delta=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1);
 const now=performance.now();
 const from=scrollTween&&now-lastWheel<180&&Math.sign(desiredY-scrollY)===Math.sign(delta)?desiredY:scrollY;
 const to=Math.max(0,Math.min(root.scrollHeight-innerHeight,from+delta));
 if(Math.abs(to-scrollY)<1&&!scrollTween)return;
 lastWheel=now;e.preventDefault();moveTo(to,.55);
}
window.addEventListener('wheel',wheel,{passive:false});
['touchstart','pointerdown','keydown','popstate','hashchange'].forEach(event=>window.addEventListener(event,cancelScroll,{passive:true}));
document.addEventListener('click',e=>{
 const a=e.target instanceof Element?e.target.closest('a[href^="#"]'):null;
 if(!a||reduced.matches||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.classList.contains('skip-link'))return;
 const hash=a.getAttribute('href');if(!hash||hash==='#')return;
 let target;try{target=document.getElementById(decodeURIComponent(hash.slice(1)));}catch{return;}
 if(!target)return;
 e.preventDefault();
 if(location.hash!==hash){try{history.pushState(null,'',hash);}catch{}}
 const offset=parseFloat(getComputedStyle(root).scrollPaddingTop)||0;
 const y=target===document.body?0:target.getBoundingClientRect().top+scrollY-offset;
 moveTo(y,.72,()=>{
  if(!target.matches('a,button,input,select,textarea,[tabindex]')){
   target.setAttribute('tabindex','-1');
   target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true});
  }
  target.focus({preventScroll:true});
 });
});
/* Retain native details/summary semantics, keyboard activation and no-JS fallback.
 * With enhancement, FAQ grouping is managed here to allow animated closing.
 */
function settle(d,open){
 const prev=active.get(d);
 if(prev){active.delete(d);prev.tween?.kill();}
 d.open=open;
 d.removeAttribute('data-accordion-closing');
 d.classList.remove('is-accordion-moving');
 d.style.removeProperty('height');d.style.removeProperty('overflow');
 refresh();
}
function animateDetails(d,opening){
 const previous=active.get(d);
 const start=d.getBoundingClientRect().height;
 if(previous){active.delete(d);previous.tween?.kill();}
 if(reduced.matches){settle(d,opening);return;}
 d.toggleAttribute('data-accordion-closing',!opening);
 d.classList.add('is-accordion-moving');
 d.style.height='auto';d.style.overflow='hidden';
 d.open=opening;
 const end=d.getBoundingClientRect().height;
 d.open=true;
 d.style.height=start+'px';
 const record={open:opening,tween:null};active.set(d,record);
 record.tween=g.to(d,{height:end,duration:opening?.42:.32,ease:'power3.inOut',overwrite:'auto',onComplete:()=>{if(active.get(d)===record)settle(d,opening);}});
}
accordions.forEach(d=>{
 if(originalNames.get(d))d.removeAttribute('name');
 const summary=d.querySelector('summary');
 if(!summary)return;
 summary.addEventListener('click',e=>{
  if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const opening=!(active.has(d)?active.get(d).open:d.open);
  if(opening&&originalNames.get(d)){
   accordions.filter(other=>other!==d&&originalNames.get(other)===originalNames.get(d)&&(active.has(other)?active.get(other).open:other.open)).forEach(other=>animateDetails(other,false));
  }
  animateDetails(d,opening);
 });
});
/* On-demand entrances: animate only once and only when in view.
 * Start at visible opacity; a missed trigger never hides commercial content.
 * Do not translate sticky photo containers, nested CTA buttons or FAQ panels.
 */
function enter(el,delay=0){
 if(seen.has(el)||reduced.matches||el.closest('[hidden]'))return;
 seen.add(el);
 const distance=desktop.matches?22:12;
 g.fromTo(el,{y:distance,opacity:.78},{y:0,opacity:1,duration:.62,delay,ease:'power3.out',overwrite:'auto',clearProps:'transform,opacity'});
}
function setupMotion(){
 cancelScroll();
 if(motionContext){motionContext.revert();motionContext=null;}
 for(const [d,v] of Array.from(active.entries()))settle(d,v.open);
 root.classList.toggle('calm-motion',!reduced.matches);
 if(reduced.matches)return;
 motionContext=g.context(()=>{
  const hero=$('.hero');
  if(hero&&hero.getBoundingClientRect().bottom>0&&hero.getBoundingClientRect().top<innerHeight&&!location.hash){
   const targets=all('.hero .campaign-name,.hero h1,.hero-action p,.hero-action .button,.hero-offer');
   g.fromTo(targets,{y:14,opacity:.8},{y:0,opacity:1,duration:.72,stagger:.075,ease:'power3.out',clearProps:'transform,opacity'});
   const img=$('.hero-art img');if(img)g.fromTo(img,{scale:1.035},{scale:1,duration:1.5,ease:'power2.out',clearProps:'transform'});
  }
  const selectors=['.gift-guide h2','.guide-links li','.authority-strip .authority-count','.authority-strip .authority-text','.kit-photo img','.kit-copy .kit-name','.kit-copy h2','.kit-story','.kit-meaning','.kit-details','.value-note','.kit-copy .purchase','.customization-inner h2','.customization-inner p','.story-photos','.story-copy > *','.craft-head > *','.craft-photos','.craft-steps li','.awards-copy > *','.awards-photos figure','.press','.complementary > .eyebrow','.complementary > h2','.moment','.delivery-head > *','.delivery-steps li','.faq h2','.faq-list','.closing-copy > *'];
  all(selectors.join(',')).filter(el=>!el.closest('[hidden]')&&!el.closest('.kit-scene-stage')&&!el.matches('.moment.kit-mini-lp')).forEach(el=>{
   if(el.getBoundingClientRect().top<innerHeight*.9){seen.add(el);return;}
   ST.create({trigger:el,start:'top 94%',once:true,onEnter:()=>enter(el)});
  });
 });
 refresh();
}
setupMotion();
if(reduced.addEventListener)reduced.addEventListener('change',setupMotion);else reduced.addListener(setupMotion);
/* Press feedback for interactive elements, never delay navigation/purchase. */
const pressed=new Set();
document.addEventListener('pointerdown',e=>{
 if(reduced.matches||e.button!==0)return;
 const a=e.target instanceof Element?e.target.closest('.button,.nav-cta,.round-arrow,.menu-toggle'):null;
 if(!a)return;
 pressed.add(a);g.to(a,{scale:.975,duration:.12,ease:'power2.out',overwrite:'auto'});
},{passive:true});
function release(){
 for(const a of pressed)g.to(a,{scale:1,duration:.24,ease:'power2.out',overwrite:'auto',clearProps:'transform'});
 pressed.clear();
}
['pointerup','pointercancel','blur'].forEach(event=>window.addEventListener(event,release,{passive:true}));
window.addEventListener('load',refresh,{once:true});
if(document.fonts?.ready)document.fonts.ready.then(refresh);
})();
