// TFBuilder • avatar frontal em partículas. Instale junto com nuvem.mjs.
import { buildCloud, stride } from './nuvem.mjs';

const vertex = `precision highp float;
attribute vec3 aPos,aNormal,aColor;
attribute float aHead,aRand;
uniform vec2 uHead,uLight;
uniform vec3 uPivot;
uniform vec2 uFit,uOffset;
uniform float uTime,uAssembly,uDpr,uSize;
varying mediump vec3 vColor;
varying mediump float vAlpha;
mat3 rx(float a){
  float c=cos(a),s=sin(a);
  return mat3(1.,0.,0.,0.,c,s,0.,-s,c);
}
mat3 ry(float a){
  float c=cos(a),s=sin(a);
  return mat3(c,0.,-s,0.,1.,0.,s,0.,c);
}
void main(){
  vec3 pivot=uPivot;
  mat3 R=ry(uHead.x)*rx(uHead.y);
  vec3 p=mix(aPos,R*(aPos-pivot)+pivot,aHead);
  vec3 n=normalize(mix(aNormal,R*aNormal,aHead));
  // Uma câmera frontal ortográfica no repouso preserva todas as proporções do WebP.
  // Durante a montagem, a compensação é feita antes do espalhamento em Z.
  p.xy *= (5.2-p.z)/5.2;
  float t=1.;
  if (uAssembly<1.) {
    vec3 key=aPos+vec3(aRand*17.13,aRand*29.71,aRand*43.37);
    float sx=fract(sin(dot(key,vec3(37.17,81.37,13.91)))*43758.5453);
    float sy=fract(sin(dot(key,vec3(73.31,19.57,47.13)))*21781.391);
    float sz=fract(sin(dot(key,vec3(11.73,53.19,97.71)))*38471.617);
    float delay=aRand*.22;
    float progress=clamp((uAssembly-delay)/(.78),0.,1.);
    t=progress*progress*progress*(progress*(progress*6.-15.)+10.);
    vec3 seed=vec3(sx,sy,sz)*2.-1.;
    float expansion=mix(.78,1.22,aRand);
    vec2 scale=vec2(1.+.43*expansion,1.+.27*expansion);
    vec2 jitter=seed.xy*vec2(.20,.16);
    float z0=p.z*1.85+seed.z*.78-.16;
    vec2 expanded=(p.xy*scale+jitter)*(5.2-z0)/(5.2-p.z);
    vec3 origin=vec3(expanded,z0);
    vec3 bend=vec3(seed.y*.13,-seed.x*.10,seed.z*.30);
    float arc=4.*t*(1.-t);
    p=mix(origin,p,t)+bend*arc;
  }
  float d=5.2-p.z;
  gl_Position=vec4(p.xy*uFit*5.2+uOffset*d,1.0134*d-.2013,d);
  float cover=1.+aHead*(abs(uHead.x)*.15+abs(uHead.y)*.10);
  gl_PointSize=clamp(uDpr*uSize*cover*(.75+aRand*.47)*5.2/d,1.,12.);
  vec3 L=normalize(vec3(uLight*1.85,3.1)-p);
  float lam=max(dot(n,L),0.);
  float spot=exp(-dot(p.xy-uLight*1.05,p.xy-uLight*1.05)*1.7);
  float sparkle=pow(max(0.,sin(uTime*1.2+aRand*125.)),18.)*.15;
  float glint=pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),22.)*.08;
  vColor=clamp(aColor*(.92+.185*lam+.19*spot+sparkle)+vec3(.027,.033,.064)*(glint*6.+.5),0.,1.);
  vAlpha=mix(.84,1.,smoothstep(-.25,.2,n.z))*mix(.48,1.,t)*smoothstep(0.,.075,uAssembly);
}`;
const fragment = `precision mediump float;
varying mediump vec3 vColor;
varying mediump float vAlpha;
void main(){
  float r=length(gl_PointCoord-.5);
  if(r>.49)discard;
  float a=(1.-smoothstep(.28,.49,r))*vAlpha;
  if(a<.12)discard;
  gl_FragColor=vec4(vColor,a);
}`;

function link(gl) {
  const program = gl.createProgram();
  try {
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      const ok = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
      const error = ok ? null : gl.getShaderInfoLog(shader);
      if (ok) gl.attachShader(program, shader);
      gl.deleteShader(shader);
      if (!ok) throw new Error(error || 'Falha de compilação do shader.');
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  }
}

const clamp = v => Math.max(-1, Math.min(1, v));
export function rotation(x, y, { yaw = .62, up = .32, down = .42 } = {}) {
  const tx = clamp(x * 1.24), ty = clamp(y * 1.15);
  return [tx * yaw, -ty * (ty < 0 ? down : up)];
}

