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
const pickers=new Map();
const date=new Date(),firstMonth=date.getFullYear()*12+date.getMonth(),lastMonth=firstMonth+60;
const monthValue=n=>String(Math.floor(n/12))+'-'+String(n%12+1).padStart(2,'0');
const monthInput=form.querySelector('[name=casamento]');
if(monthInput){monthInput.min=monthValue(firstMonth);monthInput.max=monthValue(lastMonth);}
const months=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
function enhancePicker(field,kind){
 if(!field||typeof HTMLDialogElement==='undefined'||!HTMLDialogElement.prototype.showModal)return;
 const label=field.closest('label');if(!label)return;
 const title=kind==='month'?'Mês e ano do casamento':'Ateliê';
 const placeholder=kind==='month'?'Selecione o mês e o ano':'Selecione o ateliê';
 const trigger=document.createElement('button'),value=document.createElement('span'),icon=document.createElement('span'),error=document.createElement('span'),dialog=document.createElement('dialog');
 const id='tw-picker-'+kind;
 trigger.type='button';trigger.id=id;trigger.className='tw-picker-trigger';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls',id+'-dialog');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-describedby',id+'-error');
 value.className='tw-picker-value';icon.className='tw-picker-icon';icon.setAttribute('aria-hidden','true');
 icon.innerHTML=kind==='month'?'<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="6" width="16" height="15" rx="3"/><path d="M8 3v6m8-6v6M4 11h16"/></svg>':'<svg viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6"/></svg>';
 trigger.append(value,icon);error.id=id+'-error';error.className='tw-picker-error';error.hidden=true;error.setAttribute('role','alert');
 field.hidden=true;field.tabIndex=-1;field.classList.add('tw-picker-native');label.htmlFor=id;
 label.append(trigger,error);label.after(field);
 dialog.id=id+'-dialog';dialog.className='tw-picker-dialog';dialog.setAttribute('aria-labelledby',id+'-title');
 dialog.innerHTML='<div class="tw-picker-panel"><div class="tw-picker-head"><h2 id="'+id+'-title">'+title+'</h2><button type="button" class="tw-picker-close" aria-label="Fechar">×</button></div><div class="tw-picker-content"></div></div>';
 document.body.append(dialog);
 const content=dialog.querySelector('.tw-picker-content');
 const minYear=Math.floor(firstMonth/12),maxYear=Math.floor(lastMonth/12);let year=minYear;
 function sync(){
  let display='';
  if(kind==='month'&&/^\d{4}-\d{2}$/.test(field.value)){const [y,m]=field.value.split('-').map(Number);display=months[m-1]+' de '+y;}
  else if(kind==='store'&&field.value)display=field.selectedOptions[0]?.textContent||'';
  value.textContent=display||placeholder;trigger.classList.toggle('is-empty',!display);
  if(display){trigger.removeAttribute('aria-invalid');error.hidden=true;}
 }
 function choose(v){
  field.value=v;field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));sync();dialog.close();
 }
 function button(labelText,onClick,active=false,disabled=false){
  const b=document.createElement('button');b.type='button';b.textContent=labelText;b.disabled=disabled;
  if(active)b.setAttribute('aria-pressed','true');else b.setAttribute('aria-pressed','false');
  b.addEventListener('click',onClick);return b;
 }
 function render(){
  content.replaceChildren();
  if(kind==='month'){
   const nav=document.createElement('div');nav.className='tw-picker-year';
   const previous=button('‹',()=>{year--;render();content.querySelector('.tw-picker-year button:first-child:not(:disabled),.tw-picker-year button:last-child:not(:disabled)')?.focus();},false,year<=minYear);
   previous.setAttribute('aria-label','Ano anterior');
   const next=button('›',()=>{year++;render();content.querySelector('.tw-picker-year button:last-child:not(:disabled),.tw-picker-year button:first-child:not(:disabled)')?.focus();},false,year>=maxYear);
   next.setAttribute('aria-label','Próximo ano');
   const y=document.createElement('strong');y.textContent=String(year);y.setAttribute('aria-live','polite');nav.append(previous,y,next);
   const grid=document.createElement('div');grid.className='tw-picker-months';
   months.forEach((m,i)=>{const n=year*12+i,v=monthValue(n);const b=button(m,()=>choose(v),field.value===v,n<firstMonth||n>lastMonth);b.setAttribute('aria-label',m+' de '+year);grid.append(b);});
   content.append(nav,grid);
  }else{
   const list=document.createElement('div');list.className='tw-picker-options';
   for(const option of field.options){if(option.value)list.append(button(option.textContent,()=>choose(option.value),field.value===option.value,option.disabled));}
   content.append(list);
  }
 }
 trigger.addEventListener('click',()=>{
  if(kind==='month')year=field.value?Math.max(minYear,Math.min(maxYear,Number(field.value.slice(0,4)))):minYear;
  render();dialog.showModal();trigger.setAttribute('aria-expanded','true');
  (content.querySelector('[aria-pressed="true"]:not(:disabled)')||content.querySelector('.tw-picker-months button:not(:disabled),.tw-picker-options button:not(:disabled)'))?.focus();
 });
 dialog.querySelector('.tw-picker-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{trigger.setAttribute('aria-expanded','false');trigger.focus({preventScroll:true});});
 field.addEventListener('change',sync);sync();
 pickers.set(field,{report(){trigger.setAttribute('aria-invalid','true');error.textContent=kind==='month'?'Selecione um mês e ano válidos.':'Selecione o ateliê.';error.hidden=false;trigger.focus({preventScroll:true});}});
}
enhancePicker(form.querySelector('#fLoja'),'store');
enhancePicker(monthInput,'month');
function show(index,focus=true){
 const from=current;current=Math.max(0,Math.min(index,steps.length-1));
 if(transition){transition.cancel();transition=null;}
 steps.forEach((step,i)=>{step.hidden=i!==current;step.querySelector('.tw-flow-question').hidden=false;});
 const last=current===steps.length-1;
 prev.hidden=current===0;next.hidden=last;submit.hidden=!last;
 const pct=Math.round(current*100/steps.length);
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
   if(report){if(current!==index)show(index,false);if(pickers.has(el))pickers.get(el).report();else el.reportValidity();}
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
 // Only a valid final submission reaches 100%; the existing handler still owns navigation.
 if(!form.querySelector('[name=honeypot]')?.value.trim()){progress.querySelector('.tw-flow-percent').textContent='100%';rail.setAttribute('aria-valuenow','100');rail.querySelector('i').style.width='100%';}
},true);
show(0,false);
})();
