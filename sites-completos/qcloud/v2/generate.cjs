
'use strict';
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2],src=path.join(out,'snapshot');
const base='/sites-completos/qcloud/',v2=base+'v2/';
const walk=(d)=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
const routes=walk(src).filter(p=>p.endsWith('.html')).map(p=>path.relative(src,p));
if(routes.length!==18)throw Error('QCloud V2 snapshot incomplete');
const iconPaths={cloud:'<path d="M6 18h12a4 4 0 0 0 .4-8A6.6 6.6 0 0 0 6 8.8 4.7 4.7 0 0 0 6 18Z"/>',backup:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 2 4 3 8 3m8-10v5M4 12v6c0 2 4 3 8 3m4-5 2 2 4-4"/>',shield:'<path d="m12 3 8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6l8-3Z"/><path d="m8 12 3 3 5-6"/>',server:'<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6m-6 10h6"/>',folder:'<path d="M3 6h7l3 3h8v11H3V6Z"/><path d="M3 6V4h7l3 3h6"/>',network:'<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-15-2 16"/>',panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11m3-7h5m-5 3h3"/>',team:'<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3c2 1 3 2.4 3 4v3"/>'};
const block=(x,y,w,h,k)=>'<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="13" fill="#102e39" stroke="#477783"/><rect x="5" y="5" width="'+(w-10)+'" height="'+(h-10)+'" rx="10" fill="none" stroke="#02ddfe" opacity=".08"/><svg x="'+((w-Math.min(w,h)*.55)/2)+'" y="'+((h-Math.min(w,h)*.55)/2)+'" width="'+(Math.min(w,h)*.55)+'" height="'+(Math.min(w,h)*.55)+'" viewBox="0 0 24 24" fill="none" stroke="#7fecfe" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[k]+'</svg></g>';
const rack=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="m0 0 25-13 55 20-25 13Z" fill="#234c5a" stroke="#4b7f8b"/><path d="M55 20 80 7v104l-25 14Z" fill="#0d2530" stroke="#315563"/><rect width="55" height="125" rx="5" fill="#153541" stroke="#42717e"/>'+Array.from({length:6},(_,i)=>'<rect x="6" y="'+(10+i*18)+'" width="43" height="13" rx="2" fill="#0a2029" stroke="#234c5a"/><path d="M12 '+(16+i*18)+'h17" stroke="#447e8a"/><circle class="blink" cx="41" cy="'+(16+i*18)+'" r="2" fill="#02ddfe"/>').join('')+'</g>';
function art(kind,label){
 let g='';
 const l=d=>'<path d="'+d+'" stroke="#398a9b" stroke-width="1.8" fill="none"/><path class="flow" d="'+d+'" stroke="#02ddfe" stroke-width="2" fill="none"/>';
 if(kind==='cloud')g='<g stroke="#284c58"><path d="m260 95 205 122-205 112L55 217Z"/><path d="m260 126 157 91-157 86-157-86Z"/></g>'+rack(125,151)+rack(337,151)+block(207,35,106,83,'cloud')+l('M260 118v48m0 0-85 48m85-48 104 48');
 else if(kind==='backup')g=rack(42,116)+block(190,92,140,137,'backup')+block(391,122,89,85,'shield')+l('M122 165H190m140 0h61')+'<g stroke="#345f6d" fill="none"><ellipse cx="260" cy="160" rx="104" ry="117"/><ellipse cx="260" cy="160" rx="119" ry="131" stroke-dasharray="3 12"/></g>';
 else if(kind==='shield')g=block(205,103,110,115,'shield')+block(42,43,83,65,'panel')+block(42,135,83,65,'code')+block(42,229,83,65,'network')+block(395,125,84,75,'server')+l('M125 75h36v85h44M125 167h80M125 260h36v-100M315 160h80');
 else if(kind==='migration')g=rack(47,132)+rack(119,132)+block(351,77,124,103,'cloud')+block(374,199,78,70,'server')+l('M200 179h75v-50h76m62 51v19')+'<path d="m236 170 11 9-11 9v-18Zm17 0 11 9-11 9v-18Z" fill="#7fecfe"/>';
 else if(kind==='folder')g=block(206,99,110,114,'folder')+block(49,45,82,73,'panel')+block(49,223,82,73,'folder')+block(389,45,82,73,'team')+block(389,223,82,73,'shield')+l('M131 82h40v74h35M131 260h40V156M316 156h34V82h39M350 156v104h39');
 else if(kind==='firewall')g='<g stroke="#3b6976" fill="#102e39">'+[0,1,2,3].flatMap(i=>[0,1,2].map(j=>'<rect x="'+(211+j*35+(i%2)*7)+'" y="'+(70+i*47)+'" width="30" height="38" rx="4"/>')).join('')+'</g>'+block(230,111,70,70,'shield')+block(40,120,92,90,'network')+block(388,50,90,77,'server')+block(388,220,90,77,'server')+l('M132 165h79m105 0h42V88h30m-30 77v94h30');
 else if(kind==='vps')g=rack(72,98)+rack(178,72)+rack(287,98)+block(396,113,85,82,'panel')+l('M367 156h29M152 163h26m80 0h29')+'<path d="m45 229 215 86 210-86" stroke="#326775"/>';
 else if(kind==='team')g=block(204,28,112,91,'cloud')+block(37,192,111,88,'team')+block(204,192,112,88,'network')+block(371,192,111,88,'team')+l('M260 119v35H92v38m168-38v38m0-38h166v38');
 else if(kind==='integrators')g=block(55,52,110,90,'network')+block(55,200,110,90,'panel')+rack(223,105)+block(378,52,90,88,'cloud')+block(378,200,90,88,'shield')+l('M165 97h28v71h30m-58 77h28v-77m110 0h42V96h33m-33 72v76h33');
 else if(kind==='saas')g=block(39,104,117,100,'code')+block(202,28,116,83,'cloud')+block(202,207,116,83,'server')+block(371,45,109,72,'panel')+block(371,134,109,72,'panel')+block(371,223,109,72,'panel')+l('M156 154h104v-43m0 43v53m0-53h77V81h34m-34 73v16h34m-34-16v105h34');
 else g=block(69,54,111,92,'panel')+block(207,54,111,92,'code')+block(345,54,111,92,'server')+block(207,214,111,83,'cloud')+l('M124 146v33h138v35m0-68v68m139-68v33H262');
 return '<figure class="v2-art" role="img" aria-label="'+label+'"><svg viewBox="0 0 520 340" fill="none" aria-hidden="true"><rect width="520" height="340" fill="#0c2029"/><g stroke="#24454f" opacity=".45">'+Array.from({length:14},(_,i)=>'<path d="M'+i*40+' 0v340"/>').join('')+Array.from({length:9},(_,i)=>'<path d="M0 '+i*40+'h520"/>').join('')+'</g>'+g+'</svg></figure>';
}
const kinds={'cloud-privada/index.html':['cloud','Arquitetura conceitual de nuvem privada'],'backup-qcloud/index.html':['backup','Ilustração conceitual de cópias de segurança e armazenamento'],'waf-gerenciado/index.html':['shield','Ilustração conceitual de proteção de aplicações web'],'migracao-cloud/index.html':['migration','Ilustração conceitual da migração de servidores'],'servidor-de-arquivos/index.html':['folder','Ilustração conceitual de arquivos e acessos'],'firewall-gerenciado/index.html':['firewall','Ilustração conceitual de segmentação de rede'],'vps-gerenciada/index.html':['vps','Ilustração conceitual de servidores virtuais'],'parceiros/index.html':['team','Ilustração conceitual de colaboração'],'parceiros/integradores/index.html':['integrators','Ilustração conceitual de integração de sistemas'],'parceiros/software-saas/index.html':['saas','Ilustração conceitual de aplicações SaaS'],'lp/software-houses/index.html':['templates','Ilustração conceitual de implantação por modelos']};
const norm=s=>s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();

// V2-only stock photograph. Cache locally when the build network allows it.
const stockURL='https://images.unsplash.com/photo-1564457461758-8ff96e439e83?auto=format&fit=crop&w=1280&h=1000&fm=webp&q=82';
const stockPath=path.join(out,'assets/hero-datacenter.webp');
let heroPhoto=stockURL.replace(/&/g,'&amp;');
fs.mkdirSync(path.dirname(stockPath),{recursive:true});
try{
 const {execFileSync}=require('node:child_process');
 execFileSync('curl',['-fsSL','--max-time','12','--retry','0',stockURL,'-o',stockPath],{stdio:'pipe',timeout:14000});
 const file=fs.readFileSync(stockPath);
 if(file.length<5000||file.subarray(0,4).toString()!=='RIFF'||file.subarray(8,12).toString()!=='WEBP')throw Error('Invalid WebP');
 heroPhoto=v2+'assets/hero-datacenter.webp';console.log('[QCloud V2] Hero stock photo cached locally: '+file.length+' bytes');
}catch(e){fs.rmSync(stockPath,{force:true});console.log('[QCloud V2] Hero uses original stock CDN URL');}


const {createPreparer,webpSize}=require('./prepare.cjs');
const prep=createPreparer(fs.readFileSync(path.join(src,'main.js'),'utf8'));
const dimensions=url=>{
 if(!url.startsWith(base)||!url.endsWith('.webp'))return null;
 const p=path.join(path.dirname(out),url.slice(base.length));
 if(!fs.existsSync(p))return null;
 return webpSize(fs.readFileSync(p));
};
let placeholderCount=0;
const docs={};
for(const p of routes){
 const old=fs.readFileSync(path.join(src,p),'utf8');
 let h=old.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/(<body class="[^"]*)"/,'$1 qc-v2"');
 h=h.replace(/<meta name="theme-color" content="[^"]*">/,'<meta name="theme-color" content="#ffffff">').replace(/<meta name="robots" content="[^"]*">/g,'').replace('</head>','<meta name="robots" content="noindex, nofollow"></head>');
 h=h.replace(/(href|src)="\/sites-completos\/qcloud\/([^"]*)"/g,(m,a,t)=>{
  if(t.startsWith('assets/')&&!t.startsWith('assets/cloud-particles.js')||t==='favicon.png')return m;
  return a+'="'+v2+t+'"';
 }).replace(/(content="0;url=)\/sites-completos\/qcloud\//g,'$1'+v2).replace(/(v2\/(?:style\.css|main\.js|assets\/cloud-particles\.js))(?:\?v=[^"]*)?"/g,'$1?v=2-01"');

 // Light background logo on every V2 header; retain the original white logo in the footer.
 h=h.replace(/(<a class="brand"[^>]*>)<img\b[^>]*>(<\/a>)/g,'$1<img src="'+v2+'assets/logo-qcloud-light.svg" alt="QCloud" width="480" height="125">$2');
 h=h.replace(/(v2\/(?:style\.css|main\.js))\?v=2-01"/g,'$1?v=2-02"');
 if(p==='index.html'){
   const stage=/<div class="qc-cloud-stage">[\s\S]*?<\/canvas><\/div>/;
   if(!stage.test(h))throw Error('Missing V2 3D stage');
   h=h.replace(stage,'<figure class="v2-hero-photo"><img src="'+heroPhoto+'" alt="Imagem ilustrativa de corredores de servidores em um data center" width="1280" height="1000" fetchpriority="high" decoding="async"><span class="v2-photo-label" aria-hidden="true"></span></figure>');
   h=h.replace('class="home-architecture" role="group" aria-label="Representação ilustrativa da nuvem QCloud em três dimensões"','class="home-architecture v2-hero-visual" role="group" aria-label="Infraestrutura cloud — imagem ilustrativa"');
   h=h.replace(/<script\b[^>]*src="[^"]*cloud-particles\.js[^"]*"[^>]*><\/script>/g,'');

   const card=h.match(/<article class="card" id="solucao-0">[\s\S]*?<\/article>/)?.[0];
   if(!card)throw Error('Missing bento card');
   h=h.replace(card,card.replace(/(<a class="text-link")/,art('cloud','Grafismo conceitual de infraestrutura cloud')+'$1'));
 }else if(kinds[p]){
   const re=/<div class="hero-media">(?:<img\b[^>]*>(<span class="media-caption">[\s\S]*?<\/span>)?|<div class="abstract-art" aria-hidden="true"><span><\/span><span><\/span><span><\/span><\/div>)<\/div>/;
   if(!re.test(h))throw Error('Missing media '+p);
   h=h.replace(re,(_,c)=>'<div class="hero-media">'+art(...kinds[p])+(c||'')+'</div>');
 }
 // A few technical bands have contrasting surfaces; no new content or section reordering.
 h=h.replace(/<section class="section(?: section-soft)? copy-section" id="(quem-esta-por-tras-da-qcloud|quem-acompanha-o-seu-backup|quem-acompanha-o-ambiente|voce-vende-nos-operamos)">/g,'<section class="section copy-section v2-dark" id="$1">');
 if(norm(h)!==norm(old))throw Error('Copy mismatch '+p);


 // Only provisional technical illustrations are replaced. Keep commercial copy,
 // approved photographs, product captures, logos and functional icons.
 const placeholder=(extra='')=>'<figure class="qc-image-placeholder'+(extra?' '+extra:'')+'" role="img" aria-label="Espaço reservado para imagem"><span class="qc-placeholder-icon" aria-hidden="true"><svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="36" height="34" rx="5"/><circle cx="17" cy="18" r="3.5"/><path d="m7 34 10-10 8 7 7-9 10 12"/></svg></span><span class="qc-placeholder-label" aria-hidden="true">Imagem</span></figure>';
 if(p==='index.html'){
   const diagram=/<div class="home-architecture" role="img" aria-label="Composição ilustrativa de arquitetura cloud"><div class="cloud-symbol">QCloud<\/div><div class="art-connect"><\/div><div class="arch-nodes"><span>Sistemas<\/span><span>Aplicações<\/span><span>Operação<\/span><\/div><\/div>/;
   if(!diagram.test(h))throw Error('Home placeholder: missing architecture diagram');
   h=h.replace(diagram,placeholder('qc-placeholder-architecture'));placeholderCount++;
 }
 h=h.replace(/<figure class="v2-art"[^>]*>[\s\S]*?<\/figure>(?:<span class="media-caption">[\s\S]*?<\/span>)?/g,()=>{placeholderCount++;return placeholder()});
 h=h.replace(/<div class="abstract-art" aria-hidden="true"><span><\/span><span><\/span><span><\/span><\/div>/g,()=>{placeholderCount++;return placeholder()});

 if(p==='index.html')h=require('./home-tf.cjs')(h);
 if(h.includes('<main')){
  h=prep.page(h,dimensions);
  if(!h.includes('as="font"')&&h.includes('style.css'))h=h.replace('</head>','<link rel="preload" href="'+base+'assets/fonts/exo2-latin.woff2" as="font" type="font/woff2" crossorigin></head>');
  h=h.replace(/<script\b[^>]*src="[^"]*\/v2\/main\.js[^"]*"[^>]*><\/script>/,m=>'<script src="'+v2+'assets/vendor/gsap.min.js" defer></script><script src="'+v2+'assets/vendor/ScrollToPlugin.min.js" defer></script>'+m);
 }
 h=h.replace(/(v2\/(?:style\.css|main\.js))\?v=2-02"/g,'$1?v=2-04"');
 docs[p]=h;
}
let links=0,missing=[];
for(const [p,h] of Object.entries(docs)){
 for(const m of h.matchAll(/href="([^"]*)"/g)){
  const href=m[1];if(href.startsWith(base)&&!href.startsWith(v2)&&!href.startsWith(base+'assets/')&&href!==base+'favicon.png')throw Error('V1 link leaked '+href);
  if(!href.startsWith(v2)&&!href.startsWith('#'))continue;
  let dest=href.startsWith('#')?p:href.slice(v2.length).split('#')[0].split('?')[0];
  if(!dest)dest='index.html';else if(dest.endsWith('/'))dest+='index.html';
  if(/\.(css|js)$/.test(dest)||dest.startsWith('assets/'))continue;
  const hash=href.includes('#')?href.split('#')[1]:'';
  if(!docs[dest]||hash&&!docs[dest].includes('id="'+hash+'"'))missing.push({p,href});else links++;
 }
}
let main=fs.readFileSync(path.join(__dirname,'runtime.js'),'utf8');
main+='\nif("IntersectionObserver" in window){const v2Observer=new IntersectionObserver(es=>es.forEach(e=>e.target.querySelectorAll(".flow,.blink").forEach(n=>n.style.animationPlayState=e.isIntersecting?"running":"paused")));document.querySelectorAll(".v2-art").forEach(el=>v2Observer.observe(el));}\n';
new Function(main);
for(const [p,h] of Object.entries(docs)){const target=path.join(out,p);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,h)}
fs.writeFileSync(path.join(out,'main.js'),main);
fs.mkdirSync(path.join(out,'assets'),{recursive:true});
// V2 uses a static hero photograph; no WebGL runtime is published.
fs.writeFileSync(path.join(out,'validation.json'),JSON.stringify({pages:routes.length,copyPreserved:true,links,missing,prerender:prep.counts,placeholderCount},null,2));
fs.rmSync(src,{recursive:true,force:true});
for(const file of ['prepare.cjs','runtime.js','home-tf.cjs'])fs.rmSync(path.join(out,file),{force:true});
console.log('[QCloud V2] Placeholders: '+placeholderCount);
console.log('[QCloud V2] Stable first paint: '+JSON.stringify(prep.counts));
console.log('[QCloud V2] '+routes.length+' routes; '+links+' validated links; '+missing.length+' pre-existing unresolved targets');
