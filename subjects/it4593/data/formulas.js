window.IT4593 = window.IT4593 || {};

window.IT4593.CHAPTERS = [
  { num: 1, title: "Giới thiệu kỹ thuật truyền thông", slide: "Lec01", short: "Giới thiệu & Shannon" },
  { num: 2, title: "Tín hiệu", slide: "Lec02", short: "Tín hiệu" },
  { num: 3, title: "Các hệ thống truyền thông kỹ thuật số", slide: "Lec03", short: "Hệ thống số & PCM" },
  { num: 4, title: "Không gian tín hiệu", slide: "Lec04.1", short: "Không gian tín hiệu" },
  { num: 5, title: "Lý thuyết ra quyết định (MAP, ML, Voronoi)", slide: "Lec04.2", short: "MAP / ML / Voronoi" },
  { num: 6, title: "Kiến trúc bộ thu (Tích phân, Lọc phối hợp, Tương quan)", slide: "Lec04.3", short: "Kiến trúc bộ thu" },
  { num: 7, title: "Hiệu năng bộ thu (SER, BER, erfc, Eb/N0)", slide: "Lec05", short: "Hiệu năng SER/BER" },
  { num: 8, title: "Mật độ phổ công suất (PSD, Gray, tiệm cận, LTI)", slide: "Lec06", short: "PSD & Gray" },
  { num: 9, title: "Nhiễu liên ký hiệu (ISI), Tiêu chuẩn Nyquist, RC & RRC", slide: "Lec07 & Lec08", short: "ISI, Nyquist, RC/RRC" },
  { num: 10, title: "Điều chế biên độ xung (2-PAM, m-PAM, mã đường truyền)", slide: "Lec09.1 & Lec09.2", short: "PAM & Mã đường truyền" },
  { num: 11, title: "Điều chế khóa dịch pha (2-PSK, I/Q, 4-PSK, m-PSK)", slide: "Lec10 & Lec11", short: "PSK & I/Q" }
];

