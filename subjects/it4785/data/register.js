(function () {
  var cfg = window.STUDY_HUB_IT4785_CONFIG;
  var data = window.STUDY_HUB_IT4785_DATA || {};
  window.STUDY_HUB.registerSubject(Object.assign({}, cfg, {
    data: {
      chapterQuestions: data.chapterQuestions || {},
      oldExams: data.oldExams || [],
      generators: data.generators || [],
      flashcards: data.flashcards || [],
      theoryNotes: data.theoryNotes || [],
      lectureNotes: data.lectureNotes || [],
      theoryQuiz: data.theoryQuiz || [],
      formulas: data.formulas || {}
    },
    renderVisual: window.STUDY_HUB_IT4785_RENDERER || null,
    renderCalculators: window.STUDY_HUB_IT4785_CALCS || null
  }));
})();
