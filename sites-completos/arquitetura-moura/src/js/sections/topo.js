// =============================================================================
// topo.js · nav fixa (estado sobre o vídeo → vidro; some ao descer depois de 2
// telas), menu de celular (dialog com foco preso), vídeo do hero (troca de
// fonte em 768px, pausa fora da tela) e a transição QUADRO: o vídeo em tela
// cheia encolhe com a rolagem até o furo do passe-partout do .mani-quadro.
// Contratos que escreve: html.passou-topo, html.menu-aberto.
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// =============================================================================
import { rolarPara } from '../motion.js';

/** Modo "quadro" (palco preso + vídeo que vira quadro). manifesto.js usa. */
export const MQ_QUADRO = '(min-width: 1024px) and (min-height: 620px)';
const MQ_RETRATO = '(max-width: 767px)';
const MQ_MENU = '(max-width: 1023.98px)';

export default function init(ctx) {
  const topo = document.getElementById('topo');
  if (!topo) return;
  const $ = (sel, raiz = topo) => raiz.querySelector(sel);
  const mani = document.getElementById('manifesto');

  const els = {
    topo,
    mani,
    nav: document.querySelector('[data-nav]'),
    navIn: document.querySelector('[data-nav-in]'),
    palco: $('[data-topo-palco]'),
    midia: $('[data-topo-midia]'),
    midiaIn: $('[data-topo-midia-in]'),
    zoom: $('[data-topo-zoom]'),
    video: $('[data-topo-video]'),
    scrim: $('[data-topo-scrim]'),
    texto: $('[data-topo-texto]'),
    lado: $('[data-topo-lado]'),
    ficha: $('[data-topo-ficha]'),
    role: $('[data-topo-role]'),
    titulo: $('#topo-titulo'),
    slot: mani?.querySelector('.mani-quadro') ?? null,
    passe: mani?.querySelector('[data-mani-passe]') ?? null,
    legendaQ: mani?.querySelector('[data-mani-legenda]') ?? null,
  };

  const estado = {
    quadro: false,
    /** rolagem (px) em que o palco solta: topo + altura do topo − palco */
    fim: () => {
      const t = topo.getBoundingClientRect();
      return t.top + window.scrollY + t.height - els.palco.getBoundingClientRect().height;
    },
  };

  iniciarLinks(ctx);
  iniciarMenu(ctx);
  iniciarNav(els, estado, ctx);
  iniciarVideo(els, estado, ctx);

  if (ctx.reduce) return;
  entrada(els, ctx);
  transicoes(els, estado, ctx);
}

/* ------------------------------------------------------------ Navegação */
function irPara(href, ctx) {
  const alvo = href && href.startsWith('#') ? document.querySelector(href) : null;
  if (!alvo) return false;
  if (alvo.id === 'topo') {
    if (ctx.lenis) ctx.lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: ctx.reduce ? 'auto' : 'smooth' });
  } else rolarPara(alvo);
  if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
  alvo.focus({ preventScroll: true });
  return true;
}

function iniciarLinks(ctx) {
  document.querySelectorAll('.nav [data-rolar], .topo [data-rolar], .mani [data-rolar]').forEach((a) => {
    a.addEventListener('click', (e) => {
      if (irPara(a.getAttribute('href'), ctx)) e.preventDefault();
    });
  });
}

/* ------------------------------------------------------------ Nav */
function iniciarNav(els, estado, ctx) {
  const { nav, palco } = els;
  if (!nav || !palco) return;
  const html = document.documentElement;
  let escondida = false;

  const setEscondida = (v) => {
    if (v === escondida) return;
    escondida = v;
    nav.classList.toggle('nav--escondida', v);
  };

  // Estado 2 quando o vídeo deixa de cobrir a barra: no modo quadro, logo
  // que o recorte começa (10% do percurso); fora dele, quando o palco passa.
  const limite = () => {
    const y0 = els.topo.getBoundingClientRect().top + window.scrollY;
    if (estado.quadro) return y0 + (estado.fim() - y0) * 0.1 + 4;
    return Math.max(0, y0 + palco.offsetHeight - nav.offsetHeight);
  };

  const atualizar = (y, dir) => {
    html.classList.toggle('passou-topo', y > limite());
    if (ctx.reduce || html.classList.contains('menu-aberto')) return;
    if (y < window.innerHeight * 2) setEscondida(false);
    else if (dir > 0) setEscondida(true);
    else if (dir < 0) setEscondida(false);
  };

  ctx.ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => atualizar(self.scroll(), ctx.lenis ? ctx.lenis.direction : self.direction),
    onRefresh: (self) => atualizar(self.scroll(), 0),
  });

  // Foco por teclado numa barra escondida: ela volta.
  nav.addEventListener('focusin', () => setEscondida(false));
  atualizar(window.scrollY, 0);
}

