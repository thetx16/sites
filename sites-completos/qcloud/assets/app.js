(()=>{const body=document.body,hero=document.querySelector('.qc-enterprise-hero'),scene=hero.querySelector('.qc-enterprise-scene'),reduced=matchMedia('(prefers-reduced-motion: reduce)');let raf=0;function render(){raf=0;const y=Math.max(0,scrollY);body.classList.toggle('qc-nav-scrolled',y>36);const m=innerWidth<=819,touch=m&&matchMedia('(pointer:coarse)').matches,travel=innerHeight*(touch?.75:m?.43:.72),p=reduced.matches?0:Math.max(0,Math.min(1,y/Math.max(1,travel))),e=touch?p:(1-Math.cos(Math.PI*p))/2,delta=m?.078:.158;scene.style.setProperty('--qc-frame-scale',1-delta*e);scene.style.setProperty('--qc-frame-radius',(m?18:28)*e+'px')}function queue(){if(!raf)raf=requestAnimationFrame(render)}addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});reduced.addEventListener('change',queue);render()})();
(()=>{document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));document.querySelectorAll('.home-faq details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)document.querySelectorAll('.home-faq details').forEach(x=>{if(x!==d)x.open=false})}));})();
(()=>{'use strict';
const root=document.documentElement,o=document.querySelector('#local-intro'),m=document.querySelector('#intro-mark'),veil=o.querySelector('.qco-veil'),hole=veil.querySelector('.qco-aperture'),skip=o.querySelector('#skip-intro'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let done=false,raf=0,timers=[],animations=[];
const later=(fn,ms)=>{const id=setTimeout(fn,ms);timers.push(id);return id};
const clamp=t=>Math.min(1,Math.max(0,t)),ease=t=>t*t*(3-2*t);
function end(revealed=false){if(done)return;done=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);document.removeEventListener('keydown',key);window.removeEventListener('resize',resize);reduce.removeEventListener('change',motion);root.classList.add('qc-hero-ready');if(revealed||reduce.matches){o.remove();return}o.style.opacity='0';o.style.pointerEvents='none';o.inert=true;setTimeout(()=>o.remove(),570)}
const key=e=>{if(e.key==='Escape')end()},resize=()=>end(),motion=e=>{if(e.matches)end(true)};
skip.onclick=()=>end();document.addEventListener('keydown',key);reduce.addEventListener('change',motion);
if(reduce.matches||location.hash||new URLSearchParams(location.search).get('intro')==='off'||!m.animate){end(true);return}
try{
 // Preserve the approved local logo trace. Do not change its vector paths or colors.
 for(const path of m.querySelectorAll('path')){const color=path.getAttribute('fill')||'#02ddfe',l=path.getTotalLength();animations.push(path.animate([{fillOpacity:0,stroke:color,strokeWidth:8,strokeDasharray:l,strokeDashoffset:l},{fillOpacity:.1,stroke:color,strokeWidth:8,strokeDasharray:l,strokeDashoffset:0,offset:.7},{fillOpacity:1,stroke:color,strokeWidth:0,strokeDasharray:l,strokeDashoffset:0}],{duration:1750,fill:'both',easing:'ease-in-out'}))}
 // Start the existing focus-in behind the opaque veil, so the live hero is visible as the hole opens.
 later(()=>root.classList.add('qc-hero-ready'),1730);
 later(()=>{if(done)return;animations.forEach(a=>a.cancel());o.classList.add('qco-revealing');
  const ax=1040,ay=670,duration=1250,started=performance.now();
  const b=m.getBoundingClientRect(),ob=o.getBoundingClientRect(),w=ob.width,h=ob.height,k=b.width/2048,cx=b.left-ob.left+ax*k,cy=b.top-ob.top+ay*k;
  veil.setAttribute('viewBox','0 0 '+w+' '+h);
  const corner=Math.max(Math.hypot(cx,cy),Math.hypot(w-cx,cy),Math.hypot(cx,h-cy),Math.hypot(w-cx,h-cy));
  const target=Math.max(8,corner/(k*235)*1.18);
  function frame(now){if(done)return;const t=clamp((now-started)/duration),e=ease(t),zoom=Math.exp(Math.log(target)*e),s=k*zoom;
   hole.setAttribute('transform','translate('+cx+' '+cy+') scale('+s+') translate('+(-ax)+' '+(-ay)+')');
   hole.setAttribute('opacity',String(ease(clamp(t/.20))));
   m.style.transform='scale('+(.92*zoom)+')';m.style.opacity=String(1-ease(clamp((t-.17)/.42)));
   if(t<1)raf=requestAnimationFrame(frame);else end(true);
  }
  raf=requestAnimationFrame(frame);window.addEventListener('resize',resize,{once:true});
 },1900);
 later(()=>end(),4800);
}catch(e){console.warn('QCloud opening fallback',e);end()}
})();
(()=>{const f=document.getElementById('home-contact'),fields=[...f.querySelectorAll('.qc-wizard-field')],next=f.querySelector('.qc-wizard-next'),back=f.querySelector('.qc-wizard-back'),submit=f.querySelector('.qc-wizard-submit'),rail=f.querySelector('.qc-wizard-track'),pct=f.querySelector('.qc-wizard-pct'),step=f.querySelector('.qc-wizard-step');let i=0;f.noValidate=true;const input=()=>fields[i].querySelector('input,select');function update(focus=false){fields.forEach((x,k)=>{x.hidden=k!==i;x.classList.toggle('qc-step-in',k===i)});back.hidden=i===0;next.hidden=i===fields.length-1;submit.hidden=i!==fields.length-1;const p=Math.round(i/fields.length*100);step.textContent=`Etapa ${i+1} de ${fields.length}`;pct.textContent=p+'%';rail.setAttribute('aria-valuenow',p);rail.firstElementChild.style.width=p+'%';if(focus)input().focus({preventScroll:true})}function go(){if(!input().reportValidity())return;if(i<fields.length-1){i++;update(true)}}next.addEventListener('click',go);back.addEventListener('click',()=>{if(i>0){i--;update(true)}});f.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')&&i<fields.length-1){e.preventDefault();go()}});f.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation();if(i!==fields.length-1){go();return}const bad=fields.findIndex(x=>!x.querySelector('input,select').checkValidity());if(bad>=0){i=bad;update(true);input().reportValidity();return}pct.textContent='100%';rail.setAttribute('aria-valuenow','100');rail.firstElementChild.style.width='100%';const data=new FormData(f),body=Array.from(data.entries()).map(([k,v])=>k+': '+v).join('\n');f.querySelector('.qc-wizard-send-status').textContent='Finalize o envio no seu aplicativo de e-mail.';location.href='mailto:comercial@qualitytechnology.com.br?subject='+encodeURIComponent('Contato pelo site QCloud — '+location.pathname)+'&body='+encodeURIComponent(body+'\nPágina: '+location.href)},true);const phone=fields[2].querySelector('input');phone.addEventListener('input',()=>{let d=phone.value.replace(/\D/g,'').slice(0,11);phone.value=d.length<=2?d:d.length<=6?'('+d.slice(0,2)+') '+d.slice(2):'('+d.slice(0,2)+') '+d.slice(2,d.length===11?7:6)+'-'+d.slice(d.length===11?7:6)});document.querySelectorAll('.qc-feature-tile').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true}));update();})();
(()=>{const fine=matchMedia('(hover:hover) and (pointer:fine)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');if(!fine.matches)return;const selector='main .button,#solucoes .qc-bento-card a.text-link,.site-header a[href="#contato"],.site-header .menu-toggle,#contato .qc-wizard-back,.qc-preview-expand,#skip-intro';document.querySelectorAll(selector).forEach(el=>{let raf=0,x=50,y=50;el.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType==='touch')return;const r=el.getBoundingClientRect();x=(e.clientX-r.left)/Math.max(r.width,1)*100;y=(e.clientY-r.top)/Math.max(r.height,1)*100;if(!raf)raf=requestAnimationFrame(()=>{raf=0;el.style.setProperty('--qc-light-x',x.toFixed(1)+'%');el.style.setProperty('--qc-light-y',y.toFixed(1)+'%')})},{passive:true});el.addEventListener('pointerleave',()=>{if(raf)cancelAnimationFrame(raf);raf=0;el.style.removeProperty('--qc-light-x');el.style.removeProperty('--qc-light-y')})})})();
(() => {
  const header = document.querySelector('.qc-shared-header');
  if (!header) return;
  const groups = [...header.querySelectorAll('.qc-nav-group')];
  const toggle = header.querySelector('.qc-menu-toggle');
  const mobile = header.querySelector('.qc-mobile-nav');
  const desktop = matchMedia('(min-width: 1025px)');
  function setGroup(group, open) {
    group.classList.toggle('open', open);
    group.querySelector('button').setAttribute('aria-expanded', String(open));
  }
  function closeGroups(except) { groups.forEach(g => { if (g !== except) setGroup(g, false); }); }
  function setMobile(open) {
    mobile.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Fechar' : 'Menu';
    if (!open) mobile.querySelectorAll('details').forEach(d => { d.open = false; });
  }
  groups.forEach(group => {
    const button = group.querySelector('button');
    button.addEventListener('click', () => {
      const open = !group.classList.contains('open');
      closeGroups(group); setGroup(group, open);
    });
    group.addEventListener('focusout', event => {
      if (!group.contains(event.relatedTarget)) setGroup(group, false);
    });
    group.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setGroup(group,false)));
  });
  toggle.addEventListener('click', () => setMobile(!mobile.classList.contains('open')));
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMobile(false)));
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) { closeGroups(); setMobile(false); }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (mobile.classList.contains('open')) { setMobile(false); toggle.focus(); }
    const open = groups.find(g => g.classList.contains('open'));
    if (open) { setGroup(open,false); open.querySelector('button').focus(); }
  });
  desktop.addEventListener('change', () => { closeGroups(); setMobile(false); });
})();

