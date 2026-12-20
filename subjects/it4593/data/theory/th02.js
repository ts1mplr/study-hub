window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 2,
  title: "Tín hiệu",
  slide: "Lec02",
  summary: "Nền tảng về tín hiệu và 5 cặp phân loại (CT/DT & lấy mẫu Nyquist–aliasing, tương tự/số, tuần hoàn/không tuần hoàn & điều kiện rời rạc ω₀/2π ∈ ℚ, năng lượng/công suất & chứng minh 2 tập rời nhau, ngẫu nhiên/tất định), cùng các phép biến đổi thời gian (dịch, co/giãn, lật), cộng/nhân/tích chập và biến đổi Fourier.",
  sections: [
    {
      heading: "2.1 Tổng quan về tín hiệu",
      bodyHtml: `
<div class="th-def">
  <b>Định nghĩa (Tín hiệu – Signal):</b> Tín hiệu là một tập hợp thông tin hoặc dữ liệu mang theo một thông điệp nào đó. Ví dụ: tín hiệu truyền hình, tín hiệu điện thoại, doanh số hàng tháng của một tập đoàn, giá cuối ngày của thị trường chứng khoán. Trong môn học này, ta tập trung vào các tín hiệu là <b>hàm của thời gian</b> (giá trị thay đổi theo thời gian).
</div>
<p>Hai câu hỏi cốt lõi khi nghiên cứu tín hiệu:</p>
<ul>
  <li><b>Làm thế nào để đo lường một tín hiệu?</b> (Năng lượng, công suất, biên độ, phổ tần, kỳ vọng/phương sai...)</li>
  <li><b>Làm thế nào để phân biệt hai tín hiệu khác nhau?</b> (Dạng sóng, chu kỳ, khoảng cách Euclidean/Hamming, độ tương quan...)</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "2.2 Phân loại tín hiệu (5 cặp tiêu chí)",
      bodyHtml: `
<p>Phân loại tín hiệu giúp: (1) chọn đúng phương pháp xử lý (tương tự hay DSP), (2) thiết kế bộ lọc, bộ mã hóa, giao thức phù hợp, (3) chọn mô hình toán học (công thức tường minh hay xác suất–thống kê), (4) tối ưu lưu trữ/truyền dẫn, và (5) định hướng ứng dụng thực tế (phát thanh dùng tín hiệu công suất, truyền dữ liệu ngắt quãng dùng tín hiệu năng lượng).</p>
<p>Dựa trên tính chất, có <b>5 cặp phân loại chính</b>:</p>
<table class="fc-table">
  <thead><tr><th>STT</th><th>Cặp phân loại</th><th>Tiêu chí phân biệt cốt lõi</th></tr></thead>
  <tbody>
    <tr><td>1</td><td><b>Liên tục (CT) – Rời rạc (DT)</b></td><td>Miền <b>thời gian</b> ($t \\in \\mathbb{R}$ hay $n \\in \\mathbb{Z}$)</td></tr>
    <tr><td>2</td><td><b>Tương tự (Analog) – Số (Digital)</b></td><td>Miền <b>biên độ</b> (liên tục hay tập hữu hạn giá trị rời rạc, thường mã hóa nhị phân)</td></tr>
    <tr><td>3</td><td><b>Tuần hoàn – Không tuần hoàn</b></td><td>Có lặp lại chính xác sau chu kỳ $T_0 &gt; 0$ (hoặc $N \\in \\mathbb{Z}^+$) hay không</td></tr>
    <tr><td>4</td><td><b>Năng lượng – Công suất</b></td><td>$0 &lt; E_g &lt; \\infty$ (năng lượng) hay $0 &lt; P_g &lt; \\infty$ (công suất)</td></tr>
    <tr><td>5</td><td><b>Ngẫu nhiên (xác suất) – Tất định</b></td><td>Có thể dự đoán chính xác bằng công thức toán học hay chỉ mô tả bằng xác suất</td></tr>
  </tbody>
</table>
      `,
      svg: null
    },
    {
      heading: "2.3 Tín hiệu liên tục và rời rạc (theo thời gian) & Lấy mẫu Nyquist",
      bodyHtml: `
<ul>
  <li><b>Tín hiệu thời gian liên tục (Continuous-time – CT):</b> Xác định tại <i>mọi thời điểm</i> trong khoảng thời gian liên tục, ký hiệu $s(t)$ với $t \\in \\mathbb{R}$ (hoặc $\\mathbb{R}^+$). Thường xuất hiện trong tự nhiên: âm thanh, ánh sáng, nhiệt độ, điện áp tương tự.</li>
  <li><b>Tín hiệu thời gian rời rạc (Discrete-time – DT):</b> Chỉ xác định tại <i>các thời điểm rời rạc</i> (thường cách đều nhau), ký hiệu $s[n]$ với $n \\in \\mathbb{Z}$ — ví dụ $s[n] = \\sin(0.2\\pi n)$. Thường tạo ra bằng cách <b>lấy mẫu</b> tín hiệu liên tục: $s[n] = s(nT)$.</li>
</ul>

<h4>Mô hình toán học của quá trình lấy mẫu</h4>
<p>Lấy mẫu là phép nhân tín hiệu liên tục $s(t)$ với <b>chuỗi xung Dirac</b> (lược Dirac) có chu kỳ lấy mẫu $T = 1/f_s$:</p>
$$\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} \\delta(t - nT)$$
<p>trong đó giáo trình biểu diễn xung Dirac cơ bản $\\delta(t)$ ở dạng quy ước trực quan:</p>
$$\\delta(t) = \\begin{cases} 1, &amp; t = 0, \\\\ 0, &amp; t \\neq 0. \\end{cases}$$
<div class="th-note">
  <b>Lưu ý chặt chẽ về hàm Dirac $\\delta(t)$:</b> Trong giải tích tín hiệu chuẩn, $\\delta(t)$ là hàm suy rộng thỏa mãn $\\delta(t) = 0$ với $t \\neq 0$, tích phân đơn vị $\\int_{-\\infty}^{\\infty} \\delta(t)\\,dt = 1$, và <b>tính chất sàng (sifting)</b> $\\int_{-\\infty}^{\\infty} s(t)\\delta(t - t_0)\\,dt = s(t_0)$. (Dạng $\\delta(0)=1$ trong giáo trình tương ứng với xung đơn vị rời rạc Kronecker $\\delta[n]$ hoặc biểu diễn trực quan trọng số mẫu.)
</div>
<p>Kết quả sau lấy mẫu là:</p>
$$s_{\\text{samp}}(t) = s(t)\\,\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} s(nT)\\,\\delta(t - nT)$$
<p>Chỉ giữ dãy các giá trị biên độ tại $t = nT$, ta thu được tín hiệu thời gian rời rạc $s[n] = s(nT)$.</p>