/* ------------------------------------------------------------ Menu (< 1024) */
function iniciarMenu(ctx) {
  const { gsap, reduce } = ctx;
  const abrir = document.querySelector('[data-nav-abrir]');
  const painel = document.querySelector('[data-nav-menu]');
  if (!abrir || !painel) return;
  const fechar = painel.querySelector('[data-nav-fechar]');
  const tracos = abrir.querySelector('[data-nav-tracos]');
  const xis = painel.querySelector('[data-nav-x]');
  const html = document.documentElement;
  const mq = window.matchMedia(MQ_MENU);
  let aberto = false;
  let anim = null;

  const focaveis = () =>
    [...painel.querySelectorAll('a[href], button:not([disabled])')].filter((el) => el.offsetParent !== null);

  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      fecharMenu();
      return;
    }
    if (e.key !== 'Tab') return;
    const lista = focaveis();
    if (!lista.length) return;
    const primeiro = lista[0];
    const ultimo = lista[lista.length - 1];
    if (!painel.contains(document.activeElement)) {
      e.preventDefault();
      primeiro.focus();
    } else if (e.shiftKey && document.activeElement === primeiro) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primeiro.focus();
    }
  };

  function abrirMenu() {
    if (aberto) return;
    aberto = true;
    anim?.kill();
    painel.hidden = false;
    abrir.setAttribute('aria-expanded', 'true');
    html.classList.add('menu-aberto');
    ctx.lenis?.stop();
    document.addEventListener('keydown', onKey);
    tracos?.classList.add('is-x');

    // Os 2 traços do botão do painel viram X (mesma posição do botão da barra).
    xis?.classList.remove('is-x');
    if (reduce) xis?.classList.add('is-x');
    else requestAnimationFrame(() => requestAnimationFrame(() => xis?.classList.add('is-x')));

    if (!reduce) {
      const titulos = painel.querySelectorAll('.nav-menu__t');
      const resto = painel.querySelectorAll('.nav-menu__n, .nav-menu__pe > *');
      anim = gsap
        .timeline()
        .fromTo(
          painel,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.out' },
        )
        .fromTo(titulos, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.06 }, 0.12)
        .fromTo(
          resto,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'expo.out', stagger: 0.04, clearProps: 'transform' },
          0.28,
        );
    }
    (fechar || focaveis()[0])?.focus();
  }

  function fecharMenu({ devolverFoco = true } = {}) {
    if (!aberto) return;
    aberto = false;
    abrir.setAttribute('aria-expanded', 'false');
    html.classList.remove('menu-aberto');
    ctx.lenis?.start();
    document.removeEventListener('keydown', onKey);
    tracos?.classList.remove('is-x');
    xis?.classList.remove('is-x');
    anim?.kill();

    const esconder = () => {
      painel.hidden = true;
      gsap.set(painel, { clearProps: 'clipPath' });
    };
    if (reduce || !devolverFoco) esconder();
    else {
      anim = gsap.to(painel, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.6,
        ease: 'expo.inOut',
        onComplete: esconder,
      });
    }
    if (devolverFoco) abrir.focus();
  }

  abrir.addEventListener('click', abrirMenu);
  fechar?.addEventListener('click', () => fecharMenu());

  // Link do menu: fecha na hora (libera a rolagem) e rola até a dobra.
  painel.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      fecharMenu({ devolverFoco: false });
      irPara(a.getAttribute('href'), ctx);
    });
  });

  mq.addEventListener('change', (e) => {
    if (!e.matches) fecharMenu({ devolverFoco: false });
  });
}

/* ------------------------------------------------------------ Vídeo */
function iniciarVideo(els, estado, ctx) {
  const { video, palco, slot } = els;
  if (!video) return;
  // O HTML nasce com preload="none": com movimento reduzido o vídeo nem é
  // baixado (fica o pôster; o CSS esconde o <video>).
  if (ctx.reduce) return;
  video.preload = 'auto';
  const mq = window.matchMedia(MQ_RETRATO);
  let palcoVisivel = true;
  let slotVisivel = false;

  video.addEventListener('playing', () => video.classList.add('is-tocando'));

  // Toca enquanto estiver à vista: no modo quadro, depois que o palco solta,
  // só enquanto o quadro estiver na tela.
  const deve = () => {
    if (document.hidden || !palcoVisivel) return false;
    if (!estado.quadro) return true;
    return slotVisivel || window.scrollY <= estado.fim() + 2;
  };

  const sincronizar = () => {
    if (deve()) {
      if (video.paused) {
        const p = video.play();
        if (p && p.catch) p.catch(() => {}); // autoplay bloqueado: fica o pôster
      }
    } else if (!video.paused) video.pause();
  };

  // Troca de fonte (16:9 ↔ retrato) ao cruzar 768px: o <source media> é
  // reavaliado no load().
  mq.addEventListener('change', () => {
    video.classList.remove('is-tocando');
    video.load();
    sincronizar();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      palcoVisivel = es[es.length - 1].isIntersecting;
      sincronizar();
    }).observe(palco);
    if (slot) {
      new IntersectionObserver((es) => {
        slotVisivel = es[es.length - 1].isIntersecting;
        sincronizar();
      }).observe(slot);
    }
  }
  document.addEventListener('visibilitychange', sincronizar);
  sincronizar();
}

