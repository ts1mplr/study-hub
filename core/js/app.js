window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.App = (function () {
  const LETTERS = "ABCDEFGH";
  const Registry = window.STUDY_HUB.Registry;
  const Store = window.STUDY_HUB.Store;
  const Grader = window.STUDY_HUB.Grader;
  const Media = window.STUDY_HUB.Media;
  const Drawer = window.STUDY_HUB.Drawer;
  const Exam = window.STUDY_HUB.Exam;

  const E = id => document.getElementById(id);

  // Global state
  const globalSaved = Store.loadGlobal();
  const appState = {
    view: "hub",            // "hub" | "workspace"
    theme: globalSaved.theme || "light",
    hubQuery: "",
    hubCat: "all",
    singleMode: false,
    subject: null,
    // Per-subject runtime workspace state
    tab: "chapters",
    tab2Sub: "all",
    tab5Sub: "read",
    theoryCh: 1,
    theoryQuery: "",
    answers: {},
    flags: {},
    fcStatus: {},
    theoryRead: {},
    orders: {},
    filters: { ch: "all", type: "all", status: "all" },
    cur: 0,
    hintOpen: false,
    fc: { ch: "all", mastery: "all", idx: 0, flipped: false, list: [] },
    exam: null,
    examTimer: null,
    genCache: {},
    genById: {}
  };

  let el = {};

  function bindElements() {
    el = {
      hubView: E("hubView"),
      workspaceView: E("workspaceView"),
      // Hub elements
      hubTitle: E("hubTitle"),
      hubSub: E("hubSub"),
      hubKpis: E("hubKpis"),
      hubSearch: E("hubSearch"),
      hubCats: E("hubCats"),
      hubGrid: E("hubGrid"),
      btnHubTheme: E("btnHubTheme"),
      btnHubExportAll: E("btnHubExportAll"),
      btnHubImport: E("btnHubImport"),
      hubImportFile: E("hubImportFile"),
      // Workspace header
      btnBackHub: E("btnBackHub"),
      wsTitle: E("wsTitle"),
      wsSub: E("wsSub"),
      btnTheme: E("btnTheme"),
      tabs: E("tabs"),
      subtabs: E("subtabs"),
      // Workspace views
      quizWrap: E("quizWrap"),
      fcWrap: E("fcWrap"),
      examCfgWrap: E("examCfgWrap"),
      theoryWrap: E("theoryWrap"),
      // Sidebar
      sDone: E("sDone"),
      sOk: E("sOk"),
      sBad: E("sBad"),
      bar: E("bar"),
      btnChStats: E("btnChStats"),
      examTimerBox: E("examTimerBox"),
      timer: E("timer"),
      filterBox: E("filterBox"),
      filterChTitle: E("filterChTitle"),
      fChapter: E("fChapter"),
      fType: E("fType"),
      fStatus: E("fStatus"),
      grid: E("grid"),
      card: E("card"),
      sidePractice: E("sidePractice"),
      sideExam: E("sideExam"),
      btnShuffle: E("btnShuffle"),
      btnReset: E("btnReset"),
      btnExport: E("btnExport"),
      btnImport: E("btnImport"),
      importFile: E("importFile"),
      btnSubmitExam: E("btnSubmitExam"),
      btnBackExamCfg: E("btnBackExamCfg"),
      // Modals
      statsModalBackdrop: E("statsModalBackdrop"),
      statsModalTitle: E("statsModalTitle"),
      statsModalBody: E("statsModalBody"),
      statsModalClose: E("statsModalClose"),
      addSubjModalBackdrop: E("addSubjModalBackdrop"),
      addSubjModalClose: E("addSubjModalClose")
    };
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", appState.theme);
    const label = appState.theme === "dark" ? "☀ Sáng" : "🌙 Tối";
    if (el.btnTheme) el.btnTheme.textContent = label;
    if (el.btnHubTheme) el.btnHubTheme.textContent = label;
    applyAccent();
  }

  function applyAccent() {
    const root = document.documentElement;
    if (appState.view === "workspace" && appState.subject && appState.subject.accent) {
      const col = appState.theme === "dark" && appState.subject.accentDark
        ? appState.subject.accentDark
        : appState.subject.accent;
      root.style.setProperty("--acc", col);
      root.style.setProperty("--acc-h", col);
    } else {
      root.style.removeProperty("--acc");
      root.style.removeProperty("--acc-h");
    }
  }

  function toggleTheme() {
    appState.theme = appState.theme === "dark" ? "light" : "dark";
    Store.saveGlobal({ theme: appState.theme });
    applyTheme();
  }

  function saveSubjectState() {
    if (!appState.subject) return;
    Store.saveSubject(appState.subject.id, {
      answers: appState.answers,
      flags: appState.flags,
      fcStatus: appState.fcStatus,
      theoryRead: appState.theoryRead,
      orders: appState.orders
    });
  }

  function renderMath(node) {
    if (!node || !window.renderMathInElement) return;
    if (appState.subject && appState.subject.features && appState.subject.features.katex === false) return;
    window.renderMathInElement(node, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function downloadJson(obj, filename) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(file, targetSubjectId) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        const ids = Registry.getSubjects().map(s => s.id);
        const res = Store.parseAndImport(obj, targetSubjectId, ids);
        if (!res.ok) {
          alert(res.message);
          return;
        }
        if (res.theme) {
          appState.theme = res.theme;
          applyTheme();
        }
        if (appState.view === "workspace" && appState.subject && res.importedSubjectIds.includes(appState.subject.id)) {
          const fresh = Store.loadSubject(appState.subject.id);
          appState.answers = fresh.answers;
          appState.flags = fresh.flags;
          appState.fcStatus = fresh.fcStatus;
          appState.theoryRead = fresh.theoryRead;
          appState.orders = fresh.orders;
          renderMain();
        } else {
          renderHub();
        }
        alert(res.message);
      } catch (e) {
        alert("Không thể đọc file JSON: " + e.message);
      }
    };
    reader.readAsText(file);
  }

  // =========================================================
  // HUB LAUNCHER
  // =========================================================
  function renderHub() {
    appState.view = "hub";
    clearInterval(appState.examTimer);
    Drawer.close();
    closeStatsModal();
    closeAddSubjectModal();
    el.hubView.classList.remove("hidden");
    el.workspaceView.classList.add("hidden");
    document.title = "Study Hub · Nền tảng ôn thi đa môn offline";
    applyAccent();

    const subjects = Registry.getSubjects();
    let totalQ = 0, totalGen = 0, totalDone = 0;
    const summaries = {};
    subjects.forEach(s => {
      const sum = Store.computeSubjectSummary(s);
      summaries[s.id] = sum;
      totalQ += sum.totalStatic;
      totalGen += sum.genCount;
      totalDone += sum.done;
    });

    el.hubSub.textContent = `${subjects.length} môn học · 100% offline · Tiến độ lưu tách biệt theo từng môn`;
    el.hubKpis.innerHTML = `
      <div class="hub-kpi"><b>${subjects.length}</b><span>môn học</span></div>
      <div class="hub-kpi"><b>${totalQ}</b><span>câu hỏi tĩnh</span></div>
      <div class="hub-kpi"><b>${totalGen}</b><span>bộ đổi số</span></div>
      <div class="hub-kpi"><b style="color:var(--ok)">${totalDone}</b><span>đã làm</span></div>
    `;

    // Search & Category filter bar
    const cats = [...new Set(subjects.map(s => s.category || "Tổng hợp"))];
    if (el.hubSearch) el.hubSearch.parentElement.classList.toggle("hidden", subjects.length < 2 && cats.length < 2);
    if (el.hubCats) {
      if (cats.length >= 2) {
        const allCats = ["all", ...cats];
        el.hubCats.innerHTML = allCats.map(c =>
          `<button type="button" class="pill${appState.hubCat === c ? " on" : ""}" data-cat="${Media.esc(c)}">${c === "all" ? "Tất cả" : Media.esc(c)}</button>`
        ).join("");
        el.hubCats.querySelectorAll(".pill").forEach(btn => {
          btn.onclick = () => {
            appState.hubCat = btn.dataset.cat;
            renderHub();
          };
        });
      } else {
        el.hubCats.innerHTML = "";
      }
    }

    const q = appState.hubQuery.trim().toLowerCase();
    const filtered = subjects.filter(s => {
      if (appState.hubCat !== "all" && (s.category || "Tổng hợp") !== appState.hubCat) return false;
      if (!q) return true;
      const hay = `${s.code} ${s.name} ${s.subtitle} ${s.semester || ""} ${s.category}`.toLowerCase();
      return hay.includes(q);
    });

    const cardsHtml = filtered.map(s => {
      const sum = summaries[s.id];
      const chips = [
        s.semester ? `Kỳ ${s.semester}` : "",
        `${s.chapters.length} ${(s.chapterLabel || "chương").toLowerCase()}`,
        `${sum.totalStatic} câu`,
        sum.genCount ? `${sum.genCount} đổi số` : "",
        sum.fcTotal ? `${sum.fcTotal} thẻ` : "",
        sum.theoryTotal ? `lý thuyết` : ""
      ].filter(Boolean).map(t => `<span class="subj-chip">${Media.esc(t)}</span>`).join("");

      const accText = sum.done ? ` · Đúng ${sum.pctAcc}%` : "";
      return `
        <div class="subj-card" style="--sacc:${Media.esc(s.accent || "#1f5fd6")}">
          <div class="subj-card-top">
            <div class="subj-icon-wrap">${s.icon || "📘"}</div>
            <div class="subj-title-col">
              <div class="subj-badge">${Media.esc(s.code)} · ${Media.esc(s.category || "Tổng hợp")}</div>
              <h3>${Media.esc(s.name)}</h3>
              <div class="subj-sub">${Media.esc(s.subtitle || "")}</div>
            </div>
          </div>
          <div class="subj-chips">${chips}</div>
          <div class="subj-prog">
            <div class="subj-prog-row">
              <span>Tiến độ: <b>${sum.done}/${sum.totalStatic}</b> câu${accText}</span>
              <b>${sum.pctDone}%</b>
            </div>
            <div class="subj-prog-bar"><i style="width:${sum.pctDone}%"></i></div>
          </div>
          <div class="subj-actions">
            <button type="button" class="btn pri" data-open="${Media.esc(s.id)}">Vào học →</button>
            <button type="button" class="btn sm" title="Export tiến độ môn ${Media.esc(s.code)}" data-exp="${Media.esc(s.id)}">⬇ JSON</button>
          </div>
        </div>
      `;
    }).join("");

    const addCard = `
      <button type="button" class="subj-card-add" id="btnAddSubjCard">
        <span class="plus">+</span>
        <b>Thêm môn học mới</b>
        <span>Dựa theo mẫu chuẩn của IT4593 trong <code>subjects/_template/</code></span>
      </button>
    `;

    el.hubGrid.innerHTML = cardsHtml + addCard;
    el.hubGrid.querySelectorAll("[data-open]").forEach(btn => {
      btn.onclick = () => openSubject(btn.dataset.open, true);
    });
    el.hubGrid.querySelectorAll("[data-exp]").forEach(btn => {
      btn.onclick = ev => {
        ev.stopPropagation();
        const sid = btn.dataset.exp;
        downloadJson(Store.buildSubjectExport(sid), `${sid}-progress-${new Date().toISOString().slice(0, 10)}.json`);
      };
    });
    const addBtn = E("btnAddSubjCard");
    if (addBtn) addBtn.onclick = openAddSubjectModal;
  }

  function openAddSubjectModal() {
    if (el.addSubjModalBackdrop) el.addSubjModalBackdrop.classList.remove("hidden");
  }
  function closeAddSubjectModal() {
    if (el.addSubjModalBackdrop) el.addSubjModalBackdrop.classList.add("hidden");
  }

  // =========================================================
  // WORKSPACE LIFECYCLE
  // =========================================================
  function enabledTabsFor(subject) {
    const t = (subject.features && subject.features.tabs) || {};
    const order = ["chapters", "practice_exam", "flashcards", "mock_exam", "theory"];
    return order.filter(id => t[id] && t[id].enabled !== false);
  }

  function openSubject(subjectId, updateHash) {
    const subject = Registry.getSubject(subjectId);
    if (!subject) {
      renderHub();
      return;
    }
    clearInterval(appState.examTimer);
    appState.subject = subject;
    appState.view = "workspace";
    appState.exam = null;
    appState.hintOpen = false;
    appState.cur = 0;
    appState.filters = { ch: "all", type: "all", status: "all" };
    appState.theoryQuery = "";
    appState.theoryCh = subject.chapters.length ? subject.chapters[0].num : 1;
    appState.tab2Sub = "all";
    appState.tab5Sub = "read";

    const stored = Store.loadSubject(subject.id);
    appState.answers = stored.answers;
    appState.flags = stored.flags;
    appState.fcStatus = stored.fcStatus;
    appState.theoryRead = stored.theoryRead;
    appState.orders = stored.orders;
    appState.fc = {
      ch: "all",
      mastery: "all",
      idx: 0,
      flipped: false,
      list: (subject.data.flashcards || []).slice()
    };

    // Instantiate fresh dynamic generators for this subject
    appState.genCache = {};
    appState.genById = {};
    (subject.data.generators || []).forEach(g => {
      appState.genById[g.id] = g;
      appState.genCache[g.id] = g.generate();
    });

    const enabled = enabledTabsFor(subject);
    appState.tab = enabled.length ? enabled[0] : "chapters";

    Store.saveGlobal({ lastSubject: subject.id });
    if (updateHash && window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", `#subject=${encodeURIComponent(subject.id)}`);
      } catch (e) {}
    }

    el.hubView.classList.add("hidden");
    el.workspaceView.classList.remove("hidden");
    const hideBack = appState.singleMode && Registry.getSubjects().length <= 1;
    el.btnBackHub.classList.toggle("hidden", hideBack);

    document.title = `Ôn thi ${subject.name} – ${subject.code}`;
    el.wsTitle.textContent = `Ôn thi ${subject.name} – ${subject.code}`;
    applyAccent();

    Drawer.mountSubject(subject);
    populateFilters();
    renderTabs();
    renderMain();
    window.scrollTo({ top: 0 });
  }

  function backToHub() {
    if (appState.exam && !appState.exam.submitted) {
      if (!confirm("Bạn đang thi thử dở. Quay lại chọn môn sẽ mất bài làm đang thi?")) return;
    }
    clearInterval(appState.examTimer);
    appState.exam = null;
    appState.subject = null;
    if (window.history && window.history.replaceState) {
      try {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch (e) {}
    }
    renderHub();
    window.scrollTo({ top: 0 });
  }

  // =========================================================
  // WORKSPACE DATA HELPERS
  // =========================================================
  function chMap() {
    const chs = (appState.subject && appState.subject.chapters) || [];
    return Object.fromEntries(chs.map(c => [c.num, c]));
  }

  function poolForTab() {
    const s = appState.subject;
    if (!s) return [];
    if (appState.tab === "chapters") return s.data.chapterQuestionsFlat || [];
    if (appState.tab === "theory" && appState.tab5Sub === "quiz") return s.data.theoryQuiz || [];
    if (appState.tab === "practice_exam") {
      const old = s.data.oldExams || [];
      const gen = (s.data.generators || []).map(g => appState.genCache[g.id]);
      if (appState.tab2Sub === "old") return old;
      if (appState.tab2Sub === "gen") return gen;
      return old.concat(gen);
    }
    if (appState.tab === "mock_exam" && appState.exam) return appState.exam.items;
    return [];
  }

  function orderKey() {
    if (appState.tab === "practice_exam") return `p2_${appState.tab2Sub}`;
    if (appState.tab === "theory") return "theory_quiz";
    return appState.tab;
  }

  function orderedIds(pool) {
    const k = orderKey();
    const valid = new Set(pool.map(q => q.id));
    const ord = (appState.orders[k] || []).filter(id => valid.has(id));
    pool.forEach(q => { if (!ord.includes(q.id)) ord.push(q.id); });
    appState.orders[k] = ord;
    return ord;
  }

  function getQById(id) {
    if (!appState.subject) return null;
    if (appState.tab === "mock_exam" && appState.exam) return appState.exam.byId[id] || null;
    if (appState.genCache[id]) return appState.genCache[id];
    const d = appState.subject.data;
    return d.chapterQuestionsFlat.find(q => q.id === id)
      || d.oldExams.find(q => q.id === id)
      || d.theoryQuiz.find(q => q.id === id)
      || null;
  }

  function currentList() {
    if (appState.tab === "mock_exam") return appState.exam ? appState.exam.ids : [];
    const pool = poolForTab();
    const ord = orderedIds(pool);
    return ord.filter(id => {
      const q = getQById(id);
      if (!q) return false;
      if (appState.filters.ch !== "all" && q.chapter !== +appState.filters.ch) return false;
      if (appState.filters.type !== "all") {
        if (appState.filters.type === "gen" && q.type !== "gen") return false;
        if (appState.filters.type !== "gen" && Grader.effectiveType(q) !== appState.filters.type) return false;
      }
      const a = appState.answers[id];
      if (appState.filters.status === "todo" && a && a.checked) return false;
      if (appState.filters.status === "bad" && !(a && a.checked && !a.ok)) return false;
      if (appState.filters.status === "flagged" && !appState.flags[id]) return false;
      return true;
    });
  }

  function activeBucket() {
    return appState.tab === "mock_exam" && appState.exam ? appState.exam.answers : appState.answers;
  }
  function activeFlags() {
    return appState.tab === "mock_exam" && appState.exam ? appState.exam.flags : appState.flags;
  }

  // =========================================================
  // TABS & FILTERS
  // =========================================================
  function renderTabs() {
    const s = appState.subject;
    if (!s) return;
    const d = s.data;
    const tCfg = s.features.tabs;
    const enabled = enabledTabsFor(s);
    const meta = {
      chapters: `${d.chapterQuestionsFlat.length} câu`,
      practice_exam: `${d.oldExams.length + d.generators.length} bài`,
      flashcards: `${d.flashcards.length} thẻ`,
      mock_exam: appState.exam && !appState.exam.submitted ? "Đang thi" : `${tCfg.mock_exam.defaultCount || 40} câu`,
      theory: `${d.theoryNotes.length} ch · ${d.theoryQuiz.length} câu`
    };

    el.tabs.innerHTML = enabled.map((id, idx) =>
      `<button type="button" class="tab${appState.tab === id ? " on" : ""}" data-tab="${id}"><b>Tab ${idx + 1} · ${tCfg[id].label}</b><span class="cnt">${meta[id]}</span></button>`
    ).join("");
    el.tabs.querySelectorAll(".tab").forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    if (appState.tab === "practice_exam") {
      const hasOld = d.oldExams.length > 0;
      const hasGen = d.generators.length > 0;
      if (hasOld && hasGen) {
        el.subtabs.classList.remove("hidden");
        el.subtabs.innerHTML = `
          <button type="button" class="pill${appState.tab2Sub === "all" ? " on" : ""}" data-sub="all">Tất cả (${d.oldExams.length + d.generators.length})</button>
          <button type="button" class="pill${appState.tab2Sub === "old" ? " on" : ""}" data-sub="old">Đề thi cũ (${d.oldExams.length})</button>
          <button type="button" class="pill${appState.tab2Sub === "gen" ? " on" : ""}" data-sub="gen">Tính toán đổi số (${d.generators.length})</button>
          <span class="subtabs-note">Mẹo: Bài tập động có nút <b>"Đổi số bài này"</b> để sinh đề mới vô hạn.</span>
        `;
        el.subtabs.querySelectorAll(".pill").forEach(p => {
          p.onclick = () => {
            appState.tab2Sub = p.dataset.sub;
            appState.cur = 0;
            appState.hintOpen = false;
            renderTabs();
            renderMain();
          };
        });
      } else {
        el.subtabs.classList.add("hidden");
      }
    } else if (appState.tab === "theory") {
      const hasRead = d.theoryNotes.length > 0;
      const hasQuiz = d.theoryQuiz.length > 0;
      if (hasRead && hasQuiz) {
        el.subtabs.classList.remove("hidden");
        el.subtabs.innerHTML = `
          <button type="button" class="pill${appState.tab5Sub === "read" ? " on" : ""}" data-sub="read">📖 Lý thuyết tổng hợp</button>
          <button type="button" class="pill${appState.tab5Sub === "quiz" ? " on" : ""}" data-sub="quiz">📝 Trắc nghiệm lý thuyết (${d.theoryQuiz.length} câu)</button>
          <span class="subtabs-note">Đọc tóm tắt lý thuyết rồi chuyển ngay sang làm câu hỏi trắc nghiệm tương ứng.</span>
        `;
        el.subtabs.querySelectorAll(".pill").forEach(p => {
          p.onclick = () => {
            appState.tab5Sub = p.dataset.sub;
            appState.cur = 0;
            appState.hintOpen = false;
            renderTabs();
            renderMain();
          };
        });
      } else {
        appState.tab5Sub = hasRead ? "read" : "quiz";
        el.subtabs.classList.add("hidden");
      }
    } else {
      el.subtabs.classList.add("hidden");
    }

    const totalStatic = Registry.getAllStaticQuestions(s).length;
    const chPart = `${s.chapters.length} ${(s.chapterLabel || "Chương").toLowerCase()}`;
    const genPart = d.generators.length ? ` + ${d.generators.length} bộ sinh động` : "";
    el.wsSub.textContent = `${s.code}${s.subtitle ? " · " + s.subtitle : ""} · ${chPart} · ${totalStatic} câu tĩnh${genPart}`;
  }

  function populateFilters() {
    const s = appState.subject;
    if (!s) return;
    const chs = s.chapters || [];
    const lbl = s.chapterLabel || "Chương";
    if (el.filterChTitle) el.filterChTitle.textContent = lbl + (s.sourceNote ? ` (${s.sourceNote})` : "");
    el.fChapter.innerHTML = `<option value="all">Tất cả ${lbl.toLowerCase()}</option>` +
      chs.map(c => `<option value="${c.num}">${lbl} ${c.num} · ${c.short || c.title}${c.slide ? ` (${c.slide})` : ""}</option>`).join("");
    el.fChapter.value = appState.filters.ch;
    el.fType.value = appState.filters.type;
    el.fStatus.value = appState.filters.status;
    if (el.btnChStats) el.btnChStats.classList.toggle("hidden", s.features.chapterStats === false || !chs.length);
  }

  function switchTab(tabId) {
    appState.tab = tabId;
    appState.cur = 0;
    appState.hintOpen = false;
    updateDrawerLock();
    renderTabs();
    renderMain();
    window.scrollTo({ top: 0 });
  }

  function updateDrawerLock() {
    const lock = appState.tab === "mock_exam" && appState.exam && !appState.exam.submitted;
    Drawer.setLocked(lock);
  }

  function renderMain() {
    if (!appState.subject) return;
    updateDrawerLock();
    const isTheoryRead = appState.tab === "theory" && appState.tab5Sub === "read";
    const isQuiz = appState.tab === "chapters"
      || appState.tab === "practice_exam"
      || (appState.tab === "theory" && appState.tab5Sub === "quiz")
      || (appState.tab === "mock_exam" && appState.exam);

    el.quizWrap.classList.toggle("hidden", !isQuiz);
    el.fcWrap.classList.toggle("hidden", appState.tab !== "flashcards");
    el.examCfgWrap.classList.toggle("hidden", !(appState.tab === "mock_exam" && !appState.exam));
    el.theoryWrap.classList.toggle("hidden", !isTheoryRead);

    if (appState.tab === "flashcards") { renderFlashcards(); return; }
    if (isTheoryRead) { renderTheoryReader(); return; }
    if (appState.tab === "mock_exam" && !appState.exam) { renderExamConfig(); return; }

    const inExam = appState.tab === "mock_exam";
    el.filterBox.classList.toggle("hidden", inExam);
    el.sidePractice.classList.toggle("hidden", inExam);
    el.sideExam.classList.toggle("hidden", !inExam);
    el.examTimerBox.classList.toggle("hidden", !inExam);
    if (inExam) updateSubmitBtnText();
    drawQuiz();
  }

  // =========================================================
  // STATS & QUESTION GRID
  // =========================================================
  function updateStats() {
    let done = 0, ok = 0, bad = 0, total = 0;
    if (appState.tab === "mock_exam" && appState.exam) {
      total = appState.exam.ids.length;
      appState.exam.ids.forEach(id => {
        const a = appState.exam.answers[id];
        if (a && Grader.hasAnswer(appState.exam.byId[id], a.pick)) done++;
        if (appState.exam.submitted && a && a.checked) { a.ok ? ok++ : bad++; }
      });
    } else {
      const pool = poolForTab();
      total = pool.length;
      pool.forEach(q => {
        const a = appState.answers[q.id];
        if (a && a.checked) { done++; a.ok ? ok++ : bad++; }
      });
    }
    el.sDone.textContent = `${done}/${total}`;
    el.sOk.textContent = ok;
    el.sBad.textContent = bad;
    el.bar.style.width = total ? `${(100 * done) / total}%` : "0%";
  }

  function drawGrid(list) {
    const bucket = activeBucket();
    const flags = activeFlags();
    const inLiveExam = appState.tab === "mock_exam" && appState.exam && !appState.exam.submitted;
    el.grid.innerHTML = "";
    list.forEach((id, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = i + 1;
      const a = bucket[id];
      const q = getQById(id);
      if (inLiveExam) {
        if (a && Grader.hasAnswer(q, a.pick)) b.className = "ans";
      } else if (a && a.checked) {
        b.className = a.ok ? "ok" : "bad";
      }
      if (flags[id]) b.classList.add("flagged");
      if (i === appState.cur) b.classList.add("cur");
      b.title = q ? `Ch.${q.chapter} · ${q.topic || ""}` : "";
      b.onclick = () => {
        if (appState.tab === "mock_exam" && appState.exam && appState.exam.showResult) {
          appState.exam.showResult = false;
          updateSubmitBtnText();
        }
        appState.cur = i;
        appState.hintOpen = false;
        drawQuiz();
      };
      el.grid.appendChild(b);
    });
  }

  // =========================================================
  // QUIZ CARD
  // =========================================================
  function typeBadge(q) {
    if (q.type === "gen") return `<span class="tag t-gen">Đổi số động</span>`;
    if (q.type === "ms") return `<span class="tag t-ms">Chọn nhiều</span>`;
    if (q.type === "sa") return `<span class="tag t-sa">${Grader.isTextSA(q) ? "Trả lời chữ" : "Trả lời ngắn"}</span>`;
    return `<span class="tag t-mc">Chọn 1</span>`;
  }

  function drawQuiz() {
    const list = currentList();
    if (appState.cur >= list.length) appState.cur = Math.max(0, list.length - 1);
    drawGrid(list);
    updateStats();

    if (appState.tab === "mock_exam" && appState.exam && appState.exam.showResult) {
      el.card.innerHTML = Exam.renderResultHtml(appState.exam, appState.subject.chapters, appState.subject.chapterLabel);
      E("exReviewBtn").onclick = () => {
        appState.exam.showResult = false;
        appState.cur = 0;
        updateSubmitBtnText();
        drawQuiz();
      };
      E("exNewBtn").onclick = () => {
        clearInterval(appState.examTimer);
        appState.exam = null;
        renderTabs();
        renderMain();
      };
      return;
    }

    if (!list.length) {
      el.card.innerHTML = `<div class="empty">Không có câu hỏi nào khớp với bộ lọc hiện tại.<br><span style="font-size:13px">Hãy đổi bộ lọc ở cột trái.</span></div>`;
      return;
    }

    const id = list[appState.cur];
    const q = getQById(id);
    const bucket = activeBucket();
    const flags = activeFlags();
    const a = bucket[id] || {};
    const inExam = appState.tab === "mock_exam";
    const examLive = inExam && appState.exam && !appState.exam.submitted;
    const locked = inExam ? appState.exam.submitted : !!a.checked;
    const effType = Grader.effectiveType(q);
    const cm = chMap();
    const chInfo = cm[q.chapter];
    const isFlagged = !!flags[id];

    Drawer.syncChapter(q.chapter);

    let h = `<div class="meta">`;
    h += `<span class="tag t-ch">Ch.${q.chapter}${chInfo && chInfo.slide ? ` · ${chInfo.slide}` : ""}</span>`;
    h += typeBadge(q);
    if (q.topic) h += `<span class="tag">${q.topic}</span>`;
    h += `<div class="meta-right">`;
    h += `<span class="qno">Câu ${appState.cur + 1} / ${list.length}</span>`;
    if (!examLive && q.hint) {
      h += `<button type="button" class="btn sm${appState.hintOpen ? " on" : ""}" id="btnHint" title="Phím tắt: H">💡 Gợi ý</button>`;
    }
    h += `<button type="button" class="btn sm${isFlagged ? " flagged" : ""}" id="btnFlag" title="Phím tắt: F">${isFlagged ? "⚑ Đã gắn cờ" : "⚐ Gắn cờ"}</button>`;
    if (q.type === "gen" && !inExam) {
      h += `<button type="button" class="btn sm warn-btn" id="btnRegen">↻ Đổi số bài này</button>`;
    }
    h += `</div></div>`;

    if (q.source) h += `<div class="q-source-line">Nguồn: ${q.source}</div>`;
    if (!examLive && appState.hintOpen && q.hint) {
      h += `<div class="hint-box"><b>Gợi ý:</b> ${q.hint}</div>`;
    }
    h += `<div class="qtext">${q.q}</div>`;

    const visualSpec = q.visual || q.svg;
    if (visualSpec) h += Media.render(visualSpec, appState.subject);

    if (effType === "mc") {
      h += `<div class="opts${locked ? " locked" : ""}">`;
      q.opts.forEach((opt, i) => {
        let cls = "opt";
        if (locked) {
          if (i === q.ans) cls += " right";
          else if (i === a.pick) cls += " wrong";
        } else if (i === a.pick) cls += " sel";
        h += `<div class="${cls}" data-i="${i}"><span class="k">${LETTERS[i]}</span><div class="opt-txt">${opt}</div></div>`;
      });
      h += `</div>`;
    } else if (effType === "ms") {
      const picks = Array.isArray(a.pick) ? a.pick : [];
      h += `<div class="ms-note">Chọn tất cả đáp án đúng (dạng hộp kiểm)</div>`;
      h += `<div class="opts${locked ? " locked" : ""}">`;
      q.opts.forEach((opt, i) => {
        let cls = "opt is-ms";
        let badge = "";
        if (locked) {
          const st = Grader.msOptionState(q, picks, i);
          if (st === "right") cls += " right";
          else if (st === "wrong") { cls += " wrong"; badge = `<span class="badge-wrong">Chọn nhầm</span>`; }
          else if (st === "missed") { cls += " missed"; badge = `<span class="badge-miss">Thiếu</span>`; }
        } else if (picks.includes(i)) {
          cls += " sel";
        }
        const mark = locked
          ? (cls.includes("right") ? "✓" : (cls.includes("wrong") ? "✕" : (cls.includes("missed") ? "!" : LETTERS[i])))
          : (picks.includes(i) ? "✓" : LETTERS[i]);
        h += `<div class="${cls}" data-i="${i}"><span class="k">${mark}</span><div class="opt-txt">${opt}</div>${badge}</div>`;
      });
      h += `</div>`;
    } else if (Grader.isTextSA(q)) {
      const val = a.pick !== undefined ? String(a.pick).replace(/"/g, "&quot;") : "";
      h += `<p class="sa-hint">Nhập câu trả lời ngắn gọn (${q.caseSensitive ? "phân biệt hoa/thường" : "không phân biệt hoa/thường"}).</p>`;
      h += `<div class="sa-row"><input type="text" id="saIn" class="sa-text-in no-unit" placeholder="Nhập đáp án…" value="${val}" ${locked ? "disabled" : ""}></div>`;
      h += `<div class="err" id="err"></div>`;
    } else {
      const val = a.pick !== undefined ? String(a.pick).replace(/"/g, "&quot;") : "";
      const unitHtml = q.unit ? `<span class="sa-unit">${q.unit}</span>` : "";
      const noUnitCls = q.unit ? "" : "no-unit";
      h += `<p class="sa-hint">Chấp nhận dấu phẩy (<code>,</code>) hoặc chấm (<code>.</code>), phân số <code>a/b</code>, ký hiệu khoa học <code>1e-3</code>. Sai số cho phép mặc định ±${(((typeof q.tol === "number" ? q.tol : 0.01)) * 100).toFixed(1)}%.</p>`;
      h += `<div class="sa-row"><input type="text" id="saIn" class="${noUnitCls}" inputmode="decimal" placeholder="Nhập đáp án số…" value="${val}" ${locked ? "disabled" : ""}>${unitHtml}</div>`;
      h += `<div class="err" id="err"></div>`;
    }

    h += `<div class="actions">`;
    h += `<button type="button" class="btn" id="btnPrev" ${appState.cur === 0 ? "disabled" : ""}>← Câu trước</button>`;
    if (!examLive) {
      if (!locked) h += `<button type="button" class="btn pri" id="btnCheck">Kiểm tra (Enter)</button>`;
      else if (!inExam) h += `<button type="button" class="btn" id="btnRetry">Làm lại câu này</button>`;
    }
    h += `<span class="sp"></span>`;
    h += `<button type="button" class="btn${locked || examLive ? " pri" : ""}" id="btnNext" ${appState.cur === list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>`;
    h += `</div>`;

    if (locked) {
      const ansTxt = Grader.formatAnswer(q);
      h += `<div class="fb show ${a.ok ? "ok" : "bad"}">
        <h4>${a.ok ? "✓ Chính xác!" : `✕ Chưa đúng — Đáp án chuẩn: ${ansTxt}`}</h4>
        <div class="fb-exp">${q.exp || ""}</div>
      </div>`;
    }

    el.card.innerHTML = h;
    renderMath(el.card);

    if (E("btnFlag")) E("btnFlag").onclick = () => toggleFlag(id);
    if (E("btnHint")) E("btnHint").onclick = () => { appState.hintOpen = !appState.hintOpen; drawQuiz(); };
    if (E("btnRegen")) E("btnRegen").onclick = () => regenerate(id);
    if (E("btnPrev")) E("btnPrev").onclick = () => moveCur(-1);
    if (E("btnNext")) E("btnNext").onclick = () => moveCur(1);
    if (E("btnCheck")) E("btnCheck").onclick = () => checkAnswer(id);
    if (E("btnRetry")) E("btnRetry").onclick = () => {
      delete appState.answers[id];
      appState.hintOpen = false;
      saveSubjectState();
      drawQuiz();
    };

    if (!locked && (effType === "mc" || effType === "ms")) {
      el.card.querySelectorAll(".opt").forEach(optEl => {
        optEl.onclick = () => selectOption(id, +optEl.dataset.i);
      });
    }
    const saIn = E("saIn");
    if (saIn && !locked) {
      saIn.oninput = () => {
        const err = E("err"); if (err) err.textContent = "";
        savePick(id, saIn.value);
      };
      saIn.onkeydown = ev => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (!examLive) checkAnswer(id);
          else moveCur(1);
        }
      };
      setTimeout(() => saIn.focus(), 0);
    }
  }

  function savePick(id, val) {
    const b = activeBucket();
    b[id] = Object.assign({}, b[id], { pick: val });
    if (appState.tab !== "mock_exam") saveSubjectState();
    updateStats();
    if (appState.tab === "mock_exam") drawGrid(currentList());
  }

  function selectOption(id, idx) {
    const q = getQById(id);
    const effType = Grader.effectiveType(q);
    if (effType === "mc") {
      savePick(id, idx);
    } else if (effType === "ms") {
      const b = activeBucket();
      const cur = Array.isArray((b[id] || {}).pick) ? b[id].pick.slice() : [];
      const pos = cur.indexOf(idx);
      if (pos >= 0) cur.splice(pos, 1);
      else cur.push(idx);
      savePick(id, cur);
    }
    drawQuiz();
  }

  function checkAnswer(id) {
    const q = getQById(id);
    const b = activeBucket();
    const a = b[id] || {};
    const effType = Grader.effectiveType(q);
    if (!Grader.hasAnswer(q, a.pick)) {
      flashError(effType === "sa" ? "Hãy nhập đáp án trước khi kiểm tra." : "Hãy chọn ít nhất một đáp án trước.");
      return;
    }
    if (effType === "sa" && !Grader.isTextSA(q) && Grader.parseNum(a.pick) === null) {
      flashError("Định dạng số chưa hợp lệ — ví dụ hợp lệ: 12.5, 12,5, 3/4, 2.34e-3.");
      return;
    }
    a.ok = Grader.grade(q, a.pick) === true;
    a.checked = true;
    b[id] = a;
    if (appState.tab !== "mock_exam") saveSubjectState();
    drawQuiz();
  }

  function flashError(msg) {
    let err = E("err");
    if (!err) {
      err = document.createElement("div");
      err.className = "err";
      err.id = "err";
      const opts = el.card.querySelector(".opts");
      if (opts) opts.after(err);
      else el.card.appendChild(err);
    }
    err.textContent = msg;
  }

  function toggleFlag(id) {
    const f = activeFlags();
    if (f[id]) delete f[id];
    else f[id] = true;
    if (appState.tab !== "mock_exam") saveSubjectState();
    drawQuiz();
  }

  function regenerate(id) {
    const gen = appState.genById[id];
    if (!gen) return;
    appState.genCache[id] = gen.generate();
    delete appState.answers[id];
    appState.hintOpen = false;
    saveSubjectState();
    drawQuiz();
  }

  function moveCur(delta) {
    const list = currentList();
    if (!list.length) return;
    appState.cur = Math.min(list.length - 1, Math.max(0, appState.cur + delta));
    appState.hintOpen = false;
    drawQuiz();
    window.scrollTo({ top: 0 });
  }

  // =========================================================
  // TAB 3: FLASHCARDS
  // =========================================================
  function filteredFlashcards() {
    return (appState.fc.list || []).filter(fc => {
      if (appState.fc.ch !== "all" && fc.chapter !== +appState.fc.ch) return false;
      const st = appState.fcStatus[fc.id] || "new";
      if (appState.fc.mastery === "known" && st !== "known") return false;
      if (appState.fc.mastery === "review" && st === "known") return false;
      return true;
    });
  }

  function renderFlashcards() {
    const allFc = appState.fc.list || [];
    const list = filteredFlashcards();
    if (appState.fc.idx >= list.length) appState.fc.idx = Math.max(0, list.length - 1);
    const knownCnt = allFc.filter(f => appState.fcStatus[f.id] === "known").length;
    const chs = appState.subject.chapters || [];
    const cm = chMap();
    const chOptions = `<option value="all">Tất cả chương</option>` +
      chs.map(c => `<option value="${c.num}"${appState.fc.ch == c.num ? " selected" : ""}>Ch.${c.num} · ${c.short || c.title}</option>`).join("");

    let h = `<div class="fc-toolbar">
      <select id="fcCh">${chOptions}</select>
      <select id="fcMastery">
        <option value="all"${appState.fc.mastery === "all" ? " selected" : ""}>Tất cả trạng thái</option>
        <option value="review"${appState.fc.mastery === "review" ? " selected" : ""}>Cần ôn lại / Chưa nhớ</option>
        <option value="known"${appState.fc.mastery === "known" ? " selected" : ""}>Đã nhớ</option>
      </select>
      <button type="button" class="btn sm" id="fcShuffle">Trộn thẻ</button>
      <span class="fc-progress">Đã nhớ: <b>${knownCnt} / ${allFc.length}</b> thẻ</span>
    </div>`;

    if (!list.length) {
      h += `<div class="card empty">Không có flashcard nào khớp bộ lọc.</div>`;
      el.fcWrap.innerHTML = h;
    } else {
      const fc = list[appState.fc.idx];
      const st = appState.fcStatus[fc.id];
      const badge = st === "known"
        ? `<span class="fc-badge known">✓ Đã nhớ</span>`
        : (st === "review" ? `<span class="fc-badge review">↻ Cần ôn lại</span>` : `<span class="tag">Thẻ mới</span>`);
      const chInfo = cm[fc.chapter];
      Drawer.syncChapter(fc.chapter);

      h += `<div class="fc-stage">
        <div class="fc-card${appState.fc.flipped ? " flipped" : ""}" id="fcCard">
          <div class="fc-face fc-front">
            <div class="fc-meta">
              <span><b>Ch.${fc.chapter}</b>${chInfo && chInfo.slide ? ` · ${chInfo.slide}` : ""} · ${fc.category || ""}</span>
              <span>${badge} &nbsp; ${appState.fc.idx + 1} / ${list.length}</span>
            </div>
            <div class="fc-body">
              <div class="fc-title">${fc.frontTitle}</div>
              <div>${fc.frontBody}</div>
            </div>
            <div class="fc-foot">Nhấn vào thẻ hoặc phím <kbd>Space</kbd> để lật xem đáp án</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-meta">
              <span><b>Đáp án / Tổng hợp</b> · Ch.${fc.chapter}</span>
              <span>${badge} &nbsp; ${appState.fc.idx + 1} / ${list.length}</span>
            </div>
            <div class="fc-body">${fc.backHtml}</div>
            <div class="fc-foot">Nhấn vào thẻ hoặc phím <kbd>Space</kbd> để lật lại mặt trước</div>
          </div>
        </div>
      </div>
      <div class="fc-controls">
        <button type="button" class="btn" id="fcPrev" ${appState.fc.idx === 0 ? "disabled" : ""}>← Thẻ trước</button>
        <button type="button" class="btn pri" id="fcFlip">Lật thẻ (Space)</button>
        <button type="button" class="btn warn-btn" id="fcReview">↻ Cần ôn lại</button>
        <button type="button" class="btn ok" id="fcKnown">✓ Đã nhớ</button>
        <button type="button" class="btn" id="fcNext" ${appState.fc.idx === list.length - 1 ? "disabled" : ""}>Thẻ tiếp →</button>
      </div>`;
      el.fcWrap.innerHTML = h;
      renderMath(el.fcWrap);

      E("fcCard").onclick = () => { appState.fc.flipped = !appState.fc.flipped; E("fcCard").classList.toggle("flipped", appState.fc.flipped); };
      E("fcFlip").onclick = () => { appState.fc.flipped = !appState.fc.flipped; E("fcCard").classList.toggle("flipped", appState.fc.flipped); };
      E("fcPrev").onclick = () => { appState.fc.idx = Math.max(0, appState.fc.idx - 1); appState.fc.flipped = false; renderFlashcards(); };
      E("fcNext").onclick = () => { appState.fc.idx = Math.min(list.length - 1, appState.fc.idx + 1); appState.fc.flipped = false; renderFlashcards(); };
      E("fcKnown").onclick = () => {
        appState.fcStatus[fc.id] = "known";
        saveSubjectState();
        if (appState.fc.idx < list.length - 1) appState.fc.idx++;
        appState.fc.flipped = false;
        renderFlashcards();
      };
      E("fcReview").onclick = () => {
        appState.fcStatus[fc.id] = "review";
        saveSubjectState();
        if (appState.fc.idx < list.length - 1) appState.fc.idx++;
        appState.fc.flipped = false;
        renderFlashcards();
      };
    }

    E("fcCh").onchange = ev => { appState.fc.ch = ev.target.value; appState.fc.idx = 0; appState.fc.flipped = false; renderFlashcards(); };
    E("fcMastery").onchange = ev => { appState.fc.mastery = ev.target.value; appState.fc.idx = 0; appState.fc.flipped = false; renderFlashcards(); };
    E("fcShuffle").onclick = () => {
      appState.fc.list = shuffle(appState.fc.list);
      appState.fc.idx = 0;
      appState.fc.flipped = false;
      renderFlashcards();
    };
  }

  // =========================================================
  // TAB 5: THEORY READER
  // =========================================================
  function renderTheoryReader() {
    const notes = (appState.subject.data.theoryNotes) || [];
    const q = appState.theoryQuery.trim().toLowerCase();
    const filtered = notes.filter(n => {
      if (!q) return true;
      const hay = `${n.title} ${n.slide || ""} ${n.summary || ""} ${(n.sections || []).map(s => (s.heading || "") + " " + (s.bodyHtml || "")).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
    const readCount = notes.filter(n => appState.theoryRead[n.chapter]).length;
    const activeIdx = Math.max(0, notes.findIndex(n => n.chapter === appState.theoryCh));
    const active = notes[activeIdx];
    if (!active) {
      el.theoryWrap.innerHTML = `<div class="card empty">Chưa có nội dung lý thuyết.</div>`;
      return;
    }
    Drawer.syncChapter(active.chapter);
    const isDone = !!appState.theoryRead[active.chapter];
    const hasThQuiz = (appState.subject.data.theoryQuiz || []).some(item => item.chapter === active.chapter);
    const navHtml = filtered.map(n => {
      const done = !!appState.theoryRead[n.chapter];
      const on = n.chapter === active.chapter;
      return `<button type="button" class="theory-nav-btn${on ? " on" : ""}${done ? " done" : ""}" data-ch="${n.chapter}">
        <span class="th-num">${done ? "✓" : n.chapter}</span>
        <span class="theory-nav-txt">Ch.${n.chapter}: ${n.title}${n.slide ? `<span class="theory-nav-slide">${n.slide}</span>` : ""}</span>
      </button>`;
    }).join("") || `<div class="empty" style="padding:18px 8px;font-size:13px">Không tìm thấy chương khớp từ khóa.</div>`;

    const secHtml = (active.sections || []).map(s => {
      const visual = s.visual || s.svg;
      return `<div class="theory-sec">
        <h3>${s.heading}</h3>
        ${s.bodyHtml || ""}
        ${visual ? Media.render(visual, appState.subject) : ""}
      </div>`;
    }).join("");

    const trapsHtml = (active.examTraps && active.examTraps.length)
      ? `<div class="theory-traps"><h4>⚠ Lưu ý &amp; bẫy hay gặp khi thi (Ch.${active.chapter})</h4><ul>${active.examTraps.map(t => `<li>${t}</li>`).join("")}</ul></div>`
      : "";

    el.theoryWrap.innerHTML = `
      <aside>
        <h3>Tiến độ đọc lý thuyết <span>${readCount}/${notes.length}</span></h3>
        <div class="bar" style="margin-top:4px;margin-bottom:12px"><i style="width:${notes.length ? (100 * readCount) / notes.length : 0}%;background:var(--ok)"></i></div>
        <input type="text" class="theory-search" id="theorySearch" placeholder="Tìm nhanh khái niệm, công thức…" value="${appState.theoryQuery.replace(/"/g, "&quot;")}">
        <div class="theory-nav">${navHtml}</div>
      </aside>
      <main>
        <div class="card">
          <div class="theory-head">
            <div>
              <div class="meta" style="margin-bottom:6px">
                <span class="tag t-ch">${appState.subject.chapterLabel || "Chương"} ${active.chapter}${active.slide ? ` · ${active.slide}` : ""}</span>
                <span class="tag">${appState.subject.code}</span>
                ${isDone ? `<span class="fc-badge known">✓ Đã học</span>` : ""}
              </div>
              <h2>${active.title}</h2>
            </div>
            <div class="theory-head-actions">
              <button type="button" class="btn sm${isDone ? " ok" : ""}" id="btnTheoryDone">${isDone ? "✓ Đã học chương này" : "Đánh dấu đã học"}</button>
              ${hasThQuiz ? `<button type="button" class="btn sm pri" id="btnTheoryJumpQuiz">Làm trắc nghiệm lý thuyết Ch.${active.chapter} →</button>` : ""}
            </div>
          </div>
          ${active.summary ? `<div class="theory-summary"><b>Trọng tâm:</b> ${active.summary}</div>` : ""}
          ${secHtml}
          ${trapsHtml}
          <div class="actions" style="margin-top:24px">
            <button type="button" class="btn" id="thPrev" ${activeIdx <= 0 ? "disabled" : ""}>← Chương trước</button>
            <span class="sp"></span>
            <button type="button" class="btn pri" id="thNext" ${activeIdx >= notes.length - 1 ? "disabled" : ""}>Chương tiếp →</button>
          </div>
        </div>
        <div class="keys">Mẹo: Nhấn <kbd>←</kbd> <kbd>→</kbd> để chuyển chương nhanh</div>
      </main>
    `;
    renderMath(el.theoryWrap);

    el.theoryWrap.querySelectorAll(".theory-nav-btn").forEach(b => {
      b.onclick = () => {
        appState.theoryCh = +b.dataset.ch;
        renderTheoryReader();
        window.scrollTo({ top: 0 });
      };
    });
    const searchEl = E("theorySearch");
    if (searchEl) {
      searchEl.oninput = () => {
        const pos = searchEl.selectionStart;
        appState.theoryQuery = searchEl.value;
        renderTheoryReader();
        const next = E("theorySearch");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      };
    }
    if (E("btnTheoryDone")) {
      E("btnTheoryDone").onclick = () => {
        if (appState.theoryRead[active.chapter]) delete appState.theoryRead[active.chapter];
        else appState.theoryRead[active.chapter] = true;
        saveSubjectState();
        renderTheoryReader();
      };
    }
    if (E("btnTheoryJumpQuiz")) {
      E("btnTheoryJumpQuiz").onclick = () => {
        appState.tab5Sub = "quiz";
        appState.filters.ch = String(active.chapter);
        appState.filters.type = "all";
        appState.filters.status = "all";
        appState.cur = 0;
        appState.hintOpen = false;
        populateFilters();
        renderTabs();
        renderMain();
        window.scrollTo({ top: 0 });
      };
    }
    if (E("thPrev")) E("thPrev").onclick = () => {
      if (activeIdx > 0) { appState.theoryCh = notes[activeIdx - 1].chapter; renderTheoryReader(); window.scrollTo({ top: 0 }); }
    };
    if (E("thNext")) E("thNext").onclick = () => {
      if (activeIdx < notes.length - 1) { appState.theoryCh = notes[activeIdx + 1].chapter; renderTheoryReader(); window.scrollTo({ top: 0 }); }
    };
  }

  // =========================================================
  // TAB 4: MOCK EXAM
  // =========================================================
  function renderExamConfig() {
    const s = appState.subject;
    const d = s.data;
    const maxAvail = d.chapterQuestionsFlat.length + d.oldExams.length + d.generators.length;
    el.examCfgWrap.innerHTML = Exam.renderConfigHtml(s, maxAvail);

    el.examCfgWrap.querySelectorAll(".ex-preset-n").forEach(b => {
      b.onclick = () => { E("exCount").value = b.dataset.n; };
    });
    el.examCfgWrap.querySelectorAll(".ex-preset-t").forEach(b => {
      b.onclick = () => { E("exMinutes").value = b.dataset.t; };
    });
    E("exChAll").onclick = () => el.examCfgWrap.querySelectorAll(".exam-ch-cb").forEach(cb => { cb.checked = true; });
    E("exChNone").onclick = () => el.examCfgWrap.querySelectorAll(".exam-ch-cb").forEach(cb => { cb.checked = false; });

    E("exStartBtn").onclick = () => {
      const selected = [...el.examCfgWrap.querySelectorAll(".exam-ch-cb:checked")].map(cb => +cb.value);
      if (!selected.length) {
        E("exCfgErr").textContent = "Hãy chọn ít nhất 1 chương / phần.";
        return;
      }
      const count = Math.max(1, parseInt(E("exCount").value, 10) || 40);
      const minutes = Math.max(1, parseInt(E("exMinutes").value, 10) || 60);
      const genCb = E("exIncludeGen");
      const includeGen = genCb ? genCb.checked : false;
      appState.exam = Exam.createExam({ count, minutes, chapters: selected, includeGen }, d.chapterQuestionsFlat, d.oldExams, d.generators);
      if (!appState.exam.ids.length) {
        appState.exam = null;
        E("exCfgErr").textContent = "Không có câu hỏi nào trong các chương đã chọn.";
        return;
      }
      appState.cur = 0;
      appState.hintOpen = false;
      startExamTimer();
      renderTabs();
      renderMain();
    };
  }

  function startExamTimer() {
    clearInterval(appState.examTimer);
    tickTimer();
    appState.examTimer = setInterval(tickTimer, 1000);
  }

  function tickTimer() {
    if (!appState.exam) return;
    if (appState.exam.submitted) {
      const elapsed = Math.floor(((appState.exam.t1 || Date.now()) - appState.exam.t0) / 1000);
      el.timer.textContent = Exam.formatMMSS(elapsed);
      el.timer.classList.remove("warn");
      return;
    }
    const elapsed = Math.floor((Date.now() - appState.exam.t0) / 1000);
    const remain = appState.exam.durationSec - elapsed;
    el.timer.textContent = Exam.formatMMSS(remain);
    el.timer.classList.toggle("warn", remain <= 300);
    if (remain <= 0) submitExam(true);
  }

  let submitArmed = false;
  function updateSubmitBtnText() {
    if (!appState.exam) return;
    if (appState.exam.submitted) {
      el.btnSubmitExam.textContent = appState.exam.showResult ? "Xem lại từng câu" : "Xem bảng điểm";
    } else {
      el.btnSubmitExam.textContent = "Nộp bài";
    }
  }

  function submitExam(force) {
    const ex = appState.exam;
    if (!ex || ex.submitted) return;
    if (!force) {
      const left = ex.ids.filter(id => !Grader.hasAnswer(ex.byId[id], (ex.answers[id] || {}).pick)).length;
      if (left > 0 && !submitArmed) {
        submitArmed = true;
        el.btnSubmitExam.textContent = `Còn ${left} câu trống — bấm lại để nộp`;
        setTimeout(() => { submitArmed = false; updateSubmitBtnText(); }, 4000);
        return;
      }
    }
    submitArmed = false;
    ex.ids.forEach(id => {
      const a = ex.answers[id] || {};
      a.ok = Grader.grade(ex.byId[id], a.pick) === true;
      a.checked = true;
      ex.answers[id] = a;
    });
    ex.submitted = true;
    ex.showResult = true;
    ex.t1 = Date.now();
    clearInterval(appState.examTimer);
    tickTimer();
    updateDrawerLock();
    updateSubmitBtnText();
    renderTabs();
    drawQuiz();
  }

  // =========================================================
  // CHAPTER STATS MODAL
  // =========================================================
  function openStatsModal() {
    if (!appState.subject) return;
    const s = appState.subject;
    const allQ = Registry.getAllStaticQuestions(s);
    const chLbl = s.chapterLabel || "Chương";
    if (el.statsModalTitle) {
      el.statsModalTitle.textContent = `Thống kê tỷ lệ đúng theo ${chLbl.toLowerCase()} · ${s.code}`;
    }
    const rows = (s.chapters || []).map(c => {
      const qs = allQ.filter(q => q.chapter === c.num);
      let done = 0, ok = 0;
      qs.forEach(q => {
        const a = appState.answers[q.id];
        if (a && a.checked) { done++; if (a.ok) ok++; }
      });
      const pct = done ? Math.round((100 * ok) / done) : 0;
      const barColor = !done ? "var(--mute)" : (pct >= 70 ? "var(--ok)" : (pct >= 50 ? "var(--flag)" : "var(--bad)"));
      return `<div class="ch-stat-row" data-ch="${c.num}">
        <div>
          <div class="ch-stat-name">${chLbl} ${c.num}: ${c.title}</div>
          <div class="ch-stat-slide">${c.slide ? c.slide + " · " : ""}Đã làm ${done}/${qs.length} câu · Đúng ${ok}</div>
        </div>
        <div class="ch-stat-bar"><i style="width:${done ? pct : 0}%;background:${barColor}"></i></div>
        <div class="ch-stat-pct" style="color:${barColor}">${done ? `${pct}%` : "—"}</div>
      </div>`;
    }).join("");
    el.statsModalBody.innerHTML = `<p style="margin:0 0 12px;font-size:13px;color:var(--mute)">Nhấn vào một ${chLbl.toLowerCase()} để chuyển nhanh sang ôn tập.</p>${rows}`;
    el.statsModalBody.querySelectorAll(".ch-stat-row").forEach(r => {
      r.onclick = () => {
        appState.tab = "chapters";
        appState.filters.ch = r.dataset.ch;
        appState.cur = 0;
        populateFilters();
        closeStatsModal();
        renderTabs();
        renderMain();
      };
    });
    el.statsModalBackdrop.classList.remove("hidden");
  }
  function closeStatsModal() {
    if (el.statsModalBackdrop) el.statsModalBackdrop.classList.add("hidden");
  }

  // =========================================================
  // WIRE EVENTS & KEYBOARD SHORTCUTS
  // =========================================================
  function wireEvents() {
    el.btnHubTheme.onclick = toggleTheme;
    el.btnTheme.onclick = toggleTheme;
    el.btnBackHub.onclick = backToHub;

    if (el.hubSearch) {
      el.hubSearch.oninput = () => {
        const pos = el.hubSearch.selectionStart;
        appState.hubQuery = el.hubSearch.value;
        renderHub();
        el.hubSearch.focus();
        el.hubSearch.setSelectionRange(pos, pos);
      };
    }

    el.btnHubExportAll.onclick = () => {
      downloadJson(Store.buildAllExport(Registry.getSubjects()), `study-hub-all-${new Date().toISOString().slice(0, 10)}.json`);
    };
    el.btnHubImport.onclick = () => el.hubImportFile.click();
    el.hubImportFile.onchange = ev => {
      handleImportFile(ev.target.files[0], null);
      ev.target.value = "";
    };

    el.fChapter.onchange = () => { appState.filters.ch = el.fChapter.value; appState.cur = 0; appState.hintOpen = false; drawQuiz(); };
    el.fType.onchange = () => { appState.filters.type = el.fType.value; appState.cur = 0; appState.hintOpen = false; drawQuiz(); };
    el.fStatus.onchange = () => { appState.filters.status = el.fStatus.value; appState.cur = 0; appState.hintOpen = false; drawQuiz(); };

    el.btnShuffle.onclick = () => {
      const k = orderKey();
      appState.orders[k] = shuffle(orderedIds(poolForTab()));
      appState.cur = 0;
      saveSubjectState();
      drawQuiz();
    };

    let resetArmed = false;
    el.btnReset.onclick = () => {
      if (!resetArmed) {
        resetArmed = true;
        el.btnReset.textContent = "Bấm lại để xóa phần đang lọc";
        setTimeout(() => { resetArmed = false; el.btnReset.textContent = "Làm lại phần đang lọc"; }, 4000);
        return;
      }
      resetArmed = false;
      el.btnReset.textContent = "Làm lại phần đang lọc";
      currentList().forEach(id => { delete appState.answers[id]; });
      saveSubjectState();
      drawQuiz();
    };

    el.btnChStats.onclick = openStatsModal;
    el.statsModalClose.onclick = closeStatsModal;
    el.statsModalBackdrop.onclick = ev => { if (ev.target === el.statsModalBackdrop) closeStatsModal(); };

    if (el.addSubjModalClose) el.addSubjModalClose.onclick = closeAddSubjectModal;
    if (el.addSubjModalBackdrop) {
      el.addSubjModalBackdrop.onclick = ev => { if (ev.target === el.addSubjModalBackdrop) closeAddSubjectModal(); };
    }

    el.btnExport.onclick = () => {
      if (!appState.subject) return;
      downloadJson(Store.buildSubjectExport(appState.subject.id), `${appState.subject.id}-progress-${new Date().toISOString().slice(0, 10)}.json`);
    };
    el.btnImport.onclick = () => el.importFile.click();
    el.importFile.onchange = ev => {
      if (!appState.subject) return;
      handleImportFile(ev.target.files[0], appState.subject.id);
      ev.target.value = "";
    };

    el.btnSubmitExam.onclick = () => {
      if (!appState.exam) return;
      if (!appState.exam.submitted) submitExam(false);
      else {
        appState.exam.showResult = !appState.exam.showResult;
        appState.cur = 0;
        updateSubmitBtnText();
        drawQuiz();
      }
    };
    el.btnBackExamCfg.onclick = () => {
      if (appState.exam && !appState.exam.submitted) {
        if (!confirm("Bạn đang thi dở. Thoát ra sẽ mất bài làm hiện tại?")) return;
      }
      clearInterval(appState.examTimer);
      appState.exam = null;
      renderTabs();
      renderMain();
    };

    document.addEventListener("keydown", ev => {
      if (ev.key === "Escape") {
        Drawer.close();
        closeStatsModal();
        closeAddSubjectModal();
        return;
      }
      if (appState.view !== "workspace" || !appState.subject) return;

      const tag = ev.target && ev.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if (appState.tab === "theory" && appState.tab5Sub === "read") {
        if (ev.key === "ArrowRight") { const b = E("thNext"); if (b && !b.disabled) b.click(); }
        else if (ev.key === "ArrowLeft") { const b = E("thPrev"); if (b && !b.disabled) b.click(); }
        return;
      }

      if (appState.tab === "flashcards") {
        if (ev.key === " " || ev.code === "Space") {
          ev.preventDefault();
          const c = E("fcCard");
          if (c) { appState.fc.flipped = !appState.fc.flipped; c.classList.toggle("flipped", appState.fc.flipped); }
        } else if (ev.key === "ArrowRight") { const b = E("fcNext"); if (b && !b.disabled) b.click(); }
        else if (ev.key === "ArrowLeft") { const b = E("fcPrev"); if (b && !b.disabled) b.click(); }
        return;
      }

      const list = currentList();
      if (!list.length) return;
      const id = list[appState.cur];
      const q = getQById(id);
      if (!q) return;

      if (ev.key === "ArrowRight") moveCur(1);
      else if (ev.key === "ArrowLeft") moveCur(-1);
      else if (ev.key.toLowerCase() === "f") toggleFlag(id);
      else if (ev.key.toLowerCase() === "h") { const b = E("btnHint"); if (b) b.click(); }
      else if (/^[1-4]$/.test(ev.key)) {
        const idx = +ev.key - 1;
        const inExam = appState.tab === "mock_exam";
        const a = activeBucket()[id] || {};
        const live = inExam ? !appState.exam.submitted : !a.checked;
        const effType = Grader.effectiveType(q);
        if (live && (effType === "mc" || effType === "ms") && idx < q.opts.length) {
          selectOption(id, idx);
        }
      } else if (ev.key === "Enter") {
        const c = E("btnCheck"); if (c) c.click();
      }
    });
  }

  function init() {
    bindElements();
    try {
      Store.migrateLegacyIT4593();
      const g = Store.loadGlobal();
      appState.theme = g.theme || "light";
      Drawer.init();
      wireEvents();
      applyTheme();

      const boot = window.STUDY_HUB_BOOT || { mode: "hub" };
      const hashMatch = (window.location.hash || "").match(/^#subject=([^&]+)$/);
      const hashId = hashMatch ? decodeURIComponent(hashMatch[1]) : null;

      if (boot.mode === "single" && boot.defaultSubject && Registry.getSubject(boot.defaultSubject)) {
        appState.singleMode = true;
        openSubject(boot.defaultSubject, false);
      } else if (hashId && Registry.getSubject(hashId)) {
        openSubject(hashId, false);
      } else {
        renderHub();
      }
    } catch (err) {
      const msg = `Lỗi khởi tạo Study Hub: ${err && err.message ? err.message : String(err)}`;
      if (el.hubSub) el.hubSub.textContent = msg;
      if (el.wsSub) el.wsSub.textContent = msg;
      if (window.console && console.error) console.error(err);
    }
  }

  return { init, renderHub, openSubject, backToHub };
})();
