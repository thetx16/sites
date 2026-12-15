(()=>{'use strict';
const g=window.gsap,ST=window.ScrollTrigger;if(!g||!ST)return;
g.registerPlugin(ST);
const mm=g.matchMedia();
const clamp=v=>Math.max(0,Math.min(1,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v)},lerp=(a,b,p)=>a+(b-a)*p;
const stageList=Array.from(document.querySelectorAll('.kit-scene-stage'));
mm.add({all:'(min-width:0px)',wide:'(min-width:901px)',pin:'(min-width:901px) and (min-height:650px) and (hover:hover) and (pointer:fine)',reduce:'(prefers-reduced-motion:reduce)'},ctx=>{
 const {wide,pin,reduce}=ctx.conditions;const tracks=[];
 for(const stage of stageList){
  const shell=stage.parentElement,photo=stage.querySelector('.photo-frame'),copy=stage.querySelector('.kit-copy,.moment-copy');if(!photo||!copy)continue;
  function emit(p){const value=String(p.toFixed(3));if(stage.dataset.sceneProgress===value)return;stage.dataset.sceneProgress=value;stage.dispatchEvent(new CustomEvent('calma:kit-progress',{detail:p}))}
  if(reduce){emit(1);continue}
  let center=0,peak=1.2,copySide=1;
  function offset(el){let x=0;for(let n=el;n&&n!==stage;n=n.offsetParent)x+=n.offsetLeft;return x}
  function measure(){const w=photo.offsetWidth,sh=stage.clientWidth;if(!w||!sh)return;
   const photoCenter=offset(photo)+w/2;center=wide?sh/2-photoCenter:0;
   peak=wide?Math.min(1.34,sh*.94/w,Math.max(1.04,(innerHeight*.76)/Math.max(1,photo.offsetHeight))):1.015;
   copySide=offset(copy)+copy.offsetWidth/2>photoCenter?1:-1;
  }
  function render(p){
   p=clamp(p);const grow=ease(p/.40),dock=ease((p-.40)/.52),show=ease((p-.55)/.45);
   const scale=p<=.40?lerp(wide?.68:.83,peak,grow):lerp(peak,1,dock);
   stage.style.setProperty('--kit-x',(center*(1-dock)).toFixed(2)+'px');
   stage.style.setProperty('--kit-scale',scale.toFixed(4));
   stage.style.setProperty('--kit-photo-alpha',String(.82+.18*grow));
   stage.style.setProperty('--kit-copy-alpha',String(show));
   stage.style.setProperty('--kit-copy-x',(wide?copySide*22*(1-show):0).toFixed(2)+'px');
   stage.style.setProperty('--kit-copy-y',(wide?0:12*(1-show)).toFixed(2)+'px');
   emit(ease((p-.61)/.39));
  }
  measure();stage.classList.add('is-scene-managed');
  const canPin=pin&&stage.offsetHeight<=innerHeight*.68;
  let trigger;try{trigger=ST.create({trigger:shell,start:canPin?'top 20%':'top 90%',end:canPin?()=>'+='+Math.round(Math.max(320,innerHeight*.58)):'top 20%',pin:canPin?stage:false,pinSpacing:canPin,anticipatePin:canPin?1:0,invalidateOnRefresh:true,refreshPriority:2,onRefreshInit:measure,onRefresh:s=>render(s.progress),onUpdate:s=>render(s.progress)});render(trigger.progress)}catch(e){stage.classList.remove('is-scene-managed');emit(1);continue}
  tracks.push({stage,trigger,emit});
 }
 return()=>{for(const {stage,trigger,emit} of tracks){trigger.kill(true);stage.classList.remove('is-scene-managed');for(const k of ['x','scale','photo-alpha','copy-alpha','copy-x','copy-y'])stage.style.removeProperty('--kit-'+k);emit(1)}};
});
window.addEventListener('load',()=>ST.refresh(),{once:true});if(document.fonts?.ready)document.fonts.ready.then(()=>ST.refresh());
})();