window.IT4593 = window.IT4593 || {};

window.IT4593.THEORY_NOTES = [
  {
    chapter: 1,
    title: "Giới thiệu kỹ thuật truyền thông",
    slide: "Lec01",
    summary: "Tổng quan mô hình hệ thống truyền thông (từ bản tin gốc đến đích), quá trình số hóa tín hiệu tương tự (ADC), băng thông & dung lượng kênh Shannon, cùng các thế hệ mạng di động 1G–5G và truyền thông vệ tinh.",
    sections: [
      {
        heading: "1. Mô hình hệ thống truyền thông & các khối chức năng",
        bodyHtml: `<p>Hệ thống truyền thông hoàn chỉnh gồm 5 khối lớn: <b>Bộ chuyển đổi đầu vào → Bộ phát → Kênh truyền → Bộ thu → Bộ chuyển đổi đầu ra</b> (trong hệ thống số chi tiết thêm các khối mã hóa/giải mã).</p>
          <ul>
            <li><b>Nguồn tin &amp; Bộ chuyển đổi đầu vào (Transducer):</b> biến đổi tín hiệu vật lý (âm thanh, hình ảnh) thành tín hiệu điện băng gốc.</li>
            <li><b>Mã hóa nguồn (Source Coding):</b> loại bỏ phần dư thừa (nén dữ liệu) để giảm số bit truyền (VD: MP3, JPEG, Huffman).</li>
            <li><b>Mã hóa kênh (Channel Coding):</b> thêm bit dư thừa có cấu trúc để phát hiện và sửa lỗi do nhiễu kênh (VD: Hamming (7,4), CRC, LDPC).</li>
            <li><b>Điều chế (Modulation):</b> ghép chuỗi bit vào dạng sóng vật lý phù hợp với băng tần kênh truyền (cáp đồng, cáp quang, vô tuyến).</li>
            <li><b>Kênh truyền:</b> chịu tác động của suy hao, méo dạng, tạp âm (AWGN) và can nhiễu. Hệ thống số nằm chủ yếu ở <b>Tầng Vật lý</b> của mô hình TCP/IP.</li>
          </ul>`
      },
      {
        heading: "2. Bản tin số, Số hóa (ADC) & Định lý lấy mẫu",
        bodyHtml: `<p><b>Bản tin tương tự</b> thay đổi liên tục theo biên độ (nhiệt độ, âm thanh gốc), còn <b>bản tin số</b> tạo từ tập hữu hạn ký hiệu (mã Morse, file nhạc số, LED 7 thanh).</p>
          <p>Quá trình <b>số hóa (Digitization / ADC)</b> gồm đúng <b>3 bước</b>: <b>Lấy mẫu</b> (rời rạc thời gian) → <b>Lượng tử hóa</b> (rời rạc biên độ, gây mất mát) → <b>Mã hóa</b> (gán chuỗi bit nhị phân).</p>
          <p>Sai số lượng tử hóa đều với $n$ bit trên dải $B = x_{\\max} - x_{\\min}$: $$\\Delta = \\frac{B}{2^n}, \\qquad e_{\\max} = \\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}$$</p>
          <p><b>Ưu điểm truyền thông số:</b> kháng tạp âm tốt (tái tạo tín hiệu tại bộ lặp), dễ xử lý số (DSP), nén &amp; bảo mật. <b>Nhược điểm:</b> thường cần băng thông rộng hơn và độ phức tạp đồng bộ cao hơn.</p>`
      },
      {
        heading: "3. Băng thông, SNR & Dung lượng kênh Shannon",
        bodyHtml: `<p><b>Băng thông tín hiệu</b> $B$ [Hz] là vùng tần số tập trung phần lớn năng lượng của tín hiệu. <b>SNR</b> (Signal-to-Noise Ratio) là tỷ số công suất tín hiệu trên công suất nhiễu: $\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(\\mathrm{SNR})$.</p>
          <p><b>Định lý Shannon:</b> tốc độ truyền tin không lỗi cực đại trên kênh AWGN bị giới hạn băng $B$ là: $$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$$</p>
          <p>Từ đó suy ra băng thông tối thiểu: $B_{\\min} = \\dfrac{R}{\\log_2(1 + \\mathrm{SNR})}$. Khi $B \\to \\infty$, dung lượng bị chặn trên bởi $C_{\\infty} = \\dfrac{P}{N_0}\\log_2 e \\approx 1.44\\dfrac{P}{N_0}$.</p>`
      },
      {
        heading: "4. Các thế hệ mạng di động & Truyền thông vệ tinh",
        bodyHtml: `<table class="fc-table">
          <tr><th>Thế hệ / Quỹ đạo</th><th>Đặc trưng cốt lõi (theo Lecture Notes Ch.1)</th></tr>
          <tr><td><b>1G → 2G</b></td><td>1G analog (FDMA) → <b>2G (GSM)</b> lần đầu chuyển sang số hóa, hỗ trợ SMS.</td></tr>
          <tr><td><b>3G → 4G → 5G</b></td><td>3G (CDMA, dữ liệu) → 4G (LTE/OFDMA, toàn IP) → <b>5G</b> (~10 Gbps, trễ ~1 ms).</td></tr>
          <tr><td><b>Bluetooth</b></td><td>Băng 2.4 GHz, dùng kỹ thuật trải phổ nhảy tần <b>FHSS</b> (79 kênh × 1 MHz).</td></tr>
          <tr><td><b>GEO / MEO / LEO</b></td><td>GEO: 35,786 km (trễ cao ~250 ms) · MEO: 2,000–20,000 km (GPS) · <b>LEO</b>: 200–2,000 km (trễ &lt;50 ms).</td></tr>
        </table>
        <p style="margin-top:10px"><b>4 thông số quan trọng của ADC (Lec01):</b> Độ phân giải (resolution), Thời gian chuyển đổi (conversion time), Tần số lấy mẫu (sampling frequency), Sai số lượng tử hóa (quantization error).</p>
        <table class="fc-table" style="margin-top:8px">
          <tr><th>Loại sóng vô tuyến</th><th>Bước sóng</th><th>Đặc điểm truyền lan (LN Câu 1.8)</th></tr>
          <tr><td><b>Sóng dài</b></td><td>$\\ge 1000\\,\\text{m}$</td><td>Bị đất hấp thụ mạnh, nước hấp thụ ít</td></tr>
          <tr><td><b>Sóng trung</b></td><td>$100\\text{–}1000\\,\\text{m}$</td><td>Ngày bị tầng điện li hấp thụ, đêm phản xạ</td></tr>
          <tr><td><b>Sóng ngắn</b></td><td>$10\\text{–}100\\,\\text{m}$</td><td>Phản xạ nhiều lần giữa tầng điện li và mặt đất</td></tr>
          <tr><td><b>Sóng cực ngắn</b></td><td>$1\\text{–}10\\,\\text{m}$</td><td>Xuyên qua tầng điện li vào vũ trụ (dùng cho vệ tinh)</td></tr>
        </table>`
      }
    ],
    examTraps: [
      "Khi tính dung lượng Shannon từ $P, N_0, B$: nhớ nhân $B$ [Hz] với $N_0$ ở mẫu số ($N = N_0 B$), và đổi $P$ [mW] → [W], $B$ [MHz] → [Hz].",
      "Luôn đổi $\\mathrm{SNR}$ từ dB sang tuyến tính bằng $10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$ trước khi đưa vào $\\log_2(1 + \\mathrm{SNR})$.",
      "Nhớ phân biệt: Mã hóa nguồn = nén (loại bỏ dư thừa); Mã hóa kênh = chống lỗi (thêm bit dư thừa)."
    ]
  },
  {
    chapter: 2,
    title: "Tín hiệu",
    slide: "Lec02",
    summary: "Định nghĩa tín hiệu, 5 cặp phân loại tín hiệu cơ bản, năng lượng vs công suất, tín hiệu tất định vs ngẫu nhiên, định lý lấy mẫu Nyquist–Shannon và 3 phép biến đổi thời gian.",
    sections: [
      {
        heading: "1. 5 cặp phân loại tín hiệu cơ bản",
        bodyHtml: `<ol>
          <li><b>Liên tục (CT) vs Rời rạc (DT):</b> xét theo <b>trục thời gian</b> $t$ (liên tục: mọi $t\\in\\mathbb{R}$; rời rạc: chỉ tại $nT_s$).</li>
          <li><b>Tương tự (Analog) vs Số (Digital):</b> xét theo <b>trục biên độ</b> (tương tự: dải liên tục; số: tập hữu hạn giá trị).</li>
          <li><b>Tuần hoàn vs Không tuần hoàn:</b> $g(t) = g(t + T_0)$ với mọi $t$ ($T_0 > 0$). Chú ý: tín hiệu rời rạc $\\cos(\\omega_0 n)$ chỉ tuần hoàn khi $\\omega_0 / (2\\pi) \\in \\mathbb{Q}$!</li>
          <li><b>Năng lượng vs Công suất:</b> hai tập hoàn toàn <b>rời nhau</b> (không tín hiệu nào vừa là năng lượng vừa là công suất).</li>
          <li><b>Tất định (Deterministic) vs Ngẫu nhiên (Random):</b> tất định mô tả chính xác bằng công thức; ngẫu nhiên mô tả qua xác suất (kỳ vọng, phương sai, tự tương quan).</li>
        </ol>`
      },
      {
        heading: "2. Năng lượng & Công suất tín hiệu",
        bodyHtml: `<p><b>Tín hiệu năng lượng</b> ($0 < E_g < \\infty \\implies P_g = 0$): thường là xung hữu hạn hoặc hàm tắt dần về $0$ khi $|t| \\to \\infty$. $$E_g = \\int_{-\\infty}^{\\infty}|g(t)|^2\\,dt$$</p>
          <p><b>Tín hiệu công suất</b> ($0 < P_g < \\infty \\implies E_g = \\infty$): thường là tín hiệu tuần hoàn khác $0$, hằng số khác $0$, hoặc nhiễu dừng. $$P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2}|g(t)|^2\\,dt$$</p>
          <p><b>Kết quả nhanh hay thi:</b> $Ae^{-at}u(t) \\Rightarrow E = \\dfrac{A^2}{2a}$; &nbsp; $A\\cos(2\\pi f_0 t + \\phi) \\Rightarrow P = \\dfrac{A^2}{2}$; &nbsp; $Ae^{j(2\\pi f_0 t + \\Theta)} \\Rightarrow P = A^2$.</p>`
      },
      {
        heading: "3. Các phép biến đổi thời gian tín hiệu",
        bodyHtml: `<p>Xét biến đổi tổng quát $y(t) = x(at + b)$. Để tìm khoảng tồn tại mới của $y(t)$, giải trực tiếp bất phương trình $t_{\\min} \\le at + b \\le t_{\\max}$.</p>
          <ul>
            <li><b>Dịch thời gian:</b> $x(t - T)$ dịch sang phải $T$ (trễ); $x(t + T)$ dịch sang trái $T$ (sớm).</li>
            <li><b>Co/giãn thời gian:</b> $|a| > 1$ là <b>nén</b>; $0 < |a| < 1$ là <b>giãn</b>.</li>
            <li><b>Đảo ngược thời gian:</b> $a = -1$ lật đồ thị qua trục tung.</li>
            <li><b>Ảnh hưởng tới năng lượng:</b> $E_{x(at+b)} = \\dfrac{E_x}{|a|}$ (dịch thời gian không đổi $E$).</li>
          </ul>`,
        svg: {
          kind: "transform",
          title: "x(t) & y(t)",
          xMin: -2, xMax: 3.5, yMin: -0.3, yMax: 1.4,
          series: [
            { label: "x(t)", color: "primary", points: [[-1.5, 0], [0, 0], [0, 1], [3, 0], [3.5, 0]] },
            { label: "x(-2t+1)", color: "bad", dashed: true, points: [[-1.5, 0], [-1, 0], [0.5, 1], [0.5, 0], [3.5, 0]] }
          ],
          caption: "Minh họa biến đổi lật + nén + dịch: x(t) (xanh) → x(-2t + 1) (đỏ nét đứt)"
        }
      },
      {
        heading: "4. Định lý lấy mẫu Nyquist & Biến đổi Fourier",
        bodyHtml: `<p><b>Định lý Nyquist–Shannon:</b> tín hiệu có tần số cao nhất $f_{\\max}$ khôi phục được hoàn toàn từ các mẫu khi lấy mẫu với $f_s \\ge 2f_{\\max}$. Nếu $f_s < 2f_{\\max}$ sẽ xảy ra <b>chồng phổ (aliasing)</b>.</p>
          <p><b>Tính chất Fourier cơ bản:</b> tích chập trong miền thời gian $\\iff$ phép nhân trong miền tần số ($x*h \\leftrightarrow X(f)H(f)$). Phổ của xung chữ nhật $\\mathrm{rect}(t/T)$ là $T\\,\\mathrm{sinc}(fT)$.</p>`
      }
    ],
    examTraps: [
      "Hạ bậc trước khi tìm $f_{\\max}$! Ví dụ $\\cos^2(8\\pi t) = \\frac{1}{2} + \\frac{1}{2}\\cos(16\\pi t)$ có tần số $8\\,\\text{Hz}$ (chứ không phải $4\\,\\text{Hz}$).",
      "Phổ BIÊN ĐỘ $|X(f)|$ luôn có dấu giá trị tuyệt đối: $|\\mathrm{sinc}(f)| = \\left|\\frac{\\sin(\\pi f)}{\\pi f}\\right|$."
    ]
  },
  {
    chapter: 3,
    title: "Các hệ thống truyền thông kỹ thuật số",
    slide: "Lec03",
    summary: "5 chỉ tiêu chính của hệ thống số, chuỗi bit ngẫu nhiên lý tưởng, chùm tín hiệu M, không gian Hamming, gán nhãn nhị phân/Gray và cách tạo dạng sóng truyền thực tế.",
    sections: [
      {
        heading: "1. 5 đại lượng đặc trưng hệ thống truyền thông số",
        bodyHtml: `<ul>
          <li><b>Tốc độ bit ($R_b$, bps):</b> số bit truyền trong 1 giây ($T_b = 1/R_b$).</li>
          <li><b>Băng thông ($B$, Hz):</b> khoảng tần số chứa phần năng lượng chính của mật độ phổ công suất $G_s(f)$.</li>
          <li><b>Công suất / SNR:</b> quyết định khả năng chống nhiễu tại bộ thu.</li>
          <li><b>Xác suất lỗi (BER / SER):</b> thước đo độ tin cậy; với $m=2$ thì $\\mathrm{BER} = \\mathrm{SER}$.</li>
          <li><b>Độ phức tạp (Complexity) &amp; Độ trễ ($D$):</b> chi phí phần cứng/thuật toán và thời gian truyền từ TX tới RX.</li>
        </ul>`
      },
      {
        heading: "2. Chuỗi bit lý tưởng, Chùm tín hiệu & Không gian Hamming",
        bodyHtml: `<p><b>Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng</b> $\\mathbf{u}_T = (u_T[i]) \\in \\mathbb{Z}_2$: các bit <b>độc lập thống kê</b> và <b>đồng xác suất</b> $P(0)=P(1)=0.5$ (nên $E\\{u\\} = E\\{u^2\\} = 0.5$, $\\mathrm{Var}(u) = 0.25$).</p>
          <p><b>Chùm tín hiệu $\\mathcal{M}$:</b> gồm $m = 2^k$ dạng sóng $s_i(t)$ tồn tại trên $[0, T)$ với $T = kT_b$, tốc độ ký hiệu $R_s = R_b / k$ [Baud].</p>
          <p><b>Không gian Hamming $\\mathbb{H}_k$:</b> tập gồm $2^k$ vector nhị phân độ dài $k$. Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ là số vị trí bit khác nhau (là một metric chuẩn). Số cặp không phân biệt thứ tự cách nhau $d_H = 1$ trong $\\mathbb{H}_k$ là $k\\cdot 2^{k-1}$.</p>`
      },
      {
        heading: "3. Gán nhãn nhị phân & 4 họ điều chế nền tảng",
        bodyHtml: `<p><b>Gán nhãn nhị phân</b> là song ánh $e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$. Để tạo dạng sóng truyền liên tiếp $s(t)$, ta dóng hàng dịch theo chu kỳ ký hiệu: $s[n](t) = e(\\mathbf{v}_T[n])$ dịch tới $t - nT$.</p>
          <table class="fc-table">
            <tr><th>Sơ đồ</th><th>Miền tần số</th><th>Đại lượng mã hóa dữ liệu</th></tr>
            <tr><td><b>$m$-PAM</b></td><td>Băng gốc ($f_0=0$)</td><td>Biên độ xung cơ sở</td></tr>
            <tr><td><b>$m$-ASK</b></td><td>Thông dải ($\\pm f_0$)</td><td>Biên độ sóng mang $\\cos(2\\pi f_0 t)$</td></tr>
            <tr><td><b>$m$-PSK</b></td><td>Thông dải ($\\pm f_0$)</td><td>Góc pha sóng mang</td></tr>
            <tr><td><b>$m$-FSK</b></td><td>Thông dải</td><td>Tần số sóng mang ($f_1, f_2, \\dots$)</td></tr>
          </table>`
      }
    ],
    examTraps: [
      "Mỗi bit $u[i] \\in \\{0, 1\\}$ thỏa $u[i]^2 = u[i]$, nên $E\\{u[i]^2\\} = 1/2$ chứ KHÔNG phải $1/4$ (chỉ $\\mathrm{Var}(u[i]) = 1/4$).",
      "Chú ý phân biệt $m$-PAM (băng gốc, không có $\\cos(2\\pi f_0 t)$) với $m$-ASK (thông dải, có sóng mang $\\cos(2\\pi f_0 t)$)."
    ]
  },
  {
    chapter: 4,
    title: "Không gian tín hiệu",
    slide: "Lec04.1",
    summary: "Mô hình kênh AWGN, khái niệm tiến trình ergodic, xây dựng cơ sở trực chuẩn bằng thuật toán Gram–Schmidt, biểu diễn đẳng cấu sang không gian Euclid, năng lượng Es và Eb.",
    sections: [
      {
        heading: "1. Mô hình kênh AWGN & tính chất Ergodic",
        bodyHtml: `<p>Kênh <b>AWGN</b> (Additive White Gaussian Noise) có đáp ứng tần số lý tưởng $H(f) = 1$, cộng thêm tạp âm $n(t)$: $r(t) = s(t) + n(t)$.</p>
          <ul>
            <li><b>Trắng (White):</b> mật độ phổ công suất là hằng số $G_n(f) = N_0/2$ trên mọi tần số; hàm tự tương quan $R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$.</li>
            <li><b>Gaussian:</b> do tổng hợp từ nhiều nguồn nhiễu độc lập (định lý giới hạn trung tâm).</li>
            <li><b>Ergodic:</b> các đặc trưng thống kê (trung bình tập hợp) suy ra được từ trung bình thời gian của một mẫu thực hiện đủ dài.</li>
          </ul>`
      },
      {
        heading: "2. Cơ sở trực chuẩn & Thuật toán Gram–Schmidt",
        bodyHtml: `<p>Tập $\\mathcal{B} = \\{b_1(t), \\dots, b_d(t)\\}$ là <b>cơ sở trực chuẩn</b> của chùm $\\mathcal{M}$ ($|\\mathcal{M}| = m$) khi thỏa 3 điều kiện:</p>
          <ol>
            <li>Đôi một trực giao: $\\int_0^T b_i(t)b_j(t)\\,dt = 0$ với $i \\ne j$.</li>
            <li>Năng lượng đơn vị: $\\int_0^T b_j^2(t)\\,dt = 1$.</li>
            <li>Số phần tử $d$ nhỏ nhất đủ để biểu diễn mọi $s_i(t) \\in \\mathcal{M}$ (luôn có $d \\le m$).</li>
          </ol>
          <p><b>Thuật toán Gram–Schmidt:</b> chiếu $s_i(t)$ lên các cơ sở trước đó $s_{ij} = \\int_0^T s_i(t)b_j(t)\\,dt$, trừ phần chiếu $\\tilde{b}_i(t) = s_i(t) - \\sum s_{ij}b_j(t)$, rồi chuẩn hóa $b_i(t) = \\tilde{b}_i(t)/\\sqrt{E(\\tilde{b}_i)}$ (bỏ qua nếu $\\tilde{b}_i = 0$). Cơ sở thu được <b>không duy nhất</b>.</p>`
      },
      {
        heading: "3. Đẳng cấu Euclid, Đẳng thức Parseval & Năng lượng Es, Eb",
        bodyHtml: `<p>Mỗi tín hiệu $s_i(t) \\in \\mathcal{S}$ tương ứng 1–1 với vector tọa độ $\\mathbf{s}_i = (s_{i1}, \\dots, s_{id}) \\in \\mathbb{R}^d$, bảo toàn tích vô hướng, năng lượng và khoảng cách Euclid:</p>
          <p>$$E_{s_i} = \\int_0^T s_i^2(t)\\,dt = \\sum_{j=1}^d s_{ij}^2, \\qquad E_s = \\frac{1}{m}\\sum_{i=1}^m E_{s_i}, \\qquad E_b = \\frac{E_s}{\\log_2 m}$$</p>`,
        svg: {
          kind: "constellation", dim: 2, xRange: [-4, 4], yRange: [-2.5, 2.5],
          points: [
            { x: -3, y: 1, label: "" }, { x: -1, y: 1, label: "" }, { x: 1, y: 1, label: "" }, { x: 3, y: 1, label: "" },
            { x: -3, y: -1, label: "" }, { x: -1, y: -1, label: "" }, { x: 1, y: -1, label: "" }, { x: 3, y: -1, label: "" }
          ],
          caption: "Biểu diễn vector 2D của chùm 8 điểm {(±1, ±1), (±3, ±1)} trong không gian Euclid"
        }
      }
    ],
    examTraps: [
      "Khi kiểm tra một hệ có phải cơ sở trực chuẩn hay không, phải kiểm tra ĐỦ CẢ HAI: trực giao ($\\langle b_i, b_j\\rangle = 0$) VÀ năng lượng đơn vị ($\\|b_j\\|^2 = 1$).",
      "Sóng mang $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ trên $[0, T]$ có năng lượng $T/2$, nên hệ số chuẩn hóa phải là $\\sqrt{2/T}$."
    ]
  },
  {
    chapter: 5,
    title: "Lý thuyết ra quyết định (MAP, ML, Voronoi)",
    slide: "Lec04.2",
    summary: "Tính chất thống kê đầy đủ của hình chiếu trong kênh AWGN, tiêu chuẩn cực đại hậu nghiệm MAP, cực đại hợp lý ML (tương đương khoảng cách Euclid ngắn nhất) và vùng quyết định Voronoi.",
    sections: [
      {
        heading: "1. Chiếu tín hiệu & Đại lượng thống kê đầy đủ",
        bodyHtml: `<p>Tín hiệu nhận $r(t) = s(t) + n(t)$ nói chung không nằm trọn trong không gian tín hiệu $\\mathcal{S}$ do $n(t) \\notin \\mathcal{S}$. Khi chiếu $r(t)$ lên cơ sở trực chuẩn $\\mathcal{B}$:</p>
          <ul>
            <li>Thành phần nhiễu ngoài không gian $e(t) \\perp \\mathcal{S}$ <b>độc lập thống kê</b> với nhiễu trong $\\mathcal{S}$ và không chứa thông tin về $s(t)$.</li>
            <li>Vector nhận $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$ là <b>đại lượng thống kê đầy đủ</b> (sufficient statistic).</li>
            <li>Các thành phần $n_j$ độc lập nhau và tuân theo phân phối chuẩn $\\mathcal{N}(0, N_0/2)$.</li>
          </ul>`
      },
      {
        heading: "2. So sánh tiêu chuẩn MAP vs ML",
        bodyHtml: `<table class="fc-table">
          <tr><th>Tiêu chí</th><th>MAP (Maximum A Posteriori)</th><th>ML (Maximum Likelihood)</th></tr>
          <tr><td>Công thức</td><td>$\\arg\\max_i P(s_i)\\,f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i)$</td><td>$\\arg\\max_i f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i)$</td></tr>
          <tr><td>Tiên nghiệm $P(s_i)$</td><td><b>Có sử dụng</b></td><td>Không sử dụng (giả định bằng nhau)</td></tr>
          <tr><td>Tính tối ưu</td><td>Cực tiểu hóa xác suất lỗi $P_e$</td><td>Trùng MAP khi $P(s_i) = 1/m$</td></tr>
          <tr><td>Kênh AWGN</td><td>Dịch ngưỡng về phía ký hiệu ít xuất hiện hơn</td><td>$\\arg\\min_i d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$</td></tr>
        </table>
        <p>Ngưỡng MAP 1D giữa $s_1 < s_2$: $\\gamma_{\\mathrm{MAP}} = \\dfrac{s_1 + s_2}{2} + \\dfrac{N_0}{2(s_2 - s_1)}\\ln\\dfrac{P(s_1)}{P(s_2)}$.</p>`
      },
      {
        heading: "3. Vùng quyết định Voronoi",
        bodyHtml: `<p>Với tiêu chuẩn ML trong AWGN, vùng Voronoi $\\mathcal{V}(s_i)$ là tập hợp tất cả vector nhận $\\boldsymbol{\\rho}$ gần $\\mathbf{s}_i$ hơn mọi điểm $\\mathbf{s}_j$ khác:</p>
          <p>$$\\mathcal{V}(s_i) = \\{\\boldsymbol{\\rho}\\in\\mathbb{R}^d \\mid d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i) \\le d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_j),\\; \\forall j\\ne i\\}$$</p>
          <p>Đường biên Voronoi chỉ phụ thuộc <b>vị trí hình học</b> các điểm chòm sao (cố định khi mức nhiễu thay đổi). Khi nhiễu $N_0$ tăng, xác suất $\\boldsymbol{\\rho}$ vượt biên tăng.</p>`,
        svg: {
          kind: "constellation", dim: 2, xRange: [-2, 2], yRange: [-2, 2],
          points: [
            { x: 1, y: 1, label: "s0" }, { x: -1, y: 1, label: "s1" },
            { x: -1, y: -1, label: "s2" }, { x: 1, y: -1, label: "s3" }
          ],
          rx: { x: -0.6, y: 0.8, label: "ρ" },
          voronoi: "quadrants",
          caption: "Phân vùng Voronoi 4 góc phần tư cho 4-PSK và điểm thu ρ nằm trong V(s1)"
        }
      }
    ],
    examTraps: [
      "Hàm mật độ đồng thời $f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i) \\propto e^{-d_E^2/N_0}$ giảm theo hàm mũ khi khoảng cách tăng (không tỷ lệ thuận!).",
      "Trong kênh Rayleigh fading $r(t) = h\\cdot s(t) + n(t)$, quy tắc ML phải so sánh khoảng cách tới $h\\mathbf{s}_i$ thay vì $\\mathbf{s}_i$."
    ]
  },
  {
    chapter: 6,
    title: "Kiến trúc bộ thu (Tích phân, Lọc phối hợp, Tương quan)",
    slide: "Lec04.3",
    summary: "Chuyển từ mô hình toán học không gian tín hiệu sang kiến trúc bộ thu thực tế: bộ thu dùng bộ tích phân, bộ lọc phối hợp (Matched Filter) và bộ thu tương quan (Correlator).",
    sections: [
      {
        heading: "1. Quy trình 3 bước của bộ thu không gian tín hiệu",
        bodyHtml: `<ol>
          <li><b>Tính hình chiếu (Discretization):</b> chiếu $r(t)$ lên $d$ hàm cơ sở trực chuẩn $b_j(t)$ để thu vector $\\mathbf{r} = (r_1, \\dots, r_d)$.</li>
          <li><b>Ra quyết định (Decision):</b> tìm ký hiệu $s_R \\in \\mathcal{M}$ gần $\\mathbf{r}$ nhất theo khoảng cách Euclid (ML trong AWGN).</li>
          <li><b>Ánh xạ ngược (Demapping):</b> dùng song ánh ngược $e^{-1}$ để khôi phục chuỗi bit $\\hat{\\mathbf{u}}$.</li>
        </ol>`
      },
      {
        heading: "2. Bộ lọc phối hợp (Matched Filter — MF)",
        bodyHtml: `<p>Bộ lọc phối hợp là hệ LTI có đáp ứng xung là dạng đảo thời gian, liên hợp phức và dịch $T$ của xung cơ sở: $$h_j(t) = b_j^*(T - t)$$</p>
          <ul>
            <li><b>Tại đúng cuối chu kỳ $t = T$:</b> đầu ra tích chập $(r*h_j)(T) = \\int_0^T r(\\tau)b_j(\\tau)\\,d\\tau$ chính là phép chiếu trực giao và đạt <b>SNR cực đại</b>.</li>
            <li><b>Giá trị SNR cực đại:</b> $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ — <b>độc lập với hình dạng xung</b> $s(t)$, chỉ phụ thuộc năng lượng $E_s$.</li>
            <li><b>Hạn chế:</b> phải biết trước dạng sóng, pha và thời điểm lấy mẫu; kém hiệu quả trong nhiễu màu hoặc fading.</li>
          </ul>`,
        svg: {
          kind: "transform", title: "s(t) & h(t)",
          xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.3,
          series: [
            { label: "s(t) dốc lên", color: "primary", points: [[-0.2, 0], [0, 0], [1, 1], [1, 0], [1.3, 0]] },
            { label: "h(t) = s(T-t)", color: "bad", dashed: true, points: [[-0.2, 0], [0, 0], [0, 1], [1, 0], [1.3, 0]] }
          ],
          caption: "Đáp ứng xung MF h(t) = s(T-t) là bản lật ngược và dịch phải T của xung phát s(t)"
        }
      },
      {
        heading: "3. Bộ thu tương quan (Correlator) & So sánh",
        bodyHtml: `<p>Bộ thu tương quan nhân trực tiếp tín hiệu thu với từng tín hiệu mẫu $s_i(t)$ rồi tích phân trên $[0, T]$:</p>
          <p>$$s_R = \\arg\\max_{s_i \\in \\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$$</p>
          <table class="fc-table">
            <tr><th>Tiêu chí</th><th>MF (không gian tín hiệu)</th><th>Correlator trực tiếp</th></tr>
            <tr><td>Số nhánh xử lý</td><td>$d$ nhánh (số chiều)</td><td>$m$ nhánh ($m \\ge d$)</td></tr>
            <tr><td>Tương đương</td><td colspan="2" style="text-align:center">Tương đương hoàn toàn tại <b>$t = T$</b> (cùng tối ưu ML trong AWGN)</td></tr>
          </table>`
      }
    ],
    examTraps: [
      "Khi tín hiệu các ký hiệu có năng lượng $E_{s_i}$ KHÁC nhau, trong bộ thu tương quan bắt buộc phải TRỪ đi $\\frac{1}{2}E_{s_i}$ (dấu trừ, không phải dấu cộng!).",
      "Xung chữ nhật rộng $T$ qua MF cho ra xung tam giác đạt đỉnh tại $t = T$, không phải xung chữ nhật."
    ]
  },
  {
    chapter: 7,
    title: "Hiệu năng bộ thu (SER, BER, erfc, Eb/N0)",
    slide: "Lec05",
    summary: "Đánh giá chất lượng hệ thống bằng SER/BER và hiệu suất phổ, tính toán xác suất lỗi Gaussian bằng hàm erfc(x)/Q(x), so sánh tín hiệu nhị phân đối cực và trực giao.",
    sections: [
      {
        heading: "1. SER, BER & Hiệu suất phổ",
        bodyHtml: `<ul>
          <li><b>SER ($P_e$):</b> xác suất khôi phục sai một ký hiệu. <b>BER ($P_b$):</b> xác suất sai một bit.</li>
          <li>Với điều chế nhị phân ($m = 2$, $k = 1$): <b>$R_s = R_b$ và $\\mathrm{BER} = \\mathrm{SER}$</b>. Với $m > 2$: $P_b \\le P_e$ (mã Gray ở SNR cao: $P_b \\approx P_e / \\log_2 m$).</li>
          <li><b>Hiệu suất sử dụng phổ:</b> $\\eta = \\dfrac{R_b}{B}$ [bps/Hz].</li>
        </ul>`
      },
      {
        heading: "2. Hàm erfc(x), Q(x) & Xác suất lỗi cặp",
        bodyHtml: `<p>$$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-u^2}\\,du, \\qquad Q(x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right)$$</p>
          <ul>
            <li>Tính chất: $\\operatorname{erfc}(0) = 1$, $\\operatorname{erfc}(+\\infty) = 0$, hàm <b>giảm đơn điệu</b>. Trong AWGN đối số luôn $\\ge 0$.</li>
            <li>Đuôi Gaussian ($n \\sim \\mathcal{N}(0, N_0/2)$): $\\Pr(n > a) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{a}{\\sqrt{N_0}}\\right)$.</li>
            <li>Xác suất lỗi cặp cách nhau $d$: $P(s_i \\to s_j) = \\dfrac{1}{2}\\operatorname{erfc}\\!\\left(\\dfrac{d}{2\\sqrt{N_0}}\\right) = Q\\!\\left(\\dfrac{d}{\\sqrt{2N_0}}\\right)$.</li>
          </ul>`
      },
      {
        heading: "3. So sánh BER các sơ đồ cơ bản trên kênh AWGN",
        bodyHtml: `<table class="fc-table">
          <tr><th>Sơ đồ</th><th>Khoảng cách $d_{\\min}$</th><th>Công thức lỗi</th></tr>
          <tr><td><b>2-PAM / 2-ASK / 2-PSK</b></td><td>$2\\sqrt{E_b}$</td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$</td></tr>
          <tr><td><b>4-PSK (QPSK, Gray)</b></td><td>$2\\sqrt{E_b}$</td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$ (= BPSK)</td></tr>
          <tr><td><b>2-FSK trực giao</b></td><td>$\\sqrt{2E_b}$</td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/(2N_0)})$ (kém <b>3.01 dB</b>)</td></tr>
          <tr><td><b>4-PAM (Gray)</b></td><td>$2A = \\sqrt{1.6E_b}$</td><td>$P_e = \\frac{3}{4}\\operatorname{erfc}(\\sqrt{0.4E_b/N_0})$</td></tr>
        </table>`
      }
    ],
    examTraps: [
      "Mốc quan trọng của BPSK: BER $= 10^{-3}$ tại $E_b/N_0 \\approx 6.79\\,\\text{dB}$, BER $= 10^{-5}$ tại $\\approx 9.59\\,\\text{dB}$.",
      "Nhớ kiểm tra đơn vị của $E_b/N_0$: nếu đề cho dB phải đổi sang tuyến tính trước khi lấy căn bậc hai!"
    ]
  },
  {
    chapter: 8,
    title: "Mật độ phổ công suất (PSD, Gray, tiệm cận, LTI)",
    slide: "Lec06",
    summary: "Xấp xỉ BER tiệm cận ở SNR cao (d_min, A_min, w_min), vai trò của gán nhãn Gray, PSD băng gốc & thông dải (điều chế tuyến tính), và biến đổi PSD qua hệ thống LTI.",
    sections: [
      {
        heading: "1. Xấp xỉ lỗi tiệm cận & Gán nhãn Gray",
        bodyHtml: `<p>Ở vùng SNR cao, số hạng ứng với cặp lân cận gần nhất $d_{\\min}$ chiếm ưu thế tuyệt đối trong biên hợp (Union Bound):</p>
          <p>$$P_e \\approx \\frac{A_{\\min}}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad P_b \\approx \\frac{w_{\\min}}{\\log_2 m}P_e$$</p>
          <p><b>Gán nhãn Gray:</b> sắp xếp các chuỗi bit sao cho hai ký hiệu kề nhau trong chòm sao chỉ khác đúng <b>1 bit</b> ($w_{\\min} = 1$). Mã Gray <b>không đổi SER và $d_{\\min}$</b>, chỉ làm giảm tối thiểu BER.</p>`
      },
      {
        heading: "2. Mật độ phổ công suất (PSD) & Định lý Wiener–Khinchin",
        bodyHtml: `<p>Theo định lý <b>Wiener–Khinchin</b>, $G_s(f)$ là biến đổi Fourier của hàm tự tương quan $R_s(\\tau)$. Với tín hiệu điều chế số $s(t) = \\sum a[n]p(t - nT)$:</p>
          <p>$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{m=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{m}{T}\\right)\\right|^2\\delta\\!\\left(f - \\frac{m}{T}\\right)$$</p>
          <ul>
            <li>Khi <b>$\\mu_a = 0$</b> (chuỗi đối cực cân bằng): triệt tiêu hoàn toàn thành phần phổ vạch rời rạc (gồm vạch DC).</li>
            <li>Với xung chữ nhật NRZ: PSD có dạng $\\mathrm{sinc}^2(fT)$, <b>búp chính rộng $2/T$</b> ($[-1/T, 1/T]$), mỗi <b>búp phụ rộng $1/T$</b>.</li>
          </ul>`,
        svg: { kind: "psd", mode: "sinc2", caption: "PSD chuẩn hóa sinc²(fT) của xung chữ nhật NRZ (null đầu tiên tại ±1/T)" }
      },
      {
        heading: "3. Hệ thống LTI & Điều chế tuyến tính thông dải",
        bodyHtml: `<p><b>Qua hệ LTI</b> đáp ứng tần số $H(f)$: $G_r(f) = |H(f)|^2 G_s(f)$. Để không méo phổ trên toàn trục (khi $G_s(f)$ không giới hạn băng), cần $|H(f)| = \\text{const}$.</p>
          <p><b>Điều chế tuyến tính thông dải</b> ($s'(t) = s(t)\\cos(2\\pi f_0 t)$): dịch phổ lên tập trung quanh $+f_0$ và $-f_0$: $$G_{s'}(f) = \\frac{1}{4}\\left[G_s(f - f_0) + G_s(f + f_0)\\right]$$</p>`
      }
    ],
    examTraps: [
      "Hệ số trước $[G_s(f-f_0) + G_s(f+f_0)]$ trong PSD thông dải là $\\mathbf{1/4}$ (bình phương của $1/2$), không phải $1/2$!",
      "Phổ vạch rời rạc (thành phần DC/tần số đồng hồ) biến mất khi kỳ vọng $\\mu_a = 0$, không phải $\\sigma_a^2 = 0$."
    ]
  },
  {
    chapter: 9,
    title: "Nhiễu liên ký hiệu (ISI), Tiêu chuẩn Nyquist, RC & RRC",
    slide: "Lec07 & Lec08",
    summary: "Cơ chế phát sinh ISI do giới hạn băng thông, tiêu chuẩn Nyquist không ISI ở cả hai miền thời gian/tần số, bộ lọc Raised Cosine (RC) và bộ lọc thực tế Root Raised Cosine (RRC).",
    sections: [
      {
        heading: "1. Hiện tượng ISI & Tiêu chuẩn Nyquist",
        bodyHtml: `<p><b>ISI (Inter-Symbol Interference)</b> xảy ra khi kênh/bộ lọc giới hạn băng thông làm xung $x(t) = p(t)*q(t)$ bị kéo dài và chồng lấn lên thời điểm lấy mẫu của các ký hiệu khác.</p>
          <p><b>Miền thời gian:</b> $x(0) = 1$ (hoặc hằng số khác $0$) và $x(iT) = 0$ với mọi $i \\in \\mathbb{Z} \\setminus \\{0\\}$.</p>
          <p><b>Miền tần số:</b> $\\displaystyle\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right) = T$ (hằng số với mọi $f$). Điều kiện cần: tần số cao nhất $f_{\\max} \\ge \\dfrac{1}{2T}$.</p>`
      },
      {
        heading: "2. Bộ lọc thông thấp lý tưởng vs Raised Cosine (RC)",
        bodyHtml: `<p>Bộ lọc thông thấp lý tưởng (xung $\\mathrm{sinc}(t/T)$) đạt băng thông tối thiểu $B_{\\min} = \\frac{1}{2T}$ nhưng không nhân quả và đuôi tắt chậm theo $1/|t|$.</p>
          <p><b>Bộ lọc Raised Cosine (RC)</b> đưa thêm hệ số uốn (roll-off) $0 \\le \\alpha \\le 1$ để làm đuôi xung tắt nhanh (giảm nhạy với sai lệch đồng bộ), đổi lại băng thông tăng thêm phần trăm thừa đúng bằng $\\alpha$:</p>
          <p>$$B_{\\mathrm{base}} = \\frac{1 + \\alpha}{2T} = \\frac{1 + \\alpha}{2}R_s, \\qquad B_{\\mathrm{pass}} = (1 + \\alpha)R_s$$</p>`,
        svg: { kind: "psd", mode: "rc", alphas: [0, 0.5, 1], caption: "Đặc tuyến bộ lọc Raised Cosine (RC) ứng với α = 0 (lý tưởng), α = 0.5 và α = 1" }
      },
      {
        heading: "3. Bộ lọc Root Raised Cosine (RRC)",
        bodyHtml: `<p>Trong thực tế, để vừa thỏa tiêu chuẩn Nyquist không ISI vừa tối ưu hóa SNR (lọc phối hợp), người ta chia đôi đặc tuyến RC cho phía phát và phía thu:</p>
          <p>$$P_{\\mathrm{TX}}(f) = Q_{\\mathrm{RX}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$$</p>
          <p>Lưu ý: bản thân <b>một</b> bộ lọc RRC đứng riêng không triệt tiêu ISI; chỉ khi ghép nối tiếp TX + RX mới cho tổng $X_{\\mathrm{RC}}(f)$ thỏa Nyquist.</p>`
      }
    ],
    examTraps: [
      "Bẫy thường gặp: hệ số roll-off $\\alpha$ luôn bị giới hạn $0 \\le \\alpha \\le 1$. Nếu đề hỏi $\\alpha_{\\max}$ mà bất phương trình ra $> 1$ thì đáp án vẫn là $\\mathbf{1}$.",
      "Xung chữ nhật rộng $T$ qua MF cho tam giác trên $[0, 2T]$: KHÔNG gây ISI. Xung chữ nhật rộng $2T$ qua MF cho tam giác trên $[0, 4T]$: CÓ gây ISI!"
    ]
  },
  {
    chapter: 10,
    title: "Điều chế biên độ xung (2-PAM, m-PAM, mã đường truyền)",
    slide: "Lec09.1 & Lec09.2",
    summary: "Cấu trúc 2-PAM và m-PAM băng gốc, đọc hiểu biểu đồ mắt (Eye Diagram), các mã đường truyền phổ biến (NRZ/RZ/Manchester/AMI), hiệu suất phổ, đánh đổi BER và so sánh với m-ASK.",
    sections: [
      {
        heading: "1. Biểu đồ mắt (Eye Diagram)",
        bodyHtml: `<p>Chồng chập đầu ra bộ lọc phối hợp trên khoảng $2T$ tạo nên <b>biểu đồ mắt</b>:</p>
          <ul>
            <li><b>Thời điểm lấy mẫu tối ưu:</b> nơi mắt mở rộng nhất theo chiều dọc.</li>
            <li><b>Độ mở dọc (noise margin):</b> càng lớn thì chống nhiễu càng tốt, BER càng thấp.</li>
            <li><b>Độ mở ngang:</b> thể hiện khả năng chịu sai lệch đồng bộ thời gian (clock jitter).</li>
          </ul>`,
        svg: { kind: "eye", isi: 0.14, caption: "Biểu đồ mắt chuẩn 2 mức với đường lấy mẫu tối ưu tại t = T" }
      },
      {
        heading: "2. Các mã đường truyền (Line Coding)",
        bodyHtml: `<table class="fc-table">
          <tr><th>Mã</th><th>Thành phần DC</th><th>Tự đồng bộ</th><th>Null đầu tiên</th></tr>
          <tr><td><b>Unipolar NRZ</b></td><td>Khác 0</td><td>Kém</td><td>$1/T_b$</td></tr>
          <tr><td><b>Bipolar NRZ</b></td><td>Bằng 0</td><td>Kém</td><td>$1/T_b$</td></tr>
          <tr><td><b>Bipolar RZ</b></td><td>Bằng 0</td><td>Khá</td><td>$2/T_b$</td></tr>
          <tr><td><b>Manchester</b></td><td>Bằng 0</td><td>Rất tốt (đảo giữa mỗi bit)</td><td>$2/T_b$</td></tr>
          <tr><td><b>AMI</b></td><td>Bằng 0</td><td>Khá (luân phiên dấu bit 1)</td><td>$1/T_b$</td></tr>
        </table>`,
        svg: { kind: "waveform", mode: "manchester", bits: "10110", caption: "Minh họa mã Manchester cho chuỗi bit 10110 (luôn chuyển mức giữa mỗi chu kỳ bit)" }
      },
      {
        heading: "3. Điều chế m-PAM & so sánh với m-ASK",
        bodyHtml: `<p>Chùm $m$-PAM băng gốc 1D gồm các mức $\\{\\pm A, \\pm 3A, \\dots, \\pm(m-1)A\\}$ ($k = \\log_2 m$):</p>
          <p>$$E_s = \\frac{m^2 - 1}{3}A^2, \\quad d_{\\min} = 2A = \\sqrt{\\frac{12k}{m^2 - 1}E_b}, \\quad B_{\\mathrm{RRC}} = \\frac{R_b}{2k}(1 + \\alpha), \\quad \\eta_{\\mathrm{RRC}} = \\frac{2k}{1 + \\alpha}$$</p>
          <p><b>Đánh đổi:</b> tăng $m$ giúp tăng hiệu suất phổ $\\eta$ nhưng thu hẹp $d_{\\min}$ nên BER tăng mạnh ở cùng $E_b/N_0$. Với <b>$m$-ASK</b> (thông dải): băng thông gấp đôi $m$-PAM nên $\\eta_{\\mathrm{ASK}} = \\frac{k}{1+\\alpha}$, rất nhạy với fading biên độ.</p>`
      }
    ],
    examTraps: [
      "Tỷ số hiệu suất phổ giữa lọc lý tưởng và lọc RRC luôn là $\\eta_{\\mathrm{id}} / \\eta_{\\mathrm{RRC}} = 1 + \\alpha$.",
      "Chú ý sự khác biệt hệ số 2 giữa băng gốc ($m$-PAM: $B = \\frac{R_b}{2k}(1+\\alpha)$) và thông dải ($m$-ASK/$m$-PSK: $B = \\frac{R_b}{k}(1+\\alpha)$)."
    ]
  },
  {
    chapter: 11,
    title: "Điều chế khóa dịch pha (2-PSK, I/Q, 4-PSK, m-PSK)",
    slide: "Lec10 & Lec11",
    summary: "Điều chế khóa dịch pha 2-PSK, kiến trúc cầu phương I/Q trực giao, phân tích chi tiết 4-PSK (QPSK) có cùng BER với 2-PSK, và tổng quát hóa lên m-PSK.",
    sections: [
      {
        heading: "1. Điều chế 2-PSK (BPSK) & Cầu phương I/Q",
        bodyHtml: `<p><b>2-PSK</b> (1 bit/ký hiệu) thay đổi pha sóng mang giữa $0$ và $\\pi$: $s(t) = \\pm A p(t)\\cos(2\\pi f_0 t)$ với $A = \\sqrt{2E_b}$ (nếu $\\int p^2 dt = 1$). BER $= \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.</p>
          <p><b>Điều chế cầu phương I/Q:</b> sử dụng 2 sóng mang trực giao $\\cos(2\\pi f_0 t)$ (nhánh I — cùng pha) và $\\sin(2\\pi f_0 t)$ (nhánh Q — vuông pha) trên cùng một tần số $f_0$, giúp truyền đồng thời 2 luồng dữ liệu độc lập không nhiễu chéo.</p>`
      },
      {
        heading: "2. Điều chế 4-PSK (QPSK)",
        bodyHtml: `<p><b>4-PSK</b> là sự ghép song song 2 bộ 2-PSK trên hai nhánh I và Q ($k = 2$ bit/ký hiệu, $D = 2$ chiều):</p>
          <ul>
            <li><b>Băng thông:</b> chỉ bằng <b>một nửa</b> 2-PSK ở cùng tốc độ bit $R_b$.</li>
            <li><b>SER chính xác:</b> $P_e = 2Q(\\sqrt{2E_b/N_0}) - Q^2(\\sqrt{2E_b/N_0})$.</li>
            <li><b>BER (mã Gray):</b> $P_b = Q(\\sqrt{2E_b/N_0}) = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$ — <b>đúng bằng BER của 2-PSK!</b></li>
          </ul>`,
        svg: {
          kind: "constellation", dim: 2, xRange: [-1.6, 1.6], yRange: [-1.6, 1.6],
          points: [
            { x: 0.707, y: 0.707, label: "00" }, { x: -0.707, y: 0.707, label: "01" },
            { x: -0.707, y: -0.707, label: "11" }, { x: 0.707, y: -0.707, label: "10" }
          ],
          voronoi: "quadrants",
          caption: "Chòm sao 4-PSK (QPSK) gán nhãn Gray với khoảng cách cực tiểu d_min = √(2Es) = 2√Eb"
        }
      },
      {
        heading: "3. Điều chế tổng quát m-PSK",
        bodyHtml: `<p>Tất cả $m$ ký hiệu nằm đều trên đường tròn bán kính $\\sqrt{E_s}$ (góc pha cách đều $\\Delta\\theta = 2\\pi/m$) → <b>đường bao công suất không đổi</b>, rất phù hợp bộ khuếch đại phi tuyến (vệ tinh).</p>
          <p>$$d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right), \\qquad B_{\\mathrm{pass,RRC}} = \\frac{R_b}{k}(1 + \\alpha), \\qquad \\eta_{\\mathrm{RRC}} = \\frac{k}{1 + \\alpha}$$</p>
          <p><b>Xấp xỉ BER (mã Gray, Lecture Notes Ch.11):</b></p>
          <ul>
            <li><b>8-PSK:</b> $P_b \\approx \\frac{1}{3}\\operatorname{erfc}(\\sqrt{0.439\\,E_b/N_0})$; biên độ I/Q: $\\{\\pm 0.924,\\; \\pm 0.383\\}$ (lệch pha $\\pi/8$).</li>
            <li><b>16-PSK:</b> $P_b \\approx \\frac{1}{4}\\operatorname{erfc}(\\sqrt{0.152\\,E_b/N_0})$; biên độ I/Q: $\\{\\pm 0.981,\\; \\pm 0.832,\\; \\pm 0.556,\\; \\pm 0.195\\}$.</li>
          </ul>
          <p>Khi $m \\ge 16$, các điểm nằm quá sát nhau trên vòng tròn nên $m$-QAM (xếp lưới 2D) hiệu quả năng lượng hơn nhiều.</p>`
      }
    ],
    examTraps: [
      "Số chiều cơ sở trực chuẩn của $m$-PSK ($m \\ge 4$, kể cả 8-PSK, 16-PSK, 64-PSK) LUÔN bằng **2** (không phải $\\log_2 m$ hay $m$!).",
      "Với 4-PSK lệch pha ban đầu $\\theta_1$, nhớ cộng đều $\\Delta\\theta = \\pi/2$ cho 3 điểm còn lại."
    ]
  }
];
