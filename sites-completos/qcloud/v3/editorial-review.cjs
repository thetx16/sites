'use strict';

// Editorial V10: explanatory diagrams drawn from existing copy, without live UI or metrics.
const diagrams = {
  cloud: { title:'Ambiente cloud dimensionado', type:'hub', nodes:['Ambiente sob medida','Portal de gestão','Equipe QNOC'] },
  environment: { title:'Recursos da operação', type:'stack', nodes:['Processamento','Memória','Armazenamento','Rede'] },
  portal: { title:'Gestão do ambiente', type:'hub', nodes:['Servidores','Recursos do pool','Monitoramento','Operações'] },
  backup: { title:'Proteção de dados', type:'branch', nodes:['Backup Gerenciado','Bucket S3'] },
  files: { title:'Servidor de arquivos', type:'branch', nodes:['Equipe','Permissões por pasta','Arquivos compartilhados'] },
  migration: { title:'Caminho para a QCloud', type:'sequence', nodes:['Análise','Proposta','Testes','Virada'] },
  waf: { title:'Tráfego de aplicações', type:'sequence', nodes:['Internet','WAF Gerenciado','Aplicações e APIs'] },
  vps: { title:'VPS Gerenciada', type:'stack', nodes:['Servidor dimensionado','Sistema e aplicação','Acompanhamento técnico'] },
  partners: { title:'Programa de parceiros', type:'branch', nodes:['Integradores de TI','Software houses e SaaS'] },
  integrators: { title:'Parceria QCloud', type:'sequence', nodes:['Dimensionamento','Proposta','Entrega'] },
  software: { title:'Ambiente para sua aplicação', type:'sequence', nodes:['Requisitos','Homologação','Template','Produção'] }
};
const routeDiagrams = {
  'cloud-privada/index.html':'cloud','backup-qcloud/index.html':'backup',
  'servidor-de-arquivos/index.html':'files','migracao-cloud/index.html':'migration',
  'waf-gerenciado/index.html':'waf','vps-gerenciada/index.html':'vps',
  'portal-qcloud/index.html':'portal','parceiros/index.html':'partners',
  'parceiros/integradores/index.html':'integrators','parceiros/software-saas/index.html':'software',
  'lp/software-houses/index.html':'software'
};
const marks = {
  cloud:'<path d="M5 16h13a4 4 0 0 0 0-8 6 6 0 0 0-11-1A5 5 0 0 0 5 16Z"/>',
  environment:'<path d="M3 5h18v4H3zM3 11h18v4H3zM3 17h18v4H3z"/>',
  portal:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  backup:'<path d="M12 3 3 7v10l9 4 9-4V7zM3 7l9 4 9-4M12 11v10"/>',
  files:'<path d="M3 6h7l2 3h9v11H3z"/>',
  migration:'<path d="M3 7h17m-5-5 5 5-5 5M21 17H4m5-5-5 5 5 5"/>',
  waf:'<path d="M12 3 4 6v6c0 4 4 7 8 9 4-2 8-5 8-9V6zM8 12l3 3 5-6"/>',
  vps:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h8M8 17h4"/>',
  partners:'<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2 20v-3a5 5 0 0 1 10 0v3m0 0v-3a5 5 0 0 1 10 0v3"/>',
  integrators:'<path d="M3 12h18M12 3v18"/><circle cx="12" cy="12" r="7"/>',
  software:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10l-3 3 3 3m8-6 3 3-3 3"/>'
};
const icon = key=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+marks[key]+'</svg>';
const nodeIcons={
 cloud:['environment','portal','partners'],environment:['vps','environment','backup','integrators'],
 portal:['vps','environment','waf','migration'],backup:['backup','files'],files:['partners','waf','files'],
 migration:['portal','environment','waf','migration'],waf:['integrators','waf','software'],
 vps:['environment','software','partners'],partners:['integrators','software'],
 integrators:['environment','files','migration'],software:['files','waf','software','migration']
};
function diagram(key){
 const item=diagrams[key];
 return '<figure class="qc-concept qc-concept-'+item.type+' qc-concept-'+key+'"><div class="qc-concept-top">'+icon(key)+'<strong>'+item.title+'</strong></div><div class="qc-concept-nodes">'+item.nodes.map((n,i)=>'<div class="qc-concept-node"><i aria-hidden="true">'+icon(nodeIcons[key][i])+'</i><span>'+n+'</span></div>').join('')+'</div><figcaption>Esquema conceitual</figcaption></figure>';
}

