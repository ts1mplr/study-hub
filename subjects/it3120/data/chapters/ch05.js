window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[5] = [
  {
    id: "it3120_ch05_001",
    chapter: 5,
    topic: "Giản lược sơ đồ lớp lĩnh vực",
    source: "Tổng ôn 1 · Câu 3",
    type: "mc",
    q: "Khi giản lược sơ đồ lớp trong mô hình hóa lĩnh vực (mô hình hóa cấu trúc) thành phần nào được ưu tiên giữ lại ở mức cao nhất?",
    opts: [
      "Mã định danh đối tượng",
      "Tên thuộc tính có giá trị nghiệp vụ",
      "Kiểu dữ liệu thuộc tính",
      "Phương thức tạo và hủy đối tượng"
    ],
    ans: 1,
    hint: "Sơ đồ lớp lĩnh vực (Domain Model) tập trung phản ánh các khái niệm và thông tin nghiệp vụ cốt lõi.",
    exp: "Đáp án chính xác là: <b>Tên thuộc tính có giá trị nghiệp vụ</b>. Ở mức mô hình hóa lĩnh vực (phân tích cấu trúc), mục tiêu chính là mô tả các khái niệm và thông tin mang ý nghĩa nghiệp vụ; kiểu dữ liệu, mã định danh kỹ thuật và phương thức tạo/hủy có thể lược bỏ để giữ sơ đồ gọn rõ."
  },
  {
    id: "it3120_ch05_002",
    chapter: 5,
    topic: "Giản lược sơ đồ lớp lĩnh vực",
    source: "Tổng ôn 2 · Câu 11",
    type: "mc",
    q: "Khi giản lược sơ đồ lớp trong mô hình hóa lĩnh vực (mô hình hóa cấu trúc) thành phần nào trong các thành phần được liệt kê được ưu tiên giữ lại cuối cùng?",
    opts: [
      "Kiểu dữ liệu thuộc tính",
      "Tên thuộc tính có giá trị nghiệp vụ",
      "Phương thức tạo và hủy đối tượng",
      "Mã định danh đối tượng"
    ],
    ans: 2,
    hint: "Thành phần nào mang tính cài đặt/lập trình thuần túy nhất, không phải thông tin nghiệp vụ?",
    exp: "Đáp án chính xác là: <b>Phương thức tạo và hủy đối tượng</b>. Các hàm khởi tạo/hủy đối tượng (constructor/destructor) là chi tiết mức cài đặt lập trình, không mang thông tin lĩnh vực nghiệp vụ nên bị lược bỏ đầu tiên (ưu tiên giữ lại cuối cùng) trong mô hình hóa lĩnh vực."
  },
  {
    id: "it3120_ch05_003",
    chapter: 5,
    topic: "Ký hiệu phạm vi truy cập trong UML",
    source: "Thi thử 20221 · Câu 11",
    type: "mc",
    q: "Thuộc tính nào là 1 thuộc tính riêng tư trong lớp C?",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 180 140\" width=\"100%\" style=\"max-width:180px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"10\" width=\"140\" height=\"120\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><line x1=\"20\" y1=\"40\" x2=\"160\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">C</text><text x=\"34\" y=\"63\" font-size=\"14\" fill=\"var(--ink)\">+  w</text><text x=\"34\" y=\"83\" font-size=\"14\" fill=\"var(--ink)\">-  x</text><text x=\"34\" y=\"103\" font-size=\"14\" fill=\"var(--ink)\">#  y</text><text x=\"34\" y=\"123\" font-size=\"14\" fill=\"var(--ink)\">+/ z</text></svg>"
    },
    opts: [
      "w",
      "x",
      "y",
      "z"
    ],
    ans: 1,
    hint: "Trong UML: dấu + là public, dấu - là private, dấu # là protected, dấu / là thuộc tính dẫn xuất.",
    exp: "Đáp án chính xác là: <b>x</b>. Trong ký hiệu UML, dấu trừ (-) trước tên thuộc tính biểu thị phạm vi riêng tư (private). Do đó thuộc tính <code>- x</code> là riêng tư; <code>+ w</code> là công khai, <code># y</code> là được bảo vệ, và <code>+/ z</code> là công khai dẫn xuất."
  },
  {
    id: "it3120_ch05_004",
    chapter: 5,
    topic: "Cấu trúc biểu diễn lớp UML",
    source: "Thi thử 20241 · Câu 8",
    type: "mc",
    q: "Trong biểu diễn lớp đầy đủ các thuộc tính được liệt kê ở ngăn nào?",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 180 105\" width=\"100%\" style=\"max-width:180px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"10\" width=\"140\" height=\"85\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><line x1=\"20\" y1=\"38\" x2=\"160\" y2=\"38\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><line x1=\"20\" y1=\"66\" x2=\"160\" y2=\"66\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"90\" y=\"29\" text-anchor=\"middle\" font-size=\"13.5\" fill=\"var(--ink)\">(1)</text><text x=\"90\" y=\"57\" text-anchor=\"middle\" font-size=\"13.5\" fill=\"var(--ink)\">(2)</text><text x=\"90\" y=\"85\" text-anchor=\"middle\" font-size=\"13.5\" fill=\"var(--ink)\">(3)</text></svg>"
    },
    opts: [
      "Trong ngăn 1",
      "Trong ngăn 2",
      "Trong ngăn 3",
      "Trong các ngăn 2 và 3"
    ],
    ans: 1,
    hint: "Thứ tự 3 ngăn từ trên xuống dưới của một lớp UML đầy đủ: Tên lớp, Thuộc tính, Phương thức.",
    exp: "Đáp án chính xác là: <b>Trong ngăn 2</b>. Biểu diễn đầy đủ của một lớp trong UML gồm 3 ngăn từ trên xuống dưới: ngăn (1) chứa tên lớp, ngăn (2) liệt kê các thuộc tính, và ngăn (3) liệt kê các phương thức/thao tác."
  },
  {
    id: "it3120_ch05_005",
    chapter: 5,
    topic: "Giản lược biểu diễn lớp",
    source: "Thi thử 20241 · Câu 9",
    type: "mc",
    q: "Khi giản lược biểu diễn lớp thành phần nào không thể lược bỏ?",
    opts: [
      "Thuộc tính",
      "Phương Thức",
      "Thuộc tính và Phương thức",
      "Tên lớp"
    ],
    ans: 3,
    hint: "Một hình chữ nhật lớp tối giản trong UML có thể chỉ chứa duy nhất thành phần nào?",
    exp: "Đáp án chính xác là: <b>Tên lớp</b>. Khi giản lược biểu diễn lớp, ngăn thuộc tính và ngăn phương thức có thể được ẩn đi tùy mức độ chi tiết, nhưng tên lớp là thành phần định danh bắt buộc không thể lược bỏ."
  },
  {
    id: "it3120_ch05_006",
    chapter: 5,
    topic: "Quan hệ kế thừa",
    source: "Thi thử 20241 · Câu 10",
    type: "mc",
    q: "Trong quan hệ kế thừa như trong sơ đồ 1 đối tượng A có thể kế thừa bao nhiêu đối tượng B?",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 260 70\" width=\"100%\" style=\"max-width:260px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"15\" width=\"70\" height=\"40\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"55\" y=\"40\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">A</text><line x1=\"90\" y1=\"35\" x2=\"156\" y2=\"35\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><polygon points=\"156,26 170,35 156,44\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><rect x=\"170\" y=\"15\" width=\"70\" height=\"40\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><text x=\"205\" y=\"40\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">B</text></svg>"
    },
    opts: [
      "1",
      "1..*",
      "0..1"
    ],
    ans: 0,
    hint: "Trong sơ đồ chỉ có duy nhất một quan hệ khái quát hóa từ A đến B (đơn kế thừa).",
    exp: "Đáp án chính xác là: <b>1</b>. Theo sơ đồ lớp, lớp A chỉ kế thừa từ đúng 1 lớp cha B (đơn kế thừa), nên mỗi thể hiện của A tương ứng với 1 phần/bản thể kế thừa từ lớp B. (Lưu ý: đề gốc in trùng hai phương án <code>1..*</code> và dùng cách diễn đạt \"đối tượng kế thừa đối tượng\" thay vì \"lớp kế thừa lớp\".)"
  },
  {
    id: "it3120_ch05_007",
    chapter: 5,
    topic: "Ký hiệu phạm vi truy cập trong UML",
    source: "Thi thử 20241 · Câu 11",
    type: "mc",
    q: "Chọn nhận xét đúng về thuộc tính x trong sơ đồ?",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 180 140\" width=\"100%\" style=\"max-width:180px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"10\" width=\"140\" height=\"120\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/><line x1=\"20\" y1=\"40\" x2=\"160\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><text x=\"90\" y=\"30\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">A</text><text x=\"34\" y=\"63\" font-size=\"14\" fill=\"var(--ink)\">+  x</text><text x=\"34\" y=\"83\" font-size=\"14\" fill=\"var(--ink)\">-  y</text><text x=\"34\" y=\"103\" font-size=\"14\" fill=\"var(--ink)\">#  z</text><text x=\"34\" y=\"123\" font-size=\"14\" fill=\"var(--ink)\">+/ w</text></svg>"
    },
    opts: [
      "Có thể truy cập x từ bên ngoài",
      "x chỉ nhận giá trị dương",
      "Chỉ có thể thực hiện phép cộng với x",
      "x là thuộc tính ưu tiên so với các thuộc tính khác"
    ],
    ans: 0,
    hint: "Dấu + trong UML biểu thị phạm vi truy cập công khai (public).",
    exp: "Đáp án chính xác là: <b>Có thể truy cập x từ bên ngoài</b>. Tiền tố dấu cộng (<code>+</code>) trong biểu đồ lớp UML biểu thị phạm vi công khai (public), nghĩa là các lớp bên ngoài đều có thể truy cập thuộc tính <code>x</code>."
  },
  {
    id: "it3120_ch05_008",
    chapter: 5,
    topic: "Giản lược sơ đồ lớp lĩnh vực",
    source: "Thi thử 20241 · Câu 12",
    type: "mc",
    q: "Khi giản lược sơ đồ lớp trong mô hình hóa lĩnh vực thành phần nào trong các thành phần được liệt kê được ưu tiên giữ lại cuối cùng?",
    opts: [
      "Kiểu dữ liệu thuộc tính",
      "Mã định danh đối tượng",
      "Tên thuộc tính có giá trị nghiệp vụ",
      "Phương thức tạo và hủy đối tượng"
    ],
    ans: 3,
    hint: "Mô hình hóa lĩnh vực giữ lại các khái niệm/thuộc tính nghiệp vụ và loại bỏ các chi tiết lập trình.",
    exp: "Đáp án chính xác là: <b>Phương thức tạo và hủy đối tượng</b>. Phương thức tạo và hủy đối tượng thuộc mức cài đặt chi tiết trong pha thiết kế/lập trình, nên có mức ưu tiên giữ lại thấp nhất khi giản lược sơ đồ lớp ở mức mô hình hóa lĩnh vực."
  },
  {
    id: "it3120_ch05_009",
    chapter: 5,
    topic: "Nhận diện lớp lĩnh vực",
    source: "Thi thử 20242 · Câu 13",
    type: "ms",
    q: "Chọn các mục là tên lớp lĩnh vực",
    opts: [
      "Mã khách hàng",
      "Hóa đơn",
      "Mặt hàng",
      "Tên khách hàng"
    ],
    ans: [1, 2],
    hint: "Phân biệt giữa thực thể/khái niệm nghiệp vụ (lớp) và đặc tính mô tả thực thể đó (thuộc tính).",
    exp: "Đáp án chính xác gồm: <b>Hóa đơn</b> và <b>Mặt hàng</b>. Hóa đơn và Mặt hàng là các khái niệm/đối tượng nghiệp vụ có vòng đời và thuộc tính riêng nên là lớp lĩnh vực. Mã khách hàng và Tên khách hàng chỉ là thuộc tính của lớp Khách hàng."
  }
];
