window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.App = (function () {
  const Registry = window.STUDY_HUB.Registry;
  const Store = window.STUDY_HUB.Store;
  const Grader = window.STUDY_HUB.Grader;
  const Drawer = window.STUDY_HUB.Drawer;
  const CloudSync = window.STUDY_HUB.CloudSync;
  const Views = window.STUDY_HUB.Views || {};

  const E = id => document.getElementById(id);

  const globalSaved = Store.loadGlobal();
  const appState = {
    view: "hub",            // "hub" | "workspace"
    theme: globalSaved.theme || "light",
    hubQuery: "",
    hubSem: "all",
    hubCat: "all",
    singleMode: false,
    subject: null,
    tab: "chapters",
    tab2Sub: "all",
    tab5Sub: "read",
    theoryCh: 1,
    theoryQuery: "",
    theoryTocOpen: true,
    lectureCh: 1,
    lectureQuery: "",
    answers: {},
    flags: {},
    fcStatus: {},
    theoryRead: {},
    lectureRead: {},
    orders: {},
    optOrders: {},
    filters: { ch: "all", phase: "all", term: "all", type: "all", status: "all" },
    cur: 0,
    hintOpen: false,
    essayOpen: false,
    pinnedId: null,
    fc: { ch: "all", mastery: "all", idx: 0, flipped: false, list: [] },
    exam: null,
    examMode: "final",
    examTimer: null,
    genCache: {},
    genById: {}
  };

  let el = {};

  function bindElements() {
    el = {
      hubView: E("hubView"),
      workspaceView: E("workspaceView"),
      hubTitle: E("hubTitle"),
      hubSub: E("hubSub"),
      hubKpis: E("hubKpis"),
      hubSearch: E("hubSearch"),
      hubCats: E("hubCats"),
      hubGrid: E("hubGrid"),
      btnHubSync: E("btnHubSync"),
      btnHubTheme: E("btnHubTheme"),
      btnHubExportAll: E("btnHubExportAll"),
      btnHubImport: E("btnHubImport"),
      hubImportFile: E("hubImportFile"),
      btnBackHub: E("btnBackHub"),
      wsTitle: E("wsTitle"),
      wsSub: E("wsSub"),
      btnWsSync: E("btnWsSync"),
      btnTheme: E("btnTheme"),
      tabs: E("tabs"),
      subtabs: E("subtabs"),
      quizWrap: E("quizWrap"),
      fcWrap: E("fcWrap"),
      examCfgWrap: E("examCfgWrap"),
      theoryWrap: E("theoryWrap"),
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
      examTermFilterWrap: E("examTermFilterWrap"),
      examPhaseTabs: E("examPhaseTabs"),
      fExamTerm: E("fExamTerm"),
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
      statsModalBackdrop: E("statsModalBackdrop"),
      statsModalTitle: E("statsModalTitle"),
      statsModalBody: E("statsModalBody"),
      statsModalClose: E("statsModalClose"),
      addSubjModalBackdrop: E("addSubjModalBackdrop"),
      addSubjModalClose: E("addSubjModalClose"),
      syncModalBackdrop: E("syncModalBackdrop"),
      syncModalBody: E("syncModalBody"),
      syncModalClose: E("syncModalClose"),
      sideBackdrop: E("sideBackdrop"),
      sideRailBtn: E("sideRailBtn"),
      sideRailChev: E("sideRailChev"),
      btnCloseQuizSide: E("btnCloseQuizSide")
    };
  }

  function isMobileLayout() {
    return typeof window !== "undefined" && typeof window.innerWidth === "number" && window.innerWidth <= 900;
  }

  function syncSideRail() {
    if (!el.sideRailBtn || !el.sideRailChev) return;
    const hasSide = appState.view === "workspace"
      && ((el.quizWrap && !el.quizWrap.classList.contains("hidden"))
        || (el.theoryWrap && !el.theoryWrap.classList.contains("hidden")));
    el.sideRailBtn.classList.toggle("hidden", !hasSide);
    if (!hasSide) {
      if (document.body && document.body.classList) document.body.classList.remove("side-open");
      return;
    }
    const mobile = isMobileLayout();
    const isOpen = mobile
      ? (document.body && document.body.classList && document.body.classList.contains("side-open"))
      : !(document.body && document.body.classList && document.body.classList.contains("side-collapsed"));
    el.sideRailChev.textContent = mobile ? (isOpen ? ">" : "<") : (isOpen ? "<" : ">");
    el.sideRailBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  function toggleSidePanel() {
    if (!document.body || !document.body.classList) return;
    if (isMobileLayout()) {
      document.body.classList.toggle("side-open");
    } else {
      document.body.classList.toggle("side-collapsed");
    }
    syncSideRail();
  }

  function closeSidePanel(mobileOnly) {
    if (!document.body || !document.body.classList) return;
    document.body.classList.remove("side-open");
    if (!mobileOnly) document.body.classList.add("side-collapsed");
    syncSideRail();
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
      lectureRead: appState.lectureRead,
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

  function chMap() {
    const chs = (appState.subject && appState.subject.chapters) || [];
    return Object.fromEntries(chs.map(c => [c.num, c]));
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

  function updateSyncButtons(status) {
    const st = status || (CloudSync ? CloudSync.getStatus() : { state: "idle" });
    const sess = CloudSync ? CloudSync.getSession() : null;
    const text = !sess
      ? "☁ Đồng bộ"
      : (st.state === "busy" ? "↻ Đang đồng bộ"
        : (st.state === "err" ? "⚠ Lỗi sync"
          : (st.state === "offline" ? "☁ Offline" : "✓ Đã sync")));
    [el.btnHubSync, el.btnWsSync].forEach(btn => {
      if (!btn) return;
      btn.textContent = text;
      btn.className = "btn sm sync-pill " + (sess ? st.state : "idle");
      btn.title = st.message || "Đồng bộ tiến độ đa thiết bị (Supabase)";
    });
  }

  function refreshAfterSync() {
    if (appState.view === "workspace" && appState.subject) {
      const fresh = Store.loadSubject(appState.subject.id);
      appState.answers = fresh.answers;
      appState.flags = fresh.flags;
      appState.fcStatus = fresh.fcStatus;
      appState.theoryRead = fresh.theoryRead;
      appState.lectureRead = fresh.lectureRead;
      appState.orders = fresh.orders;
      renderMain();
    } else {
      renderHub();
    }
  }

  function handleImportFile(file, targetSubjectId) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        const ids = Registry.getSubjects().map(s => s.id);
        const res = Store.parseAndImport(obj, targetSubjectId, ids);
        if (!res.ok) { alert(res.message); return; }
        if (res.theme) { appState.theme = res.theme; applyTheme(); }
        refreshAfterSync();
        alert(res.message);
      } catch (e) {
        alert("Không thể đọc file JSON: " + e.message);
      }
    };
    reader.readAsText(file);
  }

  function enabledTabsFor(subject) {
    const t = (subject.features && subject.features.tabs) || {};
    return ["chapters", "practice_exam", "flashcards", "mock_exam", "theory"].filter(id => t[id] && t[id].enabled !== false);
  }

  function updateDrawerLock() {
    const lock = appState.tab === "mock_exam" && appState.exam && !appState.exam.submitted;
    Drawer.setLocked(lock);
  }

  // Shared context object passed to modular views
  let ctx = null;
  function buildCtx() {
    ctx = {
      state: appState,
      el: el,
      E: E,
      chMap: chMap,
      shuffle: shuffle,
      renderMath: renderMath,
      saveSubjectState: saveSubjectState,
      downloadJson: downloadJson,
      renderHub: renderHub,
      openSubject: openSubject,
      renderTabs: renderTabs,
      populateFilters: populateFilters,
      renderMain: renderMain,
      updateDrawerLock: updateDrawerLock,
      refreshAfterSync: refreshAfterSync,
      closeSidePanel: closeSidePanel,
      openAddSubjectModal: () => Views.Modals.openAddSubjectModal(ctx)
    };
    return ctx;
  }

  function renderHub() {
    appState.view = "hub";
    clearInterval(appState.examTimer);
    Drawer.close();
    closeSidePanel(true);
    Views.Modals.closeStatsModal(ctx);
    Views.Modals.closeAddSubjectModal(ctx);
    el.hubView.classList.remove("hidden");
    el.workspaceView.classList.add("hidden");
    document.title = "Study Hub · Nền tảng ôn thi đa môn offline";
    applyAccent();
    Views.Hub.renderHub(ctx);
    updateSyncButtons();
    syncSideRail();
  }

  function openSubject(subjectId, updateHash) {
    const subject = Registry.getSubject(subjectId);
    if (!subject) { renderHub(); return; }
    clearInterval(appState.examTimer);
    appState.subject = subject;
    appState.view = "workspace";
    appState.exam = null;
    appState.hintOpen = false;
    appState.essayOpen = false;
    appState.pinnedId = null;
    appState.cur = 0;
    appState.filters = { ch: "all", phase: "all", term: "all", type: "all", status: "all" };
    appState.theoryQuery = "";
    appState.theoryCh = subject.chapters.length ? subject.chapters[0].num : 1;
    appState.lectureQuery = "";
    appState.lectureCh = (subject.data.lectureNotes && subject.data.lectureNotes.length)
      ? subject.data.lectureNotes[0].chapter
      : (subject.chapters.length ? subject.chapters[0].num : 1);
    const oldAll = subject.data.oldExams || [];
    const hasOldEssay = oldAll.some(q => q.type === "essay");
    const oldMcqInit = oldAll.filter(q => q.type !== "essay");
    const hasOldTheoryAndCalc = oldMcqInit.some(q => Views.Quiz.classifyQuestionKind(q) === "theory")
      && oldMcqInit.some(q => Views.Quiz.classifyQuestionKind(q) === "calc");
    appState.tab2Sub = (hasOldEssay || hasOldTheoryAndCalc) ? "old" : "all";
    appState.tab5Sub = (subject.data.lectureNotes && subject.data.lectureNotes.length) ? "lecture" : "read";

    const stored = Store.loadSubject(subject.id);
    appState.answers = stored.answers;
    appState.flags = stored.flags;
    appState.fcStatus = stored.fcStatus;
    appState.theoryRead = stored.theoryRead;
    appState.lectureRead = stored.lectureRead;
    appState.orders = stored.orders;
    appState.optOrders = {};
    appState.fc = {
      ch: "all", mastery: "all", idx: 0, flipped: false,
      list: (subject.data.flashcards || []).slice()
    };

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
      try { window.history.replaceState(null, "", `#subject=${encodeURIComponent(subject.id)}`); } catch (e) {}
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
    updateSyncButtons();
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
      try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch (e) {}
    }
    renderHub();
    window.scrollTo({ top: 0 });
  }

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
      mock_exam: appState.exam && !appState.exam.submitted ? (appState.exam.examMode === "midterm" ? "Đang thi GK" : "Đang thi CK") : "GK / CK",
      theory: `${(d.lectureNotes && d.lectureNotes.length) ? d.lectureNotes.length : d.theoryNotes.length} ch · ${d.theoryQuiz.length} câu`
    };

    el.tabs.innerHTML = enabled.map((id, idx) =>
      `<button type="button" class="tab${appState.tab === id ? " on" : ""}" data-tab="${id}"><b>Tab ${idx + 1} · ${tCfg[id].label}</b><span class="cnt">${meta[id]}</span></button>`
    ).join("");
    el.tabs.querySelectorAll(".tab").forEach(btn => {
      btn.onclick = () => switchTab(btn.dataset.tab);
    });

    const oldMcqList = d.oldExams.filter(q => q.type !== "essay");
    const oldTheoryList = oldMcqList.filter(q => Views.Quiz.classifyQuestionKind(q) === "theory");
    const oldCalcList = oldMcqList.filter(q => Views.Quiz.classifyQuestionKind(q) === "calc");
    const hasTheoryCalcSplit = oldTheoryList.length > 0 && oldCalcList.length > 0;
    const oldEssayList = d.oldExams.filter(q => q.type === "essay");
    if (appState.tab === "practice_exam" && (oldEssayList.length > 0 || hasTheoryCalcSplit || (d.oldExams.length > 0 && d.generators.length > 0))) {
      el.subtabs.classList.remove("hidden");
      const pills = [];
      if (oldMcqList.length > 0) {
        pills.push(`<button type="button" class="pill${appState.tab2Sub === "old" ? " on" : ""}" data-sub="old">Trắc nghiệm đề cũ (${oldMcqList.length})</button>`);
      }
      if (hasTheoryCalcSplit) {
        pills.push(`<button type="button" class="pill${appState.tab2Sub === "old_theory" ? " on" : ""}" data-sub="old_theory">Câu lý thuyết (${oldTheoryList.length})</button>`);
        pills.push(`<button type="button" class="pill${appState.tab2Sub === "old_calc" ? " on" : ""}" data-sub="old_calc">Câu tính toán (${oldCalcList.length})</button>`);
      }
      if (oldEssayList.length > 0) {
        pills.push(`<button type="button" class="pill${appState.tab2Sub === "essay" ? " on" : ""}" data-sub="essay">Tự luận đề cũ (${oldEssayList.length})</button>`);
      }
      if (d.generators.length > 0) {
        pills.push(`<button type="button" class="pill${appState.tab2Sub === "gen" ? " on" : ""}" data-sub="gen">Tính toán đổi số (${d.generators.length})</button>`);
      }
      pills.push(`<button type="button" class="pill${appState.tab2Sub === "all" ? " on" : ""}" data-sub="all">Tất cả (${d.oldExams.length + d.generators.length})</button>`);
      const noteText = oldEssayList.length > 0
        ? "Tách riêng <b>Trắc nghiệm</b> và <b>Tự luận</b> nguyên văn đề cũ; bài tập động có nút <b>\"Đổi số bài này\"</b>."
        : "Mẹo: Bài tập động có nút <b>\"Đổi số bài này\"</b> để sinh đề mới vô hạn.";
      el.subtabs.innerHTML = `${pills.join("")}<span class="subtabs-note">${noteText}</span>`;
      el.subtabs.querySelectorAll(".pill").forEach(p => {
        p.onclick = () => {
          appState.tab2Sub = p.dataset.sub;
          appState.cur = 0;
          appState.hintOpen = false;
          appState.essayOpen = false;
          appState.pinnedId = null;
          appState.filters.phase = "all";
          appState.filters.term = "all";
          renderExamTermFilter();
          renderTabs();
          renderMain();
        };
      });
    } else if (appState.tab === "theory") {
      const hasNotes = (d.theoryNotes || []).length > 0;
      const hasLecture = (d.lectureNotes || []).length > 0;
      const hasQuiz = (d.theoryQuiz || []).length > 0;
      const branchCount = (hasNotes ? 1 : 0) + (hasLecture ? 1 : 0) + (hasQuiz ? 1 : 0);
      if (appState.tab5Sub === "read" && !hasNotes) appState.tab5Sub = hasLecture ? "lecture" : "quiz";
      if (appState.tab5Sub === "lecture" && !hasLecture) appState.tab5Sub = hasNotes ? "read" : "quiz";
      if (appState.tab5Sub === "quiz" && !hasQuiz) appState.tab5Sub = hasNotes ? "read" : "lecture";
      if (branchCount >= 2) {
        el.subtabs.classList.remove("hidden");
        const pills = [];
        if (hasLecture) pills.push(`<button type="button" class="pill${appState.tab5Sub === "lecture" ? " on" : ""}" data-sub="lecture">📚 Giáo trình đầy đủ (${d.lectureNotes.length} chương)</button>`);
        if (hasNotes) pills.push(`<button type="button" class="pill${appState.tab5Sub === "read" ? " on" : ""}" data-sub="read">📖 Lý thuyết rút gọn</button>`);
        if (hasQuiz) pills.push(`<button type="button" class="pill${appState.tab5Sub === "quiz" ? " on" : ""}" data-sub="quiz">📝 Trắc nghiệm lý thuyết (${d.theoryQuiz.length} câu)</button>`);
        const noteText = hasLecture
          ? "Mặc định mở <b>Giáo trình đầy đủ</b> nguyên bản; chuyển sang <b>Rút gọn</b> để ôn nhanh hoặc <b>Trắc nghiệm</b> để kiểm tra."
          : "Đọc tóm tắt lý thuyết rồi chuyển ngay sang làm câu hỏi trắc nghiệm tương ứng.";
        el.subtabs.innerHTML = `${pills.join("")}<span class="subtabs-note">${noteText}</span>`;
        el.subtabs.querySelectorAll(".pill").forEach(p => {
          p.onclick = () => { appState.tab5Sub = p.dataset.sub; appState.cur = 0; appState.hintOpen = false; appState.essayOpen = false; appState.pinnedId = null; renderTabs(); renderMain(); };
        });
      } else {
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

  function renderExamTermFilter() {
    const s = appState.subject;
    if (!s || !el.fExamTerm || !Views.Quiz || !Views.Quiz.extractExamMeta) return;
    const rawOld = (s.data && s.data.oldExams) || [];
    const rawGen = (s.data && s.data.generators) || [];
    let oldList = rawOld;
    let genList = rawGen;
    if (appState.tab2Sub === "old") {
      oldList = rawOld.filter(q => q.type !== "essay");
      genList = [];
    } else if (appState.tab2Sub === "old_theory") {
      oldList = rawOld.filter(q => q.type !== "essay" && Views.Quiz.classifyQuestionKind(q) === "theory");
      genList = [];
    } else if (appState.tab2Sub === "old_calc") {
      oldList = rawOld.filter(q => q.type !== "essay" && Views.Quiz.classifyQuestionKind(q) === "calc");
      genList = [];
    } else if (appState.tab2Sub === "essay") {
      oldList = rawOld.filter(q => q.type === "essay");
      genList = [];
    } else if (appState.tab2Sub === "gen") {
      oldList = [];
      genList = rawGen;
    }
    let gkTotal = 0;
    let ckTotal = 0;
    const allCounts = {};
    const gkPairs = {};
    const ckPairs = {};

    oldList.forEach(q => {
      const meta = Views.Quiz.extractExamMeta(q);
      if (meta.phases.includes("gk")) gkTotal++;
      if (meta.phases.includes("ck")) ckTotal++;
      meta.terms.forEach(t => { allCounts[t] = (allCounts[t] || 0) + 1; });
      meta.pairs.forEach(pair => {
        const parts = pair.split(":");
        if (parts[0] === "gk") gkPairs[parts[1]] = (gkPairs[parts[1]] || 0) + 1;
        else if (parts[0] === "ck") ckPairs[parts[1]] = (ckPairs[parts[1]] || 0) + 1;
      });
    });
    if (genList.length) allCounts.doiso = (allCounts.doiso || 0) + genList.length;

    const phase = appState.filters.phase || "all";
    if (el.examPhaseTabs) {
      const hasPhases = gkTotal > 0 || ckTotal > 0;
      el.examPhaseTabs.classList.toggle("hidden", !hasPhases);
      if (hasPhases) {
        const defs = [
          { id: "all", label: "Tất cả", count: oldList.length + genList.length },
          { id: "gk", label: "Giữa kỳ", count: gkTotal },
          { id: "ck", label: "Cuối kỳ", count: ckTotal }
        ];
        el.examPhaseTabs.innerHTML = defs.map(d =>
          `<button type="button" role="tab" aria-selected="${phase === d.id ? "true" : "false"}" class="exam-phase-tab${phase === d.id ? " on" : ""}" data-phase="${d.id}">${d.label}<span>(${d.count})</span></button>`
        ).join("");
        el.examPhaseTabs.querySelectorAll(".exam-phase-tab").forEach(btn => {
          btn.onclick = () => {
            appState.filters.phase = btn.dataset.phase || "all";
            appState.cur = 0;
            appState.hintOpen = false;
            appState.essayOpen = false;
            appState.pinnedId = null;
            renderExamTermFilter();
            Views.Quiz.drawQuiz(ctx);
          };
        });
      }
    }

    const opts = [];
    const validVals = ["all"];
    if (phase === "gk") {
      opts.push(`<option value="all">Tất cả Giữa kỳ (${gkTotal})</option>`);
      Object.keys(gkPairs).sort((a, b) => b.localeCompare(a)).forEach(k => {
        validVals.push(k);
        opts.push(`<option value="${k}">GK ${k} (${gkPairs[k]} câu)</option>`);
      });
    } else if (phase === "ck") {
      opts.push(`<option value="all">Tất cả Cuối kỳ (${ckTotal})</option>`);
      Object.keys(ckPairs).sort((a, b) => b.localeCompare(a)).forEach(k => {
        validVals.push(k);
        opts.push(`<option value="${k}">CK ${k} (${ckPairs[k]} câu)</option>`);
      });
    } else {
      opts.push(`<option value="all">Tất cả kỳ thi (${oldList.length + genList.length})</option>`);
      Object.keys(allCounts).filter(k => /^20\d{3}$/.test(k)).sort((a, b) => b.localeCompare(a)).forEach(k => {
        validVals.push(k);
        opts.push(`<option value="${k}">Kỳ ${k} (${allCounts[k]} câu)</option>`);
      });
      if (allCounts.ontap) { validVals.push("ontap"); opts.push(`<option value="ontap">Tài liệu Ôn tập (${allCounts.ontap} câu)</option>`); }
      if (allCounts.nganhang) { validVals.push("nganhang"); opts.push(`<option value="nganhang">Ngân hàng câu hỏi (${allCounts.nganhang} câu)</option>`); }
      if (allCounts.doiso) { validVals.push("doiso"); opts.push(`<option value="doiso">Biến thể đổi số / Động (${allCounts.doiso} bài)</option>`); }
    }

    el.fExamTerm.innerHTML = opts.join("");
    if (!validVals.includes(appState.filters.term || "all")) {
      appState.filters.term = "all";
    }
    el.fExamTerm.value = appState.filters.term || "all";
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
    renderExamTermFilter();
    el.fType.value = appState.filters.type;
    el.fStatus.value = appState.filters.status;
    if (el.btnChStats) el.btnChStats.classList.toggle("hidden", s.features.chapterStats === false || !chs.length);
  }

  function switchTab(tabId) {
    appState.tab = tabId;
    appState.cur = 0;
    appState.hintOpen = false;
    appState.essayOpen = false;
    appState.pinnedId = null;
    appState.filters.phase = "all";
    appState.filters.term = "all";
    renderExamTermFilter();
    closeSidePanel(true);
    updateDrawerLock();
    renderTabs();
    renderMain();
    window.scrollTo({ top: 0 });
  }

  function renderMain() {
    if (!appState.subject) return;
    updateDrawerLock();
    const isTheoryRead = appState.tab === "theory" && (appState.tab5Sub === "read" || appState.tab5Sub === "lecture");
    const isQuiz = appState.tab === "chapters"
      || appState.tab === "practice_exam"
      || (appState.tab === "theory" && appState.tab5Sub === "quiz")
      || (appState.tab === "mock_exam" && appState.exam);

    el.quizWrap.classList.toggle("hidden", !isQuiz);
    el.fcWrap.classList.toggle("hidden", appState.tab !== "flashcards");
    el.examCfgWrap.classList.toggle("hidden", !(appState.tab === "mock_exam" && !appState.exam));
    el.theoryWrap.classList.toggle("hidden", !isTheoryRead);
    syncSideRail();

    if (appState.tab === "flashcards") { Views.Flashcard.renderFlashcards(ctx); return; }
    if (isTheoryRead) { Views.Theory.renderTheoryReader(ctx); return; }
    if (appState.tab === "mock_exam" && !appState.exam) { Views.Quiz.renderExamConfig(ctx); return; }

    const inExam = appState.tab === "mock_exam";
    el.filterBox.classList.toggle("hidden", inExam);
    if (el.examTermFilterWrap && el.fExamTerm) {
      const showTerm = appState.tab === "practice_exam" && appState.tab2Sub !== "gen" && el.fExamTerm.options.length > 1;
      el.examTermFilterWrap.classList.toggle("hidden", !showTerm);
    }
    el.sidePractice.classList.toggle("hidden", inExam);
    el.sideExam.classList.toggle("hidden", !inExam);
    el.examTimerBox.classList.toggle("hidden", !inExam);
    const hideChStats = (inExam && !appState.exam.submitted) || appState.subject.features.chapterStats === false || !appState.subject.chapters.length;
    if (el.btnChStats) el.btnChStats.classList.toggle("hidden", hideChStats);
    if (inExam) Views.Quiz.updateSubmitBtnText(ctx);
    Views.Quiz.drawQuiz(ctx);
  }

  function wireEvents() {
    el.btnHubTheme.onclick = toggleTheme;
    el.btnTheme.onclick = toggleTheme;
    el.btnBackHub.onclick = backToHub;

    if (el.btnHubSync) el.btnHubSync.onclick = () => Views.Modals.openSyncModal(ctx);
    if (el.btnWsSync) el.btnWsSync.onclick = () => Views.Modals.openSyncModal(ctx);
    if (el.sideRailBtn) el.sideRailBtn.onclick = toggleSidePanel;
    if (el.sideBackdrop) el.sideBackdrop.onclick = () => closeSidePanel(true);
    if (el.btnCloseQuizSide) el.btnCloseQuizSide.onclick = () => closeSidePanel(true);
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("resize", syncSideRail);
    }
    if (el.syncModalClose) el.syncModalClose.onclick = () => Views.Modals.closeSyncModal(ctx);
    if (el.syncModalBackdrop) {
      el.syncModalBackdrop.onclick = ev => { if (ev.target === el.syncModalBackdrop) Views.Modals.closeSyncModal(ctx); };
    }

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
    el.hubImportFile.onchange = ev => { handleImportFile(ev.target.files[0], null); ev.target.value = ""; };

    el.fChapter.onchange = () => { appState.filters.ch = el.fChapter.value; appState.cur = 0; appState.hintOpen = false; appState.essayOpen = false; appState.pinnedId = null; Views.Quiz.drawQuiz(ctx); };
    if (el.fExamTerm) {
      el.fExamTerm.onchange = () => { appState.filters.term = el.fExamTerm.value; appState.cur = 0; appState.hintOpen = false; appState.essayOpen = false; appState.pinnedId = null; Views.Quiz.drawQuiz(ctx); };
    }
    el.fType.onchange = () => { appState.filters.type = el.fType.value; appState.cur = 0; appState.hintOpen = false; appState.essayOpen = false; appState.pinnedId = null; Views.Quiz.drawQuiz(ctx); };
    el.fStatus.onchange = () => { appState.filters.status = el.fStatus.value; appState.cur = 0; appState.hintOpen = false; appState.essayOpen = false; appState.pinnedId = null; Views.Quiz.drawQuiz(ctx); };

    el.btnShuffle.onclick = () => {
      const k = Views.Quiz.orderKey(appState);
      const pool = Views.Quiz.poolForTab(appState);
      appState.orders[k] = shuffle(Views.Quiz.orderedIds(appState, pool));
      pool.forEach(q => { if (appState.optOrders) delete appState.optOrders[q.id]; });
      appState.cur = 0;
      appState.pinnedId = null;
      saveSubjectState();
      Views.Quiz.drawQuiz(ctx);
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
      Views.Quiz.currentList(appState).forEach(id => {
        delete appState.answers[id];
        if (appState.optOrders) delete appState.optOrders[id];
      });
      appState.pinnedId = null;
      saveSubjectState();
      Views.Quiz.drawQuiz(ctx);
    };

    el.btnChStats.onclick = () => Views.Modals.openStatsModal(ctx);
    el.statsModalClose.onclick = () => Views.Modals.closeStatsModal(ctx);
    el.statsModalBackdrop.onclick = ev => { if (ev.target === el.statsModalBackdrop) Views.Modals.closeStatsModal(ctx); };

    if (el.addSubjModalClose) el.addSubjModalClose.onclick = () => Views.Modals.closeAddSubjectModal(ctx);
    if (el.addSubjModalBackdrop) {
      el.addSubjModalBackdrop.onclick = ev => { if (ev.target === el.addSubjModalBackdrop) Views.Modals.closeAddSubjectModal(ctx); };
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
      if (!appState.exam.submitted) Views.Quiz.submitExam(ctx, false);
      else {
        appState.exam.showResult = !appState.exam.showResult;
        appState.cur = 0;
        Views.Quiz.updateSubmitBtnText(ctx);
        Views.Quiz.drawQuiz(ctx);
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
        closeSidePanel(true);
        Views.Modals.closeStatsModal(ctx);
        Views.Modals.closeAddSubjectModal(ctx);
        Views.Modals.closeSyncModal(ctx);
        return;
      }
      if (appState.view !== "workspace" || !appState.subject) return;
      const tag = ev.target && ev.target.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      if (appState.tab === "theory" && (appState.tab5Sub === "read" || appState.tab5Sub === "lecture")) {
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

      const list = Views.Quiz.currentList(appState);
      if (!list.length) return;
      const id = list[appState.cur];
      const q = Views.Quiz.getQById(appState, id);
      if (!q) return;

      if (ev.key === "ArrowRight") Views.Quiz.moveCur(ctx, 1);
      else if (ev.key === "ArrowLeft") Views.Quiz.moveCur(ctx, -1);
      else if (ev.key.toLowerCase() === "f") Views.Quiz.toggleFlag(ctx, id);
      else if (ev.key.toLowerCase() === "h") { const b = E("btnHint"); if (b) b.click(); }
      else if (/^[1-6]$/.test(ev.key)) {
        const dispIdx = +ev.key - 1;
        const inExam = appState.tab === "mock_exam";
        const a = Views.Quiz.activeBucket(appState)[id] || {};
        const live = inExam ? !appState.exam.submitted : !a.checked;
        const effType = Grader.effectiveType(q);
        if (live && (effType === "mc" || effType === "ms") && dispIdx < q.opts.length) {
          const ord = Views.Quiz.getOptionOrder(appState, q);
          const origIdx = Array.isArray(ord) ? ord[dispIdx] : dispIdx;
          if (origIdx !== undefined && origIdx < q.opts.length) {
            Views.Quiz.selectOption(ctx, id, origIdx);
          }
        }
      } else if (ev.key === "Enter") {
        const c = E("btnCheck") || E("btnRevealEssay"); if (c) c.click();
      }
    });
  }

  function init() {
    bindElements();
    buildCtx();
    try {
      Store.migrateLegacyIT4593();
      const g = Store.loadGlobal();
      appState.theme = g.theme || "light";
      Drawer.init();
      wireEvents();
      applyTheme();

      if (CloudSync) {
        CloudSync.init(updateSyncButtons);
        Store.onSave(subjectId => { CloudSync.schedulePush(subjectId); });
      }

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

      // Auto-sync silently on boot if user is signed in & online
      if (CloudSync && CloudSync.isConfigured() && CloudSync.getSession()) {
        CloudSync.syncAll(Registry.getSubjects().map(s => s.id)).then(res => {
          if (res && res.ok) refreshAfterSync();
        });
      }
    } catch (err) {
      const msg = `Lỗi khởi tạo Study Hub: ${err && err.message ? err.message : String(err)}`;
      if (el.hubSub) el.hubSub.textContent = msg;
      if (el.wsSub) el.wsSub.textContent = msg;
      if (window.console && console.error) console.error(err);
    }
  }

  return { init, renderHub, openSubject, backToHub, toggleSidePanel, closeSidePanel };
})();
