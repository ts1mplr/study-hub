window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 9,
  title: "Nhiễu liên ký hiệu",
  slide: "Lec07–08",
  pages: "tr. 146–167",
  summary: "Trong chương này, chúng ta khảo sát sâu hơn về các yếu tố ảnh hưởng đến chất lượng truyền tín hiệu trong hệ thống truyền thông số. Trọng tâm được đặt vào hiện tượng nhiễu liên ký hiệu (Intersymbol Interference – ISI), một trong những nguyên nhân chính gây sai lệch khi giải điều chế tín hiệu. Bằng cách phân tích vai trò của bộ lọc phối hợp, điều kiện triệt tiêu ISI, và giới thiệu các bộ lọc thực tế như raised cosine và root raised cosine, chương này giúp người học hiểu rõ hơn cách thiết kế hệ thống truyền thông nhằm đạt được hiệu quả truyền dẫn tối ưu mà vẫn đảm bảo sử dụng băng thông hợp lý. Những kiến thức trong chương là nền tảng để tiếp cận các kỹ thuật điều chế, giải điều chế nâng cao cũng như tối ưu hóa hiệu suất phổ trong các chương tiếp theo.",
  sections: [
    {
      heading: "9.1 Tín hiệu vô hạn miền thời gian",
      bodyHtml: `<p>Trước tiên, chúng ta nhắc lại không gian tín hiệu một chiều trong miền rời rạc $\\mathcal{M} = \\{s_1 = \\alpha_1, \\ldots, s_m = \\alpha_m\\} \\subseteq \\mathbb{R}$ với một véc-tơ cơ sở trực chuẩn $b_1(t)$ và các biến ngẫu nhiên $a[n] \\in \\{\\alpha_1, \\ldots, \\alpha_m\\}$. Dạng sóng truyền của tín hiệu truyền $s(t)$ được xác định như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]p(t - nT). \\qquad (9.1)$$
<p>Trong trường hợp chuỗi $a[n]$ bao gồm các biến ngẫu nhiên có kỳ vọng $\\mu_a = 0$ thì mật độ phổ công suất được xác định bằng $G_s(f) = \\sigma_a^2 |P(f)|^2 / T$. Do đó, nếu $p(t) = b_1(t)$ hữu hạn trong miền thời gian, thì tín hiệu được truyền $s(t)$ sẽ có phổ ở miền tần số là vô hạn. Ví dụ, phía phát sử dụng xung chữ nhật để mang thông tin truyền đi các kí tự nhị phân $\\{0, 1\\}$ như minh họa Hình 9.1.</p>
<div class="th-note"><b>Hình 9.1:</b> Xung chữ nhật mang thông tin nhị phân truyền đi.<br><b>Hình 9.2:</b> Hàm mật độ phổ công suất $G_s(f)$ của xung chữ nhật ở điều chế băng tần cơ sở.</div>
<p>Với biên độ $A = 1$ và chu kỳ bit $T_b$, hàm mật độ phổ công suất của tín hiệu $s(t)$ được định nghĩa như sau</p>
$$G_s(f) = T_b \\left(\\frac{\\sin(\\pi f T_b)}{\\pi f T_b}\\right)^2, \\qquad (9.2)$$
<p>và được minh họa như trong Hình 9.2. Mặc dù mật độ phổ công suất $G_s(f)$ là một hàm suy giảm theo tần số nhưng có thể sẽ có đuôi rất dài nếu thiết kế không tốt. Một ví dụ khác là quá trình điều chế biên độ tín hiệu (amplitude modulation-AM) của một chuỗi bit nhị phân như minh họa Hình 9.3. Trong các tài liệu kỹ thuật còn gọi là điều chế biên độ của dòng xung (the AM modulation of pulse stream). Dòng bít bao gồm các bit nhị phân có giá trị $\\{0, 1\\}$ với chu kỳ $T_b$. Chuỗi xung chữ nhật này là một dạng tín hiệu số, đại diện cho thông tin cần truyền. Hàm mật độ phổ công suất của $s(t)$ là hàm sinc bậc hai như minh họa trong Hình 9.3. Mật độ phổ đạt cực đại tại các bội số của $1/T_b$. Bên cạnh đó, công suất của phổ tập trung quanh gốc tọa độ ứng với $\\omega = 2\\pi f = 0$. Dạng sóng truyền $s(t)$ điều chế lên tần số ứng với $\\omega_c = 2\\pi f_c$ bằng cách nhân với sóng mang $A_c \\cos(\\omega_c t)$. Hay nói cách khác, quá trình điều chế biên độ chuyển tín hiệu từ dải tần số cơ sở lên dải tần cao (tần số trung tâm là $\\omega_c$). Kết quả là tín hiệu điều hòa ở tần số cao có biên độ thay đổi theo tín hiệu nhị phân gốc. Hàm mật độ phổ công suất của tín hiệu đầu ra là kết quả của việc dịch phổ tín hiệu dải gốc lên $\\pm \\omega_c$, tạo thành hai dải bên như trong Hình 9.3. Về mặt toán học, hàm mật độ phổ công suất sau khi điều chế biên độ được biểu diễn như sau</p>
$$G_{\\mathrm{AM}}(\\omega) = \\frac{A_c^2}{4}\\left(G_s(\\omega - \\omega_c) + G_s(\\omega + \\omega_c)\\right). \\qquad (9.3)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, (9.3) in hệ số là $\\frac{A_c}{2}$ (lỗi đánh máy bỏ qua bình phương biên độ sóng mang khi lấy PSD của $A_c\\cos(\\omega_c t) s(t)$). Ở đoạn ngay trước (9.3), giáo trình viết “Mật độ phổ đạt cực đại tại các bội số của $1/T_b$”; về mặt toán học, hàm $\\operatorname{sinc}^2(fT_b)$ bằng $0$ tại các bội số khác $0$ của $1/T_b$, còn các cực đại phụ nằm gần $(n + \\frac{1}{2})/T_b$.<br><b>Hình 9.3:</b> Xung $s(t)$ được điều chế biên độ (AM Modulation of the pulse stream).</div>
<p>Một hiện tượng nhiễu liên ký tự (intersymbol interference - ISI) xảy ra bên miền thời gian sau lọc bên miền tần số như minh họa ở Hình 9.4 (trong đoạn văn gốc giáo trình trích dẫn nhầm là Hình 9.7). Tín hiệu đầu vào là một chuỗi nhị phân rời rạc, được biểu diễn bằng các xung vuông với mức $+1$ và $-1$ tương ứng với các ký tự “ONE” và “ZERO”. Tín hiệu này có hàm mật độ phổ công suất rộng với nhiều thành phần tần số cao, như thể hiện trong đồ thị phổ ở góc trên bên trái. Phổ tín hiệu nhị phân lý tưởng này có dạng hàm sinc và trải dài ra vô hạn, do xung chữ nhật là tín hiệu không giới hạn băng thông trong miền tần số. Tuy nhiên, trong thực tế, các hệ thống truyền dẫn không thể xử lý toàn bộ phổ này do giới hạn vật lý của kênh truyền, và do đó cần áp dụng lọc băng thông. Bộ lọc được áp dụng trong hình có vai trò giới hạn phổ tín hiệu chỉ trong khoảng từ $0$ đến $1/T_b$, như mô tả ở phần trên bên phải của Hình 9.4. Quá trình lọc này làm mất đi các thành phần tần số cao, dẫn đến sự thay đổi dạng tín hiệu trong miền thời gian. Phần dưới bên phải của hình cho thấy kết quả sau lọc: tín hiệu không còn dạng vuông lý tưởng mà bị trải ra, với các biên xung bị kéo dài sang hai bên. Sự chồng lấn giữa các xung của các bit kế tiếp là biểu hiện rõ rệt của nhiễu liên ký tự. Nói cách khác, mỗi ký tự trong chuỗi không chỉ ảnh hưởng đến khoảng thời gian của chính nó, mà còn ảnh hưởng đến biên độ ở các thời điểm kế cận, gây ra can nhiễu. Hình 9.4 minh họa trực quan về sự đánh đổi giữa giới hạn băng thông và biến dạng tín hiệu trong truyền thông số. Việc giới hạn phổ để phù hợp với đặc tính kênh truyền là cần thiết, nhưng đồng thời đòi hỏi các kỹ thuật xử lý tín hiệu phù hợp để khắc phục các hệ quả như nhiễu liên ký hiệu nhằm đảm bảo hiệu suất truyền thông tối ưu.</p>
<div class="th-note"><b>Hình 9.4:</b> Tín hiệu trong miền thời gian bị nhiễu liên ký tự sau khi lọc tần số (các xung $+1, -1$ của chuỗi ONE/ZERO bị trải rộng và chồng lấn).</div>
<p>Để giải quyết vấn đề tín hiệu trong miền tần số có đuôi rất dài, chúng ta có thể dùng các tín hiệu có miền thời gian vô hạn. Điều này giúp mật độ phổ công suất có dạng hữu hạn trong miền tần số. Chúng ta vẫn tiếp tục xét chùm tín hiệu $\\mathcal{M}$ gồm các tín hiệu có miền thời gian không giới hạn (nhưng năng lượng hữu hạn), và giả thiết $\\mathcal{M}$ thuộc không gian một chiều với cơ sở véc-tơ trực chuẩn $\\mathcal{B} = \\{b_1(t)\\}$. Giả sử phía phát chỉ truyền một ký hiệu $a[0]$. Cho tín hiệu nhận được $r(t) = \\rho(t)$, chúng ta tính kết quả phép chiếu $\\rho(t)$ lên véc-tơ cơ sở trực chuẩn $b_1(t)$ với lưu ý khoảng tích phân không còn là từ $0$ đến $T$ mà trải toàn bộ trục thời gian như sau</p>
$$\\rho[1] = \\int_{-\\infty}^{+\\infty} \\rho(t)b_1(t)\\,dt. \\qquad (9.4)$$
<p>Kết quả phép chiếu $\\rho[1]$ có thể đạt được bằng việc sử dụng bộ lọc phối hợp với đáp ứng xung $q(t) = b_1(T - t)$ như trong Hình 9.5.</p>
<div class="th-note"><b>Hình 9.5:</b> Sơ đồ tính $\\rho[1]$ tại phía thu sử dụng bộ lọc phối hợp $q(t) = b_1(T - t)$.</div>
<p>Bây giờ chúng ta xét trường hợp phía phát gửi đi một chuỗi ký hiệu không giới hạn $a[n]$ với dạng sóng truyền như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]p(t - nT). \\qquad (9.5)$$
<p>Giả thiết kênh truyền thực sự lý tưởng (không suy hao, tín hiệu truyền không bị méo) với tính chất $H(f) = 1$ và $n(t) = 0$. Điều này dẫn tới $\\rho(t) = s(t)$. Tại phía bộ thu, các phép chiếu $\\rho[n]$ được tính thông qua sử dụng bộ lọc phối hợp và lấy mẫu thời điểm phù hợp $(n+1)T$ như minh họa Hình 9.6.</p>
<div class="th-note"><b>Hình 9.6:</b> Sơ đồ tính $\\rho[n]$ sử dụng bộ lọc phối hợp và bộ lấy mẫu tại $t = (n+1)T$.</div>
<p>Việc sử dụng bộ lọc phối hợp ở phía thu thì thời điểm lấy mẫu là rất quan trọng. Như trong Hình 9.6, chúng ta có tín hiệu $\\rho[n]$ đạt được như sau</p>
$$\\rho[n] = y((n + 1)T) = y(T + nT). \\qquad (9.6)$$
<p>Ở đây, chúng ta có thể diễn đạt gọn lại như sau</p>
$$\\rho[n] = y(t_0 + nT). \\qquad (9.7)$$
<p>Trong trường hợp lý tưởng, $t_0 = T$ tuy nhiên thực tế thì việc lấy mẫu sẽ bị ảnh hưởng một số loại trễ như trễ truyền lan, trễ xử lý. Do đó, chúng ta có $t_0 = T + D$ với $D$ biểu thị cho thời gian trễ. Ở phía bộ thu, các khối đồng bộ ký hiệu có thể xác định chính xác thời điểm $t_0$.</p>`,
      svg: null
    },
    {
      heading: "9.2 Nhiễu liên ký hiệu",
      bodyHtml: `<p>Từ cách sử dụng của bộ lọc phối hợp, chúng ta có thể biểu diễn tín hiệu đầu ra như sau</p>
$$y(t) = \\rho(t) \\otimes q(t), \\qquad (9.8)$$
<p>với $\\otimes$ là phép toán tích chập. Để xem xét hiện tượng nhiễu liên ký hiệu, chúng ta giả sử kênh truyền lý tưởng $H(f) = 1$ và nhiễu $n(t) = 0$. Giả thiết này đang xem xét liệu sử dụng bộ lọc phối hợp tại đầu thu có gây ra hiện tượng nhiễu liên ký hiệu hay không. Kết quả về kênh truyền và nhiễu dẫn tới $\\rho(t) = s(t)$. Do đó, (9.8) tương đương với</p>
$$\\begin{aligned}
y(t) &= s(t) \\otimes q(t) \\\\
&= \\left(\\sum_{n=-\\infty}^{+\\infty} a[n]p(t - nT)\\right) \\otimes q(t) \\\\
&\\overset{(a)}{=} \\sum_{n=-\\infty}^{+\\infty} a[n]x(t - nT),
\\end{aligned} \\qquad (9.9)$$
<p>với (a) đạt được do tính chất phân phối của tích chập và $x(t) = p(t) \\otimes q(t)$. Sử dụng diễn giải của $y(t)$ trong (9.9) vào (9.7), chúng ta có tín hiệu nhận được sau bộ lọc phối hợp tại chu kỳ $n$ được tính như sau</p>
$$\\begin{aligned}
\\rho[n] &= y(t_0 + nT) \\\\
&= \\sum_{m=-\\infty}^{\\infty} a[m]x(t_0 + nT - mT) \\\\
&= \\sum_{i=-\\infty}^{\\infty} a[n - i]x(t_0 + iT) \\\\
&= \\sum_{i=-\\infty}^{\\infty} x[i]a[n - i],
\\end{aligned} \\qquad (9.10)$$
<p>với $x[i] = x(t_0 + iT)$. Do đó, ký hiệu nhận được $\\rho[n]$ được tính toán qua ký hiệu truyền $a[n]$ như sau $\\rho[n] = \\sum_{i=-\\infty}^{+\\infty} x[i]a[n - i]$. Chúng ta có thể tách tín hiệu nhận được sau bộ lọc phối hợp thành ba thành phần như sau</p>
$$\\rho[n] = \\underbrace{x[0]a[n]}_{\\text{Ký hiệu mong muốn}} + \\underbrace{\\sum_{i=1}^{\\infty} x[i]a[n - i]}_{\\text{ISI từ các ký hiệu trước}} + \\underbrace{\\sum_{i=-\\infty}^{-1} x[i]a[n - i]}_{\\text{ISI từ các ký hiệu sau}}, \\qquad (9.11)$$
<p>trong đó thành phần thứ nhất là tín hiệu mong muốn tại chu kỳ $n$. Thành phần thứ hai là nhiễu liên ký hiệu đến từ các ký hiệu trước chu kỳ $n$. Thành phần thứ ba là nhiễu liên ký hiệu đến từ các ký hiệu sau chu kỳ $n$. Để trực quan hơn về hiện tượng nhiễu liên ký hiệu (ISI), Hình 9.7 minh họa cách các xung tín hiệu ở các chu kỳ khác nhau chồng lấn lên nhau tại điểm lấy mẫu, từ đó gây sai lệch khi giải điều chế.</p>
<div class="th-note"><b>Hình 9.7:</b> Minh họa hiện tượng nhiễu liên ký hiệu (ISI).</div>
<p>Có thể thấy rằng, ký hiệu nhận được $\\rho[n]$ không chỉ phụ thuộc vào ký hiệu truyền đi $a[n]$, mà còn phụ thuộc vào các ký hiệu truyền khác trong chuỗi thông tin. Nghĩa là đã xuất hiện hiện tượng nhiễu liên ký hiệu (intersymbol interference-ISI). Với kênh truyền lý tưởng, chúng ta mong muốn khôi phục lại $\\rho[n] = a[n]$, tức là ký hiệu nhận giống hệt ký hiệu đã truyền đi. Từ (9.11), điều kiện để $\\rho[n]$ không phụ thuộc vào $a[i]$ với $i \\neq n$ là</p>
$$x[i] = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0. \\end{cases} \\qquad (9.12)$$
<p>Nếu điều kiện (9.12) thỏa mãn, các thành phần nhiễu liên ký hiệu ảnh hưởng đến $a[n]$ sẽ triệt tiêu hoàn toàn.</p>`,
      svg: null
    },
    {
      heading: "9.3 Tín hiệu hữu hạn miền thời gian",
      bodyHtml: `<p>Với các không gian tín hiệu có miền thời gian hữu hạn ví dụ $t \\in [0, T]$, chúng ta có thể chứng minh được hiện tượng nhiễu liên ký hiệu không xảy ra. Thật vậy đối với kênh lý tưởng, chúng ta đạt được $\\rho[n] = a[n]$, nghĩa là trong trường hợp này hàm $x(t) = p(t) \\otimes q(t)$ tự động triệt tiêu nhiễu liên ký hiệu. Do đó, các bước xây dựng $x(t)$ có thể được tóm lược lại như sau: giả sử $b_1(t)$ là véc-tơ cơ sở trực chuẩn hữu hạn trong miền thời gian $t \\in [0, T]$. Chúng ta thiết lập $p(t) = b_1(t)$ và $q(t) = p(T - t)$ với minh họa trong Hình 9.8.</p>
<div class="th-note"><b>Hình 9.8:</b> Ví dụ minh họa hàm $p(t) = b_1(t)$ và $q(t) = b_1(T - t)$ cho bộ lọc phối hợp trên đoạn $[0, T]$.</div>
<p>Bây giờ chúng ta định nghĩa $x(t)$ như sau</p>
$$x(t) = p(t) \\otimes q(t) = \\int_{-\\infty}^{+\\infty} p(\\tau)q(t - \\tau)\\,d\\tau. \\qquad (9.13)$$
<p>Chúng ta quan sát các trường hợp sau của $x(t)$ dọc theo trục thời gian</p>
<ol>
  <li>Với $t \\le 0$, $x(t) = 0$.</li>
  <li>Với $t = T$, $x(T) = \\int_{-\\infty}^{+\\infty} p(\\tau)q(T - \\tau)\\,d\\tau = \\int_{-\\infty}^{+\\infty} b_1(\\tau)b_1(T - T + \\tau)\\,d\\tau = 1$.</li>
  <li>Với $t \\ge 2T$, $x(t) = 0$.</li>
</ol>
<p>Dựa vào các quan sát trên, chúng ta có kết quả của $x(t)$ với $t_0 = T$ như sau</p>
$$x(t_0 + iT) = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0. \\end{cases} \\qquad (9.14)$$
<p>Hàm $x(t)$ tự động thỏa mãn điều kiện không có nhiễu liên ký tự trong không gian tín hiệu gồm các tín hiệu hữu hạn miền thời gian $[0, T]$.</p>
<details class="th-ex" open>
  <summary><b>Ví dụ 9.1.</b> Kiểm tra ISI với xung chữ nhật $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$</summary>
  <div class="th-ex-body">
    <p>Chúng ta kiểm tra hệ thống sử dụng bộ lọc phối hợp có nhiễu liên ký hiệu trong không gian tín hiệu một chiều với véc-tơ cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Chúng ta có $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ và $q(t) = p(T - t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Do đó, $x(t) = p(t) \\otimes q(t)$ được minh họa như trong Hình 9.9.</p>
    <div class="th-note"><b>Hình 9.9:</b> Hàm $x(t)$ được định nghĩa $x(t) = p(t) \\otimes q(t)$ (xung tam giác trên $[0, 2T]$ với đỉnh bằng $1$ tại $t = T$).</div>
    <p>Dựa vào minh họa trong Hình 9.9, hàm $x(t)$ thỏa mãn điều kiện</p>
$$x(t_0 + iT) = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0, \\end{cases} \\qquad (9.15)$$
    <p>với điểm bắt đầu lấy mẫu $t_0 = T$, phía thu đạt được điều kiện</p>
$$x[i] = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0. \\end{cases} \\qquad (9.16)$$
    <p>Hệ thống truyền thông đang xem xét với $\\rho[n] = y(T + nT) = a[n]$ không có nhiễu liên ký tự.</p>
    <div class="th-note"><b>Hình 9.10:</b> Minh họa tín hiệu của hệ thống với chuỗi bit $u_T = (1, 1, 0, 1)$: (a) tín hiệu bên phát $s_T(t)$; (b) tín hiệu bên thu sau bộ lọc phối hợp.</div>
  </div>
</details>`,
      svg: null
    },
    {
      heading: "9.4 Tiêu chuẩn Nyquist cho hệ thống không có nhiễu liên ký hiệu",
      bodyHtml: `<p>Ở phía thu, chúng ta xem xét hàm số $x(t) = p(t) \\otimes q(t)$ và tiêu chuẩn Nyquist cho hệ thống không có nhiễu liên ký hiệu như sau</p>
$$x(t_0 + iT) = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0. \\end{cases} \\qquad (9.17)$$
<p>Để đơn giản hóa và không mất tính tổng quát, chúng ta xem xét trường hợp $t_0 = 0$. Điều kiện hệ thống không có nhiễu liên ký hiệu trong (9.17) được viết lại như sau</p>
$$x(iT) = \\begin{cases} 1, & i = 0, \\\\ 0, & i \\neq 0. \\end{cases} \\qquad (9.18)$$
<p>Do các tiêu chuẩn (9.17) và (9.18) biểu diễn trong miền thời gian, đây là tiêu chuẩn Nyquist cho hệ thống không có nhiễu liên ký hiệu theo miền thời gian.</p>
<p>Từ (9.18), chúng ta có thể biểu diễn tiêu chuẩn dưới dạng hàm liên tục theo thời gian như sau</p>
$$x(t)\\sum_{i=-\\infty}^{\\infty} \\delta(t - iT) = \\delta(t), \\qquad (9.19)$$
<p>với xung dirac $\\delta(t)$ bằng $0$ khi $t \\neq 0$ (lưu ý bản gốc giáo trình in nhầm “$\\delta(t) = 1$ nếu $t \\neq 0$”, và về mặt hàm suy rộng $\\int_{-\\infty}^{\\infty} \\delta(t)\\,dt = 1$). Áp dụng biến đổi Fourier cho (9.19), chúng ta đạt được kết quả</p>
$$X(f) \\otimes \\frac{1}{T}\\left(\\sum_{n=-\\infty}^{\\infty} \\delta\\left(f - \\frac{n}{T}\\right)\\right) = 1, \\qquad (9.20)$$
<p>với lưu ý phép nhân trong miền thời gian là phép tích chập trong miền tần số và $X(f)$ là biến đổi Fourier của $x(t)$. Tiến hành rút gọn (9.20), chúng ta được kết quả</p>
$$\\sum_{n=-\\infty}^{\\infty} X\\left(f - \\frac{n}{T}\\right) = T, \\qquad (9.21)$$
<p>là tiêu chuẩn Nyquist cho hệ thống không có nhiễu liên ký hiệu trong miền tần số.</p>
<p>Tóm lại, trong lĩnh vực truyền thông số, tiêu chuẩn Nyquist đóng vai trò nền tảng trong việc đảm bảo chất lượng tín hiệu truyền dẫn bằng cách loại bỏ hiện tượng giao thoa giữa các ký hiệu (nhiễu liên ký hiệu). Tiêu chuẩn này xác định các điều kiện mà hệ thống truyền dẫn phải thỏa mãn để tránh việc các ký hiệu chồng lấn lên nhau trong quá trình truyền và thu, từ đó giảm thiểu sai số do nhiễu nội tại gây ra. Trong miền thời gian, tiêu chuẩn yêu cầu đáp ứng xung tổng hợp của toàn hệ thống phải được thiết kế sao cho tại mỗi thời điểm lấy mẫu, chỉ có một ký hiệu duy nhất ảnh hưởng đến tín hiệu thu được, trong khi ảnh hưởng của các ký hiệu khác phải bị triệt tiêu hoàn toàn. Điều này đảm bảo việc tách biệt rõ ràng giữa các ký hiệu liên tiếp trong chuỗi tín hiệu. Trong miền tần số, tiêu chuẩn Nyquist đưa ra yêu cầu về sự phân bố phổ tần của tín hiệu sao cho không xảy ra hiện tượng chồng phổ giữa các ký hiệu kế tiếp. Điều kiện này nhằm giới hạn băng thông tối thiểu cần thiết cho việc truyền dữ liệu mà không làm phát sinh nhiễu giao thoa. Việc áp dụng tiêu chuẩn Nyquist trong thiết kế hệ thống truyền thông hiện đại là một yếu tố cốt lõi để đạt được hiệu suất truyền dữ liệu tối ưu mà vẫn duy trì độ tin cậy cao.</p>`,
      svg: null
    },
    {
      heading: "9.5 Kiểm tra hệ thống sử dụng tiêu chuẩn Nyquist",
      bodyHtml: `<p>Cho hàm $x(t)$, để kiểm tra tiêu chuẩn theo miền tần số, ta xét tất cả các phiên bản của $X(f)$ tập trung xung quanh các tần số trung tâm là bội của $\\frac{1}{T}$. Sau đó, chúng ta tiến hành cộng các phiên bản để xem kết quả có phải là một hằng số theo trục tần số thỏa mãn (9.21). Một câu hỏi đặt ra là những hàm $x(t)$ nào thỏa mãn tiêu chuẩn Nyquist cho hệ thống không có nhiễu liên ký hiệu trong miền tần số?</p>
<p><b>Hàm số với miền tần số vô hạn:</b> Ở đây chúng ta xem xét các hàm $x(t)$ được đặc trưng bởi phổ $X(f)$ (kết quả biến đổi Fourier) với miền tần số vô hạn. Lưu ý rằng bằng cách sử dụng bộ lọc phối hợp, chúng ta xây dựng dạng hàm $x(t) = p(t) \\otimes q(t)$ với $p(t)$ định nghĩa từ véc-tơ trực chuẩn với miền thời gian $[0, T]$ và $q(t) = p(T - t)$. Thông qua định nghĩa như vậy, hệ thống chắc chắn thỏa mãn tiêu chuẩn Nyquist trong miền tần số.</p>
<p><b>Hàm số với miền tần số hữu hạn:</b> Các hàm số $x(t)$ được đặc trưng bởi phổ tín hiệu $X(f)$ (hình thành do biến đổi Fourier) với miền tần số hữu hạn $[-f_{\\max}, f_{\\max}]$. Chúng ta xem xét 03 trường hợp sau</p>
<ul>
  <li><b>Trường hợp thứ nhất với $f_{\\max} < \\frac{1}{2T}$:</b> Chúng ta minh họa các phiên bản của $X(f)$ dịch trong miền tần số như Hình 9.11.
    <div class="th-note"><b>Hình 9.11:</b> Tiêu chuẩn Nyquist trường hợp 1 ($f_{\\max} < \\frac{1}{2T}$, xuất hiện các khoảng trống phổ).</div>
    <p>Trong trường hợp này, chúng ta không thể tìm được hàm $x(t)$ thỏa mãn tiêu chuẩn Nyquist ở miền tần số, do tồn tại các điểm lõm (holes) tại các tần số là bội lẻ của $\\frac{1}{2T}$ (bản gốc giáo trình viết “bội của $\\frac{n}{2T}$”). Cụ thể hơn, khi phổ tín hiệu bị giới hạn bởi một tần số nhỏ hơn ngưỡng này, tức $f_{\\max} < \\frac{1}{2T}$, tiêu chuẩn Nyquist không còn được đảm bảo. Nguyên nhân là do phổ của tín hiệu không đủ rộng để lấp đầy toàn bộ dải tần số, dẫn đến sự gián đoạn trong miền tần số và làm cho đáp ứng xung trong miền thời gian không thể triệt tiêu chính xác ảnh hưởng của các ký hiệu lân cận tại các điểm lấy mẫu. Hệ quả là hệ thống sẽ xuất hiện nhiễu liên ký hiệu và gây sai lệch trong quá trình giải điều chế tín hiệu. Nói cách khác, việc không đạt tới băng thông Nyquist tối thiểu đồng nghĩa với việc mất đi khả năng truyền tải dữ liệu một cách chính xác và không can nhiễu trong hệ thống truyền thông số.</p>
    <details class="th-ex" open>
      <summary><b>Ví dụ 9.2.</b> Kiểm tra tiêu chuẩn Nyquist khi $f_{\\max} = 0.4$ [Hz] &lt; $0.5R_b$</summary>
      <div class="th-ex-body">
        <p>Cho chuỗi bit cho $T_b = 1$ giây. Do đó, tốc độ bit (tốc độ lấy mẫu) là $R_b = 1/T_b = 1$. Tần số Nyquist là $f_{\\max} < 0.5 R_b = 0.5$ [Hz]. Chúng ta chọn $f_{\\max} = 0.4$ [Hz]. Phổ gốc $X(f)$ được định nghĩa như sau</p>
$$X(f) = \\begin{cases} 1, & |f| \\le 0.4, \\\\ 0, & |f| > 0.4. \\end{cases} \\qquad (9.22)$$
        <p>Một số quan sát tại các tần số khác nhau như sau: Tại $f = 0$ [Hz], $X(0) = 1$. Do đó $\\sum_{n=-\\infty}^{\\infty} X\\left(-\\frac{n}{T}\\right) = 1$. Tại $f = 0.5$ [Hz], tần số này không chứa bất kỳ bản sao nào của $X(f)$, do đó $\\sum_{n=-\\infty}^{\\infty} X\\left(0.5 - \\frac{n}{T}\\right) = 0$. Tại $f = 1.1$ [Hz], $\\sum_{n=-\\infty}^{\\infty} X\\left(1.1 - \\frac{n}{T}\\right) = X(0.1) = 1$. Do đó, tổng phổ tại mỗi giá trị của tần số là $0$ hoặc $1$ chứ không phải là hằng số $T = 1$.</p>
      </div>
    </details>
  </li>
  <li><b>Trường hợp thứ hai với $f_{\\max} = \\frac{1}{2T}$:</b> Chúng ta minh họa các phiên bản của $X(f)$ dịch trong miền tần số như Hình 9.12.
    <div class="th-note"><b>Hình 9.12:</b> Tiêu chuẩn Nyquist trường hợp 2 ($f_{\\max} = \\frac{1}{2T}$, các bản sao phổ tiếp giáp nhau vừa khít).</div>
    <p>Đây là trường hợp lý tưởng xảy ra khi tín hiệu $x(t)$ có phổ giới hạn băng tần trong khoảng $[-f_{\\max}, f_{\\max}]$ với $f_{\\max} = \\frac{1}{2T}$. Khi đó, tần số lấy mẫu $f_s = \\frac{1}{T}$ sẽ vừa đủ để các bản sao của phổ $X(f)$ trong miền tần số - được sinh ra bởi quá trình lấy mẫu - tiếp giáp nhau mà không chồng lấn (aliasing), đồng thời cũng không tạo ra khoảng trống phổ như trường hợp $f_{\\max} < \\frac{1}{2T}$. Trong miền tần số, quá trình lấy mẫu tín hiệu tương ứng với việc nhân phổ $X(f)$ với một chuỗi dirac định kỳ, dẫn đến sự lặp lại các bản sao của $X(f)$ tại các vị trí $f = \\frac{n}{T}$ với $n \\in \\mathbb{Z}$. Khi $f_{\\max} = \\frac{1}{2T}$, các bản sao này ghép lại liên tục mà không chồng lên nhau, đảm bảo rằng tổng phổ tại mỗi điểm trong miền Nyquist $(-\\frac{1}{2T}, \\frac{1}{2T})$ bằng đúng $T$, tức là (9.21) thỏa mãn. Điều kiện này là đủ để đảm bảo rằng tín hiệu $x(t)$ có thể được khôi phục hoàn toàn. Như vậy, trường hợp $f_{\\max} = \\frac{1}{2T}$ đại diện cho ranh giới giữa hai vùng: một bên là lấy mẫu đầy đủ cho phép tái tạo hoàn hảo, và bên kia là các trường hợp lấy mẫu thiếu gây mất mát thông tin hoặc aliasing. Đây cũng là cơ sở để xây dựng các hệ thống lấy mẫu trong thực tế. Một giải pháp để khôi phục tín hiệu cho trường hợp này là sử dụng bộ lọc thông thấp lý tưởng (ideal low pass filter) với đáp ứng thời gian</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}, \\qquad (9.23)$$
    <p>và đáp ứng tần số $X(f)$ được xác định bằng biến đổi Fourier như sau</p>
$$X(f) = \\begin{cases} T, & |f| \\le \\frac{1}{2T}, \\\\ 0, & |f| > \\frac{1}{2T}, \\end{cases} \\qquad (9.24)$$
    <p>và bộ lọc thông thấp lý tưởng thỏa mãn tiêu chuẩn Nyquist trong miền tần số.</p>
  </li>
  <li><b>Trường hợp thứ ba với $f_{\\max} > \\frac{1}{2T}$:</b> Chúng ta minh họa các phiên bản của $X(f)$ dịch trong miền tần số như Hình 9.13.
    <div class="th-note"><b>Hình 9.13:</b> Các bản sao phổ $X(f - n/T)$ chồng lấn khi $f_{\\max} > \\frac{1}{2T}$ (chú thích gốc trong sách ghi: “Biểu diễn miền thời gian”).</div>
    <p>Nếu tín hiệu có phổ giới hạn trong khoảng $[-f_{\\max}, f_{\\max}]$, thì điều kiện Nyquist yêu cầu rằng tần số lấy mẫu phải thỏa mãn $f_s \\ge 2f_{\\max}$, hay tương đương $f_{\\max} \\le \\frac{1}{2T}$. Trong trường hợp vi phạm điều kiện này, tức là $f_{\\max} > \\frac{1}{2T}$, phổ của tín hiệu gốc khi được nhân bản trong miền tần số thông qua quá trình lấy mẫu sẽ chồng lấn lên nhau. Hiện tượng này được gọi là aliasing - một dạng nhiễu phổ không thể tách ra bằng bất kỳ phép lọc tuyến tính nào. Trong miền tần số, quá trình lấy mẫu tương đương với việc lặp lại phổ $X(f)$ tại các vị trí cách nhau $\\frac{1}{T}$. Khi $f_{\\max} > \\frac{1}{2T}$, các bản sao phổ $X(f - n/T)$ sẽ trùng lặp trong một số vùng tần số, gây ra hiện tượng cộng chồng phổ. Tuy nhiên, chúng ta vẫn có thể thiết kế $x(t)$ sao cho tổng phổ tại các tần số chồng bằng hằng số $T$, thỏa mãn tiêu chuẩn Nyquist trong miền tần số (tức là (9.20) thỏa mãn, tương đương (9.21)).</p>
    <details class="th-ex" open>
      <summary><b>Ví dụ 9.3.</b> Bộ lọc raised cosine với $\\alpha = 1$ ($f_{\\max} = \\frac{1}{T} > \\frac{1}{2T}$)</summary>
      <div class="th-ex-body">
        <p>Cho tín hiệu $x(t)$ được biểu diễn trong miền thời gian như sau</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}\\frac{\\cos(\\pi t / T)}{1 - (2t/T)^2}. \\qquad (9.25)$$
        <p>Biến đổi Fourier của $x(t)$, ký hiệu là $X(f)$, được định nghĩa như sau</p>
$$X(f) = \\begin{cases} \\frac{T}{2}(1 + \\cos(\\pi T f)), & |f| \\le \\frac{1}{T}, \\\\ 0, & |f| > \\frac{1}{T}. \\end{cases} \\qquad (9.26)$$
        <p>Với $f_{\\max} > \\frac{1}{2T}$, không mất tính tổng quát, chúng ta xem xét trường hợp $0 \\le f \\le 1/T$. Tiêu chuẩn Nyquist trong miền tần số (9.21) được viết lại như sau</p>
$$\\sum_{n=-\\infty}^{\\infty} X\\left(f - \\frac{n}{T}\\right) = X(f) + X\\left(f - \\frac{1}{T}\\right) = T. \\qquad (9.27)$$
        <p>Hay nói cách khác $X(f)$ thỏa mãn tiêu chuẩn Nyquist trong miền tần số cho hệ thống không có nhiễu liên ký hiệu.</p>
      </div>
    </details>
  </li>
</ul>
<p>Bộ lọc thông thấp lý tưởng có đáp ứng biên độ trong miền tần số là một hàm hình chữ nhật, truyền toàn bộ các tần số trong dải thông từ $[-f_{\\max}, f_{\\max}]$ và triệt tiêu hoàn toàn các tần số ngoài dải đó. Trong việc lấy mẫu và tái tạo tín hiệu, nếu tín hiệu gốc $x(t)$ là một hàm giới hạn băng tần tại $f_{\\max}$ và quá trình lấy mẫu được thực hiện với tần số lấy mẫu $f_s \\ge 2f_{\\max}$, thì bộ lọc thông thấp lý tưởng có thể loại bỏ hoàn toàn các bản sao phổ không mong muốn sinh ra trong quá trình lấy mẫu, và tái tạo lại chính xác phổ gốc $X(f)$. Nhờ đó, tín hiệu $x(t)$ được khôi phục nguyên vẹn mà không chứa nhiễu liên ký hiệu.</p>
<p>Trong thực tế, bộ lọc thông thấp lý tưởng không khả thi do có đáp ứng xung (impulse response) kéo dài vô hạn trong miền thời gian (hàm sinc) như định nghĩa trong (9.23). Giải pháp thực tiễn là sử dụng bộ lọc cốt nâng (raised cosine filter) với biểu diễn miền thời gian</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}\\frac{\\cos(\\alpha \\pi t / T)}{1 - (2\\alpha t / T)^2}, \\qquad (9.28)$$
<p>trong đó $0 \\le \\alpha \\le 1$ là hệ số cuốn (roll-off coefficient). Hàm $x(t)$ này chắc chắn thỏa mãn tiêu chuẩn Nyquist trong miền thời gian bằng cách kiểm tra (9.18). Với $\\alpha = 0$, bộ lọc raised cosine trở thành bộ lọc thông thấp lý tưởng và tăng giá trị $\\alpha$ thì bộ lọc giảm bớt tính lý tưởng như minh họa trong Hình 9.14.</p>
<div class="th-note"><b>Hình 9.14:</b> Biểu diễn miền thời gian của bộ lọc raised cosine theo các giá trị $\\alpha$ khác nhau.</div>
<p>Sử dụng biến đổi Fourier cho (9.28), chúng ta có phổ miền tần số $X(f)$ được biểu diễn như sau</p>
$$X(f) = \\begin{cases} T, & |f| \\le \\frac{1 - \\alpha}{2T}, \\\\ \\frac{T}{2}\\left[1 - \\sin\\left(\\frac{\\pi T}{\\alpha}\\left(|f| - \\frac{1}{2T}\\right)\\right)\\right], & \\frac{1 - \\alpha}{2T} \\le |f| \\le \\frac{1 + \\alpha}{2T}, \\\\ 0, & |f| \\ge \\frac{1 + \\alpha}{2T}, \\end{cases} \\qquad (9.29)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, nhánh đầu tiên của (9.29) in là $1$ (dạng chuẩn hóa $X(f)/T$); đúng theo biểu diễn của $X(f)$ đồng bộ với nhánh giữa $\\frac{T}{2}[\\cdots]$ và Hình 9.15 là $T$.</div>
<p>và phổ $X(f)$ được biểu diễn như trong Hình 9.15 với hai giá trị hệ số cuốn khác nhau $\\alpha = 0.2$ và $\\alpha = 0.8$. Trục hoành trong đồ thị là $fT$, tức là tần số được nhân với chu kỳ $T$, còn trục tung biểu diễn phổ $X(f)/T$ đã được chuẩn hóa. Đáp ứng tần số của bộ lọc raised cosine được chia làm ba vùng: bằng $1$ (trên đồ thị chuẩn hóa $X(f)/T$) trong vùng trung tâm $|f| \\le \\frac{1 - \\alpha}{2T}$, giảm mượt từ $1$ xuống $0$ theo dạng cosin nâng (giáo trình ghi “tuyến tính giảm”) trong vùng chuyển tiếp $\\frac{1 - \\alpha}{2T} \\le |f| \\le \\frac{1 + \\alpha}{2T}$, và bằng $0$ ngoài dải $|f| \\ge \\frac{1 + \\alpha}{2T}$. Giá trị hệ số cuốn $\\alpha \\in [0, 1]$ quyết định độ rộng của vùng chuyển tiếp: khi $\\alpha$ nhỏ, đáp ứng tần số có biên dạng gần như hình chữ nhật, còn khi $\\alpha$ lớn, vùng chuyển tiếp mượt hơn nhưng chiếm băng thông rộng hơn. Trong hình, phổ tần tương ứng với $\\alpha = 0.2$ thể hiện một đáp ứng sắc cạnh và hẹp hơn, chỉ mở rộng một phần nhỏ ngoài băng tần Nyquist $f = \\pm \\frac{1}{2T}$. Trong khi đó, với $\\alpha = 0.8$, đáp ứng tần số trải rộng ra đáng kể, thể hiện sự đánh đổi giữa băng thông tăng lên và đáp ứng thời gian mượt hơn, nhằm giảm đỉnh nhiễu liên ký hiệu trong miền thời gian. Như vậy, sự lựa chọn hệ số cuốn trong thiết kế bộ lọc raised cosine cho phép kiểm soát linh hoạt giữa hiệu suất phổ và khả năng triệt tiêu nhiễu liên ký hiệu, tùy theo yêu cầu cụ thể của hệ thống truyền thông.</p>
<div class="th-note"><b>Hình 9.15:</b> Biểu diễn miền tần số chuẩn hóa $X(f)/T$ theo $fT$ của bộ lọc raised cosine với $\\alpha = 0.2$ và $\\alpha = 0.8$.</div>
<p>Chúng ta kiểm tra sự xuất hiện của nhiễu liên ký hiệu trong hệ thống sử dụng bộ lọc phối hợp với trường hợp $t_0 = 0$. Nếu hàm $x(t)$ thỏa mãn tiêu chuẩn Nyquist với $t_0 = 0$, thì các hàm số $x'(t) = x(t - t_0)$ sẽ thỏa mãn tiêu chuẩn này với mọi $t_0$ xác định. Điều này là do việc dịch thời gian chỉ tạo ra một bản sao của tín hiệu gốc bị tịnh tiến về bên trái hoặc bên phải trên trục thời gian, nhưng không làm thay đổi tính chất triệt tiêu ISI tại các điểm lấy mẫu mong muốn. Tại phía thu, mạch đồng bộ ký hiệu luôn có thể xác định chính xác $t_0$ nên ta sẽ luôn xác định được hàm $x'(t)$ thỏa mãn.</p>`,
      svg: null
    },
    {
      heading: "9.6 Bộ lọc phía phát và phía thu",
      bodyHtml: `<p>Xem xét tính chất của hàm $x(t)$, với $x(t) = p(t) \\otimes q(t)$. Bộ lọc phối hợp đặc trưng bởi $q(t)$ được xác định trong miền thời gian $q(t) = p(T - t)$ với phổ miền tần số tương ứng $Q(f) = P^*(f)\\exp(-j2\\pi f T)$ (bằng $P(f)\\exp(-j2\\pi f T)$ khi $p(t)$ thực và chẵn) với $Q(f)$ và $P(f)$ là phổ của $q(t)$ và $p(t)$. Nếu $x(t)$ là bộ lọc thông thấp lý tưởng và $p(t)$ là hàm chẵn (có đặc tính $p(t) = p(-t)$). Bởi vì $q(t) = p(T - t) = p(t - T)$, chúng ta nhận được bộ lọc ở phía thu như sau $q(t) = p(t)$ (sau khi bỏ qua trễ $T$). Lưu ý rằng, $T$ có thể được xác định bởi các mạch đồng bộ. Trên miền tần số, chúng ta có mối quan hệ</p>
$$X(f) = P(f)Q(f). \\qquad (9.30)$$
<p>Vì $q(t) = p(t)$, theo đó $Q(f) = P(f)$. Thay kết quả này vào (9.30), chúng ta được $X(f) = P(f)^2$, từ đó chúng ta thiết kế phổ của bộ lọc phía phát và phía thu như sau</p>
$$P(f) = Q(f) = \\sqrt{X(f)}. \\qquad (9.31)$$
<p>Như vậy, ta có thể chia hàm $x(t)$ thành hai hàm tương tự nhau, được gọi là bộ lọc phía phát (TX) và bộ lọc phía thu (RX). Với bộ lọc thông thấp lý tưởng $x(t)$, ta có bộ lọc phía phát được định nghĩa như sau</p>
$$p(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin(\\pi t / T)}{\\pi t / T}, \\qquad (9.32)$$
<p>đây cũng là bộ lọc thông thấp lý tưởng với băng thông chiếm dụng tối thiểu $\\frac{1}{2T}$ như minh họa Hình 9.16.</p>
<div class="th-note"><b>Hình 9.16:</b> Bộ lọc thông thấp lý tưởng (miền thời gian và miền tần số).</div>
<p>Bây giờ, chúng ta xem xét bộ lọc raised cosine với đáp ứng xung như (9.28) và bộ lọc phía phát $p(t)$ gọi là root raised cosine (RRC) sẽ được định nghĩa như sau</p>
$$p(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin\\left(\\pi\\frac{t}{T}(1 - \\alpha)\\right) + 4\\alpha\\frac{t}{T}\\cos\\left(\\pi\\frac{t}{T}(1 + \\alpha)\\right)}{\\pi\\frac{t}{T}\\left(1 - \\left(4\\alpha\\frac{t}{T}\\right)^2\\right)}. \\qquad (9.33)$$
<p>Bộ lọc RRC có băng thông chiếm dụng $\\frac{1}{2T}(1 + \\alpha)$ như minh họa Hình 9.17.</p>
<div class="th-note"><b>Hình 9.17:</b> Bộ lọc RRC (Root Raised Cosine).</div>
<p>Bộ lọc RRC được thiết kế sao cho đáp ứng tần số của nó là căn bậc hai của bộ lọc raised cosine. Cụ thể, khi áp dụng cùng một bộ lọc RRC tại cả phía phát và phía thu, tích chập giữa hai đáp ứng xung thời gian sẽ tạo ra một bộ lọc raised cosine hoàn chỉnh. Điều này đảm bảo đáp ứng hệ thống tổng thể vẫn thỏa mãn tiêu chuẩn Nyquist loại bỏ nhiễu liên ký hiệu, đồng thời phân bố đều nhiệm vụ lọc giữa hai đầu của kênh truyền (phía phát và phía thu).</p>`,
      svg: null
    },
    {
      heading: "9.7 Tổng kết chương",
      bodyHtml: `<p>Trong chương này, chúng ta đã tìm hiểu hiện tượng nhiễu liên ký hiệu (ISI) – nguyên nhân dẫn đến tín hiệu nhận bị ảnh hưởng bởi các ký hiệu lân cận trong chuỗi dữ liệu. Thông qua việc phân tích đầu ra của bộ lọc phối hợp, ta thấy rằng để tránh ISI, bộ lọc tổng thể $x(t) = p(t) \\otimes q(t)$ cần thỏa mãn điều kiện Nyquist: $x(iT) = 0$ với $i \\neq 0$ và $x(0) = 1$.</p>
<p>Để đảm bảo điều kiện này, các bộ lọc như bộ lọc thông thấp lý tưởng hoặc bộ lọc raised cosine đã được giới thiệu. Trong thực tế, bộ lọc root raised cosine (RRC) được sử dụng ở cả phía phát và phía thu nhằm tạo nên một hệ thống truyền tuân thủ điều kiện Nyquist, loại bỏ ISI và tối ưu băng thông sử dụng.</p>
<p>Các kết luận quan trọng của chương:</p>
<ul>
  <li>Nhiễu liên ký hiệu làm giảm chất lượng tín hiệu, gây lỗi khi giải mã.</li>
  <li>Bộ lọc phối hợp là công cụ quan trọng để tăng tỷ lệ tín hiệu trên nhiễu (SNR) ở đầu thu.</li>
  <li>Điều kiện Nyquist cung cấp tiêu chuẩn thiết kế bộ lọc để triệt tiêu ISI.</li>
  <li>Bộ lọc raised cosine và root raised cosine là lựa chọn thực tiễn giúp hiện thực hóa điều kiện Nyquist trong môi trường truyền dẫn giới hạn băng thông.</li>
</ul>
<p>Những kiến thức từ chương này là tiền đề quan trọng để hiểu rõ các kỹ thuật điều chế nâng cao, kỹ thuật ghép kênh và tối ưu hóa hiệu suất truyền trong hệ thống truyền thông số hiện đại.</p>`,
      svg: null
    },
    {
      heading: "9.8 Bài tập",
      bodyHtml: `<p><b>Bài tập 9.1.</b> Cho hệ thống điều chế tín hiệu một chiều được xây dựng từ cơ sở trực chuẩn $\\mathcal{B} = \\left\\{b_1(t) = \\frac{1}{\\sqrt{2T}}P_{2T}(t)\\right\\}$. Phía thu sử dụng bộ lọc phối hợp để khôi phục tín hiệu. Hãy giải quyết các vấn đề sau</p>
<ol>
  <li>Định nghĩa và vẽ hình $p(t)$, $q(t)$, và $x(t)$.</li>
  <li>Kiểm tra liệu hệ thống có thỏa mãn tiêu chuẩn Nyquist trong miền thời gian hay không.</li>
</ol>
<p><b>Bài tập 9.2.</b> Cho bộ lọc thông thấp lý tưởng định nghĩa trong (9.23). Biết bộ lọc bên phát và bên thu là giống nhau $p(t) = q(t)$. Tìm $p(t)$.</p>
<p><b>Bài tập 9.3.</b> Cho bộ lọc raised cosine định nghĩa trong (9.28). Biết bộ lọc bên phát và bên thu là giống nhau $p(t) = q(t)$. Tìm $p(t)$.</p>
<p><b>Bài tập 9.4.</b> Một hệ thống truyền sử dụng bộ lọc phối hợp tại phía thu. Giả sử tín hiệu truyền $s(t)$ được biểu diễn như sau:</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]p(t - nT),$$
<p>với $p(t)$ là xung hình chữ nhật chuẩn hóa trong khoảng $[0, T]$:</p>
$$p(t) = \\begin{cases} \\frac{1}{\\sqrt{T}}, & 0 \\le t < T, \\\\ 0, & \\text{ngược lại.} \\end{cases}$$
<p>Hãy giải quyết các yêu cầu sau</p>
<ol>
  <li>Tìm $q(t)$ là bộ lọc phối hợp với $p(t)$.</li>
  <li>Biểu diễn $x(t) = p(t) \\otimes q(t)$.</li>
  <li>Vẽ $x(t)$ và kiểm tra xem hệ thống có gây ra ISI không.</li>
</ol>
<p><b>Bài tập 9.5.</b> Giả sử tín hiệu $x(t)$ có dạng:</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}.$$
<p>Hãy giải quyết các yêu cầu sau</p>
<ol>
  <li>Tính $x(iT)$ với $i \\in \\mathbb{Z}$.</li>
  <li>Kết luận liệu tín hiệu này có thỏa mãn điều kiện Nyquist để loại bỏ ISI không.</li>
  <li>Tính băng thông chiếm dụng của tín hiệu $x(t)$.</li>
</ol>
<p><b>Bài tập 9.6.</b> Giả sử hệ thống truyền sử dụng bộ lọc tổng thể có đáp ứng xung $x(t)$ là bộ lọc cốt nâng với hệ số cuốn $\\alpha = 0.5$ và tốc độ ký hiệu $R = 1/T = 1$ MHz. Hãy giải quyết các yêu cầu sau</p>
<ol>
  <li>Tính băng thông chiếm dụng của hệ thống.</li>
  <li>Nếu sử dụng RRC ở cả phía phát và thu, hãy xác định dạng biểu thức cho $p(t)$.</li>
  <li>So sánh băng thông trong trường hợp $\\alpha = 0$ và $\\alpha = 1$.</li>
</ol>
<p><b>Bài tập 9.7.</b> Một hệ thống truyền được yêu cầu không gây nhiễu liên ký hiệu và sử dụng băng thông không vượt quá $2.5$ MHz. Nếu tốc độ ký hiệu $R = 1/T = 1$ MHz, hãy giải quyết các vấn đề sau</p>
<ol>
  <li>Xác định giá trị $\\alpha$ tối đa mà hệ thống raised cosine có thể sử dụng.</li>
  <li>Nếu sử dụng bộ lọc RRC tại cả phía phát và thu, hãy viết công thức tính $P(f)$ và xác định băng thông mỗi bên.</li>
</ol>
<p><b>Bài tập 9.8.</b> Giả sử tín hiệu $x(t)$ có dạng</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}\\frac{\\cos(\\pi t / T)}{1 - (2t/T)^2}.$$
<p>Hãy giải quyết các yêu cầu sau</p>
<ol>
  <li>Tìm phổ của tín hiệu $x(t)$, ký hiệu là $X(f)$.</li>
  <li>Kiểm tra tiêu chuẩn Nyquist trong miền tần số với các lựa chọn $f_{\\max} < \\frac{1}{2T}$, $f_{\\max} = \\frac{1}{2T}$, và $f_{\\max} > \\frac{1}{2T}$.</li>
</ol>
<p><b>Bài tập 9.9.</b> Giả sử tín hiệu $x(t)$ có dạng</p>
$$x(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}\\frac{\\cos(\\alpha \\pi t / T)}{1 - (2\\alpha t / T)^2}.$$
<p>Hãy giải quyết các yêu cầu sau</p>
<ol>
  <li>Tìm phổ của tín hiệu $x(t)$, ký hiệu là $X(f)$.</li>
  <li>Kiểm tra tiêu chuẩn Nyquist trong miền tần số với các lựa chọn $f_{\\max} < \\frac{1 + \\alpha}{2T}$, $f_{\\max} = \\frac{1 + \\alpha}{2T}$, và $f_{\\max} > \\frac{1 + \\alpha}{2T}$.</li>
</ol>`,
      svg: null
    }
  ],
  examTraps: []
});
