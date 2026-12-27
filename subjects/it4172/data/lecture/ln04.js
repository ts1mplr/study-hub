window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.lectureNotes = window.STUDY_HUB_IT4172_DATA.lectureNotes || [];

window.STUDY_HUB_IT4172_DATA.lectureNotes.push({
  chapter: 4,
  title: "Bộ lọc số",
  slide: "Giáo trình · Ch.4",
  pages: "tr. 102–135",
  shortChapter: 4,
  quizChapter: 4,
  summary: "Nguyên văn Chương 4 giáo trình IT4172: Hệ thống số biểu diễn bằng phương trình sai phân tuyến tính hệ số hằng (FIR, IIR); khái niệm, nguyên lý và mục tiêu thiết kế bộ lọc số; các bộ lọc số lý tưởng (thông thấp, thông cao, thông dải, chắn dải) và tiêu chuẩn kỹ thuật bộ lọc thực tế; bộ lọc số FIR pha tuyến tính (điều kiện trễ nhóm hằng số, 4 loại bộ lọc FIR 1–4, phương pháp cửa sổ Bartlett, Hanning, Hamming, Blackman); bộ lọc số IIR (chuẩn và công suất tín hiệu tương tự, hệ thống tương tự và hàm truyền Laplace, phương pháp bất biến xung, bộ lọc Butterworth và Chebyshev loại I, II).",
  sections: [
    {
      heading: "4.1. Hệ thống số biểu diễn bằng PT-SP-TT-HSH",
      bodyHtml: `
<div class="th-note">[Sơ đồ khối: tín hiệu vào $x(n)$ đi qua hệ thống $h(n)$ cho đầu ra $y(n)$.]</div>
<p>Các hệ thống số thường được biểu diễn bởi phương trình sai phân tuyến tính hệ số hằng. Các hệ thống này thỏa mãn tính chất tuyến tính bất biến, vì vậy được đặc trưng trên miền thời gian bằng hàm đáp ứng xung $h(n)$. Khi đó với tác động $x(n)$, hệ thống sẽ tạo ra đáp ứng $y(n) = h(n) * x(n)$.</p>
$$y(n) = h(n) * x(n) = \\sum_{m=-\\infty}^{\\infty} h(m)x(n - m) = x(n) * h(n) = \\sum_{m=-\\infty}^{\\infty} x(m)h(n - m)$$
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{r=0}^{M} b_r x(n - r)$$
<p>Hệ thống này có hàm truyền $H(z)$:</p>
$$H(Z) = ZT[h(n)] = \\frac{Y(Z)}{X(Z)} = \\frac{\\sum_{r=0}^{M} b_r Z^{-r}}{\\sum_{k=0}^{N} a_k Z^{-k}}$$
<p>Và đáp ứng tần số $H(\\omega)$:</p>
$$H(e^{j\\omega}) = \\frac{Y(e^{j\\omega})}{X(e^{j\\omega})} = \\frac{\\sum_{r=0}^{M} b_r e^{-j\\omega r}}{\\sum_{k=0}^{N} a_k e^{-j\\omega k}} \\qquad Y(e^{j\\omega}) = H(e^{j\\omega}) \\cdot X(e^{j\\omega})$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 102–103):</b> Bản in ghi cận trên tổng vế trái là $n$ (đúng là $N$) và số mũ viết chữ hoa $e^{-J\\omega r}$ (đúng là $e^{-j\\omega r}$).</div>

<h4>4.1.1. Hệ thống FIR</h4>
<p>Các hệ thống số được chia thành hai loại: hệ thống FIR (Finite Impulse Response) và hệ thống IIR (Infinite Impulse Response).</p>
<p>Hệ thống FIR là hệ thống không truy hồi, đáp ứng $y(n)$ chỉ phụ thuộc vào tác động $x(n)$. Phương trình sai phân của loại hệ thống này có dạng sau:</p>
$$y(n) = h(0)\\cdot x(n) + h(1)\\cdot x(n - 1) + \\dots + h(N)\\cdot x(n - N)$$
<p>Hệ thống này có đáp ứng xung chiều dài hữu hạn: $h(n)$ bằng không bên ngoài khoảng từ $0$ đến $N - 1$. Các mẫu của đáp ứng xung $h(n)$ chính là các hệ số của phương trình sai phân. Do vậy có thể dễ dàng xác định được hàm truyền $H(z)$ và đáp ứng tần số $H(\\omega)$.</p>
$$H(Z) = \\sum_{n=0}^{N-1} h(n)Z^{-n}$$
$$H(\\omega) = \\sum_{n=0}^{N-1} h(n)e^{-j\\omega n}$$
<p>Tính nhân quả: hệ luôn nhân quả vì $h(n) = 0, \\forall n < 0$.</p>
<p>Tính ổn định: hệ luôn ổn định vì $h(n)$ thoả mãn điều kiện kiểm tra tính ổn định:</p>
$$\\sum_{n=-\\infty}^{\\infty} |h(n)| = \\sum_{n=0}^{N-1} |h(n)| < \\infty$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 103):</b> Phương trình sai phân viết tới $h(N)x(n - N)$ (gồm $N+1$ hệ số), còn công thức $H(Z)$ và $H(\\omega)$ lấy $N$ mẫu từ $0$ đến $N - 1$ (đáp ứng xung dài $N$).</div>

<h4>4.1.2. Hệ thống IIR</h4>
<p>Đây là hệ thống truy hồi, do vậy đáp ứng xung $h(n)$ có chiều dài vô hạn.</p>
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{r=0}^{M} b_r x(n - r)$$
<p>Hệ thống nhân quả với $h(n) = 0, \\forall n < 0$, tuy nhiên cần thiết kế cẩn thận các hệ số của phương trình sai phân để hệ thỏa mãn tính ổn định.</p>
      `,
      svg: null
    },
    {
      heading: "4.2. Bộ lọc số",
      bodyHtml: `
<h4>4.2.1. Khái niệm bộ lọc số</h4>
<p>Trong nhiều ứng dụng khác nhau, thường phải loại bỏ đi một số thành phần tần số nào đó. Các hệ thống như vậy được gọi là bộ lọc số.</p>
<div class="th-note">[Hình minh họa tr. 104: Đồ thị tín hiệu bị nhiễu (Noisy signal) và tín hiệu sạch sau khi lọc (Clean signal).]</div>
<p><b>Ví dụ:</b> bộ lọc nhiễu tín hiệu. Ở hình trên là tín hiệu bị nhiễu, khi đó trong tín hiệu thu được, ngoài các thành phần tần số của tín hiệu ban đầu thì còn bao gồm các thành phần tần số nhiễu. Vì vậy cần thiết phải xây dựng bộ lọc số có khả năng loại bỏ các thành phần tần số nhiễu này.</p>

<h4>4.2.2. Nguyên lý cơ bản của bộ lọc</h4>
<p>Về nguyên lý cơ bản của bộ lọc, như chúng ta đã thấy ở bài học trước, khi tác động đầu vào $x(n)$ là tổ hợp tuyến tính của các thành phần tần số thì đáp ứng $y(n)$ cũng là tổ hợp tuyến tính với cùng các thành phần tần số như tín hiệu vào.</p>
$$x(n) = \\sum_{i=1}^{L} A_i \\cos(\\omega_i n + \\varphi_i)$$
$$y(n) = \\sum_{i=1}^{L} A_i |H(\\omega_i)| \\cos\\bigl[\\omega_i n + \\varphi_i + \\theta(\\omega_i)\\bigr]$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 105):</b> Phương trình đầu in pha là $\\theta_i$, phương trình sau in $\\varphi_i$ và cộng thêm đáp ứng pha $\\theta(\\omega_i)$.</div>
<p>Tuy nhiên mỗi thành phần tần số $\\omega_i$ này sẽ được nhân thêm hệ số là đáp ứng biên độ $|H(\\omega)|$ tại tần số $\\omega_i$ đó. Do đó hệ thống số điều chỉnh biên độ của các thành phần tần số đầu vào thông qua đáp ứng biên độ. Bằng cách thiết kế hệ thống số để đáp ứng biên độ xấp xỉ bằng $0$ tại các thành phần tần số không mong muốn trong tín hiệu vào, chúng ta sẽ có bộ lọc số tương ứng. Như vậy thiết kế bộ lọc số chính là thiết kế đáp ứng biên độ theo những tiêu chí kỹ thuật của bộ lọc.</p>
<div class="th-def">
  <b>Tổng kết</b>
  <ul>
    <li>Bộ lọc số là một hệ thống số có khả năng làm suy giảm và loại bỏ các thành phần tần số không mong muốn trong tín hiệu vào.</li>
    <li>Hệ thống điều chỉnh biên độ và độ trễ của các thành phần tần số đầu vào thông qua đáp ứng biên độ và đáp ứng pha.</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập</b><br/>
  Hãy tìm hiểu và lấy ví dụ về các bộ lọc số trong thực tế.
</div>

<h4>4.2.3. Mục tiêu thiết kế bộ lọc</h4>
<p><b>Bước 1.</b> Xác định các hệ số của bộ lọc thoả mãn chỉ tiêu kỹ thuật đã cho: $\\delta_1$, $\\delta_2$, $\\omega_p$, $\\omega_s$.</p>
<div class="th-note">[Hình minh họa tr. 106: Đặc tuyến biên độ bộ lọc thông thấp thực tế $|H(e^{j\\omega})|$ với dải thông $[0, \\omega_p]$ dao động trong $[1-\\delta_1, 1+\\delta_1]$, dải quá độ $[\\omega_p, \\omega_s]$, và dải chắn $[\\omega_s, \\pi]$ với mức gợn $\\delta_2$.]</div>
<ul>
  <li>$\\delta_1$: độ gợn sóng ở dải thông</li>
  <li>$\\delta_2$: độ gợn sóng ở dải chắn</li>
  <li>$\\omega_p$: tần số giới hạn (biên tần) dải thông</li>
  <li>$\\omega_s$: tần số giới hạn (biên tần) dải chắn</li>
</ul>
<p><b>Bước 2.</b> Chọn cấu trúc lượng tử hoá các hệ số của bộ lọc theo số bit hữu hạn cho phép.</p>
<p><b>Bước 3.</b> Lượng tử hoá các biến của bộ lọc, nghĩa là chọn chiều dài từ đối với: đầu vào, đầu ra, các bộ nhớ trung gian.</p>
<p><b>Bước 4.</b> Kiểm tra bằng cách mô phỏng trên máy tính bộ lọc cuối cùng thoả mãn các tiêu chí kỹ thuật.</p>
<p><b>Ưu và nhược điểm của bộ lọc FIR</b></p>
<ul>
  <li><b>Ưu điểm:</b> bộ lọc luôn nhân quả, ổn định, thoả mãn pha tuyến tính, có khả năng nhận được nhiễu tính toán khá nhỏ.</li>
  <li><b>Nhược điểm:</b> bậc của bộ lọc khá cao so với bộ lọc IIR có cùng chỉ tiêu kỹ thuật.</li>
</ul>

<h4>4.2.4. Các bộ lọc số lý tưởng và các tiêu chuẩn kỹ thuật của bộ lọc thực tế</h4>

<p><b>1. Bộ lọc thông thấp lý tưởng</b></p>
<p>Bộ lọc này có đáp ứng biên độ bằng $1$ với $|\\omega| \\le \\omega_c$ và bằng $0$ với $|\\omega| > \\omega_c$. Như vậy có thể thấy bộ lọc này giữ lại tất cả các thành phần tần số nhỏ hơn $\\omega_c$ và loại bỏ các thành phần tần số lớn hơn $\\omega_c$. Do vậy bộ lọc này được gọi là bộ lọc thông thấp với tần số cắt $\\omega_c$. Dải tần số từ $-\\omega_c$ đến $\\omega_c$ được gọi là dải thông, dải tần số còn lại được gọi là dải chắn.</p>
$$H(\\omega) = \\begin{cases} 1, & |\\omega| \\le \\omega_c \\\\ 0, & \\omega_c < |\\omega| \\le \\pi \\end{cases}$$
<div class="th-note">[Hình minh họa tr. 107: Đáp ứng biên độ $|H(e^{j\\omega})|$ của bộ lọc thông thấp lý tưởng trên $[-\\pi, \\pi]$.]</div>
<p>Để tính đáp ứng xung $h(n)$ của bộ lọc thông thấp, sử dụng phép biến đổi Fourier ngược suy ra $h(n) = \\frac{\\sin(\\omega_c n)}{\\pi n}$, tại $n = 0$ thì $h(n) = \\frac{\\omega_c}{N}$.</p>
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 107):</b> Tại $n = 0$, công thức đúng là $h(0) = \\omega_c / \\pi$ (bản in gõ nhầm mẫu số là $N$).</div>
<p><b>Đặc điểm của bộ lọc thông thấp lý tưởng</b></p>
<p>Ở đây là hình dạng của đáp ứng xung $h(n)$ của bộ lọc số FIR với tần số cắt $\\omega_c = \\pi/2$, $f_c = 1/4$:</p>
<div class="th-note">[Hình minh họa tr. 107: Đồ thị $h(n)$ với tâm đối xứng tại $n = 0$, giá trị $h(0) = 1/2$, $h(\\pm 1) = 1/\\pi$; $h(\\pm 3) = -1/(3\\pi)$, các mẫu chẵn khác $0$ đều bằng $0$.]</div>
<p>Tại tất cả các mẫu là số nguyên lần của $2$ (các mẫu chẵn) trừ tại $n = 0$ thì $h(n) = 0$ vì $\\omega_c = \\pi/2$.</p>
<p>Với tần số cắt $\\omega_c = \\pi/M$ thì $h(nM) = 0$.</p>
<p>Nhận thấy đáp ứng xung này có cả các giá trị khác $0$ với $n < 0$, do vậy hệ thống này không nhân quả nên không thực hiện được về mặt vật lý. Vì vậy bộ lọc số này được gọi là bộ lọc số thông thấp lý tưởng.</p>

<p><b>2. Bộ lọc thông cao lý tưởng</b></p>
<p>Ngược lại với bộ lọc thông thấp, bộ lọc thông cao lại có đáp ứng biên độ bằng $1$ với $|\\omega| \\ge \\omega_c$ và bằng $0$ với $|\\omega| < \\omega_c$.</p>
<p>Các thông số cơ bản của bộ lọc:</p>
<ul>
  <li>$\\omega_c$: tần số cắt</li>
  <li>$-\\omega_c < \\omega < \\omega_c$: dải chắn</li>
  <li>$\\omega_c \\le |\\omega| \\le \\pi$: dải thông</li>
</ul>
$$|H(e^{j\\omega})| = \\begin{cases} 1, & -\\pi \\le \\omega \\le -\\omega_c \\text{ hoặc } \\omega_c \\le \\omega \\le \\pi \\\\ 0, & \\omega \\text{ còn lại} \\end{cases}$$
<div class="th-note">[Hình minh họa tr. 108: Đáp ứng biên độ $|H(e^{j\\omega})|$ của bộ lọc thông cao lý tưởng trên $[-\\pi, \\pi]$.]</div>
<p><b>Đáp ứng xung của bộ lọc thông cao lý tưởng</b></p>
<p>$h(n) = -\\frac{\\sin(\\omega_c n)}{\\pi n}$ tại $n \\ne 0$ và bằng $1 - \\frac{\\omega_c}{\\pi}$ tại $n = 0$. Như vậy chúng ta thấy có mối quan hệ giữa bộ lọc thông thấp và bộ lọc thông cao có cùng tần số cắt:</p>
$$h_{\\text{hp}}(n) = \\begin{cases} 1 - h_{\\text{lp}}(0), & n = 0 \\\\ -h_{\\text{lp}}(n), & n \\ne 0 \\end{cases}$$
<p>Vì vậy chỉ cần giải thuật thiết kế bộ lọc thông thấp có thể sử dụng để thiết kế bộ lọc thông cao.</p>

<p><b>3. Bộ lọc thông dải lý tưởng</b></p>
<p>Bộ lọc thông dải là bộ lọc chỉ cho các tần số nằm trong một dải tần số đi qua. Đáp ứng biên độ của bộ lọc thông dải lý tưởng sẽ bằng $1$ với các tần số nằm trong dải từ tần số cắt $\\omega_{c1}$ đến tần số cắt $\\omega_{c2}$.</p>
<p>Các thông số:</p>
<ul>
  <li>$\\omega_{c1}$: tần số cắt dưới</li>
  <li>$\\omega_{c2}$: tần số cắt trên</li>
  <li>$\\omega_{c1} \\le |\\omega| \\le \\omega_{c2}$: dải thông</li>
  <li>$|\\omega| \\le \\omega_{c1}$: dải chắn</li>
  <li>$\\omega_{c2} \\le |\\omega| \\le \\pi$: dải chắn</li>
</ul>
$$|H(e^{j\\omega})| = \\begin{cases} 1, & -\\omega_{c2} \\le \\omega \\le -\\omega_{c1} \\text{ hoặc } \\omega_{c1} \\le \\omega \\le \\omega_{c2} \\\\ 0, & \\omega \\text{ còn lại} \\end{cases}$$
<div class="th-note">[Hình minh họa tr. 109: Đáp ứng biên độ $|H(e^{j\\omega})|$ của bộ lọc thông dải lý tưởng trên $[-\\pi, \\pi]$.]</div>
<p><b>Đáp ứng xung của bộ lọc thông dải lý tưởng</b></p>
<p>Với $n \\ne 0$:</p>
$$h(n) = \\frac{1}{\\pi n}\\bigl[\\sin(\\omega_{c2} n) - \\sin(\\omega_{c1} n)\\bigr]$$
<p>Với $n = 0$:</p>
$$h(n) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi}$$

<p><b>4. Bộ lọc chắn dải lý tưởng</b></p>
<p>Bộ lọc chắn dải lý tưởng là bộ lọc chắn 1 dải tần số và cho các tần số còn lại đi qua. Ở đây các tần số trong dải từ $\\omega_{c1}$ đến $\\omega_{c2}$ sẽ bị loại bỏ.</p>
$$|H(e^{j\\omega})| = \\begin{cases} 1, & -\\pi \\le \\omega \\le -\\omega_{c2},\\; -\\omega_{c1} \\le \\omega \\le \\omega_{c1},\\; \\text{hoặc } \\omega_{c2} \\le \\omega \\le \\pi \\\\ 0, & \\omega \\text{ còn lại} \\end{cases}$$
<div class="th-note">[Hình minh họa tr. 110: Đáp ứng biên độ $|H(e^{j\\omega})|$ của bộ lọc chắn dải lý tưởng trên $[-\\pi, \\pi]$.]</div>
<p><b>Đáp ứng xung của bộ lọc chắn dải lý tưởng</b></p>
<p>Với $n \\ne 0$:</p>
$$h(n) = \\frac{1}{\\pi n}\\bigl[\\sin(\\omega_{c1} n) - \\sin(\\omega_{c2} n)\\bigr]$$
<p>Với $n = 0$:</p>
$$h(n) = 1 + \\frac{\\omega_{c1} - \\omega_{c2}}{\\pi}$$

<p><b>5. Bộ lọc thực tế</b></p>
<p>Chúng ta vừa tìm hiểu các bộ lọc lý tưởng. Các bộ lọc này đều không nhân quả vì vậy không thể thực hiện về mặt vật lý. Có hai nguyên nhân làm cho các bộ lọc này không khả thi trong thực tế: thứ nhất đáp ứng biên độ là hằng số ở cả dải thông (bằng $1$) và ở cả dải chắn (bằng $0$), thứ hai, chỉ có một tần số cắt, nghĩa là các tần số ở một bên tần số cắt được cho qua trong khi đó các tần số ở bên đối diện lại bị loại bỏ. Vì vậy các bộ lọc trong thực tế sẽ có đáp ứng biên độ được mô tả ở đây. Trong đó ta thấy có sự dao động về biên độ tại dải thông và dải chắn, đặc trưng bởi các tham số $\\delta_1$ và $\\delta_2$. Ngoài ra cũng tồn tại dải quá độ giữa dải thông và dải chắn, dải quá độ này được đặc trưng bởi hai tần số: $\\omega_p$ là tần số giới hạn dải thông và $\\omega_s$ là tần số giới hạn dải chắn. Các tham số này trở thành các tham số kỹ thuật cần xét đến khi chúng ta thiết kế hoặc phân tích một bộ lọc số.</p>
<div class="th-note">[Hình minh họa tr. 111: (a) Đặc tuyến biên độ tuyệt đối $|H(e^{j\\omega})|$ và (b) đặc tuyến theo đơn vị Decibels với $R_p$, $A_s$, $\\omega_p$, $\\omega_s$.]</div>
<p>$R_p$: gợn sóng trong dải thông tính bằng dB</p>
<p>$A_s$: suy giảm trong dải chắn tính bằng dB</p>
$$R_p = -20\\log_{10}(1 - \\delta_1) > 0 \\;(\\approx 0)$$
$$A_s = -20\\log_{10} \\delta_2 > 0$$
<p>Thang tuyệt đối: $|H(e^{j\\omega})|$</p>
<p>Thang tương đối:</p>
$$\\mathrm{dB} = -20\\log_{10} \\frac{|H(e^{j\\omega})|}{|H(e^{j\\omega})|_{\\max}} \\ge 0$$
<ul>
  <li>$[0, \\omega_p]$: dải thông, $\\delta_1$ dung sai biên độ trong dải thông</li>
  <li>$[\\omega_s, \\pi]$: dải chắn, $\\delta_2$ dung sai biên độ trong dải chắn</li>
  <li>$[\\omega_p, \\omega_s]$: dải quá độ</li>
</ul>
<div class="th-def">
  <b>Tổng kết</b>
  <ul>
    <li>Bộ lọc số được đặc trưng bởi đáp ứng biên độ.</li>
    <li>Các bộ lọc lý tưởng được đưa ra nghiên cứu các tính chất về mặt lý thuyết. Tuy nhiên các bộ lọc này không thể thực hiện được trong thực tế do không thỏa mãn tính nhân quả.</li>
    <li>Bộ lọc thực tế xem xét lại các tiêu chuẩn kỹ thuật và điều chỉnh các tham số để xấp xỉ bộ lọc lý tưởng.</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập</b><br/>
  Hãy xác định và vẽ đáp ứng xung của:
  <ul>
    <li>Bộ lọc thông thấp lý tưởng có tần số cắt là $\\pi/3$.</li>
    <li>Bộ lọc thông cao lý tưởng có tần số cắt là $\\pi/3$.</li>
    <li>Bộ lọc thông dải lý tưởng có tần số cắt tương ứng là $\\pi/3$ và $\\pi/2$.</li>
    <li>Bộ lọc chắn dải lý tưởng có tần số cắt tương ứng là $\\pi/3$ và $\\pi/2$.</li>
  </ul>
</div>
      `,
      svg: null
    },
    {
      heading: "4.3. Bộ lọc số FIR pha tuyến tính",
      bodyHtml: `
<p>Tiếp theo cần tìm điều kiện đáp ứng xung $h(n)$ để bộ lọc FIR có pha tuyến tính. Đầu tiên chúng ta tổng kết lại các đặc điểm của bộ lọc FIR.</p>
<p>Bộ lọc này được biểu diễn bằng phương trình sai phân với $N$ thành phần.</p>
$$y(n) = h(0)\\cdot x(n) + h(1)\\cdot x(n - 1) + \\dots + h(N - 1)\\cdot x(n - N + 1)$$
<p>Khi đó đáp ứng xung có chiều dài hữu hạn với $N$ mẫu chạy từ $0$ đến $N - 1$. Từ đó xác định được đáp ứng tần số và hàm truyền đạt:</p>
$$H(e^{j\\omega}) = \\sum_{n=0}^{N-1} h(n)e^{-j\\omega n} = \\sum_{n=0}^{N-1} h(n)\\cos \\omega n + j\\left[-\\sum_{n=0}^{N-1} h(n)\\sin \\omega n\\right]$$
$$H(Z) = \\sum_{n=0}^{N-1} h(n)Z^{-n} = h(0) + h(1)Z^{-1} + \\cdots + h(N - 1)Z^{-(N-1)}$$
<p>Đáp ứng biên độ $|H(e^{j\\omega})|$ và đáp ứng pha $\\arg(H(e^{j\\omega}))$.</p>
<p>Tiếp theo chúng ta đánh giá thời gian trễ tín hiệu khi đi qua hệ thống. Trước hết chúng ta phân tích ảnh hưởng của phép trễ tín hiệu đến đặc tính tần số của tín hiệu:</p>
$$\\begin{aligned} x(n) &\\xrightarrow{\\mathcal{F}} X(e^{j\\omega}) \\\\ \\mathcal{F}\\{x(n - n_0)\\} &= \\sum_{n=-\\infty}^{\\infty} x(n - n_0)e^{-j\\omega n} = e^{-j\\omega n_0}X(e^{j\\omega}) \\end{aligned}$$
<p>Nếu hệ thống làm trễ tín hiệu $n_0$ mẫu thì hệ thống này cần có đáp ứng tần số $H(\\omega) = e^{-j\\omega n_0}$. Do vậy đáp ứng pha bằng $-\\omega n_0$, và thời gian trễ $n_0$ được xác định bằng cách đảo dấu đạo hàm của đáp ứng pha. Giá trị này được gọi là trễ nhóm. Giá trị này được định nghĩa như sau:</p>
$$\\tau(\\omega) = -\\frac{d\\phi(\\omega)}{d\\omega} \\tag{4.1}$$
<p>với $\\phi(\\omega)$: đáp ứng pha.</p>
<p>Thông thường một tiêu chí kỹ thuật đặt ra đó là trễ nhóm phải là hằng số, nghĩa là tất cả các thành phần tần số đều có thời gian trễ khi đi qua bộ lọc là giống nhau. Để thỏa mãn điều kiện này thì bộ lọc phải có pha tuyến tính. Khi đó tín hiệu qua dải thông của bộ lọc sẽ xuất hiện chính xác ở đầu ra với cùng độ trễ trên tất cả các thành phần tần số.</p>
<p>Muốn trễ nhóm của bộ lọc là hằng số $\\alpha$ thì đáp ứng pha phải có dạng là hàm tuyến tính theo biến $\\omega$: $\\arg[H(e^{j\\omega})] = \\beta - \\alpha\\omega$.</p>
<p>Khi đó đáp ứng tần số sẽ có dạng:</p>
$$H(e^{j\\omega}) = A(e^{j\\omega})e^{-j\\alpha\\omega + j\\beta}$$
<p>với $A(e^{j\\omega})$ là hàm thực của $\\omega$.</p>
<p>Từ đó cần tìm $\\alpha$, $\\beta$ và đáp ứng xung $h(n)$ thỏa mãn điều kiện này:</p>
$$\\begin{aligned} H(e^{j\\omega}) &= A(e^{j\\omega})\\cos(\\beta - \\omega\\alpha) + jA(e^{j\\omega})\\sin(\\beta - \\omega\\alpha) \\\\ &= \\sum_{n=-\\infty}^{+\\infty} h(n)\\cos\\omega n - j\\sum_{n=-\\infty}^{+\\infty} h(n)\\sin\\omega n \\end{aligned}$$
<p>Giả thiết $h(n)$ thực:</p>
$$\\begin{aligned} A(e^{j\\omega})\\cos(\\beta - \\omega\\alpha) &= \\sum_{n=-\\infty}^{+\\infty} h(n)\\cos\\omega n \\\\ A(e^{j\\omega})\\sin(\\beta - \\omega\\alpha) &= -\\sum_{n=-\\infty}^{+\\infty} h(n)\\sin\\omega n \\end{aligned}$$
$$\\frac{\\sin(\\beta - \\omega\\alpha)}{\\cos(\\beta - \\omega\\alpha)} = \\frac{-\\sum_{n=-\\infty}^{\\infty} h(n)\\sin\\omega n}{\\sum_{n=-\\infty}^{\\infty} h(n)\\cos\\omega n} \\implies \\sum_{n=-\\infty}^{\\infty} h(n)\\sin\\bigl[\\omega(n - \\alpha) + \\beta\\bigr] = 0 \\quad \\forall\\omega$$
<p>Điều kiện trên sẽ thỏa mãn trong các trường hợp sau:</p>
<ul>
  <li><b>Trường hợp thứ nhất:</b> Với $\\beta = 0$:
$$\\alpha = \\frac{N - 1}{2}, \\qquad h(n) = h(N - 1 - n)$$
Khi đó chúng ta có 2 loại bộ lọc: bộ lọc loại 1 với $h(n)$ đối xứng, $N$ lẻ và bộ lọc loại 2 với $h(n)$ đối xứng, $N$ chẵn.</li>
  <li><b>Trường hợp thứ hai:</b> Nếu $\\beta \\ne 0$ thì:
$$\\alpha = \\frac{N - 1}{2}, \\qquad \\beta = \\pm\\frac{\\pi}{2}, \\qquad h(n) = -h(N - 1 - n)$$
Khi đó chúng ta có 2 loại bộ lọc: bộ lọc loại 3 với $h(n)$ phản đối xứng, $N$ lẻ và bộ lọc loại 4 với $h(n)$ phản đối xứng, $N$ chẵn.</li>
</ul>
<div class="th-note">[Hình minh họa tr. 115: Đáp ứng xung và tâm đối xứng của 4 loại bộ lọc FIR pha tuyến tính — (a) đối xứng, bậc chẵn ($M=4$, $N=5$); (b) đối xứng, bậc lẻ ($M=5$, $N=6$); (c) phản đối xứng, bậc chẵn ($M=2$, $N=3$); (d) phản đối xứng, bậc lẻ ($M=1$, $N=2$).]</div>
<div class="th-def">
  <b>Tổng kết</b>
  <ul>
    <li>Bộ lọc FIR luôn nhân quả, ổn định, thoả mãn pha tuyến tính. Tuy nhiên bậc của bộ lọc khá cao so với các bộ lọc IIR có cùng chỉ tiêu kỹ thuật.</li>
    <li>Bộ lọc FIR có pha tuyến tính sẽ cho tín hiệu qua dải thông ở đầu ra có độ trễ chính xác cho trước.</li>
    <li>Có 4 loại bộ lọc FIR thỏa mãn điều kiện pha tuyến tính, đó là các bộ lọc loại 1, 2, 3, 4.</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập</b><br/>
  <b>Bài tập 1.</b> Hãy chứng minh khi $h(n)$ đối xứng, $N = 6$, $\\alpha = 2.5$ và $\\beta = 0$ thì:
  $$\\sum_{n=-\\infty}^{\\infty} h(n)\\sin\\bigl[\\omega(n - \\alpha) + \\beta\\bigr] = 0 \\quad \\forall\\omega$$
  <b>Bài tập 2.</b> Hãy chứng minh khi $h(n)$ đối xứng, $N = 5$, $\\alpha = 2$ và $\\beta = 0$ thì biểu thức trên bằng $0$ với mọi $\\omega$.<br/>
  <b>Bài tập 3.</b> Hãy chứng minh khi $h(n)$ phản đối xứng, $N = 5$, $\\alpha = 2$ và $\\beta = \\pi/2$ thì biểu thức trên bằng $0$ với mọi $\\omega$.<br/>
  <b>Bài tập 4.</b> Hãy chứng minh khi $h(n)$ phản đối xứng, $N = 6$, $\\alpha = 2.5$ và $\\beta = \\pi/2$ thì biểu thức trên bằng $0$ với mọi $\\omega$.
</div>

<h4>4.3.1. Đặc điểm và ứng dụng của từng loại bộ lọc FIR</h4>

<p><b>1. Bộ lọc FIR loại 1</b></p>
<p>Bộ lọc này có $h(n)$ đối xứng và $N$ lẻ. Xét một trường hợp cụ thể khi $N = 7$. Đáp ứng xung có 7 mẫu từ $h(0)$ đến $h(6)$ trong đó do tính đối xứng nên:</p>
$$h(0) = h(6), \\quad h(1) = h(5), \\quad h(2) = h(4)$$
<p>Để tính đáp ứng tần số, đầu tiên tính hàm truyền đạt $H(z)$.</p>
$$H(z) = h(0) + h(1)z^{-1} + h(2)z^{-2} + h(3)z^{-3} + h(4)z^{-4} + h(5)z^{-5} + h(6)z^{-6}$$
<p>Từ đó xác định đáp ứng tần số bằng cách thay $Z = e^{j\\omega}$.</p>
$$\\begin{aligned} H(e^{j\\omega}) &= h(0)\\bigl[1 + e^{-6j\\omega}\\bigr] + h(1)\\bigl[e^{-j\\omega} + e^{-5j\\omega}\\bigr] + h(2)\\bigl[e^{-2j\\omega} + e^{-4j\\omega}\\bigr] + h(3)e^{-3j\\omega} \\\\ &= e^{-3j\\omega}\\bigl\\{h(0)\\bigl[e^{3j\\omega} + e^{-3j\\omega}\\bigr] + h(1)\\bigl[e^{2j\\omega} + e^{-2j\\omega}\\bigr] + h(2)\\bigl[e^{j\\omega} + e^{-j\\omega}\\bigr] + h(3)\\bigr\\} \\\\ &= e^{-j3\\omega}\\bigl\\{2h(0)\\cos(3\\omega) + 2h(1)\\cos(2\\omega) + 2h(2)\\cos(\\omega) + h(3)\\bigr\\} \\\\ &= e^{j\\theta(\\omega)}\\bigl[H_R(\\omega)\\bigr] \\end{aligned}$$
<p>Nhóm các thành phần có cùng giá trị đáp ứng xung, từ đó suy ra bộ lọc này có đáp ứng biên độ:</p>
$$H_R(\\omega) = 2h(0)\\cos(3\\omega) + 2h(1)\\cos(2\\omega) + 2h(2)\\cos(\\omega) + h(3) \\tag{4.2}$$
<p>và đáp ứng pha $\\theta(\\omega) = -3\\omega$. Như vậy bộ lọc này có trễ nhóm bằng $3$.</p>
<p><b>Tổng kết các đặc điểm cơ bản của bộ lọc FIR loại 1:</b> Bộ lọc này có trễ nhóm bằng hằng số và bằng $(N - 1)/2$ và có thể sử dụng bộ lọc này để tổng hợp bộ lọc bất kỳ.</p>

<p><b>2. Bộ lọc FIR loại 2</b></p>
<p>Bộ lọc này có $h(n)$ đối xứng, $N$ chẵn. Xét trường hợp cụ thể khi $N = 8$. Khi đó do tính đối xứng của $h(n)$ nên:</p>
$$h(0) = h(6), \\quad h(1) = h(6), \\quad h(2) = h(5), \\quad h(3) = h(4)$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 117–118):</b> Với $N = 8$, điều kiện đối xứng đúng là:
$$h(0) = h(7), \\quad h(1) = h(6), \\quad h(2) = h(5), \\quad h(3) = h(4)$$
Trong khai triển $H(e^{j\\omega})$, cặp đúng là $h(1)[e^{-j\\omega} + e^{-6j\\omega}]$ và $h(2)[e^{-2j\\omega} + e^{-5j\\omega}]$ (bản in gõ nhầm $e^{-5j\\omega}$ và $H(e^{-j\\omega})$).</div>
$$\\begin{aligned} H(z) &= h(0) + h(1)z^{-1} + h(2)z^{-2} + h(3)z^{-3} + h(4)z^{-4} + h(5)z^{-5} + h(6)z^{-6} + h(7)z^{-7} \\\\ H(e^{j\\omega}) &= e^{-j3.5\\omega}\\bigl\\{2h(0)\\cos(3.5\\omega) + 2h(1)\\cos(2.5\\omega) + 2h(2)\\cos(1.5\\omega) + 2h(3)\\cos(0.5\\omega)\\bigr\\} \\\\ &= e^{j\\theta(\\omega)}\\bigl[H_R(\\omega)\\bigr] \\end{aligned}$$
<p>Do đó bộ lọc này có đáp ứng biên độ $H_R(\\omega)$ và đáp ứng pha $\\theta(\\omega) = -3.5\\omega$.</p>
<p><b>Đặc điểm bộ lọc FIR loại 2:</b></p>
<ul>
  <li>$h(n)$ đối xứng, $N$ chẵn.</li>
  <li>Trễ nhóm bằng hằng số và bằng $(N - 1)/2$.</li>
  <li>Do tại $\\omega = \\pi$ thì $H(\\omega) = 0$: bộ lọc FIR loại 2 không thích hợp cho thiết kế bộ lọc thông cao và chắn dải mà chỉ thích hợp cho bộ lọc thông thấp và bộ lọc thông dải.</li>
</ul>

<p><b>3. Bộ lọc FIR loại 3</b></p>
<p>Bộ lọc này có $h(n)$ phản đối xứng, $N$ lẻ. Xét một trường hợp cụ thể với $N = 7$. Do tính phản đối xứng của $h(n)$ nên:</p>
$$h(0) = -h(6), \\quad h(1) = -h(5), \\quad h(2) = -h(4), \\quad h(3) = 0$$
$$\\begin{aligned} H(z) &= h(0) + h(1)z^{-1} + h(2)z^{-2} + h(3)z^{-3} + h(4)z^{-4} + h(5)z^{-5} + h(6)z^{-6} \\\\ H(e^{j\\omega}) &= h(0)\\bigl[1 - e^{-6j\\omega}\\bigr] + h(1)\\bigl[e^{-j\\omega} - e^{-5j\\omega}\\bigr] + h(2)\\bigl[e^{-2j\\omega} - e^{-4j\\omega}\\bigr] \\\\ &= e^{-3j\\omega}\\bigl\\{h(0)\\bigl[e^{3j\\omega} - e^{-3j\\omega}\\bigr] + h(1)\\bigl[e^{2j\\omega} - e^{-2j\\omega}\\bigr] + h(2)\\bigl[e^{j\\omega} - e^{-j\\omega}\\bigr]\\bigr\\} \\\\ &= j \\cdot e^{-j3\\omega}\\bigl\\{2h(0)\\sin(3\\omega) + 2h(1)\\sin(2\\omega) + 2h(2)\\sin(\\omega)\\bigr\\} = e^{j\\theta(\\omega)}\\bigl[H_R(\\omega)\\bigr] \\end{aligned}$$
<p>Bộ lọc này có đáp ứng biên độ $H_R(\\omega)$ và đáp ứng pha $\\theta(\\omega) = -3\\omega \\pm \\pi/2$. Do vậy bộ lọc này có trễ nhóm bằng hằng số và bằng $(N - 1)/2$. Ngoài ra do tại $\\omega = 0$ và $\\omega = \\pi$ thì $H(\\omega) = 0$, do vậy bộ lọc FIR loại 3 thích hợp cho thiết kế bộ lọc thông dải, không thích hợp cho thông thấp, thông cao và chắn dải.</p>

<p><b>4. Bộ lọc FIR loại 4</b></p>
<p>Bộ lọc này có $h(n)$ phản đối xứng, $N$ chẵn. Xét một trường hợp cụ thể với $N = 6$, do tính phản đối xứng của $h(n)$ nên:</p>
$$h(0) = -h(5), \\quad h(1) = -h(4), \\quad h(2) = -h(3)$$
$$\\begin{aligned} H(z) &= h(0) + h(1)z^{-1} + h(2)z^{-2} + h(3)z^{-3} + h(4)z^{-4} + h(5)z^{-5} \\\\ H(e^{j\\omega}) &= h(0)\\bigl[1 - e^{-5j\\omega}\\bigr] + h(1)\\bigl[e^{-j\\omega} - e^{-4j\\omega}\\bigr] + h(2)\\bigl[e^{-2j\\omega} - e^{-3j\\omega}\\bigr] \\\\ &= e^{-2.5j\\omega}\\bigl\\{h(0)\\bigl[e^{2.5j\\omega} - e^{-2.5j\\omega}\\bigr] + h(1)\\bigl[e^{1.5j\\omega} - e^{-1.5j\\omega}\\bigr] + h(2)\\bigl[e^{0.5j\\omega} - e^{-0.5j\\omega}\\bigr]\\bigr\\} \\\\ &= j \\cdot e^{-j2.5\\omega}\\bigl\\{2h(0)\\sin(2.5\\omega) + 2h(1)\\sin(1.5\\omega) + 2h(2)\\sin(0.5\\omega)\\bigr\\} = e^{j\\theta(\\omega)}\\bigl[H_R(\\omega)\\bigr] \\end{aligned}$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 118–119):</b> Trong mục loại 3 và loại 4, bản in ghi vế trái là $H(z^{-1})$ và $H(e^{-j\\omega})$ (đúng là $H(z)$ và $H(e^{j\\omega})$).</div>
<p>Bộ lọc này có đáp ứng biên độ $H_R(\\omega)$ và đáp ứng pha $\\theta(\\omega) = -2.5\\omega \\pm \\pi/2$. Do vậy bộ lọc này có trễ nhóm bằng hằng số và bằng $(N - 1)/2$. Do tại $\\omega = 0$ thì $H(\\omega) = 0$, bộ lọc FIR loại 4 thích hợp cho thiết kế bộ lọc thông dải và thông cao, không thích hợp cho thông thấp và chắn dải.</p>
<div class="th-note">[Hình minh họa tr. 120: Ví dụ đồ thị đáp ứng biên độ của 4 loại bộ lọc FIR (Type I, II, III, IV) theo tần số chuẩn hóa.]</div>
<div class="th-def">
  <b>Tổng kết</b>
  <ul>
    <li>Bộ lọc FIR loại 2 không thích hợp cho thiết kế bộ lọc thông cao và chắn dải mà chỉ thích hợp cho bộ lọc thông thấp và bộ lọc thông dải.</li>
    <li>Bộ lọc FIR loại 3 thích hợp cho thiết kế bộ lọc thông dải, không thích hợp cho thông thấp, thông cao và chắn dải.</li>
    <li>Bộ lọc FIR loại 4 thích hợp cho thiết kế bộ lọc thông dải và thông cao, không thích hợp cho thông thấp và chắn dải.</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập</b><br/>
  <b>Bài tập 1.</b> Hãy chứng minh bộ lọc FIR loại 4 thích hợp cho thông dải và thông cao, không thích hợp cho thông thấp và chắn dải.<br/>
  <b>Bài tập 2.</b> Hãy xác định đáp ứng biên độ, đáp ứng pha và nhận xét đặc điểm của từng loại bộ lọc.
</div>

<h4>4.3.2. Tổng hợp bộ lọc FIR pha tuyến tính sử dụng phương pháp cửa sổ</h4>

<p><b>1. Phương pháp thiết kế bộ lọc FIR</b></p>
<p>Phương pháp thiết kế bộ lọc số FIR dùng cửa sổ được thực hiện như sau: đầu tiên chọn bộ lọc lý tưởng thích hợp. Vì là bộ lọc lý tưởng nên bộ lọc này không nhân quả và có đáp ứng xung chiều dài vô hạn. Để tạo ra bộ lọc FIR nhân quả thì tiếp theo hạn chế chiều dài đáp ứng xung, công việc này được thực hiện bằng cách nhân hàm đáp ứng xung của bộ lọc lý tưởng với một hàm cửa sổ. Hàm này được gọi là hàm cửa sổ vì hàm này chỉ có giá trị trong một khoảng thời gian nhất định (thường với $N$ mẫu đầu tiên từ thời điểm $0$ đến thời điểm $N - 1$) và bằng $0$ với các giá trị bên trái và bên phải của khoảng này.</p>
<p>Đầu tiên chọn bộ lọc thông thấp lý tưởng với tần số cắt $\\omega_c$. Bộ lọc này có thời gian trễ $\\alpha$ mẫu. Khi đó hàm đáp ứng tần số của bộ lọc sẽ là:</p>
$$H_d(\\omega) = \\begin{cases} 1 \\cdot e^{-j\\alpha\\omega}, & |\\omega| \\le \\omega_c \\\\ 0, & \\omega_c < |\\omega| \\le \\pi \\end{cases}$$
<p>Đáp ứng xung của bộ lọc $h_d(n)$:</p>
$$h_d(n) = \\mathcal{F}^{-1}\\{H_d(e^{j\\omega})\\} = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} H_d(e^{j\\omega})e^{j\\omega n}\\,d\\omega$$
<p>Bộ lọc lý tưởng có đáp ứng xung $h_d(n)$ chiều dài vô hạn. Vì vậy để có bộ lọc FIR từ $h_d(n)$, cần cắt $h_d(n)$ cả về hai phía. Để có bộ lọc FIR pha tuyến tính, nhân quả, đáp ứng xung $h(n)$ chiều dài $M$ ta cần thực hiện:</p>
$$h(n) = \\begin{cases} h_d(n), & 0 \\le n \\le M - 1 \\\\ 0, & n \\text{ còn lại} \\end{cases}$$
<p>Như vậy bộ lọc với đáp ứng xung $h(n)$ này sẽ thỏa mãn tính nhân quả và ổn định. Để đảm bảo bộ lọc FIR có pha tuyến tính thì $h(n)$ cần thỏa mãn tính đối xứng. Vì đáp ứng xung của bộ lọc lý tưởng đối xứng qua trục tung nên khi đó cần chọn thời gian trễ của bộ lọc lý tưởng $\\alpha = (M - 1)/2$.</p>
<p>Có thể coi việc cắt $h_d(n)$ cả về hai phía tương đương với việc nhân $h_d(n)$ với hàm $w(n)$, với $w(n) = 1$ trong khoảng được giữ lại và bằng $0$ ở hai phía.</p>
$$h(n) = h_d(n)\\cdot w(n) \\tag{4.3}$$
<p>Hàm $w(n)$ được gọi là hàm cửa sổ và vì hình dạng giống hình chữ nhật nên được gọi là cửa sổ chữ nhật. Phương trình của cửa sổ chữ nhật như sau:</p>
$$w(n) = \\begin{cases} 1, & 0 \\le n \\le M - 1 \\\\ 0, & n \\text{ còn lại} \\end{cases}$$
<p>Bây giờ chúng ta phân tích ảnh hưởng của thao tác nhân với hàm cửa sổ đến đáp ứng tần số của bộ lọc. Thao tác nhân tín hiệu trên miền thời gian sẽ trở thành thao tác tích chập trên miền tần số, do vậy:</p>
$$H(e^{j\\omega}) = H_d(e^{j\\omega}) * W(e^{j\\omega}) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} W(e^{j\\gamma})H_d(e^{j(\\omega - \\gamma)})\\,d\\gamma$$
<div class="th-note">[Hình minh họa tr. 123: Tích chập trên miền tần số giữa $H_d(e^{j\\omega})$ và $W(e^{j\\omega})$ tạo ra dải quá độ (bề rộng búp chính) và gợn sóng dải thông/dải chắn (chiều cao búp phụ).]</div>
<p>Với phổ của các hàm cửa sổ, chúng ta quan tâm đến hai thông số chính, đó là độ rộng của búp chính và chiều cao cực đại của búp phụ.</p>
<p><b>Nhận xét</b></p>
<ul>
  <li>Cửa sổ chữ nhật có chiều dài hữu hạn $M$ nên búp sóng chính có bề rộng tỷ lệ với $1/M$, các búp phụ có chiều cao nhỏ hơn búp chính.</li>
  <li>Búp sóng chính tạo ra dải quá độ. Bề rộng búp chính quyết định độ rộng dải quá độ.</li>
  <li>Các búp phụ tạo ra các gợn sóng có dạng giống nhau trong dải thông và dải chắn.</li>
</ul>
<p>Chúng ta phân tích chi tiết hơn hai tham số này của hàm cửa sổ chữ nhật. Đáp ứng tần số và đáp ứng biên độ:</p>
$$W(e^{j\\omega}) = \\left[\\frac{\\sin(\\omega M / 2)}{\\sin(\\omega / 2)}\\right]e^{-j\\omega\\frac{M-1}{2}} \\longrightarrow W_r(e^{j\\omega}) = \\frac{\\sin(\\omega M / 2)}{\\sin(\\omega / 2)}$$
<p>Đáp ứng biên độ $W_r(\\omega)$ có điểm không đầu tiên tại $\\omega = \\omega_1$:</p>
$$\\frac{\\omega_1 M}{2} = \\pi \\longrightarrow \\omega_1 = \\frac{2\\pi}{M}$$
<p>Do vậy bề rộng búp chính $\\Delta\\Omega = 2\\omega_1 = 4\\pi/M$.</p>
<p>Búp sóng phụ đầu tiên tại $\\omega = 3\\pi/M$ và có biên độ xấp xỉ bằng $2M/(3\\pi)$:</p>
$$\\left|W_r\\!\\left(\\omega = \\frac{3\\pi}{M}\\right)\\right| = \\left|\\frac{\\sin(3\\pi/2)}{\\sin(3\\pi/(2M))}\\right| \\approx \\frac{2M}{3\\pi}, \\qquad M \\gg 1$$
<p>Do vậy tỷ số biên độ đỉnh thứ cấp đầu tiên và đỉnh trung tâm (dB):</p>
$$\\lambda_R = 20\\log_{10}\\frac{2M/(3\\pi)}{M} \\approx -13\\,\\text{dB}$$
<p>Một cửa sổ sẽ được đặc trưng bởi hai tham số: bề rộng của búp sóng chính $\\Delta\\Omega$ và $\\lambda_R$. Với cửa sổ chữ nhật, $\\Delta\\Omega = 4\\pi/M$, $\\lambda_R = -13\\,\\text{dB}$.</p>
<p><b>Nhận xét:</b></p>
<ul>
  <li>So sánh với biên độ búp chính bằng $M$, biên độ búp phụ $\\frac{2}{3\\pi} \\approx 21.22\\%$ biên độ búp chính.</li>
  <li>Đáp ứng biên độ tích luỹ có biên độ búp phụ đầu tiên ở mức $21\\,\\text{dB}$, độ suy giảm dải chắn là $21\\,\\text{dB}$ không phụ thuộc vào $M$.</li>
  <li>Sử dụng độ suy giảm cực tiểu trong dải chắn, có thể tính chính xác độ rộng dải quá độ:</li>
</ul>
$$\\omega_S - \\omega_{P_1} = \\frac{1.8\\pi}{M} \\tag{4.4}$$
<p>Giá trị này bằng khoảng một nửa độ rộng xấp xỉ $4\\pi/M$.</p>

<p><b>2. Một số cửa sổ thường dùng</b></p>
<p><b>Cửa sổ Bartlett (tam giác)</b></p>
<p>Tuy cửa sổ chữ nhật là cửa sổ đơn giản nhất nhưng lại chất lượng không tốt về độ suy giảm trong dải chắn (đặc trưng bởi $\\lambda_R$). Vì vậy một số cửa sổ khác đã được đề xuất để giảm thông số này. Cửa sổ đầu tiên là Cửa sổ Bartlett, cửa sổ này còn gọi là cửa sổ tam giác vì hình dạng của cửa sổ giống hình tam giác.</p>
$$w(n) = \\begin{cases} \\dfrac{2n}{M - 1}, & 0 \\le n \\le \\dfrac{M - 1}{2} \\\\ 2 - \\dfrac{2n}{M - 1}, & \\dfrac{M - 1}{2} \\le n \\le M - 1 \\\\ 0, & \\text{otherwise} \\end{cases}$$

<p><b>Cửa sổ Hanning</b></p>
$$w(n) = \\begin{cases} 0.5\\left[1 - \\cos\\!\\left(\\dfrac{2\\pi n}{M - 1}\\right)\\right], & 0 \\le n \\le M - 1 \\\\ 0, & \\text{otherwise} \\end{cases}$$

<p><b>Cửa sổ Hamming</b></p>
$$w(n) = \\begin{cases} 0.54 - 0.46\\cos\\!\\left(\\dfrac{2\\pi n}{M - 1}\\right), & 0 \\le n \\le M - 1 \\\\ 0, & \\text{otherwise} \\end{cases}$$

<p><b>Cửa sổ Blackman</b></p>
$$w(n) = \\begin{cases} 0.42 - 0.5\\cos\\!\\left(\\dfrac{2\\pi n}{M - 1}\\right) + 0.08\\cos\\!\\left(\\dfrac{4\\pi n}{M - 1}\\right), & 0 \\le n \\le M - 1 \\\\ 0, & \\text{otherwise} \\end{cases}$$

<p><b>Thông số kỹ thuật của các cửa sổ</b></p>
<p>Bảng sau mô tả thông số kỹ thuật của các loại cửa sổ.</p>
<table class="fc-table">
  <thead><tr><th>Loại cửa sổ</th><th>Bề rộng của búp sóng chính $\\Delta\\Omega$</th><th>Tỷ số biên độ đỉnh thứ cấp đầu tiên và đỉnh trung tâm $\\lambda_R$</th></tr></thead>
  <tbody>
    <tr><td>Cửa sổ chữ nhật</td><td>$4\\pi/M$</td><td>$-13\\,\\text{dB}$</td></tr>
    <tr><td>Cửa sổ tam giác</td><td>$8\\pi/M$</td><td>$-26\\,\\text{dB}$</td></tr>
    <tr><td>Cửa sổ Hanning</td><td>$8\\pi/M$</td><td>$-32\\,\\text{dB}$</td></tr>
    <tr><td>Cửa sổ Hamming</td><td>$8\\pi/M$</td><td>$-43\\,\\text{dB}$</td></tr>
    <tr><td>Cửa sổ Blackman</td><td>$12\\pi/M$</td><td>$-57\\,\\text{dB}$</td></tr>
  </tbody>
</table>
<p>Nhận thấy cửa sổ chữ nhật mặc dù cho bề rộng của búp sóng chính $\\Delta\\Omega$ nhỏ nhất nhưng có tỷ số biên độ đỉnh thứ cấp đầu tiên và đỉnh trung tâm $\\lambda_R$ rất lớn. Trong khi đó cửa sổ Blackman lại cho $\\lambda_R$ nhỏ nhất nhưng $\\Delta\\Omega$ lại lớn nhất. Trong các cửa sổ còn lại, cửa sổ Hamming cho $\\lambda_R$ nhỏ nhất. Vì vậy cửa sổ Hamming được sử dụng phổ biến trong các ứng dụng thực tế.</p>
<div class="th-def">
  <b>Tổng kết</b>
  <ul>
    <li>Thiết kế các bộ lọc số FIR bằng phương pháp cửa sổ từ bộ lọc số lý tưởng.</li>
    <li>Mỗi cửa sổ được đặc trưng bởi hai tham số: bề rộng của búp sóng chính $\\Delta\\Omega$ và tỷ số biên độ đỉnh thứ cấp đầu tiên và đỉnh trung tâm $\\lambda_R$.</li>
    <li>Trong số các loại cửa sổ, cửa sổ chữ nhật tuy đơn giản nhất nhưng lại chất lượng kém nhất về độ suy giảm trong dải chắn.</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập</b><br/>
  <b>Bài tập 1.</b> Thiết kế bộ lọc thông dải có các tham số:
  <ul>
    <li>Tần số cắt dưới: $\\omega_{1s} = 0.2\\pi$, $A_s = 60\\,\\text{dB}$.</li>
    <li>Tần số thông dưới: $\\omega_{1p} = 0.35\\pi$, $R_p = 1\\,\\text{dB}$.</li>
    <li>Tần số thông trên: $\\omega_{2p} = 0.65\\pi$, $R_p = 1\\,\\text{dB}$.</li>
    <li>Tần số cắt trên: $\\omega_{2s} = 0.8\\pi$, $A_s = 60\\,\\text{dB}$.</li>
  </ul>
  <b>Hướng dẫn thiết kế bộ lọc thông dải:</b>
  <ul>
    <li>Có 2 dải quá độ: $\\Delta\\omega_1 = \\omega_{1p} - \\omega_{1s}$, $\\Delta\\omega_2 = \\omega_{2p} - \\omega_{2s}$ (lưu ý độ lớn $|\\omega_{2s} - \\omega_{2p}|$).</li>
    <li>Chọn hai dải này như sau: $\\Delta\\omega_1 = \\Delta\\omega_2 = \\Delta$.</li>
    <li>Sử dụng cửa sổ Blackman.</li>
    <li>Dùng 2 bộ lọc thông thấp lý tưởng tạo ra (2 bộ lọc này có cùng đáp ứng pha).</li>
  </ul>
  <b>Bài tập 2.</b> Thiết kế bộ lọc thông thấp FIR có các tham số sau:
  $$\\omega_p = 0.2\\pi, \\quad R_p = 0.25\\,\\text{dB}, \\quad \\omega_s = 0.3\\pi, \\quad A_s = 50\\,\\text{dB}$$
</div>
      `,
      svg: null
    },
    {
      heading: "4.4. Bộ lọc số IIR",
      bodyHtml: `
<h4>4.4.1. Đặc điểm của bộ lọc số IIR</h4>
<p>Một hệ thống số tổng quát có hàm đáp ứng xung $h(n)$, với tín hiệu vào $x(n)$ thì tín hiệu ra $y(n)$ được tính theo phương trình sau:</p>
$$y(n) = h(n) * x(n) = \\sum_{m=-\\infty}^{\\infty} h(m)x(n - m) = x(n) * h(n) = \\sum_{m=-\\infty}^{\\infty} x(m)h(n - m)$$
<p>Các hệ thống số thường được biểu diễn bởi phương trình sai phân tuyến tính hệ số hằng.</p>
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{r=0}^{M} b_r x(n - r)$$
<p>Các hệ thống này thỏa mãn tính chất tuyến tính bất biến, vì vậy được đặc trưng trên miền thời gian bằng hàm đáp ứng xung $h(n)$. Khi đó với tác động $x(n)$, hệ thống sẽ tạo ra đáp ứng $y(n) = h(n) * x(n)$.</p>
<p>Hệ thống này có hàm truyền $H(Z)$:</p>
$$H(Z) = ZT[h(n)] = \\frac{Y(Z)}{X(Z)} = \\frac{\\sum_{r=0}^{M} b_r Z^{-r}}{\\sum_{k=0}^{N} a_k Z^{-k}}$$
<p>Và đáp ứng tần số $H(\\omega)$:</p>
$$H(e^{j\\omega}) = \\frac{Y(e^{j\\omega})}{X(e^{j\\omega})} = \\frac{\\sum_{r=0}^{M} b_r e^{-j\\omega r}}{\\sum_{k=0}^{N} a_k e^{-j\\omega k}}$$
<p>Trên miền tần số: $Y(e^{j\\omega}) = H(e^{j\\omega})\\cdot X(e^{j\\omega})$.</p>
<p>Bộ lọc số IIR có đáp ứng xung dài vô hạn nên có thể phù hợp với bộ lọc tương tự trong đó đáp ứng xung thường dài vô hạn. Vì vậy, kỹ thuật cơ bản thiết kế bộ lọc số IIR là thiết kế bộ lọc tương tự với cùng tính năng trước, sau đó biến đổi bộ lọc tương tự thành bộ lọc số.</p>
<div class="th-note">[Sơ đồ quy trình thiết kế IIR tr. 129: Thiết kế bộ lọc thông thấp tương tự → Biến đổi bộ lọc $s \\to z$ → Biến đổi dải tần số $z \\to z$.]</div>
<p>Như chúng ta đã thấy ở bài học trước, các bộ lọc số như bộ lọc thông cao, thông dải hay chắn dải có thể suy ra từ các bộ lọc thông thấp. Vì vậy chương này sẽ tập trung mô tả phương pháp thiết kế bộ lọc IIR thông thấp từ các bộ lọc tương tự thông thấp.</p>

<h4>4.4.2. Một số độ đo với tín hiệu analog</h4>
<p><b>1. Chuẩn của tín hiệu tương tự (analog)</b></p>
<p>Đặc trưng nào của tín hiệu có thể dùng để so sánh, đánh giá một tín hiệu lớn hay nhỏ hơn so với một tín hiệu khác?</p>
<p>Chuẩn tín hiệu bậc $p$:</p>
$$\\|x(t)\\|_p = \\left[\\int |x(t)|^p\\,dt\\right]^{1/p}$$
<p>Một số giá trị thông dụng:</p>
<ul>
  <li>Chuẩn vô cùng: Biên độ lớn nhất $\\|x\\|_\\infty = \\max_t |x(t)|$.</li>
  <li>Chuẩn bậc 1: Diện tích giữa tín hiệu và trục hoành $A = \\|x\\|_1 = \\int_{-\\infty}^{\\infty} |x(t)|\\,dt$.</li>
  <li>Chuẩn bậc 2: Bình phương của năng lượng tín hiệu:</li>
</ul>
$$E = \\int_{-\\infty}^{\\infty} x(t)^2\\,dt = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\|x(t)\\|_2^2$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 130):</b> Câu mô tả ghi “Bình phương của năng lượng tín hiệu”, thực chất theo đúng công thức là năng lượng bằng <i>bình phương của chuẩn bậc 2</i> ($E = \\|x(t)\\|_2^2$).</div>

<p><b>2. Công suất của tín hiệu</b></p>
<p>Công suất là trung bình của năng lượng theo thời gian.</p>
$$P = \\lim_{T \\to \\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} x(t)^2\\,dt = \\lim_{T \\to \\infty} \\frac{1}{T}\\int_{-T/2}^{T/2} |x(t)|^2\\,dt$$
<p>Tín hiệu năng lượng: khi và chỉ khi $0 < E < \\infty$ (do đó $P = 0$).</p>

<h4>4.4.3. Hệ thống analog</h4>
<p>Hệ thống tương tự được biểu diễn tổng quát ở hình này.</p>
<div class="th-note">[Sơ đồ khối hệ thống analog tr. 131: tín hiệu vào $x_a(t)$ đi qua hệ thống $h_a(t)$ cho đầu ra $y_a(t)$.]</div>
<p>Trong đó:</p>
<ul>
  <li>$x_a(t)$ là tín hiệu vào, còn được gọi là kích thích.</li>
  <li>$y_a(t)$ là tín hiệu ra, còn được gọi là đáp ứng.</li>
  <li>$h_a(t)$ là đáp ứng xung của hệ thống, là đáp ứng của hệ thống khi có kích thích là xung đơn vị.</li>
</ul>
$$y_a(t) = x_a(t) * h_a(t) = \\int_{-\\infty}^{\\infty} x_a(\\tau)\\cdot h_a(t - \\tau)\\,d\\tau$$
<p>Trên miền thời gian, hệ thống tương tự được mô tả bởi phương trình vi phân sau:</p>
$$\\sum_{k=0}^{N} c_k \\frac{d^k y_a(t)}{dt^k} = \\sum_{r=0}^{M} d_r \\frac{d^r x_a(t)}{dt^r}$$
<p>Việc giải phương trình vi phân thường phức tạp nên chúng ta sử dụng phép biến đổi Laplace để chuyển từ phương trình vi phân thành phương trình đại số. Biến đổi Laplace 2 vế của phương trình trên ta thu được:</p>
$$\\sum_{k=0}^{N} c_k \\cdot s^k \\cdot Y(s) = \\sum_{r=0}^{M} d_r \\cdot s^r \\cdot X(s)$$
<p>Trong đó: $X(s)$ và $Y(s)$ là ảnh Laplace của $x(t)$ và $y(t)$. Từ đó hàm truyền đạt $H(s)$:</p>
$$H(s) = \\frac{Y(s)}{X(s)} = \\frac{\\sum_{r=0}^{M} d_r \\cdot s^r}{\\sum_{k=0}^{N} c_k \\cdot s^k} = \\frac{d_M}{c_N}\\cdot\\frac{\\prod_{r=1}^{M} (s - s_{0r})}{\\prod_{k=1}^{N} (s - s_{pk})}$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 132):</b> Dạng tích trên trang in bị thiếu hệ số tỉ lệ $H_0 = d_M / c_N$ phía trước phân thức.</div>
<p>Các nghiệm $s_{pk}$ của đa thức mẫu số của $H(s)$ được gọi là các điểm cực của hệ thống. Các nghiệm $s_{0r}$ của đa thức tử số của $H(s)$ được gọi là các điểm không của hệ thống.</p>
<p>Hàm $H(s)$ cũng chính là ảnh Laplace của $h_a(t)$:</p>
$$H(s) = \\int_{-\\infty}^{\\infty} h_a(t)\\cdot e^{-st}\\,dt$$

<h4>4.4.4. Thiết kế bộ lọc IIR từ bộ lọc analog bằng phương pháp bất biến xung</h4>
<p>Bây giờ chúng ta tìm hiểu phương pháp bất biến xung để chuyển đổi từ hệ thống tương tự sang hệ thống số. Ý tưởng của phương pháp này là: lấy mẫu đáp ứng xung $h(t)$ của bộ lọc tương tự thành $h(n\\cdot T_s)$, rồi chuẩn hóa bởi chu kỳ lấy mẫu $T_s$ để thu được $h(n)$. Như vậy hình dạng của $h(n)$ và $h(t)$ là như nhau, chỉ khác ở chỗ $h(t)$ là liên tục, còn $h(n)$ là rời rạc.</p>
<p>Đầu tiên, với bộ lọc tương tự đã có, xác định $H(s)$ và sử dụng biến đổi ngược Laplace để thu được $h_a(t)$:</p>
$$H(s) = \\sum_{k=1}^{N} \\frac{A_k}{s - s_{pk}} \\implies h_a(t) = \\sum_{k=1}^{N} A_k e^{s_{pk} t}u(t)$$
<p>Lấy mẫu $h_a(t)$ với chu kỳ lấy mẫu $T_s$:</p>
$$h(n\\cdot T_s) = \\sum_{k=1}^{N} A_k e^{s_{pk} n T_s}u(n\\cdot T_s)$$
<p>Lấy biến đổi Z, thu được hàm truyền đạt:</p>
$$H(z) = \\sum_{k=1}^{N} \\frac{A_k}{1 - e^{s_{pk} T_s}z^{-1}}$$

<h4>4.4.5. Các bộ lọc tương tự phổ biến</h4>
<p><b>Bộ lọc Butterworth</b></p>
<p>Bộ lọc tương tự Butterworth có đáp ứng tần số chuẩn hóa là:</p>
$$|H(\\omega)| = \\frac{1}{\\sqrt{1 + \\omega^{2n}}}$$
<p>Trong đó $n$ được gọi là bậc của bộ lọc, $n$ càng lớn thì bộ lọc càng gần bộ lọc lý tưởng.</p>

<p><b>Bộ lọc Chebyshev loại I</b></p>
<p>Bộ lọc Chebyshev loại I là bộ lọc có đáp ứng biên độ gợn sóng ở dải thông và giảm đơn điệu ở dải chắn. Đáp ứng biên độ của bộ lọc Chebyshev loại I là:</p>
$$|H(\\omega)| = \\frac{1}{\\sqrt{1 + \\varepsilon^2 T_n^2(\\omega)}}$$
<p>Trong đó:</p>
<ul>
  <li>$T_n$ là ký hiệu của đa thức Chebyshev.</li>
  <li>$\\varepsilon$ là tham số xác định biên độ gợn sóng ở dải thông, có quan hệ với $\\delta_1$ theo công thức:</li>
</ul>
$$\\frac{1}{\\sqrt{1 + \\varepsilon^2}} = 1 - \\delta_1$$

<p><b>Bộ lọc Chebyshev loại II</b></p>
<p>Bộ lọc Chebyshev loại II là bộ lọc có đáp ứng biên độ gợn sóng ở dải chắn và giảm đơn điệu ở dải thông với đáp ứng biên độ được mô tả bởi công thức sau:</p>
$$|H(\\omega)| = \\frac{1}{\\sqrt{1 + \\varepsilon^2 \\left[\\dfrac{T_n(\\omega_s / \\omega_p)}{T_n(\\omega_s / \\omega)}\\right]^2}}$$
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 134):</b> Bản in ghi tử số là $T_n(\\omega_s)$ (đúng là $T_n(\\omega_s / \\omega_p)$) và mẫu số là $T_n(\\omega_s / \\omega_p)$ (đúng là $T_n(\\omega_s / \\omega)$).</div>

<h4>4.4.6. Tổng kết</h4>
<div class="th-def">
  <ul>
    <li>Phương pháp tổng hợp bộ lọc số IIR được sử dụng phổ biến nhất là chuyển từ thiết kế bộ lọc tương tự sang bộ lọc số.</li>
    <li>Phương pháp bất biến xung thực hiện lấy mẫu đáp ứng xung $h_a(t)$ của bộ lọc tương tự để tạo ra đáp ứng xung $h(n)$, từ đó tìm được hàm truyền $H(Z)$.</li>
    <li>Các bộ lọc tương tự Butterworth và Chebyshev được sử dụng phổ biến.</li>
  </ul>
</div>

<h4>4.4.7. Bài tập</h4>
<div class="th-def">
  <b>Bài tập 1.</b> Một bộ lọc số IIR nhân quả biểu diễn bằng phương trình sai phân:
  $$y(n) + 2\\cdot y(n - 1) = x(n) - x(n - 1)$$
  Hãy xác định đáp ứng biên độ và đáp ứng pha của bộ lọc này.
</div>
<div class="th-note"><b>Lưu ý về tính ổn định (Bài tập 1):</b> Với hệ nhân quả, phương trình cho điểm cực $z = -2$ nằm ngoài đường tròn đơn vị ($|-2| > 1$), nên hệ <b>không ổn định BIBO</b>; do đó biểu thức $H(e^{j\\omega})$ chỉ mang ý nghĩa hình thức và DTFT không hội tụ chặt.</div>
<div class="th-def">
  <b>Bài tập 2.</b> Cho bộ lọc tương tự có hàm truyền đạt:
  $$H(s) = \\frac{1}{(s + 1)(s + 2)} \\tag{4.5}$$
  Hãy tìm hàm truyền đạt $H(Z)$ và vẽ sơ đồ thực hiện bộ lọc số tương ứng bằng phương pháp bất biến xung.
</div>
<div class="th-def">
  <b>Bài tập 3.</b> Cho các chỉ tiêu kỹ thuật của bộ lọc số thông thấp như sau:
  $$\\delta_1 = \\delta_2 = 0.1; \\quad \\omega_s = 0.2\\pi \\text{ và } \\omega_p = 0.1\\pi$$
  Hãy tổng hợp bộ lọc số thông thấp từ bộ lọc tương tự thông thấp Butterworth bằng phương pháp bất biến xung.
</div>
      `,
      svg: null
    }
  ],
  examTraps: [
    "<b>Điểm không ép của 4 loại FIR pha tuyến tính:</b> Loại II ($N$ chẵn, đối xứng) luôn có $H(\\pi) = 0$ (không dùng cho thông cao/chắn dải); Loại III ($N$ lẻ, phản đối xứng) có $H(0) = H(\\pi) = 0$; Loại IV ($N$ chẵn, phản đối xứng) có $H(0) = 0$ (không dùng cho thông thấp/chắn dải).",
    "<b>Độ trễ nhóm FIR pha tuyến tính:</b> Hằng số $\\tau(\\omega) = \\alpha = \\dfrac{N - 1}{2}$ mẫu (với $N$ là chiều dài đáp ứng xung $h(n)$); nhầm lẫn giữa bậc lọc $M = N - 1$ và chiều dài $N$ sẽ dẫn đến sai lệch $0.5$ mẫu.",
    "<b>Ngưỡng suy giảm dải chắn $A_s$ của các hàm cửa sổ:</b> Rectangular $\\approx 21\\,\\text{dB}$, Bartlett $\\approx 25\\,\\text{dB}$, Hanning $\\approx 44\\,\\text{dB}$, Hamming $\\approx 53\\,\\text{dB}$, Blackman $\\approx 74\\,\\text{dB}$. Phải chọn cửa sổ có $A_s$ đạt tối thiểu yêu cầu trước khi tính chiều dài $N$ theo bề rộng dải chuyển tiếp $\\Delta\\omega$.",
    "<b>Phương pháp bất biến xung (IIR):</b> Luôn gặp hiện tượng chồng phổ (aliasing) nếu bộ lọc tương tự chưa giới hạn băng tần tốt, và chú ý quy tắc nhân/chuẩn hóa theo chu kỳ lấy mẫu $T_s$ cũng như phân biệt công thức $H(z) = \\sum \\dfrac{A_k}{1 - e^{s_{pk}T_s}z^{-1}}$.",
    "<b>So sánh bộ lọc tương tự Butterworth vs Chebyshev I/II:</b> Butterworth đơn điệu ở cả hai dải; Chebyshev loại I gợn sóng ở dải thông, đơn điệu ở dải chắn; Chebyshev loại II đơn điệu ở dải thông, gợn sóng ở dải chắn."
  ]
});
