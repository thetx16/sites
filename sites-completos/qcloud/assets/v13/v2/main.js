document.querySelectorAll('.nav-group>button').forEach(button=>{
  button.addEventListener('click',()=>{
    const group=button.parentElement;
    const open=group.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    document.querySelectorAll('.nav-group').forEach(other=>{
      if(other!==group){other.classList.remove('open');other.querySelector('button').setAttribute('aria-expanded','false')}
    });
  });
});
document.addEventListener('click',event=>{
  if(!event.target.closest('.nav-group')) document.querySelectorAll('.nav-group').forEach(group=>{
    group.classList.remove('open');group.querySelector('button').setAttribute('aria-expanded','false');
  });
});
const menuButton=document.querySelector('.menu-toggle');
menuButton?.addEventListener('click',()=>{
  const open=document.querySelector('.mobile-nav').classList.toggle('open');
  menuButton.setAttribute('aria-expanded',String(open));
  menuButton.textContent=open?'Fechar':'Menu';
});
document.querySelector('#contact-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity()) return;
  const data=new FormData(form);
  const subject=encodeURIComponent('Contato pelo site QCloud — '+location.pathname);
  const body=encodeURIComponent(`Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\nEmpresa: ${data.get('empresa')}\nPágina: ${location.href}\n\nMensagem:\n${data.get('mensagem')}`);
  location.href=`mailto:comercial@qualitytechnology.com.br?subject=${subject}&body=${body}`;
});

// Formulários da copy revisada: preserva envio pelo aplicativo de e-mail.
document.querySelectorAll('[data-qcloud-form]').forEach(form=>form.addEventListener('submit',event=>{event.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const body=Array.from(data.entries()).map(([k,v])=>k+': '+v).join('\n');location.href='mailto:comercial@qualitytechnology.com.br?subject='+encodeURIComponent('Contato pelo site QCloud — '+location.pathname)+'&body='+encodeURIComponent(body+'\nPágina: '+location.href)}));



// Iconography pre-rendered in HTML.
/* TF Motion — progressive enhancement, all QCloud pages.
   Native scroll on touch/trackpads; damped discrete mouse wheel.
   Based on Fastnet, Romano and Trier's motion patterns. */
