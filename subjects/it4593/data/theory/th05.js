window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 5,
  title: "Lý thuyết ra quyết định",
  slide: "Lec04.2",
  summary: "Chương này giải quyết bài toán cốt lõi ở bộ thu số trên kênh AWGN: biểu diễn tín hiệu thu r(t) = s(t) + n(t) trong không gian tín hiệu (r = s + n với nⱼ ~ N(0, N₀/2) độc lập), chứng minh định lý không liên quan (r_S là thống kê đầy đủ), thiết lập và chứng minh hai tiêu chuẩn tối ưu MAP và ML, quy về bài toán cực tiểu khoảng cách Euclid (và hiệu chỉnh ngưỡng khi tiên nghiệm lệch), cùng khái niệm vùng quyết định Voronoi.",
  sections: [
    {
      heading: "5.1 Nhiệm vụ của bộ thu",
      bodyHtml: `
        <p>Từ tín hiệu thu được $r(t) = s(t) + n(t)$, bộ thu phải thực hiện hai nhiệm vụ tuần tự: (1) khôi phục lại tín hiệu đã truyền $s(t) \\in M$ (bài toán trọng tâm của chương này), và (2) ánh xạ ngược từ ký hiệu ước lượng $\\boldsymbol{s}_R$ về chuỗi bit nhị phân $\\boldsymbol{u}_R$.</p>
        <p>Trong thực tế truyền liên tục, bộ thu chia tín hiệu thành các khung thời gian độ dài $T$ tương ứng từng ký hiệu:</p>
        $$r(t) = \\big(\\, r^{[0]}(t) \\mid r^{[1]}(t) \\mid \\dots \\mid r^{[k]}(t) \\mid \\dots \\,\\big) \\qquad (5.1)$$
        $$s(t) = \\big(\\, s^{[0]}(t) \\mid s^{[1]}(t) \\mid \\dots \\mid s^{[k]}(t) \\mid \\dots \\,\\big), \\qquad n(t) = \\big(\\, n^{[0]}(t) \\mid n^{[1]}(t) \\mid \\dots \\mid n^{[k]}(t) \\mid \\dots \\,\\big) \\qquad (5.2\\text{--}5.3)$$
        <p>Xét trong chu kỳ ký hiệu thứ $k$, tức $kT \\le t &lt; (k+1)T$:</p>
        $$r^{[k]}(t) = s^{[k]}(t) + n^{[k]}(t) \\qquad (5.4)$$
        <div class="th-note">
          <h4>Vì sao có thể xử lý độc lập từng chu kỳ ký hiệu?</h4>
          <ul>
            <li>$r^{[k]}(t)$ chỉ phụ thuộc vào $s^{[k]}(t)$ và $n^{[k]}(t)$ trong khoảng $[kT, (k+1)T)$.</li>
            <li>$s^{[k]}(t)$ chỉ tồn tại trong $[kT, (k+1)T)$ và độc lập thống kê với $s^{[m]}(t)$ ($m \\ne k$).</li>
            <li>Nhiễu trắng $n^{[k]}(t)$ độc lập thống kê với $n^{[m]}(t)$ ($m \\ne k$).</li>
          </ul>
          <p>Do đó, hiện tượng <b>nhiễu liên ký tự (ISI)</b> không xảy ra trong mô hình AWGN lý tưởng này. Không mất tính tổng quát, ta xét chu kỳ gốc $k = 0$ (5.5) và lược bỏ chỉ số $[0]$: viết gọn $r(t) = s(t) + n(t)$ trên $[0, T]$.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "5.2 Biểu diễn không gian tín hiệu tại bộ thu",
      bodyHtml: `
        <p>Tín hiệu phát $s(t)$ luôn nằm trong không gian tín hiệu $S$ sinh bởi cơ sở trực chuẩn $B = \\{b_j(t)\\}_{j=1}^{d}$. Tuy nhiên, tạp âm $n(t)$ chứa năng lượng ở mọi tần số và mọi chiều nên nói chung $n(t) \\notin S$, dẫn tới $r(t) \\notin S$. Dù vậy, ta vẫn chiếu $n(t)$ lên cơ sở trực chuẩn $B$:</p>
        $$n_j = \\int_{0}^{T} n(t) b_j(t)\\,dt, \\qquad \\forall j = 1, \\dots, d \\qquad (5.6)$$
        <div class="th-thm">
          <h4>Định lý: Phân phối của các thành phần nhiễu chiếu $n_j$</h4>
          <p>Các biến ngẫu nhiên $n_1, \\dots, n_d$ là các biến ngẫu nhiên <b>Gaussian đôi một độc lập thống kê</b> có kỳ vọng $0$ và phương sai $\\sigma^2 = N_0/2$:</p>
          $$n_j \\sim \\mathcal{N}\\left(0, \\frac{N_0}{2}\\right)$$
          <p><b>Chứng minh:</b></p>
          <ol>
            <li><i>Tính Gaussian:</i> $n_j$ là tổ hợp tuyến tính (tích phân) của quá trình Gaussian $n(t)$, nên $n_j$ (và mọi tổ hợp tuyến tính của chúng) tuân theo phân phối Gaussian.</li>
            <li><i>Kỳ vọng (5.7):</i> dùng $\\mathbb{E}\\{n(t)\\} = 0$:
              $$\\mathbb{E}\\{n_j\\} = \\mathbb{E}\\left\\{\\int_{0}^{T} n(t) b_j(t)\\,dt\\right\\} = \\int_{0}^{T} \\mathbb{E}\\{n(t)\\}\\, b_j(t)\\,dt = 0$$
            </li>
            <li><i>Hiệp phương sai và phương sai (5.8–5.10):</i> dùng hàm tự tương quan $\\mathbb{E}\\{n(t)n(x)\\} = \\frac{N_0}{2}\\delta(t - x)$:
              $$\\begin{aligned}
              \\mathbb{E}\\{n_j n_i\\} &= \\mathbb{E}\\left\\{\\int_0^T n(t)b_j(t)\\,dt \\int_0^T n(x)b_i(x)\\,dx\\right\\} \\\\
              &= \\int_0^T \\int_0^T \\underbrace{\\mathbb{E}\\{n(t)n(x)\\}}_{\\frac{N_0}{2}\\delta(t-x)} b_j(t) b_i(x)\\,dt\\,dx \\\\
              &= \\frac{N_0}{2} \\int_0^T b_j(t) b_i(t)\\,dt = \\begin{cases} N_0/2, &amp; j = i \\\\ 0, &amp; j \\ne i \\end{cases}
              \\end{aligned}$$
            </li>
            <li><i>Độc lập thống kê:</i> với phân phối đồng thời Gaussian, không tương quan ($\\mathbb{E}\\{n_j n_i\\} = 0$ khi $j \\ne i$) <b>tương đương</b> với độc lập thống kê. Phương sai mỗi chiều là $\\sigma^2 = \\mathbb{E}\\{n_j^2\\} = N_0/2$.</li>
          </ol>
        </div>
        <p>Ta phân rã tạp âm $n(t)$ thành hai phần trực giao: thành phần nằm <b>trong</b> không gian tín hiệu $n_S(t) = \\sum_{j=1}^d n_j b_j(t) \\in S$ (5.11) và phần dư nằm <b>ngoài</b> không gian tín hiệu $e(t) \\perp S$:</p>
        $$n(t) = n_S(t) + e(t) \\qquad (5.12)$$
        <p>Tại mọi thời điểm $t^*$, vì $n_S(t^*)$ và $e(t^*)$ không tương quan và đều Gaussian không trung bình, ta có (5.13):</p>
        $$\\mathbb{E}\\{n_S(t^*) e(t^*)\\} = \\mathbb{E}\\{n_S(t^*)\\}\\mathbb{E}\\{e(t^*)\\} = 0$$
        <p>Tương tự, chiếu $r(t)$ lên cơ sở $B$ thu được các hệ số $r_j = \\int_0^T r(t) b_j(t)\\,dt$ (5.14) và hình chiếu $r_S(t) = \\sum_{j=1}^d r_j b_j(t) \\in S$ (5.15). Ta viết lại tín hiệu thu (5.16–5.17):</p>
        $$r(t) = s(t) + n_S(t) + e(t) = r_S(t) + e(t), \\qquad r_S(t) = s(t) + n_S(t) \\in S$$
        <p>Vì cả $r_S(t), s(t), n_S(t)$ đều thuộc $S$, ta chuyển toàn bộ sang biểu diễn vector rời rạc trong $\\mathbb{R}^d$ (5.18):</p>
        $$\\boldsymbol{r} = \\boldsymbol{s}_T + \\boldsymbol{n}$$
        <p>Trong đó $\\boldsymbol{r} = (r_1, \\dots, r_d)$ với $r_j = s_j + n_j$. Khi biết tín hiệu phát $\\boldsymbol{s}_T = \\boldsymbol{s}_i$, từng thành phần $r_j$ là biến Gaussian có kỳ vọng $\\mathbb{E}\\{r_j\\} = s_{ij}$, phương sai $\\sigma_j^2 = N_0/2$, và <b>độc lập thống kê</b> đôi một (5.19): $\\mathbb{E}\\{r_i r_j\\} = \\mathbb{E}\\{r_i\\}\\mathbb{E}\\{r_j\\} = s_i s_j$ với $i \\ne j$.</p>
      `,
      svg: null
    },
    {
      heading: "5.3 Thông tin đầy đủ về mặt thống kê (Định lý không liên quan)",
      bodyHtml: `
        <p>So sánh giữa $r(t) = r_S(t) + e(t)$ và $r_S(t) = s(t) + n_S(t)$, câu hỏi tự nhiên là: <i>việc vứt bỏ phần dư $e(t) \\perp S$ có làm mất bất kỳ thông tin hữu ích nào để nhận dạng $s(t)$ không?</i></p>
        <div class="th-thm">
          <h4>Định lý không liên quan (Irrelevance Theorem)</h4>
          <p>Trong kênh AWGN, thành phần nhiễu ngoài không gian tín hiệu $e(t) \\perp S$ hoàn toàn <b>không liên quan</b> đến việc nhận dạng $s(t)$. Do đó, hình chiếu $r_S(t)$ — hay tương đương vector $\\boldsymbol{r} = (r_1, \\dots, r_d) \\in \\mathbb{R}^d$ — là <b>thống kê đầy đủ (sufficient statistic)</b> để khôi phục $\\boldsymbol{s}_T$.</p>
          <p><b>Lập luận chứng minh:</b> Vì $e(t)$ chỉ là nhiễu trực giao độc lập thống kê với cả $s(t)$ và $n_S(t)$, hàm mật độ xác suất có điều kiện tách nhân tử:</p>
          $$f(r_S, e \\mid s_i) = f(r_S \\mid s_i)\\, f(e)$$
          <p>Theo định lý Bayes, khi tìm $s_i$ cực đại hóa xác suất hậu nghiệm $\\Pr(s_i \\mid r_S, e)$, thừa số $f(e)$ không phụ thuộc $s_i$ nên triệt tiêu hoàn toàn khỏi biểu thức tối ưu:</p>
          $$\\Pr(s_i \\mid r_S, e) = \\frac{f(r_S \\mid s_i)\\, f(e)\\, \\Pr(s_i)}{f(r_S, e)} = \\frac{f(r_S \\mid s_i)\\,\\Pr(s_i)}{f(r_S)} = \\Pr(s_i \\mid r_S)$$
        </div>
        <div class="th-note">
          <h4>Ý nghĩa kiến trúc</h4>
          <p>Tất cả các chiều trực giao với không gian tín hiệu $S$ chỉ chứa nhiễu thuần túy, không mang thông tin về tín hiệu phát. Nhờ định lý này, bộ thu tối ưu chỉ cần chiếu $r(t)$ lên đúng $d$ hàm cơ sở $b_1(t), \\dots, b_d(t)$ (hữu hạn chiều) thay vì xử lý toàn bộ dạng sóng liên tục vô hạn chiều.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "5.4 Tiêu chuẩn và lý thuyết ra quyết định",
      bodyHtml: `
        <p>Từ vector quan sát $\\boldsymbol{r} = \\boldsymbol{\\rho} = (\\rho_1, \\dots, \\rho_d) \\in \\mathbb{R}^d$, bộ thu phải chọn một tín hiệu $\\boldsymbol{s}_R \\in \\bar{M}$ để ước lượng $\\boldsymbol{s}_T$. Do sự tồn tại của nhiễu ngẫu nhiên $\\boldsymbol{n}$, quyết định luôn có thể sai ($\\boldsymbol{s}_R \\ne \\boldsymbol{s}_T$). Mục tiêu tối ưu là <b>tối thiểu hóa xác suất lỗi ký hiệu</b> (symbol error probability):</p>
        $$\\Pr_s(e) = \\Pr(\\boldsymbol{s}_R \\ne \\boldsymbol{s}_T) \\qquad (5.20)$$
        <p>Với một quan sát cụ thể $\\boldsymbol{r} = \\boldsymbol{\\rho}$, bài toán tối ưu có điều kiện là:</p>
        $$\\boldsymbol{s}_R = \\arg\\min_{\\boldsymbol{s}_R \\in \\bar{M}} \\Pr(\\boldsymbol{s}_R \\ne \\boldsymbol{s}_T \\mid \\boldsymbol{r} = \\boldsymbol{\\rho}) \\qquad (5.21)$$
        <p>Trong khung lý thuyết quyết định tổng quát, gọi $X$ là biến ngẫu nhiên ẩn (tín hiệu phát $\\boldsymbol{s}_T$) và $Y$ là biến ngẫu nhiên quan sát được (tín hiệu thu $\\boldsymbol{r}$):</p>
        <ul>
          <li><b>Xác suất tiên nghiệm (a priori):</b> $\\Pr(X = x)$ — xác suất phát ký hiệu $x$ trước khi quan sát $y$.</li>
          <li><b>Hàm khả năng (likelihood):</b> $\\Pr(Y = y \\mid X = x)$ — xác suất/mật độ quan sát được $y$ nếu biết trước đã phát $x$.</li>
          <li><b>Xác suất hậu nghiệm (a posteriori):</b> $\\Pr(X = x \\mid Y = y)$ — xác suất thực sự đã phát $x$ sau khi đã quan sát được $y$.</li>
          <li><b>Hàm ra quyết định (decision rule):</b> $d(y) = x'$, ánh xạ mỗi quan sát $y$ sang một ước lượng $x'$. Quyết định đúng khi $x' = x$.</li>
        </ul>
      `,
      svg: null
    },
    {
      heading: "5.5 Tiêu chuẩn MAP (Maximum a Posteriori)",
      bodyHtml: `
        <div class="th-def">
          <h4>Phát biểu tiêu chuẩn MAP</h4>
          <p>Với quan sát $Y = y$, tiêu chuẩn <b>MAP</b> chọn giá trị $x$ làm <b>cực đại hóa xác suất hậu nghiệm</b>:</p>
          $$d_{\\text{MAP}}(y) = \\arg\\max_{x} \\Pr(X = x \\mid Y = y) \\qquad (5.22)$$
          <p>Theo định lý Bayes: $\\Pr(X = x \\mid Y = y) = \\dfrac{\\Pr(Y = y \\mid X = x)\\Pr(X = x)}{\\Pr(Y = y)}$ (với $\\Pr(Y = y) &gt; 0$).</p>
        </div>
        <div class="th-thm">
          <h4>Chứng minh: MAP tối thiểu hóa xác suất ra quyết định sai</h4>
          <p>Đặt $X' = X'(Y)$ là quy tắc quyết định theo quan sát $Y$. Ta khai triển xác suất lỗi toàn phần:</p>
          $$\\begin{aligned}
          \\Pr(X' \\ne X) &= \\sum_{x} \\sum_{y} \\Pr(X' \\ne X,\\; X = x,\\; Y = y) \\qquad (5.23) \\\\
          &= \\sum_{x} \\sum_{y} \\Pr(X' \\ne X \\mid X = x,\\; Y = y)\\,\\Pr(X = x,\\; Y = y) \\qquad (5.24) \\\\
          &= \\sum_{x} \\sum_{y} \\Pr(X'(y) \\ne x \\mid X = x,\\; Y = y)\\,\\Pr(X = x \\mid Y = y)\\,\\Pr(Y = y) \\qquad (5.25)
          \\end{aligned}$$
          <p>Dùng hàm chỉ số Kronecker $\\delta_{z, x}$ (bằng $1$ nếu $z = x$ và bằng $0$ nếu $z \\ne x$), ta có $\\Pr(X'(y) \\ne x \\mid X = x, Y = y) = 1 - \\delta_{X'(y), x}$ (5.27). Đổi thứ tự tổng:</p>
          $$\\Pr(X' \\ne X) = \\sum_{y} \\left( \\sum_{x} (1 - \\delta_{X'(y), x})\\,\\Pr(X = x \\mid Y = y) \\right) \\Pr(Y = y) \\qquad (5.26)$$
          <p>Vì $\\Pr(Y = y) \\ge 0$ với mọi $y$, để tối thiểu hóa tổng trên ta chỉ cần chọn $X'(y) = z$ tối thiểu hóa biểu thức trong ngoặc cho <b>từng</b> $y$ (5.28):</p>
          $$\\sum_{x} (1 - \\delta_{z, x})\\,\\Pr(X = x \\mid Y = y) = \\sum_{x \\ne z} \\Pr(X = x \\mid Y = y) = 1 - \\Pr(X = z \\mid Y = y) \\qquad (5.29)$$
          <p>(sử dụng $\\sum_x \\Pr(X = x \\mid Y = y) = 1$). Vậy:</p>
          $$X'(y) = \\arg\\min_{x} \\big(1 - \\Pr(X = x \\mid Y = y)\\big) = \\arg\\max_{x} \\Pr(X = x \\mid Y = y) \\qquad (5.30)$$
          <p><b>Điều phải chứng minh!</b> Tiêu chuẩn MAP là bộ thu <b>Bayes tối ưu</b> (minimum probability of error receiver).</p>
        </div>
        <div class="th-note">
          <h4>Thuật toán 1 (MAP) &amp; So sánh với Mean, Median</h4>
          <p><b>Thuật toán MAP:</b> khởi tạo <code>max_prob = −∞</code>, <code>x* = ∅</code>. Duyệt mọi $x \\in X$: tính <code>prob = Pr(X = x | Y = y)</code>; nếu <code>prob &gt; max_prob</code> thì cập nhật <code>max_prob = prob</code> và <code>x* = x</code>. Trả về <code>x*</code>.</p>
          <p>Trên một phân phối xác suất bị lệch: <b>MAP</b> chọn đỉnh cao nhất (mode — cực đại xác suất trúng đúng giá trị), <b>Mean</b> là kỳ vọng (tâm khối lượng, bị kéo về phía đuôi dài), còn <b>Median</b> là trung vị (điểm chia đôi diện tích 50%–50%). Trong truyền thông số, MAP được dùng vì mục tiêu là tối đa hóa xác suất chọn đúng ký hiệu.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "5.6 Tiêu chuẩn ML (Maximum Likelihood)",
      bodyHtml: `
        <div class="th-def">
          <h4>Phát biểu tiêu chuẩn ML</h4>
          <p>Với quan sát $Y = y$, tiêu chuẩn <b>ML (Cực đại khả năng)</b> chọn giá trị $x$ tối đa hóa hàm khả năng (likelihood):</p>
          $$d_{\\text{ML}}(y) = \\arg\\max_{x} \\Pr(Y = y \\mid X = x) \\qquad (5.31)$$
        </div>
        <p><b>Mối liên hệ chặt chẽ giữa MAP và ML:</b> Áp dụng định lý Bayes vào tiêu chuẩn MAP (5.22):</p>
        $$\\Pr(X = x \\mid Y = y) = \\frac{\\Pr(Y = y \\mid X = x)\\,\\Pr(X = x)}{\\Pr(Y = y)} \\qquad (5.32)$$
        <p>Vì mẫu số $\\Pr(Y = y)$ dương và <b>không phụ thuộc vào $x$</b> (là hằng số khi tối ưu theo $x$ với $y$ đã cố định — lưu ý sách viết đơn giản hóa bước loại mẫu số), bài toán MAP tương đương với (5.33):</p>
        $$d_{\\text{MAP}}(y) = \\arg\\max_{x} \\Pr(Y = y \\mid X = x)\\,\\Pr(X = x)$$
        <p>Khi tất cả $m$ ký hiệu trong chùm tín hiệu có <b>xác suất tiên nghiệm đồng đều</b> (thường hợp lý với dữ liệu truyền đủ lớn):</p>
        $$\\Pr(X = x) = \\frac{1}{m}, \\qquad \\forall x \\in X \\qquad (5.34)$$
        <p>thì hằng số $1/m$ cũng được loại khỏi $\\arg\\max$, và tiêu chuẩn MAP rút gọn chính xác thành <b>tiêu chuẩn ML</b> (5.35):</p>
        $$d_{\\text{ML}}(y) = \\arg\\max_{x} \\Pr(Y = y \\mid X = x)$$
        <div class="th-note">
          <h4>Thuật toán 2 (ML) và khác biệt với MAP</h4>
          <p><b>Thuật toán ML:</b> duyệt mọi $x \\in X$, tính <code>prob = Pr(Y = y | X = x)</code>, trả về <code>x*</code> cho giá trị lớn nhất. Khác với MAP, tiêu chuẩn ML <b>không sử dụng thông tin tiên nghiệm $\\Pr(X)$</b> (ngầm giả định các ký hiệu đồng xác suất). Do đó: <b>ML tối ưu xác suất lỗi khi và chỉ khi các ký hiệu đồng xác suất</b>; nếu tiên nghiệm bị lệch, MAP cho xác suất lỗi nhỏ hơn ML.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "5.7 Vấn đề ra quyết định tại bộ thu trên kênh AWGN",
      bodyHtml: `
        <p>Áp dụng mô hình kênh AWGN $\\boldsymbol{r} = \\boldsymbol{s}_T + \\boldsymbol{n}$. Một biến ngẫu nhiên Gaussian 1 chiều $r \\sim \\mathcal{N}(\\mu, \\sigma^2)$ có hàm mật độ xác suất (5.36):</p>
        $$f_r(\\rho) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{(\\rho - \\mu)^2}{2\\sigma^2}\\right)$$
        <p>Với hai biến Gaussian độc lập cùng phương sai (5.37), mật độ đồng thời là tích hai hàm mật độ. Tổng quát, với vector $d$ chiều $\\boldsymbol{r} = (r_1, \\dots, r_d)$ gồm $d$ thành phần độc lập $r_j \\sim \\mathcal{N}(s_{ij}, N_0/2)$ (thay $\\sigma = \\sqrt{N_0/2} \\Rightarrow 2\\sigma^2 = N_0$ và $\\sigma\\sqrt{2\\pi} = \\sqrt{\\pi N_0}$):</p>
        $$f_{\\boldsymbol{r}}(\\boldsymbol{\\rho} \\mid \\boldsymbol{s}_T = \\boldsymbol{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d} \\exp\\left(-\\frac{\\sum_{j=1}^{d} (\\rho_j - s_{ij})^2}{N_0}\\right) \\qquad (5.38)$$
        <div class="th-thm">
          <h4>Tương đương ML ⇔ Khoảng cách Euclid ngắn nhất (Minimum Distance Rule)</h4>
          <p>Áp dụng tiêu chuẩn ML cho phân phối (5.38):</p>
          $$\\boldsymbol{s}_R = \\arg\\max_{\\boldsymbol{s}_i \\in \\bar{M}} \\frac{1}{(\\sqrt{\\pi N_0})^d} \\exp\\left(-\\frac{\\sum_{j=1}^{d} (\\rho_j - s_{ij})^2}{N_0}\\right) \\qquad (5.39\\text{--}5.40)$$
          <p>Loại bỏ hằng số dương $\\frac{1}{(\\sqrt{\\pi N_0})^d}$ và do hàm $\\exp(-x)$ <b>đơn điệu giảm</b> (với $N_0 &gt; 0$), cực đại hóa biểu thức trên tương đương với <b>cực tiểu hóa số mũ dương</b>:</p>
          $$\\boldsymbol{s}_R = \\arg\\min_{\\boldsymbol{s}_i \\in \\bar{M}} \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2 = \\arg\\min_{\\boldsymbol{s}_i \\in \\bar{M}} d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) \\qquad (5.41\\text{--}5.43)$$
          <p>trong đó $d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) = \\|\\boldsymbol{\\rho} - \\boldsymbol{s}_i\\|^2 = \\sum_{j=1}^d (\\rho_j - s_{ij})^2$ (5.42) là bình phương khoảng cách Euclid.</p>
        </div>
        <div class="th-thm">
          <h4>Mở rộng quan trọng: Quy tắc MAP khi tiên nghiệm KHÔNG đều</h4>
          <p>Khi $\\Pr(\\boldsymbol{s}_i)$ khác nhau, lấy $\\ln$ của $\\Pr(\\boldsymbol{s}_i)\\,f_{\\boldsymbol{r}}(\\boldsymbol{\\rho} \\mid \\boldsymbol{s}_i)$ và bỏ hằng số chung:</p>
          $$\\boldsymbol{s}_R = \\arg\\min_{\\boldsymbol{s}_i \\in \\bar{M}} \\left[ d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) - N_0 \\ln \\Pr(\\boldsymbol{s}_i) \\right]$$
          <p>Hệ quả trực quan: ký hiệu có xác suất phát lớn hơn ($\\ln \\Pr(\\boldsymbol{s}_i)$ ít âm hơn) được <b>ưu tiên nới rộng vùng quyết định</b> về phía ký hiệu ít xuất hiện hơn! Đặc biệt, với bài toán nhị phân 1D ($s_1 &lt; s_2$):</p>
          $$(\\rho - s_1)^2 - N_0 \\ln \\Pr(s_1) \\lesseqqgtr (\\rho - s_2)^2 - N_0 \\ln \\Pr(s_2)$$
          <p>Ngưỡng quyết định tối ưu dịch chuyển khỏi trung điểm $\\frac{s_1 + s_2}{2}$ thành:</p>
          $$\\tau_{\\text{MAP}} = \\frac{s_1 + s_2}{2} + \\frac{N_0}{2(s_2 - s_1)} \\ln \\frac{\\Pr(s_1)}{\\Pr(s_2)}$$
          <p>Nếu $s_1 = -\\sqrt{E},\\; s_2 = +\\sqrt{E}$ thì $\\tau_{\\text{MAP}} = \\dfrac{N_0}{4\\sqrt{E}}\\ln\\dfrac{\\Pr(s_1)}{\\Pr(s_2)}$. (Khi $\\Pr(s_1) = \\Pr(s_2)$ thì $\\ln 1 = 0 \\Rightarrow \\tau_{\\text{MAP}} = 0 = \\tau_{\\text{ML}}$).</p>
        </div>
        <details class="th-ex">
          <summary>📝 Ví dụ 5.1: Hiệu chỉnh ngưỡng quyết định 1D khi tiên nghiệm lệch (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Cho tín hiệu BPSK 1D với $s_1 = -2$ và $s_2 = +2$, nhiễu AWGN có $N_0 = 4$ (tức phương sai mỗi chiều $\\sigma^2 = N_0/2 = 2$). Biết xác suất phát lệch: $\\Pr(s_1) = 0.8$, $\\Pr(s_2) = 0.2$. Giả sử bộ thu đo được $\\rho = +0.3$.</p>
            <ul>
              <li><b>Theo tiêu chuẩn ML</b> (giả định tiên nghiệm đều): ngưỡng là trung điểm $\\tau_{\\text{ML}} = 0$. Vì $\\rho = +0.3 &gt; 0$ nên ML quyết định $s_R = s_2 = +2$.</li>
              <li><b>Theo tiêu chuẩn MAP</b> (tối thiểu hóa lỗi thực sự): tính ngưỡng hiệu chỉnh:
                $$\\tau_{\\text{MAP}} = \\frac{-2 + 2}{2} + \\frac{4}{2(2 - (-2))} \\ln\\frac{0.8}{0.2} = 0 + \\frac{4}{8}\\ln 4 = 0.5 \\times 1.3863 \\approx +0.693$$
                Vì $\\rho = +0.3 &lt; +0.693$ nên MAP quyết định $s_R = s_1 = -2$!</li>
              <li><i>Kiểm chứng bằng công thức tổng quát:</i>
                <ul>
                  <li>$s_1$: $(0.3 - (-2))^2 - 4\\ln(0.8) = 5.29 - 4(-0.2231) = 6.183$.</li>
                  <li>$s_2$: $(0.3 - 2)^2 - 4\\ln(0.2) = 2.89 - 4(-1.6094) = 9.328$.</li>
                </ul>
                Rõ ràng $6.183 &lt; 9.328$, chọn $s_1$. Chú ý rằng khi SNR rất cao ($N_0 \\to 0$), $\\tau_{\\text{MAP}} \\to \\tau_{\\text{ML}} = 0$.</li>
            </ul>
          </div>
        </details>
        <details class="th-ex">
          <summary>📝 Ví dụ 5.2: Ra quyết định ML trong không gian 2D (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Cho chùm 3 điểm trong 2D (xem hình Voronoi bên dưới): $\\boldsymbol{s}_1 = (-1.5, -1)$, $\\boldsymbol{s}_2 = (1.5, -1)$, $\\boldsymbol{s}_3 = (0, 1.5)$. Giả sử nhận được $\\boldsymbol{\\rho} = (0.7, 0.6)$. Tìm quyết định ML.</p>
            <ul>
              <li>$d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_1) = (0.7 - (-1.5))^2 + (0.6 - (-1))^2 = 2.2^2 + 1.6^2 = 4.84 + 2.56 = 7.40$.</li>
              <li>$d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_2) = (0.7 - 1.5)^2 + (0.6 - (-1))^2 = (-0.8)^2 + 1.6^2 = 0.64 + 2.56 = 3.20$.</li>
              <li>$d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_3) = (0.7 - 0)^2 + (0.6 - 1.5)^2 = 0.7^2 + (-0.9)^2 = 0.49 + 0.81 = 1.30$.</li>
            </ul>
            <p><b>Kết luận:</b> $\\boldsymbol{s}_3$ có bình phương khoảng cách nhỏ nhất ($1.30$), nên bộ thu ML chọn $\\boldsymbol{s}_R = \\boldsymbol{s}_3$.</p>
          </div>
        </details>
      `,
      svg: null
    },
    {
      heading: "5.8 Vùng Voronoi",
      bodyHtml: `
        <div class="th-def">
          <h4>Định nghĩa vùng quyết định Voronoi</h4>
          <p><b>Vùng Voronoi</b> $V(\\boldsymbol{s}_i)$ của tín hiệu $\\boldsymbol{s}_i \\in \\bar{M}$ là tập hợp tất cả các vector nhận $\\boldsymbol{\\rho} \\in \\mathbb{R}^d$ mà bộ thu sẽ đưa ra quyết định $\\boldsymbol{s}_R = \\boldsymbol{s}_i$:</p>
          $$V(\\boldsymbol{s}_i) = \\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\mid \\boldsymbol{s}_R = \\boldsymbol{s}_i\\} \\qquad (5.44)$$
          <p>Dưới tiêu chuẩn ML trên kênh AWGN (khoảng cách Euclid ngắn nhất), vùng Voronoi được xác định bởi:</p>
          $$V(\\boldsymbol{s}_i) = \\left\\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\;\\middle|\\; d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) \\le d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}),\\; \\forall \\boldsymbol{s} \\in \\bar{M}\\right\\} \\qquad (5.45)$$
        </div>
        <p>Quy tắc ra quyết định ML trở nên vô cùng trực quan: <i>nếu $\\boldsymbol{\\rho} \\in V(\\boldsymbol{s}_i)$ thì quyết định $\\boldsymbol{s}_R = \\boldsymbol{s}_i$</i>.</p>
        <h4>Các tính chất hình học của vùng Voronoi (tiêu chuẩn ML)</h4>
        <ul>
          <li><b>Ranh giới phân chia:</b> biên giữa hai vùng lân cận $V(\\boldsymbol{s}_i)$ và $V(\\boldsymbol{s}_k)$ là một phần của <b>đường trung trực</b> (trong 2D) hoặc <b>siêu phẳng trung trực</b> (trong $\\mathbb{R}^d$) của đoạn thẳng nối $\\boldsymbol{s}_i$ và $\\boldsymbol{s}_k$ — tập hợp các điểm cách đều cả hai tâm.</li>
          <li><b>Tính lồi:</b> mỗi vùng Voronoi là giao của các nửa không gian đóng nên luôn là một <b>tập lồi</b> (có thể đóng/bị chặn đối với các điểm bên trong, hoặc không bị chặn đối với các điểm ở rìa ngoài chùm tín hiệu).</li>
          <li><b>Phân hoạch không gian:</b> các vùng Voronoi phủ kín toàn bộ $\\mathbb{R}^d$ và không chồng lấn phần trong. (Điểm nằm đúng trên biên quyết định được chọn tùy ý theo quy ước tie-breaking, xác suất rơi đúng lên biên trong AWGN liên tục bằng $0$.)</li>
          <li><b>Trường hợp 2 điểm (1D hoặc 2D):</b> ranh giới là 1 đường trung trực chia đôi không gian làm 2 nửa. <b>Trường hợp 3 điểm không thẳng hàng:</b> 3 tia trung trực gặp nhau tại tâm đường tròn ngoại tiếp tam giác $(s_1, s_2, s_3)$ như minh họa bên dưới.</li>
        </ul>
      `,
      svg: {
        kind: "constellation",
        dim: 2,
        xRange: [-3, 3],
        yRange: [-2.5, 2.5],
        points: [
          { x: -1.5, y: -1, label: "s₁" },
          { x: 1.5, y: -1, label: "s₂" },
          { x: 0, y: 1.5, label: "s₃" }
        ],
        boundaries: [
          [0, -0.2, 0, -2.5],
          [0, -0.2, -3, 1.6],
          [0, -0.2, 3, 1.6]
        ],
        rx: { x: 0.7, y: 0.6, label: "ρ (0.7, 0.6)" },
        caption: "Phân vùng Voronoi 2D cho 3 tín hiệu (giao điểm 3 tia trung trực là tâm ngoại tiếp (0, −0.2)); ρ thuộc V(s₃)"
      }
    },
    {
      heading: "5.9 Tổng kết chương",
      bodyHtml: `
        <ul>
          <li>Trong kênh AWGN lý tưởng không có ISI, bộ thu có thể xử lý <b>độc lập</b> từng chu kỳ ký hiệu $[kT, (k+1)T)$.</li>
          <li>Chiếu $r(t) = s(t) + n(t)$ lên cơ sở trực chuẩn $B$ thu được $\\boldsymbol{r} = \\boldsymbol{s}_T + \\boldsymbol{n}$, trong đó các thành phần nhiễu $n_j \\sim \\mathcal{N}(0, N_0/2)$ <b>đôi một độc lập thống kê</b>.</li>
          <li>Theo <b>định lý không liên quan</b>, thành phần nhiễu ngoài không gian $e(t) \\perp S$ không chứa thông tin về $s(t)$; vector $\\boldsymbol{r} \\in \\mathbb{R}^d$ là thống kê đầy đủ.</li>
          <li><b>Tiêu chuẩn MAP</b> cực đại hóa $\\Pr(\\boldsymbol{s}_i \\mid \\boldsymbol{\\rho})$ và là quy tắc tối ưu tuyệt đối (tối thiểu hóa $\\Pr_s(e)$). Khi các ký hiệu đồng xác suất, MAP rút gọn về <b>tiêu chuẩn ML</b> cực đại hóa $f_{\\boldsymbol{r}}(\\boldsymbol{\\rho} \\mid \\boldsymbol{s}_i)$.</li>
          <li>Trên kênh AWGN, tiêu chuẩn ML tương đương với <b>khoảng cách Euclid ngắn nhất</b> $\\arg\\min_i \\|\\boldsymbol{\\rho} - \\boldsymbol{s}_i\\|^2$, chia không gian $\\mathbb{R}^d$ thành các <b>vùng Voronoi</b> ngăn cách bởi các siêu phẳng trung trực. Khi tiên nghiệm lệch, MAP dịch ngưỡng theo số hạng $-N_0 \\ln \\Pr(\\boldsymbol{s}_i)$.</li>
        </ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm phương sai nhiễu từng chiều là N₀ thay vì N₀/2: do Gₙ(f) = N₀/2 và bⱼ(t) có năng lượng đơn vị, phương sai là σ² = N₀/2, nên mẫu số trong mũ Gaussian là 2σ² = N₀ (KHÔNG phải 2N₀).",
    "Áp dụng ML (khoảng cách gần nhất / đường trung trực) khi đề bài cho xác suất tiên nghiệm KHÔNG bằng nhau: phải dùng MAP với hiệu chỉnh −N₀ ln Pr(sᵢ)!",
    "Sai dấu trong công thức dịch ngưỡng MAP 1D: ngưỡng luôn dịch VỀ PHÍA tín hiệu ít xác suất hơn để nới rộng vùng cho tín hiệu phổ biến hơn. Kiểm tra nhanh: nếu Pr(s₁) > Pr(s₂) với s₁ < s₂ thì τ_MAP > (s₁ + s₂)/2.",
    "Nhầm vai trò của nhiễu ngoài e(t): e(t) không hề bị 'khử' đi trước khi tính phép chiếu, mà bản thân phép chiếu rⱼ = ∫ r(t)bⱼ(t)dt tự động loại bỏ e(t) vì e(t) trực giao với mọi bⱼ(t).",
    "Khi kiểm tra tính độc lập giữa hai biến ngẫu nhiên nhiễu nᵢ và nⱼ: chỉ nói không tương quan là chưa đủ trong trường hợp tổng quát; phải nhấn mạnh chúng đồng thời Gaussian nên không tương quan ⇒ độc lập thống kê."
  ]
});
