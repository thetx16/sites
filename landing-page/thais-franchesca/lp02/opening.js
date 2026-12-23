(()=>{'use strict';
const root=document.documentElement,overlay=document.getElementById('brand-opening'),svg=overlay?.querySelector('svg');
let started=false;function startSite(){if(started)return;started=true;const s=document.createElement('script');s.src='app.js?v=4';s.defer=true;document.body.appendChild(s)}
function finish(){root.classList.remove('has-brand-opening');overlay?.remove()}
if(!overlay||!svg||matchMedia('(prefers-reduced-motion: reduce)').matches){startSite();finish();return}
try{
 const ns='http://www.w3.org/2000/svg',fills=[...svg.querySelectorAll('path')],traces=document.createElementNS(ns,'g');traces.setAttribute('class','brand-trace');svg.appendChild(traces);
 fills.forEach((path,i)=>{path.setAttribute('class','brand-fill');let wire=path.cloneNode();wire.removeAttribute('class');wire.setAttribute('fill','none');traces.appendChild(wire);let length=wire.getTotalLength();wire.style.strokeDasharray=length;wire.style.strokeDashoffset=length;
 const delay=Math.min(500,i*32);wire.animate([{strokeDashoffset:length,opacity:0},{strokeDashoffset:length,opacity:1,offset:.03},{strokeDashoffset:0,opacity:1},{strokeDashoffset:0,opacity:0}],{duration:1550,delay,fill:'forwards',easing:'ease-in-out'});
 path.animate([{opacity:0},{opacity:1}],{duration:500,delay:delay+1100,fill:'forwards',easing:'ease-out'});
 });
 setTimeout(startSite,1900);setTimeout(()=>overlay.classList.add('is-leaving'),2450);setTimeout(finish,3550);
}catch(e){startSite();finish()}
setTimeout(()=>{startSite();finish()},6000);
})();