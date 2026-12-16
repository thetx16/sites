(()=>{'use strict';const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],base='assets/img/',reduce=matchMedia('(prefers-reduced-motion: reduce)');const nav=$('#mobile-nav'),menu=$('.menu-button');function close(){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}menu.addEventListener('click',()=>{if(nav.hidden){nav.hidden=false;menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu')}else close()});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});})();

(()=>{'use strict';const f=document.querySelector('#lead-form'),panels=[...f.querySelectorAll('[data-step]')],next=f.querySelector('.copy-next'),back=f.querySelector('.quote-back'),submit=f.querySelector('.copy-submit'),status=f.querySelector('#form-status'),units=f.querySelector('#units-field'),interest=f.elements.interesse,phone=f.elements.whatsapp,bar=f.querySelector('.quote-rail'),reduce=matchMedia('(prefers-reduced-motion: reduce)');let step=0;
function conditional(){const show=interest.value==='Várias unidades';units.hidden=!show;f.elements.unidades.disabled=!show;f.elements.unidades.required=show;if(!show)f.elements.unidades.value='';}
function render(i,focus=false){step=i;panels.forEach((p,j)=>{p.hidden=j!==i;p.disabled=j!==i;});conditional();next.hidden=i!==0;back.hidden=i===0;submit.hidden=i!==1;const pct=i===0?0:50;f.querySelector('#copy-count').textContent='Etapa '+(i+1)+' de 2';f.querySelector('#copy-percent').textContent=pct+'%';bar.setAttribute('aria-valuenow',String(pct));bar.firstElementChild.style.width=pct+'%';status.textContent='';if(focus)panels[i].querySelector('select,input')?.focus({preventScroll:true});}
function mask(){let d=phone.value.replace(/\D/g,'');if(d.length>11&&d.startsWith('55'))d=d.slice(2);d=d.slice(0,11);let c=d.length===11?7:6;phone.value=d.length<=2?d:'('+d.slice(0,2)+') '+d.slice(2,c)+(d.length>c?'-'+d.slice(c):'');}
function valid(){for(const el of panels[step].querySelectorAll('input,select,textarea')){if(el.disabled)continue;el.setCustomValidity('');if(el===phone&&![10,11].includes(el.value.replace(/\D/g,'').length))el.setCustomValidity('Informe o WhatsApp com DDD.');if(!el.checkValidity()){el.reportValidity();return false;}}return true;}
interest.addEventListener('change',conditional);phone.addEventListener('input',()=>{mask();phone.setCustomValidity('')});next.addEventListener('click',()=>{if(valid())render(1,true)});back.addEventListener('click',()=>render(0,true));f.addEventListener('submit',e=>{e.preventDefault();if(step===0){if(valid())render(1,true);return;}if(!valid())return;f.querySelector('#copy-percent').textContent='100%';bar.setAttribute('aria-valuenow','100');bar.firstElementChild.style.width='100%';status.textContent='Prévia: dados validados. Nenhum pedido foi enviado. Mensagem prevista após integração: '+f.querySelector('#copy-success').content.textContent;});document.querySelectorAll('[data-prefill]').forEach(a=>a.addEventListener('click',()=>{render(0);interest.value=a.dataset.prefill;conditional()}));next.disabled=false;submit.disabled=false;render(0);
})();
(()=>{'use strict';const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)'),progress=document.querySelector('.scroll-progress');let raf=0;function paint(){raf=0;const max=Math.max(1,root.scrollHeight-innerHeight);progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/max))+')';}addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint)},{passive:true});paint();root.classList.toggle('motion-ready',!reduce.matches);if(!('IntersectionObserver'in window)||reduce.matches)return;const ob=new IntersectionObserver(entries=>{for(const e of entries){if(!e.isIntersecting)continue;ob.unobserve(e.target);const el=e.target,goal=Number(el.dataset.count),start=performance.now();function tick(t){if(reduce.matches||document.hidden){el.textContent=goal.toLocaleString('pt-BR')+el.dataset.suffix;return;}const p=Math.min(1,(t-start)/900);el.textContent=Math.round(goal*(1-(1-p)**3)).toLocaleString('pt-BR')+el.dataset.suffix;if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}},{threshold:.4});document.querySelectorAll('.motion-count').forEach(el=>ob.observe(el));})();
/* V5 — local section controls. Hero code is untouched. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const rail=$('#portfolio-rail'),prev=$('#rail-prev'),next=$('#rail-next'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function updateRail(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;}
function move(dir){const card=rail.querySelector('.portfolio-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+14),behavior:motion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail,{passive:true});updateRail();
})();
;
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
 moveTo(target.getBoundingClientRect().top+scrollY-(document.querySelector('.site-header')?.offsetHeight||0)-18,.72);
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

(()=>{'use strict';const stage=document.querySelector('#maranatha-compare'),range=document.querySelector('#maranatha-range');if(!stage||!range)return;const update=()=>stage.style.setProperty('--cut',range.value+'%');range.addEventListener('input',update,{passive:true});update();})();
