
(()=>{'use strict';
if(!document.body.matches('.qc-v2.tf-qcloud-home'))return;
const mq=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)');
const hero=document.getElementById('inicio'),grids=[...document.querySelectorAll('#solucoes .card-grid,#arquitetura .card-grid,#clientes .card-grid')];
let raf=0,pending=null;
function paint(){raf=0;if(!mq.matches||!pending)return;const {el,x,y}=pending;pending=null;if(el===hero){const r=hero.getBoundingClientRect();hero.style.setProperty('--hx',((x-r.left)/r.width-.5)*-14+'px');hero.style.setProperty('--hy',((y-r.top)/r.height-.5)*-10+'px');return}for(const card of el.querySelectorAll('.card')){const r=card.getBoundingClientRect();card.style.setProperty('--mx',Math.round(x-r.left)+'px');card.style.setProperty('--my',Math.round(y-r.top)+'px')}}
function reset(el){if(pending?.el===el)pending=null;if(el===hero){hero.style.setProperty('--hx','0px');hero.style.setProperty('--hy','0px')}else for(const card of el.querySelectorAll('.card')){card.style.removeProperty('--mx');card.style.removeProperty('--my')}}
for(const el of [hero,...grids]){el.addEventListener('pointermove',e=>{if(!mq.matches||e.pointerType==='touch')return;pending={el,x:e.clientX,y:e.clientY};if(!raf)raf=requestAnimationFrame(paint)},{passive:true});el.addEventListener('pointerleave',()=>reset(el),{passive:true})}
mq.addEventListener('change',()=>[hero,...grids].forEach(reset));
const button=document.querySelector('.qc-preview-expand'),img=document.querySelector('.qc-portal-preview img');
if(button&&img){if(!('HTMLDialogElement' in window)){button.hidden=true}else button.addEventListener('click',()=>{const d=document.createElement('dialog');d.className='qc-preview-dialog';d.setAttribute('aria-label','Captura ampliada do Portal QCloud');const close=document.createElement('button');close.type='button';close.textContent='Fechar';const picture=document.createElement('img');picture.src=img.currentSrc||img.src;picture.alt=img.alt;d.append(close,picture);document.body.append(d);close.addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{d.remove();button.focus()},{once:true});d.showModal();close.focus()})}
const progress=document.createElement('div');progress.className='qc-home-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
let scrollFrame=0;function update(){scrollFrame=0;const max=document.documentElement.scrollHeight-innerHeight;progress.style.setProperty('--scroll',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0))}function queue(){if(!scrollFrame)scrollFrame=requestAnimationFrame(update)}addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});update();
})();
