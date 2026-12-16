(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],base='assets/img/',reduce=matchMedia('(prefers-reduced-motion: reduce)');const nav=$('#mobile-nav'),menu=$('.menu-button');function close(){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}menu.addEventListener('click',()=>{if(nav.hidden){nav.hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu')}else close()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});$('#mode').addEventListener('click',()=>{const day=document.documentElement.dataset.mode==='night';document.documentElement.dataset.mode=day?'day':'night';$('#mode').textContent=day?'☾ Noite':'☀ Dia';$('#mode').setAttribute('aria-pressed',String(!day));const picture=$('.hero-image'),img=picture.querySelector('img');if(picture.dataset.fixedPhoto)return;picture.querySelector('source').srcset=base+(day?'dia-mobile.webp':'hero-mobile.webp');img.src=base+(day?'hero-dia.webp':'hero-noite.webp');img.alt='Recriação ilustrativa da fachada da OUZE '+(day?'durante o dia':'iluminada à noite')});})();
/* V18 — one field per step, original field names/options, local demo only. */
(()=>{'use strict';
const form=document.querySelector('#lead-form');if(!form)return;
const steps=[...form.querySelectorAll('.quote-step')],fields=steps.map(s=>s.querySelector('input,select')),next=form.querySelector('.quote-next'),back=form.querySelector('.quote-back'),submit=form.querySelector('.quote-submit'),progress=form.querySelector('.quote-progress'),rail=form.querySelector('.quote-rail'),bar=rail.querySelector('i'),count=form.querySelector('#quote-count'),percent=form.querySelector('#quote-percent'),status=form.querySelector('#form-status'),phone=form.querySelector('[name=whatsapp]'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(steps.length!==6||fields.some(f=>!f))return;fields.forEach(f=>{f.disabled=false;});
let index=0,done=false;
function mask(){let d=phone.value.replace(/\D/g,'');if((phone.value.trim().startsWith('+55')&&d.length>=12)||(d.length>11&&d.startsWith('55')))d=d.slice(2);d=d.slice(0,11);const cut=d.length===11?7:6;phone.value=d.length<=2?d:'('+d.slice(0,2)+') '+d.slice(2,cut)+(d.length>cut?'-'+d.slice(cut):'');}
function valid(i){const f=fields[i];f.setCustomValidity('');if(!f.value.trim())f.setCustomValidity('Preencha este campo para continuar.');else if(f===phone&&![10,11].includes(f.value.replace(/\D/g,'').length))f.setCustomValidity('Informe um telefone com DDD.');return f.checkValidity();}
function updateProgress(){const pct=done?100:Math.round(index/steps.length*100);count.textContent='Etapa '+String(index+1).padStart(2,'0')+' de '+String(steps.length).padStart(2,'0');percent.textContent=pct+'%';rail.setAttribute('aria-valuenow',String(pct));bar.style.width=pct+'%';}
function render(focus=false){steps.forEach((s,i)=>s.hidden=i!==index);next.hidden=index===steps.length-1;submit.hidden=index!==steps.length-1;back.hidden=index===0;updateProgress();if(focus){const current=steps[index];if(!reduce.matches&&typeof current.animate==='function')current.animate([{transform:'translateY(5px)'},{transform:'translateY(0)'}],{duration:180,easing:'ease-out'});fields[index].focus({preventScroll:true});const r=fields[index].getBoundingClientRect();if(r.top<12||r.bottom>innerHeight-24)fields[index].scrollIntoView({block:'nearest',behavior:'instant'});}}
function resetDone(){if(done){done=false;updateProgress()}status.textContent='';}
function advance(){if(!valid(index)){fields[index].reportValidity();return;}resetDone();if(index<steps.length-1){index++;render(true);}}
fields.forEach(f=>{f.addEventListener('input',()=>{if(f===phone)mask();f.setCustomValidity('');resetDone();});f.addEventListener('change',()=>{f.setCustomValidity('');resetDone();});});
next.addEventListener('click',advance);
back.addEventListener('click',()=>{if(index>0){resetDone();index--;render(true);}});
form.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.target.tagName==='INPUT'&&index<steps.length-1){e.preventDefault();advance();}});
form.addEventListener('submit',e=>{e.preventDefault();if(index<steps.length-1){advance();return;}mask();for(let i=0;i<fields.length;i++){if(!valid(i)){index=i;done=false;render(true);fields[i].reportValidity();return;}}done=true;updateProgress();status.textContent='Prévia: todos os campos foram validados. Nenhum dado foi enviado.';});
form.noValidate=true;form.classList.add('is-enhanced');progress.hidden=false;submit.disabled=false;render();
})();

;
/* V5 — local section controls. Hero code is untouched. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rail=$('#portfolio-rail'),prev=$('#rail-prev'),next=$('#rail-next'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function updateRail(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;}
function move(dir){const card=rail.querySelector('.portfolio-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+14),behavior:motion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail,{passive:true});updateRail();
})();
;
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
for(const card of $$('.chapter-card,.benefit-card:not(.service-immersive),.portfolio-card')){card.classList.add('motion-spot');card.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||e.pointerType==='touch')return;if(spot!==card){clearSpot();spot=card}xy=[e.clientX,e.clientY];if(!spotFrame)spotFrame=requestAnimationFrame(()=>{spotFrame=0;if(!spot||!xy)return;const r=spot.getBoundingClientRect();spot.style.setProperty('--spot-x',`${xy[0]-r.left}px`);spot.style.setProperty('--spot-y',`${xy[1]-r.top}px`);spot.classList.add('spot-on')})},{passive:true});card.addEventListener('pointerleave',()=>{if(spot===card)clearSpot()})}
function configure(){root.classList.toggle('motion-ready',!reduce.matches);if(reduce.matches){observer?.disconnect();countObserver?.disconnect();observer=null;countObserver=null;for(const a of activeAnimations)a.cancel();stopCounters();clearSpot();styleCache.delete(root);}else if(!observer)reveal();invalidate()}
reduce.addEventListener('change',configure);fine.addEventListener('change',clearSpot);desktop.addEventListener('change',invalidate);compact.addEventListener('change',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden){clearSpot();stopCounters()}});configure();
})();
;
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
  const pitch=.30,sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch),eye=[sy*cp,sp,cy*cp],right=[cy,0,-sy],up=[-sy*sp,cp,-cy*sp],dot=(a,b)=>a.reduce((v,n,i)=>v+n*b[i],0),project=p=>[round(450+dot(p,right)*40),round(308-dot(p,up)*40)],xy=p=>project(p).join(","),visible=n=>dot(n,eye)>.015;
  const path=(pts,closed=false)=>"M"+pts.map(xy).join("L")+(closed?"Z":"");
  const layers=faces.filter(f=>visible(f.normal)).map(f=>({depth:f.points.reduce((v,p)=>v+dot(p,eye),0)/f.points.length,markup:`<path d="${path(f.points,true)}" fill="${palette[f.kind][0]}" stroke="${palette[f.kind][1]}" stroke-width="${f.kind==='fascia'?1.45:1.05}" stroke-linejoin="round"/>`}));
  // Draw details after visible surfaces; restrict each to its own visible face.
  const accents=detail.filter(f=>visible(f.normal)).map(f=>`<path d="${path(f.points)}" fill="none" stroke="${f.stroke}" stroke-width="${f.weight}" stroke-linejoin="round"/>`);
  return `<g fill="none" stroke="#365869" stroke-width=".65" opacity=".55">${grid.map(p=>`<path d="${path(p)}"/>`).join("")}</g><g>${layers.sort((a,b)=>a.depth-b.depth).map(f=>f.markup).join("")}${accents.join("")}</g>`;
 }
 return {render,faces:faces.length,detail:detail.length};
})();
const project=document.querySelector('#projeto3d'),slot=project.querySelector('.streaming-image-slot'),sticky=project.querySelector('.wire-sticky'),split=project.querySelector('.split'),stage=project.querySelector('.stage'),g=project.querySelector('#wire-geometry'),index=project.querySelector('#stage-index'),buttons=[...project.querySelectorAll('[data-stage]')],reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:901px) and (min-height:680px)'),mobile=matchMedia('(max-width:900px) and (min-height:480px)'),compact=matchMedia('(max-width:900px), (pointer:coarse)');
const clamp=v=>Math.max(0,Math.min(1,v)),tau=Math.PI*2,views=[0,.64,Math.PI/2];let frame=0,manual=null,last=null,geometry=null,lastPaint=-Infinity,lastDeg=-1,lastProgress='',lastSelected=null,drag=null,angleNow=.38,pending=null;
function draw(angle,p,selected=-1){angleNow=angle;const normalized=(angle%tau+tau)%tau,key=Math.round(normalized*180/Math.PI*2)/2;if(key!==last){g.innerHTML=model.render(key*Math.PI/180);last=key;}const deg=Math.round(normalized/tau*360)%360;if(deg!==lastDeg){lastDeg=deg;index.textContent=String(deg).padStart(3,'0')+'° / 360°';}const progress=clamp(p).toFixed(3);if(lastProgress!==progress){lastProgress=progress;stage.style.setProperty('--progress',progress);}if(selected!==lastSelected){lastSelected=selected;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));}}
function measure(){const y=scrollY,vh=innerHeight,r=project.getBoundingClientRect(),s=slot.getBoundingClientRect();let start,end;if(desktop.matches&&!reduce.matches){const top=parseFloat(getComputedStyle(split).top)||20,cs=getComputedStyle(project);start=r.top+y+parseFloat(cs.paddingTop)-top;end=r.bottom+y-parseFloat(cs.paddingBottom)-split.offsetHeight-top;}else if(mobile.matches&&!reduce.matches&&getComputedStyle(sticky).position==='sticky'){const top=parseFloat(getComputedStyle(sticky).top)||12;start=s.top+y-top;end=s.bottom+y-sticky.offsetHeight-top;}else{start=s.top+y-vh*.85;end=s.bottom+y-vh*.15;}geometry={start,end:Math.max(start+120,end),top:r.top+y,bottom:r.bottom+y,vh,vw:document.documentElement.clientWidth};}
function paint(now){frame=0;if(document.hidden||reduce.matches)return;if(!geometry)measure();const y=scrollY,{start,end,top,bottom,vh}=geometry;if(y+innerHeight<top-20||y>bottom+20){pending=null;return;}
 if(drag?.active||pending!==null){if(pending!==null){if(compact.matches&&now-lastPaint<32){queue();return;}const a=pending;pending=null;lastPaint=now;draw(a,(a%tau+tau)%tau/tau,-1);}return;}
 if(manual){if(Math.abs(y-manual.y)<Math.max(24,vh*.05))return;manual=null;}
 if(compact.matches&&now-lastPaint<32){queue();return;}lastPaint=now;const p=clamp((y-start)/(end-start));draw(.38+tau*p,p,p<.01?1:-1);}
function queue(){if(!frame&&!document.hidden&&!reduce.matches)frame=requestAnimationFrame(paint)}
function invalidate(){geometry=null;queue()}
buttons.forEach((b,i)=>b.addEventListener('click',()=>{pending=null;manual={y:scrollY};draw(views[i],views[i]/tau,i)}));
stage.addEventListener('pointerdown',e=>{if(reduce.matches||e.button!==0||!e.isPrimary)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY,angle:angleNow,active:false};},{passive:true});
stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.active){if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){drag=null;return;}if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.25)return;drag.active=true;try{stage.setPointerCapture(e.pointerId)}catch{}}
 manual={y:scrollY};pending=drag.angle+dx*Math.PI/Math.max(140,stage.clientWidth*.7);queue();},{passive:true});
function endDrag(e){if(!drag||drag.id!==e.pointerId)return;const active=drag.active;drag=null;if(active)manual={y:scrollY};queue();}
for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,endDrag,{passive:true});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(!geometry||geometry.vw!==document.documentElement.clientWidth||!compact.matches||Math.abs(innerHeight-geometry.vh)>150)invalidate();},{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;drag=null;pending=null;}else invalidate()});reduce.addEventListener('change',()=>{manual=null;drag=null;pending=null;if(reduce.matches){if(frame)cancelAnimationFrame(frame);frame=0;draw(.38,0,1)}else invalidate()});if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(project);draw(.38,0,1);queue();
})();
/* V16 — scroll-to-draw, time-based brand finale (no scroll locking). */
(()=>{'use strict';
const track=document.querySelector('#facade-track');if(!track)return;
const sticky=track.querySelector('.facade-sticky'),photo=track.querySelector('.facade-photo'),paths=[...track.querySelectorAll('.facade-line')],brand=track.querySelector('#facade-brand-motion'),typeMask=track.querySelector('#facade-type-mask'),step=track.querySelector('#facade-step'),label=track.querySelector('#facade-label'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x),TRIGGER=.74,REARM=.54,DURATION=1950;
let raf=0,geometry=null,active=false,decoded=false,lastDraw=-1,lastPhase='',state='draw',started=0,archTotal=0,brandTotal=0,lastVisual='',lastPaint=-Infinity;const compact=matchMedia('(max-width:900px), (pointer:coarse)');
const weights=paths.map(el=>{let length=1;try{length=el.getTotalLength()}catch{}const w=Math.max(10,Math.min(550,length)),isBrand=!!el.closest('[data-part="marca"]'),start=isBrand?brandTotal:archTotal;if(isBrand)brandTotal+=w;else archTotal+=w;return {el,w,start,isBrand,last:null}});
function phase(name){if(name===lastPhase)return;lastPhase=name;step.textContent=name==='draw'?'01 / 03':name==='final'?'03 / 03':'02 / 03';label.textContent=({draw:'Role para desenhar a fachada',fill:'Aplicando a identidade visual',glow:'Iluminando a marca',zoom:'Identidade em destaque',reveal:'Revelando a fachada',final:'Fachada revelada'})[name];}
function draw(p){p=clamp(p);if(p===lastDraw)return;lastDraw=p;
 const arch=p>=.71?1:clamp(p/.71),type=p>=.81?1:clamp((p-.71)/.10),logo=p>=1?1:clamp((p-.81)/.19);
 for(const item of weights){const q=item.isBrand?logo:arch,progress=q*(item.isBrand?brandTotal:archTotal),f=q>=1?1:clamp((progress-item.start)/item.w),z=(1-f).toFixed(5),key=f<=0?'hidden':f>=1?'complete':z;if(key!==item.last){item.last=key;item.el.style.visibility=f<=0?'hidden':'visible';item.el.style.strokeDasharray=f>=1?'none':'1 1';item.el.style.strokeDashoffset=f>=1?'0':z}}
 typeMask.setAttribute('width',(141*type).toFixed(3));
}
function brandVisual(fill,glow,scale,reveal,progress){const key=[fill,glow,scale,reveal,progress].map(x=>x.toFixed(4)).join('|');if(key===lastVisual)return;lastVisual=key;
 track.style.setProperty('--brand-fill',fill.toFixed(4));track.style.setProperty('--brand-glow',(glow*.88).toFixed(4));track.style.setProperty('--brand-halo',(glow*.68).toFixed(4));track.style.setProperty('--brand-glow-radius',(glow*8).toFixed(2)+'px');brand.classList.toggle('brand-lit',glow>.001);track.style.setProperty('--brand-scale',scale.toFixed(4));track.style.setProperty('--trace-reveal',reveal.toFixed(4));track.style.setProperty('--trace-progress',progress.toFixed(4));
}
function finale(ms){
 ms=Math.max(0,Math.min(DURATION,ms));
 const fill=ms>=240?1:ease(clamp(ms/240));
 const rise=ease(clamp((ms-240)/530)),fall=ease(clamp((ms-770)/530));
 const pulse=ms<240||ms>=1300?0:ms<=770?rise:1-fall;
 const scale=1+.24*pulse,glow=pulse,reveal=ms>=1300?ease(clamp((ms-1300)/650)):0;
 brandVisual(fill,glow,scale,reveal,.74+.26*(ms/DURATION));
 phase(ms<240?'fill':ms<770?'glow':ms<1300?'zoom':ms<DURATION?'reveal':'final');
}
function measure(){const y=scrollY,r=track.getBoundingClientRect(),top=parseFloat(getComputedStyle(sticky).top)||0;const start=r.top+y-top;geometry={start,end:Math.max(start+1,r.bottom+y-sticky.offsetHeight-top),top:r.top+y,bottom:r.bottom+y,vw:document.documentElement.clientWidth,vh:innerHeight};}
function paint(now){raf=0;if(!active||document.hidden)return;if(!geometry)measure();const y=scrollY;if(state!=='playing'&&(y+innerHeight<geometry.top-80||y>geometry.bottom+80))return;if(compact.matches&&now-lastPaint<32){queue();return;}lastPaint=now;const p=clamp((y-geometry.start)/(geometry.end-geometry.start));
 if(state==='playing'){const elapsed=Math.max(0,now-started);finale(elapsed);if(elapsed>=DURATION){state='done';}else{queue();return;}}
 if(state==='done'){if(p>REARM)return;state='draw';lastDraw=-1;}
 if(p>=TRIGGER){draw(1);state='playing';started=now;finale(0);queue();return;}
 draw(p/TRIGGER);brandVisual(0,0,1,0,p);phase('draw');
}
function queue(){if(active&&!raf&&!document.hidden)raf=requestAnimationFrame(paint);}
function invalidate(){geometry=null;queue();}
function configure(){if(raf)cancelAnimationFrame(raf);raf=0;active=decoded&&!reduce.matches;track.classList.toggle('is-enhanced',active);geometry=null;lastDraw=-1;lastPhase='';lastVisual='';lastPaint=-Infinity;state='draw';if(!active){draw(1);brandVisual(1,0,1,1,1);phase('final');return;}measure();paint(performance.now());}
async function ready(){if(!photo.naturalWidth)return;try{await photo.decode()}catch{}decoded=photo.naturalWidth>0;configure();}
if(photo.complete)ready();else photo.addEventListener('load',ready,{once:true});
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(!geometry||geometry.vw!==document.documentElement.clientWidth||!compact.matches||Math.abs(innerHeight-geometry.vh)>150)invalidate();},{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else invalidate();});reduce.addEventListener('change',configure);if('ResizeObserver'in window)new ResizeObserver(invalidate).observe(track);
})();
/* V19 — reveal the neon separator once, without scroll locking. */
(()=>{'use strict';const divider=document.querySelector('.closing-divider');if(!divider||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=divider.getBoundingClientRect();if(r.top<innerHeight)return;divider.classList.add('is-armed');const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){divider.classList.add('is-visible');observer.disconnect()}},{threshold:.25});observer.observe(divider);})();

