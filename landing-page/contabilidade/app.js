(()=>{
'use strict';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
document.documentElement.classList.add('js');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
if('IntersectionObserver'in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.09,rootMargin:'0px 0px 60px'});$$('.reveal').forEach(el=>observer.observe(el));}else $$('.reveal').forEach(el=>el.classList.add('visible'));
const hero=$('.hero'),quote=$('.quote'),spots=$$('.spot,.button,.form-card');
spots.forEach(el=>el.classList.add('spot'));
let frame=0,point=null;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
function paint(){frame=0;if(reduced.matches||!fine.matches||!point)return;const{x,y}=point;for(const el of spots){const r=el.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight&&x>r.left-240&&x<r.right+240&&y>r.top-240&&y<r.bottom+240){el.style.setProperty('--mx',Math.round(x-r.left)+'px');el.style.setProperty('--my',Math.round(y-r.top)+'px')}}const h=hero.getBoundingClientRect();if(h.bottom>0&&y>=h.top&&y<=h.bottom){hero.style.setProperty('--hx',((x/h.width-.5)*-12)+'px');hero.style.setProperty('--hy',((y-h.top)/h.height-.5)*-8+'px');hero.style.setProperty('--light-x',x+'px');hero.style.setProperty('--light-y',(y-h.top)+'px')}const q=quote.getBoundingClientRect();if(q.bottom>0&&q.top<innerHeight){quote.style.setProperty('--qx',(x-q.left)+'px');quote.style.setProperty('--qy',(y-q.top)+'px')}}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;point={x:e.clientX,y:e.clientY};if(!frame)frame=requestAnimationFrame(paint)},{passive:true});
let scrollFrame=0;function updateScroll(){scrollFrame=0;const y=scrollY;if(!reduced.matches&&innerWidth>760&&y<hero.offsetHeight)hero.style.setProperty('--sy',(clamp(y,0,hero.offsetHeight)*.045)+'px')}
function schedule(){if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)}window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});schedule();
const strip=$('.service-strip'),stripToggle=$('.strip-toggle',strip);
if(stripToggle){stripToggle.hidden=false;stripToggle.addEventListener('click',()=>{const paused=strip.classList.toggle('is-paused');stripToggle.setAttribute('aria-pressed',String(paused));stripToggle.setAttribute('aria-label',paused?'Retomar carrossel de serviços':'Pausar carrossel de serviços')})}
const serviceGrid=$('#service-grid'),serviceCards=$$('.service-card',serviceGrid),controls=$('.service-controls'),prev=$('.previous',controls),nextCard=$('.next',controls),progressBar=$('.service-progress span'),mobile=matchMedia('(max-width:760px)');
function measure(){const max=serviceGrid.scrollWidth-serviceGrid.clientWidth;controls.hidden=!mobile.matches||max<2;prev.disabled=serviceGrid.scrollLeft<3;nextCard.disabled=serviceGrid.scrollLeft>=max-3;progressBar.style.setProperty('--progress',(clamp(serviceGrid.scrollLeft/Math.max(1,max),0,1)*300)+'%')}
function move(dir){const width=serviceCards[0].getBoundingClientRect().width+12;serviceGrid.scrollBy({left:dir*width,behavior:reduced.matches?'auto':'smooth'})}
prev.addEventListener('click',()=>move(-1));nextCard.addEventListener('click',()=>move(1));let scrollTick=0;serviceGrid.addEventListener('scroll',()=>{if(!scrollTick)scrollTick=requestAnimationFrame(()=>{scrollTick=0;measure()})},{passive:true});window.addEventListener('resize',measure,{passive:true});measure();
$$('[data-card-target]').forEach(el=>el.addEventListener('click',()=>{const card=serviceCards[Number(el.dataset.cardTarget)];if(mobile.matches&&card){serviceGrid.scrollTo({left:card.getBoundingClientRect().left-serviceGrid.getBoundingClientRect().left+serviceGrid.scrollLeft,behavior:reduced.matches?'auto':'smooth'})}}));
$$('.faq-item').forEach(item=>item.addEventListener('toggle',()=>{if(item.open)$$('.faq-item[open]').filter(x=>x!==item).forEach(x=>x.open=false)}));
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
