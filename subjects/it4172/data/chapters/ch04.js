window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.chapterQuestions = window.STUDY_HUB_IT4172_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4172_DATA.chapterQuestions[4] = [
  {
    id: "it4172_ch04_001",
    chapter: 4,
    topic: "Điều kiện pha tuyến tính FIR",
    source: "Tổng hợp Bài 14–22 · Bài 19 BT 1–4",
    type: "essay",
    q: "Chứng minh điều kiện pha tuyến tính $$\\sum_{n=0}^{N-1} h(n)\\sin(\\omega(n - \\alpha) + \\beta) = 0$$ với mọi $\\omega$ (trong đó $\\alpha = (N-1)/2$) cho cả 4 trường hợp:<br>(1) Loại 1: $h$ đối xứng, $$N = 5,\\; \\alpha = 2,\\; \\beta = 0$$<br>(2) Loại 2: $h$ đối xứng, $$N = 6,\\; \\alpha = 2.5,\\; \\beta = 0$$<br>(3) Loại 3: $h$ phản đối xứng, $$N = 5,\\; \\alpha = 2,\\; \\beta = \\pi/2$$<br>(4) Loại 4: $h$ phản đối xứng, $$N = 6,\\; \\alpha = 2.5,\\; \\beta = \\pi/2$$",
    hint: "Ghép từng cặp chỉ số đối xứng $n$ và $N - 1 - n$, rồi dùng tính lẻ của hàm $\\sin$ và tính chẵn của hàm $\\cos$.",
    exp: "Vì $(N - 1 - n) - \\alpha = -(n - \\alpha)$, ghép cặp cho:<br>• Loại 1 ($h(0)=h(4), h(1)=h(3)$): $h(0)[\\sin(-2\\omega)+\\sin 2\\omega] + h(1)[\\sin(-\\omega)+\\sin\\omega] + h(2)\\sin 0 = 0$.<br>• Loại 2 ($h(0)=h(5), h(1)=h(4), h(2)=h(3)$): từng cặp $h(n)[\\sin(-u)+\\sin u] = 0$.<br>• Loại 3 ($h(0)=-h(4), h(1)=-h(3), h(2)=0$): với $\\beta = \\pi/2$, $\\sin(\\omega(n-2)+\\pi/2) = \\cos(\\omega(n-2))$, ghép cặp $[h(0)+h(4)]\\cos 2\\omega + [h(1)+h(3)]\\cos\\omega + h(2) = 0$.<br>• Loại 4 ($h(0)=-h(5), h(1)=-h(4), h(2)=-h(3)$): tương tự, $[h(0)+h(5)]\\cos 2.5\\omega + [h(1)+h(4)]\\cos 1.5\\omega + [h(2)+h(3)]\\cos 0.5\\omega = 0$."
  },
  {
    id: "it4172_ch04_002",
    chapter: 4,
    topic: "Ứng dụng 4 loại bộ lọc FIR pha tuyến tính",
    source: "Tổng hợp Bài 14–22 · Bài 20 BT 1",
    type: "mc",
    q: "Bộ lọc FIR pha tuyến tính <b>loại IV</b> (phản đối xứng, chiều dài $N$ chẵn) phù hợp nhất để thiết kế loại bộ lọc nào?",
    opts: [
      "Thông cao và thông dải.",
      "Thông thấp và chắn dải.",
      "Thông thấp và thông dải.",
      "Chỉ phù hợp với thông thấp."
    ],
    ans: 0,
    hint: "Tính $H(e^{j\\omega})$ tại $\\omega = 0$ và $\\omega = \\pi$ với $h(n) = -h(N-1-n)$, $N$ chẵn.",
    exp: "Với loại IV, $H(e^{j\\omega}) = j e^{-j\\omega\\alpha} \\sum_{n=0}^{N/2-1} 2h(n)\\sin(\\omega(\\alpha - n))$. Tại $\\omega = 0$, $H(0) = 0$ bị ép nên không dùng được cho thông thấp hay chắn dải; tại $\\omega = \\pi$, $H(\\pi) \\ne 0$ nói chung. Do đó nó phù hợp cho <b>Thông cao và thông dải.</b>"
  },
  {
    id: "it4172_ch04_003",
    chapter: 4,
    topic: "Nhận diện 4 loại FIR từ h(n)",
    source: "Tổng hợp Bài 14–22 · Bài 20 BT 2",
    type: "ms",
    q: "Cho bốn đáp ứng xung: (a) $\\{1, 1, 1, 1, 1\\}$, (b) $\\{1, 1, 1, 1, 1, 1\\}$, (c) $\\{1, 0, -1\\}$, (d) $\\{1, -1\\}$. Chọn các phát biểu <b>đúng</b>:",
    opts: [
      "Đáp ứng xung (a) là FIR loại I có $|H(0)| = 5$ và $|H(\\pi)| = 1$.",
      "Đáp ứng xung (b) là FIR loại II luôn có $H(\\pi) = 0$.",
      "Đáp ứng xung (c) là FIR loại III luôn có $H(0) = H(\\pi) = 0$.",
      "Đáp ứng xung (d) là FIR loại I dùng cho lọc thông thấp."
    ],
    ans: [0, 1, 2],
    hint: "Kiểm tra tính đối xứng/phản đối xứng và tính chẵn/lẻ của chiều dài $N$.",
    exp: "(a) Loại I ($N=5$, đối xứng): $H(0)=5, H(\\pi)=1-1+1-1+1=1$. (b) Loại II ($N=6$, đối xứng): $H(\\pi)=0$. (c) Loại III ($N=3$, phản đối xứng): $H(0)=H(\\pi)=0$. Còn (d) $\\{1, -1\\}$ là loại IV ($N=2$, phản đối xứng, lọc thông cao/vi phân), không phải loại I."
  },
  {
    id: "it4172_ch04_004",
    chapter: 4,
    topic: "Thiết kế FIR bằng phương pháp cửa sổ",
    source: "Tổng hợp Bài 14–22 · Bài 21 BT 2",
    type: "mc",
    q: "Cần thiết kế bộ lọc thông thấp FIR có: $$\\omega_p = 0.2\\pi,\\; R_p = 0.25\\,\\text{dB},\\; \\omega_s = 0.3\\pi,\\; A_s = 50\\,\\text{dB}$$ Theo bảng thông số cửa sổ chuẩn, nên chọn cửa sổ tối thiểu nào và chiều dài $N$ (lấy lẻ) theo công thức bảng slide?",
    opts: [
      "Cửa sổ Hamming với $N = 81$.",
      "Cửa sổ Hanning với $N = 81$.",
      "Cửa sổ Rectangular với $N = 41$.",
      "Cửa sổ Blackman với $N = 121$."
    ],
    ans: 0,
    hint: "Suy giảm dải chắn: Rectangular ~21 dB, Bartlett ~25 dB, Hanning ~44 dB, Hamming ~53 dB, Blackman ~74 dB. Độ rộng búp chính Hamming theo slide là $8\\pi/M$.",
    exp: "Vì $A_s = 50\\,\\text{dB}$ nên Hanning ($44\\,\\text{dB}$) không đủ, phải chọn Hamming ($53\\,\\text{dB}$). Độ rộng dải chuyển tiếp $\\Delta\\omega = 0.3\\pi - 0.2\\pi = 0.1\\pi$. Theo công thức bảng slide $\\dfrac{8\\pi}{M} \\le 0.1\\pi \\Rightarrow M \\ge 80$, chọn lẻ $N = 81$ (công thức chính xác $6.6\\pi/M$ cho $N = 67$). Đáp án đúng là <b>Cửa sổ Hamming với $N = 81$.</b>"
  },
  {
    id: "it4172_ch04_005",
    chapter: 4,
    topic: "Thiết kế FIR thông dải bằng cửa sổ Blackman",
    source: "Tổng hợp Bài 14–22 · Bài 21 BT 1",
    type: "essay",
    q: "Thiết kế bộ lọc thông dải FIR pha tuyến tính thỏa mãn: $$\\omega_{1s} = 0.2\\pi,\\; \\omega_{1p} = 0.35\\pi,\\; \\omega_{2p} = 0.65\\pi,\\; \\omega_{2s} = 0.8\\pi,\\; R_p = 1\\,\\text{dB},\\; A_s = 60\\,\\text{dB}$$",
    hint: "Chọn cửa sổ có suy giảm dải chắn $\\ge 60\\,\\text{dB}$ (Blackman: $74\\,\\text{dB}$), tính $\\Delta\\omega$, $\\omega_{c1}, \\omega_{c2}$ và viết công thức $h(n) = h_d(n - \\alpha)w(n)$.",
    exp: "1. Yêu cầu $A_s = 60\\,\\text{dB} > 53\\,\\text{dB}$ (Hamming), nên chọn cửa sổ <b>Blackman</b> ($74\\,\\text{dB}$).<br>2. Dải chuyển tiếp $\\Delta\\omega = 0.35\\pi - 0.2\\pi = 0.15\\pi$. Theo bảng slide: $12\\pi/M \\le 0.15\\pi \\Rightarrow M \\ge 80$, lấy lẻ $M = 81$ ($\\alpha = 40$). Theo công thức chính xác $11\\pi/M \\Rightarrow M = 75$ ($\\alpha = 37$).<br>3. Tần số cắt trung bình: $\\omega_{c1} = 0.275\\pi$, $\\omega_{c2} = 0.725\\pi$.<br>4. Đáp ứng xung (với $M = 75, \\alpha = 37$): $$h(n) = \\frac{\\sin(0.725\\pi(n-37)) - \\sin(0.275\\pi(n-37))}{\\pi(n-37)}\\left[0.42 - 0.5\\cos\\frac{2\\pi n}{74} + 0.08\\cos\\frac{4\\pi n}{74}\\right]$$ với $h(37) = (0.725 - 0.275) = 0.45$."
  },
  {
    id: "it4172_ch04_006",
    chapter: 4,
    topic: "Đáp ứng tần số bộ lọc IIR bậc 1",
    source: "Lecture Notes · Ch.4.4.7 Bài tập 1 (tr.134) · Bài 22 BT 1",
    type: "sa",
    q: "Cho bộ lọc số IIR nhân quả có phương trình sai phân $y(n) + 2y(n-1) = x(n) - x(n-1)$. Tính giá trị biểu thức biên độ hình thức $|H(e^{j\\omega})|$ tại $\\omega = \\dfrac{\\pi}{2}$ (làm tròn 3 chữ số thập phân).",
    ans: 0.632,
    tol: 0.01,
    unit: "",
    disp: "0.632",
    hint: "Thay $z = e^{j\\pi/2} = j$ vào $H(z) = \\dfrac{1 - z^{-1}}{1 + 2z^{-1}}$ và lưu ý kiểm tra tính ổn định.",
    exp: "Tại $\\omega = \\pi/2$: $$H(e^{j\\pi/2}) = \\frac{1 - (-j)}{1 + 2(-j)} = \\frac{1 + j}{1 - 2j} \\implies |H(e^{j\\pi/2})| = \\frac{\\sqrt{2}}{\\sqrt{5}} \\approx 0.632$$ Lưu ý: hệ nhân quả này có cực $z = -2$ nằm ngoài đường tròn đơn vị nên <b>không ổn định</b>; $H(e^{j\\omega})$ chỉ mang ý nghĩa hình thức."
  },
  {
    id: "it4172_ch04_007",
    chapter: 4,
    topic: "Thiết kế IIR bất biến xung",
    source: "Lecture Notes · Ch.4.4.7 Bài tập 2 (tr.134) · Bài 22 BT 2",
    type: "essay",
    q: "Cho bộ lọc tương tự $H(s) = \\dfrac{1}{(s+1)(s+2)}$. Tìm hàm truyền đạt $H(z)$ và phương trình sai phân của bộ lọc số tương ứng bằng phương pháp bất biến xung (lấy $T_s = 1\\,\\text{s}$).",
    hint: "Phân tích $H(s) = \\dfrac{1}{s+1} - \\dfrac{1}{s+2}$, rồi ánh xạ $\\dfrac{1}{s - s_p} \\to \\dfrac{1}{1 - e^{s_p T_s}z^{-1}}$.",
    exp: "1. Tách phân thức: $H(s) = \\dfrac{1}{s+1} - \\dfrac{1}{s+2}$.<br>2. Ánh xạ bất biến xung: $$H(z) = \\frac{1}{1 - e^{-T_s}z^{-1}} - \\frac{1}{1 - e^{-2T_s}z^{-1}} = \\frac{(e^{-T_s} - e^{-2T_s})z^{-1}}{1 - (e^{-T_s} + e^{-2T_s})z^{-1} + e^{-3T_s}z^{-2}}$$<br>3. Với $T_s = 1$: $H(z) \\approx \\dfrac{0.2325 z^{-1}}{1 - 0.5032 z^{-1} + 0.0498 z^{-2}}$.<br>4. Hai cực $z = e^{-1} \\approx 0.368$ và $e^{-2} \\approx 0.135$ đều nằm trong đường tròn đơn vị nên ổn định. PTSP: $y(n) = 0.5032y(n-1) - 0.0498y(n-2) + 0.2325x(n-1)$."
  },
  {
    id: "it4172_ch04_008",
    chapter: 4,
    topic: "Bậc bộ lọc tương tự Butterworth",
    source: "Lecture Notes · Ch.4.4.7 Bài tập 3 (tr.135) · Bài 22 BT 3",
    type: "sa",
    q: "Tổng hợp bộ lọc số thông thấp từ bộ lọc tương tự Butterworth bằng phương pháp bất biến xung với chỉ tiêu: $$\\delta_1 = \\delta_2 = 0.1,\\; \\omega_p = 0.1\\pi,\\; \\omega_s = 0.2\\pi \\quad (T_s = 1)$$ Xác định bậc tối thiểu $N$ của bộ lọc Butterworth.",
    ans: 5,
    tol: 0.005,
    unit: "bậc",
    disp: "5",
    hint: "Dùng công thức $N \\ge \\dfrac{\\log_{10}\\left[(1/\\delta_2^2 - 1)/(1/(1-\\delta_1)^2 - 1)\\right]}{2\\log_{10}(\\Omega_s/\\Omega_p)}$.",
    exp: "Ta có $1/\\delta_2^2 - 1 = 99$, $1/(1-\\delta_1)^2 - 1 = 1/0.81 - 1 \\approx 0.2346$, và $\\Omega_s/\\Omega_p = 2$. Suy ra: $$N \\ge \\frac{\\log_{10}(99/0.2346)}{2\\log_{10}(2)} \\approx \\frac{2.625}{0.602} \\approx 4.36$$ Làm tròn lên ta thu được bậc tối thiểu <b>$N = 5$</b> (khi đó $\\Omega_c \\approx 0.3632\\,\\text{rad/s}$ nếu khớp biên dải thông)."
  },
  {
    id: "it4172_ch04_009",
    chapter: 4,
    topic: "Trễ nhóm của bộ lọc FIR pha tuyến tính",
    source: "Tổng hợp Bài 14–22 · Bài 19–20",
    type: "sa",
    q: "Một bộ lọc FIR pha tuyến tính có chiều dài đáp ứng xung $N = 67$ mẫu. Tính độ trễ nhóm $\\tau$ của bộ lọc theo số mẫu.",
    ans: 33,
    tol: 0.005,
    unit: "mẫu",
    disp: "33 mẫu",
    hint: "Cả 4 loại FIR pha tuyến tính đều có $\\tau = \\alpha = \\dfrac{N-1}{2}$.",
    exp: "Với $N = 67$: $$\\tau = \\frac{67 - 1}{2} = 33\\,\\text{mẫu}$$"
  },
  {
    id: "it4172_ch04_010",
    chapter: 4,
    topic: "So sánh bộ lọc FIR và IIR",
    source: "Tổng hợp Bài 14–22 · Bài 22",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>đúng</b> khi so sánh bộ lọc số FIR và IIR:",
    opts: [
      "Bộ lọc FIR luôn ổn định BIBO với mọi hệ số hữu hạn.",
      "Bộ lọc FIR dễ dàng đạt pha tuyến tính chính xác.",
      "Bộ lọc IIR thường đạt cùng chỉ tiêu biên độ với bậc thấp hơn nhiều so với FIR.",
      "Bộ lọc IIR luôn có pha tuyến tính chính xác."
    ],
    ans: [0, 1, 2],
    hint: "Bộ lọc nhân quả có pha tuyến tính chính xác chỉ thực hiện được với FIR; IIR phải kiểm tra vị trí cực.",
    exp: "<b>FIR luôn ổn định</b>, <b>dễ đạt pha tuyến tính chính xác</b>, còn <b>IIR cần bậc thấp hơn nhiều</b> cho cùng yêu cầu dốc cắt nhưng không có pha tuyến tính và có nguy cơ mất ổn định nếu cực nằm ngoài đường tròn đơn vị."
  }
];
