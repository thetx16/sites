import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { buildCloud, stride } from '../templates/avatar-frontal/nuvem.mjs';
import { rotation } from '../templates/avatar-frontal/avatar.mjs';

const root = new URL('../../../', import.meta.url);
const read = path => readFileSync(new URL(path, root));
const profile = {
  neck:[109,126], pivot:[77,118,.10], rimEnd:113, back:[.23,.17,.12],
  bumps:[[79,66,130,80,.14]], radius:34
};
// Máscara sintética assimétrica, sem os ativos visuais da referência.
function fixture() {
  const width=160, height=208, data=new Uint8ClampedArray(width*height*4);
  for (let y=0; y<height; ++y) for (let x=0; x<width; ++x) {
    const cap = ((x-75)/55)**2 + ((y-66)/53)**2 <= 1;
    const foot = y>=103 && y<=194 && Math.abs(x-77)<(y-70)*.4;
    if (cap || foot) data.set([240,139,61,255],(y*width+x)*4);
  }
  return { data,width,height };
}

test('a ficha aponta para o HTML vigente e o shader usa o pivô do perfil', () => {
  const ref = JSON.parse(read('catalogo.json')).references.find(x=>x.id==='stitch-particulas');
  const source = read(ref.path+'/'+ref.entry);
  const sha = createHash('sha1').update('blob '+source.length+'\0').update(source).digest('hex');
  assert.equal(ref.technicalStudy.sourceRuntimeBlob,sha,'Revisar o estudo depois de mudar o HTML.');
  assert.match(String(read(ref.technicalStudy.path)),new RegExp(sha));
  const adapted = String(read('skills/tf-web-builder/templates/avatar-frontal/avatar.mjs'));
  const clean = s => s.replace(/\/\/[^\n]*/g,'').replace(/\s+/g,'');
  for (const [before,after] of [['vs','vertex'],['fs','fragment']]) {
    const original = String(source).split('const '+before+'=`')[1].split('`')[0];
    const current = adapted.split('const '+after+' = `')[1].split('`')[0];
    assert.equal(clean(current),clean(original)
      .replace('uniformvec2uHead,uLight;', 'uniformvec2uHead,uLight;uniformvec3uPivot;')
      .replace('vec3pivot=vec3(0.,-.105,.12);','vec3pivot=uPivot;'));
  }
});

for (const mobile of [false,true]) test(mobile ? 'perfil móvel' : 'perfil desktop', () => {
  const a = buildCloud(fixture(),profile,mobile);
  assert.equal(a.count, mobile ? 55200 : 192000);
  assert.equal(a.data.length, a.count*stride);
  assert.equal(a.rimCount, mobile ? 9200 : 32000);
  assert(a.bridges > 0);
  assert.deepEqual(a.data,buildCloud(fixture(),profile,mobile).data);
  assert(a.data.every(Number.isFinite));
  const bins = new Set();
  let fixed=0, moving=0, joint=0;
  for (let j=0; j<a.count; ++j) {
    const k=j*stride, d=a.data;
    assert(Math.abs(Math.hypot(d[k+3],d[k+4],d[k+5])-1)<1e-5);
    for (let c=6; c<=10; ++c) assert(d[k+c]>=0 && d[k+c]<=1);
    const weight = d[k+9];
    if (weight===1) ++moving;
    else if (weight===0) ++fixed;
    else ++joint;
    if (j%6===5) {
      assert(weight>0);
      if (j<a.count*.4) bins.add(d[k+2]<-.02 ? 'trás' : d[k+2]>.02 ? 'frente' : 'meio');
    }
  }
  assert(moving && fixed && joint);
  assert.equal(bins.size,3,'O contorno deve cobrir a espessura mesmo com 40% dos pontos.');
});

test('outro pivô, máscara regional e limites do tracking', () => {
  const p={...profile, desktopCount:600, weightAt:(x,y)=>x<90 && y<110 ? 1 : 0};
  const a=buildCloud(fixture(),p);
  assert.deepEqual(a.pivot,[-3/104,-14/104,.10]);
  assert.equal(a.rimCount,100);
  for(let i=0;i<a.count;i++) if(a.data[i*stride]>.11) assert.equal(a.data[i*stride+9],0);
  assert.deepEqual(rotation(2,2),[.62,-.32]);
  assert.deepEqual(rotation(-2,-2),[-.62,.42]);
  assert.deepEqual(rotation(1,-1,{yaw:.35,down:.25}),[.35,.25]);
});

test('falhas de preparação permitem retornar à imagem', () => {
  const blank=fixture();
  blank.data.fill(0);
  assert.throws(()=>buildCloud(blank,profile),/vazia/);
  blank.data[3]=255;
  assert.throws(()=>buildCloud(blank,profile),/margem/);
  assert.throws(()=>buildCloud(fixture(),{...profile,rimEnd:2}),/borda/);
  assert.throws(()=>buildCloud(fixture(),{...profile,neck:[90,70]}),/perfil/);
});
