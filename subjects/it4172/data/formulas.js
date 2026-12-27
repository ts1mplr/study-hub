window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

window.STUDY_HUB_IT4172_DATA.formulas = {
  1: [
    {
      name: "Định lý lấy mẫu Nyquist & chống chồng phổ",
      expr: "$$F_s \\ge 2F_{\\max}, \\qquad f = \\frac{F}{F_s}, \\qquad \\omega = 2\\pi f = \\Omega T_s$$",
      note: "Dải tần không bị chồng phổ: $-F_s/2 \\le F \\le F_s/2$, tương ứng $-\\pi \\le \\omega \\le \\pi$. Nếu $F > F_s/2$, tần số bị gập theo $F_k = F_0 + kF_s$."
    },
    {
      name: "Lượng tử hóa đều & tỷ số SQNR",
      expr: "$$\\Delta = \\frac{x_{\\max} - x_{\\min}}{L - 1}, \\qquad L = 2^b, \\qquad \\mathrm{SQNR}_{\\mathrm{dB}} = 1.76 + 6.02b$$",
      note: "Với tín hiệu sin biên độ $A$ và $b$ bit, công suất sai số lượng tử $P_q = \\Delta^2 / 12$; mỗi bit tăng thêm giúp SQNR tăng khoảng $6\\,\\text{dB}$."
    },
    {
      name: "Các tín hiệu rời rạc cơ bản",
      expr: "$$\\delta(n) = u(n) - u(n - 1), \\qquad u(n) = \\sum_{k=-\\infty}^{n} \\delta(k), \\qquad \\mathrm{rect}_N(n) = u(n) - u(n - N)$$",
      note: "Mọi dãy rời rạc đều phân tích được theo xung đơn vị: $x(n) = \\sum_{k=-\\infty}^{\\infty} x(k)\\delta(n - k)$."
    },
    {
      name: "Năng lượng và công suất tín hiệu rời rạc",
      expr: "$$E = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2, \\qquad P = \\lim_{N \\to \\infty} \\frac{1}{2N + 1}\\sum_{n=-N}^{N} |x(n)|^2$$",
      note: "Tín hiệu năng lượng có $0 < E < \\infty$ ($P = 0$). Tín hiệu công suất có $0 < P < \\infty$ ($E = \\infty$)."
    },
    {
      name: "Phân tích chẵn / lẻ & điều kiện tuần hoàn",
      expr: "$$x_e(n) = \\frac{x(n) + x(-n)}{2}, \\qquad x_o(n) = \\frac{x(n) - x(-n)}{2}$$",
      note: "Dãy $\\cos(2\\pi f_0 n)$ tuần hoàn khi và chỉ khi $f_0 = k/N$ là số hữu tỉ."
    },
    {
      name: "Tổng chập rời rạc & đáp ứng xung hệ LTI",
      expr: "$$y(n) = x(n) * h(n) = \\sum_{k=-\\infty}^{\\infty} x(k)h(n - k) = \\sum_{k=-\\infty}^{\\infty} h(k)x(n - k)$$",
      note: "Với $h(n) = T[\\delta(n)]$. Kiểm tra nhanh: độ dài $y$ bằng độ dài $x$ cộng độ dài $h$ trừ $1$; tổng các mẫu $y$ bằng tích tổng các mẫu $x$ và $h$."
    },
    {
      name: "Điều kiện nhân quả & ổn định BIBO (hệ LTI)",
      expr: "$$\\text{Nhân quả: } h(n) = 0\\;(\\forall n < 0), \\qquad \\text{Ổn định: } \\sum_{n=-\\infty}^{\\infty} |h(n)| < \\infty$$",
      note: "Hệ FIR có chiều dài hữu hạn nên luôn ổn định BIBO. Với $h(n) = a^n u(n)$, hệ ổn định khi $|a| < 1$."
    },
    {
      name: "Phương trình sai phân tuyến tính hệ số hằng",
      expr: "$$\\sum_{k=0}^{N} a_k y(n - k) = \\sum_{k=0}^{M} b_k x(n - k)$$",
      note: "Chuẩn hóa $a_0 = 1$. Dạng trực tiếp I cần $M + N$ khối trễ; dạng trực tiếp II (chuẩn tắc) chỉ cần $\\max(M, N)$ khối trễ."
    }
  ],
  2: [
    {
      name: "Chuỗi Fourier liên tục (CTFS)",
      expr: "$$x(t) = \\sum_{k=-\\infty}^{\\infty} c_k e^{j2\\pi kF_0 t}, \\qquad c_k = \\frac{1}{T_p}\\int_{T_p} x(t)e^{-j2\\pi kF_0 t}\\,dt$$",
      note: "Áp dụng cho tín hiệu liên tục tuần hoàn chu kỳ $T_p$ ($F_0 = 1/T_p$). Phổ vạch rời rạc cách nhau $F_0$."
    },
    {
      name: "Biến đổi Fourier liên tục (CTFT) & xung chữ nhật",
      expr: "$$X(F) = \\int_{-\\infty}^{\\infty} x(t)e^{-j2\\pi Ft}\\,dt, \\qquad x(t) = \\int_{-\\infty}^{\\infty} X(F)e^{j2\\pi Ft}\\,dF$$",
      note: "Xung chữ nhật rộng $\\tau$, cao $A$: $X(F) = A\\tau\\,\\frac{\\sin(\\pi F\\tau)}{\\pi F\\tau}$, cắt trục hoành tại $F = \\pm m/\\tau$."
    },
    {
      name: "Liên hệ phổ vạch và phổ liên tục",
      expr: "$$c_k = \\frac{1}{T_p}X(kF_0), \\qquad c_k = \\frac{A\\tau}{T_p}\\frac{\\sin(\\pi kF_0\\tau)}{\\pi kF_0\\tau}$$",
      note: "Giữ $T_p$ và giảm $\\tau$ thì khoảng cách vạch $F_0$ giữ nguyên nhưng đường bao phổ giãn rộng và đỉnh $c_0$ giảm."
    },
    {
      name: "Biến đổi Fourier thời gian rời rạc (DTFT)",
      expr: "$$X(e^{j\\omega}) = \\sum_{n=-\\infty}^{\\infty} x(n)e^{-j\\omega n}, \\qquad x(n) = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} X(e^{j\\omega})e^{j\\omega n}\\,d\\omega$$",
      note: "Phổ $X(e^{j\\omega})$ liên tục và tuần hoàn chu kỳ $2\\pi$. Tồn tại khi ROC của $X(z)$ chứa đường tròn đơn vị $|z| = 1$."
    },
    {
      name: "Định lý Parseval & mật độ phổ năng lượng",
      expr: "$$E_x = \\sum_{n=-\\infty}^{\\infty} |x(n)|^2 = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} |X(e^{j\\omega})|^2\\,d\\omega$$",
      note: "Mật độ phổ năng lượng $S_{xx}(\\omega) = |X(e^{j\\omega})|^2$ là hàm chẵn khi $x(n)$ là tín hiệu thực."
    },
    {
      name: "Các tính chất cơ bản của DTFT",
      expr: "$$x(n - n_0) \\leftrightarrow e^{-j\\omega n_0}X(e^{j\\omega}), \\qquad x(n) * h(n) \\leftrightarrow X(e^{j\\omega})H(e^{j\\omega})$$",
      note: "Phép trễ $n_0$ mẫu không đổi phổ biên độ và làm pha dịch thêm một lượng $-\\omega n_0$."
    },
    {
      name: "Biến đổi Fourier rời rạc (DFT N điểm)",
      expr: "$$X(k) = \\sum_{n=0}^{N-1} x(n)W_N^{kn}, \\qquad x(n) = \\frac{1}{N}\\sum_{k=0}^{N-1} X(k)e^{j\\frac{2\\pi}{N}nk}$$",
      note: "Với $W_N = e^{-j2\\pi/N}$. DFT chính là lấy mẫu đều DTFT tại $\\omega_k = 2\\pi k / N$; thêm số $0$ chỉ làm mật độ mẫu dày hơn."
    },
    {
      name: "Thuật toán cánh bướm DIT-FFT (N = 2^M)",
      expr: "$$X(k) = X_0(k) + W_N^k X_1(k), \\qquad X\\!\\left(k + \\frac{N}{2}\\right) = X_0(k) - W_N^k X_1(k)$$",
      note: "Tách dãy chẵn $X_0$ và lẻ $X_1$ dài $N/2$ điểm ($0 \\le k \\le N/2 - 1$). Giảm độ phức tạp từ $O(N^2)$ xuống $O(N\\log_2 N)$."
    },
    {
      name: "Đáp ứng tần số & đầu ra tín hiệu điều hòa",
      expr: "$$H(e^{j\\omega}) = \\frac{\\sum_{k=0}^{M} b_k e^{-j\\omega k}}{\\sum_{k=0}^{N} a_k e^{-j\\omega k}}, \\qquad y(n) = \\sum_{i=1}^{L} A_i |H(\\omega_i)|\\cos\\bigl(\\omega_i n + \\varphi_i + \\theta(\\omega_i)\\bigr)$$",
      note: "Với hệ thực, $|H(\\omega)|$ chẵn và $\\theta(\\omega)$ lẻ. Thành phần hằng số $C$ tương ứng tần số $\\omega = 0$."
    }
  ],
  3: [
    {
      name: "Định nghĩa biến đổi Z hai phía",
      expr: "$$X(z) = \\sum_{n=-\\infty}^{\\infty} x(n)z^{-n}, \\qquad \\mathrm{ROC}: R_{x-} < |z| < R_{x+}$$",
      note: "Với $R_{x-} = \\lim_{n\\to\\infty} |x(n)|^{1/n}$ và $R_{x+} = 1/\\lim_{n\\to\\infty} |x(-n)|^{1/n}$. ROC không chứa bất kỳ điểm cực nào."
    },
    {
      name: "Các cặp biến đổi Z thông dụng",
      expr: "$$a^n u(n) \\leftrightarrow \\frac{1}{1 - az^{-1}}\\;(|z| > |a|), \\qquad -a^n u(-n - 1) \\leftrightarrow \\frac{1}{1 - az^{-1}}\\;(|z| < |a|)$$",
      note: "Cùng biểu thức đại số $X(z)$ nhưng khác ROC sẽ cho hai tín hiệu miền thời gian hoàn toàn khác nhau."
    },
    {
      name: "Tính chất dịch thời gian & tích chập (2 phía)",
      expr: "$$x(n - k) \\leftrightarrow z^{-k}X(z), \\qquad x_1(n) * x_2(n) \\leftrightarrow X_1(z)X_2(z)$$",
      note: "Biến đổi Z của $nx(n)$ là $-z\\frac{dX(z)}{dz}$. Phép đảo thời gian $x(-n)$ tương ứng $X(z^{-1})$ với ROC đảo nghịch."
    },
    {
      name: "Hàm truyền đạt H(z) & liên hệ đáp ứng tần số",
      expr: "$$H(z) = \\frac{Y(z)}{X(z)} = \\frac{\\sum_{k=0}^{M} b_k z^{-k}}{\\sum_{k=0}^{N} a_k z^{-k}} = H_0 \\frac{\\prod_{r=1}^{M}(z - z_r)}{\\prod_{k=1}^{N}(z - p_k)}$$",
      note: "Hệ ghép nối tiếp có $H(z) = H_1(z)H_2(z)$; hệ ghép song song có $H(z) = H_1(z) + H_2(z)$."
    },
    {
      name: "Điều kiện nhân quả & ổn định trên miền Z",
      expr: "$$\\text{Nhân quả: } \\mathrm{ROC}: |z| > |p_{\\max}|, \\qquad \\text{Ổn định: } |z| = 1 \\subset \\mathrm{ROC}$$",
      note: "Hệ LTI vừa nhân quả vừa ổn định khi và chỉ khi mọi điểm cực $p_k$ đều nằm nghiêm ngặt bên trong đường tròn đơn vị ($|p_k| < 1$)."
    },
    {
      name: "Tính chất trễ của biến đổi Z một phía",
      expr: "$$\\mathcal{Z}_+\\{x(n - k)\\} = z^{-k}X_+(z) + \\sum_{m=1}^{k} x(-m)z^{m - k}$$",
      note: "Trường hợp hay dùng: $x(n - 1) \\leftrightarrow z^{-1}X_+(z) + x(-1)$ và $x(n - 2) \\leftrightarrow z^{-2}X_+(z) + x(-2) + x(-1)z^{-1}$."
    },
    {
      name: "Phân tích đáp ứng phương trình sai phân",
      expr: "$$y(n) = y_{zs}(n) + y_{zi}(n)$$",
      note: "$y_{zs}(n)$ là đáp ứng trạng thái không (điều kiện đầu bằng $0$); $y_{zi}(n)$ là đáp ứng đầu vào không (đầu vào bằng $0$)."
    }
  ],
  4: [
    {
      name: "Đáp ứng xung 4 bộ lọc số lý tưởng",
      expr: "$$h_{\\mathrm{LP}}(n) = \\frac{\\sin(\\omega_c n)}{\\pi n}, \\qquad h_{\\mathrm{LP}}(0) = \\frac{\\omega_c}{\\pi}$$",
      note: "Thông cao: $h_{\\mathrm{HP}}(n) = \\delta(n) - h_{\\mathrm{LP}}(n)$. Thông dải: $h_{\\mathrm{BP}}(n) = \\frac{\\sin(\\omega_{c2}n) - \\sin(\\omega_{c1}n)}{\\pi n}$. Chắn dải: $h_{\\mathrm{BS}}(n) = \\delta(n) - h_{\\mathrm{BP}}(n)$."
    },
    {
      name: "Quy đổi thông số gợn sóng dB và biên độ",
      expr: "$$R_p = -20\\log_{10}(1 - \\delta_1), \\qquad A_s = -20\\log_{10}(\\delta_2)$$",
      note: "Chiều ngược lại: $\\delta_1 = 1 - 10^{-R_p/20}$ và $\\delta_2 = 10^{-A_s/20}$."
    },
    {
      name: "Trễ nhóm & điều kiện pha tuyến tính FIR",
      expr: "$$\\tau(\\omega) = -\\frac{d\\phi(\\omega)}{d\\omega} = \\alpha = \\frac{N - 1}{2}, \\qquad \\sum_{n=0}^{N-1} h(n)\\sin\\bigl(\\omega(n - \\alpha) + \\beta\\bigr) = 0$$",
      note: "Đối xứng ($h(n) = h(N - 1 - n)$) ứng với $\\beta = 0$ (Loại 1, 2). Phản đối xứng ($h(n) = -h(N - 1 - n)$) ứng với $\\beta = \\pm\\pi/2$ (Loại 3, 4)."
    },
    {
      name: "Biểu diễn đáp ứng tần số FIR pha tuyến tính",
      expr: "$$H_{\\mathrm{L1,2}}(e^{j\\omega}) = e^{-j\\alpha\\omega}H_R(\\omega), \\qquad H_{\\mathrm{L3,4}}(e^{j\\omega}) = j e^{-j\\alpha\\omega}H_R(\\omega)$$",
      note: "Loại 1 dùng được cho cả 4 loại lọc; Loại 2 có $H(\\pi) = 0$; Loại 3 có $H(0) = H(\\pi) = 0$; Loại 4 có $H(0) = 0$."
    },
    {
      name: "Thiết kế FIR bằng phương pháp cửa sổ",
      expr: "$$h(n) = h_d(n)w(n), \\qquad h_d(n) = \\frac{\\sin\\bigl(\\omega_c(n - \\alpha)\\bigr)}{\\pi(n - \\alpha)}, \\qquad \\alpha = \\frac{M - 1}{2}$$",
      note: "Phổ thu được là tích chập $H(e^{j\\omega}) = \\frac{1}{2\\pi}(H_d * W)$. Bề rộng búp chính quyết định dải quá độ; mức búp phụ quyết định gợn sóng và $A_s$."
    },
    {
      name: "Các hàm cửa sổ thông dụng (0 ≤ n ≤ M − 1)",
      expr: "$$\\begin{aligned} w_{\\mathrm{Hann}}(n) &= 0.5\\left[1 - \\cos\\frac{2\\pi n}{M - 1}\\right] \\\\ w_{\\mathrm{Hamm}}(n) &= 0.54 - 0.46\\cos\\frac{2\\pi n}{M - 1} \\\\ w_{\\mathrm{Black}}(n) &= 0.42 - 0.5\\cos\\frac{2\\pi n}{M - 1} + 0.08\\cos\\frac{4\\pi n}{M - 1} \\end{aligned}$$",
      note: "Bề rộng búp chính $\\Delta\\Omega$ và $\\lambda_R$: Chữ nhật ($4\\pi/M$, $-13\\,\\text{dB}$); Tam giác ($8\\pi/M$, $-26\\,\\text{dB}$); Hanning ($8\\pi/M$, $-32\\,\\text{dB}$); Hamming ($8\\pi/M$, $-43\\,\\text{dB}$); Blackman ($12\\pi/M$, $-57\\,\\text{dB}$)."
    },
    {
      name: "Chuẩn tín hiệu tương tự & biến đổi Laplace",
      expr: "$$\\|x(t)\\|_p = \\left[\\int_{-\\infty}^{\\infty} |x(t)|^p\\,dt\\right]^{1/p}, \\qquad H(s) = \\int_{-\\infty}^{\\infty} h_a(t)e^{-st}\\,dt$$",
      note: "Năng lượng bằng bình phương chuẩn bậc 2: $E = \\|x(t)\\|_2^2$. Chuẩn vô cùng $\\|x\\|_\\infty = \\max_t |x(t)|$."
    },
    {
      name: "Chuyển đổi bất biến xung (IIR từ lọc tương tự)",
      expr: "$$H(s) = \\sum_{k=1}^{N} \\frac{A_k}{s - s_{pk}} \\implies H(z) = \\sum_{k=1}^{N} \\frac{A_k}{1 - e^{s_{pk}T_s}z^{-1}}$$",
      note: "Ánh xạ điểm cực $z_{pk} = e^{s_{pk}T_s}$: cực tương tự ổn định ($\\mathrm{Re}(s_{pk}) < 0$) ánh xạ vào trong vòng tròn đơn vị ($|z_{pk}| < 1$)."
    },
    {
      name: "Bộ lọc tương tự Butterworth & Chebyshev",
      expr: "$$|H_{\\mathrm{BW}}(\\omega)| = \\frac{1}{\\sqrt{1 + \\omega^{2n}}}, \\qquad |H_{\\mathrm{Ch1}}(\\omega)| = \\frac{1}{\\sqrt{1 + \\varepsilon^2 T_n^2(\\omega)}}$$",
      note: "Với $\\frac{1}{\\sqrt{1 + \\varepsilon^2}} = 1 - \\delta_1$. Chebyshev loại I gợn ở dải thông; loại II gợn ở dải chắn; Butterworth đơn điệu ở cả hai dải."
    }
  ],
  5: [
    {
      name: "Tiền tố lặp Cyclic Prefix (CP) trong OFDM",
      expr: "$$\\tilde{x}_{ga}(t)_n = \\begin{cases} [\\tilde{x}_a(t)]_{n + N_{\\mathrm{FFT}}}, & n = -N_G, \\dots, -1 \\\\ [\\tilde{x}_a(t)]_n, & n = 0, \\dots, N_{\\mathrm{FFT}} - 1 \\end{cases}$$",
      note: "Sao chép $N_G$ mẫu cuối của ký hiệu IFFT gắn lên đầu để chống nhiễu liên ký hiệu (ISI) và chuyển tích chập tuyến tính thành tích chập vòng."
    },
    {
      name: "Mô hình tín hiệu MIMO-OFDM miền tần số",
      expr: "$$\\mathbf{y}_b(t) = \\sum_{a \\in \\{1, 2\\}} \\mathbf{h}_{a,b}(t) \\odot \\mathbf{x}_a(t) + \\mathbf{w}_b(t)$$",
      note: "Ký hiệu $\\odot$ là tích Hadamard (nhân từng phần tử). Sau khi bỏ CP và qua khối FFT, mỗi sóng mang con tương đương một kênh độc lập."
    },
    {
      name: "Ước lượng kênh LS (Least Squares)",
      expr: "$$\\hat{\\mathbf{h}}_{\\mathrm{LS}}(t) = \\bigl(\\mathbf{x}(t)^H \\mathbf{x}(t)\\bigr)^{-1}\\mathbf{x}^H(t)\\mathbf{y}_b(t)$$",
      note: "Đơn giản, không cần biết thống kê kênh và phương sai nhiễu nhưng sai số MSE lớn nhất khi kênh chịu fading nặng hoặc SNR thấp."
    },
    {
      name: "Ước lượng kênh LMMSE",
      expr: "$$\\hat{\\mathbf{h}}_{\\mathrm{LMMSE}i}(t) = \\mathbf{R}_{\\mathbf{h}\\hat{\\mathbf{h}}_{\\mathrm{LS}i}}\\left(\\mathbf{R}_{\\mathbf{h}\\mathbf{h}} + \\frac{\\sigma_w^2}{\\sigma_x^2}\\mathbf{I}_{N_P}\\right)^{-1}\\hat{\\mathbf{h}}_{\\mathrm{LS}i}(t)$$",
      note: "Khai thác ma trận tự tương quan kênh và tỷ số nhiễu $\\sigma_w^2/\\sigma_x^2$; đạt MSE thấp hơn LS nhưng độ phức tạp tính toán cao hơn."
    },
    {
      name: "Hàm kích hoạt tanh & hàm mất mát MSE của DNN",
      expr: "$$f(z) = \\frac{e^z - e^{-z}}{e^z + e^{-z}}, \\qquad \\mathcal{L}(\\mathcal{W}, \\mathcal{B}) = \\frac{1}{NT}\\sum_{n=1}^{N}\\sum_{t=1}^{T}\\bigl\\|\\hat{\\mathbf{h}}^n(t) - \\mathbf{h}^n(t)\\bigr\\|_2^2$$",
      note: "Tín hiệu kênh phức được tách thành phần thực và phần ảo (4 kênh tạo thành $8$ nút đầu vào và $8$ nút đầu ra). Học có giám sát để giảm MSE."
    }
  ]
};
