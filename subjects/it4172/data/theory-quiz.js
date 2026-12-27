window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

window.STUDY_HUB_IT4172_DATA.theoryQuiz = [
  // ---------- Chương 1 (6 câu) ----------
  {
    id: "it4172_tq01_001", chapter: 1, topic: "Định lý lấy mẫu Nyquist", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "mc",
    q: "Điều kiện để lấy mẫu tín hiệu tương tự băng hạn tần số cực đại $F_{\\max}$ mà <b>không xảy ra hiện tượng chồng phổ</b> là gì?",
    svg: null,
    opts: [
      "Tần số lấy mẫu $F_s$ nhỏ hơn $F_{\\max}$",
      "Tần số lấy mẫu $F_s$ lớn hơn hoặc bằng $2F_{\\max}$",
      "Chu kỳ lấy mẫu $T_s$ lớn hơn $1/F_{\\max}$",
      "Tần số chuẩn hóa $f$ nằm ngoài đoạn $[-1/2, 1/2]$"
    ],
    ans: 1,
    hint: "Tần số Nyquist là ngưỡng tối thiểu để hai phổ lặp lại không đè lên nhau.",
    exp: "Theo định lý lấy mẫu Nyquist, để tránh chồng phổ cần <b>tần số lấy mẫu $F_s$ lớn hơn hoặc bằng $2F_{\\max}$</b>, tương đương $T_s \\le 1/(2F_{\\max})$ và $-1/2 \\le f \\le 1/2$."
  },
  {
    id: "it4172_tq01_002", chapter: 1, topic: "Tín hiệu năng lượng và công suất", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "mc",
    q: "Phát biểu nào sau đây đúng khi phân loại tín hiệu bước nhảy đơn vị $u(n)$?",
    svg: null,
    opts: [
      "Là tín hiệu năng lượng vì $E$ hữu hạn",
      "Vừa là tín hiệu năng lượng vừa là tín hiệu công suất",
      "Là tín hiệu công suất với công suất trung bình bằng $1/2$",
      "Không phải tín hiệu năng lượng và cũng không phải tín hiệu công suất"
    ],
    ans: 2,
    hint: "Tính giới hạn $\\frac{1}{2N+1}\\sum_{n=0}^{N} 1$ khi $N \\to \\infty$.",
    exp: "Với $u(n)$, năng lượng $E = \\sum_{n=0}^{\\infty} 1 = \\infty$ nhưng công suất $P = \\lim_{N\\to\\infty} \\frac{N+1}{2N+1} = \\frac{1}{2}$, nên $u(n)$ <b>là tín hiệu công suất với công suất trung bình bằng $1/2$</b>."
  },
  {
    id: "it4172_tq01_003", chapter: 1, topic: "Lượng tử hóa và SQNR", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "mc",
    q: "Khi tăng thêm $1$ bit lượng tử hóa cho bộ chuyển đổi ADC đều với tín hiệu sin đủ thang, tỷ số SQNR thay đổi như thế nào?",
    svg: null,
    opts: [
      "Tăng xấp xỉ $6\\,\\text{dB}$",
      "Tăng xấp xỉ $3\\,\\text{dB}$",
      "Giảm xấp xỉ $6\\,\\text{dB}$",
      "Không thay đổi vì chỉ phụ thuộc tần số lấy mẫu"
    ],
    ans: 0,
    hint: "Nhìn hệ số trước biến $b$ trong công thức $\\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$.",
    exp: "Vì $\\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$, mỗi bit tăng thêm giúp SQNR <b>tăng xấp xỉ $6\\,\\text{dB}$</b>."
  },
  {
    id: "it4172_tq01_004", chapter: 1, topic: "Tính tuyến tính và bất biến", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các nhận định <b>ĐÚNG</b> về hệ thống rời rạc $y(n) = nx(n)$:",
    svg: null,
    opts: [
      "Hệ thống thỏa mãn tính tuyến tính",
      "Hệ thống bất biến theo thời gian",
      "Hệ thống không bất biến theo thời gian",
      "Hệ thống không nhân quả"
    ],
    ans: [0, 2],
    hint: "So sánh đáp ứng khi đưa $x(n - k)$ vào với biểu thức $y(n - k)$.",
    exp: "Hệ $y(n) = nx(n)$ <b>thỏa mãn tính tuyến tính</b> vì $n[ax_1(n) + bx_2(n)] = ay_1(n) + by_2(n)$, nhưng <b>không bất biến theo thời gian</b> vì $nx(n - k) \\ne (n - k)x(n - k)$. Hệ này chỉ dùng mẫu hiện tại $x(n)$ nên vẫn nhân quả."
  },
  {
    id: "it4172_tq01_005", chapter: 1, topic: "Nhân quả và ổn định BIBO", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về hệ thống LTI rời rạc:",
    svg: null,
    opts: [
      "Hệ nhân quả khi và chỉ khi $h(n) = 0$ với mọi $n < 0$",
      "Hệ ổn định BIBO khi và chỉ khi tổng $\\sum_{n=-\\infty}^{\\infty} |h(n)|$ hữu hạn",
      "Mọi hệ FIR có chiều dài hữu hạn đều ổn định BIBO",
      "Hệ có đáp ứng xung $h(n) = u(n)$ ổn định BIBO"
    ],
    ans: [0, 1, 2],
    hint: "Tổng trị tuyệt đối của $u(n)$ tiến tới vô cùng.",
    exp: "Hệ LTI <b>nhân quả khi $h(n) = 0$ với mọi $n < 0$</b>, <b>ổn định BIBO khi tổng $\\sum |h(n)|$ hữu hạn</b>, do đó <b>mọi hệ FIR đều ổn định BIBO</b>. Ngược lại, $h(n) = u(n)$ có tổng vô hạn nên không ổn định."
  },
  {
    id: "it4172_tq01_006", chapter: 1, topic: "Cấu trúc thực hiện IIR", source: "Ôn tập khái niệm Ch.1 · Lecture Notes IT4172", type: "mc",
    q: "Một hệ thống IIR bậc $N = 2, M = 3$ được biểu diễn ở dạng trực tiếp II chuẩn tắc cần tối thiểu bao nhiêu khối trễ $D$?",
    svg: null,
    opts: [
      "$2$ khối trễ",
      "$5$ khối trễ",
      "$6$ khối trễ",
      "$3$ khối trễ"
    ],
    ans: 3,
    hint: "Dạng trực tiếp II dùng chung đường trễ giữa nhánh truy hồi và nhánh không truy hồi.",
    exp: "Dạng trực tiếp I cần $M + N = 5$ khối trễ, còn dạng trực tiếp II dùng chung đường trễ nên cần $\\max(M, N) = \\max(3, 2) = 3$, tức <b>$3$ khối trễ</b>."
  },

  // ---------- Chương 2 (6 câu) ----------
  {
    id: "it4172_tq02_001", chapter: 2, topic: "Đặc điểm phổ CTFS CTFT DTFT DFT", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "mc",
    q: "Phổ của một tín hiệu <b>rời rạc và không tuần hoàn</b> khi áp dụng biến đổi DTFT có đặc điểm gì?",
    svg: null,
    opts: [
      "Liên tục và tuần hoàn với chu kỳ $2\\pi$",
      "Rời rạc và không tuần hoàn",
      "Liên tục và không tuần hoàn",
      "Rời rạc và tuần hoàn với chu kỳ $N$"
    ],
    ans: 0,
    hint: "Áp dụng quy luật: rời rạc ở miền này tương ứng tuần hoàn ở miền kia.",
    exp: "Vì tín hiệu rời rạc và không tuần hoàn, phổ DTFT $X(e^{j\\omega})$ là hàm <b>liên tục và tuần hoàn với chu kỳ $2\\pi$</b>."
  },
  {
    id: "it4172_tq02_002", chapter: 2, topic: "Xung chữ nhật và quy luật co giãn", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "mc",
    q: "Đối với dãy xung vuông liên tục tuần hoàn chu kỳ $T_p$, khi giữ nguyên $T_p$ và giảm độ rộng xung $\\tau$ đi một nửa thì phổ vạch $c_k$ thay đổi ra sao?",
    svg: null,
    opts: [
      "Khoảng cách giữa các vạch phổ tăng gấp đôi",
      "Khoảng cách vạch không đổi, đỉnh $c_0$ giảm một nửa và búp chính giãn gấp đôi",
      "Đỉnh $c_0$ tăng gấp đôi và búp chính thu hẹp một nửa",
      "Phổ vạch biến thành phổ liên tục"
    ],
    ans: 1,
    hint: "Khoảng cách vạch $F_0 = 1/T_p$; điểm qua không đầu tiên nằm tại $F = \\pm 1/\\tau$.",
    exp: "Do $T_p$ giữ nguyên nên $F_0 = 1/T_p$ không đổi; khi giảm $\\tau$ còn một nửa, <b>khoảng cách vạch không đổi, đỉnh $c_0$ giảm một nửa và búp chính giãn gấp đôi</b>."
  },
  {
    id: "it4172_tq02_003", chapter: 2, topic: "Điều kiện Dirichlet", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các điều kiện thuộc bộ $3$ điều kiện Dirichlet để tín hiệu liên tục tuần hoàn khai triển được thành chuỗi Fourier:",
    svg: null,
    opts: [
      "Khả tích tuyệt đối trong một chu kỳ",
      "Có hữu hạn điểm cực đại và cực tiểu trong một chu kỳ",
      "Có hữu hạn điểm gián đoạn trong một chu kỳ",
      "Tín hiệu phải là hàm chẵn trên toàn trục thời gian"
    ],
    ans: [0, 1, 2],
    hint: "Tín hiệu chẵn chỉ là trường hợp đặc biệt giúp hệ số $c_k$ nhận giá trị thực.",
    exp: "Ba điều kiện Dirichlet gồm: <b>khả tích tuyệt đối trong một chu kỳ</b>, <b>có hữu hạn điểm cực đại và cực tiểu trong một chu kỳ</b>, và <b>có hữu hạn điểm gián đoạn trong một chu kỳ</b>."
  },
  {
    id: "it4172_tq02_004", chapter: 2, topic: "DFT và Zero-padding", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "mc",
    q: "Việc bổ sung thêm các số $0$ vào cuối một dãy hữu hạn để tăng kích thước DFT từ $4$ điểm lên $8$ điểm có tác dụng gì?",
    svg: null,
    opts: [
      "Làm thay đổi hình dạng đường cong DTFT gốc của dãy",
      "Loại bỏ hoàn toàn năng lượng ở tần số cao",
      "Chỉ lấy mẫu dày hơn trên cùng một đường cong DTFT gốc",
      "Làm giảm số lượng phép tính FFT xuống còn tuyến tính"
    ],
    ans: 2,
    hint: "Giá trị các số $0$ đóng góp bằng $0$ vào tổng $\\sum x(n)e^{-j\\omega n}$.",
    exp: "Thêm các mẫu $0$ không đổi phổ DTFT liên tục; nó <b>chỉ lấy mẫu dày hơn trên cùng một đường cong DTFT gốc</b> tại $\\omega_k = 2\\pi k / N$."
  },
  {
    id: "it4172_tq02_005", chapter: 2, topic: "Thuật toán FFT cánh bướm", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "mc",
    q: "Lợi ích tính toán cốt lõi của thuật toán DIT-FFT radix-$2$ so với tính trực tiếp DFT $N$ điểm là gì?",
    svg: null,
    opts: [
      "Giảm độ phức tạp phép nhân phức từ $O(N^2)$ xuống $O(N\\log_2 N)$",
      "Giảm độ phức tạp từ $O(N^2)$ xuống $O(N)$",
      "Cho kết quả chính xác hơn so với định nghĩa DFT",
      "Hoạt động được với mọi giá trị nguyên dương $N$ mà không cần phân tách"
    ],
    ans: 0,
    hint: "Thuật toán chia đôi liên tục dãy chẵn/lẻ nên có $\\log_2 N$ tầng cánh bướm.",
    exp: "FFT tính ra kết quả toán học giống hệt DFT nhưng nhờ chia để trị nên <b>giảm độ phức tạp phép nhân phức từ $O(N^2)$ xuống $O(N\\log_2 N)$</b>."
  },
  {
    id: "it4172_tq02_006", chapter: 2, topic: "Tính chất trễ DTFT và đáp ứng pha", source: "Ôn tập khái niệm Ch.2 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về tính chất của DTFT và đáp ứng tần số hệ thực:",
    svg: null,
    opts: [
      "Trễ $n_0$ mẫu không làm đổi phổ biên độ và làm pha dịch thêm $-\\omega n_0$",
      "Công thức biến đổi ngược IDTFT dùng số mũ dương $e^{+j\\omega n}$",
      "Với hệ thực, đáp ứng biên độ $|H(\\omega)|$ là hàm chẵn và đáp ứng pha $\\theta(\\omega)$ là hàm lẻ",
      "Thành phần tín hiệu hằng số $C$ tương ứng tần số góc $\\omega = \\pi$"
    ],
    ans: [0, 1, 2],
    hint: "Tín hiệu hằng số $C = C\\cos(0\\cdot n)$ ứng với $\\omega = 0$.",
    exp: "Các phát biểu đúng là: <b>trễ $n_0$ mẫu dịch pha $-\\omega n_0$</b>, <b>IDTFT dùng số mũ dương $e^{+j\\omega n}$</b>, và với hệ thực <b>$|H(\\omega)|$ chẵn, $\\theta(\\omega)$ lẻ</b>. Hằng số DC luôn tương ứng $\\omega = 0$."
  },

  // ---------- Chương 3 (6 câu) ----------
  {
    id: "it4172_tq03_001", chapter: 3, topic: "Tính duy nhất và ROC", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "mc",
    q: "Vì sao khi biểu diễn biến đổi Z hai phía, ta bắt buộc phải nêu kèm miền hội tụ ROC?",
    svg: null,
    opts: [
      "Vì ROC cho biết số lượng điểm không của hệ thống",
      "Vì cùng một biểu thức $X(z)$ có thể ứng với các tín hiệu khác nhau tùy vào ROC",
      "Vì chỉ có tín hiệu hữu hạn mới tồn tại ROC",
      "Vì ROC luôn là một hình vuông trên mặt phẳng phức"
    ],
    ans: 1,
    hint: "So sánh $a^n u(n)$ và $-a^n u(-n - 1)$.",
    exp: "Cặp $a^n u(n)$ và $-a^n u(-n - 1)$ có cùng biểu thức $X(z) = \\frac{1}{1 - az^{-1}}$ nhưng khác ROC, do đó <b>cùng một biểu thức $X(z)$ có thể ứng với các tín hiệu khác nhau tùy vào ROC</b>."
  },
  {
    id: "it4172_tq03_002", chapter: 3, topic: "Điều kiện nhân quả và ổn định trên mặt phẳng Z", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "mc",
    q: "Một hệ thống LTI rời rạc vừa <b>nhân quả</b> vừa <b>ổn định BIBO</b> khi và chỉ khi:",
    svg: null,
    opts: [
      "Mọi điểm không nằm bên trong đường tròn đơn vị",
      "Có ít nhất một điểm cực nằm trên đường tròn đơn vị",
      "Mọi điểm cực nằm nghiêm ngặt bên trong đường tròn đơn vị",
      "Miền hội tụ ROC nằm bên trong vòng tròn bán kính nhỏ nhất"
    ],
    ans: 2,
    hint: "Nhân quả đòi hỏi ROC là vùng ngoài cực lớn nhất; ổn định đòi hỏi ROC chứa $|z| = 1$.",
    exp: "Để ROC vừa là vùng ngoài $|z| > |p_{\\max}|$ vừa chứa đường tròn đơn vị $|z| = 1$, cần <b>mọi điểm cực nằm nghiêm ngặt bên trong đường tròn đơn vị</b>."
  },
  {
    id: "it4172_tq03_003", chapter: 3, topic: "Tính chất cơ bản của ROC", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về miền hội tụ ROC của biến đổi Z:",
    svg: null,
    opts: [
      "ROC không chứa bất kỳ điểm cực nào của $X(z)$",
      "DTFT tồn tại khi ROC của $X(z)$ chứa đường tròn đơn vị $|z| = 1$",
      "Tín hiệu hai phía thường có ROC dạng hình vành khăn",
      "ROC của tín hiệu nhân quả nằm hoàn toàn bên trong đường tròn $|z| < |p_{\\min}|$"
    ],
    ans: [0, 1, 2],
    hint: "Tín hiệu nhân quả ứng với lũy thừa âm của $z$, hội tụ khi $|z|$ đủ lớn.",
    exp: "Ba tính chất đúng là <b>ROC không chứa điểm cực</b>, <b>DTFT tồn tại khi ROC chứa đường tròn đơn vị</b>, và <b>tín hiệu hai phía có ROC hình vành khăn</b>. Tín hiệu nhân quả có ROC nằm ngoài đường tròn $|z| > |p_{\\max}|$."
  },
  {
    id: "it4172_tq03_004", chapter: 3, topic: "Biến đổi Z ngược", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "mc",
    q: "Khi dùng phương pháp chia đa thức tìm biến đổi Z ngược của một tín hiệu có ROC là $|z| > R$, ta phải sắp xếp tử số và mẫu số như thế nào?",
    svg: null,
    opts: [
      "Theo lũy thừa giảm của $z$ để thu được dãy lũy thừa của $z^{-1}$",
      "Theo lũy thừa tăng của $z$ để thu được dãy lũy thừa dương của $z$",
      "Theo thứ tự ngẫu nhiên vì kết quả thương số không đổi",
      "Chỉ giữ lại các hệ số chẵn trước khi chia"
    ],
    ans: 0,
    hint: "ROC chứa $\\infty$ tương ứng dãy nhân quả $n \\ge 0$ gồm các số hạng $x(n)z^{-n}$.",
    exp: "Khi ROC là $|z| > R$, chuỗi hội tụ theo lũy thừa âm $z^{-n}$, vì vậy cần chia <b>theo lũy thừa giảm của $z$ để thu được dãy lũy thừa của $z^{-1}$</b>."
  },
  {
    id: "it4172_tq03_005", chapter: 3, topic: "Biến đổi Z một phía", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "mc",
    q: "Tính chất nào của biến đổi Z hai phía <b>KHÔNG</b> áp dụng nguyên vẹn cho biến đổi Z một phía?",
    svg: null,
    opts: [
      "Tính tuyến tính",
      "Tính chất dịch thời gian",
      "Phép nhân với hằng số",
      "Phân tích thành tổng các tín hiệu thành phần"
    ],
    ans: 1,
    hint: "Khi trễ $x(n - k)$, các mẫu ở $n < 0$ bị đẩy sang $n \\ge 0$.",
    exp: "Biến đổi Z một phía chỉ xét $n \\ge 0$ nên <b>tính chất dịch thời gian</b> phải cộng thêm các điều kiện đầu $x(-1), x(-2), \\dots$ chứ không chỉ nhân $z^{-k}$."
  },
  {
    id: "it4172_tq03_006", chapter: 3, topic: "Ghép nối hệ thống và thành phần đáp ứng", source: "Ôn tập khái niệm Ch.3 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về phân tích hệ thống trên miền Z:",
    svg: null,
    opts: [
      "Hai hệ nối tiếp có hàm truyền tổng bằng $H_1(z)H_2(z)$",
      "Hai hệ song song có hàm truyền tổng bằng $H_1(z) + H_2(z)$",
      "Đáp ứng trạng thái không là đáp ứng khi các điều kiện đầu bằng $0$",
      "Đáp ứng đầu vào không là đáp ứng khi cả đầu vào và điều kiện đầu cùng bằng $0$"
    ],
    ans: [0, 1, 2],
    hint: "Đáp ứng đầu vào không chỉ do điều kiện đầu khác $0$ sinh ra.",
    exp: "Trên miền Z, <b>nối tiếp có hàm truyền $H_1(z)H_2(z)$</b>, <b>song song có hàm truyền $H_1(z) + H_2(z)$</b>, và <b>đáp ứng trạng thái không là đáp ứng khi các điều kiện đầu bằng $0$</b>."
  },

  // ---------- Chương 4 (6 câu) ----------
  {
    id: "it4172_tq04_001", chapter: 4, topic: "So sánh FIR và IIR", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các ưu điểm nổi bật của bộ lọc số FIR so với bộ lọc số IIR có cùng chỉ tiêu biên độ:",
    svg: null,
    opts: [
      "Luôn nhân quả và luôn ổn định BIBO",
      "Có thể thiết kế đạt đặc tuyến pha tuyến tính chính xác",
      "Nhiễu tính toán do lượng tử hóa hệ số thường khá nhỏ",
      "Luôn có bậc lọc thấp hơn nhiều so với bộ lọc IIR"
    ],
    ans: [0, 1, 2],
    hint: "Nhược điểm chính của FIR là bậc lọc cao hơn IIR.",
    exp: "FIR <b>luôn nhân quả và ổn định BIBO</b>, <b>đạt được pha tuyến tính chính xác</b>, và <b>nhiễu tính toán thường khá nhỏ</b>. Nhược điểm của FIR là bậc lọc cao hơn IIR."
  },
  {
    id: "it4172_tq04_002", chapter: 4, topic: "Bộ lọc số lý tưởng", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "mc",
    q: "Tại sao các bộ lọc số lý tưởng như thông thấp hay thông cao lý tưởng <b>không thể thực hiện về mặt vật lý</b>?",
    svg: null,
    opts: [
      "Vì đáp ứng xung có giá trị bằng $0$ tại mọi mẫu $n$ chẵn",
      "Vì đáp ứng xung kéo dài vô hạn về cả phía $n < 0$ nên không nhân quả",
      "Vì đáp ứng biên độ luôn lớn hơn $1$ trong dải thông",
      "Vì chúng không có tần số cắt xác định"
    ],
    ans: 1,
    hint: "Hệ thực hiện được trong thời gian thực đòi hỏi $h(n) = 0$ với $n < 0$.",
    exp: "Đáp ứng xung dạng $\\mathrm{sinc}$ của bộ lọc lý tưởng <b>kéo dài vô hạn về cả phía $n < 0$ nên không nhân quả</b> và có bước nhảy thẳng đứng ở tần số cắt."
  },
  {
    id: "it4172_tq04_003", chapter: 4, topic: "4 loại bộ lọc FIR pha tuyến tính", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "mc",
    q: "Loại bộ lọc FIR pha tuyến tính nào phù hợp để tổng hợp <b>cả bốn</b> kiểu bộ lọc gồm thông thấp, thông cao, thông dải và chắn dải?",
    svg: null,
    opts: [
      "Loại 2 với $h(n)$ đối xứng và $N$ chẵn",
      "Loại 3 với $h(n)$ phản đối xứng và $N$ lẻ",
      "Loại 1 với $h(n)$ đối xứng và $N$ lẻ",
      "Loại 4 với $h(n)$ phản đối xứng và $N$ chẵn"
    ],
    ans: 2,
    hint: "Ba loại còn lại đều bị ép buộc có điểm không tại $\\omega = 0$ hoặc $\\omega = \\pi$.",
    exp: "Chỉ có bộ lọc FIR <b>Loại 1 với $h(n)$ đối xứng và $N$ lẻ</b> là không có điểm không bắt buộc tại $\\omega = 0$ hay $\\omega = \\pi$, nên tổng hợp được mọi kiểu lọc."
  },
  {
    id: "it4172_tq04_004", chapter: 4, topic: "Điểm không bắt buộc của FIR", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "mc",
    q: "Vì sao bộ lọc FIR pha tuyến tính Loại 2 <b>không thích hợp</b> để thiết kế bộ lọc thông cao và chắn dải?",
    svg: null,
    opts: [
      "Vì đáp ứng tần số luôn triệt tiêu tại $\\omega = \\pi$",
      "Vì đáp ứng tần số luôn triệt tiêu tại $\\omega = 0$",
      "Vì trễ nhóm không phải là hằng số",
      "Vì mẫu chính giữa $h((N-1)/2)$ luôn bằng $0$"
    ],
    ans: 0,
    hint: "Kiểm tra giá trị $\\cos(\\pi(\\alpha - n))$ khi $\\alpha = (N-1)/2$ là số bán nguyên.",
    exp: "Với $N$ chẵn và $h(n)$ đối xứng, các góc $\\pi(\\alpha - n)$ là bội bán nguyên của $\\pi$ nên <b>đáp ứng tần số luôn triệt tiêu tại $\\omega = \\pi$</b>, không cho tần số cao đi qua."
  },
  {
    id: "it4172_tq04_005", chapter: 4, topic: "Thiết kế FIR bằng phương pháp cửa sổ", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các nhận xét <b>ĐÚNG</b> về bảng thông số các hàm cửa sổ thiết kế bộ lọc FIR:",
    svg: null,
    opts: [
      "Cửa sổ chữ nhật có bề rộng búp chính nhỏ nhất nhưng mức búp phụ $\\lambda_R$ kém nhất",
      "Cửa sổ Blackman có $\\lambda_R$ nhỏ nhất nhưng bề rộng búp chính lớn nhất",
      "Cửa sổ Hamming thường dùng phổ biến vì cân bằng tốt giữa búp chính và suy giảm dải chắn",
      "Tăng chiều dài cửa sổ chữ nhật $M$ giúp cải thiện đáng kể độ suy giảm dải chắn $A_s$"
    ],
    ans: [0, 1, 2],
    hint: "Với cửa sổ chữ nhật, độ suy giảm dải chắn luôn xấp xỉ $21\\,\\text{dB}$ độc lập với $M$.",
    exp: "Các nhận định đúng là <b>cửa sổ chữ nhật có búp chính nhỏ nhất nhưng $\\lambda_R$ kém nhất</b>, <b>Blackman có $\\lambda_R$ nhỏ nhất nhưng búp chính lớn nhất</b>, và <b>Hamming cân bằng tốt</b>. Tăng $M$ chỉ thu hẹp dải quá độ, không tăng $A_s$."
  },
  {
    id: "it4172_tq04_006", chapter: 4, topic: "Bất biến xung và lọc tương tự", source: "Ôn tập khái niệm Ch.4 · Lecture Notes IT4172", type: "mc",
    q: "Đặc điểm đặc trưng của bộ lọc tương tự <b>Chebyshev loại I</b> là gì?",
    svg: null,
    opts: [
      "Giảm đơn điệu ở cả dải thông và dải chắn",
      "Giảm đơn điệu ở dải thông và gợn sóng ở dải chắn",
      "Gợn sóng ở dải thông và tăng đơn điệu ở dải chắn",
      "Gợn sóng ở dải thông và giảm đơn điệu ở dải chắn"
    ],
    ans: 3,
    hint: "Butterworth phẳng đơn điệu cả hai dải; Chebyshev loại II gợn ở dải chắn.",
    exp: "Bộ lọc Chebyshev loại I có đặc tuyến <b>gợn sóng ở dải thông và giảm đơn điệu ở dải chắn</b>, giúp dải quá độ dốc hơn Butterworth cùng bậc."
  },

  // ---------- Chương 5 (6 câu) ----------
  {
    id: "it4172_tq05_001", chapter: 5, topic: "Vai trò của tiền tố lặp CP", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "mc",
    q: "Trong hệ thống MIMO-OFDM, việc chèn tiền tố lặp CP có độ dài $N_G$ vào đầu mỗi ký hiệu OFDM sau khối IFFT nhằm mục đích chính gì?",
    svg: null,
    opts: [
      "Tăng gấp đôi tốc độ truyền bit trên cùng băng thông",
      "Tránh nhiễu liên ký hiệu do kênh fading đa đường",
      "Thay thế hoàn toàn bước điều chế QAM ở máy phát",
      "Giảm kích thước khối FFT tại máy thu"
    ],
    ans: 1,
    hint: "Đọc mục 5.1.1 phần sau công thức (5.5).",
    exp: "Tiền tố lặp CP sao chép $N_G$ mẫu cuối gắn lên đầu ký hiệu nhằm <b>tránh nhiễu liên ký hiệu do kênh fading đa đường</b> và bảo toàn tính trực giao giữa các sóng mang con."
  },
  {
    id: "it4172_tq05_002", chapter: 5, topic: "Cặp khối IFFT và FFT", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "mc",
    q: "Trong mô hình MIMO-OFDM ở Chương 5, hai khối IFFT và FFT lần lượt thực hiện phép chuyển đổi miền nào?",
    svg: null,
    opts: [
      "IFFT chuyển tần số sang thời gian ở máy phát; FFT chuyển thời gian sang tần số ở máy thu",
      "IFFT chuyển thời gian sang tần số ở máy phát; FFT chuyển tần số sang thời gian ở máy thu",
      "Cả hai khối đều nằm ở máy thu để lọc nhiễu trắng",
      "Cả hai khối đều chuyển từ tín hiệu tương tự sang tín hiệu số"
    ],
    ans: 0,
    hint: "Tín hiệu dữ liệu QAM và pilot ban đầu được gán vào các sóng mang con trong miền tần số.",
    exp: "Ở phía phát, <b>IFFT chuyển tần số sang thời gian</b> trước khi phát qua kênh; ở phía thu, <b>FFT chuyển thời gian sang tần số</b> để tách các sóng mang con thành tích Hadamard."
  },
  {
    id: "it4172_tq05_003", chapter: 5, topic: "Ước lượng kênh LS và LMMSE", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> khi so sánh hai bộ ước lượng kênh LS và LMMSE:",
    svg: null,
    opts: [
      "Phương pháp LS đơn giản nhưng bỏ qua thông tin nhiễu và thống kê kênh",
      "Phương pháp LMMSE khai thác ma trận tự tương quan kênh và phương sai nhiễu",
      "LMMSE có độ phức tạp tính toán cao hơn LS",
      "LS luôn đạt sai số MSE thấp hơn LMMSE ở mọi mức SNR"
    ],
    ans: [0, 1, 2],
    hint: "LMMSE được đưa ra để khắc phục sai số cao của LS.",
    exp: "Đúng là <b>LS đơn giản nhưng bỏ qua nhiễu và thống kê kênh</b>, <b>LMMSE khai thác ma trận tự tương quan và phương sai nhiễu</b>, và <b>LMMSE có độ phức tạp cao hơn LS</b>. Trong mô phỏng, LS luôn cho MSE kém nhất."
  },
  {
    id: "it4172_tq05_004", chapter: 5, topic: "Cấu trúc đầu vào ra của DNN", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "mc",
    q: "Vì sao hai mô hình DNN-1 và DNN-2 trong Chương 5 đều có $8$ nút ở lớp đầu vào và $8$ nút ở lớp đầu ra?",
    svg: null,
    opts: [
      "Vì kích thước FFT bằng $8$",
      "Vì mỗi ký hiệu QAM được mã hóa bằng $8$ bit",
      "Vì hệ MIMO $2 \\times 2$ có $4$ kênh phức, mỗi kênh tách thành phần thực và phần ảo",
      "Vì mỗi ký tự OFDM luôn chứa đúng $8$ ký hiệu pilot"
    ],
    ans: 2,
    hint: "Xem công thức (5.18)–(5.20) và đoạn giải thích Bảng 5.1.",
    exp: "Do mạng nơ-ron xử lý số thực và <b>hệ MIMO $2 \\times 2$ có $4$ kênh phức, mỗi kênh tách thành phần thực và phần ảo</b>, nên số nút đầu vào và đầu ra bằng $4 \\times 2 = 8$."
  },
  {
    id: "it4172_tq05_005", chapter: 5, topic: "Đánh giá kết quả mô phỏng MSE", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "mc",
    q: "Kết quả mô phỏng MSE ở Chương 5 cho thấy nhận định nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "DNN luôn có MSE tốt hơn LMMSE ngay cả khi SNR lớn hơn $13\\,\\text{dB}$",
      "DNN đạt MSE tốt nhất ở SNR thấp và trung bình, còn trên $13\\,\\text{dB}$ thì kém hơn LMMSE",
      "Tăng số nơ-ron ẩn từ $16$ lên $32$ giúp MSE giảm mạnh gấp $10$ lần",
      "Kịch bản Doppler $200\\,\\text{Hz}$ luôn có MSE thấp hơn kịch bản $36\\,\\text{Hz}$"
    ],
    ans: 1,
    hint: "Xem phân tích Hình 5.5 và Hình 5.6 ở mục 5.3.",
    exp: "Kết quả mô phỏng chỉ ra rằng <b>DNN đạt MSE tốt nhất ở SNR thấp và trung bình, còn trên $13\\,\\text{dB}$ thì kém hơn LMMSE</b> do cấu trúc mạng và siêu tham số chưa được tối ưu ở vùng SNR cao."
  },
  {
    id: "it4172_tq05_006", chapter: 5, topic: "Đánh giá kết quả mô phỏng BER và Doppler", source: "Ôn tập khái niệm Ch.5 · Lecture Notes IT4172", type: "ms",
    q: "Chọn tất cả các giải thích <b>ĐÚNG</b> rút ra từ phần kết quả mô phỏng Chương 5:",
    svg: null,
    opts: [
      "Ở kịch bản tốc độ cao $f_D = 200\\,\\text{Hz}$, cần chèn pilot dày hơn theo miền thời gian với $D_t = 2$",
      "Sự chênh lệch BER giữa các phương pháp khá nhỏ do hàm mất mát tối ưu MSE thay vì BER",
      "Tại $f_D = 36\\,\\text{Hz}$, tăng SNR từ $5\\,\\text{dB}$ lên $10\\,\\text{dB}$ giúp cải thiện BER gấp $10$ lần",
      "Mạng có nhiều nơ-ron hơn luôn đảm bảo độ chính xác cao hơn rõ rệt"
    ],
    ans: [0, 1, 2],
    hint: "Giáo trình nhấn mạnh DNN-2 chỉ khác DNN-1 một chút.",
    exp: "Đúng gồm 3 ý: <b>khi $f_D = 200\\,\\text{Hz}$ cần chèn pilot dày hơn với $D_t = 2$</b>, <b>chênh lệch BER nhỏ do hàm mất mát tối ưu MSE</b>, và <b>tại $f_D = 36\\,\\text{Hz}$ tăng SNR từ $5$ lên $10\\,\\text{dB}$ cải thiện BER gấp $10$ lần</b>."
  }
];
