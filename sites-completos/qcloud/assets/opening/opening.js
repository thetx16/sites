
(()=>{'use strict';
const root=document.documentElement,overlay=document.getElementById('qc-opening');
if(!overlay||!root.classList.contains('qc-opening-active'))return;
const mark=overlay.querySelector('.qco-mark'),svg=mark.querySelector('svg'),fill=svg.querySelector('.qco-fill'),outline=svg.querySelector('.qco-outline'),canvas=overlay.querySelector('canvas'),sweep=overlay.querySelector('.qco-sweep'),skip=overlay.querySelector('button'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const mode=root.dataset.qcOpening||overlay.dataset.mode;
let raf=0,finished=false,timers=[],animations=[],cleanup=[];
function later(fn,ms){const t=setTimeout(fn,ms);timers.push(t);return t}
function animate(el,frames,opts){const a=el.animate(frames,{fill:'forwards',...opts});animations.push(a);return a}
function end(glint=false){
 if(finished)return;finished=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);animations.forEach(a=>{try{a.cancel()}catch{}});cleanup.forEach(f=>f());
 // Set final logo before fade, so canceled animations cannot flash blank.
 fill.style.opacity='1';outline.style.opacity='0';canvas.style.opacity='0';mark.style.transform='scale(1.08)';sweep.style.opacity='0';
 if(glint&&!reduce.matches){const light=document.createElement('div');light.className='qco-site-glint';light.setAttribute('aria-hidden','true');document.body.append(light);setTimeout(()=>light.remove(),1050)}
 overlay.classList.add('qco-exit');overlay.inert=true;
 root.classList.remove('qc-opening-active');
 // Keep fade visible without keeping focus or blocking interaction.
 overlay.style.display='flex';setTimeout(()=>overlay.remove(),620);
}
const cancel=()=>end(false),onKey=e=>{if(e.key==='Escape')cancel()},onReduce=e=>{if(e.matches)cancel()};
skip.addEventListener('click',cancel);document.addEventListener('keydown',onKey);reduce.addEventListener('change',onReduce);cleanup.push(()=>document.removeEventListener('keydown',onKey),()=>reduce.removeEventListener('change',onReduce));
window.addEventListener('pagehide',cancel,{once:true});cleanup.push(()=>window.removeEventListener('pagehide',cancel));
if(reduce.matches||!mark.animate){end();return}
function finishAt(ms){
 later(()=>{fill.style.opacity='1';outline.style.opacity='0';canvas.style.opacity='0';
 animate(mark,[{transform:'scale(.92)'},{transform:'scale(1.11)'}],{duration:530,easing:'cubic-bezier(.22,.78,.2,1)'});
 animate(sweep,[{transform:'translateX(-85%) rotate(-22deg)',opacity:0},{opacity:.8,offset:.47},{transform:'translateX(85%) rotate(-22deg)',opacity:0}],{duration:670,easing:'ease-in-out'});
 later(()=>end(true),590);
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
 const ctx=canvas.getContext('2d',{alpha:true}),sample=document.createElement('canvas');sample.width=340;sample.height=316;const sc=sample.getContext('2d',{willReadFrequently:true});
 if(!ctx||!sc||typeof Path2D==='undefined'){draw();return}
 sc.scale(340/2048,316/1901);
 for(const p of fill.querySelectorAll('path')){sc.fillStyle=p.getAttribute('fill');sc.fill(new Path2D(p.getAttribute('d')),'evenodd')}
 const data=sc.getImageData(0,0,340,316).data;
 let seed=1369;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const candidates=[];for(let y=1;y<316;y+=2)for(let x=1;x<340;x+=2){const k=(y*340+x)*4;if(data[k+3]>180)candidates.push([x/340,y/316,data[k]>160?1:0])}
 if(!candidates.length){draw();return}
 const mobile=innerWidth<650,n=Math.min(candidates.length,mobile?2300:4600),points=[];
 for(let i=0;i<n;i++){const j=Math.floor(rnd()*candidates.length),p=candidates[j];candidates[j]=candidates[candidates.length-1];candidates.pop();const angle=rnd()*Math.PI*2,dist=.2+rnd()*.95;points.push({x:p[0],y:p[1],white:p[2],dx:Math.cos(angle)*dist,dy:Math.sin(angle)*dist,delay:rnd()*.22+(p[1]>.8?.13:0),r:.45+rnd()*1.1,phase:rnd()*6.28})}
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
try{mode==='particles'?particles():draw()}catch(e){console.warn('QCloud opening:',e);end(false)}
// Local and head watchdogs ensure no animation can block the site.
later(()=>end(false),3900);
})();
