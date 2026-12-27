window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.chapterQuestions = window.STUDY_HUB_IT4172_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4172_DATA.chapterQuestions[2] = [
  {
    id: "it4172_ch02_001",
    chapter: 2,
    topic: "Đáp ứng tần số hệ bậc nhất",
    source: "Lecture Notes · Ch.2 Bài tập 1 (tr.65) · Bài 16",
    type: "essay",
    q: "Một hệ thống LTI nhân quả mô tả bởi phương trình sai phân $y(n) = a y(n-1) + b x(n)$ với $0 < a < 1$.<br>(a) Xác định đáp ứng biên độ và đáp ứng pha của hệ thống.<br>(b) Chọn tham số $b$ để $|H(\\omega)|_{\\max} = 1$. Với $a = 0.9$, nhận xét tính chất lọc.<br>(c) Xác định đầu ra $y(n)$ khi $x(n) = 5 + 12\\sin\\left(\\dfrac{\\pi}{2}n\\right) - 20\\cos\\left(\\pi n + \\dfrac{\\pi}{4}\\right)$.",
    hint: "Tìm $H(e^{j\\omega}) = \\dfrac{b}{1 - ae^{-j\\omega}}$ rồi tính $H(\\omega)$ tại ba tần số $\\omega = 0, \\pi/2, \\pi$.",
    exp: "(a) Đáp ứng tần số là: $$H(e^{j\\omega}) = \\frac{b}{1 - ae^{-j\\omega}}$$ nên $|H(\\omega)| = \\dfrac{|b|}{\\sqrt{1 - 2a\\cos\\omega + a^2}}$ và $\\theta(\\omega) = \\arg b - \\arctan\\left(\\dfrac{a\\sin\\omega}{1 - a\\cos\\omega}\\right)$.<br>(b) $|H(\\omega)|$ cực đại tại $\\omega = 0$ bằng $\\dfrac{|b|}{1-a}$. Chọn $b = 1 - a$ (với $a = 0.9 \\Rightarrow b = 0.1$). Đây là <b>bộ lọc thông thấp</b>.<br>(c) Tại $a = 0.9, b = 0.1$: $H(0) = 1$; $H(\\pi/2) = \\dfrac{0.1}{1+0.9j} \\approx 0.0743 e^{-j42^\\circ}$; $H(\\pi) = \\dfrac{0.1}{1.9} \\approx 0.0526$. Suy ra: $$y(n) \\approx 5 + 0.892\\sin\\left(\\frac{\\pi}{2}n - 42^\\circ\\right) - 1.053\\cos\\left(\\pi n + \\frac{\\pi}{4}\\right)$$"
  },
  {
    id: "it4172_ch02_002",
    chapter: 2,
    topic: "Đáp ứng tần số từ PTSP",
    source: "Lecture Notes · Ch.2 Bài tập 2 (tr.65) · Bài 16",
    type: "essay",
    q: "Xác định đáp ứng tần số, biên độ và pha của các hệ thống nhân quả sau:<br>(a) $y(n) = 2x(n) + 3x(n-1)$<br>(b) $y(n) - 0.5y(n-1) = x(n)$",
    hint: "Thay $x(n) \\leftrightarrow X(e^{j\\omega})$, $x(n-k) \\leftrightarrow e^{-jk\\omega}X(e^{j\\omega})$.",
    exp: "(a) $H(e^{j\\omega}) = 2 + 3e^{-j\\omega}$, $|H(\\omega)| = \\sqrt{13 + 12\\cos\\omega}$, $\\theta(\\omega) = -\\arctan\\left(\\dfrac{3\\sin\\omega}{2 + 3\\cos\\omega}\\right)$. Có $H(0) = 5$, $H(\\pi) = -1$ (dạng thông thấp FIR).<br>(b) $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5e^{-j\\omega}}$, $|H(\\omega)| = \\dfrac{1}{\\sqrt{1.25 - \\cos\\omega}}$, $\\theta(\\omega) = -\\arctan\\left(\\dfrac{0.5\\sin\\omega}{1 - 0.5\\cos\\omega}\\right)$. Có $|H(0)| = 2$, $|H(\\pi)| = 2/3$ (dạng thông thấp IIR)."
  },
  {
    id: "it4172_ch02_003",
    chapter: 2,
    topic: "Đáp ứng xác lập với tín hiệu điều hòa",
    source: "Lecture Notes · Ch.2 Bài tập 3 (tr.65) · Bài 16",
    type: "essay",
    q: "Xác định đầu ra $y(n)$ của hệ LTI khi tín hiệu vào $x(n) = 2 + 2\\cos\\left(\\dfrac{\\pi n}{2}\\right) + 2\\cos(\\pi n)$ trong hai trường hợp:<br>(a) $h(n) = \\mathrm{rect}_2(n)$<br>(b) $h(n) = \\{1, -1\\}$ ($n = 0, 1$).<br>So sánh kết quả hai câu.",
    hint: "Đánh giá $H(e^{j\\omega})$ tại $\\omega = 0, \\pi/2, \\pi$ cho từng hệ.",
    exp: "(a) $h = \\{1, 1\\} \\Rightarrow H(e^{j\\omega}) = 1 + e^{-j\\omega}$. Ta có $H(0) = 2$, $H(\\pi/2) = 1 - j = \\sqrt{2}e^{-j\\pi/4}$, $H(\\pi) = 0$. Do đó: $$y_a(n) = 4 + 2\\sqrt{2}\\cos\\left(\\frac{\\pi n}{2} - \\frac{\\pi}{4}\\right)$$ (Hệ thông thấp: giữ DC, triệt tần số cao $\\omega = \\pi$).<br>(b) $h = \\{1, -1\\} \\Rightarrow H(e^{j\\omega}) = 1 - e^{-j\\omega}$. Ta có $H(0) = 0$, $H(\\pi/2) = 1 + j = \\sqrt{2}e^{j\\pi/4}$, $H(\\pi) = 2$. Do đó: $$y_b(n) = 2\\sqrt{2}\\cos\\left(\\frac{\\pi n}{2} + \\frac{\\pi}{4}\\right) + 4\\cos(\\pi n)$$ (Hệ thông cao: triệt DC, giữ tần số cao $\\omega = \\pi$)."
  },
  {
    id: "it4172_ch02_004",
    chapter: 2,
    topic: "Chuỗi Fourier của xung vuông tuần hoàn",
    source: "Tổng hợp Bài 14–22 · Bài 14 BT 1",
    type: "sa",
    q: "Một xung vuông tuần hoàn biên độ $A = 1$, chu kỳ $T_p = 0.25\\,\\text{s}$, độ rộng xung $\\tau = 0.2 T_p = 0.05\\,\\text{s}$. Tính tần số dương đầu tiên (theo Hz) mà hệ số chuỗi Fourier $c_k$ bằng $0$.",
    ans: 20,
    tol: 0.005,
    unit: "Hz",
    disp: "20 Hz",
    hint: "Các hệ số là $c_k = \\dfrac{A\\tau}{T_p}\\,\\mathrm{sinc}(k F_0 \\tau)$, triệt tiêu tại $k F_0 = \\dfrac{m}{\\tau}$.",
    exp: "Tần số cơ bản $F_0 = \\dfrac{1}{T_p} = 4\\,\\text{Hz}$. Công thức hệ số là $c_k = 0.2\\,\\dfrac{\\sin(0.2\\pi k)}{0.2\\pi k}$, bằng $0$ đầu tiên khi $0.2k = 1 \\Rightarrow k = 5$.<br>Tần số tương ứng là $F = k F_0 = 5 \\times 4 =$ <b>20 Hz</b> (chính bằng $1/\\tau$)."
  },
  {
    id: "it4172_ch02_005",
    chapter: 2,
    topic: "Phổ xung chữ nhật đơn",
    source: "Tổng hợp Bài 14–22 · Bài 14 BT 2",
    type: "sa",
    q: "Một xung chữ nhật đơn biên độ $A = 1$ có độ rộng $\\tau = 0.25\\,\\text{s}$. Tính độ rộng búp chính (tính giữa hai điểm qua không đầu tiên, theo Hz) của phổ biến đổi Fourier $X(F)$.",
    ans: 8,
    tol: 0.005,
    unit: "Hz",
    disp: "8 Hz",
    hint: "Với $X(F) = A\\tau\\,\\mathrm{sinc}(F\\tau)$, các điểm qua không nằm tại $F = \\pm m/\\tau$.",
    exp: "Hai điểm qua không đầu tiên nằm tại $F = \\pm 1/\\tau = \\pm 4\\,\\text{Hz}$. Vậy độ rộng búp chính là $4 - (-4) =$ <b>8 Hz</b>."
  },
  {
    id: "it4172_ch02_006",
    chapter: 2,
    topic: "DFT / FFT 4 điểm và DTFT",
    source: "Tổng hợp Bài 14–22 · Bài 15 (a, c)",
    type: "sa",
    q: "Cho tín hiệu $x(n) = \\mathrm{rect}_3(n) = \\{1, 1, 1\\}$. Tính biên độ $|X(k)|$ của DFT 4 điểm (chèn thêm một số $0$) tại $k = 1$.",
    ans: 1,
    tol: 0.005,
    unit: "",
    disp: "1",
    hint: "Đánh giá DTFT $X(e^{j\\omega}) = 1 + e^{-j\\omega} + e^{-j2\\omega}$ tại $\\omega_1 = \\dfrac{2\\pi \\cdot 1}{4} = \\dfrac{\\pi}{2}$.",
    exp: "Với $x = \\{1, 1, 1, 0\\}$: $$X(1) = 1 + e^{-j\\pi/2} + e^{-j\\pi} = 1 - j - 1 = -j$$ Do đó $|X(1)| = |-j| =$ <b>1</b>."
  },
  {
    id: "it4172_ch02_007",
    chapter: 2,
    topic: "DFT / FFT 8 điểm (chèn 0)",
    source: "Tổng hợp Bài 14–22 · Bài 15 (b)",
    type: "sa",
    q: "Cho tín hiệu $x(n) = \\mathrm{rect}_3(n) = \\{1, 1, 1\\}$. Tính biên độ $|X(k)|$ của DFT 8 điểm (chèn 5 số $0$) tại $k = 1$.",
    ans: 2.414,
    tol: 0.01,
    unit: "",
    disp: "2.414",
    hint: "Dùng liên hệ DFT là mẫu của DTFT: $|X(1)| = |1 + 2\\cos(2\\pi/8)| = 1 + \\sqrt{2}$.",
    exp: "Ta có $X(e^{j\\omega}) = e^{-j\\omega}(1 + 2\\cos\\omega)$. Tại $\\omega_1 = \\dfrac{2\\pi}{8} = \\dfrac{\\pi}{4}$: $$|X(1)| = \\left|1 + 2\\cos\\frac{\\pi}{4}\\right| = 1 + \\sqrt{2} \\approx 2.414$$"
  },
  {
    id: "it4172_ch02_008",
    chapter: 2,
    topic: "Đáp ứng tần số từ PTSP",
    source: "Bài tập 4 · tr.2",
    type: "essay",
    q: "Tìm đáp ứng tần số của hệ thống TTBB có phương trình sai phân: $$y(n) - 0.5y(n-1) = x(n) + 2x(n-1) + x(n-2)$$ và nhận xét tính chất lọc của hệ.",
    hint: "Lấy DTFT hai vế rồi đánh giá $|H(e^{j\\omega})|$ tại $\\omega = 0$ và $\\omega = \\pi$.",
    exp: "Chuyển sang miền tần số: $$H(e^{j\\omega}) = \\frac{1 + 2e^{-j\\omega} + e^{-j2\\omega}}{1 - 0.5e^{-j\\omega}} = \\frac{(1 + e^{-j\\omega})^2}{1 - 0.5e^{-j\\omega}}$$ Tại $\\omega = 0$: $|H(0)| = \\dfrac{4}{0.5} = 8$. Tại $\\omega = \\pi$: $|H(\\pi)| = 0$. Hệ thống là <b>bộ lọc thông thấp</b> (có điểm không kép tại $z = -1$, cực tại $z = 0.5$)."
  },
  {
    id: "it4172_ch02_009",
    chapter: 2,
    topic: "PTSP và sơ đồ chuẩn I, II",
    source: "Bài tập 4 · tr.3",
    type: "essay",
    q: "Viết phương trình sai phân của hệ TTBB nhân quả có hàm truyền đạt: $$H(e^{j\\omega}) = \\frac{1 - 0.5e^{-j\\omega} + e^{-j3\\omega}}{1 + 0.5e^{-j\\omega} + 0.75e^{-j2\\omega}}$$ và xác định số khâu trễ cần dùng ở dạng chuẩn I và dạng chuẩn II.",
    hint: "Nhân chéo $Y(e^{j\\omega})(1 + 0.5e^{-j\\omega} + 0.75e^{-j2\\omega}) = X(e^{j\\omega})(1 - 0.5e^{-j\\omega} + e^{-j3\\omega})$.",
    exp: "Phương trình sai phân: $$y(n) + 0.5y(n-1) + 0.75y(n-2) = x(n) - 0.5x(n-1) + x(n-3)$$ Số khâu trễ: dạng chuẩn I cần $M + N = 3 + 2 = 5$ khâu trễ; dạng chuẩn II (chính tắc) chỉ cần $\\max(M, N) = 3$ khâu trễ."
  },
  {
    id: "it4172_ch02_010",
    chapter: 2,
    topic: "Tìm đáp ứng hệ bằng FT",
    source: "Bài tập 4 · tr.4",
    type: "essay",
    q: "Dùng biến đổi Fourier tìm đáp ứng $y(n)$ của hệ LTI có $h(n) = 5\\left(-\\frac{1}{2}\\right)^n u(n)$ với tín hiệu vào $x(n) = \\left(\\frac{1}{3}\\right)^n u(n)$.",
    hint: "Viết $Y(e^{j\\omega}) = H(e^{j\\omega})X(e^{j\\omega})$ và tách phân thức đơn.",
    exp: "Ta có $H(e^{j\\omega}) = \\dfrac{5}{1 + \\frac{1}{2}e^{-j\\omega}}$ và $X(e^{j\\omega}) = \\dfrac{1}{1 - \\frac{1}{3}e^{-j\\omega}}$. Tách phân thức: $$Y(e^{j\\omega}) = \\frac{3}{1 + \\frac{1}{2}e^{-j\\omega}} + \\frac{2}{1 - \\frac{1}{3}e^{-j\\omega}}$$ Biến đổi ngược cho: $$y(n) = \\left[3\\left(-\\frac{1}{2}\\right)^n + 2\\left(\\frac{1}{3}\\right)^n\\right] u(n)$$"
  },
  {
    id: "it4172_ch02_011",
    chapter: 2,
    topic: "Đáp ứng tần số tại tần số cho trước",
    source: "Bài tập 4 · tr.5",
    type: "sa",
    q: "Một hệ thống TTBB có hàm truyền đạt $H(e^{j\\omega}) = \\dfrac{1 - e^{-j2\\omega}}{1 + \\frac{1}{2}e^{-j4\\omega}}$. Tính biên độ đáp ứng đầu ra khi tín hiệu vào là $x(n) = \\sin\\left(\\dfrac{\\pi n}{4}\\right)$.",
    ans: 2.828,
    tol: 0.01,
    unit: "",
    disp: "2.828 (2√2)",
    hint: "Thay $\\omega = \\dfrac{\\pi}{4}$ vào $H(e^{j\\omega})$ rồi tính $|H(e^{j\\pi/4})|$.",
    exp: "Tại $\\omega = \\dfrac{\\pi}{4}$: $e^{-j2\\omega} = e^{-j\\pi/2} = -j$ và $e^{-j4\\omega} = e^{-j\\pi} = -1$. Do đó: $$H(e^{j\\pi/4}) = \\frac{1 - (-j)}{1 + 0.5(-1)} = \\frac{1 + j}{0.5} = 2 + 2j$$ Biên độ bằng $|2 + 2j| = 2\\sqrt{2} \\approx$ <b>2.828</b> (pha $+45^\\circ$, nên $y(n) = 2\\sqrt{2}\\sin(\\pi n/4 + \\pi/4)$)."
  },
  {
    id: "it4172_ch02_012",
    chapter: 2,
    topic: "DTFT cửa sổ chữ nhật và Hanning",
    source: "Bài tập 4 · tr.6",
    type: "essay",
    q: "Cho cửa sổ chữ nhật $r[n] = 1$ ($0 \\le n \\le M$) và cửa sổ Hanning $w[n] = \\frac{1}{2}\\left[1 - \\cos\\left(\\frac{2\\pi n}{M}\\right)\\right]$ ($0 \\le n \\le M$).<br>(a) Tính $R(e^{j\\omega})$ ở dạng biên độ và pha.<br>(b) Biểu diễn $W(e^{j\\omega})$ theo $R(e^{j\\omega})$.",
    hint: "Dùng công thức cấp số nhân cho $r[n]$, và viết $\\cos(2\\pi n/M) = \\frac{1}{2}(e^{j2\\pi n/M} + e^{-j2\\pi n/M})$ để áp dụng tính chất dịch tần số.",
    exp: "(a) Biến đổi Fourier của $r[n]$ là: $$R(e^{j\\omega}) = \\sum_{n=0}^{M} e^{-j\\omega n} = e^{-j\\omega M/2}\\frac{\\sin\\left(\\omega \\frac{M+1}{2}\\right)}{\\sin(\\omega/2)}$$<br>(b) Vì $w[n] = \\frac{1}{2}r[n] - \\frac{1}{4}r[n]e^{j2\\pi n/M} - \\frac{1}{4}r[n]e^{-j2\\pi n/M}$, áp dụng tính chất điều chế tần số ta được: $$W(e^{j\\omega}) = \\frac{1}{2}R(e^{j\\omega}) - \\frac{1}{4}R\\left(e^{j(\\omega - 2\\pi/M)}\\right) - \\frac{1}{4}R\\left(e^{j(\\omega + 2\\pi/M)}\\right)$$"
  },
  {
    id: "it4172_ch02_013",
    chapter: 2,
    topic: "Hệ toàn thông (All-pass) và đáp ứng pha",
    source: "Bài tập 4 · tr.7",
    type: "essay",
    q: "Một hệ thống TTBB có $|H(e^{j\\omega})| = 1$ và đáp ứng pha $\\arg[H(e^{j\\omega})]$ có dạng tuyến tính từng đoạn: trên $(0, \\pi]$ đi từ $-\\pi/2$ đến $-5\\pi/6$ với độ dốc $-1/3$; trên $[-\\pi, 0)$ đi từ $+5\\pi/6$ đến $+\\pi/2$ với độ dốc $-1/3$. Tìm đáp ứng $y[n]$ với tín hiệu vào $x[n] = \\cos\\left(\\dfrac{3\\pi}{2}n + \\dfrac{\\pi}{4}\\right)$.",
    hint: "Quy tần số $\\dfrac{3\\pi}{2}$ về đoạn $(-\\pi, \\pi]$ trước khi tra đồ thị pha.",
    exp: "Vì $\\cos\\left(\\dfrac{3\\pi}{2}n + \\dfrac{\\pi}{4}\\right) = \\cos\\left(-\\dfrac{\\pi}{2}n + \\dfrac{\\pi}{4}\\right)$, ta xét tại $\\omega_0 = -\\dfrac{\\pi}{2} \\in (-\\pi, 0)$.<br>Phương trình pha trên $(-\\pi, 0)$ là $\\arg[H(e^{j\\omega})] = \\dfrac{\\pi}{2} - \\dfrac{\\omega}{3}$. Thay $\\omega_0 = -\\dfrac{\\pi}{2}$: $$\\arg[H(e^{-j\\pi/2})] = \\frac{\\pi}{2} + \\frac{\\pi}{6} = \\frac{2\\pi}{3}$$ Do $|H| = 1$, đầu ra là: $$y[n] = \\cos\\left(-\\frac{\\pi}{2}n + \\frac{\\pi}{4} + \\frac{2\\pi}{3}\\right) = \\cos\\left(\\frac{\\pi}{2}n - \\frac{11\\pi}{12}\\right)$$"
  },
  {
    id: "it4172_ch02_014",
    chapter: 2,
    topic: "Biên độ đáp ứng phức tạp",
    source: "Bài tập 4 · tr.8",
    type: "sa",
    q: "Một hệ thống TTBB có $H(e^{j\\omega}) = e^{-j(\\omega - \\pi/4)}\\left(\\dfrac{1 + e^{-j2\\omega} + 4e^{-j4\\omega}}{1 + \\frac{1}{2}e^{-j2\\omega}}\\right)$ ($-\\pi < \\omega \\le \\pi$). Tính biên độ của đáp ứng ra $y[n]$ khi $x[n] = \\cos\\left(\\dfrac{\\pi n}{2}\\right)$.",
    ans: 8,
    tol: 0.005,
    unit: "",
    disp: "8",
    hint: "Thay $\\omega = \\dfrac{\\pi}{2}$ vào biểu thức $H(e^{j\\omega})$: $e^{-j\\pi} = -1$ và $e^{-j2\\pi} = 1$.",
    exp: "Tại $\\omega = \\dfrac{\\pi}{2}$: $$H(e^{j\\pi/2}) = e^{-j\\pi/4} \\cdot \\frac{1 + (-1) + 4(1)}{1 + 0.5(-1)} = e^{-j\\pi/4} \\cdot \\frac{4}{0.5} = 8 e^{-j\\pi/4}$$ Vậy biên độ bằng <b>8</b> và $y[n] = 8\\cos\\left(\\dfrac{\\pi n}{2} - \\dfrac{\\pi}{4}\\right)$."
  },
  {
    id: "it4172_ch02_015",
    chapter: 2,
    topic: "Biến đổi Fourier ngược",
    source: "Bài tập 4 · tr.9",
    type: "essay",
    q: "Cho $X(e^{j\\omega}) = \\dfrac{1 - a^2}{(1 - ae^{-j\\omega})(1 - ae^{j\\omega})}$ với $|a| < 1$.<br>(a) Tìm tín hiệu gốc $x(n)$.<br>(b) Tính tích phân $I(n) = \\dfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\cos(\\omega)\\,d\\omega$.",
    hint: "Tách phân thức thành $\\dfrac{1}{1-ae^{-j\\omega}} + \\dfrac{ae^{j\\omega}}{1-ae^{j\\omega}}$ để nhận ra $x(n) = a^{|n|}$.",
    exp: "(a) Khai triển chuỗi đối xứng: $$X(e^{j\\omega}) = \\frac{1}{1 - ae^{-j\\omega}} + \\frac{ae^{j\\omega}}{1 - ae^{j\\omega}} \\implies x(n) = a^{|n|}$$<br>(b) Viết $\\cos\\omega = \\frac{1}{2}(e^{j\\omega} + e^{-j\\omega})$ và áp dụng định nghĩa biến đổi ngược: $$I(n) = \\frac{1}{2}\\left[x(n+1) + x(n-1)\\right] = \\frac{1}{2}\\left(a^{|n+1|} + a^{|n-1|}\\right)$$"
  },
  {
    id: "it4172_ch02_016",
    chapter: 2,
    topic: "Hệ nối tiếp lọc thông thấp và sai phân",
    source: "Bài tập 4 · tr.10",
    type: "essay",
    q: "Cho hai hệ TTBB mắc nối tiếp: hệ #1 là bộ lọc thông thấp lý tưởng có $H_1(e^{j\\omega}) = 1$ khi $|\\omega| < 0.5\\pi$ và $0$ khi $0.5\\pi \\le |\\omega| < \\pi$; hệ #2 là $y[n] = w[n] - w[n-1]$. Tìm đáp ứng $y[n]$ khi tín hiệu vào $x[n] = \\cos(0.6\\pi n) + 3\\delta[n-5] + 2$.",
    hint: "Xét từng thành phần riêng rẽ nhờ tính tuyến tính! Chú ý $\\cos(0.6\\pi n)$ bị chặn bởi hệ #1, thành phần DC bằng $2$ bị triệt bởi hệ #2.",
    exp: "1. Thành phần $\\cos(0.6\\pi n)$ có $\\omega = 0.6\\pi > 0.5\\pi$ nên qua hệ #1 bằng $0$.<br>2. Thành phần DC bằng $2$ qua hệ #1 giữ nguyên $2$, qua hệ #2 ($y = w[n] - w[n-1]$) bị triệt còn $2 - 2 = 0$.<br>3. Thành phần $3\\delta[n-5]$ qua hệ #1 cho $w_2[n] = 3h_1[n-5] = 3\\,\\dfrac{\\sin(0.5\\pi(n-5))}{\\pi(n-5)}$. Qua hệ #2 cho: $$y[n] = 3\\left[\\frac{\\sin(0.5\\pi(n-5))}{\\pi(n-5)} - \\frac{\\sin(0.5\\pi(n-6))}{\\pi(n-6)}\\right]$$"
  },
  {
    id: "it4172_ch02_017",
    chapter: 2,
    topic: "Tính chất dịch tần số của bộ lọc",
    source: "Bài tập 4 · tr.11",
    type: "mc",
    q: "Cho bộ lọc thông thấp lý tưởng $H_{\\text{lp}}(e^{j\\omega}) = 1$ với $|\\omega| < 0.2\\pi$ (và $0$ với $0.2\\pi \\le |\\omega| \\le \\pi$). Hệ thống có đáp ứng xung $h_1[n] = (-1)^n h_{\\text{lp}}[n]$ là loại bộ lọc gì?",
    opts: [
      "Bộ lọc thông cao lý tưởng với tần số cắt $0.8\\pi$.",
      "Bộ lọc thông thấp lý tưởng với tần số cắt $0.8\\pi$.",
      "Bộ lọc thông dải từ $0.2\\pi$ đến $0.8\\pi$.",
      "Bộ lọc chắn dải từ $0.2\\pi$ đến $0.8\\pi$."
    ],
    ans: 0,
    hint: "Vì $(-1)^n = e^{j\\pi n}$, nên $H_1(e^{j\\omega}) = H_{\\text{lp}}(e^{j(\\omega - \\pi)})$.",
    exp: "Phổ của $h_1[n]$ dịch đi $\\pi$: dải thông $(-0.2\\pi, 0.2\\pi)$ được dịch sang $(0.8\\pi, 1.2\\pi)$, tức $0.8\\pi < |\\omega| \\le \\pi$. Do đó đây là <b>Bộ lọc thông cao lý tưởng với tần số cắt $0.8\\pi$.</b> (Tương tự $h_2[n] = 2h_{\\text{lp}}[n]\\cos(0.5\\pi n)$ là bộ lọc thông dải hai phía $0.3\\pi < |\\omega| < 0.7\\pi$.)"
  },
  {
    id: "it4172_ch02_018",
    chapter: 2,
    topic: "Độ phân giải tần số và số phép nhân FFT",
    source: "Tổng hợp Bài 14–22 · Bài 15",
    type: "sa",
    q: "Thực hiện FFT cơ số 2 độ dài $N = 1024$ điểm. Số phép nhân phức xấp xỉ của FFT ($\\dfrac{N}{2}\\log_2 N$) ít hơn bao nhiêu lần so với tính DFT trực tiếp ($N^2$)? (Làm tròn 1 chữ số thập phân).",
    ans: 204.8,
    tol: 0.01,
    unit: "lần",
    disp: "204.8 lần",
    hint: "Tính tỉ số $\\dfrac{N^2}{(N/2)\\log_2 N} = \\dfrac{2N}{\\log_2 N}$.",
    exp: "Với $N = 1024 = 2^{10}$: DFT cần $N^2 = 1\\,048\\,576$ phép nhân phức; FFT cần $\\dfrac{N}{2}\\log_2 N = 512 \\times 10 = 5120$.<br>Tỉ số tăng tốc là $\\dfrac{2 \\times 1024}{10} =$ <b>204.8 lần</b>."
  }
];
