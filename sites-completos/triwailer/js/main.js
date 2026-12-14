'use strict';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const cities={'pato-branco':['Pato Branco','pb'],'francisco-beltrao':['Francisco Beltrão','fb']};
const city=cities[document.documentElement.dataset.unidade||params.get('loja')]; if(city){$('eye').textContent='Ateliê de noivas · '+city[0];$('fLoja').value=city[1];}
const FX={sob:['Até R$ 6 mil','R$ 6 a 12 mil','Acima de R$ 12 mil'],aluguel:['Até R$ 2 mil','R$ 2 a 4 mil','Acima de R$ 4 mil']};
function interest(k){document.querySelector(`input[name=int][value="${k}"]`).checked=true; const area=$('faixas');area.replaceChildren();FX[k].forEach((text,i)=>{const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');input.type='radio';input.name='faixa';input.value=`${k}-${i+1}`;input.required=true;span.textContent=text;label.append(input,span);area.append(label);});}
document.querySelectorAll('input[name=int]').forEach(el=>el.addEventListener('change',()=>interest(el.value)));
document.querySelectorAll('[data-int]').forEach(el=>el.addEventListener('click',()=>interest(el.dataset.int)));
interest(params.get('interesse')==='aluguel'?'aluguel':'sob');
const tel=$('telefone');tel.addEventListener('input',()=>{const n=tel.value.replace(/\D/g,'').slice(0,11);let v=n;if(n.length>2)v=`(${n.slice(0,2)}) ${n.slice(2)}`;if(n.length>6){const i=n.length>10?7:6;v=`(${n.slice(0,2)}) ${n.slice(2,i)}-${n.slice(i)}`;}tel.value=v;tel.setCustomValidity('');});
const form=$('lead');
const submit=form.querySelector('button[type=submit]'), status=form.querySelector('[role=status].demo-message');
let sending=false;
function setStatus(message){status.textContent=message;status.hidden=!message;}
form.addEventListener('submit',async e=>{
 e.preventDefault();if(sending||$('honeypot').value.trim())return;
 if(tel.value.replace(/\D/g,'').length<10){tel.setCustomValidity('Informe um telefone com DDD válido.');tel.reportValidity();return;}
 if(!$('fNome').value.trim()){$('fNome').setCustomValidity('Informe seu nome.');$('fNome').reportValidity();return;}
 const endpoint=window.TRIER_CRM_ENDPOINT;
 if(!endpoint){setStatus('O agendamento online está temporariamente indisponível. Tente novamente mais tarde.');return;}
 const d=Object.fromEntries(new FormData(form));delete d.honeypot;
 d.nome=d.nome.trim();d.telefone=d.telefone.replace(/\D/g,'');d.unidade=d.loja==='pb'?'Pato Branco':'Francisco Beltrão';
 d.interesse=d.int==='sob'?'Sob medida':'Aluguel';d.investimento=FX[d.int]?.[Number(d.faixa.split('-').pop())-1]||d.faixa;
 d.origem=location.href;for(const key of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'])if(params.has(key))d[key]=params.get(key);
 sending=true;submit.disabled=true;setStatus('Enviando seu agendamento…');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
 try{
  const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d),signal:controller.signal,credentials:'omit'});
  if(!response.ok)throw Error('CRM HTTP '+response.status);
  const result=await response.json();if(result.ok!==true)throw Error('CRM não confirmou o recebimento');
  try{sessionStorage.setItem('trier_demo_first_name',d.nome.split(/\s+/)[0]);}catch{}
  location.href=new URL('obrigado/'+(location.protocol==='file:'?'index.html':''),document.baseURI).href;
 }catch(err){setStatus('Não foi possível confirmar o envio. Tente novamente.');}
 finally{clearTimeout(timer);sending=false;submit.disabled=false;}
});
$('fNome').addEventListener('input',()=> $('fNome').setCustomValidity(''));
form.querySelector('button[type=submit]').disabled=false;
if(document.querySelector('base'))window.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const hash=a.getAttribute('href'),target=document.getElementById(hash.slice(1));if(!target)return;
 e.preventDefault();history.pushState(null,'',location.pathname+location.search+hash);target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
const sticky=$('sticky'),hero=$('hero'),agendar=$('agendar');function updateSticky(){const a=agendar.getBoundingClientRect(),h=hero.getBoundingClientRect();const off=h.bottom>0 || (a.top<innerHeight && a.bottom>0);sticky.classList.toggle('off',off);sticky.toggleAttribute('inert',off);sticky.setAttribute('aria-hidden',String(off));}addEventListener('scroll',updateSticky,{passive:true});addEventListener('resize',updateSticky);updateSticky();
const gallery=document.querySelector('.gal');document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{const step=gallery.querySelector('figure').getBoundingClientRect().width+18;gallery.scrollBy({left:Number(b.dataset.dir)*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));



