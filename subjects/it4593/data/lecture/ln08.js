window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 8,
  title: "Mật độ phổ công suất của tín hiệu",
  slide: "Lec06",
  pages: "tr. 128–145",
  summary: "Chương này trình bày các khái niệm và công cụ quan trọng để phân tích phổ tần và xác suất lỗi trong hệ thống truyền thông số. Trước hết, chúng ta nghiên cứu cách biểu diễn tín hiệu trong miền tần số thông qua mật độ phổ công suất (PSD) và mối quan hệ giữa PSD với hàm tự tương quan của tín hiệu. Tiếp theo, chương giới thiệu các trường hợp đặc biệt của tín hiệu đối cực, hệ thống tuyến tính bất biến theo thời gian (LTI) và tác động của đáp ứng tần số kênh truyền lên dạng phổ tín hiệu. Ngoài ra, các ví dụ thực tế về tín hiệu thông dải, tín hiệu tắt dần theo thời gian và bộ lọc thông thấp lý tưởng được trình bày nhằm giúp người học hình dung trực quan hơn. Cuối cùng, chương phân tích công thức xác suất lỗi ký hiệu (SER) và xác suất lỗi bit (BER) ở miền tiệm cận, cùng với khái niệm gán nhãn Gray để tối ưu hiệu năng ở SNR cao.",
  sections: [
    {
      heading: "8.1 So sánh tỉ lệ lỗi bit của các chùm tín hiệu",
      bodyHtml: `<p>Với không gian tín hiệu nhị phân đối cực $\\mathcal{M} = \\{s_1 = -\\sqrt{E_b},\\; s_2 = +\\sqrt{E_b}\\}$ dưới tác động của kênh nhiễu AWGN $n \\sim \\mathcal{N}(0, N_0/2)$, chúng ta có tỉ lệ lỗi bit</p>
$$\\Pr_b(e)\\big|_{\\mathrm{antipodal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\qquad (8.1)$$
<p>Bây giờ chúng ta xem xét thêm về chùm tín hiệu trực giao với hai tín hiệu $s_1(t)$ và $s_2(t)$ như sau</p>
$$\\mathcal{M} = \\left\\{ s_1(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_0 t),\\; s_2(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_1 t) \\right\\}, \\qquad (8.2)$$
<p>điều kiện $|f_1 - f_0| = \\frac{1}{T}$ đảm bảo tính trực giao của 02 tín hiệu. Chùm tín hiệu ở dạng rời rạc được định nghĩa như sau</p>
$$\\mathcal{M} = \\left\\{ \\mathbf{s}_1 = (\\sqrt{E_b}, 0),\\; \\mathbf{s}_2 = (0, \\sqrt{E_b}) \\right\\} \\qquad (8.3)$$
<p>sau đó sử dụng hệ thống truyền thông với tín hiệu nhận $\\mathbf{r} = \\mathbf{s} + \\mathbf{n}$ có các phần tử nhiễu tuân theo phân phối Gaussian $\\mathcal{N}(0, N_0/2)$ ta có công thức tính xác suất lỗi bit của hệ thống như sau</p>
$$\\Pr_b(e)\\big|_{\\mathrm{orthogonal}} = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right). \\qquad (8.4)$$
<p>Kết quả tỉ lệ lỗi bit trong (8.1) và (8.4) được minh họa ở Hình 8.1. Chúng ta quan sát thấy tín hiệu nhị phân đối cực có hiệu năng tốt hơn tín hiệu trực giao. Cụ thể, nếu chúng ta cố định giá trị BER, hệ thống với chùm tín hiệu đối cực sẽ yêu cầu $\\frac{E_b}{N_0}$ thấp hơn. Xem xét tỉ lệ $\\frac{E_b}{N_0} = 12$ dB, chùm tín hiệu nhị phân đối cực đạt được xác suất lỗi bit $\\Pr_b(e) = 10^{-8}$. Trong khi, chùm tín hiệu trực giao có xác suất lỗi bit $\\Pr_b(e) = 5 \\times 10^{-5}$. Chúng ta lưu ý rằng giá trị xác suất cao hơn đồng nghĩa với việc hệ thống có hiệu năng kém hơn vì gây ra nhiều lỗi khôi phục tín hiệu hơn. Ngược lại, nếu cố định tỉ số $E_b/N_0$, hệ thống sử dụng chùm tín hiệu nhị phân đối cực sẽ có BER nhỏ hơn hệ thống với chùm tín hiệu trực giao. Để đạt được $\\Pr_b(e) = 10^{-6}$, hệ thống với chùm tín hiệu nhị phân đối cực yêu cầu tỉ lệ năng lượng tín hiệu trên nhiễu $E_b/N_0 = 10.6$ [dB]. Trong khi đó, hệ thống với chùm tín hiệu trực giao phải yêu cầu tỉ lệ này lên tới $E_b/N_0 = 13.6$ [dB]. Điều này có nghĩa sử dụng tín hiệu nhị phân đối cực có lợi khoảng $3$ [dB] so với tín hiệu trực giao.</p>
<div class="th-note"><b>Hình 8.1:</b> Đồ thị BER phụ thuộc vào hiệu suất hệ thống ($E_b/N_0$ [dB] từ $-2$ đến $20$, BER trên thang logarit từ $10^{-14}$ đến $1$) của tín hiệu đối cực và tín hiệu trực giao.</div>
<p>Bây giờ, chúng ta xem xét đường truyền thông có công suất tín hiệu nhận $P_R$ được biểu diễn như sau</p>
$$P_R = P_T \\frac{G_T G_R}{\\left(\\frac{4\\pi d}{\\lambda}\\right)^2}, \\qquad (8.5)$$
<p>trong đó $P_T$ là công suất truyền tín hiệu của bên phát; $G_T$ và $G_R$ tương ứng là hệ số tăng ích ăng-ten phát và ăng-ten thu; $d$ là khoảng cách từ bên phát đến bên thu; và $\\lambda$ là bước sóng của sóng mang tín hiệu. Công thức (8.5) biểu thị mối quan hệ giữa công suất tín hiệu nhận và công suất tín hiệu phát trong môi trường suy hao không gian tự do. Một hệ thống sử dụng tín hiệu nhị phân đối cực có $\\Pr_b(e) = 10^{-6}$ với công suất tín hiệu nhận được chỉ cần bằng một nửa công suất của hệ thống sử dụng tín hiệu trực giao. Bên cạnh đó, nếu cùng công suất truyền và xác suất lỗi bit, ta có</p>
$$\\frac{P_R\\big|_{\\mathrm{orthogonal}}}{P_R\\big|_{\\mathrm{antipodal}}} = \\frac{d^2_{\\mathrm{antipodal}}}{d^2_{\\mathrm{orthogonal}}} = \\frac{1}{2}. \\qquad (8.6)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, vế phải của (8.6) được in là $\\frac{1}{2}$ (ứng với nghịch đảo $\\frac{P_R|_{\\mathrm{antipodal}}}{P_R|_{\\mathrm{orthogonal}}} = \\frac{d^2_{\\mathrm{orthogonal}}}{d^2_{\\mathrm{antipodal}}} = \\frac{1}{2}$); do đó $d_{\\mathrm{antipodal}} = \\sqrt{2}\\,d_{\\mathrm{orthogonal}}$, đúng như kết luận ở câu tiếp theo của giáo trình.</div>
<p>Do đó, cùng công suất truyền, khoảng cách truyền của hệ thống sử dụng tín hiệu nhị phân đối cực sẽ lớn hơn hệ thống sử dụng tín hiệu trực giao $\\sqrt{2}$ lần. Ngược lại, trong cùng một khoảng cách truyền, giảm đi $\\frac{1}{2}$ công suất truyền nếu sử dụng tín hiệu nhị phân đối cực (hoặc lợi hơn do sử dụng ăng-ten truyền nhỏ hơn). Tóm lại hệ thống dùng tín hiệu đối cực có BER thấp hơn tại cùng mức năng lượng so với tín hiệu trực giao, mang lại hiệu quả năng lượng. Tuy nhiên, tín hiệu trực giao lại có ưu điểm trong các hệ thống không đồng bộ hoặc môi trường fading do tính chất dễ tách biệt trong không gian tín hiệu. Vì vậy, lựa chọn giữa hai loại tín hiệu phụ thuộc vào yêu cầu cân bằng giữa hiệu suất năng lượng và khả năng chống nhiễu của hệ thống.</p>
<p>Trong trường hợp tổng quát, với hai chùm tín hiệu $\\mathcal{M}_1$ và $\\mathcal{M}_2$ có xác suất lỗi bit tương ứng như sau</p>
$$\\Pr_b(e)\\big|_1 \\approx \\operatorname{erfc}\\left(\\sqrt{y_1 \\frac{E_b}{N_0}}\\right), \\qquad (8.7)$$
$$\\Pr_b(e)\\big|_2 \\approx \\operatorname{erfc}\\left(\\sqrt{y_2 \\frac{E_b}{N_0}}\\right), \\qquad (8.8)$$
<p>với $y_1$ và $y_2$ là hai hệ số điều khiển. Nếu $y_1 > y_2$, hệ thống sử dụng chùm tín hiệu $\\mathcal{M}_1$ có hiệu năng tốt hơn (BER thấp hơn) hệ thống sử dụng chùm tín hiệu $\\mathcal{M}_2$ do đặc tính đơn điệu giảm của hàm $\\operatorname{erfc}(x)$.</p>`,
      svg: null
    },
    {
      heading: "8.2 Xác suất lỗi tiệm cận",
      bodyHtml: `<p>Một trường hợp cần quan tâm trong thiết kế hệ thống đó chính là giả thiết tiệm cận ($E_b/N_0 \\to \\infty$). Điều này có thể đạt được khi năng lượng bit lớn hơn rất nhiều mật độ năng lượng của nhiễu $E_b \\gg N_0$. Khi có lỗi khôi phục tín hiệu xảy ra ở phía thu, gần như chỉ có thể xảy ra ở vùng Voronoi lân cận ứng với các tín hiệu có khoảng cách nhỏ nhất. Chúng ta có thể chứng minh rằng xác suất lỗi ký hiệu trong trường hợp tiệm cận được tính xấp xỉ như sau</p>
$$\\Pr_s(e) \\approx \\frac{1}{2}A_{\\min}\\operatorname{erfc}\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right), \\qquad (8.9)$$
<p>với khoảng cách $d_{\\min}$ là khoảng cách giữa các tín hiệu lân cận đến $\\mathbf{s}_1$ là nhỏ nhất được định nghĩa như sau</p>
$$d_{\\min} = \\min_{\\mathbf{s}_1, \\mathbf{s}_j \\in \\mathcal{M},\\; \\mathbf{s}_1 \\neq \\mathbf{s}_j} d_E(\\mathbf{s}_1, \\mathbf{s}_j). \\qquad (8.10)$$
<p>Ở đây $d_E = \\|\\mathbf{s}_j - \\mathbf{s}_1\\| = \\sqrt{(s_j[1] - s_1[1])^2 + \\cdots + (s_j[d] - s_1[d])^2}$. Công thức (8.10) giả sử vai trò của các tín hiệu là như nhau, do đó chúng ta có thể lấy $\\mathbf{s}_1$ là tín hiệu tham chiếu để tính toán xác suất lỗi xấp xỉ ở miền tiệm cận. Trong công thức (8.9), $A_{\\min}$ là tổng số tín hiệu láng giềng có khoảng cách bé nhất với tham chiếu là $\\mathbf{s}_1$, tức $d_E(\\mathbf{s}_j, \\mathbf{s}_1) = d_{\\min}$. Tương tự, chúng ta có công thức xấp xỉ với tỉ lệ lỗi bit (BER) như sau</p>
$$\\Pr_b(e) \\approx \\frac{1}{2}\\frac{w_{\\min}}{k}\\operatorname{erfc}\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right) \\qquad (8.11)$$
<p>trong đó $k = \\log_2 m$ và $w_{\\min}$ là tổng khoảng cách Hamming của các tín hiệu láng giềng ứng với $d_{\\min}$. Cụ thể $w_{\\min}$ được định nghĩa như sau</p>
$$w_{\\min} = \\sum_{\\mathbf{s}_j :\\, d_E(\\mathbf{s}_1, \\mathbf{s}_j) = d_{\\min}} d_H(\\mathbf{v}_1, \\mathbf{v}_j), \\qquad (8.12)$$
<p>trong đó $\\mathbf{v}_1$ và $\\mathbf{v}_j$ là các chuỗi nhị phân tương ứng với tín hiệu $\\mathbf{s}_1$ và $\\mathbf{s}_j$ thông qua gán nhãn nhị phân; $d_H(\\mathbf{v}_1, \\mathbf{v}_j)$ là khoảng cách Hamming của hai véc-tơ $\\mathbf{v}_1$ và $\\mathbf{v}_j$. Các công thức tỷ lệ lỗi xấp xỉ trong (8.9) và (8.11) là giới hạn trên (hiểu theo nghĩa chất lượng tín hiệu tốt hơn rất nhiều nhiễu) và có thể được xem là giá trị xấp xỉ của các xác suất thực trong trường hợp SNR cao.</p>
<details class="th-ex" open>
  <summary><b>Ví dụ 8.1.</b> Xác suất lỗi tiệm cận cho tín hiệu 4-PSK với gán nhãn Gray</summary>
  <div class="th-ex-body">
    <p>Xem xét tín hiệu 4-PSK có chòm sao điều chế với quá trình gán nhãn nhị phân như sau</p>
$$\\begin{aligned}
e &: \\mathcal{H}^2 \\leftrightarrow \\mathcal{M} \\\\
\\mathbf{v}_0 &= (00) \\leftrightarrow \\mathbf{s}_0 \\\\
\\mathbf{v}_1 &= (01) \\leftrightarrow \\mathbf{s}_1 \\\\
\\mathbf{v}_2 &= (11) \\leftrightarrow \\mathbf{s}_2 \\\\
\\mathbf{v}_3 &= (10) \\leftrightarrow \\mathbf{s}_3
\\end{aligned} \\qquad (8.13)$$
    <p>Các tín hiệu $\\mathbf{s}_0 = (a, a)$, $\\mathbf{s}_1 = (-a, a)$, $\\mathbf{s}_2 = (-a, -a)$, $\\mathbf{s}_3 = (a, -a)$ và quá trình gán nhãn nhị phân được minh họa ở Hình 8.2.</p>
    <div class="th-note"><b>Hình 8.2:</b> Gray labelling 4-PSK.</div>
    <p>Chúng ta có tín hiệu $\\mathbf{s}_0$ và $\\mathbf{s}_2$ là hàng xóm của tín hiệu $\\mathbf{s}_1$ với khoảng cách tối thiểu $d_{\\min}$ được tính như sau</p>
$$d_{\\min} = \\|\\mathbf{s}_1 - \\mathbf{s}_0\\| = \\|\\mathbf{s}_2 - \\mathbf{s}_1\\| = 2a. \\qquad (8.14)$$
    <div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, hạng tử thứ hai của (8.14) bị in nhầm là $\\|\\mathbf{s}_2 - \\mathbf{s}_0\\|$; đúng khoảng cách giữa $\\mathbf{s}_1$ và láng giềng $\\mathbf{s}_2$ là $\\|\\mathbf{s}_2 - \\mathbf{s}_1\\| = 2a$.</div>
    <p>Bởi vì 2 tín hiệu cho khoảng cách $d_{\\min}$ nên chúng ta có $A_{\\min} = 2$. Tín hiệu $\\mathbf{s}_2$ và $\\mathbf{s}_0$ có khoảng cách Hamming $d_H(\\mathbf{v}_2, \\mathbf{v}_1) = d_H(\\mathbf{v}_0, \\mathbf{v}_1) = 1$, do đó $w_{\\min}$ được tính</p>
$$w_{\\min} = d_H(\\mathbf{v}_2, \\mathbf{v}_1) + d_H(\\mathbf{v}_0, \\mathbf{v}_1) = 2. \\qquad (8.15)$$
    <p>Sử dụng các kết quả $d_{\\min}$, $A_{\\min}$, và $w_{\\min}$, chúng ta có xác suất lỗi ký hiệu (SER) và xác suất lỗi bit được tính như sau</p>
$$\\Pr_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right) = \\operatorname{erfc}\\left(\\frac{a}{\\sqrt{N_0}}\\right), \\qquad (8.16)$$
$$\\Pr_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{d_{\\min}^2}{4N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{a}{\\sqrt{N_0}}\\right). \\qquad (8.17)$$
    <p>Với $a = \\sqrt{E_b}$ và $E_b$ là năng lượng của mỗi bit nhị phân, chúng ta có công thức xấp xỉ SER và BER như sau</p>
$$\\Pr_s(e) \\approx \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad (8.18)$$
$$\\Pr_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\qquad (8.19)$$
    <p>Tại miền tiệm cận $E_b/N_0 \\to \\infty$, $\\Pr_s(e) = 2\\Pr_b(e)$. Do đó, các công thức xấp xỉ tiệm cận có thể cho chúng ta quan sát rõ hơn về hiệu năng của hệ thống.</p>
  </div>
</details>`,
      svg: null
    },
    {
      heading: "8.3 Gán nhãn Gray",
      bodyHtml: `<p>Bởi vì khoảng cách Hamming $d_H(\\mathbf{v}_j, \\mathbf{v}_1) \\ge 1$, $\\forall j$, do đó chúng ta có</p>
$$A_{\\min} \\le w_{\\min}, \\qquad (8.20)$$
<p>dấu bằng xảy ra cũng là trường hợp tối ưu $A_{\\min} = w_{\\min}$ khi $d_H(\\mathbf{v}_j, \\mathbf{v}_1) = 1$ với các tín hiệu lân cận cho khoảng cách $d_{\\min}$. Quá trình gán nhãn nhị phân đảm bảo yêu cầu này gọi là gán nhãn Gray (gray labelling) hoặc mã hóa Gray (Gray coding).</p>
<div class="th-def"><b>Định nghĩa 8.1.</b> Cho tín hiệu $\\mathbf{s}_i$ liên kết với véc-tơ nhị phân $\\mathbf{v}_i$ qua ánh xạ ngược $\\mathbf{v}_i = e^{-1}(\\mathbf{s}_i)$. Tất cả các tín hiệu liền kề của $\\mathbf{s}_i$ (có $d_{\\min}$ nhỏ nhất với $\\mathbf{s}_i$) được gán nhãn từ các véc-tơ nhị phân có khoảng cách Hamming $d_H(\\mathbf{v}_j, \\mathbf{v}_i) = 1$. Theo phương pháp gán nhãn Gray, tỷ lệ lỗi ký tự (SER) và lỗi bit (BER) được tối thiểu hóa tại miền tiệm cận khi $E_b/N_0 \\to \\infty$.</div>
<p>Gán nhãn Gray là một phương pháp ánh xạ các điểm trong chòm sao tín hiệu sang chuỗi nhị phân sao cho hai điểm lân cận chỉ khác nhau đúng một bit. Kỹ thuật này đặc biệt quan trọng trong truyền thông số vì giúp giảm xác suất lỗi bit (BER) khi xảy ra nhầm lẫn giữa các ký hiệu gần nhau trong không gian tín hiệu. Thay vì sử dụng mã nhị phân thông thường, vốn có thể dẫn đến sự khác biệt nhiều bit giữa các điểm lân cận, gán nhãn Gray đảm bảo rằng lỗi ký hiệu chỉ gây ra tối đa một lỗi bit. Ưu điểm này trở nên đặc biệt hữu ích trong các hệ thống có nhiễu Gaussian, nơi sai số chủ yếu đến từ các điểm gần nhất. Nhờ đó, gán nhãn Gray giúp cải thiện đáng kể hiệu suất hệ thống. Phương pháp này được ứng dụng rộng rãi trong các tiêu chuẩn truyền thông hiện đại như Wi-Fi, LTE, và 5G. Tóm lại, gán nhãn Gray là một chiến lược đơn giản nhưng hiệu quả nhằm tối ưu hóa khả năng chống lỗi của các hệ thống truyền thông số. Ví dụ về gán nhãn Gray cho 4-PSK được minh họa ở Hình 8.2.</p>`,
      svg: null
    },
    {
      heading: "8.4 Mật độ phổ công suất của tín hiệu",
      bodyHtml: `<p>Chúng ta mong muốn nghiên cứu các đặc tính trong miền tần số của tín hiệu truyền $s(t)$ thông qua hàm mật độ phổ công suất $G_s(f)$ và định nghĩa băng thông phù hợp của tín hiệu. Mật độ phổ công suất (power spectrum density-PSD) của một tín hiệu $s(t)$ biểu thị phân bố năng lượng trung bình của tín hiệu trong miền tần số. Về mặt toán học, $G_s(f)$ được tính như sau</p>
$$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{\\infty} R_s(\\tau)\\exp(-j2\\pi f\\tau)\\,d\\tau, \\qquad (8.21)$$
<p>trong đó $\\mathcal{F}\\{\\cdot\\}$ là phép biến đổi Fourier; $R_s(\\tau) = \\mathbb{E}\\{s(t)s(t + \\tau)\\}$ là hàm tự tương quan. Công thức (8.21) chỉ ra rằng mật độ phổ công suất của tín hiệu là biến đổi Fourier hàm tự tương quan của tín hiệu đó. Công suất của tín hiệu trong miền tần số được tính như sau</p>
$$P_s = \\int_{-\\infty}^{\\infty} G_s(f)\\,df. \\qquad (8.22)$$
<p>Bên cạnh đó, dựa vào hàm mật độ phổ công suất, chúng ta có định nghĩa băng thông của tín hiệu $s(t)$ như sau.</p>
<div class="th-def"><b>Định nghĩa 8.2.</b> Băng thông của tín hiệu $s(t)$ là khoảng tần số chứa phần lớn giá trị của hàm mật độ phổ công suất $G_s(f)$.</div>
<details class="th-ex" open>
  <summary><b>Ví dụ 8.2.</b> Mật độ phổ công suất và băng thông của nhiễu trắng Gaussian</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $s(t)$ theo phân phối Gaussian $s(t) \\sim \\mathcal{N}(0, \\sigma^2)$. Hàm tự tương quan của nhiễu Gaussian như sau</p>
$$R_s(\\tau) = \\sigma^2 \\delta(\\tau), \\qquad (8.23)$$
    <p>nghĩa là các giá trị tại hai thời điểm khác nhau là không tương quan (độc lập). Hàm mật độ phổ công suất của tín hiệu Gaussian được tính như sau</p>
$$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\sigma^2, \\qquad (8.24)$$
    <p>tức là phổ phẳng hoàn toàn, có cùng công suất ở mọi tần số. Dựa vào Định nghĩa 8.2, băng thông của nhiễu trắng là vô hạn.</p>
  </div>
</details>`,
      svg: null
    },
    {
      heading: "8.5 Mật độ phổ công suất của tín hiệu đối cực",
      bodyHtml: `<p>Xem xét chùm tín hiệu lưỡng cực $\\mathcal{M} = \\{s_1(t) = +A P_T(t),\\; s_2(t) = -A P_T(t)\\}$. Đây là không gian tín hiệu một chiều ($d = 1$), với cơ sở véc-tơ trực chuẩn</p>
$$\\mathcal{B} = \\left\\{ b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t) \\right\\}. \\qquad (8.25)$$
<p>Do vậy, các tín hiệu trong chùm tín hiệu $\\mathcal{M}$ có thể biểu diễn dạng véc-tơ rời rạc như sau</p>
$$\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}, \\qquad (8.26)$$
<p>với $\\alpha = A\\sqrt{T}$. Bây giờ chúng ta có thể biểu diễn dạng sóng truyền của tín hiệu lưỡng cực. Trong chu kỳ đầu tiên $[0, T]$, phía phát gửi một trong hai tín hiệu sau</p>
$$s_1(t) = +\\alpha b_1(t), \\qquad s_2(t) = -\\alpha b_1(t). \\qquad (8.27)$$
<p>Tương tự, trong chu kỳ bất kỳ $[nT, (n+1)T]$, phía phát sẽ truyền đi một trong hai tín hiệu sau</p>
$$s_1(t - nT) = (+\\alpha)b_1(t - nT), \\qquad s_2(t - nT) = (-\\alpha)b_1(t - nT). \\qquad (8.28)$$
<div class="th-note"><b>Lưu ý ký hiệu:</b> Trong (8.27) và (8.28), phía phát chọn truyền một trong hai tín hiệu ($s_1$ hoặc $s_2$) tương ứng với bit 0 hoặc 1.</div>
<p>Tổng hợp (8.27) và (8.28), chúng ta có thể biểu diễn dạng công thức toán học của dạng sóng của tín hiệu truyền đi theo thời gian như sau</p>
$$s(t) = \\sum_{n=0}^{\\infty} a[n]p(t - nT), \\qquad (8.29)$$
<p>với $a[n] \\in \\{+\\alpha, -\\alpha\\}$ và $p(t) = b_1(t)$. Trường hợp tổng quát hơn với chùm tín hiệu đối cực (antipodal signal) một chiều bao gồm $m$ tín hiệu như sau</p>
$$\\mathcal{M} = \\{s_1 = \\alpha_1,\\; s_2 = \\alpha_2,\\; \\ldots,\\; s_m = \\alpha_m\\} \\subseteq \\mathbb{R}. \\qquad (8.30)$$
<p>với tín hiệu trực chuẩn $b_1(t)$ định nghĩa trong (8.25), dạng sóng truyền theo thời gian vẫn sẽ có như (8.29) với $p(t) = b_1(t)$ và $a[n] \\in \\{\\alpha_1, \\ldots, \\alpha_i, \\ldots, \\alpha_m\\}$. Lưu ý rằng, chuỗi $a[n]$ bao gồm các biến ngẫu nhiên có tính dừng (stationary). Các kí hiệu độc lập thống kê và có phân bố đều (uniform distribution) với xác suất</p>
$$\\Pr(a[n] = \\alpha_i) = \\frac{1}{m}, \\qquad (8.31)$$
<p>với $m$ là tổng số tín hiệu trong chùm tín hiệu. Giá trị trung bình $\\mu_a$ và phương sai $\\sigma_a^2$ của mỗi tín hiệu được tính như sau</p>
$$\\mu_a = \\frac{1}{m}\\sum_{i=1}^{m} \\alpha_i, \\qquad \\sigma_a^2 = \\frac{1}{m}\\sum_{i=1}^{m} (\\alpha_i - \\mu_a)^2. \\qquad (8.32)$$
<p>Từ kết quả đạt được về mặt thống kê, chúng ta có thể tính được mật độ phổ công suất của tín hiệu trong điều chế một chiều nhiều mức như sau.</p>
<div class="th-thm"><b>Định lý 8.1.</b> Xem xét tiến trình ngẫu nhiên $s(t) = \\sum_{n=-\\infty}^{\\infty} a[n]p(t - nT)$ với $a[n]$ là một chuỗi có tính chất dừng của biến ngẫu nhiên có $M_a(i) = \\mathbb{E}\\{a[n]a[n+i]\\}$ và $p(t)$ là tín hiệu thực với giá trị sau biến đổi Fourier là $P(f)$. Hàm mật độ phổ công suất $G_s(f)$ của tín hiệu $s(t)$ được tính như sau
$$G_s(f) = \\frac{S_a(f)|P(f)|^2}{T}, \\qquad (8.33)$$
với $S_a(f) = \\sum_{i=-\\infty}^{\\infty} M_a(i)\\exp(-j2\\pi f i T)$.</div>
<div class="th-note"><b>Lưu ý biên tập:</b> Trong phần phát biểu Định lý 8.1, bản gốc giáo trình in nhầm $\\exp(-j2\\pi f\\tau)$ thay vì $\\exp(-j2\\pi f i T)$ (cuối phần chứng minh công thức (8.40) viết chính xác là $S_a(f) = \\sum_{i=-\\infty}^{\\infty} M_a(i)e^{-j2\\pi f i T}$).</div>
<p><b>Chứng minh.</b> Để tính được hàm mật độ phổ công suất sử dụng (8.33), trước tiên chúng ta cần tính hàm tự tương quan của một tiến trình ngẫu nhiên như sau</p>
$$R_s(\\tau) = \\frac{1}{T}\\int_{0}^{T} M_{ss}(t + \\tau, t)\\,dt \\qquad (8.34)$$
<p>với $M_{ss}(t + \\tau, t) = \\mathbb{E}\\{s(t + \\tau)s(t)\\}$. Sử dụng định nghĩa $s(t)$, $M_{ss}(t + \\tau, t)$ được tính như sau</p>
$$\\begin{aligned}
M_{ss}(t + \\tau, t) &= \\mathbb{E}\\left\\{ \\sum_{m=-\\infty}^{\\infty} a[m]p(t + \\tau - mT) \\sum_{n=-\\infty}^{\\infty} a[n]p(t - nT) \\right\\} \\\\
&= \\sum_{m=-\\infty}^{\\infty}\\sum_{n=-\\infty}^{\\infty} \\mathbb{E}\\{a[m]a[n]\\} p(t + \\tau - mT)p(t - nT) \\\\
&= \\sum_{m=-\\infty}^{\\infty}\\sum_{n=-\\infty}^{\\infty} M_a(m - n) p(t + \\tau - mT)p(t - nT),
\\end{aligned} \\qquad (8.35)$$
<p>nhờ vào tính cho trước (deterministic) của $p(t)$ để đưa kỳ vọng vào bên trong của tổng. Đặt $i = m - n$, chúng ta có $m = n + i$ và (8.35) tương đương với</p>
$$M_{ss}(t + \\tau, t) = \\sum_{i=-\\infty}^{\\infty}\\sum_{n=-\\infty}^{\\infty} M_a(i) p(t + \\tau - nT - iT)p(t - nT). \\qquad (8.36)$$
<p>Sử dụng (8.36) vào (8.34), hàm tự tương quan có thể được tính như sau</p>
$$R_s(\\tau) = \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i) \\sum_{n=-\\infty}^{\\infty} \\int_{0}^{T} p(t + \\tau - nT - iT)p(t - nT)\\,dt. \\qquad (8.37)$$
<p>Đặt $t' = t - nT$ ta có $dt = dt'$. Do đó, (8.37) tương đương với</p>
$$\\begin{aligned}
R_s(\\tau) &= \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i) \\sum_{n=-\\infty}^{\\infty} \\int_{-nT}^{-(n-1)T} p(t' + \\tau - iT)p(t')\\,dt' \\\\
&= \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i) \\int_{-\\infty}^{\\infty} p(t' + \\tau - iT)p(t')\\,dt'.
\\end{aligned} \\qquad (8.38)$$
<p>Sử dụng $R_s(\\tau)$ trong (8.38) vào định nghĩa của hàm mật độ phổ công suất trong (8.21), chúng ta nhận được</p>
$$G_s(f) = \\int_{-\\infty}^{\\infty} \\left( \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i) \\int_{-\\infty}^{\\infty} p(t' + \\tau - iT)p(t')\\,dt' \\right) \\exp(-j2\\pi f\\tau)\\,d\\tau. \\qquad (8.39)$$
<p>Với $t'' = t' + \\tau - iT$ chúng ta có $\\tau = t'' - t' + iT$. Điều này dẫn đến $\\exp(-j2\\pi f\\tau) = \\exp(-j2\\pi f t'')\\exp(+j2\\pi f t')\\exp(-j2\\pi f i T)$. Do đó, hàm mật độ phổ công suất của tín hiệu $s(t)$ trong (8.39) được xử lý tiếp như sau</p>
$$\\begin{aligned}
G_s(f) &= \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i) \\int_{-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty} p(t'')p(t')\\exp(-j2\\pi f t'')\\exp(j2\\pi f t')\\exp(-j2\\pi f i T)\\,dt'\\,dt'' \\\\
&= \\frac{1}{T}\\sum_{i=-\\infty}^{\\infty} M_a(i)e^{-j2\\pi f i T} \\int_{-\\infty}^{\\infty} p(t'')\\exp(-j2\\pi f t'')\\,dt'' \\int_{-\\infty}^{\\infty} p(t')\\exp(j2\\pi f t')\\,dt' \\\\
&= \\frac{1}{T} S_a(f) P(f) P^*(f),
\\end{aligned} \\qquad (8.40)$$
<p>với $S_a(f) = \\sum_{i=-\\infty}^{\\infty} M_a(i)e^{-j2\\pi f i T}$ và $P^*(f)$ là liên hợp phức của $P(f)$. Do đó, chúng ta đạt được kết quả như trong định lý.</p>
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, ở đoạn giữa (8.39)–(8.40) có một vài lỗi đánh máy nhỏ (viết $p(t''+\\tau)$ thay vì $p(t'')$, thiếu dấu $+$ ở $\\exp(+j2\\pi f t')$, và trích dẫn (8.33) thay vì (8.21)); biểu thức cuối cùng ở dòng hai và ba của (8.40) là chính xác.</div>`,
      svg: null
    },
    {
      heading: "8.6 Trường hợp đặc biệt của tín hiệu đối cực",
      bodyHtml: `<p>Bây giờ chúng ta xem xét trường hợp đặc biệt của tín hiệu đối cực với các ký hiệu độc lập thống kê và giá trị kỳ vọng $\\mu_a = 0$. Sử dụng không gian tín hiệu một chiều đối cực qua gốc tọa độ, với $i \\neq 0$ ta có</p>
$$M_a(i) = \\mathbb{E}\\{a[n+i]a[n]\\} \\overset{(a)}{=} \\mathbb{E}\\{a[n+i]\\}\\mathbb{E}\\{a[n]\\} \\overset{(b)}{=} 0, \\qquad (8.41)$$
<p>trong đó (a) đạt được là do biên độ $a[n+i]$ và $a[n]$ độc lập thống kê; (b) đạt được là do kỳ vọng $\\mathbb{E}\\{a[n+i]\\} = \\mathbb{E}\\{a[n]\\} = \\mu_a = 0$. Với $i = 0$, $M_a(i)$ được tính như sau</p>
$$M_a(0) = \\mathbb{E}\\{(a[n])^2\\} = \\sigma_a^2, \\qquad (8.42)$$
<p>bằng cách sử dụng tính chất $\\mathbb{E}\\{(a[n])^2\\} = \\sigma_a^2 + \\mu_a^2$ và $\\mu_a = 0$. Do đó, giá trị $S_a(f)$ được tính như sau</p>
$$S_a(f) = \\sum_{i=-\\infty}^{\\infty} M_a(i)\\exp(-j2\\pi f i T) = \\sigma_a^2. \\qquad (8.43)$$
<p>Do đó, mật độ phổ công suất của tín hiệu đối cực có kỳ vọng $\\mu_a = 0$ được đơn giản hóa như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T}. \\qquad (8.44)$$
<p>Đối với chùm tín hiệu một chiều đối cực qua gốc tọa độ có kỳ vọng $\\mu_a = 0$, mật độ phổ công suất của tín hiệu truyền $s(t)$ tỷ lệ với $|P(f)|^2$.</p>
<details class="th-ex" open>
  <summary><b>Ví dụ 8.3.</b> Mật độ phổ công suất của xung chữ nhật đối cực</summary>
  <div class="th-ex-body">
    <p>Xem xét chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +A P_T(t),\\; s_2(t) = -A P_T(t)\\}$. Đây là không gian một chiều ($d = 1$), với cơ sở véc-tơ trực chuẩn $\\mathcal{B} = \\left\\{b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)\\right\\}$. Do vậy, chùm tín hiệu $\\mathcal{M}$ biểu diễn dạng véc-tơ rời rạc như sau</p>
$$\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}, \\qquad (8.45)$$
    <p>với $\\alpha = A\\sqrt{T}$. Chúng ta có thể biểu diễn dạng công thức toán học của tín hiệu truyền như sau</p>
$$s(t) = \\sum_{n=0}^{\\infty} a[n]p(t - nT), \\qquad a[n] \\in \\{+\\alpha, -\\alpha\\}, \\qquad p(t) = b_1(t). \\qquad (8.46)$$
    <p>Đặc điểm thống kê của chuỗi $a[n]$ bao gồm: giá trị kỳ vọng $\\mu_a = 0.5(\\alpha - \\alpha) = 0$ và phương sai $\\sigma_a^2 = 0.5(\\alpha^2 + \\alpha^2) = \\alpha^2 = A^2 T$. Bên cạnh đó chuỗi $a[n]$ gồm các kí hiệu độc lập thống kê. Hàm mật độ phổ công suất của tín hiệu $s(t)$ được định nghĩa như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T}, \\qquad (8.47)$$
    <p>với $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Bây giờ, chúng ta giới thiệu hàm $\\operatorname{sinc}(x) = \\frac{\\sin(\\pi x)}{\\pi x}$, đây chính là dạng biến đổi Fourier của xung hình chữ nhật. Do đó, biến đổi Fourier của $p(t)$ được biểu diễn như sau</p>
$$P(f) = \\sqrt{T}\\operatorname{sinc}(fT)e^{-j\\pi f T} \\overset{(a)}{=} \\sqrt{T}\\frac{\\sin(\\pi f T)}{\\pi f T}e^{-j\\pi f T}, \\qquad (8.48)$$
    <p>với (a) sử dụng định nghĩa của hàm sinc. Do vậy, hàm mật độ phổ công suất của chùm tín hiệu này là</p>
$$G_s(f) = A^2 T \\left(\\frac{\\sin(\\pi f T)}{\\pi f T}\\right)^2, \\qquad (8.49)$$
    <p>và được minh họa như trong Hình 8.3.</p>
    <div class="th-note"><b>Hình 8.3:</b> Mật độ phổ công suất của xung đối cực có kỳ vọng $\\mu_a = 0$.</div>
    <p>Đây là hàm mật độ phổ công suất ở băng tần cơ sở do công suất tập trung quanh gốc tọa độ. Giá trị của phổ bằng 0 tại các tần số là bội của tần số cơ bản $f_0 = \\frac{1}{T}$. Búp chính là nơi công suất tập trung nhiều nhất và có độ rộng băng tần $\\Delta f = f_2 - f_1 = \\frac{2}{T}$ trải dài từ $f_1 = -\\frac{1}{T}$ đến $f_2 = +\\frac{1}{T}$. Tất cả các búp phụ đều có độ rộng $\\frac{1}{T}$ với cường độ giảm dần khi $f \\to -\\infty$ hoặc $f \\to \\infty$.</p>
  </div>
</details>`,
      svg: null
    },
    {
      heading: "8.7 Hệ thống tuyến tính bất biến theo thời gian",
      bodyHtml: `<p>Trong lĩnh vực truyền thông số và xử lý tín hiệu, hệ thống tuyến tính bất biến theo thời gian đóng vai trò cốt lõi trong việc mã hóa thông tin số để truyền qua các môi trường vật lý khác nhau. Tín hiệu băng tần cơ sở là tín hiệu gốc, chưa được điều chế, thường tồn tại dưới dạng chuỗi bit hoặc tín hiệu tương tự. Quá trình xử lý được thực hiện nhằm biến đổi tín hiệu này thành dạng tín hiệu phù hợp với đặc tính của kênh truyền dẫn, tăng hiệu quả sử dụng phổ tần, giảm nhiễu, và hỗ trợ các kỹ thuật đa truy cập trong hệ thống truyền thông. Tín hiệu truyền sẽ đi qua một điều chế băng tần cơ bản với hàm đáp ứng tần số $H(f)$ như mô tả ở Hình 8.4.</p>
<div class="th-note"><b>Hình 8.4:</b> Hệ thống xử lý tín hiệu tuyến tính bất biến theo thời gian có đáp ứng tần số $H(f)$: đầu vào $s(t) \\longrightarrow [H(f)] \\longrightarrow$ đầu ra $r(t)$.</div>
<p>Cụ thể, Hình 8.4 biểu diễn một hệ thống xử lý tín hiệu tuyến tính bất biến theo thời gian trong miền tần số. Trong đó, $s(t)$ là tín hiệu vào phụ thuộc theo thời gian, đi qua một hệ thống có hàm truyền đạt $H(f)$, và tạo ra tín hiệu đầu ra $r(t)$. Hàm truyền đạt $H(f)$ mô tả cách hệ thống tác động lên các thành phần tần số của tín hiệu. Khi tín hiệu $s(t)$ được biến đổi Fourier thành $S(f)$, hệ thống sẽ nhân phổ này với $H(f)$, tạo ra phổ đầu ra $R(f) = H(f)S(f)$. Sau đó, tín hiệu đầu ra trong miền thời gian $r(t)$ được khôi phục bằng phép biến đổi Fourier ngược từ $R(f)$. Mô hình này thường được dùng để phân tích hoặc thiết kế các bộ lọc tín hiệu nhằm điều chỉnh các thành phần tần số theo mục tiêu mong muốn. Nếu hàm mật độ phổ công suất của tín hiệu vào $G_s(f)$ không giới hạn trong trục tần số, thì chỉ kênh lý tưởng với đáp ứng tần số $H(f) = 1$ mới không tạo ra méo tín hiệu. Điều này được quan sát thông qua biểu diễn hàm mật độ phổ của $r(t)$ như sau</p>
$$G_r(f) = |H(f)|^2 G_s(f). \\qquad (8.50)$$
<p>Với một kênh có đáp ứng tần số $H(f)$, ta phải thiết kế một tín hiệu truyền sao cho phổ $G_s(f)$ tập trung quanh khu vực tần số mà $H(f)$ là tốt (“good”). Theo cách này, tín hiệu nhận được sẽ xấp xỉ tín hiệu truyền.</p>`,
      svg: null
    },
    {
      heading: "8.8 Ví dụ hệ thống điều chế thông dải",
      bodyHtml: `<p>Chúng ta xem xét tín hiệu có dạng sóng truyền được định nghĩa như sau</p>
$$s(t) = \\sum_{n=0}^{+\\infty} a[n]p(t - nT), \\qquad a[n] \\in \\{+\\alpha, -\\alpha\\}, \\qquad p(t) = b_1(t), \\qquad (8.51)$$
<p>trong đó chuỗi $a[n]$ có đặc tính thống kê bao gồm giá trị kỳ vọng $\\mu_a = 0.5(-\\alpha + \\alpha) = 0$ và phương sai $\\sigma_a^2 = 0.5(\\alpha^2 + \\alpha^2) = \\alpha^2 = \\frac{A^2 T}{2}$. Do đó, hàm mật độ phổ công suất $G_s(f)$ được định nghĩa như trong (8.47). Bây giờ chúng ta xem xét hàm số</p>
$$p(t) = b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad (8.52)$$
<p>và $p(t)$ có biến đổi Fourier biểu diễn theo hàm sinc như sau</p>
$$\\begin{aligned}
P(f) &= \\sqrt{2T}\\frac{\\sin(\\pi f T)}{\\pi f T}\\exp(-j\\pi f T) * \\left(\\frac{1}{2}\\left(\\delta(f - f_0) + \\delta(f + f_0)\\right)\\right) \\qquad (8.53) \\\\
&= \\sqrt{\\frac{T}{2}}\\left(\\frac{\\sin(\\pi(f - f_0)T)}{\\pi(f - f_0)T} + \\frac{\\sin(\\pi(f + f_0)T)}{\\pi(f + f_0)T}\\right)\\exp(-j\\pi f T). \\qquad (8.54)
\\end{aligned}$$
<p>Từ kết quả trong (8.53), $|P(f)|^2$ được diễn đạt như sau</p>
$$|P(f)|^2 = \\frac{T}{2}\\left[\\left(\\frac{\\sin(\\pi(f - f_0)T)}{\\pi(f - f_0)T}\\right)^2 + \\left(\\frac{\\sin(\\pi(f + f_0)T)}{\\pi(f + f_0)T}\\right)^2\\right]. \\qquad (8.55)$$
<p>Kết hợp kết quả trong (8.55) và (8.47) chúng ta có hàm mật độ phổ công suất $G_s(f)$ được biểu diễn như sau</p>
$$G_s(f) = \\frac{A^2 T}{4}\\left[\\left(\\frac{\\sin(\\pi(f - f_0)T)}{\\pi(f - f_0)T}\\right)^2 + \\left(\\frac{\\sin(\\pi(f + f_0)T)}{\\pi(f + f_0)T}\\right)^2\\right], \\qquad (8.56)$$
<p>và minh họa của $G_s(f)$ theo tần số như Hình 8.5. Đây là phổ thông dải (bandpass) (có tần số dao động $f_0 \\neq 0$). Chúng ta lưu ý rằng mật độ phổ tần số $G_s(f) = 0$ tại các tần số là bội của $\\frac{1}{T}$ (tính lệch từ $f_0$). Búp chính (hài bậc không) của $G_s(f)$ có độ rộng $\\frac{2}{T}$ với trung tâm tại tần số $f_0$. Các búp phụ khác (hài bậc cao) có độ rộng $\\frac{1}{T}$ và cường độ giảm dần khi tần số $f \\to -\\infty$ hoặc $f \\to \\infty$.</p>
<div class="th-note"><b>Hình 8.5:</b> Mật độ phổ công suất $G_s(f)$ sử dụng điều chế thông dải (hai búp chính đối xứng quanh $\\pm f_0$).</div>
<p>Bây giờ chúng ta xem xét điều chế tuyến tính (linear modulation). Cụ thể tín hiệu có dạng sóng truyền $s(t) = \\sum_{n=0}^{+\\infty} a[n]p(t - nT)$ với hàm mật độ phổ công suất định nghĩa như (8.47). Nếu chúng ta xem xét một dạng sóng truyền mới được định nghĩa như sau</p>
$$s'(t) = \\sum_{n=0}^{\\infty} a[n]p'(t - nT), \\qquad (8.57)$$
<p>với $p'(t) = p(t)\\cos(2\\pi f_0 t)$. Sử dụng biến đổi Fourier của hàm điều hòa, hàm mật độ phổ công suất của tín hiệu $s'(t)$ sẽ được biểu diễn như sau</p>
$$G_{s'}(f) = \\frac{1}{4}\\left(G_s(f - f_0) + G_s(f + f_0)\\right), \\qquad (8.58)$$
<p>nghĩa là hàm mật độ phổ công suất $G_{s'}(f)$ được dịch đi từ hàm gốc $G_s(f)$ trong miền tần số xung quanh $f_0$.</p>`,
      svg: null
    },
    {
      heading: "8.9 Ví dụ mật độ phổ công suất của tín hiệu tắt dần trong miền thời gian",
      bodyHtml: `<p>Chúng ta xem xét chùm tín hiệu được định nghĩa như sau</p>
$$\\mathcal{M} = \\left\\{ s_1(t) = +A\\frac{\\sin(\\pi t / T)}{\\pi t / T},\\; s_2(t) = -A\\frac{\\sin(\\pi t / T)}{\\pi t / T} \\right\\}, \\qquad (8.59)$$
<p>đây là chùm tín hiệu biểu diễn trong không gian tín hiệu một chiều từ cơ sở véc-tơ trực chuẩn</p>
$$\\mathcal{B} = \\left\\{ b_1(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin(\\pi t / T)}{\\pi t / T} \\right\\}. \\qquad (8.60)$$
<p>Sử dụng cơ sở véc-tơ trực chuẩn này, chúng ta có thể biểu diễn chùm tín hiệu dạng rời rạc như sau</p>
$$\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}, \\qquad (8.61)$$
<p>với $\\alpha = A\\sqrt{T}$. Dạng sóng truyền của tín hiệu phát được biểu diễn như sau</p>
$$s(t) = \\sum_{n=0}^{+\\infty} a[n]p(t - nT), \\qquad a[n] \\in \\{+\\alpha, -\\alpha\\}, \\qquad p(t) = b_1(t), \\qquad (8.62)$$
<p>trong đó chuỗi $a[n]$ bao gồm các biến ngẫu nhiên độc lập thống kê có kỳ vọng $\\mu_a = 0.5(-\\alpha + \\alpha) = 0$ và phương sai $\\sigma_a^2 = 0.5(\\alpha^2 + \\alpha^2) = \\alpha^2 = A^2 T$. Do đó, hàm mật độ phổ công suất $G_s(f)$ được biểu diễn như sau</p>
$$G_s(f) = A^2 |P(f)|^2, \\qquad (8.63)$$
<p>với $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}}\\frac{\\sin(\\pi t / T)}{\\pi t / T}$, đây là bộ lọc thông thấp với biến đổi Fourier hằng số giữa $-\\frac{1}{2T}$ và $+\\frac{1}{2T}$. Thật vậy, sử dụng công thức biến đổi Fourier của hàm sinc, chúng ta có phổ của hàm $p(t)$ như sau</p>
$$P(f) = \\sqrt{T}\\,\\operatorname{rect}_{\\frac{1}{T}}(f), \\qquad (8.64)$$
<p>trong đó xung chữ nhật $\\operatorname{rect}_{\\frac{1}{T}}(f)$ được định nghĩa như sau</p>
$$\\operatorname{rect}_{\\frac{1}{T}}(f) = \\begin{cases} 1, & |f| \\le \\frac{1}{2T}, \\\\ 0, & |f| > \\frac{1}{2T}. \\end{cases} \\qquad (8.65)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, (8.65) in nhầm $f| \\ge \\frac{1}{2T}$ (thiếu dấu giá trị tuyệt đối mở và dùng dấu $\\ge$ trùng tại biên $\\pm \\frac{1}{2T}$).</div>
<p>Do đó, công suất $|P(f)|^2$ được tính từ (8.64) và (8.65) như sau</p>
$$|P(f)|^2 = T\\,\\operatorname{rect}_{\\frac{1}{T}}(f). \\qquad (8.66)$$
<p>Sử dụng kết quả trong (8.66) vào (8.63), chúng ta có mật độ phổ công suất của $s(t)$ được biểu diễn như sau</p>
$$G_s(f) = A^2 T\\,\\operatorname{rect}_{\\frac{1}{T}}(f). \\qquad (8.67)$$
<p>Hình 8.6 biểu diễn $G_s(f)$ là một cửa sổ lọc hình chữ nhật trong miền tần số.</p>
<div class="th-note"><b>Hình 8.6:</b> Hàm mật độ phổ công suất của bộ lọc thông thấp lý tưởng (xung chữ nhật trong miền tần số từ $-\\frac{1}{2T}$ đến $+\\frac{1}{2T}$ với biên độ $A^2 T$).</div>`,
      svg: null
    },
    {
      heading: "8.10 Tổng kết chương",
      bodyHtml: `<p>Trong chương này, chúng ta đã:</p>
<ul>
  <li>Nắm vững khái niệm mật độ phổ công suất (PSD) và mối liên hệ với hàm tự tương quan tín hiệu.</li>
  <li>Phân tích PSD của tín hiệu đối cực trong trường hợp tổng quát và trường hợp đặc biệt $\\mu_a = 0$.</li>
  <li>Hiểu tác động của hệ thống LTI và đáp ứng tần số $H(f)$ đến phổ tín hiệu đầu ra.</li>
  <li>Xem xét các ví dụ cụ thể: tín hiệu điều chế thông dải, tín hiệu tắt dần, và bộ lọc thông thấp lý tưởng.</li>
  <li>Nghiên cứu công thức tính SER và BER tiệm cận, xác định các tham số $d_{\\min}$, $A_{\\min}$, $w_{\\min}$.</li>
  <li>Tìm hiểu lợi ích của gán nhãn Gray trong việc giảm BER ở SNR cao.</li>
</ul>
<p>Kiến thức của chương là nền tảng quan trọng để phân tích và thiết kế hệ thống truyền thông số, đặc biệt trong việc tối ưu dạng sóng, cấu trúc chòm sao điều chế và đáp ứng phổ phù hợp với kênh truyền.</p>`,
      svg: null
    },
    {
      heading: "8.11 Bài tập",
      bodyHtml: `<p><b>Bài tập 8.1.</b> Cho hệ thống sử dụng chùm tín hiệu $\\mathcal{M} = \\{s_1(t), \\ldots, s_m(t)\\}$ với kênh truyền AWGN định nghĩa như sau $r(t) = s_i(t) + n(t)$ trong đó $n(t) \\sim \\mathcal{N}(0, N_0/2)$. Phía thu khôi phục tín hiệu dùng bộ lọc phối hợp, hoặc tương đương với phát hiện theo khoảng cách Euclid trong không gian tín hiệu. Chúng ta rời rạc hóa các tín hiệu $s_j(t)$ và $s_i(t)$ sử dụng cơ sở trực chuẩn đạt được các véc-tơ tương ứng $\\mathbf{s}_j$ và $\\mathbf{s}_i$. Với $j \\neq i$, chứng minh công thức tính xác suất lỗi sau</p>
$$\\Pr(\\mathbf{s}_R = \\mathbf{s}_j \\mid \\mathbf{s}_T = \\mathbf{s}_i) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{d^2}{4N_0}}\\right), \\qquad (8.68)$$
<p>với $d = \\|\\mathbf{s}_j - \\mathbf{s}_i\\|_2$. <i>(Lưu ý biên tập: trong bản gốc giáo trình, trong căn của (8.68) in $d$ thiếu bình phương.)</i></p>
<p><b>Bài tập 8.2.</b> Xét tín hiệu 4-PSK với năng lượng mỗi bit $E_b$ truyền qua kênh AWGN. Hãy thực hiện các yêu cầu sau</p>
<ol>
  <li>Xác định $d_{\\min}$, $A_{\\min}$ và $w_{\\min}$ của chòm sao điều chế sử dụng gán nhãn Gray.</li>
  <li>Sử dụng công thức tiệm cận, tính xấp xỉ SER và BER khi $E_b/N_0 = 12$ dB.</li>
</ol>
<p><b>Bài tập 8.3.</b> Một tín hiệu điều chế đối cực $\\mathcal{M} = \\{\\pm A P_T(t)\\}$ có dạng sóng $p(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Hãy thực hiện các yêu cầu sau</p>
<ol>
  <li>Tính phương sai $\\sigma_a^2$ của chuỗi ký hiệu $a[n]$ khi $\\mu_a = 0$.</li>
  <li>Xác định mật độ phổ công suất $G_s(f)$ và vẽ đồ thị $G_s(f)$ theo $f$.</li>
</ol>
<p><b>Bài tập 8.4.</b> Một tín hiệu điều chế thông dải có $p(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$. Hãy thực hiện các yêu cầu sau</p>
<ol>
  <li>Xác định và vẽ $|P(f)|^2$.</li>
  <li>Viết công thức $G_s(f)$ và chỉ rõ búp chính, búp phụ, độ rộng băng tần.</li>
</ol>
<p><b>Bài tập 8.5.</b> Cho một hệ thống $M$-PSK với $M = 8$, năng lượng mỗi bit $E_b$, truyền qua kênh AWGN. Hãy thực hiện các yêu cầu sau</p>
<ol>
  <li>Viết biểu thức tổng quát xác suất lỗi ký hiệu (SER) theo công thức miền tiệm cận.</li>
  <li>Sử dụng $E_b/N_0 = 15$ dB, tính xấp xỉ SER và BER cho gán nhãn Gray.</li>
</ol>
<p><b>Bài tập 8.6.</b> Một tín hiệu tắt dần trong miền thời gian có dạng $p(t) = \\frac{\\sin(\\pi t / T)}{\\pi t / T}$. Hãy xác định các yêu cầu sau</p>
<ol>
  <li>Tìm biến đổi Fourier $P(f)$ của $p(t)$ và biểu diễn dưới dạng hàm rect.</li>
  <li>Xác định và vẽ hàm mật độ phổ công suất $G_s(f)$ khi $A = 1$ và $T = 1$ [s].</li>
</ol>`,
      svg: null
    }
  ],
  examTraps: []
});
