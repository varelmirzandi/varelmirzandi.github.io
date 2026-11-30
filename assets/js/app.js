(function () {
  const validPages = ['home', 'about', 'portfolio', 'contact'];
  const navTabs = document.querySelectorAll('.nav-tab');
  const pagePanels = document.querySelectorAll('.page-panel');
  const navGlider = document.getElementById('navGlider');

  // 1. Rotating Typewriter Role
  const roles = [
    'Network Engineer & Linux SysAdmin',
    'MikroTik MTCNA Certified Engineer',
    'Nginx Reverse Proxy & TLS Architect',
    'ESP32 + LM35 Telemetry Developer'
  ];
  const roleEl = document.getElementById('typewriterRole');
  let roleIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function stepTypewriter() {
    if (!roleEl) return;
    const current = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(stepTypewriter, 1900);
        return;
      }
      setTimeout(stepTypewriter, 62);
    } else {
      charIdx--;
      roleEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(stepTypewriter, 350);
        return;
      }
      setTimeout(stepTypewriter, 34);
    }
  }
  stepTypewriter();

  // 2. Navigation Glider & Page Switching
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
      requestAnimationFrame(() => updateShowcaseGlider(document.querySelector('.showcase-tab.is-active')));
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

  // 3. Portfolio Showcase Sub-tabs + Sliding Glider
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcasePanes = document.querySelectorAll('.showcase-pane');
  const showcaseGlider = document.getElementById('showcaseGlider');

  function updateShowcaseGlider(tab) {
    if (!tab || !showcaseGlider) return;
    showcaseGlider.style.width = tab.offsetWidth + 'px';
    showcaseGlider.style.transform = `translateX(${tab.offsetLeft - 6}px)`;
  }

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const name = tab.dataset.showcase;
      showcaseTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      updateShowcaseGlider(tab);
      showcasePanes.forEach((pane) => {
        const match = pane.id === 'pane-' + name;
        pane.classList.toggle('is-active', match);
        pane.classList.remove('is-animating');
        if (match) {
          void pane.offsetWidth;
          requestAnimationFrame(() => pane.classList.add('is-animating'));
        }
      });
    });
  });

  window.addEventListener('resize', () => {
    updateGlider(document.querySelector('.nav-tab.is-active'));
    updateShowcaseGlider(document.querySelector('.showcase-tab.is-active'));
  });

  const startHash = window.location.hash.replace(/^#/, '');
  if (validPages.includes(startHash) && startHash !== 'home') {
    switchPage(startHash, false);
  } else {
    requestAnimationFrame(() => {
      updateGlider(document.querySelector('.nav-tab.is-active'));
      updateShowcaseGlider(document.querySelector('.showcase-tab.is-active'));
      animatePanel(document.getElementById('page-home'));
    });
  }

  // 4. Project Detail Modal
  const detailsMap = {
    linux: {
      title: 'Linux Server Automation',
      desc: 'Konfigurasi multi-domain Nginx reverse proxy dengan HTTPS Local Root CA tepercaya, layanan daemon systemd, dan skrip Bash health-check.',
      points: [
        'Virtual host portfolio.local dan iot.local dengan sertifikat TLS Local Root CA.',
        'Daemon systemd iot-telemetry.service dengan auto-restart saat gagal.',
        'Skrip scripts/lab-healthcheck.sh untuk audit layanan, endpoint HTTP, TLS, dan RAM.'
      ],
      repo: 'https://github.com/varelmirzandi/linux-server-automation'
    },
    iot: {
      title: 'ESP32 + LM35 Telemetry',
      desc: 'Sistem pemantauan suhu terdistribusi dengan penguat operasional, low-pass filter, API JSON Python, dan dashboard grafik real-time.',
      points: [
        'Endpoint JSON /api/telemetry dan simulasi lonjakan /api/spike di backend Python.',
        'Visualisasi suhu real-time, tegangan sensor LM35 raw, dan tegangan terfilter.',
        'Ambang peringatan WARNING dan ALERT yang dapat disesuaikan.'
      ],
      repo: 'https://github.com/varelmirzandi/esp32-temp-monitoring'
    },
    network: {
      title: 'Network Infrastructure Labs',
      desc: 'Kumpulan konfigurasi RouterOS (RB951Ui-2nD) tersanitasi dan skenario praktikum Cisco Packet Tracer meliputi routing, ACL, dan NAT.',
      points: [
        'Konfigurasi MikroTik RouterOS RB951Ui-2nD yang telah disanitasi.',
        'Implementasi routing statis, Access Control List (ACL), dan NAT di Cisco PT.',
        'Dokumentasi terstruktur untuk referensi praktikum jaringan.'
      ],
      repo: 'https://github.com/varelmirzandi/network-infrastructure-labs'
    }
  };

  const modalOverlay = document.getElementById('detailModal');
  const mTitle = document.getElementById('mTitle');
  const mDesc = document.getElementById('mDesc');
  const mList = document.getElementById('mList');
  const mRepo = document.getElementById('mRepo');

  document.querySelectorAll('[data-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = detailsMap[btn.dataset.detail];
      if (!item || !modalOverlay) return;
      mTitle.textContent = item.title;
      mDesc.textContent = item.desc;
      mRepo.href = item.repo;
      mList.innerHTML = item.points.map((pt) => `<li>${pt}</li>`).join('');
      modalOverlay.classList.add('is-open');
    });
  });

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('is-open');
  }

  document.getElementById('mClose').addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 5. Guestbook Comments (Local Storage)
  const NOTES_KEY = 'varel-v5-comments';
  const initialNotes = [
    {
      name: 'Varel',
      pinned: true,
      date: '2026',
      text: 'Welcome to my portfolio! Silakan jelajahi tab About, Portfolio, dan Contact.'
    }
  ];

  function loadNotes() {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      if (!raw) return initialNotes;
      const arr = JSON.parse(raw);
      return Array.isArray(arr) && arr.length ? arr : initialNotes;
    } catch (_) {
      return initialNotes;
    }
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function paintNotes() {
    const list = document.getElementById('notesList');
    const count = document.getElementById('notesCount');
    const notes = loadNotes();
    if (count) count.textContent = String(notes.length);
    if (!list) return;
    list.innerHTML = notes.map((n) => `
      <div class="comment-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;font-size:0.85rem;">
          <strong>${esc(n.name)} ${n.pinned ? '<span style="font-size:0.7rem;color:#c084fc;margin-left:6px;">[Pinned]</span>' : ''}</strong>
          <span style="color:var(--muted);font-family:'JetBrains Mono',monospace;font-size:0.75rem;">${esc(n.date)}</span>
        </div>
        <p style="color:var(--muted);font-size:0.88rem;margin:0;">${esc(n.text)}</p>
      </div>
    `).join('');
  }
  paintNotes();

  document.getElementById('noteForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameEl = document.getElementById('noteName');
    const textEl = document.getElementById('noteText');
    const name = nameEl.value.trim();
    const text = textEl.value.trim();
    if (!name || !text) return;

    const notes = loadNotes();
    notes.unshift({
      name,
      pinned: false,
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      text
    });
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    nameEl.value = '';
    textEl.value = '';
    paintNotes();
  });

  // 6. Diagonal Theme Swipe (Bottom-Left -> Top-Right)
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

  // 7. Cursor Spotlight on Glass Cards
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  // 8. Subtle 3D Tilt on Hero Visual
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    heroVisual.addEventListener('pointermove', (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
      const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
      heroVisual.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });
    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  }

  // 9. Magnetic Pull on Primary CTA Buttons
  document.querySelectorAll('.btn-grad').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) scale(1.02)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  // 10. Dynamic Copyright Year
  const yrEl = document.getElementById('copyYear');
  if (yrEl) yrEl.textContent = String(new Date().getFullYear());
})();
