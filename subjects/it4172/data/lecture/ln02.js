window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.lectureNotes = window.STUDY_HUB_IT4172_DATA.lectureNotes || [];

window.STUDY_HUB_IT4172_DATA.lectureNotes.push({
  chapter: 2,
  title: "Phép biến đổi Fourier",
  slide: "Giáo trình · Ch.2",
  pages: "tr. 44–65",
  shortChapter: 2,
  quizChapter: 2,
  summary: "Chương 2 trình bày toàn bộ công cụ phân tích tín hiệu và hệ thống trên miền tần số: chuỗi Fourier và 3 điều kiện Dirichlet cho tín hiệu liên tục tuần hoàn; phép biến đổi Fourier liên tục (CTFT) cho tín hiệu không tuần hoàn; phép biến đổi Fourier thời gian rời rạc (DTFT), mối liên hệ giữa DTFT và biến đổi Z trên đường tròn đơn vị, phổ mật độ năng lượng và các tính chất cơ bản; phép biến đổi Fourier rời rạc (DFT/IDFT) và giải thuật biến đổi Fourier nhanh (FFT phân chia theo thời gian với N = 2, 4, 8 và đảo bit); biểu diễn hệ thống LTI rời rạc trên miền tần số qua đáp ứng tần số H(ω), đáp ứng biên độ/pha, đáp ứng với hàm lượng giác và cách xác định H(e^{jω}) từ phương trình sai phân tuyến tính hệ số hằng. Bao gồm đầy đủ ví dụ và bài tập (tr. 53, 61, 65).",
  sections: [
    {
      heading: "2.1.1. Biểu diễn tín hiệu trên miền tần số (tr. 44–45)",
      bodyHtml: `<p>Vào thế kỷ 17, nhà khoa học Isaac Newton đã làm thí nghiệm chiếu ánh sáng trắng (ánh sáng mặt trời) vào một lăng kính và nhận thấy ở mặt kia của lăng kính xuất hiện các ánh sáng đơn sắc với các màu khác nhau như đỏ, da cam, vàng, xanh, tím. Dải màu được tạo ra được gọi là quang phổ ánh sáng (<i>spectrum</i>). Mỗi ánh sáng đơn sắc khác nhau ở bước sóng ánh sáng khác nhau hay nói cách khác có các tần số khác nhau.</p>
<p><b>Ý tưởng phân tích tín hiệu trên miền tần số</b></p>
<p>Để phân tích tín hiệu trên miền tần số, ý tưởng ở đây là một tín hiệu $x(n)$ sẽ được phân tích thành tổ hợp tuyến tính của các tín hiệu đơn giản:</p>
$$x(n) = a_1 \\cdot x_1(n) + a_2 \\cdot x_2(n) + \\ldots \\tag{2.1}$$
<p>Trong trường hợp này các tín hiệu đơn giản là các hàm lượng giác $\\cos(\\omega n + \\phi)$; hay tổng quát là hàm $e^{j\\omega n}$. Mỗi hàm này được gọi là một thành phần tần số trong tín hiệu. Ý tưởng này đã được nhà khoa học Fourier hiện thực hóa bằng chuỗi Fourier cho tín hiệu tuần hoàn và phép biến đổi Fourier cho tín hiệu không tuần hoàn.</p>
<p>Một số thuật ngữ trong lĩnh vực này bao gồm:</p>
<ul>
  <li><b>Spectrum (phổ):</b> đề cập đến nội dung tần số của tín hiệu.</li>
  <li><b>Phân tích tần số / phân tích phổ:</b> là quá trình thu được phổ của tín hiệu bằng cách sử dụng các công cụ toán học.</li>
  <li><b>Đánh giá phổ:</b> là quá trình xác định phổ của tín hiệu trong thực tế, dựa trên sự đo lường thực sự trên tín hiệu.</li>
  <li><b>Bộ phân tích phổ:</b> là thiết bị phần cứng hoặc chương trình phần mềm sử dụng để xác định phổ tín hiệu.</li>
</ul>`
    },
    {
      heading: "2.1.2. Phân tích phổ của tín hiệu liên tục tuần hoàn (tr. 45–49)",
      bodyHtml: `<p>Đầu tiên chúng ta tìm hiểu phương pháp phân tích phổ của tín hiệu liên tục tuần hoàn.</p>
<p><i>[Hình minh họa (tr. 45): Xung vuông liên tục tuần hoàn chu kỳ $T_p$, biên độ $A$, độ rộng xung $\\tau$ trải từ $-\\tau/2$ đến $\\tau/2$.]</i></p>
<p>Giả sử tín hiệu này tuần hoàn với chu kỳ $T_p$, tần số $F_0 = 1/T_p$ và $\\omega_0 = 2\\pi/T_p$. Khi đó tín hiệu này sẽ bao gồm các thành phần tần số là bội số nguyên lần tần số cơ bản $\\omega_k = k\\omega_0 = k2\\pi/T_p$. Phương trình để tổng hợp tín hiệu $x(t)$ từ các thành phần tần số được gọi là <b>chuỗi Fourier</b>. Các hệ số chuỗi Fourier được tính bằng phương trình phân tích:</p>
<div class="th-def">
  <b>Chuỗi Fourier của tín hiệu liên tục tuần hoàn:</b>
  $$\\begin{aligned} \\text{Phương trình tổng hợp:} \\quad x(t) &= \\sum_{k=-\\infty}^{\\infty} c_k e^{j2\\pi k F_0 t} \\\\ \\text{Phương trình phân tích:} \\quad c_k &= \\frac{1}{T_p} \\int_{T_p} x(t) e^{-j2\\pi k F_0 t}\\,dt \\end{aligned}$$
</div>

<div class="th-thm">
  <b>3 điều kiện của Dirichlet:</b> Để có thể tổng hợp hoàn chỉnh tín hiệu $x(t)$ từ chuỗi Fourier thì tín hiệu $x(t)$ cần thỏa mãn 3 điều kiện của Dirichlet:
  <ul>
    <li><b>Thứ nhất:</b> tín hiệu $x(t)$ phải có tích phân tuyệt đối trong một chu kỳ:
    $$\\frac{1}{T_p} \\int_{T_p} |x(t)|\\,dt &lt; \\infty.$$</li>
    <li><b>Thứ hai:</b> tín hiệu $x(t)$ chứa số lượng hữu hạn các điểm cực đại và các điểm cực tiểu trong một chu kỳ.</li>
    <li><b>Thứ ba:</b> tín hiệu $x(t)$ có hữu hạn điểm không liên tục trong một chu kỳ.</li>
  </ul>
</div>
<p><i>[Hình minh họa (tr. 46): Hai đồ thị mô tả tín hiệu vi phạm điều kiện thứ hai (dao động vô hạn lần quanh điểm $0, 1, 2$) và điều kiện thứ ba (vô hạn bước nhảy $1/2, 1/4, \\ldots$).]</i></p>

<p><b>Tín hiệu thực tuần hoàn</b></p>
<p>Với tín hiệu thực tuần hoàn, $c_k$ và $c_{-k}$ là hai số phức liên hợp:</p>
$$c_k = |c_k| e^{j\\theta_k}, \\qquad c_{-k} = |c_k| e^{-j\\theta_k}$$
<p>do vậy $|c_k| = |c_{-k}|$, góc pha $c_k$ và góc pha $c_{-k}$ đảo dấu. Khi đó $x(t)$ có thể biểu diễn ở hai dạng chuỗi Fourier như sau:</p>
$$\\begin{aligned} x(t) = \\sum_{k=-\\infty}^{\\infty} c_k e^{j2\\pi k F_0 t} &\\implies x(t) = c_0 + 2 \\sum_{k=1}^{\\infty} |c_k| \\cos(2\\pi k F_0 t + \\theta_k) \\\\ \\begin{cases} a_0 = c_0 \\\\ a_k = 2|c_k|\\cos\\theta_k \\\\ b_k = 2|c_k|\\sin\\theta_k \\end{cases} &\\implies x(t) = a_0 + \\sum_{k=1}^{\\infty} \\left(a_k \\cos 2\\pi k F_0 t - b_k \\sin 2\\pi k F_0 t\\right). \\end{aligned}$$

<details class="th-ex" open>
  <summary>Ví dụ (tr. 47–48): Phân tích phổ của tín hiệu xung vuông liên tục tuần hoàn</summary>
  <div class="th-ex-body">
    <p>Phân tích phổ của tín hiệu xung vuông liên tục tuần hoàn chu kỳ $T_p$, độ rộng xung $\\tau$ (biên độ $A$, nằm đối xứng trên $[-\\tau/2, \\tau/2]$). Để xác định phổ tín hiệu, đầu tiên cần xác định các tần số $\\omega_k$ và sau đó xác định biên độ $A_k$ và góc pha $\\phi_k$ ứng với tần số $\\omega_k$.</p>
    <p><b>Hướng dẫn:</b> Do tín hiệu xung vuông liên tục tuần hoàn, phổ tín hiệu bao gồm các thành phần tần số là bội số nguyên lần tần số cơ bản $\\omega_k = k\\omega_0 = k2\\pi/T_p$. Khi đó hệ số $c_k$ được tính như sau:</p>
    $$c_0 = \\frac{A\\tau}{T_p}, \\qquad c_k = \\frac{A\\tau}{T_p} \\frac{\\sin(\\pi k F_0 \\tau)}{\\pi k F_0 \\tau}, \\quad k = \\pm 1, \\pm 2, \\ldots$$
    <p>Nhận thấy $c_k$ là hàm số thực theo biến $k$, vì vậy ta sẽ vẽ trực tiếp hàm $c_k$ theo biến $k$, sau đó sẽ đổi trục $k$ sang trục tần số $\\omega_k$. Hàm $\\frac{\\sin\\phi}{\\phi}$ tại $0$ bằng $1$, có dạng đối xứng và đi qua trục hoành tại các giá trị $\\phi$ là bội số của $\\pi$.</p>
    <p>Như vậy $c_k$ là các mẫu của hàm $\\frac{\\sin\\phi}{\\phi}$ tại các giá trị $\\phi = \\pi k F_0 \\tau$. Tại $k = 0$ thì $\\phi = 0$, tại $k = 1$ thì $\\phi = \\pi\\tau/T_p$. Như vậy tại $\\phi = \\pi$ thì $k = T_p/\\tau$.</p>
  </div>
</details>

<p><b>Nhận xét:</b> Do tín hiệu xung vuông liên tục tuần hoàn chỉ bao gồm các tần số rời rạc nên dạng phổ này được gọi là <b>phổ vạch</b>. Ngoài ra, do tín hiệu $x(t)$ là hàm chẵn nên $c_k$ là các giá trị thực, do vậy phổ pha bằng $0$ (với $c_k &gt; 0$) hoặc bằng $\\pi$ (với $c_k &lt; 0$). Do đó thay vì vẽ phổ biên độ và phổ pha riêng biệt, chỉ cần vẽ $c_k$ trên một đồ thị.</p>
<p><b>Ảnh hưởng của chu kỳ $T_p$ và độ rộng xung $\\tau$:</b></p>
<ul>
  <li><b>Cố định $T_p$ và cho $\\tau$ giảm dần</b> ($\\tau = 0.2T_p, 0.1T_p, 0.05T_p$): công suất tín hiệu trải rộng trên dải tần số, còn khoảng cách giữa hai vạch phổ gần nhau là $F_0 = 1/T_p$ Hz, độc lập với giá trị của độ rộng xung $\\tau$.</li>
  <li><b>Cố định $\\tau$ và thay đổi $T_p$</b> ($T_p = 5\\tau, 10\\tau, 20\\tau$): khoảng cách giữa các vạch phổ giảm khi tăng $T_p$, trong khi đó biên độ của các vạch phổ giảm. Khi $T_p \\to \\infty$, tín hiệu trở thành không tuần hoàn, khoảng cách giữa các vạch phổ dần tới $0$, do đó phổ trở thành hàm liên tục. Như vậy, phổ của tín hiệu không tuần hoàn chính là đường bao các vạch phổ của tín hiệu tuần hoàn tương ứng.</li>
</ul>`
    },
    {
      heading: "2.1.3. Phân tích phổ của tín hiệu liên tục không tuần hoàn (tr. 50–53)",
      bodyHtml: `<p>Phương pháp phân tích phổ của tín hiệu liên tục không tuần hoàn được thực hiện như sau. Đầu tiên tín hiệu này được ghép vào một chu kỳ của tín hiệu tuần hoàn $x_p(t)$. Sau đó sử dụng chuỗi Fourier để tìm phổ của tín hiệu $x_p(t)$. Cuối cùng, xác định phổ của $x(t)$ từ phổ của $x_p(t)$ bằng cách tính giới hạn $T_p \\to \\infty$: $x(t) = \\lim_{T_p \\to \\infty} x_p(t)$.</p>
<p><b>Nhận xét:</b> Phổ của tín hiệu liên tục không tuần hoàn cũng là hàm liên tục với dải tần số vô hạn. Từ đó chúng ta có phép biến đổi Fourier thuận để xác định phổ $X(F)$ và phép biến đổi Fourier ngược để xác định tín hiệu $x(t)$ từ phổ $X(F)$:</p>
<div class="th-def">
  <b>Cặp biến đổi Fourier liên tục (CTFT):</b>
  $$\\begin{aligned} \\text{Phương trình tổng hợp (biến đổi Fourier ngược):} \\quad x(t) &= \\int_{-\\infty}^{\\infty} X(F) e^{j2\\pi F t}\\,dF \\\\ \\text{Phương trình phân tích (biến đổi Fourier thuận):} \\quad X(F) &= \\int_{-\\infty}^{\\infty} x(t) e^{-j2\\pi F t}\\,dt \\end{aligned}$$
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 51–52): Phổ của xung vuông liên tục không tuần hoàn</summary>
  <div class="th-ex-body">
    <p>Xác định phổ của tín hiệu xung vuông liên tục không tuần hoàn có độ rộng $\\tau$ và biên độ $A$:</p>
    $$x(t) = \\begin{cases} A, & |t| \\le \\tau/2 \\\\ 0, & |t| &gt; \\tau/2. \\end{cases}$$
    <p>Sử dụng phương trình phân tích để tính phổ $X(F)$:</p>
    $$X(F) = \\int_{-\\tau/2}^{\\tau/2} A e^{-j2\\pi F t}\\,dt = A\\tau \\frac{\\sin(\\pi F \\tau)}{\\pi F \\tau}.$$
    <p><b>Nhận xét:</b></p>
    <ul>
      <li>Dạng phổ của tín hiệu xung vuông liên tục này cũng có dạng $\\frac{\\sin\\phi}{\\phi}$, chính là đường bao của phổ vạch (các hệ số Fourier) của tín hiệu xung vuông tuần hoàn.</li>
      <li>Phổ $X(F)$ có biên độ tại tần số $F = 0$ là $A\\tau$ và các lần qua điểm không (<i>zero crossings</i>) của $X(F)$ xảy ra tại bội nguyên lần của $1/\\tau$.</li>
    </ul>
  </div>
</details>

<p><b>Ảnh hưởng của độ rộng của xung chữ nhật $\\tau$:</b></p>
<ul>
  <li>Khi độ rộng xung $\\tau$ tăng lên thì dạng biểu diễn trên miền tần số bị nén lại.</li>
  <li>Và ngược lại khi độ rộng xung $\\tau$ giảm đi thì dạng biểu diễn trên tần số sẽ bị giãn ra, năng lượng sẽ chuyển dần về các tần số cao.</li>
</ul>
<div class="th-note">
  <b>Tổng kết (tr. 52–53):</b>
  <ul>
    <li>Tín hiệu có thể được phân tích thành hoặc tổng hợp từ các thành phần tần số sử dụng các công cụ phân tích của Fourier.</li>
    <li>Phổ của tín hiệu liên tục tuần hoàn là dạng phổ rời rạc (phổ vạch), còn tín hiệu liên tục không tuần hoàn có phổ liên tục.</li>
    <li>Phương trình phân tích và tổng hợp Fourier cho tín hiệu liên tục không tuần hoàn có thể suy ra từ tín hiệu liên tục tuần hoàn với chu kỳ $T_p$ khi xét $T_p \\to \\infty$.</li>
  </ul>
</div>

<details class="th-ex">
  <summary>Bài tập 1 (tr. 53): Chuỗi Fourier xung vuông liên tục tuần hoàn</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x_a(t)$ là xung vuông liên tục tuần hoàn.</p>
    <ul>
      <li>Xác định chuỗi Fourier $c_k$ của tín hiệu này biết $T_p = 0.25$ giây, $\\tau = 0.2T_p$.</li>
      <li>Vẽ hàm $c_k$ trong các trường hợp $\\tau = 0.2T_p$, $\\tau = 0.1T_p$, $\\tau = 0.05T_p$, từ đó nhận xét sự thay đổi của hình dạng phổ tín hiệu khi giảm độ rộng xung chữ nhật $\\tau$.</li>
    </ul>
  </div>
</details>
<details class="th-ex">
  <summary>Bài tập 2 (tr. 53): Phổ xung vuông liên tục không tuần hoàn</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x_a(t)$ là xung vuông liên tục với độ rộng $\\tau$.</p>
    <ul>
      <li>Xác định và vẽ phổ của xung chữ nhật với $\\tau = 0.25$ giây.</li>
      <li>Xác định và vẽ phổ của xung chữ nhật với $\\tau = 0.125$ giây. Từ đó nhận xét sự thay đổi của hình dạng phổ tín hiệu khi giảm độ rộng xung chữ nhật $\\tau$.</li>
    </ul>
  </div>
</details>`
    },
    {
      heading: "2.1.4. Phân tích phổ của tín hiệu rời rạc không tuần hoàn — DTFT (tr. 53–56)",
      bodyHtml: `<h4>1. Phép biến đổi Fourier của tín hiệu rời rạc (DTFT)</h4>
<div class="th-def">
  Tín hiệu rời rạc không tuần hoàn có phổ được tính bằng phép biến đổi DTFT:
  $$X(\\omega) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}. \\tag{2.2}$$
  Dạng phổ này có đặc điểm là hàm liên tục tuần hoàn với chu kỳ $2\\pi$. Khi đó tín hiệu $x(n)$ có thể tính từ phổ $X(\\omega)$ bằng phép biến đổi ngược:
  $$x(n) = \\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} X(\\omega) e^{-j\\omega n}\\,d\\omega. \\tag{2.3}$$
</div>
<div class="th-note"><b>Lưu ý đính chính (tr. 53):</b> Công thức (2.3) trong giáo trình gốc in nhầm dấu mũ là $e^{-j\\omega n}$. Công thức biến đổi DTFT ngược (IDTFT) đúng phải mang dấu mũ <b>dương</b>: $x(n) = \\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} X(\\omega) e^{j\\omega n}\\,d\\omega$.</div>
<p>Từ hàm $X(\\omega)$, tính được <b>phổ biên độ</b> là mô đun và <b>phổ pha</b> là góc pha của $X(\\omega)$. Phổ biên độ luôn có giá trị $\\ge 0$, còn phổ pha sẽ có giá trị nằm trong đoạn từ $-\\pi$ đến $\\pi$:</p>
$$\\begin{aligned} |X(\\omega)| &: \\text{ phổ biên độ (magnitude spectrum)} \\\\ \\theta(\\omega) = \\measuredangle X(\\omega) &: \\text{ phổ pha (phase spectrum)} \\\\ X(e^{j\\omega}) &= R(\\omega) \\cdot e^{j\\varphi(\\omega)} \\\\ R(\\omega) &= |X(e^{j\\omega})| \\ge 0 \\\\ -\\pi &\\le \\varphi(\\omega) = \\arg[X(e^{j\\omega})] \\le \\pi. \\end{aligned}$$

<details class="th-ex" open>
  <summary>Ví dụ (tr. 54): Phổ của tín hiệu $x(n) = \\delta(n - 2)$</summary>
  <div class="th-ex-body">
    <p>Xác định phổ tín hiệu, vẽ phổ biên độ và phổ pha của tín hiệu $x(n) = \\delta(n - 2)$:</p>
    $$X(\\omega) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n} \\implies X(\\omega) = e^{-j2\\omega}.$$
    <p>Do đó phổ biên độ là $|X(\\omega)| = 1$ với mọi $\\omega$, và phổ pha là $\\varphi(\\omega) = -2\\omega$ (được cuộn về đoạn $[-\\pi, \\pi]$ nên có dạng răng cưa trên đồ thị tr. 54).</p>
  </div>
</details>

<h4>2. Mối quan hệ giữa phép biến đổi Fourier và phép biến đổi Z</h4>
<p>Phép biến đổi Z biểu diễn bằng công thức:</p>
$$X(z) = \\sum_{n=-\\infty}^{\\infty} x(n) z^{-n}, \\qquad \\text{ROC: } r_2 &lt; |z| &lt; r_1.$$
$$X(z)\\Big|_{z = e^{j\\omega}} \\equiv X(\\omega) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}.$$
<p>Biến đổi Z sẽ trở thành biến đổi Fourier khi $z = e^{j\\omega}$, nghĩa là biên độ của biến $z$ bằng $1$, tức là các điểm $z$ này nằm trên <b>đường tròn có bán kính bằng $1$ (đường tròn đơn vị)</b> trong mặt phẳng $z$. Như vậy biến đổi Fourier là trường hợp riêng của biến đổi Z khi xét các điểm $z$ nằm trên đường tròn đơn vị. <i>[Hình minh họa (tr. 55): Đường tròn đơn vị $z = e^{j\\omega}$ trên mặt phẳng $z$.]</i></p>

<h4>3. Phổ mật độ năng lượng</h4>
<p>Năng lượng của tín hiệu (đẳng thức Parseval):</p>
$$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\frac{1}{2\\pi} \\int_{-\\pi}^{\\pi} |X(\\omega)|^2\\,d\\omega.$$
<div class="th-def">
  <b>Phổ mật độ năng lượng</b> mô tả phân bố năng lượng của tín hiệu theo các thành phần tần số:
  $$S_{xx}(\\omega) = |X(\\omega)|^2. \\tag{2.4}$$
  Khi $x(n)$ thực: $S_{xx}(-\\omega) = S_{xx}(\\omega)$.
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 55–56): Phổ mật độ năng lượng của $x(n) = a^n u(n)$ ($-1 &lt; a &lt; 1$)</summary>
  <div class="th-ex-body">
    <p>Xác định và vẽ phổ mật độ năng lượng của tín hiệu $x(n) = a^n u(n)$, $-1 &lt; a &lt; 1$, với $a = 0.5$ và $a = -0.5$.</p>
    <p><b>Hướng dẫn giải:</b></p>
    $$\\begin{aligned} X(\\omega) &= \\frac{1}{1 - a e^{-j\\omega}} \\\\ S_{xx}(\\omega) &= \\frac{1}{1 - 2a\\cos(\\omega) + a^2}. \\end{aligned}$$
    <p><i>[Hình 2.1: Tín hiệu $0.5^n u(n)$, $(-0.5)^n u(n)$ và phổ mật độ năng lượng.]</i> Ta nhận thấy với hàm mũ $0.5^n u(n)$, tín hiệu biến thiên tương đối chậm, vì vậy năng lượng tập trung chủ yếu ở các thành phần tần số thấp. Còn với hàm mũ $(-0.5)^n u(n)$, tín hiệu biến thiên nhanh, do vậy các thành phần tần số cao lại có năng lượng lớn.</p>
  </div>
</details>

<h4>4. Một số tính chất cơ bản của phép biến đổi Fourier</h4>
<div class="th-thm">
  <ul>
    <li><b>Tính tuyến tính:</b> $a x_1(n) + b x_2(n) \\xrightarrow{\\mathcal{F}} a X_1(e^{j\\omega}) + b X_2(e^{j\\omega})$.</li>
    <li><b>Tính tuần hoàn:</b> $X(e^{j\\omega})$ tuần hoàn chu kỳ $2\\pi$; $X(f)$ tuần hoàn chu kỳ là $1$.</li>
    <li><b>Phép trễ:</b> Nếu $x(n) \\xrightarrow{\\mathcal{F}} X(e^{j\\omega})$ thì:
    $$\\mathcal{F}\\{x(n - n_0)\\} = \\sum_{n=-\\infty}^{\\infty} x(n - n_0) e^{-j\\omega n} = e^{-j\\omega n_0} X(e^{j\\omega}).$$
    <i>Nhận xét:</i> Tín hiệu trễ có phổ biên độ không thay đổi còn phổ pha dịch đi $1$ lượng $-\\omega n_0$ (nguyên văn ghi “dịch đi $1$ lượng $\\omega n_0$”).</li>
    <li><b>Tổng chập:</b> $y(n) = x(n) * h(n) \\xrightarrow{\\mathcal{F}} Y(e^{j\\omega}) = X(e^{j\\omega}) \\cdot H(e^{j\\omega})$.</li>
  </ul>
</div>`
    },
    {
      heading: "2.1.5. Phép biến đổi Fourier rời rạc — DFT (tr. 56–58)",
      bodyHtml: `<p>Với phép biến đổi DTFT: $X(\\omega) = \\sum_{n=-\\infty}^{\\infty} x(n) e^{-j\\omega n}$ xác định với mọi giá trị $\\omega$ liên tục, $X(\\omega)$ tuần hoàn với chu kỳ $2\\pi$.</p>
<p>Trong thực tế thường cần tính phép biến đổi này với tín hiệu $x(n)$ chiều dài hữu hạn: $n = 0, 1, 2, \\ldots, N - 1$, và vì vậy thường tính với $N$ giá trị tần số rời rạc trong khoảng từ $0$ đến $2\\pi$: $\\omega_k = k2\\pi/N$.</p>
<p>Kết quả thu được <b>phép biến đổi Fourier rời rạc (DFT)</b>. Giá trị $X(k)$ tính được chính là giá trị của $X(\\omega)$ tại tần số $\\omega = \\omega_k = k2\\pi/N$.</p>
<div class="th-def">
  <b>Phép biến đổi DFT thuận:</b>
  $$X(k) = \\begin{cases} \\displaystyle\\sum_{n=0}^{N-1} x(n) e^{-j\\frac{2\\pi}{N} nk}, & 0 \\le k \\le N - 1 \\\\ 0, & k \\text{ còn lại} \\end{cases}$$
  <b>Phép biến đổi DFT ngược (IDFT):</b>
  $$x(n) = \\begin{cases} \\displaystyle\\frac{1}{N} \\sum_{k=0}^{N-1} X(k) e^{-j\\frac{2\\pi}{N} nk}, & 0 \\le n \\le N - 1 \\\\ 0, & n \\text{ còn lại} \\end{cases}$$
</div>
<div class="th-note"><b>Lưu ý đính chính (tr. 57):</b> Công thức IDFT trong giáo trình gốc in nhầm dấu mũ là $e^{-j\\frac{2\\pi}{N}nk}$. Công thức IDFT đúng phải mang dấu mũ <b>dương</b>: $x(n) = \\frac{1}{N} \\sum_{k=0}^{N-1} X(k) e^{j\\frac{2\\pi}{N}nk}$.</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 57–58): Phân tích DFT với $N = 4$ của $x(n) = \\mathrm{rect}_3(n)$</summary>
  <div class="th-ex-body">
    <p>Thay vào phương trình phân tích với $x(0) = x(1) = x(2) = 1, x(3) = 0$:</p>
    $$X(k) = 1 + e^{-j\\frac{\\pi}{2}k} + e^{-j\\pi k} \\implies X(k) = [3, -j, 1, j].$$
    <p>Khi so sánh với phổ tín hiệu tính bằng công thức DTFT, nhận thấy các giá trị $X(k)$ tính bằng công thức DFT chính là các mẫu phổ tính bằng DTFT. Do vậy có thể tăng độ chính xác (độ phân giải phổ) bằng cách tăng số điểm tính DFT.</p>
  </div>
</details>`
    },
    {
      heading: "2.1.6. Phép biến đổi Fourier nhanh — FFT (tr. 58–61)",
      bodyHtml: `<p>Một phép biến đổi DFT $N$ điểm nhận vào $N$ mẫu tín hiệu $x(n)$ và tính $N$ mẫu phổ $X(k)$. Để tính trực tiếp DFT cần $N^2$ phép nhân số phức và $N(N - 1)$ phép cộng số phức, do vậy có độ phức tạp rất lớn. Giải thuật FFT phân tích DFT của dãy $N$ số lần lượt thành DFT của các dãy nhỏ hơn, giảm độ phức tạp xuống còn $N\\log_2 N$ (ký hiệu tiệm cận $O(N\\log_2 N)$).</p>
<p>Để có thể áp dụng giải thuật FFT (cơ số 2), cần điều kiện độ dài của tín hiệu phải là lũy thừa của $2$. Với các tín hiệu không thỏa mãn điều kiện này, cần bổ sung các giá trị $0$ vào cuối (<i>zero-padding</i>) để đảm bảo thỏa mãn điều kiện.</p>
<p><b>Phương pháp FFT phân chia theo thời gian (DIT-FFT):</b></p>
<p>Đặt $W_N = e^{-j2\\pi/N}$, khi đó với $0 \\le k \\le N - 1$:</p>
$$\\begin{aligned} X(k) &= \\sum_{n=0}^{N-1} x(n) e^{-j\\frac{2\\pi}{N} kn} = \\sum_{n=0}^{N-1} x(n) W_N^{kn} \\\\ &= \\sum_{n=0,2,4,\\ldots}^{N-1} x(n) W_N^{kn} + \\sum_{n=1,3,5,\\ldots}^{N-1} x(n) W_N^{kn} \\\\ &= \\sum_{r=0}^{(N/2)-1} x(2r) W_N^{2kr} + \\sum_{r=0}^{(N/2)-1} x(2r+1) W_N^{k(2r+1)} \\\\ &= X_0(k) + W_N^k \\cdot X_1(k). \\end{aligned}$$
<div class="th-note"><b>Lưu ý đính chính (tr. 58):</b> Ở dòng công thức thứ hai của trang 58, giáo trình in thiếu dấu trừ ở $W_N = e^{j\\frac{2\\pi}{N}}$. Định nghĩa đúng là $W_N = e^{-j\\frac{2\\pi}{N}}$ (đúng như dòng chữ dẫn ngay phía trên).</div>
<p>Với tổng đầu tiên, đặt $n = 2r$, ta được giá trị thứ $k$ của DFT $N/2$ điểm của các mẫu chẵn. Với tổng thứ hai, đặt $n = 2r + 1$, ta được $W_N^k$ nhân với giá trị thứ $k$ của DFT $N/2$ điểm của các mẫu lẻ. Nếu giá trị $k$ vượt quá $N/2$ thì theo tính chất tuần hoàn ta tìm được $k'$ từ $0$ đến $N/2 - 1$ sao cho $X_i(k') = X_i(k)$.</p>

<details class="th-ex" open>
  <summary>Ví dụ DFT/FFT 2 điểm (tr. 59)</summary>
  <div class="th-ex-body">
    <p>Xét từ kết quả của hai DFT $1$ điểm (đầu ra và đầu vào giống nhau):</p>
    $$\\begin{aligned} X(0) &= X_0(0) + W_2^0 \\cdot X_1(0) = x(0) + x(1) \\\\ X(1) &= X_0(1) + W_2^1 \\cdot X_1(1) = x(0) - x(1). \\end{aligned}$$
  </div>
</details>

<details class="th-ex" open>
  <summary>Ví dụ FFT 4 điểm và thuật toán đảo bit (tr. 59–60)</summary>
  <div class="th-ex-body">
    <p>DFT $4$ điểm được tính từ kết quả của $2$ DFT $2$ điểm: DFT thứ nhất lấy các mẫu chẵn $x(0), x(2)$; DFT thứ hai lấy các mẫu lẻ $x(1), x(3)$. Thứ tự đầu vào $x(0), x(2), x(1), x(3)$ được xác định thông qua thuật toán <b>đảo bit</b>:</p>
    <table class="fc-table">
      <thead><tr><th>Chỉ số gốc</th><th>Nhị phân</th><th>Đảo bit</th><th>Chỉ số mới</th></tr></thead>
      <tbody>
        <tr><td>$0$</td><td><code>00</code></td><td><code>00</code></td><td>$0$</td></tr>
        <tr><td>$1$</td><td><code>01</code></td><td><code>10</code></td><td>$2$</td></tr>
        <tr><td>$2$</td><td><code>10</code></td><td><code>01</code></td><td>$1$</td></tr>
        <tr><td>$3$</td><td><code>11</code></td><td><code>11</code></td><td>$3$</td></tr>
      </tbody>
    </table>
    <p>Đầu ra của hai DFT $2$ điểm:</p>
    $$\\begin{aligned} X_0(0) &= x(0) + x(2) \\\\ X_0(1) &= x(0) - x(2) \\\\ X_1(0) &= x(1) + x(3) \\\\ X_1(1) &= x(1) - x(3) \\end{aligned}$$
    <p>Khi đó các mẫu $X(k)$ của DFT $4$ điểm (với $W_4^0 = 1, W_4^1 = -j, W_4^2 = -1, W_4^3 = j$):</p>
    $$\\begin{aligned} X(0) &= X_0(0) + W_4^0 \\cdot X_1(0) = X_0(0) + X_1(0) \\\\ X(1) &= X_0(1) + W_4^1 \\cdot X_1(1) = X_0(0) - j \\cdot X_1(0) \\\\ X(2) &= X_0(2) + W_4^2 \\cdot X_1(2) = X_0(0) - X_1(0) \\\\ X(3) &= X_0(3) + W_4^3 \\cdot X_1(3) = X_0(0) + j \\cdot X_1(0). \\end{aligned}$$
    <div class="th-note"><b>Lưu ý đính chính (tr. 60):</b> Ở hai dòng $X(1)$ và $X(3)$, giáo trình gốc in nhầm chỉ số ở vế phải cùng là $X_0(0), X_1(0)$. Kết quả đúng phải là:
    $$X(1) = X_0(1) - j \\cdot X_1(1), \\qquad X(3) = X_0(1) + j \\cdot X_1(1).$$</div>
  </div>
</details>

<p><i>[Sơ đồ cánh bướm FFT với $N = 8$ (tr. 61): thứ tự đầu vào đảo bit là $x(0), x(4), x(2), x(6), x(1), x(5), x(3), x(7)$; qua 3 tầng cánh bướm với hệ số $-1$ và $W_8^k$ cho ra $X(0), \\ldots, X(7)$.]</i></p>

<div class="th-note">
  <b>Tổng kết (tr. 61):</b>
  <ul>
    <li>Phép biến đổi Fourier thời gian rời rạc (DTFT) chuyển đổi tín hiệu rời rạc không tuần hoàn có năng lượng hữu hạn sang miền tần số với tần số liên tục.</li>
    <li>Phép biến đổi Fourier rời rạc (DFT) sử dụng để biểu diễn miền tần số với tần số rời rạc.</li>
    <li>Giải thuật Fourier nhanh (FFT) cho phép thực hiện biến đổi Fourier rời rạc một cách nhanh chóng.</li>
  </ul>
</div>

<details class="th-ex">
  <summary>Bài tập (tr. 61): So sánh FFT ($N = 4, 8$) và DTFT của $x(n) = \\mathrm{rect}_3(n)$</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x(n) = \\mathrm{rect}_3(n)$.</p>
    <ul>
      <li>Hãy tính và vẽ phổ rời rạc của tín hiệu này bằng giải thuật FFT với $N = 4$.</li>
      <li>Hãy tính và vẽ phổ rời rạc của tín hiệu này bằng giải thuật FFT với $N = 8$.</li>
      <li>Hãy tính và vẽ phổ của $x(n)$ bằng phép biến đổi DTFT, từ đó so sánh kết quả của câu a và b với kết quả của câu c và đưa ra nhận xét mối quan hệ giữa các phổ này.</li>
    </ul>
  </div>
</details>`
    },
    {
      heading: "2.2. Biểu diễn hệ thống rời rạc trên miền tần số (tr. 61–65)",
      bodyHtml: `<h4>2.2.1. Đáp ứng tần số của hệ thống tuyến tính bất biến rời rạc</h4>
<p>Xét một hệ thống tuyến tính bất biến có đáp ứng xung $h(n)$. Với tác động $x(n)$, hệ thống sẽ cho đáp ứng:</p>
$$y(n) = x(n) * h(n) = \\sum_{k=-\\infty}^{\\infty} h(k) x(n - k).$$
<p>Nếu tác động vào hệ thống tín hiệu $x(n) = A e^{j\\omega_0 n}$ bao gồm một thành phần tần số $\\omega_0$:</p>
$$y(n) = \\sum_{k=-\\infty}^{\\infty} h(k) [A e^{j\\omega_0(n-k)}] = A\\left[\\sum_{k=-\\infty}^{\\infty} h(k) e^{-j\\omega_0 k}\\right] e^{j\\omega_0 n} = A H(\\omega_0) e^{j\\omega_0 n}.$$
<div class="th-def">
  <b>Đáp ứng tần số $H(\\omega)$</b> của hệ thống TTBB rời rạc là biến đổi Fourier của đáp ứng xung $h(n)$:
  $$H(\\omega) = \\sum_{k=-\\infty}^{\\infty} h(k) e^{-j\\omega k}.$$
</div>

<p><b>Các dạng biểu diễn của đáp ứng tần số:</b></p>
<p>Đáp ứng tần số là một hàm phức theo biến $\\omega$, có thể biểu diễn theo phần thực và phần ảo:</p>
$$H(\\omega) = \\sum_{k=-\\infty}^{\\infty} h(k) e^{-j\\omega k} = \\sum_{k=-\\infty}^{\\infty} h(k)\\cos(\\omega k) - j\\sum_{k=-\\infty}^{\\infty} h(k)\\sin(\\omega k) = H_R(\\omega) + j H_I(\\omega) = |H(\\omega)| e^{j\\theta(\\omega)}.$$
<p>Dạng biểu diễn thứ hai qua <b>đáp ứng biên độ</b> và <b>đáp ứng pha</b>:</p>
$$\\begin{aligned} \\text{Đáp ứng biên độ (Magnitude Response):} \\quad |H(\\omega)| &= \\sqrt{H_R^2(\\omega) + H_I^2(\\omega)} \\\\ \\text{Đáp ứng pha (Phase Response):} \\quad \\theta(\\omega) &= \\tan^{-1}\\frac{H_I(\\omega)}{H_R(\\omega)}. \\end{aligned}$$
<p>Với tín hiệu vào $x(n) = A e^{j\\omega_0 n}$ (biên độ $A$, pha ban đầu $0$), đáp ứng là:</p>
$$y(n) = A \\cdot H(\\omega_0) \\cdot e^{j\\omega_0 n} = A \\cdot |H(\\omega_0)| \\cdot e^{j(\\omega_0 n + \\theta(\\omega_0))}.$$
<p>Như vậy đáp ứng biên độ $|H(\\omega)|$ đặc trưng cho sự thay đổi biên độ, trong khi đáp ứng pha $\\theta(\\omega)$ đặc trưng cho sự thay đổi về pha trên các thành phần tần số của tín hiệu vào.</p>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 63): Đáp ứng của hệ $h(n) = (1/2)^n u(n)$ với $x(n) = A e^{-j\\pi n/2}$</summary>
  <div class="th-ex-body">
    <p>Cho hệ thống tuyến tính bất biến truy hồi có đáp ứng xung $h(n) = (1/2)^n u(n)$. Tác động vào hệ thống tín hiệu $x(n) = A e^{-j\\pi n/2}$ (thành phần tần số $-\\pi/2$, góc pha $0$, biên độ $A$). Xác định đáp ứng $y(n)$ dựa vào hàm đáp ứng tần số.</p>
    <p><b>Hướng dẫn giải (nguyên văn):</b></p>
    <p>Đáp ứng tần số $H(\\omega)$ được tính từ đáp ứng xung $h(n)$ bằng phép biến đổi Fourier: $H(\\omega) = \\frac{1}{1 - \\frac{1}{2}e^{-j\\omega}}$.</p>
    <p>Thay $\\omega = -\\pi/2$ vào hàm $H(\\omega)$, giáo trình ghi đáp ứng biên độ bằng $2/\\sqrt{5}$ và đáp ứng pha bằng $-26.6^\\circ$, do vậy $y(n) = \\frac{2}{\\sqrt{5}} A \\cdot e^{j\\frac{\\pi}{2}n - 26.6^\\circ}$.</p>
    <div class="th-note"><b>Lưu ý đính chính (tr. 63):</b> Khi thay $\\omega = -\\pi/2$: $e^{-j(-\\pi/2)} = e^{j\\pi/2} = j$, nên:
    $$H(-\\pi/2) = \\frac{1}{1 - 0.5j} = \\frac{1 + 0.5j}{1.25} = \\frac{2}{\\sqrt{5}} e^{+j\\arctan(0.5)} \\approx \\frac{2}{\\sqrt{5}} e^{+j26.6^\\circ}.$$
    Ngoài ra tần số của $x(n)$ là $-\\pi/2$, nên đáp ứng đúng phải là $y(n) = \\frac{2}{\\sqrt{5}} A \\cdot e^{-j\\frac{\\pi}{2}n + j26.6^\\circ}$ (giáo trình in nhầm dấu cả ở pha lẫn ở số mũ tần số!).</div>
  </div>
</details>

<p><b>Đáp ứng của hệ thống thực với hàm lượng giác</b></p>
<p>Hệ thống thực có đáp ứng xung $h(n)$ là hàm thực, do vậy đáp ứng biên độ $|H(\\omega)|$ là hàm chẵn và đáp ứng pha $\\theta(\\omega)$ là hàm lẻ:</p>
$$|H(\\omega)| = |H(-\\omega)|, \\qquad \\theta(\\omega) = -\\theta(-\\omega).$$
<p>Khi đó:</p>
$$\\begin{aligned} x_1(n) = A e^{j\\omega n} &\\to y_1(n) = A H(\\omega) e^{j\\omega n} = A |H(\\omega)| e^{j(\\omega n + \\theta(\\omega))} \\\\ x_2(n) = A e^{-j\\omega n} &\\to y_2(n) = A H(-\\omega) e^{-j\\omega n} = A |H(\\omega)| e^{j(\\omega n - \\theta(\\omega))} \\;\\text{(đính chính: } e^{-j(\\omega n + \\theta(\\omega))}\\text{)} \\\\ x(n) = \\frac{1}{2}[x_1(n) + x_2(n)] = A\\cos(\\omega n) &\\to y(n) = A |H(\\omega)| \\cos[\\omega n + \\theta(\\omega)] \\\\ x(n) = \\frac{1}{j2}[x_1(n) - x_2(n)] = A\\sin(\\omega n) &\\to y(n) = A |H(\\omega)| \\sin[\\omega n + \\theta(\\omega)]. \\end{aligned}$$
<p>Do hệ thống là tuyến tính, nguyên lý tương tự được mở rộng khi $x(n)$ là tổng các hàm lượng giác:</p>
$$x(n) = \\sum_{i=1}^{L} A_i \\cos(\\omega_i n + \\varphi_i) \\implies y(n) = \\sum_{i=1}^{L} A_i |H(\\omega_i)| \\cos[\\omega_i n + \\varphi_i + \\theta(\\omega_i)].$$

<h4>2.2.2. Xác định đáp ứng tần số từ phương trình sai phân tuyến tính hệ số hằng</h4>
<p>Xét phương trình sai phân tuyến tính hệ số hằng:</p>
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{k=0}^{M} b_k x(n - k).$$
<p>Lấy biến đổi Z hai vế của phương trình sai phân:</p>
$$\\sum_{n=-\\infty}^{\\infty} \\left[\\sum_{k=0}^{N} a_k y(n - k)\\right] z^{-n} = \\sum_{n=-\\infty}^{\\infty} \\left[\\sum_{k=0}^{M} b_k x(n - k)\\right] z^{-n}.$$
<p>Dạng biểu diễn thứ nhất của hàm truyền đạt $H(z)$ và đáp ứng tần số $H(e^{j\\omega})$ (thay $z = e^{j\\omega}$, khi hệ ổn định):</p>
$$H(z) = \\frac{Y(z)}{X(z)} = \\frac{\\sum_{k=0}^{M} b_k z^{-k}}{\\sum_{k=0}^{N} a_k z^{-k}} \\implies H(e^{j\\omega}) = \\frac{\\sum_{k=0}^{M} b_k e^{-j\\omega k}}{\\sum_{k=0}^{N} a_k e^{-j\\omega k}}.$$
<div class="th-note"><b>Lưu ý đính chính (tr. 64):</b> Phần lời giáo trình viết ngược tử số và mẫu số (<i>“đa thức tử số có các hệ số liên quan đến $y(n)$ và đa thức mẫu số có các hệ số liên quan đến $x(n)$”</i>). Như chính công thức ngay bên dưới, <b>tử số</b> chứa các hệ số $b_k$ (liên quan đến $x(n)$) và <b>mẫu số</b> chứa các hệ số $a_k$ (liên quan đến $y(n)$).</div>
<p>Dạng biểu diễn thứ hai qua các điểm cực ($p_k$) và điểm không ($z_r$):</p>
$$H(z) = H_0 \\frac{\\prod_{r=1}^{M} (z - z_r)}{\\prod_{k=1}^{N} (z - p_k)} \\implies H(e^{j\\omega}) = H_0 \\frac{\\prod_{r=1}^{M} (e^{j\\omega} - z_r)}{\\prod_{k=1}^{N} (e^{j\\omega} - p_k)}.$$

<div class="th-note">
  <b>Tổng kết (tr. 64–65):</b>
  <ul>
    <li>Đáp ứng tần số của hệ thống biểu diễn quan hệ trên miền tần số giữa tín hiệu đầu vào và tín hiệu đầu ra, đặc trưng cho sự thay đổi (về mặt biên độ và pha) của các thành phần tần số khi đi qua hệ thống.</li>
    <li>Từ phương trình sai phân biểu diễn hệ thống, đáp ứng tần số có thể được xác định thông qua mối quan hệ với hàm truyền đạt.</li>
  </ul>
</div>`
    },
    {
      heading: "2.2.3. Bài tập Chương 2 (tr. 65)",
      bodyHtml: `<details class="th-ex">
  <summary>Bài tập 1</summary>
  <div class="th-ex-body">
    <p>Một hệ thống LTI mô tả bởi phương trình sai phân sau:</p>
    $$y(n) = a \\cdot y(n - 1) + b \\cdot x(n), \\quad 0 &lt; a &lt; 1.$$
    <p>Xác định đáp ứng biên độ và đáp ứng pha của hệ thống. Chọn tham số $b$ để $|H(\\omega)| = 1$ <i>(lưu ý đính chính: có khả năng tác giả định viết $|H(0)| = 1$, tức độ lợi DC bằng $1 \\implies b = 1 - a$)</i>. Khi đó hãy vẽ phổ biên độ và phổ pha với $a = 0.9$.</p>
    <p>Xác định đầu ra của hệ thống với tín hiệu đầu vào:</p>
    $$x(n) = 5 + 12\\cdot\\sin\\left(\\frac{\\pi}{2}n\\right) - 20\\cdot\\cos\\left(\\pi n + \\frac{\\pi}{4}\\right).$$
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 2</summary>
  <div class="th-ex-body">
    <p>Xác định đáp ứng tần số của các hệ thống nhân quả sau:</p>
    <ul>
      <li>$y(n) = 2\\cdot x(n) + 3\\cdot x(n - 1)$</li>
      <li>$y(n) - 0.5y(n - 1) = x(n)$</li>
    </ul>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 3</summary>
  <div class="th-ex-body">
    <p>Xác định $y(n)$, biết $x(n) = 2 + 2\\cdot\\cos(\\pi n/2) + 2\\cdot\\cos(\\pi n)$:</p>
    <ol type="a">
      <li>$h(n) = \\mathrm{rect}_2(n)$</li>
      <li>$h(n) = \\{1, -1\\}$ (giả thiết mũi tên gốc tọa độ tại $n = 0$: $h(n) = \\delta(n) - \\delta(n-1)$)</li>
    </ol>
    <p>So sánh kết quả của câu a và câu b.</p>
  </div>
</details>`
    }
  ],
  examTraps: [
    "<b>Dấu mũ của IDTFT và IDFT là DƯƠNG</b> ($e^{+j\\omega n}$ và $e^{+j\\frac{2\\pi}{N}nk}$), ngược với biến đổi thuận ($e^{-j\\omega n}$ và $e^{-j\\frac{2\\pi}{N}nk}$). Đừng nhầm theo lỗi in của giáo trình tr. 53 &amp; 57!",
    "<b>Chỉ số trong công thức cánh bướm FFT $N = 4$</b>: $X(1) = X_0(1) - j X_1(1)$ và $X(3) = X_0(1) + j X_1(1)$, KHÔNG dùng $X_0(0), X_1(0)$.",
    "<b>Tử/mẫu của $H(z)$ từ phương trình sai phân</b>: Tử số là hệ số $b_k$ của $x(n - k)$, mẫu số là hệ số $a_k$ của $y(n - k)$. Thay $z = e^{j\\omega}$ chỉ hợp lệ để lấy đáp ứng tần số của hệ ổn định (đường tròn đơn vị nằm trong ROC).",
    "<b>Dấu tần số và pha khi tính $H(\\omega)$ với tần số âm</b>: Với $x(n) = Ae^{-j\\frac{\\pi}{2}n}$, phải thay $\\omega = -\\frac{\\pi}{2}$ vào $H(\\omega)$ và giữ nguyên $e^{-j\\frac{\\pi}{2}n}$ trong đáp ứng ra $y(n)$.",
    "<b>Thành phần DC ($\\omega = 0$) trong $x(n)$</b>: Khi $x(n) = 5 + \\ldots$, đáp ứng với thành phần hằng $5$ là $5 \\cdot H(0)$ (với $H(0) = \\sum h(n)$, có thể âm hoặc dương, chú ý dấu!)."
  ]
});
