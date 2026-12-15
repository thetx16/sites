(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('a.calma-slide').forEach(a=>{
 const original=a.textContent.trim(),url=a.href;
 if(!url||a.classList.contains('slide-ready'))return;
 const status=document.createElement('span');status.className='calma-slide-status';status.setAttribute('role','status');
 a.after(status);a.setAttribute('draggable','false');a.setAttribute('aria-label',original+'. Deslize para comprar ou pressione Enter para abrir a loja.');
 a.innerHTML='<span class="slide-fill" aria-hidden="true"></span><span class="slide-label" aria-hidden="true"><span class="slide-shimmer">Deslize para comprar</span></span><span class="slide-confirm" aria-hidden="true">Abrindo a loja...</span><span class="slide-knob" aria-hidden="true"><svg class="slide-arrow" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6"/></svg><svg class="slide-check" viewBox="0 0 24 24"><path d="m5 12 5 5 9-10"/></svg></span>';
 a.classList.remove('button','button-next');a.classList.add('slide-ready');
 const knob=a.querySelector('.slide-knob');let x=0,drag=null,done=false,raf=0,navTimer=0,lastPointer=-Infinity;
 const max=()=>Math.max(0,a.clientWidth-knob.offsetWidth-10);
 const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
 function paint(v){x=clamp(v,0,max());a.style.setProperty('--slide-x',x+'px');a.style.setProperty('--slide-p',max()?x/max():0)}
 function stop(){cancelAnimationFrame(raf);raf=0}
 function animate(to,ms,spring,cb){stop();if(reduced.matches){paint(to);cb?.();return}const from=x;let start;function frame(t){start??=t;const p=Math.min(1,(t-start)/ms);const k=spring?1-Math.exp(-7*p)*Math.cos(10*p):1-(1-p)**3;paint(p===1?to:from+(to-from)*k);if(p<1)raf=requestAnimationFrame(frame);else{raf=0;cb?.()}}raf=requestAnimationFrame(frame)}
 function hint(){animate(Math.min(max()*.24,44),180,false,()=>animate(0,420,true))}
 function confirm(){if(done)return;done=true;a.classList.remove('slide-drag');animate(max(),240,false,()=>{a.classList.add('slide-done');status.textContent='Abrindo a loja do kit selecionado.';navTimer=setTimeout(()=>{location.assign(url)},reduced.matches?0:650)})}
 a.addEventListener('pointerdown',e=>{if(done||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;stop();drag={id:e.pointerId,start:e.clientX,base:x,last:e.clientX,time:e.timeStamp,v:0,moved:false};a.classList.add('slide-drag');a.setPointerCapture(e.pointerId)});
 a.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.start;if(!drag.moved&&Math.abs(dx)<5)return;drag.moved=true;const dt=e.timeStamp-drag.time;if(dt>0)drag.v=.65*(e.clientX-drag.last)/dt*1000+.35*drag.v;drag.last=e.clientX;drag.time=e.timeStamp;paint(drag.base+dx)});
 function release(e,cancel=false){if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;lastPointer=performance.now();a.classList.remove('slide-drag');if(a.hasPointerCapture(e.pointerId))a.releasePointerCapture(e.pointerId);if(cancel){animate(0,420,true);return}if(d.moved&&max()>0&&(x>=max()*.85||(x>=max()*.45&&d.v>900&&e.timeStamp-d.time<100)))confirm();else if(!d.moved)hint();else animate(0,520,true)}
 a.addEventListener('pointerup',e=>release(e));a.addEventListener('pointercancel',e=>release(e,true));a.addEventListener('lostpointercapture',e=>release(e,true));
 a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();if(e.detail===0||performance.now()-lastPointer>800)confirm()});
 a.addEventListener('keydown',e=>{if(['Enter',' ','ArrowRight'].includes(e.key)){e.preventDefault();confirm()}});
 window.addEventListener('pageshow',e=>{if(e.persisted){clearTimeout(navTimer);stop();done=false;drag=null;a.classList.remove('slide-done','slide-drag');status.textContent='';paint(0)}});
 if('ResizeObserver'in window)new ResizeObserver(()=>{if(!drag&&!raf)paint(done?max():0)}).observe(a);
 paint(0);
});
})();