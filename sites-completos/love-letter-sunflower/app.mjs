// Letter geometry and interaction: original TFBuilder implementation.
// Rose model and WebGL renderer adapted from FORM//FLUX (c) 2026 Sxnjiq, MIT.
import {makeSunflower,alphabet,smooth,mix} from './model.mjs';
const $=id=>document.getElementById(id),experience=$('experience'),stage=$('stage'),envelope=$('envelope'),ec=envelope.getContext('2d'),front=$('envelope-front'),fc=front.getContext('2d'),paper=$('letter'),sculpture=$('sculpture'),canvas=$('fallback'),ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,embedded=window.top!==window,small=matchMedia('(max-width:740px)').matches||navigator.deviceMemory<=4;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),rand=i=>((Math.sin(i*137.12+17.2)*43758.5453)%1+1)%1,ease=x=>1-(1-clamp(x))**3;
const MESSAGE=$('message-accessible').textContent.trim(),letters=Array.from(MESSAGE);
let scene='sealed',clock=reduced||embedded?2.5:0,last=performance.now(),lastDraw=0,dirty=true,visible=true,px=0,py=0,ax=0,ay=0,data=null,renderGPU=null,preparing=false,messageDone=false,lastText=-1,lastFallback=0,sunflowerReady=false;
const state={time:0,bloom:0,scatter:0,yaw:-.48,pitch:.30,zoom:1};
const parts=[
 {verts:[[-1.72,-1],[1.72,-1],[1.72,1],[-1.72,1]],z:-.015,shade:2,fill:'#443039'},
 {verts:[[-1.72,1],[0,-.13],[-1.72,-1]],z:.025,shade:4,fill:'#624955'},
 {verts:[[1.72,1],[0,-.13],[1.72,-1]],z:.032,shade:3,fill:'#513c47'},
 {verts:[[-1.72,-1],[1.72,-1],[0,.12]],z:.06,shade:4,fill:'#634953'},
 {verts:[[-1.72,1],[1.72,1],[0,-.15]],z:.09,shade:6,fill:'#80616a',flap:true}
];
const heart=[];for(let i=0;i<96;i++){const t=i/96*2*Math.PI;heart.push([.39*16*Math.sin(t)**3/17,-.17+.39*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/17])}
function inside(x,y,poly){let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes}return yes}
const symbols='0123456789abcdefghijklmnopqrstuvwxyz{}[]()<>/.:;=+-*#@';
const envParts=[...parts,{verts:heart,z:.15,shade:9,fill:'#721c38',heart:true}].map((part,index)=>{
 const xs=part.verts.map(p=>p[0]),ys=part.verts.map(p=>p[1]),step=small?.063:.043,points=[];
 for(let y=Math.min(...ys)+step*.5;y<Math.max(...ys);y+=step)for(let x=Math.min(...xs)+step*.5;x<Math.max(...xs);x+=step){if(!inside(x,y,part.verts))continue;const i=points.length+index*5000,seed=rand(i);points.push({x,y,seed,i,ch:Math.floor(rand(i+900)*symbols.length),shade:part.heart?8+Math.floor(3*clamp(.4+(-x+y+.15)*.8+rand(i+51)*.45)):clamp(part.shade+Math.floor(rand(i+51)*3)-1,0,7)});}
 return {...part,points};
});
const envAtlas=document.createElement('canvas'),et=24,ecols=16,erows=Math.ceil(symbols.length/ecols),palette=['#67545a','#8c747a','#a68b91','#bb9ea2','#d2b3b3','#e5c4bd','#f4d8ca','#fff0dd','#9c2949','#d44d72','#ff95b0'];
envAtlas.width=ecols*et;envAtlas.height=erows*et*palette.length;const ac=envAtlas.getContext('2d');ac.font='bold 19px monospace';ac.textAlign='center';ac.textBaseline='middle';
palette.forEach((color,k)=>{ac.fillStyle=color;[...symbols].forEach((c,j)=>ac.fillText(c,(j%ecols+.5)*et,((k*erows+Math.floor(j/ecols))+.52)*et))});
function drawEnvelope(){
 if(!ec)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;const d=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*d),ch=Math.round(h*d);if(envelope.width!==cw||envelope.height!==ch){envelope.width=cw;envelope.height=ch}ec.setTransform(d,0,0,d,0,0);ec.clearRect(0,0,w,h);if(front.width!==cw||front.height!==ch){front.width=cw;front.height=ch}fc.setTransform(d,0,0,d,0,0);fc.clearRect(0,0,w,h);
 let open=scene==='sealed'?0:scene==='opening'?smooth(0,1.18,clock):1;
 const formed=scene==='sealed'?smooth(0,2.35,clock):1,spread=scene==='flower'?smooth(0,.65,clock):0,scale=Math.min(w/(small?4.05:4.4),h/4.65)*(1-.27*open),centerY=h*(.325+.475*open);
 const yaw=.015+ax*.13*(1-open),pitch=.015+ay*.065*(1-open),cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),angle=open*Math.PI*.91;
 function project(x,y,z,part){if(part.flap){const v=1-y;y=1-v*Math.cos(angle);z+=v*Math.sin(angle)}
 const xx=x*cy+z*sy,zz=-x*sy+z*cy,yy=y*cx-zz*sx,depth=y*sx+zz*cx,p=7/(7-depth);return [w/2+xx*scale*p,centerY-yy*scale*p,p]}
 let layer=ec;
 function face(part,opaque=false){
  if(part.heart&&open>.6)return;
  const alpha=part.heart?1-smooth(0,.55,open):1;
  if(alpha<=0)return;const fill=smooth(.45,1,formed)*(1-spread)*alpha;
  if(fill>0){layer.globalAlpha=opaque?1:fill*.91;layer.fillStyle=part.fill;layer.beginPath();part.verts.forEach(([x,y],i)=>{const p=project(x,y,part.z,part);if(i)layer.lineTo(p[0],p[1]);else layer.moveTo(p[0],p[1])});layer.closePath();layer.fill();layer.strokeStyle=part.heart?'#e05e7c66':'#f5c6d04d';layer.lineWidth=part.heart?1.5:.65;layer.stroke()}
  for(const pt of part.points){
   const k=scene==='sealed'?clamp((formed-pt.seed*.28)/(.72)):1;if(k<=0)continue;const a=1-ease(k),scatter=spread*(.25+pt.seed);let x=pt.x+a*(Math.cos(pt.i*2.3)*2.4+pt.x*.4)+scatter*Math.cos(pt.i*2),y=pt.y+a*Math.sin(pt.i*1.7)*1.7+scatter*Math.sin(pt.i*1.3),z=part.z+a*(pt.seed-.5)*1.8;
   if(part.heart&&open>0){x+=Math.sin(pt.i)*open*.23;y+=Math.cos(pt.i*1.3)*open*.23;}
   const p=project(x,y,z,part),size=Math.max(2.1,scale*(small?.064:.046)*p[2]*1.12);layer.globalAlpha=alpha*smooth(0,.25,k)*(1-spread)*(.73+.27*pt.seed);layer.drawImage(envAtlas,(pt.ch%ecols)*et,(pt.shade*erows+Math.floor(pt.ch/ecols))*et,et,et,p[0]-size/2,p[1]-size/2,size,size);
  }
 }
 const extraction=scene==='opening'&&clock>=1.15||scene==='letter';
 if(extraction){
   // The paper is physically occluded by a second canvas containing the pocket.
   face(envParts[4]);face(envParts[0]);layer=fc;face(envParts[0],true);for(let i=1;i<4;i++)face(envParts[i]);
   const p=scene==='letter'?1:smooth(1.15,2.95,clock),top=centerY-scale, pw=paper.offsetWidth||1,ph=paper.offsetHeight||1;
   const startScale=Math.min(.88,scale*2.95/pw,scale*1.70/ph);
   const endScale=Math.min(1,Math.max(.65,(top-30)/ph)),endY=top-12-ph*endScale/2;
   paper.style.setProperty('--paper-y',mix(centerY,endY,p)+'px');
   paper.style.setProperty('--paper-scale',mix(startScale,endScale,smooth(.22,1,p)));
   paper.style.setProperty('--paper-opacity','1');
 }else{if(open>.5)face(envParts[4]);for(let i=0;i<4;i++)face(envParts[i]);if(open<=.5)face(envParts[4]);face(envParts[5]);}
 ec.globalAlpha=fc.globalAlpha=1;
}
const tile=30,cols=16,rows=6,bins=8,sprite=document.createElement('canvas');sprite.width=cols*tile;sprite.height=rows*tile*bins*3;const sc=sprite.getContext('2d');sc.font='bold 24px monospace';sc.textAlign='center';sc.textBaseline='middle';
for(let kind=0;kind<3;kind++)for(let b=0;b<bins;b++){const t=b/(bins-1);sc.fillStyle=kind===1?'rgb('+Math.round(31+97*t)+','+Math.round(80+165*t)+','+Math.round(48+133*t)+')':kind===2?'rgb('+Math.round(73+137*t)+','+Math.round(35+95*t)+','+Math.round(18+36*t)+')':'rgb('+Math.round(173+82*t)+','+Math.round(80+151*t)+','+Math.round(12+64*t)+')';for(let i=0;i<alphabet.length;i++)sc.fillText(alphabet[i],(i%cols+.5)*tile,((kind*bins+b)*rows+Math.floor(i/cols)+.51)*tile)}
let glist=[];function cacheGlyphs(){glist=data.glyphs.filter((_,i)=>i%2===0).map(g=>({...g,ox:.22*Math.sin(g.seed*43),oy:.20*Math.cos(g.seed*29),oz:.22*Math.sin(g.seed*73),arcX:Math.cos(g.seed*15)}));}
function fallback(){
 const w=sculpture.clientWidth,h=sculpture.clientHeight;if(!w||!h||!ctx)return;const d=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*d),ch=Math.round(h*d);if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const cy=Math.cos(state.yaw),sy=Math.sin(state.yaw),cx=Math.cos(state.pitch),sx=Math.sin(state.pitch),scale=Math.min(h/3.22,w/2.1)*state.zoom,cells=4,gw=Math.ceil(w/cells),gh=Math.ceil(h/cells),depthMap=new Float32Array(gw*gh).fill(-100),pts=[];
 for(const g of glist){const q=clamp((state.time-g.arrival)/.95);if(q<=0)continue;const e=1-(1-q)**3,arc=Math.sin(Math.PI*q)*.13;let x=mix(g.a[0],g.b[0],state.bloom),y=mix(g.a[1],g.b[1],state.bloom),z=mix(g.a[2],g.b[2],state.bloom);
 if(g.seed<.2){x=mix((g.seed-.1)*4,x,e);y=mix(-2.35,y,e);z*=e}else{x+=g.ox*(1-e);y+=g.oy*(1-e);z+=g.oz*(1-e)}x+=arc*g.arcX;y+=arc+.53;const xx=x*cy+z*sy,zz=-x*sy+z*cy,yy=y*cx-zz*sx,depth=y*sx+zz*cx,pers=5.2/(5.2-depth),px=w*.5+xx*scale*pers,py=h*.49-yy*scale*pers;
 if(px<0||py<0||px>=w||py>=h)continue;const c=Math.floor(py/cells)*gw+Math.floor(px/cells);depthMap[c]=Math.max(depthMap[c],depth);pts.push({px,py,depth,c,g,q,pers})}
 pts.sort((a,b)=>a.depth-b.depth);
 for(const p of pts){if(p.depth<depthMap[p.c]-.37&&p.q>.95)continue;const g=p.g,t=clamp(g.tone*.70+.3*clamp((p.depth+.9)/1.8)),b=Math.round(t*(bins-1)),sz=Math.max(3.3,scale*g.size*p.pers*.94);ctx.globalAlpha=Math.min(1,p.q*2)*(.60+.40*clamp((p.depth+.9)/1.8));ctx.drawImage(sprite,(g.char%cols)*tile,((g.kind*bins+b)*rows+Math.floor(g.char/cols))*tile,tile,tile,p.px-sz/2,p.py-sz/2,sz,sz)}
 ctx.globalAlpha=1;
}

