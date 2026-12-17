/**
 * ConsultTitans - Main Interactive Scripts
 * Dynamic scroll animations, timeline tracker, and sticky effects
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-menu-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Sticky header with glass blur on scroll
  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.classList.toggle('open');
      mobileDrawer.classList.toggle('active', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('open');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Active navigation pill click state
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('#')) {
        navLinks.forEach(item => item.classList.remove('active'));
        this.classList.add('active');
      }
    });
  });

  // Scrollspy: highlight nav items based on visible section
  const sections = document.querySelectorAll('.hero-wrapper, .services-section, .pain-section, .process-section, .pricing-section');
  const observerOptions = {
    root: null,
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if ((!id || id === 'hero') && href === '#') {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
          } else if (id && href === `#${id}`) {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  // ==========================================================================
  // Global Scroll Reveal (Framer-like fade in & slide up)
  // ==========================================================================
  const revealElements = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('revealed');
    } else {
      revealObserver.observe(el);
    }
  });

  // ==========================================================================
  // Timeline Scroll Animation (Section 4 Process)
  // Progressively activates each step card, brightens numbers, and fills lines
  // ==========================================================================
  const timelineRows = document.querySelectorAll('.timeline-row');

  if (timelineRows.length > 0) {
    let ticking = false;

    const updateTimeline = () => {
      const windowHeight = window.innerHeight;
      const triggerPoint = windowHeight * 0.6; // Trigger line at 60% down the screen

      timelineRows.forEach((row, index) => {
        const rect = row.getBoundingClientRect();
        const rowTop = rect.top;
        const rowHeight = rect.height;

        // If top of the row crosses the trigger line, activate it
        if (rowTop <= triggerPoint) {
          row.classList.add('active');
        } else {
          // Keep first row active if near the process section
          if (index !== 0) {
            row.classList.remove('active');
          }
        }

        // Fill connector line to next step
        const lineFill = row.querySelector('.timeline-line-fill');
        if (lineFill && index < timelineRows.length - 1) {
          const nextRow = timelineRows[index + 1];
          const nextRect = nextRow.getBoundingClientRect();
          
          // Calculate distance between this step and next step
          const startTrigger = triggerPoint;
          const endTrigger = triggerPoint;
          const totalDistance = nextRect.top - rect.top;
          
          if (totalDistance > 0) {
            const currentProgress = (startTrigger - rect.top) / totalDistance;
            const percentage = Math.min(Math.max(currentProgress, 0), 1) * 100;
            lineFill.style.height = `${percentage}%`;
          }
        }
      });

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateTimeline);
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', () => {
      updateTimeline();
    });

    // Run on initial load
    updateTimeline();
  }
});
