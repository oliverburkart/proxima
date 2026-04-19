// starfield.js
window.Starfield = (function () {

  let canvas, ctx;
  let stars = [];
  let warpSpeed    = 0;
  let targetWarp   = 0;
  let animFrame    = null;
  let warpCallback = null;
  let warpPhase    = 'idle'; // 'idle' | 'ramping-up' | 'hold' | 'ramping-down'
  let holdTimer    = null;

  const STAR_COUNT  = 320;
  const MAX_WARP    = 22;
  const RAMP_SPEED  = 0.35;  // speed units per frame

  function initStarfield() {
    canvas = document.getElementById('starfield');
    ctx    = canvas.getContext('2d');

    _resize();
    window.addEventListener('resize', _resize);

    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(_makeStar(true));
    }

    _loop();
  }

  function _resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function _makeStar(scatter) {
    const cx = canvas.width  / 2;
    const cy = canvas.height / 2;
    return {
      x:    scatter ? Math.random() * canvas.width  : cx,
      y:    scatter ? Math.random() * canvas.height : cy,
      px:   0,
      py:   0,
      z:    Math.random() * 0.9 + 0.1,   // depth 0.1–1.0
      size: Math.random() * 1.2 + 0.3,
      brightness: Math.random() * 0.5 + 0.5
    };
  }

  function _loop() {
    animFrame = requestAnimationFrame(_loop);
    _update();
    _draw();
  }

  function _update() {
    // Smoothly ramp warp speed
    if (warpPhase === 'ramping-up') {
      warpSpeed = Math.min(warpSpeed + RAMP_SPEED, MAX_WARP);
    } else if (warpPhase === 'ramping-down') {
      warpSpeed = Math.max(warpSpeed - RAMP_SPEED * 0.6, 0);
      if (warpSpeed <= 0) {
        warpPhase = 'idle';
        if (warpCallback) { warpCallback(); warpCallback = null; }
      }
    }

    const cx = canvas.width  / 2;
    const cy = canvas.height / 2;
    const speed = 0.3 + warpSpeed;

    for (let s of stars) {
      s.px = s.x;
      s.py = s.y;

      // Move away from center based on depth
      const dx = s.x - cx;
      const dy = s.y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;

      const vel = speed * s.z * (warpSpeed > 0 ? 1.0 : 0.12);
      s.x += (dx / dist) * vel;
      s.y += (dy / dist) * vel;

      // Recycle if off-screen
      const margin = 60;
      if (s.x < -margin || s.x > canvas.width + margin ||
          s.y < -margin || s.y > canvas.height + margin) {
        Object.assign(s, _makeStar(false));
        s.x = cx + (Math.random() - 0.5) * 80;
        s.y = cy + (Math.random() - 0.5) * 80;
        s.px = s.x;
        s.py = s.y;
      }
    }
  }

  function _draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let s of stars) {
      const alpha = s.brightness * Math.min(1, 0.4 + warpSpeed * 0.04);

      if (warpSpeed > 1) {
        // Draw streak
        const dx = s.x - s.px;
        const dy = s.y - s.py;
        const len = Math.sqrt(dx * dx + dy * dy);

        if (len > 0.5) {
          // Gradient streak: bright at head, fades to tail
          const grad = ctx.createLinearGradient(s.px, s.py, s.x, s.y);
          const hue  = warpSpeed > 10 ? '200, 230, 255' : '220, 220, 240';
          grad.addColorStop(0, `rgba(${hue}, 0)`);
          grad.addColorStop(1, `rgba(${hue}, ${alpha})`);

          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.strokeStyle = grad;
          ctx.lineWidth   = s.size * (0.6 + warpSpeed * 0.04);
          ctx.stroke();
        }
      } else {
        // Draw point
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 220, 255, ${alpha * 0.75})`;
        ctx.fill();
      }
    }
  }

  function startWarp() {
    warpPhase = 'ramping-up';

    // After 1.5s of ramping, hold, then caller triggers stopWarp
    holdTimer = setTimeout(() => {
      if (warpPhase === 'ramping-up') {
        warpPhase = 'hold';
      }
    }, 1500);
  }

  function stopWarp(callback) {
    clearTimeout(holdTimer);
    warpPhase    = 'ramping-down';
    warpCallback = callback || null;
  }

  return { initStarfield, startWarp, stopWarp };

})();
