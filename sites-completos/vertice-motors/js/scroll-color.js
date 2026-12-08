/* TFBuilder — adapted from Trier Wailer tw-immersive-motion-v8 / desktop canvas v49. */
(()=>{'use strict';
 const root=document.documentElement,main=document.querySelector('#conteudo'),reduce=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:819px) and (pointer:coarse)');
 if(!main)return;
 const bands=[...main.querySelectorAll('.theme-transition')];if(bands.length!==2)return;
 const layer=document.createElement('div'),paper=document.createElement('span');layer.className='vm-scroll-canvas';layer.setAttribute('aria-hidden','true');layer.append(paper);document.body.prepend(layer);
 let frame=0,dirty=true,geometry=[],stableWidth=0,stableHeight=0,weight=null,lastTime=0,lastPaper=-1,light=null;
 const clamp=n=>Math.max(0,Math.min(1,n));
 function measure(){const w=root.clientWidth;if(stableWidth!==w||!stableHeight||!compact.matches){stableWidth=w;stableHeight=innerHeight;}const y=scrollY,range=Math.min(stableHeight*(compact.matches?.58:.66),compact.matches?520:660);
  const starts=bands.map(el=>{const b=el.getBoundingClientRect();return b.top+y+b.height*.5;});
  geometry=starts.map((top,i)=>({top,span:Math.min(range,Math.max(80,Math.abs(starts[1]-starts[0])*.48)),value:i===0?1:0}));dirty=false;}
 function paint(now){frame=0;if(reduce.matches||document.hidden)return;if(dirty||!geometry.length)measure();
  const mid=Math.max(0,scrollY)+stableHeight*.5;let target=0;
  for(const {top,span,value} of geometry){if(mid<top-span)break;let t=clamp((mid-top+span)/(2*span));t=t*t*(3-2*t);target+=(value-target)*t;}
  if(compact.matches||weight===null||!lastTime||now-lastTime>300)weight=target;
  else weight+=(target-weight)*(1-Math.exp(-Math.max(1,now-lastTime)/65));lastTime=now;
  const pending=Math.abs(target-weight)>=.0008;if(!pending)weight=target;
  const alpha=Math.round(clamp(weight)*1000)/1000;if(alpha!==lastPaper){paper.style.opacity=String(alpha);lastPaper=alpha;}
  const lum=alpha<=.04045?alpha/12.92:Math.pow((alpha+.055)/1.055,2.4);const prev=light;
  if(light===null)light=lum>=.179;else if(light&&lum<.175)light=false;else if(!light&&lum>.183)light=true;
  if(prev!==light)root.classList.toggle('vm-light-ink',light);
  root.classList.add('vm-canvas-active');if(pending&&!compact.matches)schedule();}
 function schedule(){if(!frame&&!reduce.matches&&!document.hidden)frame=requestAnimationFrame(paint);}
 function invalidate(){dirty=true;schedule();}
 function mode(){cancelAnimationFrame(frame);frame=0;weight=null;lastTime=0;lastPaper=-1;light=null;stableWidth=stableHeight=0;dirty=true;if(reduce.matches){root.classList.remove('vm-canvas-active','vm-light-ink');return;}paint(performance.now());}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{if(!compact.matches||stableWidth!==root.clientWidth)invalidate();},{passive:true});addEventListener('orientationchange',()=>{stableWidth=stableHeight=0;invalidate();},{passive:true});
 addEventListener('pageshow',()=>{weight=null;invalidate();});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else{weight=null;invalidate();}});
 reduce.addEventListener('change',mode);compact.addEventListener('change',mode);document.fonts?.ready.then(invalidate);
 if('ResizeObserver'in window){const ro=new ResizeObserver(invalidate);ro.observe(main);for(const s of main.querySelectorAll(':scope > section'))ro.observe(s);}
 mode();
})();
