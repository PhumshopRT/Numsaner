/* ==========================================================================
   Presentation Engine — Navigation, Motion, Timer, Grid, Theme & Shortcuts
   ========================================================================== */

(function () {
  const slides = window.LabSlides || [];
  const total = slides.length;
  let currentIndex = 0;
  let prevSection = null;

  const stage = document.getElementById('slide-stage');
  const progressBar = document.getElementById('progress-bar');
  const hudSectionLabel = document.getElementById('hud-section-label');
  const hudSlideTitle = document.getElementById('hud-slide-title');
  const counterCurrent = document.getElementById('counter-current');
  const counterTotal = document.getElementById('counter-total');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const jumpPills = document.querySelectorAll('.jump-pill');

  const overviewModal = document.getElementById('overview-modal');
  const overviewGrid = document.getElementById('overview-grid');
  const btnOverview = document.getElementById('btn-overview');
  const btnOverviewClose = document.getElementById('overview-close');
  const overviewBackdrop = document.getElementById('overview-backdrop');

  const chartZoomModal = document.getElementById('chart-zoom-modal');
  const chartZoomTitle = document.getElementById('chart-zoom-title');
  const chartZoomBody = document.getElementById('chart-zoom-body');
  const chartZoomClose = document.getElementById('chart-zoom-close');
  const chartZoomBackdrop = document.getElementById('chart-zoom-backdrop');

  const btnTheme = document.getElementById('btn-theme');
  const themeLabel = document.getElementById('theme-label');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  const accentHex = {
    cyan: '#38bdf8',
    amber: '#f59e0b',
    violet: '#a78bfa',
    emerald: '#34d399',
    blue: '#60a5fa',
    pearl: '#e2e8f0'
  };

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function fitSlide() {
    const inner = stage ? stage.querySelector('.slide-inner') : null;
    if (!inner) return;
    if ((window.innerWidth || 1280) <= 768) {
      inner.style.transform = '';
      return;
    }
    const availW = Math.max(320, (stage.clientWidth || window.innerWidth || 1280) - 24);
    const availH = Math.max(240, (stage.clientHeight || window.innerHeight || 720) - 8);
    inner.style.transform = 'none';
    const naturalW = inner.scrollWidth || 1320;
    const naturalH = inner.scrollHeight || 680;
    const rawScale = Math.min(availW / naturalW, availH / naturalH, 1.08);
    const scale = Number.isFinite(rawScale) ? Math.max(0.45, rawScale) : 1;
    inner.style.transform = `scale(${scale.toFixed(4)})`;
  }

  function renderSlide(index, direction = 'fade') {
    const previousSlide = slides[currentIndex];
    if (previousSlide && typeof previousSlide.unmount === 'function') {
      previousSlide.unmount();
    }

    const safeIdx = Math.max(0, Math.min(total - 1, index));
    currentIndex = safeIdx;
    const slide = slides[safeIdx];

    // Theme accent & progress
    const accent = slide.accent || 'cyan';
    document.documentElement.setAttribute('data-accent', accent);
    const pct = ((safeIdx + 1) / total) * 100;
    progressBar.style.width = `${pct.toFixed(2)}%`;

    if (window.LabMotion) {
      window.LabMotion.setAccent(accent);
      if (prevSection !== slide.section || direction !== 'fade') {
        window.LabMotion.triggerBeamSweep();
      }
    }
    prevSection = slide.section;

    // HUD updates
    hudSectionLabel.textContent = slide.sectionLabel || slide.section;
    hudSlideTitle.innerHTML = slide.title;
    counterCurrent.textContent = pad2(safeIdx + 1);
    counterTotal.textContent = pad2(total);

    btnPrev.disabled = safeIdx === 0;
    btnNext.disabled = safeIdx === total - 1;

    jumpPills.forEach(p => {
      p.classList.toggle('active', p.dataset.section === slide.section);
    });

    // Render slide frame with directional motion
    const animClass = direction === 'next' ? 'anim-next' : direction === 'prev' ? 'anim-prev' : 'anim-fade';
    stage.innerHTML = '';
    const frame = document.createElement('section');
    frame.className = `slide-frame ${animClass}`;
    frame.setAttribute('aria-label', `Slide ${safeIdx + 1}: ${slide.title}`);

    const inner = document.createElement('div');
    inner.className = 'slide-inner';
    inner.innerHTML = slide.render();

    frame.appendChild(inner);
    stage.appendChild(frame);

    if (typeof slide.mount === 'function') {
      slide.mount(inner);
    }

    if (window.LabMotion) {
      window.LabMotion.animateCounters(inner);
      window.LabMotion.attachCardMotion(inner);
    }

    fitSlide();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(fitSlide);
    }

    // Update URL hash & Overview highlight
    if (window.location.hash !== `#slide-${safeIdx + 1}`) {
      history.replaceState(null, '', `#slide-${safeIdx + 1}`);
    }
    updateOverviewHighlight();
  }

  function goTo(slideNumber) {
    const targetIdx = slideNumber - 1;
    if (targetIdx < 0 || targetIdx >= total) return;
    const dir = targetIdx > currentIndex ? 'next' : targetIdx < currentIndex ? 'prev' : 'fade';
    renderSlide(targetIdx, dir);
  }

  function nextSlide() {
    if (currentIndex < total - 1) renderSlide(currentIndex + 1, 'next');
  }

  function prevSlide() {
    if (currentIndex > 0) renderSlide(currentIndex - 1, 'prev');
  }

  /* Overview Grid */
  function buildOverview() {
    overviewGrid.innerHTML = slides.map((s, idx) => `
      <button type="button" class="ov-card" data-ov-slide="${idx + 1}" style="--ov-color:${accentHex[s.accent] || '#38bdf8'}">
        <div class="ov-meta">
          <span>Slide ${pad2(idx + 1)}</span>
          <span>${s.sectionLabel}</span>
        </div>
        <div class="ov-title">${s.title}</div>
      </button>
    `).join('');

    overviewGrid.querySelectorAll('.ov-card').forEach(btn => {
      btn.addEventListener('click', () => {
        closeOverview();
        goTo(Number(btn.dataset.ovSlide));
      });
    });
    updateOverviewHighlight();
  }

  function updateOverviewHighlight() {
    overviewGrid.querySelectorAll('.ov-card').forEach(card => {
      card.classList.toggle('current', Number(card.dataset.ovSlide) === currentIndex + 1);
    });
  }

  function openOverview() {
    overviewModal.classList.add('open');
    overviewModal.setAttribute('aria-hidden', 'false');
    updateOverviewHighlight();
  }

  function closeOverview() {
    overviewModal.classList.remove('open');
    overviewModal.setAttribute('aria-hidden', 'true');
  }

  function toggleOverview() {
    if (overviewModal.classList.contains('open')) closeOverview();
    else openOverview();
  }

  /* Chart Zoom Modal */
  function openChartZoom(title, svgEl, legendEl) {
    if (!chartZoomModal || !chartZoomBody) return;
    chartZoomTitle.textContent = title || 'Enlarged Chart';
    chartZoomBody.innerHTML = '';
    if (svgEl && typeof svgEl.cloneNode === 'function') {
      const clonedSvg = svgEl.cloneNode(true);
      clonedSvg.querySelectorAll('.chart-line-path').forEach(p => {
        p.style.transition = 'none';
        p.style.strokeDashoffset = '0';
      });
      chartZoomBody.appendChild(clonedSvg);
    }
    if (legendEl && typeof legendEl.cloneNode === 'function') {
      chartZoomBody.appendChild(legendEl.cloneNode(true));
    }
    chartZoomModal.classList.add('open');
    chartZoomModal.setAttribute('aria-hidden', 'false');
  }

  function closeChartZoom() {
    if (!chartZoomModal) return;
    chartZoomModal.classList.remove('open');
    chartZoomModal.setAttribute('aria-hidden', 'true');
  }

  /* Theme Toggle */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rt_pres_theme', theme);
    themeLabel.textContent = theme === 'dark' ? 'Light' : 'Dark';
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  /* Fullscreen */
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  /* 10-Minute Presentation Countdown Timer (5 × 2-min slots) */
  const timerWidget = document.getElementById('timer-widget');
  const timerDisplay = document.getElementById('timer-display');
  const timerSlotBadge = document.getElementById('timer-slot-badge');
  const timerToggle = document.getElementById('timer-toggle');
  const timerReset = document.getElementById('timer-reset');
  const timerPlayIcon = document.getElementById('timer-play-icon');

  let remainingSec = 600;
  let timerInterval = null;

  function updateTimerUI() {
    const m = Math.floor(remainingSec / 60);
    const s = remainingSec % 60;
    timerDisplay.textContent = `${pad2(m)}:${pad2(s)}`;

    const elapsed = 600 - remainingSec;
    const slotLabels = ['Slot A', 'Slot B', 'Slot C', 'Slot D', 'Slot E'];
    const slotIdx = Math.min(4, Math.floor(elapsed / 120));
    timerSlotBadge.textContent = remainingSec === 0 ? 'Done' : slotLabels[slotIdx];

    timerWidget.classList.toggle('warning', remainingSec > 0 && remainingSec <= 120);
    timerWidget.classList.toggle('expired', remainingSec === 0);
  }

  function toggleTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
    } else {
      if (remainingSec === 0) remainingSec = 600;
      timerPlayIcon.innerHTML = '<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>';
      timerInterval = setInterval(() => {
        if (remainingSec > 0) {
          remainingSec--;
          updateTimerUI();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          timerPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
        }
      }, 1000);
    }
  }

  function resetTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerPlayIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
    }
    remainingSec = 600;
    updateTimerUI();
  }

  /* Event Bindings */
  btnPrev.addEventListener('click', prevSlide);
  btnNext.addEventListener('click', nextSlide);
  jumpPills.forEach(p => {
    p.addEventListener('click', () => goTo(Number(p.dataset.slide)));
  });

  btnOverview.addEventListener('click', toggleOverview);
  btnOverviewClose.addEventListener('click', closeOverview);
  overviewBackdrop.addEventListener('click', closeOverview);
  if (chartZoomClose) chartZoomClose.addEventListener('click', closeChartZoom);
  if (chartZoomBackdrop) chartZoomBackdrop.addEventListener('click', closeChartZoom);
  btnTheme.addEventListener('click', toggleTheme);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  timerToggle.addEventListener('click', toggleTimer);
  timerReset.addEventListener('click', resetTimer);

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') e.target.blur();
      return;
    }

    if (e.key === 'Escape' && chartZoomModal && chartZoomModal.classList.contains('open')) {
      closeChartZoom();
      return;
    }
    if (e.key === 'Escape' && overviewModal.classList.contains('open')) {
      closeOverview();
      return;
    }
    if (e.key === 'g' || e.key === 'G') { e.preventDefault(); toggleOverview(); return; }
    if (e.key === 't' || e.key === 'T') { e.preventDefault(); toggleTheme(); return; }
    if (e.key === 'f' || e.key === 'F') { e.preventDefault(); toggleFullscreen(); return; }

    if (overviewModal.classList.contains('open') || (chartZoomModal && chartZoomModal.classList.contains('open'))) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevSlide();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(1);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total);
    }
  });

  // Touch swipe navigation
  let touchStartX = null;
  let touchStartY = null;
  stage.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (touchStartX === null || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  // Initialize
  window.PresentationApp = { goTo, nextSlide, prevSlide, toggleOverview, toggleTheme, openChartZoom, closeChartZoom, fitSlide };
  window.addEventListener('resize', fitSlide);
  if (document.addEventListener) {
    document.addEventListener('fullscreenchange', () => setTimeout(fitSlide, 60));
  }
  if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
    document.fonts.ready.then(fitSlide);
  }
  if (window.LabMotion) window.LabMotion.initCanvas();
  const savedTheme = localStorage.getItem('rt_pres_theme') || 'dark';
  applyTheme(savedTheme);
  buildOverview();
  updateTimerUI();

  const match = window.location.hash.match(/^#slide-(\d+)$/);
  const startSlide = match ? Math.max(1, Math.min(total, Number(match[1]))) : 1;
  renderSlide(startSlide - 1, 'fade');
})();
