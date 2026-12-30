window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

window.STUDY_HUB_IT4172_DATA.oldExams = [
  // =========================================================================
  // 1. ĐỀ GIỮA KÌ 20241 — MOOC DeThi_QuaTrinh_Kip1 (+ unique Kip2 extras)
  // =========================================================================
  {
    id: "it4172_gk241_a81221",
    chapter: 1,
    kind: "calc",
    topic: "Hệ nối tiếp LTI",
    source: "Đề GK 20241 · #a81221",
    type: "mc",
    q: "Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc nối tiếp. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương với hai hệ thống đó?",
    opts: [
      "$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$",
      "$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$",
      "$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$",
      "$h(n) = 4\\delta(n) + 3\\delta(n-1)$"
    ],
    ans: 0,
    hint: "Hai hệ mắc nối tiếp tương đương tích chập $h(n) = h_1(n) * h_2(n)$.",
    exp: "Tích chập hai dãy $\\{1, 2\\} * \\{3, 1\\} = \\{3, 1+6, 2\\} = \\{3, 7, 2\\}$. Vậy đáp án đúng là <b>$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$</b>."
  },
  {
    id: "it4172_gk241_5d6d0f",
    chapter: 4,
    kind: "calc",
    topic: "Bộ lọc thông cao lý tưởng",
    source: "Đề GK 20241 · #5d6d0f",
    type: "mc",
    q: "Bộ lọc thông cao lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{\\text{hp}}(n)$. Hãy tính $h_{\\text{hp}}(0)$?",
    opts: ["$1$", "$\\dfrac{1}{3}$", "$\\dfrac{2}{3}$", "$0$"],
    ans: 2,
    hint: "Ta có $h_{\\text{hp}}(0) = 1 - h_{\\text{lp}}(0) = 1 - \\dfrac{\\omega_c}{\\pi}$.",
    exp: "Với bộ lọc thông cao lý tưởng: $$h_{\\text{hp}}(0) = 1 - \\frac{\\omega_c}{\\pi} = 1 - \\frac{\\pi/3}{\\pi} = \\frac{2}{3}$$ Đáp án đúng là <b>$\\dfrac{2}{3}$</b>."
  },
  {
    id: "it4172_gk241_8e3bc6",
    chapter: 4,
    kind: "calc",
    topic: "Bộ lọc thông dải lý tưởng",
    source: "Đề GK 20241 · #8e3bc6",
    type: "mc",
    q: "Bộ lọc thông dải lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{\\text{bp}}(n)$. Hãy tính $h_{\\text{bp}}(0)$?",
    opts: ["$\\dfrac{1}{2}$", "$\\dfrac{1}{6}$", "$\\dfrac{1}{3}$", "$0$"],
    ans: 1,
    hint: "Dùng công thức $h_{\\text{bp}}(0) = \\dfrac{\\omega_{c2} - \\omega_{c1}}{\\pi}$.",
    exp: "$$h_{\\text{bp}}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi} = \\frac{\\pi/2 - \\pi/3}{\\pi} = \\frac{1}{6}$$ Đáp án đúng là <b>$\\dfrac{1}{6}$</b>."
  },
  {
    id: "it4172_gk241_ad831a",
    chapter: 1,
    kind: "theory",
    topic: "Tính chất dịch của xung đơn vị",
    source: "Đề GK 20241 · #ad831a",
    type: "mc",
    q: "Tín hiệu $y(n) = x(n) * \\delta(n - M)$ là tín hiệu nào dưới đây?",
    opts: [
      "$y(n) = \\delta(n - M)$",
      "$y(n) = x(n - M)$",
      "$y(n) = x(n + M)$",
      "$y(n) = x(M)$"
    ],
    ans: 1,
    hint: "Tích chập với xung đơn vị dịch $\\delta(n - M)$ chỉ làm dịch tín hiệu $x(n)$ đi $M$ mẫu.",
    exp: "Theo tính chất lọc của xung Dirac rời rạc: <b>$y(n) = x(n - M)$</b>."
  },
  {
    id: "it4172_gk241_a229d1",
    chapter: 2,
    kind: "calc",
    topic: "Điều kiện tồn tại DTFT",
    source: "Đề GK 20241 · #a229d1",
    type: "mc",
    q: "Cho tín hiệu $x(n) = (4/3)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?",
    opts: [
      "$X(e^{j\\omega}) = 1/(1 - 4e^{-j\\omega}/3)$",
      "$X(e^{j\\omega}) = 1/(1 - 4e^{j\\omega}/3)$",
      "$X(e^{j\\omega}) = 1/(1 + 4e^{j\\omega}/3)$",
      "$X(e^{j\\omega}) = \\infty$"
    ],
    ans: 3,
    hint: "Kiểm tra điều kiện khả tổng tuyệt đối $\\sum_{n=0}^{\\infty} |a|^n < \\infty$.",
    exp: "Vì $|a| = 4/3 > 1$, chuỗi $\\sum_{n=0}^{\\infty} (4/3)^n e^{-j\\omega n}$ phân kỳ nên DTFT không hội tụ: <b>$X(e^{j\\omega}) = \\infty$</b>."
  },
  {
    id: "it4172_gk241_298e35",
    chapter: 2,
    kind: "calc",
    topic: "DTFT của tín hiệu hàm mũ",
    source: "Đề GK 20241 · #298e35",
    type: "mc",
    q: "Cho tín hiệu $x(n) = (3/4)^n u(n)$. Phổ của tín hiệu sẽ là đáp án nào sau đây?",
    opts: [
      "$X(e^{j\\omega}) = 1/(1 - 3e^{-j\\omega}/4)$",
      "$X(e^{j\\omega}) = 1/(1 - 3e^{j\\omega}/4)$",
      "$X(e^{j\\omega}) = 1/(1 + 3e^{j\\omega}/4)$",
      "Không tồn tại"
    ],
    ans: 0,
    hint: "Với $|a| < 1$, tổng cấp số nhân cho $X(e^{j\\omega}) = \\dfrac{1}{1 - a e^{-j\\omega}}$.",
    exp: "Vì $|3/4| < 1$, chuỗi DTFT hội tụ về <b>$X(e^{j\\omega}) = 1/(1 - 3e^{-j\\omega}/4)$</b>."
  },
  {
    id: "it4172_gk241_7e79ae",
    chapter: 1,
    kind: "calc",
    topic: "Năng lượng tín hiệu mũ phức",
    source: "Đề GK 20241 · #7e79ae",
    type: "mc",
    q: "Năng lượng của tín hiệu $x(n) = A e^{j\\omega_0 n}$ sẽ là:",
    opts: ["$A^2$", "$\\infty$", "$0$", "$A$"],
    ans: 1,
    hint: "Tính $E = \\sum_{n=-\\infty}^{\\infty} |A e^{j\\omega_0 n}|^2$.",
    exp: "Do $|x(n)|^2 = |A|^2$ với mọi $n \\in \\mathbb{Z}$ (với $A \\ne 0$), tổng vô hạn phân kỳ: <b>$\\infty$</b> (đây là tín hiệu công suất, không phải tín hiệu năng lượng)."
  },
  {
    id: "it4172_gk241_9bd76b",
    chapter: 1,
    kind: "calc",
    topic: "Pha của tín hiệu mũ phức",
    source: "Đề GK 20241 · #9bd76b",
    type: "mc",
    q: "Xác định pha của tín hiệu rời rạc sau $x(n) = a^n$ với $a = r e^{j\\Phi}$, $r$ là một số thực dương.",
    opts: ["$\\tan^{-1}(n\\Phi)$", "$n\\Phi$", "$\\Phi$", "$\\tan(n\\Phi)$"],
    ans: 1,
    hint: "Viết $a^n = r^n e^{jn\\Phi}$ rồi đọc phần mũ ảo.",
    exp: "Ta có $x(n) = (re^{j\\Phi})^n = r^n e^{jn\\Phi}$. Vì $r > 0$ nên $r^n > 0$, pha của tín hiệu là <b>$n\\Phi$</b>."
  },
  {
    id: "it4172_gk241_b5af5b",
    chapter: 1,
    kind: "theory",
    topic: "Tính chất hệ thống rời rạc",
    source: "Đề GK 20241 · #b5af5b",
    type: "mc",
    q: "Hệ thống mô tả bởi quan hệ đầu vào ra $y(n) = x(n^3)$ là hệ thống gì?",
    opts: [
      "Không tuyến tính và không bất biến",
      "Không tuyến tính và bất biến",
      "Tuyến tính và Bất biến",
      "Tuyến tính và không bất biến"
    ],
    ans: 3,
    hint: "Kiểm tra nguyên lý xếp chồng và so sánh $T[x(n-k)]$ với $y(n-k)$.",
    exp: "Hệ thỏa mãn $T[\\alpha x_1 + \\beta x_2](n) = \\alpha x_1(n^3) + \\beta x_2(n^3)$ nên tuyến tính; nhưng $x(n^3 - k) \\ne x((n-k)^3)$ nên không bất biến. Đáp án đúng là <b>Tuyến tính và không bất biến</b>."
  },
  {
    id: "it4172_gk241_0f25d9",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại III",
    source: "Đề GK 20241 · #0f25d9",
    type: "mc",
    q: "Cho bộ lọc FIR loại III có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?",
    opts: ["$3$", "$1$", "$2$", "$0$"],
    ans: 3,
    hint: "Thay $e^{-j\\pi} = -1$ vào $H(e^{j\\omega}) = \\sum h(n)e^{-j\\omega n}$.",
    exp: "$$H(e^{j\\pi}) = -2(1) - (-1) + (-1) + 2(1) = 0$$ (mọi bộ lọc FIR loại III đều có điểm không ép tại $\\omega = 0$ và $\\omega = \\pi$). Đáp án đúng là <b>$0$</b>."
  },
  {
    id: "it4172_gk241_adcbfa",
    chapter: 1,
    kind: "theory",
    topic: "Tính bất biến theo thời gian",
    source: "Đề GK 20241 · #adcbfa",
    type: "mc",
    q: "Đối với một hệ thống TTBB, nếu ta có $y(n)$ là đáp ứng đối với tín hiệu vào $x(n)$ còn $y(n - n_0)$ là đáp ứng với tín hiệu vào $x(n - n_0)$ với mọi $n_0$ nguyên dương, thì hệ thống đó được gọi là:",
    opts: [
      "Hệ thống bất biến",
      "Hệ thống ổn định",
      "Hệ thống nhân quả",
      "Hệ thống tuyến tính"
    ],
    ans: 0,
    hint: "Định nghĩa cơ bản của hệ bất biến theo thời gian (Time-Invariant).",
    exp: "Dịch đầu vào $n_0$ mẫu làm đầu ra dịch đúng $n_0$ mẫu là định nghĩa của <b>Hệ thống bất biến</b>."
  },
  {
    id: "it4172_gk241_0ba44e",
    chapter: 1,
    kind: "calc",
    topic: "Tích chập tuyến tính",
    source: "Đề GK 20241 · #0ba44e",
    type: "mc",
    q: "Cho hệ thống TTBB có đáp ứng xung $h(n) = 3\\delta(n) + 2\\delta(n-1)$. Với tín hiệu vào $x(n) = \\mathrm{rect}_3(n)$, hãy tính đáp ứng $y(n)$ của hệ thống.",
    opts: [
      "$y(n) = 5\\delta(n) + 3\\delta(n-1) + 5\\delta(n-2)$",
      "$y(n) = 5\\delta(n) + 3\\delta(n-1) + 3\\delta(n-2) + 5\\delta(n-3)$",
      "$y(n) = 3\\delta(n) + 5\\delta(n-1) + 3\\delta(n-2)$",
      "$y(n) = 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$"
    ],
    ans: 3,
    hint: "Tính tích chập $\\{1, 1, 1\\} * \\{3, 2\\}$ có chiều dài $3 + 2 - 1 = 4$.",
    exp: "Tích chập $\\{1, 1, 1\\} * \\{3, 2\\} = \\{3, 5, 5, 2\\}$. Vậy đáp án đúng là <b>$y(n) = 3\\delta(n) + 5\\delta(n-1) + 5\\delta(n-2) + 2\\delta(n-3)$</b>."
  },
  {
    id: "it4172_gk241_eaccb8",
    chapter: 1,
    kind: "calc",
    topic: "Tích chập tuyến tính có trễ",
    source: "Đề GK 20241 · #eaccb8",
    type: "mc",
    q: "Cho hệ thống TTBB có đáp ứng xung $h(n) = \\delta(n-1) + 3\\delta(n-2)$. Với tín hiệu vào $x(n) = \\delta(n) + 2\\delta(n-1) + \\delta(n-2)$, hãy tính đáp ứng $y(n)$ của hệ thống.",
    opts: [
      "$y(n) = \\delta(n) + 5\\delta(n-1) + 7\\delta(n-2) + 3\\delta(n-3)$",
      "$y(n) = \\delta(n-1) + 3\\delta(n-2) + 4\\delta(n-3)$",
      "$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$",
      "$y(n) = \\delta(n) + 3\\delta(n-1) + 4\\delta(n-2)$"
    ],
    ans: 2,
    hint: "Chỉ số bắt đầu của $y(n)$ là $n_{h1} + n_{x1} = 1 + 0 = 1$, chỉ số kết thúc là $2 + 2 = 4$.",
    exp: "Nhân đa thức $(z^{-1} + 3z^{-2})(1 + 2z^{-1} + z^{-2}) = z^{-1} + 5z^{-2} + 7z^{-3} + 3z^{-4}$. Đáp án đúng là <b>$y(n) = \\delta(n-1) + 5\\delta(n-2) + 7\\delta(n-3) + 3\\delta(n-4)$</b>."
  },
  {
    id: "it4172_gk241_ea11ce",
    chapter: 1,
    kind: "theory",
    topic: "Tính tuyến tính của hệ thống",
    source: "Đề GK 20241 · #ea11ce",
    type: "mc",
    q: "Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>Hệ thống thứ nhất: $y(n) = x^2(n)$<br>Hệ thống thứ hai: $y(n) = x(n^2)$<br>Phát biểu nào sau đây về hai hệ thống là đúng?",
    opts: [
      "Cả hai hệ thống là phi tuyến",
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống là tuyến tính",
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến"
    ],
    ans: 1,
    hint: "Biến đổi biên độ phi tuyến ($x^2$) phá vỡ nguyên lý xếp chồng; biến đổi trục chỉ số ($n^2$) vẫn giữ tính tuyến tính.",
    exp: "Hệ $y(n)=x^2(n)$ không thỏa mãn tính thuần nhất; hệ $y(n)=x(n^2)$ vẫn thỏa mãn xếp chồng. Đáp án đúng là <b>Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính</b>."
  },
  {
    id: "it4172_gk241_60f4be",
    chapter: 2,
    kind: "theory",
    topic: "Cặp biến đổi DTFT cơ bản",
    source: "Đề GK 20241 · #60f4be",
    type: "mc",
    q: "Tín hiệu rời rạc $x(n) = a^n u(n)$ sẽ có biến đổi Fourier nào sau đây?",
    opts: [
      "$X(e^{j\\omega}) = 1/(1 - a e^{-j\\omega})$ với $|a| < 1$",
      "$X(e^{j\\omega}) = 1/(1 + a e^{-j\\omega})$ với $|a| < 1$",
      "$X(e^{j\\omega}) = 1/(1 - a e^{-j\\omega})$ với $|a| > 1$",
      "$X(e^{j\\omega}) = 1/(1 + a e^{-j\\omega})$ với $|a| > 1$"
    ],
    ans: 0,
    hint: "Công thức tổng cấp số nhân $\\sum_{n=0}^{\\infty} (ae^{-j\\omega})^n$ chỉ hội tụ khi $|a| < 1$.",
    exp: "Đáp án chính xác: <b>$X(e^{j\\omega}) = 1/(1 - a e^{-j\\omega})$ với $|a| < 1$</b>. Áp dụng định nghĩa biến đổi Fourier rời rạc theo thời gian (DTFT) cho tín hiệu nhân quả $x(n) = a^n u(n)$, ta khai triển tổng cấp số nhân vô hạn: $$X(e^{j\\omega}) = \\sum_{n=0}^{\\infty} a^n e^{-j\\omega n} = \\sum_{n=0}^{\\infty} (a e^{-j\\omega})^n = \\frac{1}{1 - a e^{-j\\omega}}$$ Vì $|a e^{-j\\omega}| = |a|$, chuỗi chỉ hội tụ khi và chỉ khi $|a| < 1$. Các phương án có dấu cộng ở mẫu số hoặc điều kiện $|a| > 1$ đều sai."
  },
  {
    id: "it4172_gk241_aed4df",
    chapter: 1,
    kind: "calc",
    topic: "Dịch thời gian tín hiệu rời rạc",
    source: "Đề GK 20241 · #aed4df",
    type: "mc",
    q: "Cho tín hiệu $x(n)$ và $y(n)$ như hai đồ thị dưới đây. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$.",
    visual: {
      kind: "raw_svg",
      caption: "Đồ thị x(n) và y(n) gốc (Đề GK 20241 · #aed4df)",
      svg: "<svg viewBox=\"0 0 540 160\" width=\"100%\" style=\"max-width:540px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><g><text x=\"135\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"20\" y1=\"130\" x2=\"250\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"135\" y1=\"28\" x2=\"135\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-dasharray=\"3,3\"/><text x=\"109\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-1</text><text x=\"135\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"161\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">1</text><text x=\"187\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">2</text><text x=\"213\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">3</text><line x1=\"109\" y1=\"130\" x2=\"109\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"109\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"109\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"135\" y1=\"130\" x2=\"135\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"135\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"135\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"161\" y1=\"130\" x2=\"161\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"161\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"161\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"187\" y1=\"130\" x2=\"187\" y2=\"74\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"187\" cy=\"74\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"187\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">2</text><line x1=\"213\" y1=\"130\" x2=\"213\" y2=\"46\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"213\" cy=\"46\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"213\" y=\"40\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">3</text></g><g transform=\"translate(270,0)\"><text x=\"135\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text><line x1=\"20\" y1=\"130\" x2=\"250\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"135\" y1=\"28\" x2=\"135\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-dasharray=\"3,3\"/><text x=\"83\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-2</text><text x=\"109\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-1</text><text x=\"135\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"161\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">1</text><text x=\"187\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">2</text><line x1=\"83\" y1=\"130\" x2=\"83\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"83\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"83\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"109\" y1=\"130\" x2=\"109\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"109\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"109\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"135\" y1=\"130\" x2=\"135\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"135\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"135\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"161\" y1=\"130\" x2=\"161\" y2=\"74\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"161\" cy=\"74\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"161\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">2</text><line x1=\"187\" y1=\"130\" x2=\"187\" y2=\"46\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"187\" cy=\"46\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"187\" y=\"40\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">3</text></g></svg>"
    },
    opts: ["$y(n) = x(1 - n)$", "$y(n) = x(n + 1)$", "$x(n) = y(n - 1)$", "$y(n) = x(n - 1)$"],
    ans: 1,
    hint: "So sánh vị trí mẫu có biên độ $3$: ở $x(n)$ nằm tại $n = 3$, ở $y(n)$ nằm tại $n = 2$ (dịch trái 1 mẫu).",
    exp: "Tín hiệu $y(n)$ dịch sang trái 1 mẫu so với $x(n)$ (kiểm tra $y(2) = x(3) = 3$, $y(-2) = x(-1) = 1$). Đáp án đúng là <b>$y(n) = x(n + 1)$</b>."
  },
  {
    id: "it4172_gk241_dc45c6",
    chapter: 1,
    kind: "calc",
    topic: "Chu kỳ tín hiệu sau lấy mẫu",
    source: "Đề GK 20241 · #dc45c6",
    type: "mc",
    q: "Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\,\\text{Hz}$ cho ra tín hiệu rời rạc $x(n)$. $x(n)$ tuần hoàn với chu kỳ:",
    opts: ["8 mẫu", "4 mẫu", "6 mẫu", "2 mẫu"],
    ans: 2,
    hint: "Thay $t = n / 360$ vào $x_a(t)$ để tìm $\\omega_0$.",
    exp: "Ta có $x(n) = 2\\sin\\left(\\dfrac{120\\pi n}{360}\\right) = 2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$. Chu kỳ cơ bản là $N_0 = \\dfrac{2\\pi}{\\pi/3} =$ <b>6 mẫu</b>."
  },
  {
    id: "it4172_gk241_5e08ae",
    chapter: 1,
    kind: "theory",
    topic: "Tính nhân quả của hệ thống",
    source: "Đề GK 20241 · #5e08ae",
    type: "mc",
    q: "Cho hai hệ thống TTBB có quan hệ vào-ra như sau:<br>Hệ thống thứ nhất: $y(n) = x(n) + 3x(n - 2)$<br>Hệ thống thứ hai: $y(n) = 2x(n + 1) + x(n + 3)$<br>Đâu là nhận xét đúng về nhân quả của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai phản nhân quả",
      "Cả hai hệ thống đều không nhân quả",
      "Hệ thống thứ nhất không nhân quả, hệ thống thứ hai phản nhân quả",
      "Cả hai hệ thống đều nhân quả"
    ],
    ans: 0,
    hint: "Hệ nhân quả chỉ phụ thuộc $x(k)$ với $k \\le n$; hệ phản nhân quả chỉ phụ thuộc $x(k)$ với $k > n$ (hoặc $k \\ge n$).",
    exp: "Hệ 1 có $h_1(n) = \\delta(n) + 3\\delta(n-2)$ (bằng 0 với $n<0$) nên nhân quả; hệ 2 có $h_2(n) = 2\\delta(n+1) + \\delta(n+3)$ (chỉ khác 0 với $n<0$) nên phản nhân quả. Đáp án đúng là <b>Hệ thống thứ nhất là nhân quả, hệ thống thứ hai phản nhân quả</b>."
  },
  {
    id: "it4172_gk241_2ef990",
    chapter: 1,
    kind: "calc",
    topic: "Phương trình tín hiệu sau lấy mẫu",
    source: "Đề GK 20241 · #2ef990",
    type: "mc",
    q: "Cho tín hiệu analog có phương trình sau: $x_a(t) = 2\\sin(120\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 360\\,\\text{Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:",
    opts: [
      "$2\\sin(3\\pi n)$",
      "$6\\sin(3\\pi n)$",
      "$6\\sin\\left(\\dfrac{\\pi n}{3}\\right)$",
      "$2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$"
    ],
    ans: 3,
    hint: "Thay $t = n / F_s = n / 360$ vào $x_a(t)$.",
    exp: "$$x(n) = 2\\sin\\left(120\\pi \\cdot \\frac{n}{360}\\right) = 2\\sin\\left(\\frac{\\pi n}{3}\\right)$$ Đáp án đúng là <b>$2\\sin\\left(\\dfrac{\\pi n}{3}\\right)$</b>."
  },
  {
    id: "it4172_gk241_b012bc",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại III",
    source: "Đề GK 20241 · #b012bc",
    type: "mc",
    q: "Cho bộ lọc FIR loại III có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-3) + 2\\delta(n-4)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?",
    opts: ["$3$", "$1$", "$2$", "$0$"],
    ans: 3,
    hint: "Tại $\\omega = 0$, $H(e^{j0}) = \\sum h(n)$.",
    exp: "$$H(e^{j0}) = -2 - 1 + 1 + 2 = 0$$ Đáp án đúng là <b>$0$</b>."
  },
  {
    id: "it4172_gk241_32579f",
    chapter: 4,
    kind: "theory",
    topic: "Đặc điểm bộ lọc lý tưởng",
    source: "Đề GK 20241 · #32579f",
    type: "mc",
    q: "Đáp ứng xung của bộ lọc số lý tưởng có chiều dài như thế nào?",
    opts: [
      "Có thể hữu hạn hoặc vô hạn",
      "Có chiều dài vô hạn",
      "Có chiều dài hữu hạn"
    ],
    ans: 1,
    hint: "Đáp ứng tần số chữ nhật có biến đổi Fourier ngược là hàm $\\mathrm{sinc}$ trải dài từ $-\\infty$ đến $+\\infty$.",
    exp: "Vì $h_d(n) = \\dfrac{\\sin(\\omega_c n)}{\\pi n}$ không triệt tiêu trên mọi đoạn hữu hạn, đáp ứng xung của bộ lọc số lý tưởng <b>Có chiều dài vô hạn</b>."
  },
  {
    id: "it4172_gk241_a5255c",
    chapter: 1,
    kind: "calc",
    topic: "Tần số lấy mẫu Nyquist",
    source: "Đề GK 20241 · #a5255c",
    type: "mc",
    q: "Cho tín hiệu tương tự $x_a(t) = 2\\cos(50\\pi t) + 5\\sin(300\\pi t) - 3\\cos(100\\pi t)$. Hãy xác định tần số lấy mẫu Nyquist (tần số lấy mẫu Shannon) đối với tín hiệu này?",
    opts: ["$F_s = 150\\,\\text{Hz}$", "$F_s = 300\\,\\text{Hz}$", "$F_s = 100\\,\\text{Hz}$", "$F_s = 50\\,\\text{Hz}$"],
    ans: 1,
    hint: "Các tần số là $25, 150, 50\\,\\text{Hz}$. Tốc độ Nyquist là $2 f_{\\max}$.",
    exp: "Tần số cao nhất là $f_{\\max} = \\dfrac{300\\pi}{2\\pi} = 150\\,\\text{Hz}$, nên tốc độ Nyquist là $F_N = 2 \\times 150 =$ <b>$F_s = 300\\,\\text{Hz}$</b>."
  },
  {
    id: "it4172_gk241_6cc6a1",
    chapter: 1,
    kind: "theory",
    topic: "Phân loại hệ thống rời rạc",
    source: "Đề GK 20241 · #6cc6a1",
    type: "mc",
    q: "Hệ thống mô tả bởi quan hệ đầu vào ra $y(n) = n x^2(n)$ là hệ thống gì?",
    opts: [
      "Không tuyến tính và không bất biến",
      "Không tuyến tính và bất biến",
      "Tuyến tính và Bất biến",
      "Tuyến tính và không bất biến"
    ],
    ans: 0,
    hint: "Thành phần $x^2(n)$ phá tính tuyến tính, còn hệ số $n$ phụ thuộc thời gian phá tính bất biến.",
    exp: "Hệ thống vừa phi tuyến (do $x^2(n)$) vừa thay đổi theo thời gian (do nhân $n$). Đáp án đúng là <b>Không tuyến tính và không bất biến</b>."
  },
  {
    id: "it4172_gk241_f28e04",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại IV",
    source: "Đề GK 20241 · #f28e04",
    type: "mc",
    q: "Cho bộ lọc FIR loại IV có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?",
    opts: ["$3$", "$1$", "$2$", "$0$"],
    ans: 3,
    hint: "Tổng các hệ số của bộ lọc phản đối xứng luôn bằng $0$.",
    exp: "$$H(e^{j0}) = -2 - 1 + 1 + 2 = 0$$ Đáp án đúng là <b>$0$</b>."
  },
  {
    id: "it4172_gk241_71d94a",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại IV",
    source: "Đề GK 20241 · #71d94a",
    type: "mc",
    q: "Cho bộ lọc FIR loại IV có đáp ứng xung $h(n) = -2\\delta(n) - \\delta(n-1) + \\delta(n-4) + 2\\delta(n-5)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?",
    opts: ["$3$", "$1$", "$2$", "$0$"],
    ans: 2,
    hint: "Thay $e^{-j\\pi} = -1$ vào $H(e^{j\\omega})$ rồi lấy giá trị tuyệt đối.",
    exp: "$$H(e^{j\\pi}) = -2(1) - (-1) + (1) + 2(-1) = -2 + 1 + 1 - 2 = -2$$ Do đó $|H(\\pi)| = |-2| =$ <b>$2$</b>."
  },
  {
    id: "it4172_gk241_c93d39",
    chapter: 1,
    kind: "theory",
    topic: "Phân loại tín hiệu liên tục",
    source: "Đề GK 20241 · #c93d39",
    type: "mc",
    q: "Tín hiệu có dạng biểu diễn sau đây là tín hiệu gì?",
    visual: {
      kind: "raw_svg",
      caption: "Dạng tín hiệu mô phỏng theo đề GK 20241 · #c93d39",
      svg: "<svg viewBox=\"0 0 420 150\" width=\"100%\" style=\"max-width:420px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"42\" y1=\"75\" x2=\"396\" y2=\"75\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"16\" x2=\"42\" y2=\"134\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><path d=\"M42,75 C86,10 175,10 219,75 C263,140 352,140 396,75\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"2.2\"/><text x=\"219\" y=\"145\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mute)\">Thời gian (s)</text><text x=\"16\" y=\"78\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mute)\" transform=\"rotate(-90 16 78)\">Biên độ (V)</text></svg>"
    },
    opts: ["Tín hiệu số", "Tín hiệu rời rạc", "Tín hiệu lượng tử hóa", "Tín hiệu liên tục"],
    ans: 3,
    hint: "Tín hiệu xác định tại mọi thời điểm và có biên độ biến thiên liên tục.",
    exp: "Đồ thị là đường cong liền nét trên cả trục thời gian lẫn biên độ, nên đây là <b>Tín hiệu liên tục</b>."
  },
  {
    id: "it4172_gk241_0ee605",
    chapter: 1,
    kind: "calc",
    topic: "Hệ song song LTI",
    source: "Đề GK 20241 · #0ee605",
    type: "mc",
    q: "Cho hai hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\delta(n) + 2\\delta(n-1)$ và $h_2(n) = 3\\delta(n) + \\delta(n-1)$ được mắc song song. Hãy xác định đáp ứng xung $h(n)$ của hệ thống tương đương với 2 hệ thống đó?",
    opts: [
      "$h(n) = 4\\delta(n) + 3\\delta(n-1)$",
      "$h(n) = 3\\delta(n) + 7\\delta(n-1) + 2\\delta(n-2)$",
      "$h(n) = 4\\delta(n-1) + 3\\delta(n-2)$",
      "$h(n) = 3\\delta(n-1) + 7\\delta(n-2) + 2\\delta(n-3)$"
    ],
    ans: 0,
    hint: "Hai hệ mắc song song cộng đáp ứng xung: $h(n) = h_1(n) + h_2(n)$.",
    exp: "$$h(n) = (1+3)\\delta(n) + (2+1)\\delta(n-1) = 4\\delta(n) + 3\\delta(n-1)$$ Đáp án đúng là <b>$h(n) = 4\\delta(n) + 3\\delta(n-1)$</b>."
  },
  {
    id: "it4172_gk241_c1dd58",
    chapter: 1,
    kind: "theory",
    topic: "Khái niệm tín hiệu và thông tin",
    source: "Đề GK 20241 · #c1dd58",
    type: "mc",
    q: "Mối quan hệ giữa tín hiệu và thông tin là gì?",
    opts: [
      "Không có đáp án nào đúng",
      "Thông tin và tín hiệu đều được biểu diễn dưới dạng vật lý cụ thể",
      "Tín hiệu là biểu hiện vật lý của thông tin",
      "Thông tin là biểu diễn vật lý của tín hiệu"
    ],
    ans: 2,
    hint: "Thông tin là nội dung trừu tượng được truyền tải qua đại lượng vật lý.",
    exp: "Theo định nghĩa Chương 1: <b>Tín hiệu là biểu hiện vật lý của thông tin</b>."
  },
  {
    id: "it4172_gk241_db53d9",
    chapter: 4,
    kind: "calc",
    topic: "Bộ lọc chắn dải lý tưởng",
    source: "Đề GK 20241 · #db53d9",
    type: "mc",
    q: "Bộ lọc chắn dải lý tưởng pha không với tần số cắt $\\omega_{c1} = \\dfrac{\\pi}{3}$ và $\\omega_{c2} = \\dfrac{\\pi}{2}$ có đáp ứng xung tương ứng là $h_{\\text{bs}}(n)$. Hãy tính $h_{\\text{bs}}(0)$?",
    opts: ["$1$", "$\\dfrac{1}{6}$", "$\\dfrac{5}{6}$", "$0$"],
    ans: 2,
    hint: "Ta có $h_{\\text{bs}}(0) = 1 - h_{\\text{bp}}(0) = 1 - \\dfrac{\\omega_{c2} - \\omega_{c1}}{\\pi}$.",
    exp: "$$h_{\\text{bs}}(0) = 1 - \\frac{\\pi/2 - \\pi/3}{\\pi} = 1 - \\frac{1}{6} = \\frac{5}{6}$$ Đáp án đúng là <b>$\\dfrac{5}{6}$</b>."
  },
  {
    id: "it4172_gk241_2e5535",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại I",
    source: "Đề GK 20241 · #2e5535",
    type: "mc",
    q: "Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?",
    opts: ["$4$", "$2$", "$3$", "$1$"],
    ans: 3,
    hint: "Tính $H(e^{j\\pi}) = \\sum (-1)^n h(n)$.",
    exp: "$$H(e^{j\\pi}) = 1 - 2 + 3 - 2 + 1 = 1$$ Đáp án đúng là <b>$1$</b>."
  },
  {
    id: "it4172_gk241_06403e",
    chapter: 2,
    kind: "calc",
    topic: "Đáp ứng tần số hệ bậc 1",
    source: "Đề GK 20241 · #06403e",
    type: "mc",
    q: "Một hệ thống TTBB mô tả bởi phương trình sai phân sau: $y(n) = a y(n-1) + b x(n)$, $0 < a < 1$. Hãy lựa chọn đáp ứng tần số của hệ thống.",
    opts: [
      "$H(e^{j\\omega}) = b e^{-j\\omega}/(e^{-j\\omega} + a)$",
      "$H(e^{j\\omega}) = b e^{j\\omega}/(e^{j\\omega} - a)$",
      "$H(e^{j\\omega}) = b e^{-j\\omega}/(e^{-j\\omega} - a)$",
      "$H(e^{j\\omega}) = b e^{j\\omega}/(e^{j\\omega} + a)$"
    ],
    ans: 1,
    hint: "Từ $H(e^{j\\omega}) = \\dfrac{b}{1 - ae^{-j\\omega}}$, nhân cả tử và mẫu với $e^{j\\omega}$.",
    exp: "$$H(e^{j\\omega}) = \\frac{b}{1 - ae^{-j\\omega}} = \\frac{b e^{j\\omega}}{e^{j\\omega} - a}$$ Đáp án đúng là <b>$H(e^{j\\omega}) = b e^{j\\omega}/(e^{j\\omega} - a)$</b>."
  },
  {
    id: "it4172_gk241_9c274",
    chapter: 1,
    kind: "calc",
    topic: "Đọc tần số tín hiệu sin sau lấy mẫu",
    source: "Đề GK 20241 · #9c274",
    type: "mc",
    q: "Một tín hiệu hình sin được lấy mẫu với tần số lấy mẫu $F_s = 1\\,\\text{kHz}$ và có dạng biểu diễn sau lấy mẫu như sau. Xác định tần số của tín hiệu sin.",
    visual: {
      kind: "raw_svg",
      caption: "Dạng biểu diễn tín hiệu sin sau lấy mẫu (Đề GK 20241 · #9c274)",
      svg: "<svg viewBox=\"0 0 460 150\" width=\"100%\" style=\"max-width:460px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"36\" y1=\"75\" x2=\"436\" y2=\"75\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"36\" y1=\"16\" x2=\"36\" y2=\"134\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><path d=\"M36,75 Q76,12 116,75 T196,75 T276,75 T356,75 T436,75\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"1.4\" stroke-dasharray=\"2,3\" opacity=\"0.55\"/><circle cx=\"36\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"76\" cy=\"43.5\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"116\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"156\" cy=\"106.5\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"196\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"236\" cy=\"43.5\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"276\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"316\" cy=\"106.5\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"356\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"396\" cy=\"43.5\" r=\"3\" fill=\"var(--acc)\"/><circle cx=\"436\" cy=\"75\" r=\"3\" fill=\"var(--acc)\"/><text x=\"36\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"116\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">10</text><text x=\"196\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">20</text><text x=\"276\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">30</text><text x=\"356\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">40</text><text x=\"436\" y=\"144\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">50</text></svg>"
    },
    opts: ["$100\\pi\\,\\text{Hz}$", "$100\\,\\text{Hz}$", "$1000\\,\\text{Hz}$", "$50\\,\\text{Hz}$"],
    ans: 3,
    hint: "Chu kỳ tín hiệu rời rạc là $N_0 = 20$ mẫu, suy ra $f_0 = F_s / N_0$.",
    exp: "Vì 1 chu kỳ chiếm $N_0 = 20$ mẫu với $F_s = 1000\\,\\text{Hz}$: $$f_0 = \\frac{1000}{20} = 50\\,\\text{Hz}$$ Đáp án đúng là <b>$50\\,\\text{Hz}$</b>."
  },
  {
    id: "it4172_gk241_dcd0",
    chapter: 1,
    kind: "calc",
    topic: "Đảo trục và dịch tín hiệu rời rạc",
    source: "Đề GK 20241 · #dcd0",
    type: "mc",
    q: "Cho tín hiệu $x(n)$ và $y(n)$ như hai đồ thị dưới đây. Xác định mối quan hệ giữa 2 tín hiệu $x(n)$ và $y(n)$.",
    visual: {
      kind: "raw_svg",
      caption: "Đồ thị x(n) và y(n) gốc (Đề GK 20241 · #dcd0)",
      svg: "<svg viewBox=\"0 0 540 160\" width=\"100%\" style=\"max-width:540px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><g><text x=\"135\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"20\" y1=\"130\" x2=\"250\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"135\" y1=\"28\" x2=\"135\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-dasharray=\"3,3\"/><text x=\"109\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-1</text><text x=\"135\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"161\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">1</text><text x=\"187\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">2</text><text x=\"213\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">3</text><line x1=\"109\" y1=\"130\" x2=\"109\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"109\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"109\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"135\" y1=\"130\" x2=\"135\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"135\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"135\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"161\" y1=\"130\" x2=\"161\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"161\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"161\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"187\" y1=\"130\" x2=\"187\" y2=\"74\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"187\" cy=\"74\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"187\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">2</text><line x1=\"213\" y1=\"130\" x2=\"213\" y2=\"46\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"213\" cy=\"46\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"213\" y=\"40\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">3</text></g><g transform=\"translate(270,0)\"><text x=\"135\" y=\"18\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text><line x1=\"20\" y1=\"130\" x2=\"250\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-width=\"1.2\"/><line x1=\"135\" y1=\"28\" x2=\"135\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-dasharray=\"3,3\"/><text x=\"83\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-2</text><text x=\"109\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">-1</text><text x=\"135\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"161\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">1</text><text x=\"187\" y=\"145\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">2</text><line x1=\"83\" y1=\"130\" x2=\"83\" y2=\"46\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"83\" cy=\"46\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"83\" y=\"40\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">3</text><line x1=\"109\" y1=\"130\" x2=\"109\" y2=\"74\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"109\" cy=\"74\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"109\" y=\"68\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">2</text><line x1=\"135\" y1=\"130\" x2=\"135\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"135\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"135\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"161\" y1=\"130\" x2=\"161\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"161\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"161\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text><line x1=\"187\" y1=\"130\" x2=\"187\" y2=\"102\" stroke=\"var(--acc)\" stroke-width=\"2\"/><circle cx=\"187\" cy=\"102\" r=\"3.5\" fill=\"var(--acc)\"/><text x=\"187\" y=\"96\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--ink)\">1</text></g></svg>"
    },
    opts: ["$y(n) = x(1 - n)$", "$y(n) = x(n + 1)$", "$x(n) = y(n - 1)$", "$y(n) = x(n - 1)$"],
    ans: 0,
    hint: "Thử thay $n = -2$ và $n = -1$ vào từng biểu thức để khớp với $y(-2) = 3$, $y(-1) = 2$.",
    exp: "Kiểm tra: $x(1 - (-2)) = x(3) = 3 = y(-2)$, $x(1 - (-1)) = x(2) = 2 = y(-1)$, $x(1 - 2) = x(-1) = 1 = y(2)$. Đáp án đúng là <b>$y(n) = x(1 - n)$</b>."
  },
  {
    id: "it4172_gk241_63e",
    chapter: 2,
    kind: "theory",
    topic: "Phổ pha không",
    source: "Đề GK 20241 · #63e",
    type: "mc",
    q: "Hãy chọn phổ của tín hiệu $x(n)$ có phổ pha bằng $0$ trong các đáp án sau:",
    opts: [
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|e^{j\\omega}$",
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = -|X(e^{j\\omega})|$",
      "$X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j\\omega}$"
    ],
    ans: 1,
    hint: "Biểu diễn cực $X(e^{j\\omega}) = |X(e^{j\\omega})|e^{j\\phi(\\omega)}$ với $\\phi(\\omega) = 0$.",
    exp: "Thay $\\phi(\\omega) = 0$ vào dạng cực cho $e^{j0} = 1$, do đó <b>$X(e^{j\\omega}) = |X(e^{j\\omega})|$</b>."
  },
  {
    id: "it4172_gk241_d3",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại II",
    source: "Đề GK 20241 · #d3",
    type: "mc",
    q: "Cho bộ lọc FIR loại II có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = \\pi$?",
    opts: ["$3$", "$1$", "$2$", "$0$"],
    ans: 3,
    hint: "Tính $H(e^{j\\pi}) = \\sum (-1)^n h(n)$.",
    exp: "$$H(e^{j\\pi}) = 1 - 2 + 3 - 3 + 2 - 1 = 0$$ (mọi bộ lọc FIR loại II đều có điểm không ép tại $\\omega = \\pi$). Đáp án đúng là <b>$0$</b>."
  },
  {
    id: "it4172_gk241_e5e136",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại II",
    source: "Đề GK 20241 · #e5e136",
    type: "mc",
    q: "Cho bộ lọc FIR loại II có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 3\\delta(n-3) + 2\\delta(n-4) + \\delta(n-5)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?",
    opts: ["$13$", "$11$", "$12$", "$10$"],
    ans: 2,
    hint: "Tại $\\omega = 0$, $H(e^{j0}) = \\sum h(n)$.",
    exp: "$$H(e^{j0}) = 1 + 2 + 3 + 3 + 2 + 1 = 12$$ Đáp án đúng là <b>$12$</b>."
  },
  {
    id: "it4172_gk241_b",
    chapter: 1,
    kind: "theory",
    topic: "Phân loại hệ thống rời rạc",
    source: "Đề GK 20241 · #b",
    type: "mc",
    q: "Hệ thống mô tả bởi quan hệ đầu vào ra $y(n) = x^3(n)$ là hệ thống gì?",
    opts: [
      "Không tuyến tính và không bất biến",
      "Không tuyến tính và bất biến",
      "Tuyến tính và bất biến",
      "Tuyến tính và không bất biến"
    ],
    ans: 1,
    hint: "Hệ không phụ thuộc tường minh vào $n$ nên bất biến; phép lũy thừa bậc 3 phá tính tuyến tính.",
    exp: "Vì $(a x_1)^3 \\ne a x_1^3$ nên phi tuyến, nhưng dịch đầu vào chỉ làm dịch đầu ra tương ứng nên bất biến. Đáp án đúng là <b>Không tuyến tính và bất biến</b>."
  },
  {
    id: "it4172_gk241_205f12",
    chapter: 1,
    kind: "calc",
    topic: "Tần số chồng phổ (Aliasing)",
    source: "Đề GK 20241 · #205f12",
    type: "mc",
    q: "Một tín hiệu tương tự được lấy mẫu với tần số $F_s = 50\\,\\text{Hz}$. Giả thiết có hiện tượng trùm phổ. Vậy tần số tương tự $10\\,\\text{Hz}$ bị trùm phổ với tần số nào sau đây?",
    opts: ["$50\\,\\text{Hz}$", "$45\\,\\text{Hz}$", "$60\\,\\text{Hz}$", "$35\\,\\text{Hz}$"],
    ans: 2,
    hint: "Hai tần số bị chồng phổ thỏa mãn $f' = f_0 + k F_s$ hoặc $k F_s - f_0$.",
    exp: "Với $f_0 = 10\\,\\text{Hz}$ và $F_s = 50\\,\\text{Hz}$, các tần số đồng nhất sau lấy mẫu là $10 + 50k$ và $50k - 10$. Với $k = 1$, ta có $10 + 50 =$ <b>$60\\,\\text{Hz}$</b>."
  },
  {
    id: "it4172_gk241_e4ce95",
    chapter: 1,
    kind: "calc",
    topic: "Tín hiệu tương đương sau lấy mẫu",
    source: "Đề GK 20241 · #e4ce95",
    type: "mc",
    q: "Cho tín hiệu $x = \\sin(2\\pi 500 t)$ được lấy mẫu ở tần số $F_s = 400\\,\\text{Hz}$. Tín hiệu rời rạc đầu ra của tín hiệu này sẽ có dạng tương đương với tín hiệu tương tự nào dưới đây khi cùng được lấy mẫu ở tần số $F_s$?",
    opts: [
      "Không có đáp án nào đúng",
      "$s = \\cos(2\\pi 200 t)$",
      "$s = \\cos(2\\pi 300 t)$",
      "$s = \\cos(2\\pi 100 t)$"
    ],
    ans: 0,
    hint: "Thay $t = n/400$ vào $x$ (tại $n=0$, $x(0) = 0$) và so với ba đáp án $\\cos$ (tại $n=0$, $\\cos(0) = 1$).",
    exp: "Ta có $x(n) = \\sin(2.5\\pi n) = \\sin(0.5\\pi n) = \\{0, 1, 0, -1, \\dots\\}$, trong khi cả ba đáp án $\\cos$ đều có giá trị $1$ tại $n = 0$. Vậy đáp án đúng là <b>Không có đáp án nào đúng</b>."
  },
  {
    id: "it4172_gk241_5dbf88",
    chapter: 2,
    kind: "theory",
    topic: "Ý nghĩa đáp ứng pha",
    source: "Đề GK 20241 · #5dbf88",
    type: "mc",
    q: "Thành phần $\\phi(\\omega)$ trong công thức $H(e^{j\\omega}) = |H(e^{j\\omega})|e^{j\\phi(\\omega)}$ biểu diễn đại lượng nào sau đây:",
    opts: [
      "Đáp ứng tần số của hệ thống",
      "Pha của tín hiệu",
      "Đáp ứng pha của hệ thống",
      "Đáp ứng biên độ của hệ thống"
    ],
    ans: 2,
    hint: "$H(e^{j\\omega})$ là đáp ứng tần số của hệ thống, tách thành môđun và góc pha.",
    exp: "Thành phần $\\phi(\\omega)$ biểu diễn <b>Đáp ứng pha của hệ thống</b>."
  },
  {
    id: "it4172_gk241_d3ac1f",
    chapter: 4,
    kind: "calc",
    topic: "Bộ lọc thông thấp lý tưởng",
    source: "Đề GK 20241 · #d3ac1f",
    type: "mc",
    q: "Bộ lọc thông thấp lý tưởng pha không với tần số cắt $\\omega_c = \\dfrac{\\pi}{3}$ có đáp ứng xung tương ứng là $h_{\\text{lp}}(n)$. Hãy tính $h_{\\text{lp}}(0)$?",
    opts: ["$1$", "$\\dfrac{1}{3}$", "$\\dfrac{2}{3}$", "$0$"],
    ans: 1,
    hint: "Dùng công thức $h_{\\text{lp}}(0) = \\dfrac{\\omega_c}{\\pi}$.",
    exp: "$$h_{\\text{lp}}(0) = \\frac{\\omega_c}{\\pi} = \\frac{\\pi/3}{\\pi} = \\frac{1}{3}$$ Đáp án đúng là <b>$\\dfrac{1}{3}$</b>."
  },
  {
    id: "it4172_gk241_ab0795",
    chapter: 4,
    kind: "theory",
    topic: "Tính ổn định bộ lọc FIR",
    source: "Đề GK 20241 · #ab0795",
    type: "mc",
    q: "Đặc điểm của bộ lọc FIR là một hệ thống:",
    opts: [
      "Có thể ổn định hoặc không ổn định",
      "Luôn ổn định",
      "Không ổn định"
    ],
    ans: 1,
    hint: "FIR có đáp ứng xung chiều dài hữu hạn với các hệ số hữu hạn.",
    exp: "Tổng $\\sum_{n=0}^{N-1} |h(n)|$ luôn hữu hạn với mọi bộ hệ số hữu hạn nên bộ lọc FIR <b>Luôn ổn định</b>."
  },
  {
    id: "it4172_gk241_7ca8e8",
    chapter: 1,
    kind: "calc",
    topic: "Tín hiệu rời rạc sau lấy mẫu",
    source: "Đề GK 20241 · #7ca8e8",
    type: "mc",
    q: "Cho tín hiệu $x = \\cos(2\\pi 500 t)$ được lấy mẫu ở tần số $F_s = 400\\,\\text{Hz}$. Tín hiệu rời rạc đầu ra sẽ là tín hiệu nào dưới đây?",
    opts: [
      "Không có đáp án nào đúng",
      "$s = \\cos(2\\pi 100 n)$",
      "$s = \\cos(2\\pi 0.25 n)$",
      "$s = \\cos(2\\pi 500 n)$"
    ],
    ans: 2,
    hint: "Thay $t = n / 400$ rồi bỏ bội nguyên của $2\\pi n$.",
    exp: "$$x(n) = \\cos\\left(2\\pi \\frac{500}{400}n\\right) = \\cos(2\\pi \\cdot 1.25 n) = \\cos(2\\pi \\cdot 0.25 n)$$ Đáp án đúng là <b>$s = \\cos(2\\pi 0.25 n)$</b>."
  },
  {
    id: "it4172_gk241_ea284a",
    chapter: 1,
    kind: "theory",
    topic: "Nhận diện hệ thống phi tuyến",
    source: "Đề GK 20241 · #ea284a",
    type: "mc",
    q: "Trong các hệ thống được biểu diễn bằng phương trình vào ra sau, hệ thống nào không tuyến tính?",
    opts: [
      "$y(n) = x^3(n)$",
      "$y(n) = x(2n + 1)$",
      "$y(n) = x(n^2 + 1)$",
      "$y(n) = x(n) - 2x(n - 1)$"
    ],
    ans: 0,
    hint: "Hệ có phép toán phi tuyến tác động trực tiếp lên giá trị tín hiệu $x(\\cdot)$ là phi tuyến.",
    exp: "Chỉ <b>$y(n) = x^3(n)$</b> vi phạm nguyên lý xếp chồng; ba hệ còn lại đều là hệ tuyến tính."
  },
  {
    id: "it4172_gk241_dbbe7a",
    chapter: 2,
    kind: "theory",
    topic: "Tính đối xứng DFT của tín hiệu thực",
    source: "Đề GK 20241 · #dbbe7a",
    type: "mc",
    q: "Chọn đáp án đúng về tính chất của DFT với $x(n)$ là tín hiệu thực rời rạc và $X(k)$ là biến đổi DFT $N$ điểm ($X^*(k)$ là liên hợp phức của $X(k)$)?",
    opts: [
      "$X(N - k) = X^*(k)$",
      "$X(-k) = X^*(k)$",
      "$X(N - k) = X(-k)$",
      "Tất cả các đáp án trên đều đúng"
    ],
    ans: 3,
    hint: "Kết hợp tính đối xứng Hermitian của tín hiệu thực với tính tuần hoàn chu kỳ $N$ của DFT.",
    exp: "Vì $x(n)$ thực nên $X(-k) = X^*(k)$; vì DFT tuần hoàn chu kỳ $N$ nên $X(N - k) = X(-k) = X^*(k)$. Do đó <b>Tất cả các đáp án trên đều đúng</b>."
  },
  {
    id: "it4172_gk241_3ca749",
    chapter: 1,
    kind: "theory",
    topic: "Tính tuyến tính của hệ thống affine",
    source: "Đề GK 20241 · #3ca749",
    type: "mc",
    q: "Cho hai hệ thống có quan hệ vào-ra lần lượt như sau:<br>Hệ thống thứ nhất: $y(n) = 2x(n) + x(n - 1)$<br>Hệ thống thứ hai: $y(n) = 2x(n) + 2$<br>Phát biểu nào sau đây về hai hệ thống là đúng?",
    opts: [
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến",
      "Cả hai hệ thống là tuyến tính",
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống là phi tuyến"
    ],
    ans: 0,
    hint: "Hệ tuyến tính phải cho đầu ra bằng $0$ khi đầu vào bằng $0$ (zero-in, zero-out).",
    exp: "Hệ 2 có $x(n) = 0 \\Rightarrow y(n) = 2 \\ne 0$ nên phi tuyến; hệ 1 tuyến tính. Đáp án đúng là <b>Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến</b>."
  },
  {
    id: "it4172_gk241_2d15b3",
    chapter: 2,
    kind: "theory",
    topic: "Tính chất dịch thời gian DTFT",
    source: "Đề GK 20241 · #2d15b3",
    type: "mc",
    q: "Biến đổi Fourier của tín hiệu rời rạc $x(n - k)$ sẽ là công thức nào sau đây?",
    opts: [
      "$e^{-j\\omega k} X(e^{-j\\omega})$",
      "$e^{j\\omega k} X(e^{-j\\omega})$",
      "$e^{-j\\omega k} X(e^{j\\omega})$",
      "$e^{j\\omega k} X(e^{j\\omega})$"
    ],
    ans: 2,
    hint: "Phép trễ $k$ mẫu nhân phổ với $e^{-j\\omega k}$ nhưng không đổi dấu tần số trong $X(e^{j\\omega})$.",
    exp: "Theo tính chất dịch thời gian của DTFT: <b>$e^{-j\\omega k} X(e^{j\\omega})$</b>."
  },
  {
    id: "it4172_gk241_cd8185",
    chapter: 4,
    kind: "calc",
    topic: "Đáp ứng biên độ FIR loại I",
    source: "Đề GK 20241 · #cd8185 · #102ffa",
    type: "mc",
    q: "Cho bộ lọc FIR loại I có đáp ứng xung $h(n) = \\delta(n) + 2\\delta(n-1) + 3\\delta(n-2) + 2\\delta(n-3) + \\delta(n-4)$. Hãy tính đáp ứng biên độ $|H(\\omega)|$ của bộ lọc tại $\\omega = 0$?",
    opts: ["$8$", "$6$", "$9$", "$7$"],
    ans: 2,
    hint: "Tại $\\omega = 0$, $H(e^{j0}) = \\sum h(n)$.",
    exp: "$$H(e^{j0}) = 1 + 2 + 3 + 2 + 1 = 9$$ Đáp án đúng là <b>$9$</b>."
  },

  // =========================================================================
  // 2. ĐỀ GK 20241 — MÃ ĐỀ 02 (trang 32–35; bỏ qua Câu 14 & Câu 21 lỗi đề gốc)
  // =========================================================================
  {
    id: "it4172_gk241_m02_c01",
    chapter: 1,
    kind: "calc",
    topic: "Chu kỳ tín hiệu sau lấy mẫu",
    source: "Đề GK 20241 · Mã đề 02 · Câu 1",
    type: "mc",
    q: "Cho tín hiệu tương tự $x_a(t) = 2\\sin(50\\pi t)$. Tín hiệu $x(n)$ là tín hiệu được lấy mẫu từ $x_a(t)$ với tần số lấy mẫu $F_s = 250\\,\\text{Hz}$. Chu kỳ của $x(n)$ là:",
    opts: ["8 mẫu", "9 mẫu", "10 mẫu", "11 mẫu"],
    ans: 2,
    hint: "Thay $t = n / 250$ để tìm tần số góc rời rạc $\\omega_0$.",
    exp: "Ta có $x(n) = 2\\sin\\left(\\dfrac{50\\pi n}{250}\\right) = 2\\sin\\left(\\dfrac{\\pi n}{5}\\right)$, nên chu kỳ cơ bản là $N_0 = \\dfrac{2\\pi}{\\pi/5} =$ <b>10 mẫu</b>."
  },
  {
    id: "it4172_gk241_m02_c02",
    chapter: 1,
    kind: "calc",
    topic: "Điều kiện Nyquist",
    source: "Đề GK 20241 · Mã đề 02 · Câu 2",
    type: "mc",
    q: "Một tín cảm biến có chứa các tần số có ích lên đến $50\\,\\text{Hz}$, vậy cần lấy mẫu tín hiệu này với tần số lấy mẫu $F_s$ là bao nhiêu để không bị mất mát thông tin hữu ích?",
    opts: [
      "$F_s = 50\\,\\text{Hz}$",
      "$F_s = 75\\,\\text{Hz}$",
      "$50\\,\\text{Hz} < F_s < 75\\,\\text{Hz}$",
      "$F_s \\ge 100\\,\\text{Hz}$"
    ],
    ans: 3,
    hint: "Định lý lấy mẫu Nyquist: $F_s \\ge 2 f_{\\max}$.",
    exp: "Với $f_{\\max} = 50\\,\\text{Hz}$, điều kiện tránh chồng phổ là <b>$F_s \\ge 100\\,\\text{Hz}$</b>."
  },
  {
    id: "it4172_gk241_m02_c03",
    chapter: 1,
    kind: "calc",
    topic: "Lấy mẫu tín hiệu cos",
    source: "Đề GK 20241 · Mã đề 02 · Câu 3",
    type: "mc",
    q: "Cho tín hiệu Analog có phương trình sau $x_a(t) = 2\\cos(60\\pi t)$. Tín hiệu $x_a(t)$ được lấy mẫu với tần số $F_s = 240\\,\\text{Hz}$ cho ra tín hiệu rời rạc $x(n)$. Phương trình của $x(n)$ là:",
    opts: [
      "$2\\cos\\left(\\dfrac{\\pi n}{4}\\right)$",
      "$2\\cos(4\\pi n)$",
      "$4\\cos(4\\pi n)$",
      "$4\\cos\\left(\\dfrac{\\pi n}{4}\\right)$"
    ],
    ans: 0,
    hint: "Thay $t = n / 240$ vào biểu thức $x_a(t)$.",
    exp: "$$x(n) = 2\\cos\\left(\\frac{60\\pi n}{240}\\right) = 2\\cos\\left(\\frac{\\pi n}{4}\\right)$$ Đáp án đúng là <b>$2\\cos\\left(\\dfrac{\\pi n}{4}\\right)$</b>."
  },
  {
    id: "it4172_gk241_m02_c04",
    chapter: 1,
    kind: "calc",
    topic: "Chồng phổ khi lấy mẫu",
    source: "Đề GK 20241 · Mã đề 02 · Câu 4",
    type: "mc",
    q: "Cho tín hiệu tương tự chứa các thành phần tần số lên đến $10\\,\\text{kHz}$. Lấy mẫu tín hiệu này ở tần số $F_s = 8\\,\\text{kHz}$. Thành phần tần số $F_1 = 9\\,\\text{kHz}$ sẽ bị trùm phổ với thành phần tần số nào sau đây?",
    opts: ["$F_2 = 4\\,\\text{kHz}$", "$F_2 = 3\\,\\text{kHz}$", "$F_2 = 2\\,\\text{kHz}$", "$F_2 = 1\\,\\text{kHz}$"],
    ans: 3,
    hint: "Lấy $F_2 = |F_1 - F_s|$ đưa về đoạn $[0, F_s/2]$.",
    exp: "Vì $9\\,\\text{kHz} - 8\\,\\text{kHz} = 1\\,\\text{kHz} \\in [0, 4\\,\\text{kHz}]$, đáp án đúng là <b>$F_2 = 1\\,\\text{kHz}$</b>."
  },
  {
    id: "it4172_gk241_m02_c05",
    chapter: 1,
    kind: "calc",
    topic: "Hệ lọc trung bình trượt",
    source: "Đề GK 20241 · Mã đề 02 · Câu 5",
    type: "mc",
    q: "Cho tín hiệu: $$x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$$ Hãy xác định $y(3)$ biết $y(n)$ là tín hiệu ra khi cho $x(n)$ đi qua hệ thống có phương trình vào ra: $$y(n) = \\frac{1}{3}[x(n+1) + x(n) + x(n-1)]$$",
    opts: ["$y(3) = 0$", "$y(3) = 2/3$", "$y(3) = 5/3$", "$y(3) = 1$"],
    ans: 2,
    hint: "Thay $n = 3$ và lưu ý $x(4) = 0$.",
    exp: "$$y(3) = \\frac{1}{3}[x(4) + x(3) + x(2)] = \\frac{1}{3}(0 + 3 + 2) = \\frac{5}{3}$$ Đáp án đúng là <b>$y(3) = 5/3$</b>."
  },
  {
    id: "it4172_gk241_m02_c06",
    chapter: 1,
    kind: "calc",
    topic: "Hệ cộng dồn (Accumulator)",
    source: "Đề GK 20241 · Mã đề 02 · Câu 6",
    type: "mc",
    q: "Cho tín hiệu: $$x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3 \\\\ 0, & \\text{còn lại} \\end{cases}$$ Hãy xác định $y(1)$ biết $y(n) = \\sum_{k=-\\infty}^{n} x(k)$.",
    opts: ["$y(1) = 6$", "$y(1) = 7$", "$y(1) = 8$", "$y(1) = 9$"],
    ans: 1,
    hint: "Cộng tất cả các giá trị $x(k)$ từ $k = -3$ đến $k = 1$.",
    exp: "$$y(1) = x(-3) + x(-2) + x(-1) + x(0) + x(1) = 3 + 2 + 1 + 0 + 1 = 7$$ Đáp án đúng là <b>$y(1) = 7$</b>."
  },
  {
    id: "it4172_gk241_m02_c07",
    chapter: 1,
    kind: "calc",
    topic: "Năng lượng tín hiệu bước",
    source: "Đề GK 20241 · Mã đề 02 · Câu 7",
    type: "mc",
    q: "Năng lượng của tín hiệu: $$x(n) = \\begin{cases} 1/2, & n \\ge 0 \\\\ 0, & n < 0 \\end{cases}$$ sẽ là:",
    opts: ["$\\infty$", "$1$", "$\\dfrac{1}{2}$", "$0$"],
    ans: 0,
    hint: "Cộng bình phương $(1/2)^2 = 1/4$ lặp lại vô hạn lần với $n \\ge 0$.",
    exp: "$$E = \\sum_{n=0}^{\\infty} \\left(\\frac{1}{2}\\right)^2 = \\sum_{n=0}^{\\infty} \\frac{1}{4} = \\infty$$ Đáp án đúng là <b>$\\infty$</b>."
  },
  {
    id: "it4172_gk241_m02_c08",
    chapter: 1,
    kind: "theory",
    topic: "Biểu diễn xung qua hàm bước",
    source: "Đề GK 20241 · Mã đề 02 · Câu 8",
    type: "mc",
    q: "Tín hiệu $x(n) = \\delta(n - 2) + \\delta(n - 3)$ là tín hiệu nào sau đây:",
    opts: [
      "$u(n - 2) - u(n - 4)$",
      "$u(n - 2) - u(n - 5)$",
      "$u(n) - u(n - 4)$",
      "$u(n) - u(n - 3)$"
    ],
    ans: 0,
    hint: "Hiệu $u(n - a) - u(n - b)$ bằng $1$ trên đoạn $a \\le n \\le b - 1$.",
    exp: "Với $a = 2, b = 4$, hiệu $u(n - 2) - u(n - 4)$ bằng $1$ đúng tại $n = 2$ và $n = 3$. Đáp án đúng là <b>$u(n - 2) - u(n - 4)$</b>."
  },
  {
    id: "it4172_gk241_m02_c09",
    chapter: 1,
    kind: "theory",
    topic: "Tính tuyến tính",
    source: "Đề GK 20241 · Mã đề 02 · Câu 9",
    type: "mc",
    q: "Cho hệ thống thứ nhất: $y(n) = x(n^3)$ và hệ thống thứ hai: $y(n) = 2x(n)$. Đâu là phát biểu đúng về tính tuyến tính của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là tuyến tính, hệ thống thứ hai là phi tuyến",
      "Cả hai hệ thống là tuyến tính",
      "Hệ thống thứ nhất là phi tuyến, hệ thống thứ hai là tuyến tính",
      "Cả hai hệ thống là phi tuyến"
    ],
    ans: 1,
    hint: "Kiểm tra nguyên lý xếp chồng cho cả hai hệ.",
    exp: "Cả $x(n^3)$ lẫn $2x(n)$ đều bảo toàn tổ hợp tuyến tính. Đáp án đúng là <b>Cả hai hệ thống là tuyến tính</b>."
  },
  {
    id: "it4172_gk241_m02_c10",
    chapter: 1,
    kind: "theory",
    topic: "Tính nhân quả",
    source: "Đề GK 20241 · Mã đề 02 · Câu 10",
    type: "mc",
    q: "Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = x(n^2)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả",
      "Cả hai hệ thống là nhân quả",
      "Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả",
      "Cả hai hệ thống là không nhân quả"
    ],
    ans: 0,
    hint: "Thử $n = 2$ hoặc $n = -1$ cho $y(n) = x(n^2)$.",
    exp: "Hệ 1 chỉ dùng $x(n)$ tại thời điểm hiện tại nên nhân quả. Hệ 2 tại $n = 2$ cần $x(4)$ (mẫu tương lai) nên không nhân quả. Đáp án đúng là <b>Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả</b>."
  },
  {
    id: "it4172_gk241_m02_c11",
    chapter: 1,
    kind: "theory",
    topic: "Tính nhân quả",
    source: "Đề GK 20241 · Mã đề 02 · Câu 11",
    type: "mc",
    q: "Cho hệ thống thứ nhất: $y(n) = x(n - 3)$ và hệ thống thứ hai: $y(n) = x(3 - n)$. Đâu là phát biểu đúng về tính nhân quả của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả",
      "Cả hai hệ thống là nhân quả",
      "Hệ thống thứ nhất là không nhân quả, hệ thống thứ hai là nhân quả",
      "Cả hai hệ thống là không nhân quả"
    ],
    ans: 0,
    hint: "Thử $n = 0$ ở hệ 2: $y(0) = x(3)$ phụ thuộc tương lai.",
    exp: "Hệ 1 chỉ trễ $3$ mẫu ($n - 3 < n$) nên nhân quả; hệ 2 tại $n = 0$ dùng $x(3)$ nên không nhân quả. Đáp án đúng là <b>Hệ thống thứ nhất là nhân quả, hệ thống thứ hai là không nhân quả</b>."
  },
  {
    id: "it4172_gk241_m02_c12",
    chapter: 1,
    kind: "theory",
    topic: "Tính ổn định BIBO",
    source: "Đề GK 20241 · Mã đề 02 · Câu 12",
    type: "mc",
    q: "Cho hệ thống thứ nhất: $y(n) = x(n)u(n)$ và hệ thống thứ hai: $y(n) = \\mathrm{sign}[x(n)]$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định",
      "Cả hai hệ thống là ổn định",
      "Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định",
      "Cả hai hệ thống là không ổn định"
    ],
    ans: 1,
    hint: "Kiểm tra xem đầu vào bị chặn $|x(n)| \\le M_x$ có luôn kéo theo $|y(n)| \\le M_y < \\infty$ hay không.",
    exp: "Hệ 1 có $|y(n)| \\le |x(n)| \\le M_x$; hệ 2 có $|y(n)| \\le 1$. Vậy <b>Cả hai hệ thống là ổn định</b>."
  },
  {
    id: "it4172_gk241_m02_c13",
    chapter: 1,
    kind: "theory",
    topic: "Tính ổn định BIBO",
    source: "Đề GK 20241 · Mã đề 02 · Câu 13",
    type: "mc",
    q: "Cho hệ thống thứ nhất: $y(n) = \\cos[x(n)]$ và hệ thống thứ hai: $y(n) = x(n)\\cos(\\omega_0 n)$. Đâu là phát biểu đúng về tính ổn định của hai hệ thống?",
    opts: [
      "Hệ thống thứ nhất là ổn định, hệ thống thứ hai là không ổn định",
      "Cả hai hệ thống là ổn định",
      "Hệ thống thứ nhất là không ổn định, hệ thống thứ hai là ổn định",
      "Cả hai hệ thống là không ổn định"
    ],
    ans: 1,
    hint: "Vì $|\\cos(\\cdot)| \\le 1$ luôn bị chặn.",
    exp: "Hệ 1 luôn có $|y(n)| \\le 1$; hệ 2 có $|y(n)| \\le |x(n)| \\le M_x$. Vậy <b>Cả hai hệ thống là ổn định</b>."
  },
  {
    id: "it4172_gk241_m02_c15",
    chapter: 1,
    kind: "calc",
    topic: "Ghép song song LTI",
    source: "Đề GK 20241 · Mã đề 02 · Câu 15",
    type: "mc",
    q: "Cho các hệ thống TTBB có đáp ứng xung lần lượt là $h_1(n) = \\dfrac{n}{2}$ với $1 \\le n \\le 2$ (và bằng $0$ với $n$ còn lại), và $h_2(n) = \\delta(n) + \\dfrac{1}{2}\\delta(n-1)$ được mắc song song như hình vẽ. Cho $x(n) = \\mathrm{rect}_2(n)$. Tính $y(1)$?",
    visual: {
      kind: "raw_svg",
      caption: "Hai hệ h₁(n) và h₂(n) mắc song song (Đề GK 20241 · Mã đề 02 · Câu 15)",
      svg: "<svg viewBox=\"0 0 420 140\" width=\"100%\" style=\"max-width:420px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"m02a\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"var(--ink)\"/></marker></defs><text x=\"16\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"42\" y1=\"70\" x2=\"100\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><path d=\"M100,70 L100,32 L160,32\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#m02a)\"/><path d=\"M100,70 L100,108 L160,108\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#m02a)\"/><rect x=\"162\" y=\"12\" width=\"82\" height=\"40\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"203\" y=\"36\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">h₁(n)</text><rect x=\"162\" y=\"88\" width=\"82\" height=\"40\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"203\" y=\"112\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">h₂(n)</text><path d=\"M244,32 L310,32 L310,55\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#m02a)\"/><path d=\"M244,108 L310,108 L310,85\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#m02a)\"/><circle cx=\"310\" cy=\"70\" r=\"14\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"310\" y=\"75\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"324\" y1=\"70\" x2=\"378\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#m02a)\"/><text x=\"384\" y=\"74\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text></svg>"
    },
    opts: ["$y(1) = 0$", "$y(1) = 1$", "$y(1) = 2$", "$y(1) = 3$"],
    ans: 2,
    hint: "Tính $h(n) = h_1(n) + h_2(n)$ rồi lấy $y(1) = x(0)h(1) + x(1)h(0)$.",
    exp: "Ta có $h_1 = \\{0, 0.5, 1\\}$, $h_2 = \\{1, 0.5\\}$, nên $h = h_1 + h_2 = \\{1, 1, 1\\}$. Với $x = \\{1, 1\\}$: $y(1) = 1 \\cdot 1 + 1 \\cdot 1 = 2$. Đáp án đúng là <b>$y(1) = 2$</b>."
  },
  {
    id: "it4172_gk241_m02_c16",
    chapter: 3,
    kind: "calc",
    topic: "Biến đổi Z dãy hữu hạn",
    source: "Đề GK 20241 · Mã đề 02 · Câu 16",
    type: "mc",
    q: "Biến đổi Z của tín hiệu $x(n) = \\{3, 5, 1, 0, 8\\}$ với $x(0) = 1$ là:",
    opts: [
      "$3z^2 + 5z + 1 + 8z^{-2}$",
      "$3z^2 + 5z + 8z^{-1}$",
      "$3 + 5z^{-1} + z^{-2} + 8z^{-4}$",
      "$3 + 5z + 1 + 8z^{-2}$"
    ],
    ans: 0,
    hint: "Vì $x(0) = 1$, các chỉ số tương ứng là $n = -2, -1, 0, 1, 2$.",
    exp: "$$X(z) = 3z^2 + 5z + 1 + 0\\cdot z^{-1} + 8z^{-2} = 3z^2 + 5z + 1 + 8z^{-2}$$ Đáp án đúng là <b>$3z^2 + 5z + 1 + 8z^{-2}$</b>."
  },
  {
    id: "it4172_gk241_m02_c17",
    chapter: 3,
    kind: "calc",
    topic: "Biến đổi Z và ROC",
    source: "Đề GK 20241 · Mã đề 02 · Câu 17",
    type: "mc",
    q: "Tín hiệu $\\left(-\\dfrac{2}{3}\\right)^{n-1} u(n - 1)$ sẽ có biến đổi Z hai phía nào sau đây?",
    opts: [
      "$X(z) = z/(z - 2/3),\\; |z| > 2/3$",
      "$X(z) = 1/(z + 2/3),\\; |z| < 2/3$",
      "$X(z) = z/(z - 2/3),\\; |z| < 2/3$",
      "$X(z) = 1/(z + 2/3),\\; |z| > 2/3$"
    ],
    ans: 3,
    hint: "Áp dụng tính chất dịch trễ 1 mẫu cho cặp $a^n u(n) \\leftrightarrow \\dfrac{1}{1 - az^{-1}}$ ($|z| > |a|$).",
    exp: "$$X(z) = z^{-1}\\frac{1}{1 + \\frac{2}{3}z^{-1}} = \\frac{1}{z + 2/3}, \\quad |z| > \\frac{2}{3}$$ Đáp án đúng là <b>$X(z) = 1/(z + 2/3),\\; |z| > 2/3$</b>."
  },
  {
    id: "it4172_gk241_m02_c18",
    chapter: 3,
    kind: "theory",
    topic: "Ổn định qua vị trí điểm cực",
    source: "Đề GK 20241 · Mã đề 02 · Câu 18",
    type: "mc",
    q: "Hệ thống TTBB nhân quả có hàm truyền đạt $H(z) = \\dfrac{z}{(z - 1)(z + 2/3)}$ ổn định đúng hay sai?",
    opts: ["Đúng", "Sai"],
    ans: 1,
    hint: "Hệ nhân quả ổn định BIBO khi mọi cực đều nằm NGHIÊM NGẶT bên trong đường tròn đơn vị ($|p_k| < 1$).",
    exp: "Hệ có một điểm cực tại $z = 1$ nằm ngay trên đường tròn đơn vị (không nhỏ hơn $1$) nên không ổn định BIBO. Đáp án đúng là <b>Sai</b>."
  },
  {
    id: "it4172_gk241_m02_c19",
    chapter: 3,
    kind: "calc",
    topic: "Hàm truyền đạt từ PTSP",
    source: "Đề GK 20241 · Mã đề 02 · Câu 19",
    type: "mc",
    q: "Cho hệ thống TTBB nhân quả có PTSP: $y(n) = \\dfrac{5}{6}y(n - 1) - \\dfrac{1}{6}y(n - 2) + x(n)$. Hàm truyền đạt của hệ thống là:",
    opts: [
      "$\\dfrac{z^2}{(z - 1/2)(z - 1/3)}$",
      "$\\dfrac{z^2}{(z - 1/5)(z - 1/3)}$",
      "$\\dfrac{z^2}{(z - 1)(z - 1/4)}$",
      "$\\dfrac{z^2}{(z - 1)(z - 1/5)}$"
    ],
    ans: 0,
    hint: "Phân tích mẫu số $z^2 - \\dfrac{5}{6}z + \\dfrac{1}{6}$.",
    exp: "$$H(z) = \\frac{1}{1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}} = \\frac{z^2}{(z - 1/2)(z - 1/3)}$$ Đáp án đúng là <b>$\\dfrac{z^2}{(z - 1/2)(z - 1/3)}$</b>."
  },
  {
    id: "it4172_gk241_m02_c20",
    chapter: 3,
    kind: "calc",
    topic: "Tìm đáp ứng xung qua biến đổi Z",
    source: "Đề GK 20241 · Mã đề 02 · Câu 20",
    type: "mc",
    q: "Hệ TTBB và nhân quả có PTSP $y(n) = \\dfrac{5}{4}y(n - 1) - \\dfrac{1}{4}y(n - 2) + x(n)$. Tìm $h(n)$?",
    opts: [
      "$h(n) = 3\\left(\\frac{1}{4}\\right)^n u(n) - \\frac{4}{3}u(n)$",
      "$h(n) = 4\\left(\\frac{1}{3}\\right)^n u(n) + 3\\left(\\frac{1}{4}\\right)^n u(n)$",
      "$h(n) = \\left(\\frac{1}{4}\\right)^n u(n) - \\left(\\frac{1}{5}\\right)^n u(n)$",
      "$h(n) = \\frac{4}{3}u(n) - \\frac{1}{3}\\left(\\frac{1}{4}\\right)^n u(n)$"
    ],
    ans: 3,
    hint: "Kiểm tra nhanh tại $n = 0$: $h(0) = 1$ và $n = 1$: $h(1) = 5/4 = 1.25$.",
    exp: "Tách phân thức $H(z) = \\dfrac{1}{(1-z^{-1})(1-\\frac{1}{4}z^{-1})} = \\dfrac{4/3}{1-z^{-1}} - \\dfrac{1/3}{1-\\frac{1}{4}z^{-1}}$, suy ra <b>$h(n) = \\frac{4}{3}u(n) - \\frac{1}{3}\\left(\\frac{1}{4}\\right)^n u(n)$</b>."
  },
  {
    id: "it4172_gk241_m02_c22",
    chapter: 2,
    kind: "calc",
    topic: "Tính DFT 4 điểm",
    source: "Đề GK 20241 · Mã đề 02 · Câu 22",
    type: "mc",
    q: "Kết quả biến đổi DFT của tín hiệu $x(n) = \\{0, 2, 1, 1\\}$ với $x(0) = 0$ là:",
    opts: [
      "$\\{-4, -1 - j;\\; -2;\\; -1 + j\\}$",
      "$-4, -1 - j;\\; 2;\\; -1 + j$",
      "$\\{4, -1 - j;\\; -2;\\; -1 + j\\}$",
      "$4, -1 + j;\\; -2;\\; -1 - j$"
    ],
    ans: 2,
    hint: "Tính $X(0) = \\sum x(n)$ và $X(1) = x(0) - j x(1) - x(2) + j x(3)$.",
    exp: "Ta có $X(0) = 4$, $X(1) = -2j - 1 + j = -1 - j$, $X(2) = -2 + 1 - 1 = -2$, $X(3) = X^*(1) = -1 + j$. Đáp án đúng là <b>$\\{4, -1 - j;\\; -2;\\; -1 + j\\}$</b>."
  },
  {
    id: "it4172_gk241_m02_c23",
    chapter: 2,
    kind: "calc",
    topic: "Đáp ứng xác lập với thành phần DC",
    source: "Đề GK 20241 · Mã đề 02 · Câu 23",
    type: "mc",
    q: "Cho đáp ứng xung của một hệ thống TTBB như sau: $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2$ là:",
    opts: [
      "$2 + 2\\sqrt{3}$",
      "$2 - 2\\sqrt{3}$",
      "$(1 + \\sqrt{3})\\cos(-\\pi/6)$",
      "$(1 - \\sqrt{3})\\cos(\\pi/6)$"
    ],
    ans: 0,
    hint: "Tín hiệu hằng có $\\omega = 0$, nên $y(n) = 2 H(e^{j0})$.",
    exp: "$$H(e^{j0}) = (1 + \\sqrt{3}) - 1 + 1 = 1 + \\sqrt{3} \\implies y(n) = 2(1 + \\sqrt{3}) = 2 + 2\\sqrt{3}$$ Đáp án đúng là <b>$2 + 2\\sqrt{3}$</b>."
  },
  {
    id: "it4172_gk241_m02_c24",
    chapter: 2,
    kind: "calc",
    topic: "Đáp ứng xác lập với tín hiệu cos",
    source: "Đề GK 20241 · Mã đề 02 · Câu 24",
    type: "mc",
    q: "Cho $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 3\\cos\\left(\\dfrac{\\pi}{2}n\\right)$ là:",
    opts: [
      "$3\\cos(\\pi n/2 + \\pi/3)$",
      "$3\\cos(\\pi n/2 - \\pi/3)$",
      "$6\\cos(\\pi n/2 - \\pi/6)$",
      "$6\\cos(\\pi n/2 + \\pi/6)$"
    ],
    ans: 3,
    hint: "Thay $\\omega = \\pi/2$ vào $H(e^{j\\omega}) = (1 + \\sqrt{3}) - e^{-j\\omega} + e^{-j2\\omega}$.",
    exp: "$$H(e^{j\\pi/2}) = (1 + \\sqrt{3}) - (-j) + (-1) = \\sqrt{3} + j = 2e^{j\\pi/6}$$ Suy ra $y(n) = 3 \\cdot 2 \\cos(\\pi n/2 + \\pi/6)$. Đáp án đúng là <b>$6\\cos(\\pi n/2 + \\pi/6)$</b>."
  },
  {
    id: "it4172_gk241_m02_c25",
    chapter: 2,
    kind: "calc",
    topic: "Đáp ứng xác lập với tín hiệu cos tại ω=π",
    source: "Đề GK 20241 · Mã đề 02 · Câu 25",
    type: "mc",
    q: "Cho $h(n) = (1 + \\sqrt{3})\\delta(n) - \\delta(n - 1) + \\delta(n - 2)$. Đáp ứng $y(n)$ của hệ thống với tín hiệu kích thích $x(n) = 2\\cos(\\pi n)$ là:",
    opts: [
      "$(6 + 2\\sqrt{3})\\cos(\\pi n + \\pi/3)$",
      "$(6 + 2\\sqrt{3})\\cos(\\pi n)$",
      "$(6 - 2\\sqrt{3})\\cos(\\pi n + 2\\pi/3)$",
      "$(6 - 2\\sqrt{3})\\cos(\\pi n - 2\\pi/3)$"
    ],
    ans: 1,
    hint: "Thay $\\omega = \\pi$ vào $H(e^{j\\omega})$: $e^{-j\\pi} = -1$ và $e^{-j2\\pi} = 1$.",
    exp: "$$H(e^{j\\pi}) = (1 + \\sqrt{3}) - (-1) + 1 = 3 + \\sqrt{3}$$ Do $H(e^{j\\pi}) > 0$ (pha bằng $0$), đáp án đúng là <b>$(6 + 2\\sqrt{3})\\cos(\\pi n)$</b>."
  },

  // =========================================================================
  // 3. ĐỀ GIỮA KÌ 20211 (Tự luận, 29/12/2021 — Đề 1 & Đề 2)
  // =========================================================================
  {
    id: "it4172_gk211_d1_c1",
    chapter: 1,
    topic: "Tích chập hai tín hiệu chữ nhật",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 1 · Bài 1) Tính tổng chập $x(n)$ và $h(n)$ biết:<br>• $x(n) = \\mathrm{RECT}_5(n)$<br>• $h(n) = u(n) - u(n - 3)$",
    hint: "Đổi $h(n) = \\mathrm{RECT}_3(n) = \\{1, 1, 1\\}$ rồi tính tích chập chiều dài $5 + 3 - 1 = 7$.",
    exp: "Ta có $x(n) = \\{1, 1, 1, 1, 1\\}$ ($0 \\le n \\le 4$) và $h(n) = \\{1, 1, 1\\}$ ($0 \\le n \\le 2$). Tích chập có chiều dài $7$ trên đoạn $0 \\le n \\le 6$: $$y(n) = \\{1,\\; 2,\\; 3,\\; 3,\\; 3,\\; 2,\\; 1\\}$$"
  },
  {
    id: "it4172_gk211_d1_c2",
    chapter: 3,
    topic: "Hàm truyền và ổn định từ sơ đồ khối",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 1 · Bài 2) Tìm hàm truyền đạt và xác định tính ổn định của hệ nhân quả cho bởi sơ đồ khối sau:",
    visual: {
      kind: "raw_svg",
      caption: "Sơ đồ khối gốc Đề GK 20211 · Đề 1 · Bài 2",
      svg: "<svg viewBox=\"0 0 500 130\" width=\"100%\" style=\"max-width:500px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"gk21a\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"var(--ink)\"/></marker></defs><text x=\"16\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"44\" y1=\"30\" x2=\"178\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><path d=\"M76,30 L76,96 L112,96\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><rect x=\"114\" y=\"80\" width=\"34\" height=\"32\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"131\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M148,96 L194,96 L194,76\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><polygon points=\"182,74 206,74 194,54\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"194\" y=\"71\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1</text><line x1=\"194\" y1=\"54\" x2=\"194\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><circle cx=\"194\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"194\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"207\" y1=\"30\" x2=\"344\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><path d=\"M242,30 L242,96 L278,96\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><rect x=\"280\" y=\"80\" width=\"34\" height=\"32\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"297\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M314,96 L360,96 L360,76\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><polygon points=\"348,74 372,74 360,54\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"360\" y=\"71\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1</text><line x1=\"360\" y1=\"54\" x2=\"360\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><circle cx=\"360\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"360\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"373\" y1=\"30\" x2=\"446\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21a)\"/><text x=\"452\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text></svg>"
    },
    hint: "Mỗi khâu truyền thẳng có hàm truyền $H_i(z) = 1 - z^{-1}$.",
    exp: "Hai khâu FIR mắc nối tiếp cho: $$H(z) = (1 - z^{-1})^2 = 1 - 2z^{-1} + z^{-2}$$ Vì là hệ FIR (chỉ có cực tại $z = 0$ nằm trong đường tròn đơn vị; $h(n) = \\{1, -2, 1\\}$ hữu hạn), hệ thống <b>luôn ổn định BIBO</b>."
  },
  {
    id: "it4172_gk211_d1_c3",
    chapter: 2,
    topic: "Đáp ứng hệ với hàm mũ phức",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 1 · Bài 3) Cho hệ TTBB và nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng của hệ với tín hiệu vào $x(n) = A e^{j\\frac{\\pi}{2}n}$.",
    hint: "Tín hiệu mũ phức là hàm riêng của hệ LTI: $y(n) = H(e^{j\\omega_0}) x(n)$.",
    exp: "Ta có $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5e^{-j\\omega}}$. Thay $\\omega_0 = \\dfrac{\\pi}{2}$: $$H(e^{j\\pi/2}) = \\frac{1}{1 + 0.5j} = \\frac{1 - 0.5j}{1.25} = \\frac{2}{\\sqrt{5}} e^{-j\\arctan(0.5)}$$ Do đó: $$y(n) = \\frac{2A}{\\sqrt{5}} e^{j(\\frac{\\pi}{2}n - \\arctan 0.5)}$$"
  },
  {
    id: "it4172_gk211_d1_c4",
    chapter: 2,
    topic: "Xác định tần số nhiễu bị lọc (Octave)",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 1 · Bài 4) Sử dụng Octave hãy thực hiện các thao tác sau:<br>• Dùng hàm freqz để vẽ đáp ứng biên độ và đáp ứng pha của hệ có PTSP: $y(n) = x(n) - x(n - 1) + x(n - 2)$.<br>• Nếu tín hiệu vào có tần số lấy mẫu $1000\\,\\text{Hz}$, hãy xác định tần số của nhiễu băng hẹp sẽ bị lọc bởi hệ thống này (làm tròn 2 chữ số sau dấu chấm).",
    hint: "Tìm nghiệm $|H(e^{j\\omega})| = 0$ bằng cách giải $1 - e^{-j\\omega} + e^{-j2\\omega} = 0$, rồi đổi sang Hz bằng $f = \\dfrac{\\omega}{2\\pi}F_s$.",
    exp: "Mã Octave: <code>b = [1 -1 1]; a = 1; freqz(b, a, 512, 1000);</code><br>Tìm tần số bị triệt: $1 - e^{-j\\omega} + e^{-j2\\omega} = e^{-j\\omega}(2\\cos\\omega - 1) = 0 \\Rightarrow \\cos\\omega = \\dfrac{1}{2} \\Rightarrow \\omega = \\dfrac{\\pi}{3}$ rad/mẫu.<br>Đổi sang Hz: $$f = \\frac{\\pi/3}{2\\pi} \\times 1000 = \\frac{1000}{6} \\approx 166.67\\,\\text{Hz}$$"
  },
  {
    id: "it4172_gk211_d2_c1",
    chapter: 1,
    topic: "Tích chập với xung dịch",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 2 · Bài 1) Tính tổng chập $x(n)$ và $h(n)$ biết:<br>• $x(n) = \\mathrm{RECT}_3(n)$<br>• $h(n) = u(n) - u(n - 4) + \\delta(n - 2)$",
    hint: "Viết $h(n) = \\{1, 1, 2, 1\\}$ ($0 \\le n \\le 3$) rồi tính tích chập với $x(n) = \\{1, 1, 1\\}$.",
    exp: "Tích chập $\\{1, 1, 1\\} * \\{1, 1, 2, 1\\}$ có chiều dài $3 + 4 - 1 = 6$ trên đoạn $0 \\le n \\le 5$: $$y(n) = \\{1,\\; 2,\\; 4,\\; 4,\\; 3,\\; 1\\}$$"
  },
  {
    id: "it4172_gk211_d2_c2",
    chapter: 3,
    topic: "Hàm truyền và ổn định (khâu hồi tiếp)",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 2 · Bài 2) Tìm hàm truyền đạt và xác định tính ổn định của hệ nhân quả cho bởi sơ đồ khối sau:",
    visual: {
      kind: "raw_svg",
      caption: "Sơ đồ khối gốc Đề GK 20211 · Đề 2 · Bài 2",
      svg: "<svg viewBox=\"0 0 500 130\" width=\"100%\" style=\"max-width:500px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"gk21b\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"var(--ink)\"/></marker></defs><text x=\"16\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"44\" y1=\"30\" x2=\"178\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><path d=\"M76,30 L76,96 L112,96\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><rect x=\"114\" y=\"80\" width=\"34\" height=\"32\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"131\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M148,96 L194,96 L194,76\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><polygon points=\"182,74 206,74 194,54\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"194\" y=\"71\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1</text><line x1=\"194\" y1=\"54\" x2=\"194\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><circle cx=\"194\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"194\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"207\" y1=\"30\" x2=\"260\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><circle cx=\"274\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"274\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"287\" y1=\"30\" x2=\"446\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><path d=\"M380,30 L380,52\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><polygon points=\"368,54 392,54 380,74\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"380\" y=\"67\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1</text><path d=\"M380,74 L380,96 L346,96\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><rect x=\"310\" y=\"80\" width=\"34\" height=\"32\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"327\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M310,96 L274,96 L274,45\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#gk21b)\"/><text x=\"452\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text></svg>"
    },
    hint: "Tách phương trình thành $w(n) = x(n) - x(n-1)$ và $y(n) = w(n) - y(n-1)$.",
    exp: "Biến đổi Z cho $W(z) = (1 - z^{-1})X(z)$ và $Y(z)(1 + z^{-1}) = W(z)$, suy ra: $$H(z) = \\frac{1 - z^{-1}}{1 + z^{-1}} = \\frac{z - 1}{z + 1}$$ Điểm cực duy nhất là $z = -1$ nằm ngay trên đường tròn đơn vị ($|-1| = 1$), do đó hệ thống nhân quả <b>không ổn định BIBO</b>."
  },
  {
    id: "it4172_gk211_d2_c3",
    chapter: 2,
    topic: "Đáp ứng xác lập với nhiều tần số",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 2 · Bài 3) Cho hệ TTBB và nhân quả có $h(n) = (0.5)^n u(n)$. Hãy tính đáp ứng của hệ với tín hiệu vào $x(n) = 10 + 5\\sin\\left(\\dfrac{\\pi}{2}n\\right) + 20\\cos(\\pi n)$.",
    hint: "Tính $H(e^{j\\omega}) = \\dfrac{1}{1 - 0.5e^{-j\\omega}}$ tại ba tần số $\\omega = 0, \\pi/2, \\pi$.",
    exp: "• Tại $\\omega = 0$: $H(0) = \\dfrac{1}{1 - 0.5} = 2$.<br>• Tại $\\omega = \\pi/2$: $H(\\pi/2) = \\dfrac{1}{1 + 0.5j} \\approx 0.8944 e^{-j26.57^\\circ}$.<br>• Tại $\\omega = \\pi$: $H(\\pi) = \\dfrac{1}{1 + 0.5} = \\dfrac{2}{3}$.<br>Kết hợp lại: $$y(n) \\approx 20 + 4.472\\sin\\left(\\frac{\\pi}{2}n - 26.57^\\circ\\right) + \\frac{40}{3}\\cos(\\pi n)$$"
  },
  {
    id: "it4172_gk211_d2_c4",
    chapter: 2,
    topic: "Xác định tần số nhiễu bị lọc (Octave)",
    source: "Đề GK 20211 · Tự luận",
    type: "essay",
    q: "(Đề 2 · Bài 4) Sử dụng Octave hãy thực hiện các thao tác sau:<br>• Dùng hàm freqz để vẽ đáp ứng biên độ và đáp ứng pha của hệ có PTSP: $y(n) = 2x(n) - x(n - 1) + 2x(n - 2)$.<br>• Nếu tín hiệu vào có tần số lấy mẫu $2000\\,\\text{Hz}$, hãy xác định tần số của nhiễu băng hẹp sẽ bị lọc bởi hệ thống này (làm tròn 2 chữ số sau dấu chấm).",
    hint: "Giải phương trình $4\\cos\\omega - 1 = 0$ rồi quy sang Hz.",
    exp: "Mã Octave: <code>b = [2 -1 2]; a = 1; freqz(b, a, 512, 2000);</code><br>Ta có $H(e^{j\\omega}) = e^{-j\\omega}(4\\cos\\omega - 1) = 0 \\Rightarrow \\cos\\omega = 0.25 \\Rightarrow \\omega \\approx 1.3181\\,\\text{rad/mẫu}$.<br>Đổi sang Hz: $$f = \\frac{\\arccos(0.25)}{2\\pi} \\times 2000 \\approx 419.57\\,\\text{Hz}$$"
  },

  // =========================================================================
  // 4. ĐỀ CUỐI KÌ 20202 (60 phút — giữ nguyên tham số MSSV N, M)
  // =========================================================================
  {
    id: "it4172_ck202_b1",
    chapter: 1,
    topic: "Tích chập với tham số N, M",
    source: "Đề CK 20202 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = 2$ nếu MSSV chẵn và $3$ nếu MSSV lẻ; $M = (\\text{chữ số cuối MSSV}) + 1$.<br>Bài 1 (2 điểm). Cho hai tín hiệu:<br>$x_1(n) = N\\delta(n) + M\\,\\mathrm{rect}_3(n - 1)$<br>$x_2(n) = M u(n - 2) - M u(n - 6)$<br>a (1 điểm). Hãy xác định và vẽ hai tín hiệu này.<br>b (1 điểm). Biết $y(n)$ là tổng chập của hai tín hiệu này. Hãy xác định và vẽ tín hiệu $y(n)$.",
    hint: "Liệt kê giá trị của $x_1(n)$ trên $[0, 3]$ và $x_2(n)$ trên $[2, 5]$, sau đó tính tích chập dài $4 + 4 - 1 = 7$ trên $[2, 8]$.",
    exp: "a) Giá trị hai tín hiệu:<br>• $x_1(n) = \\{N,\\; M,\\; M,\\; M\\}$ tại $n = 0, 1, 2, 3$.<br>• $x_2(n) = \\{M,\\; M,\\; M,\\; M\\}$ tại $n = 2, 3, 4, 5$.<br>b) Tích chập $y(n) = x_1(n) * x_2(n)$ chỉ khác $0$ trên đoạn $2 \\le n \\le 8$:<br>• $y(2) = NM$<br>• $y(3) = NM + M^2$<br>• $y(4) = NM + 2M^2$<br>• $y(5) = NM + 3M^2$<br>• $y(6) = 3M^2$<br>• $y(7) = 2M^2$<br>• $y(8) = M^2$"
  },
  {
    id: "it4172_ck202_b2",
    chapter: 3,
    topic: "Biến đổi Z ngược với tham số N, M",
    source: "Đề CK 20202 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = 2$ (MSSV chẵn) hoặc $3$ (MSSV lẻ); $M = (\\text{chữ số cuối MSSV}) + 1$.<br>Bài 2 (2 điểm). Một tín hiệu $x(n)$ có biến đổi Z như sau: $$X(Z) = \\frac{N Z^2 + M Z}{Z^2 - 8Z + 15}$$ Hãy xác định tín hiệu $x(n)$ (giả thiết $x(n)$ nhân quả, hoặc biện luận cả 3 miền hội tụ).",
    hint: "Phân tích mẫu số $Z^2 - 8Z + 15 = (Z - 3)(Z - 5)$ rồi tách $\\dfrac{X(Z)}{Z}$.",
    exp: "Tách phân thức đơn: $$\\frac{X(Z)}{Z} = \\frac{N Z + M}{(Z - 3)(Z - 5)} = \\frac{A}{Z - 3} + \\frac{B}{Z - 5}$$ với $A = -\\dfrac{3N + M}{2}$ và $B = \\dfrac{5N + M}{2}$.<br>Biện luận theo 3 miền hội tụ:<br>• Nếu ROC $|Z| > 5$ (nhân quả): $x(n) = [A \\cdot 3^n + B \\cdot 5^n]u(n)$.<br>• Nếu ROC $3 < |Z| < 5$ (hai phía): $x(n) = A \\cdot 3^n u(n) - B \\cdot 5^n u(-n-1)$.<br>• Nếu ROC $|Z| < 3$ (phản nhân quả): $x(n) = -[A \\cdot 3^n + B \\cdot 5^n]u(-n-1)$."
  },
  {
    id: "it4172_ck202_b3",
    chapter: 3,
    topic: "Biến đổi Z một phía với tham số N, M",
    source: "Đề CK 20202 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = 2$ (MSSV chẵn) hoặc $3$ (MSSV lẻ); $M = (\\text{chữ số cuối MSSV}) + 1$.<br>Bài 3 (2 điểm). Một hệ thống nhân quả được biểu diễn bằng phương trình sai phân: $$y(n) - (N + 1)y(n - 1) = M x(n) + N x(n - 1)$$ Biết $x(n) = u(n)$, $y(-1) = M$ (và $x(-1) = 0$). Sử dụng phép biến đổi Z một phía để xác định:<br>a (1 điểm). Đáp ứng trạng thái không của hệ thống.<br>b (1 điểm). Đáp ứng đầu vào không của hệ thống.",
    hint: "Áp dụng $\\mathcal{Z}^+\\{y(n-1)\\} = z^{-1}Y^+(z) + y(-1)$ để tách $Y^+(z) = Y_{zs}^+(z) + Y_{zi}^+(z)$.",
    exp: "Biến đổi Z một phía cho: $$Y^+(z) = \\underbrace{\\frac{M + N z^{-1}}{(1 - (N+1)z^{-1})(1 - z^{-1})}}_{Y_{zs}^+(z)} + \\underbrace{\\frac{M(N+1)}{1 - (N+1)z^{-1}}}_{Y_{zi}^+(z)}$$<br>a) Đáp ứng trạng thái không: tách phân thức đơn cho: $$y_{zs}(n) = \\left[\\frac{M(N+1) + N}{N}(N+1)^n - \\frac{M + N}{N}\\right]u(n)$$<br>b) Đáp ứng đầu vào không: $$y_{zi}(n) = M(N + 1)^{n+1}u(n)$$"
  },
  {
    id: "it4172_ck202_b4",
    chapter: 4,
    topic: "Phân tích bộ lọc FIR với tham số N, M",
    source: "Đề CK 20202 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = 2$ (MSSV chẵn) hoặc $3$ (MSSV lẻ); $M = (\\text{chữ số cuối MSSV}) + 1$.<br>Bài 4 (4 điểm). Một bộ lọc FIR có đáp ứng xung: $$h(n) = M \\cdot (-1)^{n+N} \\cdot \\mathrm{rect}_3(n)$$ a (0,5 điểm). Hãy vẽ đáp ứng xung $h(n)$.<br>b (0,5 điểm). Xác định phương trình sai phân của bộ lọc.<br>c (0,5 điểm). Xác định thời gian trễ theo mẫu, thời gian trễ theo giây của bộ lọc.<br>d (1 điểm). Xác định và vẽ đáp ứng biên độ của bộ lọc.<br>e (1 điểm). Xác định và vẽ đáp ứng pha của bộ lọc.<br>f (0,5 điểm). Nhận xét tính chất của bộ lọc.",
    hint: "Vì $N \\in \\{2, 3\\}$, đặt $s = (-1)^N \\in \\{+1, -1\\}$, ta có $h(n) = s M \\{1, -1, 1\\}$ là FIR loại I ($N_{\\text{FIR}} = 3$, đối xứng).",
    exp: "Đặt $s = (-1)^N$ ($s = 1$ nếu $N=2$, $s = -1$ nếu $N=3$).<br>a) $h(n) = \\{sM,\\; -sM,\\; sM\\}$ tại $n = 0, 1, 2$.<br>b) PTSP: $y(n) = sM[x(n) - x(n-1) + x(n-2)]$.<br>c) Thời gian trễ theo mẫu: $\\tau = (3 - 1)/2 = 1$ mẫu; theo giây: $T_d = 1 \\cdot T_s = 1/F_s$ giây.<br>d) Đáp ứng tần số: $$H(e^{j\\omega}) = sM e^{-j\\omega}(2\\cos\\omega - 1)$$ Suy ra $|H(\\omega)| = M|2\\cos\\omega - 1|$, triệt tại $\\omega = \\pm \\pi/3$, đạt $M$ tại $\\omega = 0$ và cực đại $3M$ tại $\\omega = \\pm \\pi$.<br>e) Pha tuyến tính từng đoạn: bằng $-\\omega$ (khi $s(2\\cos\\omega - 1) > 0$) và nhảy $\\pm \\pi$ khi biểu thức thực đổi dấu tại $\\omega = \\pm \\pi/3$.<br>f) Nhận xét: là <b>bộ lọc FIR pha tuyến tính loại I</b>, có xu hướng <b>thông cao / chắn dải quanh $\\omega = \\pi/3$</b>."
  },

  // =========================================================================
  // 5. ĐỀ CUỐI KÌ 20211 (8 slide PDF)
  // =========================================================================
  {
    id: "it4172_ck211_c1",
    chapter: 1,
    topic: "Đáp ứng xung hệ ghép hỗn hợp",
    source: "Đề CK 20211 · Tự luận",
    type: "essay",
    q: "(Câu 1 · 2.5đ) Hãy tính và vẽ đáp ứng xung $h(n)$ của hệ cho bởi sơ đồ sau:<br>$h_1(n) = \\delta(n + 1)$<br>$h_2(n) = \\mathrm{RECT}_3(n - 1)$<br>$h_3(n) = u(n - 1) - u(n - 5)$<br>$h_4(n) = \\delta(n - 2) + \\delta(n - 3)$",
    visual: { kind: "ck211_b1" },
    hint: "Lưu ý sơ đồ gốc PDF (tr.2) mắc nhánh trên gồm $h_1(n)$ nối tiếp $h_2(n)$, song song nhánh dưới $h_3(n)$, sau đó nối tiếp $h_4(n)$.",
    exp: "Theo đúng <b>sơ đồ đề thi gốc (trang 2 PDF)</b>: nhánh trên $h_1 * h_2$ song song nhánh dưới $h_3$, rồi nối tiếp $h_4$:<br>• $h_1(n) * h_2(n) = \\delta(n+1) * \\mathrm{RECT}_3(n-1) = \\mathrm{RECT}_3(n) = \\{1, 1, 1\\}$ tại $n = 0, 1, 2$.<br>• $h_3(n) = u(n-1) - u(n-5) = \\{1, 1, 1, 1\\}$ tại $n = 1, 2, 3, 4$.<br>• $h_{123}(n) = (h_1 * h_2) + h_3 = \\{0:1,\\; 1:2,\\; 2:2,\\; 3:1,\\; 4:1\\}$.<br>• Tích chập với $h_4(n) = \\delta(n-2) + \\delta(n-3)$ cho đáp ứng xung trên $2 \\le n \\le 7$: $$h(n) = \\{2:1,\\; 3:3,\\; 4:4,\\; 5:3,\\; 6:2,\\; 7:1\\}$$"
  },
  {
    id: "it4172_ck211_c2",
    chapter: 3,
    topic: "Phân tích hệ TTBB từ sơ đồ khối dạng I",
    source: "Đề CK 20211 · Tự luận",
    type: "essay",
    q: "(Câu 2 · 2.5đ) Cho hệ TTBB và nhân quả có sơ đồ như hình vẽ:<br>• Xác định PTSP của hệ.<br>• Tìm $h(n)$ của hệ.<br>• Vẽ các điểm cực (x) và điểm không (o) của hệ trên mặt phẳng phức thể hiện vị trí của các cực và không so với đường tròn đơn vị.<br>• Hệ có ổn định không? Vì sao?",
    visual: {
      kind: "raw_svg",
      caption: "Sơ đồ khối gốc Đề CK 20211 · Câu 2 (Dạng trực tiếp I)",
      svg: "<svg viewBox=\"0 0 520 180\" width=\"100%\" style=\"max-width:520px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><defs><marker id=\"ck21a\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"var(--ink)\"/></marker></defs><text x=\"16\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text><line x1=\"44\" y1=\"30\" x2=\"164\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><path d=\"M80,30 L80,58\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><rect x=\"64\" y=\"60\" width=\"32\" height=\"28\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"80\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M80,88 L80,116 L124,116\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><polygon points=\"126,104 126,128 148,116\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"134\" y=\"100\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1</text><path d=\"M148,116 L178,116 L178,44\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><circle cx=\"178\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"178\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"191\" y1=\"30\" x2=\"328\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><circle cx=\"342\" cy=\"30\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"342\" y=\"35\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"355\" y1=\"30\" x2=\"474\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><text x=\"480\" y=\"34\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text><path d=\"M428,30 L428,58\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><rect x=\"412\" y=\"60\" width=\"32\" height=\"28\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"428\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M428,88 L428,112\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><rect x=\"412\" y=\"114\" width=\"32\" height=\"28\" rx=\"4\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"428\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"var(--ink)\">D</text><path d=\"M428,98 L398,98\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><polygon points=\"396,86 396,110 374,98\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"385\" y=\"82\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">5/6</text><path d=\"M374,98 L356,98\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><path d=\"M428,142 L428,156 L398,156\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><polygon points=\"396,144 396,168 374,156\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"385\" y=\"140\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">-1/6</text><path d=\"M374,156 L356,156\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><circle cx=\"342\" cy=\"98\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"342\" y=\"103\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><circle cx=\"342\" cy=\"156\" r=\"13\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"342\" y=\"161\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ink)\">+</text><line x1=\"342\" y1=\"143\" x2=\"342\" y2=\"112\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/><line x1=\"342\" y1=\"85\" x2=\"342\" y2=\"44\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#ck21a)\"/></svg>"
    },
    hint: "Đọc trực tiếp các nhánh hồi tiếp $+\\frac{5}{6}y(n-1) - \\frac{1}{6}y(n-2)$ và truyền thẳng $x(n) - x(n-1)$.",
    exp: "• PTSP: $y(n) = \\frac{5}{6}y(n-1) - \\frac{1}{6}y(n-2) + x(n) - x(n-1)$, tức $y(n) - \\frac{5}{6}y(n-1) + \\frac{1}{6}y(n-2) = x(n) - x(n-1)$.<br>• Hàm truyền đạt: $$H(z) = \\frac{1 - z^{-1}}{1 - \\frac{5}{6}z^{-1} + \\frac{1}{6}z^{-2}} = \\frac{z(z - 1)}{(z - \\frac{1}{2})(z - \\frac{1}{3})}$$<br>• Đáp ứng xung: tách phân thức cho $H(z) = \\dfrac{-3}{1 - \\frac{1}{2}z^{-1}} + \\dfrac{4}{1 - \\frac{1}{3}z^{-1}}$, suy ra: $$h(n) = \\left[-3\\left(\\frac{1}{2}\\right)^n + 4\\left(\\frac{1}{3}\\right)^n\\right]u(n)$$<br>• Điểm không (o): $z = 0$ và $z = 1$. Điểm cực (x): $z = 1/2$ và $z = 1/3$.<br>• Hệ thống <b>ổn định BIBO</b> vì cả hai điểm cực $1/2$ và $1/3$ đều nằm bên trong đường tròn đơn vị."
  },
  {
    id: "it4172_ck211_c3",
    chapter: 2,
    topic: "Phổ biên độ và pha của xung chữ nhật dịch",
    source: "Đề CK 20211 · Tự luận",
    type: "essay",
    q: "(Câu 3 · 2.5đ) Tính và vẽ phổ biên độ và phổ pha của tín hiệu $x(n) = \\mathrm{RECT}_N(n - k)$, trong đó:<br>• $N = 2$ nếu MSSV chẵn và $N = 3$ nếu MSSV lẻ.<br>• $k$ là chữ số cuối cùng của MSSV.<br>(Chú ý: tính và vẽ đồ thị trên giấy; không dùng Octave.)",
    hint: "Dùng tính chất dịch thời gian của DTFT: $\\mathcal{F}\\{\\mathrm{RECT}_N(n - k)\\} = e^{-j\\omega k}\\mathcal{F}\\{\\mathrm{RECT}_N(n)\\}$.",
    exp: "Biến đổi DTFT của $x(n) = \\mathrm{RECT}_N(n - k)$ là: $$X(e^{j\\omega}) = e^{-j\\omega(k + \\frac{N-1}{2})}\\frac{\\sin(\\omega N/2)}{\\sin(\\omega/2)}$$<br>• Với $N = 2$: $X(e^{j\\omega}) = 2\\cos(\\omega/2)e^{-j\\omega(k + 0.5)}$. Biên độ $|X(\\omega)| = 2|\\cos(\\omega/2)|$, pha $-\\omega(k + 0.5)$ trên $(-\\pi, \\pi)$.<br>• Với $N = 3$: $X(e^{j\\omega}) = (1 + 2\\cos\\omega)e^{-j\\omega(k + 1)}$. Biên độ $|X(\\omega)| = |1 + 2\\cos\\omega|$ (bằng $0$ tại $\\omega = \\pm 2\\pi/3$), pha $-\\omega(k + 1)$ khi $1 + 2\\cos\\omega > 0$ và cộng thêm $\\pi$ khi $2\\pi/3 < |\\omega| \\le \\pi$."
  },
  {
    id: "it4172_ck211_c4",
    chapter: 4,
    topic: "Thiết kế bộ lọc thông thấp bằng Octave",
    source: "Đề CK 20211 · Tự luận",
    type: "essay",
    q: "(Câu 4 · 1đ) Dùng Octave viết mã thực hiện:<br>• Sinh 1 giây tín hiệu sine $10\\,\\text{Hz}$ và $50\\,\\text{Hz}$ với $F_s = 1000\\,\\text{Hz}$ (0.5đ).<br>• Viết công thức đáp ứng xung $h(n)$ của bộ lọc thông thấp lý tưởng tần số cắt $30\\,\\text{Hz}$ (0.5đ).<br>• Đáp ứng xung thực tế $h^*(n) = h(n - N/2) \\cdot \\mathrm{RECT}_N(n)$ với $N = 50(\\text{chữ số cuối MSSV} + 1)$ (0.5đ), lưu ý dùng <code>./</code> và gán $h(N/2) = \\omega_c/\\pi$.<br>• Lọc và vẽ tín hiệu đầu ra (0.5đ).",
    hint: "Tần số cắt chuẩn hóa $\\omega_c = \\dfrac{2\\pi f_c}{F_s} = \\dfrac{2\\pi \\cdot 30}{1000} = 0.06\\pi$.",
    exp: "Các bước chính trong Octave:<br>1. <code>Fs = 1000; t = 0:1/Fs:1-1/Fs; x1 = sin(2*pi*10*t); x2 = sin(2*pi*50*t);</code><br>2. <code>wc = 2*pi*30/Fs;</code> (tức $0.06\\pi$ rad/mẫu). Với $N = 50(d_{\\text{cuối}} + 1)$: <code>n = 0:N-1; h = sin(wc*(n-N/2)) ./ (pi*(n-N/2)); h(N/2+1) = wc/pi;</code> (chú ý chỉ số Octave bắt đầu từ 1).<br>3. Lọc bằng tích chập: <code>y1 = conv(x1, h); y2 = conv(x2, h);</code> Tín hiệu $10\\,\\text{Hz}$ đi qua gần nguyên vẹn, tín hiệu $50\\,\\text{Hz}$ bị suy giảm mạnh."
  },
  {
    id: "it4172_ck211_c5",
    chapter: 4,
    topic: "Chứng minh tính chất pha tuyến tính",
    source: "Đề CK 20211 · Tự luận",
    type: "essay",
    q: "(Câu 5 · +1đ thưởng) Hãy chứng minh: Nếu bộ lọc FIR có pha tuyến tính thì độ lệch pha giữa các tần số ở đầu vào không thay đổi khi đi qua bộ lọc.",
    hint: "Với $\\phi(\\omega) = -\\alpha\\omega$, xét hai thành phần tần số $\\omega_1, \\omega_2$ bị dịch thời gian cùng một lượng $\\tau = \\alpha$ mẫu.",
    exp: "Giả sử đáp ứng pha của bộ lọc là $\\phi(\\omega) = -\\alpha\\omega$ với hằng số $\\alpha = (N - 1)/2$. Với hai thành phần điều hòa $\\cos(\\omega_1 n + \\theta_1)$ và $\\cos(\\omega_2 n + \\theta_2)$ tại đầu vào, đầu ra lần lượt là: $$y_1(n) = |H(\\omega_1)|\\cos[\\omega_1(n - \\alpha) + \\theta_1], \\quad y_2(n) = |H(\\omega_2)|\\cos[\\omega_2(n - \\alpha) + \\theta_2]$$ Cả hai thành phần đều bị trễ cùng một lượng thời gian $\\tau = \\alpha$ mẫu nên quan hệ pha tương đối (méo pha/trễ nhóm) không bị biến dạng."
  },

  // =========================================================================
  // 6. ĐỀ CUỐI KÌ 20221 (2 trang scan — giữ nguyên N, M & lỗi đánh số a, b, d)
  // =========================================================================
  {
    id: "it4172_ck221_c1",
    chapter: 3,
    topic: "Tích chập rời rạc & biến đổi Z với tham số N, M",
    source: "Đề CK 20221 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = \\text{Số dư}(\\text{STT}/10) + 1$; $M = \\text{Số dư}(\\text{STT}/8) + 1$.<br>Câu 1 (4 điểm).<br>a (2 điểm). Tính tổng chập của hai tín hiệu sau:<br>$x_1(n) = \\mathrm{rect}_3(n - N)$ và $x_2(n) = \\delta(n) + 2\\delta(n - 2)$.<br>b (2 điểm). Tính tổng chập của hai tín hiệu sau (dùng biến đổi Z):<br>$x_1(n) = N^{n+1}u(n)$ và $x_2(n) = (N + 1)^n u(n - 1)$.",
    hint: "Câu a: dùng tính chất $x_1(n) * [\\delta(n) + 2\\delta(n-2)] = x_1(n) + 2x_1(n-2)$. Câu b: đổi về miền Z rồi tách phân thức đơn.",
    exp: "a) Ta có $y_a(n) = x_1(n) + 2x_1(n - 2) = \\mathrm{rect}_3(n - N) + 2\\,\\mathrm{rect}_3(n - N - 2)$, chỉ khác $0$ trên $[N,\\; N + 4]$: $$y_a(n) = \\{N:1,\\; N+1:1,\\; N+2:3,\\; N+3:2,\\; N+4:2\\}$$<br>b) Biến đổi Z từng tín hiệu:<br>• $X_1(z) = \\dfrac{N}{1 - Nz^{-1}}$ ($|z| > N$).<br>• $X_2(z) = (N+1)z^{-1}\\dfrac{1}{1 - (N+1)z^{-1}}$ ($|z| > N+1$).<br>Tích trên miền Z ($|z| > N + 1$): $$Y_b(z) = \\frac{N(N+1)z^{-1}}{(1 - Nz^{-1})(1 - (N+1)z^{-1})} = N(N+1)z^{-1}\\left[\\frac{N+1}{1 - (N+1)z^{-1}} - \\frac{N}{1 - Nz^{-1}}\\right]$$ Biến đổi Z ngược cho: $$y_b(n) = N(N+1)\\left[(N+1)^n - N^n\\right]u(n - 1)$$"
  },
  {
    id: "it4172_ck221_c2",
    chapter: 3,
    topic: "Đáp ứng xung, ổn định & sơ đồ hệ bậc 1",
    source: "Đề CK 20221 · Tự luận",
    type: "essay",
    q: "Tham số đề thi: $N = \\text{Số dư}(\\text{STT}/10) + 1$; $M = \\text{Số dư}(\\text{STT}/8) + 1$.<br>Câu 2 (3 điểm). Một hệ thống nhân quả biểu diễn bằng phương trình sai phân sau: $$y(n) - \\left(\\frac{N}{N + M}\\right)y(n - 1) = N x(n) + M x(n - 1)$$ a (1 điểm). Hãy xác định đáp ứng xung $h(n)$ của hệ thống này.<br>b (1 điểm). Xác định tính ổn định của hệ thống.<br>d (1 điểm). Vẽ sơ đồ thực hiện hệ. (Giữ nguyên đánh số gốc a, b, d trong đề thi.)",
    hint: "Tách $H(z) = \\dfrac{N + M z^{-1}}{1 - a z^{-1}}$ với $a = \\dfrac{N}{N + M}$. Chú ý $0 < a < 1$ với mọi $N, M \\ge 1$.",
    exp: "Đặt $a = \\dfrac{N}{N + M}$.<br>a) Hàm truyền đạt: $$H(z) = \\frac{N}{1 - az^{-1}} + \\frac{Mz^{-1}}{1 - az^{-1}}$$ Biến đổi Z ngược cho đáp ứng xung nhân quả: $$h(n) = N a^n u(n) + M a^{n-1} u(n - 1)$$<br>b) Vì $N, M \\ge 1$, cực duy nhất $z_p = a = \\dfrac{N}{N + M}$ luôn thỏa mãn $0 < z_p < 1$ (nằm bên trong đường tròn đơn vị). Vậy hệ thống nhân quả <b>luôn ổn định BIBO</b>.<br>d) Sơ đồ dạng trực tiếp II (1 khâu trễ $D$): $w(n) = x(n) + a w(n - 1)$ và $y(n) = N w(n) + M w(n - 1)$."
  },
  {
    id: "it4172_ck221_c3",
    chapter: 4,
    topic: "Thiết kế bộ lọc lý tưởng từ phổ",
    source: "Đề CK 20221 · Tự luận",
    type: "essay",
    q: "Câu 3 (3 điểm). Cho một tín hiệu rời rạc tạo ra từ quá trình lấy mẫu với tần số lấy mẫu $F_s = 16000\\,\\text{Hz}$ có phổ biểu diễn ở hình (phổ nhiễu bắt đầu từ $4000\\,\\text{Hz}$ đến $8000\\,\\text{Hz}$, búp chính của nhiễu từ $5500\\,\\text{Hz}$ đến $6500\\,\\text{Hz}$ quanh $6000\\,\\text{Hz}$):<br>a (2 điểm). Tính đáp ứng xung của bộ lọc lý tưởng để <b>loại bỏ</b> thành phần nhiễu khỏi tín hiệu.<br>b (1 điểm). Tính đáp ứng xung của bộ lọc lý tưởng để <b>chỉ giữ lại</b> búp chính của phổ nhiễu với độ rộng $1000\\,\\text{Hz}$ (từ $5500\\,\\text{Hz}$ đến $6500\\,\\text{Hz}$).",
    visual: {
      kind: "raw_svg",
      caption: "Lược đồ phổ gốc Đề CK 20221 · Câu 3 (Fs = 16000 Hz, nhiễu ≥ 4000 Hz)",
      svg: "<svg viewBox=\"0 0 500 150\" width=\"100%\" style=\"max-width:500px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"32\" y1=\"122\" x2=\"478\" y2=\"122\" stroke=\"var(--svg-axis)\" stroke-width=\"1.4\"/><path d=\"M32,32 Q90,90 140,104 T255,112 L255,122 L32,122 Z\" fill=\"var(--acc)\" opacity=\"0.3\"/><rect x=\"255\" y=\"26\" width=\"223\" height=\"96\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/><text x=\"366\" y=\"21\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">Phổ của nhiễu (4000–8000 Hz)</text><path d=\"M255,122 Q272,102 288,122 Q301,96 314,122 Q326,88 339,122 Q367,44 395,122 Q410,86 425,122 Q440,96 454,122 Q466,102 478,122 Z\" fill=\"var(--mute)\" opacity=\"0.55\"/><text x=\"32\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">0</text><text x=\"144\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">2000</text><text x=\"255\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"var(--ink)\">4000</text><text x=\"339\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">5500</text><text x=\"367\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" fill=\"var(--ink)\">6000</text><text x=\"395\" y=\"138\" text-anchor=\"middle\" font-size=\"9\" fill=\"var(--mute)\">6500</text><text x=\"476\" y=\"138\" text-anchor=\"end\" font-size=\"9\" fill=\"var(--mute)\">8000 Hz</text></svg>"
    },
    hint: "Đổi tần số Hz sang tần số góc rời rạc bằng công thức $\\omega = \\dfrac{2\\pi f}{F_s}$ với $F_s = 16000\\,\\text{Hz}$.",
    exp: "a) Để loại bỏ nhiễu ($f \\ge 4000\\,\\text{Hz}$), dùng bộ lọc thông thấp lý tưởng với tần số cắt $f_c = 4000\\,\\text{Hz} \\Rightarrow \\omega_c = \\dfrac{2\\pi \\cdot 4000}{16000} = \\dfrac{\\pi}{2}$. Đáp ứng xung pha không là: $$h_a(n) = \\begin{cases} \\dfrac{1}{2}, & n = 0 \\\\ \\dfrac{\\sin(\\pi n/2)}{\\pi n}, & n \\ne 0 \\end{cases}$$<br>b) Để chỉ giữ búp chính nhiễu ($5500$ đến $6500\\,\\text{Hz}$), đổi sang radian: $\\omega_{c1} = \\dfrac{2\\pi \\cdot 5500}{16000} = \\dfrac{11\\pi}{16}$ và $\\omega_{c2} = \\dfrac{2\\pi \\cdot 6500}{16000} = \\dfrac{13\\pi}{16}$. Đáp ứng xung bộ lọc thông dải lý tưởng pha không là: $$h_b(n) = \\begin{cases} \\dfrac{1}{8}, & n = 0 \\\\ \\dfrac{\\sin(13\\pi n/16) - \\sin(11\\pi n/16)}{\\pi n}, & n \\ne 0 \\end{cases}$$"
  }
];
