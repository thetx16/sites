'use strict';
// V3 editorial release: exact approved V8 Home and independently styled generated V2 inner routes.
const fs=require('node:fs'),path=require('node:path');
const {art,qnoc,product,removeOffer}=require('./editorial-review.cjs');
const backupEditorial=require('./backup-editorial.cjs');
const out=process.argv[2],base='/sites-completos/qcloud/',v2=base+'v2/',v3=base+'v3/';
const dir=path.join(out,'v3'),prev=path.join(out,'v2');
const routes=['404.html','backup-gerenciado/index.html','backup-qcloud/index.html','bucket-s3/index.html','cloud-privada/index.html','index.html','lp/software-houses/index.html','migracao-cloud/index.html','parceiros-saas/index.html','parceiros/index.html','parceiros/integradores/index.html','parceiros/software-saas/index.html','politica-de-privacidade/index.html','portal-qcloud/index.html','servidor-de-arquivos/index.html','vps-gerenciada/index.html','waf-gerenciado/index.html'];
const arrow=(dir='right')=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="115 110 282 292" class="tf-arrow tf-arrow-'+dir+'" aria-hidden="true" focusable="false"><path fill="currentColor" d="m200.56 395.87-32.95-32.95a5.56 5.56 0 0 1 0-7.86l95.16-95.13a5.56 5.56 0 0 0 0-7.86l-95.16-95.13a5.56 5.56 0 0 1 0-7.86l32.95-33a5.56 5.56 0 0 1 7.86 0l136 135.94a5.56 5.56 0 0 1 0 7.86l-136 135.94a5.56 5.56 0 0 1 -7.86.05z"/></svg>';
const read=(folder,p)=>fs.readFileSync(path.join(folder,p),'utf8');
const write=(p,h)=>{const file=path.join(dir,p);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,h)};
const norm=s=>s.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const remap=t=>{if(!t.startsWith(v2))return t;const rest=t.slice(v2.length);if(/^(?:assets\/|style\.css|main\.js|home-tf\.)/.test(rest))return t;return v3+rest};
const innerBanner='<div class="qc-inner-banner" aria-hidden="true"><img src="'+v3+'assets/hero-corredor.webp" alt="" width="1945" height="809" fetchpriority="high" decoding="async"></div>';
const main=s=>s.match(/<main\b[\s\S]*?<\/main>/)?.[0]||'';
let home=read(dir,'editorial-home.html');
if(!home.includes('qc-wizard-send-status')||!home.includes('id="local-intro"')||!home.includes('editorial-home.js?v=10')||home.includes('Prévia local'))throw Error('Incomplete editorial V10');
if((home.match(/<section\b/g)||[]).length<11)throw Error('Home section count');
// One header source for every page, with shared selectors independent of legacy V2 handlers.
const originalHeader=home.match(/<header\b[\s\S]*?<\/header>/)[0];
const sharedHeader=originalHeader.replace('class="site-header"','class="site-header qc-shared-header"')
 .replace(/\b(desktop-nav|mobile-nav|nav-group|nav-menu|menu-toggle)\b/g,'qc-$1')
 .replace('class="qc-menu-toggle"','class="qc-menu-toggle" type="button" aria-expanded="false" aria-controls="qc-mobile-menu"')
 .replace('class="qc-mobile-nav"','class="qc-mobile-nav" id="qc-mobile-menu"');
// V12: the Home first fold returns to the approved V9 full-bleed banner (corridor image, zoom and caption).
const heroSlot='<div class="qc-enterprise-art"><!-- QC_DIAGRAM:cloud --></div>';
if(!home.includes(heroSlot)||!home.includes('<div class="qc-enterprise-frame">'))throw Error('Hero banner slot');
home=home.replace(heroSlot,'<span class="qc-enterprise-illustrative">Imagem ilustrativa</span>')
 .replace('<div class="qc-enterprise-frame">','<div class="qc-enterprise-frame"><div class="qc-enterprise-art"><picture><img src="'+v3+'assets/hero-corredor.webp" alt="" width="1945" height="809"></picture></div>')
 .replace('editorial-review.css?v=10','editorial-review.css?v=12');