function makeAtlas(T){const c=document.createElement('canvas'),cell=64;c.width=16*cell;c.height=6*cell;const c2=c.getContext('2d');c2.clearRect(0,0,c.width,c.height);c2.fillStyle='white';c2.font='bold 53px monospace';c2.textAlign='center';c2.textBaseline='middle';for(let i=0;i<alphabet.length;i++)c2.fillText(alphabet[i],(i%16+.5)*cell,(Math.floor(i/16)+.51)*cell);const t=new T.CanvasTexture(c);t.minFilter=T.LinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=false;return t;}
function initGPU(T){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:!small,powerPreference:'low-power'});renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(devicePixelRatio||1,small?1.3:1.8));$('gpu').append(renderer.domElement);
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(38,1,.1,40),group=new T.Group();scene.add(group);
 const uni={uTime:{value:12},uBloom:{value:1},uScatter:{value:0}};
 const attrs=(geo,name,values,n,inst=false)=>geo.setAttribute(name,new (inst?T.InstancedBufferAttribute:T.Float32BufferAttribute)(inst?new Float32Array(values):values,n));
 const sg=new T.BufferGeometry(),s=data.surface;
 attrs(sg,'position',s.open,3);attrs(sg,'aBud',s.bud,3);attrs(sg,'aBirth',s.birth,1);attrs(sg,'aKind',s.kind,1);attrs(sg,'aTone',s.tone,1);attrs(sg,'aNorm',s.normal,3);sg.setIndex(s.indices);
 const sv='uniform float uTime,uBloom,uScatter;attribute vec3 aBud,aNorm;attribute float aBirth,aKind,aTone;varying float vBirth,vKind,vTone,vLight;void main(){vec3 p=mix(aBud,position,uBloom);p.y+=.53;vec3 n=normalize(normalMatrix*aNorm);vLight=.38+.62*abs(dot(n,normalize(vec3(-.45,.85,.6))));vBirth=aBirth;vKind=aKind;vTone=aTone;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
 const sf='uniform float uTime,uScatter;varying float vBirth,vKind,vTone,vLight;void main(){if(uTime<vBirth+.8 || uScatter>.08)discard;vec3 petal=mix(vec3(.32,.13,.008),vec3(.48,.27,.015),vTone);vec3 leaf=mix(vec3(.015,.055,.035),vec3(.035,.15,.08),vTone);gl_FragColor=vec4((vKind>1.5?mix(vec3(.10,.037,.01),vec3(.27,.13,.035),vTone):mix(petal,leaf,vKind))*vLight,1.);}';
 const surfaces=new T.Mesh(sg,new T.ShaderMaterial({uniforms:uni,vertexShader:sv,fragmentShader:sf,side:T.DoubleSide}));surfaces.frustumCulled=false;group.add(surfaces);
 const geo=new T.InstancedBufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));geo.setIndex([0,1,2,0,2,3]);
 const g=data.glyphs;for(const [name,key,n] of [['aBud','a',3],['aOpen','b',3],['aTangent','t',3],['aNorm','n',3],['aBirth','arrival',1],['aKind','kind',1],['aTone','tone',1],['aSeed','seed',1],['aGlyph','char',1],['aSize','size',1]])attrs(geo,name,g.flatMap(x=>x[key]),n,true);
 geo.instanceCount=g.length;
 const gu={...uni,uAtlas:{value:makeAtlas(T)}};
 const gv='uniform float uTime,uBloom,uScatter;attribute vec3 aBud,aOpen,aTangent,aNorm;attribute float aBirth,aKind,aTone,aSeed,aGlyph,aSize;varying vec2 vUv;varying float vKind,vTone,vLight,vAlpha,vGlyph;void main(){vec3 home=mix(aBud,aOpen,uBloom);float k=clamp((uTime-aBirth)/.95,0.,1.);float e=1.-pow(1.-k,3.);vec3 nearPos=home+.22*vec3(sin(aSeed*43.),cos(aSeed*29.),sin(aSeed*73.));vec3 source=vec3((aSeed-.1)*4.,-2.35,0.);vec3 p=mix(aSeed<.2?source:nearPos,home,e);float arc=sin(3.14159*k)*.13;p+=vec3(arc*cos(aSeed*15.),arc,0.);p+=uScatter*(aNorm+vec3(.4*sin(aSeed*59.),.5,.3*cos(aSeed*22.)));p.y+=.53;vec3 n=normalize(normalMatrix*aNorm);vec3 t=normalize(normalMatrix*aTangent);vec3 b=normalize(cross(n,t));vec4 mv=modelViewMatrix*vec4(p,1.);vec3 offset=t*position.x*aSize*.86+b*position.y*aSize;mv.xyz+=mix(vec3(position.xy*aSize,0.),offset,.72);mv.z+=.012;gl_Position=projectionMatrix*mv;vAlpha=smoothstep(0.,.5,k);vUv=uv;vKind=aKind;vTone=aTone;vGlyph=aGlyph;vLight=.48+.52*abs(dot(n,normalize(vec3(-.45,.85,.6))));}';
 const gf='uniform sampler2D uAtlas;varying vec2 vUv;varying float vKind,vTone,vLight,vAlpha,vGlyph;void main(){vec2 tile=vec2(mod(vGlyph,16.),floor(vGlyph/16.));vec2 uv2=vec2((tile.x+vUv.x)/16.,1.-(tile.y+1.-vUv.y)/6.);float a=texture2D(uAtlas,uv2).a*vAlpha;if(a<.28)discard;vec3 petal=mix(vec3(.75,.26,.025),vec3(1.,.93,.36),vTone);vec3 leaf=mix(vec3(.09,.45,.26),vec3(.46,.92,.67),vTone);gl_FragColor=vec4((vKind>1.5?mix(vec3(.33,.12,.04),vec3(.93,.64,.17),vTone):mix(petal,leaf,vKind))*vLight,1.);}';
 const chars=new T.Mesh(geo,new T.ShaderMaterial({uniforms:gu,vertexShader:gv,fragmentShader:gf,side:T.DoubleSide}));chars.frustumCulled=false;group.add(chars);
 const resize=()=>{const w=sculpture.clientWidth,h=sculpture.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true};
 const draw=()=>{uni.uTime.value=state.time;uni.uBloom.value=state.bloom;uni.uScatter.value=state.scatter;group.rotation.set(state.pitch,state.yaw,0,'YXZ');camera.position.set(0,0,Math.max(4.5,4.5/camera.aspect*.66)/state.zoom);camera.lookAt(0,0,0);renderer.render(scene,camera)};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderGPU=null;sculpture.classList.remove('gpu-ready');renderer.domElement.remove();dirty=true});
 resize();draw();sculpture.classList.add('gpu-ready');return {draw,resize};
}

