/* Progressive enhancement: animated native details and a six-question lead flow. */
(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let refreshFrame=0;
function refresh(){cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>window.ScrollTrigger?.refresh());}
for(const details of document.querySelectorAll('#perguntas .v7-faq-list details')){
 const summary=details.querySelector('summary');let animation=null,desired=details.open;
 summary.addEventListener('click',e=>{
  if(reduced.matches||!details.animate)return;
  e.preventDefault();const start=details.getBoundingClientRect().height;
  if(animation){animation.cancel();animation=null;}
  desired=!desired;
  details.style.height='auto';if(desired)details.open=true;
  const end=desired?details.getBoundingClientRect().height:summary.getBoundingClientRect().height+2;
  details.style.height=start+'px';
  const a=details.animate([{height:start+'px'},{height:end+'px'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
  animation=a;a.onfinish=()=>{if(animation!==a)return;details.open=desired;details.style.removeProperty('height');a.cancel();animation=null;refresh();};
 });
 details.addEventListener('toggle',()=>{if(!animation){desired=details.open;refresh();}});
}
const form=document.getElementById('lead');
if(!form)return;
const steps=[...form.querySelectorAll('.tw-flow-step')],nav=form.querySelector('.tw-flow-nav'),prev=form.querySelector('.tw-flow-prev'),next=form.querySelector('.tw-flow-next'),submit=form.querySelector('button[type=submit]'),progress=form.querySelector('.tw-flow-progress'),rail=progress?.querySelector('.tw-flow-rail');
if(steps.length!==6||!nav||!prev||!next||!submit||!progress||!rail)return;
let current=0,transition=null;
function show(index,focus=true){
 const from=current;current=Math.max(0,Math.min(index,steps.length-1));
 if(transition){transition.cancel();transition=null;}
 steps.forEach((step,i)=>{step.hidden=i!==current;step.querySelector('.tw-flow-question').hidden=false;});
 const last=current===steps.length-1;
 prev.hidden=current===0;next.hidden=last;submit.hidden=!last;
 const pct=Math.round((current+1)*100/steps.length);
 progress.querySelector('.tw-flow-count').textContent='Etapa '+String(current+1).padStart(2,'0')+' de '+String(steps.length).padStart(2,'0');
 progress.querySelector('.tw-flow-percent').textContent=pct+'%';
 rail.setAttribute('aria-valuenow',String(pct));rail.querySelector('i').style.width=pct+'%';
 if(focus){
  steps[current].querySelector('.tw-flow-question').focus({preventScroll:true});
  if(!reduced.matches&&steps[current].animate)transition=steps[current].animate([{opacity:0,transform:'translateX('+(current>=from?14:-14)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'});
 }
 refresh();
}
function validate(index,report=true){
 const step=steps[index],name=step.querySelector('[name=nome]'),phone=step.querySelector('[name=telefone]');
 if(name)name.setCustomValidity(name.value.trim()?'':'Informe seu nome.');
 if(phone)phone.setCustomValidity(phone.value.replace(/\D/g,'').length>=10?'':'Informe um telefone com DDD válido.');
 for(const el of step.querySelectorAll('input,select,textarea')){
  if(!el.checkValidity()){
   if(report){if(current!==index)show(index,false);el.reportValidity();}
   return false;
  }
 }
 return true;
}
function advance(){if(validate(current)&&current<steps.length-1)show(current+1);}
form.classList.add('is-multistep');form.noValidate=true;
progress.hidden=false;nav.hidden=false;nav.append(submit);
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',advance);
form.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&current<steps.length-1&&e.target.matches('input:not([type=radio]),select')){e.preventDefault();advance();}});
form.addEventListener('submit',e=>{
 if(current<steps.length-1){e.preventDefault();e.stopImmediatePropagation();advance();return;}
 for(let i=0;i<steps.length;i++)if(!validate(i)){e.preventDefault();e.stopImmediatePropagation();return;}
 // Existing lead handler runs only after every step passes; retains demo, URL logic and privacy.
},true);
show(0,false);
})();
