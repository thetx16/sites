/* V6 — Fastnet reveal rhythm; OUZE scroll stages; Trier canvas; localized CTA/spotlight. */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)'),desktop=matchMedia('(min-width:901px) and (min-height:680px)'),compact=matchMedia('(max-width:900px)'),base='assets/img/';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const scene=$('#rua .scene'),stage=$('#projeto3d .stage'),sceneBtns=$$('.scene-btn'),stageBtns=$$('[data-stage]'),cards=$$('#chapter-grid .chapter-card'),hero=$('.hero'),project=$('#projeto3d'),progress=$('.scroll-progress');
let currentScene=-1,currentStage=-1,sceneToken=0,stageToken=0,sceneManual=null,stageManual=null,frame=0,geometry=null,hidden=document.hidden;
root.classList.add('motion-controls');
const drawing=$('#drawing-template').content.firstElementChild.cloneNode(true);stage.append(drawing);stage.classList.add('stage-enhanced');
function layer(host,name,cls){const im=new Image();im.className=cls;im.alt='';im.setAttribute('aria-hidden','true');im.decoding='async';im.fetchPriority='low';host.append(im);let promise=null;return {el:im,load(){if(!promise){promise=new Promise(resolve=>{im.onload=()=>resolve(true);im.onerror=()=>resolve(false);im.src=base+name;if(im.complete&&im.naturalWidth)resolve(true)})}return promise}}}
const scenes=['hero-dia.webp','fachada-desbotada.webp','fachada-apagada.webp','hero-noite.webp'].map(n=>layer(scene,n,'scene-layer'));
const stages=['hero-dia.webp','hero-noite.webp'].map(n=>layer(stage,n,'stage-layer'));
const sceneLabels=['A rua · Dia','Menor do que é · Desbotada','Apagada · Noite','Acesa · Noite'];
function setScene(i){if(i===currentScene)return;currentScene=i;const token=++sceneToken;sceneBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#scene-index').textContent=`0${i+1} / 04`;$('#scene-label').textContent=sceneLabels[i];scene.style.setProperty('--progress',(i+1)/4);scenes[i].load().then(ok=>{if(!ok||token!==sceneToken)return;scenes.forEach((l,j)=>l.el.classList.toggle('is-active',j===i))});}
let traceStarted=false,traceUnlocked=false,traceRun=0,traceTimer=0,traceHold=0,traceRelease=0;
function cancelTrace(){++traceRun;clearTimeout(traceTimer);clearTimeout(traceHold);clearTimeout(traceRelease);drawing.classList.remove('trace-running','trace-underlay');}
function setStage(i){if(i===currentStage)return;currentStage=i;const token=++stageToken;stageBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#stage-index').textContent=`0${i+1} / 03`;stage.style.setProperty('--progress',(i+1)/3);if(i===0){stages.forEach(l=>l.el.classList.remove('is-active'));drawing.classList.add('is-active');return}stages[i-1].load().then(ok=>{if(!ok||token!==stageToken)return;stages.forEach((l,j)=>l.el.classList.toggle('is-active',j===i-1));drawing.classList.remove('is-active');if(!drawing.classList.contains('trace-underlay'))drawing.classList.remove('trace-running')});}
function startTrace(){
 if(traceStarted)return;traceStarted=true;traceUnlocked=false;const token=++traceRun;
 drawing.classList.remove('trace-complete','trace-running');drawing.classList.add('trace-underlay');setStage(0);
 const last=drawing.querySelector('g path:last-child');
 function finish(){if(token!==traceRun)return;clearTimeout(traceTimer);drawing.classList.add('trace-complete');drawing.classList.remove('trace-running');
  traceHold=setTimeout(async()=>{if(token!==traceRun)return;const ok=await stages[0].load();if(!ok||token!==traceRun)return;try{await stages[0].el.decode()}catch{}if(token!==traceRun)return;setStage(1);traceRelease=setTimeout(()=>{if(token!==traceRun)return;drawing.classList.remove('trace-underlay');traceUnlocked=true},reduce.matches?0:850)},reduce.matches?0:220);
 }
 if(reduce.matches){finish();return;}
 requestAnimationFrame(()=>{if(token!==traceRun)return;requestAnimationFrame(()=>{if(token!==traceRun)return;drawing.classList.add('trace-running');last.addEventListener('animationend',finish,{once:true});traceTimer=setTimeout(finish,3000)})});
}
function resetTrace(){cancelTrace();traceStarted=false;traceUnlocked=false;drawing.classList.remove('trace-complete');setStage(0);startTrace();}
function manual(i,kind){const y=scrollY;if(kind==='scene'){sceneManual={y,i};setScene(i)}else{stageManual={y,i};if(i===0){resetTrace()}else{cancelTrace();traceStarted=true;traceUnlocked=true;drawing.classList.add('trace-complete');setStage(i)}}}
sceneBtns.forEach((b,i)=>b.addEventListener('click',()=>manual(i,'scene')));stageBtns.forEach((b,i)=>b.addEventListener('click',()=>manual(i,'stage')));
if(!('IntersectionObserver'in window))setScene(0);else{currentScene=0;sceneBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===0)));scene.style.setProperty('--progress',.25);}setStage(0);
if('IntersectionObserver'in window){const pre=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;if(e.target===scene){const active=currentScene;scenes[active].load().then(ok=>{if(ok&&active===currentScene)scenes[active].el.classList.add('is-active')});scenes.forEach(l=>l.load())}else stages.forEach(l=>l.load());pre.unobserve(e.target)}},{rootMargin:'400px'});pre.observe(scene);pre.observe(stage);const drawObserver=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){startTrace();drawObserver.disconnect()}},{threshold:.45});drawObserver.observe(stage)}else startTrace();
const panelZones=['#projeto3d','#servicos','#orcamento'].map($).filter(Boolean),steps=$$('.process-step');
function layout(){const box=e=>{const r=e.getBoundingClientRect();return {top:r.top+scrollY,height:r.height,bottom:r.bottom+scrollY}};geometry={hero:box(hero),project:box(project),scene:box(scene),cards:cards.map(box),zones:panelZones.map(box),steps:steps.map(box),vh:innerHeight,vw:root.clientWidth,total:Math.max(1,root.scrollHeight-innerHeight)};}
const styleCache=new WeakMap();function write(el,key,value){let values=styleCache.get(el);if(!values){values=new Map();styleCache.set(el,values)}if(values.get(key)===value)return;values.set(key,value);el.style.setProperty(key,value)}
function paint(){frame=0;if(hidden)return;if(!geometry)layout();const g=geometry,y=Math.max(0,scrollY),vh=g.vh;progress.style.transform=`scaleX(${clamp(y/g.total)})`;if(reduce.matches)return;
// Stable fixed surfaces, blended by opacity only. Section-local text tokens remain unchanged.
const center=y+vh*.5,span=Math.min(vh*.35,300);let paper=0;for(const z of g.zones)paper=Math.max(paper,Math.min(smooth((center-z.top+span)/(span*2)),smooth((z.bottom-center+span)/(span*2))));write(root,'--paper',paper.toFixed(3));
const hp=clamp((y-g.hero.top+10)/Math.max(1,g.hero.height*.67));if(!compact.matches){write(hero,'--mark-alpha',(Math.sin(hp*Math.PI)*.26).toFixed(3));write(hero,'--mark-scale',(1+hp*1.9).toFixed(3));}
// Pick the card nearest the visible reading line. Manual choice remains until meaningful scroll.
if(sceneManual&&Math.abs(y-sceneManual.y)>Math.max(80,vh*.12))sceneManual=null;
const line=y+vh*(compact.matches?.68:.5);if(!sceneManual&&line>=g.cards[0].top&&line<=g.cards.at(-1).bottom){let i=g.cards.findIndex(z=>line<=z.bottom);setScene(clamp(i,0,3))}else if(!sceneManual&&line<g.cards[0].top&&line>g.cards[0].top-vh*.5)setScene(0);else if(!sceneManual&&line>g.cards.at(-1).bottom&&line<g.cards.at(-1).bottom+vh*.5)setScene(3);
if(stageManual&&Math.abs(y-stageManual.y)>Math.max(80,vh*.12))stageManual=null;
if(desktop.matches&&!stageManual&&traceUnlocked){const start=g.project.top-vh*.18,end=g.project.bottom-vh*.82;const p=clamp((y-start)/Math.max(1,end-start));if(y>=start-vh*.35&&y<=end+vh*.35){setStage(p>.82?2:1);}}
for(let i=0;i<steps.length;i++){const z=g.steps[i];write(steps[i],'--step-fill',smooth((y+vh*.85-z.top)/Math.max(90,z.height)).toFixed(3))}}
function queue(){if(!frame&&!hidden)frame=requestAnimationFrame(paint)}function invalidate(){geometry=null;queue()}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(!geometry||root.clientWidth!==geometry.vw||Math.abs(innerHeight-geometry.vh)>120||!compact.matches)invalidate();},{passive:true});addEventListener('orientationchange',invalidate,{passive:true});addEventListener('pageshow',invalidate);document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(hidden&&frame){cancelAnimationFrame(frame);frame=0}else if(!hidden)invalidate()});if('ResizeObserver'in window)new ResizeObserver(invalidate).observe($('main'));
let observer=null,countObserver=null;const activeAnimations=new Set(),counterFrames=new Map();const countText=(el,v)=>el.textContent=v.toLocaleString('pt-BR')+el.dataset.suffix;
function stopCounters(){for(const [el,id]of counterFrames){cancelAnimationFrame(id);countText(el,Number(el.dataset.count))}counterFrames.clear()}
function reveal(){if(!('IntersectionObserver'in window)||!Element.prototype.animate)return;
const animate=(el,delay=0,hero=false)=>{const a=el.animate([{opacity:hero?.72:.58,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:hero?520:470,delay,easing:'cubic-bezier(.22,.78,.2,1)',fill:'backwards'});activeAnimations.add(a);a.onfinish=a.oncancel=()=>activeAnimations.delete(a)};
$$('.hero-copy > *').forEach((el,i)=>animate(el,Math.min(i*65,260),true));
observer=new IntersectionObserver(es=>{let i=0;for(const e of es){if(!e.isIntersecting)continue;animate(e.target,Math.min(i++*65,195));observer.unobserve(e.target)}},{threshold:.10});$$('.reveal:not(.scene)').forEach(el=>observer.observe(el));
countObserver=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const el=e.target,goal=Number(el.dataset.count),start=performance.now();countObserver.unobserve(el);const tick=now=>{const t=clamp((now-start)/920);countText(el,Math.round(goal*(1-(1-t)**3)));if(t<1&&!document.hidden&&!reduce.matches)counterFrames.set(el,requestAnimationFrame(tick));else{countText(el,goal);counterFrames.delete(el)}};counterFrames.set(el,requestAnimationFrame(tick))}},{threshold:.45});$$('.motion-count').forEach(el=>countObserver.observe(el))}
let spot=null,spotFrame=0,xy=null;function clearSpot(){if(spotFrame)cancelAnimationFrame(spotFrame);spotFrame=0;if(spot)spot.classList.remove('spot-on');spot=null;xy=null}
for(const card of $$('.chapter-card,.benefit-card,.portfolio-card')){card.classList.add('motion-spot');card.addEventListener('pointermove',e=>{if(!fine.matches||reduce.matches||e.pointerType==='touch')return;if(spot!==card){clearSpot();spot=card}xy=[e.clientX,e.clientY];if(!spotFrame)spotFrame=requestAnimationFrame(()=>{spotFrame=0;if(!spot||!xy)return;const r=spot.getBoundingClientRect();spot.style.setProperty('--spot-x',`${xy[0]-r.left}px`);spot.style.setProperty('--spot-y',`${xy[1]-r.top}px`);spot.classList.add('spot-on')})},{passive:true});card.addEventListener('pointerleave',()=>{if(spot===card)clearSpot()})}
function configure(){root.classList.toggle('motion-ready',!reduce.matches);if(reduce.matches){observer?.disconnect();countObserver?.disconnect();observer=null;countObserver=null;if(traceStarted&&!traceUnlocked){cancelTrace();traceStarted=false;startTrace();}for(const a of activeAnimations)a.cancel();stopCounters();clearSpot();drawing.style.setProperty('--draw-offset','0');root.style.removeProperty('--paper');styleCache.delete(root);}else if(!observer)reveal();invalidate()}
reduce.addEventListener('change',configure);fine.addEventListener('change',clearSpot);desktop.addEventListener('change',invalidate);compact.addEventListener('change',invalidate);document.addEventListener('visibilitychange',()=>{if(document.hidden){clearSpot();stopCounters()}});configure();
})();
