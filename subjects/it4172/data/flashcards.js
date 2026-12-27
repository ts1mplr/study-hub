window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

window.STUDY_HUB_IT4172_DATA.flashcards = [
  // Ch.1 (7 cards)
  {
    id: "it4172_fc_01", chapter: 1, category: "Phân loại",
    frontTitle: "Phân biệt 4 loại tín hiệu theo thời gian & biên độ",
    frontBody: "Nêu trạng thái miền thời gian, biên độ và ký hiệu của tín hiệu tương tự, rời rạc, lượng tử hóa và số.",
    backHtml: `<table class="fc-table">
      <tr><th>Loại tín hiệu</th><th>Thời gian</th><th>Biên độ</th><th>Ký hiệu</th></tr>
      <tr><td><b>Tương tự (Analog)</b></td><td>Liên tục</td><td>Liên tục</td><td>$x_a(t)$</td></tr>
      <tr><td><b>Rời rạc (Discrete)</b></td><td>Rời rạc</td><td>Liên tục</td><td>$x(n)$</td></tr>
      <tr><td><b>Lượng tử hóa</b></td><td>Liên tục</td><td>Rời rạc</td><td>$x_q(t)$</td></tr>
      <tr><td><b>Số (Digital)</b></td><td>Rời rạc</td><td>Rời rạc</td><td>$x_q(n)$</td></tr>
    </table>
    <p>Chuỗi chuyển đổi: $x_a(t) \\to$ <b>ADC</b> (lấy mẫu + lượng tử + mã hóa) $\\to x_q(n) \\to$ <b>DSP</b> $\\to y_q(n) \\to$ <b>DAC</b> $\\to y_a(t)$.</p>`
  },
  {
    id: "it4172_fc_02", chapter: 1, category: "Công thức",
    frontTitle: "Định lý lấy mẫu Nyquist & hiện tượng chồng phổ (Aliasing)",
    frontBody: "Điều kiện để không xảy ra chồng phổ và mối liên hệ giữa tần số tương tự $F$ với tần số chuẩn hóa $f, \\omega$?",
    backHtml: `<p>$$F_s \\ge 2F_{\\max}, \\qquad f = \\frac{F}{F_s}, \\qquad \\omega = 2\\pi f = \\Omega T_s$$</p>
      <p><b>Miền không chồng phổ:</b> $-F_s/2 \\le F \\le F_s/2$ hay $-\\pi \\le \\omega \\le \\pi$.</p>
      <p><b>Chồng phổ:</b> Các tần số $F_k = F_0 + kF_s$ ($k \\in \\mathbb{Z}$) cho cùng một dãy mẫu rời rạc. Nếu $F > F_s/2$, tín hiệu bị gập về dải $[-F_s/2, F_s/2]$.</p>`
  },
  {
    id: "it4172_fc_03", chapter: 1, category: "Công thức",
    frontTitle: "Lượng tử hóa đều & công thức SQNR theo số bit $b$",
    frontBody: "Cách tính bước lượng tử $\\Delta$, sai số cực đại, công suất nhiễu lượng tử và SQNR (dB)?",
    backHtml: `<p>$$\\Delta = \\frac{x_{\\max} - x_{\\min}}{2^b - 1}, \\qquad |e_q(n)| \\le \\frac{\\Delta}{2}, \\qquad P_q = \\frac{\\Delta^2}{12}$$</p>
      <p><b>Với tín hiệu sin đủ thang ($b$ bit):</b></p>
      <p>$$\\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$$</p>
      <p>Mỗi bit tăng thêm giúp tăng SQNR xấp xỉ <b>6 dB</b>.</p>`
  },
  {
    id: "it4172_fc_04", chapter: 1, category: "So sánh",
    frontTitle: "So sánh Tín hiệu năng lượng vs Tín hiệu công suất",
    frontBody: "Phân biệt điều kiện hội tụ của $E$ và $P$, giá trị đại lượng còn lại và ví dụ đặc trưng?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>Tín hiệu năng lượng</th><th>Tín hiệu công suất</th></tr>
      <tr><td>Công thức chính</td><td>$$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$$</td><td>$$P = \\lim_{N\\to\\infty} \\frac{1}{2N+1}\\sum_{n=-N}^{N} |x(n)|^2$$</td></tr>
      <tr><td>Điều kiện</td><td>$0 < E < \\infty$</td><td>$0 < P < \\infty$</td></tr>
      <tr><td>Đại lượng còn lại</td><td>$P = 0$</td><td>$E = \\infty$</td></tr>
      <tr><td>Ví dụ tiêu biểu</td><td>$\\delta(n)$, $\\mathrm{rect}_N(n)$, $a^n u(n)$ ($|a|<1$)</td><td>$u(n)$ ($P=1/2$), $A\\cos(\\omega_0 n + \\phi)$ ($P=A^2/2$)</td></tr>
    </table>`
  },
  {
    id: "it4172_fc_05", chapter: 1, category: "Khái niệm",
    frontTitle: "Thứ tự kết hợp phép dịch & đảo trục thời gian",
    frontBody: "So sánh tín hiệu thu được khi (1) trễ $k$ mẫu rồi đảo với (2) đảo rồi trễ $k$ mẫu.",
    backHtml: `<p>Hai phép toán này <b>KHÔNG giao hoán</b>:</p>
      <ul style="margin:4px 0 0;padding-left:18px;line-height:1.8">
        <li><b>Trễ $k$ rồi đảo:</b> $x(n) \\to x(n - k) \\to x(-n - k)$.</li>
        <li><b>Đảo rồi trễ $k$:</b> $x(n) \\to x(-n) \\to x(-(n - k)) = x(-n + k)$.</li>
      </ul>
      <p style="margin-top:6px"><b>Mẹo kiểm tra:</b> luôn thay trực tiếp $n$ thành $n - k$ (dịch phải) hoặc $-n$ (đảo) vào biểu thức của bước ngay trước.</p>`
  },
  {
    id: "it4172_fc_06", chapter: 1, category: "Công thức",
    frontTitle: "Kiểm tra Tuyến tính, Bất biến & Nhân quả, Ổn định BIBO",
    frontBody: "Điều kiện để hệ thống rời rạc là LTI, nhân quả và ổn định BIBO?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li><b>Tuyến tính:</b> $T[ax_1 + bx_2] = aT[x_1] + bT[x_2]$ (chỉ cần 1 phản ví dụ để bác bỏ).</li>
      <li><b>Bất biến:</b> $x(n - k) \\to y(n - k)$ với mọi $k$. Chú ý $y(n) = nx(n)$ tuyến tính nhưng <b>không bất biến</b>.</li>
      <li><b>Nhân quả (LTI):</b> $h(n) = 0$ với mọi $n < 0$.</li>
      <li><b>Ổn định BIBO (LTI):</b> $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$.</li>
    </ul>`
  },
  {
    id: "it4172_fc_07", chapter: 1, category: "So sánh",
    frontTitle: "Cấu trúc Trực tiếp I vs Trực tiếp II (chuẩn tắc)",
    frontBody: "Khác biệt về thứ tự khối và số phần tử trễ $D$ của hai sơ đồ thực hiện hệ IIR?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>Dạng trực tiếp I</th><th>Dạng trực tiếp II</th></tr>
      <tr><td>Thứ tự khối</td><td>Không truy hồi ($b_k$) trước, truy hồi ($a_k$) sau</td><td>Truy hồi ($a_k$) trước, không truy hồi ($b_k$) sau</td></tr>
      <tr><td>Số khối trễ $D$</td><td>$M + N$</td><td>$\\max(M, N)$ (tối thiểu)</td></tr>
      <tr><td>Hệ số hồi tiếp</td><td>$-a_k / a_0$</td><td>$-a_k / a_0$</td></tr>
    </table>`
  },

  // Ch.2 (7 cards)
  {
    id: "it4172_fc_08", chapter: 2, category: "Khái niệm",
    frontTitle: "Chuỗi Fourier liên tục (CTFS) & 3 điều kiện Dirichlet",
    frontBody: "Đặc điểm phổ và 3 điều kiện để tín hiệu tuần hoàn $x(t)$ khai triển được thành chuỗi Fourier?",
    backHtml: `<p>$$x(t) = \\sum_{k=-\\infty}^{\\infty} c_k e^{j2\\pi kF_0 t}, \\qquad c_k = \\frac{1}{T_p}\\int_{T_p} x(t)e^{-j2\\pi kF_0 t}\\,dt$$</p>
      <p><b>3 điều kiện Dirichlet trong 1 chu kỳ $T_p$:</b> (1) khả tích tuyệt đối; (2) hữu hạn điểm cực trị; (3) hữu hạn điểm gián đoạn.</p>
      <p>Tín hiệu thực: $|c_k|$ chẵn, $\\theta_k$ lẻ. Tín hiệu thực và chẵn: mọi $c_k$ đều thực.</p>`
  },
  {
    id: "it4172_fc_09", chapter: 2, category: "Công thức",
    frontTitle: "Phổ xung chữ nhật & quy luật thời gian – tần số",
    frontBody: "Khi giảm độ rộng xung $\\tau$ đi một nửa (giữ nguyên chu kỳ $T_p$ hoặc xét xung đơn), phổ thay đổi thế nào?",
    backHtml: `<p>Xung đơn biên độ $A$, rộng $\\tau$: $X(F) = A\\tau\\frac{\\sin(\\pi F\\tau)}{\\pi F\\tau}$, điểm $0$ tại $F = \\pm m/\\tau$.</p>
      <ul style="margin:4px 0 0;padding-left:18px;line-height:1.8">
        <li>Đỉnh phổ ($F=0$ hoặc $k=0$) <b>giảm một nửa</b>.</li>
        <li>Bề rộng búp chính <b>giãn rộng gấp đôi</b> (năng lượng dịch về tần số cao).</li>
        <li>Với xung tuần hoàn: khoảng cách vạch $F_0 = 1/T_p$ <b>không đổi</b>.</li>
      </ul>`
  },
  {
    id: "it4172_fc_10", chapter: 2, category: "Công thức",
    frontTitle: "DTFT, định lý Parseval & lưu ý dấu mũ biến đổi ngược",
    frontBody: "Viết cặp DTFT/IDTFT và 4 tính chất cần nhớ nhất trong bài thi?",
    backHtml: `<p>$$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}, \\qquad x(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{+j\\omega n}\\,d\\omega$$</p>
      <p><b>Chú ý:</b> Biến đổi ngược dùng số mũ <b>dương</b> $+j\\omega n$ (một số slide gốc gõ nhầm dấu trừ).</p>
      <p><b>4 tính chất:</b> (1) Tuần hoàn chu kỳ $2\\pi$; (2) Tuyến tính; (3) Trễ $n_0$ dịch pha $-\\omega n_0$; (4) Tích chập $\\leftrightarrow$ phép nhân.</p>`
  },
  {
    id: "it4172_fc_11", chapter: 2, category: "Khái niệm",
    frontTitle: "DFT $N$ điểm & tác dụng thực sự của Zero-padding",
    frontBody: "Khi bổ sung các số $0$ vào cuối dãy $x(n)$ để tăng kích thước DFT từ $N$ lên $2N$, phổ thay đổi ra sao?",
    backHtml: `<p>$$X(k) = \\sum_{n=0}^{N-1} x(n)W_N^{kn} = X(e^{j\\omega})\\Big|_{\\omega = 2\\pi k / N}$$</p>
      <p>Zero-padding <b>KHÔNG</b> làm thay đổi đường cong DTFT gốc và không tạo thêm thông tin mới; nó chỉ <b>lấy mẫu dày hơn</b> trên cùng đường cong DTFT để dễ quan sát các đỉnh/lõm phổ.</p>
      <p>Các mẫu tại chỉ số chẵn của DFT $2N$ điểm trùng khít với các mẫu của DFT $N$ điểm.</p>`
  },
  {
    id: "it4172_fc_12", chapter: 2, category: "Công thức",
    frontTitle: "Thuật toán DIT-FFT & các hệ số xoay $W_4^k, W_8^k$",
    frontBody: "Viết công thức cánh bướm radix-2 và giá trị các hệ số xoay $W_N^k$ hay gặp?",
    backHtml: `<p>$$X(k) = X_0(k) + W_N^k X_1(k), \\qquad X\\!\\left(k + \\frac{N}{2}\\right) = X_0(k) - W_N^k X_1(k)$$</p>
      <p><b>Độ phức tạp:</b> DFT trực tiếp cần $N^2$ phép nhân phức; FFT giảm còn $O(N\\log_2 N)$.</p>
      <ul style="margin:4px 0 0;padding-left:18px">
        <li>$N=4$: $W_4^0 = 1$, $W_4^1 = -j$.</li>
        <li>$N=8$: $$W_8^0 = 1, \\quad W_8^1 = \\frac{\\sqrt{2}}{2}(1 - j), \\quad W_8^2 = -j, \\quad W_8^3 = -\\frac{\\sqrt{2}}{2}(1 + j)$$</li>
      </ul>`
  },
  {
    id: "it4172_fc_13", chapter: 2, category: "So sánh",
    frontTitle: "So sánh toàn diện: CTFT vs DTFT vs DFT (và CTFS)",
    frontBody: "Phân biệt miền thời gian và đặc điểm miền tần số (liên tục/rời rạc, tuần hoàn/không tuần hoàn) của từng phép biến đổi?",
    backHtml: `<table class="fc-table">
      <tr><th>Phép biến đổi</th><th>Miền thời gian</th><th>Miền tần số</th></tr>
      <tr><td><b>CTFS</b></td><td>Liên tục, tuần hoàn ($T_p$)</td><td>Rời rạc (vạch), không tuần hoàn</td></tr>
      <tr><td><b>CTFT</b></td><td>Liên tục, không tuần hoàn</td><td>Liên tục, không tuần hoàn</td></tr>
      <tr><td><b>DTFT</b></td><td>Rời rạc, không tuần hoàn</td><td>Liên tục, tuần hoàn ($2\\pi$)</td></tr>
      <tr><td><b>DFT / FFT</b></td><td>Rời rạc, hữu hạn $N$ mẫu</td><td>Rời rạc $N$ điểm, tuần hoàn ($N$)</td></tr>
    </table>
    <p><b>Quy luật vàng:</b> Rời rạc ở miền này $\\iff$ tuần hoàn ở miền kia; liên tục $\\iff$ không tuần hoàn.</p>`
  },
  {
    id: "it4172_fc_14", chapter: 2, category: "Công thức",
    frontTitle: "Đáp ứng tần số & mẹo tính nhanh đầu ra lượng giác",
    frontBody: "Tính $y(n)$ khi đưa tổng các tín hiệu sin/cos và hằng số $C$ vào hệ thống LTI thực?",
    backHtml: `<p>$$x(n) = \\sum_{i=1}^{L} A_i \\cos(\\omega_i n + \\varphi_i) \\implies y(n) = \\sum_{i=1}^{L} A_i |H(\\omega_i)|\\cos\\bigl(\\omega_i n + \\varphi_i + \\theta(\\omega_i)\\bigr)$$</p>
      <p><b>Mốc đặc biệt:</b></p>
      <ul style="margin:4px 0 0;padding-left:18px">
        <li>Thành phần DC (hằng số $C$): ứng với $\\omega = 0 \\implies C \\cdot H(0)$.</li>
        <li>$(-1)^n = \\cos(\\pi n)$: ứng với $\\omega = \\pi$.</li>
        <li>Hệ thực: $|H(\\omega)|$ chẵn, $\\theta(\\omega)$ lẻ.</li>
      </ul>`
  },

  // Ch.3 (6 cards)
  {
    id: "it4172_fc_15", chapter: 3, category: "Công thức",
    frontTitle: "Biến đổi Z hai phía & cặp hàm mũ quan trọng nhất",
    frontBody: "Viết biến đổi Z của $a^n u(n)$ và $-a^n u(-n - 1)$, nêu điểm khác biệt?",
    backHtml: `<p>$$X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)z^{-n}$$</p>
      <ul style="margin:4px 0 0;padding-left:18px;line-height:1.85">
        <li>$a^n u(n) \\leftrightarrow \\dfrac{1}{1 - az^{-1}}$ với ROC: $|z| > |a|$ (ngoài đường tròn).</li>
        <li>$-a^n u(-n - 1) \\leftrightarrow \\dfrac{1}{1 - az^{-1}}$ với ROC: $|z| < |a|$ (trong đường tròn).</li>
      </ul>
      <p style="margin-top:6px"><b>Kết luận:</b> Luôn phải ghi kèm ROC để xác định duy nhất tín hiệu miền thời gian.</p>`
  },
  {
    id: "it4172_fc_16", chapter: 3, category: "So sánh",
    frontTitle: "So sánh ROC: Nhân quả vs Phản nhân quả vs Hai phía vs Ổn định",
    frontBody: "Nhận dạng nhanh hình dạng miền hội tụ ROC và điều kiện nhân quả / ổn định trên mặt phẳng phức $Z$?",
    backHtml: `<table class="fc-table">
      <tr><th>Tính chất / Loại tín hiệu</th><th>Hình dạng / Điều kiện ROC</th></tr>
      <tr><td><b>Hữu hạn độ dài</b></td><td>Toàn bộ $\\mathbb{C}$ (có thể trừ $z = 0$ hoặc $z = \\infty$)</td></tr>
      <tr><td><b>Nhân quả ($n \\ge 0$)</b></td><td>Bên ngoài đường tròn $|z| > |p_{\\max}|$ (chứa $\\infty$)</td></tr>
      <tr><td><b>Phản nhân quả ($n < 0$)</b></td><td>Bên trong đường tròn $|z| < |p_{\\min}|$ (chứa $0$)</td></tr>
      <tr><td><b>Hai phía</b></td><td>Hình vành khăn $R_1 < |z| < R_2$</td></tr>
      <tr><td><b>Ổn định BIBO</b></td><td>ROC <b>chứa đường tròn đơn vị</b> $|z| = 1$</td></tr>
      <tr><td><b>Nhân quả + Ổn định</b></td><td>Mọi cực nằm trong $|z| = 1$ ($|p_k| < 1$)</td></tr>
    </table>`
  },
  {
    id: "it4172_fc_17", chapter: 3, category: "Công thức",
    frontTitle: "5 tính chất cốt lõi của biến đổi Z hai phía",
    frontBody: "Tóm tắt dịch thời gian, nhân $n$, đảo thời gian, tích chập và liên hệ với DTFT?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.85">
      <li><b>Dịch thời gian:</b> $x(n - k) \\leftrightarrow z^{-k}X(z)$ (giữ ROC, có thể đổi tại $0, \\infty$).</li>
      <li><b>Nhân với $n$:</b> $nx(n) \\leftrightarrow -z\\frac{dX(z)}{dz}$ (giữ ROC).</li>
      <li><b>Đảo thời gian:</b> $x(-n) \\leftrightarrow X(z^{-1})$ (ROC đảo $1/R_+ < |z| < 1/R_-$).</li>
      <li><b>Tích chập:</b> $x_1(n) * x_2(n) \\leftrightarrow X_1(z)X_2(z)$.</li>
      <li><b>Liên hệ DTFT:</b> $X(e^{j\\omega}) = X(z)\\big|_{z=e^{j\\omega}}$ nếu $|z| = 1 \\subset \\mathrm{ROC}$.</li>
    </ul>`
  },
  {
    id: "it4172_fc_18", chapter: 3, category: "Khái niệm",
    frontTitle: "Hai phương pháp tìm biến đổi Z ngược",
    frontBody: "Khi nào dùng khai triển phân thức hữu tỷ đơn giản, khi nào dùng chia đa thức (chuỗi lũy thừa)?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.85">
      <li><b>Phân thức hữu tỷ (PFE):</b> Tách $X(z)$ thành tổng $\\frac{A_k}{1 - p_k z^{-1}}$ rồi dựa vào ROC để quyết định chọn $A_k p_k^n u(n)$ (nếu ROC ngoài $|p_k|$) hay $-A_k p_k^n u(-n-1)$ (nếu ROC trong $|p_k|$). Cho công thức giải tích dạng đóng.</li>
      <li><b>Chuỗi lũy thừa (chia dài):</b> Nếu ROC ngoài ($|z| > R$) chia theo lũy thừa giảm $z^{-1}$; nếu ROC trong ($|z| < R$) chia theo lũy thừa tăng $z$. Thu được trực tiếp từng mẫu $x(n)$.</li>
    </ul>`
  },
  {
    id: "it4172_fc_19", chapter: 3, category: "Công thức",
    frontTitle: "Biến đổi Z một phía & giải phương trình sai phân",
    frontBody: "Tính chất trễ khác gì biến đổi Z hai phía và 2 thành phần đáp ứng $y(n)$ gồm những gì?",
    backHtml: `<p>$$\\mathcal{Z}_+\\{x(n - 1)\\} = z^{-1}X_+(z) + x(-1)$$</p>
      <p>$$\\mathcal{Z}_+\\{x(n - 2)\\} = z^{-2}X_+(z) + x(-2) + x(-1)z^{-1}$$</p>
      <p><b>Hai thành phần đáp ứng:</b></p>
      <ul style="margin:4px 0 0;padding-left:18px">
        <li><b>$y_{zs}(n)$ (trạng thái không):</b> điều kiện đầu bằng $0$, chỉ do đầu vào $x(n)$.</li>
        <li><b>$y_{zi}(n)$ (đầu vào không):</b> đầu vào bằng $0$, chỉ do điều kiện đầu $y(-1), y(-2), \\dots$</li>
      </ul>`
  },
  {
    id: "it4172_fc_20", chapter: 3, category: "Khái niệm",
    frontTitle: "Hàm truyền $H(z)$, cực–không & ghép nối hệ thống",
    frontBody: "Vai trò của điểm cực $p_k$, điểm không $z_r$ và công thức ghép nối tiếp / song song trên miền Z?",
    backHtml: `<p>$$H(z) = \\frac{Y(z)}{X(z)} = H_0\\frac{\\prod_{r=1}^{M}(z - z_r)}{\\prod_{k=1}^{N}(z - p_k)}$$</p>
      <ul style="margin:4px 0 0;padding-left:18px;line-height:1.8">
        <li><b>Nối tiếp (cascade):</b> $H(z) = H_1(z)H_2(z)$.</li>
        <li><b>Song song (parallel):</b> $H(z) = H_1(z) + H_2(z)$.</li>
        <li>ROC không bao giờ chứa điểm cực; điểm cực quyết định sự ổn định (với hệ nhân quả cần $|p_k| < 1$).</li>
      </ul>`
  },

  // Ch.4 (8 cards)
  {
    id: "it4172_fc_21", chapter: 4, category: "So sánh",
    frontTitle: "So sánh toàn diện bộ lọc số FIR vs IIR",
    frontBody: "So sánh phương trình sai phân, đáp ứng xung, tính ổn định, pha tuyến tính và bậc lọc?",
    backHtml: `<table class="fc-table">
      <tr><th>Tiêu chí</th><th>Bộ lọc FIR</th><th>Bộ lọc IIR</th></tr>
      <tr><td>Hồi tiếp</td><td>Không truy hồi</td><td>Có truy hồi</td></tr>
      <tr><td>Đáp ứng xung $h(n)$</td><td>Chiều dài hữu hạn ($N$ mẫu)</td><td>Chiều dài vô hạn</td></tr>
      <tr><td>Ổn định BIBO</td><td><b>Luôn ổn định</b></td><td>Cần mọi cực $|p_k| < 1$</td></tr>
      <tr><td>Pha tuyến tính</td><td>Đạt được <b>chính xác</b></td><td>Nói chung không đạt</td></tr>
      <tr><td>Bậc lọc (cùng chỉ tiêu)</td><td>Cao (tốn bộ nhớ, tính toán)</td><td>Thấp (hiệu quả hơn)</td></tr>
      <tr><td>Phương pháp thiết kế</td><td>Phương pháp cửa sổ, lấy mẫu tần số</td><td>Chuyển từ lọc tương tự (bất biến xung...)</td></tr>
    </table>`
  },
  {
    id: "it4172_fc_22", chapter: 4, category: "Công thức",
    frontTitle: "4 bộ lọc số lý tưởng & vì sao không thực hiện được?",
    frontBody: "Nêu quan hệ $h_{\\mathrm{HP}}$, $h_{\\mathrm{BS}}$ theo $h_{\\mathrm{LP}}$, $h_{\\mathrm{BP}}$ và lý do không khả thi vật lý?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li><b>LPF:</b> $h_{\\mathrm{LP}}(n) = \\frac{\\sin(\\omega_c n)}{\\pi n}$, $h_{\\mathrm{LP}}(0) = \\frac{\\omega_c}{\\pi}$.</li>
      <li><b>HPF:</b> $h_{\\mathrm{HP}}(n) = \\delta(n) - h_{\\mathrm{LP}}(n)$.</li>
      <li><b>BPF:</b> $h_{\\mathrm{BP}}(n) = \\frac{\\sin(\\omega_{c2}n) - \\sin(\\omega_{c1}n)}{\\pi n}$, $h_{\\mathrm{BP}}(0) = \\frac{\\omega_{c2} - \\omega_{c1}}{\\pi}$.</li>
      <li><b>BSF:</b> $h_{\\mathrm{BS}}(n) = \\delta(n) - h_{\\mathrm{BP}}(n)$.</li>
    </ul>
    <p style="margin-top:6px"><b>Không thực hiện được:</b> $h(n)$ dài vô hạn về cả $n < 0$ (không nhân quả) và có bước nhảy thẳng đứng ở tần số cắt.</p>`
  },
  {
    id: "it4172_fc_23", chapter: 4, category: "Công thức",
    frontTitle: "Thông số kỹ thuật của bộ lọc thực tế ($\\delta_1, \\delta_2, R_p, A_s$)",
    frontBody: "Ý nghĩa của 3 dải tần và công thức đổi giữa gợn sóng tuyệt đối $\\delta_1, \\delta_2$ với dB?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li>$[0, \\omega_p]$: dải thông (biên độ trong $[1-\\delta_1, 1+\\delta_1]$).</li>
      <li>$[\\omega_p, \\omega_s]$: dải quá độ (càng hẹp càng đòi hỏi bậc cao).</li>
      <li>$[\\omega_s, \\pi]$: dải chắn (biên độ $\\le \\delta_2$).</li>
    </ul>
    <p>$$R_p = -20\\log_{10}(1 - \\delta_1), \\qquad A_s = -20\\log_{10}(\\delta_2)$$</p>`
  },
  {
    id: "it4172_fc_24", chapter: 4, category: "Khái niệm",
    frontTitle: "Trễ nhóm $\\tau(\\omega)$ & ý nghĩa của pha tuyến tính",
    frontBody: "Định nghĩa trễ nhóm và tại sao bộ lọc cần pha tuyến tính?",
    backHtml: `<p>$$\\tau(\\omega) = -\\frac{d\\phi(\\omega)}{d\\omega}$$</p>
      <p>Khi đáp ứng pha có dạng tuyến tính $\\phi(\\omega) = \\beta - \\alpha\\omega$, trễ nhóm $\\tau(\\omega) = \\alpha = \\frac{N - 1}{2}$ là <b>hằng số</b>.</p>
      <p><b>Ý nghĩa:</b> Mọi thành phần tần số trong dải thông bị trễ đi cùng một số mẫu giống hệt nhau, do đó <b>không gây méo pha</b> dạng sóng tín hiệu.</p>`
  },
  {
    id: "it4172_fc_25", chapter: 4, category: "So sánh",
    frontTitle: "Bảng 4 loại bộ lọc FIR pha tuyến tính (Loại 1, 2, 3, 4)",
    frontBody: "Phân biệt đối xứng, tính chẵn/lẻ của $N$, điểm $0$ bắt buộc và loại lọc thiết kế được?",
    backHtml: `<table class="fc-table">
      <tr><th>Loại</th><th>Đối xứng</th><th>$N$</th><th>Điểm $0$ bắt buộc</th><th>LPF / HPF / BPF / BSF</th></tr>
      <tr><td><b>1</b></td><td>Đối xứng ($\\beta=0$)</td><td>Lẻ</td><td>Không</td><td>✓ / ✓ / ✓ / ✓</td></tr>
      <tr><td><b>2</b></td><td>Đối xứng ($\\beta=0$)</td><td>Chẵn</td><td>$H(\\pi) = 0$</td><td>✓ / × / ✓ / ×</td></tr>
      <tr><td><b>3</b></td><td>Phản ĐX ($\\beta=\\pm\\pi/2$)</td><td>Lẻ</td><td>$H(0) = H(\\pi) = 0$</td><td>× / × / ✓ / ×</td></tr>
      <tr><td><b>4</b></td><td>Phản ĐX ($\\beta=\\pm\\pi/2$)</td><td>Chẵn</td><td>$H(0) = 0$</td><td>× / ✓ / ✓ / ×</td></tr>
    </table>
    <p>Mọi loại đều có trễ nhóm $\\alpha = (N - 1)/2$. Riêng Loại 3 luôn có mẫu giữa $h((N-1)/2) = 0$.</p>`
  },
  {
    id: "it4172_fc_26", chapter: 4, category: "So sánh",
    frontTitle: "Bảng thông số 5 hàm cửa sổ thiết kế FIR",
    frontBody: "So sánh bề rộng búp chính $\\Delta\\Omega$, mức búp phụ $\\lambda_R$, bề rộng dải quá độ và $A_s$ đạt được?",
    backHtml: `<table class="fc-table">
      <tr><th>Cửa sổ</th><th>$\\Delta\\Omega$ (búp chính)</th><th>$\\lambda_R$</th><th>Dải quá độ</th><th>$A_s$</th></tr>
      <tr><td><b>Chữ nhật</b></td><td>$4\\pi/M$</td><td>$-13\\,\\text{dB}$</td><td>$1.8\\pi/M$</td><td>$21\\,\\text{dB}$</td></tr>
      <tr><td><b>Bartlett</b></td><td>$8\\pi/M$</td><td>$-26\\,\\text{dB}$</td><td>$6.1\\pi/M$</td><td>$25\\,\\text{dB}$</td></tr>
      <tr><td><b>Hanning</b></td><td>$8\\pi/M$</td><td>$-32\\,\\text{dB}$</td><td>$6.2\\pi/M$</td><td>$44\\,\\text{dB}$</td></tr>
      <tr><td><b>Hamming</b></td><td>$8\\pi/M$</td><td>$-43\\,\\text{dB}$</td><td>$6.6\\pi/M$</td><td>$53\\,\\text{dB}$</td></tr>
      <tr><td><b>Blackman</b></td><td>$12\\pi/M$</td><td>$-57\\,\\text{dB}$</td><td>$11\\pi/M$</td><td>$74\\,\\text{dB}$</td></tr>
    </table>
    <p><b>Đánh đổi:</b> Búp chính càng hẹp thì $\\lambda_R$ càng kém. <b>Hamming</b> cân bằng tốt nên phổ biến nhất.</p>`
  },
  {
    id: "it4172_fc_27", chapter: 4, category: "Công thức",
    frontTitle: "Thiết kế bộ lọc IIR bằng phương pháp bất biến xung",
    frontBody: "Ánh xạ từ điểm cực tương tự $s_{pk}$ sang điểm cực số $z_{pk}$ và ưu/nhược điểm?",
    backHtml: `<p>$$H(s) = \\sum_{k=1}^{N}\\frac{A_k}{s - s_{pk}} \\implies H(z) = \\sum_{k=1}^{N}\\frac{A_k}{1 - e^{s_{pk}T_s}z^{-1}}$$</p>
      <p><b>Ánh xạ cực:</b> $z_{pk} = e^{s_{pk}T_s}$ nên $\\mathrm{Re}(s_{pk}) < 0 \\implies |z_{pk}| < 1$ (bảo toàn tính ổn định).</p>
      <p><b>Nhược điểm:</b> Có thể bị <b>chồng phổ</b> nếu bộ lọc tương tự chưa suy giảm đủ nhỏ với $\\Omega > \\pi/T_s$.</p>`
  },
  {
    id: "it4172_fc_28", chapter: 4, category: "So sánh",
    frontTitle: "So sánh bộ lọc tương tự Butterworth vs Chebyshev I vs II",
    frontBody: "Đặc điểm gợn sóng ở dải thông và dải chắn của ba họ bộ lọc tương tự phổ biến?",
    backHtml: `<table class="fc-table">
      <tr><th>Họ bộ lọc</th><th>Dải thông</th><th>Dải chắn</th></tr>
      <tr><td><b>Butterworth</b></td><td>Giảm đơn điệu (phẳng cực đại)</td><td>Giảm đơn điệu</td></tr>
      <tr><td><b>Chebyshev loại I</b></td><td><b>Có gợn sóng</b></td><td>Giảm đơn điệu</td></tr>
      <tr><td><b>Chebyshev loại II</b></td><td>Giảm đơn điệu</td><td><b>Có gợn sóng</b></td></tr>
    </table>
    <p>Bậc lọc $n$ càng lớn, đặc tuyến càng gần bộ lọc lý tưởng. Với cùng bậc $n$, Chebyshev cho dải quá độ hẹp hơn Butterworth.</p>`
  },

  // Ch.5 (4 cards)
  {
    id: "it4172_fc_29", chapter: 5, category: "Khái niệm",
    frontTitle: "Kiến trúc MIMO-OFDM 2×2 & vai trò của IFFT, CP, FFT",
    frontBody: "Luồng xử lý số chính ở phía phát và phía thu trong hệ thống MIMO-OFDM?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li><b>Phía phát:</b> Điều chế QAM → Tách lớp chẵn/lẻ (2 ăng-ten) → S/P → Chèn pilot → <b>IFFT</b> (tần số → thời gian) → P/S → <b>Chèn CP</b> ($N_G$ mẫu cuối gắn lên đầu).</li>
      <li><b>Vai trò CP:</b> Chống nhiễu liên ký hiệu (ISI) và giữ tính trực giao giữa các sóng mang con.</li>
      <li><b>Phía thu:</b> Bỏ CP → S/P → <b>FFT</b> (thời gian → tần số) → Ước lượng kênh (LS + DNN) → Cân bằng → Giải ánh xạ &amp; giải điều chế.</li>
    </ul>`
  },
  {
    id: "it4172_fc_30", chapter: 5, category: "Khái niệm",
    frontTitle: "Mô hình kênh 5G TDL-A & ảnh hưởng tần số Doppler",
    frontBody: "Sự khác nhau giữa hai kịch bản $f_D = 36\\,\\text{Hz}$ và $f_D = 200\\,\\text{Hz}$ trong mô phỏng Ch.5?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li>Kênh đa đường TDL-A thay đổi theo thời gian, chọn lọc tần số, mô phỏng bằng phương pháp Monte-Carlo với $L$ đường và $M$ hàm điều hòa.</li>
      <li><b>$f_D = 36\\,\\text{Hz}$ (di chuyển chậm):</b> bố trí pilot thưa hơn ($D_t = 4, D_f = 2$).</li>
      <li><b>$f_D = 200\\,\\text{Hz}$ (di chuyển nhanh):</b> kênh biến thiên nhanh nên phải chèn pilot dày hơn ($D_t = D_f = 2$), nhưng MSE vẫn cao hơn kịch bản 1.</li>
    </ul>`
  },
  {
    id: "it4172_fc_31", chapter: 5, category: "So sánh",
    frontTitle: "So sánh 3 bộ ước lượng kênh: LS vs LMMSE vs DNN-Aided",
    frontBody: "Ưu điểm, hạn chế và mức độ phụ thuộc vào thống kê kênh của từng phương pháp?",
    backHtml: `<table class="fc-table">
      <tr><th>Phương pháp</th><th>Cần thống kê kênh?</th><th>Độ phức tạp</th><th>Hiệu năng MSE</th></tr>
      <tr><td><b>LS</b></td><td>Không</td><td>Thấp nhất</td><td>Kém nhất (bỏ qua nhiễu)</td></tr>
      <tr><td><b>LMMSE</b></td><td>Có ($\\mathbf{R}_{\\mathbf{hh}}$, $\\sigma_w^2$)</td><td>Cao</td><td>Tốt; vượt DNN khi SNR &gt; 13 dB</td></tr>
      <tr><td><b>DNN-Aided</b></td><td>Học từ dữ liệu mẫu</td><td>Trung bình (suy luận nhanh)</td><td>Tốt nhất ở SNR thấp &amp; trung bình</td></tr>
    </table>`
  },
  {
    id: "it4172_fc_32", chapter: 5, category: "Khái niệm",
    frontTitle: "Thiết kế mạng DNN-1 / DNN-2 & kết luận mô phỏng",
    frontBody: "Vì sao lớp vào/ra có 8 nút? Tăng từ 16 lên 32 nút ẩn có cải thiện rõ rệt không?",
    backHtml: `<ul style="margin:0;padding-left:18px;line-height:1.8">
      <li>MIMO $2\\times 2$ có $4$ kênh truyền phức; tách mỗi kênh thành <b>phần thực và phần ảo</b> nên đầu vào và đầu ra có $4\\times 2 = 8$ nút.</li>
      <li>Cả hai mạng có 3 lớp ẩn dùng hàm kích hoạt <b>tanh</b>: DNN-1 ($8-16-16-16-8$), DNN-2 ($8-32-32-32-8$), tối ưu MSE bằng Levenberg-Marquardt.</li>
      <li><b>Kết luận mô phỏng:</b> DNN-2 chỉ khác DNN-1 rất nhỏ (phức tạp hơn không nhất thiết chính xác hơn). Trên SNR $13\\,\\text{dB}$, LMMSE tốt hơn DNN. Chênh lệch BER giữa các phương pháp nhỏ do hàm mất mát tối ưu MSE chứ không tối ưu trực tiếp BER.</li>
    </ul>`
  }
];
