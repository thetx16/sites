/* TF cards-holofote, adapted to warm gold; shared pointer across visible cards.
 * Event-driven, capped ~30 fps, no ambient animation loop.
 */
(()=>{
 const motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 const selectors=['.conditions li','.hero-offer','.guide-links a','.authority-strip','.kit-layout','.kit-meaning > div','.kit-meaning blockquote','.customization','.craft','.craft-steps li','.awards','.medal-list li','.awards-photos figure','.press-item','.moment','.delivery','.delivery-steps li','.faq details','.closing'];
 const cards=[...new Set(document.querySelectorAll(selectors.join(',')))].filter(el=>!el.closest('[hidden]'));
 cards.forEach(el=>el.classList.add('tf-spot'));
 const visible=new Set();
 const previous=new Set();
 let pointer=null,raf=0,lastPaint=0;
 const clear=el=>{el.style.removeProperty('--mx');el.style.removeProperty('--my')};
 function reset(){pointer=null;if(raf)cancelAnimationFrame(raf);raf=0;previous.forEach(clear);previous.clear()}
 function paint(now){
  raf=0;if(!pointer||!motion.matches||document.hidden)return;
  if(now-lastPaint<32){raf=requestAnimationFrame(paint);return}
  lastPaint=now;
  const next=new Set();
  const geometry=[...visible].map(el=>[el,el.getBoundingClientRect()]);
  for(const [el,b] of geometry){
   const x=pointer.x-b.left,y=pointer.y-b.top;
   if(x < -300||x > b.width+300||y < -300||y > b.height+300)continue;
   el.style.setProperty('--mx',Math.round(x)+'px');el.style.setProperty('--my',Math.round(y)+'px');next.add(el);
  }
  for(const el of previous)if(!next.has(el))clear(el);
  previous.clear();for(const el of next)previous.add(el);
 }
 function queue(){if(!raf&&pointer&&motion.matches&&!document.hidden)raf=requestAnimationFrame(paint)}
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visible.add(e.target);else{visible.delete(e.target);previous.delete(e.target);clear(e.target)}}queue()},{rootMargin:'280px'});
  cards.forEach(el=>io.observe(el));
 }else cards.forEach(el=>visible.add(el));
 document.addEventListener('pointermove',e=>{if(!motion.matches||e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};queue()},{passive:true});
 document.documentElement.addEventListener('pointerleave',reset,{passive:true});
 window.addEventListener('scroll',queue,{passive:true});
 window.addEventListener('resize',queue,{passive:true});
 window.addEventListener('blur',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 if(motion.addEventListener)motion.addEventListener('change',reset);else motion.addListener(reset);
})();
