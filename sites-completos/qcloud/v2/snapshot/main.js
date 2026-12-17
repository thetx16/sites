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



/* TFBuilder — semantic iconography, reusable feature components. */
(()=>{
'use strict';
const shapes={
cloud:'<path d="M7 18h11a4 4 0 0 0 .5-8 6.5 6.5 0 0 0-12-1.7A4.9 4.9 0 0 0 7 18Z"/><path d="m10 14 2 2 4-4"/>',
gauge:'<path d="M4 17a8 8 0 1 1 16 0M12 13l4-4M3 19h18"/><circle cx="12" cy="13" r="1.4"/>',
panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11m3-7h5m-5 3h3"/>',
headset:'<path d="M4 13v-2a8 8 0 0 1 16 0v2M20 17v1a3 3 0 0 1-3 3h-3"/><rect x="3" y="12" width="4" height="6" rx="2"/><rect x="17" y="12" width="4" height="6" rx="2"/>',
activity:'<path d="M2 12h4l3-7 5 14 3-7h5"/><circle cx="19" cy="5" r="2"/>',
layers:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
sliders:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="var(--qc-icon-surface,currentColor)"/><circle cx="16" cy="12" r="2" fill="var(--qc-icon-surface,currentColor)"/><circle cx="10" cy="18" r="2" fill="var(--qc-icon-surface,currentColor)"/>',
growth:'<path d="M4 19V5m0 14h16M7 15l5-5 3 3 5-7m-5 0h5v5"/>',
transfer:'<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
template:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><path d="M17.5 14v7M14 17.5h7"/>',
backup:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 1.7 3.6 3 8 3m8-10v4M4 12v6c0 1.7 3.6 3 8 3m4-8 2 2 4-4"/>',
shield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
team:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3c2 1 3 2.4 3 4v3"/>',
message:'<path d="M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4v-4H3V5a1 1 0 0 1 1-1Z"/><path d="M7 9h10M7 13h7"/>',
phone:'<path d="m7 3 3 5-3 3a15 15 0 0 0 6 6l3-3 5 3-1 4C10 22 2 14 3 4l4-1Z"/>',
wallet:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 9V6l13-3m5 8h-6a2 2 0 0 0 0 4h6"/><circle cx="15" cy="13" r=".7"/>',
network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
server:'<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6"/>',
pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
folder:'<path d="M3 6h7l3 3h8v11H3V6Z"/><path d="M3 6V4h7l3 3h6"/>',
check:'<path d="m5 12 4 4L19 6"/><circle cx="12" cy="12" r="10" opacity=".35"/>'
};
function svg(key){const el=document.createElement('span');el.className='qc-feature-icon';el.setAttribute('aria-hidden','true');el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(shapes[key]||shapes.check)+'</svg>';return el;}
const semantic=[
[/mensalidade|preço|custo|fatur|receita|condiç.*comerc|remunera|econom|orçamento/i,'wallet'],
[/tráfego|transferência|redistribu|migra|restaura/i,'transfer'],
[/waf|firewall|proteç|seguran|ameaça|disaster/i,'shield'],
[/permiss|mfa|isolamento|autentica/i,'lock'],
[/snapshot|backup|retenção|cópia/i,'backup'],
[/0800|telefone|whatsapp/i,'phone'],
[/atendimento|suporte|especialista|humanizado/i,'headset'],
[/canal|chamado|contato/i,'message'],
[/monitoramento|monitorar|tempo real|alerta|qnoc|indicador/i,'activity'],
[/alta performance|desempenho|disponibilidade/i,'gauge'],
[/template|modelo pronto|nova instância/i,'template'],
[/portal|painel|histórico/i,'panel'],
[/equipe|treinamento|capacita/i,'team'],
[/expansão|evolu|cresce|novas demandas|escalab/i,'growth'],
[/dimensiona|configura|ajuste|recursos/i,'sliders'],
[/data center|equinix|cirion|servidor/i,'server'],
[/arquivo|pasta|documento/i,'folder'],
[/rede|conectividade|integração/i,'network'],
[/sistemas|aplicaç|infraestrutura/i,'layers'],
[/cloud|nuvem/i,'cloud'],
[/prazo|24x7|tempo/i,'clock']];
const choose=(txt)=>semantic.find(([re])=>re.test(txt))?.[1]||'check';
const homeSets={inicio:['cloud','gauge','panel','headset','activity'],ambiente:['layers','sliders','growth'],portal:['transfer','template','activity','backup','shield'],atendimento:['activity','backup','team','headset','message','phone'],previsibilidade:['wallet','transfer','sliders']};
for(const list of document.querySelectorAll('main .home-checks,main .check-grid')){
  if(list.closest('.legal-layout'))continue;
  const items=[...list.children].filter(el=>el.tagName==='LI');
  if(!items.length)continue;
  const section=list.closest('section');
  const custom=homeSets[section?.id];
  list.classList.add('qc-feature-list');
  if(section?.id==='inicio')list.classList.add('qc-feature-compact');
  if(section?.id==='previsibilidade')list.classList.add('qc-feature-benefits');
  items.forEach((li,i)=>{
    if(li.classList.contains('qc-feature-item'))return;
    const key=custom?.[i]||choose(li.textContent);
    const text=document.createElement('span');text.className='qc-feature-copy';
    while(li.firstChild)text.append(li.firstChild);
    li.classList.add('qc-feature-item');
    li.append(svg(key),text);
  });
}
for(const card of document.querySelectorAll('main .card')){
  const mark=card.querySelector(':scope > .card-mark');if(!mark||mark.children.length)continue;
  const h=card.querySelector(':scope > h3:not(.copy-minor-heading)')||card.querySelector(':scope > h3');if(!h)continue;
  const location=card.classList.contains('home-location');
  mark.classList.add('qc-card-icon');mark.append(svg(location?'server':choose(h.textContent)));
  if(location){
    const match=h.textContent.match(/^(.+),\s*(São Paulo|Rio de Janeiro)$/);
    if(match){
      const name=document.createElement('span');name.className='qc-location-name';name.textContent=match[1];
      const city=document.createElement('span');city.className='qc-location-city';
      const comma=document.createElement('span');comma.className='qc-location-comma';comma.textContent=', ';
      city.append(svg('pin'),comma,document.createTextNode(match[2]));
      h.replaceChildren(name,city);
    }
  }
}
})();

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
// Scroll easing: only conventional wheel steps. No wrappers, sticky changes,
// touch interception, scroll snapping or altered keyboard navigation.
let wheelFrame=0,wheelGoal=0,wheelPosition=0,wheelTime=0;
const stopWheel=()=>{if(wheelFrame)cancelAnimationFrame(wheelFrame);wheelFrame=0;wheelTime=0;};
function nestedScroll(target,delta){
  for(let el=target instanceof Element?target:null;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
    if(el.matches('input,textarea,select,[contenteditable="true"],.copy-table-wrap,.mobile-nav'))return true;
    const style=getComputedStyle(el);
    if(/auto|scroll/.test(style.overflowY)&&el.scrollHeight>el.clientHeight+1)return true;
  }return false;
}
function tickWheel(now){
  wheelFrame=0;if(!enabled()||!fine.matches){stopWheel();return}
  const dt=wheelTime?Math.min(50,now-wheelTime):16;wheelTime=now;
  wheelGoal=clamp(wheelGoal,0,Math.max(0,document.documentElement.scrollHeight-innerHeight));
  wheelPosition+=(wheelGoal-wheelPosition)*(1-Math.exp(-dt/84));
  if(Math.abs(wheelGoal-wheelPosition)<.65){window.scrollTo({top:wheelGoal,behavior:'instant'});stopWheel();return}
  window.scrollTo({top:wheelPosition,behavior:'instant'});
  wheelFrame=requestAnimationFrame(tickWheel);
}
window.addEventListener('wheel',e=>{
  if(!enabled()||!fine.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>0||nestedScroll(e.target,e.deltaY)){stopWheel();return}
  // Fractional/small deltas commonly come from precision trackpads.
  const discrete=e.deltaMode===1||(e.deltaMode===0&&Number.isInteger(e.deltaY)&&Math.abs(e.deltaY)>=80);
  if(!discrete||e.deltaMode===2){stopWheel();return}
  const delta=e.deltaMode===1?e.deltaY*32:e.deltaY;
  const max=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  if(!wheelFrame){wheelPosition=window.scrollY;wheelGoal=wheelPosition;wheelTime=0;}
  const next=clamp(wheelGoal+clamp(delta,-240,240),0,max);
  if(!wheelFrame&&Math.abs(next-wheelPosition)<1)return;
  e.preventDefault();wheelGoal=next;
  if(!wheelFrame)wheelFrame=requestAnimationFrame(tickWheel);
},{passive:false});
for(const ev of ['keydown','pointerdown','touchstart','hashchange','popstate','resize','blur'])window.addEventListener(ev,stopWheel,{passive:true});
// Safe, individually staggered scroll reveals. Content is never hidden in CSS;
// no initial opacity animation on the hero or its LCP image.
let io=null;
if('IntersectionObserver' in window){
  const revealSelector=[
    '.section-heading','.home-block.section > .shell > h2','.home-block.section > .shell > p',
    '.copy-section > .shell > p','.home-split > div:first-child','.tf-portal-copy',
    '.card-grid > .card','.check-grid > li','.home-checks > li',
    '.home-logos > img','.copy-logos > img','.solution-grid > .solution-card',
    '.home-faq > details','.copy-faq > details','.copy-table-wrap','.copy-portal',
    '.contact-grid > div:first-child','.contact-form','.legal-layout section',
    '.section-action','.home-location'
  ].join(',');
  const els=[...new Set(main.querySelectorAll(revealSelector))].filter(el=>!el.closest('.hero'));
  // Observe compact items rather than entire nested panels to avoid double reveal.
  const items=els.filter(el=>!el.matches('.qc-feature-item')&&!els.some(parent=>parent!==el&&parent.contains(el)&&parent.matches('.card,.contact-form,.home-split > div:first-child,.tf-portal-copy,.legal-layout section')));
  const seen=new WeakSet();
  io=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const el=entry.target;io.unobserve(el);
      if(seen.has(el)||!enabled()||el.getBoundingClientRect().top<0)continue;
      seen.add(el);
      if(scrollY<20&&entry.boundingClientRect.top<innerHeight*.92)continue;
      const siblings=Array.from(el.parentElement?.children||[]),index=Math.max(0,siblings.indexOf(el));
      animate(el,[{translate:'0 12px',opacity:.92},{translate:'0 0',opacity:1}],{duration:480,delay:Math.min(index,4)*45,easing:ease,fill:'none'});
    }
  },{threshold:.08});
  items.forEach(el=>io.observe(el));
}

