(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const video = document.querySelector('#qc-hero-video');
  const videoToggle = document.querySelector('.qc-video-toggle');

  if (video && videoToggle) {
    let visible = true;
    let userPaused = false;
    const connection = navigator.connection;
    const canPlay = () => !reduced.matches && !connection?.saveData && !/^(slow-2g|2g)$/.test(connection?.effectiveType || '');
    function updateButton() {
      videoToggle.setAttribute('aria-label', userPaused ? 'Reproduzir vídeo de fundo' : 'Pausar vídeo de fundo');
      videoToggle.firstElementChild.textContent = userPaused ? '▶' : 'Ⅱ';
    }
    function syncVideo() {
      if (!canPlay()) {
        video.pause();
        video.classList.remove('is-playing');
        videoToggle.hidden = true;
        return;
      }
      if (!visible || document.hidden || userPaused) {
        video.pause();
        if (userPaused && video.readyState >= 2) {
          videoToggle.hidden = false;
          updateButton();
        }
        return;
      }
      if (!video.getAttribute('src')) {
        video.src = matchMedia('(max-width: 720px)').matches ? video.dataset.mobile : video.dataset.desktop;
        video.muted = true;
      }
      video.play().catch(() => {
        if (video.paused && !userPaused) videoToggle.hidden = true;
      });
    }
    video.addEventListener('playing', () => {
      video.classList.add('is-playing');
      videoToggle.hidden = false;
      updateButton();
    });
    video.addEventListener('error', () => {
      video.classList.remove('is-playing');
      videoToggle.hidden = true;
    });
    videoToggle.addEventListener('click', () => {
      userPaused = !userPaused;
      updateButton();
      syncVideo();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncVideo();
      }, { threshold: 0.05 }).observe(video);
    }
    reduced.addEventListener('change', syncVideo);
    connection?.addEventListener?.('change', syncVideo);
    document.addEventListener('visibilitychange', syncVideo);
    syncVideo();
  }

  const gsap = window.gsap;
  if (!gsap) return;

  // Reveal headings only once. No hidden content or transform on the sticky drawers.
  const headings = [...document.querySelectorAll('main > section:not(.hero) h2, main > section:not(.hero) .qc-section-heading > .kicker')];
  const heroTitle = document.querySelector('main > .hero h1');
  const home = document.querySelector('#inicio.qc-enterprise-hero');
  const activeTweens = new Set();
  function reveal(el, distance = 12) {
    if (reduced.matches) return;
    const tween = gsap.fromTo(el, { opacity: 0.68, y: distance }, {
      opacity: 1, y: 0, duration: 0.55, ease: 'power2.out',
      overwrite: 'auto', clearProps: 'opacity,transform',
      onComplete: () => activeTweens.delete(tween)
    });
    activeTweens.add(tween);
  }
  if (heroTitle && !home) reveal(heroTitle, 10);
  // Home has an existing branded opening sequence; enter the hero after it finishes.
  if (home) {
    const start = () => {
      if (heroTitle) reveal(heroTitle, 10);
    };
    if (!document.querySelector('#local-intro')) start();
    else {
      const observer = new MutationObserver(() => {
        if (!document.querySelector('#local-intro')) { observer.disconnect(); start(); }
      });
      observer.observe(document.body, { childList: true });
    }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        reveal(entry.target);
      }
    }, { threshold: 0.15 });
    headings.forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) observer.observe(el);
    });
  }

  // Mouse, touch and keyboard feedback. Animate independent CSS properties to preserve existing hover styles.
  const controls = [...document.querySelectorAll('main .button, main a.text-link, main details > summary, .qc-menu-toggle, .qc-nav-group > button, .qc-contact-link, .qc-video-toggle')]
    .filter(el => !el.matches('[aria-disabled="true"], :disabled'));
  for (const el of controls) {
    el.classList.add('qc-motion-control');
    const hover = on => {
      if (reduced.matches) return;
      gsap.to(el, {'--qc-motion-arrow': on ? '4px' : '0px', '--qc-motion-tint': on ? 0.08 : 0, duration: 0.23, ease: 'power2.out', overwrite: 'auto'});
    };
    const press = on => {
      if (reduced.matches) return;
      gsap.to(el, {'--qc-motion-scale': on ? 0.975 : 1, duration: on ? 0.09 : 0.26, ease: 'power2.out', overwrite: 'auto'});
    };
    el.addEventListener('pointerenter', e => { if (fine.matches && e.pointerType !== 'touch') hover(true); });
    el.addEventListener('pointerleave', () => { hover(false); press(false); });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible')) hover(true); });
    el.addEventListener('blur', () => { hover(false); press(false); });
    el.addEventListener('pointerdown', e => { if (e.button === 0) press(true); });
    el.addEventListener('pointerup', () => press(false));
    el.addEventListener('pointercancel', () => press(false));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') press(true); });
    el.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') press(false); });
  }
  // Keep native disclosure semantics and any existing height animation. Animate newly revealed answers.
  document.querySelectorAll('main details').forEach(details => {
    details.addEventListener('toggle', () => {
      if (!details.open || reduced.matches) return;
      [...details.children].filter(el => el.tagName !== 'SUMMARY').forEach(el => reveal(el, -6));
    });
  });
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    for (const tween of activeTweens) {
      tween.kill();
      gsap.set(tween.targets(), { clearProps: 'opacity,transform' });
    }
    activeTweens.clear();
    controls.forEach(el => {
      gsap.killTweensOf(el);
      el.style.removeProperty('--qc-motion-scale');
      el.style.removeProperty('--qc-motion-arrow');
      el.style.removeProperty('--qc-motion-tint');
    });
  });
})();
