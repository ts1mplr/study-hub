window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 3,
  title: "Các hệ thống truyền thông kỹ thuật số",
  slide: "Lec03",
  pages: "tr. 38–53",
  summary: "Chương 2 đã trình bày các khái niệm nền tảng về tín hiệu, phổ, lấy mẫu và lượng tử hóa trong quá trình chuyển đổi tín hiệu tương tự sang tín hiệu số. Trên cơ sở đó, chương này đi sâu vào các hệ thống truyền thông kỹ thuật số, nơi dữ liệu được mã hóa, điều chế và truyền qua các kênh vật lý dưới dạng tín hiệu số. Nội dung chương sẽ tập trung vào mô hình tổng quát của hệ thống truyền thông số, vai trò của chuỗi nhị phân, kênh truyền có dây và không dây, chùm tín hiệu, không gian Hamming, quá trình gán nhãn nhị phân, và cách xây dựng dạng sóng truyền. Những kiến thức này là nền tảng quan trọng để hiểu các kỹ thuật xử lý tín hiệu số và thiết kế hệ thống truyền thông hiệu quả trong các ứng dụng hiện đại.",
  sections: [
    {
      heading: "3.1 Các khái niệm cơ bản về các hệ thống truyền thông số",
      bodyHtml: `
<p>Hệ thống truyền thông số là một phương pháp truyền tải thông tin trong đó tín hiệu được mã hóa và điều chế thành tín hiệu số để dễ dàng truyền qua kênh truyền thông [PS01]. Các kỹ thuật số giúp tăng cường khả năng chống nhiễu, bảo mật thông tin và tối ưu hóa hiệu quả truyền tải. Với sự phát triển nhanh chóng của các công nghệ số, hệ thống truyền thông số đã trở thành nền tảng cho hầu hết các ứng dụng hiện đại. Một số hệ thống truyền thông số tiêu biểu như các thế hệ mạng truyền thông (generation) 2G/3G/4G/5G, hệ thống thông tin vệ tinh, hệ thống thông tin quang, bộ điều giải (modem-modulator-demodulator).</p>
<p>Trong các hệ thống truyền thông kỹ thuật số, các chuỗi dữ liệu nhị phân là cơ sở để biểu diễn, lưu trữ và truyền tải thông tin. Hệ nhị phân $\\{0, 1\\}$ cấu tạo thành các chuỗi dữ liệu nhị phân. Hệ thống truyền thông kỹ thuật số sử dụng các ký hiệu nhị phân (bit) để biểu diễn thông tin, trong đó mỗi bit có thể có một trong hai trạng thái: <code>0</code> hoặc <code>1</code>. Chuỗi dữ liệu nhị phân là một dãy các ký hiệu được tạo thành từ hai trạng thái cơ bản này. Mỗi phần tử trong chuỗi này được gọi là một bit (binary digit). Ví dụ về chuỗi dữ liệu nhị phân: $\\mathbf{u} = (010101)$; $\\mathbf{u} = (1100110011)$; $\\mathbf{u} = (001010111010)$. Dữ liệu truyền đi có thể là tương tự hoặc số.</p>
<p>Một thành phần quan trọng trong hệ thống truyền thông số là kênh truyền (channel). Về mặt vật lý, kênh truyền có thể là không dây hoặc có dây [TV05].</p>
<p><b>Kênh có dây (wired channel)</b> sử dụng các vật chất dẫn để truyền dữ liệu, như dây cáp đồng, cáp quang, và các loại cáp khác. Một số đặc điểm của kênh có dây:</p>
<ul>
  <li><b>Độ tin cậy cao:</b> Các kênh có dây thường ít bị nhiễu hơn so với kênh không dây, do đó cung cấp độ tin cậy cao hơn.</li>
  <li><b>Băng thông lớn:</b> Kênh có dây, đặc biệt là cáp quang, có khả năng truyền tải dữ liệu với băng thông rất lớn.</li>
  <li><b>Khoảng cách truyền:</b> Khoảng cách truyền của kênh có dây có thể hạn chế bởi độ suy hao của tín hiệu trong cáp. Tuy nhiên, cáp quang có thể truyền dữ liệu qua khoảng cách rất xa với ít suy hao.</li>
  <li><b>Bảo mật:</b> Kênh có dây thường an toàn vì chúng khó bị đánh cắp hoặc nghe trộm tín hiệu.</li>
</ul>
<p><b>Kênh không dây (wireless channel)</b> sử dụng sóng vô tuyến, sóng vi ba, sóng hồng ngoại, và các dạng sóng điện từ khác để truyền dữ liệu. Một số đặc điểm của kênh không dây bao gồm:</p>
<ul>
  <li><b>Linh hoạt:</b> Kênh không dây không yêu cầu kết nối vật lý, do đó dễ dàng triển khai và di chuyển.</li>
  <li><b>Phạm vi rộng:</b> Sóng vô tuyến có thể truyền dữ liệu qua khoảng cách rộng mà không cần dây cáp.</li>
  <li><b>Nhiễu và suy hao:</b> Kênh không dây dễ bị nhiễu từ các nguồn sóng khác và các yếu tố môi trường như thời tiết, vật cản.</li>
  <li><b>Bảo mật:</b> Dữ liệu truyền qua kênh không dây dễ bị nghe trộm hơn, do đó yêu cầu các biện pháp bảo mật mạnh mẽ hơn như mã hóa.</li>
</ul>
<p>Nếu thông tin tương tự (analog) như giọng nói và video được truyền đi, hệ thống cần tiến hành lấy mẫu và lượng tử hóa để tạo chuỗi nhị phân. Quá trình lấy mẫu (sampling) nhằm chuyển tín hiệu liên tục theo thời gian thành tín hiệu rời rạc bằng cách lấy giá trị tín hiệu tại các thời điểm cách đều nhau. Lượng tử hóa (quantization) có vai trò chuyển các giá trị biên độ liên tục của tín hiệu lấy mẫu thành các giá trị rời rạc. Sau khi có dữ liệu số, hệ thống có thể tạo chuỗi dữ liệu nhị phân. Những chuỗi bit này có thể được truyền qua các hệ thống truyền thông kỹ thuật số, cho dù là qua các kênh truyền có dây hay không dây. Hình 3.1 mô tả quá trình chuyển đổi tín hiệu tương tự thành tín hiệu số thông qua lấy mẫu và lượng tử hóa.</p>
<div class="th-note">[Hình 3.1: Minh họa quá trình lấy mẫu và lượng tử hóa]</div>
      `,
      svg: null
    },
    {
      heading: "3.2 Một số đại lượng đặc trưng các hệ thống truyền thông kỹ thuật số",
      bodyHtml: `
<p><b>Tốc độ truyền dòng bit (bit-rate):</b> Các chuỗi dữ liệu nhị phân được đặc trưng bởi tốc độ bit (bit rate). Cụ thể, tốc độ bit là số bit được truyền qua một kết nối mạng hoặc một kênh truyền dẫn trong một giây. Đơn vị đo thường được sử dụng cho tốc độ truyền dòng bit là bits per second (bps) hoặc các đơn vị lớn hơn như kilobits per second (kbps), megabits per second (Mbps), gigabits per second (Gbps), và terabits per second (Tbps). Tốc độ bit quyết định tốc độ mà dữ liệu có thể được truyền đi hoặc nhận được qua mạng hoặc các thiết bị kết nối. Đây là một khái niệm quan trọng để đánh giá hiệu suất và khả năng của các hệ thống truyền thông và mạng.</p>
<p><b>Băng thông (bandwidth):</b> Các chuỗi dữ liệu nhị phân muốn được truyền qua một kênh có dây hay không dây thì đều phải được chuyển sang một dạng sóng $s(t)$. Dạng sóng $s(t)$ được đặc trưng bởi phổ mật độ công suất của nó $G_s(f)$ thông qua phép biến đổi Fourier. Từ đó, băng thông ($B$ [Hz]) là khoảng tần số chứa “phần có ý nghĩa quan trọng” của $G_s(f)$. Một khái niệm quan trọng khác là băng tần (frequency band). Băng tần là một khoảng trong miền tần số, xác định bởi tần số thấp và tần số cao. Thuật ngữ này có thể đề cập đến tần số vô tuyến hoặc phổ. Dải tần số của một hệ thống là phạm vi mà nó cung cấp hiệu suất tốt nhất, chẳng hạn như mức tín hiệu hữu ích với độ méo chấp nhận được.</p>
<p><b>Công suất:</b> Công suất tín hiệu nhận được ký hiệu là $S$ [W] hoặc [dBm] và nó phụ thuộc vào công suất truyền tín hiệu. Một đặc trưng của hệ thống bởi tỷ số công suất tín hiệu trên nhiễu (SNR - signal-to-noise ratio) tại phía bộ thu. SNR là tỷ lệ giữa công suất tín hiệu (signal power) và công suất nhiễu (noise power) trong một kênh truyền hoặc môi trường. SNR được đo bằng đơn vị decibel (dB) và là một chỉ số quan trọng cho chất lượng của tín hiệu nhận được. Nếu SNR cao, tức là tín hiệu càng mạnh hơn so với nhiễu, thì tín hiệu nhận được sẽ được cải thiện.</p>
<p><b>Xác suất lỗi:</b> Từ chuỗi dữ liệu nhị phân $\\mathbf{u}_T = (u_T[i]), \\forall i$, thông qua xử lý tín hiệu ở phía phát ta thu được dạng sóng truyền $s(t)$. Do tính ngẫu nhiên và suy hao của môi trường truyền dẫn (kênh thực tế không lý tưởng), dạng sóng nhận $r(t)$ nhìn chung sẽ khác dạng sóng truyền $s(t)$, cụ thể $r(t) \\neq s(t)$. Từ tín hiệu nhận $r(t)$, phía thu sẽ giải mã ra chuỗi dữ liệu nhị phân $\\mathbf{u}_R = (u_R[i])$. Xác suất lỗi bít được định nghĩa là $\\Pr(u_R[i] \\neq u_T[i])$. Trong hệ thống thực tế, thuật ngữ BER là viết tắt của “bit error rate” (tỷ lệ lỗi bit) đo lường tỷ lệ bit bị sai trong một dãy bit được truyền qua một kênh truyền dẫn hoặc môi trường truyền thông. Trong hệ thống truyền thông số, lỗi bit có thể xảy ra do nhiễu, suy giảm tín hiệu, hoặc các vấn đề khác gây ra trong quá trình truyền dẫn. BER thường được đo bằng số lượng bit bị sai so với tổng số bit được truyền và thường được biểu diễn dưới dạng phần trăm hoặc dưới dạng số thập phân như $1 \\times 10^{-6}$ (1 lỗi bit trên 1 triệu bit truyền).</p>
<p><b>Độ phức tạp (complexity):</b> Độ phức tạp của hệ thống truyền thông là mức độ phức tạp trong việc thiết kế, triển khai và vận hành hệ thống, chịu ảnh hưởng bởi nhiều yếu tố. Trước hết, kiến trúc hệ thống càng nhiều thành phần như máy phát, máy thu, bộ mã hóa, giải mã, điều chế thì càng phức tạp. Thêm vào đó, các kỹ thuật xử lý tín hiệu như mã hóa, điều chế, lọc, đồng bộ hóa và sửa lỗi cũng góp phần làm tăng độ phức tạp nếu sử dụng các thuật toán tiên tiến. Môi trường truyền dẫn cũng là yếu tố quan trọng, hệ thống truyền trong môi trường không dây, nhiều nhiễu hoặc đa đường sẽ đòi hỏi kỹ thuật cao hơn như MIMO, OFDM. Ngoài ra, yêu cầu về tốc độ truyền cao, băng thông lớn và độ tin cậy, bảo mật cao cũng làm tăng nhu cầu xử lý, dẫn đến hệ thống trở nên phức tạp hơn. Nói chung, hệ thống càng hiện đại và hiệu suất cao thì thường đi kèm với độ phức tạp lớn hơn.</p>
<p><b>Độ trễ:</b> Độ trễ của hệ thống truyền thông là khoảng thời gian từ khi dữ liệu được xử lý ở bên phát cho đến khi được khôi phục hoàn chỉnh ở bên thu. Quá trình này bao gồm nhiều giai đoạn khác nhau. Trước tiên, dữ liệu phải trải qua quá trình xử lý, mã hóa và điều chế tại phía phát, gây ra một độ trễ nhất định. Tiếp theo, nếu có hàng đợi trong hệ thống, dữ liệu có thể phải chờ đợi trước khi được truyền đi. Khi dữ liệu bắt đầu được truyền, nó mất một khoảng thời gian để được đưa đầy đủ vào kênh truyền - gọi là độ trễ truyền. Sau đó, tín hiệu cần thời gian để lan truyền qua kênh vật lý đến đầu thu, phụ thuộc vào khoảng cách và đặc điểm môi trường truyền - được gọi là độ trễ lan truyền. Cuối cùng, tại bên thu, tín hiệu sẽ được giải điều chế, giải mã và khôi phục lại dữ liệu gốc, cũng tạo ra một phần độ trễ. Tổng hợp tất cả các thành phần này tạo nên độ trễ toàn bộ của hệ thống, ảnh hưởng trực tiếp đến hiệu năng và khả năng đáp ứng trong các ứng dụng như truyền thông.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.1. Điều kiện thiết kế hệ thống truyền thông kỹ thuật số</summary>
  <div class="th-ex-body">
    <p>Xây dựng một hệ thống truyền thông kỹ thuật số với các điều kiện: Dữ liệu có tốc độ bit $R_b = 34$ Mbps; trên vùng tần số có độ rộng băng thông $B = 20$ [MHz] và tần số trung tâm $f_c = 18$ GHz; đảm bảo tối thiểu $\\text{BER} = 10^{-7}$ trong điều kiện công suất tín hiệu nhận $S = -40$ [dBm]; với độ trễ tối đa $D = 500$ [ms] và tối thiểu độ phức tạp.</p>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.3 Chuỗi dữ liệu nhị phân",
      bodyHtml: `
<p>Xem xét hệ nhị phân được cấu thành từ $\\mathbb{Z}_2 = \\{0, 1\\}$. Một chuỗi dữ liệu nhị phân $\\mathbf{u}_T$ được định nghĩa như sau: $\\mathbf{u}_T = (u_T[0], u_T[1], \\dots, u_T[i], \\dots), \\; i \\in \\mathbb{N}, \\; u_T[i] \\in \\mathbb{Z}_2$.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.2.</summary>
  <div class="th-ex-body">
    <p>Chuỗi dữ liệu nhị phân $\\mathbf{u}_T = (1101001\\dots)$.</p>
  </div>
</details>
<p>Xem xét chuỗi dữ liệu nhị phân $\\mathbf{u}_T = (u_T[0], u_T[1], \\dots, u_T[i], \\dots)$ có tốc độ bit $R_b$ [bps]. Các bit dữ liệu trong chuỗi nhị phân $\\mathbf{u}_T$, mỗi bit được đánh chỉ số $i$. Điều này chỉ ra rằng chuỗi nhị phân $\\mathbf{u}_T$ bao gồm các bit dữ liệu được sắp xếp theo thứ tự từ $u_T[0]$ đến $u_T[n]$, với $n$ là số lượng bit trong chuỗi. Mỗi bit $u_T[i]$ sẽ tồn tại trong khoảng $T_b = 1/R_b$ giây thỏa mãn điều kiện</p>
$$iT_b \\leq t < (i + 1)T_b \\tag{3.1}$$
<div class="th-note"><b>Lưu ý ký hiệu:</b> Với chuỗi đánh chỉ số từ $0$ gồm đúng $n$ bit, phần tử cuối cùng chính xác là $u_T[n-1]$ (từ $u_T[0]$ đến $u_T[n]$ thực tế có $n+1$ bit).</div>
<p>Tốc độ bit $R_b$ còn được xem như tần số của xung đồng hồ sử dụng để truyền chuỗi dữ liệu nhị phân $\\mathbf{u}_T$. Tần số $R_b$ xác định tần suất truyền dữ liệu qua mạng hoặc kênh truyền. Việc đồng bộ hóa tần số này giữa các thiết bị truyền nhận đóng vai trò rất quan trọng để đảm bảo dữ liệu được truyền đi và nhận về chính xác.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.3.</summary>
  <div class="th-ex-body">
    <p>Nếu tốc độ bit là $R_b = 1000$ [bps] (1000 bit mỗi giây), thì mỗi bit sẽ tồn tại trong khoảng thời gian $T_b = \\frac{1}{1000}$ giây, tức là $1$ ms. Tóm lại, thời gian tồn tại của mỗi bit trong quá trình truyền dữ liệu tỉ lệ nghịch với tốc độ truyền bit rate $R_b$.</p>
  </div>
</details>
<details class="th-ex" open>
  <summary>Ví dụ 3.4.</summary>
  <div class="th-ex-body">
    <p>Xem xét chuỗi dữ liệu nhị phân $\\mathbf{u}_T = (1101001\\dots)$, giản đồ thời gian được minh họa như trong Hình 3.2.</p>
  </div>
</details>
<div class="th-note">[Hình 3.2: Ví dụ chuỗi dữ liệu nhị phân]</div>

<h4>Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng</h4>
<p>Xem xét $\\mathbf{u}_T = (u_T[0], u_T[1], \\dots, u_T[i], \\dots)$ thỏa mãn các điều kiện sau:</p>
<ul>
  <li>Các bit của nó độc lập thống kê với nhau, nghĩa là
    $$\\Pr(u_T[i] \\mid u_T[j]) = \\Pr(u_T[i]). \\tag{3.2}$$
    Điều này chỉ ra rằng các bit trong chuỗi nhị phân $\\mathbf{u}_T$ không ảnh hưởng lẫn nhau. Xác suất xuất hiện của một bit tại vị trí $i$ không phụ thuộc vào giá trị của bất kỳ bit nào khác tại vị trí $j$ với điều kiện $i \\neq j$. Nói cách khác, mỗi bit được tạo ra một cách độc lập.</li>
  <li>Xác suất xuất hiện của bit <code>0</code> và bit <code>1</code> là tương đồng, nghĩa là $\\Pr(u_T[i] = 0) = \\Pr(u_T[i] = 1), \\forall i$. Điều này chỉ ra rằng xác suất để một bit bất kỳ trong chuỗi nhị phân $\\mathbf{u}_T$ là <code>0</code> bằng với xác suất để bit đó là <code>1</code>. Nói cách khác, mỗi bit có xác suất bằng nhau để là <code>0</code> hoặc <code>1</code>, tức là xác suất này là $0.5$ cho mỗi giá trị. Đây là đặc điểm của một chuỗi dữ liệu nhị phân ngẫu nhiên và cân bằng, trong đó không có sự ưu tiên cho bit nào cụ thể.</li>
</ul>
<p>Chuỗi nhị phân ngẫu nhiên lý tưởng là một đối tượng toán học quan trọng trong các lĩnh vực như lý thuyết thông tin, xử lý tín hiệu, mật mã học và khoa học máy tính. Các bit nhị phân (<code>0</code> và <code>1</code>) phân bố sao cho các tính chất thống kê và phổ tần của nó tương đương với một quá trình ngẫu nhiên thực sự, tức là không thể dự đoán và không chứa bất kỳ quy luật định hình nào. Về mặt xác suất, một chuỗi nhị phân ngẫu nhiên lý tưởng có tỷ lệ xuất hiện của các bit <code>0</code> và <code>1</code> xấp xỉ bằng nhau khi độ dài chuỗi tiến tới vô hạn, đồng thời hàm tự tương quan của chuỗi bằng không tại mọi độ trễ khác không, cho thấy tính độc lập thống kê giữa các phần tử trong chuỗi. Trong miền tần số, phổ năng lượng của chuỗi phân bố đều trên toàn dải.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.5.</summary>
  <div class="th-ex-body">
    <p>Xem xét chuỗi dữ liệu nhị phân $\\mathbf{u}_T$ và dạng sóng truyền $s(t)$ của chuỗi này theo mã NRZ lưỡng cực (sẽ học về sau).</p>
  </div>
</details>
<div class="th-note">[Hình 3.3: Ví dụ biểu diễn NRZ lưỡng cực — bit ‘1’ → tín hiệu $+V$, bit ‘0’ → tín hiệu $-V$ cho chuỗi $u_T = (1101001\\dots)$ trên các mốc $T_b, 2T_b, \\dots, 7T_b$]</div>
<details class="th-ex" open>
  <summary>Ví dụ 3.6.</summary>
  <div class="th-ex-body">
    <p>Xem xét chuỗi nhị phân $\\mathbf{u}_T = (1101001\\dots)$ và xung hình chữ nhật $P_{T_b}(t)$ được định nghĩa như sau</p>
    $$P_{T_b}(t) = \\begin{cases} 1, & \\text{nếu } 0 < t \\leq T_b, \\\\ 0, & \\text{trường hợp khác}. \\end{cases} \\tag{3.3}$$
    <p>Thực hiện phép gán $u_T[i] = 1$ cho sóng $+V P_{T_b}(t)$ và $u_T[i] = 0$ cho sóng $-V P_{T_b}(t)$. Dạng sóng truyền $s(t)$ được biểu diễn như trong Hình 3.4.</p>
  </div>
</details>
<div class="th-note">[Hình 3.4: Ví dụ biểu diễn các dạng sóng truyền — Xung hình chữ nhật $P_{T_b}(t)$ trong khoảng thời gian $T_b$; hai tín hiệu tồn tại: $u_T(i)=1 \\to +V P_{T_b}(t - iT_b)$ và $u_T(i)=0 \\to -V P_{T_b}(t - iT_b)$]</div>
      `,
      svg: {
        kind: "waveform",
        bits: "1101001",
        mode: "bipolar_nrz",
        caption: "Minh họa dạng sóng NRZ lưỡng cực (Hình 3.3 / 3.4) cho chuỗi u_T = (1101001)."
      }
    },
    {
      heading: "3.4 Chùm tín hiệu",
      bodyHtml: `
<p>Dữ liệu nhị phân sẽ được bên phát ánh xạ sang tín hiệu trước khi truyền đi xa. Một chùm tín hiệu $\\mathcal{M}$ được định nghĩa là tập hợp các tín hiệu</p>
$$\\mathcal{M} = \\{s_1(t), \\dots, s_i(t), \\dots, s_m(t)\\}, \\tag{3.4}$$
<p>trong đó số phần tử của chùm tín hiệu $\\mathcal{M}$ là $m$ tín hiệu, được đánh số từ $s_1(t)$ đến $s_m(t)$. Chú ý, để tối ưu hóa hệ thống thường chọn $m = 2^k$ với $k$ là số bit được truyền đồng thời. Chẳng hạn, nếu muốn truyền $3$ bit đồng thời $k = 3$, thì số lượng tín hiệu $m = 2^3 = 8$. Giả thiết rằng tất cả các tín hiệu $s_i(t)$ đều có miền thời gian hữu hạn, tức là chúng chỉ tồn tại trong một khoảng thời gian nhất định</p>
$$0 \\leq t < T = kT_b \\iff 0 \\leq t < kT_b. \\tag{3.5}$$
<p>Điều này có nghĩa là mỗi tín hiệu $s_i(t)$ chỉ tồn tại trong khoảng thời gian từ $0$ đến $T$, và khoảng thời gian này bằng $k$ lần khoảng thời gian bit $T_b$. Ý nghĩa cụ thể:</p>
<ul>
  <li><b>Miền thời gian hữu hạn:</b> Tất cả các tín hiệu trong chùm $\\mathcal{M}$ chỉ tồn tại trong khoảng thời gian hữu hạn từ $0$ đến $T$ và không thể kéo dài vô hạn.</li>
  <li><b>$T = kT_b$:</b> Khoảng thời gian $T$ của tín hiệu gấp $k$ lần khoảng thời gian của một bit $T_b$. Điều này chỉ ra rằng thời gian tồn tại của mỗi tín hiệu trong chùm $\\mathcal{M}$ là $k$ lần thời gian cần thiết để truyền một bit đơn lẻ.</li>
</ul>
<details class="th-ex" open>
  <summary>Ví dụ 3.7.</summary>
  <div class="th-ex-body">
    <p>Nếu $k = 5$ và khoảng thời gian bit $T_b$ là $1$ ms, thì khoảng thời gian $T$ mà mỗi tín hiệu $s_i(t)$ tồn tại sẽ là $T = kT_b = 5$ [ms].</p>
  </div>
</details>
<details class="th-ex" open>
  <summary>Ví dụ 3.8.</summary>
  <div class="th-ex-body">
    <p>Một chùm tín hiệu $\\mathcal{M} = \\{s_1(t), s_2(t)\\}$ với $m = 2$ gồm $2$ tín hiệu $s_1(t)$ và $s_2(t)$ được định nghĩa như sau</p>
    $$\\mathcal{M} = \\{s_1(t) = +V P_T(t), \\; s_2(t) = -V P_T(t)\\}, \\tag{3.6}$$
    <p>với $T$ là khoảng thời gian xung chữ nhật $P_T(t)$ có giá trị bằng $1$ và $V$ là mức điện áp. Tương tự, một chùm tín hiệu $\\mathcal{M} = \\{s_1(t), s_2(t), s_3(t), s_4(t)\\}$ với $m = 4$ được định nghĩa như sau</p>
    $$\\begin{aligned}
    \\mathcal{M} = \\{&s_1(t) = V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = V P_T(t)\\sin(2\\pi f_0 t), \\\\
    &s_3(t) = -V P_T(t)\\cos(2\\pi f_0 t), \\; s_4(t) = -V P_T(t)\\sin(2\\pi f_0 t)\\},
    \\end{aligned} \\tag{3.7}$$
    <p>với $f_0$ là tần số dao động của xung điều hòa.</p>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.5 Không gian Hamming",
      bodyHtml: `
<p>Không gian Hamming là một khái niệm trong lý thuyết mã hóa và khoa học máy tính, thường được sử dụng để mô tả cấu trúc của các dãy bit (hoặc chuỗi ký tự cố định độ dài). Cụ thể, không gian Hamming của véc tơ nhị phân $k$ bit là tập hợp tất cả các chuỗi nhị phân có độ dài $k$. Mỗi chuỗi nhị phân có thể được coi như một vector trong không gian vector, với mỗi phần tử của vector là một bit (<code>0</code> hoặc <code>1</code>).</p>
<p>Xét véc-tơ nhị phân $\\mathbf{v}$ gồm $k$ bit nhị phân $\\mathbf{v} = (u_0, \\dots, u_i, \\dots, u_{k-1}), \\; u_i \\in \\mathbb{Z}_2$, không gian Hamming $\\mathcal{H}_k$ được định nghĩa như sau</p>
$$\\mathcal{H}_k = \\{(u_0, \\dots, u_i, \\dots, u_{k-1}) \\mid \\forall u_i \\in \\mathbb{Z}_2\\}, \\tag{3.8}$$
<p>bao gồm $|\\mathcal{H}_k| = 2^k$ véc-tơ nhị phân có chiều dài $k$.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.9.</summary>
  <div class="th-ex-body">
    <p>Không gian Hamming của các véc-tơ có chiều dài $1$, $2$, và $3$ bit nhị phân được định nghĩa như sau</p>
    $$\\mathcal{H}_1 = \\{(0), (1)\\}, \\tag{3.9}$$
    $$\\mathcal{H}_2 = \\{(00), (01), (10), (11)\\}, \\tag{3.10}$$
    $$\\mathcal{H}_3 = \\{(000), (001), (010), (011), (100), (101), (110), (111)\\}. \\tag{3.11}$$
    <p>Chúng ta quan sát thấy $\\mathcal{H}_1$ có $2$ véc-tơ $1$ bit, $\\mathcal{H}_2$ có $4$ véc-tơ $2$ bit, và $\\mathcal{H}_3$ có $8$ véc-tơ $3$ bit.</p>
  </div>
</details>
<div class="th-note">[Hình 3.5: Không gian Hamming $\\mathcal{H}_2$ — 4 đỉnh (00), (01), (10), (11)]</div>
<div class="th-note">[Hình 3.6: Không gian Hamming $\\mathcal{H}_3$ — 8 đỉnh khối lập phương (000), (001), (010), (011), (100), (101), (110), (111)]</div>
<p>Trong các hệ thống truyền thông, không gian Hamming giúp trong việc thiết kế các mã hiệu quả để đảm bảo dữ liệu được truyền đi một cách chính xác. Hình 3.5 và 3.6 mô tả không gian Hamming $\\mathcal{H}_2$ và $\\mathcal{H}_3$.</p>
<p>Một khái niệm quan trọng trong chuỗi nhị phân là khoảng cách Hamming. Khoảng cách Hamming giữa hai chuỗi nhị phân có cùng độ dài là số vị trí mà tại đó hai chuỗi khác nhau. Về mặt toán học, hai chuỗi nhị phân $\\mathbf{x} = (x_1, x_2, \\dots, x_n)$ và $\\mathbf{y} = (y_1, y_2, \\dots, y_n)$ có khoảng cách Hamming được tính như sau</p>
$$d_H(\\mathbf{x}, \\mathbf{y}) = \\sum_{i=1}^{n} |x_i - y_i|. \\tag{3.12}$$
<details class="th-ex" open>
  <summary>Ví dụ 3.10.</summary>
  <div class="th-ex-body">
    <p>Không gian Hamming 3-bit được định nghĩa như trong (3.11) và Hình 3.6. Khoảng cách giữa các véc-tơ $(000)$ và $(111)$ là $3$; giữa $(101)$ và $(111)$ là $1$.</p>
  </div>
</details>
<p>Trong lý thuyết mã hóa, khoảng cách Hamming được sử dụng để xác định khả năng phát hiện và sửa lỗi của các mã. Một mã có khoảng cách Hamming lớn có thể phát hiện và sửa được nhiều lỗi hơn. Ngoài ra, khoảng cách Hamming cũng được sử dụng trong các ứng dụng đo độ tương đồng giữa các chuỗi nhị phân.</p>
      `,
      svg: null
    },
    {
      heading: "3.6 Gán nhãn nhị phân",
      bodyHtml: `
<p>Xem xét chùm tín hiệu $\\mathcal{M}$ với số tín hiệu là $m = 2^k$. Gán nhãn nhị phân $e(\\cdot)$ là một quá trình ánh xạ 1-1 (bijective-song ánh) được định nghĩa như sau</p>
$$\\begin{aligned}
e &: \\mathcal{H}_k \\leftrightarrow \\mathcal{M} \\\\
\\mathbf{v} \\in \\mathcal{H}_k &\\leftrightarrow s(t) = e(\\mathbf{v}) \\in \\mathcal{M}.
\\end{aligned} \\tag{3.13}$$
<details class="th-ex" open>
  <summary>Ví dụ 3.11.</summary>
  <div class="th-ex-body">
    <p>Xem xét chùm dữ liệu $\\mathcal{M} = \\{s_1(t) = +V P_T(t), \\; s_2(t) = -V P_T(t)\\}$ có $m = 2$ và $k = \\log_2 m = 1$. Do đó, không gian Hamming $\\mathcal{H}_1 = \\{(0), (1)\\}$ được biểu diễn như Hình 3.7. Quá trình gán nhãn nhị phân được định nghĩa như sau</p>
    $$\\begin{aligned}
    e &: \\mathcal{H}_1 \\leftrightarrow \\mathcal{M} \\\\
    \\mathbf{v}_1 = (0) &\\leftrightarrow s_1(t) \\\\
    \\mathbf{v}_2 = (1) &\\leftrightarrow s_2(t)
    \\end{aligned} \\tag{3.14}$$
  </div>
</details>
<div class="th-note">[Hình 3.7: Không gian Hamming $\\mathcal{H}_1$ — hai điểm 0 và 1]</div>
<div class="th-note">[Hình 3.8: Không gian Hamming $\\mathcal{H}_2$ — bốn đỉnh 00, 01, 10, 11]</div>
<details class="th-ex" open>
  <summary>Ví dụ 3.12.</summary>
  <div class="th-ex-body">
    <p>Xem xét chùm tín hiệu có $m = 4$ và $k = \\log_2 m = 2$ như sau</p>
    $$\\begin{aligned}
    \\mathcal{M} = \\{&s_1(t) = V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = V P_T(t)\\sin(2\\pi f_0 t), \\\\
    &s_3(t) = -V P_T(t)\\cos(2\\pi f_0 t), \\; s_4(t) = -V P_T(t)\\sin(2\\pi f_0 t)\\}.
    \\end{aligned} \\tag{3.15}$$
    <p>Không gian Hamming $\\mathcal{H}_2$ như định nghĩa trong (3.10) và Hình 3.8 với quá trình gán nhãn nhị phân được định nghĩa như sau</p>
    $$\\begin{aligned}
    e &: \\mathcal{H}_2 \\leftrightarrow \\mathcal{M} \\\\
    \\mathbf{v}_1 = (00) &\\leftrightarrow s_1(t) \\\\
    \\mathbf{v}_2 = (01) &\\leftrightarrow s_2(t) \\\\
    \\mathbf{v}_3 = (10) &\\leftrightarrow s_3(t) \\\\
    \\mathbf{v}_4 = (11) &\\leftrightarrow s_4(t)
    \\end{aligned} \\tag{3.16}$$
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "3.7 Dạng sóng truyền",
      bodyHtml: `
<p>Giả thiết hệ thống bao gồm chuỗi nhị phân $\\mathbf{u}_T$, chùm tín hiệu $\\mathcal{M}$, và quá trình gán nhãn nhị phân $e(\\cdot)$. Nhiệm vụ bây giờ là xây dựng dạng sóng truyền $s(t)$. Lưu ý rằng $\\mathcal{M}$ có $2^k$ phần tử. Quá trình gán nhãn nhị phân bắt đầu với việc chia $\\mathbf{u}_T$ thành các véc-tơ $k$-bit như sau</p>
$$\\mathbf{v}_T[0] = (u_T[0], u_T[1], \\dots, u_T[k - 1]), \\tag{3.17}$$
$$\\mathbf{v}_T[1] = (u_T[k], u_T[k + 1], \\dots, u_T[2k - 1]), \\tag{3.18}$$
$$\\dots, \\tag{3.19}$$
$$\\mathbf{v}_T[n] = (u_T[nk], u_T[nk + 1], \\dots, u_T[(n + 1)k - 1]), \\tag{3.20}$$
<p>với $n \\in \\mathbb{N}$. Do mỗi bit tồn tại trong $T_b$ giây, mỗi vector $k$-bit tồn tại trong $T = kT_b$ giây như sau</p>
$$\\mathbf{u}_T = \\bigl(\\underbrace{\\mathbf{v}_T[0]}_{T}, \\; \\underbrace{\\mathbf{v}_T[1]}_{T}, \\; \\dots, \\; \\underbrace{\\mathbf{v}_T[n]}_{T}, \\; \\dots\\bigr). \\tag{3.21}$$
<p>Lưu ý rằng mỗi tín hiệu $s_i(t) \\in \\mathcal{M}$ tồn tại trong $T$ giây với $0 \\leq t < T = kT_b$. Quá trình gán nhãn nhị phân $e : \\mathcal{H}_k \\leftrightarrow \\mathcal{M}$ sẽ tạo ra dạng sóng truyền (transmitted waveform) như minh họa trong Hình 3.9.</p>
<details class="th-ex" open>
  <summary>Ví dụ 3.13.</summary>
  <div class="th-ex-body">
    <p>Cho chuỗi dữ liệu nhị phân $\\mathbf{u}_T = (0110011\\dots)$ với tốc độ bit $R_b = 1$ [Mbps] (chu kỳ bit $T = T_b = 1$ [$\\mu$s]). Nếu chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = -V P_T(t), \\; s_2(t) = +V P_T(t)\\}$, thì dạng sóng truyền minh họa như Hình 3.10.</p>
  </div>
</details>
<div class="th-note">[Hình 3.9: Quá trình tạo dạng sóng truyền từ gán nhãn nhị phân]</div>
<div class="th-note">[Hình 3.10: Dạng sóng truyền sử dụng chùm tín hiệu trong ví dụ.]</div>
      `,
      svg: null
    },
    {
      heading: "3.8 Một số dạng sóng truyền trong thực tế",
      bodyHtml: `
<p><b>Dạng sóng NRZ (non return to zero) lưỡng cực:</b> Chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_T(t), \\; s_2(t) = -V P_T(t)\\}$ với $s_1(t)$ và $s_2(t)$ được minh họa như Hình 3.11. Ta có $m = 2$, $k = \\log_2(m) = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.11: Các tín hiệu của NRZ lưỡng cực]</div>

