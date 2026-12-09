const $=s=>document.querySelector(s);const titles={'arquitetura-moura':'Moura — Arquitetura','buffet-confete':'Confete — Buffet','pousada-serra-clara':'Serra Clara — Pousada','renascenca-wifi':'Renascença — Wi-Fi','serena-estetica':'Serena — Estética','triwailer':'Trier Wailer — Atelier','yellow-box':'Yellow Box'};const labels={'sites-completos':'Páginas completas','secoes':'Seções','componentes':'Componentes','componentes/botoes':'Botões','efeitos':'Efeitos','layouts':'Layouts','hero':'Hero Section','sobre':'Sobre','beneficios':'Benefícios','galerias':'Galerias','cta':'CTA','cards':'Cards','faq':'FAQ','depoimentos':'Depoimentos','formularios':'Formulários','carrosseis':'Carrosséis','menus':'Menus','footers':'Rodapés','modais':'Modais','scroll':'Scroll','parallax':'Parallax','hover':'Hover','transicoes':'Transições','animacoes-svg':'Animações SVG','glassmorphism':'Glassmorphism','efeitos-3d':'Efeitos 3D','fundos':'Fundos','colunas':'Colunas','grids':'Grids','responsividade':'Responsividade'};let catalog,refs=[],active='all',current,toastTimer;const label=k=>labels[k]||labels[k.split('/').pop()]||k;const title=r=>r.title||titles[r.id]||r.id;const match=(r,k)=>k==='all'||r.category===k||r.category.startsWith(k+'/');const node=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};function safePath(p){return typeof p==='string'&&/^\/[a-z0-9/_-]+\/$/i.test(p)?p:null}function git(r){return 'https://github.com/thetx16/sites/tree/main/'+r.path.split('/').map(encodeURIComponent).join('/')}function notify(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}async function copy(r){try{await navigator.clipboard.writeText(r.id);notify('ID copiado: '+r.id)}catch{const t=node('textarea');t.value=r.id;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();notify(ok?'ID copiado: '+r.id:'Não foi possível copiar. ID: '+r.id)}}function nav(){const n=$('#nav');n.replaceChildren();const keys=['all','sites-completos'];for(const g of ['secoes','componentes','efeitos','layouts']){keys.push(g,...catalog.categories.filter(c=>c.id.startsWith(g+'/')).map(c=>c.id))}for(const k of keys){if(k!=='all'&&!refs.some(r=>match(r,k)))continue;const b=node('button','nav-item'+(k.includes('/')?' child':'')+(active===k?' active':''));b.type='button';b.setAttribute('aria-pressed',active===k);b.append(node('span','',k==='all'?'▤':k.includes('/')?'·':'▱'),node('span','',k==='all'?'Todas':label(k)),node('span','n',refs.filter(r=>match(r,k)).length));b.onclick=()=>{active=k;nav();render()};n.append(b)}}function frame(r,preview){const f=node('iframe');f.title='Prévia de '+title(r);f.loading='eager';f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');f.src=preview;return f}const dateFormat=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'});const shortMonths=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];function dateLabel(r){const d=new Date(r.updatedAt);if(!r.updatedAt||!Number.isFinite(d.getTime()))return 'Data indisponível';const p=Object.fromEntries(dateFormat.formatToParts(d).map(x=>[x.type,x.value]));return p.day+' '+shortMonths[Number(p.month)-1]+' '+p.year+' · '+p.hour+'h'}function dateNode(r){const e=node('div','updated-at',dateLabel(r));e.title=(r.dateVerified===false?'Última data registrada, não verificada':'Última alteração na pasta da referência no GitHub')+' · horário de Brasília';return e}function cover(r){const c=node('div','cover-art live-cover'+(r.category==='sites-completos'?'':' compact-cover'));c.setAttribute('aria-hidden','true');c.dataset.preview=safePath(r.preview)||'';c.dataset.title=title(r);c.dataset.viewport=r.category==='sites-completos'?'1440':'680';c.append(node('span','cover-loading',c.dataset.preview?'Carregando prévia…':'Sem prévia publicada'));return c}function card(r){const item=node('article','item'),p=node('div','preview'+(r.category==='sites-completos'?'':' component'));const path=safePath(r.preview);p.append(cover(r));if(r.projectStatus==='em-construcao')p.append(node('span','project-status','Em construção'));const overlay=node('button','overlay');overlay.type='button';overlay.setAttribute('aria-label','Visualizar '+title(r));overlay.append(node('span','','Visualizar ↗'));overlay.onclick=()=>open(r);p.append(overlay);const meta=node('div','meta');meta.append(node('h3','',title(r)));const a=node('a','open');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','115 110 282 292');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');arrow.setAttribute('d','m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z');arrow.setAttribute('fill','currentColor');svg.append(arrow);a.append(svg);a.href=path||git(r);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Abrir '+title(r));meta.append(a);const ids=node('div','idline');const btn=node('button','copy','Copiar ID');btn.onclick=()=>copy(r);ids.append(node('code','',r.id),btn);item.append(p,meta,dateNode(r),ids);return item}
// Live previews mount once near the viewport, and retain the same browsing context.
// Keep first load progressive; never evict a frame merely because it left the viewport.
let liveObserver,liveResize,liveVisible=new Set(),liveMounted=new Map(),liveQueueTimer=0,livePending=0;
const MAX_PREVIEW_LOADS=2;
function scaleCover(el){const f=liveMounted.get(el);const w=el.clientWidth;if(f&&w>0)f.style.transform='scale('+w/Number(el.dataset.viewport)+')'}
function queueCovers(delay=60){if(liveQueueTimer)return;liveQueueTimer=setTimeout(pumpCovers,delay)}
function mountCover(el){
  if(liveMounted.has(el)||!el.dataset.preview)return;
  const f=node('iframe','live-thumb');f.title='Prévia de '+el.dataset.title;f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');f.loading='eager';
  liveMounted.set(el,f);livePending++;
  let settled=false;const timeout=setTimeout(finish,12000);
  function finish(){if(settled)return;settled=true;clearTimeout(timeout);livePending=Math.max(0,livePending-1);queueCovers(100)}
  f.addEventListener('load',()=>{el.classList.add('preview-loaded');finish()},{once:true});
  f.addEventListener('error',()=>{const label=el.querySelector('.cover-loading');if(label)label.textContent='Abra para visualizar';finish()},{once:true});
  f.src=el.dataset.preview;el.append(f);scaleCover(el);liveResize?.observe(el);
}
function pumpCovers(){
  clearTimeout(liveQueueTimer);liveQueueTimer=0;
  if(document.hidden||$('#dialog').open)return;
  const capacity=MAX_PREVIEW_LOADS-livePending;if(capacity<=0)return;
  const waiting=[...liveVisible].filter(el=>el.isConnected&&!el.closest('.item')?.hidden&&!liveMounted.has(el)&&el.dataset.preview);
  // Prioritize references actually on screen, then the next row.
  const distance=el=>{const r=el.getBoundingClientRect();return Math.max(0,-r.bottom,r.top-innerHeight)};
  waiting.sort((a,b)=>distance(a)-distance(b));
  for(const el of waiting.slice(0,capacity))mountCover(el);
}
function setupCovers(){
  if(!liveResize&&'ResizeObserver' in window)liveResize=new ResizeObserver(entries=>{for(const e of entries)scaleCover(e.target)});
  if(!liveObserver&&'IntersectionObserver' in window)liveObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){liveVisible.add(e.target);scaleCover(e.target)}else liveVisible.delete(e.target)}queueCovers()},{rootMargin:'300px 0px',threshold:0});
  for(const el of document.querySelectorAll('.live-cover')){
    if(el.dataset.observed)continue;el.dataset.observed='1';
    if(liveObserver)liveObserver.observe(el);else liveVisible.add(el);
  }
  queueCovers();
}
$('#dialog').addEventListener('close',()=>queueCovers());
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(liveQueueTimer);liveQueueTimer=0}else queueCovers()});
if(!('ResizeObserver' in window))addEventListener('resize',()=>{for(const el of liveMounted.keys())scaleCover(el)},{passive:true});
const cardCache=new Map();
function render(){const q=$('#search').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let list=refs.filter(r=>match(r,active)&&[title(r),r.id,r.category,...(r.tags||[])].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));if($('#sort').value==='az')list.sort((a,b)=>title(a).localeCompare(title(b),'pt-BR'));if($('#sort').value==='recent')list.sort((a,b)=>(Date.parse(b.updatedAt)||0)-(Date.parse(a.updatedAt)||0));$('#heading').textContent=active==='all'?'Todas as referências':label(active);$('#count').textContent=list.length+(list.length===1?' referência':' referências');const g=$('#grid');g.setAttribute('aria-busy','false');for(const el of [...g.children])if(!el.classList.contains('item'))el.remove();const order=new Map(list.map((r,i)=>[r.id,i]));for(const [id,el] of cardCache){el.hidden=!order.has(id);if(!el.hidden){el.style.order=String(order.get(id));const cover=el.querySelector('.live-cover');if(cover)scaleCover(cover)}}for(const r of list){if(cardCache.has(r.id))continue;const el=card(r);el.style.order=String(order.get(r.id));cardCache.set(r.id,el);g.append(el)}if(!list.length){const e=node('div','empty');e.append(node('h3','','Nenhuma referência disponível'),node('p','',q?'Tente outro termo de busca.':'Esta categoria está pronta para receber novos componentes.'));g.append(e)}setupCovers()}function open(r){current=r;$('#dialog-title').textContent=title(r);$('#dialog-id').textContent=r.id;$('#dialog-date').textContent=dateLabel(r);const p=$('#dialog-preview');p.replaceChildren();const path=safePath(r.preview);if(path){const f=frame(r,path);p.append(f)}else p.append(node('p','empty','Sem prévia publicada'));$('#dialog-open').href=path||git(r);$('#dialog-code').href=git(r);$('#dialog').showModal()}$('#close').onclick=()=>$('#dialog').close();$('#dialog-copy').onclick=()=>copy(current);$('#dialog').addEventListener('close',()=>$('#dialog-preview').replaceChildren());let searchTimer;$('#search').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(render,120)});$('#sort').addEventListener('change',render);fetch('/catalogo.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(c=>{catalog=c;refs=c.references.filter(r=>r.status==='existente');nav();render()}).catch(()=>{const g=$('#grid');g.setAttribute('aria-busy','false');g.replaceChildren(node('p','empty','Não foi possível carregar o catálogo. Recarregue a página.'))});


// Shared violet spotlight: immediate pointer response, then a slow ambient sweep.
// Only nearby cards are repainted; geometry is cached until the grid moves or changes.
(()=>{
  const grid=$('#grid'),dialog=$('#dialog');
  const motion=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  const radius=250,idleDelay=2500,interval=40;
  let raf=0,dirty=true,geometry=[],bounds=null,lit=new Set(),pointer=null,lastInput=-Infinity,lastPaint=-Infinity,origin=performance.now();
  const enabled=()=>motion.matches&&!document.hidden&&!dialog.open;
  function clearLight(){for(const el of lit){el.style.removeProperty('--mx');el.style.removeProperty('--my')}lit.clear()}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0}
  function measure(){
    dirty=false;
    const r=grid.getBoundingClientRect();
    bounds={left:Math.max(0,r.left),right:Math.min(innerWidth,r.right),top:Math.max(65,r.top),bottom:Math.min(innerHeight,r.bottom)};
    geometry=[...grid.querySelectorAll('.item:not([hidden])')].map(el=>({el,r:el.getBoundingClientRect()})).filter(({r})=>r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth);
  }
  function paint(x,y){
    const next=new Set();
    for(const {el,r} of geometry){
      if(x<r.left-radius||x>r.right+radius||y<r.top-radius||y>r.bottom+radius)continue;
      next.add(el);
      const mx=Math.round(x-r.left)+'px',my=Math.round(y-r.top)+'px';
      if(el.style.getPropertyValue('--mx')!==mx)el.style.setProperty('--mx',mx);
      if(el.style.getPropertyValue('--my')!==my)el.style.setProperty('--my',my);
    }
    for(const el of lit)if(!next.has(el)){el.style.removeProperty('--mx');el.style.removeProperty('--my')}
    lit=next;
  }
  function tick(now){
    raf=0;
    if(!enabled()){clearLight();return}
    if(dirty)measure();
    if(!geometry.length||bounds.right<=bounds.left||bounds.bottom<=bounds.top){clearLight();return}
    if(now-lastPaint>=interval){
      lastPaint=now;
      const age=now-lastInput;
      if(pointer&&age<idleDelay)paint(pointer.x,pointer.y);
      else{
        const t=(now-origin)/1000;
        const x=bounds.left+(bounds.right-bounds.left)*(.5+.46*Math.sin(t*.48));
        const y=bounds.top+(bounds.bottom-bounds.top)*(.5+.43*Math.sin(t*.73+1));
        const blend=pointer?Math.min(1,Math.max(0,(age-idleDelay)/1000)):1;
        const ease=blend*blend*(3-2*blend);
        paint(pointer?pointer.x+(x-pointer.x)*ease:x,pointer?pointer.y+(y-pointer.y)*ease:y);
      }
    }
    raf=requestAnimationFrame(tick);
  }
  function start(){if(!raf&&enabled())raf=requestAnimationFrame(tick)}
  function invalidate(){dirty=true;start()}
  function pause(){stop();clearLight()}
  grid.addEventListener('pointermove',e=>{
    if(!enabled()||e.pointerType==='touch')return;
    pointer={x:e.clientX,y:e.clientY};lastInput=performance.now();
    if(dirty)measure();
    paint(pointer.x,pointer.y);lastPaint=lastInput;start();
  },{passive:true});
  grid.addEventListener('pointerleave',()=>{lastInput=Math.min(lastInput,performance.now()-idleDelay);start()},{passive:true});
  addEventListener('scroll',invalidate,{passive:true});
  addEventListener('resize',invalidate,{passive:true});
  motion.addEventListener('change',()=>{pause();pointer=null;invalidate()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else{pointer=null;invalidate()}});
  dialog.addEventListener('close',()=>{pointer=null;invalidate()});
  new MutationObserver(()=>{if(dialog.open)pause();else invalidate()}).observe(dialog,{attributes:true,attributeFilter:['open']});
  new MutationObserver(()=>{clearLight();invalidate()}).observe(grid,{childList:true});
  if('ResizeObserver' in window)new ResizeObserver(invalidate).observe(grid);
  start();
})();
