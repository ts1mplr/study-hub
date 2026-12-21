window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 2,
  title: "Tín hiệu",
  slide: "Lec02",
  pages: "tr. 19–32",
  summary: "Chương này giới thiệu khái niệm tín hiệu - yếu tố trung tâm trong các hệ thống truyền thông và xử lý tín hiệu. Sinh viên sẽ được làm quen với các cách phân loại tín hiệu, các đặc trưng quan trọng như tuần hoàn, năng lượng, công suất và tính ngẫu nhiên. Ngoài ra, chương còn trình bày các phép biến đổi cơ bản như dịch, co giãn và đảo ngược theo thời gian. Những nội dung này là tiền đề quan trọng cho việc phân tích tín hiệu trong miền thời gian và miền tần số ở các chương sau.",
  sections: [
    {
      heading: "2.1 Tổng quan về tín hiệu",
      bodyHtml: `
<p>Tín hiệu là một tập hợp thông tin hoặc dữ liệu mang theo một thông điệp nào đó. Ví dụ về tín hiệu có thể kể đến như tín hiệu truyền hình, tín hiệu điện thoại, doanh số hàng tháng của một tập đoàn, hay giá cuối ngày của thị trường chứng khoán. Trong môn học này, chúng ta sẽ tập trung vào các tín hiệu là hàm của thời gian, tức là các tín hiệu có giá trị thay đổi theo thời gian.</p>
<p>Một số câu hỏi quan trọng cần được đặt ra khi nghiên cứu về tín hiệu bao gồm: Làm thế nào để đo lường một tín hiệu? Làm thế nào để phân biệt hai tín hiệu khác nhau? Việc trả lời những câu hỏi này sẽ giúp chúng ta hiểu rõ hơn về bản chất của tín hiệu và cách chúng được sử dụng trong truyền thông và xử lý thông tin.</p>
      `,
      svg: null
    },
    {
      heading: "2.2 Phân loại tín hiệu",
      bodyHtml: `
<p>Việc phân loại tín hiệu đóng vai trò quan trọng trong lĩnh vực xử lý và truyền thông tín hiệu, giúp đảm bảo hệ thống hoạt động hiệu quả và chính xác. Trước hết, phân loại tín hiệu cho phép lựa chọn phương pháp xử lý phù hợp. Ví dụ, tín hiệu liên tục cần kỹ thuật xử lý tương tự, trong khi tín hiệu rời rạc hoặc số sẽ sử dụng xử lý số. Thứ hai, phân loại giúp thiết kế hệ thống phù hợp với đặc điểm của từng loại tín hiệu, từ đó tối ưu hóa các thành phần như bộ lọc, bộ mã hóa hay giao thức truyền. Ngoài ra, việc xác định tín hiệu là xác định hay ngẫu nhiên cũng ảnh hưởng đến cách mô hình hóa và dự đoán tín hiệu, bởi tín hiệu xác định có thể mô tả bằng công thức toán học cụ thể, còn tín hiệu ngẫu nhiên yêu cầu sử dụng các công cụ xác suất và thống kê. Phân loại tín hiệu còn hỗ trợ việc lựa chọn giải pháp lưu trữ và truyền dẫn tối ưu, khi tín hiệu số dễ dàng được nén và mã hóa hơn so với tín hiệu tương tự. Cuối cùng, việc hiểu rõ bản chất và phân loại tín hiệu giúp định hướng đúng đắn trong từng ứng dụng thực tế, như dùng tín hiệu công suất trong phát thanh truyền hình hay tín hiệu năng lượng trong truyền dữ liệu ngắt quãng. Nhờ đó, việc phân loại tín hiệu trở thành một bước nền tảng không thể thiếu trong thiết kế và triển khai các hệ thống truyền thông hiện đại. Dựa trên tính chất, có 5 cách phân loại tín hiệu bao gồm:</p>
<ul>
  <li>Tín hiệu liên tục - Tín hiệu rời rạc (theo thời gian)</li>
  <li>Tín hiệu tương tự - Tín hiệu số</li>
  <li>Tín hiệu tuần hoàn - Tín hiệu không tuần hoàn</li>
  <li>Tín hiệu công suất - Tín hiệu năng lượng</li>
  <li>Tín hiệu ngẫu nhiên (xác suất) - Tín hiệu xác định.</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "2.3 Tín hiệu liên tục và tín hiệu rời rạc (theo thời gian)",
      bodyHtml: `
<p>Tín hiệu liên tục (continuous-time signal) là loại tín hiệu có giá trị xác định tại mọi thời điểm trong một khoảng thời gian liên tục. Điều này có nghĩa là thời gian của tín hiệu không bị rời rạc hóa, và tín hiệu có thể được mô tả bằng một hàm toán học liên tục theo thời gian, ví dụ $s(t), t \\in \\mathbb{R}^+$. Tín hiệu liên tục thường xuất hiện trong tự nhiên và trong các hệ thống vật lý, chẳng hạn như âm thanh, ánh sáng, nhiệt độ, hay điện áp tương tự. Đặc điểm của tín hiệu liên tục là nó có thời gian liên tục, tức có thể nhận giá trị tại vô số thời điểm. Trong nhiều ứng dụng thực tế, tín hiệu liên tục thường có cả biên độ liên tục. Lưu ý, tín hiệu liên tục là một khái niệm nền tảng trong lý thuyết tín hiệu và đóng vai trò quan trọng trong nhiều ứng dụng kỹ thuật và thực tiễn, đặc biệt là trong các hệ thống cảm biến, điều khiển tự động và truyền thông tương tự.</p>
<p>Tín hiệu rời rạc là loại tín hiệu chỉ được xác định tại những thời điểm rời rạc, thường là các thời điểm cách đều nhau theo đơn vị thời gian. Không giống như tín hiệu liên tục biến thiên theo thời gian một cách mượt mà, tín hiệu rời rạc chỉ tồn tại tại các điểm có giá trị nguyên, ký hiệu là $s[n] = \\sin(0.2\\pi n)$, trong đó $n$ là một số nguyên biểu thị thời gian rời rạc. Các tín hiệu rời rạc thường được tạo ra thông qua quá trình lấy mẫu từ tín hiệu liên tục, tức là đo giá trị của tín hiệu tại những khoảng thời gian xác định. Nhờ đặc tính rời rạc, loại tín hiệu này rất phù hợp để xử lý bằng máy tính, đặc biệt trong các hệ thống xử lý tín hiệu số. Tín hiệu rời rạc có thể được phân loại thành tín hiệu tuần hoàn và không tuần hoàn, hữu hạn và vô hạn, hoặc theo các tiêu chí vật lý như năng lượng và công suất. Chúng đóng vai trò quan trọng trong nhiều lĩnh vực ứng dụng như xử lý âm thanh, xử lý ảnh, truyền thông số, điều khiển tự động, và phân tích tín hiệu sinh học trong y học. Xử lý tín hiệu dưới dạng rời rạc giúp hệ thống hiện đại hoạt động hiệu quả, chính xác và linh hoạt hơn. Hình 2.1 minh họa về tín hiệu liên tục và rời rạc về mặt thời gian.</p>
<div class="th-note">[Hình 2.1: Tín hiệu liên tục và tín hiệu rời rạc]</div>
<p>Về mặt toán học, quá trình lấy mẫu là quá trình nhân tín hiệu liên tục $s(t)$ với một chuỗi xung Dirac có chu kỳ lấy mẫu $T$ (khoảng thời gian giữa hai mẫu liên tiếp) được định nghĩa như sau</p>
$$\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} \\delta(t - nT), \\tag{2.1}$$
<p>trong xung Dirac cơ bản $\\delta(t)$ được định nghĩa dưới dạng chính tắc</p>
$$\\delta(t) = \\begin{cases} 1, & \\text{nếu } t = 0, \\\\ 0, & \\text{nếu } t \\neq 0. \\end{cases} \\tag{2.2}$$
<p>Kết quả thu được là tín hiệu lấy mẫu</p>
$$s_{\\text{samp}}(t) = s(t)\\delta_T(t) = \\sum_{n=-\\infty}^{\\infty} s(nT)\\delta(t - nT). \\tag{2.3}$$
<p>Tín hiệu này chứa các giá trị của tín hiệu ban đầu tại các thời điểm rời rạc $t = nT$. Nếu ta chỉ quan tâm đến dãy các giá trị lấy mẫu $s[n] = s(nT)$, ta thu được tín hiệu rời rạc theo thời gian. Trong một số trường hợp, có thể “hoàn tác” thao tác lấy mẫu. Tức là có thể khôi phục lại tín hiệu thời gian liên tục $s(t)$ từ tín hiệu thời gian rời rạc $s[nT], \\forall n$.</p>
<div class="th-thm">
  <b>Định lý 2.1 (Định lý lấy mẫu Nyquist-Shannon).</b> Nếu tần số cao nhất trong phổ tín hiệu là $f_{\\max}$, tín hiệu có thể được tái tạo lại từ các mẫu của nó được lấy với tốc độ không nhỏ hơn $2f_{\\max}$ mẫu mỗi giây. Định nghĩa $f_s$ là tần số lấy mẫu của tín hiệu, ta có điều kiện ràng buộc
  $$f_s \\geq 2f_{\\max}. \\tag{2.4}$$
</div>
<p>Nếu điều kiện này không được thỏa mãn, hiện tượng nhiễu lấy mẫu (aliasing) sẽ xảy ra, khiến tín hiệu gốc không thể phục hồi chính xác từ tín hiệu rời rạc. Quá trình lấy mẫu là bước trung gian cần thiết trong việc chuyển đổi tín hiệu từ miền tương tự (analog) sang miền số (digital), tiền đề cho các kỹ thuật xử lý tín hiệu số. Hình 2.2 mô tả quá trình lấy mẫu tín hiệu liên tục: tín hiệu $s(t)$ được lấy mẫu theo chu kỳ $T$ để tạo ra tín hiệu rời rạc $s_i = s(iT)$.</p>
<div class="th-note">[Hình 2.2: Ví dụ về lấy mẫu Nyquist-Shannon]</div>
      `,
      svg: null
    },
    {
      heading: "2.4 Tín hiệu tương tự và tín hiệu số",
      bodyHtml: `
<p>Tín hiệu tương tự (analog signal) là một loại tín hiệu có đặc trưng biến thiên liên tục theo thời gian và có thể nhận mọi giá trị trong một khoảng biên độ xác định. Tín hiệu tương tự được xác định tại mọi thời điểm $t$ trong miền thời gian và có biên độ liên tục, phản ánh chính xác các hiện tượng vật lý trong thế giới thực như âm thanh, nhiệt độ, áp suất hoặc điện áp. Về mặt toán học, tín hiệu tương tự thường được biểu diễn dưới dạng một hàm thời gian $s(t)$, ví dụ như tín hiệu điều hòa</p>
$$s(t) = A \\cos(\\omega t + \\phi), \\tag{2.5}$$
<p>trong đó $A$ là biên độ, $\\omega = 2\\pi f$ là tần số góc được định nghĩa với $f$ là tần số của tín hiệu, và $\\phi$ là pha ban đầu. Tín hiệu tương tự đóng vai trò quan trọng trong các hệ thống đo lường, truyền thông và điều khiển vì nó mô tả chính xác các đại lượng liên tục trong tự nhiên.</p>
<p>Tín hiệu số (digital signal) là tín hiệu có giá trị xác định tại các thời điểm rời rạc và biên độ của nó chỉ nhận một tập hợp hữu hạn các giá trị, thường được biểu diễn bằng chuỗi nhị phân trong các hệ thống xử lý số. Không giống như tín hiệu tương tự có miền thời gian và biên độ liên tục, tín hiệu số là kết quả của quá trình rời rạc hóa tín hiệu tương tự thông qua ba bước chính: lấy mẫu (sampling) theo định lý Nyquist-Shannon; lượng tử hóa (quantization) để ánh xạ giá trị biên độ liên tục sang giá trị rời rạc và mã hóa (encoding) biến giá trị lượng tử thành chuỗi bit <code>0</code> và <code>1</code>. Tín hiệu số thích hợp cho việc lưu trữ, xử lý và truyền dẫn trong các hệ thống kỹ thuật số như máy tính, vi điều khiển, và thiết bị số vì tính chống nhiễu cao, khả năng mã hóa linh hoạt, cũng như khả năng tích hợp với các thuật toán xử lý tín hiệu hiện đại. Một tín hiệu số có thể được biểu diễn dưới dạng chuỗi $x[n]$, trong đó $n$ là chỉ số rời rạc thời gian và mỗi $x[n]$ là một giá trị biên độ rời rạc, thường được mã hóa dưới dạng các bit nhị phân. Hình 2.3 minh họa về tín hiệu liên tục và rời rạc về mặt thời gian.</p>
<div class="th-note">[Hình 2.3: Tín hiệu tương tự và tín hiệu số] — <b>Lưu ý kỹ thuật:</b> Câu dẫn nguyên văn giáo trình ghi nhầm “tín hiệu liên tục và rời rạc về mặt thời gian” (lặp lại mô tả của Hình 2.1); nội dung thực tế của Hình 2.3 là tín hiệu tương tự và tín hiệu số.</div>
<p>Người ta có thể thu được tín hiệu số thời gian rời rạc bằng cách lấy mẫu và lượng tử hóa một tín hiệu tương tự thời gian liên tục. Cụ thể như sau:</p>
<ul>
  <li>Để xử lý tín hiệu trong các hệ thống số, người ta cần chuyển đổi tín hiệu tương tự thành tín hiệu kỹ thuật số. Quá trình này bao gồm nhiều bước, trong đó bộ lượng tử hóa (quantizer) đóng vai trò then chốt trong việc biến đổi các giá trị biên độ liên tục thành giá trị rời rạc. Sau khi tín hiệu tương tự được lấy mẫu theo thời gian, mỗi mẫu có giá trị biên độ thực (liên tục) sẽ được đưa vào khối lượng tử hóa để ánh xạ về một giá trị gần nhất trong một tập hợp hữu hạn các mức định trước.</li>
  <li>Biên độ của tín hiệu tương tự sẽ được chia thành $L$ khoảng rời rạc, tương ứng với $L$ mức lượng tử. Mỗi mẫu của tín hiệu - vốn có thể nhận vô số giá trị - sẽ được làm tròn hoặc làm gần đến một mức lượng tử gần nhất trong các mức này. Nhờ vậy, thay vì lưu trữ các giá trị biên độ dưới dạng số thực (khó thực hiện trong máy tính), hệ thống chỉ cần mã hóa mỗi mẫu thành một tổ hợp bit tương ứng với mức lượng tử mà nó được gán vào.</li>
  <li>Tuy nhiên, quá trình lượng tử hóa này gây ra sai số nhất định do làm tròn biên độ và dẫn đến một dạng mất mát thông tin, gọi là nhiễu lượng tử (quantization noise). Do việc làm tròn các giá trị biên độ, phần sai lệch giữa giá trị gốc và giá trị đã lượng tử hóa sẽ làm giảm độ chính xác của tín hiệu. Mặc dù có thể giảm sai số này bằng cách tăng số mức lượng tử (tăng số bit dùng để mã hóa), nhưng không thể loại bỏ hoàn toàn mất mát thông tin trong lượng tử hóa.</li>
</ul>
<p>Trong thực tế, tín hiệu số đóng vai trò cốt lõi trong các hệ thống truyền thông số, xử lý âm thanh/hình ảnh số, và hệ thống điều khiển nhúng, nơi mà hiệu suất và tính chính xác cao là yêu cầu quan trọng. Khái niệm về tín hiệu tương tự và tín hiệu số khác với khái niệm về tín hiệu thời gian liên tục và thời gian rời rạc.</p>
      `,
      svg: null
    },
    {
      heading: "2.5 Tín hiệu tuần hoàn và tín hiệu không tuần hoàn",
      bodyHtml: `
<p>Tín hiệu tuần hoàn là loại tín hiệu có dạng sóng lặp lại theo chu kỳ, nghĩa là giá trị của tín hiệu lặp lại giống hệt sau một khoảng thời gian cố định. Về mặt toán học, một tín hiệu $g(t)$ được gọi là tuần hoàn nếu tồn tại một hằng số dương $T_0 > 0$ thỏa mãn điều kiện sau</p>
$$g(t) = g(t + T_0), \\quad \\forall t \\in \\mathbb{R}^+, \\tag{2.6}$$
<p>với $T_0$ là chu kỳ của tín hiệu. Trong miền rời rạc, một tín hiệu $x[n]$ là tuần hoàn nếu tồn tại số nguyên dương $N$ sao cho</p>
$$x[n] = x[n + N], \\quad \\forall n \\in \\mathbb{Z}. \\tag{2.7}$$
<p>Một tín hiệu là không tuần hoàn nếu không thỏa mãn tính chất trên. Một số hàm tuần hoàn phổ biến như $\\sin(\\omega_0 t)$, $\\cos(\\omega_0 t)$, $e^{j\\omega_0 t}$, với $\\omega_0 = \\frac{2\\pi}{T_0}$ và $T_0$ chu kỳ của hàm tuần hoàn. Lưu ý: $e^{j\\omega_0 t} = \\cos(\\omega_0 t) + j\\sin(\\omega_0 t)$ với số thực đơn vị $j^2 = -1$. Một tín hiệu tuần hoàn $g(t)$ có thể được tạo ra bằng cách kéo dài tuần hoàn bất kỳ đoạn nào của $g(t)$ trong khoảng thời gian $T_0$ như trong Hình 2.4.</p>
<div class="th-note"><b>Lưu ý kỹ thuật:</b> Nguyên văn giáo trình ghi “số thực đơn vị $j^2 = -1$”; đúng thuật ngữ toán học là <i>số ảo đơn vị</i> (imaginary unit) $j$ thỏa mãn $j^2 = -1$.</div>
<div class="th-note">[Hình 2.4: Các loại tín hiệu tuần hoàn]</div>
<p>Tín hiệu tuần hoàn đóng vai trò quan trọng trong nhiều lĩnh vực như xử lý âm thanh, truyền thông, phân tích phổ và tổng hợp tín hiệu. Đặc điểm nổi bật của tín hiệu tuần hoàn là có thể được biểu diễn bằng chuỗi Fourier, giúp phân tích tín hiệu thành các thành phần tần số cơ bản, từ đó phục vụ cho việc xử lý và lọc tín hiệu hiệu quả hơn. Trong hệ thống thực tế, việc xác định chu kỳ và tính chất tuần hoàn của tín hiệu giúp tiết kiệm tài nguyên xử lý và dễ dàng hơn trong thiết kế hệ thống điều khiển hoặc truyền thông.</p>
      `,
      svg: null
    },
    {
      heading: "2.6 Tín hiệu năng lượng và tín hiệu công suất",
      bodyHtml: `
<p>Trong lý thuyết xử lý tín hiệu, năng lượng của một tín hiệu phản ánh “cường độ” tích lũy mà tín hiệu đó mang theo trong toàn bộ miền thời gian. Đây là một đại lượng quan trọng dùng để phân loại tín hiệu và phân tích các hệ thống xử lý tín hiệu. Năng lượng tín hiệu $E_g$ của tín hiệu thực $g(t)$ được định nghĩa như sau</p>
$$E_g = \\int_{-\\infty}^{\\infty} g^2(t)\\,dt. \\tag{2.8}$$
<p>Trong trường hợp tín hiệu $g(t)$ biểu diễn dưới dạng phức, thì năng lượng của $g(t)$ được tính như sau</p>
$$E_g = \\int_{-\\infty}^{\\infty} g^*(t)g(t)\\,dt = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt, \\tag{2.9}$$
<p>trong đó $g^*(t)$ là liên hợp phức của $g(t)$. Nếu giá trị của tích phân này hữu hạn $E_g < \\infty$, ta nói rằng tín hiệu đó là tín hiệu năng lượng (energy signal).</p>
<p>Đối với tín hiệu rời rạc $g[n]$, năng lượng của tín hiệu được xác định như sau</p>
$$E_g = \\begin{cases} \\sum_{n=-\\infty}^{\\infty} g^2[n], & \\text{tín hiệu thực}, \\\\ \\sum_{n=-\\infty}^{\\infty} |g[n]|^2, & \\text{tín hiệu phức}. \\end{cases} \\tag{2.10}$$
<div class="th-note"><b>Lưu ý ký hiệu:</b> Trong công thức (2.10) của nguyên văn giáo trình có viết nhầm ký hiệu biến là $x[n]$ thay vì $g[n]$.</div>
<p>Tín hiệu rời rạc cũng được gọi là tín hiệu năng lượng nếu tổng trên hội tụ (hữu hạn). Điều kiện cần để năng lượng là hữu hạn nếu biên độ tín hiệu sẽ tiến tới $0$ theo thời gian. Hình 2.5 mô tả tín hiệu năng lượng hữu hạn và Hình 2.6 là ví dụ của tín hiệu không là tín hiệu năng lượng. Ngoài ra Hình 2.7 mô tả một tín hiệu rời rạc.</p>
<div class="th-note">[Hình 2.5: Ví dụ về tín hiệu năng lượng hữu hạn (tín hiệu năng lượng theo định nghĩa) — Tín hiệu năng lượng giới hạn (energy-limited signal) theo thời gian $t \\in [0, 10]$, minh họa $E_g = \\int_0^{\\infty} \\sin^2(2\\pi t)e^{-2t}\\,dt \\approx 0.24$, $E_g < \\infty$]</div>
<div class="th-note">[Hình 2.6: Ví dụ về tín hiệu có năng lượng vô hạn (không phải là tín hiệu năng lượng theo định nghĩa) — Đồ thị tín hiệu tăng hàm mũ với $E_g = \\int_0^{\\infty} e^{2t}\\,dt = \\infty$]</div>
<p>Trong lý thuyết xử lý tín hiệu, tín hiệu công suất (power signal) là loại tín hiệu có năng lượng vô hạn nhưng công suất trung bình hữu hạn. Công suất của tín hiệu có thể được hiểu là mức độ năng lượng mà tín hiệu truyền tải trong một đơn vị thời gian. Tín hiệu công suất thường xuất hiện trong các tín hiệu lặp lại, chẳng hạn như tín hiệu sóng sin, tín hiệu âm thanh, hoặc tín hiệu trong truyền thông. Hình 2.8 và 2.9 mô tả ví dụ về tín hiệu sóng sin và tín hiệu âm thanh, một trong những loại tín hiệu công suất.</p>
<div class="th-note">[Hình 2.7: Tín hiệu năng lượng rời rạc trong khoảng thời gian xác định — Tín hiệu rời rạc (discrete signal) theo thời gian (giây) từ 0.0 đến 0.8]</div>
<div class="th-note">[Hình 2.8: Tín hiệu công suất của sóng sin — $x(t) = \\sin(2\\pi t)$]</div>
<p>Công suất trung bình $P_g$ của một tín hiệu được tính theo công thức</p>
$$P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} |g(t)|^2\\,dt. \\tag{2.11}$$
<p>Đối với tín hiệu thực, công suất trung bình $P_g$ được tính như sau</p>
$$P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} g^2(t)\\,dt. \\tag{2.12}$$
<div class="th-note">[Hình 2.9: Tín hiệu công suất của sóng âm thanh — Tín hiệu âm thanh (tổ hợp nhiều tần số) trong khoảng 0.000 đến 0.010 giây]</div>
<p>Một tín hiệu là tín hiệu công suất nếu công suất $P_g$ là hữu hạn, $0 < P_g < \\infty$. Bên cạnh đó, một tín hiệu không thể vừa là tín hiệu công suất vừa là tín hiệu năng lượng. Lưu ý rằng ở một số tài liệu, công suất của tín hiệu có thể được định nghĩa như sau</p>
$$P_g = \\lim_{T \\to \\infty} \\frac{1}{2T} \\int_{-T}^{T} |g(t)|^2\\,dt. \\tag{2.13}$$
<p>Kết quả công suất vẫn là trung bình năng lượng của tín hiệu trong một chu kỳ. Đối với tín hiệu rời rạc $g[n]$, công suất của tín hiệu được định nghĩa như sau</p>
$$P_g = \\lim_{N \\to \\infty} \\frac{1}{2N + 1} \\sum_{n=-N}^{N} |g[n]|^2. \\tag{2.14}$$
<div class="th-note"><b>Lưu ý ký hiệu:</b> Trong công thức (2.14) của nguyên văn giáo trình có viết nhầm ký hiệu biến là $x[n]$ thay vì $g[n]$.</div>
<p>Các công thức trên tính công suất trung bình của tín hiệu trong một khoảng thời gian dài (hoặc qua một số mẫu trong tín hiệu rời rạc). Điều này giúp xác định cường độ năng lượng mà tín hiệu “tiêu thụ” hoặc “truyền tải” trong mỗi chu kỳ.</p>
<details class="th-ex" open>
  <summary>Ví dụ 2.1. Tính công suất của tín hiệu điều hòa</summary>
  <div class="th-ex-body">
    <p>Giả sử tín hiệu $g(t) = A\\cos(\\omega_0 t + \\theta)$, công suất của tín hiệu là</p>
    $$\\begin{aligned}
    P_g &= \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} A^2 \\cos^2(\\omega_0 t + \\theta)\\,dt \\\\
    &= \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} \\frac{A^2}{2}\\bigl(1 + \\cos(2\\omega_0 t + 2\\theta)\\bigr)\\,dt \\\\
    &= \\frac{A^2}{2} \\lim_{T \\to \\infty} \\left(\\frac{1}{T} \\int_{-T/2}^{T/2} dt + \\frac{1}{T} \\int_{-T/2}^{T/2} \\cos(2\\omega_0 t + 2\\theta)\\,dt\\right) \\\\
    &= \\frac{A^2}{2}
    \\end{aligned} \\tag{2.15}$$
  </div>
