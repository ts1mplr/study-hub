(function () {
  const cfg = window.STUDY_HUB_IT4593_CONFIG;
  const legacy = window.IT4593 || {};
  window.STUDY_HUB.registerSubject(Object.assign({}, cfg, {
    chapters: legacy.CHAPTERS || [],
    data: {
      chapterQuestions: legacy.CHAPTER_QUESTIONS || {},
      oldExams: legacy.OLD_EXAMS || [],
      generators: legacy.GENERATORS || [],
      flashcards: legacy.FLASHCARDS || [],
      theoryNotes: legacy.THEORY_NOTES || [],
      lectureNotes: legacy.LECTURE_NOTES || [],
      theoryQuiz: legacy.THEORY_QUIZ || [],
      formulas: legacy.FORMULAS || {}
    },
    renderVisual: window.STUDY_HUB_IT4593_RENDERER || null,
    renderCalculators: window.STUDY_HUB_IT4593_CALCS || null
  }));
})();