<p><b>Dạng sóng NRZ đơn cực:</b> Chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_T(t), \\; s_2(t) = 0\\}$ với $s_1(t)$ và $s_2(t)$ được minh họa như Hình 3.12. Ta có $m = 2$, $k = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.12: Các tín hiệu của NRZ đơn cực]</div>

<p><b>Dạng sóng RZ lưỡng cực:</b> Chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_{T/2}(t), \\; s_2(t) = -V P_{T/2}(t)\\}$ với $s_1(t)$ và $s_2(t)$ như Hình 3.13. Ta có $m = 2$, $k = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.13: Các tín hiệu của RZ lưỡng cực]</div>

<p><b>Dạng sóng RZ đơn cực:</b> Chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_{T/2}(t), \\; s_2(t) = 0\\}$ với $s_1(t)$ và $s_2(t)$ như Hình 3.14. Ta có $m = 2$, $k = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.14: Các tín hiệu của RZ đơn cực]</div>

<p><b>Điều chế biên độ xung, $m$-PAM (pulse amplitude modulation):</b> Xem xét 4-PAM với chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +3V P_T(t), \\; s_2(t) = +V P_T(t), \\; s_3(t) = -V P_T(t), \\; s_4(t) = -3V P_T(t)\\}$ có các tín hiệu minh họa như Hình 3.15. Ta có $m = 4$, $k = 2$, và $T = 2T_b$.</p>
<div class="th-note">[Hình 3.15: Các tín hiệu của 4-PAM]</div>

