(() => {
  'use strict';
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:801px) and (hover:hover) and (pointer:fine)');
  const mast=$('.masthead'),toggle=$('.menu-toggle'),menu=$('#menu');
  function setMenu(open){mast.classList.toggle('is-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')}
  toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
  $$('a',menu).forEach(a=>a.addEventListener('click',()=>setMenu(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
  document.addEventListener('click',e=>{if(!mast.contains(e.target))setMenu(false)});
  const hero=$('.hero'),contact=$('#cotacao'),dock=$('#floating-cta');let scrollQueued=false;
  function updateScroll(){scrollQueued=false;const h=hero.getBoundingClientRect(),c=contact.getBoundingClientRect(),scrolled=scrollY>25,hide=!(h.bottom<100&&c.top>innerHeight*.75);mast.classList.toggle('scrolled',scrolled);if(dock.hidden!==hide)dock.hidden=hide}
  addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll,{passive:true});updateScroll();

  // Start playback as soon as the hero is visible, including during the logo intro.
  const bgVideo=$('.hero-video');
  if(bgVideo){
    const mobile=matchMedia('(max-width:800px)');
    const connection=navigator.connection;
    const media=bgVideo.parentElement;
    const bounds=media.getBoundingClientRect();
    let inView=bounds.bottom>0&&bounds.top<innerHeight;
    let failed=false,posterReady=false;
    const poster=media.querySelector('.hero-poster img');
    const motionAllowed=()=>!reduced.matches&&!connection?.saveData&&!/^(slow-)?2g$/.test(connection?.effectiveType||'');
    const shouldPlay=()=>posterReady&&motionAllowed()&&inView&&!document.hidden&&!failed;

    function syncVideo(){
      if(!shouldPlay()){
        if(!bgVideo.paused)bgVideo.pause();
        if(!motionAllowed())hero.classList.remove('is-video-ready');
        return;
      }
      if(!bgVideo.hasAttribute('src')){
        bgVideo.muted=true;
        bgVideo.src=mobile.matches?bgVideo.dataset.mobile:bgVideo.dataset.desktop;
      }
      if(bgVideo.paused){
        bgVideo.play()?.catch(error=>{
          if(error.name!=='AbortError')hero.classList.remove('is-video-ready');
        });
      }
    }

    bgVideo.addEventListener('playing',()=>{
      if(shouldPlay())hero.classList.add('is-video-ready');
    });
    bgVideo.addEventListener('error',()=>{
      failed=true;
      hero.classList.remove('is-video-ready');
    });
    if('IntersectionObserver'in window){
      const observer=new IntersectionObserver(([entry])=>{
        inView=entry.isIntersecting;
        syncVideo();
      });
      observer.observe(media);
    }
    document.addEventListener('visibilitychange',syncVideo);
    reduced.addEventListener?.('change',syncVideo);
    connection?.addEventListener?.('change',syncVideo);
    // The high-priority poster paints first; video begins immediately afterwards, during intro.
    // The deadline is only a fallback if decoding is blocked.
    let posterTimer=0;
    function releaseVideo(){if(posterReady)return;posterReady=true;clearTimeout(posterTimer);syncVideo()}
    const afterPaint=()=>requestAnimationFrame(()=>requestAnimationFrame(releaseVideo));
    posterTimer=setTimeout(releaseVideo,800);
    if(poster?.decode)poster.decode().then(afterPaint,afterPaint);
    else if(!poster||poster.complete)afterPaint();
    else {poster.addEventListener('load',afterPaint,{once:true});poster.addEventListener('error',afterPaint,{once:true})}
  }

  const form=$('#quote-form'),fields=$$('fieldset[data-step]',form),next=$('.next',form),back=$('.back',form),actions=$('.form-actions',form),result=$('#result'),progress=$('.progress-track i'),profileNote=$('#profile-note'),planNote=$('#planner-note'),other=$('#other-city-field'),ages=$('#ages-field');
  let step=0,profile='',plannerBudget=null,summary='';
  const f=n=>form.elements.namedItem(n);
  const textNext=next.firstChild;
  const updateDependent=()=>{const showCity=f('departure').value==='Outra cidade',showAges=Number(f('children').value)>0;other.hidden=!showCity;f('otherCity').disabled=!showCity;f('otherCity').required=showCity;ages.hidden=!showAges;f('ages').disabled=!showAges};
  function show(n,focus=false){
    step=Math.max(0,Math.min(2,n));fields.forEach((field,i)=>{field.hidden=i!==step;field.disabled=i!==step});
    result.hidden=true;actions.hidden=false;back.hidden=step===0;next.disabled=false;textNext.nodeValue=step===2?'Preparar minha cotação':'Continuar';
    $('#step-label').textContent='ETAPA '+(step+1)+' DE 3';$('#step-percent').textContent=[33,67,100][step]+'%';progress.style.width=[33,67,100][step]+'%';updateDependent();
    if(focus){const legend=$('legend',fields[step]);legend.tabIndex=-1;legend.focus({preventScroll:true});if(form.getBoundingClientRect().top<85||form.getBoundingClientRect().top>innerHeight*.7)form.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'})}
  }
  f('departure').addEventListener('change',updateDependent);f('children').addEventListener('input',updateDependent);
  f('budget').addEventListener('change',()=>{plannerBudget=null;planNote.hidden=true});
  back.addEventListener('click',()=>show(step-1,true));
  function prefill(link){const {service,region,profile:chosen}=link.dataset;if(service)f('service').value=service;if(region)f('region').value=region;if(chosen){profile=chosen;profileNote.textContent='Experiência selecionada: '+profile;profileNote.hidden=false}show(0)}
  $$('a[data-service], a[data-region], a[data-profile]').forEach(a=>a.addEventListener('click',()=>prefill(a)));
  const moneyFormat=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
  function currency(v){return moneyFormat.format(Number(v))}
  const slider=$('#budget-slider'),people=$('#planner-people'),budgetValue=$('#budget-value'),totalValue=$('#total-value');
  const plannerWhatsapp=$('#planner-whatsapp'),quoteWhatsapp=$('#send-whatsapp');
  const whatsappContact=quoteWhatsapp.href;
  function whatsappLink(message){
    return whatsappContact+'?text='+encodeURIComponent(message);
  }
  function calc(){
    const budget=Number(slider.value),adults=Number(people.value);
    const perPerson=currency(budget),groupTotal=currency(budget*adults);
    budgetValue.textContent=perPerson;
    const rangeMin=Number(slider.min),rangeMax=Number(slider.max);
    slider.style.setProperty('--budget-fill',((budget-rangeMin)/(rangeMax-rangeMin)*100).toFixed(3)+'%');
    totalValue.textContent=groupTotal;
    slider.setAttribute('aria-valuetext',perPerson+' por pessoa');
    const message=[
      'Olá, GEM Voyage! Fiz uma simulação no site e gostaria de receber opções de viagem dentro deste orçamento.',
      '',
      'Orçamento por adulto: '+perPerson,
      'Número de adultos: '+adults,
      'Orçamento total do grupo: '+groupTotal
    ].join('\n');
    plannerWhatsapp.href=whatsappLink(message);
  }
  slider.addEventListener('input',calc);people.addEventListener('change',calc);calc();
  function bucket(n){return n<=1500?'Até R$ 1.500':n<=3000?'R$ 1.501 a R$ 3.000':n<=5000?'R$ 3.001 a R$ 5.000':n<=10000?'R$ 5.001 a R$ 10.000':'Acima de R$ 10.000'}
  $('#use-planner').addEventListener('click',()=>{plannerBudget=Number(slider.value);f('adults').value=people.value;f('budget').value=bucket(plannerBudget);planNote.textContent='Orçamento do planejador: '+currency(plannerBudget)+' por adulto.';planNote.hidden=false;show(0)});
  // Destination images: discover, transfer and decode before selection, not on the click.
  const tabs=$$('.experience-tab'),panels=$$('.experience-panel'),images=panels.map(panel=>$('img',panel)),module=$('.experience-module');
  const conn=navigator.connection;
  const metered=()=>conn?.saveData||/^(slow-)?2g$/.test(conn?.effectiveType||'');
  const narrow=()=>conn?.effectiveType==='3g';
  const jobs=new Map();
  let queued=false;
  function warm(i,urgent=false){
    const image=images[i];if(!image)return Promise.resolve(false);
    if(urgent)image.fetchPriority='high';
    else if(!jobs.has(i))image.fetchPriority='low';
    if(jobs.has(i))return jobs.get(i).then(ok=>{panels[i].classList.remove('image-pending');panels[i].removeAttribute('aria-busy');return ok});
    // Eager is important even while the destination panel is hidden.
    image.loading='eager';
    if(image.dataset.srcset){image.srcset=image.dataset.srcset;image.src=image.dataset.src;delete image.dataset.srcset;delete image.dataset.src}
    const waitForLoad=()=>new Promise(done=>{
      if(image.complete){done(image.naturalWidth>0);return}
      const finish=()=>{image.removeEventListener('load',finish);image.removeEventListener('error',finish);done(image.naturalWidth>0)};
      image.addEventListener('load',finish,{once:true});image.addEventListener('error',finish,{once:true});
    });
    const decoded=(image.decode?image.decode().then(()=>true,waitForLoad):waitForLoad()).then(ok=>{
      panels[i].classList.toggle('image-ready',ok);panels[i].classList.remove('image-pending');panels[i].removeAttribute('aria-busy');return ok;
    });
    jobs.set(i,decoded);return decoded;
  }
  function warmAll(){
    if(queued||metered())return;
    queued=true;
    if(narrow()){(async()=>{for(let i=0;i<images.length;i++){if(metered())break;await warm(i)}})();}
    else images.forEach((_,i)=>warm(i));
  }
  function activate(i,focus=false){
    tabs.forEach((tab,j)=>{const on=j===i;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;panels[j].hidden=!on;if(on&&focus)tab.focus()});
    if(!panels[i].classList.contains('image-ready')&&!(images[i].complete&&images[i].naturalWidth>0)){
      panels[i].classList.add('image-pending');panels[i].setAttribute('aria-busy','true');
    }
    warm(i,true);
    // Once a visitor has reached this section, get the other options ready.
    warmAll();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('pointerenter',()=>{if(!metered())warm(i,true)},{passive:true});
    tab.addEventListener('focus',()=>{if(!metered())warm(i,true)});
    tab.addEventListener('pointerdown',()=>warm(i,true),{passive:true});
    tab.addEventListener('click',()=>activate(i));
    tab.addEventListener('keydown',e=>{let j=i;if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();activate(j,true)})
  });
  if(module){
    if('IntersectionObserver'in window){
      const ahead=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){warm(0);warmAll();ahead.disconnect()}},{rootMargin:narrow()?'600px 0px':'1400px 0px'});
      ahead.observe(module);
    }else{window.addEventListener('load',()=>{if(!metered())warmAll()},{once:true})}
    $$('a[href="#experiencias"]').forEach(link=>{
      link.addEventListener('pointerenter',warmAll,{passive:true});link.addEventListener('focus',warmAll);link.addEventListener('click',warmAll);
    });
  }
  function digits(input){let v=input.replace(/\D/g,'');if(v.length>=12&&v.startsWith('55'))v=v.slice(2);return v.slice(0,11)}
  function phoneMask(value){const d=digits(value);if(d.length<=2)return d;if(d.length<=6)return '('+d.slice(0,2)+') '+d.slice(2);if(d.length<=10)return '('+d.slice(0,2)+') '+d.slice(2,-4)+'-'+d.slice(-4);return '('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7)}
  const ddds=new Set('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99'.split(' '));
  f('phone').addEventListener('input',e=>{e.currentTarget.setCustomValidity('');e.currentTarget.value=phoneMask(e.currentTarget.value)});
  function validateCurrent(){
    if(step===2){let n=digits(f('phone').value);f('phone').setCustomValidity((n.length===10||n.length===11)&&ddds.has(n.slice(0,2))?'':'Informe um telefone brasileiro completo com DDD válido.')}
    return form.reportValidity();
  }
  form.addEventListener('submit',e=>{e.preventDefault();if(!result.hidden||next.disabled)return;if(!validateCurrent())return;if(step<2){show(step+1,true);return}
    const val=n=>f(n).value.trim(),departure=val('departure')==='Outra cidade'?val('otherCity'):val('departure');
    const lines=['Olá, GEM Voyage! Gostaria de receber uma cotação para a minha viagem.','Nome: '+val('name'),'WhatsApp: '+val('phone'),val('email')?'E-mail: '+val('email'):'','Serviço: '+val('service'),'Tipo de destino: '+val('region'),profile?'Experiência: '+profile:'',val('destination')?'Destino / detalhes: '+val('destination'):'','Cidade de saída: '+departure,'Período: '+val('period'),val('dates')?'Datas: '+val('dates'):'','Adultos: '+val('adults'),'Crianças: '+(val('children')||'0'),Number(val('children'))>0&&val('ages')?'Idades: '+val('ages'):'','Orçamento por pessoa: '+val('budget'),plannerBudget!==null?'Referência do planejador: '+currency(plannerBudget)+' por adulto':'','Autorização de contato: sim'];
    summary=lines.filter(Boolean).join('\n');
    $('#summary-box').textContent=summary;
    quoteWhatsapp.href=whatsappLink(summary);
    fields.forEach(x=>{x.hidden=true;x.disabled=true});actions.hidden=true;result.hidden=false;$('#step-label').textContent='SOLICITAÇÃO PREPARADA';$('#step-percent').textContent='100%';progress.style.width='100%';const h=$('h3',result);h.tabIndex=-1;h.focus({preventScroll:true});if(form.getBoundingClientRect().top<85)form.scrollIntoView({block:'start',behavior:reduced.matches?'auto':'smooth'});
  });
  $('#copy-summary').addEventListener('click',async()=>{let ok=false;try{await navigator.clipboard.writeText(summary);ok=true}catch(_){const text=document.createElement('textarea');text.value=summary;text.style.position='fixed';text.style.opacity='0';document.body.append(text);text.select();try{ok=document.execCommand('copy')}catch{}text.remove()}$('#copy-feedback').textContent=ok?'Resumo copiado.':'Selecione o resumo e copie o texto manualmente.'});
  $('#reset-form').addEventListener('click',()=>{form.reset();profile='';plannerBudget=null;profileNote.hidden=true;planNote.hidden=true;$('#copy-feedback').textContent='';f('phone').setCustomValidity('');show(0,true)});
  show(0);
  if('IntersectionObserver'in window){
    const ribbon=$('.campaign-sign');const io=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)),{rootMargin:'100px'});io.observe(ribbon);
    if(desktop.matches&&!reduced.matches){document.documentElement.classList.add('reveal-on');const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');reveal.unobserve(e.target)}}),{threshold:.1});$$('.offer-card,.calc-shell,.experience-module,.step-card,.contact-panel').forEach(el=>reveal.observe(el))}
  }
})();
/* GEM — STEL V10.10 tilt, scoped to the budget planner. */
(()=>{
 'use strict';
 const shell=document.querySelector('.calc-shell');
 const card=shell?.querySelector('.calc-card');
 const slider=card?.querySelector('#budget-slider');
 if(!shell||!card||!slider)return;
 const motion=matchMedia('(prefers-reduced-motion:no-preference)');
 const desktop=matchMedia('(hover:hover) and (pointer:fine) and (min-width:801px)');
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const neutral=()=>({rx:0,ry:0,x:50,y:50,light:0});
 let current=neutral(),target=neutral(),raf=0,engaged=false,activePointer=null,touchMode=false;
 const paint=()=>{
  card.style.setProperty('--tilt-rx',current.rx.toFixed(3)+'deg');
  card.style.setProperty('--tilt-ry',current.ry.toFixed(3)+'deg');
  card.style.setProperty('--tilt-x',current.x.toFixed(2)+'%');
  card.style.setProperty('--tilt-y',current.y.toFixed(2)+'%');
  card.style.setProperty('--tilt-light',current.light.toFixed(4));
 };
 const clearClasses=()=>card.classList.remove('is-tilting','is-touch-tilting');
 function step(){
  raf=0;let moving=false;
  for(const k of Object.keys(current)){
   const delta=target[k]-current[k];
   if(Math.abs(delta)>(k==='light'?.0005:.035)){current[k]+=delta*.22;moving=true;}
   else current[k]=target[k];
  }
  paint();
  if(moving)raf=requestAnimationFrame(step);
  else if(!engaged)clearClasses();
 }
 function reset(immediate=false){
  engaged=false;target=neutral();
  if(immediate){if(raf)cancelAnimationFrame(raf);raf=0;current=neutral();paint();clearClasses();}
  else if(!raf&&card.classList.contains('is-tilting'))raf=requestAnimationFrame(step);
 }
 function move(event,touch){
  if(!motion.matches)return;
  const r=shell.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const x=clamp((event.clientX-r.left)/r.width,0,1),y=clamp((event.clientY-r.top)/r.height,0,1);
  engaged=true;
  target={rx:touch?clamp((.5-y)*7+1,-4,4):(.5-y)*11,ry:(x-.5)*(touch?9:13),x:x*100,y:y*100,light:touch?.18:.12};
  card.classList.toggle('is-touch-tilting',touch);
  card.classList.add('is-tilting');
  if(!raf)raf=requestAnimationFrame(step);
 }
 function onDown(event){
  if(!motion.matches||!event.isPrimary||activePointer!==null||event.button!==0)return;
  const touch=event.pointerType==='touch'||!desktop.matches;
  if(touch&&!slider.contains(event.target))return;
  if(!touch&&!slider.contains(event.target)){move(event,false);return;}
  activePointer=event.pointerId;touchMode=touch;move(event,touch);
 }
 shell.addEventListener('pointerdown',onDown,{passive:true});
 shell.addEventListener('pointermove',event=>{
  if(activePointer===null&&desktop.matches&&event.pointerType!=='touch')move(event,false);
 },{passive:true});
 shell.addEventListener('pointerleave',()=>{if(activePointer===null)reset();},{passive:true});
 window.addEventListener('pointermove',event=>{
  if(activePointer===event.pointerId)move(event,touchMode);
 },{passive:true});
 function end(event){
  if(activePointer!==event.pointerId)return;
  const wasTouch=touchMode;activePointer=null;touchMode=false;
  const r=shell.getBoundingClientRect();
  if(wasTouch||event.type==='pointercancel'||event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)reset();
  else move(event,false);
 }
 window.addEventListener('pointerup',end,{passive:true});
 window.addEventListener('pointercancel',end,{passive:true});
 const stop=()=>{activePointer=null;touchMode=false;reset(true);};
 motion.addEventListener('change',stop);desktop.addEventListener('change',stop);
 window.addEventListener('scroll',()=>{if(activePointer===null&&(engaged||raf))reset(true);},{passive:true});
 window.addEventListener('blur',stop);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
})();

