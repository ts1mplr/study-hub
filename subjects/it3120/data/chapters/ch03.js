window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[3] = [
  {
    id: "it3120_ch03_001",
    chapter: 3,
    topic: "Phân loại yêu cầu (FR/NFR)",
    source: "Tổng ôn 1 · Câu 14 · Tổng ôn 2 · Câu 4",
    type: "mc",
    q: "Trong ngữ cảnh 1 hệ thống quản lý nhà hàng, yêu cầu Nhân viên chạy bàn có thể tương tác với hệ thống để gọi món thuộc danh mục yêu cầu nào?",
    opts: [
      "Yêu cầu bảo mật",
      "Yêu cầu chức năng",
      "Yêu cầu vận hành",
      "Yêu cầu về độ tin cậy"
    ],
    ans: 1,
    hint: "Yêu cầu mô tả một hành động/nghiệp vụ cụ thể mà hệ thống phải cung cấp cho người dùng thuộc nhóm nào?",
    exp: "Đáp án chính xác là: <b>Yêu cầu chức năng</b>. Việc cho phép nhân viên chạy bàn tương tác để gọi món là một nghiệp vụ/tính năng cụ thể mà hệ thống phải thực hiện, do đó thuộc nhóm yêu cầu chức năng (Functional Requirement)."
  },
  {
    id: "it3120_ch03_002",
    chapter: 3,
    topic: "Phân loại yêu cầu (FR/NFR)",
    source: "Thi thử 20221 · Câu 4",
    type: "mc",
    q: "Những công việc mà hệ thống phải làm được quy định trong nhóm yêu cầu nào?",
    opts: [
      "Yêu cầu chức năng",
      "Yêu cầu vận hành",
      "Yêu cầu hiệu năng",
      "Yêu cầu bảo mật"
    ],
    ans: 0,
    hint: "Yêu cầu chức năng mô tả hệ thống phải làm gì (What); các yêu cầu vận hành, hiệu năng, bảo mật là yêu cầu phi chức năng.",
    exp: "Đáp án chính xác là: <b>Yêu cầu chức năng</b>. Yêu cầu chức năng (Functional Requirements) quy định trực tiếp các chức năng, công việc và quy trình mà hệ thống phải thực hiện để phục vụ người dùng. Vận hành, hiệu năng và bảo mật thuộc nhóm phi chức năng (NFR)."
  },
  {
    id: "it3120_ch03_003",
    chapter: 3,
    topic: "Phân loại yêu cầu FURPS",
    source: "Thi thử 20232 · Câu 2",
    type: "mc",
    q: "Khái niệm nào không phải là 1 loại yêu cầu trong phân loại FURPS?",
    opts: [
      "Chức năng",
      "Vận hành",
      "Hiệu Năng",
      "Thẩm mĩ"
    ],
    ans: 1,
    hint: "FURPS viết tắt của Functionality, Usability (gồm cả yếu tố con người và thẩm mĩ), Reliability, Performance, Supportability.",
    exp: "Đáp án chính xác là: <b>Vận hành</b>. Mô hình FURPS gồm 5 nhóm: Functionality (Chức năng), Usability (Tính khả dụng, bao gồm yếu tố con người và thẩm mĩ), Reliability (Độ tin cậy), Performance (Hiệu năng) và Supportability (Khả năng hỗ trợ/bảo trì). Yêu cầu vận hành (Operational) thuộc cách phân loại phi chức năng của Dennis et al., không phải tên một nhóm trong FURPS."
  },
  {
    id: "it3120_ch03_004",
    chapter: 3,
    topic: "Yêu cầu hiệu năng (NFR)",
    source: "Thi thử 20242 · Câu 17",
    type: "mc",
    q: "Yêu cầu Hệ thống có thể đáp ứng 1000 yêu cầu ghi dữ liệu / s thuộc nhóm yêu cầu nào?",
    opts: [
      "Yêu cầu chức năng.",
      "Yêu cầu bảo mật.",
      "Yêu cầu vận hành.",
      "Yêu cầu hiệu năng."
    ],
    ans: 3,
    hint: "Thông lượng (số yêu cầu/giây) là chỉ tiêu đo lường tốc độ và khả năng đáp ứng của hệ thống.",
    exp: "Đáp án chính xác là: <b>Yêu cầu hiệu năng.</b> Khả năng xử lý 1000 yêu cầu ghi dữ liệu mỗi giây (throughput) là chỉ tiêu về tốc độ và năng lực xử lý của hệ thống, thuộc nhóm yêu cầu hiệu năng (Performance Requirement)."
  }
];
