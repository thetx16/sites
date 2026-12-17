/* Curadoria QCloud. Aplica somente quando os 14 arquivos WebP estiverem disponíveis. */
const fs=require('node:fs'),path=require('node:path');
const mapping={
  "cloud-privada/index.html": [
    "cloud-privada",
    "Ilustração de servidores e infraestrutura de nuvem privada"
  ],
  "backup-qcloud/index.html": [
    "backup-s3",
    "Ilustração de backup e armazenamento de objetos"
  ],
  "waf-gerenciado/index.html": [
    "waf",
    "Ilustração de proteção de aplicações web"
  ],
  "migracao-cloud/index.html": [
    "migracao",
    "Ilustração da transferência de dados para a nuvem"
  ],
  "servidor-de-arquivos/index.html": [
    "arquivos",
    "Ilustração de armazenamento e compartilhamento de arquivos"
  ],
  "firewall-gerenciado/index.html": [
    "firewall",
    "Ilustração de proteção e conexões de rede"
  ],
  "vps-gerenciada/index.html": [
    "vps",
    "Ilustração de infraestrutura de servidores"
  ],
  "portal-qcloud/index.html": [
    "portal",
    "Ilustração conceitual de painel de gerenciamento cloud"
  ],
  "parceiros/index.html": [
    "parceiros",
    "Ilustração conceitual de colaboração empresarial"
  ],
  "parceiros/integradores/index.html": [
    "integradores",
    "Ilustração de integração de sistemas e infraestrutura"
  ],
  "parceiros/software-saas/index.html": [
    "software-saas",
    "Ilustração de desenvolvimento de aplicações em nuvem"
  ],
  "lp/software-houses/index.html": [
    "software-houses",
    "Ilustração de implantação de ambientes a partir de modelos"
  ]
};
const base='/sites-completos/qcloud/assets/img/curadoria/';
const names=[...Object.values(mapping).map(x=>x[0]),'home-ambiente','home-portal'];
const compact=new Set(['integradores','software-saas','software-houses','home-portal']);
function img(name,alt,lazy=false){
 const [w,h]=compact.has(name)?[500,244]:[1279,720];
 return '<img src="'+base+name+'.webp" alt="'+alt+'" width="'+w+'" height="'+h+'" decoding="async"'+(lazy?' loading="lazy"':' fetchpriority="high"')+'>';
}
function replaceOne(html,re,fn,label){
 const hits=[...html.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))];
 if(hits.length!==1)throw Error(label+': esperado 1 elemento, encontrados '+hits.length);
 return html.replace(re,fn);
}
function transformPage(html,route){
 if(route==='index.html'){
  html=replaceOne(html,/<div class="home-architecture" role="img" aria-label="Composição ilustrativa de arquitetura cloud"><div class="cloud-symbol">QCloud<\/div><div class="art-connect"><\/div><div class="arch-nodes"><span>Sistemas<\/span><span>Aplicações<\/span><span>Operação<\/span><\/div><\/div>/,
   ()=>'<figure class="qc-curated qc-curated-architecture">'+img('home-ambiente','Ilustração conceitual de infraestrutura em data center',true)+'<figcaption><strong>QCloud</strong><div class="qc-curated-labels"><span>Sistemas</span><span>Aplicações</span><span>Operação</span></div><small>Ilustração conceitual</small></figcaption></figure>','Home ambiente');
  html=replaceOne(html,/<figure class="tf-portal-frame">[\s\S]*?<\/figure>/,()=>'<figure class="tf-portal-frame qc-curated">'+img('home-portal','Ilustração conceitual de gerenciamento de recursos cloud',true)+'<figcaption>Ilustração conceitual</figcaption></figure>','Home Portal');
  return html;
 }
 const info=mapping[route];if(!info)return html;
 return replaceOne(html,/<div class="hero-media">(?:<img\b[^>]*>(?:<span class="media-caption">[\s\S]*?<\/span>)?|<div class="abstract-art" aria-hidden="true"><span><\/span><span><\/span><span><\/span><\/div>)<\/div>/,
 ()=>'<div class="hero-media qc-curated-media">'+img(...info)+'<span class="qc-curated-caption">Ilustração conceitual</span></div>',route);
}
const css=`
/* Curadoria QCloud: composição sem cortes e imagens independentes. */
body.copy-page .hero:not(.home-block) .hero-media.qc-curated-media{display:grid;align-content:center;gap:8px;min-width:0;min-height:0}
body.copy-page .hero:not(.home-block) .hero-media.qc-curated-media>img{width:100%;height:auto;aspect-ratio:auto;object-fit:contain;display:block;border-radius:16px;max-width:100%}
.qc-curated-caption,.qc-curated figcaption{font:500 .73rem/1.4 Arial,sans-serif;text-align:center;color:inherit;opacity:.8}
.qc-curated-caption{display:block;color:#b9c9d0}
.tf-qcloud-home .qc-curated{margin:0;min-width:0;width:100%;border-radius:16px;overflow:hidden;background:#0d1922;border:1px solid #30414a;box-shadow:0 26px 64px -30px #0b424b70}
.tf-qcloud-home .qc-curated>img{display:block;width:100%;height:auto;object-fit:contain}
.tf-qcloud-home .qc-curated figcaption{display:grid;gap:9px;padding:12px 16px;color:#cde7ee;opacity:1}
.tf-qcloud-home .qc-curated figcaption strong{font:700 1.15rem/1.3 "Exo 2",Arial,sans-serif;color:#02ddfe}
.qc-curated-labels{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.qc-curated-labels span{padding:9px 4px;border:1px solid #34515d;background:#18252d;border-radius:8px;font-size:.8rem;overflow-wrap:anywhere}
@media(max-width:650px){.qc-curated-labels{gap:5px}.qc-curated-labels span{font-size:.72rem}}
`;
function run(out){
 const missing=names.filter(n=>!fs.existsSync(path.join(out,'assets/img/curadoria',n+'.webp')));
 if(missing.length){console.log('[QCloud] Curadoria aguardando arquivos: '+missing.join(', '));return false;}
 const routes=['index.html',...Object.keys(mapping)];
 const changed=routes.map(r=>{const p=path.join(out,r),original=fs.readFileSync(p,'utf8');return [p,transformPage(original,r)];});
 const cssPath=path.join(out,'style.css'),oldCss=fs.readFileSync(cssPath,'utf8');
 for(const [p,s] of changed)fs.writeFileSync(p,s.replace(/(style\.css)(?:\?v=[^"]*)?"/g,'$1?v=curadoria-1"'));
 fs.writeFileSync(cssPath,oldCss+'\n'+css);
 console.log('[QCloud] Curadoria aplicada: '+names.length+' imagens distintas em '+routes.length+' páginas.');return true;
}
if(require.main===module)run(process.argv[2]||'portfolio/qcloud');
module.exports={mapping,names,transformPage,run};
