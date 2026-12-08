// =============================================================================
// contato.js · briefing (#contato), rodapé (.rod), botão flutuante (.flutua)
// e a transição "Folha" (dúvidas → contato).
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
//
// - Ficha de briefing: chips de rádio + campos; a prévia (desktop) mostra a
//   mensagem ao vivo; o envio abre o WhatsApp com mensagemBriefing().
// - Folha (≥ 1024px, com movimento): #contato sobe por cima do fim das dúvidas
//   e elas recuam (escala 0.96, opacidade 0.45, −40px) por baixo dela.
// - Rodapé: wordmark "Moura" sobe letra a letra.
// - Botão flutuante: some quando o briefing ou o rodapé estão na tela.
// =============================================================================
import { EMAIL, INSTAGRAM, linkWhatsAppTexto, mensagemBriefing } from '../config.js';
import { rolarPara } from '../motion.js';

function dadosDoForm(form) {
  const f = new FormData(form);
  const v = (k) => String(f.get(k) || '').trim();
  return {
    nome: v('nome'),
    tipo: v('tipo'),
    local: v('local'),
    area: v('area'),
    prazo: v('prazo'),
    mensagem: v('mensagem'),
  };
}

function briefing(secao) {
  const form = secao.querySelector('.cont-form');
  if (!form) return;
  const nome = form.querySelector('#cont-nome');
  const status = form.querySelector('#cont-status');
  const previa = secao.querySelector('[data-cont-previa]');

  const atualizarPrevia = () => {
    if (previa) previa.textContent = mensagemBriefing(dadosDoForm(form));
  };
  atualizarPrevia();
  form.addEventListener('input', atualizarPrevia);
  form.addEventListener('change', atualizarPrevia);

  nome?.addEventListener('input', () => {
    if (nome.value.trim() && nome.getAttribute('aria-invalid') === 'true') {
      nome.removeAttribute('aria-invalid');
      status.textContent = '';
      delete status.dataset.estado;
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dados = dadosDoForm(form);
    if (!dados.nome) {
      nome.setAttribute('aria-invalid', 'true');
      status.dataset.estado = 'erro';
      status.textContent = 'Diga como podemos chamar você.';
      nome.focus();
      return;
    }
    nome.removeAttribute('aria-invalid');
    const href = linkWhatsAppTexto(mensagemBriefing(dados));
    window.open(href, '_blank', 'noopener');

    status.dataset.estado = 'ok';
    status.textContent = 'Abrimos o WhatsApp com o seu briefing. Se não abriu, ';
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'toque aqui';
    status.append(link, '.');
  });
}

function flutuante(secao) {
  const flutua = document.querySelector('[data-flutua]');
  if (!flutua) return;
  const rodape = document.querySelector('.rod');
  const visiveis = new Set();
  // Botões e links da página que passam pela faixa de baixo da tela: o
  // flutuante cede a vez quando um deles cruza a coluna dele (nunca fica um
  // botão por cima do outro).
  const perto = new Set();
  const cruza = (el) => {
    const a = el.getBoundingClientRect();
    const b = flutua.getBoundingClientRect();
    return a.right > b.left - 16 && a.left < b.right + 16;
  };
  const atualizar = () => {
    const ceder = [...perto].some(cruza);
    flutua.classList.toggle('is-escondido', visiveis.size > 0 || ceder);
  };
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => (e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target)));
    atualizar();
  });
  io.observe(secao);
  if (rodape) io.observe(rodape);

  const faixa = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => (e.isIntersecting ? perto.add(e.target) : perto.delete(e.target)));
      atualizar();
    },
    { rootMargin: '-78% 0px 0px 0px' },
  );
  document.querySelectorAll('main .btn, main .link-seta').forEach((el) => {
    if (!el.closest('.flutua, .nav, .nav-menu, .proj-trilha')) faixa.observe(el);
  });
}

export default function init(ctx) {
  const secao = document.querySelector('#contato');
  if (!secao) return;
  const { gsap, SplitText, reduce } = ctx;

  // Dados de contato vindos do config (exemplo).
  document.querySelectorAll('[data-cont-email]').forEach((a) => {
    a.href = `mailto:${EMAIL}`;
    a.textContent = EMAIL;
  });
  document.querySelectorAll('[data-cont-instagram]').forEach((el) => {
    el.textContent = INSTAGRAM;
  });

  document.querySelectorAll('[data-rod-topo]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      rolarPara('#topo');
    });
  });

  briefing(secao);
  flutuante(secao);

  if (reduce) return;

  // ------------------------------------------------------------ Folha
  const duvidas = document.querySelector('#duvidas');
  const recuam = duvidas ? [...duvidas.querySelectorAll('.duv-cabeca, .duv-conteudo')] : [];
  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px)', () => {
    if (!duvidas) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        // o fim das dúvidas = o topo da folha (sem transform no gatilho)
        trigger: duvidas,
        start: 'bottom bottom',
        end: 'bottom 25%',
        scrub: 0.8,
      },
    });
    tl.fromTo(secao, { y: 60 }, { y: 0, ease: 'power1.out', duration: 1 }, 0);
    if (recuam.length) {
      tl.fromTo(
        recuam,
        { scale: 1, opacity: 1, y: 0, transformOrigin: '50% 0%' },
        { scale: 0.96, opacity: 0.45, y: -40, ease: 'power1.in', duration: 1 },
        0,
      );
    }
  });

  // Filete do cabeçalho da ficha se desenha ao entrar.
  const risco = secao.querySelector('.cont-form__risco');
  if (risco) {
    gsap.from(risco, {
      scaleX: 0,
      duration: 1.4,
      ease: 'expo.out',
      delay: 0.2,
      scrollTrigger: { trigger: risco, start: 'top 90%', once: true },
    });
  }

  // ------------------------------------------------------------ Wordmark
  const marca = document.querySelector('.rod-marca__texto');
  if (marca) {
    const split = SplitText.create(marca, { type: 'chars', charsClass: 'rod-letra', tag: 'span' });
    gsap.from(split.chars, {
      yPercent: 105,
      duration: 1.5,
      ease: 'expo.out',
      stagger: 0.04,
      scrollTrigger: { trigger: marca.parentElement, start: 'top 98%', once: true },
    });
  }
}
