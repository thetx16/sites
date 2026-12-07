/* Steps Scroll adaptation: select the milestone crossing the viewport focal line,
   update the image, dots, and precise progress height. Compatible with ScrollSmoother. */
(()=>{
'use strict';
const section=document.getElementById('experiencia'),grid=section?.querySelector('.tw-steps-grid');
if(!grid)return;
const steps=[...grid.querySelectorAll('.tw-step')],photos=[...grid.querySelectorAll('.tw-steps-photo')],buttons=[...grid.querySelectorAll('[data-step-jump]')];
const rail=grid.querySelector('.tw-steps-rail'),fill=rail.querySelector('span'),phase=grid.querySelector('.tw-steps-phase');
const heading=grid.querySelector('.tw-steps-heading'),visual=grid.querySelector('.tw-steps-visual'),visualColumn=grid.querySelector('.tw-steps-visual-column');
const mobile=matchMedia('(max-width:960px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
let active=-1,visible=true,queued=false,tickerOn=false,pendingJump=null,lastShift='',lastMobileShift='',lastProgress='';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
function select(index){
 if(active===index)return;
 active=index;
 steps.forEach((el,i)=>el.classList.toggle('is-active',i===index));
 photos.forEach((el,i)=>{el.classList.toggle('is-active',i===index);el.setAttribute('aria-hidden',String(i!==index));});
 buttons.forEach(el=>{if(Number(el.dataset.stepJump)===index)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');});
 phase.textContent='ETAPA '+String(index+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0');
}
function update(){
 queued=false;
 const smooth=document.documentElement.classList.contains('trier-smooth');
 grid.classList.toggle('is-smooth',smooth);
 const r=grid.getBoundingClientRect();
 if(smooth){
  const top=clamp(innerHeight*.09,24,88);
  const shift=mobile.matches?0:clamp(top-r.top,0,Math.max(0,r.height-Math.max(heading.offsetHeight,visual.offsetHeight)));
  const ms=mobile.matches?clamp(0-r.top-(visualColumn.offsetTop||0),0,Math.max(0,r.height-(visualColumn.offsetTop||0)-visualColumn.offsetHeight)):0;
  const a=shift.toFixed(2)+'px',b=ms.toFixed(2)+'px';
  if(a!==lastShift){grid.style.setProperty('--steps-shift',a);lastShift=a;}
  if(b!==lastMobileShift){grid.style.setProperty('--steps-mobile-shift',b);lastMobileShift=b;}
 }
 if(!visible)return;
 const focal=mobile.matches?clamp(Math.max(innerHeight*.48,visualColumn.getBoundingClientRect().bottom+22),innerHeight*.48,innerHeight*.78):innerHeight*.44;
 let index=0;
 for(let i=steps.length-1;i>=0;i--){if(steps[i].getBoundingClientRect().top<=focal){index=i;break;}}
 if(pendingJump!==null){index=pendingJump;}
 select(index);
 const marker=steps[active].querySelector('.tw-step-marker').getBoundingClientRect();
 const railRect=rail.getBoundingClientRect();
 const value=clamp(marker.top+marker.height/2-railRect.top,0,railRect.height).toFixed(1)+'px';
 if(value!==lastProgress){fill.style.height=value;lastProgress=value;}
}
function queue(){if(!queued){queued=true;requestAnimationFrame(update);}}
function ticker(){if(visible&&document.documentElement.classList.contains('trier-smooth'))update();}
function setTicker(on){if(!window.gsap||tickerOn===on)return;tickerOn=on;if(on)gsap.ticker.add(ticker);else gsap.ticker.remove(ticker);}
function jump(index){
 const el=steps[index];if(!el)return;
 pendingJump=index;select(index);
 clearTimeout(jump.timer);
 const focal=mobile.matches?Math.max(innerHeight*.5,visualColumn.offsetHeight+38):innerHeight*.44;
 const smoother=window.ScrollSmoother?.get();
 if(smoother){
  const target=smoother.offset(el,'top top')-focal+4;
  smoother.scrollTo(Math.max(0,target),!reduced.matches);
 }else{
  const target=scrollY+el.getBoundingClientRect().top-focal+4;
  window.scrollTo({top:Math.max(0,target),behavior:reduced.matches?'instant':'smooth'});
 }
 jump.timer=setTimeout(()=>{pendingJump=null;queue();},reduced.matches?50:1050);
 queue();
}
buttons.forEach(button=>button.addEventListener('click',()=>jump(Number(button.dataset.stepJump))));
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});
document.addEventListener('trier:intro-end',queue);
mobile.addEventListener('change',queue);
if('ResizeObserver'in window)new ResizeObserver(queue).observe(grid);
if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;setTicker(visible);queue();},{rootMargin:'160px'}).observe(section);
else setTicker(true);
document.fonts?.ready.then(queue);
select(0);queue();
})();
