import {makeRose,glyphPosition,alphabet,smooth} from './model.mjs';
const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('fallback'),ctx=canvas.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,embedded=window.top!==window,small=matchMedia('(max-width:780px)').matches||navigator.deviceMemory<=4;
const data=makeRose(small||embedded),state={time:reduce||embedded?12:0,bloom:reduce||embedded?1:0,scatter:0,yaw:-.5,pitch:.28,zoom:1,paused:reduce||embedded,manual:false};
let targetYaw=state.yaw,targetPitch=state.pitch,targetZoom=1,renderGPU=null,visible=true,last=performance.now(),dirty=true,lastFallback=0,drag=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const setMode=s=>$('mode').textContent=s;
function sync(){ $('bloom').value=Math.round(state.bloom*100);$('bloom-val').value=Math.round(state.bloom*100)+'%';$('scatter-val').value=Math.round(state.scatter*100)+'%';$('pause').textContent=state.paused?'Reproduzir':'Pausar';$('pause').setAttribute('aria-pressed',String(state.paused));}
function resetView(){targetYaw=-.5;targetPitch=.28;targetZoom=1;dirty=true}
$('reset').onclick=resetView;
$('replay').onclick=()=>{state.time=0;state.bloom=0;state.scatter=0;state.manual=false;state.paused=false;$('scatter').value=0;sync();dirty=true};
$('pause').onclick=()=>{state.paused=!state.paused;sync();dirty=true};
$('bloom').oninput=e=>{state.manual=true;state.time=12;state.bloom=+e.target.value/100;sync();dirty=true};
$('scatter').oninput=e=>{state.scatter=+e.target.value/100;sync();dirty=true};
stage.addEventListener('pointerdown',e=>{drag=[e.pointerId,e.clientX,e.clientY];stage.setPointerCapture(e.pointerId);dirty=true});
stage.addEventListener('pointermove',e=>{if(!drag||drag[0]!==e.pointerId)return;targetYaw+=(e.clientX-drag[1])*.008;targetPitch=clamp(targetPitch+(e.clientY-drag[2])*.008,-1.15,1.15);drag=[e.pointerId,e.clientX,e.clientY];dirty=true});
for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,()=>drag=null);
stage.addEventListener('wheel',e=>{e.preventDefault();targetZoom=clamp(targetZoom*Math.exp(-e.deltaY*.001),.7,1.9);dirty=true},{passive:false});
stage.addEventListener('keydown',e=>{const key=e.key;if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','=','Home'].includes(key))return;e.preventDefault();if(key==='ArrowLeft')targetYaw-=.16;if(key==='ArrowRight')targetYaw+=.16;if(key==='ArrowUp')targetPitch=clamp(targetPitch-.14,-1.15,1.15);if(key==='ArrowDown')targetPitch=clamp(targetPitch+.14,-1.15,1.15);if(key==='+'||key==='=')targetZoom=clamp(targetZoom*1.1,.7,1.9);if(key==='-')targetZoom=clamp(targetZoom/1.1,.7,1.9);if(key==='Home')resetView();dirty=true});
new ResizeObserver(()=>{dirty=true;renderGPU?.resize()}).observe(stage);
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;dirty=true}).observe(stage);
document.addEventListener('visibilitychange',()=>{last=performance.now();dirty=true});
function fallback(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h||!ctx)return;
 const d=Math.min(devicePixelRatio||1,1.5);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);
 const cy=Math.cos(state.yaw),sy=Math.sin(state.yaw),cx=Math.cos(state.pitch),sx=Math.sin(state.pitch),scale=Math.min(h/3.25,w/2.25)*state.zoom,points=[];
 for(let j=0;j<data.glyphs.length;j+=small?2:3){
  const g=data.glyphs[j];if(state.time<g.arrival)continue;
  const [x,y0,z]=glyphPosition(g,state.time,state.bloom,state.scatter),y=y0+.53,xx=x*cy+z*sy,zz=-x*sy+z*cy,yy=y*cx-zz*sx,depth=y*sx+zz*cx,per=5.2/(5.2-depth);
  points.push({x:w/2+xx*scale*per,y:h/2-yy*scale*per,z:depth,g,alpha:smooth(g.arrival,g.arrival+.6,state.time)});
 }
 points.sort((a,b)=>a.z-b.z);ctx.font=Math.max(3,scale*(small?.044:.032))+'px monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const p of points){const t=p.g.tone,light=.55+.45*clamp((p.z+.9)/1.8,0,1);ctx.globalAlpha=p.alpha*light;ctx.fillStyle=p.g.kind?'rgb('+Math.round(41+70*t)+','+Math.round(136+108*t)+','+Math.round(81+90*t)+')':'rgb('+Math.round(163+92*t)+','+Math.round(18+133*t)+','+Math.round(57+125*t)+')';ctx.fillText(alphabet[p.g.char],p.x,p.y)}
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
 const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();dirty=true};
 const draw=()=>{uni.uTime.value=state.time;uni.uBloom.value=state.bloom;uni.uScatter.value=state.scatter;group.rotation.set(state.pitch,state.yaw,0,'YXZ');camera.position.set(0,0,Math.max(4.7,4.7/camera.aspect*.72)/state.zoom);camera.lookAt(0,0,0);renderer.render(scene,camera)};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderGPU=null;stage.classList.remove('gpu-ready');renderer.domElement.remove();setMode('Modo Canvas');dirty=true});
 resize();draw();stage.classList.add('gpu-ready');setMode('WebGL · '+g.length.toLocaleString('pt-BR')+' caracteres');return {draw,resize};
}
sync();fallback();setMode('Modo Canvas');
import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').then(T=>{try{renderGPU=initGPU(T)}catch(e){$('gpu').replaceChildren();stage.classList.remove('gpu-ready');console.warn('WebGL indisponível',e)}dirty=true}).catch(()=>{dirty=true});
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(document.hidden||!visible)return;
 const evolving=!state.paused&&state.time<12;
 if(evolving){state.time=Math.min(12,state.time+dt);if(!state.manual)state.bloom=smooth(5.6,11.4,state.time);if(Math.floor(now/100)!==Math.floor((now-dt*1000)/100))sync();dirty=true}
 if(!state.paused&&!drag&&!reduce&&!embedded&&state.time>=12){targetYaw+=dt*.11;dirty=true}
 const moving=Math.abs(state.yaw-targetYaw)+Math.abs(state.pitch-targetPitch)+Math.abs(state.zoom-targetZoom)>.0008;
 if(moving){const f=reduce?1:1-Math.exp(-11*dt);state.yaw+=(targetYaw-state.yaw)*f;state.pitch+=(targetPitch-state.pitch)*f;state.zoom+=(targetZoom-state.zoom)*f;dirty=true}
 if(!dirty)return;
 if(renderGPU){renderGPU.draw();dirty=false}else if(now-lastFallback>34){fallback();lastFallback=now;dirty=false}
}
requestAnimationFrame(loop);
