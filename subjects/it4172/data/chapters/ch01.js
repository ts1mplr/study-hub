window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.chapterQuestions = window.STUDY_HUB_IT4172_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4172_DATA.chapterQuestions[1] = [
  {
    id: "it4172_ch01_001",
    chapter: 1,
    topic: "Chu kỳ cơ bản tín hiệu rời rạc",
    source: "Problems1 · Ex1 (a)",
    type: "sa",
    q: "Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\cos(0.01\\pi n)$.",
    ans: 200,
    tol: 0.005,
    unit: "mẫu",
    disp: "200 mẫu",
    hint: "Tín hiệu rời rạc tuần hoàn khi $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{k}{N_0}$ là số hữu tỉ tối giản.",
    exp: "Ta có $\\omega_0 = 0.01\\pi = \\dfrac{\\pi}{100}$, nên: $$\\frac{\\omega_0}{2\\pi} = \\frac{1}{200}$$ Vì phân số đã tối giản ($k = 1$), tín hiệu tuần hoàn với chu kỳ cơ bản <b>200 mẫu</b>."
  },
  {
    id: "it4172_ch01_002",
    chapter: 1,
    topic: "Chu kỳ cơ bản tín hiệu rời rạc",
    source: "Problems1 · Ex1 (b)",
    type: "sa",
    q: "Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\cos\\left(\\dfrac{30\\pi n}{105}\\right)$.",
    ans: 7,
    tol: 0.005,
    unit: "mẫu",
    disp: "7 mẫu",
    hint: "Rút gọn phân số $\\dfrac{\\omega_0}{2\\pi}$ về dạng tối giản $\\dfrac{k}{N_0}$.",
    exp: "Ta có: $$\\frac{\\omega_0}{2\\pi} = \\frac{30/105}{2} = \\frac{15}{105} = \\frac{1}{7}$$ Phân số đã tối giản nên tín hiệu tuần hoàn với chu kỳ cơ bản <b>7 mẫu</b>."
  },
  {
    id: "it4172_ch01_003",
    chapter: 1,
    topic: "Chu kỳ cơ bản tín hiệu rời rạc",
    source: "Problems1 · Ex1 (c)",
    type: "sa",
    q: "Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\cos(3\\pi n)$.",
    ans: 2,
    tol: 0.005,
    unit: "mẫu",
    disp: "2 mẫu",
    hint: "Xét tỉ số $\\dfrac{3\\pi}{2\\pi}$ và tìm mẫu số nguyên dương nhỏ nhất.",
    exp: "Ta có $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{3}{2}$ đã tối giản ($k = 3$). Do đó chu kỳ cơ bản là <b>2 mẫu</b>."
  },
  {
    id: "it4172_ch01_004",
    chapter: 1,
    topic: "Tính tuần hoàn tín hiệu rời rạc",
    source: "Problems1 · Ex1 (d)",
    type: "mc",
    q: "Tín hiệu rời rạc $x(n) = \\sin(3n)$ có tuần hoàn hay không?",
    opts: [
      "Không tuần hoàn vì tỉ số tần số không hữu tỉ.",
      "Tuần hoàn với chu kỳ $N_0 = 2$ mẫu.",
      "Tuần hoàn với chu kỳ $N_0 = 3$ mẫu.",
      "Tuần hoàn với chu kỳ $N_0 = 6$ mẫu."
    ],
    ans: 0,
    hint: "Kiểm tra xem $\\dfrac{\\omega_0}{2\\pi}$ có phải là số hữu tỉ hay không.",
    exp: "Vì $\\omega_0 = 3$ rad/mẫu nên $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{3}{2\\pi}$ là số vô tỉ. Do đó không tồn tại số nguyên dương $N_0$ sao cho $x(n+N_0)=x(n)$: <b>Không tuần hoàn vì tỉ số tần số không hữu tỉ.</b>"
  },
  {
    id: "it4172_ch01_005",
    chapter: 1,
    topic: "Chu kỳ cơ bản tín hiệu rời rạc",
    source: "Problems1 · Ex1 (e)",
    type: "sa",
    q: "Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\sin\\left(\\pi\\dfrac{62n}{10}\\right)$.",
    ans: 10,
    tol: 0.005,
    unit: "mẫu",
    disp: "10 mẫu",
    hint: "Rút gọn tỉ số $\\dfrac{62}{20}$ về phân số tối giản.",
    exp: "Ta có: $$\\frac{\\omega_0}{2\\pi} = \\frac{62/10}{2} = \\frac{62}{20} = \\frac{31}{10}$$ Phân số đã tối giản ($k = 31$), nên chu kỳ cơ bản là <b>10 mẫu</b>."
  },
  {
    id: "it4172_ch01_006",
    chapter: 1,
    topic: "Chu kỳ cơ bản tổng tín hiệu rời rạc",
    source: "Problems1 · Ex2",
    type: "sa",
    q: "Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\cos\\left(\\dfrac{\\pi n}{2}\\right) - \\sin\\left(\\dfrac{\\pi n}{8}\\right) + 3\\cos\\left(\\dfrac{\\pi n}{4} + \\dfrac{\\pi}{3}\\right)$.",
    ans: 16,
    tol: 0.005,
    unit: "mẫu",
    disp: "16 mẫu",
    hint: "Tìm chu kỳ cơ bản $N_1, N_2, N_3$ của từng thành phần rồi lấy bội chung nhỏ nhất.",
    exp: "Chu kỳ cơ bản của từng thành phần là $N_1 = \\dfrac{2\\pi}{\\pi/2} = 4$, $N_2 = \\dfrac{2\\pi}{\\pi/8} = 16$, $N_3 = \\dfrac{2\\pi}{\\pi/4} = 8$.<br>Do đó $N_0 = \\mathrm{lcm}(4, 16, 8) =$ <b>16 mẫu</b>."
  },
  {
    id: "it4172_ch01_007",
    chapter: 1,
    topic: "Tính tuần hoàn tín hiệu rời rạc",
    source: "Problems1 · Ex2",
    type: "essay",
    q: "Xác định tín hiệu nào dưới đây là tuần hoàn và tính chu kỳ cơ bản tương ứng:<br>(a) $x_a(t) = 3\\cos\\left(5t + \\dfrac{\\pi}{6}\\right)$<br>(b) $x(n) = 3\\cos\\left(5n + \\dfrac{\\pi}{6}\\right)$<br>(c) $x(n) = 2e^{j(n/6 - \\pi)}$<br>(d) $x(n) = \\cos\\left(\\dfrac{n}{8}\\right)\\cos\\left(\\dfrac{\\pi n}{8}\\right)$<br>(e) $x(n) = \\cos\\left(\\dfrac{\\pi n}{2}\\right) - \\sin\\left(\\dfrac{\\pi n}{8}\\right) + 3\\cos\\left(\\dfrac{\\pi n}{4} + \\dfrac{\\pi}{3}\\right)$",
    hint: "Phân biệt điều kiện tuần hoàn của tín hiệu liên tục (mọi $\\Omega_0 > 0$ đều tuần hoàn) với tín hiệu rời rạc ($\\omega_0/(2\\pi) \\in \\mathbb{Q}$).",
    exp: "(a) Tín hiệu liên tục với $\\Omega_0 = 5$ rad/s: tuần hoàn với chu kỳ $T_0 = \\dfrac{2\\pi}{5} \\approx 1.2566\\,\\text{s}$.<br>(b) Rời rạc với $\\omega_0 = 5$: $\\dfrac{5}{2\\pi} \\notin \\mathbb{Q}$ nên <b>không tuần hoàn</b>.<br>(c) Rời rạc với $\\omega_0 = \\dfrac{1}{6}$: $\\dfrac{1}{12\\pi} \\notin \\mathbb{Q}$ nên <b>không tuần hoàn</b>.<br>(d) Áp dụng công thức tích thành tổng: $$x(n) = \\frac{1}{2}\\left[\\cos\\left(\\frac{(\\pi+1)n}{8}\\right) + \\cos\\left(\\frac{(\\pi-1)n}{8}\\right)\\right]$$ Cả hai tỉ số $\\dfrac{\\pi \\pm 1}{16\\pi}$ đều vô tỉ nên <b>không tuần hoàn</b>.<br>(e) Ba chu kỳ thành phần lần lượt là $N_1 = 4$, $N_2 = 16$, $N_3 = 8$. Bội chung nhỏ nhất là $N_0 = \\mathrm{lcm}(4, 16, 8) = 16$ mẫu."
  },
  {
    id: "it4172_ch01_008",
    chapter: 1,
    topic: "Lấy mẫu đạt giá trị đỉnh",
    source: "Problems1 · Ex3",
    type: "sa",
    q: "Cho tín hiệu tương tự $x_a(t) = 3\\sin(100\\pi t)$. Tìm tần số lấy mẫu tối thiểu $F_s$ sao cho tín hiệu rời rạc $x(n) = x_a(n/F_s)$ đạt đúng giá trị đỉnh bằng $3$.",
    ans: 200,
    tol: 0.005,
    unit: "Hz",
    disp: "200 Hz",
    hint: "Để $\\sin(\\omega_0 n) = 1$ với $n \\in \\mathbb{Z}$ và $F_s$ nhỏ nhất (vẫn tránh lấy mẫu dưới Nyquist nếu cần), xét $\\omega_0 = \\dfrac{100\\pi}{F_s} = \\dfrac{\\pi}{2}$.",
    exp: "Tín hiệu có $f_0 = 50\\,\\text{Hz}$. Để $x(n) = 3\\sin\\left(\\dfrac{100\\pi n}{F_s}\\right)$ đạt giá trị đỉnh $3$ tại một chỉ số nguyên $n$ (đặc biệt $n = 1$), ta cần $\\dfrac{100\\pi}{F_s} = \\dfrac{\\pi}{2} + 2k\\pi$. Tần số lấy mẫu thỏa mãn định lý Nyquist nhỏ nhất (ứng với $k = 0$) là: $$F_s = \\frac{100\\pi}{\\pi/2} = 200\\,\\text{Hz}$$ Lưu ý: nếu chọn $F_s = 100\\,\\text{Hz}$ thì $x(n) = 3\\sin(\\pi n) = 0$ với mọi $n$."
  },
  {
    id: "it4172_ch01_009",
    chapter: 1,
    topic: "Tốc độ lấy mẫu Nyquist (ECG)",
    source: "Problems1 · Ex4 (a)",
    type: "sa",
    q: "Một tín hiệu điện tâm đồ (ECG) tương tự chứa các tần số hữu ích lên đến $100\\,\\text{Hz}$. Xác định tốc độ lấy mẫu Nyquist cho tín hiệu này.",
    ans: 200,
    tol: 0.005,
    unit: "Hz",
    disp: "200 Hz",
    hint: "Áp dụng định lý Nyquist: $F_N = 2 f_{\\max}$.",
    exp: "Với $f_{\\max} = 100\\,\\text{Hz}$, tốc độ lấy mẫu Nyquist là: $$F_N = 2 f_{\\max} = 2 \\times 100 = 200\\,\\text{Hz}$$"
  },
  {
    id: "it4172_ch01_010",
    chapter: 1,
    topic: "Tần số rời rạc sau lấy mẫu",
    source: "Problems1 · Ex4 (b)",
    type: "sa",
    q: "Tín hiệu ECG có tần số cao nhất $100\\,\\text{Hz}$ được lấy mẫu ở tốc độ $250$ mẫu/giây. Tần số chuẩn hóa (chu kỳ/mẫu) lớn nhất xuất hiện trong tín hiệu rời rạc là bao nhiêu?",
    ans: 0.4,
    tol: 0.005,
    unit: "chu kỳ/mẫu",
    disp: "0.4 chu kỳ/mẫu",
    hint: "Tần số rời rạc chuẩn hóa được tính bằng $f = \\dfrac{f_{\\max}}{F_s}$.",
    exp: "Vì $F_s = 250\\,\\text{Hz} > 200\\,\\text{Hz}$ nên không xảy ra chồng phổ. Tần số rời rạc lớn nhất là: $$f = \\frac{100}{250} = 0.4\\,\\text{chu kỳ/mẫu}$$ (tương ứng $\\omega_{\\max} = 2\\pi \\times 0.4 = 0.8\\pi\\,\\text{rad/mẫu}$)."
  },
  {
    id: "it4172_ch01_011",
    chapter: 1,
    topic: "Lấy mẫu & Khôi phục tín hiệu",
    source: "Problems1 · Ex5",
    type: "essay",
    q: "Cho tín hiệu tương tự $x_a(t) = \\sin(480\\pi t) + 3\\sin(720\\pi t)$.<br>(a) Xác định tốc độ lấy mẫu Nyquist của $x_a(t)$.<br>(b) Nếu lấy mẫu với $F_s = 600$ mẫu/giây, xác định tần số gập (folding frequency) cực đại.<br>(c) Xác định các tần số góc (rad/mẫu) của tín hiệu rời rạc $x(n)$.<br>(d) Nếu cho $x(n)$ đi qua bộ khôi phục lý tưởng, xác định tín hiệu tương tự đầu ra $y_a(t)$.",
    hint: "Phân tích tần số tương tự $f_1 = 240\\,\\text{Hz}$, $f_2 = 360\\,\\text{Hz}$ và chú ý hiện tượng gập phổ đối với hàm $\\sin$ ($\\sin(2\\pi n - \\theta) = -\\sin\\theta$).",
    exp: "(a) Hai thành phần tần số là $f_1 = 240\\,\\text{Hz}$ và $f_2 = 360\\,\\text{Hz}$, nên tốc độ Nyquist là $F_N = 2 \\times 360 = 720\\,\\text{Hz}$.<br>(b) Khi $F_s = 600\\,\\text{Hz}$, tần số gập (Nyquist folding) là $F_s/2 = 300\\,\\text{Hz}$ (tương ứng $\\omega = \\pi\\,\\text{rad/mẫu}$).<br>(c) Thay $t = n/600$: $$x(n) = \\sin(0.8\\pi n) + 3\\sin(1.2\\pi n)$$ Do $\\sin(1.2\\pi n) = \\sin(2\\pi n - 0.8\\pi n) = -\\sin(0.8\\pi n)$, ta thu được: $$x(n) = -2\\sin(0.8\\pi n)$$ Tần số góc rời rạc duy nhất còn lại là $\\omega = 0.8\\pi\\,\\text{rad/mẫu}$.<br>(d) Bộ khôi phục lý tưởng ánh xạ $\\omega = 0.8\\pi$ về $f_a = 0.4 \\times 600 = 240\\,\\text{Hz}$: $$y_a(t) = -2\\sin(480\\pi t)$$"
  },
  {
    id: "it4172_ch01_012",
    chapter: 1,
    topic: "Lấy mẫu & Lượng tử hóa PCM",
    source: "Problems1 · Ex6",
    type: "essay",
    q: "Một đường truyền số truyền mã nhị phân biểu diễn các mẫu của tín hiệu $x_a(t) = 3\\cos(600\\pi t) + 2\\cos(1800\\pi t)$. Đường truyền có tốc độ cực đại $10\\,000\\,\\text{bit/s}$ và mỗi mẫu được lượng tử hóa thành $1024$ mức.<br>(a) Xác định tần số lấy mẫu $F_s$ và tốc độ Nyquist $F_N$.<br>(b) Xác định các tần số trong tín hiệu rời rạc thu được.<br>(c) Xác định bước lượng tử $\\Delta$ (độ phân giải).<br>(d) Vấn đề xảy ra là gì và đề xuất cách khắc phục?",
    hint: "Số bit mỗi mẫu là $b = \\log_2 L$. Tốc độ bit $R_b = b \\cdot F_s$.",
    exp: "(a) Với $L = 1024 = 2^{10}$ mức, ta dùng $b = 10\\,\\text{bit/mẫu}$. Suy ra: $$F_s = \\frac{10\\,000}{10} = 1000\\,\\text{Hz}$$ Hai thành phần tần số của $x_a(t)$ là $f_1 = 300\\,\\text{Hz}$ và $f_2 = 900\\,\\text{Hz}$, nên tốc độ Nyquist là $F_N = 2 \\times 900 = 1800\\,\\text{Hz}$.<br>(b) Thay $t = n/1000$: $$x(n) = 3\\cos(0.6\\pi n) + 2\\cos(1.8\\pi n) = 3\\cos(0.6\\pi n) + 2\\cos(0.2\\pi n)$$ Các tần số rời rạc là $f_1' = 0.3$ và $f_2' = 0.1$ chu kỳ/mẫu (tức $0.6\\pi$ và $0.2\\pi$ rad/mẫu).<br>(c) Biên độ cực đại của $x_a(t)$ là $3 + 2 = 5$, khoảng động là $[-5, 5]$ (độ rộng $10$). Bước lượng tử là: $$\\Delta = \\frac{10}{1024} \\approx 0.00977$$ (hoặc $10/1023 \\approx 0.00978$ nếu tính theo $L - 1$ khoảng).<br>(d) Vấn đề: $F_s = 1000\\,\\text{Hz} < F_N = 1800\\,\\text{Hz}$ nên xảy ra <b>chồng phổ (aliasing)</b>, thành phần $900\\,\\text{Hz}$ bị gập về $100\\,\\text{Hz}$. Cách khắc phục: giảm số bit lượng tử (ví dụ $b = 5$ bit, $L = 32$ mức $\\Rightarrow F_s = 2000\\,\\text{Hz} > 1800\\,\\text{Hz}$), tăng tốc độ bit đường truyền ($\\ge 18\\,000\\,\\text{bit/s}$), hoặc đặt bộ lọc thông thấp chống chồng phổ ở $F_s/2 = 500\\,\\text{Hz}$."
  },
  {
    id: "it4172_ch01_013",
    chapter: 1,
    topic: "ADC & DAC với chu kỳ khác nhau",
    source: "Problems1 · Ex7",
    type: "essay",
    q: "Cho tín hiệu $x_a(t) = 3\\cos(100\\pi t) + 2\\sin(250\\pi t)$ đi qua khối ADC có chu kỳ lấy mẫu $T = 5\\,\\text{ms}$ thu được $x(n)$, sau đó đưa qua khối DAC + bộ lọc làm mịn lý tưởng có chu kỳ $T' = 1\\,\\text{ms}$ thu được $y_a(t)$. Xác định $y_a(t)$.",
    hint: "Tính $x(n) = x_a(nT)$, quy về tần số trong $(-\\pi, \\pi]$, rồi thay $n = t/T'$.",
    exp: "Bước 1: Lấy mẫu với $T = 0.005\\,\\text{s}$ ($F_s = 200\\,\\text{Hz}$): $$x(n) = 3\\cos(0.5\\pi n) + 2\\sin(1.25\\pi n)$$ Vì $\\sin(1.25\\pi n) = \\sin(2\\pi n - 0.75\\pi n) = -\\sin(0.75\\pi n)$, ta được: $$x(n) = 3\\cos(0.5\\pi n) - 2\\sin(0.75\\pi n)$$ Bước 2: Khôi phục với $T' = 0.001\\,\\text{s}$ ($F_s' = 1000\\,\\text{Hz}$), thay $n = 1000t$: $$y_a(t) = 3\\cos(500\\pi t) - 2\\sin(750\\pi t)$$"
  },
  {
    id: "it4172_ch01_014",
    chapter: 1,
    topic: "Số bit và SQNR khi lượng tử hóa",
    source: "Problems1 · Ex8 (a)",
    type: "sa",
    q: "Tín hiệu $x(n) = 6.35\\cos\\left(\\dfrac{\\pi}{10}n\\right)$ được lượng tử hóa đều với bước lượng tử $\\Delta = 0.1$. Cần tối thiểu bao nhiêu bit cho mỗi mẫu?",
    ans: 7,
    tol: 0.005,
    unit: "bit",
    disp: "7 bit",
    hint: "Khoảng giá trị của tín hiệu là $[-6.35, 6.35]$. Số mức tối thiểu $L \\ge \\dfrac{V_{pp}}{\\Delta}$ và $b = \\lceil \\log_2 L \\rceil$.",
    exp: "Biên độ đỉnh-đỉnh là $V_{pp} = 2 \\times 6.35 = 12.7$. Số mức tối thiểu là $L_{\\text{req}} = \\dfrac{12.7}{0.1} = 127$.<br>Do đó cần $b = \\lceil \\log_2 127 \\rceil =$ <b>7 bit</b> ($L = 2^7 = 128$ mức). Với $\\Delta = 0.1$, $P_x = 6.35^2/2 = 20.16125$, $P_q = 0.1^2/12 \\approx 8.333 \\times 10^{-4}$ nên $\\mathrm{SQNR} = 10\\log_{10}(P_x/P_q) \\approx 43.84\\,\\text{dB}$ (công thức xấp xỉ $6.02b + 1.76 = 43.90\\,\\text{dB}$)."
  },
  {
    id: "it4172_ch01_015",
    chapter: 1,
    topic: "Số bit và SQNR khi lượng tử hóa",
    source: "Problems1 · Ex8 (b)",
    type: "sa",
    q: "Tín hiệu $x(n) = 6.35\\cos\\left(\\dfrac{\\pi}{10}n\\right)$ được lượng tử hóa đều với bước lượng tử $\\Delta = 0.02$. Tính $\\mathrm{SQNR}$ chính xác theo dB (dùng $P_q = \\Delta^2/12$ và $P_x = A^2/2$).",
    ans: 57.82,
    tol: 0.01,
    unit: "dB",
    disp: "57.82 dB",
    hint: "Tính $P_x = \\dfrac{6.35^2}{2}$, $P_q = \\dfrac{0.02^2}{12}$, rồi lấy $10\\log_{10}(P_x/P_q)$.",
    exp: "Với $\\Delta = 0.02$, cần $L_{\\text{req}} = 12.7/0.02 = 635$ mức ($b = 10$ bit, $L = 1024$ mức). Công suất tín hiệu $P_x = 6.35^2/2 = 20.16125$, công suất nhiễu $P_q = 0.02^2/12 \\approx 3.333 \\times 10^{-5}$. Do đó: $$\\mathrm{SQNR} = 10\\log_{10}\\left(\\frac{20.16125}{0.0004/12}\\right) \\approx 57.82\\,\\text{dB}$$"
  },
  {
    id: "it4172_ch01_016",
    chapter: 1,
    topic: "Lấy mẫu & Hiện tượng chồng phổ",
    source: "Lecture Notes · Bài tập 1.2 (tr.40)",
    type: "essay",
    q: "Một tín hiệu analog có phương trình $x_a(t) = 3\\cos(100\\pi t)$.<br>(a) Xác định tần số lấy mẫu tối thiểu để tránh trùm phổ.<br>(b) Giả sử tín hiệu được lấy mẫu với $F_s = 200\\,\\text{Hz}$. Xác định tín hiệu rời rạc tương ứng.<br>(c) Giả sử tín hiệu được lấy mẫu với $F_s = 75\\,\\text{Hz}$. Xác định tín hiệu rời rạc tương ứng.<br>(d) Xác định tần số $0 < F_a < F_s/2$ để các mẫu trùng với kết quả ở câu (c).",
    hint: "Thay $t = n/F_s$ và rút gọn tần số góc về đoạn $[0, \\pi]$ nhờ tính tuần hoàn và chẵn của hàm $\\cos$.",
    exp: "(a) Tín hiệu có $f_0 = 50\\,\\text{Hz}$, nên tần số lấy mẫu tối thiểu để tránh trùm phổ là $F_{\\min} = 2f_0 = 100\\,\\text{Hz}$.<br>(b) Với $F_s = 200\\,\\text{Hz}$: $$x(n) = 3\\cos\\left(\\frac{100\\pi n}{200}\\right) = 3\\cos\\left(\\frac{\\pi n}{2}\\right)$$<br>(c) Với $F_s = 75\\,\\text{Hz}$: $$x(n) = 3\\cos\\left(\\frac{100\\pi n}{75}\\right) = 3\\cos\\left(\\frac{4\\pi n}{3}\\right) = 3\\cos\\left(\\frac{2\\pi n}{3}\\right)$$<br>(d) Để $2\\pi F_a / 75 = 2\\pi / 3$ với $0 < F_a < 37.5\\,\\text{Hz}$, ta thu được $F_a = 25\\,\\text{Hz}$."
  },
  {
    id: "it4172_ch01_017",
    chapter: 1,
    topic: "Chồng phổ khi lấy mẫu",
    source: "Lecture Notes · Bài tập 1.3 (tr.40)",
    type: "mc",
    q: "Lấy mẫu hai tín hiệu $x_1(t) = \\cos(2\\pi 10 t)$ và $x_2(t) = \\cos(2\\pi 50 t)$ với cùng tần số lấy mẫu $F_s = 40\\,\\text{Hz}$. Nhận xét nào sau đây đúng về $x_1(n)$ và $x_2(n)$?",
    opts: [
      "Hai tín hiệu rời rạc hoàn toàn giống nhau: $x_1(n) = x_2(n) = \\cos(\\pi n/2)$.",
      "Hai tín hiệu ngược dấu nhau: $x_2(n) = -x_1(n)$.",
      "Tín hiệu $x_2(n)$ có tần số gấp 5 lần $x_1(n)$.",
      "Tín hiệu $x_2(n)$ triệt tiêu bằng 0 với mọi $n$."
    ],
    ans: 0,
    hint: "Thay $t = n/40$ vào cả hai biểu thức và dùng tính tuần hoàn $2\\pi$ của hàm $\\cos$.",
    exp: "Ta có $x_1(n) = \\cos(2\\pi \\cdot 10 n / 40) = \\cos(\\pi n/2)$ và $x_2(n) = \\cos(2\\pi \\cdot 50 n / 40) = \\cos(2\\pi n + \\pi n/2) = \\cos(\\pi n/2)$. Do $50 = 10 + 40$, hai tín hiệu bị chồng phổ nên <b>Hai tín hiệu rời rạc hoàn toàn giống nhau: $x_1(n) = x_2(n) = \\cos(\\pi n/2)$.</b>"
  },
  {
    id: "it4172_ch01_018",
    chapter: 1,
    topic: "Phép trễ và đảo trục tín hiệu",
    source: "Lecture Notes · Bài tập 1.5 (tr.40–41)",
    type: "essay",
    q: "Cho tín hiệu $x(n)$ trong hình vẽ gốc (từ $n = -3$ đến $n = 4$):<br>(a) Thực hiện phép trễ 2 mẫu trên $x(n)$ được $x_1(n)$, sau đó đảo trục $x_1(n)$ được $x_2(n)$.<br>(b) Thực hiện đảo trục $x(n)$ được $x_3(n)$, sau đó trễ 2 mẫu trên $x_3(n)$ được $x_4(n)$.<br>(c) So sánh hai tín hiệu $x_2(n)$ và $x_4(n)$.",
    visual: {
      kind: "stem",
      points: [[-3, 2], [-2, 2], [-1, 2], [0, 0], [1, 1], [2, 2], [3, 3], [4, 4]],
      nMin: -4,
      nMax: 5,
      caption: "Tín hiệu x(n) gốc (Lecture Notes, Bài tập 1.5, tr.41)"
    },
    hint: "Phép dịch rồi đảo trục KHÔNG giao hoán với đảo trục rồi dịch: thay biến $n$ cẩn thận ở từng bước.",
    exp: "(a) Trễ 2 mẫu: $x_1(n) = x(n - 2)$. Đảo trục $x_1(n)$: $$x_2(n) = x_1(-n) = x(-n - 2)$$ Tín hiệu $x_2(n)$ khác $0$ trên đoạn $-6 \\le n \\le 1$.<br>(b) Đảo trục: $x_3(n) = x(-n)$. Trễ 2 mẫu trên $x_3(n)$: $$x_4(n) = x_3(n - 2) = x(-(n - 2)) = x(2 - n)$$ Tín hiệu $x_4(n)$ khác $0$ trên đoạn $-2 \\le n \\le 5$.<br>(c) Hai tín hiệu <b>khác nhau</b> ($x_2(n) = x_4(n + 4)$): phép trễ và phép đảo trục không giao hoán."
  },
  {
    id: "it4172_ch01_019",
    chapter: 1,
    topic: "Kiểm tra tính tuyến tính của hệ thống",
    source: "Lecture Notes · Bài tập 1.8 (tr.42)",
    type: "ms",
    q: "Trong các hệ thống rời rạc sau (Bài tập 1.8 Lecture Notes), chọn tất cả các hệ thống <b>tuyến tính</b>:",
    opts: [
      "$y(n) = n x(n)$",
      "$y(n) = x(n^2)$",
      "$y(n) = x^2(n)$",
      "$y(n) = A x(n) + B$ với $B \\ne 0$"
    ],
    ans: [0, 1],
    hint: "Kiểm tra nguyên lý xếp chồng $T[a x_1(n) + b x_2(n)] = a T[x_1(n)] + b T[x_2(n)]$.",
    exp: "<b>$y(n) = n x(n)$</b> và <b>$y(n) = x(n^2)$</b> đều thỏa mãn nguyên lý xếp chồng nên là hệ tuyến tính (tuy nhiên đều không bất biến). Hệ $y(n) = x^2(n)$ và hệ $y(n) = A x(n) + B$ ($B \\ne 0$) đều phi tuyến (tương tự $y(n) = e^{x(n)}$ cũng phi tuyến)."
  },
  {
    id: "it4172_ch01_020",
    chapter: 1,
    topic: "Tích chập tuyến tính rời rạc",
    source: "Lecture Notes · Bài tập 1.9 (tr.42)",
    type: "essay",
    q: "Biết một hệ thống tuyến tính bất biến có đáp ứng xung (nguyên văn giáo trình): $$h(n) = \\begin{cases} 1 - \\frac{1}{4}, & 0 \\le n \\le 4 \\\\ 0, & \\text{otherwise} \\end{cases}$$ và tín hiệu vào $x(n) = \\mathrm{rect}_3(n)$. Hãy tính đáp ứng $y(n)$.",
    hint: "Áp dụng công thức tích chập $y(n) = \\sum_{k=0}^{2} x(k) h(n - k)$ với $L_y = L_x + L_h - 1 = 7$.",
    exp: "Theo đúng biểu thức in trong giáo trình, $h(n) = \\{0.75, 0.75, 0.75, 0.75, 0.75\\}$ ($0 \\le n \\le 4$) và $x(n) = \\{1, 1, 1\\}$ ($0 \\le n \\le 2$). Tích chập cho 7 mẫu trên $0 \\le n \\le 6$: $$y(n) = \\{0.75,\\; 1.5,\\; 2.25,\\; 2.25,\\; 2.25,\\; 1.5,\\; 0.75\\}$$ Ghi chú: giáo trình có thể đánh máy nhầm $1 - n/4$ thành $1 - 1/4$; nếu lấy $h(n) = 1 - n/4 = \\{1, 0.75, 0.5, 0.25, 0\\}$ thì $y(n) = \\{1,\\; 1.75,\\; 2.25,\\; 1.5,\\; 0.75,\\; 0.25,\\; 0\\}$."
  },
  {
    id: "it4172_ch01_021",
    chapter: 1,
    topic: "Ghép nối tiếp và song song LTI",
    source: "Lecture Notes · Bài tập 1.10 (tr.42)",
    type: "essay",
    q: "Tìm đáp ứng xung tương đương $h(n)$ của hệ thống gồm $h_1(n)$ mắc song song với $h_2(n)$, sau đó mắc nối tiếp với $h_3(n)$, biết:<br>$h_1(n) = 1 - \\frac{1}{2}$ với $0 \\le n \\le 2$ (và bằng $0$ ngoài đoạn đó),<br>$h_2(n) = \\frac{1}{2}\\delta(n) + u(n-2) - u(n-4)$,<br>$h_3(n) = \\mathrm{rect}_3(n)$.",
    hint: "Tính $h_{12}(n) = h_1(n) + h_2(n)$ rồi lấy tích chập $h(n) = h_{12}(n) * h_3(n)$.",
    exp: "Theo nguyên văn giáo trình: $h_1(n) = \\{0.5, 0.5, 0.5\\}$ ($0 \\le n \\le 2$) và $h_2(n) = \\{0.5, 0, 1, 1\\}$ ($0 \\le n \\le 3$).<br>Nhánh song song: $h_{12}(n) = h_1(n) + h_2(n) = \\{1,\\; 0.5,\\; 1.5,\\; 1\\}$ ($0 \\le n \\le 3$).<br>Mắc nối tiếp với $h_3(n) = \\{1, 1, 1\\}$ ($0 \\le n \\le 2$): $$h(n) = h_{12}(n) * h_3(n) = \\{1,\\; 1.5,\\; 3,\\; 3,\\; 2.5,\\; 1\\}, \\quad 0 \\le n \\le 5$$"
  },
  {
    id: "it4172_ch01_022",
    chapter: 1,
    topic: "Tính nhân quả và đáp ứng xung",
    source: "Lecture Notes · Bài tập 1.11 (tr.42)",
    type: "essay",
    q: "Tính đáp ứng xung $h(n)$ và khảo sát tính nhân quả của các hệ thống sau:<br>(a) $y(n) = 2x(n) + 3x(n-1)$<br>(b) $y(n) = 4x(n+1) + 5x(n+2)$<br>(c) $y(n) = 4x(n+1) + 2x(n) + 3x(n-1)$<br>(d) $y(n) - a y(n-1) = x(n)$",
    hint: "Hệ TTBB nhân quả khi và chỉ khi $h(n) = 0$ với mọi $n < 0$.",
    exp: "(a) $h(n) = 2\\delta(n) + 3\\delta(n-1)$: <b>nhân quả</b>.<br>(b) $h(n) = 4\\delta(n+1) + 5\\delta(n+2)$: <b>không nhân quả</b> (phản nhân quả vì chỉ khác 0 tại $n < 0$).<br>(c) $h(n) = 4\\delta(n+1) + 2\\delta(n) + 3\\delta(n-1)$: <b>không nhân quả</b> (hai phía).<br>(d) Với điều kiện đầu nghỉ: $h(n) = a^n u(n)$: <b>nhân quả</b> (giả sử nghiệm nhân quả)."
  },
  {
    id: "it4172_ch01_023",
    chapter: 1,
    topic: "Điều kiện ổn định BIBO",
    source: "Lecture Notes · Bài tập 1.12 (tr.43)",
    type: "essay",
    q: "(a) Tìm điều kiện của $a$ để hệ nhân quả $y(n) - a y(n-1) = x(n)$ ổn định BIBO.<br>(b) Tìm điều kiện của $a$ và $b$ để hệ thống có đáp ứng xung $$h(n) = \\begin{cases} a^n, & n \\ge 0 \\\\ b^n, & n < 0 \\end{cases}$$ ổn định BIBO.",
    hint: "Hệ TTBB ổn định BIBO khi và chỉ khi $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$.",
    exp: "(a) Hệ nhân quả có $h(n) = a^n u(n)$. Chuỗi hình học hội tụ khi và chỉ khi $|a| < 1$ (khi đó $S = \\dfrac{1}{1-|a|} < \\infty$).<br>(b) Tách tổng tuyệt đối thành hai phần: $$S = \\sum_{n=0}^{\\infty} |a|^n + \\sum_{m=1}^{\\infty} |b|^{-m}$$ Phần đầu hội tụ khi $|a| < 1$, phần sau hội tụ khi $|b|^{-1} < 1 \\Leftrightarrow |b| > 1$. Vậy điều kiện ổn định là <b>$|a| < 1$ và $|b| > 1$</b>."
  },
  {
    id: "it4172_ch01_024",
    chapter: 1,
    topic: "Dạng trực tiếp I, II và mã giả",
    source: "Lecture Notes · Bài tập 1.13 (tr.43)",
    type: "essay",
    q: "Vẽ sơ đồ dạng trực tiếp I, II và viết mã giả thực hiện các hệ thống sau:<br>(a) $y(n) - 2y(n-1) + 3y(n-2) = x(n) + x(n-1) + 2x(n-4)$<br>(b) $5y(n) + 3y(n-1) + 6y(n-4) = x(n) + 3x(n-2) + 5x(n-3)$<br>(c) $2y(n) + 6y(n-3) + 3y(n-4) = x(n)$<br>(d) $3y(n) = x(n-1) + 3x(n-3) + 4x(n-5)$",
    hint: "Chuẩn hóa hệ số của $y(n)$ về $1$ trước khi xác định các hệ số $a_k, b_k$ và số phần tử trễ $D$ của dạng trực tiếp II ($\\max(M, N)$).",
    exp: "Với phương trình dạng $y(n) = \\sum_{k=0}^{M} b_k x(n-k) - \\sum_{k=1}^{N} a_k y(n-k)$, dạng trực tiếp II dùng biến trung gian $w(n) = x(n) - \\sum a_k w(n-k)$ và $y(n) = \\sum b_k w(n-k)$ với $\\max(M, N)$ khâu trễ:<br>(a) $a = [2, -3]$ (chuyển vế), $b = [1, 1, 0, 0, 2]$; số khâu trễ dạng II là $4$.<br>(b) Chia 5: $y(n) = -0.6y(n-1) - 1.2y(n-4) + 0.2x(n) + 0.6x(n-2) + x(n-3)$; số khâu trễ dạng II là $4$.<br>(c) Chia 2: $y(n) = -3y(n-3) - 1.5y(n-4) + 0.5x(n)$; số khâu trễ dạng II là $4$.<br>(d) Hệ FIR chia 3: $y(n) = \\frac{1}{3}x(n-1) + x(n-3) + \\frac{4}{3}x(n-5)$; số khâu trễ là $5$."
  },
  {
    id: "it4172_ch01_025",
    chapter: 1,
    topic: "Đáp ứng xung và ổn định từ sơ đồ khối",
    source: "Lecture Notes · Bài tập 1.15 (tr.43)",
    type: "mc",
    q: "Xét sơ đồ khối Bài tập 1.15 (Lecture Notes tr.43): $y(n) = x(n) + x(n-3) + y(n-1)$. Hệ thống nhân quả này có ổn định BIBO hay không?",
    opts: [
      "Không ổn định vì có cực tại $z = 1$ trên đường tròn đơn vị.",
      "Ổn định vì chỉ có 3 khâu trễ ở nhánh vào.",
      "Ổn định vì $h(n)$ hữu hạn chiều dài.",
      "Không xác định được nếu không biết $x(n)$."
    ],
    ans: 0,
    hint: "Tính đáp ứng xung $h(n) = u(n) + u(n-3)$ hoặc hàm truyền $H(z) = \\dfrac{1 + z^{-3}}{1 - z^{-1}}$.",
    exp: "Biến đổi Z cho: $$H(z) = \\frac{1 + z^{-3}}{1 - z^{-1}}$$ Cực tại $z = 1$ nằm ngay trên đường tròn đơn vị, tương ứng $h(n) = u(n) + u(n-3)$ có $\\sum |h(n)| = \\infty$. Vì vậy hệ thống <b>Không ổn định vì có cực tại $z = 1$ trên đường tròn đơn vị.</b>"
  },
  {
    id: "it4172_ch01_026",
    chapter: 1,
    topic: "Năng lượng tín hiệu rời rạc",
    source: "Lecture Notes · Ch.1 (Bài 3)",
    type: "sa",
    q: "Tính năng lượng $E$ của tín hiệu rời rạc hữu hạn $x(n) = \\{1, -2, 3, 0, -1\\}$ (chỉ xét các mẫu khác $0$).",
    ans: 15,
    tol: 0.005,
    unit: "",
    disp: "15",
    hint: "Năng lượng tín hiệu rời rạc: $E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$.",
    exp: "$$E = 1^2 + (-2)^2 + 3^2 + 0^2 + (-1)^2 = 1 + 4 + 9 + 0 + 1 = 15$$"
  }
];
