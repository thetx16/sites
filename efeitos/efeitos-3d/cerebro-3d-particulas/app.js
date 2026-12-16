"use strict";
const $=id=>document.getElementById(id),fmt=x=>Math.round(x).toLocaleString('pt-BR');
const rad=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrap=x=>(x%360+540)%360-180;
const compact=matchMedia('(max-width:785px),(max-aspect-ratio:4/5)'),wideShort=matchMedia('(max-height:645px) and (orientation:landscape)');
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),touch=matchMedia('(pointer:coarse)');
let canvas=$('brain'),data,draw,soft=false,raf=0,ready=false;
const defaults=Object.freeze({amount:500000,size:50,glow:101,tilt:0,slice:0,track:true});
const views={lateral:[-94,13,defaults.tilt],frente:[0,21,0],superior:[0,90,0],posterior:[180,11,0]};
const viewButtons=[...document.querySelectorAll('[data-view]')],pointers=new Map();
let pose=[...views.lateral],angles=[...pose],zoom=1,mag=1,dx=0,dy=0,mx=0,my=0,
   lx=0,ly=0,spinning=false,pulsing=false,scattered=false,spread=0,cut=0,section=0,
   tick=0,elapsed=0,last=performance.now(),lastCheck=0,frames=0,slow=0,manual=false,dirty=true;
