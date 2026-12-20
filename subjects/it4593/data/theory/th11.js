window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 11,
  title: "Điều chế khóa dịch pha (PSK)",
  slide: "Lec10–11",
  summary: "Điều chế khóa dịch pha thông dải (2-PSK/BPSK, 4-PSK/QPSK và m-PSK tổng quát): cơ sở trực chuẩn thông dải, điều chế cầu phương I/Q và đường bao phức, băng thông và hiệu suất phổ với bộ lọc lý tưởng và RRC, chòm sao 2D và vùng Voronoi, gán nhãn Gray, dẫn xuất chính xác SER/BER của 2-PSK và 4-PSK, công thức tiệm cận m-PSK cùng bảng so sánh độ suy giảm SNR cho 2/4/8/16-PSK.",
  sections: [
    {
      heading: "11.1 Điều chế 2-PSK (BPSK)",
      bodyHtml: `
        <p><b>Điều chế 2-PSK (Binary Phase Shift Keying — BPSK)</b> là dạng điều chế thông dải (<i>passband</i>) cơ bản nhất, trong đó hai bit <code>0</code> và <code>1</code> được mã hóa thành hai trạng thái <b>pha sóng mang đối ngược nhau</b> ($0$ và $\\pi$ rad) có cùng biên độ và cùng tần số $f_0$.</p>

        <div class="th-def">
          <h4>Dạng sóng thông dải &amp; cơ sở trực chuẩn 1 chiều</h4>
          <p>Xuất phát từ tập tín hiệu 2-ASK đối cực:</p>
          $$\\mathcal{M} = \\bigl\\{s_1(t) = +A_p\\,p(t)\\cos(2\\pi f_0 t),\\; s_2(t) = -A_p\\,p(t)\\cos(2\\pi f_0 t)\\bigr\\},$$
          <p>sử dụng đồng nhất thức $-\\cos(2\\pi f_0 t) = \\cos(2\\pi f_0 t - \\pi)$, ta viết lại thành dạng dịch pha 2-PSK tương đương tuyệt đối:</p>
          $$s_1(t) = +A_p\\,p(t)\\cos(2\\pi f_0 t), \\qquad s_2(t) = +A_p\\,p(t)\\cos(2\\pi f_0 t - \\pi).$$
          <p>Vì vậy <b>2-ASK đối cực và 2-PSK là hai tên gọi của cùng một phép điều chế</b>. Với xung băng gốc chuẩn hóa $\\int p^2(t)\\,dt = 1$ (và $f_0 \\gg 1/T$ hoặc $2f_0 T \\in \\mathbb{Z}$), ta có $\\int p^2(t)\\cos^2(2\\pi f_0 t)\\,dt = 1/2$, nên <b>véc-tơ cơ sở trực chuẩn 1 chiều</b> ($d = 1$) là:</p>
          $$b_1(t) = \\sqrt{2}\\,p(t)\\cos(2\\pi f_0 t) \\quad \\xrightarrow{\\;p(t) = \\frac{1}{\\sqrt{T}}P_T(t)\\;} \\quad b_1(t) = \\sqrt{\\frac{2}{T}}\\,\\cos(2\\pi f_0 t),\\; t \\in [0, T].$$
          <p>Chiếu lên $b_1(t)$, chùm tín hiệu rời rạc 1D là $\\mathcal{M} = \\{+\\sqrt{E_b},\\; -\\sqrt{E_b}\\}$ với biên độ sóng mang đỉnh $A = \\sqrt{2E_b/T}$ (công suất trung bình $P = E_b/T = A^2/2$) và khoảng cách cực tiểu $d_{\\min} = 2\\sqrt{E_b}$.</p>
        </div>

        <div class="th-note">
          <b>Lưu ý ký hiệu với giáo trình:</b> Giáo trình thường viết gọn $b_1(t) = p(t)\\cos(2\\pi f_0 t)$ (ngầm gộp hệ số chuẩn hóa năng lượng $\\sqrt{2}$ vào $p(t)$). Khi tính biên độ sóng mang thực tế (như công thức sau (11.14) của giáo trình), luôn dùng $A = \\sqrt{2E_b/T}$ để đảm bảo $\\int_0^T s_i^2(t)\\,dt = E_b$.
        </div>

        <h4>Dạng sóng phát liên tục &amp; biểu diễn phức</h4>
        <p>Với $k = \\log_2(2) = 1$ bit/ký hiệu, $T = T_b$, $R = R_b$, ánh xạ bit $u_T[n] \\in \\{0, 1\\}$ thành $a[n] = A(2u_T[n] - 1) \\in \\{-A, +A\\}$. Nếu chọn tần số sóng mang $f_0$ là <b>bội nguyên của tốc độ ký hiệu</b> $R = 1/T$ thì $\\cos(2\\pi f_0(t - nT)) = \\cos(2\\pi f_0 t)$, dạng sóng phát đơn giản thành:</p>
        $$s(t) = \\left(\\sum_{n=-\\infty}^{+\\infty} a[n]\\,p(t - nT)\\right)\\cos(2\\pi f_0 t) = v(t)\\cos(2\\pi f_0 t) = \\mathrm{Re}\\bigl\\{v(t)\\,e^{j2\\pi f_0 t}\\bigr\\}.$$
        <p>Phổ Fourier và mật độ phổ công suất (PSD) bị dịch từ băng gốc lên quanh $\\pm f_0$:</p>
        $$S(f) = \\frac{1}{2}\\bigl[V(f - f_0) + V(f + f_0)\\bigr], \\qquad G_s(f) = \\frac{\\sigma_a^2}{4T}\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr].$$

        <h4>Băng thông thông dải &amp; hiệu suất sử dụng phổ</h4>
        <div class="th-thm">
          <h4>Băng thông &amp; hiệu suất phổ 2-PSK</h4>
          <ul>
            <li><b>Bộ lọc thông thấp lý tưởng (sinc, $\\alpha = 0$):</b>
              $$B_{\\mathrm{id}} = R = R_b\\text{ [Hz]}, \\qquad \\eta_{\\mathrm{id}} = \\frac{R_b}{B_{\\mathrm{id}}} = 1\\text{ [bps/Hz]}.$$</li>
            <li><b>Bộ lọc RRC hệ số cuốn $\\alpha$:</b>
              $$B = R(1 + \\alpha) = R_b(1 + \\alpha)\\text{ [Hz]}, \\qquad \\eta = \\frac{R_b}{B} = \\frac{1}{1 + \\alpha}\\text{ [bps/Hz]}.$$</li>
          </ul>
          <p>So với 2-PAM băng gốc ($B_{\\mathrm{id}} = R_b/2$, $\\eta_{\\mathrm{id}} = 2$), điều chế thông dải 2-PSK chiếm <b>gấp đôi băng thông</b> (do phổ có hai biên đối xứng quanh $f_0$).</p>
        </div>

        <h4>Bộ phát và bộ thu kết hợp (Coherent Receiver)</h4>
        <p>Tại phía thu, phép chiếu $\\rho[0] = \\int_{-\\infty}^{\\infty} \\rho(t)b_1(t)\\,dt$ có thể thực hiện bằng <b>một trong hai cấu trúc tương đương</b>:</p>
        <ol>
          <li><b>Lọc phối hợp thông dải trực tiếp:</b> đưa $\\rho(t)$ qua bộ lọc $q(t) = b_1(T - t) = p(T - t)\\cos(2\\pi f_0(T - t))$ rồi lấy mẫu tại $t = T$.</li>
          <li><b>Hạ tần I rồi lọc phối hợp băng gốc (dùng phổ biến nhất):</b> nhân tín hiệu thu với sóng mang đồng bộ $\\cos(2\\pi f_0 t)$:
            $$s(t)\\cos(2\\pi f_0 t) = v(t)\\cos^2(2\\pi f_0 t) = \\frac{v(t)}{2} + \\frac{v(t)\\cos(4\\pi f_0 t)}{2}.$$
            Thành phần tần số cao quanh $2f_0$ bị bộ lọc thông thấp phối hợp $q'(t) = p(T - t)$ loại bỏ hoàn toàn, giữ lại thành phần băng gốc $\\frac{1}{2}\\sum a[n]p(t - nT)$ để khối <b>đồng bộ ký hiệu</b> lấy mẫu tại $t_0 + nT$ và khối <b>ML</b> so sánh ngưỡng tại $0$.</li>
        </ol>
        <p>Trong thực tế, bộ thu bắt buộc có khối <b>đồng bộ sóng mang</b> (<i>carrier synchronization</i>, ví dụ vòng Costas PLL) để khôi phục chính xác cả tần số lẫn pha của $\\cos(2\\pi f_0 t)$.</p>

        <h4>Xác suất lỗi bit (BER) của 2-PSK</h4>
        <p>Do cấu trúc hình học 1 chiều $\\{\\pm\\sqrt{E_b}\\}$ hoàn toàn giống 2-PAM đối cực, với biểu đồ mắt RRC mở đều tại hai mức chuẩn hóa $\\pm 1$, xác suất lỗi bit của 2-PSK trên kênh AWGN là:</p>
        $$\\mathrm{Pr}_b(e) = \\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right).$$

        <details class="th-ex">
          <summary>📝 Ví dụ 11.1b: Thiết kế liên kết 2-PSK thông dải (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Một hệ thống 2-PSK có tốc độ bit $R_b = 2\\text{ Mbps}$, tần số sóng mang $f_0 = 10\\text{ MHz}$, dùng cặp lọc RRC với $\\alpha = 0.25$ và có năng lượng bit $E_b = 10^{-6}\\text{ J}$. Tính: (a) băng thông thông dải $B$ và dải tần chiếm dụng; (b) hiệu suất phổ $\\eta$; (c) biên độ đỉnh sóng mang $A$ với xung vuông; (d) BER nếu $N_0 = 10^{-7}\\text{ W/Hz}$.</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>(a) $B = R_b(1 + \\alpha) = 2\\times 10^6 \\times 1.25 = 2.5\\text{ MHz}$. Dải tần chiếm dụng: $[f_0 - B/2,\\; f_0 + B/2] = [8.75\\text{ MHz},\\; 11.25\\text{ MHz}]$.</li>
              <li>(b) $\\eta = \\frac{1}{1 + \\alpha} = \\frac{1}{1.25} = 0.8\\text{ bps/Hz}$.</li>
              <li>(c) Chu kỳ bit $T = 1/R_b = 0.5\\,\\mu\\text{s} \\Rightarrow A = \\sqrt{\\frac{2E_b}{T}} = \\sqrt{\\frac{2\\times 10^{-6}}{0.5\\times 10^{-6}}} = 2\\text{ V}$.</li>
              <li>(d) $\\frac{E_b}{N_0} = \\frac{10^{-6}}{10^{-7}} = 10$ ($10\\text{ dB}$) $\\Rightarrow P_b = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{10}) \\approx 3.87\\times 10^{-6}$.</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 1,
        points: [
          { x: -1, y: 0, label: "0 (−√Eb, φ=π)" },
          { x: 1, y: 0, label: "1 (+√Eb, φ=0)" }
        ],
        xRange: [-2, 2],
        caption: "Chòm sao 1 chiều của 2-PSK (BPSK): hai điểm đối cực trên trục cos(2πf₀t) với d_min = 2√Eb"
      }
    },
    {
      heading: "11.2 Điều chế cầu phương (Quadrature Modulation I/Q)",
      bodyHtml: `
        <p><b>Điều chế cầu phương (I/Q)</b> khai thác tính trực giao giữa hai sóng mang lệch pha nhau $90^\\circ$ để truyền <b>đồng thời hai luồng dữ liệu độc lập trên cùng một dải tần</b>, giúp <b>tăng gấp đôi tốc độ bit mà không cần mở rộng băng thông</b>.</p>

        <div class="th-def">
          <h4>Hai hàm cơ sở trực giao &amp; phân tách nhánh I/Q</h4>
          <p>Không gian tín hiệu là 2 chiều ($d = 2$) với hai véc-tơ cơ sở (theo quy ước giáo trình):</p>
          $$b_1(t) = p(t)\\cos(2\\pi f_0 t), \\qquad b_2(t) = p(t)\\sin(2\\pi f_0 t)$$
          <p>(nhiều tài liệu quốc tế chọn $b_2(t) = -p(t)\\sin(2\\pi f_0 t)$; hai quy ước tương đương nhau về hình học và chỉ đổi dấu thành phần Q).</p>
          <p>Mỗi điểm ký hiệu $s_i = (\\alpha_i, \\beta_i) \\in \\mathbb{R}^2$ ánh xạ sang tín hiệu $s_i(t) = \\alpha_i b_1(t) + \\beta_i b_2(t)$. Dạng sóng phát liên tục được tách thành nhánh <b>đồng pha I</b> (<i>in-phase</i>) và nhánh <b>vuông pha Q</b> (<i>quadrature</i>):</p>
          $$s(t) = \\underbrace{\\left(\\sum_{n} \\alpha[n]\\,p(t - nT)\\right)}_{i(t)}\\cos(2\\pi f_0 t) + \\underbrace{\\left(\\sum_{n} \\beta[n]\\,p(t - nT)\\right)}_{q(t)}\\sin(2\\pi f_0 t) = a(t) + b(t).$$
        </div>

        <h4>Mật độ phổ công suất của tín hiệu cầu phương</h4>
        <p>Với chuỗi ký hiệu $\\alpha[n]$ và $\\beta[n]$ độc lập thống kê, trung bình bằng 0, phương sai lần lượt là $\\sigma_\\alpha^2, \\sigma_\\beta^2$, biến đổi Fourier của $b_1(t)$ và $b_2(t)$ đều gồm hai bản sao dịch đến $\\pm f_0$. Khi $f_0$ đủ lớn sao cho $\\mathrm{Re}\\{P(f - f_0)P^*(f + f_0)\\} = 0$ với mọi $f$, ta có:</p>
        $$G_a(f) = \\frac{\\sigma_\\alpha^2}{4T}\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr], \\qquad G_b(f) = \\frac{\\sigma_\\beta^2}{4T}\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr],$$
        $$G_s(f) = G_a(f) + G_b(f) = z\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr], \\qquad z = \\frac{\\sigma_\\alpha^2 + \\sigma_\\beta^2}{4T}.$$
        <p><i>Kết luận then chốt:</i> Cả $G_a(f)$, $G_b(f)$ và $G_s(f)$ đều có <b>cùng hình dạng phổ và cùng băng thông</b> (chỉ phụ thuộc $|P(f)|^2$).</p>

        <div class="th-thm">
          <h4>Bổ đề 11.1 &amp; Định lý 11.1: Đường bao phức (Complex Envelope)</h4>
          <p>Theo quy ước giáo trình ($b_2(t) = p(t)\\sin(2\\pi f_0 t)$), đặt ký hiệu phức $\\gamma[n] = \\alpha[n] - j\\beta[n]$ thì <b>đường bao phức</b> là:</p>
          $$\\tilde{s}(t) = i(t) - j\\,q(t) = \\sum_{n=-\\infty}^{+\\infty} \\gamma[n]\\,p(t - nT).$$
          <p>Đặt tín hiệu phân tích $\\dot{s}(t) = \\tilde{s}(t)e^{j2\\pi f_0 t}$, khi đó dạng sóng thông dải thực đúng bằng phần thực của $\\dot{s}(t)$:</p>
          $$s(t) = \\mathrm{Re}\\bigl\\{\\tilde{s}(t)\\,e^{j2\\pi f_0 t}\\bigr\\} = \\mathrm{Re}\\bigl\\{(i(t) - jq(t))(\\cos 2\\pi f_0 t + j\\sin 2\\pi f_0 t)\\bigr\\} = i(t)\\cos(2\\pi f_0 t) + q(t)\\sin(2\\pi f_0 t).$$
          <p><i>(Ghi chú: Nếu dùng quy ước $b_2(t) = -p(t)\\sin(2\\pi f_0 t)$ thì $\\gamma[n] = \\alpha[n] + j\\beta[n]$ và $\\tilde{s}(t) = i(t) + jq(t)$.)</i></p>
        </div>

        <h4>Sơ đồ khối phát/thu I/Q</h4>
        <ul>
          <li><b>Bộ phát I/Q:</b> Dữ liệu số ánh xạ thành cặp $(\\alpha[n], \\beta[n])$, mỗi nhánh qua bộ lọc tạo xung $p(t)$ riêng rồi lần lượt nhân với $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ (tạo bởi bộ dịch pha $90^\\circ$). Hai tín hiệu cộng lại, lọc thông dải rồi phát ra kênh.</li>
          <li><b>Bộ thu I/Q:</b> Tín hiệu thu qua lọc thông dải, chia đôi nhân với $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ đồng bộ từ mạch khôi phục sóng mang, sau đó mỗi nhánh qua bộ lọc thông thấp phối hợp $p(T - t)$ để triệt thành phần $2f_0$ và khôi phục độc lập $\\alpha[n]$ (nhánh I) và $\\beta[n]$ (nhánh Q). Kiến trúc I/Q này là nền tảng của hầu hết các hệ thống vô tuyến định nghĩa bằng phần mềm (SDR), QPSK, m-PSK, m-QAM và OFDM.</li>
        </ul>
      `,
      svg: {
        kind: "psd",
        mode: "rc",
        alphas: [0, 0.5, 1],
        caption: "Đáp ứng phổ Raised-Cosine của mỗi nhánh I/Q băng gốc; hai nhánh trực giao cos/sin dùng chung đúng một băng thông thông dải"
      }
    },
    {
      heading: "11.3 Điều chế 4-PSK (QPSK)",
      bodyHtml: `
        <p><b>Điều chế 4-PSK (Quadrature Phase Shift Keying — QPSK)</b> là trường hợp đặc biệt 4 mức của điều chế cầu phương: $m = 4$ điểm cách đều góc $\\pi/2$ trên cùng một đường tròn bán kính $\\sqrt{E_s}$. Mỗi ký hiệu mang $k = \\log_2(4) = 2$ bit nên $T = 2T_b$ và $R = R_b / 2$.</p>

        <h4>Hai cấu hình pha khởi tạo phổ biến (Ví dụ 11.2)</h4>
        $$s_i(t) = A\\,p(t)\\cos(2\\pi f_0 t - \\varphi_i), \\qquad \\varphi_i = \\Phi + (i - 1)\\frac{\\pi}{2},\\quad i = 1, 2, 3, 4.$$
        <ul>
          <li><b>Cấu hình $\\Phi = 0$:</b> $\\varphi_i \\in \\{0,\\, \\frac{\\pi}{2},\\, \\pi,\\, \\frac{3\\pi}{2}\\}$, chòm sao $\\{(A, 0),\\; (0, A),\\; (-A, 0),\\; (0, -A)\\}$.</li>
          <li><b>Cấu hình $\\Phi = \\pi/4$ (chuẩn hay dùng nhất):</b> $\\varphi_i \\in \\{\\frac{\\pi}{4},\\, \\frac{3\\pi}{4},\\, \\frac{5\\pi}{4},\\, \\frac{7\\pi}{4}\\}$, chòm sao $\\{(\\pm A', \\pm A')\\}$ với $A' = A/\\sqrt{2}$. Khi chuẩn hóa năng lượng:
            $$E_s = (A')^2 + (A')^2 = 2(A')^2 = 2E_b \\;\\Longrightarrow\\; A' = \\sqrt{E_b} = \\sqrt{\\frac{E_s}{2}}, \\qquad d_{\\min} = 2A' = 2\\sqrt{E_b} = \\sqrt{2E_s}.$$</li>
        </ul>

        <h4>Gán nhãn Gray &amp; vùng Voronoi</h4>
        <p>Bốn điểm kế nhau trên vòng tròn được gán nhãn Gray <code>00</code> $\\to$ <code>01</code> $\\to$ <code>11</code> $\\to$ <code>10</code> sao cho hai điểm kề nhau chỉ khác đúng 1 bit (bit thứ nhất độc lập trên trục I, bit thứ hai độc lập trên trục Q).</p>
        <p>Trong kênh AWGN, quyết định ML tương đương với chọn điểm chòm sao có khoảng cách Euclid nhỏ nhất, tức xác định tín hiệu thu $(I, Q)$ rơi vào <b>vùng Voronoi</b> nào:</p>
        $$V_k = \\bigl\\{(I, Q) \\in \\mathbb{R}^2 \\;\\big|\\; (I - I_k)^2 + (Q - Q_k)^2 \\le (I - I_i)^2 + (Q - Q_i)^2,\\; \\forall i \\ne k\\bigr\\}.$$
        <p><i>(Lưu ý sửa lỗi đánh máy trong công thức (11.67) của giáo trình: số hạng thứ hai phải là $(Q - Q_k)^2$, không phải $(I - Q_k)^2$.)</i> Với $\\Phi = \\pi/4$, ranh giới Voronoi là chính hai trục tọa độ $I = 0$ và $Q = 0$, chia mặt phẳng thành 4 góc phần tư — nên bộ quyết định ML chỉ đơn giản là <b>lấy dấu của $\\rho_I$ và $\\rho_Q$</b>.</p>

        <h4>Băng thông &amp; hiệu suất phổ</h4>
        <ul>
          <li><b>Lọc thông thấp lý tưởng (sinc):</b> $B_{\\mathrm{id}} = R = \\frac{R_b}{2}$ [Hz], $\\eta_{\\mathrm{id}} = 2$ [bps/Hz].</li>
          <li><b>Lọc RRC hệ số cuốn $\\alpha$:</b> $B = R(1 + \\alpha) = \\frac{R_b}{2}(1 + \\alpha)$ [Hz], $\\eta = \\frac{2}{1 + \\alpha}$ [bps/Hz] — <b>gấp đôi 2-PSK!</b></li>
        </ul>

        <h4>Chứng minh 4-PSK = tích Đề-các của hai 2-PSK độc lập &amp; SER/BER chính xác</h4>
        <div class="th-thm">
          <h4>Xác suất lỗi bit (BER) và lỗi ký hiệu (SER) chính xác của 4-PSK</h4>
          <p>Với $\\Phi = \\pi/4$, tọa độ 4 điểm là $(\\pm\\sqrt{E_b}, \\pm\\sqrt{E_b})$. Nhiễu AWGN chiếu lên hai trục trực giao I và Q tạo ra hai thành phần $n_I, n_Q \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$ <b>độc lập thống kê</b>. Do đó 4-PSK tách hoàn toàn thành hai nhánh 2-PSK chạy song song (chuyển đổi S/P ở phát và P/S ở thu), mỗi nhánh mang 1 bit với năng lượng đúng bằng $E_b = E_s/2$:</p>
          $$\\mathrm{Pr}_b(e) = \\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$
          <p>Kết quả này <b>bằng hệt BER của 2-PSK</b>!</p>
          <p>Một ký hiệu 4-PSK chỉ được thu <b>đúng</b> khi cả hai bit I và Q đều đúng. Do độc lập thống kê:</p>
          $$\\mathrm{Pr}_s(e) = 1 - \\bigl(1 - \\mathrm{Pr}_b(e)\\bigr)^2 = 2\\,\\mathrm{Pr}_b(e) - \\bigl[\\mathrm{Pr}_b(e)\\bigr]^2 = \\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\,\\mathrm{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right).$$
          <p>Tỉ số giữa lỗi ký hiệu và lỗi bit luôn bị chặn chặt bởi (vì $0 \\le \\mathrm{erfc}(x) \\le 1$ với $x \\ge 0$):</p>
          $$\\frac{\\mathrm{SER}}{\\mathrm{BER}} = 2\\left(1 - \\frac{1}{4}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)\\right) \\;\\Longrightarrow\\; \\frac{3}{2} \\le \\frac{\\mathrm{SER}}{\\mathrm{BER}} \\le 2.$$
          <p>Khi SNR cao, $\\mathrm{erfc}(\\cdot) \\to 0$ nên $\\mathrm{SER} \\approx 2\\,\\mathrm{BER}$.</p>
        </div>

        <p><b>Biểu đồ mắt &amp; ứng dụng:</b> Ở cả hai nhánh I và Q, biểu đồ mắt của 4-PSK (với lọc RRC) giống hệt biểu đồ mắt 2-PSK cân xứng hai mức $\\pm A'$ và có chu kỳ rộng gấp đôi ($2T_b$). Nhờ đạt <b>gấp đôi hiệu suất phổ của 2-PSK mà không phải trả thêm bất kỳ dB nào về $E_b/N_0$</b>, 4-PSK (QPSK) được sử dụng rộng rãi trong liên kết vệ tinh, định vị GPS/Galileo, mạng 3G UMTS và các kênh điều khiển/vùng phủ SNR thấp của 4G/5G.</p>

        <details class="th-ex">
          <summary>📝 Ví dụ 11.3a: Tính toán đầy đủ cho hệ thống 4-PSK (QPSK) (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Hệ thống 4-PSK truyền tốc độ $R_b = 10\\text{ Mbps}$ dùng lọc RRC $\\alpha = 0.25$ trên kênh AWGN có $E_b/N_0 = 7\\text{ dB}$. Tính băng thông $B$, hiệu suất phổ $\\eta$, $E_s/N_0$ (dB), BER và SER chính xác (cho $\\mathrm{erfc}(\\sqrt{5.012}) \\approx 1.545\\times 10^{-3}$).</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>Tốc độ ký hiệu: $R = \\frac{R_b}{2} = 5\\text{ Mbaud}$.</li>
              <li>Băng thông và hiệu suất phổ:
                $$B = R(1 + \\alpha) = 5 \\times 1.25 = 6.25\\text{ MHz}, \\qquad \\eta = \\frac{2}{1.25} = 1.6\\text{ bps/Hz}.$$</li>
              <li>$E_s = 2E_b \\Rightarrow \\left(\\frac{E_s}{N_0}\\right)_{\\mathrm{dB}} = \\left(\\frac{E_b}{N_0}\\right)_{\\mathrm{dB}} + 10\\log_{10}(2) \\approx 7 + 3.01 = 10.01\\text{ dB}$.</li>
              <li>Với $E_b/N_0 = 10^{0.7} \\approx 5.012$:
                $$\\mathrm{BER} = \\frac{1}{2}\\,\\mathrm{erfc}(\\sqrt{5.012}) \\approx \\frac{1.545\\times 10^{-3}}{2} \\approx 7.73\\times 10^{-4}.$$</li>
              <li>SER chính xác:
                $$\\mathrm{SER} = 1.545\\times 10^{-3} - \\frac{1}{4}(1.545\\times 10^{-3})^2 \\approx 1.544\\times 10^{-3}.$$
                Kiểm tra: $\\mathrm{SER}/\\mathrm{BER} \\approx 1.999 \\in [1, 2]$.</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 2,
        points: [
          { x: 1, y: 1, label: "00 (+A',+A')" },
          { x: -1, y: 1, label: "01 (−A',+A')" },
          { x: -1, y: -1, label: "11 (−A',−A')" },
          { x: 1, y: -1, label: "10 (+A',−A')" }
        ],
        xRange: [-2, 2],
        yRange: [-2, 2],
        voronoi: "quadrants",
        rx: { x: 0.5, y: 0.3, label: "ρ" },
        caption: "Chòm sao 2D của 4-PSK (QPSK, Φ = π/4) với gán nhãn Gray và 4 vùng Voronoi phân cách bởi hai trục I = 0 và Q = 0"
      }
    },
    {
      heading: "11.4 Điều chế m-PSK",
      bodyHtml: `
        <p><b>Điều chế m-PSK</b> tổng quát hóa lên $m = 2^k$ điểm tín hiệu phân bố <b>cách đều nhau trên một đường tròn bán kính $\\sqrt{E_s}$</b> trong không gian 2 chiều ($d = 2$). Mỗi ký hiệu mang $k = \\log_2(m)$ bit ($T = kT_b$, $R = R_b/k$), góc pha cách nhau $\\Delta\\varphi = 2\\pi/m$:</p>
        $$s_i(t) = A\\,p(t)\\cos(2\\pi f_0 t - \\varphi_i) = A\\cos(\\varphi_i)\\,b_1(t) + A\\sin(\\varphi_i)\\,b_2(t), \\qquad \\varphi_i = \\Phi + (i - 1)\\frac{2\\pi}{m}.$$
        <p>Khi chuẩn hóa năng lượng ký hiệu $E_s = kE_b$, tọa độ các điểm trên chòm sao rời rạc là:</p>
        $$\\mathcal{M} = \\Bigl\\{s_i = \\bigl(\\sqrt{E_s}\\cos\\varphi_i,\\; \\sqrt{E_s}\\sin\\varphi_i\\bigr)\\Bigr\\}_{i=1}^{m}.$$

        <h4>Khoảng cách Euclid cực tiểu $d_{\\min}$</h4>
        <div class="th-thm">
          <h4>Chứng minh công thức $d_{\\min}$ cho m-PSK</h4>
          <p>Hai điểm kề nhau trên đường tròn bán kính $R_c = \\sqrt{E_s}$ tạo với gốc tọa độ một tam giác cân có góc ở đỉnh $\\Delta\\varphi = \\frac{2\\pi}{m}$. Kẻ đường cao chia đôi tam giác cân thành hai tam giác vuông có góc nhọn $\\frac{\\pi}{m}$:</p>
          $$d_{\\min} = 2R_c\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right) = 2\\sqrt{k E_b}\\sin\\!\\left(\\frac{\\pi}{m}\\right).$$
          <p><i>Kiểm tra nhanh:</i> $m = 2 \\Rightarrow d_{\\min} = 2\\sqrt{E_b}$; $m = 4 \\Rightarrow d_{\\min} = 2\\sqrt{2E_b}\\cdot\\frac{1}{\\sqrt{2}} = 2\\sqrt{E_b}$ (bằng hệt 2-PSK!).</p>
        </div>

        <h4>Chòm sao tiêu biểu 8-PSK &amp; 16-PSK (Ví dụ 11.3 &amp; 11.4)</h4>
        <ul>
          <li><b>8-PSK ($m = 8, k = 3, \\Delta\\varphi = 45^\\circ, \\Phi = 0$):</b> tọa độ $(A, 0)$, $(\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}})$, $(0, A)$, $(-\\frac{A}{\\sqrt{2}}, \\frac{A}{\\sqrt{2}})$, $(-A, 0)$, $(-\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}})$, $(0, -A)$, $(\\frac{A}{\\sqrt{2}}, -\\frac{A}{\\sqrt{2}})$. <i>(Lưu ý sửa lỗi dấu trong (11.77) giáo trình: điểm thứ 8 là $(+A/\\sqrt{2}, -A/\\sqrt{2})$, không phải $(-A/\\sqrt{2}, +A/\\sqrt{2})$.)</i> Mã Gray theo chiều ngược kim đồng hồ: <code>000, 001, 011, 010, 110, 111, 101, 100</code>.</li>
          <li><b>16-PSK ($m = 16, k = 4, \\Delta\\varphi = 22.5^\\circ, \\Phi = 0$):</b> các thành phần chiếu trục I/Q nhận giá trị $\\{\\pm 1,\\; \\pm 0.924,\\; \\pm 0.707,\\; \\pm 0.383,\\; 0\\}\\cdot A$. (Với $\\Phi = \\pi/16 = 11.25^\\circ$, các mức I/Q là $\\{\\pm 0.981,\\; \\pm 0.831,\\; \\pm 0.556,\\; \\pm 0.195\\}\\cdot A$.)</li>
          <li><b>Lưu ý biểu đồ mắt:</b> Trên hai kênh I và Q, số tầng biên độ tăng lên khi $m$ tăng khiến các khe mắt hẹp và dày đặc hơn. <i>(Ghi chú về (11.82) trong giáo trình: tập mức $\\{\\pm 0.924, \\pm 0.383\\} = \\{\\pm\\cos 22.5^\\circ, \\pm\\sin 22.5^\\circ\\}$ ứng với chòm 8-PSK xoay pha ban đầu $\\Phi = \\pi/8$, còn $\\Phi = 0$ có mức $\\{0, \\pm 0.707, \\pm 1\\}$.)</i></li>
        </ul>

        <h4>Băng thông, hiệu suất phổ &amp; kiến trúc thu phát</h4>
        <p>Bộ phát/thu m-PSK có cùng kiến trúc cầu phương I/Q như 4-PSK (nhóm $k$ bit $\\to$ ánh xạ $(\\alpha[n], \\beta[n])$ $\\to$ lọc xung $p(t)$ $\\to$ điều chế $\\cos/\\sin$; phía thu giải điều chế I/Q $\\to$ lọc phối hợp $\\to$ đồng bộ ký hiệu $\\to$ bộ quyết định ML chọn điểm gần nhất trong $m$ vùng Voronoi hình quạt góc $2\\pi/m$ $\\to$ giải ánh xạ ngược).</p>
        <ul>
          <li><b>Lọc thông thấp lý tưởng (sinc):</b> $B_{\\mathrm{id}} = R = \\frac{R_b}{k}$ [Hz], $\\eta_{\\mathrm{id}} = k = \\log_2(m)$ [bps/Hz].</li>
          <li><b>Lọc RRC hệ số cuốn $\\alpha$:</b> $B = R(1 + \\alpha) = \\frac{R_b}{k}(1 + \\alpha)$ [Hz], $\\eta = \\frac{k}{1 + \\alpha}$ [bps/Hz].</li>
        </ul>

        <div class="th-thm">
          <h4>Xác suất lỗi ký hiệu (SER) &amp; lỗi bit (BER) tiệm cận của m-PSK ($m \\ge 4$)</h4>
          <p>Tại SNR cao ($E_b/N_0 \\to \\infty$), sai số chủ yếu là nhảy sang <b>2 điểm Voronoi kề bên</b> cách khoảng $d_{\\min}$. Theo xấp xỉ union bound với 2 lân cận gần nhất (mỗi nửa mặt phẳng lỗi xác suất $Q\\!\\left(\\frac{d_{\\min}}{2\\sigma}\\right) = \\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right)$):</p>
          $$\\mathrm{Pr}_s(e) \\approx 2\\cdot\\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right) = \\mathrm{erfc}\\!\\left(\\sqrt{k\\,\\frac{E_b}{N_0}\\,\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right).$$
          <p>Nhờ <b>gán nhãn Gray</b>, mỗi lỗi ký hiệu lân cận chỉ gây đúng 1 bit sai trong $k$ bit nên:</p>
          $$\\mathrm{Pr}_b(e) \\approx \\frac{\\mathrm{Pr}_s(e)}{k} = \\frac{1}{k}\\,\\mathrm{erfc}\\!\\left(\\sqrt{k\\,\\frac{E_b}{N_0}\\,\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)}\\right).$$
          <p><i>Lưu ý:</i> Công thức trên cho đúng 2-PSK nếu bỏ hệ số 2 (chỉ có 1 lân cận), còn với $m = 4$ cho $\\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$ khớp tuyệt đối với nghiệm chính xác!</p>
        </div>

        <h4>Bảng so sánh tổng hợp 2-PSK, 4-PSK, 8-PSK và 16-PSK</h4>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Sơ đồ</th>
              <th>$k = \\log_2 m$</th>
              <th>$B_{\\mathrm{id}}$</th>
              <th>$B$ (RRC $\\alpha$)</th>
              <th>$\\eta_{\\mathrm{id}}$ (bps/Hz)</th>
              <th>$\\eta$ (RRC $\\alpha$)</th>
              <th>Hệ số $k\\sin^2\\!\\left(\\frac{\\pi}{m}\\right)$</th>
              <th>Suy giảm SNR so với 2-PSK</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>2-PSK (BPSK)</b></td>
              <td>1</td>
              <td>$R_b$</td>
              <td>$R_b(1 + \\alpha)$</td>
              <td>1</td>
              <td>$\\frac{1}{1+\\alpha}$</td>
              <td>$1.000$</td>
              <td><b>0.00 dB</b></td>
            </tr>
            <tr>
              <td><b>4-PSK (QPSK)</b></td>
              <td>2</td>
              <td>$R_b / 2$</td>
              <td>$\\frac{R_b}{2}(1 + \\alpha)$</td>
              <td>2</td>
              <td>$\\frac{2}{1+\\alpha}$</td>
              <td>$1.000$</td>
              <td><b>0.00 dB</b></td>
            </tr>
            <tr>
              <td><b>8-PSK</b></td>
              <td>3</td>
              <td>$R_b / 3$</td>
              <td>$\\frac{R_b}{3}(1 + \\alpha)$</td>
              <td>3</td>
              <td>$\\frac{3}{1+\\alpha}$</td>
              <td>$0.439$</td>
              <td><b>+3.57 dB</b></td>
            </tr>
            <tr>
              <td><b>16-PSK</b></td>
              <td>4</td>
              <td>$R_b / 4$</td>
              <td>$\\frac{R_b}{4}(1 + \\alpha)$</td>
              <td>4</td>
              <td>$\\frac{4}{1+\\alpha}$</td>
              <td>$0.152$</td>
              <td><b>+8.17 dB</b></td>
            </tr>
          </tbody>
        </table>
        <p><i>Nhận xét thiết kế:</i> Với $m \\ge 8$, các điểm nằm ép trên một đường tròn nên $d_{\\min}$ thu hẹp rất nhanh (gần như giảm một nửa mỗi khi $m$ tăng gấp đôi $\\Rightarrow$ mất $\\sim 5$–$6$ dB mỗi thêm 1 bit/ký hiệu). Do đó với $m \\ge 16$, thực tế ưu tiên <b>m-QAM</b> (tận dụng cả biên độ lẫn pha) thay vì m-PSK.</p>

        <details class="th-ex">
          <summary>📝 Ví dụ 11.5: So sánh BER và yêu cầu công suất của 4-PSK, 8-PSK và 16-PSK (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Viết biểu thức BER tiệm cận cho 4-PSK, 8-PSK, 16-PSK (theo giáo trình Ví dụ 11.5) và tính độ chênh lệch $E_b/N_0$ (theo dB) để đạt cùng tốc độ suy giảm hàm mũ như 2-PSK/4-PSK.</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li><b>4-PSK ($m = 4, k = 2$):</b> $\\sin^2(\\pi/4) = 0.5 \\Rightarrow k\\sin^2(\\pi/4) = 1$:
                $$P_b \\approx \\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right), \\qquad \\Delta\\mathrm{SNR} = 10\\log_{10}(1) = 0\\text{ dB}.$$</li>
              <li><b>8-PSK ($m = 8, k = 3$):</b> $\\sin(\\pi/8) \\approx 0.3827 \\Rightarrow 3\\sin^2(\\pi/8) \\approx 0.4393$:
                $$P_b \\approx \\frac{1}{3}\\,\\mathrm{erfc}\\!\\left(\\sqrt{0.439\\,\\frac{E_b}{N_0}}\\right), \\qquad \\Delta\\mathrm{SNR} \\approx 10\\log_{10}\\!\\left(\\frac{1}{0.4393}\\right) \\approx 3.57\\text{ dB}.$$</li>
              <li><b>16-PSK ($m = 16, k = 4$):</b> $\\sin(\\pi/16) \\approx 0.1951 \\Rightarrow 4\\sin^2(\\pi/16) \\approx 0.1522$:
                $$P_b \\approx \\frac{1}{4}\\,\\mathrm{erfc}\\!\\left(\\sqrt{0.152\\,\\frac{E_b}{N_0}}\\right), \\qquad \\Delta\\mathrm{SNR} \\approx 10\\log_{10}\\!\\left(\\frac{1}{0.1522}\\right) \\approx 8.17\\text{ dB}.$$</li>
            </ol>
            <p><i>Ứng dụng nhanh:</i> Nếu kênh có $B = 2\\text{ MHz}$ và lọc RRC $\\alpha = 0.25$, tốc độ ký hiệu tối đa là $R = 1.6\\text{ Mbaud}$: 4-PSK cho $3.2\\text{ Mbps}$, 8-PSK cho $4.8\\text{ Mbps}$ (phải tăng công suất $+3.6\\text{ dB}$), 16-PSK cho $6.4\\text{ Mbps}$ (phải tăng công suất $+8.2\\text{ dB}$).</p>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 2,
        points: [
          { x: 1, y: 0, label: "000" },
          { x: 0.707, y: 0.707, label: "001" },
          { x: 0, y: 1, label: "011" },
          { x: -0.707, y: 0.707, label: "010" },
          { x: -1, y: 0, label: "110" },
          { x: -0.707, y: -0.707, label: "111" },
          { x: 0, y: -1, label: "101" },
          { x: 0.707, y: -0.707, label: "100" }
        ],
        xRange: [-1.5, 1.5],
        yRange: [-1.5, 1.5],
        boundaries: [
          [-1.4, -0.58, 1.4, 0.58],
          [-1.4, 0.58, 1.4, -0.58],
          [-0.58, -1.4, 0.58, 1.4],
          [0.58, -1.4, -0.58, 1.4]
        ],
        caption: "Chòm sao 8-PSK (Φ = 0) trên đường tròn bán kính √Es, gán nhãn Gray và 8 vùng Voronoi hình quạt góc π/4"
      }
    },
    {
      heading: "11.5 Tổng kết chương",
      bodyHtml: `
        <ul>
          <li><b>Bản chất hình học:</b> 2-PSK nằm trong không gian 1D (giống hệt 2-ASK đối cực); từ $m \\ge 4$, m-PSK nằm trên đường tròn bán kính $\\sqrt{E_s}$ trong không gian 2D cầu phương I/Q, mọi ký hiệu có <b>cùng biên độ và cùng năng lượng</b> (tốt cho khuếch đại phi tuyến công suất).</li>
          <li><b>Sức mạnh của điều chế cầu phương I/Q:</b> ghép hai sóng mang trực giao $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ giúp nhân đôi tốc độ truyền mà không tăng băng thông thông dải.</li>
          <li><b>Hiệu suất phổ tổng quát:</b> lọc thông thấp lý tưởng cho $\\eta_{\\mathrm{id}} = k = \\log_2(m)$ [bps/Hz]; lọc RRC hệ số cuốn $\\alpha$ cho $\\eta = \\frac{k}{1 + \\alpha}$ [bps/Hz] và băng thông $B = \\frac{R_b}{k}(1 + \\alpha)$ [Hz].</li>
          <li><b>4-PSK (QPSK) là điểm ngọt tối ưu:</b> tăng gấp đôi hiệu suất phổ so với 2-PSK nhưng giữ nguyên tuyệt đối $\\mathrm{BER} = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$.</li>
          <li><b>Đánh đổi ở $m \\ge 8$:</b> mã Gray giảm thiểu BER khi xảy ra lỗi pha lân cận, nhưng mỗi lần tăng gấp đôi số mức $m$ làm $d_{\\min}$ giảm mạnh và đòi hỏi tăng đáng kể $E_b/N_0$ (+3.57 dB cho 8-PSK, +8.17 dB cho 16-PSK).</li>
          <li><b>Kiến trúc thu tối ưu:</b> đồng bộ sóng mang, tách nhánh I/Q, lọc thông thấp phối hợp (loại thành phần $2f_0$), đồng bộ ký hiệu và quyết định ML theo vùng Voronoi (chọn điểm chòm sao gần nhất).</li>
        </ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm băng thông thông dải m-PSK là R_b/(2k) (của m-PAM băng gốc!) thay vì đúng R_b/k (lý tưởng) và (R_b/k)·(1+α) (với RRC).",
    "Nghĩ rằng 4-PSK (QPSK) tốn thêm 3 dB so với 2-PSK: E_s của QPSK gấp đôi E_b (+3 dB), nhưng tính theo E_b/N_0 thì BER của 4-PSK BẰNG HỆT 2-PSK!",
    "Nhầm hệ số trong SER chính xác của 4-PSK: P_s = erfc(√(E_b/N_0)) − ¼·erfc²(√(E_b/N_0)), KHÔNG phải P_s = erfc(√(E_b/N_0)) (đó chỉ là xấp xỉ SNR cao).",
    "Quên bình phương hàm sin trong công thức BER m-PSK: bên trong căn phải là k·(E_b/N_0)·sin²(π/m), KHÔNG phải sin(π/m) hay sin(2π/m).",
    "Quên chia k = log2(m) khi chuyển từ SER sang BER mã Gray: SER ≈ erfc(...), còn BER ≈ (1/k)·erfc(...).",
    "Nhầm biên độ đỉnh sóng mang A của 2-PSK với √E_b: do cos² có giá trị trung bình 1/2, năng lượng E_b = A²T/2 nên A = √(2E_b/T) và cơ sở trực chuẩn là √(2/T)·cos(2πf_0t).",
    "Khi giải điều chế kết hợp, quên nhân lại sóng mang đồng bộ rồi lọc thông thấp để triệt thành phần tần số cao 2f_0.",
    "Trong tổng kết giáo trình ghi gọn η = log2(m): nhớ rõ công thức đó CHỈ đúng với lọc lý tưởng (α = 0); khi đề cho RRC(α) bắt buộc phải chia (1 + α)."
  ]
});
