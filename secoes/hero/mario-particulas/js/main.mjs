import { mountAvatar } from './avatar.mjs';
import { profile } from './perfil.mjs';
const $=id=>document.getElementById(id);
const root=document.documentElement, stage=$('lab'), figure=$('figure');
const track=$('track'), full=$('full'), replay=$('replay'), status=$('status');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const format=new Intl.NumberFormat('pt-BR');
function setCount(n){$('count').textContent=format.format(n)+' partículas'}
function fallback(){
  $('count').textContent='Visualização estática';
  $('art').hidden=false;
  root.className='static';
}
// Um campo de estrelas fixo. Só recalcula ao mudar o enquadramento.
function sky() {
  const canvas=$('sky'),w=stage.clientWidth,h=stage.clientHeight;
  const ctx=canvas.getContext('2d'), dpr=Math.min(1.5,devicePixelRatio||1);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.scale(dpr,dpr);
  let seed=168;
  const rand=()=>((seed=Math.imul(seed,16807)>>>0)/4294967296);
  for(let j=0;j<Math.min(2700,w*h/760);j++){
    const x=rand()*w,y=rand()*h,s=rand()**4*1.8+.45;
    ctx.fillStyle=rand()>.52?'#8cbaff':'#e2eaff';
    ctx.globalAlpha=(.15+rand()*.63)*(y>h*.84?.4:1);
    ctx.fillRect(x,y,s,s);
  }
  const box=figure.getBoundingClientRect();
  const cx=box.left+box.width/2,cy=box.top+box.height/2;
  for(let j=0;j<830;j++) {
    const a=rand()*2*Math.PI, r=.44+rand()**2*.55;
    const x=cx+Math.cos(a)*r*box.width, y=cy+Math.sin(a)*r*box.height*.76;
    const s=rand()*2.3+.4;
    ctx.globalAlpha=(1-r)*(.35+rand()*.9);
    ctx.fillStyle=['#3384ff','#509eff','#a7d8ff','#6d86ff'][j%4];
    ctx.fillRect(x,y,s,s);
  }
  const stars=w>h?[[.08,.2,2],[.28,.15,1],[.4,.72,1],[.5,.28,2],[.88,.19,3],[.94,.55,1],[.86,.78,2],[.51,.8,1],[.11,.8,2],[.37,.32,1]]:
    [[.11,.23,1],[.86,.2,2],[.14,.39,2],[.83,.64,1],[.89,.46,2],[.12,.69,1]];
  for (const [vx,vy,n] of stars) {
    const x=Math.round(vx*w),y=Math.round(vy*h),s=n*(w>1100?1.5:1);
    ctx.globalAlpha=.86;ctx.fillStyle=n===3?'#ffe599':'#9bceff';
    ctx.shadowColor=n===3?'#e89430':'#438eff';ctx.shadowBlur=9;
    ctx.fillRect(x-s/2,y-s*3.5,s,7*s);ctx.fillRect(x-s*3.5,y-s/2,7*s,s);
    ctx.fillRect(x-s*1.5,y-s*1.5,3*s,3*s);
  }
}
sky();
new ResizeObserver(sky).observe(stage);
if (document.fullscreenEnabled) {
  full.hidden=false;
  full.onclick=async()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {status.textContent='Tela cheia indisponível.'}
  };
  document.addEventListener('fullscreenchange',()=>{
    const on=!!document.fullscreenElement;
    full.title=on?'Sair da tela cheia':'Tela cheia';
    full.setAttribute('aria-label',full.title);
    full.querySelector('path').setAttribute('d',on?'M9 3v6H3m12-6v6h6m0 6h-6v6M3 15h6v6':'M3 9V3h6M15 3h6v6m0 6v6h-6M9 21H3v-6');
  });
}
const avatar=await mountAvatar({image:$('art'),canvas:$('view'),stage,anchor:figure,mask:$('mask'),profile,
  onFallback:fallback,onDensity:setCount});
if(avatar){
  root.className='ready';
  setCount(avatar.count);
  const setMotion=()=>{replay.disabled=reduced.matches;replay.title=reduced.matches?'Movimento reduzido ativado':''};
  setMotion();reduced.addEventListener('change',setMotion);
  track.onclick=()=>{
    const on=track.getAttribute('aria-checked')!=='true';
    track.setAttribute('aria-checked',String(on)); avatar.center();avatar.setTracking(on);
    $('tip').innerHTML=on?'<span class="mouse">Mova o mouse</span><span class="touch">Deslize o dedo</span> para o Mario acompanhar você com o olhar.':'A cabeça está fixa. <span class="mouse">Mova o mouse</span><span class="touch">Deslize o dedo</span> para mudar a luz.';
  };
  $('center').onclick=()=>{avatar.center();status.textContent='Mario centralizado.'};
  replay.onclick=()=>{avatar.center();avatar.replay();status.textContent='Montagem reiniciada.'};
  const keys={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]};
  document.addEventListener('keydown',e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if(e.key in keys){e.preventDefault();avatar.aim(...keys[e.key])}
    if(e.key==='Escape') avatar.center();
  });
}
