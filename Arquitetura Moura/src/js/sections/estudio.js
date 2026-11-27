// =============================================================================
// estudio.js · dobra #estudio (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
//
// - Retrato: máscara abre de baixo + o invólucro de parallax vai 1.12→1 (a
//   <img> de dentro fica com o parallax genérico data-parallax="36"; por isso
//   o retrato NÃO usa data-foto, que também escalaria a mesma <img>).
// - Foto pequena de materiais: parallax próprio, mais rápido (sobe até −60px).
// - Citação (≥ 1024px com movimento): as palavras acendem 0.25→1 com a rolagem.
// =============================================================================
import { rolarPara } from '../motion.js';

export default function init(ctx) {
  const raiz = document.querySelector('#estudio');
  if (!raiz) return;
  const { gsap, SplitText, reduce } = ctx;

  raiz.querySelectorAll('[data-est-rolar]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      rolarPara(a.getAttribute('href'));
    });
  });

  if (reduce) return;

  // ------------------------------------------------------------ Retrato
  const foto = raiz.querySelector('[data-est-foto]');
  const par = foto?.querySelector('.est-foto__par');
  if (foto && par) {
    gsap
      .timeline({ scrollTrigger: { trigger: foto, start: 'top 86%', once: true } })
      .to(foto, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.out' }, 0)
      .from(par, { scale: 1.12, duration: 1.9, ease: 'expo.out' }, 0);
  }

  // ------------------------------------------------------------ Foto pequena
  const detalhe = raiz.querySelector('[data-est-detalhe]');
  const moldura = detalhe?.querySelector('.est-detalhe__moldura');
  const imgDetalhe = moldura?.querySelector('img');
  if (detalhe && moldura) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: detalhe, start: 'top 92%', once: true }, delay: 0.25 });
    tl.fromTo(moldura, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.3, ease: 'expo.out' }, 0);
    if (imgDetalhe) {
      tl.fromTo(
        imgDetalhe,
        { clipPath: 'inset(100% 0 0 0)' },
        { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'expo.out' },
        0.1,
      );
    }
  }

  const mm = gsap.matchMedia();

  mm.add(
    { desk: '(min-width: 1024px)', mob: '(max-width: 1023.98px)' },
    (c) => {
      const { desk } = c.conditions;

      // Parallax da foto pequena: anda mais rápido que o retrato.
      if (detalhe) {
        gsap.fromTo(
          detalhe,
          { y: desk ? 36 : 16 },
          {
            y: desk ? -60 : -32,
            ease: 'none',
            scrollTrigger: {
              trigger: raiz.querySelector('.est-quadro'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      }

      // Citação: palavras acendem com a rolagem (só desktop).
      const texto = raiz.querySelector('.est-citacao__texto');
      if (desk && texto) {
        const split = SplitText.create(texto, { type: 'words', wordsClass: 'est-palavra', tag: 'span' });
        gsap.fromTo(
          split.words,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: {
              trigger: texto,
              start: 'top 78%',
              end: 'bottom 46%',
              scrub: 0.6,
            },
          },
        );
      }
    },
  );

  // Assinatura: o filete se desenha antes do nome.
  const risco = raiz.querySelector('.est-assinatura__risco');
  if (risco) {
    gsap.from(risco, {
      scaleX: 0,
      duration: 1.2,
      ease: 'expo.out',
      delay: 0.2,
      scrollTrigger: { trigger: risco, start: 'top 92%', once: true },
    });
  }
}
