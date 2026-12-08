/* TFBuilder: Trier Wailer tw-safe-reveals-v11, reversible mobileProgress on both viewport modes.
   STEL progressive entrance adapted to CSS opacity/translate and IntersectionObserver. */
(()=>{'use strict';
 const root=document.documentElement,main=document.querySelector('#conteudo');
 if(!main)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),compact=matchMedia('(max-width:819px) and (pointer:coarse)');
 const clamp=v=>Math.max(0,Math.min(1,v));
 const selector='section:not(.hero) h2,section:not(.hero) h3,.section-aside,.about-copy>p:not(.eyebrow),.performance-copy>p:not(.eyebrow),.final-cta p:not(.eyebrow),.detail figcaption';
 const entries=[],cards=[...main.querySelectorAll('.spot-card,.vehicle,.detail,.step,.about-photo')];
 let frame=0,dirty=true,stableWidth=0,stableHeight=0,cardObserver=null,initialized=false;
 function registerText(anchor){
  if(anchor.querySelector('a,button,input,select,svg')||!anchor.textContent.trim())return;
  const walker=document.createTreeWalker(anchor,NodeFilter.SHOW_TEXT),nodes=[],chars=[];
  while(walker.nextNode())nodes.push(walker.currentNode);
  // Preserve inline emphasis and explicit BRs. Screen readers get the original unsplit sentence.
  const original=anchor.textContent;
  for(const node of nodes){
   const frag=document.createDocumentFragment();
   for(const word of node.data.split(/(\s+)/)){
    if(!word)continue;
    if(/^\s+$/.test(word)){frag.append(document.createTextNode(word));continue;}
    const w=document.createElement('span');w.className='vm-word';w.setAttribute('aria-hidden','true');
    for(const ch of Array.from(word)){const span=document.createElement('span');span.className='vm-char';span.textContent=ch;w.append(span);chars.push(span);}
    frag.append(w);
   }
   node.replaceWith(frag);
  }
  if(!chars.length)return;
  const sr=document.createElement('span');sr.className='vm-sr-text';sr.textContent=original;anchor.prepend(sr);
  anchor.classList.add('vm-typed');entries.push({anchor,chars,count:chars.length,top:0,height:0});
 }
 function paint(e,p){
  const n=e.chars.length,k=Math.floor(clamp(p)*n+1e-6);
  if(k===e.count)return;
  for(let i=Math.min(k,e.count);i<Math.max(k,e.count);i++)e.chars[i].classList.toggle('vm-unwritten',i>=k);
  e.count=k;
 }
 // Original Trier mobile progress: short, front-loaded, scroll-position driven, never a timer.
 function progress(top,h){const start=h*.98,end=h*.71,p=clamp((start-top)/Math.max(1,start-end));return 1-(1-p)*(1-p);}
 function viewport(){
  const w=root.clientWidth;if(stableWidth!==w||!stableHeight||!compact.matches){stableWidth=w;stableHeight=innerHeight;}return stableHeight;
 }
 function measure(){
  const y=scrollY;for(const e of entries){const r=e.anchor.getBoundingClientRect();e.top=r.top+y;e.height=r.height;}
  dirty=false;
 }
 function update(){
  frame=0;if(document.hidden||reduced.matches||!initialized)return;
  const h=viewport(),y=scrollY;
  if(dirty)measure();
  // Read only cached document geometry, then write changed character ranges.
  // Once fully visible, no work is performed until reverse scrolling changes the cursor.
  const atEnd=y+h>=root.scrollHeight-3;
  for(const e of entries){
   const top=e.top-y;
   const p=e.anchor.contains(document.activeElement)||(atEnd&&top<h&&top+e.height>0)?1:progress(top,h);
   paint(e,p);
  }
 }
 function schedule(){if(!frame&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(update);}
 function invalidate(){dirty=true;schedule();}
 function finishCard(card){card.classList.remove('vm-card-wait','vm-card-enter');card.style.removeProperty('--vm-card-delay');card.dataset.vmEntered='1';cardObserver?.unobserve(card);}
 function setupCards(){
  cardObserver?.disconnect();
  if(reduced.matches||!('IntersectionObserver'in window)){cards.forEach(finishCard);return;}
  const groups=new Map();
  for(const card of cards){
   if(card.dataset.vmEntered==='1')continue;
   if(card.getBoundingClientRect().top<innerHeight*.91){finishCard(card);continue;}
   const group=card.parentElement;const i=groups.get(group)||0;groups.set(group,i+1);
   card.style.setProperty('--vm-card-delay',Math.min(180,(compact.matches?38:55)*i)+'ms');card.classList.add('vm-card-wait');
  }
  cardObserver=new IntersectionObserver(records=>{
   for(const record of records){if(!record.isIntersecting)continue;const card=record.target;cardObserver.unobserve(card);card.classList.remove('vm-card-wait');card.classList.add('vm-card-enter');}
  },{rootMargin:'0px 0px -5% 0px',threshold:.05});
  for(const card of cards){if(card.classList.contains('vm-card-wait'))cardObserver.observe(card);}
 }
 function mode(){
  cancelAnimationFrame(frame);frame=0;stableWidth=stableHeight=0;dirty=true;
  if(reduced.matches){root.classList.remove('vm-type-active');entries.forEach(e=>paint(e,1));cardObserver?.disconnect();cards.forEach(finishCard);return;}
  if(!initialized){
   for(const anchor of main.querySelectorAll(selector))registerText(anchor);
   initialized=true;
  }
  root.classList.add('vm-type-active');setupCards();update();
 }
 for(const card of cards){card.addEventListener('animationend',e=>{if(e.target===card&&e.animationName==='vm-card-arrive'){finishCard(card);invalidate();}});}
 document.addEventListener('focusin',ev=>{const card=ev.target.closest?.('.spot-card,.vehicle,.detail,.step,.about-photo');if(card)finishCard(card);for(const e of entries)if(e.anchor.contains(ev.target)||(card&&card.contains(e.anchor)))paint(e,1);});
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{if(!compact.matches||stableWidth!==root.clientWidth)invalidate();},{passive:true});
 addEventListener('orientationchange',()=>{stableWidth=stableHeight=0;invalidate();},{passive:true});addEventListener('pageshow',invalidate);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else invalidate();});
 reduced.addEventListener('change',mode);compact.addEventListener('change',()=>{stableWidth=stableHeight=0;invalidate();});
 document.fonts?.ready.then(invalidate);
 if('ResizeObserver'in window){const ro=new ResizeObserver(invalidate);ro.observe(main);for(const s of main.querySelectorAll(':scope > section'))ro.observe(s);}
 mode();
})();
