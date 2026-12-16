"use strict";
// Local point data: 3 x int16, octahedral normal, sky visibility (zero inside), seed.
function unpack(buffer){
 const [signature,total,nodes,links]=new Uint32Array(buffer,0,4);
 if(signature!==0x3446544e||total!==500000||buffer.byteLength!==16+10*(total+nodes)+2*links) throw Error('Dados 3D incompletos.');
 const h=new Int16Array(buffer,16),b=new Uint8Array(buffer,16),stride=9;
 const pts=new Float32Array((total+nodes)*stride);
 for(let i=0,k=0;i<total+nodes;i++,k+=stride){
   const j=i*10;
   let x=(b[j+6]-128)/127,y=(b[j+7]-128)/127,z=1-Math.abs(x)-Math.abs(y);
   const t=Math.max(0,-z); x+=x<0?t:-t;y+=y<0?t:-t;
   const scale=1/Math.sqrt(x*x+y*y+z*z);
   pts[k]=h[5*i]/15800;pts[k+1]=h[5*i+1]/15800;pts[k+2]=h[5*i+2]/15800;
   pts[k+3]=x*scale;pts[k+4]=y*scale;pts[k+5]=z*scale;
   pts[k+6]=b[j+8]/254;pts[k+7]=b[j+9]/255;pts[k+8]=((Math.imul(i,1664525)+1013904223)>>>0)/4294967296;
 }
 return {pts,total,nodes,index:new Uint16Array(buffer,16+(total+nodes)*10,links)};
}
const cloudVS=`
precision highp float;
attribute vec3 center,normal,attr;
uniform mat3 model;
uniform vec2 view,offset,pointer;
uniform float unit,clock,spread,cutoff,point,light,pulse,pixel;
uniform highp int layer;
varying mediump vec3 rgb;
varying mediump float alpha,edgeDepth;
void main(){
 float ao=attr.x,rnd=attr.y,seed=attr.z;
 bool inner=ao<0.001;
 vec3 world=center;
 float phase=clock*1.08+rnd*41.7;
 float fl=sin(phase)*.5+.5;
 float eject=smoothstep(.0,1.,spread);
 float co=cos((seed-.5)*eject*3.4),si=sin((seed-.5)*eject*3.4);
 vec3 dir=normalize(mix(normal,normalize(center+vec3(.001)),.66));
 world+=dir*(eject*(.22+1.05*rnd)+.0023*fl);
 world.xz=mat2(co,si,-si,co)*world.xz;
 vec3 pos=model*world,n=model*normal;
 float f=9.5/(9.5-pos.z),ns=n.z;
 vec2 obj=pos.xy*unit*f;
 float coord=pos.z;edgeDepth=cutoff-coord;
 if((coord>cutoff && layer!=1)|| (layer!=0 && spread>.62)){gl_Position=vec4(3.,3.,2.,1.);gl_PointSize=1.;rgb=vec3(0.);alpha=0.;return;}
 float dep=.26-.16*pos.z;
 gl_Position=vec4((obj+offset)*2./view,dep,1.);
 vec3 l=normalize(vec3(-.72,1.04,.91)+vec3(pointer*1.45,0.)-pos*.18);
 float lam=max(dot(n,l),0.);
 float rim=pow(max(1.-abs(ns),0.),2.);
 float wave=abs(center.z*.56-center.y*.16+.17*sin(center.x*5.)-pulse);
 float impulse=1.-smoothstep(.0,.37,wave);
 float band=.5+.5*sin(center.x*2.9+center.y*4.6+sin(center.z*5.2)+clock*.57);
 float speck=.24+.70*rnd*rnd+.38*step(.936,rnd);
 float vis=.09+.91*pow(ao,1.27);
 float luminance=vis*(.34+.73*lam+.13*max(0.,ns)+.52*rim)*(.84+.23*pos.z);
 float delta=cutoff-pos.z;
 float plane=(1.-smoothstep(.0,.14,delta))*step(cutoff,1.77);
 if(inner){
   luminance=(.135+.19*band+.60*plane)*(.75+pos.z*.15);
   speck=.38+.54*rnd;
 }
 float glow=(luminance+impulse*(.17+.64*vis)+eject*.24)*speck*light;
 vec3 cool=vec3(.043,.55,1.21),warm=vec3(.03,1.03,1.16);
 vec3 hue=mix(cool,warm,.15+.56*band+.22*fl);
 hue=mix(hue,vec3(.12,1.40,1.),max(impulse,plane));
 rgb=hue*glow+max(0.,glow-.48)*vec3(1.26,.45,.33);
 float diameter=point*f*(.77+.46*seed)*(inner?1.31:1.)*(1.-eject*.42);
 gl_PointSize=clamp(diameter,1.25,18.);
 alpha=.98-eject*.19;
 if(layer>0){
   float intensity=(.33+.80*pow(fl,3.)+.95*impulse)*(.24+1.45*rnd*rnd);
   rgb=mix(vec3(.2,.69,1.),vec3(.26,1.,.88),band)*light;
   alpha=(1.-smoothstep(.0,.65,spread))*(.42+.58*max(0.,ns));
   if(layer==1){alpha*=.16+.36*impulse;gl_Position.z-=.004;}
   if(layer==2){
     gl_Position.z-=.008;
     gl_PointSize=clamp((6.+14.*rnd*rnd)*f*pixel*(1.+impulse*.6),3.,68.);
     alpha*=intensity;
   }
 }
}`;
const cloudFS=`
precision mediump float;
varying mediump vec3 rgb;
varying mediump float alpha,edgeDepth;
uniform highp int layer;
void main(){
 if(layer==1){if(edgeDepth<0.)discard;gl_FragColor=vec4(rgb,alpha);return;}
 vec2 uv=gl_PointCoord*2.-1.;
 float r=dot(uv,uv);if(r>1.)discard;
 if(layer==0){
    float c=exp(-2.7*r);
    gl_FragColor=vec4(rgb*(.34+1.05*c),alpha*(1.-smoothstep(.56,1.,r)));
 }else{
    float pin=exp(-64.*r),soft=exp(-5.*r);
    gl_FragColor=vec4(rgb*(1.9*pin+.27*soft)+vec3(.70*pin),alpha);
 }
}`;
const flatVS=`attribute vec2 xy;varying highp vec2 uv;void main(){gl_Position=vec4(xy,0.,1.);uv=xy*.5+.5;}`;
const flatFS=`
precision highp float;
varying highp vec2 uv;uniform vec2 stepUV;
uniform sampler2D source,blur;
uniform int mode;
vec3 average(sampler2D tex,vec2 d) {
 vec3 col=texture2D(tex,uv).rgb*4.;
 col+=2.*(texture2D(tex,uv+vec2(d.x,0.)).rgb+texture2D(tex,uv-vec2(d.x,0.)).rgb
 +texture2D(tex,uv+vec2(0.,d.y)).rgb+texture2D(tex,uv-vec2(0.,d.y)).rgb);
 col+=texture2D(tex,uv-d).rgb+texture2D(tex,uv+d).rgb+texture2D(tex,uv+vec2(-d.x,d.y)).rgb+texture2D(tex,uv+vec2(d.x,-d.y)).rgb;
 return col*.0625;
}
void main(){
 if(mode==0){gl_FragColor=vec4(average(source,stepUV),1.);return;}
 vec3 core=texture2D(source,uv).rgb;
 vec3 halo=texture2D(blur,uv).rgb*.48+average(blur,stepUV)*.53;
 vec3 color=core+halo*vec3(.69,.91,1.11);
 gl_FragColor=vec4(color,1.);
}`;
function gpu(canvas,gl,data){
 const {pts,total,nodes,index}=data;
 function program(vs,fs,names){
   const p=gl.createProgram();
   for(const [type,code] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
     const s=gl.createShader(type);gl.shaderSource(s,code);gl.compileShader(s);
     if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
     gl.attachShader(p,s);gl.deleteShader(s);
   }
   names.forEach((name,i)=>gl.bindAttribLocation(p,i,name));gl.linkProgram(p);
   if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
   const vars={};
   for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
    const n=gl.getActiveUniform(p,i).name;vars[n]=gl.getUniformLocation(p,n);
   }
   return [p,vars];
 }
 const [cloud,u]=program(cloudVS,cloudFS,['center','normal','attr']),[filter,v]=program(flatVS,flatFS,['xy']);
 function buffer(array,type=gl.ARRAY_BUFFER){
   const b=gl.createBuffer();gl.bindBuffer(type,b);gl.bufferData(type,array,gl.STATIC_DRAW);return b;
 }
 const cloudBuf=buffer(pts),elements=buffer(index,gl.ELEMENT_ARRAY_BUFFER),quad=buffer(new Float32Array([-1,-1,3,-1,-1,3]));
 function surface(depth){
   const tex=gl.createTexture(),fb=gl.createFramebuffer(),rb=depth?gl.createRenderbuffer():null;
   gl.bindTexture(gl.TEXTURE_2D,tex);
   for(let dir of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,dir,gl.CLAMP_TO_EDGE);
   for(let filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR);
   return {tex,fb,resize(w,h){
     gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
     gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
     if(rb){gl.bindRenderbuffer(gl.RENDERBUFFER,rb);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,rb)}
     if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Memória de vídeo insuficiente');
   }};
 }
 const main=surface(true),small=surface(false);
 gl.clearColor(0,0,0,1);gl.depthFunc(gl.LEQUAL);
 let w=0,h=0;
 function useVertices(base){
  for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,base*36+i*12)}
 }
 return function draw(s){
  const {width:W,height:H}=canvas,dw=Math.max(1,W>>2),dh=Math.max(1,H>>2);
  if(W!==w||H!==h){w=W;h=H;main.resize(w,h);small.resize(dw,dh)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,main.fb);gl.viewport(0,0,w,h);
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(cloud);
  gl.bindBuffer(gl.ARRAY_BUFFER,cloudBuf);useVertices(0);
  gl.uniform2f(u.view,w,h);gl.uniform2f(u.offset,s.x,s.y);
  gl.uniform2f(u.pointer,s.mx,s.my);gl.uniformMatrix3fv(u.model,false,s.matrix);
  for(const key of ['unit','clock','spread','cutoff','point','light','pulse','pixel'])gl.uniform1f(u[key],s[key]);
  gl.uniform1i(u.layer,0);gl.drawArrays(gl.POINTS,0,s.n);
  gl.depthMask(false);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);useVertices(total);
  gl.uniform1i(u.layer,1);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.drawElements(gl.LINES,index.length,gl.UNSIGNED_SHORT,0);
  gl.uniform1i(u.layer,2);gl.drawArrays(gl.POINTS,0,nodes);
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
  gl.useProgram(filter);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindFramebuffer(gl.FRAMEBUFFER,small.fb);gl.viewport(0,0,dw,dh);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,main.tex);
  gl.uniform1i(v.source,0);gl.uniform1i(v.blur,0);
  gl.uniform2f(v.stepUV,1.42/w,1.42/h);gl.uniform1i(v.mode,0);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,small.tex);gl.uniform1i(v.blur,1);gl.uniform1i(v.mode,1);
  gl.uniform2f(v.stepUV,2.35/dw,2.35/dh);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.activeTexture(gl.TEXTURE0);
 };
}

