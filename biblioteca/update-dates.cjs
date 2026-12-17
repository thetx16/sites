// Generate dates for the exact deployed version, never for the library as a whole.
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const catalog = JSON.parse(fs.readFileSync('catalogo.json', 'utf8'));
for(const r of catalog.references){if(/^[a-z0-9_-]+$/i.test(r.id)&&fs.existsSync('biblioteca/miniaturas/'+r.id+'.webp'))r.thumbnail='/miniaturas/'+r.id+'.webp';}
function git(...args) {
  try { return execFileSync('git', args, {encoding:'utf8',stdio:['ignore','pipe','ignore'],timeout:5000}).trim(); }
  catch { return ''; }
}
const head = git('rev-parse','HEAD') || process.env.VERCEL_GIT_COMMIT_SHA || '';
const shallow = git('rev-parse','--is-shallow-repository') !== 'false';
const valid = value => typeof value === 'string' && Number.isFinite(Date.parse(value));
async function update(r) {
  if (!r.path || !/^[a-z0-9/_-]+$/i.test(r.path)) return;
  const baseline = r.updatedAt;
  const tree = git('rev-parse','HEAD:'+r.path);
  if (!shallow) {
    const d = git('log','-1','--format=%cI','HEAD','--',r.path);
    if (valid(d)) {r.updatedAt = d; r.dateVerified = true; return;}
  }
  if (tree && tree === r.updatedTree && valid(baseline)) {
    // Same content as a previously verified snapshot. A later revert may have
    // its own date; prefer an actual path-specific commit when available.
    const d = git('log','-1','--format=%cI','HEAD','--',r.path);
    const sha = git('log','-1','--format=%H','HEAD','--',r.path);
    const shallowFile = git('rev-parse','--git-path','shallow');
    const boundary = shallowFile && fs.existsSync(shallowFile) ? fs.readFileSync(shallowFile,'utf8').split(/\s+/) : [];
    if (valid(d) && sha && !boundary.includes(sha)) {r.updatedAt=d;r.dateVerified=true;return;}
    r.updatedAt=baseline;r.dateVerified=true;return;
  }
  if (/^[a-f0-9]{40}$/i.test(head)) {
    try {
      const url = new URL('https://api.github.com/repos/thetx16/sites/commits');
      url.searchParams.set('sha',head);
      url.searchParams.set('path',r.path);
      url.searchParams.set('per_page','1');
      const response = await fetch(url,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(6000)});
      if(response.ok){const data=await response.json();const d=data[0]?.commit?.committer?.date;if(valid(d)){r.updatedAt=d;r.dateVerified=true;return;}}
    } catch {}
  }
  // Never label an unverified date as the actual latest change.
  r.updatedAt = valid(baseline) ? baseline : null;
  r.dateVerified = false;
}
(async()=>{await Promise.all(catalog.references.map(update));fs.mkdirSync('portfolio',{recursive:true});fs.writeFileSync('portfolio/catalogo.json',JSON.stringify(catalog,null,2)+'\n');console.log('Reference dates:',catalog.references.filter(r=>r.dateVerified).length+'/'+catalog.references.length+' verified');})().catch(e=>{console.error(e);process.exitCode=1});