/* GEM — STEL-inspired perimeter light, gated by visibility and pointer type. */
(()=>{
 'use strict';
 const root=document.querySelector('#conteudo');if(!root)return;
 const media=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 const connection=navigator.connection,allowed=()=>media.matches&&!document.hidden&&!connection?.saveData;
 const groups=[
  [document.querySelector('.masthead'),null,true,true],
  [root.querySelector('.hero-tools'),'.quick-choice',true,false],
  [root.querySelector('.offer-grid'),'.offer-card'],
  [root.querySelector('.calc-shell'),'.calc-card,.calc-total'],
  [root.querySelector('.experience-module'),'.experience-tab,.experience-panel'],
  [root.querySelector('.steps'),'.step-card'],
  [root.querySelector('.about'),'.brand-card'],
  [root.querySelector('.contact-panel'),'.form-card',true]
 ];
 const states=[],registered=new Set();let raf=0,lastFrame=0,ambient=false;
 const clear=state=>{state.cards.forEach(c=>c.classList.remove('gem-spot-on'));state.dirty=false};
 function materialize(state){
  if(state.built)return;state.built=true;
  state.cards=[...(state.includeGroup?[state.el]:[]),...(state.selector?state.el.querySelectorAll(state.selector):[])].filter(card=>!registered.has(card));
  state.cards.forEach(card=>{
   registered.add(card);card.classList.add('gem-spot-target');
   if(getComputedStyle(card).position==='static')card.classList.add('gem-spot-position');
   const light=document.createElement('span');light.className='gem-spot-light';light.setAttribute('aria-hidden','true');card.append(light);
  });
 }
 function measure(state,x,y){
  return state.cards.map(card=>{
   const r=card.getBoundingClientRect();
   if(!r.width||!r.height||card.hidden)return {card,near:false};
   const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom);
   const near=dx*dx+dy*dy<245*245;
   return {card,near,x:near?((x-r.left)*(card.clientWidth||r.width)/r.width).toFixed(1)+'px':'',y:near?((y-r.top)*(card.clientHeight||r.height)/r.height).toFixed(1)+'px':''};
  });
 }
 function apply(records){for(const {card,near,x,y} of records){card.classList.toggle('gem-spot-on',near);if(near){card.style.setProperty('--spot-x',x);card.style.setProperty('--spot-y',y)}}}
 const needsFrames=()=>states.some(st=>st.visible&&((ambient&&!st.pointerOnly)||st.dirty));
 function loop(now){
  raf=0;if(!allowed())return;
  if(now-lastFrame>=40){lastFrame=now;const records=[];
   const active=states.filter(state=>state.visible&&(state.dirty||(ambient&&!state.pointerOnly)));
   active.forEach(materialize);
   // Measure all visible cards first; only then update CSS properties.
   for(const state of active){
    if(state.pointerOnly&&!state.hover){state.dirty=false;continue}
    if(state.hover&&(state.pointerOnly||now-state.last<2500)){records.push(...measure(state,state.x,state.y))}
    else if(ambient&&!state.pointerOnly){const r=state.el.getBoundingClientRect(),t=now/1000;if(r.width&&r.height)records.push(...measure(state,r.left+r.width*(.5+.47*Math.sin(t*.6+state.phase)),r.top+r.height*(.5+.45*Math.sin(t*1.1+state.phase))))}
    state.dirty=false;
   }
   apply(records);
  }
  if(needsFrames())raf=requestAnimationFrame(loop);
 }
 function sync(){
  if(!allowed()){if(raf)cancelAnimationFrame(raf);raf=0;states.forEach(clear);return}
  if(!raf&&needsFrames())raf=requestAnimationFrame(loop);
 }
 groups.forEach(([el,selector,includeGroup,pointerOnly],phase)=>{
  if(!el)return;
  const state={el,selector,includeGroup,pointerOnly,phase,cards:[],built:false,visible:false,hover:false,dirty:false,last:0,x:0,y:0};states.push(state);
  el.addEventListener('pointermove',e=>{if(!allowed()||e.pointerType==='touch')return;state.hover=true;state.dirty=true;state.last=performance.now();state.x=e.clientX;state.y=e.clientY;sync()},{passive:true});
  el.addEventListener('pointerleave',()=>{state.hover=false;if(state.pointerOnly||!ambient)clear(state);sync()},{passive:true});
 });
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{for(const e of entries){const state=states.find(st=>st.el===e.target);if(!state)continue;state.visible=e.isIntersecting;if(!state.visible){state.hover=false;clear(state)}}sync()});
  states.forEach(st=>io.observe(st.el));
 }else{states.forEach(st=>{st.visible=true;st.pointerOnly=true})}
 const startAmbient=()=>setTimeout(()=>{ambient=true;sync()},700);
 if(document.readyState==='complete')startAmbient();else window.addEventListener('load',startAmbient,{once:true});
 media.addEventListener?.('change',sync);connection?.addEventListener?.('change',sync);document.addEventListener('visibilitychange',sync);
})();

