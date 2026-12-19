window.IT4593 = window.IT4593 || {};

window.IT4593.FLASHCARDS = [
  // Ch.1
  {
    id: "fc_01", chapter: 1, category: "So sánh",
    frontTitle: "So sánh các thế hệ mạng di động 1G – 5G",
    frontBody: "Nêu công nghệ lõi và đặc điểm nổi bật của từng thế hệ từ 1G đến 5G.",
    backHtml: `<table class="fc-table">
      <tr><th>Thế hệ</th><th>Công nghệ / Đa truy cập</th><th>Đặc điểm chính</th></tr>
      <tr><td><b>1G</b></td><td>Analog (FDMA)</td><td>Chỉ thoại tương tự, tốc độ rất thấp</td></tr>
      <tr><td><b>2G</b></td><td>GSM (TDMA/FDMA)</td><td>Chuyển sang số hóa, thoại số &amp; SMS</td></tr>
      <tr><td><b>3G</b></td><td>WCDMA / CDMA2000</td><td>Dữ liệu di động băng rộng (Mbps)</td></tr>
      <tr><td><b>4G</b></td><td>OFDMA (LTE)</td><td>Toàn IP, 100 Mbps – 1 Gbps</td></tr>
      <tr><td><b>5G</b></td><td>OFDMA, Massive MIMO, mmWave</td><td>Đỉnh 10 Gbps, độ trễ ~1 ms (eMBB/URLLC/mMTC)</td></tr>
    </table>`
  },
  {
    id: "fc_02", chapter: 1, category: "So sánh",
    frontTitle: "So sánh 3 quỹ đạo vệ tinh: GEO / MEO / LEO",
    frontBody: "Phân biệt độ cao, độ trễ truyền lan và ứng dụng tiêu biểu.",
    backHtml: `<table class="fc-table">
      <tr><th>Loại</th><th>Độ cao (km)</th><th>Độ trễ</th><th>Đặc điểm / Ứng dụng</th></tr>
      <tr><td><b>GEO</b></td><td>35,786 km</td><td>Cao (~250 ms)</td><td>Đứng yên so với Trái đất; 3 vệ tinh phủ toàn cầu</td></tr>
      <tr><td><b>MEO</b></td><td>2,000 – 20,000 km</td><td>Trung bình</td><td>Định vị GPS, Galileo</td></tr>
      <tr><td><b>LEO</b></td><td>200 – 2,000 km</td><td>Rất thấp (&lt;50 ms)</td><td>Internet vệ tinh (Starlink), cần nhiều vệ tinh</td></tr>
    </table>`
  },
  {
    id: "fc_03", chapter: 1, category: "Công thức",
    frontTitle: "Định lý dung lượng kênh Shannon & giới hạn B → ∞",
    frontBody: "Viết công thức $C$, $B_{\\min}$ và quy đổi dB ↔ tuyến tính.",
    backHtml: `<p>$$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$$</p>
      <p><b>Băng thông tối thiểu:</b> $B_{\\min} = \\dfrac{R}{\\log_2(1 + \\mathrm{SNR})}$</p>
      <p><b>Quy đổi dB:</b> $\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(\\mathrm{SNR})$ (VD: $10\\,\\text{dB}=10,\\; 20\\,\\text{dB}=100,\\; 30\\,\\text{dB}=1000$)</p>
      <p><b>Khi $B \\to \\infty$:</b> $C \\to 1.44\\,\\dfrac{P}{N_0}$ ($E_b/N_0 \\ge -1.59\\,\\text{dB}$).</p>`
  },
  {
    id: "fc_04", chapter: 1, category: "So sánh",
    frontTitle: "Mã hóa nguồn (Source Coding) vs Mã hóa kênh (Channel Coding)",
    frontBody: "Mục đích trái ngược nhau của hai khối này trong hệ thống truyền thông số?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>Mã hóa nguồn</th><th>Mã hóa kênh</th></tr>
      <tr><td>Mục đích</td><td><b>Loại bỏ</b> phần dư thừa (nén dữ liệu)</td><td><b>Thêm</b> bit dư thừa có cấu trúc</td></tr>
      <tr><td>Hiệu quả</td><td>Giảm số bit, tiết kiệm băng thông</td><td>Phát hiện và sửa lỗi trên kênh nhiễu</td></tr>
      <tr><td>Ví dụ</td><td>MP3, JPEG, Huffman, ZIP</td><td>Hamming (7,4), CRC, LDPC, Turbo</td></tr>
    </table>`
  },
  // Ch.2
  {
    id: "fc_05", chapter: 2, category: "Phân loại",
    frontTitle: "5 cặp phân loại tín hiệu cơ bản",
    frontBody: "Kể tên 5 cặp đối lập thường dùng trong IT4593.",
    backHtml: `<ol style="margin:0;padding-left:20px;line-height:1.85">
      <li><b>Liên tục (CT)</b> ↔ <b>Rời rạc (DT)</b> (theo trục thời gian)</li>
      <li><b>Tương tự (Analog)</b> ↔ <b>Số (Digital)</b> (theo trục biên độ)</li>
      <li><b>Tất định</b> ↔ <b>Ngẫu nhiên</b> (có dự đoán chính xác hay không)</li>
      <li><b>Tuần hoàn</b> ↔ <b>Không tuần hoàn</b> (lặp lại theo chu kỳ $T_0$)</li>
      <li><b>Năng lượng ($0<E<\\infty, P=0$)</b> ↔ <b>Công suất ($0<P<\\infty, E=\\infty$)</b></li>
    </ol>`
  },
  {
    id: "fc_06", chapter: 2, category: "Công thức",
    frontTitle: "Năng lượng, công suất & biến đổi $g(at + b)$",
    frontBody: "Cách tìm khoảng khác 0 và năng lượng mới của $y(t) = g(at + b)$?",
    backHtml: `<p><b>Tìm miền thời gian mới:</b> giải $t_{\\min} \\le at + b \\le t_{\\max}$ (chú ý đổi chiều nếu $a < 0$).</p>
      <p><b>Năng lượng mới:</b> $E_y = \\dfrac{E_g}{|a|}$ (dịch thời gian không đổi $E$).</p>
      <p><b>Tín hiệu thường gặp:</b></p>
      <ul style="margin:4px 0 0;padding-left:18px">
        <li>$Ae^{-at}u(t) \\Rightarrow E = \\dfrac{A^2}{2a}$ (năng lượng)</li>
        <li>$A\\cos(2\\pi f_0 t + \\phi) \\Rightarrow P = \\dfrac{A^2}{2}$ (công suất)</li>
        <li>$Ae^{j(2\\pi f_0 t + \\Theta)} \\Rightarrow P = A^2$ (công suất)</li>
      </ul>`
  },
  {
    id: "fc_07", chapter: 2, category: "Công thức",
    frontTitle: "Định lý lấy mẫu Nyquist & Hiện tượng Aliasing",
    frontBody: "Điều kiện để khôi phục chính xác tín hiệu tương tự từ các mẫu rời rạc?",
    backHtml: `<p><b>Điều kiện Nyquist:</b> $f_s \\ge 2f_{\\max} \\iff T_s \\le \\dfrac{1}{2f_{\\max}}$.</p>
      <p>Nếu $f_s < 2f_{\\max}$ → xảy ra <b>aliasing (chồng phổ)</b>, không khôi phục được tín hiệu gốc.</p>
      <p><b>Bẫy thường gặp:</b> với $\\cos^2(8\\pi t) = \\frac{1}{2} + \\frac{1}{2}\\cos(16\\pi t)$, tần số là $8\\,\\text{Hz}$ (gấp đôi $4\\,\\text{Hz}$!).</p>`
  },
  // Ch.3
  {
    id: "fc_08", chapter: 3, category: "Công thức",
    frontTitle: "Số hóa (PCM): Bước lượng tử, sai số cực đại & tốc độ bit",
    frontBody: "Viết công thức $\\Delta$, $e_{\\max}$ và $R_b$ của PCM.",
    backHtml: `<p><b>3 bước số hóa:</b> Lấy mẫu → Lượng tử hóa → Mã hóa.</p>
      <p><b>Bước lượng tử</b> ($B = x_{\\max} - x_{\\min}$, $n$ bit/mẫu): $\\Delta = \\dfrac{B}{2^n}$</p>
      <p><b>Sai số cực đại:</b> $e_{\\max} = \\dfrac{\\Delta}{2} = \\dfrac{B}{2^{n+1}}$</p>
      <p><b>Tốc độ bit PCM:</b> $R_b = n \\cdot f_s$ [bps]</p>`
  },
  {
    id: "fc_09", chapter: 3, category: "Công thức",
    frontTitle: "Không gian Hamming $\\mathbb{H}_k$ & quan hệ bit/ký hiệu",
    frontBody: "Liên hệ giữa $m, k, T, T_b, R_s, R_b$ và số cặp có $d_H = 1$?",
    backHtml: `<p>$$m = 2^k, \\quad T = k T_b, \\quad R_s = \\frac{R_b}{k}, \\quad T_b = \\frac{1}{R_b}$$</p>
      <p><b>Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$:</b> số vị trí bit khác nhau.</p>
      <p><b>Số cặp không thứ tự cách nhau 1 bit trong $\\mathbb{H}_k$:</b> $k \\cdot 2^{k-1}$ (VD: $\\mathbb{H}_3$ có $12$ cặp).</p>`
  },
  {
    id: "fc_10", chapter: 3, category: "So sánh",
    frontTitle: "Phân biệt nhanh 4 điều chế cơ bản: PAM / ASK / PSK / FSK",
    frontBody: "Mỗi phương pháp thay đổi tham số nào và nằm ở băng gốc hay thông dải?",
    backHtml: `<table class="fc-table">
      <tr><th>Điều chế</th><th>Đại lượng thay đổi</th><th>Miền tần số</th></tr>
      <tr><td><b>PAM</b></td><td>Biên độ xung tạo dạng</td><td>Băng gốc ($f_0 = 0$)</td></tr>
      <tr><td><b>ASK</b></td><td>Biên độ sóng mang $\\cos(2\\pi f_0 t)$</td><td>Thông dải ($\\pm f_0$)</td></tr>
      <tr><td><b>PSK</b></td><td>Góc pha sóng mang</td><td>Thông dải ($\\pm f_0$)</td></tr>
      <tr><td><b>FSK</b></td><td>Tần số sóng mang ($f_1, f_2, \\dots$)</td><td>Thông dải</td></tr>
    </table>`
  },
  // Ch.4
  {
    id: "fc_11", chapter: 4, category: "Khái niệm",
    frontTitle: "Cơ sở trực chuẩn & Thuật toán Gram–Schmidt",
    frontBody: "Hai điều kiện của cơ sở trực chuẩn $\\mathcal{B}$ và vai trò của Gram–Schmidt?",
    backHtml: `<p><b>Hai điều kiện:</b></p>
      <ul style="margin:4px 0 8px;padding-left:18px">
        <li>Trực giao: $\\langle b_i, b_j \\rangle = 0$ với $i \\ne j$.</li>
        <li>Năng lượng đơn vị: $\\int_0^T |b_j(t)|^2\\,dt = 1$.</li>
      </ul>
      <p><b>Gram–Schmidt:</b> dựng $\\mathcal{B}$ từ chùm $\\mathcal{M}$ bất kỳ; số chiều luôn thỏa $d \\le m$ và kết quả <b>không duy nhất</b>.</p>`
  },
  {
    id: "fc_12", chapter: 4, category: "Công thức",
    frontTitle: "Đẳng cấu Parseval, $E_s$ và $E_b$",
    frontBody: "Năng lượng tín hiệu liên tục liên hệ thế nào với vector tọa độ và năng lượng bit?",
    backHtml: `<p>$$E_{s_i} = \\int |s_i(t)|^2 dt = \\|\\mathbf{s}_i\\|^2 = \\sum_{j=1}^d |s_{ij}|^2$$</p>
      <p>$$E_s = \\sum_{i=1}^m P(s_i) E_{s_i}, \\qquad E_b = \\frac{E_s}{\\log_2 m}$$</p>
      <p><b>Kênh AWGN:</b> $r(t) = s(t) + n(t)$, tạp âm <b>trắng, cộng, Gaussian, ergodic</b> với PSD hai phía $N_0/2$.</p>`
  },
  // Ch.5
  {
    id: "fc_13", chapter: 5, category: "So sánh",
    frontTitle: "So sánh quy tắc quyết định MAP vs ML",
    frontBody: "Khác nhau về hàm mục tiêu, xác suất tiên nghiệm và điều kiện trùng nhau?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>MAP</th><th>ML</th></tr>
      <tr><td>Công thức</td><td>$\\arg\\max_i P(s_i)f(\\boldsymbol{\\rho}\\mid s_i)$</td><td>$\\arg\\max_i f(\\boldsymbol{\\rho}\\mid s_i)$</td></tr>
      <tr><td>Xác suất tiên nghiệm</td><td><b>Có dùng</b> $P(s_i)$</td><td>Bỏ qua</td></tr>
      <tr><td>Tối ưu lỗi $P_e$</td><td>Luôn tối ưu</td><td>Chỉ tối ưu khi $P(s_i)=1/m$</td></tr>
      <tr><td>Trong AWGN</td><td>Dịch ngưỡng về phía ít gặp hơn</td><td>$\\arg\\min_i \\|\\boldsymbol{\\rho}-\\mathbf{s}_i\\|^2$</td></tr>
    </table>`
  },
  {
    id: "fc_14", chapter: 5, category: "Công thức",
    frontTitle: "Ngưỡng MAP 1D & Vùng quyết định Voronoi",
    frontBody: "Khi $P(s_1) > P(s_2)$ thì ngưỡng dịch về đâu? Đường biên Voronoi ML có đổi khi nhiễu tăng không?",
    backHtml: `<p>$$\\gamma_{\\mathrm{MAP}} = \\frac{s_1 + s_2}{2} + \\frac{N_0}{2(s_2 - s_1)}\\ln\\frac{P(s_1)}{P(s_2)} \\quad (s_1 < s_2)$$</p>
      <p>Nếu $P(s_1) > P(s_2) \\Rightarrow \\gamma_{\\mathrm{MAP}}$ <b>dịch sang phải</b> (mở rộng vùng của $s_1$).</p>
      <p><b>Voronoi ML:</b> đường biên <b>cố định</b> theo hình học chòm sao, không phụ thuộc $N_0$. Khi nhiễu tăng, xác suất $\\boldsymbol{\\rho}$ vượt biên tăng.</p>`
  },
  // Ch.6
  {
    id: "fc_15", chapter: 6, category: "So sánh",
    frontTitle: "Matched Filter (MF) vs Correlator",
    frontBody: "So sánh nguyên lý, số nhánh xử lý, thời điểm tương đương và $\\mathrm{SNR}_{\\max}$.",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>Matched Filter (MF)</th><th>Correlator</th></tr>
      <tr><td>Nguyên lý</td><td>$h_j(t) = b_j^*(T-t)$ (lọc LTI)</td><td>$\\int_0^T r(t)s_i(t)dt - \\frac{1}{2}E_{s_i}$</td></tr>
      <tr><td>Số nhánh</td><td>$d$ nhánh (số chiều không gian)</td><td>$m$ nhánh ($m \\ge d$)</td></tr>
      <tr><td>Tương đương</td><td colspan="2" style="text-align:center">Giống hệt nhau <b>tại thời điểm lấy mẫu cuối chu kỳ $t = T$</b></td></tr>
      <tr><td>SNR cực đại</td><td colspan="2" style="text-align:center">$\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ (độc lập dạng xung)</td></tr>
    </table>`
  },
  {
    id: "fc_16", chapter: 6, category: "Khái niệm",
    frontTitle: "Quy trình 3 bước của bộ thu không gian tín hiệu",
    frontBody: "Nêu thứ tự từ tín hiệu tương tự $r(t)$ đến chuỗi bit ước lượng $\\hat{\\mathbf{u}}$.",
    backHtml: `<ol style="margin:0;padding-left:20px;line-height:1.85">
      <li><b>Chiếu (MF / Tích phân):</b> thu vector $\\mathbf{r} = (r_1, \\dots, r_d)$ tại $t = T$.</li>
      <li><b>Quyết định (ML / Voronoi):</b> chọn $\\mathbf{s}_R$ gần $\\mathbf{r}$ nhất theo khoảng cách Euclid.</li>
      <li><b>Ánh xạ ngược (Demapping):</b> đổi $\\mathbf{s}_R \\in \\mathcal{M}$ ngược về chuỗi $k$ bit trong $\\mathbb{H}_k$.</li>
    </ol>`
  },
  // Ch.7
  {
    id: "fc_17", chapter: 7, category: "Công thức",
    frontTitle: "Hàm $\\operatorname{erfc}(x)$ & $Q(x)$ và mốc giá trị nhớ nhanh",
    frontBody: "Quan hệ giữa $Q(x)$ và $\\operatorname{erfc}(x)$, và các giá trị $\\operatorname{erfc}(0), \\operatorname{erfc}(1), \\operatorname{erfc}(2), \\operatorname{erfc}(3)$?",
    backHtml: `<p>$$Q(x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right), \\qquad \\Pr(n > a) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{a}{\\sqrt{N_0}}\\right)$$</p>
      <p><b>Giá trị cần nhớ:</b> $\\operatorname{erfc}(0)=1$, $\\operatorname{erfc}(1)\\approx 0.1573$, $\\operatorname{erfc}(2)\\approx 4.68\\times 10^{-3}$, $\\operatorname{erfc}(3)\\approx 2.21\\times 10^{-5}$.</p>
      <p><b>Mốc BPSK:</b> BER $=10^{-3}$ tại $\\approx 6.79\\,\\text{dB}$; BER $=10^{-5}$ tại $\\approx 9.59\\,\\text{dB}$.</p>`
  },
  {
    id: "fc_18", chapter: 7, category: "So sánh",
    frontTitle: "So sánh BER: 2-PAM / 2-PSK / 4-PSK / 2-FSK / 4-PAM",
    frontBody: "Lược đồ nào có cùng BER? 2-FSK kém 2-PSK bao nhiêu dB?",
    backHtml: `<table class="fc-table">
      <tr><th>Điều chế</th><th>Công thức BER / SER</th></tr>
      <tr><td><b>2-PAM, 2-ASK đối cực, 2-PSK</b></td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$</td></tr>
      <tr><td><b>4-PSK (QPSK, Gray)</b></td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$ (= 2-PSK!)</td></tr>
      <tr><td><b>2-FSK (trực giao)</b></td><td>$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{E_b/(2N_0)}\\right)$ (kém <b>3 dB</b>)</td></tr>
      <tr><td><b>4-PAM (Gray)</b></td><td>$P_e = \\frac{3}{4}\\operatorname{erfc}\\!\\left(\\sqrt{0.4\\,E_b/N_0}\\right)$, $P_b \\approx P_e/2$</td></tr>
    </table>`
  },
  // Ch.8
  {
    id: "fc_19", chapter: 8, category: "Công thức",
    frontTitle: "PSD băng gốc, điều chế thông dải & hệ LTI",
    frontBody: "Khi nào mất phổ vạch rời rạc? Công thức PSD qua hệ LTI và sau khi nhân $\\cos(2\\pi f_0 t)$?",
    backHtml: `<p><b>Hệ LTI:</b> $G_r(f) = |H(f)|^2\\,G_s(f)$.</p>
      <p><b>Điều chế tuyến tính thông dải:</b> $G_{s'}(f) = \\dfrac{1}{4}\\left[G_s(f-f_0) + G_s(f+f_0)\\right]$.</p>
      <p><b>Triệt tiêu phổ vạch rời rạc (DC/đồng hồ):</b> khi $\\mu_a = E\\{a[n]\\} = 0$.</p>
      <p><b>Búp chính xung chữ nhật:</b> rộng $2/T$; mỗi búp phụ rộng $1/T$.</p>`
  },
  {
    id: "fc_20", chapter: 8, category: "Công thức",
    frontTitle: "Mã Gray & Xấp xỉ BER tiệm cận",
    frontBody: "Mã Gray tác động lên SER hay BER? Viết công thức $P_e, P_b$ tiệm cận.",
    backHtml: `<p><b>Mã Gray:</b> hai ký hiệu kề nhau chỉ khác đúng <b>1 bit</b> ($w_{\\min} = 1$).</p>
      <p>$$P_e \\approx \\frac{A_{\\min}}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad P_b \\approx \\frac{w_{\\min}}{\\log_2 m}P_e$$</p>
      <p><i>Lưu ý:</i> Mã Gray giữ nguyên SER ($P_e$) và $d_{\\min}$, nhưng tối thiểu hóa BER ($P_b$).</p>`
  },
  // Ch.9
  {
    id: "fc_21", chapter: 9, category: "Công thức",
    frontTitle: "Tiêu chuẩn Nyquist không ISI (Thời gian & Tần số)",
    frontBody: "Viết cả hai dạng tương đương của tiêu chuẩn Nyquist và điều kiện cần về $f_{\\max}$.",
    backHtml: `<p><b>Miền thời gian:</b> $x(0) = 1$ và $x(iT) = 0$ với mọi $i \\in \\mathbb{Z} \\setminus \\{0\\}$.</p>
      <p><b>Miền tần số:</b> $\\displaystyle\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right) = T$.</p>
      <p><b>Điều kiện cần:</b> tần số cao nhất $f_{\\max} \\ge \\dfrac{1}{2T}$ (nếu nhỏ hơn sẽ có khoảng trống phổ).</p>`
  },
  {
    id: "fc_22", chapter: 9, category: "So sánh",
    frontTitle: "Bộ lọc Raised Cosine (RC) vs Root Raised Cosine (RRC)",
    frontBody: "Mối quan hệ giữa RC/RRC và ảnh hưởng khi tăng hệ số roll-off $\\alpha$?",
    backHtml: `<p><b>Quan hệ:</b> $P_{\\mathrm{TX}}(f) = Q_{\\mathrm{RX}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$ (tích hai RRC tạo thành RC không ISI).</p>
      <p><b>Băng thông:</b> $B_{\\mathrm{base}} = \\dfrac{1+\\alpha}{2}R_s$, &nbsp; $B_{\\mathrm{pass}} = (1+\\alpha)R_s$.</p>
      <p><b>Khi tăng $\\alpha$ ($0 \\to 1$):</b> băng thông tăng ($\\%$ dư $= \\alpha$), hiệu suất phổ giảm $\\left(\\frac{\\eta_{\\mathrm{id}}}{\\eta} = 1+\\alpha\\right)$, nhưng xung tắt nhanh hơn → dễ đồng bộ hơn.</p>`
  },
  // Ch.10
  {
    id: "fc_23", chapter: 10, category: "Khái niệm",
    frontTitle: "Ý nghĩa của Biểu đồ mắt (Eye Diagram)",
    frontBody: "4 thông tin quan trọng nhất đọc được từ biểu đồ mắt?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.85">
      <li><b>Thời điểm lấy mẫu tối ưu:</b> nơi mắt mở rộng nhất theo chiều dọc.</li>
      <li><b>Độ mở dọc:</b> biên độ dự phòng chống nhiễu (noise margin) — càng lớn BER càng thấp.</li>
      <li><b>Độ mở ngang:</b> khả năng chịu sai lệch đồng bộ thời gian (clock jitter).</li>
      <li><b>Độ dày đường biên:</b> mức độ méo ISI.</li>
    </ul>`
  },
  {
    id: "fc_24", chapter: 10, category: "So sánh",
    frontTitle: "Bảng so sánh mã đường truyền: NRZ / RZ / Manchester / AMI",
    frontBody: "So sánh thành phần DC, khả năng tự đồng bộ xung nhịp và băng thông chính.",
    backHtml: `<table class="fc-table">
      <tr><th>Mã</th><th>DC</th><th>Tự đồng bộ</th><th>Null đầu tiên</th></tr>
      <tr><td><b>Unipolar NRZ</b></td><td>Khác 0</td><td>Kém</td><td>$1/T_b$</td></tr>
      <tr><td><b>Bipolar NRZ</b></td><td>Bằng 0</td><td>Kém</td><td>$1/T_b$</td></tr>
      <tr><td><b>Bipolar RZ</b></td><td>Bằng 0</td><td>Khá</td><td>$2/T_b$</td></tr>
      <tr><td><b>Manchester</b></td><td>Bằng 0</td><td>Rất tốt (đảo giữa mỗi bit)</td><td>$2/T_b$</td></tr>
      <tr><td><b>AMI</b></td><td>Bằng 0</td><td>Khá (đảo dấu các bit <code>1</code>)</td><td>$1/T_b$</td></tr>
    </table>`
  },
  {
    id: "fc_25", chapter: 10, category: "Công thức",
    frontTitle: "Năng lượng, $d_{\\min}$ và hiệu suất phổ của $m$-PAM",
    frontBody: "Viết công thức $E_s$, $d_{\\min}$, $B$ và $\\eta$ của $m$-PAM ($k = \\log_2 m$).",
    backHtml: `<p>$$E_s = \\frac{m^2 - 1}{3}A^2, \\qquad d_{\\min} = 2A = \\sqrt{\\frac{12k}{m^2 - 1}E_b}$$</p>
      <p>$$B_{\\mathrm{base}} = \\frac{R_b}{2k}(1 + \\alpha), \\qquad \\eta_{\\mathrm{base}} = \\frac{2k}{1 + \\alpha}\\;[\\text{bps/Hz}]$$</p>
      <p><b>Đánh đổi:</b> tăng $m$ giúp tăng $\\eta$ nhưng giảm $d_{\\min}$ → cần SNR cao hơn.</p>`
  },
  // Ch.11
  {
    id: "fc_26", chapter: 11, category: "Công thức",
    frontTitle: "Cầu phương I/Q & Chòm sao $m$-PSK",
    frontBody: "Số chiều, bán kính, khoảng cách $d_{\\min}$ và các góc pha của $m$-PSK?",
    backHtml: `<p><b>Số chiều ($m \\ge 4$):</b> $D = 2$ (cơ sở $\\cos$ trên nhánh I và $\\sin$ trên nhánh Q).</p>
      <p><b>Đặc trưng:</b> mọi điểm cùng năng lượng $E_s$ (đường bao không đổi), cách nhau góc $\\Delta\\theta = 2\\pi/m$.</p>
      <p>$$d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right), \\qquad \\eta_{\\mathrm{pass}} = \\frac{\\log_2 m}{1 + \\alpha}\\;[\\text{bps/Hz}]$$</p>`
  },
  {
    id: "fc_27", chapter: 11, category: "Công thức",
    frontTitle: "So sánh nhanh BER của 2-PSK, 4-PSK, 8-PSK, 16-PSK",
    frontBody: "Công thức gần đúng BER mã Gray trong Lecture Notes Chương 11?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.85">
      <li><b>2-PSK / 4-PSK:</b> $P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{E_b/N_0}\\right)$</li>
      <li><b>8-PSK:</b> $P_b \\approx \\frac{1}{3}\\operatorname{erfc}\\!\\left(\\sqrt{0.439\\,E_b/N_0}\\right)$</li>
      <li><b>16-PSK:</b> $P_b \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{0.152\\,E_b/N_0}\\right)$</li>
    </ul>
    <p style="margin-top:6px">Với 4-PSK, SER chính xác là $2Q(\\sqrt{2E_b/N_0}) - Q^2(\\sqrt{2E_b/N_0})$.</p>`
  },
  {
    id: "fc_28", chapter: 11, category: "So sánh",
    frontTitle: "So sánh toàn diện: $m$-PAM vs $m$-ASK vs $m$-PSK",
    frontBody: "Số chiều, đường bao công suất, hiệu suất phổ RRC và độ chịu fading?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>$m$-PAM</th><th>$m$-ASK</th><th>$m$-PSK ($m\\ge 4$)</th></tr>
      <tr><td>Miền tần số</td><td>Băng gốc</td><td>Thông dải</td><td>Thông dải</td></tr>
      <tr><td>Số chiều</td><td>1D</td><td>1D</td><td>2D (I/Q)</td></tr>
      <tr><td>Đường bao</td><td>Thay đổi</td><td>Thay đổi</td><td><b>Không đổi</b> ($E_s$ đều)</td></tr>
      <tr><td>$\\eta_{\\mathrm{RRC}}$ [bps/Hz]</td><td>$\\frac{2\\log_2 m}{1+\\alpha}$</td><td>$\\frac{\\log_2 m}{1+\\alpha}$</td><td>$\\frac{\\log_2 m}{1+\\alpha}$</td></tr>
      <tr><td>Chịu fading</td><td>Kém</td><td>Kém</td><td>Tốt hơn (pha)</td></tr>
    </table>`
  }
];
