function el(id){return document.getElementById(id)}
function toast(t){el('toast').textContent=t;el('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>el('toast').hidden=true,4000)}
const stepChecks=[...document.querySelectorAll('[data-step]')];
const progressKey='new-moblly-playbook-v15';
let stepState={};
try {
 const saved=JSON.parse(localStorage.getItem(progressKey)||'null');
 if(saved&&typeof saved==='object'&&!Array.isArray(saved))stepState=saved;
 else {
  const old=JSON.parse(localStorage.getItem('new-moblly-playbook-v14')||'{}')||{};
  stepChecks.forEach(x=>{if(old[x.dataset.step.split('-')[0]]===true)stepState[x.dataset.step]=true});
  localStorage.setItem(progressKey,JSON.stringify(stepState));
 }
}catch(e){}
function updateDelivery(){
 let completed=0;
 for(let w=1;w<=4;w++){
  const checks=stepChecks.filter(x=>x.dataset.step.startsWith(w+'-'));
  const n=checks.filter(x=>x.checked).length;
  el('week-status-'+w).textContent=n+'/3 concluídas';
  el('week-'+w).classList.toggle('is-complete',n===3);
  if(n===3)completed++;
 }
 const n=stepChecks.filter(x=>x.checked).length;
 el('deliveryProgress').textContent=n+'/12 ações · '+completed+'/4 entregas concluídas';
 stepChecks.forEach(x=>x.closest('.simple-check').parentElement.classList.toggle('is-step-complete',x.checked));
}
stepChecks.forEach(x=>{
 x.checked=stepState[x.dataset.step]===true;
 x.addEventListener('change',()=>{
  stepState[x.dataset.step]=x.checked;
  try{localStorage.setItem(progressKey,JSON.stringify(stepState))}catch(e){toast('Não foi possível salvar o progresso neste navegador.')}
  updateDelivery();
 });
});
updateDelivery();
// Seletor direto para acessar as camadas mesmo quando estiverem sobrepostas.
const layerControls=document.createElement('div');layerControls.className='layer-controls';layerControls.setAttribute('aria-label','Selecionar frente do playbook');document.querySelector('.ecosystem').append(layerControls);
document.querySelectorAll('[data-layer]').forEach((layer,i)=>{const b=document.createElement('button');b.type='button';b.textContent=String(i+1).padStart(2,'0');b.setAttribute('aria-label','Ir para '+layer.getAttribute('aria-label').split(': ')[1]);b.title=b.getAttribute('aria-label');b.setAttribute('aria-pressed',String(i===0));b.addEventListener('click',()=>layer.click());layerControls.append(b);layer.addEventListener('click',()=>{[...layerControls.children].forEach((n,j)=>n.setAttribute('aria-pressed',String(i===j)))});});
// Progressive enhancement: content stays available without animation support.
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
document.body.classList.add('motion-enabled');
const heroMotion=document.querySelector('.motion-hero'),stackMotion=el('motionStack'),motionButton=el('motionToggle');
let motionPaused=motionPreference.matches,framePending=false,heroOnscreen=true;
function setMotion(paused){motionPaused=paused;document.body.classList.toggle('motion-paused',paused);motionButton.textContent=paused?'Ativar animações':'Pausar animações';motionButton.setAttribute('aria-pressed',String(paused));if(paused){stackMotion.style.setProperty('--tilt-x','0deg');stackMotion.style.setProperty('--tilt-y','0deg');}}
setMotion(motionPaused);motionButton.addEventListener('click',()=>setMotion(!motionPaused));motionPreference.addEventListener('change',e=>setMotion(e.matches));
const layerNames=["Modelos de booths","Mesas e cadeiras","Personalização de cores","Validação e publicação"];
// Navegação direta da hero: preserva a seleção visual e abre a entrega correta.
const layerTargets=['week-1','week-2','week-3','week-4'];
function navigateLayer(i){
 const target=el(layerTargets[i]);if(!target)return;

 if(target.matches('details'))target.open=true;
 else {const first=target.querySelector('details.stage');if(first)first.open=true;}
 const focusTarget=target.querySelector('h3')||target;
 if(!focusTarget.matches('summary'))focusTarget.setAttribute('tabindex','-1');
 focusTarget.focus({preventScroll:true});
 try{if(location.hash!=='#'+target.id)history.pushState(null,'','#'+target.id);}catch(e){/* A navegação funciona mesmo em prévias locais. */}
 const header=document.querySelector('header');
 const offset=header?header.getBoundingClientRect().height+18:18;
 window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset),behavior:motionPaused||motionPreference.matches?'instant':'smooth'});
}

