/* UPSC EPFO APFC 2026 War-Room App */
(() => {
  const STORAGE_KEY = "epfo_apfc_2026_tracker_v1";
  const EXAM_DATE = new Date("2026-12-20T09:30:00+05:30").getTime();

  const STUDY_DOCS = [
    { id: "00", title: "00 · Committee DNA & 4-Day Plan", short: "00 DNA & Plan", path: "study-pack/00-COMMITTEE-DNA-AND-4-DAY-PLAN.md" },
    { id: "01", title: "01 · Labour Codes & EPFO 2026", short: "01 Labour Codes", path: "study-pack/01-LABOUR-CODES-EPFO-2026-CRAM.md" },
    { id: "02", title: "02 · Accountancy, Auditing & Ins", short: "02 Accountancy", path: "study-pack/02-ACCOUNTANCY-AUDITING-INSURANCE-CRAM.md" },
    { id: "03", title: "03 · GS, Polity, Economy & 2026 CA", short: "03 GS & 2026 CA", path: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md" },
    { id: "04", title: "04 · Maths, Stats, IT, Sci & Eng", short: "04 Quant/IT/Sci", path: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md" },
    { id: "05", title: "05 · 120-Q Predicted Paper & Key", short: "05 Mock Paper", path: "study-pack/05-PREDICTED-120Q-MOCK-AND-SOLUTIONS.md" }
  ];

  const PDF_DOCS = [
    { id: "advt2026", title: "Official Advt 52/2026", path: "AdvtNo-52-2026-Special-Engl-210826.pdf" },
    { id: "syl2026", title: "2026 Detailed Syllabus", path: "EPFO-2026-Syllabus-New1-1.pdf" },
    { id: "pyq2025", title: "2025 Combined RT (120 Q)", path: "epfo-2025-recruitment-test-general-ability-test.pdf" },
    { id: "apfc2023", title: "2023 APFC Paper (120 Q)", path: "epfo-apfc-2023-general-studies.pdf" },
    { id: "eoa2023", title: "2023 EO/AO Paper (120 Q)", path: "epfo-eo-ao-2023-general-ability-test.pdf" },
    { id: "eoa2020", title: "2020 EO/AO Paper (120 Q)", path: "epfo-eo-ao-2020-general-ability-test.pdf" },
    { id: "eoa2017", title: "2017 EO/AO Paper (120 Q)", path: "epfo-eo-ao-2017-general-ability-test.pdf" },
    { id: "apfc2016", title: "2016 APFC Paper (120 Q)", path: "epfo-apfc-2016-general-ability-test.pdf" }
  ];

  const SYLLABUS_HEADS = [
    { id: "h1", name: "i. General English", weight: "20 Qs (Fixed Q1–20)", doc: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md" },
    { id: "h2", name: "ii. Culture, Heritage & Freedom Movement", weight: "9–11 Qs (4–5 Culture)", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md" },
    { id: "h3", name: "iii. Indian Economy & Schemes", weight: "9–11 Qs", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md" },
    { id: "h4", name: "iv. Governance & Constitution", weight: "10–12 Qs", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md" },
    { id: "h5", name: "v. General Science & Computers", weight: "15–18 Qs (~5 IT)", doc: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md" },
    { id: "h6", name: "vi. Maths, Stats & Mental Ability", weight: "15 Qs (2–4 Stats/Prob)", doc: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md" },
    { id: "h7", name: "vii. IR, Labour Codes & Social Security", weight: "16–20 Qs (Core!)", doc: "study-pack/01-LABOUR-CODES-EPFO-2026-CRAM.md" },
    { id: "h8", name: "viii. Accountancy, Auditing & Insurance", weight: "13–15 Qs (Core!)", doc: "study-pack/02-ACCOUNTANCY-AUDITING-INSURANCE-CRAM.md" },
    { id: "h9", name: "ix. Current Events & EPFO 2026", weight: "5–10 Qs", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md" }
  ];

  const DEFAULT_TASKS = [
    { id: "d1_1", day: "Day 1 · Dec 16 (Tonight)", text: "Read 00 Committee DNA & 7 Question-Setting Traps", doc: "study-pack/00-COMMITTEE-DNA-AND-4-DAY-PLAN.md", done: false },
    { id: "d1_2", day: "Day 1 · Dec 16 (Tonight)", text: "Master 4 Labour Codes vs Old Acts Matrix + 2026 EPFO Updates (₹25k, VISHWAS, ELI)", doc: "study-pack/01-LABOUR-CODES-EPFO-2026-CRAM.md", done: false },
    { id: "d1_3", day: "Day 1 · Dec 16 (Tonight)", text: "Practice EC Act (159.80 + ₹15k cap), ESI 3.25/0.75 & Bonus numericals", doc: "study-pack/01-LABOUR-CODES-EPFO-2026-CRAM.md", done: false },
    { id: "d2_1", day: "Day 2 · Dec 17", text: "Complete Accountancy, Auditing SAs (230/300/Sec 143) & 7 Insurance Principles", doc: "study-pack/02-ACCOUNTANCY-AUDITING-INSURANCE-CRAM.md", done: false },
    { id: "d2_2", day: "Day 2 · Dec 17", text: "Solve perpetual LIFO/FIFO out-of-order, Bad Debts Provision & BRS examples", doc: "study-pack/02-ACCOUNTANCY-AUDITING-INSURANCE-CRAM.md", done: false },
    { id: "d2_3", day: "Day 2 · Dec 17", text: "Cover Computers (Hex/Octal/Registers/OSI/SSL/LLM) + Science Cram Sheet", doc: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md", done: false },
    { id: "d2_4", day: "Day 2 · Dec 17", text: "Review 2025 Combined RT PDF (Q81–120 Job-Core & Current Block)", pdf: "epfo-2025-recruitment-test-general-ability-test.pdf", done: false },
    { id: "d3_1", day: "Day 3 · Dec 18", text: "Revise Culture/Heritage (Sarnath, 11 Classical Langs, Pottery) + Modern History", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md", done: false },
    { id: "d3_2", day: "Day 3 · Dec 18", text: "Master Polity Bare-Text Traps, 16th FC, Budget 2026–27, RBI & 2025–26 Acts", doc: "study-pack/03-GS-POLITY-ECONOMY-HISTORY-2026-CRAM.md", done: false },
    { id: "d3_3", day: "Day 3 · Dec 18", text: "Drill Statistics (Combined Mean/SD, CV, Mode=3Med-2Mean), Quant & English rules", doc: "study-pack/04-MATHS-STATS-COMPUTERS-SCIENCE-ENGLISH-CRAM.md", done: false },
    { id: "d3_4", day: "Day 3 · Dec 18", text: "Review 2023 APFC PYQ PDF (spot APFC-specific Culture/Stats/Audit pattern)", pdf: "epfo-apfc-2023-general-studies.pdf", done: false },
    { id: "d4_1", day: "Day 4 · Dec 19 (Pre-Exam)", text: "Attempt Full 120-Q Predicted Mock in strict 2-Hour Exam Mode", tab: "mock", done: false },
    { id: "d4_2", day: "Day 4 · Dec 19 (Pre-Exam)", text: "Audit every Wrong/Guessed question in Mock & log weak facts in Scratchpad", tab: "mock", done: false },
    { id: "d4_3", day: "Day 4 · Dec 19 (Pre-Exam)", text: "Light flashcard skim of thresholds & sleep by 10:30 PM", tab: "cram", done: false }
  ];

  const FLASHCARDS = Array.isArray(window.EPFO_FLASHCARDS) ? window.EPFO_FLASHCARDS : [];
  const AUDIO_CHAPTERS = Array.isArray(window.EPFO_AUDIOBOOK) ? window.EPFO_AUDIOBOOK : [];

  const loadState = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (raw && typeof raw === "object") return raw;
    } catch (_) {}
    return {
      theme: "dark",
      fontSize: 16,
      tasks: DEFAULT_TASKS,
      heads: {},
      docsRead: {},
      pdfsSolved: {},
      notes: "",
      activeDoc: STUDY_DOCS[0].path,
      activePdf: PDF_DOCS[0].path,
      mockAnswers: {},
      mockFlags: {},
      mockSubmitted: false,
      mockTimerLeft: 7200
    };
  };

  let state = loadState();
  if (!Array.isArray(state.tasks) || state.tasks.length === 0) state.tasks = DEFAULT_TASKS;

  const saveState = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  };

  // URL Deep-Linking & Dynamic Tab Title / Meta Helper
  let activeTab = "tracker";
  let activeSectionTitle = "";
  const isPlainClick = (e) => !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
  const docIdFromPath = (p) => (STUDY_DOCS.find(d => d.path === p) || STUDY_DOCS[0]).id;
  const docPathFromId = (id) => (STUDY_DOCS.find(d => d.id === id || d.path === id) || STUDY_DOCS[0]).path;
  const pdfIdFromPath = (p) => (PDF_DOCS.find(d => d.path === p) || PDF_DOCS[0]).id;
  const pdfPathFromId = (id) => (PDF_DOCS.find(d => d.id === id || d.path === id) || PDF_DOCS[0]).path;

  const buildUrl = (paramsObj, hashStr = "") => {
    const u = new URL(window.location.href);
    u.search = "";
    Object.entries(paramsObj).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") u.searchParams.set(k, String(v));
    });
    u.hash = hashStr ? (hashStr.startsWith("#") ? hashStr : `#${hashStr}`) : "";
    return u.pathname + u.search + u.hash;
  };

  const updateMetaTitle = () => {
    let pageTitle = "Tracker & Countdown";
    if (activeTab === "reader") {
      const d = STUDY_DOCS.find(x => x.path === state.activeDoc) || STUDY_DOCS[0];
      pageTitle = activeSectionTitle ? `${activeSectionTitle} · ${d.short}` : d.title;
    } else if (activeTab === "pdf") {
      const p = PDF_DOCS.find(x => x.path === state.activePdf) || PDF_DOCS[0];
      pageTitle = `PDF: ${p.title}${pdfPageNum > 1 ? ` (p.${pdfPageNum})` : ""}`;
    } else if (activeTab === "mock") {
      const blk = document.getElementById("mock-block-filter")?.value || "all";
      pageTitle = blk === "all" ? "120-Q Predicted Mock" : `Mock: ${blk.toUpperCase()}`;
    } else if (activeTab === "cram") {
      pageTitle = fcActiveCat === "All" ? "88 Flashcards & Search" : `Cards: ${fcActiveCat}`;
    } else if (activeTab === "audio") {
      const ch = AUDIO_CHAPTERS.find(c => c.id === activeAudioId) || AUDIO_CHAPTERS[0];
      pageTitle = ch ? `🎧 ${ch.title}` : "🎧 Audiobook";
    }
    const fullTitle = `${pageTitle} | EPFO APFC 2026`;
    document.title = fullTitle;
    ['meta[name="title"]', 'meta[property="og:title"]', 'meta[name="twitter:title"]', 'meta[name="apple-mobile-web-app-title"]'].forEach(sel => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute("content", fullTitle);
    });
  };

  const syncUrlAndMeta = (push = false, hashStr = window.location.hash) => {
    let url = buildUrl({ tab: activeTab });
    if (activeTab === "reader") {
      url = buildUrl({ tab: "reader", doc: docIdFromPath(state.activeDoc) }, hashStr);
    } else if (activeTab === "pdf") {
      url = buildUrl({ tab: "pdf", pdf: pdfIdFromPath(state.activePdf), page: pdfPageNum > 1 ? pdfPageNum : "" });
    } else if (activeTab === "mock") {
      const blk = document.getElementById("mock-block-filter")?.value || "all";
      url = buildUrl({ tab: "mock", block: blk !== "all" ? blk : "" });
    } else if (activeTab === "cram") {
      url = buildUrl({ tab: "cram", fc: fcActiveCat !== "All" ? fcActiveCat : "" });
    } else if (activeTab === "audio") {
      url = buildUrl({ tab: "audio", ch: activeAudioId || "ch1" });
    }
    try {
      if (push) history.pushState(null, "", url);
      else history.replaceState(null, "", url);
    } catch (_) {}
    updateMetaTitle();
  };

  // Theme & Font
  const themes = ["dark", "light", "sepia"];
  const applyTheme = () => {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    document.documentElement.style.setProperty("--md-size", `${state.fontSize || 16}px`);
  };
  applyTheme();

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const idx = themes.indexOf(state.theme || "dark");
    state.theme = themes[(idx + 1) % themes.length];
    applyTheme();
    saveState();
  });

  // Tab Navigation
  const switchTab = (tabName, opts = {}) => {
    activeTab = tabName;
    if (tabName !== "reader") activeSectionTitle = "";
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `tab-${tabName}`));
    document.querySelectorAll(".nav-btn, .bnav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === tabName));
    if (tabName === "reader" && !mdCache[state.activeDoc]) loadMarkdownDoc(state.activeDoc, "", opts.targetHash || "");
    if (tabName === "pdf" && !pdfLoadedOnce) loadPdfDoc(state.activePdf, opts.targetPage || 1);
    if (tabName === "mock" && mockQuestions.length === 0) initMock();
    if (!opts.skipUrl) syncUrlAndMeta(!!opts.push, opts.targetHash || "");
    if (!opts.targetHash) window.scrollTo({ top: 0, behavior: "instant" });
  };

  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A" && !isPlainClick(e)) return;
      e.preventDefault();
      switchTab(btn.dataset.tab, { push: true });
    });
  });

  document.querySelectorAll("[data-jump-tab]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (btn.tagName === "A" && !isPlainClick(e)) return;
      e.preventDefault();
      if (btn.dataset.doc) state.activeDoc = btn.dataset.doc;
      saveState();
      switchTab(btn.dataset.jumpTab, { push: true });
      if (btn.dataset.doc) loadMarkdownDoc(btn.dataset.doc);
    });
  });

  // Countdown
  const updateCountdown = () => {
    const diff = EXAM_DATE - Date.now();
    if (diff <= 0) {
      document.getElementById("cd-days").textContent = "0";
      document.getElementById("cd-hours").textContent = "00";
      document.getElementById("cd-mins").textContent = "00";
      document.getElementById("exam-countdown-mini").textContent = "Exam Day / Post-Exam";
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    document.getElementById("cd-days").textContent = String(d);
    document.getElementById("cd-hours").textContent = String(h).padStart(2, "0");
    document.getElementById("cd-mins").textContent = String(m).padStart(2, "0");
    document.getElementById("exam-countdown-mini").textContent = `${d}d ${h}h left · 20 Dec 2026`;
  };
  updateCountdown();
  setInterval(updateCountdown, 30000);

  // Tracker Rendering
  const statusLabels = ["Not Started", "Reviewing", "Mastered"];
  const renderTracker = () => {
    // Stats
    const doneTasks = state.tasks.filter(t => t.done).length;
    const totalTasks = state.tasks.length;
    document.getElementById("stat-tasks").textContent = `${doneTasks} / ${totalTasks}`;
    document.getElementById("bar-tasks").style.width = totalTasks ? `${(doneTasks / totalTasks) * 100}%` : "0%";

    const readCount = STUDY_DOCS.filter(d => state.docsRead[d.path]).length;
    document.getElementById("stat-guides").textContent = `${readCount} / ${STUDY_DOCS.length}`;
    document.getElementById("bar-guides").style.width = `${(readCount / STUDY_DOCS.length) * 100}%`;

    const scoreInfo = computeMockStats();
    document.getElementById("stat-mock").textContent = scoreInfo.attempted ? `${scoreInfo.net.toFixed(1)} / 300` : "-- / 300";
    document.getElementById("bar-mock").style.width = scoreInfo.attempted ? `${Math.max(0, Math.min(100, (scoreInfo.net / 300) * 100))}%` : "0%";

    // 9 Heads
    const headsGrid = document.getElementById("syllabus-heads-grid");
    headsGrid.innerHTML = "";
    SYLLABUS_HEADS.forEach(h => {
      const st = state.heads[h.id] || 0;
      const card = document.createElement("div");
      card.className = "head-card";
      const docUrl = buildUrl({ tab: "reader", doc: docIdFromPath(h.doc) });
      card.innerHTML = `
        <div class="head-top">
          <span class="head-title">${h.name}</span>
          <a class="task-link" href="${docUrl}">Study ↗</a>
        </div>
        <div class="head-wt">${h.weight}</div>
        <span class="status-badge status-${st}">${statusLabels[st]}</span>
      `;
      card.querySelector(".task-link").addEventListener("click", (e) => {
        e.stopPropagation();
        if (!isPlainClick(e)) return;
        e.preventDefault();
        state.activeDoc = h.doc;
        saveState();
        switchTab("reader", { push: true });
        loadMarkdownDoc(h.doc);
      });
      card.addEventListener("click", () => {
        state.heads[h.id] = ((state.heads[h.id] || 0) + 1) % 3;
        saveState();
        renderTracker();
      });
      headsGrid.appendChild(card);
    });

    // Checklist grouped by day
    const listWrap = document.getElementById("sprint-checklist");
    listWrap.innerHTML = "";
    const groups = {};
    state.tasks.forEach(t => { (groups[t.day] = groups[t.day] || []).push(t); });

    Object.entries(groups).forEach(([day, items]) => {
      const grp = document.createElement("div");
      grp.className = "day-group";
      grp.innerHTML = `<h4>${day}</h4>`;
      items.forEach(item => {
        const row = document.createElement("label");
        row.className = `task-item ${item.done ? "done" : ""}`;
        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.checked = !!item.done;
        cb.addEventListener("change", () => {
          item.done = cb.checked;
          saveState();
          renderTracker();
        });
        const span = document.createElement("span");
        span.textContent = item.text;
        row.appendChild(cb);
        row.appendChild(span);

        if (item.doc || item.pdf || item.tab) {
          const jump = document.createElement("a");
          jump.className = "task-link";
          jump.textContent = "Open ↗";
          jump.href = item.doc
            ? buildUrl({ tab: "reader", doc: docIdFromPath(item.doc) })
            : item.pdf
            ? buildUrl({ tab: "pdf", pdf: pdfIdFromPath(item.pdf) })
            : buildUrl({ tab: item.tab });
          jump.addEventListener("click", (e) => {
            if (!isPlainClick(e)) return;
            e.preventDefault();
            if (item.doc) { state.activeDoc = item.doc; saveState(); switchTab("reader", { push: true }); loadMarkdownDoc(item.doc); }
            else if (item.pdf) { state.activePdf = item.pdf; saveState(); switchTab("pdf", { push: true }); loadPdfDoc(item.pdf); }
            else if (item.tab) { switchTab(item.tab, { push: true }); }
          });
          row.appendChild(jump);
        }
        grp.appendChild(row);
      });
      listWrap.appendChild(grp);
    });
  };

  document.getElementById("add-task-btn").addEventListener("click", () => {
    const txt = prompt("Add custom revision task:");
    if (!txt || !txt.trim()) return;
    state.tasks.push({ id: `c_${Date.now()}`, day: "Custom Tasks", text: txt.trim(), done: false });
    saveState();
    renderTracker();
  });

  // Notes
  const notesEl = document.getElementById("personal-notes");
  notesEl.value = state.notes || "";
  notesEl.addEventListener("input", () => {
    state.notes = notesEl.value;
    saveState();
    document.getElementById("notes-saved-badge").textContent = "Saved " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  });

  // Export / Import Backup
  document.getElementById("export-progress-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `epfo-apfc-2026-tracker-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  document.getElementById("import-progress-input").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === "object") {
          state = { ...state, ...parsed };
          saveState();
          applyTheme();
          notesEl.value = state.notes || "";
          renderTracker();
          renderMdPills();
          renderPdfPills();
          alert("Tracker backup imported.");
        }
      } catch (_) { alert("Invalid JSON backup file."); }
    };
    reader.readAsText(file);
  });

  // ==================== MARKDOWN READER ====================
  const mdCache = {};
  const renderMdPills = () => {
    const wrap = document.getElementById("md-doc-pills");
    wrap.innerHTML = "";
    STUDY_DOCS.forEach(d => {
      const btn = document.createElement("a");
      btn.className = `doc-pill ${state.activeDoc === d.path ? "active" : ""} ${state.docsRead[d.path] ? "completed" : ""}`;
      btn.textContent = d.short;
      btn.href = buildUrl({ tab: "reader", doc: d.id });
      btn.addEventListener("click", (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        activeSectionTitle = "";
        loadMarkdownDoc(d.path, "", "", true);
      });
      wrap.appendChild(btn);
    });
  };

  const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const renderMarkdownText = (rawMd, highlightTerm = "") => {
    const container = document.getElementById("md-content");
    let htmlStr = "";
    if (window.marked) {
      window.marked.setOptions({ gfm: true, breaks: false });
      htmlStr = window.marked.parse(rawMd);
    } else {
      htmlStr = `<pre>${rawMd.replace(/</g, "&lt;")}</pre>`;
    }
    if (window.DOMPurify) htmlStr = window.DOMPurify.sanitize(htmlStr);
    container.innerHTML = htmlStr;

    // Wrap tables for horizontal mobile scrolling
    container.querySelectorAll("table").forEach(tbl => {
      const wrap = document.createElement("div");
      wrap.className = "table-scroll";
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });

    // KaTeX math rendering
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }

    // Build TOC
    const tocList = document.getElementById("md-toc-list");
    tocList.innerHTML = "";
    const curDocId = docIdFromPath(state.activeDoc);
    container.querySelectorAll("h1, h2, h3").forEach((h, i) => {
      const id = `sec-${i}`;
      h.id = id;
      const item = document.createElement("a");
      item.className = `toc-item toc-${h.tagName.toLowerCase()}`;
      item.textContent = h.textContent;
      item.href = buildUrl({ tab: "reader", doc: curDocId }, `#${id}`);
      item.addEventListener("click", (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        activeSectionTitle = h.textContent.trim();
        syncUrlAndMeta(true, `#${id}`);
        h.scrollIntoView({ behavior: "smooth", block: "start" });
        document.getElementById("md-toc-drawer").classList.remove("open");
      });
      tocList.appendChild(item);
    });

    // Optional highlight
    const countEl = document.getElementById("md-match-count");
    if (highlightTerm.trim().length >= 2) {
      const rx = new RegExp(`(${escapeRegex(highlightTerm.trim())})`, "gi");
      let matches = 0;
      const walk = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      const nodes = [];
      let n;
      while ((n = walk.nextNode())) {
        if (n.parentElement && !["SCRIPT", "STYLE", "MARK"].includes(n.parentElement.tagName) && rx.test(n.nodeValue)) {
          nodes.push(n);
        }
      }
      nodes.forEach(node => {
        const frag = document.createDocumentFragment();
        const parts = node.nodeValue.split(rx);
        parts.forEach((p, idx) => {
          if (idx % 2 === 1) {
            const mk = document.createElement("mark");
            mk.className = "hl";
            mk.textContent = p;
            frag.appendChild(mk);
            matches++;
          } else if (p) {
            frag.appendChild(document.createTextNode(p));
          }
        });
        node.parentNode.replaceChild(frag, node);
      });
      countEl.textContent = `${matches} hits`;
      const firstMark = container.querySelector("mark.hl");
      if (firstMark) firstMark.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      countEl.textContent = "";
    }
  };

  const loadMarkdownDoc = async (path, searchAfter = "", targetHash = "", pushHistory = false) => {
    state.activeDoc = path;
    saveState();
    renderMdPills();
    const markBtn = document.getElementById("mark-read-btn");
    markBtn.textContent = state.docsRead[path] ? "✓ Completed (Undo)" : "Mark Completed";

    const container = document.getElementById("md-content");
    if (!mdCache[path]) {
      container.innerHTML = "<p class='muted'>Loading guide...</p>";
      try {
        const res = await fetch(path);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        mdCache[path] = await res.text();
      } catch (err) {
        container.innerHTML = `<p>Could not load <code>${path}</code> (${err.message}). If opening from <code>file://</code>, serve via HTTP or GitHub Pages.</p>`;
        return;
      }
    }
    const q = searchAfter || document.getElementById("md-filter-input").value;
    renderMarkdownText(mdCache[path], q);
    if (targetHash) {
      const el = document.getElementById(targetHash.replace(/^#/, ""));
      if (el) {
        activeSectionTitle = el.textContent.trim();
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    }
    if (activeTab === "reader") syncUrlAndMeta(pushHistory, targetHash);
  };

  document.getElementById("toc-toggle-btn").addEventListener("click", () => {
    document.getElementById("md-toc-drawer").classList.toggle("open");
  });
  document.getElementById("toc-close-btn").addEventListener("click", () => {
    document.getElementById("md-toc-drawer").classList.remove("open");
  });
  document.getElementById("font-inc-btn").addEventListener("click", () => {
    state.fontSize = Math.min(22, (state.fontSize || 16) + 1);
    applyTheme(); saveState();
  });
  document.getElementById("font-dec-btn").addEventListener("click", () => {
    state.fontSize = Math.max(13, (state.fontSize || 16) - 1);
    applyTheme(); saveState();
  });
  document.getElementById("mark-read-btn").addEventListener("click", () => {
    state.docsRead[state.activeDoc] = !state.docsRead[state.activeDoc];
    saveState();
    renderMdPills();
    renderTracker();
    document.getElementById("mark-read-btn").textContent = state.docsRead[state.activeDoc] ? "✓ Completed (Undo)" : "Mark Completed";
  });

  let filterDebounce;
  document.getElementById("md-filter-input").addEventListener("input", (e) => {
    clearTimeout(filterDebounce);
    filterDebounce = setTimeout(() => {
      if (mdCache[state.activeDoc]) renderMarkdownText(mdCache[state.activeDoc], e.target.value);
    }, 220);
  });

  window.addEventListener("scroll", () => {
    if (!document.getElementById("tab-reader").classList.contains("active")) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    document.getElementById("md-read-progress").style.width = `${pct}%`;
  });

  // ==================== PDF READER (PDF.js) ====================
  let pdfLoadedOnce = false;
  let currentPdfDoc = null;
  let pdfPageNum = 1;
  let pdfScale = null; // null = auto-fit width
  let pdfRendering = false;
  let pdfPendingPage = null;

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js";
  }

  const renderPdfPills = () => {
    const wrap = document.getElementById("pdf-doc-pills");
    wrap.innerHTML = "";
    PDF_DOCS.forEach(p => {
      const btn = document.createElement("a");
      btn.className = `doc-pill ${state.activePdf === p.path ? "active" : ""} ${state.pdfsSolved[p.path] ? "completed" : ""}`;
      btn.textContent = p.title;
      btn.href = buildUrl({ tab: "pdf", pdf: p.id });
      btn.addEventListener("click", (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        loadPdfDoc(p.path, 1, true);
      });
      wrap.appendChild(btn);
    });
  };

  const renderPdfPage = async (num) => {
    if (!currentPdfDoc) return;
    pdfRendering = true;
    try {
      const page = await currentPdfDoc.getPage(num);
      const canvas = document.getElementById("pdf-canvas");
      const ctx = canvas.getContext("2d");
      const stageWidth = Math.max(280, document.getElementById("pdf-stage").clientWidth - 28);
      const unscaled = page.getViewport({ scale: 1 });
      const fitScale = stageWidth / unscaled.width;
      const scale = pdfScale || fitScale;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: scale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

      await page.render({ canvasContext: ctx, viewport }).promise;
      document.getElementById("pdf-page-num").value = num;
      document.getElementById("pdf-status").textContent = `Showing page ${num} of ${currentPdfDoc.numPages}`;
      if (activeTab === "pdf") syncUrlAndMeta(false);
    } catch (err) {
      document.getElementById("pdf-status").textContent = `Render error: ${err.message}. Use "Open / Download" above.`;
    }
    pdfRendering = false;
    if (pdfPendingPage !== null) {
      const next = pdfPendingPage;
      pdfPendingPage = null;
      renderPdfPage(next);
    }
  };

  const queuePdfPage = (num) => {
    if (!currentPdfDoc) return;
    const bounded = Math.max(1, Math.min(currentPdfDoc.numPages, num));
    pdfPageNum = bounded;
    if (pdfRendering) pdfPendingPage = bounded;
    else renderPdfPage(bounded);
  };

  const loadPdfDoc = async (path, initialPage = 1, pushHistory = false) => {
    pdfLoadedOnce = true;
    state.activePdf = path;
    saveState();
    renderPdfPills();
    document.getElementById("pdf-raw-link").href = path;
    document.getElementById("pdf-solved-check").checked = !!state.pdfsSolved[path];
    document.getElementById("pdf-status").textContent = `Loading ${path}...`;

    if (!window.pdfjsLib) {
      document.getElementById("pdf-status").innerHTML = `PDF.js unavailable offline. Tap <a href="${path}" target="_blank">Open / Download PDF</a>.`;
      return;
    }
    try {
      const task = window.pdfjsLib.getDocument(path);
      currentPdfDoc = await task.promise;
      document.getElementById("pdf-page-count").textContent = currentPdfDoc.numPages;
      pdfPageNum = Math.max(1, Math.min(currentPdfDoc.numPages, initialPage || 1));
      pdfScale = null;
      if (activeTab === "pdf") syncUrlAndMeta(pushHistory);
      renderPdfPage(pdfPageNum);
    } catch (err) {
      document.getElementById("pdf-status").textContent = `Could not load ${path} (${err.message}). Try "Open / Download".`;
    }
  };

  document.getElementById("pdf-prev").addEventListener("click", () => queuePdfPage(pdfPageNum - 1));
  document.getElementById("pdf-next").addEventListener("click", () => queuePdfPage(pdfPageNum + 1));
  document.getElementById("pdf-page-num").addEventListener("change", (e) => queuePdfPage(parseInt(e.target.value, 10) || 1));
  document.getElementById("pdf-zoom-in").addEventListener("click", () => {
    const stageWidth = Math.max(280, document.getElementById("pdf-stage").clientWidth - 28);
    pdfScale = (pdfScale || stageWidth / 600) * 1.2;
    renderPdfPage(pdfPageNum);
  });
  document.getElementById("pdf-zoom-out").addEventListener("click", () => {
    const stageWidth = Math.max(280, document.getElementById("pdf-stage").clientWidth - 28);
    pdfScale = Math.max(0.5, (pdfScale || stageWidth / 600) / 1.2);
    renderPdfPage(pdfPageNum);
  });
  document.getElementById("pdf-zoom-fit").addEventListener("click", () => {
    pdfScale = null;
    renderPdfPage(pdfPageNum);
  });
  document.getElementById("pdf-solved-check").addEventListener("change", (e) => {
    state.pdfsSolved[state.activePdf] = e.target.checked;
    saveState();
    renderPdfPills();
  });

  // PYQ Stopwatch
  let pyqSeconds = 0, pyqInterval = null;
  const formatSec = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  document.getElementById("pyq-timer-toggle").addEventListener("click", (e) => {
    if (pyqInterval) {
      clearInterval(pyqInterval); pyqInterval = null; e.target.textContent = "Resume Timer";
    } else {
      pyqInterval = setInterval(() => { pyqSeconds++; document.getElementById("pyq-timer-display").textContent = formatSec(pyqSeconds); }, 1000);
      e.target.textContent = "Pause Timer";
    }
  });
  document.getElementById("pyq-timer-reset").addEventListener("click", () => {
    clearInterval(pyqInterval); pyqInterval = null; pyqSeconds = 0;
    document.getElementById("pyq-timer-display").textContent = "00:00";
    document.getElementById("pyq-timer-toggle").textContent = "Start Timer";
  });

  // ==================== INTERACTIVE 120-Q MOCK ====================
  let mockQuestions = [];
  let mockPassage = "";
  let mockTimerInterval = null;

  const blockOf = (n) => {
    if (n <= 20) return "english";
    if (n <= 29) return "history";
    if (n <= 38) return "economy";
    if (n <= 50) return "polity";
    if (n <= 65) return "science";
    if (n <= 80) return "maths";
    if (n <= 95) return "labour";
    if (n <= 110) return "accountancy";
    return "current";
  };

  const parseMockMarkdown = (md) => {
    const [body, keyPart = ""] = md.split("## COMPLETE ANSWER KEY");
    const passageMatch = body.match(/\*Passage:\*\s*([\s\S]*?)\n\n\*\*Q1\.\*\*/);
    mockPassage = passageMatch ? passageMatch[1].trim() : "";

    const ansMap = {};
    const ansRx = /\|\s*\*\*(\d+)\*\*\s*\|\s*\*\*([a-d])\*\*\s*\|\s*([^|\n]+)/g;
    let m;
    while ((m = ansRx.exec(keyPart)) !== null) {
      ansMap[Number(m[1])] = { ans: m[2], note: m[3].trim() };
    }

    const qParts = body.split(/(?=^\*\*Q\d+\.\*\*)/m).filter(s => /^\*\*Q\d+\.\*\*/.test(s));
    mockQuestions = qParts.map(chunk => {
      const numMatch = chunk.match(/^\*\*Q(\d+)\.\*\*\s*([\s\S]*)/);
      const num = Number(numMatch[1]);
      // Clean trailing section headers
      const cleaned = numMatch[2].replace(/\n---[\s\S]*$/, "").replace(/\n###[\s\S]*$/, "").trim();
      const firstOptIdx = cleaned.search(/(?:^|\n|\s)\(a\)\s/);
      const stem = firstOptIdx >= 0 ? cleaned.slice(0, firstOptIdx).trim() : cleaned;
      const optZone = firstOptIdx >= 0 ? cleaned.slice(firstOptIdx) : "";

      const opts = {};
      const optRx = /(?:^|\s)\(([a-d])\)\s+([\s\S]*?)(?=(?:\s+\([a-d]\)\s+)|$)/g;
      let om;
      while ((om = optRx.exec(optZone)) !== null) {
        opts[om[1]] = om[2].trim();
      }
      const keyInfo = ansMap[num] || { ans: "", note: "" };
      return { num, block: blockOf(num), stem, opts, ans: keyInfo.ans, note: keyInfo.note };
    });
  };

  function computeMockStats() {
    let attempted = 0, correct = 0, wrong = 0;
    const ansEntries = Object.entries(state.mockAnswers || {});
    ansEntries.forEach(([qStr, chosen]) => {
      if (!chosen) return;
      const q = mockQuestions.find(x => x.num === Number(qStr));
      attempted++;
      if (q && q.ans) {
        if (chosen === q.ans) correct++;
        else wrong++;
      }
    });
    const net = correct * 2.5 - wrong * (2.5 / 3);
    return { attempted, correct, wrong, net };
  }

  const updateMockScoreboard = () => {
    const mode = document.getElementById("mock-mode-select").value;
    const stats = computeMockStats();
    document.getElementById("mock-attempted").textContent = `${stats.attempted} / ${mockQuestions.length || 120}`;
    const hideResult = mode === "exam" && !state.mockSubmitted;
    document.getElementById("mock-correct").textContent = hideResult ? "Hidden" : String(stats.correct);
    document.getElementById("mock-wrong").textContent = hideResult ? "Hidden" : String(stats.wrong);
    document.getElementById("mock-net").textContent = hideResult ? "-- / 300" : `${stats.net.toFixed(2)} / 300`;
    renderTracker();
  };

  const renderMock = () => {
    const filter = document.getElementById("mock-block-filter").value;
    const mode = document.getElementById("mock-mode-select").value;
    const list = document.getElementById("mock-questions-list");
    list.innerHTML = "";

    const filtered = mockQuestions.filter(q => {
      if (filter === "all") return true;
      if (filter === "flagged") return !!state.mockFlags[q.num];
      if (filter === "wrong") return state.mockAnswers[q.num] && state.mockAnswers[q.num] !== q.ans;
      return q.block === filter;
    });

    if ((filter === "all" || filter === "english") && mockPassage) {
      const pCard = document.createElement("div");
      pCard.className = "passage-card";
      pCard.innerHTML = `<strong>Directions (Q1–Q5) · Passage:</strong><br/>${mockPassage}`;
      list.appendChild(pCard);
    }

    if (filtered.length === 0) {
      list.innerHTML += `<div class="card muted">No questions match this filter yet.</div>`;
      return;
    }

    const fmtInline = (t) => {
      const html = t
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(/`(.*?)`/g, "<code>$1</code>");
      return window.DOMPurify ? window.DOMPurify.sanitize(html) : html;
    };

    filtered.forEach(q => {
      const chosen = state.mockAnswers[q.num];
      const showKey = (mode === "practice" && !!chosen) || state.mockSubmitted;
      const card = document.createElement("div");
      card.className = "q-card";

      const meta = document.createElement("div");
      meta.className = "q-meta";
      const hint = q.num >= 6 && q.num <= 10 ? " · Correct Preposition/Phrasal" : q.num >= 11 && q.num <= 15 ? " · Closest Meaning" : q.num >= 16 && q.num <= 18 ? " · Rearrange P,Q,R,S" : "";
      meta.innerHTML = `<span class="q-num">Q${q.num} · ${q.block.toUpperCase()}${hint}</span>`;
      const flagBtn = document.createElement("button");
      flagBtn.className = "btn btn-ghost btn-sm";
      flagBtn.textContent = state.mockFlags[q.num] ? "★ Bookmarked" : "☆ Bookmark";
      flagBtn.addEventListener("click", () => {
        state.mockFlags[q.num] = !state.mockFlags[q.num];
        saveState();
        renderMock();
      });
      meta.appendChild(flagBtn);
      card.appendChild(meta);

      const stem = document.createElement("div");
      stem.className = "q-stem";
      stem.innerHTML = fmtInline(q.stem);
      card.appendChild(stem);

      const optsWrap = document.createElement("div");
      optsWrap.className = "q-options";
      ["a", "b", "c", "d"].forEach(letter => {
        if (!q.opts[letter]) return;
        const btn = document.createElement("button");
        btn.className = "opt-btn";
        if (chosen === letter) btn.classList.add("selected");
        if (showKey) {
          if (letter === q.ans) btn.classList.add("correct");
          else if (chosen === letter && chosen !== q.ans) btn.classList.add("wrong");
        }
        btn.innerHTML = `<span class="opt-letter">(${letter})</span><span>${fmtInline(q.opts[letter])}</span>`;
        btn.addEventListener("click", () => {
          if (state.mockSubmitted) return;
          state.mockAnswers[q.num] = chosen === letter ? "" : letter;
          saveState();
          updateMockScoreboard();
          renderMock();
        });
        optsWrap.appendChild(btn);
      });
      card.appendChild(optsWrap);

      if (showKey) {
        const exp = document.createElement("div");
        exp.className = "q-explain";
        const verdict = chosen ? (chosen === q.ans ? "✅ Correct (+2.5)" : `❌ Wrong (−0.833) · Answer: (${q.ans})`) : `⚪ Unattempted · Answer: (${q.ans})`;
        exp.innerHTML = `<strong>${verdict}</strong><br/>${fmtInline(q.note)}`;
        card.appendChild(exp);
      }
      list.appendChild(card);
    });

    updateMockScoreboard();
  };

  const initMock = async () => {
    const path = "study-pack/05-PREDICTED-120Q-MOCK-AND-SOLUTIONS.md";
    if (!mdCache[path]) {
      try {
        const res = await fetch(path);
        mdCache[path] = await res.text();
      } catch (err) {
        document.getElementById("mock-questions-list").innerHTML = `<div class="card">Error loading mock: ${err.message}</div>`;
        return;
      }
    }
    parseMockMarkdown(mdCache[path]);
    document.getElementById("mock-timer").textContent = formatSec(state.mockTimerLeft ?? 7200);
    renderMock();
  };

  document.getElementById("mock-mode-select").addEventListener("change", renderMock);
  document.getElementById("mock-block-filter").addEventListener("change", () => {
    if (activeTab === "mock") syncUrlAndMeta(true);
    renderMock();
  });

  document.getElementById("mock-timer-btn").addEventListener("click", (e) => {
    if (mockTimerInterval) {
      clearInterval(mockTimerInterval); mockTimerInterval = null; e.target.textContent = "Resume Clock";
    } else {
      mockTimerInterval = setInterval(() => {
        state.mockTimerLeft = Math.max(0, (state.mockTimerLeft ?? 7200) - 1);
        document.getElementById("mock-timer").textContent = formatSec(state.mockTimerLeft);
        if (state.mockTimerLeft % 15 === 0) saveState();
        if (state.mockTimerLeft === 0) {
          clearInterval(mockTimerInterval);
          state.mockSubmitted = true;
          saveState();
          renderMock();
        }
      }, 1000);
      e.target.textContent = "Pause Clock";
    }
  });

  document.getElementById("mock-submit-btn").addEventListener("click", () => {
    state.mockSubmitted = true;
    clearInterval(mockTimerInterval); mockTimerInterval = null;
    saveState();
    renderMock();

    // Subject breakdown
    const blocks = ["english", "history", "economy", "polity", "science", "maths", "labour", "accountancy", "current"];
    const rows = blocks.map(b => {
      const qs = mockQuestions.filter(q => q.block === b);
      let c = 0, w = 0;
      qs.forEach(q => {
        const ch = state.mockAnswers[q.num];
        if (ch) { if (ch === q.ans) c++; else w++; }
      });
      const net = (c * 2.5 - w * (2.5 / 3)).toFixed(1);
      return `<tr><td>${b.toUpperCase()}</td><td>${qs.length}</td><td>${c}</td><td>${w}</td><td><strong>${net}</strong></td></tr>`;
    }).join("");
    const bd = document.getElementById("mock-breakdown");
    bd.classList.remove("hidden");
    bd.innerHTML = `<h3>Section-Wise Score Breakdown</h3><div class="table-scroll"><table><thead><tr><th>Section</th><th>Qs</th><th>Correct</th><th>Wrong</th><th>Net Marks</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    bd.scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("mock-reset-btn").addEventListener("click", () => {
    if (!confirm("Clear all your 120-Q mock answers and reset the 2-hour timer?")) return;
    state.mockAnswers = {};
    state.mockSubmitted = false;
    state.mockTimerLeft = 7200;
    clearInterval(mockTimerInterval); mockTimerInterval = null;
    document.getElementById("mock-timer").textContent = "120:00";
    document.getElementById("mock-timer-btn").textContent = "Start 2h Clock";
    document.getElementById("mock-breakdown").classList.add("hidden");
    saveState();
    renderMock();
  });

  // ==================== GLOBAL SEARCH & FLASHCARDS ====================
  let fcActiveCat = "All";
  let fcGridMode = false;
  let fcIndex = 0;

  const getFilteredFlashcards = () => {
    const mastered = state.fcMastered || {};
    if (fcActiveCat === "All") return FLASHCARDS;
    if (fcActiveCat === "Need Review") return FLASHCARDS.filter(c => !mastered[c.id]);
    return FLASHCARDS.filter(c => c.cat === fcActiveCat);
  };

  const renderFlashcards = () => {
    state.fcMastered = state.fcMastered || {};
    const masteredCount = FLASHCARDS.filter(c => state.fcMastered[c.id]).length;
    document.getElementById("fc-progress-text").textContent = `Mastered: ${masteredCount} / ${FLASHCARDS.length} · Tap card to flip`;
    document.getElementById("fc-progress-bar").style.width = FLASHCARDS.length ? `${(masteredCount / FLASHCARDS.length) * 100}%` : "0%";

    // Category Pills
    const cats = ["All", "Need Review", ...Array.from(new Set(FLASHCARDS.map(c => c.cat)))];
    const pillsEl = document.getElementById("fc-cat-pills");
    pillsEl.innerHTML = "";
    cats.forEach(cat => {
      const btn = document.createElement("a");
      btn.className = `doc-pill ${fcActiveCat === cat ? "active" : ""}`;
      const count = cat === "All" ? FLASHCARDS.length : cat === "Need Review" ? FLASHCARDS.length - masteredCount : FLASHCARDS.filter(c => c.cat === cat).length;
      btn.textContent = `${cat} (${count})`;
      btn.href = buildUrl({ tab: "cram", fc: cat !== "All" ? cat : "" });
      btn.addEventListener("click", (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        fcActiveCat = cat;
        fcIndex = 0;
        if (activeTab === "cram") syncUrlAndMeta(true);
        renderFlashcards();
      });
      pillsEl.appendChild(btn);
    });

    const filtered = getFilteredFlashcards();
    const focusWrap = document.getElementById("fc-focus-wrap");
    const grid = document.getElementById("flashcards-grid");

    if (fcGridMode) {
      focusWrap.classList.add("hidden");
      grid.classList.remove("hidden");
      grid.innerHTML = "";
      if (filtered.length === 0) {
        grid.innerHTML = `<div class="muted">All cards in this filter are mastered!</div>`;
        return;
      }
      filtered.forEach(fc => {
        const isDone = !!state.fcMastered[fc.id];
        const card = document.createElement("div");
        card.className = `flashcard ${isDone ? "mastered" : ""}`;
        card.innerHTML = `<div class="flashcard-q">${fc.q}</div><div class="flashcard-a hidden">${fc.a}</div><small class="muted">${fc.cat} · ${isDone ? "✓ Mastered" : "Tap to flip"}</small>`;
        card.addEventListener("click", () => {
          card.querySelector(".flashcard-a").classList.toggle("hidden");
        });
        grid.appendChild(card);
      });
    } else {
      grid.classList.add("hidden");
      focusWrap.classList.remove("hidden");
      const cardEl = document.getElementById("fc-focus-card");
      const qEl = document.getElementById("fc-focus-q");
      const aEl = document.getElementById("fc-focus-a");
      const catEl = document.getElementById("fc-focus-cat");
      const hintEl = document.getElementById("fc-focus-hint");

      if (filtered.length === 0) {
        catEl.textContent = "Done!";
        qEl.textContent = "All cards in this deck are mastered!";
        aEl.classList.add("hidden");
        hintEl.textContent = "Switch category to 'All' or reset mastery.";
        cardEl.classList.remove("mastered");
        return;
      }
      if (fcIndex >= filtered.length) fcIndex = 0;
      if (fcIndex < 0) fcIndex = filtered.length - 1;
      const fc = filtered[fcIndex];
      const isDone = !!state.fcMastered[fc.id];
      cardEl.classList.toggle("mastered", isDone);
      catEl.textContent = `${fc.cat} · Card ${fcIndex + 1} / ${filtered.length}${isDone ? " · ✓ Mastered" : ""}`;
      qEl.textContent = fc.q;
      aEl.textContent = fc.a;
      aEl.classList.add("hidden");
      hintEl.textContent = "Tap card to reveal answer";
    }
  };

  document.getElementById("fc-focus-card").addEventListener("click", () => {
    document.getElementById("fc-focus-a").classList.toggle("hidden");
  });
  document.getElementById("fc-prev-btn").addEventListener("click", () => {
    fcIndex--; renderFlashcards();
  });
  document.getElementById("fc-next-btn").addEventListener("click", () => {
    fcIndex++; renderFlashcards();
  });
  document.getElementById("fc-gotit-btn").addEventListener("click", () => {
    const filtered = getFilteredFlashcards();
    if (!filtered.length) return;
    state.fcMastered = state.fcMastered || {};
    state.fcMastered[filtered[fcIndex].id] = true;
    saveState();
    fcIndex++;
    renderFlashcards();
  });
  document.getElementById("fc-review-btn").addEventListener("click", () => {
    const filtered = getFilteredFlashcards();
    if (!filtered.length) return;
    state.fcMastered = state.fcMastered || {};
    delete state.fcMastered[filtered[fcIndex].id];
    saveState();
    fcIndex++;
    renderFlashcards();
  });
  document.getElementById("fc-mode-btn").addEventListener("click", (e) => {
    fcGridMode = !fcGridMode;
    e.target.textContent = fcGridMode ? "Switch to Focus Card" : "Switch to Grid View";
    renderFlashcards();
  });
  document.getElementById("fc-reset-btn").addEventListener("click", () => {
    if (!confirm("Reset flashcard mastery progress?")) return;
    state.fcMastered = {};
    fcIndex = 0;
    saveState();
    renderFlashcards();
  });

  let allDocsPreloaded = false;
  const preloadAllDocs = async () => {
    if (allDocsPreloaded) return;
    await Promise.all(STUDY_DOCS.map(async d => {
      if (!mdCache[d.path]) {
        try {
          const r = await fetch(d.path);
          if (r.ok) mdCache[d.path] = await r.text();
        } catch (_) {}
      }
    }));
    allDocsPreloaded = true;
  };

  let gSearchDebounce;
  document.getElementById("global-search-input").addEventListener("input", (e) => {
    clearTimeout(gSearchDebounce);
    const q = e.target.value.trim();
    const out = document.getElementById("global-search-results");
    if (q.length < 2) { out.innerHTML = ""; return; }
    gSearchDebounce = setTimeout(async () => {
      await preloadAllDocs();
      out.innerHTML = "";
      const ql = q.toLowerCase();
      let hits = 0;
      STUDY_DOCS.forEach(d => {
        const text = mdCache[d.path] || "";
        const lines = text.split("\n");
        lines.forEach((line, idx) => {
          if (hits >= 40) return;
          if (line.toLowerCase().includes(ql)) {
            hits++;
            const div = document.createElement("div");
            div.className = "search-hit";
            div.innerHTML = `<div class="search-hit-title">${d.title} · Line ${idx + 1}</div><div class="search-hit-snippet">${line.replace(/</g, "&lt;").slice(0, 220)}</div>`;
            div.addEventListener("click", () => {
              document.getElementById("md-filter-input").value = q;
              switchTab("reader");
              loadMarkdownDoc(d.path, q);
            });
            out.appendChild(div);
          }
        });
      });
      if (hits === 0) out.innerHTML = `<div class="muted">No matches found for "${q.replace(/</g, "&lt;")}".</div>`;
    }, 200);
  });

  // ==================== AUDIOBOOK PLAYER ====================
  let activeAudioId = state.activeAudioId || (AUDIO_CHAPTERS[0] && AUDIO_CHAPTERS[0].id) || "ch1";
  let audioRate = state.audioRate || 1.0;

  const renderAudioPills = () => {
    const wrap = document.getElementById("audio-chapter-pills");
    if (!wrap) return;
    wrap.innerHTML = "";
    AUDIO_CHAPTERS.forEach(ch => {
      const a = document.createElement("a");
      a.className = `doc-pill ${activeAudioId === ch.id ? "active" : ""}`;
      a.textContent = ch.title;
      a.href = buildUrl({ tab: "audio", ch: ch.id });
      a.addEventListener("click", (e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        loadAudioChapter(ch.id, true, true);
      });
      wrap.appendChild(a);
    });
  };

  const updateSpeedButtons = () => {
    document.querySelectorAll("#audio-speed-pills button").forEach(b => {
      b.classList.toggle("active", Number(b.dataset.rate) === Number(audioRate));
    });
  };

  const loadAudioChapter = (chId, autoPlay = false, pushHistory = false) => {
    if (!AUDIO_CHAPTERS.length) return;
    const idx = AUDIO_CHAPTERS.findIndex(c => c.id === chId);
    const ch = idx >= 0 ? AUDIO_CHAPTERS[idx] : AUDIO_CHAPTERS[0];
    activeAudioId = ch.id;
    state.activeAudioId = ch.id;
    saveState();
    renderAudioPills();

    document.getElementById("audio-cat-badge").textContent = ch.cat;
    document.getElementById("audio-title").textContent = ch.title;
    document.getElementById("audio-transcript").textContent = ch.script;

    const player = document.getElementById("audio-player");
    if (player.getAttribute("data-ch") !== ch.id) {
      player.setAttribute("data-ch", ch.id);
      player.src = ch.src;
      player.playbackRate = audioRate;
    }
    if (autoPlay) player.play().catch(() => {});

    if ("mediaSession" in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: ch.title,
          artist: "EPFO APFC 2026 Audiobook",
          album: ch.cat
        });
        navigator.mediaSession.setActionHandler("previoustrack", () => stepAudio(-1));
        navigator.mediaSession.setActionHandler("nexttrack", () => stepAudio(1));
      } catch (_) {}
    }

    if (activeTab === "audio") syncUrlAndMeta(pushHistory);
  };

  const stepAudio = (delta) => {
    if (!AUDIO_CHAPTERS.length) return;
    const idx = AUDIO_CHAPTERS.findIndex(c => c.id === activeAudioId);
    const nextIdx = (idx + delta + AUDIO_CHAPTERS.length) % AUDIO_CHAPTERS.length;
    loadAudioChapter(AUDIO_CHAPTERS[nextIdx].id, true, true);
  };

  document.querySelectorAll("#audio-speed-pills button").forEach(btn => {
    btn.addEventListener("click", () => {
      audioRate = Number(btn.dataset.rate) || 1;
      state.audioRate = audioRate;
      saveState();
      document.getElementById("audio-player").playbackRate = audioRate;
      updateSpeedButtons();
    });
  });

  document.getElementById("audio-prev-btn")?.addEventListener("click", () => stepAudio(-1));
  document.getElementById("audio-next-btn")?.addEventListener("click", () => stepAudio(1));
  document.getElementById("audio-player")?.addEventListener("ended", () => {
    if (document.getElementById("audio-autoplay")?.checked) {
      const idx = AUDIO_CHAPTERS.findIndex(c => c.id === activeAudioId);
      if (idx >= 0 && idx + 1 < AUDIO_CHAPTERS.length) stepAudio(1);
    }
  });

  document.getElementById("audio-tts-fallback")?.addEventListener("click", (e) => {
    if (!("speechSynthesis" in window)) {
      alert("Browser speech synthesis not supported here.");
      return;
    }
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      e.target.textContent = "🔊 Browser Voice Fallback";
      return;
    }
    const ch = AUDIO_CHAPTERS.find(c => c.id === activeAudioId) || AUDIO_CHAPTERS[0];
    if (!ch) return;
    const u = new SpeechSynthesisUtterance(ch.script);
    u.lang = "en-IN";
    u.rate = Math.min(1.5, audioRate);
    u.onend = () => { e.target.textContent = "🔊 Browser Voice Fallback"; };
    window.speechSynthesis.speak(u);
    e.target.textContent = "⏹ Stop Voice";
  });

  // Boot & Route Hydration from URL Query Params
  const applyRouteFromUrl = () => {
    const sp = new URLSearchParams(window.location.search);
    const t = sp.get("tab");
    const docParam = sp.get("doc");
    const pdfParam = sp.get("pdf");
    const pageParam = parseInt(sp.get("page") || "1", 10) || 1;
    const blockParam = sp.get("block");
    const fcParam = sp.get("fc");
    const chParam = sp.get("ch");
    const targetHash = window.location.hash || "";

    if (docParam) state.activeDoc = docPathFromId(docParam);
    if (pdfParam) state.activePdf = pdfPathFromId(pdfParam);
    if (blockParam) {
      const sel = document.getElementById("mock-block-filter");
      if (sel && Array.from(sel.options).some(o => o.value === blockParam)) sel.value = blockParam;
    }
    if (fcParam) fcActiveCat = fcParam;
    if (chParam) activeAudioId = chParam;

    renderTracker();
    renderMdPills();
    renderPdfPills();
    renderFlashcards();
    updateSpeedButtons();
    loadAudioChapter(activeAudioId, false, false);

    const validTabs = ["tracker", "reader", "pdf", "mock", "cram", "audio"];
    if (t && validTabs.includes(t)) {
      switchTab(t, { skipUrl: true, targetHash, targetPage: pageParam });
      if (t === "reader" && mdCache[state.activeDoc]) loadMarkdownDoc(state.activeDoc, "", targetHash);
      if (t === "pdf" && pdfLoadedOnce) loadPdfDoc(state.activePdf, pageParam);
      syncUrlAndMeta(false, targetHash);
    } else {
      syncUrlAndMeta(false, "");
    }
  };

  window.addEventListener("popstate", applyRouteFromUrl);
  applyRouteFromUrl();
})();
