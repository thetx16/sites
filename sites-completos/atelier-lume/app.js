(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  root.classList.add('js');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const rail = document.querySelector('#project-rail');
  const prev = document.querySelector('#rail-prev');
  const next = document.querySelector('#rail-next');
  const current = document.querySelector('#rail-current');
  const range = document.querySelector('#study-range');
  const drawing = document.querySelector('#study-drawing');
  const hint = document.querySelector('#compare-hint');
  const mobileNav = window.matchMedia('(max-width: 860px)');
  let progressFrame = 0;

  if (nav) nav.inert = mobileNav.matches;

  function closeMenu({ restoreFocus = true } = {}) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    nav.inert = mobileNav.matches;
    document.body.classList.remove('menu-open');
    if (restoreFocus) menuButton.focus();
  }

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('is-open', open);
    if (nav) nav.inert = !open && mobileNav.matches;
    document.body.classList.toggle('menu-open', open);
    if (open) nav?.querySelector('a')?.focus();
  });

  nav?.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab' || menuButton?.getAttribute('aria-expanded') !== 'true') return;
    const items = [...nav.querySelectorAll('a[href], button:not([disabled])')];
    const first = items[0];
    const last = items.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  });

  nav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMenu({ restoreFocus: false }));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') closeMenu();
  });
  mobileNav.addEventListener('change', (event) => {
    if (!event.matches) closeMenu({ restoreFocus: false });
    else if (nav) nav.inert = menuButton?.getAttribute('aria-expanded') !== 'true';
  });

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        instance.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    document.querySelectorAll('[data-reveal]').forEach((item, index) => {
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 80}ms`);
      observer.observe(item);
    });
  } else {
    document.querySelectorAll('[data-reveal]').forEach((item) => item.classList.add('is-visible'));
  }

  const cards = [...(rail?.querySelectorAll('.project-card') ?? [])];
  const railIndex = () => {
    const center = rail.scrollLeft + rail.clientWidth * 0.42;
    return cards.reduce((best, card, i) => {
      const middle = card.offsetLeft + card.offsetWidth / 2;
      return Math.abs(middle - center) < best.distance ? { index: i, distance: Math.abs(middle - center) } : best;
    }, { index: 0, distance: Infinity }).index;
  };
  const updateRail = () => {
    if (!rail || !cards.length) return;
    const index = railIndex();
    current.textContent = String(index + 1).padStart(2, '0');
    prev.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  };
  const moveRail = (direction) => {
    if (!rail || !cards.length) return;
    const targetIndex = Math.max(0, Math.min(cards.length - 1, railIndex() + direction));
    const inset = Number.parseFloat(getComputedStyle(rail).paddingLeft) || 0;
    rail.scrollTo({ left: Math.max(0, cards[targetIndex].offsetLeft - inset), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  };
  prev?.addEventListener('click', () => moveRail(-1));
  next?.addEventListener('click', () => moveRail(1));
  rail?.addEventListener('scroll', updateRail, { passive: true });
  window.addEventListener('resize', updateRail, { passive: true });
  updateRail();

  function updateDrawing(value) {
    if (!drawing) return;
    const cut = Math.max(0, Math.min(100, Number(value)));
    drawing.style.clipPath = `inset(0 ${100 - cut}% 0 0)`;
    if (hint) hint.textContent = cut < 20 ? 'Leitura: desenho.' : cut > 80 ? 'Leitura: volume.' : 'Leitura: desenho e volume.';
  }
  range?.addEventListener('input', (event) => updateDrawing(event.currentTarget.value));
  updateDrawing(range?.value ?? 48);

  const updateProgress = () => {
    progressFrame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? window.scrollY / max : 0;
    root.style.setProperty('--page-progress', String(Math.max(0, Math.min(1, amount))));
  };
  const queueProgress = () => {
    if (progressFrame) return;
    progressFrame = window.requestAnimationFrame(updateProgress);
  };
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress, { passive: true });
  updateProgress();
})();
