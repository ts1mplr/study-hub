window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[7] = [
  {
    id: "ch07_001",
    chapter: 7,
    topic: "Hàm erfc(x)",
    source: "LectureNotes Bài tập 7.1",
    type: "mc",
    q: "Tại sao trong tính toán xác suất lỗi của hệ thống truyền thông với kênh AWGN chúng ta không quan tâm giá trị của hàm $\\operatorname{erfc}(x)$ với miền xác định $x \\in (-\\infty, 0)$?",
    svg: null,
    opts: [
      "Vì hàm $\\operatorname{erfc}(x)$ không xác định khi $x < 0$.",
      "Vì đối số $x$ chứa khoảng cách $d \\ge 0$ và $\\sqrt{N_0} > 0$, nên luôn $x \\ge 0$ (vùng lỗi $P_e \\le 0.5$).",
      "Vì $\\operatorname{erfc}(x) = 0$ với mọi $x < 0$.",
      "Vì nhiễu Gaussian chỉ nhận giá trị dương."
    ],
    ans: 1,
    hint: "Xét biểu thức $x = \\dfrac{d_{ij}}{2\\sqrt{N_0}}$ hoặc $x = \\sqrt{\\dfrac{E_b}{N_0}}$.",
    exp: "Trong AWGN, đối số $x = \\dfrac{d}{2\\sqrt{N_0}} \\ge 0$ luôn không âm do $d \\ge 0$ và $N_0 > 0$. Với $x \\ge 0$, $\\operatorname{erfc}(x) \\in (0, 1]$ nên $\\frac{1}{2}\\operatorname{erfc}(x) \\in (0, 0.5]$."
  },
  {
    id: "ch07_002",
    chapter: 7,
    topic: "Tính chất hàm erfc(x) & Q(x)",
    source: "LectureNotes Mục 7.4",
    type: "ms",
    q: "Chọn tất cả các tính chất <b>ĐÚNG</b> của hàm $\\operatorname{erfc}(x)$ và hàm $Q(x)$:",
    svg: null,
    opts: [
      "$\\operatorname{erfc}(0) = 1$ và $Q(0) = 0.5$.",
      "$\\lim_{x\\to+\\infty} \\operatorname{erfc}(x) = 0$.",
      "$Q(x) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{x}{\\sqrt{2}}\\right)$.",
      "$\\operatorname{erfc}(x)$ là hàm tăng đơn điệu theo $x$."
    ],
    ans: [0, 1, 2],
    hint: "Cận dưới tích phân $\\int_x^{\\infty} e^{-u^2}\\,du$ tăng thì diện tích đuôi giảm.",
    exp: "$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-u^2}\\,du$ là hàm <b>giảm đơn điệu</b>: $\\operatorname{erfc}(0) = 1$, $\\operatorname{erfc}(+\\infty) = 0$, và $Q(x) = \\frac{1}{2}\\operatorname{erfc}(x/\\sqrt{2})$."
  },
  {
    id: "ch07_003",
    chapter: 7,
    topic: "Đuôi phân phối Gaussian",
    source: "LectureNotes Bài tập 7.4",
    type: "mc",
    q: "Cho biến ngẫu nhiên có phân phối Gaussian $n \\sim \\mathcal{N}(0, \\sigma^2)$ trên kênh AWGN với phương sai nhiễu $\\sigma^2 = N_0/2$. Xác suất đuôi $\\Pr(n > a)$ ($a > 0$) có thể được viết dưới dạng hàm $\\operatorname{erfc}(\\cdot)$ là:",
    svg: null,
    opts: [
      "$\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{a}{\\sqrt{N_0}}\\right)$",
      "$\\operatorname{erfc}\\!\\left(\\dfrac{a}{\\sqrt{N_0}}\\right)$",
      "$\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{a}{\\sqrt{2N_0}}\\right)$",
      "$\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{a}{2\\sqrt{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "$\\Pr(n > a) = Q(a/\\sigma) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{a}{\\sigma\\sqrt{2}}\\right)$ với $\\sigma = \\sqrt{N_0/2}$.",
    exp: "Vì $\\sigma\\sqrt{2} = \\sqrt{N_0/2}\\cdot\\sqrt{2} = \\sqrt{N_0}$, nên:<br>$$\\Pr(n > a) = Q\\!\\left(\\frac{a}{\\sqrt{N_0/2}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$$"
  },
  {
    id: "ch07_004",
    chapter: 7,
    topic: "BER tín hiệu đối cực nhị phân",
    source: "LectureNotes Mục 7.6",
    type: "mc",
    q: "Với tín hiệu đối cực nhị phân (2-PAM / 2-PSK) trên kênh AWGN, xác suất lỗi bit (BER) theo $E_b/N_0$ là:",
    svg: null,
    opts: [
      "$P_b = \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$",
      "$P_b = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$",
      "$P_b = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{2N_0}}\\right)$",
      "$P_b = Q\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$"
    ],
    ans: 1,
    hint: "Hai ký hiệu $\\pm\\sqrt{E_b}$ cách nhau $d = 2\\sqrt{E_b}$, ngưỡng tại $0$ nên $a = d/2 = \\sqrt{E_b}$.",
    exp: "Lỗi xảy ra khi $n > \\sqrt{E_b}$ (nếu gửi $-\\sqrt{E_b}$):<br>$$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\sqrt{E_b}}{\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$$"
  },
  {
    id: "ch07_005",
    chapter: 7,
    topic: "Tín hiệu trực giao nhị phân (2-FSK)",
    source: "LectureNotes Bài tập 7.3",
    type: "mc",
    q: "Cho chùm tín hiệu gồm 2 tín hiệu trực giao $s_1(t)$ và $s_2(t)$ được định nghĩa trên chu kỳ $[0, T]$ như sau: $$\\mathcal{M} = \\left\\{ s_1(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_0 t),\\qquad s_2(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_1 t) \\right\\}$$ với ràng buộc $|f_1 - f_0| = 1/T$ ($f_0 T, f_1 T \\gg 1$) để đảm bảo tính trực giao của hai tín hiệu (lưu ý: đề gốc PDF ghi nhầm $f_2 - f_1 = 1/T$). Xét hệ thống rời rạc $\\mathbf{r} = \\mathbf{s} + \\mathbf{n}$ với $\\mathbf{s}$ là tín hiệu trực giao dạng véc-tơ rời rạc và nhiễu AWGN có phương sai $N_0/2$ trên mỗi chiều trực chuẩn. Xác suất lỗi bit $P_b$ của hệ thống là:",
    svg: null,
    opts: [
      "$P_b = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$",
      "$P_b = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{2N_0}}\\right)$",
      "$P_b = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{2E_b}{N_0}}\\right)$",
      "$P_b = \\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$"
    ],
    ans: 1,
    hint: "Hai vector $\\mathbf{s}_1 = (\\sqrt{E_b}, 0)$ và $\\mathbf{s}_2 = (0, \\sqrt{E_b})$ cách nhau $d = \\sqrt{2E_b}$.",
    exp: "Khoảng cách Euclid $d = \\sqrt{E_b + E_b} = \\sqrt{2E_b}$, nên $a = d/2 = \\sqrt{E_b/2}$:<br>$$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$$<br>(Kém tín hiệu đối cực 2-PSK đúng $3\\,\\text{dB}$!)"
  },
  {
    id: "ch07_006",
    chapter: 7,
    topic: "Chênh lệch SNR đối cực vs trực giao",
    source: "Slide Lec05 & LectureNotes Ch.7",
    type: "sa",
    q: "Để đạt cùng một mức BER trên kênh AWGN, tín hiệu nhị phân trực giao (2-FSK) cần tỷ số $E_b/N_0$ lớn hơn tín hiệu nhị phân đối cực (2-PSK/2-PAM) bao nhiêu dB?",
    svg: null,
    ans: 3.01,
    tol: 0.02,
    unit: "dB",
    disp: "3.01 dB (≈ 3 dB)",
    hint: "So sánh $\\sqrt{E_b/(2N_0)}$ với $\\sqrt{E_b/N_0}$: tỷ số tuyến tính là $2$, đổi sang dB là $10\\log_{10}(2)$.",
    exp: "Vì $(E_b/N_0)_{\\text{FSK}} = 2\\cdot(E_b/N_0)_{\\text{PSK}}$ nên chênh lệch theo dB là $10\\log_{10}(2) \\approx 3.01\\,\\text{dB}$."
  },
  {
    id: "ch07_007",
    chapter: 7,
    topic: "Tính Eb/N0 từ BER mục tiêu",
    source: "LectureNotes Bài tập 7.5",
    type: "sa",
    q: "Một hệ thống điều chế nhị phân đối cực (2-PSK/2-PAM) có xác suất lỗi bit (BER) được cho bởi công thức: $$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$ Tính giá trị $E_b/N_0$ (theo đơn vị dB) cần thiết để đạt $\\mathrm{BER} = 10^{-5}$?",
    svg: null,
    ans: 9.59,
    tol: 0.015,
    unit: "dB",
    disp: "9.59 dB",
    hint: "Dùng ngăn kéo Máy tính nhanh <code>erfc</code>/<code>Q</code> để giải phương trình $\\operatorname{erfc}(\\sqrt{E_b/N_0}) = 2\\times 10^{-5}$ rồi đổi sang dB.",
    exp: "Cần $\\operatorname{erfc}(x) = 2\\times 10^{-5} \\Rightarrow x = \\sqrt{E_b/N_0} \\approx 3.0157$.<br>Vậy $E_b/N_0 = x^2 \\approx 9.095$ (tuyến tính).<br>Đổi sang dB: $10\\log_{10}(9.095) \\approx 9.59\\,\\text{dB}$."
  },
  {
    id: "ch07_008",
    chapter: 7,
    topic: "Tính Eb/N0 từ BER mục tiêu",
    source: "LectureNotes Bài tập 7.5",
    type: "sa",
    q: "Một hệ thống điều chế nhị phân đối cực (2-PSK/2-PAM) có xác suất lỗi bit (BER) được cho bởi công thức: $$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$ Tính giá trị $E_b/N_0$ (theo đơn vị dB) cần thiết để đạt $\\mathrm{BER} = 10^{-3}$?",
    svg: null,
    ans: 6.79,
    tol: 0.02,
    unit: "dB",
    disp: "6.79 dB",
    hint: "Cần $\\operatorname{erfc}(x) = 2\\times 10^{-3} \\Rightarrow x \\approx 2.185$.",
    exp: "Từ bảng $\\operatorname{erfc}$: $\\operatorname{erfc}(2.185) \\approx 2\\times 10^{-3} \\Rightarrow E_b/N_0 = 2.185^2 \\approx 4.775$.<br>Đổi sang dB: $10\\log_{10}(4.775) \\approx 6.79\\,\\text{dB}$.<br>Nhận xét: để giảm BER từ $10^{-3}$ xuống $10^{-5}$ (100 lần) chỉ cần tăng thêm khoảng $2.8\\,\\text{dB}$."
  },
  {
    id: "ch07_009",
    chapter: 7,
    topic: "Tính BER của 2-PSK tại 10 dB",
    source: "LectureNotes Hình 7.8",
    type: "sa",
    q: "Tính xác suất lỗi bit (BER) của hệ thống 2-PSK trên kênh AWGN khi $E_b/N_0 = 10\\,\\text{dB}$? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 3.872e-6,
    tol: 0.02,
    unit: "",
    disp: "3.87e-6",
    hint: "Đổi $E_b/N_0 = 10\\,\\text{dB} \\iff E_b/N_0 = 10$ (tuyến tính), áp dụng $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$. Có thể nhập dạng khoa học như <code>1.23e-6</code>.",
    exp: "Đổi $E_b/N_0 = 10\\,\\text{dB} = 10$.<br>$$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{10}) \\approx \\frac{7.744\\times 10^{-6}}{2} \\approx 3.87\\times 10^{-6}$$"
  },
  {
    id: "ch07_010",
    chapter: 7,
    topic: "Tính BER của 2-PSK tại 0 dB",
    source: "LectureNotes Hình 7.8",
    type: "sa",
    q: "Tính xác suất lỗi bit (BER) của hệ thống 2-PSK trên kênh AWGN khi $E_b/N_0 = 0\\,\\text{dB}$? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 0.07865,
    tol: 0.02,
    unit: "",
    disp: "0.07865 (≈ 7.86%)",
    hint: "Đổi $0\\,\\text{dB} = 10^0 = 1$ (tuyến tính), áp dụng $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.",
    exp: "$$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{1}) = \\frac{0.1573}{2} \\approx 0.07865$$"
  },
  {
    id: "ch07_011",
    chapter: 7,
    topic: "SER của hệ thống 4-PAM",
    source: "LectureNotes Bài tập 7.2 & 7.7",
    type: "mc",
    q: "Một không gian tín hiệu điều chế 4-PAM gồm bốn tín hiệu đồng xác suất ($A > 0$): $$\\mathcal{M} = \\{s_1 = -3A,\\; s_2 = -A,\\; s_3 = +A,\\; s_4 = +3A\\}.$$ Hệ thống truyền thông có dạng $r = s + n$, với $s \\in \\mathcal{M}$ và nhiễu AWGN $n \\sim \\mathcal{N}(0, N_0/2)$. Dựa trên các vùng quyết định Voronoi (tiêu chuẩn ML), công thức tính xác suất lỗi ký hiệu (SER) chính xác của hệ thống là:",
    svg: {
      kind: "constellation",
      dim: 1,
      xRange: [-4, 4],
      points: [
        { x: -3, y: 0, label: "-3A" },
        { x: -1, y: 0, label: "-A" },
        { x: 1, y: 0, label: "+A" },
        { x: 3, y: 0, label: "+3A" }
      ],
      caption: "Chòm sao 4-PAM 1 chiều và các ranh giới quyết định -2A, 0, +2A"
    },
    opts: [
      "$P_e = \\dfrac{3}{4}\\operatorname{erfc}\\!\\left(\\dfrac{A}{\\sqrt{N_0}}\\right)$",
      "$P_e = \\operatorname{erfc}\\!\\left(\\dfrac{A}{\\sqrt{N_0}}\\right)$",
      "$P_e = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{A}{\\sqrt{N_0}}\\right)$",
      "$P_e = \\dfrac{3}{2}\\operatorname{erfc}\\!\\left(\\dfrac{A}{\\sqrt{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "Hai điểm biên ($\\pm 3A$) chỉ có 1 phía lỗi; hai điểm trong ($\\pm A$) có 2 phía lỗi!",
    exp: "Gọi $p = \\Pr(n > A) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.<br>- Điểm biên ($-3A, +3A$): $P(e) = p$.<br>- Điểm trong ($-A, +A$): $P(e) = 2p$.<br>Trung bình: $P_e = \\frac{1}{4}(p + 2p + 2p + p) = \\frac{3}{2}p = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },
  {
    id: "ch07_012",
    chapter: 7,
    topic: "SER của 4-PAM theo Eb/N0",
    source: "LectureNotes Bài tập 7.7",
    type: "mc",
    q: "Giả sử một hệ thống truyền thông số sử dụng điều chế 4-PAM với các mức tín hiệu đồng xác suất $\\mathcal{M} = \\{-3A,\\; -A,\\; +A,\\; +3A\\}$ ($A > 0$) qua kênh AWGN ($r = s + n$, với $n \\sim \\mathcal{N}(0, N_0/2)$). Biểu thức xác suất lỗi ký hiệu (SER) của hệ thống theo tỷ số $E_b/N_0$ và hàm $\\operatorname{erfc}(\\cdot)$ là:",
    svg: null,
    opts: [
      "$P_e = \\dfrac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{2}{5}\\cdot\\dfrac{E_b}{N_0}}\\right)$",
      "$P_e = \\dfrac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{E_b}{N_0}}\\right)$",
      "$P_e = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{4}{5}\\cdot\\dfrac{E_b}{N_0}}\\right)$",
      "$P_e = \\dfrac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\dfrac{1}{5}\\cdot\\dfrac{E_b}{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "Tính $E_s = 5A^2 \\Rightarrow E_b = E_s / 2 = 2.5A^2 \\Rightarrow A^2 = \\frac{2}{5}E_b$.",
    exp: "Vì $E_s = \\frac{9+1+1+9}{4}A^2 = 5A^2$ và $k = \\log_2 4 = 2$, ta có $E_b = 2.5A^2 \\Rightarrow A = \\sqrt{\\frac{2}{5}E_b}$.<br>Thay vào công thức SER:<br>$$P_e = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\cdot\\frac{E_b}{N_0}}\\right)$$"
  },
  {
    id: "ch07_013",
    chapter: 7,
    topic: "Quan hệ SER và BER",
    source: "LectureNotes Mục 7.1 & 7.3",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về SER ($P_e$) và BER ($P_b$):",
    svg: null,
    opts: [
      "Với điều chế nhị phân ($m = 2$, $k = 1$ bit/ký hiệu), luôn có $\\mathrm{BER} = \\mathrm{SER}$.",
      "Với điều chế $m$-ary ($k = \\log_2 m$ bit/ký hiệu), luôn có $P_b \\le P_e$ (trong điều kiện mã Gray/SNR cao: $P_b \\approx P_e / k$).",
      "Trong mọi trường hợp, BER luôn lớn hơn SER.",
      "Tăng $E_b/N_0$ làm cả SER và BER giảm nhanh theo hàm mũ."
    ],
    ans: [0, 1, 3],
    hint: "Khi 1 ký hiệu $k$ bit bị lỗi, số bit sai nằm trong khoảng từ $1$ đến $k$.",
    exp: "Khi $m=2$, 1 ký hiệu = 1 bit nên $\\mathrm{BER} = \\mathrm{SER}$. Khi $m > 2$, xác suất sai một bit cụ thể luôn nhỏ hơn hoặc bằng xác suất sai cả ký hiệu ($P_b \\le P_e$, cụ thể $P_e/k \\le P_b \\le P_e$)."
  },
  {
    id: "ch07_014",
    chapter: 7,
    topic: "Xác suất lỗi cặp (Pairwise Error)",
    source: "LectureNotes Mục 7.5",
    type: "mc",
    q: "Xác suất nhầm lẫn giữa hai ký hiệu $s_i$ và $s_j$ cách nhau khoảng cách Euclid $d = \\|\\mathbf{s}_i - \\mathbf{s}_j\\|$ trên kênh AWGN ($S_n(f) = N_0/2$) là:",
    svg: null,
    opts: [
      "$\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{d}{2\\sqrt{N_0}}\\right)$",
      "$\\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{d}{\\sqrt{N_0}}\\right)$",
      "$\\operatorname{erfc}\\!\\left(\\dfrac{d}{2\\sqrt{N_0}}\\right)$",
      "$Q\\!\\left(\\dfrac{d}{\\sqrt{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "Biến đổi giữa $Q(d/\\sqrt{2N_0})$ và $\\operatorname{erfc}$.",
    exp: "Hình chiếu nhiễu dọc theo trục nối $\\mathbf{s}_i$ và $\\mathbf{s}_j$ có phương sai $N_0/2$, ngưỡng lỗi ở khoảng cách $d/2$:<br>$$P(s_i \\to s_j) = Q\\!\\left(\\frac{d/2}{\\sqrt{N_0/2}}\\right) = Q\\!\\left(\\frac{d}{\\sqrt{2N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{N_0}}\\right)$$"
  },
  {
    id: "ch07_015",
    chapter: 7,
    topic: "Hiệu suất sử dụng phổ",
    source: "LectureNotes Mục 7.2",
    type: "mc",
    q: "Hiệu suất sử dụng phổ $\\eta$ (spectral efficiency) của một hệ thống truyền thông số có tốc độ bit $R_b$ và băng thông chiếm dụng $B$ được định nghĩa là:",
    svg: null,
    opts: [
      "$\\eta = R_b \\cdot B$ [bps·Hz]",
      "$\\eta = \\dfrac{R_b}{B}$ [bps/Hz]",
      "$\\eta = \\dfrac{B}{R_b}$ [Hz/bps]",
      "$\\eta = \\dfrac{E_b}{N_0}$ [dB]"
    ],
    ans: 1,
    hint: "Hiệu suất phổ đo số bit truyền được trong 1 giây trên mỗi 1 Hz băng thông.",
    exp: "Hiệu suất phổ $\\eta = \\dfrac{R_b}{B}$ có đơn vị <b>bps/Hz</b> (bits/s/Hz)."
  },
  {
    id: "ch07_016",
    chapter: 7,
    topic: "Đường cong BER 4-PAM tại 10 dB",
    source: "LectureNotes Bài tập 7.7",
    type: "sa",
    q: "Giả sử một hệ thống truyền thông số sử dụng điều chế 4-PAM với các mức tín hiệu $\\{-3A, -A, +A, +3A\\}$ qua kênh AWGN. Khi $E_b/N_0 = 10\\,\\text{dB}$, tính xác suất lỗi ký hiệu (SER) của hệ thống? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 0.003508,
    tol: 0.02,
    unit: "",
    disp: "3.51e-3 (≈ 0.00351)",
    hint: "Dùng công thức $P_e = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right)$. Có thể nhập dạng khoa học như <code>1.23e-3</code>.",
    exp: "Đổi $E_b/N_0 = 10\\,\\text{dB} = 10$.<br>$$P_e = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\cdot 10}\\right) = \\frac{3}{4}\\operatorname{erfc}(2) \\approx 0.75 \\times 4.6777\\times 10^{-3} \\approx 3.51\\times 10^{-3}$$"
  },
  {
    id: "ch07_017",
    chapter: 7,
    topic: "SER từ chuỗi bit",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Cho hệ thống có chòm sao điều chế $\\mathcal{M} = \\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$ (2 bit/ký hiệu), với chuỗi bit phát và chuỗi bit thu lần lượt là: $$\\mathbf{u}_T = (00011011), \\qquad \\mathbf{u}_R = (01011110).$$ Xác suất lỗi ký hiệu (SER) là:",
    svg: null,
    opts: ["$\\frac{3}{4}$", "$\\frac{3}{8}$", "$\\frac{1}{4}$", "$\\frac{5}{8}$"],
    ans: 0,
    hint: "Tách từng cặp 2 bit để so sánh số ký hiệu nhận sai trên tổng 4 ký hiệu.",
    exp: "4 ký hiệu phát: $(00, 01, 10, 11)$; 4 ký hiệu thu: $(01, 01, 11, 10)$. Có 3 ký hiệu sai (thứ 1, 3, 4), nên $\\mathrm{SER} = 3/4$. (Lưu ý: $\\mathrm{BER} = 3/8$.)"
  },
  {
    id: "ch07_018",
    chapter: 7,
    topic: "Đối cực vs Trực giao",
    source: "Quiz 20251 · Ch.7",
    type: "ms",
    q: "Cho hai biểu thức xác suất lỗi bit: $$\\begin{aligned} P_b(e)\\big|_{\\text{orthogonal}} &= \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right), \\\\ P_b(e)\\big|_{\\text{antipodal}} &= \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\end{aligned}$$ Những phát biểu nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Cố định BER, hệ thống với không gian tín hiệu trực giao sẽ yêu cầu $\\frac{E_b}{N_0}$ bằng 2 lần so với hệ thống với không gian tín hiệu đối cực.",
      "Cố định $\\frac{E_b}{N_0}$, hệ thống với không gian tín hiệu đối cực sẽ có xác suất lỗi bit lớn hơn so với hệ thống với không gian tín hiệu trực giao.",
      "Cố định $\\frac{E_b}{N_0}$, hệ thống với không gian tín hiệu đối cực sẽ có xác suất lỗi bit thấp hơn so với hệ thống với không gian tín hiệu trực giao.",
      "Cố định BER, hệ thống với không gian tín hiệu trực giao sẽ yêu cầu $\\frac{E_b}{N_0}$ bằng một nửa so với hệ thống với không gian tín hiệu đối cực."
    ],
    ans: [0, 2],
    hint: "Hàm $\\operatorname{erfc}(x)$ nghịch biến chặt trên $\\mathbb{R}$.",
    exp: "Để cùng BER, cần $\\frac{(E_b/N_0)_{\\text{orth}}}{2} = (E_b/N_0)_{\\text{ant}} \\Rightarrow$ trực giao cần $E_b/N_0$ gấp 2 lần (+3 dB). Ở cùng $E_b/N_0$, đối cực có đối số lớn hơn $\\sqrt{2}$ lần nên BER thấp hơn."
  },
  {
    id: "ch07_019",
    chapter: 7,
    topic: "Hàm lỗi bù erfc",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Công thức tính hàm lỗi bù $\\operatorname{erfc}(x)$ là:",
    svg: null,
    opts: [
      "$\\frac{1}{\\sqrt{2\\pi\\sigma^2}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$",
      "$\\frac{2}{\\sqrt{\\pi}} \\int_x^{\\infty} e^{-z^2}\\,dz$",
      "$\\frac{1}{\\sqrt{\\pi}} \\int_{-x}^{\\infty} e^{-z^2}\\,dz$",
      "$\\frac{1}{\\sqrt{\\pi\\sigma^2}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$"
    ],
    ans: 1,
    hint: "Nhớ rằng $\\operatorname{erfc}(0) = 1$ và $\\operatorname{erfc}(x) = 1 - \\operatorname{erf}(x)$.",
    exp: "Theo định nghĩa, $\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_x^{\\infty} e^{-z^2}\\,dz$, thỏa mãn $\\operatorname{erfc}(0) = 1$ và $\\operatorname{erfc}(+\\infty) = 0$."
  },
  {
    id: "ch07_020",
    chapter: 7,
    topic: "Công thức xác suất lỗi ký hiệu",
    source: "Quiz 20251 · Ch.7",
    type: "ms",
    q: "Công thức tính xác suất lỗi ký hiệu $P_s(e)$ là (giả sử tất cả $m$ ký hiệu $s_i$ đều có xác suất xuất hiện như nhau, tức $P(s_T = s_i) = 1/m$):",
    svg: null,
    opts: [
      "$P_s(e) = \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)\\,P(s_T = s_i)$",
      "$P_s(e) = \\frac{1}{m} \\sum_{i=1}^{m} P_s(e \\mid s_T = s_i)$",
      "$P_s(e) = P(s_R \\neq s_T \\mid s_T = s_i)$",
      "$P_s(e) = \\sum_{j \\neq i} P(\\rho \\in V(s_j) \\mid s_T = s_i)$"
    ],
    ans: [0, 1],
    hint: "Phân biệt xác suất lỗi toàn phần $P_s(e)$ với xác suất lỗi có điều kiện $P_s(e \\mid s_T = s_i)$.",
    exp: "A là công thức xác suất toàn phần; B là trường hợp các ký hiệu đồng xác suất $1/m$. C và D chỉ là xác suất lỗi có điều kiện khi đã biết ký hiệu phát là $s_i$."
  },
  {
    id: "ch07_021",
    chapter: 7,
    topic: "Xác suất lỗi 2-PAM",
    source: "Quiz 20251 · Ch.7",
    type: "ms",
    q: "Tính xác suất lỗi của hệ thống biết hệ thống có chòm sao điều chế (với $P_T(t) = 1$ trên $[0, T]$ và bằng $0$ ngoài $[0, T]$): $$\\mathcal{M} = \\{s_1(t) = 5 P_T(t),\\; s_2(t) = -5 P_T(t)\\}.$$ Nhiễu chiếu lên cơ sở tuân theo phân phối Gaussian $n \\sim \\mathcal{N}(0, N_0)$ (phương sai $\\sigma^2 = N_0$). Những phát biểu nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "$P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$",
      "$P_b(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$",
      "$P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25}{2N_0}}\\right)$"
    ],
    ans: [0, 1],
    hint: "Chú ý phương sai nhiễu đề cho là $\\sigma^2 = N_0$ (không phải $N_0/2$) và $E_s = 25T$.",
    exp: "Năng lượng $E_s = \\int_0^T 5^2\\,dt = 25T$, khoảng cách $d = 2\\sqrt{25T}$, phương sai $\\sigma^2 = N_0$. Vì $m=2$ nên $P_b = P_s = Q\\!\\left(\\frac{d}{2\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{2}\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{25T}{2N_0}}\\right)$."
  },
  {
    id: "ch07_022",
    chapter: 7,
    topic: "Hàm mật độ Gaussian",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Cho biến ngẫu nhiên Gaussian $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ (kỳ vọng $\\mu$, độ lệch chuẩn $\\sigma$; đề gốc ký hiệu $\\mathcal{N}(\\mu, \\sigma)$). Trong những phát biểu sau đây, phát biểu nào là đúng về hàm mật độ xác suất (pdf) của $X$?",
    svg: null,
    opts: [
      "Hàm mật độ xác suất của $X$ được cho bởi $f_X(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$.",
      "Hàm mật độ xác suất của $X$ có giá trị lớn nhất tại $x = \\mu + \\sigma$.",
      "Hàm mật độ xác suất của $X$ là một hàm đa thức bậc hai.",
      "Hàm mật độ xác suất của $X$ không phụ thuộc vào giá trị của $\\sigma$."
    ],
    ans: 0,
    hint: "PDF Gaussian đối xứng qua $x = \\mu$ và đạt cực đại tại đó.",
    exp: "PDF chuẩn có dạng chuông $f_X(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$, đạt cực đại tại $x = \\mu$."
  },
  {
    id: "ch07_023",
    chapter: 7,
    topic: "Xác suất đuôi Gaussian",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Cho hàm $\\operatorname{erfc}(x)$ được định nghĩa như sau: $$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}} \\int_x^{\\infty} e^{-t^2}\\,dt.$$ Xét biến ngẫu nhiên Gaussian $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$ (kỳ vọng $\\mu$, độ lệch chuẩn $\\sigma$; đề gốc ký hiệu $\\mathcal{N}(\\mu, \\sigma)$). Xác suất $P(X > x)$ được biểu diễn như thế nào dưới dạng hàm $\\operatorname{erfc}(\\cdot)$?",
    svg: null,
    opts: [
      "$P(X > x) = \\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$P(X > x) = 1 - \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$P(X > x) = 1 - \\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$",
      "$P(X > x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$"
    ],
    ans: 3,
    hint: "Đổi biến $z = \\frac{t - \\mu}{\\sigma\\sqrt{2}}$ trong tích phân $P(X > x) = \\int_x^{\\infty} f_X(t)\\,dt$.",
    exp: "Đặt $z = \\frac{t-\\mu}{\\sigma\\sqrt{2}} \\Rightarrow dt = \\sigma\\sqrt{2}\\,dz$, ta thu được $P(X > x) = \\frac{1}{\\sqrt{\\pi}}\\int_{(x-\\mu)/(\\sigma\\sqrt{2})}^{\\infty} e^{-z^2}\\,dz = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x-\\mu}{\\sigma\\sqrt{2}}\\right)$."
  },
  {
    id: "ch07_024",
    chapter: 7,
    topic: "Xác suất lỗi 4-PAM",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn một chiều ($d = 1$) gồm bốn tín hiệu ($m = 4$), đối xứng qua gốc tọa độ: $$\\overline{\\mathcal{M}} = \\{s_1 = -3\\alpha,\\; s_2 = -\\alpha,\\; s_3 = \\alpha,\\; s_4 = 3\\alpha\\},$$ trong đó $\\alpha > 0$. Khi gửi tín hiệu $s_T \\in \\overline{\\mathcal{M}}$ qua kênh AWGN với mật độ phổ công suất nhiễu $N_0/2$, nhận được tín hiệu $r = s_T + n$, trong đó $n$ là nhiễu Gaussian với phương sai $\\sigma^2 = N_0/2$. Sử dụng tiêu chuẩn ML, xác suất lỗi ký hiệu $P_s(e)$ được biểu diễn dưới dạng hàm của $\\alpha$ và $N_0$ là bao nhiêu?",
    svg: null,
    opts: [
      "$P_s(e) = 2\\operatorname{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$",
      "$P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$",
      "$P_s(e) = 3\\operatorname{erfc}\\!\\left(\\frac{2\\alpha}{\\sqrt{N_0}}\\right)$"
    ],
    ans: 2,
    hint: "Dùng công thức $m$-PAM: $P_s(e) = \\frac{m-1}{m}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
    exp: "Hai điểm biên có 1 phía lỗi, hai điểm giữa có 2 phía lỗi (nửa khoảng cách là $\\alpha$). Trung bình $P_s(e) = \\frac{2\\cdot 1 + 2\\cdot 2}{4}\\cdot\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$."
  },
  {
    id: "ch07_025",
    chapter: 7,
    topic: "Xác suất lỗi 16-PAM",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn một chiều ($d = 1$) gồm 16 tín hiệu ($m = 16$), đối xứng qua gốc tọa độ: $$\\overline{\\mathcal{M}} = \\{s_k = (2k - 1 - m)\\alpha,\\; k = 1, 2, \\dots, m\\},$$ trong đó $\\alpha > 0$. Khi gửi tín hiệu $s_T \\in \\overline{\\mathcal{M}}$ qua kênh AWGN với mật độ phổ công suất nhiễu $N_0/2$, nhận được $r = s_T + n$, với $n$ là nhiễu Gaussian có phương sai $\\sigma^2 = N_0/2$. Sử dụng tiêu chuẩn ML, xác suất lỗi ký hiệu $P_s(e)$ dưới dạng hàm của tỉ số $E_b/N_0$ là bao nhiêu?",
    svg: null,
    opts: [
      "$P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right)$",
      "$P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$",
      "$P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{85N_0}}\\right)$",
      "$P_s(e) = \\frac{15}{8}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{4E_b}{5N_0}}\\right)$"
    ],
    ans: 1,
    hint: "Tính $E_s = \\frac{m^2 - 1}{3}\\alpha^2$ và $E_b = E_s / \\log_2 m$ với $m = 16$.",
    exp: "Với $m = 16, k = 4$: $E_s = \\frac{256-1}{3}\\alpha^2 = 85\\alpha^2$, $E_b = \\frac{85}{4}\\alpha^2 \\Rightarrow \\alpha^2 = \\frac{4E_b}{85}$. Do đó $P_s(e) = \\frac{15}{16}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right) = \\frac{15}{16}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{4E_b}{85N_0}}\\right)$."
  },
  {
    id: "ch07_026",
    chapter: 7,
    topic: "Xác suất lỗi 4-PSK",
    source: "Quiz 20251 · Ch.7",
    type: "mc",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn hai chiều ($d = 2$) gồm bốn tín hiệu ($m = 4$), được biểu diễn như sau: $$\\overline{\\mathcal{M}} = \\{s_1 = (\\alpha, 0),\\; s_2 = (0, \\alpha),\\; s_3 = (-\\alpha, 0),\\; s_4 = (0, -\\alpha)\\},$$ trong đó $\\alpha > 0$. Khi gửi tín hiệu $s_T \\in \\overline{\\mathcal{M}}$ qua kênh AWGN với mật độ phổ công suất nhiễu $N_0/2$, nhận được $r = s_T + n$, với $n$ là nhiễu Gaussian có phương sai $\\sigma^2 = N_0/2$ trên mỗi trục. Sử dụng tiêu chuẩn ML, xác suất lỗi ký hiệu $P_s(e)$ biểu diễn dưới dạng hàm của tỉ số $E_b/N_0$ là bao nhiêu khi $E_b/N_0 \\to +\\infty$?",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.8, 1.8],
      yRange: [-1.8, 1.8],
      points: [
        { x: 1, y: 0, label: "s₁ (α,0)" },
        { x: 0, y: 1, label: "s₂ (0,α)" },
        { x: -1, y: 0, label: "s₃ (-α,0)" },
        { x: 0, y: -1, label: "s₄ (0,-α)" }
      ],
      boundaries: [[-1.6, -1.6, 1.6, 1.6], [-1.6, 1.6, 1.6, -1.6]],
      caption: "Chòm sao 4-PSK trên hai trục tọa độ và ranh giới Voronoi"
    },
    opts: [
      "$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{3}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx 2\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "Tính $E_s = \\alpha^2$, $E_b = E_s/2$, $d_{\\min} = \\sqrt{2}\\alpha$ và số láng giềng gần nhất $A_{\\min} = 2$.",
    exp: "Ta có $E_s = \\alpha^2, E_b = \\alpha^2/2, d_{\\min} = \\sqrt{2}\\alpha = 2\\sqrt{E_b}$ và mỗi điểm có $A_{\\min} = 2$ láng giềng gần nhất. Suy ra $P_s(e) \\approx \\frac{A_{\\min}}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$."
  }
];
