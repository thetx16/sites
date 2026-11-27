// =============================================================================
// manifesto.js · dobra #manifesto
// No modo quadro (≥ 1024, com movimento) o .mani-quadro recebe o vídeo do topo
// (topo.js cuida de tudo). Fora dele (celular, tablet, tela baixa) o quadro é
// uma foto parada: a moldura assenta e a foto abre por uma máscara de baixo.
// Rótulo, h2, parágrafos, números e link usam os genéricos do motion.js.
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// =============================================================================
import { MQ_QUADRO } from './topo.js';

export default function init(ctx) {
  const raiz = document.getElementById('manifesto');
  if (!raiz || ctx.reduce) return;
  const { gsap } = ctx;
  const quadro = raiz.querySelector('[data-mani-quadro]');
  const foto = quadro?.querySelector('img');
  const legenda = raiz.querySelector('[data-mani-legenda]');
  if (!quadro || !foto) return;

  const mm = gsap.matchMedia();
  mm.add(`not all and ${MQ_QUADRO}`, () => {
    gsap
      .timeline({ scrollTrigger: { trigger: quadro, start: 'top 88%', once: true } })
      .fromTo(
        quadro,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out', clearProps: 'transform' },
        0,
      )
      .fromTo(
        foto,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', clearProps: 'clipPath' },
        0.15,
      )
      .fromTo(legenda, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.45);
  });
}
