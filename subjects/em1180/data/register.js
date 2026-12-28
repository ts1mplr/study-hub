(function () {
  const cfg = window.STUDY_HUB_EM1180_CONFIG;
  const data = window.STUDY_HUB_EM1180_DATA || {};

  window.STUDY_HUB.registerSubject(Object.assign({}, cfg, {
    data: {
      chapterQuestions: data.chapterQuestions || {},
      oldExams: data.oldExams || [],
      generators: data.generators || [],
      flashcards: data.flashcards || [],
      formulas: data.formulas || {},
      theoryNotes: data.theoryNotes || [],
      lectureNotes: data.lectureNotes || [],
      theoryQuiz: data.theoryQuiz || []
    },
    renderVisual: window.STUDY_HUB_EM1180_RENDERER || null,
    renderCalculators: window.STUDY_HUB_EM1180_CALCS || null
  }));
})();