/* V20 — local official GSAP 3.13, native scroll, semantic accordion. */
(()=>{'use strict';
const g=window.gsap,ST=window.ScrollTrigger,SP=window.ScrollToPlugin,root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:901px) and (hover:hover) and (pointer:fine)');
const faqs=[...document.querySelectorAll('#duvidas details')],activeFaq=new Map(),entrances=new Set(),triggers=new Set(),seen=new WeakSet();
let scrollTween=null,desiredY=0,wheelAt=0,refreshFrame=0,resizeFrame=0;
if(g&&ST)g.registerPlugin(ST);if(g&&SP)g.registerPlugin(SP);
if(g)g.config({autoSleep:60});
function refresh(){if(refreshFrame)return;refreshFrame=requestAnimationFrame(()=>{refreshFrame=0;if(ST)ST.refresh();});}
function finishFAQ(d,open){activeFaq.delete(d);d.open=open;d.classList.remove('is-faq-moving');d.style.removeProperty('height');d.style.removeProperty('overflow');const body=d.querySelector('.faq-answer');if(body){body.style.removeProperty('opacity');body.style.removeProperty('transform')}refresh();}
function toggleFAQ(d){
 const body=d.querySelector('.faq-answer'),summary=d.querySelector('summary');if(!body||!summary)return;
 const previous=activeFaq.get(d),opening=previous?!previous.open:!d.open,start=d.getBoundingClientRect().height;
 if(previous){previous.tween.kill();activeFaq.delete(d);}
 if(reduce.matches||!g){finishFAQ(d,opening);return;}
 const border=parseFloat(getComputedStyle(d).borderBottomWidth)||0;
 d.open=true;d.classList.add('is-faq-moving');
 d.style.height='auto';const end=opening?d.getBoundingClientRect().height:summary.getBoundingClientRect().height+border;
 d.style.height=start+'px';d.style.overflow='hidden';
 const record={open:opening,tween:null};activeFaq.set(d,record);
 record.tween=g.to(d,{height:end,duration:opening?.44:.36,ease:'power3.inOut',overwrite:'auto',onComplete:()=>{if(activeFaq.get(d)===record)finishFAQ(d,opening);}});
}
if(g)faqs.forEach(d=>{const summary=d.querySelector('summary');if(summary)summary.addEventListener('click',e=>{if(reduce.matches&&!activeFaq.has(d))return;e.preventDefault();toggleFAQ(d);});});
function moveTo(y,duration=.68){if(!g||!SP)return;const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);desiredY=Math.max(0,Math.min(max,y));if(scrollTween)scrollTween.kill();scrollTween=g.to(window,{scrollTo:{y:desiredY,autoKill:true,onAutoKill:()=>{scrollTween=null;desiredY=scrollY;}},duration,ease:'power3.out',overwrite:'auto',onComplete:()=>{scrollTween=null;desiredY=scrollY;}});}
function cancelScroll(){if(scrollTween)scrollTween.kill();scrollTween=null;desiredY=scrollY;}
function wheel(e){if(!desktop.matches||reduce.matches||!g||!SP||e.defaultPrevented||!e.cancelable||e.ctrlKey||e.metaKey||e.shiftKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY)return;
 const el=e.target instanceof Element?e.target:null;if(el?.closest('input,select,textarea,button,[contenteditable],.rail,.mobile-nav,dialog')){cancelScroll();return;}
 for(let n=el;n&&n!==document.body;n=n.parentElement){const s=getComputedStyle(n);if(/auto|scroll/.test(s.overflowY)&&n.scrollHeight>n.clientHeight+2){cancelScroll();return;}}
 // Small pixel deltas are normally trackpad input: retain native gestures.
 if(e.deltaMode===0&&Math.abs(e.deltaY)<45){cancelScroll();return;}
 const delta=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?innerHeight:1),now=performance.now();
 if(!scrollTween||now-wheelAt>180||Math.sign(desiredY-scrollY)!==Math.sign(delta))desiredY=scrollY;
 wheelAt=now;e.preventDefault();moveTo(desiredY+delta,.55);
}
function scrollMode(){root.classList.toggle('gsap-native-scroll',!!(g&&SP&&!reduce.matches));cancelScroll();}
if(g&&SP){window.addEventListener('wheel',wheel,{passive:false});window.addEventListener('touchstart',cancelScroll,{passive:true});window.addEventListener('pointerdown',cancelScroll,{passive:true});window.addEventListener('keydown',cancelScroll,{passive:true});document.addEventListener('click',e=>{
 const a=e.target instanceof Element?e.target.closest('a[href^="#"]'):null;if(!a||reduce.matches||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||a.classList.contains('skip'))return;
 const hash=a.getAttribute('href');if(!hash||hash==='#')return;let target;try{target=document.getElementById(decodeURIComponent(hash.slice(1)))}catch{return}if(!target)return;
 e.preventDefault();if(location.hash!==hash)history.pushState(null,'',hash);
 moveTo(target.getBoundingClientRect().top+scrollY-18,.72);
 });}
