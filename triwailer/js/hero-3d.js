(()=>{
'use strict';
const c=window.HERO_CONFIG, hero=document.querySelector('.hero'), bg=hero.querySelector('.plane--background'), bride=hero.querySelector('.plane--bride'), foreground=hero.querySelector('.plane--foreground');
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(hover:hover) and (pointer:fine)'), narrow=matchMedia('(max-width:819px)');
const compact=matchMedia('(max-width:819px) and (pointer:coarse)');let scrolling=false,scrollTimer=0;
const photo=hero.querySelector('.scene-entry');
const params=new URLSearchParams(location.search);
if(params.has('preview')||params.get('clean')==='1'||location.hash==='#clean')document.body.classList.add('hero-preview-only');
let w=0,h=0,visible=true,frame=0,last=0,clock=0,hasPointer=false,targetX=0,targetY=0,x=0,y=0,layoutKey='';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function layout(){
  w=hero.clientWidth;h=narrow.matches?((compact.matches?photo?.clientHeight:hero.querySelector('.hero-scene')?.clientHeight)||hero.clientHeight):hero.clientHeight;
  if(!w||!h)return;
  const key=w+'|'+h+'|'+narrow.matches+'|'+compact.matches;if(key===layoutKey)return;layoutKey=key;
  const bw=Math.max(w,h*c.aspect)*c.background.overscan,bh=bw/c.aspect;
  Object.assign(bg.style,{width:`${bw}px`,height:`${bh}px`,left:`${(w-bw)/2}px`,top:`${(h-bh)/2}px`});
  const mobile=narrow.matches, sh=h*(mobile?.98:c.bride.height), sw=sh*c.aspect;
  const anchor=mobile?.56:.765;
  const left=Math.max(w-sw+(mobile?15:42),w*anchor-sw*c.bride.faceX) - (mobile?0:Math.min(c.bride.offsetLeftMax,w*c.bride.offsetLeftRatio));
  const top=h-sh+(mobile?0:h*.035);
  Object.assign(bride.style,{width:`${sw}px`,height:`${sh}px`,left:`${left}px`,top:`${top}px`});
  const fw=Math.max(w,h*c.aspect)*c.foreground.overscan,fh=fw/c.aspect;
  Object.assign(foreground.style,{width:`${fw}px`,height:`${fh}px`,left:`${(w-fw)/2}px`,top:`${(h-fh)/2}px`});
  draw();
}
function draw(){
  const mobile=narrow.matches, factor=clamp(w/1440,.65,1.25), fx=factor*(mobile?c.mobile.x:1), fy=factor*(mobile?c.mobile.y:1);
  const shift=(el,plane)=>{const dx=(-x*plane.x*fx).toFixed(3),dy=(-y*plane.y*fy).toFixed(3);el.style.transform=compact.matches?`translate(${dx}px,${dy}px)`:`translate3d(${dx}px,${dy}px,0)`};
  shift(bg,c.background);shift(bride,c.bride);shift(foreground,c.foreground);
  hero.style.setProperty('--hero-px',`${x*9}px`);hero.style.setProperty('--hero-py',`${y*5}px`);
}
function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
function start(){if(!frame&&visible&&!document.hidden&&!reduced.matches&&!scrolling&&!document.documentElement.classList.contains('tw-intro-running'))frame=requestAnimationFrame(tick);}
function tick(now){frame=0;if(narrow.matches&&!fine.matches&&last&&now-last<31){start();return;}const dt=last?clamp((now-last)/1000,0,.05):1/60;last=now;clock+=dt;
  const auto=!fine.matches, idle=auto?(narrow.matches?.48:.72):c.idleAmplitude;
  const tx=hasPointer?targetX:(auto?Math.sin(clock*c.idleSpeed)*idle:0),ty=hasPointer?targetY:(auto?Math.sin(clock*c.idleSpeed*.73+.8)*idle*.5:0);
  const a=1-Math.exp(-c.smoothing*dt);x+=(tx-x)*a;y+=(ty-y)*a;draw();
  if(!auto&&Math.abs(x-tx)<.0005&&Math.abs(y-ty)<.0005){last=0;return;}start();
}
function reset(){hasPointer=false;targetX=targetY=0;start();}
hero.addEventListener('pointermove',e=>{if(!fine.matches||reduced.matches||e.pointerType==='touch'||document.documentElement.classList.contains('tw-intro-running'))return;const r=hero.getBoundingClientRect();hasPointer=true;targetX=clamp(2*(e.clientX-r.left)/r.width-1,-1,1);targetY=clamp(2*(e.clientY-r.top)/r.height-1,-1,1);start();},{passive:true});
hero.addEventListener('pointerleave',reset);hero.addEventListener('pointercancel',reset);window.addEventListener('blur',reset);
const sync=()=>{if(reduced.matches){stop();hasPointer=false;targetX=targetY=x=y=0;draw()}else start()};
reduced.addEventListener('change',sync);fine.addEventListener('change',()=>{reset();sync()});narrow.addEventListener('change',layout);
if('ResizeObserver'in window){const ro=new ResizeObserver(layout);ro.observe(hero);ro.observe(hero.querySelector('.hero-scene'));if(photo)ro.observe(photo);}else window.addEventListener('resize',layout);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;hero.classList.toggle('is-offscreen',!visible);if(visible)start();else{reset();stop()}}).observe(hero);
addEventListener('scroll',()=>{if(!compact.matches||!visible)return;scrolling=true;stop();document.documentElement.classList.add('tw-touch-scrolling');clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{scrolling=false;document.documentElement.classList.remove('tw-touch-scrolling');start();},140);},{passive:true});
compact.addEventListener('change',()=>{layout();if(!compact.matches){clearTimeout(scrollTimer);scrolling=false;document.documentElement.classList.remove('tw-touch-scrolling');start();}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()});
document.addEventListener('trier:intro-layout',layout);
document.addEventListener('trier:intro-end',()=>{hasPointer=false;targetX=targetY=x=y=0;last=0;draw();start();});
layout();sync();
})();
