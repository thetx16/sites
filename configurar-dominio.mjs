// Node 18+: node configurar-dominio.mjs https://dominio-final.com.br/
import {readFileSync,writeFileSync} from 'node:fs';
const input=process.argv[2];if(!input)throw new Error('Informe a URL definitiva HTTPS.');
const url=new URL(input);if(url.protocol!=='https:'||url.search||url.hash||url.username||url.password)throw new Error('Use HTTPS sem parâmetros ou fragmentos.');
url.pathname=url.pathname.replace(/\/index\.html$/,'/').replace(/\/?$/,'/');
const base=url.href,esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const image=new URL('assets/romano-hero-v420-desktop.jpg',base).href;
let html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
html=html.replace(/<!-- SEO-DOMINIO:INICIO -->[\s\S]*?<!-- SEO-DOMINIO:FIM -->/g,'');
const tags='<!-- SEO-DOMINIO:INICIO --><link rel="canonical" href="'+esc(base)+'"><meta property="og:url" content="'+esc(base)+'"><meta property="og:image" content="'+esc(image)+'"><meta property="og:image:width" content="1920"><meta property="og:image:height" content="800"><meta property="og:image:alt" content="Retrato do especialista Romano Odontologia"><meta name="twitter:image" content="'+esc(image)+'"><!-- SEO-DOMINIO:FIM -->';
html=html.replace('</head>',tags+'</head>');
html=html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(_,a,b,c)=>{const d=JSON.parse(b);d['@graph'][0].url=base;d['@graph'][1].url=base;d['@graph'][1].image=image;d['@graph'][1].logo=new URL('assets/logo.webp',base).href;return a+JSON.stringify(d).replace(/</g,'\\u003c')+c});
writeFileSync(new URL('./index.html',import.meta.url),html);
writeFileSync(new URL('./sitemap.xml',import.meta.url),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+esc(base)+'</loc></url></urlset>\n');
writeFileSync(new URL('./robots.txt',import.meta.url),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',base).href+'\n');
console.log('SEO configurado: '+base+' — se a LP for subpasta, adicione a linha Sitemap ao robots.txt da raiz.');
