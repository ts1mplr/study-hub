window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};

window.STUDY_HUB_TEMPLATE_DATA.formulas = {
  1: [
    {
      name: "Biểu diễn số nhị phân không dấu n bit",
      expr: "$$0 \\le x \\le 2^n - 1$$",
      note: "Ví dụ $n = 8$ biểu diễn được $256$ giá trị từ $0$ đến $255$."
    }
  ],
  2: [
    {
      name: "Tổng cấp số cộng (thường gặp trong vòng lặp lồng)",
      expr: "$$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2} = \\Theta(n^2)$$",
      note: "Tìm kiếm nhị phân có độ phức tạp thời gian $O(\\log n)$."
    }
  ]
};

window.STUDY_HUB_TEMPLATE_DATA.chapterQuestions = {
  1: [
    {
      id: "tpl_ch1_001",
      chapter: 1,
      topic: "Hệ cơ số",
      source: "LectureNotes Ch.1 · Đề GK 2025.1",
      type: "mc",
      q: "Số nguyên không dấu $n = 8$ bit biểu diễn được tối đa bao nhiêu giá trị phân biệt?",
      opts: ["$128$", "$255$", "$256$", "$512$"],
      ans: 2,
      hint: "Số tổ hợp bit là $2^n$.",
      exp: "Với $n = 8$ bit, có $2^8 = 256$ giá trị phân biệt (từ $0$ đến $255$)."
    },
    {
      id: "tpl_ch1_002",
      chapter: 1,
      topic: "Đọc hiểu code",
      source: "LectureNotes Ch.1 · Slide Lec01",
      type: "ms",
      q: "Xét đoạn mã Python sau. Chọn tất cả các phát biểu <b>ĐÚNG</b>:",
      visual: {
        kind: "code",
        lang: "python",
        title: "demo.py",
        code: "def f(n):\n    if n <= 1:\n        return 1\n    return n * f(n - 1)\n\nprint(f(4))",
        caption: "Hàm đệ quy mẫu"
      },
      opts: [
        "Hàm <code>f(n)</code> tính giai thừa $n!$ với $n \\ge 0$.",
        "Giá trị in ra màn hình là $24$.",
        "Độ phức tạp không gian (ngăn xếp đệ quy) là $O(1)$.",
        "Hàm gọi đệ quy dừng tại điều kiện cơ sở $n \\le 1$."
      ],
      ans: [0, 1, 3],
      hint: "Độ sâu ngăn xếp đệ quy tỷ lệ thuận với $n$.",
      exp: "Hàm tính $4! = 24$ và dừng khi $n \\le 1$. Tuy nhiên không gian ngăn xếp đệ quy là $O(n)$, không phải $O(1)$."
    },
    {
      id: "tpl_ch1_003",
      chapter: 1,
      topic: "Trả lời chữ",
      source: "LectureNotes Ch.1 · Quiz 2025.1",
      type: "sa",
      saMode: "text",
      q: "Cấu trúc dữ liệu hoạt động theo nguyên tắc <b>LIFO</b> (Last In, First Out) có tên tiếng Anh là gì?",
      ans: "stack",
      acceptText: ["ngăn xếp", "ngan xep"],
      disp: "stack (ngăn xếp)",
      hint: "Chồng đĩa: phần tử vào sau cùng được lấy ra đầu tiên.",
      exp: "<b>Stack</b> (ngăn xếp) tuân theo nguyên tắc vào sau ra trước (LIFO)."
    }
  ],
  2: [
    {
      id: "tpl_ch2_001",
      chapter: 2,
      topic: "Bảng so sánh độ phức tạp",
      source: "LectureNotes Ch.2 · Bài tập 2.1",
      type: "sa",
      q: "Quan sát bảng so sánh sau. Với mảng đã sắp xếp gồm $n = 1024$ phần tử, tìm kiếm nhị phân thực hiện tối đa khoảng bao nhiêu lần chia đôi ($\\log_2 n$)?",
      visual: {
        kind: "table",
        headers: ["Thuật toán", "Trung bình", "Tệ nhất"],
        rows: [
          ["Tìm kiếm tuyến tính", "$O(n)$", "$O(n)$"],
          ["Tìm kiếm nhị phân", "$O(\\log n)$", "$O(\\log n)$"],
          ["Sắp xếp trộn (Merge Sort)", "$O(n\\log n)$", "$O(n\\log n)$"]
        ],
        caption: "So sánh độ phức tạp thời gian cơ bản"
      },
      ans: 10,
      tol: 0.01,
      unit: "lần",
      disp: "10 lần",
      hint: "Tính $\\log_2(1024)$.",
      exp: "Vì $2^{10} = 1024$, tìm kiếm nhị phân chỉ cần tối đa khoảng $\\log_2(1024) = 10$ lần so sánh/chia đôi."
    }
  ]
};
