// =============================================================================
// main.js · liga a página: estilos, rolagem suave, WhatsApp, botões, folio e
// dobras. Cada dobra mora em ./sections/<nome>.js e exporta
// `default function init(ctx)`. Para acrescentar uma dobra: crie o partial,
// o CSS e o JS e registre aqui.
// =============================================================================
import '@fontsource-variable/fraunces/opsz.css';
import '@fontsource-variable/fraunces/opsz-italic.css';
import '@fontsource-variable/inter-tight';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';
import '../styles/sections/topo.css';
import '../styles/sections/manifesto.css';
import '../styles/sections/projetos.css';
import '../styles/sections/croqui.css';
import '../styles/sections/materiais.css';
import '../styles/sections/processo.css';
import '../styles/sections/estudio.css';
import '../styles/sections/duvidas.css';
import '../styles/sections/contato.css';

import { linkWhatsApp } from './config.js';
import {
  contadores,
  desktop,
  gsap,
  iniciarRolagem,
  lenis as _lenis,
  parallax,
  partirTitulos,
  reduce,
  revelar,
  revelarFotos,
  ScrollTrigger,
  SplitText,
} from './motion.js';

import topo from './sections/topo.js';
import manifesto from './sections/manifesto.js';
import projetos from './sections/projetos.js';
import croqui from './sections/croqui.js';
import materiais from './sections/materiais.js';
import processo from './sections/processo.js';
import estudio from './sections/estudio.js';
import duvidas from './sections/duvidas.js';
import contato from './sections/contato.js';

const DOBRAS = { topo, manifesto, projetos, croqui, materiais, processo, estudio, duvidas, contato };

// Links de WhatsApp: <a data-wa="contexto">
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = linkWhatsApp(a.dataset.wa);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Rótulo dos botões duplicado para o deslize no hover (o 2º é decorativo).
document.querySelectorAll('.btn__rotulo').forEach((r) => {
  if (r.children.length) return;
  const t = r.textContent.trim();
  r.innerHTML = '';
  const a = document.createElement('span');
  a.textContent = t;
  const b = document.createElement('span');
  b.textContent = t;
  b.setAttribute('aria-hidden', 'true');
  r.append(a, b);
});

// O módulo subiu: o fallback do index.html não deve mais desligar o movimento.
window.__movimentoOk = true;

/**
 * Folio (cabeça corrida na margem esquerda, ≥ 1024px): mostra "NN / TT ·
 * Nome" da dobra que está no meio da tela. Dobras sem data-folio (o topo)
 * escondem o folio. Ao trocar, o nome sobe por uma máscara.
 */
function iniciarFolio() {
  const folio = document.querySelector('[data-folio-raiz]');
  if (!folio) return;
  const num = folio.querySelector('.folio__num');
  const total = folio.querySelector('.folio__total');
  const nome = folio.querySelector('.folio__nome');
  const comFolio = [...document.querySelectorAll('[data-dobra][data-folio]')];
  total.textContent = String(comFolio.length).padStart(2, '0');
  let atual = null;

  const mostrar = (secao) => {
    if (secao === atual) return;
    atual = secao;
    if (!secao.dataset.folio) {
      folio.classList.remove('is-visivel');
      return;
    }
    folio.classList.add('is-visivel');
    num.textContent = String(comFolio.indexOf(secao) + 1).padStart(2, '0');
    nome.textContent = secao.dataset.folio;
    if (!reduce) gsap.fromTo(nome, { yPercent: -100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'expo.out' });
  };

  // As dobras podem se sobrepor (na transição "Quadro" o topo preso fica por
  // baixo do manifesto). Vale a ÚLTIMA, na ordem do documento, que cruza a
  // linha do meio da tela: é a que está por cima. O IntersectionObserver só
  // avisa quando alguma cruza a linha; a escolha é pelo retângulo.
  const dobras = [...document.querySelectorAll('[data-dobra]')];
  const escolher = () => {
    const meio = window.innerHeight / 2;
    let achada = null;
    dobras.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.top <= meio && r.bottom > meio) achada = s;
    });
    if (achada) mostrar(achada);
  };
  const io = new IntersectionObserver(escolher, { rootMargin: '-50% 0px -50% 0px' });
  dobras.forEach((s) => io.observe(s));
}

async function iniciar() {
  const lenis = iniciarRolagem() ?? _lenis;
  // Títulos partidos dependem da fonte final (largura das linhas).
  try {
    await document.fonts.ready;
  } catch {
    /* segue com a fonte que houver */
  }
  const ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop };
  for (const [nome, init] of Object.entries(DOBRAS)) {
    try {
      init(ctx);
    } catch (erro) {
      console.error(`[${nome}]`, erro);
    }
  }
  partirTitulos();
  revelar();
  revelarFotos();
  parallax();
  contadores();
  iniciarFolio();
  if (document.readyState === 'complete') ScrollTrigger.refresh();
  else window.addEventListener('load', () => ScrollTrigger.refresh());
}

iniciar();
