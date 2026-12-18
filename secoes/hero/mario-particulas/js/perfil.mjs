// Medidas no WebP original. A máscara recebe uma borda transparente de 2 px no canvas.
export const pad = 2;
const smooth = (a,b,x) => {
  const t = Math.min(1,Math.max(0,(x-a)/(b-a)));
  return t*t*(3-2*t);
};
function gauss(x,y,rx,ry) { return Math.exp(-(x*x/(rx*rx)+y*y/(ry*ry))); }
export function chin(dx) {
  return 265.5 - .0044*dx*dx - .00000021*dx**4;
}
export function weightAt(u,v) {
  const dx = u-pad-206, y = v-pad;
  if (y <= 212) return 1;
  if (y >= 266) return 0;
  const jaw = chin(Math.min(78, Math.abs(dx)));
  return 1 - smooth(jaw-23, jaw, y);
}
// Relevo em pixels, amostrado separadamente dos pesos de movimento.
// Curvatura da testa, aba do boné, orelhas, nariz, bigode, luvas, botões e sapatos.
export function volumeAt(u,v,edge) {
  const x=u-pad-206, y=v-pad, ax=Math.abs(x);
  const dome = (radius, half) => {
    const s=Math.min(1,edge/radius);
    return half*Math.sqrt(s*(2-s));
  };
  let body = dome(86,76) + 16*gauss(x,y-370,71,57);
  if(y>=270) {
    const arm = smooth(77,111,ax)*smooth(270,357,y);
    const leg = smooth(411,470,y);
    const boot = smooth(551,585,y);
    body += (dome(47,41)+7*gauss(ax-155,y-408,43,49)-body)*arm;
    body += (dome(43,43)-body)*leg*(1-arm);
    body += (dome(42,55)+12*gauss(ax-90,y-608,45,24)-body)*boot;
    body += 8*gauss(ax-53,y-306,13,14);
  }
  if (y>=266) return body;
  const ears = smooth(73,105,ax)*smooth(123,152,y);
  const crown = dome(109,101);
  const face = dome(92,89);
  let head = face + (crown-face)*(1-smooth(87,125,y));
  head += 21*gauss(x,y-84,86,17) + 7*gauss(x,y-50,41,35);
  head += 48*gauss(x,y-191,32,26) + 10*gauss(ax-38,y-203,23,16);
  head += 9*gauss(ax-53,y-189,27,35) + 6*gauss(ax-29,y-153,15,21);
  head += (dome(21,19)-head)*ears;
  const jaw = chin(Math.min(78,ax));
  const neck = smooth(jaw-44, jaw+5, y);
  // Limita a espessura na transição para não esticar a gola.
  head *= 1-.32*smooth(jaw-61,jaw,y);
  return head + (body-head)*neck;
}
export const profile = {
  neck:[244,268], pivot:[208,249,.035], origin:[208,322], unit:320,
  rimEnd:244, weightAt, volumeAt, yaw:.52, up:.255, down:.31,
  seed:63263, desktopCount:192000, mobileCount:67200
};
