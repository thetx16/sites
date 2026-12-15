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

/* C'Alma — docked hero spotlight and traveling gold perimeter, A/B shared.
 * Desktop only; native scroll and original hero pin/scale stay untouched. */
(()=>{
 'use strict';
 const hero=document.querySelector('.hero.hero-cinematic');
 if(!hero)return;
 const media=matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 const ns='http://www.w3.org/2000/svg';
 let layer=null,svg=null,paths=[],observer=null,ro=null,frame=0,pointer=null,visible=true,active=false,dirty=true,lastPaint=0,attached=false;
 const style=document.createElement('style');
 style.id='calma-hero-spotlight';
 style.textContent=`
 .calma-hero-light{position:absolute;inset:0;z-index:5;border-radius:inherit;overflow:hidden;pointer-events:none;opacity:0;visibility:hidden;transition:opacity .24s ease,visibility 0s linear .24s;--hx:50%;--hy:50%}
 .calma-hero-light.is-lit{opacity:1;visibility:visible;transition:opacity .24s ease}
 .calma-hero-light .hero-light-glow,.calma-hero-light .hero-light-rim{position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;transition:opacity .2s ease}
 .calma-hero-light.is-hover .hero-light-glow,.calma-hero-light.is-hover .hero-light-rim{opacity:1}
 .calma-hero-light .hero-light-glow{background:radial-gradient(circle 400px at var(--hx) var(--hy),rgba(255,224,170,.18),rgba(233,174,90,.075) 45%,transparent 85%)}
 .calma-hero-light .hero-light-rim{padding:2px;background:radial-gradient(circle 280px at var(--hx) var(--hy),#fff4d8,#e9ba72a6 33%,transparent 82%);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
 .calma-hero-light svg{display:block;position:absolute;inset:0;width:100%;height:100%;overflow:hidden;pointer-events:none}
 .calma-hero-light rect{fill:none;stroke-linecap:round;stroke-linejoin:round}
 .calma-hero-light .hero-light-trail{animation:calma-perimeter-travel 8s linear infinite;animation-play-state:paused}
 .calma-hero-light.is-lit .hero-light-trail{animation-play-state:running}
 @keyframes calma-perimeter-travel{from{stroke-dashoffset:var(--dash-start)}to{stroke-dashoffset:var(--dash-end)}}
 @media(max-width:900px),(hover:none),(pointer:coarse),(prefers-reduced-motion:reduce){.calma-hero-light{display:none!important}.calma-hero-light .hero-light-trail{animation:none!important}}
 `;
 function make(){
  if(layer)return;
  document.head.append(style);
  layer=document.createElement('div');layer.className='calma-hero-light';layer.setAttribute('aria-hidden','true');
  for(const name of ['hero-light-glow','hero-light-rim']){const el=document.createElement('div');el.className=name;layer.append(el)}
  svg=document.createElementNS(ns,'svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.setAttribute('preserveAspectRatio','none');
  function path(color,width,opacity,length,start){const el=document.createElementNS(ns,'rect');el.setAttribute('pathLength','100');el.setAttribute('stroke',color);el.setAttribute('stroke-width',width);el.setAttribute('opacity',opacity);if(length){el.setAttribute('class','hero-light-trail');el.setAttribute('stroke-dasharray',length+' '+(100-length));el.style.setProperty('--dash-start',start+'px');el.style.setProperty('--dash-end',(start-100)+'px');el.setAttribute('stroke-dashoffset',String(start))}svg.append(el);paths.push(el)}
  path('#e8bd7b',1,.32,0,0);
  path('#d69847',5,.12,18,0);
  path('#c58a45',2,.46,18,0);
  path('#e2ae61',2.4,.68,12,-6);
  path('#ffd999',2.7,.88,7,-11);
  path('#fff4d9',2.1,1,2,-16);
  layer.append(svg);hero.append(layer);
 }
 function geometry(){const w=hero.clientWidth,h=hero.clientHeight;if(w<4||h<4)return;
  const radius=parseFloat(getComputedStyle(hero).borderTopLeftRadius)||0;
  svg.setAttribute('viewBox','0 0 '+w+' '+h);
  for(const el of paths){el.setAttribute('x','2.5');el.setAttribute('y','2.5');el.setAttribute('width',String(w-5));el.setAttribute('height',String(h-5));el.setAttribute('rx',String(Math.max(0,radius-2.5)))}
  dirty=false;
 }
 function setActive(next){if(active===next)return;active=next;layer?.classList.toggle('is-lit',next);if(!next)layer?.classList.remove('is-hover');else dirty=true}
 function queue(){if(attached&&!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
 function paint(now){frame=0;if(!attached||!media.matches||document.hidden||!visible){setActive(false);return}
  const rail=window.ScrollTrigger?.getById('calma-hero-scale');
  const docked=!!rail&&rail.progress>=.96;
  setActive(docked);if(!active)return;
  if(dirty)geometry();
  if(!pointer){layer.classList.remove('is-hover');return}
  if(now-lastPaint<30){queue();return}lastPaint=now;
  const b=hero.getBoundingClientRect();const x=(pointer.x-b.left)/b.width,y=(pointer.y-b.top)/b.height;
  const inside=x>=0&&x<=1&&y>=0&&y<=1;
  layer.classList.toggle('is-hover',inside);
  if(inside){layer.style.setProperty('--hx',(x*100).toFixed(2)+'%');layer.style.setProperty('--hy',(y*100).toFixed(2)+'%')}
 }
 function move(e){if(e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};queue()}
 function leave(){pointer=null;layer?.classList.remove('is-hover')}
 function scroll(){queue()}
 function resize(){dirty=true;queue()}
 function visibility(){if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;setActive(false);leave()}else queue()}
 function start(){if(attached||!media.matches)return;make();attached=true;dirty=true;visible=true;
  if('IntersectionObserver'in window){observer=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(!visible)setActive(false);else queue()});observer.observe(hero)}
  if('ResizeObserver'in window){ro=new ResizeObserver(resize);ro.observe(hero)}
  hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerleave',leave,{passive:true});window.addEventListener('scroll',scroll,{passive:true});window.addEventListener('resize',resize,{passive:true});window.addEventListener('blur',leave);document.addEventListener('visibilitychange',visibility);window.ScrollTrigger?.addEventListener('refresh',resize);queue()
 }
 function stop(){if(!attached)return;attached=false;if(frame)cancelAnimationFrame(frame);frame=0;observer?.disconnect();ro?.disconnect();observer=ro=null;
  hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);window.removeEventListener('scroll',scroll);window.removeEventListener('resize',resize);window.removeEventListener('blur',leave);document.removeEventListener('visibilitychange',visibility);window.ScrollTrigger?.removeEventListener('refresh',resize);setActive(false);leave();layer?.remove();style.remove();layer=svg=null;paths=[]
 }
 function setup(){if(media.matches)start();else stop()}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
 media.addEventListener('change',setup);
})();
