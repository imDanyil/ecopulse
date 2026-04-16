// ── NAV SCROLL EFFECT ──
  const nav = document.getElementById('main-nav');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
  });

  // ── MOBILE NAV ──
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobile-nav');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  function closeMobileNav() {
    burger.classList.remove('active');
    mobileNav.classList.remove('open');
  }

  // ── SCROLL REVEAL ──
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── FAQ ACCORDION ──
  function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-answer').style.maxHeight = '0';
    });

    // Open clicked if it was closed
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  }

  // ── MODAL ──
  function openModal() {
    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function handleOverlayClick(e) {
    if (e.target === document.getElementById('modal-overlay')) {
      closeModal();
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  function submitForm() {
    const name = document.getElementById('m-name').value.trim();
    const email = document.getElementById('m-email').value.trim();
    const type = document.getElementById('m-type').value;
    const city = document.getElementById('m-city').value.trim();

    if (!name || !email || !type) {
      const fields = [
        { el: document.getElementById('m-name'), val: name },
        { el: document.getElementById('m-email'), val: email },
        { el: document.getElementById('m-type'), val: type }
      ];
      fields.forEach(f => {
        if (!f.val) {
          f.el.style.borderColor = '#ef4444';
          f.el.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.12)';
          setTimeout(() => {
            f.el.style.borderColor = '';
            f.el.style.boxShadow = '';
          }, 2000);
        }
      });
      return;
    }

    // Simulate success
    document.getElementById('modal-form-wrap').style.display = 'none';
    const successEl = document.getElementById('modal-success');
    successEl.style.display = 'block';
    successEl.style.animation = 'fadeSlideUp 0.5s ease both';

    setTimeout(() => {
      closeModal();
      setTimeout(() => {
        document.getElementById('modal-form-wrap').style.display = 'block';
        successEl.style.display = 'none';
        document.getElementById('m-name').value = '';
        document.getElementById('m-email').value = '';
        document.getElementById('m-type').value = '';
        document.getElementById('m-city').value = '';
      }, 400);
    }, 3000);
  }

  // ── AIR CELLS LIVE ANIMATION ──
  function animateAirCells() {
    const cells = document.querySelectorAll('.air-cell');
    const classes = ['air-good', 'air-ok', 'air-warn', 'air-bad'];
    const weights = [0.55, 0.25, 0.15, 0.05];
    const labels = { 'air-good': ['Добре','🟢','24','31','18'], 'air-ok': ['Помір.','64','72','58'], 'air-warn': ['Увага','88','95'], 'air-bad': ['Смог','140'] };

    setInterval(() => {
      const randomCell = cells[Math.floor(Math.random() * cells.length)];
      const r = Math.random();
      let cumulative = 0; let chosen = 'air-good';
      for (let i = 0; i < weights.length; i++) {
        cumulative += weights[i];
        if (r < cumulative) { chosen = classes[i]; break; }
      }
      classes.forEach(c => randomCell.classList.remove(c));
      randomCell.classList.add(chosen);
      const opts = labels[chosen];
      randomCell.textContent = opts[Math.floor(Math.random() * opts.length)];
    }, 1800);
  }
  animateAirCells();