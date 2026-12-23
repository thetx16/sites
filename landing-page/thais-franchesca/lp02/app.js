(()=>{'use strict';
const root=document.documentElement,$=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>Array.from(c.querySelectorAll(s)),clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const header=$('.topbar'),menu=$('.menu'),nav=$('#nav'),hero=$('.hero'),manifesto=$('.manifesto');
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
const stepEls=$$('.step'),figs=$$('.step-image'),stepBtns=$$('.step-nav button');
function close(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('open')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))return close();nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu')});
$$('a',nav).forEach(a=>a.addEventListener('click',close));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){close();menu.focus()}});
document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))close()});
function headerState(){header.classList.toggle('stuck',window.scrollY>(innerWidth<=720?Math.min(390,innerWidth*.91):100))}
addEventListener('scroll',headerState,{passive:true});headerState();
// Native details remain accessible. Intercept the summary activation only to animate height.
const faqItems=$$('.faq-list details'),faqStates=new Map(faqItems.map(d=>[d,{open:d.open,motion:null,answer:null}]));
let onFaqAnswer=()=>{},onFaqLayout=()=>{};
function setFaq(d,open){
 const state=faqStates.get(d),summary=$('summary',d),answer=$('p',d);
 if(state.open===open)return;
 const from=d.getBoundingClientRect().height,wasOpen=d.open;
 const fromOpacity=wasOpen?getComputedStyle(answer).opacity:'0';
 const fromTransform=wasOpen?getComputedStyle(answer).transform:'translateY(-7px)';
 state.motion?.cancel();state.answer?.cancel();state.open=open;
 d.classList.toggle('faq-closing',!open);
 d.style.removeProperty('height');d.style.removeProperty('overflow');
 if(reduce.matches||!d.animate){d.open=open;d.classList.remove('faq-closing');if(open)onFaqAnswer(d);onFaqLayout();return}
 if(open){d.open=true;onFaqAnswer(d)}
 const borders=parseFloat(getComputedStyle(d).borderTopWidth)+parseFloat(getComputedStyle(d).borderBottomWidth);
 const to=open?d.getBoundingClientRect().height:summary.getBoundingClientRect().height+borders;
 d.style.height=from+'px';d.style.overflow='hidden';
 const duration=Math.round(clamp(Math.abs(to-from)*1.55,250,420));
 const motion=d.animate([{height:from+'px'},{height:to+'px'}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
 state.motion=motion;
 state.answer=answer.animate([{opacity:fromOpacity,transform:fromTransform},{opacity:open?1:0,transform:open?'translateY(0)':'translateY(-7px)'}],{duration:open?duration:Math.round(duration*.72),easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
 motion.onfinish=()=>{
  if(state.motion!==motion)return;
  d.open=open;d.style.removeProperty('height');d.style.removeProperty('overflow');d.classList.remove('faq-closing');
  motion.cancel();state.answer?.cancel();state.motion=null;state.answer=null;onFaqLayout();
 };
}
faqItems.forEach(d=>$('summary',d).addEventListener('click',e=>{
 e.preventDefault();
 const open=!faqStates.get(d).open;
 if(open)faqItems.forEach(other=>{if(other!==d&&faqStates.get(other).open)setFaq(other,false)});
 setFaq(d,open);
}));
// Manual carousel: ordinary touch/trackpad scrolling and optional discrete arrow controls.
const track=$('.services'),cards=$$('.service'),controls=$('.service-controls');
const prev=$('.service-prev'),next=$('.service-next'),bar=$('.service-progress>span');
let cardNavigation=null;
function navigateCards(left){if(cardNavigation)cardNavigation(left);else track.scrollTo({left,behavior:reduce.matches?'instant':'smooth'})}
if(track&&controls&&cards.length){
 const maxScroll=()=>Math.max(0,track.scrollWidth-track.clientWidth);
 function updateCarousel(){
  const max=maxScroll(),left=clamp(track.scrollLeft,0,max);
  controls.hidden=max<=2;
  prev.disabled=left<=2;next.disabled=left>=max-2;
  const ratio=track.clientWidth/Math.max(1,track.scrollWidth);
  bar.style.width=(ratio*100)+'%';
  bar.style.left=((1-ratio)*(max>0?left/max:0)*100)+'%';
 }
 function cardPositions(){return [...new Set([0,...cards.map(c=>Math.round(clamp(c.offsetLeft-cards[0].offsetLeft,0,maxScroll()))),maxScroll()])].sort((a,b)=>a-b)}
 function go(dir){
  const x=track.scrollLeft,positions=cardPositions(),target=dir>0?positions.find(p=>p>x+6):positions.slice().reverse().find(p=>p<x-6);
  navigateCards(target??(dir>0?maxScroll():0));
 }
 prev.addEventListener('click',()=>go(-1));next.addEventListener('click',()=>go(1));
 track.addEventListener('keydown',e=>{if(e.target!==track||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();if(e.key==='Home'||e.key==='End')navigateCards(e.key==='End'?maxScroll():0);else go(e.key==='ArrowRight'?1:-1)});
 track.addEventListener('scroll',updateCarousel,{passive:true});
 if(window.ResizeObserver)new ResizeObserver(updateCarousel).observe(track);
 addEventListener('resize',updateCarousel,{passive:true});
 document.fonts?.ready.then(updateCarousel);updateCarousel();
 // Mouse can drag the cards, without intercepting vertical wheel or native touch.
 let drag=null;
 track.addEventListener('pointerdown',e=>{if(cardNavigation||e.pointerType!=='mouse'||e.button!==0||e.target.closest('a,button'))return;drag={id:e.pointerId,x:e.clientX,left:track.scrollLeft,moved:false}});
 track.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(!drag.moved&&Math.abs(dx)<7)return;if(!drag.moved){drag.moved=true;track.classList.add('dragging');track.setPointerCapture(e.pointerId)}e.preventDefault();track.scrollLeft=drag.left-dx});
 function releaseDrag(e){if(!drag||e.pointerId!==drag.id)return;drag=null;track.classList.remove('dragging')}
 track.addEventListener('pointerup',releaseDrag);track.addEventListener('pointercancel',releaseDrag);track.addEventListener('lostpointercapture',releaseDrag);
 track.addEventListener('pointerleave',e=>{if(drag&&!drag.moved)releaseDrag(e)});
}
if(reduce.matches||!window.gsap||!window.ScrollTrigger)return;
const g=window.gsap,ST=window.ScrollTrigger;
g.registerPlugin(ST);if(window.ScrollSmoother)g.registerPlugin(window.ScrollSmoother);ST.config({ignoreMobileResize:true});
root.classList.add('js','tf-motion');root.dataset.motionEngine='GSAP '+g.version;
const desktop=innerWidth>=900&&fine.matches,content=$('#smooth-content'),frame=$('.hero-frame'),manifestoFrame=$('.manifesto-frame');
let stableWidth=document.documentElement.clientWidth,stableHeight=innerHeight;const vh=()=>desktop?innerHeight:stableHeight;
let smoother=null;
if(desktop&&window.ScrollSmoother){try{smoother=ScrollSmoother.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:1.12,smoothTouch:0,effects:false,normalizeScroll:false});}catch(e){console.warn('Native scroll fallback',e)}}
// Smooth anchor navigation without replacing touch momentum or breaking native sticky.
let anchorTween=null;
function cancelAnchor(){anchorTween?.kill();anchorTween=null}
['wheel','touchstart','pointerdown'].forEach(ev=>addEventListener(ev,cancelAnchor,{passive:true}));
addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(e.key))cancelAnchor()});
const scrollToElement=(el,offset=90)=>{
 if(!el)return;cancelAnchor();
 const y=el.getBoundingClientRect().top;
 const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 const dest=clamp(y+(smoother?-content.getBoundingClientRect().top:scrollY)-offset,0,max);
 if(smoother){smoother.scrollTo(dest,true);return}
 const state={y:scrollY},distance=Math.abs(dest-state.y);
 if(distance<2){window.scrollTo({top:dest,behavior:'auto'});return}
 anchorTween=g.to(state,{y:dest,duration:clamp(.32+distance/3200,.36,.86),ease:'power3.inOut',onUpdate:()=>window.scrollTo({top:state.y,behavior:'auto'}),onComplete:()=>{anchorTween=null}});
};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const el=document.getElementById(id.slice(1));if(!el)return;e.preventDefault();scrollToElement(el,id==='#inicio'?0:95);history.replaceState(null,'',id)}));
// Film frames. Pin the unscaled section, animate only the internal frame, keeping text and
// optical planes intact. On touch devices native scroll remains active, with a short scrub.
if(desktop){
 const h=g.timeline({scrollTrigger:{id:'tf-hero-film',trigger:hero,start:'top top',end:()=>'+='+Math.round(innerHeight*.78),pin:true,scrub:.65,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:10}});
 h.to(frame,{scale:.84,borderRadius:30,ease:'none',duration:1},0);
}else{
 g.to(frame,{scale:.94,borderRadius:18,ease:'none',scrollTrigger:{id:'tf-hero-film-mobile',trigger:hero,start:'top top',end:'bottom 42%',scrub:.45,invalidateOnRefresh:true}});
}

