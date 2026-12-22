(() => {
'use strict';
document.documentElement.classList.add('js');
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const motion=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(motion && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});
 $$('.reveal').forEach(el=>io.observe(el));
}else $$('.reveal').forEach(el=>el.classList.add('visible'));
const nav=$('#nav');let last=false;const onScroll=()=>{const next=scrollY>45;if(next!==last){nav.classList.toggle('scrolled',next);last=next}};
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
if(motion&&matchMedia('(hover:hover) and (pointer:fine)').matches){
 const hero=$('.hero');
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--hero-x',((e.clientX-r.left)/r.width-.5)*-12+'px');hero.style.setProperty('--hero-y',((e.clientY-r.top)/r.height-.5)*-8+'px')},{passive:true});
 hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--hero-x','0px');hero.style.setProperty('--hero-y','0px')});
 $$('.button,.service-card').forEach(el=>el.addEventListener('pointermove',e=>{const box=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-box.left)+'px');el.style.setProperty('--my',(e.clientY-box.top)+'px')},{passive:true}));
}
const form=$('#lead-form'),next=$('.form-next'),back=$('.back'),error=$('#error'),progress=$('.progress'),counter=$('#counter'),success=$('#success'),phone=$('#phone'),name=$('#name');
let step=1;
const tfArrow='<svg class="tf-arrow" viewBox="115 110 282 292" aria-hidden="true" focusable="false"><path fill="currentColor" d="m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z"/></svg>';
const clearError=()=>{error.hidden=true;error.textContent=''};
const showError=message=>{error.textContent=message;error.hidden=false};
function showStep(n,focus=false){
 step=n;clearError();
 $$('fieldset',form).forEach((el,i)=>{el.hidden=i!==n-1;el.disabled=el.hidden;el.classList.remove('step-enter');if(!el.hidden&&focus)el.classList.add('step-enter')});
 counter.textContent='0'+n+' / 03';progress.setAttribute('aria-valuenow',String(n));$('.progress span').style.width=(n/3*100)+'%';
 back.hidden=n===1;next.innerHTML=(n===3?'Simular envio':'Continuar')+ ' '+tfArrow;
 if(focus){const fieldset=$('fieldset[data-step="'+n+'"]');const target=$('input',fieldset);if(target)target.focus({preventScroll:true})}
}
function validate(){
 if(step<3){const field=$('fieldset[data-step="'+step+'"]');if(!$('input:checked',field)){showError('Selecione uma opção para continuar.');return false}}
 else {
  if(name.value.trim().length<2){showError('Informe seu nome.');name.focus();return false}
  const digits=phone.value.replace(/\D/g,'');
  if(!/^[1-9]{2}[2-9][0-9]{7,8}$/.test(digits)){showError('Informe um telefone válido com DDD.');phone.focus();return false}
 }
 return true;
}
function advance(){clearError();if(!validate())return;if(step<3)showStep(step+1,true);else{form.reset();form.hidden=true;success.hidden=false;counter.textContent='03 / 03';progress.setAttribute('aria-valuenow','3');$('.progress span').style.width='100%';$('.reset').focus({preventScroll:true})}}
form.addEventListener('submit',event=>{event.preventDefault();advance()});
next.addEventListener('click',advance);back.addEventListener('click',()=>showStep(step-1,true));
form.addEventListener('change',clearError);
phone.addEventListener('input',()=>{let d=phone.value.replace(/\D/g,'').slice(0,11);phone.value=d.length===0?'':d.length<=2?'('+d:d.length<=6?'('+d.slice(0,2)+') '+d.slice(2):'('+d.slice(0,2)+') '+d.slice(2,d.length>10?7:6)+'-'+d.slice(d.length>10?7:6);clearError()});
$('.reset').addEventListener('click',()=>{form.reset();success.hidden=true;form.hidden=false;showStep(1,true)});
$$('[data-service]').forEach(link=>link.addEventListener('click',()=>{if(form.hidden){form.hidden=false;success.hidden=true;showStep(1)}const chosen=$$('input[name="service"]',form).find(el=>el.value===link.dataset.service);if(chosen)chosen.checked=true;if(step>1)showStep(2);}));
next.disabled=false;showStep(1);
})();

