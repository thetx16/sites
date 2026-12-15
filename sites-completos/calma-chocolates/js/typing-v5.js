/* C'Alma: scroll-linked typing, preserving heading layout and accessible text. */
(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(reduced.matches||!window.ScrollTrigger||!window.gsap)return;
const gs=window.gsap,ST=window.ScrollTrigger;
gs.registerPlugin(ST);
const entries=[];
document.querySelectorAll('main h1,main h2,.hero h1,h2[id],.kit-scene-stage .moment-copy h3').forEach(h=>{
 if(h.closest('[hidden]')||h.dataset.typing)return;
 const original=h.textContent.trim();
 if(!original)return;
 h.dataset.typing='true';
 const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 const chars=[];
 nodes.forEach(node=>{
  const fragment=document.createDocumentFragment();
  const parts=node.textContent.match(/\s+|[^\s]+/gu)||[];
  parts.forEach(part=>{
   if(/^\s+$/u.test(part)){fragment.append(document.createTextNode(part));return;}
   const word=document.createElement('calma-word');word.style.display='inline';word.style.whiteSpace='nowrap';
   Array.from(part).forEach(letter=>{const ch=document.createElement('calma-letter');ch.style.display='inline';ch.style.visibility='hidden';ch.textContent=letter;word.append(ch);chars.push(ch);});
   fragment.append(word);
  });node.replaceWith(fragment);
 });
 h.setAttribute('aria-label',original);
 let shown=0;
 const render=n=>{n=Math.max(0,Math.min(chars.length,Math.floor(n)));if(n>shown){for(let i=shown;i<n;i++)chars[i].style.visibility='visible'}else if(n<shown){for(let i=n;i<shown;i++)chars[i].style.visibility='hidden'}shown=n;};
 const hero=h.matches('.hero h1');
 if(hero){
  const state={n:0};const entry={tween:null,render,chars};entries.push(entry);
  const play=()=>{if(reduced.matches){render(chars.length);return;}entry.tween=gs.to(state,{n:chars.length,duration:Math.max(.65,Math.min(1.35,chars.length*.045)),delay:.12,ease:'none',onUpdate:()=>render(Math.floor(state.n)),onComplete:()=>render(chars.length)});};
  if(document.documentElement.classList.contains('calma-intro-pending'))window.addEventListener('calma:intro-reveal',play,{once:true});else play();
  return;
 }
 const stage=h.closest('.kit-scene-stage');
 if(stage&&stage.dataset.sceneProgress!==undefined){const sync=e=>render(Math.floor(Number(e.detail)*chars.length+1e-6));stage.addEventListener('calma:kit-progress',sync);entries.push({render,chars});render(Math.floor(Number(stage.dataset.sceneProgress)*chars.length+1e-6));return;}
 const distance=()=>Math.max(120,Math.min(innerHeight*.42,chars.length*9));
 const trigger=ST.create({
  trigger:h,
  start:'top 96%',
  end:()=>'+='+distance(),
  invalidateOnRefresh:true,
  onUpdate:self=>render(Math.floor(self.progress*chars.length)),
  onRefresh:self=>render(Math.floor(self.progress*chars.length))
 });
 entries.push({trigger,render,chars});
 render(Math.floor(trigger.progress*chars.length));

});
function stop(){if(!reduced.matches)return;entries.forEach(e=>{e.trigger?.kill();e.tween?.kill();e.render(e.chars.length);});}
if(reduced.addEventListener)reduced.addEventListener('change',stop);else reduced.addListener(stop);
})();
