window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[9] = [
  {
    id: "it3120_ch09_001",
    chapter: 9,
    topic: "Ánh xạ kế thừa sang CSDL quan hệ",
    source: "Tổng ôn 1 · Câu 18",
    type: "mc",
    q: "Khi ánh xạ từ mô hình hướng đối tượng sang mô hình dữ liệu quan hệ, với cách xử lý kế thừa nào thì mỗi lớp có thể tương ứng với 1 bảng trong CSDL?",
    opts: [
      "Lớp trên đầy đủ",
      "Làm phẳng cây kế thừa",
      "Lớp con đầy đủ",
      "Giả lập kế thừa"
    ],
    ans: 3,
    hint: "Kỹ thuật nào tạo bảng riêng cho lớp cha và từng lớp con rồi liên kết khóa ngoại 1–1?",
    exp: "Đáp án chính xác là: <b>Giả lập kế thừa</b>. Với kỹ thuật giả lập kế thừa (mô phỏng kế thừa / Class Table Inheritance), mỗi lớp (cả cha lẫn con) được ánh xạ thành một bảng riêng trong CSDL quan hệ và liên kết với nhau qua khóa chính/khóa ngoại quan hệ 1–1."
  },
  {
    id: "it3120_ch09_002",
    chapter: 9,
    topic: "Thiết kế lưu trữ cố định",
    source: "Tổng ôn 1 · Câu 20 · Tổng ôn 2 · Câu 15",
    type: "ms",
    q: "Lựa chọn các hoạt động được thực hiện trong thiết kế lưu trữ cố định?",
    opts: [
      "Lựa chọn mô hình dữ liệu",
      "Ánh xạ lớp lĩnh vực sang mô hình dữ liệu được lựa chọn",
      "Làm nguyên mẫu giao diện",
      "Thiết kế sơ đồ điều hướng cửa sổ"
    ],
    ans: [0, 1],
    hint: "Hai phương án liên quan đến giao diện thuộc thiết kế UI (Chương 11), không phải thiết kế lưu trữ/CSDL.",
    exp: "Đáp án chính xác gồm: <b>Lựa chọn mô hình dữ liệu</b> và <b>Ánh xạ lớp lĩnh vực sang mô hình dữ liệu được lựa chọn</b>. Thiết kế lưu trữ cố định (Data Management / Persistence Design) tập trung chọn kiểu kho dữ liệu/mô hình dữ liệu (quan hệ, NoSQL, tệp...) và ánh xạ các lớp lĩnh vực sang lược đồ lưu trữ tương ứng."
  },
  {
    id: "it3120_ch09_003",
    chapter: 9,
    topic: "Thao tác CRUD",
    source: "Thi thử 20221 · Câu 18",
    type: "mc",
    q: "Mục nào không phải là tên 1 thao tác trong thao tác CRUD?",
    opts: [
      "Tạo",
      "Đọc",
      "Sử dụng",
      "Xóa"
    ],
    ans: 2,
    hint: "CRUD là viết tắt của Create, Read, Update, Delete.",
    exp: "Đáp án chính xác là: <b>Sử dụng</b>. Bốn thao tác dữ liệu cơ bản CRUD là Create (Tạo), Read (Đọc), Update (Cập nhật) và Delete (Xóa). Chữ U là Update (Cập nhật), không phải Sử dụng (Use)."
  },
  {
    id: "it3120_ch09_004",
    chapter: 9,
    topic: "Ánh xạ kế thừa sang CSDL quan hệ",
    source: "Thi thử 20221 · Câu 22",
    type: "mc",
    q: "Tạo cho lớp con 1 bảng để lưu các thuộc tính riêng đồng thời thiết lập quan hệ 1-1 với bảng tương ứng với cha là kỹ thuật xử lý quan hệ kế thừa nào?",
    opts: [
      "Lớp con đầy đủ",
      "Làm phẳng cây kế thừa",
      "Mô phỏng kế thừa",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 2,
    hint: "Tên gọi khác của kỹ thuật này trong đề Tổng ôn là \"Giả lập kế thừa\" (Class Table Inheritance).",
    exp: "Đáp án chính xác là: <b>Mô phỏng kế thừa</b>. Kỹ thuật tạo bảng riêng cho lớp cha và mỗi lớp con (chỉ lưu thuộc tính riêng) rồi nối với nhau bằng quan hệ 1–1 được gọi là mô phỏng kế thừa (hoặc giả lập kế thừa)."
  }
];
