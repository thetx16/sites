import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.js';

const dist=path.join(path.dirname(fileURLToPath(import.meta.url)),'dist');
const paths=['/',...pages.map(p=>p.path),'/politica-de-privacidade/'];
const missing=[];
for(const route of new Set(paths)){
  const filename=path.join(dist,route,'index.html');
  if(!fs.existsSync(filename)){missing.push(route);continue}
  const html=fs.readFileSync(filename,'utf8');
  if(!html.includes('<h1>')) missing.push(`${route}: no h1`);
  for(const match of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
    const url=match[1].split('#')[0];
    if(!url) continue;
    const target=path.join(dist,url);
    if(!fs.existsSync(target) && !fs.existsSync(path.join(target,'index.html'))) missing.push(`${route}: ${url}`);
  }
}
if(!fs.existsSync(path.join(dist,'404.html'))) missing.push('/404.html');
if(missing.length){console.error(missing.join('\n'));process.exitCode=1}
else console.log(`Validated ${new Set(paths).size} pages, 404, internal links and assets.`);
