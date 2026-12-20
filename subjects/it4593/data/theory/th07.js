window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 7,
  title: "Hiệu năng bộ thu",
  slide: "Lec05",
  summary: "Phân tích độ tin cậy và hiệu quả phổ của hệ thống truyền thông số qua kênh AWGN: phân biệt xác suất lỗi ký hiệu (SER) và xác suất lỗi bit (BER), hiệu suất sử dụng phổ η = Rb/B, tính xác suất lỗi qua vùng Voronoi, định nghĩa và bảng tra cứu nhanh hàm erfc(x) và Q(x), biên hợp (Union Bound), chứng minh đầy đủ BER của tín hiệu đối cực nhị phân (2-PAM/2-PSK) và so sánh với 2-FSK trực giao.",
  sections: [
    {
      heading: "7.1 Xác suất lỗi (SER và BER)",
      bodyHtml: `<p>Trong hệ thống truyền thông số qua kênh nhiễu trắng Gauss cộng (AWGN), chuỗi bit nhị phân $\\mathbf{u}_T$ ở phía phát được mã hóa thành dạng sóng liên tục $s(t)$ và đi qua kênh nhiễu $n(t)$ để tạo thành tín hiệu thu:</p>
$$\\mathbf{u}_T \\longrightarrow s(t) \\longrightarrow r(t) = s(t) + n(t).$$
<p>Để tách biệt hiệu quả không gian tín hiệu và không gian nhiễu, phía thu xây dựng một <b>hệ cơ sở trực chuẩn</b> $\\mathcal{B}$ sinh ra chùm tín hiệu rời rạc $\\mathcal{M} = \\{s_1, s_2, \\dots, s_m\\}$ với $m = 2^k$ ký hiệu ($k$ bit/ký hiệu). Việc dùng cơ sở trực chuẩn mang lại 4 lợi ích cốt lõi:</p>
<ul>
  <li>Giảm nhiễu hiệu quả nhờ tách biệt không gian tín hiệu và phần nhiễu trực giao với không gian tín hiệu.</li>
  <li>Cho phép biểu diễn gọn, nén dữ liệu và giải mã hiệu quả các điểm trong chùm $\\mathcal{M}$.</li>
  <li>Các véc-tơ cơ sở độc lập tuyến tính giúp tạo thành <b>thống kê đủ</b> (sufficient statistic) để khôi phục tín hiệu tối ưu.</li>
  <li>Tối ưu hóa trực tiếp công suất phát và tỉ lệ lỗi bit ngay trên không gian tín hiệu rời rạc.</li>
</ul>
<p>Sau khi chiếu $r(t)$ lên cơ sở $\\mathcal{B}$ để nhận véc-tơ số $\\mathbf{r} = \\boldsymbol{\\rho}$, bộ thu áp dụng <b>tiêu chuẩn khoảng cách Euclidean tối thiểu</b> (tương đương tiêu chuẩn <b>vùng Voronoi</b> khi các ký hiệu đồng xác suất):</p>
$$s_R = \\arg\\min_{s_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho}, s_i)$$
<p>Tương đương với quy tắc vùng Voronoi: nếu $\\boldsymbol{\\rho} \\in V(s)$ thì chọn $s_R = s$.</p>

<div class="th-def">
  <h4>Định nghĩa 7.1 — SER và BER</h4>
  <p>Xét thứ tự ký hiệu $[n]$ và thứ tự bit $[i]$ trong dòng dữ liệu số:</p>
  <ul>
    <li><b>Xác suất lỗi ký hiệu (SER — Symbol Error Rate)</b>:
    $$P_{rs}(e) = P_e = \\Pr\\bigl(s_R[n] \\neq s_T[n]\\bigr).$$</li>
    <li><b>Xác suất lỗi bit (BER — Bit Error Rate)</b>:
    $$P_{rb}(e) = P_b = \\Pr\\bigl(u_R[i] \\neq u_T[i]\\bigr).$$</li>
  </ul>
</div>

<div class="th-thm">
  <h4>Định lý 7.1 — Bất đẳng thức liên hệ giữa BER và SER</h4>
  <p>Với mọi phương pháp gán nhãn nhị phân $k = \\log_2 m$ bit cho mỗi ký hiệu, ta luôn có:</p>
  $$P_b \\le P_e \\le k\\, P_b \\quad \\Longleftrightarrow \\quad \\frac{P_e}{k} \\le P_b \\le P_e.$$
  <p><b>Chứng minh ý tưởng:</b> Khi xảy ra một lỗi ký hiệu ($s_R \\neq s_T$), số bit bị sai chính là khoảng cách Hamming $d_H(\\mathbf{v}_R, \\mathbf{v}_T)$ giữa hai nhãn nhị phân tương ứng, thỏa mãn $1 \\le d_H \\le k$. Do đó trung bình mỗi lỗi ký hiệu gây ra ít nhất $1/k$ và nhiều nhất $1$ lỗi trên mỗi bit, tức $\\frac{1}{k}P_e \\le P_b \\le P_e$.</p>
  <p><b>Trường hợp đặc biệt $m = 2$ ($k = 1$):</b> Bất đẳng thức trở thành dấu bằng tuyệt đối: $P_b = P_e$ (mỗi ký hiệu chỉ mang đúng 1 bit nên sai ký hiệu tất yếu sai bit).</p>
</div>

<div class="th-note">
  <b>Nhận xét từ đường cong BER theo SNR của $M$-PSK:</b> Khi SNR tăng, BER giảm rất nhanh theo quy luật gần hàm mũ. Với cùng một mức SNR, bậc điều chế càng cao ($8$-PSK, $16$-PSK) thì BER càng lớn so với $2$-PSK/$4$-PSK do các điểm chòm sao nằm gần nhau hơn trên đường tròn cùng năng lượng. Đây chính là sự đánh đổi căn bản giữa <b>hiệu suất sử dụng phổ</b> và <b>độ tin cậy</b>.
</div>`,
      svg: null
    },
    {
      heading: "7.2 Hiệu suất sử dụng phổ",
      bodyHtml: `<p>Bên cạnh BER/SER, <b>hiệu suất sử dụng phổ</b> (spectral efficiency) là chỉ tiêu nền tảng đánh giá mức độ tận dụng tài nguyên băng thông của hệ thống. Bảng sau tổng hợp các ký hiệu hệ thống:</p>

<table class="fc-table">
  <thead>
    <tr><th>Ký hiệu</th><th>Ý nghĩa</th><th>Công thức liên hệ</th></tr>
  </thead>
  <tbody>
    <tr><td>$R_b, T_b$</td><td>Tốc độ bit [bps] và chu kỳ bit [s]</td><td>$T_b = 1/R_b$</td></tr>
    <tr><td>$k, m$</td><td>Số bit/ký hiệu và số mức điều chế</td><td>$m = 2^k \\iff k = \\log_2 m$</td></tr>
    <tr><td>$R, T$</td><td>Tốc độ ký hiệu [baud] và chu kỳ ký hiệu [s]</td><td>$T = kT_b$, $R = 1/T = R_b/k$</td></tr>
    <tr><td>$E_b, E_s$</td><td>Năng lượng 1 bit và năng lượng 1 ký hiệu [J]</td><td>$E_s = kE_b$</td></tr>
    <tr><td>$S$</td><td>Công suất tín hiệu trung bình [W]</td><td>$S = E_b R_b = E_s R$</td></tr>
    <tr><td>$N_0, B, N$</td><td>PSD nhiễu [W/Hz], băng thông [Hz], công suất nhiễu [W]</td><td>$N = N_0 B$</td></tr>
  </tbody>
</table>

<div class="th-def">
  <h4>Định nghĩa 7.2 — Hiệu suất sử dụng phổ và liên hệ với SNR</h4>
  <p><b>Hiệu suất sử dụng phổ</b> $\\eta$ đo số bit truyền đi trên mỗi đơn vị băng thông (đơn vị: <b>bps/Hz</b> hay bit/s/Hz):</p>
  $$\\eta = \\frac{R_b}{B} \\quad [\\text{bps/Hz}].$$
  <p>Từ đó, tỉ số tín trên nhiễu SNR liên hệ trực tiếp với tỉ số năng lượng bit trên mật độ phổ công suất nhiễu $E_b/N_0$ qua hệ thức:</p>
  $$\\mathrm{SNR} = \\frac{S}{N} = \\frac{E_b R_b}{N_0 B} = \\frac{E_b}{N_0}\\,\\eta.$$
  <p>Công suất tín hiệu thu cần thiết khi biết $E_b/N_0$ là:</p>
  $$S = \\frac{S}{N}\\,N = \\frac{E_b}{N_0}\\,\\frac{R_b}{B}\\,(N_0 B) = \\frac{E_b}{N_0}\\,R_b N_0.$$
</div>

<div class="th-note">
  <b>Đánh đổi công suất – băng thông:</b>
  <ul>
    <li>Hệ thống dùng <b>$E_b/N_0$</b> thay vì SNR thô để so sánh công bằng các sơ đồ điều chế có tốc độ bit và băng thông khác nhau.</li>
    <li>Muốn giữ nguyên tốc độ bit $R_b$ trong băng thông hẹp hơn (tăng $\\eta$), ta phải tăng bậc điều chế $m$, dẫn tới đòi hỏi $E_b/N_0$ (tức công suất phát $S$) cao hơn để duy trì cùng mức BER.</li>
    <li>Ngược lại, nếu có sẵn băng thông rộng (giảm $\\eta$, ví dụ trải phổ hoặc điều chế trực giao), hệ thống có thể hoạt động ở mức SNR âm (tính theo dB) mà vẫn đạt BER thấp miễn là $E_b/N_0$ đủ lớn.</li>
  </ul>
</div>

<details class="th-ex"><summary>📝 Ví dụ 7.1 — Tính hiệu suất phổ và công suất thu yêu cầu (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Một hệ thống số truyền ở tốc độ $R_b = 10\\text{ Mbps}$ trên kênh băng thông $B = 5\\text{ MHz}$ có $N_0 = 10^{-14}\\text{ W/Hz}$. Để đạt BER yêu cầu, hệ thống cần $E_b/N_0 = 10\\text{ dB}$. Tính hiệu suất phổ $\\eta$, SNR (theo dB) và công suất tín hiệu thu tối thiểu $S$.</p>
  <p><b>Lời giải:</b></p>
  <ol>
    <li>Hiệu suất sử dụng phổ: $\\eta = \\dfrac{R_b}{B} = \\dfrac{10\\text{ Mbps}}{5\\text{ MHz}} = 2\\text{ bps/Hz}$.</li>
    <li>Đổi sang tuyến tính: $E_b/N_0 = 10^{10/10} = 10$. Suy ra:
    $$\\mathrm{SNR} = \\frac{E_b}{N_0}\\,\\eta = 10 \\times 2 = 20 \\approx 13{,}01\\text{ dB}.$$</li>
    <li>Công suất tín hiệu thu tối thiểu:
    $$S = \\frac{E_b}{N_0}\\,R_b N_0 = 10 \\times 10^7 \\times 10^{-14} = 10^{-6}\\text{ W} = 1\\,\\mu\\text{W} = -30\\text{ dBm}.$$</li>
  </ol>
</div></details>`,
      svg: null
    },
    {
      heading: "7.3 Tỉ lệ lỗi ký hiệu và tỉ lệ lỗi bit qua vùng Voronoi",
      bodyHtml: `<p>Giả sử tất cả $m$ ký hiệu trong chùm $\\mathcal{M}$ xuất hiện đồng xác suất: $\\Pr(s_T = s_i) = 1/m$ (phù hợp khi chuỗi bit ngẫu nhiên đủ dài). Theo quy tắc chuỗi xác suất (xác suất toàn phần):</p>
$$P_{rs}(e) = \\sum_{i=1}^{m} P_{rs}(e \\mid s_T = s_i)\\,\\Pr(s_T = s_i) = \\frac{1}{m}\\sum_{i=1}^{m} P_{rs}(e \\mid s_T = s_i).$$
<p>Với mỗi ký hiệu phát $s_i$, có hai cách tính xác suất lỗi điều kiện $P_{rs}(e \\mid s_T = s_i)$:</p>
<ol>
  <li><b>Cách 1 — Lấy phần bù của xác suất thu đúng:</b> Thu đúng khi véc-tơ thu $\\boldsymbol{\\rho}$ rơi vào vùng Voronoi $V(s_i)$. Do đó xác suất lỗi là tích phân của hàm mật độ xác suất (PDF) có điều kiện trên <b>vùng bù của Voronoi</b> $\\mathbb{R}^d \\setminus V(s_i)$:
  $$\\Pr(s_R \\neq s_T \\mid s_T = s_i) = 1 - \\Pr\\bigl(\\boldsymbol{\\rho} \\in V(s_i) \\mid s_T = s_i\\bigr) = 1 - \\int_{V(s_i)} f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_T = s_i)\\,d\\boldsymbol{\\rho} = \\int_{\\mathbb{R}^d \\setminus V(s_i)} f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_T = s_i)\\,d\\boldsymbol{\\rho}.$$</li>
  <li><b>Cách 2 — Cộng tổng xác suất rơi vào các vùng Voronoi sai:</b> Chia vùng bù thành các vùng Voronoi rời nhau $V(s_j)$ với $j \\neq i$:
  $$\\Pr(s_R \\neq s_T \\mid s_T = s_i) = \\Pr\\bigl(\\boldsymbol{\\rho} \\notin V(s_i) \\mid s_T = s_i\\bigr) = \\sum_{j \\neq i} \\Pr(s_R = s_j \\mid s_T = s_i) = \\sum_{j \\neq i} \\Pr\\bigl(\\boldsymbol{\\rho} \\in V(s_j) \\mid s_T = s_i\\bigr).$$</li>
</ol>
<p><b>Từ SER suy ra BER chính xác:</b> Gọi $\\mathbf{v}_i = e^{-1}(s_i)$ và $\\mathbf{v}_j = e^{-1}(s_j)$ là nhãn nhị phân $k$ bit tương ứng với $s_i$ và $s_j$. Nếu phát $s_i$ nhưng giải mã nhầm thành $s_j$, tỉ lệ bit sai trên ký hiệu đó là:</p>
$$\\mathrm{BER}(\\mathbf{v}_j, \\mathbf{v}_i) = \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k},$$
<p>trong đó $d_H(\\mathbf{v}_j, \\mathbf{v}_i)$ là khoảng cách Hamming (số vị trí bit khác nhau). Lấy kỳ vọng theo mọi cặp $(i, j)$ với $j \\neq i$:</p>
$$P_{rb}(e) = \\frac{1}{m}\\sum_{i=1}^{m} P_{rb}(e \\mid s_T = s_i) = \\frac{1}{m}\\sum_{i=1}^{m}\\sum_{j \\neq i} \\frac{d_H(\\mathbf{v}_j, \\mathbf{v}_i)}{k}\\,\\Pr\\bigl(\\boldsymbol{\\rho} \\in V(s_j) \\mid s_T = s_i\\bigr).$$

<div class="th-note">
  <b>Lưu ý:</b> Các công thức SER và BER theo vùng Voronoi ở trên hoàn toàn <b>tổng quát</b>, không phụ thuộc vào dạng phân phối nhiễu hay đặc tính kênh truyền. Kênh AWGN chỉ đi vào bước tính cụ thể tích phân $\\int_{V(s_j)} f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_i)\\,d\\boldsymbol{\\rho}$ thông qua hàm $\\operatorname{erfc}(x)$ và $Q(x)$.
</div>`,
      svg: null
    },
    {
      heading: "7.4 Hàm erfc và hàm Q",
      bodyHtml: `<p>Tích phân đuôi của phân phối Gauss không có biểu thức sơ cấp dạng đóng, nên trong truyền thông số ta biểu diễn xác suất lỗi thông qua hai hàm đặc biệt chuẩn hóa là <b>hàm sai số bù</b> $\\operatorname{erfc}(x)$ và <b>hàm $Q(x)$</b>.</p>

<div class="th-def">
  <h4>Định nghĩa 7.3 — Hàm erfc(x), hàm Q(x) và liên hệ</h4>
  <ul>
    <li><b>Hàm sai số bù (Complementary Error Function):</b>
    $$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_{x}^{+\\infty} \\exp\\bigl(-t^2\\bigr)\\,dt.$$</li>
    <li><b>Hàm $Q$ (Gaussian tail probability):</b>
    $$Q(x) = \\frac{1}{\\sqrt{2\\pi}}\\int_{x}^{+\\infty} \\exp\\!\\left(-\\frac{u^2}{2}\\right)du.$$</li>
    <li><b>Hệ thức chuyển đổi qua lại</b> (đổi biến $t = u/\\sqrt{2}$, $du = \\sqrt{2}\\,dt$):
    $$Q(x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right) \\qquad \\Longleftrightarrow \\qquad \\operatorname{erfc}(x) = 2\\,Q\\bigl(\\sqrt{2}\\,x\\bigr).$$</li>
  </ul>
</div>

<h4>Các tính chất quan trọng</h4>
<ul>
  <li><b>Giá trị đặc biệt:</b> $\\operatorname{erfc}(0) = 1$, $Q(0) = \\dfrac{1}{2}$; khi $x \\to +\\infty$ thì $\\operatorname{erfc}(x) \\to 0$, $Q(x) \\to 0$.</li>
  <li><b>Tính đối xứng:</b> $\\operatorname{erfc}(-x) = 2 - \\operatorname{erfc}(x)$ và $Q(-x) = 1 - Q(x)$.</li>
  <li><b>Tính đơn điệu:</b> Cả hai hàm đều <b>đơn điệu giảm chặt</b> trên toàn bộ trục số thực. Do đó đối số càng lớn thì xác suất lỗi càng nhỏ!</li>
  <li><b>Cận trên Chernoff hữu ích (cho $x \\gt 0$):</b>
  $$Q(x) \\le \\frac{1}{2}\\exp\\!\\left(-\\frac{x^2}{2}\\right), \\qquad \\operatorname{erfc}(x) \\le \\exp\\bigl(-x^2\\bigr).$$</li>
</ul>

<div class="th-thm">
  <h4>Định lý 7.2 — Xác suất đuôi của biến ngẫu nhiên Gauss</h4>
  <p>Với $n \\sim \\mathcal{N}(\\mu, \\sigma^2)$ có hàm mật độ $f_n(u) = \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left(-\\frac{(u-\\mu)^2}{2\\sigma^2}\\right)$, đặt $t = \\frac{u-\\mu}{\\sqrt{2}\\sigma}$ (suy ra $du = \\sqrt{2}\\sigma\\,dt$):</p>
  $$\\Pr(n \\gt x) = \\int_{x}^{+\\infty} \\frac{1}{\\sqrt{2\\pi\\sigma^2}}\\exp\\!\\left(-\\frac{(u-\\mu)^2}{2\\sigma^2}\\right)du = \\frac{1}{\\sqrt{\\pi}}\\int_{\\frac{x-\\mu}{\\sqrt{2}\\sigma}}^{+\\infty} e^{-t^2}\\,dt = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x - \\mu}{\\sqrt{2}\\,\\sigma}\\right) = Q\\!\\left(\\frac{x - \\mu}{\\sigma}\\right).$$
  <p>Trong kênh <b>AWGN chuẩn</b> với $\\mu = 0$ và $\\sigma^2 = N_0/2$ (suy ra $\\sqrt{2}\\,\\sigma = \\sqrt{N_0}$):</p>
  $$\\Pr(n \\gt x) = \\Pr(n \\lt -x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{N_0}}\\right) = Q\\!\\left(x\\sqrt{\\frac{2}{N_0}}\\right).$$
</div>

<h4>Bảng giá trị tra cứu nhanh erfc(x) và Q(x)</h4>
<table class="fc-table">
  <thead>
    <tr><th>$x$</th><th>$\\operatorname{erfc}(x)$</th><th>$Q(x)$</th><th>$x$</th><th>$\\operatorname{erfc}(x)$</th><th>$Q(x)$</th></tr>
  </thead>
  <tbody>
    <tr><td>$0{,}0$</td><td>$1{,}000$</td><td>$5{,}000 \\times 10^{-1}$</td><td>$3{,}0$</td><td>$2{,}209 \\times 10^{-5}$</td><td>$1{,}350 \\times 10^{-3}$</td></tr>
    <tr><td>$0{,}5$</td><td>$4{,}795 \\times 10^{-1}$</td><td>$3{,}085 \\times 10^{-1}$</td><td>$3{,}5$</td><td>$7{,}431 \\times 10^{-7}$</td><td>$2{,}326 \\times 10^{-4}$</td></tr>
    <tr><td>$1{,}0$</td><td>$1{,}573 \\times 10^{-1}$</td><td>$1{,}587 \\times 10^{-1}$</td><td>$4{,}0$</td><td>$1{,}542 \\times 10^{-8}$</td><td>$3{,}167 \\times 10^{-5}$</td></tr>
    <tr><td>$1{,}5$</td><td>$3{,}389 \\times 10^{-2}$</td><td>$6{,}681 \\times 10^{-2}$</td><td>$4{,}5$</td><td>$1{,}966 \\times 10^{-10}$</td><td>$3{,}398 \\times 10^{-6}$</td></tr>
    <tr><td>$2{,}0$</td><td>$4{,}678 \\times 10^{-3}$</td><td>$2{,}275 \\times 10^{-2}$</td><td>$5{,}0$</td><td>$1{,}537 \\times 10^{-12}$</td><td>$2{,}867 \\times 10^{-7}$</td></tr>
    <tr><td>$2{,}5$</td><td>$4{,}070 \\times 10^{-4}$</td><td>$6{,}210 \\times 10^{-3}$</td><td>—</td><td>—</td><td>—</td></tr>
  </tbody>
</table>`,
      svg: null
    },
    {
      heading: "7.5 Phân tích tỉ lệ lỗi ký hiệu bằng erfc và biên hợp",
      bodyHtml: `<h4>1. Phân tích chùm hai tín hiệu đối xứng một chiều</h4>
<p>Xét chùm tín hiệu một chiều ($d = 1$) gồm hai điểm đối xứng qua gốc tọa độ $\\mathcal{M} = \\{s_1 = +A,\\, s_2 = -A\\}$, khoảng cách giữa hai điểm là $d = 2A$. Ký hiệu thu là $\\rho_1 = s_T + n_1$ với $n_1 \\sim \\mathcal{N}(0, N_0/2)$. Hai vùng Voronoi phân chia bởi ngưỡng $0$:</p>
$$V(s_1) = \\{\\rho_1 \\ge 0\\}, \\qquad V(s_2) = \\{\\rho_1 \\le 0\\}.$$
<p>Khi phát $s_1 = +A$, lỗi xảy ra nếu $\\rho_1 \\lt 0$:</p>
$$P_{rs}(e \\mid s_T = s_1) = \\Pr(A + n_1 \\lt 0) = \\Pr(n_1 \\lt -A) = \\Pr(n_1 \\gt A) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right).$$
<p>Tương tự khi phát $s_2 = -A$, $\\rho_1 = -A + n_1$ và lỗi xảy ra nếu $\\rho_1 \\gt 0$:</p>
$$P_{rs}(e \\mid s_T = s_2) = \\Pr(-A + n_1 \\gt 0) = \\Pr(n_1 \\gt A) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right).$$
<p>Suy ra SER chính xác (và với $d = 2A$, $E_s = E_b = A^2$):</p>
$$P_{rs}(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$

<h4>2. Xác suất lỗi từng cặp (PEP) và Biên hợp (Union Bound)</h4>
<p>Với chùm tín hiệu $m$ điểm bất kỳ trong không gian $\\mathbb{R}^d$, xét riêng hai điểm $s_i, s_j$ cách nhau khoảng cách Euclidean $d_{ij} = \\|s_i - s_j\\|$. Đường trung trực chia đều khoảng cách tới biên quyết định là $d_{ij}/2$. Do tính bất biến quay của nhiễu AWGN có phương sai mỗi chiều $\\sigma^2 = N_0/2$, <b>xác suất lỗi từng cặp</b> (Pairwise Error Probability) chỉ phụ thuộc vào $d_{ij}$:</p>
$$P(s_i \\to s_j) = \\Pr\\bigl(n_{\\parallel} \\gt d_{ij}/2\\bigr) = Q\\!\\left(\\frac{d_{ij}}{2\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{d_{ij}^2}{4N_0}}\\right).$$

<div class="th-thm">
  <h4>Định lý 7.3 — Biên hợp (Union Bound) cho SER</h4>
  <p>Khi phát $s_i$, biến cố lỗi là hợp $e = \\bigcup_{j \\neq i} E_{ij}$ với $E_{ij}$ là biến cố $s_i$ bị nhầm với $s_j$. Áp dụng bất đẳng thức Boole $\\Pr(\\bigcup_j E_j) \\le \\sum_j \\Pr(E_j)$:</p>
  $$P_{rs}(e \\mid s_T = s_i) \\le \\sum_{j \\neq i} P(s_i \\to s_j) = \\frac{1}{2}\\sum_{j \\neq i} \\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right).$$
  <p>Lấy trung bình trên $m$ ký hiệu đồng xác suất:</p>
  $$P_{rs}(e) \\le \\frac{1}{2m}\\sum_{i=1}^{m}\\sum_{j \\neq i} \\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right) = \\frac{1}{m}\\sum_{i=1}^{m}\\sum_{j \\neq i} Q\\!\\left(\\frac{d_{ij}}{2\\sigma}\\right).$$
  <p>Ở SNR cao, các số hạng có $d_{ij} = d_{\\min}$ chiếm áp đảo tuyệt đối, do đó biên hợp trở nên rất chặt (xem thêm mục 8.2).</p>
</div>

<details class="th-ex"><summary>📝 Ví dụ 7.2 — So sánh SER chính xác và Biên hợp cho chùm 4-PAM (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Xét chùm 4-PAM đối xứng $\\mathcal{M} = \\{-3a, -a, +a, +3a\\}$ với khoảng cách lân cận $d = 2a$ và kênh AWGN có $n \\sim \\mathcal{N}(0, N_0/2)$.</p>
  <p><b>Bước 1 — Năng lượng trung bình:</b></p>
  $$E_s = \\frac{(-3a)^2 + (-a)^2 + a^2 + (3a)^2}{4} = \\frac{20a^2}{4} = 5a^2, \\qquad E_b = \\frac{E_s}{2} = \\frac{5}{2}a^2 \\implies a^2 = \\frac{2}{5}E_b.$$
  <p><b>Bước 2 — SER chính xác:</b></p>
  <ul>
    <li>Hai điểm biên ($\\pm 3a$) chỉ có 1 phía sai (khoảng cách tới ngưỡng là $a$): $P(e \\mid \\pm 3a) = Q\\!\\left(\\frac{a}{\\sigma}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$.</li>
    <li>Hai điểm trong ($\\pm a$) có 2 phía sai (mỗi phía cách ngưỡng $a$): $P(e \\mid \\pm a) = 2Q\\!\\left(\\frac{a}{\\sigma}\\right) = \\operatorname{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$.</li>
  </ul>
  $$P_{rs}(e) = \\frac{1}{4}\\bigl(1 + 2 + 2 + 1\\bigr)Q\\!\\left(\\frac{a}{\\sigma}\\right) = \\frac{3}{2}Q\\!\\left(\\frac{a}{\\sigma}\\right) = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{5N_0}}\\right).$$
  <p><b>Bước 3 — Biên hợp (Union Bound):</b></p>
  <ul>
    <li>Điểm $+3a$ cách $+a, -a, -3a$ lần lượt là $2a, 4a, 6a$: $P_{UB}(e \\mid +3a) = Q(a/\\sigma) + Q(2a/\\sigma) + Q(3a/\\sigma)$.</li>
    <li>Điểm $+a$ cách $+3a, -a, -3a$ lần lượt là $2a, 2a, 4a$: $P_{UB}(e \\mid +a) = 2Q(a/\\sigma) + Q(2a/\\sigma)$.</li>
  </ul>
  <p>Do tính đối xứng, biên hợp trung bình là:</p>
  $$P_{UB}(e) = \\frac{3}{2}Q\\!\\left(\\frac{a}{\\sigma}\\right) + Q\\!\\left(\\frac{2a}{\\sigma}\\right) + \\frac{1}{2}Q\\!\\left(\\frac{3a}{\\sigma}\\right).$$
  <p>Nhận xét: Số hạng đầu tiên $\\frac{3}{2}Q(a/\\sigma)$ trùng khớp với SER chính xác; hai số hạng sau $Q(2a/\\sigma)$ và $\\frac{1}{2}Q(3a/\\sigma)$ là phần dư do cộng chồng biến cố, tắt rất nhanh khi $E_b/N_0$ lớn.</p>
</div></details>

<details class="th-ex"><summary>📝 Ví dụ 7.3 — Dùng bảng erfc/Q để xác định d_min tối thiểu (bấm để xem lời giải)</summary><div class="th-ex-body">
  <p>Một chùm tín hiệu 2D có mật độ phổ nhiễu $N_0 = 2 \\times 10^{-4}\\text{ W/Hz}$ (tức $\\sigma = \\sqrt{N_0/2} = 0{,}01$). Tìm khoảng cách tối thiểu $d$ giữa 2 điểm lân cận sao cho xác suất lỗi cặp $P(s_i \\to s_j) \\le 1{,}35 \\times 10^{-3}$.</p>
  <p><b>Lời giải:</b> Ta cần $Q\\!\\left(\\dfrac{d}{2\\sigma}\\right) \\le 1{,}35 \\times 10^{-3}$. Tra bảng mục 7.4 thấy $Q(3{,}0) = 1{,}350 \\times 10^{-3}$ và hàm $Q$ đơn điệu giảm. Do đó:</p>
  $$\\frac{d}{2\\sigma} \\ge 3{,}0 \\implies d \\ge 6\\sigma = 6 \\times 0{,}01 = 0{,}06.$$
  <p>Kiểm tra lại bằng $\\operatorname{erfc}$: $\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{3}{\\sqrt{2}}\\right) = Q(3) = 1{,}350 \\times 10^{-3}$.</p>
</div></details>`,
      svg: {
        kind: "constellation",
        dim: 1,
        xRange: [-2, 2],
        points: [
          { x: -1, y: 0, label: "s₂ = −A (0)" },
          { x: 1, y: 0, label: "s₁ = +A (1)" }
        ],
        rx: { x: 0.3, y: 0, label: "ρ₁" },
        caption: "Chùm tín hiệu đối cực nhị phân 1D với biên quyết định Voronoi tại ρ₁ = 0"
      }
    },
    {
      heading: "7.6 Xác suất lỗi tín hiệu đối cực nhị phân và so sánh với 2-FSK trực giao",
      bodyHtml: `<h4>1. Chứng minh đầy đủ cho tín hiệu đối cực nhị phân (2-PAM / 2-PSK)</h4>
<p>Hệ thống sử dụng hai dạng sóng đối dấu nhau (binary antipodal) mang năng lượng mỗi bit $E_b$: trong không gian 1 chiều chuẩn hóa, $\\mathcal{M} = \\{s_1 = -\\sqrt{E_b},\\; s_2 = +\\sqrt{E_b}\\}$, gán nhãn $\\mathbf{v}_1 = (0) \\leftrightarrow s_1$ và $\\mathbf{v}_2 = (1) \\leftrightarrow s_2$.</p>
<ol>
  <li><b>Năng lượng bit và khoảng cách:</b> $E_{s_1} = E_{s_2} = (\\pm\\sqrt{E_b})^2 = E_b$. Vì $k = 1$ nên $E_b = E_s$. Khoảng cách giữa hai điểm là $d_{\\text{anti}} = 2\\sqrt{E_b}$.</li>
  <li><b>Mô hình thu và ngưỡng quyết định:</b> Tín hiệu thu $\\rho = s + n$ với $n \\sim \\mathcal{N}(0, N_0/2)$. Ngưỡng Voronoi là $0$: chọn $s_2$ nếu $\\rho \\gt 0$, chọn $s_1$ nếu $\\rho \\lt 0$.</li>
  <li><b>Xác suất lỗi điều kiện:</b>
  $$\\Pr(e \\mid s_1) = \\Pr(-\\sqrt{E_b} + n \\gt 0) = \\Pr(n \\gt \\sqrt{E_b}) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right),$$
  $$\\Pr(e \\mid s_2) = \\Pr(+\\sqrt{E_b} + n \\lt 0) = \\Pr(n \\lt -\\sqrt{E_b}) = \\Pr(n \\gt \\sqrt{E_b}) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$</li>
  <li><b>Xác suất lỗi bit và ký hiệu:</b> Do đồng xác suất và $k = 1$:
  $$P_b\\big|_{\\text{antipodal}} = P_e\\big|_{\\text{antipodal}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right).$$</li>
</ol>

<h4>2. So sánh với tín hiệu nhị phân trực giao (2-FSK) — Kém hơn đúng 3 dB</h4>
<p>Với điều chế trực giao 2-FSK ($|f_1 - f_0| = 1/T$), chùm tín hiệu nằm trong không gian 2 chiều trực chuẩn: $\\mathcal{M} = \\{s_1 = (\\sqrt{E_b}, 0),\\; s_2 = (0, \\sqrt{E_b})\\}$. Khoảng cách Euclidean giữa hai điểm chỉ là:</p>
$$d_{\\text{orth}} = \\sqrt{(\\sqrt{E_b} - 0)^2 + (0 - \\sqrt{E_b})^2} = \\sqrt{2E_b} = \\frac{d_{\\text{anti}}}{\\sqrt{2}}.$$
<p>Thay $d_{\\text{orth}} = \\sqrt{2E_b}$ vào công thức xác suất lỗi cặp $\\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d}{2\\sqrt{N_0}}\\right)$:</p>
$$P_b\\big|_{\\text{orthogonal}} = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{\\sqrt{2E_b}}{2\\sqrt{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$

<div class="th-thm">
  <h4>Hệ quả — Lợi ích công suất 3 dB của tín hiệu đối cực</h4>
  <p>Để hai hệ thống đạt cùng một mức BER, đối số của hàm $\\operatorname{erfc}$ phải bằng nhau:</p>
  $$\\left.\\frac{E_b}{2N_0}\\right|_{\\text{orth}} = \\left.\\frac{E_b}{N_0}\\right|_{\\text{anti}} \\implies \\left.\\frac{E_b}{N_0}\\right|_{\\text{orth}} = 2\\left.\\frac{E_b}{N_0}\\right|_{\\text{anti}} \\implies \\Delta\\text{SNR} = 10\\log_{10}(2) \\approx 3{,}01\\text{ dB}.$$
  <p>Tín hiệu đối cực (2-PAM/2-PSK) luôn tiết kiệm đúng <b>3 dB</b> năng lượng (tương đương giảm một nửa công suất phát) so với 2-FSK trực giao ở cùng một BER!</p>
</div>

<h4>Bảng đối chiếu BER theo $E_b/N_0$ [dB]</h4>
<table class="fc-table">
  <thead>
    <tr><th>$E_b/N_0$ [dB]</th><th>$0$</th><th>$3$</th><th>$6$</th><th>$8$</th><th>$9{,}6$</th><th>$10{,}5$</th><th>$12$</th><th>$13{,}5$</th></tr>
  </thead>
  <tbody>
    <tr><td><b>Đối cực</b> (2-PAM/2-PSK)</td><td>$7{,}87\\times 10^{-2}$</td><td>$2{,}29\\times 10^{-2}$</td><td>$2{,}39\\times 10^{-3}$</td><td>$1{,}91\\times 10^{-4}$</td><td>$9{,}74\\times 10^{-6}$</td><td>$1{,}08\\times 10^{-6}$</td><td>$9{,}01\\times 10^{-9}$</td><td>$1{,}11\\times 10^{-11}$</td></tr>
    <tr><td><b>Trực giao</b> (2-FSK)</td><td>$1{,}59\\times 10^{-1}$</td><td>$7{,}89\\times 10^{-2}$</td><td>$2{,}30\\times 10^{-2}$</td><td>$6{,}00\\times 10^{-3}$</td><td>$1{,}26\\times 10^{-3}$</td><td>$4{,}05\\times 10^{-4}$</td><td>$3{,}43\\times 10^{-5}$</td><td>$1{,}11\\times 10^{-6}$</td></tr>
  </tbody>
</table>
<p>Quan sát bảng: Để đạt $\\mathrm{BER} \\approx 10^{-6}$, tín hiệu đối cực cần khoảng $10{,}5\\text{ dB}$ trong khi tín hiệu trực giao cần tới $13{,}5\\text{ dB}$ (chênh đúng $3\\text{ dB}$). Khi $E_b/N_0$ vượt ngưỡng $10\\text{–}11\\text{ dB}$, BER của 2-PSK giảm xuống dưới $10^{-6}$, phù hợp cho nhiều ứng dụng truyền dữ liệu tin cậy.</p>`,
      svg: null
    },
    {
      heading: "7.7 Tổng kết chương",
      bodyHtml: `<ul>
  <li><b>SER và BER:</b> Hai thước đo độ tin cậy cốt lõi, luôn thỏa $P_b \\le P_e \\le k P_b$ (bằng nhau khi $m = 2$).</li>
  <li><b>Hiệu suất phổ:</b> $\\eta = R_b/B$ [bps/Hz], liên hệ $\\mathrm{SNR} = (E_b/N_0)\\cdot\\eta$ và $S = (E_b/N_0)\\,R_b N_0$.</li>
  <li><b>Vùng Voronoi:</b> $P_{rs}(e \\mid s_i) = 1 - \\Pr(\\boldsymbol{\\rho} \\in V(s_i) \\mid s_i) = \\sum_{j \\neq i} \\Pr(\\boldsymbol{\\rho} \\in V(s_j) \\mid s_i)$.</li>
  <li><b>Hàm Gauss:</b> $Q(x) = \\frac{1}{2}\\operatorname{erfc}(x/\\sqrt{2})$; với AWGN có $\\sigma^2 = N_0/2$ thì $\\Pr(n \\gt x) = \\frac{1}{2}\\operatorname{erfc}(x/\\sqrt{N_0})$.</li>
  <li><b>Biên hợp (Union Bound):</b> $P_{rs}(e \\mid s_i) \\le \\frac{1}{2}\\sum_{j \\neq i}\\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$.</li>
  <li><b>Nhị phân đối cực vs trực giao:</b> Đối cực có $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$, trực giao có $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/(2N_0)})$ — đối cực lợi đúng $3\\text{ dB}$.</li>
</ul>`,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm hệ số √2 giữa Q(x) và erfc(x): Q(x) = ½erfc(x/√2), ngược lại erfc(x) = 2Q(√2·x). Rất dễ mất điểm khi đổi từ bảng tra Q sang erfc!",
    "Dùng nhầm phương sai nhiễu σ² = N0 thay vì σ² = N0/2 trên mỗi chiều trực chuẩn, làm công thức PEP sai hệ số 2 dưới dấu căn.",
    "Quên hệ số 1/2 phía trước hàm erfc khi tính Pr(n > x) = ½erfc(x/√N0).",
    "Nhầm lẫn giữa d (khoảng cách giữa hai điểm chòm sao) và A = d/2 (khoảng cách tới biên quyết định) trong biểu thức Q(d/(2σ)) = ½erfc(d/(2√N0)).",
    "Quên phân biệt E_s và E_b khi bậc điều chế m > 2: E_s = k·E_b với k = log₂(m). Với 2-PAM/2-PSK thì E_s = E_b, nhưng 4-PAM/QPSK thì E_s = 2E_b.",
    "Trừ sai đơn vị dB và tuyến tính: muốn chuyển đổi SNR = (Eb/N0)·η thì phải tính ở dạng tuyến tính, hoặc cộng trong dB: SNR[dB] = Eb/N0[dB] + 10·log₁₀(η)."
  ]
});
