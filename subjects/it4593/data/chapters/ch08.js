window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[8] = [
  {
    id: "ch08_001",
    chapter: 8,
    topic: "PSD qua hệ thống LTI",
    source: "LectureNotes Mục 8.7",
    type: "mc",
    q: "Một tín hiệu $s(t)$ có mật độ phổ công suất (PSD) $G_s(f)$ đi qua hệ thống LTI có đáp ứng tần số $H(f)$. Mật độ phổ công suất $G_r(f)$ của tín hiệu đầu ra $r(t)$ là:",
    svg: null,
    opts: [
      "$G_r(f) = H(f)\\,G_s(f)$",
      "$G_r(f) = |H(f)|^2\\,G_s(f)$",
      "$G_r(f) = |H(f)|\\,G_s(f)$",
      "$G_r(f) = H^*(f)\\,G_s(f)$"
    ],
    ans: 1,
    hint: "PSD tỷ lệ với bình phương mô-đun của phổ biên độ.",
    exp: "Vì $R(f) = H(f)S(f)$ nên mật độ phổ công suất đầu ra là $G_r(f) = |H(f)|^2 G_s(f)$."
  },
  {
    id: "ch08_002",
    chapter: 8,
    topic: "PSD tín hiệu đối cực băng gốc",
    source: "LectureNotes Mục 8.5 & 8.6",
    type: "mc",
    q: "PSD của tín hiệu điều chế số băng gốc $s(t) = \\sum a[n]p(t-nT)$ có dạng: $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_m |P(m/T)|^2\\delta\\!\\left(f - \\frac{m}{T}\\right).$$ Khi nào tín hiệu <b>KHÔNG</b> chứa các vạch phổ rời rạc (bao gồm thành phần DC)?",
    svg: null,
    opts: [
      "Khi phương sai $\\sigma_a^2 = 0$.",
      "Khi giá trị kỳ vọng $\\mu_a = E\\{a[n]\\} = 0$.",
      "Khi xung tạo dạng $p(t)$ là xung chữ nhật.",
      "Khi tốc độ ký hiệu $R_s = 1/T$ rất lớn."
    ],
    ans: 1,
    hint: "Nhìn vào hệ số đứng trước tổng hàm xung Dirac $\\delta(f - m/T)$.",
    exp: "Thành phần phổ rời rạc tỷ lệ với $\\mu_a^2$, do đó khi $\\mu_a = 0$ (ví dụ Bipolar NRZ với $P(+A)=P(-A)=0.5$) thì thành phần rời rạc triệt tiêu hoàn toàn."
  },
  {
    id: "ch08_003",
    chapter: 8,
    topic: "PSD của xung chữ nhật NRZ",
    source: "LectureNotes Bài tập 8.3",
    type: "mc",
    q: "Một tín hiệu điều chế đối cực $\\mathcal{M} = \\{\\pm A P_T(t)\\}$ có dạng sóng cơ sở $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$ (với $P_T(t) = 1$ trên $[0, T]$) và các ký hiệu đồng xác suất ($\\mu_a = 0$). Mật độ phổ công suất $G_s(f)$ chuẩn hóa có dạng $\\mathrm{sinc}^2(fT)$ như hình vẽ. Búp chính (main lobe, tính cả miền tần số âm và dương) có tổng độ rộng bằng:",
    svg: {
      kind: "psd",
      mode: "sinc2",
      caption: "PSD chuẩn hóa sinc²(fT) của xung chữ nhật NRZ"
    },
    opts: ["$\\dfrac{1}{2T}$", "$\\dfrac{1}{T}$", "$\\dfrac{2}{T}$", "$\\dfrac{4}{T}$"],
    ans: 2,
    hint: "Búp chính trải dài từ $-1/T$ đến $+1/T$.",
    exp: "Hai điểm triệt tiêu đầu tiên nằm tại $f = -1/T$ và $f = +1/T$. Vậy tổng độ rộng búp chính là $2/T$ (còn băng thông phía dương $f > 0$ từ $0$ đến null đầu tiên là $1/T$)."
  },
  {
    id: "ch08_004",
    chapter: 8,
    topic: "PSD tín hiệu điều chế thông dải",
    source: "LectureNotes Mục 8.8",
    type: "mc",
    q: "Khi điều chế tuyến tính $s'(t) = \\sum a[n]p(t-nT)\\cos(2\\pi f_0 t)$ từ tín hiệu băng gốc có PSD $G_s(f)$, mật độ phổ công suất $G_{s'}(f)$ là:",
    svg: null,
    opts: [
      "$G_{s'}(f) = \\dfrac{1}{2}[G_s(f - f_0) + G_s(f + f_0)]$",
      "$G_{s'}(f) = \\dfrac{1}{4}[G_s(f - f_0) + G_s(f + f_0)]$",
      "$G_{s'}(f) = G_s(f - f_0)$",
      "$G_{s'}(f) = 2G_s(f)\\cos(2\\pi f_0 t)$"
    ],
    ans: 1,
    hint: "Vì $\\cos(2\\pi f_0 t) = \\frac{1}{2}(e^{j2\\pi f_0 t} + e^{-j2\\pi f_0 t})$, bình phương hệ số $\\frac{1}{2}$ lên!",
    exp: "Trong miền tần số, phổ biên độ nhân $\\frac{1}{2}$ và dịch tới $\\pm f_0$, nên PSD (tỷ lệ bình phương biên độ) có hệ số $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$: $G_{s'}(f) = \\frac{1}{4}[G_s(f-f_0) + G_s(f+f_0)]$."
  },
  {
    id: "ch08_005",
    chapter: 8,
    topic: "PSD của xung sinc(t/T)",
    source: "LectureNotes Mục 8.9 & Bài tập 8.6",
    type: "mc",
    q: "Một tín hiệu tắt dần trong miền thời gian có dạng xung cơ sở chuẩn hóa năng lượng (với $\\mu_a = 0$ và phương sai chuỗi ký hiệu $\\sigma_a^2 = A^2 T$): $$p(t) = \\dfrac{1}{\\sqrt{T}}\\dfrac{\\sin(\\pi t/T)}{\\pi t/T}.$$ Mật độ phổ công suất $G_s(f)$ của tín hiệu truyền là:",
    svg: {
      kind: "psd",
      mode: "ideal",
      caption: "PSD hình chữ nhật lý tưởng trên [-1/2T, 1/2T] của xung sinc(t/T)"
    },
    opts: [
      "$G_s(f) = A^2 T\\,\\mathrm{rect}_{1/T}(f)$ (khác $0$ trên $[-1/2T,\\; 1/2T]$).",
      "$G_s(f) = A^2 T\\,\\mathrm{sinc}^2(fT)$.",
      "$G_s(f) = \\dfrac{A^2}{T}\\,\\mathrm{rect}_{2/T}(f)$.",
      "$G_s(f)$ trải rộng vô hạn không tắt."
    ],
    ans: 0,
    hint: "Biến đổi Fourier của hàm $\\mathrm{sinc}$ trong miền thời gian là hàm $\\mathrm{rect}$ trong miền tần số!",
    exp: "Vì $P(f) = \\sqrt{T}\\,\\mathrm{rect}_{1/T}(f)$ nên $|P(f)|^2 = T\\,\\mathrm{rect}_{1/T}(f)$, dẫn tới $G_s(f) = A^2 T\\,\\mathrm{rect}_{1/T}(f)$ (giới hạn băng tuyệt đối ở $B = 1/(2T)$)."
  },
  {
    id: "ch08_006",
    chapter: 8,
    topic: "Tham số tiệm cận của 4-PSK",
    source: "LectureNotes Bài tập 8.2",
    type: "ms",
    q: "Xét tín hiệu 4-PSK (QPSK) với năng lượng mỗi bit $E_b$, truyền qua kênh AWGN và sử dụng gán nhãn Gray. Chọn tất cả các tham số tiệm cận <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Khoảng cách cực tiểu $d_{\\min} = 2\\sqrt{E_b}$ ($= \\sqrt{2E_s}$).",
      "Số cặp lân cận gần nhất trung bình trên mỗi ký hiệu $A_{\\min} = 2$.",
      "Khoảng cách Hamming cực tiểu giữa hai ký hiệu kề nhau $w_{\\min} = 1$.",
      "Số bit trên mỗi ký hiệu $k = \\log_2(4) = 2$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Trên hình vuông 4 điểm của QPSK, mỗi điểm có 2 lân cận kề cạnh và mỗi cạnh chỉ khác 1 bit với mã Gray.",
    exp: "Cả 4 tham số đều ĐÚNG! Thay vào công thức tiệm cận: $P_e \\approx 2Q(d_{\\min}/\\sqrt{2N_0}) = \\operatorname{erfc}(\\sqrt{E_b/N_0})$ và $P_b \\approx \\frac{1}{2}P_e = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$."
  },
  {
    id: "ch08_007",
    chapter: 8,
    topic: "Mã Gray",
    source: "LectureNotes Mục 8.3",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về gán nhãn Gray (Gray labeling):",
    svg: null,
    opts: [
      "Hai ký hiệu kề nhau trong chòm sao chỉ khác nhau đúng $1$ bit ($w_{\\min} = 1$).",
      "Giúp giảm BER xấp xỉ về $P_b \\approx P_e / \\log_2 m$ ở vùng SNR cao.",
      "Làm giảm trực tiếp SER ($P_e$) của chòm sao.",
      "Không làm thay đổi năng lượng trung bình $E_s$ hay khoảng cách $d_{\\min}$."
    ],
    ans: [0, 1, 3],
    hint: "Ánh xạ nhãn bit chỉ tác động đến quá trình đổi ký hiệu → bit sau khi quyết định.",
    exp: "Mã Gray giữ nguyên hình học chòm sao nên $E_s, d_{\\min}$ và SER ($P_e$) <b>không đổi</b>, nhưng giảm tối thiểu số bit sai khi nhầm sang ký hiệu kề cạnh."
  },
  {
    id: "ch08_008",
    chapter: 8,
    topic: "Tham số tiệm cận của 8-PSK",
    source: "LectureNotes Bài tập 8.5",
    type: "mc",
    q: "Cho một hệ thống $M$-PSK với $M = 8$, năng lượng mỗi bit $E_b$, truyền qua kênh AWGN. Biểu thức tổng quát xác suất lỗi ký hiệu (SER) theo công thức miền tiệm cận là:",
    svg: null,
    opts: [
      "$P_e \\approx \\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right)$",
      "$P_e \\approx \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right)$",
      "$P_e \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_e \\approx 3\\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{4}\\right)$"
    ],
    ans: 0,
    hint: "Mỗi điểm 8-PSK có $A_{\\min} = 2$ lân cận ở khoảng cách $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/8)$.",
    exp: "$$P_e \\approx A_{\\min}\\cdot\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = 2\\cdot\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_s}{N_0}}\\sin\\frac{\\pi}{8}\\right) = \\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right)$$"
  },
  {
    id: "ch08_009",
    chapter: 8,
    topic: "Công thức tiệm cận BER",
    source: "LectureNotes Mục 8.2",
    type: "mc",
    q: "Trong xấp xỉ BER tiệm cận ở SNR cao: $$P_b \\approx \\dfrac{A_{\\min}}{\\log_2 m}\\,Q\\!\\left(\\dfrac{d_{\\min}}{\\sqrt{2N_0}}\\right),$$ đại lượng $A_{\\min}$ có ý nghĩa gì?",
    svg: null,
    opts: [
      "Khoảng cách Euclid lớn nhất trong chòm sao.",
      "Số cặp/số lân cận trung bình ở khoảng cách $d_{\\min}$ (tính trọng số bit khi dùng mã không phải Gray).",
      "Biên độ đỉnh của sóng mang.",
      "Hệ số uốn (roll-off) của bộ lọc."
    ],
    ans: 1,
    hint: "Trong Union Bound, khi SNR cao chỉ giữ lại các số hạng có khoảng cách nhỏ nhất $d_{\\min}$.",
    exp: "Ở SNR cao, số hạng ứng với khoảng cách $d_{\\min}$ chiếm ưu thế tuyệt đối; $A_{\\min}$ là số lân cận trung bình ở khoảng cách $d_{\\min}$."
  },
  {
    id: "ch08_010",
    chapter: 8,
    topic: "PSD và Hàm tự tương quan",
    source: "LectureNotes Mục 8.4",
    type: "mc",
    q: "Theo định lý Wiener–Khinchin, mật độ phổ công suất $G_s(f)$ của một tiến trình ngẫu nhiên dừng theo nghĩa rộng (WSS) là:",
    svg: null,
    opts: [
      "Biến đổi Fourier của hàm tự tương quan $R_s(\\tau)$.",
      "Bình phương hàm tự tương quan $R_s^2(\\tau)$.",
      "Đạo hàm bậc nhất của $R_s(\\tau)$.",
      "Tích chập của $s(t)$ với chính nó."
    ],
    ans: 0,
    hint: "$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\}$.",
    exp: "Định lý Wiener–Khinchin khẳng định $G_s(f) = \\int_{-\\infty}^{\\infty} R_s(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau$."
  },
  {
    id: "ch08_011",
    chapter: 8,
    topic: "Độ rộng búp chính thông dải",
    source: "LectureNotes Bài tập 8.4",
    type: "sa",
    q: "Một tín hiệu điều chế thông dải có dạng xung $$p(t) = \\sqrt{\\frac{2}{T}}\\,P_T(t)\\cos(2\\pi f_0 t),$$ với độ rộng xung $T = 0.5\\,\\mu\\text{s}$, tần số sóng mang $f_0 = 20\\,\\text{MHz}$ và $\\mu_a = 0$ ($P_T(t) = 1$ trên $[0, T]$). Độ rộng băng thông búp chính của $G_s(f)$ (từ null trái đến null phải quanh $+f_0$) bằng bao nhiêu?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "MHz",
    disp: "4 MHz (= 2/T)",
    hint: "Tốc độ ký hiệu $R_s = 1/T = 2\\,\\text{MBaud}$, độ rộng búp chính thông dải là $2/T$.",
    exp: "Từ (8.56), búp chính quanh $+f_0$ nằm trong khoảng $[f_0 - 1/T,\\; f_0 + 1/T]$, có độ rộng:<br>$$B_{\\text{main}} = \\frac{2}{T} = \\frac{2}{0.5\\times 10^{-6}} = 4\\,\\text{MHz}$$"
  },
  {
    id: "ch08_012",
    chapter: 8,
    topic: "Kiểm tra hệ không méo phổ",
    source: "LectureNotes Mục 8.7",
    type: "mc",
    q: "Nếu mật độ phổ công suất tín hiệu vào $G_s(f)$ trải rộng không giới hạn băng tần, điều kiện để một hệ thống LTI có đáp ứng tần số $H(f)$ không làm méo phổ tín hiệu là:",
    svg: null,
    opts: [
      "$|H(f)| = 1$ (hoặc hằng số khác $0$) trên toàn bộ trục tần số.",
      "$H(f) = 0$ tại mọi tần số.",
      "$H(f)$ là hàm giảm tuyến tính theo tần số.",
      "Chỉ cần $H(0) = 1$."
    ],
    ans: 0,
    hint: "Xét phương trình $G_r(f) = |H(f)|^2 G_s(f)$.",
    exp: "Để $G_r(f) \\propto G_s(f)$ trên mọi tần số khi $G_s(f)$ không giới hạn băng, cần $|H(f)| = c$ (hằng số) trên toàn bộ dải tần."
  },
  {
    id: "ch08_013",
    chapter: 8,
    topic: "Búp phụ PSD xung chữ nhật",
    source: "LectureNotes Mục 8.8",
    type: "mc",
    q: "Đối với mật độ phổ công suất dạng $\\mathrm{sinc}^2((f-f_0)T)$, độ rộng của mỗi <b>búp phụ</b> (side lobe) bằng:",
    svg: null,
    opts: ["$\\dfrac{1}{2T}$", "$\\dfrac{1}{T}$", "$\\dfrac{2}{T}$", "$\\dfrac{4}{T}$"],
    ans: 1,
    hint: "Các điểm không nằm tại $f - f_0 = \\pm 1/T, \\pm 2/T, \\pm 3/T, \\dots$",
    exp: "Khoảng cách giữa hai điểm không liên tiếp cùng phía là $1/T$ (nên mỗi búp phụ rộng $1/T$, còn búp chính rộng gấp đôi là $2/T$)."
  },
  {
    id: "ch08_014",
    chapter: 8,
    topic: "Phương sai chuỗi ký hiệu đối cực",
    source: "LectureNotes Bài tập 8.3",
    type: "mc",
    q: "Một tín hiệu điều chế đối cực $\\mathcal{M} = \\{\\pm A P_T(t)\\}$ có dạng sóng cơ sở $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, tương ứng chuỗi ký hiệu $a[n] \\in \\{-\\alpha, +\\alpha\\}$ đồng xác suất ($\\alpha = A\\sqrt{T}$). Kỳ vọng $\\mu_a$ và phương sai $\\sigma_a^2$ của chuỗi $a[n]$ lần lượt là:",
    svg: null,
    opts: [
      "$\\mu_a = 0,\\quad \\sigma_a^2 = A^2 T$",
      "$\\mu_a = \\alpha,\\quad \\sigma_a^2 = 0$",
      "$\\mu_a = 0,\\quad \\sigma_a^2 = 2A^2 T$",
      "$\\mu_a = 0,\\quad \\sigma_a^2 = A^2 / T$"
    ],
    ans: 0,
    hint: "$\\sigma_a^2 = E\\{a[n]^2\\} - \\mu_a^2$.",
    exp: "$\\mu_a = 0.5(-\\alpha + \\alpha) = 0$.<br>$\\sigma_a^2 = 0.5((-\\alpha)^2 + \\alpha^2) = \\alpha^2 = A^2 T$."
  },
  {
    id: "ch08_015",
    chapter: 8,
    topic: "Xấp xỉ BER tiệm cận 4-PSK",
    source: "LectureNotes Bài tập 8.2",
    type: "sa",
    q: "Xét tín hiệu 4-PSK với năng lượng mỗi bit $E_b$, sử dụng gán nhãn Gray, truyền qua kênh AWGN. Sử dụng công thức tiệm cận, tính xấp xỉ BER khi $E_b/N_0 = 12\\,\\text{dB}$? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 9.006e-9,
    tol: 0.03,
    unit: "",
    disp: "9.01e-9",
    hint: "Dùng $P_b \\approx \\frac{1}{2}P_e = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$. Có thể nhập dạng khoa học như <code>1.23e-9</code>.",
    exp: "Đổi $E_b/N_0 = 12\\,\\text{dB} = 10^{1.2} \\approx 15.849$.<br>$$P_e \\approx 2\\cdot\\frac{1}{2}\\operatorname{erfc}(\\sqrt{15.849}) \\approx 1.801\\times 10^{-8}$$<br>$$P_b \\approx \\frac{P_e}{2} \\approx 9.01\\times 10^{-9}$$"
  },
  {
    id: "ch08_016",
    chapter: 8,
    topic: "Xấp xỉ BER tiệm cận 8-PSK",
    source: "LectureNotes Bài tập 8.5",
    type: "sa",
    q: "Cho một hệ thống $M$-PSK với $M = 8$, năng lượng mỗi bit $E_b$, truyền qua kênh AWGN. Sử dụng $E_b/N_0 = 15\\,\\text{dB}$, tính xấp xỉ BER theo công thức tiệm cận cho gán nhãn Gray? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 4.516e-8,
    tol: 0.03,
    unit: "",
    disp: "4.52e-8",
    hint: "Đổi $E_b/N_0 = 15\\,\\text{dB} = 10^{1.5} \\approx 31.623$. Với 8-PSK mã Gray ($k = 3$), dùng $P_e \\approx \\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right)$ rồi $P_b \\approx P_e / 3$.",
    exp: "Đổi $E_b/N_0 = 15\\,\\text{dB} = 10^{1.5} \\approx 31.623$.<br>$$P_e \\approx \\operatorname{erfc}\\!\\left(\\sqrt{3\\cdot 31.623}\\sin\\frac{\\pi}{8}\\right) \\approx \\operatorname{erfc}(3.7274) \\approx 1.355\\times 10^{-7}$$<br>$$P_b \\approx \\frac{P_e}{\\log_2 8} = \\frac{1.355\\times 10^{-7}}{3} \\approx 4.52\\times 10^{-8}$$"
  },
  {
    id: "ch08_017",
    chapter: 8,
    topic: "Phổ biên độ Fourier",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Xét tín hiệu có dạng $s(t) = e^{-|t|}$. Biểu thức của phổ biên độ $|S(f)|$ của tín hiệu này là gì?",
    svg: null,
    opts: [
      "$|S(f)| = \\frac{1}{\\pi(1 + 4\\pi^2 f^2)}$",
      "$|S(f)| = \\frac{2}{1 + 4\\pi^2 f^2}$",
      "$|S(f)| = \\frac{1}{1 + 4\\pi^2 f^2}$",
      "$|S(f)| = \\frac{2\\pi}{1 + 4\\pi^2 f^2}$"
    ],
    ans: 1,
    hint: "Biến đổi Fourier $S(f) = \\int_{-\\infty}^{\\infty} e^{-|t|} e^{-j2\\pi f t}\\,dt$, tách đôi trên $(-\\infty, 0]$ và $[0, +\\infty)$.",
    exp: "Ta có $S(f) = \\frac{1}{1 + j2\\pi f} + \\frac{1}{1 - j2\\pi f} = \\frac{2}{1 + (2\\pi f)^2} = \\frac{2}{1 + 4\\pi^2 f^2} > 0$, nên $|S(f)| = \\frac{2}{1 + 4\\pi^2 f^2}$."
  },
  {
    id: "ch08_018",
    chapter: 8,
    topic: "Tính chất dịch tần Fourier",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Xét tín hiệu có dạng $s(t) = A\\cos(2\\pi f_0 t)\\,e^{-j2\\pi f_1 t}$. Biểu thức của biến đổi Fourier $S(f)$ của tín hiệu này là gì?",
    svg: null,
    opts: [
      "$S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$",
      "$S(f) = A[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$S(f) = \\frac{A}{2}[\\delta(f - f_1 - f_0) + \\delta(f - f_1 + f_0)]$",
      "$S(f) = A[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$"
    ],
    ans: 0,
    hint: "Nhớ tính chất dịch tần: $\\mathcal{F}\\{x(t) e^{-j2\\pi f_1 t}\\} = X(f + f_1)$.",
    exp: "Vì $\\mathcal{F}\\{A\\cos(2\\pi f_0 t)\\} = \\frac{A}{2}[\\delta(f - f_0) + \\delta(f + f_0)]$, nhân với $e^{-j2\\pi f_1 t}$ dịch phổ sang trái $f_1$: $S(f) = \\frac{A}{2}[\\delta(f + f_1 - f_0) + \\delta(f + f_1 + f_0)]$."
  },
  {
    id: "ch08_019",
    chapter: 8,
    topic: "PSD xung cosin hữu hạn",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Xét tín hiệu có dạng $s(t) = A\\cos(2\\pi f_0 t)$ với $0 \\le t \\le T$ (bằng $0$ ngoài $[0, T]$). Biểu thức của hàm mật độ phổ công suất (Power Spectral Density – PSD) $S_s(f) = |S(f)|^2/T$ của tín hiệu này (với giả thiết $f_0 T \\gg 1$) xấp xỉ là gì?",
    svg: null,
    opts: [
      "$S_s(f) = \\frac{A^2 T}{4}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$S_s(f) = \\frac{A^2 T}{2}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$S_s(f) = \\frac{A^2}{4T}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$",
      "$S_s(f) = \\frac{A^2}{2T}\\left[\\operatorname{sinc}^2(T(f - f_0)) + \\operatorname{sinc}^2(T(f + f_0))\\right]$"
    ],
    ans: 0,
    hint: "Tích của $\\cos(2\\pi f_0 t)$ và xung vuông độ rộng $T$ có biên độ phổ đỉnh $\\frac{AT}{2}$ quanh $\\pm f_0$.",
    exp: "Biến đổi Fourier của $p_T(t)$ có biên độ $T|\\operatorname{sinc}(fT)|$. Nhân $\\cos(2\\pi f_0 t)$ chia đôi biên độ ở $\\pm f_0$: $|S(f)|^2 \\approx \\frac{A^2 T^2}{4}[\\operatorname{sinc}^2(T(f-f_0)) + \\operatorname{sinc}^2(T(f+f_0))]$. Chia cho $T$ thu được hệ số $\\frac{A^2 T}{4}$."
  },
  {
    id: "ch08_020",
    chapter: 8,
    topic: "Tính chất PSD",
    source: "Quiz 20251 · Ch.8",
    type: "ms",
    q: "Xét hàm mật độ phổ công suất (Power Spectral Density – PSD) của tín hiệu ngẫu nhiên dừng rộng. Trong các phát biểu sau đây, những phát biểu nào là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Hàm mật độ phổ công suất của một tín hiệu có thể được xác định bằng cách lấy biến đổi Fourier của hàm tự tương quan của tín hiệu đó (định lý Wiener–Khinchin).",
      "Hàm mật độ phổ công suất của nhiễu trắng là như nhau ở mọi tần số.",
      "Hàm mật độ phổ công suất của một tín hiệu ngẫu nhiên dừng rộng có thể được dùng để tính toán năng lượng hữu hạn của tín hiệu.",
      "Hàm mật độ phổ công suất của một tín hiệu có thể được dùng để tính toán công suất trung bình của tín hiệu thông qua tích phân theo tần số."
    ],
    ans: [0, 1, 3],
    hint: "Quá trình ngẫu nhiên dừng rộng là tín hiệu công suất (năng lượng vô hạn).",
    exp: "A, B, D đúng theo định lý Wiener–Khinchin. C sai vì quá trình dừng rộng khác 0 có công suất hữu hạn $P = \\int_{-\\infty}^{\\infty} S(f)\\,df$ nhưng năng lượng vô hạn."
  },
  {
    id: "ch08_021",
    chapter: 8,
    topic: "Gán nhãn Gray cho 16-PAM",
    source: "Quiz 20251 · Ch.8",
    type: "ms",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn một chiều ($d = 1$) gồm 16 tín hiệu ($m = 16$), đối xứng qua gốc tọa độ: $$\\overline{\\mathcal{M}} = \\{s_k = (2k - 1 - m)\\alpha,\\; k = 1, 2, \\dots, m\\},$$ trong đó $\\alpha > 0$. Đâu có thể là một cách gán nhãn Gray hợp lệ cho các tín hiệu trong $\\overline{\\mathcal{M}}$?",
    svg: null,
    opts: [
      "$s_1 \\to 0000$, $s_2 \\to 0001$, $s_3 \\to 0010$, $\\dots$, $s_{16} \\to 1111$ (mã nhị phân tự nhiên)",
      "$s_1 \\to 0000$, $s_2 \\to 1000$, $s_3 \\to 1100$, $s_4 \\to 0100$, $s_5 \\to 0110$, $s_6 \\to 1110$, $s_7 \\to 1010$, $s_8 \\to 0010$, $s_9 \\to 0011$, $s_{10} \\to 1011$, $s_{11} \\to 1111$, $s_{12} \\to 0111$, $s_{13} \\to 0101$, $s_{14} \\to 1101$, $s_{15} \\to 1001$, $s_{16} \\to 0001$",
      "$s_1 \\to 0000$, $s_2 \\to 0011$, $s_3 \\to 0110$, $\\dots$, $s_{16} \\to 0111$",
      "$s_1 \\to 0000$, $s_2 \\to 0001$, $s_3 \\to 0011$, $s_4 \\to 0010$, $s_5 \\to 0110$, $s_6 \\to 0111$, $s_7 \\to 0101$, $s_8 \\to 0100$, $s_9 \\to 1100$, $s_{10} \\to 1101$, $s_{11} \\to 1111$, $s_{12} \\to 1110$, $s_{13} \\to 1010$, $s_{14} \\to 1011$, $s_{15} \\to 1001$, $s_{16} \\to 1000$"
    ],
    ans: [1, 3],
    hint: "Kiểm tra khoảng cách Hamming $d_H$ giữa hai chuỗi bit liên tiếp bất kỳ.",
    exp: "Cả B và D đều là chuỗi mã Gray 4-bit hợp lệ (B đảo thứ tự bit so với D) vì 16 nhãn đôi một phân biệt và mọi cặp kề nhau đều có $d_H = 1$. A sai vì $0001$ và $0010$ khác 2 bit; C sai vì $0000$ và $0011$ khác 2 bit."
  },
  {
    id: "ch08_022",
    chapter: 8,
    topic: "Xác suất lỗi chòm sao 8 điểm",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn hai chiều ($d = 2$) gồm 8 tín hiệu ($m = 8$), được biểu diễn như sau: $$\\begin{aligned} \\overline{\\mathcal{M}} = \\{ &s_1 = (\\alpha,\\alpha),\\; s_2 = (\\alpha,0),\\; s_3 = (\\alpha,-\\alpha),\\; s_4 = (0,-\\alpha), \\\\ &s_5 = (-\\alpha,-\\alpha),\\; s_6 = (-\\alpha,0),\\; s_7 = (-\\alpha,\\alpha),\\; s_8 = (0,\\alpha) \\}, \\end{aligned}$$ trong đó $\\alpha > 0$. Khi gửi tín hiệu $s_T \\in \\overline{\\mathcal{M}}$ qua kênh AWGN với mật độ phổ công suất nhiễu $N_0/2$, nhận được tín hiệu $r = s_T + n$, trong đó $n$ là nhiễu Gaussian với phương sai $\\sigma^2 = N_0/2$ trên mỗi trục. Sử dụng tiêu chuẩn ML, xác suất lỗi ký hiệu $P_s(e)$ dưới dạng hàm của tỉ số $E_b/N_0$ khi $E_b/N_0 \\to +\\infty$ là:",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.8, 1.8],
      yRange: [-1.8, 1.8],
      points: [
        { x: 1, y: 1, label: "s₁" }, { x: 1, y: 0, label: "s₂" },
        { x: 1, y: -1, label: "s₃" }, { x: 0, y: -1, label: "s₄" },
        { x: -1, y: -1, label: "s₅" }, { x: -1, y: 0, label: "s₆" },
        { x: -1, y: 1, label: "s₇" }, { x: 0, y: 1, label: "s₈" }
      ],
      caption: "Chòm sao 8 điểm trên biên hình vuông (d_min = α, A_min = 2)"
    },
    opts: [
      "$P_s(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) \\approx 2\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: 2,
    hint: "Tính $E_s = \\frac{4(2\\alpha^2) + 4\\alpha^2}{8}$, $E_b = E_s / 3$, $d_{\\min} = \\alpha$ và đếm số láng giềng cách đúng $\\alpha$ của mỗi điểm.",
    exp: "Ta có $E_s = 1.5\\alpha^2$, $E_b = 0.5\\alpha^2 \\Rightarrow \\alpha^2 = 2E_b$. Vì gốc tọa độ $(0,0)$ không thuộc $\\mathcal{M}$, cả 8 điểm đều có đúng $A_{\\min} = 2$ láng giềng ở khoảng cách $d_{\\min} = \\alpha$. Suy ra $P_s(e) \\approx \\frac{A_{\\min}}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$."
  },
  {
    id: "ch08_023",
    chapter: 8,
    topic: "So sánh BER đối cực vs trực giao",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Trong môi trường nhiễu AWGN, phát biểu nào sau đây là <b>ĐÚNG</b> khi so sánh hiệu năng xác suất lỗi bit (BER) giữa hệ thống sử dụng chùm tín hiệu nhị phân đối cực và chùm tín hiệu trực giao?",
    svg: null,
    opts: [
      "Tín hiệu trực giao có hiệu năng tốt hơn tín hiệu đối cực ở mọi mức $E_b/N_0$.",
      "Tín hiệu đối cực có hiệu năng tốt hơn, cụ thể là có lợi khoảng $3\\,\\text{dB}$ về tỉ số $E_b/N_0$ so với tín hiệu trực giao để đạt cùng một mức BER.",
      "Hai loại tín hiệu này có hiệu năng tương đương nhau về mặt lý thuyết.",
      "Tín hiệu trực giao yêu cầu công suất thu thấp hơn một nửa so với tín hiệu đối cực để đạt cùng một xác suất lỗi."
    ],
    ans: 1,
    hint: "$10\\log_{10}(2) \\approx 3.01\\,\\text{dB}$.",
    exp: "Do $P_b^{\\text{ant}} = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$ còn $P_b^{\\text{orth}} = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/(2N_0)})$, tín hiệu đối cực lợi đúng $3\\,\\text{dB}$ về $E_b/N_0$."
  },
  {
    id: "ch08_024",
    chapter: 8,
    topic: "PSD tín hiệu PAM tổng quát",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Cho tín hiệu truyền đi có dạng $$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]\\,p(t - nT),$$ trong đó chuỗi ký hiệu $a[n]$ là các biến ngẫu nhiên độc lập thống kê, có kỳ vọng bằng $0$ và phương sai $\\sigma_a^2$; $P(f)$ là biến đổi Fourier của $p(t)$. Hàm mật độ phổ công suất $G_s(f)$ của tín hiệu này được tính theo công thức nào?",
    svg: null,
    opts: [
      "$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$",
      "$G_s(f) = \\sigma_a^2 T |P(f)|^2$",
      "$G_s(f) = \\frac{\\sigma_a^2}{T} P(f)$",
      "$G_s(f) = \\sigma_a^2 T P(f)$"
    ],
    ans: 0,
    hint: "PSD luôn thực không âm (chứa $|P(f)|^2$) và tỷ lệ nghịch với chu kỳ ký hiệu $T$.",
    exp: "Khi $a[n]$ độc lập và có kỳ vọng bằng 0, thành phần phổ vạch biến mất và $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$."
  },
  {
    id: "ch08_025",
    chapter: 8,
    topic: "Mục đích của gán nhãn Gray",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Trong các sơ đồ điều chế tín hiệu, phương pháp gán nhãn Gray (Gray labeling) được sử dụng với mục đích chính là gì?",
    svg: null,
    opts: [
      "Để đảm bảo rằng các ký hiệu lân cận nhau (có khoảng cách Euclid nhỏ nhất) chỉ khác nhau 1 bit, giúp giảm thiểu tỷ lệ lỗi bit (BER) khi xảy ra lỗi chọn nhầm sang ký hiệu hàng xóm.",
      "Để tăng khoảng cách Euclid $d_{\\min}$ giữa các điểm tín hiệu trong chùm tín hiệu.",
      "Để làm cho phổ công suất của tín hiệu phẳng hơn trong miền tần số.",
      "Để đơn giản hóa cấu trúc của bộ lọc phối hợp tại phía thu."
    ],
    ans: 0,
    hint: "Nhãn Gray không làm thay đổi hình học chòm sao hay khoảng cách $d_{\\min}$.",
    exp: "Mã Gray ánh xạ các ký hiệu liền kề có khoảng cách Hamming $d_H = 1$, nhờ đó ở SNR cao mỗi lỗi ký hiệu gần như chỉ gây ra 1 lỗi bit ($P_b \\approx P_s / \\log_2 m$)."
  },
  {
    id: "ch08_026",
    chapter: 8,
    topic: "Tiệm cận BER 4-PSK mã Gray",
    source: "Quiz 20251 · Ch.8",
    type: "ms",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn hai chiều ($d = 2$) với 4 điểm tín hiệu ($m = 4$) qua kênh AWGN (phương sai nhiễu $\\sigma^2 = N_0/2$ mỗi trục) được định nghĩa như sau: $$\\begin{aligned} &s_1 = (A, A) \\leftrightarrow 00, &&s_2 = (-A, A) \\leftrightarrow 01, \\\\ &s_3 = (-A, -A) \\leftrightarrow 11, &&s_4 = (A, -A) \\leftrightarrow 10. \\end{aligned}$$ Kết luận nào sau đây là <b>ĐÚNG</b> khi $E_b/N_0 \\to \\infty$?",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-2, 2],
      yRange: [-2, 2],
      points: [
        { x: 1, y: 1, label: "00 (A,A)" },
        { x: -1, y: 1, label: "01 (-A,A)" },
        { x: -1, y: -1, label: "11 (-A,-A)" },
        { x: 1, y: -1, label: "10 (A,-A)" }
      ],
      voronoi: "quadrants",
      caption: "Chòm sao 4-PSK với gán nhãn Gray"
    },
    opts: [
      "$d_{\\min} = 2A$",
      "$A_{\\min} = 2$",
      "$w_{\\min} = 2$",
      "$P_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    ans: [0, 1, 3],
    hint: "Với gán nhãn Gray, mỗi cặp láng giềng gần nhất chỉ khác nhau đúng bao nhiêu bit?",
    exp: "Khoảng cách cạnh hình vuông $d_{\\min} = 2A$, mỗi điểm có $A_{\\min} = 2$ láng giềng gần nhất. Do mã Gray nên $w_{\\min} = 1$ (không phải 2, nên C sai!). Suy ra $P_b(e) \\approx \\frac{A_{\\min} w_{\\min}}{2\\log_2 4}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  },
  {
    id: "ch08_027",
    chapter: 8,
    topic: "Ảnh hưởng đổi nhãn đến BER",
    source: "Quiz 20251 · Ch.8",
    type: "mc",
    q: "Xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn hai chiều ($d = 2$) với 4 điểm tín hiệu ($m = 4$) qua kênh AWGN (phương sai nhiễu $\\sigma^2 = N_0/2$ mỗi trục). Tính xác suất lỗi bit (BER) tiệm cận $P_b(e)$ của hệ thống khi $E_b/N_0 \\to \\infty$ nếu <b>đổi nhãn</b> của $s_3$ cho $s_4$: $$\\begin{aligned} &s_1 = (A, A) \\leftrightarrow 00, &&s_2 = (-A, A) \\leftrightarrow 01, \\\\ &s_3 = (-A, -A) \\leftrightarrow 10, &&s_4 = (A, -A) \\leftrightarrow 11. \\end{aligned}$$",
    svg: null,
    opts: [
      "$\\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\frac{5}{8}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$",
      "$\\frac{7}{8}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$"
    ],
    ans: 0,
    hint: "Tính tổng số bit sai trung bình trên tất cả 4 cặp láng giềng kề nhau: $(s_1,s_2), (s_2,s_3), (s_3,s_4), (s_4,s_1)$.",
    exp: "Khoảng cách Hamming giữa các cặp cạnh: $(00,01)\\to 1$, $(01,10)\\to 2$, $(10,11)\\to 1$, $(11,00)\\to 2$. Tổng số bit sai mỗi điểm trung bình là $\\frac{(1+2)+(1+2)+(2+1)+(2+1)}{4} = 3$. Do đó $P_b(e) \\approx \\frac{3}{2\\cdot 2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)$."
  }
];
