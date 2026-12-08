const $=s=>document.querySelector(s);const titles={'arquitetura-moura':'Moura — Arquitetura','buffet-confete':'Confete — Buffet','pousada-serra-clara':'Serra Clara — Pousada','renascenca-wifi':'Renascença — Wi-Fi','serena-estetica':'Serena — Estética','triwailer':'Trier Wailer — Atelier','yellow-box':'Yellow Box'};const labels={'sites-completos':'Páginas completas','secoes':'Seções','componentes':'Componentes','componentes/botoes':'Botões','efeitos':'Efeitos','layouts':'Layouts','hero':'Hero Section','sobre':'Sobre','beneficios':'Benefícios','galerias':'Galerias','cta':'CTA','cards':'Cards','faq':'FAQ','depoimentos':'Depoimentos','formularios':'Formulários','carrosseis':'Carrosséis','menus':'Menus','footers':'Rodapés','modais':'Modais','scroll':'Scroll','parallax':'Parallax','hover':'Hover','transicoes':'Transições','animacoes-svg':'Animações SVG','glassmorphism':'Glassmorphism','efeitos-3d':'Efeitos 3D','colunas':'Colunas','grids':'Grids','responsividade':'Responsividade'};let catalog,refs=[],active='all',current,toastTimer;const label=k=>labels[k]||labels[k.split('/').pop()]||k;const title=r=>r.title||titles[r.id]||r.id;const match=(r,k)=>k==='all'||r.category===k||r.category.startsWith(k+'/');const node=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};function safePath(p){return typeof p==='string'&&/^\/[a-z0-9/_-]+\/$/i.test(p)?p:null}function git(r){return 'https://github.com/thetx16/sites/tree/main/'+r.path.split('/').map(encodeURIComponent).join('/')}function notify(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}async function copy(r){try{await navigator.clipboard.writeText(r.id);notify('ID copiado: '+r.id)}catch{const t=node('textarea');t.value=r.id;document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();notify(ok?'ID copiado: '+r.id:'Não foi possível copiar. ID: '+r.id)}}function nav(){const n=$('#nav');n.replaceChildren();const keys=['all','sites-completos'];for(const g of ['secoes','componentes','efeitos','layouts']){keys.push(g,...catalog.categories.filter(c=>c.id.startsWith(g+'/')).map(c=>c.id))}for(const k of keys){const b=node('button','nav-item'+(k.includes('/')?' child':'')+(active===k?' active':''));b.type='button';b.setAttribute('aria-pressed',active===k);b.append(node('span','',k==='all'?'▤':k.includes('/')?'·':'▱'),node('span','',k==='all'?'Todas':label(k)),node('span','n',refs.filter(r=>match(r,k)).length));b.onclick=()=>{active=k;nav();render()};n.append(b)}}function frame(r,preview){const f=node('iframe');f.title='Prévia de '+title(r);f.loading='lazy';f.setAttribute('sandbox','allow-scripts allow-same-origin');f.setAttribute('referrerpolicy','no-referrer');f.src=preview;return f}const resize=new ResizeObserver(entries=>{for(const e of entries){const f=e.target.querySelector('iframe');if(f)f.style.transform='scale('+e.contentRect.width/(e.target.classList.contains('component')?680:1440)+')'}});const dateFormat=new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'});function dateLabel(r){const d=new Date(r.updatedAt);return r.updatedAt&&Number.isFinite(d.getTime())?(r.dateVerified===false?'Última data registrada: ':'Atualizado em ')+dateFormat.format(d):'Data de atualização indisponível'}function dateNode(r){const e=node('div','updated-at',dateLabel(r));e.title='Última alteração na pasta da referência no GitHub · horário de Brasília';return e}function card(r){const item=node('article','item'),p=node('div','preview'+(r.category==='sites-completos'?'':' component'));const path=safePath(r.preview);if(path){p.append(frame(r,path));resize.observe(p)}else p.append(node('div','empty','Sem prévia publicada'));const overlay=node('button','overlay');overlay.type='button';overlay.setAttribute('aria-label','Visualizar '+title(r));overlay.append(node('span','','Visualizar ↗'));overlay.onclick=()=>open(r);p.append(overlay);const meta=node('div','meta');meta.append(node('h3','',title(r)));const a=node('a','open','↗');a.href=path||git(r);a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Abrir '+title(r));meta.append(a);const ids=node('div','idline');const btn=node('button','copy','Copiar ID');btn.onclick=()=>copy(r);ids.append(node('code','',r.id),btn);item.append(p,meta,node('div','type',label(r.category)+' · '+(r.stack||'Referência')),dateNode(r),ids);return item}function render(){const q=$('#search').value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let list=refs.filter(r=>match(r,active)&&[title(r),r.id,r.category,...(r.tags||[])].join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(q));if($('#sort').value==='az')list.sort((a,b)=>title(a).localeCompare(title(b),'pt-BR'));if($('#sort').value==='recent')list.sort((a,b)=>(Date.parse(b.updatedAt)||0)-(Date.parse(a.updatedAt)||0));$('#heading').textContent=active==='all'?'Todas as referências':label(active);$('#count').textContent=list.length+' referências';const g=$('#grid');resize.disconnect();g.replaceChildren();if(!list.length){const e=node('div','empty');e.append(node('h3','','Nenhuma referência disponível'),node('p','',q?'Tente outro termo de busca.':'Esta categoria está pronta para receber novos componentes.'));g.append(e)}else for(const r of list)g.append(card(r))}function open(r){current=r;$('#dialog-title').textContent=title(r);$('#dialog-id').textContent=r.id;$('#dialog-date').textContent=dateLabel(r);const p=$('#dialog-preview');p.replaceChildren();const path=safePath(r.preview);if(path)p.append(frame(r,path));else p.append(node('p','empty','Sem prévia publicada'));$('#dialog-open').href=path||git(r);$('#dialog-code').href=git(r);$('#dialog').showModal()}$('#close').onclick=()=>$('#dialog').close();$('#dialog-copy').onclick=()=>copy(current);$('#dialog').addEventListener('close',()=>$('#dialog-preview').replaceChildren());$('#search').addEventListener('input',render);$('#sort').addEventListener('change',render);fetch('/catalogo.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(c=>{catalog=c;refs=c.references.filter(r=>r.status==='existente');$('#total').textContent=refs.length+' referências cadastradas';nav();render()}).catch(()=>{$('#grid').textContent='Não foi possível carregar o catálogo. Recarregue a página.'});

// Shared violet illumination. Coordinates are measured for every visible card,
// including neighbours; a slow ambient sweep takes over while the mouse rests.
(() => {
  const grid = document.querySelector('#grid');
  const motion = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let pointer = null, lastInput = -Infinity, raf = 0, lastPaint = 0;
  let origin = 0;
  function paint(x,y) {
    const cards = [...grid.querySelectorAll('.item')];
    const geometry = cards.map(card => [card,card.getBoundingClientRect()]);
    for (const [card,b] of geometry) {
      const nearby = b.bottom > -270 && b.top < innerHeight+270 && b.right > -270 && b.left < innerWidth+270;
      if (!nearby) continue;
      card.style.setProperty('--mx', Math.round(x-b.left)+'px');
      card.style.setProperty('--my', Math.round(y-b.top)+'px');
    }
  }
  function tick(now) {
    raf=0;
    if (!motion.matches || document.hidden || document.querySelector('#dialog').open) return;
    if (now-lastPaint >= 33) {
      lastPaint=now;
      const bounds=grid.getBoundingClientRect();
      const top=Math.max(bounds.top,0), bottom=Math.min(bounds.bottom,innerHeight);
      if (bottom>top && bounds.width>0) {
        if (pointer && now-lastInput<2500) paint(pointer.x,pointer.y);
        else {
          const t=(now-origin)/1000;
          const x=bounds.left+bounds.width*(0.5+0.43*Math.cos(t*0.48));
          const y=top+(bottom-top)*(0.5+0.40*Math.sin(t*0.73));
          const blend=pointer?Math.min(1,Math.max(0,(now-lastInput-2500)/800)):1;
          paint(pointer?pointer.x+(x-pointer.x)*blend:x,pointer?pointer.y+(y-pointer.y)*blend:y);
        }
      }
    }
    raf=requestAnimationFrame(tick);
  }
  function start(){if(!raf&&motion.matches&&!document.hidden&&!document.querySelector('#dialog').open){origin=performance.now();raf=requestAnimationFrame(tick)}}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  grid.addEventListener('pointermove',e=>{
    if(!motion.matches||e.pointerType==='touch')return;
    pointer={x:e.clientX,y:e.clientY};lastInput=performance.now();start();
  },{passive:true});
  motion.addEventListener('change',()=>{stop();for(const card of grid.querySelectorAll('.item')){card.style.removeProperty('--mx');card.style.removeProperty('--my')}pointer=null;start()});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  document.querySelector('#dialog').addEventListener('close',start);
  start();
})();