<div class="th-thm">
  <b>Định lý 2.1 (Định lý lấy mẫu Nyquist–Shannon):</b> Nếu tần số cao nhất trong phổ tín hiệu là $f_{\\max}$, tín hiệu liên tục có thể được <b>tái tạo hoàn toàn chính xác</b> từ các mẫu của nó nếu tần số lấy mẫu $f_s$ thỏa mãn:
  $$f_s \\ge 2 f_{\\max}$$
  Đại lượng $f_N = 2 f_{\\max}$ gọi là <b>tần số (tốc độ) Nyquist</b>.
</div>

<h4>Hiện tượng chồng phổ (Aliasing)</h4>
<p>Khi lấy mẫu dưới ngưỡng Nyquist ($f_s &lt; 2 f_{\\max}$), các bản sao phổ dịch bởi bội số của $f_s$ trong miền tần số bị <b>chồng lấn lên nhau</b>. Thành phần tần số cao $f &gt; f_s/2$ bị "giả dạng" (alias) thành một tần số thấp hơn nằm trong $[-f_s/2, f_s/2]$, làm tín hiệu khôi phục bị méo và <b>không thể phục hồi chính xác</b> tín hiệu gốc. Để tránh aliasing trong thực tế, người ta đặt <b>bộ lọc thông thấp chống chồng phổ (anti-aliasing filter)</b> trước bộ lấy mẫu để cắt bỏ mọi tần số vượt quá $f_s/2$.</p>

