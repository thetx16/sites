// Shared violet illumination. Coordinates are measured for every visible card,
// including neighbours; a slow ambient sweep takes over while the mouse rests.
(() => {
  const grid = document.querySelector('#grid');
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let pointer = null, lastInput = -Infinity, raf = 0, lastPaint = 0;
  let origin = 0;
  function paint(x,y) {
    const cards = [...grid.querySelectorAll('.item')];
    const geometry = cards.map(card => [card,card.getBoundingClientRect()]);
    for (const [card,b] of geometry) {
      const nearby = b.bottom > -270 && b.top < innerHeight+270 && b.right > -270 && b.left < innerWidth+270;
      if (!nearby) continue;
      card.style.setProperty('--mx', Math.round(x-b.left)+'px');
      card.style.setProperty('--my', Math.round(y-b.top)+'px');
    }
  }
  function tick(now) {
    raf=0;
    if (!motion.matches || document.hidden) return;
    if (now-lastPaint >= 33) {
      lastPaint=now;
      const bounds=grid.getBoundingClientRect();
      const top=Math.max(bounds.top,0), bottom=Math.min(bounds.bottom,innerHeight);
      if (bottom>top && bounds.width>0) {
        if (pointer && now-lastInput<2500) paint(pointer.x,pointer.y);
        else {
          const t=(now-origin)/1000;
          const x=bounds.left+bounds.width*(0.5+0.43*Math.cos(t*0.48));
          const y=top+(bottom-top)*(0.5+0.40*Math.sin(t*0.73));
          const blend=pointer?Math.min(1,Math.max(0,(now-lastInput-2500)/800)):1;
          paint(pointer?pointer.x+(x-pointer.x)*blend:x,pointer?pointer.y+(y-pointer.y)*blend:y);
        }
      }
    }
    raf=requestAnimationFrame(tick);
  }
  function start(){if(!raf&&motion.matches&&!document.hidden){origin=performance.now();raf=requestAnimationFrame(tick)}}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  grid.addEventListener('pointermove',e=>{
    if(!motion.matches||e.pointerType==='touch')return;
    pointer={x:e.clientX,y:e.clientY};lastInput=performance.now();start();
  },{passive:true});
  motion.addEventListener('change',()=>{stop();for(const card of grid.querySelectorAll('.item')){card.style.removeProperty('--mx');card.style.removeProperty('--my')}pointer=null;start()});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  start();
})();
