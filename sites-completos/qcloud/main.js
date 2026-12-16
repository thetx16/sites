document.querySelectorAll('.nav-group>button').forEach(button=>{
  button.addEventListener('click',()=>{
    const group=button.parentElement;
    const open=group.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    document.querySelectorAll('.nav-group').forEach(other=>{
      if(other!==group){other.classList.remove('open');other.querySelector('button').setAttribute('aria-expanded','false')}
    });
  });
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.nav-group')) document.querySelectorAll('.nav-group').forEach(group=>{
    group.classList.remove('open');group.querySelector('button').setAttribute('aria-expanded','false');
  });
});
const menuButton=document.querySelector('.menu-toggle');
menuButton?.addEventListener('click',()=>{
  const open=document.querySelector('.mobile-nav').classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'Fechar':'Menu';
});
document.querySelector('#contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const subject=encodeURIComponent('Contato pelo site QCloud — '+location.pathname);
  const body=encodeURIComponent(`Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\nEmpresa: ${data.get('empresa')}\nPágina: ${location.href}\n\nMensagem:\n${data.get('mensagem')}`);
  location.href=`mailto:comercial@qualitytechnology.com.br?subject=${subject}&body=${body}`;
});

// Formulários da copy revisada: preserva envio pelo aplicativo de e-mail.
document.querySelectorAll('[data-qcloud-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const body=Array.from(data.entries()).map(([k,v])=>k+': '+v).join('\n');location.href='mailto:comercial@qualitytechnology.com.br?subject='+encodeURIComponent('Contato pelo site QCloud — '+location.pathname)+'&body='+encodeURIComponent(body+'\nPágina: '+location.href)}));


/* TF Motion — progressive enhancement, all QCloud pages.
   Native scroll on touch/trackpads; damped discrete mouse wheel.
   Based on Fastnet, Romano and Trier's motion patterns. */
(()=>{
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width: 951px)');
const main=document.querySelector('main');
if(!main)return;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const enabled=()=>!reduce.matches&&!document.hidden;
const ease='cubic-bezier(.22,.78,.2,1)';
const activeAnimations=new Set();
function animate(el,frames,options){
  if(!enabled()||typeof el.animate!=='function')return null;
  const a=el.animate(frames,options);activeAnimations.add(a);
  const clear=()=>activeAnimations.delete(a);
  a.addEventListener('finish',clear,{once:true});a.addEventListener('cancel',clear,{once:true});
  return a;
}
// Scroll easing: only conventional wheel steps. No wrappers, sticky changes,
// touch interception, scroll snapping or altered keyboard navigation.
let wheelFrame=0,wheelGoal=0,wheelPosition=0,wheelTime=0;
const stopWheel=()=>{if(wheelFrame)cancelAnimationFrame(wheelFrame);wheelFrame=0;wheelTime=0;};
function nestedScroll(target,delta){
  for(let el=target instanceof Element?target:null;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
    if(el.matches('input,textarea,select,[contenteditable="true"],.copy-table-wrap,.mobile-nav'))return true;
    const style=getComputedStyle(el);
    if(/auto|scroll/.test(style.overflowY)&&el.scrollHeight>el.clientHeight+1)return true;
  }return false;
}
function tickWheel(now){
  wheelFrame=0;if(!enabled()||!fine.matches){stopWheel();return}
  const dt=wheelTime?Math.min(50,now-wheelTime):16;wheelTime=now;
  wheelGoal=clamp(wheelGoal,0,Math.max(0,document.documentElement.scrollHeight-innerHeight));
  wheelPosition+=(wheelGoal-wheelPosition)*(1-Math.exp(-dt/84));
  if(Math.abs(wheelGoal-wheelPosition)<.65){window.scrollTo({top:wheelGoal,behavior:'instant'});stopWheel();return}
  window.scrollTo({top:wheelPosition,behavior:'instant'});
  wheelFrame=requestAnimationFrame(tickWheel);
}
window.addEventListener('wheel',e=>{
  if(!enabled()||!fine.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>0||nestedScroll(e.target,e.deltaY)){stopWheel();return}
  // Fractional/small deltas commonly come from precision trackpads.
  const discrete=e.deltaMode===1||(e.deltaMode===0&&Number.isInteger(e.deltaY)&&Math.abs(e.deltaY)>=80);
  if(!discrete||e.deltaMode===2){stopWheel();return}
  const delta=e.deltaMode===1?e.deltaY*32:e.deltaY;
  const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  if(!wheelFrame){wheelPosition=window.scrollY;wheelGoal=wheelPosition;wheelTime=0;}
  const next=clamp(wheelGoal+clamp(delta,-240,240),0,max);
  if(!wheelFrame&&Math.abs(next-wheelPosition)<1)return;
  e.preventDefault();wheelGoal=next;
  if(!wheelFrame)wheelFrame=requestAnimationFrame(tickWheel);
},{passive:false});
for(const ev of ['keydown','pointerdown','touchstart','hashchange','popstate','resize','blur'])window.addEventListener(ev,stopWheel,{passive:true});
// Safe, individually staggered scroll reveals. Content is never hidden in CSS;
// no initial opacity animation on the hero or its LCP image.
let io=null;
if('IntersectionObserver' in window){
  const revealSelector=[
    '.section-heading','.home-block.section > .shell > h2','.home-block.section > .shell > p',
    '.copy-section > .shell > p','.home-split > div:first-child','.tf-portal-copy',
    '.card-grid > .card','.check-grid > li','.home-checks > li','.steps > li',
    '.home-logos > img','.copy-logos > img','.solution-grid > .solution-card',
    '.home-faq > details','.copy-faq > details','.copy-table-wrap','.copy-portal',
    '.contact-grid > div:first-child','.contact-form','.legal-layout section',
    '.section-action','.home-location'
  ].join(',');
  const els=[...new Set(main.querySelectorAll(revealSelector))].filter(el=>!el.closest('.hero'));
  // Observe compact items rather than entire nested panels to avoid double reveal.
  const items=els.filter(el=>!els.some(parent=>parent!==el&&parent.contains(el)&&parent.matches('.card,.contact-form,.home-split > div:first-child,.tf-portal-copy,.legal-layout section')));
  const seen=new WeakSet();
  io=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;io.unobserve(el);
      if(seen.has(el)||!enabled()||el.getBoundingClientRect().top<0)continue;
      seen.add(el);
      if(scrollY<20&&entry.boundingClientRect.top<innerHeight*.92)continue;
      const siblings=Array.from(el.parentElement?.children||[]),index=Math.max(0,siblings.indexOf(el));
      animate(el,[{translate:'0 12px',opacity:.92},{translate:'0 0',opacity:1}],{duration:480,delay:Math.min(index,4)*45,easing:ease,fill:'none'});
    }
  },{threshold:.08});
  items.forEach(el=>io.observe(el));
}
// Microparallax: compositor-only translate; visible media, bounded amplitudes,
// no changes to geometry, no perpetual requestAnimationFrame.
const media=[...new Set(main.querySelectorAll('.hero .hero-media,.hero .home-architecture,.home-photo,.tf-portal-frame,.copy-portal,.home-split > .home-architecture'))];
const visible=new Set();let px=0,py=0,parFrame=0;let observer=null;
const clearPar=()=>{if(parFrame)cancelAnimationFrame(parFrame);parFrame=0;media.forEach(el=>{el.style.removeProperty('--tf-par-x');el.style.removeProperty('--tf-par-y');el.classList.remove('tf-parallax-active')});};
function paintPar(){
  parFrame=0;if(!enabled()||!fine.matches)return;
  const measures=[...visible].map(el=>[el,el.getBoundingClientRect()]);
  for(const [el,rect] of measures){
    const progress=clamp((innerHeight*.5-(rect.top+rect.height*.5))/Math.max(innerHeight*.5,1),-1,1);
    const hero=!!el.closest('.hero');
    el.classList.add('tf-parallax-active');
    el.style.setProperty('--tf-par-x',(hero?px*5:0).toFixed(2)+'px');
    el.style.setProperty('--tf-par-y',(progress*(hero?9:6)+(hero?py*4:0)).toFixed(2)+'px');
  }
}
function queuePar(){if(!parFrame&&enabled()&&fine.matches&&visible.size)parFrame=requestAnimationFrame(paintPar)}
if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visible.add(e.target);else{visible.delete(e.target);e.target.style.removeProperty('--tf-par-x');e.target.style.removeProperty('--tf-par-y');e.target.classList.remove('tf-parallax-active')}}queuePar()},{rootMargin:'30px'});
  media.forEach(el=>observer.observe(el));
}else media.forEach(el=>visible.add(el));
window.addEventListener('scroll',queuePar,{passive:true});
window.addEventListener('resize',queuePar,{passive:true});
const hero=main.querySelector('.hero');
hero?.addEventListener('pointermove',e=>{if(!fine.matches||!enabled()||e.pointerType==='touch')return;const b=hero.getBoundingClientRect();px=clamp((e.clientX-b.left)/Math.max(b.width,1)*2-1,-1,1);py=clamp((e.clientY-b.top)/Math.max(b.height,1)*2-1,-1,1);queuePar()},{passive:true});
const resetPar=()=>{px=py=0;queuePar()};
hero?.addEventListener('pointerleave',resetPar,{passive:true});hero?.addEventListener('pointercancel',resetPar,{passive:true});
// FAQ and mobile submenu: measured height, native details semantics,
// safe repeated clicks and keyboard activation. Restore inline styles on finish.
const disclosures=[...document.querySelectorAll('.home-faq details,.copy-faq details,.mobile-nav details')];
const states=new Map();
for(const d of disclosures){
  const summary=d.querySelector(':scope > summary');if(!summary)continue;
  const st={animation:null,desired:d.open};states.set(d,st);
  const finish=()=>{const a=st.animation;st.animation=null;if(a)a.cancel();d.open=st.desired;d.style.removeProperty('height');d.style.removeProperty('overflow')};
  st.finish=finish;
  summary.addEventListener('click',e=>{
    if(!enabled()||typeof d.animate!=='function'){if(st.animation)finish();return}
    if(e.target instanceof Element&&e.target.closest('a,button,input,select,textarea'))return;
    e.preventDefault();const start=d.getBoundingClientRect().height;
    if(st.animation){const a=st.animation;st.animation=null;a.cancel();}
    else st.desired=d.open;
    st.desired=!st.desired;d.open=true;d.style.removeProperty('height');d.style.overflow='hidden';
    const expanded=d.getBoundingClientRect().height;
    const s=getComputedStyle(d),border=parseFloat(s.borderTopWidth||0)+parseFloat(s.borderBottomWidth||0),pad=parseFloat(s.paddingTop||0)+parseFloat(s.paddingBottom||0);
    const end=st.desired?expanded:summary.getBoundingClientRect().height+border+pad;
    const a=animate(d,[{height:start+'px'},{height:end+'px'}],{duration:st.desired?330:270,easing:ease,fill:'both'});
    if(!a){finish();return}st.animation=a;
    a.onfinish=()=>{if(st.animation===a)finish()};
  });
}
// Press feedback on actual controls only; static cards don't pretend to be links.
const interactive='.button:not([aria-disabled="true"]):not(:disabled),.header-cta,.menu-toggle,.solution-card,.text-link:not([aria-disabled="true"]),.nav-group>button,.nav-menu a,.mobile-nav a';
let pressed=null;
function release(){if(pressed){pressed.classList.remove('tf-pressed');pressed=null}}
document.addEventListener('pointerdown',e=>{if(!enabled()||e.button!==0)return;const t=e.target instanceof Element?e.target.closest(interactive):null;if(!t)return;release();pressed=t;t.classList.add('tf-pressed')},{passive:true});
for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,release,{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const t=document.querySelector('.menu-toggle[aria-expanded="true"]');if(t){t.click();t.focus();}document.querySelectorAll('.nav-group.open').forEach(g=>{g.classList.remove('open');g.querySelector('button')?.setAttribute('aria-expanded','false')});}});
document.querySelector('.mobile-nav')?.addEventListener('click',e=>{if(e.target instanceof Element&&e.target.closest('a[href]')){const t=document.querySelector('.menu-toggle[aria-expanded="true"]');if(t)t.click()}});
// Menu appearance, without delaying existing navigation or changing aria.
if('MutationObserver' in window){
 const menu=document.querySelector('.mobile-nav');
 if(menu)new MutationObserver(()=>{if(menu.classList.contains('open'))animate(menu,[{opacity:.65,translate:'0 -5px'},{opacity:1,translate:'0 0'}],{duration:230,easing:ease,fill:'none'})}).observe(menu,{attributes:true,attributeFilter:['class']});
}
function resetMotion(){stopWheel();clearPar();release();for(const st of states.values())if(st.animation)st.finish();for(const a of activeAnimations)a.cancel();activeAnimations.clear();if(enabled())queuePar()}
reduce.addEventListener('change',resetMotion);fine.addEventListener('change',resetMotion);
document.addEventListener('visibilitychange',resetMotion);
})();
