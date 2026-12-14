(() => {
  const STORAGE_KEY = "ecotools_v2_assessments";
  const elTitle = document.getElementById("tool-title");

  if (!window.ECO_TOOLS || Object.keys(window.ECO_TOOLS).length === 0) {
    document.body.innerHTML = `
      <div class="wrap"><div class="card">
        <h2>Tool data did not load</h2>
        <p>Check that <code>assets/js/tools-registry.js</code> and <code>assets/js/data/*.js</code> exist in those exact folders (press F12 → Console for details).</p>
        <a class="btn" href="index.html">← Back to Dashboard</a>
      </div></div>`;
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const toolId = params.get("id") || Object.keys(window.ECO_TOOLS)[0];
  const tool = window.ECO_TOOLS[toolId];

  if (!tool) {
    document.body.innerHTML = `
      <div class="wrap"><div class="card">
        <h2>Tool "${toolId}" not found</h2>
        <p>Make sure the matching data file in <code>assets/js/data/</code> is saved.</p>
        <a class="btn" href="index.html">← Back to Dashboard</a>
      </div></div>`;
    return;
  }

  document.documentElement.style.setProperty("--accent", tool.accent || "#2e7d32");
  document.title = `${tool.title} (${tool.tier}) — EcoTools`;
  elTitle.textContent = tool.title;
  document.getElementById("tool-tier-badge").textContent = tool.tierLabel || tool.tier;
  document.getElementById("tool-ref").textContent = tool.reference ? `Reference: ${tool.reference}` : "Introductory field assessment";

  if (tool.partnerId && window.ECO_TOOLS[tool.partnerId]) {
    const sw = document.getElementById("level-switch");
    sw.hidden = false;
    const basicId = tool.tier === "Basic" ? tool.id : tool.partnerId;
    const advId = tool.tier === "Advanced" ? tool.id : tool.partnerId;
    sw.innerHTML = `
      <a href="tool.html?id=${encodeURIComponent(basicId)}" class="${tool.id === basicId ? "active" : ""}">Basic</a>
      <a href="tool.html?id=${encodeURIComponent(advId)}" class="${tool.id === advId ? "active" : ""}">Advanced</a>
    `;
  }

  const state = tool.components.map((c, idx) => ({
    ...c,
    selected: idx < (tool.defaultCount || 6),
    value: 3
  }));

  let radarChart = null;
  let barChart = null;

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    setTimeout(() => t.classList.remove("show"), 2400);
  }

  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    document.getElementById("theme-btn").textContent = dark ? "☀️ Light" : "🌙 Dark";
    updateChartTheme();
  }

  function initTheme() {
    const saved = localStorage.getItem("ecotools_theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved ? saved === "dark" : prefersDark);
  }

  function active() { return state.filter(c => c.selected); }

  function calcScore() {
    const list = active();
    if (!list.length) return 0;
    const total = list.reduce((s, c) => s + c.value, 0);
    return Math.round((total / (list.length * 5)) * 100);
  }

  function bandInfo(score) {
    if (score >= 80) return { label: "Excellent Condition", color: "#0288d1" };
    if (score >= 65) return { label: "Good Condition", color: "#2e7d32" };
    if (score >= 45) return { label: "Fair / Moderate Stress", color: "#ed6c02" };
    if (score >= 25) return { label: "Poor Condition", color: "#e65100" };
    return { label: "Critical / Severely Degraded", color: "#d32f2f" };
  }

  function valColor(v, alpha = 0.75) {
    if (v >= 4) return `rgba(2, 136, 209, ${alpha})`;
    if (v >= 3) return `rgba(46, 125, 50, ${alpha})`;
    if (v >= 2) return `rgba(237, 108, 2, ${alpha})`;
    return `rgba(211, 47, 47, ${alpha})`;
  }

  function renderComponentSelector() {
    const box = document.getElementById("comp-list");
    box.innerHTML = state.map((c, i) => `
      <label class="comp-check ${c.selected ? "active" : ""}">
        <input type="checkbox" data-i="${i}" ${c.selected ? "checked" : ""} />
        <div>
          <strong>${escapeHtml(c.name)}</strong>
          <small>${escapeHtml(c.description)}</small>
        </div>
      </label>
    `).join("");

    box.querySelectorAll("input").forEach(inp => {
      inp.addEventListener("change", (e) => {
        const i = Number(e.target.dataset.i);
        if (!e.target.checked && active().length <= 1) {
          e.target.checked = true;
          showToast("Keep at least 1 component selected.");
          return;
        }
        state[i].selected = e.target.checked;
        renderComponentSelector();
        renderSliders();
        updateAll();
      });
    });
  }

  function renderSliders() {
    const box = document.getElementById("sliders-list");
    box.innerHTML = active().map(c => {
      const idx = state.indexOf(c);
      return `
        <div class="slider-card">
          <div class="slider-head">
            <span>${escapeHtml(c.name)}</span>
            <span class="score-pill" id="pill-${idx}">${c.value} / 5</span>
          </div>
          <input class="range-input" type="range" min="0" max="5" step="1" value="${c.value}" data-i="${idx}" aria-label="${escapeHtml(c.name)}" />
          <div class="active-criterion" id="crit-${idx}">${escapeHtml(c.criteria[c.value])}</div>
          <button class="rubric-toggle" type="button" data-rubric="${idx}">Show full 0–5 scoring rubric ▾</button>
          <div class="rubric-list" id="rubric-${idx}">
            ${c.criteria.map((txt, score) => `
              <div class="rubric-row ${score === c.value ? "current" : ""}" data-score="${score}">
                <strong>${score}/5:</strong> ${escapeHtml(txt)}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }).join("");

    box.querySelectorAll(".range-input").forEach(slider => {
      slider.addEventListener("input", (e) => {
        const i = Number(e.target.dataset.i);
        const val = Number(e.target.value);
        state[i].value = val;
        document.getElementById(`pill-${i}`).textContent = `${val} / 5`;
        document.getElementById(`crit-${i}`).textContent = state[i].criteria[val];
        document.querySelectorAll(`#rubric-${i} .rubric-row`).forEach(row => {
          row.classList.toggle("current", Number(row.dataset.score) === val);
        });
        updateAll();
      });
    });

    box.querySelectorAll(".rubric-toggle").forEach(btn => {
      btn.addEventListener("click", () => {
        const list = document.getElementById(`rubric-${btn.dataset.rubric}`);
        const open = list.classList.toggle("open");
        btn.textContent = open ? "Hide scoring rubric ▴" : "Show full 0–5 scoring rubric ▾";
      });
    });
  }

  function initCharts() {
    if (typeof window.Chart === "undefined") {
      console.warn("Chart.js did not load; charts disabled.");
      return;
    }
    const rCtx = document.getElementById("radar-chart").getContext("2d");
    const bCtx = document.getElementById("bar-chart").getContext("2d");

    radarChart = new Chart(rCtx, {
      type: "radar",
      data: {
        labels: [],
        datasets: [
          { label: "Current Site", data: [], backgroundColor: "rgba(46,125,50,0.22)", borderColor: tool.accent || "#2e7d32", borderWidth: 2 },
          { label: "Target (4/5)", data: [], backgroundColor: "rgba(2,136,209,0.06)", borderColor: "rgba(2,136,209,0.55)", borderDash: [5, 5], borderWidth: 1.5, pointRadius: 0 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, backdropColor: "transparent" } } }
      }
    });

    barChart = new Chart(bCtx, {
      type: "bar",
      data: { labels: [], datasets: [{ label: "Score (0–5)", data: [], backgroundColor: [], borderRadius: 6 }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { min: 0, max: 5, ticks: { stepSize: 1 } } }
      }
    });
  }

  function updateChartTheme(forceLight = false) {
    if (!radarChart || !barChart) return;
    const dark = !forceLight && document.body.classList.contains("dark");
    const grid = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.1)";
    const text = dark ? "#ecf3ee" : "#1c2820";

    radarChart.options.scales.r.grid.color = grid;
    radarChart.options.scales.r.angleLines.color = grid;
    radarChart.options.scales.r.pointLabels.color = text;
    radarChart.options.scales.r.ticks.color = text;
    radarChart.options.plugins.legend = { labels: { color: text } };

    barChart.options.scales.y.grid.color = grid;
    barChart.options.scales.y.ticks.color = text;
    barChart.options.scales.x.ticks.color = text;

    radarChart.update("none");
    barChart.update("none");
  }

  function updateAll() {
    const list = active();
    const score = calcScore();
    const band = bandInfo(score);

    document.getElementById("overall-score").textContent = `${score}%`;
    document.getElementById("overall-band").textContent = band.label;
    document.getElementById("score-hero").style.background = `linear-gradient(135deg, ${band.color}, ${tool.accent || band.color})`;

    if (radarChart && barChart) {
      radarChart.data.labels = list.map(c => c.name);
      radarChart.data.datasets[0].data = list.map(c => c.value);
      radarChart.data.datasets[1].data = list.map(() => 4);

      barChart.data.labels = list.map(c => c.name);
      barChart.data.datasets[0].data = list.map(c => c.value);
      barChart.data.datasets[0].backgroundColor = list.map(c => valColor(c.value, 0.8));

      radarChart.update();
      barChart.update();
    }

    const recs = [...list].sort((a, b) => a.value - b.value);
    const needAction = recs.filter(c => c.value <= 3);
    const recGrid = document.getElementById("rec-grid");
    recGrid.innerHTML = needAction.length ? needAction.map(c => {
      const cls = c.value < 2 ? "critical" : "warning";
      const tag = c.value < 2 ? "Urgent Action" : "Improvement Needed";
      return `
        <div class="rec-card ${cls}">
          <strong>${escapeHtml(c.name)} (${c.value}/5) — ${tag}</strong>
          <p style="margin:0.4rem 0 0; font-size:0.88rem;">${escapeHtml(c.recommendation)}</p>
        </div>
      `;
    }).join("") : `
      <div class="rec-card">
        <strong>All Components Performing Well</strong>
        <p style="margin:0.4rem 0 0; font-size:0.88rem;">Continue routine seasonal monitoring to track baseline condition.</p>
      </div>
    `;
  }

  function applyPreset(presetObj) {
    if (!presetObj) return;
    state.forEach(c => {
      if (Object.prototype.hasOwnProperty.call(presetObj, c.name)) {
        c.selected = true;
        c.value = presetObj[c.name];
      }
    });
    renderComponentSelector();
    renderSliders();
    updateAll();
  }

  function buildPayload() {
    const score = calcScore();
    return {
      id: Date.now().toString(),
      toolId: tool.id,
      toolTitle: tool.title,
      tier: tool.tier,
      date: new Date().toISOString(),
      siteName: document.getElementById("site-name").value.trim() || `${tool.title} Site`,
      observer: document.getElementById("observer-name").value.trim(),
      notes: document.getElementById("site-notes").value.trim(),
      overallScore: score,
      band: bandInfo(score).label,
      components: active().map(c => ({
        name: c.name,
        category: c.category,
        value: c.value,
        criterion: c.criteria[c.value],
        recommendation: c.recommendation
      }))
    };
  }

  function loadHistory() {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const mine = all.filter(x => x.toolId === tool.id);
    const box = document.getElementById("tool-history");
    if (!mine.length) {
      box.innerHTML = `<p style="color:var(--text-muted); margin:0.5rem 0 0;">No saved assessments for this tool yet.</p>`;
      return;
    }
    box.innerHTML = mine.map(item => `
      <div class="history-item">
        <div>
          <strong>${escapeHtml(item.siteName)}</strong> — <span>${item.overallScore}% (${escapeHtml(item.band)})</span>
          <div style="font-size:0.82rem; color:var(--text-muted);">${new Date(item.date).toLocaleString()}</div>
        </div>
        <div class="actions">
          <button class="btn btn-sm" data-view="${item.id}" type="button">View</button>
          <button class="btn btn-sm" data-csv="${item.id}" type="button">CSV</button>
          <button class="btn btn-danger btn-sm" data-del="${item.id}" type="button">Delete</button>
        </div>
      </div>
    `).join("");

    box.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => openModal(b.dataset.view)));
    box.querySelectorAll("[data-csv]").forEach(b => b.addEventListener("click", () => {
      const found = all.find(x => x.id === b.dataset.csv);
      if (found) downloadCsv(found);
    }));
    box.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
      const updated = all.filter(x => x.id !== b.dataset.del);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      loadHistory();
      showToast("Assessment deleted.");
    }));
  }

  function openModal(id) {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const item = all.find(x => x.id === id);
    if (!item) return;
    document.getElementById("dialog-title").textContent = `${item.siteName} (${item.overallScore}%)`;
    document.getElementById("dialog-body").innerHTML = `
      <p><strong>Date:</strong> ${new Date(item.date).toLocaleString()} ${item.observer ? `• <strong>Observer:</strong> ${escapeHtml(item.observer)}` : ""}</p>
      ${item.notes ? `<p><strong>Notes:</strong> ${escapeHtml(item.notes)}</p>` : ""}
      <ul>${item.components.map(c => `<li><strong>${escapeHtml(c.name)} (${c.value}/5):</strong> ${escapeHtml(c.criterion)}</li>`).join("")}</ul>
    `;
    document.getElementById("detail-dialog").showModal();
  }

  function csvCell(v) { return `"${String(v ?? "").replace(/"/g, '""')}"`; }

  function downloadCsv(payload) {
    const rows = [
      ["Site", "Tool", "Tier", "Date", "Observer", "Notes", "OverallScore%", "Band", "Component", "Score_0_to_5", "Criterion_Met"],
      ...payload.components.map(c => [
        payload.siteName, payload.toolTitle, payload.tier, payload.date, payload.observer, payload.notes,
        payload.overallScore, payload.band, c.name, c.value, c.criterion
      ])
    ];
    const csv = rows.map(r => r.map(csvCell).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${payload.siteName.replace(/[^a-z0-9]+/gi, "_")}_${payload.toolId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadPdf() {
    if (!window.jspdf) {
      showToast("PDF library unavailable offline — use Print Lab Sheet instead.");
      return;
    }
    const payload = buildPayload();
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text(`${payload.toolTitle} (${payload.tier})`, 14, 18);
    doc.setFontSize(10);
    doc.text(`Site: ${payload.siteName}   |   Date: ${new Date(payload.date).toLocaleString()}`, 14, 26);
    if (payload.observer) doc.text(`Observer: ${payload.observer}`, 14, 32);
    doc.setFontSize(12);
    doc.text(`Overall Score: ${payload.overallScore}% — ${payload.band}`, 14, 40);

    let tableStartY = 48;
    if (radarChart) {
      updateChartTheme(true);
      const chartImg = document.getElementById("radar-chart").toDataURL("image/png", 1.0);
      updateChartTheme(false);
      doc.addImage(chartImg, "PNG", 50, 46, 110, 82);
      tableStartY = 134;
    }

    doc.autoTable({
      startY: tableStartY,
      head: [["Component", "Score", "Criterion Met"]],
      body: payload.components.map(c => [c.name, `${c.value}/5`, c.criterion]),
      styles: { fontSize: 9, cellPadding: 2.5 },
      columnStyles: { 0: { cellWidth: 42 }, 1: { cellWidth: 18 } }
    });

    const low = payload.components.filter(c => c.value <= 3);
    if (low.length) {
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 8,
        head: [["Priority Recommendations"]],
        body: low.map(c => [`${c.name} (${c.value}/5): ${c.recommendation}`]),
        styles: { fontSize: 9, cellPadding: 2.5 }
      });
    }

    doc.save(`${payload.siteName.replace(/[^a-z0-9]+/gi, "_")}_${payload.toolId}.pdf`);
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  }

  document.getElementById("theme-btn").addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    localStorage.setItem("ecotools_theme", dark ? "dark" : "light");
    applyTheme(dark);
  });

  document.getElementById("reset-btn").addEventListener("click", () => {
    state.forEach((c, i) => { c.selected = i < (tool.defaultCount || 6); c.value = 3; });
    renderComponentSelector();
    renderSliders();
    updateAll();
    showToast("Reset to defaults.");
  });

  document.getElementById("preset-healthy").addEventListener("click", () => { applyPreset(tool.presets?.healthy); showToast("Loaded healthy reference example."); });
  document.getElementById("preset-degraded").addEventListener("click", () => { applyPreset(tool.presets?.degraded); showToast("Loaded degraded site example."); });

  document.getElementById("save-btn").addEventListener("click", () => {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    all.unshift(buildPayload());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    loadHistory();
    showToast("Assessment saved!");
  });

  document.getElementById("csv-btn").addEventListener("click", () => downloadCsv(buildPayload()));
  document.getElementById("pdf-btn").addEventListener("click", downloadPdf);
  document.getElementById("print-btn").addEventListener("click", () => window.print());
  document.getElementById("dialog-close").addEventListener("click", () => document.getElementById("detail-dialog").close());
  document.getElementById("clear-tool-btn").addEventListener("click", () => {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]").filter(x => x.toolId !== tool.id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    loadHistory();
    showToast("Cleared history for this tool.");
  });

  // Render UI first so nothing can block components/sliders from showing
  renderComponentSelector();
  renderSliders();
  try { initCharts(); } catch (err) { console.error("Chart init error:", err); }
  initTheme();
  updateAll();
  loadHistory();
})();