</details>
<p>Tín hiệu công suất có tổng năng lượng trong suốt thời gian không hữu hạn, tức là $E_g = \\infty$. Tuy nhiên, công suất của tín hiệu luôn có giá trị hữu hạn. Ví dụ minh họa được giải thích rõ trong Hình 2.10.</p>
<div class="th-note">[Hình 2.10: Tín hiệu công suất — Đồ thị sóng điều hòa với $E_g = \\int \\cos^2(\\omega_0 t + \\theta)\\,dt = \\infty$ và $P_g = \\lim_{T \\to \\infty} \\frac{1}{T} \\int_{-T/2}^{T/2} \\cos^2(\\omega_0 t + \\theta)\\,dt = \\frac{1}{2} < \\infty$]</div>
      `,
      svg: null
    },
    {
      heading: "2.7 Tín hiệu ngẫu nhiên và tín hiệu tất định",
      bodyHtml: `
<p>Tín hiệu ngẫu nhiên (random signal) là loại tín hiệu có đặc điểm không thể dự đoán được trước, nghĩa là các giá trị của tín hiệu không theo một quy luật xác định và thay đổi một cách ngẫu nhiên theo thời gian. Trong các hệ thống thực tế, rất nhiều tín hiệu như tiếng ồn trong các hệ thống, sự thay đổi nhiệt độ trong môi trường, hay các biến động trong tài chính đều mang tính chất ngẫu nhiên. Các khái niệm và tính chất liên quan đến tín hiệu ngẫu nhiên:</p>
<ul>
  <li><b>Biến ngẫu nhiên:</b> Tín hiệu ngẫu nhiên có thể được mô tả bằng các biến ngẫu nhiên (random variables), là những đại lượng mà giá trị của chúng không xác định trước mà được phân phối theo một phân phối xác suất. Tín hiệu ngẫu nhiên có thể là một chuỗi các biến ngẫu nhiên thay đổi theo thời gian.</li>
  <li><b>Xử lý thống kê:</b> Các tín hiệu ngẫu nhiên thường được phân tích và xử lý theo phương pháp thống kê, sử dụng các khái niệm như kỳ vọng (expectation), phương sai (variance), đại lượng tự tương quan (autocorrelation function), và mật độ phổ (power spectral density).</li>
  <li><b>Phân phối xác suất:</b> Tín hiệu ngẫu nhiên có thể được mô tả thông qua các phân phối xác suất khác nhau, ví dụ như phân phối chuẩn (Gaussian distribution), phân phối Poisson, hay phân phối Bernoulli, tùy thuộc vào tính chất ngẫu nhiên của tín hiệu.</li>
