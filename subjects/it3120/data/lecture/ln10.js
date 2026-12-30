window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 10,
  title: "Thiết kế giao diện thành phần & API",
  slide: "Slide L10 · Đầy đủ",
  pages: "93 slides",
  shortChapter: 10,
  quizChapter: 10,
  summary: "Toàn bộ nội dung Bài 10 (Interface Design: Component – Interface – API – Service): chuyển dịch từ Analysis sang Design theo chuỗi Class → Package/Module → Component → Interface → API → Service; thiết kế Component Responsibility &amp; Boundary, Provided/Required Interface, API Contract &amp; các kiểu API (REST, SOAP, GraphQL, gRPC), SOA, Service Governance, Service Orchestration &amp; API Gateway; mở rộng sang thiết kế hệ thống Agentic AI (AI Agent, Tool Calling, Tool Schema, MCP, Workflow/Orchestration, Single/Multi-Agent, A2A, case study Pet Clinic Agent và 8 rủi ro thiết kế); mô hình hóa bằng UML Component, Class và Sequence Diagram.",
  sections: [
    {
      heading: "10.1. Tổng quan, Class Responsibility và Package/Module (Slide 1–11)",
      bodyHtml: `<p>Bài học định vị hoạt động <b>Interface Design</b> trong tiến trình chuyển từ <i>Analysis → Design</i>, theo chuỗi kiến trúc: <b>Design Class → Module → Component → Interface → API/Service</b>. Mục tiêu gồm ba nhóm kỹ năng thực hành cốt lõi và một phần mở rộng hiện đại:</p>
<ul>
  <li><b>Identify:</b> Xác định Component, Interface và trách nhiệm của từng thành phần.</li>
  <li><b>Design:</b> Thiết kế Interface, API và Service Contract để các thành phần tương tác rõ ràng, giảm phụ thuộc.</li>
  <li><b>Model:</b> Sử dụng UML Component, Class và Sequence Diagram để biểu diễn cấu trúc và tương tác giữa các thành phần.</li>
  <li><b>Mở rộng (AI):</b> Hiểu cách thiết kế Interface và API để AI Agent có thể khám phá, truy cập và sử dụng chức năng của hệ thống thông qua Tools hoặc MCP.</li>
</ul>
<div class="th-note"><b>Tại sao chỉ có Use Case và Class Diagram là chưa đủ?</b> Use Case riêng lẻ cần được trừu tượng hóa và gom nhóm thành các thành phần kỹ thuật. Nếu chỉ dừng ở Use Case và Class Diagram, ta chưa biết: (1) hệ thống được chia thành những khối lớn nào, (2) trách nhiệm được phân bố ra sao, (3) phần nào cung cấp chức năng cho phần nào, và (4) các phần mềm giao tiếp với nhau bằng cách nào.</div>
<p><b>Class Diagram chưa phải là cấu trúc phần mềm</b></p>
<p>Class Diagram cho biết các Class nào tồn tại và quan hệ giữa chúng, nhưng nếu không tổ chức Class thành các nhóm trách nhiệm, cấu trúc phần mềm trở nên khó hiểu, trách nhiệm (responsibility) dễ bị phân tán, các Class phụ thuộc chằng chịt vào nhau và khó xác định ranh giới (boundary) của phần mềm.</p>
<div class="th-def"><b>Nguyên tắc nền tảng về Class Responsibility:</b> Một Object tồn tại để thực hiện một hoặc một nhóm responsibility. Nếu một Class có quá nhiều responsibility thì có thể nó đang làm quá nhiều việc; nếu nhiều Class cùng phục vụ một responsibility thì chúng nên được tổ chức thành một nhóm.</div>
<p><b>Package / Module và bài toán gom nhóm (Grouping)</b></p>
<p>Khi hệ thống chỉ có 5–7 Class, ta có thể quan sát toàn bộ dễ dàng; nhưng khi lên tới hàng chục hoặc hàng trăm Class, việc quản lý từng Class riêng lẻ không còn hiệu quả. <b>Package/Module</b> là cách nhóm các Class có liên quan thành một đơn vị tổ chức logic, giúp chuyển câu hỏi từ <i>“Tôi có những Class nào?”</i> sang <i>“Tôi có những nhóm chức năng/trách nhiệm nào?”</i>.</p>
<p>Không gom nhóm máy móc theo kiểu <i>“Class cùng danh từ thì cho vào một chỗ”</i>. Nếu gom sai sẽ dẫn đến Module quá lớn, trộn lẫn responsibility, tăng dependency giữa các Module và khó xác định Component boundary về sau.</p>
<p><b>Module tạo ra Boundary</b></p>
<p>Điểm quan trọng nhất của Module không phải chỉ là “gom Class vào một cái hộp”, mà là bắt đầu thiết lập một <b>ranh giới (boundary)</b> phân tách:</p>
<ul>
  <li><b>Bên trong Module:</b> Những Class nào cùng chịu trách nhiệm thực thi?</li>
  <li><b>Bên ngoài Module:</b> Các thành phần khác cần capability gì từ Module này và Module này cần capability gì từ Module khác?</li>
</ul>
<div class="th-thm"><b>Phân biệt quan trọng — Package/Module ≠ Component:</b> <b>Package/Module</b> trả lời câu hỏi ở mức tổ chức logic <i>“Các Class nào nên được tổ chức cùng nhau?”</i>; còn <b>Component</b> trả lời ở mức cao hơn: <i>“Nhóm phần mềm này cung cấp capability gì cho hệ thống?”</i>. Nhầm lẫn hai khái niệm khiến ta biến mỗi Package thành một Component một cách máy móc và không hiểu vì sao Component cần Interface.</div>
<div class="th-note"><b>Ghi chú đính chính slide:</b> Tiêu đề Slide 7 ghi nhầm chính tả <i>“Pakages”</i>, tên đúng là <b>Packages</b>.</div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí gom nhóm Class", "Câu hỏi kiểm tra khi thiết kế Module"],
        rows: [
          ["Responsibility", "Các Class có cùng mục tiêu không?"],
          ["Collaboration", "Chúng có thường xuyên cộng tác với nhau không?"],
          ["Business concern", "Chúng có cùng mối quan tâm nghiệp vụ (concern) không?"],
          ["Dependency", "Chúng có phụ thuộc chặt với nhau không?"],
          ["Boundary", "Có thể xác định phạm vi ranh giới rõ ràng không?"]
        ],
        caption: "Bảng 5 tiêu chí gom nhóm Class vào Package/Module (Slide 9)."
      }
    },
    {
      heading: "10.2. Thiết kế Component, Responsibility và Boundary (Slide 12–16)",
      bodyHtml: `<p>Khi một nhóm Class trong Package/Module có trách nhiệm (responsibility) và năng lực (capability) tương đối rõ ràng, ta có cơ sở xem xét nó như một <b>Component</b>. Nếu không xác định Component, hệ thống vẫn chỉ là tập hợp rời rạc các Class/Module, thiếu ranh giới phần mềm rõ ràng và chưa có cơ sở để thiết kế Interface.</p>
<div class="th-def">
  <p><b>Component:</b> Đơn vị phần mềm có boundary và responsibility rõ ràng, cung cấp một hoặc một nhóm capability cho các phần khác của hệ thống. Mỗi Component phải có lý do rõ ràng để tồn tại.</p>
  <p><b>Component Responsibility:</b> Trách nhiệm được xem xét ở mức <b>vĩ mô</b> của một khối mô-đun khép kín được tạo thành từ nhiều lớp hợp tác với nhau — khác với trách nhiệm của Class (mức vi mô, tập trung vào dữ liệu và hành động cụ thể của một đối tượng duy nhất). Nếu không rõ responsibility, Component dễ biến thành “thùng chứa” gom bừa nhiều Class.</p>
</div>
<p>Mỗi Component cần làm rõ chuỗi mô tả: <b>Component → Responsibility → Capability</b>.</p>
<details class="th-ex">
  <summary>Ví dụ: Appointment Component (Slide 14)</summary>
  <div class="th-ex-body">
    <div class="code-block"><div class="code-head"><span>Component Spec</span></div><pre><code>Appointment Component
  Responsibility: Manage appointments
  Capability:
    • Book appointment
    • Change appointment
    • Cancel appointment
    • Check availability</code></pre></div>
  </div>
</details>
<p><b>Component Boundary và nguyên tắc che giấu chi tiết nội bộ</b></p>
<ul>
  <li><b>Component Boundary</b> không chỉ là đặt tên cho Component, mà là xác định rõ: bên trong nó tự quản lý những gì (<i>Internal responsibility</i>) và bên ngoài nó cung cấp gì cho phần khác (<i>External responsibility</i>).</li>
  <li>Nếu boundary mờ nhạt, các Component sẽ truy cập trực tiếp vào cấu trúc bên trong của nhau, làm tăng độ ghép nối (<b>coupling</b>).</li>
  <li><b>Nguyên tắc “không biết quá nhiều về nhau”:</b> Component A không nên biết chi tiết cài đặt bên trong Component B; A chỉ cần biết <i>B cung cấp capability gì</i> và <i>giao tiếp với B như thế nào</i>. Lợi ích: giảm coupling, thay đổi nội bộ ít ảnh hưởng thành phần khác, dễ bảo trì và dễ thay thế Component — đây chính là tiền đề dẫn tới <b>Interface</b>.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Package / Module", "Component"],
        rows: [
          ["Bản chất tổ chức", "Tổ chức Class", "Tổ chức phần mềm"],
          ["Mức độ ranh giới", "Chủ yếu ở mức logic", "Boundary rõ hơn"],
          ["Vai trò chính", "Nhóm các Class liên quan", "Cung cấp một capability"],
          ["Trọng tâm", "Structure (cấu trúc)", "Responsibility / capability"],
          ["Quan hệ với Interface", "Là cơ sở để xác định Component", "Có thể expose Interface"]
        ],
        caption: "So sánh Package/Module và Component (Slide 14)."
      }
    },
    {
      heading: "10.3. Thiết kế Interface: Contract, Provided và Required (Slide 17–25)",
      bodyHtml: `<p>Mặc dù các Component được tách theo <b>Single Responsibility Principle</b>, không Component nào hoạt động hoàn toàn cô lập. Ví dụ, <i>Appointment Component</i> cần biết <i>“Doctor có còn thời gian trống không?”</i>, nhưng nó không nên chọc thẳng vào bên trong <i>Doctor Management</i> để tự truy vấn dữ liệu mà cần một điểm giao tiếp rõ ràng.</p>
<div class="th-def"><b>Interface:</b> Là hợp đồng (<b>contract</b>) xác định các khả năng (capability) mà một thành phần cung cấp hoặc yêu cầu, cùng với cách các thành phần khác tương tác với nó.</div>
<p><b>Interface = Contract</b></p>
<p>Một hợp đồng giao tiếp tốt trả lời bốn câu hỏi: (1) Có những gì được cung cấp? (2) Ai có thể sử dụng nó? (3) Có thể yêu cầu những gì? (4) Thông tin nào được trao đổi? Qua đó, Interface che giấu implementation, giảm phụ thuộc trực tiếp và tạo boundary rõ ràng giữa <b>Consumer</b> và <b>Provider</b>.</p>
<div class="code-block"><div class="code-head"><span>Mô hình Provider – Contract – Consumer (Slide 20)</span></div><pre><code>Doctor Management Component
        │ provides
        ▼
  [ Doctor Availability Interface: checkAvailability(...) ]
        ▲
        │ uses / needs
Appointment Management Component</code></pre></div>
<p><b>Provided Interface và Required Interface</b></p>
<p>Giao tiếp luôn có hai phía: bên cung cấp capability và bên cần capability. Nếu chỉ xác định Provider mà quên Consumer thì mô tả giao tiếp chưa đầy đủ. Hai khái niệm này giúp làm rõ ba câu hỏi: <i>Ai cần? Cần gì? Ai cung cấp?</i></p>
<p><b>Interface không phải là Implementation</b></p>
<p>Rất dễ nhầm khái niệm Interface trong thiết kế hệ thống với <code>Java Interface</code> hay <code>C# Interface</code> trong mã nguồn. Ở góc độ thiết kế, ta phân tách rạch ròi hai tầng câu hỏi:</p>
<ul>
  <li><b>WHAT (Interface / Design):</b> Capability là gì? Hợp đồng giao tiếp gồm những gì? (Ví dụ: <i>Check Doctor Availability</i> — “Cho biết bác sĩ có lịch trống hay không”).</li>
  <li><b>HOW (Implementation / Code):</b> Capability đó được cài đặt bằng thuật toán, logic nội bộ và công nghệ gì? (Ví dụ: truy vấn Database, business logic, application code).</li>
</ul>
<p><b>Xác định Interface từ Use Case và Interaction Design</b></p>
<p>Interface không được nghĩ ra tùy ý; nó xuất hiện khi một Component cần capability của Component khác để hoàn thành Use Case. Nhờ vậy, thiết kế luôn truy vết (trace) được về Analysis:</p>
<div class="code-block"><div class="code-head"><span>Chuỗi truy vết và quy trình xác định Interface (Slide 23, 25)</span></div><pre><code>System Function → Use Case → Responsibilities → Components → Interaction → Interface → Contract

Ví dụ Use Case: Book Appointment
  Appointment Component
    ├── Check Doctor Availability
    ├── Create Appointment
    └── Send Notification</code></pre></div>
<p>Nếu ở <i>Interaction Design</i> ta hỏi <i>“Ai tương tác với ai để hoàn thành Use Case?”</i>, thì <i>Interface Design</i> đi thêm một bước: <i>“Nếu hai Component cần tương tác, chúng giao tiếp qua contract nào?”</i>. Quy trình này tránh tạo ra hàng loạt Interface/API thừa không có lý do nghiệp vụ.</p>`,
      visual: {
        kind: "table",
        headers: ["Khía cạnh", "Provided Interface", "Required Interface"],
        rows: [
          ["Vai trò của Component", "Provider (bên cung cấp)", "Consumer (bên yêu cầu sử dụng)"],
          ["Câu hỏi trả lời", "Component cung cấp capability gì?", "Component cần capability gì từ bên khác?"],
          ["Ký hiệu UML (liên kết mục 10.8)", "Hình tròn — lollipop", "Hình bán nguyệt — socket"]
        ],
        caption: "Hai phía của giao tiếp thông qua Interface (Slide 21, 88)."
      }
    },
    {
      heading: "10.4. Thiết kế API, API Contract và các kiểu API phổ biến (Slide 26–34)",
      bodyHtml: `<p>Interface ở mức thiết kế mới nói <i>“Component cung cấp capability này qua contract nào”</i>. Để Consumer thực sự tiếp cận được contract đó qua mạng hoặc giữa các mô-đun phần mềm, ta cần một cơ chế truy cập cụ thể: <b>API</b>.</p>
<div class="th-def"><b>API (Application Programming Interface):</b> Là tập hợp các điểm truy cập và quy tắc cho phép một phần mềm sử dụng capability hoặc chức năng được cung cấp bởi phần mềm khác. Trong OOAD, API là cách một Interface được <b>expose</b> ra bên ngoài.</div>
<p>Một API xác định sáu nội dung chính: (1) Chức năng có thể sử dụng, (2) Cách gửi yêu cầu, (3) Dữ liệu đầu vào, (4) Dữ liệu đầu ra, (5) Quy tắc giao tiếp, (6) Cách xử lý lỗi.</p>
<p><b>Cơ chế hoạt động Request–Response (Slide 29)</b></p>
<p>API không phải bản thân capability mà là cầu nối để capability được đưa ra bên ngoài. Luồng Request–Response gồm 5 bước:</p>
<ol>
  <li>Client gửi request.</li>
  <li>API nhận và kiểm tra request.</li>
  <li>Backend xử lý nghiệp vụ.</li>
  <li>API trả response.</li>
  <li>Client sử dụng kết quả.</li>
</ol>
<div class="th-thm"><b>Đừng nhầm lẫn Interface = API (Slide 30):</b> Nhầm lẫn này khiến người thiết kế nhảy quá sớm vào URL, HTTP, JSON, Controller, Framework. Hãy nhớ:<br>
• <b>Interface</b> = contract giao tiếp, thiên về thiết kế, trả lời <i>“Cung cấp gì?”</i> (Ví dụ: <code>Doctor Availability Interface</code>).<br>
• <b>API</b> = cách contract được expose, cung cấp điểm truy cập, trả lời <i>“Truy cập như thế nào?”</i> (Ví dụ: <code>CheckAvailability(...)</code>).</div>
<p><b>API Contract (Slide 31)</b></p>
<p>Một API có thể chạy đúng ở phía server nhưng vẫn gây lỗi cho client nếu hai bên hiểu khác nhau về dữ liệu, quy tắc hoặc ý nghĩa kết quả. <b>API Contract</b> là thỏa thuận xác định: API cung cấp operation nào, Input/Output là gì, Consumer được phép yêu cầu gì và kết quả mang ý nghĩa gì.</p>
<p><b>REST API — Các thành phần cốt lõi (Slide 32)</b></p>
<p><b>REST (Representational State Transfer)</b> là một kiểu kiến trúc (architectural style) cho hệ thống giao tiếp qua mạng, thường dùng giao thức HTTP và định dạng JSON. Một REST API thường gồm: <b>Resource</b> (đối tượng nghiệp vụ), <b>URI</b> (địa chỉ tài nguyên), <b>HTTP Method</b> (hành động/thao tác), <b>Request</b> và <b>Response</b>.</p>
<details class="th-ex">
  <summary>Ví dụ API Contract: Create Appointment (Slide 33)</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>API Name:</b> Create Appointment</li>
      <li><b>Endpoint:</b> <code>/api/v1/appointments</code> · <b>Method:</b> <code>POST</code> · <b>Authentication:</b> Required</li>
      <li><b>Input:</b> Pet ID, Doctor ID, Appointment Time</li>
      <li><b>Responses:</b> <code>201 Created</code> (thành công), <code>400 Bad Request</code> (lỗi validation), <code>404 Not Found</code> (không tìm thấy dữ liệu), <code>409 Conflict</code> (xung đột lịch hẹn)</li>
      <li><b>Business Rules:</b> (1) Pet phải tồn tại; (2) Doctor phải tồn tại và đang hoạt động; (3) Thời gian khám hợp lệ; (4) Không tạo lịch trùng với lịch bác sĩ; (5) Người dùng có quyền đặt lịch.</li>
    </ul>
    <p><i>Lưu ý:</i> Contract làm rõ những quy tắc client cần biết, không nhất thiết công khai toàn bộ logic nội bộ.</p>
  </div>
</details>
<details class="th-ex">
  <summary>Ví dụ ánh xạ Use Case “Book Appointment” thành API (Slide 34)</summary>
  <div class="th-ex-body">
    <p><b>Actor:</b> Pet Owner · <b>Goal:</b> Đặt lịch khám · <b>Preconditions:</b> Đã xác thực; thú cưng tồn tại.</p>
    <p><b>Main Flow:</b> Chọn thú cưng → Chọn bác sĩ → Chọn thời gian → Gửi yêu cầu → Hệ thống kiểm tra lịch trống → Tạo lịch hẹn → Trả kết quả.</p>
    <ul>
      <li>Xem thú cưng → <code>GET /pets</code></li>
      <li>Xem bác sĩ → <code>GET /veterinarians</code></li>
      <li>Tìm lịch trống → <code>GET /availability</code></li>
      <li>Tạo lịch → <code>POST /appointments</code></li>
      <li>Xem lịch đã đặt → <code>GET /appointments/{id}</code></li>
    </ul>
    <p>API Design không bắt đầu bằng việc nghĩ ra endpoint, mà bắt đầu từ việc hiểu nghiệp vụ và Use Case.</p>
  </div>
</details>`,
      visual: {
        kind: "table",
        headers: ["Loại API", "Đặc điểm chính", "Ví dụ sử dụng"],
        rows: [
          ["REST API", "Sử dụng HTTP, thường trao đổi JSON", "Web, mobile, tích hợp dịch vụ (service integration)"],
          ["SOAP API", "Dựa trên XML và quy tắc giao thức SOAP", "Một số hệ thống doanh nghiệp, legacy"],
          ["GraphQL API", "Client tự yêu cầu đúng cấu trúc dữ liệu cần thiết", "Ứng dụng có nhu cầu truy vấn linh hoạt"],
          ["gRPC", "Giao tiếp dựa trên RPC và Protocol Buffers", "Giao tiếp hiệu năng cao giữa các service"]
        ],
        caption: "So sánh bốn loại API phổ biến (Slide 32)."
      }
    },
    {
      heading: "10.5. Thiết kế Service, SOA, Governance và API Gateway (Slide 35–50)",
      bodyHtml: `<p>Hệ thống thông tin không chỉ là tập hợp các API rời rạc. Khi có thể có hàng trăm API, ta cần tổ chức chúng thành những đơn vị có trách nhiệm nghiệp vụ, quản lý dữ liệu và phối hợp rõ ràng — đó là bước chuyển từ <i>API Design</i> sang <i>Service Design</i>.</p>
<div class="th-def"><b>Service:</b> Là một khả năng (capability) có ý nghĩa nghiệp vụ mà hệ thống cung cấp cho ứng dụng, hệ thống hoặc thành phần khác thông qua một giao diện được xác định. Service giúp nhìn Component từ góc độ <b>Consumer</b>.</div>
<p>Một Service thường có: (1) trách nhiệm nghiệp vụ rõ ràng, (2) giao diện truy cập, (3) logic xử lý, (4) dữ liệu hoặc quyền truy cập dữ liệu, (5) quy tắc và điều kiện thực thi, và (6) khả năng tái sử dụng bởi nhiều thành phần. Ví dụ: <b>Appointment Service</b> của Pet Clinic cung cấp các năng lực <i>Book / Cancel / Reschedule / Check Appointment</i>.</p>
<div class="th-thm"><b>Hai nhầm lẫn kinh điển cần tránh (Slide 38–41):</b><br>
• <b>Service ≠ API:</b> Service là <i>What is offered</i> (năng lực được cung cấp); API là <i>How it is exposed/accessed</i> (giao diện truy cập). Một Service có thể có nhiều API.<br>
• <b>Service ≠ Class:</b> Class thực thi hành vi nội bộ (ví dụ <code>AppointmentManager</code>); Service là góc nhìn bên ngoài về capability (ví dụ <i>Book Appointment</i>), bên trong có thể cần nhiều Class phối hợp.<br>
• <b>Chuỗi quan hệ tổng kết:</b> Consumer sử dụng <b>API</b> (expose <b>Interface</b>/contract) để tiếp cận <b>Service</b> (capability) do <b>Component</b> (provider) cung cấp.</div>
<p><b>Service Design — Quy trình 9 bước và Service Boundary (Slide 42–44)</b></p>
<ol>
  <li>Phân tích Business Requirements.</li>
  <li>Xác định Business Capabilities.</li>
  <li>Xác định Service Candidate.</li>
  <li>Mô tả trách nhiệm từng Service.</li>
  <li>Thiết kế API và Service Contract.</li>
  <li>Xác định quyền sở hữu dữ liệu.</li>
  <li>Xác định các mối phụ thuộc.</li>
  <li>Xây dựng Service Architecture.</li>
  <li>Kiểm tra tính phù hợp với yêu cầu.</li>
</ol>
<p><b>Service Boundary</b> xác định phạm vi trách nhiệm, nghiệp vụ và dữ liệu do một Service sở hữu (ví dụ Appointment Service quản lý lịch hẹn, không quản lý toàn bộ hồ sơ bệnh án hay thanh toán). Cần hỏi: trách nhiệm nghiệp vụ là gì, dữ liệu nào thuộc quyền quản lý, chức năng nào mở ra ngoài, quy tắc nào thực thi bên trong, và có quá nhiều phụ thuộc giữa các Service hay không?</p>
<p><b>SOA, Reusability và Service Governance (Slide 45–47)</b></p>
<ul>
  <li><b>SOA (Service-Oriented Architecture):</b> Kiến trúc tổ chức hệ thống thành các Service giao tiếp qua hợp đồng xác định nhằm tái sử dụng năng lực nghiệp vụ, giảm phụ thuộc trực tiếp, tích hợp đa ứng dụng và tăng khả năng mở rộng. Ví dụ Pet Clinic có <i>Appointment Service</i>, <i>Billing Service</i> và <i>Inventory Service</i> dùng chung cho website khách hàng, app nhân viên, app bác sĩ và AI Agent trong tương lai — giảm trùng lặp và thống nhất quy tắc xử lý.</li>
  <li><b>Service Governance:</b> Quản lý Service như một tài sản phần mềm gồm 9 hạng mục: Service Catalog, Naming Convention, API Standards, Security Policy, Version Management, Ownership, Monitoring, Lifecycle Management và Documentation. (Ví dụ Service Catalog Pet Clinic: <i>Appointment</i> – Appointment Team; <i>Pet Record</i> – Pet Care Team; <i>Billing</i> – Finance Team; <i>Notification</i> – Platform Team).</li>
</ul>
<p><b>Service Integration, Orchestration và API Gateway (Slide 48–50)</b></p>
<ul>
  <li><b>Service Integration:</b> Kết nối các Service để thực hiện nghiệp vụ xuyên hệ thống; cần giải quyết cách giao tiếp, dữ liệu trao đổi, thứ tự gọi, xử lý khi một Service lỗi và tránh phụ thuộc quá chặt.</li>
  <li><b>Service Orchestration:</b> Sự phối hợp nhiều dịch vụ độc lập, liên kết lỏng lẻo để hoàn thành một quy trình kinh doanh trọn vẹn (dữ liệu, luồng tự động, hành động con người và AI Agent). Hai đặc điểm cốt lõi: <b>Trừu tượng hóa theo quy trình</b> (process-centric thay vì schema-centric) và <b>Tính toàn vẹn giao dịch</b> (nếu lỗi, phối hợp quy tắc bù trừ — compensation — để khôi phục nhất quán).</li>
  <li><b>SOAP (Service Orchestration and Automation Platform):</b> Thuật ngữ dùng trên Slide 49 chỉ nền tảng điều phối và tự động hóa dịch vụ thống nhất, thay thế các kịch bản tự động hóa phân tán rời rạc.</li>
  <li><b>API Gateway:</b> Điểm truy cập tập trung cho các API của hệ thống, đảm nhiệm: Routing request đến Service phù hợp, Authentication và một số cơ chế Authorization, Rate limiting, Request/Response transformation, Logging và monitoring, và quản lý API access.</li>
</ul>
<div class="th-note"><b>Lưu ý đính chính và bẫy thuật ngữ (Slide 32 vs Slide 49):</b> Slide 49 viết tắt <b>SOAP</b> là <i>Service Orchestration and Automation Platform</i> — hoàn toàn KHÁC với <b>SOAP API</b> (giao thức dựa trên XML) ở Slide 32! Ngoài ra, tiêu đề Slide 41 ghi nhầm <i>“Tống kết”</i> (đúng: <b>Tổng kết</b>).</div>`,
      visual: {
        kind: "table",
        headers: ["Khái niệm", "Trả lời câu hỏi", "Ví dụ (Pet Clinic)"],
        rows: [
          ["Component", "Hệ thống được chia thành những thành phần nào?", "Appointment Component"],
          ["Interface", "Thành phần giao tiếp bằng hợp đồng nào?", "IAppointment"],
          ["API", "Phần mềm khác truy cập chức năng bằng cách nào?", "Appointment REST API"],
          ["Service", "Hệ thống cung cấp năng lực nghiệp vụ nào?", "Appointment Service"]
        ],
        caption: "Bảng phân biệt Component, Interface, API và Service (Slide 38)."
      }
    },
    {
      heading: "10.6. Thiết kế mở rộng với AI: AI Agent, Tool Calling và MCP (Slide 51–70)",
      bodyHtml: `<p>Trong hệ thống truyền thống, người dùng phải tự hiểu quy trình và phối hợp nhiều chức năng cố định (ví dụ Pet Clinic 6 bước: nhập thú cưng → tìm bác sĩ → kiểm tra lịch → chọn giờ → xác nhận → gửi thông báo). <b>Agentic AI</b> chuyển dịch mô hình tương tác từ <i>theo chức năng</i> sang <i>theo mục tiêu</i> — tuy nhiên Agent không xóa bỏ UI hay workflow truyền thống; hệ thống thực tế thường kết hợp cả ba.</p>
<ul>
  <li><b>Traditional Application:</b> Người dùng chọn chức năng, quy trình cố định, tương tác theo màn hình, người dùng tự phối hợp chức năng, kết quả theo thao tác.</li>
  <li><b>Agentic Application:</b> Người dùng mô tả mục tiêu tự nhiên (ví dụ: <i>“Đặt lịch khám cho Milo cuối tuần, ưu tiên bác sĩ cũ”</i>), Agent chọn bước tiếp theo, tương tác hội thoại/mục tiêu, phối hợp API và Service để hoàn thành nhiệm vụ.</li>
</ul>
<div class="th-def">
  <p><b>AI Agent:</b> Hệ thống sử dụng AI để diễn giải mục tiêu, lựa chọn hành động, tương tác với môi trường qua công cụ (tools) và điều chỉnh dựa trên kết quả. 5 đặc điểm: <b>Goal-oriented</b>, <b>Context-aware</b>, <b>Tool-using</b>, <b>Action-taking</b>, <b>Feedback-driven</b>. Khác <b>Chatbot</b> (tập trung hội thoại), Agent còn hành động ngoài việc trả lời.</p>
  <p><b>4 cấp độ khái niệm (Slide 56):</b> <i>AI-enabled Application</i> (tích hợp AI vào một chức năng, vd dự đoán nhu cầu) · <i>AI Assistant</i> (hỗ trợ hội thoại/tác vụ, vd giải đáp dịch vụ) · <i>AI Agent</i> (chọn hành động, dùng Tool đạt mục tiêu) · <i>Agentic System</i> (tổ chức một hoặc nhiều Agent cùng Services, công cụ và kiểm soát).</p>
</div>
<p><b>Chu trình hoạt động của Agent (Slide 57)</b></p>
<p><b>Observe</b> (tiếp nhận yêu cầu/môi trường) → <b>Interpret</b> (diễn giải mục tiêu &amp; ngữ cảnh) → <b>Plan</b> (xác định bước) → <b>Act</b> (chọn và gọi công cụ) → <b>Observe Result</b> (nhận kết quả) → <b>Evaluate</b> (đã đạt mục tiêu chưa?) → <b>Continue or Stop</b> (tiếp tục, hỏi người dùng hoặc kết thúc).</p>
<p><b>Workflow Automation ≠ AI Agent và khi nào nên dùng Agent (Slide 58–59)</b></p>
<ul>
  <li><b>Workflow Automation:</b> Bước đi xác định trước, nhánh lập trình rõ, dễ kiểm thử theo kịch bản, phù hợp quy trình ổn định (vd: đặt lịch xong tự gửi email xác nhận).</li>
  <li><b>AI Agent:</b> Có thể chọn bước tiếp theo dựa trên ngữ cảnh/mục tiêu, phù hợp yêu cầu ngôn ngữ tự nhiên, nhiều bước, đầu vào chưa đầy đủ hoặc biến động (vd: tìm lịch theo nhiều điều kiện linh hoạt).</li>
  <li><b>KHÔNG nên mặc định dùng Agent khi:</b> Nghiệp vụ có quy tắc cứng rõ ràng, tác vụ đơn giản, cần độ chính xác tuyệt đối/kết quả xác định (như tính hóa đơn trong <i>Billing Service</i>), hoặc chi phí/độ trễ/rủi ro AI không phù hợp.</li>
</ul>
<p><b>Kiến trúc tổng quát AI Agent &amp; vai trò của LLM (Slide 60–61)</b></p>
<p>Mô hình kiến trúc khái niệm gồm 8 thành phần: (1) User Goal, (2) LLM / Reasoning Model, (3) Context, (4) Planner, (5) Tool Interface, (6) Execution Environment, (7) Observation / Feedback, (8) Guardrails. Lưu ý cốt lõi: <b>LLM chỉ suy luận, không phải nguồn dữ liệu nghiệp vụ có thẩm quyền</b> — hệ thống nghiệp vụ (Appointment Service, Pet Record Service) mới là nơi cung cấp dữ liệu thật và thực thi quy tắc chính thức.</p>
<p><b>Tool, Tool Calling và thiết kế Tool Schema (Slide 62–64)</b></p>
<p><b>Tool</b> là khả năng cung cấp cho Agent qua giao diện định nghĩa rõ (tên, mô tả, input schema, output schema, quyền truy cập, quy tắc thực thi, xử lý lỗi). Ví dụ 5 Tool Pet Clinic: <code>get_pet_profile</code>, <code>find_veterinarians</code>, <code>check_availability</code>, <code>create_appointment</code>, <code>cancel_appointment</code>.</p>
<p><b>Quy trình Tool Calling (6 bước):</b> Người dùng đưa yêu cầu → Agent xác định cần dùng Tool → LLM tạo lời gọi Tool theo schema → Runtime kiểm tra dữ liệu/quyền và thực thi → Tool trả kết quả → Agent tiếp tục suy luận hoặc trả lời.</p>
<div class="code-block"><div class="code-head"><span>JSON — Ví dụ lời gọi Tool và Tool Schema (Slide 63–64)</span></div><pre><code>{
  "tool": "check_availability",
  "arguments": {
    "veterinarian_id": "VET-102",
    "date": "2026-11-14"
  }
}

{
  "name": "check_availability",
  "description": "Find available appointment slots",
  "parameters": {
    "veterinarian_id": "string",
    "date": "string"
  }
}</code></pre></div>
<p><b>Nguyên tắc thiết kế Tool Schema:</b> Mỗi Tool có một trách nhiệm rõ ràng; mô tả ngữ nghĩa cụ thể (khi nào dùng, trường bắt buộc, ràng buộc, giá trị trả về, hành vi lỗi); không cấp quyền vượt nhu cầu; phân biệt Tool <i>đọc</i> và Tool <i>thay đổi dữ liệu</i>; không nhồi toàn bộ nghiệp vụ vào một Tool khổng lồ.</p>
<div class="th-thm"><b>Vì sao KHÔNG cho Agent truy cập trực tiếp Database? (Slide 66)</b><br>
Sáu rủi ro nghiêm trọng: (1) bỏ qua Business Rules, (2) truy cập dữ liệu vượt quyền, (3) làm sai lệch dữ liệu, (4) khó kiểm soát transaction, (5) khó audit và truy vết, (6) tăng nguy cơ dữ liệu không nhất quán.<br>
<b>Kiến trúc khuyến nghị:</b> <code>Agent → Tool/API → Business Service → Repository → Database</code></div>
<p><b>MCP — Model Context Protocol (Slide 67–70)</b></p>
<p>Khi Agent phải kết nối nhiều hệ thống (CRM, ERP, DB, file, lịch, email...), tích hợp riêng lẻ từng cặp sẽ rất tốn kém và khó bảo trì. <b>MCP</b> là giao thức mở do <b>Anthropic</b> phát triển giúp chuẩn hóa kết nối giữa ứng dụng AI và nguồn dữ liệu/công cụ bên ngoài. <b>MCP KHÔNG thay thế REST API hay Service hiện có</b> — nó là lớp giao thức tích hợp dành cho ứng dụng AI.</p>
<ul>
  <li><b>4 thành phần kiến trúc MCP:</b> <b>MCP Host</b> (ứng dụng AI chứa Agent) → <b>MCP Client</b> (quản lý kết nối MCP) → <b>MCP Server</b> (expose Tools, Resources, Prompts) → <b>External System</b> (API, database, ứng dụng nghiệp vụ).</li>
  <li><b>3 năng lực MCP Server cung cấp:</b> <b>Tools</b> (thực hiện hành động: kiểm tra/tạo lịch), <b>Resources</b> (cung cấp dữ liệu/ngữ cảnh: thông tin dịch vụ, quy trình), <b>Prompts</b> (mẫu hướng dẫn quy trình tương tác).</li>
  <li><i>Lưu ý:</i> MCP chuẩn hóa cách cung cấp khả năng cho AI nhưng không tự động đảm bảo dữ liệu an toàn hay hành động đúng nghiệp vụ.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Khía cạnh", "API", "Agent Tool"],
        rows: [
          ["Đối tượng sử dụng", "Giao diện cho phần mềm truy cập", "Giao diện được Agent sử dụng"],
          ["Thiết kế hướng tới", "Developer / System", "Để AI hiểu và tự lựa chọn"],
          ["Đặc tả", "Contract kỹ thuật", "Schema và mô tả ngữ nghĩa"],
          ["Phạm vi phơi bày", "Phục vụ nhiều loại client", "Thường expose có chọn lọc cho Agent"]
        ],
        caption: "So sánh API và Agent Tool — Tool có thể gọi API hiện có mà không cần viết lại Service (Slide 65)."
      }
    },
    {
      heading: "10.7. Agentic Workflow, Orchestration, Multi-Agent và Case Study Pet Clinic Agent (Slide 71–82)",
      bodyHtml: `<p><b>Traditional Workflow vs Agent Workflow (Slide 71)</b></p>
<ul>
  <li><b>Traditional Workflow:</b> Nhánh và điều kiện chuyển bước được lập trình cố định, dễ kiểm thử theo nhánh, hợp nghiệp vụ ổn định (ví dụ: lịch trống thì đặt, không trống thì báo lỗi).</li>
  <li><b>Agent Workflow:</b> Agent có thể chọn bước dựa trên ngữ cảnh/kết quả, thích nghi tình huống mở (ví dụ: nếu hết lịch thì tìm giờ gần nhất và hỏi lại người dùng). Tuy vậy, các hành động quan trọng <b>phải bị giới hạn bằng workflow, business rules và human approval</b>.</li>
</ul>
<p><b>Orchestration trong Agentic System (Slide 72)</b></p>
<p><b>Orchestration</b> quản lý: chọn Agent/Tool, phân chia nhiệm vụ, thứ tự thực hiện, theo dõi trạng thái, xử lý lỗi/retry, kiểm soát thời gian &amp; chi phí, và yêu cầu <i>Human Approval</i>. Điểm quan trọng: <b>bộ điều phối không nhất thiết phải do AI thực hiện</b> — một bộ điều phối truyền thống vẫn có thể quản lý workflow và chỉ gọi AI ở những bước cần thiết.</p>
<p><b>Single-Agent, Multi-Agent và A2A (Slide 73–74)</b></p>
<ul>
  <li><b>Single-Agent System:</b> Một Agent dùng nhiều Tool; kiến trúc đơn giản, dễ quản lý, chi phí phối hợp thấp.</li>
  <li><b>Multi-Agent System:</b> Nhiều Agent chuyên biệt phối hợp (ví dụ: Coordinator Agent, Appointment Agent, Pet Information Agent, Clinic Operations Agent). Giúp phân chia/chuyên biệt hóa/mở rộng, nhưng làm tăng độ phức tạp giao tiếp, trùng lặp công việc, chi phí, độ trễ và khó kiểm soát quyền. <i>Chỉ dùng Multi-Agent khi lợi ích phân chia vượt chi phí phối hợp.</i></li>
  <li><b>Agent-to-Agent (A2A):</b> Cần xác định Agent chịu trách nhiệm chính, Agent nhận nhiệm vụ, mức chia sẻ dữ liệu, định dạng kết quả, người kiểm tra cuối cùng và xử lý khi một Agent không phản hồi. <b>Lưu ý phân biệt:</b> <b>A2A</b> hướng giao tiếp giữa các Agent; <b>MCP</b> hướng kết nối ứng dụng AI với công cụ và ngữ cảnh (context).</li>
</ul>
<p><b>Quy trình thiết kế Agentic System (Slide 75)</b></p>
<p>Không bắt đầu bằng việc chọn LLM hay framework! Quy trình 9 bước: <i>Identify Business Goal → Identify User Tasks → Decide Agent vs Traditional Workflow → Define Agent Responsibilities → Identify Tools and APIs → Define Service Boundaries → Design Agent Workflow → Define Security and Approval → Evaluate and Test</i>. Năm đầu ra thiết kế: <b>Agent Specification</b>, <b>Tool Catalog</b>, <b>Agent Workflow Diagram</b>, <b>Service/Agent Architecture</b>, <b>Security &amp; Evaluation Plan</b>.</p>
<details class="th-ex">
  <summary>Case Study: Pet Clinic Agent (Slide 76–81)</summary>
  <div class="th-ex-body">
    <p><b>User Goal:</b> <i>“Tìm và đặt lịch khám cho Milo vào cuối tuần, ưu tiên bác sĩ đã từng khám cho bé.”</i></p>
    <p><b>5 ràng buộc an toàn bắt buộc:</b> Không đặt khi chưa đủ thông tin; không tự chọn lịch ngoài điều kiện; không tạo lịch trùng; không truy cập hồ sơ ngoài quyền; không tự thực hiện hành động quan trọng khi chưa có xác nhận của người dùng.</p>
    <p><b>Phân bổ trách nhiệm:</b> <i>Appointment Agent</i> (hiểu yêu cầu &amp; điều phối) · <i>Pet Record Service</i> (hồ sơ thú cưng) · <i>Veterinarian Service</i> (bác sĩ) · <i>Appointment Service</i> (lịch hẹn &amp; quy tắc cuối cùng) · <i>Notification Service</i> (gửi thông báo sau khi đặt thành công) · <i>Tool Interface</i> · <i>API Gateway</i>.</p>
    <p><b>5 Tools đề xuất:</b> <code>get_pet_profile</code>, <code>get_previous_veterinarian</code>, <code>check_availability</code>, <code>create_appointment</code>, <code>send_confirmation</code>.</p>
    <p><b>Điểm phân tích Workflow &amp; Kiến trúc:</b> Agent có thể lặp khi chưa tìm thấy lịch phù hợp nhưng phải dừng nếu người dùng không xác nhận; <i>Appointment Service</i> kiểm tra nghiệp vụ cuối cùng; <i>Notification Service</i> chỉ chạy sau khi đặt thành công; Agent không trực tiếp quản lý transaction nghiệp vụ; Event hỗ trợ tác vụ hậu xử lý; Database chỉ được truy cập qua Service.</p>
  </div>
</details>
<div class="th-note"><b>Ghi chú slide:</b> Slide 78 (<i>Thiết kế Agent Workflow</i>) và Slide 80 (<i>Thiết kế Agentic System Architecture</i>) là sơ đồ minh họa dạng ảnh (phần phân tích chi tiết nằm trên Slide 79 và Slide 81).</div>`,
      visual: {
        kind: "table",
        headers: ["Rủi ro trong Agentic System", "Giải pháp thiết kế kiểm soát"],
        rows: [
          ["Agent chọn sai Tool", "Tool description và schema rõ ràng"],
          ["Agent tạo thông tin không chính xác", "Kiểm tra chéo bằng dữ liệu từ Service"],
          ["Gọi Tool nhiều lần", "Giới hạn số lần gọi và đảm bảo idempotency"],
          ["Hành động ngoài quyền", "Authorization và nguyên tắc least privilege"],
          ["Lặp vô hạn", "Giới hạn vòng lặp và timeout"],
          ["Dữ liệu đầu vào độc hại", "Validate input và kiểm soát instruction"],
          ["Kết quả không đáng tin", "Human review và evaluation"],
          ["Lỗi hệ thống bên ngoài", "Retry có kiểm soát và fallback"]
        ],
        caption: "Tám rủi ro phổ biến và giải pháp thiết kế trong Agentic System (Slide 82)."
      }
    },
    {
      heading: "10.8. Biểu diễn bằng UML Component, Class và Sequence Diagram (Slide 83–93)",
      bodyHtml: `<p>Sau khi xác định Component, Interface, API và Service, cần trực quan hóa bằng <b>UML</b> để BA, Software Architect và Developer thống nhất cách hiểu. Lưu ý: <b>UML không định nghĩa một ký hiệu Service riêng biệt bắt buộc</b> — Service thường được biểu diễn như một Component hoặc gắn stereotype <code>&lt;&lt;service&gt;&gt;</code>.</p>
<p><b>UML Component Diagram — 5 thành phần cốt lõi (Slide 87–88)</b></p>
<ul>
  <li><b>Component:</b> Đơn vị phần mềm có trách nhiệm xác định.</li>
  <li><b>Interface:</b> Hợp đồng mà Component cung cấp hoặc yêu cầu.</li>
  <li><b>Dependency:</b> Quan hệ phụ thuộc giữa các thành phần.</li>
  <li><b>Provided Interface:</b> Interface mà Component cung cấp — biểu diễn bằng <b>hình tròn (lollipop)</b>.</li>
  <li><b>Required Interface:</b> Interface mà Component cần sử dụng — biểu diễn bằng <b>hình bán nguyệt (socket)</b>.</li>
</ul>
<p><b>UML Class Diagram biểu diễn API và Interface (Slide 89)</b></p>
<p>Mô tả chi tiết Interface, operation và kiểu dữ liệu ở mức thiết kế: <code>AppointmentAPI</code> định nghĩa các operation với stereotype <code>&lt;&lt;interface&gt;&gt;</code> và visibility public (<code>+</code>), các tham số như <code>request</code>, <code>id</code>, <code>date</code>; <code>AppointmentService</code> là Class hiện thực hóa (realize) Interface đó. <i>Lưu ý:</i> Class Diagram chỉ mô tả cấu trúc ở mức thiết kế, <b>không thay thế tài liệu API Contract như OpenAPI</b>.</p>
<p><b>UML Component Diagram biểu diễn API và Service (Slide 90)</b></p>
<p>Ví dụ phân tầng trách nhiệm Pet Clinic: <b>Web UI</b> (tương tác người dùng) → <b>Appointment API</b> (điểm truy cập) → <b>Appointment Service</b> (thực thi nghiệp vụ đặt lịch) → <b>Pet Record Service</b> (cung cấp dữ liệu thú cưng) → <b>Database</b> (lưu trữ). Không gộp API thành toàn bộ Service.</p>
<p><b>UML Sequence Diagram biểu diễn Service Interaction (Slide 91)</b></p>
<p>Component Diagram thể hiện <b>góc nhìn tĩnh</b> (cấu trúc và phụ thuộc); Sequence Diagram bổ sung <b>góc nhìn động</b> (Actor, message, thứ tự gọi giữa các thành phần khi thực thi một Use Case cụ thể). Hai biểu đồ bổ trợ nhau chứ không thay thế nhau.</p>
<div class="th-def">
  <p><b>Tổng kết quy trình mô hình hóa 3 bước (Slide 92):</b></p>
  <ol>
    <li><b>Component Diagram:</b> Xác định các Component (Web UI, Appointment API, Appointment Service, Pet Record Service, Veterinarian Service, Notification Service).</li>
    <li><b>Interface Design:</b> Xác định Provided/Required Interface của Appointment Service và API cấp cho Web UI.</li>
    <li><b>Sequence Diagram:</b> Mô tả luồng động <code>Customer → Web UI → Appointment API → Appointment Service → Pet Record Service → Database</code>.</li>
  </ol>
  <p><i>Mở rộng Agentic AI:</i> Bổ sung <b>Agent Component</b> vào Component Diagram, biểu diễn Tool/API mà Agent sử dụng, và dùng Sequence Diagram để mô tả Agent gọi Service cho một nhiệm vụ cụ thể.</p>
</div>
<div class="th-note"><b>Ghi chú đính chính slide:</b> Slide 92 có lỗi dính chữ <i>“AI Agentcó”</i> (đúng: <b>AI Agent có</b>). Các slide 85 và 93 chủ yếu là hình minh họa/trang kết không có văn bản kỹ thuật bổ sung.</div>`,
      visual: {
        kind: "table",
        headers: ["Khái niệm thiết kế", "UML Diagram phù hợp", "Mục đích biểu diễn"],
        rows: [
          ["Component", "Component Diagram", "Biểu diễn thành phần và quan hệ phụ thuộc"],
          ["Interface", "Component / Class Diagram", "Biểu diễn hợp đồng tương tác"],
          ["API", "Class / Component / Sequence Diagram", "Mô tả API và cách sử dụng"],
          ["Service", "Component / Sequence Diagram", "Biểu diễn Service và tương tác"],
          ["Service Interaction", "Sequence Diagram", "Mô tả thứ tự gọi Service theo kịch bản"],
          ["Service Dependency", "Component Diagram", "Mô tả quan hệ phụ thuộc tĩnh"]
        ],
        caption: "Hướng dẫn chọn UML Diagram phù hợp với từng khái niệm (Slide 86)."
      }
    }
  ],
  examTraps: [
    "<b>Package/Module ≠ Component:</b> Package/Module chỉ nhóm các Class liên quan ở mức tổ chức logic; Component là đơn vị phần mềm có boundary và responsibility rõ ràng, cung cấp một capability và có thể expose Interface.",
    "<b>Interface ≠ Implementation và Interface ≠ API:</b> Interface là contract (<i>WHAT</i> — cung cấp gì, thiết kế ở mức trừu tượng), không đồng nhất với Java/C# interface hay URL/JSON/HTTP. API là cơ chế expose contract đó ra bên ngoài (<i>HOW it is accessed</i>).",
    "<b>Service ≠ API và Service ≠ Class:</b> Service là năng lực nghiệp vụ cung cấp cho Consumer (một Service có thể expose qua nhiều API và do nhiều Class bên trong phối hợp thực thi).",
    "<b>Bẫy viết tắt SOAP trong Slide L10:</b> Slide 32 đề cập <b>SOAP API</b> (giao thức dựa trên XML cho hệ thống doanh nghiệp/legacy), còn Slide 49 dùng từ viết tắt <b>SOAP</b> cho <i>Service Orchestration and Automation Platform</i> — hai khái niệm khác nhau hoàn toàn.",
    "<b>Ký hiệu UML Provided vs Required Interface:</b> Provided Interface vẽ bằng hình tròn (<b>lollipop</b>), Required Interface vẽ bằng hình bán nguyệt (<b>socket</b>). UML không có ký hiệu Service riêng bắt buộc — thường dùng Component kèm stereotype <code>&lt;&lt;service&gt;&gt;</code>.",
    "<b>Class Diagram không thay thế OpenAPI, Sequence không thay thế Component:</b> Class Diagram mô tả cấu trúc API mức thiết kế (không thay tài liệu API Contract như OpenAPI); Sequence Diagram cho góc nhìn động bổ sung cho Component Diagram tĩnh.",
    "<b>Kiến trúc Agentic AI — KHÔNG truy cập trực tiếp DB:</b> Luôn đi qua <code>Agent → Tool/API → Business Service → Repository → Database</code>. LLM chỉ suy luận chứ không phải nguồn dữ liệu nghiệp vụ có thẩm quyền; Agent không trực tiếp quản lý transaction nghiệp vụ.",
    "<b>Phân biệt MCP và A2A:</b> <b>MCP</b> (Model Context Protocol, Anthropic) chuẩn hóa kết nối ứng dụng AI với công cụ/dữ liệu/context (Tools, Resources, Prompts) và KHÔNG thay thế REST API/Service; <b>A2A</b> (Agent-to-Agent) hướng giao tiếp và phối hợp giữa nhiều Agent với nhau.",
    "<b>Lỗi chính tả/đính chính trong slide gốc:</b> Slide 7 ghi <i>Pakages</i> (Packages), Slide 41 ghi <i>Tống kết</i> (Tổng kết), Slide 92 ghi dính <i>AI Agentcó</i>."
  ]
});
