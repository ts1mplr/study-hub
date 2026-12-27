window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[4] = [
  {
    id: "it3120_ch04_001",
    chapter: 4,
    topic: "Quan hệ trong sơ đồ Use Case",
    source: "Tổng ôn 1 · Câu 11",
    type: "mc",
    q: "Loại liên kết nào có trong sơ đồ CSD?",
    opts: [
      "Khái quát hóa",
      "Kết tập",
      "Hợp thành",
      "Phụ thuộc"
    ],
    ans: 0,
    hint: "Sơ đồ Ca sử dụng (CSD) hỗ trợ Association, Generalization, &lt;&lt;include&gt;&gt; và &lt;&lt;extend&gt;&gt;.",
    exp: "Đáp án chính xác là: <b>Khái quát hóa</b>. Trong sơ đồ ca sử dụng (CSD), các quan hệ hợp lệ gồm tương tác (association), khái quát hóa (generalization, áp dụng cho cả tác nhân và ca sử dụng), bao gồm (&lt;&lt;include&gt;&gt;) và mở rộng (&lt;&lt;extend&gt;&gt;). Kết tập và hợp thành thuộc sơ đồ lớp."
  },
  {
    id: "it3120_ch04_002",
    chapter: 4,
    topic: "Phong cách đặc tả Use Case",
    source: "Tổng ôn 1 · Câu 15",
    type: "ms",
    q: "Chọn các nhận xét đùng về mô tả hoạt động sau?<br>Người dùng nhập các thông tin chi tiết về sản phẩm sau đó yêu cầu lưu dữ liệu.",
    opts: [
      "Biểu diễn hộp đen của hệ thống",
      "Biểu diễn hộp trắng của hệ thống",
      "Phong cách thực tế",
      "Phong cách thiết yếu"
    ],
    ans: [0, 3],
    hint: "Câu mô tả không nhắc tới nút bấm/công nghệ UI cụ thể và không đi vào các lớp/CSDL bên trong hệ thống.",
    exp: "Đáp án chính xác gồm: <b>Biểu diễn hộp đen của hệ thống</b> và <b>Phong cách thiết yếu</b>. Mô tả không đề cập đến thành phần bên trong hệ thống (nên là hộp đen) và không gắn với giao diện hay công nghệ cụ thể như tên nút/màn hình (nên thuộc phong cách thiết yếu - essential)."
  },
  {
    id: "it3120_ch04_003",
    chapter: 4,
    topic: "Phân loại đặc tả Use Case",
    source: "Tổng ôn 1 · Câu 17 · Tổng ôn 2 · Câu 5",
    type: "mc",
    q: "Luồng sự kiện cùng với các phương tiện cụ thể được sử dụng để thực hiện các hoạt động và hành động được mô tả trong ca sử dụng thuộc loại nào?",
    opts: [
      "Thiết yếu, Chi tiết",
      "Thiết yếu, Khái quát",
      "Thực tế, Khái quát",
      "Thực tế, Chi tiết"
    ],
    ans: 3,
    hint: "Chú ý hai yếu tố: \"luồng sự kiện\" (chi tiết hay khái quát?) và \"các phương tiện cụ thể\" (thực tế hay thiết yếu?).",
    exp: "Đáp án chính xác là: <b>Thực tế, Chi tiết</b>. Khi nêu rõ luồng sự kiện từng bước thì ở mức Chi tiết (Detailed); khi đề cập phương tiện/công nghệ/giao diện cụ thể thì ở phong cách Thực tế (Real/Concrete)."
  },
  {
    id: "it3120_ch04_004",
    chapter: 4,
    topic: "Quan hệ trong sơ đồ Use Case",
    source: "Tổng ôn 2 · Câu 6",
    type: "mc",
    q: "Loại liên kết nào có trong sơ đồ CSD?",
    opts: [
      "Hợp thành",
      "Phụ thuộc",
      "Kết tập",
      "Mở rộng"
    ],
    ans: 3,
    hint: "Quan hệ nào dùng để biểu diễn hành vi tùy chọn giữa hai ca sử dụng?",
    exp: "Đáp án chính xác là: <b>Mở rộng</b>. Trong sơ đồ ca sử dụng (CSD), mở rộng (&lt;&lt;extend&gt;&gt;) là loại liên kết chuẩn để bổ sung hành vi có điều kiện vào ca sử dụng cơ sở. Hợp thành và kết tập chỉ có trong sơ đồ lớp."
  },
  {
    id: "it3120_ch04_005",
    chapter: 4,
    topic: "Phong cách đặc tả Use Case",
    source: "Tổng ôn 2 · Câu 8",
    type: "ms",
    q: "Chọn các nhận xét đùng về mô tả hoạt động sau?<br>Người dùng nhập các thông tin chi tiết về sản phẩm sau đó gửi yêu cầu lưu dữ liệu.",
    opts: [
      "Thông tin thiết yếu",
      "Biểu diễn hộp trắng của hệ thống",
      "Biểu diễn hộp đen của hệ thống",
      "Thông tin thực tế"
    ],
    ans: [0, 2],
    hint: "Xem xét câu mô tả có gắn với UI/công nghệ cụ thể hay thành phần bên trong hệ thống hay không.",
    exp: "Đáp án chính xác gồm: <b>Thông tin thiết yếu</b> và <b>Biểu diễn hộp đen của hệ thống</b>. Mô tả tập trung vào ý định nghiệp vụ mà không chỉ định công nghệ hay widget giao diện cụ thể (thiết yếu), đồng thời không đề cập xử lý nội bộ của hệ thống (hộp đen)."
  },
  {
    id: "it3120_ch04_006",
    chapter: 4,
    topic: "Đặc tả ca sử dụng",
    source: "Thi thử 20221 · Câu 5",
    type: "mc",
    q: "Đặc tả chi tiết ca sử dụng có thể được xếp vào nhóm mô hình nào?",
    opts: [
      "Văn bản",
      "Hình vẽ",
      "Toán học",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 0,
    hint: "Biểu đồ ca sử dụng là hình vẽ, còn bản đặc tả chi tiết (Use Case Specification) trình bày theo mẫu bảng/mô tả chữ.",
    exp: "Đáp án chính xác là: <b>Văn bản</b>. Trong khi biểu đồ ca sử dụng (Use Case Diagram) là mô hình trực quan/hình vẽ, thì đặc tả chi tiết ca sử dụng (Use Case Specification / Description) được viết dưới dạng văn bản có cấu trúc (mục tiêu, tác nhân, tiền/hậu điều kiện, luồng chính và luồng ngoại lệ)."
  },
  {
    id: "it3120_ch04_007",
    chapter: 4,
    topic: "Quan hệ Actor - Use Case",
    source: "Thi thử 20221 · Câu 7",
    type: "mc",
    q: "Loại quan hệ nào gắn kết tác nhân và ca sử dụng trong biểu đồ ca sử dụng?",
    opts: [
      "Bao gồm",
      "Mở rộng",
      "Tương tác",
      "Kế thừa"
    ],
    ans: 2,
    hint: "Đường thẳng nối liền giữa Actor và Use Case thể hiện điều gì?",
    exp: "Đáp án chính xác là: <b>Tương tác</b>. Tác nhân (Actor) gắn kết với ca sử dụng (Use Case) bằng quan hệ tương tác/liên kết (Association/Communication). Bao gồm và mở rộng chỉ dùng giữa hai ca sử dụng; kế thừa chỉ dùng giữa tác nhân–tác nhân hoặc ca sử dụng–ca sử dụng."
  },
  {
    id: "it3120_ch04_008",
    chapter: 4,
    topic: "Phân loại đặc tả Use Case",
    source: "Thi thử 20221 · Câu 10",
    type: "mc",
    q: "Luồng sự kiện cùng với các phương tiện cụ thể được sử dụng để thực hiện các hoạt động được tập trung mô tả trong ca sử dụng thuộc loại nào?",
    opts: [
      "Thiết yếu, Khái quát",
      "Thiết yếu, Chi tiết",
      "Thực tế, Khái quát",
      "Thực tế, Chi tiết"
    ],
    ans: 3,
    hint: "Phương tiện cụ thể gắn với \"Thực tế\"; luồng sự kiện từng bước gắn với \"Chi tiết\".",
    exp: "Đáp án chính xác là: <b>Thực tế, Chi tiết</b>. Mô tả đầy đủ luồng sự kiện là mức Chi tiết (Detailed) và gắn với phương tiện/giao diện/công nghệ cụ thể là phong cách Thực tế (Real/Concrete)."
  },
  {
    id: "it3120_ch04_009",
    chapter: 4,
    topic: "Vai trò mô hình hóa chức năng",
    source: "Thi thử 20241 · Câu 2",
    type: "mc",
    q: "Mô hình hóa chức năng là hoạt động tiêu biểu trong pha nào trong SDLC?",
    opts: [
      "Lập kế hoạch",
      "Phân tích",
      "Thiết kế",
      "Thực thi"
    ],
    ans: 1,
    hint: "Biểu đồ ca sử dụng và đặc tả yêu cầu chức năng được thực hiện ở pha nào?",
    exp: "Đáp án chính xác là: <b>Phân tích</b>. Mô hình hóa chức năng (Functional Modeling) bằng ca sử dụng và biểu đồ hoạt động là hoạt động cốt lõi của pha Phân tích nhằm làm rõ hệ thống cần cung cấp những chức năng gì."
  },
  {
    id: "it3120_ch04_010",
    chapter: 4,
    topic: "Nội dung mô hình hóa chức năng",
    source: "Thi thử 20241 · Câu 3",
    type: "ms",
    q: "Các thành phần nào được tập trung làm rõ trong mô hình hóa chức năng? (chọn tất cả)",
    opts: [
      "Các bên liên quan và mối quan tâm",
      "Sự kiện kích hoạt ca sử dụng",
      "Công nghệ lưu trữ dữ liệu",
      "Công nghệ tương tác người-máy"
    ],
    ans: [0, 1],
    hint: "Mô hình hóa chức năng thuộc pha Phân tích, độc lập với công nghệ triển khai lưu trữ hay UI cụ thể.",
    exp: "Đáp án chính xác gồm: <b>Các bên liên quan và mối quan tâm</b> và <b>Sự kiện kích hoạt ca sử dụng</b>. Mô hình hóa chức năng tập trung vào nghiệp vụ, tác nhân/bên liên quan, mục tiêu và sự kiện kích hoạt; còn công nghệ lưu trữ dữ liệu và công nghệ tương tác người–máy thuộc pha Thiết kế."
  },
  {
    id: "it3120_ch04_011",
    chapter: 4,
    topic: "Quan hệ Actor - Use Case",
    source: "Thi thử 20241 · Câu 5",
    type: "mc",
    q: "Trong sơ đồ ca sử dụng quan hệ nào có nghĩa khi kết nối tác nhân và CSD?",
    opts: [
      "Tương tác",
      "Bao gồm",
      "Triển khai",
      "Kế thừa"
    ],
    ans: 0,
    hint: "Tác nhân không \"bao gồm\", \"triển khai\" hay \"kế thừa\" một ca sử dụng.",
    exp: "Đáp án chính xác là: <b>Tương tác</b>. Quan hệ hợp lệ giữa tác nhân và ca sử dụng là quan hệ tương tác/liên kết (Association), biểu diễn bằng nét liền."
  },
  {
    id: "it3120_ch04_012",
    chapter: 4,
    topic: "Phong cách đặc tả Use Case",
    source: "Thi thử 20242 · Câu 11",
    type: "ms",
    q: "Chọn các nhận xét đúng cho mô tả hoạt động:<br>Người dùng điền các thông tin vào trang mô tả sản phẩm sau đó nhấn nút Gửi yêu cầu (ở góc phải bên dưới màn hình)",
    opts: [
      "Thường gặp ở gian đoạn phân tích",
      "Biểu diễn hộp đen của hệ thống",
      "Có sử dụng thành phần bên trong của hệ thống",
      "Thường gặp ở gian đoạn thiết kế"
    ],
    ans: [2, 3],
    hint: "Theo đáp án chuẩn đề CK 20242 Kíp 4 Q6 (thầy Nguyễn Bá Ngọc), mô tả nêu rõ \"trang mô tả sản phẩm\" và \"nút Gửi yêu cầu (ở góc phải bên dưới màn hình)\" bị coi là đã gắn với thành phần giao diện cụ thể của hệ thống.",
    exp: "Đáp án chính xác gồm: <b>Có sử dụng thành phần bên trong của hệ thống</b> và <b>Thường gặp ở gian đoạn thiết kế</b>. Theo đáp án chính thức của học phần IT3120 (đề CK 20242 · Kíp 4 · Q6), việc chỉ định cụ thể \"trang mô tả sản phẩm\" và \"nút Gửi yêu cầu (ở góc phải bên dưới màn hình)\" vi phạm quy tắc đặc tả thiết yếu hộp đen trong giai đoạn phân tích nên được xếp vào nhóm có gắn thành phần bên trong của hệ thống và thường gặp ở giai đoạn thiết kế."
  },
  {
    id: "it3120_ch04_013",
    chapter: 4,
    topic: "Phân loại đặc tả Use Case",
    source: "Thi thử 20242 · Câu 12",
    type: "ms",
    q: "Ca sử dụng thuộc các phân loại nào thường được xác định và đặc tả trong giai đoạn phân tích?",
    opts: [
      "Thực tế, Chi tiết",
      "Thiết yếu, Chi tiết",
      "Thực tế, Khái quát",
      "Thiết yếu, Khái quát"
    ],
    ans: [1, 3],
    hint: "Trong pha Phân tích, ca sử dụng được viết độc lập với công nghệ và giao diện cụ thể (phong cách thiết yếu).",
    exp: "Đáp án chính xác gồm: <b>Thiết yếu, Chi tiết</b> và <b>Thiết yếu, Khái quát</b>. Giai đoạn Phân tích sử dụng phong cách thiết yếu (Essential) — có thể ở mức khái quát (khi nhận diện nhanh) hoặc chi tiết (khi đặc tả đầy đủ). Phong cách thực tế (Real/Concrete) dành cho giai đoạn Thiết kế."
  }
];
