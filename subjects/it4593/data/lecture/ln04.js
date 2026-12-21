window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 4,
  title: "Không gian tín hiệu",
  slide: "Lec04.1",
  pages: "tr. 59–72",
  summary: "Trong lĩnh vực truyền thông kỹ thuật số, việc truyền tải thông tin chính xác và hiệu quả đóng vai trò then chốt. Sau khi tìm hiểu về hệ thống truyền thông và các phương pháp biểu diễn tín hiệu, bài toán tiếp theo cần giải quyết chính là nhận dạng tín hiệu ở phía thu. Bài toán này có liên quan mật thiết với Lý thuyết ra quyết định, bởi vì tín hiệu nhận được ở đầu thu thường bị ảnh hưởng bởi nhiễu trong quá trình truyền dẫn. Chương này tập trung vào việc phân tích và biểu diễn tín hiệu trong không gian tín hiệu để giải quyết bài toán nhận dạng tín hiệu. Thay vì xử lý trực tiếp trên dạng sóng phức tạp, chúng ta sẽ đơn giản hóa bằng cách biểu diễn tín hiệu dưới dạng vector trong không gian Euclid.",
  sections: [
    {
      heading: "4.1 Quá trình ngẫu nhiên có tính ergodic",
      bodyHtml: `
<p>Quá trình ngẫu nhiên về cơ bản là chuỗi các biến ngẫu nhiên theo thời gian và một quá trình ngẫu nhiên được gọi là có tính chất ergodic nếu các đặc trưng thống kê của nó có thể suy ra được từ một chuỗi các mẫu đủ dài của nó. Hay nói cách khác, giá trị trung bình theo thời gian của quá trình ngẫu nhiên sẽ bằng giá trị trung bình của tất cả các mẫu tại một thời điểm cụ thể. Để hiểu rõ hơn, xem xét một quá trình ngẫu nhiên gồm nhiều biến $\\{x_1(t), x_2(t), \\ldots, x_n(t), \\ldots\\}$ như Hình 4.1. Nếu $x_n(t)$ là giá trị của mẫu thứ $n$ tại thời điểm $t$, ta định nghĩa giá trị trung bình theo một khoảng thời gian $T$ của quá trình ngẫu nhiên là:</p>
$$\\bar{X}_{nT} = \\frac{1}{T} \\int_0^T x_n(t)\\,dt. \\tag{4.1}$$
<p>Giá trị trung bình chính xác của $x_n(t)$ theo thời gian được tính như sau</p>
$$\\bar{X}_n = \\lim_{T \\to \\infty} \\bar{X}_{nT}. \\tag{4.2}$$

<div class="th-note">
<b>[Hình 4.1]</b> Quá trình ngẫu nhiên có tính chất ergodic. Minh họa nhiều thực hiện (mẫu) $x_1(t), x_2(t), x_3(t), x_4(t), x_5(t), \\ldots, x_n(t)$ theo thời gian $t$: giá trị trung bình theo thời gian $\\bar{X}_{nT} = \\frac{1}{T} \\int_0^T x_n(t)\\,dt$ với $\\bar{X}_n = \\lim_{T \\to \\infty} \\bar{X}_{nT}$, và giá trị trung bình tập hợp tại một thời điểm $t$ là $\\bar{X}_N = \\frac{1}{N} \\sum_{n=1}^{N} x_n(t)$ (có thể phụ thuộc vào $t$) với $\\bar{X} = \\lim_{N \\to \\infty} \\bar{X}_N$.
</div>

<p>Tiếp theo, chúng ta định nghĩa giá trị trung bình của $N$ mẫu trong quá trình $X(t) = \\{x_1(t), x_2(t), \\ldots, x_n(t), \\ldots\\}$ tại một thời điểm $t$ như sau</p>
$$\\bar{X}_N = \\frac{1}{N} \\sum_{n=1}^{N} x_n(t). \\tag{4.3}$$
<p>Sau đó, giá trị trung bình của tất cả các mẫu tại một thời điểm $t$ được xác định</p>
$$\\bar{X} = \\lim_{N \\to \\infty} \\bar{X}_N. \\tag{4.4}$$
<p>Như vậy, $X(t)$ là quá trình ngẫu nhiên ergodic nếu $\\bar{X} = \\bar{X}_n$. Trong xử lý tín hiệu và hệ thống truyền thông, tính chất ergodic của quá trình ngẫu nhiên giữ vai trò then chốt vì cho phép ước lượng các đặc trưng thống kê như trung bình, phương sai và hàm tương quan chỉ từ một mẫu duy nhất của tín hiệu theo thời gian $x_n(t)$. Điều này đặc biệt quan trọng trong thực tiễn, khi không thể quan sát đồng thời nhiều biến ngẫu nhiên độc lập của cả quá trình. Việc giả định ergodicity giúp đơn giản hóa phân tích và thiết kế các hệ thống xử lý tín hiệu, đặc biệt trong các ứng dụng như lọc thích nghi, phân tích phổ công suất và mô hình hóa chuỗi thời gian. Nhờ đó, các tham số thống kê có thể được ước lượng trực tiếp từ dữ liệu quan sát, làm tăng hiệu quả và tính khả thi trong triển khai hệ thống thực.</p>
`,
      svg: null
    },
    {
      heading: "4.2 Kênh truyền thông",
      bodyHtml: `
<p>Trong mô hình truyền thông, ban đầu có một chuỗi dữ liệu nhị phân đi vào bộ phát dưới dạng $\\mathbf{u}_T$, sau đó nó được chuyển thành dạng sóng $s(t)$ và sẽ tiếp tục được truyền qua kênh để đi đến bộ thu. Dựa trên kết quả nhận được, bộ thu giải mã tín hiệu với kỳ vọng sẽ khôi phục lại chính xác chuỗi dữ liệu ban đầu $\\mathbf{u}_T$. Tuy nhiên, quá trình này trong thực tế gặp nhiều thách thức do ảnh hưởng của nhiễu từ môi trường xung quanh phát sinh trong quá trình truyền dẫn. Chúng ta xem xét mô hình kênh nhiễu trắng theo phân phối Gaussian và có tính cộng (additive white Gaussian noise - AWGN) như minh họa trong Hình 4.2.</p>

<div class="th-note">
<b>[Hình 4.2]</b> Tính cộng của mô hình kênh AWGN: Dữ liệu nhị phân đầu vào $\\to$ Bộ phát (Modulator) $\\to$ Kênh truyền AWGN (phép cộng <code>+</code> với nhiễu) $\\to$ Bộ lọc thu (Receiver Filter) $\\to$ Bộ gán nhãn nhị phân (Decision Device) $\\to$ Dữ liệu nhị phân thu được.
</div>

<p>Về bản chất, mô hình AWGN biểu diễn toán học nhiễu có trong kênh và tại đầu thu. Sau khi xây dựng được mô hình toán học của kênh thì khi nhận được tín hiệu thu, hệ thống sẽ có khả năng dự đoán đặc điểm của tín hiệu đầu ra dựa trên tín hiệu nhận được. Mô hình kênh AWGN có những đặc tính sau:</p>
<ol>
  <li>Tính tuyến tính và bất biến theo thời gian;</li>
  <li>Đáp ứng tần số lý tưởng $H(f) = 1$ (không gây ra suy hao của môi trường truyền dẫn như khoảng cách, vật chắn);</li>
  <li>Nhiễu Gaussian có tính cộng $n(t)$, tức là tín hiệu đầu ra $r(t)$ sẽ là tổng của tín hiệu đầu vào $s(t)$ và tạp âm $n(t)$.</li>
</ol>
<p>Nhiễu Gaussian $n(t)$ là quá trình ngẫu nhiên có tính ergodic. Mỗi biến ngẫu nhiên cũng tuân theo phân phối Gaussian với giá trị kỳ vọng $\\mu = 0$. Mật độ công suất phổ tín hiệu là hằng số $G_n(f) = N_0/2$ như Hình 4.3 với $N_0 = kT$, trong đó $k = 1.38 \\times 10^{-23}$ là hằng số Boltzmann và $T$ là nhiệt độ Kelvin. Hay nói cách khác, đối với mọi tần số thì cường độ của nhiễu là không đổi.</p>

<div class="th-note">
<b>[Hình 4.3]</b> Mật độ công suất phổ tín hiệu bằng hằng số: Đồ thị $G_n(f)$ theo tần số $f$ là một đường nằm ngang có độ cao không đổi bằng $N_0/2$ trên mọi tần số.
</div>

<div class="th-thm">
<b>Định lý giới hạn trung tâm (Central Limit Theorem):</b> Mặc dù các biến ngẫu nhiên về bản chất là không thể đoán định được giá trị nhưng nó lại thường tuân theo một số phân phối xác suất nào đó. Định lý giới hạn trung tâm phát biểu rằng: <i>"Nếu ta có một tập hợp $N$ các biến ngẫu nhiên độc lập thống kê với nhau và có phân phối xác suất giống nhau thì tổng của chúng sẽ tuân theo phân phối Gauss khi $N$ tiến đến vô cùng."</i>
</div>

<p>Quay trở lại hệ thống, có thể thấy rằng nhiễu là tổng hợp của nhiễu từ nhiều nguồn khác nhau đến từ các thiết bị và môi trường với giả sử chúng là các biến ngẫu nhiên độc lập thống kê với nhau, nhưng để sử dụng định lý giới hạn trung tâm thì cần phải có thêm điều kiện thứ hai là các biến ngẫu nhiên này phải tuân theo cùng một phân phối. Tuy nhiên, điều này là chưa thể chắc chắn nhưng vẫn có thể chấp nhận được.</p>
<p>Tại đầu thu, thiết bị nhận được $r(t)$ và muốn khôi phục chuỗi dữ liệu nhị phân ban đầu $\\mathbf{u}_T$. Quá trình khôi phục này sẽ được chia thành 2 bước chính: đầu tiên, khi nhận được $r(t)$, hệ thống phải khôi phục lại $s(t)$ (đây chính là vấn đề khó). Sau đó, từ $s(t)$ sẽ chuyển đổi nó trở lại chuỗi nhị phân $\\mathbf{u}_T$ ban đầu (đây là bước khá đơn giản dựa vào gán nhãn nhị phân). Để giải quyết bước khôi phục lại tín hiệu $s(t)$, chúng ta cần xây dựng không gian tín hiệu.</p>
`,
      svg: null
    },
    {
      heading: "4.3 Cơ sở trực chuẩn",
      bodyHtml: `
<p>Từ chùm tín hiệu $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$, ta sẽ xây dựng cơ sở trực chuẩn $B$, sau đó sẽ thực hiện xử lý trên không gian tín hiệu $S$ sinh bởi $B$. Mỗi tín hiệu thuộc $S$ có thể được biểu diễn là một tổ hợp tuyến tính của các thành phần cơ sở.</p>
<div class="th-def">
<b>Định nghĩa cơ sở trực chuẩn:</b> Từ chùm tín hiệu $M$, chúng ta sẽ định nghĩa cơ sở trực chuẩn như sau:
$$B = \\{b_1(t), \\ldots, b_j(t), \\ldots, b_d(t)\\}, \\quad d \\leq m, \\tag{4.5}$$
với $b_j(t)$, $\\forall j \\in \\{1, \\ldots, d\\}$ là véc-tơ cơ sở. Các vector trong cơ sở trực chuẩn đôi một vuông góc nhau (tích phân trong một chu kỳ của tích 2 phần tử bất kỳ $b_i(t)$ và $b_j(t)$ có giá trị bằng $0$ với mọi $j \\neq i$), tức là:
$$\\int_0^T b_j(t) b_i(t)\\,dt = 0, \\quad \\forall j \\neq i. \\tag{4.6}$$
Bên cạnh đó, mỗi véc-tơ cơ sở $b_j(t)$ sẽ có năng lượng đơn vị, nghĩa là:
$$E\\{b_j(t)\\} = \\int_0^T b_j^2(t)\\,dt = 1. \\tag{4.7}$$
</div>
<p>Lưu ý, số phần tử của cơ sở trực chuẩn $B$ là nhỏ nhất đủ để biểu diễn mỗi tín hiệu của $M$. Cụ thể, $s_i(t)$ là một tổ hợp tuyến tính các phần tử trong cơ sở trực chuẩn:</p>
$$s_i(t) = \\sum_{j=1}^{d} s_{ij} b_j(t), \\quad s_{ij} \\in \\mathbb{R}. \\tag{4.8}$$
<p>Vậy từ chùm tín hiệu $M$ làm sao để có thể xây dựng được cơ sở trực chuẩn? Với các chùm tín hiệu đơn giản, hoàn toàn không khó để ta có thể xây dựng được $B$ một cách trực tiếp, nhưng trong các trường hợp với chùm tín hiệu đầu vào phức tạp hơn, một cách tổng quát, ta có thể sử dụng một thuật toán Gram-Schmidt.</p>
`,
      svg: null
    },
    {
      heading: "4.4 Thuật toán Gram-Schmidt",
      bodyHtml: `
<p>Từ chùm tín hiệu $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$, các bước để thực hiện thuật toán Gram-Schmidt như sau:</p>
<ul>
  <li><b>Bước 1:</b> Từ tín hiệu $s_1(t)$, tính versor (véc-tơ cơ bản) thứ nhất $b_1^*(t)$ như sau:
  $$b_1^*(t) = s_1(t). \\tag{4.9}$$
  Tuy nhiên, chúng ta cần đảm bảo rằng các versor của $B$ mang năng lượng đơn vị nên cần chuẩn hóa $b_1^*(t)$ theo năng lượng như sau:
  $$b_1(t) = \\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}}, \\tag{4.10}$$
  với $E\\{b_1^*(t)\\}$ tính tương tự (4.7). Điều này đảm bảo năng lượng đơn vị bởi vì:
  $$E\\{b_1(t)\\} = \\int_0^T b_1^2(t)\\,dt = \\int_0^T \\left(\\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}}\\right)^2 dt = \\frac{\\int_0^T (b_1^*(t))^2\\,dt}{E\\{b_1^*(t)\\}} = 1. \\tag{4.11}$$
  Lưu ý, nếu $b_1^*(t) = 0$ thì $b_1(t) = 0$ và chúng ta không đưa véc-tơ này vào trong cơ sở trực chuẩn.</li>

  <li><b>Bước 2:</b> Tiếp tục sử dụng tín hiệu $s_2(t)$ để tìm véc-tơ cơ bản thứ hai. Véc-tơ cơ bản này cần phải trực giao với véc-tơ cơ sở đã định nghĩa trước đó trong $B$ là $b_1(t)$. Vì vậy, ta tính phép chiếu của $s_2(t)$ lên véc-tơ cơ sở đầu tiên:
  $$s_{21} = \\int_0^T s_2(t) b_1(t)\\,dt. \\tag{4.12}$$
  Sau đó, ta định nghĩa sự sai khác (tính riêng biệt) về thông tin chứa trong $s_2(t)$ so với $b_1(t)$ như sau:
  $$b_2^*(t) = s_2(t) - s_{21} b_1(t). \\tag{4.13}$$
  Để đảm bảo $b_2(t)$ mang năng lượng đơn vị, tương tự như đối với $b_1(t)$, chúng ta cần chuẩn hóa theo năng lượng như sau:
  $$b_2(t) = \\frac{b_2^*(t)}{\\sqrt{E\\{b_2^*(t)\\}}}. \\tag{4.14}$$
  Lưu ý, nếu $b_2^*(t) = 0$ nghĩa là $s_2(t)$ tỷ lệ với $b_1(t)$ (hai véc-tơ phụ thuộc tuyến tính). Trong trường hợp này, $b_2(t) = 0$ và không có véc-tơ cơ sở mới nào được thêm vào $B$. Ngược lại, nếu $b_2^*(t) \\neq 0$, nghĩa là $s_2(t)$ chứa thông tin khác biệt so với $b_1(t)$. Điều này dẫn tới $b_2(t) \\neq 0$ và một véc-tơ cơ sở mới được thêm vào cơ sở trực chuẩn $B$.</li>

  <li><b>Bước thứ $i$:</b> Với tín hiệu $s_i(t)$, $3 \\leq i \\leq m$, ta tính phép chiếu lên các véc-tơ cơ sở trước đó như sau:
  $$s_{ij} = \\int_0^T s_i(t) b_j(t)\\,dt, \\quad 1 \\leq j \\leq i - 1, \\tag{4.15}$$
  với $i - 1$ hệ số $s_{ij}$ và sau đó tìm tính riêng biệt của véc-tơ $s_i(t)$ so với các véc-tơ cơ sở đã có trong cơ sở trực chuẩn:
  $$b_i^*(t) = s_i(t) - \\sum_{j=1}^{i-1} s_{ij} b_j(t). \\tag{4.16}$$
  Sau đó, chúng ta tiến hành chuẩn hóa véc-tơ cơ bản $b_i^*(t)$ như sau:
  $$b_i(t) = \\frac{b_i^*(t)}{\\sqrt{E\\{b_i^*(t)\\}}}. \\tag{4.17}$$
  Tương tự như quan sát trước đó, nếu $b_i^*(t) = 0$, $s_i(t)$ phụ thuộc tuyến tính với các véc-tơ cơ sở trước đó và $b_i(t) = 0$ không phải là véc-tơ cơ sở mới. Nếu $b_i^*(t) \\neq 0$, $s_i(t)$ chứa thông tin riêng so với cơ sở trực chuẩn hiện có và $b_i(t)$ là một véc-tơ cơ sở mới.</li>

  <li><b>Bước cuối cùng:</b> Chúng ta cần đảm bảo loại bỏ tất cả các véc-tơ $b_i(t) = 0$, $\\forall i$ và đánh lại chỉ số $i$ cho các véc-tơ cơ sở khác $0$. Từ đó, ta có cơ sở $B$ như định nghĩa trong (4.5).</li>
</ul>

<p>Thuật toán Gram-Schmidt trình bày ở đây thực hiện tìm mỗi véc-tơ trực giao và chuẩn hóa để tìm trực chuẩn. Chúng ta hoàn toàn có thể tách hai bước riêng biệt. Cụ thể, chúng ta tìm $d$ véc-tơ trực giao trước. Sau đó chuẩn hóa $d$ véc-tơ trực giao này để tìm cơ sở trực chuẩn $B$. Lưu ý, thuật toán trình bày ở đây chọn véc-tơ $s_1(t)$ là véc-tơ khởi tạo. Chúng ta hoàn toàn có thể chọn véc-tơ bất kỳ trong chùm tín hiệu $M$ để khởi tạo. Do đó, cơ sở trực chuẩn $B$ không là duy nhất.</p>

<details class="th-ex">
  <summary>Ví dụ 4.1: Xây dựng cơ sở trực chuẩn cho $M = \\{s_1(t) = +P_T(t), s_2(t) = -P_T(t)\\}$</summary>
  <div class="th-ex-body">
    <p>Cho chùm tín hiệu $M = \\{s_1(t) = +P_T(t), s_2(t) = -P_T(t)\\}$, chúng ta có thể xây dựng cơ sở trực chuẩn $B$ như sau:</p>
    <ul>
      <li><b>Bước 1:</b> Khởi tạo véc-tơ cơ bản đầu tiên $b_1^*(t) = s_1(t) = +P_T(t)$ và tính năng lượng của $b_1^*(t)$ như sau:
      $$E\\{b_1^*(t)\\} = \\int_0^T (P_T(t))^2\\,dt = T. \\tag{4.18}$$
      Sau đó véc-tơ cơ sở đầu tiên trong cơ sở trực chuẩn $B$ được xác định:
      $$b_1(t) = \\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}} = \\frac{P_T(t)}{\\sqrt{T}}. \\tag{4.19}$$</li>
      <li><b>Bước 2:</b> Thực hiện phép chiếu $s_2(t)$ lên véc-tơ $b_1(t)$, ta được:
      $$s_{21} = \\int_0^T s_2(t) b_1(t)\\,dt = \\int_0^T \\frac{-(P_T(t))^2}{\\sqrt{T}}\\,dt = -\\sqrt{T}. \\tag{4.20}$$
      Sau đó, chúng ta tiến hành xác định véc-tơ cơ bản thứ hai:
      $$b_2^*(t) = s_2(t) - s_{21} b_1(t) = -P_T(t) + \\sqrt{T}\\,\\frac{P_T(t)}{\\sqrt{T}} = 0. \\tag{4.21}$$</li>
    </ul>
    <p>Bởi vì $b_2(t) = 0$, do đó véc-tơ này không trở thành véc-tơ cơ sở. Cơ sở trực chuẩn $B$ được định nghĩa:</p>
    $$B = \\left\\{ b_1(t) = \\frac{P_T(t)}{\\sqrt{T}} \\right\\}, \\tag{4.22}$$
    <p>chỉ bao gồm một véc-tơ cơ sở.</p>
  </div>
</details>
`,
      svg: null
    },
    {
      heading: "4.5 Không gian tín hiệu",
      bodyHtml: `
<div class="th-def">
<b>Định nghĩa không gian tín hiệu:</b> Từ cơ sở trực chuẩn $B = \\{b_1(t), \\ldots, b_j(t), \\ldots, b_d(t)\\}$, chúng ta có thể biểu diễn không gian $S$ như sau:
$$S = \\left\\{ a(t) = \\sum_{j=1}^{d} a_j b_j(t) \\,\\middle|\\, a_j \\in \\mathbb{R} \\right\\}. \\tag{4.23}$$
Nói một cách khác, không gian tín hiệu $S$ là tập tất cả các tín hiệu có thể được biểu diễn như là tổ hợp tuyến tính của các tín hiệu cơ sở.
</div>

<details class="th-ex">
  <summary>Ví dụ 4.2: Không gian tín hiệu sinh bởi $B = \\{b_1(t) = +\\frac{1}{\\sqrt{T}} P_T(t)\\}$</summary>
  <div class="th-ex-body">
    <p>Xem xét cơ sở trực chuẩn $B = \\left\\{b_1(t) = +\\frac{1}{\\sqrt{T}} P_T(t)\\right\\}$. Do $B$ chỉ có một véc-tơ cơ sở, không gian tín hiệu $S$ được định nghĩa:</p>
    $$S = \\left\\{ \\frac{a_1}{\\sqrt{T}} P_T(t) \\,\\middle|\\, a_1 \\in \\mathbb{R} \\right\\}.$$
  </div>
</details>
`,
      svg: null
    },
    {
      heading: "4.6 Rời rạc hóa tín hiệu",
      bodyHtml: `
<p><b>Cơ sở lý thuyết:</b> Cho trước cơ sở trực chuẩn $B$ và với mỗi tín hiệu $a(t) \\in S$ ta có:</p>
$$a(t) = \\sum_{j=1}^{d} a_j b_j(t). \\tag{4.24}$$
<p>Tín hiệu $a(t)$ sẽ dùng để xây dựng một véc-tơ rời rạc với $d$ thành phần như sau:</p>
$$a(t) \\leftrightarrow \\mathbf{a} = (a_1, \\ldots, a_j, \\ldots, a_d) \\in \\mathbb{R}^d. \\tag{4.25}$$
<p>Lưu ý, chúng ta có thể tái tạo $a(t)$ từ véc-tơ $\\mathbf{a}$ bằng cách nhân các thành phần của $\\mathbf{a}$ với các tín hiệu trực chuẩn tương ứng rồi cộng chúng lại với nhau như trong (4.24)–(4.25). Ngược lại, từ tín hiệu $a(t)$ chúng ta có thể xây dựng véc-tơ $\\mathbf{a}$ bằng cách chiếu $a(t)$ lên từng thành phần của cơ sở trực chuẩn. Cụ thể, chiếu $a(t)$ lên $b_j(t)$ ta thu được hệ số $a_j \\in \\mathbb{R}$ tương ứng như sau:</p>
$$a_j = \\int_0^T a(t) b_j(t)\\,dt. \\tag{4.26}$$
<p>Sử dụng cơ sở lý thuyết này, chúng ta có thể biểu diễn mỗi tín hiệu $s_i(t) \\in S$ tương ứng với một véc-tơ rời rạc có $d$ thành phần và ngược lại như sau:</p>
$$s_i(t) \\leftrightarrow \\mathbf{s}_i = (s_{i1}, \\ldots, s_{ij}, \\ldots, s_{id}) \\in \\mathbb{R}^d, \\tag{4.27}$$
<p>với $s_{ij}$, $j \\in \\{1, \\ldots, d\\}$, được định nghĩa bằng phép chiếu $s_i(t)$ lên $b_j(t)$ như sau:</p>
$$s_{ij} = \\int_0^T s_i(t) b_j(t)\\,dt. \\tag{4.28}$$
<p>Bên cạnh đó, tín hiệu $s_i(t)$ được khôi phục từ $\\mathbf{s}_i$ như sau:</p>
$$s_i(t) = \\sum_{j=1}^{d} s_{ij} b_j(t). \\tag{4.29}$$
<p>Chùm tín hiệu $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$ được biểu diễn trong miền rời rạc là một tập các véc-tơ:</p>
$$\\bar{M} = \\{\\mathbf{s}_1, \\ldots, \\mathbf{s}_i, \\ldots, \\mathbf{s}_m\\} \\in \\mathbb{R}^{d \\times m}. \\tag{4.30}$$
<div class="th-note">
<b>Lưu ý in ấn (4.30):</b> Nguyên bản ghi $\\bar{M} \\in \\mathbb{R}^{d \\times m}$; khi xem $\\bar{M}$ là tập hợp $m$ véc-tơ $d$ chiều thì ký hiệu chính xác là $\\bar{M} \\subseteq \\mathbb{R}^d$ (còn khi xếp thành ma trận gồm $m$ cột mỗi cột $d$ phần tử thì ma trận thuộc $\\mathbb{R}^{d \\times m}$).
</div>
<p>Ta thấy, không gian tín hiệu $S$ trong miền rời rạc có thể biểu diễn sử dụng không gian Euclid $\\mathbb{R}^d$ bao gồm tập hợp của tất cả các véc-tơ có chiều dài $d$ với các thành phần thực. Cụ thể, nếu $d = 1$, $S$ được biểu diễn trên trục số và có thể vẽ như một đường thẳng hay không gian Euclid 1 chiều (1D) như Hình 4.4. Nếu $d = 2$, $S$ được biểu diễn trên không gian Euclid 2 chiều (2D) như Hình 4.5.</p>

<div class="th-note">
<b>[Hình 4.4]</b> Biểu diễn không gian tín hiệu $S$ trong miền rời rạc với $d = 1$.
</div>
<div class="th-note">
<b>[Hình 4.5]</b> Biểu diễn không gian tín hiệu $S$ trong miền rời rạc với $d = 2$.
</div>
`,
      svg: null
    },
    {
      heading: "4.7 Năng lượng chùm tín hiệu",
      bodyHtml: `
<p><b>Cơ sở lý thuyết:</b> Cho tín hiệu $a(t) \\in S$, chúng ta có thể tính năng lượng của $a(t)$ trong một chu kỳ $T$ như sau:</p>
$$E_{a(t)} = \\int_0^T a^2(t)\\,dt. \\tag{4.31}$$
<p>Nếu $a(t)$ có biểu diễn trong miền rời rạc dựa vào cơ sở trực chuẩn $B$ như sau:</p>
$$a(t) \\leftrightarrow \\mathbf{a} = (a_1, \\ldots, a_j, \\ldots, a_d), \\tag{4.32}$$
<p>với hệ số $a_j \\in \\mathbb{R}$, $\\forall j \\in \\{1, \\ldots, d\\}$, được định nghĩa thông qua phép chiếu $a(t)$ lên véc-tơ cơ sở $b_j(t)$ như sau:</p>
$$a_j = \\int_0^T a(t) b_j(t)\\,dt. \\tag{4.33}$$
<p>Năng lượng của véc-tơ $\\mathbf{a}$ có thể tính theo công thức:</p>
$$E_{\\mathbf{a}} = \\sum_{j=1}^{d} a_j^2. \\tag{4.34}$$

<div class="th-thm">
<b>Định lý 4.1.</b> Năng lượng của tín hiệu $a(t)$ được bảo toàn trong miền rời rạc thông qua phép chiếu lên cơ sở trực chuẩn $B$, nghĩa là:
$$E_{a(t)} = E_{\\mathbf{a}}, \\tag{4.35}$$
với $E_{a(t)}$ định nghĩa tại (4.31) và $E_{\\mathbf{a}}$ định nghĩa tại (4.34).
<p><b>Chứng minh.</b> Theo định nghĩa không gian tín hiệu, chúng ta có thể biểu diễn $a(t)$ theo cơ sở trực chuẩn:</p>
$$a(t) = \\sum_{j=1}^{d} a_j b_j(t), \\tag{4.36}$$
<p>với các hệ số rời rạc $a_j$ được định nghĩa như trong (4.33). Do đó, năng lượng tín hiệu tính theo công thức sau:</p>
$$E_{a(t)} = \\int_0^T a^2(t)\\,dt = \\int_0^T \\left(\\sum_{j=1}^{d} a_j b_j(t)\\right)^2 dt = \\sum_{j=1}^{d} a_j^2 \\int_0^T b_j^2(t)\\,dt = \\sum_{j=1}^{d} a_j^2 = E_{\\mathbf{a}}, \\tag{4.37}$$
<p>bằng cách sử dụng tính chất trực giao và năng lượng đơn vị. Hình 4.6 minh họa một ví dụ về phép chiếu với cơ sở trực chuẩn 2 chiều.</p>
</div>

<div class="th-note">
<b>[Hình 4.6]</b> Minh họa phép chiếu với cơ sở trực chuẩn 2 chiều.
</div>

<p>Sử dụng cơ sở lý thuyết trên, chúng ta có thể xây dựng năng lượng chùm tín hiệu. Xét chùm tín hiệu rời rạc $M$ gồm $m$ tín hiệu rời rạc $\\mathbf{s}_i \\in \\mathbb{R}^d$ như sau:</p>
$$M = \\{\\mathbf{s}_1, \\ldots, \\mathbf{s}_i, \\ldots, \\mathbf{s}_d\\} \\subseteq \\mathbb{R}^d, \\tag{4.38}$$
<p>với $\\mathbf{s}_i = (s_{i1}, \\ldots, s_{ij}, \\ldots, s_{id})$. <i>(Lưu ý in ấn: nguyên bản (4.38) ghi $\\mathbf{s}_d$ ở phần tử cuối của $M$; theo ngữ cảnh có $m$ tín hiệu rời rạc, chỉ số đúng là $\\mathbf{s}_m$.)</i></p>
<p>Đối với mỗi véc-tơ tín hiệu rời rạc $\\mathbf{s}_i$, năng lượng của nó được định nghĩa là tổng bình phương của các thành phần của vector tín hiệu đó. Cụ thể, ta có năng lượng véc-tơ tín hiệu $\\mathbf{s}_i$ như sau:</p>
$$E_{\\mathbf{s}_i} = \\sum_{j=1}^{d} s_{ij}^2. \\tag{4.39}$$
<p>Năng lượng chùm (hay năng lượng trung bình của tập hợp các tín hiệu) $E_s$ được tính thông qua năng lượng của từng tín hiệu với xác suất tương ứng của nó:</p>
$$E_s = \\sum_{i=1}^{m} \\Pr(\\mathbf{s}_i) E_{\\mathbf{s}_i}, \\tag{4.40}$$
<p>với $\\Pr(\\mathbf{s}_i)$ là xác suất truyền tín hiệu $\\mathbf{s}_i$. Bây giờ, chúng ta xem xét chuỗi dữ liệu nhị phân ngẫu nhiên, lý tưởng các vector nhị phân $\\mathbf{v} \\in H^k$ có xác suất tương đương nhau. Quá trình gán nhãn nhị phân được thực hiện $e : H^k \\leftrightarrow M$, dẫn tới các tín hiệu trong chùm $\\mathbf{s}_i \\in M$ có xác suất tương đương $\\Pr(\\mathbf{s}_i) = \\frac{1}{m}$, với $m$ là tổng số tín hiệu trong chùm tín hiệu $M$. Do đó, năng lượng tín hiệu trung bình của $M$ được tính như sau:</p>
$$E_s = \\frac{1}{m} \\sum_{i=1}^{m} E_{\\mathbf{s}_i}. \\tag{4.41}$$
<p>Bởi vì mỗi tín hiệu truyền đi sẽ được biểu diễn thông qua các bit nhị phân. Một đại lượng quan trọng là năng lượng trên từng bit với công thức tính:</p>
$$E_b = \\frac{E_s}{k}, \\tag{4.42}$$
<p>trong đó $k$ là số bit để biểu diễn một tín hiệu với $k = \\log_2 m$.</p>
`,
      svg: null
    },
    {
      heading: "4.8 Tổng kết chương",
      bodyHtml: `
<ul>
  <li>Trong chương này, chúng ta đã tìm hiểu cách biểu diễn tín hiệu trong không gian tín hiệu dựa trên cơ sở trực chuẩn. Mỗi tín hiệu có thể được xem là một tổ hợp tuyến tính của các véc-tơ cơ sở, từ đó giúp việc phân tích và xử lý tín hiệu trở nên trực quan hơn trong miền rời rạc.</li>
  <li>Thuật toán Gram-Schmidt được giới thiệu như một công cụ hiệu quả để xây dựng cơ sở trực chuẩn từ một chùm tín hiệu cho trước. Cơ sở trực chuẩn không chỉ giúp đơn giản hóa biểu diễn tín hiệu mà còn là nền tảng để đánh giá năng lượng, khoảng cách và hiệu suất hệ thống.</li>
  <li>Quá trình rời rạc hóa tín hiệu cho phép ánh xạ mỗi tín hiệu liên tục thành một véc-tơ trong không gian Euclid $\\mathbb{R}^d$, từ đó tạo điều kiện thuận lợi cho các phép tính toán số và trực quan hóa.</li>
  <li>Các đại lượng quan trọng như năng lượng tín hiệu, năng lượng trung bình chùm tín hiệu, năng lượng trên bit, khoảng cách Euclid và khoảng cách Hamming được trình bày giúp sinh viên hiểu rõ cách đánh giá và so sánh hiệu quả các sơ đồ tín hiệu.</li>
  <li>Việc hiểu và sử dụng không gian tín hiệu là bước đệm quan trọng cho các chương sau, đặc biệt là trong việc tính xác suất lỗi và thiết kế hệ thống truyền thông hiệu quả.</li>
</ul>
`,
      svg: null
    },
    {
      heading: "4.9.1 Bài tập tự luận",
      bodyHtml: `
<p><b>Bài tập 4.1.</b> Cho chùm tín hiệu $M = \\{s_1(t) = 0, s_2(t) = +P_T(t)\\}$, xây dựng cơ sở trực chuẩn $B$?</p>

<p><b>Bài tập 4.2.</b> Cho chùm tín hiệu $M = \\{s_1(t) = +P_T(t)\\cos(2\\pi f_0 t), s_2(t) = -P_T(t)\\cos(2\\pi f_0 t)\\}$, xây dựng cơ sở trực chuẩn $B$?</p>

<p><b>Bài tập 4.3.</b> Cho cơ sở trực chuẩn $B = \\left\\{ b_1(t) = +\\sqrt{\\frac{2}{T}} P_T(t)\\cos(2\\pi f_0 t) \\right\\}$, định nghĩa không gian tín hiệu $S$?</p>

<p><b>Bài tập 4.4 (Bài tập tổng hợp).</b> Thực hiện các yêu cầu sau:</p>
<ol type="a">
  <li>Xây dựng cơ sở trực chuẩn.</li>
  <li>Biểu diễn dạng vecto của chùm tín hiệu.</li>
  <li>Vẽ trên không gian Euclid.</li>
  <li>Xác định không gian tín hiệu $S$?</li>
  <li>Tính $E_s$ và $E_b$</li>
</ol>
<p>sử dụng các chùm tín hiệu sau đây:</p>
<ol>
  <li>NRZ lưỡng cực $M = \\{s_1(t) = +V P_T(t), s_2(t) = -V P_T(t)\\}$, đơn cực $M = \\{s_1(t) = +V P_T(t), s_2(t) = 0\\}$</li>
  <li>RZ lưỡng cực, đơn cực</li>
  <li>Điều chế biên độ xung 4-PAM</li>
  <li>Điều chế dịch biên độ 4-ASK</li>
  <li>Điều chế dịch pha 2-PSK, 4-PSK</li>
  <li>Điều chế dịch tần số 2-FSK</li>
</ol>

<p><b>Bài tập 4.5.</b> Cho chùm tín hiệu $M = \\{s_1(t) = V P_T(t)\\cos(2\\pi f_0 t), s_2(t) = V P_T(t)\\sin(2\\pi f_0 t)\\}$. Thực hiện các yêu cầu sau:</p>
<ol type="a">
  <li>Kiểm tra tính trực giao giữa $s_1(t)$ và $s_2(t)$.</li>
  <li>Chuẩn hóa và xây dựng cơ sở trực chuẩn $B$.</li>
  <li>Biểu diễn véc-tơ rời rạc của từng tín hiệu.</li>
  <li>Tính năng lượng chùm và năng lượng trên bit nếu giả sử mỗi tín hiệu mang 1 bit.</li>
</ol>

<p><b>Bài tập 4.6.</b> Cho cơ sở trực chuẩn $B = \\{b_1(t), b_2(t)\\}$ và hai véc-tơ tín hiệu rời rạc $\\mathbf{s}_1 = (1, 1)$, $\\mathbf{s}_2 = (-1, 1)$.</p>
<ol type="a">
  <li>Viết biểu thức tín hiệu liên tục $s_1(t)$ và $s_2(t)$ tương ứng.</li>
  <li>Tính khoảng cách Euclid giữa hai tín hiệu.</li>
  <li>Cho biết điều gì xảy ra nếu thay đổi vị trí hai véc-tơ $\\mathbf{s}_1, \\mathbf{s}_2$ trên không gian Euclid.</li>
</ol>

<p><b>Bài tập 4.7.</b> Một sơ đồ điều chế sử dụng chùm tín hiệu gồm 8 tín hiệu có biểu diễn véc-tơ rời rạc trên $\\mathbb{R}^2$ như sau:</p>
$$M = \\{(\\pm 1, \\pm 1), (\\pm 3, \\pm 1)\\}.$$
<ol type="a">
  <li>Vẽ sơ đồ tín hiệu trong không gian Euclid 2 chiều.</li>
  <li>Tính năng lượng trung bình $E_s$ và năng lượng trên bit $E_b$.</li>
  <li>Cho biết đây là sơ đồ điều chế nào? (gợi ý: so sánh với 8-PAM, 8-PSK, QAM…)</li>
</ol>

<p><b>Bài tập 4.8.</b> Cho 4 tín hiệu $s_i(t)$ có dạng sau:</p>
$$s_i(t) = \\sqrt{\\frac{2}{T}} P_T(t)\\cos(2\\pi f_0 t + \\theta_i), \\quad i = 1, 2, 3, 4,$$
<p>với $\\theta_i \\in \\left\\{0, \\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}\\right\\}$.</p>
<ol type="a">
  <li>Xác định cơ sở trực chuẩn phù hợp.</li>
  <li>Biểu diễn các véc-tơ $\\mathbf{s}_i$ trên mặt phẳng Euclid.</li>
  <li>Tính khoảng cách Euclid giữa các tín hiệu gần nhất.</li>
  <li>Sơ đồ trên tương ứng với loại điều chế nào?</li>
</ol>

<p><b>Bài tập 4.9.</b> Giả sử bạn có chùm tín hiệu điều chế nhị phân gồm $M = \\{s_1(t), s_2(t)\\}$ với năng lượng tín hiệu $E_{s_1} = E_{s_2} = 2$ và khoảng cách Euclid giữa chúng là $2$.</p>
<ol type="a">
  <li>Tìm năng lượng trung bình $E_s$ và năng lượng trên bit $E_b$.</li>
  <li>Giải thích tại sao khoảng cách Euclid đóng vai trò quan trọng trong việc đánh giá xác suất lỗi.</li>
</ol>
`,
      svg: null
    }
  ],
  examTraps: []
});
