// TFBuilder • avatar frontal em partículas. Instale junto com nuvem.mjs.
import { buildCloud, stride } from './nuvem.mjs';

const vertex = `precision highp float;
attribute vec3 aPos,aNormal,aColor;
attribute float aHead,aRand;
uniform vec2 uHead,uLight;
uniform vec3 uPivot;
uniform float uAspect,uTime,uAssembly,uDpr,uSize;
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
  p+=n*sin(uTime*1.5+aRand*62.)*.0015;
  float f=3.95*min(1.,uAspect*1.05);
  vec3 key=aPos+vec3(aRand*17.13,aRand*29.71,aRand*43.37);
  float sx=fract(sin(dot(key,vec3(37.17,81.37,13.91)))*43758.5453);
  float sy=fract(sin(dot(key,vec3(73.31,19.57,47.13)))*21781.391);
  float sz=fract(sin(dot(key,vec3(11.73,53.19,97.71)))*38471.617);
  float delay=aRand*.22;
  float progress=clamp((uAssembly-delay)/(.78),0.,1.);
  float t=progress*progress*progress*(progress*(progress*6.-15.)+10.);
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
  float d=5.2-p.z;
  gl_Position=vec4(p.x*f/uAspect,p.y*f,1.0134*d-.2013,d);
  gl_PointSize=clamp(uDpr*uSize*(.8+aRand*.4)*5.2/d,1.,7.);
  vec3 L=normalize(vec3(uLight*2.1,3.)-p);
  float lam=max(dot(n,L),0.);
  float spot=exp(-dot(p.xy-uLight*1.3,p.xy-uLight*1.3)*1.7);
  float sparkle=pow(max(0.,sin(uTime*1.2+aRand*125.)),18.)*.15;
  vColor=clamp((aColor*.94+vec3(.055,.07,.11))*(.75+.28*lam+.22*spot+sparkle),0.,1.);
  vAlpha=mix(.46,.98,smoothstep(-.25,.2,n.z))*mix(.48,1.,t)*smoothstep(0.,.075,uAssembly);
}`;
const fragment = `precision mediump float;
varying mediump vec3 vColor;
varying mediump float vAlpha;
void main(){
  float r=length(gl_PointCoord-.5);
  if(r>.49)discard;
  float a=(1.-smoothstep(.20,.49,r))*vAlpha;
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

export async function mountAvatar({ image, canvas, profile, stage = canvas.parentElement,
                                    maxSide = 388, duration = 2.25, onFallback }) {
  const mobile = matchMedia('(pointer:coarse),(max-width:800px)').matches;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const events = new AbortController();
  let gl, program, buffer, resizeObserver, intersection, raf = 0, stopped = false;
  let visible = true, tracking = true, last = 0, time = 0, start = 0, frames = 0, slow = 0, adjusted = 0;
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
    if (!Number.isFinite(duration) || duration <= 0 || !Number.isInteger(maxSide) || maxSide < 8 || maxSide > 2048)
      throw new Error('Verifique a duração e a resolução.');
    canvas.hidden = true;
    image.hidden = true;
    await image.decode();
    const scale = maxSide / Math.max(image.naturalWidth, image.naturalHeight);
    const raster = document.createElement('canvas');
    const w = raster.width = Math.round(image.naturalWidth * scale);
    const h = raster.height = Math.round(image.naturalHeight * scale);
    const ctx = raster.getContext('2d');
    ctx.drawImage(image, 0, 0, w, h);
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
    for (const key of ['Head','Light','Aspect','Time','Assembly','Dpr','Size','Pivot'])
      u[key] = gl.getUniformLocation(program, 'u' + key);
    gl.uniform3fv(u.Pivot, pivot);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0,0,0,0);

    function schedule() {
      if (!raf && !stopped && visible && !document.hidden) raf = requestAnimationFrame(draw);
    }
    function visibility() {
      if (!visible || document.hidden) { cancelAnimationFrame(raf); raf = 0; last = 0; }
      else schedule();
    }
    function resize() {
      const box = stage.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, mobile ? 1.5 : 2);
      canvas.width = Math.max(1, Math.round(box.width * dpr));
      canvas.height = Math.max(1, Math.round(box.height * dpr));
      gl.viewport(0,0,canvas.width,canvas.height);
      schedule();
    }
    function point(e) {
      if (e.target.closest('a,button,input,select,textarea')) return;
      const r = stage.getBoundingClientRect();
      if (!r.width || !r.height) return;
      mx = clamp(2 * (e.clientX-r.left) / r.width - 1);
      my = clamp(1 - 2 * (e.clientY-r.top) / r.height);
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
      gl.uniform1f(u.Aspect,canvas.width/canvas.height);
      gl.uniform1f(u.Time,still ? 0 : time);
      gl.uniform1f(u.Assembly,still ? 1 : Math.min(1,(time-start)/duration));
      gl.uniform1f(u.Dpr,dpr);
      gl.uniform1f(u.Size,(mobile ? 2 : 1.65) * Math.sqrt(max / count));
      gl.drawArrays(gl.POINTS,0,count);
      if (canvas.hidden) { image.hidden = true; canvas.hidden = false; }
      if (still) { last = 0; return; }
      if (dt > .035) ++slow;
      if (++frames === 60) {
        if (slow > 30 && time - adjusted > 3 && count > (mobile ? 20000 : 65000)) {
          count = Math.round(count * .8);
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
    listen(document,'visibilitychange',visibility);
    listen(reduced,'change',schedule);
    listen(canvas,'webglcontextlost',() => fallback(new Error('Contexto WebGL perdido.')));
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
    intersection = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      visibility();
    });
    intersection.observe(stage);
    resize();
    return {
      center, destroy, bridges, rimCount, get count() { return count; },
      setTracking(enabled) { tracking = Boolean(enabled); schedule(); },
      replay() { start = time; schedule(); }
    };
  } catch (error) {
    return fallback(error);
  }
}
