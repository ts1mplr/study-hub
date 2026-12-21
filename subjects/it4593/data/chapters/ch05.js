window.IT4593 = window.IT4593 || {};
window.IT4593.CHAPTER_QUESTIONS = window.IT4593.CHAPTER_QUESTIONS || {};

window.IT4593.CHAPTER_QUESTIONS[5] = [
  {
    id: "ch05_001",
    chapter: 5,
    topic: "Chiếu tín hiệu & Nhiễu AWGN",
    source: "LectureNotes Câu 5.1",
    type: "ms",
    q: "Trong hệ thống truyền thông số qua kênh nhiễu $r(t) = s(t) + n(t)$ tuân theo phân phối Gaussian $\\mathcal{N}(0, \\sigma^2)$ với $\\sigma^2 = N_0/2$, bộ thu có nhiệm vụ khôi phục tín hiệu truyền đi $s(t)$. Khi phân tích trong không gian tín hiệu $\\mathcal{S}$ sinh bởi cơ sở trực chuẩn $\\mathcal{B} = \\{b_j(t)\\}_{j=1}^d$, điều nào sau đây là đúng?",
    svg: null,
    opts: [
      "Tín hiệu nhận được $r(t)$ thường không thuộc không gian tín hiệu $\\mathcal{S}$ ($r(t) \\notin \\mathcal{S}$).",
      "Bộ thu có thể chiếu nhiễu $n(t)$ lên cơ sở trực chuẩn $\\mathcal{B}$ để thu được thành phần nhiễu $n_{\\mathcal{S}}(t) \\in \\mathcal{S}$, độc lập thống kê với thành phần nhiễu $e(t)$ không thuộc $\\mathcal{S}$.",
      "Véc-tơ nhận được $\\mathbf{r}$ (sau khi chiếu $r(t)$ lên $\\mathcal{B}$) chứa thông tin đầy đủ để khôi phục tín hiệu truyền đi $\\mathbf{s}_T$.",
      "Các thành phần nhiễu rời rạc $n_j$ của $\\mathbf{n}$ độc lập thống kê với nhau và có phương sai $\\sigma^2 = N_0/2$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Đây là định lý về thông tin đầy đủ về mặt thống kê (statistical sufficiency) trong kênh AWGN.",
    exp: "Cả 4 phát biểu đều đúng: do tính trực giao của $\\mathcal{B}$ và tính trắng Gaussian của $n(t)$, phần dư $e(t) \\perp \\mathcal{S}$ độc lập hoàn toàn với $\\mathbf{s}_T$ và $\\mathbf{n}_{\\mathcal{S}}$, nên có thể loại bỏ mà không làm mất thông tin. <i>(Lưu ý: câu gốc trong PDF viết tắt dễ nhầm; chính xác là nhiễu trắng $n(t)$ có phân phối Gaussian không kỳ vọng với mật độ phổ hai phía $N_0/2$, còn các hệ số chiếu $n_j \\sim \\mathcal{N}(0, N_0/2)$.)</i>"
  },
  {
    id: "ch05_002",
    chapter: 5,
    topic: "Tiêu chuẩn MAP & ML",
    source: "LectureNotes Câu 5.2",
    type: "ms",
    q: "Tiêu chuẩn Cực đại Hậu nghiệm (MAP) và Cực đại Khả năng xảy ra (ML) là hai nguyên lý cơ bản trong lý thuyết ra quyết định tại bộ thu. Chọn những phát biểu đúng:",
    svg: null,
    opts: [
      "Tiêu chuẩn MAP luôn cho cùng lời giải với bài toán tối thiểu hóa xác suất xảy ra lỗi xác định ký hiệu $\\Pr(s_R \\ne s_T)$.",
      "Tiêu chuẩn ML chỉ được sử dụng khi bộ thu biết chính xác phân phối tiên nghiệm $\\Pr(X = x)$ của các tín hiệu truyền đi.",
      "Hai tiêu chuẩn MAP và ML là tương đương và đưa ra cùng một quyết định nếu giả định rằng tất cả các tín hiệu truyền đi $s_i$ có xác suất xuất hiện $\\Pr(s_T = s_i)$ bằng nhau.",
      "Tiêu chuẩn ML tìm kiếm tín hiệu $s_R$ cực đại hóa xác suất điều kiện $\\Pr(\\mathbf{r} \\mid s_T = s_i)$."
    ],
    ans: [0, 2, 3],
    hint: "ML không cần biết phân phối tiên nghiệm $\\Pr(s_T = s_i)$.",
    exp: "MAP cực đại hóa $\\Pr(s_i)f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_i)$ nên tối thiểu hóa xác suất lỗi ký hiệu (A). ML bỏ qua xác suất tiên nghiệm (B sai) và trùng với MAP khi mọi ký hiệu đồng xác suất (C). <i>(Lưu ý: với vector nhận liên tục $\\mathbf{r}$, câu D trong PDF viết ký hiệu $\\Pr(\\mathbf{r}\\mid s_T=s_i)$, hiểu chặt chẽ là hàm mật độ xác suất có điều kiện $f_{\\mathbf{r}}(\\boldsymbol{\\rho}\\mid s_T=s_i)$.)</i>"
  },
  {
    id: "ch05_003",
    chapter: 5,
    topic: "ML & Khoảng cách Euclid",
    source: "LectureNotes Câu 5.3",
    type: "ms",
    q: "Trong hệ thống truyền thông số sử dụng chùm tín hiệu $\\mathcal{M}$ qua kênh nhiễu trắng cộng Gaussian (AWGN), tiêu chuẩn Cực đại Khả năng xảy ra (ML) trở nên đơn giản hơn. Điều nào sau đây là đúng về tiêu chuẩn ML trong trường hợp này?",
    svg: null,
    opts: [
      "Tiêu chuẩn ML tương đương với việc chọn tín hiệu $s_R$ có khoảng cách Euclid ngắn nhất tới tín hiệu nhận được $\\boldsymbol{\\rho}$.",
      "Công thức tính khoảng cách Euclid giữa tín hiệu nhận $\\boldsymbol{\\rho} = (\\rho_1, \\rho_2, \\dots, \\rho_d)$ và tín hiệu mẫu $\\mathbf{s}_i = (s_{i1}, s_{i2}, \\dots, s_{id})$ là $$d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i) = \\sum_{j=1}^d (\\rho_j - s_{ij})^2.$$",
      "Tiêu chuẩn ML được tối ưu hóa thành $s_R = \\arg\\min_{s_i \\in \\mathcal{M}} d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$.",
      "Các thành phần nhiễu rời rạc $n_j$ tuân theo phân phối Gaussian với kỳ vọng $\\mu = 0$ và phương sai $\\sigma^2 = N_0/2$."
    ],
    ans: [0, 1, 2, 3],
    hint: "Trong hàm mật độ Gaussian đồng thời, số mũ là $-\\frac{1}{N_0}\\sum_{j=1}^d (\\rho_j - s_{ij})^2$.",
    exp: "Cả 4 phát biểu đều được tính đúng trong bài giảng: do hàm mũ giảm đơn điệu theo $d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$, cực đại hóa hợp lý tương đương cực tiểu hóa khoảng cách Euclid. <i>(Lưu ý nhỏ ở B: $d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$ chính xác là bình phương khoảng cách Euclid.)</i>"
  },
  {
    id: "ch05_004",
    chapter: 5,
    topic: "Phân phối đồng thời của vector nhận",
    source: "LectureNotes Câu 5.4",
    type: "ms",
    q: "Sau khi chiếu tín hiệu nhận $r(t)$ lên cơ sở trực chuẩn, ta thu được vector $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$, trong đó $\\mathbf{s}_T$ là vector tín hiệu truyền đi (đã biết) và $\\mathbf{n}$ là vector nhiễu Gaussian. Giả sử $\\mathbf{s}_T = \\mathbf{s}_i$, các thành phần vector nhận $r_j$ có đặc điểm nào sau đây?",
    svg: null,
    opts: [
      "Thành phần $r_j$ là biến ngẫu nhiên Gaussian với kỳ vọng $E[r_j] = s_{ij}$ và phương sai $\\sigma_j^2 = N_0/2$.",
      "Hai thành phần nhiễu $n_i$ và $n_j$ (với $i \\ne j$) là độc lập thống kê.",
      "Nếu $d$ là số chiều của không gian tín hiệu, hàm mật độ xác suất đồng thời $f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_T = s_i)$ là tích của $d$ hàm mật độ Gaussian đơn lẻ.",
      "Hàm mật độ xác suất đồng thời tỉ lệ thuận với $d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)$."
    ],
    ans: [0, 1, 2],
    hint: "Hàm mật độ Gaussian giảm theo hàm mũ $e^{-d_E^2 / N_0}$ khi khoảng cách tăng!",
    exp: "Câu D sai vì $$f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid s_T = s_i) = (\\pi N_0)^{-d/2}\\exp\\!\\left(-\\frac{d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i)}{N_0}\\right),$$ tức giảm theo hàm mũ khi bình phương khoảng cách tăng. Ba phát biểu A, B, C đều đúng."
  },
  {
    id: "ch05_005",
    chapter: 5,
    topic: "Vùng Voronoi",
    source: "LectureNotes Câu 5.5",
    type: "ms",
    q: "Vùng Voronoi $\\mathcal{V}(s_i)$ là một khái niệm hình học được ứng dụng để trực quan hóa quá trình ra quyết định dựa trên tiêu chuẩn khoảng cách ngắn nhất. Điều nào sau đây là đúng về Vùng Voronoi trong bối cảnh này?",
    svg: null,
    opts: [
      "Vùng Voronoi $\\mathcal{V}(s_i)$ là tập hợp các điểm $\\boldsymbol{\\rho}$ trong không gian $\\mathbb{R}^d$ mà tại đó bộ thu ra quyết định chọn $s_R = s_i$.",
      "Vùng Voronoi $\\mathcal{V}(s_i)$ là tập hợp các điểm $\\boldsymbol{\\rho}$ có khoảng cách Euclid đến tín hiệu mẫu $s_i$ lớn hơn hoặc bằng khoảng cách đến bất kỳ tín hiệu mẫu nào khác $s_j$, với $j \\ne i$.",
      "Ranh giới (boundary) của các vùng Voronoi được xác định bởi các điểm có khoảng cách bằng nhau đến hai hoặc nhiều tín hiệu mẫu lân cận.",
      "Tiêu chuẩn quyết định dựa trên Vùng Voronoi có thể viết gọn là: Với $\\mathbf{r} = \\boldsymbol{\\rho}$, nếu $\\boldsymbol{\\rho} \\in \\mathcal{V}(s_i)$, ta chọn $s_R = s_i$."
    ],
    ans: [0, 2, 3],
    hint: "Đọc kỹ câu B: khoảng cách đến $s_i$ phải là NHỎ HƠN HOẶC BẰNG!",
    exp: "Câu B sai vì theo định nghĩa: $$\\mathcal{V}(s_i) = \\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d : d_E(\\boldsymbol{\\rho}, s_i) \\le d_E(\\boldsymbol{\\rho}, s_j),\\; \\forall j \\ne i\\}.$$ Ba phát biểu A, C, D đều đúng."
  },
  {
    id: "ch05_007",
    chapter: 5,
    topic: "Quyết định ML 2D",
    source: "LectureNotes Câu 5.6",
    type: "mc",
    q: "Giả sử tập tín hiệu $$\\mathcal{M} = \\{(-1, 0),\\; (1, 0),\\; (0, 1),\\; (0, -1)\\},$$ phương sai nhiễu $N_0 = 0.5$, và tín hiệu nhận được $\\mathbf{r} = (0.5, 0.4)$. Hãy xác định tín hiệu quyết định theo tiêu chuẩn ML.",
    svg: null,
    opts: ["$(-1, 0)$", "$(1, 0)$", "$(0, 1)$", "$(0, -1)$"],
    ans: 1,
    hint: "Điểm $(0.5, 0.4)$ nằm phía dưới đường phân giác $y = x$.",
    exp: "So sánh bình phương khoảng cách Euclid:<br>- Tới $(1, 0)$: $(0.5 - 1)^2 + 0.4^2 = 0.41$ (nhỏ nhất)<br>- Tới $(0, 1)$: $0.5^2 + (0.4 - 1)^2 = 0.61$<br>- Tới $(0, -1)$: $0.5^2 + (0.4 + 1)^2 = 2.21$<br>- Tới $(-1, 0)$: $(0.5 + 1)^2 + 0.4^2 = 2.41$<br>Vậy quyết định ML là <b>$(1, 0)$</b>. <i>(Lưu ý: đề PDF ghi phương sai nhiễu $N_0 = 0.5$, chính xác hơn là $\\sigma^2 = N_0/2$; giá trị này không ảnh hưởng đến quyết định ML.)</i>"
  },
  {
    id: "ch05_008",
    chapter: 5,
    topic: "Đường biên Voronoi & Nhiễu",
    source: "LectureNotes Câu 5.7",
    type: "mc",
    q: "Điều nào sau đây mô tả đúng nhất về vai trò của đường biên Voronoi và ảnh hưởng của nhiễu Gaussian trong quá trình ra quyết định ở bộ thu sử dụng tiêu chuẩn khoảng cách ngắn nhất?",
    svg: null,
    opts: [
      "Đường biên Voronoi dịch chuyển theo độ lớn của nhiễu để đảm bảo tỷ lệ lỗi bit (BER) luôn ở mức tối thiểu.",
      "Đường biên Voronoi là ranh giới cố định được xác định bởi vị trí hình học của các điểm tín hiệu mẫu; khi nhiễu tăng, xác suất tín hiệu thu vượt qua đường biên này sẽ tăng.",
      "Vùng Voronoi mở rộng ra khi nhiễu tăng, làm tăng khoảng cách tối thiểu $d_{\\min}$ giữa các tín hiệu mẫu.",
      "Đường biên Voronoi là tập hợp các điểm có xác suất hậu nghiệm $\\Pr(s_T \\mid \\mathbf{r})$ bằng nhau, và nó luôn bằng không khi nhiễu AWGN tăng lên."
    ],
    ans: 1,
    hint: "Quy tắc ML có phụ thuộc vào phương sai nhiễu $\\sigma^2 = N_0/2$ không?",
    exp: "Đường biên Voronoi theo tiêu chuẩn khoảng cách ngắn nhất (ML) chỉ phụ thuộc <b>vị trí hình học</b> các điểm tín hiệu mẫu nên cố định. Khi phương sai nhiễu tăng, vector nhận phân tán rộng hơn nên xác suất vượt biên (lỗi ký hiệu) tăng."
  },
  {
    id: "ch05_009",
    chapter: 5,
    topic: "Đại lượng thống kê đầy đủ",
    source: "LectureNotes Câu 5.8",
    type: "mc",
    q: "Đối với mô hình kênh truyền AWGN, đâu là đại lượng thống kê đầy đủ giúp chúng ta có thể xác định được tín hiệu $s(t)$ từ tín hiệu $r(t)$?",
    svg: null,
    opts: [
      "Bản thân tín hiệu thu được $r(t)$",
      "Hình chiếu trực giao của $r(t)$ lên không gian tín hiệu $\\mathcal{S}$",
      "Cả hai đáp án trên",
      "Không có đáp án đúng"
    ],
    ans: 2,
    hint: "Chú ý định nghĩa thống kê đầy đủ: chính $r(t)$ hiển nhiên giữ toàn bộ thông tin, còn hình chiếu trực giao loại bỏ phần nhiễu độc lập $e(t) \\perp \\mathcal{S}$ mà không mất thông tin về $s(t)$.",
    exp: "Theo định nghĩa thống kê đầy đủ (sufficient statistic), <b>cả hai</b> đều là đại lượng thống kê đầy đủ: bản thân $r(t)$ hiển nhiên chứa toàn bộ thông tin về $s(t)$, và hình chiếu trực giao $\\mathbf{r}$ của $r(t)$ lên không gian tín hiệu $\\mathcal{S}$ cũng chứa đầy đủ thông tin thống kê (vì phần dư $e(t) \\perp \\mathcal{S}$ độc lập hoàn toàn với $s(t)$ và $\\mathbf{n}_{\\mathcal{S}}$). Trong thực tế bộ thu chọn $\\mathbf{r}$ để giảm chiều từ tín hiệu liên tục xuống vector $d$ chiều."
  },
  {
    id: "ch05_010",
    chapter: 5,
    topic: "Xác định vùng Voronoi 2D",
    source: "LectureNotes Câu 5.9",
    type: "ms",
    q: "Xét tập tín hiệu sau đây trên không gian tín hiệu hai chiều: $$\\begin{aligned} \\mathcal{M} = \\{ &s_1 = (1, 0),\\; s_2 = (1, 1),\\; s_3 = (0, 1),\\; s_4 = (-1, 1), \\\\ &s_5 = (-1, 0),\\; s_6 = (-1, -1),\\; s_7 = (0, -1),\\; s_8 = (1, -1) \\}. \\end{aligned}$$ Phát biểu nào sau đây là chính xác?",
    svg: null,
    opts: [
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\le -1/2,\\; y \\ge 1/2\\}$",
      "$\\mathcal{V}(s_2) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : x \\ge 0,\\; y \\ge 0\\}$",
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : -1 \\le x \\le 0,\\; 0 \\le y \\le 1\\}$",
      "$\\mathcal{V}(s_4) \\subseteq \\{(x, y) \\in \\mathbb{R}^2 : (x + 1)^2 + (y - 1)^2 \\le 1\\}$"
    ],
    ans: [0, 1],
    hint: "Tìm đường trung trực của $s_4(-1,1)$ với $s_3(0,1), s_5(-1,0)$, VÀ của $s_2(1,1)$ với $s_3(0,1), s_1(1,0)$!",
    exp: "Cả A và B đều đúng về mặt toán học:<br>- Với $s_4(-1, 1)$: trung trực với $s_3(0, 1)$ là $x = -1/2$ và với $s_5(-1, 0)$ là $y = 1/2$, nên $\\mathcal{V}(s_4) = \\{x \\le -1/2,\\; y \\ge 1/2\\}$ (đúng A, không bị chặn nên C và D sai).<br>- Với $s_2(1, 1)$: tương tự $\\mathcal{V}(s_2) = \\{x \\ge 1/2,\\; y \\ge 1/2\\} \\subseteq \\{x \\ge 0,\\; y \\ge 0\\}$ (đúng B)."
  },
  {
    id: "ch05_011",
    chapter: 5,
    topic: "Quyết định ML cho 8-PSK",
    source: "LectureNotes Câu 5.10",
    type: "mc",
    q: "Giả sử tín hiệu gửi đi nằm trong tập tín hiệu: $$\\begin{aligned} \\mathcal{M} = \\{ &s_1 = (1, 0),\\; s_2 = \\!\\left(\\tfrac{\\sqrt{2}}{2}, \\tfrac{\\sqrt{2}}{2}\\right),\\; s_3 = (0, 1),\\; s_4 = \\!\\left(-\\tfrac{\\sqrt{2}}{2}, \\tfrac{\\sqrt{2}}{2}\\right), \\\\ &s_5 = (-1, 0),\\; s_6 = \\!\\left(-\\tfrac{\\sqrt{2}}{2}, -\\tfrac{\\sqrt{2}}{2}\\right),\\; s_7 = (0, -1),\\; s_8 = \\!\\left(\\tfrac{\\sqrt{2}}{2}, -\\tfrac{\\sqrt{2}}{2}\\right) \\}. \\end{aligned}$$ Tín hiệu được gửi đi qua kênh AWGN, phương sai nhiễu $N_0 = 0.5$ và tín hiệu nhận được là $\\mathbf{r} = (0.2, 0.7)$. Tín hiệu quyết định theo tiêu chuẩn ML là:",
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
    opts: [
      "$s_3 = (0, 1)$",
      "$s_2 = \\left(\\dfrac{\\sqrt{2}}{2},\\; \\dfrac{\\sqrt{2}}{2}\\right)$",
      "$s_4 = \\left(-\\dfrac{\\sqrt{2}}{2},\\; \\dfrac{\\sqrt{2}}{2}\\right)$",
      "$s_1 = (1, 0)$"
    ],
    ans: 0,
    hint: "Tính $d^2$ từ $(0.2, 0.7)$ tới $s_3(0, 1)$ và $s_2(0.707, 0.707)$.",
    exp: "$$\\begin{aligned} d^2(\\mathbf{r}, s_3) &= (0.2 - 0)^2 + (0.7 - 1)^2 = 0.13 \\text{ (nhỏ nhất)}, \\\\ d^2(\\mathbf{r}, s_2) &= (0.2 - 0.707)^2 + (0.7 - 0.707)^2 \\approx 0.257, \\\\ d^2(\\mathbf{r}, s_4) &\\approx 0.823,\\quad d^2(\\mathbf{r}, s_1) = 1.13. \\end{aligned}$$Vậy quyết định ML là <b>$s_3 = (0, 1)$</b>. <i>(Lưu ý: đề PDF ghi phương sai nhiễu $N_0 = 0.5$, chính xác hơn là $\\sigma^2 = N_0/2$.)</i>"
  },
  {
    id: "ch05_012",
    chapter: 5,
    topic: "Vùng Voronoi 1D",
    source: "LectureNotes Câu 5.11",
    type: "mc",
    q: "Xét tập tín hiệu sau đây trên không gian tín hiệu 1 chiều: $$\\mathcal{M} = \\{s_1 = +\\alpha,\\; s_2 = -\\alpha\\}, \\quad \\alpha > 0.$$ Phát biểu nào sau đây là chính xác?",
    svg: null,
    opts: [
      "$\\mathcal{V}(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\ge 0\\}$",
      "$\\mathcal{V}(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\le 0\\}$",
      "$\\mathcal{V}(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\ge \\alpha\\}$",
      "$\\mathcal{V}(s_2) \\subseteq \\{x \\in \\mathbb{R} : x \\le -\\alpha\\}$"
    ],
    ans: 1,
    hint: "Điểm giữa của $+\\alpha$ và $-\\alpha$ là $0$.",
    exp: "Điểm cách đều $s_1 = +\\alpha$ và $s_2 = -\\alpha$ là $x = 0$. Do đó mọi $x \\le 0$ gần $s_2 = -\\alpha$ hơn, tức $\\mathcal{V}(s_2) = \\{x \\in \\mathbb{R} : x \\le 0\\}$."
  },
  {
    id: "ch05_013",
    chapter: 5,
    topic: "Kênh Rayleigh fading",
    source: "LectureNotes Câu 5.12",
    type: "ms",
    q: "Xét mô hình kênh truyền Rayleigh fading đơn giản có dạng: $$r(t) = h \\cdot s(t) + n(t),$$ trong đó $h \\in (0, 1)$ là hệ số fading Rayleigh, biểu diễn sự suy hao ngẫu nhiên của tín hiệu do môi trường truyền. Phát biểu nào sau đây là đúng?",
    svg: null,
    opts: [
      "Giả sử kênh truyền không có nhiễu, tín hiệu nhận được $r(t)$ có biên độ nhỏ hơn tín hiệu đã truyền $s(t)$.",
      "Giả sử kênh truyền không có nhiễu, nếu $s(t)$ là tín hiệu năng lượng thì tín hiệu nhận được $r(t)$ cũng là tín hiệu năng lượng và có năng lượng ít hơn so với $s(t)$.",
      "Giả sử $n(t)$ là nhiễu Gaussian với kỳ vọng bằng $0$ và phương sai bằng $N_0/2$, khi đó tiêu chuẩn ML vẫn tương đương với việc tìm tín hiệu $s$ sao cho $d_E(\\mathbf{r}, \\mathbf{s})$ nhỏ nhất.",
      "Tỷ lệ nhiễu trên tín hiệu (SNR) của mô hình kênh truyền Rayleigh fading luôn lớn hơn SNR của kênh truyền AWGN với cùng loại nhiễu."
    ],
    ans: [0, 1],
    hint: "Vì $0 < h < 1$, ta phải so sánh $\\mathbf{r}$ với $h\\mathbf{s}$, KHÔNG phải $\\mathbf{s}$!",
    exp: "Với $0 < h < 1$: biên độ bị suy giảm $|r(t)| = h|s(t)| < |s(t)|$ (A đúng) và năng lượng bị suy giảm $E_r = h^2 E_s < E_s$ (B đúng). Câu C sai vì tiêu chuẩn ML khi biết $h$ phải cực tiểu hóa $d_E(\\mathbf{r}, h\\mathbf{s})$ chứ không phải $d_E(\\mathbf{r}, \\mathbf{s})$. Câu D sai vì SNR (tỷ lệ tín hiệu trên nhiễu) giảm đi $h^2$ lần so với kênh AWGN. <i>(Lưu ý: bản PDF ở câu D dịch nhầm SNR thành “Tỷ lệ nhiễu trên tín hiệu”.)</i>"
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
    exp: "$d^2$ tới $(0, 1)$ là $0.2^2 + (-0.3)^2 = 0.13$ (nhỏ nhất). Tới $(1, 0)$ là $1.13$, tới $(-1, 0)$ là $1.93$, tới $(0, -1)$ là $2.93$. Vậy chọn <b>$(0, 1)$</b>."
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
    hint: "Dùng công thức $\\mathrm{Var}(X) = E\\{X^2\\} - (E\\{X\\})^2$, suy ra $E\\{X^2\\} = \\sigma_X^2 + \\mu_X^2$.",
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
    exp: "Moment bậc $2k$ của phân phối chuẩn tắc $\\mathcal{N}(0, 1)$ là $(2k - 1)!!$. Với $k = 2$: $E\\{X^4\\} = 3!! = 3\\times 1 = 3$."
  },
  {
    id: "ch05_016",
    chapter: 5,
    topic: "Ngưỡng quyết định MAP 1D",
    source: "Slide Lec04.2 & LectureNotes Ch.5",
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