document.querySelectorAll('[data-layer]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-layer]').forEach(n=>{const selected=n===button;n.classList.toggle('selected',selected);n.setAttribute('aria-pressed',String(selected))});const i=Number(button.dataset.layer);el('layerIndex').textContent=String(i+1).padStart(2,'0')+' / 04';el('layerCaption').textContent=layerNames[i];navigateLayer(i);}));
document.querySelectorAll('[data-layer]').forEach((button,i)=>{button.setAttribute('aria-controls',layerTargets[i]);button.title='Ir para '+layerNames[i];button.setAttribute('aria-label','Ir para '+layerNames[i]);});[...layerControls.children].forEach((button,i)=>button.setAttribute('aria-controls',layerTargets[i]));
heroMotion.addEventListener('pointermove',e=>{if(motionPaused||e.pointerType!=='mouse'||!heroOnscreen)return;const r=heroMotion.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;heroMotion.style.setProperty('--pointer-x',(x*100)+'%');heroMotion.style.setProperty('--pointer-y',(y*100)+'%');stackMotion.style.setProperty('--tilt-x',((x-.5)*7)+'deg');stackMotion.style.setProperty('--tilt-y',((y-.5)*6)+'deg');});heroMotion.addEventListener('pointerleave',()=>{stackMotion.style.setProperty('--tilt-x','0deg');stackMotion.style.setProperty('--tilt-y','0deg')});
function updateScrollMotion(){framePending=false;if(motionPaused||!heroOnscreen)return;const r=heroMotion.getBoundingClientRect(),progress=Math.min(1,Math.max(0,-r.top/r.height));stackMotion.style.setProperty('--scroll-shift',Math.round(progress*80)+'px');stackMotion.style.setProperty('--rx',(56-progress*27)+'deg');stackMotion.style.setProperty('--rz',(-32+progress*27)+'deg');}
window.addEventListener('scroll',()=>{if(!framePending&&!motionPaused&&heroOnscreen){framePending=true;requestAnimationFrame(updateScrollMotion)}},{passive:true});
if('IntersectionObserver' in window){const visibility=new IntersectionObserver(entries=>{heroOnscreen=entries[0].isIntersecting;document.querySelector('.scene').style.animationPlayState=heroOnscreen?'running':'paused'});visibility.observe(heroMotion);const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');reveal.unobserve(e.target)}}),{threshold:.06,rootMargin:'0px 0px -15px 0px'});document.querySelectorAll('.section-head,.stage,.card,.shopping,.stats,.overview-motion').forEach(n=>{n.classList.add('will-reveal');reveal.observe(n)});}



// Identidade de abertura: reproduz a cada carregamento, com saída automática e opção de pular.
const introScreen=el('brandIntro'),skipIntro=el('skipIntro');let introTimer,introExitTimer,introCounterTimer,introPreviousFocus,introInertNodes=[],introRunning=false;
function closeBrandIntro(immediate=false){if(!introRunning)return;clearTimeout(introTimer);clearTimeout(introExitTimer);clearInterval(introCounterTimer);introRunning=false;document.body.classList.remove('intro-active');introInertNodes.forEach(n=>n.inert=false);introInertNodes=[];el('introFrame').textContent='100';if(immediate)introScreen.hidden=true;else{introScreen.classList.add('intro-out');introExitTimer=setTimeout(()=>introScreen.hidden=true,760)}if(introScreen.contains(document.activeElement)){if(introPreviousFocus&&introPreviousFocus!==document.body&&introPreviousFocus.isConnected)introPreviousFocus.focus({preventScroll:true});else{document.querySelector('.entry-copy h1').setAttribute('tabindex','-1');document.querySelector('.entry-copy h1').focus({preventScroll:true})}}}
function playBrandIntro(){if(motionPreference.matches||motionPaused){closeBrandIntro(true);toast('Animações reduzidas. A abertura foi dispensada.');return}clearTimeout(introExitTimer);clearTimeout(introTimer);clearInterval(introCounterTimer);introPreviousFocus=document.activeElement;introScreen.hidden=false;introScreen.classList.remove('intro-out');introScreen.style.animation='none';void introScreen.offsetWidth;introScreen.style.animation='';introScreen.querySelectorAll('*').forEach(n=>{n.style.animation='none'});void introScreen.offsetWidth;introScreen.querySelectorAll('*').forEach(n=>n.style.animation='');document.body.classList.add('intro-active');introRunning=true;introInertNodes=[...document.body.children].filter(n=>n!==introScreen&&n.tagName!=='SCRIPT'&&!n.inert);introInertNodes.forEach(n=>n.inert=true);skipIntro.focus({preventScroll:true});const start=performance.now();el('introFrame').textContent='000';introCounterTimer=setInterval(()=>{el('introFrame').textContent=String(Math.min(100,Math.floor((performance.now()-start)/26))).padStart(3,'0')},40);introTimer=setTimeout(()=>closeBrandIntro(),2700);}
skipIntro.addEventListener('click',()=>closeBrandIntro());el('replayIntro').addEventListener('click',playBrandIntro);introScreen.addEventListener('keydown',e=>{if(e.key==='Escape')closeBrandIntro();if(e.key==='Tab'){e.preventDefault();skipIntro.focus()}});motionPreference.addEventListener('change',e=>{if(e.matches)closeBrandIntro(true)});window.addEventListener('pagehide',()=>closeBrandIntro(true));window.addEventListener('beforeprint',()=>closeBrandIntro(true));if(!motionPreference.matches)playBrandIntro();
let pageScrollScheduled=false;function updateReading(){pageScrollScheduled=false;const range=document.documentElement.scrollHeight-innerHeight;el('readingFill').style.transform='scaleX('+(range>0?Math.min(1,Math.max(0,scrollY/range)):0)+')';}window.addEventListener('scroll',()=>{if(!pageScrollScheduled){pageScrollScheduled=true;requestAnimationFrame(updateReading)}},{passive:true});window.addEventListener('resize',updateReading);updateReading();
