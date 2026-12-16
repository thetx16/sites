
(()=>{
'use strict';
const stage=document.querySelector('#inicio .qc-cloud-stage');
if(!stage)return;
const canvas=stage.querySelector('canvas'),hero=stage.closest('.hero');
const reduce=matchMedia('(prefers-reduced-motion:reduce)'),compact=matchMedia('(max-width:750px),(pointer:coarse)');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));

function makeCloud(maxPoints){
  // Smooth union of ellipsoids: a recognizable cloud with a rounded, broad base.
  // Geometry is sampled in XYZ, not a raster image or an extruded point outline.
  const lobes=[
    [-.88,-.10,0,.83,.68,.62],
    [-.38,.40,0,.80,.80,.68],
    [.24,.49,0,.87,.88,.76],
    [.93,-.06,0,.83,.70,.61],
    [0,-.34,0,1.48,.43,.62]
  ];
  const k=.19, mix=(a,b,t)=>a+(b-a)*t;
  const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
  function field(x,y,z){
    let d=Infinity;
    for(const [cx,cy,cz,rx,ry,rz] of lobes){
      const q=Math.hypot((x-cx)/rx,(y-cy)/ry,(z-cz)/rz);
      const t=(q-1)*Math.min(rx,ry,rz);
      if(d===Infinity){d=t;continue}
      const f=clamp(.5+.5*(t-d)/k,0,1);d=mix(t,d,f)-k*f*(1-f);
    }return d;
  }
  function normal(x,y,z){
    const e=.0015,a=field(x+e,y,z)-field(x-e,y,z),b=field(x,y+e,z)-field(x,y-e,z),c=field(x,y,z+e)-field(x,y,z-e),l=Math.hypot(a,b,c)||1;
    return [a/l,b/l,c/l];
  }
  let seed=748232;
  function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const N=96,M=48,verts=[],normals=[],tris=[],cdf=[];let area=0;
  for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
    const a=Math.PI*j/M,b=2*Math.PI*i/N;
    const dx=Math.sin(a)*Math.cos(b),dy=Math.cos(a),dz=Math.sin(a)*Math.sin(b);
    let lo=0,hi=2.65;
    for(let q=0;q<20;q++){let m=(lo+hi)*.5;if(field(dx*m,dy*m,dz*m)<0)lo=m;else hi=m}
    let rr=(lo+hi)*.5,x=dx*rr,y=dy*rr,z=dz*rr;
    verts.push([x,y,z]);normals.push(normal(x,y,z));
  }
  function tri(a,b,c){
    const A=verts[a],B=verts[b],C=verts[c],u=B.map((x,i)=>x-A[i]),v=C.map((x,i)=>x-A[i]);
    const aa=.5*Math.hypot(u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]);
    if(aa<1e-9)return;area+=aa;tris.push([a,b,c]);cdf.push(area);
  }
  for(let j=0;j<M;j++)for(let i=0;i<N;i++){
    let a=j*N+i,b=j*N+(i+1)%N,c=(j+1)*N+i,d=(j+1)*N+(i+1)%N;
    tri(a,c,b);tri(b,c,d);
  }
  function sample(){
    const target=rand()*area;let l=0,h=cdf.length-1;
    while(l<h){const m=(l+h)>>1;if(cdf[m]<target)l=m+1;else h=m}
    const t=tris[l],u=Math.sqrt(rand()),v=rand(),w=[1-u,u*(1-v),u*v];
    const P=[0,0,0],Q=[0,0,0];
    for(let k=0;k<3;k++)for(let d=0;d<3;d++){P[d]+=verts[t[k]][d]*w[k];Q[d]+=normals[t[k]][d]*w[k]}
    const nl=Math.hypot(...Q)||1;return [P,Q.map(x=>x/nl)];
  }
  const particles=new Float32Array(maxPoints*9),nodes=[],edges=[];
  let surfaceCount=0,insideCount=0;
  function put(dst,at,P,Q,s,inside,along=0){
    dst[at]=P[0];dst[at+1]=P[1]-.17;dst[at+2]=P[2];
    dst[at+3]=Q[0];dst[at+4]=Q[1];dst[at+5]=Q[2];dst[at+6]=s;dst[at+7]=inside;dst[at+8]=along;
  }
  // Interleave interior and surface so any adaptive prefix preserves volume.
  for(let i=0;i<maxPoints;i++){
    const [P,Q]=sample(),inside=i%5===0||i%5===3;
    if(inside){const f=Math.cbrt(rand())*.95;for(let d=0;d<3;d++)P[d]*=f;insideCount++}else surfaceCount++;
    put(particles,i*9,P,Q,rand(),inside?1:0);
  }
  for(let i=0;i<152;i++){
    const [P,Q]=sample();for(let d=0;d<3;d++)P[d]+=Q[d]*.018;
    nodes.push({p:P,n:Q,s:rand()});
  }
  const used=new Set();
  for(let i=0;i<nodes.length;i++){
    const a=nodes[i],near=nodes.map((b,j)=>({j,d:j===i?Infinity:Math.hypot(...b.p.map((x,k)=>x-a.p[k]))})).sort((a,b)=>a.d-b.d);
    for(const item of near.slice(0,3)){
      if(item.d>.65)continue;
      const key=[i,item.j].sort((a,b)=>a-b).join(':');if(used.has(key))continue;used.add(key);edges.push([i,item.j]);
    }
  }
  const nodeData=new Float32Array(nodes.length*9),lineData=new Float32Array(edges.length*18);
  nodes.forEach((o,i)=>put(nodeData,i*9,o.p,o.n,o.s,0));
  edges.forEach(([i,j],a)=>{for(const [k,id] of [i,j].entries()){const o=nodes[id];put(lineData,a*18+k*9,o.p,o.n,o.s,0,k)}});
  return {particles,nodeData,lineData,surfaceCount,insideCount,triangles:tris.length,links:edges.length,field};
}


