/* ==========================================================================
   Animated SVG Chart Engine (Zero External Dependencies, Tooltip + Draw-In)
   ========================================================================== */

(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createEl(tag, attrs = {}, text = null) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    if (text !== null) el.textContent = text;
    return el;
  }

  function showTooltip(evt, html) {
    const tip = document.getElementById('chart-tooltip');
    if (!tip) return;
    tip.innerHTML = html;
    tip.style.left = evt.clientX + 'px';
    tip.style.top = evt.clientY + 'px';
    tip.classList.add('visible');
    tip.setAttribute('aria-hidden', 'false');
  }

  function moveTooltip(evt) {
    const tip = document.getElementById('chart-tooltip');
    if (!tip) return;
    tip.style.left = evt.clientX + 'px';
    tip.style.top = evt.clientY + 'px';
  }

  function hideTooltip() {
    const tip = document.getElementById('chart-tooltip');
    if (!tip) return;
    tip.classList.remove('visible');
    tip.setAttribute('aria-hidden', 'true');
  }

  function fmtNum(n) {
    if (Math.abs(n) >= 100 || Number.isInteger(n)) return String(Math.round(n * 100) / 100);
    return Number(n.toFixed(2)).toString();
  }

  /* Smooth Catmull-Rom to Cubic Bezier SVG path */
  function buildPathD(pts, smooth) {
    if (!pts.length) return '';
    if (!smooth || pts.length < 3) {
      return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' ');
    }
    let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? i : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2 < pts.length ? i + 2 : i + 1];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
    }
    return d;
  }

  function attachZoomBtn(container, title, svg, leg) {
    if (!container || typeof document === 'undefined' || !document.createElement) return;
    const triggerZoom = e => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      if (window.PresentationApp && typeof window.PresentationApp.openChartZoom === 'function') {
        window.PresentationApp.openChartZoom(title || 'Chart', svg, leg);
      }
    };
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chart-zoom-btn';
    btn.title = 'ขยายกราฟเต็มจอ';
    btn.innerHTML = '🔍 Zoom';
    btn.addEventListener('click', triggerZoom);
    container.onclick = triggerZoom;
    container.appendChild(btn);
  }

  /* Vertical / Grouped Bar Chart */
  function renderBarChart(container, cfg) {
    if (!container) return;
    const width = cfg.width || 560;
    const height = cfg.height || 275;
    const pad = { top: 24, right: 18, bottom: 42, left: 54 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const categories = cfg.categories || [];
    const series = cfg.series || [];
    const allVals = series.flatMap(s => s.values);
    const yMin = cfg.yMin !== undefined ? cfg.yMin : 0;
    const yMax = cfg.yMax !== undefined ? cfg.yMax : Math.max(...allVals, 1) * 1.15;
    const ticks = cfg.yTicks || 5;

    const svg = createEl('svg', {
      viewBox: `0 0 ${width} ${height}`,
      class: 'chart-svg',
      role: 'img',
      'aria-label': cfg.title || 'Bar chart'
    });

    // Horizontal Grid & Y Axis Ticks
    for (let i = 0; i <= ticks; i++) {
      const val = yMin + ((yMax - yMin) * i) / ticks;
      const y = pad.top + plotH - (i / ticks) * plotH;
      svg.appendChild(createEl('line', {
        x1: pad.left, y1: y, x2: pad.left + plotW, y2: y, class: 'chart-grid-line'
      }));
      svg.appendChild(createEl('text', {
        x: pad.left - 7, y: y + 3.5, 'text-anchor': 'end', class: 'chart-axis-text'
      }, fmtNum(val)));
    }

    // Axes lines
    svg.appendChild(createEl('line', {
      x1: pad.left, y1: pad.top, x2: pad.left, y2: pad.top + plotH,
      stroke: 'var(--border-strong)', 'stroke-width': 1.2
    }));
    svg.appendChild(createEl('line', {
      x1: pad.left, y1: pad.top + plotH, x2: pad.left + plotW, y2: pad.top + plotH,
      stroke: 'var(--border-strong)', 'stroke-width': 1.2
    }));

    // Y Axis Label
    if (cfg.yLabel) {
      svg.appendChild(createEl('text', {
        x: 13, y: pad.top + plotH / 2,
        transform: `rotate(-90 13 ${pad.top + plotH / 2})`,
        'text-anchor': 'middle', class: 'chart-label-text'
      }, cfg.yLabel));
    }

    // X Axis Label
    if (cfg.xLabel) {
      svg.appendChild(createEl('text', {
        x: pad.left + plotW / 2, y: height - 4,
        'text-anchor': 'middle', class: 'chart-label-text'
      }, cfg.xLabel));
    }

    const groupW = plotW / Math.max(categories.length, 1);
    const innerPad = Math.min(groupW * 0.22, 18);
    const availW = groupW - innerPad * 2;
    const barW = Math.max(8, (availW - (series.length - 1) * 4) / Math.max(series.length, 1));

    categories.forEach((cat, ci) => {
      const gx = pad.left + ci * groupW + innerPad;
      series.forEach((s, si) => {
        const val = s.values[ci] ?? 0;
        const ratio = Math.max(0, (val - yMin) / (yMax - yMin || 1));
        const barH = Math.max(2, ratio * plotH);
        const bx = gx + si * (barW + 4);
        const by = pad.top + plotH - barH;
        const color = s.colors ? s.colors[ci] : (s.color || 'var(--accent)');

        const rect = createEl('rect', {
          x: bx, y: by, width: barW, height: barH,
          rx: 4, fill: color, class: 'chart-bar-rect',
          style: `animation-delay:${(ci * 50 + si * 40)}ms;cursor:pointer;`
        });

        const tipHtml = `<strong>${cat}</strong><br>${s.name}: <strong>${fmtNum(val)}${cfg.unit || ''}</strong>`;
        rect.addEventListener('mouseenter', e => showTooltip(e, tipHtml));
        rect.addEventListener('mousemove', moveTooltip);
        rect.addEventListener('mouseleave', hideTooltip);
        svg.appendChild(rect);

        if (cfg.showValues !== false) {
          svg.appendChild(createEl('text', {
            x: bx + barW / 2, y: by - 5,
            'text-anchor': 'middle', class: 'chart-axis-text',
            style: 'font-weight:600;fill:var(--text-primary);'
          }, fmtNum(val)));
        }
      });

      svg.appendChild(createEl('text', {
        x: pad.left + (ci + 0.5) * groupW,
        y: pad.top + plotH + 15,
        'text-anchor': 'middle', class: 'chart-axis-text'
      }, cat));
    });

    container.innerHTML = '';
    container.appendChild(svg);

    let leg = null;
    if (series.length > 1 || cfg.showLegend) {
      leg = document.createElement('div');
      leg.className = 'chart-legend';
      series.forEach(s => {
        leg.innerHTML += `<span class="legend-item"><span class="legend-swatch" style="background:${s.color || 'var(--accent)'}"></span>${s.name}</span>`;
      });
      container.appendChild(leg);
    }
    attachZoomBtn(container, cfg.title, svg, leg);
  }

  /* Multi-Series Line / Curve Chart */
  function renderLineChart(container, cfg) {
    if (!container) return;
    const width = cfg.width || 580;
    const height = cfg.height || 285;
    const pad = { top: 22, right: 22, bottom: 42, left: 54 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const series = cfg.series || [];
    const allX = series.flatMap(s => s.points.map(p => p.x));
    const allY = series.flatMap(s => s.points.map(p => p.y));

    const xMin = cfg.xMin !== undefined ? cfg.xMin : Math.min(...allX, 0);
    const xMax = cfg.xMax !== undefined ? cfg.xMax : Math.max(...allX, 1);
    const yMin = cfg.yMin !== undefined ? cfg.yMin : Math.min(...allY, 0);
    const yMax = cfg.yMax !== undefined ? cfg.yMax : Math.max(...allY, 1) * 1.08;

    const mapX = x => pad.left + ((x - xMin) / (xMax - xMin || 1)) * plotW;
    const mapY = y => pad.top + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH;

    const svg = createEl('svg', {
      viewBox: `0 0 ${width} ${height}`,
      class: 'chart-svg',
      role: 'img',
      'aria-label': cfg.title || 'Line chart'
    });

    // Optional shaded X-bands (e.g., H&D regions)
    if (cfg.bands && cfg.bands.length) {
      cfg.bands.forEach(b => {
        const bx1 = Math.max(pad.left, mapX(b.x1));
        const bx2 = Math.min(pad.left + plotW, mapX(b.x2));
        if (bx2 > bx1) {
          svg.appendChild(createEl('rect', {
            x: bx1, y: pad.top, width: bx2 - bx1, height: plotH,
            fill: b.color || 'rgba(56,189,248,0.12)', rx: 3
          }));
          if (b.label) {
            svg.appendChild(createEl('text', {
              x: (bx1 + bx2) / 2, y: pad.top + 13,
              'text-anchor': 'middle', class: 'chart-axis-text',
              style: 'font-weight:700;fill:var(--text-primary);'
            }, b.label));
          }
        }
      });
    }

    // Y Grid & Ticks
    const yTicks = cfg.yTicks || 5;
    for (let i = 0; i <= yTicks; i++) {
      const val = yMin + ((yMax - yMin) * i) / yTicks;
      const y = mapY(val);
      svg.appendChild(createEl('line', {
        x1: pad.left, y1: y, x2: pad.left + plotW, y2: y, class: 'chart-grid-line'
      }));
      svg.appendChild(createEl('text', {
        x: pad.left - 7, y: y + 3.5, 'text-anchor': 'end', class: 'chart-axis-text'
      }, fmtNum(val)));
    }

    // X Grid & Ticks
    const xTicks = cfg.xTicks || 5;
    for (let i = 0; i <= xTicks; i++) {
      const val = xMin + ((xMax - xMin) * i) / xTicks;
      const x = mapX(val);
      svg.appendChild(createEl('line', {
        x1: x, y1: pad.top, x2: x, y2: pad.top + plotH, class: 'chart-grid-line'
      }));
      svg.appendChild(createEl('text', {
        x: x, y: pad.top + plotH + 15, 'text-anchor': 'middle', class: 'chart-axis-text'
      }, fmtNum(val)));
    }

    // Axes borders
    svg.appendChild(createEl('line', {
      x1: pad.left, y1: pad.top, x2: pad.left, y2: pad.top + plotH,
      stroke: 'var(--border-strong)', 'stroke-width': 1.2
    }));
    svg.appendChild(createEl('line', {
      x1: pad.left, y1: pad.top + plotH, x2: pad.left + plotW, y2: pad.top + plotH,
      stroke: 'var(--border-strong)', 'stroke-width': 1.2
    }));

    // Axis titles
    if (cfg.yLabel) {
      svg.appendChild(createEl('text', {
        x: 13, y: pad.top + plotH / 2,
        transform: `rotate(-90 13 ${pad.top + plotH / 2})`,
        'text-anchor': 'middle', class: 'chart-label-text'
      }, cfg.yLabel));
    }
    if (cfg.xLabel) {
      svg.appendChild(createEl('text', {
        x: pad.left + plotW / 2, y: height - 4,
        'text-anchor': 'middle', class: 'chart-label-text'
      }, cfg.xLabel));
    }

    // Optional Horizontal Threshold Line (e.g., HVL 50%, CNR >= 2.5)
    if (cfg.hLine) {
      const hy = mapY(cfg.hLine.y);
      svg.appendChild(createEl('line', {
        x1: pad.left, y1: hy, x2: pad.left + plotW, y2: hy,
        stroke: cfg.hLine.color || '#f59e0b',
        'stroke-width': 1.5, 'stroke-dasharray': '6 4'
      }));
      if (cfg.hLine.label) {
        svg.appendChild(createEl('text', {
          x: pad.left + plotW - 4, y: hy - 5,
          'text-anchor': 'end', class: 'chart-axis-text',
          style: `fill:${cfg.hLine.color || '#f59e0b'};font-weight:700;`
        }, cfg.hLine.label));
      }
    }

    // Optional Vertical Cursor Line (Interactive Slider Indicator)
    if (cfg.vLine && cfg.vLine.x >= xMin && cfg.vLine.x <= xMax) {
      const vx = mapX(cfg.vLine.x);
      svg.appendChild(createEl('line', {
        x1: vx, y1: pad.top, x2: vx, y2: pad.top + plotH,
        stroke: cfg.vLine.color || 'var(--accent)',
        'stroke-width': 1.6, 'stroke-dasharray': '4 3'
      }));
      if (cfg.vLine.label) {
        svg.appendChild(createEl('text', {
          x: Math.min(vx + 5, pad.left + plotW - 45), y: pad.top + 13,
          class: 'chart-axis-text',
          style: `fill:${cfg.vLine.color || 'var(--accent)'};font-weight:700;`
        }, cfg.vLine.label));
      }
    }

    // Draw Area Gradients, Lines & Points
    const defs = createEl('defs');
    svg.appendChild(defs);
    const uid = Math.random().toString(36).slice(2, 8);
    const animatedPaths = [];

    series.forEach((s, si) => {
      const coords = s.points.map(p => ({ x: mapX(p.x), y: mapY(p.y), rawX: p.x, rawY: p.y }));
      const d = buildPathD(coords, cfg.smooth !== false);
      const color = s.color || 'var(--accent)';

      // Soft gradient area under curve
      if (coords.length >= 2 && cfg.areaFill !== false && (series.length <= 2 || s.area)) {
        const gradId = `cg-${uid}-${si}`;
        const lg = createEl('linearGradient', { id: gradId, x1: '0%', y1: '0%', x2: '0%', y2: '100%' });
        lg.appendChild(createEl('stop', { offset: '0%', 'stop-color': color, 'stop-opacity': series.length === 1 ? '0.26' : '0.14' }));
        lg.appendChild(createEl('stop', { offset: '100%', 'stop-color': color, 'stop-opacity': '0.0' }));
        defs.appendChild(lg);

        const baseY = mapY(Math.max(yMin, Math.min(yMax, 0)));
        const areaD = `${d} L ${coords[coords.length - 1].x.toFixed(2)} ${baseY.toFixed(2)} L ${coords[0].x.toFixed(2)} ${baseY.toFixed(2)} Z`;
        svg.appendChild(createEl('path', { d: areaD, fill: `url(#${gradId})`, stroke: 'none' }));
      }

      const path = createEl('path', {
        d, fill: 'none',
        stroke: color,
        'stroke-width': s.width || 3.0,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        class: 'chart-line-path',
        style: `filter:drop-shadow(0 0 6px ${color}55);`
      });
      if (s.dashed) path.setAttribute('stroke-dasharray', '6 4');
      svg.appendChild(path);
      if (!s.dashed && !cfg.noAnimate) animatedPaths.push({ path, delay: si * 110 });

      coords.forEach((c, pi) => {
        if (s.highlightIndex === pi) {
          svg.appendChild(createEl('circle', {
            cx: c.x, cy: c.y, r: 9,
            fill: 'none', stroke: color, 'stroke-width': 2.2,
            class: 'mg-pulse-ring'
          }));
        }
        const dot = createEl('circle', {
          cx: c.x, cy: c.y, r: s.highlightIndex === pi ? 6 : (cfg.pointRadius || 4.6),
          fill: color,
          stroke: 'var(--bg-base)', 'stroke-width': 1.6,
          class: 'chart-point',
          style: `color:${color}`
        });
        const tipHtml = `<strong>${s.name}</strong><br>${cfg.xTickUnit || 'x'}: ${fmtNum(c.rawX)}<br>${cfg.yTickUnit || 'y'}: <strong>${fmtNum(c.rawY)}</strong>`;
        dot.addEventListener('mouseenter', e => {
          dot.setAttribute('r', 7.2);
          showTooltip(e, tipHtml);
        });
        dot.addEventListener('mousemove', moveTooltip);
        dot.addEventListener('mouseleave', () => {
          dot.setAttribute('r', s.highlightIndex === pi ? 6 : (cfg.pointRadius || 4.6));
          hideTooltip();
        });
        svg.appendChild(dot);
      });
    });

    container.innerHTML = '';
    container.appendChild(svg);

    // Animate line draw-in after DOM insertion
    if (animatedPaths.length) {
      requestAnimationFrame(() => {
        animatedPaths.forEach(({ path, delay }) => {
          try {
            const len = path.getTotalLength();
            path.style.transition = 'none';
            path.style.strokeDasharray = `${len}`;
            path.style.strokeDashoffset = `${len}`;
            path.getBoundingClientRect();
            path.style.transition = `stroke-dashoffset 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`;
            path.style.strokeDashoffset = '0';
          } catch (_) {}
        });
      });
    }

    let leg = null;
    if (series.length > 0 && cfg.showLegend !== false) {
      leg = document.createElement('div');
      leg.className = 'chart-legend';
      series.forEach(s => {
        leg.innerHTML += `<span class="legend-item"><span class="legend-swatch" style="background:${s.color || 'var(--accent)'}"></span>${s.name}</span>`;
      });
      container.appendChild(leg);
    }
    attachZoomBtn(container, cfg.title, svg, leg);
  }

  window.LabCharts = { renderBarChart, renderLineChart };
})();
