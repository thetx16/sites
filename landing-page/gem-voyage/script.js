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
  function updateScroll(){scrollQueued=false;mast.classList.toggle('scrolled',scrollY>25);const h=hero.getBoundingClientRect(),c=contact.getBoundingClientRect();dock.hidden=!(h.bottom<100&&c.top>innerHeight*.75)}
  addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll,{passive:true});updateScroll();

  // Start playback as soon as the hero is visible, including during the logo intro.
  const bgVideo=$('.hero-video');
  if(bgVideo){
    const mobile=matchMedia('(max-width:800px)');
    const connection=navigator.connection;
    const media=bgVideo.parentElement;
    const bounds=media.getBoundingClientRect();
    let inView=bounds.bottom>0&&bounds.top<innerHeight;
    let failed=false;
    const motionAllowed=()=>!reduced.matches&&!connection?.saveData&&!/^(slow-)?2g$/.test(connection?.effectiveType||'');
    const shouldPlay=()=>motionAllowed()&&inView&&!document.hidden&&!failed;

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
    syncVideo();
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
  function currency(v){return new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(Number(v))}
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
  const tabs=$$('.experience-tab'),panels=$$('.experience-panel');
  function activate(i,focus=false){tabs.forEach((tab,j)=>{const on=j===i;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;panels[j].hidden=!on;if(on){const image=$('img',panels[j]);if(image.dataset.src){image.srcset=image.dataset.srcset;image.src=image.dataset.src;delete image.dataset.src;delete image.dataset.srcset}if(focus)tab.focus()}})}
  tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(i));tab.addEventListener('keydown',e=>{let j=i;if(['ArrowDown','ArrowRight'].includes(e.key))j=(i+1)%tabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))j=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();activate(j,true)})});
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
  if(desktop.matches&&!reduced.matches){
    $$('.spotlight').forEach(el=>el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--px',e.clientX-r.left+'px');el.style.setProperty('--py',e.clientY-r.top+'px')},{passive:true}));
    const tilt=$('.calc-shell'),card=$('.calc-card');tilt.addEventListener('pointermove',e=>{const r=tilt.getBoundingClientRect();card.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*4).toFixed(2)+'deg');card.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*4).toFixed(2)+'deg')},{passive:true});tilt.addEventListener('pointerleave',()=>{card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg')});
  }
})();