<p><b>Điều chế dịch biên độ, $m$-ASK (amplitude shift keying):</b> Xem xét 4-ASK với chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +3V P_T(t)\\sin(2\\pi f_0 t), \\; s_2(t) = +V P_T(t)\\sin(2\\pi f_0 t), \\; s_3(t) = -V P_T(t)\\sin(2\\pi f_0 t), \\; s_4(t) = -3V P_T(t)\\sin(2\\pi f_0 t)\\}$, các tín hiệu minh họa trong Hình 3.16. Ta có $m = 4$, $k = 2$, và $T = 2T_b$.</p>
<div class="th-note">[Hình 3.16: Ví dụ biểu đồ 4-ASK]</div>

<p><b>Điều chế dịch pha, $m$-PSK (phase shift keying):</b> Xem xét 2-PSK với chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = -V P_T(t)\\cos(2\\pi f_0 t)\\} = \\{s_1(t) = +V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = +V P_T(t)\\cos(2\\pi f_0 t - \\pi)\\}$, các tín hiệu minh họa như Hình 3.17. Ta có, $m = 2$, $k = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.17: Các tín hiệu của điều chế 2-PSK]</div>
<p>Một ví dụ khác là 4-PSK với chùm tín hiệu được định nghĩa như sau</p>
$$\\begin{aligned}
\\mathcal{M} &= \\{s_1(t) = +V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = +V P_T(t)\\sin(2\\pi f_0 t), \\\\
&\\qquad s_3(t) = -V P_T(t)\\cos(2\\pi f_0 t), \\; s_4(t) = -V P_T(t)\\sin(2\\pi f_0 t)\\} \\\\
&= \\left\\{s_1(t) = +V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = +V P_T(t)\\cos\\left(2\\pi f_0 t - \\frac{\\pi}{2}\\right),\\right. \\\\
&\\qquad \\left.s_3(t) = +V P_T(t)\\cos(2\\pi f_0 t - \\pi), \\; s_4(t) = V P_T(t)\\cos\\left(2\\pi f_0 t - \\frac{3\\pi}{2}\\right)\\right\\},
\\end{aligned} \\tag{3.22}$$
<p>với các tín hiệu được minh họa như trong Hình 3.18. Ta có $m = 4$, $k = 2$, và $T = 2T_b$.</p>
<div class="th-note">[Hình 3.18: Ví dụ biểu đồ 4-PSK, $f_0 = 2R_b$]</div>

