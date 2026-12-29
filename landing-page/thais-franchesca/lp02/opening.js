(()=>{'use strict';
const root=document.documentElement,overlay=document.getElementById('brand-opening'),svg=overlay?.querySelector('svg');
let started=false,finished=false;
function lockScroll(){document.documentElement.style.overflow='hidden';document.body.style.overflow='hidden'}
function unlockScroll(){document.documentElement.style.removeProperty('overflow');document.body.style.removeProperty('overflow')}
function startSite(){if(started)return;started=true;const s=document.createElement('script');s.src='app.js?v=5';s.defer=true;document.body.appendChild(s)}
function finish(){if(finished)return;finished=true;unlockScroll();root.classList.remove('has-brand-opening');overlay?.remove()}
function revealSite(){if(!overlay)return;overlay.classList.add('is-leaving');setTimeout(finish,1100)}
lockScroll();root.scrollTop=0;
if(!overlay||!svg||matchMedia('(prefers-reduced-motion: reduce)').matches){startSite();finish();return}
try{
 const ns='http://www.w3.org/2000/svg',fills=[...svg.querySelectorAll('path')],traces=document.createElementNS(ns,'g');traces.setAttribute('class','brand-trace');svg.appendChild(traces);
 fills.forEach((path,i)=>{path.setAttribute('class','brand-fill');const wire=path.cloneNode();wire.removeAttribute('class');wire.setAttribute('fill','none');traces.appendChild(wire);const length=wire.getTotalLength();wire.style.strokeDasharray=length;wire.style.strokeDashoffset=length;
 const delay=Math.min(500,i*32);wire.animate([{strokeDashoffset:length,opacity:0},{strokeDashoffset:length,opacity:1,offset:.03},{strokeDashoffset:0,opacity:1},{strokeDashoffset:0,opacity:0}],{duration:1550,delay,fill:'forwards',easing:'ease-in-out'});
 path.animate([{opacity:0},{opacity:1}],{duration:500,delay:delay+1100,fill:'forwards',easing:'ease-out'});
 });
 setTimeout(startSite,1900);
 setTimeout(revealSite,3200);
}catch(e){startSite();setTimeout(revealSite,300)}
setTimeout(()=>{startSite();revealSite()},6000);
})();