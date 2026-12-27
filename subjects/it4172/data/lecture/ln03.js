window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.lectureNotes = window.STUDY_HUB_IT4172_DATA.lectureNotes || [];

window.STUDY_HUB_IT4172_DATA.lectureNotes.push({
  chapter: 3,
  title: "Phép biến đổi Z",
  slide: "Giáo trình · Ch.3",
  pages: "tr. 66–101",
  shortChapter: 3,
  quizChapter: 3,
  summary: "Chương 3 trình bày toàn diện phép biến đổi Z và ứng dụng phân tích, thực hiện hệ thống rời rạc trên miền Z: định nghĩa biến đổi Z hai phía, tiêu chuẩn Cauchy và miền hội tụ (ROC) cho tín hiệu hữu hạn/vô hạn; các tính chất (tuyến tính, trễ, scaling, đảo trục thời gian, vi phân, tổng chập); biến đổi Z ngược (khai triển phân thức hữu tỷ đơn giản cho cực đơn/cực bội, khai triển chuỗi lũy thừa) và bảng các cặp biến đổi Z thông dụng; biểu diễn hệ thống trên miền Z (hàm truyền đạt H(z), mắc nối tiếp/song song/truy hồi, xác định H(z) từ PTSPTT-HSH và điểm cực/điểm không); khảo sát tính nhân quả và ổn định trên miền Z (ROC chứa đường tròn đơn vị, cực trong đường tròn đơn vị, tiêu chuẩn Schur–Cohn, tam giác ổn định hệ IIR bậc 2); biến đổi Z một phía, tính chất trễ và ứng dụng giải phương trình sai phân (đáp ứng trạng thái không ZSR và đáp ứng đầu vào không ZIR). Bao gồm đầy đủ ví dụ và tất cả bài tập trong chương.",
  sections: [
    {
      heading: "3.1.1. Định nghĩa phép biến đổi Z (tr. 66–67)",
      bodyHtml: `<p>Phép biến đổi Z là một công cụ toán học cho phép phân tích và thiết kế hiệu quả các hệ thống số.</p>
<div class="th-def">
  <b>Định nghĩa:</b> Biến đổi Z của tín hiệu $x(n)$ được định nghĩa như sau:
  $$X(Z) = \\sum_{n=-\\infty}^{\\infty} x(n) \\cdot Z^{-n}.$$
  Khai triển cụ thể chuỗi này, ta có:
  $$X(Z) = \\ldots + x(-2)Z^2 + x(-1)Z + x(0) + x(1)Z^{-1} + x(2)Z^{-2} + \\ldots$$
</div>
<p>Như vậy $X(Z)$ là một chuỗi lũy thừa theo biến $Z$ với các hệ số của chuỗi chính là các mẫu của tín hiệu $x(n)$.</p>
<p>Biến đổi Z là một hàm theo biến phức $Z$. Khác với tín hiệu $x(n)$ được xác định với mọi giá trị $n$, biến đổi Z chỉ tồn tại với các giá trị của $Z$ làm cho chuỗi hội tụ và <b>miền hội tụ (region of convergence – ROC)</b> của $X(z)$ là tập các giá trị của $Z$ làm cho $X(z)$ có giá trị hữu hạn. Như vậy khi đi tính biến đổi Z của một tín hiệu $x(n)$ thì chúng ta cũng cần xác định miền hội tụ tương ứng.</p>

<details class="th-ex" open>
  <summary>Ví dụ 1 (tr. 66–67): Tín hiệu hữu hạn $x_1(n) = \\{\\underset{\\uparrow}{1}, 2, 5, 7, 0, 1\\}$</summary>
  <div class="th-ex-body">
    <p>Tín hiệu này bắt đầu xuất hiện từ thời điểm $0$. Do tín hiệu $x_1(n)$ có chiều dài hữu hạn nên khi thay vào công thức của biến đổi Z, ta có tổng hữu hạn:</p>
    $$X_1(Z) = 1 + 2Z^{-1} + 5Z^{-2} + 7Z^{-3} + Z^{-5}.$$
    <p>Miền hội tụ của biến đổi này là <b>toàn bộ mặt phẳng $Z$ ngoại trừ điểm $z = 0$</b>. Như vậy với các tín hiệu có chiều dài hữu hạn, để tính biến đổi Z ta thay trực tiếp tín hiệu vào công thức của phép biến đổi Z.</p>
  </div>
</details>

<details class="th-ex" open>
  <summary>Ví dụ 2 (tr. 67): Tín hiệu hàm mũ $x_2(n) = a^n u(n)$</summary>
  <div class="th-ex-body">
    <p>Đây là tín hiệu có chiều dài vô hạn. Vì tín hiệu có dạng hàm mũ nên khi thay vào công thức biến đổi Z, ta có chuỗi lũy thừa. Áp dụng công thức $1 + A + A^2 + A^3 + \\ldots = \\frac{1}{1 - A}$, $|A| &lt; 1$ thì biến đổi (trong giáo trình minh họa với $a = 1/2$):</p>
    $$X(Z) = \\frac{Z}{Z - 1/2}, \\quad \\text{ROC: } |z| &gt; 1/2.$$
    <p><i>(Tổng quát với $a$ bất kỳ: $X(Z) = \\frac{Z}{Z - a} = \\frac{1}{1 - aZ^{-1}}$, ROC: $|z| &gt; |a|$.)</i></p>
    <p>Nhận xét quan trọng: tuy tín hiệu $x(n)$ có chiều dài vô hạn trên miền thời gian, nhưng lại có biến đổi Z ở dạng biểu diễn hữu hạn trên miền Z.</p>
  </div>
</details>

<div class="th-note">
  <b>Một số nhận xét về phép biến đổi Z (tr. 67):</b>
  <ul>
    <li>Biến đổi Z đơn giản chỉ là một biểu diễn khác của tín hiệu.</li>
    <li>Hệ số của $z^{-n}$ trong phép biến đổi là giá trị của tín hiệu tại thời điểm $n$.</li>
    <li>Giá trị mũ của $Z$ chứa thông tin về thời gian chúng ta cần để xác định các mẫu của tín hiệu.</li>
    <li>Nhờ biến đổi Z, ta có thể biểu diễn tín hiệu có chiều dài vô hạn trên miền thời gian ở dạng hữu hạn trên miền Z. Điều này làm cho phép biến đổi Z trở thành công cụ hiệu quả để khảo sát các hệ thống rời rạc IIR là các hệ thống có đáp ứng xung chiều dài vô hạn.</li>
  </ul>
</div>`
    },
    {
      heading: "3.1.2. Miền hội tụ (ROC) của biến đổi Z (tr. 67–74)",
      bodyHtml: `<h4>a. Định nghĩa miền hội tụ</h4>
<div class="th-def">
  <b>Region of Convergence – ROC:</b> miền giá trị của $z$ để chuỗi lũy thừa trong định nghĩa biến đổi Z hội tụ.
</div>
<p>Vì biến đổi Z có dạng chuỗi lũy thừa nên dùng tiêu chuẩn <b>Cauchy</b> (nguyên văn in “Caushy”) để xác định miền hội tụ. Cụ thể, chuỗi có dạng:</p>
$$\\sum_{n=0}^{\\infty} u_n = u_0 + u_1 + u_2 + \\ldots$$
<p>sẽ hội tụ nếu thỏa mãn điều kiện: $\\lim_{n \\to \\infty} |u_n|^{1/n} &lt; 1$.</p>

<h4>b. Xác định miền hội tụ</h4>
<p>Một cách tổng quát, một tín hiệu bao giờ cũng gồm hai phần: phần tín hiệu phản nhân quả ứng với $n &lt; 0$ và phần tín hiệu nhân quả ứng với $n \\ge 0$. Khi đó biến đổi $X(Z)$ là tổng của $X_1(Z)$ (phần phản nhân quả) và $X_2(Z)$ (phần nhân quả):</p>
$$X(z) = X_1(z) + X_2(z) = \\sum_{n=-\\infty}^{-1} x(n) z^{-n} + \\sum_{n=0}^{\\infty} x(n) z^{-n}.$$
<ul>
  <li><b>Phần nhân quả $X_2(Z)$:</b> hội tụ nếu $|z| &gt; R_{x-}$ với $R_{x-} = \\lim_{n \\to \\infty} |x(n)|^{1/n}$. Trên mặt phẳng phức $Z$, miền hội tụ là các điểm nằm <b>ngoài đường tròn bán kính $R_{x-}$</b> <i>[Hình 3.1]</i>.</li>
  <li><b>Phần phản nhân quả $X_1(Z)$:</b> hội tụ nếu $|z| &lt; R_{x+}$ với $R_{x+} = 1 / \\lim_{n \\to \\infty} |x(-n)|^{1/n}$. Trên mặt phẳng phức, miền hội tụ là các điểm nằm <b>trong đường tròn bán kính $R_{x+}$</b> <i>[Hình 3.2]</i>.</li>
  <li><b>Trường hợp tổng quát:</b> ROC là hình vành khăn giữa hai đường tròn bán kính $R_{x-}$ và $R_{x+}$ <i>[Hình 3.3]</i>:
  $$R_{x-} &lt; |z| &lt; R_{x+}.$$</li>
</ul>

<details class="th-ex" open>
  <summary>Ví dụ so sánh ROC: $a^n u(n)$ và $-a^n u(-n - 1)$ (tr. 69–71)</summary>
  <div class="th-ex-body">
    <p><b>Tín hiệu nhân quả $x(n) = a^n u(n)$:</b> có biến đổi Z là $X(Z) = \\frac{z}{z - a}$ với ROC $|z| &gt; |a|$ ($R_{x-} = |a|, R_{x+} = \\infty$) <i>[Hình 3.4]</i>.</p>
    <p>Với hàm hữu tỷ, nghiệm đa thức tử số là <b>điểm không (zero)</b> và nghiệm đa thức mẫu số là <b>điểm cực (pole)</b>. Ở ví dụ này có $1$ điểm cực tại $Z = a$ và $1$ điểm không tại $Z = 0$. Miền hội tụ <b>không chứa điểm cực</b>, nhưng một số điểm cực nằm trên biên giữa miền hội tụ và miền không hội tụ.</p>
    <p><b>Tín hiệu phản nhân quả $x(n) = -a^n u(-n - 1)$:</b> <i>[Hình 3.5]</i> có cùng biểu thức $X(Z) = \\frac{z}{z - a}$, nhưng ROC là các điểm nằm <b>trong đường tròn bán kính $|a|$</b> ($|z| &lt; |a|$) <i>[Hình 3.6]</i>.</p>
    <p><b>Nhận xét:</b> Chỉ riêng biểu thức biến đổi Z không đủ để xác định tín hiệu trên miền thời gian. Một tín hiệu rời rạc $x(n)$ chỉ được xác định duy nhất bởi cả <b>biểu thức $X(Z)$</b> lẫn <b>miền hội tụ (ROC)</b>.</p>
  </div>
</details>

<div class="th-thm">
  <b>Tổng kết ROC cho tín hiệu chiều dài hữu hạn (Hình 3.7, tr. 71–72):</b>
  <ul>
    <li><b>Nhân quả:</b> toàn bộ mặt phẳng phức trừ điểm $Z = 0$.</li>
    <li><b>Phản nhân quả:</b> toàn bộ mặt phẳng phức trừ điểm $Z = \\infty$.</li>
    <li><b>Không nhân quả (hai phía):</b> toàn bộ mặt phẳng phức trừ hai điểm $Z = 0$ và $Z = \\infty$.</li>
  </ul>
  <b>Tổng kết ROC cho tín hiệu chiều dài vô hạn (Hình 3.8, tr. 72–73):</b>
  <ul>
    <li><b>Nhân quả:</b> ngoài đường tròn bán kính $r_2$ ($|z| &gt; r_2$).</li>
    <li><b>Phản nhân quả:</b> trong đường tròn bán kính $r_1$ ($|z| &lt; r_1$).</li>
    <li><b>Không nhân quả (hai phía):</b> hình vành khăn giữa hai đường tròn ($r_2 &lt; |z| &lt; r_1$).</li>
  </ul>
</div>

<div class="th-note">
  <b>Tổng kết mục 3.1.2 (tr. 73):</b> Biến đổi Z biểu diễn tín hiệu trên miền biến số phức, cho phép đưa tín hiệu chiều dài vô hạn về dạng hữu hạn; cùng với ROC, biểu thức biến đổi Z xác định duy nhất $x(n)$.
</div>

<details class="th-ex">
  <summary>Bài tập 1–4 (tr. 73–74): Tính biến đổi Z và ROC</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1.</b> Tính biến đổi Z và miền hội tụ đối với các tín hiệu sau:</p>
    <ol type="a">
      <li>$x_1(n) = \\{1, 2, \\underset{\\uparrow}{5}, 7, 0, 1\\}$</li>
      <li>$x_2(n) = \\delta(n)$</li>
      <li>$x_3(n) = \\delta(n - k),\\; k &gt; 0$</li>
      <li>$x_4(n) = \\delta(n + k),\\; k &gt; 0$</li>
    </ol>
    <p><b>Bài tập 2.</b> Tính biến đổi Z và tìm miền hội tụ của các tín hiệu sau:</p>
    <ol type="a">
      <li>$x(n) = (\\cos\\omega_0 n)u(n)$</li>
      <li>$x(n) = (\\sin\\omega_0 n)u(n)$</li>
      <li>$x(n) = (3^{n+1} - 1)u(n)$</li>
      <li>$x(n) = 2^{-n}u(n) + 3^{n+1}u(n)$</li>
    </ol>
    <p><b>Bài tập 3.</b> Tính biến đổi Z và ROC của các tín hiệu sau. Sau đó nhận xét về sự thay đổi của ROC:</p>
    <ol type="a">
      <li>$x(n) = 2^n u(n)$</li>
      <li>$y_1(n) = 3^n x(n)$</li>
      <li>$y_2(n) = \\left(\\frac{1}{3}\\right)^n x(n)$</li>
      <li>$y_3(n) = e^{j\\pi n/2} x(n)$</li>
    </ol>
    <p><b>Bài tập 4.</b> Tính biến đổi Z và ROC của các tín hiệu sau:</p>
    <ol type="a">
      <li>$x(n) = a^n (\\cos\\omega_0 n)u(n)$</li>
      <li>$x(n) = a^n (\\sin\\omega_0 n)u(n)$</li>
      <li>Dãy dốc đơn vị $u_r(n)$</li>
    </ol>
  </div>
</details>`
    },
    {
      heading: "3.1.3. Các tính chất của biến đổi Z (tr. 74–77)",
      bodyHtml: `<div class="th-thm">
  <b>1. Tính tuyến tính:</b> Nếu $x_1(n) \\xleftrightarrow{\\mathcal{Z}} X_1(z)$ và $x_2(n) \\xleftrightarrow{\\mathcal{Z}} X_2(z)$ thì:
  $$x(n) = a x_1(n) + b x_2(n) \\xrightarrow{\\mathcal{Z}} X(z) = a X_1(z) + b X_2(z).$$
  Miền hội tụ của $X(z)$ là (chứa) giao của hai miền hội tụ của $X_1(Z)$ và $X_2(Z)$:
  $$R_{x-} = \\max[R_{x_1-}, R_{x_2-}], \\qquad R_{x+} = \\min[R_{x_1+}, R_{x_2+}].$$
  <i>Ví dụ:</i> tìm biến đổi Z và miền hội tụ của $x(n) = [3(2^n) + 4(3^n)]u(n)$.
</div>

<div class="th-thm">
  <b>2. Biến đổi Z của tín hiệu trễ:</b>
  $$x(n) \\xrightarrow{\\mathcal{Z}} X(z) \\implies x(n - n_0) \\xrightarrow{\\mathcal{Z}} z^{-n_0} X(z).$$
  <i>Ví dụ:</i> tính biến đổi Z của dãy xung chữ nhật $x(n) = \\mathrm{rect}_N(n)$ dựa vào biến đổi Z của tín hiệu $u(n)$ và $u(n - N)$.
</div>

<div class="th-thm">
  <b>3. Scaling trên miền Z:</b>
  $$\\begin{aligned} x(n) &\\xleftrightarrow{\\mathcal{Z}} X(z), & \\text{ROC: } & r_1 &lt; |z| &lt; r_2 \\\\ a^n x(n) &\\xleftrightarrow{\\mathcal{Z}} X(a^{-1} z), & \\text{ROC: } & |a|r_1 &lt; |z| &lt; |a|r_2 \\end{aligned}$$
  Với $a = r_0 e^{j\\omega_0},\\; z = r e^{j\\omega} \\implies w = a^{-1} z = \\left(\\frac{r}{r_0}\\right) e^{j(\\omega - \\omega_0)}$.<br/>
  <b>Ý nghĩa của tính chất scaling:</b>
  <ul>
    <li>Thu hẹp ROC (nếu $r_0 &gt; 1$) trên mặt phẳng phức (<i>ghi chú đính chính:</i> $|a|r_i = r_0 r_i$ thực tế <b>mở rộng</b> đường tròn bán kính khi $r_0 &gt; 1$ và <b>thu hẹp</b> khi $r_0 &lt; 1$!).</li>
    <li>Mở rộng ROC (nếu $r_0 &lt; 1$) trên mặt phẳng phức.</li>
    <li>Kết hợp với phép quay (nếu $\\omega_0 \\ne 2k\\pi$) trên mặt phẳng phức.</li>
  </ul>
</div>
<div class="th-note"><b>Lưu ý đính chính (tr. 75):</b> Trong giáo trình, hai dòng đầu về ý nghĩa scaling bị đảo từ “thu hẹp” và “mở rộng”: do ROC mới là $r_0 r_1 &lt; |z| &lt; r_0 r_2$ nên khi $r_0 &gt; 1$ các bán kính <b>tăng lên (giãn/mở rộng)</b>, còn khi $r_0 &lt; 1$ các bán kính <b>giảm đi (co/thu hẹp)</b>. Đồng thời giáo trình dùng chữ $\\omega$ cho biến phức $a^{-1}z$, dễ nhầm với tần số góc $\\omega$.</div>

<div class="th-thm">
  <b>4. Đảo trục thời gian:</b>
  $$\\begin{aligned} x(n) &\\xleftrightarrow{\\mathcal{Z}} X(z), & \\text{ROC: } & r_1 &lt; |z| &lt; r_2 \\\\ x(-n) &\\xleftrightarrow{\\mathcal{Z}} X\\left(\\frac{1}{z}\\right), & \\text{ROC: } & \\frac{1}{r_2} &lt; |z| &lt; \\frac{1}{r_1}. \\end{aligned}$$
  <i>Ví dụ:</i> Tìm biến đổi Z của tín hiệu $x(n) = u(-n)$.
</div>

<div class="th-thm">
  <b>5. Vi phân của biến đổi Z:</b>
  $$-z \\frac{\\partial X(z)}{\\partial z} = \\sum_{n=-\\infty}^{\\infty} [n x(n)] z^{-n} = \\mathcal{Z}\\{n x(n)\\}.$$
  <i>Ví dụ:</i> Tìm biến đổi Z của tín hiệu $x(n) = n \\alpha^n u(n)$.
</div>

<div class="th-thm">
  <b>6. Biến đổi Z của tổng chập:</b>
  $$y(n) = x(n) * h(n) \\to Y(Z) = X(Z) \\cdot H(Z).$$
  <b>Các bước tính tổng chập bằng biến đổi Z:</b>
  <ul>
    <li>Bước 1: Tính biến đổi Z của từng tín hiệu.</li>
    <li>Bước 2: Nhân hai biến đổi Z.</li>
    <li>Bước 3: Tìm biến đổi Z ngược.</li>
  </ul>
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 76): Tính tổng chập $x(n) = x_1(n) * x_2(n)$ bằng biến đổi Z</summary>
  <div class="th-ex-body">
    <p>Cho $x_1(n) = \\{\\underset{\\uparrow}{1}, -2, 1\\}$ và:</p>
    $$x_2(n) = \\begin{cases} 1, & 0 \\le n \\le 5 \\\\ 0, & \\text{elsewhere.} \\end{cases}$$
    <p><b>Gợi ý:</b> Lấy biến đổi Z của hai tín hiệu hữu hạn (mỗi biến đổi là đa thức theo $z^{-1}$). Nhân $X(z) = X_1(Z) \\cdot X_2(Z)$, đối chiếu hệ số theo $Z^{-n}$ ta thu được $x(n)$.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1–3 (tr. 77): Thực hành tính chất biến đổi Z</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1:</b> Tính biến đổi Z và miền hội tụ đối với các tín hiệu sau:</p>
    <ol type="a">
      <li>$x_1(n) = (\\cos\\omega_0 n)u(n)$</li>
      <li>$x_2(n) = (\\sin\\omega_0 n)u(n)$</li>
      <li>$x_3(n) = (3^{n+1} - 1)u(n)$</li>
      <li>$x_4(n) = 2^{-n}u(n) + 3^{n+1}u(n)$</li>
    </ol>
    <p><b>Bài tập 2:</b> Tính biến đổi Z và ROC của các tín hiệu sau. Sau đó nhận xét về sự thay đổi của ROC:</p>
    <ol type="a">
      <li>$x(n) = 2^n u(n)$</li>
      <li>$y_1(n) = 3^n x(n)$</li>
      <li>$y_2(n) = \\left(\\frac{1}{3}\\right)^n x(n)$</li>
      <li>$y_3(n) = e^{j\\pi n/2} x(n)$</li>
    </ol>
    <p><b>Bài tập 3:</b> Tính biến đổi Z và ROC của các tín hiệu sau:</p>
    <ol type="a">
      <li>$x(n) = a^n (\\cos\\omega_0 n)u(n)$</li>
      <li>$x(n) = a^n (\\sin\\omega_0 n)u(n)$</li>
      <li>Dãy dốc đơn vị $u_r(n)$</li>
    </ol>
  </div>
</details>`
    },
    {
      heading: "3.2. Phép biến đổi Z ngược & Bảng thông dụng (tr. 77–81)",
      bodyHtml: `<p>Phép biến đổi Z ngược là khi biết $X(Z)$ và miền hội tụ (ROC), cần xác định tín hiệu $x(n)$.</p>

<h4>3.2.1. Khai triển thành các phân thức hữu tỷ đơn giản</h4>
<p>Biến đổi Z được biểu diễn ở dạng thương của hai đa thức $P(Z)$ và $Q(Z)$ (bậc $M$ và $N$). Nếu $M \\ge N$, thực hiện phép chia $P(Z)$ cho $Q(Z)$, thu được thương số $S(z)$ (bậc $M - N$; nếu $M &lt; N \\to S(z) = 0$) và số dư $P_0(Z)$ (bậc nhỏ hơn bậc $Q(Z)$):</p>
$$X(z) = \\frac{P(z)}{Q(z)} = S(z) + \\frac{P_0(z)}{Q(z)}.$$
<p>Tiếp theo, phân tích $P_0(z)/Q(z)$ thành tổ hợp tuyến tính các phân thức đơn giản với $z_i$ là các nghiệm của $Q(Z)$:</p>
<div class="th-thm">
  <b>Trường hợp điểm cực đơn:</b>
  $$\\frac{P_0(z)}{Q(z)} = \\sum_{i=1}^{N} \\frac{A_i}{z - z_i}, \\qquad A_i = (z - z_i) \\frac{P_0(z)}{Q(z)}\\bigg|_{z=z_i}.$$
  <i>(Ghi chú đính chính: giáo trình tr. 78 in nhầm mẫu số $Q_0(z)$ ở công thức $A_i$, đúng là $Q(z)$.)</i><br/><br/>
  <b>Trường hợp điểm cực $z_n$ có bậc $q$:</b>
  $$\\frac{P_0(z)}{Q(z)} = \\sum_{i=1, i \\ne n}^{N} \\frac{A_i}{z - z_i} + \\sum_{j=1}^{q} \\frac{B_j}{(z - z_n)^j}, \\qquad B_j = \\frac{1}{(q - j)!} \\frac{d^{q-j}}{dz^{q-j}}\\left[(z - z_n)^q \\frac{P_0(z)}{Q(z)}\\right]\\bigg|_{z=z_n}.$$
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 79): Tìm $x(n)$ của $X(Z)$ với $|Z| &gt; 2$</summary>
  <div class="th-ex-body">
    $$X(Z) = \\frac{1}{1 - 3z^{-1} + 2z^{-2}} = \\frac{z^2}{z^2 - 3z + 2}.$$
    <p><i>Lưu ý khi làm bài:</i> Khai triển $\\frac{X(z)}{z} = \\frac{z}{(z-1)(z-2)} = \\frac{-1}{z-1} + \\frac{2}{z-2} \\implies X(z) = \\frac{-z}{z-1} + \\frac{2z}{z-2}$. Với ROC $|z| &gt; 2$ (ngoài cả hai cực), suy ra $x(n) = (2 \\cdot 2^n - 1^n)u(n) = (2^{n+1} - 1)u(n)$.</p>
  </div>
</details>

<h4>3.2.2. Khai triển theo chuỗi lũy thừa</h4>
<p>$X(Z)$ có dạng tỷ số của hai đa thức theo $z^{-1}$. Tiến hành phép chia đa thức để có từng mẫu của $x(n)$.</p>
<details class="th-ex" open>
  <summary>Ví dụ (tr. 79): Chia đa thức $X(z) = \\frac{z^{-1}}{1 - 1.414z^{-1} + z^{-2}}$</summary>
  <div class="th-ex-body">
    <p>Thực hiện phép chia dài theo lũy thừa tăng dần của $z^{-1}$ (tương ứng dãy nhân quả):</p>
    $$X(z) = z^{-1} + 1.414z^{-2} + z^{-3} - z^{-5} - 1.414z^{-6} + \\ldots$$
    <p>Đối chiếu $X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)z^{-n}$ suy ra: $x(0) = 0,\\; x(1) = 1,\\; x(2) = 1.414,\\; x(3) = 1,\\; x(4) = 0,\\; x(5) = -1, \\ldots$ và $x(n) = 0$ với $n &lt; 0$.</p>
  </div>
</details>

<h4>Bảng một số biến đổi Z thông dụng (tr. 80)</h4>
<table class="fc-table">
  <thead><tr><th>Tín hiệu</th><th>Biến đổi $z$</th><th>Miền hội tụ (ROC)</th></tr></thead>
  <tbody>
    <tr><td>$\\delta(n)$</td><td>$1$</td><td>Toàn mf $z$</td></tr>
    <tr><td>$u(n)$</td><td>$\\dfrac{1}{1 - z^{-1}}$</td><td>$|z| &gt; 1$</td></tr>
    <tr><td>$-u(-n - 1)$</td><td>$\\dfrac{1}{1 - z^{-1}}$</td><td>$|z| &lt; 1$</td></tr>
    <tr><td>$\\delta(n - m)$</td><td>$z^{-m}$</td><td>Toàn mf $z$ trừ $0$ nếu $m &gt; 0$, trừ $\\infty$ nếu $m &lt; 0$</td></tr>
    <tr><td>$a^n u(n)$</td><td>$\\dfrac{1}{1 - az^{-1}}$</td><td>$|z| &gt; |a|$</td></tr>
    <tr><td>$-a^n u(-n - 1)$</td><td>$\\dfrac{1}{1 - az^{-1}}$</td><td>$|z| &lt; |a|$</td></tr>
    <tr><td>$n a^n u(n)$</td><td>$\\dfrac{az^{-1}}{(1 - az^{-1})^2}$</td><td>$|z| &gt; |a|$</td></tr>
    <tr><td>$-n a^n u(-n - 1)$</td><td>$\\dfrac{az^{-1}}{(1 - az^{-1})^2}$</td><td>$|z| &lt; |a|$</td></tr>
    <tr><td>$\\cos(\\Omega n) u(n)$</td><td>$\\dfrac{1 - (\\cos\\Omega)z^{-1}}{1 - 2(\\cos\\Omega)z^{-1} + z^{-2}}$</td><td>$|z| &gt; 1$</td></tr>
    <tr><td>$\\sin(\\Omega n) u(n)$</td><td>$\\dfrac{(\\sin\\Omega)z^{-1}}{1 - 2(\\cos\\Omega)z^{-1} + z^{-2}}$ <i>(đã đính chính)</i></td><td>$|z| &gt; 1$</td></tr>
  </tbody>
</table>
<div class="th-note"><b>Lưu ý đính chính (tr. 80):</b> Hàng cuối bảng trong giáo trình gốc in nhầm cả tử số lẫn mẫu số của $\\sin(\\Omega n)u(n)$ thành $\\dfrac{1 - (\\sin\\Omega)z^{-1}}{1 - 2(\\sin\\Omega)z^{-1} + z^{-2}}$. Công thức biến đổi Z đúng của $\\sin(\\Omega n)u(n)$ là $\\dfrac{(\\sin\\Omega)z^{-1}}{1 - 2(\\cos\\Omega)z^{-1} + z^{-2}}$ với ROC $|z| &gt; 1$.</div>

<h4>3.2.3. Bài tập</h4>
<details class="th-ex">
  <summary>Bài tập 1–3 (tr. 81): Biến đổi Z ngược &amp; tổng chập</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1:</b> Tính biến đổi Z ngược:</p>
    <ol type="a">
      <li>$X(z) = \\frac{Z^2 + 4Z}{Z^2 - 3Z + 2},\\; |z| &gt; 2$</li>
      <li>$X(z) = \\frac{Z + 5}{Z^2 - 3Z + 2},\\; |z| &gt; 2$</li>
    </ol>
    <p><b>Bài tập 2:</b> Tính biến đổi Z ngược:</p>
    <ol type="a">
      <li>$X(z) = \\frac{1}{z - a},\\; |z| &gt; a$</li>
      <li>$X(z) = \\frac{1}{(z - a)^2},\\; |z| &gt; a$</li>
      <li>$X(z) = \\frac{1}{(z - a)^M},\\; |z| &gt; a$</li>
    </ol>
    <p><b>Bài tập 3:</b> Tính tổng chập của hai tín hiệu sau: $x_1(n) = 2^n u(n)$ và $x_2(n) = 3^n u(n)$.</p>
  </div>
</details>`
    },
    {
      heading: "3.3.1. Hàm truyền đạt của hệ thống (tr. 81–86)",
      bodyHtml: `<p>Mục tiêu mục 3.3: phương pháp thực hiện hệ thống trên miền Z; xác định hàm truyền đạt của các hệ thống tạo thành từ các hệ thống thành phần qua mắc nối tiếp, mắc song song và mắc truy hồi.</p>
<p>Một hệ thống rời rạc có đáp ứng xung $h(n)$, khi tác động $x(n)$ ta thu được $y(n)$:</p>
$$y(n) = x(n) * h(n) \\to Y(z) = X(Z) \\cdot H(Z) \\tag{3.1}$$
<div class="th-def">
  <b>Hàm truyền đạt của hệ thống</b> (chính là biến đổi Z của đáp ứng xung $h(n)$):
  $$H(Z) = \\frac{Y(Z)}{X(Z)}. \\tag{3.2}$$
</div>

<ul>
  <li><b>Mắc nối tiếp hai hệ thống:</b> $h(n) = h_1(n) * h_2(n) \\implies H(z) = H_1(z) \\cdot H_2(z)$. Phép nhân đơn giản hơn phép tổng chập nên dễ phân tách hệ thống thành các khối nối tiếp.</li>
  <li><b>Mắc song song hai hệ thống:</b> $h(n) = h_1(n) + h_2(n) \\implies H(z) = H_1(z) + H_2(z)$.</li>
  <li><b>Mắc truy hồi hai hệ thống</b> (nhánh thuận $H_1(z)$, nhánh hồi tiếp dương $H_2(z)$): đặt tín hiệu ra của khối cộng là $Y_1(z) = X(z) + H_2(z)Y(z)$, suy ra:
  $$H(z) = \\frac{Y(z)}{X(z)} = \\frac{H_1(z)}{1 - H_1(z) \\cdot H_2(z)}.$$
  <i>(Lưu ý đính chính: giáo trình tr. 83–84 in nhầm $H_2(x)$ ở mẫu số, đúng là $H_2(z)$.)</i></li>
</ul>

<p><b>Xác định $H(Z)$ từ phương trình sai phân tuyến tính hệ số hằng (tr. 84–85):</b></p>
<p>Lấy biến đổi Z cả hai vế của PTSPTT-HSH:</p>
$$\\begin{aligned} \\sum_{k=0}^{N} a_k y(n - k) &= \\sum_{k=0}^{M} b_k x(n - k) \\\\ \\sum_{n=-\\infty}^{\\infty} \\left[\\sum_{k=0}^{N} a_k y(n - k)\\right] z^{-n} &= \\sum_{n=-\\infty}^{\\infty} \\left[\\sum_{k=0}^{M} b_k x(n - k)\\right] z^{-n} \\\\ \\sum_{k=0}^{N} a_k z^{-k} Y(z) &= \\sum_{k=0}^{M} b_k z^{-k} X(z) \\\\ H(z) = \\frac{Y(z)}{X(z)} &= \\frac{\\sum_{k=0}^{M} b_k z^{-k}}{\\sum_{k=0}^{N} a_k z^{-k}}. \\end{aligned}$$
<p>Biểu diễn $H(Z)$ qua các điểm không $z_r$ và các điểm cực $p_k$:</p>
$$H(Z) = H_0 \\frac{\\prod_{r=1}^{M} (z - z_r)}{\\prod_{k=1}^{N} (z - p_k)}.$$
<div class="th-note"><b>Lưu ý đính chính (tr. 85):</b> Giáo trình in nhầm mẫu số là $\\prod_{k=1}^{N}(z - z_k)$ (lặp chữ $z_k$ của điểm không). Đúng phải là $p_k$ (các điểm cực).</div>

<details class="th-ex">
  <summary>Bài tập 1–3 sơ đồ khối (tr. 83–84, lặp lại ở tr. 100–101)</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1:</b> Xác định hàm truyền đạt $H(Z)$ của hệ thống FIR bậc 2 (mô tả sơ đồ khối): $X(z)$ nhân $a$ đi thẳng vào bộ cộng đầu ra; $X(z)$ qua $1$ khối $D$ nhân $b$ vào bộ cộng; qua $2$ khối $D$ nhân $c$ vào bộ cộng $\\implies H(z) = a + bz^{-1} + cz^{-2}$.</p>
    <p><b>Bài tập 2:</b> Xác định hàm truyền đạt $H(Z)$ của hệ thống IIR dạng trực tiếp I bậc 1 (mô tả sơ đồ khối): nhánh trái $W(z) = b_0 X(z) + b_1 X(z)z^{-1}$; nhánh phải $Y(z) = W(z) - a_1 Y(z)z^{-1} \\implies H(z) = \\frac{b_0 + b_1 z^{-1}}{1 + a_1 z^{-1}}$.</p>
    <p><b>Bài tập 3:</b> Xác định hàm truyền đạt $H(Z)$ và đáp ứng xung $h(n)$ của hệ thống <i>(mô tả sơ đồ khối)</i>: $X(z)$ qua bộ cộng tạo $x_1(z)$ đi thẳng vào bộ cộng đầu ra $Y(z)$, đồng thời $x_1(z)$ qua khối $z^{-1}$ chia làm 2 nhánh: một nhánh đi thẳng vào bộ cộng đầu ra $Y(z)$ và một nhánh nhân hệ số $\\alpha$ phản hồi về bộ cộng đầu vào $\\implies X_1(z) = \\frac{X(z)}{1 - \\alpha z^{-1}},\\; Y(z) = (1 + z^{-1})X_1(z) \\implies H(z) = \\frac{1 + z^{-1}}{1 - \\alpha z^{-1}}$.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1–2 từ PTSP / đáp ứng xung (tr. 85–86)</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1.</b> Một hệ thống tuyến tính bất biến nhân quả có hàm đáp ứng xung như sau:</p>
    $$x(n) = 2 \\cdot 3^n u(n) + 4 \\cdot 5^n u(n) \\tag{3.3}$$
    <p><i>(Ghi chú đính chính: giáo trình in nhầm tên hàm là $x(n)$ thay vì $h(n)$.)</i></p>
    <ul>
      <li>Hãy xác định phương trình sai phân của hệ.</li>
      <li>Hãy vẽ dạng trực tiếp I và II thực hiện hệ.</li>
    </ul>
    <p><b>Bài tập 2.</b> Hệ thống tuyến tính bất biến nhân quả có phương trình sai phân: $y(n) - 3y(n - 1) + 2y(n - 2) = x(n - 1)$.</p>
    <ul>
      <li>Xác định hàm truyền đạt, điểm không, điểm cực.</li>
      <li>Xác định đáp ứng xung $h(n)$ của hệ thống.</li>
    </ul>
  </div>
</details>`
    },
    {
      heading: "3.3.2. Khảo sát tính nhân quả và ổn định trên miền Z (tr. 86–94)",
      bodyHtml: `<h4>1. Đặc điểm của hàm truyền $H(Z)$</h4>
<p>Hàm $H(z)$ là biến đổi Z của đáp ứng xung $h(n)$, vì vậy ROC nằm giữa hai vòng tròn bán kính $R_{h-}$ và $R_{h+}$:</p>
$$h(n) \\xrightarrow{\\text{ZT}} H(Z) = \\sum_{n=-\\infty}^{\\infty} h(n) z^{-n} \\quad \\text{với } R_{h-} &lt; |z| &lt; R_{h+},$$
<p>trong đó $R_{h-} = \\lim_{n \\to \\infty} |h(n)|^{1/n}$ (phần nhân quả) và $R_{h+} = \\frac{1}{\\lim_{n \\to \\infty} |h(-n)|^{1/n}}$ (phần phản nhân quả).</p>

<h4>2. Tính nhân quả</h4>
<div class="th-thm">
  Với hệ thống nhân quả thì $h(n) = 0,\\; \\forall n &lt; 0$, khi đó $R_{h+} = +\\infty$. Do đó:<br/>
  <b>Hệ là nhân quả $\\Leftrightarrow$ miền hội tụ (ROC) của $H(Z)$ nằm ngoài vòng tròn $R_{h-}$.</b>
</div>

<h4>3. Tính ổn định</h4>
<p>Để hệ ổn định thì đáp ứng xung phải khả tổng tuyệt đối:</p>
$$S = \\sum_{n=-\\infty}^{\\infty} |h(n)| &lt; \\infty. \\tag{3.4}$$
<p>Lấy mô đun $H(Z)$:</p>
$$|H(z)| = \\left|\\sum_{n=-\\infty}^{\\infty} h(n) z^{-n}\\right| \\le \\sum_{n=-\\infty}^{\\infty} |h(n) z^{-n}| = \\sum_{n=-\\infty}^{\\infty} |h(n)|\\,|z|^{-n}.$$
<div class="th-thm">
  Với $|z| = 1$ thì $|H(z)| \\le \\sum_{n=-\\infty}^{\\infty} |h(n)| &lt; \\infty$. Do đó:<br/>
  <b>Hệ là ổn định $\\Leftrightarrow$ đường tròn đơn vị ($|z| = 1$) nằm trong miền hội tụ của $H(Z)$.</b>
</div>

<h4>4. Hệ thống nhân quả, ổn định</h4>
<div class="th-thm">
  Hệ nhân quả ổn định đòi hỏi $R_{h-} &lt; 1$ và $R_{h+} = +\\infty$. Do đó:<br/>
  <b>Hệ thống nhân quả và ổn định $\\Leftrightarrow$ tất cả các điểm cực của $H(Z)$ nằm hoàn toàn bên trong đường tròn đơn vị ($|p_k| &lt; 1$).</b>
</div>

<h4>5. Khảo sát tính ổn định của hệ LTI nhân quả bởi các điểm cực</h4>
<p>Cho hệ nhân quả biểu diễn bởi PTSP:</p>
$$y(n) + a_1 y(n - 1) + \\ldots + a_N y(n - N) = x(n). \\tag{3.5}$$
<ul>
  <li><b>Bước 1:</b> Tìm hàm truyền đạt:
  $$H(Z) = \\frac{1}{1 + a_1 Z^{-1} + \\ldots + a_N Z^{-N}} = \\frac{Z^N}{Z^N + a_1 Z^{N-1} + \\ldots + a_N}. \\tag{3.6}$$</li>
  <li><b>Bước 2:</b> Tìm các điểm cực $Z_{p_k}$ bằng cách giải phương trình:
  $$Z^N + a_1 Z^{N-1} + \\ldots + a_N = 0. \\tag{3.7}$$</li>
  <li><b>Bước 3:</b> Nếu tất cả các điểm cực đều nằm <b>trong</b> đường tròn đơn vị ($|Z_{p_k}| &lt; 1$) thì hệ ổn định. Nếu có ít nhất một điểm cực nằm <b>trên hoặc ngoài</b> đường tròn đơn vị thì hệ không ổn định.</li>
</ul>
<p><i>Nhược điểm:</i> Với hệ bậc lớn, việc giải nghiệm trực tiếp phức tạp và dễ sai số $\\implies$ dùng tiêu chuẩn Jury, Schur–Cohn.</p>

<h4>6. Tiêu chuẩn ổn định Schur–Cohn</h4>
<p>Xét đa thức mẫu số $A(z) = 1 + a_1 z^{-1} + a_2 z^{-2} + \\ldots + a_N z^{-N}$. Đặt:</p>
$$A_m(z) = \\sum_{k=0}^{m} a_m(k) z^{-k} \\quad \\text{với } a_m(0) = 1,$$
$$B_m(z) = z^{-m} A_m(z^{-1}) = \\sum_{k=0}^{m} a_m(m - k) z^{-k}.$$
<div class="th-thm">
  <b>Các bước tiêu chuẩn Schur–Cohn:</b>
  <ul>
    <li><b>Bước 1 (khởi tạo):</b> $A_N(z) = A(z)$, $a_N(k) = a_k\\;(k=1,\\ldots,N)$, $K_N = a_N(N)$.</li>
    <li><b>Bước 2 (lặp $m = N, N-1, \\ldots, 2$):</b>
    $$\\begin{aligned} K_m &= a_m(m), \\qquad a_{m-1}(0) = 1 \\\\ b_m(k) &= a_m(m - k), \\quad k = 0, 1, \\ldots, m \\\\ a_{m-1}(k) &= \\frac{a_m(k) - K_m b_m(k)}{1 - K_m^2}, \\quad k = 1, 2, \\ldots, m - 1. \\end{aligned}$$</li>
    <li><b>Bước 3 (kết luận):</b> Đa thức $A(z)$ có tất cả các điểm cực nằm trong đường tròn đơn vị khi và chỉ khi:
    $$|K_m| &lt; 1, \\quad \\forall m = 1, 2, \\ldots, N.$$</li>
  </ul>
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 91): Áp dụng Schur–Cohn cho $H(z) = \\frac{1}{1 - \\frac{7}{4}z^{-1} - \\frac{1}{2}z^{-2}}$</summary>
  <div class="th-ex-body">
    <ul>
      <li><b>Bước 1:</b> $A_2(z) = 1 - \\frac{7}{4}z^{-1} - \\frac{1}{2}z^{-2} \\implies K_2 = -1/2$.</li>
      <li><b>Bước 2:</b> $B_2(z) = -\\frac{1}{2} - \\frac{7}{4}z^{-1} + z^{-2}$. Tính $a_1(1) = \\frac{-7/4 - (-1/2)(-7/4)}{1 - (-1/2)^2} = \\frac{-21/8}{3/4} = -\\frac{7}{2} \\implies K_1 = -7/2$.</li>
      <li><b>Bước 3:</b> Vì $|K_1| = 7/2 &gt; 1$ nên hệ thống <b>không ổn định</b>.</li>
    </ul>
  </div>
</details>

<h4>7. Khảo sát tính ổn định của hệ IIR bậc 2 &amp; Tam giác ổn định</h4>
<p>Xét hệ IIR bậc 2 với $a_1, a_2 \\in \\mathbb{R}$:</p>
$$y(n) + a_1 y(n - 1) + a_2 y(n - 2) = x(n) \\tag{3.8}$$
$$H(z) = \\frac{Y(Z)}{X(Z)} = \\frac{1}{1 + a_1 Z^{-1} + a_2 Z^{-2}} = \\frac{Z^2}{Z^2 + a_1 Z + a_2}. \\tag{3.9}$$
<p>Áp dụng tiêu chuẩn Schur–Cohn: $K_2 = a_2$ và $K_1 = \\frac{a_1}{1 + a_2}$. Hệ ổn định $\\Leftrightarrow |K_1| &lt; 1$ và $|K_2| &lt; 1$:</p>
<div class="th-thm">
  <b>Điều kiện ổn định của hệ IIR bậc 2 (Tam giác ổn định trên mặt phẳng $(a_1, a_2)$):</b>
  $$\\begin{cases} -1 &lt; a_2 &lt; 1 \\\\ a_1 &lt; 1 + a_2 &amp; (\\Leftrightarrow a_2 &gt; a_1 - 1) \\\\ a_1 &gt; -1 - a_2 &amp; (\\Leftrightarrow a_2 &gt; -a_1 - 1) \\end{cases}$$
  Giao của ba miền này tạo thành <b>tam giác ổn định</b> có $3$ đỉnh: $(0, -1),\\; (2, 1)$ và $(-2, 1)$.<br/>
  <ul>
    <li><b>Cực phức liên hợp (miền trên parabol):</b> $\\Delta = a_1^2 - 4a_2 &lt; 0 \\Leftrightarrow a_2 &gt; \\frac{a_1^2}{4}$.</li>
    <li><b>Cực thực phân biệt (miền dưới parabol):</b> $\\Delta = a_1^2 - 4a_2 &gt; 0 \\Leftrightarrow a_2 &lt; \\frac{a_1^2}{4}$.</li>
    <li><b>Cực thực kép (trên parabol):</b> $a_2 = \\frac{a_1^2}{4}$.</li>
  </ul>
</div>
<div class="th-note"><b>Lưu ý đính chính (tr. 93):</b> Văn bản giáo trình in nhầm đỉnh dưới của tam giác là $(-1, 0)$ (và một vài dấu trừ bị lỗi font “˘” thay cho “−”). Giao điểm đúng của hai đường $a_2 = a_1 - 1$ và $a_2 = -a_1 - 1$ là <b>$(0, -1)$</b> (khớp với chính hình vẽ trên tr. 93–94).</div>

<details class="th-ex">
  <summary>Bài tập 1–2 (tr. 94): Khảo sát tính ổn định</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1.</b> Khảo sát tính ổn định của các hệ thống nhân quả sau:</p>
    <ul>
      <li>$y(n) - 3y(n - 1) + 2y(n - 2) = 4x(n) + 5x(n - 1)$</li>
      <li>$y(n) - 3y(n - 1) + 2y(n - 2) = x(n)$</li>
      <li>$y(n) - \\frac{5}{8}y(n - 1) + \\frac{1}{8}y(n - 2) = x(n)$</li>
      <li>$y(n) - 4y(n - 1) + 5y(n - 2) = x(n)$</li>
    </ul>
    <p><b>Bài tập 2.</b> Khảo sát tính ổn định của các hệ thống nhân quả sau:</p>
    <ul>
      <li>$y(n) - 0.02y(n - 1) - 0.1y(n - 2) - 0.03y(n - 3) - 0.25y(n - 4) = 0.5x(n) + 0.3x(n - 1)$</li>
      <li>$y(n) - 0.15y(n - 3) - 0.3y(n - 4) - 0.2y(n - 5) - 0.01y(n - 6) = 0.1x(n) + 0.2x(n - 1)$</li>
    </ul>
  </div>
</details>`
    },
    {
      heading: "3.3.3. Biến đổi Z một phía & Giải phương trình sai phân (tr. 95–98)",
      bodyHtml: `<h4>1. Biến đổi Z một phía</h4>
<div class="th-def">
  $$X^+(z) = \\sum_{n=0}^{\\infty} x(n) z^{-n}.$$
  <ul>
    <li>Biến đổi Z một phía không chứa thông tin về tín hiệu $x(n)$ ở các thời điểm $n &lt; 0$.</li>
    <li>Biến đổi Z một phía chỉ xác định duy nhất với tín hiệu nhân quả ($x(n) = 0$ khi $n &lt; 0$).</li>
  </ul>
</div>
<details class="th-ex" open>
  <summary>Ví dụ minh họa (tr. 95): Tính chất không nhân quả của biến đổi Z một phía</summary>
  <div class="th-ex-body">
    $$\\begin{aligned} x_1(n) = \\{1, 2, \\underset{\\uparrow}{5}, 7, 0, 1\\} &\\xleftrightarrow{z^+} X_1^+ = 1 + 2z^{-1} + 5z^{-2} + 7z^{-3} + z^{-5} \\text{ (lưu ý: theo mũi tên tại 5 thì } 5+7z^{-1}+z^{-3}\\text{)} \\\\ x_2(n) = \\{1, 2, \\underset{\\uparrow}{5}, 7, 0, 1\\} &\\xleftrightarrow{z^+} X_2^+(z) = 5 + 7z^{-1} + z^{-3} \\\\ x_3(n) = \\{2, 4, \\underset{\\uparrow}{5}, 7, 0, 1\\} &\\xleftrightarrow{z^+} X_3^+(z) = 5 + 7z^{-1} + z^{-3}. \\end{aligned}$$
    <p>Hai tín hiệu $x_2(n)$ và $x_3(n)$ có phần nhân quả giống nhau nhưng khác nhau ở phần không nhân quả, nên đều có cùng biến đổi Z một phía.</p>
  </div>
</details>

<h4>2. Các tính chất của biến đổi Z một phía (tính chất trễ)</h4>
<p>Hầu như tất cả các tính chất đã nghiên cứu cho biến đổi Z hai phía đều áp dụng được với biến đổi Z một phía, <b>ngoại trừ tính chất dịch (trễ)</b>:</p>
<div class="th-thm">
  Nếu $x(n) \\xleftrightarrow{z^+} X^+(z)$ và $k &gt; 0$ thì:
  $$x(n - k) \\xleftrightarrow{z^+} z^{-k}\\left[X^+(z) + \\sum_{n=1}^{k} x(-n) z^n\\right] = [x(-k) + x(-k+1)z^{-1} + \\ldots + x(-1)z^{-k+1}] + z^{-k} X^+(z).$$
  Đặc biệt:
  $$\\begin{aligned} x(n - 1) &\\xrightarrow{\\text{ZT}^+} z^{-1} X^+(z) + x(-1) \\\\ x(n - 2) &\\xrightarrow{\\text{ZT}^+} z^{-2} X^+(z) + x(-2) + x(-1)z^{-1}. \\end{aligned}$$
</div>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 97): Tìm biến đổi Z một phía của $x(n) = a^n u(n)$ và $x_1(n) = x(n - 2)$ với $x(n) = a^n$</summary>
  <div class="th-ex-body">
    <ol type="a">
      <li>$x(n) = a^n u(n)$ nhân quả nên $X^+(z) = \\frac{1}{1 - az^{-1}}$.</li>
      <li>$x_1(n) = x(n - 2)$ (trễ hai mẫu của $x(n) = a^n$, có $x(-2) = a^{-2}, x(-1) = a^{-1}$):
      $$X_1^+(z) = \\frac{z^{-2}}{1 - az^{-1}} + a^{-1}z^{-1} + a^{-2}.$$</li>
    </ol>
  </div>
</details>

<h4>3. Giải phương trình sai phân bằng biến đổi Z một phía</h4>
<details class="th-ex" open>
  <summary>Ví dụ (tr. 97–98): $y(n) = a y(n - 1) + x(n)$ với $x(n) = u(n),\\; y(-1) = 1,\\; -1 &lt; a &lt; 1$</summary>
  <div class="th-ex-body">
    <p>Lấy biến đổi Z một phía hai vế (trong hình tr. 98 dùng ký hiệu $\\alpha$ cho $a$):</p>
    $$\\begin{aligned} Y^+(z) &= \\alpha [z^{-1} Y^+(z) + y(-1)] + X^+(z) \\\\ Y^+(z) &= \\underbrace{\\frac{\\alpha}{1 - \\alpha z^{-1}}}_{\\text{ZIR}} + \\underbrace{\\frac{1}{(1 - \\alpha z^{-1})(1 - z^{-1})}}_{\\text{ZSR}} \\\\ \\implies y(n) &= \\underbrace{\\alpha^{n+1} u(n)}_{\\text{Đáp ứng đầu vào không (ZIR)}} + \\underbrace{\\frac{1 - \\alpha^{n+1}}{1 - \\alpha} u(n)}_{\\text{Đáp ứng trạng thái không (ZSR)}} = \\frac{1}{1 - \\alpha}(1 - \\alpha^{n+2}) u(n). \\end{aligned}$$
    <div class="th-note"><b>Lưu ý đính chính (tr. 98):</b> Phần lời ngay dưới công thức trong giáo trình gốc viết ngược tên hai thành phần. Đúng như chú thích mũi tên trên chính hình minh họa: $\\alpha^{n+1} u(n)$ (do điều kiện đầu $y(-1) = 1$) là <b>đáp ứng đầu vào không (Zero Input Response – ZIR)</b>, còn $\\frac{1 - \\alpha^{n+1}}{1 - \\alpha} u(n)$ (do tín hiệu vào $x(n) = u(n)$ khi điều kiện đầu bằng $0$) là <b>đáp ứng trạng thái không (Zero State Response – ZSR)</b>.</div>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1–2 (tr. 98): Giải phương trình sai phân</summary>
  <div class="th-ex-body">
    <p><b>Bài tập 1:</b> Ứng dụng biến đổi Z một phía để giải PTSP sau biết $x(n) = \\delta(n)$, $y(-1) = 0$:</p>
    $$y(n) - \\frac{1}{2}y(n - 1) = x(n) - \\frac{1}{2}x(n - 1).$$
    <p><b>Bài tập 2:</b> Một hệ thống nhân quả biểu diễn bởi phương trình sai phân:</p>
    $$y(n) = 0.5y(n - 1) + x(n) + 2x(n - 1), \\quad y(-1) = 1.$$
    <p>Xác định đáp ứng của hệ thống với tác động $u(n)$. Xác định đáp ứng trạng thái không (ZSR) và đáp ứng đầu vào không (ZIR) của hệ thống.</p>
  </div>
</details>`
    },
    {
      heading: "3.3.4. Thực hiện hệ thống trên miền Z (tr. 99–101)",
      bodyHtml: `<p>Mục 3.3.4 tổng kết ba cách ghép nối hệ thống trên miền Z (cùng 3 sơ đồ bài tập lặp lại từ mục 3.3.1):</p>
<ul>
  <li><b>1. Mắc nối tiếp:</b> $h(n) = h_1(n) * h_2(n) \\implies H(z) = H_1(Z) \\cdot H_2(Z)$.</li>
  <li><b>2. Mắc song song:</b> $h(n) = h_1(n) + h_2(n) \\implies H(z) = H_1(Z) + H_2(Z)$. <i>(Ghi chú đính chính tr. 99: giáo trình copy nhầm cụm “mắc nối tiếp” trong đoạn văn mở đầu của mục Mắc song song.)</i></li>
  <li><b>3. Mắc truy hồi:</b> Với $H_1(Z)$ trên nhánh thuận và $H_2(Z)$ trên nhánh hồi tiếp dương:
  $$H(Z) = \\frac{H_1(Z)}{1 - H_1(Z) \\cdot H_2(Z)}.$$</li>
</ul>
<p><i>Bài tập 1–3 (tr. 100–101):</i> Trùng nguyên văn với 3 bài tập sơ đồ khối ở cuối mục 3.3.1 (tr. 83–84).</p>`
    }
  ],
  examTraps: [
    "<b>Thiếu ROC khi biến đổi Z ngược</b>: $a^n u(n)$ và $-a^n u(-n-1)$ có CÙNG biểu thức $\\frac{1}{1-az^{-1}}$! Luôn kiểm tra ROC trước khi chọn tín hiệu nhân quả ($|z| &gt; |a|$) hay phản nhân quả ($|z| &lt; |a|$).",
    "<b>Lỗi in bảng Z-transform tr. 80</b>: $\\sin(\\Omega n)u(n) \\leftrightarrow \\frac{(\\sin\\Omega)z^{-1}}{1 - 2(\\cos\\Omega)z^{-1} + z^{-2}}$, KHÔNG phải $\\frac{1 - (\\sin\\Omega)z^{-1}}{1 - 2(\\sin\\Omega)z^{-1} + z^{-2}}$!",
    "<b>Đỉnh dưới tam giác ổn định hệ IIR bậc 2</b>: Là $(0, -1)$, KHÔNG phải $(-1, 0)$ (cùng với hai đỉnh trên là $(-2, 1)$ và $(2, 1)$). Hệ chỉ ổn định khi nằm NGẶT bên trong tam giác (dấu $&lt;$, không phải $\\le$).",
    "<b>Tính chất trễ của biến đổi Z MỘT phía</b>: $x(n-1) \\xrightarrow{z^+} z^{-1}X^+(z) + x(-1)$ (có cộng thêm điều kiện đầu!). Đừng quên $x(-1)$ hoặc $y(-1)$ khi giải PTSP.",
    "<b>Phân biệt ZIR và ZSR</b>: ZIR (đáp ứng đầu vào không) do điều kiện đầu tạo ra khi $x(n) = 0$; ZSR (đáp ứng trạng thái không) do tín hiệu vào $x(n)$ tạo ra khi điều kiện đầu bằng $0$."
  ]
});
