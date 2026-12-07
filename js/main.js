document.addEventListener('DOMContentLoaded', () => {
  // 1. Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hidden'), 260);
  }

  // 2. Плавні переходи між HTML-сторінками (Page Transition)
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (
      href &&
      href.endsWith('.html') &&
      !href.startsWith('http') &&
      link.target !== '_blank'
    ) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        document.body.classList.add('page-leaving');
        setTimeout(() => {
          window.location.href = href;
        }, 280);
      });
    }
  });

  // 3. Header scroll & Scroll-to-top button
  const header = document.getElementById('header');
  const scrollTopBtn = document.getElementById('scrollTop');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', y > 320);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Мобільне меню (Drawer)
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => mobileDrawer.classList.add('open'));
    if (drawerClose) {
      drawerClose.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    }
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // 5. Scroll Reveal анімації (заміна важкого AOS на легкий нативний IntersectionObserver)
  const animEls = document.querySelectorAll('[data-animate]');
  const animObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || '0';
          entry.target.style.transitionDelay = `${delay}ms`;
          entry.target.classList.add('in-view');
          animObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  animEls.forEach((el) => animObserver.observe(el));

  // 6. Анімовані лічильники статистики
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(target * eased) + suffix;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  // 7. Інтерактивні вкладки (Tabs)
  document.querySelectorAll('[data-tabs]').forEach((wrapper) => {
    const triggers = wrapper.querySelectorAll('.tab-trigger');
    const panels = wrapper.querySelectorAll('.tab-panel');
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        triggers.forEach((t) => t.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        const panel = wrapper.querySelector(`#${targetId}`);
        if (panel) panel.classList.add('active');
      });
    });
  });

  // 8. Фільтрація портфоліо
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      portfolioItems.forEach((item) => {
        if (cat === 'all' || item.dataset.category === cat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 9. FAQ вкладки та акордеон
  document.querySelectorAll('.faq-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.faq-pill').forEach((p) => p.classList.remove('active'));
      document.querySelectorAll('.faq-group').forEach((g) => g.classList.remove('active'));
      pill.classList.add('active');
      const group = document.getElementById(pill.dataset.group);
      if (group) group.classList.add('active');
    });
  });

  document.querySelectorAll('.faq-item').forEach((item) => {
    item.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  // 10. Слайдер команди
  const teamTrack = document.getElementById('teamTrack');
  const teamPrev = document.getElementById('teamPrev');
  const teamNext = document.getElementById('teamNext');
  if (teamTrack && teamPrev && teamNext) {
    teamPrev.addEventListener('click', () => teamTrack.scrollBy({ left: -320, behavior: 'smooth' }));
    teamNext.addEventListener('click', () => teamTrack.scrollBy({ left: 320, behavior: 'smooth' }));
  }

  // 11. Слайдер на сторінці деталей проєкту
  const caseSlides = document.querySelectorAll('.case-slide');
  const caseDots = document.querySelectorAll('.case-dot');
  if (caseSlides.length && caseDots.length) {
    let idx = 0;
    function showSlide(n) {
      idx = n % caseSlides.length;
      caseSlides.forEach((s, i) => s.classList.toggle('active', i === idx));
      caseDots.forEach((d, i) => d.classList.toggle('active', i === idx));
    }
    caseDots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));
    setInterval(() => showSlide(idx + 1), 5000);
  }

  // 12. Lightbox для перегляду робіт
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = trigger.dataset.lightbox;
      lightbox.classList.add('open');
    });
  });
  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }

  // 13. Контактна форма
  const contactForm = document.getElementById('contactForm');
  const formNotice = document.getElementById('formNotice');
  if (contactForm && formNotice) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formNotice.hidden = false;
      contactForm.reset();
    });
  }
});
