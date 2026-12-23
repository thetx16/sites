const $=s=>document.querySelector(s);const titles={'arquitetura-moura':'Moura — Arquitetura','buffet-confete':'Confete — Buffet','pousada-serra-clara':'Serra Clara — Pousada','renascenca-wifi':'Renascença — Wi-Fi','serena-estetica':'Serena — Estética','triwailer':'Trier Wailer — Atelier','yellow-box':'Yellow Box'};const labels={'animacoes-de-logos':'Animações de logos','sites-completos':'Páginas completas','secoes':'Seções','componentes':'Componentes','componentes/botoes':'Botões','efeitos':'Efeitos','layouts':'Layouts','hero':'Hero Section','sobre':'Sobre','beneficios':'Benefícios','galerias':'Galerias','cta':'CTA','cards':'Cards','faq':'FAQ','depoimentos':'Depoimentos','formularios':'Formulários','carrosseis':'Carrosséis','menus':'Menus','footers':'Rodapés','modais':'Modais','scroll':'Scroll','parallax':'Parallax','hover':'Hover','transicoes':'Transições','animacoes-svg':'Animações SVG','glassmorphism':'Glassmorphism','efeitos-3d':'Efeitos 3D','fundos':'Fundos','colunas':'Colunas','grids':'Grids','responsividade':'Responsividade'};let catalog,refs=[],active='all',current,toastTimer;const label=k=>labels[k]||labels[k.split('/').pop()]||k;const title=r=>r.title||titles[r.id]||r.id;const match=(r,k)=>k==='all'||r.category===k||r.category.startsWith(k+'/');const node=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};function safePath(p){return typeof p==='string'&&/^\/[a-z0-9/_-]+\/$/i.test(p)?p:null}function git(r){return 'https://github.com/thetx16/sites/tree/main/'+r.path.split('/').map(encodeURIComponent).join('/')}const whatsappNumber='5549988890220';function requestSite(r){const projectUrl=location.origin+(safePath(r.preview)||'/');const message='Olá, Theodoro! Quero um site como esse.\n\nProjeto selecionado: '+title(r)+'\nID do projeto: '+r.id+'\nReferência: '+projectUrl+'\n\nQuero conversar sobre uma versão para o meu negócio.';window.open('https://wa.me/'+whatsappNumber+'?text='+encodeURIComponent(message),'_blank','noopener')}const categoryIcons=Object.freeze({"all":"<path d=\"m12 3 9 5-9 5-9-5 9-5Z\"/><path d=\"m3 12 9 5 9-5M3 16l9 5 9-5\"/>","sites-completos":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M9 9v11M6 6.5h.01M9 6.5h.01\"/>","secoes":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 10h18M3 15h18\"/>","hero":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M6 8h5M6 11h4M6 15h4M14 15l3-5 3 5\"/>","sobre":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 7.5h.01\"/>","beneficios":"<path d=\"m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z\"/>","galerias":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"8\" cy=\"9\" r=\"1.5\"/><path d=\"m3 17 5-5 4 4 3-3 6 6\"/>","cta":"<path d=\"M4 11h13M13 7l4 4-4 4\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"3\"/>","componentes":"<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><path d=\"m17.5 13 4.5 4.5-4.5 4.5-4.5-4.5 4.5-4.5Z\"/>","botoes":"<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"4\"/><path d=\"m10 9 4 3-4 3\"/>","cards":"<rect x=\"3\" y=\"4\" width=\"12\" height=\"16\" rx=\"2\"/><path d=\"M18 6h1a2 2 0 0 1 2 2v10M6 8h6M6 12h4M6 16h5\"/>","faq":"<path d=\"M20 11.5a8 8 0 0 1-8 8c-1 0-2-.2-3-.6L4 21l1.6-4.8A8 8 0 1 1 20 11.5Z\"/><path d=\"M10 9a2 2 0 1 1 3 1.7c-1 .5-1 1-1 2M12 15.5h.01\"/>","depoimentos":"<path d=\"M3 5h18v12h-9l-5 4v-4H3V5Z\"/><path d=\"M7 9h3v4H7zM14 9h3v4h-3z\"/>","formularios":"<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 7h8M8 11h8M8 15h3M15 15h2v3h-2z\"/>","carrosseis":"<rect x=\"7\" y=\"5\" width=\"10\" height=\"12\" rx=\"2\"/><path d=\"M4 7H2v8h2M20 7h2v8h-2M8 20h.01M12 20h.01M16 20h.01\"/>","menus":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M6 6.5h.01M9 6.5h.01M6 12h8M6 16h5\"/>","footers":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 15h18M6 17.5h4M14 17.5h4\"/>","modais":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\" rx=\"1.5\"/><path d=\"m14 9 1.5 1.5M15.5 9 14 10.5\"/>","efeitos":"<path d=\"m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3ZM19 3v4M17 5h4\"/>","scroll":"<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"6\"/><path d=\"M12 7v7m-3-3 3 3 3-3\"/>","parallax":"<path d=\"m3 9 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 19l4 2M17 21l4-2\"/>","hover":"<path d=\"m5 3 13 10-6 .9-2.4 5.6L5 3Z\"/><path d=\"m15 3 1.4 2.6L19 7l-2.6 1.4L15 11l-1.4-2.6L11 7l2.6-1.4L15 3Z\"/>","transicoes":"<path d=\"M3 7h15m-4-4 4 4-4 4M21 17H6m4-4-4 4 4 4\"/>","animacoes-svg":"<path d=\"m8 6-5 6 5 6m8-12 5 6-5 6M14 4l-4 16\"/>","glassmorphism":"<rect x=\"3\" y=\"3\" width=\"12\" height=\"12\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\" fill=\"currentColor\" fill-opacity=\".08\"/><path d=\"m12 17 5-5M15 18l3-3\"/>","efeitos-3d":"<path d=\"m12 3 9 5v8l-9 5-9-5V8l9-5ZM3 8l9 5 9-5M12 13v8M7.5 5.5l9 5\"/>","fundos":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M3 9h18M3 15h18M9 3v18M15 3v18\"/><path d=\"M9 9h6v6H9z\" fill=\"currentColor\" fill-opacity=\".2\"/>","animacoes-de-logos":"<path d=\"m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z\"/><path d=\"m10 8 6 4-6 4V8Z\"/><path d=\"M21 3v3M19.5 4.5h3\"/>","layouts":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M10 9v11\"/>","colunas":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 4v16M15 4v16\"/>","grids":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><path d=\"M9 3v18M15 3v18M3 9h18M3 15h18\"/>","responsividade":"<rect x=\"2\" y=\"4\" width=\"15\" height=\"11\" rx=\"2\"/><path d=\"M5 20h7M9 15v5\"/><rect x=\"16\" y=\"9\" width=\"6\" height=\"12\" rx=\"1.5\"/>"});function categoryIcon(k){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','nav-icon');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');svg.innerHTML=categoryIcons[k]||categoryIcons[k.split('/').pop()]||categoryIcons.all;return svg}
function nav(){const n=$('#nav');n.replaceChildren();const keys=['all','sites-completos'];for(const g of ['secoes','componentes','efeitos','layouts']){keys.push(g,...catalog.categories.filter(c=>c.id.startsWith(g+'/')).map(c=>c.id))}for(const k of keys){if(k!=='all'&&!refs.some(r=>match(r,k)))continue;const b=node('button','nav-item'+(k.includes('/')?' child':'')+(active===k?' active':''));b.type='button';b.setAttribute('aria-pressed',active===k);b.append(categoryIcon(k),node('span','nav-label',k==='all'?'Todas':label(k)),node('span','n',refs.filter(r=>match(r,k)).length));b.onclick=()=>{active=k;nav();render()};n.append(b)}}function frame(r,preview){const f=node('iframe');f.title='Prévia de '+title(r);f.loading='eager';f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');f.src=preview;return f}const dateFormat=new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',hourCycle:'h23',timeZone:'America/Sao_Paulo'});const shortMonths=['JAN','FEV','MAR','ABR','MAI','JUN','JUL','AGO','SET','OUT','NOV','DEZ'];function dateLabel(r){const d=new Date(r.updatedAt);if(!r.updatedAt||!Number.isFinite(d.getTime()))return 'Data indisponível';const p=Object.fromEntries(dateFormat.formatToParts(d).map(x=>[x.type,x.value]));return p.day+' '+shortMonths[Number(p.month)-1]+' '+p.year+' · '+p.hour+'h'}function dateNode(r){const e=node('div','updated-at',dateLabel(r));e.title=(r.dateVerified===false?'Última data registrada, não verificada':'Última alteração na pasta da referência no GitHub')+' · horário de Brasília';return e}function cover(r,index=0){const c=node('div','cover-art live-cover'+(r.category==='sites-completos'?'':' compact-cover'));c.setAttribute('aria-hidden','true');c.dataset.preview=safePath(r.preview)||'';c.dataset.title=title(r);c.dataset.viewport=r.category==='sites-completos'?'1440':'680';const label=node('span','cover-loading',title(r));c.append(label);if(typeof r.thumbnail==='string'&&/^\/miniaturas\/[a-z0-9_-]+\.webp$/i.test(r.thumbnail)){const img=node('img','cover-img cover-poster');img.alt='';img.width=720;img.height=405;img.loading=index<6?'eager':'lazy';img.fetchPriority=index<2?'high':index<6?'auto':'low';img.decoding=index<2?'auto':'async';img.addEventListener('load',()=>c.classList.add('poster-ready'),{once:true});img.addEventListener('error',()=>img.remove(),{once:true});img.src=r.thumbnail+(/^[a-f0-9]{12}$/.test(r.thumbnailVersion||'')?'?v='+r.thumbnailVersion:'');c.append(img)}return c}function card(r,index=0){const item=node('article','item'),p=node('div','preview'+(r.category==='sites-completos'?'':' component'));const path=safePath(r.preview);p.append(cover(r,index));if(r.projectStatus==='em-construcao')p.append(node('span','project-status','Em construção'));const overlay=node('button','overlay');overlay.type='button';overlay.setAttribute('aria-label','Visualizar '+title(r));overlay.onclick=()=>open(r);p.append(overlay);const meta=node('div','meta');meta.append(node('h3','',title(r)));const a=node('a','project-link','Ver projeto');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','115 110 282 292');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');const arrow=document.createElementNS('http://www.w3.org/2000/svg','path');arrow.setAttribute('d','m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z');arrow.setAttribute('fill','currentColor');svg.append(arrow);a.append(svg);a.href=path||git(r);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Abrir '+title(r));meta.append(a);const ids=node('div','idline');ids.append(node('code','',r.id));const request=node('button','request-site','Quero um site como esse');request.type='button';request.onclick=()=>requestSite(r);ids.append(request);item.append(p,meta,dateNode(r),ids);return item}
// Poster-first scheduling. Keep only nearby live browsing contexts; posters survive eviction.
let liveObserver,liveResize,liveVisible=new Set(),liveMounted=new Map(),liveQueueTimer=0,livePending=0;
const frameState=new Map(),retryAfter=new WeakMap(),connection=navigator.connection;
const lowPower=matchMedia('(pointer:coarse)').matches||(navigator.deviceMemory||8)<=4||connection?.saveData||/2g/.test(connection?.effectiveType||'');
const MAX_PREVIEW_LOADS=lowPower?1:3,MAX_LIVE=lowPower?4:8;
let previewsEnabled=false,scrollingUntil=0;
function scaleCover(el){const f=liveMounted.get(el),w=el.clientWidth;if(f&&w>0)f.style.transform='scale('+w/Number(el.dataset.viewport)+')'}
function queueCovers(delay=40){if(liveQueueTimer)return;liveQueueTimer=setTimeout(pumpCovers,delay)}
function distance(el){const r=el.getBoundingClientRect();return Math.max(0,65-r.bottom,r.top-innerHeight)}
function isVisible(el){return el.isConnected&&!el.closest('.item')?.hidden&&distance(el)===0}
function releaseCover(el){
 const state=frameState.get(el);if(!state)return;
 state.cancelled=true;state.finish();frameState.delete(el);liveMounted.delete(el);liveResize?.unobserve(el);
 el.classList.remove('preview-loaded');state.f.remove();
}
function mountCover(el){
 if(liveMounted.has(el)||!el.dataset.preview)return;
 const f=node('iframe','live-thumb');f.title='Prévia de '+el.dataset.title;f.tabIndex=-1;f.setAttribute('aria-hidden','true');f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');f.loading='eager';
 const state={f,cancelled:false,settled:false,started:performance.now(),finish(){if(state.settled)return;state.settled=true;clearTimeout(timeout);livePending=Math.max(0,livePending-1);queueCovers(50)}};
 liveMounted.set(el,f);frameState.set(el,state);livePending++;
 const fail=()=>{if(state.cancelled)return;retryAfter.set(el,performance.now()+30000);releaseCover(el)};
 const timeout=setTimeout(fail,25000);
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 f.addEventListener('load',async()=>{try{
   if(state.cancelled)return;
   const doc=f.contentDocument;if(!doc?.body||/^(404|500|error|not found)/i.test(doc.title.trim()))return fail();
   // Network slot is released after the document loads; bound total contexts separately.
   state.finish();
   const nearImages=Array.from(doc.images).filter(img=>{const r=img.getBoundingClientRect();return r.top<Number(el.dataset.viewport)*.563&&r.bottom>=0&&img.loading!=='lazy'});
   await Promise.race([Promise.all([doc.fonts?.ready,...nearImages.map(img=>img.decode().catch(()=>{}))]),pause(1300)]);
   const special=/particulas|logo-|qcloud|triwailer|creatine/.test(el.dataset.preview);
   if(special)await pause(2600);
   const deadline=performance.now()+8000;
   while(!state.cancelled&&doc.querySelector('.stage.loading,#page.loading')&&performance.now()<deadline)await pause(120);
   if(state.cancelled)return;
   if(doc.querySelector('.stage.loading,#page.loading'))return fail();
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   if(!state.cancelled&&f.isConnected&&doc.body.childElementCount)el.classList.add('preview-loaded');else fail();
 }catch{fail()}finally{state.finish()}},{once:true});
 f.addEventListener('error',fail,{once:true});
 f.src=el.dataset.preview;el.append(f);scaleCover(el);liveResize?.observe(el);
}
function pumpCovers(){
 clearTimeout(liveQueueTimer);liveQueueTimer=0;
 if(!previewsEnabled||document.hidden||$('#dialog').open)return;
 const now=performance.now();
 if(now<scrollingUntil){queueCovers(Math.ceil(scrollingUntil-now));return}
 // Release frames only when far away or filtered out, so visible previews remain uninterrupted.
 for(const el of [...liveMounted.keys()])if(!el.isConnected||el.closest('.item')?.hidden||distance(el)>innerHeight*.7)releaseCover(el);
 let available=MAX_PREVIEW_LOADS-livePending;if(available<=0)return;
 const waiting=[...liveVisible].filter(el=>isVisible(el)&&!liveMounted.has(el)&&el.dataset.preview&&(retryAfter.get(el)||0)<=now);
 waiting.sort((a,b)=>a.getBoundingClientRect().top-b.getBoundingClientRect().top||a.getBoundingClientRect().left-b.getBoundingClientRect().left);
 for(const el of waiting){
  if(available<=0)break;
  const img=el.querySelector('.cover-poster');
  if(img&&!img.complete&&now<Number(el.dataset.posterDeadline||0)){queueCovers(120);continue}
  if(liveMounted.size>=MAX_LIVE){const evict=[...liveMounted.keys()].filter(x=>!isVisible(x)).sort((a,b)=>distance(b)-distance(a))[0];if(!evict)break;releaseCover(evict)}
  mountCover(el);available--;
 }
 if(waiting.length&&waiting.some(el=>!liveMounted.has(el))&&liveMounted.size<MAX_LIVE)queueCovers(250);
}
function setupCovers(){
 if(!liveResize&&'ResizeObserver'in window)liveResize=new ResizeObserver(entries=>{for(const e of entries)scaleCover(e.target)});
 if(!liveObserver&&'IntersectionObserver'in window)liveObserver=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){liveVisible.add(e.target);scaleCover(e.target)}else liveVisible.delete(e.target)}queueCovers()},{rootMargin:'0px',threshold:0});
 for(const el of document.querySelectorAll('.live-cover')){if(el.dataset.observed)continue;el.dataset.observed='1';el.dataset.posterDeadline=String(performance.now()+2200);if(liveObserver)liveObserver.observe(el);else liveVisible.add(el)}
 queueCovers();
}
function enablePreviews(){if(previewsEnabled)return;previewsEnabled=true;queueCovers(0)}
// Let the initial images paint before any full page begins to compete for bandwidth.
function beginPreviews(){const images=[...document.querySelectorAll('.cover-poster[loading="eager"]')];Promise.race([Promise.allSettled(images.map(img=>img.decode())),new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(enablePreviews)))}
$('#dialog').addEventListener('close',()=>queueCovers());
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(liveQueueTimer);liveQueueTimer=0}else queueCovers()});
addEventListener('scroll',()=>{scrollingUntil=performance.now()+100;queueCovers(120)},{passive:true});
if(!('ResizeObserver'in window))addEventListener('resize',()=>{for(const el of liveMounted.keys())scaleCover(el);queueCovers()},{passive:true});
const cardCache=new Map();
function render(){const q=$('#search').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let list=refs.filter(r=>match(r,active)&&[title(r),r.id,r.category,...(r.tags||[])].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));if($('#sort').value==='az')list.sort((a,b)=>title(a).localeCompare(title(b),'pt-BR'));if($('#sort').value==='recent')list.sort((a,b)=>(Date.parse(b.updatedAt)||0)-(Date.parse(a.updatedAt)||0));$('#heading').textContent=active==='all'?'Todas as referências':label(active);$('#count').textContent=list.length+(list.length===1?' referência':' referências');const g=$('#grid');g.setAttribute('aria-busy','false');for(const el of [...g.children])if(!el.classList.contains('item'))el.remove();const order=new Map(list.map((r,i)=>[r.id,i]));for(const [id,el] of cardCache){el.hidden=!order.has(id);if(!el.hidden){el.style.order=String(order.get(id));const cover=el.querySelector('.live-cover');if(cover)scaleCover(cover)}}for(const r of list){if(cardCache.has(r.id))continue;const el=card(r,order.get(r.id));el.style.order=String(order.get(r.id));cardCache.set(r.id,el);g.append(el)}if(!list.length){const e=node('div','empty');e.append(node('h3','','Nenhuma referência disponível'),node('p','',q?'Tente outro termo de busca.':'Esta categoria está pronta para receber novos componentes.'));g.append(e)}setupCovers()}function open(r){current=r;$('#dialog-title').textContent=title(r);$('#dialog-id').textContent=r.id;$('#dialog-date').textContent=dateLabel(r);const p=$('#dialog-preview');p.replaceChildren();const path=safePath(r.preview);if(path){const f=frame(r,path);p.append(f)}else p.append(node('p','empty','Sem prévia publicada'));$('#dialog-open').href=path||git(r);$('#dialog-request').onclick=()=>requestSite(r);$('#dialog').showModal()}$('#close').onclick=()=>$('#dialog').close();$('#dialog').addEventListener('close',()=>$('#dialog-preview').replaceChildren());let searchTimer;$('#search').addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(render,120)});$('#sort').addEventListener('change',render);function initCatalog(c){catalog=c;refs=c.references.filter(r=>r.status==='existente');nav();render();beginPreviews()}
function catalogError(){const g=$('#grid');g.setAttribute('aria-busy','false');g.replaceChildren(node('p','empty','Não foi possível carregar o catálogo. Recarregue a página.'))}
const boot=$('#catalog-boot');if(boot){try{initCatalog(JSON.parse(boot.textContent))}catch{catalogError()}}else fetch('/catalogo.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(initCatalog).catch(catalogError);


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