/* V2: coverflow by Triwailer, shared gold spotlight by cards-holofote,
   viewport-driven progress inspired by Vértice Motors. No new libraries. */
(()=>{
'use strict';
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>Array.from(p.querySelectorAll(s));
const reduce=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover:hover) and (pointer:fine)');
const nav=$('.nav'),hero=$('.hero'),steps=$('.steps'),stepCards=$$('.step'),quote=$('.quote'),experience=$('#service-experience');
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const spotGroups=[...$$('.button,.circle-button,.nav,.step,.form-card,.deck-card')];
spotGroups.forEach(e=>e.classList.add('spot-surface'));
let scrollRaf=0;
function paintScroll(){
 scrollRaf=0;
 const h=window.innerHeight,scroll=window.scrollY,max=document.documentElement.scrollHeight-h;
 nav.style.setProperty('--read-progress',String(clamp(scroll/Math.max(1,max),0,1)));
 if(reduce.matches){hero.style.setProperty('--scroll-y','0px');hero.style.setProperty('--scroll-scale','1');steps.style.setProperty('--journey-progress','1');stepCards.forEach(x=>x.classList.add('active'));return}
 if(innerWidth>760&&scroll<hero.offsetHeight){const p=clamp(scroll/hero.offsetHeight,0,1);hero.style.setProperty('--scroll-y',(p*50).toFixed(1)+'px');hero.style.setProperty('--scroll-scale',(1+p*.025).toFixed(3))}
 const b=steps.getBoundingClientRect(),p=clamp((h*.88-b.top)/(h*.62+Math.min(b.height,h*.35)),0,1);
 steps.style.setProperty('--journey-progress',p.toFixed(3));
 stepCards.forEach((el,i)=>el.classList.toggle('active',innerWidth<761?el.getBoundingClientRect().top<h*.83:p>=i*.28));
}
function scheduleScroll(){if(!scrollRaf)scrollRaf=requestAnimationFrame(paintScroll)}
steps.classList.add('journey-ready');window.addEventListener('scroll',scheduleScroll,{passive:true});window.addEventListener('resize',scheduleScroll,{passive:true});reduce.addEventListener('change',scheduleScroll);scheduleScroll();
$$('.step').forEach((el,i)=>el.style.setProperty('--reveal-delay',(i*75)+'ms'));
let pointer=null,spotRaf=0;
function spotlight(){
 spotRaf=0;if(!pointer||!fine.matches||reduce.matches)return;
 const {x,y}=pointer;
 const points=spotGroups.map(el=>[el,el.getBoundingClientRect()]);
 for(const [el,b] of points){if(b.width<=0||b.bottom<0||b.top>innerHeight||x<b.left-300||x>b.right+300||y<b.top-300||y>b.bottom+300)continue;el.style.setProperty('--mx',Math.round(x-b.left)+'px');el.style.setProperty('--my',Math.round(y-b.top)+'px')}
 const hb=hero.getBoundingClientRect();if(hb.bottom>0&&y>=hb.top&&y<=hb.bottom){hero.style.setProperty('--light-x',(x-hb.left)+'px');hero.style.setProperty('--light-y',(y-hb.top)+'px')}
 const qb=quote.getBoundingClientRect();if(qb.bottom>0&&qb.top<innerHeight){quote.style.setProperty('--quote-x',(x-qb.left)+'px');quote.style.setProperty('--quote-y',(y-qb.top)+'px')}
}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!fine.matches||reduce.matches)return;pointer={x:e.clientX,y:e.clientY};if(!spotRaf)spotRaf=requestAnimationFrame(spotlight)},{passive:true});
if(!experience)return;
const selectors=$('.service-selectors',experience),visual=$('.carousel-visual',experience),stage=$('.carousel-stage',experience),slides=$$('.deck-card',stage),cards=$$('.service-card',experience),tabs=$$('[data-select]',selectors),dots=$$('[data-dot]',experience),play=$('.play-toggle',experience),prev=$('.carousel-controls .prev',experience),next=$('.carousel-controls .next',experience);
if(slides.length!==3||cards.length!==3)return;
let current=0,paused=reduce.matches,visible=false,hover=false,focus=false,timer=0,drag=null,suppressClick=false;
const interval=7800;
function updatePlay(){
 play.classList.toggle('is-paused',paused);const title=paused?'Reproduzir carrossel':'Pausar carrossel';play.setAttribute('aria-label',title);play.title=title;
}
function cancelTimer(){if(timer)clearTimeout(timer);timer=0}
function schedule(){
 cancelTimer();if(paused||!visible||hover||focus||document.hidden||reduce.matches)return;
 timer=setTimeout(()=>{select(current+1,false);},interval);
}
function setPaused(value){paused=value;updatePlay();schedule()}
function select(n,manual=true){
 current=(n+slides.length)%slides.length;if(manual){paused=true;updatePlay()}
 slides.forEach((el,i)=>{let distance=(i-current+slides.length)%slides.length;if(distance>1)distance-=slides.length;el.dataset.pos=String(distance);el.setAttribute('aria-pressed',String(i===current));el.setAttribute('aria-current',i===current?'true':'false')});
 cards.forEach((el,i)=>{el.hidden=i!==current;if(i===current){el.classList.remove('reveal');el.classList.add('visible')}})
 tabs.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===current)));
 dots.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===current)));
 schedule();
}
function measure(){const w=stage.clientWidth;stage.style.setProperty('--deck-shift',clamp(w*(innerWidth<=760?.34:.27),90,200)+'px')}
experience.classList.add('enhanced');selectors.hidden=false;visual.hidden=false;select(0,false);updatePlay();measure();
if('ResizeObserver'in window)new ResizeObserver(measure).observe(stage);else window.addEventListener('resize',measure);
tabs.forEach((el,i)=>el.addEventListener('click',()=>select(i)));dots.forEach((el,i)=>el.addEventListener('click',()=>select(i)));
slides.forEach((el,i)=>el.addEventListener('click',e=>{if(suppressClick){e.preventDefault();return}select(i)}));
prev.addEventListener('click',()=>select(current-1));next.addEventListener('click',()=>select(current+1));
play.addEventListener('click',()=>{setPaused(!paused);if(!paused){hover=false;focus=false;schedule()}});
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(current+(e.key==='ArrowRight'?1:-1))}});
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};suppressClick=false;cancelTimer()});
stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved){if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>9){drag=null;schedule();return}if(Math.abs(dx)<9)return;drag.moved=true;stage.classList.add('is-dragging');try{stage.setPointerCapture(e.pointerId)}catch{}}stage.style.setProperty('--drag-x',clamp(dx*.45,-75,75)+'px')},{passive:true});
const end=e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,moved=drag.moved;drag=null;stage.style.setProperty('--drag-x','0px');stage.classList.remove('is-dragging');if(moved){suppressClick=true;if(Math.abs(dx)>37&&e.type==='pointerup')select(current+(dx<0?1:-1));setTimeout(()=>suppressClick=false,100)}schedule()};
['pointerup','pointercancel','lostpointercapture'].forEach(t=>stage.addEventListener(t,end));
experience.addEventListener('pointerenter',()=>{if(fine.matches){hover=true;cancelTimer()}});experience.addEventListener('pointerleave',()=>{hover=false;schedule()});
experience.addEventListener('focusin',()=>{focus=true;cancelTimer()});experience.addEventListener('focusout',e=>{if(!experience.contains(e.relatedTarget)){focus=false;schedule()}});
$$('[data-carousel-jump]').forEach(el=>el.addEventListener('click',()=>select(Number(el.dataset.carouselJump))));
if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.20}).observe(experience);else{visible=true;schedule()}
document.addEventListener('visibilitychange',schedule);reduce.addEventListener('change',()=>setPaused(reduce.matches));
})();