// LP02: keep the supplied portrait intact, avoiding old subject layers or doubled silhouettes.
// The photograph, optical foreground and pointer-controlled light travel independently.
const depth=$('.hero-depth'),photo=$('.hero-image'),foreground=$('.depth-foreground');
if(innerWidth>720&&fine.matches){
 const img=$('.hero-image img');
 const prepare=()=>{depth.classList.add('ready');g.set(photo,{scale:1.035});g.fromTo(photo,{scale:1.075},{scale:1.035,duration:1.5,ease:'power3.out'});};
 if(img.decode)img.decode().then(prepare).catch(()=>{});else if(img.complete)prepare();else img.addEventListener('load',prepare,{once:true});
 const px=g.quickTo(photo,'x',{duration:.85,ease:'power3.out'}),py=g.quickTo(photo,'y',{duration:.85,ease:'power3.out'}),fx=g.quickTo(foreground,'x',{duration:.85,ease:'power3.out'}),fy=g.quickTo(foreground,'y',{duration:.85,ease:'power3.out'});
 let visible=true;new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)resetOptics()}).observe(hero);
 function resetOptics(){px(0);py(0);fx(0);fy(0);hero.style.setProperty('--lx','75%');hero.style.setProperty('--ly','20%')}
 hero.addEventListener('pointermove',e=>{if(!visible||e.pointerType==='touch'||!depth.classList.contains('ready')||innerWidth<=720)return;const r=frame.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width)*2-1,y=clamp((e.clientY-r.top)/r.height)*2-1;px(x*-10);py(y*-6);fx(x*36);fy(y*22);hero.style.setProperty('--lx',((x+1)*50)+'%');hero.style.setProperty('--ly',((y+1)*50)+'%')},{passive:true});
 hero.addEventListener('pointerleave',resetOptics);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetOptics()});
}
// Services: the complete viewport scene stays anchored while the track travels.
const servicesSection=$('#atuacao'),servicesScene=$('.services-scene');
let scenePinned=false,servicesTravel=0,servicesShift=-1;
function servicesScrollPosition(sectionTop,travel){return clamp(-sectionTop,0,Math.max(0,travel))}
function syncServicesScene(){
 if(!scenePinned)return;
 const y=servicesScrollPosition(servicesSection.getBoundingClientRect().top,servicesTravel);
 // Desktop uses the already-smoothed viewport coordinate, not native sticky inside a transformed wrapper.
 if(desktop){
  const shift=Math.round(y*10)/10;
  if(shift!==servicesShift){servicesShift=shift;servicesScene.style.setProperty('--services-shift',shift+'px')}
 }
 const x=Math.round(y);
 if(Math.abs(track.scrollLeft-x)>.5)track.scrollLeft=x;
}
function configureServicesScene(){
 // Pin only where every part of the composition actually fits. Short screens retain manual navigation.
 const screenHeight=desktop?innerHeight:stableHeight;
 const eligible=screenHeight>=520&&(desktop||(!desktop&&stableWidth<=720));
 const wasPinned=scenePinned;
 scenePinned=false;cardNavigation=null;
 if(eligible){
  servicesSection.style.setProperty('--services-screen-height',screenHeight+'px');
  servicesSection.classList.add('is-scrollytelling');
  servicesSection.classList.toggle('is-desktop-scene',desktop);
  const height=servicesScene.offsetHeight,travel=Math.max(0,track.scrollWidth-track.clientWidth);
  if(height<=screenHeight+3&&travel>2){
   servicesTravel=travel;scenePinned=true;
   servicesSection.style.setProperty('--services-scene-height',height+'px');
   servicesSection.style.setProperty('--services-scroll-distance',travel+'px');
   cardNavigation=x=>scrollToElement(servicesSection,-clamp(x,0,servicesTravel));
   syncServicesScene();return;
  }
 }
 servicesSection.classList.remove('is-scrollytelling','is-desktop-scene');
 ['--services-screen-height','--services-scene-height','--services-scroll-distance'].forEach(k=>servicesSection.style.removeProperty(k));
 servicesScene.style.removeProperty('--services-shift');servicesShift=-1;
 if(wasPinned)track.scrollLeft=0;
}
configureServicesScene();
ST.addEventListener('refreshInit',configureServicesScene);
track.addEventListener('focusin',e=>{
 if(!scenePinned)return;
 const card=e.target.closest('.service');if(!card)return;
 const x=clamp(card.offsetLeft-cards[0].offsetLeft,0,servicesTravel),y=servicesScrollPosition(servicesSection.getBoundingClientRect().top,servicesTravel);
 if(Math.abs(x-y)>6)cardNavigation(x);
});
// Text engine — real character-by-character visibility, no opacity ghosts and no layout reflow.
// All editorial text is registered; visible navigation and action labels remain immediately operable.
const textEntries=[];
function wrapLabel(el,cls){
 const label=document.createElement('span');label.className=cls;
 const nodes=Array.from(el.childNodes).filter(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());
 if(!nodes.length)return null;nodes.forEach(n=>label.append(n));el.append(label);return label;
}
$$('.eyebrow').forEach(el=>wrapLabel(el,'eyebrow-label'));
$$('.faq-list summary').forEach(el=>{const label=wrapLabel(el,'summary-label');if(label)el.prepend(label)});
function split(el){
 if(!el||el.dataset.split)return null;
 const label=el.textContent.trim();if(!label)return null;
 el.dataset.split='1';el.dataset.readText=label;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[],chars=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
  if(node.parentElement.closest('svg,.sr-copy'))continue;
  const frag=document.createDocumentFragment();
  for(const word of node.textContent.split(/(\s+)/)){
   if(!word)continue;if(/^\s+$/.test(word)){frag.append(word);continue}
   const w=document.createElement('span');w.className='word-group';w.setAttribute('aria-hidden','true');
   for(const ch of Array.from(word)){const span=document.createElement('span');span.className='motion-char';span.textContent=ch;w.append(span);chars.push(span)}frag.append(w);
  }node.replaceWith(frag);
 }
 if(!chars.length)return null;
 const sr=document.createElement('span');sr.className='sr-copy';sr.textContent=label;
 el.append(sr);if(/^H[1-6]$/.test(el.tagName))el.setAttribute('aria-label',label);
 return {el,chars,count:chars.length,last:-1};
}
function paintText(entry,p){
 if(!entry)return;const n=entry.chars.length,k=Math.floor(clamp(p)*n+1e-6);
 if(k===entry.last)return;
 const from=entry.last<0?0:Math.min(k,entry.last),to=entry.last<0?n:Math.max(k,entry.last);
 for(let j=from;j<to;j++)entry.chars[j].style.visibility=j<k?'visible':'hidden';
 entry.last=k;entry.el.dataset.typed=k===n?'complete':String(k);
}
const targets=$$('main h1,main h2,main h3,main p:not(.eyebrow):not(.journey-word):not(.faq-answer-action),.eyebrow-label,.about-details>span,.hero-credential,.photo-label strong,.photo-label span,.contact-links>span,.footer-note');
const opening=[],manifestEntries=[];
for(const el of targets){
 if(el.closest('.hero')){const e=split(el);if(e)opening.push(e);continue}
 if(el.closest('.manifesto')){const e=split(el);if(e)manifestEntries.push(e);continue}
 const entry=split(el);if(entry){entry.card=el.closest('.service');entry.footer=!!el.closest('footer');textEntries.push(entry)}
}
// Title first, supporting copy next; if navigation starts mid-page the opening never blocks reading.
if(scrollY<50&&!location.hash&&!document.hidden){
 const open=g.timeline({defaults:{ease:'none'}});
 opening.forEach(e=>paintText(e,0));
 opening.forEach((e,i)=>{const state={p:0};open.to(state,{p:1,duration:Math.min(.9,Math.max(.22,e.chars.length*.009)),onUpdate:()=>paintText(e,state.p)},i===0?0:i===1?.12:i===2?.52:.95)});
 const finishOpening=()=>{if(scrollY<=45)return;open.progress(1);opening.forEach(e=>paintText(e,1));removeEventListener('scroll',finishOpening)};
 addEventListener('scroll',finishOpening,{passive:true});
}else opening.forEach(e=>paintText(e,1));
const manifestTitle=manifestEntries.find(e=>e.el.matches('h2')),manifestEyebrow=manifestEntries.find(e=>e.el.matches('.eyebrow-label')),manifestBody=manifestEntries.find(e=>e.el.matches('p'));
// The film shares the manifesto timeline; no independent playback or scroll listener.
const manifestoVideo=$('.manifesto-video');
const manifestVideoState={p:0};
let filmWanted=0,filmRAF=0,filmLoaded=false;
function seekManifestFilm(){
 if(!manifestoVideo||manifestoVideo.seeking||!Number.isFinite(manifestoVideo.duration)||manifestoVideo.duration<=0)return;
 const fps=24;
 const lastFrame=Math.max(0,Math.ceil(manifestoVideo.duration*fps-1e-6)-1);
 const t=Math.round(clamp(filmWanted)*lastFrame)/fps;
 if(Math.abs(manifestoVideo.currentTime-t)>1/(fps*2)){
  try{manifestoVideo.currentTime=t}catch(e){/* Poster stays available until the browser can seek. */}
 }
}
function renderManifestFilm(p){
 filmWanted=clamp(p);
 if(!filmRAF)filmRAF=requestAnimationFrame(()=>{filmRAF=0;seekManifestFilm()});
}
if(manifestoVideo){
 // Responsive art direction: only fetch the video matching the current viewport.
 const filmWide=matchMedia('(min-width: 900px)');
 const selectManifestSource=()=>{
  if(!filmLoaded)return;
  const source=filmWide.matches?manifestoVideo.dataset.desktopSrc:manifestoVideo.dataset.src;
  if(manifestoVideo.dataset.activeSrc===source)return;
  manifestoVideo.classList.remove('is-ready');
  manifestoVideo.dataset.activeSrc=source;
  manifestoVideo.poster=filmWide.matches?manifestoVideo.dataset.desktopPoster:manifestoVideo.dataset.poster;
  manifestoVideo.src=source;manifestoVideo.load();
 };
 const loadManifestFilm=()=>{
  if(filmLoaded)return;filmLoaded=true;
  manifestoVideo.muted=true;manifestoVideo.defaultMuted=true;manifestoVideo.preload='auto';
  selectManifestSource();
 };
 if(filmWide.addEventListener)filmWide.addEventListener('change',selectManifestSource);
 else filmWide.addListener(selectManifestSource);
 manifestoVideo.addEventListener('loadedmetadata',seekManifestFilm);
 manifestoVideo.addEventListener('loadeddata',()=>{manifestoVideo.classList.add('is-ready');seekManifestFilm()});
 manifestoVideo.addEventListener('seeked',()=>{if(manifestoVideo.readyState>=2)manifestoVideo.classList.add('is-ready');seekManifestFilm()});
 manifestoVideo.addEventListener('error',()=>manifestoVideo.classList.remove('is-ready'));
 if('IntersectionObserver' in window){
  const mediaObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){mediaObserver.disconnect();loadManifestFilm()}},{rootMargin:'900px 0px'});
  mediaObserver.observe(manifesto);
 }else loadManifestFilm();
}
const manifestTyping={p:0};
function renderManifest(p){
 paintText(manifestEyebrow,clamp(p/.14));paintText(manifestTitle,clamp((p-.12)/.65));paintText(manifestBody,clamp((p-.69)/.31));
}
const nativeFilm=!desktop&&vh()>=450;
const manifestDistance=()=>Math.round(vh()*(desktop?1.66:1.25));
if(nativeFilm){manifesto.classList.add('is-native-film');manifesto.style.setProperty('--manifesto-travel',manifestDistance()+'px')}
g.set(manifestoFrame,{scale:desktop?.84:.92,borderRadius:desktop?28:18,force3D:true});
renderManifest(0);
const m=g.timeline({defaults:{ease:'none'},scrollTrigger:{
 id:'tf-manifesto-film',trigger:manifesto,
 start:desktop||nativeFilm?'top top':'top bottom',
 end:desktop||nativeFilm?()=>'+='+manifestDistance():'bottom top',
 pin:desktop,pinSpacing:desktop,scrub:desktop?.55:true,anticipatePin:desktop?1:0,invalidateOnRefresh:true,refreshPriority:4
}});
m.to(manifestoFrame,{scale:1,borderRadius:0,duration:.28,ease:'sine.inOut'},0)
 .to(manifestTyping,{p:1,duration:.42,onUpdate:()=>renderManifest(manifestTyping.p),onComplete:()=>renderManifest(1),onReverseComplete:()=>renderManifest(0)},.28)
 .to({}, {duration:.07},.70)
 .to(manifestoFrame,{scale:desktop?.84:.92,borderRadius:desktop?28:18,duration:.23,ease:'sine.inOut'},.77);
