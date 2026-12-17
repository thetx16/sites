'use strict';
// V3 editorial release: exact approved V8 Home and independently styled generated V2 inner routes.
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2],base='/sites-completos/qcloud/',v2=base+'v2/',v3=base+'v3/';
const dir=path.join(out,'v3'),prev=path.join(out,'v2');
const routes=['404.html','backup-gerenciado/index.html','backup-qcloud/index.html','bucket-s3/index.html','cloud-privada/index.html','firewall-gerenciado/index.html','index.html','lp/software-houses/index.html','migracao-cloud/index.html','parceiros-saas/index.html','parceiros/index.html','parceiros/integradores/index.html','parceiros/software-saas/index.html','politica-de-privacidade/index.html','portal-qcloud/index.html','servidor-de-arquivos/index.html','vps-gerenciada/index.html','waf-gerenciado/index.html'];
const arrow=(dir='right')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="115 110 282 292" class="tf-arrow tf-arrow-'+dir+'" aria-hidden="true" focusable="false"><path fill="currentColor" d="m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z"/></svg>';
const read=(folder,p)=>fs.readFileSync(path.join(folder,p),'utf8');
const write=(p,h)=>{const file=path.join(dir,p);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,h)};
const norm=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const remap=t=>{if(!t.startsWith(v2))return t;const rest=t.slice(v2.length);if(/^(?:assets\/|style\.css|main\.js|home-tf\.)/.test(rest))return t;return v3+rest};
const main=s=>s.match(/<main\b[\s\S]*?<\/main>/)?.[0]||'';
let home=read(dir,'editorial-home.html');
if(!home.includes('qc-wizard-send-status')||!home.includes('id="local-intro"')||!home.includes('editorial-home.js?v=8')||home.includes('Prévia local'))throw Error('Incomplete approved V8');
if((home.match(/<section\b/g)||[]).length<11)throw Error('Home section count');
write('index.html',home);
let count=1,forms=0,aliases=0,checked=0;
for(const p of routes.filter(p=>p!=='index.html')){
 const old=read(prev,p);
 let h=old.replace(/\b(href|src)="([^"]*)"/g,(m,a,t)=>a+'="'+remap(t)+'"').replace(/(content="0;url=)([^"]*)"/g,(m,a,t)=>a+remap(t)+'"');
 if(!main(h)){write(p,h);aliases++;count++;continue}
 h=h.replace(/(<body class="[^"]*)"/,'$1 qc-enterprise qc-internal"');
 if(!h.includes('qc-internal"'))throw Error('Missing body class '+p);
 h=h.replace(/(<a class="brand"[^>]*>)<img\b[^>]*>(<\/a>)/,(_,a,z)=>a+'<img src="'+v3+'assets/logo-horizontal.webp" alt="QCloud" width="800" height="213">'+z);
 h=h.replace(/<span class="chev"><\/span>/g,()=>arrow('down'));
 h=h.replace(/<(a|button)\b([^>]*\bclass="[^"]*\b(?:button|text-link|qc-wizard-prev)\b[^"]*"[^>]*)>([\s\S]*?)<\/\1>/g,(m,tag,attrs,c)=>{
  if(/<svg\b/.test(c))return m;
  const prev=attrs.includes('qc-wizard-prev');
  if(tag==='button'&&attrs.includes('type="submit"')){forms++;c='Enviar'}
  return '<'+tag+attrs+'>'+c+arrow(prev?'left':'right')+'</'+tag+'>';
 });
 h=h.replace(/(<nav\b[^>]*class="(?:desktop-nav|mobile-nav)"[^>]*>)([\s\S]*?)(<\/nav>)/g,(m,a,c,z)=>a+c.replace(/(<a\b[^>]*href="[^"]*#contato"[^>]*>)([\s\S]*?)(<\/a>)/g,(_,x,y,w)=>x+y+arrow()+w)+z);
 // Only submit UI labels may change, not the surrounding commercial copy.
 const normalizeForm=s=>norm(s.replace(/(<button\b[^>]*type="submit"[^>]*>)[\s\S]*?<\/button>/g,'$1Enviar</button>'));
 if(normalizeForm(main(old))!==normalizeForm(main(h)))throw Error('Copy changed: '+p);
 checked++;
 h=h.replace('</head>','<meta name="theme-color" content="#071016"><link rel="stylesheet" href="'+v3+'editorial-inner.css?v=8"><link rel="stylesheet" href="'+v3+'editorial-buttons.css?v=8"><script defer src="'+v3+'editorial-inner.js?v=8"></script></head>');
 write(p,h);count++;
}
if(count!==18)throw Error('V3 route count '+count);
const docs=Object.fromEntries(routes.map(p=>[p,read(dir,p)]));
let links=0,unresolved=[];
for(const [p,h] of Object.entries(docs)){
 for(const m of h.matchAll(/href="([^"]+)"/g)){
  const u=m[1];if(!u.startsWith(v3)&&!u.startsWith('#'))continue;
  let dest=u.startsWith('#')?p:u.slice(v3.length).split(/[?#]/)[0];
  if(/(?:\.css|\.js|\.webp|\.svg|\.woff2)$/.test(dest)||dest.startsWith('assets/'))continue;
  if(!dest)dest='index.html';else if(dest.endsWith('/'))dest+='index.html';
  const hash=u.includes('#')?u.split('#')[1]:'';
  if(!docs[dest]||(hash&&!docs[dest].includes('id="'+hash+'"')))unresolved.push({p,href:u});else links++;
 }
}
const report={routes:count,innerCopyChecked:checked,redirects:aliases,formSubmitLabels:forms,links,unresolved,home:'Editorial V8',previousVersions:'unchanged'};
fs.writeFileSync(path.join(dir,'validation.json'),JSON.stringify(report,null,2));
fs.rmSync(path.join(dir,'editorial-home.html'),{force:true});
console.log('[QCloud Enterprise] '+JSON.stringify(report));
