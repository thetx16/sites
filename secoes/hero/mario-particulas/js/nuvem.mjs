// A anatomia é descrita em pixels do raster, com origem no topo esquerdo.
// A saída usa os mesmos 11 floats por ponto da referência (WebGL 1).
export const stride = 11;
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function distanceField(rgba, w, h) {
  const pixels = [], d = new Float32Array(w * h);
  for (let i = 0; i < d.length; ++i) {
    if (rgba[4 * i + 3] <= 125) continue;
    const x = i % w;
    if (x === 0 || x === w - 1 || i < w || i >= w * (h - 1))
      throw new Error('Deixe uma margem transparente ao redor da silhueta.');
    pixels.push(i);
    d[i] = 1000;
  }
  if (!pixels.length) throw new Error('A máscara está vazia.');
  for (const step of [1, -1]) {
    for (let k = 0; k < pixels.length; ++k) {
      const i = pixels[step > 0 ? k : pixels.length - 1 - k], row = i - step * w;
      d[i] = Math.min(d[i], d[i - step] + 1, d[row] + 1, d[row - 1] + 1.414, d[row + 1] + 1.414);
    }
  }
  return { pixels, d };
}

// TFBuilder §9.1. No modo frontal cada ponto mantém o RGB da arte.
// O perfil lateral usa a cor da região e a face de trás não duplica os olhos.
export function buildCloud({data:rgba, width:w, height:h}, profile, mobile=false) {
  const { origin, unit, pivot, rimEnd, weightAt, volumeAt, desktopCount, mobileCount } = profile;
  const count = mobile ? mobileCount : desktopCount;
  if (w!==416 || h!==644 || rgba.length!==w*h*4 || count%6) throw Error('Raster ou orçamento incorreto.');
  const { pixels, d }=distanceField(rgba,w,h);
  // A compressão do WebP mistura branco externo com a cor nas bordas.
  // Recolhe a amostra de cor dois ou três pixels para dentro, sem diminuir a silhueta.
  // O branco das luvas, do emblema e dos olhos permanece na fonte.
  const sample = new Uint32Array(w*h);
  for(const i of pixels) {
    sample[i]=i;
    if(d[i]>3.5) continue;
    let inner=i;
    for(let k=0;k<4;k++){
      let best=inner;
      for(const j of [inner-1,inner+1,inner-w,inner+w,inner-w-1,inner-w+1,inner+w-1,inner+w+1]){
        if(d[j]>d[best])best=j;
      }
      inner=best;
      if(d[inner]>=4.5)break;
    }
    sample[i]=inner;
  }
  const depth = new Float32Array(w*h), edge=[], rim=[];
  for(const i of pixels) depth[i] = volumeAt(i%w,Math.floor(i/w),d[i])/unit;
  // A direção suavizada do contorno evita estrias nas diagonais do boné e das orelhas.
  for (const i of pixels) {
    const x=i%w,y=Math.floor(i/w);
    if(y>rimEnd || d[i]>7) continue;
    edge.push(i);
    if(d[i]>1) continue;
    let dx=0,dy=0;
    for(let b=-3;b<=3;b++) for(let a=-3;a<=3;a++) {
      const val=d[i+a+b*w]||0;
      dx-=a*val;dy-=b*val;
    }
    const norm=Math.hypot(dx,dy);
    if(!norm) continue;
    const nx=dx/norm,ny=dy/norm;
    const inner=Math.round(x-nx*6)+w*Math.round(y-ny*6);
    const span=depth[inner]||depth[i];
    const e={x,y,nx,ny,span,inner};
    for(let k=0;k<Math.max(1,Math.round(span*42));k++) rim.push(e);
  }
  if(!rim.length) throw Error('Contorno ausente.');
  let state=profile.seed>>>0;
  const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  const data=new Float32Array(count*stride);
  let bridges=0;
  function put(j,x,y,z,nx,ny,nz,i,front) {
    const k=j*stride, len=Math.hypot(nx,ny,nz)||1;
    data[k]=(x-origin[0])/unit;
    data[k+1]=(origin[1]-y)/unit;
    data[k+2]=z;
    data[k+3]=nx/len;
    data[k+4]=ny/len;
    data[k+5]=nz/len;
    const isFace=y>140 && y<244 && Math.abs(x-origin[0])<82 && d[i]>8;
    for(let channel=0;channel<3;channel++){
      const rgb=rgba[4*sample[i]+channel]/255;
      // Somente a frente tem os traços da face. Laterais continuam o material da borda.
      const back=isFace ? [.24,.113,.068][channel] : rgb*.79;
      data[k+6+channel]=back+(rgb-back)*front;
    }
    data[k+9]=weightAt(x,y);
    data[k+10]=rand();
  }
  // Sequência R2 contínua. Cada prefixo mantém a distribuição da superfície frontal.
  let u=.43,v=.71;
  for (let j=0;j<count;j++) {
    if(j%6===5) continue;
    // Amostrar a frente sem descartar posições evita pequenos buracos no rosto.
    // A faixa de ligação equivale a ~17% da área móvel nesta máscara.
    const bridge=rand()<.054, front=rand()>.16;
    let i,x,y;
    if(!bridge && front) {
      do {
        u=(u+.7548776662466927)%1;
        v=(v+.5698402909980532)%1;
        x=u*w;y=v*h;
        i=Math.floor(x)+Math.floor(y)*w;
      } while (!d[i]);
    } else if(!bridge) {
      i=pixels[Math.floor(rand()*pixels.length)];
      x=i%w+rand();y=Math.floor(i/w)+rand();
    }
    if (bridge){
      bridges++;
      i=edge[Math.floor(rand()*edge.length)];
      x=i%w+rand();y=Math.floor(i/w)+rand();
      const t=rand(),dx=d[i-1]-d[i+1],dy=d[i+w]-d[i-w];
      const nz=2*t-1,scale=Math.sqrt(1-nz*nz)/(Math.hypot(dx,dy)||1);
      put(j,x,y,depth[i]*(-.68+1.68*t),dx*scale,dy*scale,nz,i,smooth(0,1,t));
    } else {
      const sign=front?1:-.68;
      const dx=(depth[i-1]-depth[i+1])*unit*.5,dy=(depth[i+w]-depth[i-w])*unit*.5;
      // Interpolação local evita degraus durante a rotação.
      const z=depth[i] + ((y%1-.5)*dy-(x%1-.5)*dx)/unit;
      put(j,x,y,sign*z,dx,dy,front?1:-1,i,front?1:0);
    }
  }
  // Um em seis, sempre. A profundidade termina na própria superfície seis pixels para dentro.
  for(let j=5;j<count;j+=6) {
    const e=rim[Math.floor(rand()*rim.length)], t=2*rand()-1, inset=6*t*t;
    const span=e.span*(t < 0 ? .68 : 1);
    const x=e.x-e.nx*inset+rand(),y=e.y-e.ny*inset+rand();
    const at=Math.floor(y)*w+Math.floor(x);
    const i=d[at]>1.5 ? at : e.inner;
    put(j,x,y,t*span,e.nx,-e.ny,12*t/(unit*span),i,.61+.39*smooth(.55,1,t));
  }
  return {data,count,bridges,rimCount:count/6,
    pivot:[(pivot[0]-origin[0])/unit,(origin[1]-pivot[1])/unit,pivot[2]]};
}
