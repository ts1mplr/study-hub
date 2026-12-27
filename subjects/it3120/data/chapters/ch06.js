window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.chapterQuestions = window.STUDY_HUB_IT3120_DATA.chapterQuestions || {};

window.STUDY_HUB_IT3120_DATA.chapterQuestions[6] = [
  {
    id: "it3120_ch06_001",
    chapter: 6,
    topic: "Sơ đồ tuần tự hệ thống (SSD)",
    source: "Tổng ôn 1 · Câu 12",
    type: "ms",
    q: "Trong SSD, những thông điệp nào được xử lý bởi hệ thống?",
    opts: [
      "Các thông điệp từ tác nhân đến hệ thống",
      "Thông điệp biểu diễn kết quả hệ thống trả về cho tác nhân",
      "Các thông điệp giữa các tác nhân",
      "Các thông điệp hệ thống tự gửi đến hệ thống"
    ],
    ans: [0, 3],
    hint: "Hệ thống chỉ xử lý các sự kiện/thông điệp đi vào đường sống (lifeline) của chính hệ thống.",
    exp: "Đáp án chính xác gồm: <b>Các thông điệp từ tác nhân đến hệ thống</b> và <b>Các thông điệp hệ thống tự gửi đến hệ thống</b>. Cả hai loại thông điệp này đều có đích đến là chính hệ thống nên hệ thống phải tiếp nhận và xử lý. Thông điệp trả về chỉ phản hồi kết quả cho tác nhân, còn thông điệp giữa các tác nhân nằm ngoài phạm vi xử lý của hệ thống."
  },
  {
    id: "it3120_ch06_002",
    chapter: 6,
    topic: "Thành phần của SSD",
    source: "Tổng ôn 2 · Câu 12",
    type: "ms",
    q: "Chọn các thành phần có trong SSD?",
    opts: [
      "Lớp giao diện",
      "Tác nhân",
      "Lớp điều khiển",
      "Hệ thống"
    ],
    ans: [1, 3],
    hint: "SSD coi hệ thống như một hộp đen, không tách thành lớp giao diện, điều khiển hay thực thể.",
    exp: "Đáp án chính xác gồm: <b>Tác nhân</b> và <b>Hệ thống</b>. Biểu đồ tuần tự hệ thống (SSD - System Sequence Diagram) biểu diễn góc nhìn hộp đen nên chỉ gồm các tác nhân (Actor) và đối tượng hệ thống (:System). Lớp giao diện và lớp điều khiển chỉ xuất hiện trong biểu đồ tuần tự thiết kế/phân tích hộp trắng."
  },
  {
    id: "it3120_ch06_003",
    chapter: 6,
    topic: "Phân loại sự kiện",
    source: "Thi thử 20221 · Câu 9",
    type: "mc",
    q: "Sự kiện Số lượng hàng trong kho đã giảm xuống dưới ngưỡng thuộc nhóm sự kiện nào?",
    opts: [
      "Sự kiện ngoại",
      "Sự kiện thời gian",
      "Sự kiện trạng thái",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 2,
    hint: "Sự kiện này phát sinh do thay đổi trạng thái dữ liệu bên trong hệ thống khi vượt qua một ngưỡng.",
    exp: "Đáp án chính xác là: <b>Sự kiện trạng thái</b>. Đây là sự kiện trạng thái (state event / internal event) xảy ra khi trạng thái bên trong hệ thống thỏa mãn một điều kiện ngưỡng nhất định, không phải yêu cầu trực tiếp từ tác nhân ngoài (sự kiện ngoại) hay mốc thời gian định kỳ (sự kiện thời gian)."
  },
  {
    id: "it3120_ch06_004",
    chapter: 6,
    topic: "Cú pháp thông điệp UML",
    source: "Thi thử 20221 · Câu 15",
    type: "mc",
    q: "Thành phần nào trong mô tả thông điệp được đặt trong cặp dấu []?",
    opts: [
      "Tên thông điệp",
      "Điều kiện bảo vệ",
      "Danh sách tham số",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 1,
    hint: "Ví dụ: *[i &lt; n] [condition] method(args). Thành phần nằm trong ngoặc vuông là gì?",
    exp: "Đáp án chính xác là: <b>Điều kiện bảo vệ</b>. Trong cú pháp thông điệp UML, điều kiện bảo vệ (guard condition) được đặt trong cặp dấu ngoặc vuông <code>[...]</code> để xác định khi nào thông điệp được phép gửi đi. Danh sách tham số đặt trong dấu ngoặc đơn <code>(...)</code>."
  },
  {
    id: "it3120_ch06_005",
    chapter: 6,
    topic: "Biểu đồ tuần tự (Sequence Diagram)",
    source: "Thi thử 20221 · Câu 16",
    type: "mc",
    q: "Chọn nhận xét phù hợp nhất với biểu đồ tuần tự được cung cấp",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 280 155\" width=\"100%\" style=\"max-width:280px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"it3120s16\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\"><path d=\"M0,0 L8,4.5 L0,9\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/></marker></defs><rect x=\"25\" y=\"14\" width=\"75\" height=\"32\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"62.5\" y=\"35\" text-anchor=\"middle\" font-size=\"13.5\" fill=\"var(--ink)\">c: C</text><line x1=\"62.5\" y1=\"46\" x2=\"62.5\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><rect x=\"180\" y=\"14\" width=\"75\" height=\"32\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"217.5\" y=\"35\" text-anchor=\"middle\" font-size=\"13.5\" fill=\"var(--ink)\">d: D</text><line x1=\"217.5\" y1=\"46\" x2=\"217.5\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><rect x=\"212\" y=\"65\" width=\"11\" height=\"42\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><line x1=\"62.5\" y1=\"76\" x2=\"211\" y2=\"76\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120s16)\"/><text x=\"137\" y=\"68\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">M ()</text></svg>"
    },
    opts: [
      "Đối tượng d gửi thông điệp M cho đối tượng C",
      "Đối tượng c có trách nhiệm thực hiện thông điệp M",
      "Đối tượng d có trách nhiệm thực hiện thông điệp M",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 2,
    hint: "Đọc chiều mũi tên: thông điệp xuất phát từ đối tượng nào và kết thúc ở thanh kích hoạt của đối tượng nào?",
    exp: "Đáp án chính xác là: <b>Đối tượng d có trách nhiệm thực hiện thông điệp M</b>. Mũi tên <code>M ()</code> đi từ đường sống của <code>c: C</code> tới thanh kích hoạt (activation bar) trên đường sống của <code>d: D</code>, do đó <code>c</code> là đối tượng gửi và <code>d</code> là đối tượng nhận có trách nhiệm thực hiện thông điệp <code>M</code>."
  },
  {
    id: "it3120_ch06_006",
    chapter: 6,
    topic: "Thứ tự hoàn thành thông điệp đồng bộ",
    source: "Thi thử 20221 · Câu 17",
    type: "mc",
    q: "Hãy cho biết thứ tự kết thúc thực hiện các thông điệp theo sơ đồ sau:",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 340 185\" width=\"100%\" style=\"max-width:340px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"it3120s17\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\"><path d=\"M0,0 L8,4.5 L0,9 Z\" fill=\"var(--ink)\"/></marker></defs><rect x=\"20\" y=\"12\" width=\"68\" height=\"30\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"54\" y=\"32\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">c: C</text><line x1=\"54\" y1=\"42\" x2=\"54\" y2=\"174\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><rect x=\"136\" y=\"12\" width=\"68\" height=\"30\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"170\" y=\"32\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">d: D</text><line x1=\"170\" y1=\"42\" x2=\"170\" y2=\"174\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><rect x=\"252\" y=\"12\" width=\"68\" height=\"30\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"286\" y=\"32\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">d: D</text><line x1=\"286\" y1=\"42\" x2=\"286\" y2=\"174\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><rect x=\"164\" y=\"58\" width=\"12\" height=\"52\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><rect x=\"280\" y=\"76\" width=\"12\" height=\"30\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><rect x=\"280\" y=\"124\" width=\"12\" height=\"36\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/><line x1=\"54\" y1=\"66\" x2=\"163\" y2=\"66\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120s17)\"/><text x=\"109\" y=\"59\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"var(--ink)\">M1()</text><line x1=\"176\" y1=\"86\" x2=\"279\" y2=\"86\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120s17)\"/><text x=\"228\" y=\"79\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"var(--ink)\">M2()</text><line x1=\"54\" y1=\"136\" x2=\"279\" y2=\"136\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120s17)\"/><text x=\"130\" y=\"129\" text-anchor=\"middle\" font-size=\"12.5\" fill=\"var(--ink)\">M3()</text></svg>"
    },
    opts: [
      "M1, M2, M3",
      "M1, M3, M2",
      "M3, M2, M1",
      "M2, M1, M3"
    ],
    ans: 3,
    hint: "Trong lời gọi lồng nhau (đồng bộ), thông điệp được gọi sau bên trong phải hoàn thành trước khi thông điệp gọi nó kết thúc.",
    exp: "Đáp án chính xác là: <b>M2, M1, M3</b>. Thông điệp đồng bộ <code>M1()</code> kích hoạt <code>d: D</code> ở giữa, và trong lúc thực hiện <code>M1()</code> nó gọi đồng bộ <code>M2()</code> sang <code>d: D</code> bên phải. Do đó <code>M2()</code> phải kết thúc trước rồi <code>M1()</code> mới kết thúc được; sau đó <code>c: C</code> mới gửi và kết thúc <code>M3()</code>."
  },
  {
    id: "it3120_ch06_007",
    chapter: 6,
    topic: "Thông điệp tìm thấy (Found Message)",
    source: "Thi thử 20232 · Câu 3",
    type: "mc",
    q: "Hãy chọn nhận xét đúng về sơ đồ sau:",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 280 120\" width=\"100%\" style=\"max-width:280px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"it3120s233\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\"><path d=\"M0,0 L8,4.5 L0,9\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/></marker></defs><rect x=\"155\" y=\"12\" width=\"95\" height=\"36\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"202.5\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">b:Class</text><line x1=\"202.5\" y1=\"48\" x2=\"202.5\" y2=\"108\" stroke=\"var(--ink)\" stroke-width=\"1.3\" stroke-dasharray=\"5,4\"/><circle cx=\"48\" cy=\"78\" r=\"9\" fill=\"var(--ink)\"/><line x1=\"57\" y1=\"78\" x2=\"201\" y2=\"78\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120s233)\"/><text x=\"128\" y=\"69\" text-anchor=\"middle\" font-size=\"13\" fill=\"var(--ink)\">doSomething()</text></svg>"
    },
    opts: [
      "Không xác định được đối tượng tiếp nhận thông điệp",
      "Không xác định được đối tượng gửi thông điệp",
      "Sơ đồ không tương thích với quy chuẩn UML",
      "Tất cả các phương án còn lại đều sai"
    ],
    ans: 1,
    hint: "Hình tròn đen đặc ở gốc mũi tên là ký hiệu của Found Message trong UML 2.x.",
    exp: "Đáp án chính xác là: <b>Không xác định được đối tượng gửi thông điệp</b>. Đây là cú pháp hợp lệ của thông điệp tìm thấy (found message) trong UML 2.x, dùng khi thông điệp đến từ bên ngoài phạm vi mô hình hóa hoặc không rõ đối tượng gửi, trong khi đối tượng tiếp nhận đã xác định rõ là <code>b:Class</code>."
  },
  {
    id: "it3120_ch06_008",
    chapter: 6,
    topic: "Biểu đồ máy trạng thái",
    source: "Thi thử 20232 · Câu 4",
    type: "mc",
    q: "Theo sơ đồ máy trạng thái:<br>Ở thời điểm bắt đầu, đối tượng có trạng thái nào:",
    visual: {
      kind: "html",
      html: "<svg viewBox=\"0 0 320 180\" width=\"100%\" style=\"max-width:320px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:8px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"it3120sm\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\"><path d=\"M0,0 L8,4.5 L0,9 Z\" fill=\"var(--ink)\"/></marker></defs><rect x=\"130\" y=\"14\" width=\"58\" height=\"34\" rx=\"8\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"159\" y=\"36\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">A</text><rect x=\"130\" y=\"74\" width=\"58\" height=\"34\" rx=\"8\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"159\" y=\"96\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">B</text><rect x=\"130\" y=\"134\" width=\"58\" height=\"34\" rx=\"8\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"159\" y=\"156\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">C</text><circle cx=\"38\" cy=\"91\" r=\"10\" fill=\"var(--ink)\"/><line x1=\"48\" y1=\"91\" x2=\"128\" y2=\"91\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120sm)\"/><line x1=\"159\" y1=\"74\" x2=\"159\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120sm)\"/><text x=\"115\" y=\"63\" font-size=\"12.5\" fill=\"var(--ink)\">ev1</text><line x1=\"159\" y1=\"108\" x2=\"159\" y2=\"132\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120sm)\"/><text x=\"115\" y=\"124\" font-size=\"12.5\" fill=\"var(--ink)\">ev2</text><path d=\"M188,151 Q224,121 189,93\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120sm)\"/><text x=\"216\" y=\"124\" font-size=\"12.5\" fill=\"var(--ink)\">ev3</text><circle cx=\"282\" cy=\"91\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"282\" cy=\"91\" r=\"8\" fill=\"var(--ink)\"/><line x1=\"188\" y1=\"31\" x2=\"269\" y2=\"83\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#it3120sm)\"/></svg>"
    },
    opts: [
      "A",
      "B",
      "C",
      "Cả ba trạng thái A, B, C đều sai"
    ],
    ans: 1,
    hint: "Theo dõi mũi tên xuất phát từ nút bắt đầu (hình tròn đen đặc).",
    exp: "Đáp án chính xác là: <b>B</b>. Trong biểu đồ máy trạng thái, nút khởi đầu (initial pseudostate — hình tròn đen đặc) có mũi tên chuyển trực tiếp đến trạng thái B, nên đối tượng bắt đầu ở trạng thái B."
  },
  {
    id: "it3120_ch06_009",
    chapter: 6,
    topic: "Phân loại biểu đồ UML",
    source: "Thi thử 20241 · Câu 1",
    type: "mc",
    q: "Loại sơ đồ nào thuộc nhóm hành vi?",
    opts: [
      "Sơ đồ triển khai",
      "Sơ đồ lớp",
      "Sơ đồ đối tượng",
      "Sơ đồ tuần tự"
    ],
    ans: 3,
    hint: "Trong UML, triển khai/lớp/đối tượng thuộc nhóm cấu trúc; sơ đồ tương tác thuộc nhóm hành vi.",
    exp: "Đáp án chính xác là: <b>Sơ đồ tuần tự</b>. Sơ đồ tuần tự (Sequence Diagram) thuộc nhóm sơ đồ tương tác / hành vi (Behavioral Diagrams). Sơ đồ lớp, đối tượng và triển khai đều thuộc nhóm cấu trúc (Structural Diagrams)."
  },
  {
    id: "it3120_ch06_010",
    chapter: 6,
    topic: "Thành phần của SSD",
    source: "Thi thử 20241 · Câu 6",
    type: "ms",
    q: "Những thành phần nào có trong SSD? (chọn tất cả)",
    opts: [
      "Hệ thống",
      "CSDL",
      "Tác Nhân",
      "Giao diện"
    ],
    ans: [0, 2],
    hint: "Biểu đồ tuần tự hệ thống (SSD) xem hệ thống như hộp đen.",
    exp: "Đáp án chính xác gồm: <b>Hệ thống</b> và <b>Tác Nhân</b>. SSD chỉ mô tả tương tác giữa các tác nhân bên ngoài và hệ thống như một hộp đen duy nhất, không đi vào các thành phần nội bộ như CSDL hay lớp giao diện."
  },
  {
    id: "it3120_ch06_011",
    chapter: 6,
    topic: "Đường sống (Lifeline)",
    source: "Thi thử 20241 · Câu 7",
    type: "mc",
    q: "Trong sơ đồ tuần tự đường kẻ đứt nét thẳng đứng gắn với đối tượng biểu diễn thông tin gì?",
    opts: [
      "Trục thời gian, thời gian sống",
      "Trang trí cho đẹp, không có chức năng gì",
      "Liên kết với hệ thống",
      "Liên kết với các đối tượng khác"
    ],
    ans: 0,
    hint: "Trong Sequence Diagram, chiều thời gian đi từ trên xuống dưới dọc theo đường nét đứt.",
    exp: "Đáp án chính xác là: <b>Trục thời gian, thời gian sống</b>. Đường đứt nét thẳng đứng phía dưới mỗi đối tượng được gọi là lifeline (đường sống), biểu diễn sự tồn tại của đối tượng theo trục thời gian từ trên xuống dưới."
  },
  {
    id: "it3120_ch06_012",
    chapter: 6,
    topic: "Đối tượng gửi thông điệp",
    source: "Thi thử 20241 · Câu 14",
    type: "ms",
    q: "Chọn các nhận xét đúng về đối tượng gửi thông điệp? (chọn tất cả)",
    opts: [
      "Chỉ có thể là tác nhân",
      "Không bắt buộc",
      "Được gắn với gốc mũi tên",
      "Được gắn với ngọn mũi tên"
    ],
    ans: [1, 2],
    hint: "Liên hệ với thông điệp tìm thấy (found message) và hướng mũi tên gửi thông điệp.",
    exp: "Đáp án chính xác gồm: <b>Không bắt buộc</b> và <b>Được gắn với gốc mũi tên</b>. Đối tượng gửi nằm ở gốc mũi tên (đối tượng nhận ở ngọn mũi tên); có thể là bất kỳ đối tượng nào chứ không chỉ tác nhân, và không bắt buộc phải xác định rõ (trường hợp thông điệp tìm thấy - found message)."
  },
  {
    id: "it3120_ch06_013",
    chapter: 6,
    topic: "Phân loại thông điệp tương tác",
    source: "Thi thử 20242 · Câu 14",
    type: "mc",
    q: "Trong các sơ đồ tương tác thông điệp thuộc phân loại nào không yêu cầu đối tượng tiếp nhận thực hiện 1 công việc?",
    opts: [
      "Thông điệp tìm thấy",
      "Thông điệp không đồng bộ",
      "Thông điệp đồng bộ",
      "Thông điệp trả về"
    ],
    ans: 3,
    hint: "Thông điệp nào chỉ mang kết quả và trao lại quyền điều khiển cho bên đã gọi?",
    exp: "Đáp án chính xác là: <b>Thông điệp trả về</b>. Thông điệp trả về (reply/return message) chỉ trả kết quả và luồng điều khiển về cho đối tượng đã gửi yêu cầu trước đó, không yêu cầu bên nhận thực hiện thêm một công việc mới."
  },
  {
    id: "it3120_ch06_014",
    chapter: 6,
    topic: "Sơ đồ giao tiếp (Communication Diagram)",
    source: "Thi thử 20242 · Câu 15",
    type: "mc",
    q: "Trên sơ đồ giao tiếp, thứ tự gửi thông điệp được xác định theo thành phần nào?",
    opts: [
      "Số thứ tự thông điệp",
      "Tên thông điệp",
      "Đối tượng nhận thông điệp",
      "Tác nhân"
    ],
    ans: 0,
    hint: "Sơ đồ giao tiếp không có trục thời gian thẳng đứng như sơ đồ tuần tự.",
    exp: "Đáp án chính xác là: <b>Số thứ tự thông điệp</b>. Do sơ đồ giao tiếp (Communication Diagram) nhấn mạnh cấu trúc liên kết giữa các đối tượng thay vì trục thời gian, thứ tự gửi thông điệp được xác định bằng số thứ tự phân cấp (ví dụ: <code>1</code>, <code>1.1</code>, <code>1.2</code>, <code>2</code>)."
  },
  {
    id: "it3120_ch06_015",
    chapter: 6,
    topic: "Sự kiện nội và sự kiện ngoại",
    source: "Thi thử 20242 · Câu 18",
    type: "mc",
    q: "Trong ngữ cảnh 1 hệ thống quản lý bán hàng sự kiện nào là sự kiện nội?",
    opts: [
      "Khách hàng yêu cầu trả hàng.",
      "Số lượng sản phẩm trong kho của 1 mặt hàng bán chạy đã sắp hết.",
      "Khách hàng yêu cầu thanh toán.",
      "Khách hàng muốn làm thẻ hội viên."
    ],
    ans: 1,
    hint: "Sự kiện nội (trạng thái/thời gian) phát sinh từ bên trong hệ thống, không do yêu cầu trực tiếp từ tác nhân ngoài.",
    exp: "Đáp án chính xác là: <b>Số lượng sản phẩm trong kho của 1 mặt hàng bán chạy đã sắp hết.</b> Đây là sự kiện nội (sự kiện trạng thái) phát sinh khi dữ liệu tồn kho bên trong hệ thống giảm xuống dưới ngưỡng. Ba tình huống còn lại đều do khách hàng (tác nhân ngoài) khởi phát."
  }
];
