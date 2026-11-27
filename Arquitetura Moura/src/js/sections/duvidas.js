// =============================================================================
// duvidas.js · acordeão da dobra #duvidas (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
//
// Cada pergunta é um <button aria-expanded aria-controls> com um painel
// role=region. Altura animada 0 ↔ auto (0.6s power3.inOut) e a resposta com
// fade + 8px. Mais de uma pode ficar aberta. A transição "Folha" (dúvidas
// recuando sob o briefing) mora em contato.js.
// =============================================================================
export default function init(ctx) {
  const raiz = document.querySelector('#duvidas');
  if (!raiz) return;
  const { gsap, ScrollTrigger, reduce } = ctx;

  // Recalcula as posições da página quando a altura do acordeão muda.
  let refreshPendente = null;
  const recalcular = () => {
    clearTimeout(refreshPendente);
    refreshPendente = setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  const abrir = (botao, painel) => {
    botao.setAttribute('aria-expanded', 'true');
    const estavaFechado = painel.hidden;
    const alturaAtual = estavaFechado ? 0 : painel.offsetHeight;
    painel.hidden = false;
    if (reduce) {
      recalcular();
      return;
    }
    const resposta = painel.firstElementChild;
    gsap.killTweensOf([painel, resposta]);
    gsap.fromTo(
      painel,
      { height: alturaAtual },
      { height: 'auto', duration: 0.6, ease: 'power3.inOut', onComplete: recalcular },
    );
    gsap.fromTo(resposta, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.12, ease: 'power3.out' });
  };

  const fechar = (botao, painel) => {
    botao.setAttribute('aria-expanded', 'false');
    if (reduce) {
      painel.hidden = true;
      recalcular();
      return;
    }
    const resposta = painel.firstElementChild;
    gsap.killTweensOf([painel, resposta]);
    gsap.to(resposta, { opacity: 0, y: 8, duration: 0.3, ease: 'power2.in' });
    gsap.to(painel, {
      height: 0,
      duration: 0.6,
      ease: 'power3.inOut',
      onComplete: () => {
        painel.hidden = true;
        gsap.set(painel, { clearProps: 'height' });
        recalcular();
      },
    });
  };

  raiz.querySelectorAll('.duv-botao').forEach((botao) => {
    const painel = document.getElementById(botao.getAttribute('aria-controls'));
    if (!painel) return;
    botao.addEventListener('click', () => {
      if (botao.getAttribute('aria-expanded') === 'true') fechar(botao, painel);
      else abrir(botao, painel);
    });
  });
}