/* ------------------------------------------------------------ Entrada (< 2s) */
function quandoPartido(el, cb) {
  if (!el) return;
  const pegar = () => {
    const linhas = el.querySelectorAll('.split-line');
    if (linhas.length) cb([...linhas]);
  };
  if (el.classList.contains('is-split')) {
    pegar();
    return;
  }
  const mo = new MutationObserver(() => {
    if (!el.classList.contains('is-split')) return;
    mo.disconnect();
    pegar();
  });
  mo.observe(el, { attributes: true, attributeFilter: ['class'] });
}

function entrada(els, ctx) {
  const { gsap } = ctx;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (els.zoom) tl.fromTo(els.zoom, { scale: 1.06 }, { scale: 1, duration: 1.8, ease: 'power3.out' }, 0);
  if (els.navIn) {
    tl.fromTo(els.navIn, { opacity: 0, y: -14 }, { opacity: 1, y: 0, duration: 1.1, clearProps: 'transform' }, 0.15);
  }
  if (els.ficha) {
    tl.fromTo(els.ficha, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1.1, clearProps: 'transform' }, 0.2);
  }
  if (els.role) tl.fromTo(els.role, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'power2.out' }, 1.05);

  // Apoio, CTAs e legenda (data-reveal): no topo entram com a página, sem
  // esperar cruzar 90% da tela (no desktop eles moram abaixo dessa linha).
  els.palco?.querySelectorAll('[data-reveal]').forEach((el) => {
    tl.to(el, { opacity: 1, y: 0, duration: 1.1 }, Number(el.dataset.revealDelay) || 0.6);
  });

  // h1 data-split="manual": motion.js parte em linhas (depois do init) e
  // aqui as linhas sobem por trás da máscara.
  quandoPartido(els.titulo, (linhas) => {
    tl.fromTo(linhas, { yPercent: 112 }, { yPercent: 0, duration: 1.25, stagger: 0.1 }, Math.max(0.3, tl.time()));
  });
}

/* ------------------------------------------------------------ Transições */
function transicoes(els, estado, ctx) {
  const mm = ctx.gsap.matchMedia();
  mm.add({ quadro: MQ_QUADRO, leve: `not all and ${MQ_QUADRO}` }, (c) => {
    if (c.conditions.quadro && els.mani && els.slot && els.passe) return montarQuadro(els, estado, ctx);
    return montarLeve(els, ctx);
  });
}

/**
 * QUADRO (≥ 1024, com movimento): #topo vira palco preso (220svh, palco
 * sticky de 100svh) e o manifesto sobe por cima nos últimos 100svh.
 * Linha do tempo (scrub 1) de 'top top' até o palco soltar:
 *   0–35%   texto, CTAs, legenda e indicador sobem 40px e somem; scrim some
 *   10–65%  .topo-midia fecha (clip-path) até o furo R do .mani-quadro e o
 *           vídeo de dentro encolhe de verdade (escala + deslocamento) até
 *           cobrir R
 *   60–100% passe-partout e legenda do quadro aparecem
 * O alvo é o furo do quadro ONDE ELE ESTÁ AGORA (o manifesto sobe por cima
 * do palco preso, então o furo se move durante a transição). Medir só a
 * posição final deixava a moldura até ~380px abaixo do vídeo no meio do
 * caminho; seguindo o furo a cada render, os dois chegam juntos.
 */
