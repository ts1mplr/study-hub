window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 1,
  title: "Giới thiệu kỹ thuật truyền thông",
  slide: "Lec01",
  pages: "tr. 1–14",
  summary: "Chương này cung cấp cái nhìn tổng quan về khái niệm truyền thông và sự phát triển của các hệ thống truyền thông hiện đại. Nội dung trình bày từ giao tiếp cơ bản giữa con người đến hệ thống truyền thông kỹ thuật số, qua đó giúp người học hiểu rõ các thành phần chính trong một hệ thống truyền thông, khái niệm băng thông, dung lượng kênh, và sự tiến hóa của các thế hệ mạng di động. Bên cạnh đó, chương cũng giới thiệu các công nghệ truyền dữ liệu không dây phổ biến như WiFi, Bluetooth và truyền thông vệ tinh. Đây là chương nền tảng để làm quen với các khái niệm và cấu trúc cơ bản sẽ được phát triển sâu hơn ở các chương sau.",
  sections: [
    {
      heading: "Lời nói đầu & Ký hiệu toán học",
      bodyHtml: `
<div class="th-note">
  <b>ĐẠI HỌC BÁCH KHOA HÀ NỘI — TRƯỜNG CÔNG NGHỆ THÔNG TIN &amp; TRUYỀN THÔNG</b><br/>
  <b>BÀI GIẢNG: Nhập môn kỹ thuật truyền thông</b><br/>
  Nhóm chuyên môn: Trịnh Văn Chiến, Tạ Hải Tùng, Đỗ Công Thuần.
</div>

<details class="th-ex" open>
  <summary>Lời nói đầu (nguyên văn)</summary>
  <div class="th-ex-body">
    <p>Hệ thống truyền thông (<i>communication systems</i>) giữ vai trò quan trọng trong đời sống số hằng ngày. Mọi cuộc gọi, tin nhắn, cuộc họp trực tuyến và mạng xã hội đều dựa trên các chuỗi xử lý phát–truyền–thu được tối ưu hóa về độ tin cậy, độ trễ và hiệu suất phổ. Trên điện thoại thông minh, từ kết nối di động đến Wi-Fi và Bluetooth, các lớp điều chế, mã hóa và đa truy nhập bảo đảm nội dung được truyền nhanh và ổn định ngay cả trong môi trường nhiễu và quá tải. Truyền hình trực tuyến, nghe nhạc, chơi game trực tuyến, điện toán đám mây hay làm việc từ xa đều dựa vào thiết kế liên kết vô tuyến và quang học để giữ hình ảnh và âm thanh đảm bảo chất lượng. Định vị dẫn đường, thanh toán trực tuyến, nhà thông minh và Internet vạn vật cho thấy truyền thông băng hẹp lẫn băng rộng cùng tồn tại, mỗi loại tối ưu cho năng lượng, độ phủ và độ trễ khác nhau. Trong y tế, tín hiệu sinh học và hình ảnh chẩn đoán được truyền an toàn, đòi hỏi chuỗi xử lý chống nhiễu và bảo mật lớp vật lý bổ sung cho các biện pháp mật mã. Logistics, thành phố thông minh và phương tiện kết nối cần liên kết tin cậy theo thời gian thực để định tuyến, giám sát và điều khiển. Khi thiên tai xảy ra, các mạng linh hoạt và tự phục hồi giúp duy trì liên lạc khẩn cấp. Thiết kế hạ tầng, quản lý phổ tần, lập lịch tài nguyên và tối ưu năng lượng giúp nhà mạng cung cấp dịch vụ với chi phí hợp lý và tính bền vững. Tóm lại, truyền thông biến dữ liệu thành trải nghiệm liền mạch trong mọi kịch bản số của đời sống hiện đại, và để hiểu rõ hơn về bản chất, giáo trình “nhập môn kỹ thuật truyền thông” giới thiệu cấu trúc lõi của một hệ thống truyền thông số.</p>
    <p>Ở phía phát, nguồn thông tin được chuyển thành chuỗi dữ liệu nhị phân gồm các bit không và một, sau đó được gom thành các từ có độ dài cố định để thuận tiện cho việc ánh xạ. Quá trình gán nhãn nhị phân xác định quy tắc ánh xạ giữa mỗi từ bit và một ký hiệu truyền; gán nhãn Gray thường được dùng để giảm số bit sai khi nhầm lẫn giữa các ký hiệu lân cận. Mỗi ký hiệu tương ứng với một điểm trong không gian tín hiệu, tức một biểu diễn hình học giúp thiết kế và phân tích máy thu. Từ điểm trong không gian tín hiệu, bộ tạo dạng xung sinh ra dạng sóng truyền có băng thông phù hợp và hạn chế giao thoa giữa các ký hiệu liên tiếp bằng những bộ lọc như cos nâng. Hệ thống lựa chọn một trong các sơ đồ điều chế như biên độ, tần số, dịch pha hoặc biên độ-pha kết hợp; với đa sóng mang, các sóng mang con trực giao cho phép khai thác hiệu quả băng thông. Dạng sóng được phát qua kênh truyền chịu tác động của nhiễu trắng cộng Gaussian, một mô hình thuận tiện cho phân tích vì có phổ phẳng theo tần số và ngẫu nhiên theo thời gian. Ở phía thu, tín hiệu đi qua bộ lọc phối hợp có đặc tính khớp với dạng sóng phát để tối đa hóa tỷ lệ tín hiệu so với nhiễu tại thời điểm lấy mẫu. Bộ đồng bộ thời gian và tần số bảo đảm việc lấy mẫu diễn ra tại vị trí thích hợp của mỗi ký hiệu. Sau lấy mẫu, các đại lượng quan sát được quy chiếu trở lại không gian tín hiệu, rồi đưa vào bộ quyết định theo tiêu chuẩn cực đại khả năng: chọn ký hiệu có điểm gần nhất với quan sát trong không gian tín hiệu đối với kênh nhiễu trắng. Toàn bộ chuỗi xử lý tạo nên nền tảng của các hệ thống truyền thông số hiện đại.</p>
    <p>Kỹ thuật truyền thông không chỉ hiện diện ở tầng ứng dụng quen thuộc mà còn định hình cách thức dữ liệu được mã hóa, truyền đi và phục hồi một cách tin cậy. Hiểu rõ chuỗi xử lý từ phát đến thu giúp ta thiết kế những liên kết bền vững, hiệu quả và an toàn hơn, qua đó tiếp tục củng cố vai trò hạ tầng vô hình của kỹ thuật truyền thông trong đời sống số hằng ngày.</p>
  </div>
</details>

<details class="th-ex">
  <summary>Bảng ký hiệu toán học (đầy đủ nguyên văn)</summary>
  <div class="th-ex-body">
    <p>Trong bài giảng này chúng ta dùng những kí hiệu toán học với các ý nghĩa xác định trong bảng dưới đây:</p>
    <table class="fc-table">
      <thead><tr><th>Ký hiệu</th><th>Ý nghĩa</th></tr></thead>
      <tbody>
        <tr><td>$\\mathbb{Z}_2$</td><td>Tập hợp số nhị phân</td></tr>
        <tr><td>$\\mathbb{R}$</td><td>Tập hợp số thực</td></tr>
        <tr><td>$\\mathbb{C}$</td><td>Tập hợp số phức</td></tr>
        <tr><td>$\\mathcal{H}_2$</td><td>Không gian Hamming</td></tr>
        <tr><td>$d_H(\\mathbf{u}, \\mathbf{v})$</td><td>Khoảng cách Hamming giữa hai véc-tơ nhị phân $\\mathbf{u}$ và $\\mathbf{v}$</td></tr>
        <tr><td>$\\infty$</td><td>Dương vô cùng (tương đương với $+\\infty$)</td></tr>
        <tr><td>$-\\infty$</td><td>Âm vô cùng</td></tr>
        <tr><td>$j$</td><td>Số ảo đơn vị với $j^2 = -1$</td></tr>
        <tr><td>$(\\cdot)^*$</td><td>Phép lấy liên hiệp phức</td></tr>
        <tr><td>$\\operatorname{Re}(x)$</td><td>Phép lấy phần thực của số phức $x$</td></tr>
        <tr><td>$\\mathbf{x}$</td><td>Véc-tơ $\\mathbf{x}$</td></tr>
        <tr><td>$\\mathcal{M}$</td><td>Chùm tín hiệu với các tín hiệu liên tục</td></tr>
        <tr><td>$\\mathbf{M}$</td><td>Chùm tín hiệu với các tín hiệu rời rạc</td></tr>
        <tr><td>$\\mathcal{B}$</td><td>Cơ sở trực chuẩn</td></tr>
        <tr><td>$\\mathcal{S}$</td><td>Không gian tín hiệu</td></tr>
        <tr><td>$\\mathcal{V}(\\cdot)$</td><td>Vùng Voronoi</td></tr>
        <tr><td>$\\Pr(X)$</td><td>Xác suất của sự kiện $X$</td></tr>
        <tr><td>$\\Pr(X \\mid Y)$</td><td>Xác suất sự kiện $X$ xảy ra với điều kiện sự kiện $Y$ đã xảy ra</td></tr>
        <tr><td>$E\\{X\\}$</td><td>Kỳ vọng của sự kiện $X$</td></tr>
        <tr><td>$\\mathcal{N}(\\mu, \\sigma^2)$</td><td>Phân phối Gaussian với kỳ vọng $\\mu$ và phương sai $\\sigma^2$</td></tr>
        <tr><td>$\\lim_{x \\to \\infty}$</td><td>Giới hạn khi $x$ tiến tới tiệm cận</td></tr>
        <tr><td>$\\mathcal{F}\\{\\cdot\\}$</td><td>Biến đổi Fourier</td></tr>
        <tr><td>$\\otimes$</td><td>Phép lấy tích chập</td></tr>
        <tr><td>$E_g$</td><td>Năng lượng của tín hiệu $g(t)$</td></tr>
        <tr><td>$P_g$</td><td>Công suất của tín hiệu $g(t)$</td></tr>
        <tr><td>$G_s(f)$</td><td>Hàm mật độ phổ công suất của tín hiệu $s(t)$</td></tr>
        <tr><td>$R_s(\\tau)$</td><td>Hàm tự tương quan của tín hiệu $s(t)$ với độ rộng cửa sổ $\\tau$</td></tr>
        <tr><td>$\\arg\\max$</td><td>Hàm đối số của giá trị cực đại</td></tr>
        <tr><td>$\\arg\\min$</td><td>Hàm đối số của giá trị cực tiểu</td></tr>
        <tr><td>$\\exp(x)$</td><td>Hàm số mũ với biến $x$</td></tr>
        <tr><td>$\\sin(x)$</td><td>Hàm sin với biến $x$</td></tr>
        <tr><td>$\\cos(x)$</td><td>Hàm cos với biến $x$</td></tr>
        <tr><td>$\\operatorname{erfc}(x)$</td><td>Hàm erfc với biến là $x$</td></tr>
        <tr><td>$\\operatorname{sinc}(x)$</td><td>Hàm $\\operatorname{sinc}(x) = \\sin(\\pi x)/(\\pi x)$</td></tr>
        <tr><td>$\\delta(t)$</td><td>Xung dirac với biến $t$</td></tr>
        <tr><td>$P_T(t)$</td><td>Xung chữ nhật với biến $t$ trong chu kỳ $T$</td></tr>
        <tr><td>$\\operatorname{rec}(t)$</td><td>Xung chữ nhật với biến $t$</td></tr>
        <tr><td>$\\triangle_T(t)$</td><td>Xung tam giác với biến $t$ trong chu kỳ $T$</td></tr>
      </tbody>
    </table>
  </div>
</details>
      `,
      svg: null
    },
    {
      heading: "1.1 Khái niệm truyền thông",
      bodyHtml: `
<p>“Communication” (giao tiếp) bắt nguồn từ tiếng Latin “communicare”, mang ý nghĩa là “chia sẻ” hoặc “làm cho phổ biến”. Vì vậy, giao tiếp được hiểu là quá trình truyền đạt và chia sẻ thông tin giữa các cá nhân hoặc nhóm người nhằm đạt được sự thấu hiểu lẫn nhau [Wee21]. Trong quá trình này, điều cốt lõi là đảm bảo mọi người đều nắm bắt và hiểu đúng nội dung (hoặc ý tưởng) được truyền tải.</p>
<p>Các hình thức giao tiếp truyền thống bao gồm lời nói, hình vẽ/khắc và chữ viết. Một dấu mốc quan trọng là sự xuất hiện và phát triển của công nghệ in, giúp lưu giữ thông tin dưới dạng văn bản. Vào khoảng những năm 40 của thế kỷ 11, người Trung Quốc đã có bước đột phá khi phát minh ra kỹ thuật in chữ rời. Sau đó, vào năm 1440, Johannes Gutenberg đã cách mạng hóa ngành in với việc chế tạo máy in sử dụng chữ kim loại. Đến năm 1844, Charles Fenerty giải quyết được bài toán về nguồn cung giấy bằng cách tạo ra giấy từ bột gỗ. Tiếp đó, năm 1958, Chester Carlson giới thiệu chiếc máy photocopy giấy thường đầu tiên phù hợp với môi trường văn phòng, mở ra một kỷ nguyên mới trong việc sao chép và lưu trữ tài liệu.</p>
<p>Hiện nay, cùng với sự phát triển mạnh mẽ của khoa học công nghệ, các hình thức giao tiếp đã trở nên đa dạng và phong phú hơn bao giờ hết, vượt xa các phương thức truyền thống. Bên cạnh giao tiếp trực tiếp mặt đối mặt, con người còn sử dụng nhiều kênh giao tiếp hiện đại như điện thoại, email, tin nhắn, mạng xã hội và các nền tảng họp trực tuyến (như Zoom, Microsoft Teams, Google Meet, . . .). Những hình thức này cho phép thông tin được truyền đi nhanh chóng, linh hoạt, vượt qua mọi giới hạn về không gian và thời gian. Ngoài ra, giao tiếp không lời (phi ngôn ngữ) như nét mặt, cử chỉ, ánh mắt, ngôn ngữ hình thể, . . . cũng đóng vai trò quan trọng trong việc truyền tải cảm xúc và thái độ trong các tương tác hàng ngày. Công nghệ trí tuệ nhân tạo, thực tế ảo (virtual reality-VR), thực tế tăng cường (augmented reality-AR) và chatbot cũng đang dần được tích hợp vào các hoạt động giao tiếp, tạo nên những trải nghiệm mới mẻ và hiệu quả trong cả môi trường cá nhân lẫn công việc. Sự thay đổi của truyền thông được mô tả đơn giản trong Hình 1.1.</p>
<div class="th-note">[Hình 1.1: Sự thay đổi của truyền thông]</div>
<p>Tóm lại, giao tiếp ngày nay không chỉ là việc truyền đạt thông tin mà còn là sự kết nối toàn diện về cảm xúc, hình ảnh, âm thanh và công nghệ, góp phần tạo nên một xã hội toàn cầu hóa, tương tác liên tục và không ngừng đổi mới.</p>
      `,
      svg: null
    },
    {
      heading: "1.2 Khái niệm viễn thông",
      bodyHtml: `
<p>Viễn thông (telecommunication) là một khái niệm kết hợp giữa hai yếu tố: khoảng cách và giao tiếp. Cụ thể, viễn thông được hiểu là quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua các phương tiện kỹ thuật như sóng vô tuyến, cáp quang, vệ tinh, hoặc mạng Internet. Từ gốc Latin và Hy Lạp, “tele” có nghĩa là “xa”, còn “communication” mang ý nghĩa “giao tiếp”. Do đó, viễn thông chính là hình thức giao tiếp từ xa, giúp con người kết nối, chia sẻ dữ liệu, âm thanh, hình ảnh mà không cần hiện diện tại cùng một địa điểm.</p>
      `,
      svg: null
    },
    {
      heading: "1.3 Số hóa và dữ liệu số",
      bodyHtml: `
<p>Trong truyền thông hiện đại, hầu hết các hệ thống đều ưu tiên sử dụng tín hiệu số thay vì tín hiệu tương tự. Nguyên nhân không chỉ nằm ở việc tín hiệu số dễ xử lý bằng máy tính, mà còn bởi khả năng chống chịu nhiễu tốt, dễ lưu trữ và chia sẻ [Nai02]. Để hiểu được vì sao lại như vậy, chúng ta cần nắm rõ mối quan hệ giữa dữ liệu, thông tin, tín hiệu và quá trình số hóa.</p>
<p>Dữ liệu (data) là tập hợp các giá trị rời rạc hoặc liên tục chứa thông tin trong đó. Các giá trị này mô tả: số lượng, chất lượng, sự kiện, số liệu thống kê... về một sự vật/sự việc. Khi dữ liệu được phân tích và đặt trong ngữ cảnh, nó trở thành thông tin (information) [Ibe17]. Tiếp tục được phân tích, tổng hợp và kết nối với kinh nghiệm thực tiễn, thông tin sẽ hình thành tri thức (knowledge) và cuối cùng tạo ra giá trị ứng dụng. Trong truyền thông, dữ liệu thường tồn tại dưới dạng tín hiệu - tức là sự thay đổi của đại lượng vật lý (điện áp, dòng điện, sóng điện từ, v.v.) theo thời gian. Quá trình tạo giá trị từ dữ liệu được mô tả trong tháp như Hình 1.2.</p>
<div class="th-note">[Hình 1.2: Tháp dữ liệu - thông tin - tri thức - giá trị — Các tầng từ dưới lên: Dữ liệu (Data) → Thu thập (Collecting), Tổ chức dữ liệu (Organizing) → Thông tin (Information) → Tóm tắt (Summarizing), Phân tích (Analyzing) → Tri thức (Knowledge) → Tổng hợp (Synthesizing), Ra quyết định (Decision-making) → Giá trị (Value)]</div>
<p>Tín hiệu thu được từ các hiện tượng vật lý thường ở dạng tương tự (analog), liên tục theo thời gian và biên độ. Đây là dạng “không thân thiện” với máy tính, vì máy tính chỉ xử lý được dạng số (digital). Do đó, cần có quá trình số hóa (digitization) để chuyển từ tín hiệu tương tự sang tín hiệu số. Quá trình này bao gồm ba bước chính: lấy mẫu, lượng tử hóa và mã hóa. Chi tiết được mô tả như Hình 1.3.</p>
<ul>
  <li><b>Lấy mẫu (sampling):</b> là đo giá trị của tín hiệu tại những thời điểm rời rạc. Tín hiệu có thể được biểu diễn trong miền thời gian (sự biến thiên của biên độ theo thời gian) hoặc trong miền tần số (sự phân bố biên độ theo các tần số thành phần). Theo định lý Fourier, bất kỳ tín hiệu nào cũng có thể được phân rã thành tổng của các tín hiệu điều hòa (hàm sin hoặc cos) với các tần số, biên độ và pha khác nhau. Nếu tín hiệu là tuần hoàn, nó được tổng hợp từ các thành phần tần số rời rạc; nếu tín hiệu không tuần hoàn, các thành phần tần số trải rộng liên tục. Biểu diễn miền tần số giúp ta hiểu rõ tác động của từng thành phần tần số lên chất lượng truyền thông, từ đó xác định băng thông và thiết kế hệ thống phù hợp. Nhờ biến đổi Fourier, ta biết được phổ của tín hiệu và tần số lớn nhất $f_{\\max}$. Theo định lý Nyquist-Shannon, để khôi phục được tín hiệu gốc mà không bị méo, tần số lấy mẫu $f_s$ phải ít nhất gấp đôi tần số lớn nhất này: $f_s \\geq 2f_{\\max}$. Nếu lấy mẫu thấp hơn mức này, sẽ xảy ra hiện tượng aliasing khiến tín hiệu khôi phục bị sai lệch.</li>
  <li><b>Lượng tử hóa (quantization):</b> Sau khi lấy mẫu, mỗi giá trị đo được vẫn là một số thực liên tục, cần được lượng tử hóa để chuyển thành giá trị rời rạc gần nhất trong một tập hữu hạn các mức. Số mức lượng tử càng nhiều (tức số bit mã hóa mỗi mẫu càng lớn) thì sai số lượng tử càng nhỏ, và tín hiệu khôi phục càng gần với tín hiệu gốc. Ngược lại, ít mức lượng tử giúp giảm dung lượng lưu trữ và tốc độ truyền, nhưng làm giảm chất lượng tín hiệu.</li>
  <li><b>Mã hóa (encoding):</b> Cuối cùng, các giá trị lượng tử được mã hóa thành chuỗi bit <code>0</code> và <code>1</code> để truyền hoặc lưu trữ. Ưu điểm của tín hiệu số là khi truyền qua kênh có nhiễu, chỉ cần mức điện áp hoặc sóng mang đủ để phân biệt giữa “0” và “1” thì thông tin vẫn được bảo toàn. Ngoài ra, tín hiệu số có thể được tái tạo nguyên vẹn bằng các bộ lặp (repeaters) mà không làm tích lũy nhiễu như tín hiệu tương tự.</li>
</ul>
<div class="th-note">[Hình 1.3: Quá trình chuyển từ tín hiệu tương tự sang tín hiệu số — TÍN HIỆU TƯƠNG TỰ → LẤY MẪU → LƯỢNG TỬ HÓA (các mức 000–111) → MÃ HÓA (chuỗi bit 0/1)]</div>
<div class="th-note">[Hình 1.4: Quá trình lượng tử hóa — Minh họa chu kì lấy mẫu, sai số lượng tử, bước lượng tử và biên độ (A) với các mức mã hóa từ 000 đến 111]</div>
<p>Nhờ các đặc điểm trên, dữ liệu số dễ dàng được sao chép, lưu trữ và xử lý trên nhiều nền tảng mà không phụ thuộc vào thiết bị hay môi trường truyền dẫn cụ thể. Đây chính là lý do truyền thông hiện đại gần như luôn dựa trên nền tảng số, từ thoại, âm thanh, hình ảnh cho tới video và dữ liệu Internet.</p>
      `,
      svg: null
    },
    {
      heading: "1.4 Hệ thống truyền thông",
      bodyHtml: `
<p>Hệ thống truyền thông là một tập hợp các thiết bị và môi trường truyền dẫn được thiết kế để thực hiện việc truyền tải thông tin từ đầu phát đến đầu thu [PS07]. Mục đích chính của hệ thống truyền thông là cung cấp dịch vụ cho khách hàng, đáp ứng nhu cầu giao tiếp và trao đổi thông tin của họ. Ví dụ điển hình về hệ thống truyền thông bao gồm mạng máy tính và mạng viễn thông. Những hệ thống này đóng vai trò quan trọng trong việc kết nối mọi người và thiết bị trên toàn cầu, tạo điều kiện cho việc trao đổi thông tin, dữ liệu và các loại hình nội dung khác một cách nhanh chóng và hiệu quả. Thành phần cơ bản của một hệ thống truyền thông gồm 03 thành phần chính là bên phát (transmitter), môi trường truyền dẫn, và bên thu (receiver) như trong Hình 1.5. Về mặt cấu trúc, hệ thống truyền thông được mô tả chi tiết như trong Hình 1.6.</p>
<div class="th-note">[Hình 1.5: Kiến trúc cơ bản của hệ thống truyền thông]</div>
<div class="th-note">[Hình 1.6: Các khối cơ bản của một hệ thống truyền thông]</div>
<p>Trong đó, mã hóa nguồn nhằm giảm thiểu số bit cần thiết để biểu diễn tín hiệu đã số hóa, tức là loại bỏ phần dư thừa (redundancy) [Wha+24]. Điều này giúp tối ưu hóa việc sử dụng băng thông, giảm chi phí truyền thông, và tăng tốc độ truyền tải. Ví dụ: Trong mã hóa âm thanh, các thuật toán mã hóa nguồn như MP3 loại bỏ các tần số mà tai người không thể nghe thấy, giảm kích thước tệp tin mà không ảnh hưởng đáng kể đến chất lượng âm thanh. Mã hóa kênh thêm vào các bit dư thừa vào tín hiệu đã được mã hóa nguồn. Mục đích của việc này là giúp phát hiện và sửa lỗi có thể xảy ra trong quá trình truyền tín hiệu qua kênh truyền (do nhiễu, suy hao,...). Các bit dư thừa này tạo thành các mã sửa lỗi, giúp đảm bảo tính toàn vẹn của dữ liệu khi đến đích. Ví dụ: Các mã sửa lỗi được sử dụng để đảm bảo rằng dữ liệu hình ảnh và âm thanh được truyền đi không bị sai lệch do nhiễu từ không gian.</p>
<p>Thông tin được đi qua kênh truyền dẫn là môi trường vật lý truyền tín hiệu từ đầu phát đến đầu thu (ví dụ: cáp, sóng vô tuyến trong Hình 1.7).</p>
<div class="th-note">[Hình 1.7: Môi trường truyền dẫn có dây (ví dụ cáp đồng trục) và môi trường truyền dẫn không dây — Có dây: router, switch, dây dẫn (cáp,..); Không dây: máy phát, sóng vô tuyến, máy thu]</div>
<p>Một khái niệm quan trọng là kênh truyền như minh họa trong Hình 1.8. Kênh truyền mô tả sự biến đổi của kênh bao gồm [BHS17]: fading diện rộng (large-scale fading) ví dụ như suy hao của kênh theo khoảng cách (pathloss) và hiệu ứng che khuất bởi các vật thể lớn (shadow fading); fading diện hẹp (small-scale fading) là quá trình ngẫu nhiên, mô tả việc kết hợp đa đường truyền dẫn từ phía phát tới phía thu.</p>
<p>Ngược lại, giải mã kênh là quá trình phát hiện và sửa lỗi trong tín hiệu đã được mã hóa kênh. Các bit dư thừa được thêm vào trong quá trình mã hóa kênh sẽ được sử dụng để kiểm tra tính toàn vẹn của dữ liệu và xác định vị trí các bit bị lỗi. Sau đó, các thuật toán giải mã kênh sẽ sửa các bit lỗi này, khôi phục lại dữ liệu gốc trước khi được giải mã nguồn. Sau khi tín hiệu đã được truyền đến đích và trải qua giải mã kênh, giải mã nguồn sẽ khôi phục lại dữ liệu gốc từ dạng nén (đã loại bỏ phần dư thừa) về dạng đầy đủ ban đầu.</p>
<div class="th-note">[Hình 1.8: Fading diện rộng và fading diện hẹp — Đồ thị mô phỏng tín hiệu Fading (Chất lượng kênh theo Thời gian)]</div>
      `,
      svg: null
    },
    {
      heading: "1.5 Băng thông và dung lượng kênh",
      bodyHtml: `
<p>Băng thông là khoảng tần số mà một kênh truyền vật lý có thể sử dụng để truyền tín hiệu một cách hiệu quả, được đo bằng Hertz (Hz) - Minh họa như Hình 1.9. Về mặt toán học, băng thông $B$ [Hz] được tính như sau</p>
$$B = f_{\\max} - f_{\\min}, \\tag{1.1}$$
<p>trong đó $f_{\\max}$ [Hz] và $f_{\\min}$ [Hz] là các giá trị tần số cực đại và cực tiểu trong dải tần sử dụng truyền tín hiệu. Để tính dung lượng kênh, chúng ta xem xét kênh nhiễu trắng (AWGN: Additive white Gaussian noise) - Hình 1.10 mô tả như sau</p>
$$y = \\sqrt{P}\\, s + n, \\tag{1.2}$$
<p>với $s$ là tín hiệu gửi đi từ bên phát được cấp phát công suất $P$; $n$ là Nhiễu trắng tuân theo phân phối chuẩn có công suất $N_0$. Tỉ số tín hiệu (signal) trên nhiễu (noise) kí hiệu là SNR (signal to noise ratio) và được định nghĩa như sau</p>
$$\\text{SNR} = \\frac{P}{N_0}. \\tag{1.3}$$
<p>Sau đó, dung lượng kênh (Shannon capacity) được xây dựng như sau</p>
$$R = B \\log_2 (1 + \\text{SNR}) = B \\log_2 \\left(1 + \\frac{P}{N_0}\\right) \\quad [\\text{bps}]. \\tag{1.4}$$
<p>Dung lượng kênh Shannon là giới hạn lý thuyết về tốc độ truyền dữ liệu tối đa mà một kênh truyền thông có thể đạt được mà vẫn đảm bảo truyền không lỗi, ngay cả trong môi trường có nhiễu [TV05].</p>
<div class="th-note">[Hình 1.9: Băng thông]</div>
<div class="th-note">[Hình 1.10: Kênh nhiễu trắng]</div>
      `,
      svg: null
    },
    {
      heading: "1.6 Các thế hệ mạng truyền thông",
      bodyHtml: `
<p>Sự phát triển của các thế hệ mạng di động từ 1G đến 5G đã mở ra những bước tiến vượt bậc trong lĩnh vực truyền thông không dây, từ việc chỉ hỗ trợ thoại analog đến khả năng truyền dữ liệu tốc độ cao, hỗ trợ IoT và ứng dụng thông minh. Hình 1.11 tóm tắt các đặc điểm nổi bật của từng thế hệ mạng.</p>
<div class="th-note">[Hình 1.11: Các thế hệ mạng truyền thông]</div>
<h4>Thế hệ mạng 1G (1980-1990)</h4>
<p>G là viết tắt của “Generation” (thế hệ). 1G là thế hệ đầu tiên của công nghệ điện thoại không dây, đánh dấu một bước ngoặt quan trọng trong lịch sử viễn thông. Với tốc độ tối đa lên tới 2.4kbps, 1G chủ yếu cung cấp dịch vụ gọi thoại trong phạm vi một quốc gia. Điểm đặc trưng của mạng 1G là sử dụng tín hiệu tương tự (analog), khác biệt với các thế hệ mạng sau này sử dụng tín hiệu số. Mặc dù mang tính đột phá, mạng 1G vẫn tồn tại nhiều hạn chế đáng kể. Chất lượng cuộc gọi thấp, vòng đời pin ngắn, kích thước điện thoại lớn là những vấn đề gây bất tiện cho người dùng. Ngoài ra, mạng 1G không có khả năng bảo mật, khiến các cuộc gọi dễ dàng bị nghe lén. Hạn chế về thông lượng cũng là một điểm yếu của mạng 1G, khiến việc truyền dữ liệu trở nên chậm chạp và không hiệu quả. Cuối cùng, độ tin cậy trong việc chuyển giao (thay đổi trạm kết nối cơ sở khi người dùng di chuyển giữa các vùng phủ sóng khác nhau) kém, dẫn đến tình trạng gián đoạn cuộc gọi thường xuyên.</p>
<h4>Thế hệ mạng 2G (1990 – 2000)</h4>
<p>2G đã đánh dấu một bước tiến quan trọng trong công nghệ di động, là thế hệ mạng dựa trên hệ thống toàn cầu cho thông tin di động (GSM - Global System for Mobile Communications). Ra mắt lần đầu tiên tại Phần Lan vào năm 1991, 2G đã nhanh chóng lan rộng và trở thành tiêu chuẩn toàn cầu cho mạng di động. Không giống như 1G sử dụng tín hiệu tương tự, 2G sử dụng tín hiệu kỹ thuật số, mang lại tốc độ dữ liệu lên tới 64kbps. Điều này đã mở ra nhiều khả năng mới cho các dịch vụ di động. Các tính năng của mạng 2G:</p>
<ul>
  <li>Cung cấp dịch vụ như tin nhắn văn bản, hình ảnh và tin nhắn đa phương tiện.</li>
  <li>Ổn định, tin cậy, chi phí hợp lý trong toàn bộ quá trình truyền dữ liệu.</li>
  <li>GSM được sử dụng ở 219 quốc gia và vùng lãnh thổ phục vụ hơn 5 tỷ người.</li>
</ul>
<p><b>2.5G</b> là công nghệ chuyển tiếp giữa 2G và 3G của điện thoại di động, kết hợp giữa 2G và GPRS (General Packet Radio Service). Mạng 2.5G mang lại tốc độ dữ liệu nhanh hơn so với 2G, từ 64 đến 144kbps, cho phép người dùng thực hiện các hoạt động như gọi thoại, gửi nhận email và duyệt web. Ngoài ra, điện thoại 2.5G cũng được trang bị camera, mở ra khả năng chụp ảnh và quay video trên điện thoại di động. Tuy nhiên, tốc độ mạng vẫn còn hạn chế, khi người dùng mất khoảng 6-9 phút để tải một bài hát mp3 dài 3 phút.</p>
<h4>Thế hệ mạng 3G (2000 – 2010)</h4>
<p>Thế hệ mạng 3G ra đời vào những năm 2000, đánh dấu một bước nhảy vọt về tốc độ truyền dữ liệu so với các thế hệ trước. Với tốc độ từ 144kbps lên tới 2Mbps, 3G đã đáp ứng được những yêu cầu ngày càng cao của điện thoại thông minh, bao gồm nhu cầu tăng băng thông và tăng tốc độ truyền dữ liệu để hỗ trợ các ứng dụng dựa trên nền web và đa phương tiện. Sự ra đời của 3G đã mở ra cánh cửa cho một kỷ nguyên mới của điện thoại di động, nơi người dùng có thể truy cập internet, xem video, nghe nhạc và sử dụng nhiều ứng dụng khác một cách nhanh chóng và thuận tiện hơn.</p>
<h4>Thế hệ mạng 4G (2010 – 2020)</h4>
<p>Thế hệ mạng 4G ra đời vào cuối thập niên 2000, đánh dấu một bước tiến vượt bậc so với 3G về tốc độ và khả năng cung cấp dịch vụ. Với khả năng cung cấp tốc độ lên tới 100Mbps - 1Gbps, 4G đã mở ra một kỷ nguyên mới cho các ứng dụng di động đòi hỏi băng thông lớn như xem video trực tuyến chất lượng cao, chơi game trực tuyến và các dịch vụ đám mây. 4G mang đến khả năng cung cấp bất kỳ loại dịch vụ nào vào bất kỳ lúc nào theo yêu cầu của người dùng ở bất cứ nơi đâu, đáp ứng nhu cầu ngày càng cao về tính linh hoạt và tiện lợi trong việc sử dụng các dịch vụ di động. Ngoài ra, 4G còn được cải thiện đáng kể về khả năng bảo mật, tốc độ, công suất và chi phí trên mỗi bit so với các thế hệ trước. Điều này giúp nâng cao trải nghiệm người dùng và thúc đẩy sự phát triển của các ứng dụng và dịch vụ di động.</p>
<h4>Thế hệ mạng 5G (2020 – 2030)</h4>
<p>5G là thế hệ mạng di động mới nhất, được tạo ra để đáp ứng nhu cầu ngày càng cao về tốc độ, độ trễ và khả năng kết nối trong thế giới số hiện đại. Với tốc độ truyền dữ liệu lên tới 10 Gbps, thời gian truyền lan 1 ms (so với 50 ms của 4G) và có khả năng di chuyển cao lên tới 500km/h, công nghệ 5G mang lại trải nghiệm kết nối vượt trội cho người dùng. 5G không chỉ đáp ứng nhu cầu của người dùng cá nhân mà hỗ trợ mạnh mẽ cho sự phát triển của IoT. Do dung lượng kết nối lớn, 5G cho phép kết nối hàng tỷ thiết bị IoT, từ các cảm biến nhỏ đến các thiết bị công nghiệp lớn, tạo điều kiện cho việc xây dựng các ứng dụng và dịch vụ thông minh trong nhiều lĩnh vực. “Network slicing” là một trong những tính năng quan trọng của 5G, cho phép tạo ra nhiều mạng ảo trên cùng một hạ tầng vật lý duy nhất. Việc này giúp tối ưu hóa việc cung cấp dịch vụ cho các nhóm người dùng khác nhau, đảm bảo mỗi nhóm nhận được chất lượng dịch vụ tốt nhất theo nhu cầu của mình. 5G cũng được thiết kế để nâng cao hiệu quả sử dụng năng lượng, giảm thiểu tiêu thụ năng lượng của các thiết bị và mạng lưới. Điều này không chỉ giúp tiết kiệm chi phí mà còn góp phần bảo vệ môi trường. Với những ưu điểm vượt trội, 5G được kỳ vọng sẽ là nền tảng cho sự phát triển của các công nghệ mới như thực tế ảo (AR), thực tế tăng cường (VR), thành phố thông minh, tự động hóa, y tế từ xa và nhiều ứng dụng khác.</p>
<div class="th-note"><b>Lưu ý kỹ thuật:</b> Nguyên văn giáo trình ghi nhầm viết tắt “thực tế ảo (AR), thực tế tăng cường (VR)”; đúng ra là thực tế ảo (VR — Virtual Reality) và thực tế tăng cường (AR — Augmented Reality), như đã trình bày ở mục 1.1.</div>
      `,
      svg: null
    },
    {
      heading: "1.7 Một số mạng truyền dữ liệu không dây khác",
      bodyHtml: `
<h4>Mạng cục bộ không dây – WLAN (WiFi)</h4>
<p>Năm 1990, nhóm làm việc IEEE 802.11 ra đời với nhiệm vụ xây dựng các tiêu chuẩn kỹ thuật cho mạng WLAN và mở ra cơ hội phát triển cho công nghệ WiFi tương lai. Từ các bước đầu tiên với chuẩn IEEE 802.11, nơi mà tốc độ là 1-2Mbps vào năm 1997, công nghệ WiFi đã trải qua quá trình cải tiến liên tục. Năm 1999, hai chuẩn IEEE 802.11a (54 Mbps) và IEEE 802.11b (11 Mbps) được công bố, đánh dấu bước tiến vượt bậc về tốc độ. Tiếp nối thành công đó, năm 2003, chuẩn IEEE 802.11g ra mắt, hỗ trợ tốc độ từ 1 đến 54 Mbps trên băng tần 2.4 GHz. Năm 2009, IEEE 802.11n đã nâng tốc độ lên 150Mbps tại cả hai băng tần 2.4 và 5 GHz. Những năm tiếp theo, các chuẩn WiFi tiếp tục được cải tiến với tốc độ ngày càng cao hơn: IEEE 802.11ac (2014) hỗ trợ tốc độ từ 433 tới 6933 Mbps, IEEE 802.11ax (2020) hỗ trợ tốc độ từ 574 tới 9608 Mbps và chuẩn mới nhất IEEE 802.11be (2024) dự kiến hỗ trợ tốc độ cực nhanh từ 1376 tới 46120 Mbps. WiFi, thương hiệu của Wi-Fi Alliance, đã trở thành một phần không thể thiếu trong cuộc sống hiện đại, mang đến sự tiện lợi và linh hoạt cho người dùng trong việc kết nối internet không dây. Hình 1.12 mô tả quá trình thay đổi của Mạng cục bộ không dây.</p>
<div class="th-note">[Hình 1.12: Mạng không dây — Dòng thời gian WLAN (WiFi): 1990 thành lập nhóm làm việc → 1997: IEEE 802.11 (1-2Mbps) → 1999: IEEE 802.11a (54Mbps), IEEE 802.11b (1-11Mbps) → 2003: IEEE 802.11g (1-54Mbps, 2.4 GHz) → 2009: IEEE 802.11n (150Mbps, 2.4 và 5 GHz) → 2014: IEEE 802.11ac (433-6933 Mbps) → 2020: IEEE 802.11ax (574-9608 Mbps) → 2024: IEEE 802.11be (1376-46120 Mbps)]</div>

<h4>Bluetooth</h4>
<p>Phục vụ việc truyền dữ liệu trong khoảng cách ngắn. Bluetooth được thiết kế để truyền dữ liệu giữa các thiết bị trong phạm vi hẹp, thường từ 1 đến 10 mét. Công nghệ này hoạt động ở băng tần 2.4 GHz, sử dụng kỹ thuật nhảy tần trải phổ (FHSS – Frequency Hopping Spread Spectrum) với 79 kênh (mỗi kênh rộng 1 MHz) để giảm nhiễu và tăng độ tin cậy khi truyền dữ liệu. Tùy theo phiên bản, Bluetooth có thể đạt tốc độ truyền khác nhau: Bluetooth 2.0 + EDR cho tốc độ tối đa khoảng 3 Mbps, Bluetooth 4.0 hỗ trợ BLE (Bluetooth Low Energy) với tốc độ khoảng 1 Mbps, trong khi Bluetooth 5.0 nâng tốc độ lên đến 2 Mbps và mở rộng phạm vi lên đến 50 mét (nội thất) hoặc 200 mét (ngoài trời). Các đặc điểm nổi bật của Bluetooth bao gồm: khả năng kết nối tự động, tiêu thụ năng lượng thấp và chi phí triển khai hợp lý, phù hợp với các thiết bị như tai nghe, điện thoại, máy tính, loa di động, đồng hồ thông minh và các thiết bị IoT. Với các phiên bản ngày càng hiện đại, Bluetooth đang đóng vai trò quan trọng trong hệ sinh thái thiết bị thông minh và truyền thông cá nhân. Hình 1.13 mô tả đặc điểm của Bluetooth.</p>
<div class="th-note">[Hình 1.13: Bluetooth — Kết nối tự động, Tiêu thụ năng lượng thấp, Chi phí hợp lý; Phạm vi hẹp, thường 1-10 mét; Băng tần: 2.4 GHz; Kỹ thuật: FHSS (79 kênh x 1 MHz). Các phiên bản: Bluetooth 2.0 + EDR (3 Mbps), Bluetooth 4.0 + BLE (1 Mbps), Bluetooth 5.0 (2 Mbps, 50 mét nội thất, 200 mét ngoài trời).]</div>

<h4>Truyền thông vệ tinh</h4>
<p>Thông tin vệ tinh là một công nghệ truyền thông sử dụng các vệ tinh nhân tạo đặt trong quỹ đạo quanh Trái Đất để truyền tín hiệu giữa các điểm trên mặt đất. Tùy theo độ cao và mục đích sử dụng, các vệ tinh được phân chia thành ba loại chính: GEO (geostationary earth orbit), MEO (medium earth orbit) và LEO (low earth orbit). Đặc điểm của truyền thông vệ tinh được tóm tắt trong Hình 1.14.</p>
<p>Vệ tinh GEO quay đồng bộ với Trái Đất ở độ cao khoảng 35.786 km, giữ vị trí cố định so với mặt đất nên rất thuận lợi cho các dịch vụ truyền hình, viễn thông và khí tượng. Ưu điểm của GEO là chỉ cần 3 vệ tinh là có thể phủ sóng toàn bộ Trái Đất, hệ thống đơn giản và ổn định. Tuy nhiên, nhược điểm là độ trễ cao (~250 ms) khi truyền tín hiệu do khoảng cách xa, và tín hiệu có thể bị suy giảm ở vĩ độ cao.</p>
<p>Vệ tinh MEO hoạt động ở độ cao từ 2.000 đến 20.000 km, thường được sử dụng trong các hệ thống định vị như GPS, GLONASS, Galileo. Ưu điểm của MEO là độ trễ thấp hơn GEO, độ bao phủ rộng hơn LEO, và số lượng vệ tinh cần thiết ít hơn so với LEO. Tuy nhiên, nhược điểm là vẫn còn độ trễ đáng kể và chi phí phóng vệ tinh vẫn cao.</p>
<p>Vệ tinh LEO bay ở độ cao từ 200 đến 2.000 km, có độ trễ rất thấp (dưới 50 ms) và tốc độ truyền dữ liệu cao, rất phù hợp cho các ứng dụng thời gian thực như internet vệ tinh, quan sát Trái Đất và IoT. Ưu điểm lớn nhất của LEO là tốc độ cao và độ trễ thấp, nhưng nhược điểm là mỗi vệ tinh chỉ phủ sóng trong thời gian ngắn, yêu cầu một mạng lưới dày đặc với hàng trăm đến hàng nghìn vệ tinh, kéo theo chi phí vận hành và đồng bộ phức tạp. Ngày nay các hệ thống truyền thông hiện đại thường kết hợp cả ba loại để tối ưu hóa hiệu suất, độ phủ sóng và chi phí vận hành.</p>
<div class="th-note">[Hình 1.14: Truyền thông vệ tinh — GEO (Geostationary Earth Orbit): 35.786 km, độ trễ cao (250 ms), hệ thống đơn giản (tối thiểu 3 vệ tinh phủ sóng toàn cầu), tín hiệu có thể suy giảm ở vĩ độ cao; MEO (Medium Earth Orbit): 2.000 đến 20.000 km, độ trễ và bao phủ trung bình, định vị; LEO (Low Earth Orbit): 200 đến 2.000 km, độ trễ rất thấp (&lt;50 ms), ứng dụng thời gian thực, cần số lượng vệ tinh lớn, chi phí vận hành và đồng bộ phức tạp.]</div>
      `,
      svg: null
    },
    {
      heading: "1.8 Định hướng đào tạo tại SoICT",
      bodyHtml: `
<p>Sinh viên Trường Công nghệ Thông tin và Truyền thông (SoICT) được trang bị nền tảng kiến thức đại cương từ các môn học đại cương như Đại số, Giải tích, Xác suất thống kê và Vật lý. Trên cơ sở đó, sinh viên tiếp tục được đào tạo các học phần cơ sở ngành như Toán rời rạc và Mạng máy tính giúp hình thành tư duy logic và công nghệ vững chắc. Bên cạnh kiến thức đại cương và cơ sở ngành, chương trình đào tạo còn cung cấp cho sinh viên các học phần chuyên ngành chuyên sâu như Xử lý tín hiệu, Nhập môn kỹ thuật truyền thông, Lập trình mạng, Mạng truyền thông thế hệ mới và Bảo mật. Nhờ sự chuẩn bị toàn diện này, sinh viên SoICT có lợi thế lớn trong việc tham gia vào xu hướng “mềm hóa” hệ thống truyền thông không dây một hướng đi hiện đại và giàu tiềm năng trong lĩnh vực công nghệ.</p>
      `,
      svg: null
    },
    {
      heading: "1.9 Tổng kết chương",
      bodyHtml: `
<ul>
  <li>Hệ thống truyền thông không dây cập nhật công nghệ khoảng 10 năm 1 lần (một thế hệ mới ra đời)</li>
  <li>Hiện tại đang triển khai 5G và nghiên cứu đang hướng tới 6G với mục tiêu ra mắt vào năm 2030.</li>
  <li>Xu hướng của thế giới là mềm hóa hệ thống truyền thông. Sinh viên công nghệ thông tin &amp; truyền thông có lợi thế trong việc học tập, nghiên cứu và việc làm.</li>
</ul>
      `,
      svg: null
    },
    {
      heading: "1.10.1 Bài tập tự luận",
      bodyHtml: `
<div class="th-def">
  <b>Bài tập 1.1.</b> Cho hệ thống có băng thông $B = 10$ [MHz], tỉ số tín hiệu trên nhiễu $\\text{SNR} = 15$ [dB]. Tính dung lượng kênh.
</div>
<div class="th-def">
  <b>Bài tập 1.2.</b> Một kênh truyền sử dụng băng thông $B = 5$ [MHz] với công suất tín hiệu truyền là $P = 10$ [mW], nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}$ [W/Hz]. Tính dung lượng kênh theo công thức Shannon.
</div>
<div class="th-def">
  <b>Bài tập 1.3.</b> So sánh tốc độ truyền dữ liệu lý thuyết tối đa của hai hệ thống truyền thông A và B. Cho biết hệ thống nào có dung lượng lớn hơn?
  <ul>
    <li>Hệ thống A: băng thông $20$ [MHz], $\\text{SNR} = 10$ [dB]</li>
    <li>Hệ thống B: băng thông $10$ [MHz], $\\text{SNR} = 20$ [dB]</li>
  </ul>
</div>
<div class="th-def">
  <b>Bài tập 1.4.</b> Một sinh viên nghiên cứu mạng 5G với tốc độ truyền dữ liệu kỳ vọng là $1$ [Gbps]. Giả sử $\\text{SNR} = 30$ [dB], hãy tính băng thông tối thiểu cần thiết để đạt tốc độ này.
</div>
<div class="th-def">
  <b>Bài tập 1.5.</b> Cho sơ đồ hệ thống truyền thông cơ bản gồm các khối: nguồn, mã hóa nguồn, mã hóa kênh, điều chế, kênh truyền, giải điều chế, giải mã kênh, giải mã nguồn. Hãy thực hiện các yêu cầu sau:
  <ol>
    <li>Mô tả chức năng của từng khối.</li>
    <li>Nêu ví dụ thực tế tương ứng với mỗi khối (ví dụ: MP3 cho mã hóa nguồn, Hamming code cho mã hóa kênh...).</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 1.6.</b> Một công ty viễn thông triển khai mạng truyền dữ liệu ở khu vực miền núi với kênh truyền có SNR thấp ($\\approx 5$ dB). Hãy trả lời:
  <ol>
    <li>Vì sao dung lượng kênh tại đây bị hạn chế?</li>
    <li>Những giải pháp nào (kỹ thuật hoặc kiến trúc) có thể cải thiện hiệu suất?</li>
  </ol>
</div>
<div class="th-def">
  <b>Bài tập 1.7.</b> Cho hệ thống truyền thông có dung lượng kênh Shannon được tính như sau
  $$R = B \\log_2 \\left(1 + \\frac{S}{BN_0}\\right). \\tag{1.5}$$
  Biết băng thông $B \\in [B_{\\min}, B_{\\max}]$, xác định giá trị của băng thông $B$ để dung lượng kênh đạt cực đại.
</div>
<div class="th-def">
  <b>Bài tập 1.8.</b> Cho hệ thống truyền thông có dung lượng kênh Shannon được tính như sau
  $$R = B \\log_2 \\left(1 + \\frac{S}{BN_0}\\right). \\tag{1.6}$$
  Giả sử năng lượng của tín hiệu là hữu hạn, tìm giới hạn của dung lượng kênh theo băng thông. Gợi ý: Sử dụng công thức xấp xỉ $\\log_2(1 + x) \\approx x \\log_2 e$ nếu $x$ đủ lớn.
</div>
<div class="th-note">
  <b>Lưu ý kỹ thuật (Bài tập 1.8):</b> Nguyên văn gợi ý giáo trình ghi “nếu $x$ đủ lớn”; về mặt giải tích, xấp xỉ $\\log_2(1+x) \\approx x \\log_2 e$ áp dụng khi $x$ đủ <i>nhỏ</i> (khi $B \\to \\infty$ thì $x = S/(BN_0) \\to 0$).
</div>
      `,
      svg: null
    }
  ],
  examTraps: []
});
