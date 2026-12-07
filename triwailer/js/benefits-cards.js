/* Single-photo crossfade carousel, with proportional bottom-anchored portraits. */
(()=>{
'use strict';
const visual=document.querySelector('#diferencial .tw-benefit-visual'),scene=visual?.querySelector('.tw-benefit-scene'),first=scene?.querySelector('.tw-benefit-bride'),guide=visual?.querySelector('.tw-bride-guide');
if(!scene||!first||!guide)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const photos=[['04','Vestido tomara que caia em renda'],['01','Vestido com decote ombro a ombro'],['02','Vestido com mangas em renda'],['03','Vestido com cauda longa'],['05','Vestido com brilho e véu']];
const images=[first],dots=[...guide.querySelectorAll('[data-bride]')],pause=guide.querySelector('.tw-bride-pause'),status=guide.querySelector('.tw-bride-status');
let current=0,desired=0,token=0,timer=0,visible=false,hover=false,focus=false,paused=false,disposed=false;
function clearTimer(){clearTimeout(timer);timer=0;}
function schedule(){clearTimer();if(!disposed&&visible&&!document.hidden&&!reduced.matches&&!paused&&!hover&&!focus)timer=setTimeout(()=>select((current+1)%photos.length,false),2000);}
function getImage(i){
 if(images[i])return images[i];
 const img=new Image(1086,1448);
 img.className='tw-benefit-bride';img.alt=photos[i][1];img.decoding='async';img.setAttribute('aria-hidden','true');
 img.src='assets/vestidos/'+photos[i][0]+'.webp';scene.append(img);images[i]=img;return img;
}
async function ready(img){
 if(img.complete&&img.naturalWidth)return true;
 try{await img.decode();return !!img.naturalWidth;}catch{return false;}
}
function warmNext(){if(visible&&!document.hidden&&!reduced.matches)getImage((current+1)%photos.length);}
async function select(i,manual){
 clearTimer();desired=(i+photos.length)%photos.length;const next=desired,t=++token;
 if(next===current){schedule();return;}
 const incoming=getImage(next);
 if(!await ready(incoming)||t!==token){if(t===token)schedule();return;}
 if(disposed||(!manual&&(!visible||document.hidden||paused||hover||focus||reduced.matches))){schedule();return;}
 const outgoing=images[current];
 for(const im of images){if(!im||im===outgoing||im===incoming)continue;im.classList.remove('is-current','is-leaving');im.setAttribute('aria-hidden','true');}
 outgoing.classList.remove('is-current');outgoing.classList.add('is-leaving');outgoing.setAttribute('aria-hidden','true');
 incoming.classList.remove('is-leaving');void incoming.offsetWidth;
 incoming.classList.add('is-current');incoming.removeAttribute('aria-hidden');
 setTimeout(()=>{if(!outgoing.classList.contains('is-current'))outgoing.classList.remove('is-leaving');},1550);
 current=next;
 dots.forEach((dot,j)=>{if(j===current)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
 if(manual){status.textContent='Vestido '+(current+1)+' de 5: '+photos[current][1];paused=true;pause.setAttribute('aria-pressed','true');pause.setAttribute('aria-label','Retomar troca automática');pause.querySelector('span').textContent='▶';}
 warmNext();schedule();
}
dots.forEach((dot,i)=>dot.addEventListener('click',()=>select(i,true)));
guide.addEventListener('keydown',ev=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(ev.key))return;ev.preventDefault();const n=(desired+(['ArrowRight','ArrowDown'].includes(ev.key)?1:-1)+photos.length)%photos.length;dots[n].focus();select(n,true);});
pause.addEventListener('click',()=>{paused=!paused;pause.setAttribute('aria-pressed',String(paused));pause.setAttribute('aria-label',paused?'Retomar troca automática':'Pausar troca automática');pause.querySelector('span').textContent=paused?'▶':'Ⅱ';schedule();});
guide.addEventListener('pointerenter',()=>{hover=fine.matches;schedule();});
guide.addEventListener('pointerleave',()=>{hover=false;if(paused&&pause.getAttribute('aria-pressed')==='true'&&!focus&&desired===current){/* Manual choice stays selected until the user resumes. */}schedule();});
visual.addEventListener('focusin',()=>{focus=true;schedule();});
visual.addEventListener('focusout',()=>{requestAnimationFrame(()=>{focus=visual.contains(document.activeElement);schedule();});});
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',()=>{pause.hidden=reduced.matches;schedule();});
pause.hidden=reduced.matches;
if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)warmNext();schedule();},{threshold:.12}).observe(scene);else visible=true;
if(window.gsap){const move=(x,y)=>window.gsap.to(scene,{'--bride-x':x+'px','--bride-y':y+'px',duration:.55,ease:'power3.out',overwrite:true});scene.addEventListener('pointermove',ev=>{if(!fine.matches||reduced.matches||ev.pointerType==='touch')return;const r=scene.getBoundingClientRect();move(((ev.clientX-r.left)/r.width-.5)*12,((ev.clientY-r.top)/r.height-.5)*8);});scene.addEventListener('pointerleave',()=>move(0,0));}
guide.hidden=false;schedule();
})();