/* Solid infrastructure and luminous data paths; all coordinates in the same 3D scene. */
function makeInfrastructure(){
 const mesh=[],lines=[],packets=[];
 const vec=(dst,p,n,m)=>dst.push(...p,...n,...m);
 function face(a,b,c,d,n,m){for(const p of [a,b,c,a,c,d])vec(mesh,p,n,m)}
 function box(x,y,z,w,h,d,material=0){
  const l=x-w/2,r=x+w/2,b=y-h/2,t=y+h/2,f=z+d/2,k=z-d/2,m=[material,0,0];
  face([l,b,f],[r,b,f],[r,t,f],[l,t,f],[0,0,1],m);
  face([r,b,k],[l,b,k],[l,t,k],[r,t,k],[0,0,-1],m);
  face([r,b,f],[r,b,k],[r,t,k],[r,t,f],[1,0,0],m);
  face([l,b,k],[l,b,f],[l,t,f],[l,t,k],[-1,0,0],m);
  face([l,t,f],[r,t,f],[r,t,k],[l,t,k],[0,1,0],m);
  face([l,b,k],[r,b,k],[r,b,f],[l,b,f],[0,-1,0],m);
 }
 function slab(x,y,z,w,h,d,bevel,mat){
  const l=x-w/2,r=x+w/2,k=z-d/2,f=z+d/2,t=y+h/2,b=y-h/2;
  const poly=[[l+bevel,k],[r-bevel,k],[r,k+bevel],[r,f-bevel],[r-bevel,f],[l+bevel,f],[l,f-bevel],[l,k+bevel]];
  for(let i=0;i<8;i++){
   const a=poly[i],q=poly[(i+1)%8],dx=q[0]-a[0],dz=q[1]-a[1],len=Math.hypot(dx,dz);
   face([a[0],b,a[1]],[q[0],b,q[1]],[q[0],t,q[1]],[a[0],t,a[1]],[dz/len,0,-dx/len],[mat,0,0]);
   for(const p of [[x,t,z],[a[0],t,a[1]],[q[0],t,q[1]]])vec(mesh,p,[0,1,0],[mat,0,0]);
   for(const p of [[x,b,z],[q[0],b,q[1]],[a[0],b,a[1]]])vec(mesh,p,[0,-1,0],[mat,0,0]);
  }
 }
 function path(points,phase=0,active=true){
  let lens=[],total=0;
  for(let i=1;i<points.length;i++){let d=Math.hypot(...points[i].map((v,j)=>v-points[i-1][j]));lens.push(d);total+=d}
  let dist=0;
  for(let i=0;i<lens.length;i++){
   const a=points[i],b=points[i+1],l=lens[i],s=dist/total,e=(dist+l)/total;
   vec(lines,a,[0,1,0],[phase,active?1:0,s]);vec(lines,b,[0,1,0],[phase,active?1:0,e]);
   if(active){const count=Math.max(3,Math.ceil(l*32));for(let j=0;j<count;j++){let t=j/count;vec(packets,a.map((v,k)=>v+(b[k]-v)*t),[0,1,0],[phase,1,s+(e-s)*t])}}
   dist+=l;
  }
 }
 function outline(x,y,z,w,d,b,phase,active=false){
  const l=x-w/2,r=x+w/2,k=z-d/2,f=z+d/2;
  path([[l+b,y,k],[r-b,y,k],[r,y,k+b],[r,y,f-b],[r-b,y,f],[l+b,y,f],[l,y,f-b],[l,y,k+b],[l+b,y,k]],phase,active);
 }
 // Floating layered data-center board, with narrow luminous seam.
 slab(0,-1.30,0,4.18,.16,2.82,.22,0);
 slab(0,-1.185,0,4.02,.055,2.68,.20,3);
 slab(0,-1.085,0,4.08,.145,2.74,.20,1);
 outline(0,-1.006,0,3.92,2.58,.19,.03,false);
 outline(0,-1.207,0,4.03,2.69,.20,.13,true);
 // Raised central processor / cloud core.
 slab(0,-.94,0,1.50,.15,1.14,.15,0);
 slab(0,-.845,0,1.32,.043,.97,.12,3);
 slab(0,-.78,0,1.23,.09,.89,.11,1);
 outline(0,-.731,0,1.12,.79,.09,.29,true);
 for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)box(i*.18,-.728,j*.19,.10,.009,.10,3);
 // Three independent banks of server racks. Each unit has solid chassis,
 // inset front panels, individual status LEDs and vent geometry.
 const racks=[[-1.38,.37,.11],[1.38,.38,.39],[1.24,-.82,.68]];
 for(const [x,z,phase] of racks){
  const w=.60,d=.64,y=-.54,H=.91;
  slab(x,-.973,z,w+.15,.065,d+.15,.08,1);
  box(x,y,z,w,H,d,0);
  box(x,-.068,z,w+.035,.055,d+.025,1);
  box(x,-.54,z+d/2+.005,w-.08,H-.095,.018,2);
  for(let i=0;i<8;i++){
    const yy=-.91+i*.103;
    box(x,yy,z+d/2+.027,w-.12,.073,.034,1);
    for(let v=0;v<4;v++)box(x-.15+v*.053,yy,z+d/2+.047,.026,.014,.008,2);
    box(x+.172,yy,z+d/2+.047,.037,.018,.011,i%3===0?4:3);
  }
  // Edge strips and side vents improve readability at oblique angles.
  for(const sx of [-1,1]){
   box(x+sx*(w/2-.025),y,z+d/2+.037,.026,H-.06,.022,3);
   for(let k=0;k<6;k++)box(x+sx*(w/2+.008),-.88+k*.13,z,.015,.024,d*.60,2);
  }
  outline(x,-.932,z,w+.11,d+.11,.06,phase,true);
  const tx=x<0?-.81:.81;
  path([[x,-1.003,z],[x,-1.003,0],[tx,-1.003,0],[tx,-.73,0],[tx*.65,-.73,0],[tx*.45,-.20,0],[tx*.32,.16,0]],phase,true);
  // Parallel etched circuit tracks; solid geometry remains legible when idle.
  for(let i=0;i<3;i++){
    const zz=z+(i-1)*.14;
    path([[x,-1.003,zz],[x*.74,-1.003,zz],[x*.74,-1.003,.75-i*.12],[tx,-1.003,.75-i*.12]],phase+i*.07,false);
  }
 }
 // Upright optical data pillars and thin perimeter circuitry.
 for(const [x,z] of [[-1.72,-.93],[-1.72,.94],[1.72,.94]]){
   slab(x,-.963,z,.21,.08,.21,.04,1);box(x,-.87,z,.06,.16,.06,3);
   path([[x,-.78,z],[x,-.36,z],[x*.76,.04,z*.70],[x*.42,.20,z*.31]],.42+x*.1,true);
 }
 for(let i=0;i<4;i++){const z=-1.05+i*.7;path([[-1.85,-1.002,z],[-.96,-1.002,z],[-.82,-1.002,z*.72]],.14+i*.09,false)}
 return {mesh:new Float32Array(mesh),lines:new Float32Array(lines),packets:new Float32Array(packets)};
}

