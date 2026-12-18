(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const intro = document.getElementById('local-intro');

  // The veil is present from the first paint. Fading it out reveals the page
  // without changing the opacity or layout of any interactive element.
  if (intro) {
    const gsap = window.gsap;
    const skipIntro = reduced.matches || location.hash ||
      new URLSearchParams(location.search).get('intro') === 'off';
    if (!gsap || skipIntro) {
      intro.remove();
    } else {
      const finish = () => {
        reduced.removeEventListener('change', onMotionChange);
        intro.remove();
      };
      const onMotionChange = event => {
        if (event.matches) {
          tween.kill();
          finish();
        }
      };
      const tween = gsap.to(intro, {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: finish
      });
      reduced.addEventListener('change', onMotionChange);
    }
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