export async function mountAvatar({ image, canvas, profile, mask, anchor, stage = canvas.parentElement,
                                    duration = 2.25, onFallback, onDensity }) {
  const mobile = matchMedia('(pointer:coarse),(max-width:800px)').matches;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const events = new AbortController();
  let gl, program, buffer, resizeObserver, intersection, raf = 0, stopped = false;
  let visible = true, tracking = true, last = 0, time = 0, start = 0, frames = 0, slow = 0, adjusted = 0;
  let box, frame, size;
  let mx = 0, my = 0, hx = 0, hy = 0, lx = 0, ly = 0, dpr = 1;
  const listen = (el, type, fn) => el.addEventListener(type, fn, { signal: events.signal, passive:true });
  function destroy() {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    events.abort();
    resizeObserver?.disconnect();
    intersection?.disconnect();
    if (buffer) gl.deleteBuffer(buffer);
    if (program) { gl.useProgram(null); gl.deleteProgram(program); }
    canvas.hidden = true;
    image.hidden = false;
  }
  function fallback(error) { destroy(); onFallback?.(error); return null; }

  try {
    if (!Number.isFinite(duration) || duration <= 0)
      throw new Error('Verifique a duração.');
    canvas.hidden = true;
    image.hidden = true;
    await image.decode();
    const raster = document.createElement('canvas');
    const w = raster.width = image.naturalWidth + 4;
    const h = raster.height = image.naturalHeight + 4;
    const ctx = raster.getContext('2d');
    ctx.translate(2,2);
    ctx.clip(new Path2D(mask.getAttribute('d')));
    ctx.drawImage(image, 0, 0);
    gl = canvas.getContext('webgl', { alpha:true, antialias:false, powerPreference:'high-performance' });
    if (!gl) throw new Error('WebGL indisponível.');
    const { data, count: max, pivot, bridges, rimCount } = buildCloud(ctx.getImageData(0,0,w,h), profile, mobile);
    let count = max;
    program = link(gl);
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    for (const [key,size,offset] of [['aPos',3,0],['aNormal',3,3],['aColor',3,6],['aHead',1,9],['aRand',1,10]]) {
      const loc = gl.getAttribLocation(program,key);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc,size,gl.FLOAT,false,stride * 4,offset * 4);
    }
    const u = {};
    for (const key of ['Head','Light','Fit','Offset','Time','Assembly','Dpr','Size','Pivot'])
      u[key] = gl.getUniformLocation(program, 'u' + key);
    gl.uniform3fv(u.Pivot, pivot);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);

    function schedule() {
      if (!raf && !stopped && visible && !document.hidden) raf = requestAnimationFrame(draw);
    }
    function visibility() {
      if (!visible || document.hidden) { cancelAnimationFrame(raf); raf = 0; last = 0; }
      else schedule();
    }
    function resize() {
      box = stage.getBoundingClientRect();
      frame = anchor.getBoundingClientRect();
      if (!box.width || !box.height) return;
      dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2, Math.sqrt(4200000/(box.width*box.height)));
      canvas.width = Math.max(1, Math.round(box.width * dpr));
      canvas.height = Math.max(1, Math.round(box.height * dpr));
      gl.viewport(0,0,canvas.width,canvas.height);
      const cx = frame.left+frame.width/2-box.left, cy = frame.top+frame.height/2-box.top;
      gl.uniform2f(u.Fit,frame.height/box.width,frame.height/box.height);
      gl.uniform2f(u.Offset,2*cx/box.width-1,1-2*cy/box.height);
      size = Math.max(1.5/dpr,frame.height/640*2.08*Math.sqrt(192000/max));
      schedule();
    }
    function point(e) {
      if (e.target.closest('a,button,input,select,textarea') || !frame || !frame.height) return;
      const cx=frame.left+frame.width/2, cy=frame.top+frame.height*.39;
      const reach=Math.max(frame.width*.62, Math.min(box.width*.46, box.right-cx));
      mx = clamp((e.clientX-cx)/reach);
      my = clamp((cy-e.clientY)/(frame.height*.68));
      schedule();
    }
    function center() { mx = my = 0; schedule(); }
    function draw(now) {
      raf = 0;
      if (stopped || !visible || document.hidden) return;
      const dt = last ? Math.min(.07, (now-last)/1000) : .016;
      last = now;
      time += dt;
      const still = reduced.matches;
      const s = still ? 1 : 1 - Math.exp(-11 * dt), light = still ? 1 : 1 - Math.exp(-8 * dt);
      const [tx,ty] = tracking ? rotation(mx,my,profile) : [0,0];
      hx += (tx-hx)*s; hy += (ty-hy)*s;
      lx += (mx-lx)*light; ly += (my-ly)*light;
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(u.Head,hx,hy);
      gl.uniform2f(u.Light,lx,ly);

      gl.uniform1f(u.Time,still ? 0 : time);
      gl.uniform1f(u.Assembly,still ? 1 : Math.min(1,(time-start)/duration));
      gl.uniform1f(u.Dpr,dpr);
      gl.uniform1f(u.Size,size * Math.sqrt(max / count));
      gl.drawArrays(gl.POINTS,0,count);
      if (canvas.hidden) { image.hidden = true; canvas.hidden = false; }
      // Em repouso mantém o quadro, sem consumir GPU para uma pose parada.
      const settled = Math.abs(hx-tx)+Math.abs(hy-ty)+Math.abs(lx-mx)+Math.abs(ly-my)<.0004;
      if (still || (settled && time-start>duration+.12)) { last = 0; return; }
      if (dt > .035) ++slow;
      if (++frames === 60) {
        if (slow > 30 && time - adjusted > 1.7 && count > max*.4) {
          count = Math.max(max*.4,Math.round(count*.8/6)*6);
          onDensity?.(count);
          adjusted = time;
        }
        frames = slow = 0;
      }
      schedule();
    }
    listen(stage,'pointermove',point);
    listen(stage,'pointerdown',point);
    listen(stage,'pointerleave',center);
    listen(stage,'pointercancel',center);
    listen(stage,'pointerup',e=>{ if(e.pointerType==='touch') center(); });
    listen(document,'visibilitychange',visibility);
    listen(reduced,'change',schedule);
    listen(canvas,'webglcontextlost',() => fallback(new Error('Contexto WebGL perdido.')));
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    resizeObserver.observe(anchor);
    intersection = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      visibility();
    });
    intersection.observe(stage);
    resize();
    return {
      center, destroy, bridges, rimCount,
      aim(x,y) { mx=clamp(x); my=clamp(y); schedule(); },
      get count() { return count; },
      setTracking(enabled) { tracking = Boolean(enabled); schedule(); },
      replay() { start = time; schedule(); }
    };
  } catch (error) {
    return fallback(error);
  }
}
