(()=>{
  const field=document.querySelector('.tf-grid-field'),beam=field?.querySelector('.tf-grid-beam');
  if(!beam)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ambient=field.hasAttribute('data-ambient');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  let bounds,size,cell,raf=0,timer=0,point=null,lastInput=-Infinity,lastPaint=0,origin=performance.now();
  const enabled=()=>!document.hidden&&!reduced.matches&&!document.querySelector('dialog[open]');
  function measure(){bounds=field.getBoundingClientRect();size=beam.offsetWidth;cell=parseFloat(getComputedStyle(field).getPropertyValue('--tf-cell'))||56}
  function paint(x,y){const l=Math.round(x-size/2),t=Math.round(y-size/2);beam.style.transform='translate3d('+l+'px,'+t+'px,0)';beam.style.setProperty('--tf-phase-x',(-l%cell)+'px');beam.style.setProperty('--tf-phase-y',(-t%cell)+'px')}
  function stop(){if(raf)cancelAnimationFrame(raf);clearTimeout(timer);raf=0;timer=0}
  function drift(now){raf=0;if(!enabled()||!ambient||!fine.matches)return;
    if(now-lastPaint>=50){lastPaint=now;const t=(now-origin)/1000;
      const x=bounds.width*(.5+.32*Math.sin(t*.45)),y=bounds.height*(.5+.28*Math.sin(t*.68+1));
      const k=point?Math.max(0,Math.min(1,(now-lastInput-2500)/1100)):1;
      const e=k*k*(3-2*k);paint(point?point.x+(x-point.x)*e:x,point?point.y+(y-point.y)*e:y);
    }raf=requestAnimationFrame(drift)
  }
  function schedule(){if(ambient&&fine.matches&&enabled()){clearTimeout(timer);timer=setTimeout(()=>{if(!raf&&enabled())raf=requestAnimationFrame(drift)},2500)}}
  function flush(){raf=0;if(point&&enabled())paint(point.x,point.y);schedule()}
  function reset(){stop();measure();if(point&&!reduced.matches)paint(point.x,point.y);else paint(bounds.width*.54,bounds.height*.35);if(ambient&&fine.matches&&enabled())raf=requestAnimationFrame(drift)}
  window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!enabled())return;point={x:e.clientX-bounds.left,y:e.clientY-bounds.top};lastInput=performance.now();stop();raf=requestAnimationFrame(flush)},{capture:true,passive:true});
  window.addEventListener('resize',reset,{passive:true});reduced.addEventListener('change',reset);fine.addEventListener('change',reset);document.addEventListener('visibilitychange',()=>document.hidden?stop():reset());reset()
})();