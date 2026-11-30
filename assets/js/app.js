(function () {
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
        setTimeout(tickRole, 2600);
        return;
      }
      setTimeout(tickRole, 95);
    } else {
      cIdx--;
      roleEl.textContent = cur.slice(0, cIdx);
      if (cIdx === 0) {
        del = false;
        pIdx = (pIdx + 1) % phrases.length;
        setTimeout(tickRole, 520);
        return;
      }
      setTimeout(tickRole, 50);
    }
  }
  tickRole();

  // Staggered Directional Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    const parentGrid = el.parentElement;
    if (parentGrid && (parentGrid.classList.contains('grid-3') || parentGrid.classList.contains('stats-row'))) {
      const idx = Array.from(parentGrid.children).indexOf(el);
      el.style.setProperty('--delay', (idx * 180) + 'ms');
    }
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -55px 0px' });
  reveals.forEach((el) => io.observe(el));

  // Scroll Progress Bar + Subtle Orb & Avatar Parallax
  const progressBar = document.getElementById('scrollProgress');
  const orbLeft = document.querySelector('.orb-left');
  const orbRight = document.querySelector('.orb-right');
  const avatarCard = document.querySelector('.avatar-card');
  const sections = ['home', 'about', 'portfolio', 'contact'].map((id) => document.getElementById(id));
  const navLinks = document.querySelectorAll('.nav-link');

  function onScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    if (progressBar) progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;

    const y = window.scrollY;
    if (orbLeft) orbLeft.style.transform = `translate3d(${(y * 0.03).toFixed(1)}px, ${(y * 0.08).toFixed(1)}px, 0)`;
    if (orbRight) orbRight.style.transform = `translate3d(${(-y * 0.04).toFixed(1)}px, ${(y * 0.06).toFixed(1)}px, 0)`;
    if (avatarCard) {
      const shift = Math.max(-16, Math.min(16, (y - 320) * -0.04));
      avatarCard.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    }

    const pos = y + 180;
    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= pos) activeId = sec.id;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Showcase Sub-tabs
  document.querySelectorAll('.subtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pane;
      document.querySelectorAll('.subtab').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.pane').forEach((p) => {
        const match = p.id === 'pane-' + target;
        p.classList.toggle('is-active', match);
        if (match) {
          p.querySelectorAll('.card').forEach((c) => {
            c.style.animation = 'none';
            void c.offsetWidth;
            c.style.animation = '';
          });
        }
      });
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
      <div class="comment-card">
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
    swipe.style.setProperty('--swipe-bg', next === 'light' ? '#f8fafc' : '#050814');
    swipe.classList.remove('is-active');
    void swipe.offsetWidth;
    swipe.classList.add('is-active');
    setTimeout(() => {
      htmlEl.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      syncThemeText();
    }, 380);
    setTimeout(() => swipe.classList.remove('is-active'), 1100);
  });

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
