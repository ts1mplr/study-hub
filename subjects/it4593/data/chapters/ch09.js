window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[9] = [
  {
    id: "ch09_001",
    chapter: 9,
    topic: "Nguyên nhân gây ISI",
    source: "LectureNotes Tổng kết Ch.9",
    type: "mc",
    q: "Hiện tượng nhiễu liên ký hiệu (ISI — Inter-Symbol Interference) xảy ra khi nào?",
    svg: null,
    opts: [
      "Khi kênh truyền hoàn toàn lý tưởng và băng thông vô hạn.",
      "Khi xung của các ký hiệu trước/sau bị kéo dài theo thời gian (do kênh giới hạn băng thông) và chồng lấn lên thời điểm lấy mẫu của ký hiệu hiện tại.",
      "Chỉ xảy ra khi dùng điều chế 2-PSK.",
      "Chỉ xảy ra khi không có bộ mã hóa nguồn."
    ],
    ans: 1,
    hint: "Kênh giới hạn băng thông $\\Rightarrow$ xung trong miền thời gian bị giãn rộng.",
    exp: "Kênh truyền giới hạn băng thông làm đáp ứng xung $x(t) = p(t)*h_c(t)*q(t)$ giãn rộng sang các chu kỳ lân cận; nếu $x(nT) \\ne 0$ với $n \\ne 0$ sẽ phát sinh <b>ISI</b>."
  },
  {
    id: "ch09_002",
    chapter: 9,
    topic: "Tiêu chuẩn Nyquist miền thời gian",
    source: "LectureNotes Mục 9.4",
    type: "mc",
    q: "Điều kiện cần và đủ trong <b>miền thời gian</b> để đáp ứng xung tổng thể $x(t) = p(t)*q(t)$ không gây nhiễu liên ký hiệu (ISI) tại các thời điểm lấy mẫu $t = iT$ ($i \\in \\mathbb{Z}$) là:",
    svg: null,
    opts: [
      "$x(iT) = 1$ với mọi $i \\in \\mathbb{Z}$.",
      "$x(0) = 1$ (hoặc hằng số khác $0$) và $x(iT) = 0$ với mọi $i \\ne 0$.",
      "$x(t) = 0$ với mọi $t > T$.",
      "$x(t) = 0$ với mọi $t < 0$."
    ],
    ans: 1,
    hint: "Để ký hiệu hiện tại giữ nguyên còn các ký hiệu khác triệt tiêu tại thời điểm lấy mẫu.",
    exp: "Tiêu chuẩn Nyquist miền thời gian: $x(iT) = \\delta[i]$ (bằng $1$ khi $i=0$ và bằng $0$ khi $i \\ne 0$)."
  },
  {
    id: "ch09_003",
    chapter: 9,
    topic: "Tiêu chuẩn Nyquist miền tần số",
    source: "LectureNotes Mục 9.4 & 9.5",
    type: "mc",
    q: "Biểu thức tiêu chuẩn Nyquist không gây ISI trong <b>miền tần số</b> là:",
    svg: null,
    opts: [
      "$\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\dfrac{k}{T}\\right) = T$ (hằng số với mọi $f$).",
      "$X(f) = 0$ với mọi $|f| > 1/T$.",
      "$|X(f)| = 1$ với mọi $f$.",
      "$\\sum_{k=-\\infty}^{\\infty} |X(f - kT)|^2 = 0$."
    ],
    ans: 0,
    hint: "Lấy mẫu trong miền thời gian với chu kỳ $T$ tương ứng lặp phổ theo bước $1/T$ trong miền tần số.",
    exp: "Biến đổi Fourier của dãy mẫu $x(iT) = \\delta[i]$ là hằng số, dẫn tới $\\sum_{k=-\\infty}^{\\infty} X(f - k/T) = T$ với mọi $f$."
  },
  {
    id: "ch09_004",
    chapter: 9,
    topic: "Kiểm tra Nyquist cho xung chữ nhật",
    source: "LectureNotes Bài tập 9.4",
    type: "mc",
    q: "Một hệ thống truyền sử dụng bộ lọc phối hợp tại phía thu. Giả sử tín hiệu truyền $s(t)$ được biểu diễn như sau: $$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]\\,p(t - nT),$$ với $p(t)$ là xung hình chữ nhật chuẩn hóa trong khoảng $[0, T]$: $$p(t) = \\begin{cases} \\frac{1}{\\sqrt{T}}, & 0 \\le t < T, \\\\ 0, & \\text{ngược lại.} \\end{cases}$$ Bộ lọc phối hợp có đáp ứng xung $q(t) = p(T - t)$. Đáp ứng tổng $x(t) = p(t) * q(t)$ có gây ra nhiễu liên ký hiệu (ISI) tại các điểm lấy mẫu $t = iT$ ($i \\in \\mathbb{Z}$) không?",
    svg: null,
    opts: [
      "Có gây ISI rất nặng.",
      "Không gây ISI (vì $x(t)$ là tam giác trên $[0, 2T]$: $x(T)=1$, $x(0)=x(2T)=0$).",
      "Chỉ không gây ISI khi $T > 1$.",
      "Không xác định được."
    ],
    ans: 1,
    hint: "Vẽ xung tam giác có đáy từ $0$ đến $2T$, đỉnh tại $T$ và đọc giá trị tại $0, T, 2T, 3T, \\dots$",
    exp: "Xung tam giác chuẩn hóa có giá trị $x(T) = 1$ và bằng $0$ tại mọi điểm $iT$ khác ($0, 2T, -T, 3T, \\dots$), do đó <b>không gây ISI</b> khi lấy mẫu chuẩn!"
  },
  {
    id: "ch09_005",
    chapter: 9,
    topic: "Kiểm tra Nyquist cho xung độ rộng 2T",
    source: "LectureNotes Bài tập 9.1",
    type: "mc",
    q: "Cho hệ thống điều chế tín hiệu một chiều được xây dựng từ cơ sở trực chuẩn $$\\mathcal{B} = \\left\\{b_1(t) = \\frac{1}{\\sqrt{2T}} P_{2T}(t)\\right\\}$$ (với xung phát $p(t) = b_1(t)$). Phía thu sử dụng bộ lọc phối hợp $q(t) = p(2T - t)$ để khôi phục tín hiệu. Hệ thống có thỏa mãn tiêu chuẩn Nyquist trong miền thời gian (không gây ISI) ở chu kỳ ký hiệu $T$ hay không?",
    svg: null,
    opts: [
      "Có, hoàn toàn không có ISI.",
      "Không, vì xung tam giác $x(t)$ rộng $4T$ nên tại $t = 2T \\pm T$ giá trị $x(t) = 0.5 \\ne 0$.",
      "Có, vì mọi bộ lọc phối hợp đều tự động loại bỏ ISI.",
      "Chỉ gây ISI khi tần số sóng mang nhỏ."
    ],
    ans: 1,
    hint: "Tích chập hai xung rộng $2T$ cho tam giác rộng $4T$ (đỉnh $1$ tại $2T$). Tính giá trị tại $T$ và $3T$!",
    exp: "Đáp ứng tổng $x(t)$ là xung tam giác trải trên $[0, 4T]$, đỉnh $x(2T) = 1$. Tại các điểm lấy mẫu lân cận $t = T$ và $t = 3T$, ta có $x(T) = x(3T) = 0.5 \\ne 0$, nên <b>có ISI</b>."
  },
  {
    id: "ch09_006",
    chapter: 9,
    topic: "Xung sinc & Băng thông Nyquist tối thiểu",
    source: "LectureNotes Bài tập 9.5",
    type: "ms",
    q: "Giả sử tín hiệu (đáp ứng xung tổng thể) $x(t)$ có dạng: $$x(t) = \\dfrac{\\sin(\\pi t/T)}{\\pi t/T}.$$ Xét giá trị $x(iT)$ với $i \\in \\mathbb{Z}$, điều kiện Nyquist loại bỏ ISI và băng thông chiếm dụng của tín hiệu $x(t)$. Chọn tất cả các khẳng định <b>ĐÚNG</b>:",
    svg: {
      kind: "psd",
      mode: "ideal",
      caption: "Phổ chữ nhật lý tưởng của xung sinc(t/T) có băng thông 1/(2T)"
    },
    opts: [
      "$x(0) = 1$ và $x(iT) = 0$ với mọi số nguyên $i \\ne 0$.",
      "Thỏa mãn tiêu chuẩn Nyquist (không gây ISI).",
      "Băng thông băng gốc chiếm dụng tối thiểu là $B = \\dfrac{1}{2T}$.",
      "Rất dễ triển khai vật lý vì đuôi xung tắt cực nhanh theo $1/t^3$."
    ],
    ans: [0, 1, 2],
    hint: "Xung $\\mathrm{sinc}$ suy giảm chậm theo $1/|t|$ nên rất nhạy với sai lệch đồng bộ thời gian.",
    exp: "Xung $\\mathrm{sinc}(t/T)$ là chuẩn Nyquist lý tưởng với băng thông tối thiểu $B = 1/(2T)$, nhưng nhược điểm là không nhân quả và đuôi tắt rất chậm (theo $1/|t|$)."
  },
  {
    id: "ch09_007",
    chapter: 9,
    topic: "Điều kiện cần về băng thông Nyquist",
    source: "Slide Lec07 & LectureNotes Ch.9",
    type: "mc",
    q: "Để một bộ lọc băng gốc $X(f)$ có thể thỏa mãn tiêu chuẩn Nyquist (không ISI) ở tốc độ ký hiệu $R_s = 1/T$, băng thông dương tối đa $f_{\\max}$ của $X(f)$ phải thỏa mãn:",
    svg: null,
    opts: ["$f_{\\max} < \\dfrac{1}{2T}$", "$f_{\\max} \\ge \\dfrac{1}{2T}$", "$f_{\\max} \\le \\dfrac{1}{4T}$", "$f_{\\max} \\ge \\dfrac{2}{T}$"],
    ans: 1,
    hint: "Nếu $f_{\\max} < 1/(2T)$, các bản phổ lặp cách nhau $1/T$ có khoảng trống bằng $0$ nên tổng không thể là hằng số!",
    exp: "Điều kiện cần để $\\sum X(f - k/T) = T$ là các bản phổ lặp theo bước $1/T$ không được để hở khoảng trống, tức $f_{\\max} \\ge \\dfrac{1}{2T}$."
  },
  {
    id: "ch09_008",
    chapter: 9,
    topic: "Bộ lọc Raised Cosine (RC)",
    source: "LectureNotes Mục 9.5 & Bài tập 9.6",
    type: "mc",
    q: "Giả sử hệ thống truyền sử dụng bộ lọc tổng thể có đáp ứng xung $x(t)$ là bộ lọc cos nâng (Raised Cosine — RC) với hệ số cuốn $\\alpha = 0.5$ và tốc độ ký hiệu $R = 1/T = 1\\,\\text{MHz}$. Băng thông băng gốc chiếm dụng $B$ của hệ thống là:",
    svg: {
      kind: "psd",
      mode: "rc",
      alphas: [0, 0.5, 1],
      caption: "So sánh đáp ứng Raised Cosine ứng với α = 0, 0.5 và 1"
    },
    opts: ["$0.5\\,\\text{MHz}$", "$0.75\\,\\text{MHz}$", "$1.0\\,\\text{MHz}$", "$1.5\\,\\text{MHz}$"],
    ans: 1,
    hint: "Dùng công thức băng thông băng gốc $B = \\dfrac{1 + \\alpha}{2T} = \\dfrac{1 + \\alpha}{2} R_s$.",
    exp: "$$B = \\frac{1 + 0.5}{2}\\times 1 = 0.75\\,\\text{MHz}$$<br>(Với $\\alpha = 0$: $B = 0.5\\,\\text{MHz}$; với $\\alpha = 1$: $B = 1.0\\,\\text{MHz}$.)"
  },
  {
    id: "ch09_009",
    chapter: 9,
    topic: "Tìm hệ số α tối đa",
    source: "LectureNotes Bài tập 9.7 (biến thể số gọn)",
    type: "sa",
    q: "Một hệ thống băng gốc không ISI dùng bộ lọc RC có tốc độ ký hiệu $R_s = 4\\,\\text{MBaud}$ và bị giới hạn băng thông tối đa $B_{\\max} = 2.5\\,\\text{MHz}$. Giá trị hệ số roll-off $\\alpha$ tối đa có thể dùng là bao nhiêu?",
    svg: null,
    ans: 0.25,
    tol: 0.01,
    unit: "",
    disp: "0.25",
    hint: "Giải $\\dfrac{1 + \\alpha}{2} R_s \\le B_{\\max}$ (lưu ý $0 \\le \\alpha \\le 1$).",
    exp: "$$\\frac{1 + \\alpha}{2}\\times 4 \\le 2.5 \\iff 2(1 + \\alpha) \\le 2.5 \\iff 1 + \\alpha \\le 1.25 \\iff \\alpha \\le 0.25$$"
  },
  {
    id: "ch09_010",
    chapter: 9,
    topic: "Hệ số α tối đa (trường hợp bão hòa)",
    source: "LectureNotes Bài tập 9.7",
    type: "sa",
    q: "Một hệ thống truyền băng gốc được yêu cầu không gây nhiễu liên ký hiệu và sử dụng băng thông không vượt quá $2.5\\,\\text{MHz}$. Nếu tốc độ ký hiệu $R = 1/T = 1\\,\\text{MHz}$, xác định giá trị hệ số cuốn $\\alpha$ tối đa ($0 \\le \\alpha \\le 1$) mà bộ lọc Raised Cosine có thể sử dụng?",
    svg: null,
    ans: 1,
    tol: 0.01,
    unit: "",
    disp: "1",
    hint: "Ngay cả khi $\\alpha = 1$, băng thông băng gốc mới là $\\frac{1+1}{2}\\cdot 1 = 1\\,\\text{MHz} < 2.5\\,\\text{MHz}$!",
    exp: "Theo định nghĩa, hệ số uốn luôn bị giới hạn $0 \\le \\alpha \\le 1$. Với $\\alpha = 1$, băng thông băng gốc là $1\\,\\text{MHz}$ (vẫn thỏa $\\le 2.5\\,\\text{MHz}$), nên $\\alpha_{\\max} = 1$."
  },
  {
    id: "ch09_011",
    chapter: 9,
    topic: "Bộ lọc Root Raised Cosine (RRC)",
    source: "LectureNotes Mục 9.6",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về bộ lọc Root Raised Cosine (RRC):",
    svg: null,
    opts: [
      "Đáp ứng tần số của RRC là căn bậc hai của bộ lọc Raised Cosine: $P(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$.",
      "Khi dùng RRC ở cả phía phát và phía thu (lọc phối hợp), đáp ứng tổng hợp $P(f)Q(f) = X_{\\mathrm{RC}}(f)$ thỏa tiêu chuẩn Nyquist.",
      "Băng thông băng gốc chiếm dụng của mỗi bộ lọc RRC vẫn là $\\dfrac{1+\\alpha}{2T}$.",
      "Bản thân một bộ lọc RRC đứng riêng lẻ luôn đảm bảo không có ISI tại $t = nT$."
    ],
    ans: [0, 1, 2],
    hint: "Một bộ lọc RRC phải ghép cặp TX + RX mới tạo thành RC.",
    exp: "Chỉ khi ghép nối tiếp TX ($\\sqrt{H_{\\mathrm{RC}}}$) và RX ($\\sqrt{H_{\\mathrm{RC}}}$) ta mới thu được bộ lọc tổng $H_{\\mathrm{RC}}$ không ISI. Riêng một bộ lọc RRC không thỏa tiêu chuẩn Nyquist."
  },
  {
    id: "ch09_012",
    chapter: 9,
    topic: "Ảnh hưởng của hệ số roll-off α",
    source: "Slide Lec08 & LectureNotes Ch.9",
    type: "ms",
    q: "Khi tăng hệ số roll-off $\\alpha$ của bộ lọc Raised Cosine từ $0$ lên $1$, những điều gì xảy ra?",
    svg: null,
    opts: [
      "Băng thông băng gốc tăng từ $\\dfrac{1}{2T}$ lên $\\dfrac{1}{T}$.",
      "Hiệu suất sử dụng phổ giảm xuống.",
      "Đuôi xung trong miền thời gian tắt nhanh hơn, ít nhạy cảm hơn với sai lệch đồng bộ thời gian.",
      "Mức độ ISI lý thuyết tại đúng điểm lấy mẫu $t = nT$ tăng lên."
    ],
    ans: [0, 1, 2],
    hint: "Với mọi $\\alpha \\in [0, 1]$, điều kiện $x(nT) = 0$ ($n \\ne 0$) luôn được giữ nguyên.",
    exp: "Mọi bộ lọc RC với $\\alpha \\in [0,1]$ đều cho ISI lý thuyết bằng $0$ tại đúng $nT$. Tăng $\\alpha$ phải trả giá bằng băng thông rộng hơn (giảm hiệu suất phổ), bù lại xung tắt nhanh hơn nên mắt mở rộng và dễ đồng bộ hơn."
  },
  {
    id: "ch09_013",
    chapter: 9,
    topic: "Băng thông thông dải RC/RRC",
    source: "Slide Lec08 & LectureNotes Ch.9",
    type: "sa",
    q: "Một hệ thống truyền dẫn <b>thông dải</b> dùng bộ lọc RRC ở cả phía phát và thu với $\\alpha = 0.25$ và tốc độ ký hiệu $R_s = 12\\,\\text{MBaud}$. Tính băng thông thông dải $B_{\\text{pass}}$?",
    svg: null,
    ans: 15,
    tol: 0.01,
    unit: "MHz",
    disp: "15 MHz",
    hint: "Băng thông thông dải gấp đôi băng thông băng gốc: $B_{\\text{pass}} = (1 + \\alpha)R_s$.",
    exp: "$$B_{\\text{pass}} = (1 + \\alpha)R_s = (1 + 0.25)\\times 12 = 15\\,\\text{MHz}$$"
  },
  {
    id: "ch09_014",
    chapter: 9,
    topic: "Băng thông thừa (Excess Bandwidth)",
    source: "LectureNotes Mục 9.5",
    type: "mc",
    q: "Tỷ lệ phần trăm băng thông thừa (excess bandwidth) của bộ lọc Raised Cosine có $\\alpha = 0.35$ so với băng thông Nyquist tối thiểu ($\\alpha = 0$) là:",
    svg: null,
    opts: ["$17.5\\%$", "$35\\%$", "$67.5\\%$", "$135\\%$"],
    ans: 1,
    hint: "$\\dfrac{B(\\alpha) - B(0)}{B(0)} = \\alpha$.",
    exp: "Vì $B(\\alpha) = (1 + \\alpha)B(0)$ nên băng thông thừa đúng bằng $\\alpha = 0.35 = 35\\%$."
  },
  {
    id: "ch09_015",
    chapter: 9,
    topic: "Băng thông băng gốc từ tốc độ bit",
    source: "Slide Lec08 & LectureNotes Ch.9",
    type: "sa",
    q: "Hệ thống 4-PAM băng gốc dùng bộ lọc RC có $\\alpha = 0.4$ để truyền tốc độ bit $R_b = 20\\,\\text{Mbps}$. Tính băng thông băng gốc $B$ cần thiết?",
    svg: null,
    ans: 7,
    tol: 0.01,
    unit: "MHz",
    disp: "7 MHz",
    hint: "Tính $R_s = R_b / \\log_2(4) = 10\\,\\text{MBaud}$, rồi $B = \\dfrac{1 + \\alpha}{2} R_s$.",
    exp: "Số bit/ký hiệu: $k = \\log_2(4) = 2 \\Rightarrow R_s = 20 / 2 = 10\\,\\text{MBaud}$.<br>$$B = \\frac{1 + 0.4}{2}\\times 10 = 7\\,\\text{MHz}$$"
  },
  {
    id: "ch09_016",
    chapter: 9,
    topic: "Nhận dạng xung Raised Cosine",
    source: "LectureNotes Bài tập 9.8 & 9.9",
    type: "mc",
    q: "Giả sử tín hiệu đáp ứng xung tổng thể $x(t)$ có dạng $$x(t) = \\dfrac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\dfrac{\\cos(\\pi t/T)}{1 - (2t/T)^2},$$ tương ứng với bộ lọc Raised Cosine có hệ số roll-off $\\alpha$ bằng:",
    svg: null,
    opts: ["$\\alpha = 0$", "$\\alpha = 0.25$", "$\\alpha = 0.5$", "$\\alpha = 1$"],
    ans: 3,
    hint: "So sánh với biểu thức tổng quát $\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$.",
    exp: "Đối chiếu hệ số trước $\\pi t/T$ trong hàm $\\cos(\\alpha\\pi t/T)$ và $2\\alpha t/T$ dưới mẫu: $\\alpha = 1$."
  },
  {
    id: "ch09_017",
    chapter: 9,
    topic: "Khái niệm ISI",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Thuật ngữ <b>ISI</b> là viết tắt của cụm từ tiếng Anh nào?",
    svg: null,
    opts: [
      "Inter Signaling Interference",
      "Inter Symbol Interference",
      "Inter Signal Interference",
      "Inter System Interference"
    ],
    ans: 1,
    hint: "Nhiễu do các ký hiệu (symbol) liền kề chồng lấn lên nhau.",
    exp: "ISI viết tắt của <b>Inter Symbol Interference</b> (nhiễu liên ký hiệu)."
  },
  {
    id: "ch09_018",
    chapter: 9,
    topic: "Nguyên nhân gây ISI",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Trong các phát biểu dưới đây, đâu có thể là nguyên nhân khiến xảy ra hiện tượng nhiễu liên ký hiệu (ISI)?",
    svg: null,
    opts: [
      "Do lọc tín hiệu phù hợp kênh truyền.",
      "Do tần số sóng mang quá cao.",
      "Do tốc độ truyền dữ liệu quá nhanh (so với băng thông kênh).",
      "Do biên độ tín hiệu truyền đi quá lớn."
    ],
    ans: 2,
    hint: "Khi chu kỳ ký hiệu $T$ nhỏ hơn độ trễ trải xung của kênh băng hẹp, các xung sẽ chồng lấn nhau.",
    exp: "Truyền quá nhanh (tăng tốc độ ký hiệu $R = 1/T$) trên kênh bị giới hạn băng thông làm các xung kéo dài đè lên nhau, gây ISI."
  },
  {
    id: "ch09_019",
    chapter: 9,
    topic: "Đáp ứng xung bộ lọc RRC",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Đâu là biểu thức đáp ứng xung của bộ lọc <b>Root Raised Cosine (RRC)</b> với hệ số cuốn (roll-off factor) $\\alpha$?",
    svg: null,
    opts: [
      "$h(t) = \\frac{4\\alpha}{\\pi\\sqrt{T}} \\frac{\\cos\\!\\left((1+\\alpha)\\pi\\frac{t}{T}\\right) + \\frac{T}{4\\alpha t}\\sin\\!\\left((1-\\alpha)\\pi\\frac{t}{T}\\right)}{1 - \\left(4\\alpha\\frac{t}{T}\\right)^2}$",
      "$h(t) = \\frac{\\sin\\!\\left(\\pi\\frac{t}{T}\\right)}{\\pi\\frac{t}{T}} \\cdot \\frac{\\cos\\!\\left(\\alpha\\pi\\frac{t}{T}\\right)}{1 - \\left(2\\alpha\\frac{t}{T}\\right)^2}$",
      "$h(t) = \\frac{\\sin\\!\\left((1-\\alpha)\\pi\\frac{t}{T}\\right) + 2\\alpha\\frac{t}{T}\\cos\\!\\left((1+\\alpha)\\pi\\frac{t}{T}\\right)}{\\pi\\frac{t}{T}\\left[1 - \\left(2\\alpha\\frac{t}{T}\\right)^2\\right]}$",
      "$h(t) = \\frac{\\sin\\!\\left((1+\\alpha)\\pi\\frac{t}{T}\\right)}{\\pi\\frac{t}{T}}$"
    ],
    ans: 0,
    hint: "Mẫu số của RRC chứa $(4\\alpha t/T)^2$, còn Raised Cosine (RC) chứa $(2\\alpha t/T)^2$.",
    exp: "Biểu thức A là đáp ứng xung RRC (với điểm đặc biệt tại $t = 0$ và $t = \\pm T/(4\\alpha)$). Biểu thức B là đáp ứng xung Raised Cosine (RC)."
  },
  {
    id: "ch09_020",
    chapter: 9,
    topic: "Tiêu chuẩn Nyquist miền thời gian",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Tiêu chuẩn Nyquist triệt tiêu ISI trong <b>miền thời gian</b> là gì?",
    svg: null,
    opts: [
      "Phổ của tín hiệu phải bị giới hạn hoàn toàn trong băng tần hữu hạn để tránh hiện tượng chồng phổ.",
      "Tín hiệu sau khi qua bộ lọc phải có đáp ứng xung $x(t)$ sao cho tại các thời điểm lấy mẫu $t = kT$, giá trị bằng $0$ với mọi ký hiệu khác ($k \\neq 0$) ngoại trừ tại thời điểm trung tâm ($k = 0$).",
      "Chu kỳ lấy mẫu phải lớn hơn hai lần tần số cao nhất của tín hiệu.",
      "Đáp ứng biên độ của bộ lọc phải bằng phẳng hoàn toàn trong dải thông."
    ],
    ans: 1,
    hint: "Xét điều kiện $x(kT) = \\delta[k]$ (hoặc $x(0) \\neq 0, x(kT) = 0\\; \\forall k \\neq 0$).",
    exp: "Khi $x(kT) = 0$ với mọi $k \\neq 0$, tại thời điểm lấy mẫu ký hiệu thứ $n$, đóng góp của tất cả các ký hiệu khác đều bằng 0 (Zero ISI)."
  },
  {
    id: "ch09_021",
    chapter: 9,
    topic: "Đáp ứng xung LPF lý tưởng",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Đáp ứng xung của bộ lọc thông thấp lý tưởng (biên độ 1 trong $[-f_0, f_0]$) trong miền thời gian là:",
    svg: null,
    opts: [
      "$h(t) = e^{-j2\\pi f_0 t}$",
      "$h(t) = \\frac{\\sin(\\pi t)}{\\pi t}$",
      "$h(t) = 2f_0$ tại $t = 0$, và $h(t) = \\frac{\\sin(2\\pi f_0 t)}{\\pi t}$ với $t \\neq 0$",
      "$h(t) = 1$ tại $t = 0$, và $h(t) = 0$ với $t \\neq 0$"
    ],
    ans: 2,
    hint: "Tính biến đổi Fourier ngược $h(t) = \\int_{-f_0}^{f_0} e^{j2\\pi f t}\\,df$.",
    exp: "$h(t) = \\int_{-f_0}^{f_0} e^{j2\\pi f t}\\,df = 2f_0\\operatorname{sinc}(2f_0 t) = \\frac{\\sin(2\\pi f_0 t)}{\\pi t}$, với giới hạn tại $t = 0$ bằng $2f_0$."
  },
  {
    id: "ch09_022",
    chapter: 9,
    topic: "Tính không thực hiện được của LPF lý tưởng",
    source: "Quiz 2025.1 · Ch.9",
    type: "ms",
    q: "Tại sao bộ lọc thông thấp lý tưởng không thể được thực hiện trên thực tế?",
    svg: null,
    opts: [
      "Bộ lọc thông thấp lý tưởng có đáp ứng xung kéo dài vô hạn theo thời gian (cả phía âm $t < 0$, không nhân quả) nên không thể thực hiện được về mặt vật lý.",
      "Bộ lọc thông thấp lý tưởng là hệ thống nhân quả nên có thể thực hiện được trong thực tế.",
      "Bộ lọc thông thấp lý tưởng có băng thông quá hẹp so với tín hiệu thực tế.",
      "Bộ lọc thông thấp lý tưởng yêu cầu khả năng cắt tần số tuyệt đối (độ dốc vô hạn), điều này không thể đạt được với linh kiện thực."
    ],
    ans: [0, 3],
    hint: "Hàm $\\operatorname{sinc}$ không tắt khi $t \\to \\pm\\infty$ và cửa sổ chữ nhật nhảy bậc tại $\\pm f_0$.",
    exp: "Bộ lọc thông thấp lý tưởng vừa không nhân quả / kéo dài vô hạn trong miền thời gian, vừa có độ dốc cắt vô hạn trong miền tần số nên không khả thi về mặt vật lý."
  },
  {
    id: "ch09_023",
    chapter: 9,
    topic: "Tần số cắt -3 dB",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Tần số cắt ($-3\\,\\text{dB}$) của bộ lọc thông thấp được định nghĩa là:",
    svg: null,
    opts: [
      "Tần số tại đó đáp ứng tần số của bộ lọc bằng 0.",
      "Tần số cao nhất của tín hiệu đầu vào.",
      "Tần số tại đó công suất đầu ra bằng 0.",
      "Tần số tại đó biên độ đáp ứng tần số giảm xuống còn $\\frac{1}{\\sqrt{2}}$ so với cực đại trong dải thông."
    ],
    ans: 3,
    hint: "$20\\log_{10}(1/\\sqrt{2}) \\approx -3\\,\\text{dB}$ (công suất giảm còn một nửa).",
    exp: "Tại tần số cắt $-3\\,\\text{dB}$, biên độ còn $1/\\sqrt{2} \\approx 0.707$ giá trị cực đại, tương ứng công suất giảm một nửa."
  },
  {
    id: "ch09_024",
    chapter: 9,
    topic: "Ứng dụng bộ lọc RRC",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Phát biểu nào sau đây đúng về ứng dụng chính của bộ lọc Root Raised Cosine (RRC)?",
    svg: null,
    opts: [
      "Loại bỏ mọi thành phần tần số cao tuyệt đối.",
      "Giảm nhiễu liên ký hiệu (ISI) khi ghép cặp ở phía phát và phía thu (đồng thời tối đa hóa SNR).",
      "Tăng thành phần tần số thấp của tín hiệu mong muốn.",
      "Triệt tiêu hoàn toàn mọi nhiễu tần số trong tín hiệu thu."
    ],
    ans: 1,
    hint: "Tích hai bộ lọc RRC cho đáp ứng Raised Cosine thỏa mãn tiêu chuẩn Nyquist.",
    exp: "Cặp bộ lọc RRC ở Tx và Rx tạo ra đáp ứng tổng hợp RC không gây ISI tại các điểm lấy mẫu và đồng thời là bộ lọc phối hợp tối ưu hóa SNR."
  },
  {
    id: "ch09_025",
    chapter: 9,
    topic: "Băng thông tối thiểu không ISI",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Cho không gian tín hiệu $\\mathcal{M}$ được sinh bởi cơ sở trực chuẩn $\\mathcal{B} = \\{b(t)\\}$. Giả sử ta sử dụng bộ lọc phối hợp với đáp ứng xung $h(t) = p(T - t)$ và xét $x(t) = p(t) * h(t)$. Nếu sử dụng xung Nyquist tối thiểu (bộ lọc thông thấp lý tưởng), trong trường hợp nào dưới đây thì hệ thống truyền thông không có nhiễu liên ký hiệu (ISI)?",
    svg: null,
    opts: [
      "Tần số lớn nhất trong phổ $X(f)$ bằng $\\frac{1}{4T}$.",
      "Tần số lớn nhất trong phổ $X(f)$ bằng $\\frac{1}{3T}$.",
      "Tần số lớn nhất trong phổ $X(f)$ nhỏ hơn $\\frac{1}{2T}$.",
      "Tần số lớn nhất trong phổ $X(f)$ bằng $\\frac{1}{2T}$."
    ],
    ans: 3,
    hint: "Băng thông Nyquist nhỏ nhất để tránh ISI là $B_{\\min} = \\frac{1}{2T}$.",
    exp: "Nếu $f_{\\max} < \\frac{1}{2T}$ thì tổng phổ dịch $\\sum X(f - k/T)$ sẽ xuất hiện khoảng trống (không thể bằng hằng số $T$). Đáp ứng chữ nhật tối thiểu có $f_{\\max} = \\frac{1}{2T}$."
  },
  {
    id: "ch09_026",
    chapter: 9,
    topic: "Tiêu chuẩn Nyquist miền tần số",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Để hệ thống truyền dẫn không xảy ra hiện tượng nhiễu liên ký hiệu (Zero ISI), đáp ứng tần số tổng hợp $X(f)$ của hệ thống phải thỏa mãn điều kiện nào sau đây theo tiêu chuẩn Nyquist (trong miền tần số)?",
    svg: null,
    opts: [
      "Tổng các phiên bản dịch chuyển của phổ $X(f)$ theo các khoảng $\\frac{1}{T}$, tức $\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right)$, phải là một hằng số (cụ thể là $T$).",
      "Phổ $X(f)$ phải có dạng hình chữ nhật lý tưởng với độ rộng là $\\frac{1}{T}$.",
      "Phổ $X(f)$ phải bằng $0$ tại tất cả các tần số $f > \\frac{1}{2T}$.",
      "Tổng các mẫu của tín hiệu trong miền thời gian phải bằng $1$."
    ],
    ans: 0,
    hint: "Điều kiện tổng quát (folded spectrum) cho phép nhiều dạng bộ lọc khác nhau như Raised Cosine.",
    exp: "Theo định lý Nyquist miền tần số, Zero ISI $\\iff \\sum_{k=-\\infty}^{\\infty} X(f - k/T) = T$ (hằng số) với mọi $f$."
  },
  {
    id: "ch09_027",
    chapter: 9,
    topic: "Tính băng thông Raised Cosine",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Một hệ thống truyền thông sử dụng bộ lọc Raised Cosine để định hình xung nhằm giảm thiểu ISI. Biết tốc độ truyền ký hiệu là $R = \\frac{1}{T} = 2\\,\\text{MHz}$ và hệ số cuốn (roll-off factor) $\\alpha = 0.25$. Băng thông dải cơ sở (baseband bandwidth) tuyệt đối cần thiết cho bộ lọc này là bao nhiêu?",
    svg: null,
    opts: ["$1\\,\\text{MHz}$", "$1.25\\,\\text{MHz}$", "$2\\,\\text{MHz}$", "$2.25\\,\\text{MHz}$"],
    ans: 1,
    hint: "Dùng công thức $B = \\frac{R(1+\\alpha)}{2} = \\frac{1+\\alpha}{2T}$.",
    exp: "$$B = \\frac{R(1+\\alpha)}{2} = \\frac{2 \\times (1 + 0.25)}{2} = 1.25\\,\\text{MHz}$$"
  },
  {
    id: "ch09_028",
    chapter: 9,
    topic: "Lý do chia đều RRC ở Tx và Rx",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Trong các hệ thống thực tế, tại sao người ta thường sử dụng bộ lọc Root Raised Cosine (RRC) chia đều cho cả phía phát và phía thu, thay vì dùng một bộ lọc Raised Cosine duy nhất ở phía phát hoặc phía thu?",
    svg: null,
    opts: [
      "Để giảm độ phức tạp tính toán tại phía thu.",
      "Để đảm bảo phía thu có thể khôi phục được sóng mang (carrier recovery) dễ dàng hơn.",
      "Để hệ thống vừa thỏa mãn điều kiện Nyquist (không có ISI) cho đáp ứng tổng thể, vừa đóng vai trò là bộ lọc phối hợp (Matched Filter) giúp tối đa hóa tỷ số tín hiệu trên nhiễu (SNR) tại bộ thu.",
      "Để loại bỏ hoàn toàn nhiễu màu (colored noise) sinh ra từ kênh truyền."
    ],
    ans: 2,
    hint: "$H_{\\text{tx}}(f) \\cdot H_{\\text{rx}}(f) = \\sqrt{H_{\\text{RC}}(f)} \\cdot \\sqrt{H_{\\text{RC}}(f)} = H_{\\text{RC}}(f)$.",
    exp: "Vì $H_{\\text{rx}}(f) = H_{\\text{tx}}^*(f) = \\sqrt{H_{\\text{RC}}(f)}$, hệ thống đồng thời đạt tối ưu SNR (Matched Filter) và triệt tiêu ISI (Raised Cosine)."
  },
  {
    id: "ch09_029",
    chapter: 9,
    topic: "Tổng hợp Nyquist & Công suất tín hiệu",
    source: "Quiz 2025.1 · Ch.9",
    type: "ms",
    q: "Những kết luận nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Bộ lọc cos nâng <b>RC</b> (Raised Cosine) thỏa mãn tiêu chuẩn Nyquist với mọi hệ số cuốn (roll-off factor) $\\alpha$ trong khoảng từ $0$ đến $1$.",
      "Tín hiệu $y(t) = s(t) * h(t)$ (với $h(t) = s(T - t)$ là bộ lọc phối hợp (matched filter) và $s(t)$ là tín hiệu truyền đi: $s(t) = 1$ với $0 \\le t < T$, bằng $0$ ngược lại) sẽ thỏa mãn định lý Nyquist trong miền thời gian.",
      "Tín hiệu $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ có công suất trung bình bằng $A^2$.",
      "Tín hiệu $x(t) = A e^{j(2\\pi f_0 t + \\theta)}$ có năng lượng bằng $A^2$."
    ],
    ans: [0, 1, 2],
    hint: "Lưu ý $y(t) = s(t)*s(T-t)$ là tam giác trên $[0, 2T]$ đạt đỉnh tại $t = T$ và bằng 0 tại mọi $T + kT$ ($k \\neq 0$).",
    exp: "A đúng cho bộ lọc RC (lưu ý đính chính: RRC chỉ thỏa Nyquist khi ghép cặp ở Tx và Rx tạo thành RC). B đúng vì $y(T)=T$ và $y(T+kT)=0$ với mọi $k \\neq 0$. C đúng vì $|x(t)|^2 = A^2$ nên công suất $P = A^2$ (và năng lượng vô hạn, nên D sai)."
  },
  {
    id: "ch09_030",
    chapter: 9,
    topic: "Băng thông bộ lọc thông thấp lý tưởng",
    source: "Quiz 2025.1 · Ch.9",
    type: "mc",
    q: "Băng thông dải cơ sở của bộ lọc thông thấp lý tưởng không gây ISI ứng với tốc độ ký hiệu $R = 1/T$ là:",
    svg: null,
    opts: ["$\\frac{1+\\alpha}{2T}$", "$\\frac{1+\\alpha}{T}$", "$\\frac{1}{T}$", "$\\frac{1}{2T}$"],
    ans: 3,
    hint: "Bộ lọc lý tưởng tương ứng trường hợp $\\alpha = 0$.",
    exp: "Khi $\\alpha = 0$, $B_{\\text{id}} = \\frac{1}{2T} = \\frac{R}{2}$."
  }
];
