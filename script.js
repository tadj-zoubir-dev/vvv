(() => {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');

  navToggle?.addEventListener('click', () => {
    nav.classList.toggle('is-open');
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('is-open'));
  });

  // Back to top button
  const toTop = document.getElementById('toTop');
  const onScroll = () => {
    toTop.classList.toggle('is-visible', window.scrollY > 500);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Count-up stats
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Scroll reveal + triggers for skill bars / stats
  const revealEls = document.querySelectorAll('[data-reveal]');
  const skillFills = document.querySelectorAll('.skill__fill');
  const statNums = document.querySelectorAll('.stat__num');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  revealEls.forEach(el => io.observe(el));

  const skillIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      skillIO.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  skillFills.forEach(el => skillIO.observe(el));

  const statIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCount(entry.target);
      statIO.unobserve(entry.target);
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => statIO.observe(el));

  // Contact form (client-side only — no backend wired up)
  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = contactForm.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) valid = false;
    });

    if (!valid) {
      contactStatus.textContent = 'Please fill in your name, email, and message.';
      contactStatus.classList.add('is-error');
      return;
    }

    contactStatus.classList.remove('is-error');
    contactStatus.textContent = "Thanks! Your message has been received — we'll be in touch soon.";
    contactForm.reset();
  });

  // FAQ accordion (contact page)
  document.querySelectorAll('.faq-item__q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-item__a');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item.is-open').forEach(open => {
        if (open !== item) {
          open.classList.remove('is-open');
          open.querySelector('.faq-item__a').style.maxHeight = null;
        }
      });
      item.classList.toggle('is-open', !isOpen);
      answer.style.maxHeight = !isOpen ? answer.scrollHeight + 'px' : null;
    });
  });
  // set initial open state height (the FAQ item marked is-open by default)
  document.querySelectorAll('.faq-item.is-open .faq-item__a').forEach(a => {
    a.style.maxHeight = a.scrollHeight + 'px';
  });

  // Newsletter form (contact page + footer)
  document.querySelectorAll('.newsletter__form, .footer__newsletter form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const status = form.parentElement.querySelector('#newsletterStatus');
      if (!input.value.trim() || !input.checkValidity()) {
        if (status) { status.textContent = 'Please enter a valid email address.'; status.classList.add('is-error'); }
        return;
      }
      if (status) { status.textContent = "Thanks for subscribing!"; status.classList.remove('is-error'); }
      form.reset();
    });
  });

  // Load More buttons (services / projects pages) — stub for now
  document.querySelectorAll('#loadMoreServices, #loadMoreWork').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = 'No more results';
      btn.disabled = true;
      btn.style.opacity = '0.6';
      btn.style.cursor = 'default';
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__link');
  const navIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
      });
    });
  }, { threshold: 0.5 });
  sections.forEach(sec => navIO.observe(sec));
})();
