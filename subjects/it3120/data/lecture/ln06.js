window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 6,
  title: "Mô hình hóa hành vi",
  slide: "Slide L06 · Đầy đủ",
  pages: "102 slides",
  shortChapter: 6,
  quizChapter: 6,
  summary: "Toàn bộ nội dung Bài 6 (Behavioral Modeling — Mô hình hóa hành vi): bản chất động của hệ thống, phân biệt System Behavior (Black-box) và Object Behavior (White-box), 4 góc nhìn phân tích (Scenario, Interaction, State, Event); khung Discover → Represent → Realize với 6 kỹ thuật khám phá hành vi (Scenario, Event, Interaction, Workflow, State &amp; Lifecycle, Responsibility Analysis); các UML Behavioral Diagrams gồm Sequence Diagram (Lifeline, Execution Occurrence, Synchronous/Asynchronous/Return), Communication Diagram (Links, đánh số Dewey, guard, iteration), Activity Diagram, State Machine Diagram (State, Transition, Guard, Action) cùng quy tắc kiểm tra chéo nhất quán; sơ đồ nâng cao Timing Diagram và Interaction Overview Diagram (IOD); Case Study hoàn chỉnh Pet Clinic — Book Appointment từ Use Case Specification → SSD → Sequence → Communication → IOD → Timing; hiện thực hóa hành vi thành Detailed Class Design và Method Specification.",
  sections: [
    {
      heading: "6.1. Bản chất Behavioral Modeling và 4 góc nhìn phân tích (Slide 1–13)",
      bodyHtml: `<p>Sau Bài 6, sinh viên hiểu bản chất Behavioral Modeling (<i>Khám phá → Biểu diễn → Thiết kế</i>), chọn và xây dựng đúng các sơ đồ Sequence, Communication, Activity, State Machine, SSD, và chuyển mô hình hành vi thành các Operation/Method trong Detailed Design.</p>

<div class="th-def">
  <p><b>System Behaviour và Behavioral Model (Slide 3–6):</b> Trong hệ thống thực tế, các đối tượng không tồn tại biệt lập mà hợp tác như một xã hội thu nhỏ. <b>System Behaviour</b> mang tính phát sinh (<i>emergent</i> — System thinking): được tạo bởi cấu trúc toàn hệ thống chứ không chỉ từng bộ phận riêng lẻ. <b>Behavioral Model</b> mô tả hành vi động (<i>dynamic behavior</i>): cách hệ thống phản ứng với sự kiện, thực hiện hoạt động và tương tác với môi trường.</p>
  <p><b>6 thành phần chính:</b> <i>Actor</i> (ai tương tác), <i>Event</i> (gì kích hoạt), <i>Input</i> (dữ liệu nhận), <i>Processing</i> (phản ứng/xử lý), <i>Output</i> (kết quả trả về), <i>Condition</i> (điều kiện ảnh hưởng).</p>
  <p><b>Liên kết 3 mô hình:</b> Functional Model (<i>hệ thống làm gì?</i>) + Structural Model (<i>những gì tồn tại?</i>) + Behavioral Model (<i>thực hiện và phản ứng như thế nào?</i>) → hệ thống có hành vi kiểm chứng được.</p>
</div>

<div class="th-thm">
  <p><b>Phân biệt System Behavior và Object Behavior (Slide 7):</b></p>
  <ul>
    <li><b>System Behavior (Black-box — Hộp đen):</b> không quan tâm cấu tạo đối tượng bên trong. Ví dụ: <code>Pet Owner → Pet Clinic System → Booking Result</code> (<i>Receive request – Process – Return response</i>).</li>
    <li><b>Object Behavior (White-box — Hộp trắng):</b> quan tâm các đối tượng bên trong phối hợp thế nào. Ví dụ: <code>UI → Controller → Schedule Service → Appointment → Notification Service</code>.</li>
  </ul>
</div>

<p><b>Lưu ý từng góc nhìn phân tích (Slide 9–13):</b></p>
<ul>
  <li><b>Scenario-Based:</b> <code>Requirement → Use Case → Scenario → Behavioral Model</code>.</li>
  <li><b>Interaction-Based:</b> <code>Actor/Event → Action → Interaction → State Change → Result</code>. Thứ tự thông điệp quyết định logic (gửi sai thứ tự → kết quả sai).</li>
  <li><b>State-Based:</b> áp dụng cho đối tượng có vòng đời chặt chẽ phụ thuộc quá khứ (ví dụ <code>Order</code>: <i>Chờ thanh toán → Đã thanh toán → Đang giao → Thành công</i>; không thể giao hàng nếu chưa thanh toán).</li>
  <li><b>Event-Driven:</b> các thành phần độc lập (<i>decoupled</i>) phản ứng thời gian thực. Ví dụ khi đơn hàng chuyển sang “Đã thanh toán” (Event), hệ thống phát thông báo để SMS, kho hàng (giảm tồn kho) và vận chuyển (lấy hàng) cùng tự động kích hoạt.</li>
</ul>
<pre><code>Requirement → Situation → Event → Behavior → Interaction / State → Result</code></pre>
<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Slide 5 có lỗi chính tả “Đingh nghĩa”.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Góc nhìn phân tích", "Câu hỏi trọng tâm", "Phương pháp tiếp cận"],
        rows: [
          ["Process / Workflow", "Công việc diễn ra theo trình tự nào?", "Scenario-Based Analysis"],
          ["Interaction", "Các objects/components trao đổi thế nào?", "Interaction-Based Analysis"],
          ["State", "Object thay đổi trạng thái ra sao?", "State-Based Analysis"],
          ["Event", "Điều gì kích hoạt hành vi?", "Event-Driven Analysis"]
        ],
        caption: "4 góc nhìn phân tích Behavioral Modeling (Slide 8)"
      }
    },
    {
      heading: "6.2. Khung Discover → Represent → Design và 6 kỹ thuật khám phá hành vi (Slide 14–31)",
      bodyHtml: `<div class="th-thm">
  <p><b>Không bắt đầu bằng UML! (Slide 15–16):</b> UML chỉ là ngôn ngữ biểu diễn. Trước khi hỏi <i>“Dùng Sequence hay Activity Diagram?”</i>, phải khám phá behavior thực sự theo khung: <b><code>Discover Behavior → Represent Behavior → Design Behavior</code></b>. Sáu kỹ thuật dưới đây cùng nhìn <i>một behavior</i> từ các góc khác nhau:</p>
</div>

<ul>
  <li><b>Kỹ thuật 1 — Scenario Analysis (<i>Chuyện gì xảy ra?</i>) (Slide 17–19):</b> biến yêu cầu khái quát thành câu chuyện cụ thể theo cấu trúc <code>Actor → Goal → Trigger → Main Flow → Alternative Flow → Exception → Result</code>. Từ scenario trích xuất <b>6 loại Behavior Candidates</b>: <i>Action</i> (<code>Submit Booking</code> — ví dụ hành vi hệ thống: <code>Check Availability, Create Appointment, Send Confirmation</code>), <i>Event</i>, <i>Interaction</i>, <i>Decision</i> (<code>[Available?]</code>), <i>State Change</i> (<code>Pending → Confirmed</code>), <i>Result</i>.</li>
  <li><b>Kỹ thuật 2 — Event Analysis (<i>Điều gì kích hoạt?</i>) (Slide 20–22):</b> hành vi không tự xuất hiện mà cần sự kiện kích hoạt: <code>EVENT → SYSTEM RESPONSE</code> (ví dụ: <i>Doctor confirms → Update Appointment</i>; <i>Payment succeeds → Mark as Paid</i>; <i>Appointment time arrives → Start Appointment</i>). Một phản hồi thường mở ra chuỗi phản hồi tiếp theo (<code>Doctor confirms → Update Status → Save → Send Notification → Update Patient View</code>) — tạo cầu nối sang Interaction Analysis.</li>
  <li><b>Kỹ thuật 3 — Interaction Analysis (<i>Ai tương tác với ai?</i>) (Slide 23–25):</b>
    <ul>
      <li><i>Khám phá Participants:</i> dùng phép thử loại bỏ — <i>“Nếu participant này biến mất, behavior còn thực hiện được không?”</i>.</li>
      <li><i>Khám phá Messages:</i> mỗi message phân tích theo 5 thuộc tính: <b>Sender, Receiver, Purpose, Information, Expected Result</b> (ví dụ: <code>Patient → requestBooking() → Appointment Service → checkAvailability() → Doctor Schedule → availability → Appointment Service → createAppointment() → Appointment → sendConfirmation() → Notification Service</code>).</li>
    </ul>
  </li>
  <li><b>Kỹ thuật 4 — Workflow Analysis (<i>Công việc diễn ra thế nào?</i>) (Slide 26–27):</b> tập trung vào <b>5 mẫu logic điều khiển (Control Logic Patterns)</b>: <i>Sequence</i> (<code>A → B → C</code>), <i>Decision</i> (<code>A → [Condition] → B / C</code>), <i>Loop</i> (<code>A → B → check → quay lại A</code>), <i>Parallel</i> (<code>A → B và C đồng thời → D</code>), và <i>Exception</i> (<code>A → B → lỗi → Exception Handling</code>).</li>
  <li><b>Kỹ thuật 5 — State &amp; Lifecycle Analysis (<i>Đối tượng thay đổi thế nào?</i>) (Slide 28–29):</b> mô tả chuyển trạng thái <code>Current State + Event → New State</code> (hoặc chi tiết <code>Trigger → Guard → Action → New State</code>). <b>Ngộ nhận thường gặp:</b> cho rằng <code>Appointment.status = Confirmed</code> là đủ — sai! <i>State không chỉ là thuộc tính dữ liệu mà quyết định hành vi nào được phép xảy ra</i> (ví dụ: nếu <code>Appointment = Completed</code> thì không cho phép <i>Cancel Appointment</i>).</li>
  <li><b>Kỹ thuật 6 — Responsibility Analysis (<i>Ai chịu trách nhiệm?</i>) (Slide 30–31):</b> gán hành vi về đúng đối tượng để tránh class quá lớn, service ôm việc, logic đặt sai chỗ và phụ thuộc chéo.</li>
</ul>

<pre><code>Chuỗi chuyển đổi từ Analysis đến Design (Slide 31):
Scenario → Event → Interaction → Workflow → State → Responsibility → Behavior → Operation</code></pre>`,
      visual: null
    },
    {
      heading: "6.3. Sequence Diagram và Communication Diagram (Slide 32–50)",
      bodyHtml: `<p>Trong UML, khái niệm behavior được tổ chức quanh 3 nhóm chính: <b>Activities</b>, <b>State Machines</b>, và <b>Interactions</b> (gồm <i>Sequence</i>, <i>Communication</i>, <i>Timing</i>, và <i>Interaction Overview Diagram</i>).</p>

<div class="th-def">
  <p><b>Sequence Diagram (Biểu đồ trình tự) (Slide 36–43):</b> <code>Participants + Messages + Time Order</code> — trả lời: <i>Who starts? Who receives? Who collaborates? In what order?</i> (Participant → Lifeline; Behavior → Message; Time order → Vertical sequence).</p>
  <ul>
    <li><b>Actor:</b> đặt phía trên cùng bên trái sơ đồ.</li>
    <li><b>Object:</b> đặt trên cùng bên phải Actor, ký hiệu <code>tên_đối_tượng:TênLớp</code>.</li>
    <li><b>Lifeline (Đường sống):</b> đường nét đứt thẳng đứng bên dưới actor/object biểu thị sự tồn tại theo thời gian.</li>
    <li><b>Execution Occurrence (Activation bar):</b> hình chữ nhật hẹp trên lifeline biểu thị khoảng thời gian đối tượng đang gửi/nhận thông điệp (đang hoạt động).</li>
  </ul>
  <p><b>3 loại Message (Thông điệp) (Slide 39):</b></p>
  <ul>
    <li><b>Synchronous (Đồng bộ):</b> người gửi đợi phản hồi; đường <b>nét liền</b>, đầu mũi tên <b>tam giác đặc</b> (<code>───▶</code>).</li>
    <li><b>Asynchronous (Bất đồng bộ):</b> người gửi không đợi phản hồi trước khi chạy lệnh kế tiếp; theo chuẩn UML 2.x là đường <b>nét liền</b>, đầu mũi tên <b>mở</b> (<code>───&gt;</code>).</li>
    <li><b>Return / Reply (Trả về):</b> dữ liệu phản hồi; đường <b>nét đứt</b>, đầu mũi tên <b>mở</b> (<code>- - -&gt;</code>).</li>
  </ul>
</div>

<div class="th-note">
  <p><b>Đính chính errata quan trọng trên Slide 39:</b> Slide gốc mô tả Asynchronous là mũi tên nét đứt <code>(--&gt;)</code> và Synchronous là mũi tên đặc <code>(-&gt;)</code>. Theo chuẩn <b>UML 2.x chính thức</b>, chỉ có <b>Return/Reply</b> dùng đường <i>nét đứt</i> (<code>&lt;--</code>), còn cả <b>Synchronous</b> (đầu tam giác đặc) và <b>Asynchronous</b> (đầu mũi tên mở/vành) đều dùng đường <i>nét liền</i>. Khi thi vẽ hoặc trắc nghiệm UML chuẩn cần bám đúng ký pháp UML 2.x.</p>
</div>

<p><b>Vai trò mở rộng của Sequence Diagram (Slide 40–43):</b> có thể khởi đầu từ Event Analysis (bệnh nhân gửi đặt lịch → UI nhận → Service xác thực → Schedule kiểm tra → Appointment tạo → Notification gửi xác nhận), giúp phân bổ responsibility (ví dụ <code>AppointmentService</code> gọi <code>ScheduleService.checkAvailability()</code>) và ánh xạ trực tiếp sang code.</p>

<div class="th-def">
  <p><b>Communication Diagram (Sơ đồ giao tiếp) (Slide 44–50):</b> <code>Objects/Participants + Links + Messages</code>. Nếu Sequence Diagram nhấn mạnh <i>thứ tự thời gian</i>, thì Communication Diagram nhấn mạnh <b>cấu trúc cộng tác</b> (“ai đang nói chuyện với ai”).</p>
  <ul>
    <li><b>Objects (Lifelines):</b> hình chữ nhật biểu thị các bên tham gia.</li>
    <li><b>Links:</b> đường liên kết/đường dẫn giao tiếp giữa các đối tượng (tương tự Object Diagram).</li>
    <li><b>Messages và Sequence Numbers:</b> ghi nhãn trên đường liên kết theo hệ phân cấp <b>Dewey decimal</b> (ví dụ: <code>1, 1.1, 1.2, 2</code>).</li>
    <li><b>Guard (Điều kiện):</b> đặt trong ngoặc vuông <code>[]</code> trước số thứ tự (ví dụ: <code>[available] 1.2: create()</code>).</li>
    <li><b>Iteration (Lặp lại):</b> đặt dấu hoa thị <code>*</code> sau số thứ tự (ví dụ: <code>1.1*: checkItem()</code>).</li>
  </ul>
</div>

<div class="th-thm">
  <p><b>Sequence Diagram vs Communication Diagram (Slide 49–50):</b> <i>không phải hai behavior khác nhau</i>, mà là <b>hai biểu diễn khác nhau của cùng một Interaction Model</b>. Nên dùng Communication Diagram khi: (1) tập trung vào cấu trúc “ai nói chuyện với ai”; (2) cần góc nhìn thu gọn tiết kiệm không gian cho nhóm đối tượng phức tạp; (3) tinh chỉnh kiến trúc (<i>Refining Architecture</i>) để xác định interface cần thiết.</p>
</div>

<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Slide 42, 43, 47 chỉ chứa hình ảnh sơ đồ minh họa. Slide 45 viết “Comunication Diagram” (đúng là <i>Communication Diagram</i>).</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Kỹ thuật phân tích hành vi", "Sơ đồ UML tương ứng (Slide 35)"],
        rows: [
          ["Scenario Analysis", "Activity Diagram / Sequence Diagram"],
          ["Event Analysis", "Sequence Diagram / State Machine Diagram"],
          ["Interaction Analysis", "Sequence Diagram / Communication Diagram"],
          ["Workflow Analysis", "Activity Diagram"],
          ["State Analysis", "State Machine Diagram"],
          ["Responsibility Analysis", "Sequence / Communication → Design"]
        ],
        caption: "Ánh xạ từ 6 kỹ thuật khám phá hành vi sang 5 sơ đồ UML (Slide 35)"
      }
    },
    {
      heading: "6.4. Activity Diagram và State Machine Diagram trong Behavioral Modeling (Slide 51–62)",
      bodyHtml: `<p><b>Tại sao cần Activity Diagram khi đã có Sequence Diagram? (Slide 51–52):</b> thực tế workflow không tuyến tính — còn có <i>Decision, Merge, Fork, Join, Loop, Exception</i> và <i>Responsibility / Swimlane</i>. Bốn ứng dụng chính: phân tích chi tiết Use Case, mô hình hóa quy trình kinh doanh, logic thuật toán, và tìm kiếm tính song song.</p>

<p><b>Chuyển đổi hai chiều Activity ↔ Sequence (Slide 53):</b> Activity trả lời <i>“Quy trình làm việc như thế nào?”</i>; Sequence trả lời <i>“Ai hợp tác để thực hiện công việc?”</i>. Có thể kiểm tra chéo lẫn nhau (<code>Check Availability → Create Appointment → Send Confirmation</code> ↔ <code>AppointmentService</code> gọi <code>.checkAvailability(), .createAppointment(), NotificationService.send()</code>).</p>

<div class="th-def">
  <p><b>State Machine Diagram (Sơ đồ máy trạng thái) (Slide 54–61):</b> mô hình hóa <i>vòng đời của một đối tượng duy nhất</i> có các trạng thái quan trọng cần theo dõi (<code>State + Event + Transition + Guard + Action</code>). Ví dụ <code>Appointment</code>: <i>Pending → Confirmed → In Progress → Completed</i>.</p>
  <ul>
    <li><b>Thành phần cốt lõi:</b> <i>Initial State</i> (trạng thái ban đầu), <i>Final State</i> (trạng thái kết thúc), <i>State</i> (trạng thái), <i>Event / Trigger</i> (sự kiện kích hoạt), <i>Transition</i> (chuyển đổi từ origin state sang destination state), và <i>Guard Condition</i> (điều kiện viết trong <code>[...]</code> ngay sau event — chuyển đổi chỉ xảy ra khi guard thỏa mãn).</li>
    <li><b>Vòng liên kết Behavior (Slide 61):</b> <code>Event: Doctor confirms → [Current State = Pending] → Transition sang Confirmed → Action: Send Confirmation</code>. Một state transition có thể kích hoạt cả một interaction sequence.</li>
  </ul>
</div>

<details class="th-ex">
  <summary>Ví dụ trạng thái lớp Người (Slide 56)</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>Có việc làm:</b> có kết nối với một cơ quan (ví dụ: Ất).</li>
      <li><b>Thất nghiệp:</b> <code>tuổi &lt; 60</code> và không kết nối với cơ quan nào (ví dụ: Giáp).</li>
      <li><b>Nghỉ hưu:</b> <code>tuổi &gt; 60</code> (ví dụ: Bính).</li>
    </ul>
    <p><i>Lưu ý errata điều kiện biên:</i> Slide gốc ghi <code>tuổi &lt; 60</code> và <code>tuổi &gt; 60</code> — bỏ sót trường hợp biên <code>tuổi = 60</code> (khi không kết nối cơ quan); khi đặc tả chuẩn cần xác định rõ <code>&lt; 60</code> hay <code>&lt;= 60</code>.</p>
  </div>
</details>

<div class="th-thm">
  <p><b>Kiểm tra chéo nhất quán giữa 3 sơ đồ (Slide 62):</b> Activity (<i>Workflow diễn ra thế nào?</i>) ↔ Sequence (<i>Participants tương tác thế nào theo thời gian?</i>) ↔ State Machine (<i>Object thay đổi trạng thái thế nào?</i>).</p>
  <ul>
    <li>Nếu Activity nói Appointment được <i>Confirmed</i> nhưng State Machine không có transition vào <i>Confirmed</i> → <b>mô hình lỗi / mâu thuẫn</b>.</li>
    <li>Nếu Sequence không có message nào thực hiện transition → <b>cần kiểm tra lại responsibility</b>.</li>
  </ul>
</div>`,
      visual: null
    },
    {
      heading: "6.5. Sơ đồ nâng cao: Timing Diagram và Interaction Overview Diagram (Slide 63–68)",
      bodyHtml: `<div class="th-def">
  <p><b>Timing Diagram (Sơ đồ thời gian) (Slide 63–66):</b> dùng khi thứ tự thông điệp là chưa đủ — câu hỏi quan trọng là <i>“Behavior phải xảy ra trong bao lâu?”</i> và <i>“Trạng thái thay đổi chính xác tại thời điểm nào?”</i>. Nó kết hợp <i>State Analysis + Event Analysis + Time Analysis</i>.</p>
  <ul>
    <li><b>5 thành phần cốt lõi:</b> (1) <b>Lifeline</b> (người tham gia); (2) <b>State Timeline</b> (đường chuyển đổi giữa các trạng thái riêng biệt); (3) <b>Duration Constraint</b> (ràng buộc thời lượng tối đa ở một trạng thái, ví dụ <code>{1..5s}</code>); (4) <b>Time Constraint</b> (quy tắc thời điểm xảy ra sự kiện/chuyển trạng thái); (5) <b>Timing Ruler</b> (thang đo thời gian).</li>
    <li><b>4 lĩnh vực ứng dụng tiêu biểu:</b> <i>Automotive</i> (ADAS: phát hiện vật cản → warning → braking), <i>IoT</i> (vượt ngưỡng cảm biến → báo động trong hạn), <i>Telecommunication</i> (phản hồi tín hiệu đúng hạn), <i>Embedded</i> (interrupt → xử lý → phản ứng actuator).</li>
  </ul>
</div>

<div class="th-def">
  <p><b>Interaction Overview Diagram — IOD (Sơ đồ tổng quan tương tác) (Slide 67–68):</b> kết hợp <i>cấu trúc điều khiển của Activity Diagram</i> với <i>chi tiết các Interaction Diagram</i> để biểu diễn luồng điều khiển ở mức cao cho hệ thống phức tạp, nhiều kịch bản, giúp trao đổi với stakeholder mà không sa lầy vào từng thông điệp riêng lẻ.</p>
  <ul>
    <li><b><code>ref</code> (Interaction Use):</b> tham chiếu tới một sơ đồ tương tác có sẵn (ví dụ Sequence Diagram).</li>
    <li><b><code>sd</code> (Interaction):</b> khung sơ đồ tương tác nội tuyến hiển thị trực tiếp.</li>
    <li><b>Control Nodes (mượn từ Activity Diagram):</b> Initial/Final, Decision, Fork/Join để quản lý rẽ nhánh và luồng song song.</li>
    <li><b>Control Flow:</b> mũi tên nối các phần tử thể hiện trình tự thực thi.</li>
  </ul>
</div>`,
      visual: null
    },
    {
      heading: "6.6. Case Study: Pet Clinic — Book Appointment từ SSD đến Timing Diagram (Slide 69–94)",
      bodyHtml: `<p>Quy trình thực hành 4 bước cho Use Case <b>Book Appointment</b>: (1) <i>System Behavior</i> (Main/Alternative Flow + SSD) → (2) <i>Behavior Refinement</i> (Object Identification, Responsibility, Message Mapping) → (3) <i>Object Interaction</i> (Sequence với <code>alt/opt/loop</code> → Communication) → (4) <i>Advanced Behavioral Modeling</i> (IOD + Timing Diagram).</p>

<p><b>Bước 1 — Từ Use Case Specification đến System Sequence Diagram (SSD) (Slide 71–76):</b></p>
<ul>
  <li><b>Đặc tả cơ bản:</b> Actor: <i>Pet Owner</i> | Goal: Đặt lịch khám cho thú cưng | Precondition: đã có hồ sơ thú cưng | Trigger: người dùng muốn đặt lịch | Postcondition: lịch hẹn được tạo và xác nhận.</li>
  <li><b>Main Flow (Happy Path):</b> <code>Chọn bác sĩ → Xem lịch trống → Chọn khung giờ → Kiểm tra lịch → Tạo lịch hẹn → Gửi xác nhận</code>.</li>
  <li><b>4 Alternative Flows:</b> (A1) Không có lịch trống → thông báo; (A2) Khung giờ vừa bị đặt → yêu cầu chọn lại; (A3) Dữ liệu không hợp lệ → báo lỗi; (A4) Không gửi được thông báo → giữ kết quả đặt lịch và ghi trạng thái gửi thông báo để xử lý tiếp.</li>
  <li><b>Phân biệt trong SSD (Black-box):</b> <i>Request</i> (thông tin Actor gửi vào), <i>Response</i> (kết quả hệ thống trả ra), và <i>Internal Processing</i> (chưa mô hình hóa ở SSD).</li>
</ul>

<details class="th-ex">
  <summary>Bảng System Events và System Responses trong SSD (Slide 73–74)</summary>
  <div class="th-ex-body">
    <ul>
      <li><code>requestAvailability(doctorId, date)</code> → trả về <code>availableSlots</code>.</li>
      <li><code>selectSlot(slotId)</code> → trả về <code>slotDetails</code>.</li>
      <li><code>confirmBooking(petId, slotId)</code> → trả về <code>bookingConfirmation</code> (thành công) hoặc <code>bookingConflict</code> (xung đột).</li>
      <li><code>cancelBooking(appointmentId)</code> → trả về <code>cancellationResult</code>.</li>
    </ul>
  </div>
</details>

<p><b>Bước 2 — Chuyển từ System Behavior sang Object Behavior (Slide 77–81):</b> quy trình 5 bước: <code>1. Use Case → 2. SSD → 3. Object Identification &amp; Responsibility → 4. Object Interaction Modeling → 5. UML Interaction Diagrams</code>. Sáu đối tượng được phân công rõ trách nhiệm (Slide 79):</p>
<ul>
  <li><code>BookingUI</code>: tiếp nhận thao tác người dùng.</li>
  <li><code>AppointmentController</code>: điều phối yêu cầu đặt lịch.</li>
  <li><code>ScheduleService</code>: kiểm tra lịch bác sĩ.</li>
  <li><code>Appointment</code>: quản lý thông tin lịch hẹn.</li>
  <li><code>AppointmentRepository</code>: lưu và truy xuất dữ liệu.</li>
  <li><code>NotificationService</code>: gửi thông báo xác nhận.</li>
</ul>

<p><b>Bước 3 — Sequence Diagram và chuyển sang Communication Diagram (Slide 82–87):</b> 6 bước vẽ Sequence (chọn kịch bản → xác định đối tượng → xếp Lifeline → xác định Message → thứ tự &amp; trả về → thêm nhánh/vòng lặp). 5 bước chuyển sang Communication (giữ nguyên object → xác định link → chuyển message lên link → đánh số Dewey → thêm điều kiện/lặp). Kiểm tra nhất quán qua 5 tiêu chí: <b>Object, Link, Message, Order, Condition</b>.</p>

<p><b>Bước 4 — IOD và Timing Diagram cho Book Appointment (Slide 88–94):</b></p>
<ul>
  <li><b>IOD:</b> phân rã quy trình 6 bước (<i>Select Doctor, Check Availability, Select Time Slot, Confirm Booking, Save Appointment, Send Notification</i>) thành 4 Interaction (<i>Select Doctor, Check Availability, Confirm Booking, Send Notification</i>), mỗi Interaction có Sequence Diagram riêng.</li>
  <li><b>Timing Diagram:</b> theo dõi 6 sự kiện chuyển trạng thái trên trục thời gian minh họa 0–6 (không đại diện giây thực): <i>t=1</i> UI gửi yêu cầu → <i>t=2–3</i> <code>ScheduleService</code> kiểm tra lịch → <i>t=4–5</i> <code>Appointment</code> được tạo và lưu xác nhận (phải xong trước khi gửi thông báo!) → <i>t=5–6</i> <code>NotificationService</code> gửi thông báo → UI hiển thị <i>Success</i>.</li>
</ul>
<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Các slide 76 (sơ đồ), 84, 86, 91, 93 chứa hình ảnh minh họa sơ đồ không có văn bản trích xuất.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Bên gửi (Sender)", "Thông điệp (Message)", "Bên nhận (Receiver)"],
        rows: [
          ["BookingUI", "confirmBooking()", "AppointmentController"],
          ["AppointmentController", "checkAvailability()", "ScheduleService"],
          ["AppointmentController", "createAppointment()", "Appointment"],
          ["Appointment", "save()", "AppointmentRepository"],
          ["AppointmentController", "sendConfirmation()", "NotificationService"]
        ],
        caption: "Message Mapping Table — ánh xạ thông điệp giữa các đối tượng (Slide 81)"
      }
    },
    {
      heading: "6.7. Hiện thực hóa hành vi (Realize): Từ Behavioral Model đến Method Design (Slide 95–102)",
      bodyHtml: `<p>Giai đoạn <b>Realize</b> chuyển mô hình hành vi sang thiết kế chi tiết có thể lập trình qua 3 bước: <b>(1) Behavioral Modeling → (2) Detailed Class Design → (3) Method Specification</b>. Mỗi message được gửi đến một đối tượng trong Sequence Diagram là đầu vào trực tiếp để xác định <b>Method</b> của Class nhận (tham số message → Input; kết quả trả về → Return Type).</p>

<details class="th-ex">
  <summary>Ánh xạ Message → Method và cấu trúc Method Signature (Slide 98–99)</summary>
  <div class="th-ex-body">
    <ul>
      <li><code>confirmBooking(data)</code> → <code>AppointmentController.confirmBooking()</code></li>
      <li><code>checkAvailability(slot)</code> → <code>ScheduleService.checkAvailability()</code></li>
      <li><code>create(data)</code> → <code>Appointment.create()</code></li>
      <li><code>save()</code> → <code>AppointmentRepository.save()</code></li>
      <li><code>sendConfirmation()</code> → <code>NotificationService.sendConfirmation()</code></li>
    </ul>
    <p><b>Cấu trúc Method Signature:</b> <code>visibility returnType methodName(parameters)</code></p>
    <pre><code>public boolean checkAvailability(
    String doctorId,
    DateTime appointmentTime
)</code></pre>
  </div>
</details>

<div class="th-def">
  <p><b>Method Specification (Đặc tả phương thức) — ví dụ <code>confirmBooking(data)</code> (Slide 100):</b> trả lời 5 câu hỏi (điều kiện gọi, dữ liệu cần, các bước xử lý, kết quả tạo ra, tình huống lỗi cần xử lý).</p>
  <ul>
    <li><b>Method:</b> <code>confirmBooking(data)</code></li>
    <li><b>Input:</b> <code>Pet, Doctor, Appointment Time</code></li>
    <li><b>Precondition:</b> thông tin hợp lệ, người dùng đã chọn khung giờ.</li>
    <li><b>Processing:</b> kiểm tra lịch, tạo Appointment, lưu dữ liệu.</li>
    <li><b>Postcondition:</b> Appointment được lưu và có trạng thái xác nhận.</li>
    <li><b>Exception:</b> <code>SlotUnavailable, InvalidBookingData</code>.</li>
  </ul>
</div>
<div class="th-note">
  <p><i>Lưu ý slide gốc:</i> Slide 95 có tiêu đề <i>Discover → Represent → Realize</i> nhưng mới liệt kê Phase 1 (Discover) và Phase 2 (Represent); Phase 3 (Realize) được triển khai ở Slide 96–101. Slide 102 trống/kết thúc bài.</p>
</div>`,
      visual: {
        kind: "table",
        headers: ["Thành phần Behavioral Model", "Thành phần tương ứng ở Detailed Design (Slide 101)"],
        rows: [
          ["Object", "Class"],
          ["Message", "Operation / Method"],
          ["Message Parameters", "Method Parameters"],
          ["Return Message", "Return Type"],
          ["Interaction Flow", "Method Invocation Flow"],
          ["Condition / Guard", "Business Rule / Validation"],
          ["State Transition", "State Management Logic"]
        ],
        caption: "Bảng ánh xạ tổng kết từ Behavioral Model sang Method Design (Slide 101)"
      }
    }
  ],
  examTraps: [
    "Bắt đầu Behavioral Modeling bằng việc hỏi “Vẽ Sequence hay Activity?” thay vì đi theo đúng khung Discover → Represent → Realize.",
    "Nhầm System Sequence Diagram (SSD — Black-box, chỉ có Actor và System) với Sequence Diagram chi tiết (White-box, các object nội bộ phối hợp).",
    "Errata Slide 39 về mũi tên UML: theo chuẩn UML 2.x, Synchronous dùng nét liền + đầu tam giác đặc, Asynchronous dùng nét liền + đầu mũi tên mở, và chỉ Return/Reply mới dùng nét đứt.",
    "Trong Communication Diagram, quên hệ đánh số phân cấp Dewey (1, 1.1, 1.2, 2), quên ngoặc vuông [guard] đặt TRƯỚC số thứ tự và dấu * đặt SAU số thứ tự cho vòng lặp.",
    "Coi State chỉ là một thuộc tính dữ liệu (status = Confirmed) mà quên rằng State quyết định hành vi nào được phép/bị cấm (Completed không được Cancel).",
    "Bỏ sót điều kiện biên trong State Machine (ví dụ Slide 56 dùng tuổi &lt; 60 và tuổi &gt; 60 nhưng không định nghĩa tuổi = 60).",
    "Đặt nhầm Method vào Class gửi thông điệp thay vì Class NHẬN thông điệp trong Sequence Diagram."
  ]
});
