window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 9,
  title: "Thiết kế lưu trữ & Cơ sở dữ liệu",
  slide: "Slide L09 · Đầy đủ",
  pages: "117 slides",
  shortChapter: 9,
  quizChapter: 9,
  summary: "Chương 9 trình bày bước chuyển từ Thiết kế logic sang Thiết kế kỹ thuật thông qua Thiết kế lưu trữ bền vững (Persistence Design) và Cơ sở dữ liệu: các định dạng lưu trữ (File-based, RDBMS, OODBMS, NoSQL) và 4 câu hỏi cốt lõi; phân biệt Persistent vs Transient state, 3 mức thiết kế CSDL (Conceptual, Logical, Physical), mô hình dữ liệu logic và cardinality; ánh xạ đối tượng – quan hệ (ORM, Impedance Mismatch, ưu/nhược điểm và bẫy N+1); thiết kế Persistence Layer, Repository Pattern (Interface vs Implementation) và luồng Data Access/ORM hoàn chỉnh; mở rộng lên Data Architecture (Operational DB, Data Warehouse, Data Lake, Object Storage, Data Pipeline/Flow, Ownership, Stewardship, Custodian, Governance); cuối cùng đi sâu 5 quy tắc ánh xạ Class Diagram → lược đồ quan hệ (1–1, 1–N, N–N, 3 chiến lược kế thừa) và chuẩn hóa Class Diagram theo 1NF, 2NF, 3NF.",
  sections: [
    {
      heading: "9.1. Từ Thiết kế logic sang Thiết kế kỹ thuật và Lưu trữ bền vững (Slide 1–9)",
      bodyHtml: `<div class="th-note"><b>Mục tiêu bài học (Slide 2):</b>
<ul>
  <li><b>Information → Logical Data Model:</b> Xác định persistent information và xây dựng mô hình dữ liệu logic (entity, attribute, relationship).</li>
  <li><b>Database &amp; Object–Relational Mapping:</b> Thiết kế Database Schema, mapping Class/Object → Table (PK, FK, relationships, normalization).</li>
  <li><b>Persistence &amp; Data Access:</b> Thiết kế Persistence Layer &amp; Repository, mô tả CRUD/query và cách object truy cập DB qua Data Access/ORM.</li>
  <li><b>Data Architecture:</b> Xây dựng Data Architecture View (Data Stores, Data Flow/Pipeline, Data Ownership, Stewardship, Governance).</li>
</ul></div>
<p>Sau thiết kế chi tiết lớp/đối tượng (Chương 8), software object vẫn chỉ tồn tại trong bộ nhớ khi chương trình đang chạy. Để ngày mai người dùng quay lại vẫn thấy lịch hẹn <i>Appointment</i>, ta bước từ <b>Logical Design</b> sang <b>Technical Design</b> — và <b>Persistence</b> là điểm khởi đầu tự nhiên (Slide 3–5).</p>
<div class="th-def"><b>Object Persistence (Lưu trữ bền vững) (Slide 6):</b> Là khả năng lưu trữ trạng thái của một đối tượng vượt quá thời gian tồn tại của tiến trình/ứng dụng tạo ra nó, cho phép truy xuất và sử dụng lại sau này.</div>
<p><b>4 định dạng lưu trữ đối tượng (Slide 7):</b></p>
<ol>
  <li><b>File-based Systems (Hệ thống tệp):</b> Đơn giản nhưng dễ gây dư thừa và dị thường dữ liệu (<i>update anomalies</i>).</li>
  <li><b>Relational Databases (RDBMS):</b> Phổ biến nhất; dữ liệu tổ chức thành các bảng liên kết với nhau (Oracle, SQL Server, MySQL).</li>
  <li><b>Object-Oriented Databases (OODBMS):</b> Hỗ trợ trực tiếp các khái niệm hướng đối tượng như kế thừa.</li>
  <li><b>NoSQL Data Stores:</b> Phù hợp dữ liệu lớn, phân tán nhưng thường chỉ đảm bảo tính nhất quán sau cùng (<i>eventual consistency</i>).</li>
</ol>
<p><b>4 lý do RDBMS vẫn là lựa chọn hàng đầu cho ứng dụng doanh nghiệp (Slide 8):</b> (1) Hỗ trợ toàn diện cho mô hình <b>Client/Server</b>; (2) <b>Economy of scale</b> (kinh tế theo quy mô, tận dụng phần cứng máy chủ mạnh với chi phí thấp hơn); (3) <b>Bảo mật tốt hơn</b> (định nghĩa thủ tục ủy quyền truy cập); (4) <b>Tăng năng suất lập trình viên</b> (không phải tự xây cấu trúc tệp cơ bản).</p>
<div class="th-thm"><b>4 câu hỏi cốt lõi của Persistence Design (Slide 9):</b>
<ol>
  <li><b>WHAT?</b> Thông tin nào cần lưu? → Information Requirements &amp; Persistent Information.</li>
  <li><b>HOW STRUCTURED?</b> Dữ liệu tổ chức thế nào? → Logical Data Model &amp; Database Schema.</li>
  <li><b>HOW ACCESSED?</b> Object truy cập dữ liệu ra sao? → Persistence Layer, Repository &amp; ORM.</li>
  <li><b>HOW PROTECTED?</b> Dữ liệu được bảo vệ và nhất quán thế nào? → Validation, Transaction &amp; Consistency.</li>
</ol></div>`,
      visual: {
        kind: "table",
        headers: ["Khía cạnh", "Logical Design (Chương 8)", "Technical Design (Chương 9)"],
        rows: [
          ["Câu hỏi chính", "Đối tượng nào? Trách nhiệm, thao tác, cộng tác gì?", "Lưu ở đâu? Tồn tại sao? Truy cập và giữ nhất quán ra sao?"],
          ["Ví dụ Appointment", "Có <code>status</code>; <code>AppointmentRepository.save()</code>; Book Appointment thành công", "<code>status</code> lưu ở đâu? Repository kết nối DB thế nào? Tạo Appointment thành công nhưng ghi Schedule lỗi thì sao?"]
        ],
        caption: "So sánh Logical Design và Technical Design (Slide 4)"
      }
    },
    {
      heading: "9.2. Yêu cầu thông tin, Persistent State và Mô hình dữ liệu logic (Slide 10–24)",
      bodyHtml: `<p>Trước khi thiết kế bảng, cần xuất phát từ <b>Information Requirements</b> trong Analysis để trả lời câu hỏi nào cần lưu lâu dài (Slide 11). Cần phân biệt rõ (Slide 12–14):</p>
<ul>
  <li><b>Transient Information / State (tạm thời):</b> Trạng thái chỉ tồn tại trong request/session/UI (vd đang chọn bác sĩ A chưa bấm xác nhận, <code>temporary UI flag</code>, kết quả tính tạm, session data).</li>
  <li><b>Persistent Information / State (bền vững):</b> Phải tồn tại sau khi ứng dụng tắt (vd <code>appointmentId, status, startTime, doctorId, petId</code>). Câu hỏi trực quan để xác định: <i>“Nếu application dừng ngay bây giờ, state nào hệ thống bắt buộc phải nhớ?”</i></li>
</ul>
<p>Cơ sở dữ liệu không phải “nơi chứa class”, mà là biểu diễn bền vững (<i>persistent representation</i>) của state cần duy trì: <code>Object in Memory ↔ Persistent Representation ↔ Database</code>. Quan trọng hơn: <b>không phải Domain Class nào cũng trở thành Database Table</b> (vd <code>AppointmentController</code> là hành vi điều phối ứng dụng nên không thành bảng — Slide 15).</p>
<div class="th-def"><b>3 mức thiết kế Cơ sở dữ liệu (Slide 16–18):</b>
<ol>
  <li><b>Conceptual Model (Mức khái niệm):</b> Mô tả “sự vật” trong miền vấn đề, không phụ thuộc công nghệ.</li>
  <li><b>Logical Data Model (Mức logic):</b> Cầu nối từ nghiệp vụ sang kỹ thuật, độc lập với DBMS cụ thể — xác định bảng, cột, khóa, quan hệ và chuẩn hóa (<i>normalization</i>).</li>
  <li><b>Physical Model (Mức vật lý):</b> Thiết kế trên một DBMS cụ thể — chọn kiểu dữ liệu, chỉ mục (<i>indexing</i>), tối ưu hóa lưu trữ.</li>
</ol></div>
<p><b>3 thành phần của Logical Data Model (Slide 19):</b></p>
<ul>
  <li><b>Entity (Thực thể):</b> Một loại thông tin cần quản lý (vd <i>Doctor, Pet, Appointment</i>) — ánh xạ tới bảng trong CSDL quan hệ.</li>
  <li><b>Attribute (Thuộc tính):</b> Đặc trưng mô tả thực thể.</li>
  <li><b>Relationship (Quan hệ):</b> Cách các thực thể liên kết với nhau.</li>
</ul>
<p><b>Relationship Modeling &amp; Cardinality (Slide 20–21):</b> Trong thiết kế dữ liệu, <i>cardinality</i> tương ứng với <i>multiplicity</i> của Class Diagram và phải được phản ánh nhất quán. Ba loại cardinality cốt lõi: <b>One-to-One (1:1)</b> (vd 1 Doctor – 1 DoctorDetail), <b>One-to-Many (1:N)</b> (vd 1 Category – nhiều Pet; 1 Doctor – nhiều Appointment), <b>Many-to-Many (M:N)</b> (vd Pet – Doctor, cần bảng trung gian <i>junction table</i>).</p>
<p><b>Information Traceability (Slide 22–24):</b> Không tạo bảng tùy tiện chỉ vì “thấy cần”; mỗi bảng phải truy vết được: <code>Business Requirement → Use Case → Information → Data Model</code>.</p>
<div class="th-note"><b>Ghi chú slide:</b> Slide 17 (minh họa Conceptual Model) và Slide 24 (sơ đồ tóm tắt các bước) là slide dạng ảnh nên không có text trích xuất từ PDF.</div>`,
      visual: null
    },
    {
      heading: "9.3. Ánh xạ Đối tượng – Quan hệ cơ bản (Slide 25–35)",
      bodyHtml: `<p>Chuyển từ Logical Data Model sang <b>Database Schema</b> là bước cụ thể hóa để DBMS lưu trữ và chạy được (Slide 26). Lưu ý khác biệt bản chất: <i>Object có behavior, còn Row trong bảng không có behavior</i> (Slide 27).</p>
<div class="th-def"><b>Ánh xạ cấu trúc cơ bản (Structural Mapping) (Slide 28–30):</b>
<ul>
  <li><b>Class → Table</b> (chỉ là quy tắc khởi đầu — trường hợp phức tạp như kế thừa, embedded value, associative table có thể cần nhiều bảng, nên tránh hiểu cứng <i>“1 class luôn bằng 1 table”</i>).</li>
  <li><b>Property / Field → Column</b></li>
  <li><b>Object Instance → Row / Record</b></li>
  <li><b>Object Identity (ID) → Primary Key (PK)</b> — xác định duy nhất từng bản ghi để tìm kiếm, cập nhật, xóa và tham chiếu.</li>
</ul></div>
<p><b>Ánh xạ quan hệ bằng Foreign Key (FK) (Slide 31–35):</b> Foreign Key không chỉ là kỹ thuật SQL mà là cơ chế để CSDL <b>bảo vệ tính toàn vẹn của mối quan hệ</b> (nếu Doctor không tồn tại thì Appointment không được tham chiếu tới Doctor đó).</p>
<ul>
  <li><b>Quan hệ 1–1 (Slide 33):</b> Đặt FK ở một trong hai bảng <b>và bắt buộc ràng buộc <code>UNIQUE</code></b> trên cột FK (ví dụ <code>doctor_id</code> là duy nhất trong bảng lịch cá nhân) để phản ánh đúng ràng buộc 1–1; nếu thiếu <code>UNIQUE</code>, CSDL sẽ cho phép trạng thái 1–N mà domain cấm!</li>
  <li><b>Quan hệ 1–N (Slide 34):</b> Phổ biến nhất. Không lưu danh sách Appointment bên trong dòng Doctor; thay vào đó đặt <b>PK của phía “một” làm FK ở bảng phía “nhiều”</b> (<code>DOCTOR(doctor_id PK)</code> và <code>APPOINTMENT(appointment_id PK, doctor_id FK)</code>).</li>
  <li><b>Quan hệ N–N (Slide 35):</b> CSDL quan hệ không biểu diễn trực tiếp N–N bằng một FK đơn; phải tạo <b>bảng trung gian (associative / junction table)</b> chứa hai FK trỏ về hai bảng gốc (ví dụ <code>Doctor * — * Service</code> → <code>T_DOCTOR_SERVICE(doctor_id, service_id)</code>).</li>
</ul>`,
      visual: null
    },
    {
      heading: "9.4. Chuẩn hóa, Phi chuẩn hóa và Impedance Mismatch với ORM (Slide 36–46)",
      bodyHtml: `<div class="th-def"><b>Chuẩn hóa (Normalization) (Slide 36–39):</b> Là quá trình “dọn dẹp” và sắp xếp cấu trúc dữ liệu (giống như sắp xếp tủ quần áo) để đưa thông tin về đúng thực thể sở hữu nó (vd <code>Doctor phone</code> phải ở <code>T_DOCTOR</code> chứ không nằm trong <code>APPOINTMENT</code>). Mục tiêu:
<ul>
  <li>Loại bỏ dữ liệu trùng lặp (lưu mỗi thông tin ở đúng một nơi).</li>
  <li>Ngăn chặn các bất thường khi thêm, cập nhật hoặc xóa (<i>insert/update/delete anomalies</i>).</li>
  <li>Đảm bảo tính chính xác và nhất quán dữ liệu thông qua các dạng chuẩn <b>1NF, 2NF, 3NF</b> (trình bày chi tiết ở mục 9.8).</li>
</ul></div>
<p><b>Phi chuẩn hóa (Denormalization) (Slide 40):</b> Cố ý thêm dữ liệu dư thừa vào bảng đã chuẩn hóa để tối ưu hóa hiệu năng truy vấn.</p>
<ul>
  <li><b>Khi nào cân nhắc:</b> Các báo cáo tổng hợp từ nhiều bảng chạy rất thường xuyên; các quan hệ 1–1 thường xuyên được truy cập cùng nhau.</li>
  <li><b>Nhược điểm:</b> Tăng độ phức tạp khi cập nhật, tốn dung lượng lưu trữ và tăng nguy cơ gây dị thường dữ liệu.</li>
</ul>
<div class="th-thm"><b>Impedance Mismatch (“Trở kháng không tương thích”) (Slide 41–43):</b> Là sự xung đột về mặt khái niệm và kỹ thuật giữa mô hình hướng đối tượng (OOAD) và CSDL quan hệ (RDBMS). Ba hướng giải quyết phổ biến:
<ol>
  <li><b>ORM (Object–Relational Mapping):</b> Framework như <i>Hibernate</i> (Java), <i>Entity Framework</i> (.NET), <i>SQLAlchemy</i> (Python) tự động hóa chuyển đổi Object ↔ Table.</li>
  <li><b>DTO &amp; Mapper:</b> Tự ánh xạ/dịch thủ công giữa thực thể CSDL và đối tượng logic nghiệp vụ.</li>
  <li><b>NoSQL:</b> Sử dụng giải pháp lưu trữ thay thế phù hợp cấu trúc đối tượng/tài liệu.</li>
</ol></div>
<p><b>Tóm tắt 5 Quy tắc chuyển đổi (Mapping Rules) &amp; Công cụ trợ giúp (Slide 44–45):</b> (1) Ánh xạ Lớp; (2) Ánh xạ Thuộc tính; (3) Ánh xạ Định danh Đối tượng; (4) Ánh xạ Quan hệ (Association); (5) Ánh xạ Kế thừa (Generalization). Các công cụ CASE (như ví dụ trong slide: <i>Rational Rose</i>) có thể sinh mã DDL từ sơ đồ lớp với stereotype <code>&lt;&lt;table&gt;&gt;</code> và tiền tố <code>T_</code> (lưu ý: đây là quy ước công cụ cổ điển; hệ thống hiện đại thường dùng ORM migration và không bắt buộc tiền tố <code>T_</code>).</p>
<div class="th-note"><b>Ghi chú slide:</b> Slide 37, 38 (ví dụ minh họa chuẩn hóa/phi chuẩn) và Slide 42 (minh họa Impedance Mismatch) chủ yếu là hình ảnh nên không có text chi tiết trong PDF trích xuất.</div>`,
      visual: {
        kind: "table",
        headers: ["Ưu điểm của ORM (Slide 46)", "Nhược điểm của ORM (Slide 46)"],
        rows: [
          ["Tăng tốc độ phát triển (giảm code chuyển đổi thủ công)", "Hiệu năng thấp hơn SQL thuần (Raw SQL) do qua lớp trừu tượng"],
          ["Độc lập với hệ quản trị CSDL", "<b>Bẫy truy vấn N+1 (N+1 Query Problem)</b> sinh nhiều SQL thừa làm nghẽn hệ thống"],
          ["Bảo mật tốt hơn (tích hợp sẵn chống <b>SQL Injection</b>)", "Hạn chế với các câu lệnh báo cáo, thống kê phức tạp"],
          ["Quản lý mối quan hệ giữa các đối tượng dễ dàng", "—"]
        ],
        caption: "Đánh giá ưu và nhược điểm khi sử dụng ORM (Slide 46)"
      }
    },
    {
      heading: "9.5. Thiết kế tầng Lưu trữ, Repository Pattern và Data Access (Slide 47–67)",
      bodyHtml: `<p>Sau khi có Database Schema, Persistence Design giải quyết cách trạng thái đối tượng di chuyển giữa bộ nhớ và lưu trữ bền vững trong suốt vòng đời (<b>Persistence Lifecycle</b>) — CRUD không phải toàn bộ Persistence Design (Slide 48–53):</p>
<pre><code>CREATE → PERSIST → LOAD → MODIFY → UPDATE → DELETE</code></pre>
<p>Phân biệt <b>Persistent Object</b> (vd <code>Appointment</code> với <code>status = CONFIRMED</code>) và <b>Transient Object</b> (vd <code>AppointmentScreen</code>, <code>isSelected = true</code>).</p>
<p><b>Tại sao cần Persistence Layer &amp; không được để Service/Domain viết SQL trực tiếp? (Slide 54–57):</b> Nếu business object hoặc Service tự viết SQL và quản lý connection, code sẽ trộn lẫn nghiệp vụ với SQL (kém Separation of Concerns), trùng lặp, coupling cao, khó test và khó đổi database. <b>Persistence Layer</b> đóng vai trò cầu nối trừu tượng hóa tương tác DB, còn <b>Data Access</b> thực hiện các thao tác cốt lõi <b>CRUDQ</b> (Create, Read, Update, Delete, Query) qua SQL, ORM, driver hoặc API.</p>
<div class="th-def"><b>Repository Pattern (Slide 58–62):</b> Là mẫu thiết kế hoạt động như lớp trừu tượng giữa logic nghiệp vụ và kho lưu trữ dữ liệu, khiến ứng dụng làm việc với DB như một tập hợp các đối tượng trong bộ nhớ. Ví dụ:
<pre><code>&lt;&lt;interface&gt;&gt; AppointmentRepository
-------------------------------------------
+ save(a : Appointment)
+ findById(id : UUID)
+ findByDoctorAndTime(...)
+ delete(...)</code></pre>
<p><b>Tách Interface và Implementation (Slide 60–61):</b> Interface biểu diễn <i>capability ứng dụng cần</i>; Implementation quyết định <i>cơ chế kỹ thuật</i> (SQL/ORM/SQL Server/MongoDB). Ba lợi ích lớn: (1) <b>Loose Coupling</b> (đổi DB chỉ cần thay Implementation, Service giữ nguyên); (2) <b>Dễ Unit Test</b> (dùng Mock/Fake/In-memory Repository không cần DB thật); (3) <b>Parallel Development</b> (tầng Service code theo Interface mà không phải chờ tầng DB hoàn tất).</p>
<p><b>Repository ≠ Database (Slide 62–63):</b> Database là nơi lưu trữ vật lý; Repository là software abstraction hướng nghiệp vụ (<i>business-oriented</i>). Thiết kế Repository phải dựa trên <b>nhu cầu của Use Case</b> (vd <code>findConflictingAppointments()</code>), không chỉ sao chép cơ học danh sách bảng.</p></div>
<p><b>Luồng hiện thực hóa kỹ thuật hoàn chỉnh (Slide 64–67):</b></p>
<pre><code>User → API / Controller → Application Service → Domain Object
     → Repository (Interface/Impl) → Data Access / ORM → Database (APPOINTMENT table)</code></pre>
<p>Tóm lại 5 lớp trả lời 5 câu hỏi khác nhau: <i>Persistence</i> (state nào cần sống lâu?), <i>Persistence Layer</i> (đặt trách nhiệm ở đâu trong kiến trúc?), <i>Repository</i> (truy cập qua abstraction nào?), <i>Data Access</i> (đọc/ghi bằng cơ chế nào?), <i>ORM</i> (ánh xạ Object ↔ Relational ra sao?).</p>`,
      visual: null
    },
    {
      heading: "9.6. Kiến trúc dữ liệu: Data Stores, Pipeline, Ownership và Governance (Slide 68–93)",
      bodyHtml: `<p>Trong hệ thống thực tế, dữ liệu hiếm khi nằm gói gọn trong một CSDL duy nhất. <b>Data Architecture</b> mở rộng góc nhìn lên toàn doanh nghiệp — <b>Database Design ≠ Data Architecture</b> (Database chỉ là một data store phục vụ giao dịch thời gian thực — Slide 69–71). Bốn trụ cột của Data Architecture gồm: (1) <b>Data Storage</b>, (2) <b>Data Flow / Pipeline</b>, (3) <b>Data Ownership</b> và (4) <b>Data Governance</b>.</p>
<p><b>Các nhóm Data Store (Slide 72–81):</b> Lựa chọn phụ thuộc loại, khối lượng và cách sử dụng dữ liệu (vd <i>Appointment → Operational DB</i>; <i>Pet Image → Object Storage</i>; <i>Historical Appointment → Data Warehouse</i>). Danh sách đầy đủ các nhóm: Operational Database, Data Warehouse, Data Lake, Data Mart, File / Object Storage, Cache, External Data Source.</p>
<ul>
  <li><b>Operational Database (OLTP / Transactional) (Slide 74):</b> Dữ liệu hiện tại, đọc/ghi CRUD thường xuyên, hướng giao dịch hỗ trợ vận hành hàng ngày.</li>
  <li><b>Data Warehouse (Kho dữ liệu) (Slide 75–76):</b> Dữ liệu có cấu trúc, mang tính lịch sử, tổng hợp phục vụ BI, phân tích và báo cáo dài hạn (vd xu hướng 5 năm). Không thay thế Operational DB. <i>Ưu điểm:</i> tập trung, chất lượng tốt, mở rộng qua tích hợp, tối ưu truy vấn phân tích. <i>Nhược điểm:</i> chi phí và độ phức tạp cao, mất thời gian thiết lập, không lưu dữ liệu thô, cần quy trình <b>ETL</b> (Extract, Transform, Load).</li>
  <li><b>Data Lake (Hồ dữ liệu) (Slide 77–78):</b> Lưu trữ lượng lớn dữ liệu ở định dạng thô tự nhiên (structured, semi-structured, unstructured như images, logs, documents) không đòi hỏi cấu trúc trước khi lưu. <i>Ưu điểm:</i> cực kỳ linh hoạt, chi phí thấp (tận dụng object storage), mở rộng tốt, hỗ trợ ML/AI. <i>Nhược điểm:</i> khó quản lý/truy vấn, nguy cơ thành <b>“Đầm lầy rác dữ liệu” (Data Swamp)</b>, đòi hỏi chuyên gia xử lý dữ liệu thô, hiệu năng truy vấn SQL thấp.</li>
  <li><b>File / Object Storage (Slide 80):</b> Không đưa file nhị phân lớn vào RDBMS. Lưu <b>metadata</b> (<code>image_id, pet_id, file_url, created_at</code>) trong bảng DB, còn file thực lưu trong Object Storage.</li>
</ul>
<p><b>Data Flow &amp; Data Pipeline (Slide 82–86):</b> Di chuyển và biến đổi dữ liệu giữa các store (vd từ Operational DB sang Data Warehouse để làm Dashboard):</p>
<ol>
  <li><b>Source / Ingestion:</b> Nguồn (App, Operational DB, External API, IoT/Device, Files, User Input) được nạp vào pipeline qua <b>Batch ingestion</b> (vd chạy mỗi đêm) hoặc <b>Event-driven</b> (vd khi có sự kiện <i>Appointment Created</i>).</li>
  <li><b>Data Processing / Transformation:</b> Làm sạch (<i>clean</i>), kiểm tra (<i>validate</i>), biến đổi (<i>transform</i>), kết hợp (<i>join</i>), tổng hợp (<i>aggregate</i>) — vd gom <code>appointment_id, doctor_id, start_time</code> thành <code>Month, Doctor, Appointment_Count</code>.</li>
  <li><b>Data Consumer:</b> Nơi tạo giá trị từ dữ liệu — Application, Dashboard, BI, Data Science, External Service, Users.</li>
</ol>
<div class="th-thm"><b>Data Ownership, Stewardship, Custodian và Governance (Slide 87–91):</b> Khi nhiều hệ thống cùng dùng chung thực thể (vd <i>Doctor</i>), cần phân định rành mạch trách nhiệm để tránh mỗi nơi một giá trị khác nhau (không gom tất cả cho DBA!):
<ul>
  <li><b>Data Owner (Chủ sở hữu dữ liệu — <i>Accountability</i>):</b> Người/đơn vị (vd <i>Clinical Management</i>) chịu trách nhiệm về ý nghĩa, quy tắc nghiệp vụ, chính sách truy cập, kỳ vọng chất lượng và quyền sửa đổi.</li>
  <li><b>Data Steward (Quản trị dữ liệu — <i>Operational management</i>):</b> Theo dõi và duy trì dữ liệu hàng ngày: Data Definition, Data Quality, Metadata, Data Rules, Issue Resolution.</li>
  <li><b>Data Custodian (Người lưu giữ/vận hành kỹ thuật):</b> Vận hành, bảo vệ dữ liệu, storage, backup, quyền truy cập kỹ thuật.</li>
  <li><b>Data Consumer (Người tiêu thụ):</b> Sử dụng dữ liệu để thực hiện công việc.</li>
  <li><b>Data Governance (Quản trị tổng thể dữ liệu):</b> Bộ quy tắc gồm <code>policies + standards + roles + controls</code> (vd Customer ID duy nhất, định nghĩa thống nhất, phân quyền truy cập, thời gian lưu trữ).</li>
</ul></div>
<div class="th-note"><b>Ghi chú slide:</b> Slide 79 (bảng so sánh), Slide 83 (sơ đồ data pipeline/flow) và Slide 93 chỉ chứa hình ảnh minh họa. Slide 92 là slide tổng kết 4 phần chính; các Slide 94–117 tiếp theo đi sâu thực hành 5 quy tắc ánh xạ và chuẩn hóa Class Diagram.</div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Operational DB", "Data Warehouse", "Data Lake"],
        rows: [
          ["Mục đích chính", "Vận hành giao dịch hàng ngày", "Báo cáo, BI, phân tích lịch sử", "Lưu thô, ML/AI, phân tích dự báo"],
          ["Loại dữ liệu", "Có cấu trúc, dữ liệu hiện tại", "Có cấu trúc, đã tổng hợp (qua ETL)", "Thô: structured, semi &amp; unstructured"],
          ["Thao tác đặc trưng", "CRUD thường xuyên", "Đọc/truy vấn tổng hợp tối ưu", "Ghi rẻ, linh hoạt; truy vấn SQL thấp"],
          ["Rủi ro / Hạn chế", "Không tối ưu phân tích 5 năm", "Chi phí cao, phức tạp thiết lập", "Nguy cơ Data Swamp, khó quản trị"]
        ],
        caption: "So sánh nhanh 3 loại Data Store trọng tâm (Slide 74–78)"
      }
    },
    {
      heading: "9.7. Chi tiết 5 quy tắc ánh xạ Class Diagram sang lược đồ quan hệ (Slide 94–105)",
      bodyHtml: `<p>Phần này chi tiết hóa 5 quy tắc chuyển đổi từ Class Diagram sang lược đồ CSDL quan hệ (Slide 94–105):</p>
<ol>
  <li><b>Quy tắc 1 — Class → Table (Slide 94):</b> Mỗi lớp cụ thể (<i>concrete class</i>) được ánh xạ thành một bảng (vd <code>CUSTOMER</code>).</li>
  <li><b>Quy tắc 2 — Attribute → Column (Slide 95):</b> Thuộc tính đơn trị (<i>single-valued</i>) trở thành một cột (vd <code>customerName</code>). Với <b>thuộc tính đa trị (<i>multivalued</i>)</b> như nhiều số điện thoại hoặc email, phải <b>tạo một bảng mới</b> chứa khóa ngoại trỏ về khóa chính của bảng gốc; mỗi hàng lưu một giá trị.</li>
  <li><b>Quy tắc 3 — Object Identity → Primary Key (Slide 96):</b> Ba loại khóa chính:
    <ul>
      <li><b>Khóa tự nhiên (Natural Key):</b> Lấy từ thuộc tính vốn có mang tính duy nhất trong dữ liệu thực.</li>
      <li><b>Khóa thay thế (Surrogate Key):</b> Khóa nhân tạo (số tự tăng hoặc GUID/UUID) được thêm vào.</li>
      <li><b>Khóa chính tổng hợp (Composite Key):</b> Tổ hợp nhiều cột kết hợp xác định duy nhất một hàng.</li>
    </ul>
  </li>
  <li><b>Quy tắc 4 — Association → Foreign Key (Slide 97–102):</b>
    <ul>
      <li><b>1–1 (Slide 98):</b> Ví dụ <code>Person – Passport</code>: tạo 2 bảng, đặt FK ở một trong hai bảng (<i>nhắc lại từ Slide 33:</i> nhớ thêm ràng buộc <code>UNIQUE</code> lên cột FK để bảo đảm đúng tính 1–1).</li>
      <li><b>1–N (Slide 99–100):</b> Ví dụ <code>Customer 1..1 — 0..* Order</code>: đặt <code>CustomerID</code> (FK) vào bảng <code>ORDER</code>.</li>
      <li><b>N–N (Slide 101–102):</b> Tạo bảng liên kết trung gian (<i>junction table</i>): <code>StudentCourse(StudentID FK, CourseID FK)</code>; hoặc khi có thuộc tính của quan hệ: <code>ORDER_ITEM(OrderID FK, ProductID FK, Quantity, ...)</code>.</li>
    </ul>
  </li>
  <li><b>Quy tắc 5 — Ánh xạ Kế thừa (Generalization / Inheritance) (Slide 103–105):</b> Vì RDBMS không hỗ trợ kế thừa tự nhiên, ta “giả lập” bằng <b>3 chiến lược phổ biến</b> (trình bày ở bảng dưới).</li>
</ol>
<div class="th-note"><b>Ghi chú errata slide:</b>
<ul>
  <li>Slide 98 có lỗi gõ “Tạo ai bảng” (đúng là “hai bảng”) và chưa nhắc lại ràng buộc <code>UNIQUE</code> trên FK cho quan hệ 1–1 (đã nêu ở Slide 33).</li>
  <li>Slide 103 gọi chiến lược thứ ba là <i>“Table per Type – Class”</i>, còn Slide 105 gọi là <i>“Table-per-subclass”</i> — đây là <b>cùng một chiến lược</b> (mỗi lớp cha và mỗi lớp con có bảng riêng). Slide 104 là hình minh họa dạng ảnh.</li>
</ul></div>`,
      visual: {
        kind: "table",
        headers: ["Chiến lược kế thừa (Slide 103, 105)", "Cấu trúc bảng", "Ghi chú thực tế (phân tích bổ sung)"],
        rows: [
          ["<b>Table per Hierarchy</b> (Single Table)", "1 bảng duy nhất cho toàn bộ phân cấp, gồm hợp tất cả cột của lớp cha và lớp con", "Truy vấn nhanh (không JOIN), nhưng nhiều cột NULL và khó ràng buộc NOT NULL cho cột riêng của lớp con"],
          ["<b>Table per Subclass / Type</b> (Class Table)", "Mỗi lớp (cả lớp cha lẫn lớp con) có một bảng riêng", "Chuẩn hóa tốt, ít NULL, nhưng phải JOIN nhiều bảng khi đọc đối tượng lớp con"],
          ["<b>Table per Concrete Class</b>", "Chỉ tạo bảng cho các lớp cụ thể, bỏ qua lớp trừu tượng (lặp lại cột cha ở từng bảng con)", "Không cần JOIN khi đọc 1 lớp con, nhưng khó truy vấn đa hình trên lớp cha và dễ trùng cấu trúc"]
        ],
        caption: "Ba chiến lược ánh xạ kế thừa (Inheritance) sang RDBMS"
      }
    },
    {
      heading: "9.8. Chuẩn hóa Sơ đồ Lớp (1NF, 2NF, 3NF) trong OOAD (Slide 106–117)",
      bodyHtml: `<p>Thay vì chỉ coi chuẩn hóa là bước xử lý sau khi tạo bảng DB, trong OOAD có thể áp dụng <b>1NF, 2NF, 3NF ngay trên Class Diagram</b> như một công cụ “Kiểm tra sức khỏe” để tăng <i>high cohesion</i>, giảm <i>low coupling</i> và loại bỏ dị thường (Slide 106).</p>
<div class="th-def"><b>1NF — Dạng chuẩn thứ nhất (Slide 107–111):</b>
<ul>
  <li><b>Quy tắc:</b> Lớp không được chứa thuộc tính đa trị hoặc các nhóm thuộc tính lặp lại (<i>repeating groups</i>).</li>
  <li><b>Dấu hiệu vi phạm:</b> Lớp <code>Order</code> có <code>productID_1, productName_1, quantity_1, productID_2, productName_2, quantity_2</code> → giới hạn số sản phẩm, lãng phí không gian, khó truy vấn “có bao nhiêu đơn chứa sản phẩm X?”.</li>
  <li><b>Giải pháp:</b> Tách lớp mới <code>Product(productID, productName)</code>, nhận diện quan hệ <code>Order * — * Product</code> và tạo lớp kết hợp (<i>association class</i>) <code>OrderItem</code> (hoặc <code>OrderLine</code>) chứa <code>quantity, price</code>. Tương tự trong bài toán thư viện (Slide 111): tách lớp <code>Sách</code> khỏi <code>Loan</code> qua <code>LoanItem / LoanLine</code>.</li>
</ul></div>
<div class="th-def"><b>2NF — Dạng chuẩn thứ hai (Slide 112–115):</b>
<ul>
  <li><b>Quy tắc:</b> Đạt 1NF và <b>mọi thuộc tính không phải định danh phải phụ thuộc hoàn toàn vào toàn bộ khóa chính phức hợp</b> (không phụ thuộc một phần).</li>
  <li><b>Ví dụ vi phạm:</b> Lớp kết hợp <code>OrderItem</code> có khóa chính <code>(orderID, productID)</code> nhưng chứa thêm <code>productName</code>. Trong khi <code>quantity</code> phụ thuộc cả hai khóa, <code>productName</code> chỉ phụ thuộc <code>productID</code> → <b>vi phạm 2NF</b>.</li>
  <li><b>Giải pháp:</b> Chuyển <code>productName</code> về đúng lớp <code>Product</code>. Kết quả: tên sản phẩm lưu đúng một nơi, tránh dị thường cập nhật và tăng tính gắn kết cho cả hai lớp.</li>
</ul></div>
<div class="th-def"><b>3NF — Dạng chuẩn thứ ba (Slide 116–117):</b>
<ul>
  <li><b>Quy tắc:</b> Đạt 2NF và <b>không có thuộc tính không phải định danh nào phụ thuộc bắc cầu vào định danh</b> (các thuộc tính không khóa không phụ thuộc lẫn nhau).</li>
  <li><b>Ví dụ vi phạm:</b> Lớp <code>Order</code> có <code>orderID (PK), orderDate, customerID, customerName</code>. Vì <code>orderID → customerID → customerName</code> (phụ thuộc bắc cầu) → <b>vi phạm 3NF</b>.</li>
  <li><b>Giải pháp:</b> Tách <code>customerName</code> về lớp <code>Customer</code>, vì nó mô tả <i>Customer</i> chứ không mô tả <i>Order</i>.</li>
</ul></div>
<div class="th-note"><b>Ghi chú errata Slide 113–114:</b> Hình/danh sách thuộc tính <code>OrderItem</code> ở Slide 114 liệt kê thêm cả <code>price</code> và <code>totalPrice</code>. Cần phân tích rõ khi làm bài thi: <code>totalPrice</code> là thuộc tính suy dẫn (<code>quantity × price</code>) nên thường không nên lưu dư trừ khi tối ưu phi chuẩn hóa; còn <code>price</code> chỉ hợp lệ nằm ở <code>OrderItem</code> khi nó biểu diễn <b>đơn giá chốt tại thời điểm đặt hàng</b> (<i>unit price snapshot</i>) để không bị thay đổi khi giá gốc của <code>Product</code> cập nhật sau này.</div>`,
      visual: {
        kind: "table",
        headers: ["Dạng chuẩn", "Điều kiện cốt lõi", "Tín hiệu vi phạm điển hình trên Class Diagram", "Hành động tái cấu trúc"],
        rows: [
          ["<b>1NF</b>", "Không có thuộc tính đa trị / nhóm lặp", "<code>productID_1, productName_1, productID_2...</code> trong <code>Order</code>", "Tách lớp mới (<code>Product</code>) + lớp kết hợp (<code>OrderItem</code>)"],
          ["<b>2NF</b>", "1NF + không phụ thuộc bộ phận vào khóa phức hợp", "<code>productName</code> trong <code>OrderItem(orderID, productID)</code>", "Di chuyển thuộc tính về đúng lớp sở hữu (<code>Product</code>)"],
          ["<b>3NF</b>", "2NF + không phụ thuộc bắc cầu giữa thuộc tính không khóa", "<code>customerName</code> nằm trong <code>Order</code> (qua <code>customerID</code>)", "Chuyển về lớp mà thuộc tính thực sự mô tả (<code>Customer</code>)"]
        ],
        caption: "Tóm tắt chuẩn hóa 1NF, 2NF, 3NF áp dụng cho Class Diagram (Slide 106–117)"
      }
    }
  ],
  examTraps: [
    "Biến mọi <b>Domain Class</b> (như <code>AppointmentController</code>) hoặc mọi trạng thái UI tạm thời (<i>transient state</i>) thành bảng trong database.",
    "Nhầm lẫn quy tắc ánh xạ <b>1–N</b>: đặt FK ở phía “một” thay vì đặt PK của phía “một” làm FK ở bảng phía “nhiều”.",
    "Quên ràng buộc <code>UNIQUE</code> trên cột FK khi ánh xạ quan hệ <b>1–1</b>, khiến schema thực tế cho phép quan hệ 1–N sai quy tắc nghiệp vụ.",
    "Cố biểu diễn quan hệ <b>N–N</b> bằng một FK đơn thay vì tạo bảng trung gian (<i>associative / junction table</i>).",
    "Hiểu sai <b>ORM</b> luôn nhanh hơn SQL thuần — ORM có chi phí trừu tượng hóa, dễ dính <b>bẫy truy vấn N+1</b> và kém thuận tiện cho truy vấn báo cáo phức tạp (dù giúp chống SQL Injection và tăng tốc phát triển).",
    "Đồng nhất <b>Repository = Database</b> hoặc cho phép Domain/Service tự viết SQL trực tiếp (vi phạm Separation of Concerns, khó Unit Test bằng mock/fake).",
    "Nhầm lẫn <b>Data Warehouse</b> (có cấu trúc, qua ETL, phục vụ BI) với <b>Data Lake</b> (dữ liệu thô đa định dạng, phục vụ ML/AI nhưng dễ thành <i>Data Swamp</i>), hoặc lưu file nhị phân lớn thẳng vào RDBMS thay vì Object Storage + metadata.",
    "Gộp tất cả trách nhiệm dữ liệu cho DBA — phải phân biệt <b>Data Owner</b> (accountability/chính sách), <b>Data Steward</b> (quản trị chất lượng hàng ngày), <b>Data Custodian</b> (vận hành kỹ thuật/backup) và <b>Data Consumer</b>.",
    "Lẫn lộn tên chiến lược kế thừa <b>Table per Subclass</b> (Slide 105) và <b>Table per Type – Class</b> (Slide 103) — hai tên chỉ cùng một cách (mỗi lớp một bảng riêng).",
    "Phân biệt sai <b>2NF</b> (phụ thuộc <i>một phần</i> vào khóa chính <i>phức hợp</i>) và <b>3NF</b> (phụ thuộc <i>bắc cầu</i> giữa các thuộc tính không khóa); đồng thời nhớ ngoại lệ thực tế của đơn giá lịch sử (<code>unitPrice</code>) trong <code>OrderItem</code>."
  ]
});
