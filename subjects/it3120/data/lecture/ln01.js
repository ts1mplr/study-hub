window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};
window.STUDY_HUB_IT3120_DATA.lectureNotes = window.STUDY_HUB_IT3120_DATA.lectureNotes || [];

window.STUDY_HUB_IT3120_DATA.lectureNotes.push({
  chapter: 1,
  title: "Tổng quan về PTTK Hệ thống",
  slide: "Slide L01 · Đầy đủ",
  pages: "93 slides",
  shortChapter: 1,
  quizChapter: 1,
  summary: "Tổng quan toàn diện về Phân tích và Thiết kế Hệ thống (System Analysis and Design): nền tảng tư duy hệ thống (Systems Thinking, The Fifth Discipline của Peter Senge), mô hình hóa hệ thống và 5 nguyên lý chủ đạo (Abstraction, Decomposition, Separation of Concerns, Multiple Views, Consistency &amp; Traceability), 7 đặc tính hệ thống thông tin, so sánh tiếp cận hướng cấu trúc và hướng đối tượng (OOA/OOAD, 4 nguyên tắc OO), lịch sử UML 2.0 và mô hình 4+1 góc nhìn của Philippe Kruchten, vòng đời SDLC 7 giai đoạn (Planning, Analysis, Design, ...), và lựa chọn phương pháp phát triển phần mềm (Waterfall, Prototyping, V-Model, Iterative, Spiral, UP, Agile/Scrum/XP).",
  sections: [
    {
      heading: "1.1. Tại sao cần Hệ thống và Tư duy hệ thống (Slide 1–8)",
      bodyHtml: `<p>Bài 1 giới thiệu 4 trụ cột xuyên suốt môn học: (1) Tổng quan về Hệ thống / Hệ thống thông tin và Tư duy hệ thống; (2) Vòng đời phát triển hệ thống (SDLC); (3) Phân tích thiết kế hệ thống (hướng cấu trúc và hướng đối tượng); (4) Mô hình hóa hệ thống (mô hình 4+1 và UML).</p>
<div class="th-def"><b>Tính hệ thống của thế giới (Slide 3):</b> Sự vật trong thế giới không tồn tại độc lập mà tồn tại trong các quan hệ và tương tác lẫn nhau. Ví dụ: <code>Cây → đất → nước → ánh sáng → vi sinh vật → khí hậu → động vật → con người</code>. Nếu chỉ nhìn “cây” như một vật thể độc lập, không thể giải thích đầy đủ sự phát triển của nó.</div>
<p>Các loại hệ thống phổ biến gồm: <b>Hệ thống xã hội</b>, <b>Hệ thống thông tin</b>, <b>Tổ chức sinh học</b> và <b>Hệ thống khoa học</b>.</p>
<p><b>Nguyên nhân và kết quả thường không tuyến tính (Slide 4):</b></p>
<ul>
  <li>Doanh nghiệp không chỉ là tổng cơ học của <code>Nhân viên + phòng ban + phần mềm + dữ liệu</code>, mà là <code>Con người + quy trình + thông tin + công nghệ + môi trường + các mối quan hệ</code>.</li>
  <li>Tư duy đơn giản thường nghĩ: <code>Giảm giá → Tăng khách hàng</code>.</li>
  <li>Nhưng hệ thống thực tế có vòng lặp phản hồi (loop): <code>Giảm giá → Tăng khách hàng → Tăng đơn hàng → Tăng tải hệ thống → Dịch vụ chậm → Giảm trải nghiệm → Giảm khách hàng</code>.</li>
  <li>Sơ đồ hệ thống tổng quát gồm: <code>inputs → what the system does (bên trong system boundary) → outputs</code>, được điều tiết bởi <code>control (how the system is controlled)</code> cùng hai cơ chế <b>feed-forward</b> (tiền phản hồi / điều khiển đón trước) và <b>feedback</b> (phản hồi ngược).</li>
</ul>
<p><b>Độ phức tạp và nghịch lý toàn thể – bộ phận (Slide 5):</b></p>
<ul>
  <li>Khi quy mô nhỏ: một người → một công việc → một kết quả.</li>
  <li>Khi doanh nghiệp lớn: quyết định ở bộ phận A (Sản xuất) có thể gây hậu quả ở B (Bán hàng), C, D.</li>
  <li><b>Nghịch lý:</b> Nếu chỉ nhìn toàn thể (“Doanh nghiệp phải chuyển đổi số”) thì quá trừu tượng; nếu chỉ nhìn bộ phận (“Tôi chỉ cần xây một CRM”) thì có thể giải quyết sai vấn đề.</li>
</ul>
<div class="th-note"><b>Lịch sử — The Fifth Discipline (Slide 6):</b> Năm 1990, <b>Peter Senge</b> xuất bản <i>The Fifth Discipline: The Art and Practice of the Learning Organization</i> — tác phẩm kinh điển xem doanh nghiệp như một hệ thống. Lợi thế cạnh tranh bền vững duy nhất là <b>khả năng học hỏi nhanh hơn đối thủ</b>. <b>Tư duy hệ thống (Systems Thinking)</b> là nguyên tắc thứ năm tích hợp và gắn kết 4 nguyên tắc còn lại, giúp doanh nghiệp nhận ra nguyên nhân gốc rễ của chuỗi nhân–quả tuần hoàn, tránh thay đổi ngắn hạn gây hậu quả dài hạn.</div>
<div class="th-thm"><b>Systems Thinking ≠ Systems Theory (Slide 7):</b>
<ul>
  <li><b>Systems Theory (Lý thuyết hệ thống)</b> hỏi: <i>“System là gì? Nó hoạt động theo những nguyên lý nào?”</i> — giải thích hệ thống, thành phần, quan hệ, boundary, environment.</li>
  <li><b>Systems Thinking (Tư duy hệ thống)</b> hỏi: <i>“Tôi nên tư duy về một vấn đề / hệ thống như thế nào?”</i> — nhìn hệ thống không phải tập hợp thành phần rời rạc mà là: <b>Elements + Relationships + Purpose</b>.</li>
</ul></div>
<p><b>Ví dụ hệ thống bệnh viện (Slide 8):</b> Điểm khác biệt căn bản giữa <i>systems thinking</i> và chỉ “vẽ sơ đồ” bệnh viện là phải hiểu cả các thành phần lẫn mối quan hệ/tương tác giữa chúng trong một mục đích chung.</p>`,
      visual: null
    },
    {
      heading: "1.2. Mô hình hóa Hệ thống và 5 Nguyên lý chủ đạo (Slide 9–13)",
      bodyHtml: `<p><b>Tại sao cần Systems Modeling? (Slide 9–10):</b> Con người đứng trước một thế giới phức tạp (<i>Reality</i>) → nhận ra các sự vật có quan hệ, tương tác, phản hồi, ranh giới, mục đích (<i>Systems Thinking</i>) → cần cách biểu diễn để nhìn, phân tích, giao tiếp và thiết kế (<i>Systems Modeling</i>).</p>
<div class="th-def"><b>Mô hình hóa hệ thống (System Modeling):</b> Là quá trình phát triển các biểu diễn trừu tượng (mô hình) của một hệ thống để hiểu về hệ thống đó; mỗi mô hình thể hiện một góc nhìn hoặc quan điểm khác nhau. Systems Thinking là nền tảng tư duy của System Modeling.</div>
<div class="th-def"><b>Mô hình (Model — Slide 11):</b> Là sự trừu tượng hóa (<i>abstraction</i>) có chủ đích của một hệ thống thực, giúp con người hiểu, phân tích, giao tiếp và thiết kế hệ thống.<br>
Chuỗi chuyển hóa: <code>Real World → Abstraction → Model → System</code>
<ul>
  <li><b>Real world:</b> doanh nghiệp, con người, quy trình, dữ liệu, công việc...</li>
  <li><b>Abstraction:</b> chọn cái gì cần quan tâm và bỏ qua cái không cần thiết.</li>
  <li><b>Model:</b> biểu diễn hệ thống bằng một ngôn ngữ / ký pháp.</li>
  <li><b>System:</b> từ mô hình phát triển thành hệ thống thông tin.</li>
</ul>
<b>Điểm quan trọng:</b> Không phải vẽ đúng, đủ, chi tiết là mô hình hóa tốt; <b>mô hình tốt là mô hình phản ánh đúng những khía cạnh của hệ thống cần giải quyết</b>.</div>
<div class="th-note"><b>Nguyên lý Model ≠ Reality (Slide 12):</b> Mô hình luôn chỉ là một cách nhìn về thực tại, không phải chính “thế giới thực”. Do đó:
<ul>
  <li>Không có một mô hình duy nhất đúng cho một hệ thống.</li>
  <li>Có thể có nhiều mô hình đúng, tùy mục đích mô hình hóa.</li>
  <li>Chuỗi khái niệm: <code>Systems Thinking → Systems Modeling → Modeling Language → Model</code>. Mô hình trình bày bằng ký hiệu đồ họa giúp nhà phân tích hiểu, thiết kế, cải thiện hệ thống và giao tiếp với khách hàng.</li>
</ul></div>
<p><b>5 nguyên lý chủ đạo mô hình hóa hệ thống (Slide 13):</b></p>
<ol>
  <li><b>Abstraction (Trừu tượng hóa)</b> → Không mô hình hóa tất cả.</li>
  <li><b>Decomposition (Phân rã)</b> → Chia hệ thống phức tạp thành các phần có thể hiểu được.</li>
  <li><b>Separation of Concerns (Phân tách mối quan tâm)</b> → Mỗi model tập trung vào một concern.</li>
  <li><b>Multiple Views (Nhiều góc nhìn)</b> → Một hệ thống cần nhiều góc nhìn.</li>
  <li><b>Consistency &amp; Traceability (Nhất quán và truy vết)</b> → Các model phải liên kết và truy vết được với requirements.</li>
</ol>`,
      visual: null
    },
    {
      heading: "1.3. Mô hình hóa Hệ thống thông tin và Ngôn ngữ mô hình hóa (Slide 14–29)",
      bodyHtml: `<div class="th-def"><b>Hệ thống thông tin (Information System — Slide 15):</b> Là một <b>hệ thống xã hội–kỹ thuật (socio-technical system)</b>, được tổ chức để thu thập, xử lý, lưu trữ, phân phối và sử dụng thông tin nhằm hỗ trợ hoạt động và mục tiêu của tổ chức. Ví dụ: Hệ thống quản lý bệnh viện không chỉ là phần mềm quản lý bệnh viện.</div>
<p><b>Mô hình hóa hệ thống thông tin (Information System Modelling — Slide 16):</b> Là quá trình trừu tượng hóa và biểu diễn có hệ thống hệ thống thông tin doanh nghiệp từ nhiều góc nhìn, nhằm hiểu bản chất nghiệp vụ, xác định yêu cầu và tạo nền tảng cho phân tích, thiết kế, kiến trúc và xây dựng hệ thống. Các mô hình đóng vai trò bản thiết kế thu hẹp khoảng cách giữa yêu cầu kinh doanh phức tạp và triển khai phần mềm kỹ thuật; các mô hình phải <b>liên kết với nhau</b> chứ không tồn tại độc lập.</p>
<p><b>Chi tiết 5 nguyên lý trong mô hình hóa IS:</b></p>
<ul>
  <li><b>Abstraction (Slide 18):</b> Quyết định cái gì cần nhìn thấy. <i>Ví dụ Pet Clinic:</i> Thực tế gồm bác sĩ → bệnh nhân → thú cưng → lịch hẹn → khám → chẩn đoán → thuốc → thanh toán → nhân viên → phòng khám... nhưng khi mô hình hóa Appointment System, chỉ cần quan tâm <code>Customer → Appointment → Doctor → Pet</code>.</li>
  <li><b>Decomposition (Slide 19–20):</b> Chia nhỏ hệ thống lớn theo cấp <code>Hệ thống lớn → hệ thống con → chức năng → nhiệm vụ</code> (nền tảng của functional modeling và modularization). Có <b>4 loại phân rã</b>:
    <ul>
      <li><i>Phân rã chức năng:</i> chia theo các chức năng cấp cao thành các nhiệm vụ con chính xác.</li>
      <li><i>Phân rã theo đối tượng:</i> chia thành các đối tượng và hành vi tương tác, đại diện thực thể thế giới thực và phương thức của chúng.</li>
      <li><i>Phân rã dữ liệu:</i> chia dữ liệu và quan hệ dữ liệu thành các lược đồ nhỏ hơn để tránh trùng lặp, đảm bảo toàn vẹn dữ liệu.</li>
      <li><i>Phân rã thuật toán:</i> tách quy trình tuần tự thành các thủ tục từng bước có trật tự.</li>
    </ul>
  </li>
  <li><b>Separation of Concerns — SoC (Slide 21–22):</b> Chia hệ thống thành các phần riêng biệt, mỗi phần đảm nhận một trách nhiệm riêng; giúp có góc nhìn đa chiều, độc lập chức năng, giảm chồng chéo, dễ bảo trì và mở rộng. Mapping theo từng concern:
    <div class="visual-table-wrap"><table class="cmp-table">
      <thead><tr><th>Concern (Mối quan tâm)</th><th>Mô hình tương ứng</th></tr></thead>
      <tbody>
        <tr><td>Business (Nghiệp vụ)</td><td>Business Model / BPMN</td></tr>
        <tr><td>Function (Chức năng)</td><td>Use Case / Functional Model</td></tr>
        <tr><td>Data (Dữ liệu)</td><td>ERD / Class Model</td></tr>
        <tr><td>Behavior (Hành vi)</td><td>Sequence Diagram</td></tr>
        <tr><td>Application (Ứng dụng)</td><td>Application Architecture</td></tr>
        <tr><td>Technology (Công nghệ)</td><td>Deployment / Technology Architecture</td></tr>
      </tbody>
    </table></div>
  </li>
  <li><b>Multiple Views &amp; Mô hình “4+1” của Philippe Kruchten (Slide 23–25):</b> Năm 1995, Philippe Kruchten (Rational Software) đề xuất <i>The “4+1” View Model of Software Architecture</i> để tránh nhầm lẫn khi biểu diễn hệ thống phức tạp bằng một sơ đồ duy nhất, gồm 5 góc nhìn: (1) <b>Góc nhìn Logic</b>, (2) <b>Góc nhìn Quy trình</b>, (3) <b>Góc nhìn Phát triển</b>, (4) <b>Góc nhìn Vật lý</b>, (5) <b>+1 Góc nhìn Kịch bản</b> (xác thực yêu cầu chức năng và phi chức năng).<br>
    <i>Thách thức hiện đại (Slide 25):</i> Kiến trúc đám mây và lai (cloud/hybrid), DevOps &amp; phân phối liên tục (CD), bảo mật và tuân thủ, kiến trúc lấy dữ liệu làm trung tâm. <i>Hướng phát triển:</i> mở rộng sang <b>5+1</b> (bổ sung khung nhìn triển khai chi tiết, khung nhìn bảo mật và DevOps).
  </li>
  <li><b>Consistency &amp; Traceability (Slide 26):</b> <i>Consistency</i> đảm bảo các mô hình chính xác, đáng tin cậy và phù hợp nhu cầu các bên liên quan. <i>Traceability</i> là khả năng liên kết, theo dõi và mô tả toàn bộ vòng đời của một yêu cầu hoặc thành phần hệ thống (ví dụ yêu cầu “Customer đặt lịch khám” phải truy vết xuyên suốt qua các mô hình).</li>
</ul>
<p><b>Lịch sử và xu hướng ngôn ngữ mô hình hóa (Slide 27):</b></p>
<ul>
  <li><b>Giai đoạn sơ khai (trước những năm 1990):</b> phương pháp thủ công, sơ đồ vẽ tay, ký hiệu không chuẩn hóa.</li>
  <li><b>Tiêu chuẩn hóa (những năm 1990 – đầu 2000):</b> UML cách mạng hóa lĩnh vực mô hình hóa.</li>
  <li><b>Kỹ thuật dựa trên mô hình (MDE):</b> ngôn ngữ mô hình hóa chuyên biệt theo miền (Domain-Specific Languages — DSLs).</li>
  <li><b>Thời đại AI và Học máy (Hiện tại):</b> hướng mở cho tự động hóa và hỗ trợ mô hình hóa.</li>
</ul>
<p><b>Các ngôn ngữ / công cụ mô hình hóa phổ biến (Slide 28–29):</b></p>
<ul>
  <li><b>BPMN (Business Process Model and Notation):</b> mô hình hóa quy trình nghiệp vụ.</li>
  <li><b>ERD (Entity-Relationship Diagram):</b> mô hình hóa dữ liệu để thiết kế cơ sở dữ liệu.</li>
  <li><b>SysML (Systems Modeling Language):</b> phần mở rộng của UML cho các hệ thống phức tạp, đa ngành.</li>
  <li><b>WSDL (Web Services Description Language):</b> dựa trên XML, mô tả chức năng dịch vụ web.</li>
  <li><b>UML (Unified Modeling Language):</b> phổ biến nhất trong công nghiệp phần mềm, với <b>14 loại sơ đồ</b>.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Đặc tính IS", "Mô tả", "Câu hỏi khi mô hình hóa"],
        rows: [
          ["1. Purpose", "Không tự tồn tại", "Hệ thống tồn tại để làm gì?"],
          ["2. Boundary", "IS có ranh giới", "Hệ thống bao gồm và không bao gồm cái gì?"],
          ["3. Elements", "Gồm những loại thành phần", "Hệ thống gồm những thành phần nào?"],
          ["4. Relationships", "Giá trị của IS nằm ở các mối quan hệ", "Các thành phần liên hệ với nhau thế nào?"],
          ["5. Processes / Behavior", "IS là một hệ thống động", "Hệ thống hoạt động và thay đổi thế nào?"],
          ["6. Information", "Luồng thông tin", "Thông tin nào được tạo, sử dụng, trao đổi?"],
          ["7. Environment", "IS không tồn tại cô lập", "Hệ thống tương tác với ai / cái gì bên ngoài?"]
        ],
        caption: "7 đặc tính của Hệ thống thông tin (Slide 17)"
      }
    },
    {
      heading: "1.4. Tiếp cận Hướng cấu trúc so với Hướng đối tượng (Slide 30–44)",
      bodyHtml: `<p><b>Hai cách tiếp cận phát triển hệ thống (Slide 32):</b></p>
<ul>
  <li><b>Structured Approach (Tiếp cận hướng cấu trúc):</b> ra đời sớm hơn (nổi bật thập niên 1970–1980), tập trung vào tiến trình/chức năng tuần tự; biểu diễn hệ thống như tập tiến trình tương tác và xử lý dữ liệu. Các pha: Phân tích → Thiết kế → Lập trình hướng cấu trúc.</li>
  <li><b>Object-Oriented Approach (Tiếp cận hướng đối tượng):</b> mới hơn, cân bằng giữa tiến trình và dữ liệu; biểu diễn hệ thống như tập đối tượng tương tác với nhau để hoàn thành nhiệm vụ. Các pha: Phân tích → Thiết kế → Lập trình hướng đối tượng.</li>
</ul>
<p><b>Ba thành phần chính trong PTTK hướng cấu trúc (Slide 33–35):</b></p>
<ol>
  <li><b>Data (Dữ liệu):</b> các sự kiện và số liệu thô được thu thập, lưu trữ để tạo thông tin có ý nghĩa. Khi phân tích: xác định cần thu thập gì, bên liên quan và các yếu tố dữ liệu; khi thiết kế: xác định cấu trúc dữ liệu logic và vật lý (lược đồ CSDL, định dạng tệp, cơ chế lưu trữ).</li>
  <li><b>Data Flows (Luồng dữ liệu):</b> các nhóm dữ liệu di chuyển qua hệ thống, kèm mô tả nguồn và đích của từng luồng.</li>
  <li><b>Processing Logic (Logic xử lý):</b> các quy tắc, thủ tục và chuyển đổi áp dụng lên dữ liệu để biến đầu vào thành đầu ra mong muốn.</li>
</ol>
<div class="th-note"><b>5 vấn đề của tiếp cận hướng cấu trúc (Slide 36):</b>
<ol>
  <li>Tập trung vào chức năng, bỏ qua quan hệ giữa dữ liệu và hành vi → dễ tạo “hệ thống rời rạc”.</li>
  <li>Mô hình tĩnh (DFD, ERD) ít trực quan cho người dùng cuối không chuyên → khoảng cách giữa nhà phân tích và người dùng.</li>
  <li>Dễ bị chia nhỏ quá mức (<i>over-decomposition</i>) — phân rã nhiều tầng gây phức tạp, khó theo dõi.</li>
  <li>Khó bảo trì và mở rộng ở dự án lớn, lâu dài.</li>
  <li>Thiếu khả năng tái sử dụng vì thiết kế mang tính đặc thù từng hệ thống.</li>
</ol></div>
<div class="th-def"><b>Object-Oriented Approach (OOA) &amp; OOAD (Slide 37–39):</b> Tổ chức hệ thống xung quanh các <b>đối tượng</b> thay vì chức năng rời rạc; mỗi đối tượng đóng gói cả dữ liệu (thuộc tính) và hành vi (phương thức), phản ánh thực thể thế giới thực. Ưu điểm: tính mô-đun, tái sử dụng, mở rộng, dễ quản lý và bảo trì.</div>
<p><b>Lịch sử hình thành OOAD và UML (Slide 38–39):</b> Từ hơn 50 phương pháp HĐT, 3 phương pháp nền tảng đã dẫn đầu:</p>
<ul>
  <li><b>OOD</b> — Object-Oriented Design (<b>Grady Booch</b>)</li>
  <li><b>OOSE</b> — Object-Oriented Software Engineering (<b>Ivar Jacobson</b>)</li>
  <li><b>OMT</b> — Object Modeling Technique (<b>Jim Rumbaugh</b>)</li>
</ul>
<p>Năm 1990, tại <b>Rational Software</b>, các tác giả hợp nhất thành <b>UML</b> và <b>RUP</b>. Năm 1997, <b>OMG</b> công nhận UML làm tiêu chuẩn công nghiệp. <b>Hai khía cạnh của sự “thống nhất” (Slide 39):</b> (1) chấm dứt những khác biệt vụn vặt giữa các ngôn ngữ mô hình hóa trước đó; (2) thống nhất quan điểm giữa nhiều loại hệ thống (doanh nghiệp vs phần mềm), nhiều giai đoạn phát triển (phân tích yêu cầu, thiết kế, triển khai) và các khái niệm nội bộ.</p>
<p><b>4 nguyên tắc chính của phương pháp hướng đối tượng (Slide 40–44):</b></p>
<ol>
  <li><b>Encapsulation (Đóng gói — Slide 40):</b> Đóng gói dữ liệu và phương thức hoạt động trên dữ liệu đó trong một đơn vị duy nhất (đối tượng); ẩn trạng thái và cài đặt bên trong, chỉ lộ giao diện rõ ràng → quản lý độ phức tạp, bảo vệ toàn vẹn dữ liệu.</li>
  <li><b>Inheritance (Kế thừa — Slide 42):</b> Cho phép lớp mới (lớp con) kế thừa thuộc tính và hành vi từ lớp hiện có (lớp cha) → tái sử dụng mã và thiết lập phân cấp đối tượng giống sơ đồ phả hệ.</li>
  <li><b>Abstraction (Trừu tượng hóa — Slide 43):</b> Tập trung vào khía cạnh thiết yếu, ẩn chi tiết không cần thiết. <i>Ví dụ:</i> Lớp trừu tượng <code>aPET</code> có phương thức trừu tượng <code>tiengKeu()</code> và phương thức thông thường <code>an()</code>; các lớp con <code>aDog</code> và <code>aCat</code> phải tự triển khai <code>tiengKeu()</code> (gâu gâu, meo meo) nhưng kế thừa chung <code>an()</code> và thuộc tính số chân.</li>
  <li><b>Polymorphism (Đa hình — Slide 44):</b> Một phương thức hoặc đối tượng có thể nhận nhiều hình thái / hành vi khác nhau; dùng cùng một tên phương thức cho các triển khai khác nhau; xử lý đối tượng thuộc các lớp khác nhau (chung lớp cha hoặc giao diện) thông qua một giao diện chung.</li>
</ol>
<details class="th-ex"><summary>Minh họa Slide 41 — Class, Objects và các thành phần liên quan (lớp PATIENT)</summary><div class="th-ex-body">
<ul>
  <li><b>Classes:</b> khuôn mẫu (template) để định nghĩa đối tượng.</li>
  <li><b>Instances:</b> các thể hiện cụ thể thuộc một lớp.</li>
  <li><b>Objects:</b> khối xây dựng cơ bản của hệ thống.</li>
  <li><b>Attributes:</b> mô tả khía cạnh dữ liệu (tiền tố <code>-</code> trong ví dụ: <code>-Name</code>, <code>-Birthdate</code>, <code>-Phone Number</code>).</li>
  <li><b>Methods:</b> các tiến trình đối tượng thực hiện (tiền tố <code>+</code>: <code>+Insert()</code>, <code>+Delete()</code>).</li>
  <li><b>Messages:</b> chỉ thị/thông điệp gửi đến hoặc nhận từ đối tượng khác.</li>
</ul>
<pre><code>Class: PATIENT
  -Name
  -Birthdate
  -Phone Number
  +Insert()
  +Delete()

Instantiated Objects:
  PATIENT 1: -Name = Teresa Marks, -Birthdate = March 16, 1975, -Phone number = 314-997-3456
  PATIENT 2: -Name = Mel Bourne,   -Birthdate = May 11, 1965,   -Phone number = 314-997-3219</code></pre>
</div></details>`,
      visual: null
    },
    {
      heading: "1.5. UML 2.0 và 5 Góc nhìn Kiến trúc (Slide 45–59)",
      bodyHtml: `<p><b>Các mốc lịch sử phát triển UML (Slide 45):</b></p>
<ul>
  <li><b>10/1994:</b> khởi động dự án UML tại Rational (hợp nhất OOD – Booch, OOSE – Jacobson, OMT – Rumbaugh).</li>
  <li><b>1997:</b> IBM và SoftTeam tham gia phiên bản 1.1; <b>UML 1.1</b> được OMG (Object Management Group) công nhận là chuẩn.</li>
  <li><b>1998:</b> UML 1.2 và UML 1.3.</li>
  <li><b>5/2001:</b> UML 1.4.</li>
  <li><b>6/2003:</b> UML 2.0.</li>
</ul>
<div class="th-note"><b>Lưu ý đính chính phiên bản UML (Slide 38 vs Slide 45):</b> Slide 38 ghi “1997, OMG áp dụng UML 1.0”, còn Slide 45 ghi “1997: UML 1.1 được OMG công nhận là chuẩn”. Theo lịch sử chuẩn OMG, UML 1.0 được đệ trình đầu năm 1997, còn phiên bản OMG chính thức thông qua vào 11/1997 là <b>UML 1.1</b>. Ngoài ra, Slide 38 ghi năm “1990” hợp nhất UML tại Rational Software lệch với Slide 45 (“10/1994” — mốc thực tế Rumbaugh gia nhập Booch tại Rational để khởi động dự án UML).</div>
<div class="th-def"><b>UML 2.0 (Slide 46):</b> Là hệ thống ký pháp mô hình hóa chuẩn, công cụ giao tiếp giữa đội kỹ thuật và phi kỹ thuật, dùng xuyên suốt mọi tiến trình và công nghệ cho 4 mục đích: <b>Visualizing</b> (trực quan hóa), <b>Specifying</b> (đặc tả), <b>Constructing</b> (xây dựng) và <b>Documenting</b> (làm tài liệu).</div>
<p><b>Mối quan hệ giữa 5 góc nhìn (Slide 47–48):</b> Các vai trò khác nhau (phân tích, thiết kế, tích hợp, kiểm định, người dùng cuối) thường chỉ quan tâm một phương diện, nhưng <b>5 góc nhìn phải tương hợp lẫn nhau</b>. Trong đó <b>Use-case View (+1 / Scenario View)</b> là góc nhìn <b>trung tâm dẫn dắt</b> — dùng trong giai đoạn phân tích yêu cầu để điều khiển thiết kế và xác minh/đối chiếu cả 4 góc nhìn còn lại.</p>
<ul>
  <li><b>Use-case View (Góc nhìn ca sử dụng — Slide 49–50):</b> nhìn từ <b>ngoài vào</b> hệ thống; diễn tả ai (<i>actor</i>) tương tác với hệ thống và họ làm gì (<i>use case</i>); tập trung vào yêu cầu chức năng từ phía người dùng, không phản ánh cấu trúc bên trong.</li>
  <li><b>Logical / Design View (Góc nhìn logic — Slide 51–52):</b> nhìn vào <b>bên trong</b> hệ thống (cách nhìn của người thiết kế); gồm cấu trúc tĩnh (<i>class, object diagram</i>) và sắc thái động (<i>interaction, state machine, activity</i>). Ưu điểm: giúp lập trình viên hiện thực hóa, tái sử dụng lớp/module, là nền tảng thiết kế chi tiết CSDL và mã nguồn.</li>
  <li><b>Process View (Góc nhìn tiến trình / hành vi — Slide 53–54):</b> còn gọi là góc nhìn song hành; tập trung vào các <b>lớp chủ động (active classes)</b> biểu diễn lộ trình điều khiển và quá trình thực thi đồng bộ/song song. Dùng <i>Sequence, Activity, State Machine Diagram</i>. Ưu điểm: phát hiện vấn đề đồng bộ, song song, hiệu năng; thể hiện workflow rõ ràng; hữu ích cho kiểm thử và mô phỏng.</li>
  <li><b>Implementation View (Góc nhìn thực thi / quản lý phần mềm — Slide 55–56):</b> góc nhìn dạng phát hành (component view); liên quan đến quản lý mã nguồn, version control, build; tổ chức thành các components, modules, packages độc lập. Sắc thái tĩnh: <i>Component Diagram, Package Diagram</i>; sắc thái động: <i>Sequence, Activity, State</i>.</li>
  <li><b>Deployment View (Góc nhìn bố trí / triển khai vật lý — Slide 57–58):</b> mô tả sự phân bố các thành phần phần mềm trên phần cứng (server, máy trạm, thiết bị mạng), dùng <i>Deployment Diagram</i> (node, kết nối) cùng các biểu đồ động khi cần. Ưu điểm: lập kế hoạch hạ tầng, đảm bảo hoạt động thực tế, dự đoán và xử lý nút thắt (bottleneck) hiệu năng.</li>
</ul>
<p class="th-note"><b>Lưu ý quan trọng (Slide 59):</b> Biểu đồ không bị bó buộc vào một góc nhìn duy nhất — một biểu đồ UML có thể được dùng để mô tả hệ thống từ nhiều góc nhìn khác nhau để có cái nhìn toàn diện.</p>`,
      visual: {
        kind: "table",
        headers: ["Góc nhìn dưới UML", "Biểu đồ tiêu biểu (Slide 59)"],
        rows: [
          ["Góc nhìn người dùng (Use-case View)", "Use Case Diagram"],
          ["Góc nhìn cấu trúc (Logical / Structural View)", "Class Diagram, Object Diagram"],
          ["Góc nhìn hành vi (Process / Behavioral View)", "Sequence Diagram, Communication Diagram, State Machine Diagram (kèm Activity Diagram ở Slide 54)"],
          ["Góc nhìn triển khai (Deployment View)", "Deployment Diagram, Component Diagram"],
          ["Góc nhìn quản lý (Implementation / Management View)", "Package Diagram, Class Diagram"]
        ],
        caption: "Tổng kết các góc nhìn dưới UML (Slide 59)"
      }
    },
    {
      heading: "1.6. Phát triển Hệ thống và Vòng đời SDLC (Slide 60–66)",
      bodyHtml: `<p><b>Software Development (Phát triển phần mềm — Slide 61):</b> Tập trung tạo ra một sản phẩm phần mềm đáp ứng yêu cầu qua 5 hoạt động chính: <i>Requirement Definition</i>, <i>Software Design</i>, <i>Implementation</i>, <i>Testing</i>, <i>Deployment &amp; Maintenance</i>. <i>Ví dụ Pet Clinic:</i> ứng dụng đặt lịch cho phép chọn thú cưng, bác sĩ, thời gian và nhận xác nhận.</p>
<div class="th-thm"><b>Software Development vs Systems Development (Slide 62–63):</b> Một ứng dụng đặt lịch chạy tốt vẫn chưa đủ để vận hành cả phòng khám (vì còn bác sĩ, hồ sơ thú cưng, quy trình khám, thanh toán, quản lý chi nhánh).
<ul>
  <li><b>Software Development</b> tạo ra <i>phần mềm</i>.</li>
  <li><b>Systems Development</b> tạo ra <i>giải pháp có thể vận hành trong môi trường tổ chức</i> — kết hợp <b>con người, quy trình, dữ liệu và công nghệ</b> (hiểu tổ chức, chuẩn hóa quy trình, xác định yêu cầu toàn hệ thống, thiết kế thành phần &amp; quan hệ, xây/chọn công nghệ, tổ chức triển khai và thay đổi vận hành).</li>
</ul></div>
<div class="th-def"><b>Vòng đời phát triển hệ thống (SDLC — Slide 64–65):</b> Mô hình mô tả các giai đoạn từ khi xác định nhu cầu đến khi vận hành và bảo trì, giúp trả lời 6 câu hỏi quản trị: <b>Nhân sự</b> (ai làm gì?), <b>Thời gian</b> (khi nào, bao lâu?), <b>Phương pháp</b> (làm thế nào?), <b>Công cụ</b> (dùng gì?), <b>Chi phí</b> (bỏ ra/thu về bao nhiêu?) và <b>Mục tiêu</b> (hướng đến gì?).</div>
<p><b>7 giai đoạn tiêu chuẩn của SDLC (Slide 65):</b></p>
<ol>
  <li><b>Planning</b> (Lập kế hoạch)</li>
  <li><b>Analysis</b> (Phân tích)</li>
  <li><b>Design</b> (Thiết kế)</li>
  <li><b>Implementation</b> (Cài đặt / Xây dựng)</li>
  <li><b>Testing</b> (Thử nghiệm / Kiểm thử)</li>
  <li><b>Deployment</b> (Triển khai)</li>
  <li><b>Maintenance</b> (Bảo trì)</li>
</ol>
<p><i>Lưu ý:</i> Các giai đoạn không nhất thiết tuần tự cứng nhắc; có thể lặp hoặc tổ chức lại tùy phương pháp phát triển và từng công ty.</p>
<p><b>Giai đoạn 1 — Planning (Slide 66):</b> Xác định xem vấn đề có thực sự cần giải quyết bằng hệ thống thông tin hay không.</p>
<ul>
  <li><b>Hoạt động chính:</b> Identify Business Problem, Define Objectives, Determine Scope, Feasibility Study (kỹ thuật, kinh tế, tổ chức), Project Planning (nguồn lực, thời gian, chi phí).</li>
  <li><b>Đầu ra:</b> <i>Problem Statement</i>, <i>Project Scope</i>, <i>Feasibility Assessment</i>, và <i>Project Plan</i>.</li>
</ul>`,
      visual: null
    },
    {
      heading: "1.7. Phân tích (Analysis) và Thiết kế (Design) Hệ thống (Slide 67–78)",
      bodyHtml: `<div class="th-note"><b>Tại sao cần Analysis &amp; Design? (Slide 67):</b> Đây là cầu nối giữa vấn đề kinh doanh và giải pháp công nghệ. Mục tiêu cốt lõi là tạo giá trị cho tổ chức, không phải tạo hệ thống “hoàn hảo” kỹ thuật nhưng vô dụng. Bỏ qua PTTK giống như <i>xây nhà mà không có bản vẽ</i>.</div>
<p><b>A. System Analysis — Hệ thống cần đạt được điều gì? (Slide 68–73):</b></p>
<ul>
  <li><b>Hoạt động chính:</b> phân tích Business Problem &amp; User Needs; tìm hiểu quy trình hiện tại (<b>AS-IS</b>); xác định Pain Points &amp; cơ hội cải tiến; xây dựng quy trình mong muốn (<b>TO-BE</b>); xác định Business &amp; System Requirements; mô hình hóa chức năng, dữ liệu và hành vi.</li>
  <li><b>Chuỗi chuyển hóa (Slide 69):</b> <code>Business Problem → Business Need → System Need → System Requirements</code>. Nếu bỏ qua Analysis dễ hiểu sai problem, xây sai chức năng, bỏ sót requirement, giải quyết triệu chứng thay vì nguyên nhân.</li>
  <li><b>Ví dụ Pet Clinic (Slide 70):</b> Câu “Phòng khám cần một hệ thống đặt lịch tốt hơn” chưa phải requirement. Analysis làm rõ: <i>Problem</i> (điều phối hẹn kém) → <i>Need</i> (phối hợp lịch tốt hơn) → <i>System Requirement</i> (hỗ trợ quản lý, điều phối appointment) → <i>System Behavior</i> (xử lý khi đặt, đổi, hủy lịch).</li>
  <li><b>5 câu hỏi tư duy trong Analysis (Slide 71):</b> (1) <i>What?</i> (cung cấp điều gì?); (2) <i>Why?</i> (tại sao cần?); (3) <i>Who?</i> (ai tương tác / chịu ảnh hưởng?); (4) <i>How does it behave?</i> (phản ứng thế nào?); (5) <i>What information?</i> (quản lý thông tin gì?).</li>
  <li><b>4 nhóm kỹ thuật (Slide 72):</b> Functional Analysis (Use Case), Structural Analysis (Class Diagram), Behavioral Analysis (Scenario), Requirement Analysis (Requirement Specification).</li>
  <li><b>8 kết quả đầu ra (Slide 73):</b> System Requirements, Actors/Stakeholders, Use Cases/System Functions, Business Process/Activity Models, Domain/Conceptual Models, Behavioral Models, Business Rules, System Constraints.</li>
</ul>
<p><b>B. System Design — Hệ thống sẽ thực hiện yêu cầu như thế nào? (Slide 74–78):</b></p>
<p>Nếu Analysis trả lời <b>What?</b> trong <i>problem domain</i>, thì Design trả lời <b>How?</b> và chuyển sang <i>solution domain</i> (quyết định Architecture, Application, Data, Interaction, Technology).</p>
<ul>
  <li><b>5 hoạt động chính (Slide 75):</b> Architecture Design, Data Design, Component Design, Interface Design (giao diện &amp; API), Interaction Design (tương tác người dùng).</li>
  <li><b>Ví dụ đánh đổi thực tế (Slide 77):</b> Với yêu cầu “Customer đặt lịch online”, có thể thiết kế thành <i>Web Application</i>, <i>Mobile App</i>, hoặc <i>Web + Mobile + API</i>. Mỗi lựa chọn khác nhau về <b>Cost, Performance, Security, Scalability, Maintainability, User Experience</b>. Vì vậy Design là <b>ra quyết định về Solution</b>, không đơn thuần là “vẽ Class Diagram”.</li>
  <li><b>9 Deliverables (Slide 78):</b> Solution Architecture, Component Model, Application/Service Design, Data Model/Database Design, API/Interface Design, UI/UX Design, Deployment Architecture, Technology Decisions, Design Specifications.</li>
</ul>`,
      visual: {
        kind: "table",
        headers: ["Mảng thiết kế (Slide 76)", "Kỹ thuật / Mô hình tiêu biểu"],
        rows: [
          ["Architecture Design", "Layered Architecture, Client–Server, Microservices, MVC, Component Architecture"],
          ["Application Design", "Component Diagram, Service Design, Interface / API Design, Design Patterns"],
          ["Data Design", "Logical Data Model, Database Schema, Data Architecture"],
          ["Interaction Design", "Wireframe, UI Flow, Interaction Design, Prototype"],
          ["Infrastructure Design", "Deployment Diagram, Technology Architecture, Network / Cloud Architecture"]
        ],
        caption: "Các kỹ thuật sử dụng trong giai đoạn Design (Slide 76)"
      }
    },
    {
      heading: "1.8. Các Phương pháp Phát triển Phần mềm và Tóm tắt (Slide 79–93)",
      bodyHtml: `<p><b>6 yếu tố ảnh hưởng đến việc lựa chọn phương pháp (Slide 79):</b> mức độ rõ ràng &amp; ổn định của yêu cầu; quy mô &amp; độ phức tạp; mức độ rủi ro &amp; yêu cầu an toàn; tần suất thay đổi yêu cầu; mức độ tham gia của khách hàng; khả năng triển khai và phản hồi liên tục.</p>
<p>Phổ các phương pháp trải từ không bài bản đến linh hoạt (Slide 80): <code>wild west → waterfall → prototyping (incremental, throwaway) → incremental → RAD → spiral → agile/lightweight → XP</code> — nhưng tất cả đều xoay quanh 6 khía cạnh: <i>planning, analysis, design, development, installation, maintenance</i>. Các phương pháp <b>không loại trừ nhau</b> và có thể kết hợp.</p>
<p><b>Điểm nhấn chi tiết từng mô hình (Slide 82–88):</b></p>
<ul>
  <li><b>Waterfall — Thác nước (Slide 82):</b> Gồm 5 bước nối tiếp <code>Phân tích tính khả thi → Phân tích và đặc tả yêu cầu → Thiết kế → Mã hóa và kiểm thử → Cài đặt và bảo trì</code>. <i>Ưu điểm:</i> xác định yêu cầu đầy đủ trước khi lập trình. <i>Nhược điểm:</i> phải đặc tả thiết kế trên giấy trước khi code; thời gian từ đề xuất đến giao hàng dài.</li>
  <li><b>Prototyping — Nguyên mẫu (Slide 83):</b> Xây phiên bản làm việc thu nhỏ. <i>Ưu điểm:</i> người dùng tham gia thiết kế, nắm bắt yêu cầu cụ thể. <i>Nhược điểm:</i> tốn thêm thời gian và tiền bạc.</li>
  <li><b>V-Model (Slide 84):</b> Gắn cặp trực tiếp từng pha phát triển với pha kiểm thử tương ứng: <i>Đặc tả yêu cầu ↔ Kiểm thử hệ thống</i>; <i>Thiết kế kiến trúc ↔ Kiểm thử tích hợp</i>; <i>Thiết kế chi tiết ↔ Kiểm thử đơn vị</i> (đỉnh dưới là <i>Mã hóa</i>). Phù hợp hệ thống yêu cầu kiểm thử/xác minh nghiêm ngặt.</li>
  <li><b>Iterative — Lặp (Slide 85):</b> Thực hiện lặp chu trình <code>Đặc tả → Phát triển → Hợp thức hóa</code> qua nhiều phiên bản (đầu tiên → trung gian → cuối cùng). Phù hợp khi có nhiều điểm chưa rõ cần cải tiến dần.</li>
  <li><b>Spiral Model — Xoắn ốc (Slide 86):</b> Kết hợp lặp và quản lý rủi ro qua từng vòng phát triển.</li>
  <li><b>Unified Model / UP (Slide 87):</b> Chia 4 pha theo thời gian (với góc nhìn quản lý đi từ <i>Đặt vấn đề → Giải quyết vấn đề → Thực hiện</i>): <b>Inception</b> (Khởi đầu), <b>Elaboration</b> (Phác thảo), <b>Construction</b> (Xây dựng), <b>Transition</b> (Chuyển giao).</li>
  <li><b>Agile / Scrum / XP (Slide 88):</b> <i>Agile</i> là cách tiếp cận linh hoạt; <i>Scrum</i> là framework tổ chức theo các <b>Sprint</b>; <i>Extreme Programming (XP)</i> là khung tập trung vào thực tiễn kỹ thuật tạo phần mềm chất lượng cao trong Agile. Phù hợp với Web/Mobile, E-commerce, SaaS, sản phẩm số có yêu cầu hay đổi. <i>Hạn chế:</i> đòi hỏi khách hàng tham gia thường xuyên, nhóm tự tổ chức tốt và quản lý phạm vi chặt.</li>
</ul>
<div class="th-note"><b>Lưu ý quan trọng (Slide 89):</b> <b>Agile không có nghĩa là không cần phân tích, thiết kế hoặc tài liệu.</b> Ngoài ra, <b>DevOps</b> kết nối Development và Operations khi cần triển khai, vận hành và cải tiến liên tục.</div>
<p><b>Lựa chọn phương pháp theo loại hệ thống (Slide 90):</b></p>
<div class="visual-table-wrap"><table class="cmp-table">
  <thead><tr><th>Loại ứng dụng / hệ thống</th><th>Phương pháp thường phù hợp</th><th>Lý do</th></tr></thead>
  <tbody>
    <tr><td>Website thương mại điện tử</td><td>Agile / Scrum, Incremental</td><td>Thường xuyên cải tiến tính năng</td></tr>
    <tr><td>Mobile App</td><td>Agile / Scrum, Prototyping</td><td>Cần phản hồi UX/UI và thay đổi nhanh</td></tr>
    <tr><td>Hệ thống ERP</td><td>Hybrid, Iterative, Incremental</td><td>Cấu hình, tích hợp và triển khai theo module</td></tr>
    <tr><td>Hệ thống quản lý bệnh viện</td><td>Hybrid, V-Model hoặc quy trình có kiểm soát</td><td>Yêu cầu nghiệp vụ, dữ liệu và kiểm thử nghiêm ngặt</td></tr>
    <tr><td>Phần mềm điều khiển ô tô</td><td>V-Model, quy trình có kiểm soát</td><td>An toàn, xác minh và kiểm thử chặt chẽ</td></tr>
    <tr><td>Hệ thống nội bộ đơn giản</td><td>Waterfall hoặc Iterative</td><td>Phụ thuộc mức độ ổn định yêu cầu</td></tr>
    <tr><td>Startup / sản phẩm mới</td><td>Agile / Scrum, Prototyping</td><td>Cần thử nghiệm và xác nhận thị trường</td></tr>
  </tbody>
</table></div>
<div class="th-thm"><b>Tóm tắt Chương 1 (Slide 92):</b> Mô hình hóa hệ thống theo nhiều mức trừu tượng, miền ứng dụng và góc nhìn bên liên quan → tiếp cận <b>OOAD</b> lấy đối tượng làm trung tâm → áp dụng khung nhìn <b>4+1</b> của Philippe Kruchten → biểu diễn bằng ngôn ngữ <b>UML</b> xuyên suốt Phân tích và Thiết kế → tạo ra Hệ thống thông tin doanh nghiệp có giá trị.</div>`,
      visual: {
        kind: "table",
        headers: ["Phương pháp", "Ý tưởng chính", "Đặc điểm"],
        rows: [
          ["Waterfall", "Phát triển theo các giai đoạn tuần tự", "Yêu cầu và kế hoạch xác định tương đối sớm"],
          ["V-Model", "Phát triển và kiểm thử liên kết theo từng mức", "Chú trọng kiểm thử và xác minh"],
          ["Iterative", "Phát triển qua nhiều vòng lặp", "Liên tục cải tiến giải pháp"],
          ["Incremental", "Phát triển và bàn giao từng phần", "Mỗi phiên bản bổ sung chức năng"],
          ["Prototyping", "Tạo mẫu để khám phá và xác nhận yêu cầu", "Hữu ích khi yêu cầu chưa rõ"],
          ["Agile / Scrum", "Phát triển linh hoạt, chia nhỏ công việc", "Phản hồi thường xuyên, thích ứng thay đổi"]
        ],
        caption: "So sánh các phương pháp phát triển phần mềm (Slide 81)"
      }
    }
  ],
  examTraps: [
    "<b>Systems Thinking ≠ Systems Theory</b> (Slide 7): Systems Theory hỏi “hệ thống là gì, hoạt động theo nguyên lý nào”; Systems Thinking hỏi “tôi nên tư duy về vấn đề/hệ thống như thế nào” (<code>Elements + Relationships + Purpose</code>).",
    "<b>Model ≠ Reality</b> (Slide 12): Không có một mô hình duy nhất đúng cho hệ thống; mô hình tốt là mô hình phản ánh đúng khía cạnh cần giải quyết chứ không phải vẽ đủ mọi chi tiết thực tế.",
    "<b>Software Development ≠ Systems Development</b> (Slide 62): Software Development chỉ tạo phần mềm; Systems Development tạo giải pháp vận hành trong tổ chức gồm con người, quy trình, dữ liệu và công nghệ.",
    "<b>Lệch số phiên bản UML 1997</b> giữa Slide 38 (ghi UML 1.0) và Slide 45 (ghi UML 1.1): phiên bản OMG chính thức chuẩn hóa năm 1997 là <b>UML 1.1</b> (UML 1.0 là bản đệ trình đầu năm 1997).",
    "<b>Use Case View (+1)</b> là góc nhìn <i>dẫn dắt trung tâm</i> (từ ngoài vào) trong mô hình 4+1; đừng nhầm với Logical View (cấu trúc lớp bên trong) hay Process View (lớp chủ động, đồng bộ/song song).",
    "<b>V-Model:</b> Yêu cầu ↔ Kiểm thử hệ thống; Kiến trúc ↔ Kiểm thử tích hợp; Thiết kế chi tiết ↔ Kiểm thử đơn vị — rất dễ ghép nhầm cặp trong câu trắc nghiệm!",
    "<b>4 pha của Unified Model (UP):</b> Inception (Khởi đầu) → Elaboration (Phác thảo) → Construction (Xây dựng) → Transition (Chuyển giao). Và lưu ý: <b>Agile không có nghĩa là bỏ qua phân tích, thiết kế hay tài liệu</b>."
  ]
});
