window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 8,
  title: "Thiết kế chi tiết lớp & phương thức",
  slide: "Slide L08 · Đầy đủ",
  pages: "79 slides",
  shortChapter: 8,
  quizChapter: 8,
  summary: "Chương 8 trình bày thiết kế chi tiết từ mức tương tác đối tượng đến đặc tả lớp và phương thức: Interaction Design và Use Case Realization (kỹ thuật phân loại BCE, Responsibility-Driven Design, 9 mẫu GRASP — đi sâu Information Expert &amp; Controller, thông điệp và Sequence Diagram với alt/opt/loop/break, 6 tiêu chí rà soát tương tác); Detailed Class/Object Design (từ Conceptual sang Design Class, thuộc tính là state hỗ trợ hành vi, chữ ký thao tác, visibility và encapsulation, quan hệ/multiplicity/navigability, Dependency vs Association, Interface như contract, Repository/API, validation 3 tầng và Transaction Boundary); cuối cùng là Method Specification (10 thành phần và 4 nhóm biểu mẫu), Design by Contract (preconditions, postconditions, invariants), Processing Logic (visual &amp; textual/formal kể cả OCL), quy trình Design Review và các nguyên lý SOLID, DRY, KISS, YAGNI.",
  sections: [
    {
      heading: "8.1. Thiết kế tương tác và hiện thực hóa Use Case (Slide 1–7)",
      bodyHtml: `<div class="th-note"><b>Mục tiêu bài học (Slide 2):</b>
<ul>
  <li>Thực hiện <b>Interaction &amp; Use Case Realization</b> để chuyển từ kết quả Phân tích và Kiến trúc sang Thiết kế.</li>
  <li>Xác định các đối tượng thiết kế, trách nhiệm, sự cộng tác và chuyển chuỗi <code>Responsibility → Message → Operation</code>.</li>
  <li>Thiết kế chi tiết lớp/đối tượng (<b>Detailed Class/Object Design</b>): thuộc tính, thao tác, khả năng hiển thị (visibility), mối quan hệ và multiplicity.</li>
  <li>Xây dựng <b>Method Specification</b> với tham số, kiểu trả về, điều kiện tiên quyết, điều kiện sau, ngoại lệ và ràng buộc cần thiết.</li>
</ul></div>
<p><b>Tại sao cần Interaction &amp; Use Case Realization? (Slide 3–4):</b> Kiến trúc (Chương 7) chỉ cho biết capability nằm ở đâu trong cấu trúc lớn (subsystem, layer...). Khi người dùng thực hiện hành động, ta cần trả lời: <i>“Các phần phối hợp thế nào? Object nào gọi object nào?”</i></p>
<div class="th-def"><b>Interaction Design &amp; Use Case Realization (Slide 3–5):</b>
<ul>
  <li><b>Interaction Design:</b> Là hoạt động thiết kế cách các design objects/components cộng tác để hiện thực một Use Case (<code>Yêu cầu/Hành vi → Hợp tác đối tượng</code>). Nó <b>không tạo ra behavior mới</b>, không thiết kế lại Use Case và cũng chưa đi sâu vào thuật toán từng method — chỉ là bước làm mịn từ <i>system behavior</i> sang <i>object behavior</i>.</li>
  <li><b>Use Case Realization:</b> Biến một Use Case đã phân tích thành sự cộng tác có tổ chức giữa các design objects, nằm đúng trong ngữ cảnh kiến trúc đã chọn.</li>
</ul></div>
<p><b>Từ Scenario đến Interaction (Slide 7):</b> Scenario trong Analysis chỉ mô tả trình tự sự kiện (ví dụ: <code>Check Availability → Create Appointment → Confirm Booking</code>), chưa nói object nào làm gì. Khi thiết kế tương tác, phải đặt 6 câu hỏi:</p>
<ol>
  <li>Ai nhận request?</li>
  <li>Ai chịu trách nhiệm?</li>
  <li>Object nào cung cấp thông tin (information)?</li>
  <li>Object nào gọi object nào?</li>
  <li>Thông tin nào được truyền đi?</li>
  <li>Thứ tự tương tác là gì?</li>
</ol>
<p>Từ đó phát hiện các đối tượng tham gia (ví dụ phòng khám thú y): <i>PetOwner, AppointmentUI, AppointmentController, Doctor, Schedule, Appointment</i>.</p>`,
      visual: {
        kind: "table",
        headers: ["Đầu vào (từ Analysis / Architecture)", "Vai trò trong Interaction Design"],
        rows: [
          ["Use Case", "Biết mục tiêu cần hiện thực hóa (realize)"],
          ["Scenario", "Biết luồng sự kiện cần hiện thực hóa"],
          ["Domain Model", "Phát hiện các domain objects ban đầu"],
          ["Business Rules", "Xác định hành vi và ràng buộc (vd: không đặt slot unavailable)"],
          ["Behavioral Model", "Biết sự kiện và phản hồi cần hỗ trợ"],
          ["Architecture", "Biết ngữ cảnh layer / component / service"]
        ],
        caption: "Các đầu vào của Interaction Design (Slide 5–6)"
      }
    },
    {
      heading: "8.2. Phân loại BCE, RDD và nguyên tắc GRASP (Slide 8–18)",
      bodyHtml: `<p>Không phải mọi class trong Domain Model đều tự động xuất hiện trong một Interaction. Kỹ thuật khám phá đối tượng (<i>object discovery</i>) phổ biến là phân loại <b>BCE</b> dựa theo đúng vai trò tham gia (Slide 8):</p>
<ul>
  <li><b>Boundary Classes (Lớp biên / giao diện) (Slide 9):</b> Xử lý tương tác giữa hệ thống và tác nhân bên ngoài (người dùng hoặc API ngoài). Thu thập đầu vào và hiển thị đầu ra nhưng <b>không chứa logic nghiệp vụ</b>. Ví dụ: <code>AppointmentForm / AppointmentUI</code>, <code>MedicalRecordView</code>, <code>BillingGateway</code> (giao tiếp cổng thanh toán thẻ tín dụng ngoài), <code>OwnerPortal</code>.</li>
  <li><b>Control Classes (Lớp điều khiển) (Slide 10):</b> Đóng vai trò điều phối và dàn xếp, lưu giữ logic điều phối ứng dụng cụ thể và xử lý lệnh từ lớp biên bằng cách gọi lớp thực thể; thường tương ứng chặt chẽ với các Use Cases. Ví dụ: <code>AppointmentScheduler</code>, <code>MedicalRecordController</code>, <code>InvoiceGenerator</code>.</li>
  <li><b>Entity Classes (Lớp thực thể / dữ liệu nghiệp vụ) (Slide 11):</b> Đại diện các đối tượng nghiệp vụ cốt lõi và thông tin bền vững, chứa dữ liệu cấu trúc và quy tắc độc lập với ứng dụng. Ví dụ: <code>Pet</code> (<i>petID, name, species, breed, dateOfBirth</i>), <code>Veterinarian</code> (<i>vetID, name, specialty, shiftSchedule</i>), <code>Appointment</code> (<i>appointmentTime, status, tham chiếu Pet/Owner/Veterinarian</i>), <code>Invoice</code> (<i>invoiceID, các khoản mục, totalAmount, trạng thái thanh toán</i>).</li>
</ul>
<p>Áp dụng BCE cho Use Case <i>Customer books appointment</i> (Slide 12): <code>&lt;&lt;boundary&gt;&gt; AppointmentUI</code>, <code>&lt;&lt;control&gt;&gt; AppointmentController</code>, <code>&lt;&lt;entity&gt;&gt; DoctorSchedule</code> và <code>Appointment</code>. Sau đó, các <i>Domain Objects</i> được tinh chỉnh thành <i>Design Objects</i> (Slide 13): ví dụ <code>Schedule</code> → <code>DoctorSchedule</code> (giao trách nhiệm <code>checkAvailability()</code>), bổ sung <code>AppointmentController</code> và <code>AppointmentRepository</code>.</p>
<div class="th-def"><b>Responsibility-Driven Design — RDD (Slide 14):</b> Được Rebecca Wirfs-Brock và Brian Wilkerson đề xuất (slide ghi “1980”; bài báo kinh điển OOPSLA thực chất xuất bản năm <b>1989</b>, thập niên 1980). RDD chuyển trọng tâm khỏi cấu trúc dữ liệu/thuật toán sang <i>những gì một đối tượng thực hiện và cách nó tương tác</i>. Thay vì tư duy thủ tục (“gọi hàm nào trước?”), hãy hỏi: <b>“Ai chịu trách nhiệm này?”</b>. Ví dụ để kiểm tra bác sĩ có rảnh không, <code>DoctorSchedule</code> có thông tin cần thiết nhất nên nhận trách nhiệm <code>checkAvailability()</code>.</div>
<div class="th-thm"><b>Hệ thống 9 mẫu nguyên tắc GRASP (General Responsibility Assignment Software Patterns) (Slide 15):</b>
<ol>
  <li><b>Nhóm cơ bản (phổ biến nhất):</b> <i>Information Expert</i> (Chuyên gia thông tin), <i>Creator</i> (Lớp khởi tạo), <i>Controller</i> (Lớp điều khiển).</li>
  <li><b>Nhóm cấu trúc (tăng linh hoạt):</b> <i>Low Coupling</i> (Liên kết lỏng), <i>High Cohesion</i> (Gắn kết cao).</li>
  <li><b>Nhóm nâng cao (bài toán phức tạp):</b> <i>Polymorphism</i> (Đa hình qua interface/abstract class), <i>Pure Fabrication</i> (Lớp nhân tạo không có trong thực tế domain), <i>Indirection</i> (Lớp trung gian tránh phụ thuộc trực tiếp), <i>Protected Variations</i> (Bảo vệ trước sự biến đổi).</li>
</ol></div>
<p><b>Hai mẫu GRASP được minh họa sâu trong slide (Slide 16–17):</b></p>
<ul>
  <li><b>Information Expert:</b> Giao trách nhiệm cho đối tượng có thông tin cần thiết để thực hiện nó. Vì <code>DoctorSchedule</code> biết giờ làm việc, các cuộc hẹn hiện có và slot trống nên <code>AppointmentController</code> gọi <code>checkAvailability()</code> tới <code>DoctorSchedule</code>.</li>
  <li><b>Controller:</b> Lớp đầu tiên nhận system event từ tầng UI và điều phối công việc xuống bên dưới (<code>PetOwner → AppointmentUI → AppointmentController</code>). Nhiệm vụ: nhận system event, điều phối Use Case, gọi collaborators — <b>không ôm toàn bộ business logic</b>.</li>
</ul>
<p><b>Từ Responsibility → Collaboration (Slide 18):</b> Một trách nhiệm đơn lẻ thường không hoàn thành được cả Use Case; cần chuỗi trách nhiệm hợp tác: <code>AppointmentController</code> (điều phối đặt lịch) → <code>DoctorSchedule</code> (kiểm tra lịch trống) → <code>Appointment</code> (biểu diễn/xác nhận lịch hẹn).</p>`,
      visual: null
    },
    {
      heading: "8.3. Thông điệp, Sequence Diagram và rà soát tương tác (Slide 19–23)",
      bodyHtml: `<p>Sự cộng tác (<i>collaboration</i>) giữa các đối tượng được thực hiện thông qua việc truyền thông điệp (<i>message passing</i>) theo chuỗi chuyển đổi cốt lõi (Slide 19):</p>
<pre><code>Responsibility → Message → Operation</code></pre>
<p><b>Sequence Diagram (Slide 20):</b> Biểu diễn sự tương tác theo trình tự thời gian (ai giao tiếp với ai, theo thứ tự nào). Ví dụ luồng cơ bản cho <i>Book Appointment</i>:</p>
<pre><code>PetOwner --bookAppointment()--&gt; AppointmentUI
  --bookAppointment()--&gt; AppointmentController
  --checkAvailability()--&gt; DoctorSchedule
  --create()--&gt; Appointment
  --save()--&gt; Repository</code></pre>
<p><i>(Lưu ý: sơ đồ tuyến tính trên Slide 20 là dạng rút gọn trình tự bước; trong thiết kế Sequence Diagram đầy đủ, <code>AppointmentController</code> / <code>AppointmentService</code> là bên điều phối gọi lần lượt <code>checkAvailability()</code> tới <code>DoctorSchedule</code>, <code>create()</code> tới <code>Appointment</code> và <code>save()</code> tới <code>AppointmentRepository</code> để giữ đúng ranh giới tầng ở mục 8.5.)</i></p>
<p><b>Biểu diễn luồng thay thế và ngoại lệ (Slide 21):</b> Không chỉ vẽ <i>happy path</i>; mọi alternative flow, business rule và exception từ Analysis đều phải được hiện thực hóa bằng <b>UML Combined Fragments</b>:</p>
<ul>
  <li><code>alt</code> — rẽ nhánh thay thế (ví dụ: <code>[available] → create() → confirm()</code>; ngược lại <code>[unavailable] → reject()</code>).</li>
  <li><code>opt</code> — tùy chọn (thực hiện nếu điều kiện đúng).</li>
  <li><code>loop</code> — lặp lại.</li>
  <li><code>break</code> — ngắt/kết thúc luồng hiện tại.</li>
</ul>
<div class="th-thm"><b>6 tiêu chí rà soát tương tác (Interaction Review &amp; Refinement) (Slide 22–23):</b>
<ol>
  <li><b>Traceability:</b> Mỗi tương tác có truy vết được về Scenario / Business Rule không?</li>
  <li><b>Responsibility:</b> Các đối tượng có đang làm đúng trách nhiệm (Controller tốt hay xấu)?</li>
  <li><b>Cohesion:</b> Có đối tượng nào ôm quá nhiều trách nhiệm không?</li>
  <li><b>Coupling:</b> Có đối tượng nào có quá nhiều dependency không?</li>
  <li><b>Architecture:</b> Luồng tương tác có đi đúng ranh giới layer / component / service không?</li>
  <li><b>Behavior:</b> Có bị thiếu luồng thay thế hoặc ngoại lệ nào không?</li>
</ol>
<p><b>Tổng kết chuỗi Use Case Realization:</b> <code>Use Case → Scenario → Objects → Responsibilities → Collaborations → Messages → Operation</code>.</p></div>`,
      visual: null
    },
    {
      heading: "8.4. Thiết kế chi tiết lớp: Thuộc tính, Thao tác và Visibility (Slide 24–38)",
      bodyHtml: `<p><b>Tại sao cần Detailed Class/Object Design? (Slide 24–26):</b> Tránh lỗi phổ biến nghĩ rằng <i>“đến bước Detailed Design mới bắt đầu thiết kế class”</i>. Thực tế, class đã xuất hiện từ Domain Model, object được xác định trong Interaction, và operation được phát hiện từ message. Detailed Design <b>tổng hợp toàn bộ các kết quả trước đó</b> (Use Case, Scenario, Domain Model, Business Rules, Behavioral Model, Interaction, Use Case Realization) để hoàn thiện cấu trúc chi tiết mà developer cần lập trình.</p>
<p><b>Conceptual Class → Design Class (Slide 27–30):</b> Conceptual Model mô tả thế giới bài toán; Design Model mô tả cấu trúc phần mềm giải pháp (ví dụ <code>Schedule</code> → <code>DoctorSchedule</code> có <code>checkAvailability()</code>; phần lưu trữ tách thành <code>AppointmentRepository</code>). Một <b>Design Class</b> gồm 3 ngăn:</p>
<ol>
  <li><b>Tên lớp (Class Name)</b> — ví dụ <code>Appointment</code></li>
  <li><b>Thuộc tính (Attributes / Fields)</b> — biểu diễn state (ví dụ <code>- appointmentId : UUID</code>, <code>- startTime : DateTime</code>, <code>- status : AppointmentStatus</code>)</li>
  <li><b>Hành vi / Phương thức (Operations / Methods)</b> — ví dụ <code>+ confirm() : void</code>, <code>+ cancel() : void</code>, <code>+ isActive() : boolean</code></li>
</ol>
<div class="th-note"><b>Ghi chú slide:</b> Slide 28 (“Domain model → Design Model”) chỉ chứa hình ảnh minh họa nên không có text trích xuất từ PDF.</div>
<p><b>Thiết kế Attributes (Slide 31–32):</b> Tránh tư duy sai lầm <i>“Database có cột nào thì Class có attribute đó”</i>. Trong OOD, hãy hỏi ngược lại: <i>“Object cần state nào để thực hiện trách nhiệm của mình?”</i> (ví dụ <code>Appointment</code> cần <code>status</code> vì <code>confirm()</code> và <code>cancel()</code> phụ thuộc vào nó). Sáu câu hỏi kiểm tra mỗi attribute: Có thực sự cần? Kiểu dữ liệu? Có thể null không? Ai sở hữu thông tin? Có ràng buộc gì? Có phục vụ behavior không?</p>
<p><b>Operations, Parameters, Return Types và Signature (Slide 33–35):</b> Từ thông điệp trong Interaction (ví dụ <code>checkAvailability()</code>), Detailed Design phải chuẩn hóa thành chữ ký thao tác chính xác (<b>Operation Signature</b>):</p>
<pre><code>+ checkAvailability(
      doctorId  : UUID,
      startTime : DateTime,
      duration  : int
  ) : Boolean</code></pre>
<p>Bốn thành phần cốt lõi của chữ ký thao tác: <b>Tên thao tác</b>, <b>Danh sách tham số</b> (tên và kiểu chính xác), <b>Kiểu trả về</b> (hoặc <code>void</code>) và <b>Khả năng hiển thị (Visibility)</b>.</p>
<div class="th-def"><b>Visibility và bảo vệ đóng gói (Encapsulation) (Slide 36–38):</b>
<p>Nếu mọi attribute đều <code>public</code>, bất kỳ object nào cũng có thể sửa trực tiếp <code>appointment.status = CONFIRMED</code>, làm khó bảo vệ business rule. Do đó Visibility là một phần thiết yếu của thiết kế đóng gói:</p>
<ul>
  <li><code>+</code> <b>public:</b> Truy cập được từ mọi lớp/gói khác (<i>lưu ý:</i> slide 37 ghi “ngoài hệ thống”, thực chất trong UML/OOP là không giới hạn phạm vi lớp/gói trong chương trình, không tự động đồng nghĩa expose ra ngoài mạng).</li>
  <li><code>-</code> <b>private:</b> Chỉ truy cập bên trong chính lớp đó.</li>
  <li><code>#</code> <b>protected:</b> Truy cập bên trong lớp đó và các lớp con kế thừa từ nó.</li>
  <li><code>~</code> <b>package:</b> Chỉ hiển thị với các lớp trong cùng một gói (package).</li>
</ul>
<p><b>Nguyên tắc Responsibility – Encapsulation:</b> Hành vi nên nằm gần state mà nó quản lý. Thay vì để Controller sửa thẳng <code>appointment.status = CONFIRMED</code>, hãy để Controller gọi <code>appointment.confirm()</code> để chính <code>Appointment</code> tự <i>validate → change status</i>.</p></div>`,
      visual: null
    },
    {
      heading: "8.5. Quan hệ lớp, Interface, Validation và Transaction Boundary (Slide 39–49)",
      bodyHtml: `<p><b>Relationships &amp; Multiplicity (Slide 39–41):</b> Phải chuyển sự cộng tác động trong Interaction thành cấu trúc quan hệ lớp phù hợp, xem xét 5 yếu tố: <i>Association, Dependency, Aggregation / Composition</i> (chỉ dùng khi thực sự phù hợp), <i>Multiplicity</i> và <i>Navigability</i>. Multiplicity (ví dụ <code>Doctor 1 ----- 0..* Appointment</code>, <code>Doctor 1 ----- 1 Schedule</code>) trở thành ràng buộc cho cả object model, collection, database relationship và validation logic.</p>
<ul>
  <li><b>Dependency (phụ thuộc tạm thời):</b> A chỉ sử dụng B trong phạm vi một operation (ví dụ <code>AppointmentController → DoctorSchedule</code> hoặc <code>AppointmentService → AppointmentRepository</code>).</li>
  <li><b>Association (liên kết lâu dài):</b> A giữ tham chiếu đến B như một phần state của mình. Không phải mọi message trong Sequence Diagram đều trở thành association!</li>
</ul>
<div class="th-def"><b>Interface — Hợp đồng hành vi (Contract) (Slide 42–43):</b> Mô tả <i>“những gì được cung cấp”</i>, tách khỏi <i>“cách thức cung cấp”</i> (implementation). Ví dụ <code>&lt;&lt;interface&gt;&gt; NotificationService</code> khai báo <code>+ sendConfirmation(appointmentId : UUID) : void</code>, còn <code>EmailNotificationService</code> và <code>SMSNotificationService</code> triển khai cụ thể. Bốn đặc điểm chính:
<ol>
  <li>Chỉ hiển thị chữ ký phương thức, để trống logic thực thi.</li>
  <li>Là hợp đồng hành vi bắt buộc cho mọi lớp triển khai (<i>implement</i>).</li>
  <li>Một lớp có thể triển khai nhiều interface để đảm nhiệm nhiều vai trò.</li>
  <li>Tạo liên kết lỏng lẻo (<i>loose coupling</i>) vì client phụ thuộc interface chứ không phụ thuộc chi tiết bên trong.</li>
</ol></div>
<div class="th-note"><b>Ghi chú slide:</b> Tiêu đề Slide 43 bị lỗi chính tả là “Intraface” thay cho <b>Interface</b>.</div>
<p><b>Truy cập Database và gọi Service / API ngoài (Slide 44–45):</b> Domain object không nên chứa SQL hay biết DB nằm ở đâu. Phải tách trách nhiệm lưu trữ ra tầng Repository: <code>AppointmentController → AppointmentService → AppointmentRepository → Database</code> (với các thao tác <code>+ save()</code>, <code>+ findById()</code>, <code>+ findByDoctorAndTime()</code>). Khi gọi service/API/microservice bên thứ ba, Detailed Design cần trả lời thêm: gọi qua interface/API nào? Cấu trúc request/response là gì? <b>Nếu bên B không phản hồi thì xử lý thế nào?</b></p>
<p><b>Validation 3 tầng (Slide 46–47):</b> Tránh tình trạng mỗi class tự kiểm tra mọi thứ gây trùng lặp. Phải phân bổ rõ từng loại kiểm tra:</p>
<pre><code>Input Validation (Boundary)           → vd: startTime != null
  ↓
Business Validation (Service/Domain)  → vd: Doctor exists → Doctor available
  ↓
Data Integrity (Persistence/DB)       → vd: No overlapping appointment</code></pre>
<div class="th-thm"><b>Transaction Boundary (Ranh giới giao dịch) (Slide 48–49):</b>
<p>Xác định tập hợp các thay đổi dữ liệu phải được thực thi <b>toàn bộ hoặc không làm gì cả</b> để duy trì nhất quán (ví dụ trong <i>Book Appointment</i>: <code>Create Appointment + Update Schedule + Persist changes</code>). Đây không chỉ là vấn đề DB riêng lẻ mà xuất phát trực tiếp từ behavior của Use Case. Ba bước xác định:</p>
<ol>
  <li>Phân tích luồng sự kiện (Main Flow &amp; Alternate Flows) để xác định các bảng/thực thể bị thay đổi.</li>
  <li>Gom nhóm tập hợp tối thiểu các thay đổi phải đi liền nhau thành một Database Transaction duy nhất.</li>
  <li>Áp dụng nguyên lý <b>ACID</b> (Atomicity, Consistency, Isolation, Durability).</li>
</ol></div>`,
      visual: null
    },
    {
      heading: "8.6. Đặc tả phương thức, Design by Contract và Processing Logic (Slide 50–69)",
      bodyHtml: `<p>Sau khi có operation trong lớp, chỉ biết tên và kiểu trả về vẫn chưa đủ để lập trình chính xác (ví dụ <code>checkAvailability()</code> trả về boolean: true/false khi nào? Nếu bác sĩ không tồn tại? Nếu thời gian không hợp lệ lúc 2h sáng?). Do đó cần chuỗi bước (Slide 50–53):</p>
<pre><code>Responsibility → Message → Operation → Method Specification</code></pre>
<p><b>10 thành phần của một Method Specification (Slide 54):</b> Mỗi thành phần giúp loại bỏ một loại mơ hồ cụ thể: (1) <i>Method / Operation Name</i>, (2) <i>Purpose</i>, (3) <i>Parameters</i>, (4) <i>Return Type / Result</i>, (5) <i>Preconditions</i>, (6) <i>Postconditions</i>, (7) <i>Exceptions</i>, (8) <i>Side Effects</i>, (9) <i>Business Rules / Constraints</i>, (10) <i>Collaboration / Dependencies</i>.</p>
<p><b>4 nhóm trong biểu mẫu Method Specification Form (Slide 55):</b></p>
<ul>
  <li><b>Thông tin chung (General Information):</b> Tên phương thức, tên lớp, ID, lập trình viên được giao, ngày đến hạn (phục vụ quản lý tiến độ).</li>
  <li><b>Sự kiện (Events):</b> Các sự kiện kích hoạt phương thức (click chuột, sự kiện hệ thống...).</li>
  <li><b>Truyền thông điệp (Message Passing):</b> Các đối số nhận vào và giá trị trả về (lấy từ interaction diagrams).</li>
  <li><b>Đặc tả thuật toán (Algorithm Specification):</b> Logic chi tiết bên trong phương thức.</li>
</ul>
<p><b>Chi tiết các thành phần then chốt (Slide 56–60):</b></p>
<ul>
  <li><b>Purpose:</b> Phải nêu ý nghĩa nghiệp vụ — <i>“Tại sao operation này tồn tại?”</i> — chứ không lặp lại tên hàm (thay vì “Check availability”, viết: “Xác định liệu doctor có thể nhận một lịch hẹn tại khung giờ được yêu cầu hay không”).</li>
  <li><b>Parameters &amp; Return:</b> Hợp đồng giao tiếp cơ bản giữa caller và callee.</li>
  <li><b>Preconditions:</b> Điều kiện caller phải đảm bảo trước khi gọi (vd <code>checkAvailability()</code>: <code>doctorId</code> tồn tại, <code>startTime != null</code> và hợp lệ, <code>duration &gt; 0</code>).</li>
  <li><b>Postconditions:</b> Trạng thái/kết quả phải đúng sau khi thực thi (vd <code>bookAppointment()</code>: Appointment được tạo với doctor đã chọn, slot được ghi nhận, <code>status = CONFIRMED</code>).</li>
  <li><b>Exceptions:</b> Khi nào operation không thể hoàn thành (vd <code>DoctorNotFoundException</code>, <code>InvalidTimeSlotException</code>), giúp caller xử lý đúng thay vì gom mọi lỗi vào ngoại lệ chung chung.</li>
  <li><b>Side Effects &amp; Business Rules:</b> Thay đổi ngoài giá trị trả về (vd <code>confirm()</code> đổi <code>status → CONFIRMED</code>, cập nhật DB và phát sinh sự kiện/gửi thông báo).</li>
</ul>
<div class="th-def"><b>Design by Contract (DbC — Thiết kế theo hợp đồng) (Slide 61–63):</b> Coi tương tác giữa khách hàng (caller) và nhà cung cấp (callee) như một thỏa thuận pháp lý gồm 3 yếu tố:
<ul>
  <li><b>Preconditions (Điều kiện tiên quyết):</b> Quy tắc bên gọi phải đáp ứng trước khi gọi. Nếu vi phạm → <b>lỗi thuộc về bên gọi</b>.</li>
  <li><b>Postconditions (Điều kiện sau thực thi):</b> Lời hứa của phương thức sau khi hoàn thành. Nếu thất bại → <b>lỗi thuộc về nhà cung cấp / lớp</b>.</li>
  <li><b>Class Invariants (Bất biến của lớp):</b> Điều kiện phải luôn đúng trong suốt vòng đời đối tượng sau khi được tạo ra.</li>
</ul>
<p><b>Ví dụ <code>confirm()</code> (Slide 63):</b> Quy tắc “chỉ appointment đang chờ mới được xác nhận” → <code>Pre: Appointment.status = PENDING</code>; <code>Post: Appointment.status = CONFIRMED</code>; <code>Invariant: Appointment luôn có một trạng thái hợp lệ</code>.</p></div>
<div class="th-note"><b>Lưu ý tinh tế về Precondition vs Exception (Slide 53, 58–62):</b> Trong DbC nghiêm ngặt, precondition là điều caller phải tự đảm bảo; còn ở biên API/service công khai khi dữ liệu bên ngoài không tin cậy, ta vẫn phải kiểm tra phòng thủ (<i>defensive validation</i>) và ném ngoại lệ nghiệp vụ cụ thể như <code>DoctorNotFoundException</code> hay <code>InvalidTimeSlotException</code>.</div>
<p><b>Ba mức độ hành vi và Đặc tả Processing Logic (Slide 64–69):</b> Để tránh bước nhảy quá xa từ Sequence Diagram thẳng sang code, cần đi qua: <code>Operation (cần method nào?) → Method Specification (phải làm và đảm bảo gì?) → Processing Logic (các bước thuật toán đạt được điều đó?) → Source Code</code>. Hai nhóm đặc tả Processing Logic:</p>
<ul>
  <li><b>Đặc tả bằng sơ đồ (Visual/Diagrammatic):</b> <i>Activity Diagram</i> (workflow, rẽ nhánh if-else, song song fork/join), <i>Sequence Diagram</i> (luồng thông điệp theo thời gian), <i>State Machine Diagram</i> (trạng thái, sự kiện, điều kiện chuyển đổi).</li>
  <li><b>Đặc tả bằng văn bản / hình thức (Textual/Formal):</b>
    <ul>
      <li><i>Pseudo-code / Structured English:</i> Ngôn ngữ tự nhiên kết hợp <code>IF-THEN-ELSE</code>, <code>FOR</code>, <code>WHILE</code>.</li>
      <li><i>Decision Table &amp; Decision Tree:</i> Quy tắc nghiệp vụ phức tạp nhiều điều kiện kết hợp (vd tính giảm giá theo hạng thành viên + giá trị đơn + khung giờ vàng).</li>
      <li><i>OCL (Object Constraint Language):</i> Ngôn ngữ đặc tả mang tính <b>khai báo</b> (không làm thay đổi trạng thái hệ thống), <b>có kiểu dữ liệu</b> (Boolean, Integer, String, Set, Sequence), bổ sung các ràng buộc chi tiết mà sơ đồ UML không diễn tả hết được.</li>
    </ul>
  </li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Mức độ đặc tả", "Câu hỏi trả lời", "Đầu ra tiêu biểu"],
        rows: [
          ["<b>1. Operation</b>", "Lớp cần có method nào?", "Tên &amp; chữ ký thao tác trên Design Class"],
          ["<b>2. Method Specification</b>", "Method phải làm gì và đảm bảo điều gì?", "Purpose, Pre/Post, Exceptions, Side Effects, Invariant (DbC)"],
          ["<b>3. Processing Logic</b>", "Thực hiện các bước nào để đạt được điều đó?", "Activity/Sequence/State Diagram, Pseudo-code, Decision Table, OCL"],
          ["<b>4. Source Code</b>", "Cài đặt cụ thể bằng ngôn ngữ lập trình nào?", "Mã nguồn thực thi"]
        ],
        caption: "Phân biệt các mức độ đặc tả hành vi của phương thức (Slide 64, 69)"
      }
    },
    {
      heading: "8.7. Rà soát thiết kế, nguyên lý SOLID và chuyển tiếp (Slide 70–79)",
      bodyHtml: `<p>Một thiết kế không chỉ cần “chạy được” mà phải <b>“tốt”</b> — đạt cân bằng giữa dễ hiểu, dễ bảo trì và dễ mở rộng để giảm tổng chi phí trong suốt vòng đời hệ thống. Một Detailed Class Diagram có thể vẽ rất đẹp nhưng vẫn là thiết kế kém. Vì vậy thiết kế luôn là vòng lặp (Slide 70–71):</p>
<pre><code>Design → Specify → Review → Refine</code></pre>
<p><b>7 tiêu chí Design Review (Slide 72):</b> (1) <b>Responsibility</b> (class đúng trách nhiệm?); (2) <b>Cohesion</b> (trách nhiệm nội bộ gắn kết chặt?); (3) <b>Coupling</b> (có quá nhiều phụ thuộc?); (4) <b>Encapsulation</b> (state được bảo vệ?); (5) <b>Traceability</b> (operation truy vết về Use Case/Scenario?); (6) <b>Architecture</b> (phụ thuộc đúng layer/component?); (7) <b>Implementability</b> (developer đã đủ thông tin để code?).</p>
<div class="th-thm"><b>5 nguyên lý SOLID (Slide 73–75):</b>
<ol>
  <li><b>S — Single Responsibility Principle (SRP):</b> Một lớp chỉ nên có một lý do để thay đổi, tránh tạo “lớp quái vật” (vd tách quản lý CSDL người dùng khỏi gửi email thông báo).</li>
  <li><b>O — Open/Closed Principle (OCP)</b> <i>(slide ghi “Open/Close”)</i>: Mở cho việc mở rộng nhưng đóng cho việc sửa đổi — thêm tính năng mới bằng mã mới thay vì sửa mã cũ đã kiểm thử.</li>
  <li><b>L — Liskov Substitution Principle (LSP):</b> Đối tượng lớp cha có thể thay thế bằng đối tượng lớp con mà không làm hỏng ứng dụng; lớp con phải tuân thủ hành vi mong đợi từ lớp cơ sở.</li>
  <li><b>I — Interface Segregation Principle (ISP):</b> Chia interface lớn thành nhiều interface nhỏ, chuyên biệt theo từng mục đích để client không phải cài đặt những phương thức không cần dùng.</li>
  <li><b>D — Dependency Inversion Principle (DIP):</b> Phụ thuộc vào trừu tượng (Abstraction/Interface), không phụ thuộc vào lớp cụ thể (Concrete class); các lớp giao tiếp qua giao diện.</li>
</ol></div>
<p><b>Ba nguyên lý thiết kế thực dụng bổ sung (Slide 73):</b></p>
<ul>
  <li><b>DRY</b> (<i>Don’t Repeat Yourself</i>): Tránh lặp lại trong thiết kế.</li>
  <li><b>KISS</b> (<i>Keep It Simple, Stupid!</i>): Giữ các yếu tố thiết kế đơn giản.</li>
  <li><b>YAGNI</b> (<i>You Ain’t Gonna Need It</i>): Chỉ thiết kế những gì thực sự cần.</li>
</ul>
<p><b>Nhìn lại hành trình và chuyển tiếp sang Technical Design (Chương 9) (Slide 76–79):</b></p>
<pre><code>Requirements (làm gì?) → Behavioral Modeling (hành xử ra sao?) → Architecture (tổ chức ở đâu?)
  → Interaction Design (phối hợp thế nào?) → Detailed Class/Object Design (cấu tạo ra sao?)
  → Method Specification (thực hiện chính xác điều gì?) → Technical Design</code></pre>
<p>Technical Design ở chương tiếp theo sẽ giải quyết 4 nhóm vấn đề: <b>Persistence</b> (lưu và truy xuất dữ liệu), <b>Validation</b> (kiểm tra dữ liệu/quy tắc nghiệp vụ), <b>Transaction</b> (đảm bảo nhiều thay đổi nhất quán) và <b>API</b> (giao tiếp giữa components/services).</p>
<div class="th-note"><b>Ghi chú slide:</b> Slide 79 chỉ là slide kết thúc/hình ảnh không có văn bản trích xuất.</div>`,
      visual: null
    }
  ],
  examTraps: [
    "Cho rằng <b>Interaction Design</b> tạo ra behavior mới — thực tế nó chỉ thiết kế sự cộng tác giữa các design objects để hiện thực hóa behavior đã phát hiện ở Analysis.",
    "Đưa logic nghiệp vụ vào lớp <b>Boundary</b> hoặc để lớp <b>Controller</b> ôm toàn bộ business logic (<i>fat controller</i>); Controller chỉ điều phối.",
    "Tự động tạo <b>Association</b> giữa mọi cặp đối tượng có message trong Sequence Diagram — dùng <b>Dependency</b> nếu chỉ gọi trong một operation, chỉ dùng Association nếu giữ tham chiếu lâu dài làm state.",
    "Suy nghĩ <i>“mọi cột trong bảng DB đều là attribute của Class”</i> hoặc để mọi attribute <code>public</code> rồi để class khác tự sửa <code>appointment.status = CONFIRMED</code> (vi phạm Encapsulation).",
    "Nhầm trách nhiệm khi vi phạm hợp đồng <b>Design by Contract</b>: vi phạm <b>Precondition</b> là lỗi của <b>caller</b>; vi phạm <b>Postcondition</b> là lỗi của <b>callee / nhà cung cấp</b>; còn <b>Class Invariant</b> phải luôn đúng suốt vòng đời đối tượng.",
    "Viết <b>Purpose</b> trong Method Specification chỉ lặp lại tên phương thức (vd “Check availability”) thay vì giải thích ý nghĩa nghiệp vụ cụ thể.",
    "Nhầm <b>OCL</b> là ngôn ngữ lập trình làm thay đổi trạng thái — OCL mang tính <b>khai báo</b> (<i>declarative</i>), không có side effects và có kiểu dữ liệu.",
    "Phát biểu sai <b>Open/Closed Principle (OCP)</b>: phải là “mở để mở rộng, đóng để sửa đổi”, không phải cấm mở rộng.",
    "Nhầm niên đại bài báo RDD trong slide 14 (slide ghi “1980”; bài báo gốc của Wirfs-Brock &amp; Wilkerson là năm 1989)."
  ]
});
