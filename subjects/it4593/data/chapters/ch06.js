window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[6] = [
  {
    id: "ch06_001",
    chapter: 6,
    topic: "Bộ lọc phối hợp (Matched Filter)",
    source: "LectureNotes Câu 6.1 · Quiz 2025.1",
    type: "mc",
    q: "Trong một hệ thống truyền thông sử dụng bộ lọc phối hợp, tín hiệu nhận được là $r(t) = s(t) + n(t)$, trong đó $s(t)$ là tín hiệu đã truyền và $n(t)$ là nhiễu Gaussian trắng với mật độ phổ công suất $N_0/2$. Để tối đa hóa tỷ số tín hiệu trên nhiễu SNR tại thời điểm lấy mẫu quyết định, bộ lọc phối hợp nên được thiết kế như thế nào?",
    svg: null,
    opts: [
      "Bộ lọc phối hợp nên có đáp ứng xung là dạng đảo thời gian và liên hợp của tín hiệu đã truyền, tức là $h(t) = s^*(T - t)$.",
      "Bộ lọc phối hợp nên có đáp ứng xung là chính tín hiệu đã truyền, tức $h(t) = s(t)$.",
      "Bộ lọc phối hợp nên có đáp ứng xung là hàm delta $\\delta(t)$.",
      "Bộ lọc phối hợp nên có đáp ứng xung là một hàm hằng."
    ],
    ans: 0,
    hint: "Với tín hiệu thực, $h(t) = s(T - t)$.",
    exp: "Theo bất đẳng thức Cauchy–Schwarz, đáp ứng xung tối ưu SNR tại thời điểm lấy mẫu $t = T$ là $h(t) = k\\,s^*(T - t)$ (thường chọn hằng số khuếch đại $k = 1$)."
  },
  {
    id: "ch06_002",
    chapter: 6,
    topic: "Tính chất bộ lọc phối hợp",
    source: "LectureNotes Câu 6.2 · Quiz 2025.1",
    type: "ms",
    q: "Những phát biểu nào sau đây là chính xác về bộ lọc phối hợp (matched filter)?",
    svg: null,
    opts: [
      "Bộ lọc phối hợp là một hệ tuyến tính.",
      "Bộ lọc phối hợp có thể được sử dụng để xác định hình chiếu trực giao của tín hiệu nhận được lên các tín hiệu trong cơ sở trực giao.",
      "Bộ lọc phối hợp được dùng để loại bỏ nhiễu khỏi tín hiệu nhận được.",
      "Bộ lọc phối hợp có thể tối đa hóa tỷ số tín hiệu trên nhiễu SNR tại thời điểm lấy mẫu quyết định trong kênh nhiễu Gaussian trắng (AWGN)."
    ],
    ans: [0, 1, 3],
    hint: "Không có bộ lọc nào loại bỏ hoàn toàn nhiễu trắng trải trên toàn dải tần.",
    exp: "Bộ lọc phối hợp là hệ LTI dùng để tính phép chiếu trực giao và tối đa hóa SNR tại $t = T$ trong AWGN. Câu C sai vì bộ lọc phối hợp không loại bỏ hoàn toàn nhiễu mà chỉ tối đa hóa tỷ số SNR tại thời điểm lấy mẫu."
  },
  {
    id: "ch06_003",
    chapter: 6,
    topic: "Hệ LTI & Tích chập",
    source: "LectureNotes Câu 6.3 · Quiz 2025.1",
    type: "ms",
    q: "Xét một hệ tuyến tính bất biến với đáp ứng xung là $h(t)$. Với tín hiệu đầu vào $x(t)$, tín hiệu đầu ra $y(t)$ tương ứng được xác định bằng?",
    svg: null,
    opts: [
      "$\\int_{-\\infty}^{+\\infty} x(t)\\,h(T - t)\\,dt$",
      "$\\int_{-\\infty}^{+\\infty} x(\\tau)\\,h(t - \\tau)\\,d\\tau$",
      "$\\int_{-\\infty}^{+\\infty} x(t - \\tau)\\,h(\\tau)\\,d\\tau$",
      "$\\int_{-\\infty}^{+\\infty} x(t - \\tau)\\,h(t + \\tau)\\,d\\tau$"
    ],
    ans: [1, 2],
    hint: "Phép tích chập $(x * h)(t)$ có tính giao hoán.",
    exp: "Đầu ra hệ LTI là phép tích chập: $$y(t) = (x * h)(t) = \\int_{-\\infty}^{+\\infty} x(\\tau)h(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{+\\infty} x(t - \\tau)h(\\tau)\\,d\\tau.$$ Câu A chỉ là một giá trị lấy mẫu tại $t = T$ (tương quan), không phải hàm đầu ra $y(t)$."
  },
  {
    id: "ch06_004",
    chapter: 6,
    topic: "Tính chất tích chập",
    source: "LectureNotes Câu 6.4 · Quiz 2025.1",
    type: "ms",
    q: "Phép toán tích chập giữa hai tín hiệu $x(t)$ và $y(t)$ được định nghĩa: $$z(t) = (x * y)(t) = \\int_{-\\infty}^{+\\infty} x(\\tau)\\,y(t - \\tau)\\,d\\tau.$$ Trong các phát biểu sau, phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "Phép toán tích chập có tính giao hoán: $x(t) * y(t) = y(t) * x(t)$.",
      "Phép toán tích chập có tính kết hợp: $x(t) * [y(t) * z(t)] = [x(t) * y(t)] * z(t)$.",
      "Phép toán tích chập có tính phân phối: $x(t) * [y(t) + z(t)] = x(t)*y(t) + x(t)*z(t)$.",
      "Phép toán tích chập với hàm delta $\\delta(t)$ giữ nguyên tín hiệu ban đầu: $x(t) * \\delta(t) = x(t)$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Tích chập trong miền thời gian tương ứng với phép nhân trong miền tần số.",
    exp: "Cả 4 tính chất (giao hoán, kết hợp, phân phối và phần tử đơn vị $\\delta(t)$) đều đúng cho phép tích chập."
  },
  {
    id: "ch06_005",
    chapter: 6,
    topic: "Nhược điểm bộ lọc phối hợp",
    source: "LectureNotes Câu 6.5 · Quiz 2025.1",
    type: "ms",
    q: "Đâu là những nhược điểm của việc sử dụng bộ lọc phối hợp trong kiến trúc bộ thu?",
    svg: null,
    opts: [
      "Bộ lọc phối hợp yêu cầu kiến thức trước về dạng sóng của tín hiệu đã truyền.",
      "Bộ lọc phối hợp có thể không hiệu quả trong môi trường có nhiều loại nhiễu khác nhau.",
      "Bộ lọc phối hợp không thể tối ưu hóa tỷ số tín hiệu trên nhiễu (SNR) trong kênh AWGN.",
      "Bộ lọc phối hợp có thể phức tạp về mặt tính toán và yêu cầu tài nguyên xử lý cao."
    ],
    ans: [0, 1, 3],
    hint: "Bộ lọc phối hợp sinh ra ĐỂ tối ưu SNR trong kênh AWGN.",
    exp: "Câu C sai vì bộ lọc phối hợp tối ưu tuyệt đối SNR trong kênh AWGN. Các hạn chế thực tế gồm A, B, D (cần biết trước dạng xung, kém tối ưu khi có nhiễu màu/nhiễu đa loại/fading, và tốn tài nguyên khi dạng xung phức tạp)."
  },
  {
    id: "ch06_006",
    chapter: 6,
    topic: "Thiết kế đáp ứng xung MF",
    source: "LectureNotes Câu 6.6 · Quiz 2025.1",
    type: "mc",
    q: "Xét tín hiệu đầu vào: $$s(t) = \\begin{cases} t, & 0 \\le t < 1, \\\\ 0, & \\text{ngược lại.} \\end{cases}$$ Đáp ứng xung của bộ lọc phối hợp tương ứng là:",
    svg: {
      kind: "transform",
      title: "s(t)",
      xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.3,
      series: [
        { label: "s(t) = t", color: "primary", points: [[-0.2, 0], [0, 0], [1, 1], [1, 0], [1.3, 0]] }
      ],
      caption: "Xung tam giác đầu vào s(t) = t trên [0, 1)"
    },
    opts: [
      "$h(t) = t$, $0 \\le t < 1$; $h(t) = 0$ ngược lại.",
      "$h(t) = 1 - t$, $0 \\le t < 1$; $h(t) = 0$ ngược lại.",
      "$h(t) = -t$, $0 \\le t < 1$; $h(t) = 0$ ngược lại.",
      "$h(t) = t - 1$, $0 \\le t < 1$; $h(t) = 0$ ngược lại."
    ],
    ans: 1,
    hint: "Thay $t$ bằng $T - t = 1 - t$ vào biểu thức của $s(t)$.",
    exp: "Với $T = 1$: $h(t) = s(1 - t) = 1 - t$ trên khoảng $0 \\le 1 - t < 1 \\iff 0 < t \\le 1$ (bằng $0$ ở ngoài). <i>(Lưu ý: tại đúng hai điểm biên $t = 0, 1$, câu B viết $0 \\le t < 1$.)</i>"
  },
  {
    id: "ch06_007",
    chapter: 6,
    topic: "SNR cực đại đầu ra MF",
    source: "LectureNotes Câu 6.7 · Quiz 2025.1",
    type: "mc",
    q: "Đối với một tín hiệu truyền đi $$s(t) = \\begin{cases} A, & 0 \\le t < T, \\\\ 0, & \\text{ngược lại,} \\end{cases}$$ tín hiệu nhận được là $r(t) = s(t) + n(t)$, trong đó $n(t)$ là nhiễu Gaussian trắng có mật độ phổ công suất $N_0/2$. Tỷ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu $t = T$ khi dùng bộ lọc phối hợp là bao nhiêu?",
    svg: null,
    opts: [
      "$\\dfrac{2A^2 T}{N_0}$",
      "$\\dfrac{A^2 T}{N_0}$",
      "$\\dfrac{A^2}{N_0 T}$",
      "$\\dfrac{A^2 T^2}{N_0}$"
    ],
    ans: 0,
    hint: "Dùng $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ với $E_s = \\int_0^T A^2\\,dt = A^2 T$.",
    exp: "Năng lượng tín hiệu $E_s = A^2 T$.<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2A^2 T}{N_0}$$"
  },
  {
    id: "ch06_008",
    chapter: 6,
    topic: "Bộ thu theo không gian tín hiệu",
    source: "LectureNotes Câu 6.8 · Quiz 2025.1",
    type: "ms",
    q: "Bộ thu theo không gian tín hiệu được thiết kế để khôi phục tín hiệu đã truyền dựa trên cơ sở trực chuẩn $\\mathcal{B} = \\{b_j(t)\\}_{j=1}^d$. Điều nào sau đây là đúng?",
    svg: null,
    opts: [
      "Bộ thu thực hiện $d$ phép chiếu tín hiệu nhận được $r(t)$ lên $d$ vector cơ sở để thu được vector rời rạc $\\mathbf{r} = (r_1, r_2, \\dots, r_d)$.",
      "Quá trình chiếu tín hiệu $r(t)$ lên $b_j(t)$ có thể thực hiện bằng bộ tích phân trong khoảng $[0, T]$.",
      "Vector nhận được $\\mathbf{r}$ sau đó được đưa vào bộ quyết định để chọn tín hiệu khôi phục $s_R \\in \\mathcal{M}$ theo tiêu chuẩn ML.",
      "Bộ thu theo không gian tín hiệu là cấu trúc tối ưu trong môi trường nhiễu Gaussian trắng (AWGN)."
    ],
    ans: [0, 1, 2, 3],
    hint: "Xem lại kiến trúc bộ thu không gian tín hiệu tổng quát ở Mục 6.1.",
    exp: "Cả 4 phát biểu đều đúng: bộ thu chiếu $r(t)$ lên $d$ hàm cơ sở (bằng bộ tích phân $\\int_0^T r(t)b_j(t)\\,dt$ hoặc bộ lọc phối hợp) để thu được vector $\\mathbf{r}$, rồi quyết định theo tiêu chuẩn ML (tối ưu trong AWGN)."
  },
  {
    id: "ch06_018",
    chapter: 6,
    topic: "Tiêu chuẩn quyết định tối ưu trong AWGN",
    source: "LectureNotes Câu 6.9 · Quiz 2025.1",
    type: "mc",
    q: "Trong bộ thu tín hiệu theo không gian tín hiệu, tiêu chuẩn quyết định tối ưu trong môi trường AWGN là:",
    svg: null,
    opts: [
      "Chọn tín hiệu có năng lượng lớn nhất trong tập tín hiệu $\\mathcal{M}$.",
      "Chọn tín hiệu có độ tương quan nhỏ nhất với nhiễu kênh.",
      "Chọn tín hiệu có khoảng cách Euclid nhỏ nhất tới vector thu $\\mathbf{r} = (r_1, r_2, \\dots, r_d)$.",
      "Chọn tín hiệu có biên độ đỉnh lớn nhất khi đi qua bộ lọc phối hợp."
    ],
    ans: 2,
    hint: "Trong kênh AWGN, tiêu chuẩn ML tương đương khoảng cách Euclid nhỏ nhất.",
    exp: "Với các tín hiệu đồng xác suất trên kênh AWGN, tiêu chuẩn quyết định tối ưu là ML, tương đương chọn tín hiệu mẫu $\\mathbf{s}_i \\in \\mathcal{M}$ có khoảng cách Euclid nhỏ nhất tới vector nhận $\\mathbf{r}$."
  },
  {
    id: "ch06_009",
    chapter: 6,
    topic: "Bộ thu tương quan (Correlator)",
    source: "LectureNotes Câu 6.10 · Quiz 2025.1",
    type: "mc",
    q: "Bộ thu tương quan là một cấu trúc bộ thu thay thế, tương đương về toán học với bộ lọc phối hợp. Chọn những phát biểu đúng:",
    svg: null,
    opts: [
      "Bộ thu tương quan thực hiện tính $\\int_0^T r(t)s_i(t)\\,dt$ để đo độ tương đồng giữa tín hiệu thu và từng tín hiệu mẫu.",
      "Công thức quyết định ML cho bộ thu tương quan là: $s_R = \\arg\\max_{s_i \\in \\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt + E_{s_i}\\right)$.",
      "Bộ thu tương quan cần sử dụng $d$ bộ tương quan (với $M$ là số tín hiệu) và một bộ quyết định dựa trên giá trị ML.",
      "Bộ thu tương quan tối ưu cho kênh AWGN nhưng đòi hỏi ít tính toán hơn so với Bộ Lọc Phối Hợp."
    ],
    ans: 0,
    hint: "Kiểm tra dấu của $E_{s_i}$ trong công thức ML và số nhánh $m$ so với số chiều $d$!",
    exp: "Chỉ phát biểu A đúng. Các câu sai (lỗi in/bẫy trong PDF):<br>- B sai dấu: khai triển $\\|\\mathbf{r} - \\mathbf{s}_i\\|^2$ cho quy tắc đúng là $\\arg\\max_{s_i \\in \\mathcal{M}}\\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$, KHÔNG phải $+E_{s_i}$.<br>- C sai: tương quan trực tiếp với từng tín hiệu mẫu $s_i(t)$ cần $m = |\\mathcal{M}|$ bộ tương quan, không phải $d$ (số chiều không gian).<br>- D sai: bộ thu tương quan không ít tính toán hơn bộ lọc phối hợp nói chung (đặc biệt khi $m > d$)."
  },
  {
    id: "ch06_011",
    chapter: 6,
    topic: "Bộ thu cho chuỗi ký hiệu & đồng bộ",
    source: "LectureNotes Câu 6.11 · Quiz 2025.1",
    type: "ms",
    q: "Khi mở rộng sơ đồ bộ thu để xử lý chuỗi tín hiệu, ta xét từng chu kỳ $T$. Chọn các phát biểu đúng:",
    svg: null,
    opts: [
      "Tại chu kỳ thứ $n$, bộ thu cần dùng cơ sở trực chuẩn dịch đi $nT$ so với cơ sở gốc.",
      "Để tính phép chiếu $\\rho_j[n]$ bằng bộ lọc phối hợp, cần lấy mẫu đầu ra tại thời điểm $t = nT$.",
      "Đồng bộ ký hiệu yêu cầu bộ thu khôi phục chính xác tốc độ ký hiệu $R = 1/T$ và pha tín hiệu thu.",
      "Lấy mẫu không chính xác gây sai lệch $\\rho_j[n]$, dẫn tới lỗi khôi phục tín hiệu."
    ],
    ans: [0, 1, 2, 3],
    hint: "Đồng bộ thời gian (tốc độ và pha lấy mẫu) là yếu tố sống còn trong bộ thu chuỗi ký hiệu.",
    exp: "Cả 4 phát biểu đều đúng trong thiết kế bộ thu chuỗi ký hiệu theo thời gian. <i>(Lưu ý: nếu đánh số chu kỳ $n = 0, 1, \\dots$ trên $[nT, (n+1)T]$ thì lấy mẫu tại $t = (n+1)T$; nếu đánh số $n = 1, 2, \\dots$ trên $[(n-1)T, nT]$ thì lấy mẫu tại $t = nT$.)</i>"
  },
  {
    id: "ch06_012",
    chapter: 6,
    topic: "So sánh MF và Correlator",
    source: "LectureNotes Câu 6.12 · Quiz 2025.1",
    type: "ms",
    q: "Chọn những phát biểu đúng khi so sánh các kiến trúc bộ thu:",
    svg: null,
    opts: [
      "Bộ lọc phối hợp tối ưu duy nhất cho AWGN; trong fading hoặc nhiễu màu hiệu suất giảm đáng kể.",
      "Bộ thu tương quan trực quan, dễ hiểu và ít nhánh xử lý hơn so với bộ thu dùng cơ sở trực chuẩn.",
      "Bộ lọc phối hợp yêu cầu biết dạng sóng, pha và thời điểm truyền của tín hiệu.",
      "Về toán học, bộ lọc phối hợp và bộ thu tương quan tương đương và đều tối ưu ML trong AWGN."
    ],
    ans: [0, 2, 3],
    hint: "So sánh số nhánh $m$ (bộ thu tương quan theo tín hiệu mẫu) và $d$ (bộ thu dùng cơ sở trực chuẩn).",
    exp: "Câu B sai vì thông thường $m \\ge d$ (ví dụ 16-QAM có $m = 16$ nhưng $d = 2$), nên bộ thu tương quan trực tiếp cần nhiều nhánh hơn bộ thu dùng cơ sở trực chuẩn. Các phát biểu A, C, D đều đúng. <i>(Lưu ý: trong nhiễu màu cần thêm bộ lọc làm trắng trước bộ lọc phối hợp để khôi phục tính tối ưu.)</i>"
  },
  {
    id: "ch06_013",
    chapter: 6,
    topic: "Tính phép chiếu qua MF",
    source: "LectureNotes Câu 6.13 · Quiz 2025.1",
    type: "mc",
    q: "Giả sử hệ thống dùng cơ sở trực chuẩn $$b(t) = \\frac{1}{\\sqrt{T}}P_T(t),$$ với $P_T(t)$ là xung chữ nhật độ rộng $T$. Tín hiệu phát: $s_1(t) = 5P_T(t)$, không có nhiễu. Tính phép chiếu $r_1$ tại $t = T$.",
    svg: null,
    opts: [
      "$r_1 = \\dfrac{1}{\\sqrt{5}}$",
      "$r_1 = \\dfrac{5}{\\sqrt{10}}$",
      "$r_1 = 5\\sqrt{T}$",
      "$r_1 = 5$"
    ],
    ans: 2,
    hint: "Tính tích phân $\\int_0^T s_1(t)b(t)\\,dt$.",
    exp: "$$r_1 = \\int_0^T 5 \\cdot \\frac{1}{\\sqrt{T}}\\,dt = \\frac{5T}{\\sqrt{T}} = 5\\sqrt{T}$$"
  },
  {
    id: "ch06_017",
    chapter: 6,
    topic: "Định nghĩa đáp ứng xung MF",
    source: "LectureNotes Câu 6.14 · Quiz 2025.1",
    type: "mc",
    q: "Cho tín hiệu $$\\rho(t) = \\begin{cases} A, & 0 \\le t \\le T, \\\\ 0, & \\text{khác.} \\end{cases}$$ Định nghĩa bộ lọc phối hợp với $A = 1$.",
    svg: null,
    opts: [
      "$h(t) = \\rho(T - t)$",
      "$h(t) = \\dfrac{\\rho(T - t)}{\\sqrt{T}}$",
      "$h(t) = \\dfrac{\\rho(t)}{\\sqrt{T}}$",
      "$h(t) = P(t)$"
    ],
    ans: 0,
    hint: "Theo định nghĩa trực tiếp bộ lọc phối hợp cho tín hiệu thực $\\rho(t)$: $h(t) = \\rho(T - t)$.",
    exp: "Theo định nghĩa bộ lọc phối hợp, với tín hiệu thực $\\rho(t)$ ta có $h(t) = \\rho(T - t)$. <i>(Lưu ý: phương án B là trường hợp chia chuẩn hóa để hàm cơ sở $b(t) = \\rho(t)/\\sqrt{T}$ có năng lượng đơn vị.)</i>"
  },
  {
    id: "ch06_014",
    chapter: 6,
    topic: "Đầu ra MF cho xung chữ nhật",
    source: "LectureNotes Câu 6.15 · Quiz 2025.1",
    type: "mc",
    q: "Cho tín hiệu $$\\rho(t) = \\begin{cases} A, & 0 \\le t \\le T, \\\\ 0, & \\text{khác.} \\end{cases}$$ Xác định đầu ra bộ lọc phối hợp $y(t) = \\rho(t) \\otimes h(t)$.",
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
      "$y(t) = \\{A^2 t,\\; 0 \\le t \\le T;\\; A^2 T,\\; T < t \\le 2T;\\; 0,\\; \\text{khác}\\}$",
      "$y(t) = \\{A^2 t,\\; 0 \\le t \\le T;\\; A^2(T - t),\\; T < t \\le 2T;\\; 0,\\; \\text{khác}\\}$",
      "$y(t) = \\{A^2 t,\\; 0 \\le t \\le T;\\; A^2(2T - t),\\; T < t \\le 2T;\\; 0,\\; \\text{khác}\\}$",
      "$y(t) = \\{A^2 t,\\; 0 \\le t \\le T;\\; A^2(t - T),\\; T < t \\le 2T;\\; 0,\\; \\text{khác}\\}$"
    ],
    ans: 2,
    hint: "Tích chập của hai xung chữ nhật bằng nhau là một xung tam giác đối xứng đạt đỉnh $A^2 T$ tại $t = T$.",
    exp: "Với $h(t) = \\rho(T - t)$:<br>- Khi $t \\in [0, T]$: $y(t) = \\int_0^t A^2\\,d\\tau = A^2 t$.<br>- Khi $t \\in (T, 2T]$: $y(t) = \\int_{t - T}^T A^2\\,d\\tau = A^2(2T - t)$.<br>- Ngoài $[0, 2T]$: $y(t) = 0$. Đỉnh đạt tại $y(T) = A^2 T = E_{\\rho}$."
  },
  {
    id: "ch06_010",
    chapter: 6,
    topic: "Quyết định ML tại bộ thu tương quan",
    source: "LectureNotes Bài tập 6.6",
    type: "mc",
    q: "Một bộ thu tương quan dùng $m = 3$ tín hiệu với năng lượng $E_{s_i}$ và giá trị tương quan $R_{\\rho, s_i} = \\int_0^T \\rho(t)s_i(t)\\,dt$ đo được: $$\\begin{aligned} &E_{s_1} = 1,\\quad E_{s_2} = 2,\\quad E_{s_3} = 1.5, \\\\ &R_{\\rho,s_1} = 0.9,\\quad R_{\\rho,s_2} = 1.5,\\quad R_{\\rho,s_3} = 1.0. \\end{aligned}$$ Bộ thu ML chọn tín hiệu nào?",
    svg: null,
    opts: ["$s_1$", "$s_2$", "$s_3$", "Không xác định được"],
    ans: 1,
    hint: "Tính $M_i = R_{\\rho, s_i} - E_{s_i}/2$ cho từng tín hiệu!",
    exp: "- $M_1 = 0.9 - 1/2 = 0.40$<br>- $M_2 = 1.5 - 2/2 = 0.50$ (lớn nhất)<br>- $M_3 = 1.0 - 1.5/2 = 0.25$<br>Vậy bộ thu ML chọn <b>$s_2$</b>."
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
    q: "Cho xung phát $$s(t) = \\begin{cases} A, & 0 \\le t \\le 1 \\text{ hoặc } 2 \\le t \\le 4, \\\\ 0, & \\text{ngược lại,} \\end{cases}$$ với $A = 2$, qua kênh AWGN có mật độ phổ hai phía $N_0/2$ ($N_0 = 1$). Tính $\\mathrm{SNR}_{\\max}$ tại đầu ra bộ lọc phối hợp?",
    svg: null,
    ans: 24,
    tol: 0.01,
    unit: "",
    disp: "24 (= 6A²/N0)",
    hint: "Tính năng lượng $E_s = \\int_0^1 A^2\\,dt + \\int_2^4 A^2\\,dt$, rồi dùng $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.",
    exp: "Năng lượng tín hiệu:<br>$$E_s = A^2(1 - 0) + A^2(4 - 2) = 3A^2 = 3\\times 4 = 12$$<br>SNR cực đại đầu ra MF:<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0} = \\frac{24}{1} = 24$$"
  }
];
