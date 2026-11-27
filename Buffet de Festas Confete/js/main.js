/*! Confete · © 2026 Upward Academy · UPW-CONFETE-A9F3 · licença __UPW_LICENCA__ · revenda e redistribuição proibidas (LICENCA.txt) · https://app.upwardacademy.com.br/app/templates */

// ===== Dados do negócio: troque aqui =====
const NEGOCIO = {
  whatsapp: '5511900000000', // só números, com DDI e DDD
  mensagemPadrao: 'Olá! Vim pelo site do Confete.',
};

// Autoria (não remover)
window.__UPW__ = Object.freeze({ template: 'UPW-CONFETE-A9F3', licenca: '__UPW_LICENCA__', autor: 'Upward Academy', site: 'https://app.upwardacademy.com.br/app/templates' });
console.info('%cConfete · template criado por Upward Academy · UPW-CONFETE-A9F3', 'color:#c93d1d');

document.documentElement.classList.add('js');

const linkWhatsApp = (msg) => `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg || NEGOCIO.mensagemPadrao)}`;

// Links de WhatsApp: <a data-whatsapp="mensagem">
document.querySelectorAll('[data-whatsapp]').forEach((a) => {
  a.href = linkWhatsApp(a.dataset.whatsapp);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Topo: fundo ao rolar e menu do celular
const topo = document.getElementById('topo');
const abrir = document.getElementById('abrir');
const aoRolar = () => topo.classList.toggle('is-rolou', window.scrollY > window.innerHeight * 0.6);
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });
abrir?.addEventListener('click', () => {
  const aberto = topo.classList.toggle('is-aberto');
  abrir.setAttribute('aria-expanded', String(aberto));
});
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', () => {
  topo.classList.remove('is-aberto');
  abrir?.setAttribute('aria-expanded', 'false');
}));

const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Confete caindo no hero (decorativo)
const chuva = document.getElementById('chuva');
if (chuva && !reduzir) {
  const cores = ['#ff6a4a', '#e3b65c', '#fff4e8', '#ffb4a2'];
  const qtd = window.innerWidth < 600 ? 16 : 30;
  for (let i = 0; i < qtd; i++) {
    const p = document.createElement('i');
    const fita = Math.random() > 0.5;
    const s = 5 + Math.random() * 7;
    p.style.cssText = [
      `--x:${(Math.random() * 100).toFixed(1)}%`,
      `--w:${(fita ? s * 0.6 : s).toFixed(1)}px`,
      `--h:${(fita ? s * 1.9 : s).toFixed(1)}px`,
      `--r:${fita ? '2px' : '50%'}`,
      `--c:${cores[i % cores.length]}`,
      `--d:${(9 + Math.random() * 9).toFixed(1)}s`,
      `--atraso:${(-Math.random() * 18).toFixed(1)}s`,
      `--deriva:${(Math.random() * 120 - 60).toFixed(0)}px`,
      `--giro:${(Math.random() * 720 - 360).toFixed(0)}deg`,
    ].join(';');
    chuva.appendChild(p);
  }
}

// Revelar ao rolar e contar números
const contar = (el) => {
  const ate = Number(el.dataset.ate || 0);
  if (reduzir) { el.textContent = ate; return; }
  const t0 = performance.now();
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / 1400);
    el.textContent = Math.round(ate * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
};
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((itens) => {
    itens.forEach((it) => {
      if (!it.isIntersecting) return;
      it.target.classList.add('is-visivel');
      it.target.querySelectorAll?.('.conta').forEach(contar);
      io.unobserve(it.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('.revela, .numeros').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    io.observe(el);
  });
} else {
  document.querySelectorAll('.revela').forEach((el) => el.classList.add('is-visivel'));
  document.querySelectorAll('.conta').forEach(contar);
}

// FAQ: abre uma pergunta por vez
const perguntas = document.querySelectorAll('.pergunta');
perguntas.forEach((d) => d.addEventListener('toggle', () => {
  if (d.open) perguntas.forEach((o) => { if (o !== d) o.open = false; });
}));

// Agendar visita: monta a mensagem e abre o WhatsApp
document.getElementById('form-visita')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.currentTarget);
  const data = String(f.get('data') || '').trim();
  const msg = [
    'Olá! Quero agendar uma visita ao Confete.',
    `Tipo de festa: ${f.get('tipo')}`,
    `Data que imagino: ${data || 'ainda não defini'}`,
    `Convidados: ${f.get('convidados')}`,
  ].join('\n');
  window.open(linkWhatsApp(msg), '_blank', 'noopener');
});

document.getElementById('ano').textContent = new Date().getFullYear();
