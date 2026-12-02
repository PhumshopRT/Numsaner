/* ==========================================================================
   Motion Graphics Engine — Photon Field Canvas, Beam Sweep, Kinetic Counters & 3D Sheen
   ========================================================================== */

(function () {
  const ACCENT_RGB = {
    cyan: [56, 189, 248],
    amber: [245, 158, 11],
    violet: [167, 139, 250],
    emerald: [52, 211, 153],
    blue: [96, 165, 250],
    pearl: [148, 163, 184]
  };

  let targetRgb = [56, 189, 248];
  let currentRgb = [56, 189, 248];
  let particles = [];
  let rays = [];
  let canvas, ctx;
  let width = 0, height = 0, dpr = 1;
  let animStarted = false;

  function initParticles() {
    const count = Math.min(48, Math.max(24, Math.floor((width * height) / 36000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35 + 0.12,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.9 + 0.9,
      alpha: Math.random() * 0.45 + 0.18,
      phase: Math.random() * Math.PI * 2
    }));

    rays = Array.from({ length: 4 }, (_, i) => ({
      x: -width * 0.2 + i * (width * 0.32),
      y: Math.random() * height,
      len: 120 + Math.random() * 140,
      speed: 1.6 + Math.random() * 1.4,
      alpha: 0.12 + Math.random() * 0.12
    }));
  }

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!particles.length) initParticles();
  }

  function tick(ts) {
    if (!ctx) return;
    // Smooth RGB color interpolation between sections
    for (let i = 0; i < 3; i++) {
      currentRgb[i] += (targetRgb[i] - currentRgb[i]) * 0.05;
    }
    const r = Math.round(currentRgb[0]);
    const g = Math.round(currentRgb[1]);
    const b = Math.round(currentRgb[2]);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const alphaScale = isLight ? 0.55 : 1;

    ctx.clearRect(0, 0, width, height);

    // Subtle traveling horizontal X-ray photon rays
    rays.forEach(ray => {
      ray.x += ray.speed;
      if (ray.x > width + ray.len) {
        ray.x = -ray.len;
        ray.y = 80 + Math.random() * Math.max(120, height - 160);
      }
      const grad = ctx.createLinearGradient(ray.x - ray.len, ray.y, ray.x, ray.y);
      grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
      grad.addColorStop(0.7, `rgba(${r},${g},${b},${(ray.alpha * 0.55 * alphaScale).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},${(ray.alpha * alphaScale).toFixed(3)})`);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ray.x - ray.len, ray.y);
      ctx.lineTo(ray.x, ray.y);
      ctx.stroke();

      ctx.fillStyle = `rgba(${r},${g},${b},${(ray.alpha * 1.4 * alphaScale).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(ray.x, ray.y, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Drifting particles + proximity energy links
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x > width + 20) p.x = -20;
      if (p.x < -20) p.x = width + 20;
      if (p.y > height + 20) p.y = -20;
      if (p.y < -20) p.y = height + 20;

      const pulse = 0.65 + 0.35 * Math.sin(ts * 0.002 + p.phase);
      ctx.fillStyle = `rgba(${r},${g},${b},${(p.alpha * pulse * alphaScale).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 14400) {
          const op = (1 - Math.sqrt(dist2) / 120) * 0.14 * alphaScale;
          ctx.strokeStyle = `rgba(${r},${g},${b},${op.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(tick);
  }

  function initCanvas() {
    canvas = document.getElementById('motion-canvas');
    if (!canvas || !canvas.getContext) return;
    ctx = canvas.getContext('2d');
    resize();
    window.addEventListener('resize', resize);
    if (!animStarted) {
      animStarted = true;
      requestAnimationFrame(tick);
    }
  }

  function setAccent(accent) {
    targetRgb = ACCENT_RGB[accent] || ACCENT_RGB.cyan;
  }

  function triggerBeamSweep() {
    const sweep = document.getElementById('beam-sweep');
    if (!sweep) return;
    sweep.classList.remove('active');
    void sweep.offsetWidth;
    sweep.classList.add('active');
  }

  /* Kinetic Number Counters on .kpi-value */
  function animateCounters(root) {
    if (!root || typeof requestAnimationFrame !== 'function') return;
    const els = root.querySelectorAll('.kpi-value');
    els.forEach(el => {
      if (el.querySelector('sub') || el.textContent.includes('=') || el.textContent.includes('(')) return;
      const raw = el.textContent.trim();
      const match = raw.match(/^([+\-]?)(\d+(?:\.\d+)?)(.*)$/);
      if (!match) return;

      const sign = match[1];
      const target = parseFloat(match[2]);
      const suffix = match[3] || '';
      const decimals = (match[2].split('.')[1] || '').length;
      const duration = 560;
      const start = performance.now();

      function frame(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        el.textContent = `${sign}${val.toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(frame);
        else el.textContent = raw;
      }
      requestAnimationFrame(frame);
    });
  }

  /* Tactile Specular Sheen Tracking on Cards */
  function attachCardMotion(root) {
    if (!root) return;
    root.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }

  window.LabMotion = {
    initCanvas,
    setAccent,
    triggerBeamSweep,
    animateCounters,
    attachCardMotion
  };
})();
