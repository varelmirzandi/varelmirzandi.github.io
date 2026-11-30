(function () {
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

  const form = document.getElementById('noteForm');
  if (form) {
    form.addEventListener('submit', (e) => {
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
      if (window.showToast) window.showToast('Komentar berhasil ditambahkan!');
    });
  }
})();
