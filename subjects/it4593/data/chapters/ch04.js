window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[4] = [
  {
    id: "ch04_001",
    chapter: 4,
    topic: "Số chiều không gian tín hiệu",
    source: "LectureNotes Câu 4.1 · Quiz 2025.1",
    type: "mc",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ được sinh bởi chùm tín hiệu sau: $$\\begin{aligned} \\mathcal{M} = \\{ &s_1(t) = 3VP_T(t)\\cos(2\\pi f_0 t),\\; s_2(t) = VP_T(t)\\cos(2\\pi f_0 t), \\\\ &s_3(t) = -VP_T(t)\\cos(2\\pi f_0 t),\\; s_4(t) = -3VP_T(t)\\cos(2\\pi f_0 t) \\}. \\end{aligned}$$ Số chiều của không gian tín hiệu $\\mathcal{S}$ là bao nhiêu?",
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
    source: "LectureNotes Câu 4.2 · Quiz 2025.1",
    type: "mc",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ với một cơ sở trực chuẩn là $\\mathcal{B} = \\{b_1(t), b_2(t)\\}$. Năng lượng của tín hiệu $s(t) = b_1(t) + 2b_2(t)$ là bao nhiêu?",
    svg: null,
    opts: ["$5$", "$\\sqrt{5}$", "$3$", "$\\sqrt{3}$"],
    ans: 0,
    hint: "Vì $\\mathcal{B}$ trực chuẩn nên $E_s = s_1^2 + s_2^2$.",
    exp: "Tọa độ vector của $s(t)$ là $\\mathbf{s} = (1, 2)$.<br>$$E_s = \\|\\mathbf{s}\\|^2 = 1^2 + 2^2 = 5$$"
  },
  {
    id: "ch04_003",
    chapter: 4,
    topic: "Biểu diễn vector",
    source: "LectureNotes Câu 4.3 · Quiz 2025.1",
    type: "mc",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ với một cơ sở trực chuẩn là $\\mathcal{B} = \\{b_1(t), b_2(t)\\}$. Biểu diễn vector của tín hiệu $s(t) = 3b_1(t) - 4b_2(t)$ là gì?",
    svg: null,
    opts: [
      "$\\vec{s} = (4, 3)$",
      "$\\vec{s} = (-3, 4)$",
      "$\\vec{s} = (3, -4)$",
      "$\\vec{s} = (-4, -3)$"
    ],
    ans: 2,
    hint: "Tọa độ lần lượt là hệ số trước $b_1(t)$ và $b_2(t)$.",
    exp: "Tín hiệu $s(t) = 3b_1(t) + (-4)b_2(t)$ ứng với vector tọa độ $\\vec{s} = (3, -4)$."
  },
  {
    id: "ch04_004",
    chapter: 4,
    topic: "Cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.4 · Quiz 2025.1",
    type: "mc",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ được sinh bởi chùm tín hiệu sau: $$\\begin{aligned} \\mathcal{M} = \\{ &s_1(t) = VP_T(t)\\cos(2\\pi f_0 t),\\; s_2(t) = VP_T(t)\\sin(2\\pi f_0 t), \\\\ &s_3(t) = -VP_T(t)\\cos(2\\pi f_0 t),\\; s_4(t) = -3VP_T(t)\\cos(2\\pi f_0 t) \\}. \\end{aligned}$$ Biết rằng $f_0 = 1/T$. Một cơ sở trực chuẩn của không gian tín hiệu $\\mathcal{S}$ là:",
    svg: null,
    opts: [
      "$\\left\\{\\sqrt{\\dfrac{2}{T}}P_T(t)\\cos(2\\pi f_0 t),\\; \\sqrt{\\dfrac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)\\right\\}$",
      "$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; VP_T(t)\\sin(2\\pi f_0 t)\\}$",
      "$\\{P_T(t)\\cos(2\\pi f_0 t),\\; 2P_T(t)\\sin(2\\pi f_0 t)\\}$",
      "$\\{VP_T(t)\\cos(2\\pi f_0 t),\\; -VP_T(t)\\cos(2\\pi f_0 t)\\}$"
    ],
    ans: 0,
    hint: "Kiểm tra năng lượng $\\int_0^T \\cos^2(2\\pi t/T)\\,dt = T/2$.",
    exp: "Với $f_0 = 1/T$, hai hàm trực giao trên $[0, T]$ và có cùng năng lượng: $$\\int_0^T \\cos^2(2\\pi f_0 t)\\,dt = \\int_0^T \\sin^2(2\\pi f_0 t)\\,dt = \\frac{T}{2}.$$ Do đó hệ số chuẩn hóa để mỗi hàm cơ sở có năng lượng $1$ phải là $\\sqrt{2/T}$."
  },
  {
    id: "ch04_005",
    chapter: 4,
    topic: "Thuật toán Gram–Schmidt",
    source: "LectureNotes Câu 4.5 · Quiz 2025.1",
    type: "ms",
    q: "Thuật toán Gram-Schmidt có thể được sử dụng để làm gì?",
    svg: null,
    opts: [
      "Xác định số chiều của không gian tín hiệu.",
      "Tìm một cơ sở trực chuẩn của không gian tín hiệu.",
      "Tìm hệ số chiếu của tín hiệu lên các vector trong cơ sở trực chuẩn.",
      "Xây dựng một hệ tín hiệu trực chuẩn từ một hệ tín hiệu bất kỳ."
    ],
    ans: [0, 1, 3],
    hint: "Phân biệt công dụng của thuật toán Gram–Schmidt (tạo cơ sở, xác định số chiều) với phép tính tích vô hướng dùng để tìm tọa độ.",
    exp: "Thuật toán Gram–Schmidt nhận vào một hệ tín hiệu bất kỳ để xây dựng một cơ sở trực chuẩn (hệ tín hiệu trực chuẩn) của không gian tín hiệu sinh ra, đồng thời số vector khác không thu được chính là số chiều $d$ của không gian. Câu C sai vì để tìm hệ số chiếu của một tín hiệu lên cơ sở trực chuẩn đã có, ta tính trực tiếp tích vô hướng $a_j = \\int_0^T a(t)b_j(t)\\,dt$."
  },
  {
    id: "ch04_006",
    chapter: 4,
    topic: "Không gian tín hiệu",
    source: "LectureNotes Câu 4.6 · Quiz 2025.1",
    type: "ms",
    q: "Xét không gian tín hiệu $\\mathcal{S}$ được sinh bởi hệ $\\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$. Sau khi thực hiện chuẩn trực Gram-Schmidt, ta thu được cơ sở trực chuẩn $\\{\\phi_1(t), \\phi_2(t)\\}$. Trong các phát biểu dưới đây, phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "$\\mathcal{S} = \\{\\alpha_1\\phi_1(t) + \\alpha_2\\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S} = \\{\\alpha_1^2\\phi_1(t) + \\alpha_2^2\\phi_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S} = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$",
      "$\\mathcal{S} = \\{\\alpha_1 s_1(t) + \\alpha_2 s_2(t) + \\alpha_3 s_3(t) + \\alpha_4 s_4(t) \\mid \\alpha_i \\in \\mathbb{R}\\}$"
    ],
    ans: [0, 3],
    hint: "Không gian sinh bởi hệ ban đầu và không gian sinh bởi cơ sở trực chuẩn sau Gram–Schmidt trùng nhau hoàn toàn.",
    exp: "Cả A và D đều chính xác: D là định nghĩa trực tiếp của không gian tín hiệu $\\mathcal{S}$ sinh bởi $\\{s_1, s_2, s_3, s_4\\}$, còn A là biểu diễn tương đương của cùng không gian $\\mathcal{S}$ qua cơ sở trực chuẩn $\\{\\phi_1, \\phi_2\\}$. Câu B sai vì $\\alpha_i^2 \\ge 0$ không tạo ra các hệ số âm; câu C sai vì $s_1, s_2$ có thể phụ thuộc tuyến tính."
  },
  {
    id: "ch04_007",
    chapter: 4,
    topic: "Tính chất không gian tín hiệu",
    source: "LectureNotes Câu 4.7 · Quiz 2025.1",
    type: "ms",
    q: "Phát biểu nào sau đây về không gian tín hiệu là chính xác?",
    svg: null,
    opts: [
      "Mọi tín hiệu trong không gian tín hiệu đều có thể được biểu diễn dưới dạng một tổ hợp tuyến tính của các tín hiệu cơ sở.",
      "Mọi hệ tín hiệu trực chuẩn đều có thể được sử dụng làm cơ sở trực chuẩn của không gian tín hiệu.",
      "Để xác định biểu diễn vector của một tín hiệu, ta có thể chiếu tín hiệu đó lên các tín hiệu trong cơ sở trực chuẩn.",
      "Mọi hệ tín hiệu trực chuẩn đều độc lập tuyến tính."
    ],
    ans: [0, 2, 3],
    hint: "Một hệ trực chuẩn bất kỳ có thể không nằm trong $\\mathcal{S}$ hoặc thiếu số chiều.",
    exp: "Câu B sai vì một hệ trực chuẩn muốn làm cơ sở của không gian tín hiệu $\\mathcal{S}$ thì các phần tử phải thuộc $\\mathcal{S}$ và có đúng $d$ phần tử (sinh ra toàn bộ $\\mathcal{S}$). Ba phát biểu A, C, D đều đúng."
  },
  {
    id: "ch04_008",
    chapter: 4,
    topic: "Đổi cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.8 · Quiz 2025.1",
    type: "ms",
    q: "Xét một không gian tín hiệu $\\mathcal{S}$ được sinh bởi hệ tín hiệu $\\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$. Giả sử ta đã tìm được cơ sở trực chuẩn $\\{\\phi_1(t), \\phi_2(t)\\}$. Trong các hệ tín hiệu sau đây, hệ tín hiệu nào cũng có thể được sử dụng làm cơ sở trực chuẩn của không gian tín hiệu $\\mathcal{S}$?",
    svg: null,
    opts: [
      "$\\{\\phi_1(t) - \\phi_2(t),\\; \\phi_1(t) + \\phi_2(t)\\}$",
      "$\\{\\phi_1(t) - \\phi_2(t),\\; \\phi_1(t) + 2\\phi_2(t)\\}$",
      "$\\left\\{\\dfrac{1}{\\sqrt{5}}(\\phi_1(t) + 2\\phi_2(t)),\\; \\dfrac{1}{\\sqrt{5}}(2\\phi_1(t) - \\phi_2(t))\\right\\}$",
      "$\\{\\phi_2(t),\\; \\phi_1(t)\\}$"
    ],
    ans: [2, 3],
    hint: "Kiểm tra cả hai điều kiện: trực giao (tích vô hướng = 0) VÀ chuẩn đơn vị (năng lượng = 1)!",
    exp: "Hệ A trực giao nhưng năng lượng mỗi vector là $1^2 + 1^2 = 2 \\ne 1$. Hệ B không trực giao ($1 - 2 = -1 \\ne 0$). Hệ C có tích vô hướng $(2 - 2)/5 = 0$ và năng lượng mỗi hàm là $(1 + 4)/5 = 1$. Hệ D chỉ đổi thứ tự hai hàm trực chuẩn. Vậy C và D đúng."
  },
  {
    id: "ch04_009",
    chapter: 4,
    topic: "Tiến trình ergodic",
    source: "LectureNotes Câu 4.9 · Quiz 2025.1",
    type: "mc",
    q: "Xét tiến trình ngẫu nhiên $\\{X(t)\\} = \\{x_1(t), x_2(t), \\dots, x_n(t), \\dots\\}$. Tiến trình ngẫu nhiên này là tiến trình ergodic khi nào?",
    svg: null,
    opts: [
      "Mọi mẫu của tiến trình ngẫu nhiên này đều là độc lập với nhau.",
      "Các đặc trưng thống kê của tiến trình ngẫu nhiên này có thể được suy ra từ một chuỗi các mẫu đủ dài của nó.",
      "Mọi mẫu của tiến trình ngẫu nhiên này đều có cùng phân phối xác suất.",
      "Với mọi mẫu $x_n(t)$ của tiến trình, ta đều có $X_n = X$."
    ],
    ans: 1,
    hint: "Trung bình thống kê (tập hợp) $\\equiv$ trung bình theo thời gian trên một thể hiện đủ dài.",
    exp: "Tiến trình <b>ergodic</b> là tiến trình mà các đặc trưng thống kê (kỳ vọng, tự tương quan...) có thể suy ra từ trung bình theo thời gian của một chuỗi mẫu đủ dài. <i>(Lưu ý: trong bản PDF, đáp án D mất dấu gạch ngang trung bình; dù có xét $\\overline{X_n} = \\overline{X}$ thì điều đó vẫn chưa đủ định nghĩa tính ergodic cho mọi đặc trưng thống kê.)</i>"
  },
  {
    id: "ch04_010",
    chapter: 4,
    topic: "Cơ sở trực chuẩn — Năng lượng",
    source: "LectureNotes Câu 4.10 · Quiz 2025.1",
    type: "mc",
    q: "Cơ sở trực chuẩn $\\mathcal{B} = \\{b_1(t), b_2(t), \\dots, b_d(t)\\}$ của Không gian Tín hiệu có đặc điểm gì về mặt năng lượng?",
    svg: null,
    opts: [
      "Tích phân bình phương của $b_j(t)$ trên chu kỳ $T$ bằng $0$.",
      "Tích phân tích của hai tín hiệu bất kỳ $b_i(t)b_j(t)$ bằng $1$.",
      "Mỗi cơ sở $b_j(t)$ phải có năng lượng đơn vị, tức $\\int_0^T b_j^2(t)\\,dt = 1$.",
      "Tổng năng lượng của tất cả các tín hiệu cơ sở bằng $m$."
    ],
    ans: 2,
    hint: "Nhớ điều kiện trực chuẩn $\\langle b_i, b_j \\rangle = \\delta_{ij}$.",
    exp: "Trong cơ sở trực chuẩn, mỗi hàm cơ sở $b_j(t)$ có năng lượng đơn vị: $\\int_0^T b_j^2(t)\\,dt = 1$. Câu A sai (phải bằng $1$); câu B sai (với $i \\ne j$ phải bằng $0$); câu D sai (tổng năng lượng bằng số chiều $d$, không nhất thiết bằng số ký hiệu $m$)."
  },
  {
    id: "ch04_017",
    chapter: 4,
    topic: "Thuật toán Gram–Schmidt",
    source: "LectureNotes Câu 4.11 · Quiz 2025.1",
    type: "mc",
    q: "Thuật toán nào được sử dụng để xây dựng cơ sở trực chuẩn $\\mathcal{B}$ một cách tổng quát từ một chùm tín hiệu $\\mathcal{M}$ cho trước?",
    svg: null,
    opts: [
      "Thuật toán Nyquist-Shannon.",
      "Thuật toán Viterbi.",
      "Thuật toán Gram-Schmidt.",
      "Thuật toán Lượng tử hóa."
    ],
    ans: 2,
    hint: "Thuật toán kinh điển dùng phép trừ hình chiếu và chuẩn hóa để tạo cơ sở trực chuẩn.",
    exp: "Thuật toán <b>Gram–Schmidt</b> được dùng để xây dựng tổng quát một cơ sở trực chuẩn $\\mathcal{B}$ từ bất kỳ chùm tín hiệu $\\mathcal{M}$ nào có năng lượng hữu hạn."
  },
  {
    id: "ch04_011",
    chapter: 4,
    topic: "Rời rạc hóa tín hiệu",
    source: "LectureNotes Câu 4.12 · Quiz 2025.1",
    type: "mc",
    q: "Quá trình Rời rạc hóa Tín hiệu (Signal Discretization), tức ánh xạ tín hiệu liên tục $a(t)$ sang tín hiệu rời rạc $\\mathbf{a}$, được thực hiện bằng cách nào?",
    svg: null,
    opts: [
      "Tính biến đổi Fourier của tín hiệu.",
      "Nhân tín hiệu $a(t)$ với chuỗi xung Dirac.",
      "Tính hàm tự tương quan $R_s(\\tau)$.",
      "Chiếu tín hiệu $a(t)$ lên các thành phần của Cơ sở trực chuẩn $b_j(t)$ để tìm hệ số $a_j = \\int_0^T a(t)b_j(t)\\,dt$."
    ],
    ans: 3,
    hint: "Trong mô hình không gian tín hiệu, ánh xạ $a(t) \\mapsto \\mathbf{a} = (a_1, \\dots, a_d)$ thực hiện bằng phép chiếu trực giao.",
    exp: "Để rời rạc hóa tín hiệu $a(t) \\in \\mathcal{S}$ sang vector tọa độ $\\mathbf{a} = (a_1, \\dots, a_d)$, ta chiếu $a(t)$ lên từng hàm cơ sở trực chuẩn $b_j(t)$: $$a_j = \\langle a, b_j \\rangle = \\int_0^T a(t)b_j(t)\\,dt.$$"
  },
  {
    id: "ch04_018",
    chapter: 4,
    topic: "Đẳng cấu năng lượng (Parseval)",
    source: "LectureNotes Câu 4.13 · Quiz 2025.1",
    type: "mc",
    q: "Năng lượng của tín hiệu $a(t)$ trong miền liên tục ($E_{a(t)}$) và năng lượng của vector $\\mathbf{a}$ trong không gian Euclid ($E_{\\mathbf{a}}$) có mối quan hệ gì?",
    svg: null,
    opts: [
      "$E_{a(t)} = \\sqrt{E_{\\mathbf{a}}}$",
      "$E_{a(t)} = E_{\\mathbf{a}}$",
      "$E_{a(t)} = 2E_{\\mathbf{a}}$",
      "$E_{a(t)} = d\\,E_{\\mathbf{a}}$"
    ],
    ans: 1,
    hint: "Biểu diễn trên cơ sở trực chuẩn bảo toàn tích vô hướng và năng lượng (đẳng thức Parseval).",
    exp: "Biểu diễn trên cơ sở trực chuẩn bảo toàn năng lượng và khoảng cách Euclid: $$E_{a(t)} = \\int_0^T |a(t)|^2\\,dt = \\sum_{j=1}^d |a_j|^2 = E_{\\mathbf{a}}.$$"
  },
  {
    id: "ch04_012",
    chapter: 4,
    topic: "Năng lượng trên mỗi bit Eb",
    source: "LectureNotes Câu 4.14 · Quiz 2025.1",
    type: "mc",
    q: "Nếu một Chùm Tín hiệu $\\mathcal{M}$ có $m = 16$ tín hiệu và mỗi tín hiệu mang $k$ bit, năng lượng trên bit ($E_b$) được tính như thế nào? (Xét chuỗi dữ liệu nhị phân ngẫu nhiên, lý tưởng các vector nhị phân $\\mathbf{v} \\in H_k$)",
    svg: null,
    opts: [
      "$E_b = \\dfrac{E_s}{4}$",
      "$E_b = E_s$",
      "$E_b = \\dfrac{E_s}{16}$",
      "$E_b = kE_s$"
    ],
    ans: 0,
    hint: "Số bit mỗi ký hiệu là $k = \\log_2(16)$.",
    exp: "Mỗi ký hiệu trong chùm $m = 16$ mang $k = \\log_2(16) = 4$ bit nên năng lượng trung bình trên mỗi bit là $E_b = \\dfrac{E_s}{k} = \\dfrac{E_s}{4}$. <i>(Lưu ý: bản PDF hiển thị mất dấu gạch phân số ở A và C.)</i>"
  },
  {
    id: "ch04_013",
    chapter: 4,
    topic: "Mô hình kênh AWGN",
    source: "LectureNotes Câu 4.15 · Quiz 2025.1",
    type: "ms",
    q: "Mô hình kênh nhiễu trắng Gaussian (AWGN) có những đặc tính gì?",
    svg: null,
    opts: [
      "Tính tuyến tính và bất biến theo thời gian.",
      "Đáp ứng tần số lý tưởng $H(f) = 1$ (không gây suy hao).",
      "Nhiễu Gaussian $n(t)$ có tính cộng, tức $r(t) = s(t) + n(t)$.",
      "Nhiễu $n(t)$ có mật độ phổ công suất $G_n(f)$ không đều theo tần số."
    ],
    ans: [0, 1, 2],
    hint: "Từ “White” (trắng) nghĩa là mật độ phổ công suất (PSD) bằng hằng số trên mọi tần số.",
    exp: "Trong bài giảng IT4593, kênh AWGN gồm khối kênh tuyến tính bất biến lý tưởng $H(f) = 1$ cộng thêm nhiễu Gaussian trắng $n(t)$ có PSD hai phía không đổi $G_n(f) = N_0/2$ trên toàn dải tần (nên D sai). <i>(Lưu ý chính xác: riêng phần lọc $H(f)=1$ là tuyến tính bất biến, còn phép cộng nhiễu $s(t) \\mapsto s(t)+n(t)$ về mặt toán học là biến đổi affine.)</i>"
  },
  {
    id: "ch04_019",
    chapter: 4,
    topic: "Tính chất cơ sở trực chuẩn",
    source: "LectureNotes Câu 4.16 · Quiz 2025.1",
    type: "ms",
    q: "Các tính chất nào sau đây là yêu cầu đối với các tín hiệu trong Cơ sở Trực chuẩn $\\mathcal{B} = \\{b_1(t), b_2(t), \\dots, b_d(t)\\}$?",
    svg: null,
    opts: [
      "Các tín hiệu phải đôi một vuông góc nhau (trực giao), tức $\\int_0^T b_j(t)b_i(t)\\,dt = 0$.",
      "Mỗi tín hiệu phải có năng lượng đơn vị, tức $\\int_0^T b_j^2(t)\\,dt = 1$.",
      "Số phần tử $d$ phải luôn bằng số tín hiệu trong chùm $\\mathcal{M}$.",
      "Các tín hiệu cơ sở không nhất thiết phải là duy nhất khi sử dụng Thuật toán Gram-Schmidt."
    ],
    ans: [0, 1, 3],
    hint: "Nhớ rằng số chiều luôn thỏa $d \\le m$, bằng $m$ chỉ khi các tín hiệu trong $\\mathcal{M}$ độc lập tuyến tính.",
    exp: "Hệ trực chuẩn thỏa tính trực giao (A, với $i \\ne j$) và năng lượng đơn vị (B). Ngoài ra, cơ sở sinh bởi thuật toán Gram–Schmidt phụ thuộc vào thứ tự xét tín hiệu nên không duy nhất (D). Câu C sai vì luôn có $d \\le m$. <i>(Lưu ý: bản PDF ở câu A lược bỏ điều kiện $i \\ne j$.)</i>"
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
    hint: "4 điểm trong có $E = 1^2 + 1^2 = 2$, 4 điểm ngoài có $E = 3^2 + 1^2 = 10$. Tính $E_s$, rồi chia $k = \\log_2 8 = 3$.",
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
