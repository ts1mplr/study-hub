window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 3,
  title: "Mô hình hóa nghiệp vụ & Phân tích yêu cầu",
  slide: "Slide L03 · Đầy đủ",
  pages: "102 slides",
  shortChapter: 3,
  quizChapter: 3,
  summary: "Từ Mô hình hóa nghiệp vụ (Business Modeling) đến Kỹ nghệ yêu cầu (Requirements Engineering) và BPMN: Business Model Canvas, Value Proposition, phân biệt Capability – Function – Process, Business Rules/Actors/Events/Information, hệ thống phân cấp 4 tầng yêu cầu BABOK 3.0 (Business, Stakeholder, Solution FR/NFR, Transition), quy tắc 1-10-100, User Story vs Use Case Diagram, 4 pha Requirements Engineering (Elicitation, Analysis/Traceability/Negotiation/MoSCoW/Kano, Specification/SRS IEEE 830-1984 kèm ví dụ đầy đủ OOMS, Validation vs Verification), chuyển đổi FR → Use Case, và phụ lục BPMN 2.0.2 (ISO/IEC 19510).",
  sections: [
    {
      heading: "3.1. Nền tảng Mô hình hóa Nghiệp vụ (Business Modeling) (Slide 1–12)",
      bodyHtml: `<div class="th-def"><b>Tại sao cần Business Modeling? (Slide 3–4):</b> Chức năng phần mềm không tự xuất hiện mà xuất phát từ cách doanh nghiệp tạo giá trị và giải quyết vấn đề. Không thể mở đầu dự án bệnh viện ngay bằng <i>Book Appointment</i> mà chưa hiểu dịch vụ, khách hàng, quy trình khám và mục tiêu kinh doanh. <b>Business Modeling là cầu nối từ Business Reality đến System Requirements.</b></div>
<p><b>Business Modeling giải quyết 7 câu hỏi:</b> Doanh nghiệp tồn tại để làm gì? Tạo giá trị cho ai? Cần năng lực nào? Thực hiện quy trình nào? Ai tham gia? Thông tin nào được tạo/dùng? Quy tắc kinh doanh nào chi phối? (<i>Goals, Value, Capability, Process, People, Information, Rules</i>).</p>
<div class="th-thm"><b>Business Modeling vs System Modeling (Slide 5):</b>
<ul>
  <li><b>Business Modeling:</b> mô hình hóa cách <i>doanh nghiệp</i> hoạt động và tạo giá trị. <i>(VD: Khách đặt lịch → lễ tân kiểm tra lịch → bác sĩ khám → thanh toán).</i></li>
  <li><b>System Modeling:</b> mô hình hóa cách <i>phần mềm / kiến trúc kỹ thuật</i> thực thi quy trình đó. <i>(VD: Search Doctor → Check Availability → Create Appointment → Payment).</i></li>
</ul>
Hai mô hình có quan hệ nhưng <b>không đồng nhất</b> — không thể biến trực tiếp Business Function thành System Function!</div>
<p><b>Nhìn doanh nghiệp như một System (Slide 7–8):</b> Gồm 8 yếu tố: <i>Goal/Purpose, Boundary, Actors, Event, Processes, Information, Relationships, Environment</i>. Tuân theo <b>5 câu hỏi cốt lõi</b>:</p>
<ol>
  <li><b>WHY?</b> → Business Goals</li>
  <li><b>WHO?</b> → Stakeholders / Actors</li>
  <li><b>WHAT VALUE?</b> → Value Proposition / Value Stream</li>
  <li><b>WHAT CAPABILITY?</b> → Business Capabilities</li>
  <li><b>HOW?</b> → Business Processes</li>
</ol>
<p><b>Business Goals, Business Model Canvas &amp; Value Proposition (Slide 9–12):</b></p>
<ul>
  <li><b>Business Goals (Slide 9):</b> Nguồn gốc quan trọng của yêu cầu. Chuỗi suy diễn Pet Clinic: <i>Goal</i> (Giảm thời gian chờ) → <i>Need</i> (Khách biết lịch bác sĩ trống) → <i>System Requirement</i> (Hệ thống phải hiển thị các khung giờ hẹn còn trống).</li>
  <li><b>Business Model Canvas 9 khối (Slide 10–11):</b> Phía khách hàng (5 khối: <i>Customer Segments → Value Proposition → Channels → Customer Relationships → Revenue Streams</i>) và phía vận hành (4 khối: <i>Key Partners, Key Activities, Key Resources, Cost Structure</i>). <i>Ví dụ Pet Clinic:</i> Customer = Pet owners; Value = dịch vụ thú y thuận tiện &amp; tin cậy; Revenue = khám + điều trị + thuốc; Key Activities = hẹn, chẩn đoán, điều trị.</li>
  <li><b>Value Proposition (Slide 12):</b> <i>Customer Job</i> (đưa thú cưng đi khám) + <i>Pain</i> (không biết bác sĩ nào trống) + <i>Gain</i> (đặt nhanh, biết trước giờ) → <i>Value Proposition</i> (lịch hẹn thuận tiện &amp; chăm sóc thú y) → cầu nối <code>Value → Business Need → System Requirement</code>.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Lý thuyết / Lĩnh vực", "Đóng góp cho Business Modeling (Slide 6)"],
        rows: [
          ["Organization Theory", "Cấu trúc và vai trò"],
          ["Strategic Management", "Strategy và Goals"],
          ["Business Model Theory", "Cách tạo và thu giá trị"],
          ["BPM (Business Process Management)", "Business Processes"],
          ["Enterprise Architecture", "Liên kết các lớp doanh nghiệp"],
          ["Systems Thinking", "Quan hệ và tính toàn thể"]
        ],
        caption: "Cơ sở lý thuyết đa ngành của Business Modeling (Slide 6)"
      }
    },
    {
      heading: "3.2. Capability, Function, Process, Rules, Actors, Events và Information (Slide 13–21)",
      bodyHtml: `<p><b>Bộ ba cốt lõi trong mô hình hóa doanh nghiệp (Slide 13–16):</b></p>
<ul>
  <li><b>Business Capability (Slide 13):</b> Những gì tổ chức làm để tạo giá trị, độc lập với <i>cách thức, địa điểm hay người thực hiện</i>. Đặc điểm: tập trung vào “Cái gì”, <b>tính ổn định cao</b>, cấu trúc phân cấp (domain → sub-capability). <i>Business Capability Map</i> giúp xác định IS cần hỗ trợ hoặc nâng cao năng lực nào.</li>
  <li><b>Business Function (Slide 14):</b> Hoạt động liên tục hoặc nhóm quy trình/phòng ban. Chia thành <b>Core Functions</b> (tạo doanh thu trực tiếp: vận hành, bán hàng, tiếp thị) và <b>Support Functions</b> (hỗ trợ gián tiếp: nhân sự, CNTT, tài chính). <i>VD Pet Clinic: Customer Management, Clinical Services, Billing, Reporting.</i></li>
  <li><b>Business Process (Slide 15):</b> Chuỗi nhiệm vụ kết nối nhau để tạo outcome/giá trị. Thường có 6 yếu tố: <i>Trigger, Activities, Actors/Roles, Decisions, Information, Outcome</i>.</li>
</ul>
<p><b>Business Rules (Slide 17):</b> Chính sách, ràng buộc hoặc hướng dẫn chi phối cách hoạt động và ra quyết định.</p>
<ul>
  <li><i>Ví dụ Bệnh viện:</i> Mỗi bác sĩ tối đa 20 appointment/ngày; khách xác nhận trước 24 giờ; hóa đơn vượt ngưỡng cần manager phê duyệt; chỉ bác sĩ được phân quyền mới sửa hồ sơ điều trị.</li>
  <li><i>Ví dụ Bán hàng:</i> Đơn hàng &gt; 500 USD giảm 10%; giảm giá &gt; 10% cần quản lý bán hàng duyệt; khách từ 21 tuổi mới xem đồ uống có cồn.</li>
</ul>
<p><b>Phân biệt Stakeholder, Business Actor và System Actor (Slide 18):</b></p>
<ul>
  <li><b>Stakeholder:</b> người / tổ chức có lợi ích hoặc bị ảnh hưởng.</li>
  <li><b>Business Actor:</b> chủ thể tham gia vào hoạt động của business.</li>
  <li><b>System Actor:</b> chủ thể tương tác <i>trực tiếp</i> với system (quan trọng khi sang Use Case Modeling).</li>
</ul>
<p><b>Business Event (Slide 19):</b> Sự thay đổi trạng thái trong quy trình kinh doanh, chia 3 loại: (1) <b>Hoạt động vận hành</b> (nhận đơn, vận chuyển, sản xuất lô hàng, xử lý thanh toán); (2) <b>Sự kiện thông tin</b> (lập báo cáo quý, cập nhật hạn mức tín dụng, ghi nhật ký kiểm toán); (3) <b>Sự kiện quản lý / ra quyết định</b> (phê duyệt hợp đồng NCC, đổi mô hình định giá, chỉnh ngưỡng đặt lại tồn kho).</p>
<p><b>Business Information (Slide 20–21):</b> Chuỗi <code>Business Process → creates/uses → Business Information → System Data (ERD/Class Diagram)</code>. Cần xác định 5 khía cạnh: <b>Business Object</b> (thực thể cần theo dõi), <b>Information flow</b> (luân chuyển giữa phòng ban/hệ thống/đối tác), <b>Information ownership</b> (ai chịu trách nhiệm chính), <b>Information usage</b> (quyền CRUD), và <b>Information lifecycle</b> (từ lúc sinh ra đến khi hủy bỏ).</p>`,
      visual: {
        kind: "table",
        headers: ["Khái niệm", "Câu hỏi cốt lõi", "Focus", "Độ ổn định", "Ví dụ (Slide 16)"],
        rows: [
          ["Business Capability", "Chúng ta có thể làm gì?", "Chiến lược &amp; Tiềm năng", "Cao (hiếm khi đổi trừ khi đổi mô hình KD)", "Xử lý thanh toán kỹ thuật số"],
          ["Business Function", "Ai quản lý nó?", "Cơ cấu &amp; Ngân sách", "Bán ổn định (đổi khi tái cấu trúc)", "Phòng Tài chính / Kế toán"],
          ["Business Process", "Chúng ta làm điều đó như thế nào?", "Vận hành &amp; Luồng", "Động (đổi thường xuyên khi tối ưu/tự động hóa)", "Quẹt thẻ → Kiểm tra số dư → Trừ tiền → Cấp biên lai"]
        ],
        caption: "So sánh Business Capability, Business Function và Business Process (Slide 16)"
      }
    },
    {
      heading: "3.3. Khái niệm Yêu cầu, Phân cấp BABOK 3.0 và Quy tắc 1-10-100 (Slide 22–34)",
      bodyHtml: `<div class="th-def"><b>Định nghĩa Requirement (IIBA / IEEE / BABOK 3.0 — Slide 24):</b> <i>“Requirement is a usable representation of a need.”</i> — Yêu cầu là biểu diễn có thể sử dụng được của một nhu cầu; là khả năng phải được đáp ứng để giải quyết nhiệm vụ hoặc đạt mục tiêu. Yêu cầu <b>không tự xuất phát từ ý tưởng của developer</b> mà phải bắt nguồn từ business/stakeholder.</div>
<p><b>Chi tiết 4 tầng yêu cầu theo chuẩn BABOK 3.0 (Slide 25–31):</b></p>
<ul>
  <li><b>1. Business Requirements (Slide 26):</b> Nhu cầu, mục tiêu, ràng buộc tổng thể cấp doanh nghiệp. <i>VD: Cải thiện xử lý đơn; áp dụng ERP trước 1/2022; giảm 10% sai sót đơn hàng; tăng 30% doanh thu; giảm lỗi y tế.</i></li>
  <li><b>2. Stakeholder Requirements (Slide 27):</b> Nhu cầu và ràng buộc của từng nhóm bên liên quan. <i>VD: HR (tuyển dụng 5 vòng, xét lương 2 lần/năm, tự động gia hạn HĐ); CSKH (theo dõi tương tác, xuất đúng mẫu); Sales (kiểm tra doanh số khách theo tháng/quý/năm).</i></li>
  <li><b>3. Solution Requirements (Slide 28–30):</b> Cầu nối giữa mục tiêu kinh doanh và thiết kế kỹ thuật chi tiết, gồm 2 loại:
    <ul>
      <li><b>Yêu cầu chức năng (Functional Requirements — FR):</b> hệ thống phải làm <i>cái gì</i> (đăng nhập bằng username/password, tìm sản phẩm theo tên/danh mục, tạo báo cáo bán hàng). Để mô tả chính xác phải liệt kê <i>tất cả các kịch bản</i> tương tác.</li>
      <li><b>Yêu cầu phi chức năng (Non-Functional Requirements — NFR):</b> hệ thống thực hiện nhiệm vụ <i>như thế nào</i> (hiệu năng 1.000 giao dịch/giây; khả dụng/thân thiện; độ tin cậy uptime 99,9%; bảo mật mã hóa khi truyền và lưu trữ; ràng buộc giao diện, vận hành, bảo trì, tính di động).</li>
    </ul>
  </li>
  <li><b>4. Transition Requirements (Slide 31):</b> Năng lực tạm thời chỉ cần để <b>chuyển từ trạng thái hiện tại sang trạng thái tương lai</b>, không còn cần sau khi chuyển đổi hoàn tất. <i>VD: 3 buổi đào tạo người dùng cuối; khách hàng chạy test case 2 lần trước khi đưa vào sử dụng.</i></li>
</ul>
<p><b>Tại sao yêu cầu quan trọng? (Slide 32–33):</b> Hệ thống thất bại thường không vì lập trình kém mà vì <i>xây đúng thứ không thực sự cần</i>. Requirements giúp: xác định phạm vi, giảm chi phí làm lại, cải thiện giao tiếp, làm cơ sở kiểm thử, lập kế hoạch chính xác và quản lý rủi ro.</p>
<div class="th-note"><b>The 1-10-100 Rule &amp; đính chính số liệu trên Slide 33:</b> Chi phí sửa lỗi tăng theo cấp số nhân nếu phát hiện muộn! Phần chữ trên Slide 33 ghi: <b>1 USD</b> (xác định yêu cầu) → <b>5 USD</b> (thiết kế) → <b>10 USD</b> (lập trình) → <b>20 USD</b> (thử nghiệm) → <b>200 USD</b> (sau khi giao hệ thống). Riêng hình minh họa đính kèm trên cùng slide ghi chuỗi <code>1-2 → 5 → 10 → 20 → 50 → 200</code> (tương ứng Requirements, Design, Coding, Unit Test, Acceptance Test, Maintenance), còn tiêu đề dùng tên gọi kinh điển “1-10-100 Rule”. Dù theo thang nào, bài học cốt lõi vẫn là phát hiện lỗi ở pha yêu cầu rẻ hơn hàng chục đến hàng trăm lần so với sau khi bàn giao.</div>
<p><b>6 vấn đề chính thường gặp với yêu cầu (Slide 34):</b> (1) Mơ hồ, thiếu chi tiết; (2) Stakeholders khó biểu đạt đúng nhu cầu; (3) Bất đồng ngôn ngữ giữa kỹ thuật và nghiệp vụ; (4) Yêu cầu mâu thuẫn hoặc chồng chéo; (5) Thiếu sót (quên NFR hoặc luồng ngoại lệ); (6) Thay đổi không kiểm soát (<b>Scope Creep</b>).</p>`,
      visual: {
        kind: "table",
        headers: ["Cấp độ BABOK 3.0", "Câu hỏi trả lời", "Vai trò / Tính chất (Slide 25–31)"],
        rows: [
          ["1. Business Requirements", "Tại sao cần làm?", "Mục tiêu, kết quả và ràng buộc tổng thể cấp doanh nghiệp"],
          ["2. Stakeholder Requirements", "Ai cần làm gì?", "Nhu cầu, kỳ vọng của từng nhóm bên liên quan để đạt BR"],
          ["3. Solution Requirements (FR &amp; NFR)", "Hệ thống phải có gì?", "Đặc tính chức năng (FR) và thuộc tính chất lượng / ràng buộc (NFR)"],
          ["4. Transition Requirements", "Làm sao chuyển sang trạng thái mới?", "Năng lực tạm thời (đào tạo, chuyển dữ liệu, chạy thử); không cần sau go-live"]
        ],
        caption: "Hệ thống phân cấp 4 tầng yêu cầu theo chuẩn BABOK 3.0 (Slide 25–31)"
      }
    },
    {
      heading: "3.4. Mô hình hóa Yêu cầu: User Story và Use Case (Slide 35–53)",
      bodyHtml: `<p><b>Tư duy mô hình hóa yêu cầu (Slide 36–38):</b></p>
<ul>
  <li><b>Goal → Need → Requirement → Function (Slide 37):</b> <i>VD:</i> Business Goal (tăng hiệu quả đặt lịch) → Business Need (giảm thời gian đặt lịch) → System Requirement (cho phép tìm slot trống) → Function (tìm kiếm slot có sẵn).</li>
  <li><b>Stakeholder Theory &amp; Viewpoint (Slide 38):</b> Không lấy yêu cầu từ một người đại diện duy nhất. Ví dụ Clinic phải xét 6 góc nhìn: <i>Customer, Doctor, Receptionist, Manager, IT/Admin, Regulatory</i> — rồi tích hợp thành một tập yêu cầu nhất quán.</li>
  <li><b>7 Views của Requirements Modeling (Slide 46):</b> Stakeholder View, Goal View, Context View, Functional View, Behavioral View, Information View, Constraint/NFR View.</li>
</ul>
<p><b>Kỹ thuật 1 — User Story / User Story Card (Slide 39–42):</b></p>
<ul>
  <li>Mô tả ngắn gọn, không chính thức bằng ngôn ngữ tự nhiên theo góc nhìn người dùng cuối. Hợp với Agile sprint, MVP, prototype hoặc tính năng đơn giản.</li>
  <li><b>Định dạng chuẩn:</b> <code>“Là [Vai trò], tôi muốn [Mục tiêu], để [Lợi ích].”</code> (nên dùng vai trò cụ thể thay vì “người dùng” chung chung).</li>
  <li><i>Ví dụ:</i> “Là người mua sắm trực tuyến, tôi muốn lưu sản phẩm để mua sau, để có thể xem lại mà không cần tìm kiếm lại.”</li>
  <li><b>5 ưu điểm (Slide 42):</b> tập trung người dùng; tăng linh hoạt thích ứng; đơn giản/dễ hiểu cho cả phi kỹ thuật; hỗ trợ phát triển gia tăng; khuyến khích sáng tạo (tập trung “cái gì” và “tại sao”, không áp đặt “cách làm”).</li>
</ul>
<p><b>Kỹ thuật 2 — Use Case và Use Case Diagram UML (Slide 43–52):</b></p>
<ul>
  <li><b>6 thành phần cốt lõi (Slide 44):</b> <b>Actor</b>, <b>Goal</b>, <b>Scenarios / Flow of Events</b> (gồm <i>Basic Flow / Happy Path</i>, <i>Alternative Flows</i>, <i>Exception Flows</i>), <b>Preconditions</b> (điều kiện trước khi bắt đầu) và <b>Postconditions</b> (điều kiện sau khi hoàn tất).</li>
  <li><b>Lợi ích (Slide 47):</b> dễ hiểu, xác minh cách hiểu của lập trình viên, đặt yêu cầu trong ngữ cảnh (xác định user, interface, thứ tự logic), hỗ trợ kiểm tra độ đầy đủ và thỏa thuận với khách hàng.</li>
  <li><b>4 phần tử của UML Use Case Diagram (Slide 48):</b> <i>System Boundary Box</i>, <i>Use Cases</i> (hình elip), <i>Associations</i> (đường nối Actor–UC), <i>Relationships</i>: <code>&lt;&lt;include&gt;&gt;</code> (chức năng bắt buộc phải gọi) và <code>&lt;&lt;extend&gt;&gt;</code> (hành vi mở rộng tùy chọn).</li>
  <li><b>Ví dụ ATM (Slide 49–51):</b> Actors gồm <i>Bank Customer</i>, <i>Bank Consortium</i>, <i>Cashier</i>, <i>Maintenance Crew</i>; Use Cases gồm <i>Withdraw Cash, Deposit Funds, Transfer Funds, Maintain ATM</i>. Cấu trúc <i>Use-Case Model</i> gồm <b>Use-Case-Model Survey</b> (mô tả tổng quan + danh sách actor/UC) và đặc tả từng UC (brief description + flow of events).</li>
</ul>
<details class="th-ex"><summary>Minh họa đối thoại 2 chiều (Slide 50): Kịch bản Withdraw Cash tại ATM</summary><div class="th-ex-body">
<p>Một đường association trên sơ đồ đại diện cho <b>toàn bộ hộp thoại 2 chiều</b>:</p>
<p><code>Insert Card → Approve card → Enter PIN → Approve PIN → Enter account, amount → Transmit request (Bank Consortium) → Send back approval → Dispense cash → Ask for Receipt → Printed receipt → Return bank card</code>.</p>
</div></details>
<div class="th-thm"><b>Chú ý vàng về Use Case Model (Slide 52):</b> Phần quan trọng nhất của mô hình ca sử dụng là <b>VĂN BẢN</b>, không phải hình elip và mũi tên! <b>Hơn 75% nỗ lực</b> trong nắm bắt yêu cầu là viết mô tả chi tiết luồng sự kiện (flow of events) của từng use case.</div>
<p><b>So sánh và kết hợp User Story vs Use Case (Slide 53):</b> Dùng <i>User Story</i> để nắm bắt nhanh, linh hoạt trong Agile; dùng <i>Use Case</i> khi logic phức tạp, nhiều actor hoặc cần tài liệu kỹ thuật/tuân thủ chi tiết (SRS). Có thể dùng <b>song song</b>: User Story để quản lý backlog, Use Case để đặc tả luồng xử lý bên trong.</p>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Business Process", "Use Case (Slide 45)"],
        rows: [
          ["Góc nhìn", "Business", "System"],
          ["Thành phần", "Con người + tổ chức + hệ thống", "Actor ↔ System"],
          ["Nội dung mô tả", "Workflow nghiệp vụ", "System interaction (tương tác hệ thống)"],
          ["Ký pháp thường dùng", "BPMN", "UML Use Case"],
          ["Thuộc lớp", "Business Architecture", "Requirements / System Analysis"]
        ],
        caption: "Không nhầm Business Process với System Use Case (Slide 45)"
      }
    },
    {
      heading: "3.5. Chất lượng Yêu cầu và Kỹ thuật Khai thác (Elicitation) (Slide 54–60)",
      bodyHtml: `<p><b>Chất lượng yêu cầu (Requirements Quality — Slide 54–55):</b></p>
<ul>
  <li><i>Ví dụ kém:</i> “System phải nhanh.” (không rõ bao nhiêu, điều kiện nào, đo ra sao).</li>
  <li><i>Ví dụ tốt:</i> “Hệ thống phải phản hồi trang dưới 2 giây đối với 95% các yêu cầu, khi có tối đa 1.000 người dùng đồng thời (Concurrent Users).”</li>
  <li><b>4 tiêu chí cốt lõi (Slide 55):</b> <b>Unambiguous</b> (chỉ một cách hiểu), <b>Verifiable / Testable</b> (đo lường, kiểm tra được), <b>Complete</b> (đủ tính năng/tình huống quan trọng), <b>Consistent</b> (không mâu thuẫn).</li>
  <li><b>Thống kê PMI (Slide 55):</b> <b>47%</b> dự án thất bại trực tiếp do quản lý yêu cầu kém hiệu quả.</li>
</ul>
<div class="th-def"><b>Quy trình Requirements Engineering — RE (Slide 57):</b> Gồm 4 pha chính:
<ol>
  <li><b>Requirements Elicitation</b> (Khai thác yêu cầu)</li>
  <li><b>Requirements Analysis</b> (Phân tích yêu cầu)</li>
  <li><b>Requirements Specification</b> (Đặc tả yêu cầu)</li>
  <li><b>Requirements Validation</b> (Xác thực yêu cầu)</li>
</ol></div>
<p><b>Pha 1 — Elicitation vs Gathering (Slide 58):</b> <i>Gathering</i> ngụ ý thu thập thụ động các yêu cầu đã có sẵn. <i>Elicitation</i> là quá trình <b>chủ động, lặp đi lặp lại</b> nhằm điều tra, “khơi gợi” cả những nhu cầu chưa rõ ràng hoặc tiềm ẩn.</p>
<p><b>Các kỹ thuật khai thác phổ biến (Slide 2, 59):</b></p>
<ul>
  <li><b>Phỏng vấn (Interviews):</b> cá nhân hoặc nhóm để đào sâu nhu cầu.</li>
  <li><b>Nhóm thảo luận / Hội thảo (Workshops / JAD — Joint Application Development):</b> phiên họp có điều phối giúp giải quyết xung đột và tạo đồng thuận.</li>
  <li><b>Khảo sát &amp; Bảng câu hỏi (Surveys / Questionnaires):</b> thu thập ý kiến từ số đông phân tán.</li>
  <li><b>Lập mẫu / Vẽ kịch bản (Prototyping / Storyboarding):</b> bản phác thảo hữu hình (UI wireframe/prototype) lấy phản hồi sớm, giảm mơ hồ.</li>
  <li><b>Quan sát thực tế (Observation / Job Shadowing):</b> theo dõi quy trình thật để nắm bắt nhu cầu tiềm ẩn.</li>
  <li><i>(Slide 2 bổ sung)</i> <b>Phân tích tài liệu (Document Analysis).</b></li>
</ul>
<p><b>5 khó khăn thường gặp khi Elicitation (Slide 60):</b> (1) tốn thời gian, dễ mơ hồ/thiếu/mâu thuẫn; (2) hiểu lầm do thuật ngữ chuyên ngành hoặc khác biệt văn hóa; (3) yêu cầu ngầm định bị bỏ quên (“kiến thức ngầm”); (4) các bên có mục tiêu trái ngược nhau; (5) chính trị nội bộ và tranh giành quyền lực.</p>`,
      visual: null
    },
    {
      heading: "3.6. Phân tích, Truy vết, Đàm phán và Ưu tiên hóa Yêu cầu (Slide 61–67)",
      bodyHtml: `<p><b>Pha 2 — Requirement Analysis (Slide 61–62):</b> Chuyển nhu cầu thô thành nền tảng có cấu trúc, khả thi và được đồng thuận. 5 công việc chính: nhận diện mục tiêu/giá trị cốt lõi; ngăn ngừa mở rộng phạm vi ngoài kế hoạch (Scope Creep); giải quyết xung đột; đánh giá tính khả thi; ưu tiên hóa.</p>
<p><b>5 nguyên tắc phân tích yêu cầu (Slide 62):</b> hiểu biết bối cảnh; hiểu rõ miền thông tin (problem/business domain); phân vùng (partitioning — phân lớp/phân cấp); ưu tiên giá trị; khả năng truy xuất nguồn gốc (Traceability).</p>
<div class="th-def"><b>Traceability — Truy xuất nguồn gốc (Slide 63–64):</b> Theo dõi vòng đời yêu cầu theo cả hai chiều:
<ul>
  <li><b>Forward traceability (Thuận):</b> <code>requirements → specification → design → code → test cases → product</code>.</li>
  <li><b>Backward traceability (Ngược):</b> <code>product → test cases → code → design → specification → requirements</code>.</li>
</ul>
Lợi ích cho 5 vai trò: (1) <i>Nhà phát triển</i> (hiểu “làm thế nào” và “tại sao”); (2) <i>Người thử nghiệm</i> (biết điều gì sẽ/đã xảy ra); (3) <i>Người dùng</i> (kiểm soát hệ thống); (4) <i>Kiểm toán viên</i> (xác định hệ thống chạy đúng không); (5) <i>Người bảo trì</i> (hỗ trợ hiểu và kiểm tra thay đổi).</div>
<p><b>Requirements Categorization (Slide 65):</b> Chia yêu cầu thành 3 loại đơn vị (units): <b>Application units</b> (FR gắn quy trình kinh doanh, người dùng), <b>Support units</b> (thường gắn NFR), và <b>Domain units</b> (chuẩn ngành, truy cập đối tượng nghiệp vụ dùng chung giữa nhiều đơn vị).</p>
<p><b>Negotiation — Đàm phán giải quyết xung đột (Slide 66):</b> Thực hiện qua họp đàm phán chính thức có cấu trúc, theo phương pháp <b>“Win-Win”</b> (đôi bên cùng có lợi). <i>Ví dụ:</i> người dùng muốn giao diện dễ sử dụng vs người quản lý muốn ghi nhật ký dữ liệu chi tiết — phải tìm phương án cân bằng.</p>`,
      visual: {
        kind: "table",
        headers: ["Phương pháp ưu tiên hóa", "Cách thức / Phân loại (Slide 67)"],
        rows: [
          ["MoSCoW (ưu tiên theo khung thời gian)", "Phải có (Must have), Nên có (Should have), Có thể có (Could have), Không cần thiết (Won't have)"],
          ["Value vs Cost (Giá trị so với chi phí)", "Vẽ biểu đồ ưu tiên các tính năng giá trị cao – chi phí thấp trước"],
          ["Kano Model (Mô hình Kano)", "Dự kiến / Basic (yêu cầu cơ bản bắt buộc), Bình thường / Performance (mong đợi, mang lại hài lòng), Hấp dẫn / Attractive (tiên tiến, tạo trải nghiệm vượt trội)"]
        ],
        caption: "Các phương pháp lựa chọn và ưu tiên hóa yêu cầu (Slide 67)"
      }
    },
    {
      heading: "3.7. Đặc tả Yêu cầu (SRS IEEE 830-1984) và Ví dụ OOMS (Slide 68–84)",
      bodyHtml: `<div class="th-thm"><b>Requirement vs Specification (Slide 70):</b>
<ul>
  <li><b>Requirement (Yêu cầu):</b> mô tả ở mức tổng quát những gì hệ thống phải làm hoặc đạt được (<i>vấn đề</i>).</li>
  <li><b>Specification (Đặc tả):</b> nêu chi tiết chính xác hành vi, dữ liệu và quy tắc vận hành để thực hiện nó (<i>định nghĩa</i>).</li>
</ul></div>
<p><b>Ngôn ngữ biểu diễn đặc tả (Slide 71–73):</b> Tài liệu cần phục vụ cả khách hàng (ngôn ngữ tự nhiên để thẩm định) lẫn nhà phát triển (làm hợp đồng và định hướng code: mô hình hóa, toán học, kịch bản, nguyên mẫu). Để xóa bất đồng ngữ nghĩa giữa 3 hình thức ngôn ngữ, RE áp dụng 2 giải pháp (Slide 73): (1) xây dựng <b>Thuật ngữ chung (Glossary / Dictionary)</b>; (2) <b>chuyển dịch sang ngôn ngữ hình thức</b> (mô hình logic, UML, Use Case, User Story có cấu trúc chặt chẽ).</p>
<p><b>8 tính chất của tài liệu đặc tả yêu cầu tốt (Slide 74):</b> (1) <i>Correctness</i> (đúng đắn); (2) <i>Consistency</i> (nhất quán, không nhập nhằng, ổn định); (3) <i>Completeness</i> (đầy đủ cả internal và external); (4) <i>Verifiability</i> (kiểm chứng / test được); (5) <i>Realism</i> (khả thi); (6) <i>Necessity</i> (cần thiết cho khách hàng); (7) <i>Traceability</i> (truy vết được); (8) <i>Dễ hiểu, xúc tích</i>. Đồng thời các yêu cầu nên được phân vùng độc lập để sửa một yêu cầu không kéo hỏng yêu cầu khác.</p>
<p><b>Cấu trúc SRS theo IEEE 830-1984 (Slide 75–77):</b> gồm 6 mục lớn: <i>(1) Lời nói đầu; (2) Giới thiệu (Mục đích, Phạm vi, Định nghĩa, Tham khảo); (3) Mô tả chung (Góc nhìn sản phẩm, Chức năng, Lớp người dùng &amp; đặc điểm, Môi trường hoạt động, Ràng buộc thiết kế/triển khai); (4) Chi tiết yêu cầu (FR, NFR, Dữ liệu, Giao diện bên ngoài, Ràng buộc thiết kế/quy định); (5) Phụ lục; (6) Mục lục</i>.<br>
<i>Ghi chú chuẩn:</i> Slide trích dẫn phiên bản cũ <b>IEEE 830-1984</b>; sau này IEEE cập nhật năm 1993/1998 và thay thế bằng chuẩn <b>ISO/IEC/IEEE 29148</b>.</p>
<p><b>Ví dụ trích đoạn Phần 4 SRS (Slide 78–81):</b></p>
<ul>
  <li><b>04.1 FR:</b> <code>REQ-001</code> Đăng ký (email xác nhận), <code>REQ-002</code> Đăng nhập, <code>REQ-003</code> Đặt lại mật khẩu (link tạm thời an toàn); <code>REQ-010</code> Duyệt sản phẩm, <code>REQ-011</code> Tìm kiếm theo từ khóa; <code>REQ-020</code> Thêm vào giỏ, <code>REQ-021</code> Thanh toán, <code>REQ-022</code> Giao tiếp cổng thanh toán bên thứ ba.</li>
  <li><b>04.2 NFR:</b> Hiệu suất (<code>NFR-001</code> trang chủ &lt; 2 giây cho ≤ 1.000 concurrent users; <code>NFR-002</code> 500 đơn/giờ); Bảo mật/Security (<code>NFR-010</code> HTTPS; <code>NFR-011</code> mã hóa mật khẩu lưu trữ — slide dịch là “Bảo vệ”); Khả năng sử dụng (<code>NFR-020</code> hỗ trợ screen reader; <code>NFR-021</code> trực quan, dễ điều hướng).</li>
  <li><b>04.3 Dữ liệu:</b> người dùng, sản phẩm, đơn hàng. <b>04.4 Giao diện ngoài:</b> Web UI, RESTful API, Stripe &amp; FedEx. <b>04.5 Ràng buộc:</b> Linux + MySQL, tuân thủ <b>PCI-DSS</b>.</li>
</ul>
<details class="th-ex"><summary>Worked Example đầy đủ (Slide 82–84): Requirement Specification Document — OOMS</summary><div class="th-ex-body">
<ul>
  <li><b>1–2. Thông tin &amp; Mục tiêu:</b> Online Order Management System (OOMS) v1.0 — đặt hàng online, thanh toán, theo dõi đơn, quản lý kho, báo cáo doanh thu.</li>
  <li><b>3. Stakeholders:</b> Khách hàng, Bộ phận CSKH, Quản lý kho, Quản lý doanh nghiệp, Nhóm IT.</li>
  <li><b>4. Business Requirements:</b> BR-01 duyệt &amp; đặt hàng; BR-02 tự động trừ tồn kho khi xác nhận đơn; BR-03 gửi trạng thái đơn qua email/app; BR-04 báo cáo doanh thu ngày/tuần/tháng; BR-05 quản lý tồn kho theo từng kho.</li>
  <li><b>5. Stakeholder Requirements:</b> SR-01 đặt hàng &lt; 3 bước; SR-02 xem lịch sử &amp; trạng thái; SR-03 CSKH tra cứu theo mã/Email/SĐT; SR-04 báo cáo tùy chỉnh; SR-05 kho nhập/xuất mã vạch; SR-06 API tích hợp giao hàng.</li>
  <li><b>6. Functional Requirements:</b> FR-01 đăng ký/đăng nhập; FR-02 giỏ hàng; FR-03 thanh toán (thẻ, ví, COD); FR-04 email xác nhận; FR-05 dashboard đơn hàng; FR-06 module kho; FR-07 xuất báo cáo CSV/PDF.</li>
  <li><b>7. Non-Functional Requirements:</b> NFR-01 xử lý ≤ 5 giây với 95% giao dịch; NFR-02 SSL, tránh OWASP Top 10; NFR-03 Uptime 99,5%; NFR-04 hỗ trợ <b>10.000 users đồng thời</b>; NFR-05 Web + Mobile.</li>
  <li><b>8. Use Cases:</b> UC1 Đặt hàng (Khách hàng: chọn SP → giỏ → thanh toán → xác nhận → email); UC2 Quản lý tồn kho (Nhân viên kho: quét mã → nhập/xuất → cập nhật DB).</li>
  <li><b>9. Ràng buộc:</b> Ngân sách &lt; 300 triệu; triển khai 4 tháng; tích hợp API GHN/Ahamove.</li>
  <li><b>10. Acceptance Criteria:</b> 95% test case pass; đủ FR; báo cáo đúng số liệu; ổn định <b>5.000 users</b>; đáp ứng OWASP cơ bản.</li>
</ul>
<div class="th-note"><b>Phát hiện lỗi nhất quán ngay trong ví dụ OOMS (Slide 83 vs 84):</b> Mục 7 (<code>NFR-04</code>) yêu cầu <b>10.000 users đồng thời</b>, nhưng Mục 10 (<code>Acceptance Criteria</code>) chỉ nghiệm thu <b>5.000 users</b>! Ngoài ra, <code>BR-01..BR-05</code> được viết khá giống yêu cầu chức năng (solution) hơn là mục tiêu kinh doanh đo lường được (so với Slide 26). Đây chính là loại lỗi kiểm tra nhất quán (consistency review) thường gặp khi đi thi / rà soát SRS!</div>
</div></details>`,
      visual: {
        kind: "table",
        headers: ["Hình thức đặc tả", "Ưu điểm", "Nhược điểm (Slide 72)"],
        rows: [
          ["Natural language (ngôn ngữ tự nhiên)", "Linh hoạt, dễ hiểu với mọi đối tượng", "Ngữ nghĩa không nhất quán, dễ đa nghĩa"],
          ["Formal language (toán học, logic)", "Nhất quán, không mơ hồ, máy hiểu được", "Khó học, khô khan, khách hàng / BA khó tiếp cận"],
          ["Specific language (luật, kế toán, bảo hiểm)", "Phản ánh chính xác nghiệp vụ chuyên ngành", "Khoảng cách kiến thức lớn, SE phải học lại domain"]
        ],
        caption: "So sánh 3 hình thức biểu diễn đặc tả yêu cầu (Slide 72)"
      }
    },
    {
      heading: "3.8. Xác thực Yêu cầu (Validation) và Chuyển sang Use Case (Slide 85–92)",
      bodyHtml: `<p><b>Pha 4 — Validation &amp; Verification (Slide 85):</b></p>
<div class="th-note"><b>Cảnh báo bẫy thi Verification vs Validation (Slide 85):</b> Slide 85 đặt tiêu đề “Verification - validation yêu cầu” nhưng gom cả hai câu hỏi dưới mục Validation. Chuẩn kỹ nghệ phần mềm phân biệt rõ:
<ul>
  <li><b>Validation (Thẩm định / Xác thực):</b> <i>“Chúng ta có đang xây dựng <b>đúng sản phẩm</b> không?”</i> (building the <b>right</b> product — đáp ứng đúng mục tiêu &amp; nhu cầu thực sự của khách hàng).</li>
  <li><b>Verification (Kiểm chứng):</b> <i>“Chúng ta có đang xây dựng sản phẩm <b>đúng cách</b> không?”</i> (building the product <b>right</b> — tuân thủ đúng thông số kỹ thuật / đặc tả).</li>
</ul></div>
<p><b>5 khía cạnh chính của xác thực yêu cầu (Slide 86):</b> <b>Validity</b> (tính hiệu lực — đáp ứng đúng nhu cầu), <b>Consistency</b> (nhất quán, không xung đột), <b>Completeness</b> (đầy đủ ràng buộc), <b>Realism</b> (thực tế trong ngân sách &amp; công nghệ), <b>Verifiability</b> (viết sao cho kiểm tra được).</p>
<p><b>5 phương pháp xác thực (Slide 87):</b> (1) Kiểm tra của người dùng (<i>user review</i>); (2) Kiểm thử chấp nhận (<i>acceptance testing</i>); (3) Kiểm tra hoạt động / mô phỏng; (4) Tạo mẫu (<i>prototyping</i>); (5) Kiểm tra và rà soát chính thức bởi chuyên gia (<i>inspection &amp; review</i>).</p>
<p><b>Lợi ích và nhược điểm / rủi ro (Slide 88–89):</b></p>
<ul>
  <li><b>Lợi ích:</b> phát hiện sớm lỗi/mâu thuẫn/mơ hồ; giảm làm lại &amp; chi phí; ngăn Scope Creep; tăng hài lòng người dùng; cải thiện chất lượng &amp; độ tin cậy.</li>
  <li><b>Nhược điểm / rủi ro:</b> tăng thời gian và chi phí; làm lộ ra các xung đột giữa các bên; hạn chế hiểu biết công nghệ của người dùng dẫn đến yêu cầu không thực tế; yêu cầu vẫn có thể thay đổi theo thời gian; hành vi người dùng khó đoán (đòi tính năng nhưng triển khai xong lại không thích).</li>
</ul>
<p><b>Tổng kết chuyển từ FR → Use Case (Slide 90–92):</b> Khi gắn một <i>Functional Requirement</i> (“hệ thống phải làm gì”) với <i>Actor</i> và <i>Goal</i> (“ai dùng và để đạt mục tiêu gì”), ta thu được <b>Use Case</b>. Sau Requirements Modeling phải trả lời được 7 câu hỏi: Ai là bên liên quan? Họ muốn goal gì? Kinh doanh cần gì? Yêu cầu hệ thống là gì? Ranh giới ở đâu? Có những use case nào? Ràng buộc &amp; chất lượng là gì? (và chuẩn bị sang pha tiếp theo: Functional Modeling — thực hiện các chức năng đó như thế nào).</p>`,
      visual: {
        kind: "table",
        headers: ["Functional Requirement (Slide 91)", "Use Case tương ứng"],
        rows: [
          ["Người dùng có thể xem thực đơn", "View Menu"],
          ["Người dùng có thể đặt món", "Place Order"],
          ["Hệ thống tạo số thứ tự", "Generate Queue Ticket"],
          ["Người dùng theo dõi đơn hàng", "Track Order"],
          ["Quản lý cập nhật thực đơn", "Manage Menu"],
          ["Quản lý xem nhu cầu món ăn", "Analyze Food Demand"]
        ],
        caption: "Ví dụ ánh xạ từ Functional Requirement sang Use Case (Slide 91)"
      }
    },
    {
      heading: "3.9. Phụ lục: BPMN (Business Process Model and Notation) (Slide 93–102)",
      bodyHtml: `<div class="th-def"><b>BPMN (Slide 94):</b> Là ký hiệu đồ họa chuẩn hóa và tiêu chuẩn mở để mô hình hóa quy trình nghiệp vụ (trực quan hóa, phân tích, cải thiện quy trình).
<ul>
  <li><b>2004:</b> ra đời bởi BPMI (Business Process Management Initiative).</li>
  <li><b>2005:</b> BPMI sáp nhập với OMG (Object Management Group).</li>
  <li><b>2006:</b> OMG phát hành đặc tả BPMN.</li>
  <li><b>2010–2013:</b> BPMN 2.0 được phát triển và phiên bản mới nhất <b>BPMN 2.0.2</b> được ISO công bố năm 2013 là chuẩn <b>ISO/IEC 19510</b>.</li>
</ul></div>
<p><b>Khả năng minh họa nâng cao (Slide 98–100):</b> BPMN hỗ trợ phân rã phân cấp quy trình thành tác vụ nhỏ hơn, biểu diễn cấu trúc lặp, để sự kiện bên ngoài ngắt luồng bình thường, và dùng <i>Pool / Lane</i> kết hợp <i>Message flow</i> để mô tả tương tác giữa nhiều bộ phận/tổ chức.</p>
<p><b>Ưu điểm và Nhược điểm của BPMN (Slide 101–102):</b></p>
<ul>
  <li><b>5 ưu điểm:</b> giao tiếp rõ ràng nhất quán; trực quan hóa giúp phát hiện trùng lặp và tắc nghẽn; nền tảng cho tự động hóa (BPMS); tăng cường hợp tác; hỗ trợ tuân thủ và kiểm toán.</li>
  <li><b>5 nhược điểm:</b> (1) quá nhiều ký hiệu, dễ vẽ sai chuẩn; (2) khó đọc với nhân sự phi kỹ thuật; (3) dễ quá tải thông tin (quy trình lớn biến thành “ma trận” chằng chịt); (4) <b>hạn chế biểu diễn dữ liệu</b> (mạnh về workflow hơn cấu trúc dữ liệu); (5) chi phí bảo trì cao khi quy trình thay đổi.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Nhóm ký hiệu BPMN", "Thành phần &amp; ý nghĩa (Slide 95–97)"],
        rows: [
          ["Flow Objects", "Activities (công việc thực hiện), Events (sự kiện ảnh hưởng trình tự/thời gian), Gateways (cổng quyết định, rẽ nhánh đồng thời / hội tụ)"],
          ["Connecting Objects", "Sequence flows (thứ tự thực hiện trong quy trình), Message flows (luồng tin nhắn giữa hai thực thể/pool), Associations (liên kết thông tin/hiện vật với đối tượng luồng)"],
          ["Swimlanes (Partitions)", "Pools (đại diện bên tham gia: thực thể kinh doanh hoặc vai trò), Lanes (phân loại/tổ chức hoạt động bên trong pool)"],
          ["Artifacts", "Data objects (chữ nhật gấp góc — thông tin liên quan quy trình), Groups (nhóm không chính thức), Annotations (chú thích bổ sung)"]
        ],
        caption: "Các nhóm phần tử chuẩn trong BPMN (Slide 95–97)"
      }
    }
  ],
  examTraps: [
    "<b>Business Process ≠ Use Case</b> (Slide 45): Business Process là workflow nghiệp vụ (thường vẽ BPMN, góc nhìn tổ chức); Use Case là tương tác Actor ↔ System (UML, góc nhìn hệ thống). Không biến trực tiếp Business Function thành System Function.",
    "<b>4 tầng yêu cầu BABOK 3.0:</b> nhớ tách biệt <i>Transition Requirements</i> (chỉ cần tạm thời khi chuyển đổi như đào tạo, chạy test nghiệm thu) khỏi Solution Requirements (FR/NFR vận hành lâu dài).",
    "<b>&lt;&lt;include&gt;&gt; vs &lt;&lt;extend&gt;&gt;</b> (Slide 48): <code>&lt;&lt;include&gt;&gt;</code> là hành vi <b>bắt buộc</b> (luôn thực hiện); <code>&lt;&lt;extend&gt;&gt;</code> là hành vi mở rộng <b>tùy chọn</b> (có điều kiện).",
    "<b>&gt;75% nỗ lực Use Case là viết văn bản</b> (Slide 52), không phải vẽ sơ đồ elip và mũi tên!",
    "<b>Validation ≠ Verification</b> (Slide 85): Validation = xây <i>đúng sản phẩm</i> (đáp ứng nhu cầu thật); Verification = xây sản phẩm <i>đúng cách</i> (theo đặc tả kỹ thuật). Slide 85 gộp cả hai ý dưới tiêu đề chung nên rất dễ bị hỏi bẫy!",
    "<b>Bẫy nhất quán ở ví dụ OOMS (Slide 83–84):</b> <code>NFR-04</code> ghi 10.000 concurrent users nhưng <code>Acceptance Criteria</code> ghi 5.000 users. Trong bài kiểm tra SRS/review, hãy luôn kiểm tra số liệu giữa NFR và Acceptance Criteria.",
    "<b>Quy tắc chi phí sửa lỗi (Slide 33):</b> tiêu đề ghi 1-10-100 Rule, chữ ghi 1 USD → 5 USD → 10 USD → 20 USD → 200 USD, hình vẽ ghi 1-2 → 5 → 10 → 20 → 50 → 200 (chênh ở bước kiểm thử chấp nhận/bảo trì).",
    "<b>BPMN:</b> chuẩn <b>ISO/IEC 19510</b> (BPMN 2.0.2, 2013); <i>Message flow</i> nối giữa 2 Pool khác nhau, <i>Sequence flow</i> thể hiện thứ tự trong cùng quy trình; nhược điểm lớn nhất là quá tải ký hiệu và yếu về biểu diễn cấu trúc dữ liệu."
  ]
});