<details class="th-ex">
  <summary>📝 Ví dụ 2.A (Bài tập 2.4 giáo trình) — Xác định tốc độ Nyquist &amp; kiểm tra aliasing (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Đề bài:</b> Một tín hiệu $x(t)$ có thành phần tần số cao nhất là $f_{\\max} = 6$ kHz.</p>
    <ul>
      <li><b>Tần số lấy mẫu tối thiểu (Nyquist):</b> $f_s \\ge 2 f_{\\max} = 2 \\times 6 = 12$ [kHz] (chu kỳ lấy mẫu tối đa $T_s \\le \\dfrac{1}{12000} \\approx 83.33\\,\\mu\\text{s}$).</li>
      <li>Nếu lấy mẫu với $f_s = 10$ kHz ($&lt; 12$ kHz): xảy ra <b>aliasing</b>. Thành phần $6$ kHz bị gập về tần số biểu kiến $|f - f_s| = |6 - 10| = 4$ kHz.</li>
      <li>Nếu lấy mẫu với $f_s = 16$ kHz ($&gt; 12$ kHz): thỏa mãn Nyquist (lấy mẫu dư), hoàn toàn khôi phục được tín hiệu gốc bằng bộ lọc thông thấp lý tưởng có tần số cắt $f_c \\in [6, 10]$ kHz.</li>
    </ul>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "2.4 Tín hiệu tương tự và tín hiệu số (phân biệt rõ với CT/DT)",
      bodyHtml: `
<ul>
  <li><b>Tín hiệu tương tự (Analog signal):</b> Biến thiên liên tục theo thời gian và nhận <b>mọi giá trị thực</b> trong một khoảng biên độ xác định. Ví dụ điển hình là tín hiệu điều hòa:
    $$s(t) = A \\cos(\\omega t + \\phi), \\qquad \\omega = 2\\pi f$$
    trong đó $A$ là biên độ, $\\omega$ là tần số góc [rad/s], $f$ là tần số [Hz], $\\phi$ là pha ban đầu [rad].</li>
  <li><b>Tín hiệu số (Digital signal):</b> Chỉ xác định tại thời điểm rời rạc và <b>biên độ chỉ nhận hữu hạn $L$ mức giá trị</b>, thường được mã hóa thành chuỗi bit <code>0</code> và <code>1</code>. Thu được từ tín hiệu tương tự qua 3 bước:
    <ol>
      <li><b>Lấy mẫu (Sampling)</b> theo định lý Nyquist–Shannon;</li>
      <li><b>Lượng tử hóa (Quantization):</b> Chia biên độ thành $L$ khoảng ($L$ mức lượng tử), ánh xạ mỗi mẫu thực về mức gần nhất. Việc làm tròn luôn gây ra <b>nhiễu lượng tử (quantization noise)</b> — có thể giảm bằng cách tăng $L$ (tăng số bit/mẫu) nhưng <i>không thể triệt tiêu hoàn toàn</i>;</li>
      <li><b>Mã hóa (Encoding):</b> Gán mỗi mức lượng tử thành một tổ hợp bit nhị phân.</li>
    </ol>
  </li>
</ul>

<h4>Bảng phân biệt 2 cặp khái niệm (tránh nhầm lẫn kinh điển!)</h4>
<div class="th-note">
  <b>Cảnh báo:</b> <i>Liên tục/rời rạc</i> nói về <b>trục thời gian</b> (trục hoành), còn <i>Tương tự/số</i> nói về <b>trục biên độ</b> (trục tung). Hai cặp này hoàn toàn độc lập và tạo thành 4 tổ hợp:
</div>
<table class="fc-table">
  <thead><tr><th>Trục thời gian \\ Trục biên độ</th><th>Biên độ liên tục (Analog)</th><th>Biên độ rời rạc hữu hạn (Digital)</th></tr></thead>
  <tbody>
    <tr>
      <td><b>Thời gian liên tục (CT)</b></td>
      <td><b>CT Analog</b><br/>Tín hiệu vật lý tự nhiên: sóng âm, điện áp AC, $A\\cos(\\omega t + \\phi)$</td>
      <td><b>CT Digital</b><br/>Dạng sóng nhị phân NRZ/RZ giữ mức liên tục trong từng khoảng $T_b$ (truyền trên cáp đồng)</td>
    </tr>
    <tr>
      <td><b>Thời gian rời rạc (DT)</b></td>
      <td><b>DT Analog</b><br/>Chuỗi mẫu sau <i>lấy mẫu</i> nhưng <i>chưa lượng tử hóa</i> (PAM tương tự, $s[n] = \\sin(0.2\\pi n)$)</td>
      <td><b>DT Digital</b><br/>Chuỗi số sau cả lấy mẫu &amp; lượng tử hóa (mẫu WAV/PCM lưu trong máy tính, chuỗi bit $u_T[i] \\in \\{0,1\\}$)</td>
    </tr>
  </tbody>
</table>
      `,
      svg: null
    },
    {
      heading: "2.5 Tín hiệu tuần hoàn và tín hiệu không tuần hoàn",
      bodyHtml: `
<div class="th-def">
  <b>Định nghĩa:</b>
  <ul>
    <li><b>Miền liên tục:</b> $g(t)$ là <b>tuần hoàn</b> nếu tồn tại hằng số dương $T_0 &gt; 0$ sao cho:
      $$g(t) = g(t + T_0), \\quad \\forall t$$
      Giá trị $T_0$ dương <i>nhỏ nhất</i> thỏa mãn gọi là <b>chu kỳ cơ bản</b> (fundamental period), và $f_0 = 1/T_0$, $\\omega_0 = 2\\pi/T_0$.</li>
    <li><b>Miền rời rạc:</b> $x[n]$ là <b>tuần hoàn</b> nếu tồn tại <b>số nguyên dương</b> $N \\in \\mathbb{Z}^+$ sao cho:
      $$x[n] = x[n + N], \\quad \\forall n \\in \\mathbb{Z}$$</li>
  </ul>
  Tín hiệu không thỏa mãn điều kiện trên gọi là <b>không tuần hoàn</b>.
</div>

<h4>Các hàm tuần hoàn cơ bản &amp; công thức Euler</h4>
<p>Trong miền liên tục, $\\sin(\\omega_0 t)$, $\\cos(\\omega_0 t)$ và $e^{j\\omega_0 t}$ <b>luôn tuần hoàn</b> với chu kỳ $T_0 = \\dfrac{2\\pi}{\\omega_0}$. Theo công thức Euler:</p>
$$e^{j\\omega_0 t} = \\cos(\\omega_0 t) + j \\sin(\\omega_0 t), \\qquad j^2 = -1$$
<p>Đặc điểm nổi bật: tín hiệu tuần hoàn có thể biểu diễn bằng <b>chuỗi Fourier</b> (phổ tần vạch rời rạc), giúp phân tích và lọc tín hiệu hiệu quả.</p>

<div class="th-thm">
  <b>Điều kiện tuần hoàn của tín hiệu điều hòa rời rạc $x[n] = A\\cos(\\omega_0 n + \\phi)$ (hoặc $e^{j\\omega_0 n}$):</b><br/>
  Ta cần $x[n+N] = x[n] \\iff \\omega_0 N = 2\\pi m$ với $m, N \\in \\mathbb{Z}^+$, tương đương:
  $$\\frac{\\omega_0}{2\\pi} = \\frac{f_0}{f_s} = \\frac{m}{N} \\in \\mathbb{Q}$$
  (tức là phải là <b>số hữu tỉ</b>).<br/>
  Khi $\\dfrac{m}{N}$ là <b>phân số tối giản</b>, chu kỳ cơ bản rời rạc chính là mẫu số $N$.<br/>
  <i>Tổng hai tín hiệu tuần hoàn</i> $x_1(t)$ (chu kỳ $T_1$) và $x_2(t)$ (chu kỳ $T_2$) chỉ tuần hoàn khi $\\dfrac{T_1}{T_2} \\in \\mathbb{Q}$; khi đó chu kỳ chung là bội chung nhỏ nhất $T = \\operatorname{BCNN}(T_1, T_2)$.
</div>

<details class="th-ex">
  <summary>📝 Ví dụ 2.B — Kiểm tra tính tuần hoàn của tín hiệu rời rạc &amp; tổng tín hiệu (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <ol>
      <li>$x_1[n] = \\sin(0.2\\pi n)$: Ta có $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{0.2\\pi}{2\\pi} = \\dfrac{1}{10} \\in \\mathbb{Q}$ (tối giản) $\\Rightarrow$ <b>tuần hoàn</b> với chu kỳ cơ bản $N = 10$.</li>
      <li>$x_2[n] = \\cos(2n)$: Ta có $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{2}{2\\pi} = \\dfrac{1}{\\pi} \\notin \\mathbb{Q}$ (vô tỉ!) $\\Rightarrow$ <b>KHÔNG tuần hoàn</b> (dù $\\cos(2t)$ liên tục lại tuần hoàn với $T_0 = \\pi$!).</li>
      <li>$x_3[n] = \\cos\\left(\\dfrac{3\\pi}{4}n\\right)$: $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{3}{8} \\in \\mathbb{Q}$ (tối giản) $\\Rightarrow$ <b>tuần hoàn</b> với chu kỳ cơ bản $N = 8$.</li>
      <li>$x_4(t) = \\cos(2\\pi t) + \\cos(3t)$: Chu kỳ lần lượt $T_1 = 1$ và $T_2 = \\dfrac{2\\pi}{3}$. Vì $\\dfrac{T_1}{T_2} = \\dfrac{3}{2\\pi} \\notin \\mathbb{Q} \\Rightarrow x_4(t)$ <b>KHÔNG tuần hoàn</b>.</li>
    </ol>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "2.6 Tín hiệu năng lượng và tín hiệu công suất",
      bodyHtml: `
<h4>Năng lượng tín hiệu $E_g$ &amp; Tín hiệu năng lượng</h4>
<p>Năng lượng phản ánh "cường độ tích lũy" của tín hiệu trên toàn bộ trục thời gian:</p>
<ul>
  <li><b>Liên tục:</b> với tín hiệu thực và tín hiệu phức lần lượt là:
    $$E_g = \\int_{-\\infty}^{\\infty} g^2(t)\\,dt, \\qquad E_g = \\int_{-\\infty}^{\\infty} g^*(t)g(t)\\,dt = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt$$
  </li>
  <li><b>Rời rạc:</b>
    $$E_g = \\sum_{n=-\\infty}^{\\infty} |x[n]|^2$$
    (bằng $\\sum_{n=-\\infty}^{\\infty} x^2[n]$ khi tín hiệu thực).
  </li>
</ul>
<p>Tín hiệu được gọi là <b>tín hiệu năng lượng (energy signal)</b> nếu năng lượng hữu hạn (và khác 0): $0 &lt; E_g &lt; \\infty$. <i>Điều kiện cần:</i> biên độ phải tiến về 0 khi $|t| \\to \\infty$ (ví dụ xung hữu hạn, hàm mũ tắt dần).</p>

<h4>Công suất trung bình $P_g$ &amp; Tín hiệu công suất</h4>
<p>Công suất trung bình phản ánh mức năng lượng trung bình trên một đơn vị thời gian:</p>
<ul>
  <li><b>Liên tục (hai cách viết tương đương trong giáo trình):</b>
    $$P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |g(t)|^2\\,dt = \\lim_{T \\to \\infty} \\frac{1}{2T} \\int_{-T}^{T} |g(t)|^2\\,dt$$
    (Nếu $g(t)$ <i>tuần hoàn chu kỳ $T_0$</i>, chỉ cần tính trung bình trên đúng 1 chu kỳ: $P_g = \\dfrac{1}{T_0}\\int_{t_0}^{t_0+T_0} |g(t)|^2\\,dt$!)
  </li>
  <li><b>Rời rạc:</b>
    $$P_g = \\lim_{N \\to \\infty} \\frac{1}{2N + 1} \\sum_{n=-N}^{N} |x[n]|^2$$
  </li>
</ul>
<p>Tín hiệu được gọi là <b>tín hiệu công suất (power signal)</b> nếu công suất trung bình hữu hạn và khác 0: $0 &lt; P_g &lt; \\infty$.</p>

<div class="th-thm">
  <b>Định lý — Hai tập tín hiệu năng lượng và công suất rời nhau (không giao nhau):</b>
  Một tín hiệu <b>KHÔNG THỂ</b> vừa là tín hiệu năng lượng vừa là tín hiệu công suất!
  <ul>
    <li><b>Chứng minh 1 (Nếu là tín hiệu năng lượng):</b> Khi $E_g &lt; \\infty$, ta có:
      $$P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |g(t)|^2\\,dt = \\lim_{T \\to \\infty} \\frac{E_g}{T} = 0$$
      Do đó $P_g = 0$ (không thỏa $0 &lt; P_g &lt; \\infty$).</li>
    <li><b>Chứng minh 2 (Nếu là tín hiệu công suất):</b> Khi $P_g &gt; 0$ hữu hạn, ta có $E_g = \\lim_{T\\to\\infty} (T \\cdot P_g) = \\infty$, nên không thỏa $E_g &lt; \\infty$.</li>
  </ul>
  <i>Lưu ý:</i> Tồn tại <b>nhóm thứ 3</b> — tín hiệu <b>không phải cả hai</b> (cả $E_g = \\infty$ và $P_g = \\infty$), ví dụ $g(t) = e^{2t} u(t)$ (Hình 2.6 giáo trình) hoặc $g(t) = t\\,u(t)$.
</div>

<h4>Bảng kết quả nhanh $E_g$ và $P_g$ của các tín hiệu chuẩn</h4>
<table class="fc-table">
  <thead><tr><th>Tín hiệu $g(t)$ hoặc $x[n]$</th><th>Năng lượng $E_g$</th><th>Công suất $P_g$</th><th>Phân loại</th></tr></thead>
  <tbody>
    <tr><td>Xung chữ nhật $A\\,P_T(t)$ (độ rộng $T$)</td><td>$A^2 T$</td><td>$0$</td><td><b>Năng lượng</b></td></tr>
    <tr><td>Hàm mũ tắt dần $A e^{-\\alpha t} u(t)$ ($\\alpha &gt; 0$)</td><td>$\\dfrac{A^2}{2\\alpha}$</td><td>$0$</td><td><b>Năng lượng</b></td></tr>
    <tr><td>Tín hiệu Hình 2.5: $\\sin(2\\pi t)e^{-t}u(t)$</td><td>$\\dfrac{\\pi^2}{1 + 4\\pi^2} \\approx 0.244$</td><td>$0$</td><td><b>Năng lượng</b></td></tr>
    <tr><td>Sóng hình sin/cos $A\\cos(\\omega_0 t + \\theta)$</td><td>$\\infty$</td><td>$\\dfrac{A^2}{2}$</td><td><b>Công suất</b></td></tr>
    <tr><td>Hàm mũ phức $A e^{j(\\omega_0 t + \\theta)}$</td><td>$\\infty$</td><td>$A^2$</td><td><b>Công suất</b></td></tr>
    <tr><td>Hàm hằng $g(t) = C$ ($C \\neq 0$)</td><td>$\\infty$</td><td>$C^2$</td><td><b>Công suất</b></td></tr>
    <tr><td>Hàm bậc thang $A\\,u(t)$</td><td>$\\infty$</td><td>$\\dfrac{A^2}{2}$</td><td><b>Công suất</b></td></tr>
    <tr><td>Chuỗi mũ rời rạc $a^n u[n]$ ($|a| &lt; 1$)</td><td>$\\dfrac{1}{1 - |a|^2}$</td><td>$0$</td><td><b>Năng lượng</b></td></tr>
    <tr><td>Hàm dốc $t\\,u(t)$ hoặc $e^{2t} u(t)$</td><td>$\\infty$</td><td>$\\infty$</td><td><b>Không phải cả hai</b></td></tr>
  </tbody>
</table>

<details class="th-ex">
  <summary>📝 Ví dụ 2.1 (giáo trình) — Tính công suất sóng hình sin g(t) = A cos(ω₀t + θ) (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    $$P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} A^2 \\cos^2(\\omega_0 t + \\theta)\\,dt = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} \\frac{A^2}{2}\\bigl(1 + \\cos(2\\omega_0 t + 2\\theta)\\bigr)\\,dt$$
    $$= \\frac{A^2}{2} \\lim_{T \\to \\infty} \\left(\\frac{1}{T}\\int_{-T/2}^{T/2} dt + \\frac{1}{T}\\int_{-T/2}^{T/2} \\cos(2\\omega_0 t + 2\\theta)\\,dt\\right) = \\frac{A^2}{2}$$
    <p>Vì $\\left|\\int_{-T/2}^{T/2} \\cos(2\\omega_0 t + 2\\theta)\\,dt\\right| \\le \\dfrac{1}{|\\omega_0|}$ hữu hạn nên khi chia cho $T \\to \\infty$ thành phần thứ hai triệt tiêu về $0$. Vì $0 &lt; P_g = \\dfrac{A^2}{2} &lt; \\infty$, đây là <b>tín hiệu công suất</b> ($E_g = \\infty$).</p>
  </div>
