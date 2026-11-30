(function () {
  // Typewriter Role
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

  // Toast Notification Helper (SweetAlert2-like lightweight toast)
  window.showToast = function (message) {
    let toast = document.getElementById('uiToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'uiToast';
      toast.className = 'ui-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove('is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  };

  // Cursor Spotlight on Glass Cards
  document.querySelectorAll('.glass-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  // Subtle 3D Tilt on Hero Visual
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

  // Magnetic Pull on Primary CTA Buttons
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
})();
