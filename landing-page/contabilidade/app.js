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
const clearError=()=>{error.hidden=true;error.textContent=''};
const showError=message=>{error.textContent=message;error.hidden=false};
function showStep(n,focus=false){
 step=n;clearError();
 $$('fieldset',form).forEach((el,i)=>{el.hidden=i!==n-1;el.disabled=el.hidden});
 counter.textContent='0'+n+' / 03';progress.setAttribute('aria-valuenow',String(n));$('.progress span').style.width=(n/3*100)+'%';
 back.hidden=n===1;next.innerHTML=(n===3?'Simular envio':'Continuar')+' <span aria-hidden="true">↗</span>';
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
