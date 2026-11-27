// =============================================================================
// processo.js · dobra #processo (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// -----------------------------------------------------------------------------
// FIO (2ª metade): a .proc-linha nasce no topo da dobra, no x onde o fio de
// materiais termina, e vai até o ponto da última etapa. O preenchimento em
// argila desce com a rolagem (scrub 0.8); cada etapa acende quando a ponta do
// preenchimento passa pelo seu ponto (lido do próprio tween, então ponto e
// linha andam juntos). A cabeça sticky ganha um `top` que cabe na tela.
// Movimento reduzido: linha cheia e tudo ativo (só CSS).
// =============================================================================
export default function init(ctx) {
  const raiz = document.querySelector('#processo');
  if (!raiz) return;
  const { gsap, ScrollTrigger, reduce } = ctx;

  const linha = raiz.querySelector('.proc-linha');
  const fill = raiz.querySelector('.proc-linha__fill');
  const lista = raiz.querySelector('.proc-lista');
  const cabeca = raiz.querySelector('.proc-cabeca');
  const etapas = [...raiz.querySelectorAll('.proc-etapa')];
  const pontos = etapas.map((e) => e.querySelector('.proc-ponto'));
  if (!linha || !fill || !lista || !etapas.length) return;

  let altura = 0;
  let marcos = []; // centro de cada ponto, medido a partir do topo da linha

  // Mede a linha (topo da dobra → centro do último ponto) e o top da cabeça
  // sticky (112px, ou menos se a cabeça não couber na tela).
  const medir = () => {
    const topo = raiz.getBoundingClientRect().top;
    marcos = pontos.map((p) => {
      const r = p.getBoundingClientRect();
      return r.top + r.height / 2 - topo;
    });
    altura = Math.max(0, Math.round(marcos[marcos.length - 1]));
    raiz.style.setProperty('--proc-linha-h', `${altura}px`);
    if (cabeca) {
      const sobra = window.innerHeight - cabeca.offsetHeight - 24;
      raiz.style.setProperty('--proc-topo', `${Math.round(Math.min(112, sobra))}px`);
    }
  };

  medir();
  ScrollTrigger.addEventListener('refreshInit', medir);
  if (reduce) {
    window.addEventListener('resize', medir, { passive: true });
    return;
  }

  const acender = (escala) => {
    const ponta = escala * altura;
    etapas.forEach((e, k) => e.classList.toggle('is-ativa', ponta >= marcos[k] - 0.5));
  };

  const mm = gsap.matchMedia();
  mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023.98px)' }, (c) => {
    const { desk } = c.conditions;
    // Desktop: do topo da lista a 70% até o pé dela a 60% (a ponta fica perto
    // do meio da tela). Celular: a ponta acompanha a linha a 60% da tela,
    // já que ela atravessa a cabeça e a foto antes das etapas.
    const gatilho = desk
      ? { trigger: lista, start: 'top 70%', end: 'bottom 60%' }
      : { trigger: linha, start: 'top 60%', end: 'bottom 60%' };

    gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { ...gatilho, scrub: 0.8, invalidateOnRefresh: true },
        onUpdate: () => acender(Number(gsap.getProperty(fill, 'scaleY')) || 0),
      },
    );
    acender(Number(gsap.getProperty(fill, 'scaleY')) || 0);

    return () => etapas.forEach((e) => e.classList.remove('is-ativa'));
  });
}
