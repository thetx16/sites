'use strict';
// Briefing Everton, 14/12: V3-only adaptation; V1 and V2 remain historical snapshots.
const {art, qnoc, diagram}=require('./editorial-review.cjs');
const base='/sites-completos/qcloud/v3/';
const section=(id,title,content,variant='')=>`<section class="section qc-backup-section ${variant}" id="${id}"><div class="shell"><div class="section-heading"><h2>${title}</h2></div>${content}</div></section>`;
const items=(entries)=>entries.map(([heading,copy])=>`<li><h3>${heading}</h3><p>${copy}</p></li>`).join('');
const extract=(html,id)=>{
 const block=html.match(new RegExp(`<section\\b[^>]*id="${id}"[^>]*>[\\s\\S]*?<\\/section>`));
 if(!block)throw Error('Backup source section missing: '+id);
 return block[0];
};
module.exports=function backupEditorial(html,arrow){
 const hero=html.match(/<main\b[^>]*>\s*(<section class="hero">[\s\S]*?<\/section>)/)?.[1];
 if(!hero)throw Error('Backup V12 hero missing');
 const revisedHero=hero.replace(/<h1>[\s\S]*?<\/h1>/,'<h1>Backup em nuvem para empresas, com acompanhamento especializado</h1>')
  .replace('Sem cobrança pelo tráfego de entrada e saída','Restauração mediante chamado')
  .replace(/(<div class="hero-copy">[\s\S]*?<\/h1>)<p>[\s\S]*?<\/p>/,'$1<p>Proteja os dados da sua empresa com rotinas acompanhadas pelo QNOC 24x7 e armazenamento em data centers no Brasil.</p>');
 const cta=(label,href='#contato')=>`<a class="button" href="${href}">${label}${arrow()}</a>`;
 const proposal=section('proposta-de-valor','Proteção de dados para a continuidade da sua operação',`<div class="qc-backup-split"><div><p>Com o Backup Gerenciado, a QCloud define a política de backup com sua equipe, acompanha as rotinas e realiza a restauração mediante chamado.</p><p>Se você já opera seu próprio backup, o Bucket S3 QCloud oferece armazenamento compatível com S3, sem cobrança pelo tráfego de entrada e saída de dados.</p>${cta('Avaliar meu backup')}</div>${art('backup',false)}</div>`,'section-soft');
 const journey=section('quem-acompanha-o-seu-backup','Especialistas acompanham seu backup em cinco momentos',`<div class="qc-backup-split qc-backup-journey"><div>${qnoc('monitor','')}<p class="qc-backup-caption">Imagem ilustrativa do acompanhamento pelo QNOC.</p><p>O QNOC é o centro de monitoramento da Quality Technology, com equipe interna acompanhando as rotinas 24 horas por dia.</p></div><ol class="qc-backup-timeline">${items([
 ['Planejamos','Definimos os dados a proteger, a frequência das cópias e a retenção conforme a necessidade da operação.'],
 ['Configuramos','Configuramos as rotinas de acordo com a política definida com sua equipe.'],
 ['Acompanhamos','O QNOC monitora as execuções e os alertas 24x7.'],
 ['Atuamos','Em caso de falha, a equipe trata a ocorrência e reexecuta o backup conforme o procedimento acordado.'],
 ['Apoiamos a recuperação','Mediante chamado, identificamos a cópia disponível e fazemos a restauração conforme a solução contratada.']
 ])}</ol></div>`,'v2-dark');
 const protection=section('capacidades-de-protecao','Camadas de proteção para recuperar seus dados',`<div class="qc-backup-protection"><div class="qc-backup-protection-intro"><p>A política de backup é dimensionada para o ambiente, a criticidade dos dados e as necessidades da empresa.</p><div class="qc-backup-flow" aria-label="Fluxo de proteção"><span>Ambiente de origem</span><span>Cópia de segurança</span><span>Recuperação</span></div></div><ul class="qc-backup-capabilities">${items([
 ['Frequência e retenção','Cópias e prazos definidos de acordo com a política de backup.'],
 ['Cópia externa','Dados armazenados em data centers no Brasil, fora do ambiente principal.'],
 ['Imutabilidade','Opção de cópias protegidas contra alteração e exclusão durante o período configurado.'],
 ['Recuperação','Restauração de dados, ambientes, arquivos ou pastas conforme a solução.']
 ])}</ul></div>`);
 const portal=section('portal','Acompanhe seu ambiente pelo Portal QCloud',`<div class="qc-backup-split"><div><p>O backup contratado aparece no Portal QCloud, ao lado das máquinas virtuais. O Portal complementa o acompanhamento especializado do QNOC.</p>${cta('Conhecer o Portal QCloud',base+'portal-qcloud/')}</div>${diagram('portal')}</div>`,'v2-dark');
 const comparison=section('duas-formas-de-usar-o-backup-qcloud','Escolha a proteção que faz sentido para sua empresa',`<div class="qc-backup-options"><article class="qc-backup-option qc-backup-managed"><p class="qc-backup-label">Operação especializada</p><h3>Backup Gerenciado QCloud</h3><p>Para empresas que precisam da QCloud operando as rotinas de backup.</p><ul>${items([['Política','Frequência e retenção definidas com você.'],['Monitoramento','Execuções e alertas acompanhados 24x7 pelo QNOC.'],['Restauração','Realizada pela QCloud, mediante chamado.'],['Imutabilidade','Opção conforme a solução contratada.']])}</ul>${cta('Quero o Backup Gerenciado')}</article><article class="qc-backup-option"><p class="qc-backup-label">A sua equipe administra</p><h3>Bucket S3 QCloud</h3><p>Armazenamento de objetos compatível com S3 para dados e cópias de backup.</p><ul>${items([['Operação','Sua equipe administra as rotinas com sua própria ferramenta, conforme compatibilidade.'],['Capacidade','Cresce com o uso.'],['Tráfego','Sem cobrança pelo tráfego de entrada e saída.']])}</ul>${cta('Quero o Bucket S3')}</article></div><p class="qc-backup-option-note">O Bucket S3 também pode compor a estratégia de Backup Gerenciado, conforme o projeto.</p>`,'section-soft');
 let proof=extract(html,'o-que-nossos-clientes-dizem-sobre-a-qcloud').replace('<p>Na Sabó, a operação de backup é gerenciada pela QCloud.</p>','<p>Clientes compartilham suas experiências com o ambiente e o atendimento da QCloud.</p>');
 const environments=section('ambientes','Proteja os dados onde sua empresa opera',`<div class="qc-backup-environments"><article><h3>Ambientes na QCloud</h3><p>Inclua a proteção dos dados no planejamento da sua nuvem privada.</p></article><article><h3>Servidores na empresa</h3><p>Uma cópia em nuvem complementa a estratégia local. A equipe avalia seu ambiente e os requisitos de proteção.</p></article><article><h3>Outros ambientes em nuvem</h3><p>Converse com um especialista para avaliar a compatibilidade e a estratégia de backup.</p></article></div>`);
 let faq=extract(html,'perguntas-frequentes-sobre-backup-em-nuvem').replace(/<details>[\s\S]*?<\/details>/g,block=>block.includes('copy-review')?'':block.replace(' A proteção antimalware também pode ser incluída, conforme a solução contratada.',''));
 faq=faq.replace('</details></div></div></section>','</details><details><summary>Há cobrança pelo tráfego de dados?</summary><p>Não há cobrança pelo tráfego de entrada e saída de dados. Outras condições são definidas na proposta.</p></details></div></div></section>');
 let contact=extract(html,'contato').replace('Conte como é o backup hoje e quanto você precisa guardar.','Conte como é o backup hoje.')
  .replace('Um especialista da QCloud analisa o cenário e indica a combinação entre Backup Gerenciado e Bucket S3.','Um especialista da QCloud analisa o cenário e orienta a sua escolha.')
  .replace(/<ul class="check-grid[\s\S]*?<\/ul>/,`<div class="qc-backup-contact-links"><a href="tel:+551121720200">Telefone comercial: (11) 2172-0200</a><a href="https://api.whatsapp.com/send?phone=551121720200">WhatsApp comercial: (11) 2172-0200</a></div>`)
  .replace('Etapa 1 de 9','Etapa 1 de 8').replace('<option>Ainda não sei</option></select></label></div><div class="qc-wizard-step" data-step="8" hidden>','<option>Quero orientação</option></select></label></div><div class="qc-wizard-step" data-step="8" hidden>')
  .replace(/<div class="qc-wizard-step" data-step="8" hidden>[\s\S]*?<\/div>(?=<div class="qc-wizard-step" data-step="9")/,'')
  .replace('data-step="9"','data-step="8"')
  .replace('Ferramenta de backup que você usa (opcional)<input name="Ferramenta de backup que você usa (opcional)" type="text">','Conte mais sobre seu ambiente (opcional)<textarea name="Conte mais sobre seu ambiente (opcional)" rows="3"></textarea>')
  .replace('<option>Ainda não sei</option>','<option>Quero orientação</option>');
 if((contact.match(/class="qc-wizard-step"/g)||[]).length!==8)throw Error('Backup form fields');
 return html.replace(/<title>[\s\S]*?<\/title>/,'<title>Backup em nuvem para empresas | Backup Gerenciado e Bucket S3 | QCloud</title>')
  .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Proteja os dados da sua empresa com Backup Gerenciado QCloud, acompanhamento do QNOC 24x7 e Bucket S3 em data centers no Brasil, sem cobrança por tráfego.">')
  .replace(/(<body class="[^"]*)"/,'$1 qc-backup-page"')
  .replace(/(<main\b[^>]*>)[\s\S]*?<\/main>/,(_,open)=>open+revisedHero+proposal+journey+protection+portal+comparison+environments+proof+faq+contact+'</main>')
  .replace(/<span class="copy-review footer-pending">Suporte 24x7: QNOC pelo 0800 nacional\s*<\/span>/,'')
  .replace('</head>',`<link rel="stylesheet" href="${base}backup-editorial.css?v=13"></head>`);
};