// V11: provisional generated art (no racks, no software UI, no identifiable people) hosted outside the repo.
// Portal keeps the conceptual diagram until real, authorized captures arrive.
const IMG='https://d434b1f8.kloh-relatorios.pages.dev/qcloud-imagens/v11/';
const visuals={
 cloud:['ambiente-cloud','Módulos sob medida encaixados, representando um ambiente cloud dimensionado para a empresa'],
 environment:['ambiente-recursos','Camadas de recursos com tamanhos diferentes, dimensionadas para a operação'],
 backup:['backup','Cópia protegida de dados ao lado do original, representando backup recuperável'],
 files:['arquivos','Pastas organizadas e compartilhadas, representando o servidor de arquivos da equipe'],
 migration:['migracao','Módulos saindo de uma estrutura antiga para um ambiente organizado, representando a migração'],
 waf:['waf','Tráfego filtrado por uma camada de proteção, com acessos indevidos desviados'],
 vps:['vps','Servidor dedicado e calibrado, representando a VPS gerenciada'],
 partners:['parceiros','Duas estruturas encaixadas, representando a parceria'],
 integrators:['integradores','Módulo central conectado a ambientes de clientes, representando o canal de integradores'],
 software:['software','Template homologado replicado em novas instâncias para cada cliente']
};
const qnocShots={
 monitor:['qnoc-monitoramento','Especialista do QNOC acompanhando o ambiente em monitores, visto de costas'],
 service:['qnoc-atendimento','Especialistas do QNOC em atendimento, com headset e anotações, sem rostos visíveis']
};
const img=(file,alt,eager)=>'<img src="'+IMG+file+'.webp" alt="'+alt+'" width="1536" height="1024" '+(eager?'fetchpriority="high"':'loading="lazy"')+' decoding="async">';
function visual(key,eager){const v=visuals[key];return '<figure class="qc-visual qc-visual-'+key+'">'+img(v[0],v[1],eager)+'</figure>';}
function art(key,eager){return visuals[key]?visual(key,eager):diagram(key);}
function qnoc(which,cls){const s=qnocShots[which];return '<figure class="qc-visual qc-qnoc-shot '+(cls||'')+'">'+img(s[0],s[1],false)+'</figure>';}
const teamSections={
 'cloud-privada/index.html':['quem-esta-por-tras-da-qcloud','monitor'],
 'backup-qcloud/index.html':['quem-acompanha-o-seu-backup','monitor'],
 'servidor-de-arquivos/index.html':['quem-acompanha-o-ambiente','service'],
 'portal-qcloud/index.html':['o-portal-e-a-equipe-trabalham-juntos','service']
};
// Product sections are moved as whole blocks, preserving technical copy, IDs and links.
const priority = {
 'cloud-privada/index.html':['a-capacidade-que-voce-contrata-fica-reservada-para-voce','e-assim-que-a-sua-equipe-administra-a-qcloud','quem-esta-por-tras-da-qcloud','o-que-e-a-qcloud-em-resumo','quais-sistemas-voce-pode-levar-para-a-qcloud','arquitetura','empresas-que-confiam-na-qcloud'],
 'backup-qcloud/index.html':['duas-formas-de-usar-o-backup-qcloud','como-funciona-o-backup-gerenciado','quem-acompanha-o-seu-backup','qual-escolher','quatro-perguntas-que-mostram-se-o-seu-backup-voltaria-hoje'],
 'servidor-de-arquivos/index.html':['como-funciona-a-mudanca','o-que-entra','quem-acompanha-o-ambiente','servidor-de-arquivos-qcloud-em-resumo','quando-faz-sentido'],
 'migracao-cloud/index.html':['como-a-migracao-acontece','de-onde-vem-o-seu-ambiente','o-que-entra-na-analise-do-seu-ambiente'],
 'waf-gerenciado/index.html':['como-acontece-a-implantacao','quem-cuida-do-que','waf-gerenciado-em-resumo','tres-controles-diferentes-cada-um-com-o-seu-papel'],
 'vps-gerenciada/index.html':['para-que-serve','o-que-esta-incluido-no-gerenciamento','vps-ou-pool-de-recursos','vps-de-prateleira-ou-vps-gerenciada'],
 'portal-qcloud/index.html':['e-assim-que-a-sua-equipe-administra-a-qcloud','crie-uma-maquina-virtual-em-tres-etapas','o-portal-e-a-equipe-trabalham-juntos','decida-e-aja-com-uma-visao-clara-do-ambiente']
};
function reorder(html, route){
 if(!priority[route])return html;
 return html.replace(/(<main\b[^>]*>)([\s\S]*?)(<\/main>)/,(_,start,body,end)=>{
  const sections=[...body.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)];
  if(sections.length<2)return start+body+end;
  const first=sections[0],rest=sections.slice(1),rank=new Map(priority[route].map((id,i)=>[id,i]));
  const id=m=>m[0].match(/\bid="([^"]+)"/)?.[1];
  const ordered=[...rest].sort((a,b)=>(rank.get(id(a))??999)-(rank.get(id(b))??999));
  return start+body.slice(0,first.index)+first[0]+ordered.map(m=>m[0]).join('')+body.slice(rest.at(-1).index+rest.at(-1)[0].length)+end;
 });
}
function removeOffer(html){
 return html.replace(/<a\b[^>]*href="[^"]*\/firewall-gerenciado\/?[^"]*"[^>]*>[\s\S]*?<\/a>/gi,'');
}
function reduceHeroDensity(html, route){
 let detail='';
 html=html.replace(/(<div class="hero-copy">)([\s\S]*?)(<div class="hero-actions">)/,(_,open,copy,actions)=>{
  const ps=[...copy.matchAll(/<p(?:\s[^>]*)?>[\s\S]*?<\/p>/g)];
  if(!ps.length)return open+copy+actions;
  const useSecond=['waf-gerenciado/index.html','vps-gerenciada/index.html','parceiros/software-saas/index.html','lp/software-houses/index.html'].includes(route)&&ps.length>1;
  const lead=ps[useSecond?1:0][0];
  const contents=lead.replace(/^<p[^>]*>|<\/p>$/g,'');
  const split=contents.indexOf('. ');
  const primary=split===-1 ? contents : contents.slice(0,split+1);
  const remaining=split===-1 ? '' : '<p>'+contents.slice(split+2)+'</p>';
  detail=ps.map((m,i)=>i===(useSecond?1:0)?remaining:m[0]).filter(Boolean).join('');
  return open+copy.replace(/<p(?:\s[^>]*)?>[\s\S]*?<\/p>/g,'')+'<p>'+primary+'</p>'+actions;
 });
 if(detail)html=html.replace(/(<main\b[^>]*>[\s\S]*?<\/section>)/,'$1<div class="qc-hero-context"><div class="shell">'+detail+'</div></div>');
 return html;
}
function product(html,route){
 const key=routeDiagrams[route];
 if(!key)return html;
 html=html.replace(/<div class="hero-media">[\s\S]*?<\/div>(?=<\/div>(?:<div class="shell stats">|<\/section>))/,()=>'<div class="hero-media">'+art(key,true)+'</div>');
 const team=teamSections[route];
 if(team)html=html.replace(new RegExp('(<section\\b[^>]*id="'+team[0]+'"[^>]*><div class="shell"><div class="section-heading">[\\s\\S]*?<\\/div>)'),(m)=>m+qnoc(team[1],'qc-team-band'));
 // Allow the actual portal screenshot only in its dedicated explanatory section.
 html=reorder(html,route);
 html=reduceHeroDensity(html,route);
 // Give repeated title/text pairs their own compact reading units.
 html=html.replace(/((?:<h3 class="copy-minor-heading">[\s\S]*?<\/h3>\s*<p(?:\s[^>]*)?>[\s\S]*?<\/p>\s*){2,})/g,block=>'<div class="qc-summary-grid">'+block.replace(/(<h3 class="copy-minor-heading">[\s\S]*?<\/h3>\s*<p(?:\s[^>]*)?>[\s\S]*?<\/p>)/g,'<div class="qc-summary-unit">$1</div>')+'</div>');
 // Mobile comparisons retain table semantics and give each data cell its column caption.
 html=html.replace(/<table class="copy-table">[\s\S]*?<\/table>/g,table=>{
  const first=table.match(/<tr>[\s\S]*?<\/tr>/)?.[0];
  if(!first)return table;
  const heads=[...first.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map(m=>m[1].replace(/<[^>]+>/g,'').replace(/"/g,'&quot;'));
  if(heads.length<3)return table.replace('class="copy-table"','class="copy-table qc-summary-table"');
  return table.replace('class="copy-table"','class="copy-table qc-comparison-table"').replace(/<tr>[\s\S]*?<\/tr>/g,row=>{
   if(row===first)return row;
   let i=1;
   return row.replace(/<td>/g,()=>'<td data-label="'+(heads[i++]||'')+'">');
  });
 });
 return html;
}
module.exports={diagram,art,qnoc,product,removeOffer};
