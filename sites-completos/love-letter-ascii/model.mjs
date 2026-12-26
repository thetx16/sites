// Adapted from FORM//FLUX (c) 2026 Sxnjiq, MIT. See LICENSE.
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)};
const TAU=2*Math.PI,GOLDEN=Math.PI*(3-Math.sqrt(5));
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k);
const len=a=>Math.hypot(...a),unit=a=>mul(a,1/Math.max(1e-8,len(a))),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vmix=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k));
const clamp=x=>Math.max(0,Math.min(1,x));
export const alphabet='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()[]{}=+*-_.,:;/<>#%@!|';
const codeLines=['def grow_petals(bloom,t):','opening=smooth(0.0,0.55,bloom)','angle=lean+cup+lip-shut','radius=cumsum(sin(angle)*step)','height=cumsum(cos(angle)*step)','azimuth=turn+s*spread','return stack([x,y,z])','def grow_stem(t):','radius=0.040+0.055*smooth(y)','def grow_leaves(t):','width=sin(pi*u**0.75)**0.85','def grow_sepals(bloom):'];
function petal(i,s,v,bloom){
 const k=i/41,opening=smooth(0,.55,bloom-.45*(1-k)),lean=mix(.02,.98,k**1.5)*mix(.2,1,opening);
 const length=mix(.98,1.06,k)*(1-.34*Math.abs(s)**2.8);
 // Integrate the original curved profile, using its 36 steps and interpolation.
 let radius=0,height=0;
 const n=v*35+1,whole=Math.floor(n);
 for(let j=0;j<Math.min(36,whole+1);j++){
  const w=j/35,frac=j<whole?1:n-whole;
  const cup=1.45*Math.exp(-w*mix(15,4.6,k**.8));
  const lip=smooth(.55,1,w)*mix(.10,1.75,k)*opening*(.55+.75*s*s);
  const shut=.62*smooth(.25,1,w)*k**.5*(1-opening);
  const a=lean+(1-lean/1.6)*cup+lip-shut;
  radius+=Math.sin(a)*length/36*frac;height+=Math.cos(a)*length/36*frac;
 }
 const az=i*GOLDEN+s*mix(1.75,.80,k**.7),ruffle=Math.sin(5*s+9*k)*v**3*k;
 radius=radius*(1+.07*s)+.022*ruffle+.20*k*smooth(0,.3,v)*(1-opening);
 height+=.030*ruffle-.10*k;
 return [radius*Math.sin(az),height,radius*Math.cos(az)];
}
function stem(s,v){const y=mix(-1.95,.03,v),r=.04+.055*smooth(-.22,.03,y),a=s*TAU;return [.16*Math.sin(1.1*y)+r*Math.cos(a),y,.05*Math.cos(1.4*y)-.05+r*Math.sin(a)]}
function leaf(i,s,u){const [y0,h,size,lift]=[[-.78,1.30,.80,.50],[-1.10,-1.25,.88,.46],[-1.45,.70,.62,.62]][i];
 const width=.27*Math.max(0,Math.sin(Math.PI*u**.75))**.85*(1+.10*Math.abs((u*11)%1-.5)),out=u+.05*Math.abs(s)*(1-u);
 const up=lift*Math.sin(1.9*u)-.62*u**2.6+.30*width*Math.abs(s)+.02*Math.sin(4*u);
 return [size*(out*Math.sin(h)+s*width*Math.cos(h))+.16*Math.sin(1.1*y0),y0+size*up,size*(out*Math.cos(h)-s*width*Math.sin(h))];
}
function sepal(i,s,u,b){const a=i*TAU/5+.3,w=.15*Math.max(0,Math.sin(Math.PI*(.16+.84*u)))**.9,r=.06+.50*u*mix(.75,1,b);return [r*Math.sin(a)+s*w*Math.cos(a),-.08-.10*Math.sin(Math.PI*u)-.22*u*u*b,r*Math.cos(a)-s*w*Math.sin(a)]}
function frame(fn,s,v){const e=.001,t=unit(sub(fn(Math.min(1,s+e),v),fn(Math.max(0,s-e),v))),b=unit(sub(fn(s,Math.min(1,v+e)),fn(s,Math.max(0,v-e))));return {t,b,n:unit(cross(t,b))}}
const tone=(kind,k,s,v)=>kind===0?clamp(.06+.62*k*v+.55*(smooth(.8,1,v)+.5*smooth(.75,1,Math.abs(s)))):kind===2?clamp(.15+smooth(.12,0,Math.abs(s))+.5*smooth(.8,1,Math.abs(s))):.32;
export function makeRose(mobile=false){
 const glyphs=[],surface={bud:[],open:[],birth:[],kind:[],tone:[],normal:[],indices:[]};
 let seed=7331; const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const size=mobile?.047:.034;
 function sheet(kind,i,fn,arrival,rows,cols){
  const k=i/41,open=(s,v)=>fn(s,v,1),bud=(s,v)=>fn(s,v,.16),offset=surface.birth.length;
  for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++){
   const s=col/cols,v=row/rows;
   surface.bud.push(...bud(s,v));surface.open.push(...open(s,v));surface.birth.push(arrival(s,v));surface.kind.push(kind===0?0:1);surface.tone.push(tone(kind,k,2*s-1,v));surface.normal.push(...frame(open,s,v).n);
   if(row<rows&&col<cols){const j=offset+row*(cols+1)+col;surface.indices.push(j,j+1,j+cols+1,j+1,j+cols+2,j+cols+1)}
  }
  const rowCount=Math.max(2,Math.ceil(len(sub(open(.5,1),open(.5,0)))/(size*.82)*1.25));
  for(let row=0;row<rowCount;row++){
   const v=(row+.5)/rowCount,dist=[0],segments=32;
   let last=open(0,v);
   for(let j=1;j<=segments;j++){const p=open(j/segments,v);dist.push(dist[j-1]+len(sub(p,last)));last=p;}
   const total=dist.at(-1),count=Math.floor(total/(size*.63));if(count<1)continue;
   const line=codeLines[(i+row+kind*3)%codeLines.length];
   for(let col=0;col<count;col++){
    const at=(col+.5)*total/count;let j=1;while(j<segments&&dist[j]<at)j++;
    const s=(j-1+(at-dist[j-1])/Math.max(1e-8,dist[j]-dist[j-1]))/segments;
    const a=bud(s,v),b=open(s,v),f=frame(open,s,v),ch=line[col%line.length];const character=alphabet.indexOf(ch);
    glyphs.push({a,b,t:f.t,n:f.n,arrival:arrival(s,v),kind:kind===0?0:1,tone:tone(kind,k,2*s-1,v),seed:rand(),char:character<0?0:character,size});
   }
  }
 }
 for(let i=0;i<42;i++)sheet(0,i,(s,v,b)=>petal(i,2*s-1,v,b),(s,v)=>1.9+3.3*(i/41)**.9+.9*v+.15*Math.abs(2*s-1),24,20);
 sheet(1,0,(s,v)=>stem(s,v),(s,v)=>.05+1.7*v,48,16);
 for(let i=0;i<3;i++)sheet(2,i,(s,v)=>leaf(i,2*s-1,v),(s,v)=>[1.2,.9,.6][i]+1.2*v,28,14);
 for(let i=0;i<5;i++)sheet(3,i,(s,v,b)=>sepal(i,2*s-1,v,b),(s,v)=>1.7+.8*v,14,10);
 return {glyphs,surface};
}
export function glyphPosition(g,time,bloom,scatter=0){
 const home=vmix(g.a,g.b,bloom),q=clamp((time-g.arrival)/.95),e=1-(1-q)**3;
 const start=g.seed<.2?[(g.seed-.1)*4,-2.35,0]:add(home,[.22*Math.sin(g.seed*43),.20*Math.cos(g.seed*29),.22*Math.sin(g.seed*73)]);
 const p=vmix(start,home,e),arc=Math.sin(Math.PI*q)*.13;
 return add(p,[arc*Math.cos(g.seed*15)+scatter*(g.n[0]+.4*Math.sin(g.seed*59)),arc+scatter*(g.n[1]+.5),scatter*(g.n[2]+.3*Math.cos(g.seed*22))]);
}
