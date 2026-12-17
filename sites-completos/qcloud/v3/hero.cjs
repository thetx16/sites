'use strict';
// Build the Enterprise milestone from the already-generated V2 home. All later sections remain intact.
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2],base='/sites-completos/qcloud/',v2=base+'v2/',v3=base+'v3/';
const target=path.join(out,'v3');
const src=fs.readFileSync(path.join(out,'v2','index.html'),'utf8');
const oldHero=src.match(/<section\b[^>]*\bid="inicio"[^>]*>[\s\S]*?<\/section>/)?.[0];
if(!oldHero)throw Error('Enterprise: missing generated hero');
const exact=(re,label)=>{const m=oldHero.match(re);if(!m)throw Error('Enterprise: missing '+label);return m[0]};
const kicker=exact(/<span class="kicker">[\s\S]*?<\/span>/,'kicker');
const title=exact(/<h1\b[^>]*>[\s\S]*?<\/h1>/,'title').replace('Cloud privada para operações críticas','<span class="qc-title-line">Cloud</span> <span class="qc-title-line">privada para</span> <span class="qc-title-line qc-title-accent">operações</span> <span class="qc-title-line qc-title-accent">críticas</span>');
const description=exact(/<p>A QCloud é[\s\S]*?<\/p>/,'description');
const featureTitle=exact(/<p class="copy-differentials">[\s\S]*?<\/p>/,'features heading');
const features=exact(/<ul class="home-checks[^>]*>[\s\S]*?<\/ul>/,'features');
const actions=exact(/<div class="hero-actions">[\s\S]*?<\/div>/,'CTA');
const asset=(name)=>v3+'assets/'+name;
for(const file of ['hero-corredor.webp','logo-horizontal.webp'])if(!fs.existsSync(path.join(target,'assets',file)))throw Error('Enterprise missing asset '+file);
const hero='<section class="hero home-block qc-enterprise-hero" id="inicio"><div class="qc-enterprise-scene"><div class="qc-enterprise-frame"><div class="qc-enterprise-art" aria-hidden="true"><picture><img src="'+asset('hero-corredor.webp')+'" alt="" width="1945" height="809" fetchpriority="high" decoding="async"></picture></div><div class="shell qc-enterprise-hero-inner"><div class="hero-copy qc-enterprise-main">'+kicker+title+'<div class="qc-enterprise-base">'+description+actions+'</div></div><span class="qc-enterprise-illustrative" aria-hidden="true">Imagem ilustrativa</span></div></div><div class="qc-enterprise-differentials">'+featureTitle+features+'</div></div></section>';
let html=src.replace(oldHero,hero).replace(/(<body class="[^"]*)"/,'$1 qc-enterprise"');
if(!html.includes('qc-enterprise"'))throw Error('Enterprise body class absent');
html=html.replace(/(<a class="brand"[^>]*>)<img\b[^>]*>(<\/a>)/,(_,a,z)=>a+'<img src="'+asset('logo-horizontal.webp')+'" alt="QCloud" width="800" height="213">'+z);
html=html.replace(/href="\/sites-completos\/qcloud\/v2\/"/g,'href="'+v3+'"');
html=html.replace('</head>','<link rel="stylesheet" href="'+v3+'hero.css?v=5"><script defer src="'+v3+'hero-motion.js?v=4"></script></head>');
// The entire source below the hero must remain byte-identical; only home-link targets are adjusted.
const tail=x=>x.slice(x.indexOf('</section>',x.indexOf('id="inicio"'))+10).replace(/href="\/sites-completos\/qcloud\/v[23]\/"/g,'href="home"');
if(tail(src)!==tail(html))throw Error('Enterprise changed content outside hero');
fs.writeFileSync(path.join(target,'index.html'),html);
console.log('[QCloud Enterprise] Hero rebuilt with original commercial copy, user-supplied WebP banner and official logo; all sections after Hero unchanged');