</ul>
<p>Ví dụ về tín hiệu ngẫu nhiên như nhiễu (noise) trong các hệ thống điện tử. Nhiễu có thể xuất hiện trong quá trình truyền tín hiệu, hoặc trong các bộ khuếch đại và được đặc trưng bằng phân phối Gaussian. Tín hiệu truyền thông qua kênh thông tin bị ảnh hưởng bởi nhiều yếu tố ngẫu nhiên như nhiễu và suy hao, dẫn đến tín hiệu nhận được sẽ là một tín hiệu ngẫu nhiên.</p>
<p>Một tín hiệu chỉ được biết đến dưới dạng mô tả xác suất là một tín hiệu ngẫu nhiên. Các đặc trưng thống kê quan trọng của tín hiệu ngẫu nhiên:</p>
<ul>
  <li><b>Kỳ vọng và phương sai:</b> Kỳ vọng (mean) cho biết giá trị trung bình của tín hiệu trong một khoảng thời gian, trong khi phương sai (variance) thể hiện sự biến động của tín hiệu quanh giá trị trung bình.</li>
  <li><b>Hàm tự tương quan:</b> Tín hiệu ngẫu nhiên thường được phân tích thông qua hàm tự tương quan (autocorrelation), đại diện cho mối quan hệ giữa giá trị của tín hiệu tại hai thời điểm khác nhau. Đặc biệt, trong các tín hiệu ngẫu nhiên có tính dừng (stationarity), hàm tự tương quan chỉ phụ thuộc vào độ lệch thời gian giữa hai điểm, chứ không phụ thuộc vào thời gian tuyệt đối.</li>
