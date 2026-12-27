window.STUDY_HUB_IT3120_DATA = window.STUDY_HUB_IT3120_DATA || {};

window.STUDY_HUB_IT3120_DATA.formulas = {
  1: [
    {
      name: "Tư duy hệ thống (Systems Thinking)",
      expr: "<b>System</b> = Elements + Relationships + Purpose &nbsp;|&nbsp; Real World → Abstraction → Model → System",
      note: "Hệ thống thông tin (IS) là hệ thống <b>xã hội–kỹ thuật</b> gồm 7 đặc tính: Purpose, Boundary, Elements, Relationships, Processes/Behavior, Information, Environment. Lưu ý: <b>Model ≠ Reality</b>."
    },
    {
      name: "5 nguyên lý mô hình hóa hệ thống",
      expr: "<b>Abstraction</b> · <b>Decomposition</b> · <b>Separation of Concerns (SoC)</b> · <b>Multiple Views</b> · <b>Consistency &amp; Traceability</b>",
      note: "4 dạng phân rã: chức năng, đối tượng, dữ liệu, thuật toán. SoC tách Business (BPMN), Function (Use Case), Data (ERD/Class), Behavior (Sequence), Deployment."
    },
    {
      name: "Mô hình góc nhìn 4+1 (Philippe Kruchten, 1995)",
      expr: "<b>Logical</b> + <b>Process</b> + <b>Development (Implementation)</b> + <b>Physical (Deployment)</b> + <b>1 Scenario (Use Case)</b>",
      note: "Góc nhìn trung tâm <b>Use Case (+1)</b> dẫn dắt và xác minh 4 góc nhìn còn lại. UML chuẩn OMG (1997: 1.1; 2003: 2.0) gồm <b>14 loại sơ đồ</b>."
    },
    {
      name: "4 nguyên tắc hướng đối tượng &amp; Nguồn gốc UML",
      expr: "<b>Encapsulation</b> · <b>Inheritance</b> · <b>Abstraction</b> · <b>Polymorphism</b>",
      note: "UML hợp nhất 3 phương pháp: <b>OOD</b> (Booch), <b>OOSE</b> (Jacobson), <b>OMT</b> (Rumbaugh). Mục đích UML: Visualizing, Specifying, Constructing, Documenting."
    },
    {
      name: "SDLC 7 pha &amp; Lựa chọn phương pháp",
      expr: "<code>Planning → Analysis (What) → Design (How) → Implementation → Testing → Deployment → Maintenance</code>",
      note: "RUP gồm 4 pha: <b>Inception → Elaboration → Construction → Transition</b>. Chọn Waterfall (ổn định), V-Model (kiểm thử nghiêm ngặt), Prototyping (chưa rõ), Iterative/Incremental, Spiral (rủi ro cao), Agile/Scrum (thay đổi nhanh)."
    }
  ],
  2: [
    {
      name: "5 câu hỏi phân tích môi trường &amp; System Boundary",
      expr: "<b>WHERE</b> (Context) · <b>WHO</b> (Stakeholder) · <b>WHAT</b> (Ecosystem) · <b>HOW</b> (Relationship) · <b>WHY</b> (Problem/Opportunity)",
      note: "3 chiều biên hệ thống: <b>Functional</b>, <b>Organizational</b>, <b>Technical</b>. Phân biệt <b>Context</b> (môi trường tương tác) ≠ <b>Boundary</b> (đường trong/ngoài) ≠ <b>Scope</b> (cam kết In/Out/Future)."
    },
    {
      name: "Khung đánh giá DVF &amp; Chuỗi Desirability",
      expr: "<b>DVF</b>: Desirability · Feasibility · Viability &nbsp;|&nbsp; <code>Problem → Need → Value → Opportunity → Solution</code>",
      note: "Không nhảy thẳng từ Problem sang Mobile App. Khung 5 bước Desirability: Context → Problem → Need &amp; Goal → Value → Opportunity. <b>Viability</b> (5 chiều: Strategic, Economic, Organizational, Sustainability, Environmental)."
    },
    {
      name: "Khung đánh giá khả thi TELOS (+ mở rộng)",
      expr: "<b>T</b>echnical · <b>E</b>conomic · <b>L</b>egal · <b>O</b>perational · <b>S</b>chedule (+ Data, Security, Integration, Organizational)",
      note: "<b>Technically possible ≠ Technically feasible</b>. Feasibility là bài toán ràng buộc: <code>Opportunity + Constraints → Realizable System</code>."
    },
    {
      name: "NPV &amp; PV (Giá trị hiện tại ròng)",
      expr: "<code>PV<sub>t</sub> = CF<sub>t</sub> / (1 + r)<sup>t</sup></code> &nbsp;|&nbsp; <code>NPV = Σ [CF<sub>t</sub> / (1 + r)<sup>t</sup>] − C<sub>0</sub> = PV(Lợi ích) − PV(Chi phí)</code>",
      note: "<code>CF<sub>t</sub></code>: dòng tiền ròng năm <code>t</code> · <code>r</code>: lãi suất chiết khấu · <code>C<sub>0</sub></code>: chi phí đầu tư ban đầu. Dự án khả thi kinh tế khi <b>NPV &gt; 0</b>."
    },
    {
      name: "ROI, Payback Period &amp; Break-even",
      expr: "<code>ROI = [(PV<sub>Lợi ích</sub> − PV<sub>Chi phí</sub>) / PV<sub>Chi phí</sub>] × 100%</code> &nbsp;|&nbsp; <code>Payback = C<sub>0</sub> / Dòng tiền ròng năm</code>",
      note: "<b>Break-even Point (hòa vốn)</b> là thời điểm dòng tiền tích lũy chuyển từ âm sang dương (<code>NPV tích lũy = 0</code>). Công thức nội suy: <code>Năm trước hoàn vốn + |CF tích lũy âm| / CF năm hoàn vốn</code>."
    }
  ],
  3: [
    {
      name: "Business Capability vs Function vs Process",
      expr: "<b>Capability</b> (Có thể làm gì — ổn định cao) · <b>Function</b> (Ai quản lý — bán ổn định) · <b>Process</b> (Làm như thế nào — động)",
      note: "Business Model Canvas gồm <b>9 khối</b> (Customer Segments, Value Proposition, Channels, Customer Relationships, Revenue, Key Partners/Activities/Resources, Cost Structure). <b>Business Actor ≠ System Actor</b>."
    },
    {
      name: "Phân cấp yêu cầu BABOK 3.0 &amp; Quy tắc 1–10–100",
      expr: "<b>Business</b> (Tại sao) → <b>Stakeholder</b> (Ai cần gì) → <b>Solution</b> (FR &amp; NFR) → <b>Transition</b> (Chuyển đổi)",
      note: "<b>1–10–100 Rule</b>: lỗi yêu cầu tốn <b>1 USD</b> (phân tích), <b>5 USD</b> (thiết kế), <b>10 USD</b> (lập trình), <b>20 USD</b> (kiểm thử), <b>200 USD</b> (bảo trì). <b>47%</b> dự án thất bại do quản lý yêu cầu kém (PMI)."
    },
    {
      name: "Quy trình Kỹ nghệ yêu cầu (RE) &amp; Truy vết",
      expr: "<code>Elicitation → Analysis → Specification (SRS) → Validation</code>",
      note: "Kỹ thuật khai thác: Phỏng vấn, Workshop/JAD, Khảo sát, Prototype, Quan sát. <b>Traceability</b>: Forward (Req → Design → Code → Test) &amp; Backward (Product → Test → Code → Req)."
    },
    {
      name: "Ưu tiên hóa yêu cầu &amp; Tiêu chí chất lượng",
      expr: "<b>MoSCoW</b>: Must · Should · Could · Won&apos;t &nbsp;|&nbsp; <b>Kano</b> · <b>Value vs Cost</b> &nbsp;|&nbsp; <b>Win–Win</b>",
      note: "Chất lượng yêu cầu tốt: <b>Unambiguous</b>, <b>Verifiable/Testable</b>, <b>Complete</b>, <b>Consistent</b>, <b>Realistic</b>, <b>Traceable</b>. User Story: &quot;Là [Vai trò], tôi muốn [Mục tiêu], để [Lợi ích]&quot;. SRS theo chuẩn <b>IEEE 830</b>."
    },
    {
      name: "Ký pháp BPMN 2.0 (ISO/IEC 19510)",
      expr: "<b>Flow</b>: Activities, Events, Gateways · <b>Connecting</b>: Sequence Flow, Message Flow, Association · <b>Swimlanes</b>: Pools, Lanes",
      note: "Artifacts: <b>Data Object</b>, <b>Group</b>, <b>Annotation</b>. Trong cùng một Pool dùng <b>Sequence Flow</b> (mũi tên liền); giữa hai Pool khác nhau dùng <b>Message Flow</b> (mũi tên đứt)."
    }
  ],
  4: [
    {
      name: "Chuyển đổi AS-IS → TO-BE &amp; Mô hình IPO-D",
      expr: "<code>AS-IS → Pain Points / Gaps → Business Needs → TO-BE → System Responsibility → System Functions</code>",
      note: "<b>TO-BE ≠ AS-IS + máy tính</b> (cần Eliminate, Automate, Integrate, Control, Simplify). <b>IPO-D</b> phân tích mỗi chức năng theo: <b>Input → Transformation → Output + Dependency</b>."
    },
    {
      name: "Phân rã chức năng &amp; Nguyên tắc dừng",
      expr: "<b>Top-down</b>: System → Function Group → Sub-function → Leaf Function (Function Tree)",
      note: "5 nguyên tắc phân rã: Abstraction, SoC, Divide &amp; Conquer, High Cohesion, Low Coupling. Dừng khi chức năng có mục đích, trách nhiệm độc lập, Input/Output và Trigger/Actor rõ."
    },
    {
      name: "BUC vs SUC &amp; Kịch bản Use Case",
      expr: "<b>Business Use Case (BUC)</b> → Requirements → <b>System Use Case (SUC)</b> → Scenario (Main / Alternative / Exception)",
      note: "Hơn <b>75%</b> nỗ lực mô hình Use Case là viết <b>văn bản luồng sự kiện</b> (Precondition, Basic Flow, Alt/Exception Flow, Postcondition), không chỉ vẽ hình elip."
    },
    {
      name: "Quy tắc quan hệ Use Case UML 2.x",
      expr: "<b>&lt;&lt;include&gt;&gt;</b>: Base <code>---&gt;</code> Included (bắt buộc) &nbsp;|&nbsp; <b>&lt;&lt;extend&gt;&gt;</b>: Extension <code>---&gt;</code> Base (tùy chọn)",
      note: "<code>&lt;&lt;include&gt;&gt;</code> luôn thực thi khi gọi Base, mũi tên đứt từ <b>Base → Sub</b>. <code>&lt;&lt;extend&gt;&gt;</code> chỉ chạy khi thỏa điều kiện tại extension point, mũi tên đứt từ <b>Extension → Base</b>. Actor nối Use Case bằng đường thẳng 2 chiều (Association)."
    },
    {
      name: "Activity, Event-Driven &amp; DFD",
      expr: "Events: <b>External</b> · <b>Temporal</b> · <b>State</b> &nbsp;|&nbsp; DFD: <b>Process · Data Flow · Data Store · External Entity</b>",
      note: "Activity Diagram bổ sung luồng điều khiển (Initial, Final, Decision/Merge, Fork/Join phải đi theo cặp, Guard <code>[điều kiện]</code>, Swimlane). Event-Driven gồm Producer → Message Broker → Consumer."
    }
  ],
  5: [
    {
      name: "Quy trình chuyển đổi F–I–C &amp; Thành phần Structural Model",
      expr: "<b>Structural Model</b> = Concepts + Attributes + Relationships + Constraints &nbsp;|&nbsp; <b>Function → Information → Concept</b>",
      note: "Phân loại Concept: <b>Entity</b> (có identity riêng: Customer, Pet, Doctor) và <b>Event/Transaction</b> (Appointment, Payment). Hai kỹ thuật nền tảng OO: <b>Abstraction</b> &amp; <b>Classification</b>."
    },
    {
      name: "3 kỹ thuật Domain Modeling bổ sung nhau",
      expr: "<b>Noun Analysis</b> (tìm Concept) → <b>Conceptual Map</b> (nối bằng động từ) → <b>CRC Cards</b> (phân Responsibility &amp; Collaborator)",
      note: "Danh từ gợi ý Class/Attribute; động từ gợi ý Relationship. Tránh biến mọi danh từ thành Class (loại bỏ từ đồng nghĩa, khái niệm ngoài phạm vi, khái niệm kỹ thuật như Database/UI)."
    },
    {
      name: "Quan hệ Class Diagram &amp; Quy trình chọn",
      expr: "<b>1.</b> IS-A → Generalization (<code>▷</code>) · <b>2.</b> Liên kết nghiệp vụ → Association (<code>—</code>) · <b>3.</b> Whole–Part → Aggregation (<code>◇—</code>) / Composition (<code>◆—</code>)",
      note: "Dependency (<code>---&gt;</code>): dùng tạm thời. Realization (<code>---▷</code>): cài đặt interface. Nguyên tắc: <b>không lạm dụng</b> Aggregation/Composition nếu Association thường là đủ."
    },
    {
      name: "Ký hiệu Bội số (Multiplicity)",
      expr: "<code>1</code> (đúng 1) · <code>0..1</code> (0 hoặc 1) · <code>0..*</code> hoặc <code>*</code> (0 đến nhiều) · <code>1..*</code> (ít nhất 1) · <code>m..n</code>",
      note: "Multiplicity phải xuất phát từ <b>business rule</b>. Nếu A liên kết <code>*</code>—<code>*</code> với B và có thuộc tính riêng của quan hệ (như Quantity, Price), cần tạo <b>Association Class</b> (vd OrderItem)."
    },
    {
      name: "Package Diagram &amp; Function–Class Traceability",
      expr: "Phụ thuộc gói: <b>&lt;&lt;import&gt;&gt;</b> (lan truyền, vào namespace) · <b>&lt;&lt;access&gt;&gt;</b> (không lan truyền) · <b>&lt;&lt;merge&gt;&gt;</b>",
      note: "Mũi tên nét đứt chỉ từ gói <b>phụ thuộc → độc lập</b>. Dùng <b>Function–Class Traceability Matrix</b> để phát hiện class bị thiếu hoặc class kỹ thuật lọt sớm vào Analysis."
    }
  ],
  6: [
    {
      name: "4 góc nhìn hành vi &amp; Chuỗi chuyển đổi",
      expr: "<code>Scenario → Event → Interaction → Workflow → State → Responsibility → Behavior → Operation</code>",
      note: "System Behavior là <b>black-box</b> (<b>SSD</b>); Object Behavior là <b>white-box</b> (Sequence, Communication). Các góc nhìn: Process/Workflow, Interaction, State, Event."
    },
    {
      name: "Sequence Diagram &amp; Combined Fragments",
      expr: "<b>Synchronous</b> (<code>—▶</code>) · <b>Asynchronous</b> (<code>—&gt;</code>) · <b>Return</b> (<code>---&gt;</code>) &nbsp;|&nbsp; <code>alt</code> · <code>opt</code> · <code>loop</code> · <code>break</code>",
      note: "Biểu diễn <b>Participants (Lifeline) + Messages + Thứ tự thời gian dọc</b>. <code>alt</code> = rẽ nhánh if-else; <code>opt</code> = tùy chọn; <code>loop</code> = lặp; <code>break</code> = dừng kịch bản."
    },
    {
      name: "Communication Diagram &amp; Đánh số Dewey",
      expr: "<code>Objects + Links + Messages</code> &nbsp;|&nbsp; Thứ tự: <b>1, 1.1, 1.2, 2</b> · Guard: <code>[điều kiện]</code> · Lặp: <code>*</code>",
      note: "Tương đương ngữ nghĩa với Sequence Diagram (cùng Interaction Model) nhưng nhấn mạnh <b>cấu trúc cộng tác / mạng lưới liên kết</b> thay vì trục thời gian."
    },
    {
      name: "State Machine Diagram &amp; Cú pháp Transition",
      expr: "<code>event [guard] / action</code> &nbsp;|&nbsp; <code>Current State + Event → New State</code>",
      note: "Gồm Initial State (chấm đặc), State, Transition, Final State (chấm đặc có vòng ngoài). State quyết định <b>hành vi nào được phép xảy ra</b> (không chỉ là thuộc tính status)."
    },
    {
      name: "Timing, IOD &amp; Ánh xạ Message → Method Signature",
      expr: "<code>visibility methodName(param: Type): ReturnType</code>",
      note: "<b>Timing Diagram</b> theo dõi ràng buộc thời lượng (vd <code>{1..5s}</code>). <b>IOD</b> kết hợp khung <code>sd</code>/<code>ref</code> với nút điều khiển Activity. Class nhận message là nơi đặt method tương ứng."
    }
  ],
  7: [
    {
      name: "Coupling, Cohesion &amp; Quy luật Demeter",
      expr: "Mục tiêu: <b>High Cohesion</b> (bên trong module) + <b>Low Coupling</b> (giữa các module)",
      note: "<b>Law of Demeter</b> (&quot;chỉ nói với bạn trực tiếp&quot;): một đối tượng chỉ gửi message tới (1) chính nó, (2) thuộc tính của nó, (3) tham số truyền vào, (4) đối tượng tự tạo trong method."
    },
    {
      name: "Thang 7 mức Cohesion (tốt → xấu)",
      expr: "<b>Functional</b> (tốt nhất) &gt; Sequential &gt; Communicational &gt; Procedural &gt; Temporal &gt; Logical &gt; <b>Coincidental</b> (xấu nhất)",
      note: "<b>Functional Cohesion</b>: mọi thành phần trong module cùng phục vụ duy nhất một nhiệm vụ rõ ràng, tương ứng sát với SRP."
    },
    {
      name: "Connascence (Meilir Page-Jones)",
      expr: "<b>Static</b> (Name, Type, Convention, Algorithm, Position) · <b>Dynamic</b> (Execution, Timing, Values, Identity)",
      note: "Ưu tiên giảm xuống Connascence yếu nhất (Static &gt; Dynamic, Name &gt; Position); nếu bắt buộc phụ thuộc mạnh thì đặt gần nhau trong cùng module/class."
    },
    {
      name: "Khung phân rã kiến trúc &amp; Layered Rule",
      expr: "<code>System → Subsystems (dọc / nghiệp vụ) → Layers (ngang / kỹ thuật) → Components → Services</code>",
      note: "Luồng phụ thuộc chuẩn: <code>Presentation → Application → Domain → Infrastructure/Data</code>. Tránh Circular Dependency (A → B → C → A) và cấm UI gọi thẳng SQL."
    },
    {
      name: "Phong cách kiến trúc &amp; Mô hình C4 (Simon Brown)",
      expr: "Styles: <b>Layered · MVC · Client–Server · SOA · Microservices</b> &nbsp;|&nbsp; C4: <b>Context → Containers → Components → Code</b>",
      note: "C4 cung cấp thêm 2 góc nhìn nâng cao: <b>Deployment View</b> &amp; <b>Dynamic View</b>. Kiến trúc là quá trình quyết định có <b>trade-off</b>, không chọn theo xu hướng."
    }
  ],
  8: [
    {
      name: "Phân loại BCE &amp; 9 mẫu GRASP",
      expr: "BCE: <b>&lt;&lt;boundary&gt;&gt;</b> · <b>&lt;&lt;control&gt;&gt;</b> · <b>&lt;&lt;entity&gt;&gt;</b> &nbsp;|&nbsp; GRASP cơ bản: <b>Information Expert · Creator · Controller</b>",
      note: "GRASP cấu trúc: <b>Low Coupling · High Cohesion</b>. GRASP nâng cao: <b>Polymorphism · Pure Fabrication · Indirection · Protected Variations</b>. Gán trách nhiệm cho lớp có đủ thông tin nhất (Information Expert)."
    },
    {
      name: "Nguyên lý SOLID &amp; DRY / KISS / YAGNI",
      expr: "<b>S</b>RP · <b>O</b>CP · <b>L</b>SP · <b>I</b>SP · <b>D</b>IP &nbsp;|&nbsp; <b>DRY</b> (không lặp) · <b>KISS</b> (đơn giản) · <b>YAGNI</b> (chỉ làm khi cần)",
      note: "OCP: mở rộng, hạn chế sửa mã cũ. LSP: lớp con thay thế được lớp cha không làm hỏng chương trình. ISP: tách nhỏ interface. DIP: phụ thuộc vào abstraction, không phụ thuộc concrete class."
    },
    {
      name: "Visibility UML &amp; Design by Contract (DbC)",
      expr: "<code>+</code> public · <code>-</code> private · <code>#</code> protected · <code>~</code> package &nbsp;|&nbsp; DbC: <b>Precondition · Postcondition · Invariant</b>",
      note: "Vi phạm <b>Precondition</b> là lỗi của bên gọi (caller); vi phạm <b>Postcondition</b> là lỗi của bên cung cấp (callee). <b>Invariant</b> phải luôn đúng suốt vòng đời đối tượng."
    },
    {
      name: "Method Specification, OCL &amp; Transaction Boundary",
      expr: "<code>Design intent → Contract (Method Spec) → Processing Logic → Implementation</code>",
      note: "10 mục Method Spec: Name, Purpose, Parameters, Return, Pre, Post, Exceptions, Side Effects, Business Rules, Dependencies. <b>OCL</b> khai báo ràng buộc không đổi trạng thái. <b>Transaction Boundary</b> đảm bảo <b>ACID</b>."
    }
  ],
  9: [
    {
      name: "3 mức thiết kế CSDL &amp; Ánh xạ Class → Table",
      expr: "<code>Conceptual (ERD) → Logical (Bảng, PK/FK, chuẩn hóa) → Physical (Kiểu dữ liệu, Index, lưu trữ)</code>",
      note: "Ánh xạ cơ bản: <b>Class → Table</b> · <b>Object → Row</b> · <b>Single-valued Attribute → Column</b> · <b>Identity → Primary Key (Natural / Surrogate / Composite)</b>. Thuộc tính đa trị tách thành bảng riêng có FK."
    },
    {
      name: "Ánh xạ quan hệ 1:1, 1:N, N:N sang Relational",
      expr: "<b>1:1</b>: FK kèm <b>UNIQUE</b> · <b>1:N</b>: PK bên &quot;1&quot; làm FK bên &quot;N&quot; · <b>N:N</b>: tạo <b>Join / Associative Table</b>",
      note: "Multiplicity ở Class Diagram phải biến thành ràng buộc (NOT NULL, UNIQUE, FK) trong CSDL để bảo toàn tính toàn vẹn dữ liệu."
    },
    {
      name: "3 chiến lược ánh xạ Kế thừa (Generalization)",
      expr: "<b>Table-per-Hierarchy</b> (1 bảng chung) · <b>Table-per-Type/Subclass</b> (mỗi lớp 1 bảng) · <b>Table-per-Concrete-Class</b> (chỉ lớp cụ thể)",
      note: "RDBMS không hỗ trợ kế thừa trực tiếp (<b>Impedance Mismatch</b>), cần giả lập bằng một trong 3 chiến lược hoặc dùng ORM (Hibernate, Entity Framework, SQLAlchemy)."
    },
    {
      name: "Chuẩn hóa 1NF – 2NF – 3NF &amp; Denormalization",
      expr: "<b>1NF</b>: nguyên tử, bỏ nhóm lặp · <b>2NF</b>: bỏ phụ thuộc bộ phận · <b>3NF</b>: bỏ phụ thuộc bắc cầu (khóa → X → Y)",
      note: "Kiểm tra trực tiếp trên Class Diagram để phát hiện Association Class (1NF) và đặt đúng thuộc tính (2NF/3NF). <b>Denormalization</b> chủ đích dư thừa để tăng tốc đọc báo cáo nhưng tăng rủi ro dị thường cập nhật."
    },
    {
      name: "Persistence Layer, Repository &amp; Data Architecture",
      expr: "<code>Service → Repository Interface → Implementation (ORM / SQL) → DB</code> &nbsp;|&nbsp; Stores: <b>OLTP · DW · Data Lake · Object Storage · Cache</b>",
      note: "Phân biệt <b>Persistent</b> vs <b>Transient</b> state. Bẫy ORM: <b>N+1 Query Problem</b>. Phân quyền dữ liệu: <b>Data Owner</b> (quyết định chính sách), <b>Data Steward</b> (chất lượng hằng ngày), <b>Custodian/DBA</b> (vận hành kỹ thuật)."
    }
  ],
  10: [
    {
      name: "Chuỗi Component – Interface – API – Service",
      expr: "<b>Package/Module</b> (nhóm lớp) → <b>Component</b> (đơn vị có boundary) → <b>Interface</b> (contract) → <b>API</b> (cách expose) → <b>Service</b> (capability)",
      note: "<b>Service</b> = cái gì được cung cấp (What is offered). <b>API</b> = truy cập bằng cách nào (How it is accessed). Component có thể chứa nhiều class và expose nhiều service/API."
    },
    {
      name: "UML Component &amp; Deployment Diagram",
      expr: "<b>Provided Interface</b> (lollipop) · <b>Required Interface</b> (socket) &nbsp;|&nbsp; Deployment: <b>&lt;&lt;device&gt;&gt; · &lt;&lt;execution env&gt;&gt; · Artifact · Node</b>",
      note: "Provided = trách nhiệm component cung cấp; Required = capability cần từ bên ngoài. Deployment ánh xạ <code>Component → Artifact (.jar/.war/.exe) → Node</code> qua đường truyền mạng."
    },
    {
      name: "REST API Contract &amp; Mã trạng thái HTTP",
      expr: "<code>GET</code> (đọc) · <code>POST</code> (tạo) · <code>PUT/PATCH</code> (cập nhật) · <code>DELETE</code> (xóa) &nbsp;|&nbsp; <b>200/201 · 400 · 401/403 · 404 · 409 · 500</b>",
      note: "So sánh API: <b>REST</b> (HTTP/JSON), <b>SOAP</b> (XML, doanh nghiệp legacy), <b>GraphQL</b> (truy vấn linh hoạt), <b>gRPC</b> (RPC + Protobuf). <b>API Gateway</b> tập trung routing, auth, rate limiting, logging."
    },
    {
      name: "Thiết kế mở rộng với Agentic AI &amp; MCP",
      expr: "<code>Agent → Tool Interface (MCP) → API → Business Service → Repository → DB</code>",
      note: "<b>MCP</b> (Model Context Protocol): chuẩn kết nối AI với hệ thống ngoài qua <b>Tools · Resources · Prompts</b>. <b>A2A</b>: giao tiếp giữa nhiều Agent. Tuyệt đối <b>không cho Agent truy cập thẳng Database</b>."
    }
  ],
  11: [
    {
      name: "Kiến trúc tầng Presentation &amp; Quy trình UI 4 bước",
      expr: "<code>1. Identify View Objects (Macro) → 2. Design &amp; Prototype (Micro) → 3. Usability Testing → 4. Iterative Refinement</code>",
      note: "Lớp UI (Presentation Layer) <b>không chứa business logic hoặc SQL</b>. <b>Information Architecture (IA)</b> là xương sống vô hình; Navigation là cơ chế hữu hình giúp người dùng di chuyển."
    },
    {
      name: "Thiết kế Input / Output / Navigation",
      expr: "<b>Input</b>: giảm gõ phím, Inline Validation · <b>Output</b>: Detail / Summary / Exception / Graph · <b>Navigation</b>: Object–Action",
      note: "5 kiểm tra đầu vào: Format, Completeness, Range, Consistency, Database check. 4 loại thông báo: Confirmation, Error, Delay, Help. Cấu trúc điều hướng: Phân cấp, Tuần tự, Ma trận, Xã hội."
    },
    {
      name: "Quy trình chuẩn UX/UI 5 bước (Use-Case Driven)",
      expr: "<code>Use Scenario → Navigation Structure → Interface Standards → Prototyping → Interface Evaluation</code>",
      note: "Quan hệ: <b>User Story</b> (ngắn gọn: ai, gì, tại sao) → <b>Use Case</b> (mục tiêu với nhiều nhánh) → <b>Use Scenario</b> (1 đường đi cụ thể qua giao diện). Tiêu chuẩn: Metaphor, Objects, Actions, Icons, Template."
    },
    {
      name: "Các mức độ trung thực của Prototype",
      expr: "<b>Low-Fi</b> (Storyboard / Wireframe giấy) → <b>Mid-Fi</b> (Mockup / Simulation / Wizard-of-Oz) → <b>Hi-Fi</b> (Executable Prototype, Figma)",
      note: "<b>Wireframe</b> tập trung bố cục &amp; luồng; <b>Mockup</b> bổ sung màu sắc/font/hình ảnh tĩnh; <b>Hi-Fi Prototype</b> tương tác đầy đủ như sản phẩm thật để kiểm thử usability trước khi code."
    }
  ]
};
