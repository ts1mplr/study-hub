window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 1,
  title: "Giới thiệu kỹ thuật truyền thông",
  slide: "Lec01",
  summary: "Tổng quan từ giao tiếp, viễn thông, sóng vô tuyến, số hóa tín hiệu (lấy mẫu Nyquist, lượng tử hóa, mã hóa), kiến trúc hệ thống truyền thông số 5–8 khối và fading, băng thông & dung lượng kênh Shannon (cùng giới hạn B → ∞), lịch sử 1G–5G, Wi-Fi/Bluetooth/vệ tinh và định hướng đào tạo SoICT.",
  sections: [
    {
      heading: "1.1 Khái niệm truyền thông & Bảng ký hiệu giáo trình",
      bodyHtml: `
<details class="th-ex">
  <summary>📖 Bảng ký hiệu toán học dùng trong giáo trình (tr. iv–v)</summary>
  <div class="th-ex-body">
    <p>Dưới đây là toàn bộ các ký hiệu toán học quy ước trong suốt bài giảng <i>IT4593 – Nhập môn kỹ thuật truyền thông</i>:</p>
    <table class="fc-table">
      <thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th></tr></thead>
      <tbody>
        <tr><td>$\\mathbb{Z}_2$</td><td>Tập hợp số nhị phân $\\{0, 1\\}$</td></tr>
        <tr><td>$\\mathbb{R}$</td><td>Tập hợp số thực</td></tr>
        <tr><td>$\\mathbb{C}$</td><td>Tập hợp số phức</td></tr>
        <tr><td>$\\mathcal{H}_2$ (tổng quát $\\mathcal{H}_k$)</td><td>Không gian Hamming (chiều dài 2 bit, hoặc tổng quát $k$ bit)</td></tr>
        <tr><td>$d_H(\\mathbf{u}, \\mathbf{v})$</td><td>Khoảng cách Hamming giữa hai véc-tơ nhị phân $\\mathbf{u}$ và $\\mathbf{v}$</td></tr>
        <tr><td>$\\infty$</td><td>Dương vô cùng (tương đương với $+\\infty$)</td></tr>
        <tr><td>$-\\infty$</td><td>Âm vô cùng</td></tr>
        <tr><td>$j$</td><td>Số ảo đơn vị với $j^2 = -1$</td></tr>
        <tr><td>$(\\cdot)^*$</td><td>Phép lấy liên hiệp phức</td></tr>
        <tr><td>$\\operatorname{Re}(x)$</td><td>Phép lấy phần thực của số phức $x$</td></tr>
        <tr><td>$\\mathbf{x}$</td><td>Véc-tơ $x$</td></tr>
        <tr><td>$\\mathcal{M}$</td><td>Chùm tín hiệu với các tín hiệu liên tục</td></tr>
        <tr><td>$\\mathbf{M}$</td><td>Chùm tín hiệu với các tín hiệu rời rạc (trong giáo trình phân biệt bằng kiểu chữ)</td></tr>
        <tr><td>$\\mathcal{B}$</td><td>Cơ sở trực chuẩn</td></tr>
        <tr><td>$\\mathcal{S}$</td><td>Không gian tín hiệu</td></tr>
        <tr><td>$\\mathcal{V}(\\cdot)$</td><td>Vùng Voronoi</td></tr>
        <tr><td>$\\Pr(X)$</td><td>Xác suất của sự kiện $X$</td></tr>
        <tr><td>$\\Pr(X \\mid Y)$</td><td>Xác suất sự kiện $X$ xảy ra với điều kiện sự kiện $Y$ đã xảy ra</td></tr>
        <tr><td>$E\\{X\\}$</td><td>Kỳ vọng của biến ngẫu nhiên / sự kiện $X$</td></tr>
        <tr><td>$\\mathcal{N}(\\mu, \\sigma^2)$</td><td>Phân phối Gaussian với kỳ vọng $\\mu$ và phương sai $\\sigma^2$</td></tr>
        <tr><td>$\\lim_{x \\to \\infty}$</td><td>Giới hạn khi $x$ tiến tới tiệm cận (vô cùng)</td></tr>
        <tr><td>$\\mathcal{F}\\{\\cdot\\}$</td><td>Biến đổi Fourier</td></tr>
        <tr><td>$\\otimes$</td><td>Phép lấy tích chập</td></tr>
        <tr><td>$E_g$</td><td>Năng lượng của tín hiệu $g(t)$</td></tr>
        <tr><td>$P_g$</td><td>Công suất của tín hiệu $g(t)$</td></tr>
        <tr><td>$G_s(f)$</td><td>Hàm mật độ phổ công suất của tín hiệu $s(t)$</td></tr>
        <tr><td>$R_s(\\tau)$</td><td>Hàm tự tương quan của tín hiệu $s(t)$ với độ rộng cửa sổ (độ trễ) $\\tau$</td></tr>
        <tr><td>$\\arg\\max$</td><td>Hàm đối số của giá trị cực đại</td></tr>
        <tr><td>$\\arg\\min$</td><td>Hàm đối số của giá trị cực tiểu</td></tr>
        <tr><td>$\\exp(x)$</td><td>Hàm số mũ với biến $x$ (tức $e^x$)</td></tr>
        <tr><td>$\\sin(x)$</td><td>Hàm sin với biến $x$</td></tr>
        <tr><td>$\\cos(x)$</td><td>Hàm cos với biến $x$</td></tr>
        <tr><td>$\\operatorname{erfc}(x)$</td><td>Hàm sai số bù $\\operatorname{erfc}(x)$ với biến $x$</td></tr>
        <tr><td>$\\operatorname{sinc}(x)$</td><td>Hàm $\\operatorname{sinc}(x) = \\dfrac{\\sin(\\pi x)}{\\pi x}$</td></tr>
        <tr><td>$\\delta(t)$</td><td>Xung Dirac với biến $t$</td></tr>
        <tr><td>$P_T(t)$</td><td>Xung chữ nhật với biến $t$ trong chu kỳ $T$</td></tr>
        <tr><td>$\\operatorname{rec}(t)$</td><td>Xung chữ nhật với biến $t$</td></tr>
        <tr><td>$\\triangle_T(t)$</td><td>Xung tam giác với biến $t$ trong chu kỳ $T$</td></tr>
      </tbody>
    </table>
  </div>
</details>

<div class="th-def">
  <b>Định nghĩa (Truyền thông / Giao tiếp – Communication):</b> Từ <i>"communication"</i> bắt nguồn từ tiếng Latin <i>"communicare"</i>, mang nghĩa <b>"chia sẻ"</b> hoặc <b>"làm cho phổ biến"</b>. Giao tiếp là quá trình truyền đạt và chia sẻ thông tin giữa các cá nhân hoặc nhóm người nhằm đạt được sự thấu hiểu lẫn nhau, trong đó điều cốt lõi là mọi người đều nắm bắt và hiểu đúng nội dung (ý tưởng) được truyền tải.
</div>

<h4>Tiến hóa các hình thức giao tiếp truyền thống &amp; công nghệ in</h4>
<ul>
  <li><b>Hình thức sơ khai:</b> Lời nói, hình vẽ/khắc và chữ viết.</li>
  <li><b>TK 11 (khoảng những năm 1040):</b> Người Trung Quốc phát minh kỹ thuật <b>in chữ rời</b>, đặt nền móng lưu giữ thông tin dạng văn bản.</li>
  <li><b>Năm 1440:</b> Johannes Gutenberg cách mạng hóa ngành in với <b>máy in chữ kim loại</b>.</li>
  <li><b>Năm 1844:</b> Charles Fenerty giải quyết bài toán nguồn cung giấy bằng cách tạo ra <b>giấy từ bột gỗ</b>.</li>
  <li><b>Năm 1958:</b> Chester Carlson giới thiệu chiếc <b>máy photocopy giấy thường</b> đầu tiên phù hợp môi trường văn phòng, mở ra kỷ nguyên mới trong sao chép và lưu trữ tài liệu.</li>
</ul>

<h4>Giao tiếp trong kỷ nguyên hiện đại</h4>
<ul>
  <li><b>Kênh số hóa &amp; tức thời:</b> Điện thoại, email, tin nhắn, mạng xã hội và họp trực tuyến (Zoom, Microsoft Teams, Google Meet...) giúp vượt qua giới hạn không gian và thời gian.</li>
  <li><b>Giao tiếp phi ngôn ngữ:</b> Nét mặt, cử chỉ, ánh mắt, ngôn ngữ hình thể đóng vai trò truyền tải cảm xúc và thái độ.</li>
  <li><b>Công nghệ mới tích hợp:</b> Trí tuệ nhân tạo (AI), thực tế ảo (VR), thực tế tăng cường (AR) và chatbot đang tái định hình trải nghiệm kết nối trong cả đời sống cá nhân lẫn công việc.</li>
</ul>
<p>Tóm lại, giao tiếp ngày nay không chỉ là truyền đạt dữ liệu mà là sự kết nối toàn diện về cảm xúc, hình ảnh, âm thanh và công nghệ trong một xã hội toàn cầu hóa, tương tác liên tục.</p>
      `,
      svg: null
    },
    {
      heading: "1.2 Khái niệm viễn thông & Phân loại sóng vô tuyến",
      bodyHtml: `
<div class="th-def">
  <b>Định nghĩa (Viễn thông – Telecommunication):</b> Kết hợp giữa hai yếu tố <b>khoảng cách</b> và <b>giao tiếp</b>. Từ gốc Hy Lạp/Latin: <i>"tele"</i> = xa, <i>"communication"</i> = giao tiếp. Viễn thông là quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua phương tiện kỹ thuật như <b>sóng vô tuyến, cáp quang, vệ tinh hoặc mạng Internet</b>.
</div>

<h4>Phân loại sóng vô tuyến theo bước sóng và tần số <i>(kiến thức nền bổ trợ cho bài giảng)</i></h4>
<div class="th-note">
  <b>Ghi chú:</b> Giáo trình PDF nêu viễn thông dùng sóng vô tuyến nhưng không kẻ bảng băng tần. Bảng dưới đây bổ sung phân loại 4 dải sóng vô tuyến kinh điển (dài, trung, ngắn, cực ngắn) thường gặp trong môn học và câu hỏi lý thuyết:
</div>
<table class="fc-table">
  <thead>
    <tr><th>Loại sóng</th><th>Băng tần / Tần số $f$</th><th>Bước sóng $\\lambda = c/f$</th><th>Đặc tính lan truyền</th><th>Ứng dụng tiêu biểu</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Sóng dài</b> (LF)</td>
      <td>$30 \\text{ kHz} - 300 \\text{ kHz}$</td>
      <td>$1 \\text{ km} - 10 \\text{ km}$</td>
      <td>Lan truyền theo <b>sóng đất</b>, ít bị hấp thụ bởi nước, nhiễu xạ tốt quanh địa hình</td>
      <td>Liên lạc tàu ngầm, dẫn đường hàng hải/hàng không, đài AM công suất lớn</td>
    </tr>
    <tr>
      <td><b>Sóng trung</b> (MF)</td>
      <td>$300 \\text{ kHz} - 3 \\text{ MHz}$</td>
      <td>$100 \\text{ m} - 1 \\text{ km}$</td>
      <td>Ban ngày đi bằng sóng đất; ban đêm phản xạ tầng điện ly đi xa hơn</td>
      <td>Phát thanh AM thương mại, dẫn đường vô tuyến</td>
    </tr>
    <tr>
      <td><b>Sóng ngắn</b> (HF)</td>
      <td>$3 \\text{ MHz} - 30 \\text{ MHz}$</td>
      <td>$10 \\text{ m} - 100 \\text{ m}$</td>
      <td>Phản xạ nhiều lần giữa tầng điện ly và mặt đất (<b>sóng trời</b>), truyền xuyên lục địa</td>
      <td>Phát thanh quốc tế, liên lạc vô tuyến tầm xa, hàng hải/quân sự</td>
    </tr>
    <tr>
      <td><b>Sóng cực ngắn</b> (VHF/UHF/SHF/EHF)</td>
      <td>$30 \\text{ MHz} - 300 \\text{ GHz}$</td>
      <td>$1 \\text{ mm} - 10 \\text{ m}$</td>
      <td>Đi thẳng trong tầm nhìn (<b>LOS – Line of Sight</b>), xuyên tầng điện ly tốt, băng thông rộng</td>
      <td>FM, TV, mạng di động 1G–5G, Wi-Fi, Bluetooth, radar, vệ tinh</td>
    </tr>
  </tbody>
</table>
      `,
      svg: null
    },
    {
      heading: "1.3 Số hóa và dữ liệu số (ADC, sai số lượng tử & so sánh)",
      bodyHtml: `
<h4>Từ dữ liệu đến giá trị (Tháp DIKW)</h4>
<p>Hệ thống truyền thông hiện đại ưu tiên tín hiệu số vì dễ xử lý bằng máy tính, chống chịu nhiễu tốt, dễ lưu trữ và chia sẻ. Quá trình chuyển hóa tạo giá trị từ dữ liệu được mô tả bởi tháp 4 tầng:</p>
<ol>
  <li><b>Dữ liệu (Data):</b> Tập hợp giá trị rời rạc hoặc liên tục mô tả số lượng, chất lượng, sự kiện, số liệu thống kê... (trong truyền thông tồn tại dưới dạng tín hiệu vật lý: điện áp, dòng điện, sóng điện từ). <i>Thao tác chuyển tiếp:</i> Thu thập (Collecting) &amp; Tổ chức dữ liệu (Organizing).</li>
  <li><b>Thông tin (Information):</b> Dữ liệu được phân tích và đặt trong ngữ cảnh có ý nghĩa. <i>Thao tác chuyển tiếp:</i> Tóm tắt (Summarizing) &amp; Phân tích (Analyzing).</li>
  <li><b>Tri thức (Knowledge):</b> Thông tin được tổng hợp, kết nối với kinh nghiệm thực tiễn. <i>Thao tác chuyển tiếp:</i> Tổng hợp (Synthesizing) &amp; Ra quyết định (Decision-making).</li>
  <li><b>Giá trị (Value):</b> Ứng dụng tri thức để giải quyết vấn đề và tạo hiệu quả thực tế.</li>
</ol>

<h4>Ba bước số hóa tín hiệu tương tự sang số (ADC – Analog-to-Digital Conversion)</h4>
<p>Tín hiệu tự nhiên thường ở dạng tương tự (liên tục cả thời gian lẫn biên độ) – "không thân thiện" với máy tính. Quá trình số hóa gồm <b>3 bước chính</b>:</p>
<ol>
  <li><b>Lấy mẫu (Sampling):</b> Đo giá trị tín hiệu tại các thời điểm rời rạc cách đều chu kỳ $T_s = 1/f_s$. Theo <b>định lý Fourier</b>, mọi tín hiệu đều phân rã được thành tổng các hàm điều hòa ($\\sin, \\cos$): tín hiệu tuần hoàn có phổ rời rạc, tín hiệu không tuần hoàn có phổ liên tục. Biết được tần số lớn nhất $f_{\\max}$, áp dụng <b>định lý Nyquist–Shannon</b>:
    <div class="th-thm">
      <b>Định lý lấy mẫu Nyquist–Shannon:</b> Để khôi phục chính xác tín hiệu gốc mà không bị méo (không xảy ra <i>aliasing</i>), tần số lấy mẫu $f_s$ phải thỏa mãn:
      $$f_s \\ge 2 f_{\\max}$$
      Nếu $f_s &lt; 2 f_{\\max}$, sẽ xảy ra hiện tượng <b>chồng phổ (aliasing)</b> khiến tín hiệu khôi phục bị sai lệch.
    </div>
  </li>
  <li><b>Lượng tử hóa (Quantization):</b> Sau khi lấy mẫu, mỗi mẫu vẫn là số thực liên tục, cần ánh xạ về <b>mức rời rạc gần nhất</b> trong một tập hữu hạn $L$ mức lượng tử. Số mức càng nhiều (số bit/mẫu càng lớn) thì sai số lượng tử càng nhỏ, chất lượng cao hơn nhưng tốn dung lượng lưu trữ và tốc độ bit hơn.</li>
  <li><b>Mã hóa (Encoding):</b> Biểu diễn mỗi mức lượng tử thành một chuỗi bit <code>0</code> và <code>1</code> để truyền/lưu trữ. Trên kênh nhiễu, máy thu chỉ cần phân biệt được mức "0" và "1", đồng thời có thể tái tạo nguyên vẹn bằng <b>bộ lặp (repeaters)</b> mà không tích lũy nhiễu như tín hiệu tương tự.</li>
</ol>

<h4>Bốn thông số đặc trưng của bộ chuyển đổi ADC &amp; Sai số lượng tử <i>(bổ trợ công thức chuẩn)</i></h4>
<table class="fc-table">
  <thead><tr><th>Thông số</th><th>Ký hiệu &amp; Công thức</th><th>Ý nghĩa</th></tr></thead>
  <tbody>
    <tr><td><b>1. Tần số lấy mẫu</b></td><td>$f_s = \\dfrac{1}{T_s} \\ge 2 f_{\\max}$ [Hz]</td><td>Số mẫu thu được trong 1 giây; quyết định khả năng tránh aliasing</td></tr>
    <tr><td><b>2. Số bit mã hóa mỗi mẫu (độ phân giải)</b></td><td>$n$ [bit/mẫu]</td><td>Độ chi tiết khi biểu diễn mỗi giá trị lượng tử</td></tr>
    <tr><td><b>3. Số mức lượng tử</b></td><td>$L = 2^n$ mức</td><td>Tập hữu hạn giá trị rời rạc mà mẫu được ánh xạ tới</td></tr>
    <tr><td><b>4. Bước lượng tử (khoảng cách giữa 2 mức)</b></td><td>$\\Delta = \\dfrac{V_{\\max} - V_{\\min}}{L} = \\dfrac{V_{\\max} - V_{\\min}}{2^n}$</td><td>Càng nhỏ thì sai số lượng tử càng thấp; tốc độ bit tạo ra: $R_b = n \\cdot f_s$ [bps]</td></tr>
  </tbody>
</table>
<div class="th-note">
  <b>Sai số &amp; nhiễu lượng tử (lượng tử đều):</b> Độ lệch giữa mẫu gốc $x[k]$ và giá trị lượng tử $x_q[k]$ là $e_q[k] = x[k] - x_q[k]$, luôn bị chặn bởi $|e_q| \\le \\dfrac{\\Delta}{2}$. Khi $e_q$ phân bố đều trên $[-\\Delta/2, +\\Delta/2]$, công suất (phương sai) nhiễu lượng tử là $\\sigma_q^2 = \\dfrac{\\Delta^2}{12}$. Với tín hiệu sin toàn thang, tỉ số tín hiệu trên nhiễu lượng tử xấp xỉ $\\text{SQNR} \\approx 6.02\\,n + 1.76$ [dB] (mỗi thêm 1 bit, SQNR tăng thêm $\\approx 6$ dB).
</div>

<h4>So sánh tín hiệu số vs tín hiệu tương tự</h4>
<table class="fc-table">
  <thead><tr><th>Tiêu chí</th><th>Tín hiệu số (Digital)</th><th>Tín hiệu tương tự (Analog)</th></tr></thead>
  <tbody>
    <tr><td><b>Ưu điểm</b></td><td>Chống nhiễu tốt; tái tạo sạch bằng bộ lặp (repeater) không tích lũy nhiễu; dễ lưu trữ, nén, mã hóa bảo mật, sửa lỗi và xử lý bằng máy tính / DSP; dễ ghép kênh &amp; đa nền tảng</td><td>Phản ánh trung thực, trực tiếp hiện tượng vật lý tự nhiên; không chịu nhiễu lượng tử; thiết kế mạch cơ bản (như radio AM/FM cổ điển) đơn giản, độ trễ xử lý gần bằng 0</td></tr>
    <tr><td><b>Nhược điểm</b></td><td>Mất mát thông tin do lượng tử hóa (không thể khử hoàn toàn sai số lượng tử); cần băng thông truyền dẫn lớn hơn; cần bộ ADC/DAC và đồng bộ xung đồng hồ chính xác</td><td>Rất nhạy với nhiễu và suy hao; khuếch đại bằng repeater làm <b>tích lũy nhiễu</b>; khó nén, khó sửa lỗi, khó mã hóa bảo mật và khó xử lý linh hoạt bằng phần mềm</td></tr>
  </tbody>
</table>

<details class="th-ex">
  <summary>📝 Ví dụ 1.A — Tính thông số số hóa tín hiệu âm thanh thoại (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Đề bài:</b> Tín hiệu thoại có dải tần $f \\in [0,\\, 4]$ kHz, biên độ trong khoảng $[-4,\\, +4]$ V. Sử dụng ADC lấy mẫu đúng giới hạn Nyquist và lượng tử hóa đều $n = 8$ bit/mẫu. Tính $f_s$, $L$, $\\Delta$, sai số lượng tử cực đại và tốc độ bit $R_b$.</p>
    <p><b>Lời giải:</b></p>
    <ul>
      <li>Tần số lấy mẫu tối thiểu (Nyquist): $f_s = 2 f_{\\max} = 2 \\times 4 = 8$ [kHz] (chu kỳ lấy mẫu $T_s = 125\\,\\mu\\text{s}$).</li>
      <li>Số mức lượng tử: $L = 2^8 = 256$ mức.</li>
      <li>Bước lượng tử: $\\Delta = \\dfrac{4 - (-4)}{256} = \\dfrac{8}{256} = 0.03125$ [V] $= 31.25$ [mV].</li>
      <li>Sai số lượng tử cực đại: $|e_q|_{\\max} = \\dfrac{\\Delta}{2} = 15.625$ [mV].</li>
      <li>Tốc độ dòng bit: $R_b = n \\cdot f_s = 8 \\times 8000 = 64000$ [bps] $= 64$ [kbps] (chuẩn thoại PCM G.711!).</li>
    </ul>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "1.4 Hệ thống truyền thông & Các khối chức năng",
      bodyHtml: `
<div class="th-def">
  <b>Hệ thống truyền thông:</b> Tập hợp các thiết bị và môi trường truyền dẫn được thiết kế để truyền tải thông tin từ đầu phát đến đầu thu nhằm cung cấp dịch vụ cho người dùng (ví dụ: mạng máy tính, mạng viễn thông).
</div>

<h4>Kiến trúc cơ bản (3 thành phần) &amp; Sơ đồ 5 khối tổng quát</h4>
<ul>
  <li><b>3 thành phần cốt lõi:</b> Bên phát (Transmitter) → Môi trường truyền dẫn (Transmission medium / Channel) → Bên thu (Receiver).</li>
  <li><b>Mô hình 5 khối kinh điển (Shannon):</b> <b>Nguồn thông tin</b> → <b>Bộ phát (Transmitter)</b> → <b>Kênh truyền (Channel)</b> (có nhiễu tác động) → <b>Bộ thu (Receiver)</b> → <b>Đích (Destination)</b>.</li>
</ul>

<h4>Sơ đồ hệ thống truyền thông kỹ thuật số chi tiết</h4>
<p><code>Nguồn</code> → <code>Mã hóa nguồn</code> → <code>Mã hóa kênh</code> → <code>Điều chế</code> → <code>[Kênh truyền + Nhiễu/Fading]</code> → <code>Giải điều chế</code> → <code>Giải mã kênh</code> → <code>Giải mã nguồn</code> → <code>Đích</code></p>

<table class="fc-table">
  <thead><tr><th>Khối chức năng</th><th>Mục đích chính</th><th>Ví dụ thực tế</th></tr></thead>
  <tbody>
    <tr><td><b>Mã hóa nguồn</b> (Source Coding)</td><td>Loại bỏ <b>phần dư thừa (redundancy)</b> để giảm số bit cần truyền, tiết kiệm băng thông, giảm chi phí, tăng tốc độ truyền tải</td><td>MP3 (âm thanh – bỏ tần số tai không nghe thấy), JPEG, H.264/HEVC, ZIP, Huffman</td></tr>
    <tr><td><b>Mã hóa kênh</b> (Channel Coding)</td><td><b>Thêm vào các bit dư thừa</b> có cấu trúc để phát hiện và sửa lỗi phát sinh trên kênh truyền do nhiễu, suy hao</td><td>Mã Hamming, CRC, Reed–Solomon, Turbo, LDPC, mã Polar (5G)</td></tr>
    <tr><td><b>Điều chế</b> (Modulation)</td><td>Chuyển chuỗi bit thành dạng sóng vật lý phù hợp để truyền qua kênh có dây hoặc sóng vô tuyến</td><td>NRZ/PAM (băng gốc), ASK, PSK, FSK, QAM, OFDM</td></tr>
    <tr><td><b>Kênh truyền</b> (Channel)</td><td>Môi trường vật lý truyền tín hiệu từ phát tới thu; gây suy hao, nhiễu, méo đa đường</td><td>Cáp đồng trục, cáp xoắn đôi, cáp quang (có dây); sóng vô tuyến, vi ba, vệ tinh (không dây)</td></tr>
    <tr><td><b>Giải điều chế</b> (Demodulation)</td><td>Thu hồi ước lượng chuỗi bit / ký hiệu từ dạng sóng nhận $r(t)$ bị nhiễu</td><td>Bộ thu tương quan, bộ tách sóng bao, tách sóng kết hợp</td></tr>
    <tr><td><b>Giải mã kênh</b> (Channel Decoding)</td><td>Dùng bit dư thừa để kiểm tra toàn vẹn, phát hiện và sửa các bit bị lỗi</td><td>Giải mã hội chứng Hamming, Viterbi, LDPC</td></tr>
    <tr><td><b>Giải mã nguồn</b> (Source Decoding)</td><td>Khôi phục dữ liệu gốc từ dạng nén về dạng đầy đủ ban đầu cho người dùng</td><td>Bộ giải nén MP3, JPEG, H.264 decoder</td></tr>
  </tbody>
</table>

<h4>Đặc điểm kênh truyền vô tuyến: Fading diện rộng &amp; Fading diện hẹp</h4>
<ul>
  <li><b>Fading diện rộng (Large-scale fading):</b> Biến đổi chậm theo khoảng cách lớn, gồm:
    <ul>
      <li><b>Suy hao đường truyền (Pathloss):</b> Công suất tín hiệu giảm dần theo khoảng cách giữa phát và thu.</li>
      <li><b>Fading che khuất (Shadow fading):</b> Do vật thể lớn (tòa nhà, đồi núi) che chắn đường truyền.</li>
    </ul>
  </li>
  <li><b>Fading diện hẹp (Small-scale fading):</b> Quá trình ngẫu nhiên biến đổi nhanh, mô tả sự <b>kết hợp đa đường (multipath)</b> của nhiều tia sóng tới phía thu (cộng hưởng hoặc triệt tiêu pha).</li>
</ul>

<details class="th-ex">
  <summary>📝 Ví dụ 1.B (Bài tập 1.5 giáo trình) — Phân tích từng khối trong chuỗi phát–thu số (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Tình huống:</b> Gửi một đoạn ghi âm giọng nói qua mạng 4G.</p>
    <ol>
      <li><b>Nguồn:</b> Micro thu sóng âm tương tự và bộ ADC số hóa thành chuỗi bit thô.</li>
      <li><b>Mã hóa nguồn:</b> Codec thoại (AMR-WB / Opus / MP3) nén bỏ phần dư thừa và thành phần tai người ít nhạy cảm để giảm tốc độ bit.</li>
      <li><b>Mã hóa kênh:</b> Mã Turbo hoặc LDPC thêm bit kiểm tra để chống lỗi do fading và nhiễu AWGN trên đường vô tuyến.</li>
      <li><b>Điều chế:</b> Ánh xạ bit sang ký hiệu 16-QAM / 64-QAM và ghép trên sóng mang con OFDM.</li>
      <li><b>Kênh truyền:</b> Môi trường không dây đô thị chịu pathloss, che khuất nhà cao tầng, fading đa đường và nhiễu nhiệt.</li>
      <li><b>Giải điều chế → Giải mã kênh → Giải mã nguồn:</b> Phía thu thực hiện quá trình ngược lại để phát lại âm thanh giọng nói rõ ràng.</li>
    </ol>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "1.5 Băng thông và dung lượng kênh Shannon",
      bodyHtml: `
<div class="th-def">
  <b>Băng thông (Bandwidth):</b> Khoảng tần số mà kênh truyền vật lý sử dụng hiệu quả để truyền tín hiệu, đo bằng Hertz (Hz):
  $$B = f_{\\max} - f_{\\min} \\quad [\\text{Hz}]$$
  trong đó $f_{\\max}, f_{\\min}$ lần lượt là tần số cực đại và cực tiểu trong dải tần sử dụng.
</div>

<h4>Mô hình kênh nhiễu trắng Gaussian cộng (AWGN)</h4>
<p>Tín hiệu thu được trên kênh AWGN có dạng:</p>
$$y = \\sqrt{P}\\,s + n$$
<p>trong đó $s$ là tín hiệu gửi đi được cấp phát công suất $P$, và $n$ là nhiễu trắng tuân theo phân phối chuẩn Gaussian.</p>

<div class="th-thm">
  <b>Định lý dung lượng kênh Shannon (Shannon Capacity):</b> Giới hạn lý thuyết về tốc độ truyền dữ liệu tối đa mà kênh có thể đạt được với truyền dẫn gần như không lỗi ngay cả khi có nhiễu:
  $$R = B \\log_2(1 + \\text{SNR}) \\quad [\\text{bps}]$$
  Trong đó quy đổi đơn vị dB ↔ tuyến tính:
  $$\\text{SNR}_{\\text{dB}} = 10 \\log_{10}(\\text{SNR}_{\\text{lin}}) \\iff \\text{SNR}_{\\text{lin}} = 10^{\\text{SNR}_{\\text{dB}}/10}$$
</div>

<div class="th-note">
  <b>Lưu ý ký hiệu cực kỳ quan trọng trong giáo trình:</b>
  <ul>
    <li>Ở phương trình (1.3)–(1.4) phần lý thuyết, giáo trình viết $\\text{SNR} = \\dfrac{P}{N_0}$ với $N_0$ được hiểu là <b>tổng công suất nhiễu</b> trong băng thông $B$.</li>
    <li>Ở các <b>Bài tập 1.2, 1.7, 1.8</b> (và chuẩn quốc tế), $N_0$ là <b>mật độ phổ công suất nhiễu</b> [W/Hz], khi đó tổng công suất nhiễu là $N = B N_0$ [W], nên:
      $$\\text{SNR} = \\frac{S}{B N_0}, \\qquad R = B \\log_2\\left(1 + \\frac{S}{B N_0}\\right) \\quad [\\text{bps}]$$
      <i>Mẹo đi thi:</i> Luôn đọc kỹ đơn vị của $N_0$: nếu là [W] thì chia trực tiếp; nếu là [W/Hz] thì bắt buộc phải nhân với băng thông $B$ ở mẫu số!
    </li>
  </ul>
</div>

<h4>Giới hạn Shannon khi băng thông tiến ra vô cùng ($B \\to \\infty$)</h4>
<p>Giả sử công suất tín hiệu $S$ và mật độ phổ nhiễu $N_0$ [W/Hz] là hữu hạn cố định. Khi tăng $B$ lên rất lớn, $\\text{SNR} = \\dfrac{S}{B N_0} \\to 0$ (công suất nhiễu $BN_0$ tăng tỉ lệ thuận với $B$!). Đặt $x = \\dfrac{S}{B N_0} \\to 0^+$ và dùng xấp xỉ $\\ln(1 + x) \\approx x \\Rightarrow \\log_2(1 + x) \\approx x \\log_2 e$:</p>
$$R_{\\infty} = \\lim_{B \\to \\infty} B \\log_2\\left(1 + \\frac{S}{B N_0}\\right) = \\lim_{B \\to \\infty} B \\cdot \\frac{S}{B N_0} \\log_2 e = \\frac{S}{N_0} \\log_2 e \\approx 1.4427\\,\\frac{S}{N_0} \\quad [\\text{bps}]$$
<p><b>Ý nghĩa vật lý:</b> Không thể đạt tốc độ vô hạn chỉ bằng cách mở rộng mãi băng thông với công suất phát cố định! Khi $B$ quá lớn, dung lượng tiệm cận bão hòa tại $1.44\\,S/N_0$ (tương ứng giới hạn năng lượng bit tối thiểu $E_b / N_0 \\ge \\ln 2 \\approx -1.59$ dB).</p>

<details class="th-ex">
  <summary>📝 Ví dụ 1.1–1.4 (Bài tập giáo trình) — Tính dung lượng kênh Shannon (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Bài 1.1:</b> $B = 10$ MHz, $\\text{SNR} = 15$ dB.</p>
    <p>Đổi tuyến tính: $\\text{SNR} = 10^{15/10} = 10^{1.5} \\approx 31.623$.<br/>
    $R = 10^7 \\log_2(1 + 31.623) = 10^7 \\log_2(32.623) \\approx 50.28$ [Mbps].</p>
    <p><b>Bài 1.2:</b> $B = 5$ MHz, $P = 10$ mW $= 10^{-2}$ W, $N_0 = 10^{-9}$ W/Hz.</p>
    <p>Công suất nhiễu: $N = B N_0 = 5 \\times 10^6 \\times 10^{-9} = 5 \\times 10^{-3}$ W $= 5$ mW.<br/>
    $\\text{SNR} = \\dfrac{10\\text{ mW}}{5\\text{ mW}} = 2 \\Rightarrow R = 5 \\times 10^6 \\log_2(1 + 2) = 5 \\log_2(3) \\approx 7.925$ [Mbps].</p>
    <p><b>Bài 1.3 (So sánh A &amp; B):</b></p>
    <ul>
      <li>Hệ A ($B = 20$ MHz, $\\text{SNR} = 10$ dB $= 10$): $R_A = 20 \\log_2(11) \\approx 69.19$ [Mbps].</li>
      <li>Hệ B ($B = 10$ MHz, $\\text{SNR} = 20$ dB $= 100$): $R_B = 10 \\log_2(101) \\approx 66.58$ [Mbps].</li>
    </ul>
    <p><b>Kết luận:</b> Hệ thống <b>A</b> có dung lượng lớn hơn vì $R$ tăng <i>tuyến tính</i> theo $B$ nhưng chỉ tăng <i>logarit</i> theo SNR.</p>
    <p><b>Bài 1.4 (5G):</b> $R = 1$ Gbps $= 10^9$ bps, $\\text{SNR} = 30$ dB $= 1000$.</p>
    <p>$B_{\\min} = \\dfrac{R}{\\log_2(1 + \\text{SNR})} = \\dfrac{10^9}{\\log_2(1001)} \\approx \\dfrac{10^9}{9.9672} \\approx 100.33$ [MHz].</p>
  </div>
</details>

<details class="th-ex">
  <summary>📝 Ví dụ 1.6–1.8 (Bài tập giáo trình) — Phân tích SNR thấp, cực đại theo B &amp; giới hạn B → ∞ (bấm để xem lời giải)</summary>
  <div class="th-ex-body">
    <p><b>Bài 1.6 (Vùng núi, SNR ≈ 5 dB):</b></p>
    <ul>
      <li><i>Vì sao dung lượng bị hạn chế:</i> SNR tuyến tính rất thấp ($10^{0.5} \\approx 3.16$), làm $\\log_2(1 + \\text{SNR}) \\approx 2.06$ bps/Hz thấp; đồng thời địa hình đồi núi gây che khuất (shadow fading) và suy hao lớn.</li>
      <li><i>Giải pháp cải thiện:</i> Tăng công suất phát hoặc dùng anten định hướng độ lợi cao; bổ sung trạm lặp (repeater/relay), trạm gốc nhỏ (small cell) hoặc vệ tinh LEO; mở rộng băng thông sử dụng; dùng mã sửa lỗi mạnh (LDPC/Turbo/Polar) và điều chế bền vững (BPSK/QPSK).</li>
    </ul>
    <p><b>Bài 1.7 (Cực đại hóa $R(B)$ trên $[B_{\\min}, B_{\\max}]$):</b> Đặt $u = \\dfrac{S}{B N_0} &gt; 0$. Lấy đạo hàm theo $B$:</p>
    $$R'(B) = \\log_2(1+u) + B \\cdot \\frac{1}{(1+u)\\ln 2}\\left(-\\frac{S}{B^2 N_0}\\right) = \\frac{1}{\\ln 2}\\left[\\ln(1+u) - \\frac{u}{1+u}\\right]$$
    <p>Đặt $h(u) = \\ln(1+u) - \\dfrac{u}{1+u}$. Ta có $h(0) = 0$ và $h'(u) = \\dfrac{1}{1+u} - \\dfrac{1}{(1+u)^2} = \\dfrac{u}{(1+u)^2} &gt; 0$ với mọi $u &gt; 0$. Suy ra $R'(B) &gt; 0$ nên $R(B)$ <b>đồng biến ngặt</b> theo $B$, đạt cực đại tại $B = B_{\\max}$.</p>
    <p><b>Bài 1.8 (Giới hạn $B \\to \\infty$):</b> <i>Lưu ý đính chính gợi ý trong giáo trình:</i> xấp xỉ $\\log_2(1+x) \\approx x \\log_2 e$ đúng khi $x$ <b>đủ nhỏ</b> (chứ không phải lớn). Khi $B \\to \\infty$, ta có $x = \\dfrac{S}{B N_0} \\to 0^+$ nên:</p>
    $$\\lim_{B \\to \\infty} B\\log_2\\left(1 + \\frac{S}{B N_0}\\right) = \\lim_{B \\to \\infty} B \\cdot \\frac{S}{B N_0}\\log_2 e = \\frac{S}{N_0}\\log_2 e \\approx 1.4427\\,\\frac{S}{N_0} \\quad [\\text{bps}]$$
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "1.6 Các thế hệ mạng di động (1G – 5G)",
      bodyHtml: `
<p>Các thế hệ mạng truyền thông không dây (<i>G = Generation</i>) phát triển theo chu kỳ khoảng <b>10 năm một thế hệ</b>, chuyển dịch từ thoại tương tự sang kết nối dữ liệu siêu nhanh, độ trễ cực thấp và Internet vạn vật (IoT).</p>
<table class="fc-table">
  <thead>
    <tr><th>Thế hệ</th><th>Giai đoạn</th><th>Loại tín hiệu / Chuẩn</th><th>Tốc độ dữ liệu</th><th>Đặc điểm nổi bật &amp; Hạn chế</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><b>1G</b></td>
      <td>1980 – 1990</td>
      <td><b>Tương tự (Analog)</b></td>
      <td>Tối đa <b>2.4 kbps</b></td>
      <td>Chủ yếu gọi thoại nội địa. Hạn chế: chất lượng thấp, pin ngắn, máy to, <b>không bảo mật</b> (dễ nghe lén), thông lượng chậm, chuyển giao (handover) kém gây rớt cuộc gọi</td>
    </tr>
    <tr>
      <td><b>2G</b></td>
      <td>1990 – 2000</td>
      <td><b>Số (Digital)</b> – GSM (ra mắt Phần Lan, 1991)</td>
      <td>Lên tới <b>64 kbps</b></td>
      <td>Hỗ trợ SMS, hình ảnh, đa phương tiện; ổn định, tin cậy, chi phí hợp lý; GSM phủ 219 quốc gia/vùng lãnh thổ (&gt;5 tỷ người dùng)</td>
    </tr>
    <tr>
      <td><b>2.5G</b></td>
      <td>Chuyển tiếp 2G–3G</td>
      <td>2G + <b>GPRS</b> (General Packet Radio Service)</td>
      <td><b>64 – 144 kbps</b></td>
      <td>Thoại, email, duyệt web, điện thoại có camera; còn chậm (tải 1 bài MP3 3 phút mất 6–9 phút)</td>
    </tr>
    <tr>
      <td><b>3G</b></td>
      <td>2000 – 2010</td>
      <td>Số (dữ liệu băng rộng)</td>
      <td><b>144 kbps – 2 Mbps</b></td>
      <td>Bước nhảy vọt phục vụ smartphone, truy cập Internet, xem video, nghe nhạc và ứng dụng nền web/đa phương tiện</td>
    </tr>
    <tr>
      <td><b>4G</b></td>
      <td>2010 – 2020</td>
      <td>Số (All-IP băng thông lớn)</td>
      <td><b>100 Mbps – 1 Gbps</b></td>
      <td>Video trực tuyến chất lượng cao, game online, dịch vụ đám mây; cải thiện bảo mật, công suất và chi phí/bit. Độ trễ khoảng <b>50 ms</b></td>
    </tr>
    <tr>
      <td><b>5G</b></td>
      <td>2020 – 2030</td>
      <td>Số (IoT &amp; siêu tin cậy)</td>
      <td>Lên tới <b>10 Gbps</b></td>
      <td>Độ trễ lan truyền <b>1 ms</b>; hỗ trợ tốc độ di chuyển tới <b>500 km/h</b>; kết nối hàng tỷ thiết bị IoT; tính năng <b>Network Slicing</b> (nhiều mạng ảo trên 1 hạ tầng vật lý); tiết kiệm năng lượng; phục vụ AR/VR, thành phố thông minh, y tế từ xa, tự động hóa</td>
    </tr>
    <tr>
      <td><b>6G</b> <i>(định hướng)</i></td>
      <td>Mục tiêu 2030</td>
      <td>Đang nghiên cứu</td>
      <td>Tương lai</td>
      <td>Thế hệ kế tiếp sau 5G đang được nghiên cứu cho thập niên 2030</td>
    </tr>
  </tbody>
</table>
      `,
      svg: null
    },
    {
      heading: "1.7 Mạng truyền dữ liệu không dây khác (Wi-Fi, Bluetooth, Vệ tinh)",
      bodyHtml: `
<h4>a) Mạng cục bộ không dây – WLAN (Wi-Fi / IEEE 802.11)</h4>
<p>Nhóm làm việc <b>IEEE 802.11</b> thành lập năm 1990; thương hiệu <i>Wi-Fi</i> thuộc Wi-Fi Alliance.</p>
<table class="fc-table">
  <thead><tr><th>Chuẩn IEEE</th><th>Năm</th><th>Tốc độ dữ liệu</th><th>Băng tần (nêu trong giáo trình)</th></tr></thead>
  <tbody>
    <tr><td><b>802.11</b></td><td>1997</td><td>1 – 2 Mbps</td><td>—</td></tr>
    <tr><td><b>802.11a</b></td><td>1999</td><td>54 Mbps</td><td>—</td></tr>
    <tr><td><b>802.11b</b></td><td>1999</td><td>1 – 11 Mbps</td><td>—</td></tr>
    <tr><td><b>802.11g</b></td><td>2003</td><td>1 – 54 Mbps</td><td>2.4 GHz</td></tr>
    <tr><td><b>802.11n</b></td><td>2009</td><td>150 Mbps</td><td>2.4 và 5 GHz</td></tr>
    <tr><td><b>802.11ac</b></td><td>2014</td><td>433 – 6933 Mbps</td><td>—</td></tr>
    <tr><td><b>802.11ax</b></td><td>2020</td><td>574 – 9608 Mbps</td><td>—</td></tr>
    <tr><td><b>802.11be</b></td><td>2024</td><td>1376 – 46120 Mbps (dự kiến)</td><td>—</td></tr>
  </tbody>
</table>

<h4>b) Bluetooth (cự ly ngắn)</h4>
<ul>
  <li><b>Phạm vi truyền thống:</b> 1 – 10 mét.</li>
  <li><b>Băng tần &amp; kỹ thuật:</b> <b>2.4 GHz</b>, dùng <b>nhảy tần trải phổ FHSS</b> (<i>Frequency Hopping Spread Spectrum</i>) với <b>79 kênh × 1 MHz</b> để giảm nhiễu và tăng độ tin cậy.</li>
  <li><b>Các phiên bản chính:</b>
    <ul>
      <li><b>Bluetooth 2.0 + EDR:</b> tốc độ tối đa khoảng <b>3 Mbps</b>.</li>
      <li><b>Bluetooth 4.0 + BLE (Low Energy):</b> khoảng <b>1 Mbps</b>, tiết kiệm pin.</li>
      <li><b>Bluetooth 5.0:</b> tốc độ lên đến <b>2 Mbps</b>, mở rộng phạm vi tới <b>50 m</b> (nội thất) hoặc <b>200 m</b> (ngoài trời).</li>
    </ul>
  </li>
  <li><b>Đặc điểm nổi bật:</b> Kết nối tự động, tiêu thụ năng lượng thấp, chi phí triển khai hợp lý (tai nghe, loa di động, smartwatch, IoT).</li>
</ul>

<h4>c) Truyền thông vệ tinh (GEO, MEO, LEO)</h4>
<table class="fc-table">
  <thead>
    <tr><th>Loại quỹ đạo</th><th>Độ cao</th><th>Độ trễ</th><th>Ưu điểm</th><th>Nhược điểm</th><th>Ứng dụng tiêu biểu</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><b>GEO</b><br/>(Geostationary Earth Orbit)</td>
      <td><b>35.786 km</b></td>
      <td>Cao (<b>~250 ms</b>)</td>
      <td>Cố định so với mặt đất; chỉ cần tối thiểu <b>3 vệ tinh</b> phủ sóng toàn cầu; hệ thống đơn giản, ổn định</td>
      <td>Độ trễ cao do khoảng cách xa; suy giảm tín hiệu ở vĩ độ cao</td>
      <td>Truyền hình, viễn thông, khí tượng</td>
    </tr>
    <tr>
      <td><b>MEO</b><br/>(Medium Earth Orbit)</td>
      <td><b>2.000 – 20.000 km</b></td>
      <td>Trung bình</td>
      <td>Độ trễ thấp hơn GEO; vùng phủ rộng hơn LEO; cần ít vệ tinh hơn LEO</td>
      <td>Vẫn còn độ trễ đáng kể; chi phí phóng cao</td>
      <td>Định vị toàn cầu: GPS, GLONASS, Galileo</td>
    </tr>
    <tr>
      <td><b>LEO</b><br/>(Low Earth Orbit)</td>
      <td><b>200 – 2.000 km</b></td>
      <td>Rất thấp (<b>&lt; 50 ms</b>)</td>
      <td>Tốc độ truyền cao, độ trễ cực thấp, phù hợp thời gian thực</td>
      <td>Phủ sóng ngắn mỗi vệ tinh; cần mạng dày đặc hàng trăm–nghìn vệ tinh; vận hành &amp; đồng bộ phức tạp</td>
      <td>Internet vệ tinh, quan sát Trái Đất, IoT</td>
    </tr>
  </tbody>
