(() => {
  const body = document.body;
  const langButton = document.querySelector('[data-lang-button]');
  const langMenu = document.querySelector('[data-lang-menu]');
  const burger = document.querySelector('[data-burger]');
  const drawer = document.querySelector('[data-drawer]');
  const drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
  const drawerClose = document.querySelector('[data-drawer-close]');
  const privacyOpeners = document.querySelectorAll('[data-open-privacy]');
  const modal = document.querySelector('[data-modal]');
  const modalBackdrop = document.querySelector('[data-modal-backdrop]');
  const modalClose = document.querySelectorAll('[data-close-modal]');
  const faqItems = [...document.querySelectorAll('.faq details')];

  let lastFocus = null;

  const trapFocus = (container, event) => {
    const focusable = [...container.querySelectorAll('a,button,input,summary,[tabindex]:not([tabindex="-1"])')]
      .filter(el => !el.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const openDrawer = () => {
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    drawerBackdrop.classList.add('active');
    burger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    body.classList.add('scroll-lock');
    drawer.querySelector('a,button')?.focus();
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
    burger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    body.classList.remove('scroll-lock');
    lastFocus?.focus?.();
  };

  burger?.addEventListener('click', () => {
    if (drawer.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  drawer?.querySelectorAll('a[href^="#"], .btn').forEach(a => a.addEventListener('click', closeDrawer));

  langButton?.addEventListener('click', () => {
    langMenu.classList.toggle('open');
    langButton.setAttribute('aria-expanded', String(langMenu.classList.contains('open')));
  });

  document.addEventListener('click', (e) => {
    if (langMenu && langButton && !langMenu.contains(e.target) && !langButton.contains(e.target)) {
      langMenu.classList.remove('open');
      langButton.setAttribute('aria-expanded', 'false');
    }
  });

  faqItems.forEach(item => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach(other => {
        if (other !== item) other.open = false;
      });
    });
  });

  const openModal = () => {
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modalBackdrop.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    body.classList.add('scroll-lock');
    modal.querySelector('button, a')?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modalBackdrop.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('scroll-lock');
    lastFocus?.focus?.();
  };

  privacyOpeners.forEach(btn => btn.addEventListener('click', openModal));
  modalClose.forEach(btn => btn.addEventListener('click', closeModal));
  modalBackdrop?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer?.classList.contains('open')) closeDrawer();
      if (modal?.classList.contains('open')) closeModal();
    }
    if (e.key === 'Tab') {
      if (drawer?.classList.contains('open')) trapFocus(drawer, e);
      if (modal?.classList.contains('open')) trapFocus(modal, e);
    }
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
})();
