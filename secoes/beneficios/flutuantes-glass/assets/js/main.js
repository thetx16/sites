/**
 * ORVÉLI SKINCARE - SCROLL ANIMATIONS & PARALLAX ENGINE
 * Exact reproduction of Framer scroll effects:
 * - Character-by-character text lighting reveal on scroll
 * - SVG vector stroke draw for Botanical Logo and Curved Arrow
 * - Image zoom-out on entrance
 * - Multi-plane differential glass card parallax
 */

document.addEventListener("DOMContentLoaded", () => {
  initTextReveal();
  initSvgDrawAnimations();
  initImageScrollExpand();
  initParallaxCards();
  initCardTilt();
});

/* ==========================================================================
   1. CHARACTER-BY-CHARACTER TEXT ILLUMINATION ON SCROLL
   ========================================================================== */
function initTextReveal() {
  const textEl = document.getElementById("intro-reveal-text");
  if (!textEl) return;

  const lines = textEl.querySelectorAll(".reveal-line");
  let totalChars = 0;
  const charSpans = [];

  // Wrap every character in a span
  lines.forEach((line) => {
    const rawText = line.textContent;
    line.innerHTML = "";
    for (let i = 0; i < rawText.length; i++) {
      const ch = rawText[i];
      const span = document.createElement("span");
      span.className = "char";
      span.textContent = ch;
      line.appendChild(span);
      charSpans.push(span);
      totalChars++;
    }
  });

  const softness = 6;
  const startAt = 0.8; // 80% from top of viewport
  const endAt = 0.3;   // 30% from top of viewport

  function updateTextOnScroll() {
    const rect = textEl.getBoundingClientRect();
    const windowH = window.innerHeight;

    // Calculate progress between startAt and endAt
    const startY = windowH * startAt;
    const endY = windowH * endAt;

    let progress = (startY - rect.top) / (startY - endY);
    progress = Math.max(0, Math.min(1, progress));

    const k = totalChars + softness - 1;
    const step = 1 / k;

    charSpans.forEach((span, i) => {
      const charStart = i * step;
      const charEnd = charStart + step * softness;

      if (progress >= charEnd) {
        span.style.color = "rgb(241, 230, 216)";
        span.style.opacity = "1";
      } else if (progress <= charStart) {
        span.style.color = "rgba(241, 230, 216, 0.42)";
        span.style.opacity = "0.7";
      } else {
        const factor = (progress - charStart) / (charEnd - charStart);
        // Interpolate opacity/alpha
        const alpha = 0.42 + 0.58 * factor;
        span.style.color = `rgba(241, 230, 216, ${alpha.toFixed(3)})`;
        span.style.opacity = "1";
      }
    });
  }

  window.addEventListener("scroll", updateTextOnScroll, { passive: true });
  window.addEventListener("resize", updateTextOnScroll, { passive: true });
  updateTextOnScroll();
}

/* ==========================================================================
   2. SVG STROKE DRAW ANIMATIONS (Botanical Logo & Curved Arrow)
   ========================================================================== */
function initSvgDrawAnimations() {
  const botanicalWrapper = document.getElementById("botanical-mark");
  const arrowWrapper = document.getElementById("arrow-draw");

  function setupDraw(element, delay = 0) {
    if (!element) return;
    const paths = element.querySelectorAll("path");
    paths.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              element.classList.add("drawn");
              paths.forEach((p) => {
                p.style.strokeDashoffset = "0";
              });
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(element);
  }

  setupDraw(botanicalWrapper, 100);
  setupDraw(arrowWrapper, 300);
}

/* ==========================================================================
   3. BOTTLE IMAGE SCROLL-EXPAND ANIMATION
   Starts compact and smoothly expands to full size when scrolling
   ========================================================================== */
function initImageScrollExpand() {
  const imageWrapper = document.getElementById("feature-image-wrapper");
  const img = document.getElementById("bottle-image");
  if (!imageWrapper) return;

  function updateImageScale() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;

    // Expand distance: from scrollY 0 to 500px
    const maxScroll = 500;
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    // Smooth cubic ease-out curve
    const eased = 1 - Math.pow(1 - progress, 2.5);

    // Scale from 0.68 to 1.0
    const scale = 0.68 + 0.32 * eased;
    // Inner image zooms subtly from 1.15 down to 1.0 for parallax depth
    const innerScale = 1.15 - 0.15 * eased;

    if (window.innerWidth >= 1100) {
      imageWrapper.style.transform = `translateX(-50%) scale(${scale.toFixed(4)})`;
    } else {
      imageWrapper.style.transform = `scale(${scale.toFixed(4)})`;
    }

    if (img) {
      img.style.transform = `scale(${innerScale.toFixed(4)})`;
    }
  }

  window.addEventListener("scroll", () => {
    requestAnimationFrame(updateImageScale);
  }, { passive: true });

  window.addEventListener("resize", () => {
    requestAnimationFrame(updateImageScale);
  }, { passive: true });

  updateImageScale();
}

/* ==========================================================================
   4. MULTI-PLANE DIFFERENTIAL GLASS CARD PARALLAX
   Exact Framer formula: y = - (speed / 100 - 1) * deltaScroll
   ========================================================================== */
function initParallaxCards() {
  const collage = document.getElementById("features-collage");
  const card1 = document.getElementById("card-1");
  const card2 = document.getElementById("card-2");
  const card3 = document.getElementById("card-3");
  const card4 = document.getElementById("card-4");

  if (!collage || !card1 || !card2 || !card3 || !card4) return;

  // Parallax speed factors matching Framer specs:
  // Speed 120 -> 0.20
  // Speed 119 -> 0.19
  // Speed 112 -> 0.12
  // Speed 124 -> 0.24
  const cards = [
    { el: card1, speedFactor: 0.20 },
    { el: card2, speedFactor: 0.19 },
    { el: card3, speedFactor: 0.12 },
    { el: card4, speedFactor: 0.24 }
  ];

  let ticking = false;

  function updateParallax() {
    // Only apply desktop absolute parallax on desktop screens
    if (window.innerWidth < 1100) {
      cards.forEach((item) => {
        item.el.style.transform = "none";
      });
      ticking = false;
      return;
    }

    const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;

    cards.forEach((item) => {
      const translateY = -item.speedFactor * scrollY;
      item.el.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
    });

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
}

/* ==========================================================================
   5. INTERACTIVE 3D GLASS CARD TILT EFFECT (Subtle Micro-interaction)
   ========================================================================== */
function initCardTilt() {
  const cards = document.querySelectorAll(".glass-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const tiltX = (y / (rect.height / 2)) * -4;
      const tiltY = (x / (rect.width / 2)) * 4;

      card.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });
}
