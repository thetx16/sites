/* Trier editorial motion: official GSAP plugins, native touch and reduced-motion fallback. */
(()=>{
'use strict';
const g=window.gsap, ST=window.ScrollTrigger, SS=window.ScrollSmoother;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
const root=document.documentElement;
let smoother=null,initialized=false,refreshFrame=0;
function build(){
 if(smoother){smoother.kill();smoother=null;}
 root.classList.remove('trier-smooth','trier-motion');
 root.style.removeProperty('scroll-behavior');document.body.style.removeProperty('scroll-behavior');
 if(!reduced.matches&&desktop.matches&&SS&&!document.body.classList.contains('hero-preview-only')){
  root.classList.add('trier-smooth');
  try{smoother=SS.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:.8,smoothTouch:0,effects:false,normalizeScroll:false,onUpdate:()=>window.updateSticky?.()});}
  catch(e){SS.get()?.kill();smoother=null;root.classList.remove('trier-smooth');root.style.removeProperty('scroll-behavior');document.body.style.removeProperty('scroll-behavior');}
 }
 ST.refresh();window.trierMotion?.schedule();
}
function queueRefresh(){cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>{ST.refresh();window.trierMotion?.schedule();});}
function targetFor(hash){try{return hash&&hash!=='#'?document.getElementById(decodeURIComponent(hash.slice(1))):null}catch{return null}}
function init(){
 if(initialized)return;initialized=true;
 if(!g||!ST)return;
 g.registerPlugin(ST);if(SS)g.registerPlugin(SS);
 try{build();}catch(e){console.warn('Trier smooth fallback',e);root.classList.remove('trier-smooth');}
 desktop.addEventListener('change',build);reduced.addEventListener('change',build);
 // Animate text or independent cards, never a whole interactive container or a parent of split text.
 for(const el of document.querySelectorAll('#lp .v7-reveal')){
  if(el.matches('form,.gal,.v7-faq-list')||el.querySelector('form'))continue;
  if(el.querySelector('h2')){
   for(const t of el.querySelectorAll('.eyebrow,p.lead,p.sub'))window.trierMotion?.add(t,[t]);
  }else if(!el.closest('.gal'))window.trierMotion?.add(el,[el]);
 }
 for(const t of document.querySelectorAll('#experiencia .tw-step h3,#experiencia .tw-step p,#tranquilidade .v7-trust-copy .lead'))window.trierMotion?.add(t,[t]);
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
