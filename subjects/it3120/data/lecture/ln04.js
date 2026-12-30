window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 4,
  title: "Mô hình hóa chức năng",
  slide: "Slide L04 · Đầy đủ",
  pages: "88 slides",
  shortChapter: 4,
  quizChapter: 4,
  summary: "Toàn bộ nội dung Bài 4 (Functional Modeling — Mô hình hóa nghiệp vụ/chức năng): chuyển từ requirement-oriented sang function-oriented thinking; phân biệt Business Function, Business Process, Activity, Use Case, Requirement, UI control và System Function; kỹ thuật Functional Decomposition (5 nguyên tắc, điều kiện dừng, Function Tree) và Context Modeling (System Boundary); kết hợp Use Case và Scenario (Happy Path, Alternative, Exception), mô hình IPO-D và phụ thuộc chức năng; Functional Flow và UML Activity Diagram (Initial, Final, Decision, Merge, Guard, Fork/Join, Pool/Swimlane, kết hợp BPMN); các kỹ thuật mở rộng gồm DFD (Structured Analysis), Event Modeling (External, Temporal, State, Producer/Consumer/Broker) và Function–Data mapping; khung phân tích AS-IS → Pain Points/Gaps → Business Needs → TO-BE → System Responsibility → System Functions; phân biệt Business Use Case (BUC) và System Use Case (SUC); kiểm tra chất lượng mô hình chức năng với checklist 7 tiêu chí.",
  sections: [
    {
      heading: "4.1. Bản chất Mô hình hóa chức năng và phân biệt các khái niệm (Slide 1–12)",
      bodyHtml: `<p>Bài 4 tập trung vào <b>Functional Modeling</b> (Mô hình hóa nghiệp vụ/chức năng) trong phân tích hệ thống thông tin, bao gồm 5 mục tiêu chính: hiểu vai trò của Functional Modeling; thực hiện Functional Decomposition theo nguyên tắc top-down, abstraction và separation of concerns; xây dựng Functional Model bằng Function Tree, Use Case, Scenario, Activity Diagram và DFD; phân tích AS-IS → Pain Points → Business Needs → TO-BE; và kiểm tra tính đầy đủ, nhất quán, truy xuất giữa Business Needs, Requirements và System Functions.</p>

<div class="th-def">
  <p><b>Tại sao cần Functional Modeling?</b> Requirement Modeling cho biết hệ thống cần đạt được gì thông qua <i>Goals</i>, <i>Needs</i> và <i>Requirements</i>, nhưng chưa cho biết hệ thống phải thực hiện những hoạt động nào để đáp ứng. Functional Modeling chuyển từ <b>requirement-oriented thinking</b> (“Khách hàng nói họ muốn gì”) sang <b>function-oriented thinking</b> (“Hệ thống cần làm gì để giải quyết vấn đề”): xác định, tổ chức và phân rã những gì hệ thống phải thực hiện.</p>
</div>

<div class="th-def">
  <p><b>Chức năng hệ thống (System Function):</b> là khả năng hoặc hoạt động mà hệ thống thực hiện để tạo ra kết quả có ý nghĩa, đáp ứng nhu cầu của người dùng trong nhiệm vụ, hành động hoặc hoạt động nghiệp vụ.</p>
  <p><i>Ví dụ — Hệ thống quản lý đào tạo (LMS) gồm 6 nhóm chức năng:</i></p>
  <ul>
    <li>1. Quản lý nội dung và khóa học (<i>Course Management</i>).</li>
    <li>2. Quản lý người dùng (<i>User Management</i>).</li>
    <li>3. Tương tác và thảo luận (<i>Interaction Tools</i>).</li>
    <li>4. Kiểm tra và đánh giá (<i>Assessment &amp; Testing</i>).</li>
    <li>5. Theo dõi tiến độ và báo cáo (<i>Tracking &amp; Reporting</i>).</li>
    <li>6. Cấp chứng nhận (<i>Certification</i>).</li>
  </ul>
</div>

<p><b>Tại sao hệ thống có chức năng?</b> Doanh nghiệp hoạt động nhờ các <b>Business Functions</b> (chức năng kinh doanh như Bán hàng, Nhân sự). Để hỗ trợ chúng, phần mềm cần các quy trình số cụ thể — đó là các <b>System Functions</b> (như “Tạo hóa đơn”, “Cập nhật hồ sơ nhân viên”). Việc chuyển đổi từ chức năng kinh doanh sang chức năng hệ thống thu hẹp khoảng cách giữa hoạt động doanh nghiệp và thiết kế kỹ thuật, chuyển từ “những gì công ty làm” sang “cách công nghệ tự động hóa nhiệm vụ đó”.</p>

<ul>
  <li><b>Business Function (Chức năng kinh doanh):</b> xác định bởi lĩnh vực kinh doanh, ổn định theo thời gian, mô tả <i>“những gì”</i> đang được thực hiện; thuộc sở hữu của các nhóm, phòng ban hoặc vai trò. Ví dụ: xử lý bảng lương, quản lý kho hàng, tiếp nhận khách hàng.</li>
  <li><b>System Function (Chức năng hệ thống):</b> định nghĩa thông qua logic kỹ thuật, câu chuyện và yêu cầu người dùng; mô tả <i>“cách thức”</i> hệ thống thực hiện một tác vụ; có thể thay đổi theo hạn chế kỹ thuật hoặc nâng cấp. Ví dụ: tính toán khấu trừ thuế, tạo hóa đơn, chuyển khoản trực tiếp.</li>
</ul>

<div class="th-note">
  <p><b>Không được chuyển 1–1 từ Business Function sang System Function!</b> Phải đi qua 3 bước: (1) <b>Decomposition</b> (Phân rã), (2) <b>Automation mapping</b> (Ánh xạ tự động hóa), và (3) <b>Hành động của hệ thống</b>.</p>
  <pre><code>Business Function:   Clinical Services
                            ↓
Business Processes:  Appointment Management | Examination | Treatment | Follow-up
                            ↓
System Functions:    Search Doctor | Check Availability | Book Appointment
                     Record Examination | Create Treatment Plan | Schedule Follow-up</code></pre>
</div>

<p><b>Nhầm lẫn lớn nhất: Business Process → System Function.</b> Trong quy trình đặt lịch khám (<i>Khách hàng yêu cầu khám → Nhân viên kiểm tra lịch bác sĩ → Chọn thời gian → Nhập thông tin → Xác nhận lịch → Thông báo khách hàng</i>), không được biến máy móc từng activity thành system function (<i>Receive Request, Check Schedule, Select Time, Enter Information, Confirm, Notify</i>). Việc chuyển đổi phải thông qua xác định <b>Responsibility</b> (Trách nhiệm): <i>System Function = Business Activity nào mà hệ thống phải chịu trách nhiệm thực hiện</i>.</p>

<details class="th-ex">
  <summary>Ví dụ bảng xác định Responsibility trong quy trình Đặt lịch khám (Slide 9)</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>Tiếp nhận yêu cầu</b> — Responsibility: Nhân viên → <i>Có thể không</i> là System Function.</li>
      <li><b>Kiểm tra lịch</b> — Responsibility: System → <b>Có (✓)</b>.</li>
      <li><b>Chọn thời gian</b> — Responsibility: Customer + System → <b>Có (✓)</b> (System support).</li>
      <li><b>Nhập thông tin</b> — Responsibility: Customer → <i>Không nhất thiết</i>.</li>
      <li><b>Xác nhận lịch</b> — Responsibility: System và Staff → <b>Có (✓)</b> (tùy TO-BE).</li>
      <li><b>Khám bệnh</b> — Responsibility: Bác sĩ → <b>Không (✗)</b>.</li>
      <li><b>Gửi SMS</b> — Responsibility: System → <b>Có (✓)</b>.</li>
    </ul>
  </div>
</details>

<div class="th-thm">
  <p><b>Bản chất Functional Modeling và tiêu chuẩn “good function” (Slide 11–12):</b></p>
  <p>Functional Modeling không đơn giản là liệt kê menu phần mềm hay chỉ vẽ UML; nó là hoạt động phân tích cho thấy: chức năng được tổ chức thế nào, quan hệ với nhau ra sao, nhận input gì, tạo output gì, và đáp ứng requirement nào. Một <b>good function</b> có 5 đặc tính: <b>Goal rõ</b>, <b>Input rõ</b>, <b>Output rõ</b>, <b>Responsibility rõ</b>, và <b>Behavior có thể mô tả</b>.</p>
  <p>Tránh hai cực đoan: xem toàn bộ hệ thống như một khối duy nhất (quá phức tạp) hoặc chia quá chi tiết (tăng độ phức tạp quản lý, rủi ro phân mảnh dữ liệu và chi phí tích hợp). Thang trừu tượng minh họa:</p>
  <pre><code>High abstraction
       ↓
Appointment Management
       ↓
Book Appointment
       ↓
Check Availability
       ↓
Query Appointment Database
       ↓
Low abstraction</code></pre>
</div>

<div class="th-note">
  <p><i>Lưu ý thuật ngữ gốc trên slide:</i> Slide 5 có lỗi chính tả “Business Funtions” (đúng là <i>Business Functions</i>); Slide 8 có lỗi “cso” và “Resonsibility” (đúng là <i>có</i> và <i>Responsibility</i>).</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Khái niệm dễ nhầm", "Có đồng nhất với System Function?", "Giải thích phân biệt (Slide 10)"],
        rows: [
          ["Business Process", "Không hoàn toàn", "Process mô tả công việc diễn ra như thế nào; Function mô tả hệ thống phải làm gì."],
          ["Use Case", "Gần, không đồng nhất", "Use Case mô tả một mục tiêu tương tác Actor–System; Function là trách nhiệm/chức năng hệ thống."],
          ["Activity", "Không", "Activity là một bước/hành động trong flow; Function có thể bao gồm nhiều activity."],
          ["Button / Menu", "Sai", "Button là UI control; chỉ là cách kích hoạt một chức năng."],
          ["Requirement", "Sai", "Requirement nói hệ thống cần đạt điều gì; Function cụ thể hóa hệ thống thực hiện việc gì."],
          ["Business Function", "Sai cấp độ", "Business Function thuộc tổ chức; System Function thuộc hệ thống."],
          ["Mỗi bước BPMN", "Sai", "Có bước do người thực hiện, có bước do hệ thống, có bước do hệ thống bên ngoài."]
        ],
        caption: "Tổng hợp 7 nhầm lẫn phổ biến nhất khi xác định System Function (Slide 10)"
      }
    },
    {
      heading: "4.2. Phân rã chức năng, Function Tree và Ranh giới hệ thống (Slide 13–19)",
      bodyHtml: `<div class="th-def">
  <p><b>Functional Decomposition (Phân rã chức năng):</b> là kỹ thuật phân rã chức năng ở mức cao thành các chức năng con ở mức thấp hơn, cho đến khi mỗi chức năng đủ rõ để có thể phân tích, mô tả và thiết kế.</p>
  <p><b>4 mục đích:</b> (1) Giảm độ phức tạp; (2) Tạo cấu trúc phân cấp; (3) Làm rõ phạm vi của từng chức năng; (4) Chuẩn bị cho Behavioral và Structural Modeling.</p>
</div>

<p><b>5 nguyên tắc phân rã chức năng (Slide 15):</b></p>
<ul>
  <li><b>1. Abstraction (Trừu tượng hóa):</b> mỗi cấp độ thể hiện hệ thống ở một mức chi tiết khác nhau, nhưng trong cùng cấp phải có mức abstraction tương đối đồng nhất.</li>
  <li><b>2. Separation of Concerns (Phân tách mối quan tâm):</b> mỗi function/sub-function nên tập trung vào một concern tương đối rõ ràng.</li>
  <li><b>3. Decomposition / Divide and Conquer (Chia để trị):</b> chia problem lớn thành các problem nhỏ hơn có thể hiểu và quản lý được.</li>
  <li><b>4. Cohesion (Độ gắn kết cao):</b> các chức năng nằm cùng một nhóm nên có mục đích liên quan chặt chẽ.</li>
  <li><b>5. Coupling (Độ phụ thuộc thấp):</b> các nhóm chức năng không nên phụ thuộc lẫn nhau một cách không cần thiết.</li>
</ul>

<div class="th-thm">
  <p><b>Làm thế nào biết đã phân rã “đủ”? (Slide 16):</b></p>
  <p>Dừng quá sớm → function còn mơ hồ; phân rã quá sâu → mô hình biến thành danh sách các thao tác kỹ thuật. Hãy dừng khi function đạt đủ 6 tiêu chí:</p>
  <ul>
    <li>Có mục đích rõ ràng.</li>
    <li>Có trách nhiệm tương đối độc lập.</li>
    <li>Có thể mô tả được behavior.</li>
    <li>Có thể xác định Actor hoặc trigger phù hợp.</li>
    <li>Có thể xác định input/output chính.</li>
    <li>Không cần tiếp tục phân rã để hiểu yêu cầu nghiệp vụ.</li>
  </ul>
</div>

<div class="th-def">
  <p><b>Function Tree / Functional Hierarchy (Slide 17):</b> là kết quả trực quan của quá trình phân rã, trả lời câu hỏi <i>“Hệ thống gồm những nhóm chức năng nào và mỗi nhóm được phân rã ra sao?”</i>. Function Tree giúp:</p>
  <ul>
    <li>Xác định phạm vi (<b>scope</b>).</li>
    <li>Nhận diện chức năng bị thiếu (<b>missing functions</b>).</li>
    <li>Nhận diện chức năng bị trùng lặp (<b>duplicate functions</b>).</li>
    <li>Chuẩn bị cho Activity Modeling.</li>
    <li>Chuẩn bị phân chia module.</li>
  </ul>
</div>

<div class="th-def">
  <p><b>Context Modeling và System Boundary (Slide 18–19):</b></p>
  <p>Phân rã chức năng thuần túy thiếu đi ranh giới hệ thống, tác nhân con người và giá trị thực tế, dễ dẫn tới <b>Scope Creep</b> (bành trướng phạm vi vô hạn). <b>Context Modeling</b> trả lời: <i>“Hệ thống này nằm ở đâu trong thế giới thực, tương tác với những ai/hệ thống nào bên ngoài, và phạm vi giải quyết đến đâu?”</i></p>
  <ul>
    <li><b>System Boundary (Ranh giới hệ thống):</b> xác định chức năng thuộc về hệ thống hay thực thể bên ngoài. <b>Bên trong ranh giới</b> là phần có thể thay đổi/xây dựng; <b>bên ngoài</b> là phần không thể thay đổi.</li>
    <li><b>4 câu hỏi kiểm tra biên:</b> (1) System chịu trách nhiệm gì? (2) Actor nào bên ngoài? (3) External system nào tương tác? (4) Information nào đi qua boundary?</li>
  </ul>
</div>`,
      visual: null
    },
    {
      heading: "4.3. Từ Use Case, Scenario đến Mô hình IPO-D và Phụ thuộc chức năng (Slide 20–27)",
      bodyHtml: `<p><b>Tại sao cần kỹ thuật Use Case bù trừ cho Functional Decomposition? (Slide 20):</b></p>
<ul>
  <li><b>Functional Decomposition (Top-down / Analysis):</b> bẻ gãy chức năng phức tạp thành các chức năng nhỏ để dễ quản lý, nhưng dễ rơi vào việc chia thành các thao tác kỹ thuật cô lập, làm mất tính gắn kết nghiệp vụ và che giấu giá trị kinh doanh.</li>
  <li><b>Use Case (Outside-in / Top-down / Synthesis):</b> mô tả tương tác giữa Actor và System để tạo ra một kết quả có giá trị, tập trung vào <i>What</i> (hệ thống làm gì cho người dùng), giúp xác định đúng System Boundary và tránh rập khuôn kỹ thuật vụn vặt.</li>
</ul>

<div class="th-def">
  <p><b>BUC và SUC — Ánh xạ Function Tree sang Use Case (Slide 21):</b> Trong Requirement Modeling, Use Case đại diện cho một mục tiêu lớn của người dùng (<b>BUC</b> — Business Use Case). Khi sang Functional Modeling, Use Case đi sâu vào kịch bản để nhận diện chính xác các System Functions cần xây dựng (<b>SUC</b> — System Use Case). Có thể lấy các nhánh chức năng cấp thấp nhất (<i>leaf nodes</i>) của Function Tree làm đầu vào định nghĩa các Use Case riêng lẻ trên Use Case Diagram.</p>
</div>

<div class="th-def">
  <p><b>Scenario — Luồng thực thi cụ thể của Use Case (Slide 22):</b> là một trường hợp cụ thể (một <i>instance</i>) của Use Case, chuyển trạng thái tĩnh của chức năng thành chuỗi hành động tuần tự giữa Actor và System. Một Use Case gồm 3 dạng luồng:</p>
  <ul>
    <li><b>Happy Path / Main Success Scenario (Kịch bản chính):</b> luồng lý tưởng nhất, thực hiện suôn sẻ từ đầu đến cuối không gặp lỗi.</li>
    <li><b>Alternative Paths (Kịch bản thay thế):</b> nhánh hợp lệ khác (ví dụ: chọn trả tiền mặt khi nhận hàng thay vì trả bằng thẻ).</li>
    <li><b>Exception Paths (Kịch bản ngoại lệ):</b> các tình huống lỗi hoặc gián đoạn.</li>
  </ul>
</div>

<p><b>Use Case → Function (Slide 23–24):</b> System Use Case là nguồn đầu vào quan trọng để nhận diện function, nhưng <b>không phải mapping 1–1</b>. Ta phân tích kịch bản từng bước rồi tổng hợp các hành động do hệ thống thực hiện thành chức năng.</p>

<details class="th-ex">
  <summary>Ví dụ: Nhận diện Function từ Use Case Book Appointment (Slide 24)</summary>
  <div class="th-ex-body">
    <p>Luồng 8 bước: <code>1. Search Doctor → 2. Select Date → 3. Check Availability → 4. Select Slot → 5. Enter Information → 6. Confirm Booking → 7. Create Appointment → 8. Send Confirmation</code>.</p>
    <ul>
      <li><b>Chức năng tương tác người dùng (User-Facing Functions):</b> Tìm kiếm bác sĩ (<i>Doctor Search</i>), Chọn ngày khám (<i>Date Selection</i> — Calendar), Chọn khung giờ (<i>Slot Selection</i>), Nhập thông tin bệnh nhân (<i>Patient Information Entry</i>), Xác nhận đặt lịch (<i>Booking Confirmation Interface</i>).</li>
      <li><b>Tác vụ hệ thống (System Functions):</b> Kiểm tra trạng thái trống (<i>Check Availability</i>), Khởi tạo cuộc hẹn (<i>Create Appointment</i>), Gửi thông báo xác nhận (<i>Send Confirmation</i>).</li>
    </ul>
  </div>
</details>

<div class="th-def">
  <p><b>Mô hình IPO-D (Input – Transformation – Output – Dependency) (Slide 25):</b> khung phân tích lập bản đồ quy trình/chức năng theo 4 trụ cột:</p>
  <ul>
    <li><b>Input (Đầu vào):</b> “Chức năng này cần gì để bắt đầu?” — dữ liệu nhập, file tải lên, dữ liệu Database, tín hiệu API.</li>
    <li><b>Transformation (Biến đổi):</b> “Hệ thống làm gì với đầu vào?” — thuật toán, Business Rules, Validation, mã hóa dữ liệu.</li>
    <li><b>Output (Đầu ra):</b> “Kết quả trả về là gì?” — thông báo màn hình, cập nhật trạng thái Database, sinh file PDF/Excel, gửi email/Notification.</li>
    <li><b>Dependency (Sự phụ thuộc):</b> “Chức năng này liên kết với các chức năng khác như thế nào?”</li>
  </ul>
</div>

<p><b>Phân tích Phụ thuộc chức năng (Functional Dependency) (Slide 27):</b> Functional Modeling trả lời không chỉ <i>“Cái gì?”</i> mà còn <i>“Phụ thuộc vào cái gì?”</i>. Phân tích dependency giúp thực hiện 4 việc: (1) xác định thứ tự thực thi (<i>execution order</i>), (2) nhận diện độ phụ thuộc (<i>coupling</i>), (3) chuẩn bị sequence/behavior model, và (4) phân tích tác động khi thay đổi yêu cầu (<i>impact analysis</i>).</p>`,
      visual: {
        kind: "table",
        headers: ["Trụ cột IPO-D", "Nội dung áp dụng cho Checkout — Thanh toán đơn hàng (Slide 26)"],
        rows: [
          ["Input (Đầu vào)", "Mã đơn hàng (Order ID), phương thức thanh toán (Thẻ tín dụng, Ví điện tử…), số tiền cần thanh toán."],
          ["Transformation (Biến đổi)", "Kiểm tra số dư hoặc tính hợp lệ của thẻ; tính lại thuế/áp dụng mã giảm giá; gọi API cổng thanh toán bên thứ ba (Stripe, MoMo) để trừ tiền."],
          ["Output (Đầu ra)", "Trạng thái đơn hàng chuyển sang “Đã thanh toán”; hiển thị màn hình “Thành công”; gửi email hóa đơn điện tử."],
          ["Dependency (Phụ thuộc)", "Phụ thuộc trước: nhận Output của “Tạo đơn hàng”. Phụ thuộc sau: trạng thái “Đã thanh toán” kích hoạt “Xử lý vận chuyển / Giao hàng”."]
        ],
        caption: "Ví dụ minh họa mô hình IPO-D cho chức năng Thanh toán đơn hàng (Slide 26)"
      }
    },
    {
      heading: "4.4. Dòng chảy chức năng (Functional Flow) và Activity Diagram (Slide 28–45)",
      bodyHtml: `<p><b>Điểm mù của Functional Decomposition (Slide 29–30):</b> sơ đồ phân rã chức năng giúp bao quát phạm vi nhưng <b>không thể hiện trình tự thời gian hay luồng xử lý</b> — các chức năng nằm ngang nhau không cho biết cái nào làm trước, cái nào làm sau. <b>Functional Flow Modeling</b> bổ sung liên kết <i>Input, Transformation, Output và Dependency</i> theo trình tự để thấy rõ luồng dữ liệu/quy trình, phát hiện điểm nghẽn và sai sót logic.</p>

<details class="th-ex">
  <summary>Ví dụ: Sơ đồ chuỗi vận hành Functional Flow — Xử lý đơn hàng (Slide 31–32)</summary>
  <div class="th-ex-body">
    <pre><code>[F1: Tiếp nhận Đơn hàng]
 │ (Output: Đơn hàng mới)
 ▼
[F2: Kiểm tra Tồn kho] ──(Hết hàng)──► [F5: Hủy / Đặt hàng bổ sung]
 │ (Output: Đơn hàng đủ điều kiện)
 ▼
[F3: Tính toán Thuế &amp; Phí]
 │ (Output: Hóa đơn tạm tính)
 ▼
[F4: Xử lý Thanh toán] ──(Thất bại)──► [F6: Thông báo lỗi thanh toán]
 │ (Output: Xác nhận thanh toán thành công)
 ▼
[Kế tiếp: Chuyển sang Hệ thống Kho (WMS) để đóng gói]</code></pre>
    <p><b>Hai giá trị phân tích:</b> (1) <i>Tính toàn vẹn dữ liệu:</i> nếu F3 không nhận được địa chỉ giao hàng từ F1 (truyền qua F2), hệ thống không thể tính thuế/phí ship và bị treo; (2) <i>Xử lý ngoại lệ:</i> ép người thiết kế phải bao quát nhánh rẽ (hết hàng → F5, thanh toán lỗi → F6).</p>
    <p>Functional Flow đặc biệt hữu ích khi: một function gọi function khác; có nhiều điều kiện; cần xác định dependency; chuẩn bị Behavioral Modeling; và phân tích processing logic.</p>
  </div>
</details>

<div class="th-def">
  <p><b>Activity Modeling (Mô hình hóa hoạt động) (Slide 33–35):</b> là cầu nối hiện thực hóa các chức năng tĩnh thành các bước xử lý logic chi tiết (workflow), hỗ trợ trực quan hóa control flow, phân tích các Use Case/quy tắc phức tạp và mô hình hóa xử lý song song.</p>
  <ul>
    <li><b>Functional Flow</b> tập trung vào <i>quan hệ giữa các functions</i> (<code>Search Doctor → Check Availability → Book Appointment → Notify Customer</code>).</li>
    <li><b>Activity Modeling</b> tập trung vào <i>workflow và control flow</i> (Action, Decision, Parallelism, Condition): ví dụ sau <code>Check Availability</code> có nhánh điều kiện <code>[Available?]</code> — <i>No</i> → <code>Suggest Date</code>, <i>Yes</i> → <code>Book Appointment</code>.</li>
  </ul>
</div>

<p><b>Các khái niệm cốt lõi và ký hiệu UML Activity Diagram (Slide 37–43):</b></p>
<ul>
  <li><b>Activity vs Action:</b> <i>Activity</i> là bước/hoạt động riêng lẻ trong quy trình; <i>Action</i> là hoạt động nguyên tử không thể phân hủy thêm.</li>
  <li><b>Control Flow (Luồng điều khiển):</b> thể hiện trình tự thời gian và đường dẫn thực thi từ hành động này sang hành động khác.</li>
  <li><b>Initial Node (Nút khởi đầu)</b> và <b>Final Node (Nút kết thúc)</b>.</li>
  <li><b>Decision Node</b> (phân nhánh dựa trên điều kiện) và <b>Merge Node</b> (hội tụ nhiều nhánh thành một luồng duy nhất).</li>
  <li><b>Guard Condition (Điều kiện cảnh giới):</b> điều kiện gắn với chuyển dịch, viết trong ngoặc vuông (ví dụ: sau <i>Đo nhiệt độ</i>, nhánh <code>[quá lạnh]</code> → <i>Đốt nóng</i>, nhánh <code>[quá nóng]</code> → <i>Làm lạnh</i>); chuyển dịch chỉ được thực hiện khi guard thỏa mãn.</li>
  <li><b>Synchronization Bars (Thanh đồng bộ):</b> <b>Fork (Chạc)</b> mở các nhánh hoạt động song song; <b>Join (Chụm)</b> đóng/đồng bộ các nhánh song song. <i>Quy tắc quan trọng:</i> khi một nhánh đi vào một chạc (fork) thì phải đi ra từ một chụm (join). Ví dụ slide 41: sau <i>Đo nhiệt độ</i> <code>[quá nóng]</code> mở thanh fork cho <i>Ngừng đốt nóng</i> và <i>Làm thoáng</i> chạy song song rồi gộp lại ở thanh join.</li>
  <li><b>Pool (Phân vùng) và Swimlane (Phân tuyến):</b> tổ chức hoạt động theo nhóm vai trò/đối tượng/phòng ban (WHO, WHERE, WHEN, WHAT). <i>Pool</i> đại diện một hay nhóm đối tượng liên quan; <i>Swimlane</i> phân chia làn dọc/ngang cho từng vai trò. Ví dụ slide 43 có 5 làn: <i>Bộ phận bán hàng</i> (Tiếp nhận đơn hàng) → <i>Kỹ thuật</i> (Tạo đặc tả đơn hàng) → <i>Cung ứng</i> (Chuẩn bị nguyên liệu) → <i>Sản xuất</i> (Chuẩn bị máy móc) → <i>Phòng kế hoạch</i> (Lập kế hoạch sản xuất).</li>
</ul>

<div class="th-thm">
  <p><b>Vai trò của Activity Diagram trong OOAD (Slide 44):</b> (1) <i>Use Case Realization</i> (mô tả chi tiết kịch bản phức tạp); (2) <i>Parallel Processing</i> (Fork/Join); (3) <i>Swimlanes</i> (phân định trách nhiệm theo actor/vai trò/đối tượng); (4) <i>Object Flow</i> (cách dữ liệu/đối tượng được tạo, thay đổi, sử dụng).</p>
  <p><b>3 cách kết hợp Activity Diagram và BPMN (Slide 45):</b> (1) <i>Theo cấp bậc</i> (quy trình lớn dùng BPMN, chi tiết bên trong một swimlane dùng Activity Diagram); (2) <i>Song song</i> (cùng mô tả các khía cạnh khác nhau); (3) <i>Theo mục đích</i> (cần đơn giản và tích hợp UML → Activity Diagram; quy trình nghiệp vụ phức tạp, tự động hóa, chuẩn quốc tế → BPMN).</p>
</div>

<div class="th-note">
  <p><i>Lưu ý thuật ngữ gốc:</i> Slide 41 viết “synchonization bars” (đúng là <i>synchronization bars</i>). Slide 42 và 44 dùng cả “phân tuyến (swimlane)” và “làn bơi (swimlanes)”.</p>
</div>`,
      visual: null
    },
    {
      heading: "4.5. Các kỹ thuật mở rộng: DFD, Event Modeling và Function–Data (Slide 46–60)",
      bodyHtml: `<p><b>Phân nhóm 10 kỹ thuật Functional Modeling (Slide 47):</b></p>
<ul>
  <li><b>Core (5):</b> Functional Decomposition, Use Case, Context Diagram, Functional Flow, Activity Diagram.</li>
  <li><b>Nên biết (3):</b> DFD, Event Modeling, Function–Data mapping.</li>
  <li><b>Mở rộng (2):</b> Function Point Analysis, Process Specification.</li>
</ul>

<div class="th-def">
  <p><b>6. DFD — Data Flow Diagram và Structured Analysis (SA) (Slide 48–50, 60):</b> Structured Analysis là phương pháp kinh điển hướng <i>function + process + data-flow</i>, nhìn hệ thống như tập các process biến đổi input thành output qua các dòng dữ liệu. Bộ công cụ gồm DFD và Functional Flow Block Diagram. <b>4 thành phần cơ bản của DFD:</b> (1) <b>Process / Function</b> (tiến trình/chức năng), (2) <b>Data Flow</b> (luồng dữ liệu), (3) <b>Data Store</b> (kho lưu trữ dữ liệu), (4) <b>External Entity</b> (thực thể ngoài). Slide 60 lưu ý: DFD có nhiều cấp độ nhưng <b>đến cấp độ 3</b> là đủ để hiểu bất kỳ hệ thống nào.</p>
  <pre><code>SYSTEM → FUNCTIONS / PROCESSES → SUB-PROCESSES → DATA FLOWS → DATA STORES</code></pre>
</div>

<div class="th-note">
  <p><b>Góc nhìn OOAD đối với SA/DFD (Slide 48, 50):</b> OOAD không khuyến khích mô hình luồng chức năng top-down truyền thống vì nếu chỉ làm Functional Modeling trong OOAD, hệ thống dễ chạy theo hướng thủ tục (<i>Procedural</i>) trá hình dưới cái mác đối tượng. Activity Modeling giúp ép chức năng tuân theo nguyên tắc hướng đối tượng (tính đóng gói và phân định trách nhiệm).</p>
</div>

<div class="th-def">
  <p><b>7. Event Modeling — Từ User-Driven sang Event-Driven (Slide 51–58):</b> Functional Modeling truyền thống xoay quanh hành động người dùng (<i>user-driven</i>). Event Modeling mở rộng sang <i>event-driven</i>: mô hình hóa theo dòng chảy sự kiện theo thời gian, tách biệt bên phát và bên tiêu thụ.</p>
  <ul>
    <li><b>3 lợi ích:</b> <i>Decoupling</i> (tách rời các service), <i>Hiệu năng cao</i> (xử lý bất đồng bộ, giảm độ trễ, chịu tải lớn), <i>Khả năng mở rộng</i> (thêm Consumer mới mà không sửa Producer).</li>
    <li><b>4 thành phần chính:</b> <b>Event</b> (thay đổi trạng thái có ý nghĩa nghiệp vụ, ví dụ <code>OrderCreated</code>, <code>PaymentReceived</code>), <b>Producer</b> (bên phát hiện và gửi sự kiện), <b>Consumer</b> (bên lắng nghe và xử lý bất đồng bộ), <b>Message Broker</b> (trung chuyển điều phối để Producer và Consumer không biết trực tiếp nhau).</li>
  </ul>
</div>

<p><b>Quy trình Event Modeling 4 bước (Slide 57):</b> (1) Xác định các sự kiện kinh doanh quan trọng → (2) Xác định phản ứng/hành động cần thiết của hệ thống → (3) Xác định Use Case từ phản hồi (ví dụ: sự kiện “khách hàng đặt hàng” → UC “Xử lý đơn hàng”) → (4) Xác định các Actor kích hoạt hoặc tham gia.</p>

<p><b>5 nhược điểm của Event Modeling (Slide 58):</b> (1) Độ phức tạp lớn, dễ quá tải/liệt kê dư thừa; (2) Yêu cầu kinh nghiệm nghiệp vụ để nhận diện sự kiện ngầm/trạng thái; (3) Khó giao tiếp với người dùng không chuyên vì trừu tượng; (4) Khó gỡ lỗi và quan sát (<i>Debugging &amp; Observability</i>); (5) Rủi ro trùng lặp hoặc lặp vô hạn (<i>Event Loops &amp; Duplication</i>).</p>

<details class="th-ex">
  <summary>Ví dụ Event Modeling: Hệ thống thu phí dịch vụ và Mua sắm trực tuyến (Slide 55–56)</summary>
  <div class="th-ex-body">
    <p><b>Hệ thống thu phí dịch vụ (Slide 55):</b></p>
    <ul>
      <li><i>Sự kiện nội bộ (thời gian/trạng thái):</i> “Đến thời gian gửi báo cáo tổng hợp” → UC <i>Gửi báo cáo tổng hợp</i>; “Đến thời gian nhắc nộp phí dịch vụ” → UC <i>Nhắc nộp phí dịch vụ</i>; “Lưu lượng sử dụng cao bất thường” → UC <i>Gửi cảnh báo</i>.</li>
      <li><i>Sự kiện ngoại (External):</i> “Khách hàng thanh toán hóa đơn” → UC <i>Tiếp nhận thanh toán</i>; “Khách hàng thực hiện một giao dịch” → UC <i>Xử lý giao dịch</i>; “Khách hàng thay đổi địa chỉ” → UC <i>Quản lý hồ sơ khách hàng</i>.</li>
    </ul>
    <p><b>Hệ thống mua sắm trực tuyến (Slide 56):</b></p>
    <ul>
      <li><i>External Event:</i> Khách hàng nhấp “Thêm vào giỏ hàng” → thêm sản phẩm vào giỏ; nhấp “Thanh toán” → xử lý thanh toán và hoàn tất đơn hàng.</li>
      <li><i>Temporal Event:</i> Đến hạn báo cáo hàng tháng → tạo báo cáo bán hàng hàng tháng.</li>
      <li><i>Actors:</i> Khách hàng, Hệ thống, Quản trị viên. <i>Use Cases:</i> Thêm mặt hàng vào giỏ hàng, Xử lý đơn hàng, Tạo báo cáo bán hàng.</li>
      <li><i>Quan hệ:</i> <code>Process Order &lt;&lt;include&gt;&gt; Process Payment</code>; và nhánh mở rộng xử lý thanh toán thất bại (<code>failed payment</code>) <code>&lt;&lt;extend&gt;&gt;</code> <code>Process Order</code>.</li>
    </ul>
  </div>
</details>

<div class="th-note">
  <p><b>Đính chính errata Slide 56:</b> Slide gốc ghi <code>Process Order &lt;&lt;extent&gt;&gt; failed payment</code> và dịch Temporal Event là “sự kiện tạm thời”. Chuẩn xác theo UML là <b><code>&lt;&lt;extend&gt;&gt;</code></b> (quan hệ mở rộng — mũi tên nét đứt trỏ <i>từ Use Case mở rộng về Use Case cơ sở</i>, ngược chiều với <code>&lt;&lt;include&gt;&gt;</code> trỏ từ base sang included). Thuật ngữ <i>Temporal Event</i> nên dịch chuẩn là <b>Sự kiện theo thời gian</b>.</p>
</div>

<div class="th-def">
  <p><b>8. Function ↔ Data Mapping (Slide 59):</b> Hệ thống thông tin luôn xử lý dữ liệu; do đó cần xem xét function nào tạo, đọc, cập nhật hoặc sử dụng dữ liệu nào (điểm nối sang Structural/Data Modeling). Phân tích này giúp phát hiện 4 lỗ hổng: (1) Function thiếu data; (2) Data không có function sử dụng; (3) Function tạo dữ liệu nhưng không có nơi lưu; (4) Quyền cập nhật dữ liệu không rõ.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Loại sự kiện", "Nguồn kích hoạt", "Ví dụ trên slide (Slide 54)"],
        rows: [
          ["External Event (Sự kiện bên ngoài)", "Xảy ra bên ngoài phạm vi hệ thống, thường do tác nhân ngoài khởi xướng.", "Khách hàng đặt hàng."],
          ["Temporal Event (Sự kiện theo thời gian)", "Xảy ra tự động khi đạt đến một thời điểm hoặc khoảng thời gian nhất định.", "Cuối tháng kích hoạt tạo báo cáo lương."],
          ["State Event (Sự kiện trạng thái)", "Nội bộ, kích hoạt khi điều kiện hoặc ngưỡng dữ liệu bên trong hệ thống được đáp ứng.", "Lượng hàng tồn kho giảm kích hoạt thông báo đặt hàng lại tự động."]
        ],
        caption: "Phân loại 3 loại sự kiện trong Event Modeling (Slide 54)"
      }
    },
    {
      heading: "4.6. Khung phân tích AS-IS → TO-BE → System Functions (Slide 61–73)",
      bodyHtml: `<p><b>Lỗi phổ biến:</b> nhìn vào một hệ thống rồi liệt kê hàng loạt chức năng mà không giải thích được <i>tại sao chức năng đó tồn tại</i>. Functional Modeling yêu cầu đi ngược từ nghiệp vụ theo quy trình 4 bước: <b>AS-IS → Problems/Gaps → TO-BE → System Functions</b>. Mọi System Function phải trả lời được: nó giải quyết vấn đề nào, hỗ trợ thay đổi nào trong TO-BE, phục vụ hoạt động nào và ai dùng nó.</p>

<ul>
  <li><b>AS-IS (Hiện tại):</b> mô tả quy trình nghiệp vụ hiện đang vận hành (kể cả thủ công, không chỉ phần mềm cũ). Cần ghi nhận 7 yếu tố: <i>Actors, Activities, Information, Decisions, Tools/Documents, Sequence, các điểm phụ thuộc con người</i>.</li>
  <li><b>Problems / Gaps (Vấn đề / Khoảng trống):</b> chỉ ra điểm nghẽn và lý do kém hiệu quả. <b>Tuyệt đối không bỏ qua bước này</b> — nhảy thẳng từ AS-IS sang chức năng sẽ chỉ tạo ra hệ thống <i>“số hóa quy trình cũ”</i>.</li>
  <li><b>TO-BE (Tương lai):</b> <b>không đơn giản là “AS-IS + máy tính”</b>. TO-BE là quy trình được thiết kế lại để đạt Business Need. Nó có thể: <i>Remove activity, Add activity, Automate activity, Change responsibility, Change sequence, Add validation/decision, Integrate information</i>.</li>
  <li><b>TO-BE → System Responsibility → System Functions:</b> xác định System Boundary và trách nhiệm (không phải mọi hoạt động TO-BE đều là System Function). Sau đó gom nhóm các System Functions theo User Goal để tạo thành System Use Cases (<b>TO-BE → System Functions → Group by User Goal → System Use Cases</b>).</li>
</ul>

<div class="th-thm">
  <p><b>Chuỗi biến đổi đầy đủ (Slide 71, 73):</b> <i>“System không chỉ automate AS-IS; nó có thể enable TO-BE.”</i></p>
  <pre><code>AS-IS → Pain Points → Business Needs → Business Goals → TO-BE
  → System Responsibility → System Functions → Functional Decomposition → Functional Model

Ở góc độ Requirements Engineering:
AS-IS → Problem → Need → Goal → TO-BE
  → Business Requirements → System Requirements → System Functions</code></pre>
</div>

<p><b>5 cách tiếp cận xác định System Functions hiệu quả (Slide 72):</b></p>
<ul>
  <li><b>Eliminate (Loại bỏ):</b> loại bỏ hoàn toàn bước thủ công nào (ví dụ: bỏ in ấn giấy tờ nhờ lưu trữ Cloud).</li>
  <li><b>Automate (Tự động hóa):</b> chuyển hành động lặp đi lặp lại cho hệ thống tự làm.</li>
  <li><b>Integrate (Tích hợp):</b> kết nối bên thứ ba để luồng dữ liệu không bị đứt gãy.</li>
  <li><b>Control (Kiểm soát &amp; Bảo mật):</b> đảm bảo an toàn và đúng đắn (phân quyền người dùng, lưu nhật ký Audit Trail).</li>
  <li><b>Simplified (Đơn giản hóa):</b> tinh gọn thao tác và quy trình.</li>
</ul>

<div class="th-note">
  <p><i>Lưu ý thuật ngữ Slide 72:</i> slide ghi “Phân quyền user - Decentralization”; thuật ngữ chuẩn xác trong bảo mật phần mềm cho phân quyền truy cập là <i>Authorization / Access Control</i> (còn Decentralization là phi tập trung hóa).</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["AS-IS (Thủ công — Slide 64–65)", "Vấn đề / Gap (Slide 65)", "TO-BE (Slide 67–68)", "Loại thay đổi"],
        rows: [
          ["Pet Owner gọi điện cho Receptionist", "Phụ thuộc Receptionist", "Owner tự xem lịch trực tuyến", "Self-service"],
          ["Receptionist kiểm tra lịch Excel", "Chậm, dễ sai", "System tự kiểm tra lịch trống", "Automation"],
          ["Ghi lịch thủ công vào Excel", "Dễ xung đột (conflict)", "System lưu booking", "Digitalization"],
          ["Trao đổi thủ công với Doctor", "Nhiều handoff", "Chọn trực tiếp Doctor / Time Slot", "Direct interaction"],
          ["Gọi lại xác nhận cho Owner", "Chậm xác nhận", "System gửi confirmation", "Automation"],
          ["Nhắc lịch thủ công", "Dễ quên, tốn công", "System gửi automatic reminder", "Automation"]
        ],
        caption: "Case study chuyển đổi AS-IS → Problems → TO-BE cho Pet Clinic (Slide 64–68)"
      }
    },
    {
      heading: "4.7. Phân biệt Business Use Case (BUC), System Use Case (SUC) và Scenario (Slide 74–86)",
      bodyHtml: `<p><b>Tại sao phải phân biệt BUC và SUC? (Slide 75):</b> Cả hai đều biểu diễn luồng công việc nhưng ở hai cấp độ khác nhau — <b>BUC thuộc thế giới kinh doanh</b>, <b>SUC thuộc thế giới công nghệ/hệ thống</b>. Nhầm lẫn gây 3 rủi ro: (1) bỏ qua bức tranh lớn của doanh nghiệp; (2) thiếu yêu cầu phi chức năng hoặc quy tắc nghiệp vụ quan trọng; (3) phát triển sai hướng, không giải quyết được vấn đề kinh doanh.</p>

<pre><code>[ Business Requirement ] ───► [ Business Use Case (BUC) ]
           │                              │
           ▼                              ▼
[ System Requirement ]   ───► [ System Use Case (SUC) ]</code></pre>

<details class="th-ex">
  <summary>Ví dụ 1: Ứng dụng giao đồ ăn (Slide 78) — Cấu trúc Use Case</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>System:</b> Ứng dụng giao đồ ăn di động.</li>
      <li><b>Primary Actor:</b> Khách hàng đặt bữa ăn.</li>
      <li><b>Goal:</b> Đặt hàng và nhận bữa ăn thành công từ nhà hàng.</li>
      <li><b>Scenario:</b> (1) User chọn nhà hàng và bữa ăn → (2) Đặt đơn qua ứng dụng → (3) Thanh toán trực tuyến hoặc khi giao hàng → (4) Ứng dụng chuyển đơn vào hệ thống nội bộ nhà hàng → (5) Nhân viên nhà hàng nhận và xử lý điện tử → (6) Chuẩn bị, đóng gói và giao hàng.</li>
    </ul>
  </div>
</details>

<details class="th-ex">
  <summary>Ví dụ 2: Chuỗi BUC → Requirement → SUC trong Hệ thống Thư viện (Slide 79, 82–83)</summary>
  <div class="th-ex-body">
    <p><b>1. Business Use Case (BUC):</b> “Quản lý mượn/trả sách” — trả lời doanh nghiệp cần đạt mục tiêu gì, liên quan con người và tổ chức, chưa bàn công nghệ.</p>
    <p><b>2. Requirement (Functional &amp; Non-functional):</b> “Hệ thống phải cho phép kiểm tra tình trạng sách, ghi nhận thông tin mượn sách và cập nhật số lượng.”</p>
    <p><b>3. System Use Case (SUC):</b></p>
    <ul>
      <li><b>Tên Use Case:</b> Ghi nhận thông tin mượn sách.</li>
      <li><b>Actor:</b> Thủ thư.</li>
      <li><b>Pre-condition:</b> Sách phải còn trong kho.</li>
      <li><b>Steps:</b> (1) Thủ thư nhập mã sách, mã bạn đọc → (2) Hệ thống kiểm tra tình trạng sách → (3) Nếu hợp lệ, hệ thống ghi nhận giao dịch và cập nhật trạng thái sách → (4) Hệ thống in phiếu mượn và lưu log giao dịch.</li>
    </ul>
  </div>
</details>

<div class="th-def">
  <p><b>4 thành phần biến Use Case thành chuỗi hoạt động trong Scenario (Slide 86):</b></p>
  <ul>
    <li><b>Sequence (Trình tự):</b> sắp xếp các bước theo thứ tự logic từ bắt đầu đến kết thúc (nhập thông tin → nhấn xác nhận → hệ thống xử lý).</li>
    <li><b>Conditions (Điều kiện):</b> điều kiện tiên quyết (<i>pre-condition</i>) và kết quả sau khi hoàn thành (<i>post-condition</i>).</li>
    <li><b>Alternative paths (Luồng thay thế / Ngoại lệ):</b> sai mật khẩu, mất kết nối mạng, hết hàng trong giỏ.</li>
    <li><b>System responses (Phản hồi của hệ thống):</b> hiển thị lỗi, chuyển hướng trang, pop-up thành công.</li>
  </ul>
</div>

<div class="th-note">
  <p><i>Lưu ý về nguồn slide:</i> Slide 77 (minh họa sơ đồ BUC) và Slide 85 không có văn bản trích xuất. Một số tiêu đề (Slide 75, 76, 79) viết “User case” — thuật ngữ chuẩn là <i>Use Case</i>.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí", "Business Use Case (BUC)", "System Use Case (SUC)"],
        rows: [
          ["Câu hỏi trả lời", "Doanh nghiệp cần làm gì? (What / Goal tổ chức)", "Hệ thống phải hỗ trợ ra sao? (How phần mềm thực hiện)"],
          ["Cấp độ / Góc nhìn", "Mức tổ chức / kinh doanh, chưa bàn công nghệ", "Mức kỹ thuật / phần mềm, đủ để thiết kế và lập trình"],
          ["Tác nhân (Actors)", "Đối tượng nghiệp vụ, con người, tổ chức", "System actors: người dùng, hệ thống khác, thiết bị…"],
          ["Mức độ trừu tượng", "Cao hơn, tổng quan", "Thấp hơn, chi tiết hơn"],
          ["Ví dụ Thư viện", "Quản lý mượn/trả sách; Quản lý đăng ký thành viên", "Kiểm tra tình trạng sách; Ghi nhận thông tin mượn; Tạo tài khoản thành viên"]
        ],
        caption: "So sánh Business Use Case (BUC) và System Use Case (SUC) (Slide 75–84)"
      }
    },
    {
      heading: "4.8. Kiểm tra chất lượng Mô hình chức năng và Checklist (Slide 87–88)",
      bodyHtml: `<div class="th-thm">
  <p><b>Đảm bảo chất lượng trước khi sang Structural và Behavioral Modeling:</b> Một mô hình chức năng đẹp về hình thức chưa chắc đúng về mặt phân tích. Functional Model phải được kiểm chứng như một <i>model</i> chứ không chỉ kiểm tra cú pháp (<i>syntax</i>) của biểu đồ.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Tiêu chí kiểm tra", "Câu hỏi thẩm định chất lượng (Slide 88)"],
        rows: [
          ["Completeness (Đầy đủ)", "Có requirement nào chưa được support không?"],
          ["Consistency (Nhất quán)", "Các model có mâu thuẫn với nhau không?"],
          ["Correctness (Đúng đắn)", "Function có đúng trách nhiệm của system không?"],
          ["Decomposition (Phân rã)", "Function có được phân rã ở mức hợp lý không (không quá thô, không quá vụn)?"],
          ["Boundary (Ranh giới)", "Có function nào thực ra thuộc môi trường bên ngoài (external environment) không?"],
          ["Traceability (Truy xuất)", "Mỗi function quan trọng có requirement/goal tương ứng không?"],
          ["Data consistency (Nhất quán dữ liệu)", "Function có input/output hợp lý và đầy đủ không?"]
        ],
        caption: "Checklist 7 tiêu chí kiểm tra chất lượng Functional Model (Slide 88)"
      }
    }
  ],
  examTraps: [
    "Nhầm Business Function = System Function hoặc ánh xạ 1–1 từng bước Business Process/BPMN thành System Function: phải đi qua phân rã, automation mapping và xác định trách nhiệm hệ thống (System Responsibility).",
    "Nhầm Button/Menu hoặc Requirement với System Function: Button chỉ là UI control kích hoạt chức năng; Requirement nói hệ thống cần đạt điều gì, Function cụ thể hóa hệ thống phải làm việc gì.",
    "Phân rã quá sớm (còn mơ hồ) hoặc quá sâu (biến thành thao tác truy vấn DB kỹ thuật vụn vặt); Function Tree không thể hiện thứ tự thời gian — phải bổ sung Functional Flow hoặc Activity Diagram.",
    "Nhầm chiều và chính tả UML Use Case: Slide 56 viết sai &lt;&lt;extent&gt;&gt; — chuẩn UML là &lt;&lt;extend&gt;&gt; (mũi tên trỏ từ ca mở rộng về ca cơ sở), còn &lt;&lt;include&gt;&gt; trỏ từ ca cơ sở sang ca được bao gồm.",
    "Trong Activity Diagram, nhánh hoạt động đi vào một thanh chạc (Fork) thì phải đi ra từ một thanh chụm (Join); phân biệt Decision/Merge (chọn/gộp luồng theo guard) với Fork/Join (song song/đồng bộ).",
    "Nhảy thẳng từ AS-IS sang chức năng mà bỏ qua Problems/Gaps sẽ tạo ra hệ thống chỉ số hóa quy trình cũ; TO-BE không phải là “AS-IS + máy tính”.",
    "Nhầm Business Use Case (BUC — mức nghiệp vụ/tổ chức) với System Use Case (SUC — mức tương tác hệ thống phần mềm)."
  ]
});