function montarQuadro(els, estado, ctx) {
  const { gsap, ScrollTrigger } = ctx;
  const { topo, palco, midia, midiaIn, scrim, texto, lado, mani, slot, passe, legendaQ } = els;

  topo.classList.add('topo--quadro');
  mani.classList.add('mani--quadro-vivo');
  estado.quadro = true;

  // Largura da borda do passe-partout (o furo fica dentro dela).
  let borda = null;
  const lerBorda = () => {
    borda = parseFloat(getComputedStyle(passe).borderTopWidth) || 0;
  };
  const esquecer = () => {
    borda = null;
  };
  ScrollTrigger.addEventListener('refreshInit', esquecer);

  // Progresso do encolhimento (0 = tela cheia, 1 = dentro do furo).
  const prox = { p: 0 };
  const posicionar = () => {
    if (borda === null) lerBorda();
    const pr = palco.getBoundingClientRect();
    const sr = slot.getBoundingClientRect();
    const W = palco.clientWidth;
    const H = palco.clientHeight;
    const top = sr.top - pr.top + borda;
    const left = sr.left - pr.left + borda;
    const w = sr.width - 2 * borda;
    const h = sr.height - 2 * borda;
    const { p } = prox;
    const ir = (a, b) => a + (b - a) * p;
    midia.style.clipPath = `inset(${ir(0, top)}px ${ir(0, W - left - w)}px ${ir(0, H - top - h)}px ${ir(0, left)}px)`;
    gsap.set(midiaIn, {
      x: ir(0, left + w / 2 - W / 2),
      y: ir(0, top + h / 2 - H / 2),
      scale: ir(1, Math.max(w / W, h / H)),
      transformOrigin: '50% 50%',
    });
  };
  const aoAtualizar = () => posicionar();
  ScrollTrigger.addEventListener('refresh', aoAtualizar);

  // Enquanto o palco está preso, o quadro e a legenda ficam PARADOS na tela,
  // já no lugar onde estarão quando o palco soltar (o texto do manifesto
  // continua subindo ao lado). Assim o vídeo encolhe direto para dentro do
  // furo, sem descer junto com o manifesto. Depois de soltar, --q-dy = 0.
  const fixarQuadro = (y) => {
    mani.style.setProperty('--q-dy', `${-Math.max(0, estado.fim() - y)}px`);
  };
  const stQuadro = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => fixarQuadro(self.scroll()),
    onRefresh: (self) => fixarQuadro(self.scroll()),
  });
  fixarQuadro(window.scrollY);

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: topo,
      start: 'top top',
      end: () => `+=${Math.max(1, topo.getBoundingClientRect().height - palco.getBoundingClientRect().height)}`,
      scrub: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.fromTo([texto, lado], { y: 0, opacity: 1 }, { y: -40, opacity: 0, ease: 'power2.in', duration: 0.35 }, 0)
    .fromTo(scrim, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: 'power1.inOut' }, 0)
    .fromTo(prox, { p: 0 }, { p: 1, ease: 'power2.inOut', duration: 0.55 }, 0.1)
    .fromTo(passe, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power1.inOut' }, 0.6)
    .fromTo(legendaQ, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.65);
  // Reposiciona a cada render da linha do tempo (inclusive depois de p = 1,
  // enquanto o furo ainda sobe com o manifesto até o palco soltar).
  tl.eventCallback('onUpdate', posicionar);
  posicionar();

  return () => {
    ScrollTrigger.removeEventListener('refreshInit', esquecer);
    ScrollTrigger.removeEventListener('refresh', aoAtualizar);
    stQuadro.kill();
    mani.style.removeProperty('--q-dy');
    tl.eventCallback('onUpdate', null);
    midia.style.clipPath = '';
    gsap.set(midiaIn, { clearProps: 'transform' });
    topo.classList.remove('topo--quadro');
    mani.classList.remove('mani--quadro-vivo');
    estado.quadro = false;
  };
}

/**
 * Celular/tablet (ou tela baixa) com movimento: sem palco preso. Ao sair,
 * a mídia se recolhe um pouco (sugestão de virar quadro); o manifesto vem
 * logo abaixo com a foto parada no quadro.
 */
function montarLeve(els, ctx) {
  const { gsap } = ctx;
  const { palco, midia, midiaIn, texto, lado } = els;
  if (!palco || !midia || !midiaIn) return undefined;
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: palco, start: 'top top', end: 'bottom top', scrub: 0.6 },
    })
    .fromTo(midia, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 4% 6% 4%)' }, 0)
    .fromTo(midiaIn, { scale: 1 }, { scale: 0.96, transformOrigin: '50% 0%' }, 0);
  // O texto do herói sobe e some antes de chegar à barra (que segue
  // transparente sobre o vídeo): título e marca nunca se cruzam.
  if (texto && lado) {
    gsap.fromTo(
      [texto, lado],
      { y: 0, opacity: 1 },
      {
        y: -32,
        opacity: 0,
        ease: 'power1.in',
        scrollTrigger: { trigger: palco, start: 'top top', end: '40% top', scrub: 0.6 },
      },
    );
  }
  return undefined;
}
