'use strict';
const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const cities={'pato-branco':['Pato Branco','pb'],'francisco-beltrao':['Francisco Beltrão','fb']};
const city=cities[params.get('loja')]; if(city){$('eye').textContent='Ateliê de noivas · '+city[0];$('fLoja').value=city[1];}
const FX={sob:['Até R$ 6 mil','R$ 6 a 12 mil','Acima de R$ 12 mil'],aluguel:['Até R$ 2 mil','R$ 2 a 4 mil','Acima de R$ 4 mil']};
function interest(k){document.querySelector(`input[name=int][value="${k}"]`).checked=true; const area=$('faixas');area.replaceChildren();FX[k].forEach((text,i)=>{const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');input.type='radio';input.name='faixa';input.value=`${k}-${i+1}`;input.required=true;span.textContent=text;label.append(input,span);area.append(label);});}
document.querySelectorAll('input[name=int]').forEach(el=>el.addEventListener('change',()=>interest(el.value)));
document.querySelectorAll('[data-int]').forEach(el=>el.addEventListener('click',()=>interest(el.dataset.int)));
interest(params.get('interesse')==='aluguel'?'aluguel':'sob');
const tel=$('telefone');tel.addEventListener('input',()=>{const n=tel.value.replace(/\D/g,'').slice(0,11);let v=n;if(n.length>2)v=`(${n.slice(0,2)}) ${n.slice(2)}`;if(n.length>6){const i=n.length>10?7:6;v=`(${n.slice(0,2)}) ${n.slice(2,i)}-${n.slice(i)}`;}tel.value=v;tel.setCustomValidity('');});
const form=$('lead');form.addEventListener('submit',e=>{e.preventDefault();if($('honeypot').value.trim())return;if(tel.value.replace(/\D/g,'').length<10){tel.setCustomValidity('Informe um telefone com DDD válido.');tel.reportValidity();return;}if(!$('fNome').value.trim()){ $('fNome').setCustomValidity('Informe seu nome.');$('fNome').reportValidity();return; }try{sessionStorage.setItem('trier_demo_first_name',$('fNome').value.trim().split(/\s+/)[0]);}catch{} location.href=location.protocol==='file:'?'obrigado/index.html':'obrigado/';});$('fNome').addEventListener('input',()=> $('fNome').setCustomValidity(''));
form.querySelector('button[type=submit]').disabled=false;
const sticky=$('sticky'),hero=$('hero'),agendar=$('agendar');function updateSticky(){const a=agendar.getBoundingClientRect(),h=hero.getBoundingClientRect();const off=h.bottom>0 || (a.top<innerHeight && a.bottom>0);sticky.classList.toggle('off',off);sticky.toggleAttribute('inert',off);sticky.setAttribute('aria-hidden',String(off));}addEventListener('scroll',updateSticky,{passive:true});addEventListener('resize',updateSticky);updateSticky();
const gallery=document.querySelector('.gal');document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>{const step=gallery.querySelector('figure').getBoundingClientRect().width+18;gallery.scrollBy({left:Number(b.dataset.dir)*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}));


document.querySelectorAll('a[href="#privacidade"]').forEach(a=>a.addEventListener('click',()=>{$('privacidade').open=true}));