if(desktop)m.to($('.manifesto-image'),{scale:1.08,duration:.42,ease:'sine.inOut'},.28).to($('.manifesto-image'),{scale:1.035,duration:.23,ease:'sine.inOut'},.77);
// Hold the opening gesture during expansion, advance with the letters, finish on retraction.
m.to(manifestVideoState,{p:.10,duration:.28,onUpdate:()=>renderManifestFilm(manifestVideoState.p)},0)
 .to(manifestVideoState,{p:.85,duration:.42,onUpdate:()=>renderManifestFilm(manifestVideoState.p)},.28)
 .to(manifestVideoState,{p:1,duration:.30,onUpdate:()=>renderManifestFilm(manifestVideoState.p),onComplete:()=>renderManifestFilm(1)},.70);
m.eventCallback('onReverseComplete',()=>renderManifestFilm(0));
// Footer copy must finish even when no more scroll distance is available, including short screens.
function startFooterTyping(entry){
 if(entry.footerStarted)return;entry.footerStarted=true;
 const state={p:Math.max(0,entry.last/Math.max(1,entry.count))};
 paintText(entry,state.p);
 g.to(state,{p:1,duration:clamp(entry.count*.011,.45,1.15),ease:'none',onUpdate:()=>paintText(entry,state.p),onComplete:()=>paintText(entry,1)});
}
const footerEntries=textEntries.filter(e=>e.footer);
if(window.IntersectionObserver){
 const footerTrigger=new IntersectionObserver(entries=>entries.forEach(item=>{
  if(!item.isIntersecting)return;
  const entry=footerEntries.find(e=>e.el===item.target);if(entry)startFooterTyping(entry);footerTrigger.unobserve(item.target);
 }),{threshold:0.08});
 footerEntries.forEach(e=>footerTrigger.observe(e.el));
}
let textPosition='';
function updateText(force=false){
 const h=vh(),visibleH=innerHeight,contentBox=content.getBoundingClientRect();
 const atEnd=scrollY>=document.documentElement.scrollHeight-visibleH-4||contentBox.bottom<=visibleH+4;
 const pos=contentBox.top.toFixed(1)+'|'+($('.services')?.scrollLeft||0)+'|'+innerWidth+'|'+visibleH+'|'+atEnd;
 if(!force&&pos===textPosition)return;textPosition=pos;
 // Read all positions before writing visibility to avoid per-character layout measurements.
 const samples=[];
 for(const e of textEntries){const r=e.el.getBoundingClientRect();if(!r.width||!r.height)continue;
  if(e.footer){if(!e.footerStarted&&(atEnd||(r.top<visibleH-8&&r.bottom>0)))startFooterTyping(e);else if(!e.footerStarted)paintText(e,0);continue}
  let p=clamp((h*.97-r.top)/(h*.29));
  if(e.card){const viewport=$('.services-viewport').getBoundingClientRect(),card=e.card.getBoundingClientRect();const across=clamp((viewport.right-card.left)/(Math.min(card.width,viewport.width)*.78));if(scenePinned&&servicesSection.getBoundingClientRect().top<=1)p=1;p=Math.min(p,across)}
  if(e.el.closest('details[open]')&&e.el.matches('p'))p=1;
  if(e.el.contains(document.activeElement)||e.card?.contains(document.activeElement))p=1;
  samples.push([e,1-(1-p)*(1-p)]);
 }
 for(const [e,p] of samples)paintText(e,p);
}
document.addEventListener('focusin',()=>updateText(true));
// Pinned journey + active step, predecoded crossfades, progress rail, clickable navigation.
const process=$('#processo'),heading=$('.process-heading'),visual=$('.process-visual'),grid=$('.process-grid'),steps=$('.steps'),journeyTrack=$('.journey-track'),journeyEnd=$('.journey-endpoint'),markers=$$('.step-number'),rail=$('.step-nav-rail i'),photoProgress=$('.photo-progress'),cap=$('.process-photo figcaption');
let active=-1,requested=-1;
function setStep(i){if(i===active)return;active=i;stepEls.forEach((el,j)=>{el.classList.toggle('active',i===j);el.classList.toggle('is-complete',j<i)});stepBtns.forEach((b,j)=>{j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');b.classList.toggle('is-complete',j<i)});requested=i;const im=figs[i];im.loading='eager';const ready=im.decode?im.decode().catch(()=>{}):Promise.resolve();ready.then(()=>{if(requested!==i||!im.naturalWidth)return;figs.forEach((f,j)=>{if(j===i){f.classList.add('is-current');g.set(f,{visibility:'visible',zIndex:2});g.to(f,{opacity:1,duration:.55,overwrite:true});}else{f.classList.remove('is-current');g.set(f,{zIndex:1});g.to(f,{opacity:0,duration:.55,overwrite:true,onComplete:()=>{if(requested!==j)g.set(f,{visibility:'hidden'})}})}});cap.textContent=$('h3',stepEls[i]).dataset.readText||$('h3',stepEls[i]).textContent});}
setStep(0);
let pin=null;
if(desktop){
 pin=ST.create({id:'tf-pinned-journey',trigger:grid,start:'top top+=102',end:()=>'+='+Math.max(1,journeyTrack.offsetHeight-heading.offsetHeight),pin:heading,pinSpacing:false,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:3});
}
let processVisible=false,pendingJump=null;
new IntersectionObserver(([e])=>{processVisible=e.isIntersecting;if(processVisible){figs.forEach(im=>{im.loading='eager';im.decode?.().catch(()=>{})});updateStep()}},{rootMargin:'220px'}).observe(process);
function stepFocal(){
 return desktop?clamp(heading.getBoundingClientRect().top+150,180,vh()*.58):clamp(visual.getBoundingClientRect().bottom+54,vh()*.42,vh()*.82);
}
// A continuous line follows the visitor, not discrete jumps between numbers.
function journeyState(focal,start,last,end,wordDistance){
 const track=clamp((focal-start)/Math.max(1,end-start));
 const rail=clamp((focal-start)/Math.max(1,last-start));
 const word=clamp((focal-end)/Math.max(1,wordDistance));
 return {track,rail,word,underline:clamp((word-.57)/.43)};
}
let journeyGeometry='',journeyPaint='';
function renderJourney(focal){
 const center=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2};
 const start=center(markers[0]),last=center(markers[markers.length-1]),end=center(journeyEnd);
 const origin=journeyTrack.getBoundingClientRect().top,h=vh();
 const geometry=Math.round(start-origin)+'|'+Math.round(end-start);
 const state=journeyState(Math.max(focal,h*.67),start,last,end,Math.min(80,h*.11));
 const paint=[state.track,state.rail,state.word,state.underline].map(p=>p.toFixed(4));
 if(geometry!==journeyGeometry){journeyGeometry=geometry;journeyTrack.style.setProperty('--journey-start',Math.round(start-origin)+'px');journeyTrack.style.setProperty('--journey-height',Math.max(1,Math.round(end-start))+'px')}
 if(paint.join('|')===journeyPaint)return;journeyPaint=paint.join('|');
 journeyTrack.style.setProperty('--journey-progress',paint[0]);journeyTrack.style.setProperty('--journey-word',paint[2]);journeyTrack.style.setProperty('--journey-underline',paint[3]);
 rail.style.transform='scaleX('+paint[1]+')';photoProgress.style.transform='scaleX('+(0.2+state.rail*.8).toFixed(4)+')';
}
function updateStep(){
 if(!processVisible)return;
 const focal=stepFocal();let best=0;
 for(let i=stepEls.length-1;i>=0;i--){if(stepEls[i].getBoundingClientRect().top<=focal){best=i;break}}
 renderJourney(focal);setStep(pendingJump===null?best:pendingJump);
}
stepBtns.forEach((btn,i)=>btn.addEventListener('click',()=>{
 pendingJump=i;setStep(i);clearTimeout(updateStep.jumpTimer);
 const off=desktop?182:Math.min(vh()*.8,Math.max(70,visual.offsetHeight+parseFloat(getComputedStyle(visual).top||'66')+28));
 scrollToElement(stepEls[i],off);updateStep.jumpTimer=setTimeout(()=>{pendingJump=null;updateStep()},950)
}));
// Continuous three-tone canvas. Positions cached on refresh, including GSAP's pin spacers.
const canvasPaper=$('.canvas-paper'),canvasIvory=$('.canvas-ivory');
const sceneEls=[hero,$('#atuacao'),manifesto,process,$('#sobre'),$('#duvidas'),$('#contato')];
const types=[0,1,0,0,1,2,0];let starts=[],lastTheme=-1,lastP=-1,lastI=-1;
function setPalette(light){const v=light?['#2a211c','#6c5b50','#8b5036','#bca994']:['#f8eee3','#dac8bb','#e7b793','#c7a38b55'];['--motion-fg','--motion-muted','--motion-accent','--motion-line'].forEach((k,i)=>root.style.setProperty(k,v[i]))}
function measure(){const origin=content.getBoundingClientRect().top;starts=sceneEls.map(el=>{const parent=el.parentElement;const box=parent&&parent.classList.contains('pin-spacer')?parent:el;return box.getBoundingClientRect().top-origin});updateTheme();updateText(true)}
function smoothstep(x){x=clamp(x);return x*x*(3-2*x)}
function updateTheme(){if(starts.length!==types.length)return;const cursor=-content.getBoundingClientRect().top+vh()*.52;const maxSpread=Math.min(420,vh()*.45);let a=types[0],b=a,t=0;for(let i=1;i<starts.length;i++){const boundary=starts[i],spread=Math.max(1,Math.min(maxSpread,(boundary-starts[i-1])*.49,i+1<starts.length?(starts[i+1]-boundary)*.49:Infinity));if(cursor<boundary-spread)break;if(cursor<=boundary+spread){a=types[i-1];b=types[i];t=smoothstep((cursor-boundary+spread)/(spread*2));break}a=b=types[i];t=0}const w=[0,0,0];w[a]+=1-t;w[b]+=t;/* Finish the last transition within the available scroll range, even on short pages. */const bottomGap=Math.max(0,content.getBoundingClientRect().bottom-innerHeight);const finish=cursor>=starts[starts.length-1]-vh()*.45?1-smoothstep(bottomGap/Math.max(1,Math.min(420,vh()*.45))):0;w[0]=w[0]*(1-finish)+finish;w[1]*=1-finish;w[2]*=1-finish;const atmosphere=$('.canvas-atmosphere');if(atmosphere&&desktop)atmosphere.style.opacity=(1-finish).toFixed(3);const p=w[1],iv=w[2];if(Math.abs(lastP-p)>.002||Math.abs(lastI-iv)>.002){const paperOpacity=p/(1-iv||1);canvasPaper.style.opacity=clamp(paperOpacity).toFixed(3);canvasIvory.style.opacity=iv.toFixed(3);lastP=p;lastI=iv;const rgb=[42,32,28].map((v,j)=>Math.round(v*w[0]+[246,240,231][j]*p+[233,221,208][j]*iv));process.style.setProperty('--process-surface','rgb('+rgb.join(',')+')')}const light=p+iv;let theme=lastTheme;if(light>.61)theme=1;else if(light<.43)theme=0;if(theme!==lastTheme){lastTheme=theme;setPalette(theme===1)}}
setPalette(false);
// A soft independent atmosphere follows mouse movement across the page without repainting the canvas.
if(desktop){
 const atmosphere=$('.canvas-atmosphere'),ax=g.quickTo(atmosphere,'x',{duration:1.15,ease:'power3.out'}),ay=g.quickTo(atmosphere,'y',{duration:1.15,ease:'power3.out'});
 g.set(atmosphere,{opacity:1});
 document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||document.hidden)return;ax((e.clientX-innerWidth*.5)*.25);ay((e.clientY-innerHeight*.5)*.25)},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){ax(0);ay(0)}});
}
// Desktop FAQ: keep the editorial introduction anchored while the questions pass.
 // Read the rendered grid position (including ScrollSmoother), without creating a pin spacer.
