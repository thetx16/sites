'use strict';
(() => {
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 document.querySelectorAll('.spot').forEach(el=>{
   let raf=0,x=0,y=0;
   el.addEventListener('pointermove', e=>{if(!fine.matches||e.pointerType==='touch')return;const b=el.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;if(!raf)raf=requestAnimationFrame(()=>{raf=0;el.style.setProperty('--mx',x+'px');el.style.setProperty('--my',y+'px')});},{passive:true});
   el.addEventListener('pointerleave',()=>{if(raf)cancelAnimationFrame(raf);raf=0;el.style.removeProperty('--mx');el.style.removeProperty('--my')});
 });
 const d=document.querySelector('dialog');if(!d)return; const msg=d.querySelector('#message'),sel=d.querySelector('#interest'),status=d.querySelector('.status');
 document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',()=>{status.textContent='';d.showModal()}));d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});
 sel.addEventListener('change',()=>{msg.value=msg.dataset.base+(sel.value?' Tenho interesse em: '+sel.value+'.':'');status.textContent=''});
 d.querySelector('.copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msg.value);status.textContent='Mensagem copiada.'}catch{msg.focus();msg.select();status.textContent='Selecione e copie a mensagem.'}});
})();
