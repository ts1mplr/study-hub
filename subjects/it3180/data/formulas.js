window.STUDY_HUB_IT3180_DATA = window.STUDY_HUB_IT3180_DATA || {};

window.STUDY_HUB_IT3180_DATA.formulas = {
  1: [
    {
      name: "3 thành phần CNPM (Pressman)",
      expr: "<b>Quy trình</b> (Process) · <b>Phương pháp</b> (Methods) · <b>Công cụ</b> (Tools)",
      note: "Nền tảng chất lượng đặt dưới 3 lớp; giúp phát triển phần mềm có hệ thống, đúng hạn và kiểm soát chi phí."
    },
    {
      name: "3 pha chung của CNPM",
      expr: "<b>Định nghĩa</b> (What) → <b>Phát triển</b> (How) → <b>Hỗ trợ</b> (Change)",
      note: "Định nghĩa (phân tích, lập kế hoạch) · Phát triển (thiết kế, lập trình, kiểm thử) · Hỗ trợ (sửa lỗi, thích nghi, nâng cấp)."
    },
    {
      name: "Đặc trưng cốt lõi của phần mềm",
      expr: "<b>Phát triển</b> (không sản xuất hàng loạt) · <b>Không hao mòn</b> vật lý (bị thoái hóa) · Chủ yếu <b>đặt làm riêng</b>",
      note: "Đường cong lỗi PM tăng vọt sau mỗi lần thay đổi do phát sinh lỗi hồi quy, khác phần cứng (hình chữ U)."
    },
    {
      name: "Phân loại ứng dụng phần mềm",
      expr: "Hệ thống · Thời gian thực · Nghiệp vụ · Khoa học-Kỹ thuật · Nhúng · AI · Web/Mobile",
      note: "Chi phí tốn kém nhất trong vòng đời PM thường là <b>bảo trì &amp; tiến hóa</b> (có thể chiếm 60–80%)."
    }
  ],
  2: [
    {
      name: "Thác nước (Waterfall) &amp; Chữ V (V-Model)",
      expr: "<code>Yêu cầu → Thiết kế → Cài đặt → Kiểm thử → Bảo trì</code>",
      note: "Waterfall: tuần tự cứng, hợp yêu cầu rõ &amp; ổn định. V-Model: ghép cặp từng pha thiết kế với mức kiểm thử (Yêu cầu ↔ Acceptance, HLD ↔ System, LLD ↔ Integration, Code ↔ Unit)."
    },
    {
      name: "Làm mẫu (Prototyping)",
      expr: "<code>Thu thập nhanh → Dựng mẫu → Khách hàng đánh giá → Tinh chỉnh / Xây thật</code>",
      note: "Hữu ích khi yêu cầu <b>chưa rõ ràng</b>. Rủi ro: khách hàng tưởng bản mẫu là sản phẩm thật hoặc lười làm lại (throwaway vs evolutionary)."
    },
    {
      name: "Tăng dần (Incremental)",
      expr: "<code>Bản 1 (Lõi) + Bản 2 + Bản 3 + ...</code> (mỗi bản chạy được)",
      note: "Bàn giao sớm giá trị nghiệp vụ theo từng phần tăng trưởng; giảm rủi ro dồn cuối kỳ nhưng cần kiến trúc mở từ đầu."
    },
    {
      name: "Xoắn ốc (Spiral — Boehm)",
      expr: "4 góc phần tư: <b>Mục tiêu</b> → <b>Đánh giá rủi ro</b> → <b>Phát triển &amp; kiểm chứng</b> → <b>Lập kế hoạch vòng sau</b>",
      note: "Lấy <b>phân tích rủi ro</b> làm trung tâm. Hợp dự án lớn, phức tạp, rủi ro cao; nhược điểm: tốn chi phí và cần chuyên gia rủi ro."
    },
    {
      name: "RAD (Rapid Application Development)",
      expr: "Các đội song song + Tái sử dụng thành phần + Công cụ sinh mã (60–90 ngày)",
      note: "Hợp hệ thống nghiệp vụ mô-đun hóa cao, cần ra mắt nhanh; kém phù hợp với hệ thống hiệu năng cực đoan hoặc rủi ro kỹ thuật mới."
    }
  ],
  3: [
    {
      name: "4 giá trị Tuyên ngôn Agile (2001)",
      expr: "<b>Cá nhân &amp; tương tác</b> &gt; Quy trình &amp; công cụ · <b>PM chạy được</b> &gt; Tài liệu đồ sộ<br><b>Cộng tác KH</b> &gt; Đàm phán hợp đồng · <b>Phản hồi thay đổi</b> &gt; Bám kế hoạch cứng",
      note: "Vế phải vẫn có giá trị, nhưng Agile đặt trọng số cao hơn vào vế trái. Kèm theo <b>12 nguyên lý</b> (giao sớm, lặp ngắn 2–4 tuần, đón nhận thay đổi)."
    },
    {
      name: "Khung Scrum 3–5–3",
      expr: "<b>3 vai trò</b>: PO, Scrum Master, Developers · <b>5 sự kiện</b>: Sprint, Planning, Daily, Review, Retrospective · <b>3 tạo tác</b>: Product Backlog, Sprint Backlog, Increment",
      note: "PO tối đa hóa giá trị sản phẩm; Scrum Master bảo đảm nhóm tuân thủ Scrum; Developers tự tổ chức và tự quản."
    },
    {
      name: "Sprint &amp; Definition of Done (DoD)",
      expr: "Sprint: <b>time-box ≤ 1 tháng</b> (thường 2 tuần) · Daily Scrum: <b>≤ 15 phút</b>",
      note: "DoD là cam kết chất lượng chung cho mọi Increment (code review, test pass, deploy được) để đảm bảo minh bạch và phát hành được."
    },
    {
      name: "XP &amp; Kanban",
      expr: "<b>XP</b>: Pair Programming, TDD, CI, Refactoring, User Story · <b>Kanban</b>: Trực quan hóa luồng, giới hạn <b>WIP</b>",
      note: "XP nhấn mạnh kỷ luật kỹ thuật lập trình; Kanban không bắt buộc Sprint cố định mà tối ưu thông lượng (flow)."
    }
  ],
  4: [
    {
      name: "Tam giác PM &amp; 4P Quản lý dự án",
      expr: "Tam giác: <b>Phạm vi (Scope) – Thời gian (Time) – Chi phí (Cost)</b> quanh <b>Chất lượng</b>",
      note: "4P: <b>People</b> (Con người) · <b>Product</b> (Sản phẩm) · <b>Process</b> (Quy trình) · <b>Project</b> (Dự án). 5 nhóm quy trình: Khởi tạo, Lập kế hoạch, Thực thi, Theo dõi-Kiểm soát, Kết thúc."
    },
    {
      name: "WBS (Work Breakdown Structure)",
      expr: "Phân rã phân cấp từ mục tiêu → giai đoạn → <b>Gói công việc (Work Package)</b>",
      note: "Work Package là phần tử mức lá thấp nhất dùng để ước lượng thời gian, chi phí và gán trách nhiệm."
    },
    {
      name: "CPM / Đường găng (Critical Path)",
      expr: "<code>ES = max(EF tiền nhiệm)</code> · <code>EF = ES + D</code><br><code>LF = min(LS kế nhiệm)</code> · <code>LS = LF - D</code> · <code>Slack = LS - ES = LF - EF</code>",
      note: "<b>Đường găng</b> là đường dài nhất trong mạng công việc (Slack = 0). Mọi sự chậm trễ trên đường găng đều làm chậm toàn dự án."
    },
    {
      name: "PERT (Ước lượng 3 điểm)",
      expr: "<code>E = (O + 4M + P) / 6</code> &nbsp;|&nbsp; <code>SD = (P - O) / 6</code> &nbsp;|&nbsp; <code>Var = SD²</code>",
      note: "<code>O</code>: lạc quan nhất · <code>M</code>: khả dĩ nhất · <code>P</code>: bi quan nhất. Phương sai đường găng = tổng phương sai các công việc găng."
    },
    {
      name: "Mức độ rủi ro &amp; COCOMO cơ bản",
      expr: "<code>RE = P × I</code> &nbsp;|&nbsp; <code>E = a × (KLOC)^b</code> (người-tháng) &nbsp;|&nbsp; <code>T = c × E^d</code> (tháng)",
      note: "RE (Risk Exposure) = Xác suất × Tác động. COCOMO Organic: a=2.4, b=1.05 · Semi-detached: a=3.0, b=1.12 · Embedded: a=3.6, b=1.20."
    }
  ],
  5: [
    {
      name: "5 hoạt động cốt lõi của SCM",
      expr: "Nhận dạng <b>SCI</b> → Kiểm soát phiên bản → Kiểm soát thay đổi → Kiểm toán cấu hình → Báo cáo trạng thái",
      note: "<b>Baseline</b> là mốc phiên bản đã được phê duyệt chính thức; chỉ được sửa đổi thông qua quy trình Change Control."
    },
    {
      name: "Version Control vs Change Control",
      expr: "<b>Version Control</b>: lưu lịch sử, nhánh, khôi phục · <b>Change Control</b>: đánh giá tác động, CCB phê duyệt",
      note: "Check-out (lấy mã về làm) → Sửa → Check-in/Commit (ghi nhận thay đổi có kiểm soát). Đổi tên nhánh/merge giúp phát triển song song."
    },
    {
      name: "Quy trình Git cơ bản",
      expr: "<code>Working Dir → (git add) → Staging Area → (git commit) → Local Repo → (git push) → Remote</code>",
      note: "Nhánh &amp; hợp nhất: <code>git branch</code>, <code>git checkout / switch</code>, <code>git merge</code>, <code>git pull</code> (= fetch + merge)."
    },
    {
      name: "Git Flow",
      expr: "Nhánh chính: <code>main</code> (phát hành) &amp; <code>develop</code> (tích hợp) · Phụ: <code>feature/*</code>, <code>release/*</code>, <code>hotfix/*</code>",
      note: "<code>hotfix/*</code> tách trực tiếp từ <code>main</code> để vá lỗi khẩn cấp trên production rồi merge về cả <code>main</code> và <code>develop</code>."
    },
    {
      name: "Semantic Versioning (SemVer)",
      expr: "<code>MAJOR.MINOR.PATCH</code> (vd: <code>2.4.1</code>) · hoặc <code>major.minor.build.revision</code>",
      note: "<b>MAJOR</b>: phá vỡ tương thích · <b>MINOR</b>: thêm tính năng tương thích ngược · <b>PATCH</b>: sửa lỗi tương thích ngược."
    }
  ],
  6: [
    {
      name: "Yêu cầu chức năng (FR) vs Phi chức năng (NFR)",
      expr: "<b>FR</b>: Hệ thống LÀM GÌ (đăng nhập, thanh toán) · <b>NFR</b>: LÀM TỐT RA SAO (hiệu năng, bảo mật, khả dụng)",
      note: "NFR thường có ràng buộc đo lường được (vd: phản hồi &lt; 2s với 1000 user đồng thời, uptime 99.9%)."
    },
    {
      name: "4 bước Kỹ nghệ yêu cầu",
      expr: "<b>Khảo sát</b> (Elicitation) → <b>Phân tích</b> (Analysis) → <b>Đặc tả</b> (Specification / SRS) → <b>Kiểm chứng</b> (Validation)",
      note: "Tiêu chí SRS tốt (IEEE 830): đúng đắn, rõ ràng không mơ hồ, đầy đủ, nhất quán, kiểm chứng được, truy vết được."
    },
    {
      name: "Ma trận truy vết (Traceability Matrix)",
      expr: "Ánh xạ 2 chiều: <code>Mục tiêu ↔ Yêu cầu ↔ Thiết kế ↔ Mã nguồn ↔ Ca kiểm thử</code>",
      note: "Giúp phân tích tác động khi thay đổi yêu cầu (forward/backward traceability) và chứng minh độ phủ kiểm thử."
    },
    {
      name: "Quan hệ trong UML 2.0 Use Case",
      expr: "<code>&lt;&lt;include&gt;&gt;</code>: Base ⇢ Included (bắt buộc) · <code>&lt;&lt;extend&gt;&gt;</code>: Extension ⇢ Base (tùy chọn)<br><code>Generalization</code>: Con ─▷ Cha (kế thừa)",
      note: "Mũi tên nét đứt <code>&lt;&lt;include&gt;&gt;</code> trỏ TỚI UC bị gọi; <code>&lt;&lt;extend&gt;&gt;</code> trỏ NGƯỢC VỀ Base UC."
    },
    {
      name: "Activity Diagram (Biểu đồ hoạt động)",
      expr: "<b>Decision / Merge</b>: hình thoi (rẽ nhánh có điều kiện) · <b>Fork / Join</b>: thanh đậm (chạy song song &amp; đồng bộ)",
      note: "Fork tách 1 luồng thành nhiều luồng đồng thời; Join đợi tất cả các luồng song song hoàn tất mới đi tiếp."
    }
  ],
  7: [
    {
      name: "4 phong cách kiến trúc phần mềm",
      expr: "<b>Pipe &amp; Filter</b> · <b>Layered</b> (phân tầng) · <b>Repository / Data-centered</b> · <b>Call &amp; Return</b>",
      note: "Pipe &amp; Filter: xử lý luồng (trình biên dịch). Layered: dễ thay tầng (3-tier, MVC). Repository: dữ liệu dùng chung ở trung tâm."
    },
    {
      name: "Cohesion · Coupling · Separation of Concerns",
      expr: "Mục tiêu thiết kế tốt: <b>Cohesion CAO</b> (gắn kết nội bộ chặt) + <b>Coupling THẤP</b> (phụ thuộc ngoài lỏng)",
      note: "Separation of Concerns (tách biệt mối quan tâm) giảm độ phức tạp, tăng khả năng tái sử dụng, bảo trì và kiểm thử độc lập."
    },
    {
      name: "6 quan hệ trong UML Class Diagram",
      expr: "<b>Dependency</b> (⇢) · <b>Association</b> (─) · <b>Aggregation</b> (◇─) · <b>Composition</b> (◆─) · <b>Generalization</b> (─▷) · <b>Realization</b> (⇢▷)",
      note: "Aggregation (phần tồn tại độc lập với tổng thể) yếu hơn Composition (hủy tổng thể thì hủy luôn thành phần)."
    },
    {
      name: "Sequence vs Communication Diagram",
      expr: "<b>Sequence</b>: nhấn mạnh <b>thứ tự thời gian</b> (lifeline dọc) · <b>Communication</b>: nhấn mạnh <b>cấu trúc liên kết</b> (đánh số 1, 1.1)",
      note: "Cả hai đều là biểu đồ tương tác (Interaction Diagram) trong UML 2.0 và tương đương về mặt ngữ nghĩa thông điệp."
    },
    {
      name: "Nguyên tắc thiết kế UI &amp; Prototype",
      expr: "<b>Consistency</b> · <b>Affordance</b> · <b>Feedback</b> · <b>Recoverability</b> · <b>Least Surprise</b>",
      note: "<b>Low-fidelity</b>: phác thảo giấy/wireframe (nhanh, rẻ, kiểm tra luồng). <b>High-fidelity</b>: tương tác sát sản phẩm thật (Figma)."
    }
  ],
  8: [
    {
      name: "Phong cách lập trình (Programming Style)",
      expr: "Tên rõ nghĩa · Thụt lề thống nhất · Hàm ngắn gọn đơn nhiệm · Chú thích giải thích <b>tại sao</b>",
      note: "Code được đọc nhiều hơn viết; phong cách tốt giúp giảm chi phí bảo trì, dễ review và ít bug tiềm ẩn."
    },
    {
      name: "Refactoring (Tái cấu trúc mã nguồn)",
      expr: "Cải thiện cấu trúc <b>bên trong</b> mà <b>KHÔNG làm thay đổi hành vi bên ngoài</b>",
      note: "Khắc phục code smells (mã trùng lặp, phương thức dài, lớp lười). Cần bộ kiểm thử tự động để bảo đảm không sinh lỗi mới."
    },
    {
      name: "3 hình thức rà soát mã (Review)",
      expr: "<b>Inspection</b> (chính quy, có vai trò &amp; checklist) · <b>Walkthrough</b> (tác giả dẫn dắt) · <b>Pair / PR Review</b>",
      note: "Inspection nghiêm ngặt nhất (Moderator, Author, Reader, Recorder); phát hiện lỗi sớm rẻ hơn nhiều so với chờ kiểm thử."
    },
    {
      name: "CI/CD &amp; ROI",
      expr: "<b>CI</b> (Tích hợp liên tục: build + test tự động) → <b>CD</b> (Phân phối / Triển khai liên tục)<br><code>ROI = (Lợi ích - Chi phí) / Chi phí × 100%</code>",
      note: "CI/CD giảm rủi ro tích hợp muộn (integration hell) và rút ngắn thời gian phản hồi từ commit đến bản phát hành."
    },
    {
      name: "5 nguyên lý SOLID cơ bản",
      expr: "<b>S</b>ingle Resp · <b>O</b>pen/Closed · <b>L</b>iskov Sub · <b>I</b>nterface Seg · <b>D</b>ependency Inversion",
      note: "DIP: phụ thuộc vào abstraction (interface), không phụ thuộc trực tiếp vào lớp cài đặt cụ thể."
    }
  ],
  9: [
    {
      name: "V&amp;V: Verification vs Validation",
      expr: "<b>Verification</b>: Xây dựng sản phẩm <b>đúng cách</b>? · <b>Validation</b>: Xây dựng <b>đúng sản phẩm</b>?",
      note: "Verification đối chiếu theo đặc tả/thiết kế (tĩnh: review/inspection + động). Validation đối chiếu với nhu cầu thực tế khách hàng."
    },
    {
      name: "Các mức kiểm thử &amp; Regression",
      expr: "<code>Unit → Integration → System → Acceptance (UAT)</code> &nbsp;|&nbsp; <b>Regression Test</b> (kiểm thử hồi quy)",
      note: "Regression chạy lại bộ test sau mỗi lần sửa lỗi/thêm tính năng để đảm bảo thay đổi mới không làm hỏng chức năng cũ."
    },
    {
      name: "Kiểm thử hộp đen (Black-box)",
      expr: "<b>EP</b> (phân lớp tương đương) · <b>BVA</b> (giá trị biên) · <b>Decision Table</b> · <b>State Transition</b> · <b>Cause-Effect</b>",
      note: "Chỉ dựa vào đặc tả đầu vào–đầu ra, không xem mã nguồn. BVA kiểm tra tại <code>min-1, min, min+1, max-1, max, max+1</code>."
    },
    {
      name: "Kiểm thử hộp trắng &amp; Độ phức tạp Cyclomatic",
      expr: "<code>V(G) = E - N + 2P</code> &nbsp;|&nbsp; <code>V(G) = D + 1</code> &nbsp;|&nbsp; <code>V(G) = số miền phẳng (R)</code>",
      note: "<code>E</code>: số cạnh · <code>N</code>: số đỉnh · <code>P</code>: thành phần liên thông (thường P=1) · <code>D</code>: số nút quyết định (if/while/for). <code>V(G)</code> = số đường cơ bản tối đa."
    },
    {
      name: "Phủ mã &amp; Gray-box + 4 loại bảo trì",
      expr: "Phủ mã: <code>Statement ⊆ Branch ⊆ Path Coverage</code> · <b>Gray-box</b>: kết hợp kiến thức nội bộ &amp; kiểm thử ngoài",
      note: "4 loại bảo trì (SQA Ch.9): <b>Sửa lỗi</b> (Corrective) · <b>Thích hợp</b> (Adaptive) · <b>Cải tiến</b> (Perfective) · <b>Phòng ngừa</b> (Preventive)."
    }
  ]
};
