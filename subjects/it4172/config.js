window.STUDY_HUB_IT4172_CONFIG = {
  id: "it4172",
  code: "IT4172",
  name: "Xử lý tín hiệu",
  subtitle: "Trường CNTT&TT, ĐHBK Hà Nội · Bài 1–22 · 5 Chương · Fourier, Biến đổi Z & Bộ lọc số FIR/IIR",
  semester: "2026.1",
  category: "Tín hiệu & Truyền thông",
  icon: "〰️",
  accent: "#0d9488",
  accentDark: "#2dd4bf",
  chapterLabel: "Chương",
  sourceNote: "Lecture Notes 148tr & Slides Bài 1–22",
  lectureSearchPlaceholder: "Tìm trong giáo trình (VD: tích chập, ROC, DTFT, DFT, FIR, IIR…)",
  chapters: [
    { num: 1, title: "Tín hiệu và hệ thống rời rạc", slide: "Ch.1 · Bài 1–6", short: "Tín hiệu, Lấy mẫu & LTI" },
    { num: 2, title: "Phép biến đổi Fourier", slide: "Ch.2 · Bài 14–17", short: "CTFT, DTFT, DFT & FFT" },
    { num: 3, title: "Phép biến đổi Z & Hệ thống trên miền Z", slide: "Ch.3 · Bài 7–13", short: "Biến đổi Z, ROC & H(z)" },
    { num: 4, title: "Bộ lọc số FIR & IIR", slide: "Ch.4 · Bài 18–22", short: "Bộ lọc số FIR & IIR" },
    { num: 5, title: "Ứng dụng XLTH số trong MIMO-OFDM & DNN", slide: "Ch.5 · Ứng dụng", short: "MIMO-OFDM & DNN" }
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
      mock_exam: { enabled: true, label: "Thi thử", defaultCount: 35, defaultMinutes: 60, midtermCount: 25, midtermMinutes: 45, midtermChapters: [1, 3] },
      theory: { enabled: true, label: "Học lý thuyết" }
    }
  }
};