// Canvas path for computers with WebGL turned off. Same 3D positions and depth ordering.
function cpu(canvas,data){
 const ctx=canvas.getContext("2d",{alpha:false}),{pts:p,total,nodes,index}=data;
 const glow=document.createElement("canvas"),g=glow.getContext("2d");
 let oldW,oldH,img,depth;
 const xy=new Float32Array(nodes*3);
 function circle(r){
   const a=[];for(let y=-Math.ceil(r);y<=r;y++)for(let x=-Math.ceil(r);x<=r;x++){
    let d=(x*x+y*y)/(r*r);if(d<=1)a.push(x,y,.31+1.12*Math.exp(-2.5*d))
   }return a
 }
 return function draw(s){
  const w=canvas.width,h=canvas.height,m=s.matrix;
  if(oldW!==w||oldH!==h){
   img=ctx.createImageData(w,h);depth=new Float32Array(w*h);
   glow.width=Math.ceil(w/4);glow.height=Math.ceil(h/4);
   oldW=w;oldH=h;
  }
  const pix=img.data;
  new Uint32Array(pix.buffer).fill(0xff000000);depth.fill(-20);
  const size=Math.min(7,Math.max(.85,s.point*.48*(1-s.spread*.46))),brush=[circle(size*.81),circle(size),circle(size*1.2),circle(size*1.4)];
  const lx=-.72+1.45*s.mx,ly=1.04+1.45*s.my,q=1/Math.hypot(lx,ly,.91),cx=w/2+s.x,cy=h/2-s.y;
  for(let j=0;j<s.n+nodes;j++){
    const extra=j>=s.n,k=(extra?total+j-s.n:j)*9;
    let x=p[k],y=p[k+1],z=p[k+2];
    const nx=p[k+3],ny=p[k+4],nz=p[k+5],ao=p[k+6],r=p[k+7],seed=p[k+8];
    if(s.spread>.002){
     let dd=s.spread*(.22+1.05*r),rad=.66/Math.max(.01,Math.hypot(x,y,z));
     x+=(x*rad+nx*.34)*dd;y+=(y*rad+ny*.34)*dd;z+=(z*rad+nz*.34)*dd;
     const a=(seed-.5)*s.spread*3.4,co=Math.cos(a),si=Math.sin(a),tx=x*co-z*si;z=x*si+z*co;x=tx;
    }
    const Z=m[2]*x+m[5]*y+m[8]*z,F=9.5*s.unit/(9.5-Z);
    const X=(cx+F*(m[0]*x+m[3]*y+m[6]*z))|0,Y=(cy-F*(m[1]*x+m[4]*y+m[7]*z))|0;
    const iw=Y*w+X;
    if(extra){
     const l=(j-s.n)*3;xy[l]=X;xy[l+1]=Y;xy[l+2]=Z<=s.cutoff&&Z+.065>depth[iw]?1:0;continue
    }
    if(Z>s.cutoff||X<10||X>=w-10||Y<10||Y>=h-10||Z<depth[iw]-.1)continue;
    const dx=m[0]*nx+m[3]*ny+m[6]*nz,dy=m[1]*nx+m[4]*ny+m[7]*nz,dz=m[2]*nx+m[5]*ny+m[8]*nz;
    const lam=Math.max(0,(dx*lx+dy*ly+dz*.91)*q),rim=1-Math.abs(dz);
    const vi=.09+.91*ao*ao**.27,b=.5+.5*Math.sin(2.9*x+y*4.6+z+s.clock*.55);
    const imp=Math.max(0,1-Math.abs(z*.56-y*.16+.17*Math.sin(x*5)-s.pulse)*3);
    let lum=ao?vi*(.36+.68*lam+.14*Math.max(0,dz)+.58*rim*rim)*(.87+Z*.21):(.135+b*.19+.54*(s.cutoff-Z<.20));
    let light=(lum+s.spread*.12+imp*.53)*(.28+.65*r*r+.31*(r>.936))*s.light;
    const R=255*(.05*light+Math.max(0,light-.48)*1.2),G=255*(.69+.28*b+imp*.55)*light,B=255*(1.14-imp*.32)*light;
    const stamp=brush[ao?Math.floor(seed*3):3];
    for(let t=0;t<stamp.length;t+=3){
      const ii=iw+stamp[t]+w*stamp[t+1];if(Z<depth[ii])continue;
      depth[ii]=Z;
      const a=stamp[t+2];pix[ii*4]=R*a;pix[ii*4+1]=G*a;pix[ii*4+2]=B*a;
    }
  }
  ctx.putImageData(img,0,0);ctx.globalCompositeOperation='lighter';
  if(s.spread<.55){
   ctx.strokeStyle='rgba(60,200,248,.15)';ctx.beginPath();
   for(let i=0;i<index.length;i+=2){
     const a=index[i]*3,b=index[i+1]*3;
     if(xy[a+2]&&xy[b+2]){ctx.moveTo(xy[a],xy[a+1]);ctx.lineTo(xy[b],xy[b+1])}
   }ctx.stroke();
   ctx.fillStyle='rgb(123,245,255)';
   for(let i=0;i<nodes;i++)if(xy[i*3+2]){
      const r=p[9*(total+i)+7],size=(.69+2.6*r*r)*s.pixel;
      ctx.globalAlpha=Math.min(1,(.52+.44*Math.sin(s.clock+r*41))*s.light*(1-s.spread));
      ctx.fillRect(xy[i*3]-size*.5,xy[i*3+1]-size*.5,size,size);
   }
  }
  g.drawImage(canvas,0,0,glow.width,glow.height);ctx.globalAlpha=.9;ctx.filter='blur(4px)';ctx.drawImage(glow,0,0,w,h);
  ctx.globalAlpha=1;ctx.filter='none';ctx.globalCompositeOperation='source-over';
 };
}
