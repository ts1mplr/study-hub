window.STUDY_HUB_IT4785_CONFIG = {
  id: "it4785",
  code: "IT4785",
  name: "Phát triển ứng dụng di động (Android)",
  subtitle: "Trường CNTT&TT, ĐHBK Hà Nội · PTUDCTBDD · Kotlin, XML Views & Jetpack Compose",
  semester: "2026.1",
  category: "Lập trình & Phần mềm",
  icon: "🤖",
  accent: "#15803d",
  accentDark: "#4ade80",
  chapterLabel: "Chương",
  sourceNote: "Lecture Notes & Compose Slides",
  lectureSearchPlaceholder: "Tìm trong giáo trình (VD: Intent, LiveData, Room…)",
  chapters: [
    { num: 1, title: "Tổng quan Android & Cơ bản Kotlin", slide: "Lec01 · Ch.1", short: "Android OS & Kotlin cơ bản" },
    { num: 2, title: "Hàm, Lambda & Lập trình hướng đối tượng Kotlin", slide: "Lec02–03 · Ch.2–3", short: "Hàm, Lambda & OOP" },
    { num: 3, title: "Ứng dụng Android đầu tiên, Tài nguyên & Compose cơ bản", slide: "Lec04 · Ch.4", short: "Cấu trúc App & Compose" },
    { num: 4, title: "Bố cục (Layout), Tương tác & Quản lý trạng thái", slide: "Lec05 · Ch.5", short: "Layout, View & State" },
    { num: 5, title: "Danh sách cuộn, Material Design 3 & Kiểm thử", slide: "Lec06 · Ch.5 & 10", short: "RecyclerView, LazyList & M3" },
    { num: 6, title: "Điều hướng (Navigation), Menu & Intent", slide: "Lec07 · Ch.6", short: "Intent, Fragment & Navigation" },
    { num: 7, title: "Vòng đời Activity, Fragment & Thành phần nền", slide: "Lec07 · Ch.7", short: "Lifecycle, Service & Receiver" },
    { num: 8, title: "Kiến trúc ứng dụng (MVVM, ViewModel, LiveData & StateFlow)", slide: "Lec07 · Ch.8", short: "MVVM, ViewModel & StateFlow" },
    { num: 9, title: "Đa luồng, Coroutines & Kết nối Internet", slide: "Lec08 · Ch.9 & 11", short: "Coroutines, Retrofit & Mạng" },
    { num: 10, title: "Lưu trữ dữ liệu bền vững (SQLite, Room, DataStore & WorkManager)", slide: "Lec09 · Ch.9 & 12", short: "SQLite, Room & DataStore" }
  ],
  features: {
    katex: false,
    drawer: true,
    formulas: true,
    calculators: true,
    chapterStats: true,
    tabs: {
      chapters: { enabled: true, label: "Ôn theo chương" },
      practice_exam: { enabled: true, label: "Đề cũ & Thực hành động" },
      flashcards: { enabled: true, label: "Flashcard & So sánh" },
      mock_exam: { enabled: true, label: "Thi thử", defaultCount: 40, defaultMinutes: 60, midtermCount: 25, midtermMinutes: 45, midtermChapters: [1, 2, 3, 4, 5, 6, 7] },
      theory: { enabled: true, label: "Học lý thuyết" }
    }
  }
};
