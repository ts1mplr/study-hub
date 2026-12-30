window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};

window.STUDY_HUB_IT3120_DATA.oldExams = [
  {
    "id": "it3120_old_001",
    "chapter": 7,
    "topic": "Kiến trúc 3 tầng · Phụ thuộc giữa các lớp",
    "source": "Đề GK 20242 · Đề 1 · Q1",
    "type": "mc",
    "q": "Người ta viết ra lớp LoginView đại diện cho giao diện đồ hoạ của người dùng. Họ cũng viết ra lớp AccountModel đại diện cho tài khoản của người dùng. Họ cũng viết ra lớp LoginControl trong đó cài đặt các chức năng nghiệp vụ của hệ thống. Họ cũng viết ra lớp FileControl trong đó cài đặt chức năng lưu thông tin đăng nhập (username, password, token) vào ổ cứng của máy và mã hoá thông tin đó. Nếu chia các lớp trên vào 3 tầng: tầng cao nhất gần như không cần tương tác với phần cứng thiết bị, tầng thấp hơn có tương tác với phần cứng thiết bị và tầng cuối cùng bắt buộc phải tương tác với phần cứng thiết bị thì các đáp án dưới đây có đáp án nào đúng?",
    "opts": [
      "Lớp FileControl sẽ phải phụ thuộc vào LoginView",
      "Lớp LoginView sẽ phải phụ thuộc vào FileControl",
      "Lớp FileControl sẽ phải phụ thuộc AccountModel",
      "Tất cả các đáp án còn lại đều sai"
    ],
    "ans": 3,
    "hint": "Trong kiến trúc phân tầng chặt, tầng trên chỉ gọi tầng liền kề bên dưới; tầng dưới không phụ thuộc ngược lên tầng trên.",
    "exp": "Đáp án đúng: <b>Tất cả các đáp án còn lại đều sai</b>. Lớp lưu trữ <code>FileControl</code> chỉ nhận các dữ liệu cơ bản (<code>username, password, token</code>) nên không phụ thuộc ngược vào <code>LoginView</code> hay <code>AccountModel</code>, và tầng giao diện <code>LoginView</code> không gọi xuyên tầng trực tiếp xuống <code>FileControl</code> (phải đi qua <code>LoginControl</code>)."
  },
  {
    "id": "it3120_old_002",
    "chapter": 1,
    "topic": "Phân tích hệ thống · Trọng tâm",
    "source": "Đề GK 20242 · Đề 1 · Q2 · Đề GK 20242 · Đề 2 · Q2",
    "type": "mc",
    "q": "Phân tích hệ thống trong phát triển phần mềm hướng đối tượng tập trung vào điều gì?",
    "opts": [
      "Lập trình",
      "Hiểu bài toán và yêu cầu nghiệp vụ",
      "Kiểm thử hệ thống",
      "Tạo tài liệu hướng dẫn"
    ],
    "ans": 1,
    "hint": "Pha phân tích trả lời câu hỏi hệ thống cần làm GÌ (WHAT), chưa đi vào chi tiết cài đặt kỹ thuật (HOW).",
    "exp": "Đáp án đúng: <b>Hiểu bài toán và yêu cầu nghiệp vụ</b>. Giai đoạn phân tích tập trung khảo sát, hiểu rõ miền bài toán và các yêu cầu nghiệp vụ cần hệ thống đáp ứng trước khi chuyển sang thiết kế và lập trình."
  },
  {
    "id": "it3120_old_003",
    "chapter": 1,
    "topic": "UML 2.x · Phân nhóm biểu đồ",
    "source": "Đề GK 20242 · Đề 1 · Q3",
    "type": "mc",
    "q": "UML 2.x phân các loại biểu đồ thành bao nhiêu nhóm lớn?",
    "opts": [
      "1 nhóm",
      "2 nhóm: Cấu trúc và Hành vi",
      "3 nhóm: Cấu trúc, Hành vi và Triển khai",
      "4 nhóm: Phân tích, Thiết kế, Lập trình, Kiểm thử"
    ],
    "ans": 1,
    "hint": "Chuẩn OMG UML 2.x gồm 14 biểu đồ chia làm 2 nhánh chính.",
    "exp": "Đáp án đúng: <b>2 nhóm: Cấu trúc và Hành vi</b>. Chuẩn UML 2.x chia 14 loại biểu đồ thành 2 nhóm lớn: Biểu đồ cấu trúc (7 biểu đồ, bao gồm cả Deployment Diagram) và Biểu đồ hành vi (7 biểu đồ, trong đó có nhóm con Interaction Diagrams)."
  },
  {
    "id": "it3120_old_004",
    "chapter": 5,
    "topic": "Khái niệm Lớp (Class)",
    "source": "Đề GK 20242 · Đề 1 · Q4",
    "type": "mc",
    "q": "Trong mô hình hướng đối tượng, &quot;lớp&quot; (class) là gì?",
    "opts": [
      "Một tập hợp các đối tượng có hành vi khác nhau",
      "Một đơn vị lưu trữ dữ liệu",
      "Một khuôn mẫu cho các đối tượng chia sẻ cùng cấu trúc và hành vi",
      "Một phần mềm cụ thể"
    ],
    "ans": 2,
    "hint": "Lớp là bản thiết kế/khuôn mẫu (blueprint) để tạo ra các đối tượng (instance).",
    "exp": "Đáp án đúng: <b>Một khuôn mẫu cho các đối tượng chia sẻ cùng cấu trúc và hành vi</b>. Các đối tượng cùng thuộc một lớp chia sẻ chung thuộc tính (cấu trúc), thao tác (hành vi) và ngữ nghĩa."
  },
  {
    "id": "it3120_old_005",
    "chapter": 5,
    "topic": "Ký pháp UML · Quan hệ kế thừa",
    "source": "Đề GK 20242 · Đề 1 · Q5",
    "type": "mc",
    "q": "Trong UML, mối quan hệ &quot;kế thừa&quot; giữa các lớp được biểu diễn như thế nào?",
    "opts": [
      "Một đường thẳng liền",
      "Một đường mũi tên rỗng (open arrowhead)",
      "Một đường nét đứt",
      "Một đường mũi tên tô đậm"
    ],
    "ans": 1,
    "hint": "Quan hệ tổng quát hóa / kế thừa (generalization) trong UML dùng đường liền nối với đầu mũi tên tam giác rỗng chỉ về lớp cha.",
    "exp": "Đáp án đúng: <b>Một đường mũi tên rỗng (open arrowhead)</b>. Theo UML, quan hệ kế thừa giữa lớp con và lớp cha được vẽ bằng đường thẳng liền với đầu tam giác rỗng hướng về lớp cha."
  },
  {
    "id": "it3120_old_006",
    "chapter": 5,
    "topic": "Generalization vs Realization",
    "source": "Đề GK 20242 · Đề 1 · Q6",
    "type": "mc",
    "q": "Sự khác biệt lớn nhất giữa &quot;generalization&quot; và &quot;realization&quot; trong UML là gì?",
    "opts": [
      "Generalization cho phép kế thừa; Realization áp dụng cho interface",
      "Cả hai đều giống nhau",
      "Realization chỉ dùng trong database modeling",
      "Generalization dùng cho object, Realization dùng cho component"
    ],
    "ans": 0,
    "hint": "Generalization dùng đường liền tam giác rỗng (kế thừa lớp); Realization dùng đường nét đứt tam giác rỗng (cài đặt giao diện).",
    "exp": "Đáp án đúng: <b>Generalization cho phép kế thừa; Realization áp dụng cho interface</b>. Generalization (extends) thể hiện quan hệ kế thừa giữa lớp con và lớp cha, còn Realization (implements) thể hiện việc một lớp hiện thực hóa hợp đồng của một interface."
  },
  {
    "id": "it3120_old_007",
    "chapter": 3,
    "topic": "Mô hình hóa nghiệp vụ · Mục tiêu",
    "source": "Đề GK 20242 · Đề 1 · Q7",
    "type": "mc",
    "q": "Mục tiêu chính của mô hình hóa nghiệp vụ (Business Modeling) là gì?",
    "opts": [
      "Phát triển phần mềm nhanh hơn",
      "Hiểu và phân tích quy trình nghiệp vụ hiện tại",
      "Tạo giao diện người dùng hấp dẫn",
      "Lập trình cơ sở dữ liệu"
    ],
    "ans": 1,
    "hint": "Trước khi tự động hóa bằng phần mềm, nhóm phân tích cần hiểu cách tổ chức đang vận hành.",
    "exp": "Đáp án đúng: <b>Hiểu và phân tích quy trình nghiệp vụ hiện tại</b>. Mô hình hóa nghiệp vụ giúp nắm rõ cấu trúc tổ chức, vai trò và luồng công việc hiện tại làm nền tảng xác định yêu cầu hệ thống."
  },
  {
    "id": "it3120_old_008",
    "chapter": 3,
    "topic": "Business Object Model (BOM)",
    "source": "Đề GK 20242 · Đề 1 · Q8",
    "type": "mc",
    "q": "Business Object Model (BOM) mô tả điều gì trong mô hình nghiệp vụ?",
    "opts": [
      "Các đối tượng nghiệp vụ và mối quan hệ giữa chúng",
      "Các quy trình nghiệp vụ",
      "Các yêu cầu kỹ thuật",
      "Các thiết bị phần cứng"
    ],
    "ans": 0,
    "hint": "BOM tập trung vào khía cạnh cấu trúc (worker, entity, mối quan hệ) bên trong nghiệp vụ.",
    "exp": "Đáp án đúng: <b>Các đối tượng nghiệp vụ và mối quan hệ giữa chúng</b>. BOM biểu diễn các vai trò thực hiện nghiệp vụ (Business Worker), các thực thể nghiệp vụ (Business Entity) và cách chúng tương tác với nhau."
  },
  {
    "id": "it3120_old_009",
    "chapter": 3,
    "topic": "Business Actor vs System Actor",
    "source": "Đề GK 20242 · Đề 1 · Q9",
    "type": "mc",
    "q": "Đặc điểm nào sau đây phân biệt Business Actor với System Actor?",
    "opts": [
      "Business Actor luôn là người thật",
      "System Actor tương tác với hệ thống máy tính; Business Actor tương tác với nghiệp vụ",
      "Business Actor chỉ tồn tại trong hệ thống phần mềm",
      "Không có sự khác biệt"
    ],
    "ans": 1,
    "hint": "Hai khái niệm khác nhau về ranh giới tương tác: ranh giới doanh nghiệp/nghiệp vụ vs ranh giới hệ thống phần mềm.",
    "exp": "Đáp án đúng: <b>System Actor tương tác với hệ thống máy tính; Business Actor tương tác với nghiệp vụ</b>. Business Actor nằm ngoài tổ chức/quy trình nghiệp vụ, còn System Actor nằm ngoài hệ thống phần mềm và tương tác trực tiếp với nó."
  },
  {
    "id": "it3120_old_010",
    "chapter": 1,
    "topic": "Giai đoạn phân tích · Mục tiêu",
    "source": "Đề GK 20242 · Đề 1 · Q10",
    "type": "mc",
    "q": "Mục tiêu chính của giai đoạn phân tích trong phát triển hệ thống là gì?",
    "opts": [
      "Thiết kế cơ sở dữ liệu",
      "Lập trình hệ thống",
      "Hiểu yêu cầu và mô hình hóa hệ thống",
      "Viết tài liệu hướng dẫn sử dụng"
    ],
    "ans": 2,
    "hint": "Giai đoạn phân tích chuyển đổi nhu cầu thực tế thành mô hình phân tích rõ ràng.",
    "exp": "Đáp án đúng: <b>Hiểu yêu cầu và mô hình hóa hệ thống</b>. Phân tích hệ thống làm rõ yêu cầu chức năng, phi chức năng và xây dựng các mô hình nghiệp vụ/phân tích độc lập với giải pháp cài đặt."
  },
  {
    "id": "it3120_old_011",
    "chapter": 4,
    "topic": "Actor trong Use Case Diagram",
    "source": "Đề GK 20242 · Đề 1 · Q11",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Actor trong Use Case Diagram có thể là đối tượng nào?",
    "opts": [
      "Người dùng hệ thống",
      "Hệ thống bên ngoài",
      "Cả A và B",
      "Chỉ phần mềm hệ thống"
    ],
    "ans": 2,
    "hint": "Mọi vai trò nằm ngoài ranh giới hệ thống và trao đổi trực tiếp với hệ thống đều có thể là actor.",
    "exp": "Đáp án đúng: <b>Cả A và B</b>. Actor trong UML Use Case Diagram đại diện cho một vai trò bên ngoài hệ thống, có thể là người dùng, thiết bị phần cứng hoặc một hệ thống phần mềm bên ngoài."
  },
  {
    "id": "it3120_old_012",
    "chapter": 5,
    "topic": "Lớp phân tích BCE (Boundary-Control-Entity)",
    "source": "Đề GK 20242 · Đề 1 · Q12",
    "type": "mc",
    "q": "Khi phân tích hệ thống, việc phân loại lớp phân tích thành Boundary, Control và Entity nhằm mục đích gì?",
    "opts": [
      "Giảm số lượng lớp",
      "Tăng tốc độ lập trình",
      "Tăng tính tổ chức và rõ ràng của hệ thống",
      "Phân chia tài nguyên phần cứng"
    ],
    "ans": 2,
    "hint": "Mô hình BCE tách bạch giao tiếp, điều phối nghiệp vụ và dữ liệu miền bài toán.",
    "exp": "Đáp án đúng: <b>Tăng tính tổ chức và rõ ràng của hệ thống</b>. Phân tách lớp thành Boundary (biên/giao tiếp), Control (điều khiển luồng nghiệp vụ) và Entity (thực thể lưu trữ thông tin) giúp cô lập trách nhiệm và dễ bảo trì khi giao diện hoặc nghiệp vụ thay đổi."
  },
  {
    "id": "it3120_old_013",
    "chapter": 7,
    "topic": "Thiết kế kiến trúc · Mục tiêu",
    "source": "Đề GK 20242 · Đề 1 · Q13",
    "type": "mc",
    "q": "Mục tiêu chính của thiết kế kiến trúc hệ thống là gì?",
    "opts": [
      "Thiết kế giao diện người dùng",
      "Tối ưu hóa cơ sở dữ liệu",
      "Định hình cấu trúc tổng thể và các thành phần chính của hệ thống",
      "Lập trình chi tiết các module"
    ],
    "ans": 2,
    "hint": "Thiết kế kiến trúc nằm ở mức trừu tượng cao nhất của giai đoạn thiết kế.",
    "exp": "Đáp án đúng: <b>Định hình cấu trúc tổng thể và các thành phần chính của hệ thống</b>. Kiến trúc hệ thống xác định các tầng, phân hệ, thành phần chính, trách nhiệm và mối quan hệ giao tiếp giữa chúng."
  },
  {
    "id": "it3120_old_014",
    "chapter": 5,
    "topic": "Phân loại lớp BCE · Bài toán nhân sự",
    "source": "Đề GK 20242 · Đề 1 · Q14",
    "type": "mc",
    "q": "Một hệ thống quản lý nhân sự trong công ty. Có một usecase như sau: nhân viên mới (Employee) đăng ký vào hệ thống. Khi đăng ký thành công thì nhân viên đó sẽ được gán một mức lương, và việc gán này do nghiệp vụ xét lương (SalaryAssignment) tiến hành. Ngoài ra khi ấy chức năng đăng ký sẽ phải được gọi thêm chức năng gán người hướng dẫn. Người hướng dẫn đó phải thuộc nhóm nhân viên quản lý (Manager) ngoài ra nếu cứ 10 nhân viên mới sẽ có một người thanh tra (Inspector) để kiểm soát độc lập việc hướng dẫn của Manager. Việc xác định người hướng dẫn và người thanh tra thuộc về nghiệp vụ (GuideSupporter). Hãy xác định phát biểu nào đúng dưới đây",
    "opts": [
      "Employee là lớp thuộc nhóm điều khiển",
      "SalaryAssignment là lớp thuộc nhóm dữ liệu",
      "Trách nhiệm của lớp Manager là xác thực đăng nhập",
      "Lớp Inspector là lớp thuộc nhóm dữ liệu"
    ],
    "ans": 3,
    "hint": "Phân biệt vai trò thực thể (lưu thông tin đối tượng nghiệp vụ) với lớp điều khiển (thực thi quy trình/nghiệp vụ xét lương, gán người).",
    "exp": "Đáp án đúng: <b>Lớp Inspector là lớp thuộc nhóm dữ liệu</b>. <code>Employee</code>, <code>Manager</code> và <code>Inspector</code> đại diện cho các đối tượng/vai trò nghiệp vụ cần lưu trữ thông tin (Entity / nhóm dữ liệu), còn <code>SalaryAssignment</code> và <code>GuideSupporter</code> đảm nhận xử lý nghiệp vụ nên thuộc nhóm điều khiển (Control). <i>Lưu ý đính chính: bản PDF gốc có vết đánh dấu nhầm phương án SalaryAssignment.</i>"
  },
  {
    "id": "it3120_old_015",
    "chapter": 7,
    "topic": "Kiến trúc tổng thể · Vai trò",
    "source": "Đề GK 20242 · Đề 1 · Q15",
    "type": "mc",
    "q": "Khi thiết kế hệ thống, tại sao cần xác định kiến trúc tổng thể trước?",
    "opts": [
      "Để dễ viết hướng dẫn sử dụng",
      "Để lập trình viên tự do sáng tạo",
      "Để định hướng phát triển thống nhất và kiểm soát chất lượng",
      "Để quảng cáo sản phẩm"
    ],
    "ans": 2,
    "hint": "Kiến trúc là bộ khung quyết định trước khi nhiều nhóm cùng thiết kế chi tiết và cài đặt.",
    "exp": "Đáp án đúng: <b>Để định hướng phát triển thống nhất và kiểm soát chất lượng</b>. Xác định kiến trúc tổng thể sớm giúp các nhóm phát triển phối hợp thống nhất, kiểm soát các thuộc tính chất lượng (hiệu năng, bảo mật, khả năng mở rộng) và giảm rủi ro sửa đổi lớn về sau."
  },
  {
    "id": "it3120_old_016",
    "chapter": 7,
    "topic": "Thuộc tính chất lượng · Availability",
    "source": "Đề GK 20242 · Đề 1 · Q16",
    "type": "mc",
    "q": "Trong thiết kế kiến trúc hệ thống, yếu tố &quot;availability&quot; mô tả điều gì?",
    "opts": [
      "Khả năng thay đổi khi có yêu cầu mới",
      "Khả năng hệ thống duy trì hoạt động liên tục",
      "Khả năng tăng tốc độ truyền tải dữ liệu",
      "Khả năng bảo vệ khỏi tấn công mạng"
    ],
    "ans": 1,
    "hint": "Availability = tính sẵn sàng / khả dụng (thời gian uptime).",
    "exp": "Đáp án đúng: <b>Khả năng hệ thống duy trì hoạt động liên tục</b>. Availability đo tỷ lệ thời gian hệ thống sẵn sàng phục vụ người dùng khi có yêu cầu và khả năng khôi phục nhanh khi xảy ra sự cố."
  },
  {
    "id": "it3120_old_017",
    "chapter": 4,
    "topic": "Phân tích Use Case · Mục tiêu",
    "source": "Đề GK 20242 · Đề 1 · Q17",
    "type": "mc",
    "q": "Mục tiêu chính của phân tích Use Case là gì?",
    "opts": [
      "Thiết kế cơ sở dữ liệu",
      "Mô hình hóa các chức năng hệ thống từ góc nhìn người dùng",
      "Lập trình giao diện người dùng",
      "Viết tài liệu hướng dẫn sử dụng"
    ],
    "ans": 1,
    "hint": "Use Case tập trung vào giá trị và chức năng mà người dùng nhận được từ hệ thống.",
    "exp": "Đáp án đúng: <b>Mô hình hóa các chức năng hệ thống từ góc nhìn người dùng</b>. Phân tích Use Case giúp xác định phạm vi và mô tả các tương tác chức năng giữa tác nhân và hệ thống dưới dạng hộp đen."
  },
  {
    "id": "it3120_old_018",
    "chapter": 4,
    "topic": "Quan hệ Use Case · Extend",
    "source": "Đề GK 20242 · Đề 1 · Q18",
    "type": "mc",
    "q": "Một Use Case &quot;Base&quot; có mối quan hệ với một Use Case &quot;Extension&quot; thông qua cơ chế nào?",
    "opts": [
      "Include",
      "Extend",
      "Generalization",
      "Realization"
    ],
    "ans": 1,
    "hint": "Extension Use Case mở rộng có điều kiện cho Base Use Case.",
    "exp": "Đáp án đúng: <b>Extend</b>. Quan hệ <code>&lt;&lt;extend&gt;&gt;</code> cho phép một Use Case mở rộng (Extension) bổ sung hành vi tùy chọn/có điều kiện vào một Use Case cơ sở (Base) tại một extension point (mũi tên nét đứt đi từ Extension về Base)."
  },
  {
    "id": "it3120_old_019",
    "chapter": 4,
    "topic": "Đặc tả Use Case · Alternative Flow",
    "source": "Đề GK 20242 · Đề 1 · Q19",
    "type": "mc",
    "q": "Trong phân tích Use Case, &quot;Alternative Flow&quot; dùng để mô tả điều gì?",
    "opts": [
      "Các trường hợp giao tiếp với hệ thống khác",
      "Các trường hợp sử dụng giao diện khác",
      "Các kịch bản thực hiện khác với luồng chính",
      "Các chức năng không cần thiết"
    ],
    "ans": 2,
    "hint": "Luồng thay thế mô tả các nhánh rẽ hoặc ngoại lệ lệch khỏi luồng sự kiện chính.",
    "exp": "Đáp án đúng: <b>Các kịch bản thực hiện khác với luồng chính</b>. Alternative Flow ghi lại các nhánh xử lý hợp lệ khác hoặc các tình huống rẽ nhánh không đi theo kịch bản tiêu chuẩn (Main Flow)."
  },
  {
    "id": "it3120_old_020",
    "chapter": 4,
    "topic": "Đặc tả Use Case · Preconditions",
    "source": "Đề GK 20242 · Đề 1 · Q20",
    "type": "mc",
    "q": "Trong phân tích Use Case, mô tả các điều kiện tiền đề (Preconditions) nhằm mục đích gì?",
    "opts": [
      "Tăng độ dài tài liệu",
      "Định nghĩa trạng thái hệ thống trước khi thực hiện Use Case",
      "Giải thích chi tiết thuật toán xử lý",
      "Tạo cơ sở dữ liệu"
    ],
    "ans": 1,
    "hint": "Precondition là điều kiện bắt buộc phải thỏa trước khi kịch bản Use Case có thể bắt đầu.",
    "exp": "Đáp án đúng: <b>Định nghĩa trạng thái hệ thống trước khi thực hiện Use Case</b>. Điều kiện tiền đề (Preconditions) nêu rõ các giả định/trạng thái phải đúng trước khi tác nhân bắt đầu tương tác với Use Case (ví dụ: người dùng đã đăng nhập)."
  },
  {
    "id": "it3120_old_021",
    "chapter": 7,
    "topic": "Thiết kế hệ thống phần mềm · Thành phần",
    "source": "Đề GK 20242 · Đề 1 · Q21",
    "type": "mc",
    "q": "Thiết kế hệ thống phần mềm bao gồm yếu tố nào dưới đây?",
    "opts": [
      "Tài liệu hướng dẫn sử dụng",
      "Thành phần phần mềm và mối quan hệ giữa chúng",
      "Các thiết bị phần cứng",
      "Ngôn ngữ lập trình cụ thể"
    ],
    "ans": 1,
    "hint": "Bản chất của thiết kế là xác định cấu trúc (thành phần + quan hệ/giao tiếp).",
    "exp": "Đáp án đúng: <b>Thành phần phần mềm và mối quan hệ giữa chúng</b>. Thiết kế hệ thống phần mềm tập trung định nghĩa các thành phần (component, module, lớp) cùng trách nhiệm và cơ chế tương tác giữa chúng."
  },
  {
    "id": "it3120_old_022",
    "chapter": 7,
    "topic": "Nguyên lý thiết kế · Loose Coupling",
    "source": "Đề GK 20242 · Đề 1 · Q22",
    "type": "mc",
    "q": "Một nguyên lý thiết kế phần mềm tốt là gì?",
    "opts": [
      "Liên kết chặt chẽ giữa các thành phần",
      "Kết nối lỏng giữa các thành phần",
      "Tăng số lượng lớp đối tượng",
      "Phụ thuộc nhiều vào ngôn ngữ lập trình"
    ],
    "ans": 1,
    "hint": "Nguyên lý kinh điển: High Cohesion &amp; Low/Loose Coupling.",
    "exp": "Đáp án đúng: <b>Kết nối lỏng giữa các thành phần</b>. Kết nối lỏng (Low/Loose Coupling) giảm phụ thuộc lẫn nhau giữa các module, giúp thay đổi một thành phần ít ảnh hưởng dây chuyền sang các thành phần khác."
  },
  {
    "id": "it3120_old_023",
    "chapter": 8,
    "topic": "Nguyên lý OOD · Information Hiding",
    "source": "Đề GK 20242 · Đề 1 · Q23",
    "type": "mc",
    "q": "Thiết kế hướng đối tượng sử dụng nguyên tắc &quot;Information Hiding&quot; nhằm mục đích gì?",
    "opts": [
      "Bảo vệ dữ liệu nội bộ lớp",
      "Tiết kiệm bộ nhớ hệ thống",
      "Tăng tốc độ xử lý",
      "Tăng kích thước mã nguồn"
    ],
    "ans": 0,
    "hint": "Che giấu thông tin (Information Hiding) đi kèm với đóng gói (Encapsulation).",
    "exp": "Đáp án đúng: <b>Bảo vệ dữ liệu nội bộ lớp</b>. Information Hiding che giấu trạng thái và chi tiết cài đặt bên trong lớp, chỉ cho phép truy cập qua giao diện công khai để đảm bảo tính toàn vẹn dữ liệu và dễ thay đổi cài đặt."
  },
  {
    "id": "it3120_old_024",
    "chapter": 7,
    "topic": "Program to Interface, not to Implementation",
    "source": "Đề GK 20242 · Đề 1 · Q24",
    "type": "mc",
    "q": "Lợi ích của nguyên lý &quot;Program to Interface, not to Implementation&quot; là gì?",
    "opts": [
      "Tăng độ gắn kết giữa các thành phần",
      "Giảm khả năng mở rộng hệ thống",
      "Tăng tính linh hoạt và khả năng thay thế",
      "Giảm hiệu suất hệ thống"
    ],
    "ans": 2,
    "hint": "Phụ thuộc vào giao diện trừu tượng giúp dễ hoán đổi các cài đặt cụ thể.",
    "exp": "Đáp án đúng: <b>Tăng tính linh hoạt và khả năng thay thế</b>. Lập trình dựa trên interface giúp tách rời nơi sử dụng khỏi lớp cài đặt cụ thể, dễ dàng thay thế, mở rộng và viết unit test (mock)."
  },
  {
    "id": "it3120_old_025",
    "chapter": 4,
    "topic": "Thiết kế Use Case · Mục tiêu",
    "source": "Đề GK 20242 · Đề 1 · Q25",
    "type": "mc",
    "q": "Mục tiêu chính của thiết kế Use Case là gì?",
    "opts": [
      "Mô tả luồng sự kiện và hành vi hệ thống từ góc nhìn người dùng",
      "Thiết kế cơ sở dữ liệu",
      "Viết mã nguồn hệ thống",
      "Xác định giao diện người dùng"
    ],
    "ans": 0,
    "hint": "Use Case tập trung vào các bước tương tác để hoàn thành mục tiêu người dùng.",
    "exp": "Đáp án đúng: <b>Mô tả luồng sự kiện và hành vi hệ thống từ góc nhìn người dùng</b>. Tài liệu hóa Use Case làm rõ kịch bản chính, kịch bản phụ và kết quả hệ thống đáp ứng nhu cầu người dùng."
  },
  {
    "id": "it3120_old_026",
    "chapter": 4,
    "topic": "Đặc tả Use Case · Main Flow",
    "source": "Đề GK 20242 · Đề 1 · Q26",
    "type": "mc",
    "q": "Trong thiết kế Use Case, Main Flow mô tả?",
    "opts": [
      "Luồng lỗi",
      "Luồng hoạt động bình thường từ đầu đến kết thúc thành công",
      "Luồng xử lý dữ liệu phụ",
      "Luồng tương tác mạng"
    ],
    "ans": 1,
    "hint": "Main Flow còn gọi là Happy Path / Normal Flow.",
    "exp": "Đáp án đúng: <b>Luồng hoạt động bình thường từ đầu đến kết thúc thành công</b>. Main Flow mô tả chuỗi các bước chuẩn khi không có lỗi hay ngoại lệ xảy ra và mục tiêu của tác nhân được hoàn thành."
  },
  {
    "id": "it3120_old_027",
    "chapter": 4,
    "topic": "Đặc tả Use Case · Preconditions",
    "source": "Đề GK 20242 · Đề 1 · Q27",
    "type": "mc",
    "q": "Preconditions trong Use Case dùng để?",
    "opts": [
      "Xác định cách bố trí giao diện",
      "Thiết lập quyền truy cập dữ liệu",
      "Định nghĩa trạng thái yêu cầu trước khi Use Case bắt đầu",
      "Xác định các chức năng mở rộng"
    ],
    "ans": 2,
    "hint": "Precondition mô tả điều kiện cần có trước khi kích hoạt ca sử dụng.",
    "exp": "Đáp án đúng: <b>Định nghĩa trạng thái yêu cầu trước khi Use Case bắt đầu</b>. Preconditions ghi nhận các điều kiện mà hệ thống giả định đã được thỏa mãn trước khi luồng sự kiện bắt đầu."
  },
  {
    "id": "it3120_old_028",
    "chapter": 4,
    "topic": "Chất lượng Use Case · Dễ bảo trì",
    "source": "Đề GK 20242 · Đề 1 · Q28",
    "type": "mc",
    "q": "Use Case phải đạt tiêu chí nào dưới đây để dễ bảo trì?",
    "opts": [
      "Gắn liền chặt chẽ với giao diện đồ họa",
      "Liệt kê tất cả các thông báo lỗi",
      "Tập trung vào yêu cầu phần cứng",
      "Gắn với quy trình nghiệp vụ thay vì giao diện cụ thể"
    ],
    "ans": 3,
    "hint": "Giao diện thay đổi thường xuyên hơn nhiều so với mục tiêu nghiệp vụ cốt lõi.",
    "exp": "Đáp án đúng: <b>Gắn với quy trình nghiệp vụ thay vì giao diện cụ thể</b>. Viết Use Case theo kiểu thiết yếu (essential/black-box), tách khỏi chi tiết nút bấm hay layout UI, giúp tài liệu bền vững khi đổi giao diện."
  },
  {
    "id": "it3120_old_029",
    "chapter": 7,
    "topic": "Subsystem · Khái niệm",
    "source": "Đề GK 20242 · Đề 1 · Q29",
    "type": "mc",
    "q": "Subsystem trong thiết kế hệ thống là gì?",
    "opts": [
      "Một nhóm các thành phần thực hiện chung một chức năng lớn",
      "Một phần của giao diện người dùng",
      "Một cơ sở dữ liệu riêng biệt",
      "Một đoạn mã nguồn độc lập"
    ],
    "ans": 0,
    "hint": "Hệ thống lớn được phân rã thành các hệ thống con (subsystem) theo nhóm trách nhiệm nghiệp vụ.",
    "exp": "Đáp án đúng: <b>Một nhóm các thành phần thực hiện chung một chức năng lớn</b>. Subsystem gom các lớp/thành phần có liên quan chặt chẽ với nhau để đảm nhận một nhóm chức năng nghiệp vụ lớn trong hệ thống."
  },
  {
    "id": "it3120_old_030",
    "chapter": 7,
    "topic": "Subsystem · Thành phần bên trong",
    "source": "Đề GK 20242 · Đề 1 · Q30",
    "type": "mc",
    "q": "Một subsystem thường chứa những gì?",
    "opts": [
      "Một tập hợp các Actor",
      "Một bộ cơ sở dữ liệu độc lập",
      "Các thành phần liên quan để thực hiện chức năng nghiệp vụ lớn",
      "Chỉ một chức năng nhỏ"
    ],
    "ans": 2,
    "hint": "Actor nằm ngoài hệ thống; subsystem gom các thành phần bên trong có độ kết dính cao.",
    "exp": "Đáp án đúng: <b>Các thành phần liên quan để thực hiện chức năng nghiệp vụ lớn</b>. Bên trong mỗi subsystem là tập hợp các lớp, gói hoặc thành phần phối hợp thực hiện một mảng nghiệp vụ rõ ràng."
  },
  {
    "id": "it3120_old_031",
    "chapter": 7,
    "topic": "Phân chia Subsystem · Tiêu chí",
    "source": "Đề GK 20242 · Đề 1 · Q31",
    "type": "mc",
    "q": "Một tiêu chí quan trọng khi phân chia subsystem là gì?",
    "opts": [
      "Phân chia theo số lượng dòng mã",
      "Phân chia theo sở thích cá nhân",
      "Phân chia theo số lượng lập trình viên",
      "Phân chia theo mức độ thay đổi nghiệp vụ"
    ],
    "ans": 3,
    "hint": "Gom các phần hay thay đổi cùng nhau (volatility) giúp cô lập phạm vi ảnh hưởng.",
    "exp": "Đáp án đúng: <b>Phân chia theo mức độ thay đổi nghiệp vụ</b>. Tách subsystem theo tính biến đổi nghiệp vụ (volatility) giúp cô lập các thay đổi trong từng phân hệ, tránh ảnh hưởng dây chuyền sang các phần ổn định."
  },
  {
    "id": "it3120_old_032",
    "chapter": 7,
    "topic": "Giao diện Subsystem · Rủi ro phức tạp",
    "source": "Đề GK 20242 · Đề 1 · Q32",
    "type": "mc",
    "q": "Nếu một subsystem có nhiều giao diện phức tạp, điều đó dẫn tới vấn đề gì?",
    "opts": [
      "Dễ dàng mở rộng",
      "Tăng độ bảo mật hệ thống",
      "Giảm chi phí phát triển",
      "Tăng rủi ro lỗi tích hợp"
    ],
    "ans": 3,
    "hint": "Nhiều giao diện phức tạp đồng nghĩa với độ ghép nối (coupling) cao.",
    "exp": "Đáp án đúng: <b>Tăng rủi ro lỗi tích hợp</b>. Giao diện subsystem càng nhiều và phức tạp thì phụ thuộc giữa các nhóm/phân hệ càng lớn, kéo theo khó hiểu, khó kiểm thử và dễ phát sinh lỗi khi tích hợp."
  },
  {
    "id": "it3120_old_033",
    "chapter": 5,
    "topic": "Khái niệm Lớp trong thiết kế hướng đối tượng",
    "source": "Đề GK 20242 · Đề 1 · Q33",
    "type": "mc",
    "q": "Lớp (Class) trong thiết kế hướng đối tượng là gì?",
    "opts": [
      "Một bảng cơ sở dữ liệu",
      "Một đoạn mã nguồn",
      "Một khuôn mẫu định nghĩa thuộc tính và hành vi của đối tượng",
      "Một giao diện người dùng"
    ],
    "ans": 2,
    "hint": "Class định nghĩa cả dữ liệu (attribute) và hành vi (method/operation).",
    "exp": "Đáp án đúng: <b>Một khuôn mẫu định nghĩa thuộc tính và hành vi của đối tượng</b>. Một lớp mô tả cấu trúc dữ liệu (thuộc tính) và các thao tác (hành vi) mà mọi thể hiện (đối tượng) của nó sở hữu."
  },
  {
    "id": "it3120_old_034",
    "chapter": 5,
    "topic": "Quan hệ Association",
    "source": "Đề GK 20242 · Đề 1 · Q34",
    "type": "mc",
    "q": "Mối quan hệ &quot;Association&quot; giữa các lớp mô tả điều gì?",
    "opts": [
      "Một lớp kế thừa lớp khác",
      "Một lớp lưu trữ dữ liệu cho lớp khác",
      "Một lớp chứa một lớp khác",
      "Một lớp sử dụng dịch vụ của lớp khác"
    ],
    "ans": 3,
    "hint": "Kế thừa là generalization, còn một lớp chứa lớp khác là aggregation/composition.",
    "exp": "Đáp án đúng: <b>Một lớp sử dụng dịch vụ của lớp khác</b>. Trong các lựa chọn đã cho, Association biểu thị mối liên kết cấu trúc giúp đối tượng của hai lớp có thể biết và tương tác/gọi dịch vụ của nhau (khác với kế thừa và chứa bộ phận-tổng thể)."
  },
  {
    "id": "it3120_old_035",
    "chapter": 5,
    "topic": "Đa hình (Polymorphism)",
    "source": "Đề GK 20242 · Đề 1 · Q35",
    "type": "mc",
    "q": "&quot;Polymorphism&quot; trong thiết kế hướng đối tượng có ý nghĩa gì?",
    "opts": [
      "Tăng tốc độ chương trình",
      "Cho phép các đối tượng khác kiểu có thể được xử lý như cùng một kiểu thông qua giao diện chung",
      "Giảm số lượng lớp cần thiết",
      "Tối ưu hóa lưu trữ dữ liệu"
    ],
    "ans": 1,
    "hint": "Một thông điệp/giao diện chung nhưng nhiều cách hiện thực khác nhau tùy kiểu đối tượng.",
    "exp": "Đáp án đúng: <b>Cho phép các đối tượng khác kiểu có thể được xử lý như cùng một kiểu thông qua giao diện chung</b>. Đa hình giúp mã gọi chỉ làm việc với kiểu cha hoặc interface, còn hành vi thực tế được định đoạt động (dynamic binding) theo lớp con."
  },
  {
    "id": "it3120_old_036",
    "chapter": 8,
    "topic": "High Cohesion · Lợi ích",
    "source": "Đề GK 20242 · Đề 1 · Q36",
    "type": "mc",
    "q": "Lợi ích của việc thiết kế lớp với &quot;High Cohesion&quot; là gì?",
    "opts": [
      "Dễ bảo trì, dễ mở rộng, dễ hiểu",
      "Tăng sự phụ thuộc giữa các module",
      "Tăng độ phức tạp hệ thống",
      "Giảm tính mở rộng của hệ thống"
    ],
    "ans": 0,
    "hint": "Kết dính cao nghĩa là các phần trong lớp cùng phục vụ một trách nhiệm thống nhất.",
    "exp": "Đáp án đúng: <b>Dễ bảo trì, dễ mở rộng, dễ hiểu</b>. Một lớp có High Cohesion tập trung vào một trách nhiệm rõ ràng nên rất dễ đọc hiểu, tái sử dụng, kiểm thử và bảo trì."
  },
  {
    "id": "it3120_old_037",
    "chapter": 9,
    "topic": "Cơ sở dữ liệu · Khái niệm",
    "source": "Đề GK 20242 · Đề 1 · Q37",
    "type": "mc",
    "q": "Cơ sở dữ liệu (Database) là gì?",
    "opts": [
      "Một chương trình phần mềm",
      "Một tập hợp dữ liệu có tổ chức được lưu trữ và truy cập dễ dàng",
      "Một ngôn ngữ lập trình",
      "Một mạng máy tính"
    ],
    "ans": 1,
    "hint": "Phân biệt Database (tập dữ liệu có tổ chức) với DBMS (phần mềm quản trị CSDL).",
    "exp": "Đáp án đúng: <b>Một tập hợp dữ liệu có tổ chức được lưu trữ và truy cập dễ dàng</b>. Database là tập hợp dữ liệu có cấu trúc/liên kết được lưu trữ bền vững; còn phần mềm quản lý nó là Hệ quản trị CSDL (DBMS)."
  },
  {
    "id": "it3120_old_038",
    "chapter": 9,
    "topic": "Ánh xạ quan hệ 1-N sang CSDL",
    "source": "Đề GK 20242 · Đề 1 · Q38",
    "type": "mc",
    "q": "Quan hệ một-nhiều (One-to-Many) được mô hình hóa bằng cách nào?",
    "opts": [
      "Tạo bảng trung gian",
      "Dùng nhiều khóa chính",
      "Dùng khóa ngoại (Foreign Key) từ bảng con về bảng cha",
      "Gộp hai bảng lại"
    ],
    "ans": 2,
    "hint": "Bảng trung gian dùng cho N-N; còn 1-N đặt khóa ngoại ở phía &quot;nhiều&quot; (bảng con).",
    "exp": "Đáp án đúng: <b>Dùng khóa ngoại (Foreign Key) từ bảng con về bảng cha</b>. Trong mô hình quan hệ, liên kết 1-N được hiện thực bằng cách đặt khóa ngoại (FK) tại bảng phía nhiều (bảng con) tham chiếu tới khóa chính (PK) của bảng phía một (bảng cha)."
  },
  {
    "id": "it3120_old_039",
    "chapter": 9,
    "topic": "Thiết kế CSDL lớn · Yếu tố trọng tâm",
    "source": "Đề GK 20242 · Đề 1 · Q39",
    "type": "mc",
    "q": "Khi thiết kế cơ sở dữ liệu lớn, yếu tố nào sau đây đặc biệt quan trọng?",
    "opts": [
      "Khả năng mở rộng và hiệu suất truy vấn",
      "Số lượng lập trình viên",
      "Màu sắc giao diện nhập liệu",
      "Thiết kế giao diện người dùng"
    ],
    "ans": 0,
    "hint": "Dữ liệu lớn đòi hỏi tối ưu chỉ mục, phân vùng và khả năng scale.",
    "exp": "Đáp án đúng: <b>Khả năng mở rộng và hiệu suất truy vấn</b>. Khi quy mô dữ liệu tăng mạnh, thiết kế CSDL cần đảm bảo khả năng mở rộng (scalability) và tối ưu tốc độ truy vấn (indexing, partitioning, chuẩn hóa/phi chuẩn hóa hợp lý)."
  },
  {
    "id": "it3120_old_040",
    "chapter": 5,
    "topic": "Kế thừa & Thuộc tính lớp · Bài toán công trình",
    "source": "Đề GK 20242 · Đề 1 · Q40",
    "type": "mc",
    "q": "Theo em đâu là phát biểu đúng về mô tả biểu đồ lớp này: Một công trình (Build) có các thông số về diện tích (sqr kiểu double), số định danh (id kiểu String) và địa chỉ (adr kiểu String) và số người sống trong công trình (peo kiểu int). Một công trình xây dựng có thể là: (i) một căn phòng khép kín (Room) với thông số về số cửa sổ (wid kiểu int). (ii) một căn hộ cụ thể (Home) với thông số về số tầng (fls kiểu int). (iii) Một chung cư (Cond) là tập hợp nhiều Room bên trong. Chung cư có thông số về số tầng (fls) và số lượng Room trong một tầng. (iv) Khoảng không gian trống (Park) có thêm thông số về tỉ lệ bao phủ cây xanh bên trong diện tích đó (gre kiểu double).",
    "opts": [
      "Đối tượng của lớp Room sẽ chỉ có duy nhất thuộc tính wid.",
      "Đối tượng của lớp Home sẽ có thuộc tính fls và gre.",
      "Đối tượng của lớp Park sẽ chỉ có thuộc tính gre và sqr.",
      "Đối tượng Home sẽ có thể có các thuộc tính của Build"
    ],
    "ans": 3,
    "hint": "Room, Home, Cond, Park đều là lớp con kế thừa từ lớp cha Build.",
    "exp": "Đáp án đúng: <b>Đối tượng Home sẽ có thể có các thuộc tính của Build</b>. Vì <code>Home</code> kế thừa <code>Build</code> nên nó thừa hưởng các thuộc tính của <code>Build</code> (<code>sqr, id, adr, peo</code>) và bổ sung thuộc tính riêng <code>fls</code> (không có <code>gre</code> của <code>Park</code>). Tương tự, <code>Room</code> và <code>Park</code> cũng thừa hưởng đủ thuộc tính của <code>Build</code>."
  },
  {
    "id": "it3120_old_041",
    "chapter": 1,
    "topic": "Mục tiêu PTTK Hệ thống",
    "source": "Đề GK 20242 · Đề 2 · Q1",
    "type": "mc",
    "q": "Mục tiêu chính của phân tích và thiết kế hệ thống là gì?",
    "opts": [
      "Thu thập dữ liệu khách hàng",
      "Tạo phần mềm chạy thử",
      "Hiểu yêu cầu và xây dựng mô hình hệ thống",
      "Viết mã nguồn chương trình"
    ],
    "ans": 2,
    "hint": "Trọng tâm của PTTKHT là nắm yêu cầu và thiết lập bản thiết kế/mô hình trước khi lập trình.",
    "exp": "Đáp án đúng: <b>Hiểu yêu cầu và xây dựng mô hình hệ thống</b>. Phân tích và thiết kế chuyển hóa yêu cầu nghiệp vụ thành các mô hình rõ ràng, nhất quán làm cơ sở triển khai phần mềm."
  },
  {
    "id": "it3120_old_042",
    "chapter": 1,
    "topic": "UML · Ngôn ngữ mô hình hóa vs Phương pháp luận",
    "source": "Đề GK 20242 · Đề 2 · Q3",
    "type": "mc",
    "q": "Vì sao UML không được coi là phương pháp luận phát triển phần mềm?",
    "opts": [
      "Vì UML chỉ mô tả hệ thống, không quy định quy trình phát triển",
      "Vì UML không hỗ trợ mô hình hành vi",
      "Vì UML chỉ dành cho lập trình viên",
      "Vì UML không có biểu đồ cấu trúc"
    ],
    "ans": 0,
    "hint": "UML là ngôn ngữ ký pháp (modeling language), còn UP/RUP/Scrum mới là quy trình (process).",
    "exp": "Đáp án đúng: <b>Vì UML chỉ mô tả hệ thống, không quy định quy trình phát triển</b>. UML cung cấp hệ thống ký pháp và biểu đồ chuẩn hóa để trực quan hóa và đặc tả, nhưng không quy định trình tự các pha hay vai trò dự án như UP/Agile."
  },
  {
    "id": "it3120_old_043",
    "chapter": 5,
    "topic": "Thuộc tính (Attribute) của lớp",
    "source": "Đề GK 20242 · Đề 2 · Q4",
    "type": "mc",
    "q": "&quot;Thuộc tính&quot; (attribute) trong một lớp biểu diễn điều gì?",
    "opts": [
      "Hành động mà lớp thực hiện",
      "Dữ liệu hoặc đặc điểm của lớp",
      "Đối tượng con của lớp",
      "Một chức năng phụ của lớp"
    ],
    "ans": 1,
    "hint": "Phân biệt attribute (dữ liệu/trạng thái) với operation/method (hành vi).",
    "exp": "Đáp án đúng: <b>Dữ liệu hoặc đặc điểm của lớp</b>. Thuộc tính mô tả thông tin/trạng thái được lưu giữ bởi mỗi đối tượng thuộc lớp."
  },
  {
    "id": "it3120_old_044",
    "chapter": 5,
    "topic": "Quan hệ liên kết (Association)",
    "source": "Đề GK 20242 · Đề 2 · Q5",
    "type": "mc",
    "q": "Mối quan hệ &quot;liên kết&quot; (association) giữa các lớp thể hiện điều gì?",
    "opts": [
      "Một lớp kế thừa lớp khác.",
      "Các lớp có thuộc tính chung",
      "Các lớp tương tác và liên quan trong thực thi",
      "Các lớp hoàn toàn độc lập"
    ],
    "ans": 2,
    "hint": "Association nối hai lớp có mối liên hệ về mặt ngữ nghĩa hoặc cộng tác.",
    "exp": "Đáp án đúng: <b>Các lớp tương tác và liên quan trong thực thi</b>. Association mô tả mối liên hệ cấu trúc giữa các lớp cho phép các thể hiện của chúng giao tiếp hoặc tham chiếu lẫn nhau."
  },
  {
    "id": "it3120_old_045",
    "chapter": 5,
    "topic": "Aggregation vs Association",
    "source": "Đề GK 20242 · Đề 2 · Q6",
    "type": "mc",
    "q": "Trong mô hình hướng đối tượng, &quot;kết tập&quot; (aggregation) khác &quot;liên kết&quot; (association) như thế nào?",
    "opts": [
      "Kết tập mô tả sở hữu yếu, association mô tả sở hữu mạnh",
      "Kết tập mô tả sở hữu mạnh hơn association",
      "Không khác gì nhau",
      "Kết tập yêu cầu cùng tồn tại vật lý"
    ],
    "ans": 1,
    "hint": "Association không ngụ ý quan hệ bộ phận-tổng thể; Aggregation có ngữ nghĩa sở hữu yếu (whole-part).",
    "exp": "Đáp án đúng: <b>Kết tập mô tả sở hữu mạnh hơn association</b>. Association chỉ mô tả mối quan hệ ngang hàng chung giữa hai lớp, còn Aggregation (hình thoi rỗng) là dạng đặc biệt thể hiện quan hệ bộ phận – tổng thể với mức sở hữu yếu (đối tượng con vẫn có thể tồn tại độc lập; chỉ Composition mới đòi hỏi gắn chặt vòng đời)."
  },
  {
    "id": "it3120_old_046",
    "chapter": 3,
    "topic": "Mô hình nghiệp vụ · Thành phần",
    "source": "Đề GK 20242 · Đề 2 · Q7",
    "type": "mc",
    "q": "Thành phần nào dưới đây thuộc mô hình nghiệp vụ?",
    "opts": [
      "Lớp (Class)",
      "Use Case nghiệp vụ",
      "Deployment Diagram",
      "Mã nguồn chương trình"
    ],
    "ans": 1,
    "hint": "Business Modeling gồm Business Actor, Business Use Case, Business Worker, Business Entity.",
    "exp": "Đáp án đúng: <b>Use Case nghiệp vụ</b>. Business Use Case mô tả quy trình nghiệp vụ mang lại giá trị cho Business Actor, nằm ở mức mô hình nghiệp vụ trước khi đi vào thiết kế phần mềm hay triển khai."
  },
  {
    "id": "it3120_old_047",
    "chapter": 3,
    "topic": "Mô hình hóa nghiệp vụ · Nguồn thông tin",
    "source": "Đề GK 20242 · Đề 2 · Q8",
    "type": "mc",
    "q": "Ai là người chủ yếu chịu trách nhiệm cung cấp thông tin để xây dựng mô hình nghiệp vụ?",
    "opts": [
      "Lập trình viên",
      "Quản trị hệ thống",
      "Người dùng cuối và chuyên gia nghiệp vụ",
      "Kiểm thử viên"
    ],
    "ans": 2,
    "hint": "Ai là người hiểu rõ nhất quy trình vận hành thực tế của doanh nghiệp?",
    "exp": "Đáp án đúng: <b>Người dùng cuối và chuyên gia nghiệp vụ</b>. Các bên nắm rõ quy trình thực tế (domain experts, end-users/stakeholders) là nguồn thông tin chính khi thu thập và mô hình hóa nghiệp vụ."
  },
  {
    "id": "it3120_old_048",
    "chapter": 3,
    "topic": "Business Modeling · Giai đoạn SDLC",
    "source": "Đề GK 20242 · Đề 2 · Q9",
    "type": "mc",
    "q": "Business Modeling được sử dụng nhiều nhất trong giai đoạn nào của vòng đời phát triển hệ thống?",
    "opts": [
      "Thiết kế chi tiết",
      "Phân tích yêu cầu",
      "Triển khai hệ thống",
      "Bảo trì hệ thống"
    ],
    "ans": 1,
    "hint": "Hiểu nghiệp vụ diễn ra ở đầu dự án để làm cơ sở rút trích yêu cầu.",
    "exp": "Đáp án đúng: <b>Phân tích yêu cầu</b>. Mô hình hóa nghiệp vụ được thực hiện mạnh nhất ở giai đoạn đầu (tìm hiểu và phân tích yêu cầu) nhằm xác định đúng bài toán và phạm vi hệ thống."
  },
  {
    "id": "it3120_old_049",
    "chapter": 3,
    "topic": "Thu thập yêu cầu · Vai trò",
    "source": "Đề GK 20242 · Đề 2 · Q10",
    "type": "mc",
    "q": "Đối tượng nào thường chịu trách nhiệm thu thập và phân tích yêu cầu?",
    "opts": [
      "Lập trình viên",
      "Phân tích viên hệ thống",
      "Quản trị mạng",
      "Người kiểm thử"
    ],
    "ans": 1,
    "hint": "Vai trò System Analyst là cầu nối giữa khách hàng/nghiệp vụ và đội kỹ thuật.",
    "exp": "Đáp án đúng: <b>Phân tích viên hệ thống</b>. System Analyst chịu trách nhiệm phỏng vấn khách hàng, thu thập, phân tích và mô hình hóa các yêu cầu thành đặc tả hệ thống."
  },
  {
    "id": "it3120_old_050",
    "chapter": 4,
    "topic": "Primary Actor trong Use Case",
    "source": "Đề GK 20242 · Đề 2 · Q11",
    "type": "mc",
    "q": "&quot;Primary Actor&quot; trong Use Case Analysis là gì?",
    "opts": [
      "Người trực tiếp nhận giá trị từ hệ thống",
      "Người đứng ngoài hệ thống",
      "Hệ thống máy chủ",
      "Cơ sở dữ liệu backend"
    ],
    "ans": 0,
    "hint": "Primary Actor là người khởi tạo Use Case để đạt mục tiêu nghiệp vụ của chính họ.",
    "exp": "Đáp án đúng: <b>Người trực tiếp nhận giá trị từ hệ thống</b>. Tác nhân chính (Primary Actor) kích hoạt Use Case và là bên hưởng lợi/mục tiêu trực tiếp từ kết quả thực thi Use Case đó (tác nhân đứng ngoài hệ thống chung chung thì bao gồm cả Secondary Actor)."
  },
  {
    "id": "it3120_old_051",
    "chapter": 5,
    "topic": "Lớp Control trong mô hình BCE",
    "source": "Đề GK 20242 · Đề 2 · Q12",
    "type": "mc",
    "q": "Trong mô hình lớp phân tích, lớp Control chịu trách nhiệm gì?",
    "opts": [
      "Xử lý luồng điều khiển và nghiệp vụ",
      "Chỉ lưu trữ dữ liệu",
      "Giao tiếp người dùng",
      "Tương tác cơ sở dữ liệu trực tiếp"
    ],
    "ans": 0,
    "hint": "Boundary = giao tiếp ngoài, Entity = dữ liệu miền, Control = điều phối logic.",
    "exp": "Đáp án đúng: <b>Xử lý luồng điều khiển và nghiệp vụ</b>. Lớp Control điều phối sự tương tác giữa các lớp Boundary và Entity, đồng thời hiện thực hóa các quy tắc xử lý của ca sử dụng."
  },
  {
    "id": "it3120_old_052",
    "chapter": 5,
    "topic": "Phân loại lớp BCE · Account",
    "source": "Đề GK 20242 · Đề 2 · Q13",
    "type": "mc",
    "q": "Người ta muốn xây dựng chức năng đăng nhập trên app mobile. Như vậy họ cần viết ra giao diện đồ hoạ trong đó cho phép người dùng nhập username, password, nhấn nút Login hoặc nhấn nút Forgot password. Người phát triển cần khai báo lớp đại diện cho bảng Account trong CSDL của phía server. Người phát triển cũng cần khai báo lớp cài đặt các chức năng như: validate username và password, gửi https request đến server (ngoài các thông tin username, password còn có các thông tin khác như DeviceID, screensize, timestamp…), nhận dữ liệu từ server trả về, chuyển sang màn hình trang chủ nếu đăng nhập thành công, báo lỗi nếu server không cho đăng nhập… Vậy các đáp án dưới đây thì đáp án nào đúng?",
    "opts": [
      "Lớp đại diện cho một tài khoản Account là lớp thuộc nhóm boundary",
      "Lớp đại diện cho một tài khoản Account là lớp thuộc nhóm control",
      "Lớp đại diện cho một tài khoản Account là lớp thuộc nhóm entity",
      "Lớp đại diện cho một tài khoản Account là lớp thuộc cả nhóm control và boundary",
      "Tất cả đáp án còn lại đều sai"
    ],
    "ans": 2,
    "hint": "Account đại diện cho dữ liệu bảng tài khoản trong CSDL.",
    "exp": "Đáp án đúng: <b>Lớp đại diện cho một tài khoản Account là lớp thuộc nhóm entity</b>. Lớp <code>Account</code> biểu diễn cấu trúc dữ liệu nghiệp vụ cần lưu trữ lâu dài (ánh xạ tới bảng CSDL) nên thuộc nhóm Entity."
  },
  {
    "id": "it3120_old_053",
    "chapter": 3,
    "topic": "Yêu cầu phi chức năng · Scalability",
    "source": "Đề GK 20242 · Đề 2 · Q14",
    "type": "mc",
    "q": "Yếu tố nào sau đây thuộc về yêu cầu phi chức năng cần xét khi thiết kế kiến trúc?",
    "opts": [
      "Xử lý nghiệp vụ",
      "Tính mở rộng (scalability)",
      "Chức năng tìm kiếm dữ liệu",
      "Chức năng gửi email"
    ],
    "ans": 1,
    "hint": "Phi chức năng nói về thuộc tính chất lượng hệ thống (hiệu năng, bảo mật, mở rộng).",
    "exp": "Đáp án đúng: <b>Tính mở rộng (scalability)</b>. Ba lựa chọn còn lại đều là yêu cầu chức năng (hành vi nghiệp vụ cụ thể), còn scalability là yêu cầu phi chức năng ảnh hưởng trực tiếp tới quyết định kiến trúc."
  },
  {
    "id": "it3120_old_054",
    "chapter": 10,
    "topic": "Khái niệm Interface trong thiết kế hệ thống",
    "source": "Đề GK 20242 · Đề 2 · Q15",
    "type": "mc",
    "q": "Trong thiết kế hệ thống, thuật ngữ &quot;interface&quot; đề cập đến gì?",
    "opts": [
      "Phần giao diện người dùng",
      "Cách các thành phần hệ thống tương tác với nhau",
      "Một đoạn mã HTML",
      "Tên gọi phần mềm giao tiếp"
    ],
    "ans": 1,
    "hint": "Ở mức kiến trúc/lớp, interface định nghĩa hợp đồng giao tiếp giữa các thành phần.",
    "exp": "Đáp án đúng: <b>Cách các thành phần hệ thống tương tác với nhau</b>. Interface quy định tập các thao tác/hợp đồng (signature, protocol) mà một thành phần cung cấp hoặc yêu cầu khi tương tác với thành phần khác."
  },
  {
    "id": "it3120_old_055",
    "chapter": 7,
    "topic": "Loose Coupling · Lợi điểm",
    "source": "Đề GK 20242 · Đề 2 · Q16",
    "type": "mc",
    "q": "Một hệ thống có kiến trúc loose coupling (kết nối lỏng) có lợi điểm gì?",
    "opts": [
      "Thành phần phụ thuộc mạnh vào nhau",
      "Thay đổi một thành phần không ảnh hưởng lớn đến thành phần khác",
      "Tốc độ xử lý cao hơn mọi lúc",
      "Phụ thuộc hoàn toàn vào hệ điều hành"
    ],
    "ans": 1,
    "hint": "Giảm phụ thuộc giúp cô lập thay đổi và tăng khả năng bảo trì.",
    "exp": "Đáp án đúng: <b>Thay đổi một thành phần không ảnh hưởng lớn đến thành phần khác</b>. Kiến trúc kết nối lỏng cho phép sửa đổi, nâng cấp hoặc thay thế từng module độc lập mà hạn chế tối đa tác động dây chuyền."
  },
  {
    "id": "it3120_old_056",
    "chapter": 4,
    "topic": "Khái niệm Use Case",
    "source": "Đề GK 20242 · Đề 2 · Q17",
    "type": "mc",
    "q": "Một Use Case thường mô tả điều gì?",
    "opts": [
      "Giao diện đồ họa",
      "Một tập hợp các đối tượng",
      "Một chức năng hoặc kịch bản mà hệ thống cung cấp cho người dùng",
      "Một sơ đồ mạng"
    ],
    "ans": 2,
    "hint": "Use Case tập trung vào kịch bản sử dụng tạo ra giá trị cho tác nhân.",
    "exp": "Đáp án đúng: <b>Một chức năng hoặc kịch bản mà hệ thống cung cấp cho người dùng</b>. Mỗi Use Case ghi nhận một chuỗi tương tác mang lại kết quả có giá trị đo lường được cho một tác nhân."
  },
  {
    "id": "it3120_old_057",
    "chapter": 4,
    "topic": "Quan hệ Use Case · Include",
    "source": "Đề GK 20242 · Đề 2 · Q18",
    "type": "mc",
    "q": "&quot;Include&quot; trong Use Case Diagram mô tả điều gì?",
    "opts": [
      "Một Use Case chính bao gồm một Use Case phụ",
      "Một Use Case được thực hiện song song",
      "Một Use Case độc lập",
      "Một Use Case thay thế"
    ],
    "ans": 0,
    "hint": "Include thể hiện sự tái sử dụng bắt buộc phần hành vi chung.",
    "exp": "Đáp án đúng: <b>Một Use Case chính bao gồm một Use Case phụ</b>. Quan hệ <code>&lt;&lt;include&gt;&gt;</code> cho biết khi Use Case cơ sở chạy, nó luôn gọi đến Use Case được bao gồm (mũi tên nét đứt đi từ Base tới Included)."
  },
  {
    "id": "it3120_old_058",
    "chapter": 4,
    "topic": "Tiêu chí Use Case tốt",
    "source": "Đề GK 20242 · Đề 2 · Q19",
    "type": "mc",
    "q": "Một Use Case tốt cần đáp ứng tiêu chí nào sau đây?",
    "opts": [
      "Mô tả chi tiết mọi tình huống kỹ thuật",
      "Mô tả từ góc nhìn người dùng, rõ ràng và có thể kiểm chứng",
      "Chỉ liệt kê các API kỹ thuật",
      "Tập trung vào giao diện người dùng"
    ],
    "ans": 1,
    "hint": "Use Case phải dễ hiểu với cả khách hàng và là cơ sở cho kiểm thử chấp nhận.",
    "exp": "Đáp án đúng: <b>Mô tả từ góc nhìn người dùng, rõ ràng và có thể kiểm chứng</b>. Một Use Case chuẩn xác không sa đà chi tiết cài đặt/API, giúp stakeholder hiểu rõ và đội QA chuyển hóa trực tiếp thành kịch bản kiểm thử."
  },
  {
    "id": "it3120_old_059",
    "chapter": 4,
    "topic": "Đặc tả Use Case · Postconditions",
    "source": "Đề GK 20242 · Đề 2 · Q20 · Đề GK 20242 · Đề 2 · Q27",
    "type": "mc",
    "q": "&quot;Postconditions&quot; trong Use Case có vai trò gì?",
    "opts": [
      "Xác định trạng thái hệ thống sau khi hoàn thành Use Case",
      "Ghi nhận lỗi hệ thống",
      "Triển khai chương trình thực tế",
      "Lưu trữ các đối tượng tạm thời"
    ],
    "ans": 0,
    "hint": "Ngược với Preconditions (trạng thái trước), Postconditions nêu cam kết trạng thái sau.",
    "exp": "Đáp án đúng: <b>Xác định trạng thái hệ thống sau khi hoàn thành Use Case</b>. Postconditions mô tả những gì hệ thống đảm bảo đúng sau khi ca sử dụng kết thúc (ví dụ: đơn hàng đã được lưu ở trạng thái Chờ thanh toán)."
  },
  {
    "id": "it3120_old_060",
    "chapter": 5,
    "topic": "Thành phần của Lớp",
    "source": "Đề GK 20242 · Đề 2 · Q21",
    "type": "mc",
    "q": "Một lớp trong thiết kế hệ thống chứa những gì?",
    "opts": [
      "Chỉ dữ liệu",
      "Chỉ hành vi",
      "Dữ liệu và hành vi",
      "Các bảng cơ sở dữ liệu"
    ],
    "ans": 2,
    "hint": "Hướng đối tượng đóng gói cả trạng thái (attributes) và xử lý (operations).",
    "exp": "Đáp án đúng: <b>Dữ liệu và hành vi</b>. Khác với bảng CSDL chỉ lưu dữ liệu, một lớp (Class) kết hợp cả thuộc tính (dữ liệu) và phương thức (hành vi) thao tác trên dữ liệu đó."
  },
  {
    "id": "it3120_old_061",
    "chapter": 8,
    "topic": "High Cohesion · Định nghĩa",
    "source": "Đề GK 20242 · Đề 2 · Q22",
    "type": "mc",
    "q": "&quot;High Cohesion&quot; trong thiết kế lớp có nghĩa là gì?",
    "opts": [
      "Lớp thực hiện nhiều nhiệm vụ không liên quan",
      "Lớp tập trung vào một chức năng chính",
      "Lớp có rất nhiều thuộc tính",
      "Lớp phụ thuộc vào nhiều lớp khác"
    ],
    "ans": 1,
    "hint": "High Cohesion gắn liền với nguyên lý Đơn trách nhiệm (SRP).",
    "exp": "Đáp án đúng: <b>Lớp tập trung vào một chức năng chính</b>. Lớp có độ kết dính cao chỉ gom các thuộc tính và phương thức cùng phục vụ một trách nhiệm duy nhất."
  },
  {
    "id": "it3120_old_062",
    "chapter": 5,
    "topic": "Quan hệ Aggregation",
    "source": "Đề GK 20242 · Đề 2 · Q23",
    "type": "mc",
    "q": "Trong UML, mối quan hệ &quot;Aggregation&quot; giữa hai lớp mô tả điều gì?",
    "opts": [
      "Một lớp kế thừa lớp khác",
      "Một lớp bị ràng buộc tuyệt đối với lớp khác",
      "Một lớp là thành phần hợp thành của lớp khác, nhưng tồn tại độc lập",
      "Một lớp điều khiển tất cả hành động của lớp kia"
    ],
    "ans": 2,
    "hint": "Aggregation (hình thoi rỗng) = quan hệ toàn thể - bộ phận yếu.",
    "exp": "Đáp án đúng: <b>Một lớp là thành phần hợp thành của lớp khác, nhưng tồn tại độc lập</b>. Khác với Composition, trong Aggregation khi đối tượng chứa bị hủy thì đối tượng thành phần vẫn có thể tồn tại độc lập."
  },
  {
    "id": "it3120_old_063",
    "chapter": 7,
    "topic": "High Cohesion & Low Coupling · Mục tiêu",
    "source": "Đề GK 20242 · Đề 2 · Q24",
    "type": "mc",
    "q": "Tại sao nên thiết kế lớp có &quot;High Cohesion&quot; và &quot;Low Coupling&quot;?",
    "opts": [
      "Để tăng số lượng đối tượng trong hệ thống",
      "Để hệ thống dễ bảo trì, dễ mở rộng",
      "Để đơn giản hóa giao diện người dùng",
      "Để tối ưu hóa lưu trữ dữ liệu"
    ],
    "ans": 1,
    "hint": "Đây là cặp tiêu chí vàng đánh giá chất lượng cấu trúc thiết kế.",
    "exp": "Đáp án đúng: <b>Để hệ thống dễ bảo trì, dễ mở rộng</b>. High Cohesion làm mỗi lớp rõ ràng, gọn gàng còn Low Coupling giảm ảnh hưởng dây chuyền khi sửa đổi hoặc thay thế."
  },
  {
    "id": "it3120_old_064",
    "chapter": 4,
    "topic": "Đặc điểm Use Case tốt",
    "source": "Đề GK 20242 · Đề 2 · Q25",
    "type": "mc",
    "q": "Một Use Case tốt nên có đặc điểm gì?",
    "opts": [
      "Ngắn gọn, rõ ràng, tập trung vào hành vi người dùng",
      "Càng dài càng tốt",
      "Miêu tả chi tiết giao diện",
      "Tập trung vào các chi tiết kỹ thuật"
    ],
    "ans": 0,
    "hint": "Tránh viết lan man chi tiết UI hay thuật toán bên trong Use Case.",
    "exp": "Đáp án đúng: <b>Ngắn gọn, rõ ràng, tập trung vào hành vi người dùng</b>. Use Case súc tích và tập trung vào mục tiêu/hành vi của tác nhân giúp dễ đọc, dễ thống nhất và dễ kiểm thử."
  },
  {
    "id": "it3120_old_065",
    "chapter": 4,
    "topic": "Extension Points trong Use Case",
    "source": "Đề GK 20242 · Đề 2 · Q26",
    "type": "mc",
    "q": "Trong thiết kế Use Case, Extension Points là gì?",
    "opts": [
      "Các điểm kết thúc Use Case",
      "Các vị trí nơi các luồng mở rộng có thể gắn vào luồng chính",
      "Các điểm giao tiếp hệ thống",
      "Các lỗi hệ thống"
    ],
    "ans": 1,
    "hint": "Extension point là điểm neo bên trong Base Use Case cho quan hệ &lt;&lt;extend&gt;&gt;.",
    "exp": "Đáp án đúng: <b>Các vị trí nơi các luồng mở rộng có thể gắn vào luồng chính</b>. Trong đặc tả và biểu đồ Use Case, Extension Points chỉ định chính xác thời điểm/vị trí mà Use Case mở rộng có thể chèn hành vi tùy chọn."
  },
  {
    "id": "it3120_old_066",
    "chapter": 4,
    "topic": "Số lượng Use Case của Actor",
    "source": "Đề GK 20242 · Đề 2 · Q28",
    "type": "mc",
    "q": "Actor có thể tương tác với bao nhiêu Use Case?",
    "opts": [
      "Chỉ 1",
      "Bất kỳ số lượng nào",
      "Tối đa 3",
      "Tối đa 5"
    ],
    "ans": 1,
    "hint": "UML không đặt giới hạn số Use Case nối tới một Actor.",
    "exp": "Đáp án đúng: <b>Bất kỳ số lượng nào</b>. Một tác nhân có thể tham gia tương tác với bất kỳ số lượng ca sử dụng nào phù hợp với vai trò của nó trong hệ thống."
  },
  {
    "id": "it3120_old_067",
    "chapter": 7,
    "topic": "Mục tiêu phân chia Subsystem",
    "source": "Đề GK 20242 · Đề 2 · Q29",
    "type": "mc",
    "q": "Mục tiêu chính của việc phân chia hệ thống thành các subsystem là gì?",
    "opts": [
      "Giảm thời gian kiểm thử",
      "Tăng độ phức tạp hệ thống",
      "Dễ dàng quản lý, phát triển và bảo trì",
      "Giảm chi phí phần cứng"
    ],
    "ans": 2,
    "hint": "Chiến lược chia để trị (divide and conquer) trong kiến trúc phần mềm.",
    "exp": "Đáp án đúng: <b>Dễ dàng quản lý, phát triển và bảo trì</b>. Phân chia hệ thống lớn thành các subsystem giúp giảm độ phức tạp nhận thức, dễ phân công nhóm phát triển song song và cô lập bảo trì."
  },
  {
    "id": "it3120_old_068",
    "chapter": 7,
    "topic": "Ưu tiên khi thiết kế Subsystem",
    "source": "Đề GK 20242 · Đề 2 · Q30",
    "type": "mc",
    "q": "Khi thiết kế subsystem, yếu tố nào nên được ưu tiên?",
    "opts": [
      "Kết nối chặt chẽ giữa các subsystem",
      "Tách biệt tối đa các subsystem với nhau",
      "Tăng số lượng subsystem không giới hạn",
      "Gộp toàn bộ chức năng vào một subsystem"
    ],
    "ans": 1,
    "hint": "Đảm bảo các subsystem độc lập tương đối (low coupling) qua giao diện hẹp.",
    "exp": "Đáp án đúng: <b>Tách biệt tối đa các subsystem với nhau</b>. Các subsystem nên có độ phụ thuộc thấp (tách biệt tối đa về cài đặt nội bộ) và giao tiếp thông qua các giao diện rõ ràng."
  },
  {
    "id": "it3120_old_069",
    "chapter": 7,
    "topic": "Phân chia Subsystem theo Volatility",
    "source": "Đề GK 20242 · Đề 2 · Q31",
    "type": "mc",
    "q": "Tại sao việc phân chia subsystem theo tính biến đổi (volatility) lại quan trọng?",
    "opts": [
      "Để dễ phát hiện lỗi",
      "Để giảm khả năng mở rộng hệ thống",
      "Để tăng chi phí kiểm thử",
      "Để cô lập thay đổi và giảm ảnh hưởng dây chuyền"
    ],
    "ans": 3,
    "hint": "Phần hay thay đổi tách riêng khỏi phần ổn định.",
    "exp": "Đáp án đúng: <b>Để cô lập thay đổi và giảm ảnh hưởng dây chuyền</b>. Gom các yếu tố dễ thay đổi vào subsystem riêng giúp khi yêu cầu đổi mới, phần còn lại của hệ thống vẫn ổn định."
  },
  {
    "id": "it3120_old_070",
    "chapter": 7,
    "topic": "Hạn chế giao tiếp trực tiếp giữa các Subsystem",
    "source": "Đề GK 20242 · Đề 2 · Q32",
    "type": "mc",
    "q": "Tại sao cần hạn chế số lượng giao tiếp trực tiếp giữa các subsystem?",
    "opts": [
      "Để dễ dàng thay đổi subsystem mà không ảnh hưởng subsystem khác",
      "Để tăng độ gắn kết hệ thống",
      "Để giảm chi phí phần cứng",
      "Để tăng tốc độ lập trình"
    ],
    "ans": 0,
    "hint": "Càng ít điểm phụ thuộc chéo thì hệ thống càng dễ tiến hóa.",
    "exp": "Đáp án đúng: <b>Để dễ dàng thay đổi subsystem mà không ảnh hưởng subsystem khác</b>. Hạn chế giao tiếp trực tiếp giúp giảm coupling giữa các subsystem, dễ bảo trì và thay thế độc lập."
  },
  {
    "id": "it3120_old_071",
    "chapter": 5,
    "topic": "Thuộc tính (Attribute) của đối tượng",
    "source": "Đề GK 20242 · Đề 2 · Q33",
    "type": "mc",
    "q": "Một thuộc tính (Attribute) trong lớp biểu thị điều gì?",
    "opts": [
      "Hành động của lớp",
      "Dữ liệu hoặc trạng thái của đối tượng",
      "Một cơ sở dữ liệu phụ",
      "Một giao diện đồ họa"
    ],
    "ans": 1,
    "hint": "Giá trị các thuộc tính tại một thời điểm tạo nên trạng thái đối tượng.",
    "exp": "Đáp án đúng: <b>Dữ liệu hoặc trạng thái của đối tượng</b>. Thuộc tính lưu trữ giá trị đặc trưng xác định trạng thái của từng đối tượng thuộc lớp."
  },
  {
    "id": "it3120_old_072",
    "chapter": 5,
    "topic": "Đặc điểm của Aggregation",
    "source": "Đề GK 20242 · Đề 2 · Q34",
    "type": "mc",
    "q": "Trong thiết kế lớp, mối quan hệ &quot;Aggregation&quot; có đặc điểm gì?",
    "opts": [
      "Một lớp có thể tồn tại độc lập với lớp chứa nó",
      "Sự kết hợp chặt chẽ sống/chết cùng nhau",
      "Hai lớp hoàn toàn tách biệt",
      "Một lớp điều khiển mọi hành vi của lớp khác"
    ],
    "ans": 0,
    "hint": "Sống/chết cùng nhau là Composition, không phải Aggregation.",
    "exp": "Đáp án đúng: <b>Một lớp có thể tồn tại độc lập với lớp chứa nó</b>. Aggregation biểu thị quan hệ có chứa (has-a) lỏng lẻo: vòng đời của đối tượng thành phần không bị ràng buộc phải hủy theo đối tượng tổng thể."
  },
  {
    "id": "it3120_old_073",
    "chapter": 7,
    "topic": "SOLID · Single Responsibility Principle",
    "source": "Đề GK 20242 · Đề 2 · Q35",
    "type": "mc",
    "q": "Tại sao cần áp dụng nguyên tắc &quot;Single Responsibility&quot; khi thiết kế lớp?",
    "opts": [
      "Để lớp dễ bảo trì và thay đổi khi yêu cầu thay đổi",
      "Để lớp thực hiện nhiều chức năng cùng lúc",
      "Để tăng sự phụ thuộc giữa các lớp",
      "Để giảm tốc độ lập trình"
    ],
    "ans": 0,
    "hint": "SRP: Mỗi lớp chỉ nên có một lý do duy nhất để thay đổi.",
    "exp": "Đáp án đúng: <b>Để lớp dễ bảo trì và thay đổi khi yêu cầu thay đổi</b>. Áp dụng SRP giảm nguy cơ một sửa đổi nhỏ làm hỏng các trách nhiệm không liên quan nằm chung trong cùng một lớp."
  },
  {
    "id": "it3120_old_074",
    "chapter": 8,
    "topic": "Interface vs Abstract Class",
    "source": "Đề GK 20242 · Đề 2 · Q36",
    "type": "mc",
    "q": "Khi nào nên sử dụng Interface thay vì Abstract Class?",
    "opts": [
      "Khi cần cài đặt nhiều phương thức chung",
      "Khi cần định nghĩa hành vi mà nhiều lớp khác nhau có thể thực hiện",
      "Khi cần kế thừa dữ liệu",
      "Khi cần giảm số lượng lớp"
    ],
    "ans": 1,
    "hint": "Interface phù hợp để khai báo hợp đồng hành vi chung cho các lớp không cùng cây kế thừa.",
    "exp": "Đáp án đúng: <b>Khi cần định nghĩa hành vi mà nhiều lớp khác nhau có thể thực hiện</b>. Trong nhiều ngôn ngữ (như Java), một lớp chỉ kế thừa đơn một abstract class nhưng có thể cài đặt nhiều interface khác nhau."
  },
  {
    "id": "it3120_old_075",
    "chapter": 9,
    "topic": "Thiết kế CSDL · Mục tiêu chính",
    "source": "Đề GK 20242 · Đề 2 · Q37",
    "type": "mc",
    "q": "Mục tiêu chính của thiết kế cơ sở dữ liệu là gì?",
    "opts": [
      "Giảm thời gian lập trình",
      "Bảo đảm dữ liệu được lưu trữ chính xác và truy xuất hiệu quả",
      "Tối ưu hóa giao diện người dùng",
      "Thiết kế hệ thống mạng"
    ],
    "ans": 1,
    "hint": "Hai trụ cột thiết kế CSDL: tính toàn vẹn/chính xác dữ liệu và hiệu năng truy xuất.",
    "exp": "Đáp án đúng: <b>Bảo đảm dữ liệu được lưu trữ chính xác và truy xuất hiệu quả</b>. Thiết kế CSDL tốt giúp loại bỏ dư thừa/dị thường cập nhật, đảm bảo toàn vẹn và đáp ứng tốc độ truy vấn."
  },
  {
    "id": "it3120_old_076",
    "chapter": 7,
    "topic": "Thành phần kiến trúc hệ thống",
    "source": "Đề GK 20242 · Đề 2 · Q39",
    "type": "mc",
    "q": "Thành phần nào dưới đây KHÔNG phải là yếu tố của kiến trúc hệ thống?",
    "opts": [
      "Thành phần phần mềm (components)",
      "Giao diện lập trình ứng dụng (API)",
      "Yêu cầu phi chức năng",
      "Nội dung quảng cáo sản phẩm"
    ],
    "ans": 3,
    "hint": "Kiến trúc kỹ thuật không bao gồm tài liệu marketing/quảng cáo.",
    "exp": "Đáp án đúng: <b>Nội dung quảng cáo sản phẩm</b>. Các thành phần phần mềm, API và yêu cầu phi chức năng (NFR) đều là yếu tố trực tiếp định hình kiến trúc hệ thống."
  },
  {
    "id": "it3120_old_077",
    "chapter": 5,
    "topic": "Phân loại lớp BCE · Lớp xác thực dữ liệu",
    "source": "Đề GK 20242 · Đề 2 · Q40",
    "type": "mc",
    "q": "Người ta muốn xây dựng chức năng đăng nhập trên app mobile. Như vậy họ cần viết ra giao diện đồ hoạ trong đó cho phép người dùng nhập username, password, nhấn nút Login hoặc nhấn nút Forgot password. Người phát triển cần khai báo lớp đại diện cho bảng Account trong CSDL của phía server. Người phát triển cũng cần khai báo lớp cài đặt các chức năng như: validate username và password, gửi https request đến server (ngoài các thông tin username, password còn có các thông tin khác như DeviceID, screensize, timestamp…), nhận dữ liệu từ server trả về, chuyển sang màn hình trang chủ nếu đăng nhập thành công, báo lỗi nếu server không cho đăng nhập… Vậy các đáp án dưới đây thì đáp án nào đúng?",
    "opts": [
      "Lớp thực hiện xác thực dữ liệu người dùng nhập vào là lớp thuộc nhóm boundary",
      "Lớp thực hiện xác thực dữ liệu người dùng nhập vào là lớp thuộc nhóm control",
      "Lớp thực hiện xác thực dữ liệu người dùng nhập vào là lớp thuộc nhóm entity",
      "Lớp đại diện cho giao diện đồ hoạ là lớp thuộc cả nhóm entity và boundary",
      "Tất cả đáp án còn lại đều sai"
    ],
    "ans": 1,
    "hint": "Xử lý logic validate, gửi request và điều hướng màn hình thuộc trách nhiệm của lớp nào?",
    "exp": "Đáp án đúng: <b>Lớp thực hiện xác thực dữ liệu người dùng nhập vào là lớp thuộc nhóm control</b>. Lớp xử lý kiểm tra tính hợp lệ (validate), giao tiếp HTTPS tới máy chủ và điều phối chuyển màn hình đảm nhận logic điều khiển nghiệp vụ nên thuộc nhóm Control."
  },
  {
    "id": "it3120_old_078",
    "chapter": 5,
    "topic": "Giao diện trong Java · Quan hệ kế thừa",
    "source": "Đề GK 20242 · Đề 3 · Q1",
    "type": "mc",
    "q": "Theo em đâu là phát biểu đúng về mối quan hệ của giao diện ở ngôn ngữ Java:",
    "opts": [
      "Các giao diện có thể có quan hệ kế thừa (inheritance)",
      "Lớp có thể kế thừa giao diện (quan hệ inheritance).",
      "Lớp có thể kết tập bên trong giao diện (quan hệ aggregation).",
      "Giao diện không thể kết tập bên trong lớp (quan hệ aggregation).",
      "Lớp không thể cài đặt giao diện (quan hệ implement)."
    ],
    "ans": 0,
    "hint": "Trong Java: interface extends interface, class implements interface.",
    "exp": "Đáp án đúng: <b>Các giao diện có thể có quan hệ kế thừa (inheritance)</b>. Trong Java, một interface có thể kế thừa một hoặc nhiều interface khác bằng từ khóa <code>extends</code>; trong khi lớp hiện thực (implements) interface chứ không kế thừa (extends) interface."
  },
  {
    "id": "it3120_old_079",
    "chapter": 6,
    "topic": "UML · Biểu đồ mô tả hành vi động",
    "source": "Đề GK 20242 · Đề 3 · Q2",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong UML, biểu đồ nào thường được dùng để mô tả hành vi động của hệ thống?",
    "opts": [
      "Class Diagram",
      "Sequence Diagram",
      "Deployment Diagram",
      "Component Diagram",
      "Tất cả đều sai"
    ],
    "ans": 1,
    "hint": "Class, Deployment, Component đều thuộc nhóm biểu đồ cấu trúc (tĩnh).",
    "exp": "Đáp án đúng: <b>Sequence Diagram</b>. Sequence Diagram thuộc nhóm biểu đồ tương tác (nhánh Hành vi), thể hiện chuỗi thông điệp trao đổi giữa các đối tượng theo trình tự thời gian."
  },
  {
    "id": "it3120_old_080",
    "chapter": 7,
    "topic": "UML · Biểu đồ triển khai vật lý",
    "source": "Đề GK 20242 · Đề 3 · Q3",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong các loại biểu đồ UML, biểu đồ nào phù hợp nhất để mô tả cách các thành phần vật lý được phân phối trong hệ thống?",
    "opts": [
      "Activity Diagram",
      "Class Diagram",
      "Deployment Diagram",
      "Use Case Diagram",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Biểu đồ mô tả các nút phần cứng (node), thiết bị và artifact triển khai lên đó.",
    "exp": "Đáp án đúng: <b>Deployment Diagram</b>. Deployment Diagram mô hình hóa kiến trúc triển khai vật lý: các máy chủ/thiết bị (node), môi trường thực thi, đường truyền mạng và các thành phần/artifact được cài đặt trên từng node."
  },
  {
    "id": "it3120_old_081",
    "chapter": 7,
    "topic": "Phụ thuộc giữa các subsystem · Stereotype",
    "source": "Đề GK 20242 · Đề 3 · Q4",
    "type": "mc",
    "q": "Theo em đâu là phát biểu đúng",
    "opts": [
      "Nếu hai lớp ở hai hệ thống con thì chúng không được có quan hệ phụ thuộc dạng &lt;&lt;local&gt;&gt;",
      "Nếu hai lớp ở hai hệ thống con thì chúng không được có quan hệ phụ thuộc dạng &lt;&lt;parameter&gt;&gt;",
      "Nếu hai lớp ở hai hệ thống con thì chúng không được có quan hệ phụ thuộc dạng &lt;&lt;global&gt;&gt;",
      "Nếu hai lớp ở hai hệ thống con thì chúng không được có quan hệ phụ thuộc dạng &lt;&lt;self&gt;&gt;."
    ],
    "ans": 2,
    "hint": "Loại phụ thuộc nào phá vỡ tính đóng gói và gây ghép nối ngầm mạnh nhất giữa hai hệ thống con?",
    "exp": "Đáp án đúng: <b>Nếu hai lớp ở hai hệ thống con thì chúng không được có quan hệ phụ thuộc dạng &lt;&lt;global&gt;&gt;</b>. Phụ thuộc toàn cục (<code>&lt;&lt;global&gt;&gt;</code>) tạo ghép nối ngầm rất mạnh, làm hai hệ thống con không thể thay đổi hay kiểm thử độc lập; các phụ thuộc tường minh qua tham số (<code>&lt;&lt;parameter&gt;&gt;</code>) hoặc biến cục bộ được ưu tiên hơn."
  },
  {
    "id": "it3120_old_082",
    "chapter": 4,
    "topic": "Generalization trong UML Use Case",
    "source": "Đề GK 20242 · Đề 3 · Q5",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một &quot;tổng quát hóa&quot; (generalization) trong UML Usecase dùng để mô tả mối quan hệ nào?(Usecase)",
    "opts": [
      "Tất cả các đáp án khác đều sai",
      "Quan hệ kế thừa giữa lớp cha và lớp con",
      "Quan hệ cộng tác giữa đối tượng",
      "Quan hệ chia sẻ thuộc tính",
      "Quan hệ giữa hành vi và giao diện",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Trong Use Case Diagram, tổng quát hóa là giữa Use Case với Use Case hoặc Actor với Actor — không phải giữa các lớp.",
    "exp": "Đáp án đúng: <b>Tất cả các đáp án khác đều sai</b>. Trong biểu đồ Use Case, quan hệ tổng quát hóa (generalization) biểu thị quan hệ giữa hai Use Case (hoặc hai Actor) — trong đó phần tử con kế thừa và chuyên biệt hóa hành vi/vai trò của phần tử cha — chứ không phải giữa lớp cha/lớp con hay đối tượng."
  },
  {
    "id": "it3120_old_083",
    "chapter": 5,
    "topic": "Quan hệ Composition",
    "source": "Đề GK 20242 · Đề 3 · Q6",
    "type": "mc",
    "q": "&quot;Composition&quot; trong UML được đặc trưng bởi điều gì?",
    "opts": [
      "Quan hệ hợp tác lỏng lẻo",
      "Quan hệ sở hữu mạnh, sống-chết cùng nhau",
      "Quan hệ phản hồi tuần tự",
      "Quan hệ chỉ tồn tại lúc runtime"
    ],
    "ans": 1,
    "hint": "Composition vẽ bằng hình thoi đặc (filled diamond).",
    "exp": "Đáp án đúng: <b>Quan hệ sở hữu mạnh, sống-chết cùng nhau</b>. Trong Composition (hợp thành), đối tượng thành phần chỉ thuộc về duy nhất một đối tượng tổng thể và bị hủy khi đối tượng tổng thể bị hủy."
  },
  {
    "id": "it3120_old_084",
    "chapter": 3,
    "topic": "Lợi ích của mô hình hóa nghiệp vụ",
    "source": "Đề GK 20242 · Đề 3 · Q7",
    "type": "mc",
    "q": "Một lợi ích lớn của việc xây dựng mô hình nghiệp vụ là gì?",
    "opts": [
      "Giảm thời gian lập trình",
      "Giảm chi phí mua phần cứng",
      "Làm rõ quy trình kinh doanh và xác định điểm cải tiến",
      "Làm tăng kích thước cơ sở dữ liệu"
    ],
    "ans": 2,
    "hint": "Business Modeling giúp cả đội phân tích và doanh nghiệp nhìn chung một bức tranh quy trình.",
    "exp": "Đáp án đúng: <b>Làm rõ quy trình kinh doanh và xác định điểm cải tiến</b>. Mô hình hóa nghiệp vụ phát hiện nút thắt cổ chai, bước dư thừa và đảm bảo hệ thống mới phục vụ đúng giá trị kinh doanh."
  },
  {
    "id": "it3120_old_085",
    "chapter": 3,
    "topic": "Actor trong mô hình hóa nghiệp vụ",
    "source": "Đề GK 20242 · Đề 3 · Q8",
    "type": "mc",
    "q": "Trong mô hình hóa nghiệp vụ, &quot;actor&quot; là gì?",
    "opts": [
      "Một đối tượng vật lý trong hệ thống",
      "Một lớp lập trình",
      "Một bảng cơ sở dữ liệu",
      "Một vai trò tương tác với quy trình nghiệp vụ"
    ],
    "ans": 3,
    "hint": "Actor đại diện cho vai trò (role), không phải một cá nhân hay lớp cụ thể.",
    "exp": "Đáp án đúng: <b>Một vai trò tương tác với quy trình nghiệp vụ</b>. Business Actor là một vai trò nằm ngoài ranh giới nghiệp vụ tương tác với tổ chức (ví dụ: Khách hàng, Nhà cung cấp)."
  },
  {
    "id": "it3120_old_086",
    "chapter": 4,
    "topic": "Quan hệ Include trong Business Use Case Diagram",
    "source": "Đề GK 20242 · Đề 3 · Q9",
    "type": "mc",
    "q": "Trong một Business Use Case Diagram, mối quan hệ &quot;include&quot; mô tả điều gì?",
    "opts": [
      "Một hành vi bắt buộc được sử dụng chung",
      "Một hành vi mở rộng tùy chọn",
      "Một hành vi thay thế",
      "Một hành vi loại trừ"
    ],
    "ans": 0,
    "hint": "Include = bắt buộc dùng chung; Extend = mở rộng tùy chọn.",
    "exp": "Đáp án đúng: <b>Một hành vi bắt buộc được sử dụng chung</b>. Quan hệ <code>&lt;&lt;include&gt;&gt;</code> tách phần hành vi lặp lại ở nhiều ca sử dụng thành một ca sử dụng con luôn được gọi bắt buộc."
  },
  {
    "id": "it3120_old_087",
    "chapter": 4,
    "topic": "Essential Use Case vs Concrete Use Case",
    "source": "Đề GK 20242 · Đề 3 · Q10",
    "type": "mc",
    "q": "Sự khác biệt giữa &quot;Essential Use Case&quot; và &quot;Concrete Use Case&quot; là gì?",
    "opts": [
      "Concrete Use Case mang tính trừu tượng hơn",
      "Essential Use Case tập trung vào bản chất, không quan tâm giao diện",
      "Essential Use Case có chi tiết kỹ thuật",
      "Không có sự khác biệt"
    ],
    "ans": 1,
    "hint": "Essential = trừu tượng/độc lập công nghệ UI; Concrete = gắn với thao tác/giao diện cụ thể.",
    "exp": "Đáp án đúng: <b>Essential Use Case tập trung vào bản chất, không quan tâm giao diện</b>. Essential Use Case mô tả mục đích nghiệp vụ thuần túy, không nhắc tới nút bấm, hộp nhập hay công nghệ cài đặt; còn Concrete Use Case đi vào chi tiết tương tác thực tế."
  },
  {
    "id": "it3120_old_088",
    "chapter": 4,
    "topic": "Biểu đồ mô tả chức năng hệ thống",
    "source": "Đề GK 20242 · Đề 3 · Q11",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong phân tích hệ thống, biểu đồ nào thường dùng để mô tả chức năng hệ thống?",
    "opts": [
      "Deployment Diagram",
      "Business Object Diagram",
      "Use Case Diagram",
      "Component Diagram",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Mô hình hóa chức năng sử dụng biểu đồ ca sử dụng.",
    "exp": "Đáp án đúng: <b>Use Case Diagram</b>. Biểu đồ Use Case thể hiện tổng quan các chức năng (ca sử dụng) mà hệ thống cung cấp cùng các tác nhân tương tác với từng chức năng."
  },
  {
    "id": "it3120_old_089",
    "chapter": 4,
    "topic": "Quan hệ Extend trong Use Case",
    "source": "Đề GK 20242 · Đề 3 · Q12",
    "type": "mc",
    "q": "Khi mô hình hóa Use Case, mối quan hệ &quot;extend&quot; thể hiện điều gì?",
    "opts": [
      "Một chức năng bắt buộc phải thực hiện",
      "Một chức năng được thực hiện song song",
      "Một chức năng thay thế",
      "Một chức năng tùy chọn mở rộng cho Use Case chính"
    ],
    "ans": 3,
    "hint": "Extend chỉ được kích hoạt khi thỏa mãn điều kiện bảo vệ (guard condition).",
    "exp": "Đáp án đúng: <b>Một chức năng tùy chọn mở rộng cho Use Case chính</b>. Quan hệ <code>&lt;&lt;extend&gt;&gt;</code> mô tả hành vi bổ sung tùy chọn chỉ diễn ra tại extension point khi điều kiện xác định được thỏa mãn."
  },
  {
    "id": "it3120_old_090",
    "chapter": 7,
    "topic": "Kiến trúc nhiều lớp (Multi-layered)",
    "source": "Đề GK 20242 · Đề 3 · Q13",
    "type": "mc",
    "q": "Trong thiết kế kiến trúc, mô hình nhiều lớp (multi-layered architecture) thường gồm những lớp nào?",
    "opts": [
      "Giao diện người dùng, lớp xử lý nghiệp vụ, lớp dữ liệu",
      "Lớp mạng, lớp ứng dụng, lớp vật lý",
      "Lớp báo cáo, lớp điều khiển, lớp giao tiếp",
      "Lớp lưu trữ, lớp bảo mật, lớp trình diễn"
    ],
    "ans": 0,
    "hint": "Kiến trúc 3 tầng chuẩn của ứng dụng thông tin: Presentation – Business Logic – Data.",
    "exp": "Đáp án đúng: <b>Giao diện người dùng, lớp xử lý nghiệp vụ, lớp dữ liệu</b>. Đây là ba tầng kinh điển của kiến trúc phân tầng ứng dụng (Presentation, Business Logic/Domain, Data Access/Persistence)."
  },
  {
    "id": "it3120_old_091",
    "chapter": 7,
    "topic": "Tiêu chí kiến trúc phần mềm tốt",
    "source": "Đề GK 20242 · Đề 3 · Q14",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một kiến trúc phần mềm tốt cần thỏa mãn điều kiện nào dưới đây?",
    "opts": [
      "Phức tạp để khó sao chép",
      "Linh hoạt, mở rộng được và dễ bảo trì",
      "Càng ít lớp càng tốt",
      "Phụ thuộc vào nền tảng cụ thể",
      "Tất cả đều sai"
    ],
    "ans": 1,
    "hint": "Kiến trúc hướng đến khả năng thích ứng khi quy mô và yêu cầu thay đổi.",
    "exp": "Đáp án đúng: <b>Linh hoạt, mở rộng được và dễ bảo trì</b>. Một kiến trúc tốt cân bằng giữa các thuộc tính chất lượng, giảm phụ thuộc nền tảng và giúp hệ thống dễ dàng tiến hóa theo thời gian."
  },
  {
    "id": "it3120_old_092",
    "chapter": 7,
    "topic": "Mục tiêu xác định Subsystem",
    "source": "Đề GK 20242 · Đề 3 · Q16",
    "type": "mc",
    "q": "Một trong những mục tiêu chính khi xác định các Subsystem trong thiết kế kiến trúc là gì?",
    "opts": [
      "Tạo ra hệ thống nhiều lớp mạng",
      "Giảm số lượng lập trình viên cần thiết",
      "Tăng chi phí phát triển hệ thống",
      "Phân chia hệ thống thành các đơn vị quản lý dễ dàng hơn"
    ],
    "ans": 3,
    "hint": "Phân rã hệ thống phức tạp thành các đơn vị vừa tầm quản lý.",
    "exp": "Đáp án đúng: <b>Phân chia hệ thống thành các đơn vị quản lý dễ dàng hơn</b>. Chia nhỏ thành subsystem giúp dễ phân công, kiểm soát phụ thuộc, kiểm thử và bảo trì từng phần."
  },
  {
    "id": "it3120_old_093",
    "chapter": 4,
    "topic": "Luồng chính (Main Flow)",
    "source": "Đề GK 20242 · Đề 3 · Q18",
    "type": "mc",
    "q": "Khi mô tả Use Case, luồng chính (Main Flow) là gì?",
    "opts": [
      "Luồng xử lý tất cả các trường hợp ngoại lệ",
      "Luồng các bước thực hiện bình thường thành công",
      "Luồng phản hồi lỗi từ hệ thống",
      "Luồng giao diện đồ họa"
    ],
    "ans": 1,
    "hint": "Luồng ngoại lệ nằm ở Exception/Alternative Flow.",
    "exp": "Đáp án đúng: <b>Luồng các bước thực hiện bình thường thành công</b>. Main Flow thể hiện kịch bản phổ biến nhất khi mọi điều kiện đều thuận lợi và tác nhân đạt được mục tiêu."
  },
  {
    "id": "it3120_old_094",
    "chapter": 4,
    "topic": "Secondary Actor",
    "source": "Đề GK 20242 · Đề 3 · Q19",
    "type": "mc",
    "q": "Actor phụ (Secondary Actor) là gì trong một Use Case?",
    "opts": [
      "Actor chính tương tác đầu tiên với hệ thống",
      "Actor giám sát hệ thống",
      "Actor hỗ trợ để Use Case hoàn thành",
      "Actor dùng để thay thế Actor chính"
    ],
    "ans": 2,
    "hint": "Ví dụ: cổng thanh toán ngân hàng hỗ trợ Use Case Đặt hàng.",
    "exp": "Đáp án đúng: <b>Actor hỗ trợ để Use Case hoàn thành</b>. Secondary Actor (tác nhân phụ) cung cấp dịch vụ hoặc thông tin hỗ trợ hệ thống hoàn tất mục tiêu của Primary Actor (ví dụ: hệ thống SMS, cổng thanh toán)."
  },
  {
    "id": "it3120_old_095",
    "chapter": 4,
    "topic": "Use Case và Kiểm thử phần mềm",
    "source": "Đề GK 20242 · Đề 3 · Q20",
    "type": "mc",
    "q": "Tại sao việc phân tích kỹ lưỡng các Use Case lại giúp ích cho kiểm thử phần mềm sau này?",
    "opts": [
      "Vì Use Case tạo tài liệu hướng dẫn sử dụng",
      "Vì Use Case cung cấp cấu trúc cơ sở dữ liệu",
      "Vì Use Case mô tả chi tiết các thuật toán",
      "Vì Use Case định nghĩa các kịch bản để viết test case"
    ],
    "ans": 3,
    "hint": "Mỗi luồng chính/thay thế/ngoại lệ tương ứng trực tiếp với các ca kiểm thử chấp nhận.",
    "exp": "Đáp án đúng: <b>Vì Use Case định nghĩa các kịch bản để viết test case</b>. Các luồng Main Flow, Alternative Flow và Exception Flow cùng Pre/Postconditions là đầu vào trực tiếp để xây dựng test case mức hệ thống và UAT."
  },
  {
    "id": "it3120_old_096",
    "chapter": 7,
    "topic": "Low Coupling · Mục đích",
    "source": "Đề GK 20242 · Đề 3 · Q22",
    "type": "mc",
    "q": "&quot;Low Coupling&quot; giữa các lớp trong hệ thống nhằm mục đích gì?",
    "opts": [
      "Làm hệ thống phức tạp hơn",
      "Tăng khả năng tái sử dụng và bảo trì",
      "Giảm hiệu suất hệ thống",
      "Giảm số lượng lớp cần thiết"
    ],
    "ans": 1,
    "hint": "Ít phụ thuộc chéo → dễ tách ra tái sử dụng ở ngữ cảnh khác.",
    "exp": "Đáp án đúng: <b>Tăng khả năng tái sử dụng và bảo trì</b>. Khi các lớp kết nối lỏng với nhau, ta dễ kiểm thử độc lập, thay đổi ít gây lỗi lan truyền và tái sử dụng lại lớp ở các dự án/module khác."
  },
  {
    "id": "it3120_old_097",
    "chapter": 5,
    "topic": "Generalization trong thiết kế hệ thống",
    "source": "Đề GK 20242 · Đề 3 · Q23",
    "type": "mc",
    "q": "Trong thiết kế hệ thống, &quot;Generalization&quot; mô tả gì?",
    "opts": [
      "Một lớp sử dụng lớp khác",
      "Một đối tượng chứa đối tượng khác",
      "Một lớp kế thừa từ lớp trừu tượng",
      "Một quy trình nhập liệu"
    ],
    "ans": 2,
    "hint": "Generalization biểu diễn quan hệ is-a (kế thừa).",
    "exp": "Đáp án đúng: <b>Một lớp kế thừa từ lớp trừu tượng</b>. Generalization (tổng quát hóa/kế thừa) cho phép lớp con thừa kế cấu trúc và hành vi từ lớp cha (lớp tổng quát hoặc lớp trừu tượng)."
  },
  {
    "id": "it3120_old_098",
    "chapter": 7,
    "topic": "Dependency Injection",
    "source": "Đề GK 20242 · Đề 3 · Q24",
    "type": "mc",
    "q": "Khi thiết kế hệ thống, Dependency Injection hỗ trợ nguyên tắc nào?",
    "opts": [
      "High Cohesion",
      "Tight Binding",
      "High Coupling",
      "Low Coupling"
    ],
    "ans": 3,
    "hint": "Tiêm phụ thuộc từ bên ngoài thay vì tự tạo (new) đối tượng cụ thể bên trong lớp.",
    "exp": "Đáp án đúng: <b>Low Coupling</b>. Dependency Injection (DI) giúp lớp không phụ thuộc cứng vào cách khởi tạo lớp phụ thuộc cụ thể, giảm độ ghép nối và hỗ trợ dễ dàng thay thế/mock khi kiểm thử."
  },
  {
    "id": "it3120_old_099",
    "chapter": 4,
    "topic": "So sánh Include và Extend",
    "source": "Đề GK 20242 · Đề 3 · Q25",
    "type": "mc",
    "q": "Sự khác biệt giữa Include và Extend trong Use Case là gì?",
    "opts": [
      "Include tái sử dụng, Extend thêm hành vi tùy chọn",
      "Include mở rộng hành vi, Extend tái sử dụng",
      "Include và Extend giống hệt nhau",
      "Include dành cho Actor, Extend dành cho System"
    ],
    "ans": 0,
    "hint": "Include = bắt buộc dùng lại phần chung; Extend = chèn thêm khi thỏa điều kiện.",
    "exp": "Đáp án đúng: <b>Include tái sử dụng, Extend thêm hành vi tùy chọn</b>. <code>&lt;&lt;include&gt;&gt;</code> bắt buộc gọi để tái sử dụng hành vi chung, còn <code>&lt;&lt;extend&gt;&gt;</code> bổ sung hành vi tùy chọn có điều kiện tại extension point."
  },
  {
    "id": "it3120_old_100",
    "chapter": 4,
    "topic": "Khái niệm Actor trong thiết kế Use Case",
    "source": "Đề GK 20242 · Đề 3 · Q26",
    "type": "mc",
    "q": "Actor trong thiết kế Use Case là gì?",
    "opts": [
      "Một phần mềm hỗ trợ",
      "Một vai trò tương tác với hệ thống",
      "Một phần giao diện đồ họa",
      "Một bảng dữ liệu"
    ],
    "ans": 1,
    "hint": "Actor là một vai trò (role), có thể do người hoặc hệ thống ngoài đảm nhiệm.",
    "exp": "Đáp án đúng: <b>Một vai trò tương tác với hệ thống</b>. Một người dùng thực tế có thể đóng nhiều vai trò (Actor) khác nhau, và nhiều người có thể cùng đóng chung một Actor."
  },
  {
    "id": "it3120_old_101",
    "chapter": 5,
    "topic": "Phân tách trách nhiệm lớp Account (BCE)",
    "source": "Đề GK 20242 · Đề 3 · Q27",
    "type": "mc",
    "q": "Người ta muốn xây dựng chức năng đăng nhập trên app mobile. Như vậy họ cần viết ra giao diện đồ hoạ trong đó cho phép người dùng nhập username, password, nhấn nút Login hoặc nhấn nút Forgot password. Người phát triển cần khai báo lớp đại diện cho tài khoản Account. Người phát triển cũng cần khai báo lớp cài đặt các chức năng như: validate username và password, gửi https request đến server (ngoài các thông tin username, password còn có các thông tin khác như DeviceID, screensize, timestamp…), nhận dữ liệu từ server trả về, chuyển sang màn hình trang chủ nếu đăng nhập thành công, báo lỗi nếu server không cho đăng nhập… Vậy các đáp án dưới đây thì đáp án nào đúng?",
    "opts": [
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm xác thực dữ liệu",
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm gửi HTTP request đến server",
      "Tất cả các đáp án còn lại đều sai",
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm nhận dữ liệu từ server trả về",
      "Tất cả các hàm ở các đáp án đều cần có trong lớp đại diện tài khoản",
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm đổi màu nút Login nếu người dùng bắt đầu nhập dữ liệu vào ô username và password",
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm đổi màu nút Login nếu người dùng bắt đầu đè tay lên nút Login",
      "Người phát triển cần viết ra lớp đại diện tài khoản và trong lớp đó có hàm kiểm tra kết nối mạng của thiết bị"
    ],
    "ans": 2,
    "hint": "Account là lớp Entity — nó có nên chứa logic giao diện (đổi màu nút) hay logic mạng (HTTP, kiểm tra kết nối) không?",
    "exp": "Đáp án đúng: <b>Tất cả các đáp án còn lại đều sai</b>. Theo SRP và phân tách BCE, lớp Entity <code>Account</code> chỉ đại diện dữ liệu tài khoản; các thao tác đổi màu nút thuộc Boundary (UI), còn validate, gửi/nhận HTTP và kiểm tra mạng thuộc Control/Service."
  },
  {
    "id": "it3120_old_102",
    "chapter": 5,
    "topic": "Bản số (Multiplicity) · Bài toán sân chơi",
    "source": "Đề GK 20242 · Đề 3 · Q28",
    "type": "mc",
    "q": "Người ta tổ chức sân chơi cho các bé vào tham gia chơi. Sân chơi (Playground) có nhiều phòng chơi (Room), mỗi phòng chơi chỉ có chứa tối đa 5 trẻ (Child). Các trẻ sau khi vào mua vé (Ticket) vào được phép chọn lựa các phòng chơi nhất định. Nếu muốn chơi nhiều hơn số lượng phòng chơi đã xác định thì bố mẹ của bé (hoặc người giám hộ) phải trả thêm tiền. Hiện nay mỗi trẻ sau khi mua vé vào thì được phép chơi tối đa 7 phòng. Hãy xác định phát biểu nào đúng về liên kết giữa các đối tượng như sau:",
    "opts": [
      "Mỗi đối tượng Room có liên kết đến một vài đối tượng Playground",
      "Mỗi đối tượng Room có liên kết đến tối đa 2 đối tượng Ticket",
      "Mỗi đối tượng Playground có liên kết đến tối đa 7 đối tượng Room",
      "Mỗi đối tượng Room có liên kết đến tối đa 5 đối tượng Child."
    ],
    "ans": 3,
    "hint": "Đọc kỹ giới hạn số lượng nêu trực tiếp trong đề bài cho từng cặp đối tượng.",
    "exp": "Đáp án đúng: <b>Mỗi đối tượng Room có liên kết đến tối đa 5 đối tượng Child.</b> Đề nêu rõ mỗi phòng chơi chỉ chứa tối đa 5 trẻ (tức bản số phía <code>Child</code> là <code>0..5</code>). Số 7 là giới hạn số phòng tối đa của một trẻ/vé, không phải của sân chơi."
  },
  {
    "id": "it3120_old_103",
    "chapter": 7,
    "topic": "Biểu diễn Subsystem trong UML",
    "source": "Đề GK 20242 · Đề 3 · Q29",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong UML, subsystem thường được biểu diễn dưới dạng gì?",
    "opts": [
      "Một package",
      "Một class",
      "Một node",
      "Một actor",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Subsystem là một stereotype đặc biệt của gói/thành phần logic.",
    "exp": "Đáp án đúng: <b>Một package</b>. Trong UML, subsystem thường được biểu diễn như một package kèm stereotype <code>&lt;&lt;subsystem&gt;&gt;</code> (trong UML 2.x cũng có thể là component)."
  },
  {
    "id": "it3120_old_104",
    "chapter": 7,
    "topic": "Thiết kế giao diện Subsystem",
    "source": "Đề GK 20242 · Đề 3 · Q30",
    "type": "mc",
    "q": "Giao diện (interface) của subsystem nên được thiết kế như thế nào?",
    "opts": [
      "Càng nhiều phương thức càng tốt",
      "Càng đơn giản, rõ ràng càng tốt",
      "Ẩn toàn bộ chức năng",
      "Không cần thiết kế giao diện subsystem"
    ],
    "ans": 1,
    "hint": "Giao diện tối giản giúp giảm độ phụ thuộc và dễ hiểu khi tích hợp.",
    "exp": "Đáp án đúng: <b>Càng đơn giản, rõ ràng càng tốt</b>. Chỉ công bố những dịch vụ thực sự cần thiết qua giao diện gọn gàng, che giấu toàn bộ chi tiết nội bộ của subsystem."
  },
  {
    "id": "it3120_old_105",
    "chapter": 7,
    "topic": "High Cohesion ở mức Subsystem",
    "source": "Đề GK 20242 · Đề 3 · Q31",
    "type": "mc",
    "q": "Khi subsystem có mức kết dính nội bộ cao (high cohesion) thì điều gì xảy ra?",
    "opts": [
      "Subsystem khó bảo trì hơn",
      "Subsystem cần nhiều giao tiếp mạng",
      "Subsystem dễ hiểu, dễ bảo trì và dễ mở rộng",
      "Subsystem cần nhiều Actor hơn"
    ],
    "ans": 2,
    "hint": "Cũng giống như lớp, subsystem có cohesion cao thì tập trung rõ trách nhiệm.",
    "exp": "Đáp án đúng: <b>Subsystem dễ hiểu, dễ bảo trì và dễ mở rộng</b>. High cohesion giúp các thành phần bên trong subsystem gắn bó chặt về nghiệp vụ, tạo ranh giới rõ ràng và dễ tiến hóa."
  },
  {
    "id": "it3120_old_106",
    "chapter": 7,
    "topic": "Nguyên tắc phân chia Subsystem",
    "source": "Đề GK 20242 · Đề 3 · Q32",
    "type": "mc",
    "q": "Subsystem nên được phân chia dựa trên điều gì?",
    "opts": [
      "Theo các module giao diện người dùng",
      "Theo vị trí địa lý hoặc theo thời điểm bắt đầu cài đặt",
      "Theo nhóm phát triển",
      "Theo các chức năng nghiệp vụ chính"
    ],
    "ans": 3,
    "hint": "Cấu trúc subsystem nên phản ánh miền nghiệp vụ cốt lõi để bền vững.",
    "exp": "Đáp án đúng: <b>Theo các chức năng nghiệp vụ chính</b>. Phân chia theo chức năng/miền nghiệp vụ giúp subsystem có tính gắn kết cao và giảm giao tiếp chéo giữa các phần."
  },
  {
    "id": "it3120_old_107",
    "chapter": 5,
    "topic": "So sánh Aggregation và Composition",
    "source": "Đề GK 20242 · Đề 3 · Q34",
    "type": "mc",
    "q": "Sự khác biệt giữa Aggregation và Composition là gì?",
    "opts": [
      "Không có khác biệt",
      "Aggregation có quan hệ yếu hơn Composition",
      "Aggregation yêu cầu cùng tồn tại",
      "Composition cho phép các đối tượng độc lập"
    ],
    "ans": 1,
    "hint": "Aggregation = yếu (độc lập vòng đời); Composition = mạnh (phụ thuộc vòng đời).",
    "exp": "Đáp án đúng: <b>Aggregation có quan hệ yếu hơn Composition</b>. Trong Aggregation đối tượng con tồn tại độc lập với đối tượng cha; còn trong Composition đối tượng con bị ràng buộc chặt và bị hủy cùng đối tượng cha."
  },
  {
    "id": "it3120_old_108",
    "chapter": 7,
    "topic": "SOLID · Dependency Inversion Principle (DIP)",
    "source": "Đề GK 20242 · Đề 3 · Q35",
    "type": "mc",
    "shuffleOpts": false,
    "q": "“Dependency Inversion Principle&quot; (DIP) khuyến khích điều gì trong thiết kế lớp?",
    "opts": [
      "Lớp cấp thấp phụ thuộc vào lớp cấp cao",
      "Các lớp phụ thuộc trực tiếp vào nhau",
      "Lớp cấp cao và lớp cấp thấp phụ thuộc vào abstraction",
      "Các lớp cấp thấp điều khiển toàn bộ chương trình",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Chữ D trong SOLID: không phụ thuộc vào chi tiết cài đặt cụ thể mà phụ thuộc vào trừu tượng.",
    "exp": "Đáp án đúng: <b>Lớp cấp cao và lớp cấp thấp phụ thuộc vào abstraction</b>. DIP phát biểu cả module cấp cao lẫn module cấp thấp đều nên phụ thuộc vào trừu tượng (interface/abstract class), thay vì module cấp cao phụ thuộc trực tiếp vào module cấp thấp."
  },
  {
    "id": "it3120_old_109",
    "chapter": 7,
    "topic": "SOLID · Liskov Substitution Principle (LSP)",
    "source": "Đề GK 20242 · Đề 3 · Q36",
    "type": "mc",
    "q": "Nguyên lý &quot;Liskov Substitution Principle&quot; (LSP) yêu cầu gì?",
    "opts": [
      "Một lớp cha phải kế thừa lớp con",
      "Tất cả đều sai",
      "Một lớp con không cần thực hiện đầy đủ các hành vi của lớp cha",
      "Một lớp con có thể thay đổi hành vi lớp cha một cách tự do",
      "Một lớp con có thể thay thế lớp cha mà không làm thay đổi hành vi mong đợi của chương trình"
    ],
    "ans": 4,
    "hint": "Chữ L trong SOLID: tính đúng đắn hành vi khi thay thế subtype cho supertype.",
    "exp": "Đáp án đúng: <b>Một lớp con có thể thay thế lớp cha mà không làm thay đổi hành vi mong đợi của chương trình</b>. LSP đảm bảo tính hợp lệ về ngữ nghĩa của quan hệ kế thừa (is-a) trong OOP."
  },
  {
    "id": "it3120_old_110",
    "chapter": 9,
    "topic": "Mô hình quan hệ · Tổ chức dữ liệu",
    "source": "Đề GK 20242 · Đề 3 · Q37",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong mô hình quan hệ, dữ liệu được tổ chức dưới dạng nào?",
    "opts": [
      "Bảng (Tables)",
      "Đồ thị",
      "Cây",
      "Dòng mã lệnh",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "RDBMS tổ chức dữ liệu thành các quan hệ gồm hàng (tuple) và cột (attribute).",
    "exp": "Đáp án đúng: <b>Bảng (Tables)</b>. Mô hình dữ liệu quan hệ (Relational Model) biểu diễn dữ liệu dưới dạng các bảng hai chiều gồm các dòng (bản ghi) và cột (thuộc tính)."
  },
  {
    "id": "it3120_old_111",
    "chapter": 9,
    "topic": "Thiết kế CSDL · Bước đầu tiên",
    "source": "Đề GK 20242 · Đề 3 · Q38",
    "type": "mc",
    "q": "Khi thiết kế cơ sở dữ liệu, điều nào sau đây cần được xác định đầu tiên?",
    "opts": [
      "Giao diện người dùng",
      "Các bảng dữ liệu và mối quan hệ giữa chúng",
      "Các quy tắc lập trình",
      "Thiết kế báo cáo"
    ],
    "ans": 1,
    "hint": "Cấu trúc lược đồ (schema) là nền tảng của mọi truy vấn và báo cáo.",
    "exp": "Đáp án đúng: <b>Các bảng dữ liệu và mối quan hệ giữa chúng</b>. Trong thiết kế CSDL, việc xác định các thực thể/bảng, khóa chính và các mối quan hệ giữa chúng là bước nền tảng đầu tiên."
  },
  {
    "id": "it3120_old_112",
    "chapter": 9,
    "topic": "Indexing trong CSDL",
    "source": "Đề GK 20242 · Đề 3 · Q39",
    "type": "mc",
    "q": "Kỹ thuật &quot;Indexing&quot; trong cơ sở dữ liệu có tác dụng gì?",
    "opts": [
      "Làm chậm quá trình tìm kiếm",
      "Tăng kích thước file dữ liệu",
      "Tăng tốc độ truy vấn dữ liệu",
      "Xóa dữ liệu dư thừa"
    ],
    "ans": 2,
    "hint": "Index giống mục lục sách giúp tìm bản ghi nhanh thay vì quét toàn bộ bảng.",
    "exp": "Đáp án đúng: <b>Tăng tốc độ truy vấn dữ liệu</b>. Đánh chỉ mục (indexing) tạo cấu trúc dữ liệu phụ (như B-Tree, Hash) giúp tăng tốc tìm kiếm/lọc dữ liệu (đổi lại tốn thêm dung lượng và chi phí cập nhật khi ghi)."
  },
  {
    "id": "it3120_old_113",
    "chapter": 5,
    "topic": "Thiết kế kế thừa & Interface · Công ty an ninh",
    "source": "Đề GK 20242 · Đề 3 · Q40",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một nhân viên của công ty an ninh được phân loại là bảo vệ hoặc vệ sĩ. Nếu là bảo vệ thì họ chỉ được trông các nhà hàng, khách sạn, nhà kho. Mỗi địa điểm trên có từ 7 đến 12 người bảo vệ. Các vệ sĩ chỉ đi trông các yếu nhân. Mỗi yếu nhân cần có từ 3 đến 9 người vệ sĩ. Mọi nhóm bảo vệ và vệ sĩ đều có trưởng nhóm bảo vệ và trưởng nhóm vệ sĩ. Người ta xây dựng phần mềm xét thưởng cuối năm và các trưởng nhóm sẽ có mức thưởng lớn hơn nhân viên bình thường; nếu cùng làm tốt công việc thì trưởng nhóm vệ sĩ sẽ được thưởng cao hơn. Hãy xác định phát biểu nào đúng nhất về thiết kế của các lớp đại diện cho các đối tượng",
    "opts": [
      "Lớp bảo vệ có kế thừa lớp vệ sĩ",
      "Lớp trưởng nhóm vệ sĩ có kế thừa lớp bảo vệ",
      "Lớp bảo vệ và lớp trưởng nhóm vệ sĩ sẽ cùng cài đặt chung một giao diện. Lớp vệ sĩ và lớp trưởng nhóm bảo vệ sẽ cài đặt chung một giao diện khác",
      "Lớp trưởng nhóm kế thừa lớp nhân viên và trưởng nhóm bảo vệ sẽ cài đặt chung giao diện với lớp bảo vệ.",
      "Tất cả đều sai"
    ],
    "ans": 3,
    "hint": "Trưởng nhóm cũng là nhân viên; tránh kế thừa sai giữa bảo vệ và vệ sĩ, dùng interface để chia sẻ hợp đồng vai trò.",
    "exp": "Đáp án đúng: <b>Lớp trưởng nhóm kế thừa lớp nhân viên và trưởng nhóm bảo vệ sẽ cài đặt chung giao diện với lớp bảo vệ.</b> Vì trưởng nhóm là một loại nhân viên (is-a) nhưng có thể đảm nhận nghiệp vụ của đội bảo vệ hoặc đội vệ sĩ; dùng kế thừa cho cấp bậc và interface để chia sẻ khả năng nghiệp vụ giúp tránh bùng nổ kế thừa chéo sai ngữ nghĩa."
  },
  {
    "id": "it3120_old_114",
    "chapter": 1,
    "topic": "Phân tích hệ thống vs Thiết kế hệ thống",
    "source": "Đề GK 20242 · Đề 4 · Q2",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Khác biệt chính giữa phân tích hệ thống và thiết kế hệ thống là gì?",
    "opts": [
      "Phân tích lập trình hệ thống, thiết kế kiểm thử",
      "Phân tích xác định yêu cầu, thiết kế xác định giải pháp",
      "A và B đúng",
      "Phân tích cài đặt phần mềm, thiết kế bảo trì hệ thống",
      "D và F đúng",
      "Phân tích tạo giao diện người dùng, thiết kế viết tài liệu hướng dẫn",
      "Tất cả đều sai"
    ],
    "ans": 1,
    "hint": "Analysis = WHAT (yêu cầu), Design = HOW (giải pháp).",
    "exp": "Đáp án đúng: <b>Phân tích xác định yêu cầu, thiết kế xác định giải pháp</b>. Phân tích tập trung làm rõ bài toán cần giải quyết (WHAT), còn thiết kế xây dựng cấu trúc và giải pháp kỹ thuật đáp ứng yêu cầu đó (HOW)."
  },
  {
    "id": "it3120_old_115",
    "chapter": 1,
    "topic": "Mục tiêu thiết kế hệ thống",
    "source": "Đề GK 20242 · Đề 4 · Q3",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Khi thiết kế hệ thống, đâu là mục tiêu chính cần đạt được?",
    "opts": [
      "Mô hình hóa hệ thống dưới dạng tài liệu hướng dẫn sử dụng",
      "Mô hình hóa hệ thống để trình diễn marketing",
      "Mô hình hóa hệ thống đủ chi tiết để chuyển sang lập trình",
      "A và C đúng",
      "Mô hình hóa hệ thống để kiểm tra tính hợp lệ của yêu cầu khách hàng",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Đầu ra của pha Thiết kế là đầu vào trực tiếp của pha Thực thi/Lập trình.",
    "exp": "Đáp án đúng: <b>Mô hình hóa hệ thống đủ chi tiết để chuyển sang lập trình</b>. Bản thiết kế phải đặc tả đầy đủ kiến trúc, lớp, phương thức, CSDL và giao diện để lập trình viên hiện thực hóa chính xác."
  },
  {
    "id": "it3120_old_116",
    "chapter": 1,
    "topic": "Đặc trưng mô hình hóa hướng đối tượng",
    "source": "Đề GK 20242 · Đề 4 · Q4",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Đặc trưng chính của mô hình hóa hướng đối tượng là gì?",
    "opts": [
      "Chỉ tập trung vào dữ liệu",
      "Tập trung vào cơ sở dữ liệu",
      "A và B đúng",
      "Tập trung vào giao diện người dùng",
      "Tập trung vào các đối tượng và mối quan hệ giữa chúng"
    ],
    "ans": 4,
    "hint": "OO modeling nhìn hệ thống như tập đối tượng cộng tác với nhau.",
    "exp": "Đáp án đúng: <b>Tập trung vào các đối tượng và mối quan hệ giữa chúng</b>. Mô hình hóa hướng đối tượng biểu diễn bài toán bằng các đối tượng (kết hợp cả dữ liệu lẫn hành vi) cùng các mối quan hệ và tương tác thông điệp giữa chúng."
  },
  {
    "id": "it3120_old_117",
    "chapter": 5,
    "topic": "Định nghĩa Lớp (UML Booch/Rumbaugh/Jacobson)",
    "source": "Đề GK 20242 · Đề 4 · Q5",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một lớp được mô tả là tập các đối tượng chia sẻ cùng các:",
    "opts": [
      "Attributes, operations and relationships (mối quan hệ)",
      "A và C đúng",
      "Identity(đặc tính), behaviour and state (trạng thái)",
      "C và E đúng",
      "Attributes (thuộc tính), behaviour (hành vi) and operations (hành động)",
      "E và G đúng",
      "Relationships, operations and multiplicity (bản số)",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Định nghĩa chuẩn trong UML User Guide: same attributes, operations, relationships, and semantics (identity và state là riêng của từng đối tượng!).",
    "exp": "Đáp án đúng: <b>Attributes, operations and relationships (mối quan hệ)</b>. Theo định nghĩa chuẩn UML (Booch, Rumbaugh, Jacobson), mỗi đối tượng có identity và state riêng, còn các đối tượng cùng một lớp chia sẻ chung attributes, operations, relationships và semantics."
  },
  {
    "id": "it3120_old_118",
    "chapter": 5,
    "topic": "Mô hình hóa hướng đối tượng · Trọng tâm quản lý",
    "source": "Đề GK 20242 · Đề 4 · Q6",
    "type": "mc",
    "q": "Mô hình hóa hướng đối tượng ưu tiên quản lý những gì?",
    "opts": [
      "Quản lý dữ liệu trong cơ sở dữ liệu",
      "Quản lý hành vi và trạng thái của đối tượng",
      "Quản lý hệ thống mạng",
      "Quản lý báo cáo người dùng"
    ],
    "ans": 1,
    "hint": "Mỗi đối tượng đóng gói cả trạng thái (state) và hành vi (behavior).",
    "exp": "Đáp án đúng: <b>Quản lý hành vi và trạng thái của đối tượng</b>. Cách tiếp cận hướng đối tượng gắn kết chặt dữ liệu (trạng thái) với các thao tác (hành vi) ngay trong từng đối tượng."
  },
  {
    "id": "it3120_old_119",
    "chapter": 3,
    "topic": "Biểu đồ trong mô hình hóa nghiệp vụ",
    "source": "Đề GK 20242 · Đề 4 · Q7",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Biểu đồ nào dùng phổ biến trong mô hình hóa nghiệp vụ?",
    "opts": [
      "Class Diagram",
      "Sequence Diagram",
      "Business Use Case Diagram",
      "Deployment Diagram",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Business Modeling dùng Business Use Case Diagram và Activity Diagram.",
    "exp": "Đáp án đúng: <b>Business Use Case Diagram</b>. Biểu đồ Business Use Case giúp nhận diện các quy trình nghiệp vụ cốt lõi và các tác nhân nghiệp vụ (Business Actor) ở mức tổng quan."
  },
  {
    "id": "it3120_old_120",
    "chapter": 3,
    "topic": "Business Use Case vs System Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q8",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Business Use Case và System Use Case khác nhau chủ yếu ở đâu?",
    "opts": [
      "Loại actor tương tác",
      "Loại biểu đồ sử dụng",
      "Ngôn ngữ lập trình",
      "Phạm vi mô tả",
      "Tất cả đều sai"
    ],
    "ans": 3,
    "hint": "Business UC mô tả quy trình toàn doanh nghiệp; System UC thu hẹp trong ranh giới phần mềm.",
    "exp": "Đáp án đúng: <b>Phạm vi mô tả</b>. Business Use Case bao quát toàn bộ quy trình nghiệp vụ của tổ chức (kể cả thao tác thủ công), còn System Use Case chỉ giới hạn ở những tương tác bên trong phạm vi hệ thống phần mềm."
  },
  {
    "id": "it3120_old_121",
    "chapter": 4,
    "topic": "Thành phần chính của Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q9",
    "type": "mc",
    "q": "Một Use Case bao gồm những thành phần chính nào?",
    "opts": [
      "Tên, tác nhân liên quan, luồng sự kiện",
      "Mã nguồn chương trình",
      "Sơ đồ kiến trúc mạng",
      "Các thiết bị phần cứng liên quan"
    ],
    "ans": 0,
    "hint": "Đặc tả Use Case xoay quanh tên gọi, actor và các luồng tương tác.",
    "exp": "Đáp án đúng: <b>Tên, tác nhân liên quan, luồng sự kiện</b>. Các yếu tố cốt lõi mô tả một ca sử dụng gồm tên (động từ + bổ ngữ), tác nhân chính/phụ, tiền/hậu điều kiện và các luồng sự kiện."
  },
  {
    "id": "it3120_old_122",
    "chapter": 3,
    "topic": "Business Worker",
    "source": "Đề GK 20242 · Đề 4 · Q10",
    "type": "mc",
    "q": "Khi mô hình hóa quy trình nghiệp vụ, một &quot;Business Worker&quot; là gì?",
    "opts": [
      "Một tác nhân ngoài hệ thống",
      "Một vai trò chịu trách nhiệm thực hiện một phần quy trình nghiệp vụ",
      "Một yêu cầu khách hàng",
      "Một thiết bị máy tính hỗ trợ xử lý nghiệp vụ"
    ],
    "ans": 1,
    "hint": "Business Actor ở bên ngoài nghiệp vụ, còn Business Worker ở bên trong tổ chức.",
    "exp": "Đáp án đúng: <b>Một vai trò chịu trách nhiệm thực hiện một phần quy trình nghiệp vụ</b>. Business Worker là nhân sự/vai trò nội bộ của tổ chức tương tác với Business Actor và xử lý các Business Entity."
  },
  {
    "id": "it3120_old_123",
    "chapter": 5,
    "topic": "Mục đích mô hình hóa Analysis Classes",
    "source": "Đề GK 20242 · Đề 4 · Q11",
    "type": "mc",
    "q": "Khi phân tích hệ thống, mục đích chính của mô hình hóa các lớp phân tích (Analysis Classes) là gì?",
    "opts": [
      "Tối ưu hóa cơ sở dữ liệu",
      "Tạo khuôn mẫu thiết kế phần mềm",
      "Gắn kết chức năng với các đối tượng",
      "Triển khai hệ thống thực tế"
    ],
    "ans": 2,
    "hint": "Analysis Classes giúp phân bổ trách nhiệm của Use Case lên các lớp Boundary/Control/Entity.",
    "exp": "Đáp án đúng: <b>Gắn kết chức năng với các đối tượng</b>. Mô hình lớp phân tích giúp chuyển từ yêu cầu chức năng (Use Case) sang cấu trúc đối tượng bằng cách gán trách nhiệm hành vi và dữ liệu cho các lớp phân tích."
  },
  {
    "id": "it3120_old_124",
    "chapter": 1,
    "topic": "Mục tiêu mô hình phân tích hướng đối tượng",
    "source": "Đề GK 20242 · Đề 4 · Q12",
    "type": "mc",
    "q": "Trong quá trình phân tích, việc sử dụng mô hình phân tích hướng đối tượng chủ yếu nhằm:",
    "opts": [
      "Xác định cơ sở dữ liệu",
      "Đảm bảo tốc độ hệ thống",
      "Tạo sơ đồ vật lý hệ thống",
      "Xây dựng mô hình hệ thống dễ hiểu, dễ thiết kế"
    ],
    "ans": 3,
    "hint": "Mô hình phân tích là cầu nối trừu tượng từ yêu cầu sang thiết kế.",
    "exp": "Đáp án đúng: <b>Xây dựng mô hình hệ thống dễ hiểu, dễ thiết kế</b>. Mô hình phân tích trừu tượng hóa chi tiết kỹ thuật, giúp hiểu rõ nghiệp vụ và chuyển tiếp thuận lợi sang giai đoạn thiết kế."
  },
  {
    "id": "it3120_old_125",
    "chapter": 5,
    "topic": "Cụm từ biểu diễn Tổng quát hóa",
    "source": "Đề GK 20242 · Đề 4 · Q13",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Cụm từ tốt nhất để biểu diễn mới quan hệ tổng quát hoá là :",
    "opts": [
      "&quot;Is a kind of&quot;.",
      "&quot;Is a part of&quot;",
      "&quot;Is a replica of&quot;",
      "&quot;Is composed of&quot;",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Is-a-kind-of = kế thừa; Is-a-part-of / Is-composed-of = bộ phận - tổng thể.",
    "exp": "Đáp án đúng: <b>&quot;Is a kind of&quot;.</b> Quan hệ tổng quát hóa/kế thừa (Generalization) biểu đạt ý nghĩa chuyên biệt hóa: lớp con là một loại (is a kind of / is-a) của lớp cha."
  },
  {
    "id": "it3120_old_126",
    "chapter": 7,
    "topic": "MVC · Loại kiến trúc",
    "source": "Đề GK 20242 · Đề 4 · Q14",
    "type": "mc",
    "q": "Mô hình MVC (Model-View-Controller) là một ví dụ cho loại kiến trúc nào?",
    "opts": [
      "Kiến trúc client-server",
      "Kiến trúc tầng (Layered Architecture)",
      "Kiến trúc phân tán",
      "Kiến trúc dữ liệu tập trung"
    ],
    "ans": 1,
    "hint": "MVC tách rõ 3 thành phần/lớp trách nhiệm: dữ liệu (Model), hiển thị (View) và điều khiển (Controller).",
    "exp": "Đáp án đúng: <b>Kiến trúc tầng (Layered Architecture)</b>. Trong 4 lựa chọn đã cho, MVC phân tách mối quan tâm thành 3 lớp trách nhiệm rõ rệt (Model – View – Controller), tương ứng tinh thần kiến trúc phân lớp/phân tầng (tuy về mặt kỹ thuật hiện đại MVC là mẫu kiến trúc có cấu trúc tam giác tương tác chứ không hoàn toàn tuần tự như strict layered)."
  },
  {
    "id": "it3120_old_127",
    "chapter": 7,
    "topic": "Tầng Business Logic",
    "source": "Đề GK 20242 · Đề 4 · Q15",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Lớp Business Logic (lớp xử lý nghiệp vụ) trong kiến trúc nhiều lớp thường chịu trách nhiệm gì?",
    "opts": [
      "Hiển thị giao diện",
      "Lưu trữ dữ liệu",
      "Thực hiện xử lý nghiệp vụ cốt lõi",
      "Quản lý quyền truy cập",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Presentation = hiển thị, Data = lưu trữ, Business Logic = quy tắc nghiệp vụ.",
    "exp": "Đáp án đúng: <b>Thực hiện xử lý nghiệp vụ cốt lõi</b>. Tầng Business Logic tập trung toàn bộ quy tắc, tính toán và luồng xử lý đặc thù của miền bài toán."
  },
  {
    "id": "it3120_old_128",
    "chapter": 7,
    "topic": "Quyết định triển khai (Deployment) · Ảnh hưởng",
    "source": "Đề GK 20242 · Đề 4 · Q16",
    "type": "mc",
    "q": "Khi thiết kế kiến trúc phần mềm, quyết định về việc phân phối (deployment) hệ thống ảnh hưởng trực tiếp đến:",
    "opts": [
      "Chức năng hệ thống",
      "Phương pháp lập trình",
      "Độ phức tạp của giao diện người dùng",
      "Tính khả dụng (availability) và hiệu suất (performance)"
    ],
    "ans": 3,
    "hint": "Cách bố trí máy chủ, sao lưu dự phòng và độ trễ mạng ảnh hưởng tới thuộc tính phi chức năng nào?",
    "exp": "Đáp án đúng: <b>Tính khả dụng (availability) và hiệu suất (performance)</b>. Phân bố các node, nhân bản dự phòng (failover), cân bằng tải và khoảng cách mạng tác động trực tiếp đến khả năng duy trì hoạt động và tốc độ phản hồi của hệ thống."
  },
  {
    "id": "it3120_old_129",
    "chapter": 4,
    "topic": "Đường nối giữa Actor và Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q17",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong biểu đồ Use Case, đường nối giữa Actor và Use Case biểu thị điều gì?",
    "opts": [
      "Mối quan hệ giao tiếp (communication)",
      "Thực hiện (realization)",
      "Kế thừa",
      "Giao diện người dùng",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Actor và Use Case được nối bằng đường liên kết (association / communication link).",
    "exp": "Đáp án đúng: <b>Mối quan hệ giao tiếp (communication)</b>. Đường thẳng liền giữa Actor và Use Case là liên kết giao tiếp/tương tác cho biết tác nhân tham gia trao đổi thông tin với ca sử dụng đó."
  },
  {
    "id": "it3120_old_130",
    "chapter": 4,
    "topic": "Lý do tạo biểu đồ Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q18",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Khi phân tích hệ thống, một lý do chính để tạo biểu đồ Use Case là gì?",
    "opts": [
      "Xác định sơ đồ mạng vật lý",
      "Giúp định nghĩa và xác định phạm vi hệ thống",
      "Lập trình thử nghiệm hệ thống",
      "Triển khai các giao thức bảo mật",
      "Tất cả đều sai"
    ],
    "ans": 1,
    "hint": "System boundary box bao quanh các Use Case chính là ranh giới phạm vi hệ thống.",
    "exp": "Đáp án đúng: <b>Giúp định nghĩa và xác định phạm vi hệ thống</b>. Biểu đồ Use Case phân định rõ cái gì nằm bên trong hệ thống cần xây dựng và ai/hệ thống nào nằm bên ngoài."
  },
  {
    "id": "it3120_old_131",
    "chapter": 4,
    "topic": "Ưu tiên khi xác định Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q19",
    "type": "mc",
    "q": "Khi xác định Use Case, hành động nào nên được ưu tiên?",
    "opts": [
      "Tập trung vào giải pháp kỹ thuật",
      "Tập trung vào tối ưu hóa mã nguồn",
      "Tập trung vào nhu cầu và mục tiêu của người dùng",
      "Tập trung vào bảo mật hệ thống"
    ],
    "ans": 2,
    "hint": "Use Case xuất phát từ mục tiêu (goal-oriented) mà tác nhân muốn đạt được.",
    "exp": "Đáp án đúng: <b>Tập trung vào nhu cầu và mục tiêu của người dùng</b>. Mỗi Use Case phải đại diện cho một mục tiêu có giá trị đối với người dùng, chưa đi sâu vào cách cài đặt kỹ thuật."
  },
  {
    "id": "it3120_old_132",
    "chapter": 4,
    "topic": "Quản lý nhiều Use Case trong hệ thống lớn",
    "source": "Đề GK 20242 · Đề 4 · Q20",
    "type": "mc",
    "q": "Khi một hệ thống lớn có rất nhiều Use Case, kỹ thuật nào thường được dùng để quản lý tốt hơn?",
    "opts": [
      "Tăng mức chi tiết mô tả cho từng Use Case để tránh thiếu sót",
      "Sử dụng mô hình phân lớp (layered model) để tách biệt các chức năng",
      "Liên kết trực tiếp Use Case với các giao diện người dùng để dễ theo dõi",
      "Gom nhóm các Use Case theo mục tiêu nghiệp vụ vào các Subsystem hoặc Packages"
    ],
    "ans": 3,
    "hint": "UML dùng Package để tổ chức và gom nhóm các phần tử mô hình lớn.",
    "exp": "Đáp án đúng: <b>Gom nhóm các Use Case theo mục tiêu nghiệp vụ vào các Subsystem hoặc Packages</b>. Đóng gói các Use Case liên quan vào package/subsystem giúp biểu đồ dễ theo dõi, phân công nhóm và quản lý thay đổi."
  },
  {
    "id": "it3120_old_133",
    "chapter": 5,
    "topic": "Lớp trừu tượng (Abstract Class)",
    "source": "Đề GK 20242 · Đề 4 · Q21",
    "type": "mc",
    "q": "Trong UML, lớp trừu tượng (abstract class) thường được sử dụng để làm gì?",
    "opts": [
      "Mô tả hành vi chung cho các lớp con nhưng không định nghĩa chi tiết nội dung của các hành vi đó",
      "Khởi tạo đối tượng trực tiếp trong hệ thống",
      "Cấu trúc dữ liệu được tối ưu để thực hiện truy vấn nhanh hơn",
      "Liên kết trực tiếp với lớp giao diện để tăng khả năng tái sử dụng"
    ],
    "ans": 0,
    "hint": "Lớp trừu tượng không thể khởi tạo trực tiếp đối tượng.",
    "exp": "Đáp án đúng: <b>Mô tả hành vi chung cho các lớp con nhưng không định nghĩa chi tiết nội dung của các hành vi đó</b>. Abstract class (tên in nghiêng trong UML) nắm giữ cấu trúc chung và khai báo các phương thức trừu tượng để lớp con cụ thể hóa."
  },
  {
    "id": "it3120_old_134",
    "chapter": 8,
    "topic": "Thiết kế quan hệ giữa các lớp",
    "source": "Đề GK 20242 · Đề 4 · Q22",
    "type": "mc",
    "q": "Khi thiết kế hệ thống, mối quan hệ giữa các lớp nên được thiết kế như thế nào?",
    "opts": [
      "Càng nhiều càng tốt",
      "Tối giản và chỉ khi cần thiết",
      "Bất kỳ lớp nào cũng liên kết với bất kỳ lớp nào",
      "Mỗi lớp chỉ có một liên kết duy nhất"
    ],
    "ans": 1,
    "hint": "Tránh biến biểu đồ lớp thành &quot;mạng nhện&quot; khó bảo trì.",
    "exp": "Đáp án đúng: <b>Tối giản và chỉ khi cần thiết</b>. Giữ mối quan hệ giữa các lớp ở mức cần thiết nhất giúp giảm độ ghép nối (low coupling), dễ đọc hiểu và dễ kiểm thử."
  },
  {
    "id": "it3120_old_135",
    "chapter": 5,
    "topic": "Composition vs Aggregation",
    "source": "Đề GK 20242 · Đề 4 · Q23",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Sự khác biệt giữa &quot;Composition&quot; và &quot;Aggregation&quot; là gì?",
    "opts": [
      "Composition là mối quan hệ lỏng, Aggregation là mối quan hệ chặt",
      "Aggregation đòi hỏi sự sống còn của đối tượng phụ",
      "Composition yêu cầu đối tượng thành phần phải sống cùng đối tượng cha",
      "Không có sự khác biệt",
      "Tất cả đều"
    ],
    "ans": 2,
    "hint": "Composition = sở hữu chặt (đồng sinh đồng tử).",
    "exp": "Đáp án đúng: <b>Composition yêu cầu đối tượng thành phần phải sống cùng đối tượng cha</b>. Trong Composition, vòng đời của đối tượng thành phần gắn liền với đối tượng chứa; còn Aggregation cho phép đối tượng thành phần tồn tại độc lập."
  },
  {
    "id": "it3120_old_136",
    "chapter": 8,
    "topic": "Thiết kế hướng đối tượng hiệu quả",
    "source": "Đề GK 20242 · Đề 4 · Q24",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một thiết kế hệ thống hướng đối tượng hiệu quả cần ưu tiên điều nào sau đây?",
    "opts": [
      "Mã nguồn khó đọc để tăng bảo mật",
      "Các lớp đa chức năng để giảm số lượng lớp",
      "Giao diện càng nhiều phương thức càng tốt, để giảm số lượng giao diện khai báo",
      "Các lớp đơn nhiệm, dễ hiểu, và dễ kiểm thử",
      "Tất cả đều sai"
    ],
    "ans": 3,
    "hint": "Tuân thủ SRP và High Cohesion.",
    "exp": "Đáp án đúng: <b>Các lớp đơn nhiệm, dễ hiểu, và dễ kiểm thử</b>. Thiết kế tốt ưu tiên các lớp gọn nhẹ, đơn trách nhiệm (SRP), giao diện tách bạch (ISP) và dễ viết kiểm thử tự động."
  },
  {
    "id": "it3120_old_137",
    "chapter": 6,
    "topic": "Biểu đồ thể hiện khía cạnh động",
    "source": "Đề GK 20242 · Đề 4 · Q25",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Biểu đồ nào giúp hiển thị các khía cạnh Động liên quan đến một hệ thống?",
    "opts": [
      "Biểu đồ trình tự",
      "Biểu đồ lớp",
      "A và B",
      "E và F",
      "Biểu đồ triển khai",
      "Biểu đồ trường hợp sử dụng",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Lớp và Triển khai là biểu đồ cấu trúc (tĩnh); Trình tự là biểu đồ tương tác (động).",
    "exp": "Đáp án đúng: <b>Biểu đồ trình tự</b>. Sequence Diagram mô tả tương tác động giữa các đối tượng qua thời gian; còn Class Diagram và Deployment Diagram mô tả cấu trúc tĩnh."
  },
  {
    "id": "it3120_old_138",
    "chapter": 4,
    "topic": "Lợi ích thiết kế Use Case chi tiết",
    "source": "Đề GK 20242 · Đề 4 · Q26",
    "type": "mc",
    "q": "Một lợi ích của việc thiết kế Use Case chi tiết là gì?",
    "opts": [
      "Tăng số lượng lớp cần thiết",
      "Cung cấp cơ sở vững chắc cho việc kiểm thử hệ thống",
      "Làm tăng độ phức tạp hệ thống",
      "Hạn chế sáng tạo trong lập trình"
    ],
    "ans": 1,
    "hint": "Đặc tả đầy đủ giúp suy ra trực tiếp các ca kiểm thử chức năng.",
    "exp": "Đáp án đúng: <b>Cung cấp cơ sở vững chắc cho việc kiểm thử hệ thống</b>. Use Case chi tiết làm rõ mọi nhánh xử lý và điều kiện nghiệm thu, giúp xây dựng bộ test case toàn diện."
  },
  {
    "id": "it3120_old_139",
    "chapter": 4,
    "topic": "Vai trò của Alternative Flow",
    "source": "Đề GK 20242 · Đề 4 · Q27",
    "type": "mc",
    "q": "Tại sao cần phải xác định rõ các Alternative Flow trong Use Case?",
    "opts": [
      "Để đơn giản hóa hệ thống",
      "Để giảm số lượng Actor",
      "Để xử lý các trường hợp ngoại lệ và tình huống bất thường",
      "Để mô tả cơ sở dữ liệu"
    ],
    "ans": 2,
    "hint": "Thực tế không phải lúc nào người dùng cũng đi theo kịch bản lý tưởng.",
    "exp": "Đáp án đúng: <b>Để xử lý các trường hợp ngoại lệ và tình huống bất thường</b>. Mô tả đầy đủ Alternative/Exception Flows giúp hệ thống không bỏ sót các kịch bản lỗi, rẽ nhánh hay hủy giao dịch trong thực tế."
  },
  {
    "id": "it3120_old_140",
    "chapter": 4,
    "topic": "Điều cần tránh khi mô hình hóa Use Case",
    "source": "Đề GK 20242 · Đề 4 · Q28",
    "type": "mc",
    "q": "Khi mô hình hóa Use Case, nên tránh điều gì sau đây?",
    "opts": [
      "Mô tả rõ ràng mục tiêu người dùng",
      "Phân biệt rõ luồng chính và luồng thay thế",
      "Xác định rõ các Actor",
      "Viết Use Case như một hướng dẫn lập trình"
    ],
    "ans": 3,
    "hint": "Use Case không mô tả câu lệnh SQL, biến cục bộ hay thuật toán cài đặt.",
    "exp": "Đáp án đúng: <b>Viết Use Case như một hướng dẫn lập trình</b>. Use Case phải hướng tới mục tiêu nghiệp vụ ở góc nhìn hộp đen, tránh biến thành giả mã hay đặc tả chi tiết thuật toán."
  },
  {
    "id": "it3120_old_141",
    "chapter": 1,
    "topic": "Mục tiêu của UML",
    "source": "Đề GK 20242 · Đề 4 · Q29",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Mục nào dưới đây không là mục tiêu của UML:",
    "opts": [
      "Coding.",
      "Visualizing",
      "A và B",
      "E và F",
      "Specifying",
      "Documenting",
      "C và D",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "4 mục tiêu chính thức của UML: Visualizing, Specifying, Constructing, Documenting.",
    "exp": "Đáp án đúng: <b>Coding.</b> UML là ngôn ngữ mô hình hóa phục vụ trực quan hóa (Visualizing), đặc tả (Specifying), xây dựng mô hình (Constructing) và tài liệu hóa (Documenting), không phải ngôn ngữ lập trình để viết mã nguồn thực thi."
  },
  {
    "id": "it3120_old_142",
    "chapter": 7,
    "topic": "Kiểm soát quan hệ giữa các Subsystem",
    "source": "Đề GK 20242 · Đề 4 · Q30",
    "type": "mc",
    "q": "Mối quan hệ giữa các subsystem nên được kiểm soát như thế nào?",
    "opts": [
      "Tự do tạo liên kết trực tiếp",
      "Kiểm soát chặt chẽ, chỉ thông qua giao diện đã định nghĩa",
      "Tất cả subsystem đều kế thừa lẫn nhau",
      "Không cần kiểm soát"
    ],
    "ans": 1,
    "hint": "Subsystem chỉ nên nói chuyện qua provided/required interfaces rõ ràng.",
    "exp": "Đáp án đúng: <b>Kiểm soát chặt chẽ, chỉ thông qua giao diện đã định nghĩa</b>. Giao tiếp qua interface chính thức che giấu cài đặt nội bộ và ngăn chặn phụ thuộc rối rắm giữa các subsystem."
  },
  {
    "id": "it3120_old_143",
    "chapter": 7,
    "topic": "Design Pattern · Facade Pattern",
    "source": "Đề GK 20242 · Đề 4 · Q31",
    "type": "mc",
    "shuffleOpts": false,
    "q": "&quot;Facade Pattern&quot; thường được sử dụng trong thiết kế subsystem nhằm mục đích gì?",
    "opts": [
      "Tăng số lượng lớp cần thiết",
      "Tăng kết nối giữa các subsystem",
      "Ẩn đi sự phức tạp bên trong subsystem và cung cấp giao diện đơn giản ra bên ngoài",
      "Tối ưu hóa lưu trữ dữ liệu",
      "Tất cả đều sai"
    ],
    "ans": 2,
    "hint": "Facade đóng vai trò &quot;mặt tiền&quot; đơn giản cho một hệ thống con phức tạp.",
    "exp": "Đáp án đúng: <b>Ẩn đi sự phức tạp bên trong subsystem và cung cấp giao diện đơn giản ra bên ngoài</b>. Facade cung cấp một điểm truy cập thống nhất, đơn giản hóa việc sử dụng subsystem và giảm phụ thuộc từ bên ngoài."
  },
  {
    "id": "it3120_old_144",
    "chapter": 7,
    "topic": "Subsystem và kiểm thử",
    "source": "Đề GK 20242 · Đề 4 · Q32",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Việc tách subsystem giúp ích gì cho kiểm thử hệ thống?",
    "opts": [
      "Giảm khả năng phát hiện lỗi",
      "Tăng chi phí kiểm thử",
      "Làm cho kiểm thử phức tạp hơn",
      "Giúp dễ kiểm thử độc lập từng phần",
      "Tất cả đều sai"
    ],
    "ans": 3,
    "hint": "Ranh giới subsystem rõ ràng cho phép kiểm thử mô-đun/tích hợp theo từng cụm.",
    "exp": "Đáp án đúng: <b>Giúp dễ kiểm thử độc lập từng phần</b>. Tách subsystem cho phép cô lập lỗi và kiểm thử từng phân hệ song song (thậm chí thay thế subsystem phụ thuộc bằng stub/mock)."
  },
  {
    "id": "it3120_old_145",
    "chapter": 5,
    "topic": "Nguyên lý Encapsulation (Đóng gói)",
    "source": "Đề GK 20242 · Đề 4 · Q33",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Khi thiết kế lớp, nguyên lý &quot;Encapsulation&quot; (đóng gói) có ý nghĩa gì?",
    "opts": [
      "Ẩn dữ liệu nội bộ và chỉ cho phép truy cập thông qua phương thức",
      "Công khai toàn bộ dữ liệu",
      "Tăng tốc độ chương trình",
      "Giảm chi phí phát triển",
      "Che giấu các thuộc tính nguy hiểm",
      "A và C đúng",
      "D và A đúng",
      "Tất cả đều sai"
    ],
    "ans": 0,
    "hint": "Encapsulation gói dữ liệu + phương thức và giới hạn truy cập (private/protected/public).",
    "exp": "Đáp án đúng: <b>Ẩn dữ liệu nội bộ và chỉ cho phép truy cập thông qua phương thức</b>. Đóng gói bảo vệ tính toàn vẹn của trạng thái đối tượng bằng cách chỉ cho phép tương tác qua các thao tác công khai có kiểm soát."
  },
  {
    "id": "it3120_old_146",
    "chapter": 8,
    "topic": "Low Cohesion · Hệ quả",
    "source": "Đề GK 20242 · Đề 4 · Q35",
    "type": "mc",
    "q": "Khi một lớp có mức độ Cohesion thấp, điều gì thường xảy ra?",
    "opts": [
      "Lớp dễ hiểu và dễ bảo trì",
      "Lớp tối ưu hóa hiệu suất",
      "Lớp có nhiều nhiệm vụ không liên quan, khó hiểu và khó bảo trì",
      "Lớp dễ kiểm thử hơn",
      "Đáp án khác"
    ],
    "ans": 2,
    "hint": "Low Cohesion trái ngược với Single Responsibility.",
    "exp": "Đáp án đúng: <b>Lớp có nhiều nhiệm vụ không liên quan, khó hiểu và khó bảo trì</b>. Lớp có tính kết dính thấp thường phình to (God Class), khó đọc, khó tái sử dụng và dễ phát sinh lỗi khi sửa đổi."
  },
  {
    "id": "it3120_old_147",
    "chapter": 7,
    "topic": "SOLID · Open/Closed Principle (OCP)",
    "source": "Đề GK 20242 · Đề 4 · Q36",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Thiết kế lớp theo &quot;Open/Closed Principle&quot; nghĩa là gì?",
    "opts": [
      "Lớp phải luôn mở cho việc thay đổi trực tiếp",
      "Lớp chỉ hoạt động với dữ liệu tĩnh",
      "Lớp luôn được đóng hoàn toàn",
      "Lớp nên mở để mở rộng nhưng đóng cho việc sửa đổi trực tiếp",
      "Tất cả đều sai",
      "A và B đều đúng"
    ],
    "ans": 3,
    "hint": "Open for extension, closed for modification.",
    "exp": "Đáp án đúng: <b>Lớp nên mở để mở rộng nhưng đóng cho việc sửa đổi trực tiếp</b>. OCP khuyến khích thêm hành vi mới bằng kế thừa/đa hình/strategy thay vì chỉnh sửa mã nguồn đang hoạt động ổn định."
  },
  {
    "id": "it3120_old_148",
    "chapter": 5,
    "topic": "Mô tả Tính đa hình (Polymorphism)",
    "source": "Đề GK 20242 · Đề 4 · Q37",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Tính đa hình có thể được mô tả như là :",
    "opts": [
      "Che dấu nhiều cài đặt khác nhau dựa trên cùng một giao diện.",
      "C và E đúng",
      "Các thuộc tính và phương thức khác nhau của các lớp con có cùng lớp cha",
      "Tất cả đều sai",
      "Các lớp kết hợp (association class) vời ràng buộc {or}",
      "E và G đúng",
      "Sự tổng quát hoá (Generalization) các lớp con thừa kế",
      "Một lớp có thể có nhiều lớp cha"
    ],
    "ans": 0,
    "hint": "Cùng một giao diện/lời gọi phương thức nhưng nhiều cài đặt khác nhau ở lớp con.",
    "exp": "Đáp án đúng: <b>Che dấu nhiều cài đặt khác nhau dựa trên cùng một giao diện.</b> Đa hình cho phép gọi cùng một tên thao tác qua giao diện chung trong khi từng lớp con cung cấp phần cài đặt riêng biệt."
  },
  {
    "id": "it3120_old_149",
    "chapter": 8,
    "topic": "Chữ ký thao tác (Signature)",
    "source": "Đề GK 20242 · Đề 4 · Q38",
    "type": "mc",
    "q": "Sự kết hợp giữa tên của một thao tác (operation) và các tham số (parameter) của nó được xem là _____________ của thao tác đó.",
    "opts": [
      "Arguments",
      "Signature.",
      "Responsibilities",
      "Attributes",
      "Đáp án khác"
    ],
    "ans": 1,
    "hint": "Tên phương thức + danh sách tham số (kiểu, thứ tự) tạo thành gì trong OOP?",
    "exp": "Đáp án đúng: <b>Signature.</b> Chữ ký (method signature) bao gồm tên thao tác và danh sách tham số đầu vào (kiểu và thứ tự), dùng để phân biệt các thao tác nạp chồng (overloading)."
  },
  {
    "id": "it3120_old_150",
    "chapter": 5,
    "topic": "Tương tác giữa Boundary / Control / Entity",
    "source": "Đề GK 20242 · Đề 4 · Q39",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong các đối tượng sau đây, đối tượng nào chỉ gửi thông điệp đến các đối tượng cùng loại với nó:",
    "opts": [
      "Đối tượng biên",
      "Đối tượng điều khiển",
      "Đối tượng thực thể.",
      "Tất cả đều sai",
      "A và B",
      "Tất cả ba loại đối tượng đều chỉ gửi thông điệp đến đối tượng cùng loại với nó",
      "Tất cả ba loại đối tượng đều có thể gửi thông điệp đến các đối tượng khác loại với nó"
    ],
    "ans": 2,
    "hint": "Theo quy tắc tương tác BCE (Robustness Analysis / RUP): đối tượng nào chỉ lưu dữ liệu nghiệp vụ và không được chủ động gọi ra Boundary hay Control?",
    "exp": "Đáp án đúng: <b>Đối tượng thực thể.</b> Theo quy tắc giao tiếp BCE (Jacobson OOSE / RUP / IT3120): Actor giao tiếp với Boundary; Boundary gửi tới Control hoặc Boundary; Control điều phối Boundary/Control/Entity; còn <b>Entity (Đối tượng thực thể)</b> chỉ được chủ động gửi thông điệp tới các đối tượng thực thể khác (cùng loại), không gọi ngược ra Boundary hoặc Control. <i>Lưu ý đính chính: bản PDF gốc có vết tô vàng nhầm phương án &quot;Tất cả ba loại đối tượng đều chỉ gửi thông điệp đến đối tượng cùng loại với nó&quot;.</i>"
  },
  {
    "id": "it3120_old_151",
    "chapter": 7,
    "topic": "Tách hệ thống thành hệ thống con",
    "source": "Đề GK 20242 · Đề 4 · Q40",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Một cách tiếp cận để tách một hệ thống thành các hệ thống con gọi là",
    "opts": [
      "Thiết kế hệ thống",
      "Lập trình",
      "Quản lý dữ liệu",
      "Phân rã chức năng",
      "Tất cả đều sai"
    ],
    "ans": 3,
    "hint": "Chia nhỏ hệ thống lớn theo từng khối chức năng.",
    "exp": "Đáp án đúng: <b>Phân rã chức năng</b>. Phân rã chức năng (Functional Decomposition) là một cách tiếp cận truyền thống tách một hệ thống phức tạp thành các hệ thống con/module nhỏ hơn theo nhóm chức năng."
  },
  {
    "id": "it3120_old_152",
    "chapter": 1,
    "topic": "UML · Biểu đồ mô hình hành vi",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 1",
    "type": "mc",
    "q": "Loại biểu đồ nào không thuộc nhóm mô hình hành vi?",
    "opts": [
      "Biểu đồ triển khai",
      "Biểu đồ hoạt động",
      "Biểu đồ ca sử dụng",
      "Biểu đồ tuần tự"
    ],
    "ans": 0,
    "hint": "UML 2.x xếp Deployment Diagram vào nhóm biểu đồ cấu trúc.",
    "exp": "Đáp án đúng: <b>Biểu đồ triển khai</b>. Biểu đồ triển khai (Deployment Diagram) thuộc nhóm biểu đồ cấu trúc (tĩnh), còn Hoạt động, Ca sử dụng và Tuần tự thuộc nhóm biểu đồ hành vi."
  },
  {
    "id": "it3120_old_153",
    "chapter": 1,
    "topic": "UML · Biểu đồ mô hình cấu trúc",
    "source": "Đề CK 20221 · Đề Chẵn · Câu 1",
    "type": "mc",
    "q": "Loại biểu đồ nào không thuộc nhóm mô hình cấu trúc?",
    "opts": [
      "Biểu đồ đối tượng",
      "Biểu đồ gói",
      "Biểu đồ lớp",
      "Biểu đồ ca sử dụng"
    ],
    "ans": 3,
    "hint": "Đối tượng, Gói và Lớp đều mô tả cấu trúc tĩnh của hệ thống.",
    "exp": "Đáp án đúng: <b>Biểu đồ ca sử dụng</b>. Theo chuẩn UML 2.x, Use Case Diagram thuộc nhóm biểu đồ hành vi (mô tả chức năng/tương tác), còn Object, Package và Class thuộc nhóm biểu đồ cấu trúc."
  },
  {
    "id": "it3120_old_154",
    "chapter": 1,
    "topic": "SDLC · Pha Thực thi",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 2",
    "type": "mc",
    "q": "Lập trình và kiểm thử là các hoạt động tiêu biểu trong pha nào trong SDLC?",
    "opts": [
      "Lập kế hoạch",
      "Phân tích",
      "Thiết kế",
      "Thực thi"
    ],
    "ans": 3,
    "hint": "4 pha SDLC theo Dennis-Wixom-Roth: Lập kế hoạch, Phân tích, Thiết kế, Thực thi.",
    "exp": "Đáp án đúng: <b>Thực thi</b>. Pha Thực thi (Implementation) bao gồm lập trình (construction), kiểm thử, cài đặt và chuyển giao hệ thống."
  },
  {
    "id": "it3120_old_155",
    "chapter": 1,
    "topic": "SDLC · Pha Thiết kế",
    "source": "Đề CK 20221 · Đề Chẵn · Câu 2",
    "type": "mc",
    "q": "Tạo nguyên mẫu giao diện là hoạt động trong pha nào trong SDLC?",
    "opts": [
      "Lập kế hoạch",
      "Phân tích",
      "Thiết kế",
      "Thực thi"
    ],
    "ans": 2,
    "hint": "Thiết kế giao diện người dùng (UI prototyping/wireframing) nằm ở pha nào trước khi lập trình?",
    "exp": "Đáp án đúng: <b>Thiết kế</b>. Trong 4 pha SDLC (Lập kế hoạch, Phân tích, Thiết kế, Thực thi), hoạt động thiết kế và tạo nguyên mẫu giao diện thuộc pha Thiết kế."
  },
  {
    "id": "it3120_old_156",
    "chapter": 1,
    "topic": "Khái niệm Hệ thống thông tin",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 3 · Đề CK 20221 · Đề Chẵn · Câu 3",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Chọn nhận xét đúng nhất về khái niệm Hệ thống thông tin?",
    "opts": [
      "Có thể bao gồm nhiều thành phần",
      "Có thể có thành phần là cơ sở dữ liệu",
      "Hỗ trợ hoạt động nghiệp vụ",
      "Cả A, B, C đều đúng"
    ],
    "ans": 3,
    "hint": "Xem xét cả cấu trúc (nhiều thành phần, CSDL) và mục đích (hỗ trợ nghiệp vụ).",
    "exp": "Đáp án đúng: <b>Cả A, B, C đều đúng</b>. Một hệ thống thông tin gồm nhiều thành phần phối hợp (phần cứng, phần mềm, CSDL, con người, quy trình) nhằm thu thập, lưu trữ, xử lý thông tin phục vụ hoạt động nghiệp vụ."
  },
  {
    "id": "it3120_old_157",
    "chapter": 4,
    "topic": "Quan hệ giữa các ca sử dụng",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 5 · Đề CK 20221 · Đề Chẵn · Câu 4",
    "type": "mc",
    "q": "Quan hệ nào không được sử dụng giữa các ca sử dụng trong biểu đồ ca sử dụng?",
    "opts": [
      "Quan hệ bao gồm",
      "Quan hệ tương tác",
      "Quan hệ mở rộng",
      "Quan hệ kế thừa"
    ],
    "ans": 1,
    "hint": "Association/tương tác chỉ nối Actor với Use Case, không nối giữa hai Use Case.",
    "exp": "Đáp án đúng: <b>Quan hệ tương tác</b>. Giữa hai ca sử dụng trong UML chỉ dùng các quan hệ <code>&lt;&lt;include&gt;&gt;</code> (bao gồm), <code>&lt;&lt;extend&gt;&gt;</code> (mở rộng) và generalization (kế thừa/tổng quát hóa). Quan hệ tương tác (association) chỉ dùng giữa Actor và Use Case."
  },
  {
    "id": "it3120_old_158",
    "chapter": 2,
    "topic": "Ước lượng UCP · Trọng số tác nhân (UAW)",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 6 · Đề CK 20221 · Đề Chẵn · Câu 5",
    "type": "mc",
    "kind": "theory",
    "q": "Loại tác nhân nào trong các trường hợp được liệt kê có trọng số được đánh giá cao nhất?",
    "opts": [
      "Hệ thống ngoại với giao diện dựa trên API",
      "Hệ quản trị CSDL",
      "Hệ thống ngoại với giao diện dựa trên TCP/IP",
      "Tác nhân là người"
    ],
    "ans": 3,
    "hint": "Trong UCP (Use Case Points): Simple (API)=1, Average (TCP/IP hoặc dòng lệnh)=2, Complex (người qua GUI)=3.",
    "exp": "Đáp án đúng: <b>Tác nhân là người</b>. Theo phương pháp Use Case Points (UCP), trọng số tác nhân lần lượt là: Đơn giản (hệ thống ngoài qua API) = 1; Trung bình (giao thức như TCP/IP hoặc giao diện dòng lệnh) = 2; Phức tạp (tác nhân người tương tác qua GUI) = 3."
  },
  {
    "id": "it3120_old_159",
    "chapter": 4,
    "topic": "Đặc tả ca sử dụng · Kịch bản phổ biến",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 7 · Đề CK 20221 · Đề Chẵn · Câu 6",
    "type": "mc",
    "q": "Kịch bản phổ biến của 1 ca sử dụng được tập trung mô tả ở mục nào trong đặc tả ca sử dụng?",
    "opts": [
      "Mô tả ngắn gọn",
      "Luồng sự kiện thông thường",
      "Luồng sự kiện ngoại lệ",
      "Tác nhân chính"
    ],
    "ans": 1,
    "hint": "Normal Flow / Main Flow mô tả kịch bản chuẩn diễn ra phổ biến nhất.",
    "exp": "Đáp án đúng: <b>Luồng sự kiện thông thường</b>. Mục Luồng sự kiện thông thường (Normal Flow / Main Flow) mô tả trình tự các bước tiêu biểu khi ca sử dụng hoàn thành thành công."
  },
  {
    "id": "it3120_old_160",
    "chapter": 5,
    "topic": "Biểu diễn đầy đủ của lớp · Ngăn phương thức",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 8",
    "type": "mc",
    "q": "Trong biểu diễn đầy đủ của lớp các phương thức được liệt kê ở ngăn nào?",
    "visual": {
      "kind": "table",
      "headers": [
        "Ký hiệu ngăn trên hình chữ nhật lớp"
      ],
      "rows": [
        [
          "(1)"
        ],
        [
          "(2)"
        ],
        [
          "(3)"
        ]
      ]
    },
    "opts": [
      "Trong ngăn 1",
      "Trong ngăn 2",
      "Trong ngăn 3",
      "Trong ngăn 2 và 3"
    ],
    "ans": 2,
    "hint": "Thứ tự 3 ngăn của lớp UML từ trên xuống dưới: Tên → Thuộc tính → Phương thức.",
    "exp": "Đáp án đúng: <b>Trong ngăn 3</b>. Ký hiệu đầy đủ của một lớp trong UML gồm 3 ngăn từ trên xuống: (1) Tên lớp, (2) Thuộc tính (attributes), (3) Phương thức/Thao tác (operations)."
  },
  {
    "id": "it3120_old_161",
    "chapter": 5,
    "topic": "Biểu diễn đầy đủ của lớp · Ngăn thuộc tính",
    "source": "Đề CK 20221 · Đề Chẵn · Câu 9",
    "type": "mc",
    "q": "Trong biểu diễn đầy đủ của lớp các thuộc tính được liệt kê ở ngăn nào?",
    "visual": {
      "kind": "table",
      "headers": [
        "Ký hiệu ngăn trên hình chữ nhật lớp"
      ],
      "rows": [
        [
          "(1)"
        ],
        [
          "(2)"
        ],
        [
          "(3)"
        ]
      ]
    },
    "opts": [
      "Trong ngăn 1",
      "Trong ngăn 2",
      "Trong ngăn 3",
      "Trong ngăn 2 và 3"
    ],
    "ans": 1,
    "hint": "Ngăn trên cùng là tên lớp, ngăn giữa là thuộc tính, ngăn dưới cùng là phương thức.",
    "exp": "Đáp án đúng: <b>Trong ngăn 2</b>. Trong biểu diễn đầy đủ 3 ngăn của lớp UML, ngăn (1) chứa tên lớp, ngăn (2) chứa danh sách thuộc tính, ngăn (3) chứa danh sách phương thức."
  },
  {
    "id": "it3120_old_162",
    "chapter": 8,
    "topic": "Mức độ ghép nối (Coupling)",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 19 · Đề CK 20221 · Đề Chẵn · Câu 20",
    "type": "mc",
    "q": "Cho biết trường hợp ghép nối nào được đánh giá phức tạp nhất trong các trường hợp sau?",
    "opts": [
      "1 đối tượng truy cập trực tiếp thuộc tính ẩn của 1 đối tượng thuộc 1 lớp khác",
      "2 phương thức cùng sử dụng chung 1 đối tượng toàn cục",
      "1 đối tượng gọi 1 phương thức công khai của 1 đối tượng khác",
      "1 đối tượng thuộc lớp con gọi 1 phương thức được định nghĩa trong lớp cha"
    ],
    "ans": 0,
    "hint": "Content/pathological coupling (xâm phạm trực tiếp trạng thái nội bộ lớp khác) là mức ghép nối tệ nhất.",
    "exp": "Đáp án đúng: <b>1 đối tượng truy cập trực tiếp thuộc tính ẩn của 1 đối tượng thuộc 1 lớp khác</b>. Truy cập trực tiếp vào thuộc tính ẩn (private) của lớp khác là dạng ghép nối nội dung (content/pathological coupling) — phá vỡ tính đóng gói và phức tạp/nguy hiểm hơn cả ghép nối chung qua đối tượng toàn cục (common coupling)."
  },
  {
    "id": "it3120_old_163",
    "chapter": 8,
    "topic": "Mức độ kết dính (Cohesion) · Phương thức tìm kiếm",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 20 · Đề CK 20221 · Đề Chẵn · Câu 21",
    "type": "mc",
    "q": "Xét 1 phương thức tìm kiếm (TimKiem) của 1 lớp được thiết kế để lưu 1 danh sách người dùng. Giả sử TimKiem nhận 3 tham số đầu vào là tên, email, và số điện thoại, và trả về 1 danh sách đối tượng người dùng có tên hoặc email hoặc số điện thoại khớp với các tham số đầu vào. Như vậy tính thống nhất của phương thức TimKiem có khả năng cao nhất được đánh giá ở mức nào?",
    "opts": [
      "Chức năng",
      "Tuần tự",
      "Lô-gic",
      "Ngẫu nhiên"
    ],
    "ans": 0,
    "hint": "Phương thức chỉ thực hiện duy nhất một nhiệm vụ rõ ràng: tìm kiếm người dùng theo điều kiện lọc.",
    "exp": "Đáp án đúng: <b>Chức năng</b>. Mọi câu lệnh bên trong <code>TimKiem</code> đều cùng phục vụ duy nhất một mục tiêu rõ ràng là trả về danh sách người dùng thỏa tiêu chí tìm kiếm, nên đạt mức kết dính chức năng (functional cohesion — mức cao nhất)."
  },
  {
    "id": "it3120_old_164",
    "chapter": 1,
    "topic": "Lựa chọn phương pháp phát triển · Yêu cầu không chắc chắn",
    "source": "Đề CK 20221 · Đề Lẻ · Câu 24",
    "type": "mc",
    "q": "Trong số các phương pháp phát triển hệ thống được liệt kê phương pháp nào được cho là lựa chọn tốt nhất trong điều kiện Yêu cầu không chắc chắn?",
    "opts": [
      "Thác nước",
      "Song song",
      "Chia pha",
      "Nguyên mẫu thiết kế"
    ],
    "ans": 3,
    "hint": "Khi người dùng chưa biết rõ mình muốn gì, cách tốt nhất là dựng nhanh bản mẫu để phản hồi.",
    "exp": "Đáp án đúng: <b>Nguyên mẫu thiết kế</b>. Khi yêu cầu không rõ ràng/không chắc chắn, phương pháp tạo nguyên mẫu (Prototyping / Throwaway Prototyping) được đánh giá tốt nhất vì giúp người dùng sớm nhìn thấy và làm rõ yêu cầu qua bản mẫu tương tác."
  },
  {
    "id": "it3120_old_165",
    "chapter": 1,
    "topic": "Lựa chọn phương pháp phát triển · Đảm bảo đúng thời hạn",
    "source": "Đề CK 20221 · Đề Chẵn · Câu 24",
    "type": "mc",
    "q": "Trong số các phương pháp phát triển hệ thống được liệt kê phương pháp nào được cho là lựa chọn tốt nhất trong điều kiện Đảm bảo đúng thời hạn có vai trò rất quan trọng?",
    "opts": [
      "Thác nước",
      "Song song",
      "Chia pha",
      "Nguyên mẫu thiết kế"
    ],
    "ans": 2,
    "hint": "Theo bảng chọn phương pháp của Dennis-Wixom-Roth, phương pháp nào được xếp Excellent cho Short Time Schedules nhờ bàn giao theo từng phiên bản?",
    "exp": "Đáp án đúng: <b>Chia pha</b>. Theo bảng lựa chọn phương pháp phát triển trong giáo trình Dennis, Wixom &amp; Roth (dùng cho IT3120), phương pháp Chia pha (Phased Development) được xếp rất tốt (Excellent) cho các dự án có thời hạn gấp vì sớm đưa phiên bản cốt lõi vào vận hành và hoãn tính năng phụ sang pha sau; trong khi Nguyên mẫu thiết kế (Throwaway Prototyping) xếp kém hơn Chia pha cho tiến độ gấp."
  },
  {
    "id": "it3120_old_166",
    "chapter": 1,
    "topic": "Quy trình thác nước (Waterfall)",
    "source": "Đề CK 20222 · #8cdfdb · Đề CK 20222 · #4ecbc2",
    "type": "mc",
    "q": "Phát biểu nào sau đây về quy trình thác nước (waterfall) là đúng?",
    "opts": [
      "Quy trình thác nước phù hợp với những dự án có yêu cầu phức tạp, dễ thay đổi.",
      "Quy trình thác nước thực hiện tuần tự các giai đoạn của một quá trình phát triển hệ thống.",
      "Quy trình thác nước thực hiện lặp cho các giai đoạn của một quá trình phát triển hệ thống.",
      "Quy trình thác nước giúp phát hiện sớm những rủi ro trong quá trình phát triển hệ thống."
    ],
    "ans": 1,
    "hint": "Mô hình thác nước đi theo một chiều tuyến tính qua từng pha.",
    "exp": "Đáp án đúng: <b>Quy trình thác nước thực hiện tuần tự các giai đoạn của một quá trình phát triển hệ thống.</b> Thác nước đi tuần tự từ pha này sang pha tiếp theo, khó quay lui và kém linh hoạt trước các thay đổi hay rủi ro sớm."
  },
  {
    "id": "it3120_old_167",
    "chapter": 6,
    "topic": "Sơ đồ trình tự · Ký hiệu [ ]",
    "source": "Đề CK 20222 · #01ef47 · Đề CK 20222 · #3bd63a",
    "type": "mc",
    "q": "Trong sơ đồ trình tự thì ký hiệu &quot;[ ]&quot; biểu diễn ...",
    "opts": [
      "sự lặp trong việc gửi thông điệp.",
      "hành động hủy đối tượng.",
      "điều kiện gửi thông điệp.",
      "nội dung thông điệp."
    ],
    "ans": 2,
    "hint": "Cặp ngoặc vuông chứa guard condition, ví dụ [số dư &gt;= số tiền].",
    "exp": "Đáp án đúng: <b>điều kiện gửi thông điệp.</b> Cặp ngoặc vuông <code>[ ]</code> biểu diễn điều kiện bảo vệ (guard condition): thông điệp chỉ được gửi đi khi điều kiện trong ngoặc đúng (lặp dùng dấu <code>*</code>, hủy dùng dấu <code>X</code>)."
  },
  {
    "id": "it3120_old_168",
    "chapter": 4,
    "topic": "Sơ đồ ca sử dụng · Chiều mũi tên <<extend>>",
    "source": "Đề CK 20222 · #9e7625 · Đề CK 20222 · #7e72bc",
    "type": "mc",
    "q": "Đối với sơ đồ ca sử dụng sau, phát biểu nào là đúng?",
    "visual": {
      "kind": "uml_uc",
      "prefix": "ck222_ext",
      "w": 420,
      "h": 150,
      "ucs": [
        {
          "cx": 105,
          "cy": 78,
          "rx": 52,
          "ry": 26,
          "label": "A"
        },
        {
          "cx": 315,
          "cy": 78,
          "rx": 52,
          "ry": 26,
          "label": "B"
        }
      ],
      "lines": [
        {
          "kind": "extend",
          "x1": 157,
          "y1": 78,
          "x2": 261,
          "y2": 78,
          "label": "<<extend>>",
          "lx": 210,
          "ly": 66
        }
      ],
      "actors": []
    },
    "opts": [
      "B sử dụng A, bắt buộc",
      "B sử dụng A, không bắt buộc",
      "A sử dụng B, bắt buộc",
      "A sử dụng B, không bắt buộc"
    ],
    "ans": 1,
    "hint": "Mũi tên &lt;&lt;extend&gt;&gt; đi từ ca sử dụng mở rộng (extension) chỉ về ca sử dụng cơ sở (base).",
    "exp": "Đáp án đúng: <b>B sử dụng A, không bắt buộc</b>. Với quan hệ <code>&lt;&lt;extend&gt;&gt;</code>, mũi tên nét đứt hướng từ ca sử dụng mở rộng (<code>A</code>) về ca sử dụng cơ sở (<code>B</code>), nghĩa là <code>B</code> có thể gọi thêm <code>A</code> khi thỏa điều kiện (không bắt buộc)."
  },
  {
    "id": "it3120_old_169",
    "chapter": 6,
    "topic": "Máy trạng thái · Hành vi đầu ra",
    "source": "Đề CK 20222 · #44905f · Đề CK 20222 · #05fc85",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Sự ứng xử (đầu ra của máy trạng thái) của một đối tượng được thể hiện ...",
    "opts": [
      "trong một trạng thái",
      "trên đường dịch chuyển trạng thái",
      "cả hai trường hợp trên"
    ],
    "ans": 2,
    "hint": "Máy trạng thái UML kết hợp cả Moore (entry/do/exit action trong trạng thái) và Mealy (effect trên transition).",
    "exp": "Đáp án đúng: <b>cả hai trường hợp trên</b>. Biểu đồ trạng thái UML hỗ trợ cả hành động gắn với trạng thái (<code>entry</code>, <code>do</code>, <code>exit</code>) lẫn hành động thực thi trên đường dịch chuyển (transition effect)."
  },
  {
    "id": "it3120_old_170",
    "chapter": 11,
    "topic": "Nguyên mẫu giao diện người dùng",
    "source": "Đề CK 20222 · #ffb2e0 · Đề CK 20222 · #2e0459",
    "type": "mc",
    "q": "Mục đích xây dựng nguyên mẫu giao diện người dùng để ...?",
    "opts": [
      "Cung cấp một công cụ phần mềm có chức năng thu thập phản hồi từ người dùng",
      "Thăm dò, thu thập ý kiến người dùng về các yêu cầu chức năng của hệ thống",
      "Cung cấp một phiên bản chạy thử của hệ thống với đầy đủ khả năng xử lý logic bên trong"
    ],
    "ans": 1,
    "hint": "UI prototype là mô hình sơ thảo giúp người dùng hình dung và đóng góp ý kiến, không có đầy đủ logic backend.",
    "exp": "Đáp án đúng: <b>Thăm dò, thu thập ý kiến người dùng về các yêu cầu chức năng của hệ thống</b>. Nguyên mẫu giao diện giúp trực quan hóa ý tưởng tương tác để sớm nhận phản hồi và hiệu chỉnh yêu cầu trước khi lập trình đầy đủ."
  },
  {
    "id": "it3120_old_171",
    "chapter": 5,
    "topic": "Mục đích phát hiện các lớp lĩnh vực",
    "source": "Đề CK 20222 · #2e6068 · Đề CK 20222 · #d2e606",
    "type": "mc",
    "q": "Đâu là mục đích cho việc phát hiện các lớp lĩnh vực?",
    "opts": [
      "Để thể hiện các khái niệm trong hệ thống nghiệp vụ và mối quan hệ giữa chúng.",
      "Để thể hiện các lớp thực thể trong hệ thống và mối quan hệ giữa chúng.",
      "Để thể hiện các thực thể trong cơ sở dữ liệu và mối quan hệ giữa chúng."
    ],
    "ans": 0,
    "hint": "Domain model nắm bắt từ vựng/khái niệm của thế giới thực nghiệp vụ, trước khi ánh xạ sang lớp phần mềm hay bảng CSDL.",
    "exp": "Đáp án đúng: <b>Để thể hiện các khái niệm trong hệ thống nghiệp vụ và mối quan hệ giữa chúng.</b> Mô hình lĩnh vực (domain model) mô phỏng các khái niệm và quy tắc thực tế trong miền bài toán, độc lập với giải pháp phần mềm hay CSDL."
  },
  {
    "id": "it3120_old_172",
    "chapter": 6,
    "topic": "Sơ đồ biểu diễn tương tác nhiều đối tượng",
    "source": "Đề CK 20222 · #e529db · Đề CK 20222 · #5d038a",
    "type": "mc",
    "q": "Sơ đồ nào sau đây phù hợp nhất để biểu diễn hành vi của nhiều đối tượng trong một ca sử dụng?",
    "opts": [
      "Sơ đồ trạng thái (State Diagram)",
      "Sơ đồ cộng tác (Collaboration Diagram)",
      "Sơ đồ lớp (Class Diagram)",
      "Sơ đồ hoạt động (Activity Diagram)"
    ],
    "ans": 1,
    "hint": "State mô tả 1 đối tượng; Class là tĩnh; Activity mô tả luồng quy trình. Sơ đồ nào mô tả các đối tượng trao đổi thông điệp?",
    "exp": "Đáp án đúng: <b>Sơ đồ cộng tác (Collaboration Diagram)</b>. Sơ đồ cộng tác (gọi là Communication Diagram trong UML 2.x) thuộc nhóm sơ đồ tương tác, chuyên mô tả cách nhiều đối tượng phối hợp gửi thông điệp để thực hiện một ca sử dụng. <i>Lưu ý đính chính: bản PDF gốc có vết tô vàng nhầm Sơ đồ hoạt động.</i>"
  },
  {
    "id": "it3120_old_173",
    "chapter": 3,
    "topic": "Định nghĩa quy trình nghiệp vụ",
    "source": "Đề CK 20222 · #ca9c61 · Đề CK 20222 · #b24174",
    "type": "mc",
    "q": "Phát biểu nào sau đây về quy trình nghiệp vụ là chính xác?",
    "opts": [
      "Quy trình nghiệp vụ là một chuỗi hoạt động nghiệp vụ có thứ tự nhằm đạt được một kết quả cụ thể nào đó.",
      "Quy trình nghiệp vụ là một chuỗi có thứ tự của những tương tác giữa người dùng và hệ thống phần mềm nhằm đạt được một kết quả cụ thể nào đó.",
      "Trong một quy trình nghiệp vụ, mỗi hoạt động tương ứng với một chức năng của hệ thống phần mềm.",
      "Quy trình nghiệp vụ là một tập hợp hoạt động nghiệp vụ có liên quan chặt chẽ với nhau."
    ],
    "ans": 0,
    "hint": "Quy trình nghiệp vụ tồn tại cả khi chưa có phần mềm và có tính trình tự hướng mục tiêu.",
    "exp": "Đáp án đúng: <b>Quy trình nghiệp vụ là một chuỗi hoạt động nghiệp vụ có thứ tự nhằm đạt được một kết quả cụ thể nào đó.</b> Quy trình nghiệp vụ không nhất thiết gắn với phần mềm và đòi hỏi thứ tự thực hiện hướng đến một kết quả cụ thể thay vì chỉ là tập hợp hoạt động liên quan chặt chẽ."
  },
  {
    "id": "it3120_old_174",
    "chapter": 7,
    "topic": "Mục đích kiến trúc phân tầng",
    "source": "Đề CK 20222 · #c58905 · Đề CK 20222 · #4d00b1",
    "type": "mc",
    "q": "Kiến trúc phân tầng thường được sử dụng để",
    "opts": [
      "Phân chia các lớp trong hệ thống theo các khối chức năng",
      "Phân chia các lớp trong hệ thống theo mức độ tương tác giữa các đối tượng của chúng",
      "Phân chia các lớp trong hệ thống theo các cây kế thừa",
      "Phân chia các lớp trong hệ thống theo các xu thế phát triển"
    ],
    "ans": 0,
    "hint": "Các tầng (Presentation, Business Logic, Data Access...) gom lớp theo nhóm vai trò/khối chức năng.",
    "exp": "Đáp án đúng: <b>Phân chia các lớp trong hệ thống theo các khối chức năng</b>. Kiến trúc phân tầng tổ chức hệ thống thành các lớp ngang theo trách nhiệm/khối chức năng (trình diễn, nghiệp vụ, truy cập dữ liệu...). <i>Lưu ý đính chính: bản PDF gốc có vết tô vàng nhầm &quot;xu thế phát triển&quot;.</i>"
  },
  {
    "id": "it3120_old_175",
    "chapter": 4,
    "topic": "Sơ đồ ca sử dụng · Tác nhân bị động",
    "source": "Đề CK 20222 · #4f5c46 · Đề CK 20222 · #8680b3",
    "type": "mc",
    "q": "Phát biểu nào phù hợp nhất cho biểu đồ sau?",
    "visual": {
      "kind": "uml_uc",
      "prefix": "ck222_act",
      "w": 420,
      "h": 170,
      "actors": [
        {
          "x": 95,
          "y": 85,
          "label": "A"
        }
      ],
      "ucs": [
        {
          "cx": 300,
          "cy": 85,
          "rx": 60,
          "ry": 30,
          "label": "U"
        }
      ],
      "lines": [
        {
          "kind": "nav",
          "x1": 240,
          "y1": 85,
          "x2": 122,
          "y2": 85
        }
      ]
    },
    "opts": [
      "A tham gia đóng vai trò khởi tạo ca sử dụng U",
      "U cung cấp thông tin cho A",
      "A tham gia một cách bị động trong ca sử dụng U",
      "A cung cấp thông tin cho U"
    ],
    "ans": 2,
    "hint": "Mũi tên đi từ ca sử dụng U hướng về tác nhân A (khác với A → U là tác nhân khởi tạo).",
    "exp": "Đáp án đúng: <b>A tham gia một cách bị động trong ca sử dụng U</b>. Theo quy ước mũi tên hướng tương tác/khởi tạo trong sơ đồ Use Case: <code>A → U</code> biểu thị <code>A</code> chủ động khởi tạo <code>U</code> (primary actor), còn <code>U → A</code> biểu thị <code>U</code> gọi tới <code>A</code> nên <code>A</code> đóng vai trò bị động/phụ trợ (secondary actor)."
  },
  {
    "id": "it3120_old_176",
    "chapter": 7,
    "topic": "Công dụng của Deployment Diagram",
    "source": "Đề CK 20222 · #86b467 · Đề CK 20222 · #467fc8",
    "type": "ms",
    "q": "Biểu đồ triển khai (deployment diagram) trong UML có thể được dùng để ... (Chọn các đáp án phù hợp)",
    "opts": [
      "Biểu diễn hạ tầng công nghệ thông tin của một tổ chức",
      "Biểu diễn sự phân nhóm cho các lớp thuộc mô hình thiết kế hệ thống",
      "Biểu diễn các bộ phận trong một hệ thống hướng thành phần",
      "Biểu diễn sự phân cấp chức năng của hệ thống",
      "Biểu diễn việc bố trí các thành phần của hệ thống lên các nút tính toán của một hạ tầng CNTT"
    ],
    "ans": [
      0,
      4
    ],
    "hint": "Phân nhóm lớp dùng Package Diagram; phân rã thành phần phần mềm dùng Component Diagram.",
    "exp": "Các đáp án đúng: <b>Biểu diễn hạ tầng công nghệ thông tin của một tổ chức</b> và <b>Biểu diễn việc bố trí các thành phần của hệ thống lên các nút tính toán của một hạ tầng CNTT</b>. Deployment Diagram mô hình hóa các node vật lý/hạ tầng mạng và việc cài đặt artifact/component lên từng node."
  },
  {
    "id": "it3120_old_177",
    "chapter": 5,
    "topic": "Cơ số (Multiplicity) hợp lệ trong UML",
    "source": "Đề CK 20222 · #faa757 · Đề CK 20222 · #aa757d",
    "type": "mc",
    "q": "Cái nào dưới đây không phải là biểu diễn hợp lệ của cơ số (multiplicity) của 1 liên kết giữa 2 lớp?",
    "opts": [
      "0..4",
      "i..j",
      "1",
      "3..*"
    ],
    "ans": 1,
    "hint": "Cơ số UML phải dùng số nguyên không âm cụ thể hoặc ký hiệu * (không giới hạn).",
    "exp": "Đáp án đúng: <b>i..j</b>. Trong UML, cận dưới và cận trên của multiplicity phải là giá trị nguyên không âm xác định (cận trên có thể là <code>*</code>). Biểu thức biến chữ cái <code>i..j</code> không phải là cú pháp multiplicity hợp lệ."
  },
  {
    "id": "it3120_old_178",
    "chapter": 3,
    "topic": "Nhận diện yêu cầu phi chức năng",
    "source": "Đề CK 20222 · #2d0b8c · Đề CK 20222 · #19c88a",
    "type": "ms",
    "q": "Các yêu cầu nào sau đây là yêu cầu phi chức năng? (Chọn các đáp án phù hợp)",
    "opts": [
      "Hệ thống cần hỗ trợ người dùng thực hiện việc nộp hồ sơ đăng ký trực tuyến.",
      "Hệ thống cần cho phép 50 người dùng có thể đồng thời thực hiện việc nộp hồ sơ đăng ký trực tuyến.",
      "Hệ thống cần cho phép người dùng lưu lại bản nháp (để tiếp tục thực hiện sau đó) hồ sơ đăng ký trực tuyến.",
      "Hệ thống cần cho phép người dùng sử dụng giao diện tiếng Việt hoặc tiếng Anh khi thực hiện việc nộp hồ sơ đăng ký trực tuyến."
    ],
    "ans": [
      1,
      3
    ],
    "hint": "Nộp hồ sơ và lưu bản nháp là tính năng nghiệp vụ; số người dùng đồng thời và đa ngôn ngữ giao diện là thuộc tính chất lượng/ràng buộc.",
    "exp": "Các đáp án đúng: <b>Hệ thống cần cho phép 50 người dùng có thể đồng thời thực hiện việc nộp hồ sơ đăng ký trực tuyến.</b> (hiệu năng/tải) và <b>Hệ thống cần cho phép người dùng sử dụng giao diện tiếng Việt hoặc tiếng Anh khi thực hiện việc nộp hồ sơ đăng ký trực tuyến.</b> (đa ngôn ngữ/tính dễ dùng)."
  },
  {
    "id": "it3120_old_179",
    "chapter": 9,
    "topic": "Cơ sở thiết kế CSDL từ mô hình UML",
    "source": "Đề CK 20222 · #b7a399 · Đề CK 20222 · #92ff38",
    "type": "mc",
    "q": "Việc thiết kế cơ sở dữ liệu được thực hiện dựa trên biểu đồ nào trong UML?",
    "opts": [
      "Biểu đồ trạng thái",
      "Biểu đồ lớp",
      "Biểu đồ tuần tự",
      "Biểu đồ ca sử dụng"
    ],
    "ans": 1,
    "hint": "Ánh xạ cấu trúc lớp, thuộc tính và bản số liên kết sang bảng, cột và khóa ngoại.",
    "exp": "Đáp án đúng: <b>Biểu đồ lớp</b>. Lược đồ CSDL quan hệ (ERD/bảng) được chuyển đổi trực tiếp từ biểu đồ lớp (cấu trúc tĩnh, thuộc tính, liên kết và bản số)."
  },
  {
    "id": "it3120_old_180",
    "chapter": 1,
    "topic": "Nhóm sơ đồ động trong UML",
    "source": "Đề CK 20222 · #d1c7b1 · Đề CK 20222 · #c7b102",
    "type": "mc",
    "q": "Các sơ đồ nào thể hiện khía cạnh động của hệ thống?",
    "opts": [
      "Trình tự, Cộng tác, Trạng thái, Hoạt động",
      "Lớp, Đối tượng, Thành phần, Triển khai",
      "Ca sử dụng, Lớp, Đối tượng, Thành phần, Triển khai",
      "Trình tự, Ca sử dụng, Lớp, Trạng thái, Hoạt động"
    ],
    "ans": 0,
    "hint": "Loại trừ ngay mọi phương án chứa Lớp, Đối tượng, Thành phần, Triển khai (đều là tĩnh).",
    "exp": "Đáp án đúng: <b>Trình tự, Cộng tác, Trạng thái, Hoạt động</b>. Cả bốn sơ đồ này đều mô tả hành vi động (tương tác theo thời gian, chuyển đổi trạng thái và luồng công việc)."
  },
  {
    "id": "it3120_old_181",
    "chapter": 1,
    "topic": "Bản chất của OOAD và ngôn ngữ cài đặt",
    "source": "Đề CK 20222 · #508b47 · Đề CK 20222 · #9508b4",
    "type": "mc",
    "q": "Phát biểu nào dưới đây không chính xác về phân tich thiết kế hướng đối tượng?",
    "opts": [
      "Trong phân tích thiết kế hướng đối tượng, hệ thống được nhìn nhận như một tập đối tượng có kết nối với nhau, cộng tác với nhau để tạo nên hành vi của hệ thống.",
      "Bản thiết kế của phương pháp phân tích thiết kế hướng đối tượng phải được thực hiện băng các ngôn ngữ lập trình hướng đối tượng.",
      "Bản thiết kế của phương pháp phân tích thiết kế hướng đối tượng không nhất thiết được thực hiện băng các ngôn ngữ lập trình hướng đối tượng."
    ],
    "ans": 1,
    "hint": "Hai phương án cuối mâu thuẫn trực tiếp với nhau — một trong hai chắc chắn sai!",
    "exp": "Đáp án đúng: <b>Bản thiết kế của phương pháp phân tích thiết kế hướng đối tượng phải được thực hiện băng các ngôn ngữ lập trình hướng đối tượng.</b> OOAD là tư duy phân tích thiết kế ở mức mô hình; bản thiết kế hoàn toàn có thể được cài đặt bằng ngôn ngữ hướng thủ tục (như C) nhờ dùng struct và hàm thao tác, dù dùng ngôn ngữ OOP sẽ tự nhiên hơn."
  },
  {
    "id": "it3120_old_182",
    "chapter": 7,
    "topic": "Nguyên tắc gom lớp vào gói (Package)",
    "source": "Đề CK 20222 · #b2911e · Đề CK 20222 · #11e60b",
    "type": "ms",
    "q": "Những trường hợp nào nên đưa các lớp vào cùng một gói (Chọn các đáp án phù hợp)",
    "opts": [
      "Các lớp trên cùng một cây kế thừa",
      "Các lớp thiết kế cho cùng một khối chức năng",
      "Các lớp có cùng một xu thế phát triển",
      "Các lớp mà đối tượng của chúng ít tương tác với nhau"
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Gom nhóm theo độ kết dính chức năng và cùng lý do/tốc độ thay đổi (Common Closure Principle).",
    "exp": "Các đáp án đúng: <b>Các lớp thiết kế cho cùng một khối chức năng</b> và <b>Các lớp có cùng một xu thế phát triển</b>. Theo nguyên lý đóng gói (CCP/CRP), nên đưa các lớp cùng phục vụ một chức năng hoặc thường xuyên thay đổi/tiến hóa cùng nhau vào chung một package để giảm phụ thuộc chéo giữa các gói."
  },
  {
    "id": "it3120_old_183",
    "chapter": 8,
    "topic": "Tư liệu hóa phương thức trong thiết kế chi tiết",
    "source": "Đề CK 20222 · #05938e · Đề CK 20222 · #260593",
    "type": "ms",
    "q": "Trong việc thiết kế chi tiết, những hình thức nào thường được sử dụng để tư liệu hóa phương thức? (Chọn các đáp án phù hợp)",
    "opts": [
      "Giả ngữ.",
      "Biểu đồ lớp.",
      "Biểu đồ đối tượng.",
      "Biểu đồ hoạt động."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Để mô tả thuật toán/luồng xử lý bên trong một phương thức, dùng công cụ mô tả logic thay vì biểu đồ tĩnh.",
    "exp": "Các đáp án đúng: <b>Giả ngữ.</b> và <b>Biểu đồ hoạt động.</b> Pseudocode (giả ngữ) và Activity Diagram đều mô tả trực tiếp từng bước xử lý, rẽ nhánh và vòng lặp của thuật toán bên trong một phương thức; Class/Object Diagram chỉ mô tả cấu trúc tĩnh. <i>Lưu ý đính chính: bản PDF gốc có vết tô vàng nhầm Biểu đồ lớp.</i>"
  },
  {
    "id": "it3120_old_184",
    "chapter": 3,
    "topic": "Phân loại sự kiện · Sự kiện nội",
    "source": "Đề CK 20232 · Câu 1",
    "type": "mc",
    "q": "Trong 1 hệ thống quản lý bán hàng sự kiện nào là sự kiện nội?",
    "opts": [
      "Mặt hàng bán chạy đã hết",
      "Khách hàng yêu cầu trả hàng",
      "Khách hàng muốn làm thẻ hội viên",
      "Khách hàng yêu cầu thanh toán"
    ],
    "ans": 0,
    "hint": "Sự kiện nội (state event) phát sinh từ sự thay đổi trạng thái bên trong hệ thống.",
    "exp": "Đáp án đúng: <b>Mặt hàng bán chạy đã hết</b>. Đây là sự kiện nội (state event) do trạng thái tồn kho trong hệ thống chạm ngưỡng 0; ba lựa chọn còn lại đều là sự kiện ngoại (external event) do tác nhân khách hàng khởi phát."
  },
  {
    "id": "it3120_old_185",
    "chapter": 3,
    "topic": "Phân loại sự kiện · Sự kiện thời gian",
    "source": "Đề CK 20232 · Câu 2",
    "type": "mc",
    "q": "Trong 1 hệ thống chăm sóc khách hàng sự kiện nào thuộc nhóm sự kiện thời gian?",
    "opts": [
      "Khách hàng yêu cầu bảo hành",
      "Khách hàng hỏi cách sử dụng sản phẩm",
      "Đến ngày sinh nhật của khách hàng",
      "Khách hàng thông báo lỗi sản phẩm"
    ],
    "ans": 2,
    "hint": "Temporal event xảy ra khi đồng hồ/lịch chạm tới một mốc thời điểm xác định.",
    "exp": "Đáp án đúng: <b>Đến ngày sinh nhật của khách hàng</b>. Sự kiện thời gian (temporal event) tự động kích hoạt khi đạt đến mốc thời gian nhất định mà không cần tác nhân gửi yêu cầu."
  },
  {
    "id": "it3120_old_186",
    "chapter": 4,
    "topic": "Hoạt động xác định và đặc tả ca sử dụng",
    "source": "Đề CK 20232 · Câu 3",
    "type": "mc",
    "q": "Trong Phân tích và Thiết kế hệ thống các ca sử dụng được xác định và đặc tả trong hoạt động nào?",
    "opts": [
      "Mô hình hóa cấu trúc",
      "Mô hình hóa hành vi",
      "Mô hình hóa chức năng",
      "Thiết kế giao diện"
    ],
    "ans": 2,
    "hint": "Functional Modeling = Use Case Diagram + Use Case Descriptions.",
    "exp": "Đáp án đúng: <b>Mô hình hóa chức năng</b>. Mô hình hóa chức năng (Functional Modeling) nhận diện các tác nhân, ca sử dụng và biên soạn bản đặc tả cho từng ca sử dụng."
  },
  {
    "id": "it3120_old_187",
    "chapter": 3,
    "topic": "Yêu cầu chức năng",
    "source": "Đề CK 20232 · Câu 4",
    "type": "mc",
    "q": "Những công việc hệ thống phải làm để hỗ trợ các hoạt động tác nghiệp của người dùng được ghi nhận trong nhóm yêu cầu nào?",
    "opts": [
      "Yêu cầu chức năng",
      "Yêu cầu bảo mật",
      "Yêu cầu sao lưu dữ liệu",
      "Yêu cầu phong cách giao diện"
    ],
    "ans": 0,
    "hint": "Các hành vi/nghiệp vụ cốt lõi hệ thống phải cung cấp thuộc nhóm yêu cầu nào?",
    "exp": "Đáp án đúng: <b>Yêu cầu chức năng</b>. Yêu cầu chức năng (Functional Requirements) đặc tả các công việc và dịch vụ cụ thể hệ thống phải thực hiện; bảo mật, sao lưu và phong cách giao diện là yêu cầu phi chức năng."
  },
  {
    "id": "it3120_old_188",
    "chapter": 4,
    "topic": "Loại liên kết không có trong sơ đồ ca sử dụng",
    "source": "Đề CK 20232 · Câu 5",
    "type": "mc",
    "q": "Loại liên kết nào không có trong sơ đồ ca sử dụng?",
    "opts": [
      "Kế thừa",
      "Bao gồm",
      "Bộ phận-tổng thể",
      "Mở rộng"
    ],
    "ans": 2,
    "hint": "Aggregation/Composition (bộ phận-tổng thể) dùng trong biểu đồ lớp, không dùng trong biểu đồ ca sử dụng.",
    "exp": "Đáp án đúng: <b>Bộ phận-tổng thể</b>. Biểu đồ ca sử dụng chỉ sử dụng các liên kết giữa các UC gồm kế thừa (generalization), bao gồm (<code>&lt;&lt;include&gt;&gt;</code>) và mở rộng (<code>&lt;&lt;extend&gt;&gt;</code>), không dùng quan hệ bộ phận-tổng thể."
  },
  {
    "id": "it3120_old_189",
    "chapter": 4,
    "topic": "Loại liên kết có trong sơ đồ ca sử dụng",
    "source": "Đề CK 20232 · Câu 6",
    "type": "mc",
    "q": "Loại liên kết nào có trong sơ đồ ca sử dụng?",
    "opts": [
      "Mở rộng",
      "Kết tập",
      "Phụ thuộc",
      "Hợp thành"
    ],
    "ans": 0,
    "hint": "Extend (mở rộng) là quan hệ chuẩn trong Use Case Diagram.",
    "exp": "Đáp án đúng: <b>Mở rộng</b>. Quan hệ mở rộng (<code>&lt;&lt;extend&gt;&gt;</code>) là liên kết hợp lệ trong sơ đồ ca sử dụng; Kết tập và Hợp thành thuộc sơ đồ lớp."
  },
  {
    "id": "it3120_old_190",
    "chapter": 6,
    "topic": "Thứ tự gửi thông điệp trên sơ đồ tuần tự",
    "source": "Đề CK 20232 · Câu 9",
    "type": "mc",
    "q": "Chọn nhận xét đúng về thứ tự gửi thông điệp trong sơ đồ tuần tự?",
    "opts": [
      "Từ trái sang phải, thông điệp bên trái được gửi trước",
      "Từ trên xuống dưới, thông điệp ở trên được gửi trước",
      "Từ trái sang phải, thông điệp bên phải được gửi trước",
      "Từ trên xuống dưới, thông điệp bên dưới được gửi trước"
    ],
    "ans": 1,
    "hint": "Trục tung (đường đời/lifeline) biểu diễn dòng chảy thời gian đi xuống.",
    "exp": "Đáp án đúng: <b>Từ trên xuống dưới, thông điệp ở trên được gửi trước</b>. Trong sơ đồ tuần tự (Sequence Diagram), thời gian trôi dọc theo trục tung từ trên xuống dưới."
  },
  {
    "id": "it3120_old_191",
    "chapter": 6,
    "topic": "Loại thông điệp trong sơ đồ tuần tự · Return message",
    "source": "Đề CK 20232 · Câu 10",
    "type": "mc",
    "q": "Loại thông điệp nào không yêu cầu đối tượng nhận thông điệp thực hiện 1 công việc?",
    "opts": [
      "Thông điệp đồng bộ",
      "Thông điệp không đồng bộ",
      "Thông điệp tìm thấy",
      "Thông điệp trả về"
    ],
    "ans": 3,
    "hint": "Thông điệp nét đứt chỉ phản hồi kết quả xử lý trước đó về nơi gọi.",
    "exp": "Đáp án đúng: <b>Thông điệp trả về</b>. Thông điệp trả về (return/reply message) chỉ gửi lại kết quả của một lời gọi đã hoàn thành, không yêu cầu bên nhận khởi phát xử lý mới."
  },
  {
    "id": "it3120_old_192",
    "chapter": 1,
    "topic": "Các pha của Tiến trình hợp nhất (UP)",
    "source": "Đề CK 20232 · Câu 13",
    "type": "mc",
    "q": "Mục nào không phải tên 1 pha của tiến trình hợp nhất?",
    "opts": [
      "Khởi đầu",
      "Yêu cầu",
      "Đặc tả",
      "Chuyển giao"
    ],
    "ans": 1,
    "hint": "4 pha của UP: Khởi đầu (Inception), Đặc tả (Elaboration), Thực thi (Construction), Chuyển giao (Transition). Yêu cầu là luồng công việc (discipline/workflow).",
    "exp": "Đáp án đúng: <b>Yêu cầu</b>. Trong Unified Process (UP), Yêu cầu (Requirements) là một luồng công việc (discipline), không phải tên pha (4 pha là Khởi đầu, Đặc tả, Thực thi/Xây dựng và Chuyển giao)."
  },
  {
    "id": "it3120_old_193",
    "chapter": 1,
    "topic": "Tên một pha của Tiến trình hợp nhất (UP)",
    "source": "Đề CK 20232 · Câu 14",
    "type": "mc",
    "q": "Mục nào là tên 1 pha của tiến trình hợp nhất?",
    "opts": [
      "Yêu cầu",
      "Thiết kế",
      "Chuyển giao",
      "Kiểm thử"
    ],
    "ans": 2,
    "hint": "Phân biệt 4 pha ngang (Inception, Elaboration, Construction, Transition) với các workflow dọc.",
    "exp": "Đáp án đúng: <b>Chuyển giao</b>. Chuyển giao (Transition) là pha thứ 4 của UP; Yêu cầu, Thiết kế và Kiểm thử là các luồng công việc diễn ra xuyên suốt các pha."
  },
  {
    "id": "it3120_old_194",
    "chapter": 1,
    "topic": "UP · Công việc trong vòng lặp ở pha Đặc tả",
    "source": "Đề CK 20232 · Câu 15",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong UP những công việc nào có thể được thực hiện trong 1 vòng lặp ở pha Đặc tả?",
    "opts": [
      "Mô hình hóa nghiệp vụ",
      "Yêu cầu",
      "Thiết kế",
      "Tất cả các công việc đã được liệt kê"
    ],
    "ans": 3,
    "hint": "UP có cấu trúc ma trận lặp: mỗi vòng lặp có thể chạy tất cả các workflow với cường độ khác nhau.",
    "exp": "Đáp án đúng: <b>Tất cả các công việc đã được liệt kê</b>. Trong UP, mọi pha đều gồm các vòng lặp và trong mỗi vòng lặp ở pha Đặc tả (Elaboration) đều có thể thực hiện mô hình hóa nghiệp vụ, yêu cầu, thiết kế (với tỷ trọng phù hợp)."
  },
  {
    "id": "it3120_old_195",
    "chapter": 1,
    "topic": "UP · Công việc trong vòng lặp ở pha Thực thi",
    "source": "Đề CK 20232 · Câu 16",
    "type": "mc",
    "shuffleOpts": false,
    "q": "Trong UP những công việc nào có thể được thực hiện trong 1 vòng lặp ở pha Thực thi?",
    "opts": [
      "Thiết kế",
      "Kiểm thử",
      "Quản lý dự án",
      "Tất cả các công việc đã được liệt kê"
    ],
    "ans": 3,
    "hint": "Mỗi vòng lặp trong UP đều là một tiểu dự án đầy đủ gồm cả các workflow phát triển và hỗ trợ.",
    "exp": "Đáp án đúng: <b>Tất cả các công việc đã được liệt kê</b>. Trong pha Thực thi (Construction) của UP, mỗi vòng lặp vẫn thực hiện song song thiết kế tinh chỉnh, cài đặt, kiểm thử và quản lý dự án."
  },
  {
    "id": "it3120_old_196",
    "chapter": 7,
    "topic": "Kiến trúc Client-Server · Thành phần trên máy chủ",
    "source": "Đề CK 20232 · Câu 19",
    "type": "mc",
    "q": "Trong các mô hình kiến trúc dựa trên máy khách, dựa trên máy chủ, và máy khách-máy chủ thành phần nào của hệ thống thường được triển khai trên máy chủ để tiện bảo vệ và quản lý?",
    "opts": [
      "Thành phần trình diễn",
      "Thành phần lưu trữ dữ liệu",
      "Thành phần ứng dụng",
      "Thành phần truy cập dữ liệu"
    ],
    "ans": 1,
    "hint": "Tài nguyên dùng chung nhạy cảm nhất cần bảo mật, sao lưu tập trung là gì?",
    "exp": "Đáp án đúng: <b>Thành phần lưu trữ dữ liệu</b>. Cơ sở dữ liệu/lưu trữ dữ liệu thường được đặt tập trung trên máy chủ chuyên dụng để dễ kiểm soát quyền truy cập, sao lưu, phục hồi và đảm bảo tính nhất quán."
  },
  {
    "id": "it3120_old_197",
    "chapter": 7,
    "topic": "Kiến trúc Client-Server · Thành phần trên máy khách",
    "source": "Đề CK 20232 · Câu 20",
    "type": "mc",
    "q": "Trong các mô hình kiến trúc máy khách-máy chủ như các mô hình 2-dãy, 3-dãy, 4-dãy thành phần nào của hệ thống thường hoạt động trên máy khách?",
    "opts": [
      "Thành phần trình diễn",
      "Thành phần lưu trữ dữ liệu",
      "Thành phần ứng dụng",
      "Thành phần truy cập dữ liệu"
    ],
    "ans": 0,
    "hint": "Người dùng tương tác trực tiếp với thiết bị máy khách qua thành phần nào?",
    "exp": "Đáp án đúng: <b>Thành phần trình diễn</b>. Thành phần trình diễn (Presentation / giao diện người dùng) chạy trên máy khách (client) để hiển thị thông tin và tiếp nhận thao tác nhập liệu từ người dùng."
  },
  {
    "id": "it3120_old_198",
    "chapter": 5,
    "topic": "Sản phẩm của mô hình hóa cấu trúc",
    "source": "Đề CK 20241 · Câu 1",
    "type": "mc",
    "q": "Loại sơ đồ nào là sản phẩm đầu ra của mô hình hóa cấu trúc?",
    "opts": [
      "Sơ đồ ca sử dụng",
      "Sơ đồ lớp",
      "Sơ đồ tuần tự",
      "Sơ đồ hoạt động"
    ],
    "ans": 1,
    "hint": "Structural Modeling cho ra mô hình lớp và mô hình đối tượng.",
    "exp": "Đáp án đúng: <b>Sơ đồ lớp</b>. Sơ đồ lớp (Class Diagram) là sản phẩm chính của hoạt động mô hình hóa cấu trúc (Structural Modeling)."
  },
  {
    "id": "it3120_old_199",
    "chapter": 6,
    "topic": "Sản phẩm của mô hình hóa hành vi",
    "source": "Đề CK 20241 · Câu 2",
    "type": "mc",
    "q": "Loại sơ đồ nào là sản phẩm đầu ra của mô hình hóa hành vi?",
    "opts": [
      "Sơ đồ ca sử dụng",
      "Sơ đồ lớp",
      "Sơ đồ tuần tự",
      "Sơ đồ triển khai"
    ],
    "ans": 2,
    "hint": "Behavioral Modeling gồm Sequence, Communication và State Machine Diagram.",
    "exp": "Đáp án đúng: <b>Sơ đồ tuần tự</b>. Sơ đồ tuần tự (Sequence Diagram) là đầu ra tiêu biểu của mô hình hóa hành vi (Use Case thuộc mô hình hóa chức năng; Class và Deployment thuộc cấu trúc)."
  },
  {
    "id": "it3120_old_200",
    "chapter": 6,
    "topic": "Thành phần của sơ đồ tuần tự",
    "source": "Đề CK 20241 · Câu 12",
    "type": "mc",
    "q": "Thành phần nào không phải 1 phần tử của sơ đồ tuần tự?",
    "opts": [
      "Tác nhân thực",
      "Bản thực hệ thống",
      "Ca sử dụng",
      "Thông điệp"
    ],
    "ans": 2,
    "hint": "Use Case (hình bầu dục) chỉ xuất hiện trong biểu đồ ca sử dụng.",
    "exp": "Đáp án đúng: <b>Ca sử dụng</b>. Sơ đồ tuần tự biểu diễn tương tác giữa các tác nhân, đối tượng/bản thực hệ thống và các thông điệp trao đổi; không chứa phần tử ca sử dụng (hình oval)."
  },
  {
    "id": "it3120_old_201",
    "chapter": 6,
    "topic": "Phạm vi biểu diễn thông điệp trên sơ đồ tuần tự",
    "source": "Đề CK 20241 · Câu 13",
    "type": "mc",
    "q": "Hãy cho biết thành phần nằm ngoài phạm vi biểu diễn thông điệp trên sơ đồ tuần tự?",
    "opts": [
      "Đối tượng gửi",
      "Đối tượng nhận",
      "Dung lượng bộ nhớ",
      "Các tham số"
    ],
    "ans": 2,
    "hint": "Sequence diagram mô tả luồng thông điệp logic, không phải tài nguyên phần cứng.",
    "exp": "Đáp án đúng: <b>Dung lượng bộ nhớ</b>. Thông điệp trên sơ đồ tuần tự xác định bên gửi, bên nhận, tên thao tác và tham số; không biểu diễn dung lượng bộ nhớ."
  },
  {
    "id": "it3120_old_202",
    "chapter": 7,
    "topic": "Phụ thuộc giữa các tầng kiến trúc",
    "source": "Đề CK 20241 · Câu 16",
    "type": "mc",
    "q": "Trong kiến trúc phân tầng đã đề cập trong học phần tầng kiến trúc hệ thống nào không phụ thuộc vào tầng lĩnh vực nghiệp vụ?",
    "opts": [
      "Tương tác người-máy",
      "Kiến trúc vật lý",
      "Quản lý dữ liệu",
      "Nền tảng"
    ],
    "ans": 3,
    "hint": "Tầng nghiệp vụ phụ thuộc vào tầng nền tảng (mạng, OS, thư viện cơ bản), chứ không ngược lại.",
    "exp": "Đáp án đúng: <b>Nền tảng</b>. Theo đáp án gốc CK 20241: tầng Lĩnh vực nghiệp vụ phụ thuộc vào tầng Nền tảng, còn tầng Nền tảng (Foundation) không phụ thuộc ngược vào tầng Lĩnh vực nghiệp vụ (thay đổi nghiệp vụ không làm đổi tầng nền tảng)."
  },
  {
    "id": "it3120_old_203",
    "chapter": 6,
    "topic": "Đặc điểm sơ đồ giao tiếp (Communication Diagram)",
    "source": "Đề CK 20242 · Kíp 3 · Q3",
    "type": "mc",
    "q": "Chọn đặc điểm đúng với sơ đồ giao tiếp?",
    "opts": [
      "Các đối tượng phải được sắp xếp thẳng hàng theo hàng ngang",
      "Các thông điệp được sắp xếp theo thời gian gửi, thông điệp được gửi trước được vẽ ở vị trí cao hơn.",
      "Bắt buộc phải có tác nhân",
      "Thứ tự gửi thông điệp được xác định bằng biểu thức thứ tự"
    ],
    "ans": 3,
    "hint": "Communication Diagram không dùng trục thời gian thẳng đứng mà dùng đánh số thứ tự phân cấp (1, 1.1, 2...).",
    "exp": "Đáp án đúng: <b>Thứ tự gửi thông điệp được xác định bằng biểu thức thứ tự</b>. Khác với sơ đồ tuần tự sắp theo trục dọc thời gian, sơ đồ giao tiếp đánh số thứ tự (sequence expression) trên mỗi thông điệp."
  },
  {
    "id": "it3120_old_204",
    "chapter": 3,
    "topic": "Yêu cầu phi chức năng (NFR)",
    "source": "Đề CK 20242 · Kíp 3 · Q5",
    "type": "ms",
    "q": "Chọn các yêu cầu phi chức năng?",
    "opts": [
      "Sinh viên tương tác với hệ thống bằng thiết bị di động.",
      "Sinh viên tra cứu lịch học.",
      "Sinh viên đăng ký học tập.",
      "Sử dụng cỡ chữ tối thiểu là 12 pt."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Tra cứu lịch học và đăng ký học tập là chức năng nghiệp vụ; nền tảng thiết bị và cỡ chữ là ràng buộc phi chức năng.",
    "exp": "Các đáp án đúng: <b>Sinh viên tương tác với hệ thống bằng thiết bị di động.</b> và <b>Sử dụng cỡ chữ tối thiểu là 12 pt.</b> Đây là các ràng buộc kỹ thuật/môi trường và khả năng sử dụng (phi chức năng)."
  },
  {
    "id": "it3120_old_205",
    "chapter": 4,
    "topic": "Quy tắc đặt tên ca sử dụng",
    "source": "Đề CK 20242 · Kíp 3 · Q6",
    "type": "mc",
    "q": "Chọn tên tương thích với quy tắc đặt tên cho ca sử dụng mà trong đó khách hàng lựa chọn sản phẩm với sự trợ giúp của hệ thống?",
    "opts": [
      "Sản Phẩm",
      "Chọn Sản Phẩm",
      "Lựa chọn",
      "Khách hàng chọn Sản Phẩm"
    ],
    "ans": 1,
    "hint": "Quy tắc đặt tên chuẩn: cụm Động từ + Bổ ngữ ngắn gọn, không đưa tên tác nhân vào.",
    "exp": "Đáp án đúng: <b>Chọn Sản Phẩm</b>. Tên ca sử dụng nên là cụm động từ – bổ ngữ mô tả rõ hành động và đối tượng tác động (không chỉ là danh từ, động từ trống rỗng hay chèn cả tên tác nhân)."
  },
  {
    "id": "it3120_old_206",
    "chapter": 1,
    "topic": "Nhận diện hoạt động có hỗ trợ của Hệ thống thông tin",
    "source": "Đề CK 20242 · Kíp 3 · Q7",
    "type": "mc",
    "q": "Trong các hoạt động quan sát được trong bối cảnh 1 nhà hàng như sau, hoạt động nào được thực hiện với sự trợ giúp của Hệ thống thông tin?",
    "opts": [
      "Khách hàng đến nhà hàng.",
      "Nhân viên tiếp đón mời khách vào nhà hàng.",
      "Khách hàng ngồi vào bàn.",
      "Khách hàng gọi món và nhân viên phục vụ bàn sử dụng máy tính bảng ghi nhận thông tin và chuyển đến bếp để chuẩn bị."
    ],
    "ans": 3,
    "hint": "Chỉ những hoạt động trao đổi/ghi nhận dữ liệu qua thiết bị phần mềm mới thuộc ranh giới HTTT.",
    "exp": "Đáp án đúng: <b>Khách hàng gọi món và nhân viên phục vụ bàn sử dụng máy tính bảng ghi nhận thông tin và chuyển đến bếp để chuẩn bị.</b> Ba hoạt động đầu hoàn toàn diễn ra ngoài thế giới thực không có tương tác với hệ thống phần mềm."
  },
  {
    "id": "it3120_old_207",
    "chapter": 5,
    "topic": "Nhận diện lớp lĩnh vực (Domain Class)",
    "source": "Đề CK 20242 · Kíp 3 · Q8",
    "type": "ms",
    "q": "Trong bối cảnh hệ thống quản lý thư viện hãy chọn các tên lớp lĩnh vực?",
    "opts": [
      "Sách",
      "Phiếu mượn sách",
      "Giao diện thông tin chi tiết về sách",
      "Cơ sở dữ liệu của hệ thống"
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Lớp lĩnh vực mô tả khái niệm thực tế trong nghiệp vụ, không bao gồm lớp giao diện hay CSDL.",
    "exp": "Các đáp án đúng: <b>Sách</b> và <b>Phiếu mượn sách</b>. Đây là các khái niệm thực thể cốt lõi của nghiệp vụ thư viện; giao diện thuộc tầng trình diễn, CSDL thuộc tầng lưu trữ kỹ thuật."
  },
  {
    "id": "it3120_old_208",
    "chapter": 6,
    "topic": "Đặc điểm sơ đồ tuần tự mức hệ thống (SSD)",
    "source": "Đề CK 20242 · Kíp 3 · Q10",
    "type": "ms",
    "q": "Các đặc điểm nào đúng với sơ đồ tuần tự mức hệ thống?",
    "opts": [
      "Các đối tượng tương tác chỉ bao gồm tác nhân và các đối tượng thuộc lĩnh vực ứng dụng.",
      "Hệ thống đang được phát triển được coi như 1 hộp đen và được biểu diễn như 1 đối tượng.",
      "Ghi nhận các hoạt động được thực hiện với sự trợ giúp của hệ thống.",
      "Thường có 3 nhóm đối tượng tương tác: Giao diện đồ họa, đối tượng nghiệp vụ, và cơ sở dữ liệu."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "SSD nhìn toàn bộ hệ thống như một hộp đen duy nhất tương tác với các tác nhân.",
    "exp": "Các đáp án đúng: <b>Hệ thống đang được phát triển được coi như 1 hộp đen và được biểu diễn như 1 đối tượng.</b> và <b>Ghi nhận các hoạt động được thực hiện với sự trợ giúp của hệ thống.</b> Giao diện, đối tượng nghiệp vụ và CSDL chỉ xuất hiện ở sơ đồ tuần tự mức thiết kế chi tiết."
  },
  {
    "id": "it3120_old_209",
    "chapter": 7,
    "topic": "Kiến trúc Máy khách-Máy chủ · Vai trò máy khách",
    "source": "Đề CK 20242 · Kíp 3 · Q12",
    "type": "ms",
    "q": "Trong các mô hình kiến trúc Máy Khách-Máy Chủ, xử lý nào thường được thực hiện bởi máy khách?",
    "opts": [
      "Hiển thị giao diện đồ họa.",
      "Đọc dữ liệu từ cơ sở dữ liệu.",
      "Lưu dữ liệu vào cơ sở dữ liệu.",
      "Tiếp nhận dữ liệu nhập từ người dùng."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Đọc/ghi trực tiếp CSDL do máy chủ đảm trách.",
    "exp": "Các đáp án đúng: <b>Hiển thị giao diện đồ họa.</b> và <b>Tiếp nhận dữ liệu nhập từ người dùng.</b> Hai việc này thuộc tầng trình diễn chạy phía máy khách."
  },
  {
    "id": "it3120_old_210",
    "chapter": 7,
    "topic": "Đặc điểm của hệ thống Web",
    "source": "Đề CK 20242 · Kíp 3 · Q13",
    "type": "ms",
    "q": "Chọn các đặc điểm của hệ thống Web?",
    "opts": [
      "Sử dụng trình duyệt Web để truy cập hệ thống từ phía khách.",
      "Các cập nhật hệ thống được thực hiện tập trung ở phía máy chủ.",
      "Người dùng bắt buộc phải cài phần mềm riêng cho phía khách để sử dụng hệ thống.",
      "Dữ liệu nghiệp vụ được lưu cố định trên máy cá nhân của người dùng."
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Ưu điểm cốt lõi của ứng dụng Web: truy cập qua trình duyệt và triển khai/cập nhật tập trung.",
    "exp": "Các đáp án đúng: <b>Sử dụng trình duyệt Web để truy cập hệ thống từ phía khách.</b> và <b>Các cập nhật hệ thống được thực hiện tập trung ở phía máy chủ.</b> Nhờ đó người dùng không phải cài đặt phần mềm khách riêng lẻ cho từng máy và việc bảo trì/nâng cấp được thực hiện thống nhất trên máy chủ, còn dữ liệu nghiệp vụ thường được lưu trữ tập trung tại CSDL thay vì cố định trên máy cá nhân."
  },
  {
    "id": "it3120_old_211",
    "chapter": 9,
    "topic": "Mô hình dữ liệu gần nhất với mô hình đối tượng",
    "source": "Đề CK 20242 · Kíp 3 · Q14",
    "type": "mc",
    "q": "Mô hình dữ liệu nào có khác biệt biểu diễn nhỏ nhất so với mô hình đối tượng lĩnh vực ứng dụng?",
    "opts": [
      "Mô hình dữ liệu hướng đối tượng.",
      "Mô hình dữ liệu quan hệ-đối tượng.",
      "Mô hình dữ liệu quan hệ.",
      "Mô hình dữ liệu khóa-giá trị."
    ],
    "ans": 0,
    "hint": "Object Database lưu trực tiếp đối tượng nên giảm tối đa impedance mismatch.",
    "exp": "Đáp án đúng: <b>Mô hình dữ liệu hướng đối tượng.</b> CSDL hướng đối tượng hỗ trợ trực tiếp lớp, kế thừa, đối tượng và tham chiếu nên có khoảng cách biểu diễn (impedance mismatch) nhỏ nhất so với mô hình hướng đối tượng."
  },
  {
    "id": "it3120_old_212",
    "chapter": 9,
    "topic": "Tầng truy cập và quản lý dữ liệu (DAM)",
    "source": "Đề CK 20242 · Kíp 3 · Q15",
    "type": "ms",
    "q": "Các lớp trong tầng truy cập và quản lý dữ liệu (tầng DAM) có ảnh hưởng như thế nào?",
    "opts": [
      "Nới lỏng phụ thuộc giữa tầng lĩnh vực ứng dụng và cơ sở dữ liệu.",
      "Bắt buộc phải thay đổi các lớp lĩnh vực khi thay đổi cơ sở dữ liệu.",
      "Rút ngắn thời gian xử lý truy vấn của hệ quản trị cơ sở dữ liệu.",
      "Có thể thay đổi cơ sở dữ liệu mà không phải thay đổi các lớp lĩnh vực."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Tầng DAM/DAO/Repository đóng vai trò lớp đệm che giấu chi tiết CSDL.",
    "exp": "Các đáp án đúng: <b>Nới lỏng phụ thuộc giữa tầng lĩnh vực ứng dụng và cơ sở dữ liệu.</b> và <b>Có thể thay đổi cơ sở dữ liệu mà không phải thay đổi các lớp lĩnh vực.</b> Tầng DAM (tương tự DAO/Repository) che giấu chi tiết lưu trữ nên tránh được việc phải sửa lớp nghiệp vụ khi đổi DBMS; bản thân lớp đệm trừu tượng này phục vụ tính bảo trì chứ không rút ngắn thời gian thực thi truy vấn của DBMS."
  },
  {
    "id": "it3120_old_213",
    "chapter": 11,
    "topic": "Đặc điểm của giao diện đồ họa (GUI)",
    "source": "Đề CK 20242 · Kíp 3 · Q16",
    "type": "ms",
    "q": "Chọn các đặc điểm của giao diện đồ họa?",
    "opts": [
      "Người dùng viết các câu lệnh, hệ thống thực hiện và phản hồi kết quả.",
      "Hệ thống hiển thị các hộp thoại, người dùng sử dụng con trỏ chuột để lựa chọn, nhấn nút và tùy chỉnh.",
      "Tác nhân tương tác với hệ thống bằng cách gửi các gói tin theo các giao thức mạng như HTTP, TCP/IP",
      "Trên màn hình cảm ứng, người dùng có thể chạm trực tiếp vào thành phần giao diện để thực hiện lựa chọn."
    ],
    "ans": [
      1,
      3
    ],
    "hint": "Phân biệt GUI (hộp thoại, chuột, cảm ứng) với CLI (gõ câu lệnh) và API/giao thức mạng.",
    "exp": "Các đáp án đúng: <b>Hệ thống hiển thị các hộp thoại, người dùng sử dụng con trỏ chuột để lựa chọn, nhấn nút và tùy chỉnh.</b> và <b>Trên màn hình cảm ứng, người dùng có thể chạm trực tiếp vào thành phần giao diện để thực hiện lựa chọn.</b> Đây là các đặc trưng tương tác trực quan của GUI, phân biệt rõ với giao diện dòng lệnh (CLI - nhập câu lệnh) và giao tiếp mạng/API (gửi gói tin HTTP, TCP/IP)."
  },
  {
    "id": "it3120_old_214",
    "chapter": 11,
    "topic": "Nguyên tắc thiết kế giao diện dễ dùng",
    "source": "Đề CK 20242 · Kíp 3 · Q17",
    "type": "ms",
    "q": "Những điều gì giúp cho giao diện dễ dùng?",
    "opts": [
      "Sử dụng những biểu tượng phổ biến ở mức tối đa cho nhiều mục đích, sử dụng 1 biểu tượng cho nhiều chức năng khác nhau.",
      "Sử dụng màn hình ở mức tối đa để hiển thị càng nhiều thông tin càng tốt.",
      "Sử dụng hình tượng thực tế, mô phỏng theo thực tế, những cái phổ biến.",
      "Nhất quán trong việc sử dụng các biểu tượng và phản hồi."
    ],
    "ans": [
      2,
      3
    ],
    "hint": "Dùng 1 biểu tượng cho nhiều nghĩa gây nhầm lẫn; nhồi nhét thông tin gây quá tải nhận thức.",
    "exp": "Các đáp án đúng: <b>Sử dụng hình tượng thực tế, mô phỏng theo thực tế, những cái phổ biến.</b> (metaphor quen thuộc) và <b>Nhất quán trong việc sử dụng các biểu tượng và phản hồi.</b> (consistency)."
  },
  {
    "id": "it3120_old_215",
    "chapter": 8,
    "topic": "Mẫu thiết kế tạo lập · Prototype",
    "source": "Đề CK 20242 · Kíp 3 · Q19",
    "type": "mc",
    "q": "Thay vì triển khai rất nhiều hàm tạo cho nhiều trường hợp với các bộ giá trị mặc định khác nhau, có thể sử dụng 1 hàm nhân bản đối tượng kết hợp với các khởi tạo đối tượng. Cách làm này tương tự mẫu thiết kế nào?",
    "opts": [
      "Nguyên mẫu/Prototype",
      "Phương thức xưởng/Factory method",
      "Thợ xây/Builder",
      "Độc bản/Singleton"
    ],
    "ans": 0,
    "hint": "Từ khóa: &quot;nhân bản đối tượng&quot; (clone).",
    "exp": "Đáp án đúng: <b>Nguyên mẫu/Prototype</b>. Mẫu Prototype tạo đối tượng mới bằng cách sao chép/nhân bản từ một đối tượng mẫu sẵn có thay vì phải gọi nhiều hàm tạo phức tạp."
  },
  {
    "id": "it3120_old_216",
    "chapter": 1,
    "topic": "Tên các pha của SDLC",
    "source": "Đề CK 20242 · Kíp 3 · Q20",
    "type": "ms",
    "q": "Hãy chọn các mục là tên các pha của vòng đời phát triển hệ thống (SDLC)?",
    "opts": [
      "Xác định yêu cầu",
      "Phân tích",
      "Thiết kế",
      "Kiểm thử"
    ],
    "ans": [
      1,
      2
    ],
    "hint": "4 pha chuẩn trong học phần (theo Dennis-Wixom-Roth): Lập kế hoạch, Phân tích, Thiết kế, Thực thi.",
    "exp": "Các đáp án đúng: <b>Phân tích</b> và <b>Thiết kế</b>. Theo mô hình 4 pha SDLC của học phần (Lập kế hoạch – Phân tích – Thiết kế – Thực thi), xác định yêu cầu là hoạt động trong pha Phân tích còn kiểm thử là hoạt động trong pha Thực thi."
  },
  {
    "id": "it3120_old_217",
    "chapter": 4,
    "topic": "So sánh <<include>> và <<extend>>",
    "source": "Đề CK 20242 · Kíp 4 · Q1",
    "type": "ms",
    "q": "Chọn các nhận xét đúng về các quan hệ &lt;&lt;include&gt;&gt; và quan hệ &lt;&lt;extend&gt;&gt; theo quy chuẩn UML?",
    "opts": [
      "Không có khác biệt.",
      "Đều là các cơ chế mở rộng phạm vi của 1 ca sử dụng.",
      "Đối với quan hệ bao gồm (include) phần thêm vào luôn được kích hoạt. Còn đối với quan hệ nới rộng (extend), phần thêm vào chỉ được kích hoạt nếu điều kiện bảo vệ đúng.",
      "Chiều mũi tên giống nhau, trong cả 2 trường hợp mũi tên đi từ ca sử dụng cơ sở đến ca sử dụng được thêm vào."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Nhớ chiều mũi tên ngược nhau: Base --&lt;&lt;include&gt;&gt;--&gt; Included; Extension --&lt;&lt;extend&gt;&gt;--&gt; Base.",
    "exp": "Các đáp án đúng: <b>Đều là các cơ chế mở rộng phạm vi của 1 ca sử dụng.</b> và <b>Đối với quan hệ bao gồm (include) phần thêm vào luôn được kích hoạt. Còn đối với quan hệ nới rộng (extend), phần thêm vào chỉ được kích hoạt nếu điều kiện bảo vệ đúng.</b> Hai quan hệ khác nhau rõ rệt cả về tính bắt buộc lẫn chiều mũi tên: <code>&lt;&lt;include&gt;&gt;</code> trỏ từ ca cơ sở sang ca được bao gồm, còn <code>&lt;&lt;extend&gt;&gt;</code> trỏ từ ca mở rộng về ca cơ sở."
  },
  {
    "id": "it3120_old_218",
    "chapter": 5,
    "topic": "Tên gọi khác của quan hệ Kế thừa",
    "source": "Đề CK 20242 · Kíp 4 · Q2",
    "type": "mc",
    "q": "Hãy cho biết 1 tên gọi khác của quan hệ “Kế thừa&quot;:",
    "opts": [
      "Mở rộng.",
      "Hợp thành.",
      "Kết tập.",
      "Khái quát hóa."
    ],
    "ans": 3,
    "hint": "Inheritance còn gọi là Generalization.",
    "exp": "Đáp án đúng: <b>Khái quát hóa.</b> Quan hệ kế thừa (inheritance) trong UML được gọi chính thức là khái quát hóa / tổng quát hóa (generalization)."
  },
  {
    "id": "it3120_old_219",
    "chapter": 6,
    "topic": "Ý nghĩa ký tự X trên lifeline sơ đồ tuần tự",
    "source": "Đề CK 20242 · Kíp 4 · Q4",
    "type": "mc",
    "q": "Hãy cho biết ý nghĩa theo quy chuẩn của ký tự X trên trục thời gian của 1 đối tượng trong sơ đồ tuần tự?",
    "opts": [
      "Đánh dấu thời điểm hủy đối tượng",
      "Phát sinh sự cố trong tiến trình xử lý của đối tượng.",
      "Đối tượng chuyển sang trạng thái lỗi.",
      "Đối tượng chuyển sang chế độ chỉ đọc, không thay đổi được trạng thái của đối tượng sau đó.."
    ],
    "ans": 0,
    "hint": "Ký hiệu chữ X lớn ở cuối đường đời (lifeline) thể hiện kết thúc vòng đời đối tượng.",
    "exp": "Đáp án đúng: <b>Đánh dấu thời điểm hủy đối tượng</b>. Trong sơ đồ tuần tự UML, dấu <code>X</code> đặt trên trục thời gian (lifeline) đánh dấu thời điểm đối tượng bị giải phóng/hủy bỏ (destruction occurrence)."
  },
  {
    "id": "it3120_old_220",
    "chapter": 3,
    "topic": "Nhận diện yêu cầu chức năng",
    "source": "Đề CK 20242 · Kíp 4 · Q5",
    "type": "ms",
    "q": "Chọn các yêu cầu chức năng?",
    "opts": [
      "Sinh viên xem thời khóa biểu.",
      "Sinh viên sử dụng ứng dụng di động để truy cập hệ thống.",
      "Sinh viên đăng ký thực tập doanh nghiệp.",
      "Chỉ sinh viên đã được định danh mới được đăng ký học phần."
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Loại bỏ ràng buộc nền tảng công nghệ (ứng dụng di động) và ràng buộc bảo mật/định danh (phi chức năng).",
    "exp": "Các đáp án đúng: <b>Sinh viên xem thời khóa biểu.</b> và <b>Sinh viên đăng ký thực tập doanh nghiệp.</b> Đây là các chức năng tác nghiệp trực tiếp hệ thống phải cung cấp."
  },
  {
    "id": "it3120_old_221",
    "chapter": 4,
    "topic": "Biểu diễn hộp đen trong mô hình hóa chức năng",
    "source": "Đề CK 20242 · Kíp 4 · Q6",
    "type": "ms",
    "q": "Trong ngữ cảnh mô hình hóa chức năng hãy chọn các mô tả công việc tương thích với quy tắc sử dụng biểu diễn hộp đen của hệ thống?",
    "opts": [
      "Khách hàng nhấn nút gửi trên biểu mẫu phản hồi về trải nghiệm dịch vụ.",
      "Khách hàng gửi phản hồi về trải nghiệm dịch vụ.",
      "Hệ thống gửi truy vấn SQL lấy danh sách sản phẩm đến CSDL, định dạng kết quả rồi trả về cho khách hàng.",
      "Hệ thống trả về cho khách hàng danh sách sản phẩm."
    ],
    "ans": [
      1,
      3
    ],
    "hint": "Hộp đen không tiết lộ chi tiết UI (nút bấm/biểu mẫu) hay cài đặt nội bộ (SQL/CSDL).",
    "exp": "Các đáp án đúng: <b>Khách hàng gửi phản hồi về trải nghiệm dịch vụ.</b> và <b>Hệ thống trả về cho khách hàng danh sách sản phẩm.</b> Mô tả hộp đen tập trung vào ý định và luồng thông tin vào/ra ở ranh giới hệ thống, bỏ qua chi tiết nút bấm và truy vấn SQL bên trong."
  },
  {
    "id": "it3120_old_222",
    "chapter": 4,
    "topic": "Ràng buộc mức độ chi tiết của ca sử dụng",
    "source": "Đề CK 20242 · Kíp 4 · Q7",
    "type": "mc",
    "q": "Trong bối cảnh hệ thống quản lý bán hàng ở siêu thị, nếu ràng buộc phạm vi ca sử dụng phải đem lại giá trị cụ thể cho các bên liên quan, dữ liệu đầu ra phải hoàn thiện và được lưu trữ trong hệ thống thì hoạt động nào trong các hoạt động sau thỏa mãn ràng buộc là ca sử dụng?",
    "opts": [
      "Nhập sản phẩm - ghi nhận đã đưa sản phẩm vào kho.",
      "Điền tên sản phẩm trong biểu mẫu thêm sản phẩm mới.",
      "Điền mô tả sản phẩm trong biểu mẫu thêm sản phẩm mới.",
      "Nhấn nút tạo trên biểu mẫu thêm sản phẩm mới."
    ],
    "ans": 0,
    "hint": "Kiểm tra theo bài kiểm tra mục tiêu cấp người dùng (elementary business process).",
    "exp": "Đáp án đúng: <b>Nhập sản phẩm - ghi nhận đã đưa sản phẩm vào kho.</b> Ba lựa chọn còn lại chỉ là các bước thao tác nhỏ trên biểu mẫu, không tạo ra dữ liệu nghiệp vụ hoàn chỉnh hay giá trị độc lập cho bên liên quan."
  },
  {
    "id": "it3120_old_223",
    "chapter": 6,
    "topic": "Quy tắc thông điệp trên SSD",
    "source": "Đề CK 20242 · Kíp 4 · Q10",
    "type": "ms",
    "q": "Chọn các nhận xét đúng về thông điệp trong SSD?",
    "opts": [
      "Thông điệp tác nhân gửi đến hệ thống biểu diễn 1 hoạt động mà tác nhân thực hiện với sự trợ giúp của hệ thống.",
      "Thông điệp tác nhân gửi đến hệ thống gói gọn trong 1 hành động của tác nhân trên giao diện đồ họa của hệ thống.",
      "Các tác nhân có thể gửi thông điệp cho nhau, biểu diễn sự phối hợp tương tác trong công việc.",
      "Các tác nhân không được gửi thông điệp cho nhau, tất cả các thông điệp đều phải được gửi đến hệ thống."
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Theo đáp án chính thức CK 20242 (TS. Nguyễn Bá Ngọc): thông điệp SSD biểu diễn ở mức nghiệp vụ (không gói gọn trong 1 cú click GUI) và các tác nhân có thể phối hợp trực tiếp với nhau.",
    "exp": "Các đáp án đúng: <b>Thông điệp tác nhân gửi đến hệ thống biểu diễn 1 hoạt động mà tác nhân thực hiện với sự trợ giúp của hệ thống.</b> và <b>Các tác nhân có thể gửi thông điệp cho nhau, biểu diễn sự phối hợp tương tác trong công việc.</b> Theo đáp án chính thức CK 20242 của môn học, thông điệp SSD được trừu tượng ở mức hoạt động nghiệp vụ (không bó hẹp vào một thao tác nhấp chuột trên GUI) và có thể mô tả thêm tương tác phối hợp trực tiếp giữa các tác nhân."
  },
  {
    "id": "it3120_old_224",
    "chapter": 6,
    "topic": "Các bản thực tham gia trên SSD",
    "source": "Đề CK 20242 · Kíp 4 · Q11",
    "type": "ms",
    "q": "Trong ngữ cảnh hệ thống quản lý bán hàng, bản thực của những lớp nào được sử dụng trên sơ đồ tuần tự mức hệ thống?",
    "opts": [
      "Giao diện nhập sản phẩm",
      "Tác Nhân",
      "Đơn Hàng",
      "Hệ thống giao dịch ngân hàng hợp tác để thanh toán tiền."
    ],
    "ans": [
      1,
      3
    ],
    "hint": "SSD chỉ hiển thị các tác nhân (người và hệ thống ngoài) cùng hộp đen :Hệ Thống.",
    "exp": "Các đáp án đúng: <b>Tác Nhân</b> và <b>Hệ thống giao dịch ngân hàng hợp tác để thanh toán tiền.</b> Giao diện nhập sản phẩm và Đơn Hàng nằm bên trong hộp đen hệ thống nên chỉ xuất hiện ở sơ đồ thiết kế chi tiết."
  },
  {
    "id": "it3120_old_225",
    "chapter": 7,
    "topic": "Giao thức truyền thông điệp Client-Server qua mạng",
    "source": "Đề CK 20242 · Kíp 4 · Q12",
    "type": "ms",
    "q": "Trong ngữ cảnh kiến trúc Máy Khách-Máy Chủ, hãy chọn các phương tiện cho phép gửi thông điệp từ đối tượng giao diện trên máy khách đến đối tượng xử lý nghiệp vụ trên máy chủ qua đường truyền mạng?",
    "opts": [
      "Gọi phương thức trực tiếp bằng tham chiếu đối tượng.",
      "Gửi yêu cầu theo giao thức HTTP",
      "Gửi yêu cầu theo giao thức HTTPS",
      "Xâu chuỗi các đối tượng tiếp nhận thông điệp theo mẫu thiết kế chuỗi trách nhiệm rồi gửi thông điệp đến chuỗi trách nhiệm."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Hai tiến trình nằm trên hai máy khác nhau không dùng chung không gian bộ nhớ.",
    "exp": "Các đáp án đúng: <b>Gửi yêu cầu theo giao thức HTTP</b> và <b>Gửi yêu cầu theo giao thức HTTPS</b>. Khi client và server tách biệt qua mạng, không thể gọi hàm trực tiếp bằng tham chiếu bộ nhớ mà phải giao tiếp qua giao thức mạng."
  },
  {
    "id": "it3120_old_226",
    "chapter": 7,
    "topic": "Kiến trúc 3 dãy (3-tier) · Chiều thông điệp hợp lệ",
    "source": "Đề CK 20242 · Kíp 4 · Q13",
    "type": "ms",
    "q": "Tình huống được đặt ra trong kiến trúc 3 dãy máy khách - máy là chủ máy khách lãnh trách nhiệm giao diện, máy chủ ứng dụng - xử lý nghiệp vụ và máy chủ dữ liệu - lưu trữ dữ liệu. Hãy đánh dấu các chiều thông điệp có thể gửi?",
    "opts": [
      "Máy khách gửi thông điệp xác thực người dùng đến máy chủ dữ liệu",
      "Máy khách gửi thông điệp xác thực người dùng đến máy chủ ứng dụng.",
      "Máy chủ ứng dụng gửi thông điệp xác nhận tài khoản đăng nhập đến máy chủ dữ liệu.",
      "Máy chủ dữ liệu gửi thông điệp nhập dữ liệu đến máy khách."
    ],
    "ans": [
      1,
      2
    ],
    "hint": "Trong 3-tier chuẩn, mọi giao tiếp giữa client và database server phải đi qua application server.",
    "exp": "Các đáp án đúng: <b>Máy khách gửi thông điệp xác thực người dùng đến máy chủ ứng dụng.</b> và <b>Máy chủ ứng dụng gửi thông điệp xác nhận tài khoản đăng nhập đến máy chủ dữ liệu.</b> Máy khách không truy cập xuyên tầng trực tiếp tới máy chủ dữ liệu."
  },
  {
    "id": "it3120_old_227",
    "chapter": 9,
    "topic": "Lựa chọn lưu trữ cố định (Persistence)",
    "source": "Đề CK 20242 · Kíp 4 · Q14",
    "type": "ms",
    "q": "Hãy đánh dấu các lựa chọn lưu trữ cố định?",
    "opts": [
      "Lưu trữ trong tệp trên ổ đĩa cứng",
      "Lưu trữ trong cơ sở dữ liệu trên ổ đĩa cứng",
      "Lưu trữ dữ liệu đệm trong RAM",
      "Lưu trữ trong cơ sở dữ liệu trong RAM"
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Dữ liệu trong RAM là bộ nhớ bay hơi (volatile), mất khi mất điện.",
    "exp": "Các đáp án đúng: <b>Lưu trữ trong tệp trên ổ đĩa cứng</b> và <b>Lưu trữ trong cơ sở dữ liệu trên ổ đĩa cứng</b>. Lưu trữ cố định đòi hỏi bảo toàn dữ liệu trên thiết bị không bay hơi (non-volatile) ngay cả khi tắt máy."
  },
  {
    "id": "it3120_old_228",
    "chapter": 10,
    "topic": "Giao diện tương tác cho hệ thống ngoại",
    "source": "Đề CK 20242 · Kíp 4 · Q16",
    "type": "mc",
    "q": "Hãy cho biết hình thức giao diện thường được triển khai để các tác nhân là các hệ thống ngoại tương tác với hệ thống đang được phát triển?",
    "opts": [
      "Giao diện đồ họa",
      "Các cổng API",
      "Giao diện dòng lệnh",
      "Điều khiển bằng giọng nói"
    ],
    "ans": 1,
    "hint": "Hệ thống-với-hệ thống giao tiếp bằng hợp đồng máy đọc được.",
    "exp": "Đáp án đúng: <b>Các cổng API</b>. Giao diện đồ họa, dòng lệnh và giọng nói phục vụ người dùng; còn giữa các hệ thống phần mềm với nhau thường giao tiếp qua API (REST, gRPC, SOAP...)."
  },
  {
    "id": "it3120_old_229",
    "chapter": 11,
    "topic": "Thành phần UI chuyển màn hình",
    "source": "Đề CK 20242 · Kíp 4 · Q17",
    "type": "ms",
    "q": "Trong ngữ cảnh thiết kế các giao diện đồ họa, hãy chọn các thành phần giao diện thường được sử dụng để chuyển sang giao diện khác?",
    "opts": [
      "Nút bấm.",
      "Liên kết (Web).",
      "Hộp nhập văn bản.",
      "Hộp nhập số."
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Navigation controls khác với Input controls.",
    "exp": "Các đáp án đúng: <b>Nút bấm.</b> và <b>Liên kết (Web).</b> Hộp nhập văn bản và hộp nhập số là thành phần thu thập dữ liệu nhập, không dùng để điều hướng chính."
  },
  {
    "id": "it3120_old_230",
    "chapter": 8,
    "topic": "Đánh giá tính kết dính (Cohesion) lớp Circle",
    "source": "Đề CK 20242 · Kíp 4 · Q18",
    "type": "ms",
    "q": "Tình huống được đặt ra là 1 lớp Circle được thiết kế với các thuộc tính r - biểu diễn bán kính; x, y biểu diễn tọa độ tâm; phương thức draw vẽ hình tròn lên 1 khung nhìn view, phương thức area tính diện tích hình tròn. Các thành phần như trong sơ đồ. Em hãy chọn các nhận xét hợp lý về thiết kế của lớp Circle?",
    "opts": [
      "Lớp Circle có các trách nhiệm thuộc nhiều lĩnh vực khác nhau: Tính toán toán học và vẽ trong môi trường đồ họa.",
      "Lớp Circle được thiết kế chặt chẽ, phương thức tính diện tích (area) cần sử dụng cả 3 thuộc tính.",
      "Để thay đổi độ chính xác số PI sử dụng trong tính toán hoặc thay đổi mầu sắc sử dụng để vẽ đều không cần thay đổi lớp Circle.",
      "Phương thức tính diện tích (area) chỉ sử dụng thuộc tính r, không sử dụng x và y."
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Diện tích hình tròn là pi * r^2 nên không dùng tọa độ tâm (x, y).",
    "exp": "Các đáp án đúng: <b>Lớp Circle có các trách nhiệm thuộc nhiều lĩnh vực khác nhau: Tính toán toán học và vẽ trong môi trường đồ họa.</b> và <b>Phương thức tính diện tích (area) chỉ sử dụng thuộc tính r, không sử dụng x và y.</b> Thiết kế này trộn lẫn trách nhiệm hình học và hiển thị đồ họa."
  },
  {
    "id": "it3120_old_231",
    "chapter": 8,
    "topic": "Mẫu thiết kế cấu trúc · Adapter",
    "source": "Đề CK 20242 · Kíp 4 · Q19",
    "type": "mc",
    "q": "Để tái sử dụng 1 lớp có chứa nhiều thuật toán xử lý phức tạp theo 1 giao diện đang có trong dự án mà không thay đổi nó. Nhóm phát triển hệ thống đã tạo 1 lớp mới để đóng gói nó và cung cấp giao diện được yêu cầu, đồng thời thực hiện các xử lý đơn giản để chuyển tiếp các thông điệp. Cách làm này tương tự mẫu thiết kế nào?",
    "opts": [
      "Lớp Chuyển/Adapter",
      "Thợ Xây/Builder",
      "Độc Bản/Singleton",
      "Lớp Đại Diện/Proxy"
    ],
    "ans": 0,
    "hint": "Chuyển đổi giao diện không tương thích của một lớp sẵn có sang giao diện mà client mong đợi.",
    "exp": "Đáp án đúng: <b>Lớp Chuyển/Adapter</b>. Adapter (wrapper) đóng gói lớp cũ và chuyển đổi lời gọi phương thức sang giao diện mới theo yêu cầu mà không phải sửa mã nguồn gốc."
  },
  {
    "id": "it3120_old_232",
    "chapter": 1,
    "topic": "Đặc điểm mô hình thác nước",
    "source": "Đề CK 20242 · Kíp 4 · Q20",
    "type": "ms",
    "q": "Chọn các nhận xét đúng với mô hình thác nước?",
    "opts": [
      "Khoảng thời gian từ lúc bắt đầu dự án cho đến lúc thử nghiệm hệ thống thường dài hơn so với các mô hình linh hoạt.",
      "Có thể tự do quay lại điều chỉnh kế hoạch khi đang xây dựng hệ thống.",
      "Có tính tuần tự cao, kết quả đầu ra của 1 pha được sử dụng làm đầu vào cho pha tiếp theo.",
      "Rất thích hợp để tổ chức thực hiện dự án thường xuyên có thay đổi yêu cầu và những yếu tố không chắc chắn."
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Thác nước đi tuần tự từng bước, khó quay lui và kém thích hợp khi yêu cầu hay thay đổi.",
    "exp": "Các đáp án đúng: <b>Khoảng thời gian từ lúc bắt đầu dự án cho đến lúc thử nghiệm hệ thống thường dài hơn so với các mô hình linh hoạt.</b> và <b>Có tính tuần tự cao, kết quả đầu ra của 1 pha được sử dụng làm đầu vào cho pha tiếp theo.</b> Vì các pha nối tiếp chặt chẽ và kiểm thử diễn ra muộn, mô hình thác nước không cho tự do quay lại điều chỉnh kế hoạch giữa chừng và kém phù hợp với dự án thường xuyên thay đổi yêu cầu."
  },
  {
    "id": "it3120_old_233",
    "chapter": 5,
    "topic": "Ký hiệu x trên đầu liên kết UML",
    "source": "Đề CK 20242 · Kíp 5 · Q2",
    "type": "mc",
    "q": "Ký hiệu x trên đầu liên kết theo quy chuẩn UML có ý nghĩa gì?",
    "opts": [
      "Để ghi chú sẽ loại bỏ liên kết.",
      "Ghi chú sẽ thay đổi đối tượng ở đầu liên kết tương ứng.",
      "Quy chuẩn không quy ước ý nghĩa.",
      "Không truy cập được đối tượng ở đầu liên kết tương ứng."
    ],
    "ans": 3,
    "hint": "Trong UML, đầu liên kết có dấu chéo x biểu thị non-navigability (cấm/không điều hướng được).",
    "exp": "Đáp án đúng: <b>Không truy cập được đối tượng ở đầu liên kết tương ứng.</b> Theo chuẩn UML 2.x, dấu <code>×</code> đặt ở một đầu liên kết association biểu thị tính không thể điều hướng/không truy cập được tới đối tượng ở đầu đó."
  },
  {
    "id": "it3120_old_234",
    "chapter": 6,
    "topic": "Thông điệp mũi tên nét đứt trên sơ đồ tuần tự",
    "source": "Đề CK 20242 · Kíp 5 · Q4",
    "type": "mc",
    "q": "Chọn loại thông điệp được biểu diễn bằng đường mũi tên nét đứt trên sơ đồ tuần tự?",
    "opts": [
      "Thông điệp không đồng bộ",
      "Thông điệp tìm thấy",
      "Thông điệp đồng bộ",
      "Thông điệp trả về"
    ],
    "ans": 3,
    "hint": "Đồng bộ = nét liền đầu đặc; Không đồng bộ = nét liền đầu mở; Trả về = nét đứt đầu mở.",
    "exp": "Đáp án đúng: <b>Thông điệp trả về</b>. Return message (reply message) trong sơ đồ tuần tự được biểu diễn bằng đường nét đứt kèm đầu mũi tên mở quay về phía nơi gọi."
  },
  {
    "id": "it3120_old_235",
    "chapter": 3,
    "topic": "Nhận diện yêu cầu chức năng (TMĐT)",
    "source": "Đề CK 20242 · Kíp 5 · Q5",
    "type": "ms",
    "q": "Chọn các yêu cầu chức năng?",
    "opts": [
      "Hệ thống phản hồi yêu cầu tìm kiếm trong giới hạn 1 giây.",
      "Hệ thống có thể đáp ứng nhu cầu sử dụng đồng thời của 1000 khách hàng.",
      "Khách hàng lưu các sản phẩm đã chọn trong giỏ hàng.",
      "Khách hàng có thể lọc sản phẩm theo giá, nhãn hàng, mầu sắc."
    ],
    "ans": [
      2,
      3
    ],
    "hint": "Thời gian phản hồi 1s và 1000 user đồng thời là yêu cầu hiệu năng (phi chức năng).",
    "exp": "Các đáp án đúng: <b>Khách hàng lưu các sản phẩm đã chọn trong giỏ hàng.</b> và <b>Khách hàng có thể lọc sản phẩm theo giá, nhãn hàng, mầu sắc.</b> Hai mục đầu là yêu cầu phi chức năng về hiệu năng và khả năng chịu tải."
  },
  {
    "id": "it3120_old_236",
    "chapter": 4,
    "topic": "Hoàn thiện quan hệ khái quát hóa giữa các ca sử dụng",
    "source": "Đề CK 20242 · Kíp 5 · Q6",
    "type": "ms",
    "q": "Trong bối cảnh hệ thống quản lý bán hàng siêu thị, người phân tích đã quyết định khái quát hóa các ca sử dụng Tính tiền cho hội viên và Tính tiền cho khách thành Tính tiền đơn hàng. Quan hệ giữa các ca sử dụng được biểu diễn 1 phần như trên hình vẽ, em hãy thực hiện các lựa chọn để tiếp tục hoàn thiện mô hình?",
    "visual": {
      "kind": "uml_uc",
      "prefix": "ck242_k5q6",
      "w": 440,
      "h": 215,
      "ucs": [
        {
          "cx": 220,
          "cy": 50,
          "rx": 46,
          "ry": 24,
          "label": "[X]"
        },
        {
          "cx": 115,
          "cy": 162,
          "rx": 82,
          "ry": 28,
          "label": "Tính tiền cho hội viên"
        },
        {
          "cx": 325,
          "cy": 162,
          "rx": 46,
          "ry": 24,
          "label": "[Y]"
        }
      ],
      "lines": [
        {
          "kind": "gen",
          "x1": 150,
          "y1": 137,
          "x2": 196,
          "y2": 72
        },
        {
          "kind": "gen",
          "x1": 298,
          "y1": 141,
          "x2": 244,
          "y2": 72
        }
      ],
      "actors": []
    },
    "opts": [
      "Vị trí X - Tính tiền đơn hàng",
      "Vị trí X - Tính tiền cho khách",
      "Vị trí Y - Tính tiền đơn hàng",
      "Vị trí Y - Tính tiền cho Khách"
    ],
    "ans": [
      0,
      3
    ],
    "hint": "Đầu tam giác rỗng luôn chỉ về ca sử dụng cha (tổng quát hơn).",
    "exp": "Các đáp án đúng: <b>Vị trí X - Tính tiền đơn hàng</b> và <b>Vị trí Y - Tính tiền cho Khách</b>. Hai mũi tên khái quát hóa đều hướng lên <code>[X]</code> nên <code>[X]</code> là ca sử dụng cha tổng quát, còn <code>Tính tiền cho hội viên</code> và <code>[Y]</code> là hai ca sử dụng con chuyên biệt."
  },
  {
    "id": "it3120_old_237",
    "chapter": 4,
    "topic": "Hoàn thiện sơ đồ ca sử dụng · Liên kết & <<include>>",
    "source": "Đề CK 20242 · Kíp 5 · Q7",
    "type": "ms",
    "q": "Trong bối cảnh hệ thống quản lý bán hàng siêu thị, người phân tích nhận thấy khi Nhân viên Thu ngân thực hiện Thanh toán Giỏ hàng, sau khi lên đơn thì luôn kéo theo việc Tính tiền đơn hàng. Quan hệ giữa các thành phần được biểu diễn 1 phần như trên hình vẽ, em hãy thực hiện các lựa chọn để tiếp tục hoàn thiện mô hình?",
    "visual": {
      "kind": "uml_uc",
      "prefix": "ck242_k5q7",
      "w": 450,
      "h": 215,
      "actors": [
        {
          "x": 65,
          "y": 140,
          "label": ":Nhân Viên"
        }
      ],
      "ucs": [
        {
          "cx": 200,
          "cy": 145,
          "rx": 78,
          "ry": 28,
          "label": "Thanh toán giỏ hàng"
        },
        {
          "cx": 350,
          "cy": 58,
          "rx": 76,
          "ry": 28,
          "label": "Tính tiền đơn hàng"
        }
      ],
      "lines": [
        {
          "kind": "dep",
          "x1": 248,
          "y1": 122,
          "x2": 302,
          "y2": 82,
          "label": "[Y]",
          "lx": 292,
          "ly": 112
        }
      ]
    },
    "opts": [
      "Vẽ đường liên kết nét liền nối tác nhân và Thanh toán giỏ hàng",
      "Vẽ đường liên kết nét liền nối tác nhân và Tính tiền đơn hàng",
      "Vị trí Y - &lt;&lt;include&gt;&gt;",
      "Vị trí Y - &lt;&lt;extend&gt;&gt;"
    ],
    "ans": [
      0,
      2
    ],
    "hint": "Từ khóa: &quot;luôn kéo theo&quot; → bắt buộc thực hiện; tác nhân khởi tạo ca sử dụng cơ sở.",
    "exp": "Các đáp án đúng: <b>Vẽ đường liên kết nét liền nối tác nhân và Thanh toán giỏ hàng</b> và <b>Vị trí Y - &lt;&lt;include&gt;&gt;</b>. Nhân viên trực tiếp khởi tạo <code>Thanh toán giỏ hàng</code>, và vì bước này <i>luôn</i> kéo theo <code>Tính tiền đơn hàng</code> nên quan hệ tại <code>[Y]</code> là <code>&lt;&lt;include&gt;&gt;</code> (mũi tên đi từ base sang included)."
  },
  {
    "id": "it3120_old_238",
    "chapter": 7,
    "topic": "Kiến trúc 5 tầng · Tầng chứa giao diện đồ họa",
    "source": "Đề CK 20242 · Kíp 5 · Q12",
    "type": "mc",
    "q": "Trong kiến trúc 5 tầng của hệ thống, các giao diện đồ họa của hệ thống được xếp vào tầng nào?",
    "opts": [
      "Lĩnh vực nghiệp vụ",
      "Quản lý dữ liệu",
      "Nền tảng",
      "Tương tác người-máy"
    ],
    "ans": 3,
    "hint": "5 tầng theo Dennis-Wixom-Roth: Physical Architecture, Human-Computer Interaction, Problem Domain, Data Management, Foundation.",
    "exp": "Đáp án đúng: <b>Tương tác người-máy</b>. Các giao diện đồ họa, màn hình, biểu mẫu thuộc tầng Tương tác người-máy (Human-Computer Interaction layer)."
  },
  {
    "id": "it3120_old_239",
    "chapter": 7,
    "topic": "Lý do dùng HTTPS thay cho HTTP",
    "source": "Đề CK 20242 · Kíp 5 · Q13",
    "type": "mc",
    "q": "Khi thiết kế 1 hệ thống theo kiến trúc máy khách - máy chủ sử dụng kết nối internet. Hãy chọn lý do vì sao nên sử dụng giao thức HTTPS thay vì HTTP?",
    "opts": [
      "Bảo mật thông tin",
      "Nhanh hơn",
      "Chi phí thấp hơn",
      "Dễ sử dụng hơn"
    ],
    "ans": 0,
    "hint": "Chữ S trong HTTPS = Secure (mã hóa bằng TLS/SSL).",
    "exp": "Đáp án đúng: <b>Bảo mật thông tin</b>. HTTPS bổ sung lớp mã hóa TLS/SSL giúp bảo vệ dữ liệu truyền trên Internet khỏi nghe lén và giả mạo (không nhanh hơn hay rẻ hơn HTTP thuần)."
  },
  {
    "id": "it3120_old_240",
    "chapter": 9,
    "topic": "Lý do chọn DBMS thay vì tự viết đọc/ghi tệp",
    "source": "Đề CK 20242 · Kíp 5 · Q14",
    "type": "mc",
    "q": "Trong thiết kế lưu trữ cố định, hãy chọn lý do vì sao nên sử dụng hệ quản trị cơ sở dữ liệu thay vì tự phát triển mã nguồn đọc/ghi tệp riêng cho hệ thống?",
    "opts": [
      "Dễ sao lưu và khôi phục dữ liệu hơn.",
      "Có thể sử dụng bộ nhớ đệm trong RAM để tăng hiệu năng.",
      "Tiềm năng tái sử dụng thư viện và nền tảng đã có, giảm chi phí phát triển.",
      "Có thể lưu dữ liệu lên 1 ổ cứng tách riêng với ổ cứng dùng cho hệ điều hành."
    ],
    "ans": 2,
    "hint": "Theo đáp án chính thức CK 20242: lợi thế cốt lõi khi dùng nền tảng DBMS sẵn có là tái sử dụng và tiết kiệm công sức phát triển.",
    "exp": "Đáp án đúng: <b>Tiềm năng tái sử dụng thư viện và nền tảng đã có, giảm chi phí phát triển.</b> Các hệ quản trị CSDL đã hiện thực hóa sẵn cơ chế truy vấn, chỉ mục, giao dịch, khóa đồng thời và bảo mật — giúp tái sử dụng thay vì tự xây lại từ đầu."
  },
  {
    "id": "it3120_old_241",
    "chapter": 11,
    "topic": "Ngôn ngữ IFML trong thiết kế giao diện",
    "source": "Đề CK 20242 · Kíp 5 · Q16",
    "type": "mc",
    "q": "Trong thiết kế giao diện ngôn ngữ IFML được sử dụng cho công việc gì?",
    "opts": [
      "Biên soạn kịch bản sử dụng",
      "Dựng bảng phân cảnh",
      "Biên soạn quy chuẩn giao diện",
      "Vẽ sơ đồ cấu trúc và điều hướng giao diện."
    ],
    "ans": 3,
    "hint": "IFML = Interaction Flow Modeling Language (chuẩn OMG).",
    "exp": "Đáp án đúng: <b>Vẽ sơ đồ cấu trúc và điều hướng giao diện.</b> IFML (Interaction Flow Modeling Language) dùng để mô hình hóa cấu trúc view, hành động, sự kiện và luồng điều hướng giao diện người dùng."
  },
  {
    "id": "it3120_old_242",
    "chapter": 11,
    "topic": "Nội dung của bảng phân cảnh (Storyboard)",
    "source": "Đề CK 20242 · Kíp 5 · Q17",
    "type": "ms",
    "q": "Trong thiết kế giao diện bảng phân cảnh hàm chứa những thông tin gì?",
    "opts": [
      "Các nguyên mẫu giao diện.",
      "Câu chuyện sử dụng hệ thống theo kịch bản ca sử dụng.",
      "Cách các đối tượng điều khiển tương tác với các thực thể để đáp ứng sự kiện nghiệp vụ.",
      "Lược đồ dữ liệu của cơ sở dữ liệu."
    ],
    "ans": [
      0,
      1
    ],
    "hint": "Storyboard nối các khung nguyên mẫu giao diện theo trình tự câu chuyện người dùng.",
    "exp": "Các đáp án đúng: <b>Các nguyên mẫu giao diện.</b> và <b>Câu chuyện sử dụng hệ thống theo kịch bản ca sử dụng.</b> Bảng phân cảnh (storyboard) minh họa trực quan luồng trải nghiệm màn hình; không mô tả tương tác lớp điều khiển hay lược đồ CSDL."
  },
  {
    "id": "it3120_old_243",
    "chapter": 1,
    "topic": "UP · Nhóm luồng công việc phát triển",
    "source": "Đề CK 20242 · Kíp 5 · Q20",
    "type": "ms",
    "q": "Hãy chọn các luồng công việc thuộc nhóm phát triển trong quy trình thống nhất?",
    "opts": [
      "Môi trường",
      "Quản lý dự án",
      "Thiết kế",
      "Kiểm thử"
    ],
    "ans": [
      2,
      3
    ],
    "hint": "UP tách 2 nhóm workflow: Core/Development (Engineering) và Supporting (Quản lý dự án, Môi trường, Cấu hình...).",
    "exp": "Các đáp án đúng: <b>Thiết kế</b> và <b>Kiểm thử</b>. Trong UP, Môi trường và Quản lý dự án thuộc nhóm luồng công việc hỗ trợ (supporting workflows), còn Thiết kế và Kiểm thử thuộc nhóm phát triển cốt lõi (engineering/development workflows)."
  },
  {
    "id": "it3120_old_244",
    "chapter": 7,
    "topic": "Đánh đổi giữa khả năng mở rộng và tối ưu hiệu năng",
    "source": "Đề CK 20251 · Q1",
    "type": "mc",
    "q": "Mục tiêu thiết kế để dễ mở rộng và thay đổi hệ thống thường mâu thuẫn với mục tiêu nào sau đây?",
    "opts": [
      "Mỗi lớp biểu diễn đúng 1 thứ, không tích hợp nhiều vai trò trong 1 lớp.",
      "Tiết kiệm bộ nhớ, tối ưu hóa các xử lý tính toán.",
      "Thiết kế các lớp nhỏ chỉ có 1 lý do để thay đổi.",
      "Duy trì tính ổn định và tương thích của các khái niệm trong các lớp trong cùng 1 cây kế thừa."
    ],
    "ans": 1,
    "hint": "Thêm tầng trừu tượng, interface và chia nhỏ lớp tăng chi phí gọi hàm và bộ nhớ.",
    "exp": "Đáp án đúng: <b>Tiết kiệm bộ nhớ, tối ưu hóa các xử lý tính toán.</b> Thiết kế linh hoạt, dễ mở rộng thường thêm các lớp trừu tượng/đệm (indirection), tạo ra sự đánh đổi nhất định về dung lượng bộ nhớ và chi phí xử lý so với code tối ưu sát phần cứng."
  },
  {
    "id": "it3120_old_245",
    "chapter": 8,
    "topic": "Hợp đồng phương thức · Tiền điều kiện",
    "source": "Đề CK 20251 · Q5",
    "type": "mc",
    "q": "Trong thiết kế phương thức cho lớp trong trường hợp nào đối tượng có thể từ chối thực hiện 1 thông điệp nhận được?",
    "opts": [
      "Hậu điều kiện không được đáp ứng",
      "Tiền điều kiện không được đáp ứng",
      "Thông điệp chứa nhiều tham số",
      "Có nhiều điều kiện ràng buộc"
    ],
    "ans": 1,
    "hint": "Design by Contract: bên gọi phải thỏa mãn Precondition trước khi phương thức thực thi.",
    "exp": "Đáp án đúng: <b>Tiền điều kiện không được đáp ứng</b>. Nếu bên gọi vi phạm tiền điều kiện (precondition), phương thức có quyền từ chối thực thi (ví dụ ném ngoại lệ hoặc báo lỗi); hậu điều kiện là cam kết đầu ra sau khi phương thức chạy xong."
  },
  {
    "id": "it3120_old_246",
    "chapter": 1,
    "topic": "Đặc trưng của PTTK hướng đối tượng",
    "source": "Đề CK 20251 · Q6",
    "type": "mc",
    "q": "Mục nào không phải 1 đặc trưng của phân tích và thiết kế hướng đối tượng?",
    "opts": [
      "Phát triển hệ thống theo nguyên tắc lặp và tăng dần, hệ thống ngày càng hoàn thiện sau mỗi vòng lặp.",
      "Biểu diễn các mục đích sử dụng và các giá trị nghiệp vụ tương ứng bằng các ca sử dụng, có thể tập trung vào từng ca sử dụng cụ thể.",
      "Biểu diễn hệ thống như một tập các đối tượng tương tác dựa trên thông điệp để hoàn thành các hoạt động nghiệp vụ.",
      "Phân rã hệ thống thành các mô-đun và cứ tiếp tục phân rã các mô-đun thành các mô-đun nhỏ hơn cho tới khi thu được các chức năng đủ nhỏ và cụ thể."
    ],
    "ans": 3,
    "hint": "Phân rã từ trên xuống theo chức năng là đặc trưng của phương pháp hướng cấu trúc truyền thống.",
    "exp": "Đáp án đúng: <b>Phân rã hệ thống thành các mô-đun và cứ tiếp tục phân rã các mô-đun thành các mô-đun nhỏ hơn cho tới khi thu được các chức năng đủ nhỏ và cụ thể.</b> Đây là cách tiếp cận phân rã chức năng (structured/functional decomposition), không phải đặc trưng của OOAD."
  },
  {
    "id": "it3120_old_247",
    "chapter": 5,
    "topic": "Khái niệm đối tượng trong mô hình hóa hướng đối tượng",
    "source": "Đề CK 20251 · Q9",
    "type": "mc",
    "q": "Trong mô hình hóa hướng đối tượng thứ gì không được biểu diễn như 1 đối tượng?",
    "opts": [
      "Tác nhân",
      "Thông điệp",
      "Hệ thống",
      "Cơ sở dữ liệu"
    ],
    "ans": 1,
    "hint": "Trên biểu đồ tương tác UML, Tác nhân, Hệ thống và CSDL đều có lifeline (như đối tượng); thứ gì là mũi tên nối giữa chúng?",
    "exp": "Đáp án đúng: <b>Thông điệp</b>. Trên các biểu đồ tương tác UML, Tác nhân, Hệ thống và CSDL đều có thể được biểu diễn như các thành phần/đối tượng tham gia tương tác (lifeline), còn thông điệp là lời gọi/tín hiệu trao đổi giữa các đối tượng."
  },
  {
    "id": "it3120_old_248",
    "chapter": 4,
    "topic": "Mức độ chi tiết quá nhỏ của ca sử dụng",
    "source": "Đề CK 20251 · Q11",
    "type": "mc",
    "q": "Trong một hệ thống bán hàng trực tuyến hoạt động nào quá nhỏ để coi như 1 ca sử dụng?",
    "opts": [
      "Tìm kiếm sản phẩm - Hỗ trợ khách hàng tìm kiếm sản phẩm cần mua trong hệ thống.",
      "Nhập số lượng sản phẩm - cho phép khách hàng nhập số lượng muốn mua.",
      "Quản lý giỏ hàng - Hỗ trợ khách hàng lựa chọn sản phẩm cần mua, cho phép xem, thêm, xóa, tùy chỉnh sản phẩm đã chọn.",
      "Tạo đơn hàng - Hỗ trợ khách hàng tạo đơn hàng."
    ],
    "ans": 1,
    "hint": "Thao tác điền một trường đơn lẻ trong biểu mẫu có mang lại giá trị nghiệp vụ độc lập không?",
    "exp": "Đáp án đúng: <b>Nhập số lượng sản phẩm - cho phép khách hàng nhập số lượng muốn mua.</b> Đây chỉ là một thao tác nhập liệu vi mô bên trong kịch bản Quản lý giỏ hàng / Tạo đơn hàng, không đủ tầm để trở thành một Use Case độc lập."
  },
  {
    "id": "it3120_old_249",
    "chapter": 1,
    "topic": "Mô hình quy trình không phù hợp khi yêu cầu mờ & công nghệ mới",
    "source": "Đề CK 20251 · Q13",
    "type": "mc",
    "q": "Trong điều kiện không xác định chính xác được các yêu cầu ngay từ đầu và có nhiều công nghệ mới thì không nên áp dụng mô hình quy trình nào?",
    "opts": [
      "Mô hình phát triển chia pha",
      "Mô hình thác nước",
      "Mô hình phát triển linh hoạt",
      "Mô hình nguyên mẫu thiết kế"
    ],
    "ans": 1,
    "hint": "Mô hình nào đòi hỏi đóng băng toàn bộ yêu cầu ngay từ pha đầu?",
    "exp": "Đáp án đúng: <b>Mô hình thác nước</b>. Mô hình thác nước (Waterfall) yêu cầu xác định đầy đủ và ổn định yêu cầu từ đầu, do đó rất rủi ro khi áp dụng cho dự án chưa rõ yêu cầu và dùng nhiều công nghệ mới."
  },
  {
    "id": "it3120_old_250",
    "chapter": 2,
    "topic": "Phương pháp UCP · Hệ số môi trường (ECF)",
    "source": "Đề CK 20251 · Q14",
    "type": "mc",
    "kind": "theory",
    "q": "Theo phương pháp UCP điều nào làm tăng thời gian phát triển hệ thống?",
    "opts": [
      "Tăng kinh nghiệm về hệ thống tương tự",
      "Tăng nhân sự bán thời gian",
      "Tăng động lực làm việc",
      "Giữ yêu cầu ổn định"
    ],
    "ans": 1,
    "hint": "Trong 8 yếu tố môi trường (EF) của UCP, yếu tố F7 (Part-time staff) có trọng số âm (-1).",
    "exp": "Đáp án đúng: <b>Tăng nhân sự bán thời gian</b>. Trong công thức UCP, nhân sự bán thời gian (F7) mang trọng số âm (<code>-1</code>) nên làm giảm hệ số ECF/tăng nỗ lực ước lượng và kéo dài thời gian phát triển; ba yếu tố còn lại đều giúp tăng năng suất."
  },
  {
    "id": "it3120_old_251",
    "chapter": 6,
    "topic": "Mục đích của sơ đồ tuần tự mức hệ thống (SSD)",
    "source": "Đề CK 20251 · Q15",
    "type": "mc",
    "q": "Chọn nhận xét đúng về sơ đồ tuần tự mức hệ thống?",
    "opts": [
      "Ghi nhận các yêu cầu phi chức năng đối với hệ thống",
      "Cho biết các bảng của CSDL được sử dụng trong ca sử dụng",
      "Qui định cách chia nhỏ hệ thống thành các mô-đun",
      "Ghi chép các hoạt động sử dụng hệ thống của tác nhân"
    ],
    "ans": 3,
    "hint": "SSD gắn trực tiếp với từng kịch bản ca sử dụng ở góc nhìn hộp đen.",
    "exp": "Đáp án đúng: <b>Ghi chép các hoạt động sử dụng hệ thống của tác nhân</b>. SSD (System Sequence Diagram) ghi lại chuỗi sự kiện/hoạt động mà tác nhân trao đổi với hệ thống (coi như hộp đen) cho một kịch bản ca sử dụng."
  },
  {
    "id": "it3120_old_252",
    "chapter": 9,
    "topic": "Vai trò của lưu trữ cố định trong HTTT",
    "source": "Đề CK 20251 · Q16",
    "type": "mc",
    "q": "Vì sao thành phần lưu trữ cố định quan trọng đối với hệ thống thông tin?",
    "opts": [
      "Dung lượng lưu trữ cố định rẻ hơn dung lượng RAM, sử dụng lưu trữ cố định giúp cắt giảm chi phí phát triển hệ thống.",
      "Thiết bị lưu trữ cố định thường có tốc độ đọc và ghi nhanh hơn RAM, giúp tăng hiệu năng của hệ thống.",
      "Xây dựng CSDL lưu trữ cố định dễ hơn các mô hình dữ liệu trong RAM, giúp giảm thời gian phát triển hệ thống.",
      "Dữ liệu trong RAM sẽ mất đi sau khi tắt máy, tuy nhiên dữ liệu nghiệp vụ cần được bảo toàn và duy trì theo thời gian."
    ],
    "ans": 3,
    "hint": "Đặc tính quan trọng nhất của dữ liệu nghiệp vụ là tính bền vững (durability/persistence).",
    "exp": "Đáp án đúng: <b>Dữ liệu trong RAM sẽ mất đi sau khi tắt máy, tuy nhiên dữ liệu nghiệp vụ cần được bảo toàn và duy trì theo thời gian.</b> Tính bền vững (persistence) là lý do cốt lõi khiến mọi hệ thống thông tin phải có tầng lưu trữ cố định."
  },
  {
    "id": "it3120_old_253",
    "chapter": 7,
    "topic": "Tự luận · Quản lý hộ nghèo (Deployment, Use Case, UI & Sequence)",
    "source": "Đề CK 20181 · Đề Chẵn · Câu 1",
    "type": "essay",
    "q": "Quy trình nghiệp vụ quản lý hộ nghèo cho các cơ quan hành chính địa phương được mô tả như trong biểu đồ hoạt động sau. Để hỗ trợ việc thực hiện quy trình nghiệp vụ này, chính phủ quyết định xây dựng một hệ thống phần mềm với 3 phân hệ đặt tại các đơn vị hành chính: cấp tỉnh, cấp huyện, cấp xã. Ngoài ra để hỗ trợ cho ba phân hệ này, một hệ thống quản lý hộ tịch đã được phát triển và vận hành từ trước cung cấp những dịch vụ cơ bản như: liệt kê danh sách hộ gia đình trong một xã; tra cứu thông tin hộ gia đình.<br><br>1-a) (2 điểm) Hãy vẽ biểu đồ bố trí (deployment diagram) mô tả kiến trúc triển khai của toàn bộ hệ thống nói trên.<br>1-b) (2 điểm) Hãy vẽ biểu đồ ca sử dụng cho phân hệ quản lý hộ nghèo cấp xã, các phân hệ khác có liên quan được xem như là những đối tác cho phân hệ này.<br>1-c) (4 điểm) Phân hệ quản lý hộ nghèo cấp xã có một ca sử dụng Đề xuất hộ nghèo. Với ca sử dụng này, cán bộ cấp xã duyệt thông tin về các hộ gia đình trong xã (cung cấp bởi hệ thống quản lý hộ tịch) để xây dựng một bản danh sách các hộ nghèo và gửi danh sách này lên phân hệ quản lý hộ nghèo cấp tỉnh. Hãy thực hiện các yêu cầu:<br>- (2 điểm) Phác thảo các giao diện người sử dụng cần thiết cho ca sử dụng này<br>- (2 điểm) Hãy tiến hành phân tích cho ca sử dụng này bằng một biểu đồ trình tự",
    "visual": {
      "kind": "html",
      "caption": "Mô tả lại đúng 3 làn biểu đồ hoạt động trong đề gốc (trang 1)",
      "html": "<div class=\"th-note\"><b>Luồng hoạt động gốc:</b><br>1. <i>Cán bộ cấp tỉnh:</i> Bắt đầu → Thông báo xét hộ nghèo xuống cấp huyện.<br>2. <i>Cán bộ cấp huyện:</i> Thông báo xét hộ nghèo xuống cấp xã.<br>3. <i>Cán bộ cấp xã:</i> Nhận thông báo → Xem xét hộ nghèo → Rẽ nhánh: <i>[không]</i> Kết thúc; <i>[có]</i> → Đề xuất hộ nghèo gửi lên huyện.<br>4. <i>Cán bộ cấp huyện:</i> Phê duyệt hộ nghèo → <i>[Không đạt]</i> Kết thúc; <i>[Đạt]</i> trình tỉnh.<br>5. <i>Cán bộ cấp tỉnh:</i> Phê duyệt hộ nghèo → <i>[Không đạt]</i> Kết thúc; <i>[Đạt]</i> → Cấp quyền cho cấp huyện.<br>6. <i>Cán bộ cấp huyện:</i> Cấp quyền cho cấp xã.<br>7. <i>Cán bộ cấp xã:</i> Nhập thông tin hộ nghèo → Gửi xác nhận lên huyện.<br>8. <i>Cán bộ cấp huyện:</i> Xác nhận thông tin → <i>[Sai]</i> trả lại xã nhập lại; <i>[Đúng]</i> quay về xã.<br>9. <i>Cán bộ cấp xã:</i> Cấp thẻ hộ nghèo → Kết thúc.</div>"
    },
    "hint": "Tách rõ 4 node trong Deployment Diagram (Tỉnh, Huyện, Xã, Hộ tịch), coi các phân hệ ngoài là tác nhân phụ trong Use Case của phân hệ cấp xã, và phác thảo UI theo đúng luồng đề xuất hộ nghèo.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>1-a) Deployment Diagram:</b> 4 node chính kết nối mạng WAN/VPN: (1) Node <code>Máy chủ/Trạm cấp Tỉnh</code> cài Phân hệ QL hộ nghèo cấp tỉnh; (2) Node <code>Máy chủ/Trạm cấp Huyện</code> cài Phân hệ QL hộ nghèo cấp huyện; (3) Node <code>Máy chủ/Trạm cấp Xã</code> cài Phân hệ QL hộ nghèo cấp xã; (4) Node <code>Hệ thống Quản lý Hộ tịch</code> cung cấp dịch vụ API (liệt kê hộ, tra cứu hộ) cho 3 phân hệ.</li><li><b>1-b) Use Case Diagram (Phân hệ cấp xã):</b> Tác nhân chính: <i>Cán bộ cấp xã</i>. Tác nhân phụ: <i>Phân hệ QL hộ nghèo cấp huyện</i>, <i>Phân hệ QL hộ nghèo cấp tỉnh</i>, <i>Hệ thống QL hộ tịch</i>. Các UC chính: Nhận thông báo xét hộ nghèo, Xem xét &amp; Đề xuất hộ nghèo (giao tiếp với HT Hộ tịch), Nhập thông tin hộ nghèo &amp; Gửi xác nhận (giao tiếp với Phân hệ cấp huyện), Cấp thẻ hộ nghèo.</li><li><b>1-c) Giao diện &amp; Sequence Diagram cho UC Đề xuất hộ nghèo:</b><ul><li><i>UI:</i> Màn hình (1) Danh sách hộ gia đình trong xã (bộ lọc, checkbox chọn hộ nghèo, nút <i>Xem chi tiết</i> &amp; <i>Tạo danh sách đề xuất</i>); Màn hình (2) Chi tiết hộ gia đình; Màn hình (3) Xem lại danh sách đề xuất &amp; nút <i>Gửi lên cấp trên</i>.</li><li><i>Sequence (BCE):</i> <code>:Cán bộ xã</code> → <code>:UI Đề xuất</code> → <code>:Controller</code> → <code>:Hộ Tịch API</code> (lấy danh sách / tra cứu hộ) → chọn &amp; tạo <code>:DanhSachDeXuat</code> → gửi sang <code>:Phân hệ cấp tỉnh</code> (theo đúng đề bài) và trả kết quả hiển thị cho cán bộ.</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_254",
    "chapter": 7,
    "topic": "Tự luận · Quản lý hộ nghèo cấp huyện (Deployment, Use Case, UI & Sequence)",
    "source": "Đề CK 20181 · Đề Lẻ · Câu 1",
    "type": "essay",
    "q": "Quy trình nghiệp vụ quản lý hộ nghèo cho các cơ quan hành chính địa phương được mô tả như trong biểu đồ hoạt động sau. Để hỗ trợ việc thực hiện quy trình nghiệp vụ này, chính phủ quyết định xây dựng một hệ thống phần mềm với 3 phân hệ đặt tại các đơn vị hành chính: cấp tỉnh, cấp huyện, cấp xã. Ngoài ra để hỗ trợ cho ba phân hệ này, một hệ thống quản lý hộ tịch đã được phát triển và vận hành từ trước cung cấp những dịch vụ cơ bản như: liệt kê danh sách hộ gia đình trong một xã; tra cứu thông tin hộ gia đình.<br><br>1-a) (2 điểm) Hãy vẽ biểu đồ bố trí (deployment diagram) mô tả kiến trúc triển khai của toàn bộ hệ thống nói trên.<br>1-b) (2 điểm) Hãy vẽ biểu đồ ca sử dụng cho phân hệ quản lý hộ nghèo cấp huyện, các phân hệ khác có liên quan được xem như là những đối tác cho phân hệ này.<br>1-c) (4 điểm) Phân hệ quản lý hộ nghèo cấp huyện có một ca sử dụng Phê duyệt hộ nghèo. Với ca sử dụng này, cán bộ cấp huyện đối chiếu thông tin danh sách hộ nghèo do Phân hệ quản lý hộ nghèo cấp xã gửi về với thông tin các hộ gia đình trong xã (cung cấp bởi hệ thống quản lý hộ tịch) để tiến hành phê duyệt. Hãy thực hiện các yêu cầu:<br>- (2 điểm) Phác thảo các giao diện người sử dụng cần thiết cho ca sử dụng này<br>- (2 điểm) Hãy tiến hành phân tích cho ca sử dụng này bằng một biểu đồ trình tự",
    "visual": {
      "kind": "html",
      "caption": "Mô tả lại đúng 3 làn biểu đồ hoạt động trong đề gốc (trang 4)",
      "html": "<div class=\"th-note\"><b>Luồng hoạt động gốc:</b> Tương tự Đề Chẵn gồm 3 làn (Cán bộ cấp xã, Cán bộ cấp huyện, Cán bộ cấp tỉnh): Thông báo xét hộ nghèo (Tỉnh → Huyện → Xã) → Xem xét &amp; Đề xuất hộ nghèo (Xã → Huyện; <i>[không]</i> → Kết thúc) → Phê duyệt (Huyện → Tỉnh; <i>[Không đạt]</i> → Kết thúc) → Cấp quyền (Tỉnh → Huyện → Xã) → Nhập thông tin &amp; Gửi xác nhận (Xã → Huyện) → Xác nhận thông tin (<i>[Sai]</i> quay lại Nhập thông tin; <i>[Đúng]</i> về xã) → Cấp thẻ hộ nghèo → Kết thúc.</div>"
    },
    "hint": "Tập trung vào góc nhìn phân hệ cấp huyện: nhận đề xuất từ xã, đối chiếu với dữ liệu hộ tịch, phê duyệt đạt/không đạt và gửi phản hồi.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>1-a) Deployment Diagram:</b> Tương tự Đề Chẵn với 4 node: Tỉnh, Huyện, Xã và Hệ thống Quản lý Hộ tịch kết nối qua mạng HTTPS/VPN.</li><li><b>1-b) Use Case Diagram (Phân hệ cấp huyện):</b> Tác nhân chính: <i>Cán bộ cấp huyện</i>. Tác nhân phụ: <i>Phân hệ cấp xã</i>, <i>Phân hệ cấp tỉnh</i>, <i>Hệ thống QL hộ tịch</i>. Các UC chính: Chuyển tiếp thông báo xét hộ nghèo xuống xã, Phê duyệt hộ nghèo (giao tiếp HT Hộ tịch, cấp xã, cấp tỉnh), Cấp quyền cho cấp xã, Xác nhận thông tin hộ nghèo.</li><li><b>1-c) Giao diện &amp; Sequence Diagram cho UC Phê duyệt hộ nghèo:</b><ul><li><i>UI:</i> Màn hình (1) Danh sách hồ sơ đề xuất theo xã; Màn hình (2) Đối chiếu chi tiết (cột trái: thông tin đề xuất từ xã; cột phải: thông tin từ HT Hộ tịch) kèm nút <i>Đạt</i> / <i>Không đạt (kèm lý do)</i>.</li><li><i>Sequence (BCE):</i> <code>:Cán bộ huyện</code> → <code>:UI Phê duyệt</code> → <code>:PheDuyetController</code> → lấy danh sách từ <code>:Phân hệ cấp xã</code> / CSDL huyện → gọi <code>:HT Hộ tịch</code> tra cứu thông tin từng hộ → hiển thị đối chiếu → cán bộ gửi quyết định → cập nhật trạng thái &amp; gửi kết quả (Đạt: chuyển cấp tỉnh / Không đạt: kết thúc quy trình).</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_255",
    "chapter": 1,
    "topic": "Tự luận · So sánh mô hình chia pha và thác nước",
    "source": "Đề CK 20202 · Đề Chẵn · Câu 1",
    "type": "essay",
    "q": "Theo em thì phát triển cùng một hệ thống theo mô hình chia pha hay mô hình thác nước có thể nhanh có hệ thống hoạt động thực tế hơn? Giải thích vì sao?",
    "hint": "So sánh thời điểm người dùng nhận được phiên bản chạy được đầu tiên (time to first working system).",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>Kết luận:</b> Mô hình <b>chia pha (Phased Development)</b> nhanh có hệ thống hoạt động thực tế hơn mô hình thác nước (Waterfall).</li><li><b>Giải thích:</b><ul><li>Mô hình <b>thác nước</b> thực hiện tuần tự toàn bộ các pha (phân tích hết → thiết kế hết → lập trình hết → kiểm thử hết). Chỉ khi kết thúc pha cuối cùng thì người dùng mới có hệ thống chạy được.</li><li>Mô hình <b>chia pha</b> chia hệ thống thành các phiên bản (version/increment). Sau khi phân tích tổng thể, nhóm phát triển ưu tiên các chức năng cốt lõi nhất để thiết kế, cài đặt và triển khai ngay <b>phiên bản 1</b>. Các pha sau bổ sung dần tính năng mới trong khi phiên bản đầu đã hoạt động thực tế và tạo ra phản hồi sớm.</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_256",
    "chapter": 3,
    "topic": "Tự luận · Phân biệt yêu cầu chức năng và phi chức năng",
    "source": "Đề CK 20202 · Đề Chẵn · Câu 2",
    "type": "essay",
    "q": "Hãy cho biết các dấu hiệu cơ bản để phân biệt một yêu cầu hệ thống là yêu cầu chức năng hay yêu cầu phi chức năng? Yêu cầu Hệ thống có giao diện đồ họa để thao tác thuộc nhóm yêu cầu nào và vì sao?",
    "hint": "Chức năng = hệ thống LÀM GÌ (dịch vụ/quy trình/dữ liệu nghiệp vụ). Phi chức năng = hệ thống HOẠT ĐỘNG NHƯ THẾ NÀO / ràng buộc chất lượng &amp; môi trường.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>Dấu hiệu phân biệt:</b><ul><li><b>Yêu cầu chức năng (FR):</b> Mô tả các công việc, hành vi, tính toán hoặc xử lý dữ liệu cụ thể mà hệ thống phải thực hiện để hỗ trợ nghiệp vụ của người dùng (trả lời câu hỏi <i>What</i>). Thường gắn với động từ nghiệp vụ (đăng ký, tra cứu, thanh toán, lưu đơn).</li><li><b>Yêu cầu phi chức năng (NFR):</b> Mô tả thuộc tính chất lượng, tiêu chí đánh giá hoặc ràng buộc kỹ thuật/vận hành của hệ thống như hiệu năng, bảo mật, độ tin cậy, tính khả dụng, môi trường/giao diện (trả lời câu hỏi <i>How well / Constraints</i>).</li></ul></li><li><b>Phân loại yêu cầu &quot;Hệ thống có giao diện đồ họa để thao tác&quot;:</b> Thuộc nhóm <b>yêu cầu phi chức năng</b> (ràng buộc giao diện/tính dễ dùng), vì nó chỉ quy định <i>hình thức tương tác</i> chứ không mô tả một chức năng nghiệp vụ cụ thể (dù dùng CLI hay GUI thì logic xử lý dữ liệu nghiệp vụ vẫn như nhau).</li></ul>"
  },
  {
    "id": "it3120_old_257",
    "chapter": 4,
    "topic": "Tự luận · Sự kiện, Tác nhân & Biểu đồ Use Case (Web bán hàng)",
    "source": "Đề CK 20202 · Đề Chẵn · Câu 3",
    "type": "essay",
    "q": "Xét một chuỗi thao tác sau được gắn với một người dùng Nguyễn Văn A (viết tắt là NVA) trong không gian mạng và một trang Web bán hàng trực tuyến. (1) Trong ngày sinh nhật của mình NVA nhận được một khoản tiền chúc mừng sinh nhật từ bà. (2) NVA muốn mua một máy tính bảng mới. (3) NVA tìm hiểu về các máy tính bảng đang được bán trên một trang Web bán hàng trực tuyến. (4) NVA tìm hiểu thông tin về các linh kiện máy tính được bán trên cùng trang Web. (5) NVA đọc các bình luận về sản phẩm. (6) NVA đặt mua một chiếc máy tính bảng. (7) NVA thanh toán trực tuyến. (8) NVA nhận hàng từ người giao hàng. (9) NVA chuyển số tiền còn lại từ khoản tiền bà gửi vào một tài khoản tiết kiệm để sử dụng cho công việc sau này.<br><br>Yêu cầu:<br>a) Hãy xác định các sự kiện mà người phân tích cần tìm hiểu cho hệ thống bán hàng trực tuyến?<br>b) Hãy thử phác thảo một mô hình chức năng đơn giản cho hệ thống bao gồm: Định nghĩa các tác nhân của hệ thống và danh mục các ca sử dụng cùng với các mô tả ngắn gọn cho mỗi ca sử dụng bao gồm Id, tên, và giải thích vắn tắt về phạm vi nghiệp vụ của ca sử dụng?<br>c) Vẽ một biểu đồ ca sử dụng tổng quan nhất quán với kết quả mục b.",
    "hint": "Loại bỏ các sự kiện ngoài ranh giới hệ thống Web bán hàng như (1) nhận tiền sinh nhật, (2) ý muốn cá nhân và (9) chuyển tiền vào sổ tiết kiệm.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>a) Các sự kiện liên quan hệ thống bán hàng trực tuyến:</b> Các sự kiện (3), (4), (5), (6), (7), (8) — lưu ý (1), (2), (9) diễn ra hoàn toàn ngoài phạm vi hệ thống bán hàng (nhận tiền từ bà, nhu cầu nội tâm, gửi tiết kiệm ngân hàng cá nhân).</li><li><b>b) Tác nhân &amp; Danh mục ca sử dụng:</b><ul><li><i>Tác nhân:</i> Khách hàng (NVA), Cổng thanh toán trực tuyến (hệ thống ngoài), Đơn vị giao hàng / Người giao hàng (hoặc Quản trị viên nếu xét quản lý hệ thống).</li><li><i>UC01 – Tra cứu &amp; xem sản phẩm:</i> Khách hàng tìm kiếm, xem thông tin máy tính bảng, linh kiện và đọc bình luận sản phẩm.</li><li><i>UC02 – Đặt mua hàng:</i> Khách hàng chọn sản phẩm, tạo đơn hàng trên hệ thống.</li><li><i>UC03 – Thanh toán trực tuyến:</i> Khách hàng thanh toán đơn hàng qua cổng thanh toán trực tuyến.</li><li><i>UC04 – Xác nhận giao nhận hàng:</i> Cập nhật trạng thái giao hàng và xác nhận khách đã nhận hàng.</li></ul></li><li><b>c) Biểu đồ Use Case tổng quan:</b> Đóng khung system boundary <i>Web bán hàng trực tuyến</i>; bên trái đặt actor <i>Khách hàng</i> nối UC01–UC04; bên phải đặt actor phụ <i>Cổng thanh toán</i> nối UC03 và <i>Đơn vị giao hàng</i> nối UC04. (Có thể thể hiện <code>UC02</code> <code>&lt;&lt;include&gt;&gt;</code> <code>UC03</code> nếu thanh toán bắt buộc khi đặt hàng.)</li></ul>"
  },
  {
    "id": "it3120_old_258",
    "chapter": 5,
    "topic": "Tự luận · Mô hình cấu trúc lớp & đối tượng (Quản lý đào tạo)",
    "source": "Đề CK 20202 · Đề Chẵn · Câu 4",
    "type": "essay",
    "q": "Giả sử một hệ thống trong một môi trường giả định cần lưu thông tin về Sinh Viên, Giảng Viên, Học Phần, Lớp Học và Lớp Thi. Giả sử chúng ta đang tạo mô hình cấu trúc và nhóm phân tích đã xác định được các lớp SinhVien với các thuộc tính HoTen và MSSV - SinhVien(HoTen, MSSV), và GiangVien(HoTen), HocPhan(MaHP, TenHP), LopHoc(MaLop, ThoiGian, PhongHoc), LopThi(NgayThi, KipThi).<br><br>Yêu cầu:<br>a) Hãy liệt kê/mô tả bằng lời các mối quan hệ giữa các khái niệm/các lớp đã cho;<br>b) Hãy tạo mô hình cấu trúc bằng biểu đồ lớp với các lớp đã cho cùng với các quan hệ đã xác định được ở mục a cùng với các cơ số (được bổ xung thêm các thành phần và thực hiện các tái cấu trúc nếu cần).<br>c) Hãy vẽ một biểu đồ đối tượng với đầy đủ các đối tượng thuộc các lớp và thỏa mãn các ràng buộc có trong biểu đồ lớp, đồng thời sử dụng thông tin của em cho một đối tượng sinh viên, tự chọn thông tin cho các đối tượng khác.",
    "hint": "Tách rõ quan hệ N-N giữa SinhVien–LopHoc (tạo lớp liên kết DangKyHoc/KetQua nếu cần) và SinhVien–LopThi; nhớ 1 HocPhan có nhiều LopHoc, 1 LopHoc thuộc đúng 1 HocPhan.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>a) Các mối quan hệ chính:</b><ul><li><code>GiangVien</code> (1) – <i>giảng dạy</i> – (0..*) <code>LopHoc</code> (hoặc 1..* nếu 1 lớp có thể đồng giảng).</li><li><code>HocPhan</code> (1) – <i>mở lớp</i> – (0..*) <code>LopHoc</code>.</li><li><code>LopHoc</code> (1) – <i>tổ chức thi</i> – (0..*) <code>LopThi</code> (hoặc gắn <code>LopThi</code> với <code>HocPhan</code>).</li><li><code>SinhVien</code> (0..*) – <i>đăng ký học</i> – (0..*) <code>LopHoc</code>.</li><li><code>SinhVien</code> (0..*) – <i>tham gia thi</i> – (0..*) <code>LopThi</code>.</li></ul></li><li><b>b) Biểu đồ lớp &amp; tái cấu trúc:</b> Vẽ 5 lớp đúng 3 ngăn (tên, thuộc tính). Với quan hệ N-N <code>SinhVien–LopHoc</code> có thể bổ sung lớp kết hợp/trung gian <code>DangKy</code>; tương tự cho <code>SinhVien–LopThi</code> (ví dụ <code>DanhSachThi</code> có <code>SBD</code>, <code>DiemThi</code>). Ghi rõ tên liên kết và bản số ở cả hai đầu.</li><li><b>c) Biểu đồ đối tượng:</b> Tạo các thực thể cụ thể có dấu <code>:</code> và gạch chân tên đối tượng (VD: <code>sv1:SinhVien</code> với <code>HoTen, MSSV</code> thật; <code>gv1:GiangVien</code>; <code>hp1:HocPhan</code> với <code>IT3120</code>; <code>lh1:LopHoc</code>; <code>lt1:LopThi</code>) và nối bằng các đường link thỏa đúng bản số ở mục b.</li></ul>"
  },
  {
    "id": "it3120_old_259",
    "chapter": 9,
    "topic": "Tự luận · Tái cấu trúc, CSDL 3NF & Tầng DAM (Bán hàng)",
    "source": "Đề CK 20202 · Đề Chẵn · Câu 5",
    "type": "essay",
    "q": "Cho mô hình cấu trúc được biểu diễn bằng một biểu đồ lớp như sau:<br><br>Yêu cầu:<br>a) Thực hiện các tái cấu trúc cần thiết và thiết kế CSDL quan hệ tương thích chuẩn 3NF.<br>b) Bổ xung vào biểu đồ các lớp tầng DAM.",
    "visual": {
      "kind": "html",
      "caption": "Biểu đồ lớp gốc (Đề CK 20202 trang 2)",
      "html": "<div class=\"th-note\"><b>Các lớp:</b> <code>KhachHang(DiaChi, SoDienThoai)</code> là lớp cha của <code>CongTy(TenCty, MaDK)</code> và <code>CaNhan(HoTen, NgaySinh)</code>; <code>DonHang(Ngay, TrangThai)</code>; <code>DanhMuc(Gia, SoLuong)</code>; <code>SanPham(TenSP, GiaTien, TonKho)</code>.<br><b>Liên kết:</b> <code>KhachHang</code> (1) <i>khach</i> — <i>donhang</i> (*) <code>DonHang</code>; <code>DonHang</code> ◆ (1) <i>donhang</i> ── <i>danhmuc</i> (*) <code>DanhMuc</code>; <code>DanhMuc</code> ──&gt; <i>sanpham</i> (1) <code>SanPham</code>.</div>"
    },
    "hint": "Ánh xạ cây kế thừa KhachHang (1 bảng gộp hoặc Class Table Inheritance 3 bảng có FK), thêm khóa chính id cho mọi bảng, thêm FK theo phía 1 → N, rồi thêm lớp DAO/DAM cho từng thực thể.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>a) Tái cấu trúc &amp; Thiết kế CSDL 3NF:</b><ul><li>Bổ sung khóa chính (PK) cho mọi lớp/bảng.</li><li>Xử lý kế thừa <code>KhachHang ← CongTy, CaNhan</code>: dùng phương án bảng riêng cho từng lớp (không dư thừa cột NULL, đạt 3NF): <code>KhachHang(<span style=\"text-decoration:underline\">MaKH</span>, DiaChi, SoDienThoai, LoaiKH)</code>, <code>CongTy(<span style=\"text-decoration:underline\">MaKH</span> FK, TenCty, MaDK)</code>, <code>CaNhan(<span style=\"text-decoration:underline\">MaKH</span> FK, HoTen, NgaySinh)</code> (hoặc làm phẳng thành 1 bảng nếu chấp nhận cột NULL).</li><li>Các bảng còn lại: <code>DonHang(<span style=\"text-decoration:underline\">MaDH</span>, Ngay, TrangThai, <i>MaKH</i> FK)</code>, <code>SanPham(<span style=\"text-decoration:underline\">MaSP</span>, TenSP, GiaTien, TonKho)</code>, <code>DanhMuc(<span style=\"text-decoration:underline\">MaDM</span>, <i>MaDH</i> FK, <i>MaSP</i> FK, Gia, SoLuong)</code>.</li><li><i>Lưu ý 3NF:</i> Lưu <code>Gia</code> trong <code>DanhMuc</code> là giá bán tại thời điểm đặt hàng (khác <code>GiaTien</code> hiện tại trong <code>SanPham</code>) nên không vi phạm phụ thuộc bắc cầu.</li></ul></li><li><b>b) Bổ sung tầng DAM:</b> Tạo các lớp truy cập dữ liệu tương ứng (ví dụ: <code>KhachHangDAM</code>, <code>CongTyDAM</code>, <code>CaNhanDAM</code>, <code>DonHangDAM</code>, <code>DanhMucDAM</code>, <code>SanPhamDAM</code>) cung cấp các thao tác CRUD (<code>create</code>, <code>findById</code>, <code>update</code>, <code>delete</code>) đóng gói câu lệnh SQL kết nối tới CSDL.</li></ul>"
  },
  {
    "id": "it3120_old_260",
    "chapter": 8,
    "topic": "Tự luận · Kế thừa vs Hợp thành/Ủy quyền (Kỹ thuật mở rộng lớp)",
    "source": "Đề CK 20212 · Đề Chẵn · Câu 1",
    "type": "essay",
    "q": "Để bổ sung các chức năng/trách nhiệm mới cho một lớp, người ta sử dụng một trong hai kỹ thuật thiết kế được mô tả trong các biểu đồ lớp dưới đây:<br><br>Hãy giải thích sự khác biệt và phân tích ưu nhược điểm của hai kỹ thuật này.",
    "visual": {
      "kind": "html",
      "caption": "Hai kỹ thuật trên biểu đồ lớp gốc (Đề CK 20212 trang 1)",
      "html": "<div class=\"th-note\"><b>Kỹ thuật 1:</b> Lớp cha <code>BaseClass</code> có hai lớp con kế thừa trực tiếp là <code>DerivedClass1</code> (bổ sung <code>+additionOperation()</code>) và <code>DerivedClass2</code> (bổ sung <code>+additionOperation()</code>).<br><b>Kỹ thuật 2:</b> <code>BaseClass</code> nối tới lớp/giao diện <code>Option</code> (có phương thức <code>+additionOperation()</code>) bằng quan hệ hợp thành (hình thoi đặc phía <code>BaseClass</code>). Hai lớp con <code>Option1</code> và <code>Option2</code> kế thừa <code>Option</code> và cài đặt <code>+additionOperation()</code>.</div>"
    },
    "hint": "So sánh theo 4 trục: quan hệ tĩnh vs động lúc runtime, bùng nổ số lượng lớp khi tổ hợp nhiều tính năng, tái sử dụng và tuân thủ nguyên lý Composition over Inheritance.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>Sự khác biệt cốt lõi:</b> Kỹ thuật 1 dùng <b>kế thừa (is-a)</b> gắn chặt chức năng bổ sung vào <code>BaseClass</code> tại thời điểm biên dịch. Kỹ thuật 2 dùng <b>hợp thành / ủy quyền (has-a / Composition over Inheritance)</b> tách rời chức năng mở rộng thành phân cấp <code>Option</code> độc lập.</li><li><b>Kỹ thuật 1 (Kế thừa):</b><ul><li><i>Ưu điểm:</i> Đơn giản, trực quan khi chỉ có ít biến thể cố định; không tốn thêm đối tượng trung gian.</li><li><i>Nhược điểm:</i> Ràng buộc tĩnh (không thể đổi hành vi <code>additionOperation</code> lúc runtime); dễ gây bùng nổ tổ hợp lớp con nếu có nhiều chiều chức năng độc lập; khó tái sử dụng riêng phần mở rộng cho lớp khác ngoài <code>BaseClass</code>.</li></ul></li><li><b>Kỹ thuật 2 (Hợp thành / Ủy quyền):</b><ul><li><i>Ưu điểm:</i> Linh hoạt cao — có thể thay đổi/gắn kết động <code>Option1/Option2</code> lúc runtime; tuân thủ OCP (thêm <code>Option3</code> không sửa <code>BaseClass</code>); giảm độ ghép nối và tái sử dụng <code>Option</code> cho nhiều lớp khác.</li><li><i>Nhược điểm:</i> Tăng số lượng lớp và độ phức tạp ban đầu; cần viết thêm mã chuyển tiếp (delegation) và quản lý thêm đối tượng trong bộ nhớ.</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_261",
    "chapter": 6,
    "topic": "Tự luận · Hệ thống bán vé máy bay (Activity, UC, Sequence, Deployment)",
    "source": "Đề CK 20212 · Đề Chẵn · Câu 2",
    "type": "essay",
    "q": "Kết quả khảo sát yêu cầu nghiệp vụ của một hệ thống bán vé máy bay được mô tả như sau:<br>- Hệ thống bao gồm một máy tính xử lý trung tâm, một máy phát số, một thiết bị thông báo và một số (n) thiết bị hỗ trợ nhân viên tại quầy giao dịch<br>- Mỗi thiết bị hỗ trợ nhân viên bao gồm một màn hình hiển thị mã số phiếu đang phục vụ, một bàn phím thực hiện các chức năng: tắt/bật chế độ phục vụ, thông báo hoàn thành nhiệm vụ, nhận số đặc cách, chuyển lại số đang phục vụ vào hàng đợi.<br>- Các thiết bị được kết nối qua mạng với giao tiếp chuẩn Ethernet.<br>- Khách hàng tới giao dịch với phòng bán vé sẽ tiến hành quy trình sau:<br>  + Nhận phiếu xếp hàng từ máy phát số bằng cách nhấn một trong các nút lựa chọn loại giao dịch (mua vé, đổi vé/trả vé, khách hàng thường xuyên)<br>  + Chờ đến khi hệ thống thông báo mã số của phiếu xếp hàng và số hiệu quầy giao dịch sẵn sàng phục vụ.<br>  + Đến quầy giao dịch, xuất trình phiếu, và tiến hành giao dịch<br>  + Nhân viên phục vụ sẽ thực hiện giao dịch được yêu cầu bằng cách kiểm tra mã số phiếu, hỏi các thông tin về chuyến bay dự kiến của khách hàng (điểm đi, điểm đến, thời gian, số người), tìm kiếm vé phù hợp trên hệ thống phần mềm, nếu tìm thấy và khách hàng đồng ý mua thì tiến hành thanh toán. Cuối cùng nhân viên sẽ xác nhận với hệ thống về việc hoàn thành giao dịch.<br>- Một số trường hợp khác:<br>  + Hệ thống được khởi động và tắt bởi một người quản trị;<br>  + Nhân viên phục vụ có thể tạm thời nghỉ hoặc quay lại công việc bằng nút bật/tắt chế độ phục vụ;<br>  + Nhân viên có thể gọi một khách hàng đặc biệt bằng chức năng nhận số đặc cách;<br>  + Nhân viên có thể chuyển lại một số đang phục vụ vào hàng đợi.<br><br>Hãy thực hiện những yêu cầu sau:<br>2-a) (2 điểm). Vẽ biểu đồ hoạt động mô tả toàn bộ quy trình nghiệp vụ mua vé trên hệ thống.<br>2-b) (2 điểm). Giả sử Hệ thống thông báo, Máy phát số và các Thiết bị hỗ trợ nhân viên là những đối tác của hệ thống phần mềm tại máy tính trung tâm, hãy vẽ biểu đồ ca sử dụng cho hệ thống phần mềm này;<br>2-c) (2 điểm). Hãy tiến hành phân tích cho ca sử dụng “Thực hiện giao dịch mua vé&quot; của nhân viên phục vụ trên hệ thống phần mềm bằng một biểu đồ trình tự;<br>2-d) (2 điểm). Vẽ biểu đồ triển khai (deployment diagram) mô tả kiến trúc triển khai của hệ thống nói trên.",
    "hint": "Giữ nhất quán 4 đối tượng tác nhân/thiết bị xuyên suốt cả 4 biểu đồ: Quản trị viên, Nhân viên, Khách hàng, Máy phát số, Hệ thống thông báo, Thiết bị hỗ trợ nhân viên (1..n).",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>2-a) Activity Diagram:</b> Chia 3 làn (Khách hàng, Hệ thống xếp hàng &amp; vé, Nhân viên phục vụ): Nhận phiếu (chọn loại giao dịch) → Đưa vào hàng đợi → Gọi số &amp; hiển thị số quầy → Khách tới quầy → Kiểm tra phiếu &amp; nhập yêu cầu chuyến bay → Tìm vé → Rẽ nhánh: <i>[Không tìm thấy / Không mua]</i> bỏ qua thanh toán; <i>[Đồng ý mua]</i> → Thanh toán &amp; xuất vé → Xác nhận hoàn thành giao dịch (hoặc nhánh ngoại lệ chuyển lại hàng đợi).</li><li><b>2-b) Use Case Diagram (cho PM máy tính trung tâm):</b> Tác nhân: <i>Người quản trị</i> (Khởi động/tắt hệ thống), <i>Nhân viên phục vụ</i> (Thực hiện giao dịch mua vé, Bật/tắt chế độ phục vụ, Gọi số đặc cách, Chuyển số về hàng đợi), <i>Máy phát số</i> (Cấp số xếp hàng), <i>Hệ thống thông báo</i> (Thông báo số &amp; quầy), <i>Thiết bị hỗ trợ nhân viên</i> (nhận/hiển thị mã phiếu và tín hiệu phím).</li><li><b>2-c) Sequence Diagram (Thực hiện giao dịch mua vé):</b> Các thành phần BCE: <code>:Nhân viên</code> → <code>:UI Bán vé</code> → <code>:GiaoDichController</code> → kiểm tra phiếu (<code>:PhieuXepHang</code>) → tìm chuyến bay/vé (<code>:ChuyenBay</code> / <code>:Ve</code>) → <code>alt [tìm thấy &amp; đồng ý]</code> thanh toán &amp; tạo vé → xác nhận hoàn thành → gửi tín hiệu cập nhật tới <code>:Thiết bị hỗ trợ NV</code> &amp; <code>:Hệ thống thông báo</code> để gọi số kế tiếp.</li><li><b>2-d) Deployment Diagram:</b> 4 nhóm node kết nối qua mạng nội bộ giao thức <code>Ethernet</code>: <code>&lt;&lt;device&gt;&gt; Máy tính trung tâm</code> (PM quản lý hàng đợi, vé &amp; CSDL), <code>&lt;&lt;device&gt;&gt; Máy phát số</code>, <code>&lt;&lt;device&gt;&gt; Thiết bị thông báo</code>, và <code>&lt;&lt;device&gt;&gt; Thiết bị hỗ trợ nhân viên</code> (ghi bản số <code>1..n</code>, gồm màn hình hiển thị và bàn phím chức năng).</li></ul>"
  },
  {
    "id": "it3120_old_262",
    "chapter": 6,
    "topic": "Tự luận · Thiết kế lớp & tuần tự MVC (Thêm sách)",
    "source": "Đề CK 20221 · Đề Lẻ · Tự luận Câu 1 · Đề CK 20221 · Đề Chẵn · Tự luận Câu 1",
    "type": "essay",
    "q": "Giả sử trong 1 dự án phát triển hệ thống quản lý thông tin về sách. Trong hệ thống đang được phát triển, để thêm 1 cuốn sách trước tiên người dùng mở 1 biểu mẫu nhập sách. Sau đó điền đầy đủ các thông tin về cuốn sách cần thêm rồi bấm nút Lưu. Sau đó hệ thống sẽ kiểm tra thông tin về cuốn sách đang được thêm vào đã có trong CSDL hay chưa? Nếu đã có thì hệ thống hiển thị thông báo “Sách đã tồn tại&quot; và quay lại biểu mẫu thêm sách; nếu ngược lại thì hệ thống lưu thông tin vào CSDL.<br><br>Giả sử thông tin về sách được biểu diễn trong lớp Book như trong hình vẽ. Hãy phác thảo 1 biểu đồ lớp và 1 biểu đồ tuần tự để thực hiện hoạt động Thêm sách như đã mô tả theo kiến trúc MVC, bổ xung các lớp còn thiếu.",
    "visual": {
      "kind": "html",
      "caption": "Lớp Book cho sẵn trong đề gốc (Đề CK 20221 trang 4)",
      "html": "<div class=\"th-note\"><b>Lớp <code>Book</code>:</b> gồm các thuộc tính <code>id</code>, <code>isbn</code>, <code>title</code>, <code>authors</code>.</div>"
    },
    "hint": "Theo MVC, bổ sung View (ThemSachView / BookFormView), Controller (BookController), Model/DAO (BookModel / BookDAO) tương tác với CSDL.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>Biểu đồ lớp (MVC):</b><ul><li><b>View:</b> <code>AddBookView</code> (<code>displayForm()</code>, <code>getBookInput()</code>, <code>showMessage(msg)</code>, <code>onSaveClicked()</code>).</li><li><b>Controller:</b> <code>BookController</code> (<code>openAddBookForm()</code>, <code>addBook(book)</code>).</li><li><b>Model / DAO:</b> <code>Book(id, isbn, title, authors)</code> và <code>BookDAO</code> (<code>existsByIsbn(isbn): boolean</code>, <code>save(book): boolean</code>).</li><li><b>Quan hệ:</b> <code>AddBookView</code> → <code>BookController</code> → <code>BookDAO</code>, và sử dụng thực thể <code>Book</code>.</li></ul></li><li><b>Biểu đồ tuần tự (Thêm sách):</b> <code>:Người dùng</code> → <code>:AddBookView</code> (mở form) → nhập thông tin &amp; nhấn Lưu → gọi <code>:BookController.addBook(book)</code> → gọi <code>:BookDAO.exists(book)</code> → truy vấn <code>:CSDL</code> → trả về kết quả → khung <code>alt [sách đã tồn tại]</code> gọi <code>showMessage(&quot;Sách đã tồn tại&quot;)</code> &amp; quay lại form; <code>[chưa tồn tại]</code> gọi <code>save(book)</code> tới <code>:CSDL</code> → hiển thị thông báo thành công.</li></ul>"
  },
  {
    "id": "it3120_old_263",
    "chapter": 9,
    "topic": "Tự luận · Ánh xạ biểu đồ lớp sang RDBMS & lớp CRUD",
    "source": "Đề CK 20221 · Đề Lẻ · Tự luận Câu 2 · Đề CK 20221 · Đề Chẵn · Tự luận Câu 2",
    "type": "essay",
    "q": "Hãy thực hiện ánh xạ mô hình cấu trúc như trong biểu đồ lớp sang RDBMS và thiết kế các lớp quản lý dữ liệu với tập thao tác CRUD cho tất cả các lớp. Được bổ xung và hiệu chỉnh biểu đồ nếu thực sự cần thiết.",
    "visual": {
      "kind": "html",
      "caption": "Biểu đồ lớp gốc (Đề CK 20221 trang 4)",
      "html": "<div class=\"th-note\"><b>Các lớp &amp; thuộc tính (Đề Lẻ):</b> <code>A(-pa: int)</code>; <code>B(-pb: string)</code>; <code>C(-pc: string)</code>; <code>D(-pd: string)</code>; <code>E(-pe: int)</code>.<br><b>Liên kết:</b> <code>B</code> kế thừa <code>A</code>; <code>C</code> ◆ (1) ── (0..*) <code>B</code> (Composition phía C); <code>C</code> (0..*) ── (0..*) <code>D</code> có lớp liên kết <code>E</code>.<br><i>(Lưu ý: Đề Chẵn trang 8 hoán đổi vị trí lớp <code>C</code>/<code>D</code> và đổi kiểu thuộc tính <code>-pb: int</code>.)</i></div>"
    },
    "hint": "Thêm PK cho mọi bảng; xử lý kế thừa A←B (bảng con tham chiếu PK bảng cha), Composition C◆—B (FK + ON DELETE CASCADE), N-N C—D thông qua bảng liên kết E.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>Ánh xạ sang lược đồ quan hệ (RDBMS):</b><ul><li><code>A(<span style=\"text-decoration:underline\">idA</span> PK, pa)</code></li><li><code>B(<span style=\"text-decoration:underline\">idB</span> PK/FK→A.idA, pb, <i>idC</i> FK→C.idC NOT NULL ON DELETE CASCADE)</code> (kế thừa theo chiến lược Class Table Inheritance và Composition 1–0..* từ <code>C</code>).</li><li><code>C(<span style=\"text-decoration:underline\">idC</span> PK, pc)</code></li><li><code>D(<span style=\"text-decoration:underline\">idD</span> PK, pd)</code></li><li><code>E(<span style=\"text-decoration:underline\">idC, idD</span> PK/FK→C, D, pe)</code> (chuyển đổi lớp liên kết giữa quan hệ N-N <code>C–D</code>; có thể thêm surrogate key <code>idE</code> nếu cần).</li></ul></li><li><b>Các lớp quản lý dữ liệu (DAO/Repository với CRUD):</b> Thiết kế các lớp <code>ADAO</code>, <code>BDAO</code>, <code>CDAO</code>, <code>DDAO</code>, <code>EDAO</code> (có thể khai báo interface chung <code>ICRUD&lt;T, K&gt;</code>) gồm 4 thao tác cơ bản: <code>create(entity)</code>, <code>read(id) / findAll()</code>, <code>update(entity)</code>, <code>delete(id)</code>. Riêng <code>BDAO</code> cần thao tác giao dịch (transaction) đồng thời trên bảng <code>A</code> và <code>B</code>.</li></ul>"
  },
  {
    "id": "it3120_old_264",
    "chapter": 4,
    "topic": "Tự luận · Quy trình khám chữa bệnh (Activity & Use Case)",
    "source": "Đề CK 20222 · Bài tự luận 1",
    "type": "essay",
    "q": "Quy trình khám chữa bệnh đơn giản tại một bệnh viện được mô tả như sau:<br><br><b>Bước 1. Bệnh nhân đến quầy tiếp tân.</b><br>Nhân viên tiếp tân hỏi thông tin bệnh nhân, tạo bệnh án cho bệnh nhân, thu tiền khám bệnh, đặt lịch khám bệnh cho bệnh nhân với bác sĩ khám và thông báo cho bệnh nhân số thứ tự và thời gian khám dự kiến.<br><br><b>Bước 2. Bệnh nhân đến phòng bác sĩ khám.</b><br>Bệnh nhân chờ gặp bác sĩ theo số thứ tự và lịch khám. Bác sĩ tiến hành khám sơ bộ cho bệnh nhân, chỉ định các xét nghiệm cần thiết, cập nhật thông tin khám vào bệnh án, sau đó hướng dẫn bệnh nhân đi đăng ký và tiến hành xét nghiệm.<br><br><b>Bước 3. Bệnh nhân đăng ký xét nghiệm</b><br>Bệnh nhân ra quầy đăng ký xét nghiệm, tiến hành đăng ký các xét nghiệm cần thiết theo chỉ định của bác sĩ, thanh toán chi phí xét nghiệm. Nhân viên điều phối xét nghiệm đặt lịch xét nghiệm và hướng dẫn bệnh nhân đi xét nghiệm.<br><br><b>Bước 4. Bệnh nhân đi xét nghiệm.</b><br>Bệnh nhân tới phòng xét nghiệm theo lịch xét nghiệm. Nhân viên tiếp tân đối chiếu hồ sơ bệnh án, tiến hành xét nghiệm theo chỉ định, sau đó cập nhật kết quả xét nghiệm vào bệnh án.<br><br><b>Bước 5. Bệnh nhân quay lại phòng bác sĩ khám.</b><br>Sau khi đã thực hiện các xét nghiệm, bệnh nhân quay lại phòng bác sĩ khám. Bác sĩ khám tra cứu kết quả xét nghiệm, tiến hành chẩn đoán bệnh, tư vấn cho bệnh nhân về phương pháp điều trị và cấp đơn thuốc cho bệnh nhân. Bác sĩ cập nhật thông tin chẩn đoán, phác đồ điều trị, và đơn thuốc vào bệnh án.<br><br><b>Bước 6. Bệnh nhân đến quầy thuốc.</b><br>Bệnh nhân đến quầy thuốc đề nghị mua thuốc. Nhân viên quầy thuốc đối chiếu đơn thuốc của bệnh nhân trong bệnh án để cấp thuốc cho bệnh nhân. Bệnh nhân thanh toán hóa đơn thuốc với nhân viên quầy thuốc.<br><br><b>Yêu cầu</b><br>1. Hãy vẽ biểu đồ hoạt động biểu diễn cho quy trình nghiệp vụ nói trên.<br>2. Hãy vẽ biểu đồ ca sử dụng cho một hệ thống thông tin bệnh viện hỗ trợ cho quy trình nghiệp vụ nói trên (tập trung vào các ca sử dụng được dùng trong quy trình).",
    "hint": "Dùng 5–6 swimlane tương ứng các vai trò (Bệnh nhân, Tiếp tân, Bác sĩ, Điều phối xét nghiệm, Phòng xét nghiệm, Quầy thuốc) cho Activity Diagram.",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>1. Biểu đồ hoạt động (Activity Diagram):</b> Chia 6 làn (swimlane): <i>Bệnh nhân</i>, <i>Nhân viên tiếp tân</i>, <i>Bác sĩ khám</i>, <i>NV điều phối xét nghiệm</i>, <i>NV phòng xét nghiệm</i>, <i>NV quầy thuốc</i>. Nối tuần tự theo đúng 6 bước từ B1 (tạo bệnh án, thu tiền, đặt lịch) → B2 (khám sơ bộ, chỉ định XN) → B3 (đăng ký XN, thanh toán, đặt lịch XN) → B4 (thực hiện XN, cập nhật kết quả) → B5 (tra cứu KQ, chẩn đoán, cấp đơn thuốc) → B6 (đối chiếu đơn, cấp thuốc, thanh toán).</li><li><b>2. Biểu đồ ca sử dụng (Use Case Diagram):</b> Các tác nhân trực tiếp dùng phần mềm: <i>NV tiếp tân</i> (Quản lý tiếp đón &amp; tạo bệnh án, Thu phí khám, Đặt lịch khám), <i>Bác sĩ</i> (Khám bệnh, Chỉ định xét nghiệm, Tra cứu kết quả XN, Kê đơn thuốc), <i>NV điều phối XN</i> (Đăng ký &amp; đặt lịch XN, Thu phí XN), <i>NV phòng XN</i> (Cập nhật kết quả XN), <i>NV quầy thuốc</i> (Cấp thuốc theo đơn &amp; thu tiền thuốc). Các UC dùng chung có thể tách bằng <code>&lt;&lt;include&gt;&gt;</code> (ví dụ: Xem/Cập nhật bệnh án, Thanh toán hóa đơn).</li></ul>"
  },
  {
    "id": "it3120_old_265",
    "chapter": 6,
    "topic": "Tự luận · Ca sử dụng Khám bệnh (Class & Sequence)",
    "source": "Đề CK 20222 · Bài tự luận 2",
    "type": "essay",
    "q": "Ca sử dụng <b>Khám bệnh</b> của một bệnh viện được đặc tả với các luồng sự kiện sau<br><br><b>Luồng chính.</b><br>1. Bác sĩ chọn chức năng Khám bệnh<br>2. Hệ thống hiển thị form Danh sách đăng ký khám với danh sách bệnh nhân đã đăng ký khám. Mỗi bệnh nhân có số thứ tự, tên, năm sinh.<br>3. Bác sĩ chọn bệnh nhân vào khám.<br>4. Hệ thống hiển thị form Khám bệnh với các thông tin: chẩn đoán, kết luận, chỉ định xét nghiệm, đơn thuốc, cùng với một danh sách kết quả xét nghiệm nếu có.<br>5. Bác sĩ nhập các thông tin chẩn đoán, kết luận, chỉ định xét nghiệm, đơn thuốc tùy thuộc từng tình huống (Khám sơ bộ: chẩn đoán sơ bộ, chỉ định xét nghiệm; Khám chi tiết: chẩn đoán, kết luận, đơn thuốc).<br>6. Bác sĩ đóng ca khám bệnh sau khi đã kết luận.<br><br><b>Các luồng thay thế.</b><br><i>Luồng thay thế 1.</i><br>2.1. Bác sĩ chọn xem lịch sử bệnh án<br>2.2. Hệ thống chuyển sang ca sử dụng <i>Xem bệnh án</i><br><i>Luồng thay thế 2.</i><br>4.1. Bác sĩ chọn xem kết quả xét nghiệm<br>4.2. Hệ thống chuyển sang ca sử dụng <i>Xem kết quả xét nghiệm</i><br><br><b>Yêu cầu</b><br>1. Hãy vẽ biểu đồ lớp để phân tích các lớp tham gia ca sử dụng nói trên.<br>2. Hãy vẽ biểu đồ trình tự để phân tích tương tác giữa các đối tượng tham gia ca sử dụng nói trên.",
    "hint": "Dùng mô hình phân tích BCE (Boundary, Control, Entity): 2 form giao diện, 1 lớp điều khiển Khám bệnh, và các Entity (Bệnh nhân, Đăng ký khám, Bệnh án, Chỉ định XN, Kết quả XN, Đơn thuốc).",
    "exp": "<b>Lời giải tham khảo:</b><ul><li><b>1. Biểu đồ lớp phân tích (BCE):</b><ul><li><b>Boundary:</b> <code>DanhSachDangKyKhamUI</code>, <code>KhamBenhUI</code> (và giao diện phụ tham chiếu <code>BenhAnUI</code>, <code>KetQuaXetNghiemUI</code> cho 2 luồng thay thế).</li><li><b>Control:</b> <code>KhamBenhController</code>.</li><li><b>Entity:</b> <code>BenhNhan</code>, <code>PhieuDangKyKham</code> (STT, trangThai), <code>CaKham/BenhAn</code> (chanDoan, ketLuan), <code>ChiDinhXetNghiem</code>, <code>KetQuaXetNghiem</code>, <code>DonThuoc</code>.</li></ul></li><li><b>2. Biểu đồ trình tự (Sequence Diagram):</b> Thể hiện rõ luồng chính 1→6 giữa <code>:Bác sĩ</code>, <code>:DanhSachDangKyKhamUI</code>, <code>:KhamBenhUI</code>, <code>:KhamBenhController</code> và các Entity. Dùng khung <code>opt</code> cho 2 luồng thay thế (<i>Xem bệnh án</i> tại bước 2 và <i>Xem kết quả xét nghiệm</i> tại bước 4), và khung <code>alt</code> tại bước 5 phân biệt <i>Khám sơ bộ</i> với <i>Khám chi tiết</i> trước khi đóng ca khám.</li></ul>"
  },
  {
    "id": "it3120_old_266",
    "chapter": 6,
    "topic": "Tự luận · Hệ thống gửi xe máy đại học (Use Case, Domain Class, SSD)",
    "source": "Đề CK 20232 · Phần II Tự luận · Câu 21–23",
    "type": "essay",
    "q": "Để tạo điều kiện thuận lợi tối đa, tiết kiệm công sức và đồng thời đảm bảo an ninh khi gửi xe (xe máy) BGH đại học nhận thấy cần nghiên cứu phát triển 1 hệ thống thông tin hỗ trợ vận hành việc gửi xe (gọi tắt là hệ thống). Một phần thông tin về giải pháp sơ bộ được cung cấp như sau:<br><br>Bố trí máy tính, camera và các thiết bị cần thiết khác ở các cổng vào-ra khu vực để xe máy để hỗ trợ định danh người gửi và nhập biển số phương tiện, và hệ thống thanh chắn để kiểm soát vào ra. Cổng vào-ra có nhiều làn, để tối ưu phân luồng phương tiện vào-ra khi hoạt động mỗi làn được thiết lập đảm nhận 1 chức năng chuyên dụng, trong đó làn nhận để tiếp nhận xe vào gửi và làn trả để trả xe. Chức năng nhận-trả của mỗi làn được thiết lập trong hệ thống và có thể thay đổi, mỗi làn vật lý đều có thể đảm nhận chức năng nhận hoặc trả theo cấu hình trên hệ thống. Người gửi có thể sử dụng thẻ cá nhân hoặc thẻ 1 lượt để ghi nhận khi đi vào và đi ra. Các thẻ cá nhân và thẻ 1 lượt đều là các thẻ từ và được sử dụng để thay thế vé giấy.<br><br>Để gửi xe người gửi cần đi vào làn nhận và dừng xe trước thanh chắn ở 1 cự ly an toàn. Khi phát hiện thấy có xe đi vào làn nhận và dừng lại ở vị trí làm thủ tục gửi xe hệ thống tự động bắt đầu 1 phiên gửi xe mới. Sau đó hệ thống chụp hình ảnh gửi xe, chụp ảnh biển số xe rồi sau đó nhận diện biển số xe, các hình ảnh và kết quả nhận diện được hiển thị trên màn hình. Nếu người gửi có thẻ cá nhân thì có thể tự quẹt thẻ, hệ thống sẽ đọc các thông tin trong thẻ và sử dụng để điền dữ liệu về người gửi. Đối với trường hợp sử dụng thẻ cá nhân thì việc tính phí được thực hiện qua 1 hệ thống quản lý tài chính của Đại Học, đó là 1 hệ thống ngoại có tương tác với hệ thống vận hành gửi xe, trong trường hợp này hệ thống phải gửi 1 yêu cầu tính phí tới Hệ thống quản lý tài chính. Nếu hệ thống quản lý tài chính xác nhận cá nhân đủ điều kiện thì xe được tiếp nhận, nếu ngược lại thì nhân viên bảo vệ có thể đề nghị người gửi chuyển sang sử dụng thẻ 1 lượt. Trong trường hợp không có thẻ cá nhân hoặc không được xác nhận thanh toán bằng thẻ cá nhân thì người gửi xe được cấp thẻ 1 lượt. Trong trường hợp này nhân viên bảo vệ sẽ sử dụng thiết bị để nạp các thông tin gửi xe vào 1 thẻ tạm, người gửi xe được xác định là khách, không cần xuất trình giấy tờ tùy thân. Sau khi kiểm tra các thông tin, nhân viên xác nhận nhận xe, hệ thống gửi thông tin về Hệ thống dữ liệu của Đại học để lưu trữ và đảm bảo an toàn. Sau khi nhận được xác nhận thành công từ phía Hệ thống dữ liệu, hệ thống thực hiện mở thanh chắn để xe đi vào. Sau khi xe đi qua thanh chắn và trạng thái an toàn được xác nhận, hệ thống đóng thanh chắn và kết thúc lượt gửi xe.<br><br>Để lấy xe thông thường người lấy xe cần đi vào làn trả và dừng xe phía trước thanh chắn ở 1 cự ly an toàn. Khi nhận thấy có xe đi vào làn trả và dừng ở vị trí làm thủ tục trả xe hệ thống tự động bắt đầu 1 lượt trả xe mới. Sau đó hệ thống chụp ảnh và nhận diện biển số xe, rồi đưa các hình ảnh và kết quả nhận diện lên màn hình. Người lấy xe quẹt thẻ đã sử dụng để gửi xe, hệ thống đọc các thông tin và hiển thị lên màn hình, sau đó hệ thống sử dụng dữ liệu từ thẻ gửi xe để gửi yêu cầu tra cứu thông tin đến Hệ thống dữ liệu. Dữ liệu nhận về được đối chiếu với dữ liệu thực tế, nếu trùng khớp thì hệ thống hiển thị thông báo ghi nhận thông tin hợp lệ. Đối với trường hợp sử dụng thẻ 1 lần thì nhân viên bảo vệ yêu cầu người gửi thanh toán khoản phí gửi xe bằng tiền mặt. Sau đó nhân viên xác nhận trả xe, rồi hệ thống gửi dữ liệu về Hệ thống dữ liệu để lưu trữ, sau khi được xác nhận lưu thành công hệ thống mở thanh chắn để người gửi lấy xe. Sau khi phương tiện đã đi qua thanh chắn, và đã xác nhận được trạng thái an toàn, hệ thống đóng thanh chắn và kết thúc phiên trả xe.<br><br>Trong trường hợp người gửi làm mất vé gửi xe thì có thể xuất trình các giấy tờ tùy thân và đăng ký xe để lập biên bản lấy xe. Nhân viên bảo vệ cung cấp cho người gửi mẫu biên bản giấy để điền các thông tin. Sau khi kiểm tra các thông tin hợp lệ nhân viên bảo vệ tạo 1 phiên trả xe thủ công, nhập biển số xe và gửi yêu cầu đến Máy chủ dữ liệu để tra cứu thông tin xe gửi. Sau đó đối chiếu dữ liệu nhận được và dữ liệu thực tế nếu xác nhận được thông tin hợp lệ thì nhân viên bảo vệ xác nhận trả phương tiện cho người gửi. Hệ thống gửi hình ảnh trả xe về Trung tâm dữ liệu để lưu trữ.<br><br>Bên cạnh việc nâng cao hiệu quả trông giữ xe, dữ liệu về việc gửi xe cũng có thể được phân tích để nắm bắt thực trạng người ra-vào trường, trạng thái đến trường của sinh viên, giảng viên, v.v.., hỗ trợ ban quản lý trích xuất báo cáo, thống kê.<br><br><b>Câu 21.</b> Hãy xác định các ca sử dụng và đặc tả khái quát các ca sử dụng với các mục sau: Tên ca sử dụng, Danh sách cổ đông và mối quan tâm, Mô tả ngắn gọn và khái quát. Sau đó hãy vẽ 1 biểu đồ ca sử dụng tổng quan.<br><b>Câu 22.</b> Vẽ sơ đồ lớp lĩnh vực biểu diễn mô hình lĩnh vực của hệ thống.<br><b>Câu 23.</b> Vẽ SSD cho kịch bản thường khi gửi xe và lấy xe.",
    "hint": "Theo lời giải gốc Đề CK 20232: gom thành đúng 4 Use Case cốt lõi (Thiết lập chức năng làn xe, Nhận xe vào, Trả xe ra, Phân tích dữ liệu) — tránh xé nhỏ thành các thao tác vụn.",
    "exp": "<b>Lời giải tham chiếu gốc (Đề CK 20232):</b><ul><li><b>Câu 21 – 4 Ca sử dụng cốt lõi:</b><ol><li><b>Thiết lập chức năng làn xe:</b> Cổ đông: Nhân viên bảo vệ, Người gửi xe. NV bảo vệ chọn làn xe và thiết lập chế độ nhận/trả tùy lưu lượng.</li><li><b>Nhận xe vào:</b> Cổ đông: Người gửi xe, NV bảo vệ, Hệ thống QL tài chính, Hệ thống dữ liệu. Hệ thống chụp ảnh/nhận diện biển số, đọc thẻ (hoặc nạp thẻ 1 lượt), gọi HT Tài chính (nếu thẻ cá nhân), lưu HT Dữ liệu và điều khiển thanh chắn.</li><li><b>Trả xe ra:</b> Cổ đông: Người gửi xe, NV bảo vệ, Hệ thống dữ liệu. Chụp ảnh/nhận diện biển số, quẹt thẻ, tra cứu đối chiếu HT Dữ liệu, thu tiền mặt (nếu thẻ 1 lượt), lưu phiên trả xe &amp; điều khiển thanh chắn (bao gồm luồng thay thế mất vé lập biên bản thủ công).</li><li><b>Phân tích dữ liệu:</b> Cổ đông: Ban quản lý. Tổng hợp số liệu và trích xuất báo cáo, thống kê lưu lượng người ra vào.</li></ol></li><li><b>Câu 22 – Sơ đồ lớp lĩnh vực:</b> Các lớp chính gồm <code>LanXe</code> (maLan, chucNang), <code>PhienGuiXe</code> / <code>LuotGui</code> (thoiGianVao, thoiGianRa, anhVao, anhRa, bienSoNhanDien), <code>TheTu</code> kế thừa bởi <code>TheCaNhan</code> và <code>TheMotLuot</code>, <code>PhuongTien</code> (bienSo), <code>NguoiGui</code>, <code>BienBanMatVe</code> (gắn khi mất vé), <code>GiaoDichPhi</code>.</li><li><b>Câu 23 – SSD (hộp đen <code>:Hệ thống</code>):</b><ul><li><i>Gửi xe:</i> <code>:Người gửi</code> / <code>:NV bảo vệ</code> / <code>:Hệ thống</code> ↔ <code>:HT Tài chính</code> ↔ <code>:HT Dữ liệu</code>: phát hiện xe → chụp &amp; nhận diện biển số → <code>alt [thẻ cá nhân]</code> quẹt thẻ &amp; gửi yêu cầu tính phí tới HT Tài chính; <code>[thẻ 1 lượt]</code> nạp thẻ tạm → NV xác nhận nhận xe → lưu HT Dữ liệu → mở/đóng thanh chắn.</li><li><i>Lấy xe thường:</i> phát hiện xe → chụp &amp; nhận diện biển số → quẹt thẻ → tra cứu HT Dữ liệu &amp; hiển thị đối chiếu → thu tiền mặt (nếu thẻ 1 lượt) → NV xác nhận trả xe → lưu HT Dữ liệu → mở/đóng thanh chắn.</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_267",
    "chapter": 6,
    "topic": "Tự luận · Hệ thống đặt phòng khách sạn (Use Case, Domain Class, SSD)",
    "source": "Đề CK 20241 · Phần II Tự luận",
    "type": "essay",
    "q": "Hệ thống đặt phòng khách sạn được xây dựng nhằm kết nối các khách sạn, nhà nghỉ, nhà trọ, các cơ sở kinh doanh dịch vụ lưu trú với du khách, hỗ trợ du khách tìm nơi lưu trú phù hợp. Để tìm phòng trước tiên du khách mô tả phòng cần tìm bằng cách điền biểu mẫu tìm phòng, cung cấp các thông tin cơ bản như khu vực, số người, thời điểm nhận phòng, thời điểm trả phòng. Dựa trên các thông tin được cung cấp hệ thống sẽ phản hồi 1 danh sách các cơ sở có khả năng đáp ứng nhu cầu cùng với nội dung giới thiệu ngắn gọn và báo giá dịch vụ.<br><br>Sau đó du khách có thể lựa chọn khách sạn, nhà nghỉ, v.v.. để xem các phương án chi tiết hơn được cung cấp bởi cơ sở đó rồi cung cấp các thông tin định danh và thông tin liên lạc, và lựa chọn phòng phù hợp nhất để tạo yêu cầu đặt phòng.<br><br>Để hoàn thành đặt phòng và đảm bảo phòng sẽ được giữ cho du khách thì du khách cần thanh toán trước 1 khoản tiền cọc theo yêu cầu của phía cung cấp dịch vụ.<br><br>Sau khi thanh toán hệ thống gửi phiếu xác nhận cho khách hàng với đầy đủ các nội dung giao dịch. Du khách sử dụng phiếu xác nhận này để nhận phòng và trả phòng thực tế.<br><br><b>Bài tập tự luận</b><br>Trong phạm vi thông tin đã có được, hãy thực hiện các công việc sau:<br>1. Xác định các ca sử dụng của hệ thống. Đối với mỗi ca sử dụng hãy: Đặt tên và mô tả ngắn gọn mục đích của ca sử dụng trong giới hạn 1-2 câu văn.<br>2. Vẽ sơ đồ lớp biểu diễn mô hình lĩnh vực.<br>3. Vẽ các sơ đồ tuần tự mức hệ thống cho các kịch bản chính của các ca sử dụng.",
    "hint": "Theo đáp án gốc CK 20241: xác định 4 ca sử dụng vừa tầm (Lựa chọn phòng, Đặt phòng, Nhận phòng, Trả phòng) — tránh tách quá vụn 6–8 ca sử dụng.",
    "exp": "<b>Lời giải tham chiếu gốc (Đề CK 20241):</b><ul><li><b>1. Các ca sử dụng (4 UC):</b><ul><li><b>Lựa chọn phòng:</b> Du khách mô tả phòng cần tìm, hệ thống trả về các cơ sở lưu trú có khả năng cung cấp phòng phù hợp kèm giới thiệu và báo giá.</li><li><b>Đặt phòng:</b> Du khách chọn cơ sở/phòng, cung cấp thông tin định danh &amp; liên lạc, thanh toán tiền cọc để giữ phòng và nhận phiếu xác nhận.</li><li><b>Nhận phòng:</b> Du khách nhận phòng tại cơ sở lưu trú đã đặt trước (tác nhân có thể gồm lễ tân; chưa chi tiết trong đề).</li><li><b>Trả phòng:</b> Du khách trả phòng tại cơ sở lưu trú (tác nhân có thể gồm lễ tân; chưa chi tiết trong đề).</li></ul></li><li><b>2. Sơ đồ lớp mô hình lĩnh vực:</b> Các lớp cốt lõi: <code>DuKhach</code> (hoTen, dinhDanh, lienLac), <code>CoSoLuuTru</code> (ten, khuVuc, gioiThieu), <code>Phong</code> / <code>LoaiPhong</code> (gia, sucChua), <code>YeuCauDatPhong</code> / <code>DatPhong</code> (ngayNhan, ngayTra, trangThai), <code>ThanhToanCoc</code> (soTien, thoiGian), <code>PhieuXacNhan</code> (maPhieu, noiDung). Quan hệ: <code>CoSoLuuTru</code> 1–* <code>Phong</code>; <code>DuKhach</code> 1–* <code>DatPhong</code>; <code>DatPhong</code> *–1..* <code>Phong</code>; <code>DatPhong</code> 1–1 <code>PhieuXacNhan</code>.</li><li><b>3. SSD cho từng ca sử dụng:</b><ul><li><i>Lựa chọn phòng:</i> <code>:Du Khách</code> gửi <code>timPhong(khuVuc, soNguoi, ngayNhan, ngayTra)</code> → <code>:Hệ Thống</code> trả danh sách cơ sở &amp; báo giá → <code>:Du Khách</code> xem chi tiết cơ sở → trả về các phương án phòng chi tiết.</li><li><i>Đặt phòng:</i> <code>:Du Khách</code> gửi thông tin định danh &amp; chọn phòng → tạo yêu cầu đặt phòng &amp; yêu cầu cọc → thanh toán tiền cọc (qua cổng thanh toán nếu tách actor) → hệ thống trả <code>PhieuXacNhan</code>.</li><li><i>Nhận phòng / Trả phòng:</i> Xuất trình phiếu xác nhận → kiểm tra hợp lệ → cập nhật trạng thái nhận/trả phòng (sơ đồ khung cập nhật khi khảo sát thêm nghiệp vụ lễ tân).</li></ul></li></ul>"
  },
  {
    "id": "it3120_old_268",
    "chapter": 6,
    "topic": "Tự luận · SSD báo cáo đề tài ĐATN",
    "source": "Đề CK 20242 · Kíp 3 · Q22",
    "type": "essay",
    "q": "Trong quá trình phát triển hệ thống quản lý đào tạo, ban quản lý cấp cao đã đưa ra luồng công việc để giảng viên thực hiện báo cáo các cấp trên về đề tài đồ án tốt nghiệp (ĐATN) đã giao cho sinh viên như sau:<br>1. Giảng viên mở danh sách ĐATN.<br>2. Hệ thống hiển thị danh sách sinh viên đã phân công, cùng với các mục thông tin về ĐATN.<br>3. Giảng viên nhập tên đề tài của sinh viên.<br>4. Giảng viên nhập mô tả ngắn gọn đề tài của sinh viên.<br>5a. Giảng viên chọn lĩnh vực đề tài của sinh viên từ danh mục lĩnh vực.<br>5b. Trong trường hợp lĩnh vực chuyên môn của đề tài chưa có trong danh mục thì giảng viên thêm lĩnh vực mới vào danh mục.<br>6. Giảng viên tải tệp phiếu giao nhiệm vụ ĐATN lên hệ thống, định dạng pdf.<br><br>Trong giới hạn các thông tin được cung cấp, em hãy mô hình hóa hoạt động báo cáo về đề tài ĐATN của giảng viên bằng 1 sơ đồ tuần tự mức hệ thống.",
    "hint": "Dùng đúng 2 lifeline (:Giảng Viên và :Hệ Thống) và khung alt cho nhánh 5a/5b.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem (Đề CK 20242 · Kíp 3 · Q22):</b><ul><li><b>Các thông điệp chính giữa <code>:Giảng Viên</code> và <code>:Hệ Thống</code>:</b><ol><li><code>moDanhSachDATN()</code> → trả về danh sách sinh viên phân công &amp; thông tin ĐATN (<b>0.5đ</b>).</li><li><code>nhapTenDeTai(ten)</code> (<b>0.25đ</b>).</li><li><code>nhapMoTaDeTai(moTa)</code> (<b>0.25đ</b>).</li><li>Khung <code>alt</code>: <code>[lĩnh vực đã có]</code> <code>chonLinhVuc(maLinhVuc)</code> (<b>0.25đ</b>); <code>[chưa có trong danh mục]</code> <code>themLinhVucMoi(tenLinhVuc)</code> &amp; chọn lĩnh vực (<b>0.5đ</b>).</li><li><code>taiLenPhieuGiaoNhiemVu(filePdf)</code> → phản hồi xác nhận lưu (<b>0.25đ</b>).</li></ol></li><li><i>Lưu ý:</i> Trừ tối đa 0.5đ nếu sai cú pháp UML (quên dấu <code>:</code> trước tên đối tượng, sai nét đứt thông điệp trả về).</li></ul>"
  },
  {
    "id": "it3120_old_269",
    "chapter": 7,
    "topic": "Tự luận · Sơ đồ triển khai hệ thống Web tích hợp dịch vụ AI",
    "source": "Đề CK 20242 · Kíp 3 · Q23",
    "type": "essay",
    "q": "Bài toán được đặt ra đối với việc tiếp tục phát triển hệ thống quản lý đào tạo là giản lược các công việc trùng lặp trong luồng công việc của giảng viên. Trong bối cảnh công nghệ trí tuệ nhân tạo đã đạt được những thành tựu đáng ghi nhận và mở ra nhiều tiềm năng ứng dụng mới như hiện nay. Một trong những ý tưởng được đưa ra là sử dụng trí tuệ nhân tạo (TTNT) để trích rút các mục thông tin từ Phiếu giao nhiệm vụ ĐATN và trả về các mô tả cho hệ thống quản lý đào tạo. Như vậy giảng viên sẽ chỉ cần tải phiếu giao nhiệm vụ lên hệ thống, rồi sau đó với sự trợ giúp của TTNT Hệ thống quản lý đào tạo sẽ trích rút các thông tin cần thiết đáp ứng nhu cầu thông tin của các cấp trên.<br><br>Tổ công tác phát triển hệ thống lên kế hoạch phát triển hệ thống quản lý đào tạo như 1 hệ thống Web, cung cấp giao diện Web để giảng viên tiện sử dụng trên máy tính. Các xử lý nghiệp vụ quản lý đào tạo được triển khai như 1 dịch vụ Web trên 1 máy chủ được gọi là máy chủ nghiệp vụ. Dữ liệu phục vụ các hoạt động quản lý đào tạo được lưu trong cơ sở dữ liệu quản lý đào tạo, được quản lý bằng PostgreSql triển khai trên 1 máy chủ chuyên dụng được gọi là máy chủ dữ liệu. Máy chủ dữ liệu được kết nối với máy chủ nghiệp vụ trong 1 mạng nội bộ bằng giao thức TCP/IP. Các dịch vụ TTNT được triển khai trên 1 hệ thống máy chủ riêng và tương tác với máy chủ nghiệp vụ bằng giao thức HTTP. Giảng viên sử dụng trình duyệt để truy cập hệ thống quản lý đào tạo bằng giao thức HTTPS.<br><br>Trong giới hạn thông tin được cung cấp em hãy biểu diễn ý tưởng triển khai hệ thống quản lý đào tạo bằng 1 sơ đồ triển khai.",
    "hint": "Vẽ 4 node 3D (Máy tính giảng viên, Máy chủ nghiệp vụ, Máy chủ dữ liệu, Máy chủ TTNT) kèm đúng artifact/execution environment và nhãn giao thức.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem (Đề CK 20242 · Kíp 3 · Q23):</b><ul><li><b>Node 1 – <code>Máy tính giảng viên</code>:</b> Execution environment <code>Trình duyệt Web</code> chứa <code>Giao diện Web QLĐT</code> (<b>0.5đ</b>).</li><li><b>Node 2 – <code>Máy chủ nghiệp vụ</code>:</b> Triển khai <code>Dịch vụ Web xử lý nghiệp vụ QLĐT</code>.</li><li><b>Node 3 – <code>Máy chủ dữ liệu</code>:</b> Execution environment <code>PostgreSQL</code> chứa artifact <code>CSDL QLĐT</code> (<b>0.5đ</b>).</li><li><b>Node 4 – <code>Hệ thống máy chủ TTNT</code>:</b> Triển khai <code>Dịch vụ TTNT (trích rút PGNV)</code> (<b>0.5đ</b>).</li><li><b>Đường nối &amp; giao thức (0.5đ):</b> Máy tính giảng viên — <code>&lt;&lt;HTTPS&gt;&gt;</code> — Máy chủ nghiệp vụ; Máy chủ nghiệp vụ — <code>&lt;&lt;TCP/IP&gt;&gt;</code> (mạng nội bộ) — Máy chủ dữ liệu; Máy chủ nghiệp vụ — <code>&lt;&lt;HTTP&gt;&gt;</code> — Máy chủ TTNT.</li></ul>"
  },
  {
    "id": "it3120_old_270",
    "chapter": 5,
    "topic": "Tự luận · Sơ đồ lớp mô hình lĩnh vực (Ngân hàng câu hỏi & Bài kiểm tra)",
    "source": "Đề CK 20242 · Kíp 4 · Q22",
    "type": "essay",
    "q": "Trong quá trình khảo sát về vấn đề hỗ trợ giảng dạy, nhóm thực hiện dự án đã ghi nhận những thông tin như sau về việc chuẩn bị bài kiểm tra.<br><br>Mỗi bài kiểm tra bao gồm nhiều trang bài tập, và tiếp đến mỗi trang bài tập bao gồm nhiều câu hỏi kiểm tra. Khi giảng viên tạo bài kiểm tra và thêm câu hỏi, câu hỏi kiểm tra được sao chép từ câu hỏi gốc trong ngân hàng câu hỏi. Việc sao chép câu hỏi là cần thiết để có thể thay đổi câu hỏi trong ngân hàng mà không làm thay đổi nội dung bài kiểm tra đã có.<br><br>Bên cạnh đó trong hệ thống có nhiều sinh viên đang học nhiều lớp học khác nhau, vì vậy để tránh nhầm lẫn, chỉ những sinh viên được cấp quyền làm bài mới có thể mở xem bài kiểm tra.<br><br>Để hỗ trợ nhiều các kiểm tra đa dạng, hệ thống hỗ trợ các dạng câu hỏi cơ bản sau: Câu hỏi chọn đáp án đúng, câu hỏi điền nội dung ngắn, và câu hỏi dạng kéo-thả trên hình vẽ. Các câu hỏi đều có thuộc tính điểm để ghi điểm nhận điểm tối đa cho câu trả lời.<br><br>Để định danh sinh viên làm bài kiểm tra, các thuộc tính sau là bắt buộc đối với hồ sơ sinh viên: Họ và tên, mã số sinh viên, và email. Bên cạnh đó đối với ngân hàng câu hỏi, hệ thống cũng cần phải ghi nhận thông tin giảng viên đã tạo câu hỏi.<br><br>Trong giới hạn các thông tin đã được cung cấp, em hãy biểu diễn mô hình lĩnh vực bằng 1 sơ đồ lớp?",
    "hint": "Tách rõ Câu hỏi gốc trong Ngân hàng câu hỏi với Câu hỏi kiểm tra (bản sao trong Trang bài tập) bằng liên kết sao chép độc lập.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem (Đề CK 20242 · Kíp 4 · Q22):</b><ul><li><b>Cấu trúc bài kiểm tra (0.5đ):</b> <code>Bài Kiểm Tra</code> ◆— <code>1..*</code> <code>Trang Bài Tập</code> ◆— <code>1..*</code> <code>Câu Hỏi Kiểm Tra</code> (Composition).</li><li><b>Ngân hàng câu hỏi &amp; Giảng viên (0.5đ):</b> <code>Ngân Hàng Câu Hỏi</code> ◇—/◆— <code>0..*</code> <code>Câu Hỏi</code>; liên kết <code>Giảng Viên</code> 1 — <i>tạo</i> — 0..* <code>Câu Hỏi</code>.</li><li><b>Quan hệ sao chép (0.25đ):</b> Liên kết/phụ thuộc <i>sao chép từ</i> giữa <code>Câu Hỏi Kiểm Tra</code> và <code>Câu Hỏi</code> gốc (để sửa câu hỏi gốc không làm đổi bài kiểm tra cũ).</li><li><b>Kế thừa các dạng câu hỏi (0.5đ):</b> Lớp cha <code>Câu Hỏi</code> (thuộc tính <code>điểm tối đa</code>) có 3 lớp con: <code>Câu Hỏi Chọn Đáp Án Đúng</code>, <code>Câu Hỏi Điền Nội Dung Ngắn</code>, <code>Câu Hỏi Kéo-Thả Trên Hình Vẽ</code>.</li><li><b>Sinh viên &amp; cấp phép làm bài (0.25đ):</b> <code>Sinh Viên(họ tên, MSSV, email)</code> liên kết * — <i>được cấp quyền làm</i> — * <code>Bài Kiểm Tra</code>.</li></ul>"
  },
  {
    "id": "it3120_old_271",
    "chapter": 6,
    "topic": "Tự luận · Sơ đồ tuần tự theo mô hình MVC (Lưu câu trả lời)",
    "source": "Đề CK 20242 · Kíp 4 · Q23",
    "type": "essay",
    "q": "MVC là một mẫu kiến trúc được sử dụng phổ biến để xây dựng hệ thống với giao diện đồ họa. Bài toán được đặt ra là thiết kế tương tác cho hoạt động làm bài kiểm tra. Sử dụng luồng thông điệp theo quy luật như sau: Tác nhân thao tác trên khung nhìn giao diện, thông điệp được tạo ra từ giao diện được gửi đến đối tượng điều khiển. Khi tiếp nhận thông điệp, đối tượng điều khiển sinh ra thông điệp tương ứng gửi đến đối tượng lĩnh vực ứng dụng. Đối tượng lĩnh vực ứng dụng thực hiện xử lý, sau khi hoàn thành sẽ gửi thông điệp đến đối tượng điều khiển. Đối tượng điều khiển sau đó tiếp tục gửi thông điệp tương ứng đến khung nhìn giao diện để cập nhật.<br><br>Nhóm phát triển dự án đã xác định các thành phần như sau: QuestionView - Khung nhìn câu hỏi kiểm tra, NavigationView - Sơ đồ bài kiểm tra, QuizController - Điều khiển bài kiểm tra, Question - Câu hỏi, DB - Cơ sở dữ liệu.<br><br>Trong giới hạn thông tin được cung cấp em hãy vẽ 1 sơ đồ tuần tự biểu diễn tương tác theo mô hình MVC, biểu diễn hoạt động: Sinh Viên gửi câu trả lời cho câu hỏi, hệ thống lưu câu trả lời vào cơ sở dữ liệu và cập nhật trạng thái đã lưu câu hỏi trên sơ đồ bài kiểm tra.",
    "hint": "Đặt 6 lifeline đúng thứ tự: :Sinh Viên → :QuestionView → :QuizController → :Question → :DB, và :NavigationView.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem (Đề CK 20242 · Kíp 4 · Q23):</b><ul><li><b>Bước 1 (0.5đ):</b> <code>:Sinh Viên</code> gửi <code>gửi câu trả lời</code> tới <code>:QuestionView</code> → <code>:QuestionView</code> gửi thông điệp <code>saveAnswer(answer)</code> tới <code>:QuizController</code>.</li><li><b>Bước 2 (0.5đ):</b> <code>:QuizController</code> gửi thông điệp cập nhật/lưu tới thực thể <code>:Question</code>.</li><li><b>Bước 3 (0.5đ):</b> <code>:Question</code> gửi truy vấn <code>INSERT/UPDATE</code> tới <code>:DB</code> → <code>:DB</code> trả kết quả thành công (mũi tên nét đứt) → <code>:Question</code> báo hoàn thành/trạng thái về <code>:QuizController</code>.</li><li><b>Bước 4 (0.5đ):</b> <code>:QuizController</code> gửi thông điệp <code>updateSavedStatus(questionId)</code> tới <code>:NavigationView</code> để cập nhật trạng thái đã lưu trên sơ đồ bài kiểm tra.</li></ul>"
  },
  {
    "id": "it3120_old_272",
    "chapter": 4,
    "topic": "Tự luận · Sơ đồ ca sử dụng tổng quan (Quản lý nhà chung cư)",
    "source": "Đề CK 20242 · Kíp 5 · Q22",
    "type": "essay",
    "q": "Tình huống đặt ra trong phạm vi thực hiện dự án xây dựng hệ thống quản lý nhà chung cư, sau khi khảo sát sơ bộ, nhóm đã ghi nhận được một số thông tin tổng quan. Nghiệp vụ quản lý nhà chung cư bao gồm các mảng công việc như sau: Trước tiên hệ thống cần lưu thông tin về tất cả các căn hộ trong nhà chung cư. Tuy nhiên do việc phân chia trách nhiệm quản lý chưa được làm rõ, vì vậy nhóm phát triển hệ thống tạm thời gán trách nhiệm quản lý thông tin căn hộ cho 1 tác nhân được đặt tên là Nhân Viên.<br><br>Định kỳ hàng tháng Lễ Tân của tòa nhà sẽ thu các loại phí của căn hộ 1 lượt và xuất 1 hóa đơn thanh toán, bao gồm tất cả các loại phí như phí gửi xe, phí vệ sinh, phí dịch vụ, phí bảo trì, v.v.., và cả tiền nước thu hộ cho công ty cấp nước sạch sinh hoạt. Để tính tiền sử dụng nước, hàng tháng nhân viên kỹ thuật của tòa nhà sẽ đi đọc số công tơ nước của từng căn hộ, rồi sử dụng 1 ứng dụng di động chuyên dụng để cập nhật số liệu lên hệ thống.<br><br>Bên cạnh đó hệ thống cũng hỗ trợ lễ tân trong việc quản lý gửi xe trong khu vực gửi xe của nhà chung cư, bao gồm việc xử lý các tình huống như đăng ký gửi xe và cấp thẻ gửi xe, cấp lại thẻ gửi xe bị mất, hủy thẻ gửi xe.<br><br>Trong phạm vi thông tin được cung cấp em hãy vẽ 1 sơ đồ ca sử dụng tổng quan cho hệ thống quản lý nhà chung cư?<br>!Lưu ý: Được thiết lập ca sử dụng bao gồm nhiều kịch bản.",
    "hint": "Đóng khung đường biên kèm tên hệ thống và giữ gọn đúng 3 tác nhân (Nhân Viên, Kỹ thuật Viên, Lễ Tân) cùng 4 ca sử dụng mức tổng quan.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem (Đề CK 20242 · Kíp 5 · Q22):</b><ul><li><b>Đường biên &amp; tên hệ thống (0.5đ):</b> Hình chữ nhật bao quanh tất cả các ca sử dụng mang tên <i>Hệ thống quản lý nhà chung cư</i>.</li><li><b><code>Nhân Viên</code> (0.5đ):</b> Thực hiện ca sử dụng <i>Quản lý thông tin căn hộ</i>.</li><li><b><code>Kỹ thuật Viên</code> (0.5đ):</b> Thực hiện ca sử dụng <i>Cập nhật chỉ số công tơ nước</i> (đọc số nước).</li><li><b><code>Lễ Tân</code> (0.5đ):</b> Thực hiện <i>Thu phí &amp; xuất hóa đơn</i> (có thể liên kết thêm tác nhân phụ <i>Công ty cấp nước sạch</i> nếu cần) và <i>Quản lý gửi xe</i> (bao gồm đăng ký/cấp thẻ, cấp lại thẻ mất, hủy thẻ).</li></ul>"
  },
  {
    "id": "it3120_old_273",
    "chapter": 5,
    "topic": "Tự luận · Sơ đồ lớp & ràng buộc bất biến (Mạng lưới xe buýt)",
    "source": "Đề CK 20252 · Câu 2a",
    "type": "essay",
    "q": "Trong 1 mạng lưới xe buýt như chúng ta đã biết 1 tuyến xe bao gồm nhiều điểm dừng, và 1 điểm dừng có thể thuộc nhiều tuyến xe. Để tiện cho việc tra cứu thông tin mỗi điểm dừng đều có 1 tên duy nhất. Trong giới hạn thông tin được cung cấp em hãy vẽ 1 sơ đồ lớp biểu diễn các khái niệm tuyến xe và điểm dừng, bao gồm cả ghi chú tính chất bất biến nếu có.",
    "hint": "Xác định rõ quan hệ N-N (1..* hoặc *) giữa Tuyến Xe và Điểm Dừng, thuộc tính tên trong Điểm Dừng và ràng buộc {unique}/note bất biến.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 1.5đ):</b><ul><li>Biểu diễn 2 lớp <code>Tuyến Xe</code> và <code>Điểm Dừng</code> đúng phong cách UML, căn giữa tên lớp (<b>0.5đ</b>).</li><li>Biểu diễn liên kết giữa hai lớp với cơ số ở hai đầu: <code>Tuyến Xe</code> (<code>1..*</code> hoặc <code>*</code>) — (<code>1..*</code>) <code>Điểm Dừng</code> (<b>0.5đ</b>).</li><li>Ghi nhận thuộc tính <code>tên</code> trong lớp <code>Điểm Dừng</code> (<b>0.25đ</b>).</li><li>Ghi nhận ràng buộc bất biến (ví dụ gắn note/stereotype <code>{unique}</code>: <i>&quot;Mỗi điểm dừng có một tên duy nhất&quot;</i>) (<b>0.25đ</b>).</li></ul>"
  },
  {
    "id": "it3120_old_274",
    "chapter": 6,
    "topic": "Tự luận · SSD có điều kiện bảo vệ (Đăng ký học tập)",
    "source": "Đề CK 20252 · Câu 2b",
    "type": "essay",
    "q": "Trong một dự án phát triển hệ thống quản lý đào tạo được sử dụng cho bài tập này trước khi bắt đầu học kỳ mới sinh viên cần thực hiện đăng ký học tập trên hệ thống. Nếu đủ điều kiện đăng ký học phần thì sinh viên có thể đăng ký lớp được mở cho học phần đó. Sau khi xử lý hệ thống sẽ phản hồi xác nhận đăng ký. Ở giai đoạn đầu trong tiến trình thực hiện dự án có thể coi toàn bộ hệ thống như 1 lớp và 1 thực bản của nó là 1 đối tượng cho đơn giản để tập trung hơn vào các hoạt động nghiệp vụ.<br><br>Trong giới hạn thông tin được cung cấp em hãy vẽ 1 sơ đồ tuần tự (SSD) biểu diễn thông điệp đăng ký học tập của sinh viên gửi cho hệ thống cùng với thông điệp trả về.",
    "hint": "Ghi rõ điều kiện bảo vệ [đủ điều kiện đăng ký học phần] ngay trước thông điệp gọi (hoặc dùng khung opt/alt) để không gửi thông điệp khi chưa đủ điều kiện.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 1.5đ):</b><ul><li>Biểu diễn đúng các đối tượng tham gia tương tác: tác nhân <code>:Sinh Viên</code> và hộp đen <code>:Hệ Thống</code>, bắt buộc có dấu <code>:</code> trước tên đối tượng (<b>0.5đ</b>).</li><li>Biểu diễn đúng thông điệp đăng ký lớp gồm điều kiện bảo vệ, tên thông điệp và tham số: <code>[đủ điều kiện đăng ký học phần] đăngKýLớp(mãLớp)</code> (<b>0.75đ</b>; trừ 0.25đ nếu gửi thông điệp khi chưa thỏa điều kiện bảo vệ).</li><li>Biểu diễn thông điệp trả về (mũi tên nét đứt quay lại <code>:Sinh Viên</code>): <code>xác nhận đăng ký</code> (<b>0.25đ</b>).</li></ul>"
  },
  {
    "id": "it3120_old_275",
    "chapter": 7,
    "topic": "Tự luận · Sơ đồ triển khai (Hệ thống chăm sóc sức khỏe)",
    "source": "Đề CK 20252 · Câu 3a",
    "type": "essay",
    "q": "Một hệ thống hỗ trợ chăm sóc sức khỏe được thiết kế bao gồm thiết bị đeo thông minh được trang bị cho người cần được hỗ trợ và máy chủ trung tâm để tổng hợp và xử lý dữ liệu. Trên các thiết bị đeo thông minh được cài phần mềm chăm sóc sức khỏe được phát triển riêng để thu thập các chỉ số sự sống như nhịp tim, nhiệt độ cơ thể, v.v.., và nhận các thông điệp từ máy chủ trung tâm như các cảnh báo cần lưu ý. Các xử lý ở phía máy chủ được thực hiện bởi 1 dịch vụ Web được gọi là dịch vụ quản lý dữ liệu sức khỏe, được triển khai trong hệ điều hành Debian. Thiết bị thông minh và máy chủ trung tâm trao đổi dữ liệu qua Internet bằng giao thức HTTPS.<br><br>Trong giới hạn thông tin được cung cấp em hãy vẽ 1 sơ đồ biểu diễn lô-gic triển khai hệ thống.",
    "hint": "Thể hiện rõ node Thiết bị đeo thông minh (kèm PM chăm sóc sức khỏe), node Máy chủ trung tâm (HĐH Debian chứa Dịch vụ quản lý dữ liệu sức khỏe) và liên kết HTTPS.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 1.5đ):</b><ul><li><b>Phía máy khách (0.5đ):</b> Node <code>&lt;&lt;device&gt;&gt; Thiết bị đeo thông minh</code> (bản số <code>1..*</code> hoặc 1 thiết bị) chứa thành phần/artifact <code>Phần mềm chăm sóc sức khỏe</code>.</li><li><b>Phía máy chủ (0.5đ):</b> Node <code>Máy chủ trung tâm</code> chứa môi trường thực thi <code>&lt;&lt;OS&gt;&gt; Debian</code> và bên trong có <code>Dịch vụ Web quản lý dữ liệu sức khỏe</code>.</li><li><b>Liên kết &amp; giao thức (0.5đ):</b> Đường nối giao tiếp hai chiều giữa hai node gắn nhãn <code>&lt;&lt;HTTPS&gt;&gt;</code> (Internet).</li></ul>"
  },
  {
    "id": "it3120_old_276",
    "chapter": 7,
    "topic": "Tự luận · Sơ đồ gói (Hệ thống thư viện số)",
    "source": "Đề CK 20252 · Câu 3b",
    "type": "essay",
    "q": "Để thuận tiện cho việc tổ chức xây dựng hệ thống quản lý thư viện số nhóm thực hiện dự án đã phân hoạch mô hình lĩnh vực thành các gói. Trong đó có gói ấn phẩm chứa lớp sách và lớp truyện, và gói người chứa lớp tác giả. Như chúng ta biết thông tin về sách bao gồm thông tin về tác giả của sách đó. Trong giới hạn thông tin được cung cấp em hãy vẽ 1 sơ đồ gói, lưu ý biểu diễn cả các lớp trong gói và quan hệ giữa các gói.",
    "hint": "Sách chứa thông tin Tác Giả ⇒ gói Ấn Phẩm phụ thuộc vào gói Người (mũi tên nét đứt từ Ấn Phẩm → Người, KHÔNG dùng import/merge).",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 1.5đ):</b><ul><li>Biểu diễn đúng 2 gói (ký hiệu hình chữ nhật có tab nhỏ góc trên trái): gói <code>Ấn Phẩm</code> và gói <code>Người</code> (<b>0.5đ</b>).</li><li>Đặt đúng các lớp bên trong từng gói: gói <code>Ấn Phẩm</code> chứa lớp <code>Sách</code> và <code>Truyện</code>; gói <code>Người</code> chứa lớp <code>Tác Giả</code> (<b>0.5đ</b>).</li><li>Biểu diễn đúng quan hệ phụ thuộc (dependency): mũi tên <b>nét đứt, đầu mở</b> đi từ gói <code>Ấn Phẩm</code> hướng sang gói <code>Người</code> (<b>0.5đ</b>; trừ 0.25đ nếu nhầm sang <code>&lt;&lt;import&gt;&gt;</code>/<code>&lt;&lt;merge&gt;&gt;</code>, dùng nét liền hoặc sai chiều mũi tên).</li></ul>"
  },
  {
    "id": "it3120_old_277",
    "chapter": 6,
    "topic": "Tự luận · Sơ đồ tuần tự 4 tầng đệm (Nhập sách)",
    "source": "Đề CK 20252 · Câu 4a",
    "type": "essay",
    "q": "Nhóm thực hiện dự án Hệ thống quản lý thư viện đã quyết định thiết kế luồng thông điệp với các tầng đệm nhằm nới lỏng phụ thuộc giữa giao diện với biểu diễn lĩnh vực và biểu diễn lĩnh vực với cơ sở dữ liệu. Luồng thông điệp cho 1 tình huống nhập sách diễn ra như sau:<br>1. Thủ thư nhập các thông tin về sách trên giao diện nhập sách sau đó nhấn nút thêm mới.<br>2. Đối tượng giao diện trực tiếp kiểm tra các ràng buộc dữ liệu, nếu dữ liệu không hợp lệ thì báo lỗi dữ liệu để thủ thư tiếp tục hoàn thiện dữ liệu nhập. Chỉ chuyển sang các bước tiếp theo nếu dữ liệu hợp lệ.<br>3. Đối tượng điều khiển quản lý sách gửi 1 thông điệp tới 1 đối tượng ghi nhật ký để ghi lịch sử xử lý thông điệp thêm sách.<br>4. Tiếp đến đối tượng điều khiển quản lý sách gửi 1 thông điệp yêu cầu thêm sách vào cơ sở dữ liệu cho đối tượng quản lý truy cập dữ liệu về sách.<br>5. Đối tượng quản lý truy cập dữ liệu về sách gửi câu truy vấn thêm sách đến cơ sở dữ liệu.<br>6. Cuối cùng hệ thống cần hiển thị thông báo kết quả xử lý yêu cầu thêm sách mà thủ thư đã gửi.<br><br>Trong giới hạn thông tin đã cung cấp em hãy xác định các đối tượng có tương tác (bao gồm cả giao diện và cơ sở dữ liệu) rồi vẽ 1 sơ đồ tuần tự biểu luồng thông điệp xử lý thao tác nhập sách trong giới hạn thông tin được cung cấp?",
    "hint": "Dùng khung loop cho bước kiểm tra dữ liệu nhập trên giao diện (bước 1–2) rồi truyền tiếp Controller → Logger → BookDAO → DB → phản hồi UI.",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 2.0đ):</b><ul><li><b>Các đối tượng tham gia (0.5đ):</b> <code>:Thủ Thư</code>, <code>:GiaoDienNhapSach</code>, <code>:DieuKhienQuanLySach</code>, <code>:GhiNhatKy</code>, <code>:QuanLyTruyCapDuLieuSach</code> (DAO), <code>:CoSoDuLieu</code>.</li><li><b>Vòng lặp nhập &amp; kiểm tra (0.5đ):</b> Khung <code>loop [dữ liệu không hợp lệ]</code>: <code>:Thủ Thư</code> nhập &amp; nhấn Thêm mới → <code>:GiaoDienNhapSach</code> tự gọi (self-message) kiểm tra ràng buộc → báo lỗi để nhập lại nếu sai.</li><li><b>Luồng thêm sách đi xuống CSDL (0.5đ):</b> Khi hợp lệ: <code>:GiaoDienNhapSach</code> → <code>:DieuKhienQuanLySach</code> → (1) gọi <code>:GhiNhatKy</code> ghi lịch sử, (2) gọi <code>:QuanLyTruyCapDuLieuSach</code> thêm sách → (3) gửi câu truy vấn INSERT tới <code>:CoSoDuLieu</code>.</li><li><b>Hiển thị kết quả (0.5đ):</b> Chuỗi thông điệp trả về nét đứt từ <code>:CoSoDuLieu</code> → DAO → Controller → <code>:GiaoDienNhapSach</code> hiển thị thông báo kết quả xử lý cho <code>:Thủ Thư</code>.</li></ul>"
  },
  {
    "id": "it3120_old_278",
    "chapter": 5,
    "topic": "Tự luận · Sơ đồ lớp mô hình lĩnh vực (Chuyến du lịch)",
    "source": "Đề CK 20252 · Câu 4b",
    "type": "essay",
    "q": "Sau một thời gian tìm hiểu về lĩnh vực kinh doanh chuyến du lịch, bước đầu đội phát triển dự án đã thu thập được một số thông tin như trong mô tả.<br>+ Mỗi chuyến du lịch bao gồm nhiều hoạt động được sắp xếp theo trình tự thời gian. Các hoạt động có thể là di chuyển từ 1 nơi này tới 1 nơi khác, dùng bữa, thăm quan và lưu trú. Bên cạnh đó chuyến du lịch bắt buộc phải có danh sách du khách tham gia.<br>+ Đối với hoạt động di chuyển hệ thống cần ghi nhận thông tin về phương tiện giao thông được sử dụng cho mục đích đó.<br>+ Đối với hoạt động dùng bữa hệ thống cần ghi nhận thông tin về nhà hàng và thực đơn bao gồm các món ăn được phục vụ cho bữa ăn đó.<br>+ Đối với hoạt động thăm quan hệ thống cần ghi nhận thông tin về điểm thăm quan và hướng dẫn viên du lịch được giao nhiệm vụ dẫn đoàn.<br>+ Đối với hoạt động lưu trú hệ thống cần ghi nhận thông tin về cơ sở lưu trú được sử dụng.<br><br>Dựa trên các thông tin được cung cấp em hãy vẽ 1 sơ đồ lớp biểu diễn mô hình lĩnh vực ứng dụng?<br>Lưu ý: Trong bài mô hình hóa cấu trúc này về mặt phong cách được phép sử dụng tiếng Việt có dấu và dấu cách cho các định danh (tên lớp, thuộc tính, v.v..), không yêu cầu định kiểu thuộc tính; chưa cần xác định các trách nhiệm xử lý và giới hạn truy cập để tập trung hơn vào dữ liệu; Chú ý đặt tên liên kết và các cơ số được đề cập tới trong mô tả.",
    "hint": "Dùng kế thừa cho 4 loại hoạt động từ lớp cha Hoạt Động Du Lịch, và Composition cho Chuyến Du Lịch – Hoạt Động (có ràng buộc thứ tự thời gian).",
    "exp": "<b>Lời giải tham chiếu &amp; Barem gốc (tổng = 2.0đ):</b><ul><li><b>Chuyến du lịch, Du khách &amp; Hoạt động (0.5đ):</b> <code>Chuyến Du Lịch</code> liên kết * — <code>1..*</code> (<i>có tham gia</i>) <code>Du Khách</code>; <code>Chuyến Du Lịch</code> (1) ◆— (<code>1..*</code>, <code>{ordered}</code>) <code>Hoạt Động</code> (ghi thuộc tính thời gian bắt đầu/kết thúc hoặc thứ tự).</li><li><b>Phân loại hoạt động (0.5đ):</b> 4 lớp con kế thừa (generalization) từ <code>Hoạt Động</code>: <code>Di Chuyển</code>, <code>Dùng Bữa</code>, <code>Thăm Quan</code>, <code>Lưu Trú</code>.</li><li><b>Chi tiết từng hoạt động (0.5đ):</b><ul><li><code>Di Chuyển</code> — <i>sử dụng</i> — <code>Phương Tiện Giao Thông</code>.</li><li><code>Dùng Bữa</code> — <i>tại</i> — <code>Nhà Hàng</code>; và <code>Dùng Bữa</code> — <code>Thực Đơn</code> ◆/◇— <code>1..*</code> <code>Món Ăn</code>.</li><li><code>Thăm Quan</code> — <i>tại</i> — <code>Điểm Thăm Quan</code>; và <code>Thăm Quan</code> — <i>dẫn bởi</i> — <code>Hướng Dẫn Viên</code>.</li><li><code>Lưu Trú</code> — <i>tại</i> — <code>Cơ Sở Lưu Trú</code>.</li></ul></li><li><b>Cú pháp, tên liên kết &amp; cơ số (0.5đ):</b> Đúng mũi tên kế thừa tam giác rỗng, hình thoi hợp thành/kết tập, tên vai trò/liên kết và bản số rõ ràng ở cả hai đầu.</li></ul>"
  }
];
