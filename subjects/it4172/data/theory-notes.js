window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

window.STUDY_HUB_IT4172_DATA.theoryNotes = [
  {
    chapter: 1,
    slide: "Ch.1 · Bài 1–6",
    title: "Tín hiệu và hệ thống rời rạc",
    summary: "Chuyển đổi tương tự – số (lấy mẫu Nyquist, lượng tử hóa SQNR), các tín hiệu rời rạc cơ bản, phân loại năng lượng/công suất, hệ LTI và tổng chập, nhân quả/ổn định BIBO, và cấu trúc thực hiện FIR/IIR từ phương trình sai phân.",
    sections: [
      {
        heading: "1. Chuyển đổi tương tự – số (ADC) & Định lý lấy mẫu",
        bodyHtml: `<div class="th-def"><b>Định nghĩa:</b> Tín hiệu số $x_q(n)$ rời rạc cả về thời gian lẫn biên độ, thu được từ tín hiệu tương tự $x_a(t)$ qua 3 bước của ADC: <b>lấy mẫu</b>, <b>lượng tử hóa</b> và <b>mã hóa</b>.</div>
<div class="th-thm"><b>Định lý lấy mẫu Nyquist:</b> Để khôi phục chính xác tín hiệu băng hạn $F_{\\max}$ mà không chồng phổ (aliasing), tần số lấy mẫu phải thỏa $F_s \\ge 2F_{\\max}$. Tần số chuẩn hóa $f = F/F_s$ và $\\omega = 2\\pi f = \\Omega T_s$ nằm trong $[-1/2, 1/2]$ và $[-\\pi, \\pi]$.</div>
<div class="th-note"><b>Lượng tử hóa đều ($b$ bit, $L = 2^b$ mức):</b> Bước lượng tử $\\Delta = (x_{\\max} - x_{\\min})/(L - 1)$, sai số làm tròn $|e_q(n)| \\le \\Delta/2$, công suất nhiễu $P_q = \\Delta^2/12$. Với tín hiệu sin đủ thang: $\\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$ (mỗi bit thêm tăng xấp xỉ $6\\,\\text{dB}$).</div>`
      },
      {
        heading: "2. Tín hiệu rời rạc cơ bản, năng lượng và công suất",
        bodyHtml: `<p>Các dãy nền tảng gồm xung đơn vị $\\delta(n)$, bước nhảy đơn vị $u(n)$, dãy chữ nhật $\\mathrm{rect}_N(n) = u(n) - u(n - N)$ và hàm mũ $a^n u(n)$. Mọi tín hiệu đều phân tích được thành tổng các xung dịch: $x(n) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - k)$.</p>
<div class="th-def"><b>Chẵn, lẻ và tuần hoàn:</b> $x_e(n) = \\frac{x(n) + x(-n)}{2}$ và $x_o(n) = \\frac{x(n) - x(-n)}{2}$. Dãy $\\cos(2\\pi f_0 n)$ tuần hoàn khi và chỉ khi $f_0 = k/N$ là số hữu tỉ.</div>`,
        visual: {
          kind: "table",
          headers: ["Loại tín hiệu", "Biểu thức chính", "Điều kiện", "Đại lượng còn lại"],
          rows: [
            ["Năng lượng", "$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2$", "$0 < E < \\infty$", "$P = 0$"],
            ["Công suất", "$P = \\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N} |x(n)|^2$", "$0 < P < \\infty$", "$E = \\infty$"]
          ],
          caption: "Phân biệt tín hiệu năng lượng và tín hiệu công suất"
        }
      },
      {
        heading: "3. Hệ LTI, tổng chập, nhân quả & ổn định BIBO",
        bodyHtml: `<div class="th-thm"><b>Đáp ứng xung và tổng chập:</b> Hệ thống vừa tuyến tính vừa bất biến theo thời gian (LTI) được xác định hoàn toàn bởi đáp ứng xung $h(n) = T[\\delta(n)]$:
$$y(n) = x(n) * h(n) = \\sum_{k=-\\infty}^{\\infty} x(k)h(n - k) = \\sum_{k=-\\infty}^{\\infty} h(k)x(n - k)$$</div>
<div class="th-note"><b>Kiểm tra nhanh tổng chập:</b> Chiều dài $y$ bằng chiều dài $x$ cộng chiều dài $h$ trừ $1$; chỉ số đầu bằng tổng hai chỉ số đầu; tổng giá trị các mẫu $\\sum y(n) = \\bigl(\\sum x(n)\\bigr)\\bigl(\\sum h(n)\\bigr)$.</div>
<ul>
  <li><b>Nhân quả (LTI):</b> $h(n) = 0$ với mọi $n < 0$ (đầu ra không phụ thuộc mẫu tương lai).</li>
  <li><b>Ổn định BIBO (LTI):</b> $\\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$. Hệ FIR luôn ổn định; $h(n) = a^n u(n)$ ổn định khi $|a| < 1$.</li>
</ul>`
      },
      {
        heading: "4. Phương trình sai phân & sơ đồ thực hiện",
        bodyHtml: `<p>Hệ thống LTI rời rạc mô tả bởi phương trình sai phân tuyến tính hệ số hằng (chuẩn hóa $a_0 = 1$):</p>
$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{k=0}^{M} b_k x(n - k)$$
<p>Với $N = 0$ là hệ FIR không truy hồi; với $N > 0$ là hệ IIR có truy hồi.</p>`,
        visual: {
          kind: "table",
          headers: ["Cấu trúc", "Thứ tự xử lý", "Số khối trễ $D$", "Hệ số hồi tiếp"],
          rows: [
            ["Trực tiếp I", "Không truy hồi ($b_k$) trước, truy hồi ($a_k$) sau", "$M + N$", "$-a_k / a_0$"],
            ["Trực tiếp II (chuẩn tắc)", "Truy hồi ($a_k$) trước, không truy hồi ($b_k$) sau", "$\\max(M, N)$", "$-a_k / a_0$"]
          ],
          caption: "So sánh cấu trúc thực hiện hệ thống IIR"
        }
      }
    ],
    examTraps: [
      "Kết hợp dịch và đảo trục <b>không giao hoán</b>: trễ $k$ rồi đảo cho $x(-n - k)$, còn đảo rồi trễ $k$ cho $x(-n + k)$.",
      "Hệ thống $y(n) = nx(n)$ là <b>tuyến tính</b> nhưng <b>không bất biến</b> theo thời gian.",
      "Trong sơ đồ khối trực tiếp I/II, phải chuyển các số hạng $y(n - k)$ sang vế phải nên hệ số hồi tiếp mang dấu <b>âm</b> ($-a_k/a_0$).",
      "Với $u(n)$, năng lượng $E = \\infty$ nhưng công suất $P = 1/2$ nên $u(n)$ là <b>tín hiệu công suất</b>."
    ]
  },
  {
    chapter: 2,
    slide: "Ch.2 · Bài 14–16",
    title: "Phép biến đổi Fourier (CTFS, CTFT, DTFT, DFT & FFT)",
    summary: "Phân tích phổ tín hiệu liên tục (chuỗi và biến đổi Fourier), tín hiệu rời rạc (DTFT, DFT, thuật toán FFT cánh bướm radix-2), định lý Parseval và phân tích hệ thống LTI trên miền tần số.",
    sections: [
      {
        heading: "1. Bảng so sánh 4 phép biến đổi Fourier",
        bodyHtml: `<div class="th-def"><b>Quy luật đối ngẫu:</b> Tín hiệu <b>rời rạc</b> ở miền này luôn ứng với phổ <b>tuần hoàn</b> ở miền kia; tín hiệu <b>liên tục</b> ứng với phổ <b>không tuần hoàn</b>.</div>`,
        visual: {
          kind: "table",
          headers: ["Công cụ", "Miền thời gian", "Công thức thuận", "Đặc điểm phổ"],
          rows: [
            ["CTFS", "Liên tục, tuần hoàn ($T_p$)", "$c_k = \\frac{1}{T_p}\\int_{T_p} x(t)e^{-j2\\pi kF_0 t}\\,dt$", "Phổ vạch rời rạc, cách nhau $F_0 = 1/T_p$"],
            ["CTFT", "Liên tục, không tuần hoàn", "$X(F) = \\int_{-\\infty}^{\\infty} x(t)e^{-j2\\pi Ft}\\,dt$", "Liên tục, không tuần hoàn"],
            ["DTFT", "Rời rạc, không tuần hoàn", "$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}$", "Liên tục, tuần hoàn chu kỳ $2\\pi$"],
            ["DFT / FFT", "Rời rạc, hữu hạn $N$ mẫu", "$X(k) = \\sum_{n=0}^{N-1} x(n)W_N^{kn}$", "Rời rạc $N$ điểm tại $\\omega_k = 2\\pi k/N$"]
          ],
          caption: "Tổng hợp 4 công cụ phân tích phổ trong Chương 2"
        }
      },
      {
        heading: "2. Xung chữ nhật & mối liên hệ thời gian – tần số",
        bodyHtml: `<div class="th-note"><b>Xung chữ nhật biên độ $A$, độ rộng $\\tau$:</b> Với xung đơn, $X(F) = A\\tau\\frac{\\sin(\\pi F\\tau)}{\\pi F\\tau}$ (đỉnh $A\\tau$ tại $F = 0$, qua $0$ tại $F = \\pm m/\\tau$). Với xung tuần hoàn chu kỳ $T_p$, $c_k = \\frac{1}{T_p}X(kF_0)$. Khi giảm $\\tau$, đỉnh phổ giảm và búp chính <b>giãn rộng</b> về phía tần số cao.</div>
<p><b>3 điều kiện Dirichlet</b> để tồn tại chuỗi Fourier trong 1 chu kỳ: khả tích tuyệt đối, hữu hạn cực trị và hữu hạn điểm gián đoạn. Với tín hiệu thực, biên độ đối xứng chẵn và pha đối xứng lẻ.</p>`
      },
      {
        heading: "3. DTFT, DFT, Zero-padding và thuật toán FFT",
        bodyHtml: `<div class="th-thm"><b>Định lý Parseval & tính chất DTFT:</b>
$$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2\\,d\\omega$$
Phép trễ $x(n - n_0) \\leftrightarrow e^{-j\\omega n_0}X(e^{j\\omega})$ giữ nguyên biên độ và dịch pha $-\\omega n_0$. Tích chập miền thời gian tương ứng phép nhân miền tần số.</div>
<p><b>Thuật toán DIT-FFT ($N = 2^M$):</b> Tách dãy $x(n)$ thành mẫu chẵn và lẻ rồi ghép theo công thức cánh bướm:</p>
$$X(k) = X_0(k) + W_N^k X_1(k), \\qquad X\\!\\left(k + \\frac{N}{2}\\right) = X_0(k) - W_N^k X_1(k)$$
<p>Độ phức tạp giảm từ $N^2$ phép nhân phức (tính trực tiếp DFT) xuống còn $O(N\\log_2 N)$.</p>`
      },
      {
        heading: "4. Đáp ứng tần số của hệ LTI rời rạc",
        bodyHtml: `<p>Thay $z = e^{j\\omega}$ (hoặc thay trễ $k$ mẫu bằng $e^{-j\\omega k}$ trong phương trình sai phân) để thu được $H(e^{j\\omega}) = |H(\\omega)|e^{j\\theta(\\omega)}$. Với đầu vào là tổng các thành phần lượng giác:</p>
$$y(n) = \\sum_{i=1}^{L} A_i |H(\\omega_i)|\\cos\\bigl(\\omega_i n + \\varphi_i + \\theta(\\omega_i)\\bigr)$$
<div class="th-note">Hệ số hằng số $C$ tương ứng $\\omega = 0$ cho đầu ra $C \\cdot H(0)$; dãy $(-1)^n = \\cos(\\pi n)$ tương ứng $\\omega = \\pi$.</div>`
      }
    ],
    examTraps: [
      "Biến đổi ngược <b>IDTFT</b> và <b>IDFT</b> luôn dùng số mũ <b>dương</b> ($e^{+j\\omega n}$ và $e^{+j2\\pi nk/N}$), tránh chép nhầm dấu trừ từ slide gốc.",
      "Thêm số $0$ vào cuối dãy (zero-padding) <b>không làm thay đổi đường cong DTFT gốc</b>, chỉ lấy mẫu dày hơn trên đường cong đó.",
      "Phép trễ $x(n - n_0)$ làm dịch pha thêm <b>$-\\omega n_0$</b> (dấu trừ), không phải $+\\omega n_0$.",
      "Trong FFT $N = 4$, nhánh ghép $X(1)$ và $X(3)$ phải dùng $X_0(1)$ và $X_1(1)$, không phải $X_0(0)$ và $X_1(0)$."
    ]
  },
  {
    chapter: 3,
    slide: "Ch.3 · Bài 7–13",
    title: "Phép biến đổi Z & Hệ thống trên miền Z",
    summary: "Định nghĩa biến đổi Z hai phía, miền hội tụ ROC (tiêu chuẩn Cauchy), tính chất hai phía, hai phương pháp biến đổi Z ngược, hàm truyền H(z), khảo sát nhân quả/ổn định và biến đổi Z một phía giải phương trình sai phân.",
    sections: [
      {
        heading: "1. Biến đổi Z hai phía & miền hội tụ (ROC)",
        bodyHtml: `<div class="th-def"><b>Định nghĩa:</b> Biến đổi Z hai phía của $x(n)$ là chuỗi lũy thừa $X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)z^{-n}$. Miền hội tụ (ROC) là tập các giá trị phức $z$ để chuỗi hội tụ.</div>
<div class="th-note"><b>Tiêu chuẩn Cauchy:</b> Phần nhân quả ($n \\ge 0$) hội tụ khi $|z| > R_{x-}$ với $R_{x-} = \\lim_{n\\to\\infty}|x(n)|^{1/n}$; phần phản nhân quả ($n < 0$) hội tụ khi $|z| < R_{x+}$ với $R_{x+} = 1/\\lim_{n\\to\\infty}|x(-n)|^{1/n}$. ROC là hình vành khăn $R_{x-} < |z| < R_{x+}$ và <b>không bao giờ chứa điểm cực</b>.</div>`,
        visual: {
          kind: "table",
          headers: ["Trường hợp", "Đặc điểm ROC trên mặt phẳng Z", "Ví dụ điển hình"],
          rows: [
            ["Dãy hữu hạn", "Toàn bộ $\\mathbb{C}$ (có thể trừ $0$ hoặc $\\infty$)", "$\\delta(n) + 2\\delta(n - 1)$"],
            ["Nhân quả ($n \\ge 0$)", "Ngoài đường tròn $|z| > |p_{\\max}|$", "$a^n u(n) \\leftrightarrow \\frac{1}{1 - az^{-1}}$, $|z| > |a|$"],
            ["Phản nhân quả ($n < 0$)", "Trong đường tròn $|z| < |p_{\\min}|$", "$-a^n u(-n - 1) \\leftrightarrow \\frac{1}{1 - az^{-1}}$, $|z| < |a|$"],
            ["Ổn định BIBO", "Chứa đường tròn đơn vị $|z| = 1$", "Khi có thể tính DTFT $X(e^{j\\omega}) = X(z)|_{z=e^{j\\omega}}$"]
          ],
          caption: "Phân loại miền hội tụ ROC và điều kiện ổn định"
        }
      },
      {
        heading: "2. Tính chất biến đổi Z & biến đổi Z ngược",
        bodyHtml: `<ul>
  <li><b>Dịch thời gian:</b> $x(n - k) \\leftrightarrow z^{-k}X(z)$. <b>Tích chập:</b> $x_1(n) * x_2(n) \\leftrightarrow X_1(z)X_2(z)$.</li>
  <li><b>Nhân với $n$:</b> $nx(n) \\leftrightarrow -z\\frac{dX(z)}{dz}$. <b>Đảo thời gian:</b> $x(-n) \\leftrightarrow X(z^{-1})$ (ROC đảo nghịch).</li>
  <li><b>Biến đổi Z ngược:</b> Dùng <i>phân thức hữu tỷ đơn giản</i> để thu công thức dạng đóng (chọn nhân quả hay phản nhân quả dựa theo ROC), hoặc dùng <i>chia đa thức lũy thừa</i> để thu từng mẫu $x(n)$.</li>
</ul>`
      },
      {
        heading: "3. Hàm truyền đạt H(z), cực–không & tính ổn định",
        bodyHtml: `<div class="th-thm"><b>Định lý nhân quả & ổn định:</b> Hệ LTI rời rạc có hàm truyền:
$$H(z) = \\frac{Y(z)}{X(z)} = H_0\\frac{\\prod(z - z_r)}{\\prod(z - p_k)}$$
Hệ vừa <b>nhân quả</b> vừa <b>ổn định BIBO</b> khi và chỉ khi <b>tất cả các điểm cực</b> đều nằm nghiêm ngặt bên trong đường tròn đơn vị ($|p_k| < 1$).</div>
<p>Ghép nối tiếp hai hệ: $H(z) = H_1(z)H_2(z)$. Ghép song song hai hệ: $H(z) = H_1(z) + H_2(z)$.</p>`
      },
      {
        heading: "4. Biến đổi Z một phía & giải phương trình sai phân",
        bodyHtml: `<div class="th-def"><b>Tính chất trễ khác biệt:</b> Biến đổi Z một phía chỉ xét $n \\ge 0$, nên khi dịch phải sẽ xuất hiện các giá trị điều kiện đầu:
$$\\mathcal{Z}_+\\{x(n - 1)\\} = z^{-1}X_+(z) + x(-1), \\qquad \\mathcal{Z}_+\\{x(n - 2)\\} = z^{-2}X_+(z) + x(-2) + x(-1)z^{-1}$$</div>
<p>Nghiệm toàn phần của phương trình sai phân tách thành hai phần: $y(n) = y_{zs}(n) + y_{zi}(n)$, trong đó $y_{zs}(n)$ là <b>đáp ứng trạng thái không</b> (điều kiện đầu bằng $0$) và $y_{zi}(n)$ là <b>đáp ứng đầu vào không</b> (đầu vào bằng $0$).</p>`
      }
    ],
    examTraps: [
      "Cùng một biểu thức $X(z) = \\frac{1}{1 - az^{-1}}$ có thể tương ứng <b>hai tín hiệu khác nhau</b>; thiếu ROC là mất điểm hoặc chọn sai tín hiệu.",
      "Điểm cực nằm <b>trên</b> đường tròn đơn vị ($|p_k| = 1$) không làm hệ ổn định BIBO vì ROC không chứa đường tròn đơn vị.",
      "Trong biến đổi Z một phía của $x(n - 2)$, thứ tự đúng là $z^{-2}X_+(z) + x(-2) + x(-1)z^{-1}$ (mẫu $-2$ gắn $z^0$, mẫu $-1$ gắn $z^{-1}$).",
      "Khi chia dài để tìm biến đổi Z ngược: ROC ngoài ($|z| > R$) chia theo lũy thừa giảm của $z$ (dãy $z^{-1}$), ROC trong ($|z| < R$) chia theo lũy thừa tăng của $z$."
    ]
  },
  {
    chapter: 4,
    slide: "Ch.4 · Bài 17–22",
    title: "Bộ lọc số FIR & IIR",
    summary: "Phân biệt FIR/IIR, nguyên lý lọc và 4 bộ lọc lý tưởng, tiêu chuẩn bộ lọc thực tế, điều kiện trễ nhóm hằng số và 4 loại FIR pha tuyến tính, thiết kế FIR bằng cửa sổ, thiết kế IIR bằng phương pháp bất biến xung từ Butterworth/Chebyshev.",
    sections: [
      {
        heading: "1. So sánh bộ lọc FIR và bộ lọc IIR",
        bodyHtml: `<div class="th-def"><b>Nguyên lý bộ lọc số:</b> Điều chỉnh biên độ từng thành phần tần số thông qua $|H(e^{j\\omega})|$ và làm suy giảm về gần $0$ tại các dải tần không mong muốn.</div>`,
        visual: {
          kind: "table",
          headers: ["Tiêu chí", "Bộ lọc FIR", "Bộ lọc IIR"],
          rows: [
            ["Cấu trúc", "Không truy hồi, $h(n)$ hữu hạn", "Có truy hồi, $h(n)$ vô hạn"],
            ["Tính nhân quả & ổn định", "Luôn nhân quả và luôn ổn định BIBO", "Nhân quả; cần mọi cực $|p_k| < 1$ để ổn định"],
            ["Pha tuyến tính", "Đạt được chính xác (đối xứng / phản đối xứng)", "Không đạt pha tuyến tính chính xác"],
            ["Bậc lọc cùng chỉ tiêu", "Cao hơn nhiều", "Thấp hơn, tiết kiệm tính toán"],
            ["Phương pháp thiết kế", "Cửa sổ (Chữ nhật, Hamming, Blackman...)", "Chuyển từ lọc tương tự (bất biến xung...)"]
          ],
          caption: "Bảng đối chiếu đặc điểm bộ lọc FIR và IIR"
        }
      },
      {
        heading: "2. Bộ lọc lý tưởng và tiêu chuẩn bộ lọc thực tế",
        bodyHtml: `<p>Bốn bộ lọc lý tưởng (LPF, HPF, BPF, BSF) đều có đáp ứng xung dạng $\\mathrm{sinc}$ kéo dài vô hạn về cả $n < 0$ nên <b>không nhân quả</b> và không thể thực hiện vật lý. Liên hệ nhanh: $h_{\\mathrm{HP}}(n) = \\delta(n) - h_{\\mathrm{LP}}(n)$ và $h_{\\mathrm{BS}}(n) = \\delta(n) - h_{\\mathrm{BP}}(n)$.</p>
<div class="th-note"><b>Thông số bộ lọc thực tế:</b> Gồm dải thông $[0, \\omega_p]$ với gợn $\\delta_1$, dải quá độ $[\\omega_p, \\omega_s]$, và dải chắn $[\\omega_s, \\pi]$ với gợn $\\delta_2$. Quy đổi dB: $R_p = -20\\log_{10}(1 - \\delta_1)$ và $A_s = -20\\log_{10}(\\delta_2)$.</div>`
      },
      {
        heading: "3. 4 loại bộ lọc FIR pha tuyến tính",
        bodyHtml: `<div class="th-thm"><b>Điều kiện trễ nhóm hằng số:</b> Khi đáp ứng pha có dạng tuyến tính $\\phi(\\omega) = \\beta - \\alpha\\omega$, trễ nhóm là hằng số nên tín hiệu không bị méo pha:
$$\\tau(\\omega) = -\\frac{d\\phi}{d\\omega} = \\alpha = \\frac{N - 1}{2}$$</div>`,
        visual: {
          kind: "table",
          headers: ["Loại", "Tính đối xứng & N", "Pha β", "Điểm 0 bắt buộc", "Ứng dụng phù hợp"],
          rows: [
            ["Loại 1", "Đối xứng, $N$ lẻ", "$0$", "Không có", "Mọi bộ lọc (LPF, HPF, BPF, BSF)"],
            ["Loại 2", "Đối xứng, $N$ chẵn", "$0$", "$H(\\pi) = 0$", "LPF, BPF (không dùng cho HPF, BSF)"],
            ["Loại 3", "Phản đối xứng, $N$ lẻ", "$\\pm\\pi/2$", "$H(0) = H(\\pi) = 0$", "Chỉ phù hợp BPF (mẫu giữa bằng $0$)"],
            ["Loại 4", "Phản đối xứng, $N$ chẵn", "$\\pm\\pi/2$", "$H(0) = 0$", "HPF, BPF (không dùng cho LPF, BSF)"]
          ],
          caption: "Phân loại 4 bộ lọc FIR pha tuyến tính"
        }
      },
      {
        heading: "4. Thiết kế FIR bằng phương pháp cửa sổ",
        bodyHtml: `<p>Nhân đáp ứng xung lý tưởng có trễ $h_d(n)$ (với $\\alpha = (M - 1)/2$) với hàm cửa sổ $w(n)$ dài $M$: $h(n) = h_d(n)w(n)$. Trên miền tần số, phổ thu được là tích chập $H(e^{j\\omega}) = \\frac{1}{2\\pi}(H_d * W)$: <b>bề rộng búp chính</b> quyết định dải quá độ, còn <b>mức búp phụ</b> quyết định gợn sóng và suy giảm dải chắn $A_s$.</p>`,
        visual: {
          kind: "table",
          headers: ["Cửa sổ", "Bề rộng búp chính ΔΩ", "Tỷ số búp phụ λR", "Dải quá độ chính xác", "As đạt được"],
          rows: [
            ["Chữ nhật", "$4\\pi/M$", "$-13\\,\\text{dB}$", "$1.8\\pi/M$", "$21\\,\\text{dB}$"],
            ["Bartlett (tam giác)", "$8\\pi/M$", "$-26\\,\\text{dB}$", "$6.1\\pi/M$", "$25\\,\\text{dB}$"],
            ["Hanning", "$8\\pi/M$", "$-32\\,\\text{dB}$", "$6.2\\pi/M$", "$44\\,\\text{dB}$"],
            ["Hamming", "$8\\pi/M$", "$-43\\,\\text{dB}$", "$6.6\\pi/M$", "$53\\,\\text{dB}$"],
            ["Blackman", "$12\\pi/M$", "$-57\\,\\text{dB}$", "$11\\pi/M$", "$74\\,\\text{dB}$"]
          ],
          caption: "So sánh thông số các hàm cửa sổ thiết kế FIR"
        }
      },
      {
        heading: "5. Thiết kế bộ lọc IIR (Bất biến xung & lọc tương tự)",
        bodyHtml: `<p>Quy trình phổ biến: thiết kế bộ lọc tương tự thông thấp $H(s)$ → biến đổi $s \\to z$ → biến đổi dải tần $z \\to z$. Với <b>phương pháp bất biến xung</b>, lấy mẫu $h_a(t)$ theo chu kỳ $T_s$ tạo ánh xạ điểm cực $z_{pk} = e^{s_{pk}T_s}$ (giữ nguyên tính ổn định vì $\\mathrm{Re}(s_{pk}) < 0 \\implies |z_{pk}| < 1$).</p>
<ul>
  <li><b>Butterworth:</b> $|H(\\omega)| = 1/\\sqrt{1 + \\omega^{2n}}$, giảm đơn điệu ở cả dải thông và dải chắn.</li>
  <li><b>Chebyshev loại I:</b> Gợn sóng ở dải thông, giảm đơn điệu ở dải chắn.</li>
  <li><b>Chebyshev loại II:</b> Giảm đơn điệu ở dải thông, gợn sóng ở dải chắn.</li>
</ul>`
      }
    ],
    examTraps: [
      "Không chọn <b>FIR Loại 2</b> để thiết kế lọc thông cao (HPF) hay chắn dải (BSF) vì luôn có điểm không bắt buộc tại $\\omega = \\pi$.",
      "Trong thiết kế FIR cửa sổ, <b>tăng chiều dài $M$</b> chỉ làm hẹp dải quá độ (búp chính hẹp hơn), <b>không cải thiện độ suy giảm dải chắn $A_s$</b> (phụ thuộc loại cửa sổ).",
      "Trong lọc tương tự, năng lượng bằng <b>bình phương chuẩn bậc 2</b> ($E = \\|x(t)\\|_2^2$), không phải ngược lại.",
      "Phương pháp <b>bất biến xung</b> có thể gây chồng phổ nếu đáp ứng tần số của bộ lọc tương tự chưa suy giảm đủ nhỏ với $\\Omega > \\pi/T_s$."
    ]
  },
  {
    chapter: 5,
    slide: "Ch.5 · Ứng dụng 5G",
    title: "Ứng dụng XLTH số trong MIMO-OFDM & DNN",
    summary: "Kiến trúc hệ thống truyền dẫn đa ăng-ten MIMO-OFDM 2×2 (IFFT, FFT, Cyclic Prefix), mô hình kênh 5G TDL-A theo Monte-Carlo, so sánh ước lượng kênh truyền thống (LS, LMMSE) với mạng nơ-ron sâu DNN-Aided và đánh giá MSE/BER theo SNR.",
    sections: [
      {
        heading: "1. Hệ thống MIMO-OFDM 2×2 & vai trò của IFFT/FFT/CP",
        bodyHtml: `<div class="th-def"><b>Phía phát:</b> Ánh xạ bit sang ký hiệu QAM → tách 2 lớp chẵn/lẻ → S/P → chèn pilot → <b>IFFT</b> chuyển sang miền thời gian $\\tilde{\\mathbf{x}}_a(t) = \\operatorname{IFFT}\\mathbf{x}_a(t)$ → P/S → chèn tiền tố lặp <b>CP</b> (sao chép $N_G$ mẫu cuối lên đầu).</div>
<div class="th-note"><b>Vai trò Cyclic Prefix (CP):</b> Ngăn chặn nhiễu liên ký hiệu (ISI) do kênh fading đa đường và giữ tính trực giao giữa các sóng mang con. Ở phía thu, bỏ CP và thực hiện <b>FFT</b> để đưa tín hiệu về miền tần số dạng tích Hadamard: $\\mathbf{y}_b(t) = \\sum_{a \\in \\{1,2\\}} \\mathbf{h}_{a,b}(t) \\odot \\mathbf{x}_a(t) + \\mathbf{w}_b(t)$.</div>`
      },
      {
        heading: "2. Mô hình kênh 5G TDL-A & ước lượng kênh LS / LMMSE / DNN",
        bodyHtml: `<p>Kênh fading đa đường 5G TDL-A biến thiên theo thời gian (đặc trưng bởi tần số Doppler cực đại $f_{d,\\max}$) và chọn lọc tần số, được mô phỏng theo phương pháp Monte-Carlo với $L$ đường và $M$ hàm điều hòa. Các ký hiệu pilot được bố trí cách đều với khoảng cách $D_t$ (thời gian) và $D_f$ (tần số).</p>`,
        visual: {
          kind: "table",
          headers: ["Phương pháp", "Công thức / Cơ chế chính", "Ưu điểm", "Hạn chế"],
          rows: [
            ["LS", "$\\hat{\\mathbf{h}}_{\\mathrm{LS}} = (\\mathbf{x}^H\\mathbf{x})^{-1}\\mathbf{x}^H\\mathbf{y}_b$", "Đơn giản, không cần thống kê kênh", "MSE kém nhất, bỏ qua nhiễu"],
            ["LMMSE", "$\\mathbf{R}_{\\mathbf{h}\\hat{\\mathbf{h}}_{\\mathrm{LS}}}(\\mathbf{R}_{\\mathbf{hh}} + \\frac{\\sigma_w^2}{\\sigma_x^2}\\mathbf{I})^{-1}\\hat{\\mathbf{h}}_{\\mathrm{LS}}$", "Tối ưu MSE khi biết thống kê", "Phức tạp cao, khó biết phân phối thực"],
            ["DNN-Aided", "Học có giám sát từ đầu vào LS (tanh, MSE)", "Tốt nhất ở SNR thấp/trung bình", "Kém hơn LMMSE khi SNR &gt; 13 dB"]
          ],
          caption: "So sánh ba phương pháp ước lượng kênh MIMO-OFDM"
        }
      },
      {
        heading: "3. Kiến trúc mạng DNN & kết quả mô phỏng (Bảng 5.1–5.3)",
        bodyHtml: `<div class="th-def"><b>Cấu trúc 5 lớp:</b> Vì MIMO $2 \\times 2$ có $4$ kênh phức, mỗi kênh được tách thành phần thực và phần ảo tạo thành <b>$8$ nút đầu vào</b> và <b>$8$ nút đầu ra</b>. Cả hai mô hình dùng $3$ lớp ẩn với hàm kích hoạt <b>tanh</b>: DNN-1 ($8-16-16-16-8$) và DNN-2 ($8-32-32-32-8$), huấn luyện bằng Levenberg-Marquardt với tập $250{.}880$ mẫu ($70\\%$ train, $15\\%$ val, $15\\%$ test).</div>
<ul>
  <li><b>Hai kịch bản Doppler:</b> Chậm $f_D = 36\\,\\text{Hz}$ ($D_t = 4, D_f = 2$) và nhanh $f_D = 200\\,\\text{Hz}$ ($D_t = D_f = 2$).</li>
  <li><b>Đánh giá MSE:</b> LS kém nhất ở mọi mức SNR. DNN đạt MSE tốt nhất ở SNR thấp/trung bình nhưng kém hơn LMMSE khi SNR vượt $13\\,\\text{dB}$. DNN-2 hơn DNN-1 rất ít.</li>
  <li><b>Đánh giá BER:</b> Khác biệt giữa các phương pháp khá nhỏ vì hàm mất mát tối ưu MSE chứ không tối ưu trực tiếp BER. Tại $f_D = 36\\,\\text{Hz}$, tăng SNR từ $5$ lên $10\\,\\text{dB}$ cải thiện BER gấp $10$ lần.</li>
</ul>`
      }
    ],
    examTraps: [
      "Mạng DNN-1 và DNN-2 có <b>8 nút</b> ở cả lớp vào và lớp ra do tách phần thực và phần ảo của <b>4 kênh phức</b> (MIMO $2 \\times 2$).",
      "Trong kịch bản di chuyển nhanh ($f_D = 200\\,\\text{Hz}$), dù chèn pilot dày hơn ($D_t = D_f = 2$), MSE vẫn <b>tệ hơn</b> kịch bản chậm ($f_D = 36\\,\\text{Hz}$).",
      "Mạng DNN <b>không thắng LMMSE ở mọi SNR</b>: khi SNR tăng trên $13\\,\\text{dB}$, LMMSE cho MSE thấp hơn DNN do mô hình DNN chưa tối ưu siêu tham số cho vùng SNR cao.",
      "Tăng số nơ-ron lớp ẩn từ $16$ lên $32$ (DNN-2 so với DNN-1) <b>không đảm bảo</b> tăng rõ rệt độ chính xác."
    ]
  }
];
