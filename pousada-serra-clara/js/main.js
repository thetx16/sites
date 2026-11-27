/*! Serra Clara · © 2026 Upward Academy · UPW-SERRACLARA-H6M2 · licença __UPW_LICENCA__ · revenda e redistribuição proibidas (LICENCA.txt) · https://app.upwardacademy.com.br/app/templates */

// ===== Dados do negócio: troque aqui =====
const NEGOCIO = {
  whatsapp: '5511900000000', // só números, com DDI e DDD
  mensagemPadrao: 'Olá! Vim pelo site da Pousada Serra Clara.',
};

// Autoria (não remover)
window.__UPW__ = Object.freeze({ template: 'UPW-SERRACLARA-H6M2', licenca: '__UPW_LICENCA__', autor: 'Upward Academy', site: 'https://app.upwardacademy.com.br/app/templates' });
console.info('%cSerra Clara · template criado por Upward Academy · UPW-SERRACLARA-H6M2', 'color:#4c5a36');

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
const aoRolar = () => {
  const passou = window.scrollY > window.innerHeight * 0.6;
  topo.classList.toggle('is-rolou', passou);
  document.documentElement.classList.toggle('passou-hero', passou);
};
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

// Entrada do hero
requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector('.hero')?.classList.add('is-pronto')));

// Revelar ao rolar e contar números
const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const formatar = (n) => n.toLocaleString('pt-BR');
const contar = (el) => {
  const ate = Number(el.dataset.ate || 0);
  if (reduzir) { el.textContent = formatar(ate); return; }
  const t0 = performance.now();
  const passo = (t) => {
    const p = Math.min(1, (t - t0) / 1500);
    el.textContent = formatar(Math.round(ate * (1 - Math.pow(1 - p, 3))));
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
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  document.querySelectorAll('.revela').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.08}s`;
    io.observe(el);
  });
} else {
  document.querySelectorAll('.revela').forEach((el) => el.classList.add('is-visivel'));
  document.querySelectorAll('.conta').forEach(contar);
}

document.getElementById('ano').textContent = new Date().getFullYear();
