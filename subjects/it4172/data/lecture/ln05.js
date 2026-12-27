window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.lectureNotes = window.STUDY_HUB_IT4172_DATA.lectureNotes || [];

window.STUDY_HUB_IT4172_DATA.lectureNotes.push({
  chapter: 5,
  title: "Ứng dụng xử lý tín hiệu số trong Truyền dẫn số trong mạng truyền thông thế hệ mới",
  slide: "Giáo trình · Ch.5",
  pages: "tr. 136–148",
  shortChapter: 5,
  quizChapter: 5,
  summary: "Nguyên văn Chương 5 giáo trình IT4172: Giới thiệu hệ thống đa ăng-ten thu phát MIMO-OFDM 2×2 (bộ phát QAM, IFFT, tiền tố lặp CP; mô hình kênh fading đa đường 5G TDL-A Monte-Carlo; bộ thu loại bỏ CP và FFT); đề xuất bộ ước lượng kênh hỗ trợ bởi mạng nơ-ron sâu DNN-Aided so với LS và LMMSE; kiến trúc DNN-1, DNN-2 và kết quả mô phỏng MSE, BER theo SNR trong hai kịch bản Doppler fD = 36 Hz và 200 Hz.",
  sections: [
    {
      heading: "Tổng quan Chương 5",
      bodyHtml: `
<p>Trong mạng truyền thông thế hệ mới (như mạng 5G/6G), hệ thống tích hợp nhiều ăng-ten (multiple-input multiple-output - MIMO) sử dụng công nghệ ghép kênh theo tần số trực giao (orthogonal frequency division multiplexing - OFDM) thường được sử dụng để truyền dẫn số. Một hệ thống MIMO-OFDM bao gồm một bộ phát tín hiệu gửi tín hiệu đến bộ thu, như minh họa trong Hình 5.1. Module được hỗ trợ bằng DNN được đánh dấu bằng màu xanh. Ký hiệu: CP là Cyclic Prefix; S/P là Chuyển từ Nối tiếp sang Song song; P/S là Chuyển từ Song song sang Nối tiếp; IFFT là Biến đổi Fourier nhanh ngược; FFT là Biến đổi Fourier nhanh.</p>
<div class="th-note">[Hình 5.1 tr. 136: Mô hình hệ thống MIMO-OFDM được xem xét với bộ phát (Modulation → Layer Mapping → S/P → Pilot Insertion → IFFT → P/S → CP Insertion) và bộ thu (CP Removal → S/P → FFT → LS → DNN → Equalization → P/S → Layer Demapping → Demodulation).]</div>
<div class="th-note">[Hình 5.2 tr. 137: Mô hình kênh MIMO 2×2 trong đó Tx1 và Tx2 là các ăng-ten phát, còn Rx1 và Rx2 là các ăng-ten thu với 4 kênh $h_{11}(\\tau_i, t)$, $h_{12}(\\tau_i, t)$, $h_{21}(\\tau_i, t)$, $h_{22}(\\tau_i, t)$.]</div>
      `,
      svg: null
    },
    {
      heading: "5.1. Giới thiệu về hệ thống đa ăng-ten thu phát sử dụng công nghệ MIMO-OFDM",
      bodyHtml: `
<p>Chúng ta xem xét một hệ thống MIMO-OFDM bao gồm một bộ phát tín hiệu gửi tín hiệu đến bộ thu, như minh họa trong Hình 5.1. Cả bộ phát và bộ thu đều được trang bị hai ăng-ten, do đó tạo ra một mô hình kênh MIMO $2 \\times 2$ như trong Hình 5.2.</p>

<h4>1. Bộ phát</h4>
<p>Ở phía bộ phát, dữ liệu nhị phân được ánh xạ đến các điểm chòm sao (các cụm điểm trên mặt phẳng biểu diễn tín hiệu) bằng cách sử dụng khối điều chế, khối này sử dụng một sơ đồ điều chế như điều chế biên độ cầu phương (QAM). Giả sử rằng hệ thống cần $T$ khe thời gian để truyền dữ liệu và các biểu tượng QAM tại khe thời gian $t$, với $t = 1, \\dots, T$, được kết hợp thành vector dữ liệu $\\mathbf{x}(t) \\in \\mathbb{C}^N$ như sau:</p>
$$\\mathbf{x}(t) = [x_1(t), x_2(t), \\cdots, x_N(t)], \\tag{5.1}$$
<p>trong đó $N$ là tổng số các ký hiệu điều chế. Sau đó, khối ánh xạ lớp sẽ tách vector $\\mathbf{x}(t)$ thành 2 vector $\\mathbf{x}^{\\text{odd}}(t)$ và $\\mathbf{x}^{\\text{even}}(t)$ tương ứng với hai ăng-ten phát như sau:</p>
$$\\mathbf{x}_1(t) = \\mathbf{x}^{\\text{odd}}(t) = [x_1(t), x_3(t), \\cdots, x_{N-1}(t)], \\tag{5.2}$$
$$\\mathbf{x}_2(t) = \\mathbf{x}^{\\text{even}}(t) = [x_2(t), x_4(t), \\cdots, x_N(t)]. \\tag{5.3}$$
<p>Các tín hiệu cho mỗi ăng-ten sau đó được chuyển đổi từ dạng nối tiếp sang song song. Tại khối chèn tín hiệu tham chiếu (pilot insertion block), các ký hiệu tham chiếu (pilot symbols) được cả bộ phát và bộ thu biết trước sẽ được chèn cùng với các sóng mang dữ liệu trong mỗi lớp để phục vụ cho việc ước lượng kênh. Chúng tôi ký hiệu $\\mathbf{x}_a(t)$ với $a = 1, 2$, là các vector thu được sau khối chèn tín hiệu tham chiếu.</p>
<p>Sau đó, khối IFFT (biến đổi Fourier nhanh ngược) được áp dụng lên $\\mathbf{x}_a(t)$ để các tín hiệu được chuyển từ miền tần số sang miền thời gian (ký hiệu là $\\tilde{\\mathbf{x}}_a(t)$):</p>
$$\\tilde{\\mathbf{x}}_a(t) = \\operatorname{IFFT}\\mathbf{x}_a(t). \\tag{5.4}$$
<p>Để tránh nhiễu giữa các ký hiệu (inter-symbol interference), một tiền tố lặp (cyclic prefix) có độ dài $N_G$ được chèn vào mỗi ký hiệu OFDM bằng cách sử dụng khối chèn CP (cyclic prefix). Do đó, tín hiệu được truyền bao gồm tiền tố lặp, ký hiệu là $\\tilde{\\mathbf{x}}_{ga}(t)$, được biểu diễn trong miền thời gian như sau:</p>
$$\\tilde{x}_{ga}(t)_n = \\begin{cases} [\\tilde{x}_a(t)]_{n + N_{\\text{FFT}}}, & n = -N_G, -N_G + 1, \\dots, -1 \\\\ [\\tilde{x}_a(t)]_n, & n = 0, 1, \\dots, N_{\\text{FFT}} - 1 \\end{cases} \\tag{5.5}$$
<p>Trong đó, $N_{\\text{FFT}}$ là kích thước của FFT. Cụ thể hơn, $N_G$ mẫu cuối cùng của $\\tilde{\\mathbf{x}}_a(t)$ được sử dụng như một tiền tố lặp và được chèn vào phần đầu của ký hiệu, tạo thành tín hiệu $\\tilde{\\mathbf{x}}_{ga}(t)$ với độ dài $N_{\\text{FFT}} + N_G$.</p>

<h4>2. Mô hình kênh 5G</h4>
<p>Mô hình kênh 5G MIMO được mô tả trong Hình 5.2 với hai ăng-ten phát và hai ăng-ten thu. Mô hình kênh là kênh fading đa đường, kênh này thay đổi theo thời gian và có tính chọn lọc tần số. Ký hiệu đáp ứng xung kênh thay đổi theo thời gian từ ăng-ten phát thứ $a$ đến ăng-ten thu thứ $b$ ($b = 1, 2$) là $h_{a,b}(\\tau_i, t)$, trong đó $\\tau_i$ là độ trễ truyền dẫn tại đường $i$. Như trong [16], đáp ứng xung kênh thay đổi theo thời gian được điều chế sử dụng phương pháp Monte-Carlo:</p>
$$h_{a,b}(\\tau_i, t) = \\frac{1}{\\sqrt{M}}\\sum_{i=1}^{L} \\rho(i)\\sum_{l=1}^{M} e^{j(2\\pi f_{a,b,l,i}t + \\theta_{a,b,l,i})}\\delta(\\tau - \\tau_i) \\tag{5.6}$$
<p>Trong đó, $M$ là số lượng các hàm điều hòa (harmonic function). $L$ là tổng số đường truyền, với $i = 1, \\cdots, L$. Tần số Doppler và pha Doppler lần lượt được định nghĩa như sau:</p>
$$f_{a,b,l,i} = f_{d,\\max}\\sin(2\\pi u_{a,b,l,i}), \\tag{5.7}$$
$$\\theta_{a,b,l,i} = 2\\pi u_{a,b,l,i} \\tag{5.8}$$
<p>Trong đó, $f_{d,\\max}$ là tần số Doppler lớn nhất. Đáp ứng xung kênh được mô phỏng dựa trên các biến ngẫu nhiên độc lập phân bố đều $u_{a,b,l,i}$ nằm trong khoảng $[0, 1]$. Trong phương trình (5.6), $\\rho(i)$ là công suất trễ tuyến tính tại đường đi thứ $i$. Cụ thể, mô hình TDL-A được định nghĩa bởi tiêu chuẩn 3GPP [15] cho mô hình kênh 5G được sử dụng làm tham chiếu cho cấu hình độ trễ công suất (PDP). Do đó, tín hiệu truyền đi sau khi đi qua kênh đa đường 5G được biểu diễn như sau:</p>
$$\\tilde{\\mathbf{y}}_{gb}(t) = \\sum_{a \\in \\{1,2\\}} \\tilde{\\mathbf{h}}_{a,b}(\\tau, t) \\otimes \\tilde{\\mathbf{x}}_{ga}(t) + \\tilde{\\mathbf{w}}_b(t), \\tag{5.9}$$
<p>trong đó $\\mathbf{h}_{a,b}(\\tau, t) = [h_{a,b}(\\tau_1, t), \\dots, h_{a,b}(\\tau_L, t)]$; $\\tilde{\\mathbf{w}}_b(t)$ là vector nhiễu cộng (additive noise), các phần tử của chúng là các biến ngẫu nhiên độc lập và phân phối đồng nhất theo phân phối Gaussian phức có đối xứng vòng với trung bình bằng không và phương sai $\\sigma_w^2$. $\\otimes$ là toán tử tích chập.</p>

<h4>3. Bộ thu</h4>
<p>Tại máy thu, tiền tố lặp được loại bỏ khỏi tín hiệu đã nhận $\\tilde{\\mathbf{y}}_{gb}(t)$ trên mỗi ăng-ten bởi mô-đun loại bỏ tiền tố lặp để có thể thu được vectơ $\\tilde{\\mathbf{y}}_b(t)$ có độ dài $N_{\\text{FFT}}$. Sau đó, các tín hiệu này được chia thành các sóng mang con song song và được biến đổi thành miền tần số bởi khối FFT, từ đó thu được tín hiệu miền tần số $\\mathbf{y}_b(t)$ như sau:</p>
$$\\mathbf{y}_b(t) = \\operatorname{FFT}\\tilde{\\mathbf{y}}_b(t). \\tag{5.10}$$
<p>Tín hiệu pilot nhận được được trích xuất từ tín hiệu miền tần số để phục vụ cho việc ước lượng kênh. Sau đó, tín hiệu đã xử lý $\\mathbf{y}_b(t)$ được cân bằng và gom thành một chuỗi nối tiếp từ tất cả các ăng-ten thu bởi khối giải ánh xạ lớp. Tín hiệu tiếp tục được giải điều chế theo sơ đồ giải điều chế tương ứng với sơ đồ mà máy phát đã sử dụng. Cuối cùng, tại thời điểm này, đầu ra của mô hình hệ thống MIMO-OFDM thu được dưới dạng chuỗi dữ liệu nhị phân.</p>
      `,
      svg: null
    },
    {
      heading: "5.2. Đề xuất bộ ước lượng kênh DNN-AIDED",
      bodyHtml: `
<p>Phương pháp phát hiện đồng bộ trong truyền thông không dây đòi hỏi phải có thông tin về các kênh truyền giữa máy phát và máy thu, điều mà thông thường có thể đạt được bằng cách sử dụng các kỹ thuật ước lượng kênh. Trong phần này, chúng tôi sẽ trình bày về hai kỹ thuật ước lượng kênh phổ biến, từ đó là động lực giúp chúng tôi có thể áp dụng kiến trúc mạng nơ-ron sâu (DNN) để giảm thiểu sai số ước lượng kênh.</p>

<h4>1. Động lực nghiên cứu</h4>
<p>Miễn là không xảy ra hiện tượng giao thoa giữa các sóng mang, mỗi sóng mang con có thể được biểu diễn như một kênh truyền độc lập, do đó vẫn giữ được tính trực giao giữa các sóng mang con. Tính trực giao này cho phép mỗi thành phần sóng mang con của tín hiệu, như trong phương trình (5.10) được biểu diễn như tích Hadamard của tín hiệu truyền và đáp ứng tần số của kênh (channel frequency response) tại sóng mang con [17] như sau:</p>
<div class="th-note">[Hình 5.3 tr. 140: Cấu trúc tín hiệu điều khiển (pilot) được áp dụng cho hệ thống MIMO-OFDM với khoảng cách $D_t$ theo trục thời gian và $D_f$ theo trục tần số.]</div>
$$\\mathbf{y}_b(t) = \\sum_{a \\in \\{1,2\\}} \\mathbf{h}_{a,b}(t) \\odot \\mathbf{x}_a(t) + \\mathbf{w}_b(t), \\tag{5.11}$$
<p>trong đó $\\odot$ là phép nhân Hadamard, $\\mathbf{w}_b(t)$, $\\mathbf{h}_{a,b}(t)$ và $\\mathbf{x}_a(t)$ lần lượt là các biến đổi Fourier của nhiễu, kênh truyền, và tín hiệu (hay nói cách khác, chúng ta đang làm việc trong miền tần số). Trong một phương pháp ước lượng thông thường, các biểu tượng pilot được giả định là đã biết cả ở bên phát và bên thu, được chèn cùng với dữ liệu trong miền tần số và miền thời gian. Trong bài báo này, chúng tôi áp dụng cấu trúc pilot của hệ thống 5G được định nghĩa trong tiêu chuẩn 3GPP [18], như minh họa ở Hình 5.3. Các biểu tượng pilot được bố trí cách đều trong miền thời gian, ký hiệu là $D_t$, và trong miền tần số, ký hiệu là $D_f$. Các giá trị của $D_t$ và $D_f$ phụ thuộc vào các trường hợp sử dụng khác nhau của hệ thống 5G và đã được định nghĩa trong ví dụ [3].</p>
<div class="th-note"><b>Lưu ý hiệu đính PDF gốc (tr. 140):</b> Trong phương trình (5.11) bản in gõ nhầm chỉ số vector nhiễu là $w_a(t)$ (theo chỉ số ăng-ten thu $b$, ký hiệu đúng là $w_b(t)$).</div>
<p>Trong số tất cả các kỹ thuật ước lượng kênh truyền thống, ước lượng bình phương nhỏ nhất (LS) là một trong những phương pháp phổ biến nhất. Chúng tôi ký hiệu $\\hat{\\mathbf{h}}_{\\text{LS}}$ là ước lượng kênh từ các ăng-ten phát sử dụng phương pháp ước lượng này. Phương pháp LS cung cấp biểu thức cho ước lượng kênh như sau [4]:</p>
$$\\hat{\\mathbf{h}}_{\\text{LS}}(t) = \\bigl(\\mathbf{x}(t)^H \\mathbf{x}(t)\\bigr)^{-1} \\mathbf{x}^H(t)\\mathbf{y}_b(t) \\tag{5.12}$$
<p>trong đó $(\\cdot)^H$ là chuyển vị liên hợp (Hermitian transpose), và</p>
$$\\mathbf{x}(t) = [\\operatorname{diag}(\\mathbf{x}_1(t)),\\; \\operatorname{diag}(\\mathbf{x}_2(t))]^T, \\tag{5.13}$$
<p>là ma trận có kích thước $N_P \\times (2N_P)$ biểu diễn tín hiệu được truyền từ hai ăng-ten phát. $N_P$ là số các tín hiệu pilot trong một ký tự OFDM. Và $(\\cdot)^T$ là phép chuyển vị. Ước lượng kênh từ mỗi ăng-ten phát có thể được biểu diễn như sau:</p>
$$\\hat{\\mathbf{h}}_{\\text{LS}i}(t) = \\bigl[\\hat{h}_{\\text{LS}}(t)_{(i-1)N_P} \\dots \\hat{h}_{\\text{LS}}(t)_{iN_P - 1}\\bigr]^T, \\quad i = 1, 2. \\tag{5.14}$$
<p>Sau đó, các phản hồi kênh từ tất cả các sóng mang con có thể thu được bằng việc áp dụng phương pháp nội suy tuyến tính (linear interpolation method), ký hiệu là $\\hat{\\mathbf{h}}_{\\text{LS}}(t)$. Cần lưu ý rằng ước lượng LS được sử dụng rộng rãi nhờ tính đơn giản của nó. Tuy nhiên, kỹ thuật này không khai thác được thông tin từ nhiễu và các thuộc tính thống kê của kênh trong quá trình ước lượng, do đó có thể dẫn đến lỗi khi ước lượng kênh sẽ cao khi chúng ta áp dụng phương pháp LS trong các môi trường truyền dẫn phức tạp.</p>
<p>Để khắc phục những nhược điểm này, ta có thể sử dụng ước lượng LMMSE, phương pháp này tối thiểu hóa trung bình bình phương sai số và khi đó ước lượng kênh được biểu diễn như sau:</p>
$$\\hat{\\mathbf{h}}_{\\text{LMMSE}i}(t) = \\mathbf{R}_{\\mathbf{h}\\hat{\\mathbf{h}}_{\\text{LS}i}}\\left(\\mathbf{R}_{\\mathbf{h}\\mathbf{h}} + \\frac{\\sigma_w^2}{\\sigma_x^2}\\mathbf{I}_{N_P}\\right)^{-1} \\hat{\\mathbf{h}}_{\\text{LS}i}(t), \\quad i = 1, 2, \\tag{5.15}$$
<p>trong đó $\\hat{\\mathbf{h}}_{\\text{LMMSE}i}(t)$ là kênh truyền được ước lượng bằng phương pháp LMMSE, $\\mathbf{R}_{\\mathbf{h}\\mathbf{h}} = \\mathbb{E}\\{\\mathbf{h}\\mathbf{h}^H\\}$ là ma trận tự tương quan của đáp ứng kênh trong miền tần số với kích thước $N_P \\times N_P$, trong đó $\\mathbb{E}\\{\\cdot\\}$ là toán tử kỳ vọng. $\\mathbf{R}_{\\mathbf{h}\\hat{\\mathbf{h}}_{\\text{LS}i}} = \\mathbb{E}\\{\\mathbf{h}\\hat{\\mathbf{h}}_{\\text{LS}i}^H\\}$ là ma trận tương quan chéo giữa kênh thực tế và kênh ước lượng thu được bởi phương pháp ước lượng LS, với kích thước $N_{\\text{FFT}} \\times N_P$; $\\sigma_x^2$ là phương sai của các tín hiệu truyền đi; $\\mathbf{I}_{N_P}$ là ma trận đơn vị có kích thước $N_P \\times N_P$. Vì nhiễu được xem xét trong ước lượng LMMSE, nên phương pháp này có thể cải thiện độ chính xác của ước lượng kênh. Tuy nhiên, ước lượng LMMSE yêu cầu phải biết trước thông tin về các thuộc tính thống kê của kênh, do đó độ phức tạp tính toán cao hơn so với ước lượng LS. Thêm vào đó, việc thu được phân phối chính xác của phản hồi xung kênh trong thực tế có thể gặp khó khăn [19], do đó hiệu suất của việc ước lượng LMMSE không phải lúc nào cũng được đảm bảo.</p>

<h4>2. Bộ ước lượng kênh DNN-Aided</h4>
<p>Để khắc phục những hạn chế đã được nêu ra của các phương pháp ước lượng LS và LMMSE, chúng tôi đề xuất một phương pháp ước lượng hỗ trợ bởi mạng nơ-ron sâu (DNN) nhằm tối thiểu hóa trung bình bình phương sai số (MSE) giữa ước lượng kênh thu được bằng phương pháp LS so với kênh thực tế. Cấu trúc của phương pháp được mô tả trong Hình 5.4. Trong hình này, cấu trúc DNN được chia thành các lớp bao gồm lớp đầu vào, các lớp ẩn và lớp đầu ra. Lưu ý rằng một DNN có thể có nhiều lớp ẩn. Tuy nhiên, đối với hệ thống MIMO-OFDM được xem xét, cấu trúc DNN đề xuất được thiết kế với 3 lớp ẩn, mỗi lớp bao gồm nhiều neuron.</p>
<div class="th-note">[Hình 5.4 tr. 142: Cấu trúc mạng nơ-ron sâu (DNN) gồm lớp đầu vào 8 nút (phần thực và phần ảo của 4 kênh ước lượng LS), 3 lớp ẩn và lớp đầu ra 8 nút.]</div>
<p><b>Bảng 5.1 — Bảng I: ARCHITECTURE OF DNN MODELS FOR CHANNEL ESTIMATION</b></p>
<table class="fc-table">
  <thead><tr><th>Layer</th><th>DNN-1 (Nodes)</th><th>DNN-1 ($f(\\cdot)$)</th><th>DNN-2 (Nodes)</th><th>DNN-2 ($f(\\cdot)$)</th></tr></thead>
  <tbody>
    <tr><td>Input layer</td><td>8</td><td>-</td><td>8</td><td>-</td></tr>
    <tr><td>Hidden layer 1</td><td>16</td><td>tanh</td><td>32</td><td>tanh</td></tr>
    <tr><td>Hidden layer 2</td><td>16</td><td>tanh</td><td>32</td><td>tanh</td></tr>
    <tr><td>Hidden layer 3</td><td>16</td><td>tanh</td><td>32</td><td>tanh</td></tr>
    <tr><td>Output layer</td><td>8</td><td>-</td><td>8</td><td>-</td></tr>
  </tbody>
</table>
<p>Đặc biệt, một neuron là một đơn vị tính toán thực hiện phép tính sau đây:</p>
$$o = f(z) = f\\!\\left(\\sum_{i=1}^{M} w_i x_i + b\\right), \\tag{5.16}$$
<p>trong đó $M$ là số lượng đầu vào của neuron này, $x_i$ là đầu vào thứ $i$ ($i = 1, \\dots, M$); $w_i$ là trọng số thứ $i$ tương ứng với đầu vào thứ $i$; $b$ là độ chệch (bias) và $o$ là đầu ra của neuron này. Trong (5.16), $f(\\cdot)$ được biết đến như là hàm kích hoạt, dùng để đặc trưng hóa tính phi tuyến của dữ liệu. Trong đó, chúng tôi sử dụng hàm tanh làm hàm kích hoạt, được biểu diễn như sau:</p>
$$f(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}}. \\tag{5.17}$$
<p>Để tối thiểu hóa trung bình bình phương sai số (MSE), phương pháp ước lượng hỗ trợ bởi mạng nơ-ron sâu (DNN) sẽ học thông tin kênh thực tế dựa trên các ước lượng kênh thu được từ ước lượng LS làm đầu vào. Cụ thể, chúng tôi định nghĩa một mẫu đầu vào cho quá trình huấn luyện như sau:</p>
$$\\mathcal{M}_{nt} = \\bigl\\{\\operatorname{Re}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_0\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_0\\}, \\dots, \\operatorname{Re}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_3\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_3\\}\\bigr\\}, \\tag{5.18}$$
<p>với chỉ số $n$ là mẫu thứ $n$; $\\operatorname{Re}\\{\\cdot\\}$ và $\\operatorname{Im}\\{\\cdot\\}$ lần lượt là phần thực và phần ảo của một số phức. Đầu ra của mạng nơ-ron là:</p>
$$\\mathcal{O}_{nt} = \\bigl\\{\\operatorname{Re}\\{[\\hat{\\mathbf{h}}^n(t)]_0\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}^n(t)]_0\\}, \\dots, \\operatorname{Re}\\{[\\hat{\\mathbf{h}}^n(t)]_3\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}^n(t)]_3\\}\\bigr\\}, \\tag{5.19}$$
<p>với $\\hat{\\mathbf{h}}^n(t)$ là đầu ra của mạng nơ-ron tại mẫu thứ $n$. Trong (5.18) và (5.19), chúng tôi tách ước lượng kênh thành phần thực và phần ảo để xử lý các số phức cho mạng nơ-ron. Quá trình học xử lý việc ánh xạ từng phần một như sau:</p>
$$\\bigl(\\operatorname{Re}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_s\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}_{\\text{LS}}^n(t)]_s\\}\\bigr) \\to \\bigl(\\operatorname{Re}\\{[\\hat{\\mathbf{h}}^n(t)]_s\\},\\; \\operatorname{Im}\\{[\\hat{\\mathbf{h}}^n(t)]_s\\}\\bigr), \\quad s = 0, \\dots, 3 \\tag{5.20}$$
<p>Kết quả mong muốn là đầu ra của mạng nơ-ron phải khớp chính xác với kênh thực tế. Mục tiêu của ước lượng hỗ trợ bởi DNN là tối thiểu hóa trung bình bình phương sai số (MSE) giữa việc dự đoán và các kênh thực tế. Do đó, hàm mất mát được sử dụng trong quá trình huấn luyện được định nghĩa như sau:</p>
$$\\mathcal{L}(\\mathcal{W}, \\mathcal{B}) = \\frac{1}{NT}\\sum_{n=1}^{N}\\sum_{t=1}^{T} \\bigl\\|\\hat{\\mathbf{h}}^n(t) - \\mathbf{h}^n(t)\\bigr\\|_2^2, \\tag{5.21}$$
<p>trong đó, $N$ là số lượng các mẫu dữ liệu được sử dụng để huấn luyện, và $\\mathbf{h}^n(t)$ là kênh thực tế tương ứng với $\\hat{\\mathbf{h}}^n(t)$. Các tham số $\\mathcal{W}$ và $\\mathcal{B}$ bao gồm tất cả các trọng số và độ chệch, tương ứng. Từ một tập hợp các giá trị khởi tạo, trọng số và độ chệch được cập nhật bằng cách tối thiểu hóa hàm mất mát (5.21) thông qua quá trình lan truyền tiến và ngược [12].</p>
<div class="th-note"><b>Ghi chú 1:</b> Hàm mất mát (5.21) thiết lập một phương pháp học có giám sát. Điều này dựa trên thực tế rằng các kênh thực tế có sẵn trong giai đoạn huấn luyện, điều này đạt được nếu công suất của tín hiệu pilot hoặc khoảng thời gian tương quan đủ lớn. Do đó, phương pháp đề xuất có thể vượt trội hơn so với phương pháp ước lượng LS. Trong tương lai, chúng ta có thể nghiên cứu hiệu suất của hệ thống học không giám sát cùng với thông tin trạng thái kênh không hoàn hảo.</div>
<p>Để huấn luyện và kiểm tra mạng nơ-ron đề xuất, một tập dữ liệu với $250{.}880$ mẫu được thu thập. Chúng tôi sử dụng $70\\%$ dữ liệu cho việc huấn luyện (training set), $15\\%$ dữ liệu cho tập kiểm thử (validation set), và $15\\%$ dữ liệu để kiểm tra (test set). Trong bài báo này, hai mô hình DNN, được gán nhãn là DNN-1 và DNN-2, được đề xuất cho việc ước lượng kênh với 5 lớp, bao gồm lớp đầu vào, 3 lớp ẩn, và lớp đầu ra. Như được minh họa trong Bảng 5.1, số lượng nơ-ron của từng lớp lần lượt là 8, 16, 16, 16, 8 cho DNN-1. Trong khi đó, số lượng nơ-ron của các lớp là 8, 32, 32, 32, 8 cho DNN-2. Lưu ý rằng số lượng nơ-ron trong các lớp đầu vào và đầu ra tương ứng với tổng số phần thực và phần ảo của 4 kênh truyền là 8.</p>
      `,
      svg: null
    },
    {
      heading: "5.3. Kết quả mô phỏng",
      bodyHtml: `
<p>Để đánh giá hiệu suất của phương pháp ước lượng kênh hỗ trợ bởi DNN, chúng tôi đã thực hiện một vài mô phỏng và kết quả thu được được so sánh với các phương pháp ước lượng LS thông thường và LMMSE bằng cách sử dụng tỷ lệ lỗi bit (BER) và trung bình bình phương sai số (MSE) theo tỷ lệ tín hiệu trên nhiễu (SNR). Các tham số thiết lập của hệ thống MIMO-OFDM được trình bày trong Bảng 5.2, và các tham số được sử dụng cho mô hình DNN nằm trong Bảng 5.3. Trong các phép mô phỏng, chúng tôi sử dụng mô hình kênh đa đường truyền fading với cấu hình trễ công suất TDL-A như đã đề cập ở Mục 5.1. Để so sánh, các phương pháp ước lượng LS và LMMSE cũng được đưa vào làm đối tượng so sánh.</p>
<div class="th-note">[Hình 5.5 tr. 144 &amp; Hình 5.6 tr. 145: Đồ thị MSE của ước lượng kênh thay đổi theo SNR cho kịch bản thứ nhất ($f_D = 36\\,\\text{Hz}$) và kịch bản thứ hai ($f_D = 200\\,\\text{Hz}$).]</div>
<p><b>Bảng 5.2 — Bảng II: Tham số cho hệ thống MIMO-OFDM</b></p>
<table class="fc-table">
  <thead><tr><th>Parameters</th><th>Values</th></tr></thead>
  <tbody>
    <tr><td>MIMO</td><td>2×2</td></tr>
    <tr><td>FFT size</td><td>512</td></tr>
    <tr><td>Cyclic prefix</td><td>64</td></tr>
    <tr><td>Type of modulation</td><td>QPSK</td></tr>
    <tr><td>Channel PDP</td><td>TDL-A</td></tr>
    <tr><td>Maximum Doppler frequency</td><td>36 Hz, 200 Hz</td></tr>
    <tr><td>Noise model</td><td>Gaussian Noise</td></tr>
  </tbody>
</table>
<p>Để nghiên cứu hiệu suất của tất cả các phương pháp ước lượng kênh đang xét trong hệ thống MIMO-OFDM thông qua mô hình kênh 5G, hai kịch bản khác nhau tương ứng với tốc độ di chuyển của thiết bị di động đã được nghiên cứu: Trong kịch bản đầu tiên, máy thu di chuyển với tốc độ thấp, do đó tần số Doppler tối đa là $36\\,\\text{Hz}$. Các ký hiệu pilot được chèn vào cùng với dữ liệu trong cả miền tần số và thời gian. Vì kênh thay đổi chậm theo thời gian, khoảng cách pilot trong miền thời gian là $D_t = 4$ và trong miền tần số là $D_f = 2$; Trong kịch bản thứ hai, tốc độ di chuyển cao, dẫn đến tần số Doppler tối đa là $200\\,\\text{Hz}$. Trong kịch bản này, thiết lập $D_t = D_f = 2$ để đối phó với sự thay đổi nhanh chóng của kênh theo thời gian.</p>
<div class="th-note">[Hình 5.7 tr. 146 &amp; Hình 5.8 tr. 147: Đồ thị BER của ước lượng kênh thay đổi theo SNR cho kịch bản thứ nhất ($f_D = 36\\,\\text{Hz}$) và kịch bản thứ hai ($f_D = 200\\,\\text{Hz}$).]</div>
<p><b>Bảng 5.3 — Bảng III: Tham số cho mô hình mạng neural sâu</b></p>
<table class="fc-table">
  <thead><tr><th>Parameters</th><th>Values</th></tr></thead>
  <tbody>
    <tr><td>Training function</td><td>Levenberg-Marquardt</td></tr>
    <tr><td>Maximum number of epochs</td><td>300</td></tr>
    <tr><td>Mini-batch size</td><td>8</td></tr>
    <tr><td>Training error</td><td>$10^{-5}$</td></tr>
    <tr><td>Gradient descent accuracy</td><td>$10^{-7}$</td></tr>
    <tr><td>Learning rate</td><td>0.01</td></tr>
    <tr><td>Maximum validation failures</td><td>6</td></tr>
  </tbody>
</table>
<p>Hình 5.5 và 5.6 thể hiện trung bình bình phương sai số (MSE) của các phương pháp ước lượng kênh khác nhau khi sử dụng lần lượt các kịch bản thứ nhất và thứ hai. Trong mô phỏng, điều chế QPSK (quadrature phase-shift keying) được sử dụng để điều chế dữ liệu truyền đi. Như được minh họa trong Hình 5.5 và 5.6, tất cả các phương pháp ước lượng kênh đều cho thấy MSE giảm dần khi SNR tăng lên. Trong cả hai kịch bản, phương pháp ước lượng LS cho hiệu suất MSE kém nhất do không xét đến thông tin thống kê của kênh (statistical channel information) trong quá trình ước lượng. Ngược lại, phương pháp LMMSE khai thác ma trận trung bình và hiệp phương sai, dẫn đến hiệu suất MSE tốt hơn so với phương pháp LS.</p>
<p>Các phương pháp học sâu đề xuất của chúng tôi mang lại hiệu suất MSE tốt nhất, đặc biệt là ở các mức SNR thấp và trung bình. Khi SNR tăng trên $13\\,\\text{dB}$, các phương pháp dựa trên học sâu lại cho MSE kém hơn so với phương pháp LMMSE. Điều này có thể là do cấu trúc của các mô hình DNN vẫn chưa được tối ưu hóa ở các mức SNR cao và các siêu tham số cần được tinh chỉnh cẩn thận hơn. Mặc dù mô hình DNN-2 có nhiều neuron hơn trong mỗi lớp ẩn so với mô hình DNN-1, nhưng kết quả chỉ khác nhau một chút. Điều này cho thấy rằng một cấu trúc DNN phức tạp hơn không nhất thiết sẽ mang lại độ chính xác cao hơn. Mặc dù các ký hiệu pilot được chèn dày hơn trong miền thời gian ở kịch bản thứ hai với tốc độ di chuyển cao của máy thu, MSE của cả bốn phương pháp ước lượng kênh đều tệ hơn so với kịch bản thứ nhất do tác động nghiêm trọng của hiệu ứng Doppler.</p>
<p>Chúng tôi xem xét hiệu suất tỷ lệ lỗi bit (BER) của các kịch bản đang xét trong Hình 5.7 và 5.8 với các phương pháp ước lượng kênh như trên. Khi xem xét hiệu suất của BER, sự khác biệt giữa các phương pháp ước tính kênh không được thấy rõ ràng. Tuy nhiên, chúng tôi vẫn thấy rằng phương pháp ước lượng LS cho hiệu suất kém nhất trong cả hai kịch bản, trong khi hiệu suất mà BER đạt được của các phương pháp còn lại gần như tương đương nhau. Mặc dù phương pháp ước lượng LS có hiệu suất kém hơn, nhưng sự chênh lệch tương đối nhỏ. Điều này có thể được giải thích bởi việc hàm mất mát được định nghĩa để giảm thiểu sai số ước lượng kênh thay vì sử dụng chỉ số BER. Ngoài ra, Hình 5.7 và 5.8 cũng cho thấy sự cải thiện đáng kể của tỷ lệ lỗi bit (BER) khi tăng mức SNR, giúp đối phó hiệu quả hơn với các hiệu ứng Doppler. Ví dụ, ở tần số Doppler $f_D = 36\\,\\text{Hz}$, BER cải thiện gấp 10 lần nếu mức SNR tăng từ $5\\,\\text{dB}$ lên $10\\,\\text{dB}$.</p>
<div class="th-note"><b>Tài liệu tham khảo (tr. 148):</b><br/>
[1] Nguyễn Quốc Trung, <i>Xử lý tín hiệu và lọc số</i>, NXB Khoa học và Kỹ thuật, 2006.<br/>
[2] Quách Tuấn Ngọc, <i>Xử lý tín hiệu số</i>, NXB Giáo dục, 1995.<br/>
[3] A. W. Oppenheim, A. S. Willsky, <i>Signals and Systems</i>, 2nd Ed., Prentice Hall, 2015.<br/>
[4] A. V. Oppenheim, R. W. Schafer, <i>Discrete-Time Signal Processing</i>, 3rd Ed., Prentice Hall, 2009.<br/>
[5] J. G. Proakis, D. G. Manolakis, <i>Digital Signal Processing. Principles, Algorithms, and Applications</i>, 4th Ed., Prentice Hall, 2007.</div>
      `,
      svg: null
    }
  ],
  examTraps: [
    "<b>Vai trò của tiền tố vòng (Cyclic Prefix – CP) trong OFDM:</b> Sao chép phần cuối của ký hiệu OFDM lên đầu để chống nhiễu liên ký hiệu (ISI) và nhiễu liên sóng mang (ICI) do kênh truyền đa đường gây ra, với điều kiện độ dài CP lớn hơn hoặc bằng độ trễ trải tối đa của kênh.",
    "<b>So sánh ước lượng kênh LS và LMMSE:</b> Phương pháp LS không sử dụng thông tin thống kê của kênh (ma trận trung bình và hiệp phương sai) nên có sai số MSE kém nhất; ngược lại LMMSE khai thác thống kê kênh nên đạt MSE thấp hơn đáng kể.",
    "<b>Hiệu năng học sâu (DNN) theo SNR:</b> Theo kết quả mô phỏng trong giáo trình, DNN cho MSE tốt nhất ở vùng SNR thấp và trung bình, nhưng khi SNR vượt trên $13\\,\\text{dB}$ thì MSE của DNN lại kém hơn LMMSE (do kiến trúc và siêu tham số chưa tối ưu ở SNR cao).",
    "<b>Khoảng cách BER và ảnh hưởng Doppler:</b> Vì hàm mất mát của DNN được tối ưu theo sai số ước lượng kênh (MSE) thay vì BER nên chênh lệch BER giữa LS và các phương pháp còn lại khá nhỏ. Khi tốc độ di chuyển tăng (Doppler lớn), dù chèn pilot dày hơn thì MSE vẫn xấu đi rõ rệt."
  ]
});
