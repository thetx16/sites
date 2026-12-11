/* C'Alma: scroll-linked typing, preserving heading layout and accessible text. */
(()=>{
'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(reduced.matches||!window.ScrollTrigger||!window.gsap)return;
const gs=window.gsap,ST=window.ScrollTrigger;
gs.registerPlugin(ST);
const entries=[];
document.querySelectorAll('main h1,main h2,.hero h1,h2[id]').forEach(h=>{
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
   const word=document.createElement('span');word.style.display='inline-block';word.style.whiteSpace='nowrap';
   Array.from(part).forEach(letter=>{const ch=document.createElement('span');ch.style.visibility='hidden';ch.textContent=letter;word.append(ch);chars.push(ch);});
   fragment.append(word);
  });node.replaceWith(fragment);
 });
 h.setAttribute('aria-label',original);
 const render=n=>{chars.forEach((ch,i)=>{ch.style.visibility=i<n?'visible':'hidden';});};
 const state={n:0};let tween;
 const hero=h.matches('.hero h1');
 if(hero){tween=gs.to(state,{n:chars.length,duration:Math.min(1.55,Math.max(.55,chars.length*.045)),delay:.18,ease:'none',onUpdate:()=>render(Math.floor(state.n)),onComplete:()=>render(chars.length)});}
 else {
  const trigger=ST.create({trigger:h,start:'top 96%',end:'top 62%',onUpdate:self=>render(Math.ceil(self.progress*chars.length)),onRefresh:self=>render(Math.ceil(self.progress*chars.length))});
  entries.push({trigger,render,chars});render(Math.ceil(trigger.progress*chars.length));
 }
 if(hero)entries.push({tween,render,chars});
});
function stop(){if(!reduced.matches)return;entries.forEach(e=>{e.trigger?.kill();e.tween?.kill();e.render(e.chars.length);});}
if(reduced.addEventListener)reduced.addEventListener('change',stop);else reduced.addListener(stop);
})();