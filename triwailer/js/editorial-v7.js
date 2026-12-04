/* Reveal is progressive enhancement, and never touches the hero. */
(()=>{
'use strict';
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const elements=[...document.querySelectorAll('.v7-reveal')];
const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.remove('v7-wait');observer.unobserve(entry.target)}}},{rootMargin:'0px 0px 60px 0px',threshold:0});
for(const el of elements){if(el.getBoundingClientRect().top>innerHeight+60){el.classList.add('v7-wait');observer.observe(el)}}
})();
