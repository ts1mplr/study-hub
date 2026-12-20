window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 10,
  title: "Điều chế biên độ xung",
  slide: "Lec09.1–09.2",
  pages: "tr. 168–200",
  summary: "Điều chế biên độ xung (Pulse Amplitude Modulation - PAM) là một trong những kỹ thuật điều chế tuyến tính cơ bản và quan trọng trong truyền thông số, trong đó thông tin số được truyền tải bằng cách thay đổi biên độ của các xung được phát tại những thời điểm rời rạc đều đặn. Kỹ thuật này đặt nền tảng cho nhiều phương pháp điều chế phức tạp hơn như QAM và OFDM. Trong chương này, chúng ta sẽ tìm hiểu nguyên lý hoạt động, cấu trúc tín hiệu PAM, hiệu quả sử dụng phổ, xác suất lỗi, và mối quan hệ giữa bộ lọc phát – thu trong hệ thống PAM.",
  sections: [
    {
      heading: "10.1 Điều chế biên độ xung nhị phân (2-PAM)",
      bodyHtml: `<p>Điều chế biên độ xung nhị phân 2-PAM (Binary Pulse Amplitude Modulation) là một kỹ thuật điều chế đơn giản nhưng là nền tảng trong truyền thông số, trong đó mỗi bit thông tin được ánh xạ thành một trong hai mức biên độ đối ngược nhau và truyền đi dưới dạng xung. Khác với các sơ đồ điều chế mang tần số sóng mang, 2-PAM thuộc nhóm điều chế băng tần cơ sở (baseband modulation), nghĩa là tín hiệu được truyền trực tiếp mà không cần điều chế lên tần số cao hơn. Điều này giúp tiết kiệm tài nguyên phổ trong các kênh vật lý gần lý tưởng như cáp, sợi quang hoặc truyền không dây tầm ngắn.</p>
<p>Cụ thể, chúng ta xét chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = -\\alpha p(t),\\; s_2(t) = +\\alpha p(t)\\}$ trong không gian một chiều ($d = 1$) với véc-tơ cơ sở $b_1(t) = p(t)$. Chiếu chùm tín hiệu lên véc-tơ cơ sở chúng ta có chùm tín hiệu rời rạc $\\mathcal{M} = \\{s_1 = -\\alpha,\\; s_2 = +\\alpha\\} \\subset \\mathbb{R}$. Bởi vì không gian tín hiệu đang được xem xét chỉ có một vector trực chuẩn, nên không gian một chiều, bao gồm hai tín hiệu là tổ hợp tuyến tính của vector trực chuẩn và giá trị $\\alpha$ và $-\\alpha$. Thời gian truyền một bit chính là thời gian truyền một kí hiệu, $R = R_b$ và $T = T_b$. Quá trình gán nhãn nhị phân như sau</p>
$$\\begin{aligned} e : \\mathcal{H}_1 &\\leftrightarrow \\mathcal{M} \\\\ (0) &\\leftrightarrow s_1 \\\\ (1) &\\leftrightarrow s_2, \\end{aligned} \\tag{10.1}$$
<p>nghĩa là chúng ta gán bit 0 cho $s_1$ và bit 1 cho $s_2$ như minh họa Hình 10.1. Để tìm hiểu rõ hơn về dạng sóng truyền, chúng ta xem xét $p(t)$ là xung vuông, cứ mỗi một chu kỳ $T$ dịch sang một xung vuông. Về mặt toán học, chúng ta định nghĩa dạng sóng truyền $s(t)$ là hàm của biên độ và xung như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n] p(t - nT), \\tag{10.2}$$
<p>với $T = T_b$, $a[n] \\in \\{-\\alpha, +\\alpha\\}$. Nếu chúng ta thiết lập $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, dạng sóng truyền $s(t)$ được minh họa như Hình 10.2 cho chuỗi bit $\\mathbf{u}_T = (1101001)$ (các mức biên độ lần lượt là $+\\alpha/\\sqrt{T}$ và $-\\alpha/\\sqrt{T}$ trên các khoảng $T, 2T, \\dots, 7T$).</p>
<p><i>Hình 10.1: Gán nhãn nhị phân ($0 / s_1$ tại $-\\alpha$, $1 / s_2$ tại $+\\alpha$ trên trục $b_1(t)$).</i></p>
<p><i>Hình 10.2: Dạng sóng truyền của chuỗi bit $\\mathbf{u}_T = (1101001)$.</i></p>
<p>Từ dạng sóng truyền của tín hiệu $s(t)$, chúng ta định nghĩa hàm mật độ phổ công suất $G_s(f)$ như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} = x |P(f)|^2, \\tag{10.3}$$
<p>với $x = \\sigma_a^2 / T$. Chúng ta nhắc lại rằng $G_s(f)$ trong (10.3) đạt được bằng cách giả sử các biến ngẫu nhiên $a[n]$ độc lập thống kê với kỳ vọng $\\mu_a = 0$ và phương sai $\\sigma_a^2$. Sau đó, chúng ta có thể định nghĩa băng thông của tín hiệu $B$ [Hz].</p>
<div class="th-def">
<b>Định nghĩa 10.1.</b> Băng thông (đơn vị Hz) của tín hiệu $s(t)$ là vùng tần số chứa phần quan trọng nhất của mật độ phổ công suất $G_s(f)$.
</div>
<p>Định nghĩa băng thông này là một cách diễn giải mang tính trực quan và phù hợp với thực tế, đặc biệt khi xử lý các tín hiệu không lý tưởng. Trong hầu hết các hệ thống thực, tín hiệu không có phổ giới hạn tuyệt đối (non-bandlimited) mà trải dài trên toàn trục tần số, với mật độ công suất giảm dần. Do đó, việc định nghĩa băng thông theo “vùng chứa phần lớn năng lượng” (ví dụ, 90% hoặc 99% năng lượng toàn phần) giúp kỹ sư có thể đánh giá và thiết kế hệ thống một cách thực tiễn. Tuy nhiên, về mặt học thuật, định nghĩa này không mang tính định lượng rõ ràng, bởi cụm từ “phần quan trọng nhất” là mơ hồ và không xác định ngưỡng cụ thể nào về năng lượng. Ngoài ra, định nghĩa trên cũng không phân biệt giữa các loại băng thông khác nhau được sử dụng trong lý thuyết hệ thống. Từ Định nghĩa 10.1, các biến thể của định nghĩa băng thông như sau:</p>
<ul>
<li><b>Băng thông là độ rộng dải tần chứa toàn bộ phổ của tín hiệu.</b> Đây là định nghĩa băng thông có ưu điểm là đơn giản, trực quan và bám sát khái niệm vật lý của phổ tín hiệu, giúp chúng ta dễ hình dung. Nó liên hệ chặt chẽ với lý thuyết Fourier, thuận tiện cho phân tích tín hiệu trong miền tần số, đặc biệt phù hợp khi mô tả các tín hiệu lý tưởng có phổ giới hạn rõ ràng, chẳng hạn tín hiệu điều chế hình sin hoặc xung đã qua lọc lý tưởng. Tuy nhiên, định nghĩa này bộc lộ nhiều hạn chế khi áp dụng cho tín hiệu thực tế, bởi hầu hết các tín hiệu đều có phổ mở rộng vô hạn và việc xác định “toàn bộ phổ” là bất khả thi. Nó cũng không đưa ra tiêu chí cụ thể để cắt phổ dựa trên ngưỡng năng lượng, gây khó khăn cho đo lường thực nghiệm. Ngoài ra, định nghĩa này không phản ánh đầy đủ lượng thông tin mà tín hiệu truyền tải, bởi hai tín hiệu có cùng độ rộng phổ lý thuyết nhưng phân bố năng lượng khác nhau vẫn có hiệu quả truyền thông khác nhau. Trong các môi trường nhiễu hoặc kênh truyền giới hạn, băng thông hữu ích thường được xác định bởi điều kiện kênh và yêu cầu chất lượng, chứ không chỉ đơn thuần dựa trên toàn bộ phổ của tín hiệu.</li>
<li><b>Băng thông là độ rộng dải tần tín hiệu tính đến một nửa công suất (lấy từ $-3$ dB dưới đỉnh của phổ trở lên).</b> Định nghĩa này có ưu điểm là phù hợp với thực tế đo lường và phân tích tín hiệu, vì nó dựa trên mức công suất cụ thể, dễ xác định bằng thiết bị phân tích phổ. Cách tiếp cận này phản ánh sát hơn phần phổ mang năng lượng chính của tín hiệu, loại bỏ các thành phần biên độ rất nhỏ ở xa tần số trung tâm, nhờ đó cho giá trị băng thông có ý nghĩa hơn đối với thiết kế mạch lọc, anten hay kênh truyền. Ngoài ra, việc chọn ngưỡng $-3$ dB tương ứng với mức nửa công suất là tiêu chuẩn phổ biến trong kỹ thuật, giúp so sánh kết quả giữa các hệ thống trở nên nhất quán. Tuy vậy, định nghĩa này cũng có những hạn chế, như không phản ánh toàn bộ phổ tín hiệu, nên có thể bỏ qua các thành phần quan trọng nếu năng lượng phân tán rộng nhưng không vượt ngưỡng $-3$ dB. Bên cạnh đó, với những tín hiệu có dạng phổ không đối xứng hoặc nhiều đỉnh công suất, việc xác định băng thông theo tiêu chí này có thể gây nhầm lẫn hoặc không phản ánh đúng tính chất truyền dẫn và thu nhận của tín hiệu.</li>
<li><b>Định nghĩa băng thông thông qua băng thông nhiễu tương đương</b> – quy đổi đáp ứng biên độ bình phương $|H(f)|^2$ thành một “hình chữ nhật” có chiều cao bằng biên độ cực đại và độ rộng sao cho diện tích bằng tổng công suất nhiễu đi qua lọc – có ưu điểm là gắn trực tiếp với công suất nhiễu đầu ra dưới giả thiết nhiễu trắng, nhờ đó cung cấp một thước đo tiện dụng để dự báo SNR, so sánh các bộ lọc/kênh không lý tưởng (dốc thoải, gợn, đuôi dài) bằng một đại lượng năng lượng tương đương, và dễ tiêu chuẩn hóa trong đo lường dựa vào cấu hình của máy phân tích phổ. Tuy nhiên, định nghĩa này cũng có những hạn chế: (i) phụ thuộc giả thiết nhiễu trắng và tính dừng; khi hệ thống chịu ảnh hưởng của nhiễu màu theo tần số, định nghĩa băng thông này không còn dự đoán đúng công suất nhiễu; (ii) nhạy với đuôi phổ và sóng bên xa dải thông, khiến băng thông tương đương có thể “rộng” hơn mức hữu dụng về mặt thông tin; (iii) phụ thuộc chuẩn hóa theo đỉnh đáp ứng (đặc biệt với đáp ứng gợn, nhiều đỉnh, hoặc bất đối xứng), gây sai lệch khi so sánh giữa các kiến trúc lọc; và (iv) bỏ qua cấu trúc phổ của tín hiệu, nên không phản ánh trực tiếp thông lượng dữ liệu hay chất lượng giải điều chế trong các sơ đồ điều chế/phân bổ phổ đặc thù.</li>
<li><b>Băng thông là độ rộng dải tần tín hiệu “null-to-null” hay chính là độ rộng dải tần của búp chính.</b> Cách định nghĩa này phản ánh đúng độ rộng của vùng năng lượng tập trung mạnh nhất của tín hiệu (búp chính), từ điểm triệt tiêu đầu tiên ở một bên trên trục tần số đến điểm triệt tiêu đầu tiên ở bên kia, giúp đánh giá độ phân giải phổ và yêu cầu về băng thông kênh truyền. Tuy nhiên, định nghĩa này cũng tồn tại một số hạn chế: nó bỏ qua hoàn toàn ảnh hưởng của các búp phụ và phần phổ ngoài búp chính, nên không phản ánh đầy đủ mức rò nhiễu hay năng lượng ngoài dải; đồng thời, đối với tín hiệu hoặc đáp ứng lọc không có điểm “null” rõ ràng (ví dụ phổ bị gợn hoặc suy giảm dần), việc áp dụng trở nên khó khăn hoặc mang tính ước lượng. Ngoài ra, băng thông null-to-null thường lớn hơn so với băng thông hữu ích trong truyền thông số, dẫn đến đánh giá thiếu chính xác về thông lượng dữ liệu hoặc hiệu suất sử dụng phổ.</li>
<li><b>Định nghĩa băng thông là độ rộng dải tần chứa 99% công suất tín hiệu.</b> Định nghĩa này có ưu điểm là phản ánh sát thực tế hơn so với các định nghĩa lý tưởng như “toàn bộ phổ” hay “null-to-null”, vì nó chỉ tập trung vào phần năng lượng chính của tín hiệu, loại bỏ các thành phần biên độ rất nhỏ ở xa dải thông. Cách xác định này có thể áp dụng cho cả tín hiệu có phổ mở rộng vô hạn, giúp đo lường băng thông một cách nhất quán và so sánh giữa các dạng tín hiệu khác nhau. Ngoài ra, nó liên hệ trực tiếp với hiệu quả sử dụng phổ và chất lượng truyền dẫn, đặc biệt hữu ích khi đánh giá khả năng đáp ứng băng thông của kênh truyền. Tuy nhiên, phương pháp này cũng có hạn chế: việc lựa chọn ngưỡng 99% là mang tính quy ước, nên giá trị băng thông có thể thay đổi nếu chọn ngưỡng khác (ví dụ 90% hay 95%). Thêm vào đó, quá trình tính toán yêu cầu tích phân phổ công suất, đòi hỏi phép đo hoặc mô phỏng chính xác; trong môi trường thực tế nhiễu lớn, việc xác định biên phổ chứa đúng 99% năng lượng có thể gặp sai số. Cuối cùng, định nghĩa này không trực tiếp phản ánh hình dạng phổ hay độ dốc sườn phổ, vốn cũng ảnh hưởng đáng kể đến nhiễu và giao thoa giữa các kênh.</li>
<li><b>Băng thông đo bằng độ rộng dải tần số mà mật độ phổ công suất giảm đi một lượng chẳng hạn $-35$ [dB] ($-50$ [dB]).</b> Cụ thể $G_s(f)$ từ $-35$ [dB] dưới giá trị phổ lớn nhất. Đây là định nghĩa đơn giản, trực quan và dễ xác định trên đồ thị phổ hoặc từ kết quả đo bằng máy phân tích phổ. Cách tiếp cận này cho phép đánh giá băng thông dựa trên mức suy giảm năng lượng rõ ràng, phù hợp với các yêu cầu kỹ thuật về nhiễu phát xạ ngoài dải (out-of-band emission) hoặc tuân thủ tiêu chuẩn giới hạn phổ. Nó cũng giúp so sánh các bộ lọc hoặc tín hiệu khác nhau theo cùng một chuẩn suy giảm, hỗ trợ thiết kế đáp ứng lọc để hạn chế giao thoa giữa các kênh lân cận. Tuy nhiên, định nghĩa này cũng có một số hạn chế. Trước hết, việc chọn ngưỡng $-35$ [dB] hay $-50$ [dB] mang tính quy ước, nên giá trị băng thông đo được có thể khác nhau nếu tiêu chuẩn thay đổi. Bên cạnh đó, trong trường hợp tín hiệu có phổ gợn, không phẳng hoặc nhiều đỉnh phụ, việc xác định “giá trị phổ lớn nhất” và điểm suy giảm tương ứng có thể gây sai số hoặc thiếu nhất quán. Ngoài ra, cách đo này chỉ phản ánh vị trí các thành phần phổ mạnh so với ngưỡng suy giảm, chứ không tính đến tổng công suất hay phân bố năng lượng trong toàn dải tần, do đó đôi khi không phản ánh đúng hiệu quả sử dụng phổ hay mức nhiễu thực tế.</li>
</ul>
<details class="th-ex" open>
<summary>Ví dụ 10.1 — Băng thông tín hiệu 2-PAM đối cực với xung vuông</summary>
<div class="th-ex-body">
<p>Xét điều chế 2-PAM với không gian nhị phân đối cực và hàm $p(t)$ xung vuông định nghĩa như sau</p>
$$p(t) = b_1(t) = \\frac{1}{\\sqrt{T}} P_T(t), \\tag{10.4}$$
<p>với $T = T_b$ là chu kỳ bit. Sau đó, chúng ta có hàm mật độ phổ công suất $G_s(f)$ được định nghĩa như sau</p>
$$G_s(f) = A^2 T \\left(\\frac{\\sin(\\pi f T)}{\\pi f T}\\right)^2, \\tag{10.5}$$
<p>và được minh họa như Hình 10.3. Từ quan sát mật độ phổ công suất ta có băng thông của tín hiệu như sau:</p>
<ul>
<li>Băng thông chứa toàn bộ phổ của tín hiệu: $B = \\infty$ [Hz].</li>
<li>Băng thông đo đến nửa công suất tín hiệu $-3$ [dB]: $B \\approx 0.44 / T_b$ [Hz].</li>
<li>Băng thông biểu diễn tương đương qua nhiễu: $B = 0.5 / T_b$ [Hz].</li>
<li>Băng thông đo từ “null-to-null”: $B = 1 / T_b$ [Hz].</li>
<li>Băng thông đo bằng 99% năng lượng: $B \\approx 10.29 / T_b$ [Hz].</li>
<li>Băng thông đo tại năng lượng giảm $-35$ [dB]: $B \\approx 17.57 / T_b$ [Hz].</li>
<li>Băng thông đo tại năng lượng giảm $-50$ [dB]: $B \\approx 100.52 / T_b$ [Hz].</li>
</ul>
<p><i>Hình 10.3: Phổ tín hiệu với không gian nhị phân đối cực với xung vuông (vẽ trên trục $fT_b \\in [-3, 3]$).</i></p>
</div>
</details>
<p>Bây giờ, chúng ta cùng kiểm tra hiệu quả sử dụng phổ của điều chế 2-PAM, được định nghĩa như sau</p>
$$\\eta = \\frac{R_b}{B} \\;\\text{[bps/Hz]}. \\tag{10.6}$$
<p>Do đó, hiệu quả sử dụng phổ $\\eta$ mô tả tốc độ bit trên một đơn vị tần số. Đối với bộ lọc thông thấp lý tưởng, hiệu quả sử dụng phổ của điều chế 2-PAM là</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = 2 \\;\\text{[bps/Hz]}. \\tag{10.7}$$
<p>Bên cạnh đó, nếu bên phát sử dụng bộ lọc RRC với hệ số cuốn $\\alpha$, thì băng thông hệ thống là</p>
$$B = \\frac{R}{2}(1 + \\alpha) = \\frac{R_b}{2}(1 + \\alpha) \\;\\text{[Hz]}, \\tag{10.8}$$
<p>với thành phần dôi ra của băng thông $1 + \\alpha$ do sử dụng bộ lọc RRC chỉ ra tính không lý tưởng của bộ lọc. Do đó, hiệu quả sử dụng băng thông được tính như sau</p>
$$\\eta = \\frac{R_b}{B} = \\frac{2}{1 + \\alpha} \\;\\text{[bps/Hz]}. \\tag{10.9}$$
<p>So sánh hiệu quả sử dụng phổ trong (10.9) và (10.7), bộ lọc RRC giảm hiệu quả sử dụng phổ đi một lượng $(1 + \\alpha)$ lần.</p>
<h4>Bộ điều chế 2-PAM</h4>
<p>Bộ điều chế 2-PAM được minh họa như Hình 10.4 bao gồm dữ liệu từ chuỗi dữ liệu nhị phân, gán nhãn sử dụng không gian Hamming, đến đưa ra dạng sóng truyền. Trước hết, chuỗi nhị phân đầu vào $\\mathbf{u}_T = (v_T[n])_{-\\infty}^{\\infty}$ được đưa vào khối gán nhãn nhị phân $e(\\cdot)$. Với điều chế 2-PAM, mỗi bit nhị phân được gán thành một biên độ xung: ví dụ bit 0 ánh xạ thành $-1$ và bit 1 ánh xạ thành $+1$, hoặc ngược lại. Kết quả sau ánh xạ là chuỗi $(a[n])_{-\\infty}^{\\infty}$ biểu diễn các mức biên độ của các ký hiệu. Tiếp theo, chuỗi hệ số $a[n]$ được đưa qua khối tạo dạng xung $p(t)$. Xung $p(t)$ là dạng sóng cơ sở cho mỗi ký hiệu (ví dụ: xung hình chữ nhật, raised cosine, hay root-raised cosine). Quá trình ghép các ký hiệu vào dạng sóng truyền được mô tả bởi (10.2). Kết quả $s(t)$ là tín hiệu PAM liên tục theo thời gian, mang thông tin của chuỗi nhị phân ban đầu dưới dạng biên độ xung.</p>
<p><i>Hình 10.4: Bộ điều chế 2-PAM.</i></p>
<h4>Bộ giải điều chế 2-PAM</h4>
<p>Tại phía thu, sơ đồ giải điều chế 2-PAM được minh họa như Hình 10.5 sử dụng bộ lọc phối hợp và tiêu chuẩn ML. Tín hiệu thu $r(t)$, bao gồm chuỗi ký hiệu PAM bị ảnh hưởng bởi nhiễu, trước tiên được đưa qua bộ lọc phối hợp với đáp ứng xung $q(t)$ được thiết kế là phiên bản đối xứng thời gian của bộ lọc bên phát $p(t)$ nhằm cực đại hóa tỷ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu. Đầu ra của bộ lọc $y(t)$ sau đó được lấy mẫu tại các thời điểm $t_0 + nT$, do khối đồng bộ ký hiệu (symbol synchronization) xác định. Khối đồng bộ này đảm bảo việc lấy mẫu diễn ra đúng đỉnh đáp ứng xung, giúp thu được thống kê đủ cho quá trình quyết định. Các mẫu $y[n]$ sau bộ lọc phối hợp sẽ được đưa vào bộ quyết định ML. Nếu xung truyền thoả mãn điều kiện Nyquist không nhiễu liên ký hiệu, quyết định ML sẽ đơn giản là so sánh ngưỡng tại 0, tương đương với phát hiện dấu của mẫu để suy ra ký hiệu $\\pm 1$. Ngược lại, trong trường hợp tồn tại nhiễu liên ký hiệu, tiêu chuẩn ML sẽ được thực hiện thông qua ước lượng dãy tối ưu toàn cục (ví dụ bằng giải thuật giả mã phức tạp hơn như Viterbi), nhằm cực tiểu hóa sai số bình phương giữa tín hiệu quan sát và tín hiệu tái tạo từ các giả thiết chuỗi ký hiệu. Dãy ký hiệu quyết định $s_R[n]$ sau đó được đưa qua khối ánh xạ ngược $e^{-1}(\\cdot)$ để chuyển đổi thành chuỗi bit thông tin nhị phân $v_R[n]$.</p>
<p><i>Hình 10.5: Bộ giải điều chế 2-PAM (lọc phối hợp $q(t)$, lấy mẫu $t_0 + nT$, đồng bộ ký hiệu, tiêu chuẩn ML, ánh xạ ngược $e^{-1}(\\cdot)$).</i></p>`,
      svg: null
    },
    {
      heading: "10.2 Biểu đồ mắt",
      bodyHtml: `<p>Biểu đồ mắt (eye diagram) ở phía thu là một công cụ trực quan quan trọng để đánh giá chất lượng tín hiệu 2-PAM sau khi truyền qua kênh và trước (hoặc sau) quá trình giải điều chế. Biểu đồ này được tạo ra bằng cách chồng nhiều khoảng thời gian ký hiệu của tín hiệu thu $y(t)$ (hoặc $r(t)$) lên cùng một trục thời gian với chu kỳ bằng $T$ - thời gian ký hiệu. Ở phía thu, đặc biệt sau bộ lọc phối hợp, biểu đồ mắt cho thấy rõ ràng mức độ mở của “mắt” - tức là khoảng cách biên độ giữa hai mức logic tại thời điểm lấy mẫu tối ưu $t_0 + nT$. Một biểu đồ mắt “mở rộng” (open eye) biểu thị rằng tín hiệu có tỷ số SNR cao, méo dạng nhỏ, và ít nhiễu liên ký hiệu, từ đó đảm bảo xác suất lỗi bit thấp khi áp dụng tiêu chuẩn ML. Ngược lại, biểu đồ mắt “khép” (eye closure) cho thấy SNR thấp hoặc nhiễu liên ký hiệu đáng kể, khiến việc phân tách hai mức tín hiệu khó khăn và tăng nguy cơ sai quyết định. Các đặc điểm chính quan sát được từ biểu đồ mắt ở phía thu như minh họa Hình 10.6 bao gồm:</p>
<ul>
<li><b>Độ mở theo phương đứng (vertical opening)</b> liên quan trực tiếp đến SNR: càng mở rộng, tín hiệu càng ít bị ảnh hưởng bởi nhiễu.</li>
<li><b>Độ mở theo phương ngang (horizontal opening)</b> phản ánh mức độ nhạy của hệ thống với sai lệch thời gian lấy mẫu: càng mở, đồng bộ thời gian càng dễ và ít nhạy cảm với jitter.</li>
<li><b>Độ dốc của sườn tín hiệu</b> liên quan đến tốc độ chuyển mức và băng thông của hệ thống.</li>
<li><b>Độ dày của đường tín hiệu</b> cho biết mức nhiễu tức thời và méo dạng xung.</li>
</ul>
<p><i>Hình 10.6: Minh họa các định lượng trong biểu đồ mắt (Độ nhạy với sai số định thời / Sensitivity to timing error, Thời điểm lấy mẫu tối ưu / Optimum sampling time, Méo dạng tại các điểm qua không / Distortion of zero crossings, Biên độ giới hạn nhiễu / Noise margin, Độ méo đỉnh / Peak distortion).</i></p>
<p>Trong hệ thống giải điều chế 2-PAM sử dụng bộ lọc phối hợp, nếu xung phát tuân theo tiêu chuẩn Nyquist, biểu đồ mắt tại đầu ra bộ lọc phối hợp sẽ có mắt mở tối đa tại thời điểm lấy mẫu. Điều này đảm bảo rằng bộ quyết định ML có thể hoạt động gần mức tối ưu, đồng thời giúp chúng ta dễ dàng đánh giá chất lượng kênh truyền, xác định nguyên nhân suy giảm chất lượng (nhiễu, nhiễu liên ký hiệu, méo phi tuyến) và tinh chỉnh tham số hệ thống để cải thiện hiệu năng.</p>
<details class="th-ex" open>
<summary>Ví dụ 10.2 — Biểu đồ mắt của hệ thống 2-PAM với bộ lọc thông thấp lý tưởng và bộ lọc RRC</summary>
<div class="th-ex-body">
<p>Xem xét một hệ thống truyền thông sử dụng 2-PAM với bộ lọc bên phát $p(t) = b_1(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, bộ lọc bên thu $q(t) = p(T - t) = \\frac{1}{\\sqrt{T}} P_T(t)$, và bộ lọc tổng hợp $x(t) = p(t) \\otimes q(t)$. Biểu đồ mắt trong trường hợp dùng bộ lọc thông thấp lý tưởng được minh họa như Hình 10.7.</p>
<p><i>Hình 10.7: Biểu đồ mắt hệ thống sử dụng điều chế 2-PAM và bộ lọc thông thấp lý tưởng.</i></p>
<p>Biểu đồ mắt của hệ thống 2-PAM sử dụng bộ lọc thông thấp lý tưởng thể hiện rõ ràng hai mức tín hiệu ổn định tại $+1$ và $-1$, tương ứng với hai ký hiệu của sơ đồ điều chế. Bộ lọc thông thấp lý tưởng với băng thông giới hạn ở $\\frac{1}{2T}$ loại bỏ hoàn toàn các thành phần tần số cao hơn, đảm bảo tín hiệu ở đầu ra có dạng mượt, không xuất hiện gợn sóng. Nhờ đáp ứng biên độ và pha lý tưởng, dạng xung tại đầu thu thoả mãn tiêu chuẩn Nyquist, từ đó loại bỏ nhiễu liên ký hiệu tại các thời điểm lấy mẫu tối ưu. Trong biểu đồ, độ mở mắt tối đa cả về phương đứng và phương ngang tại thời điểm $t = T$, cho thấy hệ thống đạt tỷ số tín hiệu trên nhiễu (SNR) cao và ít nhạy cảm với sai lệch thời gian lấy mẫu. Độ dốc của các sườn tín hiệu đối xứng phản ánh tính tuyến tính của hệ thống và đáp ứng pha tuyến tính của bộ lọc.</p>
<p>Trong trường hợp sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$ và dưới tác động của nhiễu AWGN, biểu đồ mắt thể hiện như Hình 10.8.</p>
<p><i>Hình 10.8: Biểu đồ mắt thực tế của hệ thống sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$.</i></p>
<p>Đồ thị cho thấy “mắt” mở khá đều, thể hiện đặc trưng thỏa điều kiện Nyquist tại thời điểm lấy mẫu. Với cặp RRC–RRC, đáp ứng tổng là raised-cosine (RC) nên các điểm $t = nT$ có nhiễu liên ký hiệu bằng 0; vì vậy, ngay cả khi các vệt tín hiệu dày lên do AWGN, các đỉnh mẫu vẫn tập trung quanh hai mức $\\pm 1$. Hệ số cuốn $\\alpha = 0.5$ mang lại băng thông tín hiệu $B = \\frac{1 + \\alpha}{2T} = \\frac{0.75}{T}$; rộng hơn so với $\\alpha$ nhỏ, nên sườn chuyển mức nhanh hơn và “mắt” mở ngang tốt hơn (dễ đồng bộ thời gian), đồng thời đuôi xung ngắn hơn nên nhạy cảm nhiễu liên ký hiệu do lệch thời gian cũng giảm. Dưới tác động AWGN, độ dày của các vệt ở hai mức và tại điểm giao tăng lên (mở dọc bị thu hẹp), phản ánh phương sai nhiễu sau bộ lọc phối hợp.</p>
</div>
</details>`,
      svg: null
    },
    {
      heading: "10.3 Xác suất lỗi của điều chế 2-PAM",
      bodyHtml: `<p>Tương tự các chương trước, xác suất lỗi ký hiệu (SER) và xác suất lỗi bit (BER) của hệ thống 2-PAM theo hàm $\\operatorname{erfc}$ như sau</p>
$$\\Pr_b(e) = \\frac{1}{2} \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\tag{10.10}$$
<p>với $E_b$ là năng lượng bit và $N_0$ là mật độ công suất nhiễu. Hình 10.9 minh họa kết quả xác suất lỗi trong (10.10).</p>
<p><i>Hình 10.9: Xác suất lỗi của hệ thống sử dụng điều chế 2-PAM.</i></p>`,
      svg: null
    },
    {
      heading: "10.4 Mã đường truyền từ điều chế 2-PAM",
      bodyHtml: `<h4>Mã lưỡng cực bipolar NRZ (Non-return to zero)</h4>
<p>Đây là phương pháp mã hóa dữ liệu nhị phân sử dụng hai mức điện áp đối xứng biểu diễn các bit 0 và 1. Tín hiệu NRZ không quay trở lại mức 0 giữa các bit như minh họa Hình 10.10. Chùm tín hiệu trong không gian một chiều ($d = 1$) được định nghĩa $\\mathcal{M} = \\{s_1(t) = +A P_T(t),\\; s_2(t) = -A P_T(t)\\}$ với véc-tơ cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}} P_T(t)$. Chùm tín hiệu rời rạc sau khi chiếu các tín hiệu chuẩn lên véc-tơ cơ sở $b_1(t)$ được biểu diễn như sau $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$. Do đó, dạng sóng truyền $s(t)$ được định nghĩa</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT), \\quad a[n] \\in \\{+\\alpha, -\\alpha\\}. \\tag{10.11}$$
<p><i>Hình 10.10: Tập tín hiệu bipolar NRZ.</i></p>
<p>Hình 10.11 mô tả dạng sóng truyền của chuỗi bit $\\mathbf{u}_T = (1010)$ sử dụng điều chế 2-PAM có xung hình chữ nhật. Bit 0 được gán với mức biên độ $-A$ và bit 1 được gán với mức biên độ $+A$.</p>
<p><i>Hình 10.11: Dạng sóng truyền của chuỗi bit $\\mathbf{u}_T = (1010)$.</i></p>
<p>Hàm mật độ phổ công suất của mã lưỡng cực NRZ được định nghĩa với dạng sóng truyền (10.11) như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} = A^2 T \\operatorname{sinc}^2(fT), \\tag{10.12}$$
<p>và được minh họa trong Hình 10.12.</p>
<p><i>Hình 10.12: Hàm mật độ phổ công suất của mã lưỡng cực NRZ.</i></p>
<h4>Mã lưỡng cực bipolar RZ (return to zero)</h4>
<p>Đây là phương pháp mã hóa dữ liệu nhị phân sử dụng hai mức điện áp đối xứng để biểu diễn các bit 0 và 1, giống NRZ, nhưng có sự khác biệt là trở về mức 0 ở nửa chu kỳ. Chùm tín hiệu trong không gian một chiều được định nghĩa như sau $\\mathcal{M} = \\{s_1(t) = +A P_{T/2}(t),\\; s_2(t) = -A P_{T/2}(t)\\}$ và được minh họa như Hình 10.13.</p>
<p><i>Hình 10.13: Tín hiệu của mã lưỡng cực bipolar RZ.</i></p>
<p>Bằng việc sử dụng véc-tơ trực chuẩn $b_1(t) = \\frac{\\sqrt{2}}{\\sqrt{T}} P_{T/2}(t)$, chúng ta có thể định nghĩa chùm tín hiệu rời rạc $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$. Sau đó, dạng sóng truyền $s(t)$ được định nghĩa như trong (10.11), chú ý ở đây $p(t)$ được định nghĩa khác. Hình 10.14 minh họa chuỗi bit nhị phân $\\mathbf{u}_T = (1010)$ và dạng sóng truyền $s(t)$ sử dụng mã lưỡng cực BRZ.</p>
<p><i>Hình 10.14: Dạng sóng truyền sử dụng mã BRZ của chuỗi bit $\\mathbf{u}_T = (1010)$.</i></p>
<p>Sử dụng tính chất đối cực của mã BRZ với $\\mu_a = 0$ và phương sai $\\sigma_a^2$, chúng ta có mật độ phổ công suất $G_s(f)$ của tín hiệu $s(t)$ được biểu diễn như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} = \\frac{A^2 T}{4} \\operatorname{sinc}^2\\left(\\frac{fT}{2}\\right), \\tag{10.13}$$
<p>và được minh họa như trong Hình 10.15.</p>
<p><i>Hình 10.15: Hàm mật độ phổ công suất của mã BRZ.</i></p>
<h4>Mã lưỡng cực tam giác (bipolar triangular)</h4>
<p>Có chùm tín hiệu được biểu diễn trong không gian một chiều $\\mathcal{M} = \\{s_1(t) = +A \\Delta_T(t),\\; s_2(t) = -A \\Delta_T(t)\\}$, với xung tam giác $\\Delta_T(t)$ được định nghĩa như sau</p>
$$\\Delta_T(t) = \\begin{cases} 1 - \\dfrac{2}{T}\\left|t - \\dfrac{T}{2}\\right|, & 0 \\le t \\le T, \\\\ 0, & \\text{otherwise.} \\end{cases} \\tag{10.14}$$
<p>(Với giá trị bằng 0 trong trường hợp khác.) Hai tín hiệu $s_1(t)$ và $s_2(t)$ được minh họa như trong Hình 10.16.</p>
<p><i>Hình 10.16: Tập tín hiệu mã lưỡng cực tam giác.</i></p>
<p>Bởi vì không gian tín hiệu một chiều, chúng ta định nghĩa véc-tơ cơ sở trực chuẩn $b_1(t) = \\sqrt{\\frac{3}{T}} \\Delta_T(t)$ và chiếu chùm tín hiệu $\\mathcal{M}$ lên véc-tơ này. Kết quả chùm tín hiệu rời rạc được định nghĩa như sau $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$. Sau đó, dạng sóng truyền $s(t)$ được biểu diễn như trong (10.11) nhưng với bộ lọc bên phát là hàm tam giác. Với chuỗi bit nhị phân $\\mathbf{u}_T = (1010)$, dạng sóng truyền của mã lưỡng cực tam giác được minh họa như Hình 10.17.</p>
<p><i>Hình 10.17: Dạng sóng truyền sử dụng mã lưỡng cực tam giác của chuỗi bit $\\mathbf{u}_T = (1010)$.</i></p>
<p>Hàm mật độ phổ công suất của tín hiệu $s(t)$ được biểu diễn như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} = \\frac{A^2 T}{4} \\operatorname{sinc}^4\\left(\\frac{fT}{2}\\right), \\tag{10.15}$$
<p>đây là hàm bậc bốn của $\\operatorname{sinc}$ và được minh họa như trong Hình 10.18.</p>
<p><i>Hình 10.18: Mật độ phổ công suất của tín hiệu sử dụng mã lưỡng cực tam giác.</i></p>
<h4>Mã Manchester</h4>
<p>Đây là phương pháp mã hóa dữ liệu nhị phân sử dụng hai mức điện áp để biểu diễn các bit 0 và 1, giống như NRZ, RZ, nhưng có sự khác biệt là sự thay đổi mức điện áp giữa mỗi nửa chu kỳ của một bit. Trong mỗi nửa chu kỳ bit, tín hiệu sẽ chuyển đổi mức điện áp một lần, từ cao sang thấp hoặc từ thấp sang cao. Chùm tín hiệu liên tục biểu diễn như sau $\\mathcal{M} = \\{s_1(t) = +A x(t),\\; s_2(t) = -A x(t)\\}$ với $x(t) = \\left[+P_{T/2}(t) - P_{T/2}(t - T/2)\\right]$. Hai tín hiệu $s_1(t)$ và $s_2(t)$ của mã Manchester được minh họa như trong Hình 10.19.</p>
<p><i>Hình 10.19: Tập tín hiệu của mã Manchester.</i></p>
<p>Trong không gian tín hiệu một chiều, chúng ta xem xét véc-tơ trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}}\\left(+P_{T/2}(t) - P_{T/2}(t - T/2)\\right)$ và, do đó, chùm tín hiệu rời rạc $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}$ đạt được bằng việc chiếu $s_1(t)$ và $s_2(t)$ lên cơ sở trực chuẩn. Dạng sóng truyền $s(t)$ của mã Manchester được biểu diễn như trong (10.11) với bộ lọc bên phát định nghĩa riêng. Hình 10.20 minh họa dạng sóng truyền của mã Manchester cho chuỗi bit nhị phân $\\mathbf{u}_T = (1010)$. Mật độ phổ công suất dạng sóng truyền biểu diễn bởi mã Manchester được định nghĩa trong Định lý 10.1.</p>
<p><i>Hình 10.20: Dạng sóng truyền của mã Manchester với chuỗi bit 1010 (chú thích gốc giáo trình ghi Pseudoternary waveform).</i></p>
<div class="th-thm">
<b>Định lý 10.1.</b> Nếu biên độ $a[n] \\in \\{+A, -A\\}$ là các biến ngẫu nhiên độc lập có giá trị trung bình $\\mu_a = 0$ và phương sai $\\sigma_a^2 = A^2$, hàm mật độ phổ tín hiệu của mã Manchester được định nghĩa như sau
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} = A^2 T \\frac{\\sin^4\\left(\\pi f \\frac{T}{2}\\right)}{\\left(\\pi f \\frac{T}{2}\\right)^2}. \\tag{10.16}$$
<p><b>Chứng minh.</b> Trước tiên, chúng ta có bộ lọc bên phát $p(t)$ được định nghĩa dựa vào véc-tơ cơ sở trực chuẩn $b_1(t)$ như sau</p>
$$p(t) = b_1(t) = \\frac{1}{\\sqrt{T}} \\left(+P_{T/2}(t) - P_{T/2}\\left(t - \\frac{T}{2}\\right)\\right). \\tag{10.17}$$
<p>Sử dụng biến đổi Fourier cho $p(t)$, chúng ta có phổ $P(f)$ được biểu diễn như sau</p>
$$\\begin{aligned} P(f) &= \\frac{1}{\\sqrt{T}}\\left(+\\frac{T}{2}\\operatorname{sinc}\\left(f\\frac{T}{2}\\right)\\exp\\left(-j2\\pi f\\frac{T}{4}\\right) - \\frac{T}{2}\\operatorname{sinc}\\left(f\\frac{T}{2}\\right)\\exp\\left(-j2\\pi f\\frac{3T}{4}\\right)\\right) \\\\ &= \\left(+\\frac{\\sqrt{T}}{2}\\operatorname{sinc}\\left(f\\frac{T}{2}\\right)\\exp\\left(-j2\\pi f\\frac{T}{4}\\right)\\right)\\left(1 - \\exp(-j\\pi f T)\\right). \\end{aligned} \\tag{10.18}$$
<p>(Lưu ý ở bước phân tích nhân tử, $|\\exp(-j2\\pi f T/4)| = |\\exp(-j2\\pi f 3T/4)| = 1$.) Do đó công suất của $P(f)$ tại một tần số $f$ được tính như sau</p>
$$\\begin{aligned} |P(f)|^2 &= \\frac{T}{4}\\operatorname{sinc}^2\\left(f\\frac{T}{2}\\right)|1 - \\cos(-\\pi f T) - j\\sin(-\\pi f T)|^2 \\\\ &= \\frac{T}{4}\\operatorname{sinc}^2\\left(f\\frac{T}{2}\\right)|1 - \\cos(-\\pi f T) + j\\sin(\\pi f T)|^2 \\\\ &= \\frac{T}{4}\\operatorname{sinc}^2\\left(f\\frac{T}{2}\\right)\\left[1 + \\cos^2(\\pi f T) - 2\\cos(\\pi f T) + \\sin^2(\\pi f T)\\right] \\\\ &= \\frac{T}{2}\\operatorname{sinc}^2\\left(f\\frac{T}{2}\\right)\\left[1 - \\cos(\\pi f T)\\right] \\\\ &\\stackrel{(a)}{=} T\\operatorname{sinc}^2\\left(f\\frac{T}{2}\\right)\\sin^2\\left(\\pi f \\frac{T}{2}\\right), \\end{aligned} \\tag{10.19}$$
<p>trong đó $(a)$ đạt được bằng cách sử dụng tính chất lượng giác $\\sin(A/2) = \\sqrt{\\frac{1 - \\cos(A)}{2}}$. Chúng ta lưu ý rằng $G_s(f) = \\sigma_a^2 |P(f)|^2 / T$ do tính chất của chuỗi $a[n]$. Với biên độ chuẩn hóa $\\alpha = A\\sqrt{T}$ (tức $a[n] \\in \\{+A\\sqrt{T}, -A\\sqrt{T}\\} \\implies \\sigma_a^2 = A^2 T$) và $|P(f)|^2$ trong (10.19), ta thu được đúng kết quả (10.16) của định lý.</p>
<div class="th-note"><b>Lưu ý chuẩn hóa trong chứng minh gốc:</b> Bản in giáo trình ghi $\\sigma_a^2 = A^2$ khi dùng $p(t) = b_1(t)$ đã chuẩn hóa năng lượng đơn vị ($1/\\sqrt{T}$). Để khớp đúng thứ nguyên $T$ trong (10.16) (tương tự công thức $\\alpha = A\\sqrt{T}$ ở (10.11)), phương sai hệ số chiếu phải là $\\sigma_a^2 = A^2 T$.</div>
</div>
<p>Kết quả hàm mật độ phổ công suất trong (10.16) chỉ ra công suất đạt giá trị cực đại tại $f \\approx \\frac{0.74}{T}$. Hình 10.21 minh họa mật độ phổ công suất của tín hiệu dùng mã Manchester.</p>
<p><i>Hình 10.21: Mật độ phổ công suất của tín hiệu sử dụng mã Manchester.</i></p>
<h4>Mã đơn cực unipolar NRZ</h4>
<p>Đây là phương pháp mã hóa dữ liệu nhị phân sử dụng hai mức điện áp dương và mức điện áp 0V biểu diễn các bit 1 và 0. Giống với tín hiệu Bipolar NRZ, tín hiệu này không quay trở về mức 0 giữa các bit. Trong không gian tín hiệu một chiều, chùm tín hiệu liên tục $\\mathcal{M} = \\{s_1(t) = +A P_T(t),\\; s_2(t) = 0\\}$ và được minh họa như Hình 10.22.</p>
<p><i>Hình 10.22: Các tín hiệu của mã đơn cực unipolar NRZ.</i></p>
<p>Với véc-tơ cơ sở trực chuẩn $b_1(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, chúng ta có chùm tín hiệu rời rạc $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = 0\\}$ và dạng sóng truyền</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT), \\quad a[n] \\in \\{+\\alpha, 0\\}. \\tag{10.20}$$
<p>Hình 10.23 minh họa dạng sóng truyền của chuỗi bit $\\mathbf{u}_T = (1010)$ sử dụng mã đơn cực unipolar NRZ. Bên cạnh đó, mật độ phổ công suất của tín hiệu $s(t)$, ký hiệu là $G_s(f)$, được xác định như trong Định lý 10.2.</p>
<p><i>Hình 10.23: Dạng sóng truyền của chuỗi bit $\\mathbf{u}_T = (1010)$.</i></p>
<div class="th-thm">
<b>Định lý 10.2.</b> Giả sử chuỗi $a[n] \\in \\{+A, 0\\}$, hàm mật độ phổ công suất của tín hiệu sử dụng mã unipolar NRZ được tính như sau
$$G_s(f) = \\frac{A^2}{4} T \\operatorname{sinc}^2(fT) + \\frac{A^2}{4} \\delta(f). \\tag{10.21}$$
<p><b>Chứng minh.</b> Với biên độ $a[n] \\in \\{+A, 0\\}$ là các biến ngẫu nhiên độc lập (phân phối đều), chúng ta có đặc tính thống kê</p>
$$E\\{a[n]\\} = \\frac{A}{2}, \\qquad E\\{a^2[n]\\} = \\frac{A^2}{2}. \\tag{10.22}$$
<p>Với hàm định dạng xung của mã đơn cực như minh họa trong Hình 10.22, phổ $P(f)$ được tính như sau</p>
$$P(f) = T \\operatorname{sinc}(fT) \\exp(-j\\pi f T). \\tag{10.23}$$
<p>Do đó, năng lượng $|P(f)|^2$ tại một tần số bất kỳ được tính như sau</p>
$$|P(f)|^2 = T^2 \\operatorname{sinc}^2(fT). \\tag{10.24}$$
<p>Mặt khác, hàm mật độ phổ công suất dạng tổng quát của mã đường dây được định nghĩa như sau</p>
$$G_s(f) = \\frac{\\sigma_a^2 |P(f)|^2}{T} + \\frac{\\mu_a^2}{T^2} \\sum_{n=-\\infty}^{+\\infty} \\left|P\\left(\\frac{n}{T}\\right)\\right|^2 \\delta\\left(f - \\frac{n}{T}\\right). \\tag{10.25}$$
<p>Sử dụng kết quả trong (10.22), chúng ta có $\\sigma_a^2 = A^2 / 4$ và $\\mu_a = A / 2$. Lấy giá trị của (10.24) ứng với xung Dirac tại $n = 0$ chúng ta có kết quả như trong định lý.</p>
</div>
<p>Sử dụng kết quả (10.21), hàm mật độ phổ tín hiệu đơn cực unipolar NRZ được minh họa như trong Hình 10.24.</p>
<p><i>Hình 10.24: Mật độ phổ công suất của tín hiệu sử dụng mã đơn cực unipolar NRZ.</i></p>
<h4>Mã đơn cực unipolar RZ</h4>
<p>Đây là phương pháp mã hóa dữ liệu nhị phân sử dụng hai mức điện áp dương và mức điện áp 0V biểu diễn các bit 1 và 0. Giống với tín hiệu bipolar RZ, tín hiệu này trở về mức 0 ở giữa chu kỳ của bit ứng với mức điện áp dương. Trong không gian tín hiệu một chiều, chùm tín hiệu của mã đơn cực unipolar RZ là $\\mathcal{M} = \\{s_1(t) = +A P_{T/2}(t),\\; s_2(t) = 0\\}$ và được minh họa như Hình 10.25.</p>
<p><i>Hình 10.25: Chùm tín hiệu của mã đơn cực unipolar RZ.</i></p>
<p>Chúng ta có véc-tơ trực chuẩn $b_1(t) = \\sqrt{\\frac{2}{T}} P_{T/2}(t)$. Do đó, chùm tín hiệu rời rạc được định nghĩa $\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = 0\\}$ và dạng sóng truyền $s(t)$ được mô tả như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT), \\quad a[n] \\in \\{+\\alpha, 0\\}. \\tag{10.26}$$
<p>Hình 10.26 mô tả dạng sóng truyền $s(t)$ của chuỗi tín hiệu đầu vào $\\mathbf{u}_T = (1010)$.</p>
<p><i>Hình 10.26: Dạng sóng truyền $s(t)$ sử dụng mã đơn cực unipolar RZ với chuỗi bit nhị phân $\\mathbf{u}_T = (1010)$.</i></p>
<p>Mật độ phổ công suất của mã đơn cực unipolar RZ xuất hiện xung Dirac tại gốc tọa độ và các vị trí bội lẻ của $1/T$ với công thức như sau</p>
$$G_s(f) = \\frac{A^2}{16} T \\operatorname{sinc}^2\\left(\\frac{fT}{2}\\right) + \\frac{A^2}{16} \\sum_{i=-\\infty}^{+\\infty} \\operatorname{sinc}^2\\left(\\frac{2i+1}{2}\\right) \\delta\\left(f - \\frac{2i+1}{T}\\right). \\tag{10.27}$$
<p>Sử dụng kết quả trong (10.27), hàm mật độ phổ công suất được minh họa như Hình 10.27.</p>
<p><i>Hình 10.27: Mật độ phổ công suất của tín hiệu sử dụng mã unipolar RZ.</i></p>
<div class="th-note">
<b>Lưu ý đối chiếu công thức (10.27):</b> Theo công thức tổng quát (10.25), ngoài các vạch Dirac tại các bội lẻ $f = (2i+1)/T$, mã unipolar RZ còn có thành phần DC tại $f = 0$ (tương ứng $n = 0$ trong (10.25), giá trị $\\frac{A^2}{16}\\delta(f)$) đúng như mô tả bằng lời trong giáo trình (“xuất hiện xung Dirac tại gốc tọa độ và các vị trí bội lẻ của $1/T$”).
</div>`,
      svg: null
    },
    {
      heading: "10.5 Điều chế biên độ xung m-PAM",
      bodyHtml: `<p>Tương tự với 2-PAM đã trình bày trước đó, điều chế $m$-PAM cũng có những tính chất như sau: điều chế băng tần cơ sở, không gian tín hiệu 1 chiều, $m$ tín hiệu đối xứng qua gốc tọa độ, thông tin được “ẩn” trong biên độ của xung.</p>
<p>Giả sử chúng ta có tập hợp tín hiệu chuẩn $s_1(t), \\dots, s_i(t), \\dots, s_m(t)$ xác định trên $[0, T]$ được dùng để tạo nên tín hiệu truyền đi ở phía phát. Chùm tín hiệu sau đó được định nghĩa như sau $\\mathcal{M} = \\{s_i(t) = \\alpha_i p(t)\\}_{i=1}^{m}$ với $\\alpha_i$ là biên độ của tín hiệu $s_i(t)$. Véc-tơ cơ sở $b_1(t) = p(t)$ sẽ định nghĩa không gian tín hiệu một chiều tương ứng. Sau đó, chúng ta có thể định nghĩa tập các tín hiệu rời rạc như sau</p>
$$\\mathcal{M} = \\{s_1 = -(m-1)\\alpha,\\; s_2 = -(m-3)\\alpha,\\; \\dots,\\; s_{m-1} = +(m-3)\\alpha,\\; s_m = +(m-1)\\alpha\\}, \\tag{10.28}$$
<p>với $\\mathcal{M} \\subseteq \\mathbb{R}$. Mỗi ký hiệu trong điều chế $m$-PAM có $k = \\log_2(m)$ bit, chu kỳ của mỗi ký hiệu $T = k T_b$, và tốc độ của mỗi ký hiệu $R = R_b / k$.</p>
<details class="th-ex" open>
<summary>Ví dụ 10.3 — Chòm sao điều chế tín hiệu 4-PAM và 8-PAM</summary>
<div class="th-ex-body">
<p>Điều chế 4-PAM có chùm tín hiệu rời rạc được định nghĩa như sau</p>
$$\\mathcal{M} = \\{s_1 = -3\\alpha,\\; s_2 = -\\alpha,\\; s_3 = +\\alpha,\\; s_4 = +3\\alpha\\} \\subseteq \\mathbb{R}, \\tag{10.29}$$
<p>với bốn tín hiệu đối xứng qua gốc tọa độ như minh họa trong Hình 10.28.</p>
<p><i>Hình 10.28: Chòm sao điều chế tín hiệu 4-PAM.</i></p>
<p>Tương tự, chúng ta có chùm tín hiệu rời rạc của điều chế 8-PAM được định nghĩa như sau</p>
$$\\mathcal{M} = \\{s_1 = -7\\alpha,\\; s_2 = -5\\alpha,\\; s_3 = -3\\alpha,\\; s_4 = -\\alpha,\\; s_5 = +\\alpha,\\; s_6 = +3\\alpha,\\; s_7 = +5\\alpha,\\; s_8 = +7\\alpha\\}, \\tag{10.30}$$
<p>với tám tín hiệu đối xứng qua gốc tọa độ như minh họa trong Hình 10.29.</p>
<p><i>Hình 10.29: Chòm sao điều chế tín hiệu 8-PAM.</i></p>
</div>
</details>
<p>Để thực hiện truyền dữ liệu, bên phát cần thực hiện gán nhãn nhị phân $e : \\mathcal{H}_k \\leftrightarrow \\mathcal{M}$. Lưu ý, chúng ta có thể gán nhãn nhị phân sử dụng phương pháp gán nhãn Gray để đảm bảo các ký hiệu liền kề chỉ sai khác nhau một bit nhằm tối ưu hóa xác suất lỗi của hệ thống.</p>
<details class="th-ex" open>
<summary>Ví dụ 10.4 — Gán nhãn nhị phân Gray cho 4-PAM và 8-PAM</summary>
<div class="th-ex-body">
<p>Xem xét điều chế 4-PAM ($m = 4$), chúng ta có thể gán nhãn nhị phân như Hình 10.30 với mỗi ký hiệu gồm $k = \\log_2 m = 2$ bit. Từ Hình 10.30 chúng ta có quá trình gán nhãn nhị phân:</p>
<p>$\\mathbf{v}_1 = (00) \\leftrightarrow s_1 = -3\\alpha$, $\\mathbf{v}_2 = (01) \\leftrightarrow s_2 = -\\alpha$, $\\mathbf{v}_3 = (11) \\leftrightarrow s_3 = +\\alpha$, và $\\mathbf{v}_4 = (10) \\leftrightarrow s_4 = +3\\alpha$ (lưu ý: văn bản gốc ghi nhầm chỉ số thành $\\mathbf{v}_3 = (10) \\leftrightarrow s_1 = +\\alpha$, $\\mathbf{v}_1 = (11) \\leftrightarrow s_1 = +3\\alpha$; thứ tự Gray đúng giúp hai điểm kề chỉ khác 1 bit là $(00) - (01) - (11) - (10)$). Phương pháp gán nhãn Gray này đảm bảo hai ký hiệu liền kề trên chòm sao điều chế chỉ sai khác nhau một bit.</p>
<p><i>Hình 10.30: Gán nhãn nhị phân trong điều chế 4-PAM sử dụng phương pháp gán nhãn Gray.</i></p>
<p>Tương tự, xem xét điều chế 8-PAM ($m = 8$), chúng ta có thể gán nhãn nhị phân như Hình 10.31 với mỗi ký hiệu gồm $k = \\log_2 m = 3$ bit. Từ Hình 10.31 chúng ta có quá trình gán nhãn nhị phân</p>
$$\\begin{aligned} \\mathbf{v}_1 = (110) &\\leftrightarrow s_1 = -7\\alpha, &\\quad \\mathbf{v}_5 = (000) &\\leftrightarrow s_5 = +\\alpha, \\\\ \\mathbf{v}_2 = (111) &\\leftrightarrow s_2 = -5\\alpha, &\\quad \\mathbf{v}_6 = (001) &\\leftrightarrow s_6 = +3\\alpha, \\\\ \\mathbf{v}_3 = (101) &\\leftrightarrow s_3 = -3\\alpha, &\\quad \\mathbf{v}_7 = (011) &\\leftrightarrow s_7 = +5\\alpha, \\\\ \\mathbf{v}_4 = (100) &\\leftrightarrow s_4 = -\\alpha, &\\quad \\mathbf{v}_8 = (010) &\\leftrightarrow s_8 = +7\\alpha. \\end{aligned} \\tag{10.31}$$
<p>Phương pháp gán nhãn Gray này đảm bảo hai ký hiệu liền kề trên chòm sao điều chế chỉ sai khác nhau một bit.</p>
<p><i>Hình 10.31: Gán nhãn nhị phân trong điều chế 8-PAM sử dụng phương pháp gán nhãn Gray.</i></p>
</div>
</details>
<p>Tùy thuộc vào bộ lọc bên phát $p(t)$, hệ thống sinh ra các dạng sóng truyền khác nhau như Ví dụ 10.5 sử dụng điều chế 4-PAM.</p>
<details class="th-ex" open>
<summary>Ví dụ 10.5 — Dạng sóng truyền 4-PAM với xung vuông và bộ lọc RRC</summary>
<div class="th-ex-body">
<p>Xem xét chuỗi bit nhị phân $\\mathbf{u}_T = (10110011)$. Nếu phía phát sử dụng bộ lọc định hình xung $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, chúng ta có dạng sóng truyền như Hình 10.32. Bên cạnh đó, nếu bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$ được sử dụng ở bên phát, chúng ta có dạng sóng truyền như Hình 10.33.</p>
<p><i>Hình 10.32: Ví dụ bộ lọc xung vuông.</i></p>
<p><i>Hình 10.33: Ví dụ bộ lọc RRC ($p(t) = \\text{RRC}$, $\\alpha = 0.5$).</i></p>
</div>
</details>
<h4>Băng thông và hiệu suất sử dụng phổ của m-PAM</h4>
<p>Bây giờ chúng ta xem xét băng thông và hiệu suất sử dụng phổ của hệ thống sử dụng điều chế $m$-PAM. Đối với trường hợp thứ nhất, nếu $p(t)$ là bộ lọc thông thấp lý tưởng, thì băng thông sử dụng là</p>
$$B_{id} = \\frac{R}{2} = \\frac{R_b / k}{2} \\;\\text{[Hz]}, \\tag{10.32}$$
<p>với $R$ là tốc độ ký hiệu và $R_b$ là tốc độ bit. Ở đây, chúng ta sử dụng mối quan hệ $R = R_b / k$ với $k$ là số bit trong mỗi ký hiệu. Do đó, hiệu suất sử dụng phổ của hệ thống sử dụng bộ lọc thông thấp lý tưởng và điều chế $m$-PAM như sau</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = 2k \\;\\text{[bps/Hz]}, \\tag{10.33}$$
<p>nghĩa là hiệu suất sử dụng phổ của $m$-PAM gấp $k$ lần hiệu suất sử dụng phổ của 2-PAM. Trường hợp $p(t)$ là bộ lọc RRC với hệ số cuốn $\\alpha$, chúng ta có băng thông sử dụng như sau</p>
$$B = \\frac{R}{2}(1 + \\alpha) = \\frac{R_b / k}{2}(1 + \\alpha), \\tag{10.34}$$
<p>hệ số $1 + \\alpha$ chỉ ra lượng băng thông nhiều hơn trường hợp bộ lọc thông thấp lý tưởng. Chúng ta có hiệu suất sử dụng phổ trong trường hợp sử dụng bộ lọc RRC như sau</p>
$$\\eta = \\frac{R_b}{B} = \\frac{2k}{1 + \\alpha} \\;\\text{[bps/Hz]}. \\tag{10.35}$$
<h4>Bộ điều chế và giải điều chế m-PAM</h4>
<p>Sơ đồ bộ điều chế của hệ thống sử dụng điều chế $m$-PAM được minh họa ở Hình 10.34 từ chuỗi bit nhị phân đến dạng sóng truyền đưa ra môi trường. Dãy tín hiệu vào rời rạc theo thời gian $\\mathbf{u}_T = (v_T[n])_{-\\infty}^{\\infty}$ trước hết được đưa vào khối gán nhãn nhị phân, nơi các phần tử của dãy này được ánh xạ sang các giá trị biên độ tương ứng $a[n]$ theo sơ đồ điều chế $m$-PAM. Các giá trị $a[n]$ đại diện cho mức biên độ rời rạc của tín hiệu PAM, thường được chọn sao cho cân bằng công suất và giảm xác suất lỗi. Chúng ta có $m$ mức biên độ khác nhau</p>
$$a[n] \\in \\{-(m-1)\\alpha,\\; -(m-3)\\alpha,\\; \\dots,\\; +(m-3)\\alpha,\\; +(m-1)\\alpha\\}. \\tag{10.36}$$
<p><i>Hình 10.34: Hệ thống phía phát sử dụng điều chế $m$-PAM.</i></p>
<p>Tiếp theo, dãy biên độ $a[n]$ được đưa vào khối tạo dạng xung $p(t)$. Quá trình này sử dụng một hàm xung cơ sở $p(t)$ (ví dụ xung vuông, raised cosine, v.v.) để biến đổi các giá trị rời rạc thành tín hiệu tương tự liên tục theo thời gian. Kết quả của khối này là tín hiệu phát hay dạng sóng truyền theo thời gian $s(t) = \\sum_{-\\infty}^{\\infty} a[n] p(t - nT)$, trong đó $T$ là chu kỳ ký hiệu. Như vậy, toàn bộ hệ thống bên phát $m$-PAM bao gồm ba bước chính: gán nhãn nhị phân nhằm ánh xạ dữ liệu sang các mức biên độ (mã hóa), tạo dạng xung nhằm kiểm soát phổ tín hiệu và giảm nhiễu liên ký hiệu, và cuối cùng phát ra tín hiệu liên tục $s(t)$ ra kênh truyền.</p>
<p>Ở phía thu, khi nhận được tín hiệu có nhiễu, hệ thống sẽ thực hiện giải điều chế như minh họa Hình 10.35 từ tín hiệu nhận $r(t)$ đến chuỗi bit được khôi phục $v_R[n]$. Tín hiệu thu được từ kênh $r(t)$ trước hết được đưa vào bộ lọc phối hợp với đáp ứng xung $q(t)$, nhằm cực đại hóa tỉ số tín hiệu trên nhiễu tại thời điểm lấy mẫu. Kết quả đầu ra của bộ lọc phối hợp là $y(t)$, sau đó tín hiệu này đi qua bộ lấy mẫu với khoảng lấy mẫu $T$ và thời điểm bắt đầu lấy mẫu $t_0 + nT$ được xác định bởi khối đồng bộ ký hiệu (symbol synchronization). Chuỗi các giá trị mẫu thu được sẽ được nhân với hàm xung $p_1(t)$ hoặc xử lý tương đương để thu được các giá trị ước lượng phù hợp với tiêu chí ML. Bộ quyết định ML sẽ so sánh các giá trị mẫu với các mức biên độ của sơ đồ $m$-PAM, từ đó đưa ra các ký hiệu rời rạc $s_R[n]$ tương ứng. Cuối cùng, các ký hiệu $s_R[n]$ được đưa vào khối ánh xạ ngược $e^{-1}(\\cdot)$, khôi phục lại chuỗi bit dữ liệu $v_R[n]$ ban đầu. Nhờ bộ lọc phối hợp và đồng bộ ký hiệu, hệ thống có khả năng giảm thiểu sai số và đảm bảo việc khôi phục dữ liệu chính xác trong điều kiện nhiễu và méo tín hiệu từ kênh truyền.</p>
<p><i>Hình 10.35: Hệ thống phía thu sử dụng giải điều chế $m$-PAM (đồng bộ ký tự, tiêu chuẩn ML).</i></p>
<h4>Biểu đồ mắt của 4-PAM và 8-PAM</h4>
<p>Tại phía thu, chúng ta có thể quan sát biểu đồ mắt với những ảnh hưởng của hệ thống và kênh truyền như Hình 10.36 với tín hiệu 4-PAM và Hình 10.37 với tín hiệu 8-PAM sử dụng bộ lọc RRC có hệ số cuốn $\\alpha = 0.5$.</p>
<p><i>Hình 10.36: Biểu đồ mắt cho hệ thống sử dụng điều chế 4-PAM ($p(t) = \\text{RRC}$ với $\\alpha = 0.5$).</i></p>
<p><i>Hình 10.37: Biểu đồ mắt cho hệ thống sử dụng điều chế 8-PAM ($p(t) = \\text{RRC}$ với $\\alpha = 0.5$).</i></p>
<p>Dựa vào hai đồ thị mắt này, chúng ta có thể phân tích và đánh giá chất lượng tín hiệu số, được tạo ra bằng cách chồng nhiều chu kỳ tín hiệu lên nhau trong miền thời gian. Mỗi “mắt” trên đồ thị đại diện cho khoảng thời gian tối ưu để lấy mẫu tín hiệu, và độ mở của mắt phản ánh khả năng phân biệt giữa các mức tín hiệu. Một đồ thị mắt lý tưởng sẽ có các mắt mở rộng và rõ ràng, thể hiện ít nhiễu và méo dạng, đồng thời sai lệch thời điểm lấy mẫu (timing jitter) nhỏ. Ở điều chế 4-PAM, tín hiệu chỉ gồm bốn mức biên độ rời rạc. Khoảng cách Euclidean giữa các mức biên độ tương đối lớn nên “mắt” trên biểu đồ mở rộng và dễ quan sát hơn. Điều này cho phép bộ thu phân biệt tín hiệu một cách chính xác hơn ngay cả khi có nhiễu, dẫn đến xác suất lỗi bit thấp hơn trong cùng điều kiện tỉ số tín hiệu trên nhiễu (SNR). Độ mở lớn của mắt cũng đồng nghĩa với việc hệ thống có khả năng chịu méo dạng xung và sai lệch thời điểm lấy mẫu tốt hơn. Ngược lại, ở điều chế 8-PAM, tín hiệu gồm tám mức biên độ. Do số mức tăng gấp đôi so với 4-PAM, nên khoảng cách giữa các mức biên độ giảm đáng kể, làm cho “mắt” trở nên hẹp hơn và các đường tín hiệu trở nên dày đặc. Khi đó, tín hiệu trở nên nhạy cảm hơn với nhiễu và méo dạng, khiến tỉ lệ lỗi bit tăng nếu SNR không đủ cao. Tuy nhiên, lợi thế lớn của 8-PAM là khả năng truyền tải nhiều thông tin hơn trên mỗi ký hiệu (3 bit/ký hiệu so với 2 bit/ký hiệu ở 4-PAM), giúp tăng hiệu suất băng thông của hệ thống. Chính vì vậy, 8-PAM thường được sử dụng trong các hệ thống truyền thông có SNR cao, nơi mà độ mở mắt hẹp vẫn đảm bảo khả năng giải mã chính xác. Tóm lại, có sự đánh đổi rõ rệt giữa độ tin cậy và hiệu suất băng thông khi lựa chọn số mức PAM. Hệ điều chế 4-PAM cho độ mở mắt lớn, khả năng chống nhiễu cao, phù hợp với kênh truyền có SNR thấp đến trung bình. Trong khi đó, 8-PAM tối ưu hóa thông lượng dữ liệu, nhưng yêu cầu kênh truyền sạch và SNR cao để hạn chế sai số do khoảng cách biên độ nhỏ giữa các mức tín hiệu. Quan sát trên đồ thị mắt cho thấy 8-PAM có nhiều “mắt” nhỏ hơn và sát nhau, trong khi 4-PAM có cấu trúc mắt ít và rõ ràng hơn, minh chứng trực quan cho sự khác biệt này.</p>
<h4>Xác suất lỗi bit của m-PAM</h4>
<p>Xác suất lỗi bit của hệ thống $m$-PAM có thể đạt được bằng cách áp dụng phép tính gần đúng tiệm cận như sau</p>
$$\\Pr_b(e) \\approx \\frac{m - 1}{mk} \\operatorname{erfc}\\left(\\sqrt{\\frac{3k}{m^2 - 1} \\frac{E_b}{N_0}}\\right). \\tag{10.37}$$
<p>Đây là một hàm của số mức điều chế $m$, chỉ số điều chế $k$, và tỉ số năng lượng bit trên nhiễu $E_b / N_0$. Ví dụ, sử dụng công thức (10.37), chúng ta có thể tính xác suất lỗi xấp xỉ cho 2-PAM và 4-PAM như sau</p>
$$\\Pr_{b,\\,2\\text{-PAM}}(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Pr_{b,\\,4\\text{-PAM}}(e) \\approx \\frac{3}{8}\\operatorname{erfc}\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right). \\tag{10.38}$$
<p>Dựa vào kết quả này chúng ta quan sát thấy điều chế 2-PAM có xác suất lỗi tốt hơn 4-PAM với độ lợi tỉ lệ với $10\\log(5/2) \\approx 4$ [dB]. Hình 10.38 so sánh xác suất lỗi bit của hệ thống sử dụng $m$-PAM với $m \\in \\{2, 4, 8, 16, 32, 64, 128, 256\\}$ như là một hàm của tỉ lệ $E_b / N_0$. Chúng ta nhận thấy rằng, khi số mức điều chế $M$ tăng, các đường cong BER dịch sang phải, nghĩa là để đạt cùng một mức BER, hệ thống cần giá trị $E_b / N_0$ cao hơn. Nguyên nhân là khi $M$ tăng, khoảng cách Euclid giữa các mức biên độ giảm, làm cho tín hiệu nhạy hơn với nhiễu và dễ bị phân loại sai. Ví dụ, với BER khoảng $10^{-6}$, 2-PAM chỉ cần $E_b / N_0$ khoảng 11 [dB], trong khi 256-PAM cần trên 45 [dB]. Điều này phản ánh sự đánh đổi giữa hiệu suất băng thông và khả năng chống nhiễu: bậc điều chế cao ($m$ lớn) truyền được nhiều bit/ký hiệu hơn, nhưng đòi hỏi kênh truyền sạch với SNR cao để đảm bảo chất lượng. Ngược lại, các hệ điều chế bậc thấp như 2-PAM, 4-PAM có BER tốt hơn ở SNR thấp, nhưng tốc độ dữ liệu thấp hơn.</p>
<p><i>Hình 10.38: Tỉ lệ lỗi bit của điều chế $m$-PAM.</i></p>`,
      svg: null
    },
    {
      heading: "10.6 Cân bằng giữa hiệu quả sử dụng phổ và xác suất lỗi",
      bodyHtml: `<p>Xem xét một kênh băng tần cơ sở với băng thông $B$ [Hz] sử dụng điều chế $m$-PAM. Bằng cách tăng số lượng tín hiệu (số mức điều chế) $m = 2^k$, chúng ta có thể tăng hiệu quả sử dụng phổ, ví dụ với bộ lọc thông thấp lý tưởng $\\eta_{id} = R_b / B = 2k$ [bps/Hz]. Do đó, hệ thống có thể truyền tốc độ dữ liệu cao hơn. Tuy nhiên, khi tăng số mức điều chế $m$, xác suất lỗi của hệ thống cũng tăng (độ tin cậy của hệ thống giảm). Với cùng một giá trị xác suất lỗi, tỷ lệ tín hiệu trên nhiễu $E_b / N_0$ cần thiết để đạt được giá trị đó sẽ tăng theo $m$.</p>
<details class="th-ex" open>
<summary>Ví dụ 10.6 — So sánh 2-PAM và 256-PAM trên kênh băng thông B = 4 kHz</summary>
<div class="th-ex-body">
<p>Giả sử hệ thống có băng thông $B = 4$ [kHz] sử dụng bộ lọc thông thấp lý tưởng. Với điều chế 2-PAM, chúng ta có tốc độ truyền dữ liệu</p>
$$R_b = \\eta_{id} B = 2 \\times 4 = 8 \\;\\text{[kbps]}, \\tag{10.39}$$
<p>trong đó $\\eta_{id} = 2$ là hiệu quả sử dụng phổ của 2-PAM. Với điều chế 256-PAM ($m = 256$, $k = \\log_2 m = 8$), chúng ta có tốc độ truyền dữ liệu</p>
$$R_b = \\eta_{id} B = 2 \\times 8 \\times 4 = 64 \\;\\text{[kbps]}. \\tag{10.40}$$
<p>Như vậy tốc độ truyền dữ liệu của điều chế 256-PAM gấp 8 lần điều chế 2-PAM. Tuy nhiên, khi chúng ta cố định xác suất lỗi bit (ví dụ BER mục tiêu là $10^{-10}$), điều chế 256-PAM yêu cầu tỷ lệ $E_b / N_0$ lớn hơn của 2-PAM khoảng 34 [dB].</p>
</div>
</details>
<p>Trong thiết kế hệ thống, việc lựa chọn số mức điều chế $m$ phải cân nhắc giữa tốc độ dữ liệu (hoặc hiệu suất băng thông) và độ tin cậy truyền dẫn. Trong môi trường kênh truyền có SNR cao và ổn định, việc sử dụng $m$ lớn giúp tối ưu hóa thông lượng dữ liệu. Ngược lại, với kênh truyền nhiễu mạnh hoặc SNR thấp, các mức điều chế thấp sẽ phù hợp hơn để đảm bảo BER ở mức chấp nhận được. Nói cách khác, $m$-PAM thể hiện một sự đánh đổi cơ bản: tăng hiệu quả phổ đồng nghĩa với giảm khả năng chống nhiễu, và ngược lại.</p>`,
      svg: null
    },
    {
      heading: "10.7 Điều chế tuyến tính",
      bodyHtml: `<p>Chúng ta đã xem xét $m$-PAM là một phương pháp điều chế băng tần cơ sở được đặc trưng bởi bộ lọc thông thấp bên phát $p(t)$. Bây giờ, giả sử thay đổi bộ lọc bên phát từ $p(t)$ thành $p(t)\\cos(2\\pi f_0 t)$, nghĩa là thêm một bộ dao động điều hòa với tần số $f_0$. Tuy dạng sóng truyền thay đổi, xác suất lỗi bit (BER) về nguyên tắc sẽ không thay đổi nếu các điều kiện sau được đảm bảo:</p>
<ul>
<li>Bộ thu biết dạng tín hiệu và thực hiện giải điều chế/phục hồi pha tần số sóng mang. Việc nhân thêm $\\cos(2\\pi f_0 t)$ ở bộ phát tương đương với dịch phổ tín hiệu từ băng tần cơ sở (baseband) lên một băng thông dải với tần số $f_0$ (passband modulation).</li>
<li>Nếu ở bộ thu thực hiện nhân lại với $\\cos(2\\pi f_0 t)$ (hoặc hàm $\\sin$ cho kênh vuông pha nếu cần) và lọc thông thấp để đưa tín hiệu về băng tần cơ sở, thì dạng sóng sau khi khôi phục giống tín hiệu phát ban đầu, dẫn đến đặc tính xác suất lỗi bit (BER) giữ nguyên.</li>
</ul>
<p>Lưu ý rằng thay $p(t)$ bằng $p(t)\\cos(2\\pi f_0 t)$ chỉ thay đổi vị trí phổ của tín hiệu trong miền tần số, không làm thay đổi biên độ tương đối hay cấu trúc chòm sao của tín hiệu trong miền thời gian sau khi được giải điều chế về băng tần cơ sở. BER trong kênh AWGN chỉ phụ thuộc vào SNR ở đầu ra bộ lọc phối hợp, và quá trình dịch phổ này (nếu giải điều chế đúng) không làm thay đổi SNR. Một số ngoại lệ giá trị BER có thể thay đổi, ví dụ nếu bộ thu không thực hiện giải điều chế chính xác hoặc kênh có nhiễu/đáp ứng phụ thuộc tần số (fading chọn lọc tần số), việc dịch phổ có thể làm tín hiệu rơi vào vùng bị suy hao hoặc nhiễu mạnh hơn, từ đó BER thay đổi. Trong hệ thống thực tế, việc điều chế lên $f_0$ yêu cầu đồng bộ tần số và pha; sai lệch trong đồng bộ có thể làm tăng BER.</p>
<p>Khi sử dụng bộ định dạng xung bên phát $p'(t) = p(t)\\cos(2\\pi f_0 t)$, chúng ta có dạng sóng truyền $s'(t) = \\sum_n a[n] p'(t - nT)$. Do đó, hàm mật độ phổ công suất của tín hiệu được định nghĩa như sau</p>
$$G'(f) = \\frac{1}{4}\\bigl(G(f - f_0) + G(f + f_0)\\bigr), \\tag{10.41}$$
<p>nghĩa là mật độ phổ công suất của tín hiệu dịch xung quanh tần số $f_0$. Nói cách khác, điều chế tuyến tính dịch phổ xung quanh tần số $f_0$ (tần số sóng mang).</p>
<p>Các định dạng điều chế thu được bằng cách áp dụng điều chế tuyến tính cho điều chế $m$-PAM được gọi là <b>$m$-ASK</b> (amplitude shift keying - khóa dịch biên độ). Điều chế thực sự quan trọng là 2-ASK, luôn được gọi là 2-PSK (phase shift keying - khóa dịch pha). Tuy nhiên, về mặt lý thuyết, chúng ta sẽ tìm hiểu các tính chất cơ bản của $m$-ASK bao gồm: không gian tín hiệu một chiều giống hệt $m$-PAM; vec-tơ cơ sở trực chuẩn $b_1(t) = p'(t) = p(t)\\cos(2\\pi f_0 t)$; mật độ phổ công suất của tín hiệu tập trung xung quanh tần số $f_0$, nên $m$-ASK là điều chế thông dải. Cụ thể $G_s(f)$ được định nghĩa như sau</p>
$$G_s(f) = x\\bigl(|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr), \\tag{10.42}$$
<p>với $x \\in \\mathbb{R}$ và được xác định cụ thể dựa vào bộ định dạng xung $p(t)$. Với bộ lọc thông thấp lý tưởng, hàm mật độ phổ công suất được minh họa như Hình 10.39.</p>
<p><i>Hình 10.39: Mật độ phổ công suất của tín hiệu điều chế tuyến tính sử dụng bộ lọc thông thấp lý tưởng (hai dải phổ bề rộng $R$ tập trung tại $-f_0$ và $+f_0$).</i></p>
<p>Với bộ lọc thông thấp lý tưởng, băng thông sử dụng cho điều chế $m$-ASK được định nghĩa</p>
$$B_{id} = R = \\frac{R_b}{k}, \\tag{10.43}$$
<p>với chỉ số điều chế $k = \\log_2 m$. Hiệu quả sử dụng phổ được định nghĩa</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = k \\;\\text{[bps/Hz]}. \\tag{10.44}$$
<p>Điều chế $m$-PAM và $m$-ASK đều thuộc nhóm điều chế biên độ đa mức, nhưng khác nhau về miền tần số và đặc tính truyền dẫn. Ở điều chế $m$-PAM, tín hiệu được điều chế trực tiếp trong miền tần số cơ bản với các mức biên độ phân bố đối xứng quanh giá trị trung bình bằng 0, do đó tận dụng được toàn bộ công suất phát và khoảng cách Euclid giữa các mức lớn hơn với cùng mức năng lượng bit $E_b$. Ngược lại, $m$-ASK thực hiện điều chế biên độ của sóng mang ở tần số $f_c$, trong đó các mức biên độ thường chỉ nhận giá trị dương (unipolar) nên khoảng cách giữa các mức nhỏ hơn, làm tăng độ nhạy với nhiễu. Về phổ tín hiệu, $m$-PAM tập trung năng lượng ở dải tần thấp quanh 0 [Hz], trong khi $m$-ASK có phổ tập trung quanh tần số sóng mang, đòi hỏi bộ thu phải có khối giải điều chế đồng bộ để đưa tín hiệu về băng tần cơ bản. Trong thực tế, $m$-ASK ít được sử dụng vì nhược điểm nổi bật là kém chống chịu nhiễu biên độ và suy hao kênh truyền (fading), đặc biệt trong môi trường truyền vô tuyến, nơi biên độ tín hiệu dao động mạnh gây tăng xác suất lỗi bit (BER). Bên cạnh đó, hiệu quả sử dụng phổ của $m$-ASK thấp hơn so với $m$-PAM và càng thua kém hơn so với các sơ đồ điều chế hiện đại như $m$-QAM (quadrature amplitude modulation), vốn khai thác đồng thời cả biên độ và pha để nâng cao hiệu quả sử dụng phổ mà vẫn duy trì BER thấp ở cùng mức SNR. Chính vì vậy, $m$-ASK hầu như chỉ xuất hiện trong các hệ thống truyền dẫn đơn giản hoặc yêu cầu đặc thù, còn trong các ứng dụng băng thông cao, nó đã được thay thế bởi các phương pháp điều chế hiệu quả hơn.</p>`,
      svg: null
    },
    {
      heading: "10.8 Tổng kết chương",
      bodyHtml: `<p>Chương này đã trình bày chi tiết về điều chế biên độ xung (PAM) – một kỹ thuật điều chế tuyến tính đơn giản nhưng đóng vai trò nền tảng trong truyền thông số. Các nội dung chính bao gồm:</p>
<ul>
<li>Khái niệm và cấu trúc tín hiệu PAM, với tín hiệu được tạo thành từ các xung rời rạc có biên độ thay đổi theo chuỗi số liệu đầu vào.</li>
<li>Biểu diễn tín hiệu PAM trong không gian tín hiệu, sử dụng cơ sở trực chuẩn và hình học Euclid để tính khoảng cách tối thiểu giữa các điểm chòm sao.</li>
<li>Xác suất lỗi bit (BER) và các yếu tố ảnh hưởng đến BER như khoảng cách tối thiểu giữa các điểm và tỷ lệ $E_b / N_0$.</li>
<li>Khái niệm phổ tín hiệu và hiệu quả sử dụng phổ $\\eta$, giúp đánh giá khả năng truyền dữ liệu trên mỗi đơn vị băng thông.</li>
<li>Các bộ lọc phát và thu như bộ lọc thông thấp lý tưởng và bộ lọc raised cosine nhằm loại bỏ nhiễu liên ký hiệu (ISI) và tối ưu hóa dạng sóng.</li>
<li>Mối quan hệ đánh đổi giữa hiệu quả phổ và xác suất lỗi khi tăng số mức điều chế $m$.</li>
<li>Điều chế tuyến tính ($m$-ASK) như một bước mở rộng của PAM trong miền thông dải, và so sánh đặc tính giữa PAM và ASK trong thực tiễn.</li>
</ul>
<p>Hiểu rõ PAM không chỉ giúp người học nắm vững các nguyên lý cơ bản mà còn tạo nền tảng để tiếp cận các kỹ thuật điều chế phức tạp hơn trong các hệ thống truyền thông hiện đại.</p>`,
      svg: null
    },
    {
      heading: "10.9 Bài tập",
      bodyHtml: `<div class="th-note">
<p><b>Bài tập 10.1.</b> Cho một kênh băng tần cơ sở với băng thông $B = 4000$ [Hz], hãy tính tốc độ truyền bit lớn nhất $R_b$ chúng ta có thể truyền qua kênh này với không gian 2-PAM trong hai trường hợp:</p>
<ol>
<li>Bộ lọc thông thấp lý tưởng.</li>
<li>Bộ lọc RRC filter với $\\alpha = 0.25$.</li>
</ol>
</div>
<div class="th-note">
<p><b>Bài tập 10.2.</b> Cho một kênh băng tần cơ sở với băng thông $B = 4000$ [Hz], hãy tính tốc độ truyền bit lớn nhất $R_b$ chúng ta có thể truyền qua kênh này với không gian 256-PAM trong hai trường hợp:</p>
<ol>
<li>Bộ lọc thông thấp.</li>
<li>Bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$.</li>
</ol>
</div>
<div class="th-note">
<p><b>Bài tập 10.3.</b> Vẽ sơ đồ chòm sao tín hiệu (signal constellation) của hệ thống 4-PAM và 8-PAM. Tính khoảng cách Euclid tối thiểu giữa hai điểm tín hiệu gần nhau nhất khi năng lượng trung bình của một bit $E_b = 1$.</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.4.</b> Xét hệ thống sử dụng điều chế 2-PAM trên kênh AWGN với $E_b / N_0 = 8$ [dB]. Tính xác suất lỗi bit lý thuyết và giải thích ý nghĩa kết quả.</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.5.</b> Cho không gian tín hiệu PAM một chiều với cơ sở trực chuẩn $b_1(t) = \\sqrt{\\frac{1}{T}} P_T(t)$. Tính năng lượng của từng tín hiệu trong hệ thống 2-PAM và 4-PAM. Hệ số điều chế $k = \\log_2 m$.</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.6.</b> Cho bộ định dạng xung sử dụng bộ lọc thông thấp lý tưởng $p(t) = \\frac{1}{\\sqrt{T}} \\operatorname{sinc}\\left(\\frac{t}{T}\\right)$. Vẽ và mô tả phổ công suất $G(f)$ của tín hiệu 2-PAM và 4-PAM. Xác định băng thông và hiệu quả sử dụng phổ $\\eta$.</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.7.</b> Một hệ thống truyền sử dụng 8-PAM và bộ lọc RRC với $\\alpha = 0.3$. Tính băng thông chiếm dụng và hiệu quả sử dụng phổ của hệ thống nếu tốc độ bit $R_b = 48$ [kbps].</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.8.</b> Xét hệ thống điều chế tuyến tính sử dụng tín hiệu $p(t)\\cos(2\\pi f_0 t)$ với $p(t)$ là bộ lọc thông thấp lý tưởng. Hãy xác định phổ công suất tín hiệu truyền đi. Giải thích tại sao BER không đổi nếu thực hiện giải điều chế đúng tại phía thu.</p>
</div>
<div class="th-note">
<p><b>Bài tập 10.9.</b> So sánh hiệu quả sử dụng phổ $\\eta$ và độ nhạy với nhiễu của hai hệ thống sử dụng cùng tốc độ bit:</p>
<ul>
<li>Hệ thống A: 2-PAM sử dụng bộ lọc thông thấp lý tưởng.</li>
<li>Hệ thống B: 8-PAM sử dụng bộ lọc RRC với $\\alpha = 0.5$.</li>
</ul>
<p>Thảo luận ưu nhược điểm của mỗi hệ thống trong thực tế.</p>
</div>`,
      svg: null
    }
  ],
  examTraps: []
});
