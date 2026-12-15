/* C'Alma — image-only microparallax. Native scroll, no extra dependencies. */
(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)');
const selectors='.guide-photo img,.photo-frame img,.kit-photo > img,.moment > img,.awards-photos figure img,.carousel img,.carrossel img,.swiper-slide img,.splide__slide img,[data-carousel] img';
const items=Array.from(new Set(document.querySelectorAll(selectors))).filter(img=>!img.closest('[hidden]')).map(img=>({img,frame:img.parentElement,x:0,y:0,tx:0,ty:0}));
if(!items.length)return;
const visible=new Set();
let raf=0,pointer=null,enabled=false,dirty=true;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function queue(){if(enabled&&!raf&&!document.hidden)raf=requestAnimationFrame(paint)}
function paint(){
 raf=0;if(!enabled||document.hidden)return;
 let moving=false;
 const updates=[];
 for(const item of visible){
  const r=item.frame.getBoundingClientRect();
  const w=item.img.offsetWidth,h=item.img.offsetHeight;
  if(!w||!h||!r.width||!r.height)continue;
  const maxX=Math.min(6,w*.014),maxY=Math.min(fine.matches?8:4,h*.014);
  const scroll=clamp((innerHeight/2-(r.top+r.height/2))/(innerHeight/2+r.height/2),-1,1);
  let px=0,py=0;
  if(fine.matches&&pointer&&pointer.x>=r.left&&pointer.x<=r.right&&pointer.y>=r.top&&pointer.y<=r.bottom){
   px=(pointer.x-r.left)/r.width*2-1;py=(pointer.y-r.top)/r.height*2-1;
  }
  item.tx=px*maxX;
  item.ty=clamp(scroll*maxY*.68+py*maxY*.32,-maxY,maxY);
  item.x+=(item.tx-item.x)*.16;item.y+=(item.ty-item.y)*.16;
  if(Math.abs(item.tx-item.x)<.035)item.x=item.tx;else moving=true;
  if(Math.abs(item.ty-item.y)<.035)item.y=item.ty;else moving=true;
  updates.push(item);
 }
 for(const i of updates){i.img.style.setProperty('--calma-px',i.x.toFixed(2)+'px');i.img.style.setProperty('--calma-py',i.y.toFixed(2)+'px')}
 if(moving)queue();
}
function resetItem(i){i.x=i.y=i.tx=i.ty=0;i.img.style.removeProperty('--calma-px');i.img.style.removeProperty('--calma-py')}
const observer='IntersectionObserver'in window?new IntersectionObserver(entries=>{for(const e of entries){const i=items.find(a=>a.frame===e.target);if(!i)continue;if(e.isIntersecting)visible.add(i);else{visible.delete(i);if(enabled)resetItem(i)}}queue()},{rootMargin:'80px'}):null;
function setup(){enabled=!reduced.matches&&fine.matches;pointer=null;for(const i of items){i.img.classList.toggle('calma-micro-image',enabled);i.frame.classList.toggle('calma-micro-frame',enabled);resetItem(i);if(!observer)visible.add(i)}if(enabled)queue();else if(raf){cancelAnimationFrame(raf);raf=0}}
if(observer)items.forEach(i=>observer.observe(i.frame));
document.addEventListener('pointermove',e=>{if(!fine.matches||e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};queue()},{passive:true});
document.documentElement.addEventListener('pointerleave',()=>{pointer=null;queue()},{passive:true});
window.addEventListener('scroll',queue,{passive:true});
window.addEventListener('resize',queue,{passive:true});
window.addEventListener('blur',()=>{pointer=null;queue()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)queue()});
reduced.addEventListener('change',setup);
fine.addEventListener('change',setup);
setup();
})();
