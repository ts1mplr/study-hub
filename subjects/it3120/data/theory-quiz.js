window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};

window.STUDY_HUB_IT3120_DATA.theoryQuiz = [
  // Ch.1 (4)
  {
    id: "it3120_tq01_001", chapter: 1, topic: "Tư duy hệ thống",
    source: "Ôn tập khái niệm Ch.1 · Slide L01 IT3120", type: "mc",
    q: "Theo tư duy hệ thống trong bài giảng L01, một hệ thống được hiểu đầy đủ nhất là gì?",
    opts: [
      "Tập hợp các thành phần phần mềm rời rạc được cài đặt trên máy chủ",
      "Sự kết hợp giữa các phần tử, mối quan hệ tương tác và mục đích chung",
      "Chỉ riêng cơ sở dữ liệu và giao diện người dùng của doanh nghiệp",
      "Một sơ đồ kỹ thuật vẽ đầy đủ mọi chi tiết của thế giới thực"
    ],
    ans: 1,
    hint: "Nhớ công thức Elements + Relationships + Purpose.",
    exp: "Tư duy hệ thống định nghĩa hệ thống là <b>Sự kết hợp giữa các phần tử, mối quan hệ tương tác và mục đích chung</b>."
  },
  {
    id: "it3120_tq01_002", chapter: 1, topic: "Mô hình 4+1",
    source: "Ôn tập khái niệm Ch.1 · Slide L01 IT3120", type: "mc",
    q: "Trong mô hình kiến trúc 4+1 của Philippe Kruchten, góc nhìn trung tâm đóng vai trò dẫn dắt và xác minh bốn góc nhìn còn lại là gì?",
    opts: [
      "Góc nhìn triển khai vật lý",
      "Góc nhìn logic",
      "Góc nhìn kịch bản ca sử dụng",
      "Góc nhìn tiến trình đồng thời"
    ],
    ans: 2,
    hint: "Đây chính là thành phần +1 trong tên gọi 4+1.",
    exp: "Góc nhìn trung tâm trong mô hình 4+1 là <b>Góc nhìn kịch bản ca sử dụng</b>."
  },
  {
    id: "it3120_tq01_003", chapter: 1, topic: "Nguyên lý mô hình hóa",
    source: "Ôn tập khái niệm Ch.1 · Slide L01 IT3120", type: "ms",
    q: "Chọn TẤT CẢ các phương pháp lịch sử đã được hợp nhất để tạo thành ngôn ngữ UML:",
    opts: [
      "OOD của Grady Booch",
      "OOSE của Ivar Jacobson",
      "OMT của Jim Rumbaugh",
      "BPMN của BPMI"
    ],
    ans: [0, 1, 2],
    hint: "Có 3 phương pháp hướng đối tượng hợp nhất tại Rational Software thập niên 1990.",
    exp: "Ba phương pháp hợp nhất thành UML là <b>OOD của Grady Booch</b>, <b>OOSE của Ivar Jacobson</b> và <b>OMT của Jim Rumbaugh</b>."
  },
  {
    id: "it3120_tq01_004", chapter: 1, topic: "SDLC &amp; RUP",
    source: "Ôn tập khái niệm Ch.1 · Slide L01 IT3120", type: "mc",
    q: "Phát biểu nào sau đây phản ánh đúng mối quan hệ giữa mô hình và thực tế trong mô hình hóa hệ thống?",
    opts: [
      "Mỗi hệ thống chỉ tồn tại duy nhất một mô hình đúng",
      "Mô hình tốt là mô hình sao chép lại toàn bộ thế giới thực",
      "Mô hình luôn là sự trừu tượng hóa có chủ đích và khác với thực tế",
      "UML chỉ dùng cho giai đoạn lập trình và không dùng khi phân tích"
    ],
    ans: 2,
    hint: "Nhớ nguyên lý Abstraction và nhận định Model ≠ Reality.",
    exp: "Nguyên lý cốt lõi khẳng định <b>Mô hình luôn là sự trừu tượng hóa có chủ đích và khác với thực tế</b>."
  },

  // Ch.2 (4)
  {
    id: "it3120_tq02_001", chapter: 2, topic: "Biên hệ thống",
    source: "Ôn tập khái niệm Ch.2 · Slide L02 IT3120", type: "mc",
    q: "Khái niệm nào chỉ những gì mà dự án hoặc hệ thống cam kết sẽ thực hiện trong một phiên bản cụ thể?",
    opts: [
      "System Scope",
      "System Context",
      "System Boundary",
      "External Ecosystem"
    ],
    ans: 0,
    hint: "Phân loại thành In Scope, Out of Scope và Future Scope.",
    exp: "<b>System Scope</b> cụ thể hóa những gì dự án cam kết thực hiện trong phạm vi xác định."
  },
  {
    id: "it3120_tq02_002", chapter: 2, topic: "Khung DVF",
    source: "Ôn tập khái niệm Ch.2 · Slide L02 IT3120", type: "mc",
    q: "Chuỗi lập luận đúng trong phân tích Desirability trước khi đề xuất giải pháp phần mềm là gì?",
    opts: [
      "Solution rồi mới tìm Problem",
      "Problem sang Need sang Value sang Opportunity sang Solution",
      "Mobile App sang Opportunity sang Business Goal",
      "Technology sang Feasibility sang Problem"
    ],
    ans: 1,
    hint: "Tránh nhảy thẳng từ vấn đề quan sát được sang xây dựng ứng dụng.",
    exp: "Chuỗi lập luận đúng là <b>Problem sang Need sang Value sang Opportunity sang Solution</b>."
  },
  {
    id: "it3120_tq02_003", chapter: 2, topic: "Khả thi TELOS",
    source: "Ôn tập khái niệm Ch.2 · Slide L02 IT3120", type: "mc",
    q: "Trong khung đánh giá khả thi TELOS, chữ cái O đại diện cho khía cạnh nào?",
    opts: [
      "Objective",
      "Optimization",
      "Operational",
      "Outsourcing"
    ],
    ans: 2,
    hint: "Hỏi rằng hệ thống có thực sự vận hành được trong quy trình hằng ngày không.",
    exp: "Trong TELOS, chữ O đại diện cho <b>Operational</b>."
  },
  {
    id: "it3120_tq02_004", chapter: 2, topic: "Khả thi kinh tế",
    source: "Ôn tập khái niệm Ch.2 · Slide L02 IT3120", type: "mc",
    q: "Một dự án có tổng giá trị hiện tại của dòng lợi ích là 1.500 triệu đồng và tổng giá trị hiện tại của chi phí là 1.000 triệu đồng. Giá trị ROI của dự án bằng bao nhiêu?",
    opts: [
      "33.3%",
      "150%",
      "500%",
      "50%"
    ],
    ans: 3,
    hint: "Áp dụng công thức ROI = Lợi ích ròng chia cho Chi phí nhân 100%.",
    exp: "Ta có ROI = (1500 − 1000) / 1000 × 100% = <b>50%</b>."
  },

  // Ch.3 (4)
  {
    id: "it3120_tq03_001", chapter: 3, topic: "Mô hình hóa nghiệp vụ",
    source: "Ôn tập khái niệm Ch.3 · Slide L03 IT3120", type: "mc",
    q: "Khái niệm nào có mức độ ổn định cao nhất và trả lời câu hỏi doanh nghiệp có thể làm gì để tạo ra giá trị?",
    opts: [
      "Business Capability",
      "Business Process",
      "Business Function",
      "System Screen"
    ],
    ans: 0,
    hint: "Nó ít thay đổi trừ khi mô hình kinh doanh chuyển dịch.",
    exp: "<b>Business Capability</b> có độ ổn định cao nhất và mô tả tổ chức có thể làm gì."
  },
  {
    id: "it3120_tq03_002", chapter: 3, topic: "Yêu cầu BABOK",
    source: "Ôn tập khái niệm Ch.3 · Slide L03 IT3120", type: "ms",
    q: "Chọn TẤT CẢ các nhóm yêu cầu thuộc hệ thống phân cấp chuẩn BABOK 3.0:",
    opts: [
      "Yêu cầu kinh doanh",
      "Yêu cầu của bên liên quan",
      "Yêu cầu về giải pháp",
      "Yêu cầu thiết kế giao diện vật lý"
    ],
    ans: [0, 1, 2],
    hint: "Nhóm thứ tư còn lại trong BABOK 3.0 là yêu cầu chuyển đổi.",
    exp: "Ba nhóm đúng trong BABOK 3.0 gồm <b>Yêu cầu kinh doanh</b>, <b>Yêu cầu của bên liên quan</b> và <b>Yêu cầu về giải pháp</b>."
  },
  {
    id: "it3120_tq03_003", chapter: 3, topic: "Quy tắc 1-10-100",
    source: "Ôn tập khái niệm Ch.3 · Slide L03 IT3120", type: "mc",
    q: "Ý nghĩa cốt lõi của quy tắc 1–10–100 trong phân tích yêu cầu là gì?",
    opts: [
      "Mỗi dự án chỉ nên có tối đa 100 yêu cầu chức năng",
      "Lỗi yêu cầu phát hiện càng muộn thì chi phí sửa chữa càng tăng mạnh",
      "Mọi yêu cầu phải được duyệt trong vòng 10 ngày làm việc",
      "1% yêu cầu quyết định 100% doanh thu của phần mềm"
    ],
    ans: 1,
    hint: "So sánh chi phí sửa ở pha phân tích là 1 USD và sau bàn giao lên tới 200 USD.",
    exp: "Quy tắc 1–10–100 nhấn mạnh <b>Lỗi yêu cầu phát hiện càng muộn thì chi phí sửa chữa càng tăng mạnh</b>."
  },
  {
    id: "it3120_tq03_004", chapter: 3, topic: "BPMN 2.0",
    source: "Ôn tập khái niệm Ch.3 · Slide L03 IT3120", type: "mc",
    q: "Trong sơ đồ BPMN 2.0, loại kết nối nào được dùng để thể hiện sự trao đổi thông điệp giữa hai Pool khác nhau?",
    opts: [
      "Sequence Flow",
      "Association",
      "Message Flow",
      "Data Object"
    ],
    ans: 2,
    hint: "Sequence Flow chỉ đi bên trong cùng một Pool.",
    exp: "Giữa hai Pool khác nhau trong BPMN phải dùng <b>Message Flow</b>."
  },

  // Ch.4 (4)
  {
    id: "it3120_tq04_001", chapter: 4, topic: "AS-IS và TO-BE",
    source: "Ôn tập khái niệm Ch.4 · Slide L04 IT3120", type: "mc",
    q: "Tại sao trong mô hình hóa chức năng không nên bỏ qua bước phân tích Pain Points và Gaps giữa AS-IS và TO-BE?",
    opts: [
      "Để tạo ra nhiều biểu đồ hơn trong tài liệu",
      "Vì không có sơ đồ AS-IS thì không thể lập trình được",
      "Để tránh việc chỉ số hóa lại quy trình cũ kém hiệu quả",
      "Để tăng số lượng tác nhân bên ngoài hệ thống"
    ],
    ans: 2,
    hint: "TO-BE phải giải quyết nguyên nhân gốc rễ, không chỉ gắn máy tính vào quy trình cũ.",
    exp: "Đáp án chính xác là: <b>Để tránh việc chỉ số hóa lại quy trình cũ kém hiệu quả</b>. Việc phân tích Pain Points và Gaps trên mô hình hiện trạng (AS-IS) giúp phát hiện nút thắt, thao tác trùng lặp và nguyên nhân gốc rễ trước khi thiết kế mô hình tương lai (TO-BE), đảm bảo hệ thống mới thực sự cải tiến quy trình chứ không chỉ tự động hóa các sai sót cũ."
  },
  {
    id: "it3120_tq04_002", chapter: 4, topic: "Quan hệ Use Case",
    source: "Ôn tập khái niệm Ch.4 · Slide L04 IT3120", type: "mc",
    q: "Phát biểu nào mô tả đúng quan hệ &lt;&lt;extend&gt;&gt; trong sơ đồ Use Case UML 2.x?",
    opts: [
      "Hành vi tùy chọn và mũi tên nét đứt trỏ từ Use Case mở rộng về Use Case cơ sở",
      "Hành vi bắt buộc và mũi tên nét đứt trỏ từ Use Case cơ sở sang Use Case được gọi",
      "Mối quan hệ kế thừa giữa hai tác nhân khác cấp",
      "Đường thẳng liền nối hai Use Case không có hướng"
    ],
    ans: 0,
    hint: "Ngược hoàn toàn về tính bắt buộc và chiều mũi tên so với &lt;&lt;include&gt;&gt;.",
    exp: "Quan hệ &lt;&lt;extend&gt;&gt; là <b>Hành vi tùy chọn và mũi tên nét đứt trỏ từ Use Case mở rộng về Use Case cơ sở</b>."
  },
  {
    id: "it3120_tq04_003", chapter: 4, topic: "BUC và SUC",
    source: "Ôn tập khái niệm Ch.4 · Slide L04 IT3120", type: "mc",
    q: "Thành phần chiếm hơn 75% công sức khi xây dựng một mô hình Use Case chất lượng là gì?",
    opts: [
      "Chọn màu sắc và bố cục hình elip trên sơ đồ",
      "Vẽ biên hệ thống hình chữ nhật",
      "Phân loại nút bấm và thực đơn trên màn hình",
      "Viết mô tả văn bản chi tiết các luồng sự kiện"
    ],
    ans: 3,
    hint: "Sơ đồ chỉ là mục lục trực quan; giá trị nằm ở đặc tả Basic, Alternative và Exception Flow.",
    exp: "Hơn 75% nỗ lực mô hình Use Case là <b>Viết mô tả văn bản chi tiết các luồng sự kiện</b>."
  },
  {
    id: "it3120_tq04_004", chapter: 4, topic: "Activity Diagram",
    source: "Ôn tập khái niệm Ch.4 · Slide L04 IT3120", type: "mc",
    q: "Trong Activity Diagram, cặp thanh đồng bộ Fork và Join dùng để biểu diễn điều gì?",
    opts: [
      "Rẽ nhánh lựa chọn duy nhất một hướng theo điều kiện",
      "Mở và đóng các luồng hoạt động chạy song song",
      "Gán tên tác nhân chịu trách nhiệm cho từng cột",
      "Đánh dấu sự kiện thời gian vào cuối tháng"
    ],
    ans: 1,
    hint: "Decision và Merge mới dùng cho rẽ nhánh điều kiện.",
    exp: "Thanh Fork và Join dùng để <b>Mở và đóng các luồng hoạt động chạy song song</b>."
  },

  // Ch.5 (4)
  {
    id: "it3120_tq05_001", chapter: 5, topic: "Domain Modeling",
    source: "Ôn tập khái niệm Ch.5 · Slide L05 IT3120", type: "mc",
    q: "Trong quy trình xây dựng Domain Model, kỹ thuật CRC Cards chủ yếu được dùng để làm gì?",
    opts: [
      "Xác định khóa ngoại và chỉ mục trong cơ sở dữ liệu",
      "Kiểm tra và phân công trách nhiệm cùng các lớp cộng tác",
      "Vẽ giao diện màn hình cho người dùng cuối",
      "Ước lượng chi phí đầu tư và thời gian hoàn vốn"
    ],
    ans: 1,
    hint: "Ba chữ viết tắt lần lượt là Class, Responsibility và Collaboration.",
    exp: "Kỹ thuật CRC Cards dùng để <b>Kiểm tra và phân công trách nhiệm cùng các lớp cộng tác</b>."
  },
  {
    id: "it3120_tq05_002", chapter: 5, topic: "Quan hệ Class Diagram",
    source: "Ôn tập khái niệm Ch.5 · Slide L05 IT3120", type: "mc",
    q: "Quan hệ giữa Appointment và AppointmentItem khi hủy Appointment thì mọi AppointmentItem cũng bị hủy theo thuộc loại quan hệ nào?",
    opts: [
      "Generalization",
      "Dependency",
      "Composition",
      "Aggregation"
    ],
    ans: 2,
    hint: "Quan hệ Whole–Part mạnh có hình thoi đặc ở phía Whole.",
    exp: "Khi vòng đời của Part phụ thuộc chặt vào Whole thì đó là <b>Composition</b>."
  },
  {
    id: "it3120_tq05_003", chapter: 5, topic: "Analysis vs Design Class",
    source: "Ôn tập khái niệm Ch.5 · Slide L05 IT3120", type: "mc",
    q: "Sự xuất hiện của lớp DatabaseConnection hoặc LoginController trong Domain Model là dấu hiệu của sai lầm nào?",
    opts: [
      "Chưa vẽ đủ quan hệ kế thừa giữa các thực thể",
      "Thiếu thuộc tính khóa chính trên sơ đồ ERD",
      "Áp dụng dư thừa bội số nhiều sang nhiều",
      "Đi từ giai đoạn phân tích sang thiết kế kỹ thuật quá sớm"
    ],
    ans: 3,
    hint: "Domain Model chỉ mô tả khái niệm nghiệp vụ độc lập công nghệ.",
    exp: "Đưa lớp kỹ thuật vào Domain Model là dấu hiệu <b>Đi từ giai đoạn phân tích sang thiết kế kỹ thuật quá sớm</b>."
  },
  {
    id: "it3120_tq05_004", chapter: 5, topic: "Package Diagram",
    source: "Ôn tập khái niệm Ch.5 · Slide L05 IT3120", type: "mc",
    q: "Trong Package Diagram, khuôn mẫu phụ thuộc nào có tính lan truyền và đưa phần tử của gói đích vào namespace của gói nguồn?",
    opts: [
      "&lt;&lt;import&gt;&gt;",
      "&lt;&lt;access&gt;&gt;",
      "&lt;&lt;extend&gt;&gt;",
      "&lt;&lt;include&gt;&gt;"
    ],
    ans: 0,
    hint: "Khuôn mẫu còn lại &lt;&lt;access&gt;&gt; giữ cho namespace của gói nguồn sạch sẽ.",
    exp: "Khuôn mẫu có tính lan truyền vào namespace là <b>&lt;&lt;import&gt;&gt;</b>."
  },

  // Ch.6 (4)
  {
    id: "it3120_tq06_001", chapter: 6, topic: "Sequence vs SSD",
    source: "Ôn tập khái niệm Ch.6 · Slide L06 IT3120", type: "mc",
    q: "Điểm khác biệt chính giữa System Sequence Diagram và Object Sequence Diagram là gì?",
    opts: [
      "SSD dùng mũi tên nét đứt cho mọi lời gọi đồng bộ",
      "SSD xem toàn bộ hệ thống như một hộp đen duy nhất",
      "SSD chỉ dùng cho hệ thống nhúng và thời gian thực",
      "Object Sequence Diagram không biểu diễn thứ tự thời gian"
    ],
    ans: 1,
    hint: "SSD chỉ thể hiện tương tác giữa Actor và một đường sống đại diện cho cả hệ thống.",
    exp: "Khác với Sequence Diagram mức thiết kế, <b>SSD xem toàn bộ hệ thống như một hộp đen duy nhất</b>."
  },
  {
    id: "it3120_tq06_002", chapter: 6, topic: "Communication Diagram",
    source: "Ôn tập khái niệm Ch.6 · Slide L06 IT3120", type: "mc",
    q: "Communication Diagram biểu diễn thứ tự thực thi của các thông điệp bằng cách nào?",
    opts: [
      "Xếp từ trên xuống dưới theo trục thời gian thẳng đứng",
      "Sử dụng khung alt, opt và loop bao quanh lifelines",
      "Đánh số phân cấp dạng Dewey như 1, 1.1, 1.2, 2 trên liên kết",
      "Đo khoảng cách theo thước đo thời gian Timing Ruler"
    ],
    ans: 2,
    hint: "Sơ đồ này tập trung vào mạng lưới cộng tác thay vì trục thời gian dọc.",
    exp: "Communication Diagram thể hiện thứ tự thông qua <b>Đánh số phân cấp dạng Dewey như 1, 1.1, 1.2, 2 trên liên kết</b>."
  },
  {
    id: "it3120_tq06_003", chapter: 6, topic: "State Machine",
    source: "Ôn tập khái niệm Ch.6 · Slide L06 IT3120", type: "mc",
    q: "Trong Sơ đồ Máy trạng thái UML, thành phần nào quyết định điều kiện bổ sung phải thỏa mãn thì chuyển đổi mới diễn ra khi có sự kiện?",
    opts: [
      "Final State",
      "Swimlane",
      "Artifact",
      "Guard Condition"
    ],
    ans: 3,
    hint: "Thành phần này luôn được đặt trong dấu ngoặc vuông ngay sau tên sự kiện.",
    exp: "Điều kiện kiểm tra trước khi chuyển trạng thái là <b>Guard Condition</b>."
  },
  {
    id: "it3120_tq06_004", chapter: 6, topic: "Ánh xạ sang Method",
    source: "Ôn tập khái niệm Ch.6 · Slide L06 IT3120", type: "mc",
    q: "Khi chuyển từ Sequence Diagram sang thiết kế chi tiết lớp, nếu đối tượng A gửi thông điệp checkAvailability tới đối tượng B thì phương thức checkAvailability cần đặt ở lớp nào?",
    opts: [
      "Lớp của đối tượng B",
      "Lớp của đối tượng A",
      "Cả lớp của A và lớp của B",
      "Một bảng cơ sở dữ liệu trung gian"
    ],
    ans: 0,
    hint: "Bên nhận thông điệp là đối tượng chịu trách nhiệm thực hiện hành động đó.",
    exp: "Phương thức cần được đặt ở <b>Lớp của đối tượng B</b>."
  },

  // Ch.7 (4)
  {
    id: "it3120_tq07_001", chapter: 7, topic: "Cohesion và Coupling",
    source: "Ôn tập khái niệm Ch.7 · Slide L07 IT3120", type: "mc",
    q: "Mức độ gắn kết nào được đánh giá là tốt nhất trong thang 7 mức Cohesion?",
    opts: [
      "Coincidental Cohesion",
      "Temporal Cohesion",
      "Functional Cohesion",
      "Logical Cohesion"
    ],
    ans: 2,
    hint: "Mọi thành phần trong module cùng phục vụ một nhiệm vụ duy nhất rõ ràng.",
    exp: "Mức gắn kết tốt nhất là <b>Functional Cohesion</b>."
  },
  {
    id: "it3120_tq07_002", chapter: 7, topic: "Law of Demeter",
    source: "Ôn tập khái niệm Ch.7 · Slide L07 IT3120", type: "ms",
    q: "Theo Quy luật Demeter, một đối tượng chỉ nên gửi thông điệp đến những đối tượng nào sau đây?",
    opts: [
      "Chính bản thân nó",
      "Đối tượng chứa trong thuộc tính của nó",
      "Đối tượng được truyền vào qua tham số phương thức",
      "Đối tượng nằm sâu ba cấp bên trong thuộc tính của đối tượng khác"
    ],
    ans: [0, 1, 2],
    hint: "Quy luật khuyên chỉ nói chuyện với bạn trực tiếp, tránh nói với bạn của bạn.",
    exp: "Theo Quy luật Demeter, đối tượng chỉ nên gửi thông điệp tới <b>Chính bản thân nó</b>, <b>Đối tượng chứa trong thuộc tính của nó</b> và <b>Đối tượng được truyền vào qua tham số phương thức</b>."
  },
  {
    id: "it3120_tq07_003", chapter: 7, topic: "Phân rã kiến trúc",
    source: "Ôn tập khái niệm Ch.7 · Slide L07 IT3120", type: "mc",
    q: "Trong kiến trúc phân lớp chuẩn, hướng phụ thuộc nào giúp bảo vệ logic nghiệp vụ tốt nhất?",
    opts: [
      "Domain phụ thuộc ngược vào Presentation và SQL",
      "Presentation gọi trực tiếp câu lệnh SQL vào Database",
      "Các tầng tạo thành vòng phụ thuộc khép kín",
      "Presentation đi qua Application xuống Domain"
    ],
    ans: 3,
    hint: "Business logic không nên biết chi tiết giao diện hoặc công nghệ cơ sở dữ liệu.",
    exp: "Hướng phụ thuộc chuẩn là <b>Presentation đi qua Application xuống Domain</b>."
  },
  {
    id: "it3120_tq07_004", chapter: 7, topic: "Mô hình C4",
    source: "Ôn tập khái niệm Ch.7 · Slide L07 IT3120", type: "mc",
    q: "Bốn cấp độ chính của mô hình kiến trúc C4 theo thứ tự từ tổng quan đến chi tiết là gì?",
    opts: [
      "Context, Containers, Components, Code",
      "Classes, Components, Containers, Cloud",
      "Concepts, Contracts, Code, Deployment",
      "Context, Classes, Controllers, Cache"
    ],
    ans: 0,
    hint: "Bắt đầu từ bối cảnh hệ thống và kết thúc ở mức mã nguồn.",
    exp: "Bốn cấp độ chuẩn của mô hình C4 là <b>Context, Containers, Components, Code</b>."
  },

  // Ch.8 (4)
  {
    id: "it3120_tq08_001", chapter: 8, topic: "GRASP",
    source: "Ôn tập khái niệm Ch.8 · Slide L08 IT3120", type: "mc",
    q: "Mẫu GRASP nào hướng dẫn giao trách nhiệm thực hiện một tác vụ cho lớp nắm giữ đủ thông tin cần thiết nhất?",
    opts: [
      "Pure Fabrication",
      "Information Expert",
      "Protected Variations",
      "Indirection"
    ],
    ans: 1,
    hint: "Ví dụ giao kiểm tra lịch trống cho lớp DoctorSchedule vì lớp này giữ lịch và các hẹn hiện có.",
    exp: "Nguyên tắc này là <b>Information Expert</b>. Mẫu này giúp giữ trách nhiệm gần với dữ liệu liên quan nhất, từ đó giảm sự phụ thuộc (low coupling) và tăng tính gắn kết (high cohesion). Khác với <code>Pure Fabrication</code> (lớp tự tạo không đại diện khái niệm nghiệp vụ), <code>Indirection</code> (lớp trung gian) hay <code>Protected Variations</code> (bao bọc điểm dễ thay đổi)."
  },
  {
    id: "it3120_tq08_002", chapter: 8, topic: "BCE",
    source: "Ôn tập khái niệm Ch.8 · Slide L08 IT3120", type: "mc",
    q: "Trong phân loại lớp BCE, vai trò của lớp Boundary là gì?",
    opts: [
      "Chứa toàn bộ quy tắc nghiệp vụ độc lập với ứng dụng",
      "Tự quản lý kết nối trực tiếp đến cơ sở dữ liệu vật lý",
      "Giao tiếp với tác nhân bên ngoài mà không chứa logic nghiệp vụ",
      "Thay thế vai trò điều phối của lớp Control"
    ],
    ans: 2,
    hint: "Ví dụ tiêu biểu là màn hình AppointmentForm hoặc cổng thanh toán BillingGateway.",
    exp: "Lớp Boundary chịu trách nhiệm <b>Giao tiếp với tác nhân bên ngoài mà không chứa logic nghiệp vụ</b>."
  },
  {
    id: "it3120_tq08_003", chapter: 8, topic: "Design by Contract",
    source: "Ôn tập khái niệm Ch.8 · Slide L08 IT3120", type: "mc",
    q: "Trong kỹ thuật Design by Contract, khi một điều kiện tiên quyết không được thỏa mãn trước khi gọi phương thức thì lỗi thuộc về bên nào?",
    opts: [
      "Bên cài đặt phương thức",
      "Hệ quản trị cơ sở dữ liệu",
      "Kiến trúc sư hạ tầng",
      "Bên gọi phương thức"
    ],
    ans: 3,
    hint: "Precondition là nghĩa vụ của caller trước khi gửi yêu cầu.",
    exp: "Vi phạm Precondition nghĩa là lỗi thuộc về <b>Bên gọi phương thức</b>."
  },
  {
    id: "it3120_tq08_004", chapter: 8, topic: "OCL và SOLID",
    source: "Ôn tập khái niệm Ch.8 · Slide L08 IT3120", type: "ms",
    q: "Chọn TẤT CẢ các đặc điểm đúng về ngôn ngữ ràng buộc đối tượng OCL:",
    opts: [
      "Mang tính khai báo",
      "Có kiểu dữ liệu rõ ràng",
      "Không làm thay đổi trạng thái hệ thống khi đánh giá",
      "Dùng thay thế toàn bộ câu lệnh SQL tạo bảng"
    ],
    ans: [0, 1, 2],
    hint: "OCL dùng để bổ sung ràng buộc mà sơ đồ UML không diễn tả hết được.",
    exp: "Ba đặc điểm đúng của OCL là <b>Mang tính khai báo</b>, <b>Có kiểu dữ liệu rõ ràng</b> và <b>Không làm thay đổi trạng thái hệ thống khi đánh giá</b>."
  },

  // Ch.9 (4)
  {
    id: "it3120_tq09_001", chapter: 9, topic: "Ánh xạ ERD sang Bảng",
    source: "Ôn tập khái niệm Ch.9 · Slide L09 IT3120", type: "mc",
    q: "Khi ánh xạ quan hệ nhiều sang nhiều giữa hai lớp Order và Product sang cơ sở dữ liệu quan hệ, giải pháp đúng là gì?",
    opts: [
      "Tạo bảng trung gian chứa hai khóa ngoại trỏ về Order và Product",
      "Lưu danh sách mã sản phẩm cách nhau dấu phẩy trong bảng Order",
      "Gộp toàn bộ cột của Order và Product vào một bảng duy nhất",
      "Chỉ đặt khóa ngoại ở phía bảng Product"
    ],
    ans: 0,
    hint: "Quan hệ N:N cần một associative hoặc join table.",
    exp: "Giải pháp đúng cho quan hệ N:N là <b>Tạo bảng trung gian chứa hai khóa ngoại trỏ về Order và Product</b>."
  },
  {
    id: "it3120_tq09_002", chapter: 9, topic: "Chuẩn hóa",
    source: "Ôn tập khái niệm Ch.9 · Slide L09 IT3120", type: "mc",
    q: "Lớp Order có khóa chính orderID cùng các thuộc tính orderDate, customerID và customerName. Việc đặt customerName trong Order vi phạm dạng chuẩn nào?",
    opts: [
      "1NF do chứa nhóm thuộc tính lặp",
      "2NF do khóa chính là khóa phức hợp",
      "3NF do tồn tại phụ thuộc bắc cầu",
      "Không vi phạm dạng chuẩn nào"
    ],
    ans: 2,
    hint: "Xét chuỗi phụ thuộc orderID dẫn tới customerID dẫn tới customerName.",
    exp: "Thuộc tính customerName phụ thuộc bắc cầu vào orderID qua customerID nên vi phạm <b>3NF do tồn tại phụ thuộc bắc cầu</b>."
  },
  {
    id: "it3120_tq09_003", chapter: 9, topic: "Persistence &amp; Repository",
    source: "Ôn tập khái niệm Ch.9 · Slide L09 IT3120", type: "mc",
    q: "Vai trò chính của mẫu Repository trong thiết kế tầng lưu trữ là gì?",
    opts: [
      "Thay thế hoàn toàn hệ quản trị cơ sở dữ liệu vật lý",
      "Đóng vai trò lớp trừu tượng tách logic nghiệp vụ khỏi chi tiết truy cập dữ liệu",
      "Tự động bỏ qua mọi ràng buộc khóa ngoại để ghi nhanh hơn",
      "Hiển thị dữ liệu trực tiếp lên giao diện người dùng"
    ],
    ans: 1,
    hint: "Service chỉ làm việc với Repository Interface thay vì viết trực tiếp SQL.",
    exp: "Đáp án chính xác là: <b>Đóng vai trò lớp trừu tượng tách logic nghiệp vụ khỏi chi tiết truy cập dữ liệu</b>. Nhờ tầng nghiệp vụ chỉ phụ thuộc vào giao diện trừu tượng (Repository Interface) thay vì câu lệnh SQL cụ thể, hệ thống dễ thay đổi cơ sở dữ liệu và thuận tiện kiểm thử. Repository không thay thế DBMS vật lý, không bỏ qua ràng buộc khóa ngoại và không trực tiếp hiển thị lên giao diện."
  },
  {
    id: "it3120_tq09_004", chapter: 9, topic: "Data Governance",
    source: "Ôn tập khái niệm Ch.9 · Slide L09 IT3120", type: "mc",
    q: "Trong quản trị dữ liệu của Data Architecture, ai là người chịu trách nhiệm theo dõi và duy trì chất lượng dữ liệu hằng ngày?",
    opts: [
      "Data Consumer",
      "Người dùng cuối",
      "Nhà cung cấp mạng",
      "Data Steward"
    ],
    ans: 3,
    hint: "Phân biệt với Data Owner quyết định chính sách và Custodian vận hành kỹ thuật.",
    exp: "Người trực tiếp quản lý chất lượng và quy tắc dữ liệu hằng ngày là <b>Data Steward</b>."
  },

  // Ch.10 (4)
  {
    id: "it3120_tq10_001", chapter: 10, topic: "UML Component",
    source: "Ôn tập khái niệm Ch.10 · Slide L10 IT3120", type: "mc",
    q: "Trong sơ đồ UML Component Diagram, ký hiệu hình bán nguyệt biểu diễn loại giao diện nào?",
    opts: [
      "Provided Interface",
      "Required Interface",
      "Package Merge",
      "Deployment Node"
    ],
    ans: 1,
    hint: "Phân biệt lollipop là cung cấp và socket là cần sử dụng từ bên ngoài.",
    exp: "Hình bán nguyệt socket biểu diễn <b>Required Interface</b>."
  },
  {
    id: "it3120_tq10_002", chapter: 10, topic: "REST API",
    source: "Ôn tập khái niệm Ch.10 · Slide L10 IT3120", type: "mc",
    q: "Khi khách hàng gửi yêu cầu POST tạo lịch hẹn nhưng khung giờ đó đã bị người khác đặt trước, mã trạng thái HTTP phù hợp nhất là gì?",
    opts: [
      "201 Created",
      "404 Not Found",
      "409 Conflict",
      "200 OK"
    ],
    ans: 2,
    hint: "Đây là lỗi xung đột trạng thái dữ liệu nghiệp vụ.",
    exp: "Xung đột trùng lịch hẹn trả về mã <b>409 Conflict</b>."
  },
  {
    id: "it3120_tq10_003", chapter: 10, topic: "Component vs API vs Service",
    source: "Ôn tập khái niệm Ch.10 · Slide L10 IT3120", type: "mc",
    q: "Phát biểu nào phân biệt đúng giữa Service và API?",
    opts: [
      "Service là năng lực nghiệp vụ được cung cấp, còn API là cách thức truy cập năng lực đó",
      "API là năng lực nghiệp vụ, còn Service chỉ là địa chỉ URL",
      "Service và API luôn là hai tên gọi của cùng một bảng dữ liệu",
      "Mỗi Service bắt buộc chỉ được tương ứng với duy nhất một Class"
    ],
    ans: 0,
    hint: "Nhớ cặp câu hỏi What is offered và How it is exposed.",
    exp: "<b>Service là năng lực nghiệp vụ được cung cấp, còn API là cách thức truy cập năng lực đó</b>. Cặp khái niệm này trả lời lần lượt câu hỏi <i>What is offered</i> (cung cấp chức năng nghiệp vụ gì) và <i>How it is exposed</i> (giao tiếp qua hợp đồng/endpoint nào). Một Service có thể bao gồm nhiều lớp/mô-đun bên trong và không đồng nghĩa với địa chỉ URL hay một bảng dữ liệu."
  },
  {
    id: "it3120_tq10_004", chapter: 10, topic: "Agentic AI &amp; MCP",
    source: "Ôn tập khái niệm Ch.10 · Slide L10 IT3120", type: "ms",
    q: "Chọn TẤT CẢ các lý do khiến kiến trúc hệ thống không nên cho AI Agent truy cập trực tiếp vào Database:",
    opts: [
      "Dễ bỏ qua các quy tắc nghiệp vụ của hệ thống",
      "Nguy cơ truy cập dữ liệu vượt quyền hạn",
      "Khó kiểm soát giao dịch và dấu vết kiểm toán",
      "Vì cơ sở dữ liệu quan hệ không hỗ trợ ngôn ngữ JSON"
    ],
    ans: [0, 1, 2],
    hint: "Kiến trúc khuyến nghị là Agent gọi qua Tool và API tới Business Service rồi mới xuống Repository.",
    exp: "Ba rủi ro chính là <b>Dễ bỏ qua các quy tắc nghiệp vụ của hệ thống</b>, <b>Nguy cơ truy cập dữ liệu vượt quyền hạn</b> và <b>Khó kiểm soát giao dịch và dấu vết kiểm toán</b>."
  },

  // Ch.11 (4)
  {
    id: "it3120_tq11_001", chapter: 11, topic: "Kiến trúc UI",
    source: "Ôn tập khái niệm Ch.11 · Slide L11 IT3120", type: "mc",
    q: "Trong thiết kế giao diện phân lớp, nhận định nào đúng về vai trò của Information Architecture?",
    opts: [
      "Chỉ là tập hợp màu sắc và biểu tượng trang trí của nút bấm",
      "Là cấu trúc tổ chức thông tin vô hình làm xương sống cho điều hướng",
      "Thay thế hoàn toàn bước kiểm thử khả năng sử dụng",
      "Chứa mã nguồn truy vấn trực tiếp vào cơ sở dữ liệu"
    ],
    ans: 1,
    hint: "So sánh vai trò IA vô hình, UI lớp da và Navigation hữu hình.",
    exp: "Information Architecture <b>Là cấu trúc tổ chức thông tin vô hình làm xương sống cho điều hướng</b>."
  },
  {
    id: "it3120_tq11_002", chapter: 11, topic: "Thiết kế Input &amp; Nav",
    source: "Ôn tập khái niệm Ch.11 · Slide L11 IT3120", type: "mc",
    q: "Thứ tự ngữ pháp nhất quán phổ biến nhất trong thiết kế điều hướng giao diện người dùng là gì?",
    opts: [
      "Lỗi trước rồi mới chọn hành động",
      "Lưu dữ liệu trước rồi mới nhập liệu",
      "Đối tượng trước rồi đến hành động",
      "Hành động ngẫu nhiên không cần chọn đối tượng"
    ],
    ans: 2,
    hint: "Tiếng Anh là Object–Action.",
    exp: "Ngữ pháp điều hướng nhất quán phổ biến nhất là <b>Đối tượng trước rồi đến hành động</b>."
  },
  {
    id: "it3120_tq11_003", chapter: 11, topic: "Prototype",
    source: "Ôn tập khái niệm Ch.11 · Slide L11 IT3120", type: "mc",
    q: "Kỹ thuật tạo mẫu Wizard-of-Oz thuộc cấp độ trung thực nào trong thiết kế giao diện?",
    opts: [
      "Low-Fidelity",
      "Mid-Fidelity",
      "High-Fidelity",
      "Giai đoạn triển khai sản phẩm thật"
    ],
    ans: 1,
    hint: "Đây là phương pháp mô phỏng một hệ thống chưa tồn tại để kiểm tra ý tưởng sớm.",
    exp: "Kỹ thuật Wizard-of-Oz thuộc cấp độ <b>Mid-Fidelity</b>."
  },
  {
    id: "it3120_tq11_004", chapter: 11, topic: "Wireframe, Mockup &amp; Prototype",
    source: "Ôn tập khái niệm Ch.11 · Slide L11 IT3120", type: "mc",
    q: "Sự khác biệt cốt lõi giữa Mockup và High-Fidelity Prototype là gì?",
    opts: [
      "Mockup là hình ảnh tĩnh thể hiện thẩm mỹ, còn High-Fidelity Prototype tương tác được gần sát sản phẩm thật",
      "Mockup chỉ vẽ tay trên giấy, còn High-Fidelity Prototype không có màu sắc",
      "Mockup dùng cho kiểm thử tự động API, còn High-Fidelity Prototype dùng thiết kế CSDL",
      "Mockup chỉ dùng sau khi hoàn thành toàn bộ mã nguồn backend"
    ],
    ans: 0,
    hint: "Mockup chưa thể nhấp thao tác đầy đủ như sản phẩm thực tế.",
    exp: "Điểm khác biệt chính là <b>Mockup là hình ảnh tĩnh thể hiện thẩm mỹ, còn High-Fidelity Prototype tương tác được gần sát sản phẩm thật</b>."
  }
];
