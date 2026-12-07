/* Perspective ribbon based on the supplied Entre reference:
   Inverted perspective: largest at the center; integral spacing keeps frames aligned.
   Original five photographs stay in the HTML as an accessible, no-JS gallery. */
(()=>{
'use strict';
const section=document.getElementById('galeria');
if(!section)return;
const original=section.querySelector('.gal'), enhancement=section.querySelector('.tw-ribbon-enhancement');
const stage=enhancement?.querySelector('.tw-ribbon-stage'),track=enhancement?.querySelector('.tw-ribbon-track');
const pause=enhancement?.querySelector('.tw-ribbon-pause');
if(!original||!stage||!track||!pause)return;
const photos=[...original.querySelectorAll('figure')].map(f=>({src:f.querySelector('img').getAttribute('src'),caption:f.querySelector('figcaption').textContent}));
if(!photos.length)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let phase=.5,count=0,cards=[],width=0,height=0,frame=0,lastTime=0,visible=false,running=!reduced.matches,pointer=null,dragging=false,lastX=0,downX=0,downY=0;
const wrap=v=>((v%1)+1)%1;
function rebuild(){
 const nextCount=photos.length*(width<700?1:2);
 if(count===nextCount)return;
 count=nextCount;track.replaceChildren();
 cards=Array.from({length:count},(_,index)=>{
  const photo=photos[index%photos.length],card=document.createElement('div'),img=document.createElement('img'),caption=document.createElement('span');
  card.className='tw-ribbon-card';img.src=photo.src;img.alt='';img.decoding='async';img.draggable=false;
  caption.className='tw-ribbon-caption';caption.textContent=photo.caption;
  card.append(img,caption);track.append(card);return card;
 });
}
function render(){
 if(!width||!height)return;
 rebuild();
 // The central image is closest to the viewer; both edges recede symmetrically.
 const mobile=width<700;
 const a=mobile?.32:.22,power=1.28;
 const integral=a+(1-a)/(power+1);
 const peakWidth=Math.min(width*(mobile?.48:.29),height*.88*240/320);
 const baseScale=peakWidth/240;
 // Integral spacing follows the same perspective curve as size.
 // Put the loop seam completely outside the visible area.
 const radius=width/2+peakWidth*a/2+12;
 for(let i=0;i<count;i++){
  const u=wrap(i/count+phase)*2-1,d=Math.abs(u);
  const weight=(1-d)**power,depth=a+(1-a)*weight;
  const x=radius*Math.sign(u)*(a*d+(1-a)*(1-(1-d)**(power+1))/(power+1))/integral;
  const scale=baseScale*depth,y=height*.075*(1-weight),card=cards[i];
  card.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+scale.toFixed(4)+') rotateY('+(u*12).toFixed(2)+'deg)';
  card.style.zIndex=String(Math.round(weight*1000));
  card.style.filter='brightness('+(.75+.25*weight).toFixed(2)+')';
  card.style.opacity=(.65+.35*weight).toFixed(3);
 }
}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;lastTime=0;}
function schedule(){if(!frame&&running&&visible&&!document.hidden&&!dragging){lastTime=0;frame=requestAnimationFrame(tick);}}
function tick(now){
 frame=0;
 const dt=lastTime?Math.min((now-lastTime)/1000,.05):0;lastTime=now;
 phase=wrap(phase+dt*.019);render();
 if(running&&visible&&!document.hidden&&!dragging)frame=requestAnimationFrame(tick);
 else lastTime=0;
}
function updateMotion(){
 pause.setAttribute('aria-pressed',String(!running));
 pause.setAttribute('aria-label',running?'Pausar movimento':'Reproduzir movimento');
 pause.querySelector('.tw-ribbon-label').textContent=running?'Pausar movimento':'Reproduzir movimento';
 pause.querySelector('.tw-ribbon-icon').textContent=running?'Ⅱ':'▶';
 if(!running)stop();else schedule();
}
let shiftTween=null;
function stepBy(direction){
 if(!count)return;
 if(shiftTween){shiftTween.kill();shiftTween=null;}
 if(window.gsap&&!reduced.matches){
  const progress={value:0};let prev=0;
  shiftTween=window.gsap.to(progress,{value:direction/count,duration:.6,ease:'power2.inOut',onUpdate:()=>{phase=wrap(phase+progress.value-prev);prev=progress.value;render();},onComplete:()=>{shiftTween=null;}});
 }else{phase=wrap(phase+direction/count);render();}
}
function measure(){width=stage.clientWidth;height=stage.clientHeight;render();}
try{
 enhancement.hidden=false;measure();
 if(!cards.length)throw new Error('Gallery could not initialize');
 section.classList.add('tw-ribbon-ready');original.removeAttribute('tabindex');original.classList.remove('v7-reveal','v7-wait');
 pause.addEventListener('click',()=>{running=!running;updateMotion();});
 enhancement.querySelectorAll('[data-ribbon-step]').forEach(btn=>btn.addEventListener('click',()=>stepBy(Number(btn.dataset.ribbonStep))));
 stage.addEventListener('pointerdown',e=>{
  if(pointer!==null||(e.pointerType==='mouse'&&e.button!==0))return;
  pointer=e.pointerId;downX=lastX=e.clientX;downY=e.clientY;
  if(e.pointerType==='mouse'){dragging=true;stage.classList.add('is-dragging');stage.setPointerCapture(pointer);stop();}
 });
 stage.addEventListener('pointermove',e=>{
  if(e.pointerId!==pointer)return;
  if(!dragging){
   const dx=Math.abs(e.clientX-downX),dy=Math.abs(e.clientY-downY);
   if(dx<6&&dy<6)return;
   if(dy>dx){pointer=null;return;}
   dragging=true;stage.classList.add('is-dragging');stage.setPointerCapture(pointer);stop();
  }
  phase=wrap(phase+(e.clientX-lastX)/Math.max(width,1)*.2);lastX=e.clientX;render();
 });
 const end=e=>{if(e.pointerId!==pointer)return;pointer=null;dragging=false;stage.classList.remove('is-dragging');schedule();};
 for(const type of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(type,end);
 stage.addEventListener('pointerleave',e=>{if(!dragging)end(e);});
 stage.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight',' '].includes(e.key))return;e.preventDefault();
  if(e.key===' '){running=!running;updateMotion();}else stepBy(e.key==='ArrowRight'?1:-1);
 });
 if('ResizeObserver'in window)new ResizeObserver(measure).observe(stage);else addEventListener('resize',measure);
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();else stop();},{rootMargin:'120px'}).observe(stage);else visible=true;
 reduced.addEventListener('change',()=>{running=!reduced.matches;updateMotion();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else schedule();});
 updateMotion();
}catch(error){stop();enhancement.hidden=true;section.classList.remove('tw-ribbon-ready');original.setAttribute('tabindex','0');}
})();
