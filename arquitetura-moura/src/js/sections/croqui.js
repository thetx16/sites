// =============================================================================
// croqui.js · dobra #croqui (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// -----------------------------------------------------------------------------
// Comparador croqui × foto final. --pos (0–100%) = quanto do croqui aparece.
// · Arrasto com pointer capture em qualquer ponto; clique pula (0.6s).
//   No toque: arrasto só quando o gesto é horizontal (pan-y segue rolando);
//   toque curto pula para o ponto.
// · Puxador role="slider": ←/→ ±5, Shift ±10, PageUp/PageDown ±10, Home/End.
// · Entrada: desktop = scrub 92% → 50% enquanto o comparador sobe;
//   celular = varredura única 100% → 50%; reduzido = 50% fixo.
//   A primeira interação do usuário mata a entrada.
// =============================================================================
export default function init(ctx) {
  const { gsap, reduce } = ctx;
  const raiz = document.querySelector('#croqui');
  if (!raiz) return;

  const comp = raiz.querySelector('[data-croq-comp]');
  const puxador = comp.querySelector('.croq-comp__puxador');
  const etqCroqui = comp.querySelector('.croq-etq--croqui');
  const etqEntrega = comp.querySelector('.croq-etq--entrega');
  const clamp = gsap.utils.clamp;

  const proxy = { p: 50 };
  let pos = -1;
  let ultimoAria = -1;

  function aplicar(v) {
    const p = clamp(0, 100, v);
    if (p === pos) return;
    pos = p;
    comp.style.setProperty('--pos', `${p.toFixed(2)}%`);
    // a etiqueta do lado que domina fica acesa; a do outro lado apaga
    etqCroqui.style.opacity = clamp(0, 1, (p - 8) / 36).toFixed(3);
    etqEntrega.style.opacity = clamp(0, 1, (92 - p) / 36).toFixed(3);
    const r = Math.round(p);
    if (r !== ultimoAria) {
      ultimoAria = r;
      puxador.setAttribute('aria-valuenow', String(r));
      puxador.setAttribute('aria-valuetext', `${r}% croqui`);
    }
  }

  let tween = null;
  let destino = 50;
  function irPara(v, duracao = 0.6, ease = 'power3.out') {
    tween?.kill();
    const alvo = clamp(0, 100, v);
    destino = alvo;
    if (reduce || duracao <= 0) {
      proxy.p = alvo;
      aplicar(alvo);
      return;
    }
    proxy.p = pos;
    tween = gsap.to(proxy, { p: alvo, duration: duracao, ease, onUpdate: () => aplicar(proxy.p) });
  }

  // ------------------------------------------------------------ entrada
  let entrada = [];
  let interagiu = false;
  function matarEntrada() {
    if (interagiu) return;
    interagiu = true;
    entrada.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
    entrada = [];
  }

  aplicar(50);
  const mm = gsap.matchMedia();
  mm.add(
    { desk: '(min-width: 1024px)', mob: '(max-width: 1023.98px)' },
    (c) => {
      if (reduce || interagiu) {
        aplicar(interagiu ? pos : 50);
        return undefined;
      }
      if (c.conditions.desk) {
        // o comparador sobe (≤ 32px) e o divisor varre 92% → 50% em scrub
        const sobe = gsap.fromTo(
          comp,
          { y: 32 },
          { y: 0, ease: 'none', scrollTrigger: { trigger: comp, start: 'top 85%', end: 'center 55%', scrub: 0.8 } },
        );
        const varre = gsap.fromTo(
          proxy,
          { p: 92 },
          {
            p: 50,
            ease: 'power2.inOut',
            onUpdate: () => aplicar(proxy.p),
            scrollTrigger: { trigger: comp, start: 'top 85%', end: 'center 55%', scrub: 1 },
          },
        );
        aplicar(proxy.p);
        entrada = [varre];
        return () => {
          sobe.scrollTrigger?.kill();
          sobe.kill();
          gsap.set(comp, { clearProps: 'transform' });
        };
      }
      // celular: varredura única ao entrar
      proxy.p = 100;
      aplicar(100);
      const varre = gsap.to(proxy, {
        p: 50,
        duration: 1.6,
        ease: 'power3.inOut',
        onUpdate: () => aplicar(proxy.p),
        scrollTrigger: { trigger: comp, start: 'top 72%', once: true },
      });
      entrada = [varre];
      return undefined;
    },
  );

  // ------------------------------------------------------------ ponteiro
  const pctDoPonto = (clientX) => {
    const r = comp.getBoundingClientRect();
    return ((clientX - r.left) / Math.max(1, r.width)) * 100;
  };

  let gesto = null;
  comp.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button > 0) return;
    matarEntrada();
    const noPuxador = Boolean(e.target.closest('.croq-comp__puxador'));
    gesto = { id: e.pointerId, x0: e.clientX, y0: e.clientY, mouse: e.pointerType === 'mouse', arrastando: false };
    if (gesto.mouse) {
      e.preventDefault();
      try {
        comp.setPointerCapture(e.pointerId);
      } catch {
        /* segue sem captura */
      }
      gesto.arrastando = true;
      comp.classList.add('is-arrastando');
      if (!noPuxador) irPara(pctDoPonto(e.clientX), 0.6);
    }
  });

  comp.addEventListener('pointermove', (e) => {
    if (!gesto || e.pointerId !== gesto.id) return;
    if (!gesto.arrastando) {
      // toque: só vira arrasto quando o gesto é claramente horizontal
      const dx = Math.abs(e.clientX - gesto.x0);
      const dy = Math.abs(e.clientY - gesto.y0);
      if (dx < 6 || dx < dy) return;
      gesto.arrastando = true;
      comp.classList.add('is-arrastando');
      try {
        comp.setPointerCapture(e.pointerId);
      } catch {
        /* segue sem captura */
      }
    }
    // se a pessoa arrasta enquanto o pulo anda, o pulo cede ao dedo/mouse
    if (Math.abs(e.clientX - gesto.x0) > 2) tween?.kill();
    aplicar(pctDoPonto(e.clientX));
  });

  const soltar = (e) => {
    if (!gesto || e.pointerId !== gesto.id) return;
    const tocou =
      !gesto.mouse && !gesto.arrastando && e.type === 'pointerup' && Math.abs(e.clientX - gesto.x0) < 8 && Math.abs(e.clientY - gesto.y0) < 8;
    if (tocou) irPara(pctDoPonto(e.clientX), 0.6);
    try {
      comp.releasePointerCapture(e.pointerId);
    } catch {
      /* já solto */
    }
    comp.classList.remove('is-arrastando');
    gesto = null;
  };
  comp.addEventListener('pointerup', soltar);
  comp.addEventListener('pointercancel', soltar);

  // ------------------------------------------------------------ teclado
  puxador.addEventListener('keydown', (e) => {
    const passo = e.shiftKey ? 10 : 5;
    let delta = 0;
    let fixo = null;
    switch (e.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        delta = -passo;
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        delta = passo;
        break;
      case 'PageDown':
        delta = -10;
        break;
      case 'PageUp':
        delta = 10;
        break;
      case 'Home':
        fixo = 0;
        break;
      case 'End':
        fixo = 100;
        break;
      default:
        return;
    }
    e.preventDefault();
    matarEntrada();
    if (fixo !== null) {
      irPara(fixo, 0.45);
      return;
    }
    // parte do destino em curso (teclas seguidas somam) e cai em passos redondos
    const base = tween?.isActive() ? destino : pos;
    const n = Math.abs(delta);
    irPara(Math.round((base + delta) / n) * n, 0.45);
  });
}
