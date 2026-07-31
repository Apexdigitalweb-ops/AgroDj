document.addEventListener('DOMContentLoaded', () => {

  // ── 1. NAVBAR scroll shadow + hamburger ──────────────
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  });

  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    hamburger.querySelector('.material-symbols-outlined').textContent =
      mobileNav.classList.contains('open') ? 'close' : 'menu';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.querySelector('.material-symbols-outlined').textContent = 'menu';
    });
  });

  // ── 2. SMOOTH SCROLL ─────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── 3. MACHINERY CAROUSEL (horizontal scroll) ────────
  const machCarousel = document.getElementById('carousel');
  const prevBtn      = document.getElementById('prevBtn');
  const nextBtn      = document.getElementById('nextBtn');

  const scrollMach = (dir) => {
    const card = machCarousel.querySelector('.machine-card');
    machCarousel.scrollBy({ left: (card.offsetWidth + 24) * dir, behavior: 'smooth' });
  };
  if (prevBtn) prevBtn.addEventListener('click', () => scrollMach(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => scrollMach(+1));

  // ── 4. TESTIMONIALS CAROUSEL ─────────────────────────
  const tcTrack  = document.getElementById('tcTrack');
  const tcPrev   = document.getElementById('tcPrev');
  const tcNext   = document.getElementById('tcNext');
  const tcDots   = document.querySelectorAll('.tc-dot');
  const tcSlides = document.querySelectorAll('.tc-slide');
  let   tcIndex  = 0;
  let   tcAuto;

  const goTo = (idx) => {
    tcIndex = (idx + tcSlides.length) % tcSlides.length;
    tcTrack.style.transform = `translateX(-${tcIndex * 100}%)`;
    tcDots.forEach((d, i) => d.classList.toggle('tc-dot--active', i === tcIndex));
  };

  if (tcPrev) tcPrev.addEventListener('click', () => { goTo(tcIndex - 1); resetAuto(); });
  if (tcNext) tcNext.addEventListener('click', () => { goTo(tcIndex + 1); resetAuto(); });

  tcDots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(+dot.dataset.index); resetAuto(); });
  });

  // Auto-avanco a cada 5s
  const startAuto = () => { tcAuto = setInterval(() => goTo(tcIndex + 1), 5000); };
  const resetAuto = () => { clearInterval(tcAuto); startAuto(); };
  startAuto();

  // Swipe no mobile
  if (tcTrack) {
    let startX = 0;
    tcTrack.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    tcTrack.addEventListener('touchend',   e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { goTo(tcIndex + (diff > 0 ? 1 : -1)); resetAuto(); }
    });
  }

  // ── 5. SCROLL REVEAL ─────────────────────────────────
  const revealEls = document.querySelectorAll(
    '.stat-card, .service-row, .machine-card, .testimonial-card, .about-photos, .force-card'
  );
  revealEls.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));

  // Hero entrance
  const heroText = document.querySelector('.hero-text');
  if (heroText) {
    heroText.style.cssText = 'opacity:0;transform:translateY(24px);transition:opacity .8s ease .2s,transform .8s ease .2s';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      heroText.style.opacity = '1';
      heroText.style.transform = 'translateY(0)';
    }));
  }

  // ── 6. COUNTER ANIMATION ─────────────────────────────
  const counters = document.querySelectorAll('.stat-number, .stat-number-md');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const end = parseInt(el.textContent.replace(/\D/g, ''), 10);
      if (isNaN(end) || end === 0) return;
      let cur = 0;
      const step = Math.ceil(1400 / end);
      const timer = setInterval(() => {
        cur += Math.max(1, Math.floor(end / 60));
        if (cur >= end) { el.textContent = end; clearInterval(timer); }
        else { el.textContent = cur; }
      }, step);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => countObs.observe(el));

});
