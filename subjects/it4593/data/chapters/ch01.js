window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[1] = [
  {
    id: "ch01_001",
    chapter: 1,
    topic: "Khái niệm cơ bản",
    source: "LectureNotes Câu 1.1",
    type: "mc",
    q: "Tín hiệu rời rạc (discrete-time signal) là tín hiệu có đặc điểm nào?",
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
    source: "LectureNotes Câu 1.2",
    type: "ms",
    q: "Chọn tất cả lý do khiến hầu hết hệ thống truyền thông hiện đại ưu tiên sử dụng tín hiệu số thay vì tín hiệu tương tự:",
    svg: null,
    opts: [
      "Tín hiệu số dễ dàng xử lý và lưu trữ trên máy tính.",
      "Tín hiệu số có khả năng chống nhiễu cao hơn (có thể tái tạo tín hiệu).",
      "Tín hiệu số có khả năng chống nhiễu hoàn toàn (không bao giờ sai bit).",
      "Tín hiệu số luôn cần băng thông nhỏ hơn tín hiệu tương tự trong mọi trường hợp."
    ],
    ans: [0, 1],
    hint: "Cẩn thận với các từ tuyệt đối như “hoàn toàn” hoặc “luôn”.",
    exp: "Tín hiệu số dễ xử lý bằng phần cứng/phần mềm, dễ nén/mã hóa và chống nhiễu tốt nhờ bộ lặp tái tạo (regenerator). Tuy nhiên nó không thể chống nhiễu tuyệt đối 100% và thường đòi hỏi băng thông rộng hơn."
  },
  {
    id: "ch01_003",
    chapter: 1,
    topic: "Truyền thông vệ tinh",
    source: "LectureNotes Câu 1.3 & 1.16",
    type: "mc",
    q: "Trong các loại quỹ đạo vệ tinh dưới đây, vệ tinh nào có <b>độ trễ truyền lan cao nhất</b> (~250 ms một chiều)?",
    svg: null,
    opts: [
      "GEO (quỹ đạo địa tĩnh, độ cao $35\\,786\\,\\text{km}$).",
      "MEO (quỹ đạo tầm trung, độ cao $2\\,000\\text{–}20\\,000\\,\\text{km}$).",
      "LEO (quỹ đạo tầm thấp, độ cao $200\\text{–}2\\,000\\,\\text{km}$).",
      "Cả ba loại vệ tinh đều có độ trễ ngang nhau."
    ],
    ans: 0,
    hint: "Độ trễ truyền sóng tỷ lệ thuận với độ cao quỹ đạo vệ tinh.",
    exp: "Vệ tinh <b>GEO</b> bay ở độ cao lớn nhất ($35\\,786\\,\\text{km}$) nên độ trễ cao nhất (~250 ms). Chỉ cần tối thiểu 3 vệ tinh GEO để phủ sóng toàn cầu."
  },
  {
    id: "ch01_004",
    chapter: 1,
    topic: "Truyền thông vệ tinh",
    source: "LectureNotes Câu 1.16",
    type: "mc",
    q: "Loại vệ tinh nào hoạt động ở độ cao $200\\text{–}2\\,000\\,\\text{km}$, có độ trễ rất thấp ($<50\\,\\text{ms}$) và phù hợp với các ứng dụng thời gian thực (ví dụ Internet vệ tinh)?",
    svg: null,
    opts: [
      "GEO (Geostationary Earth Orbit).",
      "MEO (Medium Earth Orbit).",
      "LEO (Low Earth Orbit).",
      "GPS (Global Positioning System)."
    ],
    ans: 2,
    hint: "Low Earth Orbit là quỹ đạo tầm thấp.",
    exp: "Vệ tinh <b>LEO</b> ($200\\text{–}2\\,000\\,\\text{km}$) có độ trễ rất thấp ($<50\\,\\text{ms}$), nhưng cần số lượng vệ tinh lớn (chòm sao) để phủ sóng liên tục. (GPS thuộc MEO.)"
  },
  {
    id: "ch01_005",
    chapter: 1,
    topic: "Mạng không dây",
    source: "LectureNotes Câu 1.4",
    type: "mc",
    q: "Kỹ thuật trải phổ nào được sử dụng trong công nghệ truyền thông Bluetooth (băng tần $2.4\\,\\text{GHz}$, 79 kênh $\\times\\, 1\\,\\text{MHz}$)?",
    svg: null,
    opts: [
      "DSSS (Direct Sequence Spread Spectrum).",
      "FHSS (Frequency Hopping Spread Spectrum).",
      "OFDM (Orthogonal Frequency Division Multiplexing).",
      "CDMA (Code Division Multiple Access)."
    ],
    ans: 1,
    hint: "Bluetooth nhảy tần liên tục giữa 79 kênh $1\\,\\text{MHz}$ để tránh can nhiễu.",
    exp: "Bluetooth sử dụng kỹ thuật trải phổ nhảy tần <b>FHSS</b> (Frequency Hopping Spread Spectrum) trên băng tần ISM $2.4\\,\\text{GHz}$."
  },
  {
    id: "ch01_006",
    chapter: 1,
    topic: "Số hóa & Lượng tử hóa",
    source: "LectureNotes Câu 1.5",
    type: "mc",
    q: "Phát biểu nào sau đây về quá trình lượng tử hóa (quantization) là <b>KHÔNG chính xác</b>?",
    svg: null,
    opts: [
      "Lượng tử hóa biến tín hiệu biên độ liên tục thành tín hiệu biên độ rời rạc với số mức hữu hạn.",
      "Giảm kích thước bước lượng tử sẽ làm giảm sai số lượng tử trung bình.",
      "Khi số bit lượng tử hóa tăng, tỷ số tín hiệu trên nhiễu lượng tử (SQNR) cũng tăng.",
      "Khi số mức lượng tử giảm, độ chính xác biểu diễn tăng do nhiễu lượng tử giảm."
    ],
    ans: 3,
    hint: "Số mức lượng tử giảm thì bước lượng tử $\\Delta = B / 2^n$ tăng hay giảm?",
    exp: "Phát biểu D sai: khi số mức lượng tử giảm, bước lượng tử $\\Delta$ <b>tăng lên</b> khiến sai số lượng tử tăng và độ chính xác biểu diễn <b>giảm xuống</b>."
  },
  {
    id: "ch01_007",
    chapter: 1,
    topic: "Hệ thống truyền thông",
    source: "LectureNotes Câu 1.7",
    type: "mc",
    q: "Mã Hamming $(7,4)$ thêm vào 4 bit thông tin gốc 3 bit kiểm tra chẵn lẻ để phát hiện và sửa lỗi 1 bit. Trong sơ đồ khối hệ thống truyền thông, mã Hamming $(7,4)$ thuộc khối nào?",
    svg: null,
    opts: ["Mã hóa nguồn (Source coding).", "Mã hóa kênh (Channel coding).", "Giải mã nguồn (Source decoding).", "Giải mã kênh (Channel decoding)."],
    ans: 1,
    hint: "Thêm bit dư thừa để phát hiện/sửa lỗi là nhiệm vụ của phía phát trước khi truyền qua kênh.",
    exp: "<b>Mã hóa kênh</b> thêm các bit dư thừa có cấu trúc (như Hamming, CRC, LDPC) nhằm phát hiện và sửa lỗi do nhiễu kênh gây ra."
  },
  {
    id: "ch01_008",
    chapter: 1,
    topic: "Số hóa & Hệ thống số",
    source: "LectureNotes Câu 1.10 & 1.11",
    type: "mc",
    q: "Quá trình số hóa (digitization) để chuyển tín hiệu tương tự sang tín hiệu số bao gồm mấy bước chính và theo thứ tự nào?",
    svg: null,
    opts: [
      "Hai bước: Lấy mẫu và Mã hóa.",
      "Ba bước: Lấy mẫu, Lượng tử hóa và Mã hóa.",
      "Bốn bước: Thu thập, Tổ chức, Tóm tắt và Phân tích.",
      "Một bước duy nhất: Lượng tử hóa."
    ],
    ans: 1,
    hint: "Sampling → Quantization → Encoding.",
    exp: "Quá trình số hóa gồm đúng 3 bước: <b>(1) Lấy mẫu</b> (rời rạc thời gian), <b>(2) Lượng tử hóa</b> (rời rạc biên độ), và <b>(3) Mã hóa</b> (gán chuỗi bit nhị phân)."
  },
  {
    id: "ch01_009",
    chapter: 1,
    topic: "Mã hóa nguồn & kênh",
    source: "LectureNotes Câu 1.12",
    type: "mc",
    q: "Trong kiến trúc cơ bản của hệ thống truyền thông số, mục đích chính của khối <b>Mã hóa nguồn</b> (source coding) là gì?",
    svg: null,
    opts: [
      "Thêm các bit dư thừa để phát hiện và sửa lỗi khi truyền qua kênh.",
      "Loại bỏ phần dư thừa (redundancy) để giảm số bit cần thiết biểu diễn dữ liệu.",
      "Chuyển đổi tín hiệu từ dạng tương tự sang tín hiệu số.",
      "Phân tách tín hiệu thành thành phần cùng pha và vuông pha."
    ],
    ans: 1,
    hint: "Ví dụ thực tế của mã hóa nguồn là nén ảnh JPEG, âm thanh MP3, nén dữ liệu ZIP.",
    exp: "<b>Mã hóa nguồn</b> (nén dữ liệu) loại bỏ phần dư thừa thống kê để biểu diễn thông tin bằng ít bit nhất có thể, giúp tiết kiệm băng thông và dung lượng lưu trữ."
  },
  {
    id: "ch01_010",
    chapter: 1,
    topic: "Mã hóa nguồn & kênh",
    source: "LectureNotes Câu 1.13",
    type: "mc",
    q: "Khối <b>Giải mã kênh</b> (channel decoding) ở phía thu có vai trò gì?",
    svg: null,
    opts: [
      "Khôi phục lại dữ liệu gốc từ dạng đã nén.",
      "Phát hiện và sửa lỗi trong chuỗi bit thu được dựa vào các bit dư thừa.",
      "Tối đa hóa tỷ số SNR tại đầu ra bộ lọc.",
      "Chuyển đổi biên độ liên tục thành rời rạc."
    ],
    ans: 1,
    hint: "Đối xứng với khối Mã hóa kênh ở phía phát.",
    exp: "Khối <b>Giải mã kênh</b> kiểm tra và sử dụng các bit dư thừa do bộ mã hóa kênh thêm vào để phát hiện/sửa lỗi truyền dẫn."
  },
  {
    id: "ch01_011",
    chapter: 1,
    topic: "Các thế hệ mạng di động",
    source: "LectureNotes Câu 1.14",
    type: "mc",
    q: "Thế hệ mạng truyền thông di động nào là thế hệ đầu tiên chuyển từ công nghệ tương tự (analog) sang kỹ thuật số (digital)?",
    svg: null,
    opts: ["1G.", "2G.", "3G.", "4G."],
    ans: 1,
    hint: "Chuẩn GSM và tin nhắn SMS ra đời ở thế hệ nào?",
    exp: "<b>2G</b> (tiêu biểu là GSM) là thế hệ mạng di động đầu tiên chuyển sang truyền dẫn kỹ thuật số, hỗ trợ thoại số và tin nhắn SMS."
  },
  {
    id: "ch01_012",
    chapter: 1,
    topic: "Các thế hệ mạng di động",
    source: "LectureNotes Câu 1.15",
    type: "mc",
    q: "Một trong những đặc trưng mục tiêu nổi bật của mạng di động <b>5G</b> là gì?",
    svg: null,
    opts: [
      "Tốc độ tối đa $2.4\\,\\text{kbps}$, chỉ hỗ trợ thoại analog.",
      "Dựa trên chuyển mạch kênh truyền thống (GSM).",
      "Tốc độ truyền dữ liệu đỉnh lên tới $10\\,\\text{Gbps}$ và độ trễ siêu thấp (cỡ $1\\,\\text{ms}$).",
      "Chỉ dùng cho phát thanh vô tuyến sóng dài."
    ],
    ans: 2,
    hint: "5G hướng tới 3 trụ cột: eMBB (băng rộng), URLLC (độ trễ siêu thấp), mMTC (IoT mật độ lớn).",
    exp: "Mạng <b>5G</b> hướng tới tốc độ đỉnh cỡ $10\\,\\text{Gbps}$ và độ trễ lớp vô tuyến tới $\\approx 1\\,\\text{ms}$."
  },
  {
    id: "ch01_013",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Bài tập 1.1",
    type: "sa",
    q: "Cho hệ thống có băng thông $B = 10\\,\\text{MHz}$, tỷ số tín hiệu trên nhiễu $\\mathrm{SNR} = 15\\,\\text{dB}$. Tính dung lượng kênh Shannon $C$?",
    svg: null,
    ans: 50.28,
    tol: 0.01,
    unit: "Mbps",
    disp: "50.28 Mbps",
    hint: "Đổi $\\mathrm{SNR} = 10^{15/10} \\approx 31.6228$ trước khi thay vào $C = B\\log_2(1 + \\mathrm{SNR})$.",
    exp: "Đổi sang tuyến tính: $\\mathrm{SNR} = 10^{15/10} \\approx 31.6228$.<br>$$C = 10\\log_2(1 + 31.6228) = 10\\log_2(32.6228) \\approx 50.28\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_014",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Câu 1.17",
    type: "sa",
    q: "Cho hệ thống có băng thông $B = 20\\,\\text{MHz}$, tỷ số $\\mathrm{SNR} = 30\\,\\text{dB}$. Tính dung lượng kênh $C$?",
    svg: null,
    ans: 199.34,
    tol: 0.01,
    unit: "Mbps",
    disp: "199.34 Mbps",
    hint: "$30\\,\\text{dB} = 10^3 = 1000$ (tuyến tính).",
    exp: "$\\mathrm{SNR} = 10^{30/10} = 1000$.<br>$$C = 20\\log_2(1001) \\approx 20 \\times 9.9672 \\approx 199.34\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_015",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Bài tập 1.2",
    type: "sa",
    q: "Một kênh truyền có băng thông $B = 5\\,\\text{MHz}$, công suất tín hiệu $P = 10\\,\\text{mW}$, nhiễu trắng có mật độ phổ công suất $N_0 = 10^{-9}\\,\\text{W/Hz}$. Tính dung lượng kênh $C$?",
    svg: null,
    ans: 7.92,
    tol: 0.015,
    unit: "Mbps",
    disp: "7.92 Mbps",
    hint: "Tính $\\mathrm{SNR} = \\dfrac{P}{N_0 B}$, nhớ đổi $B = 5\\times 10^6\\,\\text{Hz}$ và $P = 10^{-2}\\,\\text{W}$.",
    exp: "Công suất nhiễu: $N = N_0 B = 10^{-9} \\times 5\\times 10^6 = 5\\times 10^{-3}\\,\\text{W}$.<br>$\\mathrm{SNR} = \\dfrac{10\\times 10^{-3}}{5\\times 10^{-3}} = 2$.<br>$$C = 5\\log_2(1 + 2) = 5\\log_2(3) \\approx 7.92\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_016",
    chapter: 1,
    topic: "Dung lượng kênh Shannon",
    source: "LectureNotes Câu 1.18",
    type: "mc",
    q: "Một kênh truyền có $B = 10\\,\\text{MHz}$, công suất phát $P = 100\\,\\text{mW}$, mật độ phổ nhiễu $N_0 = 10^{-9}\\,\\text{W/Hz}$. Dung lượng kênh Shannon là:",
    svg: null,
    opts: ["$132.88\\,\\text{Mbps}$", "$34.59\\,\\text{Mbps}$", "$132.88\\,\\text{bps}$", "$34.59\\,\\text{bps}$"],
    ans: 1,
    hint: "Đừng quên nhân $N_0$ với băng thông $B = 10^7\\,\\text{Hz}$ ở mẫu số!",
    exp: "Tỷ số SNR: $\\mathrm{SNR} = \\dfrac{0.1}{10^{-9}\\cdot 10^7} = \\dfrac{0.1}{0.01} = 10$.<br>$$C = 10\\log_2(1 + 10) = 10\\log_2(11) \\approx 34.59\\,\\text{Mbps}$$"
  },
  {
    id: "ch01_017",
    chapter: 1,
    topic: "Băng thông tối thiểu Shannon",
    source: "LectureNotes Bài tập 1.4",
    type: "sa",
    q: "Một hệ thống 5G kỳ vọng đạt tốc độ dữ liệu $R = 1\\,\\text{Gbps}$ trên kênh có $\\mathrm{SNR} = 30\\,\\text{dB}$. Tính băng thông tối thiểu $B_{\\min}$ cần thiết theo Shannon?",
    svg: null,
    ans: 100.33,
    tol: 0.01,
    unit: "MHz",
    disp: "100.33 MHz",
    hint: "Đổi $1\\,\\text{Gbps} = 1000\\,\\text{Mbps}$, $\\mathrm{SNR} = 1000$, rồi tính $B_{\\min} = R / \\log_2(1 + \\mathrm{SNR})$.",
    exp: "$\\mathrm{SNR} = 10^{30/10} = 1000$.<br>$$B_{\\min} = \\frac{1000}{\\log_2(1001)} \\approx \\frac{1000}{9.9672} \\approx 100.33\\,\\text{MHz}$$"
  },
  {
    id: "ch01_018",
    chapter: 1,
    topic: "So sánh dung lượng kênh",
    source: "LectureNotes Bài tập 1.3",
    type: "mc",
    q: "So sánh hai hệ thống sau:<br>• <b>Hệ thống A</b>: $B = 20\\,\\text{MHz}$, $\\mathrm{SNR} = 10\\,\\text{dB}$.<br>• <b>Hệ thống B</b>: $B = 10\\,\\text{MHz}$, $\\mathrm{SNR} = 20\\,\\text{dB}$.<br>Kết luận nào đúng?",
    svg: null,
    opts: [
      "$C_A \\approx 69.19\\,\\text{Mbps} > C_B \\approx 66.58\\,\\text{Mbps}$ (A lớn hơn).",
      "$C_B \\approx 69.19\\,\\text{Mbps} > C_A \\approx 66.58\\,\\text{Mbps}$ (B lớn hơn).",
      "Hai hệ thống có dung lượng bằng nhau vì tích $B\\cdot\\mathrm{SNR}_{\\mathrm{dB}}$ bằng nhau.",
      "Hệ thống B gấp đôi dung lượng hệ thống A."
    ],
    ans: 0,
    hint: "Dung lượng tỷ lệ tuyến tính với $B$ nhưng chỉ tỷ lệ <i>logarit</i> với SNR!",
    exp: "$C_A = 20\\log_2(1 + 10) = 20\\log_2(11) \\approx 69.19\\,\\text{Mbps}$.<br>$C_B = 10\\log_2(1 + 100) = 10\\log_2(101) \\approx 66.58\\,\\text{Mbps}$.<br>Vậy <b>$C_A > C_B$</b>: tăng băng thông $B$ hiệu quả hơn tăng SNR theo cùng số lần."
  },
  {
    id: "ch01_019",
    chapter: 1,
    topic: "Bộ lọc thông thấp & Tái tạo tín hiệu",
    source: "LectureNotes Câu 1.6",
    type: "ms",
    q: "Trước khi truyền/tái tạo tín hiệu, người ta dùng bộ lọc thông thấp để loại bỏ thành phần tần số cao không cần thiết. Chọn tất cả các phát biểu <b>KHÔNG chính xác</b>:",
    svg: null,
    opts: [
      "Khi lấy mẫu thỏa mãn định lý Shannon–Nyquist, bộ lọc thông thấp có thể dùng để tái tạo lại tín hiệu gốc.",
      "Bộ lọc thông thấp giúp loại bỏ thành phần tần số ngoài dải quan tâm, tránh lãng phí băng thông.",
      "Bộ lọc thông thấp có thể loại bỏ hoàn toàn mọi thành phần nhiễu trong tín hiệu.",
      "Bộ lọc thông thấp luôn đảm bảo tín hiệu sau lọc không bao giờ bị méo dạng."
    ],
    ans: [2, 3],
    hint: "Nhiễu trắng tồn tại cả BÊN TRONG dải thông của bộ lọc, và bộ lọc thực tế có thể gây méo pha/biên độ.",
    exp: "Hai phát biểu sai là C và D: bộ lọc thông thấp <b>không thể</b> loại bỏ nhiễu nằm cùng băng thông tín hiệu và không đảm bảo mọi trường hợp đều không méo dạng."
  },
  {
    id: "ch01_020",
    chapter: 1,
    topic: "Sóng vô tuyến truyền thông mặt đất",
    source: "LectureNotes Câu 1.8",
    type: "ms",
    q: "Dựa vào đặc tính tầng điện li của 4 loại sóng vô tuyến: sóng dài ($\\ge 1000\\,\\text{m}$, mặt đất hấp thụ mạnh), sóng trung ($100\\text{–}1000\\,\\text{m}$, phản xạ tầng điện li ban đêm), sóng ngắn ($10\\text{–}100\\,\\text{m}$, phản xạ nhiều lần giữa tầng điện li và mặt đất), sóng cực ngắn ($1\\text{–}10\\,\\text{m}$, xuyên qua tầng điện li vào vũ trụ). Những loại sóng nào phù hợp với truyền thông <b>liên lạc xa trên mặt đất</b>?",
    svg: null,
    opts: ["Sóng dài.", "Sóng trung.", "Sóng ngắn.", "Sóng cực ngắn."],
    ans: [1, 2],
    hint: "Loại sóng nào phản xạ được ở tầng điện li để đi vòng theo độ cong Trái đất?",
    exp: "<b>Sóng trung</b> (đặc biệt ban đêm) và <b>sóng ngắn</b> (phản xạ nhiều lần giữa tầng điện li và mặt đất) phù hợp liên lạc trên mặt đất. Sóng cực ngắn xuyên qua tầng điện li nên dùng cho thông tin vệ tinh/vũ trụ."
  },
  {
    id: "ch01_021",
    chapter: 1,
    topic: "Sai số lượng tử hóa cực đại",
    source: "LectureNotes Câu 1.9",
    type: "mc",
    q: "Trong quá trình lượng tử hóa đều sử dụng $n$ bit cho tín hiệu nằm trong khoảng $[x_{\\min}, x_{\\max}]$ với dải động $B = x_{\\max} - x_{\\min}$, sai số lượng tử tối đa là:",
    svg: null,
    opts: [
      "$\\dfrac{B}{2n}$",
      "$\\dfrac{B}{2^n}$",
      "$\\dfrac{B}{n^2}$",
      "$\\dfrac{B}{2^{n+1}}$"
    ],
    ans: 3,
    hint: "Bước lượng tử là $\\Delta = B / 2^n$, sai số tối đa bằng một nửa bước lượng tử.",
    exp: "Có $2^n$ mức lượng tử nên $\\Delta = \\dfrac{B}{2^n}$ và sai số lượng tử cực đại là $e_{\\max} = \\dfrac{\\Delta}{2} = \\dfrac{B}{2^{n+1}}$."
  },
  {
    id: "ch01_022",
    chapter: 1,
    topic: "Băng thông tối thiểu Shannon 5G",
    source: "LectureNotes Câu 1.19",
    type: "sa",
    q: "Một mạng 5G kỳ vọng tốc độ dữ liệu $R = 1.5\\,\\text{Gbps}$ trên kênh có $\\mathrm{SNR} = 35\\,\\text{dB}$. Tính băng thông tối thiểu $B_{\\min}$ cần thiết theo định lý Shannon?",
    svg: null,
    ans: 129.01,
    tol: 0.015,
    unit: "MHz",
    disp: "129.01 MHz (≈ 130 MHz)",
    hint: "Đổi $1.5\\,\\text{Gbps} = 1500\\,\\text{Mbps}$ và $\\mathrm{SNR} = 10^{35/10} \\approx 3162.28$.",
    exp: "$\\mathrm{SNR} = 10^{35/10} \\approx 3162.28$.<br>$$B_{\\min} = \\frac{1500}{\\log_2(1 + 3162.28)} \\approx \\frac{1500}{11.627} \\approx 129.01\\,\\text{MHz}$$"
  }
];
