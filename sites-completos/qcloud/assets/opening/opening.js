
(()=>{'use strict';
const root=document.documentElement,overlay=document.getElementById('qc-opening');
if(!overlay||!root.classList.contains('qc-opening-active'))return;
const mark=overlay.querySelector('.qco-mark'),svg=mark.querySelector('svg'),fill=svg.querySelector('.qco-fill'),outline=svg.querySelector('.qco-outline'),canvas=overlay.querySelector('canvas'),skip=overlay.querySelector('button'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const mode=root.dataset.qcOpening||overlay.dataset.mode;
let raf=0,zoomRaf=0,finished=false,timers=[],animations=[],cleanup=[];
function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t}
function animate(el,frames,opts){const a=el.animate(frames,{fill:'forwards',...opts});animations.push(a);return a}

function end(revealed=false){
 if(finished)return;finished=true;cancelAnimationFrame(raf);cancelAnimationFrame(zoomRaf);timers.forEach(clearTimeout);cleanup.forEach(f=>f());
 // Never reset the mark scale or bring the filled logo back after the reveal.
 if(revealed||reduce.matches){root.classList.remove('qc-opening-active');overlay.remove();return}
 overlay.style.display='flex';overlay.classList.add('qco-exit');overlay.inert=true;root.classList.remove('qc-opening-active');
 setTimeout(()=>{animations.forEach(a=>{try{a.cancel()}catch{}});overlay.remove()},620);
}
const cancel=()=>end(false),onKey=e=>{if(e.key==='Escape')cancel()},onReduce=e=>{if(e.matches)end(true)};
skip.addEventListener('click',cancel);document.addEventListener('keydown',onKey);reduce.addEventListener('change',onReduce);cleanup.push(()=>document.removeEventListener('keydown',onKey),()=>reduce.removeEventListener('change',onReduce));
window.addEventListener('pagehide',()=>end(true),{once:true});
if(reduce.matches||!mark.animate){end(true);return}
function finishAt(ms){
 later(async()=>{
  const banner=document.querySelector('.qc-enterprise-art img');
  if(banner && !banner.complete && banner.decode){await Promise.race([banner.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,900))]);}
  if(finished)return;
  fill.style.opacity='1';outline.style.opacity='0';canvas.style.opacity='0';
  animations.forEach(a=>{try{a.cancel()}catch{}});animations=[];
  svg.querySelectorAll('.qco-trace-layer').forEach(el=>el.remove());
  overlay.classList.add('qco-revealing');
  const veil=overlay.querySelector('.qco-veil'),hole=veil.querySelector('.qco-aperture');
  // This is the interior of the cloud symbol, not a screenshot or a duplicate page.
  // Keep the exact approved vector visible around the aperture at the beginning.
  const ax=1040,ay=670,duration=1250,started=performance.now();
  let geometry;
  function measure(){
   mark.style.transform='scale(.92)';
   const m=mark.getBoundingClientRect(),o=overlay.getBoundingClientRect();
   const w=o.width,h=o.height,k=m.width/2048,cx=m.left-o.left+ax*k,cy=m.top-o.top+ay*k;
   veil.setAttribute('viewBox','0 0 '+w+' '+h);
   // A conservative circle fully inside the cloud aperture guarantees all four corners are revealed.
   const corner=Math.max(Math.hypot(cx,cy),Math.hypot(w-cx,cy),Math.hypot(cx,h-cy),Math.hypot(w-cx,h-cy));
   geometry={k,cx,cy,target:Math.max(8,corner/(k*235)*1.18)};
  }
  measure();
  const ease=t=>t*t*(3-2*t),clamp=t=>Math.min(1,Math.max(0,t));
  function frame(now){
   if(finished)return;
   const t=clamp((now-started)/duration),e=ease(t),g=geometry;
   // Logarithmic scale progression gives a single, cinematic forward camera move.
   const zoom=Math.exp(Math.log(g.target)*e),s=g.k*zoom;
   hole.setAttribute('transform','translate('+g.cx+' '+g.cy+') scale('+s+') translate('+(-ax)+' '+(-ay)+')');
   hole.setAttribute('opacity',String(ease(clamp(t/.20))));
   mark.style.transform='scale('+(.92*zoom)+')';
   mark.style.opacity=String(1-ease(clamp((t-.17)/.42)));
   if(t<1)zoomRaf=requestAnimationFrame(frame);
   else end(true);
  }
  zoomRaf=requestAnimationFrame(frame);
  // On orientation changes, exit cleanly rather than jump backwards.
  window.addEventListener('resize',cancel,{once:true});cleanup.push(()=>window.removeEventListener('resize',cancel));
 },ms);
}
function draw(){
 const original=[...fill.querySelectorAll('path')];const ns='http://www.w3.org/2000/svg';
 for(const p of original){
  for(const d of p.getAttribute('d').match(/M[^M]+/g)||[]){
   const trace=document.createElementNS(ns,'path');trace.setAttribute('d',d);trace.setAttribute('stroke',p.getAttribute('fill'));outline.append(trace);
   const box=trace.getBBox(),len=trace.getTotalLength();
   if(!len)continue;
   trace.style.strokeDasharray=String(len);trace.style.strokeDashoffset=String(len);
   const text=box.y>1500,delay=text?820:70+Math.min(360,box.x*.12);
   animate(trace,[{strokeDashoffset:len},{strokeDashoffset:0}],{duration:text?480:980,delay,easing:'cubic-bezier(.35,0,.2,1)'});
  }
 }
 outline.style.opacity='1';
 animate(fill,[{opacity:0},{opacity:1}],{duration:580,delay:840,easing:'ease-out'});
 animate(outline,[{opacity:1},{opacity:0}],{duration:420,delay:1320,easing:'ease-out'});
 finishAt(1760);
}
function particles(){
 const ctx=canvas.getContext('2d',{alpha:true}),sample=document.createElement('canvas');sample.width=440;sample.height=408;const sc=sample.getContext('2d',{willReadFrequently:true});
 if(!ctx||!sc||typeof Path2D==='undefined'){draw();return}
 sc.scale(440/2048,408/1901);
 for(const p of fill.querySelectorAll('path')){sc.fillStyle=p.getAttribute('fill');sc.fill(new Path2D(p.getAttribute('d')),'evenodd')}
 const data=sc.getImageData(0,0,440,408).data;
 let seed=1369;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const candidates=[];for(let y=1;y<408;y+=2)for(let x=1;x<440;x+=2){const k=(y*440+x)*4;if(data[k+3]>180)candidates.push([x/440,y/408,data[k]>160?1:0])}
 if(!candidates.length){draw();return}
 const mobile=innerWidth<650,n=Math.min(candidates.length,mobile?3300:7000),points=[];
 for(let i=0;i<n;i++){const j=Math.floor(rnd()*candidates.length),p=candidates[j];candidates[j]=candidates[candidates.length-1];candidates.pop();const angle=rnd()*Math.PI*2,dist=.25+rnd()*1.05;points.push({x:p[0],y:p[1],white:p[2],dx:Math.cos(angle)*dist,dy:Math.sin(angle)*dist,delay:rnd()*.22+(p[1]>.8?.13:0),r:.5+rnd()*1.3,phase:rnd()*6.28})}
 let w=0,h=0,dpr=1,bounds;
 function resize(){w=overlay.clientWidth;h=overlay.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const a=mark.getBoundingClientRect(),b=overlay.getBoundingClientRect();bounds={x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}}
 resize();window.addEventListener('resize',resize,{passive:true});cleanup.push(()=>window.removeEventListener('resize',resize));
 canvas.style.opacity='1';let start=performance.now();const duration=1620;
 function frame(now){
  if(finished)return;const t=Math.min(1,(now-start)/duration);
  ctx.clearRect(0,0,w,h);
  for(let c=0;c<2;c++){ctx.fillStyle=c?'#f5feff':'#02ddfe';ctx.beginPath();for(const p of points){if(p.white!==c)continue;
   const local=Math.max(0,Math.min(1,(t-p.delay)/(1-p.delay))),ease=1-Math.pow(1-local,3),remain=1-ease;
   const x=bounds.x+bounds.w*(p.x+p.dx*remain)+Math.sin(p.phase+t*7)*remain*8,y=bounds.y+bounds.h*(p.y+p.dy*remain)+Math.cos(p.phase+t*6)*remain*8;
   const r=p.r*(mobile?.72:1)*(.7+.3*ease);ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2);
  }ctx.globalAlpha=.35+.65*t;ctx.fill()}
  ctx.globalAlpha=1;
  if(t<1)raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);
 animate(fill,[{opacity:0},{opacity:1}],{duration:440,delay:1390,easing:'ease-out'});
 animate(canvas,[{opacity:1},{opacity:0}],{duration:400,delay:1500,easing:'ease-out'});
 finishAt(1930);
}

