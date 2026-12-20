window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 7,
  title: "Hiệu năng bộ thu",
  slide: "Lec05",
  pages: "tr. 113–127",
  summary: "Chương này trình bày cơ sở lý thuyết và các phương pháp tính toán xác suất lỗi trong hệ thống truyền thông số, đặc biệt trong môi trường nhiễu trắng Gauss (AWGN). Nội dung bao gồm giới thiệu các khái niệm về xác suất lỗi ký hiệu (SER) và xác suất lỗi bit (BER), vai trò của hàm erfc(x) trong việc biểu diễn xác suất lỗi cho tín hiệu Gaussian, cũng như phân tích và minh họa cách tính SER/BER cho các hệ thống điều chế đơn giản như điều chế nhị phân đối cực. Bên cạnh đó, chương còn mô tả trực quan vùng quyết định (Voronoi region), mối quan hệ giữa BER và tỉ số Eb/N0, và ý nghĩa của các đường cong BER trong đánh giá hiệu năng hệ thống. Mục tiêu là giúp người đọc hiểu cơ chế xuất hiện lỗi, công cụ toán học để phân tích, và phương pháp áp dụng trong thiết kế, tối ưu hóa hệ thống truyền thông.",
  sections: [
    {
      heading: "7.1 Xác suất lỗi",
      bodyHtml: `<p>Chúng ta đã được giới thiệu chi tiết quá trình truyền thông qua kênh AWGN. Bắt đầu với một chuỗi dữ liệu nhị phân $\\mathbf{u}_T$ được bên phát mã hóa thành dạng sóng truyền $s(t)$. Tín hiệu này sau đó đi qua một kênh truyền AWGN. Tại đầu thu, tín hiệu nhận được $r(t)$ là tổng hợp của tín hiệu truyền $s(t)$ và nhiễu $n(t)$, được biểu diễn toán học $r(t) = s(t) + n(t)$. Nhiễu $n(t)$ có thể làm sai lệch tín hiệu, gây ra lỗi trong quá trình giải mã và khôi phục dữ liệu gửi đi từ bên phát. Quá trình gửi dữ liệu từ chuỗi nhị phân có thể mô tả như sau</p>
$$\\mathbf{u}_T \\to s(t) \\to r(t) = s(t) + n(t). \\qquad (7.1)$$
<p>Sau khi đã có cái nhìn tổng quan về truyền thông, chúng ta thấy nhiệm vụ của bộ thu là phục hồi lại được tín hiệu đã được truyền đi chính xác nhất sau khi thu được tín hiệu bị ảnh hưởng bởi nhiễu. Chúng ta cần xây dựng hệ cơ sở trực chuẩn $\\mathcal{B}$ cấu tạo nên chùm tín hiệu $\\mathcal{M}$ vì những lý do sau</p>
<ul>
  <li>Giúp giảm nhiễu hiệu quả từ việc thiết kế cơ sở trực chuẩn bằng cách tách biệt không gian tín hiệu và không gian nhiễu;</li>
  <li>Cho phép nén dữ liệu và giải mã tín hiệu hiệu quả hơn nhờ biểu diễn các tín hiệu chuẩn trong chùm tín hiệu $\\mathcal{M}$ từ cơ sở trực chuẩn $\\mathcal{B}$;</li>
  <li>Bởi vì các véc-tơ cơ sở trong trực chuẩn $\\mathcal{B}$ là độc lập tuyến tính, phân tích và xử lý tín hiệu dễ dàng hơn. Hệ thống có thể tối ưu bằng cách định nghĩa thông tin đầy đủ về mặt thống kê để khôi phục tín hiệu truyền;</li>
  <li>Tối ưu hóa được thông số hệ thống như công suất truyền, tỷ lệ lỗi bit thông qua không gian tín hiệu $\\mathcal{S}$.</li>
</ul>
<p>Dựa trên cơ sở trực chuẩn, phía thu thực hiện rời rạc hóa tín hiệu liên tục bằng cách chiếu $r(t)$ nhận được lên cơ sở trực chuẩn $\\mathcal{B}$ tạo véc-tơ số $\\mathbf{r}$ và không gian tín hiệu rời rạc $\\mathcal{M}$ để quyết định tín hiệu đã gửi đi theo tiêu chuẩn khoảng cách tối thiểu</p>
$$\\mathbf{r} = \\boldsymbol{\\rho} \\;\\Longrightarrow\\; \\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i), \\qquad (7.2)$$
<p>với $\\mathbf{s}_R$ là tín hiệu giải mã ở phía thu sau khi ra quyết định. Quá trình ra quyết định cũng có thể được biểu diễn bởi tiêu chuẩn vùng Voronoi như sau</p>
$$\\mathbf{r} = \\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}) \\;\\Longrightarrow\\; \\mathbf{s}_R = \\mathbf{s}. \\qquad (7.3)$$
<p>Đối với các hệ thống truyền thông số, việc đánh giá độ tin cậy truyền tin là vô cùng quan trọng. Hai chỉ số thường dùng để đo lường độ tin cậy truyền tin là tỷ lệ lỗi ký hiệu (symbol error rate - SER) và tỷ lệ lỗi bit (bit error rate - BER). Cụ thể, xác suất lỗi ký hiệu $\\Pr_s(e)$ được định nghĩa như sau</p>
$$\\Pr_s(e) = \\Pr(\\mathbf{s}_R[n] \\neq \\mathbf{s}_T[n]), \\qquad (7.4)$$
<p>với chỉ số $[n]$ là thứ tự của ký hiệu truyền đi. SER đo xác suất lỗi xảy ra trên mỗi ký hiệu truyền trong một dòng dữ liệu số. Bên cạnh đó, xác suất lỗi bit $\\Pr_b(e)$ được định nghĩa như sau</p>
$$\\Pr_b(e) = \\Pr(u_R[i] \\neq u_T[i]), \\qquad (7.5)$$
<p>với chỉ số $[i]$ là thứ tự của bít truyền đi. BER đo lường xác suất xảy ra lỗi trên mỗi bit truyền đi, phù hợp cho cả hệ thống điều chế ở mức ký tự và điều chế ở mức bit.</p>
<p>Hình 7.1 minh hoạ quan hệ giữa SNR và BER trong kênh AWGN đối với các điều chế $M$-PSK. Ta thấy khi SNR tăng thì BER giảm nhanh; cùng một SNR, bậc điều chế càng cao (8-PSK, 16-PSK) thì BER càng lớn so với 2-PSK/4-PSK do khoảng cách điểm chòm sao nhỏ hơn. Khoảng cách giữa các đường cong phản ánh đánh đổi cơ bản giữa hiệu suất phổ và độ tin cậy của hệ thống.</p>
<div class="th-note"><b>Hình 7.1:</b> Đường cong BER theo SNR (dB) cho các sơ đồ điều chế $m$-PSK (2-PSK, 4-PSK, 8-PSK, 16-PSK).</div>`,
      svg: null
    },
    {
      heading: "7.2 Hiệu suất sử dụng phổ",
      bodyHtml: `<p>Một chỉ số quan trọng khác để đo chất lượng của hệ thống là hiệu suất sử dụng phổ. Để tìm hiểu về đại lượng này, chúng ta nhắc lại một số các khái niệm và ký hiệu cần thiết về hệ thống</p>
<ul>
  <li>$R_b$ là tốc độ bit và $T_b = 1/R_b$ là thời gian truyền một bit.</li>
  <li>$T = kT_b$ là thời gian truyền một ký hiệu với giả thiết một ký hiệu tương ứng $k$ bit và $R = 1/T$ là tốc độ truyền ký hiệu.</li>
  <li>$E_b$ là năng lượng để truyền một bit, $E_s$ là năng lượng để truyền một ký hiệu, và $S = E_b R_b = E_s R$ là công suất tín hiệu.</li>
  <li>$N_0$ là mật độ phổ công suất nhiễu, $B$ là băng thông sử dụng để truyền tín hiệu, và $N = N_0 B$ là công suất nhiễu.</li>
</ul>
<p>Bây giờ chúng ta ký hiệu SNR (signal to noise ratio) là tỷ số tín trên nhiễu. Bên cạnh đó $E_b/N_0$ là năng lượng 1 bit thông tin chia cho mật độ phổ công suất nhiễu. Chúng ta có mối liên hệ sau</p>
$$\\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b}{N_0}\\frac{R_b}{B} = \\frac{E_b}{N_0}\\eta, \\qquad (7.6)$$
<p>trong đó $\\eta = \\frac{R_b}{B}$ là hiệu suất sử dụng phổ (spectral efficiency), đo bằng số bít truyền đi trên một đơn vị băng thông. Hiệu suất sử dụng phổ đánh giá khả năng truyền dữ liệu của một hệ thống trên một giới hạn băng thông cho trước. Nó được định nghĩa là tỷ số giữa tốc độ bit và băng thông được sử dụng, với đơn vị bit/s/Hz. Hiệu suất sử dụng phổ cao cho phép hệ thống truyền nhiều dữ liệu hơn trong cùng băng thông, giúp sử dụng tài nguyên phổ tần số một cách hiệu quả, là yếu tố quan trọng để cực đại hóa tốc độ dữ liệu trên đường truyền không dây. Từ (7.6), chúng ta quan sát thấy hiệu năng của hệ thống được thể hiện như một hàm của $E_b/N_0$. Mối quan hệ của $E_b/N_0$ và công suất tín hiệu nhận như sau</p>
$$S = \\frac{S}{N}N = \\frac{E_b}{N_0}\\frac{R_b}{B}N_0 B = \\frac{E_b}{N_0}R_b N_0. \\qquad (7.7)$$
<p>Nếu $E_b/N_0$ tăng nghĩa là công suất tín hiệu tăng cao hơn với công suất nhiễu, dẫn đến khả năng tỷ lệ lỗi thấp hơn và chất lượng đường truyền tốt hơn và ngược lại.</p>`,
      svg: null
    },
    {
      heading: "7.3 Tỉ lệ lỗi ký hiệu",
      bodyHtml: `<p>Trong môi trường truyền thực tế, tín hiệu luôn bị ảnh hưởng bởi nhiễu và các hiệu ứng khác, làm cho ký hiệu nhận được tại đầu thu có thể khác với ký hiệu ban đầu. Xác suất lỗi ký hiệu $\\Pr_s(e)$ cho biết mức độ ảnh hưởng của hệ thống trong quá trình khôi phục tín hiệu truyền. Để đạt được đường truyền tin cậy, chúng ta cần giảm thiểu xác suất lỗi ký hiệu $\\Pr_s(e)$ bằng cách sử dụng các kỹ thuật mã hóa, điều chế, bù nhiễu hiệu quả hoặc tăng công suất phát. Từ chùm tín hiệu rời rạc, chúng ta có thể triển khai $\\Pr_s(e)$ như sau</p>
$$\\Pr_s(e) \\overset{(a)}{=} \\sum_{i=1}^{m} \\Pr_s(e \\mid \\mathbf{s}_T = \\mathbf{s}_i)\\Pr(\\mathbf{s}_T = \\mathbf{s}_i) = \\frac{1}{m}\\sum_{i=1}^{m} \\Pr_s(e \\mid \\mathbf{s}_T = \\mathbf{s}_i), \\qquad (7.8)$$
<p>với $m$ là số lượng ký hiệu ứng với chùm tín hiệu trong gán nhãn nhị phân. Trong (7.8), (a) đạt được dựa vào quy tắc chuỗi của xác suất (the chain rule of probability). Bằng việc giả sử rằng tất cả các ký hiệu $\\mathbf{s}_i$ đều có xác suất xuất hiện như nhau (điều này phù hợp nếu chuỗi bit nhị phân truyền đi đủ dài), chúng ta có $\\Pr(\\mathbf{s}_i) = 1/m$ với $m$ là số lượng ký hiệu trong hệ thống. Từ (7.8), chúng ta cần tính</p>
$$\\Pr_s(e \\mid \\mathbf{s}_T = \\mathbf{s}_i) = \\Pr_s(\\mathbf{s}_R \\neq \\mathbf{s}_T \\mid \\mathbf{s}_T = \\mathbf{s}_i), \\quad \\forall i = 1, \\ldots, m. \\qquad (7.9)$$
<p>Để giải (7.9), có hai cách tiếp cận phổ biến. Cách thứ nhất dựa trên việc tính toán phần bù của xác suất nhận đúng ký hiệu như Hình 7.2.</p>
<div class="th-note"><b>Hình 7.2:</b> Xác suất lỗi ký hiệu (các phần màu trắng) là phần bù của xác suất khôi phục đúng (phần màu xanh).</div>
<p>Bắt đầu bằng việc xác định xác suất nhận đúng ký hiệu nhận được thuộc về vùng Voronoi của một ký hiệu, sau đó lấy phần bù của xác suất này để thu được xác suất lỗi. Biểu diễn công thức toán học như sau</p>
$$\\begin{aligned}
\\Pr(\\mathbf{s}_R \\neq \\mathbf{s}_T \\mid \\mathbf{s}_T = \\mathbf{s}_i) &= 1 - \\Pr(\\mathbf{s}_R = \\mathbf{s}_T \\mid \\mathbf{s}_T = \\mathbf{s}_i) \\\\
&= 1 - \\Pr(\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_i) \\mid \\mathbf{s}_T = \\mathbf{s}_i),
\\end{aligned} \\qquad (7.10)$$
<p>trong đó phương trình cuối cùng của (7.10) biểu diễn xác suất khôi phục đúng tín hiệu theo vùng Voronoi của tín hiệu $\\mathbf{s}_i$. Cách thứ hai, chúng ta trực tiếp tính xác suất xảy ra lỗi bằng tổng xác suất nhận của tất cả các ký hiệu sai khi biết ký hiệu truyền đi như Hình 7.3.</p>
<div class="th-note"><b>Hình 7.3:</b> Xác suất lỗi ký hiệu là tổng xác suất lỗi thành phần.</div>
<p>Điều này tương đương với việc tính tất cả các xác suất ký hiệu nhận được nằm trong vùng Voronoi của các ký hiệu sai. Cách diễn đạt thứ hai được biểu diễn dưới dạng công thức như sau</p>
$$\\begin{aligned}
\\Pr(\\mathbf{s}_R \\neq \\mathbf{s}_T \\mid \\mathbf{s}_T = \\mathbf{s}_i) &= \\Pr(\\boldsymbol{\\rho} \\notin \\mathcal{V}(\\mathbf{s}_i) \\mid \\mathbf{s}_T = \\mathbf{s}_i) \\\\
&= \\sum_{j \\neq i} \\Pr(\\mathbf{s}_R = \\mathbf{s}_j \\mid \\mathbf{s}_T = \\mathbf{s}_i) \\\\
&= \\sum_{j \\neq i} \\Pr(\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_j) \\mid \\mathbf{s}_T = \\mathbf{s}_i).
\\end{aligned} \\qquad (7.11)$$
<p>Khi tín hiệu nhận được khôi phục đúng $\\mathbf{s}_R = \\mathbf{s}_T$, thì chuỗi nhị phân sẽ đúng $\\mathbf{v}_R = \\mathbf{v}_T$ bởi vì quá trình gán nhãn nhị phân không xảy ra lỗi. Ngược lại, khi tín hiệu nhận được là sai $\\mathbf{s}_R \\neq \\mathbf{s}_T$, thì chuỗi nhị phân nhận được cũng sẽ bị sai ($\\mathbf{v}_R \\neq \\mathbf{v}_T$). Tuy nhiên, số lượng bit sai sẽ phụ thuộc vào việc gán nhãn nhị phân. Tỉ lệ lỗi bit (BER) trung bình của hai chuỗi nhị phân $\\mathbf{v}_R$ và $\\mathbf{v}_T$ được định nghĩa bởi công thức</p>
$$\\mathrm{BER}(\\mathbf{v}_R, \\mathbf{v}_T) = \\frac{d_H(\\mathbf{v}_R, \\mathbf{v}_T)}{k}, \\qquad (7.12)$$
<p>với $d_H$ là khoảng cách Hamming giữa $\\mathbf{v}_R$ và $\\mathbf{v}_T$ (số bit khác nhau xét theo cùng vị trí tương ứng giữa hai véc-tơ) và $k$ là tổng số bit trong mỗi véc-tơ. Với chùm tín hiệu bao gồm $m$ tín hiệu, xác suất lỗi bit (BER) được định nghĩa như sau</p>
$$\\Pr_b(e) = \\frac{1}{m}\\sum_{i=1}^{m} \\Pr_b(e \\mid \\mathbf{s}_T = \\mathbf{s}_i). \\qquad (7.13)$$
<p>Để tính giá trị $\\Pr_b(e \\mid \\mathbf{s}_T = \\mathbf{s}_i)$, chúng ta có thể xây dựng công thức tính toán xác suất lỗi bít (BER) từ công thức tính toán SER như sau</p>
$$\\begin{aligned}
\\Pr_b(e \\mid \\mathbf{s}_T = \\mathbf{s}_i) &= \\sum_{j \\neq i} \\Pr_b(e, \\mathbf{s}_R = \\mathbf{s}_j \\mid \\mathbf{s}_T = \\mathbf{s}_i) \\\\
&= \\sum_{j \\neq i} \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}\\Pr(\\mathbf{s}_R = \\mathbf{s}_j \\mid \\mathbf{s}_T = \\mathbf{s}_i) \\\\
&= \\sum_{j \\neq i} \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}\\Pr(\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_j) \\mid \\mathbf{s}_T = \\mathbf{s}_i),
\\end{aligned} \\qquad (7.14)$$
<p>với $\\mathbf{v}_i = e^{-1}(\\mathbf{s}_i)$ và $\\mathbf{v}_j = e^{-1}(\\mathbf{s}_j)$ trong đó $e^{-1}(\\cdot)$ là ánh xạ ngược của quá trình gán nhãn nhị phân. Sử dụng kết quả (7.14) vào (7.13), chúng ta có BER được biểu diễn như sau</p>
$$\\Pr_b(e) = \\frac{1}{m}\\sum_{i=1}^{m}\\sum_{j \\neq i} \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}\\Pr(\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_j) \\mid \\mathbf{s}_T = \\mathbf{s}_i). \\qquad (7.15)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, vế trái của công thức (7.15) bị in nhầm thành $\\Pr_b(e \\mid \\mathbf{s}_T = \\mathbf{s}_i)$; đúng theo phép thay (7.14) vào (7.13) phải là $\\Pr_b(e)$.</div>
<p>Kết quả SER trong (7.10) và (7.11), cũng như BER trong (7.15) được xây dựng cho trường hợp tổng quát, không phụ thuộc vào đặc tính kênh truyền và nhiễu.</p>`,
      svg: null
    },
    {
      heading: "7.4 Hàm erfc",
      bodyHtml: `<p>Trước tiên, chúng ta xem xét hàm erfc (complementary error function) được định nghĩa như sau</p>
$$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_{x}^{+\\infty} \\exp\\left(-t^2\\right)dt, \\qquad (7.16)$$
<p>chứa tích phân bất định và có đồ thị minh họa như Hình 7.4 biểu diễn theo các giá trị khác nhau của $x$.</p>
<div class="th-note"><b>Hình 7.4:</b> Đồ thị hàm $\\operatorname{erfc}(x)$.</div>
<p>Tuy $\\operatorname{erfc}(x)$ không có công thức dạng đóng (closed-form) bằng các hàm đại số thông thường, giá trị của hàm $\\operatorname{erfc}(x)$ thường tính gần đúng bằng bảng số hoặc thư viện số học. Dựa vào đồ thị chúng ta thấy miền xác định quan tâm trong hệ thống truyền thông là $x \\in [0, \\infty]$ và hàm $\\operatorname{erfc}(x)$ đơn điệu giảm. Cụ thể $\\operatorname{erfc}(x) \\to 0$ khi $x \\to \\infty$ và $\\operatorname{erfc}(0) = 1$. Hàm $\\operatorname{erfc}(x)$ đóng vai trò quan trọng để đánh giá xác suất của các sự kiện theo phân phối Gaussian. Cho biến ngẫu nhiên Gauss $n$ (phân phối chuẩn) với kỳ vọng $\\mu$ và phương sai $\\sigma^2$, chúng ta có công thức hàm mật độ phân bố xác suất (probability density function) định nghĩa như sau</p>
$$f_n(x) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right). \\qquad (7.17)$$
<p>Sử dụng định nghĩa xác suất và hàm mật độ (7.17), chúng ta có thể tính xác suất sự kiện $n > x$ như sau</p>
$$\\begin{aligned}
\\Pr(n > x) &= \\int_{x}^{+\\infty} f_n(u)\\,du \\\\
&= \\int_{x}^{+\\infty} \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\left(-\\frac{(u - \\mu)^2}{2\\sigma^2}\\right)du \\\\
&= \\frac{1}{\\sqrt{\\pi}}\\int_{\\frac{x - \\mu}{\\sqrt{2}\\sigma}}^{+\\infty} \\exp\\left(-t^2\\right)dt \\\\
&= \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x - \\mu}{\\sqrt{2}\\sigma}\\right).
\\end{aligned} \\qquad (7.18)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bước biến đổi đổi biến $t = \\frac{u - \\mu}{\\sqrt{2}\\sigma}$ của (7.18), bản gốc giáo trình in nhầm hệ số $\\frac{1}{\\sqrt{x}}$ thay vì $\\frac{1}{\\sqrt{\\pi}}$ và dùng trùng biến lấy tích phân $x$.</div>
<p>Trong trường hợp hệ thống truyền thông với kênh AWGN có kỳ vọng $\\mu = 0$ và phương sai $N_0/2$, xác suất sự kiện $n > x$ được đơn giản thành</p>
$$\\Pr(n > x) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{x}{\\sqrt{N_0}}\\right). \\qquad (7.19)$$
<p>Phần tiếp theo, chúng ta sẽ sử dụng hàm $\\operatorname{erfc}(x)$ để tính toán SER và BER cho một hệ thống cụ thể.</p>`,
      svg: null
    },
    {
      heading: "7.5 Phân tích tỉ lệ lỗi ký hiệu sử dụng hàm erfc",
      bodyHtml: `<p>Xem xét một hệ thống có chùm tín hiệu trong cơ sở trực chuẩn một chiều ($d = 1$) gồm hai tín hiệu ($m = 2$), đối xứng qua gốc tọa độ</p>
$$\\mathcal{M} = \\{s_1 = +A,\\; s_2 = -A\\}. \\qquad (7.20)$$
<p>Bên phát gửi đi tín hiệu $s_T \\in \\mathcal{M}$ qua kênh nhiễu trắng với $n \\sim \\mathcal{N}(0, N_0/2)$. Tín hiệu nhận được bên thu biểu diễn như sau</p>
$$r = s_T + n. \\qquad (7.21)$$
<p>Giả sử tín hiệu nhận $r = \\rho$, chúng ta có thể minh họa vùng Voronoi của từng tín hiệu như Hình 7.5 và xây dựng dưới dạng biểu thức toán học</p>
$$\\mathcal{V}(s_1) = \\{\\rho = \\rho_1 : \\rho_1 \\ge 0\\}, \\qquad (7.22)$$
$$\\mathcal{V}(s_2) = \\{\\rho = \\rho_1 : \\rho_1 \\le 0\\}. \\qquad (7.23)$$
<div class="th-note"><b>Hình 7.5:</b> Vùng Voronoi của hai tín hiệu $-A$ và $+A$ trên trục số thực với biên quyết định tại $0$.</div>
<p>Bây giờ, áp dụng cách diễn đạt thứ hai trong tính toán SER (7.11), chúng ta có</p>
$$\\Pr_s(e) = \\frac{1}{2}\\left(\\Pr_s(e \\mid s_T = s_1) + \\Pr_s(e \\mid s_T = s_2)\\right). \\qquad (7.24)$$
<p>Do vậy, chúng ta cần tính $\\Pr_s(e \\mid s_T = s_1)$ là xác suất truyền $s_1$ nhưng khôi phục được $s_2$ và $\\Pr_s(e \\mid s_T = s_2)$ là xác suất truyền $s_2$ nhưng khôi phục được $s_1$. Cụ thể, chúng ta minh họa phần nhầm lẫn truyền $s_1$ nhưng khôi phục được $s_2$ như Hình 7.6.</p>
<div class="th-note"><b>Hình 7.6:</b> Tín hiệu thu được khi truyền đi $s_1 = +A$ (phần đuôi phân phối Gauss rơi vào vùng $\\rho_1 < 0$ gây lỗi).</div>
<p>Xác suất khôi phục sai tín hiệu $s_1$ được định nghĩa như sau</p>
$$\\Pr_s(e \\mid s_T = s_1) = \\Pr(\\rho_1 \\in \\mathcal{V}(s_2) \\mid s_T = s_1) = \\Pr(\\rho_1 < 0 \\mid s_T = s_1). \\qquad (7.25)$$
<p>Bởi vì tín hiệu truyền đi từ bên phát $s_T = s_1 = +A$, nhiễu $n = n_1$, và tín hiệu nhận $r = \\rho_1$ tại bên thu, ta có mô hình</p>
$$\\rho_1 = A + n_1. \\qquad (7.26)$$
<p>Thay (7.26) vào (7.25), xác suất không khôi phục được tín hiệu $s_1$ trong khi $s_T = s_1$ như sau</p>
$$\\Pr_s(e \\mid s_T = s_1) = \\Pr(\\rho_1 < 0 \\mid s_T = s_1) = \\Pr(A + n_1 < 0) = \\Pr(n_1 < -A). \\qquad (7.27)$$
<p>Áp dụng hàm $\\operatorname{erfc}(x)$ với $n_1$ là biến ngẫu nhiên Gaussian có kỳ vọng $\\mu = 0$ và phương sai $\\sigma^2 = N_0/2$, chúng ta có thể viết (7.27) lại thành như sau</p>
$$\\Pr_s(e \\mid s_T = s_1) = \\Pr(n_1 < -A) = \\Pr(n_1 > A) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right), \\qquad (7.28)$$
<p>do tính đối xứng của phân phối Gaussian. Tương tự, khi phía phát gửi tín hiệu $s_T = s_2$, chúng ta có xác suất khôi phục sai tín hiệu như sau</p>
$$\\Pr_s(e \\mid s_T = s_2) = \\Pr(\\rho_1 \\in \\mathcal{V}(s_1) \\mid s_T = s_2) = \\Pr(\\rho_1 > 0 \\mid s_T = s_2). \\qquad (7.29)$$
<p>Hình 7.7 minh họa phần xác suất lỗi của hệ thống khi bên phát truyền tín hiệu $s_T = s_2$ trong khi bên thu khôi phục ra tín hiệu $s_1$.</p>
<div class="th-note"><b>Hình 7.7:</b> Tín hiệu thu được khi truyền đi $s_2 = -A$ (phần đuôi phân phối Gauss rơi vào vùng $\\rho_1 > 0$ gây lỗi).</div>
<p>Thực tế, mô hình tín hiệu nhận như sau</p>
$$\\rho_1 = -A + n_1. \\qquad (7.30)$$
<p>Thay (7.30) vào (7.29), chúng ta tính được xác suất lỗi ký hiệu khi $s_T = s_2$ và $s_R = s_1$ như sau</p>
$$\\Pr_s(e \\mid s_T = s_2) = \\Pr(-A + n_1 > 0) = \\Pr(n_1 > A) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right). \\qquad (7.31)$$
<div class="th-note"><b>Lưu ý biên tập:</b> Trong bản gốc giáo trình, (7.30) in thiếu dấu trừ ($\\rho_1 = A + n_1$) và (7.31) in nhầm chiều bất đẳng thức ($\\Pr(-A + n_1 < 0)$); phép biến đổi chính xác khi $s_T = s_2 = -A$ là $\\rho_1 = -A + n_1$ và $\\Pr(-A + n_1 > 0) = \\Pr(n_1 > A)$.</div>
<p>Kết hợp (7.28) và (7.31), chúng ta có $\\Pr_s(e \\mid s_T = s_1) = \\Pr_s(e \\mid s_T = s_2)$. Thay kết quả đạt được vào (7.24), xác suất lỗi ký hiệu được tính như sau</p>
$$\\Pr_s(e) = \\Pr_s(e \\mid s_T = s_1) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right). \\qquad (7.32)$$
<p>Nếu đặt khoảng cách giữa hai tín hiệu $s_1$ và $s_2$ là $d$, chúng ta có $d = 2A$. Do đó xác suất lỗi ký hiệu biểu diễn theo khoảng cách giữa hai tín hiệu như sau</p>
$$\\Pr_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\frac{d}{2\\sqrt{N_0}}\\right). \\qquad (7.33)$$
<p>Do năng lượng của tín hiệu $s_1$ và $s_2$ được tính bằng bình phương biên độ của nó (giả định thời gian truyền 1 tín hiệu là một giây), chúng ta có $E_{s_1} = E_{s_2} = A^2$. Năng lượng trung bình của mỗi tín hiệu được tính như sau</p>
$$E_s = \\frac{E_{s_1} + E_{s_2}}{2} = A^2. \\qquad (7.34)$$
<p>Bởi vì $m = 2$, số bit mỗi ký hiệu là $k = \\log_2 m = 1$. Năng lượng mỗi bit được tính như sau</p>
$$E_b = \\frac{E_s}{k} = E_s = A^2. \\qquad (7.35)$$
<p>Xác suất lỗi ký hiệu được biểu diễn thông qua tỉ số $E_b/N_0$ như sau</p>
$$P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\qquad (7.36)$$
<p>Ngoài ra, với không gian tín hiệu này ta cũng có thể thiết lập phương án gán nhãn nhị phân như sau</p>
$$\\begin{aligned}
e &: \\mathcal{H}^1 \\leftrightarrow \\mathcal{M} \\\\
v_1 &= (0) \\leftrightarrow s_1 \\\\
v_2 &= (1) \\leftrightarrow s_2
\\end{aligned} \\qquad (7.37)$$
<p>và trong phương thức này, nếu tín hiệu sai thì dữ liệu nhị phân cũng chắc chắn sai theo. Do đó</p>
$$\\Pr_b(e) = \\Pr_s(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\qquad (7.38)$$
<p>Công thức này cho thấy xác suất lỗi phụ thuộc vào giá trị $E_b/N_0$; cụ thể, khi $E_b/N_0$ tăng, hàm $\\operatorname{erfc}(x)$ suy giảm nhanh chóng theo hàm mũ, kéo theo sự suy giảm đáng kể của xác suất lỗi bit. Hàm $\\operatorname{erfc}(x)$ có dạng suy giảm đơn điệu và nhanh về 0 khi tham số đầu vào lớn, điều này phản ánh hiệu quả của việc tăng cường năng lượng tín hiệu hoặc giảm nhiễu lên chất lượng truyền dẫn. Biểu thức này có ưu điểm là đơn giản và thuận tiện trong phân tích lý thuyết, giúp đánh giá hiệu năng và hỗ trợ thiết kế hệ thống truyền thông số.</p>`,
      svg: null
    },
    {
      heading: "7.6 Phân tích xác suất lỗi cho các tín hiệu đối cực nhị phân",
      bodyHtml: `<p>Xem xét hệ thống truyền thông sử dụng tín hiệu đối cực nhị phân (binary antipodal signals) ở phía phát với $s \\in \\mathcal{M} = \\{s_1 = -\\sqrt{E_b},\\; s_2 = +\\sqrt{E_b}\\}$. Quá trình gán nhãn nhị phân được thực hiện như sau</p>
$$\\begin{aligned}
e &: \\mathcal{H}^1 \\leftrightarrow \\mathcal{M} \\\\
v_1 &= (0) \\leftrightarrow s_1 \\\\
v_2 &= (1) \\leftrightarrow s_2.
\\end{aligned} \\qquad (7.39)$$
<p>Tín hiệu tại đầu thu $r = s + n$ với $n \\sim \\mathcal{N}(0, N_0/2)$. Xác suất lỗi bit của hệ thống được xác định như sau</p>
$$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad (7.40)$$
<p>với xác suất lỗi bit (BER) được minh họa trong Hình 7.8. Biểu đồ trên thể hiện mối quan hệ giữa xác suất lỗi bit (BER) và tỷ số năng lượng trên nhiễu $E_b/N_0$ trong hệ thống truyền thông số. Trục hoành biểu diễn $E_b/N_0$ theo đơn vị [dB], trong khi trục tung biểu diễn BER trên thang logarit. Đường cong cho thấy khi $E_b/N_0$ tăng, BER giảm theo hàm mũ. Ở mức $E_b/N_0$ thấp, BER rất cao, cho thấy hệ thống dễ xảy ra hiện tượng khôi phục sai tín hiệu. Khi $E_b/N_0$ vượt ngưỡng khoảng $10 - 11$ [dB], BER giảm xuống dưới $10^{-6}$, phù hợp hơn cho các ứng dụng thực tế. Biểu đồ BER này thường được sử dụng để đánh giá hiệu năng của các phương pháp điều chế trong môi trường nhiễu AWGN. Dữ liệu cho thấy hệ thống hoạt động hiệu quả hơn khi tăng cường chất lượng tín hiệu so với nhiễu. Vùng $E_b/N_0$ cao cho BER gần như bằng không, thể hiện truyền dữ liệu gần như không lỗi. Đây là tiêu chí quan trọng để thiết kế và tối ưu hóa hệ thống truyền thông không dây. Tổng thể, biểu đồ khẳng định rằng cải thiện tỉ số $E_b/N_0$ giúp nâng cao độ tin cậy của hệ thống.</p>
<div class="th-note"><b>Hình 7.8:</b> Đồ thị BER phụ thuộc vào tỉ số năng lượng bit trên nhiễu $E_b/N_0$.</div>`,
      svg: null
    },
    {
      heading: "7.7 Tổng kết chương",
      bodyHtml: `<p>Trong chương này, chúng ta đã nghiên cứu các khái niệm và phương pháp tính toán xác suất lỗi trong hệ thống truyền thông số. Các nội dung chính bao gồm:</p>
<ul>
  <li>Xác suất lỗi ký hiệu (SER) và xác suất lỗi bit (BER) là hai chỉ tiêu quan trọng để đánh giá chất lượng hệ thống.</li>
  <li>Hàm $\\operatorname{erfc}(x)$ đóng vai trò then chốt trong việc biểu diễn xác suất lỗi cho tín hiệu Gaussian, đặc biệt trong kênh AWGN.</li>
  <li>Quy trình tính SER/BER cho trường hợp điều chế nhị phân đối cực, bao gồm việc xác định vùng quyết định, mô hình hóa tín hiệu nhận và áp dụng tích phân Gaussian.</li>
  <li>Mối quan hệ giữa BER và $E_b/N_0$ cho thấy khi tỉ số này tăng, BER giảm nhanh theo hàm mũ, từ đó cải thiện đáng kể độ tin cậy của hệ thống.</li>
  <li>Các kết quả và đồ thị minh họa cho phép dự đoán và so sánh hiệu năng của các sơ đồ điều chế trong môi trường nhiễu.</li>
</ul>
<p>Kiến thức của chương là nền tảng để phân tích và tối ưu hóa các hệ thống truyền thông trong thực tế, đồng thời hỗ trợ trong việc lựa chọn kỹ thuật điều chế và cấu hình hệ thống phù hợp với yêu cầu về hiệu năng và chất lượng dịch vụ.</p>`,
      svg: null
    },
    {
      heading: "7.8 Bài tập",
      bodyHtml: `<p><b>Bài tập 7.1.</b> Tại sao trong tính toán xác suất lỗi của hệ thống truyền thông với kênh AWGN chúng ta không quan tâm giá trị của hàm $\\operatorname{erfc}(x)$ với miền xác định $x \\in (-\\infty, 0)$?</p>
<p><b>Bài tập 7.2.</b> Một không gian tín hiệu gồm bốn tín hiệu $\\mathcal{M} = \\{s_1 = -3A,\\; s_2 = -s_3 = +A,\\; s_4 = +3A\\}$ (lưu ý: theo thứ tự tăng dần tương ứng với 4-PAM là $s_2 = -A,\\; s_3 = +A$). Hệ thống truyền thông $r = s + n$ với $s \\in \\mathcal{M}$ và $n \\sim \\mathcal{N}(0, N_0/2)$. Định nghĩa vùng Voronoi và xây dựng công thức tính xác suất lỗi ký hiệu SER của hệ thống.</p>
<p><b>Bài tập 7.3.</b> Cho chùm tín hiệu gồm 02 tín hiệu trực giao $s_1(t)$ và $s_2(t)$ được định nghĩa như sau</p>
$$\\mathcal{M} = \\left\\{ s_1(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_0 t),\\; s_2(t) = \\sqrt{\\frac{2E_b}{T}}\\cos(2\\pi f_1 t) \\right\\}, \\qquad (7.41)$$
<p>với ràng buộc $f_2 - f_1 = \\frac{1}{T}$ (tức $|f_1 - f_0| = \\frac{1}{T}$) để đảm bảo tính trực giao của hai tín hiệu. Giải quyết các vấn đề sau đây:</p>
<ol>
  <li>Tính năng lượng của hai tín hiệu trong một chu kỳ.</li>
  <li>Xây dựng cơ sở trực chuẩn và định nghĩa không gian tín hiệu.</li>
  <li>Rời rạc hóa hai tín hiệu $s_1(t)$ và $s_2(t)$ dạng véc-tơ.</li>
  <li>Cho hệ thống $\\mathbf{r} = \\mathbf{s} + \\mathbf{n}$ với $\\mathbf{s}$ là tín hiệu trực giao dạng rời rạc và $\\mathbf{n} \\sim \\mathcal{N}(0, N_0/2)$. Tính xác suất lỗi của hệ thống.</li>
</ol>
<p><b>Bài tập 7.4.</b> Chứng minh rằng với phân phối Gaussian chuẩn $n \\sim \\mathcal{N}(0, \\sigma^2)$, xác suất $\\Pr(n > x)$ có thể viết dưới dạng hàm $\\operatorname{erfc}(x)$ như đã trình bày trong chương, và giải thích ý nghĩa vật lý của kết quả này trong bối cảnh kênh AWGN.</p>
<p><b>Bài tập 7.5.</b> Một hệ thống điều chế nhị phân đối cực có BER được cho bởi công thức:</p>
$$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\qquad (7.42)$$
<p>Tính giá trị $E_b/N_0$ (theo đơn vị dB) cần thiết để đạt $\\mathrm{BER} = 10^{-5}$. So sánh kết quả này với trường hợp yêu cầu $\\mathrm{BER} = 10^{-3}$ và nhận xét.</p>
<p><b>Bài tập 7.6.</b> Viết chương trình Matlab hoặc Python để vẽ đường cong BER lý thuyết của hệ thống BPSK trong kênh AWGN và so sánh với kết quả BER thu được từ mô phỏng Monte Carlo. Chú ý:</p>
<ul>
  <li>Trục hoành: $E_b/N_0$ từ 0 đến 12 [dB].</li>
  <li>Trục tung: BER trên thang logarit.</li>
  <li>Nhận xét sự khớp giữa kết quả mô phỏng và công thức lý thuyết.</li>
</ul>
<p><b>Bài tập 7.7.</b> Giả sử một hệ thống truyền thông số sử dụng điều chế 4-PAM với các mức tín hiệu $\\{-3A, -A, +A, +3A\\}$ qua kênh AWGN.</p>
<ol>
  <li>Xác định khoảng cách tối thiểu $d_{\\min}$ giữa các tín hiệu.</li>
  <li>Viết công thức tính SER của hệ thống theo $E_b/N_0$ và $\\operatorname{erfc}(\\cdot)$.</li>
  <li>Nếu sử dụng ánh xạ Gray, tính BER xấp xỉ từ SER.</li>
</ol>`,
      svg: null
    }
  ],
  examTraps: []
});
