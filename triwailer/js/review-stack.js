/* Stack follows the actual viewport position (including ScrollSmoother's transform).
   Natural document flow is kept on touch, short viewports and reduced motion. */
(()=>{
'use strict';
const section=document.getElementById('tranquilidade'), grid=section?.querySelector('.tw-review-grid');
if(!grid)return;
const copy=grid.querySelector('.tw-review-copy-column'),deck=grid.querySelector('.tw-review-deck'),cards=[...deck.querySelectorAll('.trier-review')],progress=copy.querySelector('.tw-review-progress');
if(!cards.length)return;
const mode=matchMedia('(min-width:901px) and (min-height:600px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
let enabled=false,visible=false,frame=0,ticking=false,active=-1,heights=[],tops=[],maxH=0,measureKey='';
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
function select(i){
 if(active===i)return;active=i;
 progress.querySelector('span').textContent=String(i+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
 progress.style.setProperty('--review-progress',((i+1)/cards.length*100)+'%');
}
function setTicker(on){
 if(!window.gsap||on===ticking)return;
 ticking=on;if(on)gsap.ticker.add(render);else gsap.ticker.remove(render);
}
function reset(){
 section.classList.remove('is-stacking');deck.style.removeProperty('--review-card-height');
 copy.style.removeProperty('--review-copy-shift');
 for(const card of cards){card.style.removeProperty('--review-shift');card.style.removeProperty('--review-layer');}
}
function measure(){
 const key=mode.matches+'|'+grid.clientWidth+'|'+innerHeight+'|'+document.fonts?.status;
 if(key===measureKey)return;measureKey=key;
 reset();enabled=mode.matches;
 if(!enabled){setTicker(false);return;}
 section.classList.add('is-stacking');
 // Measure actual text before imposing the shared card height, then keep the deck in flow.
 maxH=Math.max(...cards.map(card=>card.offsetHeight));
 const topInset=clamp(innerHeight*.12,44,100);
 if(maxH+topInset+8*(cards.length-1)+60>innerHeight){enabled=false;reset();setTicker(false);return;}
 deck.style.setProperty('--review-card-height',maxH+'px');
 tops=cards.map(card=>card.offsetTop);heights=cards.map(card=>card.offsetHeight);
 maxH=Math.max(...heights);
 cards.forEach((card,i)=>card.style.setProperty('--review-layer',String(i+1)));
 if(visible)setTicker(true);
 render();
}
function render(){
 if(!enabled||!visible)return;
 const rect=deck.getBoundingClientRect(),row=grid.getBoundingClientRect(),inset=clamp(innerHeight*.12,44,100),step=7;
 const bottomLimit=rect.bottom-maxH-step*(cards.length-1)-24;
 const anchor=Math.min(inset,bottomLimit);
 let index=0;
 for(let i=0;i<cards.length;i++){
  const natural=rect.top+tops[i], target=anchor+i*step;
  const shift=Math.max(0,target-natural);
  cards[i].style.setProperty('--review-shift',shift.toFixed(2)+'px');
  if(natural<=inset+i*step+1)index=i;
 }
 const copyTop=Math.min(inset+22,row.bottom-copy.offsetHeight-24);
 copy.style.setProperty('--review-copy-shift',Math.max(0,copyTop-row.top).toFixed(2)+'px');
 select(index);
}
function queue(){if(frame)return;frame=requestAnimationFrame(()=>{frame=0;render()});}
let resizeFrame=0;
function queueMeasure(){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;measure()});}
mode.addEventListener('change',queueMeasure);addEventListener('resize',queueMeasure,{passive:true});addEventListener('scroll',queue,{passive:true});
document.addEventListener('trier:intro-end',queueMeasure);document.fonts?.ready.then(queueMeasure);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;setTicker(enabled&&visible);if(visible)queue();},{rootMargin:'150px'}).observe(section);
else{visible=true;}
measure();select(0);
})();
