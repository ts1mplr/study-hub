window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[2] = [
  {
    id: "ch02_001",
    chapter: 2,
    topic: "Phân loại tín hiệu",
    source: "LectureNotes Câu 2.1",
    type: "mc",
    q: "Đặc điểm nào sau đây mô tả chính xác một tín hiệu liên tục (continuous-time signal)?",
    svg: null,
    opts: [
      "Tín hiệu chỉ được xác định tại những thời điểm rời rạc.",
      "Tín hiệu chỉ được mô tả bằng chuỗi bit nhị phân.",
      "Tín hiệu có giá trị xác định tại mọi thời điểm trong một khoảng thời gian liên tục.",
      "Biên độ của tín hiệu chỉ nhận một tập hữu hạn các giá trị."
    ],
    ans: 2,
    hint: "Continuous-time nhấn mạnh vào miền thời gian $t \\in \\mathbb{R}$.",
    exp: "Tín hiệu liên tục theo thời gian xác định tại mọi giá trị $t$ trong một khoảng thời gian liên tục của $\\mathbb{R}$."
  },
  {
    id: "ch02_002",
    chapter: 2,
    topic: "Phân loại tín hiệu",
    source: "LectureNotes Câu 2.2",
    type: "mc",
    q: "Khác biệt chính giữa tín hiệu tương tự (analog) và tín hiệu số (digital) nằm ở yếu tố nào?",
    svg: null,
    opts: [
      "Tín hiệu tương tự có miền thời gian liên tục; tín hiệu số có miền thời gian rời rạc.",
      "Tín hiệu tương tự có biên độ liên tục; tín hiệu số có biên độ chỉ nhận một tập hợp hữu hạn các giá trị.",
      "Tín hiệu tương tự dễ xử lý bằng máy tính hơn.",
      "Tín hiệu số không bị ảnh hưởng bởi nhiễu."
    ],
    ans: 1,
    hint: "Chú ý cặp đối lập: liên tục/rời rạc (trục thời gian) vs tương tự/số (trục biên độ).",
    exp: "Phân biệt analog và digital dựa trên tập giá trị <b>biên độ</b>: tín hiệu tương tự có biên độ liên tục (vô hạn giá trị), tín hiệu số có biên độ chỉ nhận một tập hợp hữu hạn các giá trị."
  },
  {
    id: "ch02_022",
    chapter: 2,
    topic: "Quá trình số hóa tín hiệu",
    source: "LectureNotes Câu 2.3",
    type: "mc",
    q: "Quá trình chuyển đổi một tín hiệu tương tự liên tục thành một tín hiệu số (digital) bao gồm những bước nào sau đây?",
    svg: null,
    opts: [
      "Đồng bộ pha, Lọc thông thấp, và Mã hóa.",
      "Lấy mẫu, Lượng tử hóa, và Mã hóa.",
      "Chuẩn hóa, Biến đổi Fourier, và Lấy mẫu.",
      "Biến đổi Fourier và Lọc phối hợp."
    ],
    ans: 1,
    hint: "Ba bước kinh điển: Sampling → Quantization → Encoding.",
    exp: "Chuyển đổi analog sang digital (A/D) gồm đúng 3 bước: <b>Lấy mẫu</b> (rời rạc hóa thời gian), <b>Lượng tử hóa</b> (rời rạc hóa biên độ), và <b>Mã hóa</b> (biểu diễn thành chuỗi bit nhị phân)."
  },
  {
    id: "ch02_015",
    chapter: 2,
    topic: "Kênh có dây vs không dây",
    source: "LectureNotes Câu 2.4",
    type: "mc",
    q: "Đặc điểm nào sau đây là ưu điểm nổi bật của kênh có dây (wired channel) so với kênh không dây?",
    svg: null,
    opts: [
      "Linh hoạt, dễ triển khai, phạm vi rộng.",
      "Độ tin cậy cao và khả năng truyền tải dữ liệu với băng thông rất lớn (ví dụ: cáp quang).",
      "Dễ bị nhiễu từ các nguồn sóng khác và các yếu tố môi trường.",
      "Dễ bị nghe trộm hoặc đánh cắp dữ liệu."
    ],
    ans: 1,
    hint: "Suy nghĩ về đặc tính của cáp quang so với sóng vô tuyến.",
    exp: "Kênh có dây (cáp quang, cáp đồng trục) có độ tin cậy cao, ít chịu ảnh hưởng môi trường và cung cấp băng thông rất lớn, đổi lại kém linh hoạt hơn kênh không dây."
  },
  {
    id: "ch02_005",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.5",
    type: "mc",
    q: "Một tín hiệu $$x(t) = \\cos(8\\pi t) + \\cos(14\\pi t) + \\cos^2(8\\pi t).$$ Tần số lấy mẫu tối thiểu theo định lý Nyquist là bao nhiêu?",
    svg: null,
    opts: [
      "8 [Hz]",
      "7 [Hz]",
      "14 [Hz]",
      "16 [Hz]"
    ],
    ans: 3,
    hint: "Hạ bậc $\\cos^2(8\\pi t) = \\dfrac{1 + \\cos(16\\pi t)}{2}$ để tìm tần số lớn nhất $f_{\\max}$!",
    exp: "Phân tích các tần số thành phần:<br>• $\\cos(8\\pi t) \\Rightarrow f_1 = 4\\,\\text{Hz}$<br>• $\\cos(14\\pi t) \\Rightarrow f_2 = 7\\,\\text{Hz}$<br>• $\\cos^2(8\\pi t) = \\tfrac{1}{2} + \\tfrac{1}{2}\\cos(16\\pi t)$, suy ra $f_3 = 8\\,\\text{Hz}$<br>Vậy $f_{\\max} = 8\\,\\text{Hz}$, suy ra tần số lấy mẫu Nyquist tối thiểu $f_s \\ge 2f_{\\max} = 16\\,\\text{Hz}$."
  },
  {
    id: "ch02_008",
    chapter: 2,
    topic: "Tín hiệu năng lượng & công suất",
    source: "LectureNotes Câu 2.6",
    type: "mc",
    q: "Phát biểu nào sau đây là đúng về tín hiệu công suất?",
    svg: null,
    opts: [
      "Tín hiệu công suất là tín hiệu tuần hoàn.",
      "Công suất của tín hiệu công suất được tính bằng công thức $P_T = \\lim_{T\\to\\infty}\\dfrac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt$.",
      "Tín hiệu tuần hoàn là tín hiệu công suất.",
      "Một tín hiệu vừa có thể là tín hiệu năng lượng vừa có thể là tín hiệu công suất."
    ],
    ans: 1,
    hint: "Tín hiệu ngẫu nhiên dừng cũng là tín hiệu công suất dù không tuần hoàn; còn một tín hiệu không thể đồng thời vừa là tín hiệu năng lượng vừa là tín hiệu công suất.",
    exp: "Định nghĩa công suất trung bình của tín hiệu là $$P_T = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt.$$ <i>(Lưu ý: phát biểu A sai vì tín hiệu công suất không nhất thiết tuần hoàn; phát biểu D sai vì hai tập tín hiệu năng lượng và công suất rời nhau; phát biểu C chỉ đúng khi bổ sung điều kiện tín hiệu tuần hoàn khác 0 và khả tích bình phương trên một chu kỳ.)</i>"
  },
  {
    id: "ch02_009",
    chapter: 2,
    topic: "Tín hiệu năng lượng & công suất",
    source: "LectureNotes Câu 2.7",
    type: "ms",
    q: "Tín hiệu nào dưới đây là tín hiệu công suất?",
    svg: null,
    opts: [
      "$s(t) = 2\\cos^2(2\\pi f_0 t)$",
      "$s(t) = \\mathrm{const}$ (hằng số khác 0)",
      "$s(t) = e^{j2\\pi f_0 t}$",
      "$s(t) = P_T(t)$"
    ],
    ans: [0, 1, 2],
    hint: "Xung chữ nhật $P_T(t)$ chỉ tồn tại hữu hạn thời gian nên có năng lượng hữu hạn.",
    exp: "Cả $2\\cos^2(2\\pi f_0 t)$, hằng số khác $0$, và $e^{j2\\pi f_0 t}$ đều có công suất trung bình hữu hạn dương ($0 < P < \\infty$, năng lượng vô hạn) nên là <b>tín hiệu công suất</b>. Xung chữ nhật $P_T(t)$ có năng lượng hữu hạn $E = T < \\infty$ nên là tín hiệu năng lượng."
  },
  {
    id: "ch02_013",
    chapter: 2,
    topic: "Tốc độ bit & Thời gian bit",
    source: "LectureNotes Câu 2.8",
    type: "ms",
    q: "Một hệ thống truyền thông số đang truyền một chuỗi dữ liệu nhị phân với tốc độ bit $R_b = 8\\,\\text{Mbps}$. Tính khoảng thời gian tồn tại $T_b$ của mỗi bit trong quá trình truyền.",
    svg: null,
    opts: [
      "0.125 [µs]",
      "0.125 [s]",
      "125 [ns]",
      "125 [ps]"
    ],
    ans: [0, 2],
    hint: "Áp dụng $T_b = 1 / R_b$ và kiểm tra quy đổi sang cả $\\mu\\text{s}$ lẫn $\\text{ns}$.",
    exp: "$$T_b = \\frac{1}{R_b} = \\frac{1}{8\\times 10^6}\\,\\text{s} = 0.125\\,\\mu\\text{s} = 125\\,\\text{ns}$$<br>Cả hai phương án A ($0.125\\,[\\mu\\text{s}]$) và C ($125\\,[\\text{ns}]$) đều bằng nhau và đều chính xác!"
  },
  {
    id: "ch02_007",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.9",
    type: "ms",
    q: "Một tín hiệu tương tự có tần số cao nhất là $f_{\\max} = 16\\,[\\text{kHz}]$. Nếu tần số lấy mẫu là $f_s = 16\\,\\text{kHz}$ thì điều gì sẽ xảy ra?",
    svg: null,
    opts: [
      "Tín hiệu đầu ra khôi phục được hoàn toàn.",
      "Đầu ra không thu được gì cả.",
      "Không thể khôi phục được tín hiệu gốc.",
      "Xảy ra hiện tượng chồng phổ."
    ],
    ans: [2, 3],
    hint: "So sánh $f_s = 16\\,\\text{kHz}$ với điều kiện Nyquist $2f_{\\max} = 32\\,\\text{kHz}$.",
    exp: "Vì $f_s = 16\\,\\text{kHz} < 2f_{\\max} = 32\\,\\text{kHz}$ (lấy mẫu thiếu / undersampling), phổ lặp bị chồng lên nhau (<b>chồng phổ / aliasing</b>) dẫn đến <b>không thể khôi phục được tín hiệu gốc</b>."
  },
  {
    id: "ch02_010",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "LectureNotes Câu 2.10",
    type: "ms",
    q: "Xác định và tính năng lượng/công suất của tín hiệu sau: $x(t) = Ae^{-at}$, $A > 0$, $a > 0$, $t > 0$.",
    svg: null,
    opts: [
      "$\\dfrac{A^2}{a}$",
      "$\\dfrac{A^2}{2a}$",
      "Là tín hiệu năng lượng",
      "Là tín hiệu công suất"
    ],
    ans: [1, 2],
    hint: "Tính tích phân năng lượng $\\int_0^{\\infty} A^2 e^{-2at}\\,dt$.",
    exp: "$$E = \\int_0^{\\infty} |A e^{-at}|^2\\,dt = A^2 \\int_0^{\\infty} e^{-2at}\\,dt = A^2 \\left[\\frac{e^{-2at}}{-2a}\\right]_0^{\\infty} = \\frac{A^2}{2a} < \\infty$$<br>Vì $0 < E < \\infty$ nên $x(t)$ là <b>tín hiệu năng lượng</b> (chọn B và C)."
  },
  {
    id: "ch02_014",
    chapter: 2,
    topic: "Biến đổi Fourier xung chữ nhật",
    source: "LectureNotes Câu 2.11",
    type: "mc",
    q: "Cho tín hiệu $$x(t) = \\mathrm{rect}(t) = \\begin{cases} 1, & -\\dfrac{1}{2} \\le t \\le \\dfrac{1}{2}, \\\\ 0, & \\text{ngược lại.} \\end{cases}$$ Phổ biên độ $|X(f)|$ của tín hiệu $x(t)$ là:",
    svg: null,
    opts: [
      "$|X(f)| = \\dfrac{\\sin(\\pi f)}{\\pi f}$.",
      "$$|X(f)| = \\begin{cases} \\dfrac{\\sin(\\pi f)}{\\pi f}, & f \\ne 0, \\\\ 1, & f = 0. \\end{cases}$$",
      "$$|X(f)| = \\begin{cases} \\left|\\dfrac{\\sin(\\pi f)}{\\pi f}\\right|, & f \\ne 0, \\\\ 1, & f = 0. \\end{cases}$$",
      "$|X(f)| = 1$."
    ],
    ans: 2,
    hint: "Phổ biên độ $|X(f)|$ luôn không âm với mọi tần số $f$!",
    exp: "Biến đổi Fourier của $\\mathrm{rect}(t)$ là $X(f) = \\mathrm{sinc}(f) = \\dfrac{\\sin(\\pi f)}{\\pi f}$ (bằng $1$ khi $f = 0$). Khi lấy phổ <b>biên độ</b> $|X(f)|$ phải lấy giá trị tuyệt đối như phương án C."
  },
  {
    id: "ch02_012",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "LectureNotes Câu 2.12",
    type: "ms",
    q: "Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu năng lượng?",
    svg: null,
    opts: [
      "$x_1(t) = \\sin(2\\pi t)$",
      "$x_2(t) = \\sin(2\\pi t)e^{-|t|}$",
      "$x_3(t) = e^{-t^2}$",
      "$x_4(t) = te^{-|t|}$"
    ],
    ans: [1, 2, 3],
    hint: "Các hàm tắt nhanh theo hàm mũ $e^{-|t|}$ hoặc $e^{-t^2}$ đều khả tích bình phương trên $\\mathbb{R}$.",
    exp: "$x_1(t) = \\sin(2\\pi t)$ là tín hiệu công suất ($P = 1/2$, $E = \\infty$). Ba tín hiệu $x_2, x_3, x_4$ đều tắt nhanh khi $|t| \\to \\infty$ nên có năng lượng hữu hạn dương."
  },
  {
    id: "ch02_016",
    chapter: 2,
    topic: "Tín hiệu ngẫu nhiên",
    source: "LectureNotes Câu 2.13",
    type: "mc",
    q: "Cho tín hiệu rời rạc ngẫu nhiên $x[n]$ được xác định bởi $$x[n] = \\begin{cases} x[n - 1] + 1, & \\forall n \\ge 1, \\\\ 0, & \\forall n < 0, \\end{cases}$$ trong đó $x[0] \\sim \\mathcal{N}(0, 1)$. Kỳ vọng của tín hiệu $x[n]$ là",
    svg: null,
    opts: [
      "$E\\{x[n]\\} = n,\\; \\forall n \\ge 1$.",
      "$E\\{x[n]\\} = 0,\\; \\forall n \\ge 1$.",
      "$E\\{x[n]\\} = n - 1,\\; \\forall n \\ge 1$.",
      "$E\\{x[n]\\} = 1,\\; \\forall n \\ge 1$."
    ],
    ans: 0,
    hint: "Khai triển đệ quy $x[n] = x[0] + n$ rồi lấy kỳ vọng tuyến tính.",
    exp: "Bằng quy nạp ta có $x[n] = x[0] + n$ với mọi $n \\ge 1$. Vì $E\\{x[0]\\} = 0$ nên $E\\{x[n]\\} = E\\{x[0]\\} + n = n$."
  },
  {
    id: "ch02_011",
    chapter: 2,
    topic: "Năng lượng khi co giãn thời gian",
    source: "LectureNotes Câu 2.14",
    type: "mc",
    q: "Cho tín hiệu năng lượng $x(t)$ có năng lượng là $E$. Năng lượng của tín hiệu $y(t) = x(2t - 3)$ là",
    svg: null,
    opts: [
      "$E$",
      "$\\dfrac{E}{2}$",
      "$\\dfrac{E}{4}$",
      "$2E$"
    ],
    ans: 1,
    hint: "Đổi biến $u = 2t - 3 \\Rightarrow dt = du / 2$. Phép dịch thời gian không đổi năng lượng.",
    exp: "$$E_y = \\int_{-\\infty}^{\\infty} |x(2t-3)|^2\\,dt = \\frac{1}{2}\\int_{-\\infty}^{\\infty}|x(u)|^2\\,du = \\frac{E}{2}$$<br><i>(Lưu ý: giáo trình gốc quên in nhãn “D.” trước phương án $2E$.)</i>"
  },
  {
    id: "ch02_019",
    chapter: 2,
    topic: "Tổ hợp tín hiệu năng lượng",
    source: "LectureNotes Câu 2.15",
    type: "ms",
    q: "Cho hai tín hiệu năng lượng $x(t)$ và $y(t)$ thỏa mãn $x(t), y(t) > 0$, $\\forall t \\in \\mathbb{R}$. Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu năng lượng?",
    svg: null,
    opts: [
      "$x(t) + y(t)$",
      "$2x(t) + 3y(t)e^{-2|t|}$",
      "$x(t)\\sin(2\\pi t)$",
      "$3x(t) + 1$"
    ],
    ans: [0, 1, 2],
    hint: "Tín hiệu nào chứa hằng số khác $0$ trên toàn trục $(-\\infty, \\infty)$ sẽ có năng lượng vô hạn.",
    exp: "Cả A, B, C đều có năng lượng hữu hạn (theo bất đẳng thức $(a+b)^2 \\le 2a^2 + 2b^2$, $e^{-2|t|} \\le 1$ và $|\\sin(2\\pi t)| \\le 1$). Riêng D có hằng số $+1$ và $x(t) > 0$ nên năng lượng $$\\int_{-\\infty}^{\\infty} (3x(t)+1)^2\\,dt = \\infty.$$"
  },
  {
    id: "ch02_017",
    chapter: 2,
    topic: "Tính chất tín hiệu năng lượng/công suất",
    source: "LectureNotes Câu 2.16",
    type: "ms",
    q: "Trong các phát biểu sau đây, những phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "Tín hiệu tuần hoàn là tín hiệu công suất.",
      "Tín hiệu tuần hoàn là tín hiệu năng lượng.",
      "Nếu $x(t)$ là một tín hiệu công suất thì $x(2t)$ cũng là một tín hiệu công suất.",
      "Tồn tại tín hiệu năng lượng $x(t)$ thỏa mãn $\\lim_{t\\to+\\infty} x(t) = L > 0$."
    ],
    ans: [0, 2],
    hint: "Đổi biến $u = 2t$ chỉ co trục thời gian, không làm thay đổi công suất trung bình.",
    exp: "Với tín hiệu tuần hoàn (khác $0$ và khả tích bình phương trên một chu kỳ), ta có $0 < P < \\infty$ nên là tín hiệu công suất (A). Phép co thời gian $x(2t)$ giữ nguyên công suất trung bình $P_y = P_x$ (C). Phát biểu D sai vì nếu $\\lim_{t\\to+\\infty} x(t) = L > 0$ thì tích phân năng lượng phân kỳ."
  },
  {
    id: "ch02_006",
    chapter: 2,
    topic: "Định lý lấy mẫu Nyquist",
    source: "LectureNotes Câu 2.17",
    type: "mc",
    q: "Cho tín hiệu $$x(t) = 3\\cos(2\\pi t) + 4\\sin(3\\pi t) - \\cos\\!\\left(4\\pi t + \\frac{\\pi}{6}\\right).$$ Tần số lấy mẫu tối thiểu cần thiết theo định lý Nyquist là bao nhiêu?",
    svg: null,
    opts: [
      "1",
      "1.5",
      "4",
      "2"
    ],
    ans: 2,
    hint: "Nhớ $\\omega = 2\\pi f$, nên $4\\pi t$ ứng với tần số $f = 2\\,\\text{Hz}$.",
    exp: "Phân tích tần số các thành phần (đơn vị Hz):<br>• $3\\cos(2\\pi t) \\Rightarrow f_1 = 1\\,\\text{Hz}$<br>• $4\\sin(3\\pi t) \\Rightarrow f_2 = 1.5\\,\\text{Hz}$<br>• $\\cos(4\\pi t + \\pi/6) \\Rightarrow f_3 = 2\\,\\text{Hz}$<br>Do đó $f_{\\max} = 2\\,\\text{Hz}$, suy ra $f_s \\ge 2f_{\\max} = 4\\,\\text{Hz}$."
  },
  {
    id: "ch02_018",
    chapter: 2,
    topic: "Tín hiệu tuần hoàn",
    source: "LectureNotes Câu 2.18",
    type: "ms",
    q: "Trong các tín hiệu sau đây, những tín hiệu nào là tín hiệu tuần hoàn?",
    svg: null,
    opts: [
      "$x(t) = 2\\cos(2t) + 3\\sin(2t),\\; \\forall t \\in \\mathbb{R}$.",
      "$x[n] = 2\\cos(2n) - \\sin(2n),\\; \\forall n \\in \\mathbb{Z}$.",
      "$x(t) = \\cos^2(2\\pi t),\\; \\forall t \\in \\mathbb{R}$.",
      "$x[n] = \\cos^3\\!\\left(\\dfrac{n\\pi}{2} + \\dfrac{\\pi}{3}\\right),\\; \\forall n \\in \\mathbb{Z}$."
    ],
    ans: [0, 2, 3],
    hint: "Tín hiệu rời rạc $\\cos(\\omega_0 n)$ chỉ tuần hoàn khi $\\omega_0 / (2\\pi)$ là số hữu tỷ!",
    exp: "Phương án B <b>không</b> tuần hoàn vì với $x[n] = 2\\cos(2n) - \\sin(2n)$, tỷ số $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{1}{\\pi}$ là số vô tỷ.<br>• A tuần hoàn với chu kỳ $T_0 = \\pi$.<br>• C tuần hoàn với chu kỳ $T_0 = 1/2$ (do $\\cos^2(2\\pi t) = \\frac{1 + \\cos(4\\pi t)}{2}$).<br>• D tuần hoàn với chu kỳ cơ bản $N = 4$ (tần số góc $\\pi/2$ là bội hữu tỷ của $2\\pi$)."
  },
  {
    id: "ch02_020",
    chapter: 2,
    topic: "Tính chất tín hiệu sau lấy mẫu",
    source: "LectureNotes Câu 2.19",
    type: "mc",
    q: "Giả sử ta muốn lưu trữ một tín hiệu liên tục $x(t)$ trên máy tính. Ta thực hiện quá trình lấy mẫu với chu kỳ lấy mẫu $T_s > 0$, thu được dãy $$x[n] = x(nT_s), \\quad n \\in \\mathbb{Z}.$$ Trong các phát biểu dưới đây, những phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "Nếu $x(t)$ là một tín hiệu tuần hoàn thì $x[n]$ cũng là một tín hiệu tuần hoàn.",
      "Nếu tần số lớn nhất trong phổ của $x(t)$ là $f_{\\max}$ thì tần số lấy mẫu nhỏ nhất để tránh hiện tượng nhiễu lấy mẫu (aliasing) là $2f_{\\max}$.",
      "Nếu $x(t)$ là một tín hiệu năng lượng thì $x[n]$ cũng là một tín hiệu năng lượng.",
      "Nếu $x[n]$ là một tín hiệu tuần hoàn thì $x(t)$ cũng là một tín hiệu tuần hoàn."
    ],
    ans: 1,
    hint: "Kiểm tra điều kiện hữu tỷ $T_0 / T_s \\in \\mathbb{Q}$ cho tính tuần hoàn sau lấy mẫu và xét phản ví dụ xung hẹp tại các điểm nguyên.",
    exp: "Chỉ có phát biểu B là chính xác (định lý lấy mẫu Nyquist–Shannon).<br>• A sai nếu tỷ số $T_0 / T_s$ vô tỷ (ví dụ $x(t) = \\cos(t)$ lấy mẫu với $T_s = 1$).<br>• C sai vì một tín hiệu năng lượng có thể chứa các xung nhọn rất hẹp có biên độ $1$ tại mọi $t = n \\in \\mathbb{Z}$, khiến $x[n] = 1$ có năng lượng vô hạn.<br>• D sai vì có thể xảy ra lấy mẫu trùng pha/chồng phổ (ví dụ $x(t) = e^{-t^2}\\sin(\\pi t)$ không tuần hoàn nhưng $x[n] = 0$ với $T_s = 1$)."
  },
  {
    id: "ch02_021",
    chapter: 2,
    topic: "Chuỗi ngẫu nhiên trung bình trượt",
    source: "LectureNotes Câu 2.20",
    type: "mc",
    q: "Cho tín hiệu rời rạc ngẫu nhiên $x[n]$ được xác định bởi $$x[n] = \\begin{cases} \\dfrac{x[n - 1] + x[n - 2]}{2}, & \\forall n \\ge 2, \\\\ 0, & \\forall n < 0, \\end{cases}$$ trong đó $x[0], x[1]$ là hai biến ngẫu nhiên độc lập, có phân phối chuẩn tắc $(x[0], x[1]) \\sim \\mathcal{N}(0, 1)$. Trong các phát biểu sau đây, những phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "Với mọi $n \\ge 0$, ta có $E\\{x[n]\\} = 0$.",
      "Với mọi $n \\ge 0$, ta có $x[n] \\sim \\mathcal{N}(0; 1)$.",
      "Với mọi $n \\ge 0$, ta có $V\\{x[n]\\} = 1$.",
      "Với mọi $n \\ge 2$, ta có $x[n]$ độc lập với $x[n - 1]$."
    ],
    ans: 0,
    hint: "Tính thử $E\\{x[2]\\}$, $V\\{x[2]\\}$ và $\\mathrm{Cov}(x[2], x[1])$ khi $x[2] = (x[0] + x[1])/2$.",
    exp: "Theo tính tuyến tính của kỳ vọng và quy nạp, $E\\{x[n]\\} = 0$ với mọi $n \\ge 0$ (chỉ duy nhất A đúng).<br>Ngược lại, với $n = 2$: $V\\{x[2]\\} = \\frac{1}{4}(1 + 1) = 0.5 \\ne 1$ (nên B và C sai) và $\\mathrm{Cov}(x[2], x[1]) = 0.5 \\ne 0$ nên $x[2]$ không độc lập với $x[1]$ (D sai)."
  },
  {
    id: "ch02_003",
    chapter: 2,
    topic: "Phép biến đổi tín hiệu",
    source: "LectureNotes Bài tập 2.3 (mở rộng)",
    type: "mc",
    q: "Cho xung chữ nhật $x(t) = \\mathrm{rect}(t/2)$ bằng $1$ trên đoạn $[-1, 1]$ và bằng $0$ ở ngoài khoảng đó như hình vẽ. Tín hiệu $y(t) = x(2t)$ khác $0$ trên khoảng nào?",
    svg: {
      kind: "transform",
      title: "x(t)",
      xMin: -2.5, xMax: 2.5, yMin: -0.5, yMax: 1.8,
      series: [
        { label: "x(t)", color: "primary", points: [[-2.5, 0], [-1, 0], [-1, 1], [1, 1], [1, 0], [2.5, 0]] }
      ],
      caption: "Tín hiệu gốc x(t) trên [-1, 1]"
    },
    opts: [
      "$[-2,\\; 2]$",
      "$[-0.5,\\; 0.5]$",
      "$[0,\\; 2]$",
      "$[-1,\\; 0]$"
    ],
    ans: 1,
    hint: "Với hệ số $k = 2 > 1$, tín hiệu bị nén theo trục thời gian đi 2 lần.",
    exp: "Giải bất phương trình $-1 \\le 2t \\le 1 \\iff -0.5 \\le t \\le 0.5$. Hệ số $k = 2 > 1$ nén tín hiệu theo trục thời gian 2 lần."
  },
  {
    id: "ch02_004",
    chapter: 2,
    topic: "Phép biến đổi tín hiệu",
    source: "LectureNotes Bài tập 2.3 (c)",
    type: "mc",
    q: "Cho xung chữ nhật $x(t)$ bằng $1$ trên đoạn $[-1, 1]$ và bằng $0$ ở ngoài khoảng đó như hình vẽ. Tín hiệu $z(t) = x(-t + 1)$ khác $0$ trên khoảng nào?",
    svg: {
      kind: "transform",
      title: "x(t)",
      xMin: -2.5, xMax: 3.5, yMin: -0.5, yMax: 1.8,
      series: [
        { label: "x(t)", color: "primary", points: [[-2.5, 0], [-1, 0], [-1, 1], [1, 1], [1, 0], [3.5, 0]] }
      ],
      caption: "Tín hiệu gốc x(t) trên [-1, 1]"
    },
    opts: [
      "$[-2,\\; 0]$",
      "$[0,\\; 2]$",
      "$[-1,\\; 1]$",
      "$[1,\\; 3]$"
    ],
    ans: 1,
    hint: "Giải bất phương trình $-1 \\le -t + 1 \\le 1$.",
    exp: "Ta có $-1 \\le -t + 1 \\le 1 \\iff -2 \\le -t \\le 0 \\iff 0 \\le t \\le 2$ (tức dịch trái 1 đơn vị thành $[-2, 0]$, rồi lật qua trục tung thành $[0, 2]$)."
  }
];
