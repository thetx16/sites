
'use strict';
function createPreparer(source){
 const {shapes,choose,homeSets}=new Function(source.slice(source.indexOf('const shapes={'),source.indexOf('function svg(key)'))+source.slice(source.indexOf('const semantic=['),source.indexOf("for(const list of document.querySelectorAll('main .home-checks"))+';return {shapes,choose,homeSets};')();
 const svg=k=>'<span class="qc-feature-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(shapes[k]||shapes.check)+'</svg></span>';
 const plain=s=>s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
 const counts={features:0,cards:0,forms:0,images:0};
 const addClass=(tag,c)=>tag.includes('class="')?tag.replace(/class="([^"]*)"/,'class="$1 '+c+'"'):tag.replace(/>$/,' class="'+c+'">');
 function page(h,dimensions=()=>null){
  h=h.replace(/<main\b[^>]*>[\s\S]*?<\/main>/g,main=>{
   let section='';
   main=main.replace(/<section\b[^>]*>|<\/section>|<ul\b[^>]*>[\s\S]*?<\/ul>/g,m=>{
    if(m.startsWith('<section')){section=m.match(/\bid="([^"]+)"/)?.[1]||'';return m}
    if(m==='</section>'){section='';return m}
    const opening=m.match(/^<ul\b[^>]*>/)?.[0]||'';
    if(!/\b(?:home-checks|check-grid)\b/.test(opening)||main.includes('class="legal-layout"'))return m;
    let i=0;
    m=m.replace(/(<li\b[^>]*>)([\s\S]*?)<\/li>/g,(_,a,c)=>{
     if(a.includes('qc-feature-item'))return _;
     const key=homeSets[section]?.[i]||choose(plain(c));i++;counts.features++;
     return addClass(a,'qc-feature-item')+svg(key)+'<span class="qc-feature-copy">'+c+'</span></li>';
    });
    return m.replace(opening,addClass(opening,'qc-feature-list'+(section==='inicio'?' qc-feature-compact':section==='previsibilidade'?' qc-feature-benefits':'')));
   });
   main=main.replace(/<article\b[^>]*>[\s\S]*?<\/article>/g,card=>{
    if(!/^<article\b[^>]*class="[^"]*\bcard\b/.test(card)||!card.includes('<div class="card-mark"></div>'))return card;
    const heads=[...card.matchAll(/<h3\b([^>]*)>([\s\S]*?)<\/h3>/g)],h=heads.find(x=>!x[1].includes('copy-minor-heading'))||heads[0];if(!h)return card;
    const location=/^<article[^>]*\bhome-location\b/.test(card);counts.cards++;
    let result=card.replace('<div class="card-mark"></div>','<div class="card-mark qc-card-icon">'+svg(location?'server':choose(plain(h[2])))+'</div>');
    if(location){const match=plain(h[2]).match(/^(.+),\s*(São Paulo|Rio de Janeiro)$/);if(match)result=result.replace(h[0],'<h3'+h[1]+'><span class="qc-location-name">'+match[1]+'</span><span class="qc-location-city">'+svg('pin')+'<span class="qc-location-comma">, </span>'+match[2]+'</span></h3>')}
    return result;
   });
   let forms=0;
   main=main.replace(/<form\b[^>]*>[\s\S]*?<\/form>/g,form=>{
    if(!/^<form\b[^>]*class="[^"]*\bcontact-form\b/.test(form))return form;
    const labels=[...form.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/g)],submit=form.match(/<button\b[^>]*type="submit"[^>]*>[\s\S]*?<\/button>/);
    if(labels.length<2||!submit)return form;
    const start=labels[0].index,end=submit.index+submit[0].length;
    if(form.slice(start,end).replace(/<label\b[^>]*>[\s\S]*?<\/label>/g,'').replace(submit[0],'').trim())throw Error('Unexpected form structure');
    const steps=labels.map((l,i)=>'<div class="qc-wizard-step" data-step="'+(i+1)+'"'+(i?' hidden':'')+'>'+l[0].replace(/<input\b[^>]*type="tel"[^>]*>/g,t=>t.replace(/>$/,(t.includes('inputmode=')?'':' inputmode="tel"')+(t.includes('autocomplete=')?'':' autocomplete="tel"')+'>'))+'</div>').join('');
    const progress='<div class="qc-wizard-progress"><div class="qc-wizard-meta"><span class="qc-wizard-count" aria-live="polite">Etapa 1 de '+labels.length+'</span><span class="qc-wizard-percent">0%</span><span class="qc-wizard-spinner" aria-hidden="true"></span></div><div class="qc-wizard-rail" role="progressbar" aria-label="Progresso do formulário" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="qc-wizard-fill" style="width:0%"></span></div></div>';
    const nav='<div class="qc-wizard-nav"><button type="button" class="qc-wizard-prev" hidden>Voltar</button><button type="button" class="button qc-wizard-next">Continuar</button>'+submit[0].replace(/^<button\b/,'<button hidden')+'</div><p class="qc-wizard-status" role="status"></p>';
    forms++;counts.forms++;
    return (form.slice(0,start)+progress+'<div class="qc-wizard-stage">'+steps+'</div>'+nav+form.slice(end)).replace(/^(<form\b[^>]*class="[^"]*)"/,'$1 qc-wizard"');
   });
   if(forms)main=main.replace(/(<div\b[^>]*class="[^"]*\bcontact-grid\b[^"]*)"/g,'$1 qc-wizard-layout"');
   return main;
  });
  h=h.replace(/<img\b[^>]*>/gi,tag=>{
   if(/\bwidth="\d+"/.test(tag)&&/\bheight="\d+"/.test(tag))return tag;
   const url=tag.match(/\bsrc="([^"]+)"/)?.[1],dim=url&&dimensions(url);
   if(!dim||!dim[0]||!dim[1])return tag;counts.images++;
   return tag.replace(/\s(?:width|height)="[^"]*"/g,'').replace(/>$/,' width="'+dim[0]+'" height="'+dim[1]+'">');
  });
  if(h.includes('class="qc-wizard-step"'))h=h.replace('</head>','<noscript><style>body.qc-v2 .qc-wizard-step[hidden],body.qc-v2 .qc-wizard-nav button[type=submit][hidden]{display:block!important}body.qc-v2 .qc-wizard-progress,body.qc-v2 .qc-wizard-prev,body.qc-v2 .qc-wizard-next,body.qc-v2 .qc-wizard-status{display:none!important}</style></noscript></head>');
  return h;
 }
 return {page,counts};
}
function webpSize(b){
 if(b.length<25||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WEBP')return null;
 for(let p=12;p+8<=b.length;){const type=b.toString('ascii',p,p+4),n=b.readUInt32LE(p+4),o=p+8;if(o+n>b.length)return null;
 if(type==='VP8X'&&n>=10)return [1+b.readUIntLE(o+4,3),1+b.readUIntLE(o+7,3)];
 if(type==='VP8 '&&n>=10&&b[o+3]===157&&b[o+4]===1&&b[o+5]===42)return [b.readUInt16LE(o+6)&16383,b.readUInt16LE(o+8)&16383];
 if(type==='VP8L'&&n>=5&&b[o]===47){const q=b.readUInt32LE(o+1);return [1+(q&16383),1+((q>>>14)&16383)]}p=o+n+(n%2)}
 return null;
}
module.exports={createPreparer,webpSize};