function enter(el,delay=0){
 if(seen.has(el)||reduce.matches)return;seen.add(el);
 const t=g.fromTo(el,{y:8},{y:0,duration:.6,delay,ease:'power3.out',overwrite:'auto',clearProps:'transform',onComplete:()=>entrances.delete(t)});entrances.add(t);
}
function mountEntrances(){
 if(!g||!ST||reduce.matches)return;
 document.querySelectorAll('.hero-copy > *').forEach((el,i)=>enter(el,Math.min(i*.06,.24)));
 const targets=[...document.querySelectorAll('.reveal')].filter(el=>!el.matches('.scene,.streaming-image-slot,.faq-title-col,.chapter-visual')&&!el.querySelector('.chapter-visual,.wire-sticky,.facade-sticky')&&!el.closest('.hero'));
 targets.forEach(el=>{if(seen.has(el))return;const t=ST.create({trigger:el,start:'top 94%',once:true,onEnter:()=>enter(el)});triggers.add(t);});
}
function configure(){scrollMode();if(reduce.matches){for(const [d,r] of activeFaq){r.tween.kill();finishFAQ(d,r.open);}for(const t of entrances){t.progress(1);t.kill()}entrances.clear();for(const t of triggers)t.kill();triggers.clear();}else mountEntrances();refresh();}
reduce.addEventListener('change',configure);desktop.addEventListener('change',scrollMode);
window.addEventListener('resize',()=>{if(resizeFrame)cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;for(const [d,r]of activeFaq){r.tween.kill();finishFAQ(d,r.open);}refresh();});},{passive:true});
window.addEventListener('load',refresh,{once:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelScroll();else refresh();});
configure();
})();

