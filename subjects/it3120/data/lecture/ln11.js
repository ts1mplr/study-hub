window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 11,
  title: "Thiết kế giao diện người dùng (UI)",
  slide: "Slide L11 · Đầy đủ",
  pages: "65 slides",
  shortChapter: 11,
  quizChapter: 11,
  summary: "Toàn bộ nội dung Bài 11 (UI và UX/UI Design): khái niệm UI/UX, các loại giao diện (CLI, GUI, VUI, TUI), kiến trúc phân lớp (Presentation Layer) và quy trình 4 bước thiết kế View Layer Classes (Macro-Level Identify View Objects, Micro-Level Input/Output/Messages/Navigation, Usability Testing, Iterative Refinement); Kiến trúc thông tin (IA) và User Flow; quy trình chuẩn 5 bước UX/UI theo Use Case (Use Scenario, phân biệt User Story – Use Case – Use Scenario, Navigation Structure 4 loại, Interface Standards và Interface Metaphor/UI Kit, Prototyping theo 3 mức Low-Fi / Mid-Fi / Hi-Fi, Wizard-of-Oz, công cụ Figma/Sketch/Adobe XD/InVision và AI Visily/Uizard).",
  sections: [
    {
      heading: "11.1. Tổng quan UI/UX, kiến trúc phân lớp và quy trình 4 bước (Slide 1–5)",
      bodyHtml: `<p><b>UI (User Interface)</b> là phần của hệ thống mà người dùng trực tiếp tương tác. <i>“Đối với người dùng, giao diện chính là hệ thống.”</i> Do đó, UI không chỉ dừng ở vẻ bề ngoài mà phải đi cùng <b>UX (User Experience)</b> — tạo ra cách tương tác với sản phẩm số đạt bốn tiêu chí:</p>
<ul>
  <li>Hấp dẫn về mặt thị giác.</li>
  <li>Dễ sử dụng, dễ hiểu.</li>
  <li>Phản hồi nhanh chóng.</li>
  <li>Nhất quán trên tất cả các màn hình giao diện.</li>
</ul>
<div class="th-note"><b>Ghi chú đính chính Slide 3:</b> Slide gốc ghi <i>“Giao diện dòng lệnh- CML”</i> — thuật ngữ chuẩn là <b>CLI (Command-Line Interface)</b>.</div>
<p><b>Kiến trúc phân lớp (Layered Architecture — Slide 4)</b></p>
<p>Là cách tổ chức mã nguồn thành các tầng ngang riêng biệt, trong đó <b>Presentation Layer (Lớp UI)</b> nằm ở trên cùng để xử lý mọi tương tác trực quan với người dùng. Hai đặc điểm cốt lõi:</p>
<ul>
  <li><b>Tách biệt trách nhiệm:</b> Mỗi lớp chỉ đảm nhận một nhiệm vụ cố định.</li>
  <li><b>Tính nghiêm ngặt:</b> Mỗi lớp chỉ được phép giao tiếp với lớp nằm ngay dưới nó để đảm bảo tính độc lập (không chọc xuyên tầng).</li>
</ul>
<div class="th-def"><b>Thiết kế các lớp giao diện (Designing View Layer Classes — Slide 5):</b> Tạo các thành phần giao diện quản lý dữ liệu đầu vào và hiển thị các đối tượng nghiệp vụ; ánh xạ các ca sử dụng (Use Case) vào biểu mẫu/hộp thoại; đảm bảo tính nhất quán và tách biệt logic hiển thị khỏi quy tắc nghiệp vụ.</div>
<p><b>Quy trình 4 bước thiết kế View Layer:</b></p>
<ol>
  <li><b>Identifying view objects (Macro-level):</b> Xác định các đối tượng giao diện ở mức vĩ mô.</li>
  <li><b>Designing the interface (Micro-level):</b> Thiết kế chi tiết giao diện, bố cục, tương tác và mẫu thử.</li>
  <li><b>Usability testing:</b> Kiểm tra khả năng sử dụng và sự hài lòng của người dùng thực tế.</li>
  <li><b>Iterative refinement:</b> Hoàn thiện và lặp lại thiết kế dựa trên phản hồi kiểm thử.</li>
</ol>`,
      visual: {
        kind: "table",
        headers: ["Loại giao diện", "Tên đầy đủ / Giải thích", "Đặc trưng chính"],
        rows: [
          ["CLI (slide ghi CML)", "Command-Line Interface", "Giao diện dòng lệnh nhập câu lệnh văn bản"],
          ["GUI", "Graphical User Interface", "Giao diện đồ họa (cửa sổ, nút bấm, biểu tượng)"],
          ["VUI", "Voice User Interface", "Giao diện tương tác bằng giọng nói"],
          ["TUI", "Text-based / Tangible UI", "Giao diện ký tự văn bản hoặc tương tác hữu hình"]
        ],
        caption: "Các loại giao diện người dùng (Slide 3)."
      }
    },
    {
      heading: "11.2. Thiết kế giao diện vĩ mô (Macro-Level) và Kiến trúc thông tin (Slide 6–11)",
      bodyHtml: `<p><b>Bước 1 — Macro-Level UI Design (Identify View Objects — Slide 6)</b></p>
<p>Mục tiêu là xây dựng cấu trúc cấp cao tập trung vào nhu cầu và tương tác người dùng thông qua bốn việc chính:</p>
<ul>
  <li>Phân tích Use Case, Sequence Diagram và Collaboration Diagram để tìm các lớp tương tác trực tiếp với người dùng.</li>
  <li>Giữ ranh giới sạch: <b>các lớp giao diện (view objects) KHÔNG chứa logic nghiệp vụ hoặc mã lưu trữ dữ liệu</b>.</li>
  <li>Xác định quan hệ cấu trúc giữa các đối tượng giao diện với các lớp nghiệp vụ, và cách các view object tương tác với nhau/người dùng.</li>
  <li>Liên kết các tình huống sử dụng với màn hình, hộp thoại hoặc biểu mẫu cụ thể.</li>
</ul>
<details class="th-ex">
  <summary>Ví dụ: Hệ thống đặt phòng khách sạn (Slide 7–9)</summary>
  <div class="th-ex-body">
    <p><b>Bước 1 — Use Case:</b> (1) <i>Đặt phòng khách sạn</i> (Tác nhân: Khách hàng); (2) <i>Quản lý phòng trống</i> (Tác nhân: Nhân viên lễ tân).</p>
    <p><b>Bước 2 — 5 View Classes xác định từ Use Case:</b></p>
    <ul>
      <li><code>RoomResultsList</code>: Hiển thị danh sách phòng còn trống kèm hình ảnh và giá.</li>
      <li><code>BookingFormWindow</code>: Nhập thông tin cá nhân (Tên, SĐT) và chọn phương thức thanh toán.</li>
      <li><code>ConfirmationWindow</code>: Hiển thị hóa đơn điện tử và thông báo đặt phòng thành công.</li>
      <li><code>LoginScreen</code>: Ô nhập tài khoản/mật khẩu của nhân viên.</li>
      <li><code>RoomDashboard</code>: Sơ đồ lưới trạng thái phòng (Trống: <b>màu xanh</b>, Có khách: <b>màu đỏ</b>, Đang dọn: <b>màu vàng</b>).</li>
    </ul>
    <p><b>Bước 3 — Workflow chuyển màn hình (Khách hàng):</b></p>
    <div class="code-block"><div class="code-head"><span>Workflow &amp; User Flow</span></div><pre><code>[ManHinhTimKiemPhong]
   │ Nhập Ngày &amp; Số khách → Bấm "Tìm kiếm"
   ▼
[ManHinhDanhSachPhong]
   │ Xem, Lọc, So sánh giá → Chọn 1 phòng
   ▼
[ManHinhThongTinDatPhong]
   │ Nhập Tên, SĐT, Chọn Thanh toán → Bấm "Xác nhận"
   ▼  (Hệ thống xử lý giữ phòng &amp; thanh toán)
[ManHinhXacNhanDatPhong] → Xem Mã đặt phòng / Hóa đơn</code></pre></div>
    <p><b>User Flow (Nhân viên lễ tân):</b> Màn hình Đăng nhập (Email &amp; Mật khẩu → kiểm tra quyền) → Bảng điều khiển tổng quan (Xanh/Đỏ/Vàng) → Click phòng trống đổi sang “Đang dọn dẹp” (Vàng), hoặc click phòng có khách xem chi tiết / Checkout.</p>
  </div>
</details>
<p><b>Kiến trúc thông tin (Information Architecture — IA, Slide 10–11)</b></p>
<p><b>IA</b> là yếu tố cốt lõi của UX/UI giúp tổ chức và cấu trúc thông tin để người dùng dễ tìm thấy, hiểu và tương tác với nội dung. IA xác định mối quan hệ giữa các phần nội dung, hệ thống điều hướng và cách tìm kiếm.</p>
<div class="th-note"><b>Ghi chú đính chính Slide 7:</b> Tiêu đề gốc viết trộn tiếng Việt/Anh <i>“Design System Set phòng khách sạn”</i> (nghĩa: Thiết kế hệ thống đặt phòng khách sạn) và dòng <code>ConfirmationWindow</code> dịch nhầm <i>“đơn điện tử hóa học”</i> / <i>“cài đặt thành công phòng”</i> (nghĩa đúng: <b>hóa đơn điện tử</b> và <b>đặt phòng thành công</b>).</div>`,
      visual: {
        kind: "table",
        headers: ["Thành phần UX/UI", "Ẩn dụ trên Slide 10", "Vai trò cụ thể"],
        rows: [
          ["Information Architecture (IA)", "Xương sống — cấu trúc “vô hình”", "Sắp xếp nội dung, phân cấp và quan hệ giữa các phần"],
          ["UI (User Interface)", "“Lớp da” hiển thị", "Giúp phần mềm hấp dẫn, rõ ràng và dễ sử dụng"],
          ["Navigation (Điều hướng)", "Tập hợp yếu tố UI “hữu hình”", "Cho phép người dùng di chuyển trong cấu trúc vô hình của IA"]
        ],
        caption: "Mối quan hệ giữa IA, UI và Navigation (Slide 10)."
      }
    },
    {
      heading: "11.3. Thiết kế giao diện vi mô (Micro-Level): Nhập liệu (Input Design) (Slide 12–16)",
      bodyHtml: `<p><b>Bước 2 — Micro-Level UI Design (Design &amp; Prototype — Slide 12–13)</b></p>
<p>Tập trung vào chi tiết cụ thể: áp dụng nguyên tắc thiết kế (đơn giản, nhất quán), thiết kế bố cục (menu, biểu mẫu, quy tắc xác thực), tạo nguyên mẫu độ trung thực thấp hoặc cao để kiểm tra hành vi/chức năng, và liên kết hành vi với sự kiện (vd: nhấp chuột vào nút). Khi xây dựng Prototype cần thiết kế <b>3 cơ chế</b>: (1) Nhập liệu (<i>Input</i>), (2) Xuất liệu (<i>Output</i>), và (3) Điều hướng (<i>Navigation</i>).</p>
<p><b>1. Thiết kế nhập liệu (Input Design — Slide 14–15)</b></p>
<p>Mục tiêu: thu thập thông tin chính xác một cách đơn giản và dễ dàng. Sáu điều khiển nhập liệu (Types of Inputs) cơ bản:</p>
<ol>
  <li><b>Text Box:</b> Nhập văn bản.</li>
  <li><b>Number Box:</b> Chỉ nhập số.</li>
  <li><b>List Box:</b> Danh sách hiển thị nhiều lựa chọn.</li>
  <li><b>Drop-down List Box:</b> Danh sách thả xuống, tiết kiệm không gian.</li>
  <li><b>Check Box:</b> Chọn <b>một hoặc nhiều</b> mục.</li>
  <li><b>Radio Button:</b> Chỉ chọn <b>một mục duy nhất</b> trong nhóm loại trừ lẫn nhau.</li>
</ol>
<p><b>Bốn nguyên tắc nhập liệu cơ bản (Slide 15):</b></p>
<ul>
  <li><b>Tối thiểu hóa việc nhập liệu (Minimize Keystrokes):</b> Dùng giá trị mặc định, ưu tiên lựa chọn thay vì gõ tay, chỉ hỏi dữ liệu cần thiết (không hỏi lại thông tin hệ thống đã có).</li>
  <li><b>Trạng thái tương tác rõ ràng:</b> Nhãn (label) luôn hiển thị và đặt gần ô nhập liệu; ô nhập cần có thay đổi thị giác khi tương tác (focus/active).</li>
  <li><b>Phản hồi lỗi tức thì (Inline Validation):</b> Báo lỗi ngay tại trường nhập thay vì đợi gửi cả biểu mẫu.</li>
  <li><b>Thu thập dữ liệu tự động:</b> Dùng thiết bị tự động (máy quét mã vạch, RFID) để giảm lỗi; thu thập trực tuyến (<i>Online</i>) hoặc theo lô (<i>Batch</i>) có sẵn.</li>
</ul>
<p><b>Xác thực nhập liệu (Input Validation — Slide 16):</b> Là quá trình kiểm tra dữ liệu để đảm bảo tính chính xác trước khi lưu/xử lý nghiệp vụ (xem 5 loại kiểm tra ở bảng dưới).</p>
<div class="th-note"><b>Ghi chú đính chính Slide 15:</b> Tiêu đề gốc dính chữ <i>“nhập liệucơ bản”</i> (đúng: <b>nhập liệu cơ bản</b>).</div>`,
      visual: {
        kind: "table",
        headers: ["Loại kiểm tra (Validation)", "Mục đích kiểm tra", "Ví dụ"],
        rows: [
          ["Format check (Định dạng)", "Dữ liệu có đúng định dạng quy định không?", "Định dạng ngày tháng, email, SĐT"],
          ["Completeness check (Đầy đủ)", "Các trường bắt buộc đã được điền chưa?", "Họ tên, mật khẩu không để trống"],
          ["Range check (Giới hạn giá trị)", "Giá trị có nằm trong khoảng hợp lệ không?", "Tuổi, số lượng khách đặt phòng"],
          ["Consistency check (Nhất quán)", "Dữ liệu giữa các trường có logic với nhau không?", "Ngày trả phòng ≥ ngày nhận phòng"],
          ["Database check (Cơ sở dữ liệu)", "Đối chiếu sự tồn tại/hợp lệ với CSDL", "Mã khách hàng có tồn tại trong hệ thống không"]
        ],
        caption: "Năm loại kiểm tra xác thực nhập liệu phổ biến (Slide 16)."
      }
    },
    {
      heading: "11.4. Thiết kế xuất liệu (Output), thông báo (Messages) và điều hướng (Navigation) (Slide 17–24)",
      bodyHtml: `<p><b>2. Thiết kế xuất liệu (Output Design — Slide 17–18)</b></p>
<p>Mục tiêu: trình bày thông tin để người dùng hiểu chính xác với nỗ lực tối thiểu. Ba nguyên tắc cơ bản:</p>
<ul>
  <li><b>Hiểu mục đích sử dụng:</b> Báo cáo dùng để tra cứu nhanh hay đọc xuyên suốt từ đầu đến cuối?</li>
  <li><b>Quản lý lượng thông tin (Manage Information Load):</b> Cung cấp vừa đủ, tránh làm người dùng quá tải.</li>
  <li><b>Giảm thiểu sai lệch (Minimize Bias):</b> Cẩn trọng với cách chọn biểu đồ/bảng biểu để không gây hiểu nhầm dữ liệu.</li>
</ul>
<p>Ba nhóm Output chính: <b>Cửa sổ (Windows)</b>, <b>Tin nhắn/Thông báo (Messages)</b> và <b>Báo cáo (Reports)</b>.</p>
<p><b>Thiết kế thông báo (Messages — Slide 19)</b></p>
<p>Là kênh hệ thống phản hồi và giao tiếp với người dùng. Nguyên tắc chung: <b>rõ ràng, ngắn gọn, không dùng từ ngữ tiêu cực hoặc hài hước</b>.</p>
<p><b>3. Thiết kế điều hướng (Navigation Design — Slide 20–21)</b></p>
<p>Mục tiêu: làm hệ thống trở nên đơn giản nhất có thể khi sử dụng. Ba nguyên tắc cơ bản:</p>
<ul>
  <li><b>Ngăn ngừa lỗi (Prevent Mistakes):</b> Hạn chế lựa chọn không hợp lệ, làm mờ (<i>gray out</i>) các lệnh chưa được phép thực thi.</li>
  <li><b>Đơn giản hóa phục hồi (Simplify Recovery):</b> Cung cấp nút <code>Undo</code> (hoàn tác).</li>
  <li><b>Ngữ pháp nhất quán (Consistent Grammar Order):</b> Phổ biến nhất là <b>“Đối tượng – Hành động” (Object–Action)</b> — người dùng chọn đối tượng trước rồi mới chọn hành động áp dụng lên nó.</li>
</ul>
<p>Hai nhóm điều khiển điều hướng chính: <b>Menu</b> (thanh menu, menu thả xuống, menu bật lên, menu tab, thanh công cụ) và <b>Thao tác trực tiếp (Direct Manipulation)</b> (ví dụ: kéo và thả file).</p>
<p><b>Bước 3–4 của quy trình View Layer (Slide 22–24):</b> Sau khi tham khảo các mẫu điều hướng App/Web và công cụ dựng prototype, tiến hành <b>kiểm tra khả năng sử dụng và sự hài lòng</b> với người dùng thực tế để cải tiến, rồi <b>hoàn thiện và lặp lại thiết kế</b> nhằm đảm bảo hiệu quả, trực quan và hỗ trợ đầy đủ chức năng.</p>`,
      visual: {
        kind: "table",
        headers: ["Nhóm", "Loại cụ thể", "Chức năng / Ví dụ minh họa"],
        rows: [
          ["Output (Báo cáo)", "Detail Report (Báo cáo chi tiết)", "Liệt kê chi tiết tất cả các mục"],
          ["Output (Báo cáo)", "Summary Report (Báo cáo tóm tắt)", "Tổng hợp dữ liệu (vd: tổng doanh thu theo tháng)"],
          ["Output (Báo cáo)", "Exception Report (Báo cáo ngoại lệ)", "Chỉ hiển thị mục thỏa điều kiện (vd: hóa đơn quá hạn)"],
          ["Output (Báo cáo)", "Graphs (Đồ thị)", "Trực quan hóa để so sánh hoặc theo dõi xu hướng"],
          ["Message", "Confirmation (Xác nhận)", "“Bạn có chắc muốn xóa không?”"],
          ["Message", "Error (Lỗi)", "Báo lỗi và hướng dẫn rõ cách khắc phục"],
          ["Message", "Delay (Trì hoãn)", "Thông báo hệ thống đang xử lý"],
          ["Message", "Help (Trợ giúp)", "Cung cấp thông tin bổ sung hướng dẫn người dùng"]
        ],
        caption: "Phân loại Outputs (Slide 18) và Messages (Slide 19)."
      }
    },
    {
      heading: "11.5. Liên kết mô hình OOAD với UI và Kịch bản sử dụng (Use Scenario) (Slide 25–44)",
      bodyHtml: `<p><b>Liên kết Use Case → Activity → SSD → UI Design (Slide 25–26)</b></p>
<details class="th-ex">
  <summary>Ví dụ: Use Case “Tạo tài khoản khách hàng”</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>Activity Diagram:</b> Nhập thông tin cá nhân → Nhập địa chỉ → Nhập thẻ tín dụng → Hệ thống xác thực → Tạo tài khoản.</li>
      <li><b>System Sequence Diagram (SSD):</b> <code>createNewCustomer(name, phone, email)</code> → <code>enterAddress(address)</code> → <code>enterCreditCard(cc_info)</code>.</li>
      <li><b>UI Design:</b> Dựa vào SSD thiết kế <b>form đa bước (wizard)</b> hoặc một form dài thu thập dữ liệu theo 3 màn hình: (1) <i>Thông Tin Cá Nhân</i> (Họ tên, SĐT, Email), (2) <i>Địa Chỉ</i> (Địa chỉ, Thành phố, Mã bưu điện, Quốc gia), (3) <i>Thông Tin Thẻ Tín Dụng</i> (Số thẻ, Ngày hết hạn, CVV).</li>
    </ul>
  </div>
</details>
<p><i>(Các slide 27–32 minh họa thiết kế vi mô, đánh giá prototype, Use Case Diagram và User-Interaction Diagram của hệ thống IBS.)</i></p>
<p><b>Quy trình chuẩn thiết kế UX/UI hướng Use Case (Use-Case Driven — Slide 33–34)</b></p>
<p>Mọi quyết định thiết kế đều phải liên kết ngược về các ca sử dụng đã xác định. Năm bước chuẩn:</p>
<ol>
  <li>Phát triển Kịch bản sử dụng (<i>Use Scenario Development</i>).</li>
  <li>Thiết kế Cấu trúc điều hướng (<i>Navigation Structure Design</i>).</li>
  <li>Thiết kế Tiêu chuẩn giao diện (<i>Interface Standards Design</i>).</li>
  <li>Tạo mẫu giao diện (<i>Interface Design Prototyping</i>).</li>
  <li>Đánh giá giao diện (<i>Interface Evaluation</i>).</li>
</ol>
<p><b>Bước 1 — Use Scenario (Kịch bản sử dụng — Slide 35–42)</b></p>
<div class="th-def"><b>Use Scenario:</b> Mô tả các bước người dùng thực hiện để hoàn thành một phần công việc — là <b>một đường đi (path) cụ thể</b> bên trong một Use Case. Kịch bản tập trung vào <i>ai, cái gì, tại sao và ở đâu</i> trong hành vi người dùng, <b>KHÔNG mô tả giải pháp UI</b> như menu hay nút bấm cụ thể.</div>
<p><b>6 thành phần cấu trúc của một kịch bản hiệu quả (Slide 36):</b></p>
<ul>
  <li><b>Chân dung người dùng (Persona):</b> Hình mẫu người dùng mục tiêu.</li>
  <li><b>Ngữ cảnh (Context):</b> Tình huống, môi trường và vị trí địa lý.</li>
  <li><b>Yếu tố kích hoạt (Trigger):</b> Sự kiện thúc đẩy người dùng hành động.</li>
  <li><b>Mục tiêu (Goal):</b> Kết quả cuối cùng mong muốn.</li>
  <li><b>Ma sát / Rào cản (Friction):</b> Trở ngại hoặc hạn chế làm hành trình phức tạp.</li>
  <li><b>Kết quả (Outcome):</b> Sự hoàn thành cuối cùng của nhiệm vụ.</li>
</ul>
<p><b>4 lý do Use Scenario quan trọng (Slide 37):</b> (1) Xây dựng sự đồng cảm, (2) Cung cấp bối cảnh và yếu tố căng thẳng môi trường (vd: đặt xe dưới trời mưa như trút nước), (3) Ngăn ngừa giải pháp UI vội vàng, (4) Xác định trước ma sát thực tế và các ngoại lệ.</p>
<details class="th-ex">
  <summary>Ví dụ 1: Yêu cầu đăng nhập ứng dụng di động (Slide 40)</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>User Story:</b> Người dùng A cần <i>ĐĂNG NHẬP</i> để <i>truy cập ứng dụng</i> (Ai – Cái gì – Tại sao).</li>
      <li><b>Use Case:</b> Đăng nhập (gồm nhiều lựa chọn: Facebook, Twitter, hoặc email).</li>
      <li><b>Use Scenario:</b> Mỗi tùy chọn đăng nhập là một kịch bản riêng (dẫn tới cùng kết quả đăng nhập nhưng đi qua các giao diện khác nhau).</li>
    </ul>
    <p><i>Bài tập tự luyện trên Slide 42:</i> Viết User Story, Use Case và Use Scenario cho kịch bản <i>“Hủy lịch hẹn”</i> trong Use Case <i>“Quản lý lịch hẹn”</i> (tập trung 2–3 kịch bản phổ biến nhất).</p>
  </div>
</details>
<p><b>Flow Chart (Biểu đồ luồng — Slide 43–44):</b> Biểu diễn trực quan chi tiết hơn cho một Use Case/Use Scenario như bản đồ kết nối màn hình. <i>Hạn chế:</i> Không nên dùng Flow Chart làm tài liệu cho các trường hợp quá phức tạp (nhiều màn hình, nhiều tham số điều hướng) vì sơ đồ sẽ trở nên quá lớn và khó hiểu.</p>
<div class="th-note"><b>Ghi chú đính chính Slide 42–43:</b> Hai slide gốc viết nhầm <i>“Use Senario”</i> — thuật ngữ đúng là <b>Use Scenario</b>.</div>`,
      visual: {
        kind: "table",
        headers: ["Khái niệm", "Trọng tâm mô tả", "Quan hệ với nhau"],
        rows: [
          ["User Story", "Giá trị kinh doanh / lợi ích (ngắn gọn: Ai, Cái gì, Tại sao)", "Thường quan hệ 1–1 với Use Case; nếu quá lớn thì tách thành nhiều Use Case"],
          ["Use Case", "Tập các bước tương tác giữa người dùng và hệ thống để đạt mục tiêu", "Một Use Case có thể chứa nhiều đường dẫn (nhiều kịch bản)"],
          ["Use Scenario", "Một đường dẫn tuyến tính cụ thể qua một nhánh của Use Case", "Là cầu nối giữa nghiên cứu người dùng và thiết kế UI trực quan"]
        ],
        caption: "So sánh User Story, Use Case và Use Scenario (Slide 38–39)."
      }
    },
    {
      heading: "11.6. Cấu trúc điều hướng (Navigation Structure) và Tiêu chuẩn giao diện (Interface Standards) (Slide 45–51)",
      bodyHtml: `<p><b>Bước 2 — Thiết kế Cấu trúc điều hướng (Navigation Structure — Slide 45–48)</b></p>
<p>Là hệ thống các yếu tố kết nối giúp người dùng hiểu mình đang ở đâu, khám phá nội dung và hoàn thành nhiệm vụ hiệu quả. Dựa trên nguyên tắc Kiến trúc thông tin (IA), Navigation Structure nhấn mạnh 4 yếu tố: <b>hệ thống phân cấp rõ ràng</b>, <b>vị trí nhất quán</b>, <b>nhãn mô tả</b> và <b>phản hồi trực quan</b>. Một thiết kế điều hướng tốt phải <i>rõ ràng, đơn giản, nhất quán, trực quan</i> và phù hợp với độ phức tạp nội dung cũng như mục tiêu người dùng.</p>
<p><b>3 mẫu điều hướng khi vẽ sơ đồ luồng (Slide 48):</b></p>
<ol>
  <li><b>Phân cấp:</b> Điều hướng lên/xuống dạng cây (vd: menu chính → menu phụ).</li>
  <li><b>Ngang hàng:</b> Di chuyển giữa các màn hình cùng cấp (vd: chuyển qua lại các tab).</li>
  <li><b>Biểu đồ luồng (từng bước):</b> Nhiệm vụ có thứ tự xác định (vd: thanh toán nhiều bước).</li>
</ol>
<p><b>Bước 3 — Thiết kế Tiêu chuẩn giao diện (Interface Standards Design — Slide 49–51)</b></p>
<p>Là tập hợp quy tắc, thành phần trực quan và hướng dẫn kỹ thuật đảm bảo tính nhất quán và dễ sử dụng trên mọi nền tảng. Ba nguyên tắc quan trọng:</p>
<ul>
  <li><b>Tính nhất quán (Consistency):</b> Đồng nhất hình ảnh, biểu tượng và điều hướng trên mọi màn hình.</li>
  <li><b>Lấy người dùng làm trung tâm (User-Centered Design):</b> Dựa trên thói quen, hành vi và nhu cầu thực tế.</li>
  <li><b>Đơn giản hóa (Simplicity):</b> Giảm chi tiết thừa, tập trung vào nội dung và chức năng chính.</li>
</ul>
<div class="th-def">
  <p><b>5 thành phần tiêu chuẩn giao diện (Slide 50–51):</b></p>
  <ul>
    <li><b>Interface Metaphor (Ẩn dụ giao diện):</b> Mượn khái niệm quen thuộc từ thế giới thực làm mô hình hệ thống (vd: giỏ hàng, desktop).</li>
    <li><b>Interface Objects:</b> Tên gọi thống nhất cho các đối tượng giao diện chính.</li>
    <li><b>Interface Actions:</b> Các lệnh và hành động phổ biến.</li>
    <li><b>Interface Icons:</b> Sử dụng biểu tượng nhất quán, ưu tiên icon phổ biến đã quen thuộc.</li>
    <li><b>Interface Template &amp; UI Kit:</b> Bố cục, bảng màu và bộ thành phần UI dùng chung cho tất cả màn hình.</li>
  </ul>
</div>`,
      visual: {
        kind: "table",
        headers: ["Cấu trúc dẫn đường", "Đặc điểm luồng di chuyển", "Ngữ cảnh phù hợp"],
        rows: [
          ["Phân cấp (Hierarchical)", "Logic dạng cây từ danh mục lớn đến chi tiết", "Website, thương mại điện tử, blog"],
          ["Tuần tự (Sequential)", "Quy trình từng bước được định trước", "Hướng dẫn, thanh toán, trình cài đặt (wizard)"],
          ["Ma trận (Matrix / Phi tuyến)", "Điều hướng tự do theo từ khóa, danh mục, mục nổi bật", "Dashboard dữ liệu phức tạp, trang tin tức, bộ lọc"],
          ["Xã hội (Social)", "Dựa vào sự tham gia cộng đồng và nội dung người dùng tạo", "Mạng xã hội, nền tảng cộng đồng"]
        ],
        caption: "Bốn loại cấu trúc dẫn đường (Slide 47)."
      }
    },
    {
      heading: "11.7. Tạo mẫu (Prototyping), Độ trung thực (Fidelity) và Công cụ thiết kế (Slide 52–65)",
      bodyHtml: `<p><b>Bước 4 — Prototyping (Tạo mẫu giao diện — Slide 52–53)</b></p>
<div class="th-def"><b>Prototype:</b> Là mô phỏng tương tác của sản phẩm, thu hẹp khoảng cách giữa ý tưởng trừu tượng và trải nghiệm hữu hình để kiểm tra/tinh chỉnh hành trình người dùng trước khi lập trình chính thức.</div>
<p><b>4 đặc điểm chính của Prototype:</b> (1) <b>Biểu diễn</b> (mô phỏng hình thức, chức năng, cảm nhận), (2) <b>Tính tương tác</b> (nhấp nút, nhập dữ liệu, trải nghiệm quy trình), (3) <b>Độ trung thực</b> (từ thấp đến cao tùy giai đoạn), (4) <b>Lặp đi lặp lại</b> (chu trình xây dựng → thử nghiệm → tinh chỉnh).</p>
<p><b>Các dạng Medium-Fidelity Prototyping cụ thể (Slide 55, 57)</b></p>
<ul>
  <li><b>Mockup (Bản mô phỏng):</b> Hình ảnh tĩnh trực quan — khác <i>wireframe</i> (tập trung cấu trúc &amp; luồng) ở chỗ mockup đã bổ sung <b>màu sắc, kiểu chữ, hình ảnh và kiểu dáng</b> gần thiết kế cuối.</li>
  <li><b>Computer-based simulation:</b> Mô phỏng động một số (không phải tất cả) tính năng của hệ thống.</li>
  <li><b>Wizard-of-Oz prototyping:</b> Kiểm thử một hệ thống chưa thực sự tồn tại (con người đóng vai hậu trường xử lý) để kiểm chứng ý tưởng mà không cần code toàn bộ.</li>
  <li><b>Slide shows &amp; video prototyping:</b> Dùng đa phương tiện/slide mô phỏng kịch bản chuyển cảnh của bảng phân cảnh.</li>
</ul>
<p><b>Công cụ thiết kế và tạo mẫu bằng AI (Slide 62–63)</b></p>
<ul>
  <li><b>Nền tảng phổ biến:</b> <b>Figma</b> (web, có app Mac &amp; Windows), <b>Sketch</b> (chỉ dành cho macOS), <b>Adobe XD</b> (Mac &amp; Windows), <b>InVision Studio</b> (Mac &amp; Windows).</li>
  <li><b>Công cụ AI hỗ trợ tạo mẫu:</b> <b>Visily</b> (chuyển bản phác thảo vẽ tay thành wireframe và nguyên mẫu); <b>Uizard</b> (dùng máy học biến ý tưởng thiết kế thành giao diện hoàn chỉnh).</li>
  <li><b>6 ưu điểm của Figma (Slide 63):</b> (1) Khả năng tương thích cao, (2) Tính cộng tác cao, (3) Hệ sinh thái plugin mạnh mẽ, (4) Thiết kế nhiều layout trong một sản phẩm, (5) Xuất đa dạng file ảnh sắc nét, (6) Hỗ trợ lưu trữ đám mây.</li>
</ul>
<div class="th-note"><b>Ghi chú đính chính Slide 54, 58, 59, 62:</b> Slide 54 ghi <i>“Windows Layout Diagram”</i> (tên chuẩn là <b>Window Layout Diagram</b>); Slide 58 có cụm dịch lỗi <i>“khi họ có hiểu chắc về chúng là gì sẽ”</i> (ý: khi nhóm đã nắm chắc thiết kế và cần kiểm thử người dùng thật hoặc trình duyệt cuối); Slide 59 ghi <i>“Vi dụ”</i> (Ví dụ); Slide 62 dính chữ <i>“Macvà”</i> (Mac và). Slide 64–65 là trang hình ảnh/kết thúc không có văn bản kỹ thuật mới. Bộ slide gốc L11 kết thúc sau Bước 4 (Prototyping &amp; công cụ) và không có mục riêng cho Bước 5 (<i>Interface Evaluation</i> — nội dung đánh giá khả năng sử dụng đã đề cập ở Slide 24 và Slide 28).</div>`,
      visual: {
        kind: "table",
        headers: ["Mức độ trung thực", "Đặc điểm &amp; Dạng tiêu biểu", "Mục đích sử dụng chính"],
        rows: [
          ["Low-Fidelity (Low-Fi)", "Bản phác nhanh: Storyboard (vẽ tay luồng màn hình), Window Layout Diagram (tĩnh), wireframe", "Hình dung nhanh cấu trúc, luồng màn hình và ý tưởng ban đầu"],
          ["Medium-Fidelity (Mid-Fi)", "Mockup (màu sắc, chữ, hình ảnh tĩnh), Computer-based simulation, Wizard-of-Oz, Slide show &amp; video prototype", "Đánh giá tính nhất quán trực quan và thử nghiệm ý tưởng khi chưa code đủ tính năng"],
          ["High-Fidelity (Hi-Fi)", "Tương tác đầy đủ, gần sản phẩm thật (Executable Prototype: nhấn nút, nhập liệu giả)", "Kiểm thử với người dùng thực và xin phê duyệt thiết kế cuối cùng từ Stakeholders"]
        ],
        caption: "So sánh ba mức độ trung thực (fidelity) của Prototype (Slide 52–61)."
      }
    }
  ],
  examTraps: [
    "<b>UI ≠ chỉ là đồ họa đẹp:</b> Giao diện phải gắn với UX; trong Layered Architecture, <b>Presentation Layer</b> nằm trên cùng, chỉ giao tiếp với lớp liền dưới và <b>view objects KHÔNG chứa logic nghiệp vụ hay mã truy cập dữ liệu</b>.",
    "<b>Check Box vs Radio Button:</b> Check Box cho phép chọn <b>một hoặc nhiều</b> mục; Radio Button chỉ chọn <b>một mục duy nhất</b> trong nhóm loại trừ lẫn nhau.",
    "<b>Phân biệt 5 loại Input Validation:</b> Format (định dạng), Completeness (bắt buộc không rỗng), Range (khoảng giá trị), Consistency (logic giữa các trường), Database (đối chiếu tồn tại/hợp lệ trong CSDL).",
    "<b>Consistent Grammar Order:</b> Nguyên tắc điều hướng phổ biến là <b>Object–Action</b> (chọn đối tượng trước, hành động sau); phòng lỗi bằng <i>gray out</i> (làm mờ lệnh không hợp lệ) và hỗ trợ phục hồi bằng <code>Undo</code>.",
    "<b>IA vs UI vs Navigation:</b> IA là xương sống “vô hình” tổ chức thông tin; UI là “lớp da” hiển thị; Navigation là tập hợp yếu tố UI “hữu hình” giúp di chuyển bên trong IA.",
    "<b>User Story vs Use Case vs Use Scenario:</b> User Story nhấn mạnh <i>Ai – Cái gì – Tại sao</i> (giá trị); Use Case là tập bước tương tác có thể có nhiều đường đi; Use Scenario là <b>một đường đi cụ thể</b> và <b>không đề cập nút bấm/menu UI</b>.",
    "<b>Wireframe vs Mockup vs Hi-Fi Prototype:</b> Wireframe tập trung cấu trúc &amp; luồng; Mockup thêm màu sắc, kiểu chữ, hình ảnh (vẫn tĩnh); Hi-Fi / Executable Prototype tương tác gần như sản phẩm thật (tốn công hơn, dùng khi cần test thật hoặc chốt duyệt).",
    "<b>Wizard-of-Oz prototyping:</b> Phương pháp kiểm thử một hệ thống <i>chưa tồn tại</i> để thử ý tưởng mà không cần cài đặt thật.",
    "<b>Lưu ý nền tảng công cụ:</b> <b>Sketch</b> chỉ chạy trên <b>macOS</b> (Figma, Adobe XD, InVision Studio hỗ trợ Mac &amp; Windows). Visily chuyển phác thảo vẽ tay thành wireframe/prototype; Uizard dùng ML tạo giao diện từ ý tưởng.",
    "<b>Các lỗi chính tả/dịch máy trong slide gốc:</b> Slide 3 ghi <i>CML</i> (đúng: <b>CLI</b>), Slide 7 ghi <i>Design System Set phòng</i> &amp; <i>đơn điện tử hóa học</i> (hóa đơn điện tử), Slide 42–43 ghi <i>Use Senario</i> (Use Scenario), Slide 54 ghi <i>Windows Layout Diagram</i> (Window Layout Diagram)."
  ]
});
