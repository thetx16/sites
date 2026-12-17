'use strict';
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2],assets=path.join(out,'assets','opening');
const css=fs.readFileSync(path.join(assets,'opening.css'),'utf8'),logo=fs.readFileSync(path.join(assets,'logo.svg'),'utf8');
const paths=[...logo.matchAll(/<path\b[^>]*\/>/g)].map(m=>m[0]).join('');
if(!paths)throw Error('Missing approved vector');
const boot="<script>(function(){try{var q=new URLSearchParams(location.search).get('intro'),r=document.documentElement,n=performance.getEntriesByType('navigation')[0];if(q==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches||(!q&&(location.hash||n&&n.type==='back_forward')))return;r.dataset.qcOpening=q==='draw'||q==='particles'?q:'';r.classList.add('qc-opening-active');setTimeout(function(){r.classList.remove('qc-opening-active');var e=document.getElementById('qc-opening');if(e&&!e.classList.contains('qco-exit'))e.remove()},4400)}catch(e){}})();</script>";
for(const [file,mode] of [['index.html','draw'],['v2/index.html','particles']]){
 const dest=path.join(out,file);let html=fs.readFileSync(dest,'utf8');
 if(html.includes('id="qc-opening"')||!/<body\b[^>]*>/.test(html)||!html.includes('</head>'))throw Error('Unexpected intro insertion: '+file);
 const markup='<div id="qc-opening" data-mode="'+mode+'" role="region" aria-label="Abertura QCloud"><div class="qco-grid" aria-hidden="true"></div><div class="qco-horizon" aria-hidden="true"></div><div class="qco-mark" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 1901"><g class="qco-fill">'+paths+'</g><g class="qco-outline"></g></svg></div><canvas class="qco-particles" aria-hidden="true"></canvas><div class="qco-sweep" aria-hidden="true"></div><button type="button" class="qco-skip">Pular abertura</button></div>';
 html=html.replace('</head>','<style id="qc-opening-style">'+css+'</style>'+boot+'<script defer src="/sites-completos/qcloud/assets/opening/opening.js?v=1"></script></head>').replace(/<body\b[^>]*>/,m=>m+markup);
 fs.writeFileSync(dest,html);
 console.log('[QCloud opening] '+file+' / '+mode);
}
