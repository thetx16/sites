'use strict';
module.exports=function home(h){
 const before=h;
 const norm=s=>s.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/<figure class="qc-image-placeholder[^"]*"[^>]*>[\s\S]*?<\/figure>/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 function section(id,fn){
  const re=new RegExp('<section\\b[^>]*\\bid="'+id+'"[^>]*>[\\s\\S]*?<\\/section>');
  if(!re.test(h))throw Error('Home redesign missing '+id);
  h=h.replace(re,fn);
 }
 section('inicio',s=>{
  const visual=s.match(/<div class="home-architecture v2-hero-visual"[\s\S]*?<div class="arch-nodes">[\s\S]*?<\/div><\/div>/)?.[0];
  if(!visual)throw Error('Home hero visual missing');
  const img=visual.match(/<figure class="v2-hero-photo">[\s\S]*?<\/figure>/)?.[0];
  if(!img)throw Error('Home hero photo missing');
  // Leave the copy in original order; move the photograph into its own full-bleed layer.
  const labels=visual.replace(img,'');
  return s.replace(visual,labels).replace('<div class="shell hero-grid">','<div class="qc-home-hero-media">'+img+'</div><div class="shell hero-grid">');
 });
 section('ambiente',s=>{
  const empty=/<figure class="qc-image-placeholder[^"]*"[^>]*>[\s\S]*?<\/figure>/;
  if(!empty.test(s))throw Error('Home environment placeholder missing');
  // Use the existing three benefits as the visual content, not invented art.
  const checks=s.match(/<ul class="home-checks">[\s\S]*?<\/ul>/)?.[0];
  if(!checks)throw Error('Home environment benefits missing');
  // Keep order and move the features into a single-column editorial block.
  return s.replace(empty,'').replace('class="home-split"','class="home-split qc-env-layout"').replace(checks,checks.replace('class="home-checks"','class="home-checks qc-env-features"'));
 });
 section('portal',s=>s.replace('<figure class="tf-portal-frame">','<figure class="tf-portal-frame qc-portal-preview">').replace('</figure>','<button class="qc-preview-expand" type="button" aria-label="Ampliar captura do Portal QCloud"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/></svg></button></figure>'));
 section('solucoes',s=>s.replace(/<figure class="qc-image-placeholder[^"]*"[^>]*>[\s\S]*?<\/figure>/g,''));
 // Existing copy and all destination links are untouched; only provisional image labels disappear.
 if(norm(h)!==norm(before))throw Error('TF home copy changed');
 return h.replace('</head>','<link rel="stylesheet" href="/sites-completos/qcloud/v2/home-tf.css?v=1"><script defer src="/sites-completos/qcloud/v2/home-tf.js?v=1"></script></head>');
};