</details>

<details class="th-ex">
  <summary>📝 Ví dụ 2.C — Tính năng lượng hàm mũ tắt dần, Hình 2.5 &amp; tín hiệu phức/rời rạc (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>1) $g(t) = A e^{-\\alpha t} u(t)$ ($\\alpha &gt; 0$):</b></p>
    $$E_g = \\int_0^{\\infty} A^2 e^{-2\\alpha t}\\,dt = A^2 \\left[-\\frac{e^{-2\\alpha t}}{2\\alpha}\\right]_0^{\\infty} = \\frac{A^2}{2\\alpha} &lt; \\infty$$
    <p>$\\Rightarrow$ <b>tín hiệu năng lượng</b>, $P_g = 0$.</p>
    <p><b>2) Tín hiệu phức $g(t) = 3 e^{j 5 t}$:</b> Vì $|g(t)|^2 = |3|^2 |e^{j5t}|^2 = 9$ (chú ý <i>không</i> có thừa số $1/2$ như $\\cos$!), nên:</p>
    $$P_g = \\lim_{T\\to\\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} 9\\,dt = 9 &lt; \\infty$$
    <p>$\\Rightarrow$ <b>tín hiệu công suất</b>, $E_g = \\infty$.</p>
    <p><b>3) Tín hiệu rời rạc $x[n] = (0.5)^n u[n]$:</b></p>
    $$E_x = \\sum_{n=0}^{\\infty} (0.5)^{2n} = \\sum_{n=0}^{\\infty} (0.25)^n = \\frac{1}{1 - 0.25} = \\frac{4}{3} &lt; \\infty$$
    <p>$\\Rightarrow$ <b>tín hiệu năng lượng</b>, $P_x = 0$.</p>
    <p><b>4) Kiểm chứng Hình 2.5 giáo trình: $g(t) = \\sin(2\\pi t) e^{-t} u(t)$:</b></p>
    $$E_g = \\int_0^{\\infty} \\sin^2(2\\pi t) e^{-2t}\\,dt = \\frac{1}{2}\\int_0^{\\infty} (1 - \\cos(4\\pi t)) e^{-2t}\\,dt = \\frac{1}{2}\\left(\\frac{1}{2} - \\frac{2}{4 + 16\\pi^2}\\right) = \\frac{\\pi^2}{1 + 4\\pi^2} \\approx 0.244$$
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "2.7 Tín hiệu ngẫu nhiên và tín hiệu tất định",
      bodyHtml: `
<ul>
  <li><b>Tín hiệu tất định (Deterministic signal):</b> Giá trị được xác định <i>hoàn toàn</i> bởi một hàm toán học tại mọi thời điểm; có thể dự đoán chính xác 100% giá trị từ các tham số đầu vào. Thường dùng trong lý thuyết, mô phỏng, thiết kế mạch và điều khiển.</li>
  <li><b>Tín hiệu ngẫu nhiên (Random / Probabilistic signal):</b> Giá trị không theo quy luật xác định, không dự đoán trước chính xác được (ví dụ: nhiễu nhiệt trong mạch điện tử, biến động kênh vô tuyến, tiếng ồn, tài chính). Được mô hình hóa bằng các <b>biến ngẫu nhiên</b> và phân tích bằng công cụ xác suất–thống kê.</li>
</ul>

<h4>Các đặc trưng thống kê cốt lõi của tín hiệu ngẫu nhiên $X(t)$</h4>
<table class="fc-table">
  <thead><tr><th>Đặc trưng</th><th>Công thức / Ký hiệu</th><th>Ý nghĩa</th></tr></thead>
  <tbody>
    <tr><td><b>Kỳ vọng (Mean)</b></td><td>$\\mu_X(t) = E\\{X(t)\\}$</td><td>Giá trị trung bình thống kê của tín hiệu</td></tr>
    <tr><td><b>Phương sai (Variance)</b></td><td>$\\sigma_X^2(t) = E\\{|X(t) - \\mu_X(t)|^2\\}$</td><td>Mức độ biến động/phân tán quanh kỳ vọng (khi $\\mu_X = 0$, $\\sigma_X^2$ chính là công suất trung bình!)</td></tr>
    <tr><td><b>Hàm tự tương quan (Autocorrelation)</b></td><td>$R_X(t_1, t_2) = E\\{X(t_1)X^*(t_2)\\}$<br/>Với quá trình <b>dừng (stationary)</b>: $R_X(\\tau) = E\\{X(t)X^*(t+\\tau)\\}$</td><td>Mối liên hệ giữa giá trị tín hiệu tại 2 thời điểm cách nhau $\\tau$ (khi dừng chỉ phụ thuộc độ lệch $\\tau$, không phụ thuộc thời điểm tuyệt đối)</td></tr>
    <tr><td><b>Mật độ phổ công suất (PSD)</b></td><td>$G_X(f) = \\mathcal{F}\\{R_X(\\tau)\\}$</td><td>Phân bố công suất của tín hiệu ngẫu nhiên theo tần số (định lý Wiener–Khinchin)</td></tr>
  </tbody>
</table>

<h4>Phân phối xác suất thường gặp &amp; lọc nhiễu</h4>
<ul>
  <li><b>Phân phối chuẩn Gaussian $\\mathcal{N}(\\mu, \\sigma^2)$:</b> Mô hình chuẩn của nhiễu nhiệt/nhiễu trắng AWGN trong hệ thống truyền thông điện tử:
    $$f_X(x) = \\frac{1}{\\sqrt{2\\pi}\\,\\sigma}\\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$$
  </li>
  <li>Các phân phối khác: <b>Poisson</b> (số sự kiện/gói tin đến trong khoảng thời gian), <b>Bernoulli</b> (bit nhị phân 0/1).</li>
  <li><b>Ứng dụng lọc tín hiệu ngẫu nhiên:</b> Hai thuật toán kinh điển được giáo trình nêu để giảm nhiễu và khôi phục tín hiệu gốc là <b>lọc Kalman</b> và <b>lọc Wiener</b>.</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "2.8 Các phép toán biến đổi thời gian (dịch, co/giãn, lật)",
      bodyHtml: `
