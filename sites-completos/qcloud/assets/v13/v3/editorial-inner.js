(()=>{'use strict';const b=document.body;if(!b.classList.contains('qc-internal'))return;const reduce=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),hero=document.querySelector('main>.hero');let raf=0;function draw(){raf=0;const y=Math.max(0,scrollY);b.classList.toggle('qc-nav-scrolled',y>36);if(!hero)return;const m=innerWidth<=819,p=reduce.matches?0:Math.min(1,y/Math.max(1,innerHeight*(m?.75:.72))),e=(1-Math.cos(Math.PI*p))/2;hero.style.setProperty('--qc-inner-scale',1-(m?.078:.158)*e);hero.style.setProperty('--qc-inner-radius',(m?18:28)*e+'px')}function queue(){if(!raf)raf=requestAnimationFrame(draw)}addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});reduce.addEventListener('change',queue);draw();
// Paint the untransformed hero area with the color of the next section.
if (hero && hero.nextElementSibling) {
  const main = hero.parentElement;
  const next = hero.nextElementSibling;
  function syncHeroBackdrop() {
    main.style.setProperty('--qc-hero-height', hero.offsetHeight + 'px');
    main.style.setProperty('--qc-hero-backdrop', getComputedStyle(next).backgroundColor);
  }
  syncHeroBackdrop();
  const heroObserver = new ResizeObserver(syncHeroBackdrop);
  heroObserver.observe(hero);
  addEventListener('resize', syncHeroBackdrop, { passive: true });
}
if(fine.matches){document.querySelectorAll('main .button,main a.text-link,.site-header a[href$="#contato"],.menu-toggle,.qc-wizard-prev').forEach(el=>{el.addEventListener('pointermove',e=>{if(reduce.matches)return;const r=el.getBoundingClientRect();el.style.setProperty('--qc-light-x',(e.clientX-r.left)/Math.max(1,r.width)*100+'%');el.style.setProperty('--qc-light-y',(e.clientY-r.top)/Math.max(1,r.height)*100+'%')},{passive:true});el.addEventListener('pointerleave',()=>{el.style.removeProperty('--qc-light-x');el.style.removeProperty('--qc-light-y')})});document.querySelectorAll('.card,.solution-card,.qc-feature-list>li').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')},{passive:true})})}document.querySelectorAll('form input[type=tel]').forEach(el=>{el.inputMode='tel';el.addEventListener('input',()=>{const d=el.value.replace(/\D/g,'').slice(0,11);el.value=d.length<=2?d:d.length<=6?'('+d.slice(0,2)+') '+d.slice(2):'('+d.slice(0,2)+') '+d.slice(2,d.length===11?7:6)+'-'+d.slice(d.length===11?7:6)})});})();