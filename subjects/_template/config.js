window.STUDY_HUB_TEMPLATE_CONFIG = {
  id: "sample_cs",
  code: "SAMPLE101",
  name: "Môn mẫu · Chuẩn đa nội dung",
  subtitle: "Template tham khảo (KaTeX, Code, Bảng, Trả lời chữ/số, Generator)",
  semester: "Template",
  category: "Mẫu tham khảo",
  icon: "🧩",
  accent: "#0f766e",
  accentDark: "#2dd4bf",
  chapterLabel: "Chương",
  sourceNote: "Template",
  chapters: [
    { num: 1, title: "Cơ sở & Biểu diễn dữ liệu", slide: "Unit01", short: "Hệ cơ số & Code" },
    { num: 2, title: "Độ phức tạp thuật toán", slide: "Unit02", short: "Big-O & Bảng so sánh" }
  ],
  features: {
    katex: true,
    drawer: true,
    formulas: true,
    calculators: true,
    chapterStats: true,
    tabs: {
      chapters: { enabled: true, label: "Ôn theo chương" },
      practice_exam: { enabled: true, label: "Đề cũ & Đổi số" },
      flashcards: { enabled: true, label: "Flashcard & So sánh" },
      mock_exam: { enabled: true, label: "Thi thử", defaultCount: 6, defaultMinutes: 15, midtermCount: 4, midtermMinutes: 10, midtermChapters: [1] },
      theory: { enabled: true, label: "Học lý thuyết" }
    }
  }
};
