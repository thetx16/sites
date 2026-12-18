// A anatomia é descrita em pixels do raster, com origem no topo esquerdo.
// A saída usa os mesmos 11 floats por ponto da referência (WebGL 1).
export const stride = 11;
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function distanceField(rgba, w, h) {
  const pixels = [], d = new Float32Array(w * h);
  for (let i = 0; i < d.length; ++i) {
    if (rgba[4 * i + 3] <= 125) continue;
    const x = i % w;
    if (x === 0 || x === w - 1 || i < w || i >= w * (h - 1))
      throw new Error('Deixe uma margem transparente ao redor da silhueta.');
    pixels.push(i);
    d[i] = 1000;
  }
  if (!pixels.length) throw new Error('A máscara está vazia.');
  for (const step of [1, -1]) {
    for (let k = 0; k < pixels.length; ++k) {
      const i = pixels[step > 0 ? k : pixels.length - 1 - k], row = i - step * w;
      d[i] = Math.min(d[i], d[i - step] + 1, d[row] + 1, d[row - 1] + 1.414, d[row + 1] + 1.414);
    }
  }
  return { pixels, d };
}

export function buildCloud({ data: rgba, width: w, height: h }, profile, mobile = false) {
  if (![w,h].every(n => Number.isInteger(n) && n >= 3) || rgba?.length !== 4 * w * h)
    throw new Error('Raster RGBA inválido.');
  const {
    neck, pivot, origin = [w / 2, h / 2], unit = Math.max(w,h) / 2,
    depthBlend = neck, rimEnd = neck?.[0], sides, bumps = [], back, rimColor = back,
    headDepth = .48, bodyDepth = .39, radius = 47, weightAt,
    seed = 63263, desktopCount = 192000, mobileCount = 55200
  } = profile;
  const count = mobile ? mobileCount : desktopCount;
  const tuple = (v, n) => Array.isArray(v) && v.length === n && v.every(Number.isFinite);
  const color = v => tuple(v,3) && v.every(c => c >= 0 && c <= 1);
  const band = v => tuple(v,2) && 0 <= v[0] && v[0] < v[1] && v[1] <= h;
  if (!band(neck) || !band(depthBlend) || !tuple(pivot,3) || !tuple(origin,2) ||
      !color(back) || !color(rimColor) || !Number.isFinite(rimEnd) || rimEnd < 0 || rimEnd > h ||
      ![unit, radius, headDepth, bodyDepth].every(n => Number.isFinite(n) && n > 0) ||
      !Number.isInteger(count) || count < 6 || count % 6 !== 0 ||
      (sides && (!tuple(sides,4) || sides[1] >= sides[2] || sides[3] < 0 || sides[3] >= headDepth)) ||
      !bumps.every(v => tuple(v,5) && v[2] > 0 && v[3] > 0 && v[4] >= 0))
    throw new Error('Confira o perfil anatômico, as cores e as contagens múltiplas de seis.');
  const { pixels, d } = distanceField(rgba, w, h);
  const depth = new Float32Array(w * h), edgePixels = [], rim = [];
  for (const i of pixels) {
    const x = i % w, y = Math.floor(i / w);
    const head = 1 - smooth(depthBlend[0], depthBlend[1], y);
    const taper = sides ? sides[3] * smooth(sides[1], sides[2], Math.abs(x - sides[0])) : 0;
    let z = Math.sqrt(Math.min(1, d[i] / radius)) *
      (head * (headDepth - taper) + (1 - head) * bodyDepth);
    for (const [cx, cy, sx2, sy2, amplitude] of bumps)
      z += amplitude * Math.exp(-((x - cx) ** 2 / sx2 + (y - cy) ** 2 / sy2));
    depth[i] = z;
    if (y > rimEnd || d[i] > 7) continue;
    edgePixels.push(i);
    if (d[i] > 1) continue;
    const dx = d[i-1] - d[i+1], dy = d[i-w] - d[i+w], len = Math.hypot(dx,dy);
    if (!len) continue;
    const e = { x, y, nx: dx / len, ny: dy / len, span: depth[i] * Math.sqrt(7) };
    for (let n = 0; n < Math.max(1, Math.round(e.span * 16)); ++n) rim.push(e);
  }
  if (!rim.length) throw new Error('A faixa móvel precisa interceptar a borda da silhueta.');

  let state = seed >>> 0;
  const rand = () => ((state = (Math.imul(state,1664525) + 1013904223) >>> 0) / 4294967296);
  const pick = list => list[Math.floor(rand() * list.length)];
  const weight = weightAt || ((x,y) => 1 - smooth(neck[0],neck[1],y));
  const data = new Float32Array(count * stride);
  let bridges = 0;
  function put(j,x,y,z,nx,ny,nz,color,a,t,head) {
    const k = j * stride, len = j % 6 === 5 ? Math.hypot(1,nz) : Math.hypot(nx,ny,nz);
    if (!(head >= 0 && head <= 1)) throw new Error('Peso de movimento fora de [0,1].');
    data[k] = (x - origin[0]) / unit;
    data[k+1] = (origin[1] - y) / unit;
    data[k+2] = z;
    data[k+3] = len ? nx / len : 0;
    data[k+4] = len ? ny / len : 0;
    data[k+5] = len ? nz / len : 1;
    for (let c = 0; c < 3; ++c)
      data[k+6+c] = color[c] + (rgba[a+c] / 255 - color[c]) * t;
    data[k+9] = head;
    data[k+10] = rand();
  }

  // Mantém a sequência das faces e reserva uma vaga em cada seis para o contorno.
  for (let j = 0; j < count; ++j) {
    if (j % 6 === 5) continue;
    let i = pick(pixels);
    const bridge = Math.floor(i / w) <= rimEnd && rand() < .17;
    if (bridge) i = pick(edgePixels);
    const x = i % w, y = Math.floor(i / w), front = rand() > .16;
    let z = front ? depth[i] : -.68 * depth[i], tint = front ? 1 : 0;
    let nx = (depth[i-1] - depth[i+1]) * unit / 2;
    let ny = (depth[i+w] - depth[i-w]) * unit / 2;
    let nz = front ? 1 : -1;
    if (bridge) {
      ++bridges;
      const t = rand(), dx = d[i-1] - d[i+1], dy = d[i+w] - d[i-w];
      nz = 2 * t - 1;
      const radial = Math.sqrt(Math.max(0,1 - nz*nz)), len = Math.hypot(dx,dy) || 1;
      nx = dx / len * radial;
      ny = dy / len * radial;
      z = depth[i] * (-.68 + 1.68 * t);
      tint = smooth(0,1,t);
    }
    put(j,x + rand() - .5,y + rand() - .5,z,nx,ny,nz,back,4*i,tint,weight(x,y));
  }

  // Uma segunda passagem conserva a proporção da borda em qualquer prefixo desenhado.
  for (let j = 5; j < count; j += 6) {
    const e = pick(rim), t = 2 * rand() - 1, inset = 6 * t * t;
    const span = e.span * (t < 0 ? .68 : 1);
    const x = e.x - e.nx * inset + rand() - .5, y = e.y - e.ny * inset + rand() - .5;
    const ix = Math.round(x), iy = Math.round(y), a = 4 * (iy * w + ix);
    const inside = ix >= 0 && ix < w && iy >= 0 && iy < h;
    put(j,x,y,t*span,e.nx,-e.ny,12*t/(unit*span),rimColor,inside ? a : 0,
        inside ? smooth(.55,1,t) : 0,weight(x,y));
  }
  return {
    data, count, bridges, rimCount: count / 6,
    pivot: [(pivot[0]-origin[0])/unit, (origin[1]-pivot[1])/unit, pivot[2]]
  };
}
