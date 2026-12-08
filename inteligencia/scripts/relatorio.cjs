#!/usr/bin/env node
'use strict';
const fs=require('node:fs'), path=require('node:path');
const root=path.resolve(__dirname,'..'), dir=path.join(root,'projetos');
const today=process.argv[2]||new Date().toISOString().slice(0,10), now=Date.parse(today+'T00:00:00Z');
if(!/^\d{4}-\d{2}-\d{2}$/.test(today)||!Number.isFinite(now))throw Error('Data inválida');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'..','catalogo.json'),'utf8'));
const known=new Set(catalog.references.map(r=>r.id));
const rows=fs.existsSync(dir)?fs.readdirSync(dir).filter(f=>/^p-[a-z0-9]{8,32}\.json$/.test(f)).map(f=>{
 const r=JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'));
 if(r.schemaVersion!==1||f!==r.id+'.json'||!['concluido','publicado'].includes(r.status)||!['estrutural','dinamico','imersivo'].includes(r.nivel)||!Array.isArray(r.referencias)||!Array.isArray(r.padroes)||!Array.isArray(r.assetsTipos)||!/^\d{4}-\d{2}-\d{2}$/.test(r.concluidoEm)||!Number.isFinite(Date.parse(r.concluidoEm+'T00:00:00Z')))throw Error('Registro inválido: '+f);
 if(r.status==='publicado'&&!r.publicadoEm)throw Error('Publicação sem data: '+f);
 return r;
}):[];
function rank(rows,ids){const m=new Map();for(const r of rows)for(const id of new Set(ids(r)))m.set(id,(m.get(id)||0)+1);return [...m].map(([id,projetos])=>({id,projetos})).sort((a,b)=>b.projetos-a.projetos||a.id.localeCompare(b.id))}
const summary=rows=>({totalProjetos:rows.length,referencias:rank(rows,r=>r.referencias.map(x=>x.id)),padroes:rank(rows,r=>r.padroes.map(x=>x.id)),aprovacoesExplicitas:rank(rows,r=>r.padroes.filter(x=>x.aprovacao==='explicita').map(x=>x.id)),niveis:rank(rows,r=>[r.nivel]),assets:rank(rows,r=>r.assetsTipos)});
const recent=rows.filter(r=>{const age=(now-Date.parse(r.concluidoEm+'T00:00:00Z'))/86400000;return age>=0&&age<=90});
const all=summary(rows);
console.log(JSON.stringify({geradoPara:today,criterio:'Cada projeto conta uma vez por item; últimos 90 dias pela conclusão; frequência não mede conversão.',historico:all,recentes90dias:summary(recent),referenciasForaDoCatalogo:all.referencias.filter(x=>!known.has(x.id)).map(x=>x.id)},null,2));