const faqGrid=$('.faq-grid'),faqIntro=$('.faq-intro');
let faqY=-1;
function syncFaqIntro(){
 if(!desktop||!faqGrid||!faqIntro)return;
 const r=faqGrid.getBoundingClientRect();
 const h=faqIntro.offsetHeight,screen=innerHeight;
 const inset=Math.min(80,Math.max(24,(screen-h)/2));
 const limit=Math.max(0,faqGrid.offsetHeight-h);
 // If the introduction does not fit, leave it in normal flow for full readability.
 const y=h<=screen-48?Math.round(clamp(inset-r.top,0,limit)*10)/10:0;
 if(y===faqY)return;faqY=y;
 faqIntro.style.transform=y?'translate3d(0,'+y+'px,0)':'none';
}
ST.addEventListener('refresh',measure);g.ticker.add(()=>{syncServicesScene();syncFaqIntro();updateTheme();updateStep();updateText()});
measure();
if(fine.matches){
 cards.forEach(card=>{const mx=g.quickTo(card,'rotationY',{duration:.35,ease:'power2.out'}),my=g.quickTo(card,'rotationX',{duration:.35,ease:'power2.out'});g.set(card,{transformPerspective:800});card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width),y=clamp((e.clientY-r.top)/r.height);card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');mx((x-.5)*9);my((.5-y)*8)},{passive:true});card.addEventListener('pointerleave',()=>{mx(0);my(0)})});
 $$('.button').forEach(btn=>{const x=g.quickTo(btn,'x',{duration:.4,ease:'power3.out'}),y=g.quickTo(btn,'y',{duration:.4,ease:'power3.out'});btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.095);y((e.clientY-r.top-r.height/2)*.16)},{passive:true});btn.addEventListener('pointerleave',()=>{x(0);y(0)})});
}
$$('.button,.round-control,.service>a').forEach(el=>{el.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=el.getBoundingClientRect(),wave=document.createElement('span');wave.className='click-wave';wave.style.left=e.clientX-r.left-6+'px';wave.style.top=e.clientY-r.top-6+'px';el.append(wave);g.fromTo(wave,{scale:0,opacity:.2},{scale:Math.max(r.width,r.height)/5,opacity:0,duration:.65,ease:'power2.out',onComplete:()=>wave.remove()});g.fromTo(el,{scale:.965},{scale:1,duration:.55,ease:'elastic.out(1,.65)',overwrite:'auto'})})});
onFaqAnswer=d=>{const entry=textEntries.find(e=>e.el===$('p',d));if(entry)paintText(entry,1)};
let faqRefreshTimer=0;
onFaqLayout=()=>{clearTimeout(faqRefreshTimer);faqRefreshTimer=setTimeout(()=>{ST.refresh();measure();updateText(true)},70)};
$$('.about-photo,.profile-card').forEach(el=>g.fromTo(el,{y:24,opacity:.55},{y:0,opacity:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',end:'top 55%',scrub:.65}}));
// Re-evaluate breakpoint/assistive-motion changes to avoid stale pins.
let wasDesktop=desktop;let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{const width=document.documentElement.clientWidth;if((innerWidth>=900&&fine.matches)!==wasDesktop){location.reload();return}if(desktop||width!==stableWidth){stableWidth=width;stableHeight=innerHeight;if(nativeFilm)manifesto.style.setProperty('--manifesto-travel',manifestDistance()+'px');ST.refresh()}},280)},{passive:true});
reduce.addEventListener('change',()=>location.reload());
Promise.allSettled([document.fonts?.ready,...figs.map(im=>im.decode?.())]).then(()=>{ST.refresh();measure();updateStep();updateText(true)});
addEventListener('load',()=>{ST.refresh();measure()},{once:true});
ST.sort();ST.refresh();updateText(true);
})();
