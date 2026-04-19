// main.js — screen routing, engine install animation, launch sequence

(function () {

  let currentEngineId = null;

  // ─── SCREEN SWITCHING ────────────────────────────────────────
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
  }

  // ─── ENGINE ICON SVG CLONES ──────────────────────────────────
  function getIconSVG(engineId) {
    const el = document.getElementById('icon-' + engineId);
    if (!el) return '';
    return el.innerHTML;
  }

  // ─── ENGINE CARD CLICK → INSTALL ANIMATION ──────────────────
  function handleEngineSelect(engineId) {
    const engine = window.ENGINES[engineId];
    if (!engine) return;

    currentEngineId = engineId;

    // Mark card as installing
    document.querySelectorAll('.engine-card').forEach(c => c.classList.add('installing'));

    const card       = document.querySelector(`.engine-card[data-engine="${engineId}"]`);
    const iconEl     = document.getElementById('icon-' + engineId);
    const mountEl    = document.getElementById('engine-mount');
    const flyingIcon = document.getElementById('flying-icon');

    const iconRect  = iconEl.getBoundingClientRect();
    const mountRect = mountEl.getBoundingClientRect();

    // Position flying icon exactly over the source icon
    flyingIcon.style.display    = 'block';
    flyingIcon.style.width      = iconRect.width  + 'px';
    flyingIcon.style.height     = iconRect.height + 'px';
    flyingIcon.style.left       = iconRect.left   + 'px';
    flyingIcon.style.top        = iconRect.top    + 'px';
    flyingIcon.style.transform  = 'translate(0,0) scale(1)';
    flyingIcon.style.opacity    = '1';
    flyingIcon.style.transition = 'none';
    flyingIcon.style.padding    = '6px';
    flyingIcon.style.background = 'rgba(13,21,32,0.9)';
    flyingIcon.style.border     = '1px solid rgba(74,158,255,0.3)';
    flyingIcon.style.borderRadius = '6px';
    flyingIcon.innerHTML        = getIconSVG(engineId);

    // Calculate target position (engine mount center)
    const mountCX = mountRect.left + mountRect.width  / 2;
    const mountCY = mountRect.top  + mountRect.height / 2;

    const startCX = iconRect.left + iconRect.width  / 2;
    const startCY = iconRect.top  + iconRect.height / 2;

    const dx    = mountCX - startCX;
    const dy    = mountCY - startCY;
    const scale = (mountRect.width * 0.6) / iconRect.width;

    // Start the glide on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flyingIcon.style.transition = 'transform 0.65s cubic-bezier(0.25,0.46,0.45,0.94), opacity 0.65s ease';
        flyingIcon.style.transform  = `translate(${dx}px, ${dy}px) scale(${scale})`;
      });
    });

    // After glide completes: lock effect + transition to notes
    setTimeout(() => {
      flyingIcon.style.display = 'none';

      // Flash the mount
      const socket = document.querySelector('.mount-socket');
      if (socket) {
        socket.style.transition  = 'stroke 0.2s, fill 0.2s';
        socket.style.stroke      = '#00ff88';
        socket.style.fill        = 'rgba(0,255,136,0.08)';
        setTimeout(() => {
          socket.style.stroke = '#ff6b35';
          socket.style.fill   = '';
        }, 400);
      }

      // Mark spacecraft as having an engine
      document.getElementById('spacecraft-svg').classList.add('engine-installed');
      const label = document.getElementById('installed-engine-label');
      label.textContent = engine.name.toUpperCase() + ' INSTALLED';
      label.style.display = 'block';

    }, 680);

    setTimeout(() => {
      document.querySelectorAll('.engine-card').forEach(c => c.classList.remove('installing'));
      showNotesScreen(engineId);
    }, 1100);
  }

  // ─── SHOW NOTES SCREEN ───────────────────────────────────────
  function showNotesScreen(engineId) {
    const engine = window.ENGINES[engineId];
    if (!engine) return;

    // Populate engine header
    document.getElementById('notes-engine-name').textContent = engine.name;

    const badge = document.getElementById('notes-source-badge');
    badge.textContent  = engine.source;
    badge.className    = 'source-badge ' + engine.sourceClass;

    // Engine icon
    const iconWrap = document.getElementById('notes-engine-icon');
    iconWrap.innerHTML = getIconSVG(engineId);

    // Notes text
    const notesBody = document.getElementById('notes-text');
    notesBody.innerHTML = engine.notes
      .map(p => `<p>${p}</p>`)
      .join('');

    // Stats
    const statsGrid = document.getElementById('notes-stats');
    statsGrid.innerHTML = engine.stats
      .map(s => `
        <div class="stat-card">
          <div class="stat-card-value">${s.value}</div>
          <div class="stat-card-label">${s.label}</div>
        </div>
      `).join('');

    showScreen('screen-notes');
    window.Achievements.onNotesOpen(engineId);
  }

  // ─── LAUNCH SEQUENCE ─────────────────────────────────────────
  function handleLaunch() {
    const engine = window.ENGINES[currentEngineId];
    if (!engine) return;

    window.Achievements.onNotesClose(currentEngineId);
    window.Achievements.onLaunch(currentEngineId);

    // Disable launch button during sequence
    const launchBtn = document.getElementById('launch-btn');
    launchBtn.disabled = true;
    launchBtn.style.opacity = '0.5';

    // Phase 1: Screen shake (0–500ms)
    document.getElementById('app').classList.add('shake');
    setTimeout(() => {
      document.getElementById('app').classList.remove('shake');
    }, 500);

    // Phase 2: Start warp at 500ms
    setTimeout(() => {
      window.Starfield.startWarp();
    }, 500);

    // Phase 3: Stop warp at 3000ms, show arrival on ramp-down complete
    setTimeout(() => {
      window.Starfield.stopWarp(() => {
        showArrivalScreen(currentEngineId);
        launchBtn.disabled = false;
        launchBtn.style.opacity = '';
      });
    }, 3000);
  }

  // ─── SHOW ARRIVAL SCREEN ─────────────────────────────────────
  function showArrivalScreen(engineId) {
    const engine = window.ENGINES[engineId];
    if (!engine) return;

    document.getElementById('arrival-engine-name').textContent =
      'ENGINE: ' + engine.name.toUpperCase();

    document.getElementById('arrival-years').textContent = engine.arrivalYears;

    const mphEl = document.getElementById('arrival-mph');
    mphEl.textContent = engine.arrivalMPH;
    mphEl.classList.add('speed');

    document.getElementById('arrival-sentence').innerHTML = engine.sentence;
    document.getElementById('arrival-flavor').textContent = engine.flavor;

    showScreen('screen-arrival');
  }

  // ─── RESET → MENU ────────────────────────────────────────────
  function handleReset() {
    currentEngineId = null;

    // Reset spacecraft
    document.getElementById('spacecraft-svg').classList.remove('engine-installed');
    document.getElementById('installed-engine-label').style.display = 'none';

    const socket = document.querySelector('.mount-socket');
    if (socket) {
      socket.style.stroke = '';
      socket.style.fill   = '';
    }

    showScreen('screen-menu');
  }

  // ─── INIT ─────────────────────────────────────────────────── 
  document.addEventListener('DOMContentLoaded', function () {
    window.Starfield.initStarfield();
    window.Achievements.init();

    // Engine card clicks
    document.querySelectorAll('.engine-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.engine;
        if (id) handleEngineSelect(id);
      });
      // Keyboard support
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const id = card.dataset.engine;
          if (id) handleEngineSelect(id);
        }
      });
    });

    // Back button
    document.getElementById('back-btn').addEventListener('click', () => {
      window.Achievements.onNotesClose(currentEngineId);
      showScreen('screen-menu');
    });

    // Launch button
    document.getElementById('launch-btn').addEventListener('click', handleLaunch);

    // Retry button
    document.getElementById('retry-btn').addEventListener('click', handleReset);

    // Start on menu
    showScreen('screen-menu');
  });

})();
