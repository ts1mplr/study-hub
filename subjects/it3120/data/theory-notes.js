window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};

window.STUDY_HUB_IT3120_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Ch.1 · Slide L01",
    title: "Tổng quan về PTTK Hệ thống",
    summary: "Tư duy hệ thống, 5 nguyên lý mô hình hóa, mô hình góc nhìn 4+1 (Kruchten), so sánh hướng cấu trúc vs hướng đối tượng, UML 2.0 và các phương pháp SDLC.",
    sections: [
      {
        heading: "1. Tư duy hệ thống &amp; 5 nguyên lý mô hình hóa",
        bodyHtml: "<div class=\"th-def\"><b>Tư duy hệ thống (Systems Thinking)</b><br>Nhìn nhận hệ thống là tổ hợp của <b>Elements + Relationships + Purpose</b> với các vòng phản hồi (feed-forward / feedback) và biên hệ thống rõ ràng. Hệ thống thông tin (IS) là hệ thống <b>xã hội–kỹ thuật</b> gồm 7 đặc tính: Purpose, Boundary, Elements, Relationships, Processes/Behavior, Information, Environment.</div><ul><li><b>Abstraction</b>: chỉ giữ lại khía cạnh cần giải quyết (Model ≠ Reality).</li><li><b>Decomposition</b>: chia nhỏ theo chức năng, đối tượng, dữ liệu hoặc thuật toán.</li><li><b>Separation of Concerns (SoC)</b>: mỗi mô hình tập trung một mối quan tâm.</li><li><b>Multiple Views</b>: nhiều góc nhìn cho các bên liên quan khác nhau.</li><li><b>Consistency &amp; Traceability</b>: liên kết nhất quán và truy vết được với yêu cầu.</li></ul>"
      },
      {
        heading: "2. Mô hình góc nhìn 4+1 &amp; Tiếp cận OOAD vs SSAD",
        bodyHtml: "<p>Mô hình <b>4+1 View</b> (Philippe Kruchten, 1995) đặt <b>Scenario / Use Case View (+1)</b> làm trung tâm dẫn dắt 4 góc nhìn: <b>Logical</b>, <b>Process</b>, <b>Implementation</b> và <b>Deployment</b>. UML (OMG chuẩn hóa 1997, UML 2.0 năm 2003 với <b>14 loại sơ đồ</b>) hợp nhất 3 phương pháp: OOD (Booch), OOSE (Jacobson) và OMT (Rumbaugh).</p>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Hướng cấu trúc (SSAD)", "Hướng đối tượng (OOAD)"],
          rows: [
            ["Trọng tâm", "Tiến trình/chức năng, luồng dữ liệu", "Đối tượng (đóng gói dữ liệu + hành vi)"],
            ["Ngôn ngữ / Sơ đồ", "DFD, ERD, Function Tree", "UML 2.x (Use Case, Class, Sequence, State...)"],
            ["4 nguyên tắc cốt lõi", "Data, Data Flows, Processing Logic", "Encapsulation, Inheritance, Abstraction, Polymorphism"],
            ["Ưu / Nhược", "Dễ chia nhỏ quá mức, tách rời dữ liệu–hàm", "Tái sử dụng, mô-đun hóa, dễ bảo trì và mở rộng"]
          ],
          caption: "So sánh tiếp cận hướng cấu trúc và hướng đối tượng (L01)"
        }
      },
      {
        heading: "3. Vòng đời phát triển hệ thống (SDLC)",
        bodyHtml: "<div class=\"th-note\"><b>7 giai đoạn SDLC &amp; lựa chọn phương pháp</b><br><code>Planning → Analysis (What) → Design (How) → Implementation → Testing → Deployment → Maintenance</code>. Mô hình RUP có 4 pha: <b>Inception → Elaboration → Construction → Transition</b>. Chọn <b>Waterfall</b> (yêu cầu ổn định), <b>V-Model</b> (kiểm thử nghiêm ngặt), <b>Prototyping</b> (chưa rõ yêu cầu), <b>Spiral</b> (rủi ro cao), <b>Agile/Scrum</b> (thay đổi nhanh).</div>"
      }
    ],
    examTraps: [
      "<b>Model ≠ Reality</b>: không có duy nhất một mô hình đúng cho mọi mục đích; mô hình tốt phản ánh đúng khía cạnh cần giải quyết.",
      "Góc nhìn trung tâm dẫn dắt và xác minh 4 góc nhìn còn lại trong mô hình 4+1 là <b>Use Case / Scenario View</b>.",
      "UML không phải là quy trình phát triển (process) mà là <b>ngôn ngữ mô hình hóa</b> dùng để Visualizing, Specifying, Constructing, Documenting."
    ]
  },
  {
    chapter: 2,
    slide: "Ch.2 · Slide L02",
    title: "Phân tích môi trường &amp; Khả thi",
    summary: "Phân tích hệ sinh thái với 5 câu hỏi WHERE–WHO–WHAT–HOW–WHY, phân biệt Context/Boundary/Scope, khung DVF, phân tích khả thi TELOS và công thức NPV/ROI/Payback.",
    sections: [
      {
        heading: "1. Hệ sinh thái &amp; Ranh giới hệ thống",
        bodyHtml: "<div class=\"th-def\"><b>Phân tích môi trường (Environment Modeling)</b><br>Trước khi thiết kế phần mềm, cần mô hình hóa bối cảnh qua 5 câu hỏi: <b>WHERE</b> (Context Map), <b>WHO</b> (Stakeholder Map), <b>WHAT</b> (Ecosystem Map), <b>HOW</b> (Relationship Map), <b>WHY</b> (Problem &amp; Opportunity Map).</div>",
        visual: {
          kind: "table",
          headers: ["Khái niệm", "Định nghĩa", "Ví dụ / Công cụ"],
          rows: [
            ["<b>System Context</b>", "Môi trường, actors, hệ thống ngoài tương tác với HT", "Context Diagram, PESTEL, CATWOE"],
            ["<b>System Boundary</b>", "Đường phân định trong/ngoài (3 chiều: Functional, Organizational, Technical)", "Khung chữ nhật Use Case Diagram"],
            ["<b>System Scope</b>", "Phạm vi dự án cam kết thực hiện (In / Out / Future Scope)", "Scope Statement, SIPOC, Capability Map"]
          ],
          caption: "Phân biệt System Context, Boundary và Scope (L02)"
        }
      },
      {
        heading: "2. Khung đánh giá DVF &amp; Khả thi TELOS",
        bodyHtml: "<div class=\"th-thm\"><b>Chuỗi lập luận DVF</b><br><b>Desirability</b> (Context → Problem → Need &amp; Goal → Value → Opportunity) · <b>Feasibility</b> (Opportunity + Constraints → Realizable System) · <b>Viability</b> (5 chiều: Strategic, Economic, Organizational, Sustainability, Environmental).</div><p>Khung <b>TELOS</b> đánh giá khả thi đa chiều: <b>T</b>echnical, <b>E</b>conomic, <b>L</b>egal, <b>O</b>perational, <b>S</b>chedule (mở rộng thêm Data, Security, Integration, Organizational).</p>"
      },
      {
        heading: "3. Công thức khả thi kinh tế &amp; System Request",
        bodyHtml: "<div class=\"th-note\"><b>Chỉ số tài chính cốt lõi</b><br><code>PV<sub>t</sub> = CF<sub>t</sub> / (1 + r)<sup>t</sup></code> · <code>NPV = Σ PV<sub>t</sub> − C<sub>0</sub></code> (khả thi khi <b>NPV &gt; 0</b>) · <code>ROI = (PV<sub>Lợi ích</sub> − PV<sub>Chi phí</sub>) / PV<sub>Chi phí</sub> × 100%</code> · <b>Payback / Break-even</b>: thời điểm dòng tiền tích lũy chuyển sang dương. Đầu ra giai đoạn lập kế hoạch là <b>System Request</b> (ngắn gọn nêu lý do) và <b>Project Proposal</b> (đề xuất mục tiêu, giải pháp, phạm vi).</div>"
      }
    ],
    examTraps: [
      "<b>Technically possible ≠ Technically feasible</b>: có công nghệ nhưng thiếu dữ liệu, nhân sự, hạ tầng hoặc tích hợp vẫn là không khả thi.",
      "<b>Viability ≠ Economic Feasibility</b>: Viability rộng hơn lợi nhuận ngắn hạn, đánh giá khả năng duy trì giá trị bền vững theo vòng đời.",
      "Không nhảy thẳng từ <b>Problem → Solution (Mobile App)</b>; phải đi qua <code>Problem → Need → Value → Opportunity → Solution</code>."
    ]
  },
  {
    chapter: 3,
    slide: "Ch.3 · Slide L03",
    title: "Mô hình hóa nghiệp vụ &amp; Phân tích yêu cầu",
    summary: "Business Modeling (Capability, Function, Process, Rules), phân cấp yêu cầu BABOK 3.0, quy tắc 1–10–100, quy trình Kỹ nghệ yêu cầu (RE), User Story/SRS và BPMN 2.0.",
    sections: [
      {
        heading: "1. Doanh nghiệp như hệ thống: Capability, Function, Process",
        bodyHtml: "<div class=\"th-def\"><b>Business Modeling ≠ System Modeling</b><br>Business Modeling mô tả cách doanh nghiệp tạo và thu giá trị (Business Model Canvas 9 khối, Business Rules, Business Event), làm nền tảng cho yêu cầu hệ thống.</div>",
        visual: {
          kind: "table",
          headers: ["Khái niệm", "Câu hỏi cốt lõi", "Độ ổn định", "Ví dụ"],
          rows: [
            ["<b>Business Capability</b>", "Chúng ta có thể làm gì?", "Cao (ít đổi)", "Xử lý thanh toán số"],
            ["<b>Business Function</b>", "Ai quản lý nó?", "Bán ổn định", "Phòng Tài chính / Kế toán"],
            ["<b>Business Process</b>", "Chúng ta làm thế nào?", "Động (dễ đổi)", "Quẹt thẻ → Kiểm tra → Trừ tiền → Cấp biên lai"]
          ],
          caption: "Phân biệt Capability, Function và Process (L03)"
        }
      },
      {
        heading: "2. Yêu cầu theo BABOK 3.0 &amp; Quy trình RE",
        bodyHtml: "<p>4 tầng yêu cầu BABOK 3.0: <b>Business</b> (Tại sao) → <b>Stakeholder</b> (Ai cần gì) → <b>Solution</b> (Functional &amp; Non-Functional Requirements) → <b>Transition</b> (điều kiện chuyển đổi tạm thời). Theo <b>PMI</b>, <b>47%</b> dự án thất bại do quản lý yêu cầu kém.</p><div class=\"th-thm\"><b>Quy tắc 1–10–100 &amp; 4 bước RE</b><br>Chi phí sửa lỗi yêu cầu: <b>1 USD</b> (phân tích) → <b>5 USD</b> (thiết kế) → <b>10 USD</b> (code) → <b>20 USD</b> (test) → <b>200 USD</b> (bảo trì).<br>Quy trình RE: <code>Elicitation → Analysis (MoSCoW / Kano / Win–Win) → Specification (SRS IEEE 830) → Validation</code>.</div><p><b>Elicitation</b> là khai thác chủ động (Phỏng vấn, Workshop/JAD, Khảo sát, Prototype, Quan sát). Yêu cầu chất lượng phải: <b>Unambiguous, Verifiable/Testable, Complete, Consistent, Realistic, Traceable</b> (Forward &amp; Backward).</p>"
      },
      {
        heading: "3. Mô hình hóa quy trình với BPMN 2.0",
        bodyHtml: "<div class=\"th-note\"><b>Ký pháp BPMN 2.0 (ISO/IEC 19510)</b><br>Flow Objects gồm <b>Activities</b>, <b>Events</b>, <b>Gateways</b>. Connecting Objects gồm <b>Sequence Flow</b> (nét liền trong cùng Pool), <b>Message Flow</b> (nét đứt giữa 2 Pool), <b>Association</b>. Swimlanes gồm <b>Pools</b> (tổ chức/bên tham gia) và <b>Lanes</b> (vai trò bên trong Pool).</div>"
      }
    ],
    examTraps: [
      "<b>Gathering ≠ Elicitation</b>: Gathering mang nghĩa thu thập thụ động; Elicitation là quá trình chủ động khơi gợi cả yêu cầu ngầm định.",
      "Trong BPMN, <b>Sequence Flow</b> chỉ nối các phần tử <b>trong cùng một Pool</b>; giữa hai Pool khác nhau bắt buộc dùng <b>Message Flow</b>.",
      "<b>Transition Requirements</b> chỉ cần thiết trong quá trình chuyển đổi từ hiện trạng sang tương lai, không cần sau khi vận hành ổn định."
    ]
  },
  {
    chapter: 4,
    slide: "Ch.4 · Slide L04",
    title: "Mô hình hóa chức năng",
    summary: "Phân rã chức năng top-down, mô hình IPO-D, chuyển đổi AS-IS → TO-BE, phân biệt BUC vs SUC, quan hệ Use Case UML 2.x, Activity Diagram, Event-Driven và DFD.",
    sections: [
      {
        heading: "1. Từ AS-IS → TO-BE đến System Functions &amp; IPO-D",
        bodyHtml: "<div class=\"th-def\"><b>Chuỗi xác định chức năng đúng nguồn gốc</b><br><code>AS-IS → Pain Points / Gaps → Business Needs → Goals → TO-BE → System Responsibility → System Functions</code>. <b>TO-BE</b> áp dụng 5 hướng: Eliminate, Automate, Integrate, Control, Simplify. Mỗi chức năng phân tích theo <b>IPO-D</b>: Input → Transformation → Output + Dependency.</div><p><b>Functional Decomposition</b> (Function Tree) tuân thủ 5 nguyên tắc: Abstraction, SoC, Divide &amp; Conquer, High Cohesion, Low Coupling; dừng khi chức năng có mục đích, trách nhiệm độc lập, Input/Output và Trigger rõ.</p>"
      },
      {
        heading: "2. BUC vs SUC &amp; Quy tắc Use Case UML 2.x",
        bodyHtml: "<p><b>BUC</b> (Business Use Case) mô tả mục tiêu nghiệp vụ của tổ chức; <b>SUC</b> (System Use Case) đặc tả tương tác Actor–System để thực hiện yêu cầu hệ thống. Hơn <b>75%</b> công sức Use Case là viết văn bản luồng sự kiện (Main / Alternative / Exception Flow, Pre/Postconditions).</p>",
        visual: {
          kind: "table",
          headers: ["Quan hệ UML", "Bản chất", "Chiều mũi tên đứt", "Ví dụ"],
          rows: [
            ["<b>&lt;&lt;include&gt;&gt;</b>", "Bắt buộc — hành vi chung luôn được gọi", "<b>Base ---&gt; Included</b>", "Đặt hàng &lt;&lt;include&gt;&gt; Thanh toán"],
            ["<b>&lt;&lt;extend&gt;&gt;</b>", "Tùy chọn — chỉ chạy khi thỏa điều kiện", "<b>Extension ---&gt; Base</b>", "Áp mã giảm giá &lt;&lt;extend&gt;&gt; Thanh toán"],
            ["<b>Generalization</b>", "Kế thừa Actor hoặc Use Case (IS-A)", "Con <code>—▷</code> Cha (tam giác rỗng)", "Bác sĩ <code>—▷</code> Nhân viên y tế"]
          ],
          caption: "Quy tắc quan hệ trong sơ đồ Use Case UML 2.x (L04)"
        }
      },
      {
        heading: "3. Activity, Event-Driven &amp; DFD",
        bodyHtml: "<div class=\"th-note\"><b>Mở rộng mô hình chức năng</b><br><b>Activity Diagram</b> biểu diễn luồng điều khiển (Decision/Merge kèm Guard <code>[điều kiện]</code>, Fork/Join cho song song phải đi thành cặp, Swimlane phân vai). <b>Event Modeling</b> chia 3 loại: External, Temporal, State Event (Producer → Broker → Consumer). <b>DFD</b> (Structured Analysis) gồm Process, Data Flow, Data Store, External Entity.</div>"
      }
    ],
    examTraps: [
      "Mũi tên <code>&lt;&lt;extend&gt;&gt;</code> trỏ từ <b>Use Case mở rộng về Use Case cơ sở</b> — ngược chiều với <code>&lt;&lt;include&gt;&gt;</code>!",
      "Không chuyển máy móc <b>1–1</b> từ mỗi bước BPMN / Business Function thành System Function; phải xác định trách nhiệm thuộc <b>System Boundary</b>.",
      "Nút giao diện (Button/Menu) <b>không phải</b> là System Function hay Use Case."
    ]
  },
  {
    chapter: 5,
    slide: "Ch.5 · Slide L05",
    title: "Mô hình hóa cấu trúc",
    summary: "Chuyển đổi F–I–C, 3 kỹ thuật Domain Modeling (Noun Analysis, Conceptual Map, CRC), quan hệ Class Diagram &amp; multiplicity, Analysis vs Design Class và Package Diagram.",
    sections: [
      {
        heading: "1. Domain Modeling: F–I–C, Noun Analysis, Conceptual Map, CRC",
        bodyHtml: "<div class=\"th-def\"><b>Structural Model</b><br><code>Structural Model = Concepts + Attributes + Relationships + Constraints</code>. Chuyển từ chức năng sang cấu trúc qua quy trình <b>F–I–C</b> (Function → Information → Concept). Phân loại concept: <b>Entity</b> (có identity riêng: Customer, Pet) và <b>Event/Transaction</b> (Appointment, Payment).</div><ul><li><b>Noun Analysis</b>: trích danh từ để <b>tìm</b> candidate concepts (loại bỏ từ đồng nghĩa, khái niệm kỹ thuật như Database/UI).</li><li><b>Conceptual Map</b>: dùng động từ để <b>nối</b> quan hệ (phát hiện class trung gian thiếu như OrderItem).</li><li><b>CRC Cards</b>: ghi Class – Responsibility – Collaboration để kiểm tra và phân công trách nhiệm.</li></ul>"
      },
      {
        heading: "2. Quan hệ Class Diagram &amp; So sánh Analysis vs Design",
        bodyHtml: "<p>Quy trình chọn quan hệ: (1) <b>IS-A</b> → Generalization · (2) Liên kết nghiệp vụ → Association + Multiplicity (từ business rule: <code>1</code>, <code>0..1</code>, <code>0..*</code>, <code>1..*</code>) · (3) <b>Whole–Part</b> → Aggregation (◇, vòng đời độc lập) / Composition (◆, vòng đời phụ thuộc) · (4) Dùng tạm thời → Dependency.</p>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Domain / Analysis Class", "Design Class"],
          rows: [
            ["Miền", "Problem domain (khái niệm nghiệp vụ)", "Solution domain (cấu trúc mã nguồn)"],
            ["Công nghệ", "Độc lập ngôn ngữ / framework", "Gắn framework, API, Repository/ORM"],
            ["Thuộc tính", "Mức ý niệm nghiệp vụ", "Kiểu dữ liệu cụ thể, visibility (+, -, #, ~)"],
            ["Hành vi", "Responsibilities (từ CRC)", "Method signature đầy đủ tham số &amp; return"]
          ],
          caption: "Phân biệt Domain/Analysis Class Diagram và Design Class Diagram (L05)"
        }
      },
      {
        heading: "3. Object Diagram, Package Diagram &amp; Truy vết",
        bodyHtml: "<div class=\"th-note\"><b>Hoàn thiện và kiểm chứng mô hình cấu trúc</b><br><b>Object Diagram</b> chụp ảnh nhanh instance cụ thể tại một thời điểm. <b>Package Diagram</b> nhóm lớp thành gói, dùng phụ thuộc <b>&lt;&lt;import&gt;&gt;</b> (lan truyền, vào namespace), <b>&lt;&lt;access&gt;&gt;</b> (không lan truyền), <b>&lt;&lt;merge&gt;&gt;</b>. Dùng <b>Function–Class Traceability Matrix</b> để phát hiện class thiếu hoặc class kỹ thuật bị đưa vào Analysis quá sớm.</div>"
      }
    ],
    examTraps: [
      "<b>Aggregation vs Composition</b>: Team–Player, University–Lecturer là <b>Aggregation</b> (◇ rỗng); Appointment–AppointmentItem là <b>Composition</b> (◆ đặc).",
      "Mũi tên <code>Generalization</code> (IS-A) trỏ từ <b>lớp con lên lớp cha</b>. Không lạm dụng kế thừa cho quan hệ HAS-A (vd Car–Engine).",
      "Xuất hiện các lớp như <code>DatabaseConnection</code>, <code>LoginController</code>, <code>ColorTheme</code> trong Domain Model là dấu hiệu nhảy sang Design quá sớm."
    ]
  },
  {
    chapter: 6,
    slide: "Ch.6 · Slide L06",
    title: "Mô hình hóa hành vi",
    summary: "4 góc nhìn hành vi, SSD (black-box) vs Object Sequence Diagram (white-box), Communication Diagram (đánh số Dewey), State Machine, Timing, IOD và ánh xạ sang Method.",
    sections: [
      {
        heading: "1. 4 góc nhìn &amp; Chuỗi Discover → Represent → Realize",
        bodyHtml: "<div class=\"th-def\"><b>Behavioral Modeling</b><br>Liên kết Functional Model + Structural Model thành hành vi động theo 4 góc nhìn: <b>Scenario/Workflow</b> (Activity), <b>Interaction</b> (Sequence, Communication), <b>State</b> (State Machine), <b>Event</b> (Trigger–Response).<br><code>Scenario → Event → Interaction → Workflow → State → Responsibility → Operation</code>.</div><p><b>System Sequence Diagram (SSD)</b> mô tả hệ thống như <b>hộp đen</b> (Actor ↔ <code>:System</code>), chỉ gồm System Events và Responses. <b>Object Sequence Diagram</b> mở hộp thành các đối tượng nội bộ cộng tác để hiện thực Use Case.</p>"
      },
      {
        heading: "2. Sequence vs Communication Diagram",
        bodyHtml: "<p>Cả hai cùng biểu diễn <b>Interaction Model</b> và tương đương về ngữ nghĩa (có thể chuyển đổi qua lại và kiểm tra chéo).</p>",
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Sequence Diagram", "Communication Diagram"],
          rows: [
            ["Trọng tâm", "Thứ tự message theo <b>trục thời gian dọc</b>", "<b>Cấu trúc liên kết / cộng tác</b> giữa các đối tượng"],
            ["Thứ tự thông điệp", "Trên xuống dưới dọc Lifeline", "<b>Hệ đánh số phân cấp Dewey</b> (1, 1.1, 1.2, 2)"],
            ["Điều kiện &amp; Lặp", "Khung <code>alt</code>, <code>opt</code>, <code>loop</code>, <code>break</code>", "Guard <code>[điều kiện]</code> trước số, dấu <code>*</code> sau số"],
            ["Loại message", "Synchronous (đặc), Asynchronous (hở), Return (đứt)", "Nhãn hướng mũi tên đặt cạnh Link"]
          ],
          caption: "So sánh Sequence Diagram và Communication Diagram (L06)"
        }
      },
      {
        heading: "3. State Machine, Timing, IOD &amp; Ánh xạ sang Method",
        bodyHtml: "<div class=\"th-note\"><b>Vòng đời, thời gian &amp; Realization</b><br><b>State Machine</b> mô tả vòng đời 1 đối tượng qua cú pháp <code>event [guard] / action</code>; State quyết định hành vi nào được phép. <b>Timing Diagram</b> biểu diễn ràng buộc thời lượng (vd <code>{1..5s}</code>) cho hệ nhúng/IoT/thời gian thực. <b>IOD</b> phối hợp nhiều khung <code>sd</code>/<code>ref</code> bằng nút Activity. Khi chuyển sang thiết kế chi tiết: <b>Message → Method đặt ở Class nhận</b> (<code>visibility returnType methodName(params)</code>).</div>"
      }
    ],
    examTraps: [
      "<b>Return message</b> trong Sequence Diagram là mũi tên <b>nét đứt</b>; Synchronous call là mũi tên <b>nét liền đầu đặc</b>.",
      "Trong Sequence Diagram, một message gửi tới đối tượng B nghĩa là phương thức tương ứng được đặt ở <b>Class của đối tượng B</b> (bên nhận).",
      "State Machine chỉ mô tả vòng đời của <b>một đối tượng duy nhất</b>, không vẽ luồng cộng tác nhiều đối tượng."
    ]
  },
  {
    chapter: 7,
    slide: "Ch.7 · Slide L07",
    title: "Thiết kế kiến trúc &amp; Nguyên lý thiết kế",
    summary: "Chuyển What → How, chất lượng thiết kế (Coupling, Cohesion, Connascence, Law of Demeter), phân rã ngang/dọc, Layered Architecture, phong cách kiến trúc, UML Views và C4 Model.",
    sections: [
      {
        heading: "1. Chất lượng thiết kế: Coupling, Cohesion, Connascence",
        bodyHtml: "<div class=\"th-def\"><b>Design = Modeling + Decisions + Trade-offs</b><br>Thiết kế kiến trúc (<code>Structure + Responsibility + Relationships</code>) nhằm đảm bảo Quality Attributes đo lường được (hiệu năng, bảo mật, mở rộng, bảo trì).</div><ul><li><b>Low Coupling</b>: giảm phụ thuộc giữa các module; áp dụng <b>Law of Demeter</b> (chỉ gọi chính nó, thuộc tính, tham số, đối tượng tự tạo).</li><li><b>High Cohesion</b> (7 mức từ tốt → xấu): <b>Functional</b> &gt; Sequential &gt; Communicational &gt; Procedural &gt; Temporal &gt; Logical &gt; <b>Coincidental</b>.</li><li><b>Connascence</b>: Static (Name, Type, Convention, Algorithm, Position) yếu hơn và ưu tiên hơn Dynamic (Execution, Timing, Values, Identity).</li></ul>"
      },
      {
        heading: "2. Phân rã kiến trúc (Dọc vs Ngang) &amp; Quy tắc Layered",
        bodyHtml: "<p>Khung phân rã: <code>System → Subsystems → Layers → Components → Services</code>. Quy tắc phụ thuộc chuẩn: <code>Presentation → Application → Domain → Infrastructure/Data</code>. Tránh Circular Dependency (A → B → C → A) và cấm UI gọi thẳng SQL.</p>",
        visual: {
          kind: "table",
          headers: ["Chiều phân rã", "Tên gọi / Thành phần", "Câu hỏi trả lời", "Ví dụ"],
          rows: [
            ["<b>Dọc (Vertical)</b>", "Subsystems (miền nghiệp vụ)", "Lĩnh vực kinh doanh nào?", "Appointment, Billing, Patient"],
            ["<b>Ngang (Horizontal)</b>", "Layers (tầng kỹ thuật)", "Loại trách nhiệm kỹ thuật nào?", "Presentation, Application, Domain, Data"]
          ],
          caption: "Phân rã dọc (Subsystem) và phân rã ngang (Layer) trong kiến trúc (L07)"
        }
      },
      {
        heading: "3. Phong cách kiến trúc, UML Views &amp; Mô hình C4",
        bodyHtml: "<div class=\"th-note\"><b>Biểu diễn &amp; lựa chọn kiến trúc</b><br>Phong cách phổ biến: <b>Layered</b>, <b>MVC</b> (Model–View–Controller), <b>Client–Server</b>, <b>SOA</b>, <b>Microservices</b>. UML biểu diễn kiến trúc qua <b>Package → Component → Deployment Diagram</b>. Mô hình <b>C4</b> (Simon Brown): <b>C1 Context → C2 Containers → C3 Components → C4 Code</b> (kèm 2 view mở rộng: Deployment &amp; Dynamic). Thực tế hay kết hợp C4 (mức 1–3) với UML (mức chi tiết).</div>"
      }
    ],
    examTraps: [
      "Mức gắn kết tốt nhất là <b>Functional Cohesion</b>; mức kém nhất là <b>Coincidental Cohesion</b>.",
      "<b>Component ≠ Service</b>: Component là đơn vị cấu trúc nội bộ (implementation); Service là capability được expose qua contract.",
      "Không chọn <b>Microservices</b> theo xu hướng; hệ thống nhỏ/đơn giản tách quá nhiều service sẽ làm tăng chi phí và độ phức tạp."
    ]
  },
  {
    chapter: 8,
    slide: "Ch.8 · Slide L08",
    title: "Thiết kế chi tiết lớp &amp; phương thức",
    summary: "Use Case Realization, phân loại BCE, 9 mẫu GRASP, nguyên lý SOLID/DRY/KISS/YAGNI, Visibility, Design by Contract (DbC), Method Specification, OCL và Transaction Boundary.",
    sections: [
      {
        heading: "1. Interaction Design, BCE &amp; 9 mẫu GRASP",
        bodyHtml: "<div class=\"th-def\"><b>Phân loại BCE (Boundary–Control–Entity)</b><br><b>&lt;&lt;boundary&gt;&gt;</b> giao tiếp tác nhân/API (không chứa business logic) · <b>&lt;&lt;control&gt;&gt;</b> điều phối Use Case · <b>&lt;&lt;entity&gt;&gt;</b> dữ liệu bền vững và quy tắc nghiệp vụ cốt lõi.</div><ul><li><b>GRASP cơ bản:</b> <b>Information Expert</b> (giao cho lớp có đủ thông tin nhất), <b>Creator</b> (lớp chứa/dùng chặt khởi tạo), <b>Controller</b> (nhận system event từ UI).</li><li><b>GRASP cấu trúc:</b> Low Coupling, High Cohesion.</li><li><b>GRASP nâng cao:</b> Polymorphism, Pure Fabrication, Indirection, Protected Variations.</li></ul>"
      },
      {
        heading: "2. Nguyên lý SOLID &amp; DRY / KISS / YAGNI",
        bodyHtml: "<div class=\"th-thm\"><b>5 nguyên lý SOLID</b><br><b>S</b>RP (một lý do thay đổi) · <b>O</b>CP (mở mở rộng, đóng sửa đổi) · <b>L</b>SP (lớp con thay thế được lớp cha) · <b>I</b>SP (nhiều interface nhỏ chuyên biệt) · <b>D</b>IP (phụ thuộc vào abstraction/interface).</div><p>Kết hợp <b>DRY</b> (không lặp logic), <b>KISS</b> (giữ thiết kế đơn giản) và <b>YAGNI</b> (chỉ thiết kế khi thực sự cần).</p>"
      },
      {
        heading: "3. Visibility, DbC, Method Spec &amp; Transaction Boundary",
        bodyHtml: "<p><b>Visibility UML:</b> <code>+</code> public, <code>-</code> private, <code>#</code> protected, <code>~</code> package. Chuỗi chi tiết hóa: <code>Operation → Method Specification → Processing Logic → Source Code</code>.</p>",
        visual: {
          kind: "table",
          headers: ["Thành phần DbC", "Ý nghĩa hợp đồng", "Khi bị vi phạm"],
          rows: [
            ["<b>Precondition</b>", "Điều kiện caller phải đảm bảo trước khi gọi", "Lỗi của bên gọi (caller)"],
            ["<b>Postcondition</b>", "Cam kết của phương thức sau khi chạy xong", "Lỗi của bên cung cấp (callee)"],
            ["<b>Class Invariant</b>", "Điều kiện luôn đúng suốt vòng đời đối tượng", "Lỗi phá vỡ tính nhất quán của lớp"]
          ],
          caption: "Design by Contract (DbC) trong đặc tả phương thức (L08)"
        }
      }
    ],
    examTraps: [
      "Trong Sequence Diagram, không phải mọi message đều trở thành <b>Association</b> lâu dài; nếu chỉ dùng tạm làm tham số/cục bộ thì là <b>Dependency</b>.",
      "<b>OCL</b> là ngôn ngữ khai báo có kiểu dữ liệu, <b>không làm thay đổi trạng thái</b> đối tượng (chỉ ràng buộc và truy vấn).",
      "<b>Transaction Boundary</b> gom tập tối thiểu các thay đổi dữ liệu phải thành công hoặc rollback cùng nhau theo <b>ACID</b>."
    ]
  },
  {
    chapter: 9,
    slide: "Ch.9 · Slide L09",
    title: "Thiết kế lưu trữ &amp; Cơ sở dữ liệu",
    summary: "3 mức thiết kế CSDL (Conceptual/Logical/Physical), ánh xạ ERD/Class → Relational &amp; Kế thừa, chuẩn hóa 1NF–3NF, Persistence Layer/Repository/ORM và Data Architecture.",
    sections: [
      {
        heading: "1. 3 mức thiết kế CSDL &amp; Ánh xạ Class → Table",
        bodyHtml: "<div class=\"th-def\"><b>Persistent vs Transient Information</b><br>Chỉ lưu trữ trạng thái cần tồn tại lâu hơn vòng đời object trong bộ nhớ. Ba mức thiết kế: <b>Conceptual (ERD)</b> → <b>Logical (Bảng, PK/FK, chuẩn hóa, độc lập DBMS)</b> → <b>Physical (Kiểu dữ liệu vật lý, Index, tối ưu lưu trữ theo DBMS)</b>.</div>",
        visual: {
          kind: "table",
          headers: ["Cấu trúc OO / ERD", "Cấu trúc RDBMS", "Quy tắc ánh xạ chính"],
          rows: [
            ["Class / Object / Attribute", "Table / Row / Column", "Thuộc tính đa trị tách thành bảng riêng có FK"],
            ["Object Identity", "Primary Key (PK)", "Natural, Surrogate (auto/UUID) hoặc Composite Key"],
            ["Quan hệ 1:1", "FK + UNIQUE", "Đặt FK kèm ràng buộc duy nhất"],
            ["Quan hệ 1:N", "FK ở bảng phía N", "PK của phía 1 đưa sang phía N làm FK"],
            ["Quan hệ N:N", "Join / Associative Table", "Bảng trung gian chứa 2 FK + thuộc tính riêng của quan hệ"],
            ["Kế thừa (Generalization)", "3 chiến lược bảng", "Table-per-Hierarchy · Table-per-Type · Table-per-Concrete-Class"]
          ],
          caption: "Tổng hợp quy tắc ánh xạ OO/ERD sang cơ sở dữ liệu quan hệ (L09)"
        }
      },
      {
        heading: "2. Chuẩn hóa 1NF–3NF &amp; Denormalization",
        bodyHtml: "<div class=\"th-thm\"><b>Chuẩn hóa trên Class Diagram &amp; Schema</b><br><b>1NF</b>: giá trị nguyên tử, bỏ nhóm lặp (tách Association Class như OrderItem).<br><b>2NF</b>: đạt 1NF và mọi thuộc tính không khóa phụ thuộc vào <b>toàn bộ</b> khóa chính phức hợp.<br><b>3NF</b>: đạt 2NF và loại bỏ <b>phụ thuộc bắc cầu</b> (khóa → X → Y, vd bỏ customerName khỏi Order).</div><p><b>Denormalization</b> chủ đích thêm dữ liệu dư thừa để tăng tốc truy vấn báo cáo/tổng hợp, nhưng tăng độ phức tạp cập nhật và rủi ro dị thường.</p>"
      },
      {
        heading: "3. Persistence Layer, Repository, ORM &amp; Data Architecture",
        bodyHtml: "<div class=\"th-note\"><b>Data Access &amp; Quản trị dữ liệu</b><br>Luồng chuẩn: <code>Service → Repository Interface → Implementation (ORM / SQL) → Database</code>. ORM giải quyết <b>Impedance Mismatch</b> nhưng dễ gặp <b>N+1 Query Problem</b>. Data Architecture phân tách kho lưu trữ: <b>Operational DB (OLTP)</b>, <b>Data Warehouse (BI/ETL)</b>, <b>Data Lake (dữ liệu thô, rủi ro Data Swamp)</b>, <b>Object Storage</b>, <b>Cache</b>. Phân vai: <b>Data Owner</b> (chính sách/accountability), <b>Data Steward</b> (chất lượng hằng ngày), <b>Custodian/DBA</b> (vận hành kỹ thuật).</div>"
      }
    ],
    examTraps: [
      "<b>Repository ≠ Database</b>: Repository là lớp trừu tượng phần mềm ẩn chi tiết SQL/ORM khỏi Business Logic.",
      "Trong ánh xạ <b>1:N</b>, luôn đưa PK của phía <b>1</b> sang phía <b>N</b> làm FK (không lưu danh sách ID trong cột của phía 1).",
      "Phân biệt <b>Impedance Mismatch</b> (lệch pha mô hình OO vs RDBMS) và bẫy hiệu năng <b>N+1 Query</b> của ORM."
    ]
  },
  {
    chapter: 10,
    slide: "Ch.10 · Slide L10",
    title: "Thiết kế giao diện thành phần &amp; API",
    summary: "Chuyển đổi Module → Component → Interface → API → Service, Provided/Required Interface, REST API Contract &amp; HTTP Status, API Gateway, Deployment và Agentic AI (MCP/A2A).",
    sections: [
      {
        heading: "1. Phân biệt Package, Component, Interface, API &amp; Service",
        bodyHtml: "<div class=\"th-def\"><b>Chuỗi tổ chức kiến trúc hướng thành phần</b><br><code>Package/Module → Component → Interface (Contract) → API (Expose) → Service (Capability)</code>. Service không đồng nhất với API hay một Class đơn lẻ.</div>",
        visual: {
          kind: "table",
          headers: ["Khái niệm", "Trả lời câu hỏi", "Vai trò / Ký hiệu UML"],
          rows: [
            ["<b>Package / Module</b>", "Các Class nào nhóm cùng nhau?", "Tổ chức logic (hình thư mục có tab)"],
            ["<b>Component</b>", "Hệ thống chia thành đơn vị phần mềm nào?", "Đóng gói responsibility/capability, có boundary rõ"],
            ["<b>Interface</b>", "Giao tiếp qua hợp đồng nào?", "<b>Provided</b> (lollipop) · <b>Required</b> (socket)"],
            ["<b>API</b>", "Truy cập contract bằng cách nào?", "Điểm truy cập expose capability (REST, SOAP, GraphQL, gRPC)"],
            ["<b>Service</b>", "Cung cấp năng lực nghiệp vụ gì?", "Capability hướng consumer, tái sử dụng qua SOA"]
          ],
          caption: "Phân biệt 5 khái niệm trong Thiết kế giao diện thành phần (L10)"
        }
      },
      {
        heading: "2. REST API Contract, API Gateway &amp; Deployment",
        bodyHtml: "<p>REST dùng HTTP/JSON theo Resource &amp; URI: <code>GET</code> (đọc), <code>POST</code> (tạo → <b>201 Created</b>), <code>PUT/PATCH</code> (cập nhật), <code>DELETE</code> (xóa). Mã lỗi phổ biến: <b>400</b> Bad Request, <b>401/403</b> Auth, <b>404</b> Not Found, <b>409</b> Conflict (trùng lịch), <b>500</b> Server Error.</p><p><b>API Gateway</b> tập trung routing, authentication, rate limiting, transform và logging. Trong <b>Deployment Diagram</b>, các artifact (.jar/.war/.exe) được triển khai lên <code>&lt;&lt;device&gt;&gt;</code> hoặc <code>&lt;&lt;execution env&gt;&gt;</code> (Node).</p>"
      },
      {
        heading: "3. Thiết kế mở rộng với Agentic AI &amp; MCP",
        bodyHtml: "<div class=\"th-note\"><b>Agentic Architecture &amp; Model Context Protocol (MCP)</b><br><b>MCP</b> (Anthropic) chuẩn hóa kết nối AI Host/Client với MCP Server thông qua 3 thành phần: <b>Tools</b> (hành động), <b>Resources</b> (dữ liệu/ngữ cảnh), <b>Prompts</b> (mẫu hướng dẫn). <b>A2A</b> hỗ trợ giao tiếp giữa nhiều Agent. Kiến trúc chuẩn: <code>Agent → Tool/API → Business Service → Repository → Database</code> (LLM suy luận; Service giữ dữ liệu và thực thi quy tắc chính thức).</div>"
      }
    ],
    examTraps: [
      "<b>Provided Interface</b> ký hiệu hình tròn (<b>lollipop</b>); <b>Required Interface</b> ký hiệu bán nguyệt (<b>socket</b>).",
      "Không nhầm <b>MCP</b> (kết nối AI app với Tool/Resource bên ngoài) với <b>A2A</b> (giao tiếp giữa các Agent với nhau).",
      "Tuyệt đối <b>không cho AI Agent truy cập trực tiếp Database</b> vì dễ bỏ qua Business Rules, phân quyền, transaction và audit."
    ]
  },
  {
    chapter: 11,
    slide: "Ch.11 · Slide L11",
    title: "Thiết kế giao diện người dùng (UI)",
    summary: "Lớp Presentation, quy trình 4 bước UI, Information Architecture (IA), nguyên tắc Input/Output/Navigation, quy trình UX/UI 5 bước hướng Use Case và Low/Mid/Hi-Fi Prototype.",
    sections: [
      {
        heading: "1. Kiến trúc tầng Presentation &amp; Information Architecture",
        bodyHtml: "<div class=\"th-def\"><b>Presentation Layer &amp; IA</b><br>Đối với người dùng, <b>giao diện chính là hệ thống</b>. View Layer Classes chỉ quản lý nhập/xuất và tương tác, <b>không chứa business logic hoặc truy vấn DB</b>. <b>Information Architecture (IA)</b> là xương sống tổ chức thông tin vô hình; <b>UI</b> là lớp hiển thị; <b>Navigation</b> là điều khiển hữu hình.</div><p><b>Quy trình 4 bước thiết kế View Layer:</b> (1) Identify View Objects (Macro) → (2) Design &amp; Prototype (Micro) → (3) Usability Testing → (4) Iterative Refinement.</p>"
      },
      {
        heading: "2. Thiết kế Input, Output &amp; Navigation",
        bodyHtml: "<ul><li><b>Input Design</b>: giảm tối đa gõ phím (mặc định, lựa chọn thay nhập tay), nhãn gần ô nhập, <b>Inline Validation</b> (5 kiểm tra: Format, Completeness, Range, Consistency, Database check).</li><li><b>Output Design</b>: quản lý tải thông tin, giảm sai lệch (Detail, Summary, Exception Report, Graphs). 4 loại thông báo: <b>Confirmation, Error, Delay, Help</b> (rõ ràng, không tiêu cực/đùa cợt).</li><li><b>Navigation Design</b>: ngữ pháp <b>Object–Action</b>, ngăn lỗi (làm mờ lệnh không hợp lệ), hỗ trợ Undo. 4 cấu trúc: Phân cấp, Tuần tự, Ma trận, Xã hội.</li></ul>"
      },
      {
        heading: "3. Quy trình UX/UI 5 bước &amp; Mức độ trung thực Prototype",
        bodyHtml: "<p><b>5 bước Use-Case Driven:</b> <code>Use Scenario Development → Navigation Structure → Interface Standards (Metaphor, Icons, Template) → Prototyping → Interface Evaluation</code>.</p>",
        visual: {
          kind: "table",
          headers: ["Cấp độ", "Loại tài liệu / Mẫu", "Đặc điểm chính"],
          rows: [
            ["<b>Low-Fidelity</b>", "Storyboard, Wireframe giấy", "Phác thảo cấu trúc &amp; luồng nhanh, rẻ, chưa có mỹ thuật"],
            ["<b>Mid-Fidelity</b>", "Mockup tĩnh, Simulation, Wizard-of-Oz", "Có màu sắc, font, hình ảnh; mô phỏng một phần tương tác"],
            ["<b>High-Fidelity</b>", "Executable Prototype (Figma, Adobe XD...)", "Tương tác đầy đủ sát sản phẩm thật để test usability &amp; chốt thiết kế"]
          ],
          caption: "Phân loại Wireframe, Mockup và Prototype theo độ trung thực (L11)"
        }
      }
    ],
    examTraps: [
      "Phân biệt <b>Wireframe</b> (bố cục &amp; luồng thô) vs <b>Mockup</b> (hình ảnh tĩnh có màu/font) vs <b>Hi-Fi Prototype</b> (tương tác được).",
      "Quan hệ: <b>User Story</b> (Ai, Cái gì, Tại sao) → <b>Use Case</b> (mục tiêu nhiều nhánh) → <b>Use Scenario</b> (1 đường đi cụ thể).",
      "<b>Wizard-of-Oz</b> là kỹ thuật tạo mẫu <b>Mid-Fidelity</b> (người đóng giả hệ thống ở phía sau để kiểm thử ý tưởng chưa code)."
    ]
  }
];
