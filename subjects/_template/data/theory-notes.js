window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};

window.STUDY_HUB_TEMPLATE_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Unit01",
    title: "Cơ sở & Biểu diễn dữ liệu",
    summary: "Mẫu trang lý thuyết hỗ trợ công thức KaTeX, khối code, bảng và hộp lưu ý bẫy thi.",
    sections: [
      {
        heading: "1. Biểu diễn nhị phân & khối code mẫu",
        bodyHtml: "<div class=\"th-def\"><b>Định nghĩa:</b> Mỗi bit biểu diễn 2 trạng thái ($0$ hoặc $1$), do đó $n$ bit biểu diễn $2^n$ trạng thái.</div><div class=\"th-note\"><b>Mẹo:</b> Bản rút gọn giữ cô đọng để ôn nhanh; nội dung chi tiết toàn văn đặt trong <code>data/lecture-notes.js</code> (hoặc <code>data/lecture/ln01.js..</code>).</div>",
        visual: {
          kind: "code",
          lang: "javascript",
          title: "bits.js",
          code: "const n = 8;\nconsole.log(2 ** n); // 256",
          caption: "Minh họa khối code đa môn"
        }
      }
    ],
    examTraps: [
      "Nhầm lẫn giữa <b>số giá trị phân biệt</b> ($2^n$) và <b>giá trị lớn nhất</b> ($2^n - 1$)."
    ]
  },
  {
    chapter: 2,
    slide: "Unit02",
    title: "Độ phức tạp thuật toán",
    summary: "Cách đánh giá tốc độ tăng trưởng thời gian chạy bằng ký hiệu Big-O.",
    sections: [
      {
        heading: "1. Bảng so sánh nhanh",
        bodyHtml: "<p>Sử dụng thuộc tính <code>visual: { kind: \"table\" }</code> để chèn bảng gọn gàng.</p>",
        visual: {
          kind: "table",
          headers: ["Ký hiệu", "Tên gọi", "Ví dụ"],
          rows: [
            ["$O(1)$", "Hằng số", "Truy cập phần tử mảng theo chỉ số"],
            ["$O(\\log n)$", "Logarit", "Tìm kiếm nhị phân"],
            ["$O(n\\log n)$", "Tuyến tính-log", "Merge Sort"]
          ],
          caption: "Các lớp độ phức tạp phổ biến"
        }
      }
    ],
    examTraps: [
      "Bỏ qua hằng số nhân và các số hạng bậc thấp khi viết ký hiệu Big-O."
    ]
  }
];