/* V25 — shared spotlight adapted from the TF cards-holofote reference.
 * A single 30fps loop, only while the service grid intersects the viewport. */
(()=>{'use strict';
 const grid=document.querySelector('#servicos .tf-service-spotlight');
 if(!grid||!('IntersectionObserver' in window))return;
 const cards=[...grid.querySelectorAll('.service-immersive')];
 const motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let pointer=null,lastInput=-Infinity,raf=0,lastPaint=-Infinity,visible=false,origin=0;
 const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
 function paint(x,y){const boxes=cards.map(card=>[card,card.getBoundingClientRect()]);for(const [card,b] of boxes){
  if(b.bottom < -245||b.top>innerHeight+245||b.right < -245||b.left>innerWidth+245)continue;
  card.style.setProperty('--tf-mx',Math.round(x-b.left)+'px');
  card.style.setProperty('--tf-my',Math.round(y-b.top)+'px');
 }}
 function tick(now){raf=0;if(!visible||!motion.matches||document.hidden)return;
  if(now-lastPaint>=33){lastPaint=now;const b=grid.getBoundingClientRect(),top=Math.max(b.top,0),bottom=Math.min(b.bottom,innerHeight);
   if(bottom>top&&b.width>0){const t=(now-origin)/1000;
    if(pointer&&now-lastInput<2500)paint(pointer.x,pointer.y);
    else{const x=b.left+b.width*(.5+.43*Math.cos(t*.48)),y=top+(bottom-top)*(.5+.40*Math.sin(t*.73)),mix=pointer?clamp((now-lastInput-2500)/800,0,1):1;
     paint(pointer?pointer.x+(x-pointer.x)*mix:x,pointer?pointer.y+(y-pointer.y)*mix:y);}
   }
  }
  raf=requestAnimationFrame(tick);
 }
 function start(){if(!raf&&visible&&motion.matches&&!document.hidden){origin=performance.now();lastPaint=-Infinity;raf=requestAnimationFrame(tick)}}
 function stop(reset=false){if(raf)cancelAnimationFrame(raf);raf=0;pointer=null;lastInput=-Infinity;if(reset)for(const card of cards){card.style.removeProperty('--tf-mx');card.style.removeProperty('--tf-my')}}
 const observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);if(visible)start();else stop(true);},{threshold:0});
 observer.observe(grid);
 grid.addEventListener('pointermove',e=>{if(!motion.matches||e.pointerType==='touch')return;pointer={x:e.clientX,y:e.clientY};lastInput=performance.now();start()},{passive:true});
 grid.addEventListener('pointerleave',()=>{lastInput=performance.now()-2500;},{passive:true});
 motion.addEventListener('change',()=>{stop(true);start()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(true);else start()});
})();