</table>
<p>Các hệ thống hiện đại thường kết hợp cả 3 loại quỹ đạo để tối ưu hiệu suất, vùng phủ và chi phí vận hành.</p>
      `,
      svg: null
    },
    {
      heading: "1.8 Định hướng đào tạo tại SoICT",
      bodyHtml: `
<p>Chương trình đào tạo tại Trường Công nghệ Thông tin và Truyền thông (SoICT – HUST) chuẩn bị cho sinh viên theo 3 tầng kiến thức:</p>
<ul>
  <li><b>Kiến thức đại cương:</b> Đại số, Giải tích, Xác suất thống kê, Vật lý.</li>
  <li><b>Kiến thức cơ sở ngành:</b> Toán rời rạc, Mạng máy tính — hình thành tư duy logic và công nghệ vững chắc.</li>
  <li><b>Kiến thức chuyên ngành chuyên sâu:</b> Xử lý tín hiệu, Nhập môn kỹ thuật truyền thông, Lập trình mạng, Mạng truyền thông thế hệ mới và Bảo mật.</li>
</ul>
<div class="th-note">
  <b>Lợi thế cạnh tranh:</b> Xu hướng lớn của thế giới là <b>"mềm hóa" (softwarization)</b> hệ thống truyền thông không dây (ví dụ SDN, SDR, Open RAN, AI trong mạng vô tuyến). Sinh viên CNTT &amp; TT có lợi thế rõ rệt trong học tập, nghiên cứu và việc làm theo hướng đi hiện đại này.
