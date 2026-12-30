window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 2,
  title: "Phân tích môi trường & Khả thi",
  slide: "Slide L02 · Đầy đủ",
  pages: "92 slides",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Toàn bộ nội dung phân tích môi trường hệ thống (Environment Analysis / Modeling) và đánh giá khả thi: tư duy hệ sinh thái (Ecosystem), khung 5 câu hỏi Where–Who–What–How–Why, xác định ranh giới hệ thống (System Boundary vs Context vs Scope) cùng 6 framework (Context Diagram, UML Use Case Boundary, Scope Modeling, SIPOC, Business Capability, System of Interest), khung đánh giá DVF (Desirability – Feasibility – Viability), khung khả thi TELOS mở rộng (Technical, Economic, Legal, Operational, Schedule + Data, Organizational, Security, Integration) kèm 2 ví dụ tính toán/đánh giá thực tế, và cấu trúc System Request / Project Proposal.",
  sections: [
    {
      heading: "2.1. Tư duy Hệ thống và Hệ sinh thái Hệ thống (Slide 1–7)",
      bodyHtml: `<p><b>Tại sao phải nghiên cứu Environment trước? (Slide 3):</b> Một hệ thống thông tin không tồn tại độc lập; nó vận hành trong doanh nghiệp, phục vụ con người, tuân thủ quy định và tạo giá trị kinh doanh. Vấn đề tổ chức hiếm khi xuất phát từ một cá nhân, bộ phận hay phần mềm riêng lẻ. Nếu chỉ xử lý triệu chứng mà không hiểu toàn hệ thống thì phần mềm không giải quyết được vấn đề thật.</p>
<div class="th-def"><b>Hệ sinh thái hệ thống (Ecosystem — Slide 4):</b> Hệ thống luôn nằm trong một mạng lưới lớn hơn gồm 7 nhóm yếu tố:
<ol>
  <li><b>Organizations</b> (Tổ chức)</li>
  <li><b>People</b> (Con người)</li>
  <li><b>Information systems</b> (Các hệ thống thông tin khác)</li>
  <li><b>Services</b> (Dịch vụ)</li>
  <li><b>Platforms</b> (Nền tảng)</li>
  <li><b>Partners</b> (Đối tác)</li>
  <li><b>Infrastructure</b> (Cơ sở hạ tầng)</li>
</ol>
<pre><code>           Government
               ↓
Customer → Information System ← Payment
               ↑
         External System
               │
            Supplier</code></pre>
Tư duy hệ sinh thái giúp tránh thiết kế hệ thống “đúng về mặt kỹ thuật” nhưng không phù hợp mạng lưới mà nó phải tương tác.</div>
<p><b>5 yếu tố cốt lõi của tư duy hệ thống (Slide 5):</b></p>
<ul>
  <li><b>Purpose:</b> Tại sao hệ thống tồn tại? (mục đích / kết quả hướng đến).</li>
  <li><b>Elements:</b> Các thành phần cấu thành là gì?</li>
  <li><b>Interconnections:</b> Các thành phần tương tác thế nào?</li>
  <li><b>Environment:</b> Những yếu tố nào bao quanh hệ thống?</li>
  <li><b>Boundary:</b> Hệ thống bắt đầu và kết thúc ở đâu?</li>
</ul>
<p><i>Lưu ý:</i> Đây là khung quan sát tổng quát, <b>không phải quy trình tuần tự cứng nhắc</b> — phát hiện thành phần mới có thể buộc điều chỉnh lại mục đích, quan hệ hoặc ranh giới.</p>
<p><b>System Environment (Slide 6):</b> Tập hợp yếu tố bên ngoài ảnh hưởng đến hoạt động, mục tiêu hoặc kết quả hệ thống. Môi trường tạo cả cơ hội lẫn giới hạn/áp lực; thay đổi ở môi trường kéo theo thay đổi trong hệ thống.</p>`,
      visual: {
        kind: "table",
        headers: ["Mục tiêu", "Kỹ thuật mô hình hóa môi trường (Slide 7)"],
        rows: [
          ["Hiểu bối cảnh", "Context Diagram"],
          ["Xác định các bên liên quan", "Stakeholder Map"],
          ["Phân tích các yếu tố bên ngoài", "PESTEL"],
          ["Understand human system (Hiểu hệ thống con người)", "CATWOE"],
          ["Phân tích các tương tác", "Interaction Map"],
          ["Hiểu thông tin", "Information Flow"],
          ["Định nghĩa ranh giới", "System Context"]
        ],
        caption: "Các kỹ thuật mô hình hóa môi trường hệ thống (Slide 7)"
      }
    },
    {
      heading: "2.2. Khung 5 Câu hỏi Phân tích Môi trường: Where, Who, What, How, Why (Slide 8–22)",
      bodyHtml: `<p>Phân tích môi trường (Environment Analysis / Modeling) nhận thức và mô hình hóa bối cảnh trước khi quyết định xây phần mềm gì, dựa trên <b>5 câu hỏi nền tảng</b>: <i>Where? Who? What? How? Why?</i> (Slide 8).</p>
<p><b>1. WHERE — Bối cảnh hệ thống (System Context, Slide 9–11):</b></p>
<ul>
  <li>5 khía cạnh bối cảnh: <b>Business Context</b> (ngành nghề, kinh doanh), <b>Organizational Context</b> (cơ cấu tổ chức), <b>Social Context</b> (hành vi, thói quen), <b>Technology Context</b> (hạ tầng, hệ thống hiện tại), <b>External Context</b> (tác động bên ngoài). Đầu ra: <i>Context Description</i> và <i>Context Map</i>.</li>
  <li><b>Phân tích ở 6 cấp độ (Slide 10):</b> Sai lầm phổ biến là chỉ nhìn nơi trực tiếp dùng phần mềm. Ví dụ Pet Clinic:
    <div class="visual-table-wrap"><table class="cmp-table">
      <thead><tr><th>Cấp độ</th><th>Nội dung phân tích</th><th>Ví dụ Pet Clinic</th></tr></thead>
      <tbody>
        <tr><td>Industry</td><td>Ngành và lĩnh vực</td><td>Thị trường dịch vụ thú y</td></tr>
        <tr><td>Organization</td><td>Tổ chức</td><td>Chuỗi phòng khám</td></tr>
        <tr><td>Business Unit</td><td>Đơn vị hoạt động</td><td>Chi nhánh phòng khám</td></tr>
        <tr><td>Operational</td><td>Hoạt động nghiệp vụ</td><td>Đặt lịch, khám bệnh</td></tr>
        <tr><td>Technology</td><td>Môi trường công nghệ</td><td>Phần mềm quản lý, Internet</td></tr>
        <tr><td>External Ecosystem</td><td>Môi trường bên ngoài</td><td>Nhà cung cấp, đối tác xét nghiệm</td></tr>
      </tbody>
    </table></div>
  </li>
  <li><b>Context Map Pet Clinic (Slide 11):</b> gồm 5 vùng bối cảnh: Core Organization, Customer Environment, Professional Environment, Partner Environment, Technology Environment.</li>
</ul>
<p><b>2. WHO — Các bên liên quan (Stakeholders, Slide 12–14):</b></p>
<ul>
  <li>6 nhóm chủ thể: <b>Primary Actors</b> (trực tiếp thực hiện), <b>Internal Stakeholders</b>, <b>External Stakeholders</b>, <b>Decision Makers</b> (quyền ra quyết định), <b>Supporting Parties</b> (cung cấp nguồn lực/dịch vụ), <b>Affected Parties</b> (chịu ảnh hưởng).</li>
  <li>Ví dụ Pet Clinic: Pet Owner (đặt lịch thuận tiện), Receptionist (quản lý lịch chính xác), Veterinarian (đủ thông tin khám), Clinic Manager (kiểm soát hiệu quả), Pharmacy Partner (cung cấp thuốc đúng yêu cầu), Lab Partner (tiếp nhận và trả kết quả xét nghiệm).</li>
  <li><i>Lưu ý:</i> Một stakeholder có thể giữ nhiều vai trò (ví dụ chủ phòng khám vừa là người ra quyết định vừa là bác sĩ). 5 bước dựng Stakeholder Map: xác định trung tâm → liệt kê nội/ngoại bộ → xác định vai trò → biểu diễn quan hệ → phân tích mức ảnh hưởng &amp; lợi ích.</li>
</ul>
<p><b>3. WHAT — Thành phần môi trường (Slide 15–16):</b> Phần mềm chỉ là một phần. 8 loại thành phần: <b>People</b> (bác sĩ, chủ nuôi), <b>Process</b> (đặt lịch, khám, điều trị, thanh toán), <b>Information</b> (hồ sơ thú cưng, bệnh án), <b>Application</b> (Clinic Management System), <b>Service</b> (thanh toán, xét nghiệm, thông báo), <b>Platform</b> (Payment Platform), <b>Infrastructure</b> (Server, Network, Database, Storage), <b>Resource</b> (thuốc, thiết bị).</p>
<p><b>4. HOW — Quan hệ, phụ thuộc và vòng phản hồi (Slide 17–19):</b></p>
<ul>
  <li>6 dạng tương tác: <b>Communication</b>, <b>Information Flow</b>, <b>Coordination</b>, <b>Dependency</b>, <b>Control</b>, <b>Feedback</b>.</li>
  <li><b>Dependency:</b> hoạt động cần dữ liệu từ hoạt động khác; bộ phận cần nguồn lực từ bộ phận khác; dịch vụ phụ thuộc nền tảng/đối tác ngoài.</li>
  <li><b>Feedback Loop:</b> kết quả tạo thông tin phản hồi → ảnh hưởng quyết định tiếp theo → quyết định mới tác động ngược lại hoạt động.</li>
  <li><i>Ví dụ Relationship Mapping (Pet Clinic, Slide 19):</i> Pet Owner gửi yêu cầu → Receptionist kiểm tra lịch bác sĩ → Appointment Management ghi nhận → Veterinarian nhận lịch → Notification Service gửi xác nhận → Sau buổi khám cập nhật hồ sơ thú cưng.</li>
</ul>
<p><b>5. WHY — Mục đích, vấn đề và giá trị (Slide 20–21):</b> Phân tích Purpose, Goals, Needs, Problems, Value, Opportunities. Phân biệt rõ 3 cấp độ (Ví dụ Pet Clinic):</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead><tr><th>Symptoms (Triệu chứng)</th><th>Possible Root Causes (Nguyên nhân gốc rễ)</th><th>Opportunities (Cơ hội cải thiện)</th></tr></thead>
  <tbody>
    <tr><td>Khách phải chờ lâu</td><td>Điều phối lịch chưa tốt</td><td>Cải thiện quản lý lịch</td></tr>
    <tr><td>Trùng lịch khám</td><td>Thiếu cơ chế kiểm tra lịch</td><td>Đồng bộ lịch bác sĩ</td></tr>
    <tr><td>Bác sĩ thiếu thông tin</td><td>Hồ sơ phân tán</td><td>Tập trung hồ sơ bệnh án</td></tr>
    <tr><td>Khó tổng hợp doanh thu</td><td>Dữ liệu quản lý rời rạc</td><td>Tích hợp báo cáo</td></tr>
    <tr><td>Khách quên lịch</td><td>Thiếu cơ chế nhắc lịch</td><td>Cải thiện thông báo</td></tr>
  </tbody>
</table></div>`,
      visual: {
        kind: "table",
        headers: ["Câu hỏi", "Nội dung cần hiểu", "Deliverables (Đầu ra — Slide 22)"],
        rows: [
          ["WHERE", "Bối cảnh tồn tại", "Context Map"],
          ["WHO", "Các chủ thể tham gia", "Stakeholder Map"],
          ["WHAT", "Các thành phần cấu tạo", "Ecosystem Map"],
          ["HOW", "Quan hệ và tương tác", "Relationship Map"],
          ["WHY", "Mục đích và vấn đề", "Problem &amp; Opportunity Map"]
        ],
        caption: "Tổng kết 5 câu hỏi tạo bức tranh hệ sinh thái (Slide 22)"
      }
    },
    {
      heading: "2.3. Ranh giới Hệ thống (System Boundary) và Các Framework (Slide 23–42)",
      bodyHtml: `<div class="th-def"><b>System Boundary (Slide 24–26):</b> Là ranh giới khái niệm xác định phạm vi mà hệ thống chịu trách nhiệm thực hiện, quản lý và kiểm soát, đồng thời phân biệt hệ thống với môi trường bên ngoài. Ví dụ: Hospital IS không bao phủ toàn bệnh viện (bảo hiểm, cơ quan quản lý, nhà cung cấp thuốc nằm ở Environment).
<ul>
  <li><b>Inside the System:</b> chức năng hệ thống chịu trách nhiệm, thành phần phần mềm, dữ liệu và quy tắc xử lý nội bộ, dịch vụ/module do hệ thống quản lý.</li>
  <li><b>Outside the System:</b> người dùng và tổ chức ngoài, hệ thống thông tin khác, dịch vụ bên thứ ba, quy trình không thuộc trách nhiệm phần mềm.</li>
</ul></div>
<p><b>3 chiều bổ sung của System Boundary (Slide 27):</b></p>
<ul>
  <li><b>Functional Boundary:</b> hệ thống làm gì và không làm gì? <i>(Pet Clinic: quản lý lịch hẹn, không trực tiếp chẩn đoán).</i></li>
  <li><b>Organizational Boundary:</b> vai trò, bộ phận nào tham gia / chịu trách nhiệm? <i>(Lễ tân, bác sĩ, quản lý).</i></li>
  <li><b>Technical Boundary:</b> phần mềm, dữ liệu, hệ thống nào nằm trong phạm vi triển khai? <i>(Appointment Service trong hệ thống; Payment Gateway ở ngoài).</i></li>
</ul>
<div class="th-thm"><b>Phân biệt System Context vs System Boundary vs System Scope (Slide 28):</b>
<ul>
  <li><b>System Context:</b> Môi trường, actors và các hệ thống có tương tác (toàn bộ môi trường Pet Clinic).</li>
  <li><b>System Boundary:</b> Đường phân định bên trong và bên ngoài hệ thống (ranh giới của Pet Clinic Management System).</li>
  <li><b>System Scope:</b> Những gì dự án / hệ thống <i>cam kết thực hiện</i> trong phạm vi xác định (quản lý lịch hẹn, hồ sơ thú cưng, thanh toán và báo cáo ở phiên bản đầu tiên).</li>
</ul></div>
<p><b>6 Framework xác định System Boundary (Slide 29–37):</b></p>
<ol>
  <li><b>Context Diagram (Slide 30–31):</b> Đặt hệ thống như một khối duy nhất ở trung tâm; gồm 4 thành phần: <i>System</i>, <i>External Entity</i>, <i>Data Flow</i>, <i>System Boundary</i>. Chưa đi vào chức năng nội bộ.</li>
  <li><b>UML Use Case System Boundary (Slide 32):</b> Hình chữ nhật bao quanh các Use Case; gồm <i>System Rectangle</i>, <i>Actor</i> (ngoài hộp), <i>Use Case</i> (trong hộp), <i>Association</i>.</li>
  <li><b>Scope Modeling — In Scope / Out of Scope / Future Scope (Slide 33–34):</b> Chuyển phạm vi mơ hồ thành trách nhiệm rõ ràng:
    <ul>
      <li><i>In Scope:</i> được triển khai (Đặt lịch khám).</li>
      <li><i>Out of Scope:</i> không triển khai (Quản lý chuỗi cung ứng thuốc).</li>
      <li><i>Future Scope:</i> dự kiến giai đoạn sau (AI hỗ trợ phân tích hồ sơ).</li>
    </ul>
  </li>
  <li><b>SIPOC — Process Boundary (Slide 35):</b> Từ Business Process Analysis / Lean Six Sigma. <i>Ví dụ Pet Clinic:</i> <b>S</b>upplier (Pet Owner, Clinic Staff) → <b>I</b>nput (thông tin thú cưng, yêu cầu đặt lịch) → <b>P</b>rocess (kiểm tra lịch, chọn bác sĩ, xác nhận) → <b>O</b>utput (Appointment Confirmation) → <b>C</b>ustomer (Pet Owner).</li>
  <li><b>Business Capability &amp; Responsibility Boundary (Slide 36):</b> Năng lực tổ chức cần để tạo giá trị (Customer Management, Appointment Management, Clinical Services, Billing Management, Reporting). Xác định capability nào hệ thống mới hỗ trợ, phần mềm khác đảm nhiệm, thủ công, hay cần tích hợp.</li>
  <li><b>System of Interest &amp; External Dependencies (Slide 37):</b> Phân tách <i>System of Interest</i> (Pet Clinic MS), <i>Supporting Systems</i> (Cloud), <i>External Services</i> (SMS Provider), <i>External System</i> (Payment Gateway), <i>Stakeholders</i> (Pet Owner), và <i>Interfaces</i>.</li>
</ol>
<details class="th-ex"><summary>Ví dụ áp dụng Pet Clinic (Slide 40–41): Inside vs Outside và Bảng luồng Context Diagram</summary><div class="th-ex-body">
<p><b>Inside vs Outside (Slide 40):</b> <i>Inside:</i> Appointment Management, Pet Profile, Medical Records, Billing Management. <i>Outside:</i> Pet Owner, Veterinarian, Payment Gateway, SMS Provider, Bank.</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead><tr><th>External Entity</th><th>Gửi đến hệ thống</th><th>Nhận từ hệ thống</th></tr></thead>
  <tbody>
    <tr><td>Pet Owner</td><td>Booking Request, Pet Information</td><td>Appointment Confirmation</td></tr>
    <tr><td>Receptionist</td><td>Appointment Updates</td><td>Appointment Schedule</td></tr>
    <tr><td>Veterinarian</td><td>Examination Results</td><td>Medical Records</td></tr>
    <tr><td>Clinic Manager</td><td>Reporting Requests</td><td>Performance Reports</td></tr>
    <tr><td>Payment Gateway</td><td>Payment Status</td><td>Payment Request</td></tr>
    <tr><td>SMS Service</td><td>Delivery Status</td><td>Notification Request</td></tr>
  </tbody>
</table></div>
</div></details>
<p><b>Chuỗi chuyển tiếp sang PTTK chi tiết (Slide 42):</b> <code>ENVIRONMENT → DESIRABILITY (Problem + Need + Goal + Value) → FEASIBILITY → VIABILITY → SYSTEM BOUNDARY → BUSINESS / REQUIREMENT MODELING</code>.</p>`,
      visual: {
        kind: "table",
        headers: ["Framework / Tool", "Câu hỏi chính", "Đầu ra (Slide 38)"],
        rows: [
          ["System Thinking", "Hệ thống và môi trường liên hệ ra sao?", "System perspective"],
          ["Context Diagram", "Ai và hệ thống nào tương tác?", "System Context Diagram"],
          ["UML Use Case", "Hệ thống cung cấp chức năng nào?", "Use Case Diagram"],
          ["Scope Modeling", "Làm gì và không làm gì?", "Scope Statement"],
          ["SIPOC", "Quy trình bắt đầu và kết thúc ở đâu?", "Process Boundary"],
          ["Business Capability", "Tổ chức cần những năng lực nào?", "Capability Map"],
          ["System of Interest", "Hệ thống phụ thuộc vào ai, cái gì?", "Dependency Context"]
        ],
        caption: "Tổng hợp các framework xác định System Boundary (Slide 38)"
      }
    },
    {
      heading: "2.4. Khung Đánh giá DVF và Phân tích Desirability (Slide 43–57)",
      bodyHtml: `<div class="th-def"><b>Khung tư duy DVF (Slide 44–45):</b> Đánh giá toàn diện hệ thống thông tin qua 3 góc nhìn cần xem xét <b>đồng thời</b> (không hoàn toàn tách biệt tuần tự):
<ul>
  <li><b>Desirability:</b> Người dùng thực sự muốn / cần gì? Giải pháp có đáng giải quyết không?</li>
  <li><b>Feasibility:</b> Kỹ thuật và tổ chức có làm được không?</li>
  <li><b>Viability:</b> Kinh doanh có tạo giá trị bền vững / đáng duy trì không?</li>
</ul>
<i>(Ghi chú đính chính: Slide 44, 45 và 84 viết đảo chữ là “DFV”, còn tiêu đề Slide 43, 45 dùng chuẩn “DVF” — cùng một khung đánh giá.)</i></div>
<p><b>3 vấn đề thường gặp của Desirability (Slide 46):</b> (1) sự mơ hồ của người dùng (không biết họ thực sự cần gì); (2) mong muốn bề nổi (nhầm giữa cái muốn và cái đã biết); (3) khoảng cách ảo tưởng (điều nói khác xa điều thực sự cần).</p>
<p><b>Quy trình 5 bước Desirability Analysis (Slide 47–57):</b></p>
<ol>
  <li><b>Context — Điều gì đang xảy ra? (Slide 48–49):</b> <code>User + Environment → Context</code>. Trả lời Who, Where, When, Under what conditions, With whom, Using what. Hành vi người dùng chịu ảnh hưởng mạnh bởi các yếu tố môi trường ngoài tầm kiểm soát của họ.</li>
  <li><b>Problem — Điều gì đang không ổn? (Slide 50–54):</b>
    <ul>
      <li><b>Business Problem:</b> khoảng cách giữa <i>Current State</i> và <i>Desired State</i> của doanh nghiệp, gây ảnh hưởng đến hiệu quả, chi phí hoặc trải nghiệm. <i>Lưu ý:</i> không phải là giải pháp; phải có nguyên nhân và có impact.</li>
      <li><b>Observed Problem ≠ System Problem (Slide 51):</b> Thứ quan sát được (<i>Inefficiency, Delay, Error, Duplication</i>) thường chỉ là <b>triệu chứng</b>; gốc rễ nằm ở Quy trình, Tổ chức, Thông tin và Công nghệ.</li>
      <li><b>Cấu trúc 5 phần mô tả Business Problem (Slide 53):</b> (1) Context → (2) Current State (nên có số liệu) → (3) Problem (pain point, ai bị ảnh hưởng) → (4) Impact → (5) Desired State.</li>
    </ul>
  </li>
  <li><b>Need &amp; Goal — Con người thực sự cần đạt gì? (Slide 55):</b> Need không chỉ từ lời nói của user mà bị định hình bởi hoàn cảnh, thời gian, địa điểm, vai trò, nguồn lực, quy tắc tổ chức, công nghệ, xã hội.</li>
  <li><b>Value — Kết quả nào có ý nghĩa? (Slide 56):</b> <code>Need → Outcome → Value</code> (tiết kiệm thời gian, xử lý nhiều khách hơn, giảm chi phí vận hành, dễ dự đoán, tăng niềm tin).</li>
  <li><b>Opportunity — IS có thể tạo giá trị ở đâu? (Slide 57):</b> <b>Opportunity chưa phải Solution!</b> Không nhảy thẳng <code>Problem → Mobile App</code>, phải đi theo chuỗi: <code>Problem → Need → Value → Opportunity → Solution</code>.</li>
</ol>
<details class="th-ex"><summary>Ví dụ minh họa từ slide: Pet Clinic (Slide 52) và Hệ thống đặt đồ ăn (Slide 54)</summary><div class="th-ex-body">
<p><b>Ví dụ Pet Clinic (Slide 52):</b></p>
<ul>
  <li><i>Business Problem:</i> khách chờ trung bình 20–30 phút để đặt lịch; ghi chép thủ công sai sót ~15%; không có lịch sử thú cưng.</li>
  <li><i>Nguyên nhân:</i> không có hệ thống đặt lịch.</li>
  <li><i>Ảnh hưởng:</i> giảm trải nghiệm, mất khách quay lại, doanh thu giảm ~10%.</li>
</ul>
<p><b>Ví dụ Hệ thống đặt đồ ăn — theo chuẩn 5 phần (Slide 54):</b></p>
<ul>
  <li><i>Context:</i> chuỗi nhà hàng nhận đơn qua điện thoại và Facebook.</li>
  <li><i>Current State:</i> nhân viên ghi đơn thủ công, không có hệ thống quản lý tập trung.</li>
  <li><i>Problem:</i> nhầm lẫn đơn hàng, thời gian xử lý lâu, khó kiểm soát trạng thái đơn.</li>
  <li><i>Impact:</i> khách phàn nàn, giảm tỷ lệ quay lại, nhân viên quá tải giờ cao điểm.</li>
  <li><i>Desired State:</i> có hệ thống đặt hàng online, theo dõi trạng thái thời gian thực, giảm sai sót và tăng tốc độ phục vụ.</li>
</ul>
</div></details>`,
      visual: null
    },
    {
      heading: "2.5. Phân tích Tính khả thi (Feasibility) và Technical Feasibility (Slide 58–67)",
      bodyHtml: `<div class="th-def"><b>Feasibility Analysis (Slide 58–59):</b> Đánh giá khả năng hiện thực hóa một <i>Opportunity</i> trong điều kiện thực tế của tổ chức và môi trường trước khi cam kết thực hiện. Trả lời 4 câu hỏi: (1) Dự án có thể thực hiện không? (2) Có nên thực hiện không? (3) Đã xem xét tất cả lựa chọn chưa? (4) Lựa chọn nào tốt nhất?</div>
<p><b>Feasibility như một bài toán ràng buộc (Slide 60–61):</b> <code>Opportunity + Constraints → Realizable System</code>. 6 nhóm ràng buộc: <i>Resource</i> (ngân sách, hạ tầng, con người), <i>Technical</i> (tích hợp, kiến trúc, công nghệ), <i>Organizational</i> (văn hóa, năng lực, cấu trúc), <i>Operational</i> (quy trình, hỗ trợ, sẵn sàng người dùng), <i>Time</i> (deadline, phụ thuộc, năng lực giao hàng), <i>External/Law</i> (tiêu chuẩn, quy định, thị trường).</p>
<p><b>Khả thi là một sự đánh đổi (Slide 61):</b> Không chỉ trả lời Yes/No mà tìm điều kiện để “có thể”:</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead><tr><th>Constraint (Ràng buộc)</th><th>Possible Response (Hướng ứng phó)</th></tr></thead>
  <tbody>
    <tr><td>Budget thấp</td><td>Giảm Scope</td></tr>
    <tr><td>Time ngắn</td><td>Phased Delivery (triển khai theo giai đoạn)</td></tr>
    <tr><td>Technology chưa đủ</td><td>Buy / Partner (mua / hợp tác)</td></tr>
    <tr><td>Data thiếu</td><td>Improve Data Process</td></tr>
    <tr><td>User chưa sẵn sàng</td><td>Training / Change Management</td></tr>
    <tr><td>Integration khó</td><td>API / Middleware</td></tr>
    <tr><td>Security yêu cầu cao</td><td>Redesign Architecture</td></tr>
  </tbody>
</table></div>
<p><b>TELOS — Technical Feasibility (Slide 63–67):</b> Đánh giá công nghệ hiện có, độ trưởng thành, kỹ năng/đào tạo của đội ngũ, và nguy cơ phá vỡ hệ thống khác. Đầu ra dẫn tới <i>Technology constraints → Initial architecture direction</i>.</p>
<div class="th-thm"><b>Technically possible ≠ Technically feasible (Slide 64):</b> Một hệ thống AI có thể hoàn toàn khả thi về mặt khoa học công nghệ, nhưng nếu tổ chức thiếu dữ liệu, hạ tầng, chuyên môn hoặc không thể tích hợp với hệ thống hiện tại thì <i>Technical Feasibility</i> vẫn thấp.</div>
<p><b>4 cân nhắc kỹ thuật cốt lõi (Slide 67):</b> (1) Sự quen thuộc với ứng dụng kinh doanh; (2) Sự quen thuộc với công nghệ; (3) Quy mô dự án (so với thời gian &amp; nguồn lực); (4) Yêu cầu tích hợp với các hệ thống/quy trình khác.</p>
<details class="th-ex"><summary>Worked Example 1 (Slide 65–66): Technical Feasibility — Hệ thống quản lý bán hàng</summary><div class="th-ex-body">
<ul>
  <li><b>Tình huống:</b> phát triển hệ thống theo dõi đơn hàng, khách hàng, sản phẩm trên Web và Mobile.</li>
  <li><b>Công nghệ hiện tại:</b> đã dùng HTML5, CSS, JavaScript, PHP và cloud AWS.</li>
  <li><b>Yêu cầu mới:</b> <i>real-time syncing</i> giữa các thiết bị → cần WebSockets hoặc Firebase.</li>
  <li><b>Năng lực đội ngũ:</b> thành thạo web hiện tại nhưng thiếu kinh nghiệm với WebSockets và Firebase.</li>
  <li><b>Kết luận:</b> Khả thi về kỹ thuật <i>có điều kiện</i> — cần kế hoạch đào tạo nhân viên hoặc thuê chuyên gia bên ngoài hỗ trợ triển khai công nghệ mới.</li>
</ul>
</div></details>`,
      visual: {
        kind: "table",
        headers: ["Chiều TELOS", "Câu hỏi trọng tâm (Slide 62)"],
        rows: [
          ["T — Technical", "Có công nghệ và năng lực kỹ thuật không?"],
          ["E — Economic", "Có đủ nguồn lực kinh tế không?"],
          ["L — Legal", "Có phù hợp pháp luật / quy định không?"],
          ["O — Operational", "Có thể vận hành trong thực tế không?"],
          ["S — Schedule", "Có thể hoàn thành đúng thời gian không?"]
        ],
        caption: "Khung đánh giá khả thi kinh điển TELOS (Slide 62). Mở rộng: Organizational, Data, Security, Resource feasibility."
      }
    },
    {
      heading: "2.6. Kinh tế, Pháp lý, Vận hành và Tiến độ trong TELOS (Slide 68–73)",
      bodyHtml: `<p><b>E — Economic Feasibility (Slide 68–70):</b> Nối trực tiếp Feasibility với Viability; trả lời <i>“Nếu đầu tư, doanh nghiệp nhận giá trị gì và trong bao lâu?”</i> (Investment justification). 4 yếu tố cần xem xét:</p>
<ol>
  <li><b>Chi phí phát triển:</b> nhân sự, công cụ, phần mềm, phần cứng và chi phí khác.</li>
  <li><b>Chi phí vận hành:</b> duy trì và hỗ trợ hệ thống sau triển khai.</li>
  <li><b>Lợi ích kinh tế:</b> cả lợi ích <i>hữu hình</i> và <i>vô hình</i>.</li>
  <li><b>Chỉ số đánh giá tài chính (Slide 69):</b> <b>NPV</b> và <b>ROI</b> — đánh giá tỷ lệ lợi nhuận so với chi phí đầu tư.</li>
</ol>
<details class="th-ex"><summary>Worked Example 2 (Slide 70): Economic Feasibility — Hệ thống Quản lý Kho</summary><div class="th-ex-body">
<p><b>Tình huống:</b> công ty bán lẻ muốn triển khai hệ thống quản lý kho tự động theo dõi tồn kho và đơn hàng.</p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead><tr><th>Hạng mục (theo Slide 70)</th><th>Giá trị</th></tr></thead>
  <tbody>
    <tr><td>Phát triển hoặc mua phần mềm quản lý kho</td><td>40.000 đến 150.000 USD</td></tr>
    <tr><td>Hạ tầng &amp; thiết bị (quét mã vạch, máy tính, máy chủ)</td><td>30.000 USD</td></tr>
    <tr><td>Đào tạo nhân viên kho</td><td>5.000 USD</td></tr>
    <tr><td><b>Tổng chi phí đầu tư ban đầu (cộng từ 3 mục trên)</b></td><td><b>75.000 đến 185.000 USD</b></td></tr>
    <tr><td>Lợi ích dự kiến: tiết kiệm chi phí kho</td><td>~100.000 USD/năm (giảm 15% chi phí kho)</td></tr>
  </tbody>
</table></div>
<p><b>Ghi chú học tập (tính nhanh hoàn vốn giản đơn &amp; công thức NPV/ROI ôn tập):</b> Slide 69 nêu tên NPV và ROI nhưng Slide 70 chưa cho lãi suất chiết khấu <code>r</code>, chi phí vận hành hàng năm hay số năm <code>n</code>. Nếu bỏ qua chi phí vận hành và chiết khấu để ước tính sơ bộ thời gian hoàn vốn giản đơn (Payback = Tổng đầu tư ÷ Tiết kiệm/năm): từ <code>75.000 ÷ 100.000 = 0,75 năm</code> (9 tháng) đến <code>185.000 ÷ 100.000 = 1,85 năm</code> (~22 tháng). Công thức chuẩn tham khảo khi làm bài tập có dòng tiền nhiều năm:<br>
<code>ROI = (Tổng lợi ích − Tổng chi phí) ÷ Tổng chi phí × 100%</code><br>
<code>NPV = Σ [ (Lợi ích_t − Chi phí_t) ÷ (1 + r)^t ]</code> (tính từ t = 0 đến n; NPV &gt; 0 là đáng đầu tư về mặt tài chính).</p>
</div></details>
<p><b>L — Legal Feasibility (Slide 71):</b> Luật pháp, thị trường và quy định có thể định hình hệ thống trước cả khi xác định yêu cầu. 9 khía cạnh cần kiểm tra: <i>Data protection, Privacy, Intellectual property, Industry regulations, Record retention, Electronic transactions, Security requirements, Contractual obligations, Standards</i>. Đầu ra: <i>Legal Requirements → Regulatory Constraints → Security/Privacy Requirements</i>.</p>
<p><b>O — Operational Feasibility (Slide 72):</b> Giả sử hệ thống xây được, có ngân sách và được chấp thuận — liệu nó có thực sự sống sót trong vận hành hằng ngày? 8 khía cạnh: <i>Fit với business process, User adoption, Workflow, Training, Support, Maintenance, Operational responsibility, Service continuity</i>.</p>
<p><b>S — Schedule Feasibility (Slide 73):</b> Không chỉ là “ước lượng thời gian” mà là quản lý bài toán <b>Scope – Time – Resource – Risk</b>. 10 yếu tố cần xét: <i>Required deadline, Development effort, Team capacity, Dependencies, Procurement, Integration, Migration, Testing, Training, Deployment</i>.</p>`,
      visual: null
    },
    {
      heading: "2.7. Các Chiều Khả thi Mở rộng và Phân tích Viability (Slide 74–82)",
      bodyHtml: `<p><b>4 chiều khả thi mở rộng bên cạnh TELOS (Slide 74–77):</b></p>
<ul>
  <li><b>Data Feasibility (Slide 74):</b> Dữ liệu quyết định tính khả thi (đặc biệt với hệ thống dự báo/AI: <code>Model → Data</code>). 6 tiêu chí: <b>Availability</b> (có tồn tại?), <b>Accessibility</b> (truy cập được?), <b>Quality</b> (chính xác, đầy đủ, nhất quán?), <b>Ownership</b> (ai sở hữu?), <b>Integration</b> (kết nối được?), <b>Privacy</b> (giới hạn sử dụng?).</li>
  <li><b>Organizational Environment (Slide 75):</b> Nhiều dự án thất bại không vì phần mềm kém mà vì tổ chức không sẵn sàng thay đổi, phá vỡ văn hóa, <i>resistance to change</i>, thiếu ủng hộ từ lãnh đạo. 6 câu hỏi: Ai sở hữu process? Ai quyết định? Các phòng ban phối hợp thế nào? Quy trình hiện tại có đổi không? Nhân viên đủ năng lực? Có phản kháng thay đổi không?</li>
  <li><b>Security Feasibility (Slide 76):</b> Đánh giá an toàn <i>sớm từ giai đoạn khả thi</i> (không đợi tới NFR). 9 yếu tố: <i>Authentication, Authorization, Data protection, Auditability, Availability, Backup &amp; recovery, Security infrastructure, Security expertise, Risk exposure</i>.</li>
  <li><b>Integration Feasibility (Slide 77):</b> Khả năng kết nối hệ sinh thái (ERP, CRM, Payment, hệ thống chính phủ, API ngoài, Identity systems, Databases). 8 tiêu chí: <i>Interface availability, API, Data compatibility, Protocol, Security, Ownership, Dependency, Reliability</i>.</li>
</ul>
<div class="th-def"><b>Viability — Tính khả thi kinh doanh bền vững (Slide 78–79):</b> Là khả năng một hệ thống hoặc sáng kiến <b>tạo ra, cung cấp và duy trì giá trị</b> trong bối cảnh tổ chức và môi trường của nó.
<ul>
  <li><b>Viability ≠ Profitability:</b> Nhiều hệ thống thông tin tạo giá trị cho tổ chức mà không trực tiếp tạo doanh thu.</li>
  <li><b>Viability rộng hơn Economic Feasibility:</b> Economic chỉ hỏi “chi phí và nguồn lực có khả thi không?”; Viability xem xét thêm định hướng chiến lược, khả năng duy trì dài hạn và sự tồn tại khi môi trường thay đổi.</li>
</ul></div>
<p><b>Sustainability &amp; Life-Cycle Viability (Slide 81–82):</b> Phải đánh giá theo <b>toàn vòng đời</b>, không chỉ tại thời điểm Go-Live (tránh hệ thống thành công lúc ra mắt nhưng thành gánh nặng sau vài năm). 9 yếu tố: <i>Operating cost, Maintenance, Technology evolution, Scalability, Vendor dependency, Skill availability, Data migration, System replacement, Future business changes</i>. Tóm tắt Viability Assessment phải làm rõ 4 câu hỏi: Giá trị nằm ở đâu? Điều kiện nào phải đúng? Rủi ro nào có thể phá vỡ Viability? Những giả định nào cần kiểm chứng?</p>`,
      visual: {
        kind: "table",
        headers: ["Chiều Viability (Slide 80)", "Câu hỏi kiểm chứng"],
        rows: [
          ["Strategic", "Có phù hợp định hướng chiến lược không?"],
          ["Economic", "Giá trị có tương xứng nguồn lực không?"],
          ["Organizational", "Tổ chức có thể duy trì không?"],
          ["Sustainability", "Giá trị có thể kéo dài qua vòng đời không?"],
          ["Environmental", "Môi trường bên ngoài có cho phép tiếp tục không?"]
        ],
        caption: "The Viability Framework — 5 chiều đánh giá bền vững (Slide 80)"
      }
    },
    {
      heading: "2.8. System Request và Project Proposal (Slide 83–92)",
      bodyHtml: `<p><b>Từ cơ hội đến đề xuất dự án (Slide 84):</b> Chuỗi hình thành đề xuất: <code>Environmental Understanding → Problem Identification → Need Discovery → Opportunity Evaluation (DVF) → Project Proposal</code>.</p>
<div class="th-def"><b>System Request (Slide 85–86):</b> Tài liệu chính thức gửi đến bộ phận CNTT để bắt đầu phát triển hoặc thay đổi hệ thống thông tin. Ngắn gọn, xuất phát từ vấn đề/cơ hội thực tế, gắn với mục tiêu tổ chức, <b>không đi vào thiết kế kỹ thuật chi tiết</b>, dùng để xem xét phê duyệt dự án.</div>
<p><b>Phân biệt System Request vs Project Proposal (Slide 86):</b></p>
<ul>
  <li><b>System Request:</b> nhấn mạnh <i>nhu cầu cần thay đổi</i>. <i>(Ví dụ Pet Clinic: “Cần cải thiện quản lý lịch khám và hồ sơ thú cưng.”)</i></li>
  <li><b>Project Proposal:</b> phát triển nhu cầu đó thành đề xuất dự án có mục tiêu, giải pháp, giá trị và định hướng thực hiện cụ thể. <i>(Ví dụ Pet Clinic: đề xuất xây dựng hệ thống quản lý phòng khám với các nhóm khả năng nghiệp vụ, mục tiêu và phạm vi cụ thể.)</i></li>
</ul>
<p><b>Cấu trúc 5 phần của Project Proposal (Slide 88–90):</b></p>
<ol>
  <li><b>A. Bối cảnh &amp; Vấn đề kinh doanh</b> (kế thừa Environmental Modeling): <i>1. Project Background</i> (tổ chức, mô hình vận hành, hệ thống hiện tại, thay đổi môi trường, lý do hình thành nhu cầu) và <i>2. Business Problem</i> (khó khăn, điểm nghẽn, ảnh hưởng stakeholder, hậu quả, nguyên nhân cần kiểm chứng).</li>
  <li><b>B. Business Need &amp; Stakeholder Needs:</b> bước chuyển từ hiện trạng sang nhu cầu thay đổi. Đầu ra: <i>Business Need Statement</i> và <i>Stakeholder Need Summary</i>.</li>
  <li><b>C. Proposed Product / Solution:</b> gồm Product Vision, Proposed Solution, Target Users, Core Capabilities, Value Proposition.</li>
  <li><b>D. Project Objectives &amp; Expected Business Value:</b> gồm Project Objectives, Expected Business Value, Success Criteria.</li>
  <li><b>E. Preliminary Scope &amp; Project Constraints:</b> 6 nhóm ràng buộc — <i>Time, Budget, Resources, Technology, Organization, Compliance</i>.</li>
</ol>
<details class="th-ex"><summary>Ví dụ đề xuất sản phẩm (Slide 91): Pet Clinic Management System</summary><div class="th-ex-body">
<p>5 nhóm khả năng chính (Core Capabilities):</p>
<ul>
  <li>Online Appointment Management</li>
  <li>Customer &amp; Pet Profile Management</li>
  <li>Medical Record Management</li>
  <li>Billing Management</li>
  <li>Management Reporting</li>
</ul>
</div></details>`,
      visual: {
        kind: "table",
        headers: ["Đầu mục của System Request", "Mục đích / Nội dung (Slide 87)"],
        rows: [
          ["Project Title", "Tên dự án ngắn gọn, dễ nhớ"],
          ["Project Sponsor / Requestor", "Ai là người yêu cầu / tài trợ dự án"],
          ["Business Need / Problem Statement", "Vấn đề kinh doanh hoặc cơ hội cần giải quyết"],
          ["Project Vision / Goals", "Mục tiêu dự án, kết quả mong muốn"],
          ["Business Benefits", "Lợi ích kinh tế, vận hành, chiến lược"],
          ["High-level Requirements", "Yêu cầu chức năng / phi chức năng cơ bản"],
          ["Constraints / Assumptions", "Giới hạn công nghệ, ngân sách, nguồn lực, thời gian"],
          ["Feasibility Assessment", "Tóm tắt khả thi kỹ thuật, kinh tế, vận hành, thời gian"],
          ["Expected Deliverables", "Các sản phẩm / kết quả cuối cùng của dự án"],
          ["Risks (optional)", "Các rủi ro chính nếu triển khai"],
          ["Approval / Signature", "Xác nhận của sponsor / management"]
        ],
        caption: "11 đầu mục chính của một System Request (Slide 87)"
      }
    }
  ],
  examTraps: [
    "<b>System Context ≠ System Boundary ≠ System Scope</b> (Slide 28): Context là toàn bộ môi trường và thực thể tương tác; Boundary là đường phân định trong/ngoài hệ thống; Scope là phần dự án <i>cam kết thực hiện</i> ở phiên bản xác định.",
    "<b>Không nhảy thẳng từ Problem sang Solution</b> (Slide 57): Phải đi theo chuỗi <code>Problem → Need → Value → Opportunity → Solution</code>. Opportunity chưa phải Solution!",
    "<b>Observed Problem ≠ System Problem</b> (Slide 51): Chậm trễ, trùng lặp, sai sót chỉ là <i>triệu chứng</i> (symptoms), không phải nguyên nhân gốc rễ.",
    "<b>Technically possible ≠ Technically feasible</b> (Slide 64): Công nghệ có tồn tại nhưng thiếu dữ liệu, nhân sự, hạ tầng hoặc tích hợp kém thì vẫn không khả thi kỹ thuật.",
    "<b>Viability ≠ Profitability và rộng hơn Economic Feasibility</b> (Slide 78–79): Một hệ thống nội bộ không trực tiếp sinh doanh thu vẫn có thể viable nếu tạo và duy trì giá trị bền vững theo 5 chiều (Strategic, Economic, Organizational, Sustainability, Environmental).",
    "<b>System Request không mô tả thiết kế kỹ thuật chi tiết</b> (Slide 85–86): Nó tập trung vào <i>lý do cần làm dự án</i> (nhu cầu kinh doanh) để cấp quản lý xem xét phê duyệt."
  ]
});
