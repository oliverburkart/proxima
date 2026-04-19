// achievements.js
window.Achievements = (function () {

  const DEFS = [
    { id: 'first_contact',  icon: '🚀', label: 'First Contact',            desc: 'Launch any engine for the first time' },
    { id: 'old_reliable',   icon: '🛢️',  label: 'Old Reliable',             desc: 'Launch the conventional liquid rocket' },
    { id: 'almost_light',   icon: '💡', label: 'Speed of Light... Almost',  desc: 'Launch the laser lightsail' },
    { id: 'too_expensive',  icon: '💸', label: 'Too Expensive, Too Cool',   desc: 'Launch the antimatter engine' },
    { id: 'plasma_pioneer', icon: '⚡', label: 'Plasma Pioneer',            desc: 'Launch the Z-Pinch fusion engine' },
    { id: 'nuke_the_sky',   icon: '☢️',  label: 'Nuke the Sky',             desc: 'Launch the nuclear pulse rocket' },
    { id: 'grand_tour',     icon: '🌌', label: 'Grand Tour',               desc: 'Launch all 5 engines' },
    { id: 'mission_brief',  icon: '📋', label: 'Mission Briefing',         desc: 'Read all 5 notes screens fully' }
  ];

  const ENGINE_ACHIEVEMENTS = {
    liquid:     'old_reliable',
    lightsail:  'almost_light',
    antimatter: 'too_expensive',
    zpinch:     'plasma_pioneer',
    nuclear:    'nuke_the_sky'
  };

  let earned        = new Set();
  let launched      = new Set();
  let fullyRead     = new Set();
  let notesOpenTime = null;
  let currentEngine = null;

  function _earn(id) {
    if (earned.has(id)) return;
    earned.add(id);
    _updateRow();
    _showToast(id);
  }

  function _updateRow() {
    document.querySelectorAll('.trophy-row').forEach(row => {
      row.innerHTML = '';
      DEFS.forEach(def => {
        const item = document.createElement('div');
        item.className = 'trophy-item' + (earned.has(def.id) ? ' earned' : '');
        item.innerHTML = `${def.icon}<span class="trophy-tooltip">${def.label}</span>`;
        row.appendChild(item);
      });
    });
  }

  function _showToast(id) {
    const def = DEFS.find(d => d.id === id);
    if (!def) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast-icon">${def.icon}</span>
      <div class="toast-content">
        <div class="toast-title">ACHIEVEMENT UNLOCKED</div>
        <div class="toast-label">${def.label}</div>
      </div>
    `;
    document.getElementById('toast-container').appendChild(toast);

    // Trigger enter animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { toast.classList.add('visible'); });
    });

    // Auto-dismiss after 3.5s
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 450);
    }, 3500);
  }

  function init() {
    // Render trophy rows into all three screens
    document.querySelectorAll('[id^="trophy-row"]').forEach(el => {
      el.className = 'trophy-row';
    });
    _updateRow();
  }

  function onNotesOpen(engineId) {
    currentEngine = engineId;
    notesOpenTime = Date.now();
  }

  function onNotesClose(engineId) {
    if (!notesOpenTime) return;
    const elapsed = (Date.now() - notesOpenTime) / 1000;
    if (elapsed >= 7) {
      fullyRead.add(engineId);
      if (fullyRead.size >= 5) _earn('mission_brief');
    }
    notesOpenTime = null;
  }

  function onLaunch(engineId) {
    const wasEmpty = launched.size === 0;
    launched.add(engineId);

    if (wasEmpty) _earn('first_contact');

    const specificId = ENGINE_ACHIEVEMENTS[engineId];
    if (specificId) _earn(specificId);

    if (launched.size >= 5) _earn('grand_tour');
  }

  return { init, onNotesOpen, onNotesClose, onLaunch };

})();
