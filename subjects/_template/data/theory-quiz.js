window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};

window.STUDY_HUB_TEMPLATE_DATA.theoryQuiz = [
  {
    id: "tpl_th_001",
    chapter: 1,
    topic: "Lý thuyết hệ cơ số",
    source: "LectureNotes Ch.1 & Slide Lec01",
    type: "mc",
    q: "Giá trị nguyên không dấu lớn nhất có thể lưu trong $n$ bit là:",
    opts: ["$2^n$", "$2^n - 1$", "$2^{n-1}$", "$n^2$"],
    ans: 1,
    hint: "Các giá trị bắt đầu từ $0$, không phải từ $1$.",
    exp: "Vì đếm từ $0$ nên $2^n$ giá trị trải dài từ $0$ đến $2^n - 1$."
  },
  {
    id: "tpl_th_002",
    chapter: 2,
    topic: "Lý thuyết Big-O",
    source: "LectureNotes Ch.2 & Slide Lec02",
    type: "mc",
    q: "Hàm thời gian $T(n) = 5n^2 + 3n + 100$ có độ phức tạp tiệm cận là:",
    opts: ["$O(n)$", "$O(n\\log n)$", "$O(n^2)$", "$O(1)$"],
    ans: 2,
    hint: "Giữ lại số hạng có bậc cao nhất khi $n \\to \\infty$.",
    exp: "Bỏ qua hằng số và bậc thấp, $T(n) = O(n^2)$."
  }
];
