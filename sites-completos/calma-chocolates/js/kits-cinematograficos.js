/* C'Alma — cinematic kits + lightweight touch scroll; shared by A/B. */
(()=>{'use strict';
const g=window.gsap,ST=window.ScrollTrigger;if(!g||!ST)return;
g.registerPlugin(ST);ST.config({ignoreMobileResize:true});
const mm=g.matchMedia(),clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)},lerp=(a,b,p)=>a+(b-a)*p;
const stageList=Array.from(document.querySelectorAll('.kit-scene-stage'));
const mobileCSS=document.createElement('style');mobileCSS.id='calma-mobile-performance';mobileCSS.textContent=`
@media(max-width:900px),(pointer:coarse){
 .masthead .masthead-inner,.masthead.is-scrolled .masthead-inner{background:linear-gradient(110deg,#30241bea,#181410f2)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
 .masthead.js-ready nav,.hero-offer,.mobile-action{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
 .hero.hero-cinematic .hero-art picture{animation:calma-touch-entry .95s ease-out both!important;filter:none!important}
 .hero.hero-cinematic.calma-hero-active{will-change:transform}
 .kit-mini-lp.is-kit-composing>.kit-scene-envelope{box-shadow:0 10px 28px #0004,inset 0 1px #ffffff12}
 .kit-mini-lp.is-kit-composing.tf-spot::before,.kit-mini-lp.is-kit-composing.tf-spot::after{display:none!important}
 .kit-mini-lp .kit-contents>.kit-item::after{display:none!important}
 .kit-mini-lp.is-kit-composing:focus-within>.kit-scene-envelope,.kit-mini-lp.is-kit-composing:focus-within>.kit-box-contents,.kit-mini-lp.is-kit-composing:focus-within>.purchase,.kit-mini-lp.is-kit-composing:focus-within .kit-scene-stage>.kit-copy,.kit-mini-lp.is-kit-composing:focus-within .kit-scene-stage>.moment-copy{opacity:1!important;transform:none!important}
 .kit-mini-lp.is-kit-composing:focus-within calma-letter{visibility:visible!important}
 .kit-mini-lp .kit-item,.kit-item-icon svg{transition:none!important}
}
@keyframes calma-touch-entry{from{opacity:.4;transform:scale(1.04)}to{opacity:1;transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.hero.hero-cinematic .hero-art picture{animation:none!important}}
`;document.head.append(mobileCSS);
mm.add({all:'(min-width:0px)',wide:'(min-width:901px)',mobile:'(max-width:900px), (pointer:coarse)',reduce:'(prefers-reduced-motion:reduce)'},ctx=>{
 const {wide,mobile,reduce}=ctx.conditions;const tracks=[];
 for(const stage of stageList){
  const shell=stage.parentElement,kit=shell.parentElement,photo=stage.querySelector('.photo-frame'),copy=stage.querySelector('.kit-copy,.moment-copy');if(!photo||!copy)continue;
  const caption=stage.querySelector('figcaption'),lowerItems=Array.from(kit.querySelectorAll(':scope > .kit-box-contents,:scope > .purchase'));
  function emit(p){p=mobile?Math.round(p*40)/40:p;const value=p.toFixed(3);if(stage.dataset.sceneProgress===value)return;stage.dataset.sceneProgress=value;stage.dispatchEvent(new CustomEvent('calma:kit-progress',{detail:p}))}
  if(reduce){emit(1);continue}
  let center=0,peak=1.2,copySide=1;
  function offset(el){let x=0;for(let n=el;n&&n!==stage;n=n.offsetParent)x+=n.offsetLeft;return x}
  function measure(){if(mobile)return;const w=photo.offsetWidth,sh=stage.clientWidth;if(!w||!sh)return;
   const photoCenter=offset(photo)+w/2;center=wide?sh/2-photoCenter:0;
   peak=wide?Math.min(1.24,sh*.92/w,Math.max(1.02,(innerHeight*.76)/Math.max(1,photo.offsetHeight))):1.02;
   copySide=offset(copy)+copy.offsetWidth/2>photoCenter?1:-1;
  }
  const envelope=document.createElement('div');envelope.className='kit-scene-envelope';envelope.setAttribute('aria-hidden','true');kit.prepend(envelope);
  const write=(el,prop,value)=>{if(el&&el.style[prop]!==value)el.style[prop]=value};
  let last=-1;
  function render(p){
   p=clamp(p);if(mobile&&Math.abs(p-last)<.0015&&p!==0&&p!==1)return;last=p;
   if(mobile){
    const grow=ease(p/.32),dock=ease((p-.32)/.35),box=ease((p-.55)/.28),show=ease((p-.58)/.32),lower=ease((p-.70)/.30);
    const scale=p<=.32?lerp(.95,1.025,grow):lerp(1.025,1,dock);
    write(photo,'transform',p===1?'none':'translate3d(0px, 0px, 0px) scale('+scale.toFixed(4)+')');
    write(photo,'opacity','1');write(copy,'opacity',show.toFixed(3));write(copy,'transform',p===1?'none':'translate3d(0px, '+(6*(1-show)).toFixed(2)+'px, 0px)');
    write(caption,'opacity',show.toFixed(3));write(envelope,'opacity',box.toFixed(3));
    for(const el of lowerItems){write(el,'opacity',lower.toFixed(3));write(el,'transform',p===1?'none':'translate3d(0px, '+(5*(1-lower)).toFixed(2)+'px, 0px)')}
    kit.classList.toggle('is-kit-ready',p>=.98);emit(ease((p-.58)/.36));return;
   }
   const grow=ease(p/.33),dock=ease((p-.33)/.37),box=ease((p-.70)/.20),show=ease((p-.72)/.28),lower=ease((p-.84)/.16);
   const scale=p<=.33?lerp(wide?.87:.92,peak,grow):lerp(peak,1,dock);
   stage.style.setProperty('--kit-x',(center*(1-dock)).toFixed(2)+'px');
   stage.style.setProperty('--kit-scale',scale.toFixed(4));
   stage.style.setProperty('--kit-photo-alpha',String(.92+.08*grow));
   stage.style.setProperty('--kit-copy-alpha',String(show));
   stage.style.setProperty('--kit-copy-x',(wide?copySide*16*(1-show):0).toFixed(2)+'px');
   stage.style.setProperty('--kit-copy-y',(wide?0:10*(1-show)).toFixed(2)+'px');
   kit.style.setProperty('--kit-envelope',String(box));
   kit.style.setProperty('--kit-lower',String(lower));
   kit.style.setProperty('--kit-lower-y',(10*(1-lower)).toFixed(2)+'px');
   kit.classList.toggle('is-kit-ready',p>=.98);
   emit(ease((p-.74)/.26));
  }
  function clean(){stage.classList.remove('is-scene-managed');kit.classList.remove('is-kit-composing','is-kit-ready');envelope.remove();for(const k of ['x','scale','photo-alpha','copy-alpha','copy-x','copy-y'])stage.style.removeProperty('--kit-'+k);for(const k of ['envelope','lower','lower-y'])kit.style.removeProperty('--kit-'+k);if(mobile){for(const el of [photo,copy,caption,...lowerItems])if(el){el.style.removeProperty('transform');el.style.removeProperty('opacity')}}emit(1)}
  measure();stage.classList.add('is-scene-managed');kit.classList.add('is-kit-composing');
  let trigger,tween;try{
   if(mobile){const state={p:0};tween=g.fromTo(state,{p:0},{p:1,duration:1,ease:'none',onUpdate:()=>render(state.p),scrollTrigger:{trigger:shell,start:'top 100%',end:'top 48%',scrub:.16,refreshPriority:2}});trigger=tween.scrollTrigger;render(trigger.progress)}
   else{trigger=ST.create({trigger:shell,start:'top 93%',end:wide?'top 25%':'top 36%',invalidateOnRefresh:true,refreshPriority:2,onRefreshInit:measure,onRefresh:s=>render(s.progress),onUpdate:s=>render(s.progress)});render(trigger.progress)}
  }catch(e){trigger?.kill();tween?.kill();clean();continue}
  tracks.push({trigger,tween,clean});
 }
 return()=>{for(const {trigger,tween,clean} of tracks){trigger.kill(true);tween?.kill();clean()}};
});
/* The original inline hero owns the desktop pin. Replace only the touch rail. */
document.addEventListener('DOMContentLoaded',()=>{
 const hero=document.querySelector('.hero-cinematic'),shell=hero?.closest('.hero-scale-shell');if(!hero||!shell)return;
 const compact=matchMedia('(max-width:819px)'),coarse=matchMedia('(pointer:coarse)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let tween=null,frame=0;
 function rebuild(){
  cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   if(tween){tween.scrollTrigger?.kill();tween.kill();tween=null}
   hero.classList.remove('calma-hero-active');hero.style.removeProperty('transform');hero.style.removeProperty('border-radius');
   if(reduced.matches||(!compact.matches&&!coarse.matches))return;
   const old=ST.getById('calma-hero-scale');old?.kill(true);
   const state={p:0};let lastRadius=-1,lastScale='';const target=compact.matches?.922:.842,radius=compact.matches?18:28;
   function render(p){const k=ease(p),scale=1-(1-target)*k,s=scale.toFixed(5),r=Math.round(radius*k/scale);
    if(s!==lastScale){hero.style.transform='translate3d(0,0,0) scale('+s+')';lastScale=s}
    if(r!==lastRadius){hero.style.setProperty('border-radius',r+'px','important');lastRadius=r}
   }
   tween=g.fromTo(state,{p:0},{p:1,duration:1,ease:'none',onUpdate:()=>render(state.p),scrollTrigger:{id:'calma-hero-touch',trigger:shell,start:'top top',end:()=>'+='+Math.round(document.documentElement.clientHeight*(compact.matches?.43:.72)),scrub:.13,refreshPriority:10,onToggle:s=>hero.classList.toggle('calma-hero-active',s.isActive)}});
   render(tween.scrollTrigger.progress);ST.sort();ST.refresh();
  });
 }
 for(const query of [compact,coarse,reduced])query.addEventListener('change',rebuild);
 rebuild();
});
})();
