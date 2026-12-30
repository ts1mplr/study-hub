window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 5,
  title: "Mô hình hóa cấu trúc",
  slide: "Slide L05 · Đầy đủ",
  pages: "107 slides",
  shortChapter: 5,
  quizChapter: 5,
  summary: "Toàn bộ nội dung Bài 5 (Structural Modeling — Mô hình hóa cấu trúc): vai trò trong bộ ba Functional–Structural–Behavioral; mô hình Concepts + Attributes + Relationships + Constraints và quy trình chuyển đổi F–I–C; phân biệt Entity và Event/Transaction; lịch sử mô hình hóa, công cụ Structured Analysis (ERD, DFD, Data Dictionary) và tư duy hướng đối tượng (Abstraction, Classification); Domain Modeling và tách biệt Problem Domain với Solution Domain; 3 kỹ thuật khám phá Domain Model (Noun Phrase Analysis, Conceptual Map, CRC Cards) cùng 5 kỹ thuật kiểm chứng; các loại quan hệ cấu trúc (Association, Multiplicity, Generalization, Aggregation, Composition) và quy trình lựa chọn/kiểm chứng; UML Structural Diagrams (Class Diagram, Object Diagram, Package Diagram với &lt;&lt;import&gt;&gt;, &lt;&lt;access&gt;&gt;, &lt;&lt;merge&gt;&gt;); ma trận truy vết Function–Class, phân biệt Analysis vs Design Class Diagram; Case Study hoàn chỉnh Hệ thống Thư viện.",
  sections: [
    {
      heading: "5.1. Bản chất Structural Modeling và mối liên hệ ba góc nhìn (Slide 1–15)",
      bodyHtml: `<p>Mục tiêu của Bài 5 gồm: hiểu bản chất/vai trò Structural Modeling; phân biệt Functional, Structural và Behavioral Modeling; giải thích chuỗi <i>Function → Concept → Structure</i>; xác định Concepts, Attributes, Relationships trong Problem Domain; phân biệt Association, Generalization, Whole–Part; áp dụng Abstraction và Classification; xây dựng và kiểm tra Domain/Conceptual Model làm nền tảng cho Class, Object và Behavioral Modeling.</p>

<div class="th-def">
  <p><b>3 câu hỏi lớn của System Modeling (Slide 3):</b></p>
  <ul>
    <li><b>Functional — System làm gì?</b> Chức năng cần có Structure để thực hiện (muốn “Gửi tin nhắn” phải có bên gửi, bên nhận).</li>
    <li><b>Structural — System gồm những gì?</b> Nếu chỉ có cấu trúc, hệ thống chỉ là mô hình tĩnh (“chết”); Structure cần Behavior để mô tả cách hoạt động.</li>
    <li><b>Behavioral — Các thành phần tương tác và thay đổi thế nào?</b> Hành vi là sợi dây liên kết Cấu trúc và Chức năng.</li>
  </ul>
  <p>Ba mô hình không độc lập mà bổ sung cho nhau để hiểu cùng một hệ thống.</p>
</div>

<div class="th-def">
  <p><b>Định nghĩa Structural Model (Slide 4–7):</b> là “bộ khung” tĩnh của hệ thống gồm các phần tử có ý nghĩa đối với bài toán và mối quan hệ giữa chúng — mô tả <i>“cái gì tồn tại và quan hệ thế nào”</i>, không mô tả trình tự thời gian. Trong OOAD, các phần tử này thường biểu diễn bằng Object và Class.</p>
  <p><b>Công thức:</b> <code>Structural Model = Concepts + Attributes + Relationships + Constraints</code></p>
  <ul>
    <li><b>Concepts (Khái niệm / Thực thể):</b> đại diện cho đối tượng, sự vật tồn tại độc lập trong hệ thống.</li>
    <li><b>Attributes (Thuộc tính):</b> đặc điểm dùng mô tả chi tiết từng concept.</li>
    <li><b>Relationships (Mối quan hệ):</b> sự liên kết, tương tác giữa các concept.</li>
    <li><b>Constraints (Ràng buộc):</b> quy tắc, điều kiện bắt buộc để đảm bảo tính hợp lệ.</li>
  </ul>
</div>

<p><b>Quy trình chuyển đổi F–I–C: Function → Information → Concept (Slide 8–9):</b></p>
<ul>
  <li><b>1. Function (Chức năng):</b> điểm khởi đầu (ví dụ: “Hệ thống phải xử lý khoản thanh toán của khách hàng”).</li>
  <li><b>2. Information (Thông tin):</b> dữ liệu cần để hỗ trợ chức năng (ví dụ: số thẻ, ngày hết hạn, địa chỉ, số tiền).</li>
  <li><b>3. Concept (Khái niệm):</b> thực thể/lớp trừu tượng lưu trữ thông tin và thực thi chức năng.</li>
</ul>

<p><b>Hai loại Concept chính (Slide 10):</b></p>
<ul>
  <li><b>Entity:</b> có định danh (<i>identity</i>) riêng — ví dụ: <code>Customer</code>, <code>Pet</code>, <code>Doctor</code>.</li>
  <li><b>Event / Transaction:</b> biểu diễn một sự kiện hoặc giao dịch có ý nghĩa — ví dụ: <code>Appointment</code>, <code>Payment</code>, <code>Treatment</code>.</li>
</ul>
<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Slide 10 đánh số nhảy từ <code>1. Entity</code> sang <code>3. Event / Transaction</code> (thiếu mục 2); thực tế nội dung slide phân biệt hai nhóm chính trên. Slide 4 có lỗi chính tả “liệuthực”, “Strcutural model”.</p>
</div>

<p><b>Chọn Attributes và nhận diện Relationships (Slide 11–13):</b></p>
<ul>
  <li>Chỉ chọn thuộc tính đạt 3 tiêu chí: <b>Relevant + Required + Meaningful</b> (phục vụ yêu cầu và quy tắc kinh doanh, không nhồi mọi thông tin ngoài đời).</li>
  <li><b>5 loại thuộc tính thường gặp:</b> Identifier, Descriptive attributes, Status, Date/Time, Quantitative values.</li>
  <li><b>4 nhóm quan hệ cơ bản (Slide 13):</b> Association (<code>Customer — Appointment</code>), Generalization (<code>Doctor ← Veterinarian</code>), Aggregation / Composition (<code>Appointment ◆── AppointmentItem</code>), Dependency.</li>
  <li>Ví dụ cấu trúc tĩnh Pet Clinic: <code>PetOwner —(owns)→ Pet —(has)→ Appointment</code>; đồng thời <code>Customer —(books)→ Appointment</code> nối với <code>Doctor</code> (<i>with</i>), <code>Pet</code> (<i>for</i>), <code>Schedule</code> (<i>uses</i>).</li>
</ul>

<div class="th-thm">
  <p><b>Sai lầm phổ biến: Structural Modeling = Class Diagram (Slide 14–15).</b> Điều quan trọng hơn là xác định đúng concept trong problem domain. Phân biệt:</p>
  <ul>
    <li><b>Domain Model (giai đoạn phân tích):</b> đại diện các khái niệm và ý nghĩa trong thế giới thực.</li>
    <li><b>Class Diagram (giai đoạn thiết kế):</b> đại diện cấu trúc lập trình, kiểu dữ liệu chi tiết, phạm vi truy cập (<i>public/private</i>), phương thức kỹ thuật.</li>
  </ul>
  <pre><code>Business Requirements → Identify Concepts → Identify Objects → Identify Classes
  → Identify Attributes → Identify Relationships → Build Domain Model → Class Diagram</code></pre>
</div>`,
      visual: null
    },
    {
      heading: "5.2. Lịch sử, Structured Analysis và Tư duy hướng đối tượng (Slide 16–26)",
      bodyHtml: `<p><b>Lịch sử phát triển mô hình hóa (Slide 17):</b></p>
<ul>
  <li><b>Thập niên 1970:</b> Lập trình và phân tích có cấu trúc (<i>Structured Analysis</i>).</li>
  <li><b>Thập niên 1980:</b> Mô hình thực thể–mối quan hệ (<i>ERM / ERD</i>) mô hình hóa cấu trúc logic dữ liệu.</li>
  <li><b>Thập niên 1990:</b> Mô hình hóa hướng đối tượng (<i>OOAD</i>).</li>
  <li><b>Thập niên 2000:</b> Tiêu chuẩn hóa kiến trúc với <i>UML 2.0</i>.</li>
  <li><b>Thập niên 2010 – nay:</b> Mô hình hóa linh hoạt (<i>Agile Modeling</i>), tập trung giao tiếp trực quan.</li>
</ul>

<div class="th-def">
  <p><b>Structured Analysis (SA) (Slide 18–23):</b> mở rộng của lập trình có cấu trúc, hướng tới quy trình và cách dữ liệu di chuyển/biến đổi. <b>4 đặc điểm chính:</b> hướng tới quy trình; tiếp cận từ trên xuống (top-down); đồ họa; logic (không phụ thuộc phần cứng/nhà cung cấp).</p>
  <p><b>3 công cụ chính:</b> (1) <b>ERD</b> (Entity–Relationship Diagram — nền tảng thiết kế CSDL); (2) <b>DFD</b> (Data Flow Diagram — luồng dữ liệu qua nguồn, quy trình, kho dữ liệu, đầu ra); (3) <b>Data Dictionary (Từ điển dữ liệu)</b> — định nghĩa tất cả luồng và kho dữ liệu giúp thống nhất giao tiếp và xây dựng CSDL.</p>
</div>

<p><b>Tư duy hướng đối tượng — Object-Oriented Thinking (Slide 24):</b> 6 khái niệm nền gồm <b>Object</b> (thực thể cụ thể, ví dụ <code>Customer#1024</code>), <b>Class</b> (abstraction/classification của các object chung đặc điểm, ví dụ <code>Customer</code>), <b>State</b>, <b>Behavior</b>, <b>Identity</b>, và <b>Responsibility</b> (ví dụ <code>Customer</code> có thuộc tính <code>customerId, name, phone</code>; trách nhiệm <code>bookAppointment(), cancelAppointment()</code>).</p>

<div class="th-thm">
  <p><b>Hai kỹ thuật nền tảng trong OOA (Slide 25):</b></p>
  <ul>
    <li><b>Abstraction (Trừu tượng hóa):</b> tập trung vào đặc tính cốt lõi phù hợp ngữ cảnh hệ thống, bỏ qua chi tiết không cần thiết (<i>Real World → Important concepts → Model</i>).</li>
    <li><b>Classification (Phân loại):</b> nhóm các đối tượng có cùng đặc tính và hành vi vào một <b>Class</b>. Thay vì quản lý hàng triệu object đơn lẻ (<code>C01, C02…</code>), hệ thống chỉ quản lý vài chục đến vài trăm Class.</li>
  </ul>
</div>

<p><b>Quy trình mô hình hóa cấu trúc trong OOAD (Slide 26):</b> (1) Hiểu phạm vi vấn đề, xác định đối tượng và nhóm thành lớp → (2) Xác định thuộc tính và phương thức/hoạt động → (3) Mô hình hóa mối quan hệ (Generalization, Aggregation/Composition, Association) và ghi từ điển lớp → (4) Tạo sơ đồ lớp và đối tượng UML.</p>

<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Slide 17 dịch ERM là “Mô hình thực thi-mối quan hệ” — thuật ngữ đúng là <i>Mô hình thực thể–mối quan hệ</i>. Slide 21 và 22 là hình ảnh minh họa ERD và DFD không có văn bản trích xuất.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Số hiệu", "Tên dữ liệu", "Sự miêu tả", "Số lượng ký tự"],
        rows: [
          ["1", "ISBN", "Số ISBN", "10"],
          ["2", "TIÊU ĐỀ", "Tiêu đề sách", "60"],
          ["3", "ĐĂNG KÝ", "Chủ đề sách", "80"],
          ["4", "TÊN", "Tên tác giả", "15"]
        ],
        caption: "Ví dụ Từ điển dữ liệu (Data Dictionary) trong Structured Analysis (Slide 23)"
      }
    },
    {
      heading: "5.3. Domain Modeling và phân biệt Problem Domain vs Solution Domain (Slide 27–35)",
      bodyHtml: `<div class="th-def">
  <p><b>Problem Domain (Miền vấn đề) và Domain Model (Slide 28–30):</b></p>
  <p><b>Problem Domain</b> là lĩnh vực kinh doanh hoặc môi trường thực tế mà phần mềm phục vụ — gồm vật phẩm hữu hình, vai trò, địa điểm và sự kiện. <b>Domain Model</b> mô tả thế giới nghiệp vụ bằng các concept quan trọng và mối quan hệ giữa chúng (<i>không</i> mô tả cách phần mềm được xây dựng).</p>
  <p><i>Ví dụ:</i> Phòng khám thú y có <code>Pet</code>, <code>Pet Owner</code>, <code>Veterinarian</code>, <code>Appointment</code>. Hệ thống thư viện có <code>Book</code>, <code>Member</code>, <code>Librarian</code>, <code>Borrowing</code>, <code>Returning</code>.</p>
</div>

<p><b>Tư duy khởi đầu (Slide 31):</b> Đừng hỏi ngay <i>“Chúng ta cần những class nào?”</i> mà hãy hỏi <i>“Trong problem domain đang tồn tại những concept nào?”</i>. Ví dụ câu nghiệp vụ <i>“Pet Owner đặt một Appointment cho Pet với Veterinarian”</i> đã chứa sẵn 4 domain concept: <code>Pet Owner</code>, <code>Appointment</code>, <code>Pet</code>, <code>Veterinarian</code>. (Bài tập gợi mở trên slide: <i>“Học sinh có thể đăng ký thi cuối kỳ theo thời gian rảnh của mình?”</i>.)</p>

<p><b>Domain Class (Slide 32):</b> lớp của miền vấn đề đại diện khái niệm/thực thể thực tế (ví dụ <code>Book</code> có thuộc tính <code>title (String), author (String), isbn (String)</code> và phương thức <code>checkOut(), checkIn()</code>).</p>

<p><b>Tại sao không nhìn hệ thống từ góc độ công nghệ quá sớm? (Slide 34–35):</b> Domain Modeling yêu cầu tạm thời đứng ở phía <b>Problem Domain</b> để hiểu vấn đề trước khi quyết định giải pháp. Không hỏi “Tôi cần bao nhiêu Class?” mà hỏi “Tại sao lại có những Class này?”. Các kỹ thuật chính: <b>Noun Phrase Analysis</b>, <b>Concept Map</b>, và <b>CRC Cards</b>.</p>`,
      visual: {
        kind: "table",
        headers: ["Problem Domain (Miền vấn đề)", "Solution Domain (Miền giải pháp)"],
        rows: [
          ["Business concepts", "Software components"],
          ["Customer", "Customer class"],
          ["Appointment", "Appointment entity"],
          ["Doctor", "Doctor module / service"],
          ["Business rules", "Validation logic"],
          ["Business relationships", "Software relationships"]
        ],
        caption: "Đối chiếu Problem Domain và Solution Domain (Slide 34)"
      }
    },
    {
      heading: "5.4. Ba kỹ thuật Domain Modeling: Noun Phrase, Conceptual Map và CRC Cards (Slide 36–56)",
      bodyHtml: `<p><b>Kỹ thuật 1 — Noun Phrase Analysis (Phân tích danh từ) (Slide 36–44):</b> là điểm khởi đầu đơn giản nhất để tìm candidate concepts từ tài liệu nghiệp vụ, Use Case hoặc Scenario. Lưu ý: đây <i>không phải</i> quy tắc biến mọi danh từ thành Class.</p>
<pre><code>Business Description → Extract Nouns → Candidate Concepts → Filter / Classify → Domain Concepts</code></pre>
<ul>
  <li><b>8 nguồn xác định Concept (Slide 39):</b> Business Process, Business rules, Requirements, Use Cases, Scenarios, Forms/Documents, Data requirements, Domain expert knowledge.</li>
  <li><b>6 câu hỏi checklist ứng viên (Slide 39):</b> Có ý nghĩa nghiệp vụ? Liên quan requirement? Có identity/properties? Có quan hệ với concept khác? Có business rule liên quan? Có cần hệ thống quản lý? (Ví dụ: <code>Customer</code> — có; <code>Order</code> — có; <code>Database</code> — không, là thành phần kỹ thuật.)</li>
  <li><b>Câu hỏi lọc danh từ (Slide 41):</b> <i>Giữ</i> nếu nằm trong phạm vi và cần ghi nhớ nhiều hơn 1 cá thể; <i>Loại</i> nếu chỉ là từ đồng nghĩa, đầu ra suy diễn từ thông tin khác, hoặc đầu vào chỉ để lưu thông tin khác; <i>Xem xét thuộc tính/đối tượng</i> nếu là thành phần của thứ khác hoặc có thể thay đổi theo giả thuyết.</li>
  <li><b>Abstraction chọn thuộc tính (Slide 42):</b> Một <code>Doctor</code> ngoài đời có tuổi, địa chỉ nhà, sở thích, bằng cấp, chuyên môn, lịch làm việc; nhưng trong Appointment System chỉ giữ <code>doctorId, name, specialty, availability</code>.</li>
  <li><b>Classification (Slide 43–44):</b> phân biệt <code>Class</code> (<code>Customer</code>) với các <code>Objects</code> cụ thể (<code>Customer#C001, C002, C003</code>).</li>
</ul>

<p><b>Kỹ thuật 2 — Conceptual Map (Bản đồ khái niệm) (Slide 45–48):</b> <code>Conceptual Map = Concept + Relationship</code>. Nhớ quy tắc vàng: <b>Noun giúp tìm Concept; Verb giúp tìm Relationship</b> (ví dụ: <i>“Pet Owner <b>books</b> Appointment”</i>, <i>“Appointment is <b>for</b> Pet”</i>).</p>
<ul>
  <li><b>4 đặc điểm:</b> Cấu trúc phân cấp (<i>Hierarchical Structure</i>); Liên kết chéo (<i>Cross-links</i>); Mệnh đề liên kết (<i>Linking Phrases</i> như “là”, “dẫn đến”, “bao gồm”); Tính đa trung tâm.</li>
  <li><b>Phát hiện concept còn thiếu (Slide 48):</b> ban đầu <code>Order</code> nối trực tiếp <code>Product</code>, nhưng khi nghiệp vụ nói “mỗi Product trong Order có Quantity và Price khác nhau”, ta phát hiện cần concept trung gian <b><code>OrderItem</code></b>.</li>
</ul>

<div class="th-def">
  <p><b>Kỹ thuật 3 — Thẻ CRC (Class–Responsibility–Collaboration) (Slide 49–53):</b> là kỹ thuật “low-tech” dùng thẻ ghi chú (index card) để trả lời 3 câu hỏi cho mỗi Class: (1) <b>Class là gì?</b> (2) <b>Responsibilities</b> — chịu trách nhiệm gì? (3) <b>Collaborations</b> — cần phối hợp với Class nào?</p>
  <ul>
    <li><b>Responsibility ≠ Method (giai đoạn phân tích):</b> chỉ hỏi <i>“Business mong đợi đối tượng này chịu trách nhiệm về việc gì?”</i> (ví dụ <code>Appointment</code> biết thời gian, xác nhận/hủy lịch). Sang Design mới chuyển thành operations/methods.</li>
    <li><b>Collaborator:</b> Class khác cần hợp tác để hoàn thành responsibility (ví dụ <code>Appointment</code> muốn kiểm tra bác sĩ phù hợp thì hợp tác với <code>Veterinarian</code>) — dẫn trực tiếp sang <i>Object Interaction</i> trong Behavioral Modeling.</li>
  </ul>
</div>

<details class="th-ex">
  <summary>Ví dụ thẻ CRC đầy đủ: Bản khảo sát (Slide 51)</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>Tên lớp:</b> Bản khảo sát | <b>ID:</b> 1 | <b>Kiểu:</b> Lĩnh vực | <b>CSD:</b> UC01.</li>
      <li><b>Mô tả:</b> Danh sách câu hỏi và câu trả lời được sử dụng để xác định dịch vụ.</li>
      <li><b>Các trách nhiệm:</b> Hiển thị câu hỏi; Lưu câu trả lời.</li>
      <li><b>Các đối tác (Collaborators):</b> Câu hỏi khảo sát.</li>
      <li><b>Các thuộc tính:</b> Mã số, Danh sách câu hỏi, Danh sách câu trả lời.</li>
      <li><b>Các mối quan hệ:</b> Kế thừa: -- | Bộ phận–tổng thể: Bao gồm các câu hỏi khảo sát | Liên kết: Khách hàng, nhu cầu dịch vụ.</li>
    </ul>
  </div>
</details>

<div class="th-thm">
  <p><b>Tổng hợp 3 kỹ thuật bổ sung nhau (Slide 54–55) và 5 kỹ thuật kiểm chứng Domain Model (Slide 56):</b></p>
  <pre><code>NOUN ANALYSIS ("Có những concept nào?") → CONCEPTUAL MAP ("Chúng liên quan thế nào?")
  → CRC CARDS ("Chúng chịu trách nhiệm gì?") → DOMAIN MODEL</code></pre>
  <p><b>5 kỹ thuật kiểm chứng Domain Model:</b> (1) <b>Scenario Walkthrough</b> (đi qua từng scenario xem concept nào tham gia); (2) <b>Requirement Traceability</b> (Requirement ↔ Use Case ↔ Concept ↔ Relationship); (3) <b>Business Rule Validation</b>; (4) <b>Domain Expert Review</b>; (5) <b>Consistency Check</b> (tìm concept trùng/không dùng, relationship mâu thuẫn, multiplicity vô lý).</p>
</div>`,
      visual: null
    },
    {
      heading: "5.5. Các mối quan hệ cấu trúc giữa các lớp (Class Relationships) (Slide 57–71)",
      bodyHtml: `<p>Trước khi hỏi <i>“Dùng ký hiệu UML nào?”</i>, phải hỏi <i>“Business relationship thực sự là gì?”</i>. Bốn loại quan hệ cấu trúc phổ biến gồm: <b>Association</b> (liên kết), <b>Generalization</b> (kế thừa, <i>IS-A</i>), <b>Aggregation</b> (thu gom, <i>HAS-A</i> yếu), và <b>Composition</b> (cấu thành, <i>IS-PART-OF</i> mạnh).</p>

<ul>
  <li><b>Association (Quan hệ liên kết) (Slide 60–63):</b> gắn kết có ý nghĩa giữa hai lớp, phải đọc được thành một câu nghiệp vụ (gợi ý qua động từ: <i>sở hữu, quản lý, đặt chỗ, chứa, làm việc cho, điều trị, giám sát, thuộc về</i>). Ví dụ: <code>PetOwner ── books ── Appointment</code>.</li>
  <li><b>Multiplicity (Bội số) (Slide 62–63):</b> trả lời “Có bao nhiêu?”, bắt buộc xuất phát từ <b>business rule</b> chứ không đoán mò khi vẽ UML:
    <ul>
      <li><b>1–1 (One-to-One):</b> <code>Person 1 ─── 1 Passport</code>.</li>
      <li><b>1–N (One-to-Many):</b> <code>Customer 1 ─── 0..* Order</code>.</li>
      <li><b>N–N (Many-to-Many):</b> <code>Student * ─── * Course</code>.</li>
    </ul>
  </li>
  <li><b>Generalization (Tổng quát hóa / Kế thừa) (Slide 64–65):</b> quan hệ <i>a-kind-of / IS-A</i> — lớp con thừa hưởng mọi thuộc tính, thao tác và liên kết của lớp cha (ví dụ: <i>Bác sĩ là một loại Nhân viên</i>; <i>Hổ là một loại Động vật</i>; <i>Manager is an Employee</i> ✓). <b>Phép thử ngôn ngữ tự nhiên:</b> <i>A is a B</i> → Generalization; <i>A has a B</i> (như <i>Car has an Engine</i>) → Association/Aggregation/Composition, <b>không</b> dùng Generalization.</li>
  <li><b>Aggregation (Whole–Part yếu, hình thoi rỗng ◇) (Slide 66):</b> <i>Part có thể tồn tại độc lập với Whole</i>. Ví dụ: <code>Team ◇── Player</code> (giải thể Team, Player vẫn tồn tại sang Team khác); <code>University ◇── Lecturer</code> (Lecturer không bị mất khi University thay đổi).</li>
  <li><b>Composition (Whole–Part mạnh, hình thoi đặc ◆) (Slide 67):</b> <i>Part phụ thuộc vào vòng đời của Whole</i>. Ví dụ: <code>Appointment ◆── AppointmentItem</code> (hủy Appointment thì AppointmentItem hết ý nghĩa); <i>Trường ◆── Khoa</i> (Trường bị hủy thì Khoa bị hủy).</li>
</ul>

<div class="th-note">
  <p><b>Cảnh báo lạm dụng (Slide 67):</b> Không phải mọi quan hệ Whole–Part đều cần dùng Aggregation hoặc Composition. Nhiều trường hợp chỉ cần <b>Association đơn giản</b> (ví dụ: <code>Department ─── Employee</code>). Slide 68 là hình ảnh minh họa so sánh Aggregation và Composition.</p>
</div>

<div class="th-thm">
  <p><b>Quy trình quyết định chọn Relationship (Slide 69, 71) và 5 tiêu chí kiểm chứng (Slide 70):</b></p>
  <p>Hỏi theo thứ tự: (1) <i>A có phải là một loại của B?</i> → Generalization; (2) <i>A và B có quan hệ nghiệp vụ?</i> → Association; (3) <i>A là Whole và B là Part?</i> → cân nhắc Aggregation / Composition; (4) <i>Một A liên quan bao nhiêu B?</i> → Multiplicity.</p>
  <p><b>8 bước chuẩn:</b> <code>Identify Classes → Are they related? → Meaning → Multiplicity → Check IS-A → Check Whole–Part → Select UML notation → Validate against business rules</code>.</p>
  <p><b>5 tiêu chí thẩm định relationship:</b> (1) <i>Meaning</i> (ý nghĩa); (2) <i>Business rule</i> (cơ sở nghiệp vụ); (3) <i>Multiplicity</i> (số lượng); (4) <i>Direction / role</i> (ai làm gì với ai); (5) <i>Consistency</i> (nhất quán với các lớp khác).</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Quan hệ", "Bản chất ngữ nghĩa", "Vòng đời Part so với Whole", "Ví dụ trên slide"],
        rows: [
          ["Association", "Liên kết / tương tác nghiệp vụ", "Độc lập", "Customer books Order; PetOwner owns Pet"],
          ["Generalization", "IS-A (a-kind-of / kế thừa)", "Lớp con kế thừa lớp cha", "Manager → Employee; Hổ → Động vật"],
          ["Aggregation (◇)", "Whole–Part yếu (HAS-A)", "Part tồn tại độc lập với Whole", "University ◇— Lecturer; Team ◇— Player"],
          ["Composition (◆)", "Whole–Part mạnh (IS-PART-OF)", "Part phụ thuộc vòng đời Whole", "Appointment ◆— AppointmentItem; Trường ◆— Khoa"]
        ],
        caption: "Bảng tổng hợp 4 mối quan hệ cấu trúc cốt lõi (Slide 59–68)"
      }
    },
    {
      heading: "5.6. UML Structural Diagrams: Class, Object và Package Diagram (Slide 72–87)",
      bodyHtml: `<p>Nhóm UML Structural Diagrams trọng tâm trong phân tích hệ thống gồm 3 sơ đồ: <b>Class Diagram</b>, <b>Object Diagram</b>, và <b>Package Diagram</b> (Slide 75). Chuyển Domain Concepts thành Classes vẫn phải kiểm tra lại (<i>candidate class ≠ automatically valid class</i>): có ý nghĩa nghiệp vụ, có thông tin riêng, có responsibility và có quan hệ không?</p>

<ul>
  <li><b>Class (Lớp):</b> định nghĩa/tạo đối tượng (<code>SinhViên, LớpHọc, GiảngViên</code>).</li>
  <li><b>Abstract class (Lớp trừu tượng):</b> không tạo đối tượng trực tiếp, chỉ làm mẫu cho lớp con (ví dụ: <code>Người</code>).</li>
  <li><b>Concrete class (Lớp cụ thể):</b> có thể tạo đối tượng trực tiếp (ví dụ: <code>SinhViên, GiảngViên</code>).</li>
</ul>

<div class="th-def">
  <p><b>Cấu trúc Class Diagram (Slide 77–82):</b></p>
  <ul>
    <li><b>Thành phần một lớp:</b> Name, Attributes (xuất phát từ <i>Information Requirement</i> — hỏi “System Function nào cần thông tin này?”), Operations / Responsibilities (kế thừa từ CRC, tránh đặc tả method chi tiết quá sớm ở pha Analysis).</li>
    <li><b>6 loại quan hệ trên Class Diagram:</b> Association, Generalization, Aggregation, Composition, <b>Dependency</b>, <b>Realization</b>.</li>
    <li><b>Hoàn thiện Association Name và Multiplicity:</b> đặt tên association để đọc được như câu nghiệp vụ (<code>PetOwner books Appointment</code>). Ví dụ Pet Clinic: <code>PetOwner 1 ─── 0..* Pet</code>; <code>PetOwner 1 ─── 0..* Appointment</code>; <code>Pet 1 ─── 0..* Appointment</code>; <code>Veterinarian 1 ─── 0..* Appointment</code>.</li>
  </ul>
</div>

<div class="th-def">
  <p><b>Object Diagram (Slide 84–85):</b> biểu diễn các đối tượng (<i>instance</i> cụ thể của Class, ví dụ “Nguyễn Văn An” là một instance của <code>SinhViên</code>). So sánh: <b>Class Diagram</b> là bản thiết kế tĩnh (đầu ra chính); <b>Object Diagram</b> (tùy chọn) là ảnh chụp nhanh (<i>snapshot</i>) trạng thái dữ liệu cụ thể của hệ thống tại một thời điểm.</p>
</div>

<div class="th-def">
  <p><b>Package Diagram (Slide 86–87):</b> nhóm và sắp xếp các phần tử hệ thống liên quan thành các gói (<i>package</i>) — hữu ích để đơn giản hóa kiến trúc phức tạp, mô hình hệ thống phân lớp và kiểm soát không gian tên (<i>namespace</i>).</p>
  <ul>
    <li><b>Ký hiệu gói:</b> hình chữ nhật có tab nhỏ phía trên (giống thư mục tài liệu).</li>
    <li><b>Quan hệ phụ thuộc:</b> mũi tên nét đứt chỉ <i>từ gói phụ thuộc đến gói độc lập</i>.</li>
    <li><b>3 khuôn mẫu (stereotypes) phụ thuộc:</b> <code>&lt;&lt;import&gt;&gt;</code>, <code>&lt;&lt;access&gt;&gt;</code>, <code>&lt;&lt;merge&gt;&gt;</code>.</li>
  </ul>
</div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Domain Model", "Analysis Class Diagram"],
        rows: [
          ["Bản chất", "Conceptual — kết quả khám phá", "Formal UML model — kết quả chuẩn hóa và tích hợp"],
          ["Trọng tâm", "Tập trung vào domain concepts", "Cấu trúc class rõ ràng hơn"],
          ["Ký pháp", "Có thể đơn giản", "Chuẩn hóa ký pháp UML"],
          ["Quan hệ", "Ở mức khái niệm", "Association + multiplicity đầy đủ"],
          ["Thuộc tính", "Có thể sơ bộ", "Attributes được xác định rõ hơn"],
          ["Trách nhiệm", "Có thể từ CRC", "Responsibility được gắn vào class"]
        ],
        caption: "So sánh Domain Model và Analysis Class Diagram (Slide 74)"
      }
    },
    {
      heading: "5.7. Kiểm chứng, Ma trận Function–Class và ví dụ Appointment (Slide 88–90, 92–93)",
      bodyHtml: `<p><b>4 trục kiểm chứng Class Diagram (Slide 88):</b> một sơ đồ đúng notation vẫn có thể sai business, nên phải kiểm tra: (1) <b>Business consistency</b> (đúng nghiệp vụ?); (2) <b>Functional consistency</b> (hỗ trợ System Functions?); (3) <b>Structural consistency</b> (relationships &amp; multiplicities hợp lý?); (4) <b>Responsibility consistency</b> (đặt đúng lớp?).</p>

<div class="th-thm">
  <p><b>Phát hiện Class bị thiếu và Class thừa (Slide 90):</b></p>
  <ul>
    <li><b>Thiếu class:</b> có chức năng <i>Record Treatment</i> nhưng sơ đồ chỉ có <code>Pet, Veterinarian, Appointment</code> → thiếu nơi lưu thông tin điều trị (cần thêm <code>Treatment</code>).</li>
    <li><b>Thừa / nhảy sang Design quá sớm:</b> xuất hiện <code>ColorTheme, DatabaseConnection, LoginController</code> trong Domain Model — chúng không thuộc Problem Domain.</li>
  </ul>
</div>

<details class="th-ex">
  <summary>Ví dụ chuyển đổi lớp Appointment từ Analysis sang Design (Slide 92)</summary>
  <div class="th-ex-body">
    <pre><code>[Analysis Class]                    [Design Class]
Appointment                         Appointment
----------------                    -------------------------
appointmentId                       - id: AppointmentId
dateTime                            - dateTime: LocalDateTime
status                              - status: AppointmentStatus
Responsibilities:                   + confirm(): void
• manage appointment                + cancel(): void
• maintain status                   + reschedule(): void</code></pre>
  </div>
</details>

<p><b>Tổng kết quy trình Structural Modeling (Slide 93):</b> Trả lời “What exists?” → Khám phá Domain Model (<code>Noun Analysis → Conceptual Map → CRC → Domain Model</code>) → Chuyển thành Class → Xác định quan hệ (Association, Multiplicity, Generalization, Aggregation, Composition) → Tích hợp Analysis Class Diagram → Kiểm chứng truy vết <code>System Functions ↔ Domain Classes ↔ Responsibilities</code>.</p>`,
      visual: {
        kind: "table",
        headers: ["System Function / Tiêu chí", "PetOwner", "Pet", "Appointment", "Veterinarian"],
        rows: [
          ["Register Pet", "●", "●", "", ""],
          ["Book Appointment", "●", "●", "●", "●"],
          ["Cancel Appointment", "●", "", "●", ""],
          ["View Pet History", "●", "●", "●", "●"]
        ],
        caption: "Ma trận truy vết Function–Class Traceability Matrix (Slide 89)"
      }
    },
    {
      heading: "5.8. Bảng đối chiếu Analysis Class Diagram và Design Class Diagram (Slide 91)",
      bodyHtml: `<p>Sai lầm phổ biến nhất là đồng nhất Analysis Class Diagram với Design Class Diagram. Pha phân tích hỏi <i>“Trong nghiệp vụ tồn tại những khái niệm nào?”</i>, còn pha thiết kế hỏi <i>“Lập trình viên sẽ code class này như thế nào?”</i>.</p>`,
      visual: {
        kind: "table",
        headers: ["Analysis Class Diagram (Phân tích)", "Design Class Diagram (Thiết kế)"],
        rows: [
          ["Problem domain", "Solution structure"],
          ["Business concepts", "Software classes"],
          ["Technology independent", "Technology aware"],
          ["Attributes ở mức business", "Data types cụ thể"],
          ["Responsibilities", "Methods (kèm visibility, signature)"],
          ["Domain relationships", "Dependencies / navigability"],
          ["Không quan tâm framework", "Có framework / API"],
          ["Không quan tâm persistence implementation", "Có Repository / ORM / DAO"]
        ],
        caption: "So sánh Analysis Class Diagram và Design Class Diagram (Slide 91)"
      }
    },
    {
      heading: "5.9. Case Study: Mô hình hóa cấu trúc Hệ thống Thư viện (Slide 94–107)",
      bodyHtml: `<p><b>Mô tả bài toán (Slide 95):</b> Hệ thống quản lý thư viện cho phép <b>Borrower</b> (Người mượn) tìm kiếm (<i>Search Collection</i>), mượn sách (<i>Borrow Books</i>), trả sách (<i>Return Books</i>); và <b>Librarian</b> (Thủ thư) duy trì thông tin sách (<i>Maintain Book Collection</i>), xử lý sách quá hạn (<i>Process Overdue Books</i>). Có nhiều loại Borrower: <i>Student, Faculty/Staff, Guest</i>.</p>

<p><b>Nhiệm vụ 1 — Xác định các lớp chính bằng Textual Analysis (Slide 96–100):</b></p>
<ul>
  <li><b><code>Borrower</code> (Người mượn):</b> vai trò cốt lõi cần lưu thông tin. Các lớp con kế thừa (Generalization): <b><code>Student</code></b>, <b><code>Faculty</code></b>, <b><code>Guest</code></b>.</li>
  <li><b><code>Librarian</code> (Thủ thư):</b> vai trò người dùng hệ thống cần biết.</li>
  <li><b><code>Book</code> (Đầu sách):</b> chứa thông tin chung của đầu sách (tựa đề, tác giả, ISBN).</li>
  <li><b><code>BookCopy</code> (Bản sao sách):</b> phân biệt bản sao vật lý với đầu sách chung — mỗi bản sao có mã vạch riêng và trạng thái riêng (đang có sẵn, đang được mượn, đã mất).</li>
  <li><b><code>Loan</code> (Lần mượn):</b> lớp giao dịch/sự kiện ghi lại ngày mượn, ngày trả (<code>dueDate</code>) và thao tác ví dụ <code>isOverdue()</code>.</li>
  <li><i>Ghi chú về <code>Book Collection</code>:</i> gợi ý hệ thống quản lý một tập hợp sách.</li>
</ul>

<p><b>Nhiệm vụ 2 — Xác định quan hệ và Bội số (Multiplicity) (Slide 101–106):</b></p>
<ul>
  <li><b>Generalization:</b> <code>Student</code>, <code>Faculty</code>, <code>Guest</code> đều là một loại của (<i>is a kind of</i>) <code>Borrower</code>.</li>
  <li><b><code>Borrower 1 ↔ 0..* Loan</code>:</b> một người mượn có thể có 0 hoặc nhiều lần mượn; mỗi lần mượn thuộc đúng một người mượn.</li>
  <li><b><code>Book 1 ↔ 1..* BookCopy</code>:</b> một đầu sách có ít nhất 1 (một hoặc nhiều) bản sao; mỗi bản sao thuộc đúng một đầu sách.</li>
  <li><b><code>Loan 1 ↔ 1 BookCopy</code>:</b> mỗi lần mượn liên quan đúng một bản sao sách; tại một thời điểm, một bản sao chỉ nằm trong một lần mượn chưa trả.</li>
  <li><b>Về <code>Librarian</code>:</b> trong sơ đồ đơn giản tập trung vào cấu trúc dữ liệu chính, association tĩnh giữa <code>Librarian</code> với <code>Book/Loan</code> được bỏ qua — trừ khi có yêu cầu cụ thể (như “ai đã xử lý lần mượn này”).</li>
</ul>

<div class="th-note">
  <p><b>Lưu ý bẫy thi quan trọng (Slide 102):</b> Khi xét <i>tại một thời điểm đang mượn chưa trả</i>, mỗi <code>BookCopy</code> gắn với tối đa 1 <code>Loan</code> (slide ghi <code>Loan 1 ↔ 1 BookCopy</code>). Tuy nhiên nếu xét <i>toàn bộ lịch sử giao dịch</i> (có lưu các lần mượn đã trả), một <code>BookCopy</code> có thể được mượn <b>nhiều lần</b> theo thời gian nên bội số phía <code>Loan</code> là <code>0..*</code>! Slide 104 và 107 chỉ chứa hình ảnh sơ đồ, không có văn bản trích xuất.</p>
</div>`,
      visual: null
    }
  ],
  examTraps: [
    "Đồng nhất Domain Model / Analysis Class Diagram với Design Class Diagram: ở pha Analysis không đưa chi tiết kỹ thuật như ColorTheme, DatabaseConnection, LoginController, DAO/ORM hay framework.",
    "Nhầm IS-A (Generalization) với HAS-A (Association/Aggregation/Composition) — luôn dùng phép thử câu tự nhiên: “A is a B” khác hoàn toàn “A has a B” (ví dụ Car has an Engine, không phải Car is an Engine).",
    "Lạm dụng Aggregation và Composition cho mọi quan hệ chứa; phải kiểm tra vòng đời của Part khi Whole bị hủy (độc lập → Aggregation; phụ thuộc vòng đời → Composition; không chắc → Association đơn giản).",
    "Chọn Multiplicity theo cảm tính thay vì dựa trên Business Rule; hoặc bỏ sót lớp trung gian (như OrderItem giữa Order và Product) khi mối quan hệ có thuộc tính riêng (Quantity, Price).",
    "Không phân biệt được đầu sách chung (Book) và bản sao vật lý có mã vạch/trạng thái riêng (BookCopy) trong hệ thống thư viện.",
    "Bẫy bội số BookCopy–Loan: xét trạng thái hiện tại chưa trả là 1–1 (hoặc 0..1), nhưng xét toàn bộ lịch sử mượn trả thì một BookCopy có 0..* Loan.",
    "Quên mũi tên phụ thuộc trong Package Diagram chỉ TỪ gói phụ thuộc ĐẾN gói độc lập, và các khuôn mẫu chuẩn gồm &lt;&lt;import&gt;&gt;, &lt;&lt;access&gt;&gt;, &lt;&lt;merge&gt;&gt;."
  ]
});
