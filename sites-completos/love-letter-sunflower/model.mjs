// Original sunflower geometry, compatible with TFBuilder's MIT-derived character renderer.
export const mix=(a,b,t)=>a+(b-a)*t;
export const smooth=(a,b,x)=>{const v=Math.max(0,Math.min(1,(x-a)/(b-a)));return v*v*(3-2*v)};
export const alphabet='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789()[]{}=+*-_.,:;/<>#%@!|';
const TAU=2*Math.PI,GOLDEN=Math.PI*(3-Math.sqrt(5)),clamp=x=>Math.max(0,Math.min(1,x));
const sub=(a,b)=>a.map((x,i)=>x-b[i]),unit=a=>{const l=Math.max(1e-8,Math.hypot(...a));return a.map(x=>x/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function frame(fn,s,v){const e=.001,t=unit(sub(fn(Math.min(1,s+e),v),fn(Math.max(0,s-e),v))),b=unit(sub(fn(s,Math.min(1,v+e)),fn(s,Math.max(0,v-e))));return {t,n:unit(cross(t,b))}}
const CY=.54;
function petal(i,count,inner,s,v,b){
 const a=i*TAU/count+(inner?.09:0),u=2*s-1,opening=smooth(0,1,b);
 const root=inner?.32:.39,L=(inner?.55:.75)*(1+.055*Math.sin(i*11)),w=(inner?.105:.145)*Math.sin(Math.PI*v**.76)**.85;
 const r=root+L*v*(.25+.75*opening),side=u*w*(.7+.3*opening);
 const z=-.085+(1-opening)*(.68*v)+.15*Math.sin(Math.PI*v)+.09*u*u*Math.sin(Math.PI*v)-.14*v*v+(inner?.065:0)+.018*Math.sin(i*3+v*8);
 return [r*Math.cos(a)-side*Math.sin(a),CY+r*Math.sin(a)+side*Math.cos(a),z];
}
function disc(s,v,b){const a=s*TAU,r=.47*v*(.88+.12*b);return [r*Math.cos(a),CY+r*Math.sin(a),.23+.14*(1-v*v)+.014*Math.cos(a*21)*v]}
function stem(s,v){const y=mix(-1.92,CY-.18,v),a=s*TAU,r=mix(.046,.078,v);return [.075*Math.sin(v*TAU)+r*Math.cos(a),y,-.17-r*Math.sin(a)]}
function leaf(i,s,v){const sign=i===0?-1:1,base=i===0?-1.0:-.58,u=s*2-1,w=.28*Math.sin(Math.PI*v**.7)**.9;
 return [sign*(.93*v)+u*.15*w,base+.32*Math.sin(Math.PI*v*.9)-.45*v*v+w*u,-.14+.22*Math.sin(Math.PI*v)+.14*u*w+.12*v];}
export function makeSunflower(mobile=false){
 const glyphs=[],surface={bud:[],open:[],birth:[],kind:[],tone:[],normal:[],indices:[]};let seed=99871;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;
 const chars='grow(seed);sunlight+=1;petal.open();return bloom;';
 function sheet(kind,fn,arrival,rows,cols,gr,gc,tone){
  const open=(s,v)=>fn(s,v,1),bud=(s,v)=>fn(s,v,.05),off=surface.birth.length;
  for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){
   const s=c/cols,v=r/rows,f=frame(open,s,v);surface.open.push(...open(s,v));surface.bud.push(...bud(s,v));surface.normal.push(...f.n);surface.birth.push(arrival(s,v));surface.kind.push(kind);surface.tone.push(tone(s,v));
   if(r<rows&&c<cols){const j=off+r*(cols+1)+c;surface.indices.push(j,j+1,j+cols+1,j+1,j+cols+2,j+cols+1)}
  }
  for(let r=0;r<gr;r++){const v=(r+.5)/gr, taper=kind===0?Math.sin(Math.PI*v**.76)**.8:1,n=Math.max(1,Math.round(gc*taper));
   for(let c=0;c<n;c++){const s=(c+.5)/n,f=frame(open,s,v);glyphs.push({a:bud(s,v),b:open(s,v),t:f.t,n:f.n,arrival:arrival(s,v),kind,tone:clamp(tone(s,v)+.15*(rand()-.5)),seed:rand(),char:Math.max(0,alphabet.indexOf(chars[(r+c)%chars.length])),size:mobile?.049:.035})}
  }
 }
 for(let i=0;i<30;i++)sheet(0,(s,v,b)=>petal(i,30,false,s,v,b),(s,v)=>3.4+2.2*v+.8*i/30,14,8,mobile?21:28,mobile?6:9,(s,v)=>.47+.48*v-.18*Math.abs(2*s-1));
 for(let i=0;i<24;i++)sheet(0,(s,v,b)=>petal(i,24,true,s,v,b),(s,v)=>2.6+2.2*v+.7*i/24,12,8,mobile?17:22,mobile?5:7,(s,v)=>.26+.54*v-.12*Math.abs(2*s-1));
 sheet(2,disc,(s,v)=>2.1+1.1*v,18,52,1,1,()=>.32);
 // Golden-angle phyllotaxis: individual seeds, not a flat texture.
 const seeds=mobile?850:1500;for(let j=0;j<seeds;j++){const r=.46*Math.sqrt((j+.5)/seeds),a=j*GOLDEN,z=.26+.14*(1-(r/.47)**2)+.013*Math.sin(j*2);
  const b=[r*Math.cos(a),CY+r*Math.sin(a),z],a0=[b[0]*.88,CY+(b[1]-CY)*.88,z];glyphs.push({a:a0,b,t:[-Math.sin(a),Math.cos(a),0],n:[0,0,1],arrival:2.1+2*r,kind:2,tone:clamp(.25+.36*r/.47+.25*rand()),seed:rand(),char:j%alphabet.length,size:mobile?.034:.027})}
 sheet(1,stem,(s,v)=>.1+2.1*v,36,12,mobile?65:90,mobile?7:10,()=>.48);
 for(let i=0;i<2;i++)sheet(1,(s,v)=>leaf(i,s,v),(s,v)=>.8+1.7*v,22,12,mobile?28:40,mobile?12:18,(s,v)=>.65-.3*Math.abs(2*s-1));
 return {glyphs,surface};
}