home=home.replace(originalHeader,sharedHeader).replace(/<!-- QC_DIAGRAM:(\w+) -->/g,(_,key)=>art(key,key==='cloud'));
if(!home.includes('<div class="home-split"><div class="qc-qnoc-copy'))throw Error('QNOC slot');
home=home.replace('<div class="home-split"><div class="qc-qnoc-copy','<div class="home-split">'+qnoc('service','qc-qnoc-band')+'<div class="qc-qnoc-copy');
home=home.replace('</head>','<link rel="stylesheet" href="'+v3+'editorial-visuals.css?v=12"></head>');
write('index.html',home);
// Old direct URLs remain recoverable, with no standalone offer or product page.
write('firewall-gerenciado/index.html','<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url='+v3+'#solucoes"><title>Soluções QCloud</title></head><body><a href="'+v3+'#solucoes">Conheça as soluções QCloud</a></body></html>');
let count=1,forms=0,aliases=0,checked=0;
const editorialOverrides=[];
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
 // Apply visual structure after exact copy comparison, preserving section text and technical caveats.
 h=removeOffer(h);
 const header=sharedHeader.replace('href="#inicio"','href="'+v3+'"')
  .replaceAll('href="#solucao-4"','href="'+v3+'#solucao-4"')
  .replaceAll('href="#contato"','href="'+(h.includes('id="contato"')?'#contato':v3+'#contato')+'"');
 h=h.replace(/<header\b[\s\S]*?<\/header>/,()=>header);
 // V12: internal heroes reuse the Home full-bleed banner instead of a side image.
 h=h.replace(/<div class="hero-media">[\s\S]*?<\/div>(?=<\/div>(?:<div class="shell stats">|<\/section>))/,'').replace(/(<main\b[^>]*>\s*<section class="hero">)/,'$1'+innerBanner);
 h=product(h,p);
 h=h.replace('</head>','<meta name="theme-color" content="#071016"><link rel="stylesheet" href="'+v3+'editorial-inner.css?v=10"><link rel="stylesheet" href="'+v3+'editorial-buttons.css?v=10"><script defer src="'+v3+'editorial-inner.js?v=10"></script><link rel="stylesheet" href="'+v3+'editorial-review.css?v=12"><script defer src="'+v3+'editorial-nav.js?v=10"></script><link rel="stylesheet" href="'+v3+'editorial-visuals.css?v=12"></head>');
 if(p==='backup-qcloud/index.html'){
  h=backupEditorial(h,arrow);
  editorialOverrides.push(p);
 }
 write(p,h);count++;
}
if(count!==17)throw Error('V3 route count '+count);
const docs=Object.fromEntries([...routes,'firewall-gerenciado/index.html'].map(p=>[p,read(dir,p)]));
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
if(unresolved.length)throw Error('Unresolved V3 links: '+JSON.stringify(unresolved));
if(Object.values(docs).some(h=>/href="[^"]*firewall-gerenciado|Firewall Dedicado Gerenciado/i.test(h)))throw Error('Retired offer remains');
const report={routes:count,retiredRedirects:1,innerCopyChecked:checked-editorialOverrides.length,redirects:aliases,formSubmitLabels:forms,links,unresolved,home:'Editorial V12',editorialOverrides,previousVersions:'unchanged'};
fs.writeFileSync(path.join(dir,'validation.json'),JSON.stringify(report,null,2));
fs.rmSync(path.join(dir,'editorial-home.html'),{force:true});
fs.rmSync(path.join(dir,'editorial-review.cjs'),{force:true});
fs.rmSync(path.join(dir,'backup-editorial.cjs'),{force:true});
console.log('[QCloud Enterprise] '+JSON.stringify(report));
