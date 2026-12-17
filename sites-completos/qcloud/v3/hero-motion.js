
(()=>{'use strict';
const body=document.body,hero=document.querySelector('.qc-enterprise-hero'),scene=hero?.querySelector('.qc-enterprise-scene'),frame=hero?.querySelector('.qc-enterprise-frame');
if(!body.classList.contains('qc-enterprise')||!scene||!frame)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:720px)'),tablet=matchMedia('(max-width:1080px)');
let raf=0,lastScale=-1,lastRadius=-1,navState=null;
const clamp=(x)=>Math.max(0,Math.min(1,x));
function render(){
 raf=0;
 const y=Math.max(0,scrollY),scrolled=y>36;
 if(scrolled!==navState){body.classList.toggle('qc-nav-scrolled',scrolled);navState=scrolled}
 const travel=Math.min(480,Math.max(240,hero.offsetHeight*.56)),p=reduced.matches?0:clamp(y/travel),ease=p*p*(3-2*p);
 // Native scroll, stable layout: entire framed scene and its transition bar scale together.
 const delta=mobile.matches?.035:tablet.matches?.075:innerWidth>=1600?.125:.105;
 const scale=1-delta*ease,radius=(mobile.matches?22:26)+(mobile.matches?5:14)*ease;
 if(Math.abs(scale-lastScale)>.00005){scene.style.setProperty('--qc-frame-scale',scale.toFixed(5));lastScale=scale}
 if(Math.abs(radius-lastRadius)>.04){scene.style.setProperty('--qc-frame-radius',radius.toFixed(2)+'px');lastRadius=radius}
}
function queue(){if(!raf)raf=requestAnimationFrame(render)}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});reduced.addEventListener('change',queue);mobile.addEventListener('change',queue);tablet.addEventListener('change',queue);addEventListener('pageshow',queue);render();
})();
