window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.lectureNotes = window.STUDY_HUB_IT4172_DATA.lectureNotes || [];

window.STUDY_HUB_IT4172_DATA.lectureNotes.push({
  chapter: 1,
  title: "Tín hiệu và hệ thống",
  slide: "Giáo trình · Ch.1",
  pages: "tr. 7–43",
  shortChapter: 1,
  quizChapter: 1,
  summary: "Chương 1 trình bày toàn bộ nền tảng của xử lý tín hiệu số: khái niệm tín hiệu và hệ thống xử lý tín hiệu; quá trình chuyển đổi tương tự–số (ADC) gồm lấy mẫu đều (định lý lấy mẫu Shannon–Nyquist, hiện tượng trùm phổ) và lượng tử hóa (công suất lỗi lượng tử, SQNR); các dạng biểu diễn tín hiệu rời rạc, các dãy cơ bản (δ(n), u(n), rectN(n), ue(n), ur(n)), năng lượng/công suất, tuần hoàn, chẵn/lẻ và các phép toán cơ bản (cộng, nhân, dịch, trễ, đảo trục, phân tích qua xung đơn vị); hệ thống rời rạc tuyến tính bất biến (LTI/TTBB), tổng chập và tính chất, tính nhân quả, tính ổn định BIBO, và cấu trúc thực hiện hệ thống FIR/IIR (dạng trực tiếp I, trực tiếp II, phương trình sai phân tuyến tính hệ số hằng). Cuối chương có đầy đủ 15 bài tập (1.1–1.15).",
  sections: [
    {
      heading: "Lời nói đầu (Giáo trình IT4172)",
      bodyHtml: `<div class="th-note">
  <b>ĐẠI HỌC BÁCH KHOA HÀ NỘI — TRƯỜNG CÔNG NGHỆ THÔNG TIN &amp; TRUYỀN THÔNG</b><br/>
  <b>BÀI GIẢNG HỌC PHẦN: IT4172 – XỬ LÝ TÍN HIỆU</b><br/>
  Nhóm tác giả: TS. Nguyễn Hồng Quang, PGS. TS. Lã Thế Vinh, TS. Nguyễn Đình Thuận, TS. Đoàn Phong Tùng, PGS. TS. Trịnh Văn Loan, TS. Trịnh Văn Chiến.
</div>
<details class="th-ex" open>
  <summary>Lời nói đầu (nguyên văn, tr. 3)</summary>
  <div class="th-ex-body">
    <p>Lĩnh vực Xử lý tín hiệu đã có những bước phát triển rất nhanh chóng và đang là kiến thức nền tảng cho rất nhiều các ứng dụng trong thực tế hiện nay.</p>
    <p>Học phần này là học phần cơ sở cho những học phần tiếp theo như Kỹ thuật truyền thông điện tử, Định vị vệ tinh, Xử lý tiếng nói, Xử lý ảnh, ...</p>
    <p>Cuốn sách dành cho sinh viên ngành Công nghệ thông tin và Truyền thông và những người yêu thích lĩnh vực Xử lý tín hiệu. Trong biên soạn không thể tránh khỏi sai sót và nhầm lẫn mong bạn đọc cho ý kiến. Mọi góp ý gửi về địa chỉ: Khoa Kỹ thuật máy tính, Trường Công nghệ thông tin và Truyền thông, Đại học Bách Khoa Hà Nội.</p>
    <p><i>Hà Nội, ngày 19 tháng 08 năm 2025 — Các tác giả</i></p>
  </div>
</details>`
    },
    {
      heading: "1.1. Các khái niệm cơ bản (tr. 7–10)",
      bodyHtml: `<h4>1.1.1. Tín hiệu</h4>
<div class="th-def">
  <b>Định nghĩa:</b> Tín hiệu là biểu hiện vật lý của thông tin. Ví dụ:
  <ul>
    <li>Các tín hiệu nhìn thấy được là các sóng ánh sáng mang thông tin tới mắt ta.</li>
    <li>Các tín hiệu nghe thấy được là các sự biến đổi của áp suất không khí truyền thông tin tới tai chúng ta.</li>
  </ul>
</div>
<p><i>[Hình 1.1: Tín hiệu điện tim.]</i></p>

<p><b>Biểu diễn toán học của tín hiệu</b></p>
<p>Về mặt toán, tín hiệu là hàm của một hoặc nhiều biến độc lập. Biến độc lập thường gặp là thời gian. Hình 1.1 cho chúng ta thấy tín hiệu điện tim như là một hàm số đối với thời gian.</p>
<p>Tuy nhiên, trong một số trường hợp, ta không xác định được hàm số biểu diễn tín hiệu. Hình 1.2 cho chúng ta thấy tín hiệu tiếng nói rất phức tạp. Việc xác định biểu diễn hàm số của tín hiệu tiếng nói theo thời gian là khó khăn và không hiệu quả.</p>
<p><i>[Hình 1.2: Tín hiệu tiếng nói.]</i></p>
<p>Khi xét tín hiệu là hàm của biến thời gian, chúng ta sẽ có biểu diễn mối quan hệ giữa biên độ của tín hiệu đối với biến thời gian. Thông thường tín hiệu tự nhiên sẽ có biên độ liên tục và thời gian liên tục. Chúng ta gọi chúng là <b>tín hiệu tương tự</b>. Nếu biên độ của tín hiệu là liên tục nhưng thời gian của tín hiệu là rời rạc (các thời điểm là rời rạc, không liên tục) thì ta gọi chúng là <b>tín hiệu rời rạc</b>. Hình 1.3 cho chúng ta ví dụ về tín hiệu tương tự và tín hiệu rời rạc.</p>
<p><i>[Hình 1.3: Tín hiệu tương tự $x(t)$ và tín hiệu rời rạc $x(n)$.]</i></p>
<p>Đối với các tín hiệu có thời gian liên tục, ngoài tín hiệu tương tự cũng có biên độ là liên tục, còn có các tín hiệu mà biên độ của chúng là rời rạc. Các tín hiệu này được gọi là <b>tín hiệu lượng tử hóa</b>. Đối với các tín hiệu có thời gian rời rạc, nếu biên độ là rời rạc như tín hiệu lượng tử hóa thì chúng được gọi là <b>tín hiệu số</b>. Hình 1.4 cho thấy sự khác biệt cơ bản giữa các loại tín hiệu.</p>
<p><i>[Hình 1.4: Phân loại tín hiệu (tương tự, lượng tử hóa, rời rạc, số).]</i></p>

<h4>1.1.2. Hệ thống xử lý tín hiệu</h4>
<div class="th-def">
  <b>Định nghĩa:</b> Hệ thống là một thiết bị vật lý thực hiện một thao tác xử lý trên tín hiệu. Hệ thống cũng có thể là phần mềm thực hiện thao tác xử lý trên tín hiệu. Việc xử lý tín hiệu tương ứng với việc truyền tín hiệu qua hệ thống.
</div>
<p>Chúng ta có thể phân loại các hệ thống theo chính tín hiệu cần xử lý. Ví dụ trong Hình 1.5 chúng ta có một hệ thống xử lý tín hiệu tương tự. Hệ thống này nhận tín hiệu tương tự ở đầu vào và ở đầu ra cũng cho ra tín hiệu tương tự. Tương tự như vậy ta cũng có hệ thống xử lý tín hiệu số với đầu vào và đầu ra của hệ thống là tín hiệu số.</p>
<p><i>[Hình 1.5: Hệ thống xử lý tín hiệu tương tự.]</i></p>
<p>Hệ thống xử lý tín hiệu số có một số ưu điểm so với hệ thống xử lý tín hiệu tương tự. Các ưu điểm này là:</p>
<ul>
  <li>Hệ thống xử lý tín hiệu số cho phép thực hiện các giải thuật xử lý phức tạp.</li>
  <li>Cho phép lưu trữ lâu dài và sao chép nhiều lần với độ trung thực gần như tuyệt đối.</li>
  <li>Mạch xử lý số có thể được chế tạo hàng loạt với chất lượng đồng đều mà kèm theo với đó là khả năng xử lý không thay đổi theo thời gian.</li>
</ul>
<p>Với những ưu điểm nêu trên, các tín hiệu tương tự ngày nay thường sẽ được chuyển đổi sang tín hiệu số để có thể được hệ thống số xử lý. Hình 1.6 biểu diễn sơ đồ của một hệ thống số. Để có thể xử lý bằng hệ thống số, tín hiệu tương tự thường được đưa qua bộ chuyển đổi Analog-to-Digital Converter (ADC). Tại đây, tín hiệu tương tự sẽ được lấy mẫu và biến đổi sang tín hiệu số. Sau khi được xử lý, tín hiệu được đưa qua bộ chuyển đổi Digital-to-Analog Converter (DAC) để chuyển tín hiệu đã qua xử lý thành tín hiệu tương tự.</p>
<p><i>[Hình 1.6: Hệ thống xử lý tín hiệu số (Tín hiệu tương tự $\\to$ ADC $\\to$ Hệ thống số $\\to$ DAC $\\to$ Tín hiệu tương tự).]</i></p>`
    },
    {
      heading: "1.2. Chuyển đổi tín hiệu tương tự số (tr. 10–15)",
      bodyHtml: `<p>Để chuyển đổi tín hiệu tương tự sang tín hiệu số, chúng ta cho tín hiệu tương tự qua bộ chuyển đổi tương tự số (Analog-to-digital (ADC) converter). Tại đây, tín hiệu tương tự sẽ được lấy mẫu để rời rạc hóa về mặt thời gian. Tín hiệu rời rạc đó sẽ được lượng tử hóa để tạo ra tín hiệu có biên độ rời rạc. Tín hiệu này sau đó sẽ được mã hóa để cho ra tín hiệu số. Hình 1.7 cho chúng ta thấy sơ đồ cơ bản các bước chuyển đổi tín hiệu tương tự sang tín hiệu số.</p>
<p><i>[Hình 1.7: Các bước chuyển đổi tín hiệu tương tự sang tín hiệu số: Lấy mẫu $\\to$ Lượng tử hóa $\\to$ Mã hóa.]</i></p>

<h4>1.2.1. Quá trình lấy mẫu</h4>
<p>Quá trình lấy mẫu một tín hiệu tương tự $x_a(t)$ diễn ra qua hai bước:</p>
<ul>
  <li>Xác định các thời điểm mà ta muốn đo biên độ của tín hiệu $x_a(t)$.</li>
  <li>Đo biên độ (giá trị) của tín hiệu tại các thời điểm đã xác định và lưu lại.</li>
</ul>
<p>Kết quả của quá trình lấy mẫu là một tín hiệu rời rạc $x(n)$. Tín hiệu này là tập hợp của các mẫu đã đo được. Tùy thuộc vào cách xác định thời điểm lấy mẫu là đều hay không đều mà ta có tín hiệu rời rạc thu được khác nhau. Trong giáo trình này, chúng ta tập trung nghiên cứu tín hiệu rời rạc được tạo ra từ quá trình lấy mẫu đều.</p>
<p>Quá trình lấy mẫu đều là quá trình lấy mẫu mà khoảng thời gian đo giữa hai mẫu liên tiếp là cố định. Khoảng cách cố định này được gọi là chu kỳ lấy mẫu.</p>
<div class="th-def">
  <b>Chu kỳ lấy mẫu</b> là khoảng cách giữa hai mẫu liên tiếp của quá trình lấy mẫu đều, được ký hiệu $T_S$.<br/>
  <b>Tần số lấy mẫu</b> (nguyên văn giáo trình in nhầm là “Chu kỳ lấy mẫu”) là số mẫu của tín hiệu đo được trong một giây, được tính bằng $F_S = \\frac{1}{T_S}$ Hz.
</div>
<div class="th-note"><b>Lưu ý đính chính:</b> Tại trang 11 giáo trình gốc viết <i>“Chu kỳ lấy mẫu là số mẫu của tín hiệu đo được trong một giây, được tính bằng $F_S = \\frac{1}{T_S}$ Hz”</i>. Khái niệm đúng của đại lượng $F_S = \\frac{1}{T_S}$ (đơn vị Hz) là <b>tần số lấy mẫu</b> (sampling frequency/rate).</div>
<p>Hình 1.8 minh họa việc lấy mẫu một đoạn tín hiệu tương tự. Tín hiệu tương tự $x_a(t)$ được lấy mẫu với chu kỳ $T_S = T$ cho ra tín hiệu rời rạc $x(n)$ với $n$ là biến rời rạc mô tả số thứ tự của các mẫu. Như vậy với mẫu thứ $n$ của $x(n)$ sẽ tương ứng với $x_a(t)$ ở thời điểm $t = nT$.</p>
<p><i>[Hình 1.8: Minh họa lấy mẫu tín hiệu tương tự.]</i></p>

<details class="th-ex" open>
  <summary>Ví dụ 1 (tr. 11): Lấy mẫu tín hiệu cô-sin tương tự</summary>
  <div class="th-ex-body">
    <p>Cho một tín hiệu liên tục được biểu diễn như một hàm theo thời gian như sau:</p>
    $$x_a(t) = A \\cos(2\\pi F_a t + \\theta), \\tag{1.1}$$
    <p>với $F_a$ là tần số và $\\theta$ là góc pha. Lấy mẫu tín hiệu này với chu kỳ lấy mẫu là $T_S$ cho ra tín hiệu rời rạc $x(n)$. Tín hiệu này có công thức như sau:</p>
    $$x(n) = x_a(nT_S) = A \\cos(2\\pi F_a n T_S + \\theta) = A \\cos\\left(2\\pi \\frac{F_a n}{F_S} + \\theta\\right). \\tag{1.2}$$
  </div>
</details>

<p>Trong ví dụ trên, chúng ta thấy nếu đặt $F_d = \\frac{F_a}{F_S}$ thì đây chính là tần số của tín hiệu rời rạc $x(n)$. Điều này đúng trong cả trường hợp tổng quát. Có nghĩa là, nếu tín hiệu tương tự tuần hoàn với tần số $F_a$ được lấy mẫu với tần số lấy mẫu $F_S$ thì ta được tín hiệu rời rạc tương ứng tuần hoàn với tần số $F_d = \\frac{F_a}{F_S}$. Chúng ta thấy rằng, chu kỳ của tín hiệu rời rạc:</p>
$$T_d = \\frac{1}{F_d} = \\frac{F_S}{F_a} \\tag{1.3}$$
<p>phải là một số nguyên. Nó cho biết sau bao nhiêu mẫu thì tín hiệu rời rạc lại lặp lại một lần. Nếu số nguyên này là $1$, chúng ta thấy tín hiệu rời rạc thu được là tín hiệu hằng. Điều này có nghĩa là mọi mẫu trong tín hiệu rời rạc thu được sau quá trình lấy mẫu là bằng nhau và mọi thông tin trong tín hiệu liên tục không còn được giữ lại trong tín hiệu rời rạc tương ứng. Cho nên, khi thực hiện quá trình lấy mẫu, cần phải đảm bảo:</p>
$$T_d \\ge 2 \\Leftrightarrow \\frac{F_S}{F_a} \\ge 2 \\Leftrightarrow F_S \\ge 2F_a. \\tag{1.4}$$
<p>Điều kiện này được phát biểu trong định lý lấy mẫu Shannon.</p>
<div class="th-thm">
  <b>Định lý lấy mẫu Shannon:</b> Một tín hiệu analog dao động với tần số $F_a$, phải lấy mẫu với tần số lấy mẫu tối thiểu $F_S \\ge 2F_a$. Tần số $F_{\\text{Nyq}} = 2F_a$ được gọi là <b>tần số lấy mẫu Nyquist</b>.
</div>
<p>Vậy điều gì sẽ xảy ra nếu tần số lấy mẫu không đạt đến tần số Nyquist. Ta hãy cùng nghiên cứu ví dụ sau.</p>

<details class="th-ex" open>
  <summary>Ví dụ 2 (tr. 12): Hiện tượng trùm phổ khi lấy mẫu dưới tần số Nyquist</summary>
  <div class="th-ex-body">
    <p>Xét hai tín hiệu tương tự sau:</p>
    $$\\begin{aligned} x_1(t) &= \\cos(2\\pi 10 t) \\\\ x_2(t) &= \\cos(2\\pi 50 t) \\end{aligned}$$
    <p>Nếu một tín hiệu mới $x(t) = x_1(t) + x_2(t)$ là tín hiệu tổng hợp từ hai tín hiệu trên và được lấy mẫu với tần số lấy mẫu $F_S = 40\\text{ Hz}$ thì chúng ta sẽ thu được tín hiệu rời rạc $x(n)$ tương ứng như sau:</p>
    $$\\begin{align} x(n) &= x_1(n) + x_2(n) \\tag{1.5} \\\\ &= \\cos\\left(2\\pi \\frac{10}{40} n\\right) + \\cos\\left(2\\pi \\frac{50}{40} n\\right) \\tag{1.6} \\\\ &= \\cos\\left(\\frac{2\\pi}{4} n\\right) + \\cos\\left(\\frac{10\\pi}{4} n\\right) \\tag{1.7} \\\\ &= \\cos\\left(\\frac{2\\pi}{4} n\\right) + \\cos\\left(\\frac{2\\pi}{4} n + 2\\pi n\\right) \\tag{1.8} \\\\ &= 2\\cos\\left(\\frac{2\\pi}{4} n\\right) \\tag{1.9} \\end{align}$$
    <p>Rõ ràng ban đầu $x(t)$ gồm hai thành phần $x_1(t)$ và $x_2(t)$ là hoàn toàn khác biệt nhau. Thành phần $x_1(t)$ có tần số $10\\text{ Hz}$ trong khi đó thành phần $x_2(t)$ có tần số $50\\text{ Hz}$. Tuy nhiên, sau quá trình lấy mẫu hai thành phần này trùng nhau, khiến chúng ta không thể nhận biết được đâu là thành phần tín hiệu với tần số $10\\text{ Hz}$ và đâu là thành phần tín hiệu với tần số $50\\text{ Hz}$. Hiện tượng này được gọi là <b>trùm phổ</b>.</p>
  </div>
</details>

<div class="th-def">
  <b>Hiện tượng trùm phổ (aliasing)</b> là hiện tượng trong tín hiệu gốc ban đầu có các thành phần tần số dao động nhanh hơn tần số Nyquist thì không những không thu được thông tin từ những thành phần tần số này sau quá trình lấy mẫu mà còn bị trùng với các thành phần tần số thấp hơn.
</div>
<p>Hiện tượng trùm phổ dẫn đến hệ quả là các thành phần tần số cao chồng lên các thành phần tần số thấp sau quá trình lấy mẫu mà tần số lấy mẫu nhỏ hơn tần số Nyquist. Nó làm cho không những không thu được thông tin của các thành phần tần số cao mà còn phá hủy các thành phần tần số thấp. Trong ví dụ 2, tần số lấy mẫu $F_S = 40\\text{ Hz}$ thỏa mãn định lý Shannon đối với thành phần $x_1(t)$ nhưng không thỏa mãn đối với thành phần $x_2(t)$. Đây chính là nguyên nhân dẫn đến hiện tượng trùm phổ xảy ra.</p>

<h4>1.2.2. Quá trình lượng tử</h4>
<p>Tín hiệu sau quá trình lấy mẫu là tín hiệu rời rạc về thời gian. Để tiếp tục rời rạc hóa về mặt biên độ, chúng ta thực hiện quá trình lượng tử.</p>
<div class="th-def">
  <b>Quá trình lượng tử tín hiệu</b> là quá trình chuyển đổi tín hiệu có biên độ liên tục thành tín hiệu có biên độ rời rạc, từ đó tạo ra tín hiệu số bằng cách biểu diễn mỗi mức giá trị rời rạc bằng một dãy các số nhị phân.
</div>
<p><i>[Hình 1.9: Minh họa quá trình lượng tử tín hiệu.]</i></p>
<p>Hình 1.9 mô tả quá trình lượng tử tín hiệu hàm mũ:</p>
$$x(n) = \\begin{cases} 0.9^n, & n \\ge 0, \\\\ 0, & n &lt; 0. \\end{cases} \\tag{1.10}$$
<p>với các mức lượng tử từ $0$ đến $1$. Trong hình, các mức lượng tử này cách đều nhau một khoảng $0.1$. Các mức tín hiệu rời rạc được lựa chọn được gọi là các <b>mức lượng tử</b> và khoảng cách giữa các mức lượng tử được gọi là <b>bước lượng tử</b>. Luật lượng tử được sử dụng phổ biến hiện nay là <b>Rounding</b>, khi đó mỗi mẫu của $x(n)$ được làm tròn về mức lượng tử gần nhất. Tín hiệu thu được qua quá trình lượng tử được gọi là $x_q(n)$. Quá trình lượng tử đã tạo ra lỗi lượng tử $e_q(n) = x_q(n) - x(n)$. Dễ nhận thấy:</p>
$$-\\frac{\\Delta}{2} \\le e_q(n) \\le \\frac{\\Delta}{2} \\tag{1.11}$$
<p>với $\\Delta$ là bước lượng tử.</p>
<p><i>[Hình 1.10: Lấy mẫu và lượng tử hóa tín hiệu hình sin $x_a(t) = A \\sin(\\Omega_0 t)$.]</i></p>
<p>Để đánh giá định lượng lỗi của bộ lượng tử, chúng ta xét ví dụ quá trình lượng tử trên tín hiệu tương tự hình sin như cho trên Hình 1.10. Đầu tiên tín hiệu $x_a(t)$ được lấy mẫu với chu kỳ $T_s$. Sau đó các mẫu này được lượng tử với bước lượng tử $\\Delta$. Từ tín hiệu số thu được, chúng ta có thể khôi phục lại tín hiệu tương tự bằng phương pháp biến đổi D/A, ví dụ phương pháp D/A Zero-order Hold như được mô tả trong hình, phương pháp này sử dụng giá trị mẫu hiện tại để nội suy cho các giá trị của khoảng thời gian lấy mẫu tiếp theo. Tín hiệu analog thu được qua quá trình nội suy được gọi là tín hiệu $x_q(t)$.</p>
<p><i>[Hình 1.11: Xấp xỉ lỗi lượng tử: (a) đoạn tuyến tính trên $[-\\tau, \\tau]$; (b) hàm răng cưa $e_q(t)$ đi qua $(0,0)$ và $(\\tau, \\Delta/2)$.]</i></p>
<p>Bây giờ chúng ta sẽ xác định công suất của lỗi lượng tử $e_q(t)$. Trong một khoảng thời gian $\\tau$ đủ nhỏ (như minh họa trong Hình 1.11(a)), có thể coi $e_q(t)$ là hàm tuyến tính theo biến $t$ và được biểu diễn bởi phương trình $\\frac{\\Delta}{2\\tau} t$ (nguyên văn thiếu biến $t$, như minh họa trong Hình 1.11(b)). Khi đó công suất lỗi lượng tử $P_q$ được tính như sau:</p>
$$\\begin{align} P_q &= \\frac{1}{2\\tau} \\int_{-\\tau}^{\\tau} e_q^2(t)\\,dt \\tag{1.12} \\\\ &= \\frac{1}{\\tau} \\int_{0}^{\\tau} e_q^2(t)\\,dt \\tag{1.13} \\\\ &= \\frac{1}{\\tau} \\int_{0}^{\\tau} \\left(\\frac{\\Delta}{2\\tau}\\right)^2 t^2\\,dt \\tag{1.14} \\\\ &= \\frac{\\Delta^2}{12}. \\tag{1.15} \\end{align}$$
<p>Khi sử dụng $b$ bit để mã hóa cho từng mẫu tín hiệu, chúng ta sẽ có $2^b$ mức. Trong khi đó biên độ của tín hiệu hình sin dao động từ $-1$ đến $1$, do vậy bước lượng tử $\\Delta = \\frac{2}{2^b}$. Từ đó chúng ta tính được $P_q = \\frac{A^2}{3 \\times 2^{2b}}$.</p>
<div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc (tr. 15) viết câu đầu giả sử tín hiệu dao động từ $-1$ đến $1$ ($A = 1$, nên $\\Delta = \\frac{2}{2^b}$), nhưng công thức kế tiếp viết tổng quát theo biên độ $A$: với tín hiệu dao động từ $-A$ đến $A$ thì $\\Delta = \\frac{2A}{2^b}$, suy ra $P_q = \\frac{\\Delta^2}{12} = \\frac{4A^2}{12 \\cdot 2^{2b}} = \\frac{A^2}{3 \\times 2^{2b}}$. Tương tự, câu dẫn ghi phương trình $\\frac{\\Delta}{2\\tau}$ thiếu thừa số $t$ (trong công thức (1.14) có đủ $t^2$).</div>
<p>Trong khi đó công suất $P_x$ của tín hiệu hình sin với biên độ $A$ sẽ là:</p>
$$P_x = \\frac{1}{T_p} \\int_{0}^{T_p} (A \\sin(\\Omega_0 t))^2\\,dt = \\frac{A^2}{2}. \\tag{1.16}$$
<p>Vì vậy tỷ lệ tín hiệu trên nhiễu:</p>
$$\\mathrm{SQNR} = \\frac{P_x}{P_q} = \\frac{3}{2} \\times 2^{2b}. \\tag{1.17}$$
<p>Khi tính theo thang đo Decibel, tỷ lệ tín hiệu trên nhiễu sẽ là:</p>
$$\\mathrm{SQNR(dB)} = 10\\log_{10} \\mathrm{SQNR} = 1.76 + 6.02b. \\tag{1.18}$$
<p>Như vậy chúng ta có thể thấy khi tăng thêm $1$ bit để biểu diễn cho mẫu lượng tử của tín hiệu thì sẽ tăng tỷ lệ tín hiệu trên nhiễu thêm $6\\text{ dB}$.</p>`
    },
    {
      heading: "1.3. Tín hiệu rời rạc (tr. 16–25)",
      bodyHtml: `<h4>1.3.1. Các dạng biểu diễn tín hiệu rời rạc</h4>
<p>Đầu tiên chúng ta tìm hiểu các dạng biểu diễn tín hiệu rời rạc. Như chúng ta đã biết, tín hiệu rời rạc $x(n)$ là tín hiệu chỉ xác định với giá trị $n$ nguyên.</p>
<ul>
  <li><b>Dạng thứ nhất — Biểu diễn đồ thị:</b> Ở dạng biểu diễn này, mỗi mẫu của tín hiệu sẽ được biểu diễn bởi một vạch kèm theo giá trị tương ứng. <i>[Hình 1.12: Biểu diễn đồ thị của tín hiệu rời rạc.]</i></li>
  <li><b>Dạng thứ hai — Biểu diễn hàm số:</b> Ví dụ:
  $$x(n) = \\begin{cases} 1, & n = 1, 3 \\\\ 4, & n = 2 \\\\ 0, & \\text{otherwise.} \\end{cases} \\tag{1.19}$$
  Dựa vào hàm số này, chúng ta có thể xác định giá trị biên độ của tín hiệu tại từng thời điểm rời rạc $n$.</li>
  <li><b>Dạng thứ ba — Biểu diễn bằng bảng số:</b> mô tả biên độ của tín hiệu ứng với các thời điểm $n$. Ví dụ (Bảng 1.1):
    <table class="fc-table">
      <thead><tr><th>$n$</th><th>...</th><th>$-2$</th><th>$-1$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>...</th></tr></thead>
      <tbody><tr><td>$x(n)$</td><td>...</td><td>$0$</td><td>$0$</td><td>$0$</td><td>$1$</td><td>$4$</td><td>$1$</td><td>$0$</td><td>$0$</td><td>...</td></tr></tbody>
    </table>
  </li>
  <li><b>Dạng thứ tư — Biểu diễn bằng dãy số:</b> Dạng biểu diễn này liệt kê biên độ các mẫu của tín hiệu $x(n)$. Tuy nhiên cần có ký hiệu mũi tên để mô tả mẫu tương ứng với thời điểm $0$. Ví dụ (Hình 1.13):
  $$x(n) = \\{\\ldots, 0, \\underset{\\uparrow}{0}, 1, 4, 1, 0, 0, \\ldots\\}$$</li>
</ul>

<h4>1.3.2. Một số tín hiệu rời rạc cơ bản</h4>
<p>Tiếp theo chúng ta tìm hiểu các tín hiệu rời rạc cơ bản. Các tín hiệu này sẽ được sử dụng để phân tích và tổng hợp các tín hiệu rời rạc khác.</p>
<div class="th-def">
  <b>1. Xung đơn vị $\\delta(n)$:</b> Tín hiệu này có biên độ bằng $1$ tại thời điểm $0$ và bằng $0$ ở các thời điểm khác.
  $$\\delta(n) = \\begin{cases} 1, & n = 0 \\\\ 0, & n \\ne 0. \\end{cases} \\tag{1.20}$$
</div>
<p><i>[Hình 1.14: Xung đơn vị.]</i></p>

<div class="th-def">
  <b>2. Dãy xung nhảy bậc đơn vị $u(n)$:</b> Tín hiệu này có biên độ bằng $1$ tại các thời điểm từ $0$ trở đi và bằng $0$ ở các thời điểm trước thời điểm $0$. Như vậy tín hiệu này thuộc dạng tín hiệu có chiều dài vô hạn.
  $$u(n) = \\begin{cases} 1, & n \\le 0 \\\\ 0, & n &lt; 0. \\end{cases} \\tag{1.21}$$
</div>
<div class="th-note"><b>Lưu ý đính chính:</b> Trong giáo trình gốc (tr. 17), công thức (1.21) in nhầm điều kiện nhánh trên là $n \\le 0$. Theo đúng phần lời giải thích (“tại các thời điểm từ $0$ trở đi”) và Hình 1.15, công thức đúng là: $$u(n) = \\begin{cases} 1, & n \\ge 0 \\\\ 0, & n &lt; 0. \\end{cases}$$</div>
<p><i>[Hình 1.15: Dãy xung nhảy bậc đơn vị.]</i></p>

<div class="th-def">
  <b>3. Dãy xung chữ nhật $\\mathrm{rect}_N(n)$:</b> Tín hiệu này phụ thuộc vào tham số $N$. Tín hiệu này có giá trị bằng $1$ từ thời điểm $0$ đến thời điểm $N - 1$ và bằng $0$ ở các giá trị còn lại. Vì tín hiệu này có hình dạng chữ nhật nên được gọi là dãy xung chữ nhật. Hình 1.16 cho thấy ví dụ của dãy xung chữ nhật với $N = 3$. Như vậy $N$ chính là độ rộng của dãy xung chữ nhật.
  $$\\mathrm{rect}_3(n) = \\begin{cases} 1, & 0 \\le n \\le 2 \\\\ 0, & \\text{otherwise.} \\end{cases} \\tag{1.22}$$
</div>
<p><i>[Hình 1.16: Dãy xung chữ nhật với $N = 3$.]</i></p>

<div class="th-def">
  <b>4. Tín hiệu hàm mũ $u_e(n)$:</b> Tín hiệu này bằng $a^n$ với $n$ từ $0$ trở đi và bằng $0$ với $n$ nhỏ hơn $0$. Như vậy tín hiệu này luôn có giá trị bằng $1$ tại thời điểm $0$.
  $$u_e(n) = \\begin{cases} a^n, & n \\ge 0 \\\\ 0, & n \\le 0. \\end{cases} \\tag{1.23}$$
</div>
<div class="th-note"><b>Lưu ý đính chính:</b> Tại công thức (1.23), nhánh dưới in $n \\le 0$ trùng điểm $n = 0$ với nhánh trên; điều kiện đúng phải là $n &lt; 0$ (phù hợp với câu dẫn “bằng $0$ với $n$ nhỏ hơn $0$” và “luôn có giá trị bằng $1$ tại thời điểm $0$”).</div>
<p><i>[Hình 1.17: Tín hiệu hàm mũ.]</i></p>

<div class="th-def">
  <b>5. Dãy dốc đơn vị $u_r(n)$:</b> Tín hiệu này có biên độ bằng $n$ với $n$ từ $1$ trở đi và bằng $0$ với $n$ nhỏ hơn hoặc bằng $0$. Nhìn dạng biểu diễn đồ thị của tín hiệu cho thấy tín hiệu này trên Hình 1.18 có biên độ tăng dần theo thời gian.
  $$u_r(n) = \\begin{cases} n, & n \\ge 0 \\\\ 0, & n \\le 0. \\end{cases} \\tag{1.24}$$
</div>
<p><i>[Hình 1.18: Dãy dốc đơn vị. Ghi chú: tại $n = 0$ cả hai nhánh đều cho $0$, thường viết nhánh dưới là $n &lt; 0$.]</i></p>

<p><b>Năng lượng và công suất của tín hiệu</b></p>
<div class="th-def">
  <b>Năng lượng của tín hiệu</b> được tính bằng tổng bình phương các mẫu của tín hiệu (trong trường hợp tín hiệu mang giá trị số phức thì là tổng bình phương mô đun của số phức):
  $$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2. \\tag{1.25}$$
  Nếu tín hiệu có năng lượng hữu hạn thì tín hiệu này được gọi là <b>tín hiệu năng lượng</b>.<br/><br/>
  <b>Công suất của tín hiệu</b> là năng lượng trung bình trên toàn trục số của tín hiệu:
  $$P = \\lim_{N \\to \\infty} \\frac{1}{2N+1} \\sum_{n=-N}^{N} |x(n)|^2. \\tag{1.26}$$
  Nếu tín hiệu có công suất hữu hạn khác $0$ thì được gọi là <b>tín hiệu công suất</b>.
</div>

<details class="th-ex" open>
  <summary>Ví dụ 3 (tr. 19–20): Tính năng lượng và công suất của tín hiệu $u(n)$</summary>
  <div class="th-ex-body">
    <p>Năng lượng của tín hiệu $u(n)$ là:</p>
    $$E = \\sum_{n=-\\infty}^{\\infty} |u(n)|^2 = \\sum_{n=0}^{\\infty} u(n)^2 = \\infty. \\tag{1.27}$$
    <p>Công suất của tín hiệu $u(n)$ là:</p>
    $$\\begin{align} P &= \\lim_{N \\to \\infty} \\frac{1}{2N+1} \\sum_{n=0}^{N} u(n)^2 \\tag{1.28} \\\\ &= \\lim_{N \\to \\infty} \\frac{N+1}{2N+1} \\tag{1.29} \\\\ &= \\lim_{N \\to \\infty} \\frac{1 + 1/N}{2 + 1/N} \\tag{1.30} \\\\ &= \\frac{1}{2}. \\tag{1.31} \\end{align}$$
    <p>Do tín hiệu này có vô hạn mẫu có biên độ bằng $1$ nên sẽ có năng lượng vô hạn. Tuy nhiên công suất của tín hiệu lại bằng $\\frac{1}{2}$, vì vậy tín hiệu $u(n)$ là <b>tín hiệu công suất</b>.</p>
  </div>
</details>

<p><b>Tín hiệu tuần hoàn, tín hiệu chẵn và tín hiệu lẻ</b></p>
<div class="th-def">
  <b>Tín hiệu tuần hoàn:</b> Là tín hiệu mà các mẫu sau $N$ thời điểm lại lặp lại, do vậy tín hiệu này có một đoạn độ dài $N$ lặp lại liên tục. Giá trị $N$ nguyên dương nhỏ nhất thỏa mãn điều kiện này được gọi là chu kỳ của tín hiệu tuần hoàn. Cụ thể hơn, tín hiệu $x(n)$ tuần hoàn với chu kỳ $N$ ($N &gt; 0$) khi và chỉ khi:
  $$x(n + N) = x(n) \\quad \\forall n. \\tag{1.32}$$
</div>
<p><i>[Hình 1.19: Tín hiệu tuần hoàn.]</i></p>

<div class="th-def">
  <b>Tín hiệu chẵn:</b> Là tín hiệu có giá trị tại thời điểm $n$ bằng giá trị tại thời điểm $-n$ (tự đối xứng qua trục tung):
  $$x(-n) = x(n). \\tag{1.33}$$
  <b>Tín hiệu lẻ:</b> Là tín hiệu có giá trị tại thời điểm $n$ và $-n$ ngược dấu nhau (tự đối xứng qua gốc tọa độ):
  $$x(-n) = -x(n). \\tag{1.34}$$
</div>
<p><i>[Hình 1.20: Tín hiệu chẵn. Hình 1.21: Tín hiệu lẻ.]</i></p>
<p>Đặc điểm chung của cả tín hiệu chẵn và tín hiệu lẻ là chúng ta chỉ cần biết nửa bên phải của tín hiệu thì có thể suy ra nửa bên trái của tín hiệu. Ngoài ra chúng ta nhận thấy một tín hiệu $x(n)$ có thể tách thành tổng của một tín hiệu chẵn $x_e(n)$ và một tín hiệu lẻ $x_o(n)$ theo công thức dưới đây:</p>
$$\\begin{align} x_e(n) &= \\frac{1}{2}[x(n) + x(-n)] \\tag{1.35} \\\\ x_o(n) &= \\frac{1}{2}[x(n) - x(-n)] \\tag{1.36} \\\\ \\Rightarrow x(n) &= x_e(n) + x_o(n). \\tag{1.37} \\end{align}$$
<p>Khi đó $x_e(n)$ được gọi là <b>phần chẵn</b> của tín hiệu $x(n)$ và $x_o(n)$ được gọi là <b>phần lẻ</b> của tín hiệu $x(n)$.</p>

<h4>1.3.3. Các phép toán cơ bản với tín hiệu rời rạc</h4>
<p><i>Các phép toán trên biên độ:</i></p>
<ul>
  <li><b>Phép cộng hai tín hiệu:</b> Kết quả thu được tín hiệu mới có giá trị ở mỗi thời điểm bằng tổng hai giá trị của hai tín hiệu thành phần ở thời điểm đó. Để thực hiện phép cộng, ta vẽ hai tín hiệu thành phần và tín hiệu kết quả dóng thẳng hàng nhau về mặt thời điểm. <i>[Hình 1.22, Hình 1.23.]</i></li>
  <li><b>Phép nhân hai tín hiệu:</b> Phương pháp thực hiện cũng giống như phép cộng hai tín hiệu. Lưu ý phép nhân hai tín hiệu được ký hiệu bởi dấu “$.$”, còn dấu “$*$” sẽ được sử dụng để biểu diễn phép tổng chập. <i>[Hình 1.24.]</i></li>
  <li><b>Phép nhân tín hiệu với hằng số:</b> Kết quả thu được tín hiệu mới có giá trị tại mỗi thời điểm bằng hằng số $\\alpha$ nhân với giá trị của tín hiệu ban đầu ở cùng thời điểm. <i>[Hình 1.25.]</i></li>
</ul>
<p><i>Các phép toán dựa trên sự thay đổi về trục thời gian:</i></p>
<ul>
  <li><b>Phép dịch tín hiệu:</b> $y(n) = x(n - n_0)$ với $n_0 &gt; 0$ tương ứng với phép <b>dịch phải</b> tín hiệu ban đầu $n_0$ mẫu. Phép dịch $y(n) = x(n + n_0)$ làm tín hiệu bị <b>dịch trái</b> $n_0$ mẫu. <i>[Hình 1.26.]</i></li>
  <li><b>Phép trễ:</b> Ví dụ $x(n - 1)$ được gọi là tín hiệu trễ $1$ mẫu của tín hiệu $x(n)$, nghĩa là vẫn là tín hiệu $x(n)$ nhưng xảy ra muộn hơn $1$ mẫu. Trong các sơ đồ xử lý tín hiệu, phép trễ $1$ mẫu tín hiệu được ký hiệu bởi khối $D$ (viết tắt của từ <i>Delay</i>). <i>[Hình 1.27.]</i></li>
</ul>
<p>Dựa vào phép trễ, chúng ta có thể phân tích một tín hiệu $x(n)$ bất kỳ ở dạng tổ hợp của các xung đơn vị theo công thức sau, trong đó $\\delta(n - k)$ là xung đơn vị xảy ra tại thời điểm $k$ với $x(k)$ là biên độ mẫu tín hiệu tại thời điểm $k$:</p>
$$x(n) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - k). \\tag{1.38}$$
<details class="th-ex" open>
  <summary>Ví dụ phân tích tín hiệu dựa vào phép trễ (tr. 24–25, Hình 1.28)</summary>
  <div class="th-ex-body">
    <p>Tín hiệu $x(n)$ gồm $3$ mẫu tại thời điểm $0$ bằng $0.5$, tại thời điểm $1$ bằng $1$ và thời điểm $2$ bằng $0.5$, khi đó tín hiệu này được phân tích thành tổ hợp của $3$ xung đơn vị tại các thời điểm $0, 1, 2$ với các hệ số chính là các mẫu của tín hiệu $x(n)$:</p>
    $$x(n) = 0.5\\delta(n) + 1\\delta(n - 1) + 0.5\\delta(n - 2). \\tag{1.39}$$
    <p>Cách phân tích tín hiệu này sẽ đóng vai trò quan trọng khi chúng ta phân tích hệ thống xử lý tín hiệu rời rạc.</p>
  </div>
</details>
<ul>
  <li><b>Phép đảo trục:</b> $y(n) = x(-n)$. Tín hiệu kết quả thu được từ tín hiệu ban đầu bằng cách lấy đối xứng qua trục tung. <i>[Hình 1.29.]</i></li>
</ul>`
    },
    {
      heading: "1.4. Hệ thống rời rạc (tr. 25–39)",
      bodyHtml: `<h4>1.4.1. Định nghĩa hệ thống rời rạc</h4>
<p><i>[Hình 1.30: Hệ thống xử lý tín hiệu rời rạc: $x(n) \\to [T] \\to y(n)$.]</i></p>
<div class="th-def">
  <b>Định nghĩa:</b> Hệ thống xử lý tín hiệu rời rạc là hệ thống có đầu vào là tín hiệu rời rạc và đầu ra cũng là tín hiệu rời rạc. Khi đó tín hiệu vào còn gọi là <b>tác động</b> và tín hiệu ra là <b>đáp ứng</b> của hệ thống với tác động này. Về mặt bản chất thì tín hiệu rời rạc được biểu diễn bằng một dãy số, do đó hệ thống rời rạc có thể coi như phép biến đổi toán học $T$ để biến đổi từ dãy tín hiệu vào $x(n)$ thành dãy tín hiệu ra $y(n)$.
</div>
<p>Một ví dụ về hệ thống rời rạc là bộ lọc nhiễu cho phép loại bỏ nhiễu trong tín hiệu vào.</p>

<h4>1.4.2. Hệ thống tuyến tính</h4>
<div class="th-def">
  Giả sử hệ thống có $y_1(n)$ và $y_2(n)$ là đáp ứng với các tác động $x_1(n)$ và $x_2(n)$. Khi tác động đầu vào là tổ hợp tuyến tính $ax_1(n) + bx_2(n)$, nếu đáp ứng cũng là tổ hợp tuyến tính $ay_1(n) + by_2(n)$ thì hệ thống được gọi là <b>hệ thống tuyến tính</b>:
  $$\\begin{align} x_1(n) &\\to y_1(n) \\tag{1.40} \\\\ x_2(n) &\\to y_2(n) \\tag{1.41} \\\\ T[ax_1(n) + bx_2(n)] &= aT[x_1(n)] + bT[x_2(n)] \\tag{1.42} \\\\ &= ay_1(n) + by_2(n). \\tag{1.43} \\end{align}$$
</div>
<p>Ưu điểm của hệ thống tuyến tính là cho phép xác định đáp ứng của các tín hiệu đầu vào phức tạp dựa trên các đáp ứng thành phần đơn giản đã biết. Hai trường hợp đặc biệt của tính chất tuyến tính:</p>
<ul>
  <li><b>Tính chất tỷ lệ</b> (khi $b = 0$):
  $$T[ax_1(n)] = aT[x_1(n)] = ay_1(n). \\tag{1.44}$$</li>
  <li><b>Tính chất tổ hợp</b> (khi $a = b = 1$):
  $$T[x_1(n) + x_2(n)] = T[x_1(n)] + T[x_2(n)] = y_1(n) + y_2(n). \\tag{1.45}$$</li>
</ul>
<p>Chiều ngược lại cũng đúng: nếu hệ thống thỏa mãn tính chất tỷ lệ và tính chất tổ hợp thì cũng thỏa mãn tính chất tuyến tính. Vì vậy khi cần kiểm tra một hệ thống có thỏa mãn tính chất tuyến tính hay không, ta có thể kiểm tra lần lượt hai tính chất này; nếu không thỏa mãn một trong hai thì hệ thống không tuyến tính.</p>
<p>Các bước xác định đáp ứng $y(n)$ của hệ tuyến tính với tác động $x(n)$:</p>
<ul>
  <li>Bước 1: chọn các tác động cơ bản $x_k(n)$.</li>
  <li>Bước 2: phân tích tín hiệu $x(n)$ thành tổ hợp tuyến tính của các thành phần $x_k(n)$.</li>
  <li>Bước 3: xác định đáp ứng $y_k(n)$ của hệ thống với từng thành phần $x_k(n)$.</li>
  <li>Bước 4: tổng hợp đáp ứng $y(n)$ bằng tổ hợp tuyến tính của các đáp ứng $y_k(n)$.</li>
</ul>
$$x(n) = \\sum_{k=1}^{M} a_k x_k(n) \\xrightarrow{T} y(n) = \\sum_{k=1}^{M} a_k y_k(n), \\tag{1.46}$$
<p>trong đó $y_k(n) = T[x_k(n)]$ với $k = 1, 2, \\ldots, M$ (nguyên văn ghi $M - 1$). Khi chọn $x_k(n) = \\delta(n - k)$, ta phân tích:</p>
$$x(n) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - k). \\tag{1.47}$$
<p>Ví dụ với tín hiệu $x(n) = \\{2, \\underset{\\uparrow}{4}, 0, 3\\}$ gồm $3$ mẫu khác $0$ tại thời điểm $-1, 0, 2$ với biên độ tương ứng là $2, 4$ và $3$, ta phân tích thành $x(n) = 2\\delta(n+1) + 4\\delta(n) + 2\\delta(n-2)$.</p>
<p>Khi đó đáp ứng của hệ thống tuyến tính là tổ hợp tuyến tính của các đáp ứng xung $h(n, k) = T[\\delta(n - k)]$:</p>
$$\\begin{align} y(n) &= T[x(n)] \\tag{1.48} \\\\ x(n) &= \\sum_{k=-\\infty}^{\\infty} x(n)\\delta(n - k) \\tag{1.49} \\\\ \\Rightarrow y(n) &= \\sum_{k=-\\infty}^{\\infty} x(n)T[\\delta(n - k)] \\tag{1.50} \\\\ &= \\sum_{k=-\\infty}^{\\infty} x(n)h(n, k). \\tag{1.51} \\end{align}$$
<div class="th-note"><b>Lưu ý đính chính (tr. 27):</b> (1) Ở ví dụ $x(n) = \\{2, \\underset{\\uparrow}{4}, 0, 3\\}$, hệ số cuối in nhầm $2\\delta(n-2)$; giá trị đúng là $3\\delta(n-2)$. (2) Trong các công thức (1.49)–(1.51), biên độ mẫu trong tổng phải viết là $x(k)$ (không phải $x(n)$): $y(n) = \\sum_{k=-\\infty}^{\\infty} x(k)h(n, k)$.</div>
<p>Do để xác định $y(n)$ cần phải xác định các hàm $h(n, k)$ với mọi giá trị của $k$, điều này gây ra sự phức tạp rất lớn. Do vậy cần có phương pháp để giảm số hàm $h(n, k)$.</p>

<h4>1.4.3. Hệ thống tuyến tính bất biến (TTBB / LTI)</h4>
<div class="th-def">
  <b>Hệ thống bất biến</b> là hệ thống mà đáp ứng với tác động $x(n - k)$ chính là $y(n - k)$, hay nói cách khác khi tác động trễ một khoảng thời gian $k$ thì đáp ứng cũng chỉ bị trễ một khoảng thời gian $k$:
  $$\\text{Nếu } x(n) \\xrightarrow{T} y(n) \\text{ thì } x(n - k) \\xrightarrow{T} y(n - k) \\quad \\forall x(n),\\; \\forall k.$$
</div>
<p>Ví dụ, hệ thống $y(n) = nx(n)$ không thỏa mãn tính chất bất biến trong khi hệ thống $y(n) = x(n) - x(n - 1)$ lại thỏa mãn.</p>
<p>Định nghĩa <b>đáp ứng xung</b> $h(n)$ là đáp ứng của hệ thống với xung đơn vị $\\delta(n)$. Với hệ thống tuyến tính bất biến, các đáp ứng xung $h(n, k) = h(n - k)$. Lúc này đáp ứng $y(n)$ với tác động $x(n)$ được tính bằng <b>tổng chập</b> (ký hiệu $*$):</p>
$$\\begin{align} y(n) &= T[x(n)] \\tag{1.52} \\\\ &= T\\left[\\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - k)\\right] \\tag{1.53} \\\\ &= \\sum_{k=-\\infty}^{\\infty} x(k)T[\\delta(n - k)] \\tag{1.54} \\\\ &= \\sum_{k=-\\infty}^{\\infty} x(k)h(n - k) \\tag{1.55} \\\\ &= x(n) * h(n). \\tag{1.56} \\end{align}$$

<details class="th-ex" open>
  <summary>Ví dụ bài toán tính tổng chập (tr. 28–29)</summary>
  <div class="th-ex-body">
    <p>Tín hiệu vào $x(n) = \\{\\underset{\\uparrow}{0.5}, 2\\}$ (chỉ khác $0$ tại $n = 0$ và $n = 1$) và đáp ứng xung $h(n) = \\{\\underset{\\uparrow}{1}, 1, 1\\}$ (bằng $1$ tại $n = 0, 1, 2$) của hệ TTBB. Hãy tính tín hiệu ra $y(n)$.</p>
    $$\\begin{align} y(n) &= \\sum_{k=-\\infty}^{\\infty} x(k)h(n - k) \\tag{1.57} \\\\ &= \\sum_{k=0}^{1} x(k)h(n - k) \\tag{1.58} \\\\ &= x(0)h(n - 0) + x(1)h(n - 1) \\tag{1.59} \\\\ &= 0.5h(n - 0) + 2h(n - 1). \\tag{1.60} \\end{align}$$
    <p>Vì $x(n)$ chỉ khác $0$ tại $n = 0$ và $n = 1$, ta thực hiện vẽ $0.5h(n)$ và $2h(n - 1)$ dóng thẳng hàng theo $n$ rồi cộng lại:</p>
    <ul>
      <li>$0.5h(n)$: $0.5$ tại $n=0, 1, 2$.</li>
      <li>$2h(n - 1)$: $2$ tại $n=1, 2, 3$.</li>
      <li>$y(n) = \\{\\underset{\\uparrow}{0.5}, 2.5, 2.5, 2\\}$ (bằng $0.5$ tại $n=0$; $2.5$ tại $n=1$; $2.5$ tại $n=2$; $2$ tại $n=3$).</li>
    </ul>
  </div>
</details>

<div class="th-thm">
  <b>Ba tính chất của tổng chập:</b>
  <ol>
    <li><b>Tính giao hoán:</b> $y(n) = x(n) * h(n) = h(n) * x(n)$. (eq. 1.61) — Có thể hoán đổi vai trò tác động $x(n)$ và đáp ứng xung $h(n)$.</li>
    <li><b>Tính kết hợp:</b> $[x(n) * h_1(n)] * h_2(n) = x(n) * [h_1(n) * h_2(n)]$. (eq. 1.62) — Khi <b>mắc nối tiếp</b> hai hệ thống TTBB, ta có thể đổi thứ tự hai hệ thống mà vẫn thu được kết quả giống nhau; cả hai tương đương với một hệ có đáp ứng xung $h(n) = h_1(n) * h_2(n)$.</li>
    <li><b>Tính phân phối:</b> $x(n) * [h_1(n) + h_2(n)] = x(n) * h_1(n) + x(n) * h_2(n)$. (eq. 1.64) — Khi <b>mắc song song</b> hai hệ thống, hệ thống tương đương có đáp ứng xung là tổng của hai đáp ứng xung thành phần: $h(n) = h_1(n) + h_2(n)$.</li>
  </ol>
</div>
<div class="th-note"><b>Lưu ý đính chính (tr. 30):</b> Giáo trình gốc có đánh số trống (1.63) và ghi nhầm cụm “Ở công thức bên trái thứ hai” (phải là “vế phải” hoặc “hai cách nhóm khác nhau”).</div>

<h4>1.4.4. Tính nhân quả</h4>
<div class="th-def">
  <b>Hệ không nhớ (hệ tĩnh):</b> Tín hiệu ra chỉ phụ thuộc tín hiệu vào ở cùng thời điểm:
  $$y(n) = T[x(n), n]. \\tag{1.65}$$
  <b>Hệ có nhớ (hệ động):</b> Tín hiệu ra phụ thuộc tín hiệu vào ở nhiều thời điểm. Tùy dung lượng bộ nhớ $N$ mà phân loại thành hệ có bộ nhớ hữu hạn và hệ có bộ nhớ vô hạn:
  $$y(n) = \\sum_{k=0}^{\\infty} x(n - k). \\tag{1.66}$$
  <b>Hệ đồng nhất:</b> Hệ thống có tín hiệu ra bằng tín hiệu vào, có đáp ứng xung $h(n) = \\delta(n)$.<br/>
  <b>Hệ đảo:</b> Hệ $A$ là đảo của hệ $B$ nếu mắc nối tiếp hai hệ này ta được một hệ đồng nhất (nguyên văn in nhầm là “hệ đào”).<br/>
  <b>Hệ nhân quả:</b> Hệ thống có tín hiệu ra chỉ phụ thuộc tín hiệu vào ở hiện tại và quá khứ mà không phụ thuộc tín hiệu vào ở thời điểm tương lai. Ngược lại là hệ không nhân quả và hệ phản nhân quả (chỉ có hệ nhân quả mới thực hiện được trên thực tế).
</div>
<p>Ví dụ với ba hệ thống (tr. 32):</p>
<ol>
  <li>$y(n) = 2x(n) + 3x(n)$ — thỏa mãn tính nhân quả (ghi chú: có khả năng tác giả định viết $2x(n) + 3x(n - 1)$ như Bài tập 1.11a).</li>
  <li>$y(n) = 4x(n + 1) + 5x(n + 2)$ — phản nhân quả.</li>
  <li>$y(n) = 4x(n + 1) + 2x(n) + 3x(n - 1)$ — không nhân quả.</li>
</ol>
<div class="th-thm">
  <b>Điều kiện nhân quả của hệ TTBB:</b>
  $$h(n) = 0 \\quad \\text{với mọi } n &lt; 0.$$
</div>
<p>Suy luận từ công thức tổng chập (eq. 1.67–1.72 trong giáo trình):</p>
$$\\begin{align} y(n) &= \\sum_{k=-\\infty}^{\\infty} x(k)h(n - k) \\tag{1.67} \\\\ &= \\sum_{k=0}^{\\infty} x(k)h(n - k) + \\sum_{k=-\\infty}^{-1} x(k)h(n - k) \\tag{1.68} \\end{align}$$
<p>Điều này có nghĩa là $h(n - k) = 0$ với $k &gt; n$ hay $h(n) = 0$ với $n &lt; 0$. Đáp ứng của hệ TTBB nhân quả với tín hiệu bất kỳ:</p>
$$y(n) = \\sum_{k=-\\infty}^{n} x(k)h(n - k) = \\sum_{k=0}^{\\infty} h(k)x(n - k).$$
<p>Đáp ứng của hệ nhân quả với <b>tín hiệu nhân quả</b> ($x(n) = 0$ với $n &lt; 0$):</p>
$$y(n) = \\sum_{k=0}^{n} x(k)h(n - k) = \\sum_{k=0}^{n} h(k)x(n - k).$$
<div class="th-note"><b>Lưu ý đính chính (tr. 32–33):</b> Trong giáo trình gốc, các phương trình (1.68), (1.71) tách sai cận thành $\\sum_{k=0}^{\\infty} + \\sum_{k=-\\infty}^{-1}$ và phương trình (1.72), (1.73) viết nhầm cận trên của $x(k)h(n - k)$ là $\\infty$. Với điều kiện nhân quả $h(n - k) = 0$ khi $k &gt; n$, cận đúng của tổng theo $k$ là: (i) hệ nhân quả, tín hiệu bất kỳ: $\\sum_{k=-\\infty}^{n} x(k)h(n-k) = \\sum_{k=0}^{\\infty} h(k)x(n-k)$; (ii) hệ nhân quả, tín hiệu nhân quả ($x(k) = 0$ khi $k &lt; 0$): $\\sum_{k=0}^{n} x(k)h(n-k) = \\sum_{k=0}^{n} h(k)x(n-k)$.</div>

<h4>1.4.5. Tính ổn định</h4>
<div class="th-def">
  <b>Hệ thống ổn định (BIBO):</b> Với tín hiệu vào có giá trị hữu hạn thì tín hiệu ra cũng có giá trị hữu hạn. Nếu tín hiệu mang giá trị số phức thì xét mô đun:
  $$|x(n)| \\le M_x &lt; \\infty \\Rightarrow |y(n)| \\le M_x &lt; \\infty. \\tag{1.74}$$
</div>
<p>Hệ thống không ổn định sẽ gây tràn số và làm cho hệ thống có biểu hiện bất thường. Vì vậy các hệ thống trong thực tế luôn yêu cầu thỏa mãn tính ổn định.</p>
<p>Giả thiết $|x(n)| &lt; B$, khi đó:</p>
$$\\begin{align} |y(n)| &= \\left|\\sum_{k=-\\infty}^{\\infty} x(k)h(n - k)\\right| \\tag{1.75} \\\\ |y(n)| &\\le \\sum_{k=-\\infty}^{\\infty} |x(k)|\\,|h(n - k)| \\tag{1.76} \\\\ |y(n)| &\\le B \\sum_{k=-\\infty}^{\\infty} |h(n - k)| \\tag{1.77} \\\\ \\Rightarrow \\sum_{k=-\\infty}^{\\infty} |h(n - k)| &\\le \\infty. \\tag{1.78} \\end{align}$$
<div class="th-note"><b>Lưu ý đính chính (tr. 33):</b> Tại (1.74) biên đầu ra nên ký hiệu $M_y$ (không nhất thiết bằng $M_x$); tại (1.78) điều kiện <b>hội tụ tuyệt đối</b> đúng phải dùng dấu bất đẳng thức ngặt $\\sum_{k=-\\infty}^{\\infty} |h(k)| &lt; \\infty$ (hữu hạn).</div>
<div class="th-thm">
  <b>Điều kiện ổn định của hệ TTBB:</b> Hàm đáp ứng xung phải <b>hội tụ tuyệt đối</b>:
  $$\\sum_{n=-\\infty}^{\\infty} |h(n)| &lt; \\infty.$$
</div>
<p><i>[Hình minh họa (tr. 34): (a) $h(n)$ có biên độ giảm dần $\\to$ ổn định; (b) $h(n)$ có biên độ tăng dần $\\to$ không ổn định.]</i></p>

<details class="th-ex" open>
  <summary>Ví dụ (tr. 34): Xét tính nhân quả và ổn định của hệ có $h(n) = a^n u(n)$</summary>
  <div class="th-ex-body">
    <p>Vì $u(n) = 0$ với $n &lt; 0$ nên $h(n) = 0$ với $n &lt; 0$, hệ thống là <b>nhân quả</b>. Để đánh giá tính ổn định, ta kiểm tra $h(n)$ có hội tụ tuyệt đối không:</p>
    $$\\sum_{n=-\\infty}^{\\infty} |h(n)| = \\sum_{n=0}^{\\infty} |a|^n. \\tag{1.79}$$
    <p>Đây là chuỗi lũy thừa nên chuỗi này hội tụ nếu $|a| &lt; 1$ và phân kỳ nếu $|a| \\ge 1$. Do vậy hệ chỉ <b>ổn định nếu $|a| &lt; 1$</b>.</p>
  </div>
</details>

<h4>1.4.6. Thực hiện hệ thống</h4>
<p>Các hệ thống tuyến tính bất biến trong thực tế thường được biểu diễn bằng <b>phương trình sai phân tuyến tính hệ số hằng (PTSPTT-HSH)</b>. Ở dạng tổng quát:</p>
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{k=0}^{M} b_k x(n - k). \\tag{1.80}$$

<p><b>1. Hệ thống không truy hồi FIR (Finite Impulse Response)</b></p>
<p>Khi $N = 0$, $y(n)$ chỉ phụ thuộc vào $x(n), x(n - 1), \\ldots, x(n - M)$:</p>
$$y(n) = \\sum_{k=0}^{M} \\frac{b_k}{a_0} x(n - k) = \\sum_{k=0}^{M} h(k) x(n - k). \\tag{1.81}$$
<p>Dựa theo công thức tổng chập thì các hệ số của phương trình sai phân chính là các mẫu của đáp ứng xung $h(n)$. Do số thành phần hữu hạn nên số mẫu của $h(n)$ cũng hữu hạn, gọi là hệ thống FIR. Ví dụ với $M = 1$: $y(n) = h(0)\\cdot x(n) + h(1)\\cdot x(n - 1)$.</p>
<p><i>[Hình 1.31: Sơ đồ khối hệ thống FIR với $M = 1$ (1 khối trễ $D$, 2 hệ số nhân $h(0), h(1)$, 1 bộ cộng).]</i></p>
<p><i>[Hình 1.32: Mã giả thực hiện hệ thống FIR.]</i></p>
<div class="code-block"><div class="code-head"><span>Mã giả hệ thống FIR (minh họa theo Hình 1.32)</span></div><pre><code>// Thiết kế sẵn các hệ số h[0], h[1]
xnt1 = 0;
while (còn mẫu vào) {
    xn = nhận mẫu x(n);
    yn = h[0] * xn + h[1] * xnt1;
    xuất yn;
    xnt1 = xn;
}</code></pre></div>
<p><i>[Hình 1.33: Sơ đồ khối hệ thống FIR tổng quát.]</i> Với $y(n) = h(0)x(n) + h(1)x(n - 1) + \\ldots + h(M)x(n - M)$, hệ thống cần $M$ khối trễ $D$ và $M$ khối cộng (mỗi khối cộng tính tổng hai tín hiệu thành phần).</p>

<p><b>2. Hệ thống truy hồi IIR (Infinite Impulse Response)</b></p>
<p>Với hệ thống này, đáp ứng $y(n)$ ngoài phụ thuộc vào tín hiệu tác động $x(n)$ thì còn phụ thuộc các mẫu quá khứ của bản thân $y(n)$. Vì vậy các hệ thống này được gọi là các <b>hệ thống đệ quy (hệ thống truy hồi)</b> và có đáp ứng xung $h(n)$ chiều dài vô hạn.</p>
<p>Ví dụ với $N = 1, M = 0$ và giả thiết $a_0 = 1$:</p>
$$y(n) = -a_1 y(n - 1) + b_0 x(n). \\tag{1.82}$$
<p><i>[Hình 1.34: Sơ đồ khối hệ thống IIR với $N = 1, M = 0$ và $a_0 = 1$.]</i></p>
<p>Ví dụ với $N = M = 1$ và giả thiết $a_0 = 1$:</p>
$$\\begin{align} y(n) + a_1 y(n - 1) &= b_0 x(n) + b_1 x(n - 1) \\tag{1.83} \\\\ y(n) &= -a_1 y(n - 1) + b_0 x(n) + b_1 x(n - 1) \\tag{1.84} \\\\ &= -a_1 y(n - 1) + w(n), \\tag{1.85} \\end{align}$$
<p>ở đây $w(n) = b_0 x(n) + b_1 x(n - 1)$. Khi vẽ sơ đồ theo phương trình này, hệ thống phân tách thành $2$ phần mắc nối tiếp với nhau: phần bên trái liên quan đến $x(n)$ và phần bên phải liên quan đến các mẫu quá khứ của $y(n)$. Sơ đồ này được gọi là <b>dạng trực tiếp I</b>.</p>
<p><i>[Hình 1.35: Sơ đồ khối hệ thống IIR với $N = 1, M = 1$ và $a_0 = 1$.]</i></p>
<p>Trong trường hợp tổng quát ($a_0 = 1$):</p>
$$\\begin{align} \\sum_{k=0}^{N} a_k y(n - k) &= \\sum_{k=0}^{M} b_k x(n - k) \\tag{1.86} \\\\ y(n) &= w(n) - \\sum_{k=1}^{N} a_k y(n - k), \\tag{1.87} \\end{align}$$
<p>ở đây $w(n) = \\sum_{k=0}^{M} b_k x(n - k)$. <i>[Hình 1.36: Sơ đồ khối hệ thống IIR tổng quát dạng trực tiếp I.]</i></p>
<p>Áp dụng tính chất kết hợp của tổng chập, ta đổi chỗ hai hệ thống tuyến tính mắc nối tiếp ở sơ đồ dạng trực tiếp I để được sơ đồ mới <i>[Hình 1.37]</i>. Trong sơ đồ này, các cặp khối trễ $D$ cùng nhận tín hiệu trung gian $z(n)$ thực hiện cùng một chức năng như nhau. Ta loại bỏ các khối trễ trùng lặp để được sơ đồ tối ưu gọi là <b>dạng trực tiếp II</b> (tiết kiệm số khối trễ xuống còn $\\max(M, N)$).</p>
<p><i>[Hình 1.37 &amp; Hình 1.38: Sơ đồ khối hệ thống IIR tổng quát sau khi đổi chỗ hai hệ thống và dạng trực tiếp II. Ghi chú đính chính: chú thích Hình 1.38 trong giáo trình gốc lặp lại nhầm chữ của Hình 1.37.]</i></p>`
    },
    {
      heading: "1.5. Bài tập Chương 1 (tr. 40–43)",
      bodyHtml: `<details class="th-ex">
  <summary>Bài tập 1.1</summary>
  <div class="th-ex-body"><p>Hãy tìm hiểu một loại tín hiệu tương tự được xử lý bằng phương pháp số trong thực tế. Viết báo cáo mô tả đặc điểm và nguyên lý số hóa loại tín hiệu này.</p></div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.2</summary>
  <div class="th-ex-body">
    <p>Một tín hiệu analog có phương trình sau:</p>
    $$x_a(t) = 3\\cos(100\\pi t) \\tag{1.88}$$
    <ol type="a">
      <li>Xác định tần số lấy mẫu tối thiểu để tránh trùm phổ.</li>
      <li>Giả sử tín hiệu được lấy mẫu với $F_s = 200\\text{ Hz}$. Xác định tín hiệu rời rạc tương ứng?</li>
      <li>Giả sử tín hiệu được lấy mẫu với $F_s = 75\\text{ Hz}$. Xác định tín hiệu rời rạc tương ứng?</li>
      <li>Hãy xác định tần số $0 &lt; F_a &lt; \\frac{F_s}{2}$ để các mẫu sẽ trùng với kết quả ở câu (c)?</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.3</summary>
  <div class="th-ex-body">
    <p>Lấy mẫu hai tín hiệu sau với tần số lấy mẫu $F_s = 40\\text{ Hz}$:</p>
    $$\\begin{align} x_1(t) &= \\cos(2\\pi 10 t) \\tag{1.89} \\\\ x_2(t) &= \\cos(2\\pi 50 t) \\tag{1.90} \\end{align}$$
    <p>Hãy xác định và vẽ tín hiệu $x_1(n)$ và $x_2(n)$.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.4</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x(n)$ như sau: $x(n) = \\sin(2\\pi f_0 n)$. Công suất lỗi lượng tử được tính xấp xỉ theo công thức sau:</p>
    $$P_q = \\frac{1}{N} \\sum_{n=0}^{N-1} e^2(n) = \\frac{1}{N} \\sum_{n=0}^{N-1} [x_q(n) - x(n)]^2. \\tag{1.91}$$
    <ol type="a">
      <li>Với $f_0 = 1/50$ và $N = 200$, hãy viết chương trình lượng tử hóa tín hiệu $x(n)$ theo phương pháp lượng tử rounding với các mức lượng tử lần lượt là $64, 128, 256$. Trong mỗi trường hợp, hãy vẽ các tín hiệu $x(n), x_q(n), e(n)$ và tính tỷ lệ tín hiệu trên nhiễu SQNR tương ứng.</li>
      <li>So sánh và nhận xét kết quả SQNR ở câu (a) so với kết quả tính theo công thức lý thuyết.</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.5</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x(n)$ như đồ thị hình vẽ (tr. 41): giá trị $x(n)$ tại $n = -3, -2, -1, 0, 1, 2, 3, 4$ lần lượt là $\\{2, 2, 2, \\underset{\\uparrow}{0}, 1, 2, 3, 4\\}$ (và bằng $0$ tại các $n$ còn lại).</p>
    <ol type="a">
      <li>Thực hiện phép trễ $2$ mẫu trên tín hiệu $x(n)$, ta thu được tín hiệu $x_1(n)$, sau đó thực hiện phép đảo trục trên tín hiệu $x_1(n)$ để thu được tín hiệu $x_2(n)$. Hãy xác định và vẽ tín hiệu $x_1(n)$ và $x_2(n)$.</li>
      <li>Thực hiện phép đảo trục trên tín hiệu $x(n)$, ta thu được tín hiệu $x_3(n)$, sau đó thực hiện phép trễ $2$ mẫu trên tín hiệu $x_3(n)$ để thu được tín hiệu $x_4(n)$. Hãy xác định và vẽ tín hiệu $x_3(n)$ và $x_4(n)$.</li>
      <li>Hãy so sánh hai tín hiệu $x_2(n)$ và $x_4(n)$.</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.6</summary>
  <div class="th-ex-body">
    <p>Cho tín hiệu $x(n)$ như trong Bài tập 1.5. Hãy xác định và vẽ các tín hiệu sau, từ đó hãy nhận xét vai trò của từng phép toán:</p>
    <ol type="a">
      <li>$x_1(n) = x(n - 2)$</li>
      <li>$x_2(n) = x(-n)$</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.7</summary>
  <div class="th-ex-body">
    <p>Tính đáp ứng của các hệ thống sau với tín hiệu vào $x(n)$:</p>
    $$x(n) = \\begin{cases} |n|, & -3 \\le n \\le 3, \\\\ 0, & \\text{otherwise.} \\end{cases} \\tag{1.92}$$
    <ol type="a">
      <li>$y(n) = x(n)$</li>
      <li>$y(n) = x(n - 1)$</li>
      <li>$y(n) = x(n + 1)$</li>
      <li>$y(n) = \\frac{1}{3}[x(n + 1) + x(n) + x(n - 1)]$</li>
      <li>$y(n) = \\max[x(n + 1), x(n), x(n - 1)]$</li>
      <li>$y(n) = \\max[x(n + 1), x(n), x(n - 1)]$ <i>(Ghi chú đính chính: in trùng câu (e), có thể tác giả định viết $\\min[x(n+1), x(n), x(n-1)]$.)</i></li>
      <li>$y(n) = \\sum_{k=-\\infty}^{n} x(k) = x(n) + x(n - 1) + x(n - 2) + \\ldots$</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.8</summary>
  <div class="th-ex-body">
    <p>Cho các hệ thống biểu diễn bằng phương trình vào-ra như sau:</p>
    <ol type="a">
      <li>$y(n) = nx(n)$</li>
      <li>$y(n) = x(n^2)$</li>
      <li>$y(n) = x^2(n)$</li>
      <li>$y(n) = Ax(n) + B$</li>
      <li>$y(n) = e^{(x(n))}$</li>
    </ol>
    <p>Hãy kiểm tra tính chất tuyến tính của các hệ thống này.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.9</summary>
  <div class="th-ex-body">
    <p>Biết một hệ thống tuyến tính bất biến có hàm đáp ứng xung như sau:</p>
    $$h(n) = \\begin{cases} 1 - \\frac{1}{4}, & 0 \\le n \\le 4 \\\\ 0, & \\text{otherwise} \\end{cases} \\tag{1.93}$$
    <p>Biết $x(n) = \\mathrm{rect}_3(n)$. Hãy tính $y(n)$?</p>
    <div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc (tr. 42) in đúng là $1 - \\frac{1}{4}$ ($= 3/4$ không đổi theo $n$), rất có khả năng là lỗi gõ từ $1 - \\frac{n}{4}$. Khi làm bài cần kiểm tra lại đề thi thực tế.</div>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.10</summary>
  <div class="th-ex-body">
    <p>Tìm đáp ứng xung $h(n)$ của hệ thống sau (sơ đồ khối: $x(n)$ đi vào hai khối $h_1(n)$ và $h_2(n)$ mắc song song, cộng lại rồi mắc nối tiếp với khối $h_3(n)$, tức $h(n) = [h_1(n) + h_2(n)] * h_3(n)$):</p>
    $$\\begin{aligned} h_1(n) &= \\begin{cases} 1 - \\frac{1}{2}, & 0 \\le n \\le 2 \\\\ 0, & \\text{otherwise} \\end{cases} \\\\ h_2(n) &= \\frac{1}{2}\\delta(n) + u(n - 2) - u(n - 4) \\\\ h_3(n) &= \\mathrm{rect}_3(n) \\end{aligned}$$
    <div class="th-note"><b>Lưu ý đính chính:</b> Giáo trình gốc (tr. 42) in $h_1(n) = 1 - \\frac{1}{2}$ với $0 \\le n \\le 2$, rất có khả năng là lỗi gõ từ $1 - \\frac{n}{2}$.</div>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.11</summary>
  <div class="th-ex-body">
    <p>Tính đáp ứng xung $h(n)$ và khảo sát tính nhân quả của các hệ thống sau:</p>
    <ol type="a">
      <li>$y(n) = 2x(n) + 3x(n - 1)$</li>
      <li>$y(n) = 4x(n + 1) + 5x(n + 2)$</li>
      <li>$y(n) = 4x(n + 1) + 2x(n) + 3x(n - 1)$</li>
      <li>$y(n) - ay(n - 1) = x(n)$</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.12</summary>
  <div class="th-ex-body">
    <ol type="a">
      <li>Tìm điều kiện của $a$ để hệ nhân quả sau là ổn định:
      $$y(n) - ay(n - 1) = x(n) \\tag{1.94}$$</li>
      <li>Kiểm tra điều kiện của $a$ và $b$ để hệ thống sau là ổn định:
      $$h(n) = \\begin{cases} a^n, & n \\ge 0 \\\\ b^n, & n &lt; 0 \\end{cases} \\tag{1.95}$$</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.13</summary>
  <div class="th-ex-body">
    <p>Hãy vẽ sơ đồ dạng trực tiếp I, II và viết mã giả thực hiện các hệ thống sau:</p>
    <ol type="a">
      <li>$y(n) - 2y(n - 1) + 3y(n - 2) = x(n) + x(n - 1) + 2x(n - 4)$</li>
      <li>$5y(n) + 3y(n - 1) + 6y(n - 4) = x(n) + 3x(n - 2) + 5x(n - 3)$</li>
      <li>$2y(n) + 6y(n - 3) + 3y(n - 4) = x(n)$</li>
      <li>$3y(n) = x(n - 1) + 3x(n - 3) + 4x(n - 5)$</li>
    </ol>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.14</summary>
  <div class="th-ex-body">
    <p>Xác định đáp ứng xung và khảo sát tính ổn định của hệ thống sau <i>(mô tả từ sơ đồ khối tr. 43)</i>: Hệ gồm hai tầng FIR mắc nối tiếp. Tầng 1 nhận $x(n)$ đi thẳng và qua $3$ khối trễ $D$ nối tiếp, cộng cả $4$ nhánh (hệ số $1$): $w(n) = x(n) + x(n-1) + x(n-2) + x(n-3)$. Tầng 2 nhận $w(n)$ đi thẳng và qua $3$ khối trễ $D$ nối tiếp, mỗi nhánh nhân hệ số $0.5$ rồi cộng lại: $y(n) = 0.5[w(n) + w(n-1) + w(n-2) + w(n-3)]$.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bài tập 1.15</summary>
  <div class="th-ex-body">
    <p>Xác định đáp ứng xung và khảo sát tính ổn định của hệ thống sau <i>(mô tả từ sơ đồ khối tr. 43)</i>: $x(n)$ đi thẳng tới bộ cộng thứ nhất và đồng thời đi qua $3$ khối trễ $D$ nối tiếp vào bộ cộng thứ nhất; tổng này đi vào bộ cộng thứ hai để cho $y(n)$, đồng thời $y(n)$ phản hồi qua $1$ khối trễ $D$ quay về bộ cộng thứ hai: $y(n) = x(n) + x(n - 3) + y(n - 1)$.</p>
  </div>
</details>`
    }
  ],
  examTraps: [
    "<b>Thứ tự dịch và đảo trục KHÔNG giao hoán</b> (Bài tập 1.5): dịch trước rồi đảo trục cho $x(-n-2)$, trong khi đảo trục trước rồi trễ $2$ mẫu cho $x(-(n-2)) = x(-n+2)$!",
    "<b>Hệ tuyến tính có hằng số cộng thêm</b> $y(n) = Ax(n) + B$ (Bài tập 1.8d): KHÔNG tuyến tính nếu $B \\ne 0$ vì vi phạm cả tính tỷ lệ lẫn tính tổ hợp (đầu vào $0$ cho đầu ra $B \\ne 0$).",
    "<b>Tần số lấy mẫu Nyquist</b>: Với $x_a(t) = A\\cos(2\\pi F_a t + \\theta)$, cần $F_S \\ge 2F_a$ (với $\\omega = 100\\pi$ thì $F_a = 50\\text{ Hz}$, không phải $100\\text{ Hz}$). Khi lấy mẫu dưới Nyquist sẽ xảy ra trùm phổ.",
    "<b>Cận tổng chập hệ nhân quả</b>: Với hệ nhân quả ($h(k)=0, k &lt; 0$) và tín hiệu nhân quả ($x(k)=0, k &lt; 0$), cận tổng là $\\sum_{k=0}^{n}$, KHÔNG phải $\\sum_{k=0}^{\\infty}$.",
    "<b>Ổn định của hệ có $h(n) = b^n$ với $n &lt; 0$</b> (Bài tập 1.12b): $\\sum_{n=-\\infty}^{-1} |b|^n = \\sum_{m=1}^{\\infty} |b|^{-m}$ hội tụ khi và chỉ khi $|b| &gt; 1$ (ngược lại với nhánh $n \\ge 0$ cần $|a| &lt; 1$!)."
  ]
});
