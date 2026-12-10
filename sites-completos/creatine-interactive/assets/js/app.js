/**
 * HIVEN Raw Honey: four-scene pinned-product story
 */

(function() {
  'use strict';

  // --- 1. Math and Curves ---
  function createCubicBezier(p1x, p1y, p2x, p2y) {
    function sampleX(t) {
      return ((1 - 3 * p2x + 3 * p1x) * t + (3 * p2x - 6 * p1x)) * t * t + 3 * p1x * t;
    }
    function sampleY(t) {
      return ((1 - 3 * p2y + 3 * p1y) * t + (3 * p2y - 6 * p1y)) * t * t + 3 * p1y * t;
    }
    function sampleDerivativeX(t) {
      return (3 * (1 - 3 * p2x + 3 * p1x) * t + 2 * (3 * p2x - 6 * p1x)) * t + 3 * p1x;
    }
    return function(x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 8; i++) {
        const currentX = sampleX(t) - x;
        if (Math.abs(currentX) < 1e-6) return sampleY(t);
        const dX = sampleDerivativeX(t);
        if (Math.abs(dX) < 1e-6) break;
        t = t - currentX / dX;
      }
      let t0 = 0, t1 = 1;
      t = x;
      while (t0 < t1) {
        const currentX = sampleX(t);
        if (Math.abs(currentX - x) < 1e-6) return sampleY(t);
        if (x > currentX) t0 = t;
        else t1 = t;
        t = (t1 + t0) / 2;
      }
      return sampleY(t);
    };
  }

  // Exact curves specified in section 7
  const EJ = createCubicBezier(0.3, 0, 0.05, 1);
  const EP = createCubicBezier(0.3, 0, 0.15, 1);
  const EF = createCubicBezier(0.25, 0.1, 0.25, 1);
  const EY = createCubicBezier(0.5, 0, 0.1, 1);
  const introEase = createCubicBezier(0.5, 0, 0, 1);

  // Aspect ratios
  const JAR_R = 1448 / 1086; // pote.png aspect ratio (1086x1448)
  const HAND_R = 262 / 858;  // 0.3053613...

  // --- 2. Channel System ---
  class Channel {
    constructor(val) {
      this.value = val;
      this.segments = [];
    }
    to(target, dur, ease, delay = 0) {
      const now = performance.now();
      this.segments = [{
        from: this.value,
        to: target,
        startAt: now + delay,
        dur: dur,
        ease: ease
      }];
    }
    update(now) {
      if (this.segments.length > 0) {
        const seg = this.segments[0];
        if (now < seg.startAt) {
          // Delaying
        } else {
          const progress = seg.dur === 0 ? 1 : Math.min(1, (now - seg.startAt) / seg.dur);
          const t = seg.ease(progress);
          this.value = seg.from + (seg.to - seg.from) * t;
          if (progress >= 1) {
            this.segments.shift();
          }
        }
      }
      return this.value;
    }
    snap(val) {
      this.value = val;
      this.segments = [];
    }
  }

  // DOM Elements
  const stageEl = document.getElementById('stage');
  const navEl = document.getElementById('nav');
  const wordmarkEl = document.getElementById('wordmark');
  const heroLayer = document.getElementById('hero-layer');
  const heroFrame = document.getElementById('hero-frame');
  const heroVideoA = document.getElementById('hero-video-a');
  const heroVideoB = document.getElementById('hero-video-b');
  const ingrLayer = document.getElementById('ingr-layer');
  const beneLayer = document.getElementById('bene-layer');
  const beneRows = document.getElementById('bene-rows');
  const sceneLayer = document.getElementById('scene-layer');
  const sceneFrame = document.getElementById('scene-frame');
  const ctaBlock = document.getElementById('cta-block');
  const discoverBtn = document.getElementById('discover-btn');
  const jarImg = document.getElementById('jar-img');
  const handImg = document.getElementById('hand-img');

  const chipEls = [
    document.getElementById('chip-0'),
    document.getElementById('chip-1'),
    document.getElementById('chip-2'),
    document.getElementById('chip-3'),
    document.getElementById('chip-4')
  ];

  // State
  let state = 0;
  let isIntroRunning = false;
  let introStartTime = 0;
  let introStartOffset = 0;
  let classTimer = null;

  // Channels
  const jarX = new Channel(720);
  const jarY = new Channel(490);
  const jarW = new Channel(290);
  const heroChannel = new Channel(1);
  const beneChannel = new Channel(0);
  const handOutChannel = new Channel(0);
  const rowsChannel = new Channel(0);
  const sceneChannel = new Channel(0);

  // Layout variables
  let vw = 1440, vh = 900;
  let s = 1, c = 1, fl = 0, ft = 0, ul = 0, ut = 0;
  let isPortrait = false;
  let K0 = { x: 720, y: 490, w: 290 };
  let K1 = { x: 720, y: 1012, w: 466 };
  let K2 = { x: 465, y: 640, w: 300 };
  let K4 = { x: 720, y: 697, w: 183 };
  let hw = 915, hx0 = 0, handTop = 0, W = 600;

  // --- 3. Cutout Cleaning ---
  async function cleanCutout(src, crop) {
    const { x, y, w, h } = crop;
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, x, y, w, h, 0, 0, w, h);
          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;
          const totalPixels = w * h;

          let alpha = new Uint8Array(totalPixels);
          for (let i = 0; i < totalPixels; i++) {
            alpha[i] = data[i * 4 + 3];
          }

          // 4-neighbour minimum filter
          function erode(srcAlpha) {
            const dst = new Uint8Array(totalPixels);
            for (let row = 0; row < h; row++) {
              const rowOffset = row * w;
              const topOffset = (row > 0 ? row - 1 : row) * w;
              const bottomOffset = (row < h - 1 ? row + 1 : row) * w;
              for (let col = 0; col < w; col++) {
                const idx = rowOffset + col;
                const a = srcAlpha[idx];
                const left = col > 0 ? srcAlpha[rowOffset + col - 1] : a;
                const right = col < w - 1 ? srcAlpha[rowOffset + col + 1] : a;
                const top = row > 0 ? srcAlpha[topOffset + col] : a;
                const bottom = row < h - 1 ? srcAlpha[bottomOffset + col] : a;
                let m = a;
                if (left < m) m = left;
                if (right < m) m = right;
                if (top < m) m = top;
                if (bottom < m) m = bottom;
                dst[idx] = m;
              }
            }
            return dst;
          }

          // Erode twice (2 px total)
          alpha = erode(alpha);
          alpha = erode(alpha);

          // Feather once: (4 * own alpha + 4 neighbours' alphas) ÷ number of samples
          const feathered = new Uint8Array(totalPixels);
          for (let row = 0; row < h; row++) {
            const rowOffset = row * w;
            for (let col = 0; col < w; col++) {
              const idx = rowOffset + col;
              let sum = 4 * alpha[idx];
              let samples = 4;
              if (col > 0) { sum += alpha[rowOffset + col - 1]; samples++; }
              if (col < w - 1) { sum += alpha[rowOffset + col + 1]; samples++; }
              if (row > 0) { sum += alpha[(row - 1) * w + col]; samples++; }
              if (row < h - 1) { sum += alpha[(row + 1) * w + col]; samples++; }
              feathered[idx] = Math.round(sum / samples);
            }
          }

          for (let i = 0; i < totalPixels; i++) {
            data[i * 4 + 3] = feathered[i];
          }
          ctx.putImageData(imgData, 0, 0);

          canvas.toBlob((blob) => {
            if (blob) {
              resolve(URL.createObjectURL(blob));
            } else {
              resolve(src);
            }
          }, 'image/webp', 0.92);
        } catch (err) {
          console.warn('Canvas cleaning failed, using raw cutout URL:', err);
          resolve(src);
        }
      };
      img.onerror = () => {
        resolve(src);
      };
      img.src = src;
    });
  }

  // --- 4. Layout & Coordinates ---
  function computeLayout() {
    vw = window.innerWidth;
    vh = stageEl.clientHeight || window.innerHeight;
    isPortrait = (vw / vh < 0.9);

    s = Math.max(vw / 1440, vh / 900);
    c = Math.min(vw / 1440, vh / 900);
    fl = (vw - 1440 * s) / 2;
    ft = (vh - 900 * s) / 2;
    ul = (vw - 1440 * c) / 2;
    ut = (vh - 900 * c) / 2;

    stageEl.style.setProperty('--s', s);
    stageEl.style.setProperty('--c', c);
    stageEl.style.setProperty('--fl', fl);
    stageEl.style.setProperty('--ft', ft);
    stageEl.style.setProperty('--ul', ul);
    stageEl.style.setProperty('--ut', ut);

    // Nav sizing & padding (exact per spec, bounded for small screens)
    const navPadY = isPortrait ? 12 : (28 * c);
    const navPadX = isPortrait ? Math.max(10, Math.min(16, 0.03 * vw)) : (42 * c);
    const navFontSize = isPortrait ? Math.max(10, Math.min(12, 0.03 * vw)) : Math.max(12, 17 * c);
    navEl.style.padding = `${navPadY}px ${navPadX}px 0`;
    navEl.style.fontSize = `${navFontSize}px`;

    const navRect = navEl.getBoundingClientRect();
    const navBottom = navRect.bottom || (navPadY + navFontSize + 8);

    let dy = 0;

    if (!isPortrait) {
      // Desktop Chips
      const chip = Math.max(44, 116 * c);
      const cn = Math.max(12, 21 * c);
      const cs = Math.max(11, 17.5 * c);

      stageEl.style.setProperty('--chip', chip + 'px');
      stageEl.style.setProperty('--cn', cn + 'px');
      stageEl.style.setProperty('--cs', cs + 'px');
      stageEl.style.setProperty('--cs-w', (2.3 * chip) + 'px');

      const desktopChipCoords = [
        { x: 230, y: 421 },
        { x: 454, y: 268 },
        { x: 720, y: 196 },
        { x: 988, y: 278 },
        { x: 1212, y: 439 }
      ];

      const kx = Math.max(c, 0.96 * vw / 1440);
      dy = Math.max(0, navBottom + 6 - (ut + 196 * c - chip / 2));

      desktopChipCoords.forEach((coord, i) => {
        const xScreen = vw / 2 + (coord.x - 720) * kx;
        const yScreen = ut + coord.y * c + dy;
        chipEls[i].style.left = xScreen + 'px';
        chipEls[i].style.top = yScreen + 'px';
        chipEls[i].style.transform = `translate(-50%, -${chip / 2}px)`;
      });

      // Desktop Benefits
      const rt = Math.max(52, 96 * c);
      const rh = Math.max(16, 26 * c);
      const rp = Math.max(13, 17 * c);
      const rg = Math.max(18, 42 * c);
      const rw = Math.max(220, 360 * c);

      stageEl.style.setProperty('--rt', rt + 'px');
      stageEl.style.setProperty('--rh', rh + 'px');
      stageEl.style.setProperty('--rp', rp + 'px');
      stageEl.style.setProperty('--rg', rg + 'px');
      stageEl.style.setProperty('--rw', rw + 'px');

      // Desktop CTA
      const th = Math.max(17, 34 * c);
      const tf = Math.max(12, 16 * c);
      const tb = Math.max(16, 30 * c);

      stageEl.style.setProperty('--th', th + 'px');
      stageEl.style.setProperty('--tf', tf + 'px');
      stageEl.style.setProperty('--tb', tb + 'px');
      ctaBlock.style.top = (ut + 150 * c) + 'px';

      // Desktop Keyframes
      K0 = { x: fl + 720 * s, y: ft + 600 * s, w: 290 * s };
      K1 = { x: ul + 720 * c, y: ut + 1012 * c + dy, w: 466 * c };

      const k2w = 380 * c;
      const k2h = k2w * JAR_R;
      K2 = {
        x: ul + 430 * c,
        y: (vh / 2) + (k2h / 2),
        w: k2w
      };
      K4 = { x: fl + 720 * s, y: ft + 697 * s, w: 183 * s };

    } else {
      // Keep the mobile content comfortably below the navigation in every scene.
      const sectionTop = Math.max(navBottom + 64, Math.min(220, Math.max(144, 0.23 * vh)));

      // Portrait Chips: Elegant 2-row layout (3 top, 2 bottom)
      const chip = Math.min(Math.max(46, 0.13 * vw), 64);
      const cn = Math.min(Math.max(10.5, 0.029 * vw), 13.5);
      const cs = Math.min(Math.max(9, 0.024 * vw), 11.5);

      stageEl.style.setProperty('--chip', chip + 'px');
      stageEl.style.setProperty('--cn', cn + 'px');
      stageEl.style.setProperty('--cs', cs + 'px');
      stageEl.style.setProperty('--cs-w', Math.min(2.1 * chip, 0.28 * vw) + 'px');

      const top = sectionTop + chip / 2;
      const rowGap = Math.min(Math.max(88, 0.135 * vh), 120);
      const row2 = top + rowGap;

      const portraitCoords = [
        { x: 0.20 * vw, y: top },      // 0: Creatina Pura
        { x: 0.50 * vw, y: top },      // 1: Sabor Laranja
        { x: 0.80 * vw, y: top },      // 2: 60 Gomas
        { x: 0.33 * vw, y: row2 },     // 3: Zero Açúcares
        { x: 0.67 * vw, y: row2 }      // 4: Sem Glúten
      ];

      portraitCoords.forEach((coord, i) => {
        chipEls[i].style.left = coord.x + 'px';
        chipEls[i].style.top = coord.y + 'px';
        chipEls[i].style.transform = `translate(-50%, -${chip / 2}px)`;
      });

      // Lowest chip bottom for K1
      const lowestChipBottom = row2 + chip / 2 + 0.2 * chip + cn + cs * 2.4 + 10;

      // Portrait Benefits
      const rt = Math.min(Math.max(44, 0.115 * vw), 56);
      const rh = Math.min(Math.max(15, 0.042 * vw), 19);
      const rp = Math.min(Math.max(12, 0.032 * vw), 14);
      const rg = Math.min(Math.max(12, 0.018 * vh), 22);

      stageEl.style.setProperty('--rt', rt + 'px');
      stageEl.style.setProperty('--rh', rh + 'px');
      stageEl.style.setProperty('--rp', rp + 'px');
      stageEl.style.setProperty('--rg', rg + 'px');
      stageEl.style.setProperty('--rw', 'none');
      stageEl.style.setProperty('--bl', Math.max(16, 0.05 * vw) + 'px');
      stageEl.style.setProperty('--br', Math.max(16, 0.05 * vw) + 'px');
      stageEl.style.setProperty('--bt', sectionTop + 'px');

      // Portrait CTA
      const th = Math.min(Math.max(16, 0.046 * vw), 22);
      const tf = Math.min(Math.max(13, 0.035 * vw), 15);
      const tb = 16;

      stageEl.style.setProperty('--th', th + 'px');
      stageEl.style.setProperty('--tf', tf + 'px');
      stageEl.style.setProperty('--tb', tb + 'px');
      ctaBlock.style.top = sectionTop + 'px';

      // Portrait Keyframes
      const w0 = Math.min(270 * s, 0.46 * vw);
      K0 = { x: fl + 720 * s, y: ft + 600 * s, w: w0 };

      const w1 = Math.min(0.58 * vw, 0.35 * vh);
      const y1 = Math.max(vh + 0.18 * w1 * JAR_R, lowestChipBottom + 12 + w1 * JAR_R);
      K1 = { x: vw / 2, y: y1, w: w1 };

      const benefitsBottom = sectionTop + beneRows.offsetHeight;
      const jarSpace = Math.max(0, vh - 25 - benefitsBottom - 24);
      const w2 = Math.min(0.40 * vw, 0.22 * vh, jarSpace / JAR_R);
      const y2 = Math.min(vh - 25, Math.max(0.86 * vh, benefitsBottom + 24 + w2 * JAR_R));
      K2 = { x: vw / 2, y: y2, w: w2 };

      const w4 = Math.min(183 * s, 0.38 * vw);
      K4 = { x: fl + 720 * s, y: ft + 697 * s, w: w4 };
    }

    // Set jar dimensions
    W = Math.max(K0.w, K1.w, K2.w, K4.w, 466 * c, 600);
    jarImg.style.width = W + 'px';
    jarImg.style.height = (W * JAR_R) + 'px';

    if (handImg) {
      handImg.style.display = 'none';
    }

    updateWordmark(navBottom);
  }

  function updateWordmark(navBottom) {
    const targetWidth = isPortrait ? 0.82 * vw : Math.min(960 * s, 0.9 * vw);
    wordmarkEl.style.fontSize = '100px';

    const range = document.createRange();
    range.selectNodeContents(wordmarkEl);
    const rect = range.getBoundingClientRect();
    const measuredWidth = rect.width || 100;
    const targetFontSize = 100 * (targetWidth / measuredWidth);
    wordmarkEl.style.fontSize = targetFontSize + 'px';

    // Cap center = elementTop + 0.554 * targetFontSize
    // Wanted: jarTop + 0.25 * jarHeight
    const jarK0Height = K0.w * JAR_R;
    const jarK0Top = K0.y - jarK0Height;
    const targetCapCenter = jarK0Top + 0.25 * jarK0Height;

    let elementTop = targetCapCenter - 0.554 * targetFontSize;
    if (isPortrait) {
      // Position the mobile title independently of the jar, higher in the hero.
      elementTop = Math.max(navBottom + 36, 0.20 * vh) - 0.2 * targetFontSize;
    }
    const visibleCapTop = elementTop + 0.2 * targetFontSize;

    if (visibleCapTop < navBottom + 12) {
      elementTop = navBottom + 12 - 0.2 * targetFontSize;
    }
    wordmarkEl.style.top = elementTop + 'px';
  }

  // --- 5. State & Transitions ---
  function snapToState(st) {
    state = st;
    if (classTimer) clearTimeout(classTimer);

    stageEl.classList.add('no-transition');
    void stageEl.offsetWidth;

    let targetK = K0;
    if (st === 1) targetK = K1;
    else if (st === 2) targetK = K2;
    else if (st === 3) targetK = K4;

    jarX.snap(targetK.x);
    jarY.snap(targetK.y);
    jarW.snap(targetK.w);

    heroChannel.snap(st === 0 ? 1 : 0);
    beneChannel.snap((st === 2 || st === 3) ? 1 : 0);
    handOutChannel.snap(st === 3 ? 1 : 0);
    rowsChannel.snap(st === 2 ? 1 : 0);
    sceneChannel.snap(st === 3 ? 1 : 0);

    stageEl.classList.toggle('ingr-on', st === 1);
    stageEl.classList.toggle('bene-on', st === 2);
    stageEl.classList.toggle('scene-on', st === 3);
    navEl.classList.toggle('light', st === 3);

    void stageEl.offsetWidth;
    requestAnimationFrame(() => {
      stageEl.classList.remove('no-transition');
    });
  }

  function goToState(targetState, instant = false) {
    if (instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      snapToState(targetState);
      return;
    }

    const prevState = state;
    state = targetState;
    if (classTimer) clearTimeout(classTimer);

    if (targetState === 0) {
      jarX.to(K0.x, 1150, EJ);
      jarY.to(K0.y, 1150, EJ);
      jarW.to(K0.w, 1150, EJ);

      heroChannel.to(1, 700, EP);
      beneChannel.to(0, 650, EP);
      handOutChannel.to(0, 600, EP);
      rowsChannel.to(0, 400, EF);
      sceneChannel.to(0, 650, EP);

      stageEl.classList.remove('ingr-on', 'bene-on', 'scene-on');

    } else if (targetState === 1) {
      jarX.to(K1.x, 1150, EJ);
      jarY.to(K1.y, 1150, EJ);
      jarW.to(K1.w, 1150, EJ);

      heroChannel.to(0, 700, EP);
      beneChannel.to(0, 650, EP);
      handOutChannel.to(0, 600, EP);
      rowsChannel.to(0, 400, EF);
      sceneChannel.to(0, 650, EP);

      stageEl.classList.remove('bene-on', 'scene-on');
      const delay = (prevState < 1) ? 1000 : 600;
      classTimer = setTimeout(() => {
        if (state === 1) stageEl.classList.add('ingr-on');
      }, delay);

    } else if (targetState === 2) {
      jarX.to(K2.x, 1150, EJ);
      jarY.to(K2.y, 1150, EJ);
      jarW.to(K2.w, 1150, EJ);

      heroChannel.to(0, 700, EP);
      beneChannel.to(1, 650, EP);
      sceneChannel.to(0, 650, EP);

      stageEl.classList.remove('ingr-on', 'scene-on');

      if (prevState === 3) {
        handOutChannel.to(0, 650, EP, 150);
        rowsChannel.to(1, 500, EF, 300);
        classTimer = setTimeout(() => {
          if (state === 2) stageEl.classList.add('bene-on');
        }, 350);
      } else {
        handOutChannel.to(0, 650, EP);
        rowsChannel.to(1, 500, EF);
        classTimer = setTimeout(() => {
          if (state === 2) stageEl.classList.add('bene-on');
        }, 550);
      }

    } else if (targetState === 3) {
      if (prevState === 2) {
        jarX.to(K4.x, 700, EJ);
        jarY.to(K4.y, 1600, EY);
        jarW.to(K4.w, 1600, EJ);
      } else {
        jarX.to(K4.x, 1150, EJ);
        jarY.to(K4.y, 1150, EJ);
        jarW.to(K4.w, 1150, EJ);
      }

      handOutChannel.to(1, 600, EP);
      rowsChannel.to(0, 400, EF);
      sceneChannel.to(1, 650, EP, 350);

      stageEl.classList.remove('ingr-on', 'bene-on');
      classTimer = setTimeout(() => {
        if (state === 3) stageEl.classList.add('scene-on');
      }, 1350);
    }
  }

  // --- 6. Input Handling ---
  let inputLockedUntil = 0;
  function tryStep(dir) {
    const now = performance.now();
    if (now < inputLockedUntil) return;
    const nextState = Math.max(0, Math.min(3, state + dir));
    if (nextState !== state) {
      inputLockedUntil = now + 1000;
      goToState(nextState);
    }
  }

  // Wheel
  let lastWheelTime = 0;
  let lastDelta = 0;
  let accumulatedDelta = 0;

  window.addEventListener('wheel', (e) => {
    e.preventDefault();
    const now = performance.now();
    const delta = e.deltaY;
    const timeSinceLast = now - lastWheelTime;

    const isFresh = (timeSinceLast > 160) || (Math.abs(delta) > 1.6 * Math.abs(lastDelta) + 4);
    if (isFresh) {
      accumulatedDelta = 0;
    }

    lastWheelTime = now;
    lastDelta = delta;
    accumulatedDelta += delta;

    if (Math.abs(accumulatedDelta) >= 24) {
      const dir = accumulatedDelta > 0 ? 1 : -1;
      accumulatedDelta = 0;
      tryStep(dir);
    }
  }, { passive: false });

  // Touch
  let touchStartX = 0;
  let touchStartY = 0;
  window.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    e.preventDefault();
  }, { passive: false });

  window.addEventListener('touchend', (e) => {
    if (e.changedTouches.length === 1) {
      const deltaY = e.changedTouches[0].clientY - touchStartY;
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaY) > 35 && Math.abs(deltaY) > Math.abs(deltaX)) {
        // Swipe up = go forward (1), Swipe down = go back (-1)
        tryStep(deltaY < 0 ? 1 : -1);
      }
    }
  }, { passive: true });

  // Keys
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      tryStep(1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      tryStep(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToState(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToState(3);
    }
  });

  // Nav Links
  navEl.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetScene = parseInt(link.getAttribute('data-scene'), 10);
      goToState(targetScene);
    });
  });

  // CTA button returns to scene 0
  discoverBtn.addEventListener('click', (e) => {
    e.preventDefault();
    goToState(0);
  });

  // Window resize
  window.addEventListener('resize', () => {
    computeLayout();
    snapToState(state);
  });

  // --- 7. Hero Video Crossfade Loop ---
  let currentVideo = heroVideoA;
  let nextVideo = heroVideoB;
  let isCrossfading = false;
  let crossfadeStartTime = 0;

  function initVideoLoop() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    heroVideoA.style.zIndex = '1';
    heroVideoB.style.zIndex = '2';
    heroVideoA.style.opacity = '0';
    heroVideoB.style.opacity = '0';

    heroVideoA.play().then(() => {
      heroVideoA.style.opacity = '1';
    }).catch(() => {});
  }

  function updateVideoLoop(now) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const isHeroHidden = (state !== 0 && heroChannel.value < 0.01);
    if (isHeroHidden) {
      if (!heroVideoA.paused) heroVideoA.pause();
      if (!heroVideoB.paused) heroVideoB.pause();
      return;
    } else {
      if (currentVideo.paused && currentVideo.currentTime < (currentVideo.duration || 5)) {
        currentVideo.play().catch(() => {});
      }
    }

    const duration = currentVideo.duration;
    if (!duration || isNaN(duration)) return;

    const timeLeft = duration - currentVideo.currentTime;

    if (!isCrossfading && timeLeft <= 0.6 && timeLeft > 0) {
      isCrossfading = true;
      crossfadeStartTime = now;
      nextVideo.currentTime = 0;
      nextVideo.style.zIndex = '2';
      currentVideo.style.zIndex = '1';
      nextVideo.style.opacity = '0';
      nextVideo.play().catch(() => {});
    }

    if (isCrossfading) {
      const elapsed = now - crossfadeStartTime;
      const progress = Math.min(1, elapsed / 600);
      nextVideo.style.opacity = progress.toString();
      currentVideo.style.opacity = (1 - progress).toString();

      if (progress >= 1) {
        isCrossfading = false;
        currentVideo.pause();
        currentVideo.currentTime = 0;
        currentVideo.style.opacity = '0';

        const temp = currentVideo;
        currentVideo = nextVideo;
        nextVideo = temp;
      }
    }
  }

  // --- 8. Animation Render Loop ---
  function render(now) {
    jarX.update(now);
    jarY.update(now);
    jarW.update(now);
    heroChannel.update(now);
    beneChannel.update(now);
    handOutChannel.update(now);
    rowsChannel.update(now);
    sceneChannel.update(now);

    let curIntroOffset = 0;
    if (isIntroRunning) {
      const elapsed = now - introStartTime;
      const p = Math.min(1, elapsed / 1600);
      curIntroOffset = (1 - introEase(p)) * introStartOffset;
      if (p >= 1) {
        isIntroRunning = false;
        curIntroOffset = 0;
      }
    }

    // Hero Layer
    heroLayer.style.opacity = heroChannel.value.toString();
    const heroScale = 1 + (1 - heroChannel.value) * 0.06;
    heroFrame.style.transform = `translate3d(0, ${curIntroOffset}px, 0) scale(${heroScale})`;

    // Benefits Layer
    beneLayer.style.transform = `translate3d(0, ${(1 - beneChannel.value) * 100}%, 0)`;
    beneRows.style.opacity = rowsChannel.value.toString();

    // Scene Layer
    sceneLayer.style.transform = `translate3d(0, ${(1 - sceneChannel.value) * 100}%, 0)`;

    // Nav color toggle
    navEl.classList.toggle('light', sceneChannel.value > 0.96);

    // Hand Transform (if hand element exists)
    if (handImg) {
      const currentHandX = hx0 - handOutChannel.value * (hx0 + 1.05 * hw);
      const currentHandY = handTop + (1 - beneChannel.value) * vh;
      handImg.style.transform = `translate3d(${currentHandX}px, ${currentHandY}px, 0)`;
    }

    // Jar Transform
    // translate3d(x − W/2, y − W·JAR_R + introOffset, 0) scale(w/W)
    const jX = jarX.value - W / 2;
    const jY = jarY.value - W * JAR_R + curIntroOffset;
    const jS = jarW.value / W;
    jarImg.style.transform = `translate3d(${jX}px, ${jY}px, 0) scale(${jS})`;

    // Video Loop
    updateVideoLoop(now);

    requestAnimationFrame(render);
  }

  // --- 9. Initialization & Failsafe ---
  let isReady = false;

  function finishIntro() {
    if (isReady) return;
    isReady = true;

    computeLayout();

    const params = new URLSearchParams(window.location.search);
    const initialScene = params.get('scene');
    const startScene = initialScene !== null ? parseInt(initialScene, 10) : 0;

    snapToState(startScene);

    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.classList.remove('intro');
    introStartOffset = 0;
    isIntroRunning = false;

    initVideoLoop();
  }

  // Hook for testing
  window.hiven = {
    go: (n, instant) => goToState(n, instant),
    get state() { return state; }
  };

  // Start initialization
  const failsafeTimer = setTimeout(finishIntro, 3500);

  const jarRawSrc = 'assets/img/pote.png';

  const cutoutsPromise = Promise.resolve(jarRawSrc).then((cleanedJarSrc) => {
    jarImg.src = cleanedJarSrc;
  });

  const fontsPromise = document.fonts ? document.fonts.ready : Promise.resolve();

  Promise.all([cutoutsPromise, fontsPromise]).then(() => {
    clearTimeout(failsafeTimer);
    finishIntro();
    computeLayout();
  });

  // Start RAF
  requestAnimationFrame(render);

})();