const vs=`
precision highp float;
attribute vec3 position,normal,meta;
uniform mat3 model;
uniform vec2 resolution,pointer;
uniform float scale,dpr,assembly,zoom;
uniform mediump float time;
uniform mediump int mode;
varying mediump vec3 color;
varying mediump float alpha,along,seed,depth,flow;
void main(){
 float rnd=meta.x,inner=meta.y;
 float local=smoothstep(0.,1.,clamp((assembly-rnd*.20)/.80,0.,1.));
 float scatter=1.-local;
 vec3 p=position;
 if(mode>=3){
   vec3 v=model*p,n=normalize(model*normal);
   float f=7.8/(7.8-v.z);
   gl_Position=vec4(v.xy*scale*zoom*f*2./resolution,.25-.20*v.z,1.);
   vec3 L=normalize(vec3(-.65,1.4,1.1)+vec3(pointer*.65,0.));
   float lam=max(dot(n,L),0.);
   float rim=pow(1.-abs(n.z),2.);
   float material=meta.x;
   color=(vec3(.035,.085,.13)+vec3(.035,.12,.18)*lam+vec3(.009,.025,.035)*rim);
   if(material>.5)color=vec3(.055,.13,.18)+vec3(.045,.17,.23)*lam;
   if(material>1.5)color=vec3(.013,.031,.048)+vec3(.019,.045,.055)*lam;
   if(material>2.5)color=vec3(.055,.60,.78)*( .8+.2*lam);
   if(material>3.5)color=vec3(.40,1.,.91);
   alpha=1.;along=meta.z;seed=meta.x;depth=v.z;flow=meta.y;
   gl_PointSize=1.;
   if(mode==4){color=vec3(.045,.57,.76);alpha=meta.y>.5?.59:.24;gl_Position.z-=.002;}
   if(mode==5){
     float phase=fract(time*.43+meta.x),d=abs(meta.z-phase);d=min(d,1.-d);
     float pulse=1.-smoothstep(.014,.095,d);
     color=vec3(.14,.85,1.);alpha=pulse;
     gl_PointSize=clamp((2.+5.*pulse)*dpr*f,1.,14.);gl_Position.z-=.006;
   }return;
 }
 vec3 radial=normalize(position+vec3(.001));
 p+=radial*scatter*(.20+.60*rnd)+normal*scatter*.13*sin(rnd*80.);
 p+=normal*.009*sin(time*.8+rnd*30.);
 p.y+=.025*sin(time*.75);
 p=p*.70+vec3(0.,.83,0.);
 vec3 v=model*p,n=normalize(model*normal);
 float f=7.8/(7.8-v.z);
 gl_Position=vec4(v.xy*scale*zoom*f*2./resolution,.25-.20*v.z,1.);
 vec3 light=normalize(vec3(-.7,1.1,1.35)+vec3(pointer*1.1,0.));
 float lit=max(0.,dot(n,light));
 float rim=pow(1.-abs(n.z),2.);
 float band=.5+.5*sin(position.x*3.5+position.y*4.+position.z*3.+time*.85);
 float wave=1.-smoothstep(.02,.32,abs(position.x*.45+position.y*.32+position.z*.26-(fract(time*.19)*2.9-1.45)));
 float speck=.44+.65*rnd*rnd+.33*step(.965,rnd);
 float brightness=(.29+.68*lit+.26*rim+.20*wave)*speck;
 if(inner>.5)brightness=(.12+.13*band+.16*wave)*speck;
 vec3 hue=mix(vec3(.045,.48,1.),vec3(.025,1.,.91),.25+.55*band);
 color=hue*brightness+vec3(.62,.20,.10)*max(0.,brightness-.75);
 alpha=(inner>.5?.59:.91)*(.35+.65*local);
 depth=v.z;along=meta.z;seed=rnd;flow=wave;
 gl_PointSize=clamp((1.15+.70*rnd+inner*.12)*dpr*f*(.68+.32*local),1.,5.);
 if(mode==1){color=vec3(.09,.66,1.);alpha=(.13+.17*wave)*local;gl_Position.z-=.012;}
 if(mode==2){color=mix(vec3(.12,.66,1.),vec3(.28,1.,.95),wave);alpha=(.65+.3*wave)*local;gl_PointSize=clamp((4.+7.*rnd*rnd+wave*2.)*dpr*f,3.,25.);gl_Position.z-=.021;}
}
`;
const fs=`
precision mediump float;
uniform mediump int mode;
uniform mediump float time;
varying mediump vec3 color;
varying mediump float alpha,along,seed,depth,flow;
void main(){
 if(mode==3){gl_FragColor=vec4(color,1.);return;}
 if(mode==4){
   float d=abs(along-fract(time*.43+seed));d=min(d,1.-d);
   float pulse=(1.-smoothstep(.01,.15,d))*flow;
   gl_FragColor=vec4(color*(.8+1.4*pulse),alpha+.27*pulse);return;
 }
 if(mode==5){
   vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.||alpha<.012)discard;
   float core=exp(-14.*r),halo=exp(-4.*r);
   gl_FragColor=vec4(color*(.8*halo+1.5*core),alpha*halo);return;
 }
 if(mode==1){
   float packet=1.-smoothstep(.015,.18,abs(along-fract(time*.54+seed*.72)));
   gl_FragColor=vec4(color*(.75+1.3*packet),alpha+packet*.36);return;
 }
 vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;
 if(mode==2){
   float core=exp(-20.*r),halo=exp(-4.5*r);
   gl_FragColor=vec4(color*(1.3*core+.55*halo)+vec3(.55)*core,alpha*max(core,halo*.67));return;
 }
 float soft=exp(-2.9*r);
 gl_FragColor=vec4(color*(.65+.65*soft),alpha*(1.-smoothstep(.56,1.,r)));
}
`;
let gl=null,program=null,buffers=[],uniforms={},data=null,raf=0,ready=false,failed=false,visible=false;
let width=0,height=0,dpr=1,density=0,baseDensity=0,t=0,elapsed=0,last=0,frameAvg=16,checkAt=0;
let mx=0,my=0,lightX=0,lightY=0,yaw=-.57,pitch=.30,goalYaw=-.57,goalPitch=.30,zoom=1,goalZoom=1,drag=null,manual=false;
let modal=null,modalHome=null,modalOpen=false,explore=null,sceneObserver=null;
function fail(){
  failed=true;ready=false;cancelAnimationFrame(raf);raf=0;
  stage.classList.remove('qc-cloud-live');
  if(explore)explore.hidden=true;
  if(modal?.open)modal.close();
}
function shader(type,src){
 const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const info=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(info)}return s;
}
function buffer(arr){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);return b}
function matrix(y,x){
 const c=Math.cos(y),s=Math.sin(y),a=Math.cos(x),b=Math.sin(x);
 return new Float32Array([c,b*s,-a*s,0,a,b,s,-b*c,a*c]);
}
function resize(){
 const rect=canvas.getBoundingClientRect();if(rect.width<2||rect.height<2)return;
 dpr=Math.min(devicePixelRatio||1,compact.matches?1.35:1.7,Math.sqrt(1550000/Math.max(1,rect.width*rect.height)));
 const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
 if(w!==width||h!==height){width=canvas.width=w;height=canvas.height=h;}
 start();
}
function drawPart(i,mode,count,primitive){
 gl.bindBuffer(gl.ARRAY_BUFFER,buffers[i]);
 for(let a=0;a<3;a++){gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,a*12)}
 gl.uniform1i(uniforms.mode,mode);gl.drawArrays(primitive,0,count);
}
function draw(){
 if(!width||!height||!gl||gl.isContextLost())return false;
 gl.viewport(0,0,width,height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.depthMask(true);gl.enable(gl.BLEND);
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 gl.uniformMatrix3fv(uniforms.model,false,matrix(yaw,pitch));
 gl.uniform2f(uniforms.resolution,width,height);
 gl.uniform2f(uniforms.pointer,lightX,lightY);
 gl.uniform1f(uniforms.scale,Math.min(width/5.15,height/3.85));
 gl.uniform1f(uniforms.zoom,zoom);gl.uniform1f(uniforms.dpr,dpr);
 gl.uniform1f(uniforms.time,t);gl.uniform1f(uniforms.assembly,reduce.matches?1:Math.min(1,elapsed/2.15));
 drawPart(3,3,data.infrastructure.mesh.length/9,gl.TRIANGLES);
 drawPart(0,0,density,gl.POINTS);
 gl.depthMask(false);
 gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 drawPart(1,1,data.lineData.length/9,gl.LINES);drawPart(2,2,data.nodeData.length/9,gl.POINTS);
 drawPart(4,4,data.infrastructure.lines.length/9,gl.LINES);drawPart(5,5,data.infrastructure.packets.length/9,gl.POINTS);
 gl.depthMask(true);gl.disable(gl.BLEND);return true;
}
function active(){return ready&&!failed&&!document.hidden&&(visible||modalOpen)}
function frame(now){
 raf=0;if(!active())return;
 const dt=last?clamp((now-last)/1000,.001,.05):.016;last=now;
 if(!reduce.matches){
   elapsed+=dt;t+=dt;
   frameAvg=frameAvg*.96+dt*1000*.04;
   if(!manual&&!drag){goalYaw=-.57+mx*.38+Math.sin(t*.32)*.07;goalPitch=.30+my*.19}
   const a=1-Math.exp(-dt*7);
   yaw+=(goalYaw-yaw)*a;pitch+=(goalPitch-pitch)*a;zoom+=(goalZoom-zoom)*a;
   lightX+=(mx-lightX)*a;lightY+=(my-lightY)*a;
   if(elapsed>3&&t-checkAt>2.1){checkAt=t;if(frameAvg>25)density=Math.max(compact.matches?16000:30000,Math.floor(density*.8/1000)*1000);else if(frameAvg<18.4)density=Math.min(baseDensity,density+4000)}
 }else{elapsed=2.15;t=0;yaw=goalYaw;pitch=goalPitch;zoom=goalZoom;lightX=mx;lightY=my}
 if(draw()&&!stage.classList.contains('qc-cloud-live')){stage.classList.add('qc-cloud-live');if(explore)explore.hidden=false}
 if(!reduce.matches)raf=requestAnimationFrame(frame);
}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0}
function start(){if(active()&&!raf)raf=requestAnimationFrame(frame)}
function reset(){manual=false;goalYaw=-.57;goalPitch=.30;goalZoom=1;mx=my=0;start()}
function pointer(e){
 if((reduce.matches&&!drag)||e.pointerType==='touch'&&!drag)return;
 const b=canvas.getBoundingClientRect();
 mx=clamp((e.clientX-b.left)/Math.max(1,b.width)*2-1,-1,1);my=clamp(1-(e.clientY-b.top)/Math.max(1,b.height)*2,-1,1);
 if(drag&&drag.id===e.pointerId){manual=true;goalYaw+=(e.clientX-drag.x)*.009;goalPitch=clamp(goalPitch+(e.clientY-drag.y)*.009,-1.42,1.42);drag.x=e.clientX;drag.y=e.clientY}
 start();
}
function controls(){
 explore=stage.querySelector('.qc-cloud-explore');
 hero.addEventListener('pointermove',e=>{if(modalOpen||drag||e.pointerType==='touch'||reduce.matches)return;const b=hero.getBoundingClientRect();mx=clamp((e.clientX-b.left)/Math.max(1,b.width)*2-1,-1,1);my=clamp(1-(e.clientY-b.top)/Math.max(1,b.height)*2,-1,1);start()},{passive:true});
 hero.addEventListener('pointerleave',()=>{if(!modalOpen&&!drag&&!manual){mx=my=0;start()}},{passive:true});
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0||(!modalOpen&&e.pointerType==='touch'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};manual=true;canvas.setPointerCapture(e.pointerId);canvas.classList.add('qc-dragging')});
 canvas.addEventListener('pointermove',pointer,{passive:true});
 function end(e){if(drag&&drag.id===e.pointerId){drag=null;canvas.classList.remove('qc-dragging');if(!modalOpen){manual=false;mx=my=0}start()}}
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,end);
 canvas.addEventListener('pointerleave',()=>{if(!drag&&!modalOpen){mx=my=0;start()}},{passive:true});
 if(!explore||typeof HTMLDialogElement==='undefined'||!('showModal' in HTMLDialogElement.prototype)){explore=null;return;}
 modal=document.createElement('dialog');modal.className='qc-cloud-dialog';modal.setAttribute('aria-label','Exploração da nuvem 3D');
 modal.innerHTML='<div class="qc-cloud-modal-head"><strong>QCloud 3D</strong><button type="button" data-cloud-close aria-label="Fechar visualização">×</button></div><div class="qc-cloud-modal-view"></div><div class="qc-cloud-modal-controls"><button type="button" data-cloud-action="left" aria-label="Girar à esquerda">←</button><button type="button" data-cloud-action="right" aria-label="Girar à direita">→</button><button type="button" data-cloud-action="out" aria-label="Diminuir zoom">−</button><button type="button" data-cloud-action="in" aria-label="Aumentar zoom">+</button><button type="button" data-cloud-action="reset">Restaurar</button></div>';
 document.body.append(modal);modalHome=document.createComment('cloud-canvas');canvas.before(modalHome);
 explore.addEventListener('click',()=>{
   if(failed)return;modalOpen=true;manual=true;modal.querySelector('.qc-cloud-modal-view').append(canvas);modal.showModal();resize();start();
 });
 modal.querySelector('[data-cloud-close]').addEventListener('click',()=>modal.close());
 modal.addEventListener('close',()=>{modalOpen=false;modalHome.after(canvas);reset();resize();explore.focus({preventScroll:true})});
 modal.addEventListener('click',e=>{const b=e.target.closest('[data-cloud-action]');if(!b)return;manual=true;
   const k=b.dataset.cloudAction;if(k==='left')goalYaw-=.3;if(k==='right')goalYaw+=.3;if(k==='in')goalZoom=clamp(goalZoom*1.16,.65,1.65);if(k==='out')goalZoom=clamp(goalZoom/1.16,.65,1.65);if(k==='reset')reset();start()
 });
 modal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();manual=true;goalYaw+=(e.key==='ArrowRight'?.25:-.25);start()}});
 canvas.addEventListener('wheel',e=>{if(!modalOpen)return;e.preventDefault();goalZoom=clamp(goalZoom*Math.exp(-e.deltaY*.001),.65,1.65);start()},{passive:false});
}
function init(){
 if(ready||failed)return;
 try{
   gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:true,powerPreference:'low-power'});
   if(!gl)throw Error('WebGL indisponível');
   const a=shader(gl.VERTEX_SHADER,vs),b=shader(gl.FRAGMENT_SHADER,fs);program=gl.createProgram();gl.attachShader(program,a);gl.attachShader(program,b);
   ['position','normal','meta'].forEach((s,i)=>gl.bindAttribLocation(program,i,s));gl.linkProgram(program);gl.deleteShader(a);gl.deleteShader(b);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
   ['model','resolution','pointer','scale','dpr','time','assembly','zoom','mode'].forEach(s=>uniforms[s]=gl.getUniformLocation(program,s));
   baseDensity=compact.matches?36000:100000;density=baseDensity;data=makeCloud(baseDensity);data.infrastructure=makeInfrastructure();
   buffers=[buffer(data.particles),buffer(data.lineData),buffer(data.nodeData),buffer(data.infrastructure.mesh),buffer(data.infrastructure.lines),buffer(data.infrastructure.packets)];
   ready=true;controls();
   new ResizeObserver(resize).observe(canvas);
   resize();start();
 }catch(e){console.warn('QCloud 3D:',e);fail()}
}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail()});
document.addEventListener('visibilitychange',()=>{document.hidden?stop():start()});
reduce.addEventListener('change',()=>{stop();reset();start()});
if('IntersectionObserver' in window){
 sceneObserver=new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible){if(!ready&&!failed){if('requestIdleCallback' in window)requestIdleCallback(init,{timeout:450});else setTimeout(init,0)}else start()}else if(!modalOpen)stop()},{rootMargin:'100px'});
 sceneObserver.observe(stage);
}else{visible=true;setTimeout(init,0)}
})();