/* Pointer-local light for every interactive CTA; no continuous animation loop. */
(()=>{
 const selector='button, a.pill, a.quick-choice, a.offer-link, a.top-link, .site-menu a, summary';
 const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let active=null,pending=null,x=0,y=0,raf=0;
 function reset(){active?.classList.remove('gem-action-lit');active=null}
 function paint(){raf=0;const target=pending;if(!target||!fine.matches||document.hidden){reset();return}
  const r=target.getBoundingClientRect();if(!r.width||!r.height){reset();return}
  if(active!==target){reset();active=target}
  active.style.setProperty('--action-x',(x-r.left)+'px');active.style.setProperty('--action-y',(y-r.top)+'px');active.classList.add('gem-action-lit');
 }
 document.addEventListener('pointermove',e=>{
  if(!fine.matches||e.pointerType==='touch'||navigator.connection?.saveData)return;
  pending=e.target.closest?.(selector)||null;x=e.clientX;y=e.clientY;
  if(!pending&&!active)return;if(!raf)raf=requestAnimationFrame(paint);
 },{passive:true});
 document.addEventListener('pointerout',e=>{if(active&&!active.contains(e.relatedTarget)){pending=null;reset()}},{passive:true});
 window.addEventListener('blur',()=>{pending=null;reset()});document.addEventListener('visibilitychange',()=>{if(document.hidden){pending=null;reset()}});
 fine.addEventListener?.('change',()=>{if(!fine.matches){pending=null;reset()}});
})();