let W,H,pixel,base,offsetY,capacity=500000;
function matrix(yaw,pitch,roll){
 const y=yaw*rad,x=pitch*rad,z=roll*rad,c=Math.cos(y),s=Math.sin(y),a=Math.cos(x),b=Math.sin(x),u=Math.cos(z),v=Math.sin(z);
 return new Float32Array([u*c-v*b*s,v*c+u*b*s,-a*s,-v*a,u*a,b,u*s+v*b*c,v*s-u*b*c,a*c]);
}
function resize(){
 W=canvas.clientWidth;H=canvas.clientHeight;
 const mobile=compact.matches&&!wideShort.matches;
 pixel=Math.min(devicePixelRatio||1,soft?1.15:mobile?1.7:2,Math.sqrt((soft?1450000:3400000)/Math.max(1,W*H)));
 canvas.width=Math.round(W*pixel);canvas.height=Math.round(H*pixel);
 const top=mobile?93:wideShort.matches?31:Math.max(52,.066*H);
 const bottom=mobile?252:wideShort.matches?60:Math.max(94,.122*H);
 offsetY=(bottom-top)*.5;
 const available=mobile?W*.96:Math.min(W-186,W*.82);
 base=Math.max(42,Math.min(available/3.72,(H-top-bottom)/3.73));
 dirty=true;start();
}
function mark(name){viewButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===name)))}
function wheelRot(v){
 spinning=v;$('spin').setAttribute('aria-pressed',String(v));
 $('spin').querySelector('use').setAttribute('href',v?'#i-stop':'#i-spin');
 $('spin').querySelector('span').textContent=v?'Pausar':'Girar';if(v)mark();
 start();
}
function setZoom(z){zoom=clamp(z,.45,2.65);$('value').value=Math.round(zoom*100)+'%';start()}
function turn(key){
 wheelRot(false);mark(key);pose=[...views[key]];$('tilt').value=pose[2];
 dx=dy=0;setZoom(1);values();dirty=true;
}
function setSpread(v){
 scattered=v;$('scatter').querySelector('span').textContent=v?'Reunir':'Dispersar';$('scatter').setAttribute('aria-pressed',String(v));if(v&&cut>0)setCut(0);start();
}
function setPulse(v){pulsing=v;$('pulse').setAttribute('aria-pressed',String(v));if(v)tick=0;start()}
function setCut(val){
 cut=Number(val);$('slice').value=cut;$('section').value=cut;
 $('cut').setAttribute('aria-pressed',String(cut>0));$('cutbar').hidden=!cut||!$('settings').hidden;
 $('sectionVal').value=cut+'%';$('sliceVal').value=cut+'%';paintRange($('slice'));paintRange($('section'));
 if(cut&&scattered)setSpread(false);start();
}
function paintRange(el){el.style.setProperty('--fill',((Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min))*100)+'%')}
function values(){
 for(const key of ['size','glow','tilt','amount']){
  const x=Number($(key).value);$(key+'Val').value=key==='amount'?fmt(x):x+(key==='tilt'?'°':'%');
 }
 for(const key of ['amount','size','glow','slice','tilt','section'])paintRange($(key));$('sliceVal').value=cut+'%';$('sectionVal').value=cut+'%';if(data)$('count').textContent=fmt(+$('amount').value)+' pontos';
 start();
}
function panel(value){
 $('settings').hidden=!value;$('tune').setAttribute('aria-expanded',String(value));$('cutbar').hidden=value||!cut;
}
function reset(all){
 if(all){manual=false;$('amount').value=Math.min(defaults.amount,capacity);$('glow').value=defaults.glow;$('size').value=defaults.size;$('track').checked=defaults.track&&!reduced.matches}
 turn('lateral');setCut(0);setSpread(false);setPulse(false);mx=my=0;dirty=true;
}
function controls(){
 viewButtons.forEach(b=>b.onclick=()=>turn(b.dataset.view));
 $('spin').onclick=()=>wheelRot(!spinning);$('scatter').onclick=()=>setSpread(!scattered);
 $('pulse').onclick=()=>setPulse(!pulsing);$('cut').onclick=()=>{panel(false);setCut(cut?0:50)};
 $('in').onclick=()=>setZoom(zoom*1.15);$('out').onclick=()=>setZoom(zoom/1.15);
 $('reset').onclick=()=>reset(false);$('defaults').onclick=()=>reset(true);
 $('tune').onclick=()=>panel($('settings').hidden);$('closeTune').onclick=()=>panel(false);
 $('help').onclick=()=>{panel(false);$('about').showModal()};
 $('closeInfo').onclick=()=>$('about').close();
 $('about').onclick=e=>{const r=$('about').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('about').close()};
 $('full').hidden=!document.fullscreenEnabled;
 $('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}};
 document.addEventListener('fullscreenchange',()=>{const active=!!document.fullscreenElement;$('full').setAttribute('aria-pressed',String(active));$('full').querySelector('use').setAttribute('href',active?'#i-close':'#i-expand');$('full').title=active?'Sair da tela cheia':'Tela cheia';$('full').setAttribute('aria-label',$('full').title)});
 for(const key of ['amount','size','glow','tilt','track','slice','section'])$(key).oninput=()=>{
   if(key==='amount')manual=true;
   if(key==='tilt'){wheelRot(false);pose[2]=Number($('tilt').value);mark()}
   if(key==='slice'||key==='section')setCut($(key).value);
   values();
 };
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape')panel(false);
  if($('about').open||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return;
  const actions={ArrowLeft:()=>pose[0]-=10,ArrowRight:()=>pose[0]+=10,ArrowUp:()=>pose[1]+=10,ArrowDown:()=>pose[1]-=10,
   q:()=>pose[2]-=10,e:()=>pose[2]+=10,'+':()=>setZoom(zoom+.1),'=':()=>setZoom(zoom+.1),'-':()=>setZoom(zoom-.1),Home:()=>reset(false)};
  if(actions[e.key]){e.preventDefault();wheelRot(false);mark();actions[e.key]();pose=pose.map(wrap);$('tilt').value=pose[2];values()}
 });
 reduced.addEventListener('change',()=>{$('track').checked=!reduced.matches;wheelRot(false);setPulse(false);start()});
}
function gestures(){
 const cursor=e=>{mx=clamp((e.clientX-W/2)/(base*2),-1,1);my=clamp((H/2-offsetY-e.clientY)/(base*2),-1,1);start()};
 canvas.onpointerdown=e=>{
   panel(false);cursor(e);wheelRot(false);canvas.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,mode:e.button===2||e.button===1?'pan':e.shiftKey?'roll':'rotate'});
 };
 function pan(a,b){dx=clamp(dx+a,-.43*W,.43*W);dy=clamp(dy-b,-.42*H,.42*H)}
 canvas.onpointermove=e=>{
   cursor(e);let prev=pointers.get(e.pointerId);if(!prev)return;
   const tx=e.clientX-prev.x,ty=e.clientY-prev.y;
   if(pointers.size===2){
     const [other]=[...pointers.values()].filter(a=>a!==prev);
     const before=Math.hypot(prev.x-other.x,prev.y-other.y),now=Math.hypot(e.clientX-other.x,e.clientY-other.y);
     if(before>5)setZoom(zoom*now/before);pan(tx*.5,ty*.5);
   }else if(prev.mode==='pan')pan(tx,ty);
   else if(prev.mode==='roll'||e.shiftKey){pose[2]=wrap(pose[2]-tx*.56);mark();$('tilt').value=pose[2];values()}
   else if(tx||ty){pose[0]=wrap(pose[0]+tx*.45);pose[1]=wrap(pose[1]+ty*.45);mark()}
   prev.x=e.clientX;prev.y=e.clientY;
 };
 canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=e=>{pointers.delete(e.pointerId);if(e.pointerType==='touch')mx=my=0};
 canvas.onpointerleave=()=>{if(!pointers.size)mx=my=0};
 canvas.oncontextmenu=e=>e.preventDefault();
 canvas.onwheel=e=>{e.preventDefault();setZoom(zoom*Math.exp(-e.deltaY*(e.deltaMode===1?.028:.00115)))};
 canvas.ondblclick=()=>reset(false);
}
function frame(now){
 raf=0;if(!ready||document.hidden)return;
 const raw=Math.max(0,(now-last)/1000),dt=Math.min(.075,raw);last=now;
 const instant=reduced.matches,blend=instant?1:1-Math.exp(-dt*12);
 if(!instant)elapsed+=dt;
 if(spinning)pose[0]=wrap(pose[0]+dt*13);
 if(pulsing)tick+=dt;
 for(let i=0;i<3;i++)angles[i]+=wrap(pose[i]-angles[i])*blend;
 const track=$('track').checked;lx+=((track?mx:0)-lx)*blend;ly+=((track?my:0)-ly)*blend;mag+=(zoom-mag)*blend;
 spread+=((scattered?1:0)-spread)*(instant?1:1-Math.exp(-dt*5.5));
 section+=(cut-section)*blend;
 if(!manual&&!soft&&!instant&&raw>0&&raw<.45){
   frames++;slow+=raw>.036?1:0;
   if(frames>=45&&elapsed-lastCheck>1.7){
     if(slow/frames>.65&&+$('amount').value>100000){$('amount').value=Math.max(100000,Math.round(Number($('amount').value)*.77/10000)*10000);values()}
     else if(slow===0&&+$('amount').value<capacity){$('amount').value=Math.min(capacity,Number($('amount').value)+20000);values()}
     frames=slow=0;lastCheck=elapsed;
   }
 }
 const n=Number($('amount').value),unit=pixel*base*mag*(1-.29*spread-.085*Math.min(1,section/18));
 const sizeFactor=Math.pow(500000/n,.45)*+$('size').value*.01;
 const s={matrix:matrix(...angles),unit,x:dx*pixel,y:(offsetY+dy+Math.min(1,section/18)*(compact.matches?2:22))*pixel,
   mx:lx,my:ly,clock:elapsed,spread,point:Math.max(1.8,unit*.0178)*sizeFactor,
   light:Number($('glow').value)*.01,cutoff:2.08*(1-section*.02)+1.85*spread,
   pixel:clamp(unit/240,.46,2.3),pulse:pulsing?1.58-((tick%3.35)/3.35)*3.16:8,n};
 try{draw(s)}catch(error){if(!soft){fallback();return}return fail(error)}
 if(dirty){document.querySelector('.poster').hidden=true;dirty=false}
 if(!instant||spinning||pulsing)start();
}
function start(){if(ready&&!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
function fallback(){
 const next=canvas.cloneNode(false);canvas.replaceWith(next);canvas=next;soft=true;
 capacity=touch.matches?120000:200000;if(!manual)$('amount').value=capacity;
 draw=cpu(canvas,data);gestures();resize();values();start()
}
function fail(error){
 ready=false;document.querySelector('.poster').hidden=false;$('count').textContent='Vista estática';
 $('error').textContent='O modelo 3D não carregou. Recarregue a página para tentar novamente.';$('error').hidden=false;console.error(error)
}
async function init(){
 controls();$('amount').value=defaults.amount;$('size').value=defaults.size;$('glow').value=defaults.glow;$('tilt').value=defaults.tilt;$('track').checked=defaults.track&&!reduced.matches;setCut(defaults.slice);values();
 const res=await fetch('cortex.bin');
 if(!res.ok)throw Error('Sem modelo');
 data=unpack(await res.arrayBuffer());
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false,depth:true,powerPreference:'high-performance'});
 try{
   if(!gl)throw Error('Sem WebGL');
   draw=gpu(canvas,gl,data);gestures();
   canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(!soft)fallback()});
   capacity=defaults.amount;if(!manual)$('amount').value=capacity;
 }catch(err){console.warn(err);fallback()}
 ready=true;last=performance.now();values();resize();
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden){cancelAnimationFrame(raf);raf=0}else{last=performance.now();start()}
 });
}
if (!document.documentElement.classList.contains('catalog-cover')) init().catch(fail);
