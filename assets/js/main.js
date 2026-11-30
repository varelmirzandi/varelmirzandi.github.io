(function () {
  const validPages = ['home', 'about', 'portfolio', 'contact'];
  const navTabs = document.querySelectorAll('.nav-tab');
  const pagePanels = document.querySelectorAll('.page-panel');
  const navGlider = document.getElementById('navGlider');

  function updateGlider(btn) {
    if (!btn || !navGlider) return;
    navGlider.style.width = btn.offsetWidth + 'px';
    navGlider.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
  }

  function animatePanel(panel) {
    if (!panel) return;
    panel.classList.remove('is-animating');
    void panel.offsetWidth;
    requestAnimationFrame(() => panel.classList.add('is-animating'));
  }

  function switchPage(pageName, pushHash = true) {
    const target = validPages.includes(pageName) ? pageName : 'home';
    pagePanels.forEach((p) => {
      const active = p.id === 'page-' + target;
      p.classList.toggle('is-active', active);
      if (!active) p.classList.remove('is-animating');
    });

    let activeBtn = null;
    navTabs.forEach((b) => {
      const match = b.dataset.page === target;
      b.classList.toggle('is-active', match);
      if (match) activeBtn = b;
    });

    updateGlider(activeBtn);
    animatePanel(document.getElementById('page-' + target));
    if (target === 'portfolio') {
      const activeSub = document.querySelector('.showcase-tab.is-active');
      if (activeSub && window.dispatchEvent) window.dispatchEvent(new Event('resize'));
    }

    if (pushHash) {
      const nextHash = '#' + target;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-page]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      switchPage(el.dataset.page, true);
    });
  });

  window.addEventListener('resize', () => {
    updateGlider(document.querySelector('.nav-tab.is-active'));
  });

  const startHash = window.location.hash.replace(/^#/, '');
  if (validPages.includes(startHash) && startHash !== 'home') {
    switchPage(startHash, false);
  } else {
    requestAnimationFrame(() => {
      updateGlider(document.querySelector('.nav-tab.is-active'));
      animatePanel(document.getElementById('page-home'));
    });
  }

  // Diagonal Theme Swipe (Bottom-Left -> Top-Right)
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  const swipeEl = document.getElementById('themeSwipe');
  let t1 = null;
  let t2 = null;

  function syncThemeLabel() {
    const isLight = htmlEl.getAttribute('data-theme') === 'light';
    themeIcon.textContent = isLight ? '☾' : '☀';
    themeText.textContent = isLight ? 'Dark' : 'Light';
  }
  syncThemeLabel();

  themeBtn.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    clearTimeout(t1);
    clearTimeout(t2);
    swipeEl.style.setProperty('--swipe-bg', next === 'light' ? '#f8fafc' : '#030014');
    swipeEl.classList.remove('is-active');
    void swipeEl.offsetWidth;
    swipeEl.classList.add('is-active');

    t1 = setTimeout(() => {
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      syncThemeLabel();
    }, 420);

    t2 = setTimeout(() => swipeEl.classList.remove('is-active'), 1150);
  });

  // Dynamic Copyright Year
  const yrEl = document.getElementById('copyYear');
  if (yrEl) yrEl.textContent = String(new Date().getFullYear());
})();
