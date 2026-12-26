window.STUDY_HUB_IT3180_CONFIG = {
  id: "it3180",
  code: "IT3180",
  name: "Nhập môn Công nghệ Phần mềm",
  subtitle: "Trường CNTT&TT, ĐHBK Hà Nội · Vòng đời, Agile/Scrum, UML & Kiểm thử",
  semester: "2026.1",
  category: "Lập trình & Phần mềm",
  icon: "🛠️",
  accent: "#7c3aed",
  accentDark: "#a78bfa",
  chapterLabel: "Chương",
  sourceNote: "LMS IT3180 & Đề thi 20191–20252",
  chapters: [
    { num: 1, title: "Tổng quan về Công nghệ phần mềm", slide: "Ch.1 · Tuần 1", short: "Tổng quan CNPM" },
    { num: 2, title: "Vòng đời phần mềm", slide: "Ch.2 · Tuần 2", short: "Vòng đời & Mô hình" },
    { num: 3, title: "Phương pháp Agile", slide: "Ch.3 · Tuần 3", short: "Agile & Scrum" },
    { num: 4, title: "Quản lý dự án phần mềm", slide: "Ch.4 · Tuần 4–5", short: "Quản lý dự án" },
    { num: 5, title: "Quản lý cấu hình phần mềm", slide: "Ch.5 · Tuần 6", short: "Cấu hình & Git" },
    { num: 6, title: "Kỹ nghệ yêu cầu phần mềm", slide: "Ch.6 · Tuần 7", short: "Yêu cầu & Use Case" },
    { num: 7, title: "Thiết kế phần mềm", slide: "Ch.7 · Tuần 8–9", short: "Thiết kế & UML" },
    { num: 8, title: "Xây dựng phần mềm", slide: "Ch.8 · Tuần 10–11", short: "Xây dựng & Coding" },
    { num: 9, title: "Đảm bảo chất lượng phần mềm", slide: "Ch.9 · Tuần 12", short: "Kiểm thử & SQA" }
  ],
  features: {
    katex: false,
    drawer: true,
    formulas: true,
    calculators: true,
    chapterStats: true,
    tabs: {
      chapters: { enabled: true, label: "Ôn theo chương" },
      practice_exam: { enabled: true, label: "Đề cũ & Tự luận" },
      flashcards: { enabled: true, label: "Flashcard & So sánh" },
      mock_exam: { enabled: true, label: "Thi thử", defaultCount: 40, defaultMinutes: 60, midtermCount: 30, midtermMinutes: 45, midtermChapters: [1, 2, 3, 4, 5, 6] },
      theory: { enabled: true, label: "Học lý thuyết" }
    }
  }
};
