window.IT4593 = window.IT4593 || {};
window.IT4593.THEORY_NOTES = window.IT4593.THEORY_NOTES || [];

window.IT4593.THEORY_NOTES.push({
  chapter: 4,
  title: "Không gian tín hiệu",
  slide: "Lec04.1",
  summary: "Chương này xây dựng nền tảng hình học cho bài toán nhận dạng tín hiệu ở phía thu: quá trình ngẫu nhiên ergodic, mô hình kênh truyền thông AWGN (đáp ứng tần số H(f) = 1, mật độ phổ N₀/2, tự tương quan (N₀/2)δ(τ)), cơ sở trực chuẩn, thuật toán Gram–Schmidt, không gian tín hiệu đẳng cấu với ℝᵈ (bảo toàn năng lượng theo định lý Parseval, khoảng cách và góc), rời rạc hóa tín hiệu liên tục thành vector, cùng các chỉ số năng lượng chùm tín hiệu Eₛᵢ, Eₛ và E_b.",
  sections: [
    {
      heading: "4.1 Quá trình ngẫu nhiên có tính ergodic",
      bodyHtml: `
        <p>Trong lĩnh vực truyền thông kỹ thuật số, bài toán trọng tâm sau khi mô tả hệ thống và biểu diễn tín hiệu là <b>nhận dạng tín hiệu ở phía thu</b> khi tín hiệu bị tác động bởi nhiễu kênh truyền. Thay vì xử lý trực tiếp trên dạng sóng liên tục phức tạp, ta biểu diễn tín hiệu dưới dạng vector trong không gian Euclid. Trước hết cần nắm khái niệm về <b>tính chất ergodic</b> của quá trình ngẫu nhiên — cơ sở để mô hình hóa và đo đạc nhiễu trong thực tế.</p>
        <div class="th-def">
          <h4>Định nghĩa: Quá trình ngẫu nhiên và tính ergodic</h4>
          <p>Một <b>quá trình ngẫu nhiên</b> là tập hợp các biến ngẫu nhiên theo thời gian (các hiện thực/mẫu) $\\{x_1(t), x_2(t), \\dots, x_n(t), \\dots\\}$. Quá trình ngẫu nhiên $X(t)$ được gọi là có tính chất <b>ergodic</b> nếu các đặc trưng thống kê của nó có thể suy ra từ một chuỗi các mẫu đủ dài theo thời gian của chỉ một hiện thực duy nhất; nói cách khác, <b>giá trị trung bình theo thời gian bằng giá trị trung bình theo tập hợp</b> tại một thời điểm $t$ bất kỳ.</p>
        </div>
        <p>Xét mẫu (hiện thực) thứ $n$ là $x_n(t)$. <b>Giá trị trung bình theo thời gian</b> trong khoảng $[0, T]$ được định nghĩa là:</p>
        $$\\bar{X}_{nT} = \\frac{1}{T} \\int_{0}^{T} x_n(t)\\,dt \\qquad (4.1)$$
        <p>Khi cho khoảng quan sát tiến tới vô cùng, giá trị trung bình chính xác theo thời gian của mẫu $x_n(t)$ là:</p>
        $$\\bar{X}_n = \\lim_{T \\to \\infty} \\bar{X}_{nT} \\qquad (4.2)$$
        <p>Mặt khác, xét $N$ mẫu của quá trình $X(t) = \\{x_1(t), x_2(t), \\dots, x_n(t), \\dots\\}$ tại cùng một thời điểm cố định $t$. <b>Giá trị trung bình theo tập hợp</b> (ensemble average) của $N$ mẫu là:</p>
        $$\\bar{X}_N = \\frac{1}{N} \\sum_{n=1}^{N} x_n(t) \\qquad (4.3)$$
        <p>Khi số lượng mẫu tiến tới vô cùng, giá trị trung bình tập hợp tại thời điểm $t$ (với quá trình dừng thì không phụ thuộc $t$) là:</p>
        $$\\bar{X} = \\lim_{N \\to \\infty} \\bar{X}_N \\qquad (4.4)$$
        <div class="th-thm">
          <h4>Điều kiện ergodic</h4>
          <p>Quá trình ngẫu nhiên $X(t)$ có tính ergodic (về kỳ vọng) khi và chỉ khi:</p>
          $$\\bar{X} = \\bar{X}_n$$
        </div>
        <div class="th-note">
          <h4>Ý nghĩa thực tiễn</h4>
          <p>Trong thực tế không thể quan sát đồng thời vô số hiện thực độc lập của một quá trình nhiễu. Nhờ giả định <b>ergodicity</b>, các tham số thống kê như kỳ vọng, phương sai và hàm tự tương quan đều có thể ước lượng trực tiếp từ <b>một mẫu duy nhất $x_n(t)$ quan sát đủ lâu theo thời gian</b>. Điều này làm nền tảng cho lọc thích nghi, phân tích phổ công suất và thiết kế bộ thu.</p>
        </div>
      `,
      svg: null
    },
    {
      heading: "4.2 Kênh truyền thông AWGN",
      bodyHtml: `
        <p>Trong mô hình truyền thông số, chuỗi dữ liệu nhị phân đầu vào $\\boldsymbol{u}_T$ được bộ phát (Modulator) chuyển đổi thành dạng sóng $s(t)$ và truyền qua kênh đến bộ thu. Sau khi đi qua kênh nhiễu, tín hiệu thu được là $r(t)$, đi qua bộ lọc thu (Receiver Filter) và bộ gán nhãn nhị phân (Decision Device) để khôi phục dữ liệu ban đầu.</p>
        <div class="th-def">
          <h4>Kênh nhiễu trắng Gaussian cộng (AWGN)</h4>
          <p>Mô hình kênh <b>Additive White Gaussian Noise (AWGN)</b> mô tả toán học nhiễu phát sinh trong kênh truyền và đầu thu với 3 đặc tính cơ bản:</p>
          <ol>
            <li><b>Tuyến tính và bất biến theo thời gian (LTI):</b> tuân theo nguyên lý xếp chồng và không đổi đặc tính theo thời gian.</li>
            <li><b>Đáp ứng tần số lý tưởng:</b> $H(f) = 1$ trên toàn dải tần (không gây méo biên độ, méo pha hay suy hao do khoảng cách, vật chắn).</li>
            <li><b>Nhiễu trắng Gaussian cộng:</b> tín hiệu thu tại đầu ra kênh là tổng tuyến tính giữa tín hiệu phát và tạp âm:
              $$r(t) = s(t) + n(t)$$
            </li>
          </ol>
        </div>
        <p>Các đặc trưng thống kê cốt lõi của tạp âm $n(t)$:</p>
        <ul>
          <li>$n(t)$ là một <b>quá trình ngẫu nhiên ergodic</b>.</li>
          <li>Tại mỗi thời điểm $t$, $n(t)$ tuân theo phân phối chuẩn (Gaussian) với kỳ vọng bằng không: $\\mathbb{E}\\{n(t)\\} = \\mu = 0$.</li>
          <li><b>Mật độ phổ công suất (PSD) hai phía</b> là hằng số trên mọi tần số (vì vậy gọi là nhiễu <i>trắng</i> — chứa đều năng lượng mọi tần số như ánh sáng trắng):
            $$G_n(f) = \\frac{N_0}{2}, \\quad \\forall f \\in (-\\infty, +\\infty)$$
            trong đó $N_0 = kT$ (W/Hz hoặc J) với $k = 1.38 \\times 10^{-23}$ J/K là hằng số Boltzmann và $T$ là nhiệt độ tuyệt đối (Kelvin).</li>
          <li><b>Hàm tự tương quan</b> (là biến đổi Fourier ngược của $G_n(f) = N_0/2$):
            $$R_n(\\tau) = \\mathbb{E}\\{n(t)n(t+\\tau)\\} = \\mathcal{F}^{-1}\\{G_n(f)\\} = \\frac{N_0}{2}\\,\\delta(\\tau)$$
            Trong đó $\\delta(\\tau)$ là hàm xung Dirac: các mẫu nhiễu tại hai thời điểm khác nhau ($\\tau \\ne 0$) hoàn toàn không tương quan (và do phân phối đồng thời Gaussian nên <b>độc lập thống kê</b>).</li>
        </ul>
        <div class="th-thm">
          <h4>Định lý giới hạn trung tâm (Central Limit Theorem — CLT)</h4>
          <p>Nếu ta có một tập hợp $N$ biến ngẫu nhiên <b>độc lập thống kê</b> và có <b>cùng phân phối xác suất</b>, thì khi $N \\to \\infty$, phân phối của tổng chúng sẽ hội tụ về <b>phân phối Gaussian</b>.</p>
        </div>
        <div class="th-note">
          <h4>Lưu ý về giả định CLT và bài toán tại đầu thu</h4>
          <ul>
            <li>Nhiễu thực tế là tổng hợp của rất nhiều nguồn nhiễu độc lập từ thiết bị điện tử và môi trường. Giả định "cùng phân phối" không phải lúc nào cũng hoàn toàn chắc chắn, nhưng về mặt kỹ thuật vẫn được chấp nhận tốt để mô hình hóa bằng phân phối Gauss.</li>
            <li>Tại đầu thu, việc khôi phục chuỗi bit $\\boldsymbol{u}_T$ từ $r(t)$ được chia làm <b>2 bước chính</b>: (1) từ $r(t)$ ước lượng lại tín hiệu $s(t)$ — đây là <i>bước khó</i> cần đến không gian tín hiệu và lý thuyết ra quyết định; (2) từ $s(t)$ ánh xạ ngược về $\\boldsymbol{u}_T$ — đây là <i>bước đơn giản</i> dựa vào bảng gán nhãn nhị phân.</li>
          </ul>
        </div>
      `,
      svg: null
    },
    {
      heading: "4.3 Cơ sở trực chuẩn",
      bodyHtml: `
        <p>Xét chùm tín hiệu (constellation) gồm $m$ dạng sóng xác định trên chu kỳ $[0, T]$:</p>
        $$M = \\{s_1(t), \\dots, s_i(t), \\dots, s_m(t)\\}$$
        <p>Mục tiêu là xây dựng một <b>cơ sở trực chuẩn</b> $B$ gồm số lượng tối thiểu các hàm cơ sở để mọi tín hiệu $s_i(t) \\in M$ đều biểu diễn được như tổ hợp tuyến tính của chúng, từ đó hình thành không gian tín hiệu $S$ sinh bởi $B$.</p>
        <div class="th-def">
          <h4>Tích vô hướng và Cơ sở trực chuẩn</h4>
          <p>Với hai tín hiệu thực $x(t), y(t)$ trên chu kỳ $[0, T]$, <b>tích vô hướng</b> (inner product) được định nghĩa là:</p>
          $$\\langle x(t), y(t) \\rangle = \\int_{0}^{T} x(t) y(t)\\,dt$$
          <p>Tập hợp $B = \\{b_1(t), \\dots, b_j(t), \\dots, b_d(t)\\}$ (với $d \\le m$, nhiều tài liệu ký hiệu số chiều là $N$ và hàm cơ sở là $\\varphi_j(t)$) là một <b>cơ sở trực chuẩn</b> (orthonormal basis) của chùm tín hiệu $M$ khi và chỉ khi:</p>
          $$\\langle b_i(t), b_j(t) \\rangle = \\int_{0}^{T} b_i(t) b_j(t)\\,dt = \\delta_{ij} = \\begin{cases} 1, &amp; i = j \\\\ 0, &amp; i \\ne j \\end{cases} \\qquad (4.5\\text{--}4.7)$$
          <p>Điều kiện trên gộp hai tính chất quan trọng:</p>
          <ul>
            <li><b>Trực giao đôi một (4.6):</b> $\\int_{0}^{T} b_j(t) b_i(t)\\,dt = 0, \\quad \\forall j \\ne i$.</li>
            <li><b>Năng lượng đơn vị (4.7):</b> $E\\{b_j(t)\\} = \\int_{0}^{T} b_j^2(t)\\,dt = 1, \\quad \\forall j \\in \\{1, \\dots, d\\}$.</li>
          </ul>
        </div>
        <p>Khi đó, $d$ là số phần tử <b>nhỏ nhất</b> đủ để biểu diễn mỗi tín hiệu $s_i(t) \\in M$ dưới dạng tổ hợp tuyến tính với hệ số thực:</p>
        $$s_i(t) = \\sum_{j=1}^{d} s_{ij} b_j(t), \\qquad s_{ij} \\in \\mathbb{R} \\qquad (4.8)$$
        <p>Chú ý rằng luôn có $d \\le m$. Với các chùm tín hiệu đơn giản, ta có thể nhận ra ngay cơ sở trực chuẩn $B$ bằng trực giác; nhưng với chùm tín hiệu phức tạp bất kỳ, ta cần một quy trình tổng quát: <b>thuật toán Gram–Schmidt</b>.</p>
      `,
      svg: null
    },
    {
      heading: "4.4 Thuật toán Gram–Schmidt",
      bodyHtml: `
        <p>Cho chùm tín hiệu $M = \\{s_1(t), \\dots, s_i(t), \\dots, s_m(t)\\}$ trên $[0, T]$. Thuật toán <b>Gram–Schmidt</b> xây dựng cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$ từng bước như sau:</p>
        <div class="th-def">
          <h4>Các bước thực hiện thuật toán Gram–Schmidt</h4>
          <ol>
            <li><b>Bước 1 (Khởi tạo từ $s_1(t)$):</b> Đặt vector trung gian (versor) thứ nhất:
              $$b_1^*(t) = s_1(t) \\qquad (4.9)$$
              Nếu $b_1^*(t) = 0$ thì đặt $b_1(t) = 0$ và không đưa vào cơ sở $B$. Ngược lại, chuẩn hóa theo căn bậc hai năng lượng:
              $$b_1(t) = \\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}} \\qquad (4.10)$$
              trong đó $E\\{b_1^*(t)\\} = \\int_0^T (b_1^*(t))^2\\,dt$. Dễ thấy $b_1(t)$ có năng lượng đơn vị:
              $$E\\{b_1(t)\\} = \\int_{0}^{T} \\left(\\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}}\\right)^2 dt = \\frac{\\int_0^T (b_1^*(t))^2\\,dt}{E\\{b_1^*(t)\\}} = 1 \\qquad (4.11)$$
            </li>
            <li><b>Bước 2 (Xử lý $s_2(t)$):</b> Tính phép chiếu của $s_2(t)$ lên $b_1(t)$:
              $$s_{21} = \\int_{0}^{T} s_2(t) b_1(t)\\,dt \\qquad (4.12)$$
              Loại bỏ thành phần cùng phương với $b_1(t)$ để lấy phần <i>trực giao</i> (thông tin riêng biệt của $s_2(t)$):
              $$b_2^*(t) = s_2(t) - s_{21} b_1(t) \\qquad (4.13)$$
              <ul>
                <li>Nếu $b_2^*(t) = 0$: $s_2(t)$ tỷ lệ (phụ thuộc tuyến tính) với $b_1(t)$, đặt $b_2(t) = 0$ và <b>không thêm</b> vector mới vào $B$.</li>
                <li>Nếu $b_2^*(t) \\ne 0$: chuẩn hóa để được vector cơ sở mới:
                  $$b_2(t) = \\frac{b_2^*(t)}{\\sqrt{E\\{b_2^*(t)\\}}} \\qquad (4.14)$$
                </li>
              </ul>
            </li>
            <li><b>Bước thứ $i$ (với $3 \\le i \\le m$):</b> Tính $i - 1$ hệ số chiếu của $s_i(t)$ lên tất cả các vector cơ sở đã có trước đó:
              $$s_{ij} = \\int_{0}^{T} s_i(t) b_j(t)\\,dt, \\qquad 1 \\le j \\le i - 1 \\qquad (4.15)$$
              Tính thành phần trực giao còn lại:
              $$b_i^*(t) = s_i(t) - \\sum_{j=1}^{i-1} s_{ij} b_j(t) \\qquad (4.16)$$
              Nếu $b_i^*(t) = 0$ thì $s_i(t)$ phụ thuộc tuyến tính vào các vector cơ sở trước đó (bỏ qua). Nếu $b_i^*(t) \\ne 0$, chuẩn hóa:
              $$b_i(t) = \\frac{b_i^*(t)}{\\sqrt{E\\{b_i^*(t)\\}}} \\qquad (4.17)$$
            </li>
            <li><b>Bước cuối cùng:</b> Loại bỏ toàn bộ các phần tử $b_i(t) = 0$ và đánh lại chỉ số liên tiếp từ $1$ đến $d$ ($d \\le m$). Thu được cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$.</li>
          </ol>
        </div>
        <div class="th-note">
          <h4>Hai nhận xét quan trọng</h4>
          <ul>
            <li>Có thể tách riêng 2 giai đoạn: (a) tìm $d$ vector <i>trực giao</i> trước, rồi (b) <i>chuẩn hóa</i> từng vector để thu được cơ sở trực chuẩn.</li>
            <li><b>Cơ sở trực chuẩn $B$ không là duy nhất!</b> Nếu thay đổi tín hiệu khởi tạo (ví dụ bắt đầu từ $s_2(t)$ thay vì $s_1(t)$) hoặc thay đổi thứ tự xử lý, ta có thể thu được một cơ sở trực chuẩn khác (xoay/lật hệ trục), nhưng <b>số chiều $d$ và không gian $S$ sinh bởi $B$ là duy nhất</b>.</li>
          </ul>
        </div>
        <details class="th-ex">
          <summary>📝 Ví dụ 4.1 (Sách giáo khoa): Chùm tín hiệu đối cực BPSK M = {+P_T(t), −P_T(t)} (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Cho $M = \\{s_1(t) = +P_T(t),\\; s_2(t) = -P_T(t)\\}$ với xung chữ nhật đơn vị $P_T(t) = 1$ trên $[0, T]$ và bằng $0$ ngoài khoảng đó.</p>
            <ul>
              <li><b>Bước 1:</b> Khởi tạo $b_1^*(t) = s_1(t) = +P_T(t)$. Năng lượng:
                $$E\\{b_1^*(t)\\} = \\int_{0}^{T} (P_T(t))^2\\,dt = \\int_{0}^{T} 1\\,dt = T \\qquad (4.18)$$
                Chuẩn hóa:
                $$b_1(t) = \\frac{b_1^*(t)}{\\sqrt{E\\{b_1^*(t)\\}}} = \\frac{P_T(t)}{\\sqrt{T}} \\qquad (4.19)$$
              </li>
              <li><b>Bước 2:</b> Chiếu $s_2(t)$ lên $b_1(t)$:
                $$s_{21} = \\int_{0}^{T} s_2(t) b_1(t)\\,dt = \\int_{0}^{T} \\frac{-(P_T(t))^2}{\\sqrt{T}}\\,dt = -\\sqrt{T} \\qquad (4.20)$$
                Tìm thành phần trực giao:
                $$b_2^*(t) = s_2(t) - s_{21} b_1(t) = -P_T(t) - (-\\sqrt{T})\\frac{P_T(t)}{\\sqrt{T}} = 0 \\qquad (4.21)$$
                Do $b_2^*(t) = 0$ nên $s_2(t)$ phụ thuộc tuyến tính vào $s_1(t)$, loại bỏ $b_2(t)$.</li>
            </ul>
            <p><b>Kết luận:</b> Cơ sở trực chuẩn chỉ có $d = 1$ phần tử: $B = \\left\\{b_1(t) = \\dfrac{P_T(t)}{\\sqrt{T}}\\right\\}$ (4.22). Tọa độ các tín hiệu: $s_1 = +\\sqrt{T}$, $s_2 = -\\sqrt{T}$.</p>
          </div>
        </details>
        <details class="th-ex">
          <summary>📝 Ví dụ 4.2 (Mở rộng 2D): Áp dụng Gram–Schmidt cho 3 tín hiệu trên [0, 3] (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Cho 3 tín hiệu xung bậc thang trên $[0, 3]$ (chia làm 3 đoạn $[0,1), [1,2), [2,3)$):</p>
            <ul>
              <li>$s_1(t) = (2, 2, 0)$ (bằng $2$ trên $[0,2)$, bằng $0$ trên $[2,3)$)</li>
              <li>$s_2(t) = (2, 0, 2)$ (bằng $2$ trên $[0,1)$ và $[2,3)$, bằng $0$ trên $[1,2)$)</li>
              <li>$s_3(t) = (0, -2, 2)$ (bằng $0$ trên $[0,1)$, bằng $-2$ trên $[1,2)$, bằng $2$ trên $[2,3)$)</li>
            </ul>
            <p><i>Lưu ý:</i> với các xung hằng số trên từng khoảng độ dài $1$, tích phân $\\int_0^3 x(t)y(t)\\,dt$ trùng với tích vô hướng của bộ 3 giá trị biên độ.</p>
            <ol>
              <li><b>Bước 1 (từ $s_1$):</b> $b_1^* = s_1 = (2, 2, 0)$. Năng lượng $E\\{b_1^*\\} = 2^2 + 2^2 + 0^2 = 8 \\Rightarrow \\sqrt{E\\{b_1^*\\}} = 2\\sqrt{2}$.
                $$b_1 = \\frac{(2, 2, 0)}{2\\sqrt{2}} = \\left(\\frac{1}{\\sqrt{2}},\\; \\frac{1}{\\sqrt{2}},\\; 0\\right)$$
              </li>
              <li><b>Bước 2 (từ $s_2$):</b> Chiếu $s_2$ lên $b_1$:
                $$s_{21} = \\int_0^3 s_2(t)b_1(t)\\,dt = \\frac{2}{\\sqrt{2}} + 0 + 0 = \\sqrt{2}$$
                Phần trực giao:
                $$b_2^* = s_2 - s_{21}b_1 = (2, 0, 2) - \\sqrt{2}\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\right) = (1, -1, 2)$$
                Kiểm tra trực giao: $\\langle b_2^*, b_1 \\rangle = \\frac{1 - 1 + 0}{\\sqrt{2}} = 0$ (đúng). Năng lượng: $E\\{b_2^*\\} = 1^2 + (-1)^2 + 2^2 = 6$. Chuẩn hóa:
                $$b_2 = \\left(\\frac{1}{\\sqrt{6}},\\; -\\frac{1}{\\sqrt{6}},\\; \\frac{2}{\\sqrt{6}}\\right)$$
              </li>
              <li><b>Bước 3 (từ $s_3$):</b> Chiếu $s_3$ lên $b_1$ và $b_2$:
                $$s_{31} = 0 - \\frac{2}{\\sqrt{2}} + 0 = -\\sqrt{2}, \\qquad s_{32} = 0 + \\frac{2}{\\sqrt{6}} + \\frac{4}{\\sqrt{6}} = \\frac{6}{\\sqrt{6}} = \\sqrt{6}$$
                Phần trực giao:
                $$b_3^* = s_3 - s_{31}b_1 - s_{32}b_2 = (0, -2, 2) - (-1, -1, 0) - (1, -1, 2) = (0, 0, 0)$$
                Vì $b_3^* = 0$ nên $s_3 = s_2 - s_1$ phụ thuộc tuyến tính vào $\\{b_1, b_2\\}$!</li>
            </ol>
            <p><b>Kết luận:</b> Không gian tín hiệu có số chiều $d = 2$, cơ sở $B = \\{b_1(t), b_2(t)\\}$, và biểu diễn tọa độ là $\\boldsymbol{s}_1 = (2\\sqrt{2}, 0)$, $\\boldsymbol{s}_2 = (\\sqrt{2}, \\sqrt{6})$, $\\boldsymbol{s}_3 = (-\\sqrt{2}, \\sqrt{6})$.</p>
          </div>
        </details>
      `,
      svg: null
    },
    {
      heading: "4.5 Không gian tín hiệu",
      bodyHtml: `
        <p>Từ cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_j(t), \\dots, b_d(t)\\}$, <b>không gian tín hiệu</b> $S$ là không gian con tuyến tính sinh bởi $B$, bao gồm mọi tín hiệu có thể viết thành tổ hợp tuyến tính của các hàm cơ sở:</p>
        $$S = \\left\\{ a(t) = \\sum_{j=1}^{d} a_j b_j(t) \\;\\middle|\\; a_j \\in \\mathbb{R} \\right\\} \\qquad (4.23)$$
        <div class="th-thm">
          <h4>Tính đẳng cấu $S \\cong \\mathbb{R}^d$ (hoặc $\\mathbb{R}^N$)</h4>
          <p>Ánh xạ tọa độ $\\Phi: S \\to \\mathbb{R}^d$ đưa $a(t) = \\sum_{j=1}^d a_j b_j(t)$ thành vector $\\boldsymbol{a} = (a_1, \\dots, a_d)$ là một <b>đẳng cấu không gian Euclid</b> (isometry). Nhờ tính trực chuẩn $\\langle b_i, b_j \\rangle = \\delta_{ij}$, ánh xạ này bảo toàn mọi cấu trúc hình học:</p>
          <ul>
            <li><b>Bảo toàn tích vô hướng:</b> $\\langle a(t), c(t) \\rangle = \\int_0^T a(t)c(t)\\,dt = \\sum_{j=1}^d a_j c_j = \\boldsymbol{a} \\cdot \\boldsymbol{c}$.</li>
            <li><b>Bảo toàn năng lượng / chuẩn (Parseval):</b> $\\int_0^T a^2(t)\\,dt = \\sum_{j=1}^d a_j^2 = \\|\\boldsymbol{a}\\|^2$.</li>
            <li><b>Bảo toàn khoảng cách Euclid:</b> $\\int_0^T (a(t) - c(t))^2\\,dt = \\sum_{j=1}^d (a_j - c_j)^2 = \\|\\boldsymbol{a} - \\boldsymbol{c}\\|^2$.</li>
            <li><b>Bảo toàn góc:</b> $\\cos\\theta = \\dfrac{\\langle a(t), c(t) \\rangle}{\\sqrt{E_a E_c}} = \\dfrac{\\boldsymbol{a} \\cdot \\boldsymbol{c}}{\\|\\boldsymbol{a}\\|\\,\\|\\boldsymbol{c}\\|}$.</li>
          </ul>
        </div>
        <div class="th-note">
          <h4>Ví dụ 4.3 (Ví dụ 4.2 trong sách giáo khoa)</h4>
          <p>Với cơ sở trực chuẩn $B = \\left\\{b_1(t) = +\\dfrac{1}{\\sqrt{T}} P_T(t)\\right\\}$ ($d = 1$), không gian tín hiệu là tập tất cả các xung chữ nhật có biên độ tùy ý trên $[0, T]$:</p>
          $$S = \\left\\{ \\frac{a_1}{\\sqrt{T}} P_T(t) \\;\\middle|\\; a_1 \\in \\mathbb{R} \\right\\}$$
        </div>
      `,
      svg: null
    },
    {
      heading: "4.6 Rời rạc hóa tín hiệu",
      bodyHtml: `
        <p>Rời rạc hóa tín hiệu là bước chuyển đổi <b>tương đương hai chiều (không mất thông tin)</b> giữa dạng sóng liên tục $a(t) \\in S$ và vector thực $d$ chiều $\\boldsymbol{a} \\in \\mathbb{R}^d$ thông qua cơ sở trực chuẩn $B$:</p>
        $$a(t) = \\sum_{j=1}^{d} a_j b_j(t) \\quad \\longleftrightarrow \\quad \\boldsymbol{a} = (a_1, \\dots, a_j, \\dots, a_d) \\in \\mathbb{R}^d \\qquad (4.24\\text{--}4.25)$$
        <ul>
          <li><b>Chiều phân tích (chiếu liên tục → rời rạc):</b> tìm tọa độ $a_j$ bằng cách chiếu $a(t)$ lên từng hàm cơ sở $b_j(t)$:
            $$a_j = \\int_{0}^{T} a(t) b_j(t)\\,dt, \\qquad j = 1, \\dots, d \\qquad (4.26)$$
          </li>
          <li><b>Chiều tổng hợp (tái tạo rời rạc → liên tục):</b> nhân mỗi hệ số $a_j$ với $b_j(t)$ rồi cộng lại theo (4.24).</li>
        </ul>
        <p>Áp dụng cho từng tín hiệu trong chùm $M = \\{s_1(t), \\dots, s_m(t)\\}$, ta thu được tương ứng 1–1:</p>
        $$s_i(t) \\longleftrightarrow \\boldsymbol{s}_i = (s_{i1}, \\dots, s_{ij}, \\dots, s_{id}) \\in \\mathbb{R}^d \\qquad (4.27)$$
        $$s_{ij} = \\int_{0}^{T} s_i(t) b_j(t)\\,dt \\qquad (4.28), \\qquad s_i(t) = \\sum_{j=1}^{d} s_{ij} b_j(t) \\qquad (4.29)$$
        <p>Toàn bộ chùm tín hiệu trong miền rời rạc là tập $m$ vector $\\bar{M} = \\{\\boldsymbol{s}_1, \\dots, \\boldsymbol{s}_i, \\dots, \\boldsymbol{s}_m\\} \\subset \\mathbb{R}^d$ (khi xếp $m$ vector này thành các cột ta thu được ma trận kích thước $d \\times m$).</p>
        <p>Về mặt hình học: nếu $d = 1$ thì $S$ biểu diễn trên một đường thẳng (1D, ví dụ BPSK, $m$-PAM); nếu $d = 2$ thì $S$ biểu diễn trên mặt phẳng (2D, ví dụ QPSK, $m$-PSK, $m$-QAM). Trong mọi trường hợp, chỉ cần biểu diễn bằng <b>biểu đồ chùm tín hiệu (constellation diagram)</b> là nắm trọn cấu trúc hình học.</p>
      `,
      svg: null
    },
    {
      heading: "4.7 Năng lượng chùm tín hiệu",
      bodyHtml: `
        <p>Cho tín hiệu $a(t) \\in S$ tương ứng với vector $\\boldsymbol{a} = (a_1, \\dots, a_d) \\in \\mathbb{R}^d$. Năng lượng của tín hiệu liên tục trong chu kỳ $T$ là $E_{a(t)} = \\int_0^T a^2(t)\\,dt$ (4.31), và năng lượng của vector rời rạc là $E_{\\boldsymbol{a}} = \\sum_{j=1}^d a_j^2$ (4.34).</p>
        <div class="th-thm">
          <h4>Định lý 4.1 (Bảo toàn năng lượng — Parseval)</h4>
          <p>Năng lượng của tín hiệu $a(t) \\in S$ được bảo toàn nguyên vẹn qua phép chiếu lên cơ sở trực chuẩn $B$:</p>
          $$E_{a(t)} = E_{\\boldsymbol{a}} \\qquad (4.35)$$
          <p><b>Chứng minh:</b> Thay khai triển $a(t) = \\sum_{j=1}^d a_j b_j(t)$ vào (4.31):</p>
          $$\\begin{aligned}
          E_{a(t)} &= \\int_{0}^{T} a^2(t)\\,dt = \\int_{0}^{T} \\left(\\sum_{j=1}^{d} a_j b_j(t)\\right)\\left(\\sum_{k=1}^{d} a_k b_k(t)\\right) dt \\\\
          &= \\sum_{j=1}^{d} \\sum_{k=1}^{d} a_j a_k \\underbrace{\\int_{0}^{T} b_j(t) b_k(t)\\,dt}_{\\delta_{jk}} = \\sum_{j=1}^{d} a_j^2 \\underbrace{\\int_{0}^{T} b_j^2(t)\\,dt}_{=\\,1} = \\sum_{j=1}^{d} a_j^2 = E_{\\boldsymbol{a}}
          \\end{aligned} \\qquad (4.37)$$
        </div>
        <p>Áp dụng cho chùm tín hiệu rời rạc $\\bar{M} = \\{\\boldsymbol{s}_1, \\dots, \\boldsymbol{s}_m\\} \\subset \\mathbb{R}^d$ (lưu ý bản in PDF có lỗi gõ $\\boldsymbol{s}_d$, chỉ số đúng phải là $\\boldsymbol{s}_m$):</p>
        <table class="fc-table">
          <thead>
            <tr>
              <th>Đại lượng</th>
              <th>Công thức</th>
              <th>Ý nghĩa</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Năng lượng từng ký hiệu $E_{s_i}$</td>
              <td>$$E_{s_i} = \\sum_{j=1}^{d} s_{ij}^2 = \\|\\boldsymbol{s}_i\\|^2 \\quad (4.39)$$</td>
              <td>Bình phương khoảng cách từ điểm $\\boldsymbol{s}_i$ đến gốc tọa độ.</td>
            </tr>
            <tr>
              <td>Năng lượng trung bình $E_s$ (tổng quát)</td>
              <td>$$E_s = \\sum_{i=1}^{m} \\Pr(\\boldsymbol{s}_i)\\, E_{s_i} \\quad (4.40)$$</td>
              <td>Kỳ vọng năng lượng ký hiệu theo phân phối xác suất phát $\\Pr(\\boldsymbol{s}_i)$.</td>
            </tr>
            <tr>
              <td>Năng lượng trung bình $E_s$ (đồng đều)</td>
              <td>$$E_s = \\frac{1}{m} \\sum_{i=1}^{m} E_{s_i} \\quad (4.41)$$</td>
              <td>Khi dữ liệu nhị phân lý tưởng $\\boldsymbol{v} \\in H^k$ đồng xác suất, $\\Pr(\\boldsymbol{s}_i) = 1/m$.</td>
            </tr>
            <tr>
              <td>Năng lượng trên mỗi bit $E_b$</td>
              <td>$$E_b = \\frac{E_s}{k} = \\frac{E_s}{\\log_2 m} \\quad (4.42)$$</td>
              <td>Chuẩn năng lượng để so sánh công bằng các sơ đồ điều chế có bậc $m$ khác nhau.</td>
            </tr>
            <tr>
              <td>Khoảng cách Euclid $d_E(\\boldsymbol{s}_i, \\boldsymbol{s}_l)$</td>
              <td>$$d_E(\\boldsymbol{s}_i, \\boldsymbol{s}_l) = \\sqrt{\\sum_{j=1}^{d} (s_{ij} - s_{lj})^2}$$</td>
              <td>Quyết định khả năng chống nhiễu (càng lớn, tỷ lệ lỗi ký hiệu càng nhỏ).</td>
            </tr>
            <tr>
              <td>Khoảng cách Hamming $d_H(\\boldsymbol{v}_i, \\boldsymbol{v}_l)$</td>
              <td>Số vị trí bit khác nhau giữa hai nhãn nhị phân</td>
              <td>Dùng để đánh giá chất lượng gán nhãn (ví dụ gán nhãn Gray để $d_{\\min}$ ứng với $d_H = 1$).</td>
            </tr>
          </tbody>
        </table>
        <details class="th-ex">
          <summary>📝 Ví dụ 4.4: Tính Eₛᵢ, Eₛ, E_b và d_min cho chùm tín hiệu QPSK / 4-QAM (bấm để xem lời giải)</summary>
          <div class="th-ex-body">
            <p>Xét chùm tín hiệu 4 điểm (xem hình bên dưới) với gán nhãn Gray: $\\boldsymbol{s}_1 = (1, 1)$ ứng với <code>00</code>, $\\boldsymbol{s}_2 = (-1, 1)$ ứng với <code>01</code>, $\\boldsymbol{s}_3 = (-1, -1)$ ứng với <code>11</code>, $\\boldsymbol{s}_4 = (1, -1)$ ứng với <code>10</code>. Giả sử xác suất truyền bằng nhau $\\Pr(\\boldsymbol{s}_i) = 1/4$.</p>
            <ul>
              <li>Năng lượng từng tín hiệu: $E_{s_1} = E_{s_2} = E_{s_3} = E_{s_4} = 1^2 + 1^2 = 2$.</li>
              <li>Năng lượng trung bình chùm tín hiệu: $E_s = \\frac{1}{4}(2 + 2 + 2 + 2) = 2$.</li>
              <li>Số bit trên mỗi ký hiệu: $k = \\log_2 m = \\log_2 4 = 2$ bit/ký hiệu.</li>
              <li>Năng lượng trung bình trên mỗi bit: $E_b = \\dfrac{E_s}{k} = \\dfrac{2}{2} = 1$.</li>
              <li>Khoảng cách Euclid tối thiểu giữa hai điểm lân cận: $d_{\\min} = \\sqrt{(1 - (-1))^2 + (1 - 1)^2} = 2 = \\sqrt{2E_s} = 2\\sqrt{E_b}$.</li>
              <li>Kiểm tra gán nhãn Gray: mọi cặp điểm kề nhau (cách $d_{\\min} = 2$) chỉ khác đúng <b>1 bit</b> ($d_H = 1$), giúp giảm tối đa tỷ lệ lỗi bit (BER) khi xảy ra nhầm lẫn sang ký hiệu lân cận.</li>
            </ul>
          </div>
        </details>
      `,
      svg: {
        kind: "constellation",
        dim: 2,
        xRange: [-2, 2],
        yRange: [-2, 2],
        points: [
          { x: 1, y: 1, label: "s₁ (00)" },
          { x: -1, y: 1, label: "s₂ (01)" },
          { x: -1, y: -1, label: "s₃ (11)" },
          { x: 1, y: -1, label: "s₄ (10)" }
        ],
        caption: "Chùm tín hiệu 4-QAM/QPSK trong không gian 2D (tất cả có cùng năng lượng Eₛ = 2, E_b = 1)"
      }
    },
    {
      heading: "4.8 Tổng kết chương",
      bodyHtml: `
        <ul>
          <li><b>Tính ergodic</b> cho phép ước lượng các đặc trưng thống kê (trung bình, phương sai, tự tương quan) của quá trình nhiễu từ một hiện thực duy nhất quan sát đủ lâu theo thời gian.</li>
          <li><b>Kênh AWGN</b> là kênh LTI lý tưởng ($H(f) = 1$) chỉ thêm nhiễu trắng Gaussian cộng có kỳ vọng $0$, mật độ phổ hai phía $G_n(f) = N_0/2$ và hàm tự tương quan $R_n(\\tau) = (N_0/2)\\delta(\\tau)$.</li>
          <li><b>Cơ sở trực chuẩn $B = \\{b_1(t), \\dots, b_d(t)\\}$</b> ($d \\le m$) thỏa $\\langle b_i, b_j \\rangle = \\delta_{ij}$ là cầu nối biến mỗi tín hiệu liên tục trong không gian $S$ thành một vector thực trong $\\mathbb{R}^d$.</li>
          <li><b>Thuật toán Gram–Schmidt</b> xây dựng cơ sở trực chuẩn một cách hệ thống từ mọi chùm tín hiệu $M$; cơ sở không duy nhất nhưng số chiều $d$ và không gian $S$ là duy nhất.</li>
          <li><b>Định lý Parseval</b> đảm bảo phép chiếu lên cơ sở trực chuẩn bảo toàn nguyên vẹn tích vô hướng, năng lượng, khoảng cách Euclid và góc giữa các tín hiệu.</li>
          <li>Các chỉ số <b>$E_{s_i}$, $E_s$, $E_b = E_s / \\log_2 m$</b>, khoảng cách Euclid và khoảng cách Hamming là thước đo chuẩn để phân tích và so sánh các sơ đồ điều chế (nền tảng cho Chương 5 và 6).</li>
        </ul>
      `,
      svg: null
    }
  ],
  examTraps: [
    "Quên chuẩn hóa năng lượng trong Gram–Schmidt: sau khi tìm bᵢ*(t) trực giao, BẮT BUỘC phải chia cho √E{bᵢ*(t)}, không phải chia cho E{bᵢ*(t)}.",
    "Nhầm số chiều d với số ký hiệu m: luôn có d ≤ m. Nếu gặp bᵢ*(t) = 0 thì sᵢ(t) phụ thuộc tuyến tính — phải loại bỏ và không tăng số chiều d.",
    "Nhầm mật độ phổ nhiễu trắng hai phía N₀/2 với N₀: với AWGN hai phía, Gₙ(f) = N₀/2 và Rₙ(τ) = (N₀/2)δ(τ), dẫn tới phương sai từng chiều ở Chương 5 là σ² = N₀/2.",
    "Tính E_b sai khi các tín hiệu KHÔNG đồng xác suất: phải dùng công thức tổng quát Eₛ = ∑ Pr(sᵢ)Eₛᵢ thay vì (1/m)∑ Eₛᵢ, sau đó mới chia cho k = log₂(m).",
    "Lỗi gõ trong giáo trình (PDF): ở (4.30) M̄ ⊂ ℝᵈ (m vector d chiều ghép thành ma trận d×m), và ở (4.38) phần tử cuối của M là sₘ chứ không phải s_d.",
    "Quên rằng cơ sở trực chuẩn B không duy nhất: đề thi đổi thứ tự chọn s₁ sẽ ra bộ bⱼ(t) khác nhau nhưng cùng số chiều d và cùng mọi khoảng cách Euclid d_E(sᵢ, sₗ)."
  ]
});
