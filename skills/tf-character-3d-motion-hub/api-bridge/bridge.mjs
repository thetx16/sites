// TFBuilder 3D Bridge — Runway Dev API. No dependencies, Node >=22.
// CLI: node bridge.mjs test | plan | submit | status
// Paid submission requires a private approved environment and explicit budget.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const API='https://api.dev.runwayml.com/v1';
const VERSION='2024-11-06';
const TRIPO=['front','left','back','right'];
const HUNYUAN=['front','back','left','right','top','bottom','left_front','right_front'];
export function plan(model, views, quality='solid') {
  if(!['tripo3d_h3_1','hunyuan_3d_3_1_pro'].includes(model)) throw Error('Unsupported multiview model');
  if(!['solid','textured'].includes(quality)) throw Error('Invalid quality');
  const tripo=model==='tripo3d_h3_1', allowed=tripo?TRIPO:HUNYUAN;
  if(!Array.isArray(views)||views.length<2||views.length>allowed.length) throw Error('Need 2+ distinct real views');
  const types=views.map(v=>v.type);
  if(new Set(types).size!==types.length||types[0]!=='front'||types.some(t=>!allowed.includes(t))) throw Error('Invalid view labels');
  if(tripo&&TRIPO.slice(0,types.length).some(t=>!types.includes(t))) throw Error('Tripo requires front,left,back,right without gaps');
  const uris=views.map(v=>v.uri);
  if(new Set(uris).size!==uris.length) throw Error('Duplicate reference images');
  for(const uri of uris){
    if(typeof uri!=='string'||uri.length>5242880) throw Error('Invalid URI');
    if(/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(uri)) continue;
    let u; try{u=new URL(uri)}catch{throw Error('Invalid URI')}
    if(u.protocol!=='https:'||u.username||u.password||u.hash||uri.length>2048) throw Error('Only HTTPS or supported image data URI');
  }
  const textured=quality==='textured';
  // Pricing snapshot 2026-12-15; verify before live use. No retry on POST.
  const credits=tripo?(40+(textured?20:0)):(53+(textured?15:0));
  const body=tripo?{model,referenceImages:views.map(({type,uri})=>({type,uri})),texture:textured,pbr:textured,textureQuality:'detailed',geometryQuality:'detailed'}:
    {model,referenceImages:views.map(({type,uri})=>({type,uri})),generateType:textured?'Normal':'Geometry',enablePbr:textured,faceCount:500000};
  return {body,credits,usd:credits/100};
}
function approved(p,env){
  if(env.TF3D_PRIVATE_APPROVED!=='true'||env.TF3D_ENABLE_PAID!=='true') throw Error('Paid generation disabled');
  if(env.GITHUB_ACTIONS==='true'&&env.GITHUB_RUN_ATTEMPT!=='1') throw Error('Paid rerun forbidden');
  if(!/^\d+$/.test(env.TF3D_MAX_CREDITS||'')||Number(env.TF3D_MAX_CREDITS)<p.credits) throw Error('Budget insufficient');
  if(!env.RUNWAYML_API_SECRET) throw Error('Missing protected API key');
}
export async function submit(p,env,fetcher=fetch){
  // Re-derive canonical plan; callers cannot alter price or append arbitrary fields.
  const canonical=plan(p.body.model,p.body.referenceImages,p.body.model==='tripo3d_h3_1'?(p.body.texture?'textured':'solid'):(p.body.generateType==='Normal'?'textured':'solid'));
  approved(canonical,env);
  const r=await fetcher(API+'/image_to_mesh',{method:'POST',redirect:'error',signal:AbortSignal.timeout(30000),headers:{Authorization:'Bearer '+env.RUNWAYML_API_SECRET,'X-Runway-Version':VERSION,'Content-Type':'application/json'},body:JSON.stringify(canonical.body)});
  if(!r.ok) throw Error('Submission HTTP '+r.status+'; do not retry blindly');
  const j=await r.json();
  if(!/^[0-9a-f-]{36}$/i.test(j.id||'')) throw Error('Task ID unavailable; reconcile provider billing before retry');
  return {id:j.id,estimatedCredits:j.estimatedCost?.credits??null,plannedCredits:canonical.credits};
}
export async function status(id,env,fetcher=fetch){
  if(!/^[0-9a-f-]{36}$/i.test(id)) throw Error('Invalid task ID');
  if(!env.RUNWAYML_API_SECRET) throw Error('Missing protected API key');
  const r=await fetcher(API+'/tasks/'+id,{redirect:'error',signal:AbortSignal.timeout(30000),headers:{Authorization:'Bearer '+env.RUNWAYML_API_SECRET,'X-Runway-Version':VERSION}});
  if(!r.ok) throw Error('Status HTTP '+r.status);
  const j=await r.json();
  // Never log signed output URLs. Use private storage for the actual GLB.
  return {id,status:j.status,progress:j.progress??null,output:j.status==='SUCCEEDED'?j.output:null};
}
export function glbHeader(bytes){
  const b=Buffer.from(bytes);
  if(b.length<20||b.toString('ascii',0,4)!=='glTF'||b.readUInt32LE(4)!==2||b.readUInt32LE(8)!==b.length) throw Error('Invalid GLB v2 header');
  const n=b.readUInt32LE(12);
  if(n<4||n%4||20+n>b.length||b.toString('ascii',16,20)!=='JSON') throw Error('Invalid GLB JSON chunk');
  const j=JSON.parse(b.toString('utf8',20,20+n).trim());
  if(!j.meshes?.some(m=>m.primitives?.some(p=>p.attributes?.POSITION!==undefined))) throw Error('No mesh position accessor');
  return {bytes:b.length,meshes:j.meshes.length,scope:'container/header only; topology and anatomy not validated'};
}
async function test(){
  const views=[{type:'front',uri:'https://example.invalid/front.png'},{type:'back',uri:'https://example.invalid/back.png'}];
  const p=plan('hunyuan_3d_3_1_pro',views,'solid');
  assert.equal(p.credits,53);
  assert.equal(plan('hunyuan_3d_3_1_pro',views,'textured').credits,68);
  assert.throws(()=>plan('tripo3d_h3_1',views));
  assert.equal(plan('tripo3d_h3_1',[views[0],{type:'left',uri:'https://example.invalid/left.png'}],'textured').credits,60);
  assert.throws(()=>plan('hunyuan_3d_3_1_pro',[views[0],views[0]]));
  assert.throws(()=>plan('hunyuan_3d_3_1_pro',[views[0],{type:'back',uri:'file:///tmp/a'}]));
  let calls=0;
  const mock=async(url,opt)=>{calls++;assert.equal(url,API+'/image_to_mesh');assert.equal(opt.method,'POST');assert.equal(JSON.parse(opt.body).generateType,'Geometry');return {ok:true,json:async()=>({id:'497f6eca-6276-4993-bfeb-53cbbbba6f08',estimatedCost:{credits:53}})}};
  await assert.rejects(submit(p,{},mock),/disabled/);
  const env={TF3D_PRIVATE_APPROVED:'true',TF3D_ENABLE_PAID:'true',TF3D_MAX_CREDITS:'52',RUNWAYML_API_SECRET:'test-only'};
  await assert.rejects(submit(p,env,mock),/Budget/);
  assert.equal(calls,0);
  const result=await submit(p,{...env,TF3D_MAX_CREDITS:'53'},mock);
  assert.equal(result.estimatedCredits,53);
  assert.equal(calls,1);
  assert.throws(()=>glbHeader(Buffer.from('invalid')));
  console.log('PASS: multiview schema, costs, invalid labels, paid gate, mock submit, invalid GLB. No network or credits used.');
}
async function main(){
  const mode=process.argv[2]||'test';
  if(mode==='test') return test();
  if(mode==='status'){const s=await status(process.env.TF3D_TASK_ID||'',process.env);console.log(JSON.stringify({id:s.id,status:s.status,progress:s.progress,outputAvailable:!!s.output}));return}
  const p=plan(process.env.TF3D_MODEL||'hunyuan_3d_3_1_pro',JSON.parse(process.env.TF3D_VIEWS_JSON||'[]'),process.env.TF3D_QUALITY||'solid');
  if(mode==='plan'){console.log(JSON.stringify({model:p.body.model,views:p.body.referenceImages.map(v=>v.type),credits:p.credits,usd:p.usd}));return}
  if(mode==='submit'){console.log(JSON.stringify(await submit(p,process.env)));return}
  throw Error('Unknown mode');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href) main().catch(e=>{console.error(e.message);process.exitCode=1});
