window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 3,
  title: "Các hệ thống truyền thông kỹ thuật số",
  slide: "Lec03",
  summary: "Cấu trúc hệ thống truyền thông số: kênh có dây vs không dây, 5 nhóm đại lượng đặc trưng (Rb, B, SNR, BER/SER, độ phức tạp & độ trễ), chuỗi bit nhị phân lý tưởng (kỳ vọng, phương sai, độc lập, đồng hồ), chùm tín hiệu M (m = 2^k, T = kTb, Rs = Rb/k), không gian & khoảng cách Hamming, gán nhãn nhị phân/Gray, ghép dạng sóng truyền qua phép dịch t − nT, và các dạng sóng thực tế NRZ, RZ, Manchester, m-PAM, m-ASK, m-PSK, m-FSK.",
  sections: [
    {
      heading: "3.1 Các khái niệm cơ bản về hệ thống truyền thông số",
      bodyHtml: `
<div class="th-def">
  <b>Hệ thống truyền thông số (Digital Communication System):</b> Phương pháp truyền tải thông tin trong đó dữ liệu được mã hóa và điều chế thành tín hiệu số để truyền qua kênh vật lý, giúp tăng cường khả năng chống nhiễu, bảo mật và tối ưu hiệu quả truyền tải.
  <br/><i>Ví dụ tiêu biểu:</i> Mạng di động 2G/3G/4G/5G, thông tin vệ tinh, thông tin quang, bộ điều giải (<b>modem</b> = <i>mo</i>dulator–<i>dem</i>odulator).
</div>

<p>Cơ sở biểu diễn, lưu trữ và truyền tải thông tin là hệ nhị phân $\\mathbb{Z}_2 = \\{0, 1\\}$. Mỗi phần tử là một <b>bit</b> (<i>binary digit</i>). Ví dụ chuỗi dữ liệu nhị phân: $\\mathbf{u} = (010101)$, $\\mathbf{u} = (1100110011)$, $\\mathbf{u} = (001010111010)$.</p>
<p>Nếu dữ liệu gốc là tương tự (giọng nói, video), hệ thống bắt buộc phải qua <b>lấy mẫu (sampling)</b> và <b>lượng tử hóa (quantization)</b> để sinh chuỗi bit trước khi truyền qua kênh có dây hay không dây.</p>

<h4>So sánh kênh có dây vs kênh không dây</h4>
<table class="fc-table">
  <thead><tr><th>Tiêu chí</th><th>Kênh có dây (cáp đồng, cáp quang...)</th><th>Kênh không dây (vô tuyến, vi ba, hồng ngoại...)</th></tr></thead>
  <tbody>
    <tr><td><b>Độ tin cậy / Nhiễu</b></td><td>Cao — ít chịu nhiễu từ môi trường ngoài</td><td>Thấp hơn — dễ bị nhiễu sóng khác, thời tiết, vật cản</td></tr>
    <tr><td><b>Băng thông</b></td><td>Rất lớn (đặc biệt là <b>cáp quang</b>)</td><td>Bị chia sẻ và quản lý chặt chẽ theo băng tần</td></tr>
    <tr><td><b>Khoảng cách / Linh hoạt</b></td><td>Giới hạn bởi suy hao trong cáp (cáp quang truyền rất xa, ít suy hao); kém linh hoạt khi di chuyển</td><td>Không cần kết nối vật lý, <b>rất linh hoạt</b>, dễ triển khai diện rộng</td></tr>
    <tr><td><b>Bảo mật</b></td><td>An toàn hơn — khó bị đánh cắp hoặc nghe trộm vật lý</td><td>Dễ bị nghe trộm — đòi hỏi biện pháp bảo mật/mã hóa mạnh hơn</td></tr>
  </tbody>
</table>
      `,
      svg: null
    },
    {
      heading: "3.2 Các đại lượng đặc trưng của hệ thống truyền thông số",
      bodyHtml: `
<p>Khi thiết kế và đánh giá một hệ thống truyền thông kỹ thuật số, người ta sử dụng <b>5 nhóm đại lượng cốt lõi</b> (trong đó độ phức tạp và độ trễ thường được xét cùng nhau như nhóm chỉ tiêu triển khai):</p>
<table class="fc-table">
  <thead><tr><th>Đại lượng</th><th>Ký hiệu &amp; Đơn vị</th><th>Định nghĩa &amp; Ý nghĩa</th></tr></thead>
  <tbody>
    <tr>
      <td><b>1. Tốc độ bit</b><br/>(Bit rate)</td>
      <td>$R_b$ [bps, kbps, Mbps, Gbps, Tbps]</td>
      <td>Số bit được truyền qua kênh trong <b>1 giây</b>. Quyết định tốc độ dữ liệu của hệ thống.</td>
    </tr>
    <tr>
      <td><b>2. Băng thông &amp; Băng tần</b><br/>(Bandwidth / Band)</td>
      <td>$B$ [Hz], $f_c$ [Hz]</td>
      <td>Chuỗi bit khi chuyển thành dạng sóng $s(t)$ có <b>mật độ phổ công suất $G_s(f)$</b>. Băng thông $B$ là khoảng tần số chứa <i>"phần có ý nghĩa quan trọng"</i> của $G_s(f)$. <b>Băng tần</b> là dải tần xác định bởi tần số thấp–cao nơi hệ thống hoạt động tốt nhất.</td>
    </tr>
    <tr>
      <td><b>3. Công suất &amp; SNR</b><br/>(Power / SNR)</td>
      <td>$S$ [W] hoặc [dBm]<br/>SNR [dB]</td>
      <td>$S$ là công suất tín hiệu nhận tại bộ thu. <b>SNR</b> (<i>Signal-to-Noise Ratio</i>) là tỉ số công suất tín hiệu trên công suất nhiễu; SNR càng cao thì tín hiệu thu càng rõ, chất lượng càng tốt.</td>
    </tr>
    <tr>
      <td><b>4. Xác suất lỗi bit / ký hiệu</b><br/>(BER / SER)</td>
      <td>$P_b = \\Pr(u_R[i] \\neq u_T[i])$<br/>(vd: $10^{-6}$)</td>
      <td>Do kênh không lý tưởng, dạng sóng nhận $r(t) \\neq s(t)$. <b>BER</b> (<i>Bit Error Rate</i>) đo tỉ lệ bit bị sai trên tổng số bit truyền (ví dụ $10^{-6}$ = trung bình 1 bit sai trên 1 triệu bit truyền). Tương tự, <b>SER</b> (<i>Symbol Error Rate</i>) là tỉ lệ ký hiệu thu sai.</td>
    </tr>
    <tr>
      <td><b>5. Độ phức tạp &amp; Độ trễ</b><br/>(Complexity &amp; Delay)</td>
      <td>Số khối / tài nguyên xử lý;<br/>$D$ [ms, s]</td>
      <td><b>Độ phức tạp:</b> phụ thuộc kiến trúc phát–thu, thuật toán xử lý (mã hóa, điều chế, đồng bộ, MIMO, OFDM), môi trường kênh và yêu cầu tốc độ/bảo mật.<br/><b>Độ trễ $D$:</b> tổng thời gian từ khi xử lý ở bên phát đến khi khôi phục xong ở bên thu, gồm: (1) xử lý/mã hóa/điều chế ở phát, (2) <b>độ trễ hàng đợi</b>, (3) <b>độ trễ truyền</b> (đưa bit vào kênh), (4) <b>độ trễ lan truyền</b> (tín hiệu đi qua môi trường vật lý) và (5) giải điều chế/giải mã ở thu.</td>
    </tr>
  </tbody>
</table>

<details class="th-ex">
  <summary>📝 Ví dụ 3.1 (giáo trình) — Phân tích bài toán đặc tả hệ thống số (bấm để xem phân tích)</summary>
  <div class="th-ex-body">
    <p><b>Đề bài:</b> Xây dựng hệ thống số với: $R_b = 34$ Mbps, băng thông $B = 20$ MHz, tần số trung tâm $f_c = 18$ GHz, $\\text{BER} \\le 10^{-7}$, công suất tín hiệu nhận $S = -40$ dBm, độ trễ tối đa $D = 500$ ms và tối thiểu độ phức tạp.</p>
    <p><b>Nhận xét kỹ thuật:</b></p>
    <ul>
      <li><b>Hiệu suất phổ yêu cầu:</b> $\\eta = \\dfrac{R_b}{B} = \\dfrac{34}{20} = 1.7$ [bps/Hz] $\\Rightarrow$ không thể dùng điều chế nhị phân cơ bản 2-PSK/NRZ (chỉ ~1 bps/Hz), mà cần điều chế bậc cao hơn (ví dụ 4-PSK / QPSK kết hợp bộ lọc Nyquist raise-cosine hoặc 16-QAM kết hợp mã hóa kênh!).</li>
      <li><b>Băng tần $f_c = 18$ GHz:</b> thuộc dải vi ba/SHF (sóng cực ngắn truyền thẳng LOS).</li>
      <li><b>Công suất nhận $-40$ dBm:</b> tương đương $S = 10^{-40/10}\\text{ mW} = 10^{-4}\\text{ mW} = 0.1\\,\\mu\\text{W}$.</li>
    </ul>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.3 Chuỗi dữ liệu nhị phân & Chuỗi bit ngẫu nhiên lý tưởng",
      bodyHtml: `
<p>Chuỗi dữ liệu nhị phân phát đi được ký hiệu:</p>
$$\\mathbf{u}_T = \\bigl(u_T[0],\\, u_T[1],\\, \\dots,\\, u_T[i],\\, \\dots\\bigr), \\qquad i \\in \\mathbb{N},\\; u_T[i] \\in \\mathbb{Z}_2 = \\{0, 1\\}$$
<p>Nếu tốc độ dòng bit là $R_b$ [bps], thì <b>thời lượng (chu kỳ) mỗi bit</b> là $T_b = \\dfrac{1}{R_b}$ [s]. Bit thứ $i$ tồn tại trong khoảng:</p>
$$i T_b \\le t &lt; (i + 1) T_b$$
<ul>
  <li><b>Ý nghĩa xung đồng hồ (Clock):</b> $R_b$ chính là <b>tần số xung đồng hồ</b> dùng để phát và lấy mẫu chuỗi bit. Đồng bộ hóa tần số và pha xung đồng hồ giữa phát và thu là yêu cầu bắt buộc để đọc đúng từng bit!</li>
  <li><b>Ví dụ 3.3:</b> Nếu $R_b = 1000$ [bps] thì mỗi bit tồn tại trong $T_b = \\dfrac{1}{1000}$ s $= 1$ [ms]. (Nếu $R_b = 1$ Mbps thì $T_b = 1\\,\\mu\\text{s}$.)</li>
</ul>

<div class="th-def">
  <b>Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng:</b> Thỏa mãn đồng thời <b>2 điều kiện</b>:
  <ol>
    <li><b>Độc lập thống kê giữa các bit:</b> $\\Pr(u_T[i] \\mid u_T[j]) = \\Pr(u_T[i]), \\quad \\forall i \\neq j$.</li>
    <li><b>Cân bằng (đồng xác suất):</b> $\\Pr(u_T[i] = 0) = \\Pr(u_T[i] = 1) = 0.5, \\quad \\forall i$.</li>
  </ol>
</div>

<h4>Các tính chất thống kê của chuỗi bit lý tưởng <i>(công thức hay hỏi trong bài thi)</i></h4>
<table class="fc-table">
  <thead><tr><th>Biểu diễn chuỗi bit</th><th>Kỳ vọng $E\\{\\cdot\\}$</th><th>Phương sai $\\operatorname{Var}(\\cdot)$</th><th>Hàm tự tương quan &amp; Phổ</th></tr></thead>
  <tbody>
    <tr>
      <td><b>Đơn cực</b> $u_T[i] \\in \\{0, 1\\}$<br/>(biến Bernoulli $p = 0.5$)</td>
      <td>$E\\{u_T[i]\\} = 0.5$</td>
      <td>$\\operatorname{Var}(u_T[i]) = p(1-p) = 0.25$</td>
      <td>$R_u[k] = \\begin{cases} 0.5, &amp; k = 0 \\\\ 0.25, &amp; k \\neq 0 \\end{cases}$<br/>(có thành phần DC do kỳ vọng $\\neq 0$!)</td>
    </tr>
    <tr>
      <td><b>Lưỡng cực đối xứng</b> $a_i \\in \\{+1, -1\\}$<br/>($a_i = 2u_T[i] - 1$)</td>
      <td>$E\\{a_i\\} = 0$</td>
      <td>$\\operatorname{Var}(a_i) = 1$</td>
      <td>$R_a[k] = \\delta[k] = \\begin{cases} 1, &amp; k = 0 \\\\ 0, &amp; k \\neq 0 \\end{cases}$<br/>Mật độ phổ công suất (PSD) phẳng trên toàn dải!</td>
    </tr>
  </tbody>
</table>

<p><b>Ví dụ 3.6 (xung chữ nhật cơ sở):</b> Định nghĩa xung chữ nhật có độ rộng $T_b$:</p>
$$P_{T_b}(t) = \\begin{cases} 1, &amp; 0 &lt; t \\le T_b, \\\\ 0, &amp; t \\le 0 \\text{ or } t &gt; T_b. \\end{cases}$$
<p>Khi gán $u_T[i] = 1 \\mapsto +V\\,P_{T_b}(t - iT_b)$ và $u_T[i] = 0 \\mapsto -V\\,P_{T_b}(t - iT_b)$, ta thu được dạng sóng <b>NRZ lưỡng cực</b> cho chuỗi $\\mathbf{u}_T = (1101001\\dots)$.</p>
      `,
      svg: null
    },
    {
      heading: "3.4 Chùm tín hiệu (Signal Constellation / Alphabet)",
      bodyHtml: `
<div class="th-def">
  <b>Định nghĩa (Chùm tín hiệu $\\mathcal{M}$):</b> Tập hợp gồm $m$ dạng sóng (tín hiệu) dùng để ánh xạ dữ liệu nhị phân trước khi phát đi:
  $$\\mathcal{M} = \\{s_1(t),\\, \\dots,\\, s_i(t),\\, \\dots,\\, s_m(t)\\}$$
  Để tối ưu hóa hệ thống số, thường chọn số tín hiệu là lũy thừa của 2:
  $$m = 2^k \\iff k = \\log_2 m$$
  trong đó $k$ là số bit được gom để truyền đồng thời trong <b>1 ký hiệu (symbol)</b>.
</div>

<h4>Quan hệ giữa tốc độ bit $R_b$, tốc độ ký hiệu $R_s$ và thời lượng ký hiệu $T$</h4>
<ul>
  <li>Mỗi tín hiệu $s_i(t) \\in \\mathcal{M}$ có <b>miền thời gian hữu hạn</b>:
    $$0 \\le t &lt; T = k T_b$$</li>
  <li><b>Tốc độ ký hiệu (Symbol rate / Baud rate):</b>
    $$R_s = \\frac{1}{T} = \\frac{1}{k T_b} = \\frac{R_b}{k} \\quad [\\text{baud}]$$
    (đơn vị: symbol/s hoặc baud).<br/>
    <i>Ý nghĩa:</i> Khi tăng $k$ (tăng số mức điều chế $m = 2^k$), tốc độ ký hiệu $R_s$ giảm đi $k$ lần $\\Rightarrow$ <b>tiết kiệm băng thông</b> $k$ lần! Đổi lại, các tín hiệu gần nhau hơn nên nhạy hơn với nhiễu (cần SNR cao hơn).</li>
</ul>

<details class="th-ex">
  <summary>📝 Ví dụ 3.7 &amp; 3.8 (giáo trình) — Thời lượng ký hiệu và ví dụ chùm m = 2, m = 4 (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Ví dụ 3.7:</b> Nếu $k = 5$ (tức $m = 2^5 = 32$ tín hiệu) và $T_b = 1$ [ms] ($R_b = 1$ kbps), thì thời lượng mỗi ký hiệu là $T = kT_b = 5$ [ms] và tốc độ ký hiệu $R_s = \\dfrac{R_b}{k} = 200$ [baud].</p>
    <p><b>Ví dụ 3.8:</b></p>
    <ul>
      <li>Chùm $m = 2$ ($k = 1$): $\\mathcal{M} = \\{s_1(t) = +V P_T(t),\\; s_2(t) = -V P_T(t)\\}$.</li>
      <li>Chùm $m = 4$ ($k = 2$): $\\mathcal{M} = \\{V P_T(t)\\cos(2\\pi f_0 t),\\; V P_T(t)\\sin(2\\pi f_0 t),\\; -V P_T(t)\\cos(2\\pi f_0 t),\\; -V P_T(t)\\sin(2\\pi f_0 t)\\}$.</li>
    </ul>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.5 Không gian Hamming & Khoảng cách Hamming",
      bodyHtml: `
<div class="th-def">
  <b>Không gian Hamming $\\mathcal{H}_k$:</b> Tập hợp tất cả các véc-tơ nhị phân có độ dài $k$ bit:
  $$\\mathcal{H}_k = \\bigl\\{(u_0, \\dots, u_i, \\dots, u_{k-1}) \\mid \\forall u_i \\in \\mathbb{Z}_2\\bigr\\}, \\qquad |\\mathcal{H}_k| = 2^k$$
</div>
<ul>
  <li><b>Ví dụ 3.9:</b>
    <ul>
      <li>$\\mathcal{H}_1 = \\{(0), (1)\\}$ — gồm $2^1 = 2$ véc-tơ (đoạn thẳng).</li>
      <li>$\\mathcal{H}_2 = \\{(00), (01), (10), (11)\\}$ — gồm $2^2 = 4$ véc-tơ (4 đỉnh hình vuông).</li>
      <li>$\\mathcal{H}_3 = \\{(000), (001), (010), (011), (100), (101), (110), (111)\\}$ — gồm $2^3 = 8$ véc-tơ (8 đỉnh hình lập phương).</li>
    </ul>
  </li>
</ul>

<div class="th-def">
  <b>Khoảng cách Hamming $d_H(\\mathbf{x}, \\mathbf{y})$:</b> Số vị trí bit tại đó hai véc-tơ nhị phân cùng độ dài $\\mathbf{x}, \\mathbf{y}$ khác nhau:
  $$d_H(\\mathbf{x}, \\mathbf{y}) = \\sum_{i=1}^{n} |x_i - y_i| = w_H(\\mathbf{x} \\oplus \\mathbf{y})$$
  trong đó $w_H$ là trọng số Hamming (số bit <code>1</code>) và $\\oplus$ là phép XOR từng bit.
</div>

<div class="th-thm">
  <b>$d_H$ là một metric (khoảng cách toán học) trên $\\mathcal{H}_k$:</b> Thỏa mãn đủ 3 tiên đề với mọi $\\mathbf{x}, \\mathbf{y}, \\mathbf{z} \\in \\mathcal{H}_k$:
  <ol>
    <li><b>Không âm &amp; đồng nhất:</b> $d_H(\\mathbf{x}, \\mathbf{y}) \\ge 0$, và $d_H(\\mathbf{x}, \\mathbf{y}) = 0 \\iff \\mathbf{x} = \\mathbf{y}$.</li>
    <li><b>Đối xứng:</b> $d_H(\\mathbf{x}, \\mathbf{y}) = d_H(\\mathbf{y}, \\mathbf{x})$.</li>
    <li><b>Bất đẳng thức tam giác:</b> $d_H(\\mathbf{x}, \\mathbf{z}) \\le d_H(\\mathbf{x}, \\mathbf{y}) + d_H(\\mathbf{y}, \\mathbf{z})$.</li>
  </ol>
  <i>Ứng dụng trong mã hóa kênh:</i> Một mã khối có khoảng cách Hamming cực tiểu $d_{\\min}$ có thể <b>phát hiện tối đa $d_{\\min} - 1$ lỗi</b> và <b>sửa tối đa $\\lfloor (d_{\\min} - 1)/2 \\rfloor$ lỗi</b>.
</div>

<p><b>Ví dụ 3.10:</b> Trong $\\mathcal{H}_3$: $d_H(000, 111) = 3$; $d_H(101, 111) = 1$.</p>
      `,
      svg: null
    },
    {
      heading: "3.6 Gán nhãn nhị phân & Giới thiệu mã Gray",
      bodyHtml: `
<div class="th-def">
  <b>Gán nhãn nhị phân (Binary Labeling):</b> Với chùm tín hiệu $\\mathcal{M}$ có $m = 2^k$ phần tử, gán nhãn nhị phân là một <b>phép song ánh (ánh xạ 1–1)</b> giữa không gian Hamming $\\mathcal{H}_k$ và chùm tín hiệu $\\mathcal{M}$:
  $$e : \\mathcal{H}_k \\leftrightarrow \\mathcal{M}, \\qquad \\mathbf{v} \\in \\mathcal{H}_k \\leftrightarrow s(t) = e(\\mathbf{v}) \\in \\mathcal{M}$$
</div>

<ul>
  <li><b>Ví dụ 3.11 ($m = 2, k = 1$):</b> $\\mathcal{H}_1 = \\{(0), (1)\\} \\leftrightarrow \\mathcal{M} = \\{+V P_T(t), -V P_T(t)\\}$: $(0) \\leftrightarrow s_1(t)$, $(1) \\leftrightarrow s_2(t)$.</li>
  <li><b>Ví dụ 3.12 ($m = 4, k = 2$):</b> $\\mathcal{H}_2 \\leftrightarrow$ 4 tín hiệu 4-PSK: $(00) \\leftrightarrow s_1(t)$, $(01) \\leftrightarrow s_2(t)$, $(10) \\leftrightarrow s_3(t)$, $(11) \\leftrightarrow s_4(t)$.</li>
</ul>

<h4>Gán nhãn Gray (Gray Coding) <i>(tối ưu hóa BER — kiến thức trọng tâm)</i></h4>
<p>Khi xảy ra lỗi thu trên kênh AWGN, máy thu hầu như chỉ nhầm lẫn sang <b>ký hiệu lân cận gần nhất</b>. Để giảm thiểu số bit bị sai khi 1 ký hiệu bị nhầm, người ta chọn ánh xạ <b>Gray</b> sao cho <b>mọi cặp ký hiệu lân cận chỉ có khoảng cách Hamming $d_H = 1$</b> (chỉ khác nhau đúng 1 bit).</p>
<table class="fc-table">
  <thead><tr><th>Mức tín hiệu (vd: 4-PAM hoặc vòng 4-PSK)</th><th>Gán nhãn nhị phân tự nhiên</th><th>Gán nhãn <b>Gray</b> (khuyến nghị)</th></tr></thead>
  <tbody>
    <tr><td>$s_1$ (mức $-3V$ / pha $0$)</td><td><code>00</code></td><td><code>00</code></td></tr>
    <tr><td>$s_2$ (mức $-V$ / pha $\\pi/2$)</td><td><code>01</code> ($d_H=1$)</td><td><code>01</code> ($d_H=1$)</td></tr>
    <tr><td>$s_3$ (mức $+V$ / pha $\\pi$)</td><td><code>10</code> (nhầm $s_2 \\leftrightarrow s_3$: <b>$d_H = 2$!</b>)</td><td><code>11</code> ($d_H=1$)</td></tr>
    <tr><td>$s_4$ (mức $+3V$ / pha $3\\pi/2$)</td><td><code>11</code> ($d_H=1$)</td><td><code>10</code> ($d_H=1$, quay lại $s_1$ cũng $d_H=1$!)</td></tr>
  </tbody>
</table>
<div class="th-note">
  <b>Hệ quả vàng của mã Gray ở SNR cao:</b> Vì mỗi lỗi ký hiệu hầu hết chỉ gây ra đúng 1 bit lỗi trong $k$ bit của ký hiệu, nên:
  $$\\text{BER} \\approx \\frac{\\text{SER}}{k} = \\frac{\\text{SER}}{\\log_2 m}$$
</div>
      `,
      svg: null
    },
    {
      heading: "3.7 Xây dựng dạng sóng truyền (phép dịch t − nT)",
      bodyHtml: `
<p>Cho chuỗi bit $\\mathbf{u}_T$, chùm tín hiệu $\\mathcal{M}$ ($m = 2^k$), và phép gán nhãn $e: \\mathcal{H}_k \\leftrightarrow \\mathcal{M}$. Quá trình tạo dạng sóng truyền $s(t)$ gồm <b>3 bước</b>:</p>
<ol>
  <li><b>Chia nhóm $k$ bit:</b> Tách $\\mathbf{u}_T$ thành các véc-tơ $k$-bit nối tiếp nhau, mỗi véc-tơ chiếm khoảng thời gian $T = k T_b$:
    $$\\mathbf{v}_T[0] = (u_T[0], \\dots, u_T[k-1]), \\quad \\mathbf{v}_T[n] = (u_T[nk], \\dots, u_T[(n+1)k - 1])$$
  </li>
  <li><b>Ánh xạ sang ký hiệu:</b> Với mỗi véc-tơ $\\mathbf{v}_T[n] \\in \\mathcal{H}_k$, chọn dạng sóng cơ sở $g_n(t) = e(\\mathbf{v}_T[n]) \\in \\mathcal{M}$ (tồn tại trên $[0, T)$).</li>
  <li><b>Dịch thời gian và ghép nối:</b> Dịch ký hiệu thứ $n$ sang phải đúng $nT$ giây ($t \\to t - nT$) rồi cộng tất cả lại:
    $$s(t) = \\sum_{n=0}^{\\infty} g_n(t - nT) = \\sum_{n=0}^{\\infty} e\\bigl(\\mathbf{v}_T[n]\\bigr)(t - nT)$$
  </li>
</ol>
<p><b>Ví dụ 3.13:</b> Chuỗi $\\mathbf{u}_T = (0110011\\dots)$, $R_b = 1$ Mbps ($T = T_b = 1\\,\\mu\\text{s}$), $\\mathcal{M} = \\{-V P_T(t), +V P_T(t)\\}$: mỗi bit lần lượt ánh xạ thành xung âm/dương và dịch vào các khe $[0,1), [1,2), \\dots\\,\\mu\\text{s}$.</p>

<details class="th-ex">
  <summary>📝 Ví dụ 3.A (Bài tập 3.1 &amp; 3.2 giáo trình) — Xây dựng dạng sóng 4-PAM và 4-PSK (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Dữ liệu chung:</b> $\\mathbf{u}_T = (10\\,01\\,11\\,00\\dots)$, $R_b = 1$ [Mbps] $\\Rightarrow T_b = 1\\,\\mu\\text{s}$. Vì $m = 4 \\Rightarrow k = \\log_2 4 = 2$, thời lượng mỗi ký hiệu $T = 2T_b = 2\\,\\mu\\text{s}$ ($R_s = 500$ kbaud). Chia chuỗi thành 4 véc-tơ 2-bit: $\\mathbf{v}_T[0] = (10)$, $\\mathbf{v}_T[1] = (01)$, $\\mathbf{v}_T[2] = (11)$, $\\mathbf{v}_T[3] = (00)$.</p>
    <p><b>Bài 3.1 (4-PAM):</b> $\\mathcal{M} = \\{-3P_T(t), -P_T(t), +P_T(t), +3P_T(t)\\}$. Với gán nhãn Gray: $(00)\\mapsto -3P_T(t)$, $(01)\\mapsto -P_T(t)$, $(11)\\mapsto +P_T(t)$, $(10)\\mapsto +3P_T(t)$. Khi đó trên $0 \\le t &lt; 8\\,\\mu\\text{s}$:</p>
    $$s(t) = +3P_T(t) - P_T(t - T) + P_T(t - 2T) - 3P_T(t - 3T)$$
    <p><i>(Mức điện áp lần lượt: $+3$ trên $[0,2)\\,\\mu$s, $-1$ trên $[2,4)\\,\\mu$s, $+1$ trên $[4,6)\\,\\mu$s, $-3$ trên $[6,8)\\,\\mu$s.)</i></p>
    <p><b>Bài 3.2 (4-PSK, $f_0 = 1$ MHz):</b> Mỗi ký hiệu chứa $f_0 T = 10^6 \\times 2\\times 10^{-6} = 2$ chu kỳ sóng mang hoàn chỉnh! Với gán nhãn tự nhiên $(00)\\mapsto s_1 = V P_T\\cos(2\\pi f_0 t)$, $(01)\\mapsto s_2 = V P_T\\sin(2\\pi f_0 t)$, $(10)\\mapsto s_3 = -V P_T\\cos(2\\pi f_0 t)$, $(11)\\mapsto s_4 = -V P_T\\sin(2\\pi f_0 t)$:</p>
    $$s(t) = -V P_T(t)\\cos(2\\pi f_0 t) + V P_T(t-T)\\sin(2\\pi f_0(t-T)) - V P_T(t-2T)\\sin(2\\pi f_0(t-2T)) + V P_T(t-3T)\\cos(2\\pi f_0(t-3T))$$
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.8.1 Dạng sóng băng gốc NRZ (lưỡng cực & đơn cực)",
      bodyHtml: `
<p><b>NRZ (Non-Return-to-Zero):</b> Xung tín hiệu giữ nguyên mức điện áp trong <b>toàn bộ</b> chu kỳ bit $T = T_b$ (không quay về 0 ở giữa bit). Cả hai đều có $m = 2, k = 1, T = T_b$:</p>
<ul>
  <li><b>NRZ lưỡng cực (Polar NRZ):</b> $\\mathcal{M} = \\{s_1(t) = +V P_T(t),\\; s_2(t) = -V P_T(t)\\}$. Thành phần DC bằng $0$ nếu bit 0/1 cân bằng; chống nhiễu tốt hơn đơn cực <b>3 dB ở cùng công suất trung bình</b> (hoặc <b>6 dB ở cùng công suất đỉnh</b>), nhưng chuỗi dài bit <code>0</code> hoặc <code>1</code> liên tiếp dễ mất đồng bộ đồng hồ.</li>
  <li><b>NRZ đơn cực (Unipolar NRZ):</b> $\\mathcal{M} = \\{s_1(t) = +V P_T(t),\\; s_2(t) = 0\\}$. Đơn giản nhưng <b>có thành phần DC khác 0</b> ($+V/2$) và dễ mất đồng bộ.</li>
</ul>
<div class="th-note">
  <b>Lưu ý thuật ngữ quan trọng:</b> Trong giáo trình IT4593, <i>"NRZ lưỡng cực"</i> chỉ tín hiệu 2 mức đối xứng $+V / -V$ (tiếng Anh là <b>Polar NRZ</b>), <b>KHÔNG PHẢI</b> mã 3 mức $+V, 0, -V$ <i>Alternate Mark Inversion (AMI)</i> (một số giáo trình tiếng Anh gọi AMI là "bipolar").
</div>
      `,
      svg: {
        kind: "waveform",
        bits: "1101001",
        mode: "bipolar_nrz",
        caption: "Dạng sóng NRZ lưỡng cực (Polar NRZ: 1 → +A, 0 → −A) cho chuỗi u_T = (1101001) giống Ví dụ 3.6 / Hình 3.3–3.4 giáo trình."
      }
    },
    {
      heading: "3.8.2 Dạng sóng băng gốc RZ (lưỡng cực & đơn cực)",
      bodyHtml: `
<p><b>RZ (Return-to-Zero):</b> Xung tín hiệu chỉ giữ mức khác 0 trong <b>nửa đầu chu kỳ bit</b> $P_{T/2}(t)$ rồi quay về mức 0 ở nửa sau chu kỳ bit. Cả hai đều có $m = 2, k = 1, T = T_b$:</p>
<ul>
  <li><b>RZ lưỡng cực (Polar RZ):</b> $\\mathcal{M} = \\{s_1(t) = +V P_{T/2}(t),\\; s_2(t) = -V P_{T/2}(t)\\}$. <b>Ưu điểm lớn:</b> luôn có chuyển mức về 0 ở giữa mỗi bit nên <i>dễ khôi phục xung đồng hồ</i>! <b>Nhược điểm:</b> độ rộng xung giảm một nửa $\\Rightarrow$ <b>băng thông tăng gấp đôi</b> so với NRZ.</li>
  <li><b>RZ đơn cực (Unipolar RZ):</b> $\\mathcal{M} = \\{s_1(t) = +V P_{T/2}(t),\\; s_2(t) = 0\\}$. Chỉ bit <code>1</code> mới có xung quay về 0 (vẫn mất đồng bộ nếu chuỗi dài bit <code>0</code> liên tiếp, có thành phần DC).</li>
</ul>
      `,
      svg: {
        kind: "waveform",
        bits: "1101001",
        mode: "bipolar_rz",
        caption: "Dạng sóng RZ lưỡng cực (1 → +A rồi về 0, 0 → −A rồi về 0) cho chuỗi u_T = (1101001)."
      }
    },
    {
      heading: "3.8.3 Mã Manchester (bổ trợ thực tế — Ethernet cổ điển)",
      bodyHtml: `
<p>Ngoài NRZ và RZ trong giáo trình, hai mã đường truyền kinh điển thường gặp trong câu hỏi so sánh và thực hành là:</p>
<ul>
  <li><b>Manchester (split-phase):</b> Luôn có <b>chuyển mức ở đúng giữa mỗi bit</b> (ở đây minh họa theo quy ước <b>G.E. Thomas</b>: bit <code>1</code> chuyển cao→thấp $+A \\to -A$, bit <code>0</code> chuyển thấp→cao $-A \\to +A$; lưu ý chuẩn <b>IEEE 802.3</b> dùng quy ước đảo cực: <code>1</code> thấp→cao, <code>0</code> cao→thấp). Ưu điểm: <b>DC = 0</b> và <b>tự đồng bộ đồng hồ hoàn hảo</b> mọi chuỗi bit. Nhược điểm: băng thông gấp đôi NRZ.</li>
  <li><b>AMI (Alternate Mark Inversion):</b> Bit <code>0</code> $\\mapsto 0$; bit <code>1</code> luân phiên đổi dấu $+A, -A, +A, -A\\dots$ Loại bỏ DC hoàn toàn và phát hiện lỗi đơn giản nếu vi phạm quy tắc đảo dấu.</li>
</ul>
      `,
      svg: {
        kind: "waveform",
        bits: "1101001",
        mode: "manchester",
        caption: "Dạng sóng mã Manchester cho chuỗi u_T = (1101001) — luôn chuyển mức tại giữa chu kỳ bit để tự đồng bộ đồng hồ."
      }
    },
    {
      heading: "3.8.4 Điều chế m-PAM, m-ASK, m-PSK và m-FSK",
      bodyHtml: `
<p>Để truyền nhiều bit trên 1 ký hiệu ($m = 2^k, k &gt; 1$) hoặc đưa tín hiệu lên băng tần cao (điều chế sóng mang vô tuyến), ta dùng các dạng sóng sau:</p>

<ul>
  <li><b>m-PAM (Pulse Amplitude Modulation – điều chế biên độ xung, băng gốc):</b> Ví dụ <b>4-PAM</b> ($m=4, k=2, T=2T_b$):
    $$\\mathcal{M} = \\{+3V P_T(t),\\; +V P_T(t),\\; -V P_T(t),\\; -3V P_T(t)\\}$$
  </li>
  <li><b>m-ASK (Amplitude Shift Keying – điều chế dịch biên độ, băng thông):</b> Ví dụ <b>4-ASK</b> ($m=4, k=2, T=2T_b$):
    $$\\mathcal{M} = \\{+3V P_T(t)\\sin(2\\pi f_0 t),\\; +V P_T(t)\\sin(2\\pi f_0 t),\\; -V P_T(t)\\sin(2\\pi f_0 t),\\; -3V P_T(t)\\sin(2\\pi f_0 t)\\}$$
  </li>
  <li><b>m-PSK (Phase Shift Keying – điều chế dịch pha):</b>
    <ul>
      <li><b>2-PSK (BPSK):</b> $m=2, k=1, T=T_b$: $\\mathcal{M} = \\{+V P_T(t)\\cos(2\\pi f_0 t),\\; +V P_T(t)\\cos(2\\pi f_0 t - \\pi)\\}$.</li>
      <li><b>4-PSK (QPSK):</b> $m=4, k=2, T=2T_b$ (công thức 3.22 giáo trình):
        $$\\mathcal{M} = \\left\\{+V P_T(t)\\cos\\!\\left(2\\pi f_0 t - \\frac{i\\pi}{2}\\right) \\;\\Big|\\; i = 0, 1, 2, 3\\right\\}$$
        tương đương $\\{\\pm V P_T(t)\\cos(2\\pi f_0 t),\\; \\pm V P_T(t)\\sin(2\\pi f_0 t)\\}$. (Biểu diễn pha 4 điểm đều trên đường tròn đơn vị — xem SVG bên dưới!)</li>
    </ul>
  </li>
  <li><b>m-FSK (Frequency Shift Keying – điều chế dịch tần số):</b> Ví dụ <b>2-FSK</b> ($m=2, k=1, T=T_b$):
    $$\\mathcal{M} = \\{+V P_T(t)\\cos(2\\pi f_1 t),\\; +V P_T(t)\\cos(2\\pi f_2 t)\\}$$
    (Ví dụ trong Hình 3.19 giáo trình: $f_1 = 2R_b,\\; f_2 = 3R_b$.)</li>
</ul>

<h4>Bảng so sánh tổng hợp các dạng sóng truyền thực tế</h4>
<table class="fc-table">
  <thead><tr><th>Dạng sóng</th><th>Loại kênh</th><th>$m, k, T$</th><th>$R_s$</th><th>DC</th><th>Đặc trưng chính</th></tr></thead>
  <tbody>
    <tr><td><b>NRZ đơn cực</b></td><td>Băng gốc</td><td>$2, 1, T_b$</td><td>$R_b$</td><td>Có ($+V/2$)</td><td>Đơn giản, kém chống nhiễu, mất đồng bộ chuỗi dài</td></tr>
    <tr><td><b>NRZ lưỡng cực</b></td><td>Băng gốc</td><td>$2, 1, T_b$</td><td>$R_b$</td><td>0 (nếu cân bằng)</td><td>Chống nhiễu tốt hơn đơn cực 3 dB</td></tr>
    <tr><td><b>RZ lưỡng cực</b></td><td>Băng gốc</td><td>$2, 1, T_b$</td><td>$R_b$</td><td>0 (nếu cân bằng)</td><td>Tự đồng bộ tốt, tốn băng thông gấp 2 lần NRZ</td></tr>
    <tr><td><b>RZ đơn cực</b></td><td>Băng gốc</td><td>$2, 1, T_b$</td><td>$R_b$</td><td>Có ($+V/4$)</td><td>Chỉ đồng bộ tốt khi nhiều bit <code>1</code></td></tr>
    <tr><td><b>4-PAM</b></td><td>Băng gốc</td><td>$4, 2, 2T_b$</td><td>$R_b/2$</td><td>0</td><td>Giảm một nửa băng thông; cần SNR cao hơn</td></tr>
    <tr><td><b>4-ASK</b></td><td>Thông dải</td><td>$4, 2, 2T_b$</td><td>$R_b/2$</td><td>0</td><td>Thay đổi biên độ sóng mang; nhạy fading/nhiễu</td></tr>
    <tr><td><b>2-PSK / 4-PSK</b></td><td>Thông dải</td><td>$2/4,\\; 1/2,\\; T_b/2T_b$</td><td>$R_b$ hoặc $R_b/2$</td><td>0</td><td>Biên độ không đổi (constant envelope), bền vững, hiệu quả phổ cao</td></tr>
    <tr><td><b>2-FSK</b></td><td>Thông dải</td><td>$2, 1, T_b$</td><td>$R_b$</td><td>0</td><td>Biên độ không đổi, bền với fading biên độ, tốn băng thông hơn PSK</td></tr>
  </tbody>
</table>
      `,
      svg: {
        kind: "constellation",
        dim: 2,
        xRange: [-1.8, 1.8],
        yRange: [-1.8, 1.8],
        boundaries: [[-1.8, -1.8, 1.8, 1.8], [-1.8, 1.8, 1.8, -1.8]],
        points: [
          { x: 1, y: 0, label: "s₁ (00)" },
          { x: 0, y: 1, label: "s₂ (01)" },
          { x: -1, y: 0, label: "s₃ (11)" },
          { x: 0, y: -1, label: "s₄ (10)" }
        ],
        caption: "Biểu diễn chùm tín hiệu 4-PSK (QPSK) trên vòng tròn cùng bán kính √E_s với gán nhãn Gray (hai điểm kề nhau chỉ khác 1 bit)."
      }
    },
    {
      heading: "3.9 Tổng kết chương",
      bodyHtml: `
<ul>
  <li><b>Chuỗi dữ liệu nhị phân:</b> Tập hợp các bit $\\{0, 1\\}$ truyền với tốc độ $R_b$ [bps], mỗi bit kéo dài $T_b = 1/R_b$ giây.</li>
  <li><b>Chùm tín hiệu $\\mathcal{M}$:</b> Tập $m = 2^k$ tín hiệu $s_i(t)$, mỗi ký hiệu mang $k$ bit và kéo dài $T = kT_b$, nên tốc độ ký hiệu $R_s = R_b / k$ [baud].</li>
  <li><b>Không gian Hamming $\\mathcal{H}_k$:</b> Tập tất cả $2^k$ véc-tơ nhị phân dài $k$; khoảng cách Hamming $d_H(\\mathbf{x}, \\mathbf{y})$ đo số vị trí bit khác nhau và là một metric.</li>
  <li><b>Gán nhãn nhị phân:</b> Song ánh $e: \\mathcal{H}_k \\leftrightarrow \\mathcal{M}$. Nên dùng <b>gán nhãn Gray</b> để 2 tín hiệu kề nhau chỉ khác 1 bit ($\\text{BER} \\approx \\text{SER}/k$).</li>
  <li><b>Dạng sóng truyền:</b> Ghép nối bằng phép dịch thời gian $s(t) = \\sum_n e(\\mathbf{v}_T[n])(t - nT)$ để tạo ra dạng sóng thực tế (NRZ, RZ, m-PAM, m-ASK, m-PSK, m-FSK).</li>
</ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm công thức tốc độ ký hiệu R_s = R_b · k thay vì đúng là R_s = R_b / k (và T = k·T_b, KHÔNG phải T_b / k!).",
    "Nhầm thuật ngữ 'NRZ lưỡng cực' trong giáo trình IT4593 (chỉ 2 mức đối xứng +V / −V, tức Polar NRZ) với mã AMI 3 mức (+V, 0, −V).",
    "Khi gán nhãn nhị phân tự nhiên (00, 01, 10, 11) cho 4-PAM/4-PSK, cặp ở giữa 01 và 10 khác nhau tới 2 bit (d_H = 2) — dùng mã Gray (00, 01, 11, 10) mới đảm bảo mọi cặp kề nhau có d_H = 1.",
    "Quên dịch thời gian s_i(t − nT) khi viết biểu thức tổng dạng sóng truyền (đặc biệt với sóng mang cos(2πf₀(t − nT)) cần kiểm tra xem f₀·T có nguyên hay không!).",
    "Nhầm kỳ vọng/phương sai của chuỗi bit đơn cực {0, 1} (E = 0.5, Var = 0.25) với chuỗi lưỡng cực {−1, +1} (E = 0, Var = 1)."
  ]
});
