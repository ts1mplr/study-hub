window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[5] = [
  {
    id: "ch05_001",
    chapter: 5,
    topic: "Chiếu tín hiệu & Nhiễu AWGN",
    source: "LectureNotes Câu 5.1",
    type: "ms",
    q: "Trong kênh AWGN $r(t) = s(t) + n(t)$ với $S_n(f) = N_0/2$, khi chiếu $r(t)$ lên cơ sở trực chuẩn $\\mathcal{B} = \\{b_j(t)\\}_{j=1}^d$ của $\\mathcal{S}$, chọn tất cả phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Tín hiệu nhận $r(t)$ nói chung không nằm trọn trong không gian tín hiệu $\\mathcal{S}$.",
      "Thành phần nhiễu chiếu vào $\\mathcal{S}$ độc lập thống kê với phần nhiễu trực giao $e(t) \\perp \\mathcal{S}$.",
      "Vector nhận $\\mathbf{r}$ chứa thông tin thống kê đầy đủ để khôi phục tín hiệu phát $\\mathbf{s}_T$.",
      "Các thành phần nhiễu rời rạc $n_j$ độc lập nhau và có phương sai $\\sigma^2 = N_0/2$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Đây là định lý bất biến / thông tin đầy đủ về thống kê (statistical sufficiency) trong kênh AWGN.",
    exp: "Cả 4 phát biểu đều ĐÚNG: do tính trực giao của $\\mathcal{B}$ và tính trắng Gaussian của $n(t)$, phần dư $e(t) \\perp \\mathcal{S}$ hoàn toàn độc lập với $\\mathbf{s}_T$ và $\\mathbf{n}_{\\mathcal{S}}$, nên có thể bỏ đi mà không mất thông tin."
  },
  {
    id: "ch05_002",
    chapter: 5,
    topic: "Tiêu chuẩn MAP & ML",
    source: "LectureNotes Câu 5.2",
    type: "ms",
    q: "Chọn tất cả các phát biểu <b>ĐÚNG</b> về tiêu chuẩn cực đại hậu nghiệm (MAP) và cực đại hợp lý (ML):",
    svg: null,
    opts: [
      "Tiêu chuẩn MAP cực tiểu hóa xác suất lỗi ký hiệu trung bình $\\Pr(s_R \\ne s_T)$.",
      "Tiêu chuẩn ML bắt buộc bộ thu phải biết xác suất tiên nghiệm $\\Pr(s_T = s_i)$.",
      "MAP và ML trùng nhau khi tất cả tín hiệu phát có xác suất tiên nghiệm bằng nhau ($1/m$).",
      "Tiêu chuẩn ML chọn $s_i$ cực đại hóa mật độ xác suất có điều kiện $f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_T = s_i)$."
    ],
    ans: [0, 2, 3],
    hint: "ML không sử dụng xác suất tiên nghiệm $\\Pr(s_T = s_i)$.",
    exp: "MAP cực đại hóa $\\Pr(s_i)f(\\boldsymbol{\\rho}\\mid s_i)$ nên tối ưu về xác suất lỗi. ML bỏ qua $\\Pr(s_i)$, chỉ cực đại hóa $f(\\boldsymbol{\\rho}\\mid s_i)$, và trùng với MAP khi $\\Pr(s_i) = 1/m$."
  },
  {
    id: "ch05_003",
    chapter: 5,
    topic: "ML & Khoảng cách Euclid",
    source: "LectureNotes Câu 5.3",
    type: "ms",
    q: "Trên kênh AWGN, chọn tất cả các khẳng định <b>ĐÚNG</b> về tiêu chuẩn quyết định ML:",
    svg: null,
    opts: [
      "ML tương đương chọn tín hiệu $s_i$ có khoảng cách Euclid nhỏ nhất tới vector nhận $\\boldsymbol{\\rho}$.",
      "$d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i) = \\sum_{j=1}^d (\\rho_j - s_{ij})^2$.",
      "Công thức quyết định: $s_R = \\arg\\min_{s_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$.",
      "Các thành phần nhiễu rời rạc $n_j$ có kỳ vọng $\\mu = 0$ và phương sai $\\sigma^2 = N_0/2$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Trong hàm mật độ Gaussian, mũ là $-\\frac{1}{N_0}\\sum (\\rho_j - s_{ij})^2$.",
    exp: "Cả 4 khẳng định đều ĐÚNG: do hàm mũ giảm đơn điệu theo $d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i)$, cực đại hóa likelihood tương đương cực tiểu hóa khoảng cách Euclid."
  },
  {
    id: "ch05_004",
    chapter: 5,
    topic: "Phân phối đồng thời của vector nhận",
    source: "LectureNotes Câu 5.4",
    type: "ms",
    q: "Cho $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$ trong kênh AWGN với $s_T = s_i$. Chọn tất cả phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Mỗi thành phần $r_j$ là biến Gaussian với kỳ vọng $s_{ij}$ và phương sai $N_0/2$.",
      "Hai thành phần nhiễu $n_i$ và $n_j$ ($i \\ne j$) độc lập thống kê.",
      "Hàm mật độ đồng thời $f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i)$ là tích của $d$ hàm mật độ Gaussian 1 chiều.",
      "Hàm mật độ đồng thời tỷ lệ thuận với $d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$."
    ],
    ans: [0, 1, 2],
    hint: "Likelihood giảm theo hàm mũ $e^{-d_E^2/N_0}$ khi khoảng cách tăng!",
    exp: "Câu D sai vì $f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i) = (\\pi N_0)^{-d/2}\\exp\\!\\left(-\\frac{d_E^2(\\boldsymbol{\\rho}-\\mathbf{s}_i)}{N_0}\\right)$, tức giảm theo hàm mũ khi khoảng cách tăng."
  },
  {
    id: "ch05_005",
    chapter: 5,
    topic: "Vùng Voronoi",
    source: "LectureNotes Câu 5.5",
    type: "ms",
    q: "Chọn tất cả các khẳng định <b>ĐÚNG</b> về vùng quyết định Voronoi $\\mathcal{V}(s_i)$:",
    svg: null,
    opts: [
      "$\\mathcal{V}(s_i)$ là tập hợp các điểm $\\boldsymbol{\\rho} \\in \\mathbb{R}^d$ mà bộ thu quyết định chọn $s_R = s_i$.",
      "$\\mathcal{V}(s_i)$ chứa các điểm có khoảng cách tới $s_i$ <b>lớn hơn hoặc bằng</b> khoảng cách tới mọi $s_j \\ne s_i$.",
      "Ranh giới Voronoi gồm các điểm cách đều hai hoặc nhiều điểm chòm sao lân cận.",
      "Quy tắc quyết định gọn: nếu $\\boldsymbol{\\rho} \\in \\mathcal{V}(s_i)$ thì chọn $s_R = s_i$."
    ],
    ans: [0, 2, 3],
    hint: "Đọc kỹ câu B: khoảng cách tới $s_i$ phải là NHỎ HƠN HOẶC BẰNG!",
    exp: "Câu B sai vì $\\mathcal{V}(s_i) = \\{\\boldsymbol{\\rho}: d_E(\\boldsymbol{\\rho}, s_i) \\le d_E(\\boldsymbol{\\rho}, s_j),\\; \\forall j\\ne i\\}$."
  },
  {
    id: "ch05_006",
    chapter: 5,
    topic: "Quyết định ML 2D",
    source: "LectureNotes Bài tập 5.5",
    type: "mc",
    q: "Cho tập tín hiệu $$\\mathcal{M} = \\{(-1,0),\\; (1,0),\\; (0,1),\\; (0,-1)\\}$$ và vector nhận $\\mathbf{r} = (0.2,\\; 0.7)$ trong kênh AWGN. Bộ thu ML quyết định tín hiệu nào?",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.6, 1.6],
      yRange: [-1.6, 1.6],
      points: [
        { x: -1, y: 0, label: "(-1,0)" },
        { x: 1, y: 0, label: "(1,0)" },
        { x: 0, y: 1, label: "(0,1)" },
        { x: 0, y: -1, label: "(0,-1)" }
      ],
      rx: { x: 0.2, y: 0.7, label: "r" },
      showNearest: false,
      boundaries: [[-1.5, -1.5, 1.5, 1.5], [-1.5, 1.5, 1.5, -1.5]],
      caption: "Chòm sao hình thoi, đường biên Voronoi y = ±x và vector thu r = (0.2, 0.7)"
    },
    opts: ["$(-1, 0)$", "$(1, 0)$", "$(0, 1)$", "$(0, -1)$"],
    ans: 2,
    hint: "So sánh khoảng cách bình phương $d^2$ từ $(0.2, 0.7)$ đến từng điểm.",
    exp: "$d^2$ tới $(0,1)$ là $0.2^2 + (-0.3)^2 = 0.13$ (nhỏ nhất). Tới $(1,0)$ là $1.13$, tới $(-1,0)$ là $1.93$, tới $(0,-1)$ là $2.93$. Vậy chọn <b>$(0, 1)$</b>."
  },
  {
    id: "ch05_007",
    chapter: 5,
    topic: "Quyết định ML 2D",
    source: "LectureNotes Câu 5.6",
    type: "mc",
    q: "Với cùng chùm tín hiệu $$\\mathcal{M} = \\{(-1,0),\\; (1,0),\\; (0,1),\\; (0,-1)\\},$$ nếu tín hiệu nhận được là $\\mathbf{r} = (0.5,\\; 0.4)$, bộ thu ML chọn tín hiệu nào?",
    svg: null,
    opts: ["$(-1, 0)$", "$(1, 0)$", "$(0, 1)$", "$(0, -1)$"],
    ans: 1,
    hint: "Điểm $(0.5, 0.4)$ nằm phía dưới đường chéo $y = x$.",
    exp: "So sánh $d^2$:<br>- Tới $(1,0)$: $(0.5-1)^2 + 0.4^2 = 0.41$ (nhỏ nhất)<br>- Tới $(0,1)$: $0.5^2 + (0.4-1)^2 = 0.61$<br>Vậy chọn <b>$(1, 0)$</b>."
  },
  {
    id: "ch05_008",
    chapter: 5,
    topic: "Đường biên Voronoi & Nhiễu",
    source: "LectureNotes Câu 5.7",
    type: "mc",
    q: "Điều nào mô tả đúng nhất về vai trò của đường biên Voronoi và ảnh hưởng của nhiễu Gaussian khi dùng tiêu chuẩn khoảng cách ngắn nhất (ML)?",
    svg: null,
    opts: [
      "Đường biên Voronoi tự động dịch chuyển khi mức nhiễu thay đổi.",
      "Đường biên Voronoi cố định theo hình học chòm sao; khi nhiễu tăng, xác suất $\\mathbf{r}$ rơi sang vùng khác tăng lên.",
      "Vùng Voronoi mở rộng ra khi nhiễu tăng làm tăng $d_{\\min}$.",
      "Đường biên Voronoi luôn đi qua gốc tọa độ với mọi chòm sao."
    ],
    ans: 1,
    hint: "Quy tắc ML có phụ thuộc vào phương sai nhiễu $\\sigma^2 = N_0/2$ không?",
    exp: "Đường biên Voronoi ML chỉ phụ thuộc <b>vị trí hình học</b> các điểm chòm sao (cố định). Khi phương sai nhiễu $N_0/2$ tăng, đám mây điểm thu phân tán rộng hơn nên xác suất vượt biên (lỗi ký hiệu) tăng."
  },
  {
    id: "ch05_009",
    chapter: 5,
    topic: "Đại lượng thống kê đầy đủ",
    source: "LectureNotes Câu 5.8",
    type: "mc",
    q: "Trong mô hình kênh AWGN, đại lượng thống kê đầy đủ (sufficient statistic) giúp bộ thu xác định tối ưu ký hiệu phát $s(t)$ từ $r(t)$ là:",
    svg: null,
    opts: [
      "Chỉ cần bản thân tín hiệu liên tục $r(t)$ (không chiếu được).",
      "Hình chiếu trực giao của $r(t)$ lên không gian tín hiệu $\\mathcal{S}$ (vector $\\mathbf{r}$).",
      "Giá trị biên độ đỉnh cực đại của $r(t)$.",
      "Độ dài chu kỳ bit $T_b$."
    ],
    ans: 1,
    hint: "Phần nhiễu trực giao ngoài $\\mathcal{S}$ không mang thông tin về $s(t)$.",
    exp: "Vector hình chiếu trực giao $\\mathbf{r}$ lên cơ sở trực chuẩn của $\\mathcal{S}$ là đại lượng thống kê đầy đủ cho bài toán phát hiện tín hiệu trong kênh AWGN."
  },
  {
    id: "ch05_010",
    chapter: 5,
    topic: "Xác định vùng Voronoi 2D",
    source: "LectureNotes Câu 5.9",
    type: "mc",
    q: "Cho 8 điểm chòm sao trên lưới: $$\\begin{aligned} \\mathcal{M} = \\{ &(1,0),\\; (1,1),\\; (0,1),\\; (-1,1), \\\\ &(-1,0),\\; (-1,-1),\\; (0,-1),\\; (1,-1) \\}. \\end{aligned}$$ Vùng Voronoi của $s_4 = (-1, 1)$ thỏa mãn quan hệ bao hàm nào?",
    svg: null,
    opts: [
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\le -1/2,\\; y \\ge 1/2\\}$",
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\ge 0,\\; y \\ge 0\\}$",
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : -1 \\le x \\le 0,\\; 0 \\le y \\le 1\\}$",
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : (x+1)^2 + (y-1)^2 \\le 1\\}$"
    ],
    ans: 0,
    hint: "Tìm đường trung trực của $s_4(-1,1)$ với hai lân cận gần nhất là $s_3(0,1)$ và $s_5(-1,0)$.",
    exp: "Trung trực giữa $s_4(-1,1)$ và $s_3(0,1)$ là $x = -1/2$ (chọn $x \\le -1/2$). Trung trực giữa $s_4(-1,1)$ và $s_5(-1,0)$ là $y = 1/2$ (chọn $y \\ge 1/2$). Vậy $\\mathcal{V}(s_4) \\subseteq \\{x \\le -1/2,\\; y \\ge 1/2\\}$."
  },
  {
    id: "ch05_011",
    chapter: 5,
    topic: "Quyết định ML cho 8-PSK",
    source: "LectureNotes Câu 5.10",
    type: "mc",
    q: "Cho chòm sao 8-PSK bán kính đơn vị: $$s_1(1,0),\\quad s_2\\!\\left(\\tfrac{\\sqrt{2}}{2},\\; \\tfrac{\\sqrt{2}}{2}\\right),\\quad s_3(0,1),\\; \\dots$$ Nhận được $\\mathbf{r} = (0.2,\\; 0.7)$ qua kênh AWGN. Quyết định ML là:",
    svg: {
      kind: "constellation",
      dim: 2,
      xRange: [-1.4, 1.4],
      yRange: [-1.4, 1.4],
      points: [
        { x: 1, y: 0, label: "s1" },
        { x: 0.707, y: 0.707, label: "s2" },
        { x: 0, y: 1, label: "s3" },
        { x: -0.707, y: 0.707, label: "s4" },
        { x: -1, y: 0, label: "s5" },
        { x: -0.707, y: -0.707, label: "s6" },
        { x: 0, y: -1, label: "s7" },
        { x: 0.707, y: -0.707, label: "s8" }
      ],
      rx: { x: 0.2, y: 0.7, label: "r" },
      showNearest: false,
      caption: "Chòm sao 8-PSK bán kính đơn vị và vector thu r = (0.2, 0.7)"
    },
    opts: ["$s_3 = (0, 1)$", "$s_2 = (\\sqrt{2}/2,\\; \\sqrt{2}/2)$", "$s_4 = (-\\sqrt{2}/2,\\; \\sqrt{2}/2)$", "$s_1 = (1, 0)$"],
    ans: 0,
    hint: "Tính $d^2$ tới $s_3(0,1)$ và $s_2(0.707, 0.707)$.",
    exp: "- $d^2(\\mathbf{r}, s_3) = (0.2-0)^2 + (0.7-1)^2 = 0.04 + 0.09 = 0.13$.<br>- $d^2(\\mathbf{r}, s_2) = (0.2-0.707)^2 + (0.7-0.707)^2 \\approx 0.257$.<br>Vậy quyết định ML là <b>$s_3 = (0, 1)$</b>."
  },
  {
    id: "ch05_012",
    chapter: 5,
    topic: "Vùng Voronoi 1D",
    source: "LectureNotes Câu 5.11",
    type: "mc",
    q: "Xét chòm sao 1D (với $\\alpha > 0$): $$\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}.$$ Vùng Voronoi của $s_2$ (theo quy tắc ML) là:",
    svg: null,
    opts: [
      "$\\mathcal{V}(s_2) = \\{x \\in \\mathbb{R} : x \\ge 0\\}$",
      "$\\mathcal{V}(s_2) = \\{x \\in \\mathbb{R} : x \\le 0\\}$",
      "$\\mathcal{V}(s_2) = \\{x \\in \\mathbb{R} : x \\ge \\alpha\\}$",
      "$\\mathcal{V}(s_2) = \\{x \\in \\mathbb{R} : x \\le -\\alpha\\}$"
    ],
    ans: 1,
    hint: "Điểm giữa của $+\\alpha$ và $-\\alpha$ là $0$.",
    exp: "Điểm cách đều $s_1 = +\\alpha$ và $s_2 = -\\alpha$ là $x = 0$. Do đó mọi $x \\le 0$ gần $s_2 = -\\alpha$ hơn."
  },
  {
    id: "ch05_013",
    chapter: 5,
    topic: "Kênh Rayleigh fading",
    source: "LectureNotes Câu 5.12",
    type: "ms",
    q: "Xét mô hình kênh Rayleigh fading đơn giản $r(t) = h\\cdot s(t) + n(t)$ với $h \\in (0, 1)$ là hệ số suy hao đã biết/ngẫu nhiên. Chọn các phát biểu <b>ĐÚNG</b>:",
    svg: null,
    opts: [
      "Khi không có nhiễu ($n(t)=0$), tín hiệu thu $r(t)$ có biên độ nhỏ hơn tín hiệu phát $s(t)$.",
      "Khi không có nhiễu, nếu $s(t)$ là tín hiệu năng lượng thì $r(t)$ cũng là tín hiệu năng lượng với $E_r < E_s$.",
      "Nếu $h$ đã biết ở phía thu, tiêu chuẩn ML là cực tiểu hóa $d_E(\\mathbf{r}, h\\mathbf{s})$ chứ không phải $d_E(\\mathbf{r}, \\mathbf{s})$.",
      "SNR của kênh fading ($h<1$) luôn lớn hơn SNR của kênh AWGN cùng nhiễu."
    ],
    ans: [0, 1, 2],
    hint: "Vì $0 < h < 1$, biên độ và năng lượng tín hiệu thu bị suy giảm theo $h$ và $h^2$.",
    exp: "Khi $0 < h < 1$: biên độ giảm ($|r|<|s|$), năng lượng giảm ($E_r = h^2 E_s < E_s$), và SNR giảm. Trong quy tắc ML phải so sánh $\\mathbf{r}$ với $h\\mathbf{s}_i$."
  },
  {
    id: "ch05_014",
    chapter: 5,
    topic: "Biến ngẫu nhiên Gaussian",
    source: "LectureNotes Bài tập 5.3",
    type: "sa",
    q: "Cho hai biến ngẫu nhiên Gaussian độc lập $X_1 \\sim \\mathcal{N}(0, 9)$ và $X_2 \\sim \\mathcal{N}(4, 81)$. Đặt $X = X_1 + X_2$. Tính moment bậc hai $E\\{X^2\\}$?",
    svg: null,
    ans: 106,
    tol: 0.01,
    unit: "",
    disp: "106",
    hint: "Dùng công thức $\\mathrm{Var}(X) = E\\{X^2\\} - (E\\{X\\})^2 \\Rightarrow E\\{X^2\\} = \\sigma_X^2 + \\mu_X^2$.",
    exp: "Vì $X_1, X_2$ độc lập:<br>- Kỳ vọng: $\\mu_X = 0 + 4 = 4$.<br>- Phương sai: $\\sigma_X^2 = 9 + 81 = 90$.<br>- Moment bậc hai: $E\\{X^2\\} = \\sigma_X^2 + \\mu_X^2 = 90 + 4^2 = 106$."
  },
  {
    id: "ch05_015",
    chapter: 5,
    topic: "Biến ngẫu nhiên Gaussian chuẩn",
    source: "LectureNotes Bài tập 5.4",
    type: "sa",
    q: "Cho biến ngẫu nhiên Gaussian chuẩn tắc $X \\sim \\mathcal{N}(0, 1)$. Tính moment bậc 4 $E\\{X^4\\}$?",
    svg: null,
    ans: 3,
    tol: 0.01,
    unit: "",
    disp: "3",
    hint: "Với $X \\sim \\mathcal{N}(0, \\sigma^2)$, $E\\{X^4\\} = 3\\sigma^4$.",
    exp: "Moment bậc $2k$ của phân phối chuẩn tắc $\\mathcal{N}(0, 1)$ là $(2k-1)!!$. Với $k = 2$: $E\\{X^4\\} = 3!! = 3\\times 1 = 3$."
  },
  {
    id: "ch05_016",
    chapter: 5,
    topic: "Ngưỡng quyết định MAP 1D",
    source: "Tổng hợp Lec04.2 (Ch.5)",
    type: "mc",
    q: "Với 2 ký hiệu $s_1 = -A$ và $s_2 = +A$ truyền qua kênh AWGN (phương sai nhiễu $\\sigma^2 = N_0/2$) với xác suất tiên nghiệm $P(s_1) = 0.75$ và $P(s_2) = 0.25$, ngưỡng quyết định tối ưu $\\gamma_{\\mathrm{MAP}}$ là:",
    svg: null,
    opts: [
      "$\\gamma_{\\mathrm{MAP}} = \\dfrac{N_0}{4A}\\ln(3) > 0$",
      "$\\gamma_{\\mathrm{MAP}} = -\\dfrac{N_0}{4A}\\ln(3) < 0$",
      "$\\gamma_{\\mathrm{MAP}} = 0$",
      "$\\gamma_{\\mathrm{MAP}} = \\dfrac{N_0}{2A}\\ln(3)$"
    ],
    ans: 0,
    hint: "Dùng $\\gamma = \\frac{s_1+s_2}{2} + \\frac{N_0}{2(s_2-s_1)}\\ln\\frac{P(s_1)}{P(s_2)}$.",
    exp: "Với $s_1 = -A$, $s_2 = +A$, ta có $s_1 + s_2 = 0$ và $s_2 - s_1 = 2A$:<br>$$\\gamma_{\\mathrm{MAP}} = \\frac{N_0}{2(2A)}\\ln\\frac{0.75}{0.25} = \\frac{N_0}{4A}\\ln(3) > 0$$<br>Vì $s_1$ xảy ra thường xuyên hơn nên vùng quyết định của $s_1$ ($\\rho < \\gamma_{\\mathrm{MAP}}$) được mở rộng."
  }
];