</div>
      `,
      svg: null
    },
    {
      heading: "1.9 Tổng kết chương",
      bodyHtml: `
<ul>
  <li>Hệ thống truyền thông không dây cập nhật công nghệ khoảng <b>10 năm một lần</b> (một thế hệ mới ra đời).</li>
  <li>Hiện tại đang triển khai rộng rãi <b>5G</b> và nghiên cứu hướng tới <b>6G</b> với mục tiêu ra mắt vào năm <b>2030</b>.</li>
  <li>Xu hướng của thế giới là <b>mềm hóa hệ thống truyền thông</b>; sinh viên CNTT &amp; TT có lợi thế lớn khi kết hợp nền tảng toán–mạng–lập trình.</li>
  <li>Nắm vững 3 trụ cột tính toán của chương: <b>định lý Nyquist</b> ($f_s \\ge 2f_{\\max}$), <b>ADC &amp; sai số lượng tử</b> ($L = 2^n$, $\\Delta = (V_{\\max}-V_{\\min})/L$, $|e_q| \\le \\Delta/2$) và <b>dung lượng kênh Shannon</b> ($R = B\\log_2(1 + \\text{SNR})$ cùng giới hạn $B \\to \\infty$).</li>
</ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Quên đổi SNR từ dB sang tỉ số tuyến tính (10^(SNR_dB/10)) trước khi thay vào công thức Shannon R = B·log₂(1 + SNR).",
    "Nhầm lẫn giữa mật độ phổ công suất nhiễu N₀ [W/Hz] và tổng công suất nhiễu N = B·N₀ [W]; nếu đề cho N₀ theo W/Hz thì bắt buộc phải nhân với B ở mẫu số.",
    "Nghĩ rằng tăng băng thông B → ∞ sẽ cho dung lượng kênh R → ∞; thực tế khi công suất S hữu hạn, R hội tụ về (S/N₀)·log₂(e) ≈ 1.44·S/N₀.",
    "Nhầm lẫn gợi ý trong Bài 1.8 giáo trình: xấp xỉ log₂(1 + x) ≈ x·log₂(e) chỉ đúng khi x = S/(BN₀) rất NHỎ (tức B rất lớn), không phải x lớn.",
    "Nhầm vai trò giữa mã hóa nguồn (LOẠI BỎ dư thừa để nén) và mã hóa kênh (THÊM dư thừa có cấu trúc để phát hiện/sửa lỗi).",
    "Nhầm thông số đặc trưng giữa 1G (analog, 2.4 kbps) với 2G (digital GSM, 64 kbps), 4G (độ trễ ~50 ms) với 5G (1 ms, Network Slicing, 500 km/h), hoặc nhầm độ cao/độ trễ giữa GEO (35.786 km, ~250 ms, 3 vệ tinh), MEO (2.000–20.000 km) và LEO (200–2.000 km, <50 ms)."
  ]
});
