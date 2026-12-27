(function () {
  var cfg = window.STUDY_HUB_IT4172_CONFIG;
  var data = window.STUDY_HUB_IT4172_DATA || {};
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
    renderVisual: window.STUDY_HUB_IT4172_RENDERER || null,
    renderCalculators: window.STUDY_HUB_IT4172_CALCS || null
  }));
})();