<p><b>Điều chế dịch tần số, $m$-FSK (frequency shift keying):</b> Xem xét 2-FSK với chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +V P_T(t)\\cos(2\\pi f_1 t), \\; s_2(t) = +V P_T(t)\\cos(2\\pi f_2 t)\\}$, các tín hiệu minh họa như trong Hình 3.19 với $f_1 = 2R_b$ và $f_2 = 3R_b$. Ta có $m = 2$, $k = 1$, và $T = T_b$.</p>
<div class="th-note">[Hình 3.19: Ví dụ biểu đồ 2-FSK]</div>
      `,
      svg: {
        kind: "waveform",
        bits: "1101001",
        mode: "bipolar_rz",
        caption: "Minh họa dạng sóng RZ lưỡng cực (quay về 0 sau nửa chu kỳ bit T/2) cho chuỗi u_T = (1101001)."
      }
    },
    {
      heading: "3.9 Tổng kết chương",
      bodyHtml: `
<ul>
  <li><b>Chuỗi dữ liệu nhị phân:</b> Là tập hợp các bit $\\{0, 1\\}$ được truyền với tốc độ $R_b$ [bps], mỗi bit tồn tại trong khoảng thời gian $T_b = 1/R_b$. Đây là dạng dữ liệu cơ bản trong hệ thống truyền thông số.</li>
  <li><b>Chùm tín hiệu $\\mathcal{M}$:</b> Là tập các tín hiệu $s_i(t)$ dùng để biểu diễn dữ liệu. Thường có $m = 2^k$ tín hiệu tương ứng với $k$ bit dữ liệu, tồn tại trong khoảng thời gian $T = kT_b$.</li>
  <li><b>Không gian Hamming $\\mathcal{H}_k$:</b> Là tập hợp tất cả các véc-tơ nhị phân độ dài $k$. Mỗi véc-tơ đại diện cho một tổ hợp dữ liệu có thể xảy ra. Khái niệm khoảng cách Hamming được dùng để đánh giá mức độ khác nhau giữa các véc-tơ.</li>
  <li><b>Gán nhãn nhị phân:</b> Là phép ánh xạ 1-1 giữa các véc-tơ trong $\\mathcal{H}_k$ và các tín hiệu trong $\\mathcal{M}$. Đây là bước mã hóa để chuyển dữ liệu từ dạng số sang dạng tín hiệu truyền.</li>
  <li><b>Dạng sóng truyền:</b> Được tạo ra bằng cách ghép nối các tín hiệu tương ứng với từng véc-tơ dữ liệu theo thứ tự thời gian. Đây là tín hiệu đầu ra thực tế được truyền qua kênh vật lý.</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "3.10.1 Bài tập tự luận",
      bodyHtml: `
<div class="th-def">
  <b>Bài tập 3.1.</b> Cho dữ liệu $\\mathbf{u}_T = (10011100\\dots)$ với tốc độ bit $R_b = 1$ [Mbps] và chùm tín hiệu
  $$\\mathcal{M} = \\{s_1(t) = -3P_T(t), \\; s_2(t) = -P_T(t), \\; s_3(t) = P_T(t), \\; s_4(t) = 3P_T(t)\\}. \\tag{3.23}$$
  Giải quyết các vấn đề sau:
  <ol type="a">
    <li>Định nghĩa không gian Hamming và thực hiện quá trình gán nhãn dữ liệu.</li>
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.2.</b> Cho chuỗi bit nhị phân $\\mathbf{u}_T = (10011100\\dots)$ với tốc độ bit $R_b = 1$ [Mbps] và chùm tín hiệu
  $$\\begin{aligned}
  \\mathcal{M} = \\{&s_1(t) = V P_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = V P_T(t)\\sin(2\\pi f_0 t), \\\\
  &s_3(t) = -V P_T(t)\\cos(2\\pi f_0 t), \\; s_4(t) = -V P_T(t)\\sin(2\\pi f_0 t)\\},
  \\end{aligned} \\tag{3.24}$$
  với $f_0 = 1$ [MHz]. Giải quyết các vấn đề sau:
  <ol type="a">
    <li>Định nghĩa không gian Hamming và thực hiện quá trình gán nhãn dữ liệu.</li>
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.3.</b> Cho chuỗi dữ liệu bit nhị phân $\\mathbf{u}_T = (10011100\\dots)$ với tốc độ bit $R_b = 1$ [Mbps]. Giải quyết các vấn đề sau:
  <ol type="a">
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$ sử dụng NRZ lưỡng cực.</li>
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$ sử dụng NRZ đơn cực.</li>
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$ sử dụng RZ lưỡng cực.</li>
    <li>Xây dựng và vẽ dạng sóng truyền $s(t)$ sử dụng RZ đơn cực.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.4.</b> Cho không gian Hamming $\\mathcal{H}_3$. Hãy:
  <ol type="a">
    <li>Liệt kê toàn bộ các véc-tơ trong không gian $\\mathcal{H}_3$.</li>
    <li>Tính khoảng cách Hamming giữa các cặp véc-tơ $(000)$ và $(111)$; $(101)$ và $(100)$; $(001)$ và $(011)$.</li>
    <li>Tìm số cặp véc-tơ trong $\\mathcal{H}_3$ có khoảng cách Hamming bằng $1$.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.5.</b> Một hệ thống truyền thông sử dụng sơ đồ điều chế với chùm tín hiệu gồm $m = 8$ tín hiệu. Hãy:
  <ol type="a">
    <li>Xác định số bit $k$ cần thiết để ánh xạ vào chùm tín hiệu này.</li>
    <li>Liệt kê không gian Hamming $\\mathcal{H}_k$ tương ứng.</li>
    <li>Đề xuất một sơ đồ gán nhãn nhị phân hợp lý cho $8$ tín hiệu trong chùm.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.6.</b> Một hệ thống truyền dữ liệu sử dụng lấy mẫu và lượng tử hóa để chuyển tín hiệu tương tự sang tín hiệu số. Hãy:
  <ol type="a">
    <li>Mô tả vai trò của lấy mẫu và lượng tử hóa trong hệ thống truyền thông số.</li>
    <li>Giả sử tín hiệu được lấy mẫu tại tần số $f_s = 8$ [kHz] và mỗi mẫu được lượng tử hóa bằng $3$ bit. Tính tốc độ dữ liệu (bit rate) của chuỗi nhị phân thu được.</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 3.7.</b> Một chuỗi tín hiệu nhị phân $\\mathbf{u}_T = (10101010)$ được truyền qua kênh có nhiễu. Tại đầu thu nhận được chuỗi $\\hat{\\mathbf{u}}_T = (10100010)$. Hãy:
  <ol type="a">
    <li>Tính khoảng cách Hamming giữa hai chuỗi.</li>
    <li>Cho biết số lỗi truyền xảy ra và đánh giá mức độ sai lệch.</li>
  </ol>
</div>
      `,
      svg: null
    }
  ],
  examTraps: []
});