<p>Cho tín hiệu gốc $x(t)$, xét ba phép biến đổi cơ bản trên trục thời gian:</p>
<table class="fc-table">
  <thead><tr><th>Phép biến đổi</th><th>Biểu thức</th><th>Quy tắc &amp; Ý nghĩa vật lý</th></tr></thead>
  <tbody>
    <tr>
      <td><b>Dịch thời gian</b> (Time shifting)</td>
      <td>$y(t) = x(t - T)$<br/>$y(t) = x(t + T)$ ($T &gt; 0$)</td>
      <td>$x(t - T)$: dịch <b>sang phải</b> $T$ đơn vị (phiên bản <b>trễ</b>).<br/>$x(t + T)$: dịch <b>sang trái</b> $T$ đơn vị (phiên bản <b>sớm</b>).</td>
    </tr>
    <tr>
      <td><b>Co / giãn thời gian</b> (Time scaling)</td>
      <td>$y(t) = x(kt)$ hoặc $x(t/k)$</td>
      <td>Với $k &gt; 1$: $x(kt)$ là phiên bản <b>nén</b> $k$ lần (chạy nhanh hơn).<br/>Với $0 &lt; k &lt; 1$: $x(kt)$ là phiên bản <b>giãn / mở rộng</b> $1/k$ lần (chậm hơn).</td>
    </tr>
    <tr>
      <td><b>Đảo ngược / lật thời gian</b> (Time inversion)</td>
      <td>$y(t) = x(-t)$</td>
      <td>Trường hợp đặc biệt của co/giãn với $k = -1$: đối xứng gương tín hiệu qua trục tung ($t = 0$).</td>
    </tr>
  </tbody>
