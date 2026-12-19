window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[2] = [
  {
    id: "ch02_001",
    chapter: 2,
    topic: "Phân loại tín hiệu",
    source: "LectureNotes Câu 2.1",
    type: "mc",
    q: "Đặc điểm nào mô tả chính xác một tín hiệu <b>liên tục</b> (continuous-time signal)?",
    svg: null,
    opts: [
      "Tín hiệu chỉ được xác định tại những thời điểm rời rạc.",
      "Tín hiệu chỉ được mô tả bằng chuỗi bit nhị phân.",
      "Tín hiệu có giá trị xác định tại mọi thời điểm trong một khoảng thời gian liên tục.",
      "Biên độ của tín hiệu chỉ nhận một tập hữu hạn các giá trị."
    ],
    ans: 2,
    hint: "Continuous-time nhấn mạnh vào miền thời gian $t \\in \\mathbb{R}$.",
    exp: "Tín hiệu liên tục theo thời gian xác định tại mọi giá trị $t$ trong một khoảng liên tục của $\\mathbb{R}$."
  },
  {
    id: "ch02_002",
    chapter: 2,
    topic: "Phân loại tín hiệu",
    source: "LectureNotes Câu 2.2",
    type: "mc",
    q: "Khác biệt chính giữa tín hiệu <b>tương tự</b> (analog) và tín hiệu <b>số</b> (digital) nằm ở yếu tố nào?",
    svg: null,
    opts: [
      "Tín hiệu tương tự có miền thời gian liên tục; tín hiệu số có miền thời gian rời rạc.",
      "Tín hiệu tương tự có biên độ liên tục; tín hiệu số có biên độ chỉ nhận một tập hữu hạn các giá trị.",
      "Tín hiệu tương tự dễ xử lý bằng máy tính hơn.",
      "Tín hiệu số không bao giờ bị ảnh hưởng bởi nhiễu."
    ],
    ans: 1,
    hint: "Chú ý cặp đối lập: liên tục/rời rạc (trục thời gian) vs tương tự/số (trục biên độ).",
    exp: "Phân biệt analog/digital dựa trên tập giá trị <b>biên độ</b>: tương tự có biên độ liên tục (vô hạn giá trị), số có biên độ rời rạc thuộc tập hữu hạn."
  },
  {
    id: "ch02_003",
    chapter: 2,
    topic: "Phép biến đổi tín hiệu",
    source: "LectureNotes Bài tập 2.3 (mở rộng)",
    type: "mc",
    q: "Cho xung chữ nhật $x(t) = \\mathrm{rect}(t)$ bằng $1$ trên $[-1, 1]$ và bằng $0$ ở ngoài như hình vẽ. Tín hiệu $y(t) = x(2t)$ khác $0$ trên khoảng nào?",
    svg: {
      kind: "transform",
      title: "x(t)",
      xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 1.8,
      series: [
        { label: "x(t)", color: "primary", points: [[-2.5, 0], [-1, 0], [-1, 1], [1, 1], [1, 0], [2.5, 0]] },
        { label: "x(2t)", color: "bad", dashed: true, points: [[-2.5, 0], [-0.5, 0], [-0.5, 1], [0.5, 1], [0.5, 0], [2.5, 0]] }
      ],
      caption: "So sánh xung gốc x(t) (xanh liền) và xung nén x(2t) (đỏ nét đứt)"
    },
    opts: ["$[-2,\\; 2]$", "$[-0.5,\\; 0.5]$", "$[0,\\; 2]$", "$[-1,\\; 0]$"],
    ans: 1,
    hint: "Với $k = 2 > 1$, tín hiệu bị nén theo trục thời gian đi 2 lần.",
    exp: "Giải bất phương trình $-1 \\le 2t \\le 1 \\iff -0.5 \\le t \\le 0.5$. Hệ số $k = 2 > 1$ nén tín hiệu theo trục thời gian."
  },
  {
    id: "ch02_004",
    chapter: 2,
    topic: "Phép biến đổi tín hiệu",
    source: "LectureNotes Bài tập 2.3 (c)",
    type: "mc",
    q: "Cho xung chữ nhật $x(t)$ bằng $1$ trên $[-1, 1]$ và bằng $0$ ở ngoài. Tín hiệu $z(t) = x(-t + 1)$ khác $0$ trên khoảng nào?",
    svg: {
      kind: "transform",
      title: "x(t)",
      xMin: -2.5, xMax: 3.5, yMin: -0.5, yMax: 1.8,
      series: [
        { label: "x(t)", color: "primary", points: [[-2.5, 0], [-1, 0], [-1, 1], [1, 1], [1, 0], [3.5, 0]] }
      ],
      caption: "Tín hiệu gốc x(t) trên [-1, 1]"
    },
    opts: ["$[-2,\\; 0]$", "$[0,\\; 2]$", "$[-1,\\; 1]$", "$[1,\\; 3]$"],
    ans: 1,
    hint: "Giải $-1 \\le -t + 1 \\le 1$.",
    exp: "Ta có $-1 \\le -t + 1 \\le 1 \\iff -2 \\le -t \\le 0 \\iff 0 \\le t \\le 2$. (Dịch trái 1 thành $[-2,0]$, rồi lật qua trục tung thành $[0,2]$.)"
  },
  {
    id: "ch02_005",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.5",
    type: "sa",
    q: "Cho tín hiệu $x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t)$. Tần số lấy mẫu tối thiểu $f_s$ theo định lý Nyquist để tránh chồng phổ là bao nhiêu?",
    svg: null,
    ans: 16,
    tol: 0.01,
    unit: "Hz",
    disp: "16 Hz",
    hint: "Hạ bậc $\\cos^2(8\\pi t) = \\frac{1 + \\cos(16\\pi t)}{2}$ để tìm tần số lớn nhất $f_{\\max}$!",
    exp: "Phân tích các tần số thành phần:<br>- $\\cos(8\\pi t) \\Rightarrow f_1 = 4\\,\\text{Hz}$<br>- $\\cos(14\\pi t) \\Rightarrow f_2 = 7\\,\\text{Hz}$<br>- $\\cos^2(8\\pi t) = \\tfrac{1}{2} + \\tfrac{1}{2}\\cos(16\\pi t) \\Rightarrow f_3 = 8\\,\\text{Hz}$<br>Vậy $f_{\\max} = 8\\,\\text{Hz} \\Rightarrow f_s \\ge 2f_{\\max} = 16\\,\\text{Hz}$."
  },
  {
    id: "ch02_006",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.17",
    type: "sa",
    q: "Cho tín hiệu $x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos(4\\pi t + \\pi/6)$. Tần số lấy mẫu tối thiểu theo định lý Nyquist là bao nhiêu?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "Hz",
    disp: "4 Hz",
    hint: "Nhớ $\\omega = 2\\pi f$, nên $4\\pi t$ ứng với $f = 2\\,\\text{Hz}$.",
    exp: "Các tần số thành phần là $f_1 = 1\\,\\text{Hz}$, $f_2 = 1.5\\,\\text{Hz}$, $f_3 = 2\\,\\text{Hz}$. Do đó $f_{\\max} = 2\\,\\text{Hz} \\Rightarrow f_s \\ge 2f_{\\max} = 4\\,\\text{Hz}$."
  },
  {
    id: "ch02_007",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.9",
    type: "ms",
    q: "Một tín hiệu tương tự có tần số cao nhất $f_{\\max} = 16\\,\\text{kHz}$. Nếu ta lấy mẫu ở tần số $f_s = 16\\,\\text{kHz}$ thì những điều gì xảy ra?",
    svg: null,
    opts: [
      "Tín hiệu đầu ra khôi phục được hoàn toàn.",
      "Xảy ra hiện tượng chồng phổ (aliasing).",
      "Không thể khôi phục chính xác tín hiệu gốc.",
      "Tín hiệu được lấy mẫu dư (oversampling)."
    ],
    ans: [1, 2],
    hint: "So sánh $f_s = 16\\,\\text{kHz}$ với điều kiện Nyquist $2f_{\\max} = 32\\,\\text{kHz}$.",
    exp: "Vì $f_s = 16\\,\\text{kHz} < 2f_{\\max} = 32\\,\\text{kHz}$ (lấy mẫu thiếu / undersampling), phổ lặp bị chồng lên nhau (<b>aliasing</b>) dẫn đến <b>không thể khôi phục chính xác</b> tín hiệu gốc."
  },
  {
    id: "ch02_008",
    chapter: 2,
    topic: "Tín hiệu năng lượng & công suất",
    source: "LectureNotes Câu 2.6",
    type: "mc",
    q: "Phát biểu nào sau đây là <b>ĐÚNG</b> về tín hiệu công suất?",
    svg: null,
    opts: [
      "Mọi tín hiệu công suất đều là tín hiệu tuần hoàn.",
      "Công suất trung bình được xác định bởi $P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt$.",
      "Mọi tín hiệu tuần hoàn bất kỳ (kể cả bằng 0) đều có công suất dương hữu hạn.",
      "Một tín hiệu có thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất."
    ],
    ans: 1,
    hint: "Tín hiệu ngẫu nhiên dừng (nhiễu trắng) cũng là tín hiệu công suất dù không tuần hoàn.",
    exp: "Định nghĩa đúng của công suất trung bình là $P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt$. Tín hiệu công suất không nhất thiết phải tuần hoàn (ví dụ nhiễu dừng), và tập tín hiệu năng lượng/công suất hoàn toàn rời nhau."
  },
  {
    id: "ch02_009",
    chapter: 2,
    topic: "Tín hiệu năng lượng & công suất",
    source: "LectureNotes Câu 2.7",
    type: "ms",
    q: "Chọn tất cả các tín hiệu là <b>tín hiệu công suất</b> trong các tín hiệu sau ($f_0 > 0, T > 0$):",
    svg: null,
    opts: [
      "$s(t) = 2\\cos^2(2\\pi f_0 t)$",
      "$s(t) = c$ (hằng số khác $0$)",
      "$s(t) = e^{j2\\pi f_0 t}$",
      "$s(t) = P_T(t)$ (xung chữ nhật độ rộng $T$)"
    ],
    ans: [0, 1, 2],
    hint: "Xung chữ nhật $P_T(t)$ chỉ tồn tại hữu hạn thời gian nên năng lượng hữu hạn.",
    exp: "Cả $2\\cos^2(2\\pi f_0 t)$, hằng số $c \\ne 0$, và $e^{j2\\pi f_0 t}$ đều tồn tại trên $(-\\infty,\\infty)$ với $0 < P < \\infty$ nên là tín hiệu công suất. Xung chữ nhật $P_T(t)$ có $E = T < \\infty$ nên là tín hiệu năng lượng."
  },
  {
    id: "ch02_010",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "LectureNotes Câu 2.10",
    type: "ms",
    q: "Xét tín hiệu $x(t) = A e^{-at} u(t)$ với $A > 0, a > 0$ (bằng $0$ với $t < 0$). Chọn tất cả phát biểu đúng:",
    svg: null,
    opts: [
      "Năng lượng của tín hiệu là $E = \\dfrac{A^2}{a}$.",
      "Năng lượng của tín hiệu là $E = \\dfrac{A^2}{2a}$.",
      "Đây là tín hiệu năng lượng.",
      "Đây là tín hiệu công suất."
    ],
    ans: [1, 2],
    hint: "Tính tích phân $\\int_0^{\\infty} A^2 e^{-2at}\\,dt$.",
    exp: "$$E = \\int_0^{\\infty} |A e^{-at}|^2\\,dt = A^2 \\int_0^{\\infty} e^{-2at}\\,dt = A^2 \\left[\\frac{e^{-2at}}{-2a}\\right]_0^{\\infty} = \\frac{A^2}{2a} < \\infty$$<br>Vì $0 < E < \\infty$ nên $x(t)$ là <b>tín hiệu năng lượng</b>."
  },
  {
    id: "ch02_011",
    chapter: 2,
    topic: "Năng lượng khi co giãn thời gian",
    source: "LectureNotes Câu 2.14",
    type: "mc",
    q: "Cho tín hiệu $x(t)$ có năng lượng $E$. Năng lượng của tín hiệu $y(t) = x(2t - 3)$ bằng bao nhiêu?",
    svg: null,
    opts: ["$E$", "$\\dfrac{E}{2}$", "$\\dfrac{E}{4}$", "$2E$"],
    ans: 1,
    hint: "Đổi biến $u = 2t - 3 \\Rightarrow dt = du / 2$. Phép dịch thời gian không đổi năng lượng.",
    exp: "$$E_y = \\int_{-\\infty}^{\\infty} |x(2t-3)|^2\\,dt = \\frac{1}{2}\\int_{-\\infty}^{\\infty}|x(u)|^2\\,du = \\frac{E}{2}$$"
  },
  {
    id: "ch02_012",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "LectureNotes Câu 2.12",
    type: "ms",
    q: "Chọn tất cả các tín hiệu là <b>tín hiệu năng lượng</b>:",
    svg: null,
    opts: [
      "$x_1(t) = \\sin(2\\pi t)$",
      "$x_2(t) = \\sin(2\\pi t) e^{-|t|}$",
      "$x_3(t) = e^{-t^2}$",
      "$x_4(t) = t e^{-|t|}$"
    ],
    ans: [1, 2, 3],
    hint: "Các hàm bị kẹp bởi hàm mũ tắt $e^{-|t|}$ hoặc $e^{-t^2}$ đều khả tích bình phương trên $\\mathbb{R}$.",
    exp: "$x_1(t) = \\sin(2\\pi t)$ là tín hiệu công suất ($P = 1/2$, $E = \\infty$). Ba tín hiệu $x_2, x_3, x_4$ đều tắt nhanh khi $|t| \\to \\infty$ nên có năng lượng hữu hạn."
  },
  {
    id: "ch02_013",
    chapter: 2,
    topic: "Tốc độ bit & Thời gian bit",
    source: "LectureNotes Câu 2.8",
    type: "sa",
    q: "Một hệ thống truyền thông số truyền chuỗi bit với tốc độ $R_b = 8\\,\\text{Mbps}$. Tính thời gian tồn tại $T_b$ của mỗi bit (đơn vị nano giây, ns)?",
    svg: null,
    ans: 125,
    tol: 0.01,
    unit: "ns",
    disp: "125 ns (= 0.125 µs)",
    hint: "$T_b = 1 / R_b$, nhớ $1\\,\\text{s} = 10^9\\,\\text{ns}$.",
    exp: "$$T_b = \\frac{1}{R_b} = \\frac{1}{8\\times 10^6}\\,\\text{s} = 0.125\\,\\mu\\text{s} = 125\\,\\text{ns}$$"
  },
  {
    id: "ch02_014",
    chapter: 2,
    topic: "Biến đổi Fourier xung chữ nhật",
    source: "LectureNotes Câu 2.11",
    type: "mc",
    q: "Cho xung chữ nhật $x(t) = \\mathrm{rect}(t)$ bằng $1$ trên $[-1/2, 1/2]$ và bằng $0$ ở ngoài. Phổ biên độ $|X(f)|$ của $x(t)$ là:",
    svg: null,
    opts: [
      "$|X(f)| = \\dfrac{\\sin(\\pi f)}{\\pi f}$ với mọi $f$",
      "$|X(f)| = \\dfrac{\\sin(\\pi f)}{\\pi f}$ với $f\\ne 0$ và $1$ với $f=0$",
      "$|X(f)| = \\left|\\dfrac{\\sin(\\pi f)}{\\pi f}\\right|$ với $f\\ne 0$ và $1$ với $f=0$",
      "$|X(f)| = 1$ với mọi $f$"
    ],
    ans: 2,
    hint: "Phổ biên độ $|X(f)|$ luôn KHÔNG ÂM!",
    exp: "Biến đổi Fourier của $\\mathrm{rect}(t)$ là $X(f) = \\mathrm{sinc}(f) = \\dfrac{\\sin(\\pi f)}{\\pi f}$. Khi lấy phổ <b>biên độ</b> $|X(f)|$ phải có dấu giá trị tuyệt đối."
  },
  {
    id: "ch02_015",
    chapter: 2,
    topic: "Kênh có dây vs không dây",
    source: "LectureNotes Câu 2.4",
    type: "mc",
    q: "Ưu điểm nổi bật của kênh truyền có dây (wired channel, đặc biệt là cáp quang) so với kênh không dây là gì?",
    svg: null,
    opts: [
      "Linh hoạt, hỗ trợ di động cao.",
      "Độ tin cậy cao, ít nhiễu chéo và băng thông rất lớn.",
      "Không cần hạ tầng vật lý để triển khai.",
      "Tín hiệu dễ phát tán rộng trong không gian."
    ],
    ans: 1,
    hint: "Suy nghĩ về đặc tính của cáp quang so với sóng vô tuyến.",
    exp: "Kênh có dây (cáp quang, cáp đồng trục) có độ tin cậy cao, ít chịu ảnh hưởng môi trường và cung cấp băng thông rất lớn, đổi lại kém linh hoạt hơn vô tuyến."
  },
  {
    id: "ch02_016",
    chapter: 2,
    topic: "Tín hiệu ngẫu nhiên",
    source: "LectureNotes Câu 2.13",
    type: "mc",
    q: "Cho tín hiệu ngẫu nhiên rời rạc $x[n] = x[n-1] + 1$ với $n \\ge 1$, $x[0] \\sim \\mathcal{N}(0, 1)$. Kỳ vọng $E\\{x[n]\\}$ với mọi $n \\ge 1$ là:",
    svg: null,
    opts: ["$E\\{x[n]\\} = n$", "$E\\{x[n]\\} = 0$", "$E\\{x[n]\\} = n - 1$", "$E\\{x[n]\\} = 1$"],
    ans: 0,
    hint: "Khai triển đệ quy $x[n] = x[0] + n$ rồi lấy kỳ vọng tuyến tính.",
    exp: "Bằng quy nạp: $x[n] = x[0] + n$. Do $E\\{x[0]\\} = 0$ nên $E\\{x[n]\\} = E\\{x[0]\\} + n = n$."
  },
  {
    id: "ch02_017",
    chapter: 2,
    topic: "Tính chất tín hiệu năng lượng/công suất",
    source: "LectureNotes Câu 2.16",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> sau đây:",
    svg: null,
    opts: [
      "Mọi tín hiệu tuần hoàn khác $0$ (khả tích bình phương trên 1 chu kỳ) là tín hiệu công suất.",
      "Mọi tín hiệu tuần hoàn khác $0$ là tín hiệu năng lượng.",
      "Nếu $x(t)$ là tín hiệu công suất thì $x(2t)$ cũng là tín hiệu công suất.",
      "Tồn tại tín hiệu năng lượng thỏa mãn $\\lim_{t\\to+\\infty} x(t) = L > 0$."
    ],
    ans: [0, 2],
    hint: "Đổi biến $u=2t$ chỉ co thời gian, không làm thay đổi công suất trung bình.",
    exp: "Nếu $x(t)$ tuần hoàn khác 0 thì $P > 0, E = \\infty$ (tín hiệu công suất). Phép co thời gian $x(2t)$ giữ nguyên công suất $P_y = P_x$. Tín hiệu năng lượng không thể hội tụ về $L > 0$ vì khi đó tích phân năng lượng phân kỳ."
  },
  {
    id: "ch02_018",
    chapter: 2,
    topic: "Tín hiệu tuần hoàn",
    source: "LectureNotes Câu 2.18",
    type: "ms",
    q: "Chọn tất cả các tín hiệu <b>tuần hoàn</b> trong các tín hiệu sau:",
    svg: null,
    opts: [
      "$x(t) = 2\\cos(2t) + 3\\sin(2t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = 2\\cos(2n) - \\sin(2n),\\; \\forall n \\in \\mathbb{Z}$",
      "$x(t) = \\cos^2(2\\pi t),\\; \\forall t \\in \\mathbb{R}$",
      "$x[n] = \\cos^3\\!\\left(\\dfrac{n\\pi}{2} + \\dfrac{\\pi}{3}\\right),\\; \\forall n \\in \\mathbb{Z}$"
    ],
    ans: [0, 2, 3],
    hint: "Tín hiệu rời rạc $\\cos(\\omega_0 n)$ chỉ tuần hoàn khi $\\omega_0 / (2\\pi)$ là số hữu tỷ!",
    exp: "Câu B sai vì với $x[n] = 2\\cos(2n)-\\sin(2n)$, tỷ số $\\frac{\\omega_0}{2\\pi} = \\frac{2}{2\\pi} = \\frac{1}{\\pi}$ là số <b>vô tỷ</b> nên không tuần hoàn! Câu A có chu kỳ $\\pi$, câu C có chu kỳ $1/2$, câu D có tần số góc hữu tỷ theo $\\pi$ (chu kỳ $N=4$)."
  },
  {
    id: "ch02_019",
    chapter: 2,
    topic: "Tổ hợp tín hiệu năng lượng",
    source: "LectureNotes Câu 2.15",
    type: "ms",
    q: "Cho hai tín hiệu năng lượng $x(t)$ và $y(t)$ thỏa mãn $x(t), y(t) > 0$ với mọi $t \\in \\mathbb{R}$. Chọn tất cả các tín hiệu <b>VẪN LÀ tín hiệu năng lượng</b>:",
    svg: null,
    opts: [
      "$x(t) + y(t)$",
      "$2x(t) + 3y(t)e^{-2|t|}$",
      "$x(t)\\sin(2\\pi t)$",
      "$3x(t) + 1$"
    ],
    ans: [0, 1, 2],
    hint: "Tín hiệu nào chứa hằng số khác $0$ trên toàn trục $(-\\infty, \\infty)$ thì có năng lượng vô hạn.",
    exp: "Cả A, B, C đều có năng lượng hữu hạn (theo bất đẳng thức $(a+b)^2 \\le 2a^2 + 2b^2$, $e^{-2|t|} \\le 1$ và $|\\sin(2\\pi t)| \\le 1$). Riêng D có hằng số $+1$ nên năng lượng $\\int_{-\\infty}^{\\infty} (3x(t)+1)^2 dt = \\infty$."
  },
  {
    id: "ch02_020",
    chapter: 2,
    topic: "Tính chất tín hiệu sau lấy mẫu",
    source: "LectureNotes Câu 2.19",
    type: "mc",
    q: "Lấy mẫu tín hiệu liên tục $x(t)$ với chu kỳ $T_s > 0$ thu được dãy $x[n] = x(nT_s)$. Phát biểu nào sau đây <b>LUÔN chính xác</b>?",
    svg: null,
    opts: [
      "Nếu $x(t)$ tuần hoàn thì $x[n]$ luôn tuần hoàn.",
      "Nếu tần số lớn nhất trong phổ của $x(t)$ là $f_{\\max}$, tần số lấy mẫu nhỏ nhất tránh aliasing là $2f_{\\max}$.",
      "Nếu $x(t)$ là tín hiệu năng lượng thì $x[n]$ luôn là tín hiệu năng lượng.",
      "Nếu $x[n]$ tuần hoàn thì $x(t)$ luôn tuần hoàn."
    ],
    ans: 1,
    hint: "Kiểm tra điều kiện hữu tỷ $T_0/T_s \\in \\mathbb{Q}$ cho tính tuần hoàn sau lấy mẫu.",
    exp: "Phát biểu B chính là định lý lấy mẫu Nyquist–Shannon. Câu A sai nếu tỷ số chu kỳ gốc $T_0/T_s$ là vô tỷ; câu D sai vì có thể xảy ra aliasing; câu C không luôn đúng với tín hiệu liên tục có gai nhọn."
  },
  {
    id: "ch02_021",
    chapter: 2,
    topic: "Chuỗi ngẫu nhiên trung bình trượt",
    source: "LectureNotes Câu 2.20",
    type: "mc",
    q: "Cho chuỗi ngẫu nhiên rời rạc $x[n] = \\dfrac{x[n-1] + x[n-2]}{2}$ với mọi $n \\ge 2$, trong đó $x[0], x[1] \\sim \\mathcal{N}(0, 1)$ độc lập. Phát biểu nào sau đây là <b>CHÍNH XÁC</b>?",
    svg: null,
    opts: [
      "Với mọi $n \\ge 0$, ta có $E\\{x[n]\\} = 0$.",
      "Với mọi $n \\ge 0$, ta có $x[n] \\sim \\mathcal{N}(0, 1)$.",
      "Với mọi $n \\ge 0$, ta có $\\mathrm{Var}(x[n]) = 1$.",
      "Với mọi $n \\ge 2$, $x[n]$ độc lập với $x[n-1]$."
    ],
    ans: 0,
    hint: "Tính thử $E\\{x[2]\\}$ và $\\mathrm{Var}(x[2])$ khi $x[2] = (x[0] + x[1])/2$.",
    exp: "Theo tính tuyến tính của kỳ vọng và quy nạp, $E\\{x[n]\\} = 0$ với mọi $n \\ge 0$. Ngược lại, $\\mathrm{Var}(x[2]) = \\frac{1}{4}(1+1) = 0.5 \\ne 1$ và $\\mathrm{Cov}(x[2], x[1]) = 0.5 \\ne 0$ (không độc lập)."
  }
];
