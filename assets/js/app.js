(function () {
  // Always Start on Home When Loaded or Refreshed
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }
  if (window.location.hash && window.location.hash !== '#home') {
    history.replaceState(null, '', window.location.pathname + window.location.search + '#home');
  }
  window.scrollTo(0, 0);
  window.addEventListener('pageshow', () => {
    window.scrollTo(0, 0);
  });

  // Toast Helper
  const toastEl = document.getElementById('uiToast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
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
    if (parentGrid && (parentGrid.classList.contains('grid-3') || parentGrid.classList.contains('stats-row') || parentGrid.classList.contains('pillars-grid'))) {
      const idx = Array.from(parentGrid.children).indexOf(el);
      el.style.setProperty('--delay', (idx * 160) + 'ms');
    }
  });

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('is-visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -45px 0px' });
  reveals.forEach((el) => io.observe(el));

  // Scroll Progress, Parallax, Active Nav & Back-to-Top
  const progressBar = document.getElementById('scrollProgress');
  const orbLeft = document.querySelector('.orb-left');
  const orbRight = document.querySelector('.orb-right');
  const avatarCard = document.querySelector('.avatar-card');
  const backTopBtn = document.getElementById('backToTop');
  const sections = ['home', 'about', 'portfolio', 'arcade', 'contact'].map((id) => document.getElementById(id));
  const navLinks = document.querySelectorAll('.nav-link');
  const mNavLinks = document.querySelectorAll('.m-nav-item');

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

    if (backTopBtn) backTopBtn.classList.toggle('is-visible', y > 420);

    const pos = y + 180;
    let activeId = 'home';
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= pos) activeId = sec.id;
    });
    navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
    mNavLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + activeId));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Mobile Menu Drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    mNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Showcase Sub-tabs + Category Filter + Search
  const toolbar = document.getElementById('showcaseToolbar');
  const searchInput = document.getElementById('showcaseSearch');
  const filterPills = document.querySelectorAll('.f-pill');
  const seeMoreBtn = document.getElementById('seeMoreCerts');
  const extraCerts = document.getElementById('extraCerts');
  let activePane = 'projects';
  let activeCat = 'all';

  function resetShowcaseToProjects() {
    activePane = 'projects';
    activeCat = 'all';
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.subtab').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.pane === 'projects');
    });
    document.querySelectorAll('.pane').forEach((p) => {
      p.classList.toggle('is-active', p.id === 'pane-projects');
    });
    filterPills.forEach((p) => {
      p.classList.toggle('is-active', p.dataset.cat === 'all');
    });
    if (toolbar) toolbar.style.display = 'flex';
    applyShowcaseFilters();
  }

  resetShowcaseToProjects();
  window.addEventListener('pageshow', resetShowcaseToProjects);

  function applyShowcaseFilters() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const targetPane = document.getElementById('pane-' + activePane);
    if (!targetPane) return;

    targetPane.querySelectorAll('.searchable-card').forEach((card) => {
      const cat = card.dataset.cat || '';
      const hay = (card.dataset.search || '') + ' ' + card.textContent.toLowerCase();
      const catOk = activeCat === 'all' || cat === activeCat;
      const qOk = !q || hay.includes(q);
      card.classList.toggle('is-hidden-item', !(catOk && qOk));
    });
  }

  document.querySelectorAll('.subtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePane = btn.dataset.pane;
      document.querySelectorAll('.subtab').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.querySelectorAll('.pane').forEach((p) => {
        const match = p.id === 'pane-' + activePane;
        p.classList.toggle('is-active', match);
        if (match) {
          p.querySelectorAll('.card').forEach((c) => {
            c.style.animation = 'none';
            void c.offsetWidth;
            c.style.animation = '';
          });
        }
      });
      if (toolbar) toolbar.style.display = activePane === 'stack' ? 'none' : 'flex';
      applyShowcaseFilters();
    });
  });

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeCat = pill.dataset.cat;
      filterPills.forEach((p) => p.classList.toggle('is-active', p === pill));
      applyShowcaseFilters();
    });
  });

  if (searchInput) searchInput.addEventListener('input', applyShowcaseFilters);

  if (seeMoreBtn && extraCerts) {
    seeMoreBtn.addEventListener('click', () => {
      const opened = extraCerts.classList.toggle('is-open');
      seeMoreBtn.textContent = opened ? 'See Less ↑' : 'See More ↓';
      applyShowcaseFilters();
    });
  }

  // Mini Game: Packet Catcher on Canvas
  const canvas = document.getElementById('packetCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const startBtn = document.getElementById('btnStartGame');
  const leftBtn = document.getElementById('btnMoveLeft');
  const rightBtn = document.getElementById('btnMoveRight');
  const scoreEl = document.getElementById('gameScore');
  const bestEl = document.getElementById('gameBest');
  const livesEl = document.getElementById('gameLives');
  const statusEl = document.getElementById('gameStatusText');
  const BEST_KEY = 'varel-packet-best-v1';

  let bestScore = Number(localStorage.getItem(BEST_KEY) || '0');
  if (bestEl) bestEl.textContent = String(bestScore);

  let running = false;
  let score = 0;
  let lives = 3;
  let rafId = null;
  let spawnTimer = 0;
  let keys = { left: false, right: false };

  const catcher = { x: 450, y: 235, w: 112, h: 20, speed: 7.5 };
  let drops = [];
  let ripples = [];
  let popups = [];

  function getThemePalette() {
    return {
      bg: '#eaf0fb',
      grid: 'rgba(79, 70, 229, 0.09)',
      text: '#1e293b',
      nodeFill: '#4f46e5',
      nodeStroke: '#0284c7',
      goodFill: 'rgba(5, 150, 105, 0.16)',
      goodStroke: '#059669',
      goodText: '#065f46',
      badFill: 'rgba(220, 38, 38, 0.15)',
      badStroke: '#dc2626',
      badText: '#991b1b'
    };
  }

  function paintCanvasBackdrop(pal) {
    if (!ctx || !canvas) return;
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = 0; x <= canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function drawIdleScene() {
    if (!ctx || !canvas) return;
    const pal = getThemePalette();
    paintCanvasBackdrop(pal);
    ctx.fillStyle = pal.text;
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('NODE: Nginx + RouterOS Ready • Catch [200] & [TLS], Avoid [ERR]', canvas.width / 2, canvas.height / 2 - 12);
    drawCatcher(pal);
  }

  function drawCatcher(pal = getThemePalette()) {
    if (!ctx) return;
    ctx.save();
    ctx.fillStyle = pal.nodeFill;
    ctx.beginPath();
    ctx.roundRect(catcher.x - catcher.w / 2, catcher.y, catcher.w, catcher.h, 8);
    ctx.fill();
    ctx.strokeStyle = pal.nodeStroke;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('GATEWAY NODE', catcher.x, catcher.y + 14);
    ctx.restore();
  }

  function spawnDrop() {
    if (!canvas) return;
    const isBad = Math.random() < 0.28;
    const goodLabels = ['200 OK', 'TLS 1.3', 'PING 4ms', 'RTDB'];
    const badLabels = ['502 ERR', 'DROP', 'TIMEOUT'];
    drops.push({
      x: 45 + Math.random() * (canvas.width - 90),
      y: -18,
      r: 18,
      vy: 2.3 + Math.min(3.5, score * 0.06) + Math.random() * 1.1,
      bad: isBad,
      label: isBad
        ? badLabels[Math.floor(Math.random() * badLabels.length)]
        : goodLabels[Math.floor(Math.random() * goodLabels.length)]
    });
  }

  function updateGame() {
    if (!running || !ctx || !canvas) return;
    const pal = getThemePalette();
    paintCanvasBackdrop(pal);

    if (keys.left) catcher.x -= catcher.speed;
    if (keys.right) catcher.x += catcher.speed;
    catcher.x = Math.max(catcher.w / 2 + 8, Math.min(canvas.width - catcher.w / 2 - 8, catcher.x));

    spawnTimer++;
    const interval = Math.max(24, 52 - Math.floor(score / 4));
    if (spawnTimer >= interval) {
      spawnDrop();
      spawnTimer = 0;
    }

    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.y += d.vy;

      const hitX = Math.abs(d.x - catcher.x) < catcher.w / 2 + d.r * 0.65;
      const hitY = d.y + d.r >= catcher.y && d.y - d.r <= catcher.y + catcher.h;

      if (hitX && hitY) {
        if (d.bad) {
          ripples.push({ x: d.x, y: d.y, r: 10, maxR: 46, alpha: 0.9, bad: true });
          popups.push({ x: d.x, y: d.y - 8, vy: -1.3, alpha: 1, text: '-1 LIFE', bad: true });
          lives--;
          if (livesEl) livesEl.textContent = String(lives);
          if (statusEl) statusEl.textContent = `Kena ${d.label}! Nyawa berkurang.`;
          if (lives <= 0) {
            running = false;
            cancelAnimationFrame(rafId);
            if (statusEl) statusEl.textContent = `Game Over! Skor akhir: ${score}. Klik Start Game untuk main lagi.`;
            if (startBtn) startBtn.textContent = 'Play Again';
            drawIdleScene();
            return;
          }
        } else {
          ripples.push({ x: d.x, y: d.y, r: 10, maxR: 40, alpha: 0.85, bad: false });
          popups.push({ x: d.x, y: d.y - 8, vy: -1.5, alpha: 1, text: '+1', bad: false });
          score++;
          if (scoreEl) scoreEl.textContent = String(score);
          if (score > bestScore) {
            bestScore = score;
            localStorage.setItem(BEST_KEY, String(bestScore));
            if (bestEl) bestEl.textContent = String(bestScore);
          }
        }
        drops.splice(i, 1);
        continue;
      }

      if (d.y - d.r > canvas.height) {
        drops.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.bad ? pal.badFill : pal.goodFill;
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = d.bad ? pal.badStroke : pal.goodStroke;
      ctx.stroke();
      ctx.fillStyle = d.bad ? pal.badText : pal.goodText;
      ctx.font = '700 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(d.label, d.x, d.y + 3);
      ctx.restore();
    }

    for (let j = ripples.length - 1; j >= 0; j--) {
      const rp = ripples[j];
      rp.r += 2.2;
      rp.alpha -= 0.045;
      if (rp.alpha <= 0 || rp.r >= rp.maxR) {
        ripples.splice(j, 1);
        continue;
      }
      ctx.save();
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = rp.bad
        ? `rgba(220, 38, 38, ${rp.alpha.toFixed(2)})`
        : `rgba(5, 150, 105, ${rp.alpha.toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.restore();
    }

    for (let k = popups.length - 1; k >= 0; k--) {
      const p = popups[k];
      p.y += p.vy;
      p.alpha -= 0.028;
      if (p.alpha <= 0) {
        popups.splice(k, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.bad ? pal.badStroke : pal.goodStroke;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }

    drawCatcher();
    rafId = requestAnimationFrame(updateGame);
  }

  function startGame() {
    if (!canvas) return;
    cancelAnimationFrame(rafId);
    score = 0;
    lives = 3;
    drops = [];
    ripples = [];
    popups = [];
    spawnTimer = 0;
    catcher.x = canvas.width / 2;
    running = true;
    if (scoreEl) scoreEl.textContent = '0';
    if (livesEl) livesEl.textContent = '3';
    if (statusEl) statusEl.textContent = 'Menangkap paket...';
    if (startBtn) startBtn.textContent = 'Restart';
    rafId = requestAnimationFrame(updateGame);
  }

  if (startBtn) startBtn.addEventListener('click', startGame);
  if (leftBtn) {
    leftBtn.addEventListener('pointerdown', () => { keys.left = true; });
    leftBtn.addEventListener('pointerup', () => { keys.left = false; });
    leftBtn.addEventListener('pointerleave', () => { keys.left = false; });
  }
  if (rightBtn) {
    rightBtn.addEventListener('pointerdown', () => { keys.right = true; });
    rightBtn.addEventListener('pointerup', () => { keys.right = false; });
    rightBtn.addEventListener('pointerleave', () => { keys.right = false; });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') keys.left = true;
    if (e.key === 'ArrowRight') keys.right = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft') keys.left = false;
    if (e.key === 'ArrowRight') keys.right = false;
  });

  if (canvas) {
    const moveToClientX = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      catcher.x = (clientX - rect.left) * scaleX;
    };
    canvas.addEventListener('pointermove', (e) => { if (running) moveToClientX(e.clientX); });
    canvas.addEventListener('pointerdown', (e) => { if (running) moveToClientX(e.clientX); });
    drawIdleScene();
  }

  // Project Detail Modal + Copy Link
  const info = {
    linux: {
      title: 'Linux Server Automation',
      desc: 'Konfigurasi multi-domain Nginx reverse proxy dengan Local Root CA tepercaya, systemd service, dan skrip Bash health-check.',
      bullets: [
        'Virtual host HTTPS berbasis Local Root CA yang dipercaya sistem.',
        'Layanan systemd dengan auto-restart dan pengecekan status berkala.',
        'Skrip Bash health-check untuk layanan, endpoint HTTP, dan sertifikat TLS.'
      ],
      repo: 'https://github.com/varelmirzandi/linux-server-automation'
    },
    iot: {
      title: 'ESP32 + LM35 Telemetry',
      desc: 'Sistem pemantauan suhu terdistribusi dengan op-amp + low-pass filter, API JSON Python, dan dashboard grafik real-time.',
      bullets: [
        'Pengondisian sinyal analog LM35 dengan penguat operasional dan filter low-pass.',
        'Endpoint telemetri JSON dan simulasi lonjakan data.',
        'Pemantauan suhu dan ambang batas secara real-time.'
      ],
      repo: 'https://github.com/varelmirzandi/esp32-temp-monitoring'
    },
    net: {
      title: 'Network Infrastructure Labs',
      desc: 'Kumpulan konfigurasi RouterOS (RB951Ui-2nD) tersanitasi dan skenario praktikum Cisco Packet Tracer meliputi routing, ACL, dan NAT.',
      bullets: [
        'Ekspor konfigurasi MikroTik RouterOS yang sudah disanitasi.',
        'Praktikum routing, Access Control List (ACL), dan NAT di Cisco Packet Tracer.',
        'Dokumentasi terstruktur untuk arsip praktikum jaringan.'
      ],
      repo: 'https://github.com/varelmirzandi/network-infrastructure-labs'
    }
  };

  const modalBg = document.getElementById('projModal');
  const pmBullets = document.getElementById('pmBullets');
  const pmCopy = document.getElementById('pmCopy');
  let activeRepoUrl = '';

  document.querySelectorAll('[data-proj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = info[btn.dataset.proj];
      if (!item || !modalBg) return;
      activeRepoUrl = item.repo;
      document.getElementById('pmTitle').textContent = item.title;
      document.getElementById('pmDesc').textContent = item.desc;
      document.getElementById('pmLink').href = item.repo;
      if (pmBullets) pmBullets.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
      modalBg.classList.add('is-open');
    });
  });

  function closeModal() { if (modalBg) modalBg.classList.remove('is-open'); }
  document.getElementById('pmClose').addEventListener('click', closeModal);
  modalBg.addEventListener('click', (e) => { if (e.target === modalBg) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  if (pmCopy) {
    pmCopy.addEventListener('click', async () => {
      if (!activeRepoUrl) return;
      try {
        await navigator.clipboard.writeText(activeRepoUrl);
        showToast('URL repositori berhasil disalin!');
      } catch (_) {
        showToast(activeRepoUrl);
      }
    });
  }

  // Comments (Local Storage)
  const KEY = 'varel-comments-v2';
  const defaults = [
    { id: 'pinned-1', name: 'Varel', pinned: true, date: '2026', msg: 'Thank you for visiting! Feel free to explore my Linux, network, and IoT labs.' }
  ];

  const mEl = document.getElementById('cMsg');
  const msgCounter = document.getElementById('msgCounter');
  if (mEl && msgCounter) {
    mEl.addEventListener('input', () => { msgCounter.textContent = `${mEl.value.length} / 280`; });
  }

  function getComments() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(d) && d.length ? d : defaults;
    } catch (_) { return defaults; }
  }

  function saveComments(items) { localStorage.setItem(KEY, JSON.stringify(items)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  function renderComments() {
    const list = document.getElementById('commentList');
    const cnt = document.getElementById('commentNum');
    const items = getComments();
    if (cnt) cnt.textContent = String(items.length);
    if (!list) return;
    list.innerHTML = items.map((c, idx) => `
      <div class="comment-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.35rem;font-size:0.85rem;">
          <div>
            <strong>${esc(c.name)}</strong>
            ${c.pinned ? '<span style="color:#a855f7;font-size:0.72rem;margin-left:6px;">Pinned</span>' : ''}
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <span style="color:var(--muted);font-family:'JetBrains Mono',monospace;font-size:0.75rem;">${esc(c.date)}</span>
            ${!c.pinned ? `<button type="button" class="del-btn" data-del="${idx}" title="Hapus komentar">Hapus</button>` : ''}
          </div>
        </div>
        <p style="color:var(--muted);font-size:0.88rem;margin:0;">${esc(c.msg)}</p>
      </div>
    `).join('');

    list.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.del);
        const next = getComments().filter((_, k) => k !== i);
        saveComments(next.length ? next : defaults);
        renderComments();
        showToast('Komentar dihapus.');
      });
    });
  }
  renderComments();

  document.getElementById('commentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nEl = document.getElementById('cName');
    if (!nEl.value.trim() || !mEl.value.trim()) return;
    const items = getComments();
    items.unshift({
      id: String(Date.now()),
      name: nEl.value.trim(),
      pinned: false,
      date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      msg: mEl.value.trim()
    });
    saveComments(items);
    nEl.value = '';
    mEl.value = '';
    if (msgCounter) msgCounter.textContent = '0 / 280';
    renderComments();
    showToast('Pesan berhasil dikirim!');
  });

  // Subtle Card Spotlight Following Pointer
  if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const x = px * 100;
        const y = py * 100;
        const ry = ((px - 0.5) * 7).toFixed(2);
        const rx = ((0.5 - py) * 7).toFixed(2);
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
        card.style.setProperty('--rx', `${rx}deg`);
        card.style.setProperty('--ry', `${ry}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  // Animated Count-Up for Numeric Stat Cards
  const statNums = document.querySelectorAll('.stats-row .stat-num');
  const countIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const raw = (el.textContent || '').trim();
      const match = raw.match(/^(0*)(\d+)$/);
      if (!match) {
        countIo.unobserve(el);
        return;
      }
      const padLen = raw.length;
      const targetVal = Number(match[2]);
      const startTime = performance.now();
      const duration = 850;
      function step(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const curVal = Math.round(eased * targetVal);
        el.textContent = String(curVal).padStart(padLen, '0');
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      countIo.unobserve(el);
    });
  }, { threshold: 0.4 });
  statNums.forEach((n) => countIo.observe(n));

  const yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
