(function () {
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
    updateShowcaseGlider(document.querySelector('.showcase-tab.is-active'));
  });

  requestAnimationFrame(() => {
    updateShowcaseGlider(document.querySelector('.showcase-tab.is-active'));
  });

  // Project Detail Modal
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
})();