window.IT4593.FORMULAS = {
  1: [
    { name: "Định lý dung lượng kênh Shannon", expr: "$$C = B\\log_2(1 + \\mathrm{SNR}) = B\\log_2\\!\\left(1 + \\frac{P}{N_0 B}\\right)$$", note: "$C$ [bps], $B$ [Hz], $N_0$ [W/Hz], $\\mathrm{SNR}$ là tỷ số tuyến tính." },
    { name: "Quy đổi dB ↔ tuyến tính (công suất)", expr: "$$\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(\\mathrm{SNR}) \\iff \\mathrm{SNR} = 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10}$$", note: "Thường gặp: $0\\,\\text{dB}=1$, $3\\,\\text{dB}\\approx 2$, $10\\,\\text{dB}=10$, $20\\,\\text{dB}=100$, $30\\,\\text{dB}=1000$." },
    { name: "Băng thông tối thiểu & giới hạn Shannon", expr: "$$B_{\\min} = \\frac{R}{\\log_2(1 + \\mathrm{SNR})}, \\qquad \\lim_{B\\to\\infty} C = \\frac{P}{N_0}\\log_2 e \\approx 1.44\\frac{P}{N_0}$$", note: "Giới hạn Shannon tối thiểu để truyền tin không lỗi: $E_b/N_0 \\ge \\ln 2 \\approx -1.59\\,\\text{dB}$." },
    { name: "Quá trình số hóa & sai số lượng tử hóa", expr: "$$\\Delta = \\frac{B}{2^n}, \\qquad e_{\\max} = \\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}$$", note: "Gồm 3 bước: Lấy mẫu → Lượng tử hóa → Mã hóa ($B = x_{\\max} - x_{\\min}$, $n$ bit/mẫu)." },
    { name: "Công suất nhiễu trắng trong băng B", expr: "$$N = N_0 B = 2B \\cdot \\frac{N_0}{2}$$", note: "PSD hai phía của AWGN là $N_0/2$ [W/Hz] trên $[-B, B]$." }
  ],
  2: [
    { name: "Biến đổi thời gian tín hiệu", expr: "$$y(t) = g(at + b) = g\\!\\left(a\\left(t + \\frac{b}{a}\\right)\\right)$$", note: "Nếu $|a|>1$: nén thời gian; $|a|<1$: giãn thời gian; $a<0$: đảo ngược thời gian." },
    { name: "Năng lượng tín hiệu (Energy)", expr: "$$E_g = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt$$", note: "Tín hiệu năng lượng có $0 < E_g < \\infty$ và $P_g = 0$." },
    { name: "Công suất trung bình (Power)", expr: "$$P_g = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} |g(t)|^2\\,dt$$", note: "Tín hiệu hình sin $A\\cos(2\\pi f_0 t + \\phi)$ có $P = A^2/2$; hàm mũ phức $Ae^{j2\\pi f_0 t}$ có $P = A^2$." },
    { name: "Năng lượng khi co giãn thời gian", expr: "$$y(t) = x(at + b) \\implies E_y = \\frac{E_x}{|a|}$$", note: "Dịch thời gian $b$ không làm thay đổi năng lượng và công suất." },
    { name: "Định lý lấy mẫu Nyquist–Shannon", expr: "$$f_s \\ge 2f_{\\max}, \\qquad T_s \\le \\frac{1}{2f_{\\max}}$$", note: "Vi phạm ($f_s < 2f_{\\max}$) gây hiện tượng chồng phổ (aliasing)." },
    { name: "Định luật Parseval & Biến đổi Fourier cơ bản", expr: "$$E_g = \\int_{-\\infty}^{\\infty}|g(t)|^2 dt = \\int_{-\\infty}^{\\infty}|G(f)|^2 df, \\qquad \\mathrm{rect}(t/T) \\xleftrightarrow{\\mathcal{F}} T\\,\\mathrm{sinc}(fT)$$", note: "Tích chập miền thời gian tương ứng phép nhân miền tần số: $x*h \\leftrightarrow X(f)H(f)$." }
  ],
  3: [
    { name: "Tốc độ bit, thời gian bit & PCM", expr: "$$T_b = \\frac{1}{R_b}, \\qquad R_b^{\\mathrm{PCM}} = n \\cdot f_s$$", note: "Với $n$ bit/mẫu và tần số lấy mẫu $f_s$ [Hz]." },
    { name: "Chùm tín hiệu m-ary & Ký hiệu", expr: "$$m = 2^k, \\quad k = \\log_2 m, \\quad T = k T_b, \\quad R_s = \\frac{R_b}{k}$$", note: "Bản số chùm tín hiệu là $m = |\\mathcal{M}|$; $R_s$ đo bằng Baud (symbol/s)." },
    { name: "Khoảng cách Hamming & số cặp kề nhau", expr: "$$d_H(\\mathbf{u}, \\mathbf{v}) = \\sum_{i=0}^{k-1} (u_i \\oplus v_i), \\qquad N_{d_H=1} = k\\cdot 2^{k-1}$$", note: "$N_{d_H=1}$ là số cặp không phân biệt thứ tự trong $\\mathbb{H}_k$ cách nhau đúng 1 bit." },
    { name: "Chuỗi bit ngẫu nhiên lý tưởng", expr: "$$P(u[i]=0) = P(u[i]=1) = \\frac{1}{2}, \\quad E\\{u\\} = E\\{u^2\\} = \\frac{1}{2}, \\quad \\mathrm{Var}(u) = \\frac{1}{4}$$", note: "Các bit độc lập thống kê và đồng xác suất." },
    { name: "Công thức BER khung hữu hạn", expr: "$$\\mathrm{BER} = \\frac{d_H(\\mathbf{u}, \\hat{\\mathbf{u}})}{N_{\\mathrm{bit}}}$$", note: "Tỷ lệ số bit sai trên tổng số bit truyền." }
  ],
  4: [
    { name: "Tích vô hướng & tính trực giao", expr: "$$\\langle g_i, g_j \\rangle = \\int_{-\\infty}^{\\infty} g_i(t)g_j^*(t)\\,dt = \\delta_{ij} = \\begin{cases}1,& i=j\\\\0,& i\\ne j\\end{cases}$$", note: "Hai hàm trực giao khi tích vô hướng bằng $0$; trực chuẩn khi năng lượng bằng $1$." },
    { name: "Chiếu tín hiệu & Đẳng cấu Parseval", expr: "$$s_i(t) = \\sum_{j=1}^{d} s_{ij} b_j(t), \\quad s_{ij} = \\langle s_i, b_j \\rangle, \\quad E_{s_i} = \\|\\mathbf{s}_i\\|^2 = \\sum_{j=1}^d |s_{ij}|^2$$", note: "Số chiều không gian tín hiệu luôn thỏa $d \\le m$." },
    { name: "Năng lượng trung bình Es và Eb", expr: "$$E_s = \\sum_{i=1}^{m} P(s_i) E_{s_i} = \\frac{1}{m}\\sum_{i=1}^{m} E_{s_i}, \\qquad E_b = \\frac{E_s}{\\log_2 m}$$", note: "Đẳng thức thứ hai áp dụng khi các ký hiệu đồng xác suất." },
    { name: "Khoảng cách Euclid", expr: "$$d_E(\\mathbf{s}_i, \\mathbf{s}_j) = \\|\\mathbf{s}_i - \\mathbf{s}_j\\| = \\sqrt{\\sum_{l=1}^{d}(s_{il} - s_{jl})^2}$$", note: "Đóng vai trò quyết định đến xác suất lỗi trong kênh AWGN." },
    { name: "Trực chuẩn hóa Gram–Schmidt", expr: "$$\\tilde{b}_k = s_k - \\sum_{j=1}^{k-1}\\langle s_k, b_j\\rangle b_j, \\qquad b_k = \\frac{\\tilde{b}_k}{\\|\\tilde{b}_k\\|}$$", note: "Cơ sở trực chuẩn không duy nhất (phụ thuộc thứ tự chọn tín hiệu)." },
    { name: "Hệ cơ sở chuẩn cho sóng mang I/Q", expr: "$$b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t), \\qquad b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$$", note: "Điều kiện trực giao: $f_0 = n/T$ ($n$ nguyên dương) hoặc $f_0 \\gg 1/T$." }
  ],
  5: [
    { name: "Quy tắc quyết định MAP (tối ưu xác suất lỗi)", expr: "$$s_R = \\arg\\max_{s_i \\in \\mathcal{M}} \\Pr(s_T = s_i)\\,f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_T = s_i)$$", note: "Cực tiểu hóa xác suất lỗi ký hiệu trung bình $\\Pr(s_R \\ne s_T)$." },
    { name: "Quy tắc quyết định ML trên kênh AWGN", expr: "$$s_R = \\arg\\max_{s_i\\in\\mathcal{M}} f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i) = \\arg\\min_{s_i\\in\\mathcal{M}} d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$$", note: "Trùng với MAP khi các ký hiệu đồng xác suất $\\Pr(s_i) = 1/m$." },
    { name: "Hàm mật độ đồng thời kênh AWGN d chiều", expr: "$$f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i) = \\frac{1}{(\\pi N_0)^{d/2}}\\exp\\!\\left(-\\frac{\\|\\boldsymbol{\\rho} - \\mathbf{s}_i\\|^2}{N_0}\\right)$$", note: "Các thành phần nhiễu $n_j \\stackrel{\\text{i.i.d.}}{\\sim} \\mathcal{N}(0, N_0/2)$." },
    { name: "Ngưỡng quyết định MAP 1D (2 ký hiệu)", expr: "$$\\gamma_{\\mathrm{MAP}} = \\frac{s_1 + s_2}{2} + \\frac{N_0}{2(s_2 - s_1)}\\ln\\frac{P(s_1)}{P(s_2)}$$", note: "Với $s_1 < s_2$. Nếu $P(s_1) > P(s_2)$ thì $\\gamma_{\\mathrm{MAP}}$ dịch về phía $s_2$." },
    { name: "Định nghĩa vùng Voronoi (ML)", expr: "$$\\mathcal{V}(s_i) = \\left\\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\;\\middle|\\; d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i) \\le d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_j),\\; \\forall j\\ne i\\right\\}$$", note: "Đường biên Voronoi chỉ phụ thuộc hình học chòm sao, không phụ thuộc mức nhiễu $N_0$." },
    { name: "Moment Gaussian hữu ích", expr: "$$X\\sim\\mathcal{N}(\\mu,\\sigma^2) \\implies E\\{X^2\\} = \\sigma^2 + \\mu^2; \\quad \\mu=0 \\implies E\\{X^4\\} = 3\\sigma^4$$", note: "Tích hai biến Gaussian độc lập KHÔNG phải Gaussian, nhưng $\\mathrm{Var}(X_1 X_2) = \\sigma_1^2\\sigma_2^2$ (khi $\\mu_1=\\mu_2=0$)." }
  ],
  6: [
    { name: "Bộ lọc phối hợp (Matched Filter)", expr: "$$h_j(t) = b_j^*(T - t) \\iff H_j(f) = B_j^*(f)e^{-j2\\pi f T}$$", note: "Với tín hiệu thực: $h_j(t) = b_j(T - t)$, lấy mẫu tại cuối chu kỳ $t = T$." },
    { name: "Đầu ra bộ lọc phối hợp (tích chập)", expr: "$$y(t) = (r * h_j)(t) = \\int_{-\\infty}^{\\infty} r(\\tau)h_j(t - \\tau)\\,d\\tau, \\qquad y(T) = \\int_0^T r(\\tau)b_j(\\tau)\\,d\\tau$$", note: "Xung chữ nhật rộng $T$ qua MF cho xung tam giác đỉnh $A^2 T$ tại $t = T$." },
    { name: "Tỷ số SNR cực đại sau bộ lọc phối hợp", expr: "$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$$", note: "Chỉ phụ thuộc năng lượng $E_s$ và $N_0$, không phụ thuộc dạng xung $s(t)$." },
    { name: "Bộ thu tương quan (Correlator ML)", expr: "$$s_R = \\arg\\max_{s_i \\in \\mathcal{M}} \\left(\\int_0^T r(t)s_i(t)\\,dt - \\frac{1}{2}E_{s_i}\\right)$$", note: "Nếu đồng năng lượng ($E_{s_i}=E_s$), chỉ cần chọn giá trị tương quan lớn nhất." },
    { name: "So sánh số nhánh MF vs Correlator", expr: "$$N_{\\mathrm{MF}} = d, \\qquad N_{\\mathrm{corr}} = m \\ge d$$", note: "MF cần $d$ nhánh (số chiều không gian tín hiệu), Correlator trực tiếp cần $m$ nhánh. Hai cấu trúc tương đương hoàn toàn tại thời điểm lấy mẫu $t = T$." }
  ],
  7: [
    { name: "Định nghĩa hàm erfc(x) và hàm Q(x)", expr: "$$\\operatorname{erfc}(x) = \\frac{2}{\\sqrt{\\pi}}\\int_x^{\\infty} e^{-u^2}du, \\qquad Q(x) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{x}{\\sqrt{2}}\\right)$$", note: "$\\operatorname{erfc}(0)=1$, $\\operatorname{erfc}(\\infty)=0$, $Q(0)=0.5$, giảm đơn điệu theo $x$." },
    { name: "Xác suất lỗi cặp (Pairwise Error) trong AWGN", expr: "$$P(s_i \\to s_j) = Q\\!\\left(\\frac{d_{ij}}{\\sqrt{2N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$$", note: "Với $d_{ij} = \\|\\mathbf{s}_i - \\mathbf{s}_j\\|$ và nhiễu $n \\sim \\mathcal{N}(0, N_0/2)$." },
    { name: "BER đối cực (2-PAM / 2-PSK / 4-PSK Gray)", expr: "$$P_b = Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$", note: "Cả 3 lược đồ (và 2-ASK đối cực) đều có cùng đường cong BER theo $E_b/N_0$." },
    { name: "BER trực giao nhị phân (2-FSK)", expr: "$$P_b = Q\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$$", note: "Kém tín hiệu đối cực đúng $3.01\\,\\text{dB}$ (cần gấp đôi công suất)." },
    { name: "Bảng tra nhanh giá trị erfc(x)", expr: "$$\\operatorname{erfc}(1)\\approx 0.1573, \\quad \\operatorname{erfc}(2)\\approx 4.68\\times 10^{-3}, \\quad \\operatorname{erfc}(3)\\approx 2.21\\times 10^{-5}$$", note: "Mốc BER của BPSK: $10^{-3}$ tại $E_b/N_0 \\approx 6.79\\,\\text{dB}$; $10^{-5}$ tại $\\approx 9.59\\,\\text{dB}$." },
    { name: "Biên hợp (Union Bound)", expr: "$$P_e \\le \\frac{1}{m}\\sum_{i=1}^{m}\\sum_{j\\ne i} \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{ij}}{2\\sqrt{N_0}}\\right)$$", note: "Hiệu suất phổ: $\\eta = R_b / B$ [bps/Hz]." }
  ],
  8: [
    { name: "Định lý Wiener–Khinchin", expr: "$$G_s(f) = \\mathcal{F}\\{R_s(\\tau)\\} = \\int_{-\\infty}^{\\infty} R_s(\\tau)e^{-j2\\pi f\\tau}\\,d\\tau$$", note: "Liên hệ hàm tự tương quan $R_s(\\tau)$ và mật độ phổ công suất $G_s(f)$." },
    { name: "PSD qua hệ thống LTI", expr: "$$G_r(f) = |H(f)|^2\\,G_s(f)$$", note: "Không méo phổ trên toàn trục khi $|H(f)| = \\text{const}$." },
    { name: "PSD tín hiệu điều chế số băng gốc", expr: "$$G_s(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 + \\frac{\\mu_a^2}{T^2}\\sum_{m=-\\infty}^{\\infty}\\left|P\\!\\left(\\frac{m}{T}\\right)\\right|^2\\delta\\!\\left(f - \\frac{m}{T}\\right)$$", note: "Khi $\\mu_a = 0$ sẽ triệt tiêu toàn bộ phổ vạch rời rạc (gồm thành phần DC)." },
    { name: "PSD xung chữ nhật & điều chế thông dải", expr: "$$G_{\\mathrm{base}}(f) = A^2 T\\,\\mathrm{sinc}^2(fT), \\qquad G_{s'}(f) = \\frac{1}{4}\\left[G_s(f-f_0) + G_s(f+f_0)\\right]$$", note: "Độ rộng búp chính: $2/T$; mỗi búp phụ: $1/T$." },
    { name: "Xấp xỉ SER & BER tiệm cận (SNR cao)", expr: "$$P_e \\approx \\frac{A_{\\min}}{2}\\operatorname{erfc}\\!\\left(\\frac{d_{\\min}}{2\\sqrt{N_0}}\\right), \\qquad P_b \\approx \\frac{w_{\\min}}{\\log_2 m}P_e$$", note: "Mã Gray đảm bảo hai ký hiệu kề nhau chỉ khác đúng 1 bit ($w_{\\min} = 1$)." }
  ],
  9: [
    { name: "Tiêu chuẩn Nyquist miền thời gian", expr: "$$x(iT) = \\begin{cases} 1, & i = 0 \\\\ 0, & i \\ne 0 \\end{cases} \\qquad (x(t) = p(t)*q(t))$$", note: "Đảm bảo không nhiễu liên ký hiệu (ISI) tại đúng thời điểm lấy mẫu $t = iT$." },
    { name: "Tiêu chuẩn Nyquist miền tần số", expr: "$$\\sum_{k=-\\infty}^{\\infty} X\\!\\left(f - \\frac{k}{T}\\right) = T, \\qquad f_{\\max} \\ge \\frac{1}{2T}$$", note: "Điều kiện cần: băng thông dương phải ít nhất bằng $1/(2T)$." },
    { name: "Đáp ứng xung Raised Cosine (RC)", expr: "$$x_{\\mathrm{RC}}(t) = \\frac{\\sin(\\pi t/T)}{\\pi t/T}\\cdot\\frac{\\cos(\\alpha\\pi t/T)}{1 - (2\\alpha t/T)^2}$$", note: "Hệ số uốn (roll-off) $0 \\le \\alpha \\le 1$. Khi $\\alpha=0$ trở về xung $\\mathrm{sinc}(t/T)$." },
    { name: "Băng thông bộ lọc RC & RRC", expr: "$$B_{\\mathrm{base}} = \\frac{1 + \\alpha}{2T} = \\frac{1+\\alpha}{2}R_s, \\qquad B_{\\mathrm{pass}} = (1 + \\alpha)R_s$$", note: "Phần trăm băng thông thừa (excess bandwidth) đúng bằng $\\alpha$." },
    { name: "Phân chia bộ lọc Root Raised Cosine (RRC)", expr: "$$P_{\\mathrm{TX}}(f) = Q_{\\mathrm{RX}}(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$$", note: "Mỗi phía có băng thông $\\frac{1+\\alpha}{2T}$; ghép nối tiếp TX+RX cho RC không ISI và tối ưu SNR." }
  ],
  10: [
    { name: "Năng lượng & khoảng cách m-PAM", expr: "$$E_s = \\frac{m^2 - 1}{3}A^2, \\quad E_b = \\frac{E_s}{\\log_2 m}, \\quad d_{\\min} = 2A = \\sqrt{\\frac{12\\log_2 m}{m^2 - 1}E_b}$$", note: "Các mức đồng xác suất $\\pm A, \\pm 3A, \\dots, \\pm(m-1)A$." },
    { name: "Xác suất lỗi SER & BER của m-PAM", expr: "$$P_e = \\frac{m-1}{m}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2 - 1}\\cdot\\frac{E_b}{N_0}}\\right), \\qquad P_b \\approx \\frac{P_e}{\\log_2 m}$$", note: "Với 2-PAM: $P_e = P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$. Với 4-PAM: $P_e = \\frac{3}{4}\\operatorname{erfc}(\\sqrt{0.4\\,E_b/N_0})$." },
    { name: "Băng thông & hiệu suất phổ m-PAM (băng gốc)", expr: "$$B_{\\mathrm{id}} = \\frac{R_b}{2k}, \\quad B_{\\mathrm{RRC}} = \\frac{R_b}{2k}(1+\\alpha), \\quad \\eta_{\\mathrm{RRC}} = \\frac{2k}{1+\\alpha}\\;[\\text{bps/Hz}]$$", note: "Với $k = \\log_2 m$ và tỷ số $\\eta_{\\mathrm{id}}/\\eta_{\\mathrm{RRC}} = 1 + \\alpha$." },
    { name: "Băng thông & hiệu suất phổ m-ASK (thông dải)", expr: "$$B_{\\mathrm{pass,id}} = \\frac{R_b}{k}, \\quad B_{\\mathrm{pass,RRC}} = \\frac{R_b}{k}(1+\\alpha), \\quad \\eta_{\\mathrm{ASK}} = \\frac{k}{1+\\alpha}\\;[\\text{bps/Hz}]$$", note: "Gấp đôi băng thông so với $m$-PAM băng gốc; rất nhạy fading biên độ." },
    { name: "Biểu đồ mắt (Eye Diagram)", expr: "Độ mở dọc $\\propto$ <b>noise margin</b> &nbsp;|&nbsp; Độ mở ngang $\\propto$ <b>khả năng chịu jitter</b>", note: "Dùng xác định thời điểm lấy mẫu tối ưu tại đầu ra bộ lọc phối hợp." }
  ],
  11: [
    { name: "Tín hiệu m-PSK & khoảng cách cực tiểu", expr: "$$s_i(t) = \\sqrt{\\frac{2E_s}{T}}\\cos(2\\pi f_0 t + \\theta_i), \\qquad d_{\\min} = 2\\sqrt{E_s}\\sin\\!\\left(\\frac{\\pi}{m}\\right)$$", note: "Góc pha $\\theta_i = \\theta_0 + \\frac{2\\pi i}{m}$. Mọi điểm cùng nằm trên vòng tròn bán kính $\\sqrt{E_s}$." },
    { name: "Cặp sóng mang cầu phương I/Q", expr: "$$s(t) = \\alpha_I\\sqrt{\\frac{2}{T}}p(t)\\cos(2\\pi f_0 t) - \\alpha_Q\\sqrt{\\frac{2}{T}}p(t)\\sin(2\\pi f_0 t)$$", note: "Số chiều chòm sao $m$-PSK ($m \\ge 4$) luôn là $D = 2$." },
    { name: "SER & BER của 4-PSK (QPSK)", expr: "$$P_e = 2Q\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right) - Q^2\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right), \\qquad P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$", note: "Với mã Gray, BER của 4-PSK bằng đúng BER của 2-PSK!" },
    { name: "Xấp xỉ BER của m-PSK (m ≥ 8, Gray)", expr: "$$P_b \\approx \\frac{1}{\\log_2 m}\\operatorname{erfc}\\!\\left(\\sqrt{\\log_2 m\\cdot\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{m}\\right)$$", note: "8-PSK: hệ số $\\approx 0.439$; 16-PSK: hệ số $\\approx 0.152$." },
    { name: "Băng thông & hiệu suất phổ m-PSK (thông dải)", expr: "$$B_{\\mathrm{id}} = \\frac{R_b}{k}, \\quad B_{\\mathrm{RRC}} = \\frac{R_b}{k}(1+\\alpha), \\quad \\eta_{\\mathrm{RRC}} = \\frac{k}{1+\\alpha}\\;[\\text{bps/Hz}]$$", note: "Tốc độ bit cực đại trong băng $B$: $R_b = \\dfrac{kB}{1+\\alpha}$ ($k = \\log_2 m$)." }
  ]
};
