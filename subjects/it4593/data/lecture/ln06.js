window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 6,
  title: "Kiến trúc bộ thu",
  slide: "Lec04.3",
  pages: "tr. 94–107",
  summary: "Tín hiệu thu được sau quá trình truyền tin có thể bị ảnh hưởng bởi nhiễu và chúng ta đã đề xuất mô hình toán học cũng như cách giải quyết cho bài toán này. Dựa trên lý thuyết quyết định, tiêu chuẩn quyết định ML và MAP cùng với phương án giải quyết vấn đề khôi phục tín hiệu ban đầu qua cực tiểu khoảng cách Euclide giữa các véc-tơ tín hiệu trong không gian tín hiệu hay vùng Voronoi của tập các tín hiệu truyền đi ban đầu. Áp dụng lý thuyết đã được đưa ra ở chương trước, chương này sẽ tập trung vào xây dựng bộ thu về mặt thiết kế hệ thống.",
  sections: [
    {
      heading: "6.1 Bộ thu theo không gian tín hiệu",
      bodyHtml: `
<p>Tập hợp tín hiệu $\\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$ xác định trên $[0, T]$ là các tín hiệu được dùng để tạo nên dạng sóng truyền và $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$ là chùm tín hiệu. Tại phía thu, tín hiệu cần khôi phục sẽ chỉ nằm trong không gian tín hiệu nên ta sẽ xây dựng bộ thu theo không gian tín hiệu. Giả sử, chúng ta có cơ sở trực chuẩn $B = \\{b_1(t), \\ldots, b_i(t), \\ldots, b_d(t)\\}$ dùng để xây dựng các tín hiệu trong chùm tín hiệu. Giả sử tín hiệu nhận được là $\\rho(t)$ với $0 \\leq t < T$, bộ thu theo không gian tín hiệu có thể được xây dựng qua các bước sau:</p>
<ol>
  <li>Thực hiện $d$ phép chiếu lên $d$ véc-tơ cơ sở của cơ sở trực chuẩn như sau:
  $$\\rho_j = \\int_0^T \\rho(t) b_j(t)\\,dt, \\quad \\forall j = 1, \\ldots, d. \\tag{6.1}$$
  Có thể thấy, việc xây dựng bộ thu như trên cần có sự tính toán phép tính tích phân. Một phương pháp để giải quyết vấn đề này chính là sử dụng các bộ tích phân như trong Hình 6.1. Cụ thể, tín hiệu $\\rho(t)$ và $b_j(t)$ được đi qua bộ nhân để lấy kết quả, rồi sau đó đi qua bộ tích phân để thu được giá trị vô hướng $\\rho_j$. Thực hiện quá trình này của $\\rho(t)$ với $d$ tín hiệu trong cơ sở trực chuẩn $B$, chúng ta sẽ thu được véc-tơ rời rạc $\\boldsymbol{\\rho} = (\\rho_1, \\ldots, \\rho_j, \\ldots, \\rho_d)$.
  <div class="th-note">
  <b>[Hình 6.1]</b> Bộ tích phân.
  </div>
  </li>

  <li>Giả thiết véc-tơ nhận được bên thu $\\boldsymbol{\\rho} = (\\rho_1, \\ldots, \\rho_j, \\ldots, \\rho_d)$ sử dụng để chọn $\\mathbf{s}_R \\in M$ theo tiêu chuẩn ML tức là tìm tín hiệu có khoảng cách Euclid tối thiểu khi nhiễu theo phân phối Gaussian hay vùng Voronoi như Hình 6.2. Cụ thể, phía thu tính khoảng cách giữa $\\boldsymbol{\\rho}$ và của các tín hiệu trong chùm tín hiệu để xác định tín hiệu khôi phục $\\mathbf{s}_R$. Nếu $\\mathbf{s}_R = \\mathbf{s}_T$ là tín hiệu đã truyền đi từ bên phát, chúng ta ghi nhận quá trình khôi phục tín hiệu thành công.
  <div class="th-note">
  <b>[Hình 6.2]</b> Áp dụng tiêu chuẩn ML để chọn $\\mathbf{s}_R \\in M$.
  </div>
  </li>

  <li>Với tín hiệu $\\mathbf{s}_R$, chúng ta tiến hành khôi phục lại véc-tơ thông tin nhị phân $\\mathbf{u}_R$ thông qua ánh xạ ngược như sau:
  $$\\mathbf{u}_R = e^{-1}(\\mathbf{s}_R), \\tag{6.2}$$
  và được minh họa trong Hình 6.3. Lưu ý, chúng ta gọi quá trình này là ánh xạ ngược bởi vì các bước thực thi được thực thi ngược lại của quá trình gán nhãn nhị phân ở bên phát.
  <div class="th-note">
  <b>[Hình 6.3]</b> Ánh xạ ngược.
  </div>
  </li>
</ol>

<p>Kết hợp ba bước trên chúng ta thu được một sơ đồ bộ thu hoàn chỉnh như Hình 6.4. Đây là một cấu trúc phổ biến trong các hệ thống thông tin số. Bộ thu này hoạt động dựa trên nguyên lý so sánh độ tương quan giữa tín hiệu thu được và các tín hiệu cơ sở đã biết. Cụ thể, tín hiệu thu được sẽ được nhân lần lượt với từng véc-tơ cơ sở trực chuẩn $b_1(t), \\ldots, b_j(t), \\ldots, b_d(t)$, sau đó đưa qua các bộ tích phân trong khoảng thời gian $[0, T]$ để tính toán độ tương quan thông qua thực hiện phép chiếu. Kết quả của quá trình này là các giá trị $\\rho_1, \\ldots, \\rho_j, \\ldots, \\rho_d$, phản ánh mức độ tương đồng giữa tín hiệu nhận và từng véc-tơ cơ sở trực chuẩn. Các giá trị này sau đó được đưa vào khối quyết định, nơi lựa chọn tín hiệu đã truyền đi thông qua mối quan hệ với tín hiệu thu trong không gian tín hiệu. Việc quyết định có thể được thực hiện theo hai phương pháp: dựa trên khoảng cách tối thiểu hoặc phân vùng Voronoi. Cuối cùng, tín hiệu quyết định được đưa qua một khối ánh xạ ngược để khôi phục lại dữ liệu gốc.</p>
<p>Bộ thu tích phân có ưu điểm là tối ưu theo tiêu chí ước lượng cực đại khả năng xảy ra trong môi trường nhiễu trắng. Bộ thu được ứng dụng hiệu quả trong nhiều sơ đồ điều chế như ASK, PSK, FSK và QAM. Tuy nhiên, để đạt hiệu suất cao, bộ thu cần đảm bảo đồng bộ chính xác về thời gian và pha với tín hiệu phát. Sơ đồ này thể hiện rõ ràng tính trực quan và hiệu quả trong việc ra quyết định chính xác khi thu tín hiệu số bị ảnh hưởng bởi nhiễu.</p>

<div class="th-note">
<b>[Hình 6.4]</b> Sơ đồ hoàn chỉnh của bộ thu tích phân.
</div>
`,
      svg: null
    },
    {
      heading: "6.2 Bộ thu phối hợp",
      bodyHtml: `
<p>Thay vì tính trực tiếp tích phân sử dụng bộ tích phân, các kỹ thuật xử lý tín hiệu khác có thể dùng để thay thế cho việc tính tích phân. Bộ lọc phối hợp (Matched Filter) thực hiện phép tích phân tương đương bằng cách đưa tín hiệu đầu vào đi qua bộ lọc có đáp ứng xung phù hợp.</p>
<p><b>Cơ sở lý thuyết:</b> Cho một bộ lọc với đáp ứng xung $h(t)$, tín hiệu đầu ra $y(t)$ được xác định bởi tín hiệu đầu vào $x(t)$ như sau:</p>
$$y(t) = x(t) \\otimes h(t) = \\int_{-\\infty}^{+\\infty} x(\\tau) h(t - \\tau)\\,d\\tau, \\tag{6.3}$$
<p>với $\\otimes$ là phép toán tích chập. Từ định nghĩa về lọc tín hiệu trong miền liên tục, bộ lọc phối hợp có thể được định nghĩa như sau: giả sử tín hiệu đầu vào bộ lọc là tín hiệu nhận được $\\rho(t)$ và đáp ứng xung của bộ lọc xây dựng dựa trên véc-tơ cơ sở trực chuẩn $h(t) = b_j(T - t)$. Áp dụng (6.3), tín hiệu đầu ra của bộ lọc phối hợp được định nghĩa như sau:</p>
$$y(t) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau) h(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{+\\infty} \\rho(\\tau) b_j(T - t + \\tau)\\,d\\tau. \\tag{6.4}$$
<p>Bây giờ, chúng ta giả thiết tín hiệu $y(t)$ được lấy mẫu tín hiệu đầu ra tại thời điểm $t = T$, nghĩa là:</p>
$$y(t = T) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau) b_j(\\tau)\\,d\\tau = \\int_0^T \\rho(\\tau) b_j(\\tau)\\,d\\tau = \\rho_j. \\tag{6.5}$$
<p>Tại thời điểm $t = T$ giá trị đầu ra của bộ lọc bằng với giá trị của phép tích phân của tín hiệu cần tính tại thời điểm đó. Do vậy, có thể sử dụng giá trị bộ lọc ở thời điểm này để thay thế cho phép tính tích phân. Mô hình bộ lọc phối hợp được minh họa trong Hình 6.5. Trong hình, một bộ lấy mẫu sẽ được thực hiện sau $T$ đơn vị thời gian, biểu diễn cho việc lấy giá trị $y(t)$ tại thời điểm $T$ hay chính là giá trị $y(T)$.</p>

<div class="th-note">
<b>[Hình 6.5]</b> Bộ lọc phối hợp thực hiện phép chiếu $\\rho(t)$ lên véc-tơ cơ sở $b_j(t)$.
</div>

<p>Sử dụng bộ lọc phối hợp cho chúng ta một phương án thay thế các bộ tích phân bằng cách sử dụng cơ sở trực chuẩn để định nghĩa đáp ứng xung của bộ lọc. Bằng cách đưa tín hiệu $\\rho(t)$ qua bộ lọc có đáp ứng xung $h(t) = b_j(T - t)$ ta thu được đầu ra trung gian $y(t)$. Lấy mẫu giá trị đầu ra $y(t)$ tại $t = T$ sẽ thu được kết quả của phép chiếu $\\rho_j$ như bộ tích phân. Thay thế bộ tích phân bởi bộ lọc phối hợp vào bộ thu ta thu được một sơ đồ hoàn chỉnh như Hình 6.6.</p>

<div class="th-note">
<b>[Hình 6.6]</b> Sơ đồ hoàn chỉnh với bộ lọc phối hợp.
</div>

<p>Trong xử lý tín hiệu, việc sử dụng bộ lọc phối hợp thay cho bộ tích phân mang lại nhiều lợi ích, đặc biệt trong các hệ thống thông tin số. Trước hết, bộ lọc phối hợp là bộ lọc tuyến tính tối ưu theo tiêu chí cực đại tỉ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu, trong môi trường có nhiễu Gaussian. Điều này giúp nâng cao khả năng phát hiện tín hiệu chính xác hơn so với bộ tích phân, vốn chỉ thực hiện phép tích phân (cộng theo thời gian) mà không quan tâm đến hình dạng tín hiệu. Đáp ứng xung của bộ lọc được thiết kế là phiên bản đối xứng thời gian và liên hợp phức của các véc-tơ cơ sở, tạo ra xung đầu ra có biên độ cực đại đúng vào thời điểm lấy mẫu, từ đó tăng độ chính xác trong quá trình giải điều chế. Không giống như bộ tích phân chỉ đặc biệt phù hợp với các tín hiệu dạng xung hình chữ nhật, bộ lọc phối hợp có thể xử lý hiệu quả với các dạng xung bất kỳ, giúp giảm nhiễu liên ký hiệu và tương thích tốt với các hệ thống truyền thông hiện đại. Ngoài ra, bộ lọc phối hợp còn tương đương với phép tương quan giữa tín hiệu nhận và tín hiệu cơ sở trong không gian tín hiệu, điều này đặc biệt hữu ích trong các ứng dụng như radar, sonar hoặc các hệ thống nhận dạng mẫu. Nhờ các đặc điểm ưu việt trên, bộ lọc phối hợp được xem là lựa chọn tối ưu trong các bộ thu tín hiệu số, vượt trội hơn hẳn so với bộ tích phân trong các môi trường thực tế có nhiễu và tín hiệu phức tạp.</p>
`,
      svg: null
    },
    {
      heading: "6.3 Thiết kế bộ thu hoàn chỉnh theo thời gian",
      bodyHtml: `
<p>Sơ đồ bộ thu không gian tín hiệu đã được xây dựng theo hai cách sử dụng bộ tích phân hay bộ lọc phối hợp. Tuy vậy tín hiệu $\\rho(t)$ ở phần trên mới chỉ được xét trong chu kỳ đầu tiên $[0, T]$. Vậy, giống như chu kỳ đầu tiên, liệu sơ đồ bộ thu đã được xây dựng có thể áp dụng được cho toàn bộ các chu kỳ khác của tín hiệu? Ở phần này, bộ thu hoàn chỉnh theo không gian tín hiệu đã đề xuất ở phần trước sẽ được mở rộng cho toàn bộ các chu kỳ còn lại của tín hiệu.</p>
<p>Từ trước đến giờ, chúng ta tập trung vào chu kỳ đầu tiên $[0, T]$ ở các khía cạnh sau: thứ nhất chùm tín hiệu $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$ được xây dựng bởi các tín hiệu trên miền xác định $[0, T]$; thứ hai cơ sở trực chuẩn $B = \\{b_1(t), \\ldots, b_i(t), \\ldots, b_d(t)\\}$ được xây dựng bởi các tín hiệu trên miền xác định $[0, T]$; thứ ba các phép chiếu tín hiệu nhận lên cơ sở trực chuẩn thực tế được xác định:</p>
$$\\rho_j = \\rho_j[0] = \\int_0^T \\rho(t) b_j(t)\\,dt, \\tag{6.6}$$
<p>và định nghĩa cho chu kỳ đầu tiên của tín hiệu. Do đó, các chu kỳ khác thì tín hiệu sẽ được xử lý thế nào? Để trả lời câu hỏi đó ta sẽ lấy ví dụ về chu kỳ thứ hai với khoảng thời gian $t \\in [T, 2T]$. Các tín hiệu được sử dụng trong tính toán ở chu kỳ này tương tự tín hiệu trong chùm tín hiệu $M$, nhưng dịch đi một chu kỳ $T$. Cụ thể, chùm tín hiệu $M' = \\{s'_1(t), \\ldots, s'_i(t), \\ldots, s'_m(t)\\}$ gồm các tín hiệu trong miền xác định $[T, 2T]$ được xác định như sau:</p>
$$s'_i = s_i(t - T), \\quad \\forall i = 1, \\ldots, m. \\tag{6.7}$$
<p>Nói cách khác, dựa trên chùm tín hiệu $M = \\{s_1(t), \\ldots, s_i(t), \\ldots, s_m(t)\\}$, dịch chúng đi $T$ đơn vị thời gian, ta thu được $M'$. Dựa trên cơ sở trực chuẩn và phép chiếu trong chu kỳ đầu tiên dịch đi $T$ đơn vị thời gian, ta thu được cơ sở trực chuẩn $B' = \\{b'_1(t), \\ldots, b'_i(t), \\ldots, b'_d(t)\\}$ với:</p>
$$b'_i = b_i(t - T), \\quad \\forall i = 1, \\ldots, d. \\tag{6.8}$$
<p>Sau đó các phép chiếu của tín hiệu nhận ở chu kỳ thứ hai lên cơ sở trực chuẩn được thực hiện như sau:</p>
$$\\rho_j[1] = \\int_T^{2T} \\rho(t) b'_j(t)\\,dt, \\tag{6.9}$$
<p>với chỉ số $[1]$ ngụ ý chúng ta đang làm việc ở chu kỳ $[T, 2T]$.</p>
<p>Mở rộng ra trường hợp tổng quát, tại chu kỳ $n$ trong khoảng thời gian $[nT, (n + 1)T]$, chùm tín hiệu sẽ là $M$ dịch đi các khoảng $nT$ đơn vị thời gian tương ứng. Do đó, ta có chùm tín hiệu $M' = \\{s'_1(t), \\ldots, s'_i(t), \\ldots, s'_m(t)\\}$ với:</p>
$$s'_i = s_i(t - nT), \\quad \\forall i = 1, \\ldots, m. \\tag{6.10}$$
<p>Cơ sở trực chuẩn $B' = \\{b'_1(t), \\ldots, b'_i(t), \\ldots, b'_d(t)\\}$ với các thành phần:</p>
$$b'_i = b_i(t - nT), \\quad \\forall i = 1, \\ldots, d. \\tag{6.11}$$
<p>Sau đó, các phép chiếu trong khoảng thời gian $[nT, (n + 1)T]$ được thiết lập:</p>
$$\\rho_j[n] = \\int_{nT}^{(n+1)T} \\rho(t) b'_j(t)\\,dt, \\tag{6.12}$$
<p>với chỉ số $[n]$ cho biết bộ thu đang làm việc tại chu kỳ $n$.</p>
`,
      svg: null
    },
    {
      heading: "6.4 Bộ thu hoàn chỉnh theo thời gian với bộ lọc phối hợp",
      bodyHtml: `
<p>Tại khoảng thời gian $[nT, (n + 1)T]$, đầu ra của bộ lọc được lấy mẫu tại thời điểm $t = (n + 1)T$ như sau:</p>
$$y(t = (n + 1)T) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau) b_j(\\tau - nT)\\,d\\tau = \\int_{nT}^{(n+1)T} \\rho(\\tau) b_j(\\tau - nT)\\,d\\tau = \\rho_j[n]. \\tag{6.13}$$
<p>So sánh với (6.12), giá trị bộ lọc tại thời điểm $t = (n + 1)T$ chính là phép chiếu $\\rho_j[n]$ của tín hiệu $\\rho(t)$ lên tín hiệu trong cơ sở trực chuẩn định nghĩa trong chu kỳ này. Nói cách khác, bộ lọc phối hợp cho phép tính các phép chiếu $\\rho_j[n]$ không chỉ cho chu kỳ đầu tiên mà còn cho chu kỳ bất kỳ được định nghĩa trong khoảng thời gian $[nT, (n + 1)T]$. Giá trị phép chiếu $\\rho_j[n]$ của tín hiệu $\\rho(t)$ trong chu kỳ $[nT, (n + 1)T]$ có thể được tính qua việc lấy giá trị đầu ra của bộ lọc phối hợp tại thời điểm tương ứng là bội số của chu kỳ $T$. Tổng quát lại, việc tính trực tiếp phép chiếu sử dụng tích phân có thể được thay thế bằng việc sử dụng bộ lọc phối hợp và lấy mẫu giá trị đầu ra của bộ lọc theo tần số $R = 1/T$, tại thời điểm $t = (n + 1)T$. Tương tự như sơ đồ bộ thu với bộ lọc phối hợp cho chu kỳ đầu tiên, ta có sơ đồ bộ thu hoàn chỉnh như minh họa tại Hình 6.7.</p>

<div class="th-note">
<b>[Hình 6.7]</b> Bộ thu hoàn chỉnh với bộ lọc phối hợp trong trường hợp tổng quát.
</div>

<p>Một vấn đề cần quan tâm là đồng bộ ký tự để xác định thời điểm lấy mẫu cho bộ lọc phối hợp. Như chúng ta đã biết, một chuỗi dữ liệu nhị phân được đặc trưng bởi tốc độ dòng bit $R_b$. Mỗi tín hiệu ở một chu kỳ xử lý sẽ tương ứng với tổng số $k$ bit dữ liệu và tồn tại trong khoảng thời gian $T = k T_b$. Sau đó, tốc độ truyền ký hiệu được xác định $R = 1/T$.</p>

<details class="th-ex">
  <summary>Ví dụ 6.1: Tốc độ lấy mẫu đầu ra bộ lọc phối hợp với $m = 4$ tín hiệu</summary>
  <div class="th-ex-body">
    <p>Cho chùm tín hiệu có $m = 4$ tín hiệu và mỗi ký hiệu có $k = \\log_2 m = 2$ bits. Bốn ký hiệu nhị phân truyền đi theo quá trình gán nhãn là $(00)$, $(01)$, $(10)$, và $(11)$. Các ký hiệu này được truyền đi với tần suất:</p>
    $$R = \\frac{1}{T} = \\frac{R_b}{k} = \\frac{R_b}{2}. \\tag{6.14}$$
  </div>
</details>

<p>Tại bộ thu, đầu ra của bộ lọc cũng phải được lấy mẫu với tần suất $R$. Lưu ý, giá trị danh nghĩa của $R$ là đã biết, nhưng giá trị thực tế thì không phải chính xác như vậy do liên quan đến yếu tố về giới hạn về việc không lý tưởng của phần cứng. Trong thực tế rất khó để tạo ra các bộ tạo dao động (oscillators) ở máy phát và máy thu cho giá trị giống hệt nhau về tốc độ ký hiệu $R$. Do vậy ta cần khôi phục lại tốc độ lấy mẫu chính xác từ tín hiệu nhận được. Bộ lọc phối hợp phải được lấy mẫu chính xác tại thời điểm $t = (n + 1)T$. Do đó, thông tin tham chiếu thời gian phải được định nghĩa dựa trên chu kỳ lấy mẫu ký hiệu $T$.</p>
<p>Một tiêu chí kỹ thuật quan trọng chính là việc đồng bộ ký hiệu. Cụ thể, bắt đầu từ tín hiệu nhận được, tốc độ ký hiệu và pha của tín hiệu phải được khôi phục lại chính xác. Việc đồng bộ ký tự là điều quan trọng để tính chính xác các phép chiếu và phát hiện tín hiệu truyền. Hình 6.8 minh họa đồng bộ ký hiệu sử dụng bộ lọc phối hợp và tín hiệu xung chữ nhật trong trường hợp không có nhiễu.</p>

<div class="th-note">
<b>[Hình 6.8]</b> Đồng bộ ký hiệu trong trường hợp không nhiễu.
</div>

<p>Đối với sự xuất hiện của nhiễu trắng như Hình 6.9, đồng bộ ký hiệu dựa vào tín hiệu thu có thể sẽ trở nên phức tạp hơn nhiều do méo dạng tín hiệu.</p>

<div class="th-note">
<b>[Hình 6.9]</b> Đồng bộ ký hiệu với kênh truyền AWGN.
</div>

<p>Mặc dù bộ thu sử dụng bộ lọc phối hợp được đánh giá là tối ưu trong việc phát hiện tín hiệu dưới tác động của nhiễu trắng, song trong thực tế triển khai, cấu trúc này vẫn tồn tại một số nhược điểm kỹ thuật đáng lưu ý. Trước hết, bộ thu phối hợp yêu cầu phải biết chính xác một số đặc tính của tín hiệu phát, bao gồm dạng xung, pha và thời điểm truyền. Bất kỳ sai lệch nào về thời gian hoặc pha đều làm giảm hiệu quả của bộ lọc, do biên độ đầu ra đạt cực đại khi tín hiệu thu trùng khớp hoàn toàn với đáp ứng xung bộ lọc xây dựng dựa trên cơ sở trực chuẩn. Do đó, hệ thống cần đảm bảo khả năng đồng bộ thời gian cao, điều này làm tăng độ phức tạp trong thiết kế và điều khiển.</p>
<p>Ngoài ra, bộ lọc phối hợp chỉ tối ưu trong môi trường có nhiễu trắng Gaussian; khi môi trường truyền bị ảnh hưởng bởi nhiễu màu, fading, hoặc các biến dạng do kênh đa đường, đa người dùng, hiệu suất của bộ lọc phối hợp sẽ suy giảm đáng kể. Trong những trường hợp này, các kỹ thuật lọc thích nghi hoặc cân bằng kênh thường được kết hợp để cải thiện hiệu quả. Hơn nữa, so với bộ tích phân đơn giản, bộ lọc phối hợp có độ phức tạp tính toán cao hơn, do yêu cầu thực hiện phép lọc với tín hiệu đảo thời gian, đặc biệt đối với các xung có dạng phi chuẩn. Điều này dẫn đến chi phí xử lý tăng và đòi hỏi phần cứng mạnh hơn. Cuối cùng, trong các hệ thống mà tín hiệu phát thay đổi liên tục hoặc không thể xác định trước, bộ lọc phối hợp trở nên kém hiệu quả hoặc không khả thi để triển khai. Vì vậy, dù có nhiều ưu điểm vượt trội, việc sử dụng bộ lọc phối hợp cần được cân nhắc kỹ lưỡng trong bối cảnh ứng dụng thực tế.</p>
`,
      svg: null
    },
    {
      heading: "6.5 Bộ thu tương quan",
      bodyHtml: `
<p>Bên cạnh hai sơ đồ bộ thu theo không gian tín hiệu dựa vào cơ sở trực chuẩn, chúng ta có thể xây dựng theo một cách tiếp cận khác gọi là bộ thu tương quan (correlation receiver). Bộ thu tương quan được xây dựng từ việc thay thế phương pháp tính phép chiếu sử dụng tích phân. Phép chiếu tích phân sẽ được thay thế bằng phép tính giá trị tương quan. Bắt đầu từ tiêu chuẩn tối thiểu hóa xác suất lỗi sử dụng khoảng cách Euclid:</p>
$$\\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in M} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i). \\tag{6.15}$$
<p>Xem xét cụ thể hơn khoảng cách giữa tín hiệu nhận $\\boldsymbol{\\rho}$ và tín hiệu $\\mathbf{s}_i$ như sau:</p>
$$d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) = \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2 = \\sum_{j=1}^{d} \\rho_j^2 + \\sum_{j=1}^{d} s_{ij}^2 - 2 \\sum_{j=1}^{d} \\rho_j s_{ij}, \\tag{6.16}$$
<p>với lưu ý $\\boldsymbol{\\rho} = (\\rho_1, \\ldots, \\rho_d)$ và $\\mathbf{s}_i = (s_{i1}, \\ldots, s_{id})$. Thay (6.16) vào (6.15), chúng ta thu được kết quả sau:</p>
$$\\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in M} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i) = \\arg\\min_{\\mathbf{s}_i \\in M} \\left(\\sum_{j=1}^{d} \\rho_j^2 + \\sum_{j=1}^{d} s_{ij}^2 - 2 \\sum_{j=1}^{d} \\rho_j s_{ij}\\right). \\tag{6.17}$$
<p>Bởi vì $\\arg\\min_{\\mathbf{s}_i \\in M} d_E^2(\\boldsymbol{\\rho}, \\mathbf{s}_i)$ không phụ thuộc $\\rho_j$, $\\forall j$ <i>(ý chỉ hạng tử $\\sum_{j=1}^{d} \\rho_j^2$ không phụ thuộc vào $\\mathbf{s}_i$)</i>, (6.17) được tối giản như sau:</p>
$$\\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in M} \\left(\\sum_{j=1}^{d} s_{ij}^2 - 2 \\sum_{j=1}^{d} \\rho_j s_{ij}\\right) = \\arg\\max_{\\mathbf{s}_i \\in M} \\left(\\sum_{j=1}^{d} \\rho_j s_{ij} - \\frac{1}{2} \\sum_{j=1}^{d} s_{ij}^2\\right). \\tag{6.18}$$
<p>Lưu ý rằng năng lượng của tín hiệu $\\mathbf{s}_i$ được tính $E_{\\mathbf{s}_i} = \\sum_{j=1}^{d} s_{ij}^2$, (6.18) được diễn đạt lại như sau:</p>
$$\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in M} \\left(\\sum_{j=1}^{d} \\rho_j s_{ij} - \\frac{1}{2} E_{\\mathbf{s}_i}\\right). \\tag{6.19}$$
<p>Bây giờ xem xét phép chiếu tín hiệu nhận $\\rho(t)$ lên tín hiệu $s_i(t)$ trong chùm tín hiệu:</p>
$$\\int_0^T \\rho(t) s_i(t)\\,dt \\overset{(a)}{=} \\int_0^T \\rho(t) \\left(\\sum_{j=1}^{d} s_{ij} b_j(t)\\right) dt = \\sum_{j=1}^{d} s_{ij} \\int_0^T \\rho(t) b_j(t)\\,dt \\overset{(b)}{=} \\sum_{j=1}^{d} s_{ij} \\rho_j, \\tag{6.20}$$
<p>với (a) sử dụng định nghĩa không gian tín hiệu; (b) sử dụng phép chiếu của tín hiệu nhận lên véc-tơ cơ sở. Kết quả trong (6.20) là giá trị tương quan giữa tín hiệu nhận được $\\rho(t)$ và tín hiệu $s_i(t)$ thuộc chùm tín hiệu định nghĩa ở bên phát. Kết hợp (6.19) và (6.20), chúng ta có tiêu chuẩn ML dựa trên giá trị tương quan như sau:</p>
$$\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in M} \\left(\\int_0^T \\rho(t) s_i(t)\\,dt - \\frac{1}{2} E_{\\mathbf{s}_i}\\right). \\tag{6.21}$$
<p>Từ cơ sở lý thuyết trên, chúng ta xây dựng sơ đồ bộ thu tương quan như Hình 6.10.</p>

<div class="th-note">
<b>[Hình 6.10]</b> Bộ thu tương quan.
</div>

<p>Bộ thu tương quan là một cấu trúc quan trọng trong hệ thống thông tin số, đặc biệt được sử dụng để phát hiện tín hiệu trong môi trường có nhiễu. Nguyên lý hoạt động của bộ thu tương quan dựa trên việc đo độ tương đồng (tương quan) giữa tín hiệu thu và các tín hiệu mẫu trong chùm tín hiệu đã biết tương ứng với từng ký hiệu truyền. Mỗi tín hiệu mẫu này đại diện cho một tín hiệu đã được điều chế tại phía phát. Cụ thể, bộ thu thực hiện phép nhân giữa tín hiệu thu $\\rho(t)$ và từng tín hiệu mẫu $s_i(t)$, sau đó thực hiện phép tích phân trong chu kỳ của tín hiệu. Kết quả của phép tích phân chính là giá trị tương quan giữa tín hiệu thu và tín hiệu mẫu. Tín hiệu mẫu nào cho kết quả tương quan lớn nhất sẽ được chọn là tín hiệu đã được truyền <i>(với các tín hiệu cùng năng lượng; trường hợp tổng quát cần trừ $\\frac{1}{2} E_{\\mathbf{s}_i}$ như (6.21))</i>. Quá trình này có thể được thực hiện lần lượt với tất cả các mẫu tín hiệu trong chùm tín hiệu, hoặc tối ưu hơn bằng cách sử dụng cấu trúc véc-tơ và các phép nội suy.</p>
`,
      svg: null
    },
    {
      heading: "6.6 So sánh các bộ thu",
      bodyHtml: `
<p>Tại mỗi chu kỳ tín hiệu, bộ thu sử dụng bộ lọc phối hợp cần định nghĩa $d$ đáp ứng xung và một bộ quyết định dựa trên khoảng cách Euclid. Trong khi đó, bộ thu tương quan cần dùng $m$ bộ tương quan ($m \\geq d$) và một bộ quyết định dựa trên giá trị ML lớn nhất. Về mặt toán học, bộ thu tương quan được xem là tương đương với bộ thu sử dụng bộ lọc phối hợp, vì cả hai đều cho kết quả tối ưu theo tiêu chí cực đại xác suất đúng (maximum likelihood) trong môi trường có nhiễu Gaussian. Tuy nhiên, sự khác biệt chính nằm ở cách triển khai: bộ lọc phối hợp sử dụng bộ lọc tuyến tính trong miền thời gian, trong khi bộ thu tương quan thực hiện phép nhân và tích phân trực tiếp với từng tín hiệu mẫu trong chùm tín hiệu.</p>
<p>Bộ thu tương quan có ưu điểm là trực quan, dễ hiểu và có thể áp dụng cho nhiều loại tín hiệu điều chế khác nhau. Tuy nhiên, trong thực tế, khi số lượng tín hiệu mẫu lớn hoặc tín hiệu quá dài, việc thực hiện phép tương quan trực tiếp sẽ đòi hỏi nhiều tài nguyên tính toán. Vì vậy, trong các hệ thống hiện đại, bộ thu tương quan thường được triển khai dưới dạng tín hiệu số và tối ưu bằng phần mềm hoặc phần cứng chuyên dụng.</p>
`,
      svg: null
    },
    {
      heading: "6.7 Tổng kết chương",
      bodyHtml: `
<p>Trong chương này, chúng ta đã chuyển từ lý thuyết không gian tín hiệu sang các kiến trúc bộ thu cụ thể trong hệ thống thông tin số. Các nội dung chính gồm:</p>
<ul>
  <li>Xây dựng bộ thu theo không gian tín hiệu, thực hiện phép chiếu tín hiệu nhận lên cơ sở trực chuẩn để quyết định ký hiệu.</li>
  <li>Triển khai phép chiếu bằng hai phương pháp: sử dụng bộ tích phân và sử dụng bộ lọc phối hợp, trong đó bộ lọc phối hợp tối ưu SNR tại thời điểm lấy mẫu trong môi trường AWGN.</li>
  <li>Mở rộng kiến trúc bộ thu cho nhiều chu kỳ ký hiệu và xử lý vấn đề đồng bộ ký hiệu.</li>
  <li>Giới thiệu bộ thu tương quan như một cách tiếp cận trực tiếp từ tín hiệu nhận với các tín hiệu mẫu, và phân tích mối quan hệ tương đương với bộ lọc phối hợp.</li>
  <li>So sánh ưu, nhược điểm và điều kiện ứng dụng của từng loại bộ thu.</li>
</ul>
<p>Những kiến thức này đóng vai trò quan trọng trong thiết kế và tối ưu hóa bộ thu tín hiệu số, giúp lựa chọn cấu trúc phù hợp với điều kiện kênh truyền và yêu cầu hệ thống.</p>
`,
      svg: null
    },
    {
      heading: "6.8.1 Bài tập tự luận",
      bodyHtml: `
<p><b>Bài tập 6.1.</b> Cho tín hiệu $s(t)$ được định nghĩa như sau:</p>
$$s(t) = \\begin{cases} 1, & 0 \\leq t \\leq T, \\\\ 0, & t \\notin [0, T], \\end{cases} \\tag{6.22}$$
<p><i>(tức là bằng $1$ nếu $0 \\leq t \\leq T$, và bằng $0$ trong trường hợp khác.)</i> Hãy thực hiện các yêu cầu sau:</p>
<ol type="a">
  <li>Định nghĩa và vẽ bộ lọc phối hợp $h(t)$ cho tín hiệu $s(t)$.</li>
  <li>Cho tín hiệu $s(t)$ qua bộ lọc phối hợp $h(t)$. Định nghĩa và vẽ dạng xung của tín hiệu $y(t)$ sau bộ lọc.</li>
</ol>

<p><b>Bài tập 6.2.</b> Cho chùm tín hiệu $M = \\{s_1(t) = P_T(t), s_2(t) = -P_T(t)\\}$, thực hiện các yêu cầu sau:</p>
<ol type="a">
  <li>Vẽ dạng sóng truyền cho chuỗi $\\mathbf{u}_T = (101010\\ldots)$.</li>
  <li>Xác định bộ lọc phối hợp.</li>
  <li>Vẽ đầu ra bộ lọc phối hợp (trong trường hợp không tạp âm).</li>
  <li>Kiểm chứng giá trị mẫu đầu ra MF (tại $t = (n + 1)T$) với các ký tự đã truyền.</li>
</ol>

<p><b>Bài tập 6.3.</b> Giả sử có chùm tín hiệu nhị phân $M = \\{s_1(t) = A\\cos(2\\pi f_c t), s_2(t) = -A\\cos(2\\pi f_c t)\\}$ với $0 \\leq t < T$.</p>
<ol type="a">
  <li>Xây dựng cơ sở trực chuẩn $B$.</li>
  <li>Tính các hệ số chiếu $\\rho_j$ khi tín hiệu nhận được là $s_1(t)$ bị cộng thêm nhiễu trắng Gaussian $n(t)$.</li>
  <li>Áp dụng tiêu chuẩn ML để xác định ký tự thu.</li>
</ol>

<p><b>Bài tập 6.4.</b> Một hệ thống sử dụng điều chế QPSK với $m = 4$ tín hiệu trong chùm $M$, mỗi ký hiệu mang $k = 2$ bit.</p>
<ol type="a">
  <li>Viết biểu thức toán học của các tín hiệu $s_i(t)$ trong $M$.</li>
  <li>Xây dựng sơ đồ bộ thu dùng bộ lọc phối hợp cho hệ thống này.</li>
  <li>Mô phỏng tín hiệu thu và đầu ra bộ lọc phối hợp khi có nhiễu AWGN với $E_b/N_0 = 10$ dB.</li>
</ol>

<p><b>Bài tập 6.5.</b> Trong một hệ thống, tốc độ bit $R_b = 1$ Mbps và mỗi ký hiệu mang $k = 3$ bit.</p>
<ol type="a">
  <li>Xác định tốc độ ký hiệu $R$ và chu kỳ ký hiệu $T$.</li>
  <li>Cho biết tần suất lấy mẫu cần thiết ở đầu ra bộ lọc phối hợp.</li>
  <li>Giải thích vì sao việc đồng bộ ký hiệu là quan trọng trong hệ thống này.</li>
</ol>

<p><b>Bài tập 6.6.</b> Một bộ thu tương quan sử dụng $m = 3$ tín hiệu trong chùm $M$, mỗi tín hiệu có năng lượng khác nhau: $E_{s_1} = 1$, $E_{s_2} = 2$, $E_{s_3} = 1.5$ (đơn vị: Joule).</p>
<ol type="a">
  <li>Viết tiêu chuẩn quyết định ML dưới dạng giá trị tương quan và năng lượng tín hiệu.</li>
  <li>Với các giá trị tương quan đo được lần lượt là $R_{\\rho, s_1} = 0.9$, $R_{\\rho, s_2} = 1.5$, $R_{\\rho, s_3} = 1.0$, xác định tín hiệu được chọn.</li>
</ol>

<p><b>Bài tập 6.7.</b> Giả sử tín hiệu phát là $s(t) = \\sqrt{\\frac{2 E_b}{T}}\\cos(2\\pi f_c t)$, truyền qua kênh AWGN với mật độ phổ công suất $N_0/2$.</p>
<ol type="a">
  <li>Xây dựng bộ lọc phối hợp tối ưu cho tín hiệu này.</li>
  <li>Tính tỷ số SNR tại đầu ra bộ lọc phối hợp.</li>
  <li>So sánh SNR đầu ra của bộ lọc phối hợp với SNR khi dùng bộ tích phân thông thường.</li>
</ol>

<p><b>Bài tập 6.8.</b> Cho hệ thống truyền thông $r(t) = s(t) + n(t)$ với $s(t)$ là tín hiệu phát và $n(t)$ là nhiễu AWGN. Chứng minh nếu lựa chọn bộ lọc phối hợp:</p>
$$h(t) = s(T - t), \\tag{6.23}$$
<p>thì SNR sẽ đạt cực đại.</p>
`,
      svg: null
    }
  ],
  examTraps: []
});
