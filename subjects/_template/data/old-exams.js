window.STUDY_HUB_TEMPLATE_DATA = window.STUDY_HUB_TEMPLATE_DATA || {};

window.STUDY_HUB_TEMPLATE_DATA.oldExams = [
  {
    id: "tpl_old_001",
    chapter: 2,
    topic: "Đề cũ mẫu",
    source: "Đề CK 2025.1 · Câu 1",
    type: "mc",
    q: "Thuật toán sắp xếp trộn (Merge Sort) có độ phức tạp thời gian trường hợp tệ nhất là:",
    opts: ["$O(n)$", "$O(n\\log n)$", "$O(n^2)$", "$O(\\log n)$"],
    ans: 1,
    hint: "Chia mảng làm đôi ở mỗi bước và trộn tuyến tính $O(n)$.",
    exp: "Theo định lý Thợ, $T(n) = 2T(n/2) + O(n) \\implies T(n) = O(n\\log n)$."
  }
];
