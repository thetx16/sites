// =============================================================================
// materiais.js · dobra #materiais (ver docs/BRIEF.md)
// ctx = { gsap, ScrollTrigger, SplitText, lenis, reduce, desktop }
// -----------------------------------------------------------------------------
// Paleta de amostras: ativar uma linha (hover, foco, clique/toque e, no
// desktop com movimento, a linha que cruza o meio da tela — vale a última
// ação) revela a foto do material aplicado por cima da anterior (máscara de
// baixo para cima + 1.08→1), troca a legenda por máscara e tinge a dobra.
// FIO: o filete do pé da dobra se desenha com a rolagem (scrub) e termina no
// nó de argila onde começa a .proc-linha.
// =============================================================================
export default function init(ctx) {
  const raiz = document.querySelector('#materiais');
  if (!raiz) return;
  const { gsap, ScrollTrigger, reduce } = ctx;

  const itens = [...raiz.querySelectorAll('.mat-item')];
  const camadas = [...raiz.querySelectorAll('.mat-camada')];
  const tintas = [...raiz.querySelectorAll('.mat-tinta > span')];
  const janela = raiz.querySelector('.mat-legenda__janela');
  if (!itens.length || itens.length !== camadas.length) return;

  // -------------------------------------------------------- pré-carregamento
  // As 6 fotos (800/1200, srcset normal para o Vite processar) nascem com
  // loading="lazy"; quando a dobra está a 1 tela de distância viram eager e
  // são decodificadas, para a troca não piscar.
  const carregar = () => {
    camadas.forEach((c) => {
      const img = c.querySelector('img');
      if (!img) return;
      img.loading = 'eager';
      if (img.decode) img.decode().catch(() => {});
    });
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        carregar();
        io.disconnect();
      },
      { rootMargin: '100% 0px 100% 0px' },
    );
    io.observe(raiz);
  } else {
    carregar();
  }

  // -------------------------------------------------------- troca
  let atual = itens.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
  if (atual < 0) atual = 0;
  let zTopo = camadas.length;
  camadas[atual].style.zIndex = String(zTopo);

  const linhaDaLegenda = (i) => {
    const b = itens[i];
    const linha = document.createElement('span');
    linha.className = 'legenda mat-legenda__linha';
    [b.querySelector('.mat-item__nome').textContent, b.dataset.ambiente, b.dataset.casa].forEach((t) => {
      const s = document.createElement('span');
      s.textContent = t.trim();
      linha.append(s);
    });
    return linha;
  };

  const trocarFoto = (i) => {
    const camada = camadas[i];
    const img = camada.querySelector('img');
    const mostrar = () => {
      if (atual !== i) return;
      gsap.killTweensOf([camada, img]);
      zTopo += 1;
      camada.style.zIndex = String(zTopo);
      if (reduce) {
        // movimento reduzido: corte com fade curto
        gsap.fromTo(camada, { opacity: 0, clipPath: 'inset(0% 0% 0% 0%)' }, { opacity: 1, duration: 0.2, ease: 'none' });
        return;
      }
      gsap.set(camada, { opacity: 1 });
      gsap.fromTo(camada, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.out' });
      gsap.fromTo(img, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'expo.out' });
    };
    if (!img || (img.complete && img.naturalWidth)) mostrar();
    else if (img.decode) img.decode().then(mostrar, mostrar);
    else mostrar();
  };

  const trocarLegenda = (i) => {
    if (!janela) return;
    const nova = linhaDaLegenda(i);
    if (reduce) {
      janela.replaceChildren(nova);
      return;
    }
    const velhas = [...janela.children];
    gsap.killTweensOf(velhas);
    const saindo = velhas.pop();
    velhas.forEach((v) => v.remove());
    janela.append(nova);
    if (saindo) {
      gsap.to(saindo, { yPercent: -100, duration: 0.7, ease: 'expo.out', onComplete: () => saindo.remove() });
    }
    gsap.fromTo(nova, { yPercent: 100 }, { yPercent: 0, duration: 0.9, ease: 'expo.out' });
  };

  const ativar = (i) => {
    if (i === atual || i < 0 || i >= itens.length) return;
    atual = i;
    itens.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    camadas.forEach((c, k) => {
      c.classList.toggle('is-ativa', k === i);
      if (k === i) c.removeAttribute('aria-hidden');
      else c.setAttribute('aria-hidden', 'true');
    });
    tintas.forEach((t, k) => t.classList.toggle('is-ativa', k === i));
    trocarFoto(i);
    trocarLegenda(i);
  };

  // Sem JS, o CSS esconde as camadas inativas. Daqui em diante o JS controla
  // a pilha (z-index crescente) com máscara inline em todas: a camada que
  // sai continua visível por baixo enquanto a nova abre por cima.
  camadas.forEach((c, k) => {
    gsap.set(c, { clipPath: k === atual ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)' });
  });

  itens.forEach((b, i) => {
    b.addEventListener('click', () => ativar(i));
    b.addEventListener('focus', () => ativar(i));
    // hover só com mouse de verdade (no toque, o pan da faixa não ativa nada)
    b.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') ativar(i);
    });
  });

  if (reduce) return; // fio e linha já desenhados pelo CSS; sem scrub

  // -------------------------------------------------------- rolagem
  const fio = raiz.querySelector('.mat-fio');
  const traco = raiz.querySelector('.mat-fio__traco');
  const no = raiz.querySelector('.mat-fio__no');
  const mm = gsap.matchMedia();

  mm.add({ desk: '(min-width: 1024px)', mob: '(max-width: 1023.98px)' }, (c) => {
    const { desk } = c.conditions;

    // Desktop: a linha que cruza o meio da tela também ativa (última ação vale).
    if (desk) {
      itens.forEach((b, i) => {
        ScrollTrigger.create({
          trigger: b.parentElement,
          start: 'top center',
          end: 'bottom center',
          onToggle: (st) => st.isActive && ativar(i),
        });
      });
    }

    // FIO: desenha da esquerda (desktop) ou de cima (celular) e acende o nó.
    if (fio && traco && no) {
      const eixo = desk ? 'scaleX' : 'scaleY';
      const tl = gsap.timeline({
        scrollTrigger: { trigger: fio, start: 'top 92%', end: 'top 55%', scrub: 0.8 },
      });
      tl.fromTo(traco, { [eixo]: 0 }, { [eixo]: 1, ease: 'none', duration: 1 }).fromTo(
        no,
        { scale: 0 },
        { scale: 1, ease: 'power2.out', duration: 0.16 },
        0.92,
      );
    }
  });
}