</ul>
<p>Tín hiệu ngẫu nhiên là cơ sở để xây dựng các mô hình trong các hệ thống viễn thông. Trong hệ thống xử lý tín hiệu, việc lọc tín hiệu ngẫu nhiên (như lọc tiếng ồn) là một vấn đề quan trọng. Các thuật toán như lọc Kalman và lọc Wiener được sử dụng để giảm nhiễu và phục hồi tín hiệu gốc từ tín hiệu ngẫu nhiên.</p>
<p>Tín hiệu tất định là tín hiệu có đặc điểm là giá trị của nó được xác định hoàn toàn bởi một hàm toán học trong mọi thời điểm. Nghĩa là, nếu biết được phương trình mô tả tín hiệu, ta có thể dự đoán chính xác giá trị của tín hiệu tại bất kỳ thời điểm nào mà không có sự không chắc chắn hay thay đổi ngẫu nhiên. Trong tín hiệu tất định, mọi yếu tố của tín hiệu đều có thể được xác định chính xác từ các tham số đầu vào. Tín hiệu tất định thường xuất hiện trong các hệ thống lý thuyết, mô phỏng, và trong các hệ thống kỹ thuật khi chúng ta muốn mô hình hóa các tín hiệu có hành vi cố định, dễ dự đoán. Cụ thể hơn, các tín hiệu tất định được sử dụng trong thiết kế mạch điện, điều khiển tự động, truyền thông, và nhiều hệ thống kỹ thuật khác nơi yêu cầu tính toán chính xác và xác định.</p>
      `,
      svg: null
    },
    {
      heading: "2.8 Một vài phép toán với tín hiệu",
      bodyHtml: `
