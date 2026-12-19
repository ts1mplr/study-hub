window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[6] = [
  {
    id: "ch06_001",
    chapter: 6,
    topic: "Bộ lọc phối hợp (Matched Filter)",
    source: "LectureNotes Câu 6.1",
    type: "mc",
    q: "Với tín hiệu thu $r(t) = s(t) + n(t)$ trong kênh AWGN ($S_n(f) = N_0/2$), để tối đa hóa SNR tại thời điểm lấy mẫu $t = T$, đáp ứng xung $h(t)$ của bộ lọc phối hợp phải có dạng:",
    svg: null,
    opts: [
      "$h(t) = s^*(T - t)$ (đảo thời gian, liên hợp phức và dịch $T$).",
      "$h(t) = s(t)$.",
      "$h(t) = \\delta(t)$.",
      "$h(t) = c$ (hằng số)."
    ],
    ans: 0,
    hint: "Với tín hiệu thực, $h(t) = s(T - t)$.",
    exp: "Theo bất đẳng thức Cauchy–Schwarz, đáp ứng xung tối ưu SNR tại $t = T$ là $h(t) = k\\,s^*(T - t)$ (thường chọn $k = 1$)."
  },
  {
    id: "ch06_002",
    chapter: 6,
    topic: "Tính chất bộ lọc phối hợp",
    source: "LectureNotes Câu 6.2",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về bộ lọc phối hợp (Matched Filter):",
    svg: null,
    opts: [
      "Bộ lọc phối hợp là một hệ thống tuyến tính bất biến (LTI).",
      "Có thể dùng để tính hình chiếu trực giao của tín hiệu thu $r(t)$ lên các hàm cơ sở trực chuẩn.",
      "Loại bỏ hoàn toàn 100% nhiễu ra khỏi tín hiệu nhận được.",
      "Tối đa hóa tỷ số SNR tại thời điểm lấy mẫu quyết định $t = T$ trong kênh AWGN."
    ],
    ans: [0, 1, 3],
    hint: "Không có bộ lọc nào loại bỏ hoàn toàn nhiễu trắng trải trên toàn dải tần.",
    exp: "Bộ lọc phối hợp là hệ LTI dùng để tính phép chiếu trực giao và tối đa hóa SNR tại $t = T$ trong AWGN. Nó chỉ nén phương sai nhiễu tối ưu chứ không loại bỏ hoàn toàn nhiễu."
  },
  {
    id: "ch06_003",
    chapter: 6,
    topic: "Hệ LTI & Tích chập",
    source: "LectureNotes Câu 6.3",
    type: "ms",
    q: "Với hệ LTI có đáp ứng xung $h(t)$ và đầu vào $x(t)$, những công thức nào dưới đây biểu diễn đúng đầu ra $y(t)$?",
    svg: null,
    opts: [
      "$\\int_{-\\infty}^{+\\infty} x(t)h(T - t)\\,dt$",
      "$\\int_{-\\infty}^{+\\infty} x(\\tau)h(t - \\tau)\\,d\\tau$",
      "$\\int_{-\\infty}^{+\\infty} x(t - \\tau)h(\\tau)\\,d\\tau$",
      "$\\int_{-\\infty}^{+\\infty} x(t - \\tau)h(t + \\tau)\\,d\\tau$"
    ],
    ans: [1, 2],
    hint: "Phép tích chập $(x * h)(t)$ có tính giao hoán.",
    exp: "Đầu ra hệ LTI là tích chập $y(t) = (x*h)(t) = \\int x(\\tau)h(t-\\tau)\\,d\\tau = \\int x(t-\\tau)h(\\tau)\\,d\\tau$."
  },
  {
    id: "ch06_004",
    chapter: 6,
    topic: "Tính chất tích chập",
    source: "LectureNotes Câu 6.4",
    type: "ms",
    q: "Chọn tất cả các tính chất <b>ĐÚNG</b> của phép toán tích chập $(x * y)(t)$:",
    svg: null,
    opts: [
      "Tính giao hoán: $x(t) * y(t) = y(t) * x(t)$.",
      "Tính kết hợp: $x(t) * [y(t) * z(t)] = [x(t) * y(t)] * z(t)$.",
      "Tính phân phối: $x(t) * [y(t) + z(t)] = x(t)*y(t) + x(t)*z(t)$.",
      "Phần tử đơn vị: $x(t) * \\delta(t) = x(t)$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Tích chập tương ứng với phép nhân trong miền tần số.",
    exp: "Cả 4 tính chất (giao hoán, kết hợp, phân phối và phần tử đơn vị $\\delta(t)$) đều ĐÚNG cho phép tích chập."
  },
  {
    id: "ch06_005",
    chapter: 6,
    topic: "Nhược điểm bộ lọc phối hợp",
    source: "LectureNotes Câu 6.5",
    type: "ms",
    q: "Những nhận định nào sau đây là hạn chế/nhược điểm của bộ lọc phối hợp (MF)?",
    svg: null,
    opts: [
      "Yêu cầu phải biết trước dạng sóng của tín hiệu đã truyền.",
      "Có thể không còn tối ưu trong môi trường nhiễu không trắng (nhiễu màu) hoặc fading.",
      "Không thể tối ưu hóa SNR trong kênh AWGN.",
      "Phức tạp về tính toán khi dạng xung phức tạp hoặc băng thông rất rộng."
    ],
    ans: [0, 1, 3],
    hint: "MF sinh ra ĐỂ tối ưu SNR trong kênh AWGN.",
    exp: "Câu C sai vì MF tối ưu tuyệt đối SNR trong kênh AWGN. Các hạn chế thực tế gồm: phải biết trước dạng xung/pha/thời gian, giảm hiệu năng trong nhiễu màu/fading và tốn tài nguyên khi triển khai xung phức tạp."
  },
  {
    id: "ch06_006",
    chapter: 6,
    topic: "Thiết kế đáp ứng xung MF",
    source: "LectureNotes Câu 6.6",
    type: "mc",
    q: "Cho xung tam giác $s(t) = t$ với $0 \\le t < 1$ (và bằng $0$ ở ngoài). Đáp ứng xung $h(t)$ của bộ lọc phối hợp nhân quả (lấy mẫu tại $T = 1$) là:",
    svg: {
      kind: "transform",
      title: "s(t) & h(t)",
      xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.3,
      series: [
        { label: "s(t) = t", color: "primary", points: [[-0.2, 0], [0, 0], [1, 1], [1, 0], [1.3, 0]] },
        { label: "h(t) = 1-t", color: "bad", dashed: true, points: [[-0.2, 0], [0, 0], [0, 1], [1, 0], [1.3, 0]] }
      ],
      caption: "Xung đầu vào s(t) = t (xanh) và bộ lọc phối hợp h(t) = s(1-t) = 1-t (đỏ nét đứt)"
    },
    opts: [
      "$h(t) = t,\\; 0 \\le t < 1$",
      "$h(t) = 1 - t,\\; 0 \\le t < 1$",
      "$h(t) = -t,\\; 0 \\le t < 1$",
      "$h(t) = t - 1,\\; 0 \\le t < 1$"
    ],
    ans: 1,
    hint: "Thay $t$ bằng $T - t = 1 - t$ vào biểu thức của $s(t)$.",
    exp: "Với $T = 1$: $h(t) = s(1 - t) = 1 - t$ trên khoảng $0 \\le 1 - t < 1 \\iff 0 < t \\le 1$ (bằng $0$ ở ngoài)."
  },
  {
    id: "ch06_007",
    chapter: 6,
    topic: "SNR cực đại đầu ra MF",
    source: "LectureNotes Câu 6.7",
    type: "mc",
    q: "Cho xung chữ nhật $s(t) = A$ trên $[0, T)$ và bằng $0$ ở ngoài, truyền qua kênh AWGN có mật độ phổ hai phía $N_0/2$. Tỷ số $\\mathrm{SNR}$ cực đại tại đầu ra bộ lọc phối hợp tại $t = T$ là:",
    svg: null,
    opts: ["$\\dfrac{2A^2 T}{N_0}$", "$\\dfrac{A^2 T}{N_0}$", "$\\dfrac{A^2}{N_0 T}$", "$\\dfrac{A^2 T^2}{N_0}$"],
    ans: 0,
    hint: "Dùng $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ với $E_s = \\int_0^T A^2\\,dt = A^2 T$.",
    exp: "Năng lượng tín hiệu $E_s = A^2 T$.<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$$"
  },
  {
    id: "ch06_008",
    chapter: 6,
    topic: "Bộ thu không gian tín hiệu",
    source: "LectureNotes Câu 6.8 & 6.9",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về bộ thu theo không gian tín hiệu với cơ sở trực chuẩn $\\mathcal{B} = \\{b_j(t)\\}_{j=1}^d$:",
    svg: null,
    opts: [
      "Thực hiện $d$ phép chiếu $r(t)$ lên $d$ hàm cơ sở để thu được vector $\\mathbf{r} = (r_1, \\dots, r_d)$.",
      "Mỗi phép chiếu có thể thực hiện bằng bộ tích phân $\\int_0^T r(t)b_j(t)\\,dt$ hoặc bộ lọc phối hợp.",
      "Bộ quyết định ML chọn tín hiệu có khoảng cách Euclid nhỏ nhất tới $\\mathbf{r}$.",
      "Là cấu trúc bộ thu tối ưu trong kênh AWGN."
    ],
    ans: [0, 1, 2, 3],
    hint: "Xem lại kiến trúc tổng quát Chương 6.",
    exp: "Cả 4 khẳng định đều ĐÚNG: bộ thu chiếu lên $d$ cơ sở (bằng bộ tích phân hoặc MF), tạo vector $\\mathbf{r}$, rồi quyết định theo khoảng cách Euclid (ML trong AWGN)."
  },
  {
    id: "ch06_009",
    chapter: 6,
    topic: "Bộ thu tương quan (Correlator)",
    source: "LectureNotes Câu 6.10",
    type: "mc",
    q: "Trong bộ thu tương quan cho $m$ tín hiệu $s_i(t)$ (có thể có năng lượng $E_{s_i}$ khác nhau) trên kênh AWGN, quy tắc quyết định ML đúng là:",
    svg: null,
    opts: [
      "$s_R = \\arg\\max_{s_i\\in\\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt - \\dfrac{1}{2}E_{s_i}\\right)$",
      "$s_R = \\arg\\max_{s_i\\in\\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt + E_{s_i}\\right)$",
      "$s_R = \\arg\\min_{s_i\\in\\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt - \\dfrac{1}{2}E_{s_i}\\right)$",
      "$s_R = \\arg\\max_{s_i\\in\\mathcal{M}} E_{s_i}$"
    ],
    ans: 0,
    hint: "Khai triển $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2 = \\|\\mathbf{r}\\|^2 - 2\\langle\\mathbf{r},\\mathbf{s}_i\\rangle + E_{s_i}$!",
    exp: "Cực tiểu hóa $\\|\\mathbf{r}\\|^2 - 2\\langle\\mathbf{r}, \\mathbf{s}_i\\rangle + E_{s_i}$ tương đương cực đại hóa $\\langle\\mathbf{r}, \\mathbf{s}_i\\rangle - \\frac{1}{2}E_{s_i}$."
  },
  {
    id: "ch06_010",
    chapter: 6,
    topic: "Quyết định ML tại bộ thu tương quan",
    source: "LectureNotes Bài tập 6.6",
    type: "mc",
    q: "Một bộ thu tương quan dùng $m = 3$ tín hiệu có năng lượng $E_{s_1} = 1,\\; E_{s_2} = 2,\\; E_{s_3} = 1.5$. Nếu giá trị tương quan đo được là $R_{\\rho,s_1} = 0.9,\\; R_{\\rho,s_2} = 1.5,\\; R_{\\rho,s_3} = 1.0$, bộ thu ML chọn tín hiệu nào?",
    svg: null,
    opts: ["$s_1$", "$s_2$", "$s_3$", "Không xác định được"],
    ans: 1,
    hint: "Tính $M_i = R_{\\rho, s_i} - E_{s_i}/2$ cho từng tín hiệu!",
    exp: "- $M_1 = 0.9 - 1/2 = 0.40$<br>- $M_2 = 1.5 - 2/2 = 0.50$ (lớn nhất)<br>- $M_3 = 1.0 - 1.5/2 = 0.25$<br>Vậy bộ thu ML chọn <b>$s_2$</b>."
  },
  {
    id: "ch06_011",
    chapter: 6,
    topic: "Bộ thu cho chuỗi ký hiệu & đồng bộ",
    source: "LectureNotes Câu 6.11",
    type: "ms",
    q: "Khi mở rộng bộ thu xử lý liên tiếp nhiều chu kỳ ký hiệu $T$, chọn tất cả các phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Ở chu kỳ thứ $n$, cần dùng cơ sở trực chuẩn dịch đi $nT$ so với gốc.",
      "Đầu ra bộ lọc phối hợp được lấy mẫu tại các thời điểm đồng bộ $t = (n+1)T$ (hoặc $nT$ tùy gốc).",
      "Đồng bộ ký hiệu yêu cầu khôi phục chính xác tốc độ ký hiệu $R = 1/T$ và pha lấy mẫu.",
      "Lấy mẫu lệch thời điểm làm giảm SNR, gây sai lệch $\\rho_j[n]$ và có thể phát sinh ISI."
    ],
    ans: [0, 1, 2, 3],
    hint: "Đồng bộ thời gian là yếu tố sống còn trong bộ thu số.",
    exp: "Cả 4 phát biểu đều ĐÚNG trong thiết kế bộ thu chuỗi ký hiệu theo thời gian."
  },
  {
    id: "ch06_012",
    chapter: 6,
    topic: "So sánh MF và Correlator",
    source: "LectureNotes Câu 6.12 & Mục 6.6",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> khi so sánh bộ lọc phối hợp (MF) và bộ thu tương quan (Correlator):",
    svg: null,
    opts: [
      "Về toán học, hai cấu trúc hoàn toàn tương đương nhau tại thời điểm lấy mẫu $t = T$ và cùng tối ưu ML trong AWGN.",
      "Bộ thu không gian tín hiệu dùng MF cần $d$ bộ lọc phối hợp; Correlator trực tiếp cần $m$ bộ tương quan ($m \\ge d$).",
      "Bộ thu tương quan luôn cần ít nhánh xử lý hơn bộ thu dùng cơ sở trực chuẩn.",
      "MF yêu cầu biết trước dạng sóng, pha và thời điểm lấy mẫu."
    ],
    ans: [0, 1, 3],
    hint: "So sánh số nhánh $d$ (số chiều không gian) và $m$ (số ký hiệu trong chùm).",
    exp: "Câu C sai vì thường $m \\ge d$ (ví dụ 16-QAM có $m=16$ nhưng $d=2$), nên dùng cơ sở trực chuẩn với MF chỉ cần $d$ nhánh thay vì $m$ nhánh."
  },
  {
    id: "ch06_013",
    chapter: 6,
    topic: "Tính phép chiếu qua MF",
    source: "LectureNotes Câu 6.13",
    type: "mc",
    q: "Hệ thống dùng cơ sở trực chuẩn $b(t) = \\dfrac{1}{\\sqrt{T}}P_T(t)$ trên $[0, T]$. Nếu tín hiệu phát là $s_1(t) = 5P_T(t)$ (không có nhiễu), giá trị phép chiếu $r_1$ tại $t = T$ là:",
    svg: null,
    opts: ["$r_1 = 1/\\sqrt{5}$", "$r_1 = 5/\\sqrt{10}$", "$r_1 = 5\\sqrt{T}$", "$r_1 = 5$"],
    ans: 2,
    hint: "Tính tích phân $\\int_0^T s_1(t) b(t)\\,dt$.",
    exp: "$$r_1 = \\int_0^T 5 \\cdot \\frac{1}{\\sqrt{T}}\\,dt = \\frac{5T}{\\sqrt{T}} = 5\\sqrt{T}$$"
  },
  {
    id: "ch06_014",
    chapter: 6,
    topic: "Đầu ra MF cho xung chữ nhật",
    source: "LectureNotes Câu 6.15",
    type: "mc",
    q: "Cho xung chữ nhật $\\rho(t) = A$ với $0 \\le t \\le T$ ($0$ ở ngoài) đi qua bộ lọc phối hợp $h(t) = \\rho(T - t)$. Đầu ra $y(t) = (\\rho * h)(t)$ có dạng:",
    svg: {
      kind: "transform",
      title: "y(t)",
      xMin: -0.3, xMax: 2.3, yMin: -0.2, yMax: 1.3,
      series: [
        { label: "y(t) tam giác", color: "primary", points: [[-0.2, 0], [0, 0], [1, 1], [2, 0], [2.2, 0]] }
      ],
      caption: "Dạng xung tam giác chuẩn hóa (đỉnh A²T tại t = T) ở đầu ra MF"
    },
    opts: [
      "$y(t) = A^2 t$ trên $[0, T]$ và $A^2 T$ trên $(T, 2T]$",
      "$y(t) = A^2 t$ trên $[0, T]$ và $A^2(T - t)$ trên $(T, 2T]$",
      "$y(t) = A^2 t$ trên $[0, T]$ và $A^2(2T - t)$ trên $(T, 2T]$",
      "$y(t) = A^2 t$ trên $[0, T]$ và $A^2(t - T)$ trên $(T, 2T]$"
    ],
    ans: 2,
    hint: "Tích chập của hai xung chữ nhật bằng nhau là một xung tam giác đối xứng đạt đỉnh tại $t = T$.",
    exp: "Với $t \\in [0, T]$: $y(t) = \\int_0^t A^2\\,d\\tau = A^2 t$. Với $t \\in (T, 2T]$: $y(t) = \\int_{t-T}^T A^2\\,d\\tau = A^2(2T - t)$. Đỉnh $y(T) = A^2 T = E_\\rho$."
  },
  {
    id: "ch06_015",
    chapter: 6,
    topic: "Tốc độ ký hiệu & lấy mẫu MF",
    source: "LectureNotes Bài tập 6.5",
    type: "sa",
    q: "Trong một hệ thống điều chế $8$ mức ($k = 3$ bit/ký hiệu) có tốc độ bit $R_b = 1.2\\,\\text{Mbps}$. Tính chu kỳ ký hiệu $T$ (tức khoảng thời gian giữa hai lần lấy mẫu đầu ra MF liên tiếp, đơn vị $\\mu\\text{s}$)?",
    svg: null,
    ans: 2.5,
    tol: 0.01,
    unit: "µs",
    disp: "2.5 µs",
    hint: "$R_s = R_b / k$, sau đó $T = 1 / R_s$.",
    exp: "Tốc độ ký hiệu: $R_s = \\dfrac{1.2}{3} = 0.4\\,\\text{MBaud}$.<br>Chu kỳ ký hiệu: $T = \\dfrac{1}{0.4\\times 10^6} = 2.5\\,\\mu\\text{s}$."
  },
  {
    id: "ch06_016",
    chapter: 6,
    topic: "SNR của bộ lọc phối hợp",
    source: "LectureNotes Bài tập 6.7 & 6.8",
    type: "sa",
    q: "Cho xung phát $s(t) = A$ khi $0 \\le t \\le 1$ và $2 \\le t \\le 4$ (bằng $0$ ở ngoài), với $A = 2$, qua kênh AWGN có mật độ phổ hai phía $N_0/2$ với $N_0 = 1$. Tính $\\mathrm{SNR}_{\\max}$ tại đầu ra bộ lọc phối hợp?",
    svg: null,
    ans: 24,
    tol: 0.01,
    unit: "",
    disp: "24 (= 6A²/N0)",
    hint: "Tính năng lượng $E_s = \\int_0^1 A^2 dt + \\int_2^4 A^2 dt$, rồi dùng $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.",
    exp: "Năng lượng tín hiệu:<br>$$E_s = A^2(1 - 0) + A^2(4 - 2) = 3A^2 = 3\\times 4 = 12$$<br>SNR cực đại đầu ra MF:<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0} = \\frac{24}{1} = 24$$"
  },
  {
    id: "ch06_017",
    chapter: 6,
    topic: "Định nghĩa đáp ứng xung MF",
    source: "LectureNotes Câu 6.14",
    type: "mc",
    q: "Cho tín hiệu chữ nhật $\\rho(t) = A$ với $0 \\le t \\le T$ (bằng $0$ ở ngoài). Với $A = 1$, đáp ứng xung $h(t)$ của bộ lọc phối hợp nhân quả (chưa chia chuẩn hóa năng lượng) là:",
    svg: null,
    opts: [
      "$h(t) = \\rho(T - t)$",
      "$h(t) = \\dfrac{\\rho(T - t)}{\\sqrt{T}}$ (nếu chuẩn hóa năng lượng đơn vị)",
      "$h(t) = \\dfrac{\\rho(t)}{\\sqrt{T}}$",
      "$h(t) = \\delta(t - T)$"
    ],
    ans: 0,
    hint: "Theo định nghĩa trực tiếp bộ lọc phối hợp cho tín hiệu $\\rho(t)$ thực: $h(t) = \\rho(T - t)$.",
    exp: "Đáp ứng xung của bộ lọc phối hợp ứng với tín hiệu $\\rho(t)$ là $h(t) = \\rho(T - t)$. (Trường hợp B là khi chuẩn hóa $\\rho(t)$ thành hàm cơ sở $b(t) = \\rho(t)/\\sqrt{T}$ có năng lượng đơn vị.)"
  }
];
