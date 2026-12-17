/*! Forno Vivo · © 2026 Upward Academy · UPW-FORNO-Z3P8 · licença __UPW_LICENCA__ · revenda e redistribuição proibidas (LICENCA.txt) · https://app.upwardacademy.com.br/app/templates */

// ===== Dados do negócio: troque aqui =====
const NEGOCIO = {
  whatsapp: '5511900000000', // só números, com DDI e DDD
  mensagemPadrao: 'Olá! Vim pelo site da Forno Vivo.',
};

// Autoria (não remover)
window.__UPW__ = Object.freeze({ template: 'UPW-FORNO-Z3P8', licenca: '__UPW_LICENCA__', autor: 'Upward Academy', site: 'https://app.upwardacademy.com.br/app/templates' });
console.info('%cForno Vivo · template criado por Upward Academy · UPW-FORNO-Z3P8', 'color:#ff5b1f');

document.documentElement.classList.add('js');

// Links de WhatsApp: <a data-whatsapp="mensagem">
document.querySelectorAll('[data-whatsapp]').forEach((a) => {
  const msg = a.dataset.whatsapp || NEGOCIO.mensagemPadrao;
  a.href = `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Topo: fundo ao rolar e menu do celular
const topo = document.getElementById('topo');
const abrir = document.getElementById('abrir');
const aoRolar = () => topo.classList.toggle('is-rolou', window.scrollY > 40);
aoRolar();
window.addEventListener('scroll', aoRolar, { passive: true });
const fecharMenu = () => {
  topo.classList.remove('is-aberto');
  abrir?.setAttribute('aria-expanded', 'false');
  abrir?.setAttribute('aria-label', 'Abrir o menu');
};
abrir?.addEventListener('click', () => {
  const aberto = topo.classList.toggle('is-aberto');
  abrir.setAttribute('aria-expanded', String(aberto));
  abrir.setAttribute('aria-label', aberto ? 'Fechar o menu' : 'Abrir o menu');
});
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', fecharMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharMenu(); });

// Revelar ao rolar e contar números
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const contar = (el) => {
  const ate = Number(el.dataset.ate || 0);
  if (reduzir) { el.textContent = ate; return; }
  const t0 = performance.now();
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / 1600);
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
      if (it.target.classList.contains('conta')) contar(it.target);
      io.unobserve(it.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  document.querySelectorAll('.revela, .conta').forEach((el, i) => {
    if (el.classList.contains('revela')) el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    io.observe(el);
  });
} else {
  document.querySelectorAll('.revela').forEach((el) => el.classList.add('is-visivel'));
  document.querySelectorAll('.conta').forEach(contar);
}

document.getElementById('ano').textContent = new Date().getFullYear();