(()=>{
'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width: 951px)');
const main=document.querySelector('main');
if(!main)return;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const enabled=()=>!reduce.matches&&!document.hidden;
const ease='cubic-bezier(.22,.78,.2,1)';
const activeAnimations=new Set();
function animate(el,frames,options){
  if(!enabled()||typeof el.animate!=='function')return null;
  const a=el.animate(frames,options);activeAnimations.add(a);
  const clear=()=>activeAnimations.delete(a);
  a.addEventListener('finish',clear,{once:true});a.addEventListener('cancel',clear,{once:true});
  return a;
}

// GSAP smooth scroll for conventional mouse wheels; native precision/touch scrolling.
const gs=window.gsap,plugin=window.ScrollToPlugin;
if(gs&&plugin)gs.registerPlugin(plugin);
let wheelTween=null,wheelGoal=0;
const stopWheel=()=>{if(wheelTween){const t=wheelTween;wheelTween=null;t.kill()}};
function nestedScroll(target){
 for(let el=target instanceof Element?target:null;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
  if(el.matches('input,textarea,select,[contenteditable="true"],.copy-table-wrap,.mobile-nav'))return true;
  if(el.scrollHeight>el.clientHeight+1&&/auto|scroll/.test(getComputedStyle(el).overflowY))return true;
 }return false;
}
if(gs&&plugin)window.addEventListener('wheel',e=>{
 if(!enabled()||!fine.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>0||nestedScroll(e.target)){stopWheel();return}
 const discrete=e.deltaMode===1||(e.deltaMode===0&&Number.isInteger(e.deltaY)&&Math.abs(e.deltaY)>=80);
 if(!discrete||e.deltaMode===2){stopWheel();return}
 const delta=e.deltaMode===1?e.deltaY*32:e.deltaY,max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 if(!wheelTween)wheelGoal=window.scrollY;
 const goal=clamp(wheelGoal+clamp(delta,-240,240),0,max);
 if(!wheelTween&&Math.abs(goal-window.scrollY)<1)return;
 e.preventDefault();stopWheel();wheelGoal=goal;
 wheelTween=gs.to(window,{duration:.58,scrollTo:{y:goal,autoKill:true,onAutoKill:()=>{wheelTween=null}},ease:'power2.out',overwrite:'auto',onComplete:()=>{wheelTween=null}});
},{passive:false});
for(const ev of ['keydown','pointerdown','touchstart','hashchange','popstate','resize','blur'])window.addEventListener(ev,stopWheel,{passive:true});
// Animate only as yet unseen cards before they enter the viewport. No opacity resets.
if(gs&&'IntersectionObserver' in window){
 let interacted=false;
 for(const ev of ['wheel','touchmove','keydown','pointerdown'])window.addEventListener(ev,()=>{interacted=true},{passive:true,once:true});
 const cards=[...main.querySelectorAll('.card-grid > .card,.solution-grid > .solution-card')];
 const io=new IntersectionObserver(entries=>{
  for(const e of entries){if(!e.isIntersecting)continue;io.unobserve(e.target);
   if(!interacted||!enabled()||e.boundingClientRect.top<innerHeight||e.boundingClientRect.top>innerHeight+110)continue;
   gs.fromTo(e.target,{y:7},{y:0,duration:.5,ease:'power2.out',clearProps:'transform',overwrite:'auto'});
  }
 },{rootMargin:'0px 0px 80px 0px',threshold:0});
 cards.forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight+80)io.observe(el)});
 reduce.addEventListener('change',()=>{if(reduce.matches){io.disconnect();cards.forEach(el=>{gs.killTweensOf(el);gs.set(el,{clearProps:'transform'})})}});
}
const clearPar=()=>{},queuePar=()=>{};
// The shared motion.js owns FAQ interactions when GSAP is available.
// Keep the measured-height fallback for pages without GSAP and the mobile submenu.
const disclosures=[...document.querySelectorAll(gs ? '.mobile-nav details' : '.home-faq details,.copy-faq details,.mobile-nav details')];
const states=new Map();
for(const d of disclosures){
  const summary=d.querySelector(':scope > summary');if(!summary)continue;
  const st={animation:null,desired:d.open};states.set(d,st);
  const finish=()=>{const a=st.animation;st.animation=null;if(a)a.cancel();d.open=st.desired;d.style.removeProperty('height');d.style.removeProperty('overflow')};
  st.finish=finish;
  summary.addEventListener('click',e=>{
    if(d.dataset.faqMotion) return;
    if(!enabled()||typeof d.animate!=='function'){if(st.animation)finish();return}
    if(e.target instanceof Element&&e.target.closest('a,button,input,select,textarea'))return;
    e.preventDefault();const start=d.getBoundingClientRect().height;
    if(st.animation){const a=st.animation;st.animation=null;a.cancel();}
    else st.desired=d.open;
    st.desired=!st.desired;d.open=true;d.style.removeProperty('height');d.style.overflow='hidden';
    const expanded=d.getBoundingClientRect().height;
    const s=getComputedStyle(d),border=parseFloat(s.borderTopWidth||0)+parseFloat(s.borderBottomWidth||0),pad=parseFloat(s.paddingTop||0)+parseFloat(s.paddingBottom||0);
    const end=st.desired?expanded:summary.getBoundingClientRect().height+border+pad;
    const a=animate(d,[{height:start+'px'},{height:end+'px'}],{duration:st.desired?330:270,easing:ease,fill:'both'});
    if(!a){finish();return}st.animation=a;
    a.onfinish=()=>{if(st.animation===a)finish()};
  });
}
// Press feedback on actual controls only; static cards don't pretend to be links.
const interactive='.button:not([aria-disabled="true"]):not(:disabled),.header-cta,.menu-toggle,.solution-card,.text-link:not([aria-disabled="true"]),.nav-group>button,.nav-menu a,.mobile-nav a';
let pressed=null;
function release(){if(pressed){pressed.classList.remove('tf-pressed');pressed=null}}
document.addEventListener('pointerdown',e=>{if(!enabled()||e.button!==0)return;const t=e.target instanceof Element?e.target.closest(interactive):null;if(!t)return;release();pressed=t;t.classList.add('tf-pressed')},{passive:true});
for(const ev of ['pointerup','pointercancel','blur'])window.addEventListener(ev,release,{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const t=document.querySelector('.menu-toggle[aria-expanded="true"]');if(t){t.click();t.focus();}document.querySelectorAll('.nav-group.open').forEach(g=>{g.classList.remove('open');g.querySelector('button')?.setAttribute('aria-expanded','false')});}});
document.querySelector('.mobile-nav')?.addEventListener('click',e=>{if(e.target instanceof Element&&e.target.closest('a[href]')){const t=document.querySelector('.menu-toggle[aria-expanded="true"]');if(t)t.click()}});
// Menu appearance, without delaying existing navigation or changing aria.
if('MutationObserver' in window){
 const menu=document.querySelector('.mobile-nav');
 if(menu)new MutationObserver(()=>{if(menu.classList.contains('open'))animate(menu,[{opacity:.65,translate:'0 -5px'},{opacity:1,translate:'0 0'}],{duration:230,easing:ease,fill:'none'})}).observe(menu,{attributes:true,attributeFilter:['class']});
}
function resetMotion(){stopWheel();clearPar();release();for(const st of states.values())if(st.animation)st.finish();for(const a of activeAnimations)a.cancel();activeAnimations.clear();if(enabled())queuePar()}
reduce.addEventListener('change',resetMotion);fine.addEventListener('change',resetMotion);
document.addEventListener('visibilitychange',resetMotion);
})();


