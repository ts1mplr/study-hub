window.STUDY_HUB_IT3180_DATA = window.STUDY_HUB_IT3180_DATA || {};

window.STUDY_HUB_IT3180_DATA.flashcards = [
  // Ch.1 (4)
  {
    id: "it3180_fc_01", chapter: 1, category: "Tổng quan CNPM",
    frontTitle: "3 thành phần CNPM theo Pressman",
    frontBody: "Roger Pressman định nghĩa Công nghệ phần mềm tích hợp 3 thành phần nào?",
    backHtml: "<ol><li><b>Quy trình (Process)</b>: khung gắn kết quản lý và phát triển đúng hạn.</li><li><b>Phương pháp (Methods)</b>: cách thức kỹ thuật (phân tích, thiết kế, lập trình, kiểm thử).</li><li><b>Công cụ (Tools)</b>: phần mềm hỗ trợ tự động/bán tự động (IDE, Git, Jira, CASE).</li></ol>"
  },
  {
    id: "it3180_fc_02", chapter: 1, category: "Tổng quan CNPM",
    frontTitle: "3 pha chung của Công nghệ phần mềm",
    frontBody: "Kể tên và nêu trọng tâm của 3 pha chung (generic phases) trong CNPM.",
    backHtml: "<ul><li><b>Pha Định nghĩa (Definition)</b>: tập trung vào <i>cái gì</i> (What) — lập kế hoạch, phân tích yêu cầu.</li><li><b>Pha Phát triển (Development)</b>: tập trung vào <i>như thế nào</i> (How) — thiết kế, cài đặt, kiểm thử.</li><li><b>Pha Hỗ trợ (Support)</b>: tập trung vào <i>thay đổi</i> (Change) — sửa lỗi, thích nghi, nâng cấp.</li></ul>"
  },
  {
    id: "it3180_fc_03", chapter: 1, category: "Đặc trưng PM",
    frontTitle: "Phần mềm có bị hao mòn vật lý không?",
    frontBody: "Giải thích sự khác nhau giữa đường cong hỏng hóc của phần cứng và phần mềm.",
    backHtml: "Phần mềm <b>không bị hao mòn vật lý</b> (không rỉ sét, mài mòn), nhưng bị <b>thoái hóa (deteriorate)</b> theo thời gian: mỗi lần sửa đổi/bảo trì lại dễ phát sinh lỗi mới làm tỷ lệ lỗi tăng vọt trở lại."
  },
  {
    id: "it3180_fc_04", chapter: 1, category: "Chi phí PM",
    frontTitle: "Chi phí lớn nhất trong vòng đời PM",
    frontBody: "Giai đoạn nào thường chiếm tỷ trọng chi phí lớn nhất khi phát triển phần mềm dài hạn?",
    backHtml: "<b>Bảo trì và tiến hóa phần mềm</b> (pha Hỗ trợ), thường chiếm khoảng 60%–80% tổng chi phí vòng đời. Lỗi phát hiện càng muộn thì chi phí sửa chữa càng tăng theo cấp số nhân."
  },

  // Ch.2 (4)
  {
    id: "it3180_fc_05", chapter: 2, category: "Mô hình vòng đời",
    frontTitle: "Mô hình Thác nước (Waterfall)",
    frontBody: "Nêu điều kiện áp dụng phù hợp và nhược điểm lớn nhất của mô hình Waterfall.",
    backHtml: "<ul><li><b>Phù hợp khi</b>: yêu cầu rõ ràng, ổn định, ít thay đổi, miền nghiệp vụ quen thuộc.</li><li><b>Nhược điểm</b>: cứng nhắc, khó quay lui sửa sai; khách hàng chỉ thấy sản phẩm hoạt động ở cuối dự án.</li></ul>"
  },
  {
    id: "it3180_fc_06", chapter: 2, category: "Mô hình vòng đời",
    frontTitle: "Mô hình chữ V (V-Model)",
    frontBody: "Ghép cặp các pha phát triển bên nhánh trái với mức kiểm thử bên nhánh phải.",
    backHtml: "<ul><li>Yêu cầu người dùng ↔ <b>Acceptance Testing</b></li><li>Phân tích/Thiết kế hệ thống ↔ <b>System Testing</b></li><li>Thiết kế kiến trúc / chi tiết ↔ <b>Integration Testing</b></li><li>Cài đặt mã nguồn ↔ <b>Unit Testing</b></li></ul>"
  },
  {
    id: "it3180_fc_07", chapter: 2, category: "Mô hình vòng đời",
    frontTitle: "Mô hình Xoắn ốc (Spiral)",
    frontBody: "Điểm khác biệt cốt lõi nhất của mô hình Xoắn ốc (Boehm) so với các mô hình khác là gì?",
    backHtml: "Đưa <b>phân tích và quản lý rủi ro</b> làm trục trung tâm qua từng vòng lặp (Mục tiêu → Đánh giá rủi ro → Phát triển &amp; kiểm chứng → Lập kế hoạch vòng kế tiếp). Phù hợp dự án lớn, phức tạp, rủi ro cao."
  },
  {
    id: "it3180_fc_08", chapter: 2, category: "Mô hình vòng đời",
    frontTitle: "Prototyping vs Incremental vs RAD",
    frontBody: "Khi nào ưu tiên Làm mẫu, Tăng dần hay RAD?",
    backHtml: "<ul><li><b>Prototyping</b>: khi yêu cầu <i>chưa rõ</i>, cần minh họa nhanh để làm rõ với khách hàng.</li><li><b>Incremental</b>: khi muốn bàn giao sớm từng phần chức năng chạy được (ưu tiên lõi trước).</li><li><b>RAD</b>: khi cần phát triển cực nhanh (60–90 ngày) bằng đội song song và tái sử dụng thành phần.</li></ul>"
  },

  // Ch.3 (4)
  {
    id: "it3180_fc_09", chapter: 3, category: "Agile Manifesto",
    frontTitle: "4 giá trị của Tuyên ngôn Agile (2001)",
    frontBody: "Đọc đúng 4 cặp ưu tiên trong Tuyên ngôn Agile.",
    backHtml: "<ol><li><b>Cá nhân và tương tác</b> hơn quy trình và công cụ.</li><li><b>Phần mềm chạy được</b> hơn tài liệu toàn diện.</li><li><b>Cộng tác với khách hàng</b> hơn đàm phán hợp đồng.</li><li><b>Phản hồi với thay đổi</b> hơn bám sát kế hoạch.</li></ol>"
  },
  {
    id: "it3180_fc_10", chapter: 3, category: "Scrum",
    frontTitle: "3 vai trò trong Scrum",
    frontBody: "Phân biệt trách nhiệm chính của PO, Scrum Master và Developers.",
    backHtml: "<ul><li><b>Product Owner (PO)</b>: quản lý Product Backlog, tối đa hóa giá trị sản phẩm.</li><li><b>Scrum Master</b>: huấn luyện khung Scrum, gỡ bỏ trở ngại (impediments).</li><li><b>Developers</b>: nhóm tự tổ chức tạo ra Increment đạt DoD mỗi Sprint.</li></ul>"
  },
  {
    id: "it3180_fc_11", chapter: 3, category: "Scrum",
    frontTitle: "5 sự kiện &amp; 3 tạo tác Scrum",
    frontBody: "Liệt kê đủ 5 sự kiện (Events) và 3 tạo tác (Artifacts) của Scrum.",
    backHtml: "<b>5 sự kiện:</b> Sprint, Sprint Planning, Daily Scrum (≤ 15 phút), Sprint Review, Sprint Retrospective.<br><b>3 tạo tác:</b> Product Backlog, Sprint Backlog, Increment (gắn kèm cam kết DoD)."
  },
  {
    id: "it3180_fc_12", chapter: 3, category: "XP &amp; Kanban",
    frontTitle: "So sánh ngắn XP và Kanban",
    frontBody: "Điểm nhấn đặc trưng của XP và Kanban là gì?",
    backHtml: "<ul><li><b>XP (Extreme Programming)</b>: tập trung thực hành kỹ thuật lập trình (TDD, Pair Programming, CI, Refactoring, sở hữu mã chung).</li><li><b>Kanban</b>: trực quan hóa bảng luồng việc và <b>giới hạn WIP</b> (Work In Progress) để giảm tắc nghẽn; không ép buộc Sprint cố định.</li></ul>"
  },

  // Ch.4 (4)
  {
    id: "it3180_fc_13", chapter: 4, category: "Quản lý dự án",
    frontTitle: "4P và Tam giác quản lý dự án",
    frontBody: "Kể tên 4P của quản lý dự án PM và 3 cạnh của tam giác ràng buộc.",
    backHtml: "<ul><li><b>4P</b>: People (Con người), Product (Sản phẩm), Process (Quy trình), Project (Dự án).</li><li><b>Tam giác PM</b>: Phạm vi (Scope) – Thời gian (Time) – Chi phí (Cost), xoay quanh Chất lượng (Quality).</li></ul>"
  },
  {
    id: "it3180_fc_14", chapter: 4, category: "WBS &amp; CPM",
    frontTitle: "Work Package &amp; Đường găng (CPM)",
    frontBody: "Work Package là gì? Độ dự trữ (Slack) của công việc trên đường găng bằng bao nhiêu?",
    backHtml: "<ul><li><b>Work Package</b>: phần tử mức thấp nhất (mức lá) trong WBS, dùng để ước lượng và giao việc.</li><li><b>Đường găng (Critical Path)</b>: đường đi dài nhất trong mạng công việc. Mọi công việc găng có <b>Slack = 0</b>.</li></ul>"
  },
  {
    id: "it3180_fc_15", chapter: 4, category: "Ước lượng PERT",
    frontTitle: "Công thức PERT 3 điểm",
    frontBody: "Viết công thức tính thời gian kỳ vọng E và độ lệch chuẩn SD theo PERT.",
    backHtml: "Với O (lạc quan), M (khả dĩ nhất), P (bi quan):<br><b>E = (O + 4M + P) / 6</b><br><b>SD = (P - O) / 6</b><br>Phương sai dự án = tổng phương sai <code>SD²</code> của các công việc nằm trên đường găng."
  },
  {
    id: "it3180_fc_16", chapter: 4, category: "Rủi ro &amp; COCOMO",
    frontTitle: "Risk Exposure &amp; COCOMO cơ bản",
    frontBody: "Cách tính mức độ phơi nhiễm rủi ro (RE) và 3 chế độ dự án của COCOMO.",
    backHtml: "<ul><li><b>RE = P × I</b> (Xác suất xảy ra × Mức độ tác động).</li><li><b>COCOMO</b>: <code>E = a × KLOC^b</code> với 3 chế độ: <i>Organic</i> (nhỏ, đơn giản), <i>Semi-detached</i> (trung bình), <i>Embedded</i> (ràng buộc chặt, phức tạp).</li></ul>"
  },

  // Ch.5 (4)
  {
    id: "it3180_fc_17", chapter: 5, category: "SCM",
    frontTitle: "SCI &amp; Baseline trong SCM",
    frontBody: "Phân biệt Software Configuration Item (SCI) và Baseline.",
    backHtml: "<ul><li><b>SCI</b>: mục cấu hình cần quản lý (mã nguồn, tài liệu SRS, thiết kế, kịch bản test...).</li><li><b>Baseline</b>: mốc cấu hình đã được rà soát và phê duyệt chính thức; mọi sửa đổi sau mốc này phải qua quy trình kiểm soát thay đổi.</li></ul>"
  },
  {
    id: "it3180_fc_18", chapter: 5, category: "SCM",
    frontTitle: "Version Control vs Change Control",
    frontBody: "Sự khác nhau giữa kiểm soát phiên bản và kiểm soát thay đổi?",
    backHtml: "<ul><li><b>Version Control</b>: kỹ thuật quản lý các phiên bản, nhánh (branch), hợp nhất (merge) và khôi phục mã nguồn.</li><li><b>Change Control</b>: quy trình thủ tục đánh giá tác động, chi phí và phê duyệt (CCB) trước khi chấp nhận thay đổi trên baseline.</li></ul>"
  },
  {
    id: "it3180_fc_19", chapter: 5, category: "Git",
    frontTitle: "3 vùng trạng thái của Git",
    frontBody: "Nêu luồng di chuyển tệp qua 3 vùng của Git và lệnh tương ứng.",
    backHtml: "<code>Working Directory</code> → (<code>git add</code>) → <code>Staging Area (Index)</code> → (<code>git commit</code>) → <code>Local Repository</code> → (<code>git push</code>) → <code>Remote Repository</code>."
  },
  {
    id: "it3180_fc_20", chapter: 5, category: "Git Flow &amp; SemVer",
    frontTitle: "Git Flow &amp; Semantic Versioning",
    frontBody: "Ý nghĩa của 3 số MAJOR.MINOR.PATCH và nhánh hotfix trong Git Flow.",
    backHtml: "<ul><li><b>SemVer</b>: <code>MAJOR</code> (thay đổi phá tương thích) · <code>MINOR</code> (thêm tính năng tương thích ngược) · <code>PATCH</code> (sửa lỗi nhỏ).</li><li><b>hotfix/*</b>: tách từ <code>main</code> để vá lỗi khẩn cấp, xong merge về cả <code>main</code> và <code>develop</code>.</li></ul>"
  },

  // Ch.6 (4)
  {
    id: "it3180_fc_21", chapter: 6, category: "Yêu cầu PM",
    frontTitle: "FR vs NFR",
    frontBody: "Phân biệt Yêu cầu chức năng (FR) và Yêu cầu phi chức năng (NFR) kèm ví dụ.",
    backHtml: "<ul><li><b>FR</b> (làm gì): Đăng nhập, tìm kiếm, thanh toán, xuất báo cáo PDF.</li><li><b>NFR</b> (làm tốt ra sao): thời gian phản hồi &lt; 2s, mã hóa TLS 1.3, khả năng chịu tải 5000 người dùng đồng thời.</li></ul>"
  },
  {
    id: "it3180_fc_22", chapter: 6, category: "Kỹ nghệ yêu cầu",
    frontTitle: "4 bước Kỹ nghệ yêu cầu",
    frontBody: "Nêu thứ tự 4 bước chính trong quy trình kỹ nghệ yêu cầu.",
    backHtml: "<ol><li><b>Khảo sát (Elicitation)</b>: phỏng vấn, quan sát, khảo sát hệ thống cũ.</li><li><b>Phân tích (Analysis)</b>: mô hình hóa, giải quyết mâu thuẫn.</li><li><b>Đặc tả (Specification)</b>: viết hồ sơ SRS chuẩn.</li><li><b>Kiểm chứng (Validation)</b>: rà soát, đảm bảo đúng nhu cầu KH.</li></ol>"
  },
  {
    id: "it3180_fc_23", chapter: 6, category: "Truy vết yêu cầu",
    frontTitle: "Ma trận truy vết (Traceability Matrix)",
    frontBody: "Traceability Matrix (RTM) dùng để làm gì trong dự án phần mềm?",
    backHtml: "Ánh xạ 2 chiều giữa <b>Yêu cầu ↔ Thiết kế ↔ Mã nguồn ↔ Ca kiểm thử</b>. Giúp kiểm tra không bỏ sót yêu cầu và đánh giá nhanh tác động khi khách hàng đổi yêu cầu."
  },
  {
    id: "it3180_fc_24", chapter: 6, category: "UML 2.0",
    frontTitle: "Fork/Join vs Decision/Merge",
    frontBody: "Phân biệt ký hiệu thanh đậm và hình thoi trong UML Activity Diagram.",
    backHtml: "<ul><li><b>Decision / Merge</b> (hình thoi): rẽ nhánh/gộp nhánh <i>theo điều kiện</i> (chỉ 1 nhánh đi).</li><li><b>Fork / Join</b> (thanh ngang/dọc đậm): tách 1 luồng thành nhiều luồng <i>chạy song song</i> và đồng bộ chờ tất cả xong.</li></ul>"
  },

  // Ch.7 (4)
  {
    id: "it3180_fc_25", chapter: 7, category: "Kiến trúc PM",
    frontTitle: "4 phong cách kiến trúc phổ biến",
    frontBody: "Tóm tắt đặc trưng của Pipe &amp; Filter, Layered, Repository và Call &amp; Return.",
    backHtml: "<ul><li><b>Pipe &amp; Filter</b>: dữ liệu chảy qua chuỗi bộ lọc xử lý tuần tự.</li><li><b>Layered</b>: chia tầng độc lập, mỗi tầng chỉ gọi tầng kề dưới.</li><li><b>Repository</b>: kho dữ liệu trung tâm, các thành phần truy cập chung.</li><li><b>Call &amp; Return</b>: phân rã hàm/đối tượng theo cấu trúc gọi–trả về.</li></ul>"
  },
  {
    id: "it3180_fc_26", chapter: 7, category: "Nguyên lý thiết kế",
    frontTitle: "Cohesion vs Coupling",
    frontBody: "Một thiết kế mô-đun tốt cần Cohesion và Coupling như thế nào?",
    backHtml: "<b>Cohesion CAO</b> (các phần tử bên trong một mô-đun gắn kết chặt, phục vụ một nhiệm vụ rõ ràng) và <b>Coupling THẤP</b> (các mô-đun ít phụ thuộc nhau, giao tiếp qua interface đơn giản)."
  },
  {
    id: "it3180_fc_27", chapter: 7, category: "UML Tương tác",
    frontTitle: "Sequence vs Communication Diagram",
    frontBody: "Khi nào ưu tiên biểu đồ trình tự, khi nào ưu tiên biểu đồ giao tiếp?",
    backHtml: "<ul><li><b>Sequence Diagram</b>: nhấn mạnh <b>trình tự thời gian</b> các thông điệp theo lifeline dọc (dễ đọc luồng nghiệp vụ).</li><li><b>Communication Diagram</b>: nhấn mạnh <b>cấu trúc liên kết</b> giữa các đối tượng, thông điệp đánh số thứ tự (1, 1.1, 2).</li></ul>"
  },
  {
    id: "it3180_fc_28", chapter: 7, category: "Thiết kế UI",
    frontTitle: "5 nguyên tắc UI &amp; Fidelity Prototype",
    frontBody: "Kể tên 5 nguyên tắc thiết kế giao diện cốt lõi và phân biệt Low/High Fidelity.",
    backHtml: "<ul><li><b>Nguyên tắc</b>: Consistency (nhất quán), Affordance (gợi ý thao tác), Feedback (phản hồi), Recoverability (dễ hoàn tác), Least Surprise (ít bất ngờ).</li><li><b>Low-fidelity</b>: phác thảo giấy/wireframe. <b>High-fidelity</b>: bản mẫu chi tiết, tương tác gần sản phẩm thật.</li></ul>"
  },

  // Ch.8 (4)
  {
    id: "it3180_fc_29", chapter: 8, category: "Xây dựng PM",
    frontTitle: "Refactoring (Tái cấu trúc mã)",
    frontBody: "Refactoring có được phép sửa lỗi nghiệp vụ hay thêm tính năng mới không?",
    backHtml: "<b>Không.</b> Refactoring chỉ cải thiện cấu trúc bên trong của mã (xử lý code smells như mã trùng lặp, hàm quá dài) mà <b>không làm thay đổi hành vi bên ngoài</b>."
  },
  {
    id: "it3180_fc_30", chapter: 8, category: "Rà soát mã",
    frontTitle: "Inspection vs Walkthrough",
    frontBody: "Khác biệt chính giữa Code Inspection và Walkthrough là gì?",
    backHtml: "<ul><li><b>Inspection</b>: rà soát chính quy, có phân vai rõ (Moderator, Author, Reader, Recorder), dựa trên checklist và biên bản lỗi.</li><li><b>Walkthrough</b>: thân thiện hơn, do tác giả mã nguồn tự dẫn dắt nhóm đi qua luồng xử lý.</li></ul>"
  },
  {
    id: "it3180_fc_31", chapter: 8, category: "SOLID",
    frontTitle: "Ý nghĩa 5 chữ cái SOLID",
    frontBody: "Giải nghĩa ngắn gọn S, O, L, I, D trong thiết kế hướng đối tượng.",
    backHtml: "<ul><li><b>S</b>: Single Responsibility (1 lý do thay đổi)</li><li><b>O</b>: Open/Closed (mở để mở rộng, đóng để sửa)</li><li><b>L</b>: Liskov Substitution (lớp con thay thế được lớp cha)</li><li><b>I</b>: Interface Segregation (interface nhỏ gọn, chuyên biệt)</li><li><b>D</b>: Dependency Inversion (phụ thuộc vào trừu tượng)</li></ul>"
  },
  {
    id: "it3180_fc_32", chapter: 8, category: "CI/CD &amp; ROI",
    frontTitle: "CI/CD là gì? Công thức ROI",
    frontBody: "Phân biệt CI, Continuous Delivery và Continuous Deployment; nêu công thức ROI.",
    backHtml: "<ul><li><b>CI</b>: tích hợp code thường xuyên, tự động build &amp; test.</li><li><b>CD</b>: Delivery (sẵn sàng phát hành, bấm tay) / Deployment (tự động đưa lên production).</li><li><b>ROI = (Lợi ích - Chi phí) / Chi phí × 100%</b>.</li></ul>"
  },

  // Ch.9 (4)
  {
    id: "it3180_fc_33", chapter: 9, category: "Kiểm thử PM",
    frontTitle: "Các mức kiểm thử chuẩn",
    frontBody: "Sắp xếp các mức kiểm thử theo thứ tự từ nhỏ đến lớn và nêu vai trò Regression.",
    backHtml: "<code>Unit → Integration → System → Acceptance (UAT)</code>.<br><b>Regression Testing</b>: chạy lại bộ ca kiểm thử sau mỗi lần sửa đổi để bảo đảm tính năng cũ không bị hỏng."
  },
  {
    id: "it3180_fc_34", chapter: 9, category: "Hộp đen",
    frontTitle: "5 kỹ thuật kiểm thử hộp đen",
    frontBody: "Kể tên các kỹ thuật Black-box chính dựa trên đặc tả vào/ra.",
    backHtml: "<ul><li><b>EP</b>: Phân lớp tương đương (Equivalence Partitioning)</li><li><b>BVA</b>: Phân tích giá trị biên (Boundary Value Analysis)</li><li><b>Decision Table</b>: Bảng quyết định (nhiều tổ hợp điều kiện)</li><li><b>State Transition</b>: Chuyển đổi trạng thái</li><li><b>Cause-Effect Graph</b>: Đồ thị nhân–quả</li></ul>"
  },
  {
    id: "it3180_fc_35", chapter: 9, category: "Hộp trắng",
    frontTitle: "Độ phức tạp Cyclomatic V(G)",
    frontBody: "Viết 3 công thức tính V(G) từ đồ thị luồng điều khiển (CFG) và ý nghĩa.",
    backHtml: "<ul><li><code>V(G) = E - N + 2P</code> (E: cạnh, N: đỉnh, P: thành phần liên thông)</li><li><code>V(G) = D + 1</code> (D: số nút quyết định nhị phân)</li><li><code>V(G) = R</code> (số miền phẳng kể cả miền ngoài)</li></ul>Ý nghĩa: số đường dẫn độc lập tuyến tính (cận trên số test case phủ nhánh/đường cơ bản)."
  },
  {
    id: "it3180_fc_36", chapter: 9, category: "Bảo trì PM",
    frontTitle: "4 hình thức bảo trì phần mềm",
    frontBody: "Phân biệt bảo trì sửa lỗi, thích hợp, cải tiến và phòng ngừa (LMS Ch.9).",
    backHtml: "<ul><li><b>Sửa lỗi (Corrective)</b>: khắc phục khiếm khuyết/bug phát hiện khi vận hành.</li><li><b>Thích hợp (Adaptive)</b>: điều chỉnh theo môi trường mới (OS, phần cứng, luật).</li><li><b>Cải tiến (Perfective)</b>: nâng cấp tính năng, tối ưu hiệu năng/UI.</li><li><b>Phòng ngừa (Preventive)</b>: tái cấu trúc, tăng khả năng bảo trì tương lai.</li></ul>"
  },

  // 4 Comparison Cards
  {
    id: "it3180_fc_37", chapter: 3, category: "So sánh",
    frontTitle: "So sánh: Waterfall vs Agile",
    frontBody: "Đối chiếu hai trường phái về yêu cầu, bàn giao, tài liệu và phản hồi KH.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Waterfall</th><th>Agile</th></tr></thead><tbody><tr><td>Yêu cầu</td><td>Cố định sớm</td><td>Linh hoạt, đón thay đổi</td></tr><tr><td>Bàn giao</td><td>1 lần ở cuối</td><td>Liên tục mỗi 2–4 tuần</td></tr><tr><td>Tài liệu</td><td>Đầy đủ, nặng</td><td>Vừa đủ, ưu tiên mã chạy</td></tr><tr><td>Phản hồi KH</td><td>Đầu &amp; cuối dự án</td><td>Xuyên suốt mọi Sprint</td></tr></tbody></table>"
  },
  {
    id: "it3180_fc_38", chapter: 6, category: "So sánh",
    frontTitle: "So sánh: &lt;&lt;include&gt;&gt; vs &lt;&lt;extend&gt;&gt;",
    frontBody: "Phân biệt tính bắt buộc và hướng mũi tên của hai quan hệ Use Case.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>&lt;&lt;include&gt;&gt;</th><th>&lt;&lt;extend&gt;&gt;</th></tr></thead><tbody><tr><td>Tính chất</td><td><b>Bắt buộc</b> luôn thực thi</td><td><b>Tùy chọn</b> (có điều kiện)</td></tr><tr><td>Hướng mũi tên</td><td>Base ⇢ Included</td><td>Extension ⇢ Base</td></tr><tr><td>Ví dụ</td><td>Rút tiền ⇢ Xác thực PIN</td><td>In biên lai ⇢ Rút tiền</td></tr></tbody></table>"
  },
  {
    id: "it3180_fc_39", chapter: 7, category: "So sánh",
    frontTitle: "So sánh: Aggregation vs Composition",
    frontBody: "Phân biệt ký hiệu hình thoi và vòng đời đối tượng thành phần.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Aggregation</th><th>Composition</th></tr></thead><tbody><tr><td>Ký hiệu</td><td>Hình thoi <b>rỗng</b> (◇─)</td><td>Hình thoi <b>đặc</b> (◆─)</td></tr><tr><td>Mức sở hữu</td><td>Yếu (chia sẻ được)</td><td>Mạnh (độc quyền)</td></tr><tr><td>Vòng đời</td><td>Con tồn tại độc lập</td><td>Hủy cha ⇒ hủy con</td></tr><tr><td>Ví dụ</td><td>Lớp học ◇─ Sinh viên</td><td>Hóa đơn ◆─ Dòng chi tiết</td></tr></tbody></table>"
  },
  {
    id: "it3180_fc_40", chapter: 9, category: "So sánh",
    frontTitle: "So sánh: Verification vs Validation",
    frontBody: "Đối chiếu câu hỏi cốt lõi, mục tiêu và kỹ thuật của V&amp;V.",
    backHtml: "<table class=\"cmp-table\"><thead><tr><th>Tiêu chí</th><th>Verification</th><th>Validation</th></tr></thead><tbody><tr><td>Câu hỏi</td><td>Xây dựng PM <b>đúng cách</b>?</td><td>Xây dựng <b>đúng PM</b>?</td></tr><tr><td>Chuẩn đối chiếu</td><td>Tài liệu đặc tả / thiết kế</td><td>Nhu cầu thực tế của KH</td></tr><tr><td>Kỹ thuật chính</td><td>Review, Inspection, Walkthrough</td><td>System Test, UAT, chạy thực tế</td></tr></tbody></table>"
  }
];
