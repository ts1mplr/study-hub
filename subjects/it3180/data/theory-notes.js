window.STUDY_HUB_IT3180_DATA = window.STUDY_HUB_IT3180_DATA || {};

window.STUDY_HUB_IT3180_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Ch.1 · Tuần 1",
    title: "Tổng quan về Công nghệ phần mềm",
    summary: "Định nghĩa CNPM theo Pressman (quy trình, phương pháp, công cụ), 3 pha chung, đặc trưng khác biệt của phần mềm so với phần cứng và phân loại ứng dụng.",
    sections: [
      {
        heading: "1. Định nghĩa &amp; 3 thành phần nền tảng",
        bodyHtml: "<div class=\"th-def\"><b>Định nghĩa (Pressman)</b><br>Công nghệ phần mềm là bộ môn tích hợp <b>quy trình</b> (process), <b>các phương pháp</b> (methods) và <b>các công cụ</b> (tools) để phát triển phần mềm máy tính một cách có hệ thống, kỷ luật và định lượng được.</div><ul><li><b>Quy trình (Process)</b>: khung gắn kết quản lý dự án, kiểm soát tiến độ và chất lượng.</li><li><b>Phương pháp (Methods)</b>: cung cấp hướng dẫn kỹ thuật (phân tích, thiết kế, cài đặt, kiểm thử, bảo trì).</li><li><b>Công cụ (Tools)</b>: hỗ trợ tự động/bán tự động (IDE, Git, công cụ kiểm thử, Jira).</li></ul>"
      },
      {
        heading: "2. Ba pha chung &amp; Đặc trưng phần mềm",
        bodyHtml: "<p>Mọi dự án phần mềm đều đi qua 3 pha chung (generic phases): <b>Định nghĩa</b> (What — cái gì), <b>Phát triển</b> (How — như thế nào) và <b>Hỗ trợ</b> (Change — thay đổi sau bàn giao).</p>",
        visual: {
          kind: "table",
          headers: ["Đặc trưng", "Phần cứng", "Phần mềm"],
          rows: [
            ["Cách tạo ra", "Sản xuất hàng loạt (manufacture)", "Phát triển / thiết kế kỹ thuật (engineer)"],
            ["Hư hỏng theo thời gian", "Hao mòn vật lý (wear out)", "<b>Không hao mòn</b> vật lý nhưng bị <b>thoái hóa</b> khi thay đổi"],
            ["Tái sử dụng", "Lắp ráp linh kiện chuẩn", "Phần lớn đặt làm riêng (custom-built)"]
          ],
          caption: "So sánh đặc trưng phần cứng và phần mềm"
        }
      },
      {
        heading: "3. Phân loại ứng dụng &amp; Chi phí",
        bodyHtml: "<div class=\"th-note\"><b>Ghi chú LMS IT3180</b><br>Phần mềm gồm các nhóm chính: hệ thống, thời gian thực, nghiệp vụ, khoa học–kỹ thuật, nhúng, trí tuệ nhân tạo và Web/Mobile. Khâu tốn kém nhất trong toàn vòng đời là <b>chi phí bảo trì và nhân công phát triển</b>.</div>"
      }
    ],
    examTraps: [
      "3 thành phần của CNPM theo Pressman là <b>quy trình, các phương pháp, các công cụ</b> (không nhầm với con người/tài liệu).",
      "Phần mềm <b>không bị hao mòn vật lý</b>; tỷ lệ lỗi tăng lại sau mỗi lần sửa đổi vì lỗi hồi quy và thoái hóa kiến trúc.",
      "Giá thành phần mềm ngày càng <b>cao</b> do phụ thuộc nhân lực có trình độ và độ phức tạp hệ thống tăng nhanh."
    ]
  },
  {
    chapter: 2,
    slide: "Ch.2 · Tuần 2",
    title: "Vòng đời phần mềm (SDLC)",
    summary: "Các pha cơ bản của SDLC và so sánh 6 mô hình phát triển kinh điển: Waterfall, V-Model, Prototyping, Incremental, Spiral và RAD.",
    sections: [
      {
        heading: "1. Các pha cơ bản của SDLC",
        bodyHtml: "<div class=\"th-def\"><b>SDLC (Software Development Life Cycle)</b><br>Là vòng đời phát triển phần mềm gồm các pha chuẩn: <b>Lập kế hoạch → Phân tích yêu cầu → Thiết kế → Cài đặt → Kiểm thử → Triển khai &amp; Bảo trì</b>.</div>"
      },
      {
        heading: "2. Bảng so sánh 6 mô hình quy trình kinh điển",
        bodyHtml: "<p>Không có mô hình nào tốt nhất cho mọi dự án; lựa chọn phụ thuộc vào độ rõ ràng của yêu cầu, rủi ro, quy mô và thời hạn.</p>",
        visual: {
          kind: "table",
          headers: ["Mô hình", "Đặc trưng cốt lõi", "Ưu điểm / Nhược điểm", "Khi nào dùng"],
          rows: [
            ["<b>Waterfall</b>", "Tuần tự tuyến tính từng pha", "Dễ quản lý / Khó quay lui khi đổi yêu cầu", "Yêu cầu rõ ràng, ổn định, ít biến động"],
            ["<b>V-Model</b>", "Ghép cặp thiết kế ↔ kiểm thử", "Nhấn mạnh xác minh sớm / Kém linh hoạt", "Hệ thống đòi hỏi độ tin cậy cao"],
            ["<b>Prototyping</b>", "Dựng nhanh bản mẫu để KH xem", "Làm rõ yêu cầu sớm / Dễ ngộ nhận là SP thật", "Yêu cầu ban đầu mơ hồ, chưa rõ ràng"],
            ["<b>Incremental</b>", "Phát triển &amp; giao từng phần chạy được", "Có giá trị sớm / Cần kiến trúc mở", "Cần ra mắt dần theo mức độ ưu tiên"],
            ["<b>Spiral</b>", "Lặp xoắn ốc quanh phân tích rủi ro", "Kiểm soát rủi ro tốt / Tốn kém chi phí", "Dự án lớn, phức tạp, rủi ro kỹ thuật cao"],
            ["<b>RAD</b>", "Đội song song + tái sử dụng thành phần", "Rất nhanh (60–90 ngày) / Khó cho hệ thống quá lớn", "App nghiệp vụ mô-đun hóa, cần gấp"]
          ],
          caption: "Tổng hợp ưu/nhược điểm và bối cảnh áp dụng 6 mô hình SDLC"
        }
      },
      {
        heading: "3. Áp dụng thực tế",
        bodyHtml: "<div class=\"th-note\"><b>Lưu ý thực tiễn</b><br>Trong thực tế doanh nghiệp, các mô hình thường được <b>lai ghép và tùy biến</b> theo đặc thù dự án thay vì áp dụng giáo điều một mô hình duy nhất.</div>"
      }
    ],
    examTraps: [
      "Mô hình <b>Xoắn ốc (Spiral)</b> được xem là tốn chi phí nhất và nổi bật nhờ lấy <b>phân tích rủi ro</b> làm trung tâm.",
      "Pha thiết kế cấu trúc dữ liệu (CSDL, lớp, thuật toán) diễn ra trong bước <b>Thiết kế (Design)</b>, không phải Phân tích.",
      "Trong V-Model: <code>Unit Test ↔ Cài đặt</code>, <code>Integration Test ↔ Thiết kế chi tiết</code>, <code>System Test ↔ Thiết kế hệ thống</code>, <code>Acceptance Test ↔ Yêu cầu</code>."
    ]
  },
  {
    chapter: 3,
    slide: "Ch.3 · Tuần 3",
    title: "Phương pháp Agile &amp; Scrum",
    summary: "Tuyên ngôn Agile (4 giá trị, 12 nguyên lý), khung làm việc Scrum (3 vai trò, 5 sự kiện, 3 tạo tác, DoD) và thực hành XP / Kanban.",
    sections: [
      {
        heading: "1. Tuyên ngôn Agile (4 giá trị &amp; 12 nguyên lý)",
        bodyHtml: "<div class=\"th-thm\"><b>4 giá trị cốt lõi (Agile Manifesto, 2001)</b><br>1. <b>Cá nhân và tương tác</b> hơn quy trình và công cụ.<br>2. <b>Phần mềm chạy được</b> hơn tài liệu toàn diện.<br>3. <b>Cộng tác với khách hàng</b> hơn đàm phán hợp đồng.<br>4. <b>Phản hồi với thay đổi</b> hơn bám sát kế hoạch.</div><p>Agile dựa trên phát triển <b>lặp lại và tăng trưởng</b> (iteration ngắn 1–4 tuần), nhóm tự tổ chức và đón nhận thay đổi ngay cả ở giai đoạn muộn.</p>"
      },
      {
        heading: "2. Khung Scrum (3–5–3)",
        bodyHtml: "<p>Scrum là khung làm việc Agile phổ biến nhất, quản lý độ phức tạp theo chu kỳ <b>Sprint</b> (time-box tối đa 1 tháng, phổ biến 2 tuần).</p>",
        visual: {
          kind: "table",
          headers: ["Nhóm", "Thành phần chính", "Trách nhiệm / Ý nghĩa"],
          rows: [
            ["<b>3 vai trò</b>", "Product Owner · Scrum Master · Developers", "PO quản trị giá trị Backlog; SM gỡ cản trở; Developers tự tổ chức giao Increment"],
            ["<b>5 sự kiện</b>", "Sprint · Planning · Daily · Review · Retrospective", "Daily ≤ 15 phút đồng bộ tiến độ; Review xem SP; Retro cải tiến quy trình"],
            ["<b>3 tạo tác</b>", "Product Backlog · Sprint Backlog · Increment", "Đi kèm cam kết: Product Goal, Sprint Goal, và <b>Definition of Done (DoD)</b>"]
          ],
          caption: "Cấu trúc chuẩn 3–5–3 của Scrum Guide"
        }
      },
      {
        heading: "3. XP &amp; Kanban",
        bodyHtml: "<div class=\"th-note\"><b>So sánh nhanh</b><br><b>XP (Extreme Programming)</b> chú trọng kỷ luật kỹ thuật: User Story, TDD, Pair Programming, CI và Refactoring. <b>Kanban</b> tập trung trực quan hóa bảng luồng việc và giới hạn <b>WIP (Work In Progress)</b> để tối ưu thông lượng liên tục.</div>"
      }
    ],
    examTraps: [
      "Tuyên ngôn Agile có <b>4 giá trị</b> và <b>12 nguyên lý</b> (không phải 4 nguyên lý).",
      "Phát triển lặp Agile KHÔNG phù hợp nhất cho các dự án nhỏ có yêu cầu hoàn toàn cố định hoặc hệ thống an toàn tới hạn đòi hỏi đặc tả chốt cứng từ đầu.",
      "Nhược điểm hay gặp của Agile: khó dự toán chính xác tổng chi phí/tiến độ từ đầu và phụ thuộc cao vào sự tham gia thường xuyên của khách hàng."
    ]
  },
  {
    chapter: 4,
    slide: "Ch.4 · Tuần 4–5",
    title: "Quản lý dự án phần mềm",
    summary: "4P quản lý dự án, 5 nhóm quy trình &amp; 10 vùng kiến thức, tam giác PM, phân rã WBS, tính đường găng CPM, ước lượng PERT, rủi ro và mô hình COCOMO.",
    sections: [
      {
        heading: "1. Khái niệm dự án, 4P &amp; Tam giác PM",
        bodyHtml: "<div class=\"th-def\"><b>4P của quản lý dự án PM</b><br>Gồm <b>People</b> (Con người), <b>Product</b> (Sản phẩm), <b>Process</b> (Quy trình) và <b>Project</b> (Dự án). Tam giác ràng buộc gồm <b>Phạm vi – Thời gian – Chi phí</b> bao quanh <b>Chất lượng</b>.</div><p>Theo PMBOK có <b>5 nhóm quy trình</b>: Khởi tạo (Initiating), Lập kế hoạch (Planning), Thực thi (Executing), Theo dõi–Kiểm soát (Monitoring &amp; Controlling) và Kết thúc (Closing).</p>"
      },
      {
        heading: "2. Phân rã WBS &amp; Lập lịch CPM / PERT",
        bodyHtml: "<p><b>WBS (Work Breakdown Structure)</b> phân rã phạm vi thành các mức nhỏ dần; phần tử lá thấp nhất gọi là <b>Gói công việc (Work Package)</b>.</p>",
        visual: {
          kind: "table",
          headers: ["Kỹ thuật", "Công thức / Quy tắc", "Ý nghĩa thi cử"],
          rows: [
            ["<b>CPM (Đường găng)</b>", "<code>EF = ES + D</code> · <code>LS = LF - D</code> · <code>Slack = LS - ES</code>", "Đường găng là đường <b>dài nhất</b>, có <code>Slack = 0</code>"],
            ["<b>PERT (3 điểm)</b>", "<code>E = (O + 4M + P)/6</code> · <code>SD = (P - O)/6</code>", "Ước lượng thời gian khi có độ bất định cao"],
            ["<b>Risk Exposure</b>", "<code>RE = P × I</code> (Xác suất × Tác động)", "Ưu tiên xử lý các rủi ro có RE lớn nhất"],
            ["<b>COCOMO cơ bản</b>", "<code>E = a × (KLOC)^b</code> · <code>T = c × E^d</code>", "3 chế độ: Organic, Semi-detached, Embedded"]
          ],
          caption: "Các công thức định lượng trọng tâm trong Chương 4"
        }
      },
      {
        heading: "3. Quản lý rủi ro dự án",
        bodyHtml: "<div class=\"th-note\"><b>4 chiến lược ứng phó rủi ro tiêu cực</b><br>Né tránh (Avoid) · Chuyển giao (Transfer) · Giảm thiểu (Mitigate) · Chấp nhận (Accept). Phân tích rủi ro định tính sắp xếp độ ưu tiên dựa trên xác suất và tác động.</div>"
      }
    ],
    examTraps: [
      "<b>Phạm vi sản phẩm</b> mô tả tính năng/đặc trưng sản phẩm; <b>phạm vi dự án</b> mô tả toàn bộ công việc cần làm để bàn giao sản phẩm đó.",
      "Đường găng là đường <b>dài nhất</b> (quyết định thời gian tối thiểu hoàn thành dự án), KHÔNG phải đường ngắn nhất hay ít công việc nhất.",
      "Mức thấp nhất của WBS luôn là <b>Gói công việc (Work Package)</b>."
    ]
  },
  {
    chapter: 5,
    slide: "Ch.5 · Tuần 6",
    title: "Quản lý cấu hình phần mềm (SCM)",
    summary: "Các mục cấu hình SCI, Baseline, phân biệt Version Control vs Change Control, quy trình Git 3 vùng, Git Flow và quy tắc đánh phiên bản SemVer.",
    sections: [
      {
        heading: "1. Khái niệm SCI, Baseline &amp; 5 hoạt động SCM",
        bodyHtml: "<div class=\"th-def\"><b>Quản lý cấu hình phần mềm (SCM)</b><br>Là tập hợp hoạt động nhận dạng, tổ chức và kiểm soát sự thay đổi đối với các <b>mục cấu hình (SCI)</b> nhằm đảm bảo tính toàn vẹn và truy vết của sản phẩm suốt vòng đời.</div><ul><li><b>Baseline</b>: mốc phiên bản đã được xét duyệt chính thức; muốn thay đổi phải qua kiểm soát thay đổi.</li><li><b>5 hoạt động</b>: Nhận dạng SCI → Kiểm soát phiên bản → Kiểm soát thay đổi → Kiểm toán cấu hình (Auditing) → Báo cáo trạng thái.</li></ul>"
      },
      {
        heading: "2. Version Control, Git Workflow &amp; Git Flow",
        bodyHtml: "<p>Git là hệ quản lý phiên bản phân tán (DVCS) với 3 vùng làm việc: <b>Working Directory</b> → (<code>git add</code>) → <b>Staging Area</b> → (<code>git commit</code>) → <b>Local Repository</b> → (<code>git push</code>) → <b>Remote</b>.</p>",
        visual: {
          kind: "table",
          headers: ["Nhánh Git Flow", "Tách từ", "Hợp nhất về", "Mục đích"],
          rows: [
            ["<code>main</code>", "Gốc dự án", "—", "Phiên bản ổn định đang chạy thực tế (production)"],
            ["<code>develop</code>", "<code>main</code>", "—", "Nhánh tích hợp tính năng cho bản phát hành tới"],
            ["<code>feature/*</code>", "<code>develop</code>", "<code>develop</code>", "Phát triển từng tính năng độc lập"],
            ["<code>release/*</code>", "<code>develop</code>", "<code>main</code> &amp; <code>develop</code>", "Ổn định, sửa lỗi nhỏ trước khi phát hành"],
            ["<code>hotfix/*</code>", "<code>main</code>", "<code>main</code> &amp; <code>develop</code>", "Vá lỗi khẩn cấp trực tiếp trên production"]
          ],
          caption: "Chiến lược phân nhánh chuẩn trong Git Flow"
        }
      },
      {
        heading: "3. Đánh số phiên bản (Semantic Versioning)",
        bodyHtml: "<div class=\"th-thm\"><b>Semantic Versioning: MAJOR.MINOR.PATCH</b><br><b>MAJOR</b>: thay đổi API phá vỡ tương thích ngược · <b>MINOR</b>: thêm tính năng mới giữ tương thích ngược · <b>PATCH</b>: sửa lỗi nhỏ giữ tương thích ngược. (Một số hệ thống dùng <code>major.minor.build.revision</code>.)</div>"
      }
    ],
    examTraps: [
      "<b>Staging Area (Index)</b> là vùng trung gian để lựa chọn chính xác những thay đổi sẽ đưa vào lần <code>commit</code> kế tiếp.",
      "<b>Change Control</b> là quy trình đánh giá và phê duyệt thay đổi (có CCB); <b>Version Control</b> là cơ chế lưu vết phiên bản/nhánh/merge.",
      "Hoạt động bổ sung cho xét duyệt kỹ thuật để xác nhận sản phẩm khớp đúng yêu cầu thay đổi là <b>kiểm toán / đánh giá cấu hình (Configuration Auditing)</b>."
    ]
  },
  {
    chapter: 6,
    slide: "Ch.6 · Tuần 7",
    title: "Kỹ nghệ yêu cầu phần mềm &amp; UML Use Case",
    summary: "Phân biệt FR vs NFR, 4 bước kỹ nghệ yêu cầu, tiêu chuẩn SRS, Ma trận truy vết (RTM), biểu đồ Use Case UML 2.0 và Activity Diagram.",
    sections: [
      {
        heading: "1. FR vs NFR &amp; Quy trình kỹ nghệ yêu cầu",
        bodyHtml: "<p><b>Yêu cầu chức năng (FR)</b> mô tả hệ thống <i>phải làm gì</i> (nghiệp vụ, xử lý dữ liệu). <b>Yêu cầu phi chức năng (NFR)</b> mô tả hệ thống <i>làm tốt ra sao</i> (hiệu năng, bảo mật, độ tin cậy, khả năng sử dụng).</p><div class=\"th-def\"><b>4 bước Kỹ nghệ yêu cầu</b><br><b>Khảo sát</b> (Elicitation) → <b>Phân tích</b> (Analysis) → <b>Đặc tả</b> (Specification / SRS) → <b>Kiểm chứng</b> (Validation). Kèm <b>Ma trận truy vết (RTM)</b> liên kết 2 chiều giữa Yêu cầu ↔ Thiết kế ↔ Mã nguồn ↔ Ca kiểm thử.</div>"
      },
      {
        heading: "2. UML 2.0 Use Case Diagram",
        bodyHtml: "<p>Use Case Diagram mô tả tương tác giữa <b>Actor</b> (tác nhân ngoài ranh giới hệ thống) và các chức năng chính (<b>Use Case</b>) bên trong ranh giới.</p>",
        visual: {
          kind: "table",
          headers: ["Quan hệ", "Ký hiệu &amp; Hướng mũi tên", "Tính chất &amp; Ví dụ"],
          rows: [
            ["<code>&lt;&lt;include&gt;&gt;</code>", "Base ⇢ Included (nét đứt)", "<b>Bắt buộc</b> luôn gọi: <i>Chuyển tiền</i> ⇢ <i>Xác thực OTP</i>"],
            ["<code>&lt;&lt;extend&gt;&gt;</code>", "Extension ⇢ Base (nét đứt)", "<b>Tùy chọn</b> theo điều kiện: <i>In hóa đơn</i> ⇢ <i>Rút tiền</i>"],
            ["<code>Generalization</code>", "Con ─▷ Cha (nét liền, đầu tam giác rỗng)", "Kế thừa hành vi giữa Actor–Actor hoặc UC–UC"]
          ],
          caption: "Phân biệt 3 quan hệ cốt lõi trong biểu đồ Use Case UML 2.0"
        }
      },
      {
        heading: "3. Activity Diagram &amp; Tiêu chuẩn SRS",
        bodyHtml: "<div class=\"th-note\"><b>Activity Diagram</b><br>Dùng hình thoi (<b>Decision / Merge</b>) cho rẽ nhánh điều kiện; dùng thanh đậm (<b>Fork / Join</b>) để tách và đồng bộ các luồng thực thi <b>song song</b>. Hồ sơ SRS chất lượng phải: chính xác, không mơ hồ, đầy đủ, nhất quán, kiểm chứng được và truy vết được.</div>"
      }
    ],
    examTraps: [
      "Mũi tên <code>&lt;&lt;include&gt;&gt;</code> đi từ <b>Base → Included</b>; ngược lại, mũi tên <code>&lt;&lt;extend&gt;&gt;</code> đi từ <b>Extension → Base</b>.",
      "Actor là <b>vai trò</b> tương tác với hệ thống (có thể là người dùng, thiết bị phần cứng hoặc hệ thống khác), nằm <b>ngoài</b> khung ranh giới hệ thống.",
      "Đừng nhầm câu mô tả có ràng buộc cụ thể (vd: phản hồi &lt; 2s) là FR — đó là <b>NFR</b>."
    ]
  },
  {
    chapter: 7,
    slide: "Ch.7 · Tuần 8–9",
    title: "Thiết kế phần mềm, UML &amp; Giao diện",
    summary: "Các phong cách kiến trúc, Cohesion/Coupling, Separation of Concerns, quan hệ UML Class Diagram, Sequence vs Communication Diagram và nguyên tắc thiết kế UI.",
    sections: [
      {
        heading: "1. Kiến trúc phần mềm &amp; Nguyên lý thiết kế tốt",
        bodyHtml: "<div class=\"th-thm\"><b>Tiêu chí vàng của thiết kế mô-đun</b><br><b>Cohesion CAO</b> (gắn kết nội bộ chặt, một nhiệm vụ rõ ràng) + <b>Coupling THẤP</b> (liên kết giữa các mô-đun lỏng lẻo) + <b>Separation of Concerns</b> (tách biệt mối quan tâm).</div><ul><li><b>Pipe &amp; Filter</b>: xử lý dữ liệu nối tiếp qua các bộ lọc (vd: trình biên dịch).</li><li><b>Layered</b>: phân tầng từ cao xuống thấp (vd: UI → Business → Data).</li><li><b>Repository / Data-centered</b>: kho dữ liệu trung tâm phục vụ nhiều thành phần.</li><li><b>Call &amp; Return</b>: phân cấp gọi hàm/đối tượng (Main–Subroutine, OOP).</li></ul>"
      },
      {
        heading: "2. UML Class Diagram &amp; Interaction Diagram",
        bodyHtml: "<p><b>Class Diagram</b> mô tả cấu trúc tĩnh. <b>Sequence Diagram</b> nhấn mạnh trình tự thời gian của thông điệp; <b>Communication Diagram</b> nhấn mạnh cấu trúc liên kết giữa các đối tượng.</p>",
        visual: {
          kind: "table",
          headers: ["Quan hệ Class", "Ký hiệu", "Ý nghĩa"],
          rows: [
            ["<b>Dependency</b>", "<code>⇢</code> (nét đứt, mũi tên mở)", "Phụ thuộc tạm thời (tham số hàm, biến cục bộ)"],
            ["<b>Association</b>", "<code>─</code> (nét liền)", "Liên kết cấu trúc lâu dài giữa hai lớp"],
            ["<b>Aggregation</b>", "<code>◇─</code> (thoi rỗng)", "Quan hệ chứa yếu (thành phần sống độc lập với tổng thể)"],
            ["<b>Composition</b>", "<code>◆─</code> (thoi đặc)", "Quan hệ chứa mạnh (hủy tổng thể ⇒ hủy thành phần)"],
            ["<b>Generalization</b>", "<code>─▷</code> (nét liền, tam giác rỗng)", "Kế thừa lớp (<i>is-a</i>)"],
            ["<b>Realization</b>", "<code>⇢▷</code> (nét đứt, tam giác rỗng)", "Thực thi giao diện (<code>&lt;&lt;interface&gt;&gt;</code>)"]
          ],
          caption: "6 loại quan hệ chuẩn trong UML 2.0 Class Diagram"
        }
      },
      {
        heading: "3. Thiết kế giao diện người dùng (UI) &amp; Prototype",
        bodyHtml: "<div class=\"th-note\"><b>5 nguyên tắc cốt lõi</b><br><b>Consistency</b> (nhất quán) · <b>Affordance</b> (gợi mở cách dùng) · <b>Feedback</b> (phản hồi tức thời) · <b>Recoverability</b> (dễ hoàn tác lỗi) · <b>Least Surprise</b> (hoạt động đúng kỳ vọng). Dùng <b>Low-fidelity prototype</b> (phác thảo giấy) để chốt luồng nhanh, và <b>High-fidelity</b> (bản tương tác chi tiết) để đánh giá thẩm mỹ/trải nghiệm.</div>"
      }
    ],
    examTraps: [
      "Thiết kế tốt luôn hướng tới <b>High Cohesion &amp; Low Coupling</b> — tuyệt đối không chọn ngược lại.",
      "Hình thoi của Aggregation/Composition luôn đặt ở <b>phía lớp tổng thể (whole)</b>, không đặt phía lớp bộ phận.",
      "<b>Design Pattern</b> là lời giải mẫu tái sử dụng cho một vấn đề thiết kế lặp đi lặp lại trong một ngữ cảnh cụ thể."
    ]
  },
  {
    chapter: 8,
    slide: "Ch.8 · Tuần 10–11",
    title: "Xây dựng phần mềm &amp; Mã sạch",
    summary: "Mô thức lập trình, phong cách mã nguồn, Refactoring, rà soát mã (Inspection/Walkthrough), CI/CD, ROI và 5 nguyên lý SOLID.",
    sections: [
      {
        heading: "1. Mô thức, Phong cách lập trình &amp; SOLID",
        bodyHtml: "<ul><li><b>Imperative</b> (mô tả <i>cách làm</i>: Procedural, Structured, OOP) vs <b>Declarative</b> (mô tả <i>cái cần đạt</i>: SQL, Functional).</li><li><b>Phong cách lập trình tốt</b>: đặt tên rõ nghĩa, thụt lề nhất quán, chú thích giải thích <i>mục đích/tại sao</i> — giúp giảm chi phí đọc hiểu và bảo trì.</li><li><b>SOLID</b>: <b>S</b>ingle Responsibility · <b>O</b>pen/Closed · <b>L</b>iskov Substitution · <b>I</b>nterface Segregation · <b>D</b>ependency Inversion.</li></ul>"
      },
      {
        heading: "2. Refactoring &amp; Rà soát mã nguồn",
        bodyHtml: "<div class=\"th-def\"><b>Refactoring (Tái cấu trúc mã)</b><br>Là việc thay đổi cấu trúc <b>bên trong</b> của mã nguồn để xử lý <i>code smells</i> (mã trùng lặp, phương thức dài, lớp lười...) mà <b>không làm thay đổi hành vi bên ngoài</b>.</div>",
        visual: {
          kind: "table",
          headers: ["Hoạt động", "Đặc điểm", "Mục tiêu chính"],
          rows: [
            ["<b>Inspection</b>", "Chính quy, có phân vai &amp; checklist", "Tìm tối đa khiếm khuyết sớm trước khi test"],
            ["<b>Walkthrough</b>", "Tác giả dẫn dắt, không quá hình thức", "Hiểu mã, trao đổi cải tiến và tìm lỗi"],
            ["<b>CI (Continuous Integration)</b>", "Gộp mã thường xuyên, build &amp; test tự động", "Tránh xung đột tích hợp muộn"],
            ["<b>CD (Delivery / Deployment)</b>", "Tự động đóng gói / triển khai môi trường", "Rút ngắn thời gian đưa SP tới người dùng"]
          ],
          caption: "Các kỹ thuật nâng cao chất lượng trong pha xây dựng phần mềm"
        }
      },
      {
        heading: "3. Đánh giá hiệu quả đầu tư (ROI)",
        bodyHtml: "<div class=\"th-note\"><b>ROI (Return on Investment)</b><br><code>ROI = (Lợi ích - Chi phí) / Chi phí × 100%</code>. Giúp quyết định mức độ đầu tư hợp lý cho công cụ tự động hóa, CI/CD hay tái cấu trúc mã nguồn.</div>"
      }
    ],
    examTraps: [
      "Refactoring <b>KHÔNG</b> dùng để thêm tính năng mới hay sửa lỗi nghiệp vụ; tuy nhiên thao tác sai vẫn có thể <i>vô tình tạo lỗi mới</i> nên phải có test bảo vệ.",
      "Phong cách lập trình tốt giúp giảm chi phí bảo trì và phát triển, nhưng <b>không trực tiếp đảm bảo</b> thuật toán chạy nhanh hơn.",
      "Các dấu hiệu như <i>lớp lười, mã trùng lặp, phương thức dài</i> là <b>code smells</b> báo hiệu cần Refactoring."
    ]
  },
  {
    chapter: 9,
    slide: "Ch.9 · Tuần 12",
    title: "Đảm bảo chất lượng (SQA), Kiểm thử &amp; Bảo trì",
    summary: "Phân biệt Verification vs Validation, các mức kiểm thử, kỹ thuật hộp đen/trắng/xám, công thức Cyclomatic Complexity V(G), độ phủ mã và 4 hình thức bảo trì.",
    sections: [
      {
        heading: "1. V&amp;V và các mức kiểm thử",
        bodyHtml: "<div class=\"th-thm\"><b>Verification vs Validation</b><br><b>Verification</b>: Chúng ta có xây dựng sản phẩm <i>đúng cách</i> không? (đối chiếu đặc tả/thiết kế).<br><b>Validation</b>: Chúng ta có xây dựng <i>đúng sản phẩm</i> không? (đối chiếu nhu cầu thực tế khách hàng).</div><p>4 mức kiểm thử tăng dần: <b>Unit → Integration → System → Acceptance (UAT)</b>. Sau mỗi lần sửa mã cần chạy <b>Regression Test</b> (kiểm thử hồi quy).</p>"
      },
      {
        heading: "2. Kỹ thuật Hộp đen, Hộp trắng &amp; Hộp xám",
        bodyHtml: "<p>Kết hợp kiểm thử tĩnh (review) và kiểm thử động (chạy mã) để đạt độ tin cậy cao.</p>",
        visual: {
          kind: "table",
          headers: ["Phương pháp", "Kỹ thuật tiêu biểu", "Cơ sở thiết kế test case"],
          rows: [
            ["<b>Hộp đen (Black-box)</b>", "EP (phân lớp tương đương) · BVA (giá trị biên) · Decision Table · State Transition · Cause-Effect", "Đặc tả đầu vào / đầu ra (không xem code)"],
            ["<b>Hộp trắng (White-box)</b>", "CFG · Cyclomatic Complexity · Statement / Branch / Path Coverage", "Cấu trúc mã nguồn &amp; luồng điều khiển bên trong"],
            ["<b>Hộp xám (Gray-box)</b>", "Kiểm thử tích hợp/bảo mật dựa trên kiến thức kiến trúc/DB", "Kết hợp đặc tả ngoài và hiểu biết một phần bên trong"]
          ],
          caption: "Phân loại 3 hướng tiếp cận kiểm thử phần mềm"
        }
      },
      {
        heading: "3. Công thức Cyclomatic Complexity &amp; 4 loại bảo trì",
        bodyHtml: "<div class=\"th-def\"><b>Độ phức tạp Cyclomatic (McCabe)</b><br><code>V(G) = E - N + 2P = D + 1 = R</code><br>Trong đó <code>E</code> là số cạnh, <code>N</code> là số đỉnh, <code>P</code> là số thành phần liên thông (thường P = 1), <code>D</code> là số nút quyết định nhị phân và <code>R</code> là số miền phẳng trên đồ thị luồng điều khiển (CFG). Quan hệ bao hàm độ phủ: <code>Statement ⊆ Branch ⊆ Path Coverage</code>.</div><ul><li><b>Bảo trì sửa lỗi (Corrective)</b>: khắc phục khiếm khuyết, bug khi vận hành.</li><li><b>Bảo trì thích hợp (Adaptive)</b>: điều chỉnh theo thay đổi môi trường (OS, phần cứng, quy định).</li><li><b>Bảo trì cải tiến (Perfective)</b>: hoàn thiện, tối ưu, mở rộng theo yêu cầu mới.</li><li><b>Bảo trì phòng ngừa (Preventive)</b>: tái cấu trúc, nâng cao khả năng bảo trì về lâu dài.</li></ul>"
      }
    ],
    examTraps: [
      "Kiểm thử chỉ <b>chứng minh sự hiện diện của lỗi</b>, KHÔNG thể chứng minh phần mềm hoàn toàn không có lỗi (Edsger Dijkstra).",
      "Điều kiện kép <code>if (A &amp;&amp; B)</code> khi đếm nút quyết định chuẩn cho V(G) cần tách thành <b>2 nút điều kiện đơn</b> (D = 2 → V(G) = 3).",
      "Nhầm lẫn hay gặp trong LMS Ch.9: đổi OS/CSDL là <b>thích hợp (Adaptive)</b>; nâng cấp hiệu năng/chức năng là <b>cải tiến (Perfective)</b>."
    ]
  }
];
