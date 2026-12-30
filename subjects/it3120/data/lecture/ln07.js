window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 7,
  title: "Thiết kế kiến trúc & Nguyên lý thiết kế",
  slide: "Slide L07 · Đầy đủ",
  pages: "91 slides",
  shortChapter: 7,
  quizChapter: 7,
  summary: "Chương 7 trình bày bước chuyển từ Phân tích (WHAT) sang Thiết kế (HOW), nhấn mạnh Design là quá trình ra quyết định và đánh đổi (modeling + decisions + trade-offs). Nội dung bao gồm 6 nguyên tắc thiết kế cốt lõi, các tiêu chí đo lường chất lượng cấu trúc (Coupling, Law of Demeter, 7 mức Cohesion, Connascence tĩnh/động) và thuộc tính chất lượng đo lường được; khung thiết kế kiến trúc đa tầng (System → Subsystems → Layers → Components → Services); biểu diễn kiến trúc bằng UML (Package, Component, Deployment Diagram) và mô hình C4 (Context, Containers, Components, Code cùng Deployment/Dynamic views); cuối cùng là các mẫu kiến trúc phổ biến (MVC, Client–Server, SOA, Microservices) và nguyên tắc lựa chọn theo ngữ cảnh.",
  sections: [
    {
      heading: "7.1. Giới thiệu và chuyển tiếp từ Phân tích sang Thiết kế (Slide 1–7)",
      bodyHtml: `<div class="th-note"><b>Mục tiêu bài học (Slide 2):</b>
<ul>
  <li>Giải thích vai trò của <b>Architectural Design</b> và sự chuyển tiếp từ <i>Analysis Model</i> sang <i>Solution Architecture</i>.</li>
  <li>Phân rã hệ thống theo cấu trúc và phân bổ trách nhiệm giữa các thành phần kiến trúc.</li>
  <li>Thiết kế <b>Layered Architecture</b> và xác định ranh giới, trách nhiệm cùng quan hệ phụ thuộc giữa các layer.</li>
  <li>Xác định <b>Components</b>, <b>Services</b> và <b>Interfaces</b> để tổ chức chức năng thành các module có khả năng thay đổi và tái sử dụng.</li>
  <li>Sử dụng <b>UML Diagram</b> và <b>C4 Model</b> để biểu diễn các góc nhìn kiến trúc.</li>
</ul></div>
<p>Sau pha Phân tích (<i>Analysis</i>), câu hỏi thường gặp là: <i>“Đã phân tích xong hệ thống rồi, vậy còn Design để làm gì?”</i> Analysis giúp hiểu bài toán (<i>problem</i>), nhưng hiểu bài toán chưa có nghĩa là biết cách xây dựng lời giải (<i>solution</i>). Thiết kế chính là bước chuyển từ <i>“Tôi hiểu cái cần xây”</i> sang <i>“Tôi quyết định sẽ xây nó như thế nào”</i> (Slide 3).</p>
<div class="th-def"><b>Thiết kế hệ thống (System Design) (Slide 4):</b> Là giai đoạn của vòng đời phát triển hệ thống (SDLC) nhằm quyết định cách thức xây dựng một hệ thống thông tin (<i>how to build the system</i>). Quá trình này được xem như sự tiến hóa các mô hình logic ở pha phân tích thành các mô hình vật lý ở pha thiết kế.</div>
<p>Trong OOAD, ranh giới giữa phân tích và thiết kế thường không hoàn toàn cứng nhắc: các mô hình phân tích được tinh chỉnh và bổ sung chi tiết kỹ thuật để trở thành mô hình thiết kế. Tuy nhiên, cần tránh lỗi phổ biến là coi <i>“Analysis xong + vẽ lại UML”</i> là Design. Quy trình đúng phải là: <code>Analysis Model → Design Decisions → Design Model</code>, trong đó Analysis Model đóng vai trò nguyên liệu đầu vào để đưa ra quyết định giải pháp.</p>
<div class="th-thm"><b>Bản chất của Thiết kế (Slide 7):</b>
<ul>
  <li>Design <b>không phải</b> là vẽ UML; UML chỉ là ngôn ngữ biểu diễn, không phải tư duy thiết kế.</li>
  <li>Một Design tốt không phải là “có nhiều diagram”, mà là mọi quyết định quan trọng đều có lý do rõ ràng.</li>
  <li>Công thức cốt lõi: <code>Design = Modeling + Decisions + Trade-offs</code>.</li>
  <li>Các quyết định thiết kế điển hình: Hệ thống tổ chức thế nào (và lý do)? Trách nhiệm thuộc về đâu? Các đối tượng phối hợp ra sao? Component giao tiếp bằng gì? Dữ liệu được quản lý thế nào? Hệ thống chạy ở đâu?</li>
</ul></div>
<details class="th-ex"><summary>Ví dụ chuyển từ WHAT sang HOW: Use Case Book Appointment (Slide 6)</summary><div class="th-ex-body">
<ul>
  <li><b>Analysis (WHAT — điều cần xảy ra):</b> <code>Problem → Requirement → Behavior → Domain</code>. Ta quan tâm: Actor là ai? Goal là gì? Preconditions? Main Flow, Alternative Flow, Business Rules?</li>
  <li><b>Design (HOW — cơ chế để điều đó xảy ra):</b> <code>Architecture → Interaction → Object → Component → Data → Deployment</code>. Ta phải quyết định thêm:
    <ul>
      <li>Khi người dùng bấm <i>Book</i>, request đi đâu?</li>
      <li>Ai kiểm tra <i>Doctor</i> còn trống?</li>
      <li>Ai tạo và lưu <i>Appointment</i>?</li>
      <li>Ai gửi notification?</li>
    </ul>
  </li>
</ul>
</div></details>`,
      visual: {
        kind: "table",
        headers: ["Mô hình Phân tích (WHAT)", "Chuyển đổi sang", "Mô hình Thiết kế (HOW)"],
        rows: [
          ["Business Requirements", "→", "Solution / Architecture"],
          ["Use Cases / Scenario", "→", "Interaction &amp; Realization Design"],
          ["Functional Model", "→", "Application / Component Design"],
          ["Domain Model / Conceptual Class", "→", "Class &amp; Object Design"],
          ["Behavioral Model", "→", "Operations / Methods"],
          ["Information / Data Model", "→", "Database Design"],
          ["Non-functional Requirements", "→", "Architecture &amp; Technology Decisions"],
          ["Feasibility / Constraints", "→", "Design Constraints &amp; Trade-offs"]
        ],
        caption: "Ánh xạ từ Analysis Model làm nguyên liệu đầu vào sang Design Model (Slide 5)"
      }
    },
    {
      heading: "7.2. Nguyên tắc thiết kế và tiêu chí đo lường chất lượng (Slide 8–21)",
      bodyHtml: `<p>Cùng một yêu cầu có thể có nhiều giải pháp “chạy được”. Các <b>nguyên tắc thiết kế (Design Principles)</b> không áp đặt một lời giải cứng nhắc, nhưng giúp định hướng và đánh giá: trách nhiệm đặt ở đâu, phụ thuộc đi theo hướng nào, cái gì cần ẩn, cái gì cần trừu tượng hóa, phần nào cần linh hoạt và phần nào nên giữ đơn giản (Slide 8).</p>
<p><b>Sáu nguyên tắc cốt lõi (Slide 9):</b></p>
<ol>
  <li><b>Separation of Concerns</b> (Tách biệt các mối quan tâm)</li>
  <li><b>Single Responsibility</b> (Đơn trách nhiệm)</li>
  <li><b>High Cohesion – Low Coupling</b> (Gắn kết cao – Khớp nối lỏng)</li>
  <li><b>Encapsulation – Abstraction</b> (Đóng gói – Trừu tượng hóa)</li>
  <li><b>Program to Interfaces</b> (Lập trình hướng giao diện)</li>
  <li><b>Design for Change</b> (Thiết kế sẵn sàng cho thay đổi)</li>
</ol>
<p>Các nguyên tắc này giúp tránh 7 vấn đề thiết kế xấu: (1) một class làm quá nhiều việc; (2) các module phụ thuộc lẫn nhau; (3) sửa một nơi làm hỏng nhiều nơi; (4) logic nghiệp vụ nằm trong UI; (5) database bị truy cập tùy tiện; (6) code khó kiểm thử; (7) thiết kế không thích ứng với thay đổi.</p>
<div class="th-def"><b>Chất lượng thiết kế &amp; Thuộc tính chất lượng (Quality Attributes) (Slide 10–12):</b>
<ul>
  <li><b>Chất lượng chức năng:</b> Khả năng thích ứng với nhu cầu kinh doanh thay đổi với chi phí dự đoán được.</li>
  <li><b>Chất lượng cấu trúc:</b> Hệ thống dễ nâng cấp, khó sập, bảo mật cao và tối ưu chi phí vận hành.</li>
  <li><b>Ba tiêu chí đo lường chất lượng cấu trúc:</b> <code>Coupling</code> (Khớp nối), <code>Cohesion</code> (Tính gắn kết) và <code>Connascence</code> (Tính đồng sinh).</li>
  <li><b>Yêu cầu chức năng là chưa đủ:</b> Ví dụ <i>Book Appointment</i> đúng nghiệp vụ nhưng mất 30 giây thì người dùng vẫn từ chối. Quality Attribute không được ghi chung chung (“nhanh”, “an toàn”) mà phải <b>đo lường hoặc quan sát được</b>:
    <ul>
      <li>Thay vì “hệ thống phải nhanh”: <i>“95% yêu cầu phản hồi trong vòng 2 giây”</i> → dẫn tới quyết định dùng caching, database indexing, thuật toán hiệu quả, xử lý bất đồng bộ.</li>
      <li>Thay vì “hệ thống phải an toàn”: tham chiếu chuẩn <b>ISO/IEC 27001</b> hoặc <b>ISO/IEC 27034</b> → thiết kế authentication, authorization và data protection ngay từ đầu.</li>
    </ul>
  </li>
</ul></div>
<p><b>1. Coupling (Khớp nối / Liên kết) (Slide 13, 15):</b> Đo lường mức độ phụ thuộc lẫn nhau giữa các module hoặc thành phần. Mục tiêu là <b>Low Coupling / Loose Coupling</b> (khớp nối lỏng). Nếu sửa Module A mà buộc phải sửa Module B, C thì kiến trúc đang bị <b>Tight Coupling</b> (khớp nối chặt – không tốt). Module nên độc lập tối đa và chỉ giao tiếp qua interface rõ ràng. Bốn lợi ích của Low Coupling: <b>Modularity</b> (tính mô-đun), <b>Reusability</b> (tái sử dụng), <b>Maintainability</b> (bảo trì) và <b>Testability</b> (kiểm thử độc lập).</p>
<div class="th-thm"><b>Quy luật Demeter (Law of Demeter — Lieberherr &amp; Holland, 1989) (Slide 14):</b> Còn gọi là “nguyên tắc giảm quan hệ”: <i>chỉ nói chuyện với những người thân, thay vì nói chuyện với bạn của bạn</i>. Quy luật hạn chế một đối tượng biết về cấu trúc bên trong của đối tượng khác. Một đối tượng chỉ nên gửi thông điệp đến:
<ol>
  <li>Chính nó (<i>itself</i>).</li>
  <li>Một đối tượng chứa trong thuộc tính của nó.</li>
  <li>Một đối tượng được truyền vào như một tham số của phương thức.</li>
  <li>Một đối tượng được tạo bởi chính phương thức đó.</li>
</ol></div>
<p><b>2. Cohesion (Tính gắn kết) (Slide 16–17):</b> Đo lường mức độ “tập trung” hay đơn nhiệm của các thành phần bên trong một module/lớp/service. Mục tiêu là <b>High Cohesion</b> (mọi phần tử bên trong phục vụ một mục đích chung, phù hợp SRP). Bảy mức độ Cohesion từ tốt nhất đến tệ nhất:</p>
<ol>
  <li><b>Functional cohesion</b> — gắn kết về mặt chức năng <i>(tốt nhất — Good)</i></li>
  <li><b>Sequential cohesion</b> — liên kết tuần tự (đầu ra bước này là đầu vào bước kia)</li>
  <li><b>Communicational / Informational cohesion</b> — gắn kết thông tin / trao đổi trên cùng dữ liệu</li>
  <li><b>Procedural cohesion</b> — gắn kết theo thủ tục</li>
  <li><b>Temporal cohesion</b> — gắn kết theo thời điểm thực thi</li>
  <li><b>Logical cohesion</b> — gắn kết logic (nhóm các hàm giống nhau về loại dù mục đích khác nhau)</li>
  <li><b>Coincidental cohesion</b> — gắn kết ngẫu nhiên <i>(tệ nhất — Bad, Very low cohesion)</i></li>
</ol>
<p><b>3. Connascence (Tính đồng sinh — Meilir Page-Jones) (Slide 19–20):</b> Hệ thống phân loại nâng cao đo lường mức độ phụ thuộc bản chất giữa hai thành phần, sao cho thay đổi ở thành phần này đòi hỏi thay đổi ở thành phần kia để duy trì tính đúng đắn.</p>
<ul>
  <li><b>Nguyên tắc thiết kế:</b> Giảm thiểu Connascence xuống mức yếu nhất có thể (ví dụ chuyển từ đồng sinh theo thứ tự <i>Position</i> sang đồng sinh theo tên <i>Name</i>). Nếu bắt buộc phải có Connascence mạnh, hãy đặt các thành phần đó thật gần nhau (trong cùng lớp hoặc cùng module).</li>
  <li><b>Static Connascence (tĩnh — cấp độ mã nguồn, phân tích tĩnh được):</b> <code>Name</code>, <code>Type</code>, <code>Convention</code>, <code>Algorithm</code>, <code>Position</code>.</li>
  <li><b>Dynamic Connascence (động — cấp độ runtime, khó phát hiện hơn):</b> <code>Execution</code>, <code>Timing</code>, <code>Values</code>, <code>Identity</code>.</li>
  <li>Các kiến trúc sư ưu tiên connascence tĩnh vì công cụ hiện đại hỗ trợ refactoring liên kết tĩnh dễ dàng hơn.</li>
</ul>
<p><b>Ánh xạ Quality Attributes → Architectural Decisions (Slide 21):</b></p>
<ul>
  <li><code>Performance &lt; 2 sec</code> → <b>Caching</b></li>
  <li><code>Scalability 10K users</code> → <b>Load balancing</b></li>
  <li><code>Security (Protect data)</code> → <b>Encryption</b></li>
  <li><code>Availability 99.9%</code> → <b>Redundancy</b></li>
  <li><code>Maintainability (Easy change)</code> → <b>Modular design</b></li>
  <li><code>Testability (Independent tests)</code> → <b>Interfaces</b></li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Cohesion (Gắn kết)", "Coupling (Khớp nối)"],
        rows: [
          ["Phạm vi", "Quan hệ <b>bên trong</b> một module", "Sự liên kết <b>giữa các</b> module"],
          ["Ý nghĩa", "Sức mạnh liên kết giữa các chức năng nội bộ", "Quan hệ phụ thuộc vào nhiều module khác"],
          ["Đánh giá", "Mức độ module tập trung vào một việc đơn lẻ", "Mức độ một module phụ thuộc/liên kết với module khác"],
          ["Mục tiêu tốt", "<b>High Cohesion</b>", "<b>Low / Loose Coupling</b>"]
        ],
        caption: "So sánh Cohesion và Coupling (Slide 18)"
      }
    },
    {
      heading: "7.3. Thiết kế kiến trúc và khung phân rã hệ thống (Slide 22–32)",
      bodyHtml: `<p>Khi hệ thống lớn (ví dụ 200 classes, 10 components, 5 hệ thống ngoài, 3 CSDL, nhiều giao diện Web/Mobile/API), thiết kế từng class riêng lẻ sẽ nhanh chóng mất kiểm soát. Giống như xây nhà cần bản vẽ kiến trúc, phần mềm cần <b>System Architecture</b> để nhìn toàn bộ lời giải (Slide 23).</p>
<div class="th-def"><b>Kiến trúc hệ thống (System Architecture) (Slide 24–25):</b> Là cấu trúc cơ bản của một hệ thống, được xác định bởi các thành phần, mối quan hệ giữa chúng và nhiệm vụ được giao cho từng thành phần.
<pre><code>Architecture = Structure + Responsibility + Relationships</code></pre>
<ul>
  <li><b>Structure (Cấu trúc):</b> Các khối, thành phần xây nên hệ thống.</li>
  <li><b>Responsibility (Trách nhiệm):</b> Các nhiệm vụ, chức năng cụ thể hoặc mục đích duy nhất giao cho từng thành phần.</li>
  <li><b>Relationships (Mối quan hệ):</b> Cách các thành phần kết nối, giao tiếp và tương tác với nhau cũng như với môi trường.</li>
</ul>
<p><b>Kiến trúc không đến từ trào lưu</b> (không chọn chỉ vì “Microservices đang phổ biến” hay “MVC là tốt”), mà bắt nguồn từ cả <i>Functional Requirements</i> (ví dụ Book Appointment, Manage doctor schedule, Manage patient, Payment) và <i>Non-functional Requirements</i> (Security, Performance, Scalability).</p></div>
<p><b>Năm vai trò của Thiết kế kiến trúc (Slide 26):</b></p>
<ol>
  <li><b>Quản lý độ phức tạp (Complexity Management):</b> Chia nhỏ thành components/modules độc lập để nhìn bức tranh tổng thể.</li>
  <li><b>Đảm bảo thuộc tính chất lượng (Quality Attributes):</b> Tập trung vào Scalability, Security, Maintainability (không chỉ “chạy được”).</li>
  <li><b>Tối ưu hóa chi phí và nguồn lực:</b> Chọn công nghệ phù hợp, tránh lãng phí vào giải pháp không tương thích.</li>
  <li><b>Tạo ngôn ngữ chung (Communication Tool):</b> Giao tiếp giữa các bên liên quan.</li>
  <li><b>Hướng dẫn thiết kế chi tiết:</b> Nhất quán trong việc chọn database, API design, cache...</li>
</ol>
<div class="th-thm"><b>Framework phân rã và 3 hoạt động cốt lõi (Slide 27–30):</b>
<p>Chuyển từ góc nhìn <i>problem-oriented</i> (Business/User Needs, Requirements, Use Cases, Domain Concepts, Behavioral Model) sang góc nhìn <i>solution-oriented</i> theo 5 cấp trừu tượng:</p>
<pre><code>DOMAIN / REQUIREMENTS → SYSTEM → SUBSYSTEMS → LAYERS → COMPONENTS → SERVICES → SOLUTION ARCHITECTURE</code></pre>
<p>Mỗi cấp phục vụ một nhóm stakeholder khác nhau (CEO nhìn System/Subsystems; Architect nhìn Components; Developer nhìn Services, Interfaces, Dependencies) và trả lời 3 câu hỏi qua 3 hoạt động cốt lõi:</p>
<ol>
  <li><b>Decomposition (Phân rã):</b> Chia cái gì? Phân bố độ phức tạp vào các cấu trúc có ranh giới rõ ràng (không loại bỏ hoàn toàn độ phức tạp mà làm tăng <i>Cohesion ↑</i>, <i>Modifiability ↑</i>, <i>Testability ↑</i>).</li>
  <li><b>Allocation (Phân bổ):</b> Trách nhiệm thuộc về đâu?</li>
  <li><b>Relationship (Mối quan hệ):</b> Các phần giao tiếp và phụ thuộc nhau như thế nào?</li>
</ol></div>
<p><b>System Boundary và chuyển từ Domain Model sang System Structure (Slide 31–32):</b> Trước khi chia module, phải rõ <b>System Boundary + Context</b> — cái gì thuộc hệ thống và cái gì ở ngoài (ví dụ một <i>Payment Gateway</i> bên ngoài không nên thiết kế như module nội bộ; ngược lại một business capability thuộc hệ thống không thể bỏ ra ngoài). Khi ánh xạ từ Domain Model (mô tả <i>“tồn tại những gì trong miền vấn đề”</i>) sang Architecture (<i>“tổ chức solution ra sao”</i>), một nhóm domain concepts có thể thành subsystem/component nhưng <b>không phải cứ mỗi Entity là một module</b> — phải gom theo business responsibility và cohesion.</p>`,
      visual: {
        kind: "table",
        headers: ["Mức kiến trúc (Level)", "Câu hỏi trọng tâm", "Đối tượng thường quan tâm"],
        rows: [
          ["<b>System</b>", "Toàn bộ solution là gì và nằm ở đâu trong môi trường?", "CEO / Stakeholders / Architect"],
          ["<b>Subsystem</b>", "Những business capability lớn nào tồn tại?", "CEO / Product / Architect"],
          ["<b>Layer</b>", "Những mối quan tâm kỹ thuật (concerns) nào được tách biệt?", "Architect / Tech Lead"],
          ["<b>Component</b>", "Những module nào thực hiện responsibility?", "Architect / Developer"],
          ["<b>Service</b>", "Những capability nào được expose qua contract?", "Developer / Integrator"]
        ],
        caption: "Các mức trừu tượng trong Thiết kế kiến trúc (Slide 28)"
      }
    },
    {
      heading: "7.4. Phân rã theo Subsystem, Layer, Component và Service (Slide 33–47)",
      bodyHtml: `<p><b>1. System Level → Subsystems (Slide 33–37):</b> Ở mức System, ta chưa quan tâm class hay database mà tập trung vào bức tranh lớn. Sau đó, chia System thành các <b>Subsystem</b> — vùng trách nhiệm lớn có tính nhất quán (ví dụ hệ thống bệnh viện: <i>Appointment</i>, <i>Patient</i>, <i>Medical Record</i>, <i>Billing</i>).</p>
<ul>
  <li><b>Bốn nguồn xác định Subsystem:</b> (1) Business Capabilities; (2) Domain Areas (Patient, Medical, Financial); (3) Use Case Groups (Book Appointment, Manage Schedule, Manage Medical Record); (4) Responsibility Clusters.</li>
  <li><b>Lỗi thường gặp:</b> Coi <i>“Mỗi Use Case = một subsystem”</i> → sinh quá nhiều module nhỏ và coupling phức tạp. Một subsystem phải hỗ trợ nhiều Use Cases.</li>
  <li><b>Bốn thuộc tính xác định ranh giới Subsystem:</b> <i>Responsibility</i> (chịu trách nhiệm gì), <i>Boundary</i> (sở hữu phần nào), <i>Interface</i> (cung cấp capability gì), <i>Dependency</i> (cần subsystem nào). Ví dụ <i>Appointment Management</i> không nên biết chi tiết cách <i>Notification</i> gửi email hay cách <i>Billing</i> lưu invoice (ứng dụng Encapsulation &amp; Information Hiding ở mức kiến trúc).</li>
  <li><b>Kiểm soát Subsystem Dependencies:</b> Nếu mọi subsystem đều phụ thuộc nhau, ta chỉ thay “big ball of mud” bằng nhiều “small balls of mud”. Phải hỏi: Ai phụ thuộc ai? Có cần thiết không? Có một chiều không? Có phụ thuộc qua lại không?</li>
</ul>
<p><b>2. Subsystems → Layered Architecture (Slide 38–40):</b> Trong mỗi subsystem vẫn trộn lẫn nhiều loại trách nhiệm kỹ thuật (UI, business rules, database access). Áp dụng <i>Separation of Concerns</i>, <b>Layered Architecture</b> tách hệ thống thành các tầng phổ biến:</p>
<ul>
  <li><b>Presentation layer</b> → Tương tác người dùng (Interaction)</li>
  <li><b>Application layer</b> → Điều phối ca sử dụng (Use Case coordination)</li>
  <li><b>Domain / Business layer</b> → Quy tắc nghiệp vụ (Business rules)</li>
  <li><b>Infrastructure layer</b> → Dịch vụ kỹ thuật (Technical services)</li>
  <li><b>Data / Persistence layer</b> → Lưu trữ dữ liệu (Data storage)</li>
</ul>
<p><b>Quy tắc hướng phụ thuộc (Dependency Direction):</b> Business Logic không được phụ thuộc trực tiếp vào UI hoặc chi tiết database. Cần tránh các phụ thuộc ngược/sai ranh giới như <code>UI → Database</code>, <code>Domain → UI</code>, <code>Domain → SQL</code> hoặc phụ thuộc framework cụ thể trong Domain. Mục tiêu: Low Coupling, High Cohesion, Separation of Concerns, Testability.</p>
<p><b>3. Layers → Components (Slide 41–43):</b> <b>Component</b> gần với implementation hơn nhưng vẫn ở mức trừu tượng kiến trúc. Bước <i>Responsibility Allocation</i> chuyển <code>Requirement → Use Case → Responsibility → Component</code>.</p>
<details class="th-ex"><summary>Ví dụ Allocation cho Use Case Book Appointment (Slide 42)</summary><div class="th-ex-body">
<ul>
  <li><b>Analysis:</b> <code>Actor → Book Appointment → Appointment → Doctor Schedule</code></li>
  <li><b>Design (Components):</b> <code>AppointmentController</code>, <code>AppointmentService</code>, <code>AvailabilityService</code>, <code>AppointmentRepository</code>.</li>
  <li>Nếu không trả lời được câu hỏi <i>“Component này tồn tại vì responsibility nào?”</i> thì ranh giới component có thể đang sai; nếu ôm quá nhiều trách nhiệm khác loại thì cần xem lại decomposition.</li>
</ul>
</div></details>
<p><b>4. Components → Services (Slide 44–45):</b></p>
<div class="th-def"><b>Service là gì &amp; Phân biệt Component ≠ Service:</b>
<ul>
  <li><b>Service:</b> Là một <i>capability</i> được tiết lộ cho bên khác thông qua <b>contract / interface</b> rõ ràng (Input / Output), ví dụ: <code>POST /appointments</code> (Request: <code>doctorId, petId, dateTime</code>; Response: <code>appointmentId, status</code>). Client không cần biết implementation bên trong.</li>
  <li><b>Component ≠ Service:</b> Component là cách tổ chức <b>implementation / cấu trúc mô-đun bên trong</b>; Service là cách <b>tiết lộ capability qua contract</b>. Một Component có thể cung cấp một service, sử dụng service khác, và chứa nhiều internal classes.</li>
</ul></div>
<p><b>5. Truy vết yêu cầu &amp; Hồ sơ Quyết định kiến trúc (ADR) (Slide 46–47):</b> Mỗi yêu cầu quan trọng phải lần vết được xuống nơi triển khai để đánh giá tác động khi thay đổi:</p>
<pre><code>Requirement (“Pet Owner có thể đặt lịch khám”)
  → Book Appointment Use Case → Appointment Subsystem → Application Layer
  → Appointment Service → Appointment Component → Appointment API → Database</code></pre>
<p>Một <b>Architectural Decision</b> hoàn chỉnh phải ghi rõ 5 yếu tố: <b>Context</b> (vấn đề là gì?), <b>Alternatives</b> (các lựa chọn?), <b>Decision</b> (chọn cấu trúc nào?), <b>Rationale</b> (tại sao?) và <b>Trade-off</b> (được gì? mất gì?).</p>`,
      visual: null
    },
    {
      heading: "7.5. Biểu diễn kiến trúc bằng UML: Package Diagram (Slide 48–58)",
      bodyHtml: `<p>Kiến trúc chỉ tồn tại trong đầu thì chưa đủ; cần được trực quan hóa để <i>Visualize, Communicate, Analyze, Review, Trace, Document</i> cho developer, tester, PM và các bên liên quan. Lưu ý: UML không tự tạo ra architecture mà giúp biểu diễn và kiểm tra architecture đã được suy nghĩ (Slide 49).</p>
<p><b>Nguyên tắc “One architecture → Multiple views” (Slide 50):</b> Không có một sơ đồ UML duy nhất chứa toàn bộ kiến trúc. Trước khi vẽ phải hỏi: <i>“Tôi đang muốn trả lời câu hỏi kiến trúc nào?”</i></p>
<div class="th-def"><b>Package Diagram (Sơ đồ gói) (Slide 51–52):</b> Là sơ đồ cấu trúc dùng để tổ chức hệ thống quy mô lớn thành các nhóm logic dễ quản lý (<i>gói</i>), rất phù hợp để biểu diễn bước phân rã <code>System → Subsystems</code> mà chưa cần đi sâu vào implementation.
<ul>
  <li><b>Package:</b> Hình thư mục có tab.</li>
  <li><b>Dependency Relationship:</b> Mũi tên nét đứt chỉ từ gói phụ thuộc đến gói độc lập (thay đổi ở gói đích có thể ảnh hưởng đến gói nguồn).</li>
  <li><b>Định danh đầy đủ:</b> <code>Tên gói::tên lớp</code>, ví dụ <code>Thư viện::Người dùng::Thủ thư</code>.</li>
</ul></div>
<p><b>Giá trị phân tích kiến trúc của Package Dependency (Slide 53):</b> Không chỉ “vẽ cho đẹp”, Package Diagram giúp phát hiện sớm các bệnh kiến trúc:</p>
<ul>
  <li>Phụ thuộc quá nhiều (excessive dependencies)</li>
  <li><b>Phụ thuộc vòng tròn (Circular dependency):</b> ví dụ <code>A → B → C → A</code> — dấu hiệu ranh giới gói có vấn đề nghiêm trọng</li>
  <li>Phụ thuộc sai hướng (vi phạm layering)</li>
  <li>Coupling cao giữa các subsystem</li>
</ul>
<p><b>Ký hiệu stereotype trên quan hệ phụ thuộc gói (Slide 54):</b></p>
<ul>
  <li><code>&lt;&lt;import&gt;&gt;</code> (<b>Package Import</b> — public import): Thêm các phần tử của gói đích vào namespace của gói nguồn. <b>Có tính lan truyền</b> (nếu A import B và B import C thì A có thể thấy C).</li>
  <li><code>&lt;&lt;access&gt;&gt;</code> (private import): Gói nguồn sử dụng phần tử của gói đích nhưng <b>không đưa chúng vào namespace của mình</b>, giúp giữ namespace gói nguồn sạch sẽ.</li>
</ul>
<p><b>Package Diagram cho Layered Architecture &amp; Hai chiều phân rã (Slide 55–58):</b> Có thể dùng package để đại diện cho các architectural layers (ví dụ <code>Presentation → Application → Domain</code> cùng <code>Infrastructure</code>; hoặc 3 tầng <i>Presentation, Business Logic, Data Management</i>). Cần tránh hiểu sai kiến trúc như một cây đơn giản — thực tế có <b>hai chiều phân rã bổ sung nhau</b>:</p>
<ul>
  <li><b>Business decomposition (<code>System → Subsystems</code>):</b> Trả lời <i>“Lĩnh vực kinh doanh NÀO?”</i> (nhóm các concept theo High Cohesion).</li>
  <li><b>Technical decomposition (<code>Subsystem → Layers</code>):</b> Trả lời <i>“Loại trách nhiệm kỹ thuật NÀO?”</i> bên trong mỗi subsystem.</li>
</ul>
<div class="th-note"><b>Ghi chú slide:</b> Slide 58 chứa hình ảnh ví dụ trực quan cho hai chiều phân rã nên không trích xuất được văn bản từ bản PDF.</div>`,
      visual: {
        kind: "table",
        headers: ["Câu hỏi kiến trúc", "Sơ đồ UML phù hợp"],
        rows: [
          ["System gồm những vùng logic nào?", "Package Diagram"],
          ["Những components nào tồn tại?", "Component Diagram"],
          ["Các components giao tiếp thế nào?", "Component Diagram + Sequence Diagram"],
          ["Runtime chạy trên phần cứng/môi trường nào?", "Deployment Diagram"],
          ["Bên trong component có cấu trúc gì?", "Composite Structure Diagram"],
          ["Hành vi (behavior) được hiện thực hóa thế nào?", "Sequence Diagram"]
        ],
        caption: "Chọn sơ đồ UML theo câu hỏi kiến trúc cần trả lời (Slide 50)"
      }
    },
    {
      heading: "7.6. Component Diagram và Deployment Diagram (Slide 59–71)",
      bodyHtml: `<div class="th-def"><b>Component-Based Design &amp; Component Diagram (Slide 59–62):</b> Là cầu nối tự nhiên từ Architecture sang Detailed Design, chia hệ thống thành các đơn vị mô-đun có thể thay thế với interface rõ ràng.
<ul>
  <li><b>Component:</b> Hình chữ nhật có biểu tượng component nhỏ ở góc trên bên phải.</li>
  <li><b>Provided Interface (<code>⊸</code>, “lollipop”):</b> Trách nhiệm/dịch vụ mà component cam kết cung cấp cho component khác sử dụng.</li>
  <li><b>Required Interface (<code>⊏</code>, “socket”):</b> Những gì component cần từ bên ngoài để hoàn thành trách nhiệm của mình.</li>
  <li><b>Port (Cổng):</b> Điểm kết nối để component tương tác với môi trường bên ngoài.</li>
</ul></div>
<p><b>Từ Component Architecture đến Service và API (Slide 63–64):</b> Component biểu diễn cấu trúc modular; Service là capability được đưa ra qua interface (contract chính xác giữa các thành phần). Ví dụ với Use Case <i>Book Appointment</i>:</p>
<ul>
  <li><b>Component:</b> <code>Appointment Service</code></li>
  <li><b>Interface:</b> <code>AppointmentAPI</code> với các operations <code>+ bookAppointment()</code>, <code>+ cancelAppointment()</code>, <code>+ rescheduleAppointment()</code>, <code>+ getAppointment()</code></li>
  <li><b>Implementation:</b> <code>AppointmentService</code> → tiếp tục cụ thể hóa thành <code>Operation → Method → Class Design → Code</code>.</li>
</ul>
<p><b>Ba loại Component trong UML (Slide 65):</b></p>
<ul>
  <li><b>Deployment components:</b> Cần thiết để tạo thành hệ thống thực thi được (ví dụ file <code>.exe</code>, thư viện <code>.dll</code>).</li>
  <li><b>Work product components:</b> Sản phẩm của quá trình phát triển (file mã nguồn, file dữ liệu) dùng để tạo ra deployment component; không chạy trực tiếp nhưng bắt buộc phải có để build.</li>
  <li><b>Execution components:</b> Được tạo ra tại thời điểm hệ thống đang chạy (ví dụ một đối tượng COM+ được khởi tạo từ DLL).</li>
</ul>
<div class="th-note"><b>Lưu ý ngữ cảnh slide:</b> Các ví dụ <code>EXE</code>, <code>DLL</code>, <code>COM+</code> trên Slide 65 là thuật ngữ phân loại kinh điển từ UML 1.x / Rational; trong hệ thống hiện đại, deployment/execution component tương ứng linh hoạt với JAR/WAR, container image, microservice instance, v.v.</div>
<p><b>Logical Architecture vs Physical / Runtime Architecture (Slide 66):</b> Logical Architecture mô tả ta có những component/layer/service/interface nào. Nhưng phần mềm cuối cùng phải chạy trên hardware, server, cloud hoặc thiết bị di động — góc nhìn vật lý đó do <b>Deployment Diagram</b> đảm nhiệm.</p>
<div class="th-def"><b>Deployment Diagram (Sơ đồ triển khai) (Slide 67–69):</b> Mô hình hóa việc triển khai vật lý các hiện vật phần mềm (<i>artifacts</i>) lên các nút phần cứng (<i>processing nodes</i>) — chuyển từ logical structure sang runtime topology.
<ul>
  <li><b>Node (Nút):</b> Yếu tố có khả năng xử lý, gồm nút phần cứng <code>&lt;&lt;device&gt;&gt;</code> và nút môi trường phần mềm <code>&lt;&lt;execution env&gt;&gt;</code>.</li>
  <li><b>Artifact (Tạo vật):</b> Tập tin triển khai thực tế như <code>.exe</code>, <code>.war</code>, database.</li>
  <li><b>Communication Path:</b> Đường truyền vật lý/mạng giữa các node (LAN, WAN, Internet).</li>
  <li><b>Deployment Relationship:</b> Mũi tên nét đứt chỉ việc triển khai artifact vào node.</li>
</ul>
<p><b>Quan hệ không nhất thiết 1–1:</b> Nhiều component có thể chạy trên cùng một node; ngược lại một component có thể được deploy thành nhiều instances (<code>Component → Deployment Artifact → Node</code>).</p></div>
<p><b>Phối hợp bộ ba sơ đồ kiến trúc (Slide 71):</b> Ba sơ đồ không tồn tại độc lập mà bổ sung cho nhau theo luồng:</p>
<pre><code>Package Diagram (tổ chức class thành nhóm logic)
  → Component Diagram (đóng gói class thành component có thể triển khai)
  → Deployment Diagram (triển khai và chạy component trên các hardware nodes)</code></pre>
<div class="th-note"><b>Ghi chú slide:</b> Slide 60 và Slide 70 chứa hình minh họa sơ đồ Component/Deployment ở dạng ảnh nên nội dung chữ không có trong bản PDF trích xuất.</div>`,
      visual: null
    },
    {
      heading: "7.7. Mô hình C4 và cách phối hợp với UML (Slide 72–82)",
      bodyHtml: `<p>Bên cạnh UML, ArchiMate, SysML, <b>mô hình C4</b> (do <b>Simon Brown</b> đề xuất) đã trở thành tiêu chuẩn phổ biến toàn cầu để trực quan hóa kiến trúc phần mềm theo hướng thân thiện với lập trình viên. Đặc điểm nổi bật của C4 là <b>không phụ thuộc ký hiệu, không phụ thuộc ngôn ngữ lập trình và không phụ thuộc công cụ</b> (Slide 72).</p>
<p>C4 phân rã hệ thống theo kiểu “phóng to” (<i>zoom in</i>) qua <b>4 cấp độ chính</b> (Slide 73–78):</p>
<ul>
  <li><b>C1 — System Context (Bối cảnh hệ thống):</b> Bức tranh tổng quát về cách hệ thống tương tác với thế giới bên ngoài, dễ hiểu cả với người không chuyên kỹ thuật. Thành phần: <i>Person</i> (người dùng như Khách hàng, Quản trị viên), <i>Software System</i> (hệ thống chính và hệ thống ngoài như Cổng thanh toán, Email) và <i>mối quan hệ trao đổi dữ liệu</i>.</li>
  <li><b>C2 — Containers (Thành phần thực thi):</b> Phóng to vào bên trong hệ thống để thấy các đơn vị triển khai/chạy độc lập như <i>Web Application</i>, <i>Mobile App</i>, <i>API Application (Backend)</i>, <i>Database</i>, cùng giao thức giao tiếp (ví dụ REST API qua HTTP, SQL qua JDBC).</li>
  <li><b>C3 — Components (Thành phần cấu trúc):</b> Phóng to bên trong một container để thấy các khối logic chức năng (ví dụ <i>Security Component</i>, <i>Payment Controller</i>, <i>Email Service</i>) và cách chúng gọi/phụ thuộc nhau.</li>
  <li><b>C4 — Code (Mã nguồn):</b> Mức chi tiết nhất (thường dùng UML Class Diagram hoặc ER Diagram thể hiện Class, Interface, Function, kế thừa/thực thi/phụ thuộc). <i>Lưu ý:</i> cấp độ này thường <b>không bắt buộc</b> và chỉ nên vẽ cho các phần cực kỳ phức tạp.</li>
</ul>
<p><b>Hai chế độ xem nâng cao của C4 (Slide 79):</b></p>
<ul>
  <li><b>Deployment view:</b> Phù hợp cho Cloud/DevOps; trả lời “mã nguồn nằm ở đâu và giao tiếp qua mạng thế nào?” trên VM, container, pod...</li>
  <li><b>Dynamic view:</b> Mô tả kịch bản thực thi từng bước cho một use case cụ thể, tập trung vào luồng thông điệp trao đổi giữa các thành phần.</li>
</ul>
<p><b>Ưu điểm của C4 (Slide 80):</b> Đơn giản và rõ ràng cho nhiều đối tượng; Linh hoạt (chỉ cần vẽ những cấp cần thiết, ví dụ C1 + C2); Hỗ trợ hợp tác nhóm phân tán nhờ tài liệu hóa chuẩn hóa; Dễ bảo trì và cập nhật.</p>
<div class="th-thm"><b>Nên dùng C4 hay UML? (Slide 82):</b>
<p>Trong phát triển Agile, nhiều nhóm ưu tiên tài liệu “nhẹ nhàng” như C4 để truyền đạt tổng quan, trong khi UML vẫn giữ giá trị cao ở chi tiết nội bộ (domain modeling, state diagram, sequence diagram phức tạp). Cách kết hợp phổ biến nhất hiện nay là: <b>dùng C4 cho cấp độ 1–3</b> và <b>dùng UML (Class/Sequence/State...) khi cần chi tiết ở cấp độ mã nguồn (C4)</b>.</p></div>
<div class="th-note"><b>Ghi chú slide:</b> Tiêu đề Slide 73 ghi “4C” do lỗi đánh máy của slide gốc (tên chuẩn là <b>C4</b>: Context, Containers, Components, Code). Slide 74 và Slide 81 là slide hình ảnh minh họa.</div>`,
      visual: {
        kind: "table",
        headers: ["Cấp độ C4", "Phạm vi", "Đối tượng chính", "Bắt buộc?"],
        rows: [
          ["<b>C1: System Context</b>", "Hệ thống và thế giới ngoài", "Person, Software System", "Khuyến nghị"],
          ["<b>C2: Containers</b>", "Đơn vị chạy/triển khai độc lập", "Web/Mobile/API App, Database, giao thức", "Khuyến nghị"],
          ["<b>C3: Components</b>", "Module logic bên trong 1 container", "Controller, Service, Component", "Tùy mức độ phức tạp"],
          ["<b>C4: Code</b>", "Chi tiết lớp, giao diện, bảng", "UML Class Diagram, ER Diagram", "Không bắt buộc (chỉ phần rất phức tạp)"]
        ],
        caption: "Tóm tắt 4 cấp độ của mô hình C4 (Slide 73–78)"
      }
    },
    {
      heading: "7.8. Mẫu kiến trúc (Architectural Patterns) và tổng kết (Slide 83–91)",
      bodyHtml: `<div class="th-def"><b>Architectural Pattern / Style (Mẫu / Phong cách kiến trúc) (Slide 83–84):</b> Là các giải pháp lặp đi lặp lại, đã được kiểm chứng và có thể tái sử dụng cho những vấn đề kiến trúc thường gặp, vượt ra ngoài công nghệ cụ thể. <i>Lưu ý:</i> Pattern không phải “code/giải pháp đóng gói sẵn” mà là kiến thức khởi đầu — luôn phải điều chỉnh theo ngữ cảnh.</div>
<p><b>Bốn mẫu kiến trúc tiêu biểu trong bài giảng (Slide 85–88):</b></p>
<ul>
  <li><b>MVC (Model–View–Controller) (Slide 85):</b> Ứng dụng nguyên tắc <i>Separation of Concerns</i> để tách tương tác người dùng khỏi logic ứng dụng.
    <ul>
      <li><b>View:</b> “Tôi hiển thị gì?” — hiển thị và nhận tương tác.</li>
      <li><b>Controller:</b> “Request này cần được điều phối thế nào?” — nhận request và điều phối.</li>
      <li><b>Model:</b> “Application state và logic liên quan là gì?” — biểu diễn data/domain/application state.</li>
    </ul>
  </li>
  <li><b>Client–Server Architecture (Slide 86):</b> Giải quyết câu hỏi logic và dữ liệu nên nằm trên thiết bị người dùng hay server trung tâm khi có nhiều user/loại client. Ví dụ hệ thống <i>Pet Clinic</i>: Web App (Receptionist), Mobile App (Pet Owner), Web Portal (Doctor) cùng dùng chung <code>Appointment API / Business Services / Database</code>.</li>
  <li><b>Service-Oriented Architecture (SOA) (Slide 87):</b> Khi hệ thống lớn, chỉ chia layer có thể chưa đủ; SOA chia theo <b>business capability</b>. Mỗi capability là một service có ranh giới kiến trúc và contract rõ ràng (ví dụ: <i>Appointment</i>, <i>Billing</i>, <i>Patient</i>, <i>Notification</i>).</li>
  <li><b>Microservices (Slide 88):</b> Mở rộng tư tưởng service để các dịch vụ có thể <b>triển khai độc lập</b>. <i>Cảnh báo quan trọng:</i> không biến Microservices thành “mục tiêu” chạy theo xu hướng. Tách thành 20–30 services giải quyết một số bài toán nhưng lại tạo thêm độ phức tạp vận hành/giao tiếp mới — cần tự hỏi ngữ cảnh thực tế có cần không.</li>
</ul>
<div class="th-thm"><b>Nguyên tắc lựa chọn phong cách kiến trúc (Slide 89):</b> Tránh ngộ nhận <i>“kiến trúc càng phức tạp càng chuyên nghiệp”</i>. Không có một kiến trúc tối ưu cho mọi hệ thống; luôn lựa chọn dựa trên <code>Problem + Context + Constraints + Quality Attributes</code> vì mọi kiến trúc đều là một sự đánh đổi.</div>
<p><b>Tổng kết Chương 7 và chuyển tiếp sang Chương 8 (Slide 90–91):</b> Chương 7 đã xác lập cấu trúc lớn (<i>Structure – Responsibility – Relationships</i>), phân rã <code>System → Subsystems → Layers → Components → Services</code>, Layered Architecture, Component/Service/Interface, và cách biểu diễn bằng UML (Package, Component, Deployment) kết hợp C4. Bước tiếp theo ở <b>Chương 8</b> sẽ đi sâu vào bên trong từng component: gồm những class nào, các đối tượng phối hợp theo sequence nào và trách nhiệm được phân công cho từng class/method ra sao.</p>`,
      visual: {
        kind: "table",
        headers: ["Đặc điểm bài toán / hệ thống", "Phong cách kiến trúc phù hợp"],
        rows: [
          ["Ứng dụng đơn giản", "Layered Architecture"],
          ["Giao diện Web tương tác (Interactive Web UI)", "MVC"],
          ["Hệ thống doanh nghiệp tập trung, nhiều loại client", "Client–Server"],
          ["Kinh doanh đa ngành, nhiều business capabilities", "SOA"],
          ["Cần các dịch vụ triển khai độc lập bởi nhiều team", "Microservices"]
        ],
        caption: "Gợi ý lựa chọn phong cách kiến trúc theo ngữ cảnh (Slide 89)"
      }
    }
  ],
  examTraps: [
    "Nhầm lẫn <b>Design</b> chỉ là “vẽ lại UML từ Analysis Model” — thực chất Design = Modeling + Decisions + Trade-offs (chuyển từ WHAT sang HOW).",
    "Viết <b>Quality Attribute</b> mơ hồ (“hệ thống phải nhanh”, “bảo mật tốt”) thay vì tiêu chí đo lường được (“95% yêu cầu phản hồi trong 2 giây”, tuân thủ ISO/IEC 27001/27034).",
    "Đảo ngược chiều <b>Cohesion</b> và <b>Coupling</b>: thiết kế tốt cần <b>High Cohesion</b> (bên trong module) và <b>Low/Loose Coupling</b> (giữa các module). Thứ tự Cohesion từ tốt đến tệ: Functional → Sequential → Communicational → Procedural → Temporal → Logical → Coincidental.",
    "Quên 4 đối tượng được phép gửi thông điệp trong <b>Law of Demeter</b>: chính nó, thuộc tính của nó, tham số truyền vào, đối tượng do chính phương thức đó tạo ra.",
    "Nhầm giữa <b>Static Connascence</b> (Name, Type, Convention, Algorithm, Position) và <b>Dynamic Connascence</b> (Execution, Timing, Values, Identity); nhớ rằng Static được ưu tiên vì dễ tái cấu trúc.",
    "Phạm lỗi phân rã <b>“mỗi Use Case = một subsystem”</b> hoặc <b>“mỗi Entity = một module”</b> gây bùng nổ coupling (“small balls of mud”).",
    "Đồng nhất <b>Component = Service</b>: Component tổ chức implementation bên trong, còn Service là capability lộ ra qua contract/interface.",
    "Nhầm tính lan truyền của <code>&lt;&lt;import&gt;&gt;</code> và <code>&lt;&lt;access&gt;&gt;</code> trong Package Diagram: <code>&lt;&lt;import&gt;&gt;</code> đưa vào namespace và có tính lan truyền, còn <code>&lt;&lt;access&gt;&gt;</code> thì không.",
    "Cho rằng 1 Component luôn tương ứng 1 Node/Server trong Deployment Diagram, hoặc bắt buộc phải vẽ cấp C4 (Code) trong mô hình C4.",
    "Chọn <b>Microservices</b> chỉ vì “hiện đại” cho hệ thống nhỏ — đây là trade-off tạo độ phức tạp không cần thiết nếu bài toán không đòi hỏi triển khai độc lập."
  ]
});
