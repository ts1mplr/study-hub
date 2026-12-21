window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[1] = [
  {
    id: "ch01_001",
    chapter: 1,
    topic: "Khái niệm cơ bản",
    source: "LectureNotes Câu 1.1 · Quiz 2025.1",
    type: "mc",
    q: "Tín hiệu rời rạc là tín hiệu có",
    svg: null,
    opts: [
      "Thời gian liên tục, biên độ rời rạc.",
      "Thời gian rời rạc, biên độ liên tục.",
      "Thời gian liên tục, biên độ liên tục.",
      "Thời gian rời rạc, biên độ rời rạc."
    ],
    ans: 1,
    hint: "Phân biệt giữa rời rạc theo trục thời gian (sau lấy mẫu) và rời rạc theo biên độ (sau lượng tử hóa).",
    exp: "Tín hiệu <b>rời rạc</b> (sau bước lấy mẫu) chỉ xác định tại các thời điểm rời rạc $nT_s$, nhưng biên độ vẫn liên tục. Khi thêm bước lượng tử hóa biên độ rời rạc thì trở thành tín hiệu số (digital)."
  },
  {
    id: "ch01_002",
    chapter: 1,
    topic: "Tín hiệu số vs tương tự",
    source: "LectureNotes Câu 1.2 · Quiz 2025.1",
    type: "ms",
    q: "Chọn những lý do trong truyền thông hiện đại, hầu hết các hệ thống đều ưu tiên sử dụng tín hiệu số thay vì tín hiệu tương tự?",
    svg: null,
    opts: [
      "Tín hiệu số có thể dễ dàng xử lý trên máy tính.",
      "Tín hiệu số có khả năng chống nhiễu cao.",
      "Tín hiệu số có khả năng chống nhiễu hoàn toàn.",
      "Tín hiệu số có thể được truyền đi nhanh hơn tín hiệu tương tự."
    ],
    ans: [0, 1],
    hint: "Cẩn thận với khẳng định tuyệt đối “hoàn toàn” và lưu ý tốc độ truyền phụ thuộc vào băng thông và công suất kênh chứ không do dạng tín hiệu quyết định.",
    exp: "Tín hiệu số dễ xử lý/lưu trữ trên máy tính và có khả năng chống nhiễu cao nhờ bộ lặp tái tạo (regenerator). Tuy nhiên tín hiệu số không chống nhiễu hoàn toàn và không mặc nhiên truyền nhanh hơn tín hiệu tương tự."
  },
  {
    id: "ch01_003",
    chapter: 1,
    topic: "Truyền thông vệ tinh",
    source: "LectureNotes Câu 1.3 · Quiz 2025.1",
    type: "mc",
    q: "Trong các loại vệ tinh sau, vệ tinh nào có độ trễ cao nhất?",
    svg: null,
    opts: [
      "GEO (geostationary earth orbit).",
      "MEO (medium earth orbit).",
      "LEO (low earth orbit).",
      "Cả ba loại vệ tinh có độ trễ ngang nhau."
    ],
    ans: 0,
    hint: "Độ trễ truyền sóng tỷ lệ thuận với độ cao quỹ đạo vệ tinh.",
    exp: "Vệ tinh <b>GEO</b> bay ở quỹ đạo địa tĩnh cao nhất (~$35\\,786\\,\\text{km}$) nên có độ trễ truyền lan cao nhất (~$250\\,\\text{ms}$ một chiều). Chỉ cần tối thiểu 3 vệ tinh GEO để phủ sóng gần như toàn cầu."
  },
  {
    id: "ch01_005",
    chapter: 1,
    topic: "Mạng không dây",
    source: "LectureNotes Câu 1.4 · Quiz 2025.1",
    type: "mc",
    q: "Sinh viên tìm hiểu về kỹ thuật trải phổ và cho biết kỹ thuật trải phổ nào được sử dụng trong công nghệ truyền thông Bluetooth?",
    svg: null,
    opts: [
      "DSSS (Direct Sequence Spread Spectrum).",
      "FHSS (Frequency Hopping Spread Spectrum).",
      "OFDM (Orthogonal Frequency Division Multiplexing).",
      "CDMA (Code Division Multiple Access)."
    ],
    ans: 1,
    hint: "Bluetooth nhảy tần liên tục giữa 79 kênh $1\\,\\text{MHz}$ trên băng tần $2.4\\,\\text{GHz}$ để tránh can nhiễu.",
    exp: "Bluetooth sử dụng kỹ thuật trải phổ nhảy tần <b>FHSS</b> (Frequency Hopping Spread Spectrum) trên băng tần ISM $2.4\\,\\text{GHz}$."
  },
  {
    id: "ch01_006",
    chapter: 1,
    topic: "Số hóa & Lượng tử hóa",
    source: "LectureNotes Câu 1.5 · Quiz 2025.1",
    type: "mc",
    q: "Trong các phát biểu sau đây về quá trình lượng tử hóa (quantization), phát biểu nào là không chính xác?",
    svg: null,
    opts: [
      "Lượng tử hóa biến tín hiệu có biên độ liên tục thành tín hiệu có biên độ rời rạc với số mức hữu hạn.",
      "Giảm kích thước bước lượng tử (quantization step) sẽ làm giảm sai số lượng tử trung bình.",
      "Khi số bit lượng tử hóa tăng, tỉ số tín hiệu trên nhiễu lượng tử (SQNR) cũng tăng.",
      "Khi số mức lượng tử giảm, độ chính xác biểu diễn tăng do nhiễu lượng tử giảm."
    ],
    ans: 3,
    hint: "Số mức lượng tử giảm thì bước lượng tử $\\Delta = B / 2^n$ tăng hay giảm?",
    exp: "Phát biểu D sai: khi số mức lượng tử giảm, bước lượng tử $\\Delta$ <b>tăng lên</b> khiến nhiễu lượng tử tăng và độ chính xác biểu diễn <b>giảm xuống</b>."
  },
  {
    id: "ch01_019",
    chapter: 1,
    topic: "Bộ lọc thông thấp & Tái tạo tín hiệu",
    source: "LectureNotes Câu 1.6 · Quiz 2025.1",
    type: "ms",
    q: "Trước khi truyền tín hiệu, người ta thường sử dụng bộ lọc thông thấp để loại bỏ các thành phần tần số cao không cần thiết. Trong các phát biểu dưới đây, phát biểu nào là không chính xác?",
    svg: null,
    opts: [
      "Khi tín hiệu lấy mẫu thỏa mãn định lý Shannon–Nyquist, bộ lọc thông thấp có thể được dùng để tái tạo lại tín hiệu ban đầu.",
      "Bộ lọc thông thấp giúp loại bỏ các thành phần tần số nằm ngoài dải quan tâm, từ đó tránh lãng phí băng thông mà không làm mất thông tin cần truyền.",
      "Bộ lọc thông thấp có thể loại bỏ hoàn toàn mọi thành phần nhiễu trong tín hiệu.",
      "Bộ lọc thông thấp luôn đảm bảo tín hiệu sau lọc không bị méo dạng."
    ],
    ans: [2, 3],
    hint: "Nhiễu trắng tồn tại cả bên trong dải thông của bộ lọc, và bộ lọc thực tế có thể gây méo biên độ hoặc méo pha.",
    exp: "Hai phát biểu không chính xác là C và D: bộ lọc thông thấp <b>không thể</b> loại bỏ nhiễu nằm cùng băng thông tín hiệu và không đảm bảo mọi trường hợp sau lọc đều không bị méo dạng."
  },
  {
    id: "ch01_007",
    chapter: 1,
    topic: "Hệ thống truyền thông",
    source: "LectureNotes Câu 1.7 · Quiz 2025.1",
    type: "mc",
    q: "Mã Hamming (7,4) là một mã khối thêm vào 4 bit thông tin gốc 3 bit kiểm tra chẵn lẻ, giúp phát hiện và sửa được lỗi 1 bit trong quá trình truyền. Trong sơ đồ khối cơ bản của một hệ thống truyền thông, mã Hamming (7,4) có thể thuộc về khối nào?",
    svg: null,
    opts: [
      "Mã hóa nguồn.",
      "Mã hóa kênh.",
      "Giải mã nguồn.",
      "Giải mã kênh."
    ],
    ans: 1,
    hint: "Thêm bit dư thừa có cấu trúc để phát hiện và sửa lỗi truyền dẫn là nhiệm vụ của phía phát trước khi đưa lên kênh.",
    exp: "<b>Mã hóa kênh</b> (channel coding) thêm các bit dư thừa có cấu trúc (như Hamming, CRC, LDPC) nhằm phát hiện và sửa lỗi do nhiễu kênh gây ra. <i>(Lưu ý: việc kiểm tra và sửa lỗi ở phía thu tương ứng với khối Giải mã kênh.)</i>"
  },
  {
    id: "ch01_020",
    chapter: 1,
    topic: "Sóng vô tuyến truyền thông mặt đất",
    source: "LectureNotes Câu 1.8",
    type: "ms",
    q: "Sóng vô tuyến là các sóng điện từ với các bước sóng nằm trong dải từ 1 mm đến 100,000 km. Các sóng vô tuyến được chia làm 4 loại dựa trên tần số: sóng dài, sóng trung, sóng ngắn và sóng cực ngắn.<br><table style=\"width:100%;border-collapse:collapse;margin:8px 0;font-size:0.92em\"><thead><tr><th style=\"border:1px solid currentColor;padding:4px 8px;text-align:left\">Loại sóng</th><th style=\"border:1px solid currentColor;padding:4px 8px;text-align:left\">Bước sóng</th><th style=\"border:1px solid currentColor;padding:4px 8px;text-align:left\">Đặc điểm</th></tr></thead><tbody><tr><td style=\"border:1px solid currentColor;padding:4px 8px\">Sóng dài</td><td style=\"border:1px solid currentColor;padding:4px 8px\">≥ 1000 m</td><td style=\"border:1px solid currentColor;padding:4px 8px\">Có năng lượng thấp, bị các vật trên mặt đất hấp thụ mạnh nhưng nước lại hấp thụ ít.</td></tr><tr><td style=\"border:1px solid currentColor;padding:4px 8px\">Sóng trung</td><td style=\"border:1px solid currentColor;padding:4px 8px\">100 – 1000 m</td><td style=\"border:1px solid currentColor;padding:4px 8px\">Ban ngày bị tầng điện li hấp thụ mạnh, ban đêm bị tầng điện li phản xạ.</td></tr><tr><td style=\"border:1px solid currentColor;padding:4px 8px\">Sóng ngắn</td><td style=\"border:1px solid currentColor;padding:4px 8px\">10 – 100 m</td><td style=\"border:1px solid currentColor;padding:4px 8px\">Có năng lượng lớn, bị phản xạ nhiều lần giữa tầng điện li và mặt đất.</td></tr><tr><td style=\"border:1px solid currentColor;padding:4px 8px\">Sóng cực ngắn</td><td style=\"border:1px solid currentColor;padding:4px 8px\">1 – 10 m</td><td style=\"border:1px solid currentColor;padding:4px 8px\">Có năng lượng rất lớn, xuyên qua tầng điện li vào vũ trụ.</td></tr></tbody></table>Dựa vào bảng tính chất của các loại sóng vô tuyến trên, những loại sóng vô tuyến nào phù hợp với việc truyền thông, liên lạc trên mặt đất?",
    svg: null,
    opts: [
      "Sóng dài.",
      "Sóng trung.",
      "Sóng ngắn.",
      "Sóng cực ngắn."
    ],
    ans: [1, 2],
    hint: "Loại sóng nào phản xạ được ở tầng điện li để đi vòng theo độ cong Trái đất?",
    exp: "<b>Sóng trung</b> (đặc biệt ban đêm bị tầng điện li phản xạ) và <b>sóng ngắn</b> (phản xạ nhiều lần giữa tầng điện li và mặt đất) phù hợp liên lạc trên mặt đất. Sóng dài bị các vật trên mặt đất hấp thụ mạnh (chủ yếu dùng thông tin dưới nước), còn sóng cực ngắn xuyên qua tầng điện li nên dùng cho liên lạc vệ tinh/vũ trụ."
  },
  {
    id: "ch01_021",
    chapter: 1,
    topic: "Sai số lượng tử hóa cực đại",
    source: "LectureNotes Câu 1.9 · Quiz 2025.1",
    type: "mc",
    q: "Giả sử trong quá trình lượng tử hóa sử dụng $n$ bit, tín hiệu có giá trị nằm trong khoảng $[x_{\\min}, x_{\\max}]$ với $B = x_{\\max} - x_{\\min}$. Khi đó sai số lượng tử tối đa là",
    svg: null,
    opts: [
      "$\\dfrac{B}{2n}$",
      "$\\dfrac{B}{2^n}$",
      "$\\dfrac{B}{n^2}$",
      "$\\dfrac{B}{2^{n+1}}$"
    ],
    ans: 3,
    hint: "Bước lượng tử là $\\Delta = B / 2^n$, sai số tối đa bằng một nửa bước lượng tử.",
    exp: "Có $2^n$ mức lượng tử nên bước lượng tử là $\\Delta = \\dfrac{B}{2^n}$, và sai số lượng tử cực đại là $$e_{\\max} = \\frac{\\Delta}{2} = \\frac{B}{2^{n+1}}.$$"
  },
  {
    id: "ch01_023",
    chapter: 1,
    topic: "Khái niệm viễn thông",
    source: "LectureNotes Câu 1.10",
    type: "mc",
    q: "Khái niệm viễn thông (telecommunication) được hiểu là gì?",
    svg: null,
    opts: [
      "Quá trình truyền đạt và chia sẻ thông tin giữa các cá nhân nhằm đạt được sự thấu hiểu lẫn nhau.",
      "Quá trình chuyển dữ liệu thành trải nghiệm liền mạch trong mọi kịch bản số của đời sống hiện đại.",
      "Quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau thông qua các phương tiện kỹ thuật như sóng vô tuyến, cáp quang hoặc mạng Internet.",
      "Quá trình mã hóa và giải mã dữ liệu để tăng cường bảo mật lớp vật lý."
    ],
    ans: 2,
    hint: "Tiền tố “tele-” có nghĩa là ở khoảng cách xa.",
    exp: "<b>Viễn thông (telecommunication)</b> là quá trình truyền tải và trao đổi thông tin giữa hai hay nhiều điểm cách xa nhau nhờ các phương tiện kỹ thuật như sóng vô tuyến, cáp quang, cáp đồng hoặc mạng Internet."
  },
  {
    id: "ch01_008",
    chapter: 1,
    topic: "Số hóa & Hệ thống số",
    source: "LectureNotes Câu 1.11 · Quiz 2025.1",
    type: "mc",
    q: "Quá trình số hóa (digitization) để chuyển tín hiệu tương tự (analog) sang tín hiệu số (digital) bao gồm mấy bước chính?",
    svg: null,
    opts: [
      "Hai bước: Lấy mẫu và Mã hóa.",
      "Ba bước: Lấy mẫu, Lượng tử hóa và Mã hóa.",
      "Bốn bước: Thu thập, Tổ chức dữ liệu, Tóm tắt và Phân tích.",
      "Một bước: Lượng tử hóa."
    ],
    ans: 1,
    hint: "Sampling → Quantization → Encoding.",
    exp: "Quá trình số hóa gồm đúng 3 bước chính: <b>(1) Lấy mẫu</b> (rời rạc thời gian), <b>(2) Lượng tử hóa</b> (rời rạc biên độ), và <b>(3) Mã hóa</b> (gán chuỗi bit nhị phân)."
  },
  {
    id: "ch01_009",
    chapter: 1,
    topic: "Mã hóa nguồn & kênh",
    source: "LectureNotes Câu 1.12 · Quiz 2025.1",
    type: "mc",
    q: "Trong kiến trúc cơ bản của hệ thống truyền thông số, mục đích chính của khối “Mã hóa nguồn” (source coding) là gì?",
    svg: null,
    opts: [
      "Thêm vào các bit dư thừa để giúp phát hiện và sửa lỗi có thể xảy ra trong quá trình truyền tín hiệu qua kênh.",
      "Loại bỏ phần dư thừa (redundancy) để giảm thiểu số bit cần thiết để biểu diễn tín hiệu đã số hóa.",
      "Chuyển đổi tín hiệu từ dạng tương tự sang tín hiệu số.",
      "Phân tách tín hiệu thành các thành phần pha và vuông pha."
    ],
    ans: 1,
    hint: "Ví dụ thực tế của mã hóa nguồn là nén ảnh JPEG, âm thanh MP3, nén dữ liệu ZIP.",
    exp: "<b>Mã hóa nguồn</b> (nén dữ liệu) loại bỏ phần dư thừa thống kê để biểu diễn thông tin bằng ít bit nhất có thể, giúp tiết kiệm băng thông và dung lượng lưu trữ."
  },
  {
    id: "ch01_010",
    chapter: 1,
    topic: "Mã hóa nguồn & kênh",
    source: "LectureNotes Câu 1.13 · Quiz 2025.1",
    type: "mc",
    q: "Khối “Giải mã kênh” (channel decoding) ở phía thu có vai trò gì?",
    svg: null,
    opts: [
      "Khôi phục lại dữ liệu gốc từ dạng nén dữ liệu đầu ra ban đầu (Giải mã nguồn).",
      "Phát hiện và sửa lỗi trong tín hiệu thu được từ kênh bằng cách sử dụng các bit dư thừa.",
      "Tối đa hóa tỉ số tín hiệu so với nhiễu để cải thiện hiệu năng.",
      "Chuyển đổi các giá trị biên độ liên tục của tín hiệu máy thành các giá trị rời rạc."
    ],
    ans: 1,
    hint: "Đối xứng với khối Mã hóa kênh ở phía phát.",
    exp: "Khối <b>Giải mã kênh</b> kiểm tra và sử dụng các bit dư thừa do bộ mã hóa kênh thêm vào để phát hiện và sửa lỗi truyền dẫn trên kênh."
  },
  {
    id: "ch01_011",
    chapter: 1,
    topic: "Các thế hệ mạng di động",
    source: "LectureNotes Câu 1.14 · Quiz 2025.1",
    type: "mc",
    q: "Thế hệ mạng truyền thông di động nào là thế hệ đầu tiên chuyển từ việc sử dụng tín hiệu tương tự (analog) sang sử dụng tín hiệu kỹ thuật số (digital)?",
    svg: null,
    opts: [
      "1G.",
      "2G.",
      "3G.",
      "4G."
    ],
    ans: 1,
    hint: "Chuẩn GSM và tin nhắn SMS ra đời ở thế hệ nào?",
    exp: "<b>2G</b> (tiêu biểu là GSM) là thế hệ mạng di động đầu tiên chuyển sang truyền dẫn kỹ thuật số, hỗ trợ thoại số và tin nhắn SMS."
  },
  {
    id: "ch01_012",
    chapter: 1,
    topic: "Các thế hệ mạng di động",
    source: "LectureNotes Câu 1.15 · Quiz 2025.1",
    type: "mc",
    q: "Một trong những đặc trưng nổi bật của mạng 5G là gì?",
    svg: null,
    opts: [
      "Tốc độ tối đa lên tới 2.4 kbps, chỉ hỗ trợ tín hiệu tương tự.",
      "Là thế hệ mạng dựa trên hệ thống chuyển mạch kênh di động (GSM).",
      "Tốc độ truyền dữ liệu lên tới 10 Gbps và thời gian truyền lan (latency) là 1 ms.",
      "Cung cấp tốc độ lên tới 100 Mbps – 1 Gbps, nhưng kỳ nguyên xem video trực tuyến chất lượng cao."
    ],
    ans: 2,
    hint: "5G hướng tới 3 trụ cột: eMBB (băng rộng), URLLC (độ trễ siêu thấp cỡ 1 ms), mMTC (IoT mật độ lớn).",
    exp: "Mạng <b>5G</b> hướng tới tốc độ truyền dữ liệu đỉnh lên tới $10\\,\\text{Gbps}$ và độ trễ siêu thấp cỡ $1\\,\\text{ms}$. <i>(Lưu ý: giáo trình in nhầm “nhưng kỳ nguyên” ở phương án D; đây vốn mô tả mạng 4G LTE.)</i>"
  },
  {
    id: "ch01_004",
    chapter: 1,
    topic: "Truyền thông vệ tinh",
    source: "LectureNotes Câu 1.16 · Quiz 2025.1",
    type: "mc",
    q: "Trong truyền thông vệ tinh, loại vệ tinh nào hoạt động ở độ cao từ 200 đến 2.000 [km] và có đặc điểm độ trễ rất thấp (dưới 50 [ms])?",
    svg: null,
    opts: [
      "GEO (Geostationary Earth Orbit).",
      "MEO (Medium Earth Orbit).",
      "LEO (Low Earth Orbit).",
      "GPS (Global Positioning System)."
    ],
    ans: 2,
    hint: "Low Earth Orbit là quỹ đạo tầm thấp.",
    exp: "Vệ tinh <b>LEO</b> ($200\\text{–}2\\,000\\,\\text{km}$) có độ trễ rất thấp ($<50\\,\\text{ms}$), nhưng cần số lượng vệ tinh lớn (chòm sao) để phủ sóng liên tục. (Hệ thống định vị GPS thuộc quỹ đạo MEO.)"
  },
  {
    id: "ch01_014",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Câu 1.17 · Quiz 2025.1",
    type: "mc",
    q: "Cho hệ thống có băng thông $B = 20\\,[\\text{MHz}]$, tỉ số tín hiệu trên nhiễu $\\mathrm{SNR} = 30\\,[\\text{dB}]$. Tính dung lượng kênh?",
    svg: null,
    opts: [
      "199.345 [Mbps]",
      "99.084 [Mbps]",
      "99.084 [bps]",
      "199.345 [bps]"
    ],
    ans: 0,
    hint: "Đổi $\\mathrm{SNR} = 10^{30/10} = 1000$ (tuyến tính) rồi thay vào $C = B\\log_2(1 + \\mathrm{SNR})$.",
    exp: "Đổi sang tuyến tính: $\\mathrm{SNR} = 10^{30/10} = 1000$.<br>$$C = 20\\log_2(1 + 1000) = 20\\log_2(1001) \\approx 199.345\\,\\text{Mbps}$$<br>Vậy chọn phương án A."
  },
  {
    id: "ch01_016",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Câu 1.18 · Quiz 2025.1",
    type: "mc",
    q: "Một kênh truyền sử dụng băng thông $B = 10\\,\\text{MHz}$ với công suất tín hiệu truyền là $P = 100\\,\\text{mW}$, nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\,[\\text{W/Hz}]$. Tính dung lượng kênh theo công thức Shannon.",
    svg: null,
    opts: [
      "132.88 [Mbps]",
      "34.59 [Mbps]",
      "132.88 [bps]",
      "34.59 [bps]"
    ],
    ans: 1,
    hint: "Đừng quên nhân $N_0$ với băng thông $B = 10^7\\,\\text{Hz}$ ở mẫu số khi tính $\\mathrm{SNR} = P / (N_0 B)$.",
    exp: "Công suất nhiễu và SNR tuyến tính:<br>$$N = N_0 B = 10^{-9} \\times 10^7 = 0.01\\,\\text{W}, \\qquad \\mathrm{SNR} = \\frac{0.1}{0.01} = 10$$<br>Dung lượng kênh Shannon:<br>$$C = 10\\log_2(1 + 10) = 10\\log_2(11) \\approx 34.59\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_022",
    chapter: 1,
    topic: "Băng thông tối thiểu Shannon 5G",
    source: "LectureNotes Câu 1.19 · Quiz 2025.1",
    type: "mc",
    q: "Một sinh viên nghiên cứu mạng 5G với tốc độ truyền dữ liệu kỳ vọng là $1.5\\,[\\text{Gbps}]$. Giả sử $\\mathrm{SNR} = 35\\,[\\text{dB}]$, hãy tính băng thông tối thiểu cần thiết để đạt tốc độ này.",
    svg: null,
    opts: [
      "130 [Hz]",
      "291 [MHz]",
      "130 [MHz]",
      "291 [Hz]"
    ],
    ans: 2,
    hint: "Đổi $1.5\\,\\text{Gbps} = 1500\\,\\text{Mbps}$ và $\\mathrm{SNR} = 10^{35/10} \\approx 3162.28$.",
    exp: "Đổi sang tuyến tính: $\\mathrm{SNR} = 10^{35/10} \\approx 3162.28$.<br>$$B_{\\min} = \\frac{1500}{\\log_2(1 + 3162.28)} \\approx \\frac{1500}{11.627} \\approx 129.01\\,\\text{MHz} \\approx 130\\,\\text{MHz}$$<br><i>(Lưu ý: giáo trình gốc in nhầm nhãn “C.” hai lần cho cả hai phương án cuối thay vì C. và D.)</i>"
  },
  {
    id: "ch01_013",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Bài tập 1.1",
    type: "sa",
    q: "Cho hệ thống có băng thông $B = 10\\,\\text{MHz}$, tỷ số tín hiệu trên nhiễu $\\mathrm{SNR} = 15\\,\\text{dB}$. Tính dung lượng kênh Shannon $C$ (đơn vị Mbps)?",
    svg: null,
    ans: 50.28,
    tol: 0.01,
    unit: "Mbps",
    disp: "50.28 Mbps",
    hint: "Đổi $\\mathrm{SNR} = 10^{15/10} \\approx 31.6228$ trước khi thay vào $C = B\\log_2(1 + \\mathrm{SNR})$.",
    exp: "Đổi sang tuyến tính: $\\mathrm{SNR} = 10^{15/10} \\approx 31.6228$.<br>$$C = 10\\log_2(1 + 31.6228) = 10\\log_2(32.6228) \\approx 50.28\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_015",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Bài tập 1.2",
    type: "sa",
    q: "Một kênh truyền có băng thông $B = 5\\,\\text{MHz}$, công suất tín hiệu $P = 10\\,\\text{mW}$, nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\,\\text{W/Hz}$. Tính dung lượng kênh $C$ theo công thức Shannon (đơn vị Mbps)?",
    svg: null,
    ans: 7.92,
    tol: 0.015,
    unit: "Mbps",
    disp: "7.92 Mbps",
    hint: "Tính $\\mathrm{SNR} = \\dfrac{P}{N_0 B}$, nhớ đổi $B = 5\\times 10^6\\,\\text{Hz}$ và $P = 10^{-2}\\,\\text{W}$.",
    exp: "Công suất nhiễu trong băng thông $B$:<br>$$N = N_0 B = 10^{-9} \\times 5\\times 10^6 = 5\\times 10^{-3}\\,\\text{W}$$<br>Tỷ số SNR tuyến tính:<br>$$\\mathrm{SNR} = \\frac{10\\times 10^{-3}}{5\\times 10^{-3}} = 2$$<br>Dung lượng kênh Shannon:<br>$$C = 5\\log_2(1 + 2) = 5\\log_2(3) \\approx 7.92\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_018",
    chapter: 1,
    topic: "So sánh dung lượng kênh",
    source: "LectureNotes Bài tập 1.3",
    type: "mc",
    q: "So sánh dung lượng kênh Shannon của hai hệ thống truyền thông sau:<br>• <b>Hệ thống A</b>: băng thông $B = 20\\,\\text{MHz}$, $\\mathrm{SNR} = 10\\,\\text{dB}$.<br>• <b>Hệ thống B</b>: băng thông $B = 10\\,\\text{MHz}$, $\\mathrm{SNR} = 20\\,\\text{dB}$.<br>Kết luận nào đúng?",
    svg: null,
    opts: [
      "$C_A \\approx 69.19\\,\\text{Mbps} > C_B \\approx 66.58\\,\\text{Mbps}$ (A lớn hơn).",
      "$C_B \\approx 69.19\\,\\text{Mbps} > C_A \\approx 66.58\\,\\text{Mbps}$ (B lớn hơn).",
      "Hai hệ thống có dung lượng bằng nhau vì tích $B\\cdot\\mathrm{SNR}_{\\mathrm{dB}}$ bằng nhau.",
      "Hệ thống B gấp đôi dung lượng hệ thống A."
    ],
    ans: 0,
    hint: "Dung lượng tỷ lệ tuyến tính với $B$ nhưng chỉ tỷ lệ <i>logarit</i> với SNR!",
    exp: "Đổi SNR sang tuyến tính rồi tính dung lượng từng hệ thống:<br>$$C_A = 20\\log_2(1 + 10) = 20\\log_2(11) \\approx 69.19\\,\\text{Mbps}$$<br>$$C_B = 10\\log_2(1 + 100) = 10\\log_2(101) \\approx 66.58\\,\\text{Mbps}$$<br>Vậy <b>$C_A > C_B$</b>: tăng băng thông $B$ hiệu quả hơn tăng SNR theo cùng số lần."
  },
  {
    id: "ch01_017",
    chapter: 1,
    topic: "Băng thông tối thiểu Shannon",
    source: "LectureNotes Bài tập 1.4",
    type: "sa",
    q: "Một hệ thống 5G kỳ vọng đạt tốc độ dữ liệu $R = 1\\,\\text{Gbps}$ trên kênh có $\\mathrm{SNR} = 30\\,\\text{dB}$. Tính băng thông tối thiểu $B_{\\min}$ cần thiết theo định lý Shannon (đơn vị MHz)?",
    svg: null,
    ans: 100.33,
    tol: 0.01,
    unit: "MHz",
    disp: "100.33 MHz",
    hint: "Đổi $1\\,\\text{Gbps} = 1000\\,\\text{Mbps}$, $\\mathrm{SNR} = 1000$, rồi tính $B_{\\min} = R / \\log_2(1 + \\mathrm{SNR})$.",
    exp: "Đổi sang tuyến tính: $\\mathrm{SNR} = 10^{30/10} = 1000$.<br>$$B_{\\min} = \\frac{1000}{\\log_2(1001)} \\approx \\frac{1000}{9.9672} \\approx 100.33\\,\\text{MHz}$$"
  }
];
