window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};

window.STUDY_HUB_IT3120_DATA.flashcards = [
  // Ch.1 (4)
  {
    id: "it3120_fc_01", chapter: 1, category: "Tư duy hệ thống",
    frontTitle: "5 nguyên lý mô hình hóa hệ thống",
    frontBody: "Nêu 5 nguyên lý chủ đạo khi mô hình hóa một hệ thống thông tin phức tạp.",
    backHtml: "<ol><li><b>Abstraction</b> (Trừu tượng hóa): chỉ giữ lại yếu tố cần quan tâm.</li><li><b>Decomposition</b> (Phân rã): chia hệ thống lớn thành phần nhỏ dễ quản lý.</li><li><b>Separation of Concerns</b>: mỗi mô hình tập trung vào một mối quan tâm.</li><li><b>Multiple Views</b>: cần nhiều góc nhìn cho các bên liên quan khác nhau.</li><li><b>Consistency &amp; Traceability</b>: nhất quán và truy vết được với yêu cầu.</li></ol>"
  },
  {
    id: "it3120_fc_02", chapter: 1, category: "Mô hình 4+1",
    frontTitle: "Mô hình góc nhìn 4+1 (Philippe Kruchten)",
    frontBody: "Kể tên 5 góc nhìn trong kiến trúc 4+1 và vai trò của góc nhìn trung tâm (+1).",
    backHtml: "<ul><li><b>Logical View</b>: cấu trúc tĩnh và động bên trong (Class, Object, Sequence).</li><li><b>Process View</b>: luồng điều khiển, đồng bộ, song song (Activity, State, Sequence).</li><li><b>Development / Implementation View</b>: tổ chức module, gói, component.</li><li><b>Physical / Deployment View</b>: triển khai trên phần cứng/server/network.</li><li><b>+1 Scenario (Use Case) View</b>: góc nhìn trung tâm dẫn dắt và xác minh 4 góc nhìn còn lại.</li></ul>"
  },
  {
    id: "it3120_fc_03", chapter: 1, category: "Tiếp cận PTTK",
    frontTitle: "So sánh Hướng cấu trúc vs Hướng đối tượng",
    frontBody: "Điểm khác biệt cốt lõi giữa Structured Approach (SSAD) và Object-Oriented Approach (OOAD)?",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Hướng cấu trúc (SSAD)</th><th>Hướng đối tượng (OOAD)</th></tr></thead><tbody><tr><td>Trọng tâm</td><td>Tiến trình / chức năng, luồng dữ liệu</td><td>Đối tượng (đóng gói dữ liệu + hành vi)</td></tr><tr><td>Mô hình chính</td><td>DFD, ERD, Function Tree</td><td>UML (Use Case, Class, Sequence, State...)</td></tr><tr><td>Hạn chế / Ưu thế</td><td>Dễ tách rời dữ liệu &amp; chức năng, khó bảo trì</td><td>Tái sử dụng, mô-đun hóa, mở rộng tốt</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_04", chapter: 1, category: "OOAD &amp; SDLC",
    frontTitle: "4 nguyên tắc OO &amp; 3 phương pháp tạo nên UML",
    frontBody: "4 nguyên tắc cơ bản của OOP/OOAD là gì? UML hợp nhất từ 3 phương pháp lịch sử nào?",
    backHtml: "<b>4 nguyên tắc OO:</b> <b>Encapsulation</b> (đóng gói), <b>Inheritance</b> (kế thừa), <b>Abstraction</b> (trừu tượng hóa), <b>Polymorphism</b> (đa hình).<br><b>3 phương pháp hợp nhất thành UML:</b> OOD (Grady Booch), OOSE (Ivar Jacobson) và OMT (Jim Rumbaugh). OMG chuẩn hóa UML 1.1 năm 1997."
  },

  // Ch.2 (4)
  {
    id: "it3120_fc_05", chapter: 2, category: "Biên hệ thống",
    frontTitle: "System Context vs Boundary vs Scope",
    frontBody: "Phân biệt 3 khái niệm dễ nhầm: System Context, System Boundary và System Scope.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Khái niệm</th><th>Ý nghĩa</th><th>Ví dụ (Pet Clinic)</th></tr></thead><tbody><tr><td><b>System Context</b></td><td>Môi trường, actor, hệ thống ngoài tương tác với HT</td><td>Chủ nuôi, bác sĩ, cổng thanh toán, SMS</td></tr><tr><td><b>System Boundary</b></td><td>Đường phân định bên trong và bên ngoài hệ thống</td><td>Ranh giới phần mềm quản lý phòng khám</td></tr><tr><td><b>System Scope</b></td><td>Những gì dự án cam kết làm (In/Out/Future Scope)</td><td>Bản v1: đặt lịch, hồ sơ, thanh toán, báo cáo</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_06", chapter: 2, category: "Khung DVF",
    frontTitle: "DVF &amp; Chuỗi lập luận Desirability",
    frontBody: "DVF gồm 3 góc đánh giá nào? Thứ tự lập luận đúng khi xác định cơ hội hệ thống thông tin?",
    backHtml: "<ul><li><b>Desirability</b>: người dùng có thực sự cần không?</li><li><b>Feasibility</b>: tổ chức có đủ khả năng thực hiện không?</li><li><b>Viability</b>: giải pháp có tạo giá trị bền vững cho tổ chức không?</li></ul><p><b>Chuỗi lập luận đúng:</b> Problem → Need → Value → Opportunity → Solution (tránh nhảy thẳng từ Problem sang Solution).</p>"
  },
  {
    id: "it3120_fc_07", chapter: 2, category: "Khả thi TELOS",
    frontTitle: "5 chiều khả thi TELOS &amp; Lưu ý kỹ thuật",
    frontBody: "Giải nghĩa từng chữ cái trong TELOS và giải thích vì sao Technically possible ≠ Technically feasible.",
    backHtml: "<b>TELOS:</b> <b>T</b>echnical (Kỹ thuật) · <b>E</b>conomic (Kinh tế) · <b>L</b>egal (Pháp lý) · <b>O</b>perational (Vận hành) · <b>S</b>chedule (Tiến độ).<br><b>Lưu ý:</b> Một công nghệ có thể tồn tại trên thị trường (<i>possible</i>), nhưng nếu tổ chức thiếu dữ liệu, hạ tầng, chuyên môn hoặc không tích hợp được thì vẫn <b>không khả thi</b> (<i>feasible</i>)."
  },
  {
    id: "it3120_fc_08", chapter: 2, category: "Khả thi kinh tế",
    frontTitle: "Công thức NPV, ROI &amp; Hoàn vốn (Payback)",
    frontBody: "Viết công thức tính PV, NPV, ROI và tiêu chí kết luận dự án khả thi kinh tế.",
    backHtml: "<ul><li><b>PV<sub>t</sub></b> = CF<sub>t</sub> / (1 + r)<sup>t</sup></li><li><b>NPV</b> = Σ PV<sub>t</sub> − C<sub>0</sub> = PV(Lợi ích) − PV(Chi phí). Khả thi khi <b>NPV &gt; 0</b>.</li><li><b>ROI</b> = (PV<sub>Lợi ích</sub> − PV<sub>Chi phí</sub>) / PV<sub>Chi phí</sub> × 100%</li><li><b>Payback / Break-even</b>: thời điểm dòng tiền ròng tích lũy chuyển từ âm sang dương.</li></ul>"
  },

  // Ch.3 (4)
  {
    id: "it3120_fc_09", chapter: 3, category: "Nghiệp vụ",
    frontTitle: "Business Capability vs Function vs Process",
    frontBody: "So sánh câu hỏi cốt lõi và mức độ ổn định của Capability, Function và Process.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Khái niệm</th><th>Câu hỏi cốt lõi</th><th>Độ ổn định</th><th>Ví dụ</th></tr></thead><tbody><tr><td><b>Capability</b></td><td>Chúng ta có thể làm gì?</td><td>Rất cao</td><td>Xử lý thanh toán số</td></tr><tr><td><b>Function</b></td><td>Ai quản lý nó?</td><td>Bán ổn định</td><td>Phòng Tài chính / Kế toán</td></tr><tr><td><b>Process</b></td><td>Chúng ta làm như thế nào?</td><td>Động</td><td>Quẹt thẻ → Kiểm tra → Trừ tiền</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_10", chapter: 3, category: "Yêu cầu BABOK",
    frontTitle: "4 tầng yêu cầu BABOK &amp; Quy tắc 1–10–100",
    frontBody: "Kể tên 4 loại yêu cầu theo BABOK 3.0 và ý nghĩa của quy tắc chi phí 1–10–100.",
    backHtml: "<b>4 tầng BABOK:</b> (1) Business Requirements (Tại sao), (2) Stakeholder Requirements (Ai cần gì), (3) Solution Requirements (gồm FR &amp; NFR), (4) Transition Requirements (điều kiện chuyển đổi AS-IS → TO-BE).<br><b>1–10–100:</b> Chi phí sửa lỗi yêu cầu tăng gấp bội theo pha: 1 USD (phân tích) → 5 USD (thiết kế) → 10 USD (code) → 20 USD (test) → 200 USD (sau bàn giao)."
  },
  {
    id: "it3120_fc_11", chapter: 3, category: "Kỹ nghệ yêu cầu",
    frontTitle: "Functional vs Non-Functional &amp; User Story vs Use Case",
    frontBody: "Phân biệt FR vs NFR và khi nào ưu tiên User Story hay Use Case?",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Cặp so sánh</th><th>Vế trái</th><th>Vế phải</th></tr></thead><tbody><tr><td><b>FR vs NFR</b></td><td>Chức năng hệ thống phải có (đăng nhập, tìm kiếm)</td><td>Chất lượng &amp; ràng buộc (tốc độ &lt; 2s, HTTPS, 99.9%)</td></tr><tr><td><b>User Story vs Use Case</b></td><td>Ngắn gọn cho Agile/MVP: Là [vai trò], tôi muốn..., để...</td><td>Chính thức, chi tiết nhiều nhánh/ngoại lệ cho SRS phức tạp</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_12", chapter: 3, category: "BPMN 2.0",
    frontTitle: "Các thành phần chính của BPMN 2.0",
    frontBody: "Phân biệt Pool vs Lane và Sequence Flow vs Message Flow trong BPMN 2.0.",
    backHtml: "<ul><li><b>Pool</b>: đại diện cho một bên/tổ chức tham gia độc lập; <b>Lane</b>: phân loại vai trò/bộ phận bên trong Pool.</li><li><b>Sequence Flow</b> (nét liền): thứ tự hoạt động <b>trong cùng 1 Pool</b>.</li><li><b>Message Flow</b> (nét đứt): trao đổi thông điệp <b>giữa 2 Pool khác nhau</b>.</li><li><b>Flow Objects</b>: Events, Activities, Gateways (XOR/AND/OR).</li></ul>"
  },

  // Ch.4 (4)
  {
    id: "it3120_fc_13", chapter: 4, category: "AS-IS → TO-BE",
    frontTitle: "Quy trình AS-IS → TO-BE &amp; IPO-D",
    frontBody: "Vì sao TO-BE không đơn giản là &quot;AS-IS + máy tính&quot;? Giải nghĩa mô hình IPO-D.",
    backHtml: "<p><b>TO-BE</b> phải giải quyết Pain Points/Gaps bằng cách thay đổi trách nhiệm hoặc quy trình (Eliminate, Automate, Integrate, Control, Simplify), sau đó mới xác định System Responsibility → System Functions.</p><p><b>IPO-D:</b> <b>I</b>nput (đầu vào) → <b>T</b>ransformation (xử lý/quy tắc) → <b>O</b>utput (kết quả) + <b>D</b>ependency (phụ thuộc trước/sau).</p>"
  },
  {
    id: "it3120_fc_14", chapter: 4, category: "Use Case",
    frontTitle: "Business Use Case (BUC) vs System Use Case (SUC)",
    frontBody: "Phân biệt cấp độ và câu hỏi trọng tâm của BUC và SUC.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>BUC (Nghiệp vụ)</th><th>SUC (Hệ thống)</th></tr></thead><tbody><tr><td>Góc nhìn</td><td>Thế giới kinh doanh / tổ chức</td><td>Thế giới phần mềm / kỹ thuật</td></tr><tr><td>Câu hỏi</td><td>Doanh nghiệp cần đạt mục tiêu gì?</td><td>Hệ thống hỗ trợ tác nhân ra sao?</td></tr><tr><td>Ví dụ (Thư viện)</td><td>Quản lý mượn/trả sách</td><td>Kiểm tra tình trạng sách, ghi phiếu mượn</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_15", chapter: 4, category: "So sánh UML",
    frontTitle: "So sánh &lt;&lt;include&gt;&gt; vs &lt;&lt;extend&gt;&gt;",
    frontBody: "Phân biệt quan hệ &lt;&lt;include&gt;&gt; và &lt;&lt;extend&gt;&gt; trong sơ đồ Use Case UML 2.x (bắt buộc hay tùy chọn, chiều mũi tên?).",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>&lt;&lt;include&gt;&gt;</th><th>&lt;&lt;extend&gt;&gt;</th></tr></thead><tbody><tr><td>Tính bắt buộc</td><td><b>Bắt buộc</b> — luôn thực thi khi chạy Base</td><td><b>Tùy chọn</b> — chỉ chạy khi thỏa điều kiện</td></tr><tr><td>Chiều mũi tên đứt</td><td><b>Base ---&gt; Included</b> (Base gọi Sub)</td><td><b>Extension ---&gt; Base</b> (chỉ ngược về Base)</td></tr><tr><td>Mục đích</td><td>Tách hành vi chung dùng lại nhiều nơi</td><td>Bổ sung ngoại lệ / tùy chọn tại extension point</td></tr><tr><td>Ví dụ</td><td>Đặt hàng &lt;&lt;include&gt;&gt; Thanh toán</td><td>Áp mã giảm giá &lt;&lt;extend&gt;&gt; Thanh toán</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_16", chapter: 4, category: "Activity &amp; Event",
    frontTitle: "3 loại Event &amp; Cặp Fork–Join trong Activity",
    frontBody: "Kể tên 3 loại sự kiện trong Event Modeling và quy tắc dùng thanh Fork–Join.",
    backHtml: "<ul><li><b>External Event</b>: do tác nhân bên ngoài kích hoạt (khách bấm đặt hàng).</li><li><b>Temporal Event</b>: kích hoạt theo thời gian (cuối tháng tạo báo cáo lương).</li><li><b>State Event</b>: kích hoạt khi dữ liệu đạt ngưỡng nội bộ (tồn kho giảm dưới mức tối thiểu).</li></ul><p><b>Quy tắc Activity:</b> <b>Decision/Merge</b> dùng cho rẽ nhánh điều kiện <code>[guard]</code>; <b>Fork/Join</b> mở và đóng các nhánh chạy <b>song song</b> (đã Fork thì phải Join).</p>"
  },

  // Ch.5 (4)
  {
    id: "it3120_fc_17", chapter: 5, category: "Domain Modeling",
    frontTitle: "3 kỹ thuật Domain Modeling &amp; Quy trình F–I–C",
    frontBody: "Vai trò của Noun Analysis, Conceptual Map và CRC Cards bổ sung cho nhau như thế nào?",
    backHtml: "<ol><li><b>Noun Analysis</b>: trích xuất danh từ từ nghiệp vụ để <b>tìm</b> candidate concepts.</li><li><b>Conceptual Map</b>: dùng động từ để <b>nối</b> quan hệ giữa các concept (có thể phát hiện class trung gian thiếu như OrderItem).</li><li><b>CRC Cards</b> (Class–Responsibility–Collaboration): <b>kiểm tra và phân công</b> trách nhiệm cùng các lớp cộng tác.</li></ol><p>Quy trình F–I–C: <b>Function → Information → Concept</b>.</p>"
  },
  {
    id: "it3120_fc_18", chapter: 5, category: "Class Diagram",
    frontTitle: "4 loại quan hệ cấu trúc &amp; Quy trình chọn",
    frontBody: "Khi gặp 2 lớp A và B, nên đặt câu hỏi theo thứ tự nào để chọn đúng quan hệ UML?",
    backHtml: "<ol><li>A có phải là một loại của B (<b>IS-A</b>)? → <b>Generalization</b> (tam giác rỗng nét liền).</li><li>A và B có liên kết nghiệp vụ (có động từ nối)? → <b>Association</b> (nét liền + multiplicity).</li><li>A là toàn thể, B là bộ phận (<b>Whole–Part</b>)? → xem xét <b>Aggregation</b> (◇) hoặc <b>Composition</b> (◆).</li><li>Nếu chỉ dùng tạm trong 1 tham số/phương thức → <b>Dependency</b> (mũi tên nét đứt).</li></ol>"
  },
  {
    id: "it3120_fc_19", chapter: 5, category: "So sánh UML",
    frontTitle: "So sánh Aggregation vs Composition",
    frontBody: "Phân biệt hai quan hệ Whole–Part: Aggregation (tụ hợp) và Composition (hợp thành).",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Aggregation (Tụ hợp)</th><th>Composition (Hợp thành)</th></tr></thead><tbody><tr><td>Ký hiệu UML</td><td>Hình thoi <b>rỗng</b> (◇—) ở phía Whole</td><td>Hình thoi <b>đặc</b> (◆—) ở phía Whole</td></tr><tr><td>Mức độ gắn kết</td><td>Yếu (Has-a lỏng lẻo)</td><td>Mạnh (Is-part-of chặt chẽ)</td></tr><tr><td>Vòng đời của Part</td><td><b>Độc lập</b> — Whole mất thì Part vẫn tồn tại</td><td><b>Phụ thuộc</b> — Whole hủy thì Part bị hủy theo</td></tr><tr><td>Ví dụ (Slides L05)</td><td>University ◇— Lecturer; Team ◇— Player</td><td>Appointment ◆— AppointmentItem</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_20", chapter: 5, category: "So sánh Class",
    frontTitle: "So sánh Domain Class (Analysis) vs Design Class",
    frontBody: "Điểm khác biệt chính giữa Domain/Analysis Class Diagram và Design Class Diagram?",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Domain / Analysis Class</th><th>Design Class</th></tr></thead><tbody><tr><td>Miền biểu diễn</td><td>Problem domain (khái niệm nghiệp vụ)</td><td>Solution domain (cấu trúc phần mềm)</td></tr><tr><td>Công nghệ</td><td>Độc lập công nghệ / framework</td><td>Nhận biết ngôn ngữ, framework, API, ORM</td></tr><tr><td>Thuộc tính</td><td>Mức khái niệm nghiệp vụ</td><td>Có kiểu dữ liệu cụ thể, visibility (<code>+ - #</code>)</td></tr><tr><td>Hành vi</td><td>Responsibilities (từ CRC)</td><td>Method signatures đầy đủ tham số &amp; return</td></tr><tr><td>Quan hệ</td><td>Domain association + multiplicity</td><td>Dependencies, navigability, Repository/DAO</td></tr></tbody></table>"
  },

  // Ch.6 (4)
  {
    id: "it3120_fc_21", chapter: 6, category: "SSD vs Sequence",
    frontTitle: "System Behavior (SSD) vs Object Behavior",
    frontBody: "Sự khác nhau giữa System Sequence Diagram (SSD) và Sequence Diagram mức thiết kế?",
    backHtml: "<ul><li><b>SSD (Black-box)</b>: coi cả hệ thống là 1 lifeline duy nhất <code>:System</code>. Chỉ thể hiện System Events (actor gửi vào) và System Responses (trả ra).</li><li><b>Object Sequence Diagram (White-box)</b>: mở hộp hệ thống thành các đối tượng nội bộ (UI, Controller, Service, Entity, Repository) cộng tác qua message để hiện thực Use Case.</li></ul>"
  },
  {
    id: "it3120_fc_22", chapter: 6, category: "So sánh UML",
    frontTitle: "So sánh Sequence vs Communication Diagram",
    frontBody: "So sánh hai loại Interaction Diagram: Sequence Diagram và Communication Diagram.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Sequence Diagram</th><th>Communication Diagram</th></tr></thead><tbody><tr><td>Trọng tâm</td><td><b>Thứ tự thời gian</b> của các message (trục dọc)</td><td><b>Cấu trúc cộng tác</b> / liên kết giữa các object</td></tr><tr><td>Biểu diễn thứ tự</td><td>Đọc từ trên xuống dưới dọc Lifeline</td><td><b>Đánh số Dewey</b> (1, 1.1, 1.2, 2...) trên Link</td></tr><tr><td>Ký hiệu điều khiển</td><td>Khung <code>alt</code>, <code>opt</code>, <code>loop</code>, <code>break</code></td><td>Guard <code>[điều kiện]</code> trước số, dấu <code>*</code> cho lặp</td></tr><tr><td>Ứng dụng tốt nhất</td><td>Phân tích kịch bản chi tiết, ánh xạ ra code</td><td>Gọn không gian, rà soát ai giao tiếp với ai</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_23", chapter: 6, category: "State Machine",
    frontTitle: "Cú pháp Transition &amp; Vai trò State Machine",
    frontBody: "State khác gì một thuộc tính dữ liệu status thông thường? Viết cú pháp chuẩn của một Transition.",
    backHtml: "<p><b>Cú pháp Transition:</b> <code>event [guard] / action</code> (trigger kích hoạt → kiểm tra điều kiện guard → thực hiện action và chuyển trạng thái mới).</p><p><b>Khác thuộc tính dữ liệu:</b> State không chỉ lưu giá trị mà còn <b>quyết định hành vi nào được phép xảy ra</b> (vd: Appointment ở trạng thái Completed thì không cho phép Cancel).</p>"
  },
  {
    id: "it3120_fc_24", chapter: 6, category: "Advanced Behavior",
    frontTitle: "Timing Diagram, IOD &amp; Ánh xạ sang Method",
    frontBody: "Khi nào dùng Timing Diagram và Interaction Overview Diagram (IOD)? Ánh xạ Sequence sang Class thế nào?",
    backHtml: "<ul><li><b>Timing Diagram</b>: khi thời điểm và thời lượng là yêu cầu quan trọng (ADAS, IoT, nhúng, ràng buộc <code>{1..5s}</code>).</li><li><b>IOD</b>: kết hợp Activity Diagram với khung tương tác <code>ref</code>/<code>sd</code> để điều phối nhiều kịch bản phức tạp.</li><li><b>Ánh xạ sang code:</b> Object → Class · <b>Message → Method ở Class nhận</b> · Params/Return → Signature · Guard → Validation.</li></ul>"
  },

  // Ch.7 (4)
  {
    id: "it3120_fc_25", chapter: 7, category: "Chất lượng thiết kế",
    frontTitle: "Connascence &amp; Law of Demeter",
    frontBody: "Giải thích nguyên tắc giảm phụ thuộc theo Connascence và 4 đối tượng được phép gọi trong Law of Demeter.",
    backHtml: "<ul><li><b>Connascence</b>: giảm từ Dynamic → Static, từ mạnh (Position/Algorithm) → yếu (Name). Nếu bắt buộc mạnh thì đặt gần nhau.</li><li><b>Law of Demeter</b> (&quot;chỉ nói với bạn trực tiếp&quot;): gửi thông điệp tới (1) chính nó, (2) thuộc tính của nó, (3) tham số truyền vào, (4) đối tượng tự tạo trong method.</li></ul>"
  },
  {
    id: "it3120_fc_26", chapter: 7, category: "So sánh Thiết kế",
    frontTitle: "So sánh Cohesion vs Coupling",
    frontBody: "Phân biệt Cohesion (tính gắn kết) và Coupling (độ khớp nối). Mục tiêu thiết kế tốt là gì?",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Cohesion (Tính gắn kết)</th><th>Coupling (Độ khớp nối)</th></tr></thead><tbody><tr><td>Phạm vi đo</td><td><b>Bên trong</b> một module / lớp</td><td><b>Giữa các</b> module / lớp với nhau</td></tr><tr><td>Ý nghĩa</td><td>Mức độ tập trung phục vụ chung một trách nhiệm</td><td>Mức độ phụ thuộc (sửa A phải sửa B)</td></tr><tr><td>Mục tiêu</td><td><b>High Cohesion</b> (tốt nhất: Functional)</td><td><b>Low Coupling</b> (giao tiếp qua interface)</td></tr><tr><td>Lợi ích</td><td>Dễ hiểu, dễ bảo trì, đúng SRP</td><td>Dễ thay thế, test độc lập, giảm lan lỗi</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_27", chapter: 7, category: "So sánh Phân rã",
    frontTitle: "So sánh Horizontal vs Vertical Partitioning",
    frontBody: "Phân biệt phân chia ngang (Horizontal) và phân chia dọc (Vertical) trong thiết kế kiến trúc (và mở rộng lưu trữ).",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Phân rã ngang (Horizontal)</th><th>Phân rã dọc (Vertical)</th></tr></thead><tbody><tr><td>Theo kiến trúc (L07)</td><td><b>Layers</b> — tách theo concern kỹ thuật (UI / App / Domain / Data)</td><td><b>Subsystems</b> — tách theo miền nghiệp vụ (Appointment / Billing / Patient)</td></tr><tr><td>Câu hỏi trả lời</td><td>Loại trách nhiệm kỹ thuật nào?</td><td>Lĩnh vực kinh doanh nào?</td></tr><tr><td>Mở rộng CSDL</td><td>Chia theo <b>hàng</b> (sharding) sang nhiều nút cùng schema</td><td>Chia theo <b>cột / bảng</b> tách nhóm thuộc tính ít/nhiều dùng</td></tr><tr><td>Kết hợp thực tế</td><td colspan=\"2\">Một hệ thống lớn thường kết hợp cả 2: chia dọc thành Subsystems, trong mỗi Subsystem chia ngang thành Layers.</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_28", chapter: 7, category: "Kiến trúc &amp; C4",
    frontTitle: "4 cấp độ mô hình C4 (Simon Brown)",
    frontBody: "Kể tên 4 cấp độ chính và 2 góc nhìn nâng cao của mô hình C4; khi nào phối hợp C4 với UML?",
    backHtml: "<ul><li><b>C1 Context</b>: hệ thống, người dùng và hệ thống bên ngoài.</li><li><b>C2 Containers</b>: các đơn vị chạy độc lập (Web, Mobile, API, DB).</li><li><b>C3 Components</b>: các khối/module logic bên trong 1 container.</li><li><b>C4 Code</b>: class/interface/ERD (thường chỉ vẽ cho phần phức tạp).</li></ul><p>2 góc nhìn nâng cao: <b>Deployment View</b> &amp; <b>Dynamic View</b>. Thực tế dùng C4 cho mức 1–3 và UML (Sequence, State, Class) cho chi tiết.</p>"
  },

  // Ch.8 (4)
  {
    id: "it3120_fc_29", chapter: 8, category: "BCE &amp; GRASP",
    frontTitle: "Phân loại lớp BCE &amp; 3 mẫu GRASP cơ bản",
    frontBody: "Kể tên vai trò của Boundary, Control, Entity và 3 mẫu GRASP phổ biến nhất khi gán trách nhiệm.",
    backHtml: "<ul><li><b>&lt;&lt;boundary&gt;&gt;</b>: giao tiếp actor/API ngoài, không chứa business logic.</li><li><b>&lt;&lt;control&gt;&gt;</b>: điều phối Use Case, dàn xếp giữa boundary và entity.</li><li><b>&lt;&lt;entity&gt;&gt;</b>: dữ liệu nghiệp vụ bền vững và quy tắc cốt lõi.</li></ul><p><b>3 GRASP cơ bản:</b> <b>Information Expert</b> (giao cho lớp có đủ dữ liệu nhất), <b>Creator</b> (ai chứa/sử dụng chặt thì tạo), <b>Controller</b> (nhận system event từ UI).</p>"
  },
  {
    id: "it3120_fc_30", chapter: 8, category: "Nguyên lý SOLID",
    frontTitle: "5 nguyên lý SOLID + DRY, KISS, YAGNI",
    frontBody: "Giải nghĩa ngắn gọn S, O, L, I, D và ý nghĩa 3 nguyên lý phụ trợ DRY, KISS, YAGNI.",
    backHtml: "<ul><li><b>S</b>RP: một lớp chỉ có một lý do để thay đổi.</li><li><b>O</b>CP: mở để mở rộng, đóng để sửa đổi.</li><li><b>L</b>SP: lớp con thay thế được lớp cha không làm hỏng hành vi.</li><li><b>I</b>SP: chia nhỏ interface thay vì một interface đa năng.</li><li><b>D</b>IP: phụ thuộc vào abstraction/interface, không phụ thuộc cài đặt cụ thể.</li></ul><p><b>DRY</b> (không lặp lại) · <b>KISS</b> (giữ đơn giản) · <b>YAGNI</b> (chỉ thiết kế khi thực sự cần).</p>"
  },
  {
    id: "it3120_fc_31", chapter: 8, category: "Design by Contract",
    frontTitle: "Design by Contract (DbC) &amp; Visibility",
    frontBody: "Phân biệt Precondition, Postcondition và Invariant. Vi phạm mỗi điều kiện là lỗi của bên nào?",
    backHtml: "<ul><li><b>Precondition</b>: bên gọi (caller) phải đảm bảo trước khi gọi → vi phạm là <b>lỗi của caller</b>.</li><li><b>Postcondition</b>: phương thức cam kết đúng sau khi chạy → vi phạm là <b>lỗi của callee</b>.</li><li><b>Invariant</b>: bất biến luôn đúng suốt vòng đời đối tượng.</li></ul><p><b>Visibility UML:</b> <code>+</code> public · <code>-</code> private · <code>#</code> protected · <code>~</code> package (bảo vệ đóng gói).</p>"
  },
  {
    id: "it3120_fc_32", chapter: 8, category: "Đặc tả &amp; Transaction",
    frontTitle: "OCL, Processing Logic &amp; Transaction Boundary",
    frontBody: "OCL có đặc điểm gì? Transaction Boundary được xác định nhằm mục đích gì?",
    backHtml: "<ul><li><b>OCL</b> (Object Constraint Language): ngôn ngữ <b>khai báo</b>, có kiểu dữ liệu, không làm thay đổi trạng thái hệ thống, bổ sung ràng buộc mà sơ đồ UML không diễn tả hết.</li><li><b>Processing Logic</b>: biểu diễn bằng Visual (Activity, Sequence, State) hoặc Textual (Pseudo-code, Decision Table/Tree, OCL).</li><li><b>Transaction Boundary</b>: gom nhóm tối thiểu các thay đổi dữ liệu phải thành công toàn bộ hoặc rollback toàn bộ (<b>ACID</b>).</li></ul>"
  },

  // Ch.9 (4)
  {
    id: "it3120_fc_33", chapter: 9, category: "So sánh CSDL",
    frontTitle: "So sánh Logical ERD vs Physical DB",
    frontBody: "Phân biệt mô hình dữ liệu mức Logic (Logical ERD) và thiết kế CSDL mức Vật lý (Physical DB).",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Logical ERD / Model</th><th>Physical DB Design</th></tr></thead><tbody><tr><td>Mức phụ thuộc</td><td><b>Độc lập DBMS</b> (nền tảng)</td><td><b>Phụ thuộc DBMS</b> cụ thể (PostgreSQL, MySQL...)</td></tr><tr><td>Thành phần chính</td><td>Thực thể, thuộc tính, quan hệ, PK/FK, chuẩn hóa</td><td>Kiểu dữ liệu vật lý, Index, Partition, Tablespace, Constraints</td></tr><tr><td>Mục tiêu</td><td>Đúng nghiệp vụ, tránh dư thừa &amp; dị thường</td><td>Tối ưu hiệu năng truy vấn, lưu trữ &amp; sao lưu</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_34", chapter: 9, category: "Ánh xạ ERD → Bảng",
    frontTitle: "Quy tắc ánh xạ 1:1, 1:N, N:N &amp; Kế thừa",
    frontBody: "Ánh xạ 3 loại bội số quan hệ và 3 chiến lược ánh xạ kế thừa (Generalization) sang RDBMS?",
    backHtml: "<ul><li><b>1:1</b>: đặt FK kèm ràng buộc <b>UNIQUE</b>.</li><li><b>1:N</b>: lấy PK phía <b>1</b> làm FK phía <b>N</b>.</li><li><b>N:N</b>: tạo <b>bảng trung gian (Join/Associative table)</b> chứa 2 FK.</li><li><b>3 chiến lược Kế thừa:</b> Table-per-Hierarchy (1 bảng chung), Table-per-Type/Subclass (mỗi lớp 1 bảng), Table-per-Concrete-Class (chỉ lớp cụ thể).</li></ul>"
  },
  {
    id: "it3120_fc_35", chapter: 9, category: "Chuẩn hóa",
    frontTitle: "1NF, 2NF, 3NF trên Class Diagram &amp; Denormalization",
    frontBody: "Kiểm tra nhanh 1NF, 2NF, 3NF và khi nào chấp nhận Denormalization?",
    backHtml: "<ul><li><b>1NF</b>: loại nhóm lặp / thuộc tính đa trị (tách lớp kết hợp như OrderItem).</li><li><b>2NF</b>: đạt 1NF và mọi thuộc tính không khóa phụ thuộc vào <b>toàn bộ</b> khóa chính phức hợp.</li><li><b>3NF</b>: đạt 2NF và không có <b>phụ thuộc bắc cầu</b> giữa các thuộc tính không khóa.</li></ul><p><b>Denormalization</b>: chủ động thêm dư thừa để tăng tốc truy vấn báo cáo/tổng hợp, nhưng đánh đổi bằng rủi ro dị thường cập nhật.</p>"
  },
  {
    id: "it3120_fc_36", chapter: 9, category: "Persistence &amp; Data Arch",
    frontTitle: "Repository, ORM &amp; Data Owner vs Steward",
    frontBody: "Repository khác Database ở điểm nào? Phân biệt Data Owner, Data Steward và Data Custodian?",
    backHtml: "<p><b>Repository</b> là abstraction phần mềm giúp Service làm việc với dữ liệu như tập đối tượng trong bộ nhớ, ẩn SQL/ORM; <b>Database</b> là nơi lưu trữ vật lý. Bẫy hay gặp của ORM: <b>N+1 Query Problem</b>.</p><ul><li><b>Data Owner</b>: chịu trách nhiệm chính sách, ý nghĩa, quyền truy cập (accountability).</li><li><b>Data Steward</b>: quản lý chất lượng, metadata, quy tắc dữ liệu hằng ngày.</li><li><b>Custodian / DBA</b>: vận hành kỹ thuật, backup, bảo mật hạ tầng.</li></ul>"
  },

  // Ch.10 (4)
  {
    id: "it3120_fc_37", chapter: 10, category: "So sánh Thành phần",
    frontTitle: "Component vs Interface vs API vs Service",
    frontBody: "Phân biệt 4 khái niệm then chốt của Bài 10 theo câu hỏi mỗi khái niệm trả lời.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Khái niệm</th><th>Trả lời câu hỏi</th><th>Ví dụ (Pet Clinic)</th></tr></thead><tbody><tr><td><b>Component</b></td><td>Hệ thống chia thành đơn vị nào?</td><td>Appointment Component</td></tr><tr><td><b>Interface</b></td><td>Giao tiếp qua hợp đồng nào?</td><td>IAppointment</td></tr><tr><td><b>API</b></td><td>Truy cập contract bằng cách nào?</td><td>Appointment REST API</td></tr><tr><td><b>Service</b></td><td>Cung cấp năng lực nghiệp vụ gì?</td><td>Appointment Service</td></tr></tbody></table>"
  },
  {
    id: "it3120_fc_38", chapter: 10, category: "UML Component",
    frontTitle: "Provided Interface vs Required Interface",
    frontBody: "Ký hiệu và ý nghĩa của Provided Interface và Required Interface trong Component Diagram?",
    backHtml: "<ul><li><b>Provided Interface</b> (hình tròn — <b>lollipop</b>): chức năng/contract mà component cam kết <b>cung cấp</b> cho bên ngoài dùng.</li><li><b>Required Interface</b> (hình bán nguyệt — <b>socket</b>): capability mà component <b>cần từ bên ngoài</b> để hoàn thành trách nhiệm.</li></ul><p>Nối lollipop của Provider vào socket của Consumer giúp giảm coupling và dễ thay thế implementation.</p>"
  },
  {
    id: "it3120_fc_39", chapter: 10, category: "REST API",
    frontTitle: "4 kiểu API &amp; Mã trạng thái HTTP cơ bản",
    frontBody: "So sánh nhanh REST, SOAP, GraphQL, gRPC và nêu ý nghĩa các mã HTTP 201, 400, 404, 409.",
    backHtml: "<ul><li><b>REST</b> (HTTP/JSON), <b>SOAP</b> (XML, doanh nghiệp legacy), <b>GraphQL</b> (client tự chọn trường dữ liệu), <b>gRPC</b> (RPC + Protocol Buffers tốc độ cao).</li><li><b>HTTP:</b> <b>201</b> Created · <b>400</b> Bad Request (lỗi validate) · <b>404</b> Not Found · <b>409</b> Conflict (vd trùng lịch khám).</li></ul><p><b>API Gateway</b> đảm nhận routing, auth, rate limiting, transform và logging tập trung.</p>"
  },
  {
    id: "it3120_fc_40", chapter: 10, category: "Agentic AI &amp; MCP",
    frontTitle: "MCP vs A2A &amp; Vì sao Agent không truy cập thẳng DB?",
    frontBody: "Phân biệt MCP với A2A và nêu kiến trúc chuẩn khi tích hợp AI Agent vào hệ thống thông tin.",
    backHtml: "<ul><li><b>MCP</b> (Model Context Protocol): chuẩn kết nối AI Host/Client tới hệ thống ngoài qua MCP Server (<b>Tools</b>: hành động, <b>Resources</b>: dữ liệu/ngữ cảnh, <b>Prompts</b>: mẫu hướng dẫn).</li><li><b>A2A</b> (Agent-to-Agent): giao tiếp và phối hợp giữa nhiều Agent với nhau.</li></ul><p><b>Kiến trúc khuyến nghị:</b> <code>Agent → Tool/API → Business Service → Repository → DB</code>. Tránh gọi thẳng DB để không bỏ qua Business Rules, phân quyền, transaction và audit.</p>"
  },

  // Ch.11 (4)
  {
    id: "it3120_fc_41", chapter: 11, category: "Kiến trúc UI",
    frontTitle: "Information Architecture (IA) &amp; Quy trình 4 bước UI",
    frontBody: "IA khác gì UI và Navigation? Kể tên 4 bước thiết kế View Layer Classes.",
    backHtml: "<p><b>IA</b> là xương sống tổ chức thông tin vô hình; <b>UI</b> là lớp hiển thị trực quan; <b>Navigation</b> là các điều khiển hữu hình giúp di chuyển trong IA.</p><ol><li>Xác định View Objects (<b>Macro-level</b>).</li><li>Thiết kế giao diện &amp; Prototype (<b>Micro-level</b>).</li><li>Kiểm thử khả năng sử dụng (<b>Usability Testing</b>).</li><li>Hoàn thiện lặp lại (<b>Iterative Refinement</b>).</li></ol>"
  },
  {
    id: "it3120_fc_42", chapter: 11, category: "Input / Output / Nav",
    frontTitle: "5 kiểm tra đầu vào &amp; 4 loại thông báo UI",
    frontBody: "Kể tên 5 dạng Input Validation và 4 loại thông báo hệ thống (Messages).",
    backHtml: "<ul><li><b>5 kiểm tra Input:</b> Format (định dạng), Completeness (đầy đủ), Range (giới hạn giá trị), Consistency (logic giữa các trường), Database check (đối chiếu CSDL).</li><li><b>4 loại Messages:</b> Confirmation (xác nhận), Error (lỗi + hướng khắc phục), Delay (đang xử lý), Help (trợ giúp).</li></ul><p>Nguyên tắc điều hướng: <b>Object–Action</b> (chọn đối tượng trước, hành động sau), làm mờ lệnh không hợp lệ, hỗ trợ Undo.</p>"
  },
  {
    id: "it3120_fc_43", chapter: 11, category: "UX/UI Process",
    frontTitle: "5 bước chuẩn UX/UI &amp; Use Scenario vs Use Case",
    frontBody: "Nêu 5 bước thiết kế UX/UI hướng Use Case và phân biệt User Story, Use Case, Use Scenario.",
    backHtml: "<p><b>5 bước:</b> (1) Use Scenario Development → (2) Navigation Structure Design → (3) Interface Standards Design → (4) Interface Prototyping → (5) Interface Evaluation.</p><ul><li><b>User Story</b>: nhu cầu ngắn gọn (Ai, Cái gì, Tại sao).</li><li><b>Use Case</b>: mục tiêu kèm nhiều luồng/nhánh.</li><li><b>Use Scenario</b>: 1 đường đi cụ thể qua tương tác thực tế của người dùng.</li></ul>"
  },
  {
    id: "it3120_fc_44", chapter: 11, category: "So sánh Prototype",
    frontTitle: "So sánh Wireframe vs Mockup vs Prototype",
    frontBody: "Phân biệt Low-Fidelity (Wireframe), Mid-Fidelity (Mockup) và High-Fidelity (Prototype).",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Mức độ</th><th>Đại diện</th><th>Đặc điểm &amp; Mục đích</th></tr></thead><tbody><tr><td><b>Low-Fi</b></td><td>Storyboard, Wireframe</td><td>Phác thảo thô bố cục và luồng màn hình; nhanh, rẻ</td></tr><tr><td><b>Mid-Fi</b></td><td>Mockup, Simulation, Wizard-of-Oz</td><td>Hình ảnh tĩnh có màu sắc, kiểu chữ, hình ảnh hoặc mô phỏng một phần</td></tr><tr><td><b>Hi-Fi</b></td><td>Executable Prototype (Figma...)</td><td>Tương tác đầy đủ gần sát sản phẩm thật để test usability trước khi code</td></tr></tbody></table>"
  }
];
