window.STUDY_HUB_IT3120_CONFIG = {
  id: "it3120",
  code: "IT3120",
  name: "OOAD",
  subtitle: "Phân tích & Thiết kế Hệ thống · Trường CNTT&TT, ĐHBK Hà Nội · UML 2.x, OOSAD & Design Patterns",
  semester: "2026.1",
  category: "Lập trình & Phần mềm",
  icon: "📐",
  accent: "#0284c7",
  accentDark: "#38bdf8",
  chapterLabel: "Chương",
  sourceNote: "Slides L01–L11 (1.029 trang) & Đề thi IT3120 20181–20252",
  lectureSearchPlaceholder: "Tìm trong toàn bộ Slide L01–L11 (VD: Use Case, CRC, SOLID, 3NF, REST, UI)...",
  chapters: [
    { num: 1, title: "Tổng quan về PTTK Hệ thống", slide: "L01", short: "Tổng quan & SDLC" },
    { num: 2, title: "Phân tích môi trường & Khả thi", slide: "L02", short: "Môi trường & Khả thi" },
    { num: 3, title: "Mô hình hóa nghiệp vụ & Phân tích yêu cầu", slide: "L03", short: "Nghiệp vụ & Yêu cầu" },
    { num: 4, title: "Mô hình hóa chức năng", slide: "L04", short: "Use Case & Chức năng" },
    { num: 5, title: "Mô hình hóa cấu trúc", slide: "L05", short: "CRC & Class Diagram" },
    { num: 6, title: "Mô hình hóa hành vi", slide: "L06", short: "Sequence, Comm & State" },
    { num: 7, title: "Thiết kế kiến trúc & Nguyên lý thiết kế", slide: "L07", short: "Kiến trúc & SOLID" },
    { num: 8, title: "Thiết kế chi tiết lớp & phương thức", slide: "L08", short: "Thiết kế chi tiết" },
    { num: 9, title: "Thiết kế lưu trữ & Cơ sở dữ liệu", slide: "L09", short: "CSDL & ORM/ERD" },
    { num: 10, title: "Thiết kế giao diện thành phần & API", slide: "L10", short: "Component & API" },
    { num: 11, title: "Thiết kế giao diện người dùng (UI)", slide: "L11", short: "UI & UX Design" }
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
