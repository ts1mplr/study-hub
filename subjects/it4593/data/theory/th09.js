window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 9,
  title: "Nhiễu liên ký hiệu (ISI)",
  slide: "Lec07–08",
  summary: "Cơ chế phát sinh nhiễu liên ký hiệu (ISI) do đánh đổi thời gian–tần số và giới hạn băng thông, phân tích đầu ra bộ lọc phối hợp, chứng minh xung hữu hạn miền thời gian tự triệt ISI, tiêu chuẩn Nyquist trong miền thời gian và tần số (xét đầy đủ 3 trường hợp băng thông), họ bộ lọc Cos nâng (Raised Cosine – RC) và cách tách thành cặp bộ lọc căn Cos nâng (RRC) ở phía phát và thu.",
  sections: [
    {
      heading: "9.1 Tín hiệu vô hạn miền thời gian và đánh đổi thời gian–tần số",
      bodyHtml: `<p>Xét dạng sóng truyền chuẩn $s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]\\,p(t - nT)$ với chuỗi ký hiệu $a[n]$ có $\\mu_a = 0$. Ta đã biết $G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2$. Theo nguyên lý bất định (đánh đổi thời gian–tần số) của biến đổi Fourier, <b>không tồn tại tín hiệu vừa hữu hạn trong miền thời gian vừa hữu hạn trong miền tần số</b>:</p>
<ul>
  <li>Nếu dùng <b>xung chữ nhật hữu hạn</b> trong $[0, T_b]$ (biên độ $A = 1$), phổ băng gốc là $G_s(f) = T_b\\operatorname{sinc}^2(fT_b)$ trải dài vô hạn. Khi điều chế biên độ lên sóng mang $A_c\\cos(\\omega_c t)$, phổ được dịch lên $\\pm\\omega_c$:
  $$G_{\\mathrm{AM}}(\\omega) = \\frac{A_c^2}{4}\\bigl[G_s(\\omega - \\omega_c) + G_s(\\omega + \\omega_c)\\bigr].$$
  <i>(Đính chính: bản in giáo trình PT (9.3) ghi nhầm hệ số $A_c/2$, giá trị chính xác theo năng lượng sóng mang $A_c\\cos(\\omega_c t)$ là $A_c^2/4$.)</i></li>
  <li>Khi đưa dòng xung chữ nhật qua kênh truyền/bộ lọc giới hạn băng thông (ví dụ giữ lại dải $[0, 1/T_b]$), các thành phần tần số cao bị cắt bỏ khiến xung trong miền thời gian <b>bị làm tròn và kéo giãn đuôi</b> sang các chu kỳ bit kế cận, gây chồng lấn giữa các ký hiệu — đó chính là <b>nhiễu liên ký hiệu (Intersymbol Interference — ISI)</b>.</li>
</ul>

<h4>Giải pháp: Xung vô hạn miền thời gian có băng thông hữu hạn</h4>
<p>Để PSD nằm gọn hoàn toàn trong băng thông hữu hạn của kênh (như xung $\\operatorname{sinc}$ ở Chương 8), ta chấp nhận dùng dạng xung $p(t) = b_1(t)$ kéo dài vô hạn theo $t$ nhưng có <b>năng lượng hữu hạn</b>. Khi đó phép chiếu tương quan tại phía thu trải trên toàn trục thời gian:</p>
$$\\rho[n] = \\int_{-\\infty}^{+\\infty} \\rho(t)\\,b_1(t - nT)\\,dt = y(t_0 + nT),$$
<p>được thực hiện bằng <b>bộ lọc phối hợp (Matched Filter)</b> có đáp ứng xung $q(t) = b_1(T - t)$ và lấy mẫu tại các thời điểm $t_0 + nT$ (trong trường hợp lý tưởng $t_0 = T$; thực tế $t_0 = T + D$ với $D$ là tổng trễ truyền lan và xử lý do khối đồng bộ ký hiệu xác định).</p>`,
      svg: null
    },
    {
      heading: "9.2 Nhiễu liên ký hiệu (ISI) và biểu đồ mắt",
      bodyHtml: `<p>Để khảo sát riêng ISI (tách biệt với nhiễu cộng), giả sử kênh truyền lý tưởng $H(f) = 1$ và không nhiễu $n(t) = 0$, nên tín hiệu thu $\\rho(t) = s(t)$. Đầu ra bộ lọc phối hợp $q(t)$ là:</p>
$$y(t) = s(t) \\otimes q(t) = \\left(\\sum_{m=-\\infty}^{+\\infty} a[m]\\,p(t - mT)\\right) \\otimes q(t) = \\sum_{m=-\\infty}^{+\\infty} a[m]\\,x(t - mT),$$
<p>trong đó $x(t) = p(t) \\otimes q(t)$ là <b>đáp ứng xung tổng hợp</b> của toàn hệ thống (bộ lọc phát + kênh + bộ lọc thu). Lấy mẫu $y(t)$ tại $t = t_0 + nT$, đổi biến $i = n - m$ và đặt $x[i] = x(t_0 + iT)$:</p>
$$\\rho[n] = y(t_0 + nT) = \\sum_{i=-\\infty}^{+\\infty} x[i]\\,a[n - i].$$
<p>Tách tổng thành 3 thành phần có ý nghĩa vật lý rõ ràng:</p>
$$\\rho[n] = \\underbrace{x[0]\\,a[n]}_{\\text{desired}} + \\underbrace{\\sum_{i=1}^{+\\infty} x[i]\\,a[n - i]}_{\\text{post-cursor ISI}} + \\underbrace{\\sum_{i=-\\infty}^{-1} x[i]\\,a[n - i]}_{\\text{pre-cursor ISI}}.$$
<p>Gồm: (1) <b>ký hiệu mong muốn</b> $x[0]a[n]$, (2) <b>ISI từ các ký hiệu trước</b> ($i \\ge 1$), và (3) <b>ISI từ các ký hiệu sau</b> ($i \\le -1$).</p>

<div class="th-def">
  <h4>Điều kiện triệt tiêu ISI hoàn toàn</h4>
  <p>Để khôi phục chính xác $\\rho[n] = a[n]$ không chịu ảnh hưởng của bất kỳ ký hiệu $a[m]$ nào khác ($m \\neq n$), đáp ứng xung tổng hợp phải thỏa mãn:</p>
  $$x[i] = x(t_0 + iT) = \\begin{cases} 1, &amp; i = 0, \\\\ 0, &amp; i \\neq 0. \\end{cases}$$
</div>

<p><b>Biểu đồ mắt (Eye Diagram):</b> Trong thực tế, người ta chồng chập nhiều đoạn tín hiệu $y(t)$ dài $2T$ lên máy hiện sóng để quan sát trực quan mức độ ISI:</p>
<ul>
  <li><b>Độ mở mắt theo chiều dọc</b> tại $t = T$: đo lề chống nhiễu cộng (noise margin). ISI càng lớn thì mắt càng khép lại, BER tăng mạnh.</li>
  <li><b>Độ mở mắt theo chiều ngang</b>: đo khả năng chịu sai lệch thời điểm lấy mẫu (timing jitter).</li>
  <li><b>Thời điểm lấy mẫu tối ưu:</b> vị trí mà mắt mở lớn nhất theo phương thẳng đứng.</li>
</ul>`,
      svg: {
        kind: "eye",
        isi: 0.24,
        caption: "Biểu đồ mắt minh họa ảnh hưởng của ISI làm khép độ mở dọc tại thời điểm lấy mẫu tối ưu t = T"
      }
    },
    {
      heading: "9.3 Tín hiệu hữu hạn miền thời gian",
      bodyHtml: `<div class="th-thm">
  <h4>Định lý 9.1 — Xung hữu hạn miền thời gian tự động không gây ISI</h4>
  <p>Nếu véc-tơ cơ sở trực chuẩn $b_1(t)$ bằng $0$ ngoài đoạn $[0, T]$ và ta chọn bộ lọc phát $p(t) = b_1(t)$, bộ lọc phối hợp thu $q(t) = p(T - t) = b_1(T - t)$, thì đáp ứng tổng hợp $x(t) = p(t) \\otimes q(t)$ <b>tự động thỏa mãn điều kiện không ISI</b> tại $t_0 = T$.</p>
  <p><b>Chứng minh:</b> Ta có $x(t) = \\int_{-\\infty}^{+\\infty} b_1(\\tau)\\,b_1(T - t + \\tau)\\,d\\tau$. Xét giá đỡ thời gian của $b_1(\\tau)$ là $[0, T]$ và của $b_1(T - t + \\tau)$ là $[t - T, t]$:</p>
  <ol>
    <li>Với $t \\le 0$: hai miền không giao nhau $\\implies x(t) = 0$ (triệt mọi $i \\le -1$).</li>
    <li>Với $t = T$: $x(T) = \\int_0^T b_1^2(\\tau)\\,d\\tau = 1$ (vì $b_1$ có năng lượng đơn vị).</li>
    <li>Với $t \\ge 2T$: hai miền không giao nhau $\\implies x(t) = 0$ (triệt mọi $i \\ge 1$).</li>
  </ol>
  <p>Suy ra $x(T + iT) = \\delta[i]$ với mọi $i \\in \\mathbb{Z}$.</p>
</div>

<details class="th-ex"><summary>📝 Ví dụ 9.1 — Kiểm tra ISI của xung chữ nhật qua bộ lọc phối hợp (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Với $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$, bộ lọc phối hợp là $q(t) = p(T - t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Tích chập hai xung chữ nhật cho <b>xung tam giác</b> trên $[0, 2T]$:</p>
  $$x(t) = p(t) \\otimes q(t) = \\begin{cases} \\dfrac{t}{T}, &amp; 0 \\le t \\le T, \\\\ 2 - \\dfrac{t}{T}, &amp; T \\le t \\le 2T, \\\\ 0, &amp; \\text{otherwise.} \\end{cases}$$
  <p>Tại điểm lấy mẫu $t_0 = T$: $x(T) = 1$, còn $x(0) = x(2T) = x(T + iT) = 0$ với mọi $i \\neq 0$. Vậy hệ thống <b>hoàn toàn không có ISI</b> trên kênh lý tưởng (dù phải trả giá bằng phổ vô hạn $\\operatorname{sinc}^2$).</p>
</div></details>`,
      svg: null
    },
    {
      heading: "9.4 Tiêu chuẩn Nyquist cho hệ thống không có ISI",
      bodyHtml: `<p>Không mất tính tổng quát, xét thời điểm lấy mẫu chuẩn hóa $t_0 = 0$. (Nếu $x(t)$ thỏa tại $t_0 = 0$ thì bản dịch $x'(t) = x(t - t_0)$ sẽ thỏa tại $t_0 + iT$.)</p>

<div class="th-thm">
  <h4>Định lý 9.2 — Tiêu chuẩn Nyquist không ISI (Thời gian và Tần số)</h4>
  <ul>
    <li><b>Miền thời gian:</b>
    $$x(iT) = \\begin{cases} 1, &amp; i = 0, \\\\ 0, &amp; i \\neq 0. \\end{cases}$$</li>
    <li><b>Miền tần số:</b> Tổng vô hạn các bản sao phổ $X(f) = \\mathcal{F}\\{x(t)\\}$ dịch đi mọi bội số nguyên của tốc độ ký hiệu $1/T$ phải là một <b>hằng số bằng $T$</b>:
    $$\\sum_{n=-\\infty}^{+\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T, \\qquad \\forall f \\in \\mathbb{R}.$$</li>
  </ul>
  <p><b>Chứng minh:</b> Biểu diễn điều kiện miền thời gian dưới dạng hàm liên tục bằng cách nhân $x(t)$ với lược Dirac chu kỳ $T$:</p>
  $$x(t)\\sum_{i=-\\infty}^{+\\infty} \\delta(t - iT) = x(0)\\delta(t) = \\delta(t).$$
  <p>Lấy biến đổi Fourier hai vế (nhân thành tích chập, $\\mathcal{F}\\{\\delta(t)\\} = 1$, và $\\mathcal{F}\\{\\sum_i \\delta(t - iT)\\} = \\frac{1}{T}\\sum_n \\delta(f - n/T)$):</p>
  $$X(f) \\otimes \\left[\\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} \\delta\\!\\left(f - \\frac{n}{T}\\right)\\right] = 1 \\implies \\frac{1}{T}\\sum_{n=-\\infty}^{+\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = 1 \\implies \\sum_{n=-\\infty}^{+\\infty} X\\!\\left(f - \\frac{n}{T}\\right) = T.$$
</div>

<p><b>Ý nghĩa trực quan:</b></p>
<ul>
  <li>Trong <b>miền thời gian</b>: tại mỗi thời điểm lấy mẫu $nT$, chỉ duy nhất xung của ký hiệu hiện tại đạt đỉnh bằng $1$, còn đuôi của <i>mọi</i> ký hiệu khác đều đi qua đúng điểm $0$.</li>
  <li>Trong <b>miền tần số</b>: khi xếp chồng tuần hoàn các bản sao phổ cách nhau đúng $1/T$, các vùng biên phải bù trừ lẫn nhau sao cho đường bao tổng hoàn toàn phẳng bằng $T$ — không có lỗ hổng và không có đỉnh nhô.</li>
</ul>`,
      svg: null
    },
    {
      heading: "9.5 Kiểm tra tiêu chuẩn Nyquist và Họ bộ lọc Cos nâng (Raised Cosine)",
      bodyHtml: `<h4>1. Ba trường hợp của tín hiệu giới hạn băng tần $[-f_{\\max}, f_{\\max}]$</h4>
<p>Với xung hữu hạn miền thời gian (phổ vô hạn), bộ lọc phối hợp luôn tự thỏa Nyquist. Với xung giới hạn băng tần $X(f) = 0$ khi $|f| \\gt f_{\\max}$, có đúng 3 trường hợp:</p>
<ol>
  <li><b>Trường hợp 1: $f_{\\max} \\lt \\dfrac{1}{2T}$ — KHÔNG THỂ triệt ISI.</b> Các bản sao $X(f - n/T)$ bị hở khoảng trống (spectral holes) quanh $f = \\pm\\frac{1}{2T}, \\pm\\frac{3}{2T}, \\dots$ nên tổng phổ bằng $0$ tại đó, không thể bằng hằng số $T$. <i>(Ví dụ 9.2: với $T_b = 1\\text{ s}$, $f_{\\max} = 0{,}4\\text{ Hz} \\lt 0{,}5\\text{ Hz}$, tổng tại $f = 0$ bằng $1$ nhưng tại $f = 0{,}5\\text{ Hz}$ bằng $0$.)</i></li>
  <li><b>Trường hợp 2: $f_{\\max} = \\dfrac{1}{2T}$ — Nghiệm lý tưởng duy nhất (Bộ lọc thông thấp lý tưởng).</b> Các bản sao xếp sát mép không hở không chồng. Muốn tổng bằng $T$, phổ <b>bắt buộc</b> phải là hàm chữ nhật:
  $$X(f) = \\begin{cases} T, &amp; |f| \\le \\dfrac{1}{2T}, \\\\ 0, &amp; |f| \\gt \\dfrac{1}{2T}, \\end{cases} \\qquad \\Longleftrightarrow \\qquad x(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T} = \\operatorname{sinc}\\!\\left(\\frac{t}{T}\\right).$$
  Băng thông tối thiểu này gọi là <b>băng thông Nyquist</b>: $B_{\\min} = \\frac{1}{2T} = \\frac{R}{2}$. Tuy nhiên xung $\\operatorname{sinc}$ không nhân quả và có đuôi tắt rất chậm theo $1/|t|$, khiến chỉ cần sai lệch đồng bộ thời gian nhỏ (timing jitter) cũng làm chuỗi ISI phân kỳ!</li>
  <li><b>Trường hợp 3: $f_{\\max} \\gt \\dfrac{1}{2T}$ — Có thể triệt ISI nhờ thiết kế bù trừ phần chồng phổ.</b> Các bản sao lân cận chồng lấn lên nhau (aliasing). Ta vẫn đạt đúng $\\sum_n X(f - n/T) = T$ nếu thiết kế sườn chuyển tiếp có <b>đối xứng lẻ</b> quanh điểm $(f = \\frac{1}{2T},\\, X = \\frac{T}{2})$.</li>
</ol>

<h4>2. Họ bộ lọc Cos nâng (Raised Cosine — RC)</h4>
<p>Giải pháp thực tiễn kinh điển cho trường hợp 3 là <b>bộ lọc Cos nâng (RC)</b> điều khiển bởi <b>hệ số cuốn (roll-off factor) $\\alpha \\in [0, 1]$</b>:</p>
<ul>
  <li><b>Đáp ứng xung miền thời gian:</b>
  $$x_{\\mathrm{RC}}(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2} = \\operatorname{sinc}\\!\\left(\\frac{t}{T}\\right)\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}.$$
  <i>(Giá trị đặc biệt tại điểm mẫu số bằng $0$, $t = \\pm\\frac{T}{2\\alpha}$: áp dụng quy tắc L'Hôpital được $x_{\\mathrm{RC}}(\\pm\\frac{T}{2\\alpha}) = \\frac{\\alpha}{2}\\sin\\!\\left(\\frac{\\pi}{2\\alpha}\\right)$.)</i></li>
  <li><b>Đáp ứng tần số chuẩn hóa</b> (lưu ý dải thông có biên độ $T$ để $x_{\\mathrm{RC}}(0) = \\int X(f)\\,df = 1$; bản in giáo trình ghi nhầm $1$ ở nhánh đầu):
  $$X_{\\mathrm{RC}}(f) = \\begin{cases} T, &amp; |f| \\le \\dfrac{1 - \\alpha}{2T}, \\\\[6pt] \\dfrac{T}{2}\\left[1 - \\sin\\!\\left(\\dfrac{\\pi T}{\\alpha}\\left(|f| - \\dfrac{1}{2T}\\right)\\right)\\right] = \\dfrac{T}{2}\\left[1 + \\cos\\!\\left(\\dfrac{\\pi T}{\\alpha}\\left(|f| - \\dfrac{1 - \\alpha}{2T}\\right)\\right)\\right], &amp; \\dfrac{1 - \\alpha}{2T} \\lt |f| \\le \\dfrac{1 + \\alpha}{2T}, \\\\[6pt] 0, &amp; |f| \\gt \\dfrac{1 + \\alpha}{2T}. \\end{cases}$$</li>
  <li><b>Băng thông chiếm dụng (một phía):</b>
  $$B_{\\mathrm{RC}} = \\frac{1 + \\alpha}{2T} = (1 + \\alpha)\\,B_{\\min}, \\qquad \\eta = \\frac{R_b}{B_{\\mathrm{RC}}} = \\frac{2k}{1 + \\alpha}\\text{ [bps/Hz]}.$$</li>
  <li><b>Tốc độ tắt dần đuôi xung:</b> Nhờ thừa số $(2\\alpha t/T)^2$ ở mẫu số, khi $|t| \\to \\infty$ thì biên độ $|x_{\\mathrm{RC}}(t)|$ suy giảm theo <b>$O(1/|t|^3)$</b> — nhanh hơn vượt bậc so với $O(1/|t|)$ của xung $\\operatorname{sinc}$, giúp hệ thống cực kỳ bền vững trước sai số đồng bộ!</li>
</ul>

<table class="fc-table">
  <thead>
    <tr><th>Hệ số cuốn $\\alpha$</th><th>Băng thông $B_{\\mathrm{RC}}$</th><th>Băng thông dư so với Nyquist</th><th>Đuôi xung miền thời gian</th><th>Đặc điểm</th></tr>
  </thead>
  <tbody>
    <tr><td>$\\alpha = 0$</td><td>$1/(2T)$</td><td>$0\\%$</td><td>$O(1/|t|)$</td><td>Trở về bộ lọc thông thấp lý tưởng (xung sinc)</td></tr>
    <tr><td>$\\alpha = 0{,}25$</td><td>$0{,}625/T$</td><td>$25\\%$</td><td>Tắt nhanh $O(1/|t|^3)$</td><td>Tiết kiệm phổ (chuẩn truyền hình số, viễn thông)</td></tr>
    <tr><td>$\\alpha = 0{,}5$</td><td>$0{,}75/T$</td><td>$50\\%$</td><td>Tắt rất nhanh $O(1/|t|^3)$</td><td>Cân bằng tốt phổ và khả năng chịu jitter</td></tr>
    <tr><td>$\\alpha = 1{,}0$</td><td>$1/T$</td><td>$100\\%$</td><td>Tắt cực nhanh $O(1/|t|^3)$</td><td>Ví dụ 9.3: $X(f) = \\frac{T}{2}(1 + \\cos(\\pi T f))$ trên $|f| \\le 1/T$</td></tr>
  </tbody>
</table>

<details class="th-ex"><summary>📝 Ví dụ 9.2 — Kiểm tra tiêu chuẩn Nyquist cho 4 dạng phổ/xung điển hình (bấm để xem lời giải)</summary><div class="th-ex-body">
  <ol>
    <li><b>Xung chữ nhật đơn</b> $x(t) = P_T(t)$ trên $[0, T]$ (lấy mẫu $t_0 = T/2$): $x(T/2) = 1$, $x(T/2 + iT) = 0$ với $i \\neq 0$ $\\implies$ <b>Thỏa Nyquist</b> (không ISI), nhưng băng thông vô hạn.</li>
    <li><b>Xung tam giác</b> $x(t) = \\max(0, 1 - |t|/T)$ (từ bộ lọc phối hợp xung chữ nhật): $x(0) = 1$, $x(iT) = 0$ với mọi $i \\neq 0$ $\\implies$ <b>Thỏa Nyquist</b>.</li>
    <li><b>Xung sinc</b> $x(t) = \\operatorname{sinc}(t/T)$: tại $i = 0$ giới hạn bằng $1$; tại $i \\neq 0$, $\\sin(\\pi i) = 0$ $\\implies$ <b>Thỏa Nyquist</b> với băng thông nhỏ nhất $1/(2T)$.</li>
    <li><b>Bộ lọc Cos nâng toàn phần $\\alpha = 1$ (Ví dụ 9.3 giáo trình):</b> $X(f) = \\frac{T}{2}(1 + \\cos(\\pi T f))$ khi $|f| \\le 1/T$, bằng $0$ ngoài đó. Với $0 \\le f \\le 1/T$, chỉ có 2 bản sao $X(f)$ và $X(f - 1/T)$ khác $0$:
    $$X(f) + X\\!\\left(f - \\frac{1}{T}\\right) = \\frac{T}{2}\\bigl[1 + \\cos(\\pi Tf)\\bigr] + \\frac{T}{2}\\bigl[1 + \\cos(\\pi Tf - \\pi)\\bigr] = \\frac{T}{2}\\bigl[2 + \\cos(\\pi Tf) - \\cos(\\pi Tf)\\bigr] = T.$$
    Vậy $X(f)$ <b>thỏa chính xác tiêu chuẩn Nyquist miền tần số</b>!</li>
  </ol>
</div></details>`,
      svg: {
        kind: "psd",
        mode: "rc",
        alphas: [0, 0.2, 0.8],
        caption: "Đáp ứng tần số chuẩn hóa X(f)/T của bộ lọc Cos nâng (RC) với α = 0 (lý tưởng), α = 0,2 và α = 0,8"
      }
    },
    {
      heading: "9.6 Bộ lọc phía phát và phía thu (Root Raised Cosine — RRC)",
      bodyHtml: `<p>Trong hệ thống truyền thông thực tế, toàn bộ đáp ứng $X(f) = P(f)Q(f)$ phải được chia đều cho <b>bộ lọc tạo xung phía phát</b> $H_{\\mathrm{Tx}}(f) = P(f)$ và <b>bộ lọc phía thu</b> $H_{\\mathrm{Rx}}(f) = Q(f)$. Ta đồng thời muốn đạt <b>hai mục tiêu tối ưu</b>:</p>
<ol>
  <li><b>Không gây ISI (Nyquist):</b> $H_{\\mathrm{Tx}}(f)\\,H_{\\mathrm{Rx}}(f) = X_{\\mathrm{RC}}(f)$ (với kênh lý tưởng $H_{\\mathrm{ch}}(f) = 1$).</li>
  <li><b>Tối đa hóa SNR (Bộ lọc phối hợp — MF):</b> $q(t) = p(t_0 - t) \\iff Q(f) = P^*(f)e^{-j2\\pi f t_0}$.</li>
</ol>
<p>Kết hợp hai điều kiện trên (xét $t_0 = 0$ và $p(t)$ là hàm thực chẵn nên $P(f)$ thực không âm, suy ra $q(t) = p(t)$ và $Q(f) = P(f)$):</p>
$$X_{\\mathrm{RC}}(f) = P(f)\\,Q(f) = P^2(f) \\implies H_{\\mathrm{Tx}}(f) = H_{\\mathrm{Rx}}(f) = P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}.$$

<div class="th-def">
  <h4>Bộ lọc Căn Cos nâng (Root Raised Cosine — RRC)</h4>
  <p>Khi chọn $X_{\\mathrm{RC}}(f)$ là bộ lọc Cos nâng hệ số cuốn $\\alpha$, bộ lọc phía phát và phía thu có cùng đáp ứng tần số $\\sqrt{X_{\\mathrm{RC}}(f)}$ được gọi là <b>bộ lọc căn Cos nâng (RRC)</b>. Đáp ứng xung miền thời gian (chuẩn hóa năng lượng đơn vị) là:</p>
  $$p_{\\mathrm{RRC}}(t) = \\frac{1}{\\sqrt{T}}\\,\\frac{\\sin\\!\\left(\\pi\\dfrac{t}{T}(1 - \\alpha)\\right) + 4\\alpha\\dfrac{t}{T}\\cos\\!\\left(\\pi\\dfrac{t}{T}(1 + \\alpha)\\right)}{\\pi\\dfrac{t}{T}\\left[1 - \\left(4\\alpha\\dfrac{t}{T}\\right)^2\\right]}.$$
  <p><b>Giá trị đặc biệt:</b></p>
  <ul>
    <li>Tại $t = 0$: $p_{\\mathrm{RRC}}(0) = \\dfrac{1}{\\sqrt{T}}\\left(1 - \\alpha + \\dfrac{4\\alpha}{\\pi}\\right)$.</li>
    <li>Tại $t = \\pm\\dfrac{T}{4\\alpha}$: $p_{\\mathrm{RRC}}\\left(\\pm\\dfrac{T}{4\\alpha}\\right) = \\dfrac{\\alpha}{\\sqrt{2T}}\\left[\\left(1 + \\dfrac{2}{\\pi}\\right)\\sin\\!\\left(\\dfrac{\\pi}{4\\alpha}\\right) + \\left(1 - \\dfrac{2}{\\pi}\\right)\\cos\\!\\left(\\dfrac{\\pi}{4\\alpha}\\right)\\right]$.</li>
  </ul>
  <p><b>Băng thông chiếm dụng của tín hiệu phát RRC:</b> Vì tập tần số khác $0$ của $\\sqrt{X_{\\mathrm{RC}}(f)}$ trùng khít với tập khác $0$ của $X_{\\mathrm{RC}}(f)$, nên băng thông một phía vẫn là:</p>
  $$B_{\\mathrm{RRC}} = B_{\\mathrm{RC}} = \\frac{1 + \\alpha}{2T}.$$
</div>

<div class="th-note">
  <b>Lưu ý cực kỳ quan trọng:</b> Bản thân bộ lọc <b>RRC đứng riêng lẻ KHÔNG thỏa tiêu chuẩn Nyquist</b> (chưa triệt ISI). Chỉ khi tích chập <b>cặp RRC phát và RRC thu</b> thì đáp ứng tổng hợp $p_{\\mathrm{RRC}}(t) \\otimes p_{\\mathrm{RRC}}(t) = x_{\\mathrm{RC}}(t)$ mới vừa thỏa Nyquist (không ISI) vừa là bộ lọc phối hợp tối ưu (tối đa SNR)!<br/>
  (Trường hợp đặc biệt $\\alpha = 0$: RRC trở về xung sinc $p(t) = \\frac{1}{\\sqrt{T}}\\operatorname{sinc}(t/T)$ có băng thông tối thiểu $\\frac{1}{2T}$.)
</div>

<details class="th-ex"><summary>📝 Ví dụ 9.3 — Thiết kế hệ thống 4-PAM dùng bộ lọc RRC (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Một hệ thống truyền dữ liệu dùng điều chế <b>4-PAM</b> với tốc độ bit $R_b = 12\\text{ Mbps}$ qua kênh băng gốc có băng thông tối đa $B = 4{,}2\\text{ MHz}$ dùng cặp bộ lọc RRC. Xác định hệ số cuốn $\\alpha$ lớn nhất có thể chọn và hiệu suất sử dụng phổ $\\eta$.</p>
  <p><b>Lời giải:</b></p>
  <ol>
    <li>4-PAM có $k = \\log_2 4 = 2$ bit/ký hiệu, nên tốc độ ký hiệu là $R = \\frac{1}{T} = \\frac{R_b}{k} = \\frac{12}{2} = 6\\text{ Mbaud}$.</li>
    <li>Băng thông một phía của tín hiệu phát RRC là $B_{\\mathrm{RRC}} = \\frac{1 + \\alpha}{2T} = \\frac{(1 + \\alpha)R}{2}$. Yêu cầu $B_{\\mathrm{RRC}} \\le B$:
    $$\\frac{(1 + \\alpha)\\times 6}{2} \\le 4{,}2 \\implies 1 + \\alpha \\le 1{,}4 \\implies \\alpha \\le 0{,}4.$$</li>
    <li>Chọn $\\alpha_{\\max} = 0{,}4$ để đuôi xung tắt nhanh nhất (chịu jitter tốt nhất) mà vẫn vừa khít băng thông kênh.</li>
    <li>Hiệu suất sử dụng phổ băng gốc: $\\eta = \\frac{R_b}{B} = \\frac{12}{4{,}2} = \\frac{20}{7} \\approx 2{,}86\\text{ bps/Hz}$. <i>(Lưu ý so sánh: với điều chế <b>thông dải QPSK</b> cùng $R_b = 12\\text{ Mbps},\\; \\alpha = 0{,}4$, mỗi nhánh I/Q chiếm $4{,}2\\text{ MHz}$ băng gốc nên băng thông RF cần gấp đôi là $B_{\\mathrm{RF}} = \\frac{1 + \\alpha}{T} = 8{,}4\\text{ MHz}$, hiệu suất phổ $\\eta_{\\mathrm{RF}} = \\frac{12}{8{,}4} \\approx 1{,}43\\text{ bps/Hz}$.)</i></li>
  </ol>
</div></details>`,
      svg: null
    },
    {
      heading: "9.7 Tổng kết chương",
      bodyHtml: `<table class="fc-table">
  <thead>
    <tr><th>Loại bộ lọc / Xung</th><th>Triệt ISI?</th><th>Phối hợp tối ưu (MF)?</th><th>Băng thông một phía</th><th>Nhận xét thực tiễn</th></tr>
  </thead>
  <tbody>
    <tr><td>Xung chữ nhật + MF (x(t) tam giác)</td><td>Có</td><td>Có</td><td>Vô hạn</td><td>Phổ trải rất rộng, tốn băng thông</td></tr>
    <tr><td>Thông thấp lý tưởng (xung sinc, α = 0)</td><td>Có</td><td>Nếu tách thành sinc mỗi đầu</td><td>$1/(2T)$</td><td>Đuôi $1/|t|$, không nhân quả, nhạy jitter</td></tr>
    <tr><td>Raised Cosine — RC ($0 \\lt \\alpha \\le 1$)</td><td>Có</td><td>Chỉ khi đặt toàn bộ 1 phía (không tối ưu SNR)</td><td>$(1 + \\alpha)/(2T)$</td><td>Đuôi $1/|t|^3$, bền vững với jitter</td></tr>
    <tr><td>Cặp Root Raised Cosine — RRC (Tx &amp; Rx)</td><td><b>Có</b> (tổng Tx×Rx = RC)</td><td><b>Có</b></td><td>$(1 + \\alpha)/(2T)$</td><td>Chuẩn công nghiệp (4G/5G/Wi-Fi/DVB)</td></tr>
  </tbody>
</table>
<ul>
  <li><b>Đầu ra bộ lọc phối hợp:</b> $\\rho[n] = x[0]a[n] + \\sum_{i \\neq 0} x[i]a[n - i]$ với $x(t) = p(t) \\otimes q(t)$.</li>
  <li><b>Tiêu chuẩn Nyquist:</b> $x(iT) = \\delta[i] \\iff \\sum_{n=-\\infty}^{+\\infty} X(f - n/T) = T$.</li>
  <li><b>Điều kiện tồn tại:</b> Phổ giới hạn băng thông bắt buộc $f_{\\max} \\ge 1/(2T)$.</li>
  <li><b>RRC:</b> $H_{\\mathrm{Tx}}(f) = H_{\\mathrm{Rx}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$ đạt đồng thời cả không ISI lẫn tối đa SNR.</li>
</ul>`,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm băng thông một phía (băng gốc) B = (1+α)/(2T) với băng thông thông dải (hai phía quanh sóng mang) B_RF = (1+α)/T = 2B.",
    "Tưởng rằng băng thông của RRC khác RC (như lấy căn bậc hai): KHÔNG! Băng thông RRC hoàn toàn bằng băng thông RC = (1+α)/(2T) vì hỗ trợ tần số của √X(f) giống hệt X(f).",
    "Cho rằng bộ lọc RRC đơn lẻ đã thỏa tiêu chuẩn Nyquist: SAI! Chỉ tích hợp cả RRC phát lẫn RRC thu (RRC × RRC = RC) mới triệt tiêu ISI.",
    "Quên kiểm tra trường hợp f_max < 1/(2T): mọi xung có băng thông nhỏ hơn 1/(2T) ĐỀU không thể triệt ISI dù tạo hình phức tạp đến đâu.",
    "Nhầm giá trị vế phải của tiêu chuẩn Nyquist miền tần số: ∑ X(f − n/T) = T (phụ thuộc chu kỳ ký hiệu T), KHÔNG phải bằng 1 (trừ khi T = 1 hoặc đã chuẩn hóa X(f)/T).",
    "Bỏ qua việc kiểm tra các trường hợp giới hạn đặc biệt của x_RC(t) tại t = ±T/(2α) hoặc p_RRC(t) tại t = 0 và t = ±T/(4α) khi mẫu số triệt tiêu."
  ]
});
