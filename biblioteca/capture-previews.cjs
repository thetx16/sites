// Capture actual published pages, matching the catalog's reference viewport.
const fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright'),sharp=require('sharp');
const catalog=require('../catalogo.json');
const root='https://sites-five-opal.vercel.app';
const output=path.join(__dirname,'miniaturas');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 await fs.mkdir(output,{recursive:true});
 const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const queue=catalog.references.filter(r=>r.status==='existente'&&/^[a-z0-9_-]+$/i.test(r.id)&&/^\/[a-z0-9/_-]+\/$/i.test(r.preview||''));
 const requested=process.env.TF_CAPTURE_IDS?.split(',').filter(Boolean);if(requested){for(let i=queue.length-1;i>=0;i--)if(!requested.includes(queue[i].id))queue.splice(i,1)}
 let done=0,failed=[];
 async function worker(){
  while(queue.length){
   const r=queue.shift(),w=r.category==='sites-completos'?1440:680,h=Math.round(w*9/16);
   let context;
   try{
    context=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:1,locale:'pt-BR'});
    const page=await context.newPage();page.setDefaultTimeout(13000);
    const response=await page.goto(root+r.preview,{waitUntil:'domcontentloaded',timeout:25000});
    if(!response?.ok())throw Error('HTTP '+response?.status());
    await page.waitForLoadState('load',{timeout:14000}).catch(()=>{});
    await page.evaluate(async()=>{await Promise.race([Promise.all([document.fonts?.ready,...Array.from(document.images).filter(i=>i.getBoundingClientRect().top<innerHeight&&i.loading!=='lazy').map(i=>i.decode().catch(()=>{}))]),new Promise(r=>setTimeout(r,2000))]);}).catch(()=>{});
    // Allow hero animations and particle assembly to finish without hiding content.
    await sleep(/triwailer|logo-/.test(r.id)?7500:/particulas|qcloud|creatine/.test(r.id)?4800:1800);
    if(/particulas/.test(r.id)){await page.waitForFunction(()=>!document.querySelector('.stage.loading,#page.loading'),{},{timeout:12000}).catch(()=>{});}
    let converted;for(let attempt=0;attempt<3;attempt++){const buffer=await page.screenshot({type:'png',timeout:20000});const candidate=await sharp(buffer).resize(720,405,{fit:'fill'}).webp({quality:78}).toBuffer();const st=await sharp(candidate).stats();if(!st.channels.slice(0,3).every(c=>c.stdev<2.3)&&st.entropy>=.35){converted=candidate;break}await sleep(3200)}if(!converted)throw Error('captura quase vazia após tentativas');
    await fs.writeFile(path.join(output,r.id+'.webp'),converted);done++;console.log('OK',r.id,converted.length);
   }catch(e){failed.push(r.id);console.warn('FAILED',r.id,e.message)}finally{await context?.close().catch(()=>{});}
  }
 }
 try{await Promise.all([worker(),worker(),worker()]);}finally{await browser.close()}
 console.log('Captures:',done,'failed:',failed.join(', '));
 if(!done)throw Error('Nenhuma captura válida');
 await fs.writeFile(path.join(output,'capture-report.json'),JSON.stringify({captured:done,failed},null,2)+'\n');
})().catch(e=>{console.error(e);process.exitCode=1});
