window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 10,
  title: "Điều chế biên độ xung (PAM)",
  slide: "Lec09.1–09.2",
  summary: "Điều chế biên độ xung băng tần cơ sở (2-PAM và m-PAM): mô hình phát/thu tối ưu với bộ lọc phối hợp và Nyquist/RRC, định nghĩa băng thông và hiệu suất phổ, đọc biểu đồ mắt, dẫn xuất xác suất lỗi BER/SER trong AWGN, 7 mã đường truyền (bipolar NRZ/RZ/tam giác, Manchester, unipolar NRZ/RZ, AMI), sự đánh đổi giữa hiệu suất phổ và SNR, và phép mở rộng sang điều chế tuyến tính thông dải m-ASK.",
  sections: [
    {
      heading: "10.1 Điều chế biên độ xung nhị phân (2-PAM)",
      bodyHtml: `
        <p><b>Điều chế biên độ xung (Pulse Amplitude Modulation — PAM)</b> là kỹ thuật điều chế tuyến tính băng tần cơ sở (<i>baseband modulation</i>) trong đó thông tin số được mã hóa trực tiếp vào biên độ của chuỗi xung phát ra tại các thời điểm rời rạc cách đều chu kỳ ký hiệu <code>T</code>. Vì không sử dụng sóng mang cao tần, PAM tiết kiệm phổ trên các kênh vật lý gần lý tưởng như cáp đồng, sợi quang hoặc liên kết cự ly ngắn.</p>

        <div class="th-def">
          <h4>Định nghĩa: Không gian tín hiệu &amp; dạng sóng 2-PAM</h4>
          <p>Trong <b>2-PAM</b>, chùm tín hiệu nằm trong không gian Euclid 1 chiều ($d = 1$) với véc-tơ cơ sở trực chuẩn $b_1(t) = p(t)$ (chuẩn hóa năng lượng $\\int_{-\\infty}^{\\infty} p^2(t)\\,dt = 1$):</p>
          $$\\mathcal{M} = \\{s_1(t) = -\\alpha p(t),\\; s_2(t) = +\\alpha p(t)\\} \\;\\longleftrightarrow\\; \\{-\\alpha,\\; +\\alpha\\} \\subset \\mathbb{R}.$$
          <p>Mỗi ký hiệu mang đúng $k = 1$ bit nên $T = T_b$ và $R = R_b$. Với ánh xạ nhị phân $e(0) = -\\alpha$, $e(1) = +\\alpha$, dạng sóng phát liên tục là:</p>
          $$s(t) = \\sum_{n=-\\infty}^{+\\infty} a[n]\\,p(t - nT), \\qquad a[n] \\in \\{-\\alpha, +\\alpha\\}.$$
          <p>Nếu chọn xung vuông chuẩn hóa $p(t) = \\frac{1}{\\sqrt{T}} P_T(t)$ và mức biên độ điện áp $\\pm A$, thì $\\alpha = A\\sqrt{T}$, năng lượng mỗi bit/ký hiệu là $E_b = E_s = \\alpha^2 = A^2 T$, và khoảng cách tối thiểu $d_{\\min} = 2\\alpha = 2\\sqrt{E_b}$.</p>
        </div>

        <h4>Mật độ phổ công suất (PSD)</h4>
        <p>Giả sử chuỗi ký hiệu ngẫu nhiên $a[n]$ dừng, độc lập thống kê, có kỳ vọng $\\mu_a = 0$ và phương sai $\\sigma_a^2 = E[a^2[n]] = \\alpha^2$, mật độ phổ công suất của tín hiệu 2-PAM là:</p>
        $$G_s(f) = \\frac{\\sigma_a^2}{T}\\,|P(f)|^2 = x\\,|P(f)|^2, \\qquad x = \\frac{\\sigma_a^2}{T}.$$
        <p>Với xung vuông $p(t) = \\frac{1}{\\sqrt{T}}P_T(t)$ có $P(f) = \\sqrt{T}\\,\\mathrm{sinc}(fT)e^{-j\\pi fT}$ và $\\sigma_a^2 = A^2 T$, ta thu được phổ dạng bình phương hàm sinc (xem mục 10.7 để xem đồ thị phổ):</p>
        $$G_s(f) = A^2 T\\,\\mathrm{sinc}^2(fT) = A^2 T \\left(\\frac{\\sin(\\pi fT)}{\\pi fT}\\right)^2.$$

        <h4>Các định nghĩa băng thông (Định nghĩa 10.1) &amp; Ví dụ 10.1</h4>
        <p>Băng thông $B$ [Hz] của tín hiệu $s(t)$ là vùng tần số chứa phần năng lượng quan trọng nhất của $G_s(f)$. Do hầu hết tín hiệu thực không giới hạn phổ tuyệt đối, kỹ thuật truyền thông dùng 6 tiêu chí đo băng thông sau (áp dụng cho 2-PAM xung vuông với $T = T_b$):</p>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Tiêu chí băng thông</th>
              <th>Băng thông 2-PAM xung vuông</th>
              <th>Ưu điểm / Hạn chế chính</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Toàn bộ phổ</b></td>
              <td>$B = \\infty$ [Hz]</td>
              <td>Trực quan lý thuyết; bất khả thi với tín hiệu thực không giới hạn băng.</td>
            </tr>
            <tr>
              <td><b>Nửa công suất (−3 dB)</b></td>
              <td>$B \\approx 0.44 / T_b$ [Hz]</td>
              <td>Dễ đo trên máy phân tích phổ; bỏ qua phần năng lượng phân tán ngoài −3 dB.</td>
            </tr>
            <tr>
              <td><b>Nhiễu tương đương</b></td>
              <td>$B = 0.5 / T_b$ [Hz]</td>
              <td>Gắn trực tiếp công suất nhiễu trắng đầu ra; phụ thuộc giả thiết nhiễu trắng và chuẩn hóa đỉnh.</td>
            </tr>
            <tr>
              <td><b>Null-to-null (búp chính)</b></td>
              <td>$B = 1 / T_b$ [Hz]</td>
              <td>Phản ánh độ rộng vùng năng lượng chính; bỏ qua hoàn toàn búp phụ và rò rỉ ngoài dải.</td>
            </tr>
            <tr>
              <td><b>99% công suất</b></td>
              <td>$B \\approx 10.29 / T_b$ [Hz]</td>
              <td>So sánh nhất quán mọi dạng phổ; ngưỡng 99% mang tính quy ước, phải tích phân số.</td>
            </tr>
            <tr>
              <td><b>Ngưỡng suy giảm (−35 dB / −50 dB)</b></td>
              <td>$B \\approx 17.56/T_b$ (−35 dB)<br>$B \\approx 100.52/T_b$ (−50 dB)</td>
              <td>Đánh giá tốt phát xạ ngoài dải (OOB) và giao thoa kênh lân cận; nhạy với phổ gợn.</td>
            </tr>
          </tbody>
        </table>

        <h4>Băng thông Nyquist &amp; Hiệu suất sử dụng phổ</h4>
        <p>Hiệu suất sử dụng phổ được định nghĩa bởi $\\eta = R_b / B$ [bps/Hz]. So sánh giữa bộ lọc thông thấp lý tưởng (xung sinc) và bộ lọc căn bậc hai cosin nâng (RRC) với hệ số cuốn (<i>roll-off factor</i>) $0 \\le \\alpha \\le 1$:</p>
        <div class="th-thm">
          <h4>Băng thông &amp; hiệu suất phổ của 2-PAM</h4>
          <ul>
            <li><b>Bộ lọc thông thấp lý tưởng (sinc, $\\alpha = 0$):</b>
              $$B_{\\mathrm{id}} = \\frac{R}{2} = \\frac{R_b}{2}\\text{ [Hz]}, \\qquad \\eta_{\\mathrm{id}} = \\frac{R_b}{B_{\\mathrm{id}}} = 2\\text{ [bps/Hz]}.$$</li>
            <li><b>Bộ lọc RRC với hệ số cuốn $\\alpha$:</b>
              $$B = \\frac{R}{2}(1 + \\alpha) = \\frac{R_b}{2}(1 + \\alpha)\\text{ [Hz]}, \\qquad \\eta = \\frac{R_b}{B} = \\frac{2}{1 + \\alpha}\\text{ [bps/Hz]}.$$</li>
          </ul>
          <p><i>Nhận xét:</i> Tính không lý tưởng của bộ lọc RRC làm tăng băng thông và giảm hiệu suất phổ đúng $(1 + \\alpha)$ lần.</p>
        </div>

        <h4>Cấu trúc bộ phát và bộ thu 2-PAM</h4>
        <ul>
          <li><b>Phía phát (bộ điều chế):</b> Chuỗi bit $u_T = (v_T[n])$ đi qua bộ <i>gán nhãn nhị phân</i> $e(\\cdot)$ ánh xạ sang $a[n] \\in \\{-\\alpha, +\\alpha\\}$, sau đó qua <i>bộ lọc tạo dạng xung</i> $p(t)$ (xung vuông, RC hoặc RRC) để tạo dạng sóng liên tục $s(t) = \\sum a[n]p(t - nT)$.</li>
          <li><b>Phía thu (bộ giải điều chế):</b> Tín hiệu thu $r(t)$ được đưa qua <b>bộ lọc phối hợp</b> $q(t) = p(T - t)$ nhằm cực đại hóa SNR tại thời điểm lấy mẫu. Khối <b>đồng bộ ký hiệu</b> lấy mẫu $y(t)$ tại các thời điểm tối ưu $t_0 + nT$. Tiếp theo, bộ <b>quyết định ML</b> so sánh ngưỡng tại 0 (nếu xung thỏa tiêu chuẩn Nyquist không ISI) hoặc giải mã dãy tối ưu toàn cục (như thuật toán Viterbi nếu còn ISI). Cuối cùng, khối ánh xạ ngược $e^{-1}(\\cdot)$ khôi phục chuỗi bit $v_R[n]$.</li>
        </ul>

        <details class="th-ex">
          <summary>📝 Ví dụ 10.1b: Tính băng thông và hiệu suất phổ 2-PAM dùng RRC (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Một hệ thống 2-PAM truyền tốc độ $R_b = 1\\text{ Mbps}$ dùng cặp bộ lọc phát–thu RRC có hệ số cuốn $\\alpha = 0.5$. Tính băng thông tối thiểu cần thiết và hiệu suất phổ. Nếu giảm $\\alpha$ xuống $0.25$ thì băng thông thay đổi ra sao?</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>Với 2-PAM, tốc độ ký hiệu $R = R_b = 1\\text{ Mbaud}$.</li>
              <li>Tại $\\alpha = 0.5$:
                $$B = \\frac{R_b}{2}(1 + \\alpha) = \\frac{10^6}{2}(1 + 0.5) = 750\\text{ kHz}, \\qquad \\eta = \\frac{2}{1.5} = \\frac{4}{3} \\approx 1.333\\text{ bps/Hz}.$$</li>
              <li>Tại $\\alpha = 0.25$:
                $$B = \\frac{10^6}{2}(1.25) = 625\\text{ kHz}, \\qquad \\eta = \\frac{2}{1.25} = 1.6\\text{ bps/Hz}.$$</li>
              <li>So với lọc lý tưởng ($B_{\\mathrm{id}} = 500\\text{ kHz}$, $\\eta_{\\mathrm{id}} = 2\\text{ bps/Hz}$), giảm $\\alpha$ tiết kiệm phổ nhưng làm đuôi xung tắt chậm hơn, nhạy hơn với sai số đồng bộ thời gian.</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "psd",
        mode: "rc",
        alphas: [0, 0.5, 1],
        caption: "Đáp ứng tần số Raised-Cosine của cặp lọc RRC–RRC trong hệ thống PAM băng gốc với α = 0, 0.5, 1"
      }
    },
    {
      heading: "10.2 Biểu đồ mắt (Eye Diagram)",
      bodyHtml: `
        <p><b>Biểu đồ mắt (<i>eye diagram</i>)</b> là công cụ thực nghiệm và trực quan cực kỳ quan trọng ở phía thu (thường quan sát ngay sau bộ lọc phối hợp $y(t)$) để đánh giá chất lượng tín hiệu PAM sau khi đi qua kênh truyền. Cách vẽ: cắt tín hiệu thu thành các đoạn liên tiếp dài $T$ hoặc $2T$ đồng bộ theo chu kỳ ký hiệu, rồi <b>chồng chập</b> tất cả các đoạn đó lên cùng một khung trục thời gian.</p>

        <div class="th-def">
          <h4>4 đại lượng đọc được từ biểu đồ mắt</h4>
          <ul>
            <li><b>Độ mở theo phương dọc (<i>vertical opening</i> / biên độ dự phòng chống nhiễu — <i>noise margin</i>):</b> khoảng cách biên độ giữa hai mức tín hiệu tại thời điểm lấy mẫu tối ưu. Mắt mở dọc càng rộng thì SNR càng cao và khả năng chịu nhiễu AWGN càng tốt. Nếu có méo đỉnh (<i>peak distortion</i>) do ISI, độ mở dọc bị thu hẹp lại.</li>
            <li><b>Độ mở theo phương ngang (<i>horizontal opening</i>):</b> khoảng thời gian mà các đường tín hiệu không cắt qua mức ngưỡng. Độ mở ngang càng rộng thì hệ thống càng dễ đồng bộ xung nhịp và ít nhạy cảm với <b>jitter</b> (méo dạng tại các điểm qua không — <i>zero-crossing distortion</i>).</li>
            <li><b>Độ dốc sườn tín hiệu (<i>sensitivity to timing error</i>):</b> phản ánh tốc độ chuyển mức và băng thông hệ thống. Sườn càng dốc thì biên độ giảm càng nhanh nếu lấy mẫu lệch khỏi $t_0 + nT$.</li>
            <li><b>Độ dày của nét tín hiệu:</b> cho biết trực tiếp phương sai nhiễu AWGN tức thời và mức méo phi tuyến của kênh.</li>
          </ul>
        </div>

        <h4>Thời điểm lấy mẫu tối ưu &amp; So sánh lọc lý tưởng vs RRC</h4>
        <p><b>Thời điểm lấy mẫu tối ưu</b> ($t_{\\mathrm{opt}} = t_0 + nT$, chẳng hạn $t = T$ trên khung $[0, 2T]$) là nơi <b>độ mở mắt dọc đạt cực đại</b>. Nếu đáp ứng tổng hợp $x(t) = p(t) * q(t)$ thỏa mãn tiêu chuẩn Nyquist I ($x(0) = 1$, $x(nT) = 0$ với mọi $n \\ne 0$), biểu đồ mắt không có nhiễu liên ký hiệu (ISI) tại đúng các điểm lấy mẫu.</p>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Bộ lọc tổng hợp</th>
              <th>Băng thông</th>
              <th>Đặc điểm biểu đồ mắt (Ví dụ 10.2)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Thông thấp lý tưởng (sinc, $\\alpha = 0$)</b></td>
              <td>$B = \\frac{1}{2T}$</td>
              <td>Mắt mở tối đa tại $t = T$ nhưng đuôi xung tắt chậm theo $1/t$: chỉ cần lệch nhỏ thời gian lấy mẫu (jitter) là ISI tăng vọt và mắt khép nhanh.</td>
            </tr>
            <tr>
              <td><b>Cặp RRC–RRC ($\\alpha = 0.5$)</b></td>
              <td>$B = \\frac{0.75}{T}$</td>
              <td>Đáp ứng tổng là Raised-Cosine nên triệt ISI tại $t = nT$. Băng thông rộng hơn giúp sườn chuyển mức nhanh, đuôi xung tắt nhanh hơn (theo $1/t^3$), độ mở mắt ngang tốt và ít nhạy jitter. Dưới AWGN, các nét dày lên làm hẹp dần độ mở dọc.</td>
            </tr>
          </tbody>
        </table>
      `,
      svg: {
        kind: "eye",
        isi: 0.14,
        caption: "Biểu đồ mắt minh họa của 2-PAM trên khoảng [0, 2T]: thời điểm lấy mẫu tối ưu t = T và độ mở mắt dọc (biên độ dự phòng chống nhiễu)"
      }
    },
    {
      heading: "10.3 Xác suất lỗi của điều chế 2-PAM",
      bodyHtml: `
        <p>Xét hệ thống 2-PAM truyền trên kênh AWGN có mật độ phổ công suất nhiễu hai phía $N_0 / 2$. Sau bộ lọc phối hợp và lấy mẫu tại thời điểm tối ưu $t_0 + nT$, thống kê đủ ở không gian tín hiệu 1 chiều là:</p>
        $$\\rho = s + w, \\qquad s \\in \\{-\\sqrt{E_b},\\; +\\sqrt{E_b}\\}, \\qquad w \\sim \\mathcal{N}\\!\\left(0,\\; \\frac{N_0}{2}\\right).$$

        <div class="th-thm">
          <h4>Dẫn xuất đầy đủ xác suất lỗi 2-PAM (SER = BER)</h4>
          <p>Giả sử hai bit 0 và 1 đồng xác suất ($P(0) = P(1) = 1/2$). Theo tiêu chuẩn <b>ML</b>, vùng quyết định tối ưu chia trục thực tại ngưỡng 0: chọn bit 1 nếu $\\rho &gt; 0$ và chọn bit 0 nếu $\\rho &lt; 0$.</p>
          <p>Xác suất lỗi có điều kiện khi phát bit 0 ($s = -\\sqrt{E_b}$) là:</p>
          $$P(e \\mid 0) = P(\\rho &gt; 0 \\mid s = -\\sqrt{E_b}) = P(w &gt; \\sqrt{E_b}) = \\int_{\\sqrt{E_b}}^{\\infty} \\frac{1}{\\sqrt{\\pi N_0}}\\exp\\!\\left(-\\frac{w^2}{N_0}\\right)dw.$$
          <p>Đổi biến $u = \\frac{w}{\\sqrt{N_0}} \\Rightarrow dw = \\sqrt{N_0}\\,du$:</p>
          $$P(e \\mid 0) = \\frac{1}{\\sqrt{\\pi}}\\int_{\\sqrt{E_b/N_0}}^{\\infty} e^{-u^2}\\,du = \\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right).$$
          <p>Do tính đối xứng, $P(e \\mid 1) = P(e \\mid 0)$. Vậy xác suất lỗi ký hiệu (SER) và lỗi bit (BER) bằng nhau tuyệt đối:</p>
          $$\\mathrm{Pr}_b(e) = \\mathrm{Pr}_s(e) = \\frac{1}{2}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = Q\\!\\left(\\frac{d_{\\min}}{\\sqrt{2N_0}}\\right).$$
        </div>

        <details class="th-ex">
          <summary>📝 Ví dụ 10.3a: Tính BER và SNR cần thiết cho 2-PAM (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Hệ thống 2-PAM đối cực hoạt động trên kênh AWGN với $E_b/N_0 = 10\\text{ dB}$. Tính xấp xỉ BER (biết $\\mathrm{erfc}(x) \\approx \\frac{e^{-x^2}}{x\\sqrt{\\pi}}$ với $x$ lớn). Để đạt BER $\\approx 10^{-6}$, $E_b/N_0$ cần khoảng bao nhiêu dB?</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>Đổi sang tuyến tính: $E_b/N_0 = 10^{10/10} = 10 \\Rightarrow x = \\sqrt{10} \\approx 3.1623$.</li>
              <li>Tính BER:
                $$P_b = \\frac{1}{2}\\,\\mathrm{erfc}(3.1623) \\approx \\frac{1}{2}\\cdot\\frac{e^{-10}}{3.1623\\sqrt{\\pi}} \\approx \\frac{4.54\\times 10^{-5}}{11.21} \\approx 4.05\\times 10^{-6}.$$
                (Giá trị chính xác là $3.87\\times 10^{-6}$.)</li>
              <li>Để đạt $P_b = 10^{-6}$ thì $\\mathrm{erfc}(x) = 2\\times 10^{-6} \\Rightarrow x \\approx 3.36 \\Rightarrow E_b/N_0 = x^2 \\approx 11.3 \\approx 10.5\\text{ dB}$ (xấp xỉ $\\sim 11\\text{ dB}$ trên đường cong giáo trình Hình 10.9 và 10.38).</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 1,
        points: [
          { x: -1, y: 0, label: "0 (−√Eb)" },
          { x: 1, y: 0, label: "1 (+√Eb)" }
        ],
        xRange: [-2, 2],
        rx: { x: 0.35, y: 0, label: "ρ" },
        caption: "Chòm sao 1 chiều của 2-PAM với ranh giới quyết định ML tối ưu tại φ₁ = 0"
      }
    },
    {
      heading: "10.4 Mã đường truyền từ điều chế 2-PAM",
      bodyHtml: `
        <p>Từ cấu trúc 2-PAM $s(t) = \\sum_{n} a[n]p(t - nT)$, bằng cách thay đổi tập biên độ $a[n]$ và hình dạng xung $p(t)$, ta thu được các <b>mã đường truyền (<i>line codes</i>)</b> băng gốc khác nhau. Mật độ phổ công suất tổng quát của mọi mã đường truyền dừng với kỳ vọng $\\mu_a = E[a[n]]$ và phương sai $\\sigma_a^2 = \\mathrm{Var}(a[n])$ là:</p>
        $$G_s(f) = \\underbrace{\\frac{\\sigma_a^2}{T}|P(f)|^2}_{\\text{continuous PSD}} + \\underbrace{\\frac{\\mu_a^2}{T^2}\\sum_{n=-\\infty}^{+\\infty}\\left|P\\!\\left(\\frac{n}{T}\\right)\\right|^2 \\delta\\!\\left(f - \\frac{n}{T}\\right)}_{\\text{discrete impulses (DC and clock)}}.$$
        <p><i>Trong đó:</i> số hạng thứ nhất là phần phổ liên tục; số hạng thứ hai là phổ vạch rời rạc (thành phần DC tại $f = 0$ và các vạch đồng bộ xung nhịp tại $n/T$).</p>

        <h4>1. Mã lưỡng cực NRZ (Bipolar / Polar NRZ)</h4>
        <p>Bit 1 và bit 0 ánh xạ thành hai mức đối xứng $+A$ và $-A$ giữ nguyên suốt chu kỳ $T$: $s_1(t) = +AP_T(t)$, $s_2(t) = -AP_T(t)$, cơ sở $b_1(t) = \\frac{1}{\\sqrt{T}}P_T(t)$. Vì $\\mu_a = 0$, không có thành phần DC và không có vạch phổ rời rạc:</p>
        $$G_s(f) = A^2 T\\,\\mathrm{sinc}^2(fT).$$
        <p>Băng thông chính (null-to-null) là $1/T$. Nhược điểm: chuỗi bit 0 hoặc 1 kéo dài không có chuyển mức, gây khó khăn cho tự đồng bộ nhịp (clock recovery).</p>

        <h4>2. Mã lưỡng cực RZ (Bipolar RZ — BRZ)</h4>
        <p>Tín hiệu nhận $+A$ (bit 1) hoặc $-A$ (bit 0) trong nửa đầu $[0, T/2)$ rồi quay về 0 trong nửa sau $[T/2, T)$: $s_{1,2}(t) = \\pm A P_{T/2}(t)$, cơ sở $b_1(t) = \\sqrt{\\frac{2}{T}}P_{T/2}(t)$. Vì $\\mu_a = 0$ và $P(f) = \\frac{T}{2}\\mathrm{sinc}\\left(\\frac{fT}{2}\\right)e^{-j\\pi fT/2}$:</p>
        $$G_s(f) = \\frac{A^2 T}{4}\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right).$$
        <p>Băng thông chính tăng gấp đôi ($2/T$), nhưng mọi bit đều có chuyển mức về 0 nên hỗ trợ tự đồng bộ rất tốt.</p>

        <h4>3. Mã lưỡng cực tam giác (Bipolar Triangular — giáo trình mục 10.4)</h4>
        <p>Dùng xung tam giác $\\Delta_T(t) = 1 - \\frac{2}{T}\\left|t - \\frac{T}{2}\\right|$ trên $[0, T]$ (bằng 0 ở ngoài), cơ sở trực chuẩn $b_1(t) = \\sqrt{\\frac{3}{T}}\\Delta_T(t)$. Do $\\Delta_T(t)$ là tích chập của hai xung vuông $P_{T/2}(t)$, biến đổi Fourier có dạng $\\mathrm{sinc}^2$, dẫn đến PSD suy giảm nhanh bậc 4:</p>
        $$G_s(f) = \\frac{A^2 T}{4}\\,\\mathrm{sinc}^4\\!\\left(\\frac{fT}{2}\\right).$$
        <p>Ưu điểm: búp phụ tắt rất nhanh theo $1/f^4$ (giảm rò phổ sang kênh lân cận), không có DC.</p>

        <h4>4. Mã Manchester</h4>
        <p>Mỗi bit luôn có <b>một lần chuyển mức ngay giữa chu kỳ</b> $T/2$ (theo quy ước <b>G.E. Thomas</b> trong giáo trình: bit 1 chuyển cao $\\to$ thấp, bit 0 chuyển thấp $\\to$ cao; lưu ý chuẩn IEEE 802.3 đảo cực ngược lại). Xung cơ sở: $b_1(t) = \\frac{1}{\\sqrt{T}}\\left[P_{T/2}(t) - P_{T/2}\\!\\left(t - \\frac{T}{2}\\right)\\right]$.</p>
        <div class="th-thm">
          <h4>Định lý 10.1: Mật độ phổ công suất mã Manchester</h4>
          <p>Với chuỗi bit độc lập đồng xác suất ($\\mu_a = 0$, mức điện áp $\\pm A$ nên $\\sigma_a^2 = A^2 T$ khi chuẩn hóa năng lượng xung $p(t)$):</p>
          $$G_s(f) = A^2 T\\,\\frac{\\sin^4\\!\\left(\\frac{\\pi fT}{2}\\right)}{\\left(\\frac{\\pi fT}{2}\\right)^2}.$$
          <p><b>Chứng minh tóm tắt:</b> Biến đổi Fourier của $p(t)$ là:</p>
          $$P(f) = \\frac{\\sqrt{T}}{2}\\,\\mathrm{sinc}\\!\\left(\\frac{fT}{2}\\right) e^{-j\\pi fT/2}\\left(1 - e^{-j\\pi fT}\\right).$$
          <p>Lấy mô-đun bình phương và dùng $|1 - e^{-j\\pi fT}|^2 = 2[1 - \\cos(\\pi fT)] = 4\\sin^2(\\pi fT/2)$:</p>
          $$|P(f)|^2 = T\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right)\\sin^2\\!\\left(\\frac{\\pi fT}{2}\\right) = T\\,\\frac{\\sin^4(\\pi fT/2)}{(\\pi fT/2)^2}.$$
          <p>Thay vào $G_s(f) = (\\sigma_a^2/T)|P(f)|^2$ ta được kết quả. Phổ bằng <b>0 tại DC ($f = 0$)</b>, đạt cực đại tại $f \\approx 0.74/T$ và có điểm null đầu tiên tại $f = 2/T$.</p>
        </div>

        <h4>5. Mã đơn cực NRZ (Unipolar NRZ)</h4>
        <p>Bit 1 ánh xạ thành $+A$, bit 0 ánh xạ thành $0$ V suốt chu kỳ $T$: $s_1(t) = +AP_T(t)$, $s_2(t) = 0$.</p>
        <div class="th-thm">
          <h4>Định lý 10.2: Mật độ phổ công suất mã Unipolar NRZ</h4>
          <p>Với $a[n] \\in \\{+A, 0\\}$ đồng xác suất: $\\mu_a = A/2$, $E[a^2[n]] = A^2/2 \\Rightarrow \\sigma_a^2 = A^2/4$. Với $P(f) = T\\,\\mathrm{sinc}(fT)e^{-j\\pi fT}$, ta có $|P(n/T)|^2 = 0$ với mọi $n \\ne 0$ và $|P(0)|^2 = T^2$, suy ra:</p>
          $$G_s(f) = \\frac{A^2}{4} T\\,\\mathrm{sinc}^2(fT) + \\frac{A^2}{4}\\,\\delta(f).$$
          <p><i>Nhận xét:</i> Tồn tại <b>xung Dirac rất mạnh tại DC ($f = 0$)</b> gây hao phí công suất, không truyền qua được biến áp/tụ cách ly và dễ trôi đường nền (<i>baseline wander</i>). So với Bipolar NRZ cùng công suất trung bình (cùng $E_b$), Unipolar NRZ mất <b>3 dB</b> về khả năng chống nhiễu (hoặc mất <b>6 dB</b> nếu xét cùng biên độ đỉnh $A$).</p>
        </div>

        <h4>6. Mã đơn cực RZ (Unipolar RZ)</h4>
        <p>Bit 1 là xung $+A$ rộng $T/2$ rồi về $0$; bit 0 là mức $0$ suốt chu kỳ $T$. Với $\\mu_a = A/2$, $\\sigma_a^2 = A^2/4$ và $|P(f)|^2 = \\frac{T^2}{4}\\mathrm{sinc}^2\\left(\\frac{fT}{2}\\right)$:</p>
        $$G_s(f) = \\frac{A^2 T}{16}\\,\\mathrm{sinc}^2\\!\\left(\\frac{fT}{2}\\right) + \\frac{A^2}{16}\\,\\delta(f) + \\frac{A^2}{16}\\sum_{i=-\\infty}^{+\\infty}\\mathrm{sinc}^2\\!\\left(\\frac{2i+1}{2}\\right)\\delta\\!\\left(f - \\frac{2i+1}{T}\\right).$$
        <div class="th-note">
          <b>Lưu ý chính xác so với công thức (10.27) trong giáo trình:</b> Phần diễn giải trong giáo trình nêu đúng rằng phổ Unipolar RZ có xung Dirac cả tại gốc tọa độ ($f = 0$) lẫn tại các bội lẻ của $1/T$ ($f = \\pm 1/T, \\pm 3/T, \\dots$), nhưng công thức (10.27) bị in thiếu số hạng $n = 0$ là $\\frac{A^2}{16}\\delta(f)$. Bổ sung đầy đủ ta thấy đúng $n = 0$ cho thành phần DC, còn $n = 2i + 1$ cho các vạch đồng bộ nhịp tại bội lẻ của $1/T$.
        </div>

        <h4>7. Mã AMI (Alternate Mark Inversion — mở rộng chuẩn môn học)</h4>
        <p>AMI là mã giả tam cấp (<i>pseudoternary</i> / 3 mức $+A, 0, -A$): bit <b>0</b> luôn ở mức $0$ V; bit <b>1</b> (<i>mark</i>) luân phiên đổi dấu $+A, -A, +A, -A, \\dots$. Nhờ vậy thành phần <b>DC triệt tiêu hoàn toàn</b>, phát hiện được lỗi đơn qua vi phạm quy tắc luân phiên dấu (<i>bipolar violation</i>), và băng thông chính hẹp ($1/T$). Nhược điểm: chuỗi bit 0 kéo dài làm mất đồng bộ clock (khắc phục trong thực tế bằng mã xáo trộn HDB3 hoặc B8ZS).</p>

        <h4>Bảng so sánh tổng hợp 7 mã đường truyền</h4>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Mã đường truyền</th>
              <th>Mức điện áp</th>
              <th>Thành phần DC</th>
              <th>Tự đồng bộ clock</th>
              <th>Băng thông chính (null-to-null)</th>
              <th>Ưu điểm / Nhược điểm &amp; Ứng dụng</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Unipolar NRZ</b></td>
              <td>$0, +A$</td>
              <td>Lớn ($\\frac{A^2}{4}\\delta(f)$)</td>
              <td>Kém</td>
              <td>$1/T$</td>
              <td>Mạch cực đơn giản (TTL/CMOS); trôi DC, không qua biến áp.</td>
            </tr>
            <tr>
              <td><b>Bipolar (Polar) NRZ</b></td>
              <td>$-A, +A$</td>
              <td>Không (nếu cân bằng bit)</td>
              <td>Kém (chuỗi 0/1 dài)</td>
              <td>$1/T$</td>
              <td>Chống nhiễu tốt nhất trong các mã 2 mức cùng công suất; cần scrambler.</td>
            </tr>
            <tr>
              <td><b>Unipolar RZ</b></td>
              <td>$0, +A$ (nửa chu kỳ)</td>
              <td>Có ($\\frac{A^2}{16}\\delta(f)$)</td>
              <td>Khá (có vạch $1/T$, kém với chuỗi 0 dài)</td>
              <td>$2/T$</td>
              <td>Dễ tách xung nhịp từ búp lẻ; tốn gấp đôi băng thông và vẫn còn DC.</td>
            </tr>
            <tr>
              <td><b>Bipolar RZ (BRZ)</b></td>
              <td>$-A, 0, +A$</td>
              <td>Không</td>
              <td>Rất tốt (mọi bit về 0)</td>
              <td>$2/T$</td>
              <td>Đồng bộ mạnh, không DC; tốn băng thông gấp đôi NRZ.</td>
            </tr>
            <tr>
              <td><b>Bipolar Triangular</b></td>
              <td>$-A, +A$ (xung $\\Delta_T$)</td>
              <td>Không</td>
              <td>Trung bình</td>
              <td>$2/T$ (búp phụ tắt $1/f^4$)</td>
              <td>Phổ gọn, ít nhiễu kênh kề; phức tạp hơn xung chữ nhật.</td>
            </tr>
            <tr>
              <td><b>Manchester</b></td>
              <td>$-A, +A$ (đổi giữa bit)</td>
              <td>Không ($G_s(0)=0$)</td>
              <td>Tuyệt vời (chuyển mức mỗi bit)</td>
              <td>$2/T$ (đỉnh ở $0.74/T$)</td>
              <td>Không DC, tự đồng bộ hoàn hảo; dùng trong Ethernet 10BASE-T, RFID.</td>
            </tr>
            <tr>
              <td><b>AMI</b></td>
              <td>$-A, 0, +A$ (bit 1 đảo dấu)</td>
              <td>Không ($G_s(0)=0$)</td>
              <td>Kém với chuỗi 0 dài</td>
              <td>$1/T$</td>
              <td>Băng thông hẹp, phát hiện lỗi đơn; dùng trong đường truyền T1/E1.</td>
            </tr>
          </tbody>
        </table>
      `,
      svg: {
        kind: "waveform",
        bits: "10110010",
        mode: "bipolar_nrz",
        caption: "Dạng sóng Bipolar/Polar NRZ cho chuỗi bit 10110010 (mức ±A, giữ nguyên suốt chu kỳ bit)"
      }
    },
    {
      heading: "10.4.1 Minh họa dạng sóng mã Manchester",
      bodyHtml: `
        <p>Quan sát chuỗi bit <code>10110010</code> dưới dạng mã <b>Manchester</b> (quy ước G.E. Thomas: bit <code>1</code> chuyển từ $+A$ xuống $-A$, bit <code>0</code> chuyển từ $-A$ lên $+A$ tại chính giữa mỗi chu kỳ bit $T/2$; chuẩn IEEE 802.3 đảo cực ngược lại). Ngay cả khi xuất hiện hai bit giống nhau liên tiếp (<code>11</code> hay <code>00</code>), tín hiệu vẫn có chuyển mức bắt buộc tại giữa chu kỳ để mạch thu khóa pha xung nhịp liên tục.</p>
      `,
      svg: {
        kind: "waveform",
        bits: "10110010",
        mode: "manchester",
        caption: "Dạng sóng mã Manchester cho chuỗi bit 10110010 (chuyển mức bắt buộc ở giữa mỗi bit T/2)"
      }
    },
    {
      heading: "10.4.2 Minh họa dạng sóng mã AMI (Alternate Mark Inversion)",
      bodyHtml: `
        <p>Với cùng chuỗi bit <code>10110010</code>, mã <b>AMI</b> biểu diễn mọi bit <code>0</code> ở mức $0$ V, còn các bit <code>1</code> lần lượt đổi dấu $+A, -A, +A, -A$. Nhờ cân bằng số xung dương và xung âm, phổ năng lượng tại $f = 0$ bằng không, trong khi các chuỗi <code>00</code> kéo dài không có cạnh chuyển mức nên thực tế thường kết hợp với mã chèn vi phạm (như HDB3 hoặc B8ZS).</p>
      `,
      svg: {
        kind: "waveform",
        bits: "10110010",
        mode: "ami",
        caption: "Dạng sóng mã AMI cho chuỗi bit 10110010 (bit 0 ở mức 0, bit 1 đảo dấu luân phiên +A/−A)"
      }
    },
    {
      heading: "10.5 Điều chế biên độ xung m-PAM",
      bodyHtml: `
        <p><b>Điều chế m-PAM</b> mở rộng 2-PAM lên $m = 2^k$ mức biên độ đối xứng qua gốc tọa độ trong không gian 1 chiều ($d = 1$) để truyền $k = \\log_2(m)$ bit trên mỗi ký hiệu ($T = k T_b$, $R = R_b / k$):</p>
        $$\\mathcal{M} = \\{\\pm A,\\; \\pm 3A,\\; \\dots,\\; \\pm(m-1)A\\} \\subset \\mathbb{R},$$
        <p>hay viết theo thứ tự tăng dần: $s_i = (2i - 1 - m)A$ với $i = 1, 2, \\dots, m$ (giáo trình ký hiệu bước nửa khoảng cách là $\\alpha$ thay cho $A$). Khoảng cách Euclid nhỏ nhất giữa hai điểm lân cận là $d_{\\min} = 2A$.</p>

        <div class="th-thm">
          <h4>Chứng minh năng lượng trung bình $E_s$, $E_b$ và khoảng cách $d_{\\min}$</h4>
          <p>Giả sử $m$ ký hiệu đồng xác suất. Do tính đối xứng qua gốc tọa độ:</p>
          $$E_s = \\frac{1}{m}\\sum_{i=1}^{m} s_i^2 = \\frac{2A^2}{m}\\sum_{j=1}^{m/2}(2j - 1)^2.$$
          <p>Sử dụng đẳng thức tổng bình phương các số lẻ đầu tiên $\\sum_{j=1}^{N}(2j - 1)^2 = \\frac{N(4N^2 - 1)}{3}$ với $N = m/2$:</p>
          $$E_s = \\frac{2A^2}{m}\\cdot\\frac{\\frac{m}{2}\\left(m^2 - 1\\right)}{3} = \\frac{m^2 - 1}{3}\\,A^2.$$
          <p>Từ đó suy ra năng lượng trung bình mỗi bit và biên độ $A$ theo $E_b$:</p>
          $$E_b = \\frac{E_s}{k} = \\frac{m^2 - 1}{3k}\\,A^2 \\;\\Longrightarrow\\; A = \\sqrt{\\frac{3k}{m^2 - 1}E_b}, \\qquad d_{\\min} = 2A = 2\\sqrt{\\frac{3k}{m^2 - 1}E_b}.$$
        </div>

        <h4>Băng thông, hiệu suất phổ và biểu đồ mắt</h4>
        <ul>
          <li><b>Lọc thông thấp lý tưởng (sinc):</b> $B_{\\mathrm{id}} = \\frac{R}{2} = \\frac{R_b}{2k}$ [Hz], $\\eta_{\\mathrm{id}} = 2k = 2\\log_2(m)$ [bps/Hz] (gấp $k$ lần 2-PAM).</li>
          <li><b>Lọc RRC hệ số cuốn $\\alpha$:</b> $B = \\frac{R_b}{2k}(1 + \\alpha)$ [Hz], $\\eta = \\frac{2k}{1 + \\alpha}$ [bps/Hz].</li>
          <li><b>Biểu đồ mắt:</b> Hệ thống m-PAM có $(m - 1)$ khe mắt xếp chồng theo phương dọc (4-PAM có 3 mắt, 8-PAM có 7 mắt). Khi $m$ tăng gấp đôi mà giữ nguyên $E_s$, biên độ giữa các mức thu hẹp gần một nửa nên mắt hẹp lại, rất nhạy với nhiễu AWGN và sai số đồng bộ.</li>
        </ul>

        <h4>Gán nhãn Gray cho 4-PAM và 8-PAM</h4>
        <p>Để hai ký hiệu kề nhau chỉ sai khác đúng 1 bit (giảm BER tại SNR cao), ta dùng <b>mã Gray phản xạ</b>:</p>
        <ul>
          <li><b>4-PAM ($k = 2$):</b> <code>00</code> $\\leftrightarrow -3A$, <code>01</code> $\\leftrightarrow -A$, <code>11</code> $\\leftrightarrow +A$, <code>10</code> $\\leftrightarrow +3A$. <i>(Lưu ý sửa lỗi đánh máy trong Ví dụ 10.4 giáo trình: chữ in nhầm nhãn <code>10</code> và <code>11</code> cùng trỏ vào $s_1$ thay vì $s_3 = +\\alpha$ và $s_4 = +3\\alpha$; thứ tự Gray đúng là <code>00, 01, 11, 10</code>.)</i></li>
          <li><b>8-PAM ($k = 3$):</b> Theo giáo trình (10.31): <code>110</code> $(-7A)$, <code>111</code> $(-5A)$, <code>101</code> $(-3A)$, <code>100</code> $(-A)$, <code>000</code> $(+A)$, <code>001</code> $(+3A)$, <code>011</code> $(+5A)$, <code>010</code> $(+7A)$ — mọi cặp liền kề khác nhau đúng 1 bit.</li>
        </ul>

        <div class="th-thm">
          <h4>Xác suất lỗi ký hiệu (SER) chính xác &amp; lỗi bit (BER) mã Gray của m-PAM</h4>
          <p>Trên kênh AWGN ($\\sigma = \\sqrt{N_0/2}$), các ranh giới quyết định ML nằm chính giữa các mức kế nhau ($0, \\pm 2A, \\dots, \\pm(m-2)A$):</p>
          <ul>
            <li><b>2 điểm ngoài cùng</b> ($\\pm(m-1)A$) chỉ có <b>1 lân cận</b> ở khoảng cách $2A$: xác suất lỗi $= P(w &gt; A) = \\frac{1}{2}\\mathrm{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.</li>
            <li><b>$(m - 2)$ điểm bên trong</b> có <b>2 lân cận</b> hai bên ở khoảng cách $2A$: xác suất lỗi $= 2P(w &gt; A) = \\mathrm{erfc}\\left(\\frac{A}{\\sqrt{N_0}}\\right)$.</li>
          </ul>
          <p>Lấy trung bình trên $m$ điểm đồng xác suất, ta có <b>SER chính xác</b>:</p>
          $$\\mathrm{Pr}_s(e) = \\frac{1}{m}\\left[2\\cdot\\frac{1}{2}\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right) + (m-2)\\mathrm{erfc}\\!\\left(\\frac{A}{\\sqrt{N_0}}\\right)\\right] = \\frac{m - 1}{m}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2 - 1}\\frac{E_b}{N_0}}\\right).$$
          <p>Ở SNR trung bình–cao, sai số chủ yếu xảy ra giữa hai mức kề nhau; nhờ mã Gray mỗi lỗi ký hiệu chỉ gây đúng 1 lỗi bit trong $k$ bit nên <b>BER tiệm cận</b> là:</p>
          $$\\mathrm{Pr}_b(e) \\approx \\frac{\\mathrm{Pr}_s(e)}{k} = \\frac{m - 1}{m k}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{3k}{m^2 - 1}\\frac{E_b}{N_0}}\\right).$$
        </div>

        <details class="th-ex">
          <summary>📝 Ví dụ 10.5a: Phân tích đầy đủ 4-PAM và độ suy giảm SNR so với 2-PAM (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Cho điều chế 4-PAM với chùm $\\{-3A, -A, +A, +3A\\}$ gán nhãn Gray. Tính $E_s$, $E_b$, $d_{\\min}$, SER chính xác, BER tiệm cận và độ thiệt hại $E_b/N_0$ (theo dB) so với 2-PAM.</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>$m = 4$, $k = \\log_2(4) = 2$.</li>
              <li>Năng lượng ký hiệu: $E_s = \\frac{4^2 - 1}{3}A^2 = 5A^2$ (kiểm tra trực tiếp: $\\frac{9 + 1 + 1 + 9}{4}A^2 = 5A^2$).</li>
              <li>Năng lượng bit: $E_b = \\frac{E_s}{2} = \\frac{5}{2}A^2 \\Rightarrow A = \\sqrt{\\frac{2}{5}E_b}$, $d_{\\min} = 2A = 2\\sqrt{\\frac{2}{5}E_b}$.</li>
              <li>SER chính xác:
                $$P_s = \\frac{3}{4}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right).$$</li>
              <li>BER tiệm cận mã Gray:
                $$P_b \\approx \\frac{P_s}{2} = \\frac{3}{8}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{2}{5}\\frac{E_b}{N_0}}\\right).$$</li>
              <li>So với 2-PAM ($P_b = \\frac{1}{2}\\mathrm{erfc}(\\sqrt{E_b/N_0})$), đối số trong căn bị suy giảm theo hệ số $2/5$, tức để có cùng BER (tiệm cận SNR cao), 4-PAM cần thêm:
                $$\\Delta\\left(\\frac{E_b}{N_0}\\right) \\approx 10\\log_{10}\\!\\left(\\frac{5}{2}\\right) \\approx 3.98\\text{ dB} \\approx 4\\text{ dB}.$$</li>
            </ol>
          </div>
        </details>

        <details class="th-ex">
          <summary>📝 Ví dụ 10.5b: Phân tích đầy đủ 8-PAM và so sánh hiệu suất phổ (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Cho điều chế 8-PAM với tốc độ bit $R_b = 12\\text{ Mbps}$ dùng lọc RRC $\\alpha = 0.25$. Tính $E_s$, $E_b$, băng thông $B$, hiệu suất phổ $\\eta$, SER chính xác, BER tiệm cận và mức tăng $E_b/N_0$ cần thiết so với 2-PAM.</p>
            <p><b>Lời giải:</b></p>
            <ol>
              <li>$m = 8$, $k = \\log_2(8) = 3$, tốc độ ký hiệu $R = \\frac{12}{3} = 4\\text{ Mbaud}$.</li>
              <li>Năng lượng: $E_s = \\frac{8^2 - 1}{3}A^2 = 21A^2$, $E_b = \\frac{21}{3}A^2 = 7A^2 \\Rightarrow A = \\sqrt{\\frac{E_b}{7}}$.</li>
              <li>Băng thông và hiệu suất phổ:
                $$B = \\frac{R}{2}(1 + \\alpha) = \\frac{4}{2}(1.25) = 2.5\\text{ MHz}, \\qquad \\eta = \\frac{2k}{1 + \\alpha} = \\frac{6}{1.25} = 4.8\\text{ bps/Hz}.$$</li>
              <li>SER chính xác và BER tiệm cận:
                $$P_s = \\frac{7}{8}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{1}{7}\\frac{E_b}{N_0}}\\right), \\qquad P_b \\approx \\frac{7}{24}\\,\\mathrm{erfc}\\!\\left(\\sqrt{\\frac{1}{7}\\frac{E_b}{N_0}}\\right).$$</li>
              <li>So với 2-PAM, 8-PAM tiết kiệm băng thông gấp 3 lần nhưng phải bù công suất xấp xỉ:
                $$\\Delta\\left(\\frac{E_b}{N_0}\\right) \\approx 10\\log_{10}(7) \\approx 8.45\\text{ dB}.$$</li>
            </ol>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 1,
        points: [
          { x: -3, y: 0, label: "00 (−3A)" },
          { x: -1, y: 0, label: "01 (−A)" },
          { x: 1, y: 0, label: "11 (+A)" },
          { x: 3, y: 0, label: "10 (+3A)" }
        ],
        xRange: [-4, 4],
        caption: "Chòm sao 1D của 4-PAM gán nhãn Gray với 3 ngưỡng quyết định ML tại −2A, 0, +2A"
      }
    },
    {
      heading: "10.6 Cân bằng giữa hiệu quả sử dụng phổ và xác suất lỗi",
      bodyHtml: `
        <p>Khi tăng số mức điều chế $m = 2^k$ trên cùng một kênh băng gốc có băng thông cố định $B$, tốc độ dữ liệu và hiệu suất phổ tăng tuyến tính theo $k = \\log_2(m)$ ($\\eta_{\\mathrm{id}} = 2k$), nhưng khoảng cách tương đối giữa các điểm giảm mạnh làm xác suất lỗi tăng vọt (đường cong BER dịch sang phải).</p>

        <table class="fc-table">
          <thead>
            <tr>
              <th>Sơ đồ</th>
              <th>$k$ (bit/sym)</th>
              <th>$\\eta_{\\mathrm{id}}$ (bps/Hz)</th>
              <th>$E_s / A^2$</th>
              <th>Hệ số $\\frac{3k}{m^2 - 1}$</th>
              <th>Thiệt hại $E_b/N_0$ so với 2-PAM (xấp xỉ)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><b>2-PAM</b></td><td>1</td><td>2</td><td>1</td><td>$1$</td><td>0 dB</td></tr>
            <tr><td><b>4-PAM</b></td><td>2</td><td>4</td><td>5</td><td>$2/5 = 0.400$</td><td>$+4.0$ dB</td></tr>
            <tr><td><b>8-PAM</b></td><td>3</td><td>6</td><td>21</td><td>$1/7 \\approx 0.143$</td><td>$+8.5$ dB</td></tr>
            <tr><td><b>16-PAM</b></td><td>4</td><td>8</td><td>85</td><td>$4/85 \\approx 0.047$</td><td>$+13.3$ dB</td></tr>
            <tr><td><b>256-PAM</b></td><td>8</td><td>16</td><td>21845</td><td>$8/21845 \\approx 3.66\\times 10^{-4}$</td><td>$+34.4$ dB</td></tr>
          </tbody>
        </table>

        <details class="th-ex">
          <summary>📝 Ví dụ 10.6 (giáo trình): So sánh 2-PAM và 256-PAM trên kênh thoại 4 kHz (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p><b>Đề bài:</b> Một kênh băng tần cơ sở có băng thông $B = 4\\text{ kHz}$ dùng bộ lọc thông thấp lý tưởng. So sánh tốc độ truyền dữ liệu và yêu cầu $E_b/N_0$ (ở $\\mathrm{BER} = 10^{-10}$) giữa 2-PAM và 256-PAM.</p>
            <p><b>Lời giải:</b></p>
            <ul>
              <li>Với <b>2-PAM</b> ($\\eta_{\\mathrm{id}} = 2$ bps/Hz): $R_b = 2 \\times 4 = 8\\text{ kbps}$.</li>
              <li>Với <b>256-PAM</b> ($k = 8$, $\\eta_{\\mathrm{id}} = 16$ bps/Hz): $R_b = 2 \\times 8 \\times 4 = 64\\text{ kbps}$ (gấp 8 lần 2-PAM).</li>
              <li>Tuy nhiên, để giữ nguyên $\\mathrm{BER} = 10^{-10}$, 256-PAM đòi hỏi $E_b/N_0$ lớn hơn 2-PAM khoảng <b>34 dB</b> (gần 2500 lần công suất!). Trong kênh SNR thấp/nhiễu mạnh nên chọn $m$ nhỏ; chỉ khi kênh sạch và SNR rất cao mới nên tăng $m$.</li>
            </ul>
          </div>
        </details>
      `,
      svg: null
    },
    {
      heading: "10.7 Điều chế tuyến tính (từ m-PAM sang m-ASK)",
      bodyHtml: `
        <p>Thay vì phát trực tiếp xung băng gốc $p(t)$, nếu ta nhân với sóng mang điều hòa tần số $f_0$ để tạo bộ định dạng xung thông dải $p'(t) = p(t)\\cos(2\\pi f_0 t)$, ta thu được kỹ thuật <b>điều chế tuyến tính thông dải</b>:</p>
        $$s'(t) = \\sum_{n} a[n]\\,p(t - nT)\\cos(2\\pi f_0 t).$$
        <p>Mật độ phổ công suất bị dịch từ quanh $0$ Hz sang đối xứng quanh $\\pm f_0$ (công thức 10.41–10.42):</p>
        $$G'(f) = \\frac{1}{4}\\bigl[G(f - f_0) + G(f + f_0)\\bigr] = \\frac{x}{4}\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr] = \\frac{\\sigma_a^2}{4T}\\bigl[|P(f - f_0)|^2 + |P(f + f_0)|^2\\bigr].$$

        <h4>Điều kiện bảo toàn xác suất lỗi bit (BER)</h4>
        <p>Về nguyên tắc, phép dịch phổ lên $f_0$ <b>không làm thay đổi BER</b> trong kênh AWGN so với m-PAM tương ứng nếu thỏa mãn đồng thời:</p>
        <ul>
          <li>Bộ thu thực hiện giải điều chế kết hợp (<i>coherent</i>): nhân lại với $\\cos(2\\pi f_0 t)$ đã <b>đồng bộ hoàn toàn về tần số và pha</b> với sóng mang phát, rồi lọc thông thấp để đưa về băng gốc.</li>
          <li>Kênh truyền phẳng (không fading chọn lọc tần số) và có nhiễu trắng AWGN. Nếu mất đồng bộ pha hoặc kênh suy hao phụ thuộc tần số, BER sẽ suy giảm.</li>
        </ul>

        <h4>So sánh m-PAM và m-ASK</h4>
        <p>Áp dụng điều chế tuyến tính cho m-PAM tạo thành <b>m-ASK (Amplitude Shift Keying — khóa dịch biên độ)</b>. Đặc biệt, <b>2-ASK đối cực trùng hoàn toàn với 2-PSK (BPSK)</b> (sẽ học kỹ ở Chương 11).</p>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Tiêu chí</th>
              <th>m-PAM (băng gốc)</th>
              <th>m-ASK (thông dải)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Vùng phổ năng lượng</b></td>
              <td>Quanh $f = 0$ Hz (một phía dương $[0, B]$)</td>
              <td>Quanh $\\pm f_0$ (hai biên $[f_0 - B/2,\\, f_0 + B/2]$)</td>
            </tr>
            <tr>
              <td><b>Băng thông lý tưởng $B_{\\mathrm{id}}$</b></td>
              <td>$R / 2 = R_b / (2k)$ [Hz]</td>
              <td>$R = R_b / k$ [Hz] (gấp đôi m-PAM)</td>
            </tr>
            <tr>
              <td><b>Hiệu suất phổ $\\eta_{\\mathrm{id}}$</b></td>
              <td>$2k$ [bps/Hz]</td>
              <td>$k$ [bps/Hz] (một nửa m-PAM)</td>
            </tr>
            <tr>
              <td><b>Đồng bộ sóng mang</b></td>
              <td>Không cần</td>
              <td>Bắt buộc (đồng bộ tần số &amp; pha)</td>
            </tr>
            <tr>
              <td><b>Thực tế ứng dụng</b></td>
              <td>Cáp, sợi quang, PCIe/Ethernet băng gốc</td>
              <td>Ít dùng cho $m &gt; 2$ vì kém chịu fading biên độ; nhường chỗ cho m-PSK / m-QAM</td>
            </tr>
          </tbody>
        </table>
      `,
      svg: {
        kind: "psd",
        mode: "sinc2",
        caption: "Phổ mật độ công suất dạng sinc²(fT) của xung vuông băng gốc; khi nhân với cos(2πf₀t) phổ được dịch thành hai bản sao tại ±f₀"
      }
    },
    {
      heading: "10.8 Tổng kết chương",
      bodyHtml: `
        <table class="fc-table">
          <thead>
            <tr>
              <th>Đại lượng</th>
              <th>2-PAM</th>
              <th>m-PAM ($m = 2^k$)</th>
              <th>m-ASK (thông dải)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><b>Số chiều không gian</b></td><td>$d = 1$</td><td>$d = 1$</td><td>$d = 1$</td></tr>
            <tr><td><b>Băng thông lý tưởng $B_{\\mathrm{id}}$</b></td><td>$R_b / 2$</td><td>$R_b / (2k)$</td><td>$R_b / k$</td></tr>
            <tr><td><b>Băng thông RRC($\\alpha$)</b></td><td>$\\frac{R_b}{2}(1+\\alpha)$</td><td>$\\frac{R_b}{2k}(1+\\alpha)$</td><td>$\\frac{R_b}{k}(1+\\alpha)$</td></tr>
            <tr><td><b>Hiệu suất phổ $\\eta$ (RRC)</b></td><td>$\\frac{2}{1+\\alpha}$ bps/Hz</td><td>$\\frac{2k}{1+\\alpha}$ bps/Hz</td><td>$\\frac{k}{1+\\alpha}$ bps/Hz</td></tr>
            <tr><td><b>Năng lượng ký hiệu $E_s$</b></td><td>$A^2$ (chuẩn hóa)</td><td>$\\frac{m^2 - 1}{3}A^2$</td><td>— (tùy đơn/lưỡng cực)</td></tr>
            <tr><td><b>SER chính xác</b></td><td>$\\frac{1}{2}\\mathrm{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$</td><td>$\\frac{m-1}{m}\\mathrm{erfc}\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)$</td><td>Như m-PAM (nếu đối cực)</td></tr>
            <tr><td><b>BER mã Gray</b></td><td>$\\frac{1}{2}\\mathrm{erfc}\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$</td><td>$\\approx \\frac{m-1}{mk}\\mathrm{erfc}\\left(\\sqrt{\\frac{3k}{m^2-1}\\frac{E_b}{N_0}}\\right)$</td><td>Như m-PAM (nếu đối cực)</td></tr>
          </tbody>
        </table>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Nhầm băng thông m-PAM (băng gốc: B = R/2·(1+α), η = 2k/(1+α)) với m-ASK/m-PSK (thông dải: B = R·(1+α), η = k/(1+α)) — mất hoặc thừa đúng hệ số 2!",
    "Quên hai điểm biên ±(m−1)A chỉ có 1 lân cận khi dẫn xuất SER m-PAM, dẫn đến viết sai hệ số thành erfc(...) thay vì ((m−1)/m)·erfc(...).",
    "Nhầm E_s với E_b khi tính đối số hàm erfc: công thức chuẩn dùng E_s = k·E_b, nên đối số là sqrt((3/(m²−1))·E_s/N_0) = sqrt((3k/(m²−1))·E_b/N_0).",
    "Đánh đồng độ suy giảm công suất khi tăng bậc PAM theo E_s thay vì E_b: 4-PAM thua 2-PAM khoảng 10·log10(5/2) ≈ 4 dB (tính theo E_b/N_0), KHÔNG phải 10·log10(5) ≈ 7 dB.",
    "Quên thành phần xung Dirac tại DC (f = 0) của mã Unipolar NRZ và Unipolar RZ (hoặc quên các vạch bội lẻ 1/T của Unipolar RZ); riêng Bipolar NRZ, Bipolar RZ, Manchester và AMI cân bằng đều không có thành phần DC.",
    "Nhầm quy ước cực tính hoặc quên độ rộng băng thông null-to-null: Bipolar NRZ / Unipolar NRZ / AMI là 1/T, còn RZ / Manchester là 2/T (gấp đôi băng thông).",
    "Trong biểu đồ mắt, nhầm độ mở ngang với SNR: mở DỌC đại diện biên độ dự phòng chống nhiễu (SNR), còn mở NGANG đại diện khả năng chịu sai số định thời (jitter)."
  ]
});