function prepareSunflower(){if(data||preparing)return;preparing=true;try{data=makeSunflower(small||embedded);cacheGlyphs();sunflowerReady=true;sculpture.classList.add('render-ready');fallback();dirty=true;}catch(e){console.warn('Modelo 3D indisponível',e);sculpture.classList.add('poster-only');return}import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{try{renderGPU=initGPU(T)}catch(e){$('gpu').replaceChildren();sculpture.classList.remove('gpu-ready');console.warn('WebGL indisponível; usando Canvas',e)}dirty=true}).catch(()=>{dirty=true})}
function setScene(next){scene=next;clock=0;last=performance.now();experience.dataset.scene=next;experience.classList.remove('flower-complete');document.querySelectorAll('.progress span').forEach((el,i)=>el.classList.toggle('on',i===(next==='sealed'||next==='opening'?0:next==='letter'?1:2)));dirty=true}
function openLetter(){if(scene!=='sealed')return;setScene('opening');paper.style.setProperty('--paper-opacity','0');paper.hidden=false;paper.setAttribute('aria-hidden','true');$('message').textContent='';$('reveal').disabled=true;experience.classList.remove('message-complete');$('open').disabled=true;$('envelope-hit').disabled=true;$('intro').setAttribute('aria-hidden','true');$('status').textContent='Abrindo a carta';if(reduced)showLetter()}
function showLetter(){setScene('letter');$('letter').hidden=false;$('letter').removeAttribute('aria-hidden');$('message').textContent='';$('reveal').disabled=true;messageDone=false;lastText=-1;$('status').textContent='Carta aberta';$('letter-title').setAttribute('tabindex','-1');$('letter-title').focus({preventScroll:true});if(reduced){$('message').textContent=MESSAGE;$('reveal').disabled=false;messageDone=true;experience.classList.add('message-complete')}setTimeout(()=>{if(scene==='letter'&&!data)prepareSunflower()},700)}
function reveal(){if(scene!=='letter'||!messageDone)return;state.time=0;state.bloom=0;if(!data)prepareSunflower();if(sunflowerReady){if(renderGPU)renderGPU.draw();else fallback()}setScene('flower');$('letter').setAttribute('aria-hidden','true');$('reveal').disabled=true;$('final').hidden=false;$('final').setAttribute('aria-hidden','true');$('status').textContent='O girassol está florescendo';if(reduced||!sunflowerReady){clock=5.3;completeFlower()}}
function completeFlower(){if(experience.classList.contains('flower-complete'))return;experience.classList.add('flower-complete');$('letter').hidden=true;$('final').removeAttribute('aria-hidden');$('status').textContent='Um girassol para você';$('replay').focus({preventScroll:true});dirty=true}
function replay(){setScene('sealed');experience.classList.remove('message-complete');paper.style.setProperty('--paper-opacity','0');$('letter').hidden=true;$('letter').setAttribute('aria-hidden','true');$('final').hidden=true;$('final').setAttribute('aria-hidden','true');$('intro').removeAttribute('aria-hidden');$('open').disabled=false;$('envelope-hit').disabled=false;state.time=0;state.bloom=0;clock=reduced?2.5:0;$('status').textContent='Carta fechada novamente';$('open').focus({preventScroll:true})}
$('open').onclick=openLetter;$('envelope-hit').onclick=openLetter;$('reveal').onclick=reveal;$('replay').onclick=replay;
addEventListener('pointermove',e=>{if(reduced||e.pointerType==='touch')return;px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2;dirty=true},{passive:true});
new ResizeObserver(()=>{renderGPU?.resize();dirty=true}).observe(stage);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=performance.now();dirty=true}).observe(stage);
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true});
function loop(now){
 requestAnimationFrame(loop);const dt=Math.min(.5,(now-last)/1000);last=now;if(document.hidden||!visible)return;clock+=dt;
 if(scene==='opening'){dirty=true;if(clock>=3.02)showLetter()}
 if(scene==='letter'&&!messageDone){const n=reduced?letters.length:Math.min(letters.length,Math.floor(Math.max(0,clock-.25)*48));if(n!==lastText){$('message').textContent=letters.slice(0,n).join('');lastText=n}if(n===letters.length){messageDone=true;experience.classList.add('message-complete');$('reveal').disabled=false;$('status').textContent='Mensagem completa. A última surpresa está disponível.'}}
 const f=reduced?1:1-Math.exp(-7*dt),moving=Math.abs(px-ax)+Math.abs(py-ay)>.001;
 if(moving){ax=mix(ax,px,f);ay=mix(ay,py,f);dirty=true}
 if(scene==='sealed'&&clock<2.4)dirty=true;
 if(scene==='flower'){const p=clamp(clock/5.3);state.time=p*12;state.bloom=smooth(4.5,11.4,state.time);state.yaw=-.28+ax*.32+.36*smooth(0,1,p);state.pitch=.07+ay*.13;state.zoom=.76;if(p<1||moving)dirty=true;if(p>=1)completeFlower()}
 if(!dirty||now-lastDraw<30)return;
 if(scene!=='flower'||clock<.7)drawEnvelope();
 if(scene==='flower'&&sunflowerReady){if(renderGPU)renderGPU.draw();else fallback()}
 lastDraw=now;dirty=false;
}
drawEnvelope();document.documentElement.classList.add('ready');requestAnimationFrame(loop);
