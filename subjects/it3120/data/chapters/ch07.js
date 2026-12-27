window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[7] = [
  {
    id: "it3120_ch07_001",
    chapter: 7,
    topic: "Chiến lược thiết kế và mua sắm hệ thống",
    source: "Thi thử 20221 · Câu 19",
    type: "mc",
    q: "Trong chiến lược thiết kế nào đội thực hiện dự án tự lập trình hệ thống mới?",
    opts: [
      "Phát triển riêng",
      "Sử dụng gói phần mềm",
      "Tích hợp hệ thống",
      "Gia công phần mềm"
    ],
    ans: 0,
    hint: "So sánh Custom Development (in-house), Packaged Software, System Integration và Outsourcing.",
    exp: "Đáp án chính xác là: <b>Phát triển riêng</b>. Phát triển riêng (Custom Development / in-house) là chiến lược trong đó đội ngũ nội bộ của dự án tự thiết kế và lập trình hệ thống mới từ đầu để bám sát yêu cầu đặc thù."
  },
  {
    id: "it3120_ch07_002",
    chapter: 7,
    topic: "Mức ghép nối (Coupling)",
    source: "Thi thử 20221 · Câu 20",
    type: "mc",
    q: "Trường hợp tương tác mà trong đó phương thức gọi truyền cho phương thức được gọi 1 đối tượng bao gồm nhiều thuộc tính, đồng thời phương thức được gọi sử dụng hết các thuộc tính của tham số thuộc mức ghép nối nào trong các mức sau?",
    opts: [
      "Dấu ấn",
      "Toàn cục",
      "Nội dung",
      "Dữ liệu"
    ],
    ans: 3,
    hint: "Phân biệt Data coupling (mọi dữ liệu truyền sang đều được sử dụng) và Stamp coupling (truyền cả đối tượng/bản ghi nhưng chỉ dùng một phần).",
    exp: "Đáp án chính xác là: <b>Dữ liệu</b>. Theo phân loại ghép nối trong phân tích thiết kế hướng đối tượng (Dennis et al.), nếu toàn bộ các thuộc tính của tham số truyền vào đều được phương thức được gọi sử dụng thì đó là ghép nối dữ liệu (Data coupling) — khác với ghép nối dấu ấn (Stamp coupling) khi truyền cả đối tượng nhưng chỉ dùng một vài thuộc tính."
  },
  {
    id: "it3120_ch07_003",
    chapter: 7,
    topic: "Mức độ kết dính (Cohesion)",
    source: "Thi thử 20232 · Câu 5",
    type: "mc",
    q: "Hãy chọn mức thống nhất được đánh giá tốt nhất đối với phương thức trong các mức sau:",
    opts: [
      "Ngẫu nhiên",
      "Tuần Tự",
      "Chức năng đơn",
      "Lô-gic"
    ],
    ans: 2,
    hint: "Mức kết dính (Cohesion) cao nhất đạt được khi phương thức chỉ tập trung thực hiện một nhiệm vụ duy nhất.",
    exp: "Đáp án chính xác là: <b>Chức năng đơn</b>. Kết dính chức năng đơn (Functional cohesion) là mức kết dính tốt nhất (cao nhất), khi toàn bộ lệnh trong phương thức cùng phục vụ một chức năng duy nhất và xác định rõ ràng. Ngẫu nhiên (Coincidental) là mức kém nhất."
  }
];
