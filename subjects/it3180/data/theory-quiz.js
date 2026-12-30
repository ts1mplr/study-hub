window.STUDY_HUB_IT3180_DATA = window.STUDY_HUB_IT3180_DATA || {};

window.STUDY_HUB_IT3180_DATA.theoryQuiz = [
  // Ch.1 (4)
  {
    id: "it3180_tq01_001", chapter: 1, topic: "Tổng quan CNPM",
    source: "Ôn tập khái niệm Ch.1 · LMS IT3180", type: "mc",
    q: "Theo Pressman, Công nghệ phần mềm là bộ môn tích hợp ba thành phần cốt lõi nào?",
    opts: [
      "Quy trình, các phương pháp, các công cụ",
      "Phần cứng, phần mềm, cơ sở dữ liệu",
      "Người dùng, nhà quản lý, lập trình viên",
      "Phân tích, thiết kế, bán hàng"
    ],
    ans: 0,
    hint: "Nghĩ đến 3 lớp Process – Methods – Tools đặt trên nền chất lượng.",
    exp: "Theo Pressman, CNPM tích hợp <b>Quy trình, các phương pháp, các công cụ</b>."
  },
  {
    id: "it3180_tq01_002", chapter: 1, topic: "Tổng quan CNPM",
    source: "Ôn tập khái niệm Ch.1 · LMS IT3180", type: "mc",
    q: "Ba pha chung (generic phases) trong phát triển phần mềm gồm những pha nào?",
    opts: [
      "Lên ý tưởng, tiếp thị, thanh lý",
      "Định nghĩa, phát triển, hỗ trợ",
      "Cài đặt, sao lưu, bảo hành",
      "Phân tích, thương thảo, nghiệm thu"
    ],
    ans: 1,
    hint: "Tương ứng bộ câu hỏi What → How → Change.",
    exp: "Ba pha chung của CNPM là <b>Định nghĩa, phát triển, hỗ trợ</b>."
  },
  {
    id: "it3180_tq01_003", chapter: 1, topic: "Đặc trưng phần mềm",
    source: "Ôn tập khái niệm Ch.1 · LMS IT3180", type: "mc",
    q: "Phát biểu nào mô tả đúng đặc điểm hư hỏng của phần mềm so với phần cứng?",
    opts: [
      "Phần mềm bị mài mòn vật lý theo số lần chạy",
      "Phần mềm càng sửa đổi nhiều thì càng hết sạch lỗi",
      "Phần mềm không hao mòn vật lý nhưng bị thoái hóa qua các lần thay đổi",
      "Phần mềm có tỷ lệ lỗi giữ nguyên bằng không sau khi bàn giao"
    ],
    ans: 2,
    hint: "Mã nguồn không bị rỉ sét, nhưng sửa đổi nhiều dễ phát sinh lỗi hồi quy.",
    exp: "Đáp án đúng: <b>Phần mềm không hao mòn vật lý nhưng bị thoái hóa qua các lần thay đổi</b>. Khác với phần cứng có đường cong hỏng hóc hình bồn tắm do mài mòn theo thời gian, phần mềm không bị rỉ sét nhưng mỗi bản vá hay nâng cấp dễ đưa thêm lỗi mới (lỗi hồi quy) và làm kiến trúc dần xuống cấp. Do đó, chi phí bảo trì và kiểm thử hồi quy thường chiếm tỷ trọng rất lớn trong vòng đời phần mềm."
  },
  {
    id: "it3180_tq01_004", chapter: 1, topic: "Chi phí phần mềm",
    source: "Ôn tập khái niệm Ch.1 · LMS IT3180", type: "mc",
    q: "Trong toàn bộ vòng đời của một hệ thống phần mềm dài hạn, khoản chi phí nào thường tốn kém nhất?",
    opts: [
      "Chi phí mua giấy phép hệ điều hành",
      "Chi phí thiết kế logo ứng dụng",
      "Chi phí in ấn tài liệu hướng dẫn",
      "Chi phí bảo trì và tiến hóa phần mềm"
    ],
    ans: 3,
    hint: "Hoạt động sau bàn giao có thể chiếm 60%–80% tổng chi phí.",
    exp: "<b>Chi phí bảo trì và tiến hóa phần mềm</b> thường chiếm tỷ trọng lớn nhất trong vòng đời."
  },

  // Ch.2 (4)
  {
    id: "it3180_tq02_001", chapter: 2, topic: "Vòng đời phần mềm",
    source: "Ôn tập khái niệm Ch.2 · LMS IT3180", type: "mc",
    q: "Mô hình phát triển nào lấy phân tích và quản lý rủi ro làm hoạt động trung tâm qua từng vòng lặp?",
    opts: [
      "Mô hình thác nước Waterfall",
      "Mô hình chữ V",
      "Mô hình xoắn ốc Spiral",
      "Mô hình RAD"
    ],
    ans: 2,
    hint: "Đề xuất bởi Barry Boehm cho các dự án lớn, độ phức tạp cao.",
    exp: "<b>Mô hình xoắn ốc Spiral</b> đặt đánh giá và giảm thiểu rủi ro ở trung tâm mỗi vòng lặp."
  },
  {
    id: "it3180_tq02_002", chapter: 2, topic: "Vòng đời phần mềm",
    source: "Ôn tập khái niệm Ch.2 · LMS IT3180", type: "mc",
    q: "Trong mô hình chữ V (V-Model), mức kiểm thử tích hợp (Integration Testing) tương ứng trực tiếp với pha nào ở nhánh trái?",
    opts: [
      "Yêu cầu người dùng",
      "Thiết kế kiến trúc và thiết kế chi tiết",
      "Lập trình từng hàm đơn lẻ",
      "Triển khai vận hành"
    ],
    ans: 1,
    hint: "Unit ↔ Coding, Integration ↔ thiết kế ghép nối các mô-đun.",
    exp: "Trong V-Model, Integration Testing ghép cặp với <b>Thiết kế kiến trúc và thiết kế chi tiết</b>."
  },
  {
    id: "it3180_tq02_003", chapter: 2, topic: "Vòng đời phần mềm",
    source: "Ôn tập khái niệm Ch.2 · LMS IT3180", type: "mc",
    q: "Khi khách hàng chưa hình dung rõ yêu cầu và cần sớm xem giao diện tương tác để thống nhất, mô hình nào phù hợp nhất?",
    opts: [
      "Prototyping",
      "Waterfall",
      "V-Model",
      "Mô hình tuyến tính tuần tự"
    ],
    ans: 0,
    hint: "Dựng bản mẫu nhanh để thu thập phản hồi trước khi xây hệ thống thật.",
    exp: "<b>Prototyping</b> giúp làm rõ các yêu cầu mơ hồ nhờ bản mẫu trực quan."
  },
  {
    id: "it3180_tq02_004", chapter: 2, topic: "Vòng đời phần mềm",
    source: "Ôn tập khái niệm Ch.2 · LMS IT3180", type: "mc",
    q: "Đặc điểm nổi bật của mô hình tăng dần (Incremental) là gì?",
    opts: [
      "Chỉ kiểm thử duy nhất một lần vào cuối dự án",
      "Yêu cầu bắt buộc phải đóng băng toàn bộ trước khi code",
      "Bàn giao sản phẩm hoàn toàn không có cấu trúc kiến trúc",
      "Cung cấp các phiên bản phần mềm hoạt động được sau mỗi lần lặp"
    ],
    ans: 3,
    hint: "Chức năng lõi được phát hành trước rồi mở rộng dần.",
    exp: "Đáp án đúng: <b>Cung cấp các phiên bản phần mềm hoạt động được sau mỗi lần lặp</b>. Mô hình Incremental ưu tiên xây dựng và bàn giao trước các chức năng cốt lõi thành từng phần chạy được, rồi mới mở rộng dần ở các vòng sau. Nhờ đó khách hàng có thể trải nghiệm sớm và giảm rủi ro sai lệch yêu cầu so với việc chờ kiểm thử duy nhất vào cuối dự án."
  },

  // Ch.3 (4)
  {
    id: "it3180_tq03_001", chapter: 3, topic: "Agile Manifesto",
    source: "Ôn tập khái niệm Ch.3 · LMS IT3180", type: "ms",
    q: "Chọn TẤT CẢ các giá trị được ưu tiên hơn (vế trái) trong Tuyên ngôn Agile (2001):",
    opts: [
      "Cá nhân và tương tác",
      "Phần mềm chạy được",
      "Đàm phán hợp đồng chi tiết",
      "Phản hồi với thay đổi"
    ],
    ans: [0, 1, 3],
    hint: "Agile ưu tiên cộng tác khách hàng hơn đàm phán hợp đồng.",
    exp: "3 giá trị vế trái đúng là <b>Cá nhân và tương tác</b>, <b>Phần mềm chạy được</b> và <b>Phản hồi với thay đổi</b>."
  },
  {
    id: "it3180_tq03_002", chapter: 3, topic: "Scrum",
    source: "Ôn tập khái niệm Ch.3 · LMS IT3180", type: "mc",
    q: "Trong Scrum, ai chịu trách nhiệm quản lý Product Backlog và tối đa hóa giá trị sản phẩm?",
    opts: [
      "Product Owner",
      "Scrum Master",
      "Database Administrator",
      "Tester trưởng"
    ],
    ans: 0,
    hint: "Vai trò đại diện tiếng nói nghiệp vụ và khách hàng.",
    exp: "<b>Product Owner</b> chịu trách nhiệm quản lý Product Backlog và tối đa hóa giá trị sản phẩm."
  },
  {
    id: "it3180_tq03_003", chapter: 3, topic: "Scrum",
    source: "Ôn tập khái niệm Ch.3 · LMS IT3180", type: "mc",
    q: "Vai trò chính của Definition of Done (DoD) trong Scrum là gì?",
    opts: [
      "Quy định mức lương cho từng thành viên",
      "Xác lập tiêu chí chất lượng chung để công nhận một Increment hoàn thành",
      "Thay thế hoàn toàn Product Backlog",
      "Cấm nhóm thay đổi mã nguồn sau Daily Scrum"
    ],
    ans: 1,
    hint: "Liên quan trực tiếp đến tính minh bạch và khả năng phát hành.",
    exp: "Đáp án đúng: <b>Xác lập tiêu chí chất lượng chung để công nhận một Increment hoàn thành</b>. Definition of Done (DoD) là thỏa thuận minh bạch của cả nhóm Scrum (ví dụ: đạt review mã, qua unit test, cập nhật tài liệu) giúp mọi người hiểu thống nhất khi nào công việc thực sự xong và sẵn sàng phát hành. DoD không thay thế Product Backlog và không cấm cải tiến mã nguồn."
  },
  {
    id: "it3180_tq03_004", chapter: 3, topic: "XP &amp; Kanban",
    source: "Ôn tập khái niệm Ch.3 · LMS IT3180", type: "mc",
    q: "Nguyên tắc đặc trưng giúp Kanban tránh tắc nghẽn và tối ưu luồng công việc là gì?",
    opts: [
      "Tổ chức Sprint cứng bắt buộc đúng bốn tuần",
      "Cấm thành viên giao tiếp trực tiếp",
      "Giới hạn số công việc đang thực hiện WIP",
      "Loại bỏ hoàn toàn bước kiểm thử"
    ],
    ans: 2,
    hint: "Khi một cột quá tải, nhóm ưu tiên giải quyết việc đang làm thay vì kéo thêm việc mới.",
    exp: "Kanban nổi bật với cơ chế <b>Giới hạn số công việc đang thực hiện WIP</b>."
  },

  // Ch.4 (4)
  {
    id: "it3180_tq04_001", chapter: 4, topic: "Quản lý dự án",
    source: "Ôn tập khái niệm Ch.4 · LMS IT3180", type: "mc",
    q: "Phần tử ở mức phân cấp thấp nhất trong cấu trúc phân rã công việc (WBS) được gọi là gì?",
    opts: [
      "Đường găng",
      "Mốc bàn giao",
      "Hồ sơ rủi ro",
      "Gói công việc Work Package"
    ],
    ans: 3,
    hint: "Đây là đơn vị lá dùng để ước lượng thời gian, chi phí và gán người thực hiện.",
    exp: "Phần tử lá thấp nhất trong WBS là <b>Gói công việc Work Package</b>."
  },
  {
    id: "it3180_tq04_002", chapter: 4, topic: "Lập lịch CPM",
    source: "Ôn tập khái niệm Ch.4 · LMS IT3180", type: "mc",
    q: "Phát biểu nào sau đây đúng về đường găng (Critical Path) trong biểu đồ mạng CPM?",
    opts: [
      "Là đường ngắn nhất nối điểm đầu đến điểm cuối",
      "Là đường dài nhất và mọi công việc trên đó có Slack bằng 0",
      "Chỉ gồm các công việc do trưởng dự án trực tiếp làm",
      "Luôn có thể chậm trễ mà không ảnh hưởng ngày kết thúc"
    ],
    ans: 1,
    hint: "Đường quyết định tổng thời gian tối thiểu hoàn thành dự án.",
    exp: "Đáp án đúng: <b>Là đường dài nhất và mọi công việc trên đó có Slack bằng 0</b>. Trong phương pháp đường găng (CPM), tổng thời lượng của đường dài nhất từ nút đầu đến nút cuối quyết định thời gian tối thiểu để hoàn thành dự án. Do không có thời gian dự trữ (Slack = 0), bất kỳ sự chậm trễ nào trên đường găng cũng trực tiếp làm trễ ngày bàn giao chung."
  },
  {
    id: "it3180_tq04_003", chapter: 4, topic: "Ước lượng PERT",
    source: "Ôn tập khái niệm Ch.4 · LMS IT3180", type: "mc",
    q: "Một công việc có thời gian lạc quan O = 4 ngày, khả dĩ nhất M = 6 ngày, bi quan P = 14 ngày. Thời gian kỳ vọng E theo PERT bằng bao nhiêu?",
    opts: [
      "7 ngày",
      "6 ngày",
      "8 ngày",
      "9 ngày"
    ],
    ans: 0,
    hint: "Áp dụng công thức E = (O + 4M + P) / 6.",
    exp: "Ta có E = (4 + 4×6 + 14) / 6 = 42 / 6 = <b>7 ngày</b>."
  },
  {
    id: "it3180_tq04_004", chapter: 4, topic: "Quản lý rủi ro",
    source: "Ôn tập khái niệm Ch.4 · LMS IT3180", type: "mc",
    q: "Mức độ rủi ro tổng cộng (Risk Exposure) được tính bằng công thức nào?",
    opts: [
      "Xác suất xảy ra cộng mức độ tác động",
      "Chi phí dự án chia số thành viên",
      "Xác suất xảy ra nhân mức độ tác động",
      "Độ lệch chuẩn nhân hai"
    ],
    ans: 2,
    hint: "Ký hiệu RE = P × I.",
    exp: "Risk Exposure được tính bằng <b>Xác suất xảy ra nhân mức độ tác động</b>."
  },

  // Ch.5 (4)
  {
    id: "it3180_tq05_001", chapter: 5, topic: "Quản lý cấu hình",
    source: "Ôn tập khái niệm Ch.5 · LMS IT3180", type: "mc",
    q: "Trong quản lý cấu hình phần mềm, khái niệm Baseline có ý nghĩa gì?",
    opts: [
      "Bản nháp cá nhân chưa qua kiểm tra",
      "Thư mục chứa tệp tạm của trình biên dịch",
      "Mốc phiên bản đã được xét duyệt chính thức và kiểm soát thay đổi",
      "Lịch sử trò chuyện của nhóm trên mạng xã hội"
    ],
    ans: 2,
    hint: "Muốn sửa sau mốc này phải đi qua quy trình Change Control.",
    exp: "Đáp án đúng: <b>Mốc phiên bản đã được xét duyệt chính thức và kiểm soát thay đổi</b>. Baseline là trạng thái chuẩn của một tạo tác (yêu cầu, thiết kế, mã nguồn) đã vượt qua rà soát và trở thành cơ sở chung cho toàn đội. Sau khi thiết lập baseline, mọi chỉnh sửa đều phải đi qua quy trình kiểm soát thay đổi (Change Control) để bảo đảm tính nhất quán và truy vết."
  },
  {
    id: "it3180_tq05_002", chapter: 5, topic: "Git",
    source: "Ôn tập khái niệm Ch.5 · LMS IT3180", type: "mc",
    q: "Trong Git, vùng trung gian (Staging Area / Index) đóng vai trò gì?",
    opts: [
      "Chứa mã nguồn đã xuất bản lên kho từ xa",
      "Lưu tập các thay đổi đã chọn chuẩn bị cho lần commit tiếp theo",
      "Tự động biên dịch mã thành tệp thực thi",
      "Sao lưu mật khẩu người dùng"
    ],
    ans: 1,
    hint: "Lệnh git add đưa thay đổi vào vùng này trước khi git commit.",
    exp: "Đáp án đúng: <b>Lưu tập các thay đổi đã chọn chuẩn bị cho lần commit tiếp theo</b>. Staging Area (hay Index) nằm giữa Working Directory và kho Git cục bộ: lệnh <code>git add</code> đưa chính xác những phần thay đổi bạn muốn vào vùng đệm này để bạn gom thành một commit mạch lạc trước khi chạy <code>git commit</code>. Vùng này chưa đẩy dữ liệu lên kho từ xa."
  },
  {
    id: "it3180_tq05_003", chapter: 5, topic: "Git Flow",
    source: "Ôn tập khái niệm Ch.5 · LMS IT3180", type: "mc",
    q: "Trong quy trình Git Flow, khi phát sinh lỗi nghiêm trọng trên môi trường vận hành thật, nhánh hotfix được tách từ nhánh nào?",
    opts: [
      "feature/*",
      "release/*",
      "temp/*",
      "main"
    ],
    ans: 3,
    hint: "Sau khi vá lỗi xong, hotfix được merge ngược lại cả main và develop.",
    exp: "Nhánh hotfix được tách trực tiếp từ <b>main</b>."
  },
  {
    id: "it3180_tq05_004", chapter: 5, topic: "Semantic Versioning",
    source: "Ôn tập khái niệm Ch.5 · LMS IT3180", type: "mc",
    q: "Theo Semantic Versioning (MAJOR.MINOR.PATCH), khi thêm tính năng mới nhưng vẫn tương thích ngược, ta tăng chữ số nào?",
    opts: [
      "MINOR",
      "MAJOR",
      "PATCH",
      "Không tăng số nào"
    ],
    ans: 0,
    hint: "MAJOR phá tương thích, PATCH chỉ sửa lỗi nhỏ.",
    exp: "Khi bổ sung tính năng tương thích ngược, ta tăng chữ số <b>MINOR</b>."
  },

  // Ch.6 (4)
  {
    id: "it3180_tq06_001", chapter: 6, topic: "Kỹ nghệ yêu cầu",
    source: "Ôn tập khái niệm Ch.6 · LMS IT3180", type: "mc",
    q: "Yêu cầu \"Hệ thống phải phản hồi dưới 2 giây khi có 1.000 người dùng truy cập đồng thời\" thuộc loại nào?",
    opts: [
      "Yêu cầu chức năng",
      "Yêu cầu phi chức năng",
      "Mô hình lớp dữ liệu",
      "Ràng buộc mã nguồn cục bộ"
    ],
    ans: 1,
    hint: "Mô tả chất lượng/hiệu năng vận hành thay vì một nghiệp vụ cụ thể.",
    exp: "Đây là <b>Yêu cầu phi chức năng</b> (ràng buộc hiệu năng)."
  },
  {
    id: "it3180_tq06_002", chapter: 6, topic: "Kỹ nghệ yêu cầu",
    source: "Ôn tập khái niệm Ch.6 · LMS IT3180", type: "mc",
    q: "Lợi ích cốt lõi của Ma trận truy vết yêu cầu (Traceability Matrix) là gì?",
    opts: [
      "Thay thế toàn bộ mã nguồn của dự án",
      "Tự động tối ưu thuật toán sắp xếp",
      "Liên kết hai chiều giữa yêu cầu, thiết kế, mã nguồn và ca kiểm thử",
      "Ước lượng lương thưởng cuối năm"
    ],
    ans: 2,
    hint: "Hữu ích khi phân tích tác động mỗi khi yêu cầu thay đổi.",
    exp: "Đáp án đúng: <b>Liên kết hai chiều giữa yêu cầu, thiết kế, mã nguồn và ca kiểm thử</b>. Ma trận truy vết yêu cầu (RTM) giúp trả lời cả chiều xuôi (mỗi yêu cầu đã được thiết kế, lập trình và kiểm thử đủ chưa) lẫn chiều ngược (mỗi test case hay đoạn mã phục vụ yêu cầu nào). Nhờ đó nhóm dễ đánh giá tác động khi có thay đổi và tránh bỏ sót phạm vi."
  },
  {
    id: "it3180_tq06_003", chapter: 6, topic: "UML Use Case",
    source: "Ôn tập khái niệm Ch.6 · LMS IT3180", type: "mc",
    q: "Trong biểu đồ Use Case UML 2.0, mối quan hệ &lt;&lt;extend&gt;&gt; có đặc điểm nào sau đây?",
    opts: [
      "Bắt buộc thực thi mỗi lần Use Case cơ sở chạy",
      "Mũi tên nét đứt trỏ từ Use Case mở rộng về Use Case cơ sở",
      "Dùng nét liền có hình thoi đặc ở đầu",
      "Chỉ dùng để nối hai Actor với nhau"
    ],
    ans: 1,
    hint: "Ngược chiều mũi tên so với &lt;&lt;include&gt;&gt;.",
    exp: "Quan hệ <code>&lt;&lt;extend&gt;&gt;</code> có tính tùy chọn và <b>Mũi tên nét đứt trỏ từ Use Case mở rộng về Use Case cơ sở</b>."
  },
  {
    id: "it3180_tq06_004", chapter: 6, topic: "UML Activity Diagram",
    source: "Ôn tập khái niệm Ch.6 · LMS IT3180", type: "mc",
    q: "Trong UML Activity Diagram, ký hiệu thanh đậm (Fork / Join) dùng để biểu diễn điều gì?",
    opts: [
      "Tách và đồng bộ các luồng thực thi song song",
      "Rẽ nhánh lựa chọn theo biểu thức đúng/sai",
      "Khai báo thuộc tính riêng tư của lớp",
      "Kết thúc toàn bộ hệ thống"
    ],
    ans: 0,
    hint: "Hình thoi dành cho điều kiện; thanh đậm dành cho đồng thời.",
    exp: "Cặp Fork / Join dùng để <b>Tách và đồng bộ các luồng thực thi song song</b>."
  },

  // Ch.7 (4)
  {
    id: "it3180_tq07_001", chapter: 7, topic: "Thiết kế mô-đun",
    source: "Ôn tập khái niệm Ch.7 · LMS IT3180", type: "mc",
    q: "Một thiết kế mô-đun phần mềm chất lượng cao cần đạt mục tiêu nào về Cohesion và Coupling?",
    opts: [
      "Cohesion thấp và Coupling cao",
      "Cả Cohesion và Coupling đều thấp nhất",
      "Cohesion cao và Coupling thấp",
      "Cả Cohesion và Coupling đều cao nhất"
    ],
    ans: 2,
    hint: "Bên trong gắn kết chặt, bên ngoài phụ thuộc lỏng.",
    exp: "Thiết kế tốt luôn hướng tới <b>Cohesion cao và Coupling thấp</b>."
  },
  {
    id: "it3180_tq07_002", chapter: 7, topic: "UML Class Diagram",
    source: "Ôn tập khái niệm Ch.7 · LMS IT3180", type: "mc",
    q: "Quan hệ nào trong UML Class Diagram biểu diễn vòng đời gắn chặt: hủy đối tượng tổng thể thì hủy luôn đối tượng thành phần?",
    opts: [
      "Dependency",
      "Association",
      "Aggregation",
      "Composition"
    ],
    ans: 3,
    hint: "Ký hiệu bằng đường nét liền gắn hình thoi đặc ở phía lớp tổng thể.",
    exp: "<b>Composition</b> biểu thị quan hệ chứa mạnh, thành phần không tồn tại độc lập."
  },
  {
    id: "it3180_tq07_003", chapter: 7, topic: "UML Tương tác",
    source: "Ôn tập khái niệm Ch.7 · LMS IT3180", type: "mc",
    q: "So với Sequence Diagram, biểu đồ Communication Diagram nhấn mạnh khía cạnh nào hơn?",
    opts: [
      "Cấu trúc liên kết giữa các đối tượng tham gia trao đổi thông điệp",
      "Trục thời gian thẳng đứng của từng đối tượng",
      "Số dòng lệnh của hàm khởi tạo",
      "Cấu trúc thư mục lưu trữ mã nguồn"
    ],
    ans: 0,
    hint: "Các thông điệp được đánh số thứ tự như 1, 1.1, 2 trên cạnh liên kết.",
    exp: "Communication Diagram nhấn mạnh <b>Cấu trúc liên kết giữa các đối tượng tham gia trao đổi thông điệp</b>."
  },
  {
    id: "it3180_tq07_004", chapter: 7, topic: "Thiết kế UI",
    source: "Ôn tập khái niệm Ch.7 · LMS IT3180", type: "mc",
    q: "Khi nhóm muốn kiểm tra nhanh luồng màn hình với chi phí thấp ở đầu dự án, loại prototype nào phù hợp nhất?",
    opts: [
      "Hệ thống vận hành thật đã kết nối ngân hàng",
      "Low-fidelity prototype",
      "Mã nguồn đã tối ưu hợp ngữ",
      "Bản kiểm thử tải trên server production"
    ],
    ans: 1,
    hint: "Thường là bản phác thảo giấy hoặc wireframe đơn giản.",
    exp: "<b>Low-fidelity prototype</b> giúp thử nghiệm nhanh luồng tương tác với chi phí thấp."
  },

  // Ch.8 (4)
  {
    id: "it3180_tq08_001", chapter: 8, topic: "Refactoring",
    source: "Ôn tập khái niệm Ch.8 · LMS IT3180", type: "mc",
    q: "Mục đích đúng đắn của hoạt động tái cấu trúc mã nguồn (Refactoring) là gì?",
    opts: [
      "Bổ sung thêm các tính năng mới cho người dùng cuối",
      "Chuyển toàn bộ hệ thống sang ngôn ngữ khác",
      "Cải thiện cấu trúc bên trong mà không đổi hành vi bên ngoài",
      "Xóa bỏ toàn bộ bộ kiểm thử tự động"
    ],
    ans: 2,
    hint: "Áp dụng khi gặp các code smells như mã trùng lặp hoặc phương thức quá dài.",
    exp: "Đáp án đúng: <b>Cải thiện cấu trúc bên trong mà không đổi hành vi bên ngoài</b>. Refactoring giúp mã nguồn sạch hơn, dễ đọc và dễ bảo trì hơn (loại bỏ trùng lặp, tách hàm dài) nhưng giữ nguyên kết quả đầu ra đối với người dùng và các ca kiểm thử hiện có. Việc thêm tính năng mới hay viết lại bằng ngôn ngữ khác không phải mục đích của refactoring."
  },
  {
    id: "it3180_tq08_002", chapter: 8, topic: "Rà soát mã",
    source: "Ôn tập khái niệm Ch.8 · LMS IT3180", type: "mc",
    q: "Hình thức rà soát mã nguồn chính quy nhất, có phân vai cụ thể (Moderator, Author, Reader, Recorder) và checklist chuẩn là gì?",
    opts: [
      "Walkthrough tự do",
      "Họp giao ban nhanh",
      "Thử nghiệm ngẫu nhiên",
      "Inspection"
    ],
    ans: 3,
    hint: "Kỹ thuật kiểm tra tĩnh theo quy trình chặt chẽ của Fagan.",
    exp: "<b>Inspection</b> là hình thức rà soát chính quy nhất với vai trò và biên bản lỗi rõ ràng."
  },
  {
    id: "it3180_tq08_003", chapter: 8, topic: "SOLID",
    source: "Ôn tập khái niệm Ch.8 · LMS IT3180", type: "mc",
    q: "Phát biểu \"Phụ thuộc vào trừu tượng hóa, không phụ thuộc vào cài đặt cụ thể\" là nội dung của nguyên lý nào trong SOLID?",
    opts: [
      "Single Responsibility Principle",
      "Dependency Inversion Principle",
      "Liskov Substitution Principle",
      "Interface Segregation Principle"
    ],
    ans: 1,
    hint: "Chữ cái cuối cùng D trong bộ nguyên lý SOLID.",
    exp: "Đáp án đúng: <b>Dependency Inversion Principle</b>. Nguyên lý đảo ngược phụ thuộc (chữ D trong SOLID) yêu cầu cả mô-đun cấp cao lẫn cấp thấp đều phụ thuộc vào trừu tượng hóa (interface/abstract class) thay vì phụ thuộc trực tiếp vào lớp cài đặt cụ thể. Nhờ vậy hệ thống giảm ghép nối chặt (coupling), dễ mở rộng và dễ thay thế thành phần khi kiểm thử."
  },
  {
    id: "it3180_tq08_004", chapter: 8, topic: "Phong cách lập trình",
    source: "Ôn tập khái niệm Ch.8 · LMS IT3180", type: "mc",
    q: "Lợi ích thực tế lớn nhất của việc tuân thủ phong cách lập trình (programming style) tốt là gì?",
    opts: [
      "Làm mã nguồn dễ đọc hiểu, giảm chi phí bảo trì và rà soát",
      "Tự động loại bỏ mọi lỗi logic nghiệp vụ",
      "Làm giảm một nửa dung lượng bộ nhớ RAM khi chạy",
      "Thay thế hoàn toàn thiết kế kiến trúc"
    ],
    ans: 0,
    hint: "Mã nguồn được con người đọc nhiều hơn số lần viết ra.",
    exp: "Phong cách lập trình tốt giúp <b>Làm mã nguồn dễ đọc hiểu, giảm chi phí bảo trì và rà soát</b>."
  },

  // Ch.9 (4)
  {
    id: "it3180_tq09_001", chapter: 9, topic: "Kiểm thử phần mềm",
    source: "Ôn tập khái niệm Ch.9 · LMS IT3180", type: "mc",
    q: "Câu hỏi \"Chúng ta có đang xây dựng đúng sản phẩm mà khách hàng thực sự cần không?\" đại diện cho khái niệm nào?",
    opts: [
      "Verification",
      "Validation",
      "Profiling",
      "Refactoring"
    ],
    ans: 1,
    hint: "Đối chiếu với nhu cầu thực tế của người dùng, không chỉ tài liệu thiết kế.",
    exp: "<b>Validation</b> trả lời câu hỏi có đang xây dựng đúng sản phẩm khách hàng cần hay không."
  },
  {
    id: "it3180_tq09_002", chapter: 9, topic: "Kiểm thử hộp đen",
    source: "Ôn tập khái niệm Ch.9 · LMS IT3180", type: "ms",
    q: "Chọn TẤT CẢ các kỹ thuật thuộc nhóm kiểm thử hộp đen (Black-box testing):",
    opts: [
      "Phân lớp tương đương",
      "Phân tích giá trị biên",
      "Bảng quyết định",
      "Tính độ phức tạp Cyclomatic từ đồ thị CFG"
    ],
    ans: [0, 1, 2],
    hint: "Hộp đen không nhìn vào cấu trúc luồng điều khiển bên trong mã nguồn.",
    exp: "Ba kỹ thuật hộp đen đúng là <b>Phân lớp tương đương</b>, <b>Phân tích giá trị biên</b> và <b>Bảng quyết định</b>."
  },
  {
    id: "it3180_tq09_003", chapter: 9, topic: "Kiểm thử hộp trắng",
    source: "Ôn tập khái niệm Ch.9 · LMS IT3180", type: "mc",
    q: "Một đồ thị luồng điều khiển (CFG) liên thông có E = 12 cạnh và N = 10 đỉnh. Độ phức tạp Cyclomatic V(G) bằng bao nhiêu?",
    opts: [
      "2",
      "3",
      "4",
      "5"
    ],
    ans: 2,
    hint: "Áp dụng công thức V(G) = E - N + 2P với P = 1.",
    exp: "Ta có V(G) = 12 - 10 + 2(1) = <b>4</b>."
  },
  {
    id: "it3180_tq09_004", chapter: 9, topic: "Bảo trì phần mềm",
    source: "Ôn tập khái niệm Ch.9 · LMS IT3180", type: "mc",
    q: "Việc tu chỉnh phần mềm để hoạt động tương thích với phiên bản hệ điều hành mới hoặc quy định pháp luật mới thuộc loại bảo trì nào?",
    opts: [
      "Bảo trì sửa lỗi",
      "Bảo trì phòng ngừa",
      "Bảo trì cải tiến",
      "Bảo trì thích hợp"
    ],
    ans: 3,
    hint: "Tiếng Anh là Adaptive maintenance.",
    exp: "Thay đổi theo môi trường phần cứng, hệ điều hành hoặc quy định thuộc <b>Bảo trì thích hợp</b>."
  }
];