<p><b>Dịch tín hiệu theo thời gian:</b> Tín hiệu $x(t)$ và phiên bản của nó nhưng dịch đi $T$ đơn vị thời gian được gọi là $y(t)$ sẽ được biểu diễn như sau:</p>
$$y(t) = x(t + T) \\quad \\text{hoặc} \\quad y(t) = x(t - T). \\tag{2.16}$$
<p>Nếu dịch $x(t)$ đi $+T$ đơn vị thời gian thì đây là dịch sang trái và được gọi là phiên bản sớm $x(t + T)$. Ngược lại, nếu dịch $x(t)$ đi $-T$ đơn vị thời gian thì đây là dịch sang phải và được gọi là phiên bản trễ $x(t - T)$. Hình 2.11 mô tả quá trình dịch trái và dịch phải tín hiệu theo thời gian.</p>
<div class="th-note">[Hình 2.11: Dịch tín hiệu theo thời gian]</div>
<div class="th-note">[Hình 2.12: Minh họa mở rộng và nén tín hiệu theo thời gian]</div>
<p><b>Mở rộng tín hiệu theo thời gian (time scaling):</b> “Time scaling” là thuật ngữ chỉ việc mở rộng hoặc thu hẹp tín hiệu theo trục thời gian. Giả thiết đã có tín hiệu $x(t)$, phiên bản tín hiệu thu hẹp theo thời gian $k$ lần được định nghĩa như sau</p>
$$y(t) = x\\!\\left(\\frac{t}{k}\\right) \\quad \\text{hoặc} \\quad y(t) = x(kt). \\tag{2.17}$$
<p>Nếu $k > 1$, $y(t)$ là phiên bản nén của $x(t)$. Ngược lại, nếu $0 < k < 1$, $y(t)$ là phiên bản mở rộng của $x(t)$ <i>(lưu ý kỹ thuật: quy tắc "$k > 1$ nén, $0 < k < 1$ giãn" áp dụng cho dạng $y(t) = x(kt)$; còn với dạng $y(t) = x(t/k)$ thì $k > 1$ là giãn và $0 < k < 1$ là nén)</i>. Hình 2.12 minh họa mở rộng tín hiệu theo thời gian.</p>
<p><b>Đảo ngược theo thời gian (Time inversion):</b> Là trường hợp đặc biệt của Time Scaling với $k = -1$ như minh họa trong Hình 2.13.</p>
<div class="th-note">[Hình 2.13: Minh họa phép toán đảo ngược theo thời gian]</div>
      `,
      svg: {
        kind: "transform",
        title: "Minh họa biến đổi x(t)",
        xMin: -3,
        xMax: 4,
        yMin: -0.4,
        yMax: 1.5,
        series: [
          { label: "x(t)", color: "primary", points: [[-3, 0], [0, 0], [0, 1], [2, 0], [4, 0]] },
          { label: "x(t−1) [dịch phải]", color: "ok", dashed: true, points: [[-3, 0], [1, 0], [1, 1], [3, 0], [4, 0]] },
          { label: "x(−t+1) [lật + dịch]", color: "bad", points: [[-3, 0], [-1, 0], [1, 1], [1, 0], [4, 0]] }
        ],
        caption: "Minh họa phép dịch phải x(t−1) và đảo ngược kết hợp dịch x(−t+1) trên tín hiệu gốc x(t)."
      }
    },
    {
      heading: "2.9 Tổng kết chương",
      bodyHtml: `
