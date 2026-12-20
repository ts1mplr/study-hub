window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 6,
  title: "Kiến trúc bộ thu",
  slide: "Lec04.3",
  summary: "Chương này hiện thực hóa lý thuyết ra quyết định Chương 5 thành 3 kiến trúc phần cứng/thuật toán bộ thu tối ưu trên kênh AWGN: (1) Bộ thu theo không gian tín hiệu dùng ngân hàng d bộ tích phân trên cơ sở trực chuẩn, (2) Bộ thu phối hợp / Bộ lọc phối hợp (Matched Filter h(t) = b(T−t) hoặc s(T−t) kèm chứng minh SNR_max = 2E/N₀ bằng bất đẳng thức Cauchy–Schwarz), và (3) Bộ thu tương quan trực tiếp (Correlator) với số hạng bù năng lượng −½Eₛᵢ cùng chứng minh tương đương với MF tại đúng thời điểm t = T.",
  sections: [
    {
      heading: "6.1 Bộ thu theo không gian tín hiệu (Ngân hàng tích phân cơ sở)",
      bodyHtml: `
        <p>Xét chùm tín hiệu $M = \\{s_1(t), \\dots, s_m(t)\\}$ xác định trên $[0, T]$ có cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$ ($d \\le m$). Nhận tín hiệu liên tục $\\rho(t)$ trên $0 \\le t &lt; T$, bộ thu theo không gian tín hiệu thực hiện đúng 3 bước:</p>
        <ol>
          <li><b>Bước 1 — Ngân hàng $d$ bộ tích phân (tính phép chiếu):</b> Tín hiệu $\\rho(t)$ được đưa song song vào $d$ nhánh; ở nhánh thứ $j$, $\\rho(t)$ được nhân với hàm cơ sở $b_j(t)$ rồi lấy tích phân trên $[0, T]$:
            $$\\rho_j = \\int_{0}^{T} \\rho(t)\\, b_j(t)\\,dt, \\qquad \\forall j = 1, \\dots, d \\qquad (6.1)$$
            Đầu ra của $d$ bộ tích phân hợp thành vector rời rạc $\\boldsymbol{\\rho} = (\\rho_1, \\dots, \\rho_j, \\dots, \\rho_d) \\in \\mathbb{R}^d$. (Sau mỗi chu kỳ $T$, mạch tích phân phải được lấy mẫu và <b>xóa về 0 (reset)</b> trước khi xử lý ký hiệu kế tiếp.)</li>
          <li><b>Bước 2 — Khối ra quyết định (ML / Voronoi):</b> Dùng tiêu chuẩn ML trên kênh AWGN, tìm điểm $\\boldsymbol{s}_R \\in \\bar{M}$ có khoảng cách Euclid tới $\\boldsymbol{\\rho}$ nhỏ nhất (hoặc kiểm tra $\\boldsymbol{\\rho} \\in V(\\boldsymbol{s}_R)$).</li>
          <li><b>Bước 3 — Khối ánh xạ ngược (Demapper):</b> Khôi phục vector bit nhị phân thông qua hàm ánh xạ ngược của bộ gán nhãn bên phát:
            $$\\boldsymbol{u}_R = e^{-1}(\\boldsymbol{s}_R) \\qquad (6.2)$$
          </li>
        </ol>
        <div class="th-note">
          <h4>Sơ đồ dòng tín hiệu &amp; Đánh giá</h4>
          <p><code>ρ(t)</code> → <b>[× b₁(t) → ∫₀ᵀ → ρ₁; ...; × b_d(t) → ∫₀ᵀ → ρ_d]</b> → <b>[Quyết định ML / Voronoi: s_R]</b> → <b>[Ánh xạ ngược e⁻¹]</b> → <code>u_R</code>.</p>
          <p><b>Ưu điểm:</b> tối ưu theo tiêu chuẩn ML trong môi trường AWGN, áp dụng được cho hầu hết sơ đồ điều chế (ASK, PSK, FSK, QAM) và chỉ cần đúng $d$ nhánh phần cứng ngay cả khi $m$ rất lớn. <b>Yêu cầu:</b> cần đồng bộ chính xác về thời gian ($T$) và pha sóng mang với máy phát.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "6.2 Bộ thu phối hợp (Chiếu bằng lọc tuyến tính &amp; Bù năng lượng Eₛᵢ/2)",
      bodyHtml: `
        <p>Thay vì thực hiện phép nhân và tích phân trực tiếp bằng bộ tích phân, ta có thể thay bằng một <b>bộ lọc tuyến tính bất biến theo thời gian</b> có đáp ứng xung được thiết kế "phối hợp" với tín hiệu cần phát hiện — gọi là <b>Bộ lọc phối hợp (Matched Filter — MF)</b>.</p>
        <p>Nhắc lại đầu ra của bộ lọc có đáp ứng xung $h(t)$ khi tín hiệu vào là $x(t)$ (tích chập liên tục):</p>
        $$y(t) = x(t) \\otimes h(t) = \\int_{-\\infty}^{+\\infty} x(\\tau)\\, h(t - \\tau)\\,d\\tau \\qquad (6.3)$$
        <div class="th-def">
          <h4>Cách 1: Ngân hàng $d$ bộ lọc phối hợp theo cơ sở trực chuẩn $b_j(t)$ (giáo trình 6.2)</h4>
          <p>Với mỗi hàm cơ sở $b_j(t)$ xác định trên $[0, T]$ (bằng $0$ ngoài $[0, T]$), thiết kế đáp ứng xung đảo thời gian và dịch trễ $T$:</p>
          $$h_j(t) = b_j(T - t)$$
          <p>Đầu ra khi đưa $\\rho(t)$ vào bộ lọc thứ $j$ là (6.4):</p>
          $$y_j(t) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau)\\, h_j(t - \\tau)\\,d\\tau = \\int_{-\\infty}^{+\\infty} \\rho(\\tau)\\, b_j(T - t + \\tau)\\,d\\tau$$
          <p>Lấy mẫu đầu ra tại đúng thời điểm <b>$t = T$</b> (6.5):</p>
          $$y_j(t = T) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau)\\, b_j(\\tau)\\,d\\tau = \\int_{0}^{T} \\rho(\\tau)\\, b_j(\\tau)\\,d\\tau = \\rho_j$$
          <p>Giá trị mẫu $y_j(T)$ bằng <b>chính xác</b> kết quả phép chiếu $\\rho_j$ của bộ tích phân. Sau đó $\\boldsymbol{\\rho} = (y_1(T), \\dots, y_d(T))$ được đưa vào khối quyết định khoảng cách Euclid (hoặc Voronoi) như ở mục 6.1.</p>
        </div>
        <div class="th-def">
          <h4>Cách 2: Chiếu trực tiếp lên từng tín hiệu $s_i(t)$ &amp; Bù năng lượng $-\\frac{1}{2}E_{s_i}$</h4>
          <p>Thay vì tách qua cơ sở trực chuẩn $b_j(t)$, ta cũng có thể thiết kế $m$ bộ lọc phối hợp trực tiếp với từng dạng sóng tín hiệu trong chùm: $h_i(t) = s_i(T - t)$ ($i = 1, \\dots, m$). Tại $t = T$, đầu ra nhánh thứ $i$ là:</p>
          $$y_i(T) = \\int_{0}^{T} \\rho(\\tau)\\, s_i(\\tau)\\,d\\tau = \\sum_{j=1}^{d} \\rho_j s_{ij}$$
          <p>Tuy nhiên, nếu các tín hiệu trong chùm có <b>năng lượng $E_{s_i}$ khác nhau</b> (như ASK, OOK, 16-QAM), ta <b>KHÔNG được</b> chọn trực tiếp $\\arg\\max_i y_i(T)$! Từ tiêu chuẩn cực tiểu bình phương khoảng cách Euclid:</p>
          $$d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) = \\|\\boldsymbol{\\rho}\\|^2 - 2 \\sum_{j=1}^{d} \\rho_j s_{ij} + \\underbrace{\\sum_{j=1}^{d} s_{ij}^2}_{E_{s_i}}$$
          <p>bỏ $\\|\\boldsymbol{\\rho}\\|^2$ và chia cho $-2$, ta bắt buộc phải cộng thêm số hạng <b>bù năng lượng (bias term) $-\\frac{1}{2}E_{s_i}$</b>:</p>
          $$\\boldsymbol{s}_R = \\arg\\max_{s_i \\in M} \\left( y_i(T) - \\frac{1}{2}E_{s_i} \\right) = \\arg\\max_{s_i \\in M} \\left( \\int_{0}^{T} \\rho(t)\\,s_i(t)\\,dt - \\frac{1}{2}E_{s_i} \\right)$$
          <p>(Chỉ khi mọi ký hiệu có cùng năng lượng $E_{s_1} = \\dots = E_{s_m}$ như BPSK, QPSK, $m$-PSK, BFSK thì số hạng $-\\frac{1}{2}E_{s_i}$ mới là hằng số chung và có thể bỏ qua.)</p>
        </div>
        <div class="th-note">
          <h4>Ưu thế nổi bật của bộ lọc phối hợp so với bộ tích phân</h4>
          <p>Bộ lọc phối hợp là bộ lọc tuyến tính tối ưu theo tiêu chí cực đại SNR tại thời điểm lấy mẫu trong AWGN. Khác với phép tích phân thuần túy vốn hợp nhất với xung chữ nhật, bộ lọc phối hợp xử lý hiệu quả với <b>mọi dạng xung bất kỳ</b> (ví dụ xung raised-cosine, xung Gauss, sóng mang điều chế) và đặc biệt thông dụng trong radar, sonar, nhận dạng mẫu.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "6.3 Thiết kế bộ thu hoàn chỉnh theo thời gian",
      bodyHtml: `
        <p>Hai mục 6.1 và 6.2 mới xét một chu kỳ gốc $[0, T]$. Để thu một luồng tín hiệu liên tục gồm vô số ký hiệu nối tiếp nhau, ta dịch chùm tín hiệu $M$ và cơ sở trực chuẩn $B$ dọc theo trục thời gian.</p>
        <ul>
          <li><b>Chu kỳ gốc $[0, T]$ ($n = 0$):</b> $\\rho_j[0] = \\int_{0}^{T} \\rho(t)\\, b_j(t)\\,dt$ (6.6).</li>
          <li><b>Chu kỳ thứ 2 $[T, 2T]$ ($n = 1$):</b> dịch $s_i'(t) = s_i(t - T)$ (6.7) và $b_j'(t) = b_j(t - T)$ (6.8), phép chiếu là:
            $$\\rho_j[1] = \\int_{T}^{2T} \\rho(t)\\, b_j'(t)\\,dt \\qquad (6.9)$$
          </li>
          <li><b>Chu kỳ tổng quát thứ $n$: $[nT, (n+1)T]$:</b>
            $$s_i'(t) = s_i(t - nT), \\quad \\forall i = 1, \\dots, m \\qquad (6.10)$$
            $$b_j'(t) = b_j(t - nT), \\quad \\forall j = 1, \\dots, d \\qquad (6.11)$$
            $$\\rho_j[n] = \\int_{nT}^{(n+1)T} \\rho(t)\\, b_j'(t)\\,dt \\qquad (6.12)$$
          </li>
        </ul>
        <p>Lưu ý rằng với bộ tích phân, sau mỗi chu kỳ kết thúc tại $(n+1)T$, bộ thu phải lấy mẫu $\\rho_j[n]$ rồi xóa bộ tích phân về $0$ để sẵn sàng cho chu kỳ tiếp theo.</p>
      `,
      svg: null
    },
    {
      heading: "6.4 Bộ lọc phối hợp theo thời gian &amp; Chứng minh tối ưu SNR",
      bodyHtml: `
        <p>Một lợi thế kỹ thuật lớn của bộ lọc phối hợp $h_j(t) = b_j(T - t)$ là <b>không cần thay đổi bộ lọc hay reset tích phân</b> qua từng chu kỳ: lấy mẫu đầu ra của bộ lọc cố định tại các bội số $t = (n + 1)T$ (tần số lấy mẫu $R = 1/T$) thu được chính xác $\\rho_j[n]$:</p>
        $$y_j\\big(t = (n+1)T\\big) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau)\\, b_j\\big(T - (n+1)T + \\tau\\big)\\,d\\tau = \\int_{nT}^{(n+1)T} \\rho(\\tau)\\, b_j(\\tau - nT)\\,d\\tau = \\rho_j[n] \\qquad (6.13)$$
        <p>Chú ý mối liên hệ giữa tốc độ bit $R_b$, số bit mỗi ký hiệu $k = \\log_2 m$ và tốc độ lấy mẫu (tốc độ ký hiệu / Baud rate) $R$:</p>
        $$T = k T_b, \\qquad R = \\frac{1}{T} = \\frac{R_b}{k} = \\frac{R_b}{\\log_2 m}$$
        <p><b>Ví dụ 6.1 (Sách giáo khoa):</b> Với $m = 4$ ký hiệu (<code>00</code>, <code>01</code>, <code>10</code>, <code>11</code>), $k = \\log_2 4 = 2$ bit/ký hiệu nên tốc độ ký hiệu và tần số lấy mẫu đầu ra MF là $R = 1/T = R_b / 2$ (6.14).</p>
        <div class="th-thm">
          <h4>Định lý: Bộ lọc phối hợp tối ưu hóa SNR (Chứng minh bằng Cauchy–Schwarz)</h4>
          <p>Xét tín hiệu $s(t)$ năng lượng hữu hạn $E = \\int_0^T s^2(t)\\,dt$ truyền qua kênh AWGN có mật độ phổ hai phía $G_n(f) = N_0/2$, đi vào bộ lọc tuyến tính bất kỳ có đáp ứng xung $h(t)$ (đáp ứng tần số $H(f)$) và lấy mẫu tại $t = T$. Tỷ số tín hiệu trên nhiễu (SNR) tại đầu ra đạt cực đại:</p>
          $$\\mathrm{SNR}_{\\max}(T) = \\frac{2E}{N_0}$$
          <p>khi và chỉ khi bộ lọc là <b>bộ lọc phối hợp</b>: $h(t) = K\\, s(T - t)$ (với tín hiệu thực, hằng số $K \\ne 0$).</p>
          <p><b>Chứng minh (miền tần số — Cauchy–Schwarz):</b></p>
          <ol>
            <li>Thành phần tín hiệu đầu ra tại $t = T$:
              $$y_s(T) = \\int_{-\\infty}^{+\\infty} S(f)\\, H(f)\\, e^{j2\\pi f T}\\,df$$
            </li>
            <li>Công suất (phương sai) nhiễu đầu ra (do $G_{n,\\text{out}}(f) = |H(f)|^2 G_n(f) = \\frac{N_0}{2}|H(f)|^2$):
              $$\\sigma_n^2 = \\mathbb{E}\\{y_n^2(T)\\} = \\frac{N_0}{2} \\int_{-\\infty}^{+\\infty} |H(f)|^2\\,df$$
            </li>
            <li>Tỷ số tín hiệu trên nhiễu tại $t = T$:
              $$\\mathrm{SNR}(T) = \\frac{|y_s(T)|^2}{\\sigma_n^2} = \\frac{\\left|\\int_{-\\infty}^{+\\infty} H(f)\\, \\big[S(f) e^{j2\\pi f T}\\big]\\,df\\right|^2}{\\frac{N_0}{2} \\int_{-\\infty}^{+\\infty} |H(f)|^2\\,df}$$
            </li>
            <li>Áp dụng <b>bất đẳng thức Cauchy–Schwarz</b>: $\\left|\\int A(f) B(f)\\,df\\right|^2 \\le \\left(\\int |A(f)|^2\\,df\\right)\\left(\\int |B(f)|^2\\,df\\right)$ với $A(f) = H(f)$ và $B(f) = S(f)e^{j2\\pi fT}$:
              $$\\mathrm{SNR}(T) \\le \\frac{\\left(\\int_{-\\infty}^{+\\infty} |H(f)|^2\\,df\\right)\\left(\\int_{-\\infty}^{+\\infty} |S(f)|^2\\,df\\right)}{\\frac{N_0}{2}\\int_{-\\infty}^{+\\infty} |H(f)|^2\\,df} = \\frac{2}{N_0} \\int_{-\\infty}^{+\\infty} |S(f)|^2\\,df = \\frac{2E}{N_0}$$
              (bước cuối dùng định lý Parseval: $\\int |S(f)|^2\\,df = \\int s^2(t)\\,dt = E$).</li>
            <li><b>Điều kiện dấu bằng:</b> xảy ra khi và chỉ khi $A(f) = K\\, B^*(f)$, tức:
              $$H(f) = K\\, S^*(f)\\, e^{-j2\\pi f T}$$
              Biến đổi Fourier ngược (với tín hiệu thực $s(t) \\in \\mathbb{R}$, $\\mathcal{F}^{-1}\\{S^*(f)\\} = s(-t)$):
              $$h(t) = K\\, s(T - t)$$
              <i>(Hệ quả đáng chú ý: $\\mathrm{SNR}_{\\max}$ chỉ phụ thuộc vào <b>năng lượng $E$</b> của tín hiệu và $N_0$, hoàn toàn không phụ thuộc vào hình dạng xung $s(t)$!)</i></li>
          </ol>
        </div>
        <div class="th-note">
          <h4>Đồng bộ ký hiệu &amp; Nhược điểm thực tế của MF</h4>
          <ul>
            <li><b>Đồng bộ ký hiệu (Symbol synchronization):</b> do bộ dao động (oscillator) ở máy phát và máy thu không thể giống hệt nhau tuyệt đối, cần khôi phục tốc độ $R = 1/T$ và pha lấy mẫu từ tín hiệu thu để lấy mẫu đúng đỉnh $t = (n+1)T$. Khi có nhiễu AWGN, việc đồng bộ trở nên khó khăn hơn nhiều do méo dạng tín hiệu.</li>
            <li><b>Tính nhân quả (Causality):</b> nếu $s(t) = 0$ ngoài $[0, T]$, thì $h(t) = s(T - t) = 0$ với mọi $t &lt; 0$ nên bộ lọc <b>khả thi nhân quả</b>. Nếu xung kéo dài vô hạn (như $\\mathrm{sinc}$), ta cần cắt ngắn và trễ thích hợp.</li>
            <li><b>Giới hạn ứng dụng:</b> MF chỉ tối ưu trong môi trường <b>nhiễu trắng Gaussian</b>; với nhiễu màu, fading đa đường hoặc nhiễu đa người dùng, hiệu suất giảm và cần kết hợp lọc thích nghi/cân bằng kênh. Ngoài ra, MF đòi hỏi biết chính xác dạng xung, pha, thời điểm phát và có chi phí tính toán cao với xung phức tạp.</li>
          </ul>
        </div>
        <details class="th-ex">
          <summary>📝 Ví dụ 6.2 (Bài tập 6.1 SGK): Bộ lọc phối hợp cho xung chữ nhật s(t) = 1 trên [0, T] (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Cho $s(t) = 1$ với $0 \\le t \\le T$ và $s(t) = 0$ với $t$ khác (6.22).</p>
            <ol>
              <li><b>Năng lượng tín hiệu:</b> $E = \\int_0^T 1^2\\,dt = T$.</li>
              <li><b>Đáp ứng xung bộ lọc phối hợp (chọn $K = 1$):</b>
                $$h(t) = s(T - t) = \\begin{cases} 1, &amp; 0 \\le t \\le T \\\\ 0, &amp; t \\notin [0, T] \\end{cases}$$
                (Với xung chữ nhật đối xứng trên $[0, T]$, $h(t)$ có dạng giống hệt $s(t)$!)</li>
              <li><b>Đáp ứng đầu ra tích chập $y(t) = s(t) \\otimes h(t)$:</b>
                $$y(t) = \\begin{cases} t, &amp; 0 \\le t \\le T \\\\ 2T - t, &amp; T &lt; t \\le 2T \\\\ 0, &amp; t \\notin [0, 2T] \\end{cases}$$
                Đồ thị $y(t)$ là một <b>xung tam giác</b> trên $[0, 2T]$ đạt đỉnh cực đại $y(T) = T = E$ tại đúng $t = T$ (xem hình minh họa với $T = 2$).</li>
              <li><b>SNR cực đại tại $t = T$:</b>
                $$\\mathrm{SNR}_{\\max}(T) = \\frac{2E}{N_0} = \\frac{2T}{N_0}$$
                (Kiểm tra trực tiếp: $y_s^2(T) = T^2$, $\\sigma_n^2 = \\frac{N_0}{2}\\int_0^T 1^2\\,dt = \\frac{N_0 T}{2} \\Rightarrow \\mathrm{SNR}(T) = \\frac{T^2}{N_0 T / 2} = \\frac{2T}{N_0}$.)</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "transform",
        xMin: -0.5,
        xMax: 4.5,
        yMin: -0.4,
        yMax: 2.5,
        title: "Biên độ",
        series: [
          {
            color: "mute",
            dashed: true,
            label: "s(t) = h(t) [T=2]",
            points: [[-0.4, 0], [0, 0], [0, 1], [2, 1], [2, 0], [4.4, 0]]
          },
          {
            color: "primary",
            label: "y(t) = s(t) ⊗ h(t)",
            points: [[-0.4, 0], [0, 0], [2, 2], [4, 0], [4.4, 0]]
          }
        ],
        caption: "Đầu ra y(t) của bộ lọc phối hợp cho xung chữ nhật T = 2 có dạng tam giác đạt đỉnh E = 2 tại đúng t = T = 2"
      }
    },
    {
      heading: "6.5 Bộ thu tương quan (Correlator Receiver)",
      bodyHtml: `
        <p>Thay vì chiếu tín hiệu thu $\\rho(t)$ lên $d$ hàm cơ sở trực chuẩn $b_1(t), \\dots, b_d(t)$, <b>bộ thu tương quan (correlation receiver)</b> nhân trực tiếp $\\rho(t)$ với từng tín hiệu mẫu $s_i(t)$ ($i = 1, \\dots, m$) trong chùm tín hiệu, tích phân trên $[0, T]$, lấy mẫu và reset tại $t = T$.</p>
        <h4>Dẫn xuất đầy đủ từ tiêu chuẩn ML (6.15–6.21)</h4>
        <p>Bắt đầu từ quy tắc khoảng cách Euclid tối thiểu (6.15), khai triển bình phương khoảng cách (6.16):</p>
        $$d_E^2(\\boldsymbol{\\rho}, \\boldsymbol{s}_i) = \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2 = \\sum_{j=1}^{d} \\rho_j^2 + \\sum_{j=1}^{d} s_{ij}^2 - 2 \\sum_{j=1}^{d} \\rho_j s_{ij}$$
        <p>Loại bỏ số hạng $\\sum_{j=1}^d \\rho_j^2$ không phụ thuộc vào $s_i$ và chia cho $-2$ để đổi $\\arg\\min$ thành $\\arg\\max$ (6.17–6.19):</p>
        $$\\boldsymbol{s}_R = \\arg\\max_{\\boldsymbol{s}_i \\in \\bar{M}} \\left( \\sum_{j=1}^{d} \\rho_j s_{ij} - \\frac{1}{2} E_{s_i} \\right)$$
        <p>Biến đổi tổng $\\sum_{j=1}^d \\rho_j s_{ij}$ về dạng tích phân trực tiếp theo thời gian (6.20):</p>
        $$\\int_{0}^{T} \\rho(t)\\, s_i(t)\\,dt \\overset{(a)}{=} \\int_{0}^{T} \\rho(t) \\left(\\sum_{j=1}^{d} s_{ij} b_j(t)\\right) dt = \\sum_{j=1}^{d} s_{ij} \\int_{0}^{T} \\rho(t)\\, b_j(t)\\,dt \\overset{(b)}{=} \\sum_{j=1}^{d} s_{ij} \\rho_j$$
        <p>Thay (6.20) vào (6.19), ta thu được <b>quy tắc quyết định của bộ thu tương quan</b> (6.21):</p>
        $$\\boldsymbol{s}_R = \\arg\\max_{s_i \\in M} \\left( \\int_{0}^{T} \\rho(t)\\, s_i(t)\\,dt - \\frac{1}{2} E_{s_i} \\right)$$
        <div class="th-thm">
          <h4>Chứng minh tương đương giữa Bộ thu tương quan và Bộ lọc phối hợp tại $t = T$</h4>
          <p>Xét bộ lọc phối hợp có đáp ứng xung $h_i(t) = s_i(T - t)$ và bộ tương quan nhân $\\rho(t)$ với $s_i(t)$ rồi tích phân trên $[0, T]$:</p>
          <ul>
            <li>Đầu ra bộ lọc phối hợp tại thời điểm $t$ bất kỳ: $y_i(t) = \\int_{-\\infty}^{+\\infty} \\rho(\\tau)\\, s_i(T - t + \\tau)\\,d\\tau$.</li>
            <li>Đầu ra bộ tương quan tại thời điểm $t$ bất kỳ: $z_i(t) = \\int_0^t \\rho(\\tau)\\, s_i(\\tau)\\,d\\tau$.</li>
            <li><b>Tại đúng thời điểm lấy mẫu $t = T$:</b>
              $$y_i(T) = \\int_{0}^{T} \\rho(\\tau)\\, s_i(\\tau)\\,d\\tau = z_i(T)$$
            </li>
          </ul>
          <p>Hai giá trị này <b>bằng nhau hoàn toàn tại $t = T$</b> (cùng đạt $\\mathrm{SNR}_{\\max} = 2E/N_0$ và cùng cho quyết định ML tối ưu như nhau), dù dạng sóng $y_i(t)$ và $z_i(t)$ <i>khác nhau</i> ở mọi thời điểm $t \\ne T$!</p>
        </div>
        <details class="th-ex">
          <summary>📝 Ví dụ 6.3: Tầm quan trọng của bù năng lượng −½Eₛᵢ trong hệ thống OOK (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Xét chùm tín hiệu OOK (On-Off Keying): $s_1(t) = 0$ (năng lượng $E_{s_1} = 0$) và $s_2(t) = A$ trên $[0, T]$ (năng lượng $E_{s_2} = A^2 T$). Giả sử thu được tương quan $C_2 = \\int_0^T \\rho(t) s_2(t)\\,dt = 0.4 A^2 T$ và $C_1 = \\int_0^T \\rho(t) s_1(t)\\,dt = 0$.</p>
            <ul>
              <li><b>Nếu QUÊN trừ $\\frac{1}{2}E_{s_i}$:</b> thấy $C_2 = 0.4 A^2 T &gt; C_1 = 0$ nên chọn nhầm $s_2$!</li>
              <li><b>Tính ĐÚNG với bộ thu tương quan (6.21):</b>
                <ul>
                  <li>Nhánh $s_1$: $C_1 - \\frac{1}{2}E_{s_1} = 0 - 0 = 0$.</li>
                  <li>Nhánh $s_2$: $C_2 - \\frac{1}{2}E_{s_2} = 0.4 A^2 T - 0.5 A^2 T = -0.1 A^2 T$.</li>
                </ul>
                Vì $0 &gt; -0.1 A^2 T$, bộ thu chọn <b>$s_1$</b> (tương đương kiểm tra biên độ tương đương $0.4A &lt; 0.5A$ nên quyết định $0$).</li>
            </ul>
          </div>
        </details>
      `,
      svg: null
    },
    {
      heading: "6.6 So sánh chi tiết 3 kiến trúc bộ thu",
      bodyHtml: `
        <p>Cả 3 kiến trúc đều <b>tương đương về mặt toán học</b> theo tiêu chuẩn ML và đạt cùng xác suất lỗi ký hiệu tối thiểu trên kênh AWGN, nhưng khác nhau rõ rệt về cấu trúc phần cứng và hiệu quả triển khai:</p>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>1. Bộ thu không gian tín hiệu (Tích phân cơ sở)</th>
              <th>2. Bộ lọc phối hợp (Matched Filter theo cơ sở)</th>
              <th>3. Bộ thu tương quan trực tiếp (Correlator)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tín hiệu tham chiếu</td>
              <td>$d$ hàm cơ sở trực chuẩn $b_1(t), \\dots, b_d(t)$</td>
              <td>$d$ đáp ứng xung $h_j(t) = b_j(T - t)$</td>
              <td>$m$ dạng sóng tín hiệu gốc $s_1(t), \\dots, s_m(t)$</td>
            </tr>
            <tr>
              <td>Số nhánh phần cứng</td>
              <td><b>$d$ nhánh</b> (thường nhỏ, $d \\le m$)</td>
              <td><b>$d$ nhánh</b> (thường nhỏ, $d \\le m$)</td>
              <td><b>$m$ nhánh</b> (lớn khi điều chế bậc cao)</td>
            </tr>
            <tr>
              <td>Phép toán cốt lõi</td>
              <td>Nhân $\\rho(t)b_j(t)$ + tích phân $[0, T]$</td>
              <td>Tích chập (lọc LTI) + lấy mẫu tại $(n+1)T$</td>
              <td>Nhân $\\rho(t)s_i(t)$ + tích phân $[0, T]$</td>
            </tr>
            <tr>
              <td>Bù năng lượng $-\\frac{1}{2}E_{s_i}$</td>
              <td>Không cần ở nhánh (nằm sẵn trong phép tính khoảng cách Euclid)</td>
              <td>Không cần nếu lọc theo $b_j$; <b>bắt buộc</b> nếu lọc trực tiếp theo $s_i$</td>
              <td><b>Bắt buộc</b> (chỉ bỏ được khi mọi $E_{s_i}$ bằng nhau)</td>
            </tr>
            <tr>
              <td>Yêu cầu reset mạch</td>
              <td><b>Có</b> (phải xóa bộ tích phân sau mỗi chu kỳ $T$)</td>
              <td><b>Không</b> (chỉ lấy mẫu định kỳ $t = (n+1)T$)</td>
              <td><b>Có</b> (phải xóa bộ tích phân sau mỗi chu kỳ $T$)</td>
            </tr>
            <tr>
              <td>Khối ra quyết định</td>
              <td>Cực tiểu khoảng cách Euclid / vùng Voronoi</td>
              <td>Cực tiểu khoảng cách Euclid / vùng Voronoi</td>
              <td>Bộ tìm cực đại (<code>argmax</code>) trên $m$ nhánh</td>
            </tr>
            <tr>
              <td>SNR tại $t = T$ (AWGN)</td>
              <td>Tối ưu ($\\mathrm{SNR}_{\\max} = 2E/N_0$)</td>
              <td>Tối ưu ($\\mathrm{SNR}_{\\max} = 2E/N_0$)</td>
              <td>Tối ưu ($\\mathrm{SNR}_{\\max} = 2E/N_0$)</td>
            </tr>
            <tr>
              <td>Độ phức tạp khi $m \\gg d$ (ví dụ 64-QAM: $d=2, m=64$)</td>
              <td>Rất gọn (chỉ $2$ bộ tích phân + logic quyết định)</td>
              <td>Rất gọn (chỉ $2$ bộ lọc + lấy mẫu)</td>
              <td>Tốn kém ($64$ bộ nhân &amp; tích phân song song)</td>
            </tr>
            <tr>
              <td>Ưu / nhược điểm nổi bật</td>
              <td>Đơn giản với xung chữ nhật; cần đồng bộ pha, reset chính xác</td>
              <td>Xử lý tốt mọi dạng xung, không cần reset; thiết kế lọc phức tạp hơn với xung phi chuẩn</td>
              <td>Trực quan, không cần chạy Gram–Schmidt; tốn phần cứng khi $m$ lớn</td>
            </tr>
          </tbody>
        </table>
      `,
      svg: null
    },
    {
      heading: "6.7 Tổng kết chương",
      bodyHtml: `
        <ul>
          <li>Bộ thu theo không gian tín hiệu thực hiện 3 bước: chiếu $\\rho(t)$ lên $d$ hàm cơ sở trực chuẩn $b_j(t)$, quyết định ML (khoảng cách Euclid / Voronoi), và ánh xạ ngược $\\boldsymbol{u}_R = e^{-1}(\\boldsymbol{s}_R)$.</li>
          <li><b>Bộ lọc phối hợp (Matched Filter)</b> với $h(t) = b_j(T - t)$ (hoặc $s_i(T - t)$) thay thế bộ tích phân mà không cần reset mạch; theo bất đẳng thức Cauchy–Schwarz, MF đạt $\\mathrm{SNR}_{\\max} = 2E/N_0$ tại đúng $t = T$ trên kênh AWGN.</li>
          <li>Khi mở rộng cho luồng liên tục, đầu ra MF được lấy mẫu tại $t = (n + 1)T$ với tốc độ $R = 1/T = R_b / \\log_2 m$, đòi hỏi <b>đồng bộ ký hiệu</b> chính xác.</li>
          <li><b>Bộ thu tương quan</b> tính trực tiếp $\\int_0^T \\rho(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}$ trên $m$ nhánh và cho kết quả <b>hoàn toàn tương đương</b> với bộ lọc phối hợp tại đúng $t = T$.</li>
          <li>Trong thực tế với điều chế bậc cao ($m \\gg d$), kiến trúc dùng $d$ hàm cơ sở (đặc biệt là MF trong miền số) tiết kiệm phần cứng hơn hẳn $m$ bộ tương quan song song.</li>
        </ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Quên đảo thời gian khi viết đáp ứng xung bộ lọc phối hợp: phải là h(t) = s(T − t) chứ KHÔNG phải h(t) = s(t) (chỉ trùng nhau tình cờ khi xung đối xứng trên [0, T] như xung chữ nhật!).",
    "Quên số hạng bù năng lượng −½Eₛᵢ trong bộ thu tương quan (hoặc MF trực tiếp theo sᵢ): với ASK, OOK, 16-QAM năng lượng các ký hiệu khác nhau nên thiếu −½Eₛᵢ sẽ quyết định sai.",
    "Nhầm rằng đầu ra MF y(t) và đầu ra correlator z(t) bằng nhau ở MỌI thời điểm t: chúng CHỈ bằng nhau tại đúng thời điểm lấy mẫu t = T (với xung chữ nhật, y(t) là hình tam giác còn z(t) là đường tăng tuyến tính rồi hằng).",
    "Nhầm SNR_max phụ thuộc vào biên độ hay dạng xung: SNR_max = 2E/N₀ CHỈ phụ thuộc vào tổng năng lượng xung E và mật độ phổ nhiễu N₀ (không phụ thuộc dạng xung!).",
    "Nhầm số nhánh phần cứng giữa 2 nhóm: ngân hàng cơ sở (tích phân hoặc MF theo bⱼ) cần d nhánh; bộ thu tương quan trực tiếp (theo sᵢ) cần m nhánh (m ≥ d). Ví dụ 16-QAM: d = 2, m = 16."
  ]
});
