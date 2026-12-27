window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};
window.STUDY_HUB_IT4172_DATA.chapterQuestions = window.STUDY_HUB_IT4172_DATA.chapterQuestions || {};

window.STUDY_HUB_IT4172_DATA.chapterQuestions[3] = [
  {
    id: "it4172_ch03_001",
    chapter: 3,
    topic: "Tìm PTSP từ đáp ứng xung",
    source: "Lecture Notes · Ch.3.3.1 Bài tập 1 (tr.85–86)",
    type: "essay",
    q: "Một hệ thống tuyến tính bất biến nhân quả có đáp ứng xung $h(n) = 2 \\cdot 3^n u(n) + 4 \\cdot 5^n u(n)$ (giáo trình in nhầm ký hiệu $x(n)$). Hãy xác định hàm truyền đạt $H(z)$ và phương trình sai phân của hệ thống.",
    hint: "Lấy biến đổi Z của từng số hạng mũ nhân quả rồi quy đồng mẫu số.",
    exp: "Biến đổi Z cho: $$H(z) = \\frac{2}{1 - 3z^{-1}} + \\frac{4}{1 - 5z^{-1}} = \\frac{6 - 22z^{-1}}{1 - 8z^{-1} + 15z^{-2}}, \\quad |z| > 5$$ Suy ra phương trình sai phân: $$y(n) - 8y(n-1) + 15y(n-2) = 6x(n) - 22x(n-1)$$"
  },
  {
    id: "it4172_ch03_002",
    chapter: 3,
    topic: "Hàm truyền, cực-không và h(n)",
    source: "Lecture Notes · Ch.3.3.1 Bài tập 2 (tr.86)",
    type: "essay",
    q: "Hệ thống tuyến tính bất biến nhân quả có phương trình sai phân $y(n) - 3y(n-1) + 2y(n-2) = x(n-1)$.<br>(a) Xác định hàm truyền đạt $H(z)$, các điểm không và điểm cực.<br>(b) Xác định đáp ứng xung $h(n)$ của hệ thống.",
    hint: "Biểu diễn $H(z)$ theo lũy thừa dương của $z$ để đọc trực tiếp điểm không và điểm cực.",
    exp: "(a) Biến đổi Z hai vế: $$H(z) = \\frac{z^{-1}}{1 - 3z^{-1} + 2z^{-2}} = \\frac{z}{(z - 1)(z - 2)}, \\quad |z| > 2$$ Điểm không: $z_0 = 0$ (và một điểm không ở $\\infty$). Điểm cực: $p_1 = 1$, $p_2 = 2$.<br>(b) Tách phân thức $\\dfrac{H(z)}{z} = \\dfrac{1}{(z-1)(z-2)} = \\dfrac{1}{z-2} - \\dfrac{1}{z-1}$: $$h(n) = (2^n - 1)u(n)$$"
  },
  {
    id: "it4172_ch03_003",
    chapter: 3,
    topic: "Khảo sát tính ổn định bậc 2",
    source: "Lecture Notes · Ch.3.3.2 Bài tập 1 (tr.94)",
    type: "ms",
    q: "Trong 4 hệ thống nhân quả dưới đây (Lecture Notes tr.94), chọn các hệ thống <b>ổn định BIBO</b>:",
    opts: [
      "$y(n) - \\frac{5}{8}y(n-1) + \\frac{1}{8}y(n-2) = x(n)$",
      "$y(n) - 3y(n-1) + 2y(n-2) = 4x(n) + 5x(n-1)$",
      "$y(n) - 3y(n-1) + 2y(n-2) = x(n)$",
      "$y(n) - 4y(n-1) + 5y(n-2) = x(n)$"
    ],
    ans: [0],
    hint: "Kiểm tra điều kiện tam giác ổn định với $1 + a_1 z^{-1} + a_2 z^{-2}$: $|a_2| < 1$ và $|a_1| < 1 + a_2$.",
    exp: "Chỉ hệ <b>$y(n) - \\frac{5}{8}y(n-1) + \\frac{1}{8}y(n-2) = x(n)$</b> có cặp cực phức liên hợp $z_{1,2} = \\dfrac{5 \\pm j\\sqrt{7}}{16}$ với môđun $|z_{1,2}| = \\sqrt{1/8} \\approx 0.354 < 1$, đều nằm bên trong đường tròn đơn vị. Ba hệ còn lại có cực tại $z = 1, 2$ hoặc $z = 2 \\pm j$ (đều không ổn định)."
  },
  {
    id: "it4172_ch03_004",
    chapter: 3,
    topic: "Độ lớn điểm cực và tính ổn định",
    source: "Lecture Notes · Ch.3.3.2 Bài tập 1 (tr.94)",
    type: "sa",
    q: "Xét hệ thống nhân quả $y(n) - 4y(n-1) + 5y(n-2) = x(n)$. Tính môđun $|p|$ của cặp cực phức liên hợp của hệ thống (làm tròn 3 chữ số thập phân).",
    ans: 2.236,
    tol: 0.005,
    unit: "",
    disp: "2.236 (√5)",
    hint: "Giải phương trình $z^2 - 4z + 5 = 0$ rồi tính $|z| = \\sqrt{a^2 + b^2}$.",
    exp: "Phương trình đặc trưng $z^2 - 4z + 5 = 0$ có hai nghiệm phức $z_{1,2} = 2 \\pm j$. Môđun của mỗi cực là: $$|p| = \\sqrt{2^2 + 1^2} = \\sqrt{5} \\approx 2.236 > 1$$ nên hệ không ổn định."
  },
  {
    id: "it4172_ch03_005",
    chapter: 3,
    topic: "Kiểm tra ổn định bậc cao",
    source: "Lecture Notes · Ch.3.3.2 Bài tập 2 (tr.94)",
    type: "essay",
    q: "Khảo sát tính ổn định của các hệ thống nhân quả sau:<br>(a) $y(n) - 0.02y(n-1) - 0.1y(n-2) - 0.03y(n-3) - 0.25y(n-4) = 0.5x(n) + 0.3x(n-1)$<br>(b) $y(n) - 0.15y(n-3) - 0.3y(n-4) - 0.2y(n-5) - 0.01y(n-6) = 0.1x(n) + 0.2x(n-1)$",
    hint: "Dùng điều kiện đủ $\\sum_{k=1}^{N} |a_k| < 1$ để chứng minh mọi nghiệm của $A(z) = 0$ đều thỏa mãn $|z| < 1$ (định lý Rouché).",
    exp: "(a) Tổng độ lớn các hệ số phản hồi: $$\\sum_{k=1}^{4} |a_k| = 0.02 + 0.1 + 0.03 + 0.25 = 0.40 < 1$$ Nếu $|z| \\ge 1$ thì $\\left|\\sum a_k z^{-k}\\right| \\le 0.40 < 1$, nên không thể có nghiệm với $|z| \\ge 1$. Vậy hệ <b>ổn định BIBO</b>.<br>(b) Tương tự: $$\\sum_{k=1}^{6} |a_k| = 0.15 + 0.3 + 0.2 + 0.01 = 0.66 < 1$$ Do đó mọi cực đều nằm trong đường tròn đơn vị, hệ <b>ổn định BIBO</b>."
  },
  {
    id: "it4172_ch03_006",
    chapter: 3,
    topic: "Biến đổi Z một phía (triệt tiêu cực-không)",
    source: "Lecture Notes · Ch.3 Bài tập 1 (tr.98)",
    type: "mc",
    q: "Ứng dụng biến đổi Z một phía để giải phương trình sai phân $y(n) - \\frac{1}{2}y(n-1) = x(n) - \\frac{1}{2}x(n-1)$ biết $x(n) = \\delta(n)$ và điều kiện đầu $y(-1) = 0$ (với $x(-1) = 0$). Đáp ứng $y(n)$ là:",
    opts: [
      "$y(n) = \\delta(n)$",
      "$y(n) = (0.5)^n u(n)$",
      "$y(n) = 0.5\\delta(n-1)$",
      "$y(n) = \\delta(n) - 0.5\\delta(n-1)$"
    ],
    ans: 0,
    hint: "Thay $X^+(z) = 1$ và $y(-1) = x(-1) = 0$ vào phương trình biến đổi Z một phía.",
    exp: "Biến đổi Z một phía cho: $$Y^+(z)\\left(1 - \\frac{1}{2}z^{-1}\\right) = X^+(z)\\left(1 - \\frac{1}{2}z^{-1}\\right)$$ Vì $X^+(z) = 1$ và $y(-1)=x(-1)=0$, hai thừa số triệt tiêu nhau nên $Y^+(z) = 1$, suy ra <b>$y(n) = \\delta(n)$</b>."
  },
  {
    id: "it4172_ch03_007",
    chapter: 3,
    topic: "Đáp ứng đầu vào không và trạng thái không",
    source: "Lecture Notes · Ch.3 Bài tập 2 (tr.98)",
    type: "essay",
    q: "Một hệ thống nhân quả biểu diễn bởi phương trình sai phân $y(n) = 0.5y(n-1) + x(n) + 2x(n-1)$, điều kiện đầu $y(-1) = 1$ (với $x(-1) = 0$). Xác định đáp ứng đầu vào không $y_{zi}(n)$, đáp ứng trạng thái không $y_{zs}(n)$ và đáp ứng toàn phần $y(n)$ khi $x(n) = u(n)$.",
    hint: "Áp dụng công thức $\\mathcal{Z}^+\\{y(n-1)\\} = z^{-1}Y^+(z) + y(-1)$.",
    exp: "Biến đổi Z một phía hai vế: $$Y^+(z) = \\frac{0.5}{1 - 0.5z^{-1}} + \\frac{1 + 2z^{-1}}{(1 - 0.5z^{-1})(1 - z^{-1})}$$ Đáp ứng đầu vào không: $$y_{zi}(n) = 0.5 \\cdot (0.5)^n u(n) = (0.5)^{n+1}u(n)$$ Tách phân thức phần trạng thái không: $\\dfrac{1+2z^{-1}}{(1-0.5z^{-1})(1-z^{-1})} = \\dfrac{6}{1-z^{-1}} - \\dfrac{5}{1-0.5z^{-1}}$, suy ra: $$y_{zs}(n) = \\left[6 - 5(0.5)^n\\right]u(n)$$ Đáp ứng toàn phần: $$y(n) = y_{zi}(n) + y_{zs}(n) = \\left[6 - 4.5(0.5)^n\\right]u(n)$$"
  },
  {
    id: "it4172_ch03_008",
    chapter: 3,
    topic: "Hàm truyền đạt từ sơ đồ khối miền Z",
    source: "Lecture Notes · Ch.3.3 Bài tập 1 (tr.101)",
    type: "mc",
    q: "Xét sơ đồ Bài tập 1 (Lecture Notes tr.101): tín hiệu $X(z)$ đi qua nhánh thẳng hệ số $a$, nhánh trễ $D$ hệ số $b$, và nhánh hai khâu trễ $D$ hệ số $c$ rồi cộng lại ra $Y(z)$. Hàm truyền đạt $H(z)$ là:",
    opts: [
      "$H(z) = a + b z^{-1} + c z^{-2}$",
      "$H(z) = \\dfrac{a}{1 - bz^{-1} - cz^{-2}}$",
      "$H(z) = a + bz + cz^2$",
      "$H(z) = \\dfrac{1}{a + bz^{-1} + cz^{-2}}$"
    ],
    ans: 0,
    hint: "Mỗi khâu trễ $D$ tương ứng với phép nhân $z^{-1}$ trên miền Z.",
    exp: "Ba nhánh song song có hàm truyền lần lượt là $a$, $bz^{-1}$, $cz^{-2}$. Cộng lại ta thu được <b>$H(z) = a + b z^{-1} + c z^{-2}$</b>."
  },
  {
    id: "it4172_ch03_009",
    chapter: 3,
    topic: "Hàm truyền đạt từ sơ đồ khối miền Z",
    source: "Lecture Notes · Ch.3.3 Bài tập 2 (tr.101)",
    type: "mc",
    q: "Xét sơ đồ dạng trực tiếp I bậc 1 (Bài tập 2, tr.101): $W(z) = (b_0 + b_1 z^{-1})X(z)$ và $Y(z) = W(z) - a_1 z^{-1}Y(z)$. Hàm truyền đạt $H(z)$ là:",
    opts: [
      "$H(z) = \\dfrac{b_0 + b_1 z^{-1}}{1 + a_1 z^{-1}}$",
      "$H(z) = \\dfrac{b_0 + b_1 z^{-1}}{1 - a_1 z^{-1}}$",
      "$H(z) = \\dfrac{1 + a_1 z^{-1}}{b_0 + b_1 z^{-1}}$",
      "$H(z) = (b_0 + b_1 z^{-1})(1 + a_1 z^{-1})$"
    ],
    ans: 0,
    hint: "Chuyển hạng tử chứa $Y(z)$ sang vế trái rồi lấy tỉ số $Y(z)/X(z)$.",
    exp: "Từ $Y(z)(1 + a_1 z^{-1}) = (b_0 + b_1 z^{-1})X(z)$, suy ra <b>$H(z) = \\dfrac{b_0 + b_1 z^{-1}}{1 + a_1 z^{-1}}$</b>."
  },
  {
    id: "it4172_ch03_010",
    chapter: 3,
    topic: "Hàm truyền đạt và h(n) từ sơ đồ khối",
    source: "Lecture Notes · Ch.3.3 Bài tập 3 (tr.101)",
    type: "essay",
    q: "Xét sơ đồ Bài tập 3 (Lecture Notes tr.101): tín hiệu trung gian $X_1(z) = X(z) + \\alpha z^{-1}X_1(z)$ và đầu ra $Y(z) = X_1(z) + z^{-1}X_1(z)$. Xác định hàm truyền đạt $H(z)$ và đáp ứng xung nhân quả $h(n)$.",
    hint: "Rút $X_1(z)$ theo $X(z)$ trước, sau đó thay vào $Y(z)$.",
    exp: "Từ $X_1(z)(1 - \\alpha z^{-1}) = X(z) \\Rightarrow X_1(z) = \\dfrac{X(z)}{1 - \\alpha z^{-1}}$. Thay vào $Y(z) = (1 + z^{-1})X_1(z)$: $$H(z) = \\frac{1 + z^{-1}}{1 - \\alpha z^{-1}} = \\frac{1}{1 - \\alpha z^{-1}} + \\frac{z^{-1}}{1 - \\alpha z^{-1}}$$ Biến đổi Z ngược cho đáp ứng xung nhân quả: $$h(n) = \\alpha^n u(n) + \\alpha^{n-1}u(n-1)$$"
  },
  {
    id: "it4172_ch03_011",
    chapter: 3,
    topic: "Giá trị đầu và giá trị cuối",
    source: "Lecture Notes · Ch.3 (Biến đổi Z một phía)",
    type: "sa",
    q: "Một tín hiệu nhân quả có biến đổi Z là $X(z) = \\dfrac{2 + 3z^{-1}}{(1 - z^{-1})(1 - 0.5z^{-1})}$. Áp dụng định lý giá trị cuối để tính $x(\\infty)$.",
    ans: 10,
    tol: 0.005,
    unit: "",
    disp: "10",
    hint: "Điều kiện áp dụng: mọi cực của $(1 - z^{-1})X(z)$ nằm trong đường tròn đơn vị. Khi đó $x(\\infty) = \\lim_{z \\to 1}(1 - z^{-1})X(z)$.",
    exp: "Ta có $(1 - z^{-1})X(z) = \\dfrac{2 + 3z^{-1}}{1 - 0.5z^{-1}}$, chỉ có cực tại $z = 0.5$ (bên trong đường tròn đơn vị). Do đó: $$x(\\infty) = \\frac{2 + 3}{1 - 0.5} = \\frac{5}{0.5} = 10$$"
  },
  {
    id: "it4172_ch03_012",
    chapter: 3,
    topic: "Miền hội tụ (ROC)",
    source: "Lecture Notes · Ch.3.1 (tr.67–72)",
    type: "mc",
    q: "Với tín hiệu nhân quả $x(n) = (0.5)^n u(n) - (2)^n u(n)$, miền hội tụ (ROC) của $X(z)$ là:",
    opts: [
      "$|z| > 2$",
      "$|z| < 0.5$",
      "$0.5 < |z| < 2$",
      "Toàn bộ mặt phẳng Z trừ $z = 0$."
    ],
    ans: 0,
    hint: "Miền hội tụ của tổng hai tín hiệu là giao của hai miền hội tụ thành phần.",
    exp: "Ta có $(0.5)^n u(n) \\leftrightarrow \\dfrac{1}{1-0.5z^{-1}}$ ($|z| > 0.5$) và $-(2)^n u(n) \\leftrightarrow \\dfrac{-1}{1-2z^{-1}}$ ($|z| > 2$). Giao của hai miền hội tụ là <b>$|z| > 2$</b>."
  }
];
