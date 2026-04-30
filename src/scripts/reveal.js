// Scroll reveal + nav scroll state + FAB pulse + mobile menu + tilt + breathe + temp
(function () {
  const pRM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;

  // ─── Letter split on section headings ───
  const splitEls = document.querySelectorAll('[data-split-letters]');
  if (splitEls.length) {
    if (!pRM) {
      splitEls.forEach((el) => {
        const text = el.textContent.trim();
        let delay = 0;
        el.innerHTML = [...text].map((char) => {
          if (char === ' ') return '<span class="split-space"> </span>';
          const span = `<span class="split-letter" style="animation-delay:${delay}ms">${char}</span>`;
          delay += 18;
          return span;
        }).join('');
      });

      const splitObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('split-active');
          entry.target.querySelectorAll('.split-letter').forEach((s) => s.classList.add('split-play'));
          splitObs.unobserve(entry.target);
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });

      splitEls.forEach((el) => splitObs.observe(el));
    } else {
      splitEls.forEach((el) => el.classList.add('split-active'));
    }
  }

  // ─── Scroll reveal ───
  const revealEls = document.querySelectorAll('.reveal, .reveal-lg, .stagger-children');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.dataset.revealDelay || '0';
            setTimeout(() => el.classList.add('revealed'), parseInt(delay));
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // ─── 3D tilt on cards ───
  const tiltCards = document.querySelectorAll('[data-tilt]');
  if (tiltCards.length && !pRM && !noHover) {
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
        card.classList.add('is-tilting');
        card.style.transform = `perspective(900px) rotateX(${(-dy * 3.5).toFixed(2)}deg) rotateY(${(dx * 3.5).toFixed(2)}deg) scale(1.01)`;
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = '';
      });
    });
  }

  // ─── Photo frame breathe ───
  const breatheFrames = document.querySelectorAll('.breathe-frame');
  if (breatheFrames.length && !pRM && !noHover) {
    breatheFrames.forEach((el) => {
      el.addEventListener('mouseenter', () => el.classList.add('is-breathing'));
      el.addEventListener('mouseleave', () => el.classList.remove('is-breathing'));
    });
  }

  // ─── Scroll background temperature ───
  const tmpA = [245, 239, 230];
  const tmpB = [237, 228, 211];
  const lerpRgb = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const updateTemp = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const t = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    const [r, g, bl] = lerpRgb(tmpA, tmpB, t);
    document.documentElement.style.setProperty('--color-linen', `rgb(${r},${g},${bl})`);
  };
  window.addEventListener('scroll', updateTemp, { passive: true });
  updateTemp();

  // ─── Nav scroll state ───
  const nav = document.getElementById('site-nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ─── FAB pulse on first scroll ───
  const fab = document.getElementById('whatsapp-fab');
  if (fab) {
    const triggerPulse = () => {
      fab.classList.add('fab-pulse');
      window.removeEventListener('scroll', triggerPulse);
    };
    window.addEventListener('scroll', triggerPulse, { passive: true, once: true });
  }

  // ─── Mobile menu ───
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

  function openMenu() {
    mobileMenu.classList.add('open');
    hamburger.classList.add('menu-open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (mobileLinks.length) mobileLinks[0].focus();
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('menu-open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    hamburger.focus();
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });

    mobileMenu.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const focusable = [...mobileMenu.querySelectorAll('a, button')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }
})();
