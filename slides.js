/* ==========================================================================
   All 24 Presentation Slides — Builders, Charts & Interactive Simulators
   ========================================================================== */

(function () {
  const D = window.LAB_DATA;
  const C = window.LabCharts;

  function header(kicker, title, subtitle, pageLabel) {
    return `
      <header class="slide-header reveal" style="--d:0">
        <div>
          <div class="slide-kicker">${kicker}</div>
          <h1 class="slide-title">${title}</h1>
          ${subtitle ? `<p class="slide-subtitle">${subtitle}</p>` : ''}
        </div>
        <span class="page-tag">${pageLabel}</span>
      </header>
    `;
  }

  function qaCard(q, a, delay) {
    return `
      <div class="qa-card reveal" style="--d:${delay}">
        <div class="qa-q">${q}</div>
        <div class="qa-a">${a.replace(/\n/g, '<br>')}</div>
      </div>
    `;
  }

  const SLIDES = [
    /* ----------------------------------------------------------------------
       SLIDE 1: Cover & Group Organization (Page 1)
       ---------------------------------------------------------------------- */
    {
      id: 1,
      section: 'overview',
      sectionLabel: 'Overview',
      accent: 'cyan',
      title: 'Radiographic Image Formation & Quantitative Image Quality',
      render() {
        const teamColors = { cyan: '#38bdf8', amber: '#f59e0b', violet: '#a78bfa', emerald: '#34d399' };
        return `
          <div class="hero-banner reveal" style="--d:0">
            <div class="hero-split">
              <div>
                <div class="slide-kicker">${D.meta.course}</div>
                <h1 class="hero-title hero-title-kinetic">${D.meta.title}</h1>
                <p class="slide-subtitle" style="font-size:0.98rem;color:var(--text-secondary)">${D.meta.subtitleTh}</p>
                <div class="hero-meta">
                  <span class="meta-chip">📅 วันที่ ${D.meta.date}</span>
                  <span class="meta-chip">👥 ${D.meta.membersCount}</span>
                  <span class="meta-chip">⏱️ ${D.meta.duration}</span>
                  <span class="meta-chip">🎯 ${D.meta.totalScore}</span>
                  <span class="meta-chip" style="border-color:rgba(var(--accent-rgb),0.45);color:var(--accent)">🎤 ${D.meta.presentationNote}</span>
                </div>
              </div>
              <div class="hero-motion-box">
                <svg viewBox="0 0 280 142" width="100%" role="img" aria-label="Animated X-Ray Beam Attenuation Motion Graphic">
                  <text x="8" y="13" fill="#94a3b8" font-size="9" font-family="monospace">X-RAY TUBE → TISSUE → RECEPTOR</text>
                  <!-- X-Ray Source -->
                  <rect x="8" y="34" width="26" height="78" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
                  <circle cx="21" cy="73" r="5" fill="#38bdf8"/>
                  <circle cx="21" cy="73" r="7" fill="none" stroke="#38bdf8" stroke-width="1.4" class="mg-pulse-ring"/>
                  <!-- Tissue Layers -->
                  <rect x="108" y="28" width="52" height="24" rx="4" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.2"/>
                  <text x="134" y="43" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-family="monospace">FAT μ=0.15</text>
                  <rect x="108" y="59" width="52" height="24" rx="4" fill="rgba(244,63,94,0.16)" stroke="#fb7185" stroke-width="1.2"/>
                  <text x="134" y="74" text-anchor="middle" fill="#cbd5e1" font-size="8.5" font-family="monospace">SOFT 0.20</text>
                  <rect x="108" y="90" width="52" height="24" rx="4" fill="rgba(163,230,53,0.18)" stroke="#84cc16" stroke-width="1.4"/>
                  <text x="134" y="105" text-anchor="middle" fill="#e2e8f0" font-size="8.5" font-family="monospace">BONE 0.50</text>
                  <!-- Receptor -->
                  <rect x="234" y="26" width="12" height="92" rx="3" fill="rgba(167,139,250,0.28)" stroke="#a78bfa" stroke-width="1.5"/>
                  <text x="252" y="42" fill="#38bdf8" font-size="8" font-family="monospace">47%</text>
                  <text x="252" y="74" fill="#fb7185" font-size="8" font-family="monospace">37%</text>
                  <text x="252" y="105" fill="#a3e635" font-size="8" font-family="monospace">8%</text>
                  <!-- Photon Beams -->
                  <line x1="36" y1="40" x2="232" y2="40" stroke="rgba(56,189,248,0.25)" stroke-dasharray="4 3"/>
                  <line x1="36" y1="71" x2="232" y2="71" stroke="rgba(251,113,133,0.25)" stroke-dasharray="4 3"/>
                  <line x1="36" y1="102" x2="232" y2="102" stroke="rgba(163,230,53,0.25)" stroke-dasharray="4 3"/>
                  <!-- Traveling Photons -->
                  <circle cx="42" cy="40" r="3.2" fill="#38bdf8" class="mg-photon-1"/>
                  <circle cx="42" cy="40" r="2.6" fill="#22d3ee" class="mg-photon-3"/>
                  <circle cx="42" cy="71" r="3" fill="#fb7185" class="mg-photon-2"/>
                  <circle cx="42" cy="102" r="3" fill="#a3e635" class="mg-photon-absorb"/>
                  <text x="140" y="133" text-anchor="middle" fill="#94a3b8" font-size="8" font-family="monospace">x = 5 cm · Differential Attenuation</text>
                </svg>
              </div>
            </div>
          </div>

          <div class="card reveal" style="--d:1;margin-bottom:12px;">
            <div class="card-title"><span>Learning Outcomes</span><span class="badge">Object &amp; Image Quality</span></div>
            <p style="margin:0;font-size:0.86rem;line-height:1.55;color:var(--text-secondary)">${D.meta.learningOutcomes}</p>
          </div>

          <div class="grid-4 reveal" style="--d:2;margin-bottom:12px;">
            ${D.teams.map(t => `
              <div class="card" style="border-top:3px solid ${teamColors[t.accent]};cursor:pointer;" data-jump-slide="${t.slide}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong style="font-family:var(--font-display);font-size:1rem;color:${teamColors[t.accent]}">Team ${t.id}</strong>
                  <span class="badge">${t.members} คน</span>
                </div>
                <div style="font-size:0.84rem;font-weight:600;color:var(--text-primary)">${t.topic}</div>
                <div style="font-size:0.72rem;color:var(--text-muted);margin-top:4px;">คลิกเพื่อเปิดสไลด์ Team ${t.id} →</div>
              </div>
            `).join('')}
          </div>

          <div class="card reveal" style="--d:3">
            <div class="card-title"><span>Lab Timeline (180 Minutes)</span><span class="badge">7 Stages</span></div>
            <div class="timeline-bar">
              ${D.timeline.map(st => `
                <div class="timeline-step">
                  <div class="timeline-min">${st.min} min</div>
                  <div class="timeline-act">${st.activity}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      },
      mount(root) {
        root.querySelectorAll('[data-jump-slide]').forEach(el => {
          el.addEventListener('click', () => window.PresentationApp.goTo(Number(el.dataset.jumpSlide)));
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 2: Member Record & Instructions (Page 2)
       ---------------------------------------------------------------------- */
    {
      id: 2,
      section: 'overview',
      sectionLabel: 'Members',
      accent: 'cyan',
      title: 'Member Record & Instructions',
      render() {
        const badgeClass = { A: '', B: 'badge-amber', C: 'badge-violet', D: 'badge-green' };
        return `
          ${header('Overview · Roster', 'Member Record &amp; Instructions', 'รายชื่อสมาชิกทั้งหมด 15 คน แบ่งความรับผิดชอบออกเป็น 4 ทีม (Team A–D)', 'PDF Page 2')}
          <div class="grid-asymmetric-wide">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>รายชื่อสมาชิกทั้ง 15 คน</span><span class="badge">4 Teams</span></div>
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead>
                    <tr><th>No.</th><th>Student ID</th><th>Name–Surname</th><th>Team</th></tr>
                  </thead>
                  <tbody>
                    ${D.students.map(s => `
                      <tr>
                        <td class="num" style="text-align:left">${s.no}</td>
                        <td style="font-family:var(--font-mono)">${s.id}</td>
                        <td>${s.name}</td>
                        <td><span class="badge ${badgeClass[s.team] || ''}">Team ${s.team}</span></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card card-accent reveal" style="--d:2">
                <div class="card-title"><span>สัดส่วนสมาชิกแต่ละทีม</span><span class="badge">15 Members</span></div>
                <div class="kpi-row">
                  <div class="kpi-box"><div class="kpi-label">Team A</div><div class="kpi-value">4 คน</div><div class="kpi-sub">Attenuation</div></div>
                  <div class="kpi-box"><div class="kpi-label">Team B</div><div class="kpi-value">4 คน</div><div class="kpi-sub">Contrast</div></div>
                  <div class="kpi-box"><div class="kpi-label">Team C</div><div class="kpi-value">4 คน</div><div class="kpi-sub">H&amp;D Curve</div></div>
                  <div class="kpi-box"><div class="kpi-label">Team D</div><div class="kpi-value">3 คน</div><div class="kpi-sub">Noise / CNR</div></div>
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>Instructions &amp; ข้อกำหนดใบงาน</span><span class="badge badge-amber">Guidelines</span></div>
                <p style="margin:0 0 10px;font-size:0.86rem;line-height:1.6;color:var(--text-secondary)">${D.meta.instructions}</p>
                <div class="qa-card">
                  <div class="qa-q">แนวทางการแลกเปลี่ยนความรู้ (Peer Teaching)</div>
                  <div class="qa-a">ทุกทีมแบ่งหน้าที่คำนวณ สร้างกราฟ แปลผล และอธิบายทางคลินิก จากนั้นนำผลมาแลกเปลี่ยนกันเพื่อทำ <strong>Part E (Integrated Cases)</strong> ร่วมกันทั้งกลุ่ม</div>
                </div>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 3: Team A | A1 Effective Atomic Number (Page 3)
       ---------------------------------------------------------------------- */
    {
      id: 3,
      section: 'team-a',
      sectionLabel: 'Team A · A1',
      accent: 'cyan',
      title: 'Team A | A1 Effective Atomic Number (Zeff)',
      render() {
        return `
          ${header('Team A · Interaction & Attenuation', 'A1 Effective Atomic Number (Z<sub>eff</sub>)', 'คำนวณเลขอะตอมประสิทธิผลของสารประกอบทางรังสี 5 ชนิด', 'PDF Page 3')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">Z<sub>eff</sub> = (Σ f<sub>i</sub> Z<sub>i</sub><sup>2.94</sup>)<sup>1/2.94</sup></span>
            <span class="formula-pill">f<sub>i</sub> = n<sub>i</sub> Z<sub>i</sub> / Σ n<sub>j</sub> Z<sub>j</sub></span>
            <span style="font-size:0.78rem;color:var(--text-muted)">f<sub>i</sub> = สัดส่วนจำนวนอิเล็กตรอน, n<sub>i</sub> = จำนวนอะตอม (แบบจำลองประมาณค่า)</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>Atomic Number Reference (Z)</span><span class="badge">10 Elements</span></div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">
                  ${D.teamA.elements.map(e => `<span class="meta-chip" style="padding:3px 9px;font-family:var(--font-mono);font-size:0.75rem;"><strong>${e.sym}</strong> = ${e.z}</span>`).join('')}
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>ผลการคำนวณ Effective Atomic Number</span><span class="badge">5 Materials</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>#</th><th>Material</th><th>Formula</th><th class="num">Total e⁻</th><th class="num">Z<sub>eff</sub></th><th class="num">Rank</th></tr></thead>
                    <tbody>
                      ${D.teamA.materialsZeff.map(m => `
                        <tr class="${m.rank <= 2 ? 'row-highlight' : ''}">
                          <td>${m.index}</td>
                          <td>${m.name}</td>
                          <td style="font-family:var(--font-mono)">${m.formula}</td>
                          <td class="num">${m.totalElectrons}</td>
                          <td class="num"><strong>${m.zeff.toFixed(2)}</strong></td>
                          <td class="num">#${m.rank}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>Bar Chart เปรียบเทียบค่า Z<sub>eff</sub></span><span class="badge">Interactive</span></div>
                <div class="chart-box" id="chart-a1-zeff"></div>
              </div>

              <div class="card reveal" style="--d:4">
                <div class="card-title"><span>ตัวอย่างการแสดงวิธีคำนวณ (2 ตัวอย่าง)</span></div>
                <div class="qa-list">
                  ${D.teamA.workedExamples.map(w => `
                    <div class="qa-card">
                      <div class="qa-q">${w.title}</div>
                      <div class="qa-a" style="font-family:var(--font-mono);font-size:0.74rem;">
                        ${w.ntotal}<br>${w.fractions}<br><strong>${w.zeffCalc}</strong>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderBarChart(root.querySelector('#chart-a1-zeff'), {
          title: 'Effective Atomic Number Comparison',
          width: 580,
          height: 295,
          categories: D.teamA.materialsZeff.map(m => `${m.index}. ${m.formula}`),
          yLabel: 'Effective atomic number (Zeff)',
          xLabel: 'Material index (1–5)',
          yMax: 52,
          series: [{
            name: 'Zeff',
            color: '#38bdf8',
            colors: ['#64748b', '#38bdf8', '#0ea5e9', '#22d3ee', '#0284c7'],
            values: D.teamA.materialsZeff.map(m => m.zeff)
          }]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 4: Team A | Photoelectric, AgBr & BaSO4 Discussion (Page 4)
       ---------------------------------------------------------------------- */
    {
      id: 4,
      section: 'team-a',
      sectionLabel: 'Team A · Physics',
      accent: 'cyan',
      title: 'Photoelectric Absorption, AgBr & BaSO₄',
      render() {
        const icons = [
          `<svg viewBox="0 0 72 42" width="62" height="36"><circle cx="34" cy="21" r="6" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.8"/><circle cx="34" cy="21" r="14" fill="none" stroke="#94a3b8" stroke-dasharray="3 2"/><circle cx="24" cy="21" r="2.8" fill="#34d399" class="mg-electron"/><path d="M4 13 L26 20" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/></svg>`,
          `<svg viewBox="0 0 72 42" width="62" height="36"><rect x="6" y="8" width="60" height="26" rx="5" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="1.6"/><circle cx="22" cy="21" r="4" fill="#cbd5e1"/><circle cx="36" cy="21" r="4.5" fill="#f8fafc"/><circle cx="36" cy="21" r="5" fill="none" stroke="#a78bfa" stroke-width="1.5" class="mg-pulse-ring"/><circle cx="50" cy="21" r="4" fill="#cbd5e1"/></svg>`,
          `<svg viewBox="0 0 72 42" width="62" height="36"><path d="M16 10 Q36 4 58 10 L54 32 Q36 38 20 32 Z" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="1.8"/><circle cx="8" cy="21" r="2.5" fill="#fbbf24" class="mg-photon-absorb"/><text x="37" y="24" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-family="monospace" font-weight="700">BaSO4</text></svg>`
        ];
        return `
          ${header('Team A · Clinical Mechanism', 'อภิปราย Photoelectric Absorption, AgBr และ BaSO₄', 'เชื่อมโยงค่า Zeff สูงกับการสร้างความต่างของภาพรังสี การรับภาพบนฟิล์ม และสารทึบรังสี', 'PDF Page 4')}
          <div class="grid-3">
            ${D.teamA.page4Discussion.map((item, idx) => `
              <div class="card card-accent reveal" style="--d:${idx + 1};display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span class="badge">${item.tag}</span>
                  ${icons[idx]}
                </div>
                <h3 style="margin:0;font-family:var(--font-display);font-size:1.08rem;color:var(--text-primary)">${item.title}</h3>
                <p style="margin:0;font-size:0.86rem;line-height:1.68;color:var(--text-secondary)">${item.body}</p>
              </div>
            `).join('')}
          </div>

          <div class="card reveal" style="--d:4;margin-top:14px;">
            <div class="card-title"><span>สรุปความเชื่อมโยงทางฟิสิกส์รังสี (Z<sub>eff</sub> Takeaway)</span><span class="badge">Clinical Link</span></div>
            <div class="kpi-row">
              <div class="kpi-box"><div class="kpi-label">Soft Tissue / Water</div><div class="kpi-value">Z<sub>eff</sub> = 7.42</div><div class="kpi-sub">ดูดกลืนรังสีต่ำ (ทะลุผ่านมาก)</div></div>
              <div class="kpi-box"><div class="kpi-label">Calcium / Bone Proxy</div><div class="kpi-value">Z<sub>eff</sub> = 15.08</div><div class="kpi-sub">เกิด Photoelectric มากกว่าเนื้อเยื่ออ่อน</div></div>
              <div class="kpi-box"><div class="kpi-label">AgBr (Film Emulsion)</div><div class="kpi-value">Z<sub>eff</sub> = 42.67</div><div class="kpi-sub">ดูดกลืนโฟตอนดี เกิด Latent image</div></div>
              <div class="kpi-box"><div class="kpi-label">BaSO₄ (Contrast Media)</div><div class="kpi-value">Z<sub>eff</sub> = 45.51</div><div class="kpi-sub">ทึบรังสีสูงสุด ใช้แยกขอบเขตอวัยวะ</div></div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 5: Team A | A2 Attenuation & Transmission + Interactive Slider (Page 5)
       ---------------------------------------------------------------------- */
    {
      id: 5,
      section: 'team-a',
      sectionLabel: 'Team A · A2',
      accent: 'cyan',
      title: 'Team A | A2 Attenuation & Transmission',
      render() {
        return `
          ${header('Team A · Exponential Decay', 'A2 Attenuation &amp; Transmission', 'I₀ = 1,000 units | μ (cm⁻¹): Fat = 0.15, Soft tissue = 0.20, Bone = 0.50 (ลำรังสีพลังงานเดียว)', 'PDF Page 5')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">I = I₀ exp(−μx)</span>
            <span class="formula-pill">%T = 100 I / I₀</span>
            <span class="formula-pill">μ = ln(I₀ / I) / x</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>ตารางค่าความเข้มรังสี (I) และ %Transmission</span><span class="badge">x = 0–10 cm</span></div>
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead>
                    <tr>
                      <th>x (cm)</th><th class="num">I fat</th><th class="num">I soft</th><th class="num">I bone</th>
                      <th class="num">%T fat</th><th class="num">%T soft</th><th class="num">%T bone</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${D.teamA.attenuationTable.map(r => `
                      <tr>
                        <td><strong>${r.x}</strong></td>
                        <td class="num">${r.iFat}</td><td class="num">${r.iSoft}</td><td class="num">${r.iBone}</td>
                        <td class="num">${r.tFat}</td><td class="num">${r.tSoft}</td><td class="num">${r.tBone}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <p style="margin:8px 0 0;font-size:0.79rem;line-height:1.5;color:var(--text-secondary)">
                <strong>สรุปผล:</strong> ค่าการส่งผ่านรังสีลดลงเมื่อความหนาเพิ่มขึ้น โดย <strong>Bone</strong> มีค่าการส่งผ่านต่ำสุด รองลงมาคือ Soft tissue และ Fat เพราะ Bone มีค่า μ สูงที่สุด (0.50 cm⁻¹)
              </p>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>Transmission vs Thickness</span><span class="badge">3 Materials</span></div>
              <div class="chart-box" id="chart-a2-trans"></div>
              <div class="sim-panel">
                <div class="sim-header">
                  <span>Interactive Thickness Probe (x): <strong id="a2-x-val" style="color:var(--accent)">5.0 cm</strong></span>
                  <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted)">I₀ = 1000</span>
                </div>
                <input id="a2-x-slider" class="range-slider" type="range" min="0" max="10" step="0.5" value="5" />
                <div class="kpi-row" style="margin-top:8px;" id="a2-live-kpi"></div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        const chartEl = root.querySelector('#chart-a2-trans');
        const slider = root.querySelector('#a2-x-slider');
        const xVal = root.querySelector('#a2-x-val');
        const kpiEl = root.querySelector('#a2-live-kpi');

        const draw = (cursorX, animate) => {
          C.renderLineChart(chartEl, {
            title: 'Transmission (%) vs Thickness',
            width: 600,
            height: 310,
            xLabel: 'Thickness (cm)',
            yLabel: 'Transmission (%)',
            xTickUnit: 'x (cm)',
            yTickUnit: '%T',
            xMin: 0, xMax: 10, yMin: 0, yMax: 105,
            noAnimate: !animate,
            vLine: { x: cursorX, label: `x=${cursorX} cm`, color: '#38bdf8' },
            series: [
              { name: '%T fat (μ=0.15)', color: '#38bdf8', points: D.teamA.attenuationTable.map(r => ({ x: r.x, y: r.tFat })) },
              { name: '%T soft (μ=0.20)', color: '#f43f5e', points: D.teamA.attenuationTable.map(r => ({ x: r.x, y: r.tSoft })) },
              { name: '%T bone (μ=0.50)', color: '#84cc16', points: D.teamA.attenuationTable.map(r => ({ x: r.x, y: r.tBone })) }
            ]
          });
        };

        const updateSim = (animate = false) => {
          const x = parseFloat(slider.value);
          xVal.textContent = `${x.toFixed(1)} cm`;
          const calc = mu => {
            const t = 100 * Math.exp(-mu * x);
            return { i: (10 * t).toFixed(1), t: t.toFixed(2) };
          };
          const f = calc(0.15), s = calc(0.20), b = calc(0.50);
          kpiEl.innerHTML = `
            <div class="kpi-box"><div class="kpi-label">Fat (μ=0.15)</div><div class="kpi-value" style="font-size:0.95rem">${f.t}%</div><div class="kpi-sub">I = ${f.i}</div></div>
            <div class="kpi-box"><div class="kpi-label">Soft (μ=0.20)</div><div class="kpi-value" style="font-size:0.95rem;color:#fb7185">${s.t}%</div><div class="kpi-sub">I = ${s.i}</div></div>
            <div class="kpi-box"><div class="kpi-label">Bone (μ=0.50)</div><div class="kpi-value" style="font-size:0.95rem;color:#a3e635">${b.t}%</div><div class="kpi-sub">I = ${b.i}</div></div>
          `;
          draw(x, animate);
        };

        updateSim(true);
        slider.addEventListener('input', () => updateSim(false));
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 6: Team A | A2 Linearization ln(I/I0) vs Thickness (Page 6)
       ---------------------------------------------------------------------- */
    {
      id: 6,
      section: 'team-a',
      sectionLabel: 'Team A · Linear',
      accent: 'cyan',
      title: 'Linearization: ln(I / I₀) vs Thickness',
      render() {
        return `
          ${header('Team A · Slope Verification', 'ln(I / I₀) vs Thickness &amp; เปรียบเทียบค่า μ', 'แปลงสมการ exponential attenuation เป็นเส้นตรง y = −μx เพื่อหาค่าความชันและตรวจสอบทฤษฎี', 'PDF Page 6')}
          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:1">
                <div class="card-title"><span>เปรียบเทียบ Slope กับค่า μ ที่กำหนด</span><span class="badge badge-green">R² = 1.00</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Material</th><th class="num">Slope</th><th class="num">Given μ</th><th class="num">Estimated μ</th><th class="num">R²</th></tr></thead>
                    <tbody>
                      ${D.teamA.muComparison.map(r => `
                        <tr>
                          <td><strong>${r.material}</strong></td>
                          <td class="num">${r.slope}</td>
                          <td class="num">${r.givenMu}</td>
                          <td class="num"><strong>${r.estimatedMu}</strong></td>
                          <td class="num">${r.r2}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>ตารางข้อมูล ln(I / I₀) ที่ความหนา 0–10 cm</span></div>
                <div class="table-wrap">
                  <table class="data-table compact">
                    <thead><tr><th>x (cm)</th><th class="num">Fat</th><th class="num">Soft tissue</th><th class="num">Bone</th></tr></thead>
                    <tbody>
                      ${D.teamA.linearizationTable.map(r => `
                        <tr><td>${r.x}</td><td class="num">${r.lnFat.toFixed(2)}</td><td class="num">${r.lnSoft.toFixed(2)}</td><td class="num">${r.lnBone.toFixed(2)}</td></tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>กราฟเส้นตรง ln(I / I₀) vs Thickness</span><span class="badge">Linear Regression</span></div>
                <div class="chart-box" id="chart-a2-ln"></div>
              </div>
              <div class="card card-accent reveal" style="--d:3">
                <div class="card-title"><span>สรุปผลการเปรียบเทียบค่า μ</span></div>
                <p style="margin:0;font-size:0.84rem;line-height:1.6;color:var(--text-secondary)">
                  ข้อมูลทั้งสามวัสดุมีลักษณะเป็นเส้นตรง (R² = 1) โดย <strong>Bone</strong> มีความชันมากที่สุด (slope = −0.50) รองลงมาคือ Soft tissue (−0.20) และ Fat (−0.15) ค่า μ ที่ประมาณได้จากความชันของกราฟตรงกับค่าที่กำหนดในโจทย์ทุกประการ สอดคล้องกับทฤษฎีการลดทอนรังสี
                </p>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderLineChart(root.querySelector('#chart-a2-ln'), {
          title: 'ln(I/I0) vs Thickness',
          width: 600,
          height: 315,
          xLabel: 'Thickness (cm)',
          yLabel: 'ln(I / I₀)',
          xTickUnit: 'x (cm)',
          yTickUnit: 'ln(I/I₀)',
          smooth: false,
          xMin: 0, xMax: 10, yMin: -5.2, yMax: 0.2,
          series: [
            { name: 'Fat (y = −0.15x)', color: '#38bdf8', points: D.teamA.linearizationTable.map(r => ({ x: r.x, y: r.lnFat })) },
            { name: 'Soft tissue (y = −0.20x)', color: '#f43f5e', points: D.teamA.linearizationTable.map(r => ({ x: r.x, y: r.lnSoft })) },
            { name: 'Bone (y = −0.50x)', color: '#84cc16', points: D.teamA.linearizationTable.map(r => ({ x: r.x, y: r.lnBone })) }
          ]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 7: Team A | A3 Half-Value Layer & Big HVL Charts (Page 7)
       ---------------------------------------------------------------------- */
    {
      id: 7,
      section: 'team-a',
      sectionLabel: 'Team A · A3 HVL',
      accent: 'cyan',
      title: 'Team A | A3 Half-Value Layer (HVL)',
      render() {
        return `
          ${header('Team A · Beam Quality', 'A3 Half-Value Layer (HVL)', 'ความหนาวัสดุที่ลดความเข้มรังสีลงเหลือ 50% — อ่านจากกราฟ A2 และคำนวณจากสมการ', 'PDF Page 7')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">HVL = ln(2) / μ</span>
            <span class="formula-pill">I = I₀ (0.5)ⁿ</span>
            <span style="font-size:0.78rem;color:var(--text-muted)">Fat: ln(2)/0.15 = 4.62 cm · Soft: 3.47 cm · Bone: 1.39 cm</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>Calculated vs Graphical HVL (50% Transmission)</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Material</th><th class="num">μ (cm⁻¹)</th><th class="num">Calculated HVL</th><th class="num">Graphical HVL</th></tr></thead>
                    <tbody>
                      ${D.teamA.hvlTable.map(r => `
                        <tr><td><strong>${r.material}</strong></td><td class="num">${r.mu.toFixed(2)}</td><td class="num">${r.calcHvl.toFixed(2)} cm</td><td class="num">${r.graphHvl.toFixed(2)} cm</td></tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
                <p style="margin:8px 0 0;font-size:0.77rem;color:var(--text-secondary);line-height:1.45;">
                  ค่า Graphical HVL ได้จากการอ่านกราฟ A2 ที่ transmission = 50% ซึ่งตรงกับค่าที่คำนวณจากสมการ เนื่องจากเป็น attenuation แบบ exponential
                </p>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>Multiple HVLs (n = 0 → 5)</span><span class="badge">Exponential Halving</span></div>
                <div class="table-wrap">
                  <table class="data-table compact">
                    <thead><tr><th>HVLs (n)</th><th class="num">Intensity (units)</th><th class="num">Transmission (%)</th><th>Decay Visual</th></tr></thead>
                    <tbody>
                      ${D.teamA.multipleHvls.map((r, idx) => `
                        <tr>
                          <td><strong>${r.n}</strong></td>
                          <td class="num">${r.intensity}</td>
                          <td class="num">${r.transmission}%</td>
                          <td style="width:36%;">
                            <div style="height:8px;border-radius:99px;background:rgba(148,163,184,0.18);overflow:hidden;">
                              <div class="mg-decay-bar" style="height:100%;width:${r.transmission}%;background:var(--accent);animation-delay:${idx * 90 + 180}ms;"></div>
                            </div>
                          </td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>เปรียบเทียบ HVL ของ Fat, Soft tissue และ Bone</span><span class="badge">HVL (cm)</span></div>
                <div class="chart-box" id="chart-a3-hvl-bar"></div>
              </div>
              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>Exponential Decay Across Multiple HVLs (n = 0–5)</span><span class="badge">50% per HVL</span></div>
                <div class="chart-box" id="chart-a3-decay"></div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderBarChart(root.querySelector('#chart-a3-hvl-bar'), {
          title: 'HVL Comparison by Material (cm)',
          width: 600,
          height: 195,
          categories: D.teamA.hvlTable.map(r => r.material),
          yLabel: 'HVL (cm)',
          unit: ' cm',
          yMax: 5.5,
          series: [{
            name: 'HVL (cm)',
            color: '#38bdf8',
            colors: ['#38bdf8', '#fb7185', '#84cc16'],
            values: D.teamA.hvlTable.map(r => r.calcHvl)
          }]
        });
        C.renderLineChart(root.querySelector('#chart-a3-decay'), {
          title: 'Transmission (%) vs Number of HVLs',
          width: 600,
          height: 205,
          xLabel: 'Number of HVLs (n)',
          yLabel: 'Transmission (%)',
          xTickUnit: 'n HVL',
          yTickUnit: '%T',
          xMin: 0, xMax: 5, yMin: 0, yMax: 108,
          showLegend: false,
          hLine: { y: 50, label: '1 HVL = 50%', color: '#f59e0b' },
          series: [{
            name: 'Transmission (%)',
            color: '#22d3ee',
            points: D.teamA.multipleHvls.map(r => ({ x: r.n, y: r.transmission }))
          }]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 8: Team B | B1-B2 Subject Contrast & Effect of kVp (Page 8)
       ---------------------------------------------------------------------- */
    {
      id: 8,
      section: 'team-b',
      sectionLabel: 'Team B · B1–B2',
      accent: 'amber',
      title: 'Team B | B1–B2 Subject Contrast & Effect of kVp',
      render() {
        return `
          ${header('Team B · Subject Contrast', 'B1 Subject Contrast &amp; B2 Effect of kVp', 'I₀ = 1,000 units, x = 5 cm — เปรียบเทียบความแตกต่างสัมพัทธ์ของสัญญาณก่อนพิจารณา noise', 'PDF Page 8')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">Cs (%) = 100 |I₁ − I₂| / I<sub>high</sub></span>
            <span style="font-size:0.78rem;color:var(--text-muted)">Air–Bone ให้ Subject contrast สูงสุด (91.75%) ขณะที่ Fat–Soft tissue ต่ำสุด (22.12%)</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>B1: Transmitted Intensity (x = 5 cm) &amp; Material Pairs</span></div>
                <div class="grid-2" style="gap:10px;">
                  <div class="table-wrap">
                    <table class="data-table compact">
                      <thead><tr><th>Material</th><th class="num">μ</th><th class="num">I</th></tr></thead>
                      <tbody>
                        ${D.teamB.materials5cm.map(m => `<tr><td>${m.material}</td><td class="num">${m.mu}</td><td class="num">${m.intensity.toFixed(2)}</td></tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                  <div class="table-wrap">
                    <table class="data-table compact">
                      <thead><tr><th>Pair</th><th class="num">ΔI</th><th class="num">Cs (%)</th><th class="num">Rank</th></tr></thead>
                      <tbody>
                        ${D.teamB.pairs.map(p => `<tr class="${p.rank === 1 ? 'row-highlight' : ''}"><td>${p.pair}</td><td class="num">${p.diff.toFixed(2)}</td><td class="num"><strong>${p.contrast}%</strong></td><td class="num">#${p.rank}</td></tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>B2: Effect of kVp (50 → 100 kVp)</span><span class="badge badge-amber">Inverse Trend</span></div>
                <div class="table-wrap">
                  <table class="data-table compact">
                    <thead><tr><th>kVp</th><th class="num">Soft tissue I</th><th class="num">Bone I</th><th>Calculation</th><th class="num">Contrast</th></tr></thead>
                    <tbody>
                      ${D.teamB.kvpEffect.map(r => `
                        <tr>
                          <td><strong>${r.kvp}</strong></td>
                          <td class="num">${r.soft}</td>
                          <td class="num">${r.bone}</td>
                          <td style="font-family:var(--font-mono);font-size:0.71rem;">100 |${r.soft}−${r.bone}| / ${r.soft}</td>
                          <td class="num"><strong>${r.contrast}%</strong></td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>Effect of kVp on Subject Contrast (%)</span><span class="badge badge-amber">50–100 kVp</span></div>
              <div class="chart-box" id="chart-b2-kvp"></div>
              <div class="qa-card" style="margin-top:10px;">
                <div class="qa-q">ข้อสังเกตเชิงปริมาณ</div>
                <div class="qa-a">เมื่อเพิ่ม kVp จาก 50 เป็น 100 kVp ค่า Subject contrast ลดลงแบบเชิงเส้นจาก <strong>80% → 30%</strong> (ลดลง 10% ทุกๆ การเพิ่ม 10 kVp) เนื่องจากความสามารถในการทะลุผ่านของรังสีเพิ่มขึ้นในทั้ง Soft tissue และ Bone</div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderLineChart(root.querySelector('#chart-b2-kvp'), {
          title: 'Effect of kVp on Subject Contrast (%)',
          width: 600,
          height: 335,
          xLabel: 'Tube voltage (kVp)',
          yLabel: 'Subject contrast (%)',
          xTickUnit: 'kVp',
          yTickUnit: 'Contrast (%)',
          smooth: false,
          xMin: 45, xMax: 105, yMin: 0, yMax: 90,
          series: [
            { name: 'Subject Contrast (%)', color: '#f59e0b', points: D.teamB.kvpEffect.map(r => ({ x: r.kvp, y: r.contrast })) }
          ]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 9: Team B | B3 Scatter Radiation + Interactive Fog Preview (Page 9-10)
       ---------------------------------------------------------------------- */
    {
      id: 9,
      section: 'team-b',
      sectionLabel: 'Team B · B3 Scatter',
      accent: 'amber',
      title: 'Team B | B3 Scatter Radiation',
      render() {
        return `
          ${header('Team B · Contrast Degradation', 'B3 Scatter Radiation &amp; Fog Simulation', 'Primary intensity: Soft tissue = 600 units, Bone = 200 units — เพิ่ม scatter เท่ากันทั้งสองบริเวณ', 'PDF Page 9–10')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">I<sub>total</sub> = I<sub>primary</sub> + I<sub>scatter</sub></span>
            <span class="formula-pill">Cs (%) = 100 |I₁ − I₂| / I<sub>high</sub></span>
            <span style="font-size:0.78rem;color:var(--text-muted)">I<sub>scatter</sub>=0 → 66.67% | I<sub>scatter</sub>=100 → 57.14% (400/700)</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>ตัวอย่างการแสดงวิธีคำนวณ</span></div>
                <div class="qa-list">
                  <div class="qa-card">
                    <div class="qa-q">1. ไม่มีรังสีกระเจิง (I<sub>scatter</sub> = 0 units)</div>
                    <div class="qa-a" style="font-family:var(--font-mono);font-size:0.74rem;">Soft = 600, Bone = 200 → Cs = 100 × |600−200|/600 = <strong>66.67%</strong></div>
                  </div>
                  <div class="qa-card">
                    <div class="qa-q">2. มีรังสีกระเจิง (I<sub>scatter</sub> = 100 units)</div>
                    <div class="qa-a" style="font-family:var(--font-mono);font-size:0.74rem;">Soft = 700, Bone = 300 → Cs = 100 × |700−300|/700 = <strong>57.14%</strong></div>
                  </div>
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>ตารางสรุปผลการคำนวณ B3 Scatter Radiation</span></div>
                <div class="table-wrap">
                  <table class="data-table compact">
                    <thead><tr><th class="num" style="text-align:left">Scatter (units)</th><th class="num">Soft total</th><th class="num">Bone total</th><th class="num">Contrast (%)</th></tr></thead>
                    <tbody>
                      ${D.teamB.scatterTable.map(r => `
                        <tr>
                          <td><strong>${r.scatter}</strong></td>
                          <td class="num">${r.softTotal}</td>
                          <td class="num">${r.boneTotal}</td>
                          <td class="num"><strong>${r.exact.toFixed(1)}%</strong></td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
                <div style="font-size:0.71rem;color:var(--text-dim);margin-top:5px;">หมายเหตุ: ที่ Scatter = 100 จากสูตร 400/700 ได้ 57.14% (ในตาราง PDF พิมพ์ 57.7)</div>
              </div>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>Effect of Scatter Radiation on Subject Contrast</span><span class="badge badge-amber">0–600 units</span></div>
              <div class="chart-box" id="chart-b3-scatter"></div>
              <div class="sim-panel">
                <div class="sim-header">
                  <span>Interactive Scatter Fog Simulator: <strong id="b3-sc-val" style="color:var(--accent)">0 units</strong></span>
                  <span id="b3-cs-val" class="badge badge-amber">Contrast: 66.67%</span>
                </div>
                <input id="b3-sc-slider" class="range-slider" type="range" min="0" max="600" step="50" value="0" />
                <div class="fog-preview" style="margin-top:8px;">
                  <div class="fog-half" id="b3-soft-box">Soft Tissue<br><span>600</span></div>
                  <div class="fog-half" id="b3-bone-box">Bone<br><span>200</span></div>
                </div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        const chartEl = root.querySelector('#chart-b3-scatter');
        const slider = root.querySelector('#b3-sc-slider');
        const scVal = root.querySelector('#b3-sc-val');
        const csVal = root.querySelector('#b3-cs-val');
        const softBox = root.querySelector('#b3-soft-box');
        const boneBox = root.querySelector('#b3-bone-box');

        const draw = (sc, animate) => {
          C.renderLineChart(chartEl, {
            title: 'Subject Contrast vs Scatter Intensity',
            width: 600,
            height: 315,
            xLabel: 'Scatter intensity (units)',
            yLabel: 'Resulting contrast (%)',
            xTickUnit: 'Scatter',
            yTickUnit: 'Contrast (%)',
            xMin: 0, xMax: 650, yMin: 20, yMax: 75,
            noAnimate: !animate,
            vLine: { x: sc, label: `Scatter=${sc}`, color: '#f59e0b' },
            series: [
              { name: 'Contrast (%)', color: '#f59e0b', points: D.teamB.scatterTable.map(r => ({ x: r.scatter, y: r.contrast })) }
            ]
          });
        };

        const update = (animate = false) => {
          const sc = Number(slider.value);
          const sTot = 600 + sc;
          const bTot = 200 + sc;
          const cs = (100 * 400) / sTot;
          scVal.textContent = `${sc} units`;
          csVal.textContent = `Contrast: ${cs.toFixed(2)}%`;

          // Visual brightness representation with scatter fog lifting dark areas toward gray
          const fog = sc / 600;
          const softLum = Math.round(18 + fog * 42);
          const boneLum = Math.round(78 + fog * 14);
          softBox.style.backgroundColor = `hsl(215 15% ${softLum}%)`;
          softBox.style.color = softLum > 55 ? '#0f172a' : '#f8fafc';
          softBox.innerHTML = `Soft Tissue (Dark)<br><span>I = ${sTot}</span>`;

          boneBox.style.backgroundColor = `hsl(215 15% ${boneLum}%)`;
          boneBox.style.color = '#0f172a';
          boneBox.innerHTML = `Bone (Bright)<br><span>I = ${bTot}</span>`;
          draw(sc, animate);
        };

        update(true);
        slider.addEventListener('input', () => update(false));
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 10: Team C | C1 Optical Density + Interactive Lightbox (Page 12)
       ---------------------------------------------------------------------- */
    {
      id: 10,
      section: 'team-c',
      sectionLabel: 'Team C · C1 OD',
      accent: 'violet',
      title: 'Team C | C1 Optical Density (OD)',
      render() {
        return `
          ${header('Team C · Film Response & Sensitometry', 'C1 Optical Density &amp; Light Transmission', 'L₀ และ Lt คือความเข้มแสงก่อนและหลังผ่านฟิล์มบนกล่องดูภาพ (ไม่ใช่ความเข้มรังสีเอกซ์ผ่านผู้ป่วย)', 'PDF Page 12')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">OD = log₁₀(L₀ / Lt)</span>
            <span class="formula-pill">%T<sub>light</sub> = 100 × 10<sup>−OD</sup></span>
            <span class="formula-pill">T₂ / T₁ = 10<sup>−ΔOD</sup></span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="grid-2" style="gap:10px;">
                <div class="card reveal" style="--d:2">
                  <div class="card-title"><span>Regions A–G (L₀ = 1000)</span></div>
                  <div class="table-wrap">
                    <table class="data-table compact">
                      <thead><tr><th>Reg</th><th class="num">L₀</th><th class="num">Lt</th><th class="num">OD</th></tr></thead>
                      <tbody>
                        ${D.teamC.odRegions.map(r => `<tr><td><strong>${r.region}</strong></td><td class="num">${r.l0}</td><td class="num">${r.lt}</td><td class="num"><strong>${r.od.toFixed(3)}</strong></td></tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div class="card reveal" style="--d:2">
                  <div class="card-title"><span>OD vs %T<sub>light</sub></span></div>
                  <div class="table-wrap">
                    <table class="data-table compact">
                      <thead><tr><th>OD</th><th class="num">%T<sub>light</sub></th></tr></thead>
                      <tbody>
                        ${D.teamC.odLightCurve.map(r => `<tr><td><strong>${r.od}</strong></td><td class="num">${r.pct}%</td></tr>`).join('')}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>เมื่อ OD เพิ่มขึ้น 0.3, 1.0 และ 2.0 แสงที่ผ่านฟิล์มเปลี่ยนกี่เท่า?</span></div>
                <div class="qa-list">
                  ${D.teamC.deltaOdRules.map(txt => `<div class="qa-card"><div class="qa-a"><strong>${txt}</strong></div></div>`).join('')}
                </div>
              </div>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>C1: Light Transmission vs Optical Density</span><span class="badge">Exponential Curve</span></div>
              <div class="chart-box" id="chart-c1-od"></div>
              <div class="sim-panel">
                <div class="sim-header">
                  <span>Interactive OD Lightbox Simulator: <strong id="c1-od-val" style="color:var(--accent)">OD = 1.00</strong></span>
                  <span id="c1-pct-val" class="badge">10.00% Light Passes</span>
                </div>
                <input id="c1-od-slider" class="range-slider" type="range" min="0" max="3" step="0.1" value="1" />
                <div id="c1-lightbox-swatch" style="margin-top:8px;height:46px;border-radius:8px;border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:0.78rem;font-weight:700;">
                  Transmitted Light Preview
                </div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        const chartEl = root.querySelector('#chart-c1-od');
        const slider = root.querySelector('#c1-od-slider');
        const odVal = root.querySelector('#c1-od-val');
        const pctVal = root.querySelector('#c1-pct-val');
        const swatch = root.querySelector('#c1-lightbox-swatch');

        const draw = (curOd, animate) => {
          C.renderLineChart(chartEl, {
            title: 'Light Transmission (%) vs Optical Density',
            width: 600,
            height: 315,
            xLabel: 'Optical density (OD)',
            yLabel: 'Light transmission (%)',
            xTickUnit: 'OD',
            yTickUnit: '%Tlight',
            xMin: 0, xMax: 3, yMin: 0, yMax: 105,
            noAnimate: !animate,
            vLine: { x: curOd, label: `OD=${curOd.toFixed(1)}`, color: '#a78bfa' },
            series: [{ name: '%T = 100 × 10^(−OD)', color: '#a78bfa', points: D.teamC.odLightCurve.map(r => ({ x: r.od, y: r.pct })) }]
          });
        };

        const update = (animate = false) => {
          const od = parseFloat(slider.value);
          const pct = 100 * Math.pow(10, -od);
          odVal.textContent = `OD = ${od.toFixed(2)}`;
          pctVal.textContent = `${pct.toFixed(2)}% Light Passes`;
          const lum = Math.max(4, Math.min(96, Math.round(96 * Math.pow(10, -od * 0.55))));
          swatch.style.backgroundColor = `hsl(210 20% ${lum}%)`;
          swatch.style.color = lum > 52 ? '#0f172a' : '#f8fafc';
          swatch.textContent = `OD ${od.toFixed(2)} · Lt/L₀ = ${(pct / 100).toFixed(4)} (${pct.toFixed(2)}%)`;
          draw(od, animate);
        };

        update(true);
        slider.addEventListener('input', () => update(false));
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 11: Team C | C2 H&D Characteristic Curve (Page 13)
       ---------------------------------------------------------------------- */
    {
      id: 11,
      section: 'team-c',
      sectionLabel: 'Team C · C2 H&D',
      accent: 'violet',
      title: 'Team C | C2 H&D Characteristic Curve',
      render() {
        return `
          ${header('Team C · Sensitometry', 'C2 H&amp;D Characteristic Curve (Film A vs Film B)', 'Base + Fog = 0.20 ทั้งสองฟิล์ม คำนวณ log₁₀(E / Eref) แล้วพล็อตกราฟแสดงช่วงต่างๆ', 'PDF Page 13')}
          <div class="grid-asymmetric-graph">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>ข้อมูลการทดสอบความไวของฟิล์ม</span><span class="badge">10 Exposures</span></div>
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead><tr><th class="num" style="text-align:left">E<sub>rel</sub></th><th class="num">log E</th><th class="num">Film A OD</th><th class="num">Film B OD</th></tr></thead>
                  <tbody>
                    ${D.teamC.hdCurve.map(r => `
                      <tr>
                        <td><strong>${r.erel}</strong></td>
                        <td class="num">${r.logE.toFixed(2)}</td>
                        <td class="num" style="color:#fb7185;font-weight:600">${r.filmA.toFixed(2)}</td>
                        <td class="num" style="color:#38bdf8;font-weight:600">${r.filmB.toFixed(2)}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
              <div class="qa-card" style="margin-top:10px;">
                <div class="qa-q">ช่วงของกราฟทั้งสองฟิล์ม</div>
                <div class="qa-a" style="font-size:0.75rem;">
                  • <strong>Base + Fog:</strong> 0.20 ทั้งสองฟิล์ม<br>
                  • <strong>Toe:</strong> −1.00 ถึง −0.40 (Film A &amp; B)<br>
                  • <strong>Straight-line:</strong> Film A: −0.40 ถึง 0.81 | Film B: −0.40 ถึง 1.11<br>
                  • <strong>Shoulder:</strong> Film A: 0.81 ถึง 1.71 | Film B: 1.11 ถึง 1.71
                </div>
              </div>
            </div>

            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>Interactive H&amp;D Characteristic Curve</span><span class="badge">Click Region to Highlight</span></div>
              <div class="chart-box" id="chart-c2-hd"></div>
              <div class="sim-panel">
                <div class="seg-buttons" id="c2-region-btns">
                  <button type="button" class="seg-btn active" data-reg="all">แสดงทั้งหมด</button>
                  ${D.teamC.hdRegions.map(r => `<button type="button" class="seg-btn" data-reg="${r.id}">${r.label}</button>`).join('')}
                </div>
                <div id="c2-region-info" style="margin-top:8px;font-size:0.8rem;color:var(--text-secondary);line-height:1.5;">
                  <strong>Legend:</strong> เส้นสีแดง = Film A (ชันกว่า / High contrast) · เส้นสีฟ้า = Film B (ฐานกว้างกว่า / Wide latitude)
                </div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        const chartEl = root.querySelector('#chart-c2-hd');
        const infoEl = root.querySelector('#c2-region-info');
        const btns = root.querySelectorAll('#c2-region-btns .seg-btn');

        const draw = (regId, animate) => {
          const bands = [];
          if (regId === 'all') {
            bands.push({ x1: -1.0, x2: -0.4, label: 'Toe', color: 'rgba(148,163,184,0.10)' });
            bands.push({ x1: -0.4, x2: 0.81, label: 'Straight-line', color: 'rgba(167,139,250,0.14)' });
            bands.push({ x1: 0.81, x2: 1.71, label: 'Shoulder', color: 'rgba(245,158,11,0.11)' });
          } else {
            const found = D.teamC.hdRegions.find(r => r.id === regId);
            if (found) bands.push({ x1: found.minX, x2: found.maxX, label: found.label, color: 'rgba(167,139,250,0.24)' });
          }

          C.renderLineChart(chartEl, {
            title: 'Optical Density vs Log Relative Exposure',
            width: 640,
            height: 345,
            xLabel: 'Log relative exposure',
            yLabel: 'Optical density (OD)',
            xTickUnit: 'log E',
            yTickUnit: 'OD',
            xMin: -1.1, xMax: 1.85, yMin: 0, yMax: 3.5,
            noAnimate: !animate,
            bands,
            hLine: regId === 'base' ? { y: 0.2, label: 'Base + Fog = 0.20', color: '#34d399' } : null,
            series: [
              { name: 'Film A (Red)', color: '#fb7185', points: D.teamC.hdCurve.map(r => ({ x: r.logE, y: r.filmA })) },
              { name: 'Film B (Blue)', color: '#38bdf8', points: D.teamC.hdCurve.map(r => ({ x: r.logE, y: r.filmB })) }
            ]
          });
        };

        draw('all', true);
        btns.forEach(btn => {
          btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const id = btn.dataset.reg;
            if (id === 'all') {
              infoEl.innerHTML = '<strong>Legend:</strong> เส้นสีแดง = Film A (ชันกว่า / High contrast) · เส้นสีฟ้า = Film B (ฐานกว้างกว่า / Wide latitude)';
            } else {
              const r = D.teamC.hdRegions.find(x => x.id === id);
              infoEl.innerHTML = `<strong>${r.label}:</strong> Film A (${r.rangeA}) | Film B (${r.rangeB}) — ${r.desc}`;
            }
            draw(id, false);
          });
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 12: Team C | C3 Film Contrast, Speed & Latitude + Comparison Chart (Page 14)
       ---------------------------------------------------------------------- */
    {
      id: 12,
      section: 'team-c',
      sectionLabel: 'Team C · C3',
      accent: 'violet',
      title: 'Team C | C3 Film Contrast, Speed & Latitude',
      render() {
        return `
          ${header('Team C · Film Comparison', 'C3 Film Contrast, Speed &amp; Latitude', 'Gradient: Erel = 1.60 และ 3.20 · Speed: OD = 1.20 (net OD = 1.00) · Latitude: OD = 0.50–2.50', 'PDF Page 14')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">γ = ΔOD / Δlog E</span>
            <span class="formula-pill">S<sub>A</sub> / S<sub>B</sub> = E<sub>B</sub> / E<sub>A</sub> = 1.03</span>
            <span class="formula-pill">Log latitude = log E<sub>max</sub> − log E<sub>min</sub></span>
          </div>

          <div class="grid-asymmetric-chart">
            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>ตารางเปรียบเทียบสมบัติฟิล์ม A และ B</span><span class="badge badge-violet">Scorecard</span></div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Parameter</th><th class="num">Film A</th><th class="num">Film B</th></tr></thead>
                  <tbody>
                    ${D.teamC.c3Params.map(r => `
                      <tr class="${r.param.includes('Gradient') || r.param.includes('latitude') || r.param.includes('speed') ? 'row-highlight' : ''}">
                        <td>${r.param}</td>
                        <td class="num">${r.a}</td>
                        <td class="num">${r.b}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>กราฟเปรียบเทียบ Film A vs Film B (Contrast, Latitude &amp; Speed)</span><span class="badge badge-violet">Grouped Chart</span></div>
                <div class="chart-box" id="chart-c3-compare"></div>
              </div>
              <div class="kpi-row reveal" style="--d:3">
                <div class="kpi-box"><div class="kpi-label">Higher Contrast</div><div class="kpi-value" style="font-size:1rem;color:#fb7185">Film A (γ=2.49)</div><div class="kpi-sub">ช่วงเส้นตรงชันกว่า Film B (1.50)</div></div>
                <div class="kpi-box"><div class="kpi-label">Wider Latitude</div><div class="kpi-value" style="font-size:1rem;color:#38bdf8">Film B (1.43)</div><div class="kpi-sub">รองรับ exposure กว้างกว่า (เหมาะกับ Chest)</div></div>
                <div class="kpi-box"><div class="kpi-label">Higher Speed</div><div class="kpi-value" style="font-size:1rem">Film A (1.03×)</div><div class="kpi-sub">ใช้รังสีน้อยกว่าเล็กน้อยที่ OD 1.20</div></div>
              </div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderBarChart(root.querySelector('#chart-c3-compare'), {
          title: 'Film A vs Film B Key Metrics',
          width: 600,
          height: 270,
          categories: ['Gradient (γ)', 'Log Latitude', 'Relative Speed'],
          yLabel: 'Value',
          yMax: 2.9,
          series: [
            { name: 'Film A (High Contrast)', color: '#fb7185', values: [2.49, 0.88, 1.03] },
            { name: 'Film B (Wide Latitude)', color: '#38bdf8', values: [1.50, 1.43, 1.00] }
          ]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 13: Team D | D1 Quantum Noise — Data & 4× Dose Rule (Page 15)
       ---------------------------------------------------------------------- */
    {
      id: 13,
      section: 'team-d',
      sectionLabel: 'Team D · D1 Data',
      accent: 'emerald',
      title: 'Team D | D1 Quantum Noise — Data & 4× Dose Rule',
      render() {
        return `
          ${header('Team D · Noise, SNR & CNR', 'D1 Quantum Noise &amp; Dose-Noise Scaling', 'Quantum-limited model: 1 mAs ให้โฟตอนเฉลี่ย 100 โฟตอน (ปัจจัยอื่นคงที่)', 'PDF Page 15')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">σ<sub>N</sub> = √N</span>
            <span class="formula-pill">%Noise = 100 / √N</span>
            <span class="formula-pill">SNR = √N</span>
          </div>

          <div class="grid-2">
            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>ตารางข้อมูล Quantum Noise (1 → 64 mAs)</span><span class="badge badge-green">7 Levels</span></div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>mAs</th><th class="num">N (photons)</th><th class="num">Abs. noise</th><th class="num">Rel. noise (%)</th><th class="num">SNR</th></tr></thead>
                  <tbody>
                    ${D.teamD.d1Quantum.map(r => `
                      <tr>
                        <td><strong>${r.mas}</strong></td><td class="num">${r.n}</td>
                        <td class="num">${r.absNoise.toFixed(2)}</td>
                        <td class="num">${r.relNoise.toFixed(2)}%</td>
                        <td class="num"><strong>${r.snr.toFixed(2)}</strong></td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>Problem Solving (ที่ 5 mAs มี relative noise 10%)</span><span class="badge badge-green">4× Dose Rule</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Target noise</th><th class="num">Required mAs</th><th class="num">Relative dose</th></tr></thead>
                    <tbody>
                      ${D.teamD.d1Problem.map(r => `<tr><td><strong>${r.target}</strong></td><td class="num">${r.mas}</td><td class="num"><strong>${r.relDose}×</strong></td></tr>`).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="grid-2 reveal" style="--d:3">
                <div class="qa-card"><div class="qa-q">Absolute noise (√N)</div><div class="qa-a">ปริมาณผันผวนของสัญญาณ เพิ่มขึ้นเมื่อจำนวนโฟตอนเพิ่มขึ้น</div></div>
                <div class="qa-card"><div class="qa-q">Relative noise (100/√N)</div><div class="qa-a">ความผันผวนเทียบกับสัญญาณทั้งหมด ลดลงเมื่อจำนวนโฟตอนเพิ่มขึ้น (ลด Noise ครึ่งหนึ่ง ต้องใช้ Dose เพิ่ม 4 เท่า)</div></div>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 14: Team D | D1 Quantum Noise — 3 Big Charts Dashboard (Page 15)
       ---------------------------------------------------------------------- */
    {
      id: 14,
      section: 'team-d',
      sectionLabel: 'Team D · D1 Graphs',
      accent: 'emerald',
      title: 'Team D | D1 Quantum Noise — Visual Analysis (3 Charts)',
      render() {
        return `
          ${header('Team D · Quantum Noise Graphs', 'D1 Visual Analysis: N vs Noise, mAs vs %Noise &amp; mAs vs SNR', 'ขยายเต็มตาทั้ง 3 กราฟ — คลิกปุ่ม Zoom มุมขวาบนของแต่ละกราฟเพื่อขยายใหญ่สุดได้', 'PDF Page 15')}
          <div class="grid-2 reveal" style="--d:1;margin-bottom:12px;">
            <div class="card"><div class="chart-box" id="chart-d1-abs"></div></div>
            <div class="card"><div class="chart-box" id="chart-d1-rel"></div></div>
          </div>
          <div class="card reveal" style="--d:2">
            <div class="chart-box" id="chart-d1-snr"></div>
          </div>
        `;
      },
      mount(root) {
        const rows = D.teamD.d1Quantum;
        C.renderLineChart(root.querySelector('#chart-d1-abs'), {
          title: 'N vs Absolute Noise (σN = √N)', xLabel: 'N (Number of photons)', yLabel: 'Absolute noise',
          width: 580, height: 235, showLegend: false, xMin: 0, xMax: 6600, yMin: 0, yMax: 88,
          series: [{ name: 'σN = √N', color: '#38bdf8', points: rows.map(r => ({ x: r.n, y: r.absNoise })) }]
        });
        C.renderLineChart(root.querySelector('#chart-d1-rel'), {
          title: 'mAs vs Relative Noise (%)', xLabel: 'mAs', yLabel: 'Relative noise (%)',
          width: 580, height: 235, showLegend: false, xMin: 0, xMax: 66, yMin: 0, yMax: 11,
          series: [{ name: '%Noise', color: '#f59e0b', points: rows.map(r => ({ x: r.mas, y: r.relNoise })) }]
        });
        C.renderLineChart(root.querySelector('#chart-d1-snr'), {
          title: 'mAs vs SNR (√N)', xLabel: 'mAs', yLabel: 'SNR',
          width: 1100, height: 220, showLegend: false, xMin: 0, xMax: 66, yMin: 0, yMax: 88,
          series: [{ name: 'SNR', color: '#34d399', points: rows.map(r => ({ x: r.mas, y: r.snr })) }]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 15: Team D | D2 ROI Statistical Analysis (Page 16)
       ---------------------------------------------------------------------- */
    {
      id: 15,
      section: 'team-d',
      sectionLabel: 'Team D · D2 ROI',
      accent: 'emerald',
      title: 'Team D | D2 ROI Statistical Analysis (3×3 Matrices)',
      render() {
        const cellStyle = val => {
          const diff = val - 100;
          if (diff === 0) return 'background:rgba(148,163,184,0.18);color:var(--text-primary);';
          if (diff > 0) {
            const a = Math.min(0.75, 0.2 + diff / 70);
            return `background:rgba(52,211,153,${a});color:#042f2e;`;
          }
          const a = Math.min(0.75, 0.2 + Math.abs(diff) / 70);
          return `background:rgba(244,63,94,${a});color:#fff1f2;`;
        };
        return `
          ${header('Team D · Region of Interest', 'D2 ROI Analysis: Mean, Variance, SD &amp; SNR', 'วิเคราะห์ความสม่ำเสมอของสัญญาณใน 3×3 Pixel Matrices ทั้ง 3 บริเวณ (Mean เท่ากันที่ 100)', 'PDF Page 16')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">Mean = Σxᵢ / n</span>
            <span class="formula-pill">Sample SD = √[Σ(xᵢ − mean)² / (n − 1)]</span>
            <span class="formula-pill">Relative ROI noise (%) = 100 SD / mean</span>
            <span class="formula-pill">SNR = mean / SD</span>
          </div>

          <div class="grid-3 reveal" style="--d:2;margin-bottom:12px;">
            ${D.teamD.rois.map(r => `
              <div class="card">
                <div class="card-title"><span>${r.name}</span><span class="badge badge-green">SNR ${r.snr}</span></div>
                <div class="roi-grid">
                  ${r.pixels.map(px => `<div class="roi-cell" style="${cellStyle(px)}">${px}</div>`).join('')}
                </div>
                <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);margin-top:6px;">
                  <span>SD: <strong style="color:var(--text-primary)">${r.sd}</strong></span>
                  <span>Noise: <strong style="color:var(--text-primary)">${r.relNoise}%</strong></span>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="grid-asymmetric reveal" style="--d:3">
            <div class="card">
              <div class="card-title"><span>ตารางเปรียบเทียบค่าสถิติของ ROI A, B, C</span></div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Parameter</th><th class="num">ROI A</th><th class="num">ROI B</th><th class="num">ROI C</th></tr></thead>
                  <tbody>
                    <tr><td>Mean</td><td class="num">100</td><td class="num">100</td><td class="num">100</td></tr>
                    <tr><td>Variance</td><td class="num">50</td><td class="num">200</td><td class="num">800</td></tr>
                    <tr><td>Sample SD</td><td class="num">7.071</td><td class="num">14.142</td><td class="num">28.284</td></tr>
                    <tr><td>Relative noise (%)</td><td class="num">7.071%</td><td class="num">14.142%</td><td class="num">28.284%</td></tr>
                    <tr class="row-highlight"><td>SNR</td><td class="num">14.142</td><td class="num">7.071</td><td class="num">3.536</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="card card-accent">
              <div class="card-title"><span>ROI ใดมี Mean / Noise / SNR สูงสุด?</span><span class="badge badge-green">Key Findings</span></div>
              <div class="kpi-row">
                <div class="kpi-box"><div class="kpi-label">Mean สูงสุด</div><div class="kpi-value" style="font-size:1rem">A = B = C</div><div class="kpi-sub">เท่ากันที่ 100</div></div>
                <div class="kpi-box"><div class="kpi-label">Noise สูงสุด</div><div class="kpi-value" style="font-size:1rem;color:#fb7185">ROI C</div><div class="kpi-sub">28.284%</div></div>
                <div class="kpi-box"><div class="kpi-label">SNR สูงสุด</div><div class="kpi-value" style="font-size:1rem">ROI A</div><div class="kpi-sub">14.142 (4× ของ C)</div></div>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 16: Team D | D3 Contrast-to-Noise Ratio & Big Bar Chart (Page 16)
       ---------------------------------------------------------------------- */
    {
      id: 16,
      section: 'team-d',
      sectionLabel: 'Team D · D3 CNR',
      accent: 'emerald',
      title: 'Team D | D3 Contrast-to-Noise Ratio (CNR)',
      render() {
        return `
          ${header('Team D · Lesion Detectability', 'D3 Contrast-to-Noise Ratio (CNR)', 'เปรียบเทียบ Background SNR และ CNR ของภาพจำลอง A–F', 'PDF Page 16')}
          <div class="formula-strip reveal" style="--d:1">
            <span class="formula-pill">CNR = |Object mean − Background mean| / Background SD</span>
            <span class="formula-pill">SNR = Object mean / Background SD</span>
          </div>

          <div class="grid-asymmetric-chart">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>ตารางข้อมูลภาพ A–F</span><span class="badge badge-green">6 Cases</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Img</th><th class="num">Obj</th><th class="num">BG</th><th class="num">SD</th><th class="num">Noise</th><th class="num">SNR</th><th class="num">CNR</th></tr></thead>
                    <tbody>
                      ${D.teamD.d3Images.map(r => `
                        <tr class="${r.id === 'A' ? 'row-highlight' : ''}">
                          <td><strong>${r.id}</strong></td>
                          <td class="num">${r.obj}</td><td class="num">${r.bg}</td>
                          <td class="num">${r.sd}</td><td class="num">${r.noise}%</td>
                          <td class="num">${r.snr}</td><td class="num"><strong>${r.cnr}</strong></td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="kpi-row reveal" style="--d:3">
                <div class="kpi-box"><div class="kpi-label">Best CNR</div><div class="kpi-value" style="font-size:1rem">Img A (10)</div><div class="kpi-sub">SNR = 30 · Noise 5%</div></div>
                <div class="kpi-box"><div class="kpi-label">Lowest CNR</div><div class="kpi-value" style="font-size:1rem;color:#fb7185">Img E (1)</div><div class="kpi-sub">Low contrast (Obj 110)</div></div>
              </div>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>กราฟเปรียบเทียบ Background SNR และ CNR ของภาพ A–F</span><span class="badge badge-green">Grouped Bar Chart</span></div>
              <div class="chart-box" id="chart-d3-cnr"></div>
            </div>
          </div>
        `;
      },
      mount(root) {
        C.renderBarChart(root.querySelector('#chart-d3-cnr'), {
          title: 'Background SNR vs CNR (Images A–F)',
          categories: D.teamD.d3Images.map(r => `Img ${r.id}`),
          yLabel: 'Value',
          width: 620,
          height: 350,
          yMax: 34,
          series: [
            { name: 'SNR', color: '#38bdf8', values: D.teamD.d3Images.map(r => r.snr) },
            { name: 'CNR', color: '#f59e0b', values: D.teamD.d3Images.map(r => r.cnr) }
          ]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 17: Part E | Integrated Case 1 + Simulated X-ray Film Lightbox (Page 18)
       ---------------------------------------------------------------------- */
    {
      id: 17,
      section: 'part-e',
      sectionLabel: 'Part E · Case 1',
      accent: 'blue',
      title: 'Part E | Integrated Case 1: Attenuation → Film Contrast',
      render() {
        const odToColor = od => {
          // Higher OD = darker film swatch
          const lum = Math.max(8, Math.min(90, Math.round(94 * Math.pow(10, -od * 0.42))));
          return { bg: `hsl(215 10% ${lum}%)`, fg: lum > 50 ? '#0f172a' : '#f8fafc' };
        };
        const swatches = [
          { film: 'Film A (γ = 2.49)', vals: [{ lbl: 'Fat', od: 2.48 }, { lbl: 'Soft tissue', od: 2.25 }, { lbl: 'Bone', od: 0.67 }] },
          { film: 'Film B (γ = 1.50)', vals: [{ lbl: 'Fat', od: 1.96 }, { lbl: 'Soft tissue', od: 1.82 }, { lbl: 'Bone', od: 0.86 }] }
        ];
        return `
          ${header('Part E · Cross-Team Integration', 'Integrated Case 1: From X-ray Attenuation to Film Contrast', 'I₀ = 1,000 units, x = 5 cm, Erel = I / 100 — เชื่อมโยงผล Team A + Team B + Team C', 'PDF Page 18')}
          <div class="grid-asymmetric-wide">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>ตารางเชื่อมโยงข้อมูลครบทุกตัวแปร</span><span class="badge">Fat / Soft / Bone</span></div>
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead><tr><th>Parameter</th><th class="num">Fat</th><th class="num">Soft tissue</th><th class="num">Bone</th></tr></thead>
                  <tbody>
                    ${D.partE.case1Rows.map(r => `
                      <tr class="${r.param.includes('Film') ? 'row-highlight' : ''}">
                        <td>${r.param}</td><td class="num">${r.fat}</td><td class="num">${r.soft}</td><td class="num">${r.bone}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px;">
              <div class="card reveal" style="--d:2">
                <div class="card-title"><span>เปรียบเทียบ Contrast คู่เนื้อเยื่อ (ΔOD = |OD₁ − OD₂|)</span></div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Material pair</th><th class="num">Subject Cs</th><th class="num">Film A ΔOD</th><th class="num">Film B ΔOD</th></tr></thead>
                    <tbody>
                      ${D.partE.case1Pairs.map(p => `
                        <tr class="row-highlight">
                          <td><strong>${p.pair}</strong></td>
                          <td class="num">${p.cs}</td>
                          <td class="num" style="color:#fb7185">${p.dOdA}</td>
                          <td class="num" style="color:#38bdf8">${p.dOdB}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card reveal" style="--d:3">
                <div class="card-title"><span>Simulated X-Ray Film Lightbox (ระดับความดำบนฟิล์ม)</span><span class="badge">Backlit Viewbox</span></div>
                <div class="lightbox-frame lightbox-backlit">
                  <div class="film-swatch-grid" style="margin-bottom:6px;">
                    <div></div>
                    <div style="text-align:center;font-size:0.74rem;color:#94a3b8;font-weight:600;">Fat</div>
                    <div style="text-align:center;font-size:0.74rem;color:#94a3b8;font-weight:600;">Soft tissue</div>
                    <div style="text-align:center;font-size:0.74rem;color:#94a3b8;font-weight:600;">Bone</div>
                  </div>
                  ${swatches.map(row => `
                    <div class="film-swatch-grid" style="margin-bottom:8px;">
                      <div style="font-size:0.73rem;font-weight:700;color:#e2e8f0;">${row.film}</div>
                      ${row.vals.map(v => {
                        const c = odToColor(v.od);
                        return `<div class="film-swatch" style="background:${c.bg};color:${c.fg};"><span>OD ${v.od.toFixed(2)}</span></div>`;
                      }).join('')}
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 18: Part E | Integrated Case 1 Physical Chain Narrative (Page 19)
       ---------------------------------------------------------------------- */
    {
      id: 18,
      section: 'part-e',
      sectionLabel: 'Part E · Chain',
      accent: 'blue',
      title: 'Part E | Physical Chain: Attenuation → Exposure → OD → Contrast',
      render() {
        return `
          ${header('Part E · End-to-End Physics Narrative', 'อธิบายความสัมพันธ์ต่อเนื่องเป็นทอดๆ จากรังสีตกกระทบสู่ Film Contrast', 'กระบวนการสร้างภาพบนแผ่นฟิล์มเอกซเรย์ 5 ขั้นตอนหลักจาก Page 19', 'PDF Page 19')}
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${D.partE.case1Chain.map((item, idx) => `
              <div class="card reveal" style="--d:${idx + 1};display:grid;grid-template-columns:220px 1fr;gap:14px;align-items:center;">
                <div style="padding:8px 12px;border-radius:10px;background:var(--accent-soft);border:1px solid rgba(var(--accent-rgb),0.32);">
                  <div style="font-family:var(--font-mono);font-size:0.82rem;font-weight:700;color:var(--accent);">${item.step}</div>
                </div>
                <p style="margin:0;font-size:0.86rem;line-height:1.62;color:var(--text-secondary)">${item.text}</p>
              </div>
            `).join('')}
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 19: Part E | Integrated Case 2 Data & Decision (Page 20)
       ---------------------------------------------------------------------- */
    {
      id: 19,
      section: 'part-e',
      sectionLabel: 'Part E · Case 2 Data',
      accent: 'blue',
      title: 'Part E | Integrated Case 2: Protocol Selection & ALARA',
      render() {
        return `
          ${header('Part E · Optimization (ALARA)', 'Integrated Case 2: Digital Low-Contrast Phantom &amp; Dose Decision', 'คง kVp, SID และปัจจัยอื่นไว้ · เกณฑ์สมมติ CNR ≥ 2.5 · FOM = CNR² / relative dose', 'PDF Page 20')}
          <div class="grid-asymmetric-wide">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>ตารางเปรียบเทียบ Protocol P1–P5</span><span class="badge badge-green">Optimal: P4 ★</span></div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Proto</th><th class="num">mAs</th><th class="num">Obj</th><th class="num">BG</th><th class="num">SD</th><th class="num">Dose</th><th class="num">Noise</th><th class="num">SNR</th><th class="num">CNR</th><th class="num">FOM</th></tr></thead>
                  <tbody>
                    ${D.partE.case2Protocols.map(r => `
                      <tr class="${r.winner ? 'row-highlight' : ''}">
                        <td><strong>${r.p}</strong> ${r.winner ? '★' : ''}</td>
                        <td class="num">${r.mas}</td>
                        <td class="num">${r.obj}</td>
                        <td class="num">${r.bg}</td>
                        <td class="num">${r.sd}</td>
                        <td class="num">${r.relDose}</td>
                        <td class="num">${r.noise}%</td>
                        <td class="num">${r.snr}</td>
                        <td class="num"><strong>${r.cnr}</strong></td>
                        <td class="num">${r.fom}</td>
                      </tr>
                    `).join('')}
                  </tbody>
                </table>
              </div>
            </div>

            <div class="card card-accent reveal" style="--d:2">
              <div class="card-title"><span>การตัดสินใจเลือก Protocol &amp; วิเคราะห์ 20 vs 40 mAs</span><span class="badge">CNR ≥ 2.5</span></div>
              <p style="margin:0 0 12px;font-size:0.86rem;line-height:1.65;color:var(--text-secondary)">${D.partE.case2Answer}</p>
              <div class="kpi-row">
                <div class="kpi-box"><div class="kpi-label">Selected</div><div class="kpi-value">P4 (20 mAs)</div><div class="kpi-sub">CNR = 2.83 (Pass)</div></div>
                <div class="kpi-box"><div class="kpi-label">20 → 40 mAs Dose</div><div class="kpi-value" style="color:#fb7185">+100%</div><div class="kpi-sub">4 → 8 Rel. Dose</div></div>
                <div class="kpi-box"><div class="kpi-label">20 → 40 mAs CNR</div><div class="kpi-value" style="color:#34d399">+41.3%</div><div class="kpi-sub">2.83 → 4.00</div></div>
                <div class="kpi-box"><div class="kpi-label">FOM Trend</div><div class="kpi-value">2.00</div><div class="kpi-sub">คงที่ทุก Protocol</div></div>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 20: Part E | Integrated Case 2 — 4-Chart Optimization Dashboard (Page 20)
       ---------------------------------------------------------------------- */
    {
      id: 20,
      section: 'part-e',
      sectionLabel: 'Part E · Case 2 Graphs',
      accent: 'blue',
      title: 'Part E | Integrated Case 2: 4-Chart Optimization Dashboard',
      render() {
        return `
          ${header('Part E · Optimization Graphs', 'Case 2 Visual Dashboard: Noise, SNR, CNR &amp; FOM', 'แสดงครบทั้ง 4 กราฟขนาดใหญ่แบบ 2×2 — คลิกปุ่ม Zoom บนกราฟใดก็ได้เพื่อขยายเต็มจอ', 'PDF Page 20')}
          <div class="grid-2 reveal" style="--d:1">
            <div class="card"><div class="chart-box" id="chart-e2-noise"></div></div>
            <div class="card"><div class="chart-box" id="chart-e2-snr"></div></div>
            <div class="card"><div class="chart-box" id="chart-e2-cnr"></div></div>
            <div class="card"><div class="chart-box" id="chart-e2-fom"></div></div>
          </div>
        `;
      },
      mount(root) {
        const rows = D.partE.case2Protocols;
        C.renderLineChart(root.querySelector('#chart-e2-noise'), {
          title: 'mAs vs Noise (%)', xLabel: 'mAs', yLabel: 'Noise (%)', width: 580, height: 225, showLegend: false,
          xMin: 0, xMax: 44, yMin: 0, yMax: 22,
          series: [{ name: 'Noise (%)', color: '#f59e0b', points: rows.map(r => ({ x: r.mas, y: r.noise })) }]
        });
        C.renderLineChart(root.querySelector('#chart-e2-snr'), {
          title: 'mAs vs SNR', xLabel: 'mAs', yLabel: 'SNR', width: 580, height: 225, showLegend: false,
          xMin: 0, xMax: 44, yMin: 0, yMax: 22,
          series: [{ name: 'SNR', color: '#34d399', points: rows.map(r => ({ x: r.mas, y: r.snr })) }]
        });
        C.renderLineChart(root.querySelector('#chart-e2-cnr'), {
          title: 'Relative Dose vs CNR (Optimal: P4 @ Dose 4)', xLabel: 'Relative dose', yLabel: 'CNR', width: 580, height: 225, showLegend: false,
          xMin: 0, xMax: 8.5, yMin: 0, yMax: 4.5,
          hLine: { y: 2.5, label: 'Min CNR = 2.5', color: '#fb7185' },
          series: [{ name: 'CNR', color: '#60a5fa', highlightIndex: 3, points: rows.map(r => ({ x: r.relDose, y: r.cnr })) }]
        });
        C.renderLineChart(root.querySelector('#chart-e2-fom'), {
          title: 'mAs vs FOM (Constant = 2)', xLabel: 'mAs', yLabel: 'FOM', width: 580, height: 225, showLegend: false,
          xMin: 0, xMax: 44, yMin: 0, yMax: 4, smooth: false,
          series: [{ name: 'FOM = 2', color: '#a78bfa', points: rows.map(r => ({ x: r.mas, y: r.fom })) }]
        });
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 21: Part F-H | Interactive Concept Map (Page 21)
       ---------------------------------------------------------------------- */
    {
      id: 21,
      section: 'synthesis',
      sectionLabel: 'Concept Map',
      accent: 'pearl',
      title: 'Part F–H | Concept Map: Radiographic Image Pipeline',
      render() {
        return `
          ${header('Part F–H · Synthesis & Assessment', 'Concept Map: จากคุณสมบัติวัสดุสู่ Dose Optimization', 'คลิกที่แต่ละ Node หรือกดปุ่ม Step-by-Step เพื่อไล่ความสัมพันธ์ทั้ง 8 ขั้นตอน', 'PDF Page 21')}
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:10px;" class="reveal" style="--d:1">
            <div style="font-size:0.82rem;color:var(--text-muted)">
              01 Material → 02 Interaction → 03 Attenuation → 04 Remnant → 05 Film / 06 Statistics → 07 Image Quality → 08 Dose Optimization
            </div>
            <div style="display:flex;gap:8px;">
              <button id="cm-auto-btn" type="button" class="seg-btn">▶ Auto-Play Flow</button>
              <button id="cm-step-btn" type="button" class="seg-btn active">Step Spotlight (01 → 08)</button>
            </div>
          </div>

          <div class="concept-grid reveal" style="--d:2" id="cm-grid">
            ${D.synthesis.conceptNodes.map((n, idx) => `
              <div class="concept-node ${idx === 0 ? 'active-step' : ''}" data-cm-idx="${idx}">
                <div class="concept-num">${n.num} · STAGE</div>
                <div class="concept-title">${n.title}</div>
                <div style="font-size:0.78rem;color:var(--text-secondary);font-weight:600;">${n.th}</div>
                <div style="font-size:0.71rem;color:var(--text-muted);margin-top:2px;">${n.sub}</div>
                <div class="concept-eq">${n.eq}</div>
              </div>
            `).join('')}
          </div>

          <div class="card card-accent reveal" style="--d:3;margin-top:12px;" id="cm-detail-card">
            <div class="card-title"><span id="cm-detail-title">01 | Material Properties — คุณสมบัติของวัสดุ</span><span class="badge">Active Stage</span></div>
            <p id="cm-detail-body" style="margin:0;font-size:0.88rem;line-height:1.6;color:var(--text-secondary)">${D.synthesis.conceptNodes[0].detail}</p>
          </div>
        `;
      },
      mount(root) {
        const nodes = root.querySelectorAll('.concept-node');
        const titleEl = root.querySelector('#cm-detail-title');
        const bodyEl = root.querySelector('#cm-detail-body');
        const stepBtn = root.querySelector('#cm-step-btn');
        const autoBtn = root.querySelector('#cm-auto-btn');
        let current = 0;
        let autoTimer = null;

        const select = idx => {
          current = idx % D.synthesis.conceptNodes.length;
          nodes.forEach((n, i) => n.classList.toggle('active-step', i === current));
          const data = D.synthesis.conceptNodes[current];
          titleEl.textContent = `${data.num} | ${data.title} — ${data.th}`;
          bodyEl.textContent = data.detail;
        };

        const stopAuto = () => {
          if (autoTimer) {
            clearInterval(autoTimer);
            autoTimer = null;
          }
          autoBtn.classList.remove('active');
          autoBtn.textContent = '▶ Auto-Play Flow';
        };

        autoBtn.addEventListener('click', () => {
          if (autoTimer) {
            stopAuto();
          } else {
            autoBtn.classList.add('active');
            autoBtn.textContent = '⏸ Pause Flow';
            autoTimer = setInterval(() => select(current + 1), 1600);
          }
        });

        nodes.forEach(n => n.addEventListener('click', () => { stopAuto(); select(Number(n.dataset.cmIdx)); }));
        stepBtn.addEventListener('click', () => { stopAuto(); select(current + 1); });

        this._stopAuto = stopAuto;
      },
      unmount() {
        if (this._stopAuto) this._stopAuto();
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 22: Group Conclusion & Clinical Applications (Page 22)
       ---------------------------------------------------------------------- */
    {
      id: 22,
      section: 'synthesis',
      sectionLabel: 'Conclusion',
      accent: 'pearl',
      title: 'Group Conclusion & Radiological Applications',
      render() {
        const c = D.synthesis.conclusion;
        return `
          ${header('Part F–H · Group Summary', 'Group Conclusion: สรุปผลการทดลองและการประยุกต์ทางคลินิก', 'สังเคราะห์องค์ความรู้ทั้ง 4 ทีมและ Part E ครบทั้ง 4 หัวข้อตามใบงาน', 'PDF Page 22')}
          <div class="grid-2" style="margin-bottom:10px;">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>1. วัตถุประสงค์ของการศึกษา</span><span class="badge">Objective</span></div>
              <p style="margin:0;font-size:0.81rem;line-height:1.55;color:var(--text-secondary)">${c.objective}</p>
            </div>
            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>3. การอภิปรายและวิเคราะห์ผล</span><span class="badge">Synthesis</span></div>
              <p style="margin:0;font-size:0.81rem;line-height:1.55;color:var(--text-secondary)">${c.discussion}</p>
            </div>
          </div>

          <div class="card reveal" style="--d:2;margin-bottom:10px;">
            <div class="card-title"><span>2. สรุปผลการทดลองที่สำคัญ (A–E)</span><span class="badge">Key Results</span></div>
            <div class="grid-3">
              ${c.keyResults.map(kr => `
                <div class="qa-card">
                  <div class="qa-q">${kr.title}</div>
                  <div class="qa-a" style="font-size:0.76rem;">${kr.body}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card reveal" style="--d:3;margin-bottom:10px;">
            <div class="card-title"><span>4. การประยุกต์ใช้ทางรังสีเทคนิค (Clinical Parameter Control)</span><span class="badge badge-green">ALARA</span></div>
            <div class="grid-4">
              ${c.clinicalApps.map(a => `
                <div class="qa-card">
                  <div class="qa-q">${a.param}</div>
                  <div class="qa-a" style="font-size:0.76rem;">${a.role}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="card card-accent reveal" style="--d:4">
            <div class="card-title"><span>บทสรุปสำคัญของกลุ่ม</span><span class="badge">Take-Home Message</span></div>
            <p style="margin:0;font-size:0.81rem;line-height:1.55;color:var(--text-primary)">${c.finalTakeaway}</p>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 23: Presentation Plan, Checklist & Rubric (Page 23)
       ---------------------------------------------------------------------- */
    {
      id: 23,
      section: 'synthesis',
      sectionLabel: 'Assessment',
      accent: 'pearl',
      title: 'Presentation Plan, Checklist & Assessment Rubric',
      render() {
        return `
          ${header('Part F–H · Assessment & Submission', 'Submission Checklist, 10-Min Presentation &amp; 100-Point Rubric', 'คะแนนกลุ่ม 80 คะแนน + รายบุคคล 20 คะแนน (ผู้สอนสุ่มถามข้ามทีมได้)', 'PDF Page 23')}
          <div class="grid-3">
            <div class="card reveal" style="--d:1">
              <div class="card-title"><span>Submission Checklist</span><span class="badge">6 Items</span></div>
              <div class="qa-list">
                ${D.synthesis.checklist.map((item, i) => `
                  <label class="qa-card" style="display:flex;align-items:center;gap:10px;cursor:pointer;">
                    <input type="checkbox" checked style="accent-color:var(--accent);width:16px;height:16px;" />
                    <span style="font-size:0.84rem;color:var(--text-primary);font-weight:500;">${i + 1}. ${item}</span>
                  </label>
                `).join('')}
              </div>
            </div>

            <div class="card reveal" style="--d:2">
              <div class="card-title"><span>Group Presentation — 10 Min</span><span class="badge">5 × 2 Min</span></div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Presenter</th><th>Topic</th><th class="num">Time</th></tr></thead>
                  <tbody>
                    ${D.synthesis.schedule.map(s => `<tr><td><strong>${s.presenter}</strong></td><td>${s.topic}</td><td class="num">${s.time}</td></tr>`).join('')}
                  </tbody>
                </table>
              </div>
              <div class="qa-card" style="margin-top:10px;">
                <div class="qa-q">Member Contribution</div>
                <div class="qa-a">แนบบันทึกหน้าที่และผลงานของสมาชิกทุกคน พร้อมสรุปสิ่งที่เรียนรู้จากทีมอื่น (ดูตัวจับเวลา 10 นาทีที่มุมขวาบนได้ทันที)</div>
              </div>
            </div>

            <div class="card reveal" style="--d:3">
              <div class="card-title"><span>Assessment Rubric</span><span class="badge badge-green">Total 100</span></div>
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead><tr><th>Criteria</th><th>Type</th><th class="num">Pts</th></tr></thead>
                  <tbody>
                    ${D.synthesis.rubric.map(r => `
                      <tr>
                        <td>${r.criteria}</td>
                        <td><span class="badge ${r.type === 'Individual' ? 'badge-amber' : ''}">${r.type}</span></td>
                        <td class="num"><strong>${r.pts}</strong></td>
                      </tr>
                    `).join('')}
                    <tr class="row-highlight"><td><strong>Total</strong></td><td>80 + 20</td><td class="num"><strong>100</strong></td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      }
    },

    /* ----------------------------------------------------------------------
       SLIDE 24: Formula Sheet | Quick Reference (Page 24)
       ---------------------------------------------------------------------- */
    {
      id: 24,
      section: 'synthesis',
      sectionLabel: 'Formulas',
      accent: 'pearl',
      title: 'Formula Sheet | Quick Reference',
      render() {
        return `
          ${header('Reference · Page 24', 'Formula Sheet | Quick Reference (23 Equations)', 'รวมสมการทั้งหมดที่ใช้ในใบงานกลุ่ม แยกหมวดหมู่พร้อมตัวกรอง', 'PDF Page 24')}
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;" class="reveal" style="--d:1">
            <div class="seg-buttons" id="f-cat-btns">
              <button type="button" class="seg-btn active" data-cat="all">All (23)</button>
              <button type="button" class="seg-btn" data-cat="attenuation">Attenuation &amp; HVL</button>
              <button type="button" class="seg-btn" data-cat="contrast">Subject Contrast</button>
              <button type="button" class="seg-btn" data-cat="film">OD &amp; Film</button>
              <button type="button" class="seg-btn" data-cat="stats">Noise &amp; SNR</button>
              <button type="button" class="seg-btn" data-cat="optimization">CNR &amp; FOM</button>
            </div>
            <span style="font-size:0.76rem;color:var(--text-muted)">Course ref: Lecture 1 — X-ray film, slides 9–29, 36–39, 48 onward</span>
          </div>

          <div class="grid-3 reveal" style="--d:2" id="f-cards-grid"></div>

          <div class="card reveal" style="--d:3;margin-top:12px;">
            <p style="margin:0;font-size:0.78rem;color:var(--text-muted)">
              <strong>หมายเหตุ:</strong> Z<sub>eff</sub> เป็นค่าประมาณ; attenuation/HVL ใช้แบบจำลองพลังงานเดียว; SNR/CNR จาก ROI เป็นส่วนต่อยอดสู่ภาพดิจิทัล ข้อมูลทั้งหมดเป็นข้อมูลจำลอง
            </p>
          </div>
        `;
      },
      mount(root) {
        const grid = root.querySelector('#f-cards-grid');
        const btns = root.querySelectorAll('#f-cat-btns .seg-btn');

        const renderList = cat => {
          const items = cat === 'all' ? D.synthesis.formulas : D.synthesis.formulas.filter(f => f.cat === cat);
          grid.innerHTML = items.map(f => `
            <div class="card" style="padding:10px 13px;">
              <div style="font-size:0.76rem;color:var(--text-muted);font-weight:600;margin-bottom:4px;">${f.name}</div>
              <div style="font-family:var(--font-mono);font-size:0.84rem;font-weight:700;color:var(--accent);">${f.eq}</div>
            </div>
          `).join('');
        };

        renderList('all');
        btns.forEach(b => {
          b.addEventListener('click', () => {
            btns.forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            renderList(b.dataset.cat);
          });
        });
      }
    }
  ];

  window.LabSlides = SLIDES;
})();