</table>

<div class="th-note">
  <b>Quy tắc "vàng" khi kết hợp nhiều phép biến đổi $y(t) = x(at + b)$:</b>
  <ul>
    <li><b>Cách 1 (Dịch trước → Co/giãn &amp; Lật sau):</b> (1) $x_1(t) = x(t + b)$, (2) $y(t) = x_1(at) = x(at + b)$. <i>(Dễ làm nhất, ít sai dấu!)</i></li>
    <li><b>Cách 2 (Co/giãn &amp; Lật trước → Dịch sau):</b> Viết $x(at + b) = x\\!\\left(a\\left(t + \\dfrac{b}{a}\\right)\\right)$: (1) $x_1(t) = x(at)$, (2) $y(t) = x_1(t + b/a)$.</li>
    <li><b>Mẹo kiểm tra nhanh bằng đầu mút:</b> Nếu $x(u)$ khác 0 trên $u \\in [u_1, u_2]$, giải bất phương trình $u_1 \\le at + b \\le u_2$ để tìm khoảng tồn tại của $y(t)$!</li>
  </ul>
</div>

<h4>Tác động của phép biến đổi lên năng lượng $E_x$ và công suất $P_x$ <i>(rất hay ra thi!)</i></h4>
<table class="fc-table">
  <thead><tr><th>Tín hiệu biến đổi $y(t)$</th><th>Năng lượng $E_y$</th><th>Công suất $P_y$</th></tr></thead>
  <tbody>
    <tr><td>Dịch thời gian $x(t - t_0)$</td><td>$E_y = E_x$ (không đổi)</td><td>$P_y = P_x$ (không đổi)</td></tr>
    <tr><td>Lật thời gian $x(-t)$</td><td>$E_y = E_x$ (không đổi)</td><td>$P_y = P_x$ (không đổi)</td></tr>
    <tr><td>Co / giãn thời gian $x(at)$ ($a \\neq 0$)</td><td>$E_y = \\dfrac{1}{|a|}\\,E_x$</td><td>$P_y = P_x$ (không đổi!)</td></tr>
    <tr><td>Khuếch đại biên độ $A\\,x(t)$</td><td>$E_y = A^2\\,E_x$</td><td>$P_y = A^2\\,P_x$</td></tr>
  </tbody>
