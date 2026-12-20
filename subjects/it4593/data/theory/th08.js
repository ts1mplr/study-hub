window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 8,
  title: "Mật độ phổ công suất của tín hiệu",
  slide: "Lec06",
  summary: "So sánh hiệu năng BER giữa các chùm tín hiệu (kèm công thức suy hao không gian tự do Friis), phân tích xác suất lỗi tiệm cận ở SNR cao theo (dmin, Amin, wmin), nguyên lý gán nhãn Gray tối ưu BER, định lý Wiener–Khinchin về mật độ phổ công suất (PSD), PSD tổng quát của dòng xung đối cực (thành phần liên tục và vạch phổ DC), đáp ứng qua hệ thống LTI, điều chế thông dải và xung sinc.",
  sections: [
    {
      heading: "8.1 So sánh tỉ lệ lỗi bit của các chùm tín hiệu",
      bodyHtml: `<p>Từ Chương 7, xác suất lỗi bit trên kênh AWGN ($n \\sim \\mathcal{N}(0, N_0/2)$) của tín hiệu nhị phân đối cực và nhị phân trực giao (2-FSK với $|f_1 - f_0| = 1/T$) lần lượt là:</p>
$$P_{rb}(e)\\big|_{\\text{antipodal}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad P_{rb}(e)\\big|_{\\text{orthogonal}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right).$$
<p>Quan sát đồ thị BER theo $E_b/N_0$ [dB]:</p>
<ul>
  <li>Nếu <b>cố định $E_b/N_0$</b>: tín hiệu đối cực cho BER nhỏ hơn hẳn. Ví dụ tại $E_b/N_0 = 12\\text{ dB}$, đối cực đạt $P_{rb}(e) \\approx 9{,}0 \\times 10^{-9}$ (giáo trình đọc gần đúng $10^{-8}$) trong khi trực giao chỉ đạt khoảng $3{,}4 \\times 10^{-5}$ (giáo trình đọc $5 \\times 10^{-5}$).</li>
  <li>Nếu <b>cố định BER</b>: ví dụ cần $P_{rb}(e) = 10^{-6}$, đối cực cần $E_b/N_0 \\approx 10{,}5\\text{–}10{,}6\\text{ dB}$, còn trực giao đòi hỏi $13{,}5\\text{–}13{,}6\\text{ dB}$ — chênh đúng $3\\text{ dB}$ (tức công suất gấp đôi).</li>
</ul>

<h4>Ý nghĩa vật lý theo công thức suy hao không gian tự do (Friis)</h4>
<p>Công suất tín hiệu thu $P_R$ trong môi trường không gian tự do phụ thuộc vào công suất phát $P_T$, độ lợi ăng-ten phát/thu $G_T, G_R$, bước sóng $\\lambda$ và khoảng cách truyền $d$:</p>
$$P_R = P_T\\,\\frac{G_T G_R}{(4\\pi d/\\lambda)^2}.$$
<p>Vì $P_R \\propto 1/d^2$ và để đạt cùng BER thì hệ thống trực giao đòi hỏi công suất thu gấp đôi hệ thống đối cực ($P_{R|\\text{orth}} = 2\\,P_{R|\\text{anti}}$), khi giữ nguyên $P_T, G_T, G_R, \\lambda$ ta có:</p>
$$\\frac{P_{R|\\text{orth}}}{P_{R|\\text{anti}}} = 2 = \\frac{d_{\\text{anti}}^2}{d_{\\text{orth}}^2} \\implies d_{\\text{anti}} = \\sqrt{2}\\,d_{\\text{orth}}.$$
<div class="th-note">
  <b>Đính chính nhỏ so với bản in bài giảng:</b> Trong giáo trình, biểu thức trung gian ở PT (8.6) ghi nhầm vế phải là $1/2$, nhưng ngay câu sau kết luận đúng là $d_{\\text{anti}} = \\sqrt{2}\\,d_{\\text{orth}}$. Nghĩa là với cùng công suất phát và cùng BER, tín hiệu đối cực <b>truyền xa hơn $\\sqrt{2}$ lần</b>; hoặc ở cùng khoảng cách, tiết kiệm <b>một nửa công suất phát</b>. Ngược lại, tín hiệu trực giao vẫn hữu ích trong các hệ thống không đồng bộ pha hoặc môi trường fading do dễ tách biệt trực giao.
</div>
<p><b>So sánh tổng quát:</b> Với hai chùm $\\mathcal{M}_1, \\mathcal{M}_2$ có $P_{rb}(e)|_1 \\approx \\operatorname{erfc}(\\sqrt{y_1 E_b/N_0})$ và $P_{rb}(e)|_2 \\approx \\operatorname{erfc}(\\sqrt{y_2 E_b/N_0})$, do $\\operatorname{erfc}$ đơn điệu giảm nên nếu $y_1 \\gt y_2$ thì $\\mathcal{M}_1$ luôn có hiệu năng tốt hơn $\\mathcal{M}_2$ (lợi ích độ lợi mã hóa/điều chế bằng $10\\log_{10}(y_1/y_2)$ dB).</p>`,
      svg: null
    },
    {
      heading: "8.2 Xác suất lỗi tiệm cận",
      bodyHtml: `<p>Ở miền SNR cao (<b>tiệm cận</b> $E_b/N_0 \\to \\infty$, tức $E_b \\gg N_0$), xác suất rơi sang các điểm xa giảm nhanh hơn nhiều bậc so với xác suất rơi sang các điểm lân cận gần nhất. Do đó, các số hạng ứng với <b>khoảng cách tối thiểu $d_{\\min}$</b> thống trị toàn bộ biểu thức SER và BER.</p>

<div class="th-thm">
  <h4>Định lý 8.1 (Xấp xỉ tiệm cận SER và BER khi $E_b/N_0 \\to \\infty$)</h4>
  <p>Đặt khoảng cách Euclidean nhỏ nhất giữa hai ký hiệu phân biệt trong chùm $\\mathcal{M}$ là:</p>
  $$d_{\\min} = \\min_{s_i, s_j \\in \\mathcal{M},\\, s_i \\neq s_j} \\|s_j - s_i\\|.$$
  <p>Với chùm tín hiệu đối xứng (mọi điểm có vai trò như nhau, lấy $s_1$ làm tham chiếu), gọi:</p>
  <ul>
    <li>$A_{\\min}$ là số <b>láng giềng gần nhất</b> của $s_1$ (số điểm $s_j \\in \\mathcal{M}$ có $d_E(s_j, s_1) = d_{\\min}$).</li>
    <li>$w_{\\min} = \\displaystyle\\sum_{s_j :\\, d_E(s_1, s_j) = d_{\\min}} d_H(\\mathbf{v}_1, \\mathbf{v}_j)$ là <b>tổng khoảng cách Hamming</b> từ $s_1$ tới các láng giềng gần nhất.</li>
  </ul>
  <p>Khi $E_b/N_0 \\to \\infty$, với $k = \\log_2 m$:</p>
  $$P_{rs}(e) \\approx \\frac{1}{2}\\,A_{\\min}\\,\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right) = A_{\\min}\\,Q\\!\\left(\\frac{d_{\\min}}{\\sqrt{2N_0}}\\right),$$
  $$P_{rb}(e) \\approx \\frac{1}{2}\\,\\frac{w_{\\min}}{k}\\,\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right) = \\frac{w_{\\min}}{k}\\,Q\\!\\left(\\frac{d_{\\min}}{\\sqrt{2N_0}}\\right).$$
  <p><i>(Với chùm không đối xứng như $M$-PAM, $M$-QAM, thay $A_{\\min}$ và $w_{\\min}$ bằng giá trị trung bình $\\bar{A}_{\\min} = \\frac{1}{m}\\sum_i A_{\\min}(i)$ và $\\bar{w}_{\\min} = \\frac{1}{m}\\sum_i w_{\\min}(i)$.)</i></p>
</div>

<details class="th-ex"><summary>📝 Ví dụ 8.1 — Tính SER và BER tiệm cận của 4-PSK (QPSK) (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Xét 4-PSK với 4 điểm $s_0 = (a, a)$, $s_1 = (-a, a)$, $s_2 = (-a, -a)$, $s_3 = (a, -a)$ được gán nhãn Gray: $00 \\leftrightarrow s_0$, $01 \\leftrightarrow s_1$, $11 \\leftrightarrow s_2$, $10 \\leftrightarrow s_3$.</p>
  <ol>
    <li>Năng lượng mỗi ký hiệu: $E_s = a^2 + a^2 = 2a^2$. Vì $k = \\log_2 4 = 2$ bit/ký hiệu nên $E_b = E_s/2 = a^2 \\implies a = \\sqrt{E_b}$.</li>
    <li>Lấy $s_1 = (-a, a)$ làm tham chiếu: hai láng giềng gần nhất là $s_0 = (a, a)$ và $s_2 = (-a, -a)$, cùng cách $d_{\\min} = 2a$ (điểm chéo $s_3$ cách $2\\sqrt{2}\\,a \\gt d_{\\min}$). Vậy $A_{\\min} = 2$.</li>
    <li>Khoảng cách Hamming: $d_H(01, 00) = 1$ và $d_H(01, 11) = 1$, nên $w_{\\min} = 1 + 1 = 2$.</li>
    <li>Thay vào công thức tiệm cận:
    $$P_{rs}(e) \\approx \\frac{1}{2}(2)\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{4a^2}{4N_0}}\\right) = \\operatorname{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right) = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right),$$
    $$P_{rb}(e) \\approx \\frac{1}{2}\\cdot\\frac{2}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$</li>
  </ol>
  <p><b>Nhận xét thú vị:</b> Ở SNR cao, $P_{rs}(e) \\approx 2 P_{rb}(e)$, và <b>BER của QPSK (4-PSK) giống hệt BPSK (2-PSK)</b> trên cùng một $E_b/N_0$, trong khi tốc độ bit tăng gấp đôi trong cùng băng thông!</p>
</div></details>

<details class="th-ex"><summary>📝 Ví dụ 8.2 — Xấp xỉ tiệm cận cho 8-PSK gán nhãn Gray (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Chùm 8-PSK đặt 8 điểm đều trên đường tròn bán kính $\\sqrt{E_s} = \\sqrt{3E_b}$ ($k = 3$ bit/ký hiệu), góc kề nhau là $\\pi/4$. Tính SER và BER tiệm cận khi $E_b/N_0 \\to \\infty$.</p>
  <ol>
    <li>Khoảng cách nhỏ nhất: $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/8) = 2\\sqrt{3E_b}\\sin(\\pi/8)$.</li>
    <li>Mỗi điểm có đúng $A_{\\min} = 2$ láng giềng gần nhất. Nhờ gán nhãn Gray, $w_{\\min} = A_{\\min} = 2$.</li>
    <li>Thay vào công thức tiệm cận:
    $$P_{rs}(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right), \\qquad P_{rb}(e) \\approx \\frac{1}{3}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right).$$</li>
  </ol>
  <p>Do $\\sqrt{3}\\sin(\\pi/8) \\approx 0{,}663 \\lt 1$, để đạt cùng BER như QPSK, 8-PSK phải tăng $E_b/N_0$ thêm khoảng $10\\log_{10}(1/0{,}663^2) \\approx 3{,}6\\text{ dB}$.</p>
</div></details>`,
      svg: {
        kind: "constellation",
        dim: 2,
        xRange: [-1.8, 1.8],
        yRange: [-1.8, 1.8],
        voronoi: "quadrants",
        points: [
          { x: 1, y: 1, label: "s₀ (00)" },
          { x: -1, y: 1, label: "s₁ (01)" },
          { x: -1, y: -1, label: "s₂ (11)" },
          { x: 1, y: -1, label: "s₃ (10)" }
        ],
        caption: "Chùm 4-PSK (QPSK) với gán nhãn Gray và ranh giới Voronoi góc phần tư"
      }
    },
    {
      heading: "8.3 Gán nhãn Gray",
      bodyHtml: `<p>Do mọi cặp ký hiệu phân biệt có nhãn khác nhau nên $d_H(\\mathbf{v}_j, \\mathbf{v}_1) \\ge 1$ với mọi $j \\neq 1$. Cộng trên tất cả $A_{\\min}$ láng giềng gần nhất ta luôn có bất đẳng thức:</p>
$$A_{\\min} \\le w_{\\min}.$$
<p>Dấu bằng <b>$w_{\\min} = A_{\\min}$</b> đạt được khi và chỉ khi <i>mọi láng giềng gần nhất chỉ khác nhau đúng 1 bit</i> ($d_H = 1$). Khi đó, BER tiệm cận đạt giá trị tối ưu tuyệt đối:</p>
$$P_{rb}(e) \\approx \\frac{P_{rs}(e)}{k}.$$

<div class="th-def">
  <h4>Định nghĩa 8.1 — Gán nhãn Gray (Gray Labelling / Gray Coding)</h4>
  <p>Một phép ánh xạ nhãn nhị phân $e^{-1}: \\mathcal{M} \\to \\{0, 1\\}^k$ được gọi là <b>gán nhãn Gray</b> nếu với mọi điểm $s_i \\in \\mathcal{M}$ và mọi láng giềng gần nhất $s_j$ của nó ($d_E(s_j, s_i) = d_{\\min}$), khoảng cách Hamming giữa nhãn của chúng bằng đúng $1$: $d_H(\\mathbf{v}_j, \\mathbf{v}_i) = 1$.</p>
  <p>Nhờ vậy, trong kênh AWGN nơi lỗi chủ yếu xảy ra giữa hai điểm sát nhau, một lỗi ký hiệu hầu như chỉ gây ra đúng <b>1 lỗi bit</b>, giúp tối thiểu hóa BER ở miền tiệm cận. Kỹ thuật này là tiêu chuẩn trong Wi-Fi, LTE và 5G.</p>
</div>

<h4>Quy tắc tạo mã Gray $k$ bit</h4>
<ol>
  <li><b>Cách đệ quy (phản xạ gương):</b> Bắt đầu từ $G_1 = (0, 1)$. Để lập $G_k$ từ $G_{k-1}$: chép lại $G_{k-1}$ thêm tiền tố <code>0</code>, sau đó lật ngược thứ tự $G_{k-1}$ và thêm tiền tố <code>1</code>.
    <ul>
      <li>$k = 2$: <code>00, 01, 11, 10</code></li>
      <li>$k = 3$: <code>000, 001, 011, 010, 110, 111, 101, 100</code></li>
    </ul>
  </li>
  <li><b>Cách biến đổi trực tiếp từ nhị phân tự nhiên:</b> Cho chuỗi nhị phân $(b_1 b_2 \\dots b_k)$, mã Gray $(g_1 g_2 \\dots g_k)$ được tính theo phép XOR:
  $$g_1 = b_1, \\qquad g_i = b_{i-1} \\oplus b_i \\quad (i = 2, \\dots, k).$$</li>
</ol>

<details class="th-ex"><summary>📝 Ví dụ 8.3 — So sánh mã nhị phân tự nhiên và mã Gray cho 4-PSK (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Nếu dùng nhãn <b>nhị phân tự nhiên</b> theo chiều ngược kim đồng hồ trên 4-PSK: $s_0(00),\\, s_1(01),\\, s_2(10),\\, s_3(11)$.</p>
  <ul>
    <li>Tại $s_1(01)$: láng giềng là $s_0(00)$ có $d_H = 1$ và $s_2(10)$ có $d_H = 2 \\implies w_{\\min}(s_1) = 3$.</li>
    <li>Tại $s_0(00)$: láng giềng là $s_1(01)$ có $d_H = 1$ và $s_3(11)$ có $d_H = 2 \\implies w_{\\min}(s_0) = 3$.</li>
  </ul>
  <p>Trung bình $\\bar{w}_{\\min} = 3$ so với $w_{\\min} = 2$ của mã Gray! Do đó cùng một SER, mã nhị phân tự nhiên có BER cao hơn mã Gray tới <b>1,5 lần</b> ($3/2$ lần).</p>
</div></details>`,
      svg: null
    },
    {
      heading: "8.4 Mật độ phổ công suất của tín hiệu (PSD)",
      bodyHtml: `<p>Để khảo sát tín hiệu ngẫu nhiên $s(t)$ trong miền tần số và xác định băng thông cần thiết, ta sử dụng <b>hàm mật độ phổ công suất</b> $G_s(f)$ (Power Spectral Density — PSD).</p>

<div class="th-thm">
  <h4>Định lý Wiener–Khinchin</h4>
  <p>Mật độ phổ công suất $G_s(f)$ của tiến trình ngẫu nhiên dừng theo nghĩa rộng $s(t)$ chính là <b>biến đổi Fourier của hàm tự tương quan</b> $R_s(\\tau) = E\\{s(t)s(t+\\tau)\\}$:</p>
  $$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{+\\infty} R_s(\\tau)\\,e^{-j2\\pi f\\tau}\\,d\\tau.$$
  <p><b>Công suất trung bình của tín hiệu</b> bằng tổng diện tích dưới đường cong PSD (và bằng $R_s(0)$):</p>
  $$P_s = \\int_{-\\infty}^{+\\infty} G_s(f)\\,df = R_s(0).$$
</div>

<h4>Các tính chất cơ bản của PSD</h4>
<ul>
  <li><b>Không âm và thực:</b> $G_s(f) \\in \\mathbb{R}$ và $G_s(f) \\ge 0$ với mọi $f$.</li>
  <li><b>Đối xứng chẵn</b> (khi $s(t)$ thực): $G_s(-f) = G_s(f)$, nên công suất nằm đều ở miền tần số âm và dương.</li>
</ul>

<div class="th-def">
  <h4>Định nghĩa 8.2 — Băng thông của tín hiệu</h4>
  <p><b>Băng thông</b> của tín hiệu $s(t)$ là khoảng tần số chứa phần lớn năng lượng/công suất của hàm mật độ phổ công suất $G_s(f)$.</p>
</div>

<details class="th-ex"><summary>📝 Ví dụ 8.4 — PSD của nhiễu trắng Gauss (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Nhiễu trắng Gauss có kỳ vọng 0 và phương sai $\\sigma^2$ không tương quan tại hai thời điểm khác nhau, nên hàm tự tương quan là:</p>
  $$R_s(\\tau) = \\sigma^2\\,\\delta(\\tau).$$
  <p>Lấy biến đổi Fourier thu được PSD phẳng hoàn toàn trên mọi tần số:</p>
  $$G_s(f) = \\mathcal{F}\\{\\sigma^2\\delta(\\tau)\\} = \\sigma^2.$$
  <p>Theo Định nghĩa 8.2, băng thông của nhiễu trắng lý tưởng là <b>vô hạn</b> (và công suất lý thuyết cũng vô hạn). Trong truyền thông, ta đặt mật độ phổ công suất nhiễu hai phía là $G_n(f) = N_0/2$ [W/Hz], khi qua bộ lọc băng thông $B$ thì công suất nhiễu là $N = N_0 B$.</p>
</div></details>`,
      svg: null
    },
    {
      heading: "8.5 Mật độ phổ công suất của tín hiệu đối cực (Định lý 8.1)",
      bodyHtml: `<p>Xét chùm tín hiệu một chiều $m$ mức $\\mathcal{M} = \\{\\alpha_1, \\alpha_2, \\dots, \\alpha_m\\} \\subseteq \\mathbb{R}$ gắn với véc-tơ cơ sở tạo xung $p(t) = b_1(t)$ (ví dụ xung chữ nhật chuẩn hóa $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$). Dạng sóng phát tổng quát là chuỗi xung:</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]\\,p(t - nT), \\qquad a[n] \\in \\{\\alpha_1, \\dots, \\alpha_m\\}.$$
<p>Với chuỗi ký hiệu $a[n]$ dừng theo nghĩa rộng có hàm tự tương quan rời rạc $M_a(i) = E\\{a[n]a[n+i]\\}$, kỳ vọng và phương sai (khi đồng xác suất $1/m$) lần lượt là:</p>
$$\\mu_a = \\frac{1}{m}\\sum_{i=1}^{m}\\alpha_i, \\qquad \\sigma_a^2 = \\frac{1}{m}\\sum_{i=1}^{m}(\\alpha_i - \\mu_a)^2.$$

<div class="th-thm">
  <h4>Định lý 8.2 — PSD của dòng xung tuyến tính (tương ứng Định lý 8.1 giáo trình)</h4>
  <p>Cho $s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]p(t - nT)$ với $a[n]$ dừng có $M_a(i) = E\\{a[n]a[n+i]\\}$ và xung thực $p(t)$ có biến đổi Fourier $P(f)$. Khi đó mật độ phổ công suất của $s(t)$ là:</p>
  $$G_s(f) = \\frac{S_a(f)}{T}\\,|P(f)|^2, \\qquad S_a(f) = \\sum_{i=-\\infty}^{+\\infty} M_a(i)\\,e^{-j2\\pi f i T}.$$
  <p><b>Chứng minh tóm tắt:</b> Vì $s(t)$ dừng tuần hoàn (cyclostationary) với chu kỳ $T$, ta lấy trung bình theo thời gian trên một chu kỳ $[0, T]$:</p>
  $$R_s(\\tau) = \\frac{1}{T}\\int_0^T M_{ss}(t+\\tau, t)\\,dt, \\qquad M_{ss}(t+\\tau, t) = E\\{s(t+\\tau)s(t)\\}.$$
  <p>Khai triển tổng, đổi biến $i = m - n$ (suy ra $m = n + i$) và $t' = t - nT$ giúp gộp $\\sum_{n=-\\infty}^{\\infty} \\int_{-nT}^{-(n-1)T}$ thành tích phân toàn trục:</p>
  $$R_s(\\tau) = \\frac{1}{T}\\sum_{i=-\\infty}^{+\\infty} M_a(i)\\int_{-\\infty}^{+\\infty} p(t'+\\tau-iT)\\,p(t')\\,dt'.$$
  <p>Lấy biến đổi Fourier theo $\\tau$, đổi biến $t'' = t' + \\tau - iT \\implies \\tau = t'' - t' + iT$ để tách $e^{-j2\\pi f\\tau} = e^{-j2\\pi f t''}\\,e^{+j2\\pi f t'}\\,e^{-j2\\pi f i T}$:</p>
  $$G_s(f) = \\frac{1}{T}\\left(\\sum_{i=-\\infty}^{+\\infty} M_a(i)e^{-j2\\pi f i T}\\right) \\underbrace{\\left(\\int_{-\\infty}^{+\\infty} p(t'')e^{-j2\\pi f t''}\\,dt''\\right)}_{P(f)} \\underbrace{\\left(\\int_{-\\infty}^{+\\infty} p(t')e^{+j2\\pi f t'}\\,dt'\\right)}_{P^*(f)} = \\frac{1}{T}\\,S_a(f)\\,|P(f)|^2.$$
</div>
<p><i>Ý nghĩa:</i> PSD của tín hiệu số là <b>tích</b> của hai yếu tố độc lập: phổ rời rạc do <b>thống kê/mã hóa đường dây</b> quyết định ($S_a(f)$) và phổ năng lượng do <b>hình dạng xung tạo dạng</b> quyết định ($|P(f)|^2$).</p>`,
      svg: null
    },
    {
      heading: "8.6 Thành phần liên tục, vạch phổ DC và xung chữ nhật",
      bodyHtml: `<p>Xét trường hợp phổ biến nhất: chuỗi ký hiệu $a[n]$ <b>độc lập cùng phân bố (i.i.d.)</b> với kỳ vọng $\\mu_a$ và phương sai $\\sigma_a^2$. Khi đó:</p>
$$M_a(i) = E\\{a[n+i]a[n]\\} = \\begin{cases} \\sigma_a^2 + \\mu_a^2, &amp; i = 0, \\\\ \\mu_a^2, &amp; i \\neq 0. \\end{cases}$$
<p>Áp dụng công thức tổng Poisson $\\sum_{i=-\\infty}^{+\\infty} e^{-j2\\pi f i T} = \\frac{1}{T}\\sum_{k=-\\infty}^{+\\infty} \\delta\\!\\left(f - \\frac{k}{T}\\right)$, ta thu được:</p>
$$S_a(f) = \\sigma_a^2 + \\frac{\\mu_a^2}{T}\\sum_{k=-\\infty}^{+\\infty} \\delta\\!\\left(f - \\frac{k}{T}\\right).$$
<p>Thay vào Định lý 8.2, PSD tách rõ thành <b>hai thành phần</b>:</p>
$$G_s(f) = \\underbrace{\\frac{\\sigma_a^2}{T}\\,|P(f)|^2}_{\\text{continuous}} + \\underbrace{\\frac{\\mu_a^2}{T^2}\\sum_{k=-\\infty}^{+\\infty} \\left|P\\!\\left(\\frac{k}{T}\\right)\\right|^2 \\delta\\!\\left(f - \\frac{k}{T}\\right)}_{\\text{discrete lines (DC at } k=0\\text{)}}.$$
<p>Số hạng thứ nhất là <b>thành phần phổ liên tục</b>, còn số hạng thứ hai là các <b>vạch phổ rời rạc</b> tại $f = k/T$ (gồm vạch DC tại $k = 0$).</p>

<div class="th-thm">
  <h4>Điều kiện triệt thành phần DC (và mọi vạch phổ rời rạc)</h4>
  <p>Vạch phổ một chiều DC tại $f = 0$ có công suất $\\frac{\\mu_a^2}{T^2}|P(0)|^2$. Để triệt hoàn toàn vạch phổ DC (và toàn bộ các vạch rời rạc ở $f = k/T$), chỉ cần chọn chùm tín hiệu có <b>kỳ vọng bằng không: $\\mu_a = 0$</b> (tức tín hiệu đối cực/cân bằng). Khi đó:</p>
  $$M_a(i) = \\begin{cases} \\sigma_a^2, &amp; i = 0, \\\\ 0, &amp; i \\neq 0, \\end{cases} \\implies S_a(f) = \\sigma_a^2 \\implies G_s(f) = \\frac{\\sigma_a^2}{T}\\,|P(f)|^2.$$
  <p>Như vậy khi $\\mu_a = 0$, mật độ phổ công suất $G_s(f)$ tỉ lệ thuận hoàn toàn với phổ năng lượng $|P(f)|^2$ của một xung đơn.</p>
</div>

<details class="th-ex"><summary>📝 Ví dụ 8.5 (Ví dụ 8.3 giáo trình) — Xung chữ nhật đối cực và so sánh với đơn cực NRZ (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Xét tín hiệu lưỡng cực $\\mathcal{M} = \\{+AP_T(t),\\, -AP_T(t)\\}$ với cơ sở $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ và $a[n] \\in \\{+\\alpha, -\\alpha\\}$, $\\alpha = A\\sqrt{T}$ đồng xác suất, độc lập.</p>
  <ol>
    <li>Thống kê ký hiệu: $\\mu_a = 0$, $\\sigma_a^2 = \\alpha^2 = A^2 T$.</li>
    <li>Biến đổi Fourier của xung $p(t)$ (với định nghĩa $\\operatorname{sinc}(x) = \\frac{\\sin(\\pi x)}{\\pi x}$):
    $$P(f) = \\sqrt{T}\\,\\operatorname{sinc}(fT)\\,e^{-j\\pi fT} \\implies |P(f)|^2 = T\\,\\operatorname{sinc}^2(fT).$$</li>
    <li>Mật độ phổ công suất (không còn vạch DC vì $\\mu_a = 0$):
    $$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = \\frac{A^2 T}{T}\\cdot T\\operatorname{sinc}^2(fT) = A^2 T\\left(\\frac{\\sin(\\pi fT)}{\\pi fT}\\right)^2.$$</li>
  </ol>
  <p><b>Đặc điểm phổ băng gốc:</b> Phổ bằng $0$ tại mọi bội khác $0$ của $1/T$ ($f = \\pm 1/T, \\pm 2/T, \\dots$). <b>Búp chính</b> tập trung phần lớn công suất, rộng $2/T$ (từ $-1/T$ đến $+1/T$); băng thông một phía tính tới điểm không đầu tiên là $B_{\\text{null}} = 1/T$. Các <b>búp phụ</b> rộng $1/T$ và suy giảm theo $1/f^2$.</p>
  <p><b>So sánh với mã đơn cực NRZ</b> ($\\{0, +AP_T(t)\\} \\implies \\mu_a = \\frac{A\\sqrt{T}}{2},\\; \\sigma_a^2 = \\frac{A^2 T}{4}$): ngoài phổ liên tục $\\frac{A^2 T}{4}\\operatorname{sinc}^2(fT)$, còn xuất hiện <b>đúng một vạch phổ DC</b> $\\frac{A^2}{4}\\delta(f)$ (các vạch $k \\neq 0$ triệt tiêu vì $\\operatorname{sinc}(k) = 0$!). Vạch DC này gây lãng phí nửa công suất truyền mà không mang thông tin.</p>
</div></details>`,
      svg: {
        kind: "psd",
        mode: "sinc2",
        caption: "Mật độ phổ công suất chuẩn hóa S(f)/S(0) = sinc²(fT) của tín hiệu xung chữ nhật đối cực (μₐ = 0)"
      }
    },
    {
      heading: "8.7 Hệ thống tuyến tính bất biến theo thời gian (LTI)",
      bodyHtml: `<p>Khi tín hiệu phát $s(t)$ đi qua một kênh truyền hoặc bộ lọc tuyến tính bất biến theo thời gian (LTI) có đáp ứng tần số $H(f)$, quan hệ vào–ra trong miền tần số là $R(f) = H(f)S(f)$. Với tín hiệu ngẫu nhiên dừng có mật độ phổ công suất $G_s(f)$, PSD ở đầu ra được xác định bởi:</p>
$$G_r(f) = |H(f)|^2\\,G_s(f).$$
<p><b>Hệ quả thiết kế hệ thống:</b></p>
<ul>
  <li>Nếu $G_s(f)$ trải rộng vô hạn trên trục tần số, chỉ kênh lý tưởng $H(f) = 1$ (băng thông vô hạn) mới không làm méo tín hiệu.</li>
  <li>Với kênh thực tế có đáp ứng tần số $H(f)$ giới hạn, ta phải thiết kế dạng xung sao cho phổ $G_s(f)$ tập trung vào vùng tần số mà $H(f)$ gần phẳng (“tốt”), đồng thời công suất tín hiệu đầu ra là $P_r = \\int_{-\\infty}^{+\\infty} |H(f)|^2 G_s(f)\\,df$.</li>
</ul>

<details class="th-ex"><summary>📝 Ví dụ 8.6 — Công suất nhiễu/tín hiệu sau bộ lọc LTI (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Tín hiệu có $G_s(f) = 2\\text{ W/Hz}$ (nhiễu trắng $N_0/2 = 2$) đi qua bộ lọc thông thấp RC bậc nhất $H(f) = \\frac{1}{1 + j(f/f_0)}$. Tính PSD và tổng công suất ở đầu ra.</p>
  <p><b>Lời giải:</b> $|H(f)|^2 = \\frac{1}{1 + (f/f_0)^2}$, nên:</p>
  $$G_r(f) = \\frac{2}{1 + (f/f_0)^2}, \\qquad P_r = \\int_{-\\infty}^{+\\infty} \\frac{2}{1 + (f/f_0)^2}\\,df = 2\\,f_0\\Bigl[\\arctan(u)\\Bigr]_{-\\infty}^{+\\infty} = 2\\pi f_0\\text{ [W]}.$$
  <p><i>(Băng thông nhiễu tương đương một phía của bộ lọc RC bậc nhất là $B_N = \\frac{\\pi}{2}f_0$, kiểm chứng $P_r = N_0 B_N = 4 \\times \\frac{\\pi}{2}f_0 = 2\\pi f_0$.)</i></p>
</div></details>`,
      svg: null
    },
    {
      heading: "8.8 Ví dụ hệ thống điều chế thông dải",
      bodyHtml: `<p>Xét tín hiệu thông dải nhị phân (BPSK) dùng cơ sở trực chuẩn sóng mang tần số $f_0$ (với $f_0 \\gg 1/T$):</p>
$$p(t) = b_1(t) = \\sqrt{\\frac{2}{T}}\\,P_T(t)\\cos(2\\pi f_0 t), \\qquad a[n] \\in \\{+\\alpha, -\\alpha\\}, \\quad \\alpha = A\\sqrt{\\frac{T}{2}}.$$
<p>Chuỗi $a[n]$ độc lập có $\\mu_a = 0$, $\\sigma_a^2 = \\alpha^2 = \\frac{A^2 T}{2}$. Biến đổi Fourier của $p(t)$ là phép tích chập giữa phổ xung chữ nhật và $\\frac{1}{2}[\\delta(f - f_0) + \\delta(f + f_0)]$:</p>
$$P(f) = \\sqrt{\\frac{T}{2}}\\,\\Bigl[\\operatorname{sinc}\\bigl((f - f_0)T\\bigr)e^{-j\\pi(f - f_0)T} + \\operatorname{sinc}\\bigl((f + f_0)T\\bigr)e^{-j\\pi(f + f_0)T}\\Bigr].$$
<p><i>(Với giả thiết $f_0 \\gg 1/T$, thành phần tích chéo giữa hai hàm sinc quanh $+f_0$ và $-f_0$ không đáng kể.)</i> Thay $|P(f)|^2$ vào $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$:</p>
$$G_s(f) = \\frac{A^2 T}{4}\\left[\\left(\\frac{\\sin(\\pi(f - f_0)T)}{\\pi(f - f_0)T}\\right)^2 + \\left(\\frac{\\sin(\\pi(f + f_0)T)}{\\pi(f + f_0)T}\\right)^2\\right].$$
<p><b>Đặc điểm phổ thông dải:</b> Phổ có tâm đối xứng tại $\\pm f_0$. Mỗi búp chính tại $\\pm f_0$ có <b>bề rộng $2/T$</b> (tức băng thông truyền dẫn một phía là $B_{\\text{null}} = 2/T$, <b>gấp đôi</b> băng thông băng gốc $1/T$!). Các điểm $0$ nằm tại $f = \\pm f_0 + k/T$ ($k \\in \\mathbb{Z} \\setminus \\{0\\}$), các búp phụ rộng $1/T$.</p>

<div class="th-thm">
  <h4>Tính chất dịch phổ của điều chế biên độ (Modulation Theorem)</h4>
  <p>Nếu tín hiệu băng gốc thực $s(t)$ có PSD $G_s(f)$ được nhân với sóng mang $\\cos(2\\pi f_0 t)$ để tạo $s'(t) = s(t)\\cos(2\\pi f_0 t)$, thì:</p>
  $$G_{s'}(f) = \\frac{1}{4}\\bigl[G_s(f - f_0) + G_s(f + f_0)\\bigr].$$
  <p><i>Lưu ý:</i> Nếu nhân với $A_c\\cos(2\\pi f_0 t)$ thì hệ số phía trước là $\\frac{A_c^2}{4}$. Trong điều chế tuyến tính dùng xung $p'(t) = p(t)\\cos(2\\pi f_0 t)$ với $f_0 T$ nguyên, công thức cũng thu được đúng kết quả dịch phổ $\\pm f_0$ trên.</p>
</div>`,
      svg: null
    },
    {
      heading: "8.9 Ví dụ PSD của tín hiệu tắt dần trong miền thời gian (xung sinc)",
      bodyHtml: `<p>Để khắc phục nhược điểm phổ vô hạn của xung chữ nhật, ta xét chùm tín hiệu đối cực dùng xung <b>sinc</b> kéo dài vô hạn trong miền thời gian nhưng có năng lượng hữu hạn:</p>
$$\\mathcal{M} = \\left\\{s_1(t) = +A\\,\\frac{\\sin(\\pi t/T)}{\\pi t/T},\\quad s_2(t) = -A\\,\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\right\\}.$$
<p>Véc-tơ cơ sở trực chuẩn là $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}\\operatorname{sinc}(t/T)$ với $a[n] \\in \\{+\\alpha, -\\alpha\\}$, $\\alpha = A\\sqrt{T}$ ($\\mu_a = 0$, $\\sigma_a^2 = A^2 T$). Theo cặp biến đổi Fourier của hàm sinc:</p>
$$P(f) = \\sqrt{T}\\,\\operatorname{rect}_{1/T}(f), \\qquad \\operatorname{rect}_{1/T}(f) = \\begin{cases} 1, &amp; |f| \\le \\dfrac{1}{2T}, \\\\ 0, &amp; |f| \\gt \\dfrac{1}{2T}. \\end{cases}$$
<p>Thay vào công thức PSD:</p>
$$G_s(f) = \\frac{\\sigma_a^2}{T}\\,|P(f)|^2 = A^2 T\\,\\operatorname{rect}_{1/T}(f) = \\begin{cases} A^2 T, &amp; |f| \\le \\dfrac{1}{2T}, \\\\ 0, &amp; |f| \\gt \\dfrac{1}{2T}. \\end{cases}$$
<p>PSD có dạng <b>cửa sổ chữ nhật lý tưởng</b> trong miền tần số, giới hạn nghiêm ngặt trong băng thông tối thiểu $B = \\frac{1}{2T}$ (nhỏ hơn một nửa so với búp chính $1/T$ của xung chữ nhật băng gốc!). Tuy nhiên do xung sinc kéo dài vô hạn nên không khả thi trực tiếp về mặt nhân quả (sẽ giải quyết ở Chương 9).</p>`,
      svg: {
        kind: "psd",
        mode: "ideal",
        caption: "Mật độ phổ công suất dạng chữ nhật lý tưởng của tín hiệu dùng xung sinc (giới hạn chặt trong [−1/2T, +1/2T])"
      }
    },
    {
      heading: "8.10 Tổng kết chương",
      bodyHtml: `<table class="fc-table">
  <thead>
    <tr><th>Dạng xung / Điều chế</th><th>Biểu thức PSD $G_s(f)$ (bit đồng xác suất)</th><th>Băng thông một phía</th><th>Nhận xét</th></tr>
  </thead>
  <tbody>
    <tr><td>NRZ lưỡng cực chữ nhật</td><td>$A^2 T\\,\\operatorname{sinc}^2(fT)$</td><td>$B_{\\text{null}} = 1/T$</td><td>Phổ vô hạn, không có vạch DC</td></tr>
    <tr><td>NRZ đơn cực chữ nhật</td><td>$\\frac{A^2 T}{4}\\operatorname{sinc}^2(fT) + \\frac{A^2}{4}\\delta(f)$</td><td>$B_{\\text{null}} = 1/T$</td><td>Tốn nửa công suất cho vạch DC</td></tr>
    <tr><td>BPSK thông dải chữ nhật</td><td>$\\frac{A^2 T}{4}[\\operatorname{sinc}^2((f-f_0)T) + \\operatorname{sinc}^2((f+f_0)T)]$</td><td>$B_{\\text{null}} = 2/T$</td><td>Gấp đôi băng thông băng gốc</td></tr>
    <tr><td>Xung sinc (băng gốc)</td><td>$A^2 T\\,\\operatorname{rect}_{1/T}(f)$</td><td>$B = 1/(2T)$</td><td>Băng thông nhỏ nhất, không nhân quả</td></tr>
  </tbody>
</table>
<ul>
  <li><b>Tiệm cận SNR cao:</b> $P_{rs}(e) \\approx \\frac{1}{2}A_{\\min}\\operatorname{erfc}(\\sqrt{d_{\\min}^2/(4N_0)})$ và $P_{rb}(e) \\approx \\frac{w_{\\min}}{2k}\\operatorname{erfc}(\\sqrt{d_{\\min}^2/(4N_0)})$.</li>
  <li><b>Gán nhãn Gray:</b> Tối thiểu hóa $w_{\\min} = A_{\\min}$, giúp $P_{rb}(e) \\approx P_{rs}(e)/k$.</li>
  <li><b>Wiener–Khinchin &amp; LTI:</b> $G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\}$, $P_s = \\int G_s(f)\\,df$, $G_r(f) = |H(f)|^2 G_s(f)$.</li>
</ul>`,
      svg: null
    }
  ],
  examTraps: [
    "Quên bình phương đáp ứng biên độ khi qua hệ LTI: PSD đầu ra là G_r(f) = |H(f)|²·G_s(f), KHÔNG phải H(f)·G_s(f) hay |H(f)|·G_s(f).",
    "Quên hệ số 1/T trong công thức PSD của dòng xung G_s(f) = (1/T)·S_a(f)·|P(f)|², hoặc quên tách vạch phổ rời rạc DC (μₐ²/T²)·|P(0)|²·δ(f) khi μₐ ≠ 0.",
    "Nhầm lẫn w_min và A_min khi bài KHÔNG dùng gán nhãn Gray: chỉ khi gán nhãn Gray thì w_min = A_min; nếu là mã nhị phân tự nhiên phải cộng đúng khoảng cách Hamming d_H của từng láng giềng.",
    "Nhầm băng thông null-to-null của BPSK thông dải (2/T) với băng gốc (1/T), hoặc nhầm với băng thông Nyquist của xung sinc (1/(2T)).",
    "Quên hệ số 1/4 khi dịch phổ thông dải: G_{s'}(f) = ¼[G_s(f−f₀) + G_s(f+f₀)] cho sóng mang biên độ 1 (hoặc A_c²/4 nếu nhân A_c·cos(2πf₀t)).",
    "Nhầm tỉ số khoảng cách theo Friis: đối cực lợi 3 dB nên d_anti = √2 · d_orth (chứ không phải d_orth/√2)."
  ]
});