/* QCloud: a single accessible lead wizard for all existing contact forms.
   Native fields and original mailto submit listeners remain untouched.
   Reference: Trier Wailer, experience-flow.js. */
(()=>{
  'use strict';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
  const forms=document.querySelectorAll('main .contact-form');
  for(const form of forms){

    const steps=[...form.querySelectorAll('.qc-wizard-stage > .qc-wizard-step')];
    const submit=form.querySelector('.qc-wizard-nav button[type="submit"]');
    if(steps.length<2||!submit)continue;
    const total=steps.length;
    let index=0,transition=null,resetTimer=0,opening=false;
    const count=form.querySelector('.qc-wizard-count'),percent=form.querySelector('.qc-wizard-percent'),rail=form.querySelector('.qc-wizard-rail'),fill=form.querySelector('.qc-wizard-fill'),prev=form.querySelector('.qc-wizard-prev'),next=form.querySelector('.qc-wizard-next'),message=form.querySelector('.qc-wizard-status');
    function progress(value){
      const pct=Math.max(0,Math.min(100,Math.round(value)));
      count.textContent='Etapa '+(index+1)+' de '+total;percent.textContent=pct+'%';
      rail.setAttribute('aria-valuenow',String(pct));fill.style.width=pct+'%';
    }
    function stopTransition(){
      if(transition){transition.cancel();transition=null}
      form.classList.remove('qc-wizard-transition');
    }
    function show(to,{focus=true,motion=true}={}){
      const from=index;index=Math.max(0,Math.min(total-1,to));
      stopTransition();
      steps.forEach((step,i)=>{step.hidden=i!==index});
      prev.hidden=index===0;next.hidden=index===total-1;submit.hidden=index!==total-1;
      progress(index*100/total);
      if(focus){
        const control=steps[index].querySelector('input:not([type="hidden"]),select,textarea');
        control?.focus({preventScroll:true});
      }
      if(motion&&!reduce.matches&&steps[index].animate&&from!==index){
        form.classList.add('qc-wizard-transition');
        transition=steps[index].animate([{opacity:.55,transform:'translateX('+(index>from?12:-12)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:280,easing:'cubic-bezier(.22,.78,.2,1)',fill:'none'});
        const current=transition;current.onfinish=()=>{if(transition===current){transition=null;form.classList.remove('qc-wizard-transition')}};
      }
    }
    function validate(i){
      for(const control of steps[i].querySelectorAll('input,select,textarea')){
        if(control.type==='hidden'||control.disabled)continue;
        if(!control.checkValidity()){show(i,{focus:false,motion:false});control.reportValidity();control.focus({preventScroll:true});return false}
      }return true;
    }
    function advance(){if(!opening&&validate(index)&&index<total-1)show(index+1)}
    prev.addEventListener('click',()=>{if(!opening)show(index-1)});
    next.addEventListener('click',advance);
    form.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&!e.isComposing&&index<total-1&&e.target.matches('input:not([type="button"]):not([type="submit"])')){
        e.preventDefault();advance();
      }
    });
    // Capture first: existing mailto listeners run only after the last valid step.
    form.addEventListener('submit',e=>{
      if(opening){e.preventDefault();e.stopImmediatePropagation();return}
      if(index<total-1){e.preventDefault();e.stopImmediatePropagation();advance();return}
      for(let i=0;i<total;i++){if(!validate(i)){e.preventDefault();e.stopImmediatePropagation();return}}
      progress(100);opening=true;form.classList.add('qc-wizard-opening');form.setAttribute('aria-busy','true');
      message.textContent='Abrindo seu aplicativo de e-mail…';
      clearTimeout(resetTimer);
      // This is a handoff, not a server-confirmed send. Never claim lead delivery.
      resetTimer=setTimeout(()=>{opening=false;form.classList.remove('qc-wizard-opening');form.removeAttribute('aria-busy');message.textContent='Finalize o envio no seu aplicativo de e-mail.'},1200);
    },true);
    form.addEventListener('input',()=>{if(!opening){message.textContent='';progress(index*100/total)}});
    form.addEventListener('reset',()=>{clearTimeout(resetTimer);opening=false;form.classList.remove('qc-wizard-opening');form.removeAttribute('aria-busy');message.textContent='';show(0,{focus:false,motion:false})});
    reduce.addEventListener('change',stopTransition);
    form.noValidate=true;
    show(0,{focus:false,motion:false});
  }
})();


/* Timeline progress follows the viewport, never hides content. */
(()=>{
 const lists=[...document.querySelectorAll('main .home-steps,main .copy-steps')];if(!lists.length)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let frame=0;
 const update=()=>{
   frame=0;
   for(const list of lists){
     const rect=list.getBoundingClientRect();if(rect.bottom<0||rect.top>innerHeight)continue;
     const items=[...list.children].filter(el=>el.tagName==='LI');if(!items.length)continue;
     let active=0;const cursor=innerHeight*.61;
     items.forEach((el,i)=>{if(el.getBoundingClientRect().top<cursor)active=i});
     items.forEach((el,i)=>{el.classList.toggle('qc-step-seen',i<=active);el.classList.toggle('qc-step-current',i===active)});
   }
 };
 const queue=()=>{if(!frame)frame=requestAnimationFrame(update)};
 window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});

 queue();
})();

if("IntersectionObserver" in window){const v2Observer=new IntersectionObserver(es=>es.forEach(e=>e.target.querySelectorAll(".flow,.blink").forEach(n=>n.style.animationPlayState=e.isIntersecting?"running":"paused")));document.querySelectorAll(".v2-art").forEach(el=>v2Observer.observe(el));}
