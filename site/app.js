(() => {
  const { courses, dv } = window.EDU_DATA;
  const ml = window.ML_DATA;
  const mlMcqs = window.ML_MCQS || [];
  const gis = window.GIS_DATA;
  const gisAr = window.GIS_AR || null;
  const gisSources = window.GIS_SOURCES || [];
  const i18n = window.EDU_I18N || {};

  // Language toggle (EN / AR)
  let lang = localStorage.getItem("eduhelper_lang") || "en";
  const langBtn = document.getElementById("langToggle");
  function t(key) {
    return (i18n[lang] && i18n[lang][key]) || (i18n.en && i18n.en[key]) || key;
  }
  function applyLangChrome() {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (langBtn) langBtn.textContent = lang === "ar" ? "🌐 English" : "🌐 عربي";
    const sub = document.querySelector(".brand-sub");
    if (sub) sub.textContent = t("brandSub");
    const navHub = document.querySelector('.nav-btn[data-view="hub"]');
    const navMl = document.querySelector('.nav-btn[data-view="ml"]');
    const navDv = document.querySelector('.nav-btn[data-view="dv"]');
    const navGis = document.querySelector('.nav-btn[data-view="gis"]');
    if (navHub) navHub.textContent = t("navHub");
    if (navMl) navMl.innerHTML = `${t("navMl")} <span class="pill pill-live">${t("ready")}</span>`;
    if (navDv) navDv.innerHTML = `${t("navDv")} <span class="pill pill-live">${t("ready")}</span>`;
    if (navGis) navGis.innerHTML = `${t("navGis")} <span class="pill pill-live">${t("ready")}</span>`;

    const hubHeaders = document.querySelectorAll("#view-hub .section-header");
    if (hubHeaders[0]) {
      hubHeaders[0].querySelector("h2").textContent = t("schedTitle");
      hubHeaders[0].querySelector(".muted").textContent = t("schedSub");
    }
    if (hubHeaders[1]) {
      hubHeaders[1].querySelector("h2").textContent = t("coursesTitle");
      hubHeaders[1].querySelector(".muted").textContent = t("coursesSub");
    }
    const ths = document.querySelectorAll("#scheduleTable thead th");
    if (ths.length === 5) {
      ths[0].textContent = t("thDate");
      ths[1].textContent = t("thCountdown");
      ths[2].textContent = t("thCourse");
      ths[3].textContent = t("thStatus");
      ths[4].textContent = t("thAction");
    }
    const gisH1 = document.querySelector("#view-gis h1");
    if (gisH1) gisH1.textContent = t("gisTitle");
    const gTabs = (i18n[lang] && i18n[lang].gisTabs) || {};
    document.querySelectorAll("#gisTabs .tab-btn").forEach((b) => {
      if (gTabs[b.dataset.tab]) b.textContent = gTabs[b.dataset.tab];
    });
    const mTabs = (i18n[lang] && i18n[lang].mlTabs) || {};
    document.querySelectorAll("#mlTabs .tab-btn").forEach((b) => {
      if (mTabs[b.dataset.tab]) b.textContent = mTabs[b.dataset.tab];
    });
    const dTabs = (i18n[lang] && i18n[lang].dvTabs) || {};
    document.querySelectorAll("#dvTabs .tab-btn").forEach((b) => {
      if (dTabs[b.dataset.tab]) b.textContent = dTabs[b.dataset.tab];
    });
    const gs = document.getElementById("gisSearch");
    if (gs) gs.placeholder = t("gisSearch");
  }
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      lang = lang === "en" ? "ar" : "en";
      localStorage.setItem("eduhelper_lang", lang);
      applyLangChrome();
      renderSchedule();
      renderCourseGrid();
      renderGISTab();
    });
  }

  // Theme toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("eduhelper_theme") || "dark";
  root.setAttribute("data-theme", savedTheme);
  themeBtn.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("eduhelper_theme", next);
    themeBtn.textContent = next === "dark" ? "☀️" : "🌙";
  });

  // View switching
  const views = {
    hub: document.getElementById("view-hub"),
    ml: document.getElementById("view-ml"),
    dv: document.getElementById("view-dv"),
    gis: document.getElementById("view-gis")
  };
  const navBtns = document.querySelectorAll(".nav-btn[data-view]");
  function switchView(name) {
    Object.entries(views).forEach(([k, el]) => el.classList.toggle("active", k === name));
    navBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  navBtns.forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
  document.getElementById("brandHome").addEventListener("click", () => switchView("hub"));
  document.querySelectorAll("[data-jump]").forEach((el) =>
    el.addEventListener("click", () => switchView(el.dataset.jump))
  );

  // Countdown helper
  function daysUntil(isoDate) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(isoDate + "T00:00:00");
    return Math.round((target - today) / 86400000);
  }
  function formatCountdown(days) {
    if (days < 0) return `<span class="pill pill-soon">Passed</span>`;
    if (days === 0) return `<span class="pill pill-urgent">Today!</span>`;
    if (days <= 10) return `<span class="pill pill-urgent">In ${days}d</span>`;
    if (days <= 20) return `<span class="pill pill-warn">In ${days}d</span>`;
    return `<span class="pill pill-accent">In ${days}d</span>`;
  }

  // Schedule table
  const scheduleTbody = document.querySelector("#scheduleTable tbody");
  function renderSchedule() {
    scheduleTbody.innerHTML = courses.map((c) => `
      <tr>
        <td><strong>${c.dateLabel}</strong><div class="muted" style="font-size:0.78rem;">${c.time}</div></td>
        <td>${formatCountdown(daysUntil(c.date))}</td>
        <td><strong>${c.name}</strong></td>
        <td>${c.ready ? '<span class="pill pill-live">Guide Ready</span>' : '<span class="pill pill-soon">Coming Soon</span>'}</td>
        <td>${c.ready ? `<button class="btn btn-primary btn-sm" data-open-course="${c.id}">Study →</button>` : `<span class="muted" style="font-size:0.8rem;">—</span>`}</td>
      </tr>
    `).join("");
    scheduleTbody.querySelectorAll("[data-open-course]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.openCourse)));
  }
  renderSchedule();

  // Course Directory Grid
  function renderCourseGrid() {
    document.getElementById("courseGrid").innerHTML = courses.map((c) => `
      <article class="course-card">
        <div class="course-card-head">
          <h3>${c.name}</h3>
          ${c.ready ? `<span class="pill pill-live">${t("ready")}</span>` : `<span class="pill pill-soon">${t("soon")}</span>`}
        </div>
        <div class="course-meta">${c.dateLabel} · ${c.time}</div>
        <div class="course-note">${c.note}</div>
        ${c.ready ? `<div style="margin-top:auto;padding-top:0.35rem;"><button class="btn btn-primary btn-sm" data-open-course="${c.id}">${t("openGuideBtn")}</button></div>` : ''}
      </article>
    `).join("");
    document.querySelectorAll("#courseGrid [data-open-course]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.openCourse)));
  }
  renderCourseGrid();

  // ==================== DATA VISUALIZATION TABS ====================
  let currentTab = "lectures";
  let searchQuery = "";
  let qaFilter = "all";
  let quizAnswers = {};

  const dvTabContent = document.getElementById("dvTabContent");
  const dvTabs = document.querySelectorAll("#dvTabs .tab-btn");
  const dvSearch = document.getElementById("dvSearch");

  function matchesSearch(text) {
    if (!searchQuery) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  }

  function renderDVTab() {
    if (currentTab === "lectures") {
      const items = dv.lectures.filter((lec) =>
        matchesSearch(lec.title + " " + lec.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      dvTabContent.innerHTML = items.length ? items.map((lec) => `
        <div class="card">
          <h3>${lec.title} <span class="pill pill-accent">${lec.badge}</span></h3>
          ${lec.sections.map((s) => `<h4>${s.heading}</h4>${s.html}`).join("")}
        </div>
      `).join("") : `<div class="card">No lecture notes matched "<strong>${searchQuery}</strong>".</div>`;
    }

    else if (currentTab === "recordings") {
      const items = (dv.recordings || []).filter((r) => matchesSearch(r.title + " " + r.body));
      dvTabContent.innerHTML = items.length ? items.map((r) => `
        <div class="card">
          <h3>${r.title} <span class="pill pill-live">${r.badge}</span></h3>
          ${r.body}
        </div>
      `).join("") : `<div class="card">No lecture recording notes matched "<strong>${searchQuery}</strong>".</div>`;
    }

    else if (currentTab === "python") {
      const items = dv.python.filter((p) => matchesSearch(p.title + " " + p.body));
      dvTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card"><h3>${p.title}</h3>${p.body}</div>
      `).join("") : `<div class="card">No Python notes matched "<strong>${searchQuery}</strong>".</div>`;
    }

    else if (currentTab === "formulas") {
      const items = dv.formulas.filter((f) => matchesSearch(f.name + " " + f.expr + " " + f.note));
      dvTabContent.innerHTML = `
        <div class="formula-grid">
          ${items.map((f) => `
            <div class="formula-card">
              <div class="formula-name">${f.name}</div>
              <div class="formula-expr">${f.expr}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    else if (currentTab === "problems") {
      const items = dv.problems.filter((p) => matchesSearch(p.title + " " + p.body));
      dvTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-live">${p.tag}</span></h3>
          ${p.body}
        </div>
      `).join("") : `<div class="card">No solved problems matched "<strong>${searchQuery}</strong>".</div>`;
    }

    else if (currentTab === "qa") {
      const tierBadge = {
        past: '<span class="pill pill-urgent">Past Exam ✅</span>',
        prof: '<span class="pill pill-accent">Core List 📋</span>',
        high: '<span class="pill pill-warn">High Yield ⭐</span>',
        bonus: '<span class="pill pill-soon">Bonus 💡</span>'
      };
      const items = dv.qa.filter((item) =>
        (qaFilter === "all" || item.tier === qaFilter) && matchesSearch(item.q + " " + item.a)
      );
      dvTabContent.innerHTML = `
        <div class="filter-row">
          ${[
            ["all", `All (${dv.qa.length})`],
            ["past", `Past Exam (${dv.qa.filter(x => x.tier === "past").length})`],
            ["prof", `Core List (${dv.qa.filter(x => x.tier === "prof").length})`],
            ["high", `High Yield (${dv.qa.filter(x => x.tier === "high").length})`],
            ["bonus", `Bonus (${dv.qa.filter(x => x.tier === "bonus").length})`]
          ].map(([k, lbl]) => `<button class="tab-btn ${qaFilter === k ? "active" : ""}" data-qa-filter="${k}">${lbl}</button>`).join("")}
        </div>
        ${items.map((item, idx) => `
          <div class="qa-item ${idx < 3 ? "open" : ""}">
            <button class="qa-head">
              <span>Q${item.id}. ${item.q}</span>
              <span>${tierBadge[item.tier]}</span>
            </button>
            <div class="qa-body">${item.a}</div>
          </div>
        `).join("")}
      `;
      dvTabContent.querySelectorAll("[data-qa-filter]").forEach((b) =>
        b.addEventListener("click", () => { qaFilter = b.dataset.qaFilter; renderDVTab(); })
      );
      dvTabContent.querySelectorAll(".qa-head").forEach((h) =>
        h.addEventListener("click", () => h.parentElement.classList.toggle("open"))
      );
    }

    else if (currentTab === "quiz") {
      const answered = Object.keys(quizAnswers).length;
      const score = Object.entries(quizAnswers).filter(([i, v]) => dv.quiz[i].ans === v).length;
      dvTabContent.innerHTML = `
        <div class="quiz-scorebar">
          <div><strong>Score:</strong> ${score} / ${dv.quiz.length} <span class="muted">(${answered} answered)</span></div>
          <button class="btn btn-ghost btn-sm" id="resetQuiz">Reset Quiz</button>
        </div>
        ${dv.quiz.map((item, i) => {
          const picked = quizAnswers[i];
          const isDone = picked !== undefined;
          return `
            <div class="quiz-card">
              <div class="quiz-q">${i + 1}. ${item.q}</div>
              <div class="quiz-opts">
                ${item.opts.map((opt, j) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (j === item.ans) cls += " correct";
                    else if (j === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-q="${i}" data-o="${j}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + j)}. ${opt}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">💡 ${item.exp}</div>
            </div>
          `;
        }).join("")}
      `;
      document.getElementById("resetQuiz").addEventListener("click", () => { quizAnswers = {}; renderDVTab(); });
      dvTabContent.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          quizAnswers[Number(btn.dataset.q)] = Number(btn.dataset.o);
          renderDVTab();

  // ==================== MACHINE LEARNING TABS ====================
  let mlTab = "alerts";
  let mlQuery = "";
  let mlPartFilter = "All";
  let mlStudyMode = false;
  let mlShuffleOpts = false;
  let mlAnswers = {};
  let mlOptionOrders = {};

  const mlTabContent = document.getElementById("mlTabContent");
  const mlTabs = document.querySelectorAll("#mlTabs .tab-btn");
  const mlSearch = document.getElementById("mlSearch");

  function mlMatches(text) {
    if (!mlQuery) return true;
    return text.toLowerCase().includes(mlQuery.toLowerCase());
  }

  function getOptOrder(key) {
    if (!mlShuffleOpts) return [0, 1, 2, 3];
    if (!mlOptionOrders[key]) {
      const arr = [0, 1, 2, 3];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      mlOptionOrders[key] = arr;
    }
    return mlOptionOrders[key];
  }

  function renderMLTab() {
    if (!ml || !mlTabContent) return;

    if (mlTab === "alerts") {
      const items = ml.alerts.filter((a) => mlMatches(a.title + " " + a.body));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-urgent">${a.badge}</span></h3>
          ${a.body}
        </div>
      `).join("") : `<div class="card">No alerts matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "parts") {
      const items = ml.parts.filter((p) =>
        mlMatches(p.title + " " + p.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-accent">${p.badge}</span></h3>
          ${p.sections.map((s) => `<h4>${s.heading}</h4>${s.html}`).join("")}
        </div>
      `).join("") : `<div class="card">No summary sections matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "algorithms") {
      const items = ml.algorithms.filter((a) => mlMatches(a.title + " " + a.steps.join(" ")));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-live">Essay Ready</span></h3>
          <ol>${a.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
        </div>
      `).join("") : `<div class="card">No algorithms matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "formulas") {
      const items = ml.formulas.filter((f) => mlMatches(f.name + " " + f.expr + " " + f.note));
      mlTabContent.innerHTML = `
        <div class="formula-grid">
          ${items.map((f) => `
            <div class="formula-card">
              <div class="formula-name">${f.name}</div>
              <div class="formula-expr">${f.expr}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    else if (mlTab === "problems") {
      const items = ml.problems.filter((p) => mlMatches(p.title + " " + p.body));
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-live">${p.tag}</span></h3>
          ${p.body}
        </div>
      `).join("") : `<div class="card">No problems matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "mcqs") {
      const filtered = mlMcqs.filter((item) =>
        (mlPartFilter === "All" || item.part === mlPartFilter) &&
        mlMatches(item.q + " " + item.opts.join(" ") + " " + item.exp)
      );
      const answeredCount = Object.keys(mlAnswers).length;
      const correctCount = Object.entries(mlAnswers).filter(([k, v]) => {
        const [part, num] = k.split("::");
        const found = mlMcqs.find((x) => x.part === part && String(x.num) === num);
        return found && found.ans === v;
      }).length;

      mlTabContent.innerHTML = `
        <div class="quiz-scorebar" style="flex-wrap:wrap;gap:0.6rem;">
          <div><strong>Score:</strong> ${correctCount} / ${answeredCount} answered <span class="muted">(Showing ${filtered.length} of ${mlMcqs.length} official MCQs)</span></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" id="toggleMlStudy">${mlStudyMode ? "Quiz Mode" : "Show All Answers"}</button>
            <button class="btn btn-ghost btn-sm" id="toggleMlShuffle">${mlShuffleOpts ? "Unshuffle Options" : "Shuffle Options"}</button>
            <button class="btn btn-ghost btn-sm" id="resetMlQuiz">Reset Score</button>
          </div>
        </div>
        <div class="filter-row">
          ${[
            ["All", "All (140)"],
            ["Part I", "Part I (80)"],
            ["Part II", "Part II (40)"],
            ["Part III", "Part III (20)"]
          ].map(([k, lbl]) => `<button class="tab-btn ${mlPartFilter === k ? "active" : ""}" data-ml-part="${k}">${lbl}</button>`).join("")}
        </div>
        ${filtered.map((item) => {
          const key = `${item.part}::${item.num}`;
          const picked = mlAnswers[key];
          const isDone = mlStudyMode || picked !== undefined;
          const order = getOptOrder(key);
          return `
            <div class="quiz-card">
              <div class="quiz-q"><span class="pill pill-accent" style="margin-right:0.4rem;">${item.part} · Q${item.num}</span> ${item.q}</div>
              <div class="quiz-opts">
                ${order.map((origIdx, dispIdx) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (origIdx === item.ans) cls += " correct";
                    else if (origIdx === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-ml-key="${key}" data-ml-opt="${origIdx}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + dispIdx)}. ${item.opts[origIdx]}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">💡 ${item.exp}</div>
            </div>
          `;
        }).join("")}
      `;

      document.getElementById("toggleMlStudy").addEventListener("click", () => { mlStudyMode = !mlStudyMode; renderMLTab(); });
      document.getElementById("toggleMlShuffle").addEventListener("click", () => { mlShuffleOpts = !mlShuffleOpts; mlOptionOrders = {}; renderMLTab(); });
      document.getElementById("resetMlQuiz").addEventListener("click", () => { mlAnswers = {}; renderMLTab(); });
      mlTabContent.querySelectorAll("[data-ml-part]").forEach((b) =>
        b.addEventListener("click", () => { mlPartFilter = b.dataset.mlPart; renderMLTab(); })
      );
      mlTabContent.querySelectorAll("[data-ml-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mlAnswers[btn.dataset.mlKey] = Number(btn.dataset.mlOpt);
          renderMLTab();
        });
      });
    }
  }

  mlTabs.forEach((b) => {
    b.addEventListener("click", () => {
      mlTab = b.dataset.tab;
      mlTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderMLTab();
    });
  });
  if (mlSearch) {
    mlSearch.addEventListener("input", (e) => {
      mlQuery = e.target.value.trim();
      renderMLTab();
    });
  }
  renderMLTab();
        });
      });
    }

    else if (currentTab === "resources") {
      dvTabContent.innerHTML = `
        <div class="card">
          <h3>2026 Midterm &amp; Past Final Exam Question 3 Sheets <span class="pill pill-urgent">Must Practice</span></h3>
          <h4>2026 Midterm (3 Essay Questions)</h4>
          <ol>
            <li><strong>Asymmetric Binary / Jaccard Dissimilarity:</strong> <code>Anna, Ben, Clara</code> table (Smoking, Allergy, Symptom-A/B/C) → compute Jaccard dissimilarity for each pair &amp; summarize in a dissimilarity matrix (see <em>Solved Problems</em> tab).</li>
            <li><strong>Describe Graphic Displays of Basic Statistical Descriptions.</strong></li>
            <li><strong>How to measure Distance on Numeric Data &amp; Write Special Cases of Minkowski Distance</strong> (<code>L₁, L₂, L∞</code>).</li>
          </ol>
          <h4>Past Final Exam — Question 3 Samples (15 Marks)</h4>
          <ul>
            <li><strong>Sample A:</strong> (1) Describe Graphic Displays of Basic Statistical Descriptions · (2) Python Pandas/Matplotlib code on <code>df_canada</code> to plot multiple countries as <strong>Bar &amp; Histogram</strong> · (3) Explain <strong>Data Visual Analytic Pipeline</strong> with figure · (4) List Basic Statistical Descriptions &amp; Measuring Central Tendency.</li>
            <li><strong>Sample B:</strong> (1) List Graphic Displays with short description · (2) Define <strong>Similarity, Dissimilarity, and Proximity</strong> · (3) Python Pandas/Matplotlib code on <code>df_canada</code> to plot multiple countries as <strong>Line &amp; Histogram</strong>.</li>
            <li><strong>Recall (2026):</strong> 10–20 conceptual MCQs + Jaccard dissimilarity matrix + 4-country transpose &amp; box plots + dispersion/central tendency + Analytic Pipeline + Minkowski special cases.</li>
          </ul>
        </div>
        <div class="link-list">
          ${dv.links.map((l) => `
            <a class="link-card" href="${l.url}" target="_blank" rel="noopener">
              <strong>${l.title} ↗</strong>
              <span>${l.desc}</span>
            </a>
          `).join("")}
        </div>
      `;
    }
  }

  dvTabs.forEach((b) => {
    b.addEventListener("click", () => {
      currentTab = b.dataset.tab;
      dvTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderDVTab();

  // ==================== MACHINE LEARNING TABS ====================
  let mlTab = "alerts";
  let mlQuery = "";
  let mlPartFilter = "All";
  let mlStudyMode = false;
  let mlShuffleOpts = false;
  let mlAnswers = {};
  let mlOptionOrders = {};

  const mlTabContent = document.getElementById("mlTabContent");
  const mlTabs = document.querySelectorAll("#mlTabs .tab-btn");
  const mlSearch = document.getElementById("mlSearch");

  function mlMatches(text) {
    if (!mlQuery) return true;
    return text.toLowerCase().includes(mlQuery.toLowerCase());
  }

  function getOptOrder(key) {
    if (!mlShuffleOpts) return [0, 1, 2, 3];
    if (!mlOptionOrders[key]) {
      const arr = [0, 1, 2, 3];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      mlOptionOrders[key] = arr;
    }
    return mlOptionOrders[key];
  }

  function renderMLTab() {
    if (!ml || !mlTabContent) return;

    if (mlTab === "alerts") {
      const items = ml.alerts.filter((a) => mlMatches(a.title + " " + a.body));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-urgent">${a.badge}</span></h3>
          ${a.body}
        </div>
      `).join("") : `<div class="card">No alerts matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "parts") {
      const items = ml.parts.filter((p) =>
        mlMatches(p.title + " " + p.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-accent">${p.badge}</span></h3>
          ${p.sections.map((s) => `<h4>${s.heading}</h4>${s.html}`).join("")}
        </div>
      `).join("") : `<div class="card">No summary sections matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "algorithms") {
      const items = ml.algorithms.filter((a) => mlMatches(a.title + " " + a.steps.join(" ")));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-live">Essay Ready</span></h3>
          <ol>${a.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
        </div>
      `).join("") : `<div class="card">No algorithms matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "formulas") {
      const items = ml.formulas.filter((f) => mlMatches(f.name + " " + f.expr + " " + f.note));
      mlTabContent.innerHTML = `
        <div class="formula-grid">
          ${items.map((f) => `
            <div class="formula-card">
              <div class="formula-name">${f.name}</div>
              <div class="formula-expr">${f.expr}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    else if (mlTab === "problems") {
      const items = ml.problems.filter((p) => mlMatches(p.title + " " + p.body));
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-live">${p.tag}</span></h3>
          ${p.body}
        </div>
      `).join("") : `<div class="card">No problems matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "mcqs") {
      const filtered = mlMcqs.filter((item) =>
        (mlPartFilter === "All" || item.part === mlPartFilter) &&
        mlMatches(item.q + " " + item.opts.join(" ") + " " + item.exp)
      );
      const answeredCount = Object.keys(mlAnswers).length;
      const correctCount = Object.entries(mlAnswers).filter(([k, v]) => {
        const [part, num] = k.split("::");
        const found = mlMcqs.find((x) => x.part === part && String(x.num) === num);
        return found && found.ans === v;
      }).length;

      mlTabContent.innerHTML = `
        <div class="quiz-scorebar" style="flex-wrap:wrap;gap:0.6rem;">
          <div><strong>Score:</strong> ${correctCount} / ${answeredCount} answered <span class="muted">(Showing ${filtered.length} of ${mlMcqs.length} official MCQs)</span></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" id="toggleMlStudy">${mlStudyMode ? "Quiz Mode" : "Show All Answers"}</button>
            <button class="btn btn-ghost btn-sm" id="toggleMlShuffle">${mlShuffleOpts ? "Unshuffle Options" : "Shuffle Options"}</button>
            <button class="btn btn-ghost btn-sm" id="resetMlQuiz">Reset Score</button>
          </div>
        </div>
        <div class="filter-row">
          ${[
            ["All", "All (140)"],
            ["Part I", "Part I (80)"],
            ["Part II", "Part II (40)"],
            ["Part III", "Part III (20)"]
          ].map(([k, lbl]) => `<button class="tab-btn ${mlPartFilter === k ? "active" : ""}" data-ml-part="${k}">${lbl}</button>`).join("")}
        </div>
        ${filtered.map((item) => {
          const key = `${item.part}::${item.num}`;
          const picked = mlAnswers[key];
          const isDone = mlStudyMode || picked !== undefined;
          const order = getOptOrder(key);
          return `
            <div class="quiz-card">
              <div class="quiz-q"><span class="pill pill-accent" style="margin-right:0.4rem;">${item.part} · Q${item.num}</span> ${item.q}</div>
              <div class="quiz-opts">
                ${order.map((origIdx, dispIdx) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (origIdx === item.ans) cls += " correct";
                    else if (origIdx === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-ml-key="${key}" data-ml-opt="${origIdx}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + dispIdx)}. ${item.opts[origIdx]}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">💡 ${item.exp}</div>
            </div>
          `;
        }).join("")}
      `;

      document.getElementById("toggleMlStudy").addEventListener("click", () => { mlStudyMode = !mlStudyMode; renderMLTab(); });
      document.getElementById("toggleMlShuffle").addEventListener("click", () => { mlShuffleOpts = !mlShuffleOpts; mlOptionOrders = {}; renderMLTab(); });
      document.getElementById("resetMlQuiz").addEventListener("click", () => { mlAnswers = {}; renderMLTab(); });
      mlTabContent.querySelectorAll("[data-ml-part]").forEach((b) =>
        b.addEventListener("click", () => { mlPartFilter = b.dataset.mlPart; renderMLTab(); })
      );
      mlTabContent.querySelectorAll("[data-ml-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mlAnswers[btn.dataset.mlKey] = Number(btn.dataset.mlOpt);
          renderMLTab();
        });
      });
    }
  }

  mlTabs.forEach((b) => {
    b.addEventListener("click", () => {
      mlTab = b.dataset.tab;
      mlTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderMLTab();
    });
  });
  if (mlSearch) {
    mlSearch.addEventListener("input", (e) => {
      mlQuery = e.target.value.trim();
      renderMLTab();
    });
  }
  renderMLTab();
    });
  });
  dvSearch.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderDVTab();

  // ==================== MACHINE LEARNING TABS ====================
  let mlTab = "alerts";
  let mlQuery = "";
  let mlPartFilter = "All";
  let mlStudyMode = false;
  let mlShuffleOpts = false;
  let mlAnswers = {};
  let mlOptionOrders = {};

  const mlTabContent = document.getElementById("mlTabContent");
  const mlTabs = document.querySelectorAll("#mlTabs .tab-btn");
  const mlSearch = document.getElementById("mlSearch");

  function mlMatches(text) {
    if (!mlQuery) return true;
    return text.toLowerCase().includes(mlQuery.toLowerCase());
  }

  function getOptOrder(key) {
    if (!mlShuffleOpts) return [0, 1, 2, 3];
    if (!mlOptionOrders[key]) {
      const arr = [0, 1, 2, 3];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      mlOptionOrders[key] = arr;
    }
    return mlOptionOrders[key];
  }

  function renderMLTab() {
    if (!ml || !mlTabContent) return;

    if (mlTab === "alerts") {
      const items = ml.alerts.filter((a) => mlMatches(a.title + " " + a.body));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-urgent">${a.badge}</span></h3>
          ${a.body}
        </div>
      `).join("") : `<div class="card">No alerts matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "parts") {
      const items = ml.parts.filter((p) =>
        mlMatches(p.title + " " + p.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-accent">${p.badge}</span></h3>
          ${p.sections.map((s) => `<h4>${s.heading}</h4>${s.html}`).join("")}
        </div>
      `).join("") : `<div class="card">No summary sections matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "algorithms") {
      const items = ml.algorithms.filter((a) => mlMatches(a.title + " " + a.steps.join(" ")));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-live">Essay Ready</span></h3>
          <ol>${a.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
        </div>
      `).join("") : `<div class="card">No algorithms matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "formulas") {
      const items = ml.formulas.filter((f) => mlMatches(f.name + " " + f.expr + " " + f.note));
      mlTabContent.innerHTML = `
        <div class="formula-grid">
          ${items.map((f) => `
            <div class="formula-card">
              <div class="formula-name">${f.name}</div>
              <div class="formula-expr">${f.expr}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    else if (mlTab === "problems") {
      const items = ml.problems.filter((p) => mlMatches(p.title + " " + p.body));
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-live">${p.tag}</span></h3>
          ${p.body}
        </div>
      `).join("") : `<div class="card">No problems matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "mcqs") {
      const filtered = mlMcqs.filter((item) =>
        (mlPartFilter === "All" || item.part === mlPartFilter) &&
        mlMatches(item.q + " " + item.opts.join(" ") + " " + item.exp)
      );
      const answeredCount = Object.keys(mlAnswers).length;
      const correctCount = Object.entries(mlAnswers).filter(([k, v]) => {
        const [part, num] = k.split("::");
        const found = mlMcqs.find((x) => x.part === part && String(x.num) === num);
        return found && found.ans === v;
      }).length;

      mlTabContent.innerHTML = `
        <div class="quiz-scorebar" style="flex-wrap:wrap;gap:0.6rem;">
          <div><strong>Score:</strong> ${correctCount} / ${answeredCount} answered <span class="muted">(Showing ${filtered.length} of ${mlMcqs.length} official MCQs)</span></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" id="toggleMlStudy">${mlStudyMode ? "Quiz Mode" : "Show All Answers"}</button>
            <button class="btn btn-ghost btn-sm" id="toggleMlShuffle">${mlShuffleOpts ? "Unshuffle Options" : "Shuffle Options"}</button>
            <button class="btn btn-ghost btn-sm" id="resetMlQuiz">Reset Score</button>
          </div>
        </div>
        <div class="filter-row">
          ${[
            ["All", "All (140)"],
            ["Part I", "Part I (80)"],
            ["Part II", "Part II (40)"],
            ["Part III", "Part III (20)"]
          ].map(([k, lbl]) => `<button class="tab-btn ${mlPartFilter === k ? "active" : ""}" data-ml-part="${k}">${lbl}</button>`).join("")}
        </div>
        ${filtered.map((item) => {
          const key = `${item.part}::${item.num}`;
          const picked = mlAnswers[key];
          const isDone = mlStudyMode || picked !== undefined;
          const order = getOptOrder(key);
          return `
            <div class="quiz-card">
              <div class="quiz-q"><span class="pill pill-accent" style="margin-right:0.4rem;">${item.part} · Q${item.num}</span> ${item.q}</div>
              <div class="quiz-opts">
                ${order.map((origIdx, dispIdx) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (origIdx === item.ans) cls += " correct";
                    else if (origIdx === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-ml-key="${key}" data-ml-opt="${origIdx}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + dispIdx)}. ${item.opts[origIdx]}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">💡 ${item.exp}</div>
            </div>
          `;
        }).join("")}
      `;

      document.getElementById("toggleMlStudy").addEventListener("click", () => { mlStudyMode = !mlStudyMode; renderMLTab(); });
      document.getElementById("toggleMlShuffle").addEventListener("click", () => { mlShuffleOpts = !mlShuffleOpts; mlOptionOrders = {}; renderMLTab(); });
      document.getElementById("resetMlQuiz").addEventListener("click", () => { mlAnswers = {}; renderMLTab(); });
      mlTabContent.querySelectorAll("[data-ml-part]").forEach((b) =>
        b.addEventListener("click", () => { mlPartFilter = b.dataset.mlPart; renderMLTab(); })
      );
      mlTabContent.querySelectorAll("[data-ml-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mlAnswers[btn.dataset.mlKey] = Number(btn.dataset.mlOpt);
          renderMLTab();
        });
      });
    }
  }

  mlTabs.forEach((b) => {
    b.addEventListener("click", () => {
      mlTab = b.dataset.tab;
      mlTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderMLTab();
    });
  });
  if (mlSearch) {
    mlSearch.addEventListener("input", (e) => {
      mlQuery = e.target.value.trim();
      renderMLTab();
    });
  }
  renderMLTab();
  });

  renderDVTab();

  // ==================== MACHINE LEARNING TABS ====================
  let mlTab = "alerts";
  let mlQuery = "";
  let mlPartFilter = "All";
  let mlStudyMode = false;
  let mlShuffleOpts = false;
  let mlAnswers = {};
  let mlOptionOrders = {};

  const mlTabContent = document.getElementById("mlTabContent");
  const mlTabs = document.querySelectorAll("#mlTabs .tab-btn");
  const mlSearch = document.getElementById("mlSearch");

  function mlMatches(text) {
    if (!mlQuery) return true;
    return text.toLowerCase().includes(mlQuery.toLowerCase());
  }

  function getOptOrder(key) {
    if (!mlShuffleOpts) return [0, 1, 2, 3];
    if (!mlOptionOrders[key]) {
      const arr = [0, 1, 2, 3];
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      mlOptionOrders[key] = arr;
    }
    return mlOptionOrders[key];
  }

  function renderMLTab() {
    if (!ml || !mlTabContent) return;

    if (mlTab === "alerts") {
      const items = ml.alerts.filter((a) => mlMatches(a.title + " " + a.body));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-urgent">${a.badge}</span></h3>
          ${a.body}
        </div>
      `).join("") : `<div class="card">No alerts matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "parts") {
      const items = ml.parts.filter((p) =>
        mlMatches(p.title + " " + p.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-accent">${p.badge}</span></h3>
          ${p.sections.map((s) => `<h4>${s.heading}</h4>${s.html}`).join("")}
        </div>
      `).join("") : `<div class="card">No summary sections matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "algorithms") {
      const items = ml.algorithms.filter((a) => mlMatches(a.title + " " + a.steps.join(" ")));
      mlTabContent.innerHTML = items.length ? items.map((a) => `
        <div class="card">
          <h3>${a.title} <span class="pill pill-live">Essay Ready</span></h3>
          <ol>${a.steps.map((st) => `<li>${st}</li>`).join("")}</ol>
        </div>
      `).join("") : `<div class="card">No algorithms matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "formulas") {
      const items = ml.formulas.filter((f) => mlMatches(f.name + " " + f.expr + " " + f.note));
      mlTabContent.innerHTML = `
        <div class="formula-grid">
          ${items.map((f) => `
            <div class="formula-card">
              <div class="formula-name">${f.name}</div>
              <div class="formula-expr">${f.expr}</div>
              <div class="formula-note">${f.note}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    else if (mlTab === "problems") {
      const items = ml.problems.filter((p) => mlMatches(p.title + " " + p.body));
      mlTabContent.innerHTML = items.length ? items.map((p) => `
        <div class="card">
          <h3>${p.title} <span class="pill pill-live">${p.tag}</span></h3>
          ${p.body}
        </div>
      `).join("") : `<div class="card">No problems matched "<strong>${mlQuery}</strong>".</div>`;
    }

    else if (mlTab === "mcqs") {
      const filtered = mlMcqs.filter((item) =>
        (mlPartFilter === "All" || item.part === mlPartFilter) &&
        mlMatches(item.q + " " + item.opts.join(" ") + " " + item.exp)
      );
      const answeredCount = Object.keys(mlAnswers).length;
      const correctCount = Object.entries(mlAnswers).filter(([k, v]) => {
        const [part, num] = k.split("::");
        const found = mlMcqs.find((x) => x.part === part && String(x.num) === num);
        return found && found.ans === v;
      }).length;

      mlTabContent.innerHTML = `
        <div class="quiz-scorebar" style="flex-wrap:wrap;gap:0.6rem;">
          <div><strong>Score:</strong> ${correctCount} / ${answeredCount} answered <span class="muted">(Showing ${filtered.length} of ${mlMcqs.length} official MCQs)</span></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" id="toggleMlStudy">${mlStudyMode ? "Quiz Mode" : "Show All Answers"}</button>
            <button class="btn btn-ghost btn-sm" id="toggleMlShuffle">${mlShuffleOpts ? "Unshuffle Options" : "Shuffle Options"}</button>
            <button class="btn btn-ghost btn-sm" id="resetMlQuiz">Reset Score</button>
          </div>
        </div>
        <div class="filter-row">
          ${[
            ["All", "All (140)"],
            ["Part I", "Part I (80)"],
            ["Part II", "Part II (40)"],
            ["Part III", "Part III (20)"]
          ].map(([k, lbl]) => `<button class="tab-btn ${mlPartFilter === k ? "active" : ""}" data-ml-part="${k}">${lbl}</button>`).join("")}
        </div>
        ${filtered.map((item) => {
          const key = `${item.part}::${item.num}`;
          const picked = mlAnswers[key];
          const isDone = mlStudyMode || picked !== undefined;
          const order = getOptOrder(key);
          return `
            <div class="quiz-card">
              <div class="quiz-q"><span class="pill pill-accent" style="margin-right:0.4rem;">${item.part} · Q${item.num}</span> ${item.q}</div>
              <div class="quiz-opts">
                ${order.map((origIdx, dispIdx) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (origIdx === item.ans) cls += " correct";
                    else if (origIdx === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-ml-key="${key}" data-ml-opt="${origIdx}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + dispIdx)}. ${item.opts[origIdx]}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">💡 ${item.exp}</div>
            </div>
          `;
        }).join("")}
      `;

      document.getElementById("toggleMlStudy").addEventListener("click", () => { mlStudyMode = !mlStudyMode; renderMLTab(); });
      document.getElementById("toggleMlShuffle").addEventListener("click", () => { mlShuffleOpts = !mlShuffleOpts; mlOptionOrders = {}; renderMLTab(); });
      document.getElementById("resetMlQuiz").addEventListener("click", () => { mlAnswers = {}; renderMLTab(); });
      mlTabContent.querySelectorAll("[data-ml-part]").forEach((b) =>
        b.addEventListener("click", () => { mlPartFilter = b.dataset.mlPart; renderMLTab(); })
      );
      mlTabContent.querySelectorAll("[data-ml-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mlAnswers[btn.dataset.mlKey] = Number(btn.dataset.mlOpt);
          renderMLTab();
        });
      });
    }
  }

  mlTabs.forEach((b) => {
    b.addEventListener("click", () => {
      mlTab = b.dataset.tab;
      mlTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderMLTab();
    });
  });
  if (mlSearch) {
    mlSearch.addEventListener("input", (e) => {
      mlQuery = e.target.value.trim();
      renderMLTab();
    });
  }
  renderMLTab();

  // ==================== GIS TABS ====================
  let gisTab = "chapters";
  let gisQuery = "";
  let gisStudyMode = false;
  let gisAnswers = {};
  let gisRawDocId = "GIS-1";
  let gisRawMode = "pages"; // "pages" | "transcript"
  let gisReturnTab = null;

  const gisTabContent = document.getElementById("gisTabContent");
  const gisTabs = document.querySelectorAll("#gisTabs .tab-btn");
  const gisSearch = document.getElementById("gisSearch");

  function gisMatches(text) {
    if (!gisQuery) return true;
    return text.toLowerCase().includes(gisQuery.toLowerCase());
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function formatInlineMd(text) {
    let s = escapeHtml(text);
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return s;
  }

  function renderMarkdownToHtml(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    let out = [];
    let inUl = false;
    let inOl = false;
    const closeLists = () => {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (inOl) { out.push("</ol>"); inOl = false; }
    };
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeLists(); continue; }
      if (/^---+$/.test(line)) { closeLists(); out.push("<hr/>"); continue; }
      const h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) {
        closeLists();
        const lvl = Math.min(4, h[1].length + 1);
        out.push(`<h${lvl} dir="auto">${formatInlineMd(h[2])}</h${lvl}>`);
        continue;
      }
      if (line.startsWith(">")) {
        closeLists();
        out.push(`<blockquote dir="auto">${formatInlineMd(line.replace(/^>\s*/, ""))}</blockquote>`);
        continue;
      }
      const ul = line.match(/^[-*•]\s+(.*)$/);
      if (ul) {
        if (inOl) { out.push("</ol>"); inOl = false; }
        if (!inUl) { out.push('<ul dir="auto">'); inUl = true; }
        out.push(`<li dir="auto">${formatInlineMd(ul[1])}</li>`);
        continue;
      }
      const ol = line.match(/^\d+\.\s+(.*)$/);
      if (ol) {
        if (inUl) { out.push("</ul>"); inUl = false; }
        if (!inOl) { out.push('<ol dir="auto">'); inOl = true; }
        out.push(`<li dir="auto">${formatInlineMd(ol[1])}</li>`);
        continue;
      }
      closeLists();
      out.push(`<p dir="auto">${formatInlineMd(line)}</p>`);
    }
    closeLists();
    return out.join("");
  }

  function renderRichTranscript(rawMd) {
    const text = String(rawMd || "").replace(/\r\n/g, "\n");
    const chunks = text.split(/(?=^##\s+)/m);
    const intro = [];
    const segments = [];
    chunks.forEach((chunk, idx) => {
      const trimmed = chunk.trim();
      if (!trimmed) return;
      const m = trimmed.match(/^##\s+([^\n]+)\n?([\s\S]*)$/);
      if (m) {
        const heading = m[1].trim();
        const tsMatch = heading.match(/\[?(\d{1,2}:\d{2}\s*[–-]\s*(?:\d{1,2}:\d{2}|end|End))\]?/);
        segments.push({
          id: `ts-seg-${idx}`,
          heading,
          ts: tsMatch ? tsMatch[1] : `Part ${segments.length + 1}`,
          body: m[2].trim()
        });
      } else {
        intro.push(trimmed);
      }
    });

    if (!segments.length) {
      return `<article class="ts-card"><div class="md-body">${renderMarkdownToHtml(text)}</div></article>`;
    }

    const filteredSegs = segments.filter((s) => gisMatches(s.heading + " " + s.body));
    return `
      ${intro.length ? `<div class="ts-card"><div class="md-body">${renderMarkdownToHtml(intro.join("\n\n"))}</div></div>` : ""}
      <div class="transcript-nav">
        ${filteredSegs.map((s) => `<button type="button" class="ts-jump" data-ts-jump="${s.id}">⏱ ${escapeHtml(s.ts)}</button>`).join("")}
      </div>
      ${filteredSegs.length ? filteredSegs.map((s) => `
        <article class="ts-card" id="${s.id}">
          <div class="ts-head">
            <span class="ts-title" dir="auto">${formatInlineMd(s.heading)}</span>
            <span class="ts-badge">⏱ ${escapeHtml(s.ts)}</span>
          </div>
          <div class="md-body">${renderMarkdownToHtml(s.body)}</div>
        </article>
      `).join("") : `<div class="card">No transcript segments matched "<strong>${gisQuery}</strong>".</div>`}
    `;
  }

  function renderFormattedPdfPage(rawText) {
    const lines = String(rawText || "").replace(/\r\n/g, "\n").split("\n");
    let out = [];
    let inUl = false;
    const closeUl = () => { if (inUl) { out.push("</ul>"); inUl = false; } };
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeUl(); continue; }
      const bullet = line.match(/^[•▪●◦❖➢➤■□\-]\s+(.*)$/) || line.match(/^o\s+([A-Z].*)$/);
      if (bullet) {
        if (!inUl) { out.push("<ul>"); inUl = true; }
        out.push(`<li>${escapeHtml(bullet[1])}</li>`);
        continue;
      }
      const isHeading =
        /^\d+(\.\d+)+\s+\S+/.test(line) ||
        (line.length >= 4 && line.length <= 70 && line === line.toUpperCase() && /[A-Z]/.test(line));
      if (isHeading) {
        closeUl();
        out.push(`<div class="pdf-heading">${escapeHtml(line)}</div>`);
        continue;
      }
      closeUl();
      out.push(`<p>${escapeHtml(line)}</p>`);
    }
    closeUl();
    return out.join("");
  }

  function linkifyGisCitations(html) {
    return html.replace(
      /\b(GIS-1|GIS-2|GIS-3|GIS-4|GIS-5|GIS-Book|Generalization)\s+pp?\.\s*(\d+)(?:[–-]\d+)?/g,
      (match, srcId, firstPage) =>
        `<button type="button" class="cite-link" data-cite-src="${srcId}" data-cite-page="${firstPage}" title="Jump to raw unsummarized ${srcId} page ${firstPage}">📖 ${match} ↗</button>`
    );
  }

  function jumpToGisRawSource(srcId, pageNum) {
    if (gisTab !== "raw") gisReturnTab = gisTab;
    gisTab = "raw";
    gisRawDocId = srcId;
    gisRawMode = "pages";
    gisQuery = "";
    if (gisSearch) gisSearch.value = "";
    gisTabs.forEach((x) => x.classList.toggle("active", x.dataset.tab === "raw"));
    renderGISTab();
    requestAnimationFrame(() => {
      const el = document.getElementById(`raw-${srcId}-p${pageNum}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("flash-target");
        setTimeout(() => el.classList.remove("flash-target"), 2800);
      }
    });
  }

  function jumpToGisTranscript(srcId) {
    if (gisTab !== "raw") gisReturnTab = gisTab;
    gisTab = "raw";
    gisRawDocId = srcId;
    gisRawMode = "transcript";
    gisQuery = "";
    if (gisSearch) gisSearch.value = "";
    gisTabs.forEach((x) => x.classList.toggle("active", x.dataset.tab === "raw"));
    renderGISTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindGisCitationLinks() {
    gisTabContent.querySelectorAll(".cite-link[data-cite-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToGisRawSource(btn.dataset.citeSrc, Number(btn.dataset.citePage));
      });
    });
    gisTabContent.querySelectorAll("[data-rec-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToGisTranscript(btn.dataset.recSrc);
      });
    });
  }

  function renderGISTab() {
    if (!gis || !gisTabContent) return;

    if (gisTab === "chapters") {
      const srcChapters = (lang === "ar" && gisAr && gisAr.chapters) ? gisAr.chapters : gis.chapters;
      const items = srcChapters.filter((ch) =>
        gisMatches(ch.title + " " + ch.sections.map((s) => s.heading + " " + s.html).join(" "))
      );
      gisTabContent.innerHTML = items.length ? items.map((ch) => `
        <div class="card">
          <h3>
            <span class="card-title-text">${linkifyGisCitations(ch.title)}</span>
            <span style="display:inline-flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
              ${ch.recSrc ? `<button type="button" class="cite-link" data-rec-src="${ch.recSrc}">${ch.recLabel || "🎙️ Raw Transcript"} ↗</button>` : ""}
              <span class="pill pill-accent">${ch.badge}</span>
            </span>
          </h3>
          ${ch.sections.map((s) => `<h4>${linkifyGisCitations(s.heading)}</h4>${linkifyGisCitations(s.html)}`).join("")}
        </div>
      `).join("") : `<div class="card">No GIS chapters matched "<strong>${gisQuery}</strong>".</div>`;
    }

    else if (gisTab === "recordings") {
      const srcRecs = (lang === "ar" && gisAr && gisAr.recordings) ? gisAr.recordings : (gis.recordings || []);
      const items = srcRecs.filter((r) => gisMatches(r.title + " " + r.body));
      const openTxt = lang === "ar" ? "🎙️ افتح الترانسكريبت الكامل (غير ملخص) ↗" : "🎙️ Open Full Unsummarized Transcript ↗";
      gisTabContent.innerHTML = items.length ? items.map((r) => `
        <div class="card">
          <h3>
            <span class="card-title-text">${r.title}</span>
            <span style="display:inline-flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
              ${r.recSrc ? `<button type="button" class="cite-link" data-rec-src="${r.recSrc}">${openTxt}</button>` : ""}
              <span class="pill pill-urgent">${r.badge}</span>
            </span>
          </h3>
          ${linkifyGisCitations(r.body)}
        </div>
      `).join("") : `<div class="card">No lecture recording notes matched "<strong>${gisQuery}</strong>".</div>`;
    }

    else if (gisTab === "raw") {
      const activeDoc = gisSources.find((d) => d.id === gisRawDocId) || gisSources[0];
      if (!activeDoc) {
        gisTabContent.innerHTML = `<div class="card">Raw sources not loaded.</div>`;
        return;
      }
      if (gisRawMode === "transcript" && !activeDoc.transcript) gisRawMode = "pages";

      const pagesFiltered = activeDoc.pages.filter((p) =>
        gisMatches(`page ${p.page} ${p.text}`)
      );

      gisTabContent.innerHTML = `
        ${gisReturnTab ? `<button type="button" class="btn btn-ghost btn-sm back-float" id="gisBackBtn">← Back to previous tab</button>` : ""}
        <div class="card" style="padding:1rem 1.25rem;">
          <div style="font-weight:700;margin-bottom:0.65rem;">Select Raw Unsummarized Source (Official PDF Pages &amp; Full Lecture Transcripts):</div>
          <div class="filter-row" style="margin-bottom:0.75rem;">
            ${gisSources.map((d) => `
              <button class="tab-btn ${d.id === activeDoc.id ? "active" : ""}" data-raw-doc="${d.id}">
                ${d.id} (${d.pages.length} pp${d.transcript ? " + 🎙️" : ""})
              </button>
            `).join("")}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem;">
            <div style="font-weight:700;color:var(--accent-2);">${activeDoc.title}</div>
            ${activeDoc.transcript ? `
              <div class="segmented">
                <button class="seg-btn ${gisRawMode === "pages" ? "active" : ""}" data-raw-mode="pages">📄 Official PDF Pages (${activeDoc.pages.length})</button>
                <button class="seg-btn ${gisRawMode === "transcript" ? "active" : ""}" data-raw-mode="transcript">🎙️ Full Recording Transcript</button>
              </div>
            ` : `<span class="muted" style="font-size:0.82rem;">No local recording transcript paired with this PDF yet</span>`}
          </div>
          ${gisRawMode === "pages" && activeDoc.pages.length > 1 ? `
            <div class="transcript-nav" style="margin-top:0.75rem;margin-bottom:0;">
              ${activeDoc.pages.slice(0, 25).map((p) => `<button type="button" class="ts-jump" data-page-jump="raw-${activeDoc.id}-p${p.page}">p.${p.page}</button>`).join("")}
              ${activeDoc.pages.length > 25 ? `<select id="pageJumpSelect" class="ts-jump" style="background:var(--bg-card);color:var(--text);">${activeDoc.pages.map((p) => `<option value="raw-${activeDoc.id}-p${p.page}">Jump to Page ${p.page}</option>`).join("")}</select>` : ""}
            </div>
          ` : ""}
        </div>

        ${gisRawMode === "pages" ? (
          pagesFiltered.length ? pagesFiltered.map((p) => `
            <article class="raw-page" id="raw-${activeDoc.id}-p${p.page}">
              <div class="raw-page-head">
                <span>📄 ${activeDoc.id} · Page ${p.page}</span>
                <span class="pill pill-soon">Official Unsummarized Page</span>
              </div>
              <div class="raw-page-body">${renderFormattedPdfPage(p.text)}</div>
            </article>
          `).join("") : `<div class="card">No pages in <strong>${activeDoc.id}</strong> matched "<strong>${gisQuery}</strong>".</div>`
        ) : renderRichTranscript(activeDoc.transcript)}
      `;

      const backBtn = document.getElementById("gisBackBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          gisTab = gisReturnTab || "chapters";
          gisReturnTab = null;
          gisTabs.forEach((x) => x.classList.toggle("active", x.dataset.tab === gisTab));
          renderGISTab();
        });
      }
      gisTabContent.querySelectorAll("[data-raw-doc]").forEach((b) =>
        b.addEventListener("click", () => { gisRawDocId = b.dataset.rawDoc; gisRawMode = "pages"; renderGISTab(); })
      );
      gisTabContent.querySelectorAll("[data-raw-mode]").forEach((b) =>
        b.addEventListener("click", () => { gisRawMode = b.dataset.rawMode; renderGISTab(); })
      );
      gisTabContent.querySelectorAll("[data-ts-jump], [data-page-jump]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.dataset.tsJump || b.dataset.pageJump;
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        })
      );
      const sel = document.getElementById("pageJumpSelect");
      if (sel) {
        sel.addEventListener("change", () => {
          const el = document.getElementById(sel.value);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    }

    else if (gisTab === "diagrams") {
      const items = gis.diagrams.filter((d) => gisMatches(d.title + " " + d.caption));
      gisTabContent.innerHTML = items.length ? items.map((d) => `
        <div class="card">
          <h3><span class="card-title-text">${linkifyGisCitations(d.title)}</span><span class="pill pill-live">Visual Aid</span></h3>
          <p class="muted" style="margin-bottom:0.85rem;">${linkifyGisCitations(d.caption)}</p>
          ${d.svg}
        </div>
      `).join("") : `<div class="card">No diagrams matched "<strong>${gisQuery}</strong>".</div>`;
    }

    else if (gisTab === "comparisons") {
      const items = gis.comparisons.filter((c) => gisMatches(c.title + " " + c.html));
      gisTabContent.innerHTML = items.length ? items.map((c) => `
        <div class="card">
          <h3><span class="card-title-text">${linkifyGisCitations(c.title)}</span><span class="pill pill-warn">Comparison Ready</span></h3>
          ${linkifyGisCitations(c.html)}
        </div>
      `).join("") : `<div class="card">No comparisons matched "<strong>${gisQuery}</strong>".</div>`;
    }

    else if (gisTab === "lists") {
      const items = gis.lists.filter((l) => gisMatches(l.title + " " + l.mnemonic + " " + l.items.join(" ")));
      gisTabContent.innerHTML = items.length ? items.map((l) => `
        <div class="card">
          <h3><span class="card-title-text">${linkifyGisCitations(l.title)}</span><span class="pill pill-live">🧠 ${l.mnemonic}</span></h3>
          <ol>${l.items.map((it) => `<li>${linkifyGisCitations(it)}</li>`).join("")}</ol>
        </div>
      `).join("") : `<div class="card">No lists matched "<strong>${gisQuery}</strong>".</div>`;
    }

    else if (gisTab === "mcqs") {
      const filtered = gis.mcqs.filter((item) => gisMatches(item.q + " " + item.opts.join(" ") + " " + item.exp));
      const answeredCount = Object.keys(gisAnswers).length;
      const correctCount = Object.entries(gisAnswers).filter(([i, v]) => gis.mcqs[i] && gis.mcqs[i].ans === v).length;
      gisTabContent.innerHTML = `
        <div class="quiz-scorebar" style="flex-wrap:wrap;gap:0.6rem;">
          <div><strong>Score:</strong> ${correctCount} / ${answeredCount} answered <span class="muted">(Showing ${filtered.length} of ${gis.mcqs.length} source-verified MCQs · Click any 📖 citation to verify in raw text!)</span></div>
          <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
            <button class="btn btn-ghost btn-sm" id="toggleGisStudy">${gisStudyMode ? "Quiz Mode" : "Show All Answers"}</button>
            <button class="btn btn-ghost btn-sm" id="resetGisQuiz">Reset Score</button>
          </div>
        </div>
        ${filtered.map((item) => {
          const origIdx = gis.mcqs.indexOf(item);
          const picked = gisAnswers[origIdx];
          const isDone = gisStudyMode || picked !== undefined;
          return `
            <div class="quiz-card">
              <div class="quiz-q"><span class="pill pill-accent" style="margin-right:0.4rem;">Q${origIdx + 1}</span> ${item.q}</div>
              <div class="quiz-opts">
                ${item.opts.map((opt, j) => {
                  let cls = "quiz-opt";
                  if (isDone) {
                    if (j === item.ans) cls += " correct";
                    else if (j === picked) cls += " wrong";
                  }
                  return `<button class="${cls}" data-gis-q="${origIdx}" data-gis-o="${j}" ${isDone ? "disabled" : ""}>${String.fromCharCode(65 + j)}. ${opt}</button>`;
                }).join("")}
              </div>
              <div class="quiz-exp ${isDone ? "show" : ""}">${linkifyGisCitations(item.exp)}</div>
            </div>
          `;
        }).join("")}
      `;
      document.getElementById("toggleGisStudy").addEventListener("click", () => { gisStudyMode = !gisStudyMode; renderGISTab(); });
      document.getElementById("resetGisQuiz").addEventListener("click", () => { gisAnswers = {}; renderGISTab(); });
      gisTabContent.querySelectorAll("[data-gis-q]").forEach((btn) => {
        btn.addEventListener("click", () => {
          gisAnswers[Number(btn.dataset.gisQ)] = Number(btn.dataset.gisO);
          renderGISTab();
        });
      });
    }

    bindGisCitationLinks();
  }

  gisTabs.forEach((b) => {
    b.addEventListener("click", () => {
      gisTab = b.dataset.tab;
      gisTabs.forEach((x) => x.classList.toggle("active", x === b));
      renderGISTab();
    });
  });
  if (gisSearch) {
    gisSearch.addEventListener("input", (e) => {
      gisQuery = e.target.value.trim();
      renderGISTab();
    });
  }
  applyLangChrome();
  renderGISTab();
})();
