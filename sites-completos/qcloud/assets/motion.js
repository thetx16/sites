(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.getElementById('local-intro');

  // Restore the original 800ms opening, starting after the first rendered frame.
  // Keep the dark veil above the page until then, even when GSAP is unavailable.
  if (intro) {
    if (reduced.matches || typeof intro.animate !== 'function' ||
        new URLSearchParams(location.search).get('intro') === 'off') {
      intro.remove();
    } else {
      let animation;
      let frame;
      const finish = () => {
        cancelAnimationFrame(frame);
        reduced.removeEventListener('change', onMotionChange);
        intro.remove();
        animation?.cancel();
      };
      const onMotionChange = event => {
        if (event.matches) finish();
      };
      reduced.addEventListener('change', onMotionChange);
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          animation = intro.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 800,
            delay: 100,
            easing: 'cubic-bezier(0.333333, 1, 0.666667, 1)',
            fill: 'both'
          });
          animation.addEventListener('finish', finish, { once: true });
        });
      });
    }
  }

  // Keep the native disclosure open until the closing tween completes.
  // A new activation starts from the currently rendered height and opacity.
  if (window.gsap) {
    const gsap = window.gsap;
    const states = new Map();
    const duration = { open: 0.48, close: 0.42 };

    for (const details of document.querySelectorAll('.home-faq details, .copy-faq details')) {
      const summary = details.querySelector(':scope > summary');
      const answer = details.querySelector(':scope > p');
      if (!summary || !answer) continue;

      const state = { details, summary, answer, expanded: details.open, tween: null };
      states.set(details, state);
      details.dataset.faqMotion = 'gsap';

      function finish() {
        state.tween?.kill();
        state.tween = null;
        details.open = state.expanded;
        details.style.removeProperty('height');
        details.style.removeProperty('overflow');
        answer.style.removeProperty('opacity');
        answer.inert = false;
        summary.removeAttribute('aria-expanded');
      }

      state.finish = finish;
      state.setExpanded = expanded => {
        const startHeight = details.getBoundingClientRect().height;
        const startOpacity = details.open ? Number(getComputedStyle(answer).opacity) : 0;

        state.tween?.kill();
        state.tween = null;
        state.expanded = expanded;

        if (!expanded && answer.contains(document.activeElement)) {
          summary.focus({ preventScroll: true });
        }

        if (reduced.matches) {
          finish();
          return;
        }

        details.open = true;
        details.style.removeProperty('height');
        const expandedHeight = details.getBoundingClientRect().height;
        const style = getComputedStyle(details);
        const collapsedHeight = summary.getBoundingClientRect().height +
          parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) +
          parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);

        details.style.overflow = 'hidden';
        summary.setAttribute('aria-expanded', String(expanded));
        answer.inert = !expanded;

        gsap.set(details, { height: startHeight, autoRound: false });
        gsap.set(answer, { opacity: startOpacity });
        state.tween = gsap.timeline({ onComplete: finish })
          .to(details, {
            height: expanded ? expandedHeight : collapsedHeight,
            duration: expanded ? duration.open : duration.close,
            autoRound: false,
            ease: 'power2.inOut'
          }, 0)
          .to(answer, {
            opacity: expanded ? 1 : 0,
            duration: expanded ? 0.36 : 0.28,
            ease: 'power1.inOut'
          }, expanded ? 0.08 : 0);
      };

      summary.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('a, button, input, select, textarea')) return;
        event.preventDefault();

        const expanded = !(state.tween ? state.expanded : details.open);
        // Preserve the home page's single-open behavior, including animated closing.
        if (expanded && details.closest('.home-faq')) {
          for (const peer of details.closest('.home-faq').querySelectorAll('details')) {
            const other = states.get(peer);
            if (other && other !== state && (other.tween ? other.expanded : peer.open)) {
              other.setExpanded(false);
            }
          }
        }

        state.setExpanded(expanded);
      });
    }

    function settleDisclosures() {
      for (const state of states.values()) {
        if (state.tween) state.finish();
      }
    }

    reduced.addEventListener('change', event => {
      if (event.matches) settleDisclosures();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) settleDisclosures();
    });

    // Mobile browser chrome can change viewport height during a tap or scroll.
    // Only a width change invalidates the measured FAQ answer height.
    let viewportWidth = document.documentElement.clientWidth;
    window.addEventListener('resize', () => {
      const width = document.documentElement.clientWidth;
      if (width === viewportWidth) return;
      viewportWidth = width;
      settleDisclosures();
    });
  }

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

})();
