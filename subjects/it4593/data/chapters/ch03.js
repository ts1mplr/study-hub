window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[3] = [
  {
    id: "ch03_001",
    chapter: 3,
    topic: "Tốc độ bit & Thời gian bit",
    source: "LectureNotes Câu 3.1",
    type: "mc",
    q: "Trong hệ thống truyền thông số có tốc độ truyền dòng bit $R_b$, thời gian tồn tại $T_b$ của mỗi bit được xác định bởi:",
    svg: null,
    opts: ["$T_b = R_b$", "$T_b = \\dfrac{1}{R_b}$", "$T_b = R_b^2$", "$T_b = \\dfrac{2}{R_b}$"],
    ans: 1,
    hint: "Số bit mỗi giây là $R_b$, nên mỗi bit chiếm bao nhiêu giây?",
    exp: "Thời gian của 1 bit nghịch đảo với tốc độ bit: $T_b = \\dfrac{1}{R_b}$ [s]."
  },
  {
    id: "ch03_002",
    chapter: 3,
    topic: "Chùm tín hiệu & Ký hiệu",
    source: "LectureNotes Câu 3.2",
    type: "mc",
    q: "Cho một chùm tín hiệu $\\mathcal{M}$ gồm $m$ tín hiệu dùng để truyền $k$ bit dữ liệu đồng thời mỗi ký hiệu. Mối quan hệ giữa $m, k$ và thời gian ký hiệu $T$ là:",
    svg: null,
    opts: [
      "$m = k^2$ và $T = k$",
      "$m = 2^k$ và $T = T_b / k$",
      "$m = 2^k$ và $T = k \\cdot T_b$",
      "$m = k\\cdot T_b$ và $T = 2^k$"
    ],
    ans: 2,
    hint: "Mỗi ký hiệu gom $k$ bit nên tồn tại lâu gấp $k$ lần một bit.",
    exp: "Có $2^k$ tổ hợp nhị phân độ dài $k$ nên $m = 2^k$. Mỗi ký hiệu truyền $k$ bit nên $T = k T_b$ và tốc độ ký hiệu $R_s = R_b / k$."
  },
  {
    id: "ch03_003",
    chapter: 3,
    topic: "Không gian Hamming",
    source: "LectureNotes Câu 3.3",
    type: "mc",
    q: "Trong không gian Hamming $\\mathbb{H}_k$, khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ giữa hai vector nhị phân cùng độ dài được định nghĩa là:",
    svg: null,
    opts: [
      "Tổng bình phương các phần tử khác nhau.",
      "Số lượng vị trí mà tại đó hai chuỗi có cùng giá trị.",
      "Số lượng vị trí mà tại đó hai chuỗi có giá trị khác nhau.",
      "Khoảng cách Euclid thông thường giữa hai vector thực."
    ],
    ans: 2,
    hint: "Ví dụ $d_H(101, 100) = 1$.",
    exp: "Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ là <b>số vị trí bit khác nhau</b> giữa hai chuỗi $\\mathbf{u}$ và $\\mathbf{v}$."
  },
  {
    id: "ch03_004",
    chapter: 3,
    topic: "Chỉ số đánh giá hệ thống",
    source: "LectureNotes Câu 3.4",
    type: "mc",
    q: "Đại lượng nào đo lường trực tiếp tỷ lệ bit bị thu sai trên tổng số bit được truyền qua kênh dẫn?",
    svg: null,
    opts: [
      "Tốc độ truyền dòng bit $R_b$.",
      "Băng thông kênh $B$.",
      "Độ phức tạp (complexity).",
      "Tỷ lệ lỗi bit (BER — Bit Error Rate)."
    ],
    ans: 3,
    hint: "Bit Error Rate là chỉ số độ tin cậy cốt lõi ở tầng vật lý.",
    exp: "<b>BER</b> (Bit Error Rate) đo tỷ lệ bit sai sau khi giải mã/quyết định ở phía thu."
  },
  {
    id: "ch03_005",
    chapter: 3,
    topic: "Điều chế m-PAM",
    source: "LectureNotes Câu 3.5",
    type: "mc",
    q: "Điều chế biên độ xung $m$-PAM (Pulse Amplitude Modulation) có đặc điểm cơ bản nào về không gian tín hiệu và miền tần số?",
    svg: null,
    opts: [
      "Điều chế thông dải 2 chiều.",
      "Điều chế thông dải 1 chiều.",
      "Điều chế băng tần cơ sở (baseband) 1 chiều.",
      "Điều chế băng tần cơ sở (baseband) 2 chiều."
    ],
    ans: 2,
    hint: "$m$-PAM không nhân sóng mang $\\cos(2\\pi f_0 t)$ và chỉ thay đổi biên độ của 1 xung cơ sở.",
    exp: "$m$-PAM là điều chế <b>băng gốc (baseband) 1 chiều</b> (tập trung quanh $f = 0$)."
  },
  {
    id: "ch03_006",
    chapter: 3,
    topic: "Chuỗi nhị phân lý tưởng",
    source: "LectureNotes Câu 3.6",
    type: "ms",
    q: "Chọn tất cả các điều kiện mô tả đúng một chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng:",
    svg: null,
    opts: [
      "Các bit độc lập thống kê với nhau.",
      "$P(u[i] = 0) = P(u[i] = 1) = 0.5$.",
      "$P(u[i] = 1) = 1,\\; P(u[i] = 0) = 0$.",
      "Chuỗi bit phải lặp lại theo một chu kỳ xác định."
    ],
    ans: [0, 1],
    hint: "i.i.d. Bernoulli(0.5).",
    exp: "Chuỗi nhị phân ngẫu nhiên lý tưởng có các bit <b>độc lập thống kê</b> và <b>đồng xác suất</b> $P(0) = P(1) = 0.5$."
  },
  {
    id: "ch03_007",
    chapter: 3,
    topic: "Gán nhãn nhị phân & Tạo xung",
    source: "LectureNotes Câu 3.7 & 3.10",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về quá trình gán nhãn nhị phân ($e: \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$) và mã Gray:",
    svg: null,
    opts: [
      "Gán nhãn nhị phân là phép ánh xạ 1–1 giữa các vector $k$ bit trong $\\mathbb{H}_k$ và $m = 2^k$ tín hiệu trong $\\mathcal{M}$.",
      "Gán nhãn Gray giúp giảm số bit sai trung bình khi xảy ra nhầm lẫn giữa các ký hiệu lân cận.",
      "Gán nhãn Gray làm tất cả tín hiệu trong chùm $\\mathcal{M}$ có cùng năng lượng.",
      "Bộ tạo dạng xung sinh ra dạng sóng truyền $s(t)$ có đặc tính phổ/băng thông phù hợp với kênh."
    ],
    ans: [0, 1, 3],
    hint: "Năng lượng tín hiệu do biên độ/cấu trúc chùm $\\mathcal{M}$ quyết định, không do gán nhãn.",
    exp: "Gán nhãn nhị phân là song ánh giữa $\\mathbb{H}_k$ và $\\mathcal{M}$; mã Gray sắp xếp để hai ký hiệu kề nhau chỉ khác đúng 1 bit nhằm giảm BER (không làm thay đổi năng lượng tín hiệu)."
  },
  {
    id: "ch03_008",
    chapter: 3,
    topic: "Khoảng cách Hamming",
    source: "LectureNotes Câu 3.8",
    type: "sa",
    q: "Cho hai vector nhị phân $\\mathbf{u} = (10110)$ và $\\mathbf{v} = (11011)$. Tính khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$?",
    svg: null,
    ans: 3,
    tol: 0.001,
    unit: "",
    disp: "3",
    hint: "So sánh từng vị trí bit từ trái sang phải.",
    exp: "Vị trí khác nhau: bit thứ 2 ($0\\ne 1$), bit thứ 3 ($1\\ne 0$), bit thứ 5 ($0\\ne 1$).<br>Vậy $d_H(\\mathbf{u}, \\mathbf{v}) = 3$."
  },
  {
    id: "ch03_009",
    chapter: 3,
    topic: "Không gian Hamming",
    source: "LectureNotes Bài tập 3.4 & Câu 3.13",
    type: "sa",
    q: "Trong không gian Hamming $\\mathbb{H}_3$ ($k = 3$), có bao nhiêu cặp (không phân biệt thứ tự) các vector $\\{\\mathbf{u}, \\mathbf{v}\\}$ thỏa mãn $d_H(\\mathbf{u}, \\mathbf{v}) = 1$?",
    svg: null,
    ans: 12,
    tol: 0.001,
    unit: "cặp",
    disp: "12 cặp",
    hint: "Số cạnh của hình lập phương $k$ chiều là $k \\cdot 2^{k-1}$.",
    exp: "Mỗi vector trong $2^k$ vector có đúng $k$ lân cận ở khoảng cách 1; chia đôi vì không xét thứ tự: $\\frac{k\\cdot 2^k}{2} = k\\cdot 2^{k-1} = 3 \\times 2^2 = 12$ cặp."
  },
  {
    id: "ch03_010",
    chapter: 3,
    topic: "Gán nhãn Gray 4-PSK",
    source: "LectureNotes Câu 3.9",
    type: "mc",
    q: "Cho 4 tín hiệu 4-PSK xếp theo vòng tròn pha $0,\\; \\pi/2,\\; \\pi,\\; 3\\pi/2$: $$\\begin{aligned} s_1 &\\leftrightarrow V P_T \\cos(2\\pi f_0 t), & s_2 &\\leftrightarrow V P_T \\sin(2\\pi f_0 t), \\\\ s_3 &\\leftrightarrow -V P_T \\cos(2\\pi f_0 t), & s_4 &\\leftrightarrow -V P_T \\sin(2\\pi f_0 t). \\end{aligned}$$ Cách gán nhãn <b>Gray</b> nào dưới đây là hợp lệ?",
    svg: null,
    opts: [
      "$s_1\\leftrightarrow 1,\\; s_2\\leftrightarrow 0,\\; s_3\\leftrightarrow 10,\\; s_4\\leftrightarrow 01$",
      "$s_1\\leftrightarrow 10,\\; s_2\\leftrightarrow 11,\\; s_3\\leftrightarrow 01,\\; s_4\\leftrightarrow 00$",
      "$s_1\\leftrightarrow 00,\\; s_2\\leftrightarrow 01,\\; s_3\\leftrightarrow 10,\\; s_4\\leftrightarrow 11$",
      "$s_1\\leftrightarrow 10,\\; s_2\\leftrightarrow 01,\\; s_3\\leftrightarrow 10,\\; s_4\\leftrightarrow 11$"
    ],
    ans: 1,
    hint: "Hai tín hiệu kề nhau trên vòng tròn (kể cả $s_4$ và $s_1$) chỉ được phép khác nhau 1 bit.",
    exp: "Kiểm tra phương án B: $10 \\to 11$ (khác 1 bit), $11 \\to 01$ (khác 1 bit), $01 \\to 00$ (khác 1 bit), $00 \\to 10$ (khác 1 bit). Phương án C là mã nhị phân tự nhiên ($01$ và $10$ khác tới 2 bit)."
  },
  {
    id: "ch03_011",
    chapter: 3,
    topic: "Tính chất chuỗi nhị phân lý tưởng",
    source: "LectureNotes Câu 3.11",
    type: "ms",
    q: "Với chuỗi bit ngẫu nhiên lý tưởng $u[i] \\in \\{0, 1\\}$ độc lập đồng xác suất, chọn tất cả khẳng định <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "$E\\{u[i]\\} = 1/2$ với mọi $i$.",
      "$E\\{u[i]^2\\} = 1/4$ với mọi $i$.",
      "Xác suất xuất hiện một bit tại vị trí $i$ không phụ thuộc vào bit tại vị trí $j \\ne i$.",
      "Phương sai $\\mathrm{Var}(u[i]) = 1/4$ với mọi $i$."
    ],
    ans: [0, 2, 3],
    hint: "Vì $u[i] \\in \\{0, 1\\}$ nên $u[i]^2 = u[i]$!",
    exp: "$E\\{u[i]\\} = 0.5$, $E\\{u[i]^2\\} = E\\{u[i]\\} = 0.5$ (không phải $1/4$). Phương sai $\\mathrm{Var}(u[i]) = E\\{u^2\\} - (E\\{u\\})^2 = 0.5 - 0.25 = 0.25 = 1/4$."
  },
  {
    id: "ch03_012",
    chapter: 3,
    topic: "Tiên đề khoảng cách Hamming",
    source: "LectureNotes Câu 3.12",
    type: "ms",
    q: "Chọn tất cả các tính chất metric <b>ĐÚNG</b> của khoảng cách Hamming $d_H$ trên $\\mathbb{H}_k$:",
    svg: null,
    opts: [
      "Tính đối xứng: $d_H(\\mathbf{u}, \\mathbf{v}) = d_H(\\mathbf{v}, \\mathbf{u})$.",
      "$d_H(\\mathbf{u}, \\mathbf{v}) = 0 \\iff \\mathbf{u} = \\mathbf{v}$.",
      "$d_H(\\mathbf{u}, \\mathbf{0}) = 0$ với mọi $\\mathbf{u} \\in \\mathbb{H}_k$.",
      "Bất đẳng thức tam giác: $d_H(\\mathbf{u}, \\mathbf{v}) \\le d_H(\\mathbf{u}, \\mathbf{w}) + d_H(\\mathbf{w}, \\mathbf{v})$."
    ],
    ans: [0, 1, 3],
    hint: "$d_H(\\mathbf{u}, \\mathbf{0})$ là trọng số Hamming (số bit 1 trong $\\mathbf{u}$).",
    exp: "Khoảng cách Hamming là một metric nên thỏa đối xứng, xác định dương và bất đẳng thức tam giác. Câu C sai vì $d_H(\\mathbf{u}, \\mathbf{0})$ bằng số bit 1 trong $\\mathbf{u}$."
  },
  {
    id: "ch03_013",
    chapter: 3,
    topic: "Mã Hamming (7,4)",
    source: "LectureNotes Câu 3.14",
    type: "sa",
    q: "Bộ mã sửa lỗi Hamming $(7,4)$ được định nghĩa như sau: với mỗi thông điệp $\\mathbf{m} = (m_0, m_1, m_2, m_3)$, ta thêm 3 bit kiểm tra để tạo thành từ mã $\\mathbf{c} = (m_0, m_1, m_2, m_3, p_1, p_2, p_3)$, trong đó $$\\begin{cases} p_1 = m_1 + m_2 + m_3 \\;(\\text{mod } 2), \\\\ p_2 = m_0 + m_2 + m_3 \\;(\\text{mod } 2), \\\\ p_3 = m_0 + m_1 + m_2 \\;(\\text{mod } 2). \\end{cases}$$ Cho hai thông điệp $\\mathbf{m}_1 = (1, 0, 1, 0)$ và $\\mathbf{m}_2 = (0, 1, 0, 1)$ thuộc $\\mathbb{H}_4$, tính khoảng cách Hamming $d_H(\\mathbf{c}_1, \\mathbf{c}_2)$ giữa hai từ mã tương ứng?",
    svg: null,
    ans: 7,
    tol: 0.001,
    unit: "",
    disp: "7",
    hint: "Tính lần lượt $(p_1, p_2, p_3)$ cho từng thông điệp theo phép cộng mod 2.",
    exp: "Với $\\mathbf{m}_1 = (1,0,1,0)$: $p_1=0+1+0=1$, $p_2=1+1+0=0$, $p_3=1+0+1=0 \\Rightarrow \\mathbf{c}_1 = (1,0,1,0,1,0,0)$.<br>Với $\\mathbf{m}_2 = (0,1,0,1)$: $p_1=1+0+1=0$, $p_2=0+0+1=1$, $p_3=0+1+0=1 \\Rightarrow \\mathbf{c}_2 = (0,1,0,1,0,1,1)$.<br>Hai từ mã khác nhau ở cả 7 vị trí nên $d_H(\\mathbf{c}_1, \\mathbf{c}_2) = 7$."
  },
  {
    id: "ch03_014",
    chapter: 3,
    topic: "Nhận dạng phương pháp điều chế",
    source: "LectureNotes Câu 3.15",
    type: "mc",
    q: "Chùm tín hiệu $$\\mathcal{M} = \\{\\pm 3VP_T(t)\\cos(2\\pi f_0 t),\\; \\pm VP_T(t)\\cos(2\\pi f_0 t)\\}$$ thuộc phương pháp điều chế nào?",
    svg: null,
    opts: ["Điều chế biên độ xung (PAM).", "Điều chế dịch pha (PSK).", "Điều chế dịch biên độ (ASK).", "Điều chế dịch tần số (FSK)."],
    ans: 2,
    hint: "Có sóng mang $\\cos(2\\pi f_0 t)$ và các mức biên độ khác nhau ($\\pm V, \\pm 3V$).",
    exp: "Vì tín hiệu có sóng mang cao tần $\\cos(2\\pi f_0 t)$ (thông dải) và 4 giá trị biên độ có dấu khác nhau nên đây là điều chế <b>4-ASK</b>."
  },
  {
    id: "ch03_015",
    chapter: 3,
    topic: "Điều chế 4-ASK",
    source: "LectureNotes Câu 3.16",
    type: "ms",
    q: "Chọn tất cả phát biểu <b>ĐÚNG</b> về điều chế dịch biên độ <b>4-ASK</b>:",
    svg: null,
    opts: [
      "Mỗi ký hiệu biểu diễn $k = 2$ bit nhị phân.",
      "Dữ liệu nhị phân được biểu diễn theo 4 giá trị thay đổi của biên độ sóng mang.",
      "Dữ liệu nhị phân được biểu diễn theo 4 giá trị thay đổi của tần số sóng mang.",
      "Tốc độ ký hiệu $R_s$ của 4-ASK gấp đôi tốc độ bit $R_b$."
    ],
    ans: [0, 1],
    hint: "$R_s = R_b / k = R_b / 2$.",
    exp: "4-ASK có $m = 4 \\Rightarrow k = 2$ bit/ký hiệu, mã hóa theo biên độ sóng mang. Tốc độ ký hiệu chỉ bằng <b>một nửa</b> tốc độ bit ($R_s = R_b / 2$)."
  },
  {
    id: "ch03_016",
    chapter: 3,
    topic: "Điều chế 2-FSK",
    source: "LectureNotes Câu 3.17",
    type: "mc",
    q: "Trong phương pháp điều chế nào hai giá trị nhị phân <code>0</code> và <code>1</code> được biểu diễn bằng hai tần số sóng mang $f_1, f_2$ khác nhau?",
    svg: null,
    opts: ["Điều chế dịch pha 2-PSK.", "Điều chế biên độ 2-ASK.", "Điều chế dịch tần số 2-FSK.", "Điều chế biên độ xung PAM."],
    ans: 2,
    hint: "Frequency Shift Keying.",
    exp: "<b>2-FSK</b> (Frequency Shift Keying) ánh xạ bit <code>0</code>/<code>1</code> vào hai tín hiệu sóng mang có tần số $f_1 \\ne f_2$."
  },
  {
    id: "ch03_017",
    chapter: 3,
    topic: "Tốc độ bit PCM",
    source: "LectureNotes Bài tập 3.6",
    type: "sa",
    q: "Một tín hiệu tương tự được lấy mẫu tại $f_s = 8\\,\\text{kHz}$ và lượng tử hóa đều bằng $n = 3$ bit/mẫu. Tính tốc độ bit $R_b$ đầu ra?",
    svg: null,
    ans: 24,
    tol: 0.01,
    unit: "kbps",
    disp: "24 kbps",
    hint: "$R_b = n \\cdot f_s$.",
    exp: "$$R_b = n \\cdot f_s = 3 \\times 8\\,\\text{kHz} = 24\\,\\text{kbps}$$"
  },
  {
    id: "ch03_018",
    chapter: 3,
    topic: "Lỗi truyền & Khoảng cách Hamming",
    source: "LectureNotes Bài tập 3.7",
    type: "sa",
    q: "Chuỗi bit phát $\\mathbf{u} = (10101010)$ qua kênh nhiễu thu được $\\hat{\\mathbf{u}} = (10100010)$. Tính tỷ lệ lỗi bit (BER) của khung 8 bit này?",
    svg: null,
    ans: 0.125,
    tol: 0.01,
    unit: "",
    disp: "0.125 (= 1/8 = 12.5%)",
    hint: "$\\mathrm{BER} = d_H(\\mathbf{u}, \\hat{\\mathbf{u}}) / N$. Có thể nhập <code>1/8</code>.",
    exp: "Hai chuỗi chỉ khác nhau 1 bit (vị trí thứ 5), nên $d_H = 1$.<br>$$\\mathrm{BER} = \\frac{1}{8} = 0.125$$"
  }
];
