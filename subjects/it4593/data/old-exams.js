window.IT4593 = window.IT4593 || {};

window.IT4593.OLD_EXAMS = [
  // ---------- Chương 1 ----------
  {
    id: "old_001",
    chapter: 1,
    topic: "Cấu trúc hệ thống truyền thông",
    source: "Chữa đề CK các kỳ · #c0c15d",
    type: "mc",
    q: "Một hệ thống truyền thông hoàn chỉnh (từ đầu vào đến đầu ra) bao gồm những khối chính nào?",
    svg: null,
    opts: [
      "Nguồn tin, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra.",
      "Bản tin, Bộ phát, Kênh truyền, Bộ thu.",
      "Bộ chuyển đổi đầu vào, Bộ phát, Kênh truyền, Bộ thu, Bộ chuyển đổi đầu ra.",
      "Bộ phát, Kênh truyền, Bộ thu."
    ],
    ans: 2,
    hint: "Bao gồm cả khâu chuyển đổi tín hiệu vật lý sang điện/số ở đầu vào và ngược lại ở đầu ra.",
    exp: "Mô hình tổng quát đầy đủ của hệ thống truyền thông gồm 5 khối lớn: <b>Bộ chuyển đổi đầu vào → Bộ phát → Kênh truyền → Bộ thu → Bộ chuyển đổi đầu ra</b>."
  },
  {
    id: "old_002",
    chapter: 1,
    topic: "Điều kiện hệ thống số tốt",
    source: "Chữa đề CK các kỳ · #dde562 & Ôn tập",
    type: "ms",
    q: "Những điều kiện nào sau đây cần được tối ưu đồng thời để xây dựng một hệ thống truyền thông kỹ thuật số tốt?",
    svg: null,
    opts: [
      "Tốc độ truyền dữ liệu cao.",
      "Độ tin cậy cao (BER thấp).",
      "Công suất truyền thấp (tiết kiệm năng lượng).",
      "Băng thông sử dụng lớn vô hạn."
    ],
    ans: [0, 1, 2],
    hint: "Hệ thống tốt phải tiết kiệm cả công suất lẫn băng thông.",
    exp: "Ba mục tiêu cốt lõi của hệ thống truyền thông số là: <b>tốc độ cao</b>, <b>độ tin cậy cao (BER thấp)</b> và <b>công suất/băng thông tiết kiệm</b>."
  },
  {
    id: "old_003",
    chapter: 1,
    topic: "Ưu nhược điểm truyền thông số",
    source: "Chữa đề CK & Đề GK 2024.2",
    type: "ms",
    q: "Chọn tất cả các <b>nhược điểm</b> của truyền thông kỹ thuật số so với truyền thông tương tự:",
    svg: null,
    opts: [
      "Thường cần băng thông lớn hơn.",
      "Thiết kế hệ thống và đồng bộ phức tạp hơn.",
      "Khó tái tạo tín hiệu khi truyền xa.",
      "Khó tích hợp các kỹ thuật mã hóa, bảo mật."
    ],
    ans: [0, 1],
    hint: "Truyền thông số rất DỄ tái tạo và DỄ tích hợp mã hóa/bảo mật.",
    exp: "Hai nhược điểm điển hình của truyền thông số là <b>cần nhiều băng thông hơn</b> và <b>độ phức tạp cao hơn</b> (đồng bộ, ADC/DAC, DSP). Bù lại, nó dễ tái tạo tín hiệu, kháng tạp âm tốt và dễ mã hóa/bảo mật."
  },
  {
    id: "old_004",
    chapter: 1,
    topic: "Vị trí tầng TCP/IP",
    source: "Chữa đề CK các kỳ · Question 9",
    type: "mc",
    q: "Các nội dung kỹ thuật truyền thông (điều chế, lọc phối hợp, phát hiện bit trên kênh AWGN) nằm chủ yếu ở tầng nào trong mô hình TCP/IP?",
    svg: null,
    opts: ["Tầng Vật lý (Physical Layer).", "Tầng Liên kết dữ liệu.", "Tầng Mạng.", "Tầng Ứng dụng."],
    ans: 0,
    hint: "Tầng trực tiếp biến chuỗi bit thành dạng sóng điện từ trên kênh.",
    exp: "Điều chế, tạo dạng xung, lọc phối hợp và khôi phục bit đều thuộc <b>Tầng Vật lý (Physical Layer)</b>."
  },
  {
    id: "old_005",
    chapter: 1,
    topic: "Tỷ số SNR & Băng thông Shannon (đổi số)",
    source: "Đề CK các kỳ (biến thể đổi số) · Shannon",
    type: "sa",
    q: "Một kênh truyền thông có băng thông $B = 12\\,\\text{MHz}$ và cần truyền dữ liệu với tốc độ $R = 60\\,\\text{Mbps}$. Theo định lý Shannon, tỷ số $\\mathrm{SNR}$ tối thiểu (theo đơn vị dB) cần thiết là bao nhiêu?",
    svg: null,
    ans: 14.91,
    tol: 0.015,
    unit: "dB",
    disp: "14.91 dB",
    hint: "Giải $12\\log_2(1 + \\mathrm{SNR}) = 60$, suy ra $\\mathrm{SNR} = 2^5 - 1 = 31$, rồi đổi $10\\log_{10}(31)$.",
    exp: "Từ $C = B\\log_2(1 + \\mathrm{SNR})$:<br>$$\\log_2(1 + \\mathrm{SNR}) = \\frac{60}{12} = 5 \\implies \\mathrm{SNR} = 2^5 - 1 = 31$$<br>Đổi sang dB: $\\mathrm{SNR}_{\\mathrm{dB}} = 10\\log_{10}(31) \\approx 14.91\\,\\text{dB}$."
  },
  {
    id: "old_006",
    chapter: 1,
    topic: "Ý nghĩa của SNR",
    source: "Chữa đề CK các kỳ · tr.5",
    type: "mc",
    q: "Trong kỹ thuật truyền thông, thuật ngữ <b>SNR</b> viết tắt cho khái niệm nào?",
    svg: null,
    opts: [
      "Serial to Notch Ratio.",
      "Signal to Noise Ratio (Tỷ số tín hiệu trên nhiễu).",
      "Serial to Noise Ratio.",
      "Symbol to Notch Ratio."
    ],
    ans: 1,
    hint: "Đo tỷ lệ giữa công suất tín hiệu có ích và công suất nhiễu.",
    exp: "<b>SNR</b> = Signal to Noise Ratio (tỷ số công suất tín hiệu trên công suất nhiễu)."
  },
  {
    id: "old_007",
    chapter: 1,
    topic: "Khái niệm viễn thông & số hóa",
    source: "Đề GK 2024.2 · #49f945",
    type: "mc",
    q: "Quy trình chuyển mẫu tín hiệu tương tự sang dạng số được gọi là?",
    svg: null,
    opts: ["Rời rạc hóa.", "Điều chế.", "Số hóa (Digitization).", "Lượng tử hóa."],
    ans: 2,
    hint: "Bao gồm lấy mẫu, lượng tử hóa và mã hóa.",
    exp: "Toàn bộ quá trình chuyển mẫu tín hiệu tương tự sang dạng số gọi là <b>số hóa (digitization)</b>, gồm 3 bước: lấy mẫu, lượng tử hóa và mã hóa (lượng tử hóa chỉ là một bước con)."
  },
  // ---------- Chương 2 ----------
  {
    id: "old_008",
    chapter: 2,
    topic: "Băng thông của tín hiệu",
    source: "Chữa đề CK các kỳ · #ff02cb",
    type: "mc",
    q: "<b>Băng thông của tín hiệu</b> (signal bandwidth) được hiểu chính xác nhất là:",
    svg: null,
    opts: [
      "Vùng tần số được Cục tần số cấp phép cho kênh truyền.",
      "Tốc độ truyền dữ liệu cực đại của nguồn tin.",
      "Vùng tần số (Hz) mà phần lớn năng lượng của tín hiệu tập trung ở đó.",
      "Chu kỳ tồn tại của một ký hiệu."
    ],
    ans: 2,
    hint: "Phân biệt giữa băng thông tín hiệu và băng thông kênh được cấp phép.",
    exp: "Băng thông của tín hiệu là dải tần số (đo bằng Hz) chứa phần lớn năng lượng/công suất của tín hiệu đó."
  },
  {
    id: "old_009",
    chapter: 2,
    topic: "Tín hiệu công suất phức",
    source: "Tài liệu Ôn tập trắc nghiệm IT4593 · Câu 3",
    type: "mc",
    q: "Tín hiệu $x(t) = A\\exp\\!\\big(j(2\\pi f_0 t + \\Theta)\\big)$ ($A > 0$, $\\Theta$ hằng số) là:",
    svg: null,
    opts: [
      "Tín hiệu năng lượng với năng lượng $A^2$.",
      "Tín hiệu công suất với công suất $A^2$.",
      "Tín hiệu $x(t)$ là tín hiệu năng lượng với năng lượng $0.5A^2$.",
      "Tín hiệu $x(t)$ không phải là tín hiệu công suất do nó không tuần hoàn."
    ],
    ans: 1,
    hint: "Tính mô-đun bình phương $|x(t)|^2 = |A|^2 |e^{j\\phi}|^2 = A^2$.",
    exp: "Vì $|x(t)|^2 = A^2$ với mọi $t \\in (-\\infty, \\infty)$ nên:<br>$$P_x = \\lim_{T\\to\\infty}\\frac{1}{T}\\int_{-T/2}^{T/2} A^2\\,dt = A^2$$<br>Do đó $x(t)$ là tín hiệu công suất với $P_x = A^2$."
  },
  {
    id: "old_010",
    chapter: 2,
    topic: "Tích chập trong miền thời gian & tần số",
    source: "Chữa đề CK các kỳ · tr.3",
    type: "mc",
    q: "Phép <b>tích chập</b> trong miền thời gian tương ứng với phép <b>nhân</b> trong miền nào?",
    svg: null,
    opts: ["Miền thời gian.", "Miền tần số (Frequency domain).", "Miền không gian.", "Miền mặt phẳng."],
    ans: 1,
    hint: "Tính chất cơ bản của biến đổi Fourier: $\\mathcal{F}\\{x(t)*h(t)\\} = X(f)H(f)$.",
    exp: "Tích chập trong miền thời gian tương đương với phép nhân đại số trong <b>miền tần số</b>: $y(t) = x(t)*h(t) \\iff Y(f) = X(f)H(f)$."
  },
  {
    id: "old_011",
    chapter: 2,
    topic: "Hiện tượng aliasing",
    source: "Đề GK 2024.2 · #337ac6 & Ôn tập Câu 21",
    type: "mc",
    q: "Theo định lý lấy mẫu Nyquist–Shannon, hiện tượng <b>aliasing</b> (chồng phổ) xuất hiện nếu:",
    svg: null,
    opts: [
      "Tốc độ lấy mẫu nhỏ hơn hai lần băng thông hệ thống ($f_s < 2f_{\\max}$).",
      "Tốc độ lấy mẫu ít nhất gấp đôi băng thông hệ thống ($f_s \\ge 2f_{\\max}$).",
      "Tín hiệu được lấy mẫu dư (oversampling).",
      "Hiệu ứng aliasing được hỗ trợ bởi một định lý khác, không phải định lý Nyquist–Shannon."
    ],
    ans: 0,
    hint: "Ngược lại với điều kiện Nyquist $f_s \\ge 2f_{\\max}$.",
    exp: "Khi $f_s < 2f_{\\max}$, các bản lặp phổ bị chồng lấn lên nhau — gọi là hiện tượng <b>aliasing (chồng phổ)</b>."
  },
  {
    id: "old_012",
    chapter: 2,
    topic: "Công suất nhiễu trắng",
    source: "Đề GK 2024.2 · tr.4 · Quiz 2025.1",
    type: "sa",
    q: "Một kênh nhiễu trắng có mật độ phổ công suất nhiễu $N_0 = 2.5\\times 10^{-3}\\,\\text{W/Hz}$ và băng thông hệ thống $B = 4\\,\\text{kHz}$. Tính công suất nhiễu $N$ lọt qua băng thông đó?",
    svg: null,
    ans: 10,
    tol: 0.01,
    unit: "W",
    disp: "10 W",
    hint: "$N = N_0 \\cdot B$, nhớ đổi $4\\,\\text{kHz} = 4000\\,\\text{Hz}$.",
    exp: "Công suất nhiễu trong băng thông $B$ (dùng PSD hai phía $N_0/2$ trên $[-B, B]$ hoặc một phía $N_0$ trên $[0, B]$):<br>$$N = N_0 \\cdot B = 2.5\\times 10^{-3} \\times 4000 = 10\\,\\text{W}$$"
  },
  {
    id: "old_013",
    chapter: 2,
    topic: "Đáp ứng tần số lọc thông thấp",
    source: "Chữa đề CK các kỳ · #496b27",
    type: "mc",
    q: "Phát biểu nào sau đây về đáp ứng tần số của <b>bộ lọc thông thấp lý tưởng</b> (low-pass filter) là đúng?",
    svg: null,
    opts: [
      "Cho qua tất cả thành phần tần số dưới tần số cắt $f_c$ (và chặn trên $f_c$).",
      "Cho qua tất cả thành phần tần số trên tần số cắt $f_c$.",
      "Cho qua tất cả mọi tần số giống nhau.",
      "Chỉ cho qua đúng một tần số duy nhất $f_c$."
    ],
    ans: 0,
    hint: "Low-pass = cho tần số thấp đi qua.",
    exp: "Bộ lọc thông thấp lý tưởng cho đi qua không suy hao các tần số $|f| \\le f_c$ và triệt tiêu hoàn toàn $|f| > f_c$."
  },
  {
    id: "old_014",
    chapter: 2,
    topic: "Ý nghĩa biểu diễn thời gian & tần số",
    source: "Chữa đề CK các kỳ · #439329",
    type: "mc",
    q: "Phát biểu nào đúng nhất về việc kết hợp biểu diễn tín hiệu trong miền thời gian và miền tần số?",
    svg: null,
    opts: [
      "Cho ta thông tin về dung lượng kênh truyền.",
      "Cho ta thông tin về dạng sóng và phổ tần của tín hiệu, phục vụ thiết kế bộ lọc và bộ thu.",
      "Cho ta thông tin về tính chất của nguồn tin.",
      "Chỉ dùng để nén ảnh JPEG."
    ],
    ans: 1,
    hint: "Phân tích cả miền thời gian lẫn tần số giúp chọn bộ lọc và độ rộng băng tối ưu.",
    exp: "Biểu diễn hai miền cung cấp đầy đủ thông tin về dạng sóng (đồng bộ, ISI) và phổ tần (băng thông, chọn lọc tần số), phục vụ trực tiếp cho thiết kế bộ phát/thu."
  },
  // ---------- Chương 3 ----------
  {
    id: "old_015",
    chapter: 3,
    topic: "Tốc độ truyền dữ liệu",
    source: "Đề GK 2024.2 · #80c493 & #b8a95f",
    type: "mc",
    q: "Số lượng bit truyền trong một giây được gọi là gì?",
    svg: null,
    opts: [
      "Tốc độ truyền dữ liệu.",
      "Tốc độ mã hóa.",
      "Tốc độ điều chế.",
      "Không có đáp án đúng."
    ],
    ans: 0,
    hint: "Đơn vị là bit/giây (bps).",
    exp: "Số bit truyền trong một giây là <b>tốc độ truyền dữ liệu</b> (bit rate $R_b$, đơn vị bps)."
  },
  {
    id: "old_016",
    chapter: 3,
    topic: "Bản số (cardinality) chòm sao",
    source: "Đề GK 2024.2 · #aceb24",
    type: "mc",
    q: "Bản số (cardinality) $m$ của một bộ chòm sao tín hiệu $\\mathcal{M}$ cho biết thông tin gì?",
    svg: null,
    opts: [
      "Số bit trên mỗi ký hiệu ($k = \\log_2 m$) trong ánh xạ một-một sử dụng không gian Hamming.",
      "Độ dài của chuỗi bit nhị phân và không gian Hamming.",
      "Số lượng tín hiệu phân biệt có thể truyền trong một chu kỳ ký hiệu.",
      "Tất cả đáp án đều đúng."
    ],
    ans: 3,
    hint: "Khi biết $m$, ta suy ra ngay $k = \\log_2 m$ và số phần tử của $\\mathbb{H}_k$.",
    exp: "Bản số $m = |\\mathcal{M}|$ là số ký hiệu trong chùm, từ đó xác định trực tiếp số bit/ký hiệu $k = \\log_2 m$, không gian Hamming $\\mathbb{H}_k$ và bậc điều chế.<br><i>(Lưu ý: đề LMS GK 2024.2 gốc ghi phương án C là “Phương thức điều chế”; về mặt toán học $m$ không xác định riêng PAM/PSK/QAM nên đã làm rõ lại.)</i>"
  },
  {
    id: "old_017",
    chapter: 3,
    topic: "Tần số tín hiệu & số bit/chu kỳ",
    source: "Chữa đề CK các kỳ · tr.10",
    type: "mc",
    q: "Chọn nhận định đúng về mối liên hệ giữa tốc độ ký hiệu $R_s$, tốc độ bit $R_b$ và số bit truyền trong mỗi chu kỳ ký hiệu $T$:",
    svg: null,
    opts: [
      "Nếu $R_s = R_b / m$ thì mỗi ký hiệu mang $m$ bit.",
      "Nếu $R_s = m \\cdot R_b$ thì mỗi chu kỳ mang $1/m$ bit.",
      "Cả A và B đều đúng.",
      "Cả A và B đều sai."
    ],
    ans: 2,
    hint: "Số bit trong mỗi chu kỳ ký hiệu luôn là $R_b \\cdot T = R_b / R_s$.",
    exp: "Số bit trên một chu kỳ ký hiệu luôn bằng $R_b T = R_b / R_s$. Do đó nếu $R_s = R_b/m$ thì truyền $m$ bit/ký hiệu; nếu $R_s = m R_b$ thì truyền $1/m$ bit/chu kỳ."
  },
  {
    id: "old_018",
    chapter: 3,
    topic: "Chu kỳ ký hiệu 16-PAM",
    source: "Chữa đề GK2/CK các kỳ · Q13",
    type: "sa",
    q: "Không gian tín hiệu 16-PAM có tốc độ bit $R_b = 8\\,\\text{kbps}$. Thời gian tồn tại $T$ của mỗi ký hiệu là bao nhiêu (đơn vị ms)?",
    svg: null,
    ans: 0.5,
    tol: 0.01,
    unit: "ms",
    disp: "0.5 ms (= 500 µs)",
    hint: "$k = \\log_2(16) = 4$ bit/ký hiệu, sau đó $T = k / R_b$.",
    exp: "Mỗi ký hiệu mang $k = \\log_2(16) = 4$ bit:<br>$$T = \\frac{k}{R_b} = \\frac{4}{8000}\\,\\text{s} = 0.5\\,\\text{ms}$$"
  },
  {
    id: "old_019",
    chapter: 3,
    topic: "Nhận dạng 2-FSK",
    source: "Đề GK 2024.2 · #9334a2",
    type: "mc",
    q: "Hai giá trị nhị phân được biểu thị bằng hai tần số khác nhau trong phương thức điều chế nào?",
    svg: null,
    opts: ["Khóa dịch tần (FSK).", "Khóa dịch pha (PSK).", "Khóa dịch biên độ (ASK).", "Không có đáp án đúng."],
    ans: 0,
    hint: "Frequency Shift Keying.",
    exp: "<b>FSK</b> (khóa dịch tần) biểu diễn các bit bằng các tần số sóng mang khác nhau."
  },
  // ---------- Chương 4 ----------
  {
    id: "old_020",
    chapter: 4,
    topic: "Mục đích thuật toán Gram–Schmidt",
    source: "Chữa đề CK các kỳ · #441358",
    type: "mc",
    q: "Thuật toán <b>Gram–Schmidt</b> được dùng để làm gì?",
    svg: null,
    opts: [
      "Xây dựng cơ sở trực giao (không cần năng lượng đơn vị).",
      "Xây dựng cơ sở trực chuẩn của không gian tín hiệu sinh bởi chùm $\\mathcal{M}$.",
      "Tính khoảng cách Hamming giữa các từ mã.",
      "Tính xác suất lỗi bit BER."
    ],
    ans: 1,
    hint: "Trực giao + chuẩn hóa năng lượng bằng 1 = trực chuẩn (orthonormal).",
    exp: "Gram–Schmidt tạo ra một <b>cơ sở trực chuẩn</b> (đôi một vuông góc và có năng lượng đơn vị) cho chùm tín hiệu $\\mathcal{M}$."
  },
  {
    id: "old_021",
    chapter: 4,
    topic: "Lý do biểu diễn qua cơ sở trực chuẩn",
    source: "Chữa đề CK các kỳ · tr.8",
    type: "mc",
    q: "Tại sao ta cần biểu diễn tín hiệu liên tục qua cơ sở trực chuẩn trong bộ thu số?",
    svg: null,
    opts: [
      "Để đưa bài toán phát hiện tín hiệu liên tục về bài toán xác định vector gần nhất trong không gian tọa độ Euclid $\\mathbb{R}^d$.",
      "Để tăng công suất phát của máy phát.",
      "Để chuyển kênh fading thành kênh không nhiễu.",
      "Để giảm số bit trong một ký hiệu."
    ],
    ans: 0,
    hint: "Đẳng cấu từ miền tín hiệu liên tục sang hình học Euclid rời rạc.",
    exp: "Cơ sở trực chuẩn cho phép ánh xạ đẳng cấu tín hiệu liên tục thành vector trong $\\mathbb{R}^d$ (bảo toàn năng lượng và khoảng cách), giúp áp dụng quyết định hình học/ML cực kỳ gọn nhẹ."
  },
  {
    id: "old_022",
    chapter: 4,
    topic: "Tính chất “white” của AWGN",
    source: "Chữa đề CK các kỳ · tr.1 & Ôn tập Câu 2",
    type: "mc",
    q: "Tính chất <b>“white” (trắng)</b> của nhiễu AWGN có ý nghĩa gì?",
    svg: null,
    opts: [
      "Mật độ phổ công suất của nhiễu trắng là một hằng số (như nhau trên mọi tần số).",
      "Mật độ phổ của nhiễu trắng thay đổi theo tần số.",
      "Mật độ phổ của nhiễu trắng thay đổi theo biên độ nhiễu.",
      "Mật độ phổ của nhiễu trắng thay đổi theo băng thông."
    ],
    ans: 0,
    hint: "Tương tự ánh sáng trắng chứa đều mọi bước sóng.",
    exp: "Nhiễu trắng (White noise) có <b>mật độ phổ công suất phẳng</b> (hằng số $N_0/2$) trên mọi tần số."
  },
  {
    id: "old_023",
    chapter: 4,
    topic: "Tính chất tạp âm trong môn học",
    source: "Chữa đề CK các kỳ · tr.3 & tr.8",
    type: "mc",
    q: "Tạp âm (nhiễu) tiêu chuẩn được xét trong mô hình kênh truyền cơ bản của môn IT4593 có các tính chất nào?",
    svg: null,
    opts: [
      "Trắng, cộng, Gaussian và ergodic.",
      "Trắng, cộng và nhân tạo.",
      "Chỉ có tính chất cộng.",
      "Không phụ thuộc thống kê và không có mật độ phổ."
    ],
    ans: 0,
    hint: "AWGN + giả thiết trung bình thời gian đại diện trung bình tập hợp.",
    exp: "Trong chương trình học IT4593, tạp âm kênh AWGN được giả thiết là <b>trắng (White), cộng (Additive), Gaussian và ergodic</b>."
  },
  {
    id: "old_024",
    chapter: 4,
    topic: "Cơ sở trực chuẩn của 8-PSK",
    source: "Đề GK 2024.2 · #226c4",
    type: "mc",
    q: "Cơ sở trực chuẩn của không gian tín hiệu <b>8-PSK</b> có bao nhiêu vector cơ sở?",
    svg: null,
    opts: ["$4$", "$3$", "$2$", "$1$"],
    ans: 2,
    hint: "Tất cả 8 điểm nằm trên một đường tròn trong mặt phẳng $(I, Q)$.",
    exp: "Mọi chùm $m$-PSK với $m \\ge 4$ đều nằm trong không gian <b>2 chiều</b> (tạo bởi hai sóng mang trực giao $\\cos$ và $\\sin$), nên cơ sở trực chuẩn có đúng <b>2</b> vector."
  },
  {
    id: "old_025",
    chapter: 4,
    topic: "Tích hai biến ngẫu nhiên Gaussian độc lập",
    source: "Tài liệu Ôn tập trắc nghiệm IT4593 · Câu 4",
    type: "mc",
    q: "Với hai mẫu rời rạc $X_1, X_2$ tuân theo phân phối Gauss với trung bình $0$ và phương sai lần lượt là $\\sigma_1^2$ và $\\sigma_2^2$. Hơn nữa, $X_1, X_2$ độc lập với nhau. Ta định nghĩa $X = X_1 X_2$ thì phân phối của nó là:",
    svg: null,
    opts: [
      "Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$.",
      "Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 + \\sigma_2^2$.",
      "Không phải phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$.",
      "Phân phối Gauss với phương sai $\\sigma^2 = \\sigma_1^2 \\sigma_2^2$."
    ],
    ans: 2,
    hint: "Tổ hợp tuyến tính của Gaussian mới là Gaussian; tích thì không! Tính $\\mathrm{Var}(X_1 X_2) = E[X_1^2]E[X_2^2] - (E[X_1]E[X_2])^2$.",
    exp: "Tích hai biến Gaussian độc lập <b>không</b> có phân phối Gaussian. Vì $E[X_1]=E[X_2]=0$ và độc lập:<br>$$\\mathrm{Var}(X_1 X_2) = E[X_1^2]E[X_2^2] = \\sigma_1^2 \\sigma_2^2$$"
  },
  // ---------- Chương 5 ----------
  {
    id: "old_026",
    chapter: 5,
    topic: "Quy trình xác định bit ở bộ thu",
    source: "Đề GK 2024.2 · #69aab3",
    type: "mc",
    q: "Quy trình xác định bit nhận được tại bộ thu?",
    svg: null,
    opts: [
      "Sử dụng tiêu chí Maximum Likelihood.",
      "Chiếu tín hiệu nhận được lên các tín hiệu trong cơ sở trực chuẩn, xác định biểu diễn vector của tín hiệu “gần nhất”, ánh xạ ngược xác định bit truyền.",
      "Sử dụng Voronoi và Maximum Likelihood, kết hợp ánh xạ ngược.",
      "Không có đáp án đúng."
    ],
    ans: 1,
    hint: "3 bước: Chiếu → Quyết định (gần nhất/ML) → Ánh xạ ngược (demapping).",
    exp: "Quy trình chuẩn đầy đủ gồm cả 3 bước: (1) chiếu $r(t)$ lên các tín hiệu trong cơ sở trực chuẩn $\\to \\mathbf{r}$, (2) tìm biểu diễn vector của tín hiệu “gần nhất” theo ML/Voronoi, và (3) ánh xạ ngược $\\mathcal{M} \\to \\mathbb{H}_k$ để xác định bit truyền. Các phương án A và C lược bỏ bước chiếu lên cơ sở trực chuẩn."
  },
  {
    id: "old_027",
    chapter: 5,
    topic: "Phân phối của hình chiếu tín hiệu Gaussian",
    source: "Tài liệu Ôn tập trắc nghiệm IT4593 · Câu 16",
    type: "mc",
    q: "Nếu tín hiệu nhận được liên tục tuân theo phân phối chuẩn, thì phiên bản rời rạc của nó thu được bằng cách chiếu lên một vector cơ sở sẽ tuân theo:",
    svg: null,
    opts: ["Phân phối đều.", "Phân phối mũ.", "Phân phối chuẩn (Gaussian).", "Không có đáp án đúng."],
    ans: 2,
    hint: "Tích phân chiếu là một phép biến đổi tuyến tính.",
    exp: "Phép chiếu tuyến tính bảo toàn tính Gaussian, do đó hệ số tọa độ sau khi chiếu vẫn có <b>phân phối chuẩn (Gaussian)</b>."
  },
  {
    id: "old_028",
    chapter: 5,
    topic: "Nhiệt độ hoạt động bộ thu",
    source: "Tài liệu Ôn tập Câu 9 & Chữa đề CK các kỳ · tr.9",
    type: "mc",
    q: "Do nhiễu nhiệt $N = k_B T_e B$ tỷ lệ thuận với nhiệt độ tạp âm hiệu dụng $T_e$, để nâng cao khả năng thu nhận tín hiệu yếu, nhiệt độ hoạt động của bộ thu nên:",
    svg: null,
    opts: ["Càng cao càng tốt.", "Càng thấp càng tốt (giảm nhiễu nhiệt).", "Không ảnh hưởng đến khả năng thu nhận.", "Bằng chính xác $100^\\circ\\text{C}$."],
    ans: 1,
    hint: "Công suất nhiễu nhiệt $k_B T B$ tăng khi $T$ tăng.",
    exp: "Về nguyên lý vật lý, nhiễu nhiệt tỷ lệ với nhiệt độ tuyệt đối $T$ nên nhiệt độ hoạt động của bộ thu càng <b>thấp</b> thì nhiễu nhiệt càng nhỏ và độ nhạy thu càng cao."
  },
  // ---------- Chương 6 ----------
  {
    id: "old_029",
    chapter: 6,
    topic: "Vai trò của bộ lọc phối hợp",
    source: "Chữa đề CK các kỳ · #8eb338",
    type: "mc",
    q: "Trong bộ thu không gian tín hiệu, <b>bộ lọc phối hợp</b> (matched filter) dùng để làm gì?",
    svg: null,
    opts: [
      "Tính vùng Voronoi.",
      "Tính phép chiếu tín hiệu nhận lên các hàm cơ sở trực chuẩn (và tối ưu SNR tại $t = T$).",
      "Chống lại hiện tượng ISI một mình mà không cần bộ lọc phát.",
      "Thực hiện mã hóa kênh Hamming."
    ],
    ans: 1,
    hint: "Tại $t = T$, $(r * h_j)(T) = \\int_0^T r(\\tau)b_j(\\tau)\\,d\\tau$.",
    exp: "Bộ lọc phối hợp với $h_j(t) = b_j(T - t)$ cho đầu ra lấy mẫu tại $t = T$ đúng bằng hình chiếu trực giao của tín hiệu nhận lên $b_j(t)$ và tối đa hóa SNR."
  },
  {
    id: "old_030",
    chapter: 6,
    topic: "Thời điểm lấy mẫu đầu ra MF",
    source: "Chữa đề GK2/CK các kỳ · Q25",
    type: "mc",
    q: "Đầu ra bộ lọc phối hợp (thực hiện nhân quả $h(t) = b(T - t)$) trong bộ giải điều chế 2-PSK phải được lấy mẫu vào thời điểm nào của mỗi chu kỳ $T$?",
    svg: null,
    opts: ["Đầu mỗi chu kỳ $T$.", "Chính giữa mỗi chu kỳ $T$.", "Cuối mỗi chu kỳ $T$ ($t = T, 2T, \\dots$).", "Tại thời điểm bất kỳ trong chu kỳ $T$."],
    ans: 2,
    hint: "Đỉnh tương quan xuất hiện tại $t = T$ (cuối chu kỳ tích phân).",
    exp: "Với bộ lọc phối hợp nhân quả $h(t) = b(T - t)$, đỉnh SNR cực đại đạt đúng tại <b>cuối mỗi chu kỳ $T$</b> ($t = nT$)."
  },
  {
    id: "old_031",
    chapter: 6,
    topic: "Phổ của s(t) = exp(-|t|) qua lọc phối hợp",
    source: "Chữa đề CK các kỳ · #a48bea (làm rõ)",
    type: "mc",
    q: "Biết biến đổi Fourier của $s(t) = e^{-a|t|}$ ($a > 0$) là $S(\\omega) = \\dfrac{2a}{a^2 + \\omega^2}$. Với $a = 1$, phổ biên độ $|S(\\omega)|$ của tín hiệu vào là:",
    svg: null,
    opts: [
      "$\\dfrac{2}{1 + \\omega^2}$",
      "$\\dfrac{2}{(1 + \\omega^2)^2}$",
      "$\\dfrac{4}{(1 + \\omega^2)^2}$",
      "$\\dfrac{1}{1 + \\omega^2}$"
    ],
    ans: 0,
    hint: "Thay $a = 1$ vào $S(\\omega) = \\frac{2a}{a^2 + \\omega^2}$. (Lưu ý: phổ biên độ đầu ra sau bộ lọc phối hợp sẽ là $|S(\\omega)|^2 = \\frac{4}{(1+\\omega^2)^2}$.)",
    exp: "Với $a = 1$: $S(\\omega) = \\dfrac{2}{1 + \\omega^2} > 0$.<br><i>Mở rộng:</i> Khi $s(t)$ đi qua bộ lọc phối hợp $H(\\omega) = S^*(\\omega)e^{-j\\omega T}$, phổ đầu ra có biên độ $|Y(\\omega)| = |S(\\omega)|^2 = \\dfrac{4}{(1+\\omega^2)^2}$."
  },
  // ---------- Chương 7 ----------
  {
    id: "old_032",
    chapter: 7,
    topic: "Khi nào SER bằng BER",
    source: "Đề GK 2024.2 · #3afd53 & Chữa đề CK tr.9",
    type: "mc",
    q: "Khi nào thì xác suất lỗi ký hiệu (SER) tương ứng với xác suất lỗi bit (BER)?",
    svg: null,
    opts: [
      "Thời gian truyền ký hiệu gấp $m$ lần thời gian truyền dòng bit.",
      "Tốc độ truyền ký hiệu và tốc độ truyền dòng bit là như nhau ($R_s = R_b$, tức $k = 1$).",
      "Thời gian truyền dòng bit gấp $m$ lần thời gian truyền ký hiệu.",
      "Không có đáp án đúng."
    ],
    ans: 1,
    hint: "1 ký hiệu mang đúng 1 bit ($m = 2$).",
    exp: "Khi $R_s = R_b$ (mỗi ký hiệu tương ứng 1 bit duy nhất, $m=2$), mỗi lỗi ký hiệu chính là 1 lỗi bit nên $\\mathrm{SER} = \\mathrm{BER}$."
  },
  {
    id: "old_033",
    chapter: 7,
    topic: "So sánh 2-FSK và 2-PSK",
    source: "Đề GK 2024.2 · #f4c5bb & Ôn tập Câu 19",
    type: "mc",
    q: "Để đạt cùng một xác suất lỗi nhất định trên kênh AWGN, tỷ số $E_b/N_0$ của <b>2-PSK</b> so với <b>2-FSK trực giao</b> lợi hơn bao nhiêu?",
    svg: null,
    opts: ["$0\\,\\text{dB}$ (1 lần).", "$1\\,\\text{dB}$.", "$2\\,\\text{dB}$.", "$\\approx 3\\,\\text{dB}$ (2 lần công suất)."],
    ans: 3,
    hint: "$P_{b,\\text{PSK}} = Q(\\sqrt{2E_b/N_0})$ còn $P_{b,\\text{FSK}} = Q(\\sqrt{E_b/N_0})$.",
    exp: "2-PSK hơn 2-FSK trực giao đúng <b>2 lần (≈ 3.01 dB)</b> về hiệu quả năng lượng $E_b/N_0$ ở cùng mức BER.<br><i>(Đề GK 2024.2 #f4c5bb / #25ae28 và Ôn tập Câu 19 ghi tắt: “Đối với một xác suất lỗi nhất định, 2-FSK nhỏ hơn 2-PSK” với đáp án 3 dB / 2 lần.)</i>"
  },
  {
    id: "old_034",
    chapter: 7,
    topic: "BER của 2-PAM từ Eb và N0",
    source: "Chữa đề GK2/CK các kỳ · Q11",
    type: "sa",
    q: "Một hệ thống 2-PAM có năng lượng mỗi bit $E_b = 10^{-6}\\,\\text{J}$ và mật độ phổ nhiễu $N_0 = 10^{-7}\\,\\text{W/Hz}$. Biết $$\\operatorname{erfc}(\\sqrt{10}) \\approx 7.744\\times 10^{-6}.$$ Tính xác suất lỗi bit $P_b$?",
    svg: null,
    ans: 3.872e-6,
    tol: 0.02,
    unit: "",
    disp: "3.87e-6",
    hint: "Tính $E_b/N_0 = 10^{-6}/10^{-7} = 10$, rồi $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{10})$.",
    exp: "$$\\frac{E_b}{N_0} = \\frac{10^{-6}}{10^{-7}} = 10 \\implies P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{10}) \\approx 3.87\\times 10^{-6}$$"
  },
  {
    id: "old_035",
    chapter: 7,
    topic: "SER của 16-PAM (đổi số GK2 Q19)",
    source: "Chữa đề GK2/CK các kỳ (đổi số) · Q19",
    type: "sa",
    q: "Hệ thống <b>16-PAM</b> trên kênh AWGN có $E_b/N_0 = 20\\,\\text{dB}$ (tuyến tính $= 100$). Biết $$P_e = \\frac{15}{16}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3\\cdot 4\\cdot 100}{255}}\\right), \\qquad \\operatorname{erfc}(2.1693) \\approx 2.156\\times 10^{-3}.$$ Tính xác suất lỗi ký hiệu (SER) của 16-PAM?",
    svg: null,
    ans: 2.021e-3,
    tol: 0.02,
    unit: "",
    disp: "2.02e-3",
    hint: "Nhân $2.156\\times 10^{-3}$ với $\\frac{15}{16} = 0.9375$.",
    exp: "Kiểm tra đối số: $\\sqrt{\\frac{1200}{255}} = \\sqrt{4.7059} \\approx 2.1693$.<br>$$P_e = \\frac{15}{16}\\operatorname{erfc}(2.1693) \\approx 0.9375 \\times 2.156\\times 10^{-3} \\approx 2.02\\times 10^{-3}$$"
  },
  // ---------- Chương 8 ----------
  {
    id: "old_036",
    chapter: 8,
    topic: "Khoảng cách cực tiểu 8-PSK (đổi số)",
    source: "Đề CK các kỳ (biến thể đổi số) · Ch.8",
    type: "sa",
    q: "Một chòm sao <b>8-PSK</b> có năng lượng mỗi ký hiệu $E_s = 4\\,\\text{J}$. Tính khoảng cách Euclid cực tiểu $d_{\\min}$ giữa hai điểm liền kề?",
    svg: null,
    ans: 1.531,
    tol: 0.015,
    unit: "",
    disp: "1.531 (= 4·sin(π/8))",
    hint: "$d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/8)$ với $\\sin(\\pi/8) \\approx 0.3827$.",
    exp: "$$d_{\\min} = 2\\sqrt{4}\\sin\\!\\left(\\frac{\\pi}{8}\\right) = 4 \\times 0.38268 \\approx 1.531$$"
  },
  {
    id: "old_037",
    chapter: 8,
    topic: "Định nghĩa điều chế tuyến tính",
    source: "Đề GK 2024.2 · #1d7033 & Chữa đề CK #de6a9f",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về điều chế tuyến tính (linear modulation) lên sóng mang $f_0$:",
    svg: null,
    opts: [
      "Là kỹ thuật đưa phổ tín hiệu lên tần số sóng mang tương ứng.",
      "Băng thông tín hiệu băng cơ sở sẽ tập trung quanh tần số sóng mang ($f_0$) và giá trị đối xứng ($-f_0$).",
      "Là phép nhân phi tuyến làm sinh ra vô hạn hài bậc cao bắt buộc.",
      "Có thể phân tích mật độ phổ công suất qua công thức dịch phổ $\\frac{1}{4}[G_s(f-f_0) + G_s(f+f_0)]$."
    ],
    ans: [0, 1, 3],
    hint: "Nhân với $\\cos(2\\pi f_0 t)$ chỉ dịch phổ tới $\\pm f_0$.",
    exp: "Điều chế tuyến tính nhân tín hiệu băng gốc với sóng mang $\\cos(2\\pi f_0 t)$, dịch phổ sang tập trung quanh $+f_0$ và $-f_0$ với PSD tỷ lệ $\\frac{1}{4}[G_s(f-f_0) + G_s(f+f_0)]$."
  },
  // ---------- Chương 9 ----------
  {
    id: "old_038",
    chapter: 9,
    topic: "Khái niệm ISI & nguyên nhân",
    source: "Đề GK 2024.2 · #10cf7b & #e694f5",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về khái niệm và nguyên nhân của <b>ISI</b>:",
    svg: null,
    opts: [
      "ISI là viết tắt của <b>Inter-Symbol Interference</b> (nhiễu liên ký hiệu).",
      "ISI xuất hiện do kênh truyền hoặc bộ lọc giới hạn băng thông làm kéo dài xung theo thời gian.",
      "ISI là viết tắt của Inter-Signaling Interference.",
      "Để loại bỏ ISI cần thiết kế bộ lọc tổng thể thỏa tiêu chuẩn Nyquist."
    ],
    ans: [0, 1, 3],
    hint: "Symbol = ký hiệu.",
    exp: "<b>ISI</b> = Inter-Symbol Interference, xảy ra do lọc tín hiệu/giới hạn băng thông và được khử bằng điều kiện Nyquist (ví dụ RC/RRC)."
  },
  {
    id: "old_039",
    chapter: 9,
    topic: "Tiêu chuẩn Nyquist miền tần số",
    source: "Tài liệu Ôn tập trắc nghiệm IT4593 · Câu 20 · Quiz 2025.1",
    type: "mc",
    q: "Biểu thức nào sau đây là tiêu chuẩn Nyquist thỏa mãn không có ISI trong miền tần số?",
    svg: null,
    opts: [
      "$\\sum_n X\\!\\left(f - \\dfrac{n}{T}\\right) = T$",
      "$\\sum_n X\\!\\left(f - \\dfrac{2n}{T}\\right) = T$",
      "$\\sum_n X\\!\\left(f - \\dfrac{n}{T}\\right) = 0.5T$",
      "$\\sum_n X\\!\\left(f - \\dfrac{n}{2T}\\right) = T$"
    ],
    ans: 0,
    hint: "Bước dịch tần số bằng đúng tốc độ ký hiệu $R_s = 1/T$.",
    exp: "Tiêu chuẩn Nyquist miền tần số:<br>$$\\sum_{n=-\\infty}^{\\infty} X\\!\\left(f - \\dfrac{n}{T}\\right) = T$$"
  },
  {
    id: "old_040",
    chapter: 9,
    topic: "So sánh hiệu suất phổ RC vs lý tưởng",
    source: "Đề GK 2024.2 · #0ce645",
    type: "mc",
    q: "Cho một hệ thống sử dụng điều chế biên độ xung (PAM) và bộ lọc thông thấp lý tưởng với hiệu suất sử dụng phổ là $\\eta_{\\text{id}}$. Hiệu suất sử dụng phổ của hệ thống tương ứng sử dụng bộ lọc cos nâng (hệ số roll-off $\\alpha$) là $\\eta$. Nhận xét nào sau đây đúng về tỷ số $\\dfrac{\\eta_{\\text{id}}}{\\eta}$?",
    svg: null,
    opts: ["$\\dfrac{2}{1 + \\alpha}$", "$2 + \\alpha$", "$1 + \\alpha$", "$\\dfrac{1}{1 + \\alpha}$"],
    ans: 2,
    hint: "Vì băng thông tăng thêm hệ số $(1 + \\alpha)$ ở cùng tốc độ bit $R_b$.",
    exp: "Vì $B = (1 + \\alpha)B_{\\text{id}}$ nên:<br>$$\\eta = \\dfrac{\\eta_{\\text{id}}}{1 + \\alpha} \\implies \\dfrac{\\eta_{\\text{id}}}{\\eta} = 1 + \\alpha$$"
  },
  {
    id: "old_041",
    chapter: 9,
    topic: "Băng thông 4-PAM RRC",
    source: "Chữa đề GK2/CK các kỳ · Q18",
    type: "sa",
    q: "Hệ thống <b>4-PAM</b> băng gốc có tốc độ bit $R_b = 8\\,\\text{kbps}$, sử dụng bộ lọc RRC có hệ số roll-off $\\alpha = 0.25$. Tính băng thông băng gốc $B$ chiếm dụng?",
    svg: null,
    ans: 2.5,
    tol: 0.01,
    unit: "kHz",
    disp: "2.5 kHz",
    hint: "$k = \\log_2(4) = 2$, $R_s = 4\\,\\text{kBaud}$, rồi $B = \\frac{1 + \\alpha}{2} R_s$.",
    exp: "$$B = \\frac{R_b / k}{2}(1 + \\alpha) = \\frac{8/2}{2}(1 + 0.25) = 2 \\times 1.25 = 2.5\\,\\text{kHz}$$"
  },
  // ---------- Chương 10 ----------
  {
    id: "old_042",
    chapter: 10,
    topic: "Băng thông 16-PAM RRC",
    source: "Đề GK 2024.2 · #19b14f",
    type: "mc",
    q: "Một hệ thống truyền thông số dùng điều chế <b>16-PAM</b> băng gốc với tốc độ bit $R_b = M\\,\\text{kbps}$ và bộ lọc RRC có hệ số roll-off $\\alpha$. Băng thông hệ thống là:",
    svg: null,
    opts: [
      "$\\dfrac{M(1 + \\alpha)}{8}\\,\\text{kHz}$",
      "$\\dfrac{M(1 + \\alpha)}{2}\\,\\text{kHz}$",
      "$M(1 + \\alpha)\\,\\text{kHz}$",
      "$\\dfrac{2M(1 + \\alpha)}{3}\\,\\text{kHz}$"
    ],
    ans: 0,
    hint: "$k = \\log_2(16) = 4$, thay vào $B = \\dfrac{R_b}{2k}(1 + \\alpha)$.",
    exp: "Với 16-PAM, $k = 4$:<br>$$B = \\frac{M}{2\\times 4}(1 + \\alpha) = \\frac{M(1 + \\alpha)}{8}\\,\\text{kHz}$$"
  },
  {
    id: "old_043",
    chapter: 10,
    topic: "Công dụng của biểu đồ mắt",
    source: "Đề GK 2024.2 · #8a8433 & Chữa đề CK tr.7",
    type: "mc",
    q: "Công dụng của biểu đồ mắt (eye diagram) là gì?",
    svg: {
      kind: "eye",
      isi: 0.16,
      caption: "Biểu đồ mắt quan sát trên 2 chu kỳ ký hiệu (0 → 2T)"
    },
    opts: [
      "Xác định thời điểm lấy mẫu tối ưu tại đầu ra bộ lọc phối hợp.",
      "Xác định tần suất lấy mẫu tại đầu ra bộ lọc phối hợp.",
      "Xác định thời điểm truyền tín hiệu.",
      "Không có đáp án đúng."
    ],
    ans: 0,
    hint: "Tại giữa mắt mở to nhất, biên độ dự phòng chống nhiễu đạt cực đại.",
    exp: "Biểu đồ mắt giúp <b>xác định thời điểm lấy mẫu tối ưu</b> và đánh giá mức ISI/nhiễu/jitter ở đầu ra bộ lọc phối hợp."
  },
  {
    id: "old_044",
    chapter: 10,
    topic: "Hiệu suất phổ 2-PAM (lý tưởng)",
    source: "Chữa đề GK2/CK các kỳ · Q8 & Q9",
    type: "sa",
    q: "Một kênh băng gốc có băng thông $B = 1\\,\\text{kHz}$. Khi dùng điều chế <b>2-PAM</b> và bộ lọc thông thấp lý tưởng ($\\alpha = 0$), tốc độ bit cực đại $R_b$ truyền được là bao nhiêu?",
    svg: null,
    ans: 2000,
    tol: 0.01,
    unit: "bps",
    disp: "2000 bps (= 2 kbps)",
    hint: "Với 2-PAM lý tưởng băng gốc: $R_b = 2B$.",
    exp: "$$R_b = 2kB = 2\\times 1\\times 1000 = 2000\\,\\text{bps}$$"
  },
  // ---------- Chương 11 ----------
  {
    id: "old_045",
    chapter: 11,
    topic: "Hiệu suất phổ 16-PSK (lý tưởng)",
    source: "Chữa đề GK2/CK các kỳ · Q17",
    type: "sa",
    q: "Một hệ thống truyền dẫn thông dải dùng điều chế <b>16-PSK</b> và bộ lọc thông thấp lý tưởng ($\\alpha = 0$), tốc độ bit $R_b = 16\\,\\text{kbps}$. Tính hiệu suất sử dụng phổ $\\eta$?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "bps/Hz",
    disp: "4 bps/Hz",
    hint: "Với $m$-PSK lý tưởng: $\\eta = \\log_2(m)$.",
    exp: "Băng thông thông dải $B = R_s = R_b / \\log_2(16) = 16/4 = 4\\,\\text{kHz}$.<br>Hiệu suất phổ: $\\eta = R_b / B = 16 / 4 = 4\\,\\text{bps/Hz}$."
  },
  {
    id: "old_046",
    chapter: 11,
    topic: "So sánh 2-PAM vs 2-ASK & 2-PSK vs 4-PSK",
    source: "Chữa đề GK2/CK các kỳ · Q21 & Q27",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> khi so sánh xác suất lỗi bit (BER) ở cùng $E_b/N_0$ trên kênh AWGN:",
    svg: null,
    opts: [
      "BER của 2-PAM (đối cực) bằng BER của 2-ASK (đối cực, giải điều chế đồng bộ).",
      "BER của 2-PSK (BPSK) bằng BER của 4-PSK (QPSK mã Gray).",
      "Ở cùng tốc độ bit $R_b$, 4-PSK chỉ cần một nửa băng thông của 2-PSK.",
      "4-PSK luôn có BER lớn hơn 2-PSK gấp 4 lần ở cùng $E_b/N_0$."
    ],
    ans: [0, 1, 2],
    hint: "Các sơ đồ 2-PAM đối cực, 2-ASK đối cực, 2-PSK và 4-PSK mã Gray đều có chung $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$!",
    exp: "Cả ba câu A, B, C đều ĐÚNG: 2-PAM, 2-ASK đối cực, 2-PSK và 4-PSK (Gray) đều đạt cùng đường cong BER $Q(\\sqrt{2E_b/N_0})$, và 4-PSK tiết kiệm gấp đôi băng thông so với 2-PSK."
  },
  // ---------- Bổ sung từ Đề CK 2021.1 & GK1/GK2 2023.1 ----------
  {
    id: "old_047",
    chapter: 1,
    topic: "Ưu điểm truyền thông số",
    source: "Đề CK 2021.1 · Q31 & GK1 2023.1",
    type: "mc",
    q: "Đâu là ưu điểm nổi bật nhất của truyền thông kỹ thuật số so với truyền thông tương tự?",
    svg: null,
    opts: [
      "Chi phí và độ phức tạp phần cứng luôn thấp hơn.",
      "Kháng tạp âm tốt hơn và thuận lợi cho việc ứng dụng các kỹ thuật xử lý tín hiệu tiên tiến (nén, mã hóa sửa lỗi, bảo mật).",
      "Không bao giờ cần đồng bộ thời gian.",
      "Không chịu ảnh hưởng bởi giới hạn băng thông."
    ],
    ans: 1,
    hint: "Nhớ lý do chính truyền thông hiện đại chuyển sang số hóa.",
    exp: "Truyền thông số vượt trội nhờ khả năng <b>kháng tạp âm/tái tạo tín hiệu</b> và dễ dàng tích hợp xử lý tín hiệu số (DSP), nén dữ liệu, mã hóa kênh và bảo mật."
  },
  {
    id: "old_048",
    chapter: 1,
    topic: "Bản tin số vs tương tự",
    source: "Đề CK 2021.1 · Q21 & GK1 2023.1 Đề 1",
    type: "mc",
    q: "Trong các lựa chọn sau, lựa chọn nào là <b>bản tin số (digital message)</b>?",
    svg: null,
    opts: [
      "Số đo liên tục của nhiệt kế thủy ngân trong phòng làm việc.",
      "Biểu đồ giá chứng khoán theo từng ngày.",
      "File nhạc số (như MP3/WAV lưu trên máy tính).",
      "Đồ thị biến thiên điện áp âm thanh tương tự từ micro."
    ],
    ans: 2,
    hint: "Bản tin số được biểu diễn bởi dãy ký tự/bit rời rạc hữu hạn.",
    exp: "<b>File nhạc số</b> (hoặc mã Morse, dữ liệu LED 7 thanh) là bản tin số vì đã được mã hóa thành chuỗi bit hữu hạn."
  },
  {
    id: "old_049",
    chapter: 1,
    topic: "Nguyên nhân sai khác tín hiệu thu",
    source: "Đề CK 2021.1 · Q15",
    type: "mc",
    q: "Điều gì làm cho tín hiệu nhận được $r(t)$ ở đầu thu khác với tín hiệu đã truyền đi $s(t)$?",
    svg: null,
    opts: [
      "Chỉ do các nguồn nhiễu nhân tạo.",
      "Chỉ do các nguồn nhiễu tự nhiên.",
      "Do sự xuất hiện của tạp âm (noise) và các nguồn can nhiễu (interference) cùng méo kênh truyền.",
      "Do bộ mã hóa nguồn."
    ],
    ans: 2,
    hint: "Chọn đáp án bao quát nhất.",
    exp: "Trên kênh truyền thực tế, tín hiệu bị biến dạng do cả <b>tạp âm ngẫu nhiên</b> (như AWGN) lẫn <b>các nguồn can nhiễu</b> khác (nhiễu đồng kênh, nhiễu liên ký hiệu...)."
  },
  {
    id: "old_050",
    chapter: 1,
    topic: "Kênh truyền dẫn",
    source: "Đề GK1 2023.1 · Đề 1 Q10",
    type: "mc",
    q: "Lựa chọn nào sau đây <b>KHÔNG</b> phải là một kênh truyền trong hệ thống truyền thông số?",
    svg: null,
    opts: ["Cáp đồng trục.", "Cáp quang.", "Môi trường chân không.", "Đường dẫn nhiệt."],
    ans: 3,
    hint: "Sóng điện từ truyền tốt trong cả chân không, còn nhiệt thì không dùng làm kênh viễn thông số.",
    exp: "Cáp đồng trục, cáp quang và môi trường không gian tự do/chân không đều là kênh truyền viễn thông chuẩn; <b>đường dẫn nhiệt</b> không phải."
  },
  {
    id: "old_051",
    chapter: 1,
    topic: "Vai trò bộ chuyển đổi đầu vào",
    source: "Đề GK1 2023.1 · Đề 2 Q5",
    type: "mc",
    q: "Trong sơ đồ khối tổng quát của hệ thống truyền thông số, vai trò của <b>bộ chuyển đổi đầu vào</b> (input transducer) là gì?",
    svg: null,
    opts: [
      "Chuyển đổi thông điệp/tín hiệu vật lý (âm thanh, hình ảnh) thành tín hiệu điện.",
      "Lọc nhiễu tần số cao.",
      "Thêm bit kiểm tra chẵn lẻ.",
      "Điều chế tín hiệu lên sóng mang cao tần."
    ],
    ans: 0,
    hint: "Ví dụ thực tế: micro hoặc cảm biến hình ảnh (camera).",
    exp: "Bộ chuyển đổi đầu vào biến đổi tín hiệu vật lý gốc sang tín hiệu điện để bộ phát có thể xử lý."
  },
  {
    id: "old_052",
    chapter: 2,
    topic: "Biến đổi tín hiệu từ đồ thị",
    source: "Đề GK1 2023.1 · Đề 1 Q6",
    type: "mc",
    q: "Cho tín hiệu tam giác $x(t)$ nối từ $(0, 1)$ đến $(3, 0)$ như đường xanh liền. Tín hiệu $y(t)$ nối từ $(-2/3, 0)$ đến $(1/3, 1)$ (đường đỏ nét đứt) có biểu thức theo $x(t)$ là:",
    svg: {
      kind: "transform",
      title: "x(t) & y(t)",
      xMin: -1.5, xMax: 3.5, yMin: -0.3, yMax: 1.4,
      series: [
        { label: "x(t)", color: "primary", points: [[-1.5, 0], [0, 0], [0, 1], [3, 0], [3.5, 0]] },
        { label: "y(t)", color: "bad", dashed: true, points: [[-1.5, 0], [-0.667, 0], [0.333, 1], [0.333, 0], [3.5, 0]] }
      ],
      caption: "Đồ thị gốc x(t) (xanh liền) và đồ thị biến đổi y(t) (đỏ nét đứt)"
    },
    opts: ["$y(t) = x(-3t + 1)$", "$y(t) = x(3t - 1)$", "$y(t) = x(-t/3 + 1)$", "$y(t) = x(3t + 2)$"],
    ans: 0,
    hint: "Thay hai đầu mút $t = -2/3$ (phải ra $3$) và $t = 1/3$ (phải ra $0$) vào đối số!",
    exp: "Kiểm tra $y(t) = x(-3t + 1)$:<br>- Tại $t = -2/3$: $-3(-2/3)+1 = 3 \\Rightarrow x(3) = 0$.<br>- Tại $t = 1/3$: $-3(1/3)+1 = 0 \\Rightarrow x(0) = 1$.<br>Đồ thị bị lật ngược và nén 3 lần nên $y(t) = x(-3t + 1)$."
  },
  {
    id: "old_053",
    chapter: 2,
    topic: "Biến đổi tín hiệu (đề 2)",
    source: "Đề GK1 2023.1 · Đề 2 Q6",
    type: "mc",
    q: "Cho $x(t)$ là tam giác từ $(0, 1)$ đến $(3, 0)$. Tín hiệu $y(t)$ là tam giác từ $(-1, 0)$ đến $(1/2, 1)$ như hình vẽ. Biểu thức của $y(t)$ theo $x(t)$ là:",
    svg: {
      kind: "transform",
      title: "x(t) & y(t)",
      xMin: -1.6, xMax: 3.5, yMin: -0.3, yMax: 1.4,
      series: [
        { label: "x(t)", color: "primary", points: [[-1.5, 0], [0, 0], [0, 1], [3, 0], [3.5, 0]] },
        { label: "y(t)", color: "bad", dashed: true, points: [[-1.5, 0], [-1, 0], [0.5, 1], [0.5, 0], [3.5, 0]] }
      ],
      caption: "Đồ thị gốc x(t) (xanh) và đồ thị biến đổi y(t) trên [-1, 0.5] (đỏ)"
    },
    opts: ["$y(t) = x(-2t + 1)$", "$y(t) = x(2t - 1)$", "$y(t) = x(-2t - 1)$", "$y(t) = x(t/2 + 1)$"],
    ans: 0,
    hint: "Thay $t = -1$ (cần ra $3$) và $t = 1/2$ (cần ra $0$) vào đối số!",
    exp: "Kiểm tra $y(t) = x(-2t + 1)$:<br>- Tại $t = -1$: $-2(-1)+1 = 3 \\Rightarrow x(3) = 0$.<br>- Tại $t = 1/2$: $-2(1/2)+1 = 0 \\Rightarrow x(0) = 1$.<br>Vậy $y(t) = x(-2t + 1)$."
  },
  {
    id: "old_054",
    chapter: 2,
    topic: "Cực đại tích chập hai xung chữ nhật",
    source: "Đề GK1 2023.1 · Đề 1 Q7",
    type: "sa",
    q: "Cho xung chữ nhật $x(t) = 2$ với $1/2 \\le t \\le 3$ và bằng $0$ ở ngoài. Giá trị lớn nhất của tích chập $y(t) = (x * x)(t)$ là bao nhiêu?",
    svg: null,
    ans: 10,
    tol: 0.01,
    unit: "",
    disp: "10",
    hint: "Tích chập của xung chữ nhật cao $A$, rộng $W$ với chính nó là tam giác có đỉnh $A^2 \\cdot W$.",
    exp: "Chiều cao $A = 2$, độ rộng $W = 3 - 0.5 = 2.5$.<br>Khi hai xung trùng khít hoàn toàn, giá trị cực đại là:<br>$$y_{\\max} = \\int_{1/2}^{3} 2^2\\,d\\tau = A^2 W = 4 \\times 2.5 = 10$$"
  },
  {
    id: "old_055",
    chapter: 2,
    topic: "Cực đại tích chập (đề 2)",
    source: "Đề GK1 2023.1 · Đề 2 Q7",
    type: "sa",
    q: "Cho xung chữ nhật $x(t) = 3$ với $1 \\le t \\le 5$ và bằng $0$ ở ngoài. Giá trị lớn nhất của $y(t) = (x * x)(t)$ là bao nhiêu?",
    svg: null,
    ans: 36,
    tol: 0.01,
    unit: "",
    disp: "36",
    hint: "Đỉnh tích chập bằng đúng năng lượng xung: $E_x = A^2 W$.",
    exp: "Độ rộng $W = 5 - 1 = 4$, biên độ $A = 3$:<br>$$y_{\\max} = A^2 W = 3^2 \\times 4 = 36$$"
  },
  {
    id: "old_056",
    chapter: 2,
    topic: "Công suất tín hiệu hình sin",
    source: "Đề GK1 2023.1 · Đề 2 Q3",
    type: "sa",
    q: "Xác định công suất trung bình của tín hiệu $g(t) = 3\\sin(2\\pi f t + \\pi/4)$?",
    svg: null,
    ans: 4.5,
    tol: 0.01,
    unit: "W",
    disp: "4.5 W",
    hint: "Với $g(t) = A\\sin(\\omega t + \\phi)$, công suất trung bình $P = A^2 / 2$.",
    exp: "$$P = \\frac{A^2}{2} = \\frac{3^2}{2} = 4.5\\,\\text{W}$$"
  },
  {
    id: "old_057",
    chapter: 2,
    topic: "Kiểm tra tín hiệu năng lượng",
    source: "Đề GK1 2023.1 · Đề 1 Q5 & Đề 2 Q4",
    type: "mc",
    q: "Xét tín hiệu hữu hạn $x(t) = -\\frac{1}{3}t + 1$ với $0 \\le t \\le 3$ và bằng $0$ ngoài khoảng đó. Kết luận nào đúng?",
    svg: null,
    opts: [
      "Là tín hiệu năng lượng (với $E = 1$, $P = 0$).",
      "Là tín hiệu công suất (với $P = 1/3$).",
      "Không phải tín hiệu năng lượng cũng không phải tín hiệu công suất.",
      "Có năng lượng vô hạn."
    ],
    ans: 0,
    hint: "Tính $E = \\int_0^3 (-t/3 + 1)^2\\,dt$.",
    exp: "$$E = \\int_0^3 \\left(1 - \\frac{t}{3}\\right)^2\\,dt = \\left[-\\left(1 - \\frac{t}{3}\\right)^3\\right]_0^3 = 1 < \\infty$$<br>Vì $0 < E < \\infty$ nên $P = 0$, đây là <b>tín hiệu năng lượng</b>."
  },
  {
    id: "old_058",
    chapter: 3,
    topic: "Số bit mỗi ký hiệu (m = 8)",
    source: "Đề GK1 2023.1 · Đề 1 Q9",
    type: "sa",
    q: "Cho chùm tín hiệu $\\mathcal{M} = \\{s_i,\\; 1 \\le i \\le 8\\}$ với ánh xạ 1–1 vào không gian Hamming $\\mathbb{H}_k$. Mỗi dạng sóng truyền $s_i$ tương ứng với bao nhiêu bit?",
    svg: null,
    ans: 3,
    tol: 0.001,
    unit: "bit",
    disp: "3 bit",
    hint: "$k = \\log_2(8)$.",
    exp: "$$k = \\log_2(m) = \\log_2(8) = 3\\,\\text{bit/symbol}$$"
  },
  {
    id: "old_059",
    chapter: 3,
    topic: "Khoảng cách Hamming (GK1 2023.1)",
    source: "Đề GK1 2023.1 · Đề 2 Q8",
    type: "sa",
    q: "Tính khoảng cách Hamming giữa hai chuỗi bit $A = 110101$ và $B = 111011$?",
    svg: null,
    ans: 3,
    tol: 0.001,
    unit: "",
    disp: "3",
    hint: "So sánh từng bit từ trái sang phải (6 vị trí).",
    exp: "Hai chuỗi khác nhau tại các vị trí thứ 3 ($0\\ne 1$), thứ 4 ($1\\ne 0$) và thứ 5 ($0\\ne 1$), nên $d_H(A, B) = 3$."
  },
  {
    id: "old_060",
    chapter: 3,
    topic: "Giải nghĩa từ viết tắt BER",
    source: "Đề CK 2021.1 · Q20",
    type: "mc",
    q: "Thuật ngữ <b>BER</b> trong truyền thông số là viết tắt của cụm từ tiếng Anh nào?",
    svg: null,
    opts: ["Bit Error Relay.", "Bit Evaluation Rate.", "Bit Error Rate.", "Bit Efficient Rate."],
    ans: 2,
    hint: "Tỷ lệ lỗi bit.",
    exp: "<b>BER</b> = <b>Bit Error Rate</b> (tỷ lệ lỗi bit)."
  },
  {
    id: "old_061",
    chapter: 3,
    topic: "Định nghĩa kênh AWGN",
    source: "Đề CK 2021.1 · Q18",
    type: "mc",
    q: "Kênh <b>AWGN</b> là viết tắt của:",
    svg: null,
    opts: [
      "Additive White Gaussian Noise.",
      "Additional White Gaussian Noise.",
      "Add White Gauss Noise.",
      "Adaptive White Gaussian Noise."
    ],
    ans: 0,
    hint: "Cộng (Additive) + Trắng (White) + Gaussian + Nhiễu (Noise).",
    exp: "<b>AWGN</b> = <b>Additive White Gaussian Noise</b>."
  },
  {
    id: "old_062",
    chapter: 6,
    topic: "Đáp ứng xung MF cho xung dốc lên",
    source: "Đề CK 2021.1 / GK1 2022.1 · #0cf6f8",
    type: "mc",
    q: "Cho xung dốc lên $s(t) = t/T$ trên $[0, T]$ (đỉnh bằng $1$ tại $t = T$). Đáp ứng xung $h(t) = s(T - t)$ của bộ lọc phối hợp nhân quả là:",
    svg: {
      kind: "transform",
      title: "s(t)",
      xMin: -0.3, xMax: 1.4, yMin: -0.2, yMax: 1.3,
      series: [
        { label: "s(t) dốc lên", color: "primary", points: [[-0.2, 0], [0, 0], [1, 1], [1, 0], [1.3, 0]] }
      ],
      caption: "Xung đầu vào s(t) = t/T trên [0, T]"
    },
    opts: [
      "Xung dốc xuống từ $1$ (tại $t = 0$) về $0$ (tại $t = T$).",
      "Xung dốc lên từ $0$ (tại $t = 0$) lên $1$ (tại $t = T$).",
      "Xung hình thang trên $[0, 2T]$.",
      "Xung dốc lên nằm ở $[-T, 0]$."
    ],
    ans: 0,
    hint: "Lật ngược qua trục tung rồi dịch phải một khoảng $T$.",
    exp: "Với $s(t) = t/T$ trên $[0, T]$: $h(t) = s(T - t) = (T - t)/T = 1 - t/T$ trên $[0, T]$, tức <b>dốc xuống từ $1$ về $0$</b>."
  },
  {
    id: "old_063",
    chapter: 7,
    topic: "BER 2-PAM (GK2 2023.1 Đề 01)",
    source: "Đề GK2 2023.1 · Đề 01 Q12",
    type: "sa",
    q: "Hệ thống <b>2-PAM</b> cung cấp năng lượng mỗi bit $E_b = 5\\times 10^{-6}\\,\\text{W}\\cdot\\text{s}$ trên kênh AWGN có $N_0 = 10^{-6}\\,\\text{W/Hz}$. Biết $$\\operatorname{erfc}(\\sqrt{5}) \\approx 1.5654\\times 10^{-3}.$$ Tính xác suất lỗi bit $P_b$?",
    svg: null,
    ans: 7.827e-4,
    tol: 0.02,
    unit: "",
    disp: "7.83e-4",
    hint: "$E_b/N_0 = 5$, áp dụng $P_b = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{5})$. Có thể nhập dạng khoa học như <code>1.23e-4</code>.",
    exp: "$$P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{5\\times 10^{-6}}{10^{-6}}}\\right) = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{5}) \\approx 7.83\\times 10^{-4}$$"
  },
  {
    id: "old_064",
    chapter: 10,
    topic: "Tốc độ bit 2-PAM RRC",
    source: "Đề GK2 2023.1 · Đề 01 Q10",
    type: "sa",
    q: "Một kênh băng gốc có băng thông $B = 2\\,\\text{kHz}$. Khi dùng điều chế <b>2-PAM</b> và bộ lọc RRC có hệ số uốn $\\alpha = 0.35$, tốc độ truyền bit cực đại $R_b$ là bao nhiêu (đơn vị kbps)?",
    svg: null,
    ans: 2.963,
    tol: 0.015,
    unit: "kbps",
    disp: "2.96 kbps (≈ 2963 bps)",
    hint: "$R_b = \\dfrac{2kB}{1 + \\alpha}$ với $k = 1$.",
    exp: "$$R_b = \\frac{2\\times 1\\times 2}{1 + 0.35} = \\frac{4}{1.35} \\approx 2.963\\,\\text{kbps}$$"
  },
  {
    id: "old_065",
    chapter: 10,
    topic: "Băng thông 8-PAM lý tưởng",
    source: "Đề GK2 2023.1 · Đề 01 Q18",
    type: "sa",
    q: "Không gian tín hiệu <b>8-PAM</b> băng gốc có tốc độ bit $R_b = 16\\,\\text{kbps}$. Băng thông băng gốc khi dùng bộ lọc thông thấp lý tưởng ($\\alpha = 0$) là bao nhiêu?",
    svg: null,
    ans: 2.667,
    tol: 0.015,
    unit: "kHz",
    disp: "2.67 kHz (= 8/3 kHz)",
    hint: "$k = \\log_2(8) = 3$, $B = \\dfrac{R_b}{2k}$.",
    exp: "$$B = \\frac{R_b}{2\\log_2(8)} = \\frac{16}{2\\times 3} = \\frac{8}{3} \\approx 2.67\\,\\text{kHz}$$"
  },
  {
    id: "old_066",
    chapter: 10,
    topic: "Tỷ số hiệu suất phổ 256-PAM vs 128-PAM",
    source: "Đề GK2 2023.1 · Đề 01 Q20 · Quiz 2025.1",
    type: "sa",
    q: "Hiệu suất sử dụng phổ của không gian tín hiệu <b>256-PAM</b> lớn hơn <b>128-PAM</b> (cùng bộ lọc) bao nhiêu dB?",
    svg: null,
    ans: 0.58,
    tol: 0.03,
    unit: "dB",
    disp: "0.58 dB",
    hint: "Tỷ số tuyến tính là $\\dfrac{\\log_2 256}{\\log_2 128} = \\dfrac{8}{7}$, đổi sang dB bằng $10\\log_{10}(8/7)$.",
    exp: "$$\\Delta\\eta_{\\mathrm{dB}} = 10\\log_{10}\\!\\left(\\frac{8}{7}\\right) \\approx 0.58\\,\\text{dB}$$"
  },
  {
    id: "old_067",
    chapter: 10,
    topic: "Độ mở biểu đồ mắt & hiệu năng",
    source: "Đề GK2 2023.1 · Đề 01 Q11",
    type: "mc",
    q: "Trong hệ thống 2-PAM, khi độ mở dọc của <b>biểu đồ mắt (eye diagram)</b> càng lớn thì hiệu năng chống nhiễu của hệ thống sẽ:",
    svg: {
      kind: "eye",
      isi: 0.1,
      caption: "Biểu đồ mắt minh họa độ mở dọc lớn (biên độ dự phòng chống nhiễu cao)"
    },
    opts: ["Tăng (tốt hơn, BER giảm).", "Giảm (kém hơn).", "Không thay đổi.", "Không thể đánh giá."],
    ans: 0,
    hint: "Độ mở dọc mắt chính là biên độ dự phòng chống nhiễu (noise margin).",
    exp: "Mắt mở càng rộng chứng tỏ ISI càng nhỏ và biên độ dự phòng chống nhiễu càng lớn, nên <b>hiệu năng hệ thống tăng</b>."
  },
  {
    id: "old_068",
    chapter: 10,
    topic: "Hiệu suất phổ 128-ASK & 4-ASK vs 4-PAM",
    source: "Đề GK2 2023.1 · Đề 01 Q23 & Q24",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về hiệu suất sử dụng phổ (bộ lọc lý tưởng $\\alpha = 0$):",
    svg: null,
    opts: [
      "Hiệu suất phổ của điều chế thông dải 128-ASK lý tưởng là $7\\,\\text{bps/Hz}$.",
      "Hiệu suất phổ của điều chế thông dải 4-ASK bằng đúng một nửa hiệu suất phổ của điều chế băng gốc 4-PAM.",
      "Trong điều chế PAM, các bit thông tin được liên hệ với biên độ của xung.",
      "Hiệu suất phổ của 4-ASK gấp đôi 4-PAM."
    ],
    ans: [0, 1, 2],
    hint: "128-ASK có $k = \\log_2(128) = 7$; điều chế thông dải chiếm băng thông gấp đôi băng gốc.",
    exp: "$\\eta_{\\text{128-ASK}} = \\log_2(128) = 7\\,\\text{bps/Hz}$. Vì $B_{\\text{pass}} = 2B_{\\text{base}}$, nên $\\eta_{\\text{4-ASK}} = 2$ bằng một nửa $\\eta_{\\text{4-PAM}} = 4$."
  },
  {
    id: "old_069",
    chapter: 11,
    topic: "Các giá trị pha của 4-PSK",
    source: "Đề GK2 2023.1 · Đề 01 Q27",
    type: "mc",
    q: "Trong điều chế <b>4-PSK</b> (QPSK), nếu pha ban đầu của ký hiệu $s_1$ là $\\theta_1 = \\dfrac{\\pi}{5}$, thì pha của 3 ký hiệu còn lại là:",
    svg: null,
    opts: [
      "$\\dfrac{7\\pi}{10},\\; \\dfrac{6\\pi}{5},\\; \\dfrac{17\\pi}{10}$",
      "$\\dfrac{2\\pi}{5},\\; \\dfrac{3\\pi}{5},\\; \\dfrac{4\\pi}{5}$",
      "$\\dfrac{4\\pi}{5},\\; \\dfrac{7\\pi}{5},\\; \\dfrac{9\\pi}{5}$",
      "$\\dfrac{\\pi}{2},\\; \\pi,\\; \\dfrac{3\\pi}{2}$"
    ],
    ans: 0,
    hint: "4 điểm chia đều đường tròn nên mỗi điểm cách nhau $\\Delta\\theta = \\dfrac{2\\pi}{4} = \\dfrac{\\pi}{2}$.",
    exp: "Cộng liên tiếp $\\pi/2 = 5\\pi/10$ vào $\\pi/5 = 2\\pi/10$:<br>- $\\theta_2 = \\frac{2\\pi}{10} + \\frac{5\\pi}{10}$ ($= \\frac{7\\pi}{10}$)<br>- $\\theta_3 = \\frac{12\\pi}{10} = \\frac{6\\pi}{5}$<br>- $\\theta_4 = \\frac{17\\pi}{10}$."
  },
  {
    id: "old_070",
    chapter: 11,
    topic: "Băng thông 2-PSK RRC (đổi số)",
    source: "Đề GK2 2023.1 · Đề 01 Q25 (đổi số)",
    type: "sa",
    q: "Một kênh thông dải có băng thông $B = 6\\,\\text{MHz}$ quanh sóng mang $f_0 = 2.4\\,\\text{GHz}$. Nếu dùng điều chế <b>2-PSK</b> với bộ lọc RRC hệ số uốn $\\alpha = 0.5$, tốc độ bit tối đa $R_b$ truyền được là bao nhiêu?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "Mbps",
    disp: "4 Mbps",
    hint: "Với 2-PSK thông dải RRC: $B = (1 + \\alpha)R_b$.",
    exp: "$$R_b = \\frac{B}{1 + \\alpha} = \\frac{6}{1 + 0.5} = 4\\,\\text{Mbps}$$"
  },
  // ---------- Bổ sung các câu còn thiếu từ Đề GK 2024.2 ----------
  {
    id: "old_071", chapter: 10, topic: "Khái niệm Time jitter", source: "Đề GK 2024.2 · #460b95", type: "mc",
    q: "Thời gian rung chuyển (<b>time jitter</b>) là gì?",
    svg: null,
    opts: [
      "Độ lệch vị trí của các xung (so với thời điểm lý tưởng).",
      "Thay đổi tần số.",
      "Thay đổi biên độ.",
      "Tất cả đáp án trên."
    ],
    ans: 0,
    hint: "Liên quan trực tiếp tới đồng bộ đồng hồ (clock jitter).",
    exp: "<b>Time jitter</b> là sự sai lệch vị trí/thời gian đến của các cạnh xung hoặc thời điểm lấy mẫu, thể hiện qua độ mở ngang của biểu đồ mắt."
  },
  {
    id: "old_072", chapter: 10, topic: "Thông tin từ biểu đồ mắt", source: "Đề GK 2024.2 · #101c72", type: "ms",
    q: "Biểu đồ mắt (eye diagram) cho biết thông tin về những yếu tố nào sau đây?",
    svg: { kind: "eye", isi: 0.16, caption: "Biểu đồ mắt 2 mức với các thông số noise margin và clock jitter" },
    opts: [
      "Clock jitter (sai khác thời gian giữa các tín hiệu).",
      "Tỷ số tín hiệu trên nhiễu / biên độ dự phòng chống nhiễu (noise margin).",
      "Thời điểm lấy mẫu tối ưu tại đầu ra bộ lọc phối hợp.",
      "Thuật toán mã hóa nguồn (JPEG/MP3)."
    ],
    ans: [0, 1, 2],
    hint: "Cả 3 đặc trưng trên đều đọc trực tiếp từ độ mở ngang, độ mở dọc và điểm rộng nhất của mắt.",
    exp: "Biểu đồ mắt cung cấp đồng thời thông tin về <b>clock jitter</b>, <b>biên độ dự phòng chống nhiễu (SNR)</b> và <b>thời điểm lấy mẫu tối ưu</b>."
  },
  {
    id: "old_073", chapter: 10, topic: "So sánh chịu AWGN của ASK/FSK/PSK", source: "Đề GK 2024.2 · #e5d8d3 & #3ee60a", type: "mc",
    q: "Trong 3 phương thức điều chế cơ bản ASK, FSK, PSK (cùng điều kiện thực tế trên kênh vô tuyến), phương thức nào <b>nhạy cảm nhất với nhiễu biên độ / AWGN</b> và hiếm khi dùng trong modem băng rộng?",
    svg: null,
    opts: ["ASK (Amplitude Shift Keying).", "FSK (Frequency Shift Keying).", "PSK (Phase Shift Keying).", "Tất cả đều bị ảnh hưởng bởi AWGN như nhau."],
    ans: 0,
    hint: "Nhiễu cộng tác động trực tiếp vào biên độ tín hiệu.",
    exp: "<b>ASK</b> chỉ mã hóa thông tin trên biên độ nên rất nhạy cảm với nhiễu biên độ và suy hao kênh truyền (fading), vì vậy ít dùng trong modem/vô tuyến hiện đại."
  },
  {
    id: "old_074", chapter: 10, topic: "Điều chế băng gốc có tần số sóng mang", source: "Đề GK 2024.2 · #67cbd3", type: "mc",
    q: "Điều chế tín hiệu tại <b>băng tần cơ sở (baseband)</b> có tần số sóng mang (tần số bộ dao động) $f_0$ bằng:",
    svg: null,
    opts: ["$f_0 = 0\\,\\text{Hz}$", "$f_0 \\ne 0\\,\\text{Hz}$", "$f_0 = 10\\,\\text{Hz}$", "$f_0 = 50\\,\\text{Hz}$"],
    ans: 0,
    hint: "Phổ của tín hiệu băng gốc tập trung quanh gốc tần số $f = 0$.",
    exp: "Điều chế băng gốc (như $m$-PAM, NRZ, RZ, Manchester) không dịch lên sóng mang cao tần nên $f_0 = 0\\,\\text{Hz}$."
  },
  {
    id: "old_075", chapter: 11, topic: "Mục đích của điều chế", source: "Đề GK 2024.2 · #645eed", type: "ms",
    q: "Chọn tất cả các mục đích quan trọng của việc <b>điều chế (modulation)</b> lên sóng mang cao tần trong truyền thông vô tuyến:",
    svg: null,
    opts: [
      "Cho phép dùng kích thước ăng-ten khả thi (tỷ lệ với bước sóng $\\lambda = c/f_0$).",
      "Cho phép ghép kênh/truyền tải đồng thời nhiều luồng tín hiệu ở các dải tần khác nhau (FDM).",
      "Đưa phổ tín hiệu vào vùng tần số thuận lợi để truyền xa qua kênh.",
      "Loại bỏ hoàn toàn nhu cầu có bộ lọc tại phía thu."
    ],
    ans: [0, 1, 2],
    hint: "Bộ thu vẫn cần bộ lọc thông dải/phối hợp để tách kênh và khử nhiễu ngoài băng.",
    exp: "Điều chế giúp giảm kích thước ăng-ten, cho phép truyền nhiều kênh song song và phù hợp đặc tính lan truyền của môi trường vô tuyến."
  },
  {
    id: "old_076", chapter: 5, topic: "Khâu mất mát trong mô hình truyền thông", source: "Đề GK 2024.2 · #e7809a", type: "mc",
    q: "Trong mô hình hệ thống truyền thông $\\mathbf{u}_T \\to s(t) \\to r(t) = s(t) + n(t)$, phát biểu nào sau đây <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Khôi phục $s(t)$ từ $r(t)$ là một quá trình không mất mát (không có lỗi).",
      "Khôi phục $\\mathbf{u}_T$ từ $s(t)$ là một quá trình mất mát.",
      "Khôi phục $s(t)$ từ $r(t)$ là một quá trình mất mát (có lỗi).",
      "Không có đáp án đúng."
    ],
    ans: 2,
    hint: "Ánh xạ $\\mathbf{u}_T \\leftrightarrow s(t)$ là 1–1 (không mất mát), còn nhiễu $n(t)$ gây sai lệch khi ước lượng $s(t)$ từ $r(t)$.",
    exp: "Do tồn tại tạp âm ngẫu nhiên $n(t)$, quá trình ước lượng $s(t)$ từ $r(t)$ có thể gây lỗi ký hiệu; trong khi nếu biết đúng $s(t)$ thì ánh xạ ngược về $\\mathbf{u}_T$ không mất mát."
  },
  {
    id: "old_077", chapter: 10, topic: "Định nghĩa ASK", source: "Đề GK 2024.2 · #2145ee", type: "mc",
    q: "Kỹ thuật điều chế <b>ASK</b> là kết quả của sự kết hợp dịch khóa và:",
    svg: null,
    opts: ["Điều chế biên độ.", "Điều chế tương tự.", "Điều chế số.", "Không có đáp án đúng."],
    ans: 0,
    hint: "Amplitude Shift Keying.",
    exp: "<b>ASK</b> kết hợp nguyên lý dịch khóa số với <b>điều chế biên độ</b> của sóng mang."
  },
  {
    id: "old_078", chapter: 1, topic: "Độ nhạy môi trường của truyền thông số", source: "Đề GK 2024.2 · #783acb & Chữa đề CK tr.9", type: "mc",
    q: "So với truyền thông tương tự, hệ thống truyền thông kỹ thuật số thì _____ với sự thay đổi của môi trường truyền.",
    svg: null,
    opts: ["ít mẫn cảm", "mẫn cảm", "không phụ thuộc", "không có đáp án đúng"],
    ans: 0,
    hint: "Tín hiệu số có thể tái tạo lại tại các bộ lặp (regenerators).",
    exp: "Nhờ khả năng tách ngưỡng và tái tạo tín hiệu rời rạc, truyền thông số <b>ít mẫn cảm hơn</b> trước suy hao/biến động nhẹ của môi trường."
  },
  {
    id: "old_079", chapter: 10, topic: "ASK hiếm dùng trong modem", source: "Đề GK 2024.2 · #3ee60a", type: "mc",
    q: "Điều chế <b>ASK</b> hiếm khi được sử dụng trong modem vì:",
    svg: null,
    opts: [
      "Nó rất nhạy cảm với nhiễu.",
      "Nó chỉ quan tâm đến biên độ.",
      "Nó chỉ chuyển giữa trạng thái ON và OFF.",
      "Không có đáp án đúng."
    ],
    ans: 0,
    hint: "Thông tin nằm hoàn toàn ở biên độ nên tạp âm/suy hao làm sai mức rất dễ.",
    exp: "ASK rất nhạy cảm với nhiễu biên độ và thay đổi suy hao kênh truyền nên thường được thay bằng PSK hoặc QAM trong modem hiện đại."
  },
  // ===== Đề CK 2022.1 =====
  {
    id: "old_080",
    chapter: 2,
    topic: "Tín hiệu công suất",
    source: "Đề CK 2022.1 · #a30a8f",
    type: "mc",
    q: "Phát biểu nào sau đây đúng với <b>tín hiệu công suất</b> $g(t)$?",
    svg: null,
    opts: [
      "Tín hiệu công suất hội tụ đến một giá trị dương khi $t \\to \\infty$.",
      "Tín hiệu công suất có thể là hàm tuần hoàn.",
      "Tín hiệu có thể đồng thời là tín hiệu năng lượng và tín hiệu công suất tùy khoảng thời gian xét.",
      "Tín hiệu công suất luôn phân kỳ khi $t \\to \\infty$."
    ],
    ans: 1,
    hint: "Xét tín hiệu tuần hoàn $g(t) = A\\cos(2\\pi f_0 t)$: $E = \\infty$ nhưng $P = A^2/2$ hữu hạn dương.",
    exp: "Mọi tín hiệu tuần hoàn (khác 0) đều có năng lượng vô hạn và công suất trung bình hữu hạn dương ($0 < P < \\infty$), do đó là tín hiệu công suất. Một tín hiệu không thể đồng thời là tín hiệu năng lượng và tín hiệu công suất."
  },
  {
    id: "old_081",
    chapter: 6,
    topic: "Tính chất bộ lọc phối hợp",
    source: "Đề CK 2022.1 · #d4d4f6 · Quiz 2025.1",
    type: "mc",
    q: "Phát biểu nào sau đây đúng về <b>bộ lọc phối hợp</b> (matched filter)?",
    svg: null,
    opts: [
      "Nó đo lường mức độ tương quan giữa tín hiệu nhận được và đáp ứng xung của nó.",
      "Đặc tính của bộ lọc phối hợp được thiết kế phù hợp với tín hiệu đầu vào.",
      "Đáp ứng xung của bộ lọc phối hợp phụ thuộc trực tiếp vào hình dạng xung tín hiệu.",
      "Tất cả các đáp án trên đều đúng."
    ],
    ans: 3,
    hint: "Nhớ $h(t) = s^*(T - t)$ nên đầu ra lấy mẫu tại $t = T$ chính là tích vô hướng $\\langle r, s \\rangle$.",
    exp: "Bộ lọc phối hợp có đáp ứng xung $h(t) = s(T - t)$ (với tín hiệu thực), phụ thuộc trực tiếp vào dạng xung phát và đầu ra tại thời điểm lấy mẫu bằng đúng tương quan giữa $r(t)$ và $s(t)$."
  },
  {
    id: "old_082",
    chapter: 6,
    topic: "SNR cực đại bộ lọc phối hợp",
    source: "Đề CK 2022.1 · #3b6d0f & CK 2023.1 · #02d1d8",
    type: "mc",
    q: "Cho tín hiệu phát $$s(t) = \\begin{cases} A, & 0 \\le t \\le 1 \\text{ hoặc } 2 \\le t \\le 4, \\\\ 0, & \\text{ngược lại.} \\end{cases}$$ Tín hiệu thu $r(t) = s(t) + n(t)$ với nhiễu AWGN có PSD hai phía $N_0/2\\,\\text{[W/Hz]}$. Tỷ số tín hiệu trên nhiễu tối đa $\\mathrm{SNR}_{\\max}$ tại đầu ra bộ lọc phối hợp là:",
    svg: {
      kind: "transform",
      xMin: -0.5, xMax: 4.5, yMin: -0.3, yMax: 1.5,
      title: "s(t)/A",
      series: [{ points: [[-0.5,0],[0,0],[0,1],[1,1],[1,0],[2,0],[2,1],[4,1],[4,0],[4.5,0]], color: "primary" }],
      caption: "Xung s(t) bằng A trên [0,1] và [2,4] (tổng độ rộng 3 giây)"
    },
    opts: ["$6A^2/N_0$", "$2A^2/N_0$", "$4A^2/N_0$", "$A^2/N_0$"],
    ans: 0,
    hint: "Dùng công thức $\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0}$ với $E_s = \\int s^2(t)\\,dt$.",
    exp: "Năng lượng xung:<br>$$E_s = \\int_0^1 A^2\\,dt + \\int_2^4 A^2\\,dt = (1 + 2)A^2 = 3A^2$$<br>Do đó:<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{6A^2}{N_0}$$"
  },
  {
    id: "old_083",
    chapter: 9,
    topic: "Bộ lọc thỏa mãn tiêu chuẩn Nyquist",
    source: "Đề CK 2022.1 · #aa54ce",
    type: "mc",
    q: "Ví dụ nào sau đây là các bộ lọc dùng để thỏa mãn tiêu chuẩn Nyquist không có ISI trong hệ thống truyền thông số?",
    svg: null,
    opts: [
      "Cả bộ lọc Raised Cosine (RC) và Root Raised Cosine (RRC, khi ghép cặp Tx+Rx).",
      "Chỉ bộ lọc Raised Cosine.",
      "Chỉ bộ lọc Root Raised Cosine đơn lẻ.",
      "Bộ lọc Cosine đơn thuần."
    ],
    ans: 0,
    hint: "RRC bản thân không thỏa Nyquist đơn lẻ, nhưng cặp RRC ở Tx và Rx tạo ra RC thỏa mãn Nyquist.",
    exp: "Raised Cosine (RC) thỏa trực tiếp tiêu chuẩn Nyquist; còn cặp Root Raised Cosine (RRC) ở phía phát và phía thu ghép nối tạo thành đáp ứng tổng RC không gây ISI."
  },
  {
    id: "old_084",
    chapter: 9,
    topic: "Tỷ lệ ký hiệu (Symbol rate)",
    source: "Đề CK 2022.1 · #99fd74",
    type: "mc",
    q: "<b>Tốc độ ký hiệu (symbol rate)</b> cho biết điều gì?",
    svg: null,
    opts: [
      "Tỷ lệ nhận ký tự tối đa có lỗi.",
      "Số lượng ký hiệu (symbol) truyền đi tối đa trong một giây (Baud).",
      "Băng thông tối đa được cấp phép cho hệ thống.",
      "Giá trị ISI tối đa cho phép."
    ],
    ans: 1,
    hint: "$R_s = 1/T$ có đơn vị ký hiệu/giây (Baud).",
    exp: "Tốc độ ký hiệu (symbol rate, ký hiệu $R_s = 1/T$) đo số ký hiệu được truyền đi trong một giây."
  },
  {
    id: "old_085",
    chapter: 9,
    topic: "Đặc điểm và công dụng bộ lọc RRC",
    source: "Đề CK 2022.1 · #a9670d & #3d3464 · Quiz 2025.1",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về bộ lọc <b>Root Raised Cosine (RRC)</b>:",
    svg: null,
    opts: [
      "Đáp ứng xung được xác định bởi hàm root raised cosine (không phải hàm chữ nhật hay hàm sin đơn thuần).",
      "Khi đặt đồng bộ ở cả phía phát và phía thu, RRC giúp giảm/triệt tiêu ISI tại điểm lấy mẫu tối ưu.",
      "Đáp ứng tần số $|H_{\\text{RRC}}(f)| = \\sqrt{H_{\\text{RC}}(f)}$.",
      "RRC có thể triệt tiêu hoàn toàn mọi loại tạp âm nhiệt AWGN trên mọi tần số."
    ],
    ans: [0, 1, 2],
    hint: "Không có bộ lọc tuyến tính nào triệt tiêu hoàn toàn nhiễu AWGN ở mọi tần số trong dải thông.",
    exp: "A, B, C đúng theo định nghĩa bộ lọc RRC. D sai vì RRC chỉ tối đa hóa SNR (khi phối hợp) và triệt ISI khi ghép cặp với bộ lọc ở phía còn lại, không loại bỏ hoàn toàn nhiễu trắng trong băng thông."
  },
  {
    id: "old_086",
    chapter: 11,
    topic: "BPSK (2-PSK)",
    source: "Đề CK 2022.1 · #ec9ecd & CK 2023.1 · #e097e7",
    type: "mc",
    q: "Hệ thống điều chế <b>BPSK</b> truyền thông tin với tốc độ:",
    svg: null,
    opts: ["1 bit/ký hiệu", "2 bit/ký hiệu", "3 bit/ký hiệu", "4 bit/ký hiệu"],
    ans: 0,
    hint: "BPSK = Binary PSK ($m = 2$).",
    exp: "BPSK sử dụng $m = 2$ pha đối ngược ($0$ và $\\pi$) nên mang $\\log_2 2 = 1$ bit/ký hiệu."
  },
  {
    id: "old_087",
    chapter: 11,
    topic: "Định nghĩa 2-PSK",
    source: "Đề CK 2022.1 · #ac0767",
    type: "mc",
    q: "Đặc điểm nào mô tả đầy đủ và chính xác nhất về điều chế <b>2-PSK</b>?",
    svg: null,
    opts: [
      "Dữ liệu nhị phân được biểu diễn theo 2 giá trị khác nhau của góc pha tín hiệu sóng mang cosine.",
      "Dữ liệu nhị phân được biểu diễn theo 2 giá trị thay đổi của biên độ tín hiệu một chiều.",
      "Dữ liệu nhị phân được biểu diễn theo 2 giá trị thay đổi của tần số sóng mang.",
      "Không có phương án nào đúng."
    ],
    ans: 0,
    hint: "$s_1(t) = A\\cos(2\\pi f_0 t)$ và $s_2(t) = A\\cos(2\\pi f_0 t + \\pi)$.",
    exp: "Trong 2-PSK, bit 0 và bit 1 được ánh xạ vào hai góc pha cách nhau $\\pi$ (đối cực) của cùng một sóng mang cosine $f_0$."
  },
  // ===== Đề CK 2023.1 =====
  {
    id: "old_088",
    chapter: 10,
    topic: "Băng thông ASK vs băng gốc",
    source: "Đề CK 2023.1 · #902042 & CK 2023.2 · #42e9ea",
    type: "mc",
    q: "Với cùng tốc độ ký hiệu $R_s$ và bộ lọc định hình xung, tín hiệu điều chế thông dải <b>ASK</b> có băng thông như thế nào so với tín hiệu băng tần cơ sở (PAM)?",
    svg: null,
    opts: [
      "Một nửa băng tần cơ sở.",
      "Bằng băng tần cơ sở.",
      "Gấp đôi băng tần cơ sở.",
      "Gấp bốn lần băng tần cơ sở."
    ],
    ans: 2,
    hint: "Dịch phổ từ $[-B_{\\text{bb}}, +B_{\\text{bb}}]$ lên quanh $+f_0$ tạo ra dải $[f_0 - B_{\\text{bb}}, f_0 + B_{\\text{bb}}]$ có độ rộng $2B_{\\text{bb}}$.",
    exp: "Điều chế sóng mang thông dải (DSB) như ASK/PSK có băng thông thông dải $B_{\\text{pb}} = 2 B_{\\text{bb}} = R_s(1+\\alpha)$, gấp đôi băng thông băng gốc $B_{\\text{bb}} = \\frac{R_s}{2}(1+\\alpha)$."
  },
  {
    id: "old_089",
    chapter: 3,
    topic: "Nhiễu Gauss",
    source: "Đề CK 2023.1 · #3d020f",
    type: "mc",
    q: "Nhiễu Gauss (Gaussian noise) được đặc trưng là (chọn câu trả lời đúng nhất):",
    svg: null,
    opts: [
      "Nhiễu xanh.",
      "Nhiễu có biên độ tuân theo phân bố chuẩn (Normal distribution).",
      "Nhiễu trắng.",
      "Nhiễu đỏ."
    ],
    ans: 1,
    hint: "\"Trắng\" mô tả phổ tần phẳng; \"Gaussian\" mô tả phân bố xác suất biên độ.",
    exp: "Tên gọi Gaussian xuất phát từ phân bố xác suất chuẩn (Gaussian/Normal) của biên độ nhiễu tại mỗi thời điểm lấy mẫu."
  },
  {
    id: "old_090",
    chapter: 2,
    topic: "Chu kỳ lấy mẫu Nyquist",
    source: "Đề CK 2023.1 · #fe0658 & CK 2023.2 · #58ac9e",
    type: "mc",
    q: "Với tín hiệu $s(t) = 1 + \\sin(3000\\pi t) + \\cos(5000\\pi t)$, <b>chu kỳ lấy mẫu Nyquist</b> $T_N$ là:",
    svg: null,
    opts: ["$0.2\\,\\text{ms}$", "$0.4\\,\\text{ms}$", "$0.3\\,\\text{ms}$", "$0.1\\,\\text{ms}$"],
    ans: 0,
    hint: "Tìm $f_{\\max}$ từ $\\omega_{\\max} = 2\\pi f_{\\max} = 5000\\pi$, sau đó $f_N = 2f_{\\max}$ và $T_N = 1/f_N$.",
    exp: "Hai thành phần tần số là $1500\\,\\text{Hz}$ và $2500\\,\\text{Hz} \\Rightarrow f_{\\max} = 2500\\,\\text{Hz}$. Tốc độ Nyquist và chu kỳ Nyquist:<br>$$f_N = 2f_{\\max} = 5000\\,\\text{Hz} \\implies T_N = \\frac{1}{5000}\\,\\text{s} = 0.2\\,\\text{ms}$$"
  },
  {
    id: "old_091",
    chapter: 6,
    topic: "So sánh bộ thu tương quan và lọc phối hợp",
    source: "Đề CK 2023.1 · #a6a5bb & CK 2023.2 · #a6a5bb",
    type: "mc",
    q: "Cho một hệ thống sử dụng chòm sao điều chế gồm <b>512 tín hiệu</b> được xây dựng từ cơ sở trực chuẩn gồm <b>2 vector cơ sở</b>. Nhận định nào sau đây là đúng?",
    svg: null,
    opts: [
      "Hệ thống không tồn tại vì từ 2 vector cơ sở chỉ xây dựng được 2 tín hiệu.",
      "Bộ thu lọc phối hợp cần dùng tới 512 bộ lọc tương ứng với 512 tín hiệu.",
      "Bộ thu tương quan phức tạp hơn bộ thu lọc phối hợp (theo quan điểm đề gốc; cả hai chỉ cần $d = 2$ nhánh tương ứng 2 vector cơ sở).",
      "Bộ thu lọc phối hợp cần 514 bộ lọc (512 + 2)."
    ],
    ans: 2,
    hint: "Bộ thu chỉ cần chiếu $r(t)$ lên $d = 2$ hàm cơ sở trực chuẩn chứ không cần $m = 512$ bộ lọc!",
    exp: "Từ 2 vector cơ sở trực chuẩn có thể tạo vô số tổ hợp tuyến tính (VD: 512-QAM). Bộ thu chỉ cần $d = 2$ nhánh chiếu (2 bộ lọc phối hợp $b_1(T-t), b_2(T-t)$ hoặc 2 bộ tương quan). Theo đáp án đề thi cũ HUST, bộ thu tương quan (cần bộ nhân + bộ tích phân + đồng bộ xóa tích phân) được xem là phức tạp hơn bộ thu lọc phối hợp."
  },
  {
    id: "old_092",
    chapter: 4,
    topic: "Định nghĩa cơ sở trực giao",
    source: "Đề CK 2023.1 · #d32601 · Quiz 2025.1",
    type: "mc",
    q: "Phát biểu nào sau đây đúng về một <b>cơ sở</b> trực chuẩn trong kỹ thuật truyền thông?",
    svg: null,
    opts: [
      "Không gian tín hiệu có thể được xác định đầy đủ chỉ bởi một tập hợp con thực sự của các tín hiệu cơ sở.",
      "Nó có tính chất trực giao và không gian tín hiệu được xác định dựa trên tổ hợp tuyến tính của tất cả các tín hiệu cơ sở.",
      "Các tín hiệu cơ sở có thể không trực giao nhưng bắt buộc phải có năng lượng đơn vị.",
      "Không có đáp án đúng."
    ],
    ans: 1,
    hint: "Cơ sở trực chuẩn vừa trực giao đôi một vừa sinh đầy đủ không gian tín hiệu.",
    exp: "Các phần tử của cơ sở trực giao đôi một (năng lượng bằng 1 nếu trực chuẩn) và mọi tín hiệu trong chòm sao đều là tổ hợp tuyến tính của tất cả các tín hiệu cơ sở."
  },
  {
    id: "old_093",
    chapter: 4,
    topic: "Tính chất cơ sở trực chuẩn",
    source: "Đề CK 2023.1 · #f3d4ce & CK 2023.2 · #3e7f3d",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về <b>cơ sở trực chuẩn</b>:",
    svg: null,
    opts: [
      "Cùng một tập vector độc lập tuyến tính, nếu viết theo thứ tự khác khi trực chuẩn hóa Gram–Schmidt thì tạo ra một cơ sở trực chuẩn khác.",
      "Cùng một tập vector độc lập tuyến tính, nếu viết theo thứ tự khác luôn tạo ra cùng một cơ sở trực chuẩn.",
      "Với bất kỳ cơ sở nào của không gian vector hữu hạn chiều, tồn tại một tích vô hướng sao cho cơ sở đó trở thành trực chuẩn.",
      "Mọi tập trực giao gồm các vector khác 0 đều tự động là phụ thuộc tuyến tính."
    ],
    ans: [0, 2],
    hint: "Cẩn thận với bẫy thứ tự vector trong Gram–Schmidt!",
    exp: "Gram–Schmidt phụ thuộc trực tiếp vào thứ tự các vector đầu vào (nên A đúng, B sai). Với mọi cơ sở hữu hạn chiều đều có thể định nghĩa tích vô hướng chuẩn hóa (C đúng). Các vector trực giao khác 0 luôn độc lập tuyến tính (D sai)."
  },
  {
    id: "old_094",
    chapter: 11,
    topic: "Giới hạn BER m-PSK khi m → ∞",
    source: "Đề CK 2023.1 · #d22c72",
    type: "mc",
    q: "Trong điều chế $m$-PSK (năng lượng ký hiệu $E_s$ cố định), khi $m \\to \\infty$ thì xác suất lỗi ký hiệu $P_s(e)$ sẽ tiến tới:",
    svg: null,
    opts: ["$1$", "Một hằng số nhỏ hơn $0.5$", "$0$", "Không xác định"],
    ans: 0,
    hint: "Khi $m \\to \\infty$, $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m) \\to 0$ và vùng Voronoi thu hẹp về một tia.",
    exp: "Khi $m \\to \\infty$, khoảng cách giữa hai ký hiệu liên tiếp tiến về 0 nên xác suất đoán đúng tiến về $1/m \\to 0$, do đó xác suất lỗi ký hiệu $P_s(e) \\to 1$."
  },
  {
    id: "old_095",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "Đề CK 2023.1 · #f7ec09 · Quiz 2025.1",
    type: "mc",
    q: "Phát biểu nào sau đây đúng với <b>tín hiệu năng lượng</b> $g(t)$ (hữu hạn/liên tục đều)?",
    svg: null,
    opts: [
      "Tín hiệu năng lượng bắt buộc phải là hàm không liên tục.",
      "Tín hiệu năng lượng có biên độ tiệm cận $0$ khi $t \\to \\pm\\infty$.",
      "Tín hiệu năng lượng có biên độ không giới hạn khi $t \\to \\infty$.",
      "Không có đáp án đúng."
    ],
    ans: 1,
    hint: "Để $\\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt < \\infty$, tín hiệu thường phải tắt dần về 0 khi $|t| \\to \\infty$.",
    exp: "Trong khuôn khổ môn IT4593 (tín hiệu xung vật lý), tín hiệu năng lượng có năng lượng hữu hạn $0 < E < \\infty$ nên biên độ suy giảm tiệm cận về 0 khi $|t| \\to \\infty$ (và công suất trung bình bằng 0)."
  },
  {
    id: "old_096",
    chapter: 3,
    topic: "Định nghĩa tốc độ dữ liệu",
    source: "Đề CK 2023.1 · #e5fec0",
    type: "mc",
    q: "<b>Tốc độ dữ liệu (data rate)</b> $R_b$ được định nghĩa là:",
    svg: null,
    opts: [
      "Thông tin trên một đơn vị thời gian.",
      "Tỷ lệ thông tin.",
      "Số bit thông tin trung bình mỗi giây.",
      "Tất cả các đáp án trên."
    ],
    ans: 3,
    hint: "Cả ba cách diễn đạt đều tương đương nhau trong giáo trình.",
    exp: "Tốc độ dữ liệu $R_b$ (bit rate / information rate) biểu thị lượng thông tin (số bit trung bình) được truyền đi trên một đơn vị thời gian (giây)."
  },
  {
    id: "old_097",
    chapter: 11,
    topic: "Băng thông 16-PSK với RRC",
    source: "Đề CK 2023.1 · #45c9d2",
    type: "mc",
    q: "Một hệ thống truyền thông số có tốc độ bit $R_b = M\\,\\text{kbps}$, điều chế <b>16-PSK</b> và dùng bộ lọc RRC với hệ số roll-off $\\alpha$. Băng thông thông dải của hệ thống là:",
    svg: null,
    opts: [
      "$2M(1+\\alpha)\\,\\text{kHz}$",
      "$M(1+\\alpha)\\,\\text{kHz}$",
      "$M(1+\\alpha)/2\\,\\text{kHz}$",
      "$M(1+\\alpha)/4\\,\\text{kHz}$"
    ],
    ans: 3,
    hint: "Với 16-PSK, $k = \\log_2(16) = 4$ bit/ký hiệu; băng thông thông dải $B = \\frac{R_b}{k}(1+\\alpha)$.",
    exp: "$$B = R_s(1+\\alpha) = \\frac{R_b}{\\log_2 16}(1+\\alpha) = \\frac{M(1+\\alpha)}{4}\\,\\text{kHz}$$"
  },
  {
    id: "old_098",
    chapter: 2,
    topic: "Định lý Parseval",
    source: "Đề CK 2023.1 · #1cc19 & CK 2023.2 · #315cfa",
    type: "mc",
    q: "Biểu thức nào biểu diễn đúng mối liên hệ năng lượng giữa tín hiệu $x(t)$ và phổ Fourier $X(f)$ của nó (định lý Parseval)?",
    svg: null,
    opts: [
      "$\\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |X(f)|^2\\,df$",
      "$|x(t)|^2 = |X(f)|^2,\\; \\forall t, f$",
      "$|x(t)|^2 \\le |X(f)|^2,\\; \\forall t, f$",
      "Không có mối liên hệ giữa $x(t)$ và $X(f)$."
    ],
    ans: 0,
    hint: "Tổng năng lượng bảo toàn khi chuyển từ miền thời gian sang miền tần số.",
    exp: "Theo định lý Parseval (Plancherel):<br>$$E_x = \\int_{-\\infty}^{\\infty} |x(t)|^2\\,dt = \\int_{-\\infty}^{\\infty} |X(f)|^2\\,df$$"
  },
  // ===== Đề CK 2023.2 =====
  {
    id: "old_099",
    chapter: 6,
    topic: "Tổng hợp 2-PAM & bộ lọc phối hợp",
    source: "Đề CK 2023.2 · #a165e3 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề CK 2023.2]</b> Xét chòm sao 2-PAM: $$\\mathcal{M} = \\{s_1(t) = A P_T(t),\\; s_2(t) = -A P_T(t)\\}$$ truyền chuỗi $\\mathbf{u}_T = (010101)$ với ánh xạ $0 \\mapsto s_2,\\; 1 \\mapsto s_1$.<br>Với $A = 2,\\; T = 4\\,\\text{s}$, hãy tính giá trị biên độ tại thời điểm lấy mẫu $t = T$ của đầu ra bộ lọc phối hợp $y(t) = s_1(t) * b(T - t)$ (trong đó $b(t) = P_T(t)/\\sqrt{T}$ là vector cơ sở trực chuẩn).",
    svg: {
      kind: "waveform",
      mode: "bipolar_nrz",
      bits: "010101",
      caption: "Dạng sóng phát 2-PAM cho chuỗi bit u_T = (010101)"
    },
    ans: 4,
    tol: 0.01,
    unit: "",
    disp: "4 (= A√T)",
    hint: "Tính $y(T) = \\int_0^T s_1(\\tau) b(\\tau)\\,d\\tau$, bằng $\\sqrt{E_s} = A\\sqrt{T}$.",
    exp: "<b>Lời giải đầy đủ (a–d):</b><br>a) Cơ sở trực chuẩn: $b(t) = \\frac{P_T(t)}{\\sqrt{T}}$ (năng lượng $1$).<br>b) Dạng sóng phát cho $(010101)$ là NRZ lưỡng cực mức $-A, +A, -A, +A, -A, +A$ (như hình vẽ).<br>c) Bộ lọc phối hợp nhân quả: $h(t) = b(T - t) = \\frac{P_T(t)}{\\sqrt{T}}$.<br>d) Tại $t = (n+1)T$: $y((n+1)T) = \\pm A\\sqrt{T} = \\pm 2\\sqrt{4} = \\pm 4$ (khôi phục chính xác dấu của bit truyền, không có ISI giữa các khe thời gian)."
  },
  {
    id: "old_100",
    chapter: 7,
    topic: "SNR của hệ thống 2-PAM",
    source: "Đề CK 2023.2 · 2-PAM SNR",
    type: "mc",
    q: "Đối với hệ thống <b>2-PAM</b> băng gốc có năng lượng mỗi bit $E_b = 10^{-5}\\,\\text{W}\\cdot\\text{s}$ và mật độ phổ công suất nhiễu $N_0 = 10^{-6}\\,\\text{W/Hz}$. Tỷ số tín hiệu trên nhiễu (SNR) của hệ thống (tại băng thông Nyquist $B = R_b/2$) xấp xỉ là:",
    svg: null,
    opts: ["$26\\,\\text{dB}$", "$10\\,\\text{dB}$", "$14\\,\\text{dB}$", "$13\\,\\text{dB}$"],
    ans: 3,
    hint: "Dùng $\\mathrm{SNR} = \\frac{E_b R_b}{N_0 B}$ với $B = R_b / 2$ (băng gốc lý tưởng).",
    exp: "Ta có:<br>$$\\mathrm{SNR} = \\frac{E_b R_b}{N_0 B} = \\frac{2E_b}{N_0} = \\frac{2\\times 10^{-5}}{10^{-6}} = 20$$<br>Đổi sang dB: $10\\log_{10}(20) \\approx 13.01\\,\\text{dB} \\approx 13\\,\\text{dB}$."
  },
  {
    id: "old_101",
    chapter: 11,
    topic: "Xác suất lỗi ký hiệu 4-PSK",
    source: "Đề CK 2023.2 · #8d6652 (đính chính)",
    type: "mc",
    q: "Với điều chế <b>4-PSK</b> trên kênh AWGN, biểu thức xấp xỉ phù hợp nhất của xác suất lỗi <b>ký hiệu</b> $P_s(e)$ ở SNR cao là:<br><i>(Lưu ý: ảnh đề LMS gốc in lỗi <code>erfc²</code> ở cả 4 phương án; đáp án chuẩn toán học được khôi phục dưới đây.)</i>",
    svg: null,
    opts: [
      "$P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) \\approx \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$"
    ],
    ans: 2,
    hint: "Nhớ $P_s(e) = 2p - p^2$ với $p = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.",
    exp: "Vì hai nhánh I và Q của 4-PSK độc lập với $p = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$, nên:<br>$$P_s(e) = 1 - (1-p)^2 = 2p - p^2 = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$<br>(tiệm cận $\\approx \\operatorname{erfc}(\\sqrt{E_b/N_0})$ khi SNR lớn)."
  },
  {
    id: "old_102",
    chapter: 2,
    topic: "Tốc độ lấy mẫu Nyquist",
    source: "Đề CK 2023.2 · #60f737",
    type: "mc",
    q: "Cho tín hiệu $s(t) = 1 + \\sin(3000\\pi t) + \\cos(5000\\pi t)$. <b>Tốc độ lấy mẫu Nyquist</b> $f_N$ là:",
    svg: null,
    opts: ["$f_N = 1500\\,\\text{Hz}$", "$f_N = 3000\\,\\text{Hz}$", "$f_N = 2500\\,\\text{Hz}$", "$f_N = 5000\\,\\text{Hz}$"],
    ans: 3,
    hint: "$f_N = 2 f_{\\max}$ với $\\omega_{\\max} = 2\\pi f_{\\max} = 5000\\pi$.",
    exp: "Tần số lớn nhất của tín hiệu là $f_{\\max} = \\frac{5000\\pi}{2\\pi} = 2500\\,\\text{Hz}$, nên tốc độ lấy mẫu Nyquist là $f_N = 2f_{\\max} = 5000\\,\\text{Hz}$."
  },
  // ===== Đề CK 2024.1 =====
  {
    id: "old_103",
    chapter: 4,
    topic: "Chòm sao 3 tín hiệu PSK (tự luận)",
    source: "Đề CK 2024.1 · #..3285 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề CK 2024.1]</b> Cho chòm sao ($f_0 T \\gg 1$): $$\\begin{aligned} s_1(t) &= A P_T(t)\\sin(2\\pi f_0 t), \\\\ s_2(t) &= -A P_T(t)\\cos(2\\pi f_0 t), \\\\ s_3(t) &= A P_T(t)\\cos(2\\pi f_0 t + \\pi/3). \\end{aligned}$$ Với $A = 2,\\; T = 2\\,\\text{s}$, hãy tính năng lượng trung bình mỗi ký hiệu $E_s$.",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-2.5, 2.5],
      yRange: [-2.5, 2.5],
      points: [
        { x: 0, y: 2, label: "s₁" },
        { x: -2, y: 0, label: "s₂" },
        { x: 1, y: -1.732, label: "s₃" }
      ],
      caption: "Biểu diễn vector của chòm sao M với A = 2, T = 2 s (bán kính r = √(A²T/2) = 2)"
    },
    ans: 4,
    tol: 0.01,
    unit: "J",
    disp: "4 J (= A²T/2)",
    hint: "Chọn cơ sở trực chuẩn $b_1(t) = \\sqrt{2/T}\\cos(2\\pi f_0 t)$, $b_2(t) = \\sqrt{2/T}\\sin(2\\pi f_0 t)$ và khai triển $s_3$ bằng $\\cos(\\alpha + \\beta)$.",
    exp: "<b>Lời giải đầy đủ (a–e):</b><br>a) Cơ sở trực chuẩn: $b_1(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\cos(2\\pi f_0 t)$, $b_2(t) = \\sqrt{\\frac{2}{T}}P_T(t)\\sin(2\\pi f_0 t)$.<br>b) Tọa độ với $r = A\\sqrt{T/2}$:<br>$$\\mathbf{s}_1 = (0, r), \\quad \\mathbf{s}_2 = (-r, 0), \\quad \\mathbf{s}_3 = \\left(\\frac{r}{2}, -\\frac{\\sqrt{3}}{2}r\\right)$$<br>c–d) Cả 3 điểm đều nằm trên đường tròn bán kính $r$ trong $\\mathbb{R}^2$.<br>e) Năng lượng trung bình:<br>$$E_{s_1} = E_{s_2} = E_{s_3} = E_s = r^2 = \\frac{A^2 T}{2} = \\frac{4\\times 2}{2} = 4\\,\\text{J}$$<br>và $E_b = E_s / \\log_2 3 \\approx 2.52\\,\\text{J}$."
  },
  {
    id: "old_104",
    chapter: 2,
    topic: "Phân loại tín hiệu năng lượng & công suất",
    source: "Đề CK 2024.1 · #1ae01b",
    type: "mc",
    q: "Câu nào sau đây <b>ĐÚNG</b> về tín hiệu công suất và tín hiệu năng lượng?",
    svg: null,
    opts: [
      "Mọi tín hiệu đều bắt buộc phải là tín hiệu công suất hoặc tín hiệu năng lượng.",
      "Một tín hiệu năng lượng có thể có năng lượng bằng $0$.",
      "Một tín hiệu có thể vừa là tín hiệu năng lượng vừa là tín hiệu công suất.",
      "Một tín hiệu có thể không là tín hiệu năng lượng và cũng không là tín hiệu công suất."
    ],
    ans: 3,
    hint: "Thử xét tín hiệu tăng không giới hạn $x(t) = t$ hoặc $x(t) = e^t$.",
    exp: "Tín hiệu như $x(t) = t$ (hoặc $e^{|t|}$) có cả năng lượng $E = \\infty$ lẫn công suất $P = \\infty$, nên không là tín hiệu năng lượng và cũng không là tín hiệu công suất."
  },
  {
    id: "old_105",
    chapter: 3,
    topic: "Kỳ vọng và phương sai biến Gaussian",
    source: "Đề CK 2024.1 · #7daab",
    type: "mc",
    q: "Cho biến ngẫu nhiên Gaussian $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$. Đặt $Z = 3X$. Kỳ vọng và phương sai của $Z$ là:",
    svg: null,
    opts: [
      "Kỳ vọng $3\\mu$ và phương sai $9\\sigma^2$.",
      "Kỳ vọng $3\\mu$ và phương sai $3\\sigma^2$.",
      "Kỳ vọng $\\mu$ và phương sai $3\\sigma^2$.",
      "Kỳ vọng $\\mu$ và phương sai $9\\sigma^2$."
    ],
    ans: 0,
    hint: "Dùng tính chất $E[aX] = aE[X]$ và $\\operatorname{Var}(aX) = a^2\\operatorname{Var}(X)$.",
    exp: "$$E[Z] = E[3X] = 3\\mu, \\qquad \\operatorname{Var}(Z) = \\operatorname{Var}(3X) = 3^2 \\sigma^2 = 9\\sigma^2$$"
  },
  {
    id: "old_106",
    chapter: 3,
    topic: "Phương sai biến ngẫu nhiên phức",
    source: "Đề CK 2024.1 · #557841",
    type: "mc",
    q: "Cho hai biến ngẫu nhiên thực độc lập $X, Y \\sim \\mathcal{N}(\\mu, 1)$. Đặt $Z = 0.5(X + iY)$ với $i^2 = -1$. Phương sai $\\operatorname{Var}(Z) = E[|Z - E[Z]|^2]$ của $Z$ là:",
    svg: null,
    opts: ["$0.25$", "$0.5$", "$1$", "$2$"],
    ans: 1,
    hint: "Với biến phức $Z = aX + iaY$ ($X, Y$ độc lập): $\\operatorname{Var}(Z) = a^2(\\operatorname{Var}(X) + \\operatorname{Var}(Y))$.",
    exp: "$$\\operatorname{Var}(Z) = E\\big[|0.5((X-\\mu) + i(Y-\\mu))|^2\\big] = 0.25\\big(\\operatorname{Var}(X) + \\operatorname{Var}(Y)\\big) = 0.25(1 + 1) = 0.5$$"
  },
  {
    id: "old_107",
    chapter: 3,
    topic: "Công suất nhiễu trắng trong dải tần",
    source: "Đề CK 2024.1 · #39e",
    type: "mc",
    q: "Cho mật độ phổ công suất nhiễu Gaussian trắng (một phía) là $N_0\\,\\text{[W/Hz]}$ và hệ thống hoạt động trong dải tần $[f_1, f_2]$ ($f_2 \\ge f_1$). Công suất nhiễu $N$ là:",
    svg: null,
    opts: [
      "$N = 2(f_2 - f_1)N_0$",
      "$N = (f_2 - f_1)N_0 / 2$",
      "$N = (f_2 - f_1) / N_0$",
      "$N = (f_2 - f_1)N_0$"
    ],
    ans: 3,
    hint: "Băng thông làm việc là $B = f_2 - f_1$, công suất nhiễu trắng là $N = N_0 B$.",
    exp: "$$N = N_0 B = (f_2 - f_1)N_0$$"
  },
  {
    id: "old_108",
    chapter: 3,
    topic: "Bản chất tín hiệu nhiễu trắng",
    source: "Đề CK 2024.1 · p5_3",
    type: "mc",
    q: "Xét trên lý thuyết, <b>nhiễu trắng</b> (white noise) là:",
    svg: null,
    opts: [
      "Tín hiệu năng lượng với năng lượng bằng nhau ở mọi tần số.",
      "Tín hiệu công suất với công suất luôn hữu hạn cố định không phụ thuộc băng thông.",
      "Tín hiệu năng lượng với năng lượng phụ thuộc tần số.",
      "Tín hiệu công suất với công suất phụ thuộc vào khoảng băng tần đang xem xét ($N = N_0 B$)."
    ],
    ans: 3,
    hint: "Tích phân PSD hằng số $N_0$ trên băng thông $B$ tỷ lệ thuận với độ rộng dải tần $B$.",
    exp: "Nhiễu trắng là quá trình ngẫu nhiên dừng (tín hiệu công suất); khi đi qua bộ lọc băng thông $B$, công suất nhiễu thu được là $N = N_0 B$ phụ thuộc trực tiếp vào độ rộng khoảng băng tần xét."
  },
  {
    id: "old_109",
    chapter: 9,
    topic: "Hiệu suất phổ bộ lọc Raised Cosine",
    source: "Đề CK 2024.1 · #b08",
    type: "mc",
    q: "Nhận xét nào sau đây đúng về <b>bộ lọc cos nâng (Raised Cosine)</b>?",
    svg: null,
    opts: [
      "Luôn có hiệu suất sử dụng phổ tốt hơn bộ lọc thông thấp lý tưởng.",
      "Có hiệu suất sử dụng phổ tương đương bộ lọc thông thấp lý tưởng khi $\\alpha = 0$.",
      "Có hiệu suất sử dụng phổ tương đương bộ lọc thông thấp lý tưởng khi $\\alpha = 1$.",
      "Có hiệu suất sử dụng phổ tương đương bộ lọc thông thấp lý tưởng khi $\\alpha = 1/2$."
    ],
    ans: 1,
    hint: "Thay $\\alpha = 0$ vào $B = \\frac{1+\\alpha}{2T}$.",
    exp: "Khi $\\alpha = 0$, bộ lọc Raised Cosine suy biến thành đúng bộ lọc thông thấp lý tưởng $B = \\frac{1}{2T}$, đạt hiệu suất sử dụng phổ cao nhất."
  },
  {
    id: "old_110",
    chapter: 6,
    topic: "Bộ lọc phối hợp trễ và ISI",
    source: "Đề CK 2024.1 · #872d18",
    type: "mc",
    q: "Một bộ thu sử dụng bộ lọc phối hợp (matched filter) có thể bị trễ (hệ không nhân quả). Phát biểu nào sau đây đúng?",
    svg: null,
    opts: [
      "Tiêu chuẩn Nyquist miền tần số luôn tự động thỏa mãn với mọi dạng xung.",
      "Tiêu chuẩn Nyquist miền thời gian luôn tự động thỏa mãn.",
      "Hệ thống vẫn có thể bị ảnh hưởng bởi ISI nếu dạng xung tổng $p(t)*h(t)$ không thỏa tiêu chuẩn Nyquist.",
      "Hệ thống không bao giờ bị ISI vì có thể chọn tùy ý thời điểm lấy mẫu."
    ],
    ans: 2,
    hint: "Matched filter tối đa hóa SNR, còn chống ISI phụ thuộc vào tiêu chuẩn Nyquist.",
    exp: "Bản thân bộ lọc phối hợp tối đa hóa SNR chứ không tự động đảm bảo hết ISI với mọi dạng xung/độ trễ. Nếu đáp ứng tổng không thỏa tiêu chuẩn Nyquist tại thời điểm lấy mẫu thì hệ thống vẫn bị ISI."
  },
  {
    id: "old_111",
    chapter: 6,
    topic: "Tối ưu của bộ lọc phối hợp",
    source: "Đề CK 2024.1 · #88c018",
    type: "mc",
    q: "Nhận xét nào đúng về hệ thống truyền thông $r(t) = s(t) + n(t)$ qua kênh AWGN sử dụng <b>bộ lọc phối hợp (matched filter)</b>?",
    svg: null,
    opts: [
      "Không có đáp án đúng.",
      "Bộ lọc phối hợp không phải là bộ lọc tối ưu cho kênh AWGN.",
      "Bộ lọc phối hợp cực đại hóa tỷ số tín hiệu trên nhiễu (SNR) tại thời điểm lấy mẫu.",
      "Bộ lọc phối hợp cực tiểu hóa tuyệt đối công suất nhiễu về 0."
    ],
    ans: 2,
    hint: "Hệ quả trực tiếp từ bất đẳng thức Cauchy–Schwarz.",
    exp: "Theo bất đẳng thức Cauchy–Schwarz, bộ lọc phối hợp $h(t) = s(T - t)$ đạt cực đại $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ tại thời điểm lấy mẫu $t = T$."
  },
  {
    id: "old_112",
    chapter: 5,
    topic: "Nguyên lý tối ưu ML",
    source: "Đề CK 2024.1 · #c8ae9b",
    type: "mc",
    q: "Với các ký hiệu phát đồng xác suất trên kênh AWGN, câu nào sau đây đúng về tiêu chuẩn <b>hợp lý cực đại (ML criterion)</b>?",
    svg: null,
    opts: [
      "ML chỉ cho nghiệm tối ưu cục bộ.",
      "ML chỉ áp dụng được riêng cho kênh AWGN.",
      "ML xác định xác suất lỗi nhỏ nhất có thể đạt được (tương đương MAP khi các ký hiệu đồng xác suất).",
      "Luôn tồn tại tiêu chuẩn tốt hơn ML ngay cả khi các ký hiệu đồng xác suất."
    ],
    ans: 2,
    hint: "Khi $P(s_i) = 1/m$, tiêu chuẩn ML trùng khớp hoàn toàn với tiêu chuẩn MAP (tối ưu Bayes).",
    exp: "Khi các ký hiệu phát có xác suất bằng nhau, ML trùng với MAP nên đạt xác suất lỗi ký hiệu nhỏ nhất có thể về mặt lý thuyết."
  },
  {
    id: "old_113",
    chapter: 7,
    topic: "BER trên kênh suy hao h",
    source: "Đề CK 2024.1 · #cedc7d",
    type: "mc",
    q: "Cho kênh có suy hao $r = h s + n$ với $h$ đã biết ở bộ thu, $n \\sim \\mathcal{N}(0, N_0/2)$ và tín hiệu đối cực $s \\in \\{\\pm\\sqrt{E_b}\\}$. Xác suất lỗi bit theo tiêu chuẩn ML là:",
    svg: null,
    opts: [
      "$P_e = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0 |h|^2}}\\right)$",
      "$P_e = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b |h|^2}{N_0}}\\right)$",
      "$P_e = \\frac{|h|^2}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_e = \\frac{1}{2}\\operatorname{erfc}\\!\\left(|h|^2\\sqrt{\\frac{E_b}{N_0}}\\right)$"
    ],
    ans: 1,
    hint: "Năng lượng bit thực tế tại đầu thu là $E_{b,\\text{rx}} = |h|^2 E_b$.",
    exp: "Hai điểm thu là $\\pm h\\sqrt{E_b}$, khoảng cách $d = 2|h|\\sqrt{E_b}$, nên năng lượng bit thu hiệu dụng là $E_b|h|^2 \\Rightarrow P_e = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b |h|^2}{N_0}}\\right)$."
  },
  {
    id: "old_114",
    chapter: 7,
    topic: "Giới hạn BER khi Eb → 0",
    source: "Đề CK 2024.1 · #0cd592",
    type: "mc",
    q: "Cho hệ thống nhị phân đối cực hai mức $r = s + n$ với $n \\sim \\mathcal{N}(0, N_0/2)$. Khi năng lượng bit $E_b \\to 0$, xác suất lỗi $P_e$ tiến tới:",
    svg: null,
    opts: ["$P_e = 1$", "$P_e = 1/2$", "$P_e = 1/4$", "$P_e = 1/8$"],
    ans: 1,
    hint: "Thay $E_b = 0$ vào $P_e = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.",
    exp: "Khi $E_b \\to 0$, ta chỉ có thể đoán ngẫu nhiên giữa 2 mức đồng xác suất:<br>$$P_e = \\frac{1}{2}\\operatorname{erfc}(0) = \\frac{1}{2}\\cdot 1 = \\frac{1}{2}$$"
  },
  {
    id: "old_115",
    chapter: 5,
    topic: "Nguồn phát sinh lỗi tại bộ thu lý tưởng",
    source: "Đề CK 2024.1 · #4f",
    type: "mc",
    q: "Cho một bộ thu lý tưởng về mặt phần cứng (không sai số lượng tử/tính toán). Quá trình khôi phục dữ liệu tại bộ thu xảy ra lỗi ở bước nào?",
    svg: null,
    opts: [
      "Chỉ khi ra quyết định khôi phục ký hiệu điều chế đã gửi đi (từ vector $\\rho$ bị nhiễu AWGN).",
      "Khi thực hiện ánh xạ ngược của nhãn nhị phân (không gian Hamming).",
      "Cả khi khôi phục ký hiệu lẫn khi ánh xạ ngược nhãn nhị phân.",
      "Không xảy ra lỗi do phần cứng lý tưởng."
    ],
    ans: 0,
    hint: "Ánh xạ $\\hat{s}_R \\mapsto \\hat{\\mathbf{u}}_R$ là song ánh xác định 1–1 không có nhiễu.",
    exp: "Lỗi chỉ sinh ra ở khâu quyết định chọn ký hiệu $\\hat{s}_R$ từ tín hiệu thu $r(t)$ bị cộng nhiễu AWGN. Bước giải ánh xạ ngược từ ký hiệu sang chuỗi bit hoàn toàn xác định (error-free)."
  },
  {
    id: "old_116",
    chapter: 5,
    topic: "Gán nhãn nhị phân không gây lỗi",
    source: "Đề CK 2024.1 · p5_6",
    type: "mc",
    q: "Quá trình <b>gán nhãn nhị phân</b> (binary labelling) từ chuỗi bit sang ký hiệu là quá trình:",
    svg: null,
    opts: [
      "Không xảy ra lỗi (error-free).",
      "Xảy ra lỗi với xác suất nhỏ hơn phương pháp ML.",
      "Xảy ra lỗi với xác suất lớn hơn phương pháp ML.",
      "Xảy ra lỗi với xác suất tương đương phương pháp ML."
    ],
    ans: 0,
    hint: "Đây là bảng tra song ánh cố định giữa $k$-bit và điểm chòm sao.",
    exp: "Gán nhãn nhị phân là ánh xạ xác định 1–1 giữa các tổ hợp bit và các ký hiệu trong $\\mathcal{M}$, không chịu tác động của nhiễu nên không phát sinh lỗi."
  },
  {
    id: "old_117",
    chapter: 8,
    topic: "Vị trí sử dụng mã Gray",
    source: "Đề CK 2024.1 · #fc4853",
    type: "mc",
    q: "<b>Mã Gray</b> được sử dụng ở công đoạn nào trong hệ thống truyền thông số?",
    svg: null,
    opts: [
      "Gán nhãn nhị phân (binary labelling).",
      "Tính tích vô hướng tại bộ lọc phối hợp.",
      "Xác định ranh giới Voronoi.",
      "Chống hiện tượng chồng phổ (aliasing)."
    ],
    ans: 0,
    hint: "Mã Gray quyết định chuỗi bit nào gắn với điểm nào trên chòm sao.",
    exp: "Mã Gray được dùng ở bước gán nhãn nhị phân sao cho hai điểm chòm sao lân cận gần nhất chỉ khác nhau 1 bit ($d_H = 1$)."
  },
  {
    id: "old_118",
    chapter: 10,
    topic: "Đặc trưng tần số sóng mang PAM",
    source: "Đề CK 2024.1 · #9fcc80",
    type: "mc",
    q: "Điều chế biên độ xung (<b>PAM</b>) băng gốc thực hiện thao tác nào?",
    svg: null,
    opts: [
      "Thay đổi biên độ của xung điều chế với tần số dao động $f_0 = 0$.",
      "Cố định biên độ của xung điều chế với $f_0 \\neq 0$.",
      "Thay đổi biên độ của tín hiệu với tần số dao động $f_0 \\neq 0$.",
      "Cố định biên độ của tín hiệu với $f_0 = 0$."
    ],
    ans: 0,
    hint: "PAM truyền trực tiếp ở băng gốc ($f_0 = 0$), còn ASK nhân với sóng mang ($f_0 \\neq 0$).",
    exp: "PAM (Pulse Amplitude Modulation) điều chế thông tin vào biên độ các xung cơ sở tại băng tần cơ sở ($f_0 = 0$)."
  },
  {
    id: "old_119",
    chapter: 11,
    topic: "So sánh băng thông PAM và PSK",
    source: "Đề CK 2024.1 · #35f7c0",
    type: "mc",
    q: "Với cùng số mức điều chế $m$, cùng tốc độ bit $R_b$ và cùng hệ số roll-off $\\alpha$, mối quan hệ giữa băng thông của <b>$m$-PAM</b> (băng gốc) và <b>$m$-PSK</b> (thông dải) là:",
    svg: null,
    opts: [
      "Băng thông PAM bằng một phần ba PSK.",
      "Băng thông PAM gấp đôi PSK.",
      "Băng thông PAM bằng một nửa PSK.",
      "Băng thông PAM gấp ba PSK."
    ],
    ans: 2,
    hint: "So sánh $B_{\\text{PAM}} = \\frac{R_b}{2k}(1+\\alpha)$ và $B_{\\text{PSK}} = \\frac{R_b}{k}(1+\\alpha)$.",
    exp: "Vì $m$-PAM là băng gốc ($B = \\frac{R_b}{2k}(1+\\alpha)$) còn $m$-PSK là thông dải ($B = \\frac{R_b}{k}(1+\\alpha)$), nên $B_{\\text{PAM}} = \\frac{1}{2} B_{\\text{PSK}}$."
  },
  {
    id: "old_120",
    chapter: 10,
    topic: "Định nghĩa & đơn vị hiệu suất phổ",
    source: "Đề CK 2024.1 · #2827c6, #17909c & #60ea19 · Quiz 2025.1",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về <b>hiệu suất sử dụng phổ</b> (spectral efficiency $\\eta$):",
    svg: null,
    opts: [
      "Cho biết số bit thông tin truyền đi trong một giây trên một đơn vị băng thông ($\\text{bit/s/Hz}$ hoặc $\\text{bps/Hz}$) ứng với một phương pháp điều chế cho trước.",
      "Có đơn vị là $\\text{bit/s/Hz}$ (bps/Hz).",
      "Có đơn vị là $\\text{bit/s/W}$ (số bit trên một đơn vị công suất).",
      "Được tính bằng $\\eta = R_b / B$."
    ],
    ans: [0, 1, 3],
    hint: "$\\eta$ đo mật độ tốc độ bit trên mỗi Hertz băng thông.",
    exp: "Hiệu suất sử dụng phổ $\\eta = R_b / B$ có đơn vị $\\text{bit/s/Hz}$ (bps/Hz), đặc trưng cho số bit truyền mỗi giây trên 1 Hz băng thông. (bit/s/W là hiệu suất năng lượng chứ không phải hiệu suất phổ.)"
  }
];
