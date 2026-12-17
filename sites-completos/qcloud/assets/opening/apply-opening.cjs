'use strict';
const fs=require('node:fs'),path=require('node:path');
const out=process.argv[2],assets=path.join(out,'assets','opening');
const css=fs.readFileSync(path.join(assets,'opening.css'),'utf8'),logo=fs.readFileSync(path.join(assets,'logo.svg'),'utf8');
const paths=[...logo.matchAll(/<path\b[^>]*\/>/g)].map(m=>m[0]).join('');
if(!paths)throw Error('Missing approved vector');
const boot="<script>(function(){try{var q=new URLSearchParams(location.search).get('intro'),r=document.documentElement,n=performance.getEntriesByType('navigation')[0];if(q==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches||(!q&&(location.hash||n&&n.type==='back_forward')))return;r.dataset.qcOpening=q==='particles'?'particles':(q==='trace'||q==='draw'||q==='morph')?'trace':'';r.classList.add('qc-opening-active');setTimeout(function(){r.classList.remove('qc-opening-active');var e=document.getElementById('qc-opening');if(e&&!e.classList.contains('qco-exit'))e.remove()},5200)}catch(e){}})();</script>";
for(const [file,mode] of [['index.html','trace'],['v2/index.html','trace'],['v3/index.html','trace']]){
 const dest=path.join(out,file);let html=fs.readFileSync(dest,'utf8');
 if(file==='v3/index.html'&&html.includes('id="local-intro"')){console.log('[QCloud opening] V3 approved editorial mask embedded; skip duplicate injection');continue}
 if(html.includes('id="qc-opening"')||!/<body\b[^>]*>/.test(html)||!html.includes('</head>'))throw Error('Unexpected intro insertion: '+file);
 const markup='<div id="qc-opening" data-mode="'+mode+'" role="region" aria-label="Abertura QCloud"><svg class="qco-veil" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none" aria-hidden="true"><defs><radialGradient id="qco-ambient" cx="50%" cy="43%" r="75%"><stop offset="0" stop-color="#103440"/><stop offset=".43" stop-color="#071821"/><stop offset="1" stop-color="#030b11"/></radialGradient><mask id="qco-cloud-window" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%" style="mask-type:luminance"><rect width="100%" height="100%" fill="white"/><g class="qco-aperture" opacity="0"><path fill="black" d="M 548 593 C 548 354 744 163 978 163 C 1217 163 1391 337 1416 565 C 1610 573 1760 730 1760 926 C 1760 1115 1630 1233 1451 1264 L 1353 1221 C 1263 1137 1197 1082 1084 1051 C 962 1018 839 1007 730 921 C 614 829 548 724 548 593 Z"/></g></mask></defs><rect width="100%" height="100%" fill="url(#qco-ambient)" mask="url(#qco-cloud-window)"/></svg><div class="qco-mark" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 1901"><g class="qco-fill">'+paths+'</g><g class="qco-outline"></g></svg></div><canvas class="qco-particles" aria-hidden="true"></canvas><button type="button" class="qco-skip">Pular abertura</button></div>';
 html=html.replace('</head>','<style id="qc-opening-style">'+css+'</style>'+boot+'<script defer src="/sites-completos/qcloud/assets/opening/opening.js?v=4"></script></head>').replace(/<body\b[^>]*>/,m=>m+markup);
 fs.writeFileSync(dest,html);
 console.log('[QCloud opening] '+file+' / '+mode);
}

// Validation aliases redirect to the real Light homepage, preserving the working navigation.
for(const [folder,mode] of [['abertura-03','trace']]){
 const dest=path.join(out,folder);fs.mkdirSync(dest,{recursive:true});
 const url='/sites-completos/qcloud/v2/?intro='+mode;
 fs.writeFileSync(path.join(dest,'index.html'),'<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta http-equiv="refresh" content="0;url='+url+'"><title>QCloud — Validação de abertura</title></head><body><a href="'+url+'">Visualizar abertura</a></body></html>');
}

fs.rmSync(path.join(out,'abertura-04'),{recursive:true,force:true});
