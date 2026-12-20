window.IT4593 = window.IT4593 || {};

window.IT4593.THEORY_QUIZ = [
  // ---------- Chương 1 (6 câu) ----------
  {
    id: "th01_001", chapter: 1, topic: "Khái niệm viễn thông", source: "Slide Lec01 & LectureNotes Ch.1", type: "mc",
    q: "Thuật ngữ <b>viễn thông (telecommunication)</b> được định nghĩa chính xác nhất là:",
    svg: null,
    opts: [
      "Quá trình xử lý dữ liệu nội bộ trong một máy tính đơn lẻ.",
      "Quá trình truyền tải và trao đổi thông tin giữa các điểm cách xa nhau qua phương tiện kỹ thuật (sóng vô tuyến, cáp quang, Internet...).",
      "Quá trình nén ảnh và video để lưu trữ trên ổ cứng.",
      "Quá trình chuyển tín hiệu số sang tín hiệu tương tự tại loa."
    ],
    ans: 1,
    hint: "Tiền tố “tele” có nghĩa là “xa”.",
    exp: "Viễn thông kết hợp hai yếu tố <b>khoảng cách</b> và <b>giao tiếp</b>: trao đổi thông tin từ xa thông qua môi trường/phương tiện kỹ thuật."
  },
  {
    id: "th01_002", chapter: 1, topic: "Thông số quan trọng của ADC", source: "Slide Lec01 (tr.12)", type: "ms",
    q: "Theo slide bài giảng Lec01, những thông số nào là thông số quan trọng của bộ chuyển đổi tương tự sang số (<b>ADC</b>)?",
    svg: null,
    opts: [
      "Độ phân giải (resolution).",
      "Thời gian chuyển đổi (conversion time).",
      "Tần số lấy mẫu (sampling frequency) và sai số lượng tử hóa.",
      "Góc pha của sóng mang cao tần."
    ],
    ans: [0, 1, 2],
    hint: "ADC chưa thực hiện khâu điều chế sóng mang.",
    exp: "Slide Lec01 liệt kê 4 thông số cốt lõi của ADC: độ phân giải, thời gian chuyển đổi, tần số lấy mẫu và lỗi lượng tử hóa."
  },
  {
    id: "th01_003", chapter: 1, topic: "Mã hóa nguồn vs Mã hóa kênh", source: "LectureNotes Ch.1", type: "mc",
    q: "Điểm khác biệt cốt lõi giữa <b>Mã hóa nguồn</b> và <b>Mã hóa kênh</b> là gì?",
    svg: null,
    opts: [
      "Mã hóa nguồn loại bỏ dư thừa để nén; mã hóa kênh thêm bit dư thừa để phát hiện/sửa lỗi.",
      "Mã hóa nguồn thêm bit dư thừa để chống lỗi; mã hóa kênh nén dữ liệu.",
      "Cả hai khối đều có cùng mục đích làm giảm số bit truyền.",
      "Mã hóa kênh chỉ nằm ở phía thu, không có ở phía phát."
    ],
    ans: 0,
    hint: "MP3/JPEG là mã hóa nguồn; Hamming/CRC là mã hóa kênh.",
    exp: "Mã hóa nguồn nén dữ liệu (loại bỏ dư thừa), còn mã hóa kênh bổ sung bit kiểm tra có cấu trúc để chống lại tạp âm trên kênh truyền."
  },
  {
    id: "th01_004", chapter: 1, topic: "Giới hạn Shannon", source: "LectureNotes Ch.1", type: "mc",
    q: "Theo định lý dung lượng kênh Shannon $C = B\\log_2(1 + \\mathrm{SNR})$, nhận định lý thuyết nào sau đây <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Nếu tăng băng thông $B \\to \\infty$ (với công suất $P$ hữu hạn), dung lượng $C$ tăng lên vô hạn.",
      "Nếu tăng băng thông $B \\to \\infty$ (với công suất $P$ hữu hạn), dung lượng $C$ tiến về giới hạn hữu hạn $\\approx 1.44\\,\\frac{P}{N_0}$.",
      "Dung lượng $C$ giảm khi tăng tỷ số $\\mathrm{SNR}$.",
      "Tăng SNR thêm 2 lần luôn giúp tăng gấp đôi dung lượng $C$."
    ],
    ans: 1,
    hint: "Khi $B \\to \\infty$, công suất nhiễu $N_0 B$ cũng tăng lên vô hạn nên $\\mathrm{SNR} \\to 0$.",
    exp: "Khi $B \\to \\infty$, dùng xấp xỉ $\\log_2(1+x) \\approx x\\log_2 e$ ta được $C \\to \\frac{P}{N_0}\\log_2 e \\approx 1.44\\frac{P}{N_0}$ (giới hạn bởi công suất phát)."
  },
  {
    id: "th01_005", chapter: 1, topic: "Các thế hệ di động 1G–5G", source: "LectureNotes Ch.1", type: "ms",
    q: "Chọn tất cả các ghép cặp <b>ĐÚNG</b> về công nghệ các thế hệ mạng di động:",
    svg: null,
    opts: [
      "1G: thoại tương tự (analog), FDMA.",
      "2G: lần đầu chuyển sang số hóa (GSM, SMS).",
      "4G: kiến trúc toàn IP dựa trên OFDMA (LTE).",
      "3G: chỉ hỗ trợ truyền bản tin thoại analog."
    ],
    ans: [0, 1, 2],
    hint: "3G bắt đầu hỗ trợ truyền dữ liệu băng rộng di động (WCDMA/CDMA2000).",
    exp: "1G (analog) → 2G (GSM số hóa, SMS) → 3G (CDMA băng rộng) → 4G (LTE/OFDMA toàn IP) → 5G (đỉnh ~10 Gbps, trễ ~1 ms)."
  },
  {
    id: "th01_006", chapter: 1, topic: "Truyền thông vệ tinh", source: "LectureNotes Ch.1", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về 3 quỹ đạo vệ tinh GEO, MEO, LEO:",
    svg: null,
    opts: [
      "Chỉ cần tối thiểu 3 vệ tinh GEO để phủ sóng gần như toàn cầu.",
      "Vệ tinh MEO (2,000–20,000 km) thường dùng cho các hệ thống định vị như GPS.",
      "Vệ tinh LEO có độ trễ thấp nhất (&lt;50 ms) nhưng đòi hỏi số lượng vệ tinh rất lớn.",
      "Vệ tinh LEO đứng yên cố định tại một điểm trên đường xích đạo."
    ],
    ans: [0, 1, 2],
    hint: "Quỹ đạo địa tĩnh đứng yên so với Trái đất là GEO.",
    exp: "Chỉ vệ tinh GEO (35,786 km) mới đứng yên tương đối so với Trái đất; LEO bay rất nhanh quanh Trái đất nên cần cả chòm sao vệ tinh."
  },

  // ---------- Chương 2 (6 câu) ----------
  {
    id: "th02_001", chapter: 2, topic: "Lượng tử hóa", source: "Slide Lec02 (tr.11)", type: "mc",
    q: "Theo slide bài giảng Lec02, nhận định nào <b>ĐÚNG</b> về bước lượng tử hóa khi chuyển tín hiệu tương tự sang số?",
    svg: null,
    opts: [
      "Lượng tử hóa là quá trình hoàn toàn thuận nghịch, không mất mát thông tin.",
      "Lượng tử hóa là quá trình gây mất mát thông tin (mỗi mẫu được đưa về mức gần nhất).",
      "Lượng tử hóa chỉ rời rạc hóa trục thời gian.",
      "Số mức lượng tử càng nhỏ thì độ chính xác càng cao."
    ],
    ans: 1,
    hint: "Một khoảng liên tục biên độ bị ánh xạ về 1 giá trị đại diện duy nhất.",
    exp: "Do nhiều giá trị biên độ thực khác nhau bị làm tròn về cùng một mức rời rạc, lượng tử hóa là quá trình <b>gây mất mát thông tin</b>."
  },
  {
    id: "th02_002", chapter: 2, topic: "Phân biệt rời rạc vs số", source: "Slide Lec02 (tr.8–11)", type: "mc",
    q: "Tín hiệu đã <b>lấy mẫu</b> (thời gian rời rạc) nhưng <b>chưa lượng tử hóa</b> (biên độ vẫn liên tục) là loại tín hiệu nào?",
    svg: null,
    opts: [
      "Tín hiệu thời gian rời rạc, biên độ tương tự.",
      "Tín hiệu thời gian liên tục, biên độ số.",
      "Tín hiệu số hoàn chỉnh.",
      "Tín hiệu tuần hoàn bắt buộc."
    ],
    ans: 0,
    hint: "Phân biệt trục thời gian (rời rạc/liên tục) và trục biên độ (số/tương tự).",
    exp: "Lấy mẫu rời rạc hóa thời gian; lượng tử hóa mới rời rạc hóa biên độ để tạo tín hiệu số."
  },
  {
    id: "th02_003", chapter: 2, topic: "Năng lượng vs Công suất", source: "Slide Lec02 (tr.14–15)", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về tín hiệu năng lượng và tín hiệu công suất:",
    svg: null,
    opts: [
      "Điều kiện cần để tín hiệu có năng lượng hữu hạn là biên độ phải suy giảm về $0$ khi $|t| \\to \\infty$.",
      "Nếu $0 < E_g < \\infty$ thì công suất trung bình luôn bằng $P_g = 0$.",
      "Không tồn tại tín hiệu nào vừa là tín hiệu năng lượng vừa là tín hiệu công suất.",
      "Mọi tín hiệu liên tục đều là tín hiệu năng lượng hoặc tín hiệu công suất."
    ],
    ans: [0, 1, 2],
    hint: "Xét tín hiệu $x(t) = t$ (cả $E = \\infty$ lẫn $P = \\infty$!).",
    exp: "Câu D sai vì tồn tại tín hiệu (như $x(t) = t$ hoặc $e^t u(t)$) có cả năng lượng và công suất đều bằng $\\infty$, không thuộc loại nào trong hai loại trên."
  },
  {
    id: "th02_004", chapter: 2, topic: "Phép biến đổi thời gian", source: "Slide Lec02 (tr.20–22)", type: "ms",
    q: "Cho tín hiệu $x(t)$. Chọn tất cả các nhận định <b>ĐÚNG</b> về các phép biến đổi thời gian:",
    svg: null,
    opts: [
      "$y(t) = x(t - T)$ với $T > 0$ là phiên bản trễ (dịch sang phải).",
      "$y(t) = x(kt)$ với $k > 1$ là phiên bản nén theo trục thời gian.",
      "$y(t) = x(-t)$ là phép đảo ngược (lật) qua trục tung.",
      "$y(t) = x(2t)$ làm năng lượng tín hiệu tăng gấp đôi so với $x(t)$."
    ],
    ans: [0, 1, 2],
    hint: "Nén thời gian $k = 2$ làm năng lượng bị chia cho $2$: $E_y = E_x / 2$.",
    exp: "Khi nén thời gian $k$ lần ($|k| > 1$), diện tích dưới đường $|x(kt)|^2$ giảm đi $|k|$ lần nên $E_y = E_x / |k|$."
  },
  {
    id: "th02_005", chapter: 2, topic: "Tất định vs Ngẫu nhiên", source: "Slide Lec02 (tr.19)", type: "mc",
    q: "Nếu cộng thêm nhiễu trắng $n(t)$ vào tín hiệu hình sin tất định $x(t) = \\cos(2\\pi t)$ tạo thành $y(t) = \\cos(2\\pi t) + n(t)$, thì $y(t)$ là:",
    svg: null,
    opts: [
      "Vẫn là tín hiệu tất định vì có $\\cos(2\\pi t)$.",
      "Tín hiệu ngẫu nhiên (chỉ mô tả được bằng các đặc trưng thống kê).",
      "Tín hiệu năng lượng.",
      "Tín hiệu tuần hoàn hoàn toàn."
    ],
    ans: 1,
    hint: "Giá trị tại mỗi thời điểm $t$ không còn dự đoán chính xác được do có $n(t)$.",
    exp: "Tổng của một tín hiệu tất định với một tín hiệu ngẫu nhiên là một <b>tín hiệu ngẫu nhiên</b>."
  },
  {
    id: "th02_006", chapter: 2, topic: "Phép tự tương quan & tương quan chéo", source: "Slide Lec02 (tr.6)", type: "mc",
    q: "Phát biểu nào <b>ĐÚNG</b> về hàm tự tương quan của tín hiệu thực $f(t)$ tại độ lệch thời gian $\\tau$?",
    svg: null,
    opts: [
      "$R_f(\\tau) = \\int_{-\\infty}^{\\infty} f(t)f(t + \\tau)\\,dt$, và đạt cực đại tại $\\tau = 0$ (bằng năng lượng $E_f$).",
      "Hàm tự tương quan luôn bằng $0$ với mọi $\\tau$.",
      "Hàm tự tương quan luôn đạt cực tiểu tại $\\tau = 0$.",
      "Hàm tự tương quan chỉ tính được cho tín hiệu nhị phân."
    ],
    ans: 0,
    hint: "Tại $\\tau = 0$, tín hiệu trùng khít hoàn toàn với chính nó.",
    exp: "Tại $\\tau = 0$, $R_f(0) = \\int |f(t)|^2 dt = E_f$, là giá trị cực đại theo bất đẳng thức Cauchy–Schwarz."
  },

  // ---------- Chương 3 (6 câu) ----------
  {
    id: "th03_001", chapter: 3, topic: "Khái niệm hệ thống truyền thông số", source: "Slide Lec03 (tr.5–6)", type: "mc",
    q: "Đặc trưng cơ bản nhất của một hệ thống truyền thông kỹ thuật số là:",
    svg: null,
    opts: [
      "Truyền các chuỗi ký hiệu thuộc một bảng chữ cái rời rạc (thường là $\\{0, 1\\}$).",
      "Luôn truyền điện áp liên tục tỷ lệ trực tiếp với áp suất âm thanh.",
      "Không bao giờ dùng dạng sóng điện từ liên tục trên kênh vật lý.",
      "Không cần bộ chuyển đổi nguồn ở phía phát."
    ],
    ans: 0,
    hint: "Dữ liệu nguồn được chuyển về bảng chữ cái rời rạc trước khi ghép vào dạng sóng truyền.",
    exp: "Hệ thống số truyền chuỗi ký hiệu từ bảng chữ cái rời rạc (như $\\mathbb{Z}_2 = \\{0, 1\\}$), sau đó ánh xạ sang dạng sóng vật lý $s(t)$ để đi qua kênh."
  },
  {
    id: "th03_002", chapter: 3, topic: "Đại lượng đặc trưng hệ thống số", source: "Slide Lec03 (tr.9)", type: "ms",
    q: "Theo slide Lec03, những đại lượng nào là chỉ tiêu chính đặc trưng cho một hệ thống truyền thông kỹ thuật số?",
    svg: null,
    opts: [
      "Tốc độ truyền bit (Bit-rate $R_b$) và Băng thông ($B$).",
      "Công suất thu (Power / SNR) và Xác suất lỗi (BER).",
      "Độ phức tạp thực hiện (Complexity) và Độ trễ (Delay $D$).",
      "Kích thước màu sắc của vỏ thiết bị."
    ],
    ans: [0, 1, 2],
    hint: "5+1 chỉ tiêu kỹ thuật kinh điển trên slide Lec03.",
    exp: "Các chỉ tiêu thiết kế cốt lõi gồm: $R_b$, $B$, công suất/SNR, xác suất lỗi (BER), độ phức tạp và độ trễ."
  },
  {
    id: "th03_003", chapter: 3, topic: "Chuỗi dữ liệu nhị phân & đồng hồ", source: "Slide Lec03 (tr.22–24)", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về chuỗi dữ liệu nhị phân $\\mathbf{u}_T$ ngẫu nhiên lý tưởng:",
    svg: null,
    opts: [
      "Được đặc trưng bởi dãy các bit $u_T[i]$ và xung đồng hồ truyền tần số $R_b$.",
      "Các bit độc lập thống kê: $P(u_T[i] \\mid u_T[j]) = P(u_T[i])$ với $i \\ne j$.",
      "Xác suất bit <code>0</code> và <code>1</code> đồng nhau: $P(0) = P(1) = 0.5$.",
      "Tổng kỳ vọng $E\\{u_T[i]^2\\} = 0.25$."
    ],
    ans: [0, 1, 2],
    hint: "Với bit nhị phân $\\{0,1\\}$, $u_T[i]^2 = u_T[i]$!",
    exp: "Vì $u_T[i] \\in \\{0, 1\\}$ nên $E\\{u_T[i]^2\\} = E\\{u_T[i]\\} = 0.5$ (còn $\\mathrm{Var}(u_T[i]) = 0.25$)."
  },
  {
    id: "th03_004", chapter: 3, topic: "Gán nhãn nhị phân & dóng hàng", source: "Slide Lec03 (tr.33–42)", type: "mc",
    q: "Trong bước tạo dạng sóng truyền $s(t)$ từ chùm $\\mathcal{M}$ định nghĩa trên $[0, T)$, phép dịch $s[n](t) = e(\\mathbf{v}_T[n])$ dịch tới $t - nT$ nhằm mục đích gì?",
    svg: null,
    opts: [
      "Dóng hàng đúng theo thời gian để các ký hiệu liên tiếp không chồng lấn nhau.",
      "Tăng gấp đôi công suất phát.",
      "Đổi mã nhị phân tự nhiên sang mã Hamming.",
      "Loại bỏ hoàn toàn tạp âm Gaussian."
    ],
    ans: 0,
    hint: "Toán tử dịch $T_n(y(t)) = y(t - nT)$ xếp nối tiếp các ký hiệu ở chu kỳ $[nT, (n+1)T)$.",
    exp: "Nếu không dịch thời gian $nT$, mọi ký hiệu sẽ chỉ nằm ở chu kỳ đầu $[0, T)$. Phép dịch tạo ra dạng sóng truyền liên tiếp đúng thứ tự."
  },
  {
    id: "th03_005", chapter: 3, topic: "Không gian Hamming", source: "Slide Lec03 (tr.31) & LectureNotes Ch.3", type: "mc",
    q: "Số lượng phần tử của không gian Hamming $\\mathbb{H}_k$ và mối liên hệ với bản số $m$ của chùm tín hiệu $\\mathcal{M}$ là:",
    svg: null,
    opts: ["$|\\mathbb{H}_k| = 2^k = m$", "$|\\mathbb{H}_k| = k^2 = m$", "$|\\mathbb{H}_k| = 2k = m$", "$|\\mathbb{H}_k| = k! = m$"],
    ans: 0,
    hint: "Mỗi vị trí trong vector độ dài $k$ có 2 lựa chọn (0 hoặc 1).",
    exp: "Tất cả vector nhị phân độ dài $k$ tạo thành $2^k$ phần tử, ánh xạ 1–1 vào chùm gồm $m = 2^k$ tín hiệu."
  },
  {
    id: "th03_006", chapter: 3, topic: "Phân loại dạng sóng cơ bản", source: "Slide Lec03 (tr.45–57)", type: "ms",
    q: "Chọn tất cả các ghép nối <b>ĐÚNG</b> giữa tên dạng sóng và đặc điểm miền tần số / biên độ:",
    svg: null,
    opts: [
      "NRZ lưỡng cực: bit <code>1</code> là $+V$, bit <code>0</code> là $-V$ suốt cả chu kỳ $T_b$.",
      "RZ lưỡng cực: xung chỉ kéo dài nửa chu kỳ $T_b/2$, nửa sau về mức $0$.",
      "4-PAM: 4 mức biên độ xung băng gốc (không nhân sóng mang).",
      "2-FSK: mã hóa bit <code>0</code>/<code>1</code> bằng hai góc pha khác nhau của cùng một tần số."
    ],
    ans: [0, 1, 2],
    hint: "FSK thay đổi tần số, PSK mới thay đổi góc pha.",
    exp: "2-FSK dùng hai tần số $f_1 \\ne f_2$ khác nhau (không phải góc pha)."
  },

  // ---------- Chương 4 (6 câu) ----------
  {
    id: "th04_001", chapter: 4, topic: "Phân tích bài toán tại bộ thu", source: "Slide Lec04.1 (tr.14–16)", type: "mc",
    q: "Vì sao khi nhận $r(t) = s(t) + n(t)$ ta chia bài toán khôi phục $\\mathbf{u}_T$ thành 2 bước ($r(t) \\to s(t)$ rồi $s(t) \\to \\mathbf{u}_T$)?",
    svg: null,
    opts: [
      "Vì bước khôi phục $s(t)$ là bài toán khó (có nhiễu), còn từ $s(t)$ sang $\\mathbf{u}_T$ chỉ là ánh xạ ngược 1–1 đơn giản.",
      "Vì bước $s(t) \\to \\mathbf{u}_T$ khó hơn rất nhiều so với $r(t) \\to s(t)$.",
      "Vì không tồn tại ánh xạ 1–1 giữa $\\mathcal{M}$ và $\\mathbb{H}_k$.",
      "Vì bộ thu không thể xử lý số."
    ],
    ans: 0,
    hint: "Gán nhãn nhị phân $e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$ là song ánh đã biết trước.",
    exp: "Trọng tâm lý thuyết thu nằm ở bước ước lượng $s(t)$ từ tín hiệu bị nhiễu $r(t)$ bằng không gian vector; khi biết $s(t)$ thì ánh xạ ngược về bit là tức thời."
  },
  {
    id: "th04_002", chapter: 4, topic: "Đặc tính kênh AWGN", source: "Slide Lec04.1 (tr.7–8)", type: "ms",
    q: "Chọn tất cả các tính chất đúng của mô hình kênh <b>AWGN</b> trong bài giảng:",
    svg: null,
    opts: [
      "Là kênh tuyến tính bất biến theo thời gian có đáp ứng tần số lý tưởng $H(f) = 1$.",
      "Tạp âm $n(t)$ cộng trực tiếp vào tín hiệu: $r(t) = s(t) + n(t)$.",
      "Tạp âm $n(t)$ có kỳ vọng bằng $0$ và mật độ phổ công suất hằng số $G_n(f) = N_0/2$.",
      "Hàm tự tương quan của nhiễu trắng là $R_n(\\tau) = \\frac{N_0}{2}\\delta(\\tau)$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Biến đổi Fourier ngược của hằng số $N_0/2$ chính là $\\frac{N_0}{2}\\delta(\\tau)$.",
    exp: "Cả 4 phát biểu đều đúng chính xác theo slide Lec04.1 và Lec04.2."
  },
  {
    id: "th04_003", chapter: 4, topic: "Tại sao tạp âm có phân phối Gaussian?", source: "Slide Lec04.1 (tr.10–12)", type: "mc",
    q: "Lý do toán học cốt lõi khiến tạp âm tổng hợp trong hệ thống truyền thông thường tuân theo <b>phân phối Gaussian</b> là:",
    svg: null,
    opts: [
      "Theo định lý giới hạn trung tâm: tổng của rất nhiều nguồn nhiễu độc lập có xu hướng hội tụ về phân phối chuẩn.",
      "Vì tín hiệu phát luôn là sóng hình sin.",
      "Vì bộ lọc thông thấp biến mọi phân phối thành Gaussian.",
      "Vì kênh cáp quang không có tạp âm."
    ],
    ans: 0,
    hint: "Slide Lec04.1 minh họa bằng tổng nhiều biến ngẫu nhiên phân phối đều $X_i$.",
    exp: "Tạp âm tổng là cộng gộp của nhiều nguồn độc lập (nhiệt, linh kiện, can nhiễu...); theo định lý giới hạn trung tâm, tổng này hội tụ về phân phối Gaussian."
  },
  {
    id: "th04_004", chapter: 4, topic: "Thuật toán Gram–Schmidt", source: "Slide Lec04.1 (tr.23–28)", type: "mc",
    q: "Trong bước thứ $i$ của thuật toán Gram–Schmidt, nếu thu được hiệu $$\\tilde{b}_i(t) = s_i(t) - \\sum_{j=1}^{i-1} s_{ij}b_j(t) = 0$$ thì điều đó có nghĩa gì?",
    svg: null,
    opts: [
      "$s_i(t)$ phụ thuộc tuyến tính vào các hàm cơ sở trước đó, nên không sinh thêm hàm cơ sở mới.",
      "Thuật toán bị lỗi và phải dừng lại.",
      "Số chiều không gian tăng thêm 1.",
      "Tín hiệu $s_i(t)$ có năng lượng bằng vô hạn."
    ],
    ans: 0,
    hint: "Nếu $\\tilde{b}_i(t) = 0$ thì loại bỏ $b_i(t)$ và không tăng số chiều $d$.",
    exp: "Khi $\\tilde{b}_i(t) = 0$, $s_i(t)$ đã nằm trọn trong không gian con sinh bởi $\\{b_1, \\dots, b_{i-1}\\}$ nên không cần thêm vector cơ sở mới (vì vậy $d \\le m$)."
  },
  {
    id: "th04_005", chapter: 4, topic: "Tính duy nhất của biểu diễn vector", source: "Slide Lec04.1 (tr.36–41)", type: "mc",
    q: "Khi đã <b>cố định</b> một cơ sở trực chuẩn $\\mathcal{B}$, phát biểu nào sau đây là <b>ĐÚNG</b>?",
    svg: null,
    opts: [
      "Mỗi tín hiệu $s(t) \\in \\mathcal{S}$ có duy nhất một vector tọa độ $\\mathbf{s} \\in \\mathbb{R}^d$, và đẳng thức Parseval bảo toàn năng lượng.",
      "Một tín hiệu có thể có vô số vector tọa độ khác nhau trong cùng một cơ sở $\\mathcal{B}$.",
      "Chỉ tín hiệu 1 chiều mới biểu diễn được dạng vector.",
      "Không gian $\\mathcal{S}$ luôn có số chiều bằng $m$."
    ],
    ans: 0,
    hint: "Cơ sở $\\mathcal{B}$ thì không duy nhất, nhưng tọa độ ứng với một $\\mathcal{B}$ cố định thì duy nhất!",
    exp: "Do $\\mathcal{B}$ độc lập tuyến tính, biểu diễn $s(t) = \\sum s_j b_j(t)$ là duy nhất và bảo toàn năng lượng/khoảng cách."
  },
  {
    id: "th04_006", chapter: 4, topic: "Ý nghĩa năng lượng bit Eb", source: "Slide Lec04.1 (tr.46–48)", type: "mc",
    q: "Vì sao khi so sánh hiệu năng chống nhiễu giữa các điều chế bậc khác nhau (như 2-PSK, 4-PSK, 8-PSK), người ta thường vẽ đồ thị BER theo $E_b/N_0$ thay vì $E_s/N_0$?",
    svg: null,
    opts: [
      "Vì $E_b = E_s / \\log_2 m$ chuẩn hóa năng lượng tiêu tốn trên cùng một đơn vị thông tin (1 bit).",
      "Vì $E_b$ luôn lớn hơn $E_s$.",
      "Vì $E_s$ không phụ thuộc vào biên độ tín hiệu.",
      "Vì $E_b$ không phụ thuộc vào $m$ trong công thức $E_s / \\log_2 m$."
    ],
    ans: 0,
    hint: "Một ký hiệu 8-PSK mang tới 3 bit nên $E_s = 3E_b$.",
    exp: "Chuẩn hóa theo năng lượng mỗi bit ($E_b$) giúp so sánh công bằng hiệu quả năng lượng giữa các sơ đồ truyền số bit/ký hiệu khác nhau."
  },

  // ---------- Chương 5 (6 câu) ----------
  {
    id: "th05_001", chapter: 5, topic: "Phân tích độc lập từng chu kỳ T", source: "Slide Lec04.2 (tr.9–14)", type: "ms",
    q: "Theo slide Lec04.2, để có thể phân tích quyết định độc lập trên từng chu kỳ ký hiệu $[nT, (n+1)T)$, ta cần những giả thiết nào?",
    svg: null,
    opts: [
      "Không có hiện tượng nhiễu liên ký hiệu (no ISI).",
      "Các ký hiệu phát $s[n](t)$ độc lập thống kê ở các chu kỳ khác nhau.",
      "Các mẫu tạp âm trắng $n(t_1), n(t_2)$ tại hai thời điểm khác nhau độc lập thống kê.",
      "Số mức điều chế bắt buộc bằng $m = 2$."
    ],
    ans: [0, 1, 2],
    hint: "Phân tích độc lập từng chu kỳ áp dụng cho mọi $m$-ary khi không có ISI.",
    exp: "Khi không có ISI, chuỗi phát độc lập và nhiễu trắng AWGN không tương quan theo thời gian, mỗi chu kỳ ký hiệu có thể phát hiện độc lập."
  },
  {
    id: "th05_002", chapter: 5, topic: "Thành phần nhiễu ngoài không gian tín hiệu", source: "Slide Lec04.2 (tr.17–19)", type: "mc",
    q: "Khi chiếu tín hiệu thu $r(t) = s(t) + n(t)$ lên cơ sở trực chuẩn $\\mathcal{B}$ của $\\mathcal{S}$, thành phần nhiễu $e(t) \\perp \\mathcal{S}$ được xử lý ra sao?",
    svg: null,
    opts: [
      "Bỏ qua an toàn mà không làm mất thông tin vì nó độc lập thống kê với nhiễu trong $\\mathcal{S}$ và không chứa $s(t)$.",
      "Phải lưu trữ toàn bộ để cộng vào khoảng cách Euclid.",
      "Luôn có năng lượng bằng $0$.",
      "Chứa toàn bộ thông tin về bit truyền."
    ],
    ans: 0,
    hint: "Theorem of Irrelevance (định lý về tính không liên quan).",
    exp: "Do kênh AWGN, hình chiếu của $n(t)$ lên các hàm trực giao với $\\mathcal{S}$ độc lập hoàn toàn với $\\mathbf{n}_{\\mathcal{S}}$ và không chứa tín hiệu $s(t)$."
  },
  {
    id: "th05_003", chapter: 5, topic: "MAP vs ML", source: "LectureNotes Ch.5", type: "mc",
    q: "Khi nào bộ thu sử dụng tiêu chuẩn <b>ML (Maximum Likelihood)</b> đạt hiệu năng xác suất lỗi <b>tối ưu tuyệt đối</b> ngang bằng tiêu chuẩn <b>MAP</b>?",
    svg: null,
    opts: [
      "Khi tất cả các ký hiệu trong chùm $\\mathcal{M}$ có xác suất tiên nghiệm bằng nhau ($\\Pr(s_i) = 1/m$).",
      "Khi mật độ phổ nhiễu $N_0 = 0$ duy nhất.",
      "Khi chỉ có 2 ký hiệu với $P(s_1) = 0.9, P(s_2) = 0.1$.",
      "Không bao giờ bằng nhau."
    ],
    ans: 0,
    hint: "Khi $\\Pr(s_i)$ là hằng số, ta bỏ nó ra khỏi $\\arg\\max_i$.",
    exp: "Nếu mọi $\\Pr(s_i) = 1/m$ bằng nhau, tiêu chuẩn MAP $\\arg\\max_i \\Pr(s_i)f(\\boldsymbol{\\rho}\\mid s_i)$ rút gọn chính xác thành ML $\\arg\\max_i f(\\boldsymbol{\\rho}\\mid s_i)$."
  },
  {
    id: "th05_004", chapter: 5, topic: "Dịch chuyển ngưỡng MAP 1D", source: "LectureNotes Ch.5", type: "mc",
    q: "Trong hệ thống 1D hai ký hiệu $s_1 = -A$ và $s_2 = +A$ trên kênh AWGN, nếu $P(s_1) < P(s_2)$ thì ngưỡng quyết định tối ưu $\\gamma_{\\mathrm{MAP}}$ nằm ở đâu?",
    svg: null,
    opts: [
      "$\\gamma_{\\mathrm{MAP}} < 0$ (dịch sang trái, mở rộng vùng cho $s_2$).",
      "$\\gamma_{\\mathrm{MAP}} > 0$ (dịch sang phải, mở rộng vùng cho $s_1$).",
      "$\\gamma_{\\mathrm{MAP}} = 0$.",
      "$\\gamma_{\\mathrm{MAP}} = +A$."
    ],
    ans: 0,
    hint: "Ký hiệu nào xảy ra thường xuyên hơn sẽ được ưu tiên vùng quyết định rộng hơn.",
    exp: "Vì $P(s_2) > P(s_1) \\implies \\ln(P(s_1)/P(s_2)) < 0 \\implies \\gamma_{\\mathrm{MAP}} < 0$, mở rộng vùng quyết định của $s_2$ ($\\rho > \\gamma_{\\mathrm{MAP}}$)."
  },
  {
    id: "th05_005", chapter: 5, topic: "Đặc tính hình học vùng Voronoi", source: "LectureNotes Mục 5.8", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về phân vùng Voronoi cho chòm sao $\\mathcal{M}$ trong tiêu chuẩn ML:",
    svg: null,
    opts: [
      "Mỗi đường biên giữa hai vùng kề nhau là đoạn/đường trung trực của đoạn nối hai điểm chòm sao đó.",
      "Các vùng Voronoi phủ kín toàn bộ không gian tín hiệu $\\mathbb{R}^d$.",
      "Vị trí đường biên Voronoi ML thay đổi khi công suất nhiễu $N_0$ thay đổi.",
      "Mọi điểm bên trong $\\mathcal{V}(s_i)$ đều có khoảng cách Euclid đến $s_i$ nhỏ nhất."
    ],
    ans: [0, 1, 3],
    hint: "Tiêu chuẩn ML không hề chứa $N_0$ trong công thức $\\arg\\min_i \\|\\boldsymbol{\\rho} - \\mathbf{s}_i\\|^2$.",
    exp: "Đường biên Voronoi của ML hoàn toàn <b>cố định</b> theo hình học chòm sao, không phụ thuộc $N_0$."
  },
  {
    id: "th05_006", chapter: 5, topic: "Gaussian qua phép biến đổi tuyến tính", source: "Slide Lec04.2 (tr.20)", type: "mc",
    q: "Tại sao các thành phần nhiễu rời rạc $n_j = \\int_0^T n(t)b_j(t)\\,dt$ sau khi chiếu tạp âm AWGN đều có phân phối Gaussian?",
    svg: null,
    opts: [
      "Vì phép tích phân chiếu là một phép biến đổi tuyến tính lên tiến trình ngẫu nhiên Gaussian.",
      "Vì $b_j(t)$ luôn là hàm Gaussian.",
      "Vì năng lượng nhiễu bằng $1$.",
      "Vì $n(t)$ là hàm tất định."
    ],
    ans: 0,
    hint: "Biến đổi tuyến tính luôn bảo toàn tính chất phân phối Gaussian.",
    exp: "Theo tính chất bất biến của quá trình Gaussian, mọi phép biến đổi tuyến tính (như tích phân chiếu) trên quá trình Gaussian đều tạo ra biến ngẫu nhiên Gaussian."
  },

  // ---------- Chương 6 (6 câu) ----------
  {
    id: "th06_001", chapter: 6, topic: "Vai trò bộ lọc phối hợp", source: "Slide Lec04.3 & LectureNotes Ch.6", type: "mc",
    q: "Mục tiêu thiết kế chính của <b>bộ lọc phối hợp (Matched Filter)</b> trong hệ thống truyền thông số qua kênh AWGN là gì?",
    svg: null,
    opts: [
      "Tối đa hóa tỷ số SNR tại thời điểm lấy mẫu quyết định $t = T$ và tính phép chiếu lên cơ sở trực chuẩn.",
      "Khử hoàn toàn 100% tạp âm trên toàn trục tần số.",
      "Thay thế hoàn toàn bộ giải mã kênh Hamming.",
      "Chuyển đổi điều chế 2-PSK thành 16-PSK."
    ],
    ans: 0,
    hint: "Matched Filter được tối ưu từ bất đẳng thức Cauchy–Schwarz cho tỷ số SNR tại $t = T$.",
    exp: "Bộ lọc phối hợp tối đa hóa $\\mathrm{SNR}(T) = 2E_s/N_0$ và thực hiện phép chiếu trực giao tín hiệu thu lên hàm cơ sở."
  },
  {
    id: "th06_002", chapter: 6, topic: "Tính bất biến của SNR_max", source: "LectureNotes Ch.6", type: "mc",
    q: "Tỷ số SNR cực đại $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$ tại đầu ra bộ lọc phối hợp trong kênh AWGN phụ thuộc vào yếu tố nào của tín hiệu phát?",
    svg: null,
    opts: [
      "Chỉ phụ thuộc vào năng lượng tín hiệu $E_s$ (không phụ thuộc dạng xung cụ thể).",
      "Phụ thuộc hoàn toàn vào giá trị đỉnh cực đại của xung $s(t)$.",
      "Chỉ phụ thuộc vào chu kỳ $T$, không phụ thuộc biên độ.",
      "Chỉ phụ thuộc vào pha ban đầu."
    ],
    ans: 0,
    hint: "Hai dạng xung khác nhau (chữ nhật vs tam giác) cùng năng lượng $E_s$ cho cùng $\\mathrm{SNR}_{\\max}$!",
    exp: "Một kết quả kinh điển của lý thuyết lọc phối hợp là $\\mathrm{SNR}_{\\max} = 2E_s/N_0$ hoàn toàn độc lập với hình dạng xung $s(t)$."
  },
  {
    id: "th06_003", chapter: 6, topic: "Thời điểm tương đương MF vs Correlator", source: "LectureNotes Mục 6.6", type: "mc",
    q: "So sánh dạng sóng đầu ra của bộ lọc phối hợp $y_{\\mathrm{MF}}(t)$ và bộ thu tương quan (tích phân) $y_{\\mathrm{corr}}(t)$ trong khoảng $t \\in [0, T]$:",
    svg: null,
    opts: [
      "Trùng khớp bằng nhau tại đúng thời điểm lấy mẫu cuối chu kỳ $t = T$, nhưng khác nhau ở các thời điểm $t < T$.",
      "Giống hệt nhau tại mọi thời điểm $t \\in [0, T]$.",
      "Hoàn toàn khác nhau cả tại $t = T$.",
      "Chỉ bằng nhau khi $t = 0$."
    ],
    ans: 0,
    hint: "Xung chữ nhật qua integrator cho đường thẳng tăng đều; qua MF cho tam giác (trùng đúng tại $t = T$).",
    exp: "Hai cấu trúc chỉ tương đương toán học <b>tại đúng thời điểm lấy mẫu $t = T$</b> (vì đều tính $\\int_0^T r(\\tau)b(\\tau)\\,d\\tau$)."
  },
  {
    id: "th06_004", chapter: 6, topic: "Độ phức tạp MF vs Correlator", source: "LectureNotes Mục 6.6", type: "mc",
    q: "Với chùm điều chế 16-QAM ($m = 16$ tín hiệu, không gian $d = 2$ chiều), bộ thu không gian tín hiệu dùng MF cần bao nhiêu nhánh so với bộ thu tương quan trực tiếp theo mẫu $s_i(t)$?",
    svg: null,
    opts: [
      "MF không gian tín hiệu cần $2$ nhánh; Correlator trực tiếp cần $16$ nhánh.",
      "Cả hai đều cần đúng $16$ nhánh.",
      "MF cần $16$ nhánh; Correlator chỉ cần $2$ nhánh.",
      "Cả hai đều chỉ cần $1$ nhánh."
    ],
    ans: 0,
    hint: "MF chiếu lên cơ sở trực chuẩn ($d$ hàm); Correlator trực tiếp đối chiếu từng ký hiệu ($m$ mẫu).",
    exp: "Bộ thu không gian tín hiệu tận dụng cơ sở trực chuẩn chỉ cần $d = 2$ bộ lọc phối hợp (I và Q), tiết kiệm hơn rất nhiều so với $m = 16$ bộ tương quan."
  },
  {
    id: "th06_005", chapter: 6, topic: "Sai lệch đồng bộ thời gian", source: "LectureNotes Ch.6", type: "ms",
    q: "Nếu bộ thu lấy mẫu đầu ra bộ lọc phối hợp bị lệch thời điểm đồng bộ ($t = T + \\Delta t$), những hậu quả nào xảy ra?",
    svg: null,
    opts: [
      "Giá trị SNR đầu ra giảm so với mức tối đa $2E_s/N_0$.",
      "Hệ số chiếu $\\rho_j[n]$ bị sai lệch, làm tăng xác suất lỗi bit (BER).",
      "Có thể gây xuyên nhiễu từ các ký hiệu lân cận (ISI).",
      "Tỷ số SNR tự động tăng cao hơn."
    ],
    ans: [0, 1, 2],
    hint: "Đỉnh tương quan đạt đúng tại $t = T$.",
    exp: "Lệch thời điểm lấy mẫu luôn làm tụt biên độ tín hiệu hữu ích tại mẫu, giảm SNR và dễ phát sinh ISI dẫn tới tăng BER."
  },
  {
    id: "th06_006", chapter: 6, topic: "Đáp ứng xung MF nhân quả", source: "LectureNotes Ch.6", type: "mc",
    q: "Phát biểu nào sau đây giải thích đúng lý do ta thêm độ trễ $T$ trong đáp ứng xung $h(t) = b(T - t)$ thay vì dùng $h(t) = b(-t)$?",
    svg: null,
    opts: [
      "Để bộ lọc thỏa tính nhân quả (causal): $h(t) = 0$ với $t < 0$ khi xung $b(t)$ tồn tại trên $[0, T]$.",
      "Để nhân đôi băng thông của bộ lọc.",
      "Để triệt tiêu sóng mang cao tần.",
      "Để biến tín hiệu số thành tín hiệu analog."
    ],
    ans: 0,
    hint: "Một hệ thống vật lý thực tế không thể phản hồi trước khi tín hiệu đầu vào xuất hiện.",
    exp: "Nếu $b(t)$ nằm trên $[0, T]$ thì $b(-t)$ nằm trên $[-T, 0]$ (phi nhân quả). Dịch phải $T$ đưa $h(t) = b(T-t)$ về $[0, T]$ để có thể hiện thực hóa vật lý."
  },

  // ---------- Chương 7 (6 câu) ----------
  {
    id: "th07_001", chapter: 7, topic: "SER vs BER", source: "Slide Lec05 & LectureNotes Ch.7", type: "mc",
    q: "Phát biểu nào <b>ĐÚNG</b> về mối quan hệ tổng quát giữa tỷ lệ lỗi bit ($P_b$) và tỷ lệ lỗi ký hiệu ($P_e$) của điều chế $m$-ary ($k = \\log_2 m$ bit/ký hiệu)?",
    svg: null,
    opts: [
      "$\\dfrac{P_e}{k} \\le P_b \\le P_e$ (với $m=2$ thì $P_b = P_e$).",
      "$P_b \\ge k\\cdot P_e$ luôn đúng.",
      "$P_b$ và $P_e$ không có mối liên hệ nào.",
      "$P_b$ luôn lớn hơn $P_e$ khi $m \\ge 4$."
    ],
    ans: 0,
    hint: "Khi một ký hiệu $k$ bit bị lỗi, ít nhất 1 bit sai và nhiều nhất tất cả $k$ bit đều sai.",
    exp: "Trong 1 lỗi ký hiệu có từ $1$ đến $k$ bit bị sai, nên xác suất lỗi trung bình trên mỗi bit luôn nằm trong khoảng $[P_e/k,\\; P_e]$."
  },
  {
    id: "th07_002", chapter: 7, topic: "Tính chất hàm erfc(x)", source: "LectureNotes Ch.7", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về hàm lỗi bù $\\operatorname{erfc}(x)$:",
    svg: null,
    opts: [
      "$\\operatorname{erfc}(0) = 1$.",
      "$\\operatorname{erfc}(x)$ giảm rất nhanh (theo hàm mũ) khi $x$ tăng.",
      "Với $x \\ge 0$, luôn có $0 < \\operatorname{erfc}(x) \\le 1$.",
      "$\\operatorname{erfc}(x) = Q(x)$ với mọi $x$."
    ],
    ans: [0, 1, 2],
    hint: "Hệ số liên hệ đúng là $Q(x) = \\frac{1}{2}\\operatorname{erfc}(x/\\sqrt{2})$.",
    exp: "Ba tính chất đầu đều đúng; câu D sai vì thiếu hệ số $1/2$ và chia $\\sqrt{2}$ trong đối số."
  },
  {
    id: "th07_003", chapter: 7, topic: "So sánh đối cực vs trực giao", source: "LectureNotes Ch.7", type: "mc",
    q: "Lý do hình học khiến điều chế nhị phân <b>đối cực</b> (2-PSK/2-PAM) đạt BER tốt hơn <b>trực giao</b> (2-FSK) $3.01\\,\\text{dB}$ là:",
    svg: null,
    opts: [
      "Cùng năng lượng $E_b$, hai điểm đối cực cách nhau $2\\sqrt{E_b}$ (gấp $\\sqrt{2}$ lần khoảng cách $\\sqrt{2E_b}$ của hai điểm trực giao).",
      "Tín hiệu đối cực dùng băng thông lớn hơn gấp đôi.",
      "Tín hiệu đối cực không chịu nhiễu AWGN.",
      "Tín hiệu trực giao luôn có 4 điểm trong chòm sao."
    ],
    ans: 0,
    hint: "Tỷ số khoảng cách là $\\sqrt{2}$, bình phương lên thành tỷ số năng lượng là $2$ ($\\approx 3.01\\,\\text{dB}$).",
    exp: "Khoảng cách Euclid của đối cực ($2\\sqrt{E_b}$) lớn hơn $\\sqrt{2}$ lần so với trực giao ($\\sqrt{2E_b}$), giúp tiết kiệm đúng $2$ lần ($3.01\\,\\text{dB}$) công suất ở cùng BER."
  },
  {
    id: "th07_004", chapter: 7, topic: "Ảnh hưởng của Eb/N0 đến BER", source: "LectureNotes Hình 7.8", type: "mc",
    q: "Quan sát đường cong BER theo $E_b/N_0$ (trục tung logarit) của BPSK trong kênh AWGN, xu hướng đúng là:",
    svg: null,
    opts: [
      "Đường cong dốc xuống rất nhanh (hình thác nước); tăng nhẹ vài dB có thể giảm BER đi hàng trăm lần.",
      "BER giảm tuyến tính chậm theo $E_b/N_0$.",
      "BER không đổi khi $E_b/N_0 > 5\\,\\text{dB}$.",
      "BER tăng khi tăng $E_b/N_0$."
    ],
    ans: 0,
    hint: "Nhớ lại Bài tập 7.5: tăng từ $6.79\\,\\text{dB}$ lên $9.59\\,\\text{dB}$ (+2.8 dB) giảm BER từ $10^{-3}$ xuống $10^{-5}$!",
    exp: "Do hàm $\\operatorname{erfc}(\\sqrt{E_b/N_0}) \\sim e^{-E_b/N_0}$, chỉ cần tăng thêm vài dB là BER giảm theo nhiều bậc độ lớn."
  },
  {
    id: "th07_005", chapter: 7, topic: "Điểm biên vs điểm trong 4-PAM", source: "LectureNotes Bài tập 7.2", type: "mc",
    q: "Trong chòm sao 4-PAM $\\{-3A, -A, +A, +3A\\}$ trên kênh AWGN, ký hiệu nào có xác suất bị thu sai <b>lớn nhất</b>?",
    svg: null,
    opts: [
      "Hai ký hiệu bên trong ($-A$ và $+A$) vì có 2 phía lân cận có thể gây lỗi.",
      "Hai ký hiệu biên ($-3A$ và $+3A$) vì có năng lượng lớn nhất.",
      "Cả 4 ký hiệu đều có xác suất lỗi bằng nhau tuyệt đối.",
      "Chỉ duy nhất ký hiệu $+3A$ có thể bị sai."
    ],
    ans: 0,
    hint: "Với $-3A$, nhiễu lớn theo hướng âm vẫn quyết định đúng là $-3A$!",
    exp: "Hai điểm biên có vùng quyết định bán vô hạn (chỉ lỗi về 1 phía, xác suất $p$); hai điểm trong bị kẹp giữa hai ranh giới (lỗi cả 2 phía, xác suất $2p$)."
  },
  {
    id: "th07_006", chapter: 7, topic: "Biên hợp (Union Bound)", source: "LectureNotes Ch.7", type: "mc",
    q: "Phát biểu nào sau đây <b>ĐÚNG</b> về xấp xỉ <b>biên hợp (Union Bound)</b> cho xác suất lỗi ký hiệu?",
    svg: null,
    opts: [
      "Cho một chặn trên của $P_e$ bằng cách cộng xác suất lỗi cặp, và trở nên rất sát (chặt) ở vùng SNR cao.",
      "Luôn cho chặn dưới của $P_e$.",
      "Chỉ chính xác ở vùng SNR cực thấp ($E_b/N_0 \\to 0$).",
      "Không phụ thuộc vào khoảng cách Euclid $d_{ij}$."
    ],
    ans: 0,
    hint: "Union Bound dựa trên bất đẳng thức Boole $\\Pr(\\cup A_j) \\le \\sum \\Pr(A_j)$.",
    exp: "Ở vùng SNR cao, phần giao giữa các biến cố lỗi cặp không đáng kể nên chặn trên Union Bound xấp xỉ rất sát $P_e$ thực tế."
  },

  // ---------- Chương 8 (6 câu) ----------
  {
    id: "th08_001", chapter: 8, topic: "Mục đích của gán nhãn Gray", source: "Slide Lec06 & LectureNotes Mục 8.3", type: "mc",
    q: "Mục đích duy nhất và quan trọng nhất của việc áp dụng <b>gán nhãn Gray</b> trong các chùm tín hiệu $m$-ary là:",
    svg: null,
    opts: [
      "Giảm xác suất lỗi bit (BER) bằng cách đảm bảo hai ký hiệu kề nhau chỉ khác nhau đúng 1 bit.",
      "Giảm trực tiếp xác suất lỗi ký hiệu (SER).",
      "Giảm băng thông truyền dẫn.",
      "Làm tăng khoảng cách cực tiểu $d_{\\min}$."
    ],
    ans: 0,
    hint: "Mã Gray chỉ thay đổi cách gắn nhãn bit lên các điểm cố định.",
    exp: "Mã Gray giữ nguyên SER, $d_{\\min}$ và băng thông, nhưng giảm thiểu số bit sai trung bình trên mỗi lỗi ký hiệu lân cận."
  },
  {
    id: "th08_002", chapter: 8, topic: "Xác suất lỗi tiệm cận", source: "LectureNotes Mục 8.2", type: "mc",
    q: "Ở vùng SNR rất cao, yếu tố nào của chòm sao tín hiệu chi phối mạnh nhất tới xác suất lỗi ký hiệu ($P_e$)?",
    svg: null,
    opts: [
      "Khoảng cách Euclid nhỏ nhất $d_{\\min}$ (và số lân cận trung bình $A_{\\min}$ ở khoảng cách đó).",
      "Khoảng cách Euclid lớn nhất $d_{\\max}$.",
      "Số lượng ký hiệu $m$ bất kể $d_{\\min}$.",
      "Pha ban đầu tuyệt đối của chòm sao."
    ],
    ans: 0,
    hint: "Hàm $\\operatorname{erfc}(d/(2\\sqrt{N_0}))$ suy giảm cực nhanh khi $d$ tăng.",
    exp: "Vì đuôi Gaussian giảm siêu nhanh theo $d^2$, số hạng có $d = d_{\\min}$ áp đảo hoàn toàn mọi số hạng có khoảng cách lớn hơn."
  },
  {
    id: "th08_003", chapter: 8, topic: "Thành phần rời rạc trong PSD", source: "LectureNotes Mục 8.5–8.6", type: "mc",
    q: "Khi truyền chuỗi ký hiệu đơn cực NRZ ($a[n] \\in \\{0, +A\\}$ đồng xác suất, tức $\\mu_a = A/2 \\ne 0$), mật độ phổ công suất $G_s(f)$ có đặc điểm gì khác so với lưỡng cực NRZ ($\\mu_a = 0$)?",
    svg: null,
    opts: [
      "Xuất hiện thêm các vạch phổ rời rạc (đặc biệt là thành phần DC tại $f = 0$).",
      "Hoàn toàn không có năng lượng ở tần số thấp.",
      "Độ rộng búp chính giảm đi một nửa.",
      "PSD trở thành hằng số phẳng trên mọi tần số."
    ],
    ans: 0,
    hint: "Nhìn vào số hạng $\\frac{\\mu_a^2}{T^2}\\sum |P(m/T)|^2\\delta(f - m/T)$.",
    exp: "Vì $\\mu_a \\ne 0$, phổ của tín hiệu đơn cực có thêm thành phần xung Dirac rời rạc (tiêu tốn công suất vô ích vào vạch DC)."
  },
  {
    id: "th08_004", chapter: 8, topic: "Hệ LTI và phổ tín hiệu", source: "LectureNotes Mục 8.7", type: "mc",
    q: "Khi tín hiệu có PSD $G_s(f)$ đi qua hệ lọc tuyến tính bất biến có đáp ứng $H(f)$, quan hệ đúng là:",
    svg: null,
    opts: [
      "$G_r(f) = |H(f)|^2 G_s(f)$, và pha của $H(f)$ không ảnh hưởng đến PSD đầu ra.",
      "$G_r(f) = H(f) G_s(f)$.",
      "$G_r(f)$ chỉ phụ thuộc vào pha của $H(f)$.",
      "$G_r(f) = G_s(f) + |H(f)|^2$."
    ],
    ans: 0,
    hint: "PSD là đại lượng thực không âm phụ thuộc bình phương biên độ.",
    exp: "Đầu ra có PSD $G_r(f) = |H(f)|^2 G_s(f)$, nên chỉ đáp ứng biên độ $|H(f)|$ quyết định sự thay đổi PSD."
  },
  {
    id: "th08_005", chapter: 8, topic: "Tín hiệu sinc và bộ lọc lý tưởng", source: "LectureNotes Mục 8.9", type: "mc",
    q: "Nếu sử dụng xung phát có dạng $p(t) = \\frac{1}{\\sqrt{T}}\\mathrm{sinc}(t/T)$ (với $\\mu_a = 0$), mật độ phổ công suất $G_s(f)$ có dạng gì?",
    svg: null,
    opts: [
      "Hình chữ nhật phẳng trên $[-1/(2T),\\; +1/(2T)]$ và bằng $0$ ở ngoài.",
      "Dạng $\\mathrm{sinc}^2(fT)$ kéo dài vô hạn.",
      "Chỉ gồm hai vạch phổ tại $\\pm 1/T$.",
      "Hình tam giác trên $[-1/T,\\; +1/T]$."
    ],
    ans: 0,
    hint: "Fourier của $\\mathrm{sinc}$ là hàm $\\mathrm{rect}$.",
    exp: "Xung $\\mathrm{sinc}(t/T)$ có phổ hoàn toàn giới hạn băng hình chữ nhật trên $[-1/(2T), 1/(2T)]$."
  },
  {
    id: "th08_006", chapter: 8, topic: "Dịch phổ điều chế thông dải", source: "LectureNotes Mục 8.8", type: "ms",
    q: "Khi thực hiện điều chế tuyến tính bằng cách nhân xung băng gốc $p(t)$ với sóng mang $\\cos(2\\pi f_0 t)$, chọn tất cả các phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Phổ tín hiệu dịch chuyển lên tập trung quanh hai tần số $+f_0$ và $-f_0$.",
      "Băng thông thông dải chiếm dụng gấp đôi băng thông băng gốc.",
      "Biên độ mật độ phổ công suất nhân với hệ số $1/4$ (chia đều hai phía $\\pm f_0$).",
      "Dạng phổ xung bị biến mất hoàn toàn ở tần số $f_0$."
    ],
    ans: [0, 1, 2],
    hint: "Nhân với $\\cos(2\\pi f_0 t)$ làm lộ cả hai dải biên (trên và dưới $f_0$).",
    exp: "Cả 3 phát biểu đầu đúng chính xác theo công thức $G_{s'}(f) = \\frac{1}{4}[G_s(f-f_0) + G_s(f+f_0)]$."
  },

  // ---------- Chương 9 (6 câu) ----------
  {
    id: "th09_001", chapter: 9, topic: "Bản chất của ISI", source: "Slide Lec07 & LectureNotes Ch.9", type: "mc",
    q: "Bản chất vật lý của hiện tượng nhiễu liên ký hiệu (<b>ISI</b>) là gì?",
    svg: null,
    opts: [
      "Năng lượng xung của các ký hiệu trước/sau bị tràn sang thời điểm lấy mẫu của ký hiệu hiện tại.",
      "Nhiệt độ bộ thu tăng cao làm tăng nhiễu nhiệt.",
      "Tần số sóng mang lệch so với GPS.",
      "Mã nguồn không nén hết phần dư thừa."
    ],
    ans: 0,
    hint: "Do kênh truyền hoặc bộ lọc bị giới hạn băng thông làm giãn xung theo thời gian.",
    exp: "ISI là nhiễu do chính các ký hiệu khác trong chuỗi truyền gây ra tại điểm lấy mẫu (khác với tạp âm nhiệt bên ngoài AWGN)."
  },
  {
    id: "th09_002", chapter: 9, topic: "Tiêu chuẩn Nyquist", source: "Slide Lec07 & LectureNotes Mục 9.4", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về tiêu chuẩn Nyquist cho hệ thống không có ISI:",
    svg: null,
    opts: [
      "Miền thời gian: $x(iT) = 0$ với mọi số nguyên $i \\ne 0$ và $x(0) = 1$ (hoặc hằng khác 0).",
      "Miền tần số: tổng các bản phổ dịch $\\sum_{k=-\\infty}^{\\infty} X(f - k/T) = T$ (hằng số).",
      "Để thỏa mãn điều kiện không ISI, đáp ứng $X(f)$ phải có tần số cao nhất tối thiểu $1/(2T)$.",
      "Tất cả mọi bộ lọc có $f_{\\max} < 1/(2T)$ đều loại bỏ hoàn toàn ISI."
    ],
    ans: [0, 1, 2],
    hint: "Nếu $f_{\\max} < 1/(2T)$, giữa các bản lặp phổ bị hở khoảng $0$ nên không thể cộng ra hằng số $T$.",
    exp: "Tiêu chuẩn Nyquist yêu cầu băng thông dương tối thiểu bằng đúng $1/(2T)$."
  },
  {
    id: "th09_003", chapter: 9, topic: "Tại sao không dùng sinc lý tưởng trong thực tế?", source: "Slide Lec07–08", type: "mc",
    q: "Lý do chính khiến bộ lọc thông thấp lý tưởng (đáp ứng xung $\\mathrm{sinc}(t/T)$) <b>không thể triển khai lý tưởng</b> trong thực tế là:",
    svg: null,
    opts: [
      "Đáp ứng xung kéo dài vô hạn (không nhân quả) và suy giảm chậm theo $1/|t|$, rất nhạy với sai lệch đồng bộ.",
      "Nó chiếm băng thông lớn gấp đôi bộ lọc RC.",
      "Nó gây ra ISI cực lớn tại đúng $t = iT$.",
      "Nó không tương thích với điều chế số."
    ],
    ans: 0,
    hint: "Trong thực tế ta dùng bộ lọc Raised Cosine / RRC có $\\alpha > 0$.",
    exp: "Xung $\\mathrm{sinc}$ không nhân quả và đuôi tắt rất chậm theo $1/|t|$, chỉ cần lệch nhẹ thời điểm lấy mẫu là chuỗi ISI phân kỳ/gây lỗi mạnh."
  },
  {
    id: "th09_004", chapter: 9, topic: "Bộ lọc Raised Cosine (RC)", source: "Slide Lec08", type: "mc",
    q: "Vai trò của <b>hệ số uốn (roll-off) $\\alpha \\in [0, 1]$</b> trong bộ lọc Raised Cosine là:",
    svg: null,
    opts: [
      "Tạo dải chuyển tiếp mượt (dải cos nâng) giúp đuôi xung tắt nhanh hơn, đánh đổi bằng phần trăm băng thông thừa $\\alpha$.",
      "Loại bỏ hoàn toàn nhu cầu đồng bộ ký hiệu.",
      "Giảm băng thông xuống nhỏ hơn $1/(2T)$.",
      "Thay đổi số bit trên mỗi ký hiệu $k$."
    ],
    ans: 0,
    hint: "Mọi $\\alpha \\in [0, 1]$ đều giữ nguyên không ISI tại $t = iT$.",
    exp: "Dải chuyển tiếp mượt làm xung suy giảm theo $1/|t|^3$ khi $\\alpha > 0$, giảm mạnh độ nhạy với jitter với chi phí thêm $\\alpha \\cdot 100\\%$ băng thông."
  },
  {
    id: "th09_005", chapter: 9, topic: "Root Raised Cosine (RRC)", source: "Slide Lec08 & LectureNotes Mục 9.6", type: "mc",
    q: "Vì sao các hệ thống truyền thông thực tế thường đặt bộ lọc <b>RRC</b> ở cả phía phát lẫn phía thu thay vì đặt trọn bộ <b>RC</b> ở phía phát?",
    svg: null,
    opts: [
      "Để bộ lọc thu vừa đóng vai trò lọc phối hợp (tối ưu SNR trong AWGN) vừa kết hợp với bộ lọc phát tạo thành tổng RC (không ISI).",
      "Để giảm một nửa tốc độ bit.",
      "Vì bộ lọc RRC đứng riêng lẻ đã không gây ISI.",
      "Để biến kênh AWGN thành kênh lý tưởng không nhiễu."
    ],
    ans: 0,
    hint: "Khi $P(f) = Q(f) = \\sqrt{X_{\\mathrm{RC}}(f)}$, ta đạt CẢ HAI mục tiêu: tối ưu SNR + không ISI.",
    exp: "Đặt RRC ở cả TX và RX giải quyết đồng thời hai yêu cầu đối lập: tối ưu SNR (lọc phối hợp) và triệt ISI (tổng đáp ứng là RC thỏa Nyquist)."
  },
  {
    id: "th09_006", chapter: 9, topic: "So sánh α = 0 và α = 1", source: "Slide Lec08", type: "ms",
    q: "Chọn tất cả các nhận định <b>ĐÚNG</b> khi so sánh bộ lọc RC với $\\alpha = 1$ và bộ lọc RC với $\\alpha = 0$ ở cùng tốc độ ký hiệu $R_s = 1/T$:",
    svg: null,
    opts: [
      "Băng thông băng gốc khi $\\alpha = 1$ ($1/T$) gấp đôi khi $\\alpha = 0$ ($1/(2T)$).",
      "Đuôi xung khi $\\alpha = 1$ tắt nhanh hơn hẳn so với khi $\\alpha = 0$.",
      "Cả hai trường hợp đều thỏa mãn tiêu chuẩn Nyquist không ISI tại đúng $t = iT$.",
      "Hiệu suất sử dụng phổ khi $\\alpha = 1$ gấp đôi khi $\\alpha = 0$."
    ],
    ans: [0, 1, 2],
    hint: "Băng thông tăng gấp đôi thì hiệu suất phổ giảm đi một nửa.",
    exp: "Ba phát biểu đầu đúng; câu D sai vì khi $\\alpha = 1$ hiệu suất phổ chỉ bằng <b>một nửa</b> so với $\\alpha = 0$."
  },

  // ---------- Chương 10 (6 câu) ----------
  {
    id: "th10_001", chapter: 10, topic: "Đặc trưng cơ bản của m-PAM", source: "Slide Lec09.2 & LectureNotes Ch.10", type: "mc",
    q: "Phát biểu nào sau đây <b>ĐÚNG</b> về điều chế <b>$m$-PAM</b>?",
    svg: null,
    opts: [
      "Là điều chế băng tần cơ sở (tập trung quanh $f = 0$), không gian tín hiệu 1 chiều, các mức đối xứng quanh $0$.",
      "Là điều chế thông dải 2 chiều.",
      "Mọi ký hiệu trong $m$-PAM ($m \\ge 4$) đều có cùng năng lượng.",
      "Chỉ sử dụng tần số sóng mang khác $0$."
    ],
    ans: 0,
    hint: "m-PAM không nhân sóng mang cao tần.",
    exp: "$m$-PAM là điều chế băng gốc 1 chiều với các mức đối xứng $\\pm A, \\pm 3A, \\dots, \\pm(m-1)A$ nhằm tối thiểu hóa năng lượng trung bình."
  },
  {
    id: "th10_002", chapter: 10, topic: "Biểu đồ mắt (Eye Diagram)", source: "Slide Lec09.1 & LectureNotes Mục 10.2", type: "mc",
    q: "Trên <b>biểu đồ mắt</b> của tín hiệu 2-PAM sau bộ lọc phối hợp, hiện tượng “mắt bị hẹp dần / khép lại theo chiều dọc” là dấu hiệu của:",
    svg: { kind: "eye", isi: 0.42, caption: "Biểu đồ mắt bị thu hẹp theo chiều dọc khi ISI/nhiễu tăng cao" },
    opts: [
      "Nhiễu liên ký hiệu (ISI) hoặc tạp âm tăng cao, làm giảm biên độ dự phòng chống nhiễu và tăng BER.",
      "Tốc độ lấy mẫu quá cao.",
      "Hệ thống đang hoạt động hoàn toàn không có nhiễu.",
      "Hiệu suất sử dụng phổ đạt cực đại lý tưởng."
    ],
    ans: 0,
    hint: "Mắt mở rộng = tín hiệu sạch, ít ISI; mắt đóng = nhiễu/ISI nặng.",
    exp: "Khi ISI hoặc tạp âm tăng, các đường cong bị tán rộng làm thu hẹp độ mở mắt theo cả chiều dọc (noise margin) và chiều ngang (jitter margin)."
  },
  {
    id: "th10_003", chapter: 10, topic: "Lựa chọn mã đường truyền", source: "LectureNotes Mục 10.4", type: "mc",
    q: "Trong một đường truyền không truyền được thành phần một chiều (AC-coupled) và cần tự khôi phục xung nhịp mạnh ngay từ dữ liệu nhận được, loại mã đường truyền nào phù hợp nhất?",
    svg: null,
    opts: ["Manchester.", "Unipolar NRZ.", "Bipolar NRZ.", "Hàm hằng số."],
    ans: 0,
    hint: "Vừa có DC = 0, vừa luôn có chuyển mức ở giữa mỗi chu kỳ bit.",
    exp: "Mã <b>Manchester</b> triệt tiêu hoàn toàn thành phần DC và đảm bảo tối thiểu 1 lần chuyển mức trong mỗi bit, giúp khôi phục xung nhịp cực tốt (bù lại cần gấp đôi băng thông NRZ)."
  },
  {
    id: "th10_004", chapter: 10, topic: "Lợi ích & đánh đổi của m-PAM", source: "Slide Lec09.2 & LectureNotes Mục 10.6", type: "ms",
    q: "Khi nâng cấp từ <b>2-PAM</b> lên <b>8-PAM</b> (giữ nguyên tốc độ bit $R_b$ và cùng $E_b/N_0$), chọn tất cả các thay đổi <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Tốc độ ký hiệu giảm 3 lần ($R_s = R_b / 3$).",
      "Băng thông cần thiết giảm 3 lần (hiệu suất phổ tăng 3 lần).",
      "Khoảng cách cực tiểu $d_{\\min}$ giữa các mức liền kề giảm, dẫn đến BER tăng mạnh.",
      "Độ nhạy với nhiễu biên độ giảm đi."
    ],
    ans: [0, 1, 2],
    hint: "Sự đánh đổi giữa băng thông và công suất/độ tin cậy.",
    exp: "8-PAM tiết kiệm gấp 3 lần băng thông nhưng xếp 8 mức trên trục 1D khiến $d_{\\min}$ thu hẹp, đòi hỏi tỷ số $E_b/N_0$ cao hơn nhiều để giữ nguyên BER."
  },
  {
    id: "th10_005", chapter: 10, topic: "So sánh m-PAM và m-ASK", source: "LectureNotes Mục 10.7", type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> khi so sánh $m$-PAM và $m$-ASK:",
    svg: null,
    opts: [
      "$m$-PAM tập trung phổ quanh $0\\,\\text{Hz}$; $m$-ASK tập trung phổ quanh $\\pm f_c$.",
      "Với cùng bộ lọc RRC, hiệu suất phổ của $m$-ASK bằng một nửa $m$-PAM.",
      "Trong kênh vô tuyến bị fading biên độ mạnh, $m$-ASK dễ lỗi hơn $m$-PSK.",
      "$m$-ASK được ưu tiên thay thế hoàn toàn $m$-QAM trong các hệ thống Wi-Fi/5G hiện đại."
    ],
    ans: [0, 1, 2],
    hint: "Các hệ thống hiện đại ưu tiên $m$-QAM hoặc $m$-PSK thay vì $m$-ASK.",
    exp: "Lecture Notes Mục 10.7 nêu rõ $m$-ASK ít được dùng trong truyền thông vô tuyến băng rộng vì nhạy với nhiễu biên độ/fading và kém hiệu quả phổ so với $m$-QAM."
  },
  {
    id: "th10_006", chapter: 10, topic: "Điều chế 2-PAM là đối cực hay trực giao", source: "Đề GK2 2023.1", type: "mc",
    q: "Hai tín hiệu trong không gian tín hiệu <b>2-PAM</b> ($+A p(t)$ và $-A p(t)$) là hai tín hiệu:",
    svg: null,
    opts: ["Đối cực (antipodal).", "Trực giao (orthogonal).", "Vừa trực giao vừa đối cực.", "Không xác định."],
    ans: 0,
    hint: "Hai điểm đối xứng qua gốc tọa độ: $s_2(t) = -s_1(t)$.",
    exp: "Vì $s_2(t) = -s_1(t)$ nên tích vô hướng bằng $-E_s$ (không bằng $0$); hai tín hiệu là <b>đối cực (antipodal)</b>."
  },

  // ---------- Chương 11 (6 câu) ----------
  {
    id: "th11_001", chapter: 11, topic: "Đặc điểm đường bao không đổi của m-PSK", source: "Slide Lec11 & LectureNotes Ch.11", type: "mc",
    q: "Ưu điểm phần cứng lớn của <b>$m$-PSK</b> so với $m$-PAM/$m$-QAM trong truyền thông vệ tinh là gì?",
    svg: null,
    opts: [
      "Mọi ký hiệu đều có cùng năng lượng $E_s$ (đường bao biên độ không đổi), ít bị méo bởi bộ khuếch đại công suất phi tuyến.",
      "Chiếm ít băng thông hơn mọi sơ đồ khác kể cả 64-QAM.",
      "Không cần đồng bộ pha tại phía thu.",
      "Chỉ cần không gian tín hiệu 1 chiều với mọi $m$."
    ],
    ans: 0,
    hint: "Mọi điểm $m$-PSK đều nằm trên cùng một đường tròn bán kính $\\sqrt{E_s}$.",
    exp: "Do biên độ sóng mang không đổi (constant envelope), $m$-PSK làm việc hiệu quả với các bộ khuếch đại bão hòa phi tuyến trên vệ tinh."
  },
  {
    id: "th11_002", chapter: 11, topic: "Điều chế cầu phương I/Q", source: "Slide Lec11 & LectureNotes Mục 11.2", type: "mc",
    q: "Trong bộ thu <b>cầu phương (I/Q)</b> của 4-PSK/$m$-PSK, điều gì cho phép tách riêng chính xác hai nhánh $I$ và $Q$ dù cả hai truyền trên cùng một tần số sóng mang $f_0$?",
    svg: null,
    opts: [
      "Tính trực giao giữa hai sóng mang $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$ trên mỗi chu kỳ ký hiệu $T$.",
      "Sự khác biệt về biên độ đỉnh của hai nhánh.",
      "Việc dùng bộ khuếch đại phi tuyến.",
      "Việc chỉ truyền nhánh I ở chu kỳ chẵn và nhánh Q ở chu kỳ lẻ."
    ],
    ans: 0,
    hint: "$\\int_0^T \\cos(2\\pi f_0 t)\\sin(2\\pi f_0 t)\\,dt = 0$.",
    exp: "Nhờ tính trực giao của $\\cos$ và $\\sin$, bộ trộn đồng bộ + lọc thông thấp/lọc phối hợp ở nhánh I triệt tiêu hoàn toàn thành phần Q và ngược lại."
  },
  {
    id: "th11_003", chapter: 11, topic: "So sánh 2-PSK và 4-PSK", source: "Slide Lec11 & LectureNotes Mục 11.3", type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> khi so sánh <b>4-PSK (QPSK mã Gray)</b> với <b>2-PSK (BPSK)</b> ở cùng tốc độ bit $R_b$:",
    svg: null,
    opts: [
      "4-PSK dùng một nửa băng thông (hiệu suất phổ gấp đôi) so với 2-PSK.",
      "Ở cùng tỷ số $E_b/N_0$, xác suất lỗi bit (BER) của 4-PSK mã Gray bằng đúng BER của 2-PSK.",
      "Xác suất lỗi ký hiệu (SER) của 4-PSK cao hơn xấp xỉ gấp 2 lần BER ở SNR cao.",
      "4-PSK có số chiều không gian tín hiệu bằng $4$."
    ],
    ans: [0, 1, 2],
    hint: "Không gian tín hiệu 4-PSK chỉ có $D = 2$ chiều (I và Q).",
    exp: "QPSK thực chất là 2 kênh BPSK trực giao nên giữ nguyên BER theo $E_b/N_0$ nhưng nhân đôi hiệu suất phổ. Lưu ý $P_e \\approx 2Q - Q^2 \\approx 2P_b$ ở SNR cao."
  },
  {
    id: "th11_004", chapter: 11, topic: "Hiệu ứng khi tăng m trong m-PSK", source: "LectureNotes Mục 11.4", type: "mc",
    q: "Khi tăng bậc điều chế $m$ của $m$-PSK (ví dụ 4 → 8 → 16 → 32) trong khi giữ cố định $E_b/N_0$, điều gì xảy ra?",
    svg: null,
    opts: [
      "Hiệu suất phổ tăng (băng thông giảm) nhưng các góc pha sát nhau hơn, vùng Voronoi hẹp lại khiến BER tăng mạnh.",
      "Cả hiệu suất phổ lẫn độ tin cậy đều tăng.",
      "BER không đổi vì mọi điểm vẫn nằm trên cùng một đường tròn.",
      "Băng thông tăng theo $\\log_2 m$."
    ],
    ans: 0,
    hint: "$d_{\\min} = 2\\sqrt{kE_b}\\sin(\\pi/m)$ giảm mạnh khi $m$ tăng!",
    exp: "Đường tròn bị chia thành $m$ cung ngày càng nhỏ làm thu hẹp góc/vùng Voronoi, dẫn tới BER tăng nhanh nếu không tăng $E_b/N_0$."
  },
  {
    id: "th11_005", chapter: 11, topic: "Cấu trúc bộ giải điều chế m-PSK", source: "LectureNotes Tổng kết Ch.11", type: "mc",
    q: "Thứ tự đúng của các khối xử lý trong bộ giải điều chế <b>$m$-PSK</b> chuẩn là:",
    svg: null,
    opts: [
      "Trộn sóng mang tách I/Q → Lọc thông thấp / lọc phối hợp → Lấy mẫu đồng bộ tại $t = nT$ → Quyết định ML → Ánh xạ ngược về bit.",
      "Ánh xạ ngược → Lọc phối hợp → Tách I/Q → Quyết định ML.",
      "Quyết định ML trực tiếp trên tín hiệu cao tần → Trộn sóng mang.",
      "Chỉ cần bộ lọc thông cao là khôi phục được bit."
    ],
    ans: 0,
    hint: "Phải hạ tần đưa về băng gốc (I/Q) rồi mới lọc/lấy mẫu và quyết định.",
    exp: "Đầu thu $m$-PSK tách thành phần I/Q, qua lọc thông thấp/lọc phối hợp, lấy mẫu đồng bộ mỗi chu kỳ $T$, chọn điểm chòm sao gần nhất (ML) và giải ánh xạ về bit."
  },
  {
    id: "th11_006", chapter: 11, topic: "Phổ của m-PSK (điều chế thông dải)", source: "LectureNotes Ch.11", type: "mc",
    q: "Phổ mật độ công suất của tín hiệu điều chế <b>4-PSK</b> (với sóng mang $f_0 \\ne 0$) tập trung chủ yếu ở đâu?",
    svg: null,
    opts: [
      "Xung quanh tần số sóng mang $+f_0$ và $-f_0$ (tín hiệu thông dải).",
      "Xung quanh tần số $f = 0$ (băng tần cơ sở).",
      "Chỉ tại tần số $2f_0$.",
      "Chỉ tồn tại ở tần số âm."
    ],
    ans: 0,
    hint: "$m$-PSK nhân trực tiếp với sóng mang $\\cos(2\\pi f_0 t)$ và $\\sin(2\\pi f_0 t)$.",
    exp: "Vì là điều chế thông dải tuyến tính, PSD của $m$-PSK tập trung đối xứng quanh $+f_0$ và $-f_0$."
  }
];
