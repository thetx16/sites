// =============================================================================
// projetos.js · dobra #projetos (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// -----------------------------------------------------------------------------
// 1. Transição "Noite" (contrato público): liga html[data-tema="noite"] e
//    troca <meta name="theme-color"> enquanto #projetos ocupa o meio da tela.
// 2. Galeria:
//    · ≥ 1024px com movimento: palco preso, trilha em translateX (scrub 1),
//      parallax interno das fotos, cartão do centro aceso, arrasto com
//      inércia curta e cursor próprio "Arraste" (só mouse).
//    · < 1024px ou movimento reduzido: carrossel nativo (scroll-snap).
//    Nos dois: progresso, contador "01 / 05" por máscara e botões ← →.
// =============================================================================
const COR_NOITE = '#1e1a17';
const COR_DIA = '#f2ece2';

export default function init(ctx) {
  const { gsap, ScrollTrigger, lenis, reduce, desktop } = ctx;
  const raiz = document.querySelector('#projetos');
  if (!raiz) return;

  const palco = raiz.querySelector('[data-proj-palco]');
  const trilha = raiz.querySelector('[data-proj-trilha]');
  const horizonte = raiz.querySelector('.proj-horizonte');
  const fill = raiz.querySelector('.proj-progresso__fill');
  const atualEl = raiz.querySelector('.proj-contador__atual');
  const [btnAnt, btnProx] = raiz.querySelectorAll('[data-proj-nav]');
  const itens = [...trilha.children];
  const totalProjetos = trilha.querySelectorAll('.proj-card').length;
  const clamp = gsap.utils.clamp;
  const fmt = (n) => String(n).padStart(2, '0');

  // --------------------------------------------------------------- contador
  let indice = -1;
  let numero = 1;
  let tlConta = null;

  function contar(i) {
    const n = Math.min(i, totalProjetos - 1) + 1;
    if (n === numero) return;
    const dir = n > numero ? 1 : -1;
    numero = n;
    tlConta?.kill();
    if (reduce) {
      atualEl.textContent = fmt(n);
      return;
    }
    tlConta = gsap
      .timeline()
      .to(atualEl, { yPercent: -110 * dir, duration: 0.26, ease: 'power2.in' })
      .call(() => {
        atualEl.textContent = fmt(n);
      })
      .fromTo(atualEl, { yPercent: 110 * dir }, { yPercent: 0, duration: 0.55, ease: 'expo.out' });
  }

  function marcarAtivo(i) {
    if (i === indice) return;
    indice = i;
    itens.forEach((el, k) => el.classList.toggle('is-ativo', k === i));
    contar(i);
  }

  function progresso(p) {
    gsap.set(fill, { scaleX: p });
    btnAnt.setAttribute('aria-disabled', String(p <= 0.002));
    btnProx.setAttribute('aria-disabled', String(p >= 0.998));
  }

  // Botões ← →: cada modo define `irPara`. `alvoNav` guarda o destino do
  // último clique por um instante (cliques rápidos seguidos avançam dois).
  let irPara = () => {};
  let alvoNav = null;
  let soltaAlvo = 0;
  const lembrarAlvo = (k, ms) => {
    alvoNav = k;
    clearTimeout(soltaAlvo);
    soltaAlvo = setTimeout(() => {
      alvoNav = null;
    }, ms);
  };
  const proximoIndice = (dir) => clamp(0, itens.length - 1, (alvoNav ?? Math.max(indice, 0)) + dir);
  btnAnt.addEventListener('click', () => btnAnt.getAttribute('aria-disabled') !== 'true' && irPara(-1));
  btnProx.addEventListener('click', () => btnProx.getAttribute('aria-disabled') !== 'true' && irPara(1));

  const rolarJanela = (y, opts = {}) => {
    if (lenis) lenis.scrollTo(y, opts);
    else window.scrollTo({ top: y, behavior: opts.immediate ? 'auto' : 'smooth' });
  };
  const scrollAtual = () => (lenis ? lenis.scroll : window.scrollY);

  // ======================================================= modo: palco preso
  function modoPreso() {
    palco.classList.add('is-pin');
    // estado declarado antes de qualquer gatilho (callbacks podem rodar já na criação)
    let anda = null;
    let st = null;
    let cursor = null;
    let visivel = false;
    let dentro = false;
    let sobreControle = false;
    let xTo;
    let yTo;
    const largura = () => palco.clientWidth;
    const percurso = () => Math.max(0, trilha.offsetWidth - palco.clientWidth);
    let centros = [];
    const medir = () => {
      centros = itens.map((el) => el.offsetLeft + el.offsetWidth / 2);
    };
    medir();

    function atualizar() {
      const x = gsap.getProperty(trilha, 'x');
      const meio = largura() / 2;
      let melhor = 0;
      let menor = Infinity;
      centros.forEach((c, k) => {
        const d = Math.abs(c + x - meio);
        if (d < menor) {
          menor = d;
          melhor = k;
        }
      });
      const p = anda ? anda.progress() : 0;
      // no fim do percurso, o cartão final (portfólio) é o aceso
      if (p >= 0.985) melhor = itens.length - 1;
      marcarAtivo(melhor);
      progresso(p);
    }

    anda = gsap.to(trilha, {
      x: () => -percurso(),
      ease: 'none',
      onUpdate: atualizar,
      scrollTrigger: {
        trigger: palco,
        start: 'top top',
        end: () => `+=${percurso()}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefresh: () => {
          medir();
          atualizar();
        },
        onToggle: () => atualizarCursor(),
      },
    });
    st = anda.scrollTrigger;
    atualizar();

    // Rolagem da página que deixa o cartão k no centro da tela
    const yDoCartao = (k) => {
      const x = clamp(-percurso(), 0, largura() / 2 - centros[k]);
      return st.start + (-x / Math.max(1, percurso())) * (st.end - st.start);
    };

    irPara = (dir) => {
      const k = proximoIndice(dir);
      lembrarAlvo(k, 1300);
      rolarJanela(yDoCartao(k), { duration: 1.3 });
    };

    // Teclado: o foco num cartão fora da tela leva a galeria até ele
    const aoFocar = (e) => {
      const k = itens.indexOf(e.target.closest('.proj-card, .proj-fim'));
      if (k < 0) return;
      rolarJanela(yDoCartao(k), { duration: 1 });
    };
    trilha.addEventListener('focusin', aoFocar);

    // Parallax interno: a foto anda ±40px em x, contra o movimento da trilha
    itens.forEach((el) => {
      const img = el.querySelector('.proj-card__foto img');
      if (!img) return;
      gsap.fromTo(
        img,
        { x: -40 },
        {
          x: 40,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            containerAnimation: anda,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        },
      );
    });

    // O horizonte se desenha enquanto o palco chega
    gsap.fromTo(
      horizonte,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: palco, start: 'top 85%', end: 'top 20%', scrub: 0.8 },
      },
    );

    // ------------------------------------------------------- arrasto
    let arr = null;
    const aoApertar = (e) => {
      if (!e.isPrimary || e.button > 0 || !st?.isActive) return;
      if (e.target.closest('a, button')) return;
      arr = { id: e.pointerId, x0: e.clientX, s0: scrollAtual(), moveu: false, amostras: [{ t: e.timeStamp, x: e.clientX }] };
      try {
        palco.setPointerCapture(e.pointerId);
      } catch {
        /* sem captura, segue */
      }
      if (cursor) gsap.to(cursor, { scale: 0.85, duration: 0.3, ease: 'power3.out' });
    };
    const aoMover = (e) => {
      if (!arr || e.pointerId !== arr.id) return;
      const dx = e.clientX - arr.x0;
      if (!arr.moveu && Math.abs(dx) < 4) return;
      if (!arr.moveu) {
        arr.moveu = true;
        palco.classList.add('is-arrastando');
      }
      rolarJanela(clamp(st.start, st.end, arr.s0 - dx), { immediate: true, force: true });
      arr.amostras.push({ t: e.timeStamp, x: e.clientX });
      if (arr.amostras.length > 8) arr.amostras.shift();
    };
    const aoSoltar = (e) => {
      if (!arr || e.pointerId !== arr.id) return;
      const recentes = arr.amostras.filter((a) => e.timeStamp - a.t < 120);
      if (arr.moveu && recentes.length > 1) {
        const a = recentes[0];
        const b = recentes[recentes.length - 1];
        const v = (b.x - a.x) / Math.max(1, b.t - a.t); // px/ms
        if (Math.abs(v) > 0.05) {
          const alvo = clamp(st.start, st.end, scrollAtual() - v * 260);
          rolarJanela(alvo, { duration: 0.8, easing: (t) => 1 - (1 - t) ** 3 });
        }
      }
      try {
        palco.releasePointerCapture(e.pointerId);
      } catch {
        /* já solto */
      }
      palco.classList.remove('is-arrastando');
      arr = null;
      if (cursor) gsap.to(cursor, { scale: visivel ? 1 : 0.6, duration: 0.4, ease: 'expo.out' });
    };
    palco.addEventListener('pointerdown', aoApertar);
    palco.addEventListener('pointermove', aoMover);
    palco.addEventListener('pointerup', aoSoltar);
    palco.addEventListener('pointercancel', aoSoltar);

    // ------------------------------------------------------- cursor próprio
    function atualizarCursor() {
      if (!cursor || !st) return;
      const ativo = dentro && st.isActive;
      palco.classList.toggle('tem-cursor', ativo);
      const mostrar = ativo && !sobreControle;
      if (mostrar === visivel) return;
      visivel = mostrar;
      gsap.to(cursor, {
        opacity: mostrar ? 1 : 0,
        scale: mostrar ? (arr ? 0.85 : 1) : 0.6,
        duration: 0.45,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    }
    const aoEntrar = (e) => {
      if (e.pointerType !== 'mouse') return;
      dentro = true;
      gsap.set(cursor, { x: e.clientX, y: e.clientY });
      atualizarCursor();
    };
    const aoPassar = (e) => {
      if (e.pointerType !== 'mouse') return;
      dentro = true;
      xTo(e.clientX);
      yTo(e.clientY);
      sobreControle = Boolean(e.target.closest('a, button'));
      atualizarCursor();
    };
    const aoSair = () => {
      dentro = false;
      atualizarCursor();
    };
    if (desktop) {
      cursor = document.createElement('div');
      cursor.className = 'proj-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      cursor.innerHTML = '<span>Arraste</span>';
      document.body.append(cursor);
      gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 });
      xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
      yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
      palco.addEventListener('pointerenter', aoEntrar);
      palco.addEventListener('pointermove', aoPassar);
      palco.addEventListener('pointerleave', aoSair);
    }

    return () => {
      palco.classList.remove('is-pin', 'tem-cursor', 'is-arrastando');
      trilha.removeEventListener('focusin', aoFocar);
      palco.removeEventListener('pointerdown', aoApertar);
      palco.removeEventListener('pointermove', aoMover);
      palco.removeEventListener('pointerup', aoSoltar);
      palco.removeEventListener('pointercancel', aoSoltar);
      palco.removeEventListener('pointerenter', aoEntrar);
      palco.removeEventListener('pointermove', aoPassar);
      palco.removeEventListener('pointerleave', aoSair);
      cursor?.remove();
      itens.forEach((el) => el.classList.remove('is-ativo'));
      indice = -1;
    };
  }

  // ===================================================== modo: carrossel nativo
  function modoNativo() {
    palco.classList.remove('is-pin');
    const recuo = () => parseFloat(getComputedStyle(trilha).paddingLeft) || 0;

    function atualizar() {
      const sl = trilha.scrollLeft;
      const max = trilha.scrollWidth - trilha.clientWidth;
      const pad = recuo();
      let melhor = 0;
      let menor = Infinity;
      itens.forEach((el, k) => {
        const d = Math.abs(el.offsetLeft - pad - sl);
        if (d < menor) {
          menor = d;
          melhor = k;
        }
      });
      if (max > 0 && sl >= max - 2) melhor = itens.length - 1;
      marcarAtivo(melhor);
      progresso(max > 0 ? sl / max : 0);
    }

    let raf = 0;
    const aoRolar = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        atualizar();
      });
    };
    trilha.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRolar);

    irPara = (dir) => {
      const k = proximoIndice(dir);
      lembrarAlvo(k, 700);
      trilha.scrollTo({ left: itens[k].offsetLeft - recuo(), behavior: reduce ? 'auto' : 'smooth' });
    };
    atualizar();

    return () => {
      cancelAnimationFrame(raf);
      trilha.removeEventListener('scroll', aoRolar);
      window.removeEventListener('resize', aoRolar);
      indice = -1;
    };
  }

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => (reduce ? modoNativo() : modoPreso()));
  mm.add('(max-width: 1023.98px)', () => modoNativo());

  // ================================================== transição "Noite"
  // Criada depois da galeria (e com prioridade menor) para medir o fim de
  // #projetos já com o espaço do pin.
  const html = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const tema = (noite) => {
    if (noite) html.dataset.tema = 'noite';
    else delete html.dataset.tema;
    meta?.setAttribute('content', noite ? COR_NOITE : COR_DIA);
  };
  ScrollTrigger.create({
    trigger: raiz,
    start: 'top 55%',
    end: 'bottom 45%',
    refreshPriority: -1,
    onToggle: (self) => tema(self.isActive),
    onRefresh: (self) => {
      const y = self.scroll();
      tema(y > self.start && y < self.end);
    },
  });
}
