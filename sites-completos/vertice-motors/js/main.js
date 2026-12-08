(() => {
  'use strict';
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  document.documentElement.classList.remove('no-js');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');
  const hero = $('.hero'), planes = $('.hero-planes'), car = $('.car-plane img');
  const menu = $('.menu-toggle'), nav = $('.nav-links');
  function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');nav.classList.remove('open');}
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('open',open);});
  nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});desktop.addEventListener('change',closeMenu);
  // Use a legitimate configured number only; demonstration never navigates externally.
  const dialog=$('#contact-dialog'), message=$('#contact-message'), status=$('.copy-status');
  $$('[data-contact]').forEach(el=>el.addEventListener('click',()=>{const model=el.dataset.contact;
    const msg=model==='geral'?'Olá! Gostaria de conhecer os veículos e falar com um especialista da Vértice Motors.':`Olá! Tenho interesse no ${model}. Poderiam me enviar mais informações?`;
    const number=String(window.VERTICE_CONFIG?.whatsapp||'').replace(/\D/g,'');
    if(/^55\d{10,11}$/.test(number)){window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');return;}
    message.value=msg;status.textContent='';dialog.showModal();
  }));
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  $('#copy-message').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);status.textContent='Mensagem copiada.';}catch{message.focus();message.select();status.textContent='Selecione e copie a mensagem.';}});
  // Reveal content progressively, with visible fallback if JavaScript is unavailable.
  let revealObserver;
  function setupReveal(){revealObserver?.disconnect();document.documentElement.classList.toggle('motion',!media.matches&&'IntersectionObserver'in window);if(media.matches||!('IntersectionObserver'in window))return;
    revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');revealObserver.unobserve(e.target);}}),{rootMargin:'0px 0px -5% 0px',threshold:.06});$$('.reveal:not(.shown)').forEach((el)=>revealObserver.observe(el));}
  setupReveal();media.addEventListener('change',setupReveal);
  // Independently loaded background and subject; approved composite stays as fallback.
  let heroVisible=true, gridVisible=false, raf=0, last=0, pointer={x:0,y:0}, current={x:0,y:0}, spot=null;
  const grid=$('.spotlight-grid'), cards=$$('.spot-card'), stage=$('.performance-stage'), timeline=$('.timeline'), steps=$$('.step'), transitions=$$('.theme-transition');
  function canAnimate(){return desktop.matches&&!media.matches&&!navigator.connection?.saveData;}
  const sceneImage=new Image();let layerToken=0;
  async function configureLayers(){const token=++layerToken;if(!canAnimate()){hero.classList.remove('layers-ready');pointer={x:0,y:0};current={x:0,y:0};return;}
    sceneImage.src='assets/hero/scene.webp';if(!car.src)car.src=car.dataset.src;try{await Promise.all([sceneImage.decode(),car.decode()]);if(token===layerToken&&canAnimate()){planes.style.setProperty('--scene-image','url("'+sceneImage.src+'")');hero.classList.add('layers-ready');}}catch{hero.classList.remove('layers-ready');}request();}
  hero.addEventListener('pointermove',e=>{if(!canAnimate())return;const b=hero.getBoundingClientRect();pointer.x=(e.clientX-b.left)/b.width*2-1;pointer.y=(e.clientY-b.top)/b.height*2-1;request();},{passive:true});
  hero.addEventListener('pointerleave',()=>{pointer={x:0,y:0};request();});
  grid.addEventListener('pointermove',e=>{if(canAnimate()){spot={x:e.clientX,y:e.clientY};request();}},{passive:true});
  grid.addEventListener('pointerleave',()=>{spot=null;request();});
  if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es){if(e.target===hero)heroVisible=e.isIntersecting;else gridVisible=e.isIntersecting;}request();},{rootMargin:'40px'});io.observe(hero);io.observe(grid);}
  const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
  function draw(now){raf=0;if(document.hidden)return;const h=innerHeight;
    if(!media.matches){const tb=timeline.getBoundingClientRect();let p=clamp((h*.83-tb.top)/(tb.height+(desktop.matches?h*.12:0)));timeline.style.setProperty('--line',`${p*100}%`);steps.forEach((el,i)=>el.classList.toggle('active',p>=i/4));
      if(desktop.matches){const b=stage.getBoundingClientRect();if(b.bottom>0&&b.top<h)stage.style.setProperty('--perf-y',`${clamp((h/2-(b.top+b.height/2))/h,-1,1)*18}px`);}
      // A soft scroll-synchronized lighting sweep across the static gradient band.
      for(const t of transitions){const b=t.getBoundingClientRect();if(b.bottom>0&&b.top<h){const p=clamp((h-b.top)/(h+b.height));t.style.setProperty('--glint',`${p*100}%`);}}
    }else{timeline.style.setProperty('--line','100%');steps.forEach(el=>el.classList.add('active'));}
    if(!canAnimate())return;
    if(heroVisible&&hero.classList.contains('layers-ready')){current.x+=(pointer.x-current.x)*.075;current.y+=(pointer.y-current.y)*.075;for(const [key,v] of Object.entries({bgx:-current.x*7,bgy:-current.y*5,carx:current.x*15,cary:current.y*8,tx:-current.x*11,lx:current.x*12}))planes.style.setProperty('--'+key,`${v.toFixed(2)}px`);}
    if(gridVisible&&now-last>30){last=now;const b=grid.getBoundingClientRect();const x=spot?.x??(b.left+b.width*(.5+.4*Math.cos(now/2500)));const y=spot?.y??(b.top+b.height*.35);const rects=cards.map(c=>c.getBoundingClientRect());cards.forEach((c,i)=>{c.style.setProperty('--mx',`${x-rects[i].left}px`);c.style.setProperty('--my',`${y-rects[i].top}px`);});}
    if(gridVisible||(heroVisible&&(Math.abs(pointer.x-current.x)+Math.abs(pointer.y-current.y)>.005)))request();
  }
  function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  addEventListener('scroll',request,{passive:true});addEventListener('resize',request,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else request();});
  function change(){configureLayers();cards.forEach(c=>{c.style.removeProperty('--mx');c.style.removeProperty('--my');});request();}desktop.addEventListener('change',change);media.addEventListener('change',change);configureLayers();request();
})();
