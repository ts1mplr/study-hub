window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Registry = (function () {
  const subjects = [];
  const byId = {};

  const DEFAULT_TABS = {
    chapters: { enabled: true, label: "Ôn theo chương" },
    practice_exam: { enabled: true, label: "Đề cũ & Đổi số" },
    flashcards: { enabled: true, label: "Flashcard & So sánh" },
    mock_exam: { enabled: true, label: "Thi thử cuối kỳ", defaultCount: 40, defaultMinutes: 60 },
    theory: { enabled: true, label: "Học lý thuyết" }
  };

  function normalizeChaptersData(raw) {
    const map = {};
    const flat = [];
    if (Array.isArray(raw)) {
      raw.forEach(q => {
        if (!q) return;
        const ch = q.chapter || 1;
        map[ch] = map[ch] || [];
        map[ch].push(q);
        flat.push(q);
      });
    } else if (raw && typeof raw === "object") {
      Object.keys(raw).sort((a, b) => Number(a) - Number(b)).forEach(k => {
        const arr = Array.isArray(raw[k]) ? raw[k] : [];
        map[k] = arr.slice();
        arr.forEach(q => flat.push(q));
      });
    }
    return { map, flat };
  }

  function mergeTabs(custom) {
    const out = {};
    Object.keys(DEFAULT_TABS).forEach(k => {
      out[k] = Object.assign({}, DEFAULT_TABS[k], (custom && custom[k]) || {});
    });
    return out;
  }

  function registerSubject(spec) {
    if (!spec || !spec.id) {
      throw new Error("StudyHub.registerSubject: thiếu thuộc tính bắt buộc `id`.");
    }
    const rawData = spec.data || {};
    const chNorm = normalizeChaptersData(rawData.chapterQuestions);
    const feat = spec.features || {};
    const tabs = mergeTabs(feat.tabs);

    const chapters = Array.isArray(spec.chapters) ? spec.chapters.slice() : [];
    const oldExams = Array.isArray(rawData.oldExams) ? rawData.oldExams.slice() : [];
    const generators = Array.isArray(rawData.generators) ? rawData.generators.slice() : [];
    const flashcards = Array.isArray(rawData.flashcards) ? rawData.flashcards.slice() : [];
    const theoryNotes = Array.isArray(rawData.theoryNotes) ? rawData.theoryNotes.slice() : [];
    const lectureNotes = Array.isArray(rawData.lectureNotes) ? rawData.lectureNotes.slice() : [];
    const theoryQuiz = Array.isArray(rawData.theoryQuiz) ? rawData.theoryQuiz.slice() : [];
    const formulas = rawData.formulas && typeof rawData.formulas === "object" ? rawData.formulas : {};

    const normalized = {
      id: spec.id,
      code: spec.code || spec.id.toUpperCase(),
      name: spec.name || spec.code || spec.id,
      subtitle: spec.subtitle || "",
      semester: spec.semester || "",
      category: spec.category || "Tổng hợp",
      icon: spec.icon || "📘",
      accent: spec.accent || "#1f5fd6",
      accentDark: spec.accentDark || "",
      chapterLabel: spec.chapterLabel || "Chương",
      sourceNote: spec.sourceNote || "",
      lectureSearchPlaceholder: spec.lectureSearchPlaceholder || "",
      chapters,
      features: {
        katex: feat.katex !== false,
        drawer: feat.drawer !== false,
        formulas: feat.formulas !== false,
        calculators: !!feat.calculators,
        chapterStats: feat.chapterStats !== false,
        tabs
      },
      data: {
        chapterQuestionsMap: chNorm.map,
        chapterQuestionsFlat: chNorm.flat,
        oldExams,
        generators,
        flashcards,
        theoryNotes,
        lectureNotes,
        theoryQuiz,
        formulas
      },
      renderVisual: typeof spec.renderVisual === "function" ? spec.renderVisual : null,
      renderCalculators: typeof spec.renderCalculators === "function" ? spec.renderCalculators : null
    };

    const existingIdx = subjects.findIndex(s => s.id === normalized.id);
    if (existingIdx >= 0) subjects[existingIdx] = normalized;
    else subjects.push(normalized);
    byId[normalized.id] = normalized;
    return normalized;
  }

  function getSubjects() {
    return subjects.slice();
  }

  function getSubject(id) {
    return byId[id] || null;
  }

  function getAllStaticQuestions(subject) {
    if (!subject || !subject.data) return [];
    return subject.data.chapterQuestionsFlat.concat(
      subject.data.oldExams || [],
      subject.data.theoryQuiz || []
    );
  }

  return { registerSubject, getSubjects, getSubject, getAllStaticQuestions };
})();

// Shorthand convenience API for subject registration scripts
window.STUDY_HUB.registerSubject = window.STUDY_HUB.Registry.registerSubject;
