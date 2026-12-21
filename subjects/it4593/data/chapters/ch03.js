window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[3] = [
  {
    id: "ch03_001",
    chapter: 3,
    topic: "Tốc độ bit & Thời gian bit",
    source: "LectureNotes Câu 3.1",
    type: "mc",
    q: "Trong hệ thống truyền thông kỹ thuật số, chuỗi dữ liệu nhị phân được đặc trưng bởi tốc độ truyền dòng bit $R_b$. Thời gian tồn tại của mỗi bit ($T_b$) được xác định như thế nào?",
    svg: null,
    opts: [
      "$T_b = R_b$",
      "$T_b = \\dfrac{1}{R_b}$",
      "$T_b = R_b^2$",
      "$T_b = \\dfrac{2}{R_b}$"
    ],
    ans: 1,
    hint: "Số bit truyền trong mỗi giây là $R_b$, vậy mỗi bit chiếm bao nhiêu giây?",
    exp: "Thời gian tồn tại của 1 bit nghịch đảo với tốc độ bit: $T_b = \\dfrac{1}{R_b}$ [s]."
  },
  {
    id: "ch03_002",
    chapter: 3,
    topic: "Chùm tín hiệu & Ký hiệu",
    source: "LectureNotes Câu 3.2",
    type: "mc",
    q: "Cho một chùm tín hiệu $\\mathcal{M}$ gồm $m$ tín hiệu được sử dụng để truyền $k$ bit dữ liệu đồng thời. Mối quan hệ giữa số lượng tín hiệu $m$ và số bit $k$ là gì, và khoảng thời gian tồn tại của mỗi ký hiệu $T$ là bao nhiêu?",
    svg: null,
    opts: [
      "$m = k^2$ và $T = k$",
      "$m = 2^k$ và $T = \\dfrac{T_b}{k}$",
      "$m = 2^k$ và $T = k \\times T_b$",
      "$m = k \\times T_b$ và $T = 2^k$"
    ],
    ans: 2,
    hint: "Mỗi ký hiệu gom $k$ bit nên tồn tại lâu gấp $k$ lần một bit.",
    exp: "Có $2^k$ tổ hợp nhị phân độ dài $k$ nên $m = 2^k$. Mỗi ký hiệu truyền đồng thời $k$ bit nên $T = k \\times T_b$ (và tốc độ ký hiệu $R_s = R_b / k$)."
  },
  {
    id: "ch03_003",
    chapter: 3,
    topic: "Không gian Hamming",
    source: "LectureNotes Câu 3.3",
    type: "mc",
    q: "Trong không gian Hamming, khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ giữa hai véc-tơ nhị phân $\\mathbf{u}$ và $\\mathbf{v}$ có cùng độ dài được định nghĩa là gì?",
    svg: null,
    opts: [
      "Tổng bình phương các phần tử khác nhau.",
      "Số lượng vị trí mà tại đó hai chuỗi có cùng giá trị.",
      "Số lượng vị trí mà tại đó hai chuỗi khác nhau.",
      "Khoảng cách Euclid giữa hai véc-tơ."
    ],
    ans: 2,
    hint: "Ví dụ $d_H(101, 100) = 1$.",
    exp: "Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ là <b>số lượng vị trí mà tại đó hai chuỗi khác nhau</b>."
  },
  {
    id: "ch03_004",
    chapter: 3,
    topic: "Chỉ số đánh giá hệ thống",
    source: "LectureNotes Câu 3.4",
    type: "mc",
    q: "Đại lượng nào sau đây là một trong những chỉ số quan trọng được sử dụng để đánh giá chất lượng của hệ thống truyền thông kỹ thuật số, đo lường tỷ lệ bit bị sai trong một dãy bit được truyền qua kênh truyền dẫn?",
    svg: null,
    opts: [
      "Tốc độ truyền dòng bit $R_b$",
      "Băng thông kênh $B$",
      "Độ phức tạp (complexity)",
      "Tỷ lệ lỗi bit (BER)"
    ],
    ans: 3,
    hint: "Bit Error Rate là chỉ số đánh giá độ tin cậy cốt lõi ở tầng vật lý.",
    exp: "<b>BER</b> (Bit Error Rate) đo lường tỷ lệ bit bị sai trên tổng số bit truyền qua kênh dẫn."
  },
  {
    id: "ch03_005",
    chapter: 3,
    topic: "Điều chế m-PAM",
    source: "LectureNotes Câu 3.5",
    type: "mc",
    q: "Điều chế biên độ xung $m$-PAM (Pulse Amplitude Modulation) có đặc điểm cơ bản nào sau đây về không gian tín hiệu và miền tần số?",
    svg: null,
    opts: [
      "Điều chế thông dải 2 chiều.",
      "Điều chế thông dải 1 chiều.",
      "Điều chế băng tần cơ sở (baseband) 1 chiều.",
      "Điều chế băng tần cơ sở (baseband) 2 chiều."
    ],
    ans: 2,
    hint: "$m$-PAM không nhân sóng mang $\\cos(2\\pi f_0 t)$ và chỉ thay đổi biên độ của 1 hàm cơ sở.",
    exp: "$m$-PAM là phương pháp điều chế <b>băng tần cơ sở (baseband) 1 chiều</b> (phổ tập trung quanh $f = 0$)."
  },
  {
    id: "ch03_006",
    chapter: 3,
    topic: "Chuỗi nhị phân lý tưởng",
    source: "LectureNotes Câu 3.6",
    type: "ms",
    q: "Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng được đặc trưng bởi hai điều kiện cơ bản. Điều kiện nào sau đây mô tả đúng chuỗi dữ liệu nhị phân lý tưởng?",
    svg: null,
    opts: [
      "Các bit độc lập thống kê với nhau.",
      "$P(u[i] = 0) = P(u[i] = 1) = 0.5$",
      "$P(u[i] = 1) = 1,\\; P(u[i] = 0) = 0$",
      "Chuỗi bit phải có chu kỳ xác định."
    ],
    ans: [0, 1],
    hint: "Chuỗi ngẫu nhiên Bernoulli(0.5) độc lập cùng phân phối (i.i.d.).",
    exp: "Chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng gồm các bit <b>độc lập thống kê với nhau</b> và <b>đồng xác suất</b> $P(u[i] = 0) = P(u[i] = 1) = 0.5$."
  },
  {
    id: "ch03_007",
    chapter: 3,
    topic: "Gán nhãn nhị phân & Tạo xung",
    source: "LectureNotes Câu 3.7",
    type: "ms",
    q: "Trong kiến trúc hệ thống truyền thông số, quá trình “Gắn nhãn nhị phân” ($e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$) và “Bộ tạo xung” đóng vai trò gì?",
    svg: null,
    opts: [
      "Gắn nhãn nhị phân sử dụng gán nhãn Gray để giảm số bit sai khi nhầm lẫn giữa các ký hiệu lân cận.",
      "Gắn nhãn nhị phân là một quá trình ánh xạ 1-1 giữa các véc-tơ nhị phân $k$-bit trong không gian Hamming $\\mathbb{H}_k$ và tín hiệu trong chùm tín hiệu $\\mathcal{M}$.",
      "Bộ tạo dạng xung sinh ra dạng sóng truyền có băng thông phù hợp.",
      "Bộ tạo dạng xung mã hóa dữ liệu nhị phân thành các tín hiệu tương tự."
    ],
    ans: [0, 1, 2],
    hint: "Bộ tạo dạng xung chỉ tác động lên dạng xung của từng ký hiệu để định hình phổ/băng thông, không thực hiện bước ánh xạ bit thành ký hiệu.",
    exp: "Gắn nhãn nhị phân là phép ánh xạ 1–1 giữa $\\mathbb{H}_k$ và chùm $\\mathcal{M}$, thường dùng mã Gray để giảm số bit sai khi nhầm giữa các ký hiệu lân cận (A, B). Bộ tạo dạng xung sinh ra dạng sóng truyền $s(t)$ có băng thông phù hợp với kênh (C). Phương án D mô tả chung cả bộ điều chế phía phát chứ không phải riêng bộ tạo dạng xung."
  },
  {
    id: "ch03_008",
    chapter: 3,
    topic: "Khoảng cách Hamming",
    source: "LectureNotes Câu 3.8",
    type: "ms",
    q: "Cho hai véc-tơ nhị phân $\\mathbf{u} = (10110)$ và $\\mathbf{v} = (11011)$. Hãy xác định khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ và ứng dụng của khái niệm này.",
    svg: null,
    opts: [
      "Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ là số lượng vị trí mà hai chuỗi giống nhau.",
      "Khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ là số lượng vị trí mà hai chuỗi khác nhau.",
      "$d_H(\\mathbf{u}, \\mathbf{v}) = 3$",
      "Khoảng cách Hamming được sử dụng trong lý thuyết mã hóa để xác định khả năng phát hiện và sửa lỗi của các mã."
    ],
    ans: [1, 2, 3],
    hint: "So sánh từng bit của $(10110)$ và $(11011)$ từ trái sang phải.",
    exp: "Khoảng cách Hamming là số vị trí khác nhau (B). Hai chuỗi khác nhau ở vị trí thứ 2 ($0 \\ne 1$), thứ 3 ($1 \\ne 0$) và thứ 5 ($0 \\ne 1$) nên $d_H(\\mathbf{u}, \\mathbf{v}) = 3$ (C). Trong lý thuyết mã hóa, khoảng cách Hamming tối thiểu quyết định khả năng phát hiện và sửa lỗi của mã (D)."
  },
  {
    id: "ch03_010",
    chapter: 3,
    topic: "Gán nhãn Gray 4-PSK",
    source: "LectureNotes Câu 3.9",
    type: "mc",
    q: "Cho chùm tín hiệu $$\\begin{aligned} \\mathcal{M} = \\{ &s_1(t) = VP_T\\cos(2\\pi f_0 t), \\; s_2(t) = VP_T\\sin(2\\pi f_0 t), \\\\ &s_3(t) = -VP_T\\cos(2\\pi f_0 t), \\; s_4(t) = -VP_T\\cos(2\\pi f_0 t + \\tfrac{\\pi}{2}) \\}. \\end{aligned}$$ Cách gán nhãn Hamming nào sau đây là đúng?",
    svg: null,
    opts: [
      "$s_1 \\leftrightarrow 1,\\; s_2 \\leftrightarrow 0,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 01$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 11,\\; s_3 \\leftrightarrow 01,\\; s_4 \\leftrightarrow 00$",
      "$s_1 \\leftrightarrow 00,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$",
      "$s_1 \\leftrightarrow 10,\\; s_2 \\leftrightarrow 01,\\; s_3 \\leftrightarrow 10,\\; s_4 \\leftrightarrow 11$"
    ],
    ans: 1,
    hint: "Hai tín hiệu kề nhau trên vòng tròn pha 4-PSK (kể cả $s_4$ và $s_1$) chỉ được phép khác nhau 1 bit (gán nhãn Gray).",
    exp: "Kiểm tra gán nhãn Gray ở phương án B: $10 \\to 11$ (khác 1 bit), $11 \\to 01$ (khác 1 bit), $01 \\to 00$ (khác 1 bit), $00 \\to 10$ (khác 1 bit). Phương án A sai độ dài nhãn, D trùng nhãn $10$, C là nhị phân tự nhiên ($01$ và $10$ khác 2 bit).<br><i>(Lưu ý: giáo trình gốc in nhầm $s_4(t) = -VP_T\\cos(2\\pi f_0 t + \\pi/2)$, vốn bằng $+VP_T\\sin(2\\pi f_0 t) = s_2(t)$; ý của đề 4-PSK là $s_4(t) = -VP_T\\sin(2\\pi f_0 t)$, tức $+VP_T\\cos(2\\pi f_0 t + \\pi/2)$.)</i>"
  },
  {
    id: "ch03_019",
    chapter: 3,
    topic: "Gán nhãn nhị phân & Mã Gray",
    source: "LectureNotes Câu 3.10",
    type: "ms",
    q: "Quá trình Gán nhãn nhị phân ($e : \\mathbb{H}_k \\leftrightarrow \\mathcal{M}$) và vai trò của Gán nhãn Gray trong hệ thống truyền thông số là gì?",
    svg: null,
    opts: [
      "Gán nhãn nhị phân là quá trình chuyển chuỗi nhị phân $u_T$ thành tín hiệu tương tự $s(t)$",
      "Gán nhãn Gray đảm bảo rằng tất cả các ký hiệu trong chùm tín hiệu $\\mathcal{M}$ có cùng năng lượng",
      "Gán nhãn nhị phân là một phép ánh xạ 1–1 giữa các véc-tơ nhị phân $k$-bit trong không gian và các tín hiệu trong chùm",
      "Gán nhãn Gray thường được sử dụng để giảm số bit sai khi có sự nhầm lẫn giữa các ký hiệu lân cận ở phía thu"
    ],
    ans: [2, 3],
    hint: "Năng lượng tín hiệu do biên độ/dạng sóng của chùm $\\mathcal{M}$ quyết định, không do cách gán nhãn bit.",
    exp: "Gán nhãn nhị phân là song ánh 1–1 giữa $\\mathbb{H}_k$ và $\\mathcal{M}$ (C), còn gán nhãn Gray sắp xếp sao cho hai ký hiệu lân cận chỉ khác đúng 1 bit nhằm giảm BER khi thu nhầm (D). Phương án A mô tả toàn bộ quá trình điều chế số (gồm cả bộ tạo dạng xung), còn B sai vì gán nhãn không thay đổi năng lượng của tín hiệu."
  },
  {
    id: "ch03_011",
    chapter: 3,
    topic: "Tính chất chuỗi nhị phân lý tưởng",
    source: "LectureNotes Câu 3.11",
    type: "ms",
    q: "Xét một chuỗi dữ liệu nhị phân ngẫu nhiên lý tưởng $$\\mathbf{u}_T = (u_T[0], u_T[1], u_T[2], \\ldots, u_T[i], \\ldots),$$ trong đó mỗi $u_T[i] \\in \\{0, 1\\}$ và các phần tử độc lập nhau. Trong các phát biểu sau đây, những phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "$E\\{u_T[i]\\} = \\dfrac{1}{2},\\; \\forall i$.",
      "$E\\{u_T[i]^2\\} = \\dfrac{1}{4},\\; \\forall i$.",
      "Trong miền tần số, phổ năng lượng của chuỗi phân bố đều trên toàn dải.",
      "Xác suất xuất hiện của một bit tại vị trí $i$ không phụ thuộc vào giá trị của bất kỳ bit nào khác tại vị trí $j$ với $j \\ne i$."
    ],
    ans: [0, 3],
    hint: "Vì $u_T[i] \\in \\{0, 1\\}$ nên $u_T[i]^2 = u_T[i]$; đồng thời kiểm tra thành phần một chiều (DC) khi $E\\{u_T[i]\\} = 1/2 \\ne 0$.",
    exp: "Phát biểu A đúng ($E\\{u_T[i]\\} = 1/2$) và D đúng (do các bit độc lập thống kê).<br>• B sai vì $u_T[i]^2 = u_T[i]$ nên $E\\{u_T[i]^2\\} = 1/2$ (không phải $1/4$).<br>• C sai chặt chẽ vì $u_T[i] \\in \\{0, 1\\}$ có trung bình khác $0$, do đó mật độ phổ công suất chứa thêm các xung Dirac tại thành phần DC $f = 0$ (chỉ sau khi trừ trung bình hoặc ánh xạ sang $\\{-1, +1\\}$ phổ rời rạc mới phẳng đều trên toàn dải)."
  },
  {
    id: "ch03_012",
    chapter: 3,
    topic: "Tiên đề khoảng cách Hamming",
    source: "LectureNotes Câu 3.12",
    type: "ms",
    q: "Xét không gian Hamming $$\\mathbb{H}_k = \\{(u_0, u_1, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}.$$ Trong các phát biểu sau đây, những phát biểu nào là chính xác?",
    svg: null,
    opts: [
      "$\\forall \\mathbf{u}, \\mathbf{v} \\in \\mathbb{H}_k,\\; d_H(\\mathbf{u}, \\mathbf{v}) = d_H(\\mathbf{v}, \\mathbf{u})$.",
      "$\\forall \\mathbf{u}, \\mathbf{v} \\in \\mathbb{H}_k,\\;$ $d_H(\\mathbf{u}, \\mathbf{v}) = 0$ $\\iff$ $\\mathbf{u} = \\mathbf{v}$.",
      "$\\forall \\mathbf{u} \\in \\mathbb{H}_k,\\; d_H(\\mathbf{u}, \\mathbf{0}) = 0$.",
      "$\\forall \\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in \\mathbb{H}_k,\\; d_H(\\mathbf{u}, \\mathbf{v}) \\le d_H(\\mathbf{u}, \\mathbf{w}) + d_H(\\mathbf{w}, \\mathbf{v})$."
    ],
    ans: [0, 1, 3],
    hint: "$d_H(\\mathbf{u}, \\mathbf{0})$ chính là trọng số Hamming (số bit 1 trong $\\mathbf{u}$).",
    exp: "Khoảng cách Hamming là một metric nên thỏa tính đối xứng (A), xác định dương (B) và bất đẳng thức tam giác (D). Phương án C sai vì $d_H(\\mathbf{u}, \\mathbf{0})$ bằng số lượng bit $1$ trong $\\mathbf{u}$, chỉ bằng $0$ khi $\\mathbf{u} = \\mathbf{0}$."
  },
  {
    id: "ch03_020",
    chapter: 3,
    topic: "Không gian Hamming",
    source: "LectureNotes Câu 3.13",
    type: "mc",
    q: "Xét không gian Hamming $$\\mathbb{H}_k = \\{(u_0, u_1, \\ldots, u_{k-1}) \\mid u_i \\in \\mathbb{Z}_2\\}.$$ Có bao nhiêu bộ hai vector $\\mathbf{u}$ và $\\mathbf{v}$ thỏa mãn $d_H(\\mathbf{u}, \\mathbf{v}) = 1$?",
    svg: null,
    opts: [
      "$2^k$",
      "$k2^{k-1}$",
      "$2^{k-1}$",
      "$k$"
    ],
    ans: 1,
    hint: "Đếm số cạnh của hình siêu lập phương $k$ chiều (mỗi đỉnh trong $2^k$ đỉnh nối với $k$ đỉnh kề).",
    exp: "Mỗi vector trong $2^k$ vector của $\\mathbb{H}_k$ có đúng $k$ lân cận ở khoảng cách Hamming bằng $1$. Vì không phân biệt thứ tự $\\{\\mathbf{u}, \\mathbf{v}\\}$ nên số cặp là $$\\frac{k \\cdot 2^k}{2} = k2^{k-1}.$$ <i>(Lưu ý: nếu tính cặp có thứ tự thì là $k2^k$, không có trong 4 phương án.)</i>"
  },
  {
    id: "ch03_013",
    chapter: 3,
    topic: "Mã Hamming (7,4)",
    source: "LectureNotes Câu 3.14",
    type: "mc",
    q: "Bộ mã sửa lỗi Hamming $(7, 4)$ được định nghĩa như sau: Với mỗi thông điệp $\\mathbf{m}$ (vector dữ liệu) có chiều dài $4$, $$\\mathbf{m} = (m_0, m_1, m_2, m_3),$$ ta thêm vào $3$ bit kiểm tra để tạo thành từ mã $$\\mathbf{c} = (m_0, m_1, m_2, m_3, p_1, p_2, p_3),$$ trong đó $$\\begin{cases} p_1 = m_1 + m_2 + m_3 \\pmod{2}, \\\\ p_2 = m_0 + m_2 + m_3 \\pmod{2}, \\\\ p_3 = m_0 + m_1 + m_2 \\pmod{2}. \\end{cases}$$ Cho hai thông điệp $$\\mathbf{m}_1 = (1, 0, 1, 0), \\qquad \\mathbf{m}_2 = (0, 1, 0, 1)$$ thuộc $\\mathbb{H}_4 = \\mathbb{Z}_2^4$, khoảng cách Hamming giữa hai từ mã tương ứng $\\mathbf{c}_1$ và $\\mathbf{c}_2$ là:",
    svg: null,
    opts: [
      "3",
      "1",
      "2",
      "7"
    ],
    ans: 3,
    hint: "Tính lần lượt 3 bit kiểm tra $(p_1, p_2, p_3)$ cho từng thông điệp theo phép cộng modulo 2 rồi so sánh cả 7 bit.",
    exp: "Tính các bit kiểm tra theo phép cộng modulo $2$:<br>• Với $\\mathbf{m}_1 = (1, 0, 1, 0)$:<br>$$p_1 = 0 + 1 + 0 = 1, \\quad p_2 = 1 + 1 + 0 = 0, \\quad p_3 = 1 + 0 + 1 = 0$$<br>nên $\\mathbf{c}_1 = (1, 0, 1, 0, 1, 0, 0)$.<br>• Với $\\mathbf{m}_2 = (0, 1, 0, 1)$:<br>$$p_1 = 1 + 0 + 1 = 0, \\quad p_2 = 0 + 0 + 1 = 1, \\quad p_3 = 0 + 1 + 0 = 1$$<br>nên $\\mathbf{c}_2 = (0, 1, 0, 1, 0, 1, 1)$.<br>Hai từ mã khác nhau ở tất cả $7$ vị trí nên $d_H(\\mathbf{c}_1, \\mathbf{c}_2) = 7$."
  },
  {
    id: "ch03_014",
    chapter: 3,
    topic: "Nhận dạng phương pháp điều chế",
    source: "LectureNotes Câu 3.15",
    type: "mc",
    q: "Một hệ thống truyền thông đã sử dụng chùm tín hiệu sau đây: $$\\begin{aligned} \\mathcal{M} = \\{ &s_1(t) = +3VP_T(t)\\cos(2\\pi f_0 t), \\; s_2(t) = +VP_T(t)\\cos(2\\pi f_0 t), \\\\ &s_3(t) = -VP_T(t)\\cos(2\\pi f_0 t), \\; s_4(t) = -3VP_T(t)\\cos(2\\pi f_0 t) \\}. \\end{aligned}$$ Hệ thống truyền thông này đã sử dụng phương pháp điều chế nào?",
    svg: null,
    opts: [
      "Điều chế biên độ xung (PAM).",
      "Điều chế dịch pha (PSK).",
      "Điều chế dịch biên độ (ASK).",
      "Điều chế dịch tần số (FSK)."
    ],
    ans: 2,
    hint: "Có sóng mang cao tần $\\cos(2\\pi f_0 t)$ và 4 mức biên độ khác nhau ($\\pm V, \\pm 3V$).",
    exp: "Vì tín hiệu được điều chế trên sóng mang cao tần $\\cos(2\\pi f_0 t)$ (thông dải) với 4 mức biên độ khác nhau $\\pm V, \\pm 3V$ nên đây là phương pháp điều chế dịch biên độ <b>4-ASK</b>."
  },
  {
    id: "ch03_015",
    chapter: 3,
    topic: "Điều chế 4-ASK",
    source: "LectureNotes Câu 3.16",
    type: "ms",
    q: "Trong các phát biểu dưới đây, phát biểu nào là chính xác về điều chế dịch biên độ 4-ASK?",
    svg: null,
    opts: [
      "Mỗi ký hiệu biểu diễn hai bit nhị phân.",
      "Dữ liệu nhị phân được biểu diễn theo 4 giá trị thay đổi của biên độ sóng mang.",
      "Dữ liệu nhị phân được biểu diễn theo 4 giá trị thay đổi của tần số sóng mang.",
      "Tốc độ ký hiệu (symbol rate) của 4-ASK gấp đôi tốc độ bit (bit rate)."
    ],
    ans: [0, 1],
    hint: "Với $m = 4$ thì $k = \\log_2 4 = 2$ và $R_s = R_b / k$.",
    exp: "4-ASK có $m = 4 \\Rightarrow k = 2$ bit/ký hiệu (A), mã hóa dữ liệu theo 4 giá trị biên độ sóng mang (B). Tốc độ ký hiệu chỉ bằng <b>một nửa</b> tốc độ bit ($R_s = R_b / 2$), không phải gấp đôi."
  },
  {
    id: "ch03_016",
    chapter: 3,
    topic: "Điều chế 2-FSK",
    source: "LectureNotes Câu 3.17",
    type: "mc",
    q: "Trong phương pháp điều chế nào thì hai giá trị nhị phân được biểu diễn bằng hai tần số khác nhau?",
    svg: null,
    opts: [
      "Điều chế dịch pha 2-PSK.",
      "Điều chế biên độ 2-ASK.",
      "Điều chế dịch tần số 2-FSK.",
      "Điều chế biên độ xung PAM."
    ],
    ans: 2,
    hint: "Frequency Shift Keying.",
    exp: "<b>2-FSK</b> (Frequency Shift Keying) ánh xạ hai giá trị nhị phân <code>0</code> và <code>1</code> vào hai sóng mang có tần số $f_1 \\ne f_2$."
  },
  {
    id: "ch03_009",
    chapter: 3,
    topic: "Không gian Hamming",
    source: "LectureNotes Bài tập 3.4",
    type: "sa",
    q: "Cho không gian Hamming $\\mathbb{H}_3$ gồm tất cả các véc-tơ nhị phân độ dài $k = 3$ ($2^3 = 8$ véc-tơ). Hãy tìm số cặp véc-tơ (không phân biệt thứ tự) $\\{\\mathbf{u}, \\mathbf{v}\\}$ trong $\\mathbb{H}_3$ có khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v}) = 1$?",
    svg: null,
    ans: 12,
    tol: 0.001,
    unit: "cặp",
    disp: "12 cặp",
    hint: "Số cạnh của hình lập phương $k$ chiều là $k \\cdot 2^{k-1}$.",
    exp: "Mỗi vector trong $2^3 = 8$ vector của $\\mathbb{H}_3$ có đúng $3$ lân cận ở khoảng cách Hamming bằng $1$; chia đôi vì không xét thứ tự: $$\\frac{3 \\cdot 2^3}{2} = 3 \\times 2^2 = 12\\text{ cặp.}$$"
  },
  {
    id: "ch03_017",
    chapter: 3,
    topic: "Tốc độ bit PCM",
    source: "LectureNotes Bài tập 3.6",
    type: "sa",
    q: "Một hệ thống truyền dữ liệu sử dụng lấy mẫu và lượng tử hóa để chuyển tín hiệu tương tự sang tín hiệu số. Giả sử tín hiệu được lấy mẫu tại tần số $f_s = 8\\,[\\text{kHz}]$ và mỗi mẫu được lượng tử hóa bằng $3$ bit. Tính tốc độ dữ liệu (bit rate) $R_b$ của chuỗi nhị phân thu được (đơn vị kbps)?",
    svg: null,
    ans: 24,
    tol: 0.01,
    unit: "kbps",
    disp: "24 kbps",
    hint: "Mỗi giây có $f_s$ mẫu và mỗi mẫu sinh ra $n = 3$ bit, nên $R_b = n \\cdot f_s$.",
    exp: "$$R_b = n \\cdot f_s = 3 \\times 8\\,\\text{kHz} = 24\\,\\text{kbps}$$"
  },
  {
    id: "ch03_018",
    chapter: 3,
    topic: "Lỗi truyền & Khoảng cách Hamming",
    source: "LectureNotes Bài tập 3.7",
    type: "sa",
    q: "Một chuỗi tín hiệu nhị phân $\\mathbf{u}_T = (10101010)$ dài $8$ bit được truyền qua kênh có nhiễu. Tại đầu thu nhận được chuỗi $\\hat{\\mathbf{u}}_T = (10100010)$. Tính tỷ lệ lỗi bit (BER) của chuỗi 8 bit này?",
    svg: null,
    ans: 0.125,
    tol: 0.01,
    unit: "",
    disp: "0.125 (= 1/8 = 12.5%)",
    hint: "$\\mathrm{BER} = d_H(\\mathbf{u}_T, \\hat{\\mathbf{u}}_T) / N$. Có thể nhập <code>1/8</code>.",
    exp: "Hai chuỗi chỉ khác nhau $1$ bit (vị trí thứ $5$: bit $1$ thành bit $0$) nên $d_H(\\mathbf{u}_T, \\hat{\\mathbf{u}}_T) = 1$.<br>$$\\mathrm{BER} = \\frac{1}{8} = 0.125$$"
  }
];
