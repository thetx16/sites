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
function headerState(){header.classList.toggle('stuck',window.scrollY>100)}
addEventListener('scroll',headerState,{passive:true});headerState();
$$('.faq-list details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)$$('.faq-list details[open]').filter(o=>o!==d).forEach(o=>o.open=false)}));
if(reduce.matches||!window.gsap||!window.ScrollTrigger)return;
const g=window.gsap,ST=window.ScrollTrigger;
g.registerPlugin(ST);if(window.ScrollSmoother)g.registerPlugin(window.ScrollSmoother);
root.classList.add('js','tf-motion');root.dataset.motionEngine='GSAP '+g.version;
const desktop=innerWidth>=900&&fine.matches,content=$('#smooth-content'),frame=$('.hero-frame'),manifestoFrame=$('.manifesto-frame');
let smoother=null;
if(desktop&&window.ScrollSmoother){try{smoother=ScrollSmoother.create({wrapper:'#smooth-wrapper',content:'#smooth-content',smooth:.85,smoothTouch:0,effects:false,normalizeScroll:false});}catch(e){console.warn('Native scroll fallback',e)}}
const scrollToElement=(el,offset=90)=>{if(!el)return;let dest=Math.max(0,el.getBoundingClientRect().top+(smoother?smoother.scrollTop():scrollY)-offset);if(smoother){smoother.scrollTo(dest,true)}else window.scrollTo({top:dest,behavior:'smooth'})};
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length<2)return;const el=document.getElementById(id.slice(1));if(!el)return;e.preventDefault();scrollToElement(el,id==='#inicio'?0:95);history.replaceState(null,'',id)}));
// Film frames. Pin the unscaled section, animate only the internal frame, keeping text and
// optical planes intact. On touch devices native scroll remains active, with a short scrub.
if(desktop){
 const h=g.timeline({scrollTrigger:{id:'tf-hero-film',trigger:hero,start:'top top',end:()=>'+='+Math.round(innerHeight*.78),pin:true,scrub:.65,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:10}});
 h.to(frame,{scale:.84,borderRadius:30,ease:'none',duration:1},0).to($('.down'),{opacity:0,duration:.4,ease:'none'},.3);
}else{
 g.to(frame,{scale:.94,borderRadius:18,ease:'none',scrollTrigger:{id:'tf-hero-film-mobile',trigger:hero,start:'top top',end:'bottom 42%',scrub:.45,invalidateOnRefresh:true}});
}
g.fromTo($('.hero-copy'),{opacity:0,y:22},{opacity:1,y:0,duration:1,ease:'power3.out',delay:.12,clearProps:'opacity,transform'});
// Three optical planes from the same master. A static photo never disappears until both layers decode.
const depth=$('.hero-depth'),planes=[$('.depth-bg'),$('.depth-person'),$('.depth-foreground')];
if(innerWidth>720){
 Promise.all(planes.slice(0,2).map(im=>im.decode?im.decode():new Promise(res=>{if(im.complete)res();else im.onload=res}))).then(()=>{
   depth.classList.add('ready');g.set(planes,{scale:1.05});g.fromTo(planes,{scale:1.11},{scale:1.05,duration:1.5,ease:'power3.out'});
 }).catch(()=>{});
}
if(fine.matches){
 const setters=planes.map(el=>({x:g.quickTo(el,'x',{duration:.85,ease:'power3.out'}),y:g.quickTo(el,'y',{duration:.85,ease:'power3.out'})}));
 let visible=true;new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(!visible)resetOptics()}).observe(hero);
 function resetOptics(){setters.forEach(p=>{p.x(0);p.y(0)})}
 hero.addEventListener('pointermove',e=>{if(!visible||e.pointerType==='touch'||!depth.classList.contains('ready'))return;const r=frame.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width)*2-1,y=clamp((e.clientY-r.top)/r.height)*2-1;[-30,13,49].forEach((v,i)=>{setters[i].x(x*v);setters[i].y(y*v*.62)});hero.style.setProperty('--lx',((x+1)*50)+'%');hero.style.setProperty('--ly',((y+1)*50)+'%')},{passive:true});
 hero.addEventListener('pointerleave',resetOptics);document.addEventListener('visibilitychange',()=>{if(document.hidden)resetOptics()});
}
// Reversible word/character reveals preserve the source text and emphasis, including accessible labels.
function split(el){if(!el||el.dataset.split)return [];el.dataset.split='1';el.setAttribute('aria-label',el.textContent);const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);const all=[];nodes.forEach(node=>{const frag=document.createDocumentFragment();node.textContent.split(/(\s+)/).forEach(word=>{if(!word)return;if(/^\s+$/.test(word)){frag.append(word);return}const wrap=document.createElement('span');wrap.className='word-group';wrap.setAttribute('aria-hidden','true');Array.from(word).forEach(c=>{const span=document.createElement('span');span.className='motion-char';span.textContent=c;wrap.append(span);all.push(span)});frag.append(wrap)});node.replaceWith(frag)});return all}
$$('section h2').filter(h=>!h.closest('.manifesto')&&!h.closest('.process-heading')).forEach(h=>{const chars=split(h);if(chars.length)g.fromTo(chars,{opacity:.22,y:7},{opacity:1,y:0,stagger:.022,ease:'none',scrollTrigger:{trigger:h,start:'top 92%',end:'top 56%',scrub:.55}})});
const manifestTitle=$('.manifesto h2'),letters=split(manifestTitle);
if(desktop){
 g.set(manifestoFrame,{scale:.86,borderRadius:28});
 const m=g.timeline({scrollTrigger:{id:'tf-manifesto-film',trigger:manifesto,start:'top top+=16',end:()=>'+='+Math.round(innerHeight*1.15),pin:true,scrub:.7,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:5}});
 m.to(manifestoFrame,{scale:1,borderRadius:0,duration:.7,ease:'none'},0)
 .fromTo(letters,{opacity:.14},{opacity:1,stagger:{amount:.75},duration:.22,ease:'none'},.15)
 .to($('.manifesto-image'),{scale:1.105,duration:1.65,ease:'none'},0)
 .to(manifestoFrame,{scale:.87,borderRadius:28,duration:.65,ease:'none'},1.15);
}else{
 g.fromTo(manifestoFrame,{scale:.94,borderRadius:16},{scale:1,borderRadius:0,scrollTrigger:{trigger:manifesto,start:'top 90%',end:'top 25%',scrub:.5},ease:'none'});
 g.fromTo(letters,{opacity:.22},{opacity:1,stagger:{amount:.9},scrollTrigger:{trigger:manifestTitle,start:'top 91%',end:'top 45%',scrub:.5},ease:'none'});
}
// Lens follows the pointer with a true magnified crop of the same family image.
if(desktop){
 const stage=$('.manifesto-stage'),lens=$('.manifesto-lens');
 const photo=new Image();photo.src='assets/familia.webp';
 let active=false;const xTo=g.quickTo(lens,'x',{duration:.27,ease:'power2.out'}),yTo=g.quickTo(lens,'y',{duration:.27,ease:'power2.out'});
 stage.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!photo.naturalWidth)return;const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)*stage.clientWidth/r.width,y=(e.clientY-r.top)*stage.clientHeight/r.height;const zoom=1.37,base=Math.max(stage.clientWidth/photo.naturalWidth,stage.clientHeight/photo.naturalHeight)*1.035,w=photo.naturalWidth*base*zoom,h=photo.naturalHeight*base*zoom;const left=(stage.clientWidth-photo.naturalWidth*base)/2,top=(stage.clientHeight-photo.naturalHeight*base)/2;xTo(x-85);yTo(y-85);lens.style.backgroundSize=w+'px '+h+'px';lens.style.backgroundPosition=(85-(x-left)*zoom)+'px '+(85-(y-top)*zoom)+'px';if(!active){active=true;g.to(lens,{opacity:1,duration:.25,overwrite:true})}},{passive:true});
 stage.addEventListener('pointerleave',()=>{active=false;g.to(lens,{opacity:0,duration:.3,overwrite:true})});
}
// Pinned journey + active step, predecoded crossfades, progress rail, clickable navigation.
const process=$('#processo'),heading=$('.process-heading'),grid=$('.process-grid'),steps=$('.steps'),rail=$('.step-nav-rail i'),photoProgress=$('.photo-progress'),cap=$('.process-photo figcaption');
let active=-1,requested=-1;
function setStep(i){if(i===active)return;active=i;stepEls.forEach((el,j)=>el.classList.toggle('active',i===j));stepBtns.forEach((b,j)=>j===i?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));g.to(rail,{scaleX:i/(stepEls.length-1),duration:.35,ease:'power2.out'});g.to(photoProgress,{scaleX:(i+1)/stepEls.length,duration:.4});requested=i;const im=figs[i];const ready=im.decode?im.decode().catch(()=>{}):Promise.resolve();ready.then(()=>{if(requested!==i||!im.naturalWidth)return;figs.forEach((f,j)=>{if(j===i){f.classList.add('is-current');g.set(f,{visibility:'visible',zIndex:2});g.to(f,{opacity:1,duration:.55,overwrite:true});}else{f.classList.remove('is-current');g.set(f,{zIndex:1});g.to(f,{opacity:0,duration:.55,overwrite:true,onComplete:()=>{if(requested!==j)g.set(f,{visibility:'hidden'})}})}});cap.textContent=$('h3',stepEls[i]).textContent});}
setStep(0);
let pin=null;
if(desktop){
 pin=ST.create({id:'tf-pinned-journey',trigger:grid,start:'top top+=102',end:()=>'+='+Math.max(1,steps.offsetHeight-heading.offsetHeight),pin:heading,pinSpacing:false,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:3});
}
let processVisible=true;new IntersectionObserver(([e])=>{processVisible=e.isIntersecting},{rootMargin:'200px'}).observe(process);
function updateStep(){if(!processVisible)return;const focal=desktop?clamp(heading.getBoundingClientRect().top+150,180,innerHeight*.58):innerHeight*.55;let best=0,diff=Infinity;stepEls.forEach((el,i)=>{const r=el.getBoundingClientRect(),d=Math.abs(r.top+r.height*.5-focal);if(d<diff){best=i;diff=d}});setStep(best)}
stepBtns.forEach((btn,i)=>btn.addEventListener('click',()=>{const el=stepEls[i],off=(desktop?252:innerHeight*.55)-el.offsetHeight*.5;setStep(i);scrollToElement(el,i===0&&desktop?Math.max(102,off):Math.max(64,off))}));
// Native mobile uses photographs directly in each step, instead of pinning a tall block.
if(!desktop){stepEls.forEach((el,i)=>{if(i===0)return;const img=document.createElement('img');img.src=figs[i].getAttribute('src');img.alt='';img.loading='lazy';img.decoding='async';img.width=724;img.height=543;img.className='mobile-step-photo';el.lastElementChild.append(img)});}
// Continuous three-tone canvas. Positions cached on refresh, including GSAP's pin spacers.
const canvasPaper=$('.canvas-paper'),canvasIvory=$('.canvas-ivory');
const sceneEls=[hero,$('#atuacao'),process,manifesto,$('#sobre'),$('#duvidas'),$('#contato')];
const types=[0,1,0,0,1,2,0];let starts=[],lastTheme=-1,lastP=-1,lastI=-1;
function setPalette(light){const v=light?['#2a211c','#6c5b50','#8b5036','#bca994']:['#f8eee3','#dac8bb','#e7b793','#c7a38b55'];['--motion-fg','--motion-muted','--motion-accent','--motion-line'].forEach((k,i)=>root.style.setProperty(k,v[i]))}
function measure(){const origin=content.getBoundingClientRect().top;starts=sceneEls.map(el=>{const parent=el.parentElement;const box=parent&&parent.classList.contains('pin-spacer')?parent:el;return box.getBoundingClientRect().top-origin});updateTheme()}
function smoothstep(x){x=clamp(x);return x*x*(3-2*x)}
function updateTheme(){if(starts.length!==types.length)return;const cursor=-content.getBoundingClientRect().top+innerHeight*.52;const spread=Math.min(330,innerHeight*.38);let a=types[0],b=a,t=0;for(let i=1;i<starts.length;i++){const boundary=starts[i];if(cursor<boundary-spread)break;if(cursor<=boundary+spread){a=types[i-1];b=types[i];t=smoothstep((cursor-boundary+spread)/(spread*2));break}a=b=types[i];t=0}const w=[0,0,0];w[a]+=1-t;w[b]+=t;const p=w[1],iv=w[2];if(Math.abs(lastP-p)>.002||Math.abs(lastI-iv)>.002){const paperOpacity=p/(1-iv||1);canvasPaper.style.opacity=clamp(paperOpacity).toFixed(3);canvasIvory.style.opacity=iv.toFixed(3);lastP=p;lastI=iv}const light=p+iv;let theme=lastTheme;if(light>.61)theme=1;else if(light<.43)theme=0;if(theme!==lastTheme){lastTheme=theme;setPalette(theme===1)}}
setPalette(false);
// A soft independent atmosphere follows mouse movement across the page without repainting the canvas.
if(desktop){
 const atmosphere=$('.canvas-atmosphere'),ax=g.quickTo(atmosphere,'x',{duration:1.15,ease:'power3.out'}),ay=g.quickTo(atmosphere,'y',{duration:1.15,ease:'power3.out'});
 g.set(atmosphere,{opacity:1});
 document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||document.hidden)return;ax((e.clientX-innerWidth*.5)*.25);ay((e.clientY-innerHeight*.5)*.25)},{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){ax(0);ay(0)}});
}
ST.addEventListener('refresh',measure);g.ticker.add(()=>{updateTheme();updateStep()});
measure();
// Cards: carousel, drag, keyboard, click, magnetic CTA and spotlight tilt.
const track=$('.services'),cards=$$('.service'),prev=$('.service-prev'),next=$('.service-next'),bar=$('.service-progress span');
function trackState(){const max=track.scrollWidth-track.clientWidth;let x=max>1?track.scrollLeft/max:1;prev.disabled=track.scrollLeft<=3;next.disabled=track.scrollLeft>=max-3;const ratio=Math.min(1,track.clientWidth/track.scrollWidth);bar.style.width=ratio*100+'%';bar.style.transform='translateX('+(x*(1-ratio)/ratio*100)+'%)'}
function goCard(dir){const width=cards[0].getBoundingClientRect().width+14;track.scrollBy({left:dir*width,behavior:'smooth'})}
prev.addEventListener('click',()=>goCard(-1));next.addEventListener('click',()=>goCard(1));track.addEventListener('scroll',trackState,{passive:true});track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();goCard(e.key==='ArrowRight'?1:-1)}});addEventListener('resize',trackState);trackState();
if(fine.matches){
 let drag=null,blockClick=false;
 track.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.target.closest('a,button'))return;drag={x:e.clientX,left:track.scrollLeft,id:e.pointerId,moved:false};blockClick=false});
 track.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x;if(Math.abs(d)>6&&!drag.moved){drag.moved=true;track.classList.add('dragging');track.setPointerCapture(drag.id)}if(drag.moved)track.scrollLeft=drag.left-d});
 function endDrag(){if(!drag)return;blockClick=drag.moved;drag=null;track.classList.remove('dragging');setTimeout(()=>blockClick=false,80)}
 track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);track.addEventListener('lostpointercapture',endDrag);track.addEventListener('click',e=>{if(blockClick){e.preventDefault();e.stopPropagation()}},true);
 cards.forEach(card=>{const mx=g.quickTo(card,'rotationY',{duration:.35,ease:'power2.out'}),my=g.quickTo(card,'rotationX',{duration:.35,ease:'power2.out'});g.set(card,{transformPerspective:800});card.addEventListener('pointermove',e=>{if(drag?.moved)return;const r=card.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width),y=clamp((e.clientY-r.top)/r.height);card.style.setProperty('--mx',x*100+'%');card.style.setProperty('--my',y*100+'%');mx((x-.5)*9);my((.5-y)*8)},{passive:true});card.addEventListener('pointerleave',()=>{mx(0);my(0)})});
 $$('.button').forEach(btn=>{const x=g.quickTo(btn,'x',{duration:.4,ease:'power3.out'}),y=g.quickTo(btn,'y',{duration:.4,ease:'power3.out'});btn.addEventListener('pointermove',e=>{const r=btn.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.095);y((e.clientY-r.top-r.height/2)*.16)},{passive:true});btn.addEventListener('pointerleave',()=>{x(0);y(0)})});
}
$$('.button,.round-control,.service>a').forEach(el=>{el.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=el.getBoundingClientRect(),wave=document.createElement('span');wave.className='click-wave';wave.style.left=e.clientX-r.left-6+'px';wave.style.top=e.clientY-r.top-6+'px';el.append(wave);g.fromTo(wave,{scale:0,opacity:.2},{scale:Math.max(r.width,r.height)/5,opacity:0,duration:.65,ease:'power2.out',onComplete:()=>wave.remove()});g.fromTo(el,{scale:.965},{scale:1,duration:.55,ease:'elastic.out(1,.65)',overwrite:'auto'})})});
$$('.faq-list details').forEach(d=>{d.addEventListener('toggle',()=>{if(d.open){g.fromTo($('p',d),{opacity:0,y:-6},{opacity:1,y:0,duration:.3,ease:'power2.out',clearProps:'opacity,transform'})}ST.refresh()})});
$$('.about-photo,.profile-card').forEach(el=>g.fromTo(el,{y:24,opacity:.55},{y:0,opacity:1,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 92%',end:'top 55%',scrub:.65}}));
// Re-evaluate breakpoint/assistive-motion changes to avoid stale pins.
let wasDesktop=desktop;let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{if((innerWidth>=900&&fine.matches)!==wasDesktop)location.reload();else ST.refresh()},280)},{passive:true});
reduce.addEventListener('change',()=>location.reload());
Promise.allSettled([document.fonts?.ready,...figs.map(im=>im.decode?.())]).then(()=>{ST.refresh();measure();updateStep();trackState()});
addEventListener('load',()=>{ST.refresh();measure()},{once:true});
ST.refresh();
})();
