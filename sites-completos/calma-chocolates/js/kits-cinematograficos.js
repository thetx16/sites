(()=>{'use strict';
const g=window.gsap,ST=window.ScrollTrigger;if(!g||!ST)return;
g.registerPlugin(ST);
const mm=g.matchMedia(),clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)},lerp=(a,b,p)=>a+(b-a)*p;
const stageList=Array.from(document.querySelectorAll('.kit-scene-stage'));
mm.add({all:'(min-width:0px)',wide:'(min-width:901px)',reduce:'(prefers-reduced-motion:reduce)'},ctx=>{
 const {wide,reduce}=ctx.conditions;const tracks=[];
 for(const stage of stageList){
  const shell=stage.parentElement,kit=shell.parentElement,photo=stage.querySelector('.photo-frame'),copy=stage.querySelector('.kit-copy,.moment-copy');if(!photo||!copy)continue;
  function emit(p){const value=String(p.toFixed(3));if(stage.dataset.sceneProgress===value)return;stage.dataset.sceneProgress=value;stage.dispatchEvent(new CustomEvent('calma:kit-progress',{detail:p}))}
  if(reduce){emit(1);continue}
  let center=0,peak=1.2,copySide=1;
  function offset(el){let x=0;for(let n=el;n&&n!==stage;n=n.offsetParent)x+=n.offsetLeft;return x}
  function measure(){const w=photo.offsetWidth,sh=stage.clientWidth;if(!w||!sh)return;
   const photoCenter=offset(photo)+w/2;center=wide?sh/2-photoCenter:0;
   peak=wide?Math.min(1.24,sh*.92/w,Math.max(1.02,(innerHeight*.76)/Math.max(1,photo.offsetHeight))):1.02;
   copySide=offset(copy)+copy.offsetWidth/2>photoCenter?1:-1;
  }
  const envelope=document.createElement('div');envelope.className='kit-scene-envelope';envelope.setAttribute('aria-hidden','true');kit.prepend(envelope);
  function render(p){
   p=clamp(p);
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
  function clean(){stage.classList.remove('is-scene-managed');kit.classList.remove('is-kit-composing','is-kit-ready');envelope.remove();for(const k of ['x','scale','photo-alpha','copy-alpha','copy-x','copy-y'])stage.style.removeProperty('--kit-'+k);for(const k of ['envelope','lower','lower-y'])kit.style.removeProperty('--kit-'+k);emit(1)}
  measure();stage.classList.add('is-scene-managed');kit.classList.add('is-kit-composing');
  let trigger;try{trigger=ST.create({trigger:shell,start:'top 93%',end:wide?'top 25%':'top 36%',invalidateOnRefresh:true,refreshPriority:2,onRefreshInit:measure,onRefresh:s=>render(s.progress),onUpdate:s=>render(s.progress)});render(trigger.progress)}catch(e){clean();continue}
  tracks.push({trigger,clean});
 }
 return()=>{for(const {trigger,clean} of tracks){trigger.kill(true);clean()}};
});
window.addEventListener('load',()=>ST.refresh(),{once:true});if(document.fonts?.ready)document.fonts.ready.then(()=>ST.refresh());
})();