/* V13 — animate only FAQ answers; retain native details when motion is reduced. */
(()=>{
 'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.faq-list details').forEach(details=>{
  const summary=details.querySelector('summary'),answer=details.querySelector('.faq-answer');
  if(!summary||!answer||typeof answer.animate!=='function')return;
  let animation=null,target=details.open;
  const finish=open=>{
   const running=animation;animation=null;target=open;
   if(running)running.cancel();
   details.open=open;details.classList.remove('is-faq-closing');
  };
  summary.addEventListener('click',event=>{
   if(event.defaultPrevented||reduce.matches)return;
   event.preventDefault();
   const open=!(animation?target:details.open);
   const start=details.open?answer.getBoundingClientRect().height:0;
   const opacity=details.open?Number(getComputedStyle(answer).opacity):0;
   if(animation){animation.cancel();animation=null}
   target=open;
   if(open)details.open=true;
   details.classList.toggle('is-faq-closing',!open);
   const end=open?answer.scrollHeight:0;
   if(Math.abs(start-end)<.5){finish(open);return}
   const full=Math.max(answer.scrollHeight,start,end,1);
   const duration=Math.max(120,Math.round((open?330:270)*Math.abs(end-start)/full));
   const next=answer.animate([{height:start+'px',opacity},{height:end+'px',opacity:open?1:0}],{duration,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
   animation=next;
   next.onfinish=()=>{if(animation===next)finish(open)};
  });
  reduce.addEventListener?.('change',()=>{if(reduce.matches&&animation)finish(target)});
 });
})();