<p>Chương này đã cung cấp những kiến thức nền tảng về tín hiệu - thành phần cốt lõi trong kỹ thuật truyền thông và xử lý tín hiệu. Sinh viên đã được tìm hiểu khái niệm tín hiệu như là một hàm mang thông tin thay đổi theo thời gian, có thể tồn tại dưới dạng liên tục hoặc rời rạc, tương tự hoặc số. Việc phân loại tín hiệu theo các tiêu chí như thời gian, biên độ, tính lặp lại, năng lượng - công suất và tính xác định (tất định hoặc ngẫu nhiên) giúp lựa chọn phương pháp xử lý phù hợp trong từng ứng dụng. Đặc biệt, chương đã giới thiệu định lý lấy mẫu Nyquist-Shannon giúp chuyển đổi tín hiệu liên tục sang dạng số, cùng với khái niệm lượng tử hóa và nhiễu lượng tử. Bên cạnh đó, các phép toán cơ bản như dịch thời gian, thu phóng và đảo ngược tín hiệu là những công cụ trực quan và quan trọng để phân tích, tổng hợp và biến đổi tín hiệu trong cả miền thời gian lẫn miền tần số. Ngoài ra, chương này cũng đã phân biệt rõ giữa tín hiệu tất định - có thể mô tả chính xác bằng hàm toán học và tín hiệu ngẫu nhiên, chỉ có thể mô tả bằng các đặc trưng thống kê như kỳ vọng, phương sai và hàm tự tương quan. Kiến thức trong chương này là tiền đề quan trọng cho việc nghiên cứu các hệ thống truyền thông, kỹ thuật lọc tín hiệu, biến đổi Fourier và xử lý tín hiệu trong các chương tiếp theo.</p>
      `,
      svg: null
    },
    {
      heading: "2.10.1 Bài tập tự luận",
      bodyHtml: `
