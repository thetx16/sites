/* Subtle depth on the visual only; no permanent animation loop. */
(()=>{
'use strict';
const scene=document.querySelector('#diferencial .tw-benefit-scene');
const bride=scene?.querySelector('.tw-benefit-bride');
const g=window.gsap;
if(!scene||!bride||!g||!matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
const move=(x,y)=>g.to(bride,{'--bride-x':x+'px','--bride-y':y+'px',duration:.55,ease:'power3.out',overwrite:true});
scene.addEventListener('pointermove',e=>{const r=scene.getBoundingClientRect();move(((e.clientX-r.left)/r.width-.5)*12,((e.clientY-r.top)/r.height-.5)*8);});
scene.addEventListener('pointerleave',()=>{move(0,0);});
})();
