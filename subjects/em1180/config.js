window.STUDY_HUB_EM1180_CONFIG = {
  id: "em1180",
  code: "EM1180",
  name: "Văn hóa kinh doanh",
  subtitle: "Văn hóa kinh doanh & Tinh thần khởi nghiệp · ĐHBK Hà Nội · Học thuộc Q&A (LMS)",
  semester: "2026.1",
  category: "Học thuộc · Q&A",
  profile: "qa_only",
  icon: "🏢",
  accent: "#b45309",
  accentDark: "#f59e0b",
  chapterLabel: "Chương",
  sourceNote: "Tổng hợp câu hỏi & đáp án LMS Văn hóa kinh doanh (37 trang PDF) — chế độ học thuộc gọn nhẹ (không kèm lý thuyết / flashcard).",
  chapters: [
    { num: 1, title: "Giới thiệu & Khái niệm cơ bản", slide: "Ch.1", short: "Giới thiệu & Khái niệm" },
    { num: 2, title: "Triết lý kinh doanh", slide: "Ch.2", short: "Triết lý kinh doanh" },
    { num: 3, title: "Đạo đức kinh doanh & Trách nhiệm xã hội", slide: "Ch.3", short: "Đạo đức KD & TNXH" },
    { num: 4, title: "Văn hóa doanh nhân", slide: "Ch.4", short: "Văn hóa doanh nhân" },
    { num: 5, title: "Văn hóa doanh nghiệp", slide: "Ch.5", short: "Văn hóa doanh nghiệp" },
    { num: 6, title: "Tinh thần khởi nghiệp", slide: "Ch.6", short: "Tinh thần khởi nghiệp" }
  ],
  features: {
    katex: false,
    drawer: false,
    formulas: false,
    calculators: false,
    chapterStats: true,
    tabs: {
      chapters: { enabled: true, label: "Ôn theo chương" },
      practice_exam: { enabled: false },
      flashcards: { enabled: false },
      mock_exam: {
        enabled: true,
        label: "Thi thử",
        defaultCount: 40,
        defaultMinutes: 45,
        midtermCount: 25,
        midtermMinutes: 30,
        midtermChapters: [1, 2, 3]
      },
      theory: { enabled: false }
    }
  }
};