<div class="th-def">
  <b>Bài tập 2.1.</b> Phân biệt các khái niệm tín hiệu liên tục, tín hiệu rời rạc (trong miền thời gian) với tín hiệu tương tự - tín hiệu số.
</div>
<div class="th-def">
  <b>Bài tập 2.2.</b> Cho các tín hiệu sau, hãy phân loại theo các tiêu chí đã học (liên tục/rời rạc, tương tự/số, tuần hoàn/không tuần hoàn, năng lượng/công suất, tất định/ngẫu nhiên):
  <ol>
    <li>Dữ liệu đo nhiệt độ mỗi phút trong ngày.</li>
    <li>Sóng hình sin $x(t) = \\sin(2\\pi t)$.</li>
    <li>Chuỗi nhịp tim đo từ cảm biến sinh học.</li>
    <li>Dữ liệu nhị phân điều khiển thiết bị: $x[n] = \\{0, 1, 0, 1, \\dots\\}$.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 2.3.</b> Cho tín hiệu $x(t) = \\operatorname{rect}(t)$ là hàm hình chữ nhật bằng $1$ trong khoảng $[-1, 1]$ và bằng $0$ ở ngoài khoảng này. Hãy vẽ và mô tả các tín hiệu sau:
  <ol>
    <li>$x(t - 1)$</li>
    <li>$x(2t)$</li>
    <li>$x(-t + 1)$</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 2.4.</b> Một tín hiệu $x(t)$ có thành phần tần số cao nhất là $f_{\\max} = 6$ kHz.
  <ol>
    <li>Hỏi tần số lấy mẫu tối thiểu cần thiết theo định lý Nyquist là bao nhiêu?</li>
    <li>Nếu lấy mẫu với $f_s = 8$ kHz, điều gì xảy ra? Nếu $f_s = 4$ kHz thì sao?</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 2.5.</b> Giải thích sự khác nhau giữa tín hiệu công suất và tín hiệu năng lượng. Cho ví dụ minh họa cụ thể cho từng loại.
