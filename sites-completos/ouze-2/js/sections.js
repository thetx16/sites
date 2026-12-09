/* V5 — local section controls. Hero code is untouched. */
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const range=$('#compare-range'),comparison=$('#comparison');
function compare(){comparison.style.setProperty('--position',`${range.value}%`);range.setAttribute('aria-valuetext',`${range.value}% de desenho conceitual`)}range.addEventListener('input',compare);compare();
const rail=$('#portfolio-rail'),prev=$('#rail-prev'),next=$('#rail-next'),motion=matchMedia('(prefers-reduced-motion: reduce)');
function updateRail(){prev.disabled=rail.scrollLeft<=2;next.disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2;}
function move(dir){const card=rail.querySelector('.portfolio-card');rail.scrollBy({left:dir*(card.getBoundingClientRect().width+14),behavior:motion.matches?'instant':'smooth'});}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));rail.addEventListener('scroll',updateRail,{passive:true});addEventListener('resize',updateRail,{passive:true});updateRail();
})();
