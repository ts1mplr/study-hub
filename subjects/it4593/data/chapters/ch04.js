window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[4] = [
  {
    id: "ch04_001",
    chapter: 4,
    topic: "Số chiều không gian tín hiệu",
    source: "LectureNotes Câu 4.1",
    type: "mc",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ sinh bởi chùm tín hiệu $$\\mathcal{M} = \\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}.$$ Số chiều của $\\mathcal{S}$ là:",
    svg: null,
    opts: ["$4$", "$2$", "$1$", "$3$"],
    ans: 2,
    hint: "Tất cả 4 tín hiệu đều là bội số vô hướng của cùng một hàm cơ sở.",
    exp: "Cả 4 tín hiệu đều tỷ lệ với $P_T(t)\\cos(2\\pi f_0 t)$ nên không gian tín hiệu $\\mathcal{S}$ chỉ có số chiều $D = 1$ (điều chế 4-ASK)."
  },
  {
    id: "ch04_002",
    chapter: 4,
    topic: "Năng lượng tín hiệu trong cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.2",
    type: "sa",
    q: "Trong cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t), b_2(t)\\}$, tính năng lượng của tín hiệu $s(t) = b_1(t) + 2b_2(t)$?",
    svg: null,
    ans: 5,
    tol: 0.01,
    unit: "J",
    disp: "5 J",
    hint: "Vì $\\mathcal{B}$ trực chuẩn nên $E_s = s_1^2 + s_2^2$.",
    exp: "Tọa độ vector của $s(t)$ là $\\mathbf{s} = (1, 2)$.<br>$$E_s = \\|\\mathbf{s}\\|^2 = 1^2 + 2^2 = 5$$"
  },
  {
    id: "ch04_003",
    chapter: 4,
    topic: "Biểu diễn vector",
    source: "LectureNotes Câu 4.3",
    type: "mc",
    q: "Trong cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t), b_2(t)\\}$, biểu diễn vector của tín hiệu $s(t) = 3b_1(t) - 4b_2(t)$ là:",
    svg: null,
    opts: ["$\\mathbf{s} = (4, 3)$", "$\\mathbf{s} = (-3, 4)$", "$\\mathbf{s} = (3, -4)$", "$\\mathbf{s} = (-4, -3)$"],
    ans: 2,
    hint: "Tọa độ lần lượt là hệ số trước $b_1(t)$ và $b_2(t)$.",
    exp: "Tín hiệu $s(t) = 3b_1(t) + (-4)b_2(t)$ ứng với vector tọa độ $\\mathbf{s} = (3, -4)$."
  },
  {
    id: "ch04_004",
    chapter: 4,
    topic: "Cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.4",
    type: "mc",
    q: "Cho chùm tín hiệu (với $f_0 = 1/T$): $$\\begin{aligned} \\mathcal{M} = \\{ &VP_T(t)\\cos(2\\pi f_0 t),\\; VP_T(t)\\sin(2\\pi f_0 t), \\\\ &-VP_T(t)\\cos(2\\pi f_0 t),\\; -3VP_T(t)\\cos(2\\pi f_0 t) \\}. \\end{aligned}$$ Một cơ sở trực chuẩn của không gian $\\mathcal{S}$ là:",
    svg: null,
    opts: [
      "$\\left\\{\\sqrt{\\dfrac{2}{T}}P_T(t)\\cos(2\\pi f_0 t),\\; \\sqrt{\\dfrac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)\\right\\}$",
      "$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; VP_T(t)\\sin(2\\pi f_0 t)\\}$",
      "$\\{P_T(t)\\cos(2\\pi f_0 t),\\; 2P_T(t)\\sin(2\\pi f_0 t)\\}$",
      "$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; -VP_T(t)\\cos(2\\pi f_0 t)\\}$"
    ],
    ans: 0,
    hint: "Kiểm tra năng lượng $\\int_0^T \\cos^2(2\\pi t/T)\\,dt = T/2$.",
    exp: "Vì $\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\int_0^T \\sin^2(2\\pi f_0 t)\\,dt = T/2$, hệ số chuẩn hóa để mỗi hàm cơ sở có năng lượng $1$ phải là $\\sqrt{2/T}$."
  },
  {
    id: "ch04_005",
    chapter: 4,
    topic: "Thuật toán Gram–Schmidt",
    source: "LectureNotes Câu 4.5 & 4.11",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về thuật toán Gram–Schmidt:",
    svg: null,
    opts: [
      "Xác định được số chiều của không gian tín hiệu $\\mathcal{S}$.",
      "Xây dựng một cơ sở trực chuẩn từ một tập tín hiệu bất kỳ.",
      "Cơ sở trực chuẩn thu được phụ thuộc vào thứ tự xét các tín hiệu (không duy nhất).",
      "Bắt buộc mọi tín hiệu trong chùm ban đầu phải có cùng năng lượng."
    ],
    ans: [0, 1, 2],
    hint: "Thuật toán Gram–Schmidt áp dụng được cho mọi tập tín hiệu năng lượng hữu hạn.",
    exp: "Thuật toán Gram–Schmidt cho ra một cơ sở trực chuẩn (không duy nhất, phụ thuộc thứ tự chọn tín hiệu) và số phần tử đúng bằng số chiều $D$ của $\\mathcal{S}$."
  },
  {
    id: "ch04_006",
    chapter: 4,
    topic: "Không gian tín hiệu",
    source: "LectureNotes Câu 4.6",
    type: "mc",
    q: "Sau khi trực chuẩn hóa tập $\\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$ thu được cơ sở trực chuẩn $\\{\\phi_1(t), \\phi_2(t)\\}$, không gian tín hiệu $\\mathcal{S}$ là:",
    svg: null,
    opts: [
      "$\\mathcal{S} = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S} = \\{\\alpha_1^2\\phi_1(t) + \\alpha_2^2\\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S} = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S}$ chỉ gồm hữu hạn 4 tín hiệu ban đầu."
    ],
    ans: 0,
    hint: "Không gian tín hiệu là bao tuyến tính (span) của hệ cơ sở trực chuẩn.",
    exp: "Không gian tín hiệu $\\mathcal{S}$ là tập tất cả các tổ hợp tuyến tính thực của hai hàm cơ sở $\\phi_1(t), \\phi_2(t)$."
  },
  {
    id: "ch04_007",
    chapter: 4,
    topic: "Tính chất không gian tín hiệu",
    source: "LectureNotes Câu 4.7",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về không gian tín hiệu $\\mathcal{S}$:",
    svg: null,
    opts: [
      "Mọi tín hiệu trong $\\mathcal{S}$ đều biểu diễn duy nhất dưới dạng tổ hợp tuyến tính các hàm cơ sở.",
      "Mọi hệ tín hiệu trực chuẩn (không xét không gian sinh) đều dùng làm cơ sở của $\\mathcal{S}$ được.",
      "Hệ số tọa độ của một tín hiệu được tính bằng cách chiếu trực giao tín hiệu đó lên các hàm cơ sở.",
      "Mọi hệ tín hiệu trực chuẩn đều độc lập tuyến tính."
    ],
    ans: [0, 2, 3],
    hint: "Một hệ trực chuẩn bất kỳ có thể không nằm trong $\\mathcal{S}$ hoặc thiếu chiều.",
    exp: "Câu B sai vì hệ trực chuẩn muốn làm cơ sở của $\\mathcal{S}$ thì phải nằm trong $\\mathcal{S}$ và có đúng $D$ phần tử (sinh ra toàn bộ $\\mathcal{S}$). Ba câu còn lại đều đúng."
  },
  {
    id: "ch04_008",
    chapter: 4,
    topic: "Đổi cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.8",
    type: "ms",
    q: "Cho $\\{\\phi_1(t), \\phi_2(t)\\}$ là một cơ sở trực chuẩn của $\\mathcal{S}$. Những hệ tín hiệu nào sau đây <b>CŨNG</b> là một cơ sở trực chuẩn của $\\mathcal{S}$?",
    svg: null,
    opts: [
      "$\\{\\phi_1(t) - \\phi_2(t),\\; \\phi_1(t) + \\phi_2(t)\\}$",
      "$\\{\\phi_1(t) - \\phi_2(t),\\; \\phi_1(t) + 2\\phi_2(t)\\}$",
      "$\\left\\{\\dfrac{1}{\\sqrt{5}}(\\phi_1 + 2\\phi_2),\\; \\dfrac{1}{\\sqrt{5}}(2\\phi_1 - \\phi_2)\\right\\}$",
      "$\\{\\phi_2(t),\\; \\phi_1(t)\\}$"
    ],
    ans: [2, 3],
    hint: "Kiểm tra cả hai điều kiện: trực giao (tích vô hướng = 0) VÀ chuẩn đơn vị (năng lượng = 1)!",
    exp: "Hệ A trực giao nhưng năng lượng mỗi vector là $1^2+1^2 = 2 \\ne 1$. Hệ B không trực giao ($1-2 = -1 \\ne 0$). Hệ C có tích vô hướng $(2-2)/5 = 0$ và năng lượng $(1+4)/5 = 1$. Hệ D chỉ đổi thứ tự hai hàm trực chuẩn."
  },
  {
    id: "ch04_009",
    chapter: 4,
    topic: "Tiến trình ergodic",
    source: "LectureNotes Câu 4.9",
    type: "mc",
    q: "Tiến trình ngẫu nhiên $\\{X(t)\\}$ được gọi là <b>ergodic</b> khi nào?",
    svg: null,
    opts: [
      "Mọi mẫu của tiến trình độc lập hoàn toàn với nhau.",
      "Các đặc trưng thống kê (trung bình tập hợp) có thể suy ra từ trung bình theo thời gian của một thể hiện đủ dài.",
      "Mọi mẫu đều có phân phối đều.",
      "Tín hiệu hoàn toàn tất định, không có thành phần ngẫu nhiên."
    ],
    ans: 1,
    hint: "Trung bình thống kê $\\equiv$ trung bình thời gian.",
    exp: "Tiến trình <b>ergodic</b> cho phép ước lượng các đặc trưng thống kê (kỳ vọng, tự tương quan...) thông qua trung bình thời gian trên một mẫu thực hiện đủ dài."
  },
  {
    id: "ch04_010",
    chapter: 4,
    topic: "Cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.10 & 4.16",
    type: "ms",
    q: "Chọn tất cả yêu cầu/tính chất <b>ĐÚNG</b> đối với cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t), \\dots, b_d(t)\\}$:",
    svg: null,
    opts: [
      "Đôi một trực giao: $\\int_0^T b_i(t)b_j(t)\\,dt = 0$ với mọi $i \\ne j$.",
      "Mỗi hàm cơ sở có năng lượng đơn vị: $\\int_0^T b_j^2(t)\\,dt = 1$.",
      "Số phần tử $d$ luôn bắt buộc bằng đúng số tín hiệu $m$ trong chùm $\\mathcal{M}$.",
      "Các hàm cơ sở thu được từ Gram–Schmidt không nhất thiết là duy nhất."
    ],
    ans: [0, 1, 3],
    hint: "Nhớ rằng luôn có $d \\le m$.",
    exp: "Hệ trực chuẩn thỏa $\\langle b_i, b_j \\rangle = \\delta_{ij}$ (trực giao và năng lượng đơn vị). Số chiều $d \\le m$, bằng $m$ chỉ khi $m$ tín hiệu độc lập tuyến tính."
  },
  {
    id: "ch04_011",
    chapter: 4,
    topic: "Rời rạc hóa & Đẳng cấu năng lượng",
    source: "LectureNotes Câu 4.12 & 4.13",
    type: "mc",
    q: "Trong một cơ sở trực chuẩn $\\{b_j(t)\\}$, năng lượng $E_{a(t)}$ của tín hiệu liên tục $a(t) \\in \\mathcal{S}$ và năng lượng $E_{\\mathbf{a}} = \\|\\mathbf{a}\\|^2$ của vector rời rạc tương ứng liên hệ với nhau như thế nào?",
    svg: null,
    opts: ["$E_{a(t)} = \\sqrt{E_{\\mathbf{a}}}$", "$E_{a(t)} = E_{\\mathbf{a}}$", "$E_{a(t)} = 2E_{\\mathbf{a}}$", "$E_{a(t)} = d\\cdot E_{\\mathbf{a}}$"],
    ans: 1,
    hint: "Đây là đẳng cấu bảo toàn tích vô hướng (Parseval).",
    exp: "Biểu diễn trên cơ sở trực chuẩn bảo toàn năng lượng và khoảng cách Euclid: $E_{a(t)} = \\int |a(t)|^2\\,dt = \\sum_{j=1}^d |a_j|^2 = E_{\\mathbf{a}}$."
  },
  {
    id: "ch04_012",
    chapter: 4,
    topic: "Năng lượng trên mỗi bit Eb",
    source: "LectureNotes Câu 4.14",
    type: "mc",
    q: "Một chùm tín hiệu $\\mathcal{M}$ có $m = 16$ ký hiệu đồng xác suất và năng lượng trung bình mỗi ký hiệu là $E_s$. Năng lượng trung bình trên mỗi bit $E_b$ là:",
    svg: null,
    opts: ["$E_b = \\dfrac{E_s}{4}$", "$E_b = E_s$", "$E_b = \\dfrac{E_s}{16}$", "$E_b = 4E_s$"],
    ans: 0,
    hint: "Số bit mỗi ký hiệu là $k = \\log_2(16)$.",
    exp: "Mỗi ký hiệu mang $k = \\log_2(16) = 4$ bit nên $E_b = \\dfrac{E_s}{k} = \\dfrac{E_s}{4}$."
  },
  {
    id: "ch04_013",
    chapter: 4,
    topic: "Mô hình kênh AWGN",
    source: "LectureNotes Câu 4.15",
    type: "ms",
    q: "Chọn tất cả các đặc tính <b>ĐÚNG</b> của mô hình kênh nhiễu trắng cộng Gaussian (AWGN):",
    svg: null,
    opts: [
      "Tín hiệu nhận được có dạng cộng: $r(t) = s(t) + n(t)$.",
      "Đáp ứng tần số kênh lý tưởng $H(f) = 1$ (không gây méo tuyến tính).",
      "Mật độ phổ công suất hai phía của nhiễu $n(t)$ là hằng số $S_n(f) = N_0/2$ trên mọi tần số.",
      "Nhiễu $n(t)$ có biên độ phân bố không đều theo tần số."
    ],
    ans: [0, 1, 2],
    hint: "Từ “White” (trắng) nghĩa là PSD bằng hằng số trên mọi tần số.",
    exp: "Kênh AWGN là kênh lý tưởng cộng thêm nhiễu Gaussian trắng có PSD hai phía không đổi $N_0/2$ [W/Hz] trên toàn dải tần."
  },
  {
    id: "ch04_014",
    chapter: 4,
    topic: "Năng lượng chùm tín hiệu 2D",
    source: "LectureNotes Bài tập 4.7",
    type: "sa",
    q: "Một chùm tín hiệu 8-QAM gồm 8 điểm đồng xác suất như hình vẽ: $$\\mathcal{M} = \\{(\\pm 1, \\pm 1),\\; (\\pm 3, \\pm 1)\\}.$$ Tính năng lượng trung bình trên mỗi bit $E_b$?",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-4, 4],
      yRange: [-2.5, 2.5],
      points: [
        { x: -3, y: 1, label: "" }, { x: -1, y: 1, label: "" }, { x: 1, y: 1, label: "" }, { x: 3, y: 1, label: "" },
        { x: -3, y: -1, label: "" }, { x: -1, y: -1, label: "" }, { x: 1, y: -1, label: "" }, { x: 3, y: -1, label: "" }
      ],
      caption: "Chùm tín hiệu 8 điểm {(±1, ±1), (±3, ±1)}"
    },
    ans: 2,
    tol: 0.01,
    unit: "J/bit",
    disp: "2 J/bit",
    hint: "4 điểm trong có $E=1^2+1^2=2$, 4 điểm ngoài có $E=3^2+1^2=10$. Tính $E_s$, rồi chia $k = \\log_2 8 = 3$.",
    exp: "Năng lượng ký hiệu trung bình:<br>$$E_s = \\frac{4\\times 2 + 4\\times 10}{8} = \\frac{48}{8} = 6\\,\\text{J}$$<br>Vì $m = 8 \\Rightarrow k = 3$ bit/ký hiệu:<br>$$E_b = \\frac{E_s}{3} = \\frac{6}{3} = 2\\,\\text{J/bit}$$"
  },
  {
    id: "ch04_015",
    chapter: 4,
    topic: "Khoảng cách Euclid",
    source: "LectureNotes Bài tập 4.6",
    type: "sa",
    q: "Cho hai vector tín hiệu $\\mathbf{s}_1 = (1, 1)$ và $\\mathbf{s}_2 = (-1, 1)$ trong cơ sở trực chuẩn $\\{b_1(t), b_2(t)\\}$. Tính khoảng cách Euclid $d_E(\\mathbf{s}_1, \\mathbf{s}_2)$?",
    svg: null,
    ans: 2,
    tol: 0.01,
    unit: "",
    disp: "2",
    hint: "$d_E = \\sqrt{(s_{11}-s_{21})^2 + (s_{12}-s_{22})^2}$.",
    exp: "$$d_E(\\mathbf{s}_1, \\mathbf{s}_2) = \\sqrt{(1 - (-1))^2 + (1 - 1)^2} = \\sqrt{4} = 2$$"
  },
  {
    id: "ch04_016",
    chapter: 4,
    topic: "Kiểm tra tính trực giao",
    source: "LectureNotes Bài tập 4.5",
    type: "mc",
    q: "Với chu kỳ $T$ sao cho $f_0 = n/T$ ($n$ nguyên dương), tích vô hướng giữa $s_1(t) = VP_T(t)\\cos(2\\pi f_0 t)$ và $s_2(t) = VP_T(t)\\sin(2\\pi f_0 t)$ trên $[0, T]$ bằng:",
    svg: null,
    opts: ["$V^2 T / 2$", "$V^2 T$", "$0$", "$V^2 / 2$"],
    ans: 2,
    hint: "Dùng công thức nhân đôi $\\cos\\alpha\\sin\\alpha = \\frac{1}{2}\\sin(2\\alpha)$.",
    exp: "$$\\int_0^T V^2\\cos(2\\pi f_0 t)\\sin(2\\pi f_0 t)\\,dt = \\frac{V^2}{2}\\int_0^T \\sin(4\\pi f_0 t)\\,dt = 0$$<br>Vì vậy hai sóng mang vuông pha $\\cos$ và $\\sin$ trực giao nhau trên mỗi chu kỳ $T$."
  }
];