</table>

<details class="th-ex">
  <summary>📝 Ví dụ 2.D (Bài tập 2.3 giáo trình) — Vẽ và mô tả x(t−1), x(2t), x(−t+1) với rect(t) (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p>Cho $x(t) = \\operatorname{rect}(t) = 1$ trên $[-1, 1]$ và $0$ ngoài khoảng đó (năng lượng gốc $E_x = 2$):</p>
    <ol>
      <li><b>$x(t - 1)$:</b> Giải $-1 \\le t - 1 \\le 1 \\iff 0 \\le t \\le 2$. Là xung chữ nhật cao $1$ trên $[0, 2]$ (dịch phải 1). Năng lượng $E = 2$.</li>
      <li><b>$x(2t)$:</b> Giải $-1 \\le 2t \\le 1 \\iff -0.5 \\le t \\le 0.5$. Là xung chữ nhật cao $1$ trên $[-0.5, 0.5]$ (nén đôi theo trục $t$). Năng lượng $E = E_x / 2 = 1$.</li>
      <li><b>$x(-t + 1)$:</b> Giải $-1 \\le -t + 1 \\le 1 \\iff -2 \\le -t \\le 0 \\iff 0 \\le t \\le 2$. (Dịch trái 1 được $[-2, 0]$, rồi lật qua $t=0$ được $[0, 2]$!) Vì $x(t)$ đối xứng chẵn nên kết quả trùng $x(t-1)$. Năng lượng $E = 2$.</li>
    </ol>
  </div>
</details>
      `,
      svg: {
        kind: "transform",
        title: "Biến đổi x(t)",
        xMin: -3,
        xMax: 4,
        yMin: -0.4,
        yMax: 1.5,
        series: [
          { label: "x(t)", color: "primary", points: [[-3, 0], [0, 0], [0, 1], [2, 0], [4, 0]] },
          { label: "x(t−1) [dịch phải]", color: "ok", dashed: true, points: [[-3, 0], [1, 0], [1, 1], [3, 0], [4, 0]] },
          { label: "x(−t+1) [lật + dịch]", color: "bad", points: [[-3, 0], [-1, 0], [1, 1], [1, 0], [4, 0]] }
        ],
        caption: "Minh họa phép dịch phải x(t−1) và kết hợp lật–dịch x(−t+1) trên xung bất đối xứng x(t) (hình tam giác vuông trên [0, 2])."
      }
    },
    {
      heading: "2.8 (bổ trợ) Cộng, nhân, tích chập & Biến đổi Fourier",
      bodyHtml: `
<p>Để phân tích tín hiệu trong hệ thống tuyến tính bất biến (LTI) và các chương sau (lọc, phổ, điều chế), ta cần nắm chắc 4 phép toán cơ bản tiếp theo:</p>
<table class="fc-table">
  <thead><tr><th>Phép toán</th><th>Công thức</th><th>Ứng dụng trong truyền thông</th></tr></thead>
  <tbody>
    <tr><td><b>Cộng tín hiệu</b></td><td>$y(t) = x_1(t) + x_2(t)$</td><td>Mô hình tín hiệu cộng nhiễu $r(t) = s(t) + n(t)$, ghép tín hiệu</td></tr>
    <tr><td><b>Nhân tín hiệu</b></td><td>$y(t) = x_1(t) \\cdot x_2(t)$</td><td>Lấy mẫu $s(t)\\delta_T(t)$, điều chế sóng mang $s(t)\\cos(2\\pi f_c t)$, cửa sổ hóa</td></tr>
    <tr><td><b>Tích chập (Convolution)</b></td><td>$(x \\otimes h)(t) = \\displaystyle\\int_{-\\infty}^{\\infty} x(\\tau)\\,h(t - \\tau)\\,d\\tau$</td><td>Ngõ ra của hệ thống LTI với đáp ứng xung $h(t)$ (rời rạc: $\\sum_k x[k]h[n-k]$)</td></tr>
    <tr><td><b>Biến đổi Fourier</b></td><td>$G(f) = \\mathcal{F}\\{g(t)\\} = \\displaystyle\\int_{-\\infty}^{\\infty} g(t)\\,e^{-j2\\pi f t}\\,dt$</td><td>Chuyển tín hiệu từ miền thời gian sang miền tần số (phổ)</td></tr>
  </tbody>
</table>
<h4>Các tính chất cốt lõi của biến đổi Fourier</h4>
<ul>
  <li><b>Dịch thời gian:</b> $\\mathcal{F}\\{g(t - t_0)\\} = G(f)\\,e^{-j2\\pi f t_0}$ (giữ nguyên phổ biên độ $|G(f)|$, chỉ lệch pha).</li>
  <li><b>Co giãn thời gian:</b> $\\mathcal{F}\\{g(at)\\} = \\dfrac{1}{|a|}\\,G\\!\\left(\\dfrac{f}{a}\\right)$ (<i>nén theo thời gian ⇔ giãn rộng băng thông</i>!).</li>
  <li><b>Tích chập ↔ Phép nhân:</b> $\\mathcal{F}\\{x(t) \\otimes h(t)\\} = X(f)\\,H(f)$.</li>
  <li><b>Xung chữ nhật ↔ Hàm sinc:</b> $\\mathcal{F}\\{P_T(t)\\} = T\\,\\operatorname{sinc}(fT)$ (tâm xung tại $t = 0$; nếu lệch $T/2$ nhân thêm $e^{-j\\pi f T}$).</li>
  <li><b>Định lý Parseval (bảo toàn năng lượng):</b> $E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |G(f)|^2\\,df$.</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "2.9 Tổng kết chương & Giải bài tập phân loại nhanh",
      bodyHtml: `
<ul>
  <li>Tín hiệu là hàm mang thông tin (thường theo thời gian) và được phân loại theo <b>5 cặp tiêu chí</b>: CT–DT, Tương tự–Số, Tuần hoàn–Không tuần hoàn, Năng lượng–Công suất, Tất định–Ngẫu nhiên.</li>
  <li><b>Lấy mẫu Nyquist–Shannon:</b> $f_s \\ge 2f_{\\max}$ để tránh hiện tượng chồng phổ (aliasing); <b>lượng tử hóa</b> luôn gây ra sai số (nhiễu lượng tử).</li>
  <li>Tín hiệu năng lượng ($0 &lt; E_g &lt; \\infty \\Rightarrow P_g = 0$) và tín hiệu công suất ($0 &lt; P_g &lt; \\infty \\Rightarrow E_g = \\infty$) là <b>hai tập rời nhau</b>; có tín hiệu không thuộc tập nào.</li>
  <li>Các phép biến đổi thời gian $x(t \\pm T)$, $x(kt)$, $x(-t)$ là công cụ nền tảng cho tích chập, ghép dạng sóng truyền và phân tích phổ Fourier.</li>
</ul>

<details class="th-ex">
  <summary>📝 Ví dụ 2.E (Bài tập 2.1 &amp; 2.2 giáo trình) — Phân loại 4 tín hiệu thực tế (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Bài 2.1:</b> CT/DT phân biệt theo <i>miền thời gian</i> (liên tục hay rời rạc); Tương tự/Số phân biệt theo <i>miền biên độ</i> (liên tục hay hữu hạn mức mã hóa nhị phân).</p>
    <table class="fc-table">
      <thead><tr><th>Tín hiệu (Bài 2.2)</th><th>CT/DT</th><th>Analog/Digital</th><th>Tuần hoàn?</th><th>Năng lượng / Công suất</th><th>Tất định / Ngẫu nhiên</th></tr></thead>
      <tbody>
        <tr><td>1. Nhiệt độ đo mỗi phút trong ngày</td><td>Rời rạc (DT)</td><td>Tương tự (nếu chưa lượng tử) / Số (nếu qua ADC)</td><td>Không (hữu hạn mẫu)</td><td>Năng lượng (đo hữu hạn 1440 mẫu)</td><td>Ngẫu nhiên</td></tr>
        <tr><td>2. $x(t) = \\sin(2\\pi t)$</td><td>Liên tục (CT)</td><td>Tương tự (Analog)</td><td>Tuần hoàn ($T_0 = 1$ s)</td><td>Công suất ($P = 1/2$)</td><td>Tất định</td></tr>
        <tr><td>3. Chuỗi nhịp tim từ cảm biến sinh học</td><td>Rời rạc (DT)</td><td>Số (sau ADC)</td><td>Gần tuần hoàn (không tuyệt đối)</td><td>Năng lượng (nếu hữu hạn) / Công suất</td><td>Ngẫu nhiên</td></tr>
        <tr><td>4. $x[n] = \\{0, 1, 0, 1, \\dots\\}$</td><td>Rời rạc (DT)</td><td>Số (Digital)</td><td>Tuần hoàn ($N = 2$)</td><td>Công suất ($P = 1/2$)</td><td>Tất định</td></tr>
      </tbody>
    </table>
  </div>
</details>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm CT/DT (trục thời gian) với Analog/Digital (trục biên độ): tín hiệu đã lấy mẫu nhưng chưa lượng tử hóa là rời rạc tương tự (DT Analog), còn xung NRZ truyền trên cáp là liên tục số (CT Digital).",
    "Trong miền rời rạc, cos(ω₀n) KHÔNG phải lúc nào cũng tuần hoàn! Phải kiểm tra ω₀/(2π) ∈ ℚ (hữu tỉ). Ví dụ cos(2n) là KHÔNG tuần hoàn vì 1/π vô tỉ.",
    "Nghĩ rằng một tín hiệu có thể vừa là năng lượng vừa là công suất — sai! Hai tập này rời nhau hoàn toàn (chưa kể còn nhóm thứ 3 không thuộc cả hai như e^(2t)u(t) hay t·u(t)).",
    "Nhầm công suất hàm mũ phức Ae^(jω₀t) bằng A²/2 — thực tế |e^(jω₀t)|² = 1 nên P = A², chỉ có sóng sin/cos thực mới có hệ số 1/2.",
    "Sai dấu và sai thứ tự khi vẽ x(at + b): luôn dịch trước (x(t + b)) rồi mới co/giãn & lật theo t, hoặc viết lại thành x(a(t + b/a)) rồi kiểm tra lại hai đầu mút khoảng tồn tại.",
    "Quên hệ số 1/|a| khi tính năng lượng tín hiệu co/giãn: E_{x(at)} = E_x / |a| (trong khi công suất P_{x(at)} = P_x không đổi!)."
  ]
});
