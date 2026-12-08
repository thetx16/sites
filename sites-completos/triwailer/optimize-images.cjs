// Runs against the deployment output only, preserving source artwork in Git.
const fs=require('node:fs/promises');
const path=require('node:path');
const sharp=require('../arquitetura-moura/node_modules/sharp');
const source=path.join(__dirname,'assets');
const target=path.join(__dirname,'../../portfolio/triwailer/assets');
const jobs=[
 ['obrigado-retrato-aprovado.png','obrigado-retrato-aprovado.webp',1600,85],
 ...['background','bride','foreground'].flatMap(n=>[['hero/'+n+'.webp','hero/'+n+'.webp',1672,84],['hero/'+n+'.webp','hero/'+n+'-mobile-hd.webp',1672,92]]),
 ['manifesto.webp','manifesto.webp',1672,84],['manifesto.webp','manifesto-mobile-hd.webp',1920,92],
 ...['01','02','03','04','05'].flatMap(n=>[['vestidos/'+n+'.webp','vestidos/'+n+'.webp',950,85],['vestidos/'+n+'.webp','vestidos/thumb-'+n+'.webp',112,83]])
];
async function run(){
 for(const [src,dst,width,quality] of jobs){
  const input=path.join(source,src),output=path.join(target,dst);
  const original=await fs.readFile(input);
  const meta=await sharp(original).metadata();
  const optimized=await sharp(original).resize({width,withoutEnlargement:true}).webp({quality,alphaQuality:100,effort:5}).toBuffer();
  const keepMobileSource=dst.endsWith('-mobile-hd.webp')&&meta.format==='webp'&&meta.width<=width;
  const buffer=keepMobileSource||(src===dst&&meta.width===width&&original.length<optimized.length)?original:optimized;
  const out=await sharp(buffer).metadata();
  if(out.format!=='webp'||(meta.hasAlpha&&!out.hasAlpha))throw new Error('Invalid optimized image: '+dst);
  await fs.mkdir(path.dirname(output),{recursive:true});await fs.writeFile(output,buffer);
  console.log('[triwailer] '+dst+' '+original.length+' -> '+buffer.length+' bytes '+out.width+'x'+out.height);
 }
 // This PNG is not referenced after the conversion; retain original only in source.
 await fs.unlink(path.join(target,'obrigado-retrato-aprovado.png'));
}
run().catch(e=>{console.error(e);process.exitCode=1;});