// Controle de movimento da faixa de clientes.
(() => {
  const carousel = document.querySelector('.home-logo-carousel');
  if (!carousel) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function updateMotion() {
    carousel.classList.toggle('is-animated', !reducedMotion.matches);
  }


  reducedMotion.addEventListener('change', updateMotion);
  updateMotion();
})();

(() => {
  const section = document.getElementById('solucoes');
  const deck = section?.querySelector('.home-solutions');
  if (!deck) return;
  const heading = section.querySelector('.qc-sol-heading');
  const cards = [...deck.querySelectorAll('.qc-bento-card')];
  const progress = heading.querySelector('.qc-drawer-progress');
  const mode = matchMedia('(min-width: 901px) and (min-height: 600px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  let measureFrame = 0;
  let positions = [];
  let active = -1;

  cards.forEach((card, index) => card.style.setProperty('--drawer-index', index));

  function render() {
    frame = 0;
    if (!section.classList.contains('is-drawer-stack')) return;
    const top = deck.getBoundingClientRect().top;
    let index = 0;
    cards.forEach((card, i) => {
      const anchor = parseFloat(getComputedStyle(card).top);
      if (top + positions[i] <= anchor + 1) index = i;
    });
    if (index === active) return;
    active = index;
    progress.firstElementChild.textContent = [index + 1, cards.length].map(n => String(n).padStart(2, '0')).join(' / ');
    progress.style.setProperty('--drawer-progress', ((index + 1) / cards.length * 100) + '%');
  }

  function queue() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    measureFrame = 0;
    section.classList.remove('is-drawer-stack');
    deck.style.removeProperty('--drawer-card-height');
    if (!mode.matches) return;
    const maxHeight = Math.max(...cards.map(card => card.offsetHeight));
    const top = parseFloat(getComputedStyle(section.querySelector('.qc-solutions-layout')).getPropertyValue('--drawer-top'));
    const step = parseFloat(getComputedStyle(section.querySelector('.qc-solutions-layout')).getPropertyValue('--drawer-step'));
    if (Math.max(maxHeight + step * (cards.length - 1), heading.offsetHeight) + top + 50 > innerHeight) return;
    deck.style.setProperty('--drawer-card-height', maxHeight + 'px');
    section.classList.add('is-drawer-stack');
    const gap = parseFloat(getComputedStyle(deck).rowGap);
    let offset = 0;
    positions = cards.map(card => {
      const position = offset;
      offset += card.offsetHeight + gap;
      return position;
    });
    active = -1;
    queue();
  }

  function queueMeasure() {
    cancelAnimationFrame(measureFrame);
    measureFrame = requestAnimationFrame(measure);
  }

  // Keyboard navigation brings each link to its own reading position in the stack.
  deck.addEventListener('focusin', event => {
    const card = event.target.closest('.qc-bento-card');
    if (!card || !event.target.matches(':focus-visible') || !section.classList.contains('is-drawer-stack')) return;
    const index = cards.indexOf(card);
    const anchor = parseFloat(getComputedStyle(card).top);
    const target = scrollY + deck.getBoundingClientRect().top + positions[index] - anchor;
    window.scrollTo({top: target, behavior: 'instant'});
  });

  mode.addEventListener('change', queueMeasure);
  window.addEventListener('resize', queueMeasure, {passive: true});
  window.addEventListener('scroll', queue, {passive: true});
  document.fonts?.ready.then(queueMeasure);
  measure();
})();
