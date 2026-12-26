// Rose geometry and GPU adaptation based on FORM//FLUX (c) 2026 Sxnjiq, MIT.
import {makeRose,alphabet,smooth,mix} from './model.mjs';
const $=id=>document.getElementById(id),stage=$('stage'),sculpture=$('sculpture'),story=$('story'),word=$('word'),wc=word.getContext('2d'),canvas=$('fallback'),ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches,embedded=window.top!==window,small=matchMedia('(max-width:760px)').matches||navigator.deviceMemory<=4;
const data=makeRose(small||embedded),duration=5.6,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const state={time:12,bloom:1,scatter:0,yaw:-.52,pitch:.30,zoom:1};
let elapsed=reduced||embedded?duration:0,paused=reduced||embedded,renderGPU=null,dirty=true,visible=true,last=performance.now(),lastFallback=0,wordPoints=[],wordMask=null,wordW=0,wordH=0,wordD=1,heroScroll=0,pointerX=0,pointerY=0,actualX=0,actualY=0,actualShift=0,actualScale=1;
const random=(i)=>((Math.sin(i*127.1+71.4)*43758.5453123)%1+1)%1;
function wordResize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;wordD=Math.min(devicePixelRatio||1,1.6);word.width=Math.round(w*wordD);word.height=Math.round(h*wordD);wordW=w;wordH=h;
 const mask=document.createElement('canvas');mask.width=Math.round(w);mask.height=Math.round(h);const m=mask.getContext('2d',{willReadFrequently:true});
 const letters='ROSE',family='Georgia, Times New Roman, serif';let font=Math.min(w*.32,h*.55);m.font='bold '+font+'px '+family;
 const raw=[...letters].map(ch=>m.measureText(ch).width),spacing=-font*.075;const measured=raw.reduce((a,b)=>a+b,0)+spacing*3;const stretch=Math.min((w*.94)/measured,1.42),width=measured*stretch;
 m.translate((w-width)/2,(small?.35:.43)*h);m.scale(stretch,1);m.textBaseline='middle';m.fillStyle='#fff';m.font='bold '+font+'px '+family;
 let cursor=0;const parts=[];for(let i=0;i<4;i++){m.fillText(letters[i],cursor,0);parts.push([(w-width)/2+cursor*stretch,(w-width)/2+(cursor+raw[i])*stretch]);cursor+=raw[i]+spacing}
 const pixels=m.getImageData(0,0,mask.width,mask.height).data,step=small?3:5,points=[];
 for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){if(pixels[(Math.floor(y)*mask.width+Math.floor(x))*4+3]<180)continue;const i=points.length,p=parts.findIndex(pair=>x>=pair[0]&&x<=pair[1]),part=Math.max(0,p),cx=(parts[part][0]+parts[part][1])/2;
 const seed=random(i),a=random(i+921)*Math.PI*2,r=(.14+.45*random(i+61))*Math.min(w,h);
 points.push({x,y,sx:cx+(x-cx)*(1.4+seed*.7)+Math.cos(a)*r,sy:h*.43+(y-h*.43)*(1.25+seed*.7)+Math.sin(a)*r,seed,delay:part*.13+random(i+41)*.56});
 }
 wordPoints=points;wordMask=mask;
}
function drawWord(progress){
 if(!wc||!wordMask)return;wc.setTransform(wordD,0,0,wordD,0,0);wc.clearRect(0,0,wordW,wordH);
 const t=progress*duration,finish=smooth(4.3,5.6,t);
 if(finish>0){wc.globalAlpha=finish*.24;wc.drawImage(wordMask,0,0);wc.globalAlpha=1;wc.globalCompositeOperation='source-in';wc.fillStyle='#f7a7c6';wc.fillRect(0,0,wordW,wordH);wc.globalCompositeOperation='source-over';wc.globalAlpha=1;}
 if(progress>=1)return;wc.fillStyle='#ff9fc1';wc.globalAlpha=.70*(1-finish);
 const size=small?1.5:1.9;
 for(const p of wordPoints){const k=clamp((t-p.delay)/(5.1-p.delay));if(k<=0)continue;const e=1-(1-k)**3,arc=Math.sin(Math.PI*k)*17;const x=mix(p.sx,p.x,e)+Math.sin(p.seed*40)*arc,y=mix(p.sy,p.y,e)+Math.cos(p.seed*25)*arc;wc.fillRect(x,y,size,size)}
 wc.globalAlpha=1;
}
const tile=30,cols=16,rows=6,bins=8,sprite=document.createElement('canvas');sprite.width=cols*tile;sprite.height=rows*tile*bins*2;const sc=sprite.getContext('2d');sc.font='bold 24px monospace';sc.textAlign='center';sc.textBaseline='middle';
for(let kind=0;kind<2;kind++)for(let b=0;b<bins;b++){const t=b/(bins-1);sc.fillStyle=kind?'rgb('+Math.round(31+97*t)+','+Math.round(80+165*t)+','+Math.round(48+133*t)+')':'rgb('+Math.round(125+130*t)+','+Math.round(18+133*t)+','+Math.round(46+146*t)+')';for(let i=0;i<alphabet.length;i++)sc.fillText(alphabet[i],(i%cols+.5)*tile,((kind*bins+b)*rows+Math.floor(i/cols)+.51)*tile)}
const glist=data.glyphs.filter((_,i)=>i%(small?3:4)===0).map(g=>({...g,ox:.22*Math.sin(g.seed*43),oy:.20*Math.cos(g.seed*29),oz:.22*Math.sin(g.seed*73),arcX:Math.cos(g.seed*15)}));
function fallback(){
 const w=sculpture.clientWidth,h=sculpture.clientHeight;if(!w||!h||!ctx)return;const d=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*d),ch=Math.round(h*d);if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const cy=Math.cos(state.yaw),sy=Math.sin(state.yaw),cx=Math.cos(state.pitch),sx=Math.sin(state.pitch),scale=Math.min(h/3.22,w/2.1)*state.zoom,cells=4,gw=Math.ceil(w/cells),gh=Math.ceil(h/cells),depthMap=new Float32Array(gw*gh).fill(-100),pts=[];
 for(const g of glist){const q=clamp((state.time-g.arrival)/.95);if(q<=0)continue;const e=1-(1-q)**3,arc=Math.sin(Math.PI*q)*.13;let x=mix(g.a[0],g.b[0],state.bloom),y=mix(g.a[1],g.b[1],state.bloom),z=mix(g.a[2],g.b[2],state.bloom);
 if(g.seed<.2){x=mix((g.seed-.1)*4,x,e);y=mix(-2.35,y,e);z*=e}else{x+=g.ox*(1-e);y+=g.oy*(1-e);z+=g.oz*(1-e)}x+=arc*g.arcX;y+=arc+.53;const xx=x*cy+z*sy,zz=-x*sy+z*cy,yy=y*cx-zz*sx,depth=y*sx+zz*cx,pers=5.2/(5.2-depth),px=w*.5+xx*scale*pers,py=h*.49-yy*scale*pers;
 if(px<0||py<0||px>=w||py>=h)continue;const c=Math.floor(py/cells)*gw+Math.floor(px/cells);depthMap[c]=Math.max(depthMap[c],depth);pts.push({px,py,depth,c,g,q,pers})}
 pts.sort((a,b)=>a.depth-b.depth);
 for(const p of pts){if(p.depth<depthMap[p.c]-.37&&p.q>.95)continue;const g=p.g,t=clamp(g.tone*.70+.3*clamp((p.depth+.9)/1.8)),b=Math.round(t*(bins-1)),sz=Math.max(3.3,scale*g.size*p.pers*.83);ctx.globalAlpha=Math.min(1,p.q*2)*(.60+.40*clamp((p.depth+.9)/1.8));ctx.drawImage(sprite,(g.char%cols)*tile,((g.kind*bins+b)*rows+Math.floor(g.char/cols))*tile,tile,tile,p.px-sz/2,p.py-sz/2,sz,sz)}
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
 const sf='uniform float uTime,uScatter;varying float vBirth,vKind,vTone,vLight;void main(){if(uTime<vBirth+.8 || uScatter>.08)discard;vec3 petal=mix(vec3(.075,.008,.025),vec3(.25,.025,.075),vTone);vec3 leaf=mix(vec3(.015,.055,.035),vec3(.035,.15,.08),vTone);gl_FragColor=vec4(mix(petal,leaf,vKind)*vLight,1.);}';
 const surfaces=new T.Mesh(sg,new T.ShaderMaterial({uniforms:uni,vertexShader:sv,fragmentShader:sf,side:T.DoubleSide}));surfaces.frustumCulled=false;group.add(surfaces);
 const geo=new T.InstancedBufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3));geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));geo.setIndex([0,1,2,0,2,3]);
 const g=data.glyphs;for(const [name,key,n] of [['aBud','a',3],['aOpen','b',3],['aTangent','t',3],['aNorm','n',3],['aBirth','arrival',1],['aKind','kind',1],['aTone','tone',1],['aSeed','seed',1],['aGlyph','char',1],['aSize','size',1]])attrs(geo,name,g.flatMap(x=>x[key]),n,true);
 geo.instanceCount=g.length;
 const gu={...uni,uAtlas:{value:makeAtlas(T)}};
 const gv='uniform float uTime,uBloom,uScatter;attribute vec3 aBud,aOpen,aTangent,aNorm;attribute float aBirth,aKind,aTone,aSeed,aGlyph,aSize;varying vec2 vUv;varying float vKind,vTone,vLight,vAlpha,vGlyph;void main(){vec3 home=mix(aBud,aOpen,uBloom);float k=clamp((uTime-aBirth)/.95,0.,1.);float e=1.-pow(1.-k,3.);vec3 nearPos=home+.22*vec3(sin(aSeed*43.),cos(aSeed*29.),sin(aSeed*73.));vec3 source=vec3((aSeed-.1)*4.,-2.35,0.);vec3 p=mix(aSeed<.2?source:nearPos,home,e);float arc=sin(3.14159*k)*.13;p+=vec3(arc*cos(aSeed*15.),arc,0.);p+=uScatter*(aNorm+vec3(.4*sin(aSeed*59.),.5,.3*cos(aSeed*22.)));p.y+=.53;vec3 n=normalize(normalMatrix*aNorm);vec3 t=normalize(normalMatrix*aTangent);vec3 b=normalize(cross(n,t));vec4 mv=modelViewMatrix*vec4(p,1.);vec3 offset=t*position.x*aSize*.86+b*position.y*aSize;mv.xyz+=mix(vec3(position.xy*aSize,0.),offset,.72);mv.z+=.012;gl_Position=projectionMatrix*mv;vAlpha=smoothstep(0.,.5,k);vUv=uv;vKind=aKind;vTone=aTone;vGlyph=aGlyph;vLight=.48+.52*abs(dot(n,normalize(vec3(-.45,.85,.6))));}';
 const gf='uniform sampler2D uAtlas;varying vec2 vUv;varying float vKind,vTone,vLight,vAlpha,vGlyph;void main(){vec2 tile=vec2(mod(vGlyph,16.),floor(vGlyph/16.));vec2 uv2=vec2((tile.x+vUv.x)/16.,1.-(tile.y+1.-vUv.y)/6.);float a=texture2D(uAtlas,uv2).a*vAlpha;if(a<.28)discard;vec3 petal=mix(vec3(.77,.035,.20),vec3(1.,.55,.72),vTone);vec3 leaf=mix(vec3(.09,.45,.26),vec3(.46,.92,.67),vTone);gl_FragColor=vec4(mix(petal,leaf,vKind)*vLight,1.);}';
 const chars=new T.Mesh(geo,new T.ShaderMaterial({uniforms:gu,vertexShader:gv,fragmentShader:gf,side:T.DoubleSide}));chars.frustumCulled=false;group.add(chars);
 const resize=()=>{const w=sculpture.clientWidth,h=sculpture.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true};
 const draw=()=>{uni.uTime.value=state.time;uni.uBloom.value=state.bloom;uni.uScatter.value=state.scatter;group.rotation.set(state.pitch,state.yaw,0,'YXZ');camera.position.set(0,0,Math.max(4.5,4.5/camera.aspect*.66)/state.zoom);camera.lookAt(0,0,0);renderer.render(scene,camera)};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderGPU=null;sculpture.classList.remove('gpu-ready');renderer.domElement.remove();dirty=true});
 resize();draw();sculpture.classList.add('gpu-ready');return {draw,resize};
}
function scrollState(){const h=stage.clientHeight,range=Math.max(1,story.offsetHeight-h);heroScroll=clamp(-story.getBoundingClientRect().top/range);$('story-progress').style.transform='scaleX('+heroScroll+')';if(heroScroll>.08&&elapsed<duration){elapsed=duration;syncButtons()}dirty=true}
function syncButtons(){$('skip').hidden=elapsed>=duration;$('pause').textContent=paused?'Retomar movimento':'Pausar movimento';$('pause').setAttribute('aria-pressed',String(paused))}
function replay(){window.scrollTo({top:0,behavior:'instant'});scrollState();elapsed=0;paused=false;last=performance.now();syncButtons();dirty=true}
$('replay').onclick=replay;$('replay-end').onclick=replay;$('replay-link').onclick=e=>{e.preventDefault();replay()};$('skip').onclick=()=>{elapsed=duration;syncButtons();dirty=true};
$('pause').onclick=()=>{paused=!paused;last=performance.now();syncButtons();dirty=true};
addEventListener('scroll',scrollState,{passive:true});
addEventListener('pointermove',e=>{if(reduced||e.pointerType==='touch')return;pointerX=(e.clientX/innerWidth-.5)*2;pointerY=(e.clientY/innerHeight-.5)*2;dirty=true},{passive:true});
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true});
new ResizeObserver(()=>{wordResize();renderGPU?.resize();scrollState();dirty=true}).observe(stage);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;last=performance.now();dirty=true}).observe(stage);
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min(.2,(now-last)/1000);last=now;if(document.hidden||!visible)return;
 if(!paused&&elapsed<duration){elapsed=Math.min(duration,elapsed+dt);dirty=true;if(elapsed>=duration)syncButtons()}
 const p=clamp(elapsed/duration),s=heroScroll,move1=smooth(0,.45,s),move2=smooth(.52,1,s);
 const shift=small?0:move1*26-move2*52,sz=small?(1-.16*move1+.04*move2):(1+.16*move1-.06*move2);
 const factor=reduced?1:1-Math.exp(-8*dt);
 const targetX=paused||reduced?0:pointerX,targetY=paused||reduced?0:pointerY;
 const active=Math.abs(actualX-targetX)+Math.abs(actualY-targetY)+Math.abs(actualShift-shift)+Math.abs(actualScale-sz)>.001;
 if(active){actualX=mix(actualX,targetX,factor);actualY=mix(actualY,targetY,factor);actualShift=mix(actualShift,shift,factor);actualScale=mix(actualScale,sz,factor);dirty=true}
 if(!dirty)return;
 state.time=p*12;state.bloom=smooth(4.5,11.4,state.time);state.yaw=-.52+move1*1.25-move2*1.9+actualX*.23;state.pitch=.30+actualY*.10+move1*.12-move2*.17;state.zoom=1;
 stage.style.setProperty('--shift',actualShift+'%');stage.style.setProperty('--scale',actualScale.toFixed(4));stage.style.setProperty('--tone',move1.toFixed(3));stage.style.setProperty('--word-opacity',Math.max(0,1-move1*1.5).toFixed(3));
 drawWord(p);
 if(renderGPU){renderGPU.draw();dirty=false}else if(now-lastFallback>27){fallback();lastFallback=now;dirty=false}
}
wordResize();scrollState();syncButtons();state.time=elapsed/duration*12;state.bloom=smooth(4.5,11.4,state.time);drawWord(elapsed/duration);fallback();document.documentElement.classList.add('motion-ready');requestAnimationFrame(animate);
import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{try{renderGPU=initGPU(T)}catch(e){$('gpu').replaceChildren();sculpture.classList.remove('gpu-ready');console.warn('WebGL indisponível; usando Canvas.',e)}dirty=true}).catch(()=>{dirty=true});