// Individual feature entries, once per visit; no content is hidden without JS.
if('IntersectionObserver' in window){
  const featureObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      const item=entry.target;featureObserver.unobserve(item);
      if(!enabled()||entry.boundingClientRect.top<0)continue;
      // Do not fade initial hero content, which must remain immediately readable.
      if(scrollY<20&&entry.boundingClientRect.top<innerHeight*.92)continue;
      const idx=[...item.parentElement.children].indexOf(item);
      animate(item,[{translate:'0 18px',opacity:.42},{translate:'0 0',opacity:1}],{duration:560,delay:Math.min(Math.max(idx,0),4)*60,easing:ease,fill:'none'});
    }
  },{threshold:.15});
  main.querySelectorAll('.qc-feature-item').forEach(el=>featureObserver.observe(el));
}

// Microparallax: compositor-only translate; visible media, bounded amplitudes,
// no changes to geometry, no perpetual requestAnimationFrame.
const media=[...new Set(main.querySelectorAll('.hero .hero-media,.hero .home-architecture,.home-photo,.tf-portal-frame,.copy-portal,.home-split > .home-architecture'))];
const visible=new Set();let px=0,py=0,parFrame=0;let observer=null;
const clearPar=()=>{if(parFrame)cancelAnimationFrame(parFrame);parFrame=0;media.forEach(el=>{el.style.removeProperty('--tf-par-x');el.style.removeProperty('--tf-par-y');el.classList.remove('tf-parallax-active')});};
function paintPar(){
  parFrame=0;if(!enabled()||!fine.matches)return;
  const measures=[...visible].map(el=>[el,el.getBoundingClientRect()]);
  for(const [el,rect] of measures){
    const progress=clamp((innerHeight*.5-(rect.top+rect.height*.5))/Math.max(innerHeight*.5,1),-1,1);
    const hero=!!el.closest('.hero');
    el.classList.add('tf-parallax-active');
    el.style.setProperty('--tf-par-x',(hero?px*5:0).toFixed(2)+'px');
    el.style.setProperty('--tf-par-y',(progress*(hero?9:6)+(hero?py*4:0)).toFixed(2)+'px');
  }
}
function queuePar(){if(!parFrame&&enabled()&&fine.matches&&visible.size)parFrame=requestAnimationFrame(paintPar)}
if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)visible.add(e.target);else{visible.delete(e.target);e.target.style.removeProperty('--tf-par-x');e.target.style.removeProperty('--tf-par-y');e.target.classList.remove('tf-parallax-active')}}queuePar()},{rootMargin:'30px'});
  media.forEach(el=>observer.observe(el));
}else media.forEach(el=>visible.add(el));
window.addEventListener('scroll',queuePar,{passive:true});
window.addEventListener('resize',queuePar,{passive:true});
const hero=main.querySelector('.hero');
hero?.addEventListener('pointermove',e=>{if(!fine.matches||!enabled()||e.pointerType==='touch')return;const b=hero.getBoundingClientRect();px=clamp((e.clientX-b.left)/Math.max(b.width,1)*2-1,-1,1);py=clamp((e.clientY-b.top)/Math.max(b.height,1)*2-1,-1,1);queuePar()},{passive:true});
const resetPar=()=>{px=py=0;queuePar()};
hero?.addEventListener('pointerleave',resetPar,{passive:true});hero?.addEventListener('pointercancel',resetPar,{passive:true});
// FAQ and mobile submenu: measured height, native details semantics,
// safe repeated clicks and keyboard activation. Restore inline styles on finish.
const disclosures=[...document.querySelectorAll('.home-faq details,.copy-faq details,.mobile-nav details')];
const states=new Map();
for(const d of disclosures){
  const summary=d.querySelector(':scope > summary');if(!summary)continue;
  const st={animation:null,desired:d.open};states.set(d,st);
  const finish=()=>{const a=st.animation;st.animation=null;if(a)a.cancel();d.open=st.desired;d.style.removeProperty('height');d.style.removeProperty('overflow')};
  st.finish=finish;
  summary.addEventListener('click',e=>{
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
    const labels=[...form.querySelectorAll(':scope > label')].filter(el=>el.querySelector('input:not([type="hidden"]),select,textarea'));
    const submit=form.querySelector(':scope > button[type="submit"]');
    if(labels.length<2||!submit||form.classList.contains('qc-wizard'))continue;
    const total=labels.length;
    let index=0,transition=null,resetTimer=0,opening=false;
    const intro=make('div','qc-wizard-progress');
    const meta=make('div','qc-wizard-meta');
    const count=make('span','qc-wizard-count');
    count.setAttribute('aria-live','polite');
    const percent=make('span','qc-wizard-percent');
    const statusIcon=make('span','qc-wizard-spinner');
    statusIcon.setAttribute('aria-hidden','true');
    meta.append(count,percent,statusIcon);
    const rail=make('div','qc-wizard-rail');
    rail.setAttribute('role','progressbar');rail.setAttribute('aria-label','Progresso do formulário');
    rail.setAttribute('aria-valuemin','0');rail.setAttribute('aria-valuemax','100');
    const fill=make('span','qc-wizard-fill');rail.append(fill);intro.append(meta,rail);
    form.insertBefore(intro,labels[0]);
    const stage=make('div','qc-wizard-stage');form.insertBefore(stage,labels[0]);
    const steps=labels.map((label,i)=>{
      const wrap=make('div','qc-wizard-step');
      wrap.dataset.step=String(i+1);stage.append(wrap);wrap.append(label);
      const control=label.querySelector('input:not([type="hidden"]),select,textarea');
      if(control&&control.type==='tel'){control.inputMode='tel';if(!control.autocomplete)control.autocomplete='tel'}
      return wrap;
    });
    const nav=make('div','qc-wizard-nav');
    const prev=make('button','qc-wizard-prev','Voltar');prev.type='button';
    const next=make('button','button qc-wizard-next','Continuar');next.type='button';
    form.insertBefore(nav,submit);nav.append(prev,next,submit);
    const message=make('p','qc-wizard-status');message.setAttribute('role','status');
    nav.after(message);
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
    form.classList.add('qc-wizard');form.noValidate=true;
    form.closest('.contact-grid')?.classList.add('qc-wizard-layout');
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
 if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){io.unobserve(e.target);if(!reduce.matches&&e.target.animate)e.target.animate([{opacity:.65,translate:'0 10px'},{opacity:1,translate:'0 0'}],{duration:420,easing:'cubic-bezier(.22,.78,.2,1)'})}queue()},{threshold:.15});lists.forEach(l=>[...l.children].forEach(el=>io.observe(el)))}
 queue();
})();
