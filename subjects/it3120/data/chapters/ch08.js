window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[8] = [
  {
    id: "it3120_ch08_001",
    chapter: 8,
    topic: "Thiết kế chi tiết lớp",
    source: "Tổng ôn 1 · Câu 1 · Tổng ôn 2 · Câu 16",
    type: "ms",
    q: "Trong thiết kế chi tiết lớp, các chi tiết nào được thêm vào cho thuộc tính?",
    opts: [
      "Tiền điều kiện",
      "Hậu điều kiện",
      "Giới hạn truy cập",
      "Kiểu dữ liệu"
    ],
    ans: [2, 3],
    hint: "Tiền điều kiện và hậu điều kiện dùng để đặc tả phương thức (hợp đồng), không phải thuộc tính.",
    exp: "Đáp án chính xác gồm: <b>Giới hạn truy cập</b> và <b>Kiểu dữ liệu</b>. Khi chuyển từ lớp phân tích sang lớp thiết kế chi tiết, các thuộc tính được bổ sung phạm vi/giới hạn truy cập (visibility: <code>+</code>, <code>-</code>, <code>#</code>) và kiểu dữ liệu cụ thể. Tiền điều kiện và hậu điều kiện dùng để đặc tả phương thức."
  },
  {
    id: "it3120_ch08_002",
    chapter: 8,
    topic: "Đặc tả hợp đồng phương thức",
    source: "Tổng ôn 1 · Câu 6 · Tổng ôn 2 · Câu 14",
    type: "mc",
    q: "Khi đặc tả phương thức biểu thức tiền điều kiện phải đúng khi nào?",
    opts: [
      "Trước khi thực hiện phương thức",
      "Luôn luôn đúng",
      "Sau khi thực hiện phương thức",
      "Trong khi thực hiện phương thức"
    ],
    ans: 0,
    hint: "Phân biệt Precondition (tiền điều kiện), Postcondition (hậu điều kiện) và Invariant (bất biến).",
    exp: "Đáp án chính xác là: <b>Trước khi thực hiện phương thức</b>. Tiền điều kiện (Precondition) quy định trạng thái/ràng buộc phải thỏa mãn trước khi gọi thực hiện phương thức; hậu điều kiện (Postcondition) đảm bảo sau khi thực hiện xong; còn bất biến (Invariant) phải luôn đúng."
  }
];
