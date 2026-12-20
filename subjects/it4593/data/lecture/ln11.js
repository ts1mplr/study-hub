window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 11,
  title: "Điều chế khóa dịch pha",
  slide: "Lec10–11",
  pages: "tr. 201–237",
  summary: "Trong chương này, chúng ta khảo sát sơ đồ điều chế vòng khóa pha mở rộng – m-PSK (Phase Shift Keying với m pha). Đây là một trong những kỹ thuật điều chế phổ biến trong truyền thông số hiện đại, cho phép tăng hiệu quả sử dụng phổ bằng cách mã hóa nhiều bit trên một ký hiệu thông qua sự thay đổi pha của sóng mang. Nội dung chương sẽ trình bày nguyên lý hoạt động, cấu trúc hệ thống, phân tích tín hiệu, biểu đồ mắt và đánh giá xác suất lỗi bit của các sơ đồ m-PSK điển hình như 8-PSK và 16-PSK.",
  sections: [
    {
      heading: "11.1 Điều chế 2-PSK",
      bodyHtml: `<p>Điều chế 2-PSK (hay còn gọi là binary-phase shift keying), là một loại điều chế sóng mang dựa trên sự thay đổi pha của tín hiệu để truyền thông tin. Cụ thể với điều chế 2-PSK, pha của sóng mang có thể chuyển đổi giữa hai giá trị $0$ và $\\pi$ tương ứng với các bit 0 và 1. Các đặc điểm của điều chế 2-PSK bao gồm:</p>
<ul>
<li><b>Chùm tín hiệu một chiều và đối cực:</b> chùm tín hiệu được biểu diễn trên chòm sao điều chế chỉ có hai điểm, nằm trên trục số thực của không gian Euclid, tương tự như 2-PAM.</li>
<li><b>Bộ lọc phía phát:</b> sử dụng $p(t)\\cos(2\\pi f_0 t)$, trong đó $p(t)$ là dạng sóng cơ bản (pulse shape) còn $\\cos(2\\pi f_0 t)$ là sóng mang có tần số $f_0$.</li>
<li><b>Biên độ, tần số, và pha:</b> các tín hiệu trong điều chế 2-PSK có cùng biên độ và tần số, chỉ khác nhau về pha. Hai pha lệch nhau một góc $\\pi$.</li>
<li><b>Thông tin pha:</b> Thông tin tín hiệu được mã hóa thông qua pha của sóng mang. Cụ thể, một pha đại diện cho bit 0 và pha còn lại đại diện cho bit 1.</li>
</ul>
<p>Để xây dựng chùm tín hiệu cho điều chế 2-PSK, chúng ta bắt đầu với chùm tín hiệu 2-ASK như sau</p>
$$\\mathcal{M} = \\{s_1(t) = +\\alpha p(t)\\cos(2\\pi f_0 t),\\; s_2(t) = -\\alpha p(t)\\cos(2\\pi f_0 t)\\}. \\tag{11.1}$$
<p>Đặc điểm của $s_1(t)$ và $s_2(t)$ trong điều chế 2-ASK cho thấy đây là các tín hiệu cùng pha, cùng tần số, nhưng biên độ đối nhau. Bên cạnh đó, thông tin dữ liệu được liên kết với biên độ tín hiệu. Từ (11.1), chúng ta biến đổi lại chùm tín hiệu như sau</p>
$$\\mathcal{M} = \\{s_1(t) = +\\alpha p(t)\\cos(2\\pi f_0 t),\\; s_2(t) = +\\alpha p(t)\\cos(2\\pi f_0 t - \\pi)\\}. \\tag{11.2}$$
<p>Lưu ý rằng hai chùm tín hiệu trong (11.1) và (11.2) là tương đương về mặt toán học. Tuy nhiên chùm tín hiệu trong (11.2) mô tả điều chế khóa dịch pha hai mức ($m = 2$). Cụ thể, hai tín hiệu $s_1(t)$ và $s_2(t)$ có cùng biên độ và tần số nhưng pha lệch nhau một góc $\\pi$. Với điều chế 2-PSK, thông tin liên kết với pha sóng mang.</p>
<p>Để biểu diễn tín hiệu dưới dạng véc-tơ rời rạc, chúng ta sử dụng véc-tơ cơ sở trực chuẩn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$ trong không gian Euclid một chiều ($d = 1$). Tín hiệu $s_1(t) = +\\alpha p(t)\\cos(2\\pi f_0 t)$ tương ứng với $s_1 = +\\alpha$. Bên cạnh đó, tín hiệu $s_2(t) = -\\alpha p(t)\\cos(2\\pi f_0 t)$ tương ứng với $s_2 = -\\alpha$. Do đó, chùm tín hiệu rời rạc được định nghĩa như sau</p>
$$\\mathcal{M} = \\{s_1 = +\\alpha;\\; s_2 = -\\alpha\\}. \\tag{11.3}$$
<p>Trong không gian Euclid một chiều, các vector $s_1$ và $s_2$ sẽ nằm trên trục số thực như minh họa trong Hình 11.1. Đồ thị của chùm tín hiệu rời rạc là hai điểm nằm đối xứng qua gốc tọa độ. Điểm $s_1$ nằm ở vị trí $+\\alpha$ trên trục số thực, trong khi điểm $s_2$ nằm ở vị trí $-\\alpha$ trên trục số thực. Trong không gian tín hiệu 2-PSK, các tín hiệu có thể được biểu diễn dưới dạng véc-tơ trong không gian Euclid một chiều với các điểm biểu diễn thông tin qua pha của sóng mang. Điều này giúp đơn giản hóa việc phân tích và xử lý tín hiệu trong hệ thống truyền thông số.</p>
<p><i>Hình 11.1: Chùm tín hiệu 2-PSK biểu diễn trong không gian Euclid.</i></p>
<p>Để thực hiện thu phát sử dụng điều chế 2-PSK, hệ thống cần thực hiện gán nhãn tín hiệu để chuyển đổi dòng bit sang dạng tín hiệu điều chế. Quá trình ánh xạ song ánh giữa dòng bit và véc-tơ tín hiệu như sau. Giả sử chúng ta có ánh xạ song ánh $e$ giữa không gian Hamming $\\mathcal{H}_1$ và tập véc-tơ tín hiệu rời rạc như sau</p>
$$\\begin{aligned} e : \\mathcal{H}_1 &\\leftrightarrow \\mathcal{M} \\\\ \\mathbf{v}_1 = (1) &\\leftrightarrow s_1 \\\\ \\mathbf{v}_2 = (0) &\\leftrightarrow s_2, \\end{aligned} \\tag{11.4}$$
<p>với các giá trị $s_1 = +\\alpha$ và $s_2 = -\\alpha$. Quá trình mã hóa thực hiện ánh xạ chuỗi bit thành ký hiệu tương ứng. Ví dụ chuỗi bit 1, phía phát sử dụng ánh xạ: $e(1) = s_1$, chúng ta có ký hiệu truyền đi $s_1 = +\\alpha$. Đến bây giờ, các thông số hệ thống điều chế 2-PSK được xác định: số mức điều chế $m = 2$ ứng với hai ký hiệu và $k = \\log_2 m = 1$ bit trên mỗi ký hiệu; tốc độ truyền ký hiệu $R$ bằng tốc độ bit $R_b$, tức là $R = R_b / k = R_b$; và chu kỳ tín hiệu $T = k T_b = T_b$. Do đó, dạng sóng truyền thể hiện tín hiệu được biểu diễn theo thời gian như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} s(n) = \\sum_{n=-\\infty}^{+\\infty} a[n] p_1(t - nT), \\tag{11.5}$$
<p>trong đó $a[n] \\in \\{+\\alpha, -\\alpha\\}$ là biên độ của tín hiệu điều chế đại diện cho các bit dữ liệu thứ $n$ và $p_1(t) = p(t)\\cos(2\\pi f_0 t)$ là véc-tơ tạo dạng sóng truyền ở bên phát.</p>
<details class="th-ex" open>
<summary>Ví dụ 11.1 — Dạng sóng truyền 2-PSK với xung vuông và tần số sóng mang f₀ = 2R_b</summary>
<div class="th-ex-body">
<p>Xem xét dạng sóng truyền sử dụng điều chế 2-PSK như trong Hình 11.2 với bộ lọc định dạng xung bên phát được định nghĩa như sau</p>
$$p_1(t) = \\frac{1}{\\sqrt{T}} P_T(t)\\cos(2\\pi f_0 t), \\tag{11.6}$$
<p>với $P_T(t)$ là hàm xung vuông độ rộng thời gian $T$ và tần số sóng mang $f_0 = 2R_b$. Dạng sóng truyền được định nghĩa như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n] \\frac{1}{\\sqrt{T}} P_T(t - nT)\\cos\\bigl(2\\pi f_0(t - nT)\\bigr) \\tag{11.7}$$
<p>(lưu ý giáo trình viết gọn thành $P_T(t)$ trong biểu thức (11.7)).</p>
<p><i>Hình 11.2: Dạng sóng truyền 2-PSK cho chuỗi bit $(1, 1, 0, 1, 0, 0, 1)$ theo trục $t/T$.</i></p>
</div>
</details>
<h4>Băng thông và hiệu suất phổ của 2-PSK</h4>
<p>Bây giờ, chúng ta sẽ xem xét băng thông và hiệu suất phổ của hệ thống 2-PSK trong hai trường hợp: sử dụng bộ lọc thông thấp lý tưởng và bộ lọc RRC với hệ số cuốn $\\alpha$. Đối với trường hợp bộ lọc thông thấp lý tưởng, Hình 11.3 minh họa băng thông và hiệu suất phổ. Trong trường hợp này, hàm truyền $p(t)$ là bộ lọc thông thấp lý tưởng, và băng thông tổng được xác định bởi tốc độ bit $R_b$.</p>
<p><i>Hình 11.3: Băng thông và hiệu suất phổ của 2-PSK (hai dải phổ bề rộng $R$ tại $-f_0$ và $f_0$).</i></p>
<p>Băng thông sử dụng trong trường hợp bộ lọc thông thấp lý tưởng được xác định như sau</p>
$$B_{id} = R = R_b, \\tag{11.8}$$
<p>với $R$ là tốc độ ký hiệu và $R_b$ là tốc độ bit. Trong trường hợp lý tưởng này, băng thông sử dụng bằng tốc độ bit truyền dữ liệu $R_b$. Do đó, hiệu quả sử dụng phổ (trường hợp lý tưởng) được tính như sau</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = 1 \\;\\text{[bps/Hz]}. \\tag{11.9}$$
<p>Điều này có nghĩa là với mỗi đơn vị tần số trong băng thông, chúng ta có thể truyền một bit dữ liệu mỗi giây. Bây giờ chúng ta tìm hiểu trường hợp sử dụng bộ lọc RRC với hệ số cuốn $\\alpha$ như minh họa Hình 11.4. Vì hàm truyền $p(t)$ là bộ lọc RRC, nên băng thông tổng phụ thuộc vào $\\alpha$.</p>
<p><i>Hình 11.4: Băng thông và hiệu suất phổ của 2-PSK với bộ lọc RRC (hai dải phổ bề rộng $R(1+\\alpha)$ tại $-f_0$ và $f_0$).</i></p>
<p>Cụ thể, băng thông tín hiệu ứng với bộ lọc RRC được định nghĩa</p>
$$B = R(1 + \\alpha) = R_b(1 + \\alpha). \\tag{11.10}$$
<p>Hệ số cuốn $\\alpha$ của bộ lọc RRC này quyết định mức độ mở rộng của băng thông so với trường hợp lý tưởng. Khi $\\alpha = 0$, băng thông tín hiệu bằng với trường hợp sử dụng bộ lọc thông thấp lý tưởng. Tuy nhiên, khi $\\alpha$ tăng, băng thông tổng cũng tăng theo, thể hiện hiệu quả sử dụng tần số bị giảm xuống. Hiệu quả sử dụng phổ ứng với trường hợp sử dụng bộ lọc RRC như sau</p>
$$\\eta = \\frac{R_b}{B} = \\frac{1}{1 + \\alpha} \\;\\text{[bps/Hz]}. \\tag{11.11}$$
<p>Điều này có nghĩa là hiệu quả sử dụng phổ giảm khi $\\alpha$ tăng.</p>
<h4>Bộ điều chế 2-PSK</h4>
<p>Dạng sóng truyền của hệ thống điều chế 2-PSK có thể được biểu diễn bởi (11.5), trong đó hàm $p_1(t)$ là véc-tơ cơ sở trực chuẩn được định nghĩa $b_1(t) = p(t)\\cos(2\\pi f_0 t)$. Dạng sóng truyền của tín hiệu 2-PSK có thể được viết lại một cách chi tiết hơn như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT)\\cos\\bigl(2\\pi f_0(t - nT)\\bigr). \\tag{11.12}$$
<p>Để đơn giản hóa việc phân tích tín hiệu, chúng ta chọn tần số sóng mang $f_0$ là bội số của $R = 1/T$, trong đó $T$ là chu kỳ bit. Giả thiết này giúp làm cho hàm $\\cos$ dễ xử lý hơn về mặt toán học: $\\cos(2\\pi f_0(t - nT)) = \\cos(2\\pi f_0 t - 2\\pi f_0 nT) = \\cos(2\\pi f_0 t)$. Điều này xảy ra vì $\\cos$ là hàm tuần hoàn và $2\\pi f_0 nT$ sẽ là một số nguyên lần của $2\\pi$, làm cho $\\cos(2\\pi f_0 nT)$ có giá trị bằng một. Do đó, biểu thức của dạng sóng truyền $s(t)$ được đơn giản hóa thành</p>
$$s(t) = \\left(\\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT)\\right)\\cos(2\\pi f_0 t). \\tag{11.13}$$
<p>Hình 11.5 minh họa sơ đồ điều chế 2-PSK từ chuỗi bit nhị phân đến dạng sóng truyền với bộ dao động $\\cos(2\\pi f_0 t)$.</p>
<p><i>Hình 11.5: Bộ điều chế 2-PSK.</i></p>
<p>Ở phía phát trên Hình 11.5, dãy bit $u_T[n] \\in \\{0, 1\\}$, trước hết được ánh xạ sang tập giá trị đối xứng $a[n] \\in \\{+A, -A\\}$ theo quy tắc</p>
$$a[n] = A(2u_T[n] - 1), \\tag{11.14}$$
<p>ở đây $A$ là biên độ của xung. Chú ý $A$ có thể được chọn sao cho công suất trung bình là $E_b / T$, nghĩa là $A = \\sqrt{2E_b / T}$. Dãy ký hiệu này đi qua khối tạo xung / pulse-shaping $p(t)$ (ví dụ như xung chữ nhật, raised-cosine hoặc root-raised-cosine thỏa chuẩn Nyquist nhằm hạn chế băng thông và triệt tiêu nhiễu liên ký hiệu). Tín hiệu băng gốc nhận được $\\tilde{s}(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT)$, trong đó $T$ là chu kỳ ký hiệu (với 2-PSK, tốc độ ký hiệu bằng tốc độ bit). Khối nhân (mixer) ghép $\\tilde{s}(t)$ lên sóng mang điều hòa từ bộ dao động $\\cos(2\\pi f_0 t)$ để tạo tín hiệu băng tần thông dải như (11.13). Dạng sóng truyền $s(t)$ có biên độ không đổi, chỉ đổi dấu theo $a[n]$. Điều này nghĩa là pha tức thời của sóng mang tại mỗi khoảng thời gian $[nT, (n+1)T)$ nhận các giá trị $\\{0, \\pi\\}$ ứng với $a[n] \\in \\{+A, -A\\}$. Như vậy, $a[n] = A$ thì pha sóng mang giữ nguyên, còn $a[n] = -A$ thì pha sóng mang xoay đi một góc $180^\\circ$, thể hiện nguyên lý của điều chế 2-PSK. Cuối cùng, tín hiệu ra đi qua bộ lọc để giới hạn băng thông và loại bỏ các thành phần không mong muốn. Kỹ thuật này có ưu điểm là cấu trúc máy phát - thu đơn giản, hiệu suất năng lượng cao và chống nhiễu tốt hơn so với điều chế biên độ, nhưng tốc độ bit bị giới hạn bởi băng thông kênh và hiệu suất sử dụng băng thông chưa tối ưu so với các kỹ thuật $m$-PSK bậc cao hơn ($m \\ge 4$).</p>
<h4>Bộ giải điều chế 2-PSK</h4>
<p>Trước tiên, chúng ta xem xét chu kỳ đầu tiên của tín hiệu $[0, T)$. Với tín hiệu nhận được $\\rho(t)$, ký hiệu ở miền rời rạc đạt được bằng cách chiếu nó lên véc-tơ cơ sở trực chuẩn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$. Do đó, chúng ta cần tính phép chiếu sau</p>
$$\\rho(0) = \\int_{-\\infty}^{\\infty} \\rho(t) b_1(t)\\,dt = \\int_{-\\infty}^{\\infty} \\rho(t) p(t)\\cos(2\\pi f_0 t)\\,dt. \\tag{11.15}$$
<p>Như đã xem xét ở các chương trước, phép chiếu này có thể được tính bằng cách sử dụng một bộ lọc phối hợp. Nghĩa là chúng ta sẽ tính tích chập của tín hiệu nhận được $\\rho(t)$ với đáp ứng xung của bộ lọc được định nghĩa như sau</p>
$$q(t) = b_1(T - t) = p(T - t)\\cos\\bigl(2\\pi f_0(T - t)\\bigr). \\tag{11.16}$$
<p>Từ đó, chúng ta thu được tín hiệu $y(t)$ sau bộ lọc phối hợp như sau $y(t) = \\int_{-\\infty}^{\\infty} \\rho(\\tau) p(T - t + \\tau)\\cos(2\\pi f_0(T - t + \\tau))\\,d\\tau$, và lấy mẫu tại thời điểm $t = T$ và thu được $\\rho(0) = y(t = T)$. Một phương pháp khác, chúng ta có thể làm như sau: tín hiệu nhận được $\\rho(t)$ nhân với $\\cos(2\\pi f_0 t)$, từ đó chúng ta thu được $\\rho'(t) = \\rho(t)\\cos(2\\pi f_0 t)$. Tiếp theo, chúng ta sử dụng một bộ lọc phối hợp có đáp ứng xung được định nghĩa $q'(t) = p(T - t)$ và thu được $y(t)$ như sau</p>
$$y(t) = \\int_{-\\infty}^{\\infty} \\rho'(\\tau) q'(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{\\infty} \\rho(\\tau)\\cos(2\\pi f_0 \\tau) p(T - t + \\tau)\\,d\\tau. \\tag{11.17}$$
<p>Bằng cách lấy mẫu tín hiệu đầu ra của bộ lọc phối hợp, chúng ta thu được kết quả ở miền rời rạc như sau</p>
$$\\rho(0) = y(t = T) = \\int_{-\\infty}^{\\infty} \\rho(\\tau)\\cos(2\\pi f_0 \\tau) p(\\tau)\\,d\\tau = \\rho[0]. \\tag{11.18}$$
<p>Tổng kết lại, chúng ta có sơ đồ sử dụng bộ lọc phối hợp trong hệ thống giải điều chế 2-PSK như Hình 11.6. Bộ lọc có nhiệm vụ tối đa hóa tỷ số tín hiệu trên nhiễu (SNR) và khôi phục chính xác dữ liệu từ tín hiệu thu bị nhiễu. Với cấu trúc này, bộ lọc phối hợp trong giải điều chế 2-PSK cho phép thu tối ưu trong môi trường nhiễu trắng Gaussian, đảm bảo độ tin cậy cao cho hệ thống thông tin số.</p>
<p><i>Hình 11.6: Bộ lọc phối hợp trong sơ đồ giải điều chế 2-PSK.</i></p>
<p>Tuy nhiên trong thực tế, ta cần phải đồng bộ pha của bộ dao động tạo sóng mang $\\cos(2\\pi f_0 t)$ kết hợp với thời gian (để lấy mẫu tại thời điểm $T$). Do vậy, chúng ta có bộ thu hoàn chỉnh để giải điều chế 2-PSK như Hình 11.7.</p>
<p><i>Hình 11.7: Bộ thu hoàn chỉnh để giải điều chế 2-PSK và khôi phục dữ liệu truyền (Đồng bộ sóng mang, Đồng bộ ký hiệu, Tiêu chuẩn ML).</i></p>
<p>Bộ thu giải điều chế 2-PSK sử dụng bộ lọc phối hợp được thiết kế nhằm khôi phục chính xác dãy bit gốc từ tín hiệu nhận bị ảnh hưởng bởi kênh truyền và nhiễu. Tín hiệu thu $r(t)$ trước tiên đi qua bộ lọc đầu vào nhằm giới hạn băng thông và giảm nhiễu ngoài dải, sau đó được đưa đến khối đồng bộ sóng mang (carrier synchronization) để tạo ra tín hiệu tham chiếu $\\cos(2\\pi f_0 t)$ có tần số và pha đồng bộ với sóng mang phát. Tín hiệu này được nhân với $r(t)$ tại bộ nhân tách sóng (mixer) để hạ tần tín hiệu về băng gốc, loại bỏ phần tần số cao nhờ bộ lọc thông thấp và nhận được tín hiệu băng gốc chứa thông tin ký hiệu $a[n] p(t - nT)$. Tiếp theo, tín hiệu băng gốc được đưa qua bộ lọc phối hợp có đáp ứng xung $p(T - t)$, được thiết kế sao cho tối đa hóa tỷ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu trong môi trường nhiễu Gaussian. Đầu ra bộ lọc phối hợp $y(t)$ được xử lý bởi khối đồng bộ ký hiệu (symbol synchronization) để xác định chính xác các thời điểm $t_0 + nT$ mà tại đó giá trị của xung là cực đại và ảnh hưởng nhiễu liên ký hiệu là nhỏ nhất. Các mẫu thu được tại những thời điểm này tạo thành dãy $\\rho[n]$, được đưa vào khối quyết định theo tiêu chí ML. Trong kênh AWGN, tiêu chí ML tương ứng với ngưỡng quyết định tại giá trị 0: nếu $\\rho[n] > 0$ thì quyết định $a[n] = +A$ ứng với bit 1, ngược lại nếu $\\rho[n] < 0$ thì quyết định $a[n] = -A$ ứng với bit 0. Cuối cùng, khối ánh xạ ngược (demapper) chuyển các giá trị ký hiệu $a[n]$ thành dãy bit dữ liệu $\\mathbf{u}_R$. Cấu trúc này, nhờ kết hợp lọc phối hợp, đồng bộ sóng mang và đồng bộ ký hiệu, đảm bảo tối ưu hiệu suất khôi phục tín hiệu và xác suất lỗi bit thấp trong điều kiện nhiễu Gaussian trắng.</p>
<p>Về mặt toán học, đưa tín hiệu từ băng thông dải về băng tần cơ sở trong giải điều chế 2-PSK được giải thích như sau. Xuất phát từ tín hiệu tại băng tần cơ sở</p>
$$v(t) = \\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT), \\tag{11.19}$$
<p>trong đó $v(t)$ là tín hiệu băng gốc, $a[n]$ là các bit dữ liệu (thường là giá trị nhị phân 0 hoặc 1 trong trường hợp 2-PSK) sẽ được truyền. Với điều chế 2-PSK, các bit truyền đi này thường được ánh xạ thành các giá trị pha từ đó đảo dấu của biên độ, ví dụ như $+A$ và $-A$; $p(t)$ là hàm tạo xung, xác định hình dạng của tín hiệu cho mỗi bit. Một lựa chọn phổ biến là xung chữ nhật với thời gian $T$ sử dụng để truyền 1 bit. Với tín hiệu truyền đi, phép nhân với hàm $\\cos$ dịch chuyển phổ xung quanh tần số $f_0$ và $-f_0$, được mô tả qua phương trình sau</p>
$$s(t) = v(t)\\cos(2\\pi f_0 t) = v(t)\\left(\\frac{\\exp(j2\\pi f_0 t) + \\exp(-j2\\pi f_0 t)}{2}\\right). \\tag{11.20}$$
<p>Sử dụng biến đổi Fourier cho (11.20), chúng ta thu được phổ trong miền tần số</p>
$$S(f) = \\frac{1}{2}\\bigl(V(f - f_0) + V(f + f_0)\\bigr), \\tag{11.21}$$
<p>với $S(f)$ và $V(f)$ là phổ của $s(t)$ và $v(t)$ đạt được thông qua biến đổi Fourier. Tại phía thu, khi đi qua bộ giải điều tín hiệu, phép nhân với hàm $\\cos$ tạo ra kết quả</p>
$$s(t)\\cos(2\\pi f_0 t) = v(t)\\cos^2(2\\pi f_0 t) = v(t)\\left(\\frac{1 + \\cos(2\\pi(2f_0)t)}{2}\\right). \\tag{11.22}$$
<p>Ở phía thu, tín hiệu đã điều chế $s(t)$ được nhân với một hàm cosine để dịch phổ của tín hiệu về lại dải tần gốc:</p>
$$s(t)\\cos(2\\pi f_0 t) = \\frac{v(t)}{2} + \\frac{v(t)\\cos(4\\pi f_0 t)}{2}. \\tag{11.23}$$
<p>Tín hiệu $s(t)\\cos(2\\pi f_0 t)$ sau đó đi vào bộ lọc phối hợp $q(t) = p(T - t)$. Đây là một bộ lọc thông thấp: các thành phần tần số cao xung quanh $2f_0$ bị loại bỏ. Chỉ có thành phần dải cơ sở $v(t) = \\sum_n a[n] p(t - nT)$ được giữ lại. Đầu ra của bộ lọc phối hợp sau đó bằng $a[n]$ khi lấy mẫu tại $t_0 + nT$.</p>
<p>Lưu ý dạng sóng truyền của 2-PSK biểu diễn ở (11.13) là thuộc trường số thực. Sử dụng kết quả trong (11.20), $s(t)$ có thể được diễn đạt như sau</p>
$$s(t) = \\operatorname{Re}\\{\\dot{s}(t)\\} = \\operatorname{Re}\\left\\{\\sum_{n=-\\infty}^{\\infty} a[n] p(t - nT)\\exp(j2\\pi f_0 t)\\right\\}, \\tag{11.24}$$
<p>trong đó $\\dot{s}(t)$ được gọi là tín hiệu phân tích liên kết với $s(t)$ và $\\operatorname{Re}\\{\\cdot\\}$ là phép lấy phần thực của một số phức.</p>
<h4>Biểu đồ mắt và xác suất lỗi bit của 2-PSK</h4>
<p>Tại bộ thu, chúng ta có thể quan sát biểu đồ mắt của tín hiệu giải điều chế 2-PSK sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$ như trong Hình 11.8.</p>
<p><i>Hình 11.8: Biểu đồ mắt của điều chế 2-PSK sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$.</i></p>
<p>Biểu đồ mắt của tín hiệu 2-PSK sau lọc RRC với hệ số cuốn $\\alpha = 0.5$ cho thấy độ mở mắt lớn tại giữa mỗi chu kỳ ký hiệu, đảm bảo vùng lấy mẫu an toàn và xác suất lỗi bit thấp. Các mức tín hiệu chuẩn hóa $\\pm 1$ được phân tách rõ ràng, trong khi sườn xung tương đối thoải phản ánh sự cân bằng giữa băng thông và khả năng chống nhiễu. Do đặc tính Nyquist của lọc RRC, nhiễu liên ký hiệu gần như bị triệt tại thời điểm lấy mẫu, đảm bảo tín hiệu thu tối ưu trong môi trường AWGN. Về xác suất lỗi bit (BER), như chúng ta đã phân tích, 2-PSK và 2-ASK là tương đồng, nghĩa là</p>
$$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\tag{11.25}$$
<p>Do đó 2-ASK và 2-PSK là hai tên gọi khác nhau của một loại điều chế.</p>`,
      svg: null
    },
    {
      heading: "11.2 Điều chế cầu phương (quadrature modulation)",
      bodyHtml: `<p>Điều chế cầu phương là kỹ thuật điều chế trong đó tín hiệu được biểu diễn bằng hai thành phần trực giao về pha, gồm thành phần đồng pha (in-phase, I) và thành phần vuông pha (quadrature, Q). Xét trên một biểu đồ chòm sao điều chế hai chiều $d = 2$ bao gồm hai véc-tơ cơ sở được biểu diễn dưới các hàm số điều hòa $\\sin$ và $\\cos$ như sau</p>
$$\\begin{aligned} b_1(t) &= p(t)\\cos(2\\pi f_0 t), \\\\ b_2(t) &= p(t)\\sin(2\\pi f_0 t). \\end{aligned} \\tag{11.26}$$
<p>Khi chiếu tín hiệu lên các véc-tơ cơ sở, mỗi điểm tương ứng gồm hai thành phần thực biểu diễn một tín hiệu trong không gian tín hiệu $\\mathcal{S}$. Về mặt toán học, điểm $\\mathbf{s}_i = (\\alpha_i, \\beta_i)$ tương ứng với biểu diễn của tín hiệu</p>
$$s_i(t) = \\alpha_i b_1(t) + \\beta_i b_2(t), \\tag{11.27}$$
<p>trong không gian tín hiệu $\\mathcal{S}$; chúng ta có mối quan hệ giữa dạng liên tục và rời rạc của tín hiệu $s_i(t) \\leftrightarrow \\mathbf{s}_i$. Do đó, chúng ta có thể coi chùm tín hiệu rời rạc $\\mathcal{M}$ là một tập các điểm tín hiệu trên chòm sao điều chế $\\mathcal{M} = \\{\\mathbf{s}_1, \\mathbf{s}_2, \\dots, \\mathbf{s}_m\\}$. Với đầu vào bộ phát là tín hiệu số gồm các véc-tơ nhị phân $\\mathbf{v}_T[n]$, trong đó mỗi phần tử có độ dài tín hiệu là $T$, ta thực hiện ánh xạ $\\mathbf{v}_T[n]$ tới véc-tơ $\\mathbf{s}_T[n] = (\\alpha[n], \\beta[n]) \\in \\mathcal{M}$ tương ứng. Kết quả, chúng ta thu được dạng sóng truyền $s(t)$ cho chuỗi dữ liệu đầu vào như sau</p>
$$s(t) = \\sum_{n=-\\infty}^{\\infty} \\alpha[n] b_1(t - nT) + \\sum_{n=-\\infty}^{\\infty} \\beta[n] b_2(t - nT) = a(t) + b(t), \\tag{11.28}$$
<p>với $a(t) = \\sum_{n=-\\infty}^{\\infty} \\alpha[n] b_1(t - nT)$ và $b(t) = \\sum_{n=-\\infty}^{\\infty} \\beta[n] b_2(t - nT)$. Do đó, chúng ta có thể xác định mật độ phổ công suất $G_s(f)$ của tín hiệu điều chế $s(t)$ thông qua tổng mật độ phổ công suất $G_a(f), G_b(f)$ của tín hiệu $a(t)$ và $b(t)$. Bởi vì $a(t) = \\sum_n \\alpha[n] b_1(t - nT)$, hàm mật độ phổ công suất của $a(t)$ biểu diễn như sau</p>
$$G_a(f) = \\frac{S_\\alpha(f)|B_1(f)|^2}{T}, \\tag{11.29}$$
<p>với $B_1(f)$ là biến đổi Fourier của tín hiệu $b_1(t)$. Chúng ta có thể giả thiết rằng chuỗi $\\alpha[n]$ có các tính chất sau: đây là chuỗi các biến ngẫu nhiên có tính chất dừng; các biến ngẫu nhiên $\\alpha[n]$ độc lập thống kê; và có giá trị trung bình $\\mu_\\alpha = 0$ và phương sai $\\sigma_\\alpha^2$. Khi đó, phổ $S_\\alpha(f) = \\sigma_\\alpha^2$ và hàm mật độ phổ công suất $G_a(f)$ được tính</p>
$$G_a(f) = \\frac{\\sigma_\\alpha^2}{T}|B_1(f)|^2. \\tag{11.30}$$
<p>Tiếp theo, chúng ta thực hiện tính phổ tín hiệu $B_1(f)$ bằng cách sử dụng biến đổi</p>
$$b_1(t) = p(t)\\cos(2\\pi f_0 t) = \\frac{p(t)}{2}\\bigl(\\exp(j2\\pi f_0 t) + \\exp(-j2\\pi f_0 t)\\bigr). \\tag{11.31}$$
<p>Do đó, chúng ta có biến đổi Fourier của $b_1(t)$ như sau</p>
$$B_1(f) = \\mathcal{F}\\left\\{\\frac{p(t)}{2}\\bigl(\\exp(j2\\pi f_0 t) + \\exp(-j2\\pi f_0 t)\\bigr)\\right\\} = \\frac{1}{2}\\bigl(P(f - f_0) + P(f + f_0)\\bigr), \\tag{11.32}$$
<p>trong đó $P(f)$ là biến đổi Fourier của bộ lọc thông thấp lý tưởng $p(t)$. Sử dụng (11.32), chúng ta đạt được công suất phổ theo tần số được biểu diễn như sau</p>
$$|B_1(f)|^2 = \\frac{1}{4}\\Bigl(|P(f - f_0)|^2 + |P(f + f_0)|^2 + 2\\operatorname{Re}\\bigl(P(f - f_0)P^*(f + f_0)\\bigr)\\Bigr), \\tag{11.33}$$
<p>với $P^*(f)$ là liên hợp phức của $P(f)$. Chúng ta tiếp tục có thể giả thiết rằng $f_0$ hoặc $p(t)$ được chọn sao cho $\\operatorname{Re}\\{P(f - f_0)P^*(f + f_0)\\} = 0,\\; \\forall f$. Khi đó, mật độ phổ công suất của tín hiệu $a(t)$ được biểu diễn</p>
$$G_a(f) = \\frac{\\sigma_\\alpha^2}{T}|B_1(f)|^2 = \\underbrace{\\frac{\\sigma_\\alpha^2}{4T}}_{=\\,x\\,\\in\\,\\mathbb{R}}\\bigl(|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr). \\tag{11.34}$$
<p>Do đó, nếu $a(t) = \\sum_n \\alpha[n] b_1(t - nT) = \\left(\\sum_n \\alpha[n] p(t - nT)\\right)\\cos(2\\pi f_0 t)$, hàm mật độ phổ công suất $G_a(f)$ có thể viết lại như sau</p>
$$G_a(f) = x\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr], \\quad x \\in \\mathbb{R}. \\tag{11.35}$$
<p>Tương tự, ta có thể tính được mật độ phổ công suất $G_b(f)$ của tín hiệu $b(t)$ được biểu diễn</p>
$$G_b(f) = \\frac{\\sigma_\\beta^2}{T}|B_2(f)|^2, \\tag{11.36}$$
<p>với $B_2(f)$ là phổ của $b_2(t)$. Thực hiện biến đổi Fourier tín hiệu $b_2(t) = p(t)\\sin(2\\pi f_0 t) = p(t)(\\exp(j2\\pi f_0 t) - \\exp(-j2\\pi f_0 t))/(2j)$, chúng ta đạt được (giáo trình viết rút gọn hệ số $1/2$)</p>
$$B_2(f) = \\frac{1}{2j}\\bigl(P(f - f_0) - P(f + f_0)\\bigr). \\tag{11.37}$$
<p>Do đó, hàm mật độ phổ công suất của tín hiệu $b(t)$ được định nghĩa như sau</p>
$$G_b(f) = \\underbrace{\\frac{\\sigma_\\beta^2}{4T}}_{y\\,\\in\\,\\mathbb{R}}\\bigl(|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr). \\tag{11.38}$$
<p>Vậy, nếu $b(t) = \\sum_n \\beta[n] b_2(t - nT) = \\left(\\sum_n \\beta[n] p(t - nT)\\right)\\sin(2\\pi f_0 t)$, chúng ta có được mật độ phổ công suất của tín hiệu</p>
$$G_b(f) = y\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr], \\quad y \\in \\mathbb{R}. \\tag{11.39}$$
<p>Với $s(t) = a(t) + b(t)$, có thể chứng minh được rằng mật độ phổ công suất của tín hiệu $s(t)$ như sau</p>
$$G_s(f) = G_a(f) + G_b(f), \\tag{11.40}$$
<p>với $G_s(f) = z\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr],\\; z \\in \\mathbb{R}$. Do đó hàm mật độ phổ công suất $G_a$, $G_b$ và $G_s$ đều có chung hình dáng trên miền tần số như minh họa Hình 11.9. Bên cạnh đó, hàm mật độ phổ công suất của tín hiệu $s(t)$ chỉ phụ thuộc vào giá trị của $|P(f)|^2$.</p>
<p><i>Hình 11.9: Hình dạng chung của các mật độ phổ công suất $G_a(f)$, $G_b(f)$, $G_s(f)$.</i></p>
<h4>Thành phần I/Q</h4>
<p>Bây giờ chúng ta biểu diễn tín hiệu điều chế thông qua hai thành phần trực giao về pha. Chúng ta phân tích dạng sóng truyền như sau</p>
$$\\begin{aligned} s(t) &= a(t) + b(t) \\\\ &= \\sum_n \\alpha[n] b_1(t - nT) + \\sum_n \\beta[n] b_2(t - nT) \\\\ &= \\underbrace{\\left[\\sum_n \\alpha[n] p(t - nT)\\right]}_{i(t)}\\cos(2\\pi f_0 t) + \\underbrace{\\left[\\sum_n \\beta[n] p(t - nT)\\right]}_{q(t)}\\sin(2\\pi f_0 t) \\\\ &= [i(t)]\\cos(2\\pi f_0 t) + [q(t)]\\sin(2\\pi f_0 t), \\end{aligned} \\tag{11.41}$$
<p>với $i(t) = \\sum_n \\alpha[n] p(t - nT)$ là thành phần I (cùng pha) và $q(t) = \\sum_n \\beta[n] p(t - nT)$ ứng với thành phần Q (vuông pha). Do hai hàm điều hòa $\\cos$ và $\\sin$ trực giao, chúng ta xây dựng đường bao phức (complex envelope) từ $i(t)$ và $q(t)$ như sau</p>
$$\\tilde{s}(t) = i(t) - j q(t), \\tag{11.42}$$
<p>với $j^2 = -1$ là số phức đơn vị. Chúng ta xây dựng $\\tilde{s}(t)$ theo dạng sóng truyền như trong Bổ đề 11.1.</p>
<div class="th-thm">
<b>Bổ đề 11.1.</b> Trong miền rời rạc, nếu hệ số phức (complex symbol) biểu diễn $\\gamma[n] = \\alpha[n] - j\\beta[n]$, sau đó đường bao phức có thể được biểu diễn dưới dạng
$$\\tilde{s}(t) = \\sum_{n=-\\infty}^{\\infty} \\gamma[n] p(t - nT). \\tag{11.43}$$
<p><b>Chứng minh.</b> Sử dụng công thức đường bao phức trong (11.42), chúng ta có</p>
$$\\tilde{s}(t) \\stackrel{(a)}{=} \\sum_n \\alpha[n] p(t - nT) - j\\sum_n \\beta[n] p(t - nT) \\stackrel{(b)}{=} \\sum_n \\underbrace{(\\alpha[n] - j\\beta[n])}_{\\gamma[n]} p(t - nT), \\tag{11.44}$$
<p>với $(a)$ đạt được do định nghĩa của $i(t)$ và $q(t)$; $(b)$ đạt được do tính chất kết hợp. Sử dụng định nghĩa của $\\gamma[n]$, chúng ta có kết quả như trong bổ đề.</p>
</div>
<p>Từ kết quả trong Bổ đề 11.1, chùm tín hiệu rời rạc có thể được biểu diễn bằng một tập các số phức như sau $\\mathcal{M} = \\{\\gamma_i = \\alpha_i - j\\beta_i\\}_{i=1}^{m}$. Bây giờ chúng ta xây dựng mối quan hệ giữa dạng sóng truyền $s(t)$ và đường bao phức $\\tilde{s}(t)$ như trong Định lý 11.1.</p>
<div class="th-thm">
<b>Định lý 11.1.</b> Nếu $\\dot{s}(t) = \\tilde{s}(t)\\exp(j2\\pi f_0 t) = \\left(\\sum_n \\gamma[n] p(t - nT)\\right)\\exp(j2\\pi f_0 t)$, thì dạng sóng truyền $s(t)$ chính là phần thực của tín hiệu phức hợp $\\dot{s}(t)$ như sau
$$s(t) = \\operatorname{Re}\\{\\dot{s}(t)\\} = \\operatorname{Re}\\bigl\\{\\tilde{s}(t)\\exp(j2\\pi f_0 t)\\bigr\\}. \\tag{11.45}$$
<p><b>Chứng minh.</b> Sử dụng định nghĩa của $\\dot{s}(t)$ trong định lý và đường bao phức $\\tilde{s}(t)$ trong bổ đề, chúng ta có</p>
$$\\begin{aligned} \\operatorname{Re}\\{\\dot{s}(t)\\} &= \\operatorname{Re}\\bigl\\{\\tilde{s}(t)\\exp(j2\\pi f_0 t)\\bigr\\} \\\\ &= \\operatorname{Re}\\left\\{\\sum_{n=-\\infty}^{\\infty} \\gamma[n] p(t - nT)\\exp(j2\\pi f_0 t)\\right\\} \\\\ &\\stackrel{(a)}{=} \\operatorname{Re}\\left\\{\\sum_{n=-\\infty}^{\\infty} (\\alpha[n] - j\\beta[n]) p(t - nT)\\exp(j2\\pi f_0 t)\\right\\} \\\\ &\\stackrel{(b)}{=} \\operatorname{Re}\\left\\{\\sum_{n=-\\infty}^{\\infty} (\\alpha[n] - j\\beta[n]) p(t - nT)\\cos(2\\pi f_0 t) + \\sum_{n=-\\infty}^{\\infty} (\\alpha[n] - j\\beta[n]) p(t - nT) j\\sin(2\\pi f_0 t)\\right\\} \\\\ &= \\sum_{n=-\\infty}^{\\infty} \\alpha[n] p(t - nT)\\cos(2\\pi f_0 t) + \\sum_{n=-\\infty}^{\\infty} \\beta[n] p(t - nT)\\sin(2\\pi f_0 t) \\\\ &= s(t), \\end{aligned} \\tag{11.46}$$
<p>với $(a)$ đạt được sử dụng định nghĩa $\\gamma[n]$; và $(b)$ sử dụng công thức Euler. Do đó, chúng ta có kết quả như trong định lý.</p>
</div>
<p>Nhờ đặc tính trực giao, phương pháp điều chế cầu phương cho phép truyền đồng thời hai luồng dữ liệu độc lập trên cùng một dải tần, từ đó nâng cao hiệu quả sử dụng băng thông và tăng gấp đôi lượng thông tin truyền so với điều chế chỉ sử dụng một sóng mang đơn pha. Việc tách hai thành phần I và Q tại máy thu được thực hiện dễ dàng thông qua nhân với sóng mang $\\cos$ và $\\sin$, kết hợp với lọc thông thấp, cho phép xử lý song song và giảm nhiễu xuyên kênh. Hơn nữa, dữ liệu I/Q có thể xử lý trực tiếp trong miền số, hỗ trợ hiệu chỉnh méo, cân bằng kênh và bù dịch pha, giúp điều chế cầu phương phù hợp với các hệ thống vô tuyến định nghĩa bằng phần mềm. Nhờ tính linh hoạt này, điều chế cầu phương cũng dễ dàng tích hợp với các công nghệ tiên tiến.</p>`,
      svg: null
    },
    {
      heading: "11.3 Điều chế 4-PSK",
      bodyHtml: `<p>Điều chế 4-PSK có những tính chất sau đây: điều chế thông dải, không gian tín hiệu hai chiều với các tín hiệu cơ sở $p(t)\\cos(2\\pi f_0 t)$ và $p(t)\\sin(2\\pi f_0 t)$, chùm tín hiệu bao gồm bốn tín hiệu cách đều nhau trên một vòng tròn (do cùng biên độ, chỉ sai khác nhau về pha), và thông tin dữ liệu biểu diễn bằng pha của các tín hiệu chuẩn. Chúng ta xem xét chùm tín hiệu của điều chế 4-PSK được định nghĩa như sau</p>
$$\\mathcal{M} = \\{s_1(t) = A p(t)\\cos(2\\pi f_0 t),\\; s_2(t) = A p(t)\\sin(2\\pi f_0 t),\\; s_3(t) = -A p(t)\\cos(2\\pi f_0 t),\\; s_4(t) = -A p(t)\\sin(2\\pi f_0 t)\\}, \\tag{11.47}$$
<p>trong đó $A$ là biên độ của tín hiệu, $p(t)$ là một hàm bao định hình tín hiệu, và $f_0$ là tần số dao động. Chúng ta có thể viết lại chùm tín hiệu như sau</p>
$$\\mathcal{M} = \\begin{cases} s_1(t) = A p(t)\\cos(2\\pi f_0 t), \\\\ s_2(t) = A p(t)\\sin(2\\pi f_0 t) = A p(t)\\cos\\left(2\\pi f_0 t - \\dfrac{\\pi}{2}\\right), \\\\ s_3(t) = -A p(t)\\cos(2\\pi f_0 t) = A p(t)\\cos(2\\pi f_0 t - \\pi), \\\\ s_4(t) = -A p(t)\\sin(2\\pi f_0 t) = A p(t)\\cos\\left(2\\pi f_0 t - \\dfrac{3\\pi}{2}\\right), \\end{cases} \\tag{11.48}$$
<p>thì thông tin dữ liệu sẽ được biểu diễn thông qua thay đổi pha của tín hiệu. Viết (11.48) dưới dạng tổng quát, chúng ta định nghĩa chùm tín hiệu của điều chế 4-PSK như sau</p>
$$\\mathcal{M} = \\{s_i(t) = A p(t)\\cos(2\\pi f_0 t - \\varphi_i)\\}_{i=1}^{4}, \\quad \\varphi_i = (i - 1)\\frac{\\pi}{2}. \\tag{11.49}$$
<p>Nếu chúng ta chọn hai véc-tơ cơ sở trực chuẩn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$ và $b_2(t) = p(t)\\sin(2\\pi f_0 t)$, chùm tín hiệu dạng rời rạc được biểu diễn như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_1 = (A, 0),\\; \\mathbf{s}_2 = (0, A),\\; \\mathbf{s}_3 = (-A, 0),\\; \\mathbf{s}_4 = (0, -A)\\} \\subseteq \\mathbb{R}^2. \\tag{11.50}$$
<p>Chùm tín hiệu xem xét trong (11.48) có pha cách nhau $90^\\circ$ bao gồm $\\{0, \\pi/2, \\pi, 3\\pi/2\\}$. Chúng ta có thể định nghĩa điều chế 4-PSK với chùm tín hiệu có pha ban đầu bất kỳ như sau</p>
$$\\mathcal{M} = \\{s_i(t) = A p(t)\\cos(2\\pi f_0 t - \\varphi_i)\\}_{i=1}^{4}, \\quad \\varphi_i = \\Phi + (i - 1)\\frac{\\pi}{2}. \\tag{11.51}$$
<p>Nếu chúng ta tương tự chọn hai véc-tơ trực chuẩn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$ và $b_2(t) = p(t)\\sin(2\\pi f_0 t)$, chùm tín hiệu rời rạc $\\mathcal{M} \\subseteq \\mathbb{R}^2$ có thể được định nghĩa như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_i = (\\alpha_i, \\beta_i)\\}_{i=1}^{4}, \\quad \\alpha_i = A\\cos\\varphi_i,\\; \\beta_i = A\\sin\\varphi_i,\\; \\varphi_i = \\Phi + (i - 1)\\frac{\\pi}{2}. \\tag{11.52}$$
<details class="th-ex" open>
<summary>Ví dụ 11.2 — Chùm tín hiệu 4-PSK với pha ban đầu Φ = 0 và Φ = π/4</summary>
<div class="th-ex-body">
<p>Với pha ban đầu $\\Phi = 0$, chùm tín hiệu rời rạc định nghĩa như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_1 = (A, 0),\\; \\mathbf{s}_2 = (0, A),\\; \\mathbf{s}_3 = (-A, 0),\\; \\mathbf{s}_4 = (0, -A)\\} \\subseteq \\mathbb{R}^2. \\tag{11.53}$$
<p>Biểu diễn từ đó thu được dạng biểu diễn của chùm tín hiệu rời rạc $\\mathcal{M} \\subseteq \\mathbb{R}^2$ phụ thuộc vào pha tín hiệu như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_i = (\\alpha_i, \\beta_i)\\}_{i=1}^{4}, \\quad \\alpha_i = A\\cos\\varphi_i,\\; \\beta_i = A\\sin\\varphi_i,\\; \\varphi_i = (i - 1)\\frac{\\pi}{2}, \\tag{11.54}$$
<p>với $\\varphi_i \\in \\{0, \\pi/2, \\pi, 3\\pi/2\\}$. Nếu pha ban đầu $\\Phi = \\pi/4$, chúng ta định nghĩa chùm tín hiệu rời rạc $\\mathcal{M} \\subseteq \\mathbb{R}^2$ như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_1 = (-\\alpha, -\\alpha),\\; \\mathbf{s}_2 = (+\\alpha, -\\alpha),\\; \\mathbf{s}_3 = (+\\alpha, +\\alpha),\\; \\mathbf{s}_4 = (-\\alpha, +\\alpha)\\}. \\tag{11.55}$$
<p>Biểu diễn từ đó thu được dạng biểu diễn của chùm tín hiệu rời rạc $\\mathcal{M} \\subseteq \\mathbb{R}^2$ phụ thuộc vào pha tín hiệu như sau</p>
$$\\mathcal{M} = \\{\\mathbf{s}_i = (\\alpha_i, \\beta_i)\\}_{i=1}^{4}, \\quad \\alpha_i = A\\cos\\varphi_i,\\; \\beta_i = A\\sin\\varphi_i,\\; \\varphi_i = \\frac{\\pi}{4} + (i - 1)\\frac{\\pi}{2}, \\tag{11.56}$$
<p>với $\\varphi_i \\in \\{\\pi/4, 3\\pi/4, 5\\pi/4, 7\\pi/4\\}$.</p>
</div>
</details>
<h4>Gán nhãn nhị phân</h4>
<p>Gán nhãn Gray là một phương pháp mã hóa nhị phân đặc biệt trong đó hai mã liên tiếp chỉ khác nhau một bit. Đây là một dạng mã hóa nhằm giảm thiểu lỗi khi chuyển đổi giữa các giá trị liên tiếp. Đối với điều chế 4-PSK, gán nhãn nhị phân theo phương pháp Gray được mô tả như sau</p>
$$\\begin{aligned} e : \\mathcal{H}_2 &\\leftrightarrow \\mathcal{M} \\\\ \\mathbf{v}_0 = (00) &\\leftrightarrow \\mathbf{s}_0 = (A, 0) \\\\ \\mathbf{v}_1 = (01) &\\leftrightarrow \\mathbf{s}_1 = (0, A) \\\\ \\mathbf{v}_2 = (11) &\\leftrightarrow \\mathbf{s}_2 = (-A, 0) \\\\ \\mathbf{v}_3 = (10) &\\leftrightarrow \\mathbf{s}_3 = (0, -A), \\end{aligned} \\tag{11.57}$$
<p>và được minh họa như trong Hình 11.10 (lưu ý bản gốc giáo trình in nhầm $\\mathbf{v}_2 = (10)$ thay vì $\\mathbf{v}_3 = (10)$). Chúng ta quan sát thấy các tín hiệu trên chòm sao điều chế nằm trên cùng một đường tròn, chỉ sai khác về pha.</p>
<p><i>Hình 11.10: Phương pháp gán nhãn Gray tạo chòm sao điều chế 4-PSK (00, 01, 11, 10).</i></p>
<h4>Dạng sóng truyền và tín hiệu phân tích</h4>
<p>Điều chế 4-PSK có số mức điều chế $m = 4$, do đó chỉ số điều chế $k = \\log_2 m = 2$ nghĩa là mỗi ký hiệu bao gồm hai bit. Dạng sóng truyền $s(t)$ của điều chế 4-PSK được mô tả bằng biểu thức</p>
$$s(t) = \\left(\\sum_{n=-\\infty}^{\\infty} \\alpha[n] p(t - nT)\\right)\\cos(2\\pi f_0 t) + \\left(\\sum_{n=-\\infty}^{\\infty} \\beta[n] p(t - nT)\\right)\\sin(2\\pi f_0 t) = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t), \\tag{11.58}$$
<p>với $i(t) = \\sum_n \\alpha[n] p(t - nT)$ là tín hiệu cùng pha và $q(t) = \\sum_n \\beta[n] p(t - nT)$ là tín hiệu vuông pha. Trong trường hợp $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$, chúng ta có dạng sóng truyền minh họa như Hình 11.11.</p>
<p><i>Hình 11.11: Dạng sóng truyền của chuỗi bit nhị phân $\\mathbf{u}_T = (11010010)$ sử dụng điều chế 4-PSK.</i></p>
<p><b>Tín hiệu phân tích:</b> Từ $i(t) = \\sum_{n=-\\infty}^{\\infty} \\alpha[n] p(t - nT)$ và $q(t) = \\sum_{n=-\\infty}^{\\infty} \\beta[n] p(t - nT)$, chúng ta giới thiệu tín hiệu $\\tilde{s}(t)$ như sau</p>
$$\\tilde{s}(t) = i(t) - j q(t) = \\sum_{n=-\\infty}^{\\infty} \\gamma[n] p(t - nT), \\tag{11.59}$$
<p>với $\\gamma[n] = \\alpha[n] - j\\beta[n]$. Đặt $\\dot{s}(t) = \\tilde{s}(t)\\exp(j2\\pi f_0 t)$, chúng ta có mối quan hệ sau</p>
$$s(t) = \\operatorname{Re}\\{\\dot{s}(t)\\} = \\operatorname{Re}\\bigl\\{\\tilde{s}(t) e^{j2\\pi f_0 t}\\bigr\\}, \\tag{11.60}$$
<p>với $\\operatorname{Re}\\{\\cdot\\}$ là hàm lấy phần thực của số phức. Từ đó chúng ta có thể biểu diễn chùm tín hiệu rời rạc trong miền phức như sau</p>
$$\\mathcal{M} = \\{s_1 = a - ja,\\; s_2 = -a - ja,\\; s_3 = -a + ja,\\; s_4 = a + ja\\}. \\tag{11.61}$$
<h4>Băng thông và hiệu quả sử dụng phổ</h4>
<p>Từ dạng sóng truyền $s(t)$ biểu diễn trong (11.58), chúng ta có hàm mật độ phổ công suất $G_s(f)$ của tín hiệu điều chế 4-PSK như sau</p>
$$G_s(f) = z\\bigl(|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr), \\quad z \\in \\mathbb{R}, \\tag{11.62}$$
<p>với lưu ý là mỗi thành phần $\\alpha[n]$ và $\\beta[n]$ đều có chu kỳ $T = 2T_b$. Nếu hệ thống sử dụng bộ lọc thông thấp lý tưởng, băng thông của tín hiệu sẽ là</p>
$$B_{id} = R = \\frac{R_b}{2} \\;\\text{[Hz]}, \\tag{11.63}$$
<p>và do đó hiệu quả sử dụng phổ trong trường hợp lọc thông thấp lý tưởng</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = 2 \\;\\text{[bps/Hz]}. \\tag{11.64}$$
<p>Nếu hệ thống sử dụng bộ lọc thông thấp không lý tưởng (ví dụ như bộ lọc RRC với hệ số cuốn $\\alpha$) thì băng thông của tín hiệu được định nghĩa như sau</p>
$$B = R(1 + \\alpha) = \\frac{R_b}{2}(1 + \\alpha) \\;\\text{[Hz]}, \\tag{11.65}$$
<p>và hiệu quả sử dụng phổ của điều chế 4-PSK trong trường hợp bộ lọc RRC như sau</p>
$$\\eta = \\frac{R_b}{B} = \\frac{2}{1 + \\alpha} \\;\\text{[bps/Hz]}, \\tag{11.66}$$
<p>với hệ số $1 + \\alpha$ cho thấy hiệu suất thấp hơn trường hợp lọc thông thấp lý tưởng.</p>
<h4>Bộ điều chế và giải điều chế 4-PSK</h4>
<p><i>Hình 11.12: Sơ đồ điều chế 4-PSK.</i></p>
<p><b>Bộ điều chế 4-PSK:</b> được minh họa ở Hình 11.12. Bộ điều chế hoạt động bắt đầu từ việc nhận dữ liệu nhị phân $u_T[i]$ từ nguồn phát. Dữ liệu này trước tiên được đưa qua một khối xử lý để tạo ra chuỗi ký hiệu số $y_T[i]$. Trong quá trình mã hóa, chuỗi bit đầu vào được nhóm lại, với sơ đồ điều chế 4-PSK, cứ mỗi hai bit liên tiếp sẽ được gộp thành một nhóm, mỗi nhóm đại diện cho một ký hiệu (symbol) duy nhất. Sau đó, bộ điều chế sẽ tách hai bit trong một nhóm thành hai thành phần riêng biệt: thành phần đồng pha (in-phase) ký hiệu $\\alpha[n]$ và thành phần vuông pha (quadrature) ký hiệu $\\beta[n]$. Hai thành phần này lần lượt được đưa qua các bộ lọc tạo xung $p(t)$ để định dạng tín hiệu. Thành phần đồng pha $\\alpha[n]$ sau khi lọc được nhân với sóng mang dạng $\\cos(2\\pi f_0 t)$, trong khi thành phần vuông pha $\\beta[n]$ được nhân với sóng mang $\\sin(2\\pi f_0 t)$ - được tạo ra từ sóng $\\cos(2\\pi f_0 t)$ thông qua một khối dịch pha $90^\\circ$. Hai tín hiệu kết quả lần lượt là $i(t)$ và $q(t)$ sẽ được cộng lại để tạo ra tín hiệu băng tần hỗn hợp $s(t)$. Cuối cùng, tín hiệu $s(t)$ đi qua bộ lọc thông dải để loại bỏ các thành phần tần số không mong muốn, đảm bảo chỉ giữ lại thành phần phổ chính xác của tín hiệu 4-PSK trước khi truyền ra kênh.</p>
<p><i>Hình 11.13: Sơ đồ giải điều chế 4-PSK (Đồng bộ sóng mang, dịch pha $90^\\circ$, Đồng bộ ký hiệu, Tiêu chuẩn ML).</i></p>
<p><b>Bộ giải điều chế 4-PSK:</b> được minh họa ở Hình 11.13. Hệ thống giải điều chế hoạt động như sau: tín hiệu sau khi đi qua kênh truyền sẽ chứa cả thành phần mong muốn và nhiễu. Để loại bỏ các thành phần không cần thiết, tín hiệu này trước tiên được đưa qua bộ lọc thông dải nhằm giới hạn phổ về dải tần chứa tín hiệu 4-PSK. Sau đó, tín hiệu đã lọc được chia thành hai nhánh để tách riêng hai thành phần trực giao. Ở nhánh thứ nhất, tín hiệu được nhân với sóng mang $\\cos(2\\pi f_0 t)$ thu được từ khối đồng bộ sóng mang, trong khi ở nhánh thứ hai, tín hiệu được nhân với $\\sin(2\\pi f_0 t)$. Hai tín hiệu kết quả sau nhân lần lượt được đưa qua các bộ lọc phối hợp $p(t)$ để khôi phục dạng xung và tối đa hóa tỉ số tín hiệu trên nhiễu (SNR). Tiếp đó, khối đồng bộ ký hiệu xác định chính xác thời điểm lấy mẫu tối ưu $t_0 + nT$, từ đó thu được các giá trị mẫu $\\rho_1[n]$ và $\\rho_2[n]$, tương ứng với hình chiếu của tín hiệu trên hai trục trực giao của chòm sao 4-PSK. Các giá trị này được đưa vào bộ ra quyết định dựa trên tiêu chuẩn cực đại khả năng (Maximum Likelihood Criterion) để xác định ký hiệu đã truyền. Cuối cùng, chuỗi ký hiệu được ánh xạ ngược thành chuỗi bit nhị phân và kết hợp dòng bit để khôi phục lại chính xác chuỗi dữ liệu nhị phân $u_R[i]$ tại đầu ra máy thu.</p>
<h4>Biểu đồ mắt của 4-PSK</h4>
<p>Biểu đồ mắt của điều chế 4-PSK với bộ lọc RRC có hệ số cuốn $\\alpha = 0.5$ được minh họa trong Hình 11.14.</p>
<p><i>Hình 11.14: Biểu đồ mắt của kênh I và kênh Q trong điều chế 4-PSK.</i></p>
<p>Biểu đồ mắt thể hiện ở hình trên mô tả đặc tính tín hiệu sau quá trình giải điều chế 4-PSK tại hai kênh trực giao: kênh đồng pha (I) và kênh vuông pha (Q). Trục hoành biểu diễn thời gian chuẩn hóa theo chu kỳ ký hiệu $T$ (ký hiệu $t/T$), trong khi trục tung biểu diễn biên độ tín hiệu. Mỗi đường cong màu xanh đại diện cho dạng sóng của tín hiệu đã giải điều chế khi quan sát nhiều chuỗi ký hiệu khác nhau. Ở cả hai kênh I và Q, ta nhận thấy cấu trúc mắt được mở rộng và cân xứng, với các điểm giao nhau tập trung tại các thời điểm lấy mẫu tối ưu ($t = nT$, với $n$ nguyên). Độ mở lớn của biểu đồ mắt tại thời điểm lấy mẫu cho thấy tỷ lệ lỗi bit (BER) thấp và khả năng khôi phục dữ liệu cao. Các đường cong bao quanh thể hiện ảnh hưởng của nhiễu và can nhiễu liên ký hiệu. Khi hệ thống được đồng bộ tốt và bộ lọc phối hợp được thiết kế chuẩn, biên dạng mắt ở cả hai kênh sẽ gần như giống nhau, phản ánh sự cân bằng công suất giữa thành phần I và Q của tín hiệu 4-PSK. Việc quan sát đồng thời biểu đồ mắt của hai kênh I và Q cho phép đánh giá chất lượng giải điều chế, khả năng đồng bộ thời gian, cũng như mức độ méo và nhiễu của hệ thống. Trong điều kiện lý tưởng, hai biểu đồ mắt sẽ đối xứng và mở rộng tối đa, bảo đảm xác suất nhận đúng ký hiệu cao.</p>
<h4>Mối quan hệ điều chế 4-PSK và điều chế 2-PSK</h4>
<p>Chúng ta có thể xem xét điều chế 4-PSK là tích Đề-các của hai điều chế 2-PSK theo hai trục trực giao như minh họa Hình 11.15. Chòm sao 4-PSK gồm bốn điểm đặt trên hai trục trực giao I và Q. Các điểm có toạ độ $(\\pm A, \\pm A)$, tức biên độ thành phần đồng pha và vuông pha đều nhận một trong hai mức $\\pm A$. Vì thế năng lượng ký hiệu là $E_s = I^2 + Q^2 = 2A^2$; khi chuẩn hoá $E_s = 1$ thì $A = 1/\\sqrt{2}$ và bốn điểm nằm trên một vòng tròn bán kính $\\sqrt{E_s} = 1$ tại các góc $\\{45^\\circ, 135^\\circ, -135^\\circ, -45^\\circ\\}$. Các hình bên cho thấy phép chiếu 1-chiều của chòm sao lên từng trục: trên trục I chỉ còn hai mức $\\pm A$ (một sơ đồ 2-PSK), và tương tự trên trục Q. Điều này phản ánh thực tế: 4-PSK có thể xem như hai kênh BPSK độc lập chạy song song, mỗi kênh mang một bit. Ranh giới quyết định tối ưu trong kênh AWGN là hai đường $I = 0$ và $Q = 0$ (trục tung và trục hoành), chia mặt phẳng thành bốn phần tư; mỗi phần tư ứng với một ký hiệu. Với ánh xạ Gray điển hình, bốn điểm $(\\pm A, \\pm A)$ được gán bốn cặp bit sao cho hai điểm kề nhau chỉ khác một bit, giúp giảm BER ở SNR trung bình-cao. Khoảng cách Euclid gần nhất giữa hai điểm kề là $d_{\\min} = 2A$; đây là tham số hình học ảnh hưởng đến xác suất lỗi khôi phục tín hiệu, khoảng cách càng lớn thì mắt càng mở (trong biểu đồ mắt) và xác suất lỗi càng nhỏ. Tóm lại, hình vẽ minh hoạ trực quan ba khía cạnh cốt lõi của 4-PSK: (i) bốn điểm chòm sao đối xứng quanh gốc; (ii) phép tách/chiếu thành hai 2-PSK trên I và Q; và (iii) ranh giới quyết định đơn giản theo dấu của kênh I và kênh Q. Điều này cũng đúng với nhãn nhị phân Gray (bit đầu tiên là thành phần I, bit thứ hai là thành phần Q) như minh họa Hình 11.16.</p>
<p><i>Hình 11.15: Chòm sao điều chế 4-PSK phân tích theo hai cơ sở trực chuẩn.</i></p>
<p><i>Hình 11.16: Gán nhãn nhị phân trong điều chế 4-PSK theo hai cơ sở trực chuẩn.</i></p>
<p>Chúng ta lưu ý gán nhãn Gray cho điều chế 4-PSK là phương pháp ánh xạ các cặp bit nhị phân vào bốn điểm chòm sao tín hiệu sao cho các điểm kề nhau chỉ khác nhau duy nhất một bit. Trong chòm sao điều chế 4-PSK, mỗi điểm đại diện cho một pha của sóng mang, cách nhau $\\pi/2$ trên mặt phẳng I-Q. Ví dụ, bốn điểm có thể được gán nhãn lần lượt là $(00)$, $(01)$, $(11)$, và $(10)$ theo chiều quay của pha, bảo đảm rằng khi nhiễu làm tín hiệu dịch sang điểm lân cận thì chỉ gây ra sai một bit thay vì hai bit. Trong hình minh họa, các sơ đồ bên dưới và bên phải còn cho thấy các dạng điều chế đơn giản hơn như 2-PSK hoặc 2-PAM là những trường hợp đặc biệt của phương pháp gán nhãn Gray trong không gian tín hiệu hai chiều.</p>
<h4>Vùng Voronoi và xác suất lỗi của 4-PSK trong kênh AWGN</h4>
<p><i>Hình 11.17: Điều chế 4-PSK dưới ảnh hưởng của nhiễu Gaussian.</i></p>
<p>Xem xét điều chế 4-PSK dưới ảnh hưởng của kênh AWGN được minh họa như Hình 11.17. Nhiễu Gaussian độc lập theo hai trục làm mỗi ký hiệu trên chòm sao bị “nhòe” thành một phân bố chuẩn quanh kỳ vọng của nó; các lát cắt theo trục I hoặc Q cho ta các mật độ Gaussian (đường đỏ trong hình). Bộ tách sóng thu $r_I = s_I + n_I$, $r_Q = s_Q + n_Q$ và ra quyết định theo luật cực đại khả năng xảy ra (tiêu chuẩn ML) bằng cách so sánh dấu của $r_I$ và $r_Q$; biên quyết định là hai trục $I = 0$ và $Q = 0$. Tóm lại, Hình 11.17 mô tả bốn điểm chòm sao, các phân bố của tín hiệu bị ảnh hưởng bởi nhiễu Gaussian theo từng trục, và gợi ý cơ chế ra quyết định để khôi phục hai bit của mỗi ký hiệu trong điều chế 4-PSK. Để làm được điều này chúng ta minh họa vùng Voronoi của các ký hiệu như trong Hình 11.18.</p>
<p><i>Hình 11.18: Minh họa vùng Voronoi trong điều chế 4-PSK.</i></p>
<p>Trong sơ đồ điều chế 4-PSK, vùng Voronoi của một điểm trên chòm sao điều chế là tập hợp tất cả các điểm trong mặt phẳng tín hiệu (I–Q) gần điểm đó hơn bất kỳ điểm chòm sao nào khác. Các vùng này được xác định bởi các đường biên quyết định - là các đường trung trực của đoạn nối giữa hai điểm chòm sao lân cận. Cụ thể, bốn điểm trên chòm sao điều chế nằm ở bốn góc phần tư của mặt phẳng I–Q, cách nhau $\\pi/2$. Mỗi vùng Voronoi được bao quanh bởi hai đường thẳng vuông góc (một theo trục I, một theo trục Q) đi qua gốc tọa độ. Trong hình minh họa, các đường chéo hoặc các đường gạch thể hiện biên phân cách giữa vùng của một điểm với các vùng lân cận. Khi tín hiệu thu rơi vào một vùng Voronoi nào đó, bộ tách sóng sẽ quyết định rằng ký tự tương ứng với điểm chòm sao trung tâm của vùng đó đã được truyền. Việc định nghĩa vùng Voronoi là cơ sở cho giải điều chế theo tiêu chuẩn ML trong kênh AWGN, bởi vì trong không gian Euclid, quyết định chọn điểm chòm sao gần nhất tương đương với việc xác định xem điểm thu thuộc vùng Voronoi nào. Vùng Voronoi của điểm $\\mathbf{s}_k = (I_k, Q_k)$ được định nghĩa như sau</p>
$$\\mathcal{V}_k = \\bigl\\{(I, Q) \\in \\mathbb{R}^2 \\mid (I - I_k)^2 + (Q - Q_k)^2 \\le (I - I_i)^2 + (Q - Q_i)^2,\\; \\forall i \\ne k\\bigr\\}, \\tag{11.67}$$
<p>trong đó $(I, Q)$ là tọa độ của tín hiệu thu trên mặt phẳng I-Q và khoảng cách được đo theo chuẩn Euclid (lưu ý bản gốc giáo trình đánh máy nhầm thành $(I - Q_k)^2$ ở hạng tử thứ hai).</p>
<p>Bây giờ, để tính xác suất lỗi của điều chế 4-PSK qua kênh AWGN, chúng ta tách thành hai kênh 2-PSK trực giao. Mỗi ký hiệu của điều chế 4-PSK bao gồm 2 bit, do đó chúng ta có</p>
$$E_s = 2E_b. \\tag{11.68}$$
<p>Trên mỗi nhánh (I hoặc Q) ta có một 2-PSK với biên độ $\\sqrt{E_s / 2} = \\sqrt{E_b}$. Vì vậy xác suất lỗi một nhánh (cũng chính là BER của từng bit) bằng đúng kết quả 2-PSK</p>
$$\\Pr_b(e) = \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\tag{11.69}$$
<p>Tóm lại xác suất lỗi bit của điều chế 4-PSK và 2-PSK là như nhau và là xác suất lỗi trên trục I hoặc trục Q. Vậy xác suất lỗi ký hiệu (SER) của điều chế 4-PSK được tính như sau</p>
$$\\Pr_s(e) \\stackrel{(a)}{=} 1 - \\bigl(1 - \\Pr_b(e)\\bigr)^2 \\stackrel{(b)}{=} 1 - \\left(1 - \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)\\right)^2 = \\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\left(\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)\\right)^2, \\tag{11.70}$$
<p>với $(a)$ do xác suất lỗi ký hiệu xảy ra khi ít nhất một bit trong ký hiệu bị lỗi; $(b)$ đạt được nhờ vào (11.69). Sử dụng kết quả (11.70) và (11.69), chúng ta có tỉ số SER/BER như sau</p>
$$\\frac{\\text{SER}}{\\text{BER}} = \\frac{\\Pr_s(e)}{\\Pr_b(e)} = 2\\left(1 - \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)\\right). \\tag{11.71}$$
<p>Bởi vì $0 \\le \\operatorname{erfc}(x) \\le 1$ với $x \\ge 0$, do đó mối liên hệ giữa tỉ lệ lỗi bit và lỗi ký hiệu của điều chế 4-PSK như sau</p>
$$1 \\le \\frac{\\text{SER}}{\\text{BER}} \\le 2. \\tag{11.72}$$
<h4>Cấu trúc 4-PSK từ hai hệ thống 2-PSK và ứng dụng thực tiễn</h4>
<p>Với góc nhìn điều chế 4-PSK là tổng hợp của hai điều chế 2-PSK trên chòm sao điều chế, chúng ta có thể xây dựng cấu trúc của bộ điều chế và bộ giải điều chế như sau: ở bộ điều chế, thay vì cần nhóm các cặp bit tín hiệu, với góc nhìn này, tín hiệu sẽ được đưa qua bộ chuyển đổi từ nối tiếp sang song song (serial to parallel - S/P), tín hiệu sẽ đi vào liên tục và được chuyển vào những bộ điều chế 2-PSK khác nhau như Hình 11.19.</p>
<p><i>Hình 11.19: Xây dựng bộ điều chế 4-PSK từ điều chế 2-PSK (dãy $10110001$ tách thành hai nhánh $1100$ và $0101$).</i></p>
<p><i>Hình 11.20: Xây dựng bộ giải điều chế 4-PSK từ 2-PSK (hai nhánh Tiêu chuẩn ML, Đồng bộ ký hiệu, Đồng bộ sóng mang, dịch pha $90^\\circ$, bộ P/S).</i></p>
<p>Ở bộ giải điều chế, tín hiệu sẽ được quyết định là bit 0 hoặc 1 trước khi được đưa qua bộ chuyển đổi từ song song sang nối tiếp (parallel to serial - P/S) để tổng hợp tín hiệu như Hình 11.20.</p>
<p>Điều chế 4-PSK là một phương pháp quan trọng trong nhiều hệ thống truyền thông hiện đại, bao gồm các ứng dụng như liên kết vệ tinh, liên kết vô tuyến mặt đất, GPS/Galileo, và các thế hệ mạng di động không dây. Trong liên kết vệ tinh, 4-PSK được sử dụng để tối ưu hóa băng tần, cải thiện khả năng chống nhiễu và truyền tải tín hiệu với băng thông hạn chế, đặc biệt trong các ứng dụng như truyền hình vệ tinh và internet vệ tinh. Trong liên kết vô tuyến mặt đất, 4-PSK giúp tiết kiệm băng tần và cải thiện hiệu quả sử dụng tần số, rất quan trọng đối với các hệ thống truyền thông không dây và mạng di động với hiệu suất phổ thấp. Còn trong các hệ thống định vị toàn cầu như GPS và Galileo, điều chế 4-PSK giúp cải thiện độ chính xác trong việc truyền tải dữ liệu định vị từ vệ tinh xuống đất, đặc biệt trong môi trường có nhiễu. Cuối cùng, trong UMTS (Hệ thống Viễn thông Di động Toàn cầu), 4-PSK được sử dụng để truyền tải dữ liệu với tốc độ cao qua mạng di động 3G, giúp tối ưu hóa băng tần và giảm nhiễu. Trong 5G, mặc dù các phương pháp điều chế phức tạp hơn như $m$-QAM được sử dụng để đạt được tốc độ truyền dữ liệu cao, 4-PSK vẫn đóng vai trò quan trọng trong việc duy trì kết nối ổn định trong các môi trường có SNR thấp, nơi yêu cầu khả năng chống nhiễu tốt. Nhờ khả năng truyền tải hai bit mỗi ký hiệu, 4-PSK không chỉ tiết kiệm băng tần mà còn chống nhiễu tốt, làm cho nó trở thành một phương pháp lý tưởng cho các ứng dụng đòi hỏi hiệu suất truyền thông cao trong môi trường có điều kiện kênh suy hao lớn.</p>`,
      svg: null
    },
    {
      heading: "11.4 Điều chế m-PSK",
      bodyHtml: `<p>Bây giờ chúng ta tìm hiểu trường hợp tổng quát của điều chế vòng khóa pha. Cụ thể $m$-PSK có những tính chất sau đây: đây là điều chế thông dải, không gian tín hiệu hai chiều với hai bộ tạo dạng xung $p(t)\\cos(2\\pi f_0 t)$ và $p(t)\\sin(2\\pi f_0 t)$, chòm sao điều chế bao gồm $m$ ký hiệu, cách đều nhau trên một vòng tròn, và thông tin dữ liệu được thể hiện thông qua sự thay đổi của pha sóng mang.</p>
<p>Chùm tín hiệu $\\mathcal{M}$ của điều chế $m$-PSK được định nghĩa như sau</p>
$$\\mathcal{M} = \\{s_i(t) = A p(t)\\cos(2\\pi f_0 t - \\varphi_i)\\}_{i=1}^{m}, \\quad \\varphi_i = \\phi + (i - 1)\\frac{2\\pi}{m}, \\tag{11.73}$$
<p>ở đây, $A$ là biên độ của tín hiệu; $p(t)$ là một hàm bao (envelope) định hình tín hiệu; $f_0$ là tần số dao động của sóng mang; và $\\varphi_i$ là pha của tín hiệu thứ $i$. Cụ thể hơn, tín hiệu $s_i(t)$ có thể viết lại dưới dạng</p>
$$s_i(t) = A\\cos(\\varphi_i) p(t)\\cos(2\\pi f_0 t) + A\\sin(\\varphi_i) p(t)\\sin(2\\pi f_0 t), \\tag{11.74}$$
<p>nhờ vào chùm tín hiệu trong (11.73) và tính chất $\\cos(x - y) = \\cos(x)\\cos(y) + \\sin(x)\\sin(y)$. Nếu hai véc-tơ cơ sở được lựa chọn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$ và $b_2(t) = p(t)\\sin(2\\pi f_0 t)$, tín hiệu $s_i(t)$ trong (11.74) có thể viết lại dưới dạng tổ hợp tuyến tính của hai véc-tơ cơ sở $b_1(t)$ và $b_2(t)$ như sau</p>
$$s_i(t) = A\\cos(\\varphi_i) b_1(t) + A\\sin(\\varphi_i) b_2(t). \\tag{11.75}$$
<p>Chiếu $s_i(t)$ lên các véc-tơ cơ sở trực chuẩn, chúng ta được chùm tín hiệu rời rạc</p>
$$\\mathcal{M} = \\{\\mathbf{s}_i = (\\alpha_i, \\beta_i)\\}_{i=1}^{m}, \\quad \\alpha_i = A\\cos\\varphi_i,\\; \\beta_i = A\\sin\\varphi_i,\\; \\varphi_i = \\phi + (i - 1)\\frac{2\\pi}{m}, \\tag{11.76}$$
<p>với $\\phi$ là pha khởi tạo của các tín hiệu trên chòm sao điều chế.</p>
<details class="th-ex" open>
<summary>Ví dụ 11.3 — Chùm tín hiệu rời rạc của 8-PSK và 16-PSK (ϕ = 0)</summary>
<div class="th-ex-body">
<p>Xem xét điều chế 8-PSK, có $m = 8$. Nếu chọn $\\phi = 0$, chùm tín hiệu dạng rời rạc $\\mathcal{M}$ được định nghĩa như sau</p>
$$\\begin{aligned} \\mathcal{M} = \\Bigl\\{ &\\mathbf{s}_1 = (A, 0),\\; \\mathbf{s}_2 = \\left(\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_3 = (0, A),\\; \\mathbf{s}_4 = \\left(-\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}}\\right), \\\\ &\\mathbf{s}_5 = (-A, 0),\\; \\mathbf{s}_6 = \\left(-\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_7 = (0, -A),\\; \\mathbf{s}_8 = \\left(\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}}\\right) \\Bigr\\}, \\end{aligned} \\tag{11.77}$$
<p>(lưu ý bản gốc giáo trình in nhầm dấu $\\mathbf{s}_8 = (-A/\\sqrt{2}, A/\\sqrt{2})$; tọa độ đúng ứng với góc $7\\pi/4$ là $(A/\\sqrt{2}, -A/\\sqrt{2})$), với chòm sao điều chế minh họa như Hình 11.21.</p>
<p><i>Hình 11.21: Chòm sao điều chế 8-PSK.</i></p>
<p>Bây giờ chúng ta xem xét điều chế 16-PSK, có $m = 16$. Nếu chọn $\\phi = 0$, chùm tín hiệu dạng rời rạc $\\mathcal{M}$ được định nghĩa như sau</p>
$$\\begin{aligned} \\mathcal{M} = \\Bigl\\{ &\\mathbf{s}_1 = (A, 0),\\; \\mathbf{s}_2 = (0.924A, 0.383A),\\; \\mathbf{s}_3 = \\left(\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_4 = (0.383A, 0.924A), \\\\ &\\mathbf{s}_5 = (0, A),\\; \\mathbf{s}_6 = (-0.383A, 0.924A),\\; \\mathbf{s}_7 = \\left(-\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_8 = (-0.924A, 0.383A), \\\\ &\\mathbf{s}_9 = (-A, 0),\\; \\mathbf{s}_{10} = (-0.924A, -0.383A),\\; \\mathbf{s}_{11} = \\left(-\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_{12} = (-0.383A, -0.924A), \\\\ &\\mathbf{s}_{13} = (0, -A),\\; \\mathbf{s}_{14} = (0.383A, -0.924A),\\; \\mathbf{s}_{15} = \\left(\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}}\\right),\\; \\mathbf{s}_{16} = (0.924A, -0.383A) \\Bigr\\}, \\end{aligned} \\tag{11.78}$$
<p>với chòm sao điều chế minh họa như Hình 11.22.</p>
<p><i>Hình 11.22: Chòm sao điều chế 16-PSK.</i></p>
</div>
</details>
<p>Quá trình gán nhãn nhị phân cho điều chế $m$-PSK được thực hiện $e : \\mathcal{H}_k \\leftrightarrow \\mathcal{M}$. Tương tự các phương pháp điều chế đã trình bày, chúng ta sử dụng phương pháp gán nhãn Gray để mã hóa nhị phân nhằm đảm bảo hai giá trị liên tiếp chỉ khác nhau đúng một bit. Điều này có nghĩa là nếu chúng ta có một chuỗi nhị phân, mỗi chuỗi sẽ chỉ khác chuỗi trước hoặc sau nó bởi một thay đổi nhỏ nhất có thể trong mã nhị phân. Trong chòm sao điều chế, tập $m$ tín hiệu $s_i(t)$ được biểu diễn dưới dạng các điểm đều nhau trên đường tròn bán kính $A$. Chúng ta gán nhãn Gray cho các tín hiệu này sao cho hai tín hiệu liên tiếp trên đường tròn chỉ khác nhau đúng một bit trong mã nhị phân của chúng. Điều này đặc biệt hữu ích trong hệ thống truyền thông nhằm giảm thiểu xác suất lỗi bit.</p>
<details class="th-ex" open>
<summary>Ví dụ 11.4 — Gán nhãn Gray cho chòm sao 8-PSK và 16-PSK</summary>
<div class="th-ex-body">
<p>Hình 11.23 minh họa phương pháp gán nhãn nhị phân Gray cho điều chế 8-PSK và 16-PSK:</p>
<ul>
<li><b>8-PSK (3 bit/ký hiệu):</b> vòng tròn mã Gray $000, 001, 011, 010, 110, 111, 101, 100$.</li>
<li><b>16-PSK (4 bit/ký hiệu):</b> vòng tròn mã Gray $0000, 0001, 0011, 0010, 0110, 0111, 0101, 0100, 1100, 1101, 1111, 1110, 1010, 1011, 1001, 1000$.</li>
</ul>
<p><i>Hình 11.23: Ví dụ gán nhãn Gray cho chòm sao điều chế 8-PSK và 16-PSK.</i></p>
</div>
</details>
<p>Với điều chế $m$-PSK, dạng sóng truyền $s_i(t)$ được mô tả bằng công thức toán học (11.58), trong đó $T = k T_b$ là thời gian truyền đi ký hiệu và $k = \\log_2 m$ là số bit ứng với 1 tín hiệu trong không gian $m$ tín hiệu; tốc độ ký hiệu $R = R_b / k$. Hai thành phần $i(t)$ và $q(t)$ có cùng chu kỳ ký hiệu $T$ được định nghĩa tương tự như phân tích cho điều chế 4-PSK. Bên cạnh đó tín hiệu phân tích và hàm mật độ phổ công suất cho điều chế $m$-PSK cũng được xây dựng sử dụng tương tự như điều chế 4-PSK với lưu ý mỗi biên độ $\\alpha[n]$ và $\\beta[n]$ tồn tại trong khoảng $T = k T_b$.</p>
<h4>Băng thông và hiệu quả sử dụng phổ của m-PSK</h4>
<p>Bây giờ chúng ta xem xét băng thông và hiệu quả sử dụng phổ của điều chế $m$-PSK. Với bộ lọc thông thấp lý tưởng, băng thông sử dụng cho tín hiệu là $B_{id} = R = R_b / k$ [Hz], và hiệu quả sử dụng phổ của điều chế $m$-PSK trong trường hợp bộ lọc thông thấp lý tưởng như sau</p>
$$\\eta_{id} = \\frac{R_b}{B_{id}} = k \\;\\text{[bps/Hz]}. \\tag{11.79}$$
<p>Trong trường hợp điều chế $m$-PSK sử dụng bộ lọc RRC với hệ số cuốn $\\alpha$, băng thông của tín hiệu được tính như sau</p>
$$B = R(1 + \\alpha) = \\frac{R_b}{k}(1 + \\alpha) \\;\\text{[Hz]}, \\tag{11.80}$$
<p>và do đó hiệu quả sử dụng phổ được tính như sau</p>
$$\\eta = \\frac{R_b}{B} = \\frac{k}{1 + \\alpha} \\;\\text{[bps/Hz]}, \\tag{11.81}$$
<p>với quan sát $\\eta \\le \\eta_{id}$ do bộ lọc RRC yêu cầu sử dụng nhiều băng thông hơn bộ lọc thông thấp lý tưởng. Tiếp theo, chúng ta tìm hiểu về kiến trúc hệ thống sử dụng điều chế và giải điều chế $m$-PSK trong thực tế.</p>
<h4>Bộ điều chế và giải điều chế m-PSK</h4>
<p><i>Hình 11.24: Bộ điều chế $m$-PSK.</i></p>
<p><b>Bộ điều chế $m$-PSK:</b> được minh họa như Hình 11.24 (chú thích gốc giáo trình tham chiếu nhầm sang Hình 11.25). Tại phía phát, chuỗi dữ liệu nhị phân $u_T[i]$ được đưa vào bộ điều chế, trong đó các bit được nhóm lại thành từng cụm gồm $k = \\log_2(m)$ bit. Mỗi cụm bit này được ánh xạ thành một tín hiệu trong tập $m$ tín hiệu có pha khác nhau, đồng thời được biểu diễn thông qua hai thành phần: $\\alpha[n]$ (thành phần đồng pha - trục I) và $\\beta[n]$ (thành phần vuông pha - trục Q). Cả hai thành phần này được nhân với xung định dạng $p(t)$ để điều chỉnh phổ tín hiệu. Cụ thể, thành phần đầu ra $\\alpha[n]$ sau bộ định dạng xung được nhân với sóng mang $\\cos(2\\pi f_0 t)$ để tạo ra tín hiệu $i(t)$ theo trục I. Trong khi đó, thành phần $\\beta[n]$ sau bộ tạo xung được nhân với sóng mang dịch pha $\\pi/2$ là $\\sin(2\\pi f_0 t)$ để tạo ra tín hiệu $q(t)$. Hai tín hiệu này sau đó được cộng lại, rồi đi qua bộ lọc nhằm giới hạn phổ và đảm bảo tín hiệu $s(t)$ phù hợp với kênh truyền.</p>
<p><i>Hình 11.25: Bộ giải điều chế $m$-PSK (Đồng bộ sóng mang, Đồng bộ ký hiệu, Tiêu chuẩn ML).</i></p>
<p><b>Bộ giải điều chế $m$-PSK:</b> được minh họa như Hình 11.25. Tín hiệu thu được từ kênh truyền trước hết được đưa qua bộ lọc thích hợp nhằm giới hạn phổ và chỉ giữ lại thành phần trong miền tần số của tín hiệu đã điều chế, giúp loại bỏ nhiễu ngoài băng. Sau đó, tín hiệu được chia làm hai nhánh và lần lượt nhân với $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ (thành phần thứ hai thu được thông qua bộ dịch pha $90^\\circ$). Quá trình này tách tín hiệu thành hai thành phần trực giao (đồng pha và vuông pha). Mỗi thành phần này sau đó đi qua bộ lọc thông thấp để loại bỏ các thành phần tần số cao phát sinh do phép nhân, đặc biệt là thành phần ở tần số $2f_0$, thu được hai biên độ tín hiệu tương tự $\\alpha[i]$ và $\\beta[i]$ mang thông tin biên độ tức thời của tín hiệu trên hai trục I và Q. Tiếp theo, các biên độ tín hiệu $\\alpha[i]$ và $\\beta[i]$ được đưa vào khối đồng bộ ký hiệu, nơi xác định chính xác thời điểm lấy mẫu tối ưu $t_0 + nT$ sao cho giá trị lấy mẫu trùng với đỉnh của mỗi ký hiệu, đảm bảo giảm sai số lấy mẫu. Các giá trị tức thời này được gửi tới khối quyết định theo tiêu chuẩn ML, tại đây hệ thống xác định điểm chòm sao gần nhất trên giản đồ tín hiệu $m$-PSK. Cuối cùng, ký hiệu đã nhận được ánh xạ ngược về nhóm bit tương ứng, và các nhóm bit này được ghép lại thành chuỗi bit ban đầu trước khi điều chế, hoàn tất quá trình giải điều chế.</p>
<h4>Biểu đồ mắt của 8-PSK và 16-PSK</h4>
<p>Hình 11.26 minh họa biểu đồ mắt của điều chế 8-PSK sử dụng bộ lọc RRC với hệ số cuốn $\\alpha = 0.5$. Lưu ý, các hệ số biên độ $\\alpha[i]$ và $\\beta[i]$ như sau</p>
$$\\alpha[i], \\beta[i] \\in \\{0.924,\\; 0.383,\\; -0.383,\\; -0.924\\}, \\quad \\forall i \\in \\{1, 2, 3, 4\\}. \\tag{11.82}$$
<div class="th-note">
<b>Lưu ý về (11.82):</b> Bộ mức $\\{\\pm 0.924, \\pm 0.383\\} = \\{\\pm\\cos(\\pi/8), \\pm\\sin(\\pi/8)\\}$ tương ứng với chòm sao 8-PSK có pha khởi tạo $\\phi = \\pi/8$; trong khi phần mô tả văn bản ngay dưới nhắc đến các mức $\\{\\pm 1, \\pm 1/\\sqrt{2}, 0\\}$ ứng với pha khởi tạo $\\phi = 0$ như trong (11.77).
</div>
<p><i>Hình 11.26: Biểu đồ mắt của điều chế 8-PSK (kênh I và kênh Q).</i></p>
<p>Biểu đồ mắt trong hình thể hiện tín hiệu của hệ thống điều chế 8-PSK cho hai kênh thành phần: kênh đồng pha (kênh I) và kênh vuông pha (kênh Q). Mỗi biểu đồ mắt được tạo ra bằng cách chồng chập nhiều ký hiệu liên tiếp của tín hiệu, cho phép quan sát trực quan mức độ tách biệt giữa các ký hiệu và đánh giá các yếu tố như nhiễu, méo dạng xung và nhiễu liên ký hiệu. Với 8-PSK, tín hiệu mang tám trạng thái pha khác nhau, cách đều nhau $\\pi/4$ trên chòm sao điều chế. Mỗi điểm trên chòm sao điều chế có thể được biểu diễn dưới dạng hai thành phần biên độ I và Q, vì vậy các thành phần này không chỉ nhận giá trị $\\pm 1, 0$ mà còn xuất hiện nhiều mức trung gian như $\\pm 1/\\sqrt{2}$. Điều này giải thích tại sao trong biểu đồ mắt lại xuất hiện nhiều “tầng” biên độ thay vì chỉ hai mức như ở 2-PSK. Quan sát hình vẽ cho thấy khoảng mở của “mắt” tại các thời điểm lấy mẫu ($t \\approx T, 2T, \\dots$) vẫn rộng và tách biệt rõ ràng, biểu thị tỉ số tín hiệu trên nhiễu (SNR) cao và khả năng quyết định ký hiệu chính xác. Các đường tín hiệu trong khoảng lấy mẫu ít bị chạm hoặc chồng lấn, chứng tỏ giao thoa ký hiệu được hạn chế và bộ lọc cũng như đồng bộ thời gian hoạt động hiệu quả. Do tính đối xứng của chòm sao 8-PSK, hai kênh I và Q có dạng biểu đồ mắt tương tự nhau. Khi kết hợp phân tích biểu đồ mắt với chòm sao điều chế, chúng ta có thể thấy rõ mối liên hệ giữa các mức biên độ trong miền thời gian và vị trí pha trong miền tần số, qua đó đánh giá toàn diện chất lượng tín hiệu và hiệu quả của hệ thống giải điều chế.</p>
<p>Bây giờ chúng ta xem xét biểu đồ mắt điều chế chòm sao dày hơn đó là 16-PSK với bộ lọc RRC có hệ số cuốn $\\alpha = 0.5$ như minh họa Hình 11.27. Các giá trị biên độ tín hiệu $\\alpha[i]$ và $\\beta[i]$ được định nghĩa như sau</p>
$$\\alpha[i], \\beta[i] \\in \\{0.981,\\; 0.832,\\; 0.556,\\; 0.195,\\; -0.195,\\; -0.556,\\; -0.832,\\; -0.981\\}, \\quad \\forall i \\in \\{1, \\dots, 8\\}. \\tag{11.83}$$
<p><i>Hình 11.27: Biểu đồ mắt của điều chế 16-PSK (kênh I và kênh Q).</i></p>
<p>Trong điều chế 16-PSK, chòm sao điều chế gồm 16 điểm cách nhau $22.5^\\circ$ trên vòng tròn đơn vị, dẫn đến thành phần I và Q xuất hiện nhiều mức biên độ trung gian hơn so với 8-PSK. Điều này làm cho biểu đồ mắt có số “tầng” dày đặc hơn và khoảng cách giữa các mức biên độ thu hẹp lại. Ở thời điểm lấy mẫu tối ưu, mắt của 16-PSK vẫn mở nhưng hẹp hơn 8-PSK, phản ánh khoảng cách Euclid giữa các điểm chòm sao nhỏ hơn và tín hiệu dễ bị ảnh hưởng bởi nhiễu hơn. Do mật độ điểm pha cao, các đường tín hiệu trong biểu đồ mắt 16-PSK sát nhau hơn, làm tăng nguy cơ nhiễu liên ký hiệu và đòi hỏi hệ thống phải có tỉ số tín hiệu trên nhiễu (SNR) cao để duy trì độ tin cậy. So với 8-PSK, mặc dù 16-PSK mang nhiều thông tin hơn (4 bit/ký hiệu so với 3 bit/ký hiệu), nhưng khả năng phân tách ký hiệu kém hơn, dẫn tới yêu cầu nghiêm ngặt hơn về chất lượng kênh truyền và đồng bộ. Cả hai kênh I và Q vẫn giữ được sự đối xứng do đặc tính phân bố đều của chòm sao tín hiệu.</p>
<h4>Xác suất lỗi tại bộ thu</h4>
<p>Khi $E_b / N_0 \\to \\infty$ (có thể đạt được khi phương sai nhiễu rất nhỏ), lỗi khôi phục ký hiệu gần như chỉ có thể xảy ra ở vùng Voronoi kế bên như sau</p>
$$\\Pr_b(e) \\approx \\frac{1}{k}\\operatorname{erfc}\\left(\\sqrt{k \\frac{E_b}{N_0}\\sin^2\\left(\\frac{\\pi}{m}\\right)}\\right). \\tag{11.84}$$
<p>Do đó, khi tăng số mức điều chế $m$, nghĩa là chúng ta đang tăng số lượng pha mà tín hiệu có thể lựa chọn. Với số mức điều chế tăng, khoảng cách giữa các pha giảm, dẫn đến tăng khả năng các tín hiệu bị nhầm lẫn trong môi trường nhiễu cao hơn. Điều này dẫn đến xác suất lỗi bit tăng lên như minh họa Hình 11.28. Chú ý 2-PSK và 4-PSK đã được thảo luận là có xác suất lỗi bit như nhau.</p>
<p><i>Hình 11.28: Xác suất lỗi bit (BER) của các phương pháp điều chế PSK.</i></p>
<details class="th-ex" open>
<summary>Ví dụ 11.5 — Xác suất lỗi bit xấp xỉ cho 4-PSK, 8-PSK và 16-PSK</summary>
<div class="th-ex-body">
<p>Từ công thức tính xác suất lỗi bit (BER) trong (11.84), chúng ta có thể lấy ví dụ một số trường hợp cụ thể như:</p>
<ul>
<li>Điều chế <b>4-PSK</b> ($m = 4$, $k = 2$) có BER:
$$\\Pr_b(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right). \\tag{11.85}$$</li>
<li>Điều chế <b>8-PSK</b> ($m = 8$, $k = 3$) có xác suất lỗi xấp xỉ:
$$\\Pr_b(e) \\approx \\frac{1}{3}\\operatorname{erfc}\\left(\\sqrt{0.439\\frac{E_b}{N_0}}\\right). \\tag{11.86}$$</li>
<li>Điều chế <b>16-PSK</b> ($m = 16$, $k = 4$) có xác suất lỗi xấp xỉ:
$$\\Pr_b(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\left(\\sqrt{0.152\\frac{E_b}{N_0}}\\right). \\tag{11.87}$$</li>
</ul>
<p>Khi $m$ tăng, với cùng mức năng lượng cấp phát cho mỗi bit xác suất lỗi sẽ tăng. Theo cách nhìn khác, nếu hệ thống mong muốn cùng một xác suất lỗi khôi phục dữ liệu tại phía thu thì năng lượng phát phải cao hơn khi tăng số mức điều chế tín hiệu.</p>
</div>
</details>`,
      svg: null
    },
    {
      heading: "11.5 Tổng kết chương",
      bodyHtml: `<p>Chương này đã cung cấp các kiến thức quan trọng sau:</p>
<ul>
<li>Điều chế $m$-PSK là phương pháp truyền dữ liệu bằng cách thay đổi pha của sóng mang, với tín hiệu được biểu diễn trong không gian hai chiều.</li>
<li>Không gian tín hiệu của $m$-PSK có hai cơ sở trực giao: $p(t)\\cos(2\\pi f_0 t)$ và $p(t)\\sin(2\\pi f_0 t)$; các tín hiệu nằm trên vòng tròn đều pha, có cùng năng lượng.</li>
<li>Hiệu quả sử dụng phổ của hệ thống điều chế $m$-PSK là $\\eta_{id} = \\log_2 m$ [bps/Hz] (với lọc thông thấp lý tưởng), và băng thông yêu cầu phụ thuộc vào hệ số cuốn của bộ lọc ($\\eta = \\frac{\\log_2 m}{1+\\alpha}$ với bộ lọc RRC).</li>
<li>Sử dụng mã Gray giúp giảm xác suất lỗi bit so với mã nhị phân thông thường.</li>
<li>Khi tăng số mức điều chế $m$, khoảng cách giữa các điểm trong chòm sao tín hiệu giảm, làm tăng xác suất lỗi nếu không tăng SNR tương ứng.</li>
<li>Kiến trúc bộ phát và bộ thu $m$-PSK gồm các khối: ánh xạ tín hiệu, bộ tạo sóng mang, trộn tín hiệu, lọc, tách I/Q, lọc thông thấp, và bộ quyết định tối ưu (ML).</li>
<li>Xác suất lỗi bit BER của $m$-PSK trong kênh AWGN được phân tích dựa trên khoảng cách tối thiểu giữa các điểm trong chòm sao tín hiệu, có thể xấp xỉ bằng hàm $Q$ hoặc $\\operatorname{erfc}$.</li>
<li>Biểu đồ mắt và đồ thị BER giúp đánh giá trực quan hiệu năng của hệ thống theo từng mức điều chế $m$, hỗ trợ thiết kế phù hợp với yêu cầu hệ thống thực tế.</li>
</ul>`,
      svg: null
    },
    {
      heading: "11.6 Bài tập",
      bodyHtml: `<div class="th-note">
<p><b>Bài tập 11.1.</b> Cho một hệ thống truyền thông với băng thông $B = 4000$ [Hz], tập trung vào tần số $f_0 = 2$ GHz, xác định tốc độ bit tối đa $R_b$ sử dụng điều chế 2-PSK trong hai trường hợp sau:</p>
<ol>
<li>Bộ lọc thông thấp lý tưởng.</li>
<li>Bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$.</li>
</ol>
</div>
<div class="th-note">
<p><b>Bài tập 11.2.</b> Cho dạng sóng truyền của 2-PSK được định nghĩa bởi</p>
$$s(t) = \\sum_n a[n] p(t - nT)\\cos\\bigl(2\\pi f_0(t - nT)\\bigr),$$
<p>với $a[n] \\in \\{+A, -A\\}$, và xung $p(t)$ được chuẩn hóa để có năng lượng bằng 1, tức là $\\int_0^T p^2(t)\\,dt = 1$. Hãy giải quyết các yêu cầu sau:</p>
<ol>
<li>Tính năng lượng của một bit dữ liệu, tức là $\\int_0^T s^2(t)\\,dt$.</li>
<li>Xác định biên độ $A$ sao cho công suất trung bình là $E_b / T$.</li>
</ol>
</div>
<div class="th-note">
<p><b>Bài tập 11.3.</b> Cho tín hiệu 4-PSK với chùm tín hiệu rời rạc trong không gian tín hiệu:</p>
$$\\mathcal{M} = \\{\\mathbf{s}_0 = (A, 0),\\; \\mathbf{s}_1 = (0, A),\\; \\mathbf{s}_2 = (-A, 0),\\; \\mathbf{s}_3 = (0, -A)\\}.$$
<p>Hãy xác định vùng Voronoi ứng với mỗi tín hiệu trong mặt phẳng tín hiệu.</p>
</div>
<div class="th-note">
<p><b>Bài tập 11.4.</b> Cho một hệ thống truyền thông với băng thông $B = 4000$ [Hz], sử dụng điều chế $m$-PSK với $m = 8$ hoặc $m = 16$, tập trung vào tần số $f_0 = 2$ GHz. Hãy xác định tốc độ bit tối đa $R_b$ trong hai trường hợp sau:</p>
<ol>
<li>Bộ lọc thông thấp lý tưởng.</li>
<li>Bộ lọc RRC với hệ số cuốn $\\alpha = 0.2$.</li>
</ol>
</div>
<div class="th-note">
<p><b>Bài tập 11.5.</b> Cho hệ thống điều chế 8-PSK sử dụng mã hóa Gray. Viết bảng ánh xạ giữa các chuỗi bit 3-bit và điểm tín hiệu trong chòm sao điều chế. Tính khoảng cách Euclid tối thiểu giữa hai điểm gần nhất trong chòm sao và xác định BER xấp xỉ trong kênh AWGN sử dụng hàm $Q$.</p>
</div>
<div class="th-note">
<p><b>Bài tập 11.6.</b> Một hệ thống truyền dữ liệu sử dụng điều chế 16-PSK trên kênh AWGN với tỷ lệ $E_b / N_0 = 12$ [dB]. Hãy tính xấp xỉ xác suất lỗi bit sử dụng biểu thức gần đúng trong chương.</p>
</div>`,
      svg: null
    }
  ],
  examTraps: []
});