</div>
<div class="th-def">
  <b>Bài tập 2.6.</b> Tín hiệu $x(t) = \\cos(2\\pi t)$ là tín hiệu tất định. Nếu ta cộng thêm nhiễu trắng $n(t)$ vào để tạo thành $y(t) = \\cos(2\\pi t) + n(t)$ thì $y(t)$ có còn là tín hiệu tất định không? Giải thích.
</div>
<div class="th-def">
  <b>Bài tập 2.7.</b> Tín hiệu $x(t) = Ae^{-at}$ với $A > 0, a > 0$. Hãy kiểm tra xem tín hiệu này là tín hiệu năng lượng hay công suất. Tính năng lượng hoặc công suất (nếu có).
</div>
<div class="th-def">
  <b>Bài tập 2.8.</b> Bạn đang phát triển một ứng dụng ghi âm và phát lại tiếng nói. Mô tả ngắn gọn quá trình chuyển đổi tín hiệu từ analog → số → lưu trữ → phát lại (digital → analog). Liên hệ với các khái niệm đã học trong chương.
</div>
<div class="th-def">
  <b>Bài tập 2.9.</b> Cho $x(t)$ là tín hiệu liên tục. Chứng minh các nhận định sau:
  <ol type="a">
    <li>Nếu năng lượng của $x(t)$ là hữu hạn, thì công suất trung bình của $x(t)$ bằng $0$.</li>
    <li>Nếu công suất trung bình của $x(t)$ khác $0$, $x(t)$ có năng lượng vô hạn.</li>
  </ol>
</div>
      `,
      svg: null
    }
  ],
  examTraps: []
});
