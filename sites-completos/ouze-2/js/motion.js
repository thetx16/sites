/* V6 — Fastnet reveal rhythm; OUZE scroll stages; Trier canvas; localized CTA/spotlight. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),desktop=matchMedia('(min-width:901px) and (min-height:680px)'),compact=matchMedia('(max-width:900px)'),base='assets/img/';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const scene=$('#rua .scene'),stage=$('#projeto3d .stage'),sceneBtns=$$('.scene-btn'),stageBtns=$$('[data-stage]'),cards=$$('#chapter-grid .chapter-card'),hero=$('.hero'),project=$('#projeto3d'),progress=$('.scroll-progress');
let currentScene=-1,currentStage=-1,sceneToken=0,stageToken=0,sceneManual=null,stageManual=null,frame=0,geometry=null,hidden=document.hidden;
root.classList.add('motion-controls');

function layer(host,name,cls){const im=new Image();im.className=cls;im.alt='';im.setAttribute('aria-hidden','true');im.decoding='async';im.fetchPriority='low';host.append(im);let promise=null;return {el:im,load(){if(!promise){promise=new Promise(resolve=>{im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=base+name;if(im.complete&&im.naturalWidth)resolve(true)})}return promise}}}
const scenes=["rua-dia-v21.webp","rua-desbotada-v21.webp","rua-apagada-v21.webp","rua-acesa-v21.webp"].map(n=>layer(scene,n,'scene-layer'));
const sceneLabels=['A rua · Dia','Menor do que é · Desbotada','Apagada · Noite','Acesa · Noite'];
let shownScene=0,sceneBusy=false,sceneRequested=0;
function syncScene(i){sceneBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#scene-index').textContent=`0${i+1} / 04`;$('#scene-label').textContent=sceneLabels[i];scene.style.setProperty('--progress',(i+1)/4);}
async function advanceScene(){
 if(sceneBusy||sceneRequested===shownScene)return;
 sceneBusy=true;const i=sceneRequested,incoming=scenes[i].el;
 const ok=await scenes[i].load();if(ok){try{await incoming.decode()}catch{}}
 if(!ok||sceneRequested!==i){sceneBusy=false;if(sceneRequested!==i)advanceScene();return;}
 const outgoing=scenes[shownScene].el;
 // Keep the old image opaque while the newly decoded frame fades above it.
 scenes.forEach(l=>{if(l.el!==outgoing&&l.el!==incoming){l.el.classList.remove('is-active');l.el.style.zIndex='1';}});
 outgoing.style.zIndex='1';incoming.style.zIndex='2';scene.append(incoming);
 incoming.classList.remove('is-active');void incoming.offsetWidth;
 syncScene(i);incoming.classList.add('is-active');
 if(!reduce.matches)await new Promise(resolve=>setTimeout(resolve,690));
 shownScene=i;scenes.forEach((l,j)=>{l.el.classList.toggle('is-active',j===i);l.el.style.zIndex='1';});
 sceneBusy=false;advanceScene();
}
function setScene(i){if(i===currentScene)return;currentScene=i;sceneRequested=i;advanceScene();}
sceneBtns.forEach((b,i)=>b.addEventListener('click',()=>{sceneManual={y:scrollY,i};setScene(i);}));
currentScene=0;syncScene(0);
function preloadScenes(){scenes.forEach(l=>l.load());}
if(!('IntersectionObserver'in window))preloadScenes();else{const pre=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){preloadScenes();pre.disconnect();}},{rootMargin:'550px'});pre.observe(scene);}
const steps=$$('.process-step');
function layout(){const box=e=>{const r=e.getBoundingClientRect();return {top:r.top+scrollY,height:r.height,bottom:r.bottom+scrollY}};geometry={project:box(project),scene:box(scene),cards:cards.map(box),steps:steps.map(box),vh:innerHeight,vw:root.clientWidth,total:Math.max(1,root.scrollHeight-innerHeight)};}
const styleCache=new WeakMap();function write(el,key,value){let values=styleCache.get(el);if(!values){values=new Map();styleCache.set(el,values)}if(values.get(key)===value)return;values.set(key,value);el.style.setProperty(key,value)}
function paint(){frame=0;if(hidden)return;if(!geometry)layout();const g=geometry,y=Math.max(0,scrollY),vh=g.vh;progress.style.transform=`scaleX(${clamp(y/g.total)})`;if(reduce.matches)return;
// Section surfaces remain static; no global opacity update.
// Pick the card nearest the visible reading line. Manual choice remains until meaningful scroll.
if(sceneManual&&Math.abs(y-sceneManual.y)>Math.max(80,vh*.12))sceneManual=null;
const line=y+vh*(compact.matches?.68:.5);if(!sceneManual&&line>=g.cards[0].top&&line<=g.cards.at(-1).bottom){let i=g.cards.findIndex(z=>line<=z.bottom);setScene(clamp(i,0,3))}else if(!sceneManual&&line<g.cards[0].top&&line>g.cards[0].top-vh*.5)setScene(0);else if(!sceneManual&&line>g.cards.at(-1).bottom&&line<g.cards.at(-1).bottom+vh*.5)setScene(3);

for(let i=0;i<steps.length;i++){const z=g.steps[i];write(steps[i],'--step-fill',smooth((y+vh*.85-z.top)/Math.max(90,z.height)).toFixed(3))}}
function queue(){if(!frame&&!hidden)frame=requestAnimationFrame(paint)}function invalidate(){geometry=null;queue()}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(!geometry||root.clientWidth!==geometry.vw||Math.abs(innerHeight-geometry.vh)>120||!compact.matches)invalidate();},{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(hidden&&frame){cancelAnimationFrame(frame);frame=0}else if(!hidden)invalidate()});if('ResizeObserver'in window)new ResizeObserver(invalidate).observe($('main'));
let observer=null,countObserver=null;const activeAnimations=new Set(),counterFrames=new Map();const countText=(el,v)=>el.textContent=v.toLocaleString('pt-BR')+el.dataset.suffix;
function stopCounters(){for(const [el,id]of counterFrames){cancelAnimationFrame(id);countText(el,Number(el.dataset.count))}counterFrames.clear()}
function reveal(){if(!('IntersectionObserver'in window)||!Element.prototype.animate)return;
const animate=(el,delay=0,hero=false)=>{if(window.gsap&&window.ScrollTrigger)return;const a=el.animate([{transform:'translateY(8px)'},{transform:'none'}],{duration:hero?520:470,delay,easing:'cubic-bezier(.22,.78,.2,1)',fill:'backwards'});activeAnimations.add(a);a.onfinish=a.oncancel=()=>activeAnimations.delete(a)};
$$('.hero-copy > *').forEach((el,i)=>animate(el,Math.min(i*65,260),true));
observer=new IntersectionObserver(es=>{let i=0;for(const e of es){if(!e.isIntersecting)continue;animate(e.target,Math.min(i++*65,195));observer.unobserve(e.target)}},{threshold:.10});$$('.reveal:not(.scene):not(.streaming-image-slot)').forEach(el=>observer.observe(el));
countObserver=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target,goal=Number(el.dataset.count),start=performance.now();countObserver.unobserve(el);const tick=now=>{const t=clamp((now-start)/920);countText(el,Math.round(goal*(1-(1-t)**3)));if(t<1&&!document.hidden&&!reduce.matches)counterFrames.set(el,requestAnimationFrame(tick));else{countText(el,goal);counterFrames.delete(el)}};counterFrames.set(el,requestAnimationFrame(tick))}},{threshold:.45});$$('.motion-count').forEach(el=>countObserver.observe(el))}
let spot=null,spotFrame=0,xy=null;function clearSpot(){if(spotFrame)cancelAnimationFrame(spotFrame);spotFrame=0;if(spot)spot.classList.remove('spot-on');spot=null;xy=null}
for(const card of $$('.chapter-card,.benefit-card,.portfolio-card')){card.classList.add('motion-spot');card.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||e.pointerType==='touch')return;if(spot!==card){clearSpot();spot=card}xy=[e.clientX,e.clientY];if(!spotFrame)spotFrame=requestAnimationFrame(()=>{spotFrame=0;if(!spot||!xy)return;const r=spot.getBoundingClientRect();spot.style.setProperty('--spot-x',`${xy[0]-r.left}px`);spot.style.setProperty('--spot-y',`${xy[1]-r.top}px`);spot.classList.add('spot-on')})},{passive:true});card.addEventListener('pointerleave',()=>{if(spot===card)clearSpot()})}
function configure(){root.classList.toggle('motion-ready',!reduce.matches);if(reduce.matches){observer?.disconnect();countObserver?.disconnect();observer=null;countObserver=null;for(const a of activeAnimations)a.cancel();stopCounters();clearSpot();styleCache.delete(root);}else if(!observer)reveal();invalidate()}
reduce.addEventListener('change',configure);fine.addEventListener('change',clearSpot);desktop.addEventListener('change',invalidate);compact.addEventListener('change',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden){clearSpot();stopCounters()}});configure();
})();

/* V10 — real procedural 3D geometry, orthographic SVG renderer; no dependency. */
(()=>{'use strict';
const model=(function modelScene(){
 const faces=[],grid=[],detail=[];
 const palette={wall:["#142b3b","#88b6ca"],roof:["#142b3b","#a6d3e2"],fascia:["#132c3b","#b9f36b"],canopy:["#203743","#c1e0e8"],panel:["#173140","#82b2c5"],glass:["#102b3b","#74cde7"],frame:["#234453","#afdbe8"],base:["#1b2a36","#567c8e"]};
 function face(points,normal,kind,lines=[]){faces.push({points,normal,kind,lines})}
 function box(x0,y0,z0,x1,y1,z1,kind){const a=[x0,y0,z0],b=[x1,y0,z0],c=[x1,y1,z0],d=[x0,y1,z0],e=[x0,y0,z1],f=[x1,y0,z1],g=[x1,y1,z1],h=[x0,y1,z1];
 face([e,f,g,h],[0,0,1],kind);face([b,a,d,c],[0,0,-1],kind);face([f,b,c,g],[1,0,0],kind);face([a,e,h,d],[-1,0,0],kind);face([h,g,c,d],[0,1,0],kind)}
 // Conceptual dimensions, not surveyed measurements. Front at +Z.
 box(-6.5,-.15,-3.9,6.5,0,4.4,"base");
 box(-6,0,-3.5,6,4.05,3.5,"wall");
 box(-6.08,4.05,-3.58,6.08,5.47,3.58,"fascia");
 box(-6.13,5.47,-3.63,6.13,5.55,3.63,"roof");
 box(-6.18,3.64,3.48,6.18,4.05,4.16,"canopy");
 box(-5.95,0,3.5,-1.05,3.64,3.62,"panel");
 box(-.85,.12,3.5,5.55,3.55,3.61,"glass");
 box(-1.05,0,3.5,-.85,3.64,3.78,"frame");box(5.55,0,3.5,5.95,3.64,3.78,"frame");
 box(-.85,3.48,3.55,5.55,3.64,3.78,"frame");box(-.85,0,3.55,5.55,.13,3.78,"frame");
 for(const x of [.55,2.05,3.55,4.95])box(x,.13,3.61,x+.065,3.48,3.72,"frame");
 // Architectural joints attached to the corresponding front/side faces.
 function lines(points,normal,stroke,weight=1){detail.push({points,normal,stroke,weight})}
 for(const y of [.73,1.45,2.17,2.89])lines([[-5.94,y,3.625],[-1.06,y,3.625]],[0,0,1],"#78a8bc");
 for(const x of [-3,0,3])lines([[x,4.06,3.585],[x,5.46,3.585]],[0,0,1],"#648c9d");
 lines([[-6.07,4.76,3.585],[6.07,4.76,3.585]],[0,0,1],"#648c9d");
 // Letterbox reserved area: outline only, no invented branding on the bare concept.
 const z=3.59;lines([[-.1,4.4,z],[4.8,4.4,z],[4.8,5.08,z],[-.1,5.08,z],[-.1,4.4,z]],[0,0,1],"#b9f36b",1.5);
 lines([[-5.2,4.35,z],[-3.0,4.35,z],[-3.0,5.0,z],[-5.2,5.0,z],[-5.2,4.35,z]],[0,0,1],"#92bccd",1);
 lines([[-.1,1.62,3.64],[5.48,1.62,3.64]],[0,0,1],"#5b889f",.8);
 for(const side of [-1,1]){const x=side*6.005;for(const zz of [-1.75,0,1.75])lines([[x,0,zz],[x,4.05,zz]],[side,0,0],"#466b7d");for(const y of [1.35,2.7])lines([[x,y,-3.5],[x,y,3.5]],[side,0,0],"#466b7d");for(const zz of [-1.75,0,1.75])lines([[side*6.085,4.05,zz],[side*6.085,5.47,zz]],[side,0,0],"#648c9d")}
 for(const x of [-3,0,3])lines([[x,0,-3.505],[x,4.05,-3.505]],[0,0,-1],"#466b7d");
 for(const y of [1.35,2.7])lines([[-6,y,-3.505],[6,y,-3.505]],[0,0,-1],"#466b7d");
 for(let i=-7;i<=7;i++){grid.push([[i,-.17,-4.5],[i,-.17,4.5]]);if(i>=-4&&i<=4)grid.push([[-7,-.17,i],[7,-.17,i]])}
 const round=v=>Math.round(v*10)/10;
 function render(yaw){
  const pitch=.30,sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),eye=[sy*cp,sp,cy*cp],right=[cy,0,-sy],up=[-sy*sp,cp,-cy*sp],dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0),project=p=>[round(450+dot(p,right)*47),round(325-dot(p,up)*47)],xy=p=>project(p).join(","),visible=n=>dot(n,eye)>.015;
  const path=(pts,closed=false)=>"M"+pts.map(xy).join("L")+(closed?"Z":"");
  const layers=faces.filter(f=>visible(f.normal)).map(f=>({depth:f.points.reduce((v,p)=>v+dot(p,eye),0)/f.points.length,markup:`<path d="${path(f.points,true)}" fill="${palette[f.kind][0]}" stroke="${palette[f.kind][1]}" stroke-width="${f.kind==='fascia'?1.45:1.05}" stroke-linejoin="round"/>`}));
  // Draw details after visible surfaces; restrict each to its own visible face.
  const accents=detail.filter(f=>visible(f.normal)).map(f=>`<path d="${path(f.points)}" fill="none" stroke="${f.stroke}" stroke-width="${f.weight}" stroke-linejoin="round"/>`);
  return `<g fill="none" stroke="#365869" stroke-width=".65" opacity=".55">${grid.map(p=>`<path d="${path(p)}"/>`).join("")}</g><g>${layers.sort((a,b)=>a.depth-b.depth).map(f=>f.markup).join("")}${accents.join("")}</g>`;
 }
 return {render,faces:faces.length,detail:detail.length};
})();
const project=document.querySelector('#projeto3d'),slot=project.querySelector('.streaming-image-slot'),sticky=project.querySelector('.wire-sticky'),split=project.querySelector('.split'),stage=project.querySelector('.stage'),g=project.querySelector('#wire-geometry'),index=project.querySelector('#stage-index'),buttons=[...project.querySelectorAll('[data-stage]')],reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:901px) and (min-height:680px)'),mobile=matchMedia('(max-width:900px) and (min-height:650px)');
const clamp=v=>Math.max(0,Math.min(1,v)),tau=Math.PI*2,views=[0,.64,Math.PI/2];let frame=0,manual=null,last=null,geometry=null;
function draw(angle,p,selected=-1){const key=Math.round(angle*720)/720;if(key!==last){g.innerHTML=model.render(angle);last=key;}const deg=Math.round((angle%tau+tau)%tau/tau*360)%360;index.textContent=String(deg).padStart(3,'0')+'° / 360°';stage.style.setProperty('--progress',String(clamp(p)));buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));}
function measure(){const y=scrollY,vh=innerHeight,r=project.getBoundingClientRect(),s=slot.getBoundingClientRect();let start,end;if(desktop.matches&&!reduce.matches){const top=parseFloat(getComputedStyle(split).top)||20,cs=getComputedStyle(project);start=r.top+y+parseFloat(cs.paddingTop)-top;end=r.bottom+y-parseFloat(cs.paddingBottom)-split.offsetHeight-top;}else if(mobile.matches&&!reduce.matches){const top=parseFloat(getComputedStyle(sticky).top)||12;start=s.top+y-top;end=s.bottom+y-sticky.offsetHeight-top;}else{start=s.top+y-vh*.85;end=s.bottom+y-vh*.15;}geometry={start,end:Math.max(start+120,end),top:r.top+y,bottom:r.bottom+y,vh};}
function paint(){frame=0;if(document.hidden||reduce.matches)return;if(!geometry)measure();const y=scrollY,{start,end,top,bottom,vh}=geometry;if(y+vh<top||y>bottom)return;if(manual){if(Math.abs(y-manual.y)<Math.max(36,vh*.065))return;manual=null;}const p=clamp((y-start)/(end-start));draw(.38+tau*p,p,p<.01?1:-1);}
function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}function invalidate(){geometry=null;queue()}
buttons.forEach((b,i)=>b.addEventListener('click',()=>{manual={y:scrollY};draw(views[i],views[i]/tau,i)}));
addEventListener('scroll',queue,{passive:true});addEventListener('resize',invalidate,{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden&&frame){cancelAnimationFrame(frame);frame=0;}else invalidate()});reduce.addEventListener('change',()=>{manual=null;if(reduce.matches)draw(.38,0,1);else invalidate()});if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(project);draw(.38,0,1);queue();
})();