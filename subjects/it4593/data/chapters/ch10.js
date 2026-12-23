window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[10] = [
  {
    id: "ch10_001",
    chapter: 10,
    topic: "Băng thông 2-PAM (bộ lọc lý tưởng)",
    source: "LectureNotes Bài tập 10.1",
    type: "sa",
    q: "Cho một kênh băng tần cơ sở với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$). Hãy tính tốc độ truyền bit lớn nhất $R_b$ (đơn vị kbps) chúng ta có thể truyền qua kênh này với không gian điều chế <b>2-PAM</b> trong trường hợp sử dụng bộ lọc thông thấp lý tưởng?",
    svg: null,
    ans: 8,
    tol: 0.01,
    unit: "kbps",
    disp: "8 kbps",
    hint: "Với $m$-PAM lý tưởng băng gốc: $B = \\dfrac{R_b}{2k} \\Rightarrow R_b = 2kB$ ($k = \\log_2 m$).",
    exp: "Với 2-PAM ($k = 1$) và bộ lọc lý tưởng ($\\alpha = 0$):<br>$$R_b = 2kB = 2\\times 1\\times 4 = 8\\,\\text{kbps}$$"
  },
  {
    id: "ch10_002",
    chapter: 10,
    topic: "Băng thông 2-PAM (RRC)",
    source: "LectureNotes Bài tập 10.1",
    type: "sa",
    q: "Cho một kênh băng tần cơ sở với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$). Hãy tính tốc độ truyền bit lớn nhất $R_b$ (đơn vị kbps) chúng ta có thể truyền qua kênh này với không gian điều chế <b>2-PAM</b> trong trường hợp sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.25$?",
    svg: null,
    ans: 6.4,
    tol: 0.01,
    unit: "kbps",
    disp: "6.4 kbps",
    hint: "Dùng công thức $R_b = \\dfrac{2kB}{1 + \\alpha}$.",
    exp: "$$R_b = \\frac{2\\times 1\\times 4}{1 + 0.25} = \\frac{8}{1.25} = 6.4\\,\\text{kbps}$$"
  },
  {
    id: "ch10_003",
    chapter: 10,
    topic: "Băng thông 256-PAM (lý tưởng & RRC)",
    source: "LectureNotes Bài tập 10.2",
    type: "sa",
    q: "Cho một kênh băng tần cơ sở với băng thông $B = 4000\\,\\text{Hz}$ ($4\\,\\text{kHz}$). Hãy tính tốc độ truyền bit lớn nhất $R_b$ (đơn vị kbps) chúng ta có thể truyền qua kênh này với không gian điều chế <b>256-PAM</b> ($k = \\log_2 256 = 8$) trong trường hợp sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$?",
    svg: null,
    ans: 53.33,
    tol: 0.01,
    unit: "kbps",
    disp: "53.33 kbps",
    hint: "$R_b = \\dfrac{2kB}{1 + \\alpha}$ với $k = 8, B = 4\\,\\text{kHz}, \\alpha = 0.2$.",
    exp: "$$R_b = \\frac{2\\times 8\\times 4}{1 + 0.2} = \\frac{64}{1.2} \\approx 53.33\\,\\text{kbps}$$"
  },
  {
    id: "ch10_004",
    chapter: 10,
    topic: "Biểu đồ mắt (Eye Diagram)",
    source: "LectureNotes Mục 10.2 & Lec09.1",
    type: "ms",
    q: "Chọn tất cả các thông tin hữu ích có thể quan sát trực tiếp từ <b>biểu đồ mắt</b> (eye diagram) tại đầu ra bộ lọc phối hợp:",
    svg: {
      kind: "eye",
      isi: 0.14,
      caption: "Biểu đồ mắt minh họa thời điểm lấy mẫu tối ưu (t = T) và độ mở mắt"
    },
    opts: [
      "Thời điểm lấy mẫu tối ưu (nơi “mắt” mở rộng nhất theo chiều dọc).",
      "Biên độ dự phòng chống nhiễu (noise margin) tại thời điểm lấy mẫu.",
      "Độ nhạy với sai lệch đồng bộ thời gian (độ dốc cạnh mắt / jitter).",
      "Số bit kiểm tra chẵn lẻ của mã Hamming."
    ],
    ans: [0, 1, 2],
    hint: "Biểu đồ mắt là chồng chập nhiều đoạn tín hiệu tương tự liên tiếp trên chu kỳ $T$ hoặc $2T$.",
    exp: "Biểu đồ mắt giúp đánh giá trực quan ISI, biên độ dự phòng chống nhiễu, độ nhạy jitter và tìm thời điểm lấy mẫu tối ưu. Nó không cho biết cấu trúc mã hóa kênh."
  },
  {
    id: "ch10_005",
    chapter: 10,
    topic: "Mã đường truyền — Unipolar NRZ",
    source: "LectureNotes Mục 10.4",
    type: "mc",
    q: "Dạng sóng biểu diễn chuỗi bit <code>10110</code> dưới đây thuộc loại mã đường truyền nào?",
    svg: {
      kind: "waveform",
      mode: "unipolar_nrz",
      bits: "10110",
      caption: "Dạng sóng mã đường truyền cho chuỗi bit 10110"
    },
    opts: ["Unipolar NRZ", "Bipolar NRZ", "Manchester", "AMI"],
    ans: 0,
    hint: "Tín hiệu chỉ dùng 2 mức $0$ và $+A$, giữ nguyên trong suốt chu kỳ bit.",
    exp: "Dạng sóng chỉ dùng mức dương $+A$ (bit <code>1</code>) và mức $0$ (bit <code>0</code>), không quay về $0$ giữa chu kỳ: đây là <b>Unipolar NRZ</b>."
  },
  {
    id: "ch10_006",
    chapter: 10,
    topic: "Mã đường truyền — Bipolar RZ",
    source: "LectureNotes Mục 10.4",
    type: "mc",
    q: "Dạng sóng biểu diễn chuỗi bit <code>10110</code> dưới đây thuộc loại mã đường truyền nào?",
    svg: {
      kind: "waveform",
      mode: "bipolar_rz",
      bits: "10110",
      caption: "Dạng sóng mã đường truyền cho chuỗi bit 10110"
    },
    opts: ["Unipolar NRZ", "Bipolar NRZ", "Bipolar RZ (Polar RZ)", "Manchester"],
    ans: 2,
    hint: "Nửa đầu chu kỳ mang cực tính $+A$/$-A$, nửa sau quay về mức $0$.",
    exp: "Mã <b>Bipolar RZ</b> dùng mức $+A$ (bit <code>1</code>) và $-A$ (bit <code>0</code>) trong nửa đầu chu kỳ bit, rồi quay về $0$ ở nửa sau giúp hỗ trợ tự đồng bộ tốt hơn NRZ."
  },
  {
    id: "ch10_007",
    chapter: 10,
    topic: "Mã đường truyền — AMI",
    source: "LectureNotes Mục 10.4",
    type: "mc",
    q: "Dạng sóng biểu diễn chuỗi bit <code>101101</code> dưới đây (bit <code>0</code> ở mức $0$, các bit <code>1</code> luân phiên $+A, -A, +A, -A$) là loại mã đường truyền nào?",
    svg: {
      kind: "waveform",
      mode: "ami",
      bits: "101101",
      caption: "Dạng sóng mã đường truyền cho chuỗi bit 101101"
    },
    opts: ["Unipolar NRZ", "Unipolar RZ", "Manchester", "AMI (Alternate Mark Inversion)"],
    ans: 3,
    hint: "Chú ý sự luân phiên dấu giữa các bit <code>1</code> liên tiếp.",
    exp: "<b>AMI</b> (Alternate Mark Inversion) biểu diễn bit <code>0</code> bằng mức $0$, còn các bit <code>1</code> luân phiên đảo dấu $+A / -A$, nhờ đó triệt tiêu thành phần DC."
  },
  {
    id: "ch10_008",
    chapter: 10,
    topic: "So sánh mã đường truyền",
    source: "LectureNotes Mục 10.4",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> khi so sánh các mã đường truyền:",
    svg: null,
    opts: [
      "Unipolar NRZ có thành phần DC khác $0$ và khả năng tự đồng bộ kém.",
      "Mã Manchester luôn có chuyển mức ở giữa mỗi bit nên tự đồng bộ rất tốt và DC $= 0$.",
      "Mã Manchester cần băng thông gấp đôi mã NRZ ở cùng tốc độ bit.",
      "Bipolar NRZ tự đồng bộ tốt hơn Manchester khi gặp chuỗi dài bit <code>1</code>."
    ],
    ans: [0, 1, 2],
    hint: "NRZ giữ nguyên mức khi gặp chuỗi bit giống nhau liên tiếp.",
    exp: "Manchester chuyển mức giữa mọi bit nên tự đồng bộ rất tốt và triệt DC, nhưng đổi lại băng thông chính rộng gấp đôi NRZ ($2/T_b$ so với $1/T_b$). NRZ kém tự đồng bộ khi gặp chuỗi dài bit giống nhau."
  },
  {
    id: "ch10_009",
    chapter: 10,
    topic: "Năng lượng trung bình m-PAM",
    source: "LectureNotes Bài tập 10.5",
    type: "mc",
    q: "Cho không gian tín hiệu PAM một chiều với cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}} P_T(t)$ và chùm $m$-PAM đối xứng $\\{\\pm A, \\pm 3A, \\dots, \\pm(m-1)A\\}$ đồng xác suất ($d_{\\min} = 2A$, hệ số điều chế $k = \\log_2 m$). Công thức năng lượng ký hiệu trung bình $E_s$ của hệ thống là:",
    svg: null,
    opts: [
      "$E_s = \\dfrac{m^2 - 1}{3}A^2$",
      "$E_s = m A^2$",
      "$E_s = \\dfrac{m^2 + 1}{2}A^2$",
      "$E_s = (m - 1)^2 A^2$"
    ],
    ans: 0,
    hint: "Thử với $m = 2$ ($E_s = A^2$) và $m = 4$ ($E_s = 5A^2$).",
    exp: "Với $m = 2$: $\\frac{4-1}{3}A^2 = A^2$. Với $m = 4$: $\\frac{16-1}{3}A^2 = 5A^2$. Công thức tổng quát: $E_s = \\dfrac{m^2 - 1}{3}A^2$."
  },
  {
    id: "ch10_010",
    chapter: 10,
    topic: "Khoảng cách d_min của 4-PAM khi Eb = 1",
    source: "LectureNotes Bài tập 10.3",
    type: "sa",
    q: "Xét sơ đồ chòm sao tín hiệu của hệ thống điều chế <b>4-PAM</b>. Tính khoảng cách Euclid tối thiểu $d_{\\min} = 2A$ giữa hai điểm tín hiệu gần nhau nhất khi năng lượng trung bình của một bit $E_b = 1$?",
    svg: null,
    ans: 1.265,
    tol: 0.015,
    unit: "",
    disp: "1.265 (= √(8/5))",
    hint: "$E_s = kE_b = 2$, giải $5A^2 = 2$ để tìm $A$, sau đó tính $d_{\\min} = 2A$.",
    exp: "Với 4-PAM: $k = 2 \\Rightarrow E_s = 2E_b = 2$.<br>$$E_s = \\frac{4^2-1}{3}A^2 = 5A^2 = 2 \\Rightarrow A = \\sqrt{0.4} \\approx 0.6325$$<br>$$d_{\\min} = 2A = 2\\sqrt{0.4} = \\sqrt{1.6} \\approx 1.265$$"
  },
  {
    id: "ch10_011",
    chapter: 10,
    topic: "Khoảng cách d_min của 8-PAM khi Eb = 1",
    source: "LectureNotes Bài tập 10.3",
    type: "sa",
    q: "Xét sơ đồ chòm sao tín hiệu của hệ thống điều chế <b>8-PAM</b>. Tính khoảng cách Euclid tối thiểu $d_{\\min} = 2A$ giữa hai điểm tín hiệu gần nhau nhất khi năng lượng trung bình của một bit $E_b = 1$?",
    svg: null,
    ans: 0.756,
    tol: 0.015,
    unit: "",
    disp: "0.756 (= √(4/7))",
    hint: "$E_s = 3E_b = 3$, và $E_s = \\frac{8^2-1}{3}A^2 = 21A^2$.",
    exp: "Với 8-PAM: $k = 3 \\Rightarrow E_s = 3$, $E_s = 21A^2 \\Rightarrow A^2 = 3/21 = 1/7$.<br>$$d_{\\min} = 2A = 2/\\sqrt{7} \\approx 0.756$$<br>So với 4-PAM ($1.265$), $d_{\\min}$ giảm mạnh nên BER tăng nếu không tăng SNR."
  },
  {
    id: "ch10_012",
    chapter: 10,
    topic: "BER của 2-PAM tại 8 dB",
    source: "LectureNotes Bài tập 10.4",
    type: "sa",
    q: "Xét hệ thống sử dụng điều chế 2-PAM trên kênh AWGN với $E_b/N_0 = 8\\,[\\text{dB}]$. Tính xác suất lỗi bit lý thuyết (BER) của hệ thống? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$.)</i>",
    svg: null,
    ans: 1.909e-4,
    tol: 0.02,
    unit: "",
    disp: "1.91e-4",
    hint: "Dùng $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$. Có thể nhập dạng khoa học như <code>1.23e-4</code>.",
    exp: "Đổi $E_b/N_0 = 8\\,\\text{dB} = 10^{0.8} \\approx 6.310$.<br>$$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{6.310}) \\approx \\frac{3.818\\times 10^{-4}}{2} \\approx 1.91\\times 10^{-4}$$"
  },
  {
    id: "ch10_013",
    chapter: 10,
    topic: "Băng thông & hiệu suất phổ 8-PAM RRC",
    source: "LectureNotes Bài tập 10.7",
    type: "sa",
    q: "Một hệ thống truyền băng gốc sử dụng điều chế <b>8-PAM</b> và bộ lọc RRC với $\\alpha = 0.3$. Tính băng thông băng gốc chiếm dụng $B$ của hệ thống nếu tốc độ bit $R_b = 48\\,\\text{kbps}$?",
    svg: null,
    ans: 10.4,
    tol: 0.01,
    unit: "kHz",
    disp: "10.4 kHz",
    hint: "$R_s = R_b / \\log_2(8) = 16\\,\\text{kBaud}$, rồi $B = \\frac{1 + \\alpha}{2}R_s$.",
    exp: "Số bit/ký hiệu: $k = \\log_2(8) = 3 \\Rightarrow R_s = 48 / 3 = 16\\,\\text{kBaud}$.<br>$$B = \\frac{1 + 0.3}{2}\\times 16 = 10.4\\,\\text{kHz}$$<br>(Hiệu suất phổ: $\\eta = 48 / 10.4 \\approx 4.62\\,\\text{bps/Hz}$.)"
  },
  {
    id: "ch10_014",
    chapter: 10,
    topic: "So sánh hiệu suất phổ 2-PAM vs 8-PAM",
    source: "LectureNotes Bài tập 10.9",
    type: "mc",
    q: "So sánh hiệu quả sử dụng phổ $\\eta$ của hai hệ thống sử dụng cùng tốc độ bit $R_b$:<br>• <b>Hệ thống A</b>: 2-PAM sử dụng bộ lọc thông thấp lý tưởng ($\\alpha = 0$).<br>• <b>Hệ thống B</b>: 8-PAM sử dụng bộ lọc RRC với $\\alpha = 0.5$.",
    svg: null,
    opts: [
      "$\\eta_A = 2\\,\\text{bps/Hz} < \\eta_B = 4\\,\\text{bps/Hz}$ (B tiết kiệm băng thông gấp đôi).",
      "$\\eta_A = 4\\,\\text{bps/Hz} > \\eta_B = 2\\,\\text{bps/Hz}$.",
      "$\\eta_A = \\eta_B = 2\\,\\text{bps/Hz}$.",
      "$\\eta_A = 1\\,\\text{bps/Hz} < \\eta_B = 3\\,\\text{bps/Hz}$."
    ],
    ans: 0,
    hint: "Dùng công thức $\\eta = \\dfrac{2\\log_2 m}{1 + \\alpha}$.",
    exp: "- Hệ thống A (2-PAM, $\\alpha=0$): $\\eta_A = \\dfrac{2\\times 1}{1} = 2\\,\\text{bps/Hz}$.<br>- Hệ thống B (8-PAM, $\\alpha=0.5$): $\\eta_B = \\dfrac{2\\times 3}{1.5} = 4\\,\\text{bps/Hz}$.<br>B tiết kiệm băng thông gấp đôi nhưng nhạy nhiễu hơn (đòi hỏi $E_b/N_0$ cao hơn)."
  },
  {
    id: "ch10_015",
    chapter: 10,
    topic: "Đánh đổi hiệu suất phổ & công suất",
    source: "LectureNotes Mục 10.6",
    type: "mc",
    q: "Khi tăng số mức điều chế $m$ của $m$-PAM (giữ nguyên năng lượng trung bình mỗi bit $E_b$ và tốc độ bit $R_b$), xu hướng nào xảy ra?",
    svg: null,
    opts: [
      "Hiệu suất phổ tăng (băng thông giảm) VÀ xác suất lỗi (BER) tăng.",
      "Hiệu suất phổ tăng VÀ xác suất lỗi giảm.",
      "Hiệu suất phổ giảm VÀ xác suất lỗi giảm.",
      "Cả hiệu suất phổ và xác suất lỗi đều không đổi."
    ],
    ans: 0,
    hint: "Khi nén nhiều bit vào một ký hiệu trên trục 1D với $E_b$ cố định, các điểm phải xếp sát nhau hơn.",
    exp: "Tăng $m$ giúp tăng $\\eta = \\frac{2\\log_2 m}{1+\\alpha}$ (giảm băng thông), nhưng khoảng cách $d_{\\min}$ co lại làm BER tăng — đây là sự đánh đổi kinh điển giữa <b>băng thông</b> và <b>năng lượng/độ tin cậy</b>."
  },
  {
    id: "ch10_016",
    chapter: 10,
    topic: "So sánh m-PAM và m-ASK",
    source: "LectureNotes Mục 10.7",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> khi so sánh $m$-PAM và $m$-ASK (điều chế tuyến tính):",
    svg: null,
    opts: [
      "$m$-PAM là điều chế băng gốc (phổ quanh $f = 0$), còn $m$-ASK là điều chế thông dải (phổ quanh $\\pm f_c$).",
      "Với cùng bộ lọc RRC, băng thông thông dải $m$-ASK gấp đôi băng thông băng gốc $m$-PAM ($\\eta_{\\text{ASK}} = \\frac{\\log_2 m}{1+\\alpha}$).",
      "2-PAM đối cực và 2-ASK đối cực ($\\pm A\\cos(2\\pi f_c t)$) có cùng hiệu năng BER khi giải điều chế đồng bộ tối ưu.",
      "$m$-ASK luôn chống chịu fading biên độ tốt hơn $m$-PSK."
    ],
    ans: [0, 1, 2],
    hint: "Fading ảnh hưởng trực tiếp tới biên độ tín hiệu.",
    exp: "$m$-ASK rất nhạy với suy hao/fading biên độ nên kém ổn định hơn $m$-PSK trên kênh vô tuyến. Ba phát biểu còn lại đều đúng theo Mục 10.7."
  },
  {
    id: "ch10_017",
    chapter: 10,
    topic: "Số chiều không gian m-PAM",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Số chiều của không gian tín hiệu khi sử dụng điều chế biên độ xung $m$-PAM là:",
    svg: null,
    opts: ["1", "2", "3", "4"],
    ans: 0,
    hint: "Tất cả tín hiệu $m$-PAM đều là bội số thực của cùng một xung cơ sở $b(t)$.",
    exp: "$s_i(t) = a_i b(t)$ chỉ cần đúng 1 hàm cơ sở trực chuẩn $b(t)$, nên số chiều $d = 1$."
  },
  {
    id: "ch10_018",
    chapter: 10,
    topic: "Time jitter",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Hiện tượng <b>Time jitter</b> (rung pha/thời gian) là:",
    svg: null,
    opts: [
      "Là sự thay đổi biên độ của tín hiệu theo thời gian.",
      "Là sự dao động ngẫu nhiên của thời điểm lấy mẫu hoặc thời điểm chuyển mức của tín hiệu so với vị trí lý tưởng theo thời gian.",
      "Là hiện tượng méo pha tuyến tính của hệ thống.",
      "Là sự suy giảm công suất tín hiệu khi truyền qua kênh."
    ],
    ans: 1,
    hint: "Liên quan đến sai lệch vị trí theo trục thời gian (nhìn qua độ mở ngang biểu đồ mắt).",
    exp: "Time jitter là sự sai lệch/dao động ngẫu nhiên về thời gian của các cạnh xung hoặc thời điểm lấy mẫu so với chu kỳ chuẩn."
  },
  {
    id: "ch10_019",
    chapter: 10,
    topic: "Điều chế tuyến tính",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "<b>Điều chế tuyến tính (Linear modulation)</b> được định nghĩa là:",
    svg: null,
    opts: [
      "Là kỹ thuật điều chế trong đó tín hiệu phát là tổng tuyến tính của các xung mang dữ liệu, với biên độ hoặc pha thay đổi tỷ lệ tuyến tính theo chuỗi ký hiệu.",
      "Là kỹ thuật điều chế trong đó tần số sóng mang thay đổi theo dữ liệu.",
      "Là kỹ thuật điều chế trong đó biên độ tín hiệu phát luôn không đổi theo thời gian.",
      "Là kỹ thuật điều chế chỉ áp dụng cho tín hiệu tương tự."
    ],
    ans: 0,
    hint: "Xét dạng $s(t) = \\sum_n a[n] p(t - nT)$ (hoặc biên độ phức nhân sóng mang).",
    exp: "Trong điều chế tuyến tính (PAM, ASK, PSK, QAM), tín hiệu phát thỏa mãn nguyên lý xếp chồng tuyến tính theo chuỗi ký hiệu dữ liệu."
  },
  {
    id: "ch10_020",
    chapter: 10,
    topic: "Phân loại điều chế tuyến tính",
    source: "Quiz 20251 · Ch.10",
    type: "ms",
    q: "Trong các phương pháp điều chế dưới đây, những phương pháp nào thuộc loại <b>điều chế tuyến tính</b> (Linear modulation)?",
    svg: null,
    opts: ["PAM", "ASK", "PSK", "FSK"],
    ans: [0, 1, 2],
    hint: "Điều chế tần số (FSK) là phi tuyến vì dữ liệu nằm bên trong đối số của hàm $\\cos(2\\pi (f_0 + \\Delta f_i) t)$.",
    exp: "PAM, ASK và PSK đều là điều chế tuyến tính. FSK (Frequency Shift Keying) là điều chế phi tuyến."
  },
  {
    id: "ch10_021",
    chapter: 10,
    topic: "Điều chế băng tần cơ sở",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "<b>Điều chế băng tần cơ sở (Baseband modulation)</b> là:",
    svg: null,
    opts: [
      "Là kỹ thuật điều chế trong đó tần số sóng mang được dịch lên dải tần cao để truyền đi.",
      "Là kỹ thuật điều chế chỉ thay đổi pha của sóng mang.",
      "Là kỹ thuật điều chế trong đó tín hiệu được truyền trực tiếp ở băng tần thấp quanh tần số $0\\,\\text{Hz}$, không sử dụng sóng mang cao tần ($f_0 = 0$).",
      "Là kỹ thuật điều chế chỉ áp dụng cho tín hiệu tương tự."
    ],
    ans: 2,
    hint: "Đối chiếu baseband ($f_0 = 0$) với passband ($f_0 \\gg B$).",
    exp: "Điều chế băng gốc (như $m$-PAM trên dây đồng/cáp quang) có phổ tập trung quanh $0\\,\\text{Hz}$ và không nhân với sóng mang cao tần."
  },
  {
    id: "ch10_022",
    chapter: 10,
    topic: "Thông tin từ biểu đồ mắt",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Biểu đồ mắt (Eye diagram) có thể cung cấp thông tin về điều gì?",
    svg: null,
    opts: [
      "Phương thức điều chế đã sử dụng.",
      "Sự thay đổi/sai lệch thời gian (timing jitter) giữa các tín hiệu.",
      "Tỷ số tín hiệu trên nhiễu (SNR) / biên dự trữ nhiễu.",
      "Tất cả các đáp án đều đúng."
    ],
    ans: 3,
    hint: "Mắt cho biết biên dự trữ nhiễu, số mức điều chế, độ mở ngang/dọc và timing jitter.",
    exp: "Biểu đồ mắt phản ánh đồng thời số mức/phương thức điều chế, timing jitter (qua các điểm cắt không) và khả năng chống nhiễu SNR (qua độ mở dọc)."
  },
  {
    id: "ch10_023",
    chapter: 10,
    topic: "Ý nghĩa mắt mở to",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Trong biểu đồ mắt (Eye diagram), hiện tượng <b>mắt mở to</b> có ý nghĩa gì?",
    svg: null,
    opts: [
      "Biên độ trung bình lớn hơn giá trị danh định.",
      "Nhiễu liên ký hiệu (ISI) nhỏ, vùng lấy mẫu rộng và hệ thống ít nhạy với nhiễu.",
      "Thời điểm lấy mẫu bị lệch nhiều so với vị trí tối ưu.",
      "Nhiễu pha chiếm ưu thế trong hệ thống."
    ],
    ans: 1,
    hint: "Mắt càng mở rộng theo cả chiều dọc và ngang thì chất lượng đường truyền càng tốt.",
    exp: "Mắt mở rộng cho thấy ISI thấp, biên dự trữ nhiễu (noise margin) lớn và dung sai sai lệch thời gian rộng."
  },
  {
    id: "ch10_024",
    chapter: 10,
    topic: "Nhược điểm của m-ASK",
    source: "Quiz 20251 · Ch.10",
    type: "ms",
    q: "Đâu là những lý do khiến phương pháp điều chế $m$-ASK thường ít được sử dụng độc lập trong thực tế?",
    svg: null,
    opts: [
      "Kém chống chịu nhiễu biên độ và suy hao kênh truyền (fading).",
      "Băng thông yêu cầu lớn hơn rất nhiều so với mọi phương pháp điều chế khác.",
      "Không thể thực hiện được trong các hệ thống truyền thông số.",
      "Hiệu suất sử dụng phổ thấp hơn so với $m$-PAM băng gốc và kém hiệu quả năng lượng hơn $m$-QAM hiện đại."
    ],
    ans: [0, 3],
    hint: "Lưu ý $m$-ASK là điều chế thông dải nên băng thông gấp đôi $m$-PAM băng gốc cùng $m, R_b$.",
    exp: "$m$-ASK nhạy với nhiễu/fading biên độ và có hiệu suất phổ chỉ bằng một nửa $m$-PAM băng gốc (và kém hiệu quả công suất hơn $m$-QAM ở bậc cao). Băng thông của nó ngang bằng $m$-PSK cùng $m, R_b$ nên B sai; C sai vì vẫn dùng được (VD: OOK trong truyền thông quang/RFID)."
  },
  {
    id: "ch10_025",
    chapter: 10,
    topic: "Đặc trưng cơ bản của biểu đồ mắt",
    source: "Quiz 20251 · Ch.10",
    type: "ms",
    q: "Những đặc trưng cơ bản của biểu đồ mắt (eye diagram) bao gồm những yếu tố nào?",
    svg: null,
    opts: [
      "Peak distortion, phản ánh mức méo biên độ lớn nhất của tín hiệu.",
      "Noise margin, thể hiện biên dự trữ chống nhiễu tại thời điểm lấy mẫu.",
      "Distortion of zero crossings, phản ánh sai lệch thời gian và jitter.",
      "Độ mở mắt theo phương đứng và phương ngang, liên quan đến ISI và dung sai thời gian."
    ],
    ans: [0, 1, 2, 3],
    hint: "Tất cả 4 đặc trưng trên đều được đọc trực tiếp từ biểu đồ mắt chuẩn.",
    exp: "Cả 4 yếu tố: peak distortion, noise margin, distortion of zero crossings, và độ mở dọc/ngang đều là các chỉ số chuẩn đọc từ biểu đồ mắt."
  },
  {
    id: "ch10_026",
    chapter: 10,
    topic: "Tốc độ bit và hiệu suất phổ 4-PAM RRC",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Xét kênh truyền <b>băng tần cơ sở (baseband channel)</b> có băng thông $B$, khi sử dụng điều chế <b>4-PAM</b> và bộ lọc thu/phát là bộ lọc Root Raised Cosine (RRC) với hệ số roll-off $\\alpha$, tốc độ truyền bit tối đa $R_b$ và hiệu suất sử dụng phổ $\\eta$ đạt được lần lượt là bao nhiêu?",
    svg: null,
    opts: [
      "$R_b = \\frac{2B}{1+\\alpha},\\; \\eta = \\frac{2}{1+\\alpha}\\,\\text{bit/s/Hz}$",
      "$R_b = \\frac{4B}{1+\\alpha},\\; \\eta = \\frac{4}{1+\\alpha}\\,\\text{bit/s/Hz}$",
      "$R_b = 2B(1+\\alpha),\\; \\eta = 2(1+\\alpha)\\,\\text{bit/s/Hz}$",
      "$R_b = \\frac{B}{1+\\alpha},\\; \\eta = \\frac{1}{1+\\alpha}\\,\\text{bit/s/Hz}$"
    ],
    ans: 1,
    hint: "Với $m$-PAM băng gốc: $B = \\frac{R_b}{2k}(1+\\alpha)$, trong đó $k = \\log_2 4 = 2$.",
    exp: "Ta có $k = \\log_2 4 = 2 \\Rightarrow B = \\frac{R_b}{4}(1+\\alpha) \\Rightarrow R_b = \\frac{4B}{1+\\alpha}$ và $\\eta = \\frac{R_b}{B} = \\frac{4}{1+\\alpha}\\,\\text{bit/s/Hz}$."
  },
  {
    id: "ch10_027",
    chapter: 10,
    topic: "Độ mở dọc biểu đồ mắt",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Trong biểu đồ mắt tại phía thu, <b>độ mở theo phương đứng</b> (vertical opening) của “mắt” phản ánh đặc tính nào của hệ thống?",
    svg: null,
    opts: [
      "Mức độ nhạy cảm của hệ thống đối với sai số định thời gian (timing jitter).",
      "Tốc độ chuyển mức và băng thông của hệ thống.",
      "Khả năng chống nhiễu (liên quan trực tiếp đến tỷ số SNR / biên dự trữ nhiễu); mắt càng mở rộng thì tín hiệu càng ít bị ảnh hưởng bởi nhiễu.",
      "Độ méo dạng tín hiệu tại các điểm qua không (zero crossings)."
    ],
    ans: 2,
    hint: "Trục đứng là biên độ điện áp tín hiệu.",
    exp: "Độ mở dọc tại thời điểm lấy mẫu tối ưu chính là biên dự trữ nhiễu (noise margin), quyết định khả năng chống nhiễu AWGN của bộ thu."
  },
  {
    id: "ch10_028",
    chapter: 10,
    topic: "Đánh đổi khi tăng mức m trong m-PAM",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Khi tăng số mức điều chế $m$ trong hệ thống $m$-PAM (ví dụ từ 2-PAM lên 4-PAM, 8-PAM) trên cùng một kênh băng tần cơ sở, điều gì sẽ xảy ra đối với hiệu quả sử dụng phổ và độ tin cậy (xác suất lỗi) của hệ thống?",
    svg: null,
    opts: [
      "Hiệu suất phổ tăng và độ tin cậy cũng tăng (xác suất lỗi giảm).",
      "Hiệu suất phổ giảm nhưng độ tin cậy tăng.",
      "Hiệu suất phổ tăng nhưng độ tin cậy giảm (xác suất lỗi tăng ở cùng $E_b/N_0$).",
      "Hiệu suất phổ giảm và độ tin cậy không đổi."
    ],
    ans: 2,
    hint: "Đây là sự đánh đổi kinh điển giữa băng thông và công suất/BER.",
    exp: "Khi $m$ tăng, $\\eta = \\frac{2\\log_2 m}{1+\\alpha}$ tăng, nhưng ở cùng $E_b/N_0$ các mức điện áp sát nhau hơn nên BER tăng (giảm độ tin cậy)."
  },
  {
    id: "ch10_029",
    chapter: 10,
    topic: "Công thức hiệu suất phổ m-PAM",
    source: "Quiz 20251 · Ch.10",
    type: "mc",
    q: "Đối với hệ thống điều chế $m$-PAM băng gốc sử dụng bộ lọc Root Raised Cosine (RRC; đề gốc ghi Raised Cosine) với hệ số cuốn (roll-off factor) là $\\alpha$, mỗi ký hiệu mang $k$ bit ($m = 2^k$), hiệu suất sử dụng phổ (spectral efficiency) $\\eta$ được tính theo công thức nào sau đây?",
    svg: null,
    opts: [
      "$\\eta = 2k$",
      "$\\eta = \\frac{k}{1+\\alpha}$",
      "$\\eta = \\frac{2k}{1+\\alpha}$",
      "$\\eta = \\frac{k}{2(1+\\alpha)}$"
    ],
    ans: 2,
    hint: "Nhớ $B = \\frac{R_s(1+\\alpha)}{2}$ và $R_b = k R_s$.",
    exp: "$$\\eta = \\frac{R_b}{B} = \\frac{k R_s}{R_s(1+\\alpha)/2} = \\frac{2k}{1+\\alpha}\\,\\text{bps/Hz}$$"
  },
  {
    id: "ch10_030",
    chapter: 10,
    topic: "Trực giao và năng lượng xung PAM",
    source: "Quiz 20251 · Ch.10",
    type: "ms",
    q: "Cho ba tín hiệu PAM sau đây (đều bằng $0$ ngoài $[0, 4]$): $$\\begin{aligned} s_1(t) &= \\begin{cases} +\\tfrac{1}{2}, & t \\in [0, 2), \\\\ -\\tfrac{1}{2}, & t \\in [2, 4), \\end{cases} & s_2(t) &= +\\tfrac{1}{2}, \\quad t \\in [0, 4), \\\\ s_3(t) &= \\begin{cases} +\\tfrac{1}{2}, & t \\in [0, 1] \\cup [2, 3], \\\\ -\\tfrac{1}{2}, & t \\in (1, 2) \\cup (3, 4). \\end{cases} \\end{aligned}$$ Hãy chọn các phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Tín hiệu $s_1$ có năng lượng $E_{s_1} = 1$.",
      "Các tín hiệu $s_1, s_2, s_3$ đôi một trực giao nhau.",
      "Tín hiệu $s_3$ có năng lượng $E_{s_3} = 1$.",
      "Tín hiệu $s_2$ có năng lượng $E_{s_2} = 1$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Tính $\\int_0^4 s_i^2(t)\\,dt$ và tích vô hướng $\\langle s_i, s_j \\rangle = \\int_0^4 s_i(t) s_j(t)\\,dt$ trên từng đoạn dài 1.",
    exp: "Trên mỗi đoạn đơn vị dài 1, $|s_i(t)|^2 = 1/4$, nên $E_{s_1} = E_{s_2} = E_{s_3} = 4 \\times \\frac{1}{4} = 1$. Tích trên 4 đoạn: $\\langle s_1,s_2\\rangle = \\frac{1+1-1-1}{4}=0$, $\\langle s_1,s_3\\rangle = \\frac{1-1-1+1}{4}=0$, $\\langle s_2,s_3\\rangle = \\frac{1-1+1-1}{4}=0$ (hệ hàm Walsh–Hadamard!)."
  },
  {
    id: "ch10_031",
    chapter: 10,
    topic: "Mã Gray và BER của 4-PAM",
    source: "Quiz 20251 · Ch.10",
    type: "ms",
    q: "Cho tín hiệu 4-PAM qua kênh AWGN có $\\sigma^2 = N_0/2$: $$\\overline{\\mathcal{M}} = \\{-3\\alpha,\\; -\\alpha,\\; \\alpha,\\; 3\\alpha\\}.$$ Những kết luận nào sau đây là <b>ĐÚNG</b>?",
    svg: {
      kind: "constellation",
      dim: 1,
      xRange: [-4, 4],
      points: [
        { x: -3, label: "-3α" },
        { x: -1, label: "-α" },
        { x: 1, label: "α" },
        { x: 3, label: "3α" }
      ],
      caption: "Chòm sao 4-PAM đối xứng"
    },
    opts: [
      "Nhãn Gray khả thi là $00 \\leftrightarrow -3\\alpha,\\; 01 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 10 \\leftrightarrow 3\\alpha$.",
      "Xác suất lỗi ký hiệu của hệ thống là $P_s(e) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "Xác suất lỗi bit của hệ thống với nhãn ở A (ở SNR cao) là $P_b(e) \\approx \\frac{3}{8}\\operatorname{erfc}\\!\\left(\\frac{\\alpha}{\\sqrt{N_0}}\\right)$.",
      "Nhãn Gray khả thi là $00 \\leftrightarrow -3\\alpha,\\; 10 \\leftrightarrow -\\alpha,\\; 11 \\leftrightarrow \\alpha,\\; 01 \\leftrightarrow 3\\alpha$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Kiểm tra $d_H$ giữa các mức kề nhau và dùng $P_b \\approx P_s / \\log_2 4$.",
    exp: "Cả A và D đều là gán nhãn Gray hợp lệ ($d_H = 1$ giữa mọi cặp mức liền kề). $P_s(e) = \\frac{3}{4}\\operatorname{erfc}(\\alpha/\\sqrt{N_0})$ và ở SNR cao với mã Gray $P_b(e) \\approx P_s(e)/2 = \\frac{3}{8}\\operatorname{erfc}(\\alpha/\\sqrt{N_0})$."
  }
];
