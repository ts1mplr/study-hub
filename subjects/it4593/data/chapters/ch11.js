window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[11] = [
  {
    id: "ch11_001",
    chapter: 11,
    topic: "Khái niệm điều chế m-PSK",
    source: "LectureNotes Mục 11.1 & 11.4",
    type: "mc",
    q: "Trong điều chế khóa dịch pha $m$-PSK, dữ liệu nhị phân được mã hóa vào đại lượng nào của sóng mang?",
    svg: null,
    opts: [
      "Biên độ của sóng mang.",
      "Góc pha của sóng mang (với $m$ giá trị pha đều trên $[0, 2\\pi)$).",
      "Tần số của sóng mang.",
      "Cả biên độ và tần số đều thay đổi ngẫu nhiên."
    ],
    ans: 1,
    hint: "Phase Shift Keying.",
    exp: "$m$-PSK giữ nguyên biên độ và tần số, biểu diễn mỗi ký hiệu $k = \\log_2 m$ bit bằng một trong $m$ giá trị góc pha $\\theta_i = \\frac{2\\pi i}{m}$ (hoặc lệch pha hằng $\\theta_0$)."
  },
  {
    id: "ch11_002",
    chapter: 11,
    topic: "Số chiều & cơ sở trực chuẩn m-PSK",
    source: "LectureNotes Tổng kết Ch.11",
    type: "mc",
    q: "Không gian tín hiệu của $m$-PSK (với $m \\ge 4$) có số chiều $D$ và hai hàm cơ sở trực giao là:",
    svg: null,
    opts: [
      "$D = 1$, chỉ dùng $p(t)\\cos(2\\pi f_0 t)$.",
      "$D = 2$, dùng cặp cầu phương $\\sqrt{2}\\,p(t)\\cos(2\\pi f_0 t)$ (I) và $\\sqrt{2}\\,p(t)\\sin(2\\pi f_0 t)$ (Q).",
      "$D = m$, mỗi pha là một chiều riêng.",
      "$D = \\log_2 m$."
    ],
    ans: 1,
    hint: "Công thức $\\cos(2\\pi f_0 t + \\theta_i) = \\cos\\theta_i\\cos(2\\pi f_0 t) - \\sin\\theta_i\\sin(2\\pi f_0 t)$.",
    exp: "Với $m \\ge 4$, mọi tín hiệu $m$-PSK đều nằm trên một đường tròn trong mặt phẳng 2 chiều $(I, Q)$ tạo bởi hai sóng mang trực giao $\\cos$ và $\\sin$."
  },
  {
    id: "ch11_003",
    chapter: 11,
    topic: "Băng thông & tốc độ bit 2-PSK",
    source: "LectureNotes Bài tập 11.1",
    type: "sa",
    q: "Cho một hệ thống truyền thông với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$), tập trung vào tần số sóng mang $f_0 = 2\\,\\text{GHz}$. Xác định tốc độ bit tối đa $R_b$ (đơn vị kbps) sử dụng điều chế <b>2-PSK</b> trong trường hợp bộ lọc thông thấp lý tưởng ($\\alpha = 0$)?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "kbps",
    disp: "4 kbps",
    hint: "Với điều chế thông dải $m$-PSK lý tưởng: $B = R_s = R_b / k \\Rightarrow R_b = kB$.",
    exp: "Với 2-PSK ($k = 1$) và bộ lọc lý tưởng: $R_b = kB = 1\\times 4 = 4\\,\\text{kbps}$."
  },
  {
    id: "ch11_004",
    chapter: 11,
    topic: "Băng thông & tốc độ bit 2-PSK (RRC)",
    source: "LectureNotes Bài tập 11.1",
    type: "sa",
    q: "Cho một hệ thống truyền thông với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$), tập trung vào tần số sóng mang $f_0 = 2\\,\\text{GHz}$. Xác định tốc độ bit tối đa $R_b$ (đơn vị kbps) sử dụng điều chế <b>2-PSK</b> trong trường hợp bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$?",
    svg: null,
    ans: 3.33,
    tol: 0.01,
    unit: "kbps",
    disp: "3.33 kbps",
    hint: "$B = (1 + \\alpha)R_s = (1 + \\alpha)R_b/k$.",
    exp: "$$R_b = \\frac{kB}{1 + \\alpha} = \\frac{1\\times 4}{1.2} \\approx 3.33\\,\\text{kbps}$$"
  },
  {
    id: "ch11_005",
    chapter: 11,
    topic: "Tốc độ bit 8-PSK (RRC)",
    source: "LectureNotes Bài tập 11.4",
    type: "sa",
    q: "Cho một hệ thống truyền thông với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$), sử dụng điều chế $m$-PSK với $m = 8$ (<b>8-PSK</b>, $k = 3$), tập trung vào tần số sóng mang $f_0 = 2\\,\\text{GHz}$. Xác định tốc độ bit tối đa $R_b$ (đơn vị kbps) trong trường hợp bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$?",
    svg: null,
    ans: 10,
    tol: 0.01,
    unit: "kbps",
    disp: "10 kbps",
    hint: "$R_b = \\dfrac{kB}{1 + \\alpha}$ với $k = \\log_2(8) = 3$.",
    exp: "$$R_b = \\frac{3\\times 4}{1 + 0.2} = \\frac{12}{1.2} = 10\\,\\text{kbps}$$"
  },
  {
    id: "ch11_006",
    chapter: 11,
    topic: "Tốc độ bit 16-PSK (RRC)",
    source: "LectureNotes Bài tập 11.4",
    type: "sa",
    q: "Cho một hệ thống truyền thông với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$), sử dụng điều chế $m$-PSK với $m = 16$ (<b>16-PSK</b>, $k = 4$), tập trung vào tần số sóng mang $f_0 = 2\\,\\text{GHz}$. Xác định tốc độ bit tối đa $R_b$ (đơn vị kbps) trong trường hợp bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$?",
    svg: null,
    ans: 13.33,
    tol: 0.01,
    unit: "kbps",
    disp: "13.33 kbps",
    hint: "$R_b = \\dfrac{4\\times 4}{1.2}$.",
    exp: "$$R_b = \\frac{4\\times 4}{1 + 0.2} = \\frac{16}{1.2} \\approx 13.33\\,\\text{kbps}$$"
  },
  {
    id: "ch11_007",
    chapter: 11,
    topic: "Năng lượng bit 2-PSK",
    source: "LectureNotes Bài tập 11.2",
    type: "mc",
    q: "Cho dạng sóng truyền của 2-PSK được định nghĩa bởi $$s(t) = \\sum_{n} a[n]\\,p(t - nT)\\cos(2\\pi f_0(t - nT)),$$ với $a[n] \\in \\{+A, -A\\}$, xung $p(t)$ giới hạn trong $[0, T]$ được chuẩn hóa có năng lượng bằng $1$ ($\\int_0^T p^2(t)\\,dt = 1$) và $f_0 T \\gg 1$. Năng lượng của một bit dữ liệu $E_b = \\int_0^T s^2(t)\\,dt$ và biên độ $A$ sao cho công suất trung bình bằng $E_b/T$ là:",
    svg: null,
    opts: [
      "$E_b = \\dfrac{A^2}{2} \\Rightarrow A = \\sqrt{2E_b}$",
      "$E_b = A^2 \\Rightarrow A = \\sqrt{E_b}$",
      "$E_b = 2A^2 \\Rightarrow A = \\sqrt{E_b/2}$",
      "$E_b = \\dfrac{A^2 T}{2}$"
    ],
    ans: 0,
    hint: "Dùng $\\cos^2(2\\pi f_0 t) = \\frac{1 + \\cos(4\\pi f_0 t)}{2}$; thành phần $\\cos(4\\pi f_0 t)$ tích phân gần $0$.",
    exp: "$$E_b = A^2\\int_0^T p^2(t)\\frac{1 + \\cos(4\\pi f_0 t)}{2}\\,dt \\approx \\frac{A^2}{2}\\int_0^T p^2(t)\\,dt = \\frac{A^2}{2} \\implies A = \\sqrt{2E_b}$$"
  },
  {
    id: "ch11_008",
    chapter: 11,
    topic: "Vùng Voronoi của 4-PSK",
    source: "LectureNotes Bài tập 11.3",
    type: "mc",
    q: "Cho tín hiệu 4-PSK với chùm tín hiệu rời rạc trong không gian tín hiệu ($A > 0$) như hình vẽ: $$\\mathcal{M} = \\{s_0 = (A, 0),\\; s_1 = (0, A),\\; s_2 = (-A, 0),\\; s_3 = (0, -A)\\}.$$ Vùng Voronoi $\\mathcal{V}(s_0)$ ứng với tín hiệu $s_0$ trong mặt phẳng tín hiệu là:",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.6, 1.6],
      yRange: [-1.6, 1.6],
      points: [
        { x: 1, y: 0, label: "s0 (A,0)" },
        { x: 0, y: 1, label: "s1 (0,A)" },
        { x: -1, y: 0, label: "s2 (-A,0)" },
        { x: 0, y: -1, label: "s3 (0,-A)" }
      ],
      boundaries: [[-1.5, -1.5, 1.5, 1.5], [-1.5, 1.5, 1.5, -1.5]],
      caption: "Chòm sao 4-PSK trên trục tọa độ và ranh giới Voronoi y = ±x"
    },
    opts: [
      "$\\{(x, y) \\in \\mathbb{R}^2 : x \\ge |y|\\}$",
      "$\\{(x, y) \\in \\mathbb{R}^2 : x \\ge 0,\\; y \\ge 0\\}$",
      "$\\{(x, y) \\in \\mathbb{R}^2 : y \\ge |x|\\}$",
      "$\\{(x, y) \\in \\mathbb{R}^2 : x \\le -|y|\\}$"
    ],
    ans: 0,
    hint: "Hai đường phân giác giữa $s_0$ với $s_1$ và $s_3$ là $y = x$ và $y = -x$.",
    exp: "Điểm $(x, y)$ gần $s_0(A,0)$ nhất khi nằm bên phải cả hai đường $y = x$ ($x \\ge y$) và $y = -x$ ($x \\ge -y$), tức $x \\ge |y|$."
  },
  {
    id: "ch11_009",
    chapter: 11,
    topic: "Điều chế cầu phương (I/Q)",
    source: "LectureNotes Mục 11.2",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về kiến trúc điều chế cầu phương (Quadrature I/Q Modulation) và ứng dụng cho 4-PSK:",
    svg: null,
    opts: [
      "Nhánh cùng pha (I) điều chế bằng $\\cos(2\\pi f_0 t)$ và nhánh vuông pha (Q) điều chế bằng $\\sin(2\\pi f_0 t)$.",
      "Hai sóng mang I và Q trực giao nhau nên hai luồng dữ liệu không gây nhiễu chéo lẫn nhau tại bộ giải điều chế đồng bộ lý tưởng.",
      "4-PSK có thể được xây dựng bằng cách ghép song song 2 bộ điều chế 2-PSK trên hai nhánh I và Q.",
      "Tín hiệu I và Q không thể tách lại được ở phía thu nếu dùng cùng tần số sóng mang $f_0$."
    ],
    ans: [0, 1, 2],
    hint: "Tính trực giao cho phép hai nhánh I/Q dùng chung cùng một tần số sóng mang $f_0$ mà không lẫn nhau.",
    exp: "Chính nhờ tính trực giao của $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ mà hai luồng bit độc lập truyền đồng thời trên cùng băng tần $f_0$ và tách riêng hoàn hảo ở phía thu (cơ sở của QPSK và $m$-QAM)."
  },
  {
    id: "ch11_010",
    chapter: 11,
    topic: "SER chính xác và BER của 4-PSK",
    source: "LectureNotes Mục 11.3",
    type: "mc",
    q: "Biểu thức xác suất lỗi ký hiệu (SER) <b>chính xác</b> của 4-PSK (QPSK) trên kênh AWGN là:",
    svg: null,
    opts: [
      "$P_e = 2Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right) - Q^2\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$",
      "$P_e = Q\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$",
      "$P_e = 4Q\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$",
      "$P_e = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "QPSK đúng khi CẢ HAI nhánh I và Q đều đúng: $P_c = (1 - p)^2$ với $p = Q(\\sqrt{2E_b/N_0})$.",
    exp: "Hai nhánh I và Q độc lập, mỗi nhánh sai với xác suất $p = Q(\\sqrt{2E_b/N_0})$. Do đó:<br>$$P_e = 1 - (1 - p)^2 = 2p - p^2 = 2Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) - Q^2\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$$"
  },
  {
    id: "ch11_011",
    chapter: 11,
    topic: "So sánh BER giữa 2-PSK và 4-PSK",
    source: "LectureNotes Mục 11.3 & Đề GK2",
    type: "mc",
    q: "Ở cùng tỷ số năng lượng bit trên nhiễu $E_b/N_0$, xác suất lỗi bit (BER) của <b>4-PSK mã Gray</b> so với <b>2-PSK</b> như thế nào?",
    svg: null,
    opts: ["Lớn hơn gấp đôi.", "Nhỏ hơn một nửa.", "Bằng nhau.", "Phụ thuộc vào tần số sóng mang $f_0$."],
    ans: 2,
    hint: "Vì QPSK là 2 nhánh BPSK độc lập (mỗi nhánh mang năng lượng $E_b$), xác suất lỗi từng bit giống hệt BPSK!",
    exp: "Nhờ mã Gray và tính trực giao I/Q, mỗi nhánh của 4-PSK hoạt động như một kênh 2-PSK độc lập với đúng $E_b/N_0$, do đó $P_{b,\\text{4-PSK}} = P_{b,\\text{2-PSK}} = Q(\\sqrt{2E_b/N_0}) = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$."
  },
  {
    id: "ch11_012",
    chapter: 11,
    topic: "Khoảng cách d_min của m-PSK",
    source: "LectureNotes Mục 11.4",
    type: "mc",
    q: "Trong chòm sao $m$-PSK ($m \\ge 4$) có năng lượng ký hiệu $E_s$ (bán kính vòng tròn $R = \\sqrt{E_s}$), công thức khoảng cách Euclid cực tiểu $d_{\\min}$ giữa hai điểm kề nhau là:",
    svg: null,
    opts: [
      "$d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\dfrac{\\pi}{m}\\right)$",
      "$d_{\\min} = 2\\sqrt{E_s}\\cos\\!\\left(\\dfrac{\\pi}{m}\\right)$",
      "$d_{\\min} = \\sqrt{E_s}\\sin\\!\\left(\\dfrac{2\\pi}{m}\\right)$",
      "$d_{\\min} = \\dfrac{2\\sqrt{E_s}}{m}$"
    ],
    ans: 0,
    hint: "Độ dài dây cung chắn góc tâm $\\theta = 2\\pi/m$ trên đường tròn bán kính $R$ là $2R\\sin(\\theta/2)$.",
    exp: "Hai điểm liền kề cách nhau góc pha $2\\pi/m$ trên đường tròn bán kính $\\sqrt{E_s}$, nên $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$."
  },
  {
    id: "ch11_013",
    chapter: 11,
    topic: "BER xấp xỉ của 8-PSK & 16-PSK",
    source: "LectureNotes Bài tập 11.6 & PT (11.87)",
    type: "sa",
    q: "Một hệ thống truyền dữ liệu sử dụng điều chế <b>16-PSK</b> (mã Gray) trên kênh AWGN với tỷ lệ $E_b/N_0 = 12\\,[\\text{dB}]$. Hãy tính xấp xỉ xác suất lỗi bit (BER) sử dụng biểu thức gần đúng trong chương? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 0.00704,
    tol: 0.02,
    unit: "",
    disp: "7.04e-3 (≈ 0.00704)",
    hint: "Đổi $E_b/N_0 = 12\\,\\text{dB} \\approx 15.849$, dùng biểu thức gần đúng (11.87) cho 16-PSK: $P_b \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{0.152\\cdot \\frac{E_b}{N_0}}\\right)$.",
    exp: "Đổi $E_b/N_0 = 12\\,\\text{dB} = 10^{1.2} \\approx 15.849$. Theo công thức gần đúng (11.87):<br>$$P_b \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{0.152\\cdot \\frac{E_b}{N_0}}\\right) = \\frac{1}{4}\\operatorname{erfc}(\\sqrt{0.152\\times 15.849}) \\approx \\frac{0.02816}{4} \\approx 7.04\\times 10^{-3}$$<br>So với 4-PSK ở cùng $12\\,\\text{dB}$ ($\\approx 9\\times 10^{-9}$), 16-PSK có BER cao hơn rất nhiều!"
  },
  {
    id: "ch11_014",
    chapter: 11,
    topic: "Ánh xạ Gray 8-PSK",
    source: "LectureNotes Bài tập 11.5",
    type: "mc",
    q: "Khi gán nhãn Gray vòng tròn 8-PSK theo chiều ngược kim đồng hồ bắt đầu từ pha $0$: <code>000 → 001 → 011 → 010 → 110 → ? → ? → 100</code>. Hai nhãn tiếp theo còn thiếu lần lượt là:",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.5, 1.5],
      yRange: [-1.5, 1.5],
      points: [
        { x: 1, y: 0, label: "000" },
        { x: 0.707, y: 0.707, label: "001" },
        { x: 0, y: 1, label: "011" },
        { x: -0.707, y: 0.707, label: "010" },
        { x: -1, y: 0, label: "110" },
        { x: -0.707, y: -0.707, label: "?" },
        { x: 0, y: -1, label: "?" },
        { x: 0.707, y: -0.707, label: "100" }
      ],
      caption: "Vòng tròn gán nhãn Gray 8-PSK (hai điểm góc dưới trái và dưới cần điền)"
    },
    opts: ["<code>111</code> và <code>101</code>", "<code>101</code> và <code>111</code>", "<code>111</code> và <code>011</code>", "<code>001</code> và <code>101</code>"],
    ans: 0,
    hint: "Mỗi bước nhảy chỉ được phép đảo đúng 1 bit, và phần tử cuối phải nối vòng được về <code>100</code> rồi <code>000</code>.",
    exp: "Kiểm tra: <code>110</code> → <b><code>111</code></b> (khác bit cuối) → <b><code>101</code></b> (khác bit giữa) → <code>100</code> (khác bit cuối) → <code>000</code> (khác bit đầu)."
  },
  {
    id: "ch11_015",
    chapter: 11,
    topic: "Hiệu suất phổ m-PSK",
    source: "LectureNotes Tổng kết Ch.11",
    type: "mc",
    q: "Điều chế <b>$m$-PSK</b> có hiệu suất sử dụng phổ lý tưởng ($\\alpha = 0$) và khi dùng bộ lọc RRC (roll-off $\\alpha$) lần lượt là:",
    svg: null,
    opts: [
      "$\\eta_{\\text{id}} = \\log_2 m$ và $\\eta_{\\text{RRC}} = \\dfrac{\\log_2 m}{1 + \\alpha}$ [bps/Hz]",
      "$\\eta_{\\text{id}} = 2\\log_2 m$ và $\\eta_{\\text{RRC}} = \\dfrac{2\\log_2 m}{1 + \\alpha}$ [bps/Hz]",
      "$\\eta_{\\text{id}} = m$ và $\\eta_{\\text{RRC}} = \\dfrac{m}{1 + \\alpha}$ [bps/Hz]",
      "$\\eta_{\\text{id}} = \\dfrac{\\log_2 m}{2}$ và $\\eta_{\\text{RRC}} = \\dfrac{\\log_2 m}{2(1 + \\alpha)}$ [bps/Hz]"
    ],
    ans: 0,
    hint: "$m$-PSK là điều chế thông dải nên $B_{\\text{pass}} = (1 + \\alpha)R_s = (1 + \\alpha)R_b/\\log_2 m$.",
    exp: "Với điều chế thông dải $m$-PSK: $\\eta = \\dfrac{R_b}{B_{\\text{pass}}} = \\dfrac{\\log_2 m}{1 + \\alpha}$ [bps/Hz] (khi $\\alpha=0$ là $\\log_2 m$)."
  },
  {
    id: "ch11_016",
    chapter: 11,
    topic: "Đặc điểm chòm sao m-PSK",
    source: "LectureNotes Mục 11.4",
    type: "ms",
    q: "Chọn tất cả các ưu điểm / đặc điểm <b>ĐÚNG</b> của điều chế $m$-PSK:",
    svg: null,
    opts: [
      "Tất cả $m$ ký hiệu đều có cùng năng lượng $E_s$ (đường bao công suất không đổi).",
      "Phù hợp với các bộ khuếch đại công suất phi tuyến (ví dụ truyền thông vệ tinh).",
      "Khi $m$ tăng (từ 4 → 8 → 16 → 64), các điểm xếp sát nhau trên vòng tròn nên BER tăng mạnh ở cùng $E_b/N_0$.",
      "Với $m$ rất lớn ($m \\ge 16$), $m$-PSK luôn tiết kiệm công suất hơn $m$-QAM."
    ],
    ans: [0, 1, 2],
    hint: "Trên mặt phẳng 2D, việc xếp điểm chỉ trên 1 vòng tròn sẽ kém hiệu quả khoảng cách hơn xếp lưới 2D ($m$-QAM).",
    exp: "Câu D sai: khi $m \\ge 16$, $m$-QAM tận dụng cả biên độ lẫn pha nên $d_{\\min}$ lớn hơn nhiều so với $m$-PSK ở cùng $E_s$ (hiệu năng công suất vượt trội). Ba đặc điểm còn lại đều đúng."
  },
  {
    id: "ch11_017",
    chapter: 11,
    topic: "Nhận diện chòm sao m-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "ms",
    q: "Trong các chùm tín hiệu dưới đây, những chùm tín hiệu nào có thể được tạo ra từ điều chế <b>$m$-PSK</b>?",
    svg: null,
    opts: [
      "$\\{s_k = A e^{j(\\pi/7 + 2\\pi k/8)},\\; k = 0, 1, \\dots, 7\\}$",
      "$\\{s_k = A e^{j(\\pi/5 + 2\\pi k/16)},\\; k = 0, 1, \\dots, 15\\}$",
      "$\\{s_k = A_k e^{j(\\pi/6)},\\; k = 0, 1, \\dots, 7\\}$",
      "$\\{s_{k_1, k_2} = (2k_1 - 1) + j(2k_2 - 1),\\; k_1, k_2 \\in \\{0, 1\\}\\}$"
    ],
    ans: [0, 1, 3],
    hint: "Chú ý câu D gồm 4 điểm $(\\pm 1, \\pm 1)$ cùng nằm trên đường tròn bán kính $\\sqrt{2}$, cách đều góc $\\pi/2$!",
    exp: "A là 8-PSK (dịch pha $\\pi/7$), B là 16-PSK (dịch pha $\\pi/5$), và D chính là 4-PSK (QPSK) với 4 điểm $(\\pm 1, \\pm 1)$ có cùng biên độ $\\sqrt{2}$ và góc pha $\\pi/4 + k\\pi/2$. Chỉ có C sai vì biên độ thay đổi còn pha cố định (điều chế biên độ)."
  },
  {
    id: "ch11_018",
    chapter: 11,
    topic: "Số bit/ký hiệu BPSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Phương pháp điều chế <b>BPSK</b> (2-PSK) truyền bao nhiêu bit trên mỗi ký hiệu?",
    svg: null,
    opts: ["2 bit/ký hiệu", "1 bit/ký hiệu", "8 bit/ký hiệu", "4 bit/ký hiệu"],
    ans: 1,
    hint: "$k = \\log_2 m$ với $m = 2$.",
    exp: "BPSK có $m = 2$ pha ($0$ và $\\pi$) nên $k = \\log_2 2 = 1$ bit/ký hiệu."
  },
  {
    id: "ch11_019",
    chapter: 11,
    topic: "Mục đích của điều chế",
    source: "Quiz 20251 · Ch.11",
    type: "ms",
    q: "Chọn tất cả các mục đích quan trọng của việc điều chế tín hiệu lên sóng mang cao tần:",
    svg: null,
    opts: [
      "Truyền tải các tín hiệu khác nhau một cách riêng biệt (ghép kênh tần số).",
      "Đảm bảo thông tin có thể truyền đi khoảng cách dài hiệu quả.",
      "Cho phép sử dụng ăng-ten có kích thước khả thi.",
      "Giảm băng thông xuống bằng 0."
    ],
    ans: [0, 1, 2],
    hint: "Điều chế đưa tín hiệu lên tần số cao giúp thu nhỏ ăng-ten, truyền xa và ghép kênh FDM — nhưng không làm giảm băng thông.",
    exp: "Điều chế lên sóng mang cao tần giúp thu nhỏ kích thước ăng-ten ($L \\sim \\lambda/2 = c/(2f_0)$) để khả thi về vật lý, đồng thời hỗ trợ truyền xa và ghép kênh tần số (FDM). Tuy nhiên nó <b>không</b> làm giảm băng thông (mà chuyển phổ lên $\\pm f_0$)."
  },
  {
    id: "ch11_020",
    chapter: 11,
    topic: "Phân loại m-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Phương pháp điều chế <b>$m$-PSK</b> thuộc loại điều chế nào?",
    svg: null,
    opts: [
      "Điều chế thông cao (highpass).",
      "Điều chế thông dải (passband).",
      "Điều chế thông thấp (baseband/lowpass).",
      "Điều chế chặn dải (bandstop)."
    ],
    ans: 1,
    hint: "$m$-PSK nhân tín hiệu với sóng mang $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ với $f_0 > 0$.",
    exp: "Vì phổ tín hiệu $m$-PSK tập trung quanh tần số sóng mang $\\pm f_0$, nó là điều chế thông dải (passband modulation)."
  },
  {
    id: "ch11_021",
    chapter: 11,
    topic: "Tính chất cơ sở không gian tín hiệu",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Phát biểu nào sau đây là chính xác về một <b>cơ sở</b> trực chuẩn của không gian tín hiệu trong kỹ thuật truyền thông?",
    svg: null,
    opts: [
      "Không gian tín hiệu có thể được xác định đầy đủ chỉ bởi một tập con thực sự của các tín hiệu cơ sở.",
      "Các tín hiệu trong cơ sở trực giao với nhau và mọi tín hiệu trong không gian đều biểu diễn duy nhất dưới dạng tổ hợp tuyến tính của tất cả các tín hiệu cơ sở.",
      "Các tín hiệu cơ sở có thể không trực giao nhưng bắt buộc phải có năng lượng đơn vị.",
      "Không có đáp án nào chính xác."
    ],
    ans: 1,
    hint: "Nhớ định nghĩa cơ sở trực chuẩn: trực giao đôi một, năng lượng đơn vị và sinh toàn bộ không gian.",
    exp: "Cơ sở trực chuẩn gồm các hàm trực giao đôi một (tích vô hướng bằng 0) có năng lượng bằng 1, sao cho mọi tín hiệu đều là tổ hợp tuyến tính của chúng."
  },
  {
    id: "ch11_022",
    chapter: 11,
    topic: "Tính chất Gram-Schmidt và cơ sở trực chuẩn",
    source: "Quiz 20251 · Ch.11",
    type: "ms",
    q: "Trong các phát biểu dưới đây về <b>cơ sở trực chuẩn</b> của không gian vector hữu hạn chiều, những phát biểu nào là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Cùng một tập vector độc lập tuyến tính, nếu sắp xếp theo thứ tự khác khi chạy Gram–Schmidt thì nói chung tạo ra một cơ sở trực chuẩn khác.",
      "Cùng một tập vector độc lập tuyến tính, viết theo thứ tự khác luôn tạo ra cùng một cơ sở trực chuẩn.",
      "Với mọi cơ sở của không gian vector hữu hạn chiều, luôn tồn tại một tích vô hướng sao cho cơ sở đó trở thành cơ sở trực chuẩn.",
      "Với mọi cơ sở của không gian vector hữu hạn chiều, luôn tồn tại phép biến đổi tuyến tính khả nghịch đưa nó thành cơ sở trực chuẩn."
    ],
    ans: [0, 2, 3],
    hint: "Thử Gram–Schmidt cho $\\{v_1=(1,0), v_2=(1,1)\\}$ theo hai thứ tự $(v_1, v_2)$ và $(v_2, v_1)$.",
    exp: "A đúng (ví dụ đổi thứ tự $\\{(1,0),(1,1)\\}$ cho 2 cơ sở trực chuẩn khác nhau quay $45^\\circ$), nên B sai. C đúng (định nghĩa tích vô hướng sao cho ma trận Gram là $I$). D đúng (ma trận chuyển cơ sở)."
  },
  {
    id: "ch11_023",
    chapter: 11,
    topic: "Xu hướng xác suất lỗi m-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Trong điều chế $m$-PSK (giữ nguyên năng lượng $E_s$), khi tăng $m$ thì xác suất lỗi ký hiệu sẽ như thế nào?",
    svg: null,
    opts: ["Tăng.", "Giảm.", "Không thay đổi.", "Không xác định."],
    ans: 0,
    hint: "$d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$ giảm khi $m$ tăng.",
    exp: "Khi $m$ tăng trên cùng một đường tròn năng lượng $E_s$, các điểm nằm sát nhau hơn ($d_{\\min}$ giảm), dẫn tới xác suất lỗi tăng."
  },
  {
    id: "ch11_024",
    chapter: 11,
    topic: "Xác suất lỗi ký hiệu 4-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Với điều chế 4-PSK (QPSK) trên kênh AWGN, xác suất lỗi ký hiệu tiệm cận khi $E_b/N_0 \\to +\\infty$ là:",
    svg: null,
    opts: [
      "$P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: 3,
    hint: "Lưu ý đề hỏi xác suất lỗi <b>ký hiệu</b> $P_s(e)$ (không phải $P_b(e)$).",
    exp: "Với 4-PSK, $P_s(e) = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$ khi $E_b/N_0 \\to \\infty$. (Còn $P_b(e) = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.)"
  },
  {
    id: "ch11_025",
    chapter: 11,
    topic: "Hình học chòm sao m-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Đặc điểm nào mô tả chính xác chòm sao của điều chế $m$-PSK trong không gian tín hiệu hai chiều?",
    svg: null,
    opts: [
      "Các điểm nằm trên một đường thẳng đối xứng qua gốc tọa độ.",
      "Các điểm nằm trên các hình vuông đồng tâm với biên độ khác nhau.",
      "Các điểm nằm cách đều nhau trên một đường tròn tâm tại gốc tọa độ (cùng biên độ, khác pha).",
      "Các điểm có cùng pha nhưng khác biên độ."
    ],
    ans: 2,
    hint: "PSK (Phase Shift Keying) chỉ thay đổi pha, giữ nguyên biên độ (năng lượng ký hiệu $E_s$ bằng nhau).",
    exp: "Tất cả $m$ điểm tín hiệu $m$-PSK đều có cùng năng lượng $E_s$ và cách đều nhau góc $2\\pi/m$ trên một đường tròn bán kính $\\sqrt{E_s}$."
  },
  {
    id: "ch11_026",
    chapter: 11,
    topic: "Đánh đổi khi tăng m trong m-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Khi tăng bậc điều chế $m$ trong $m$-PSK (4-PSK $\\to$ 8-PSK $\\to$ 16-PSK) mà giữ nguyên năng lượng mỗi bit $E_b$, điều gì sẽ xảy ra?",
    svg: null,
    opts: [
      "Hiệu suất phổ giảm, xác suất lỗi giảm.",
      "Hiệu suất phổ tăng, nhưng xác suất lỗi bit (BER) tăng (hiệu năng kém đi).",
      "Hiệu suất phổ tăng và xác suất lỗi bit giảm.",
      "Cả hiệu suất phổ lẫn xác suất lỗi đều không đổi."
    ],
    ans: 1,
    hint: "$\\eta = \\frac{\\log_2 m}{1+\\alpha}$ tăng theo $m$, nhưng $d_{\\min} = 2\\sqrt{E_b \\log_2 m}\\sin(\\pi/m)$ giảm khi $m \\ge 8$.",
    exp: "Tăng $m$ giúp tăng tốc độ bit trên cùng băng thông (tăng $\\eta$), nhưng làm các điểm gần nhau hơn trên đường tròn nên BER tăng."
  },
  {
    id: "ch11_027",
    chapter: 11,
    topic: "Hiệu suất phổ lý tưởng 4-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "mc",
    q: "Trong điều kiện lý tưởng (bộ lọc Nyquist $\\alpha = 0$), hiệu suất sử dụng phổ $\\eta$ của hệ thống <b>4-PSK</b> là:",
    svg: null,
    opts: ["$1\\,\\text{bps/Hz}$", "$2\\,\\text{bps/Hz}$", "$4\\,\\text{bps/Hz}$", "$0.5\\,\\text{bps/Hz}$"],
    ans: 1,
    hint: "Với $m$-PSK thông dải, $\\eta_{\\text{id}} = k = \\log_2 m$.",
    exp: "Với 4-PSK ($k = \\log_2 4 = 2$ bit/ký hiệu) và bộ lọc thông thấp lý tưởng ($\\alpha = 0$): $\\eta = k = 2\\,\\text{bps/Hz}$."
  },
  {
    id: "ch11_028",
    chapter: 11,
    topic: "Cơ sở và BER của 2-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "ms",
    q: "Cho chòm sao 2-PSK trên $[0, T]$ (với $f_0 T \\gg 1$ hoặc nguyên): $$\\begin{aligned} \\mathcal{M} = \\{ &s_1(t) = 10\\cos(2\\pi f_0 t), \\\\ &s_2(t) = 10\\cos(2\\pi f_0 t - \\pi) \\}. \\end{aligned}$$ Xét nhiễu chiếu lên cơ sở có phương sai $\\sigma^2 = 2N_0$ ($n \\sim \\mathcal{N}(0, 2N_0)$). Những phát biểu nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Cơ sở trực chuẩn của chòm sao là $b(t) = \\frac{10}{\\sqrt{50T}}\\cos(2\\pi f_0 t) = \\sqrt{\\frac{2}{T}}\\cos(2\\pi f_0 t)$.",
      "Năng lượng của tín hiệu $s_1$ là $E_{s_1} = 100T$.",
      "Năng lượng của tín hiệu $s_2$ là $E_{s_2} = 50T$.",
      "Xác suất lỗi ký hiệu của hệ thống là $P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)$, biết nhiễu $n \\sim \\mathcal{N}(0, 2N_0)$."
    ],
    ans: [0, 2, 3],
    hint: "Tính $E_s = \\int_0^T 100\\cos^2(2\\pi f_0 t)\\,dt = 50T$, và chú ý đổi $Q(d/(2\\sigma)) = \\frac{1}{2}\\operatorname{erfc}(d/(2\\sqrt{2}\\sigma))$.",
    exp: "Ta có $E_{s_1} = E_{s_2} = \\frac{10^2}{2}T = 50T$, nên B sai và C đúng. Chuẩn hóa $b(t) = s_1(t)/\\sqrt{50T} = \\frac{10}{\\sqrt{50T}}\\cos(2\\pi f_0 t)$ (A đúng). Với $d = 2\\sqrt{50T}$ và $\\sigma = \\sqrt{2N_0}$: $P_s(e) = Q\\!\\left(\\frac{2\\sqrt{50T}}{2\\sqrt{2N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{50T}{4N_0}}\\right)$ (đề gốc ghi $50T/(2N_0)$ do sót hệ số $\\sqrt{2}$ khi đổi $Q \\to \\operatorname{erfc}$)."
  },
  {
    id: "ch11_029",
    chapter: 11,
    topic: "Xác suất lỗi chính xác 4-PSK",
    source: "Quiz 20251 · Ch.11",
    type: "ms",
    q: "Cho chòm sao điều chế 4-PSK với cơ sở trực chuẩn $\\{b_1(t), b_2(t)\\}$: $$\\begin{aligned} s_1(t) &= \\alpha_1 b_1(t) + \\beta_1 b_2(t), & s_2(t) &= -\\alpha_1 b_1(t) + \\beta_1 b_2(t), \\\\ s_3(t) &= -\\alpha_1 b_1(t) - \\beta_1 b_2(t), & s_4(t) &= \\alpha_1 b_1(t) - \\beta_1 b_2(t), \\end{aligned}$$ với nhiễu độc lập trên hai chiều là $n_{b1}(t) \\sim \\mathcal{N}(0, N_0/2)$ và $n_{b2}(t) \\sim \\mathcal{N}(0, N_0/2)$. Những kết luận nào sau đây là <b>ĐÚNG</b>?",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-2, 2],
      yRange: [-2, 2],
      points: [
        { x: 1.1, y: 0.9, label: "s₁ (α₁,β₁)" },
        { x: -1.1, y: 0.9, label: "s₂ (-α₁,β₁)" },
        { x: -1.1, y: -0.9, label: "s₃ (-α₁,-β₁)" },
        { x: 1.1, y: -0.9, label: "s₄ (α₁,-β₁)" }
      ],
      voronoi: "quadrants",
      caption: "Chòm sao chữ nhật / 4-PSK với hai biên độ α₁, β₁ và miền Voronoi 4 góc phần tư"
    },
    opts: [
      "Năng lượng mỗi ký hiệu là $E_s = \\alpha_1^2 + \\beta_1^2$.",
      "Năng lượng mỗi ký hiệu là $E_s = \\frac{\\alpha_1^2 + \\beta_1^2}{2}$.",
      "Cận trên hợp (union bound) của xác suất lỗi ký hiệu là $P_s(e) \\le \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$.",
      "Biểu thức <b>chính xác</b> là $P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right) + \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\alpha_1^2}{N_0}}\\right)\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{\\beta_1^2}{N_0}}\\right)$."
    ],
    ans: [0, 2, 3],
    hint: "Tính $P(\\text{correct}) = (1 - p_a)(1 - p_b)$, từ đó $P_s(e) = 1 - P(\\text{correct}) = p_a + p_b - p_a p_b$.",
    exp: "Mọi điểm đều có $E_s = \\alpha_1^2 + \\beta_1^2$ (A đúng, B sai). Hai trục nhiễu độc lập có $p_a = \\frac{1}{2}\\operatorname{erfc}(\\alpha_1/\\sqrt{N_0})$ và $p_b = \\frac{1}{2}\\operatorname{erfc}(\\beta_1/\\sqrt{N_0})$. Xác suất lỗi chính xác là $P_s(e) = 1 - (1-p_a)(1-p_b) = p_a + p_b - p_a p_b$ (D đúng), và cận trên hợp $p_a + p_b$ luôn lớn hơn hoặc bằng giá trị chính xác (C đúng). (Đề LMS gốc thiếu số hạng $p_b$ ở D và ghi dấu $=$ ở C.)"
  }
];
