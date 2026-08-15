/**
 * Onaopemipo Oluborode — Portfolio Interaction & Animation Engine
 * Built with Lenis Smooth Scroll, GSAP, ScrollTrigger & Vanilla JS
 */

document.addEventListener('DOMContentLoaded', () => {

  // ─── 1. Lenis Smooth Momentum Scrolling ─────────────────────────────────
  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    touchMultiplier: 1.5,
    smoothWheel: true,
  });

  // Sync GSAP ScrollTrigger with Lenis
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // ─── 2. Live Dual Clocks (CST & WAT) ────────────────────────────────────
  function updateClocks() {
    const now = new Date();
    
    // China Standard Time (UTC+8)
    const cstFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const cstEl = document.getElementById('clock-cst');
    if (cstEl) cstEl.textContent = cstFormatter.format(now);

    // West Africa Time (UTC+1)
    const watFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Lagos',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const watEl = document.getElementById('clock-wat');
    if (watEl) watEl.textContent = watFormatter.format(now);

    // Year update in footer
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = now.getFullYear();
  }

  updateClocks();
  setInterval(updateClocks, 10000);

  // ─── 3. Navigation Hide / Reveal on Scroll ──────────────────────────────
  const nav = document.querySelector('.nav');
  lenis.on('scroll', ({ scroll, direction }) => {
    if (direction === 1 && scroll > 90) {
      nav.classList.add('nav-hidden');
    } else if (direction === -1) {
      nav.classList.remove('nav-hidden');
    }
  });

  // ─── 4. Dynamic Theme Background Switching ──────────────────────────────
  const sections = document.querySelectorAll('.section[data-bg]');
  const bgObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.body.dataset.bg = entry.target.dataset.bg;
      }
    });
  }, {
    root: null,
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0
  });

  sections.forEach((s) => bgObserver.observe(s));

  // ─── 5. GSAP Hero Orchestrated Entrance Timeline ────────────────────────
  document.fonts.ready.then(() => {
    if (!window.gsap) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    // 1. Navigation drops into view
    tl.fromTo('.nav',
      { opacity: 0, y: -24 },
      { opacity: 1, y: 0, duration: 0.7 }
    );

    // 2. Avatar and Bio slide in
    tl.fromTo('.hero-avatar',
      { opacity: 0, scale: 0.85, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.65 },
      '-=0.3'
    );
    tl.fromTo('.hero-bio',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.65 },
      '-=0.45'
    );

    // 3. Hero Tag & Headline focus pull
    tl.fromTo('.hero-tag',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.3'
    );
    tl.fromTo('.hero-headline',
      { opacity: 0, y: 30, filter: 'blur(8px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.85 },
      '-=0.35'
    );
    tl.fromTo('.hero-subheadline',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    );

    // 4. Hero CTA buttons fade in
    tl.fromTo('.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    );
  });

  // ─── 6. Word-by-Word Scroll Reveal (Engineering Philosophy) ─────────────
  function splitWords(element) {
    if (!element) return;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      textNodes.push(node);
    }

    textNodes.forEach((tn) => {
      const frag = document.createDocumentFragment();
      const tokens = tn.textContent.split(/(\s+)/);
      tokens.forEach((token) => {
        if (/^\s+$/.test(token)) {
          frag.appendChild(document.createTextNode(token));
        } else if (token) {
          const wrap = document.createElement('span');
          wrap.className = 'word-wrap';
          const inner = document.createElement('span');
          inner.className = 'word';
          inner.textContent = token;
          wrap.appendChild(inner);
          frag.appendChild(wrap);
        }
      });
      tn.replaceWith(frag);
    });
  }

  const philosophyText = document.querySelector('.philosophy-text');
  if (philosophyText && window.gsap && window.ScrollTrigger) {
    splitWords(philosophyText);

    gsap.from('#philosophy .word', {
      scrollTrigger: {
        trigger: '#philosophy',
        start: 'top 65%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 28,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.025,
      clearProps: 'all',
    });

    gsap.from('#philosophy .about-cta', {
      scrollTrigger: {
        trigger: '#philosophy',
        start: 'top 50%',
        toggleActions: 'play none none none',
      },
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'all',
    });
  }

  // ─── 7. ScrollTrigger Cascades for Work Rows and Skills ─────────────────
  if (window.gsap && window.ScrollTrigger) {
    // Work Rows
    gsap.utils.toArray('.work-row').forEach((row, idx) => {
      gsap.from(row, {
        scrollTrigger: {
          trigger: row,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        delay: idx * 0.08,
        ease: 'power2.out',
        clearProps: 'all',
      });
    });

    // Skill Cards
    gsap.utils.toArray('.skill-card').forEach((card, idx) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        opacity: 0,
        y: 36,
        duration: 0.65,
        delay: (idx % 2) * 0.1,
        ease: 'power3.out',
        clearProps: 'all',
      });
    });
  }

  // ─── 8. Modals & Slide-Over Drawers Handling ────────────────────────────
  const overlays = document.querySelectorAll('.case-overlay, .more-overlay');
  let activeOverlay = null;

  function openOverlay(overlayId) {
    const target = document.getElementById(overlayId);
    if (!target) return;
    
    // Close any currently active modal
    if (activeOverlay) {
      activeOverlay.classList.remove('active');
    }

    target.classList.add('active');
    activeOverlay = target;
    lenis.stop(); // Prevent background page scrolling
  }

  function closeAllOverlays() {
    overlays.forEach((o) => o.classList.remove('active'));
    activeOverlay = null;
    lenis.start();
  }

  // Close buttons inside modals
  document.querySelectorAll('.case-close, .more-close').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllOverlays();
    });
  });

  // Close on backdrop click
  overlays.forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeAllOverlays();
    });
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeOverlay) {
      closeAllOverlays();
    }
  });

  // Work Row triggers
  const caseMap = {
    banking: 'case-banking-overlay',
    immibuddy: 'case-immibuddy-overlay',
    erp: 'case-erp-overlay',
    saas: 'case-saas-overlay',
  };

  document.querySelectorAll('.work-row[data-case]').forEach((row) => {
    const caseKey = row.dataset.case;
    const modalId = caseMap[caseKey];
    if (modalId) {
      row.addEventListener('click', () => openOverlay(modalId));
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openOverlay(modalId);
        }
      });
    }
  });

  // Biography modal triggers
  const bioTriggers = ['open-more-nav', 'hero-more-btn', 'about-open-btn'];
  bioTriggers.forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openOverlay('more-overlay');
      });
    }
  });

  // ─── 9. Elevator Back-to-Top Button ────────────────────────────────────
  const elevatorBtn = document.getElementById('elevator');
  const contactSection = document.getElementById('contact');

  if (elevatorBtn && contactSection) {
    const elevatorObserver = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        elevatorBtn.classList.toggle('visible', e.isIntersecting);
      });
    }, { threshold: 0.1 });

    elevatorObserver.observe(contactSection);

    elevatorBtn.addEventListener('click', () => {
      lenis.scrollTo(0, {
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    });
  }

  // ─── 10. Contextual Magnetic Cursor & 1-Click Clipboard Copy ────────────
  const cursorLabel = document.getElementById('cursor-label');
  const cursorText = cursorLabel ? cursorLabel.querySelector('.cursor-label-text') : null;
  const copyToast = document.getElementById('copy-toast');
  const toastText = document.getElementById('toast-text');
  let toastTimer = null;

  function showToast(message) {
    if (!copyToast) return;
    if (toastText) toastText.textContent = message;
    clearTimeout(toastTimer);
    copyToast.classList.add('visible');
    toastTimer = setTimeout(() => {
      copyToast.classList.remove('visible');
    }, 2200);
  }

  // ─── 10. Unified Contact Actions & Contextual Magnetic Cursor ──────────
  const contactActions = {
    email: {
      label: 'copy email address',
      state: 'state-copy',
      action: () => {
        navigator.clipboard.writeText('opeoluborode@yahoo.com').then(() => {
          showToast('Email address copied to clipboard!');
        }).catch(() => {
          showToast('Email: opeoluborode@yahoo.com');
        });
      }
    },
    linkedin: {
      label: 'open linkedin',
      state: 'state-link',
      action: () => {
        window.open('https://www.linkedin.com/in/oluborode-onaopemipo-667752106/', '_blank', 'noopener');
      }
    },
    github: {
      label: 'explore github',
      state: 'state-link',
      action: () => {
        window.open('https://github.com/borodedamie', '_blank', 'noopener');
      }
    },
    phone: {
      label: 'copy phone number',
      state: 'state-copy',
      action: () => {
        navigator.clipboard.writeText('+86 167 1123 8355').then(() => {
          showToast('Phone number copied to clipboard!');
        }).catch(() => {
          showToast('Phone: +86 167 1123 8355');
        });
      }
    }
  };

  // Register single click & keydown listener for each contact row
  document.querySelectorAll('.contact-row[data-action]').forEach((row) => {
    const actKey = row.dataset.action;
    const conf = contactActions[actKey];
    if (!conf) return;

    row.addEventListener('click', conf.action);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        conf.action();
      }
    });

    // Desktop hover effects for magnetic cursor
    if (cursorLabel && window.matchMedia('(pointer: fine)').matches) {
      row.addEventListener('mouseenter', () => {
        cursorText.textContent = conf.label;
        cursorLabel.className = `cursor-label visible ${conf.state}`;
        cursorLabel.style.setProperty('--cursor-bg', '#ffffff');
        cursorLabel.style.setProperty('--cursor-fg', '#0b0d10');
      });

      row.addEventListener('mouseleave', () => {
        cursorLabel.classList.remove('visible');
      });
    }
  });

  // Desktop Mousemove Tracker & Work Table Cursor
  if (cursorLabel && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorLabel.style.left = `${e.clientX}px`;
      cursorLabel.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll('.work-row').forEach((row) => {
      row.addEventListener('mouseenter', () => {
        cursorText.textContent = 'explore architecture';
        cursorLabel.className = 'cursor-label visible state-link';
        cursorLabel.style.setProperty('--cursor-bg', 'var(--color-accent-mint)');
        cursorLabel.style.setProperty('--cursor-fg', '#0b0d10');
      });
      row.addEventListener('mouseleave', () => {
        cursorLabel.classList.remove('visible');
      });
    });
  }

});
