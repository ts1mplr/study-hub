window.IT4593 = window.IT4593 || {};
window.IT4593.LECTURE_NOTES = window.IT4593.LECTURE_NOTES || [];

window.IT4593.LECTURE_NOTES.push({
  chapter: 5,
  title: "Lý thuyết ra quyết định",
  slide: "Lec04.2",
  pages: "tr. 76–89",
  summary: "Chương này trình bày các nguyên lý và tiêu chuẩn quyết định trong quá trình giải điều chế tín hiệu ở bộ thu của hệ thống thông tin số. Trước hết, chương giới thiệu các nhiệm vụ chính của bộ thu, sau đó lần lượt phân tích các tiêu chuẩn quyết định phổ biến như Maximum a Posteriori (MAP) và Maximum Likelihood (ML), đồng thời chỉ ra mối liên hệ giữa chúng. Tiếp theo, chương đi sâu vào trường hợp tín hiệu Gaussian, chứng minh rằng tiêu chuẩn ML tương đương với tiêu chuẩn khoảng cách ngắn nhất, từ đó dẫn tới khái niệm vùng Voronoi trong không gian tín hiệu. Các ví dụ trực quan và hình minh họa được cung cấp để giúp người học nắm vững cơ sở lý thuyết và hình dung quá trình ra quyết định.",
  sections: [
    {
      heading: "5.1 Nhiệm vụ của bộ thu",
      bodyHtml: `
<p>Từ tín hiệu nhận được $r(t)$, với giả thiết nhiễu trong quá trình truyền được mô hình hóa $r(t) = s(t) + n(t)$, bộ thu có nhiệm vụ khôi phục lại $s(t)$. Về mặt xử lý, cần chia tín hiệu thành các khoảng thời gian độ dài $T$, cụ thể như sau:</p>
$$r(t) = \\bigl(\\underbrace{r[0](t)}_{T} \\mid \\underbrace{r[1](t)}_{T} \\mid \\ldots \\mid \\underbrace{r[k](t)}_{T} \\mid \\ldots\\bigr), \\tag{5.1}$$
$$s(t) = \\bigl(\\underbrace{s[0](t)}_{T} \\mid \\underbrace{s[1](t)}_{T} \\mid \\ldots \\mid \\underbrace{s[k](t)}_{T} \\mid \\ldots\\bigr), \\tag{5.2}$$
$$n(t) = \\bigl(\\underbrace{n[0](t)}_{T} \\mid \\underbrace{n[1](t)}_{T} \\mid \\ldots \\mid \\underbrace{n[k](t)}_{T} \\mid \\ldots\\bigr). \\tag{5.3}$$
<p>Hình 5.1 minh họa ví dụ về phân chia tín hiệu nhận được $r(t)$ thành các khoảng thời gian độ dài $T$ đối với tín hiệu truyền $s(t)$, nhiễu $n(t)$ và tín hiệu thu $r(t)$. Một vấn đề được đặt ra đó là liệu có thể phân tích một cách độc lập các tín hiệu nhận được ứng với một khoảng thời gian bất kỳ? Nói cách khác, việc phân tích $r[k](t)$ có phụ thuộc vào $r[j](t), s[j](t), n[j](t)$ với $j \\neq k$ không? Để làm rõ các vấn đề này, chúng ta xét trong khoảng thời gian thứ $k$, với $kT \\leq t < (k + 1)T$ với tín hiệu nhận được biểu diễn như sau:</p>
$$r[k](t) = s[k](t) + n[k](t). \\tag{5.4}$$
<p>Một số nhận xét từ (5.4): thứ nhất, $r[k](t)$ phụ thuộc hoàn toàn vào tín hiệu đã truyền $s[k](t)$ và nhiễu kênh truyền $n[k](t)$ trong khoảng thời gian xem xét $[kT, (k + 1)T)$; thứ hai, $s[k](t)$ chỉ tồn tại trong khoảng thời gian $[kT, (k + 1)T)$ và độc lập thống kê với $s[m](t)$ với $m \\neq k$. Như vậy $r[k](t)$ độc lập với $s[m](t)$ với $m \\neq k$; tương tự, $r[k](t)$ độc lập với $n[m](t)$ với $m \\neq k$. Như vậy, các khoảng thời gian có thể được xử lý một cách độc lập với nhau. Nói cách khác, hiện tượng nhiễu liên ký tự (intersymbol interference - ISI) không diễn ra.</p>
<p>Giả thiết xét trong thời gian gốc, tức $k = 0$, chúng ta có tín hiệu nhận được mô tả từ (5.4) như sau:</p>
$$r[0](t) = s[0](t) + n[0](t). \\tag{5.5}$$
<p>Do hiện tượng nhiễu liên ký tự không xảy ra, không mất tính tổng quát, ta có thể lược bỏ chỉ số $[0]$ khỏi (5.5). Khi đó, ta sẽ giải mã và thu lại được $s(t)$ từ tín hiệu nhận $r(t)$ bằng một phương pháp hợp lý.</p>

<div class="th-note">
<b>[Hình 5.1]</b> Phân chia tín hiệu truyền $s(t)$, nhiễu $n(t)$ và tín hiệu nhận $r(t)$ thành các khoảng thời gian độ dài $T$.
</div>
`,
      svg: null
    },
    {
      heading: "5.2 Biểu diễn sử dụng không gian tín hiệu",
      bodyHtml: `
<p>Tín hiệu đã truyền $s(t)$ chắc chắn thuộc không gian tín hiệu $S$. Tuy nhiên, $n(t)$ nói chung là một tín hiệu không thuộc $S$. Do vậy, một cách tổng quát $r(t) \\notin S$. Tuy $n(t) \\notin S$, chúng ta vẫn chiếu nhiễu lên cơ sở trực chuẩn $B = \\{b_j(t)\\}_{j=1}^{d}$ với thành phần chiếu thứ $j$ như sau:</p>
$$n_j = \\int_0^T n(t) b_j(t)\\,dt, \\quad \\forall j = 1, \\ldots, d. \\tag{5.6}$$
<p>Lưu ý là $n_j$ và $n_i$ độc lập thống kê nếu $i \\neq j$. Chúng ta có thể chứng minh được các thành phần $n_j$ trong công thức (5.6) trên là các biến ngẫu nhiên Gauss với giá trị kỳ vọng $E\\{n_j\\} = 0$, phương sai $\\sigma^2 = N_0/2$. Thật vậy, giá trị kỳ vọng có thể được tính như sau:</p>
$$E\\{n_j\\} = E\\left\\{\\int_0^T n(t) b_j(t)\\,dt\\right\\} = \\int_0^T E\\{n(t)\\} b_j(t)\\,dt = 0, \\tag{5.7}$$
<p>sử dụng tính chất $E\\{n(t)\\} = 0$. Để tính phương sai của $n_j$, chúng ta xem xét trường hợp tổng quát:</p>
$$E\\{n_j n_i\\} = E\\left\\{\\int_0^T n(t) b_j(t)\\,dt \\int_0^T n(x) b_i(x)\\,dx\\right\\} = E\\left\\{\\int_0^T \\int_0^T n(t) n(x) b_j(t) b_i(x)\\,dt\\,dx\\right\\}$$
$$= \\int_0^T \\int_0^T E\\{n(t) n(x)\\} b_j(t) b_i(x)\\,dt\\,dx = \\int_0^T \\int_0^T \\frac{N_0}{2} \\delta(t - x) b_j(t) b_i(x)\\,dt\\,dx. \\tag{5.8}$$
<p>Xung Dirac $\\delta(t - x) = 1$ khi và chỉ khi $t = x$, các trường hợp khác $t \\neq x$ thì $\\delta(t - x) = 0$. Do đó, kỳ vọng trong (5.8) có thể viết lại như sau:</p>
$$E\\{n_j n_i\\} = \\frac{N_0}{2} \\int_0^T b_j(t) b_i(t)\\,dt = \\begin{cases} N_0/2, & j = i, \\\\ 0, & j \\neq i, \\end{cases} \\tag{5.9}$$
<p>tức là bằng $N_0/2$ nếu $j = i$, và bằng $0$ nếu $j \\neq i$. Do đó phương sai của nhiễu $n_j$ có thể được xác định từ (5.9) như sau:</p>
$$\\sigma^2 = E\\{n_j^2\\} = \\frac{N_0}{2}. \\tag{5.10}$$
<p>Nói cách khác, thành phần nhiễu $n_j$ có phân phối Gaussian, ký hiệu là $n_j \\sim \\mathcal{N}(0, N_0/2)$. Bây giờ chúng ta xem xét thành phần nhiễu trong không gian tín hiệu $S$. Chiếu $n(t)$ lên hệ cơ sở trực chuẩn được xác định bởi (5.6) sau đó tổng hợp nhiễu trong không gian tín hiệu, chúng ta nhận được:</p>
$$n_S(t) = \\sum_{j=1}^{d} n_j b_j(t). \\tag{5.11}$$
<p>Như vậy, $n_S(t) \\in S$ hay chính là phần tín hiệu của $n(t)$ thuộc $S$. Một cách tổng quát, $n(t) \\neq n_S(t)$ bởi vì tính chất của nhiễu. Do đó, chúng ta phân tích nhiễu thành hai thành phần như sau:</p>
$$n(t) = n_S(t) + e(t), \\tag{5.12}$$
<p>trong đó $e(t)$ là thành phần của $n(t)$ không thuộc $S$, ký hiệu $e(t) \\notin S$. Xét tại thời điểm $t = t^*$ bất kỳ, ta có:</p>
$$E\\{n_S(t^*) e(t^*)\\} = E\\{n_S(t^*)\\} E\\{e(t^*)\\} = 0, \\tag{5.13}$$
<p>nghĩa là $n_S(t^*)$ và $e(t^*)$ là độc lập thống kê tại thời điểm $t^*$. Tổng quát hóa, thành phần nhiễu trong và ngoài không gian $S$ là độc lập thống kê.</p>
<p>Chúng ta sẽ tiến hành biểu diễn tín hiệu nhận $r(t)$ trong không gian tín hiệu mặc dù đã quan sát $r(t) \\notin S$. Chiếu $r(t)$ lên hệ cơ sở trực chuẩn với các thành phần $r_j$, $j = 1, \\ldots, d$, được tính như sau:</p>
$$r_j = \\int_0^T r(t) b_j(t)\\,dt. \\tag{5.14}$$
<p>Chúng ta ký hiệu $r_S(t)$ là thành phần thuộc không gian tín hiệu $S$ của $r(t)$ và được định nghĩa bởi:</p>
$$r_S(t) = \\sum_{j=1}^{d} r_j b_j(t), \\tag{5.15}$$
<p>và ký hiệu $r_S(t) \\in S$. Tuy nhiên, một cách tổng quát, $r(t) \\neq r_S(t)$, do sự xuất hiện của nhiễu. Do đó, chúng ta biểu diễn lại tín hiệu nhận như sau:</p>
$$r(t) = s(t) + n(t) = s(t) + n_S(t) + e(t), \\tag{5.16}$$
<p>bằng cách sử dụng $n(t) = n_S(t) + e(t)$. Sau đó, (5.16) được biểu diễn lại:</p>
$$r(t) = r_S(t) + e(t), \\tag{5.17}$$
<p>với $r_S(t) = s(t) + n_S(t)$. Lưu ý $r_S(t)$ thuộc không gian tín hiệu và nó là đủ về mặt thống kê để khôi phục lại $s(t)$.</p>
`,
      svg: null
    },
    {
      heading: "5.3 Thông tin đầy đủ về mặt thống kê",
      bodyHtml: `
<p>Từ (5.17), vấn đề của bộ thu được diễn giải như sau: Cho thành phần tín hiệu nhận được $r_S(t) = s(t) + n_S(t)$, hãy tìm cách khôi phục $s(t)$.</p>
<p>Sự khác biệt duy nhất giữa hai mô hình diễn giải $r(t)$ và $r_S(t)$ là sự tồn tại của $e(t)$. Đây là thành phần nhiễu không thuộc không gian tín hiệu $S$ và nó độc lập thống kê với cả $s(t)$ và $n_S(t)$. Chúng ta có các quan sát sau: $r_S(t)$ chứa thống kê đầy đủ để giải quyết vấn đề xác định tín hiệu truyền đi $s(t)$ trong không gian $S$; các chiều không gian khác không chứa thông tin có ích mà chỉ chứa nhiễu. Hình 5.2 minh họa trực quan trong không gian 3 chiều mối quan hệ giữa tín hiệu truyền $\\mathbf{s}_T$, nhiễu trong không gian $S$, nhiễu ngoài $e(t)$ và tín hiệu nhận $r(t)$.</p>
<p>Bây giờ chúng ta đi thiết lập véc-tơ rời rạc (tín hiệu số) bằng phép chiếu lên hệ cơ sở trực chuẩn của không gian tín hiệu $S$ từ $r(t)$ đảm bảo khôi phục lại tín hiệu truyền đi. Do cả ba véc-tơ trong (5.17) bao gồm $r_S(t)$, $s(t)$, và $n_S(t)$ thuộc không gian tín hiệu $S$. Chúng ta sử dụng phép chiếu để viết lại (5.17) dưới dạng véc-tơ rời rạc, cụ thể:</p>
$$\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}, \\tag{5.18}$$
<p>trong đó, $\\mathbf{r} \\in \\mathbb{R}^d$ là thành phần vector nhận được trong không gian $S$ bằng phép chiếu $r(t)$ lên cơ sở trực chuẩn; $\\mathbf{s}_T \\in M$ là tín hiệu gửi đi từ bên phát; và $\\mathbf{n}$ là véc-tơ nhiễu trong không gian $S$. Về mặt biểu diễn, $\\mathbf{r} = (r_1, \\ldots, r_j, \\ldots, r_d)$ với $r_j$ được xác định bởi (5.14), $\\mathbf{n} = (n_1, \\ldots, n_j, \\ldots, n_d)$ với $n_j$ được xác định bởi (5.6). Tương tự $\\mathbf{s}_T = (s_1, \\ldots, s_j, \\ldots, s_d)$.</p>
<p>Véc-tơ nhận được $\\mathbf{r}$ trong không gian $S$ có các thành phần được tính bởi: $r_j = s_j + n_j$. Thành phần $r_j$ là các biến ngẫu nhiên Gaussian với các thông tin sau: giá trị kỳ vọng $E\\{r_j\\} = s_j$; phương sai $\\sigma_j^2 = N_0/2$. Bên cạnh đó, hai tín hiệu nhận $r_i$ và $r_j$ với $i \\neq j$ là độc lập thống kê:</p>
$$E\\{r_i r_j\\} = E\\{r_i\\} E\\{r_j\\} = s_i s_j, \\tag{5.19}$$
<p>với lưu ý $r_i = s_i + n_i$ và $r_j = s_j + n_j$. Như vậy, từ tín hiệu nhận $r(t)$, véc-tơ $\\mathbf{r}$ được thiết kế dễ dàng từ các tín hiệu cơ sở trực chuẩn đã biết và có thể sử dụng để khôi phục tín hiệu số truyền từ bên phát.</p>

<div class="th-note">
<b>[Hình 5.2]</b> Minh họa 3D mối quan hệ giữa tín hiệu truyền, nhiễu trong/ngoài không gian $S$ (trong đó $e(t)$ là nhiễu ngoài) và tín hiệu nhận.
</div>
`,
      svg: null
    },
    {
      heading: "5.4 Tiêu chuẩn và lý thuyết ra quyết định",
      bodyHtml: `
<p>Vấn đề đặt ra là từ $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$ nhận được tại bộ thu, chúng ta cần khôi phục lại $\\mathbf{s}_T$ gửi đi từ bên phát. Chúng ta đã biết $\\mathbf{s}_T$ về cơ bản là một trong những tín hiệu trong chùm tín hiệu rời rạc được gửi đi. Như vậy, chúng ta cần chọn $\\mathbf{s}_R \\in M$ là tập chùm tín hiệu rời rạc ban đầu, sao cho quyết định đúng được đưa ra là thành công với $\\mathbf{s}_R = \\mathbf{s}_T$. Tuy nhiên, không phải lúc nào phía thu cũng có thể làm được điều này, do sự tồn tại của nhiễu $\\mathbf{n}$. Do bản chất ngẫu nhiên của nhiễu, chúng ta cần có các tiêu chuẩn ra quyết định để xác định $\\mathbf{s}_R$ sử dụng xác suất. Khi đó bài toán trở về tối thiểu hóa xác suất xảy ra lỗi xác định ký hiệu (tín hiệu), được thể hiện trong biểu thức dưới đây:</p>
$$\\Pr_s(e) = \\Pr(\\mathbf{s}_R \\neq \\mathbf{s}_T). \\tag{5.20}$$
<p>Về bài toán tối ưu, phía thu cần tìm $\\mathbf{s}_R$ có tỉ lệ sai sót thấp nhất với điều kiện véc-tơ tín hiệu nhận $\\mathbf{r} = \\boldsymbol{\\rho}$. Cụ thể:</p>
$$\\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_R} \\Pr(\\mathbf{s}_R \\neq \\mathbf{s}_T \\mid \\mathbf{r} = \\boldsymbol{\\rho}). \\tag{5.21}$$
<p>Các phần tiếp theo của chương sẽ thảo luận cách giải bài toán tối ưu (5.21) dựa vào lý thuyết ra quyết định tín hiệu. Đối với một tập hữu hạn các phần tử như chùm tín hiệu rời rạc $M$, chúng ta cần quyết định khả năng nào, trong một tập các khả năng là đúng. Sau đây là cơ sở lý thuyết về xác suất cho việc đưa ra quyết định.</p>
<p>Một biến ngẫu nhiên $X$ với $m$ giá trị có thể xảy ra với xác suất tiên nghiệm (a priori), $\\Pr(X = x)$. Tuy nhiên, trong thực tế, chúng ta nhiều khi không quan sát trực tiếp được sự kiện $X = x$. Thay vào đó, chúng ta quan sát biến ngẫu nhiên $Y$ kết nối với $X$ bởi các xác suất $\\Pr(Y = y \\mid X = x)$, được gọi là (likelihood - khả năng xảy ra). Khi một phép thử xác suất được thực hiện, chúng ta có hai không gian mẫu $x \\in \\mathcal{X}$ và $y \\in \\mathcal{Y}$. Tuy nhiên, người ra quyết định sẽ chỉ quan sát được giá trị của $y$ chứ không phải $x$. Từ quan sát giá trị của $y$, chúng ta sẽ xác định xem $x$ mang giá trị nào. Nói cách khác, với giá trị quan sát được $y$, người quan sát cần ra quyết định $d(y) = x'$, quyết định này là đúng nếu $x' = x$. Ở đây, $d(y)$ là hàm ra quyết định (decision) được xác định dựa trên các tiêu chuẩn sau: tối đa quyết định đúng $\\Pr(x' = x)$ hoặc tối thiểu quyết định sai $P(x' \\neq x)$.</p>

<details class="th-ex">
  <summary>Ví dụ 5.1: Ánh xạ bài toán bộ thu vào lý thuyết xác suất</summary>
  <div class="th-ex-body">
    <p>Bộ thu sẽ cần ra quyết định về tín hiệu nhận $\\mathbf{s}_R$, không biết trước $\\mathbf{s}_T$ gửi đi. Ánh xạ vào xác suất, khi đó tín hiệu nhận đóng vai trò là $y$, và tín hiệu gửi đi đóng vai trò là $x$.</p>
  </div>
</details>

<p>Sau đây, hai tiêu chuẩn quyết định MAP (maximum a posteriori) và ML (maximum likelihood) sẽ được thảo luận với chứng minh sự tương đương.</p>
`,
      svg: null
    },
    {
      heading: "5.5 Tiêu chuẩn MAP",
      bodyHtml: `
<div class="th-def">
<b>Tiêu chuẩn MAP:</b> Xem xét xác suất với $X = x$ và $Y = y$, tiêu chuẩn MAP có biểu thức như sau:
$$d(y) = \\arg\\max_x \\Pr(X = x \\mid Y = y). \\tag{5.22}$$
</div>

<p>Việc tối thiểu hóa xác suất để ra quyết định sai $\\Pr(x' \\neq x)$ sẽ cho ra cùng lời giải với bài toán xác định $x$ để xác suất đúng cực đại, biết rằng giá trị quan sát được là $y$. Thật vậy, chúng ta dựa vào chứng minh sau:</p>
$$\\Pr(X' \\neq X) = \\sum_x \\sum_y \\Pr(X' \\neq X, X = x, Y = y) \\tag{5.23}$$
$$= \\sum_x \\sum_y \\Pr(X' \\neq X \\mid X = x, Y = y) \\Pr(X = x, Y = y) \\tag{5.24}$$
$$= \\sum_x \\sum_y \\Pr(X'(y) \\neq x \\mid X = x, Y = y) \\Pr(X = x \\mid Y = y) \\Pr(Y = y) \\tag{5.25}$$
$$= \\sum_y \\left( \\sum_x (1 - \\delta_{X'(y), x}) \\Pr(X = x \\mid Y = y) \\right) \\Pr(Y = y), \\tag{5.26}$$
<p>trong đó (5.23) dựa vào định nghĩa xác suất trong không gian mẫu rời rạc; (5.24) và (5.25) tuân theo định lý Bayes<sup>1</sup> về xác suất có điều kiện. Quá trình $X'(y)$ trong (5.25) thiết lập $X' = X'(Y)$ chỉ ra cách đạt được $X'$ bằng việc quan sát $Y$ đảm bảo:</p>
$$\\Pr(X'(y) \\neq x \\mid X = x, Y = y) = 1 - \\delta_{X'(y), x}, \\tag{5.27}$$
<p>với $\\delta_{X'(y), x}$ là hàm chỉ số Kronecker (Kronecker delta indicator) với $\\delta_{X'(y), x} = 1$ nếu $X'(y) = x$ và $\\delta_{X'(y), x} = 0$ nếu $X'(y) \\neq x$. Quá trình lựa chọn $X'(y)$ được định nghĩa như sau:</p>
$$X'(y) = \\arg\\min_z \\sum_x (1 - \\delta_{z, x}) \\Pr(X = x \\mid Y = y). \\tag{5.28}$$
<p>Chúng ta quan sát thấy $\\delta_{z, x} = 1$ nếu $z = x$ và $\\delta_{z, x} = 0$ nếu $z \\neq x$, do đó:</p>
$$\\sum_x (1 - \\delta_{z, x}) \\Pr(X = x \\mid Y = y) = \\sum_{x \\neq z} \\Pr(X = x \\mid Y = y) = 1 - \\Pr(X = x \\mid Y = y), \\tag{5.29}$$
<p><i>(Lưu ý in ấn: vế cuối của (5.29) trong nguyên bản ghi $\\Pr(X = x \\mid Y = y)$, chính xác là $\\Pr(X = z \\mid Y = y)$.)</i> bởi vì $\\sum_x \\Pr(X = x \\mid Y = y) = 1$. Do đó, quá trình lựa chọn $X'(y)$ ở (5.28) được biểu diễn lại như sau:</p>
$$X'(y) = \\arg\\min_x (1 - \\Pr(X = x \\mid Y = y)) = \\arg\\max_x \\Pr(X = x \\mid Y = y). \\tag{5.30}$$
<p>và tiêu chuẩn MAP được thiết lập. Thuật toán 1 trình bày ý tưởng thực thi của tiêu chuẩn MAP.</p>

<div class="th-note">
<b>Chú thích 1 (Định lý Bayes):</b> Với hai sự kiện $X$ và $Y$ có xác suất $\\Pr(X)$ và $\\Pr(Y)$ với $\\Pr(Y) \\neq 0$, định lý Bayes thiết lập mối quan hệ $\\Pr(X \\mid Y) = \\frac{\\Pr(Y \\mid X)\\Pr(X)}{\\Pr(Y)}$.
</div>

<div class="th-def">
<b>Algorithm 1: Tiêu chuẩn MAP</b>
<p><b>Yêu cầu:</b> Quan sát $Y = y$, tập hợp $\\mathcal{X}$ các giá trị có thể của biến ngẫu nhiên $X$, xác suất $\\Pr(X = x \\mid Y = y)$.</p>
<p><b>Đảm bảo:</b> Giá trị ước lượng $x^* \\in \\mathcal{X}$ cực đại xác suất hậu nghiệm (nguyên bản ghi: tiền nhiệm).</p>
<p><b>Khởi tạo:</b> <code>max_prob</code> $\\leftarrow -\\infty$ và $x^* \\leftarrow$ rỗng</p>
<p><code>for</code> $x \\in \\mathcal{X}$ <code>do</code></p>
<ol>
  <li>Thiết lập <code>prob</code> $\\leftarrow \\Pr(X = x \\mid Y = y)$</li>
  <li><code>if</code> <code>prob &gt; max_prob</code> <code>do</code>
    <ol>
      <li>Gán <code>max_prob</code> $\\leftarrow$ <code>prob</code></li>
      <li>Cập nhật $x^* \\leftarrow x$</li>
    </ol>
  </li>
  <li><code>end if</code></li>
</ol>
<p><code>end for</code></p>
<p><b>Đầu ra:</b> Giá trị $x^*$</p>
</div>

<div class="th-note">
<b>[Hình 5.3]</b> Minh họa trực quan tiêu chuẩn MAP, Mean và Median trên một phân phối xác suất lệch.
</div>

<p>Hình 5.3 cho thấy sự khác biệt giữa các giá trị ước lượng phổ biến: MAP chọn giá trị xác suất hậu nghiệm cực đại, Mean là kỳ vọng, và Median là điểm giữa phân phối. Trong các bài toán ra quyết định, MAP thường được ưu tiên khi ta muốn cực đại hóa xác suất chọn đúng.</p>
`,
      svg: null
    },
    {
      heading: "5.6 Tiêu chuẩn ML",
      bodyHtml: `
<div class="th-def">
<b>Tiêu chuẩn ML:</b> Xem xét xác suất hai biến ngẫu nhiên với $X = x$ và $Y = y$, tiêu chuẩn ML được phát biểu như sau:
$$d(y) = \\arg\\max_x \\Pr(Y = y \\mid X = x). \\tag{5.31}$$
</div>

<p>Ở đây ta tiến hành quyết định $x'$ sao cho xác suất xảy ra giá trị $y$ biết $x$ là cao nhất. Mặc dù công thức (5.31) có biểu thức đối lập so với công thức của MAP (5.22) về mặt thứ tự điều kiện, nhưng hai công thức này là tương đương. Thật vậy, theo định lý Bayes, ta có:</p>
$$\\Pr(X = x \\mid Y = y) = \\frac{\\Pr(Y = y \\mid X = x) \\Pr(X = x)}{\\Pr(Y = y)}. \\tag{5.32}$$
<p>Khi tính $d(y)$, chúng ta dễ dàng thiết lập $\\Pr(Y = y) = 1$ do biết trước $Y = y$ <i>(lưu ý kỹ thuật: chính xác là $\\Pr(Y = y) > 0$ là hằng số không phụ thuộc vào $x$ nên không ảnh hưởng tới $\\arg\\max_x$)</i>. Do đó, từ (5.22) <i>(nguyên bản ghi (5.21))</i> và (5.32), chúng ta rút ra:</p>
$$d(y) = \\arg\\max_x \\Pr(Y = y \\mid X = x) P(X = x). \\tag{5.33}$$
<p>Giả thiết khi kích thước mẫu đủ lớn, xác suất xuất hiện của mỗi giá trị $x$ trong tập mẫu $\\mathcal{X}$ được coi là bằng nhau, tức là:</p>
$$\\Pr(X = x) = \\frac{1}{m}. \\tag{5.34}$$
<p>Thay (5.34) vào (5.33), ta thu được tiêu chuẩn ML như sau:</p>
$$d(y) = \\arg\\max_x \\Pr(Y = y \\mid X = x). \\tag{5.35}$$
<p>Chú ý, điều kiện các mẫu của $X$ tuân theo phân phối đều là hợp lý khi dữ liệu truyền đủ lớn, do đó mỗi tín hiệu trong chùm tín hiệu có xác suất xuất hiện bằng nhau. Thuật toán 2 trình bày ý tưởng thực thi của tiêu chuẩn ML.</p>

<div class="th-def">
<b>Algorithm 2: Tiêu chuẩn ML</b>
<p><b>Yêu cầu:</b> Quan sát $Y = y$, tập hợp $\\mathcal{X}$ các giá trị có thể của biến ngẫu nhiên $X$, xác suất $\\Pr(Y = y \\mid X = x)$.</p>
<p><b>Đảm bảo:</b> Giá trị ước lượng $x^* \\in \\mathcal{X}$ cực đại xác suất ML.</p>
<p><b>Khởi tạo:</b> <code>max_prob</code> $\\leftarrow -\\infty$ và $x^* \\leftarrow$ rỗng</p>
<p><code>for</code> $x \\in \\mathcal{X}$ <code>do</code></p>
<ol>
  <li>Thiết lập <code>prob</code> $\\leftarrow \\Pr(Y = y \\mid X = x)$</li>
  <li><code>if</code> <code>prob &gt; max_prob</code> <code>do</code>
    <ol>
      <li>Gán <code>max_prob</code> $\\leftarrow$ <code>prob</code></li>
      <li>Cập nhật $x^* \\leftarrow x$</li>
    </ol>
  </li>
  <li><code>end if</code></li>
</ol>
<p><code>end for</code></p>
<p><b>Đầu ra:</b> Giá trị $x^*$</p>
</div>

<div class="th-note">
<b>[Hình 5.4]</b> Minh họa tiêu chuẩn ML: Đồ thị hàm liên tục $P(Y = y \\mid X = x) = \\frac{1}{Z} \\exp\\left(-\\frac{(x - \\mu)^2}{2\\sigma^2}\\right)$ với $\\mu = 1.0, \\sigma = 0.7$ cùng các giá trị rời rạc $x \\in \\{-3, -2, -1, 0, 1, 2, 3\\}$, đạt cực đại MLE tại $x^* = 1.00$.
</div>

<p>Hình 5.4 cho thấy cách tiêu chuẩn ML chọn giá trị ước lượng $x^*$: đây là điểm có xác suất điều kiện cao nhất để tạo ra giá trị quan sát $y$. Khác với MAP, ML không dùng thông tin về phân phối tiên nghiệm $P(X)$ mà giả định các khả năng xuất hiện của $x$ là đồng đều.</p>
`,
      svg: null
    },
    {
      heading: "5.7 Vấn đề ra quyết định tại bộ thu",
      bodyHtml: `
<p>Tại bộ thu, chúng ta có biến ngẫu nhiên $X$ là tín hiệu truyền và biến ngẫu nhiên $Y$ là tín hiệu nhận. Dựa trên hệ thống $\\mathbf{r} = \\mathbf{s}_T + \\mathbf{n}$, sự liên kết giữa $\\mathbf{r}$ và $\\mathbf{s}_T$ được biểu diễn bằng một hàm mật độ xác suất có điều kiện $f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid \\mathbf{s}_T = \\mathbf{s}_i)$. Với giả sử nhiễu Gaussian, chúng ta có hàm mật độ xác suất theo phân phối Gaussian với kỳ vọng $\\mathbf{s}_i$ và phương sai $N_0/2$ theo mỗi chiều của cơ sở trực chuẩn.</p>

<p><b>Cơ sở lý thuyết về hàm mật độ xác suất của phân phối Gaussian:</b> Phần này nhằm nhắc lại về hàm mật độ phân bố Gaussian được đề cập ở trên để dẫn dắt trở về với tiêu chuẩn ML. Một biến $r$ ngẫu nhiên tuân theo phân phối Gaussian $r \\sim \\mathcal{N}(\\mu, \\sigma^2)$ với kỳ vọng $\\mu$ và phương sai $\\sigma^2$. Hàm mật độ xác suất được định nghĩa như sau:</p>
$$f_r(\\rho) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{(\\rho - \\mu)^2}{2\\sigma^2}\\right). \\tag{5.36}$$
<p>Mở rộng hơn, một cặp biến ngẫu nhiên Gaussian $r_1, r_2$ độc lập và đồng nhất, với $r_1, r_2 \\sim \\mathcal{N}(\\mu, \\sigma^2)$. Khi đó, chúng ta có hàm mật độ xác suất đồng thời được định nghĩa:</p>
$$f_{r_1 r_2}([\\rho_1, \\rho_2]) = \\frac{1}{\\sqrt{2\\pi}\\,\\sigma} \\exp\\left(-\\frac{(\\rho_1 - \\mu)^2}{2\\sigma^2}\\right) \\times \\frac{1}{\\sqrt{2\\pi}\\,\\sigma} \\exp\\left(-\\frac{(\\rho_2 - \\mu)^2}{2\\sigma^2}\\right) = \\frac{1}{(\\sqrt{2\\pi}\\,\\sigma)^2} \\exp\\left(-\\frac{(\\rho_1 - \\mu)^2 + (\\rho_2 - \\mu)^2}{2\\sigma^2}\\right). \\tag{5.37}$$
<p>Điều này cho thấy phân phối đồng thời của hai biến Gaussian cũng tuân theo phân phối Gaussian. Tổng quát, $\\mathbf{r} = (r_1, r_2, \\ldots, r_d)$ là một véc-tơ $d$ chiều của các biến ngẫu nhiên Gaussian sẽ có hàm mật độ xác suất $f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid \\mathbf{s}_T = \\mathbf{s}_i)$, trong đó các biến ngẫu nhiên $r_j$ có kỳ vọng $\\mu = s_{ij}$, phương sai $\\sigma^2 = N_0/2$, và độc lập thống kê giữa các chiều khác nhau ($r_j$ và $r_l$ độc lập khi $j \\neq l$). Có hàm mật độ xác suất đồng thời:</p>
$$f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid \\mathbf{s}_T = \\mathbf{s}_i) = \\frac{1}{(\\sqrt{\\pi N_0})^d} \\exp\\left(-\\frac{\\sum_{j=1}^{d} (\\rho_j - s_{ij})^2}{N_0}\\right). \\tag{5.38}$$
<p>Áp dụng tiêu chuẩn ML (5.35) cho phân phối Gaussian, với $\\mathbf{r} = \\boldsymbol{\\rho} = (\\rho_1, \\rho_2, \\ldots, \\rho_d)$ và tối ưu:</p>
$$\\mathbf{s}_R = d(\\boldsymbol{\\rho}) = \\arg\\max_{\\mathbf{s}_i \\in M} f_{\\mathbf{r}}(\\boldsymbol{\\rho} \\mid \\mathbf{s}_T = \\mathbf{s}_i). \\tag{5.39}$$
<p>Sử dụng (5.38) vào (5.39), chúng ta có bài toán được viết lại như sau:</p>
$$\\mathbf{s}_R = \\arg\\max_{\\mathbf{s}_i \\in M} \\frac{1}{(\\sqrt{\\pi N_0})^d} \\exp\\left(-\\frac{\\sum_{j=1}^{d} (\\rho_j - s_{ij})^2}{N_0}\\right) \\tag{5.40}$$
$$= \\arg\\min_{\\mathbf{s}_i \\in M} \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2, \\tag{5.41}$$
<p>bởi vì hàm $\\exp(-x)$ là hàm đơn điệu giảm và các hằng số được loại khỏi bài toán tối ưu. Mặt khác, hàm tính khoảng cách Euclid giữa các véc-tơ trong không gian $\\mathbb{R}^d$ như sau:</p>
$$d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i) = \\sum_{j=1}^{d} (\\rho_j - s_{ij})^2, \\tag{5.42}$$
<p>và bài toán ra quyết định dựa vào tiêu chuẩn ML (5.41) trở thành:</p>
$$\\mathbf{s}_R = \\arg\\min_{\\mathbf{s}_i \\in M} d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i). \\tag{5.43}$$
<p>Do đó tiêu chuẩn ML sử dụng cho bài toán truyền tương đương với tiêu chuẩn khoảng cách ngắn nhất xác định bởi (5.43).</p>
`,
      svg: null
    },
    {
      heading: "5.8 Vùng Voronoi",
      bodyHtml: `
<p>Vùng Voronoi (Voronoi region) là một kỹ thuật phân vùng không gian dựa trên khoảng cách của tín hiệu nhận $\\mathbf{r} = \\boldsymbol{\\rho}$ đến các điểm gốc (tâm) là tín hiệu $\\mathbf{s}_i \\in M$. Đây là một khái niệm quan trọng trong xử lý tín hiệu và truyền thông. Từ tiêu chuẩn (5.43), ta định nghĩa vùng (quyết định) Voronoi là tập hợp tất cả các véc-tơ nhận được để quyết định lựa chọn $\\mathbf{s}_R = \\mathbf{s}_i$ như sau:</p>
$$\\mathcal{V}(\\mathbf{s}_i) = \\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\mid \\mathbf{s}_R = \\mathbf{s}_i\\}. \\tag{5.44}$$
<p>Biểu thức (5.44) là vùng Voronoi của tín hiệu $\\mathbf{s}_i$. Sử dụng tiêu chuẩn ML cho tín hiệu Gaussian, (5.44) tương đương với:</p>
$$\\mathcal{V}(\\mathbf{s}_i) = \\{\\boldsymbol{\\rho} \\in \\mathbb{R}^d \\mid d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}_i) \\leq d_E^2(\\boldsymbol{\\rho} - \\mathbf{s}), \\; \\forall \\mathbf{s} \\in M\\}. \\tag{5.45}$$
<p>Khi đó, vùng Voronoi cho ta tập hợp của các véc-tơ nhận $\\mathbf{r} = \\boldsymbol{\\rho}$ được để đưa ra lựa chọn $\\mathbf{s}_R = \\mathbf{s}_i$ và tiêu chuẩn khoảng cách gần nhất giờ đây có thể viết lại thành: với $\\mathbf{r} = \\boldsymbol{\\rho}$, nếu $\\boldsymbol{\\rho} \\in \\mathcal{V}(\\mathbf{s}_i)$, chúng ta chọn $\\mathbf{s}_R = \\mathbf{s}_i$.</p>
<p>Hình 5.5 cho thấy khi áp dụng tiêu chuẩn khoảng cách ngắn nhất, không gian được chia thành các vùng Voronoi ứng với từng tín hiệu $\\mathbf{s}_i$. Mỗi ranh giới Voronoi là tập hợp các điểm có khoảng cách bằng nhau đến hai (hoặc nhiều) điểm gốc lân cận. Trong bài toán truyền thông số, vùng Voronoi chính là vùng quyết định, đảm bảo mọi tín hiệu nhận được sẽ được gán về tín hiệu phát gần nhất trong tập $M$.</p>

<div class="th-note">
<b>[Hình 5.5]</b> Minh họa các vùng Voronoi trong không gian 2 chiều: (a) Voronoi với 2 điểm $S_1, S_2$; (b) Voronoi với 3 điểm $S_1, S_2, S_3$; (c) Voronoi với 4 điểm $S_1, S_2, S_3, S_4$.
</div>
`,
      svg: null
    },
    {
      heading: "5.9 Tổng kết chương",
      bodyHtml: `
<p>Trong chương này, chúng ta đã:</p>
<ul>
  <li>Hiểu rõ nhiệm vụ của bộ thu trong hệ thống truyền thông số và vai trò của quá trình ra quyết định.</li>
  <li>Nắm được tiêu chuẩn MAP và ML, cùng với mối quan hệ giữa chúng qua định lý Bayes.</li>
  <li>Phân tích trường hợp tín hiệu Gaussian, rút ra tiêu chuẩn ML tương đương với việc chọn tín hiệu có khoảng cách Euclid ngắn nhất so với tín hiệu nhận.</li>
  <li>Giới thiệu và mô tả vùng Voronoi, là cách trực quan hóa tiêu chuẩn khoảng cách ngắn nhất trong không gian tín hiệu.</li>
  <li>Sử dụng các ví dụ và hình minh họa để củng cố hiểu biết về các khái niệm trên.</li>
</ul>
<p>Các kiến thức này là nền tảng cho việc thiết kế và phân tích các bộ thu trong những hệ thống truyền thông số hiện đại, đặc biệt khi áp dụng cho các sơ đồ điều chế và mã hóa tiên tiến.</p>
`,
      svg: null
    },
    {
      heading: "5.10.1 Bài tập tự luận",
      bodyHtml: `
<p><b>Bài tập 5.1.</b> Trình bày sự khác nhau và mối liên hệ giữa tiêu chuẩn MAP và ML. Trong trường hợp nào hai tiêu chuẩn này cho kết quả giống nhau?</p>

<p><b>Bài tập 5.2.</b> Với tín hiệu Gaussian, chứng minh rằng tiêu chuẩn ML tương đương với tiêu chuẩn khoảng cách Euclid ngắn nhất.</p>

<p><b>Bài tập 5.3.</b> Cho hai biến ngẫu nhiên Gaussian độc lập $X_1 \\sim \\mathcal{N}(0, 9)$ và $X_2 \\sim \\mathcal{N}(4, 81)$. Đặt $X = X_1 + X_2$, thực hiện các yêu cầu sau:</p>
<ol type="a">
  <li>Tính kỳ vọng $E\\{X\\}$.</li>
  <li>Tính moment bậc hai $E\\{X^2\\}$.</li>
  <li>Tính phương sai $\\sigma_X^2$.</li>
</ol>

<p><b>Bài tập 5.4.</b> Cho biến ngẫu nhiên $X \\sim \\mathcal{N}(0, 1)$, tính $E\\{X^4\\}$.</p>

<p><b>Bài tập 5.5.</b> Giả sử tập tín hiệu $M = \\{(-1, 0), (1, 0), (0, 1), (0, -1)\\}$, phương sai nhiễu $N_0 = 0.5$, và tín hiệu nhận được $\\mathbf{r} = (0.2, 0.7)$. Hãy xác định tín hiệu quyết định theo tiêu chuẩn ML.</p>

<p><b>Bài tập 5.6.</b> Vẽ vùng Voronoi trong không gian tín hiệu 2 chiều cho tập tín hiệu $M = \\{(-1, -1), (-1, 1), (1, -1), (1, 1)\\}$.</p>

<p><b>Bài tập 5.7.</b> Viết chương trình Matlab/Python mô phỏng việc ra quyết định theo tiêu chuẩn ML cho tín hiệu BPSK trong kênh AWGN. Vẽ đồ thị xác suất lỗi bit (BER) theo $E_b/N_0$ và so sánh với công thức lý thuyết.</p>

<p><b>Bài tập 5.8.</b> Giải thích ý nghĩa của đường biên trong các sơ đồ Voronoi đối với khả năng phân biệt tín hiệu ở bộ thu. Điều gì xảy ra với hình dạng vùng Voronoi khi nhiễu tăng?</p>

<p><b>Bài tập 5.9.</b> Trong thực tế, chất lượng tín hiệu có thể bị suy hao theo khoảng cách và tán xạ bởi hiệu ứng đa đường được mô tả bằng phân bố Rayleigh. Đối với kênh truyền Rayleigh fading, tiêu chuẩn ML có còn tương đương với khoảng cách Euclid ngắn nhất hay không? Giải thích và đề xuất cách điều chỉnh tiêu chuẩn.</p>
`,
      svg: null
    }
  ],
  examTraps: []
});
