(function () {
  // Welcome Splash Auto-Hide
  const splash = document.getElementById('welcomeSplash');
  if (splash) {
    setTimeout(() => splash.classList.add('is-hidden'), 1350);
  }

  // Hero Typewriter
  const phrases = [
    'Network & Telecom Student',
    'Linux SysAdmin & Nginx Architect',
    'ESP32 + LM35 Telemetry Builder'
  ];
  const roleEl = document.getElementById('roleType');
  let pIdx = 0, cIdx = 0, del = false;

  function tickRole() {
    if (!roleEl) return;
    const cur = phrases[pIdx];
    if (!del) {
      cIdx++;
      roleEl.textContent = cur.slice(0, cIdx);
      if (cIdx === cur.length) {
        del = true;
        setTimeout(tickRole, 1800);
        return;
      }
      setTimeout(tickRole, 60);
    } else {
      cIdx--;
      roleEl.textContent = cur.slice(0, cIdx);
      if (cIdx === 0) {
        del = false;
        pIdx = (pIdx + 1) % phrases.length;
        setTimeout(tickRole, 350);
        return;
      }
      setTimeout(tickRole, 32);
    }
  }
  tickRole();

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));

  // Active Nav Link on Scroll
  const sections = ['home', 'about', 'portfolio', 'contact'].map((id) => document.getElementById(id));
  const navLinks = document.querySelectorAll('.nav-item');

  function syncNav() {
    const pos = window.scrollY + 180;
    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= pos) activeId = sec.id;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
  }
  window.addEventListener('scroll', syncNav, { passive: true });
  syncNav();

  // Showcase Sub-tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pane;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.pane').forEach((p) => p.classList.toggle('is-active', p.id === 'pane-' + target));
    });
  });

  // See More / See Less Certificates
  const seeMoreBtn = document.getElementById('seeMoreCerts');
  const extraCerts = document.getElementById('extraCerts');
  if (seeMoreBtn && extraCerts) {
    seeMoreBtn.addEventListener('click', () => {
      const opened = extraCerts.classList.toggle('is-open');
      seeMoreBtn.textContent = opened ? 'See Less ↑' : 'See More ↓';
    });
  }

  // Project Detail Modal
  const info = {
    linux: {
      title: 'Linux Server Automation',
      desc: 'Konfigurasi multi-domain Nginx reverse proxy dengan Local Root CA tepercaya, systemd service, dan skrip Bash health-check.',
      repo: 'https://github.com/varelmirzandi/linux-server-automation'
    },
    iot: {
      title: 'ESP32 + LM35 Telemetry',
      desc: 'Sistem pemantauan suhu terdistribusi dengan op-amp + low-pass filter, API JSON Python, dan dashboard grafik real-time.',
      repo: 'https://github.com/varelmirzandi/esp32-temp-monitoring'
    },
    net: {
      title: 'Network Infrastructure Labs',
      desc: 'Kumpulan konfigurasi RouterOS (RB951Ui-2nD) tersanitasi dan skenario praktikum Cisco Packet Tracer meliputi routing, ACL, dan NAT.',
      repo: 'https://github.com/varelmirzandi/network-infrastructure-labs'
    }
  };

  const modalBg = document.getElementById('projModal');
  document.querySelectorAll('[data-proj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = info[btn.dataset.proj];
      if (!item || !modalBg) return;
      document.getElementById('pmTitle').textContent = item.title;
      document.getElementById('pmDesc').textContent = item.desc;
      document.getElementById('pmLink').href = item.repo;
      modalBg.classList.add('is-open');
    });
  });

  document.getElementById('pmClose').addEventListener('click', () => modalBg.classList.remove('is-open'));
  modalBg.addEventListener('click', (e) => { if (e.target === modalBg) modalBg.classList.remove('is-open'); });

  // Comments (Local Storage)
  const KEY = 'varel-comments-v2';
  const defaults = [
    { name: 'Varel', pinned: true, date: '2026', msg: 'Thank you for visiting! Feel free to explore my Linux, network, and IoT labs.' }
  ];

  function getComments() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(d) && d.length ? d : defaults;
    } catch (_) { return defaults; }
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderComments() {
    const list = document.getElementById('commentList');
    const cnt = document.getElementById('commentNum');
    const items = getComments();
    if (cnt) cnt.textContent = String(items.length);
    if (!list) return;
    list.innerHTML = items.map((c) => `
      <div class="comment-item">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.35rem;font-size:0.85rem;">
          <strong>${esc(c.name)} ${c.pinned ? '<span style="color:#a855f7;font-size:0.72rem;margin-left:6px;">Pinned</span>' : ''}</strong>
          <span style="color:var(--muted);font-family:'JetBrains Mono',monospace;font-size:0.75rem;">${esc(c.date)}</span>
        </div>
        <p style="color:var(--muted);font-size:0.88rem;margin:0;">${esc(c.msg)}</p>
      </div>
    `).join('');
  }
  renderComments();

  document.getElementById('commentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nEl = document.getElementById('cName');
    const mEl = document.getElementById('cMsg');
    if (!nEl.value.trim() || !mEl.value.trim()) return;
    const items = getComments();
    items.unshift({
      name: nEl.value.trim(),
      pinned: false,
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      msg: mEl.value.trim()
    });
    localStorage.setItem(KEY, JSON.stringify(items));
    nEl.value = '';
    mEl.value = '';
    renderComments();
  });

  // Theme Toggle with Bottom-Left -> Top-Right Swipe
  const htmlEl = document.documentElement;
  const tBtn = document.getElementById('themeToggle');
  const swipe = document.getElementById('themeSwipe');

  function syncThemeText() {
    const light = htmlEl.getAttribute('data-theme') === 'light';
    tBtn.textContent = light ? '☾ Dark' : '☀ Light';
  }
  syncThemeText();

  tBtn.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    swipe.style.setProperty('--swipe-bg', next === 'light' ? '#f8fafc' : '#040212');
    swipe.classList.remove('is-active');
    void swipe.offsetWidth;
    swipe.classList.add('is-active');
    setTimeout(() => {
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      syncThemeText();
    }, 420);
    setTimeout(() => swipe.classList.remove('is-active'), 1180);
  });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