/* Light Trace — original vector contours. */
function lightTrace(){
 const ns='http://www.w3.org/2000/svg',make=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
 const layer=make('g',{'class':'qco-trace-layer'});svg.append(layer);
 const curves=[];
 for(const p of fill.querySelectorAll('path')){
  for(const d of p.getAttribute('d').match(/M[^M]+/g)||[]){
   const group=make('g',{}),color=p.getAttribute('fill');
   const wire=make('path',{d,fill:'none',stroke:color,'stroke-width':9,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.72});
   const pulse=make('path',{d,fill:'none',stroke:color,'stroke-width':23,'stroke-linecap':'round','class':'qco-trace-pulse'});
   const head=make('circle',{r:12,fill:'#ffffff','class':'qco-trace-head'});
   group.append(wire,pulse,head);layer.append(group);
   const len=wire.getTotalLength(),box=wire.getBBox();
   if(!len){group.remove();continue}
   const word=box.y>1500,delay=word?720:Math.max(0,box.x*.12);
   wire.style.strokeDasharray=String(len);wire.style.strokeDashoffset=String(len);
   pulse.style.strokeDasharray=(len*.11)+' '+(len*1.89);pulse.style.strokeDashoffset=String(len*.11);
   pulse.style.opacity='0';head.style.opacity='0';
   curves.push({wire,pulse,head,len,delay,duration:word?570:1050});
  }
 }
 const start=performance.now(),clamp=t=>Math.max(0,Math.min(1,t));
 function frame(now){
  if(finished)return;
  const elapsed=now-start;
  for(const c of curves){
   const t=clamp((elapsed-c.delay)/c.duration),e=t*t*(3-2*t);
   c.wire.style.strokeDashoffset=String(c.len*(1-e));
   const at=c.len*e,pt=c.wire.getPointAtLength(at);
   c.pulse.style.strokeDashoffset=String(c.len*.11-at);
   c.head.setAttribute('cx',pt.x);c.head.setAttribute('cy',pt.y);
   const opacity=t===0||t===1?0:Math.min(1,t*12,(1-t)*9);
   c.pulse.style.opacity=String(opacity);c.head.style.opacity=String(opacity);
  }
  if(elapsed<1740)raf=requestAnimationFrame(frame);
 }
 raf=requestAnimationFrame(frame);
 animate(fill,[{opacity:0},{opacity:1}],{duration:690,delay:920,easing:'ease-in-out'});
 animate(layer,[{opacity:1},{opacity:0}],{duration:380,delay:1380,easing:'ease-out'});
 finishAt(1780);
}
try{if(mode==='particles')particles();else lightTrace()}catch(e){console.warn('QCloud opening:',e);end(false)}
// Local and head watchdogs ensure no animation can block the site.
later(()=>end(false),4800);
})();
