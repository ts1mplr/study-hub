window.IT4593 = window.IT4593 || {};

window.IT4593.OLD_EXAMS = [
  // ---------- Chương 1 ----------
  {
    id: "old_001",
    chapter: 1,
    topic: "Cấu trúc hệ thống truyền thông",
    source: "Đề CK 20211 · Q27 · Đề GK 20221 · #c0c15d",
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
    source: "Đề CK 20211 · Q12 · Đề GK 20221 · #dde562 · Đề CK 20221 · #dde562 · Ôn tập Câu 11",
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
    source: "Đề CK 20211 · Q14 · Đề GK 20242 · #85cf9d · Ôn tập Câu 12",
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
    source: "Đề CK 20211 · Q11",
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
    source: "Đề cũ (biến thể đổi số) · Shannon",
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
    source: "Đề GK 20221 · #fa4e15 · Đề CK 20221 · #fa4e15",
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
    source: "Đề CK 20211 · Q13 · Đề GK 20242 · #49f945",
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
    source: "Đề CK 20211 · Q32 · Đề GK 20221 · #ff02cb · Đề CK 20221 · #ff02cb",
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
    source: "Tài liệu Ôn tập · Câu 3",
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
    source: "Đề GK 20221 · #212596 · Đề CK 20221 · #212596 · Đề CK 20231 · #a54c38",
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
    source: "Đề GK 20221 · #2c8747 · Đề CK 20221 · #2c8747 · Đề GK 20242 · #337ac6 · Ôn tập Câu 21",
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
    source: "Đề CK 20241 · #413836 · Đề GK 20242 · #0ba247 · Quiz 20251",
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
    source: "Đề GK 20221 · #496b27 · Đề CK 20221 · #496b27",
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
    source: "Đề CK 20211 · Q19 · Đề GK 20221 · #439329 · Đề CK 20221 · #439329",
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
    source: "Đề CK 20211 · Q17 · Đề GK 20242 · #80c493",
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
    source: "Đề GK 20242 · #aceb24",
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
    exp: "Bản số $m = |\\mathcal{M}|$ là số ký hiệu trong chùm, từ đó xác định trực tiếp số bit/ký hiệu $k = \\log_2 m$, không gian Hamming $\\mathbb{H}_k$ và bậc điều chế.<br><i>(Lưu ý: đề LMS GK 20242 gốc ghi phương án C là “Phương thức điều chế”; về mặt toán học $m$ không xác định riêng PAM/PSK/QAM nên đã làm rõ lại.)</i>"
  },
  {
    id: "old_017",
    chapter: 3,
    topic: "Tần số tín hiệu & số bit/chu kỳ",
    source: "Đề CK 20211 · Q34",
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
    source: "Đề GK2 20231 · Đề 02 Q13",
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
    source: "Đề CK 20211 · Q8 · Đề GK 20242 · #9334a2",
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
    source: "Đề CK 20211 · Q10 · Đề GK 20221 · #441358",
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
    source: "Đề CK 20211 · Q30",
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
    source: "Đề CK 20211 · Q2 · Đề GK 20221 · #e0da3f · Đề CK 20221 · #e0da3f · Ôn tập Câu 2",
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
    source: "Đề CK 20211 · Q23 · Đề GK 20221 · #36a8a9 · Đề CK 20221 · #36a8a9 · Đề CK 20231 · #593a60 · Đề CK 20232 · #869593",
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
    source: "Đề GK 20242 · #226c4",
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
    source: "Tài liệu Ôn tập · Câu 4",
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
    source: "Đề CK 20211 · Q6 · Đề GK 20242 · #69aab3",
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
    source: "Tài liệu Ôn tập · Câu 16",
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
    source: "Đề CK 20211 · Q7 · Tài liệu Ôn tập · Câu 9",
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
    source: "Đề CK 20211 · Q3 · Đề GK 20221 · #8eb338 · Đề CK 20221 · #8eb338",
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
    source: "Đề GK2 20231 · Đề 02 Q25",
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
    topic: "Phổ đầu ra lọc phối hợp cho s(t) = exp(-|t|)",
    source: "Đề GK 20221 · #a48bea · Đề CK 20221 · #a48bea",
    type: "mc",
    q: "Biết biến đổi Fourier của $s(t) = e^{-a|t|}$ ($a > 0$) là $S(\\omega) = \\dfrac{2a}{a^2 + \\omega^2}$. Nếu tín hiệu đầu vào $s(t) = e^{-|t|}$ được đưa qua <b>bộ lọc phối hợp (matched filter)</b>, tín hiệu đầu ra có phổ biên độ $|Y(\\omega)|$ là:",
    svg: null,
    opts: [
      "$\\dfrac{2}{1 + \\omega^2}$",
      "$\\dfrac{2}{(1 + \\omega^2)^2}$",
      "$\\dfrac{4}{(1 + \\omega^2)^2}$",
      "$\\dfrac{1}{1 + \\omega^2}$"
    ],
    ans: 2,
    hint: "Với bộ lọc phối hợp $H(\\omega) = S^*(\\omega)e^{-j\\omega T}$, phổ biên độ đầu ra là $|Y(\\omega)| = |S(\\omega)| \\cdot |H(\\omega)| = |S(\\omega)|^2$.",
    exp: "Với $a = 1$, phổ tín hiệu vào là $S(\\omega) = \\dfrac{2}{1 + \\omega^2}$. Bộ lọc phối hợp có $|H(\\omega)| = |S(\\omega)|$, do đó phổ biên độ đầu ra là:<br>$$|Y(\\omega)| = |S(\\omega)|^2 = \\dfrac{4}{(1 + \\omega^2)^2}$$"
  },
  // ---------- Chương 7 ----------
  {
    id: "old_032",
    chapter: 7,
    topic: "Khi nào SER bằng BER",
    source: "Đề CK 20211 · Q35 · Đề GK 20242 · #3afd53",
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
    source: "Đề GK 20242 · #f4c5bb",
    type: "mc",
    q: "Để đạt cùng một xác suất lỗi nhất định trên kênh AWGN, tỷ số $E_b/N_0$ của <b>2-PSK</b> so với <b>2-FSK trực giao</b> lợi hơn bao nhiêu?",
    svg: null,
    opts: ["$0\\,\\text{dB}$ (1 lần).", "$1\\,\\text{dB}$.", "$2\\,\\text{dB}$.", "$\\approx 3\\,\\text{dB}$ (2 lần công suất)."],
    ans: 3,
    hint: "$P_{b,\\text{PSK}} = Q(\\sqrt{2E_b/N_0})$ còn $P_{b,\\text{FSK}} = Q(\\sqrt{E_b/N_0})$.",
    exp: "2-PSK hơn 2-FSK trực giao đúng <b>2 lần (≈ 3.01 dB)</b> về hiệu quả năng lượng $E_b/N_0$ ở cùng mức BER.<br><i>(Đề GK 20242 #f4c5bb / #25ae28 và Ôn tập Câu 19 ghi tắt: “Đối với một xác suất lỗi nhất định, 2-FSK nhỏ hơn 2-PSK” với đáp án 3 dB / 2 lần.)</i>"
  },
  {
    id: "old_034",
    chapter: 7,
    topic: "BER của 2-PAM từ Eb và N0",
    source: "Đề GK2 20231 · Đề 02 Q11",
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
    source: "Đề GK2 20231 · Đề 02 Q19 (đổi số)",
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
    source: "Đề cũ (biến thể đổi số) · Ch.8",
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
    source: "Đề CK 20211 · Q4 · Đề GK 20221 · #de6a9f · Đề CK 20221 · #de6a9f · Đề GK 20242 · #1d7033",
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
    source: "Đề CK 20211 · Q22, Q26 · Đề GK 20221 · #f3e7d6 · Đề CK 20221 · #f3e7d6 · Đề GK 20242 · #10cf7b, #e694f5 · Quiz 20251",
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
    source: "Tài liệu Ôn tập · Câu 20 · Quiz 20251",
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
    source: "Đề GK 20242 · #0ce645",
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
    source: "Đề GK2 20231 · Đề 02 Q18",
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
    source: "Đề GK 20242 · #19b14f",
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
    source: "Đề CK 20211 · Q29 · Đề GK2 20231 · Đề 02 Q10 · Đề GK 20242 · #8a8433",
    type: "mc",
    q: "Công dụng của biểu đồ mắt (eye diagram) là gì?",
    svg: {
      kind: "eye",
      isi: 0.16,
      hideLabels: true,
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
    source: "Đề GK2 20231 · Đề 02 Q9",
    type: "sa",
    q: "Một kênh băng gốc có băng thông $B = 1\\,\\text{kHz}$. Khi dùng điều chế <b>2-PAM</b> và bộ lọc thông thấp lý tưởng ($\\alpha = 0$), tốc độ bit cực đại $R_b$ truyền được là bao nhiêu (đơn vị bps)?",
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
    source: "Đề GK2 20231 · Đề 02 Q17",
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
    source: "Đề GK2 20231 · Đề 02 Q21, Q27",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> khi so sánh xác suất lỗi bit (BER ở cùng $E_b/N_0$) và băng thông trên kênh AWGN:",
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
  // ---------- Bổ sung từ Đề CK 20211 & GK1/GK2 20231 ----------
  {
    id: "old_047",
    chapter: 1,
    topic: "Ưu điểm truyền thông số",
    source: "Đề CK 20211 · Q31",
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
    source: "Đề CK 20211 · Q21",
    type: "mc",
    q: "Trong các lựa chọn sau, lựa chọn nào là <b>bản tin số (digital message)</b>?",
    svg: null,
    opts: [
      "Số đo liên tục của nhiệt kế thủy ngân trong phòng làm việc.",
      "Bản ghi hình tương tự trên băng từ (VHS).",
      "File nhạc MP3/WAV lưu trên máy tính.",
      "Đồ thị biến thiên điện áp âm thanh tương tự từ micro."
    ],
    ans: 2,
    hint: "Bản tin số được biểu diễn bởi dãy ký tự/bit rời rạc hữu hạn.",
    exp: "<b>File nhạc MP3/WAV</b> (hoặc mã Morse, dữ liệu LED 7 thanh) là bản tin số vì đã được mã hóa thành chuỗi bit hữu hạn."
  },
  {
    id: "old_049",
    chapter: 1,
    topic: "Nguyên nhân sai khác tín hiệu thu",
    source: "Đề CK 20211 · Q15",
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
    source: "Đề GK1 20231 · Đề 1 Q10",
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
    source: "Đề GK1 20231 · Đề 2 Q5",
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
    source: "Đề GK1 20231 · Đề 1 Q6",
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
    source: "Đề GK1 20231 · Đề 2 Q6",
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
    source: "Đề GK1 20231 · Đề 1 Q7",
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
    source: "Đề GK1 20231 · Đề 2 Q7",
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
    source: "Đề GK1 20231 · Đề 2 Q3",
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
    source: "Đề GK1 20231 · Đề 1 Q5 & Đề 2 Q4",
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
    source: "Đề GK1 20231 · Đề 1 Q9",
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
    topic: "Khoảng cách Hamming (GK1 20231)",
    source: "Đề GK1 20231 · Đề 2 Q8",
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
    source: "Đề CK 20211 · Q20",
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
    source: "Đề CK 20211 · Q18",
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
    source: "Đề GK 20221 · #0cf6f8 · Đề CK 20221 · #0cf6f8",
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
    topic: "BER 2-PAM (GK2 20231 Đề 01)",
    source: "Đề GK2 20231 · Đề 01 Q12",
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
    source: "Đề GK2 20231 · Đề 01 Q10",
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
    source: "Đề GK2 20231 · Đề 01 Q18",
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
    topic: "Suy giảm hiệu suất năng lượng 256-PAM vs 128-PAM",
    source: "Đề GK2 20231 · Đề 01 Q20",
    type: "sa",
    q: "Ở cùng xác suất lỗi bit (BER) trên kênh AWGN (mã Gray), không gian tín hiệu <b>256-PAM</b> đòi hỏi tỷ số $E_b/N_0$ lớn hơn (tức kém hiệu quả năng lượng hơn) <b>128-PAM</b> xấp xỉ bao nhiêu dB?",
    svg: null,
    ans: 5.44,
    tol: 0.02,
    unit: "dB",
    disp: "5.44 dB",
    hint: "So sánh hệ số trong hàm $\\operatorname{erfc}$: $\\gamma_m = \\dfrac{3\\log_2 m}{m^2 - 1}$. Tính $10\\log_{10}(\\gamma_{128}/\\gamma_{256})$.",
    exp: "Với $m$-PAM trên kênh AWGN, đối số tiệm cận của hàm $\\operatorname{erfc}$ tỷ lệ với $\\sqrt{\\gamma_m E_b/N_0}$ trong đó $\\gamma_m = \\dfrac{3\\log_2 m}{m^2 - 1}$:<br>$$\\frac{\\gamma_{128}}{\\gamma_{256}} = \\frac{7/(128^2 - 1)}{8/(256^2 - 1)} = \\frac{7 \\times 65535}{8 \\times 16383} \\approx 3.5002$$<br>Đổi sang dB: $$\\Delta(E_b/N_0)_{\\mathrm{dB}} = 10\\log_{10}(3.5002) \\approx 5.44\\,\\text{dB}.$$<br><i>(Lưu ý: về hiệu suất sử dụng phổ tuyến tính thì 256-PAM cao hơn 128-PAM là $8/7 \\approx 1.143$ lần, nhưng ở IT4593 câu hỏi “hiệu suất” theo đơn vị dB hỏi về độ chênh $E_b/N_0$.)</i>"
  },
  {
    id: "old_067",
    chapter: 10,
    topic: "Độ mở biểu đồ mắt & hiệu năng",
    source: "Đề GK2 20231 · Đề 01 Q11",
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
    source: "Đề GK2 20231 · Đề 01 Q23 & Q24",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về điều chế PAM/ASK và hiệu suất sử dụng phổ (bộ lọc lý tưởng $\\alpha = 0$):",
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
    source: "Đề GK2 20231 · Đề 01 Q27",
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
    source: "Đề GK2 20231 · Đề 01 Q25 (đổi số)",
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
  // ---------- Bổ sung các câu còn thiếu từ Đề GK 20242 ----------
  {
    id: "old_071", chapter: 10, topic: "Khái niệm Time jitter", source: "Đề CK 20231 · #c8062d · Đề GK 20242 · #460b95", type: "mc",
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
    id: "old_072", chapter: 10, topic: "Thông tin từ biểu đồ mắt", source: "Đề CK 20231 · #416390 · Đề CK 20232 · #30f123 · Đề CK 20241 · #817d5e · Đề GK 20242 · #101c72", type: "ms",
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
    id: "old_073", chapter: 10, topic: "So sánh chịu AWGN của ASK/FSK/PSK", source: "Đề GK 20242 · #e5d8d3", type: "mc",
    q: "Trong 3 phương thức điều chế cơ bản ASK, FSK, PSK (cùng điều kiện thực tế trên kênh vô tuyến), phương thức nào <b>nhạy cảm nhất với nhiễu biên độ / AWGN</b> và hiếm khi dùng trong modem băng rộng?",
    svg: null,
    opts: ["ASK (Amplitude Shift Keying).", "FSK (Frequency Shift Keying).", "PSK (Phase Shift Keying).", "Tất cả đều bị ảnh hưởng bởi AWGN như nhau."],
    ans: 0,
    hint: "Nhiễu cộng tác động trực tiếp vào biên độ tín hiệu.",
    exp: "<b>ASK</b> chỉ mã hóa thông tin trên biên độ nên rất nhạy cảm với nhiễu biên độ và suy hao kênh truyền (fading), vì vậy ít dùng trong modem/vô tuyến hiện đại."
  },
  {
    id: "old_074", chapter: 10, topic: "Điều chế băng gốc có tần số sóng mang", source: "Đề CK 20241 · #e3b14e · Đề GK 20242 · #67cbd3", type: "mc",
    q: "Điều chế tín hiệu tại <b>băng tần cơ sở (baseband)</b> có tần số sóng mang (tần số bộ dao động) $f_0$ bằng:",
    svg: null,
    opts: ["$f_0 = 0\\,\\text{Hz}$", "$f_0 \\ne 0\\,\\text{Hz}$", "$f_0 = 10\\,\\text{Hz}$", "$f_0 = 50\\,\\text{Hz}$"],
    ans: 0,
    hint: "Phổ của tín hiệu băng gốc tập trung quanh gốc tần số $f = 0$.",
    exp: "Điều chế băng gốc (như $m$-PAM, NRZ, RZ, Manchester) không dịch lên sóng mang cao tần nên $f_0 = 0\\,\\text{Hz}$."
  },
  {
    id: "old_075", chapter: 11, topic: "Mục đích của điều chế", source: "Đề CK 20231 · #e66750 · Đề CK 20232 · #a0bf27 · Đề GK 20242 · #645eed", type: "ms",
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
    id: "old_076", chapter: 5, topic: "Khâu mất mát trong mô hình truyền thông", source: "Đề GK 20242 · #e7809a", type: "mc",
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
    id: "old_077", chapter: 10, topic: "Định nghĩa ASK", source: "Đề GK 20242 · #2145ee", type: "mc",
    q: "Kỹ thuật điều chế <b>ASK</b> là kết quả của sự kết hợp dịch khóa và:",
    svg: null,
    opts: ["Điều chế biên độ.", "Điều chế tương tự.", "Điều chế số.", "Không có đáp án đúng."],
    ans: 0,
    hint: "Amplitude Shift Keying.",
    exp: "<b>ASK</b> kết hợp nguyên lý dịch khóa số với <b>điều chế biên độ</b> của sóng mang."
  },
  {
    id: "old_078", chapter: 1, topic: "Độ nhạy môi trường của truyền thông số", source: "Đề CK 20211 · Q5 · Đề GK 20242 · #783acb", type: "mc",
    q: "So với truyền thông tương tự, hệ thống truyền thông kỹ thuật số thì _____ với sự thay đổi của môi trường truyền.",
    svg: null,
    opts: ["ít mẫn cảm", "mẫn cảm", "không phụ thuộc", "không có đáp án đúng"],
    ans: 0,
    hint: "Tín hiệu số có thể tái tạo lại tại các bộ lặp (regenerators).",
    exp: "Nhờ khả năng tách ngưỡng và tái tạo tín hiệu rời rạc, truyền thông số <b>ít mẫn cảm hơn</b> trước suy hao/biến động nhẹ của môi trường."
  },
  {
    id: "old_079", chapter: 10, topic: "ASK hiếm dùng trong modem", source: "Đề CK 20231 · #e03ff3 · Đề CK 20232 · #4c2def · Đề GK 20242 · #3ee60a", type: "mc",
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
  // ===== Đề CK 20221 =====
  {
    id: "old_080",
    chapter: 2,
    topic: "Tín hiệu công suất",
    source: "Đề GK 20221 · #a30a8f · Đề CK 20221 · #a30a8f",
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
    source: "Đề GK 20221 · #d4d4f6 · Đề CK 20221 · #d4d4f6 · Quiz 20251",
    type: "mc",
    q: "Phát biểu nào sau đây đúng về <b>bộ lọc phối hợp</b> (matched filter)?",
    svg: null,
    opts: [
      "Nó đo lường mức độ tương quan giữa tín hiệu nhận được và tín hiệu mẫu phát đi $s(t)$ (thông qua tích chập với đáp ứng xung đảo thời gian $h(t) = s^*(T-t)$).",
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
    source: "Đề GK 20221 · #3b6d0f · Đề CK 20221 · #3b6d0f · Đề CK 20231 · #02d1d8",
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
    source: "Đề GK 20221 · #aa54ce · Đề CK 20221 · #aa54ce",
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
    source: "Đề GK 20221 · #99fd74 · Đề CK 20221 · #99fd74",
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
    source: "Đề GK 20221 · #a9670d, #3d3464 · Đề CK 20221 · #a9670d, #3d3464 · Quiz 20251",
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
    source: "Đề CK 20211 · Q28 · Đề GK 20221 · #ec9ecd · Đề CK 20221 · #ec9ecd · Đề CK 20231 · #e097e7 · Đề GK 20242 · #cb6c6f",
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
    source: "Đề CK 20221 · #ac0767",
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
  // ===== Đề CK 20231 =====
  {
    id: "old_088",
    chapter: 10,
    topic: "Băng thông ASK vs băng gốc",
    source: "Đề CK 20231 · #902042 & CK 20232 · #42e9ea",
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
    source: "Đề CK 20231 · #3d020f",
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
    source: "Đề CK 20231 · #fe0658 & CK 20232 · #58ac9e",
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
    source: "Đề CK 20231 · #a6a5bb & CK 20232 · #a6a5bb",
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
    source: "Đề CK 20231 · #d32601 · Quiz 20251",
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
    source: "Đề CK 20231 · #f3d4ce & CK 20232 · #3e7f3d",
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
    source: "Đề CK 20231 · #d22c72",
    type: "mc",
    q: "Trong điều chế $m$-PSK (năng lượng ký hiệu $E_s$ cố định), khi $m \\to \\infty$ thì xác suất lỗi ký hiệu $P_s(e)$ sẽ tiến tới:",
    svg: null,
    opts: ["$1$", "Một hằng số nhỏ hơn $0.5$", "$0$", "Không xác định"],
    ans: 0,
    hint: "Khi $m \\to \\infty$, $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m) \\to 0$ và vùng Voronoi thu hẹp về một tia.",
    exp: "Khi $m \\to \\infty$, khoảng cách giữa hai ký hiệu liên tiếp tiến về 0 nên xác suất đoán đúng tỷ lệ với góc rẻ quạt $2\\pi/m \\to 0$, do đó xác suất lỗi ký hiệu $P_s(e) \\to 1$."
  },
  {
    id: "old_095",
    chapter: 2,
    topic: "Tín hiệu năng lượng",
    source: "Đề CK 20231 · #f7ec09 · Quiz 20251",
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
    source: "Đề CK 20231 · #e5fec0 · Đề GK 20242 · #b8a95f",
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
    source: "Đề CK 20231 · #45c9d2",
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
    source: "Đề CK 20231 · #1cc19 & CK 20232 · #315cfa",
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
  // ===== Đề CK 20232 =====
  {
    id: "old_099",
    chapter: 6,
    topic: "Tổng hợp 2-PAM & bộ lọc phối hợp",
    source: "Đề CK 20232 · #a165e3 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề CK 20232]</b> Xét chòm sao 2-PAM: $$\\mathcal{M} = \\{s_1(t) = A P_T(t),\\; s_2(t) = -A P_T(t)\\}$$ truyền chuỗi $\\mathbf{u}_T = (010101)$ với ánh xạ $0 \\mapsto s_2,\\; 1 \\mapsto s_1$.<br>Với $A = 2,\\; T = 4\\,\\text{s}$, hãy tính giá trị biên độ tại thời điểm lấy mẫu $t = T$ của đầu ra bộ lọc phối hợp $y(t) = s_1(t) * b(T - t)$ (trong đó $b(t) = P_T(t)/\\sqrt{T}$ là vector cơ sở trực chuẩn).",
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
    source: "Đề CK 20232 · 2-PAM SNR",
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
    source: "Đề CK 20232 · #8d6652 (đính chính)",
    type: "mc",
    q: "Với điều chế <b>4-PSK</b> trên kênh AWGN, biểu thức phù hợp nhất của xác suất lỗi <b>ký hiệu</b> $P_s(e)$ là:<br><i>(Lưu ý: ảnh đề LMS gốc in lỗi <code>erfc²</code> ở cả 4 phương án; đáp án chuẩn toán học được khôi phục dưới đây — phương án C là công thức chính xác trên kênh AWGN.)</i>",
    svg: null,
    opts: [
      "$P_s(e) = \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{2N_0}}\\right)$",
      "$P_s(e) = \\frac{1}{4}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$",
      "$P_s(e) = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$",
      "$P_s(e) = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{2E_b}{N_0}}\\right)$"
    ],
    ans: 2,
    hint: "Nhớ $P_s(e) = 2p - p^2$ với $p = \\frac{1}{2}\\operatorname{erfc}(\\sqrt{E_b/N_0})$.",
    exp: "Vì hai nhánh I và Q của 4-PSK độc lập với $p = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$, nên:<br>$$P_s(e) = 1 - (1-p)^2 = 2p - p^2 = \\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right) - \\frac{1}{4}\\operatorname{erfc}^2\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)$$<br>(tiệm cận $\\approx \\operatorname{erfc}(\\sqrt{E_b/N_0})$ khi SNR lớn)."
  },
  {
    id: "old_102",
    chapter: 2,
    topic: "Tốc độ lấy mẫu Nyquist",
    source: "Đề CK 20232 · #60f737",
    type: "mc",
    q: "Cho tín hiệu $s(t) = 1 + \\sin(3000\\pi t) + \\cos(5000\\pi t)$. <b>Tốc độ lấy mẫu Nyquist</b> $f_N$ là:",
    svg: null,
    opts: ["$f_N = 1500\\,\\text{Hz}$", "$f_N = 3000\\,\\text{Hz}$", "$f_N = 2500\\,\\text{Hz}$", "$f_N = 5000\\,\\text{Hz}$"],
    ans: 3,
    hint: "$f_N = 2 f_{\\max}$ với $\\omega_{\\max} = 2\\pi f_{\\max} = 5000\\pi$.",
    exp: "Tần số lớn nhất của tín hiệu là $f_{\\max} = \\frac{5000\\pi}{2\\pi} = 2500\\,\\text{Hz}$, nên tốc độ lấy mẫu Nyquist là $f_N = 2f_{\\max} = 5000\\,\\text{Hz}$."
  },
  // ===== Đề CK 20241 =====
  {
    id: "old_103",
    chapter: 4,
    topic: "Chòm sao 3 tín hiệu PSK (tự luận)",
    source: "Đề CK 20241 · #..3285 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề CK 20241]</b> Cho chòm sao ($f_0 T \\gg 1$): $$\\begin{aligned} s_1(t) &= A P_T(t)\\sin(2\\pi f_0 t), \\\\ s_2(t) &= -A P_T(t)\\cos(2\\pi f_0 t), \\\\ s_3(t) &= A P_T(t)\\cos(2\\pi f_0 t + \\pi/3). \\end{aligned}$$ Với $A = 2,\\; T = 2\\,\\text{s}$, hãy tính năng lượng trung bình mỗi ký hiệu $E_s$.",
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
    source: "Đề CK 20241 · #1ae01b",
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
    source: "Đề CK 20241 · #7daab",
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
    source: "Đề CK 20241 · #557841",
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
    source: "Đề CK 20241 · #39e",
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
    source: "Đề CK 20241 · p5_3",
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
    source: "Đề CK 20241 · #b08",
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
    source: "Đề CK 20241 · #872d18",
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
    source: "Đề CK 20241 · #88c018",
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
    source: "Đề CK 20241 · #c8ae9b",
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
    source: "Đề CK 20241 · #cedc7d",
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
    source: "Đề CK 20241 · #0cd592",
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
    source: "Đề CK 20241 · #4f",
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
    source: "Đề CK 20241 · p5_6",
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
    source: "Đề CK 20241 · #fc4853",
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
    source: "Đề CK 20241 · #9fcc80",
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
    source: "Đề CK 20241 · #35f7c0",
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
    source: "Đề CK 20241 · #2827c6, #17909c & #60ea19 · Quiz 20251",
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
  },
  // ===== Bổ sung các câu thiếu từ Đề CK 20211 =====
  {
    id: "old_121",
    chapter: 1,
    topic: "Biểu diễn tín hiệu số",
    source: "Đề CK 20211 · Q1",
    type: "mc",
    q: "Chọn biểu diễn đúng của <b>tín hiệu số</b> (digital signal) trong 4 đồ thị dưới đây:",
    visual: {
      kind: "html",
      html: `<svg viewBox="0 0 640 160" width="100%" style="max-width:640px;display:block;margin:0 auto" role="img" aria-label="4 dạng biểu diễn tín hiệu (1)-(4)">
  <g transform="translate(8,8)">
    <rect width="144" height="122" rx="6" fill="none" stroke="currentColor" opacity="0.25"/>
    <line x1="18" y1="88" x2="132" y2="88" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="16" x2="22" y2="112" stroke="currentColor" opacity="0.5"/>
    <path d="M22 86 C36 22, 54 18, 66 56 C78 90, 96 20, 114 58 C122 76, 126 98, 130 102" fill="none" stroke="#1f5fd6" stroke-width="2.2"/>
    <text x="72" y="142" text-anchor="middle" font-size="13" fill="currentColor" font-weight="600">(1)</text>
  </g>
  <g transform="translate(168,8)">
    <rect width="144" height="122" rx="6" fill="none" stroke="currentColor" opacity="0.25"/>
    <line x1="18" y1="88" x2="132" y2="88" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="16" x2="22" y2="112" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="34" x2="132" y2="34" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="52" x2="132" y2="52" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="70" x2="132" y2="70" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="106" x2="132" y2="106" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <path d="M22 86 C36 22, 54 18, 66 56 C78 90, 96 20, 114 58 C122 76, 126 98, 130 102" fill="none" stroke="#888" stroke-dasharray="3,3" stroke-width="1"/>
    <polyline points="22,88 22,52 38,52 38,34 54,34 54,52 70,52 70,70 86,70 86,52 118,52 118,88 132,88" fill="none" stroke="#16a34a" stroke-width="2.2"/>
    <text x="72" y="142" text-anchor="middle" font-size="13" fill="currentColor" font-weight="600">(2)</text>
  </g>
  <g transform="translate(328,8)">
    <rect width="144" height="122" rx="6" fill="none" stroke="currentColor" opacity="0.25"/>
    <line x1="18" y1="88" x2="132" y2="88" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="16" x2="22" y2="112" stroke="currentColor" opacity="0.5"/>
    <path d="M22 86 C36 22, 54 18, 66 56 C78 90, 96 20, 114 58 C122 76, 126 98, 130 102" fill="none" stroke="#888" stroke-dasharray="3,3" stroke-width="1"/>
    <rect x="25" y="62.6" width="6" height="25.4" fill="#d97706"/>
    <rect x="41" y="33.2" width="6" height="54.8" fill="#d97706"/>
    <rect x="57" y="41.4" width="6" height="46.6" fill="#d97706"/>
    <rect x="73" y="65.3" width="6" height="22.7" fill="#d97706"/>
    <rect x="89" y="51.3" width="6" height="36.7" fill="#d97706"/>
    <rect x="105" y="49.1" width="6" height="38.9" fill="#d97706"/>
    <rect x="121" y="87" width="6" height="1" fill="#d97706"/>
    <text x="72" y="142" text-anchor="middle" font-size="13" fill="currentColor" font-weight="600">(3)</text>
  </g>
  <g transform="translate(488,8)">
    <rect width="144" height="122" rx="6" fill="none" stroke="currentColor" opacity="0.25"/>
    <line x1="18" y1="88" x2="132" y2="88" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="16" x2="22" y2="112" stroke="currentColor" opacity="0.5"/>
    <line x1="22" y1="34" x2="132" y2="34" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="52" x2="132" y2="52" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="70" x2="132" y2="70" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <line x1="22" y1="106" x2="132" y2="106" stroke="currentColor" opacity="0.15" stroke-dasharray="2,2"/>
    <path d="M22 86 C36 22, 54 18, 66 56 C78 90, 96 20, 114 58 C122 76, 126 98, 130 102" fill="none" stroke="#888" stroke-dasharray="3,3" stroke-width="1"/>
    <rect x="25" y="70" width="6" height="18" fill="#dc2626"/>
    <rect x="41" y="34" width="6" height="54" fill="#dc2626"/>
    <rect x="57" y="34" width="6" height="54" fill="#dc2626"/>
    <rect x="73" y="70" width="6" height="18" fill="#dc2626"/>
    <rect x="89" y="52" width="6" height="36" fill="#dc2626"/>
    <rect x="105" y="52" width="6" height="36" fill="#dc2626"/>
    <rect x="121" y="86.5" width="6" height="3" fill="#dc2626"/>
    <text x="72" y="142" text-anchor="middle" font-size="13" fill="currentColor" font-weight="600">(4)</text>
  </g>
</svg>`,
      caption: "4 dạng biểu diễn tín hiệu (1)–(4)"
    },
    svg: null,
    opts: ["(2) và (3)", "(2) và (4)", "(2)", "(4)"],
    ans: 3,
    hint: "Tín hiệu số phải rời rạc cả theo trục thời gian lẫn theo mức biên độ.",
    exp: "<b>(4)</b> là tín hiệu số vì vừa rời rạc về thời gian (lấy mẫu theo chu kỳ) vừa rời rạc về biên độ (lượng tử hóa vào các mức hữu hạn). (1) là tương tự, (2) liên tục thời gian nhưng lượng tử biên độ, (3) rời rạc thời gian nhưng liên tục biên độ."
  },
  {
    id: "old_122",
    chapter: 4,
    topic: "Tiến trình ergodic",
    source: "Đề CK 20211 · Q9",
    type: "mc",
    q: "Thế nào là một tiến trình ngẫu nhiên <b>ergodic</b>?",
    svg: null,
    opts: [
      "Thuộc tính thời gian và thuộc tính thống kê tương tự nhau.",
      "Thuộc tính thời gian có thể được nghiên cứu từ thuộc tính thống kê.",
      "Thuộc tính thống kê có thể được nghiên cứu từ thuộc tính thời gian.",
      "Tất cả đều đúng."
    ],
    ans: 3,
    hint: "Với tiến trình ergodic, trung bình thời gian của một hiện thực bằng trung bình thống kê (kỳ vọng tập hợp).",
    exp: "<b>Tất cả đều đúng.</b> Với tiến trình ergodic, các đặc trưng trung bình theo thời gian trùng với các đặc trưng trung bình thống kê (ensemble average), nên ta có thể suy diễn qua lại giữa hai loại thuộc tính này."
  },
  {
    id: "old_123",
    chapter: 11,
    topic: "Định nghĩa m-PSK",
    source: "Đề CK 20211 · Q16",
    type: "mc",
    q: "Điều chế <b>$m$-PSK</b> là phương pháp điều chế trong đó:",
    svg: null,
    opts: [
      "Dữ liệu nhị phân được biểu diễn theo $m$ giá trị thay đổi của tần số.",
      "Không có phương án đúng.",
      "Dữ liệu nhị phân được biểu diễn theo $m$ giá trị thay đổi của góc pha tín hiệu cosine (sóng mang).",
      "Dữ liệu nhị phân được biểu diễn theo $m$ giá trị thay đổi của biên độ."
    ],
    ans: 2,
    hint: "PSK = Phase Shift Keying trên sóng mang cosine tần số $f_0$.",
    exp: "Trong điều chế <b>$m$-PSK</b>, mỗi nhóm $k = \\log_2 m$ bit dữ liệu được ánh xạ vào một trong $m$ góc pha khác nhau $\\theta_i = \\theta_0 + \\frac{2\\pi(i-1)}{m}$ của sóng mang cosine."
  },
  {
    id: "old_124",
    chapter: 4,
    topic: "Định nghĩa cơ sở trực chuẩn",
    source: "Đề CK 20211 · Q24",
    type: "mc",
    q: "Cơ sở trực chuẩn được xây dựng từ một chùm tín hiệu $\\mathcal{M}$ là:",
    svg: null,
    opts: [
      "Tập hợp các tín hiệu trực giao lẫn nhau, có năng lượng hữu hạn, với số phần tử nhỏ nhất đủ để biểu diễn các tín hiệu trong chùm.",
      "Tập hợp các tín hiệu trực giao bất kỳ.",
      "Tập hợp các tín hiệu trực giao lẫn nhau và có năng lượng đơn vị, với số phần tử nhỏ nhất đủ để biểu diễn các tín hiệu trong chùm.",
      "Không có đáp án đúng."
    ],
    ans: 2,
    hint: "Phân biệt cơ sở trực giao (orthogonal) và cơ sở trực chuẩn (orthonormal = trực giao + năng lượng bằng 1).",
    exp: "Cơ sở trực chuẩn phải thỏa đồng thời: (1) đôi một trực giao, (2) chuẩn hóa năng lượng bằng $1$ ($\\|b_j\\|^2 = 1$), và (3) số phần tử $d$ nhỏ nhất (độc lập tuyến tính) đủ sinh ra toàn bộ không gian tín hiệu của $\\mathcal{M}$."
  },
  {
    id: "old_125",
    chapter: 2,
    topic: "Khái niệm tín hiệu công suất",
    source: "Đề CK 20211 · Q25",
    type: "mc",
    q: "Phát biểu nào sau đây định nghĩa <b>đúng và đủ</b> về tín hiệu công suất?",
    svg: null,
    opts: [
      "Tuần hoàn và có năng lượng hữu hạn.",
      "Không có đáp án đúng.",
      "Tuần hoàn và tồn tại trong khoảng thời gian xác định.",
      "Mọi tín hiệu có năng lượng không hữu hạn đều là tín hiệu công suất."
    ],
    ans: 1,
    hint: "Kiểm tra điều kiện chặt của tín hiệu công suất: $0 < P < \\infty$ (không phải cứ $E = \\infty$ đều là tín hiệu công suất, ví dụ $x(t) = t$).",
    exp: "<b>Không có đáp án đúng.</b> Tín hiệu công suất đòi hỏi công suất trung bình hữu hạn dương ($0 < P < \\infty$, kéo theo $E = \\infty$). Phương án A và C sai (tuần hoàn khác 0 thì $E = \\infty$ và tồn tại vô hạn), còn phương án D chưa đủ (tín hiệu $x(t) = t$ có $E = \\infty$ nhưng $P = \\infty$ nên không phải tín hiệu công suất)."
  },
  {
    id: "old_126",
    chapter: 10,
    topic: "Định nghĩa 4-ASK",
    source: "Đề CK 20211 · Q33",
    type: "mc",
    q: "<b>4-ASK</b> là phương pháp điều chế/mã hóa tín hiệu mà:",
    svg: null,
    opts: [
      "Dữ liệu nhị phân được biểu diễn theo 4 mức biên độ tín hiệu băng gốc.",
      "Dữ liệu nhị phân được biểu diễn theo 4 mức giá trị tùy ý.",
      "Dữ liệu nhị phân được biểu diễn theo 4 mức tần số tín hiệu.",
      "Dữ liệu nhị phân được biểu diễn theo 4 mức biên độ tín hiệu cosine (sóng mang)."
    ],
    ans: 3,
    hint: "ASK là điều chế thông dải trên sóng mang cosine $f_0 \\ne 0$ (khác với PAM ở băng gốc).",
    exp: "<b>4-ASK</b> ánh xạ mỗi cặp 2 bit dữ liệu vào 1 trong 4 mức biên độ của sóng mang cosine $A_i \\cos(2\\pi f_0 t)$."
  },
  // ===== Bổ sung các câu thiếu từ Đề GK1 20231 (Đề 1 & Đề 2) =====
  {
    id: "old_127",
    chapter: 1,
    topic: "Phân biệt bản tin số vs tương tự",
    source: "Đề GK1 20231 · Đề 1 Q1",
    type: "mc",
    q: "Trong các lựa chọn sau, lựa chọn nào <b>KHÔNG</b> phải là bản tin số?",
    svg: null,
    opts: [
      "Mã Morse.",
      "Biểu đồ thống kê nồng độ bụi mịn tại một điểm trong thành phố có vượt ngưỡng nguy hiểm hay không.",
      "Biểu đồ giá của các mã chứng khoán theo ngày.",
      "Dữ liệu nhiệt độ từ vi điều khiển gửi ra LED 7 thanh."
    ],
    ans: 2,
    hint: "Xem xét lựa chọn nào biểu diễn giá trị số liên tục/tùy ý không thuộc tập ký hiệu rời rạc nhị phân/mã hóa hữu hạn.",
    exp: "Mã Morse (dấu chấm/gạch), trạng thái vượt ngưỡng (Có/Không — 1 bit), và dữ liệu vi điều khiển ra LED 7 thanh đều là bản tin số rời rạc hữu hạn. Theo đáp án đề GK1 20231 Đề 1, <b>Biểu đồ giá của các mã chứng khoán theo ngày</b> không được xem là bản tin số (là đồ thị biến thiên giá trị theo thời gian)."
  },
  {
    id: "old_128",
    chapter: 2,
    topic: "Tính tuần hoàn của tín hiệu tương tự",
    source: "Đề GK1 20231 · Đề 1 Q2",
    type: "mc",
    q: "Phát biểu sau đây là đúng hay sai: “Tín hiệu tương tự là tín hiệu không lặp lại theo chu kỳ”?",
    svg: null,
    opts: ["Đúng.", "Sai."],
    ans: 1,
    hint: "Hãy thử xét sóng hình sin $x(t) = A\\sin(2\\pi f_0 t)$ — đây là tín hiệu tương tự.",
    exp: "<b>Sai.</b> Tín hiệu tương tự có thể tuần hoàn (như sóng sin, cos) hoặc không tuần hoàn (như tiếng nói)."
  },
  {
    id: "old_129",
    chapter: 1,
    topic: "Khả năng kháng tạp âm số vs tương tự",
    source: "Đề GK1 20231 · Đề 1 Q3",
    type: "mc",
    q: "Khả năng kháng tạp âm của truyền thông số so với truyền thông tương tự như thế nào? Chọn đáp án phù hợp nhất.",
    svg: null,
    opts: ["Truyền thông số tốt hơn.", "Truyền thông tương tự tốt hơn.", "Không kết luận được."],
    ans: 0,
    hint: "Bộ lặp tái tạo (regenerator) có thể khôi phục chính xác mức bit ban đầu.",
    exp: "<b>Truyền thông số tốt hơn</b> vì tín hiệu số chỉ nhận hữu hạn mức rời rạc, dễ tách ngưỡng và tái tạo lại mà không bị cộng dồn nhiễu qua các chặng."
  },
  {
    id: "old_130",
    chapter: 2,
    topic: "Năng lượng tín hiệu hình sin",
    source: "Đề GK1 20231 · Đề 1 Q4",
    type: "mc",
    q: "Hãy xác định <b>năng lượng</b> của tín hiệu $g(t) = 5\\sin(2\\pi f t + \\pi/2)$ ($f > 0$, xét trên $(-\\infty, \\infty)$):",
    svg: null,
    opts: [
      "$E = \\infty$ (đây là tín hiệu công suất có $P = 12.5$).",
      "$E = 12.5$.",
      "$E = 25$.",
      "$E = 0$."
    ],
    ans: 0,
    hint: "Đọc kỹ đề: hỏi <b>năng lượng</b> $E = \\int_{-\\infty}^{\\infty} |g(t)|^2\\,dt$, KHÔNG phải công suất $P = A^2/2$.",
    exp: "Sóng hình sin tồn tại mãi mãi trên $(-\\infty, \\infty)$ là tín hiệu công suất ($P = 5^2/2 = 12.5$), nên tổng năng lượng của nó là $$E = \\int_{-\\infty}^{\\infty} 25\\cos^2(2\\pi f t)\\,dt = \\infty.$$"
  },
  {
    id: "old_131",
    chapter: 3,
    topic: "Khoảng cách Hamming (GK1 20231 Đề 1)",
    source: "Đề GK1 20231 · Đề 1 Q8",
    type: "sa",
    q: "Khoảng cách Hamming của 2 chuỗi bit $A = 110101$ và $B = 110101$ là bao nhiêu?",
    svg: null,
    ans: 0,
    tol: 0.001,
    unit: "",
    disp: "0",
    hint: "Hai chuỗi bit giống hệt nhau có bao nhiêu vị trí khác nhau?",
    exp: "Vì $A = B = 110101$ trùng khớp ở cả 6 vị trí bit nên $d_H(A, B) = 0$."
  },
  {
    id: "old_132",
    chapter: 2,
    topic: "Tính tuần hoàn của tín hiệu số",
    source: "Đề GK1 20231 · Đề 2 Q2",
    type: "mc",
    q: "Phát biểu sau đây là đúng hay sai: “Tín hiệu số là tín hiệu luôn lặp lại theo chu kỳ”?",
    svg: null,
    opts: ["Đúng.", "Sai."],
    ans: 1,
    hint: "Chuỗi bit dữ liệu ngẫu nhiên truyền đi có lặp lại theo chu kỳ cố định không?",
    exp: "<b>Sai.</b> Tín hiệu số mang dữ liệu ngẫu nhiên thường không tuần hoàn (chỉ rời rạc theo thời gian và biên độ)."
  },
  {
    id: "old_133",
    chapter: 3,
    topic: "Số bit mỗi ký hiệu (m = 2)",
    source: "Đề GK1 20231 · Đề 2 Q9",
    type: "sa",
    q: "Cho chùm tín hiệu $\\mathcal{M} = \\{s_i,\\; 1 \\le i \\le 2\\}$ với phép gán nhãn nhị phân 1–1 vào không gian Hamming. Mỗi dạng sóng truyền $s_i$ tương ứng với bao nhiêu bit?",
    svg: null,
    ans: 1,
    tol: 0.001,
    unit: "bit",
    disp: "1 bit",
    hint: "$k = \\log_2 m$ với $m = 2$.",
    exp: "$$k = \\log_2(2) = 1\\,\\text{bit/ký hiệu.}$$"
  },
  {
    id: "old_134",
    chapter: 2,
    topic: "Hệ số lấy mẫu tối thiểu Nyquist",
    source: "Đề GK1 20231 · Đề 2 Q10",
    type: "mc",
    q: "Tần số lấy mẫu của một tín hiệu tương tự cần tối thiểu gấp bao nhiêu lần tần số lớn nhất $f_{\\max}$ để có thể khôi phục nguyên vẹn tín hiệu đó từ các mẫu của nó?",
    svg: null,
    opts: ["1 lần.", "2 lần.", "4 lần.", "8 lần."],
    ans: 1,
    hint: "Định lý lấy mẫu Nyquist–Shannon: $f_s \\ge 2 f_{\\max}$.",
    exp: "Theo định lý Nyquist–Shannon, cần $f_s \\ge 2 f_{\\max}$ (tối thiểu <b>2 lần</b> $f_{\\max}$) để không xảy ra hiện tượng chồng phổ (aliasing)."
  },
  {
    id: "old_135",
    chapter: 8,
    topic: "Phương sai & PSD chùm 4-PAM (tự luận)",
    source: "Đề GK1 20231 · Đề 1 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề GK1 20231 · Đề 1]</b> Cho chùm 4-PAM đồng xác suất $\\mathcal{M} = \\{\\pm 3P_T(t),\\; \\pm P_T(t)\\}$ với dạng sóng phát $s(t) = \\sum_n a[n]P_T(t - nT)$, trong đó $a[n] \\in \\{-3, -1, +1, +3\\}$. Hãy tính phương sai $\\sigma_a^2$ của các hệ số $a[n]$?",
    svg: null,
    ans: 5,
    tol: 0.001,
    unit: "",
    disp: "5",
    hint: "Tính trung bình $\\mu_a = E[a[n]] = 0$, sau đó $\\sigma_a^2 = E[a^2[n]] - \\mu_a^2$.",
    exp: "<b>Lời giải đầy đủ (a–d):</b><br>a) Cơ sở trực chuẩn $b(t) = \\frac{1}{\\sqrt{T}}P_T(t)$; các vector: $\\mathbf{s}_1 = +3\\sqrt{T}$, $\\mathbf{s}_2 = +\\sqrt{T}$, $\\mathbf{s}_3 = -\\sqrt{T}$, $\\mathbf{s}_4 = -3\\sqrt{T}$.<br>b) $\\mu_a = \\frac{3+1-1-3}{4} = 0$, phương sai: $$\\sigma_a^2 = \\frac{3^2 + 1^2 + (-1)^2 + (-3)^2}{4} = \\frac{20}{4} = 5.$$<br>c–d) Mật độ phổ công suất (với $\\mu_a = 0$ và xung vuông $P_T(t)$ có $|P(f)|^2 = T^2\\operatorname{sinc}^2(fT)$): $$G(f) = \\frac{\\sigma_a^2}{T}|P(f)|^2 = 5T\\operatorname{sinc}^2(fT).$$"
  },
  {
    id: "old_136",
    chapter: 6,
    topic: "Bộ lọc phối hợp 2-PAM bất đối xứng (tự luận)",
    source: "Đề GK1 20231 · Đề 2 (Tự luận)",
    type: "sa",
    q: "<b>[Bài tự luận đề GK1 20231 · Đề 2]</b> Cho chùm tín hiệu $\\mathcal{M} = \\{s_1(t) = +2P_T(t),\\; s_2(t) = -P_T(t)\\}$ dùng cơ sở trực chuẩn $b(t) = P_T(t)/\\sqrt{T}$ và bộ lọc phối hợp nhân quả $h(t) = b(T - t)$. Với $T = 4\\,\\text{s}$, tính giá trị đầu ra lấy mẫu tại $t = T$ khi phát $s_1(t)$?",
    svg: null,
    ans: 4,
    tol: 0.01,
    unit: "",
    disp: "4 (= 2√T)",
    hint: "$y(T) = \\int_0^T s_1(\\tau) b(\\tau)\\,d\\tau = 2\\sqrt{T}$.",
    exp: "<b>Lời giải đầy đủ (a–d):</b><br>a) (Ý a đề gốc yêu cầu vẽ dạng sóng cho chuỗi <code>10101001</code> với ánh xạ $1 \\mapsto s_1,\\; 0 \\mapsto s_2$), cho dạng sóng mức $+2, -1, +2, -1, +2, -1, -1, +2$ trên từng khe $T$.<br>b) Bộ lọc phối hợp: $h(t) = b(T - t) = \\frac{1}{\\sqrt{T}}P_T(t)$.<br>c–d) Tại thời điểm lấy mẫu $t = (n+1)T$: nếu phát $s_1$ thì $y = +2\\sqrt{T} = +2\\sqrt{4} = 4$; nếu phát $s_2$ thì $y = -\\sqrt{T} = -2$."
  },
  // ===== Bổ sung các câu thiếu từ Đề GK2 20231 (Đề 01 & Đề 02) =====
  {
    id: "old_137",
    chapter: 9,
    topic: "Bộ lọc thông thấp lý tưởng & Nyquist",
    source: "Đề GK2 20231 · Đề 01 Q1 · Đề 02 Q1",
    type: "mc",
    q: "Bộ lọc thông thấp lý tưởng (đáp ứng xung hàm $\\operatorname{sinc}$) có thỏa mãn tiêu chuẩn Nyquist trong miền thời gian không?",
    svg: null,
    opts: ["Có.", "Không."],
    ans: 0,
    hint: "Kiểm tra giá trị của $x(t) = \\operatorname{sinc}(t/T)$ tại $t = 0$ và tại $t = nT$ ($n \\ne 0$).",
    exp: "<b>Có.</b> Với $x(t) = \\operatorname{sinc}(t/T)$, ta có $x(0) = 1$ và $x(nT) = 0$ với mọi số nguyên $n \\ne 0$, thỏa mãn đúng tiêu chuẩn Nyquist miền thời gian không gây ISI."
  },
  {
    id: "old_138",
    chapter: 9,
    topic: "Điều kiện tần số tối thiểu chống ISI",
    source: "Đề GK2 20231 · Đề 01 Q2",
    type: "mc",
    q: "Cho không gian tín hiệu với chu kỳ ký hiệu $T$, xung phát $p(t)$ và bộ lọc phối hợp $h(t) = p(-t)$ (hoặc bản dịch nhân quả $p(T-t)$). Để xung tổng $x(t) = p(t)*h(t)$ có thể tránh được nhiễu ISI bằng băng thông <b>nhỏ nhất có thể</b>, tần số lớn nhất $f_{\\max}$ trong phổ $X(f)$ phải thỏa:",
    svg: null,
    opts: [
      "Bằng $1/(4T)$.",
      "Bằng $1/(3T)$.",
      "Nhỏ hơn $1/(2T)$.",
      "Bằng $1/(2T)$."
    ],
    ans: 3,
    hint: "Dựa vào tiêu chuẩn Nyquist miền tần số cho xung không trễ $X(f) = |P(f)|^2$: $\\sum_n X(f - n/T) = T$.",
    exp: "Theo tiêu chuẩn Nyquist (áp dụng cho xung không trễ $X(f) = |P(f)|^2$), các bản dịch phổ cách nhau $1/T$ phải cộng lại bằng hằng số $T$, nên $f_{\\max} \\ge \\frac{1}{2T}$. Băng thông tối thiểu để tránh ISI đạt được khi $f_{\\max} = \\dfrac{1}{2T}$."
  },
  {
    id: "old_139",
    chapter: 9,
    topic: "Khả năng khử ISI khi f_max > 1/(2T)",
    source: "Đề GK2 20231 · Đề 02 Q2",
    type: "mc",
    q: "Nếu phổ tần số $X(f)$ của $x(t) = p(t)*h(t)$ có thành phần tần số lớn nhất <b>lớn hơn</b> $1/(2T)$ thì điều gì xảy ra?",
    svg: null,
    opts: [
      "Hệ thống chắc chắn bị hiện tượng nhiễu ISI với bất kỳ lựa chọn hàm $x(t)$ nào.",
      "Luôn tồn tại lựa chọn hàm $x(t)$ (ví dụ xung Raised Cosine — khi $p(t), h(t)$ là cặp bộ lọc RRC) để hệ thống loại bỏ được hiện tượng nhiễu ISI.",
      "Cả A và B đều không đúng.",
      "Cả A và B đều đúng."
    ],
    ans: 1,
    hint: "Xét bộ lọc Raised Cosine với $0 < \\alpha \\le 1$: băng thông $f_{\\max} = \\frac{1+\\alpha}{2T} > \\frac{1}{2T}$.",
    exp: "Khi $f_{\\max} > \\frac{1}{2T}$, các bản dịch phổ $X(f - n/T)$ chồng lấn nhau nên ta <b>có thể thiết kế dạng xung</b> (ví dụ Raised Cosine đối xứng lẻ quanh $\\pm\\frac{1}{2T}$) sao cho tổng bằng hằng số $T$, loại bỏ hoàn toàn ISI."
  },
  {
    id: "old_140",
    chapter: 9,
    topic: "Bộ lọc Raised Cosine thỏa Nyquist",
    source: "Đề GK2 20231 · Đề 01 Q3 · Đề 02 Q3",
    type: "mc",
    q: "Một bộ lọc cosine nâng (raised cosine) với hệ số uốn $\\alpha = 0.99$ (hoặc $\\alpha = 0.01$) có thỏa mãn tiêu chuẩn Nyquist trong miền thời gian không?",
    svg: null,
    opts: ["Không kết luận được.", "Có.", "Không."],
    ans: 1,
    hint: "Tiêu chuẩn Nyquist có đúng với MỌI $\\alpha \\in [0, 1]$ không?",
    exp: "<b>Có.</b> Bộ lọc Raised Cosine thỏa mãn tiêu chuẩn Nyquist không ISI với <b>mọi</b> giá trị hệ số uốn $0 \\le \\alpha \\le 1$ (kể cả $\\alpha = 0.01$ hay $\\alpha = 0.99$)."
  },
  {
    id: "old_141",
    chapter: 9,
    topic: "So sánh hiệu suất phổ RC α = 0.5 vs lý tưởng",
    source: "Đề GK2 20231 · Đề 01 Q4",
    type: "mc",
    q: "Bộ lọc cos nâng (raised cosine) có hệ số uốn $\\alpha = 0.5$ và bộ lọc thông thấp lý tưởng có hiệu suất sử dụng phổ bằng nhau, đúng hay sai?",
    svg: null,
    opts: ["Đúng.", "Sai."],
    ans: 1,
    hint: "Tính $B_{\\text{RC}} = (1 + 0.5)B_{\\text{id}} = 1.5 B_{\\text{id}}$.",
    exp: "<b>Sai.</b> Khi $\\alpha = 0.5$, băng thông tăng $1.5$ lần nên hiệu suất phổ giảm còn $\\eta = \\frac{\\eta_{\\text{id}}}{1.5} = \\frac{2}{3}\\eta_{\\text{id}}$."
  },
  {
    id: "old_142",
    chapter: 9,
    topic: "Ảnh hưởng của hệ số uốn α tới hiệu suất phổ",
    source: "Đề GK2 20231 · Đề 02 Q4",
    type: "mc",
    q: "Hệ số uốn $\\alpha$ của bộ lọc RRC càng lớn thì hiệu suất sử dụng phổ càng giảm, đúng hay sai?",
    svg: null,
    opts: ["Đúng.", "Sai."],
    ans: 0,
    hint: "Nhìn công thức $\\eta = \\frac{R_b}{B} = \\frac{\\eta_{\\text{id}}}{1 + \\alpha}$.",
    exp: "<b>Đúng.</b> Khi $\\alpha$ tăng từ $0$ lên $1$, băng thông $B = (1+\\alpha)B_{\\text{id}}$ tăng làm hiệu suất phổ $\\eta = \\frac{\\eta_{\\text{id}}}{1+\\alpha}$ giảm."
  },
  {
    id: "old_143",
    chapter: 10,
    topic: "Nhận diện điều chế băng gốc",
    source: "Đề GK2 20231 · Đề 01 Q5",
    type: "mc",
    q: "Phương án nào sau đây <b>chỉ gồm</b> các kỹ thuật điều chế băng tần cơ sở (baseband)?",
    svg: null,
    opts: ["2-PSK, 2-QAM, 2-PAM", "4-QAM, BPSK", "4-PSK, 4-QAM, 4-FSK", "Không có đáp án đúng."],
    ans: 3,
    hint: "Kiểm tra xem PSK, QAM, FSK có dùng sóng mang cao tần $f_0 \\ne 0$ không.",
    exp: "<b>Không có đáp án đúng.</b> PSK, BPSK, QAM và FSK đều là điều chế thông dải (passband, $f_0 \\ne 0$); chỉ có $m$-PAM (và mã đường truyền NRZ/RZ/Manchester) thuộc băng tần cơ sở."
  },
  {
    id: "old_144",
    chapter: 11,
    topic: "Nhận diện điều chế dải qua",
    source: "Đề GK2 20231 · Đề 02 Q5",
    type: "mc",
    q: "Phương án nào sau đây <b>chỉ gồm</b> các kỹ thuật điều chế băng tần dải qua (passband)?",
    svg: null,
    opts: ["M-PSK, M-QAM, M-PAM", "2-QAM, BPSK, 2-PAM", "4-PSK, 4-QAM, 4-FSK", "Không có đáp án đúng."],
    ans: 2,
    hint: "Loại các phương án chứa $m$-PAM (vì PAM là băng tần cơ sở).",
    exp: "<b>4-PSK, 4-QAM, 4-FSK</b> đều là điều chế thông dải (passband, sử dụng sóng mang $f_0 \\ne 0$). Hai phương án đầu đều lẫn PAM (băng gốc)."
  },
  {
    id: "old_145",
    chapter: 10,
    topic: "Tâm phổ điều chế băng gốc vs dải qua",
    source: "Đề GK2 20231 · Đề 01 Q6 · Đề 02 Q6",
    type: "mc",
    q: "Phát biểu nào sau đây là <b>ĐÚNG</b> về tâm mật độ phổ công suất (PSD)?",
    svg: null,
    opts: [
      "Điều chế băng tần cơ sở có PSD tập trung quanh tần số $nf_0$ ($n \\in \\mathbb{N}, f_0 \\ne 0$).",
      "Điều chế băng tần dải qua có PSD tập trung quanh tần số $nf_0$ ($n \\in \\mathbb{N}, f_0 \\ne 0$).",
      "Điều chế băng tần cơ sở có PSD tập trung quanh $f_0 = 0$; điều chế băng tần dải qua có PSD tập trung quanh $\\pm f_0$ ($f_0 \\ne 0$).",
      "Không có đáp án đúng."
    ],
    ans: 2,
    hint: "Băng gốc không nhân sóng mang ($f_0 = 0$); dải qua dịch phổ lên $\\pm f_0$.",
    exp: "Điều chế băng tần cơ sở (baseband) tập trung năng lượng quanh $f = 0\\,\\text{Hz}$, còn điều chế thông dải (passband) dịch phổ tập trung quanh $\\pm f_0$ với $f_0 \\ne 0$."
  },
  {
    id: "old_146",
    chapter: 10,
    topic: "Tính chất hình học của 2-PAM",
    source: "Đề GK2 20231 · Đề 01 Q7",
    type: "mc",
    q: "Các tín hiệu trong không gian tín hiệu <b>2-PAM</b> là:",
    svg: null,
    opts: ["Trực giao.", "Đối cực (antipodal).", "Cả trực giao và đối cực.", "Chưa kết luận được."],
    ans: 1,
    hint: "Hai tín hiệu là $s_1(t) = +a p(t)$ và $s_2(t) = -a p(t)$.",
    exp: "Trong 2-PAM chuẩn, $s_2(t) = -s_1(t)$ (tích vô hướng âm bằng $-E_s$), nên hai tín hiệu là <b>đối cực (antipodal)</b> chứ không trực giao."
  },
  {
    id: "old_147",
    chapter: 10,
    topic: "Tính chất đối cực từng cặp của 8-PAM",
    source: "Đề GK2 20231 · Đề 01 Q13",
    type: "mc",
    q: "Các tín hiệu trong không gian tín hiệu <b>8-PAM</b> là:",
    svg: null,
    opts: ["Đối cực từng cặp một.", "Trực giao từng cặp một.", "Cả trực giao và đối cực.", "Chưa kết luận được."],
    ans: 0,
    hint: "Các mức biên độ của 8-PAM là $\\{\\pm\\alpha, \\pm 3\\alpha, \\pm 5\\alpha, \\pm 7\\alpha\\}$.",
    exp: "Tám tín hiệu của 8-PAM nằm trên cùng 1 trục (1 chiều) và ghép thành 4 cặp đối dấu nhau: $(+7\\alpha, -7\\alpha)$, $(+5\\alpha, -5\\alpha)$, $(+3\\alpha, -3\\alpha)$, $(+\\alpha, -\\alpha)$, tức <b>đối cực từng cặp một</b>."
  },
  {
    id: "old_148",
    chapter: 2,
    topic: "Phổ Fourier của xung vuông",
    source: "Đề GK2 20231 · Đề 01 Q8",
    type: "mc",
    q: "Có bao nhiêu thành phần tần số trong phổ (từ biến đổi Fourier) của một xung vuông đơn lẻ trên $[-T/2, T/2]$?",
    svg: null,
    opts: ["1", "2", "3", "Không xác định được (vô số liên tục)."],
    ans: 3,
    hint: "$\\mathcal{F}\\{\\mathrm{rect}(t/T)\\} = T\\operatorname{sinc}(fT)$.",
    exp: "Phổ của xung vuông đơn là hàm $T\\operatorname{sinc}(fT)$ trải liên tục trên toàn trục tần số $(-\\infty, +\\infty)$, chứa vô số thành phần tần số nên <b>không xác định được</b> theo một số hữu hạn 1, 2 hay 3."
  },
  {
    id: "old_149",
    chapter: 10,
    topic: "Băng thông 2-PAM lý tưởng",
    source: "Đề GK2 20231 · Đề 01 Q9",
    type: "sa",
    q: "Phương pháp điều chế số <b>2-PAM</b> băng gốc có tốc độ truyền bit $R_b = 10\\,\\text{kbps}$, sử dụng bộ lọc thông thấp lý tưởng ($\\alpha = 0$). Băng thông tổng $B$ của hệ thống là bao nhiêu?",
    svg: null,
    ans: 5,
    tol: 0.01,
    unit: "kHz",
    disp: "5 kHz",
    hint: "Với 2-PAM lý tưởng băng gốc: $B = R_b / 2$.",
    exp: "$$B = \\frac{R_b}{2\\log_2(2)} = \\frac{10}{2} = 5\\,\\text{kHz}.$$"
  },
  {
    id: "old_150",
    chapter: 10,
    topic: "Số bit mỗi ký hiệu trong 2-PAM",
    source: "Đề GK2 20231 · Đề 02 Q7",
    type: "mc",
    q: "Trong không gian tín hiệu <b>2-PAM</b>, mỗi dạng sóng tín hiệu truyền đi tương ứng với bao nhiêu bit?",
    svg: null,
    opts: ["1 bit.", "2 bit.", "3 bit.", "4 bit."],
    ans: 0,
    hint: "$k = \\log_2(2)$.",
    exp: "2-PAM có $m = 2$ mức biên độ nên mỗi ký hiệu mang $\\log_2(2) = 1$ bit."
  },
  {
    id: "old_151",
    chapter: 10,
    topic: "Hiệu suất phổ 2-PAM lý tưởng",
    source: "Đề GK2 20231 · Đề 02 Q8",
    type: "sa",
    q: "Phương pháp điều chế số <b>2-PAM</b> băng gốc sử dụng bộ lọc thông thấp lý tưởng có tốc độ truyền bit $R_b = 5\\,\\text{kbps}$. Hiệu suất sử dụng phổ $\\eta$ của hệ thống là bao nhiêu?",
    svg: null,
    ans: 2,
    tol: 0.01,
    unit: "bps/Hz",
    disp: "2 bps/Hz",
    hint: "$B = R_b / 2 = 2.5\\,\\text{kHz}$, sau đó $\\eta = R_b / B$.",
    exp: "Băng thông lý tưởng $B = \\frac{R_b}{2} = 2.5\\,\\text{kHz}$, do đó hiệu suất phổ là $$\\eta = \\frac{R_b}{B} = \\frac{5}{2.5} = 2\\,\\text{bps/Hz}.$$"
  },
  {
    id: "old_152",
    chapter: 10,
    topic: "Số bit mỗi ký hiệu M-PAM",
    source: "Đề GK2 20231 · Đề 01 Q14",
    type: "mc",
    q: "Mỗi dạng sóng truyền trong không gian tín hiệu <b>$M$-PAM</b> tương ứng với bao nhiêu bit?",
    svg: null,
    opts: ["$M$ bit.", "$\\log_2 M$ bit.", "$M/2$ bit.", "$2^M$ bit."],
    ans: 1,
    hint: "Với $M$ ký hiệu phân biệt ánh xạ 1–1 vào không gian Hamming $\\mathbb{H}_k$, ta có $2^k = M$.",
    exp: "Vì $M = 2^k$ nên mỗi ký hiệu $M$-PAM mang $k = \\log_2 M$ bit thông tin."
  },
  {
    id: "old_153",
    chapter: 10,
    topic: "Khoảng cách Euclid mã Gray 16-PAM (1100 vs 1010)",
    source: "Đề GK2 20231 · Đề 01 Q15",
    type: "mc",
    q: "Trong chòm sao <b>16-PAM</b> dùng mã Gray chuẩn (16 mức cách đều $2\\alpha$: $-15\\alpha, -13\\alpha, \\dots, +15\\alpha$), khoảng cách giữa 2 vector sóng truyền có mã Gray <code>1100</code> và <code>1010</code> là:",
    svg: null,
    opts: ["$2\\alpha$", "$4\\alpha$", "$8\\alpha$", "$10\\alpha$"],
    ans: 2,
    hint: "Theo mã Gray nhị phân phản xạ 4-bit (BRGC): <code>1100</code> ở chỉ số 8 ($+\\alpha$) và <code>1010</code> ở chỉ số 12 ($+9\\alpha$).",
    exp: "Cả hai quy ước phổ biến đều cho cùng khoảng cách $8\\alpha$:<br>- Mã Gray phản xạ chuẩn (BRGC): <code>1100</code> $\\leftrightarrow +\\alpha$ (mức 8), <code>1010</code> $\\leftrightarrow +9\\alpha$ (mức 12).<br>- Mã Gray đối xứng dấu (mở rộng Ví dụ 10.4 giáo trình): <code>1100</code> $\\leftrightarrow -15\\alpha$, <code>1010</code> $\\leftrightarrow -7\\alpha$.<br>$$d = 4 \\times 2\\alpha = 8\\alpha.$$"
  },
  {
    id: "old_154",
    chapter: 10,
    topic: "Khoảng cách Euclid mã Gray 16-PAM (1100 vs 1011)",
    source: "Đề GK2 20231 · Đề 02 Q15",
    type: "mc",
    q: "Trong chòm sao <b>16-PAM</b> dùng mã Gray chuẩn (16 mức cách đều $2\\alpha$: $-15\\alpha, -13\\alpha, \\dots, +15\\alpha$), khoảng cách giữa 2 vector sóng truyền có mã Gray <code>1100</code> và <code>1011</code> là:",
    svg: null,
    opts: ["$6\\alpha$", "$8\\alpha$", "$10\\alpha$", "$12\\alpha$"],
    ans: 2,
    hint: "Theo BRGC: <code>1100</code> ứng với $+\\alpha$ và <code>1011</code> đứng ngay sau <code>1010</code> ($+9\\alpha$), ứng với $+11\\alpha$.",
    exp: "Cả hai quy ước đều cho cùng khoảng cách $10\\alpha$:<br>- BRGC chuẩn: <code>1100</code> $\\leftrightarrow +\\alpha$ (mức 8), <code>1011</code> $\\leftrightarrow +11\\alpha$ (mức 13).<br>- Đối xứng dấu (theo giáo trình): <code>1100</code> $\\leftrightarrow -15\\alpha$, <code>1011</code> $\\leftrightarrow -5\\alpha$.<br>$$d = 5 \\times 2\\alpha = 10\\alpha.$$"
  },
  {
    id: "old_155",
    chapter: 10,
    topic: "Đại lượng điều chế của PAM",
    source: "Đề GK2 20231 · Đề 01 Q16",
    type: "mc",
    q: "Trong điều chế <b>PAM</b>, các bit thông tin được liên hệ với đại lượng nào?",
    svg: null,
    opts: ["Tần số.", "Pha.", "Biên độ của xung/tín hiệu.", "Cả pha và biên độ."],
    ans: 2,
    hint: "PAM = Pulse Amplitude Modulation.",
    exp: "Trong điều chế <b>PAM</b> (Pulse Amplitude Modulation), các bit thông tin được ánh xạ trực tiếp vào <b>biên độ</b> của xung truyền."
  },
  {
    id: "old_156",
    chapter: 11,
    topic: "Đại lượng điều chế của FSK",
    source: "Đề GK2 20231 · Đề 01 Q17",
    type: "mc",
    q: "Trong điều chế <b>FSK</b>, các bit thông tin được liên hệ với đại lượng nào?",
    svg: null,
    opts: ["Tần số sóng mang.", "Pha của sóng mang.", "Biên độ sóng mang.", "Cả pha và biên độ sóng mang."],
    ans: 0,
    hint: "FSK = Frequency Shift Keying.",
    exp: "Trong điều chế <b>FSK</b>, thông tin số được mã hóa qua sự thay đổi <b>tần số sóng mang</b>."
  },
  {
    id: "old_157",
    chapter: 11,
    topic: "Đại lượng điều chế của PSK",
    source: "Đề GK2 20231 · Đề 02 Q16",
    type: "mc",
    q: "Trong điều chế <b>PSK</b>, các bit thông tin được liên hệ với đại lượng nào?",
    svg: null,
    opts: ["Tần số sóng mang.", "Pha của sóng mang.", "Biên độ sóng mang.", "Cả pha và biên độ sóng mang."],
    ans: 1,
    hint: "PSK = Phase Shift Keying.",
    exp: "Trong điều chế <b>PSK</b>, thông tin số được mã hóa qua sự thay đổi <b>pha của sóng mang</b>."
  },
  {
    id: "old_158",
    chapter: 10,
    topic: "Tỷ số hiệu suất phổ 8-PAM lý tưởng vs RRC",
    source: "Đề GK2 20231 · Đề 01 Q19",
    type: "sa",
    q: "Không gian tín hiệu <b>8-PAM</b> có tốc độ bit $R_b = 8\\,\\text{kbps}$. Hiệu suất sử dụng phổ khi dùng bộ lọc thông thấp lý tưởng ($\\alpha = 0$) lớn gấp mấy lần khi dùng bộ lọc RRC có hệ số uốn $\\alpha = 0.5$?",
    svg: null,
    ans: 1.5,
    tol: 0.01,
    unit: "lần",
    disp: "1.5 lần",
    hint: "Tỷ số $\\dfrac{\\eta_{\\text{id}}}{\\eta_{\\text{RRC}}} = \\dfrac{B_{\\text{RRC}}}{B_{\\text{id}}} = 1 + \\alpha$.",
    exp: "Vì $B_{\\text{RRC}} = (1 + \\alpha)B_{\\text{id}}$ nên hiệu suất phổ lý tưởng gấp: $$\\frac{\\eta_{\\text{id}}}{\\eta_{\\text{RRC}}} = 1 + \\alpha = 1 + 0.5 = 1.5\\,\\text{lần.}$$"
  },
  {
    id: "old_159",
    chapter: 10,
    topic: "So sánh BER 2-PAM vs 4-PAM",
    source: "Đề GK2 20231 · Đề 02 Q12",
    type: "mc",
    q: "Hệ thống A dùng <b>2-PAM</b> và hệ thống B dùng <b>4-PAM</b> ở cùng điều kiện nhiễu AWGN (cùng $E_b/N_0$). Xác suất lỗi bit của hệ thống A so với hệ thống B là:",
    svg: null,
    opts: ["Bằng nhau.", "Lớn hơn.", "Nhỏ hơn.", "Không kết luận được."],
    ans: 2,
    hint: "Tăng số mức $m$ trong PAM giúp tăng hiệu suất phổ nhưng làm giảm khoảng cách giữa các mức ở cùng $E_b$.",
    exp: "Ở cùng $E_b/N_0$, <b>2-PAM có BER nhỏ hơn</b> 4-PAM (đổi lại 4-PAM tiết kiệm một nửa băng thông so với 2-PAM)."
  },
  {
    id: "old_160",
    chapter: 10,
    topic: "So sánh BER 2-PAM vs 4-ASK",
    source: "Đề GK2 20231 · Đề 01 Q22",
    type: "mc",
    q: "Ở cùng điều kiện $E_b/N_0$ trên kênh AWGN, xác suất lỗi bit (BER) của điều chế <b>2-PAM</b> so với <b>4-ASK</b> như thế nào?",
    svg: null,
    opts: ["Giống nhau.", "Nhỏ hơn.", "Lớn hơn.", "Chưa kết luận được."],
    ans: 1,
    hint: "4-ASK có cùng đường cong BER với 4-PAM (khi giải điều chế đồng bộ đối cực).",
    exp: "4-ASK đối cực có hiệu năng BER tương đương 4-PAM, vốn kém hơn 2-PAM khoảng vài dB. Vì vậy BER của 2-PAM <b>nhỏ hơn</b> 4-ASK."
  },
  {
    id: "old_161",
    chapter: 10,
    topic: "BER của 256-PAM (bản gốc GK2 20231)",
    source: "Đề GK2 20231 · Đề 02 Q19",
    type: "sa",
    q: "<b>[Bản gốc GK2 20231]</b> Không gian tín hiệu <b>256-PAM</b> (mã Gray) có $E_b = 5\\times 10^{-6}\\,\\text{W}\\cdot\\text{s}$ và $N_0 = 10^{-7}\\,\\text{W/Hz}$. Biết $$P_b \\approx \\frac{m-1}{m\\log_2 m}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{3\\log_2 m}{m^2 - 1}\\frac{E_b}{N_0}}\\right), \\qquad \\operatorname{erfc}(0.13532) \\approx 0.8482.$$ Tính xác suất lỗi bit $P_b$ xấp xỉ?",
    svg: null,
    ans: 0.1056,
    tol: 0.02,
    unit: "",
    disp: "0.1056",
    hint: "$m = 256, k = 8, E_b/N_0 = 50$. Nhân $\\frac{255}{8 \\cdot 256}$ với $0.8482$.",
    exp: "Ta có $\\frac{E_b}{N_0} = 50$, đối số $\\sqrt{\\frac{3\\cdot 8\\cdot 50}{65535}} \\approx 0.1353$, suy ra: $$P_b \\approx \\frac{255}{2048} \\times 0.8482 \\approx 0.1056.$$"
  },
  {
    id: "old_162",
    chapter: 10,
    topic: "Vị trí phổ tín hiệu 4-ASK",
    source: "Đề GK2 20231 · Đề 02 Q22",
    type: "mc",
    q: "Phổ tín hiệu của phương pháp điều chế <b>4-ASK</b> tập trung ở vùng nào?",
    svg: null,
    opts: [
      "Xung quanh tần số $f_0 = 0\\,\\text{Hz}$.",
      "Xung quanh tần số $\\pm f_0$ với $f_0 = 0\\,\\text{Hz}$.",
      "Xung quanh tần số $\\pm f_0$ với $f_0 \\ne 0\\,\\text{Hz}$.",
      "Không có đáp án đúng."
    ],
    ans: 2,
    hint: "4-ASK nhân tín hiệu 4-PAM băng gốc với sóng mang $\\cos(2\\pi f_0 t)$ ($f_0 \\ne 0$).",
    exp: "Vì là điều chế thông dải trên sóng mang $f_0 \\ne 0$, phổ của 4-ASK tập trung quanh <b>$\\pm f_0$ ($f_0 \\ne 0$) Hz</b>."
  },
  {
    id: "old_163",
    chapter: 10,
    topic: "Băng thông tổng của 128-ASK khi thiếu R_b",
    source: "Đề GK2 20231 · Đề 02 Q23",
    type: "mc",
    q: "Trong trường hợp sử dụng bộ lọc thông thấp lý tưởng (không cho biết tốc độ bit $R_b$ hay tốc độ ký hiệu $R_s$), băng thông tổng của <b>128-ASK</b> là bao nhiêu?",
    svg: null,
    opts: ["$1\\,\\text{Hz}$", "$2\\,\\text{Hz}$", "$7\\,\\text{Hz}$", "Không xác định được."],
    ans: 3,
    hint: "$B = R_s = R_b / 7$ — nếu không biết $R_b$ thì chỉ xác định được hiệu suất phổ $\\eta = 7\\,\\text{bps/Hz}$, không tính được $B$.",
    exp: "Với 128-ASK lý tưởng ta chỉ biết hiệu suất phổ $\\eta = \\log_2(128) = 7\\,\\text{bps/Hz}$. Muốn tính băng thông tuyệt đối $B = R_b / 7$ bắt buộc phải biết $R_b$, nên đáp án là <b>Không xác định được</b>."
  },
  {
    id: "old_164",
    chapter: 11,
    topic: "Tốc độ bit cực đại của 2-PSK lý tưởng",
    source: "Đề GK2 20231 · Đề 02 Q24",
    type: "mc",
    q: "Cho một kênh thông dải có băng thông $B$ tập trung quanh tần số $1\\,\\text{GHz}$. Nếu dùng điều chế <b>2-PSK</b> với bộ lọc lý tưởng ($\\alpha = 0$) thì tốc độ bit tối đa truyền được là:",
    svg: null,
    opts: ["$B\\,\\text{bps}$", "$2B\\,\\text{bps}$", "$B/2\\,\\text{bps}$", "$4B\\,\\text{bps}$"],
    ans: 0,
    hint: "Với $m$-PSK thông dải lý tưởng: $B = R_s = R_b / \\log_2 m$.",
    exp: "Với 2-PSK ($k = \\log_2 2 = 1$ bit/ký hiệu) và bộ lọc lý tưởng ($\\alpha = 0$), băng thông thông dải là $B = R_b \\implies R_{b,\\max} = B\\,\\text{bps}$."
  },
  {
    id: "old_165",
    chapter: 11,
    topic: "Vai trò bộ lọc thông thấp trong bộ thu 2-PSK",
    source: "Đề GK2 20231 · Đề 01 Q26",
    type: "mc",
    q: "Đầu ra của bộ lọc thông thấp trong sơ đồ bộ giải điều chế đồng bộ <b>2-PSK</b> dùng để làm gì?",
    svg: null,
    opts: [
      "Tạo ra sóng mang tần số $2f_0$ để phát lại.",
      "Loại bỏ thành phần tần số cao quanh $2f_0$ sau bộ nhân sóng mang, giữ lại thành phần băng gốc để lấy mẫu/quyết định bit.",
      "Tăng băng thông kênh truyền lên gấp đôi.",
      "Thực hiện mã hóa kênh Hamming."
    ],
    ans: 1,
    hint: "Nhớ đẳng thức $\\cos^2(2\\pi f_0 t) = \\frac{1}{2} + \\frac{1}{2}\\cos(4\\pi f_0 t)$.",
    exp: "Sau khi nhân tín hiệu thu với sóng mang đồng bộ $\\cos(2\\pi f_0 t)$, phổ gồm thành phần băng gốc (quanh $0$) và thành phần cao tần quanh $\\pm 2f_0$. Bộ lọc thông thấp giữ lại thành phần băng gốc và loại bỏ thành phần $2f_0$ để lấy mẫu quyết định bit."
  },
  {
    id: "old_166",
    chapter: 11,
    topic: "Các pha của 4-PSK khi pha đầu π/6",
    source: "Đề GK2 20231 · Đề 02 Q26",
    type: "mc",
    q: "Trong điều chế <b>4-PSK</b>, giả sử pha ban đầu của tín hiệu $s_1$ là $\\theta_1 = \\dfrac{\\pi}{6}$, thì pha của 3 tín hiệu còn lại là:",
    svg: null,
    opts: [
      "$\\dfrac{2\\pi}{3},\\; \\dfrac{7\\pi}{6},\\; \\dfrac{5\\pi}{3}$",
      "$\\dfrac{\\pi}{3},\\; \\dfrac{\\pi}{2},\\; \\dfrac{2\\pi}{3}$",
      "$\\dfrac{5\\pi}{6},\\; \\dfrac{4\\pi}{3},\\; \\dfrac{11\\pi}{6}$",
      "$\\dfrac{\\pi}{2},\\; \\pi,\\; \\dfrac{3\\pi}{2}$"
    ],
    ans: 0,
    hint: "Bốn điểm pha cách đều nhau $\\Delta\\theta = \\frac{2\\pi}{4} = \\frac{\\pi}{2} = \\frac{3\\pi}{6}$.",
    exp: "Cộng liên tiếp $\\frac{\\pi}{2}$ vào $\\frac{\\pi}{6}$:<br>- $\\theta_2 = \\frac{\\pi}{6} + \\frac{3\\pi}{6} = \\frac{2\\pi}{3}$<br>- $\\theta_3 = \\frac{4\\pi}{6} + \\frac{3\\pi}{6} = \\frac{7\\pi}{6}$<br>- $\\theta_4 = \\frac{7\\pi}{6} + \\frac{3\\pi}{6} = \\frac{5\\pi}{3}$."
  },
  {
    id: "old_167",
    chapter: 9,
    topic: "Giải thích điều kiện f_max ≥ 1/(2T) chống ISI (tự luận)",
    source: "Đề GK2 20231 · Đề 01 & Đề 02 (Tự luận)",
    type: "mc",
    q: "<b>[Bài tự luận GK2 20231]</b> Tại sao thành phần tần số lớn nhất $f_{\\max}$ của phổ $X(f) = \\mathcal{F}\\{p(t)*q(t)\\}$ cần tối thiểu bằng $1/(2T)$ để có thể loại bỏ nhiễu ISI?",
    svg: null,
    opts: [
      "Vì theo tiêu chuẩn Nyquist $\\sum_n X(f - n/T) = T$, nếu $f_{\\max} < 1/(2T)$ thì các bản dịch phổ cách nhau $1/T$ sẽ bị tách rời, tạo ra khoảng tần số có tổng bằng $0 \\ne T$.",
      "Vì bộ lọc thông thấp không thể hoạt động ở tần số dưới $1/(2T)$.",
      "Vì năng lượng xung chỉ tồn tại khi $f_{\\max} = 1/T$.",
      "Vì nhiễu AWGN bị triệt tiêu hoàn toàn tại $f = 1/(2T)$."
    ],
    ans: 0,
    hint: "Vẽ hai bản dịch phổ $X(f)$ và $X(f - 1/T)$ khi độ rộng một phía của $X(f)$ nhỏ hơn $1/(2T)$.",
    exp: "Theo tiêu chuẩn Nyquist miền tần số, $\\sum_{n=-\\infty}^{\\infty} X(f - n/T) = T$. Hai bản dịch liên tiếp tâm tại $0$ và $1/T$ chỉ chạm/phủ kín nhau khi $f_{\\max} \\ge \\frac{1}{2T}$; nếu $f_{\\max} < \\frac{1}{2T}$ sẽ xuất hiện khoảng hở mà tổng bằng $0 \\ne T$ nên chắc chắn có ISI."
  },
  // ===== Bổ sung các câu thiếu từ Đề CK 20231 & GK 20242 =====
  {
    id: "old_168",
    chapter: 2,
    topic: "Điều kiện Nyquist tránh chồng phổ",
    source: "Đề CK 20231 · #bdb9f2",
    type: "mc",
    q: "Ta định nghĩa $f_s$ và $f_m$ lần lượt là tần số lấy mẫu và tần số lớn nhất của tín hiệu thông tin. Phổ tín hiệu lấy mẫu không bị chồng chéo khi và chỉ khi:",
    svg: null,
    opts: ["$f_s > f_m$", "$f_s > 0.5 f_m$", "$f_s \\le f_m$", "$f_s \\ge 2 f_m$"],
    ans: 3,
    hint: "Định lý lấy mẫu Nyquist–Shannon.",
    exp: "Phổ không bị chồng lấn (aliasing) khi và chỉ khi tần số lấy mẫu thỏa <b>$f_s \\ge 2f_m$</b>."
  },
  {
    id: "old_169",
    chapter: 3,
    topic: "Định nghĩa tốc độ báo hiệu dữ liệu",
    source: "Đề CK 20231 · #896ae3 · Đề GK 20242 · #920bcf",
    type: "mc",
    q: "Số bit dữ liệu được truyền trong một giây được gọi là:",
    svg: null,
    opts: ["Tốc độ báo hiệu dữ liệu.", "Tốc độ điều chế.", "Mã hóa.", "Không có đáp án đúng."],
    ans: 0,
    hint: "Phân biệt data signaling rate (bps) và modulation/symbol rate (Baud).",
    exp: "Số bit dữ liệu truyền trong 1 giây là <b>tốc độ báo hiệu dữ liệu</b> (data signaling rate / bit rate, đơn vị bps)."
  },
  {
    id: "old_170",
    chapter: 7,
    topic: "Tỷ số năng lượng 2-FSK vs 2-PSK",
    source: "Đề GK 20242 · #25ae28 · Tài liệu Ôn tập · Câu 19",
    type: "mc",
    q: "Đối với một xác suất lỗi nhất định trên kênh AWGN, hiệu quả năng lượng $E_b/N_0$ của <b>2-FSK trực giao</b> kém hơn <b>2-PSK</b> bao nhiêu lần?",
    svg: null,
    opts: ["2 lần.", "3 lần.", "1 lần.", "0 lần."],
    ans: 0,
    hint: "So sánh đối số trong $Q(\\sqrt{E_b/N_0})$ và $Q(\\sqrt{2E_b/N_0})$.",
    exp: "Để đạt cùng một BER, 2-FSK trực giao cần $E_b/N_0$ gấp <b>2 lần</b> (≈ $3\\,\\text{dB}$) so với 2-PSK."
  },
  // ===== Bổ sung các câu thiếu từ Tài liệu Ôn tập trắc nghiệm =====
  {
    id: "old_171",
    chapter: 2,
    topic: "Quan hệ vào-ra bộ lọc tuyến tính",
    source: "Tài liệu Ôn tập · Câu 1",
    type: "mc",
    q: "Đầu vào và đầu ra của bộ lọc tuyến tính bất biến theo thời gian (LTI) liên hệ với nhau bằng:",
    svg: null,
    opts: ["Phép nghịch đảo.", "Thông dải.", "Phép chập (convolution).", "Biến đổi Fourier."],
    ans: 2,
    hint: "$y(t) = x(t) * h(t)$.",
    exp: "Trong miền thời gian, đầu ra của hệ thống LTI bằng <b>phép chập</b> giữa đầu vào và đáp ứng xung: $y(t) = (x * h)(t)$."
  },
  {
    id: "old_172",
    chapter: 10,
    topic: "Phân loại m-PAM",
    source: "Tài liệu Ôn tập · Câu 7",
    type: "mc",
    q: "Điều chế <b>$m$-PAM</b> là:",
    svg: null,
    opts: ["Điều chế cấm dải.", "Điều chế thông dải.", "Điều chế thông thấp (băng gốc).", "Điều chế thông cao."],
    ans: 2,
    hint: "Phổ của $m$-PAM tập trung quanh $f = 0\\,\\text{Hz}$.",
    exp: "<b>$m$-PAM</b> là điều chế thông thấp (băng tần cơ sở / baseband modulation)."
  },
  {
    id: "old_173",
    chapter: 11,
    topic: "Phân loại m-PSK",
    source: "Tài liệu Ôn tập · Câu 10",
    type: "mc",
    q: "Điều chế <b>$m$-PSK</b> là:",
    svg: null,
    opts: ["Điều chế thông cao.", "Điều chế thông dải.", "Điều chế chặn dải.", "Điều chế thông thấp."],
    ans: 1,
    hint: "$m$-PSK sử dụng sóng mang cao tần $\\pm f_0$ ($f_0 \\ne 0$).",
    exp: "<b>$m$-PSK</b> là điều chế thông dải (passband modulation), có phổ tập trung quanh $\\pm f_0$."
  },
  {
    id: "old_174",
    chapter: 11,
    topic: "Nguyên nhân lỗi tăng khi tăng m trong m-PSK",
    source: "Tài liệu Ôn tập · Câu 13",
    type: "mc",
    q: "Trong phương thức điều chế <b>$m$-PSK</b> (năng lượng ký hiệu $E_s$ cố định), xác suất lỗi tăng lên khi $m$ tăng vì:",
    svg: null,
    opts: [
      "Đối với năng lượng hữu hạn, kích thước các vùng Voronoi giảm (điểm chòm sao xích lại gần nhau hơn).",
      "Nhiễu nhiệt tăng.",
      "Bộ phát hiện maximum likelihood không hoạt động tốt.",
      "Không có đáp án đúng."
    ],
    ans: 0,
    hint: "Góc giữa hai ký hiệu liền kề là $2\\pi/m$ trên đường tròn bán kính $\\sqrt{E_s}$.",
    exp: "Khi $m$ tăng trên cùng một đường tròn năng lượng $E_s$, khoảng cách $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/m)$ và diện tích/góc của mỗi vùng quyết định Voronoi đều thu hẹp lại, làm xác suất lỗi tăng."
  },
  {
    id: "old_175",
    chapter: 11,
    topic: "Xu hướng lỗi m-PSK khi m tăng",
    source: "Tài liệu Ôn tập · Câu 15",
    type: "mc",
    q: "Trong điều chế <b>$m$-PSK</b> (cùng năng lượng $E_s$ và mức nhiễu $N_0$), khi $m$ tăng thì xác suất lỗi sẽ:",
    svg: null,
    opts: ["Tăng hoặc giảm.", "Giảm.", "Tăng.", "Không có đáp án đúng."],
    ans: 2,
    hint: "$d_{\\min}$ tỷ lệ thuận với $\\sin(\\pi/m)$.",
    exp: "Khi $m$ tăng, các điểm trên đường tròn chòm sao gần nhau hơn nên xác suất lỗi <b>tăng</b>."
  },
  {
    id: "old_176",
    chapter: 2,
    topic: "Tên gọi khác của tần số Nyquist",
    source: "Tài liệu Ôn tập · Câu 17",
    type: "mc",
    q: "Tần số Nyquist (theo cách dùng trong câu hỏi ôn tập IT4593) còn gắn với khái niệm nào?",
    svg: null,
    opts: ["Tần số góc.", "Tần số lấy mẫu tối thiểu ($f_N = 2f_{\\max}$)."],
    ans: 1,
    hint: "Đơn vị Hz, bằng hai lần tần số lớn nhất của tín hiệu.",
    exp: "Trong đề cương IT4593, tốc độ/tần số Nyquist là <b>tần số lấy mẫu tối thiểu</b> $f_N = 2f_{\\max}$ để khôi phục tín hiệu không bị aliasing."
  },
  {
    id: "old_177",
    chapter: 9,
    topic: "So sánh băng thông RRC với lý tưởng",
    source: "Tài liệu Ôn tập · Câu 18",
    type: "mc",
    q: "So với hệ thống truyền thông khai thác bộ lọc thông thấp lý tưởng, bộ lọc root raised cosine (RRC) với hệ số uốn $\\alpha$:",
    svg: null,
    opts: [
      "Tăng băng thông hệ thống với hệ số $1 + \\alpha$.",
      "Giảm băng thông hệ thống với hệ số $1 + \\alpha$.",
      "Giữ nguyên băng thông hệ thống.",
      "Giảm băng thông hệ thống với hệ số $\\alpha$."
    ],
    ans: 0,
    hint: "$B_{\\text{RRC}} = (1 + \\alpha) B_{\\text{id}}$.",
    exp: "Băng thông của hệ thống dùng bộ lọc RC/RRC bằng $(1 + \\alpha)$ lần băng thông của bộ lọc thông thấp lý tưởng."
  }
];
