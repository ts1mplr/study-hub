window.STUDY_HUB_IT4172_DATA = window.STUDY_HUB_IT4172_DATA || {};

(function () {
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function r4(x) { return Math.round(x * 10000) / 10000; }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { const t = a % b; a = b; b = t; }
    return a || 1;
  }

  window.STUDY_HUB_IT4172_DATA.generators = [
    // 1. Tần số Nyquist f_N = 2 f_max & tần số chồng phổ f_alias
    {
      id: "it4172_gen_01_nyquist_alias",
      chapter: 1,
      topic: "Nyquist & Chồng phổ (Đổi số)",
      source: "Máy sinh #1 · Ch.1 (Bài 2)",
      label: "Tần số Nyquist f_N và tần số chồng phổ f_alias",
      generate: function () {
        if (Math.random() < 0.5) {
          const f1 = pick([50, 80, 100, 120, 150, 200]);
          const f2 = f1 + pick([100, 150, 200, 250, 300, 400]);
          const f3 = f2 + pick([50, 100, 150, 200, 250]);
          const ans = 2 * f3;
          return {
            id: "it4172_gen_01_nyquist_alias", chapter: 1, topic: "Nyquist & Chồng phổ (Đổi số)",
            source: "Bài tập động #1 · Bài 2", type: "gen", inputType: "sa",
            q: `Cho tín hiệu tương tự $x_a(t) = 2\\cos(${2 * f1}\\pi t) + 3\\sin(${2 * f2}\\pi t) - \\cos(${2 * f3}\\pi t)$. Xác định tần số lấy mẫu Nyquist tối thiểu $F_N$ để tránh chồng phổ?`,
            svg: null, ans, tol: 0.005, unit: "Hz", disp: `${ans} Hz`,
            hint: `Xác định tần số từng thành phần $f_i = \\Omega_i / (2\\pi)$, rồi lấy $F_N = 2 f_{\\max}$.`,
            exp: `Ba thành phần tần số tương tự là $f_1 = ${f1}\\,\\text{Hz}$, $f_2 = ${f2}\\,\\text{Hz}$, $f_3 = ${f3}\\,\\text{Hz}$.<br>Do $f_{\\max} = ${f3}\\,\\text{Hz}$ nên tần số lấy mẫu Nyquist là: $$F_N = 2 \\times ${f3} = ${ans}\\,\\text{Hz}$$`
          };
        }
        const Fs = pick([100, 120, 200, 300, 400, 500]);
        const f0 = Math.round(Fs * pick([0.6, 0.7, 0.75, 0.8, 1.2, 1.25, 1.3, 1.4]));
        // Fold f0 into [0, Fs/2]
        const rem = f0 % Fs;
        const ans = rem <= Fs / 2 ? rem : Fs - rem;
        return {
          id: "it4172_gen_01_nyquist_alias", chapter: 1, topic: "Nyquist & Chồng phổ (Đổi số)",
          source: "Bài tập động #1 · Bài 2", type: "gen", inputType: "sa",
          q: `Tín hiệu tương tự $x_a(t) = \\cos(2\\pi \\cdot ${f0} t)$ được lấy mẫu với tần số $F_s = ${Fs}\\,\\text{Hz}$. Xác định tần số biểu kiến $f_{\\text{alias}} \\in [0, F_s/2]$ sau khi bị chồng phổ?`,
          svg: null, ans, tol: 0.005, unit: "Hz", disp: `${ans} Hz`,
          hint: `Đưa $f_0$ về khoảng $[0, F_s/2]$ bằng công thức $f_{\\text{alias}} = |f_0 - k F_s|$ với số nguyên $k$ gần $f_0/F_s$ nhất.`,
          exp: `Tần số gập là $F_s/2 = ${Fs / 2}\\,\\text{Hz}$.<br>Lấy số dư theo $F_s$: $$${f0} \\equiv ${rem} \\pmod{${Fs}}$$ ${rem <= Fs / 2 ? `Vì $${rem} \\le ${Fs / 2}$ nên $f_{\\text{alias}} = ${ans}\\,\\text{Hz}$.` : `Vì $${rem} > ${Fs / 2}$ nên gập phổ cho: $$f_{\\text{alias}} = ${Fs} - ${rem} = ${ans}\\,\\text{Hz}$$`}`
        };
      }
    },

    // 2. Lượng tử hóa PCM (L = 2^b, Delta, SQNR ≈ 6.02b + 1.76 dB)
    {
      id: "it4172_gen_02_pcm_sqnr",
      chapter: 1,
      topic: "Lượng tử hóa PCM (Đổi số)",
      source: "Máy sinh #2 · Ch.1 (Bài 2)",
      label: "Bước lượng tử Δ và tỷ số SQNR (dB) cho PCM b bit",
      generate: function () {
        if (Math.random() < 0.5) {
          const A = pick([2, 4, 5, 8, 10, 12]);
          const b = pick([4, 5, 6, 7, 8, 10]);
          const L = Math.pow(2, b);
          const ans = r4((2 * A) / L);
          return {
            id: "it4172_gen_02_pcm_sqnr", chapter: 1, topic: "Lượng tử hóa PCM (Đổi số)",
            source: "Bài tập động #2 · Bài 2", type: "gen", inputType: "sa",
            q: `Một tín hiệu tương tự có biên độ nằm trong $[-${A}, ${A}]\\,\\text{V}$ được lượng tử hóa đều bằng bộ mã hóa $b = ${b}$ bit ($L = 2^b$ mức). Tính bước lượng tử $\\Delta = \\dfrac{V_{pp}}{L}$? (Làm tròn 4 chữ số thập phân).`,
            svg: null, ans, tol: 0.01, unit: "V", disp: `${ans} V`,
            hint: `Tính $V_{pp} = 2A$ và số mức $L = 2^b$, sau đó chia $\\Delta = V_{pp}/L$.`,
            exp: `Số mức lượng tử là $L = 2^{${b}} = ${L}$ và khoảng động $V_{pp} = 2 \\times ${A} = ${2 * A}\\,\\text{V}$.<br>Do đó: $$\\Delta = \\frac{${2 * A}}{${L}} \\approx ${ans}\\,\\text{V}$$`
          };
        }
        const b = pick([4, 6, 7, 8, 10, 12, 14, 16]);
        const ans = r2(6.02 * b + 1.76);
        return {
          id: "it4172_gen_02_pcm_sqnr", chapter: 1, topic: "Lượng tử hóa PCM (Đổi số)",
          source: "Bài tập động #2 · Bài 2", type: "gen", inputType: "sa",
          q: `Tín hiệu hình sin đầy thang được lượng tử hóa đều với độ phân giải $b = ${b}$ bit. Tính tỷ số $\\mathrm{SQNR}$ lý thuyết theo công thức $\\mathrm{SQNR} \\approx 6.02b + 1.76$ (dB)?`,
          svg: null, ans, tol: 0.005, unit: "dB", disp: `${ans.toFixed(2)} dB`,
          hint: `Thay trực tiếp $b = ${b}$ vào công thức $6.02b + 1.76$.`,
          exp: `$$\\mathrm{SQNR} \\approx 6.02 \\times ${b} + 1.76 = ${ans.toFixed(2)}\\,\\text{dB}$$`
        };
      }
    },

    // 3. Chu kỳ cơ bản N0 của cos(p*pi*n / q)
    {
      id: "it4172_gen_03_period",
      chapter: 1,
      topic: "Chu kỳ cơ bản tín hiệu rời rạc (Đổi số)",
      source: "Máy sinh #3 · Ch.1 (Bài 3)",
      label: "Chu kỳ cơ bản N₀ của cos(pπn / q)",
      generate: function () {
        const p = pick([1, 2, 3, 4, 5, 6, 7, 9, 10, 12, 15, 18]);
        const q = pick([5, 6, 8, 10, 12, 14, 15, 16, 20, 21, 24, 25, 30]);
        // omega0 / (2pi) = p / (2q)
        const g = gcd(p, 2 * q);
        const k = p / g;
        const N0 = (2 * q) / g;
        return {
          id: "it4172_gen_03_period", chapter: 1, topic: "Chu kỳ cơ bản tín hiệu rời rạc (Đổi số)",
          source: "Bài tập động #3 · Bài 3", type: "gen", inputType: "sa",
          q: `Xác định chu kỳ cơ bản $N_0$ của tín hiệu rời rạc $x(n) = \\cos\\left(\\dfrac{${p}\\pi n}{${q}}\\right)$?`,
          svg: null, ans: N0, tol: 0.005, unit: "mẫu", disp: `${N0} mẫu`,
          hint: `Rút gọn phân số $\\dfrac{\\omega_0}{2\\pi} = \\dfrac{${p}}{${2 * q}}$ về dạng tối giản $\\dfrac{k}{N_0}$.`,
          exp: `Ta có: $$\\frac{\\omega_0}{2\\pi} = \\frac{${p}/${q}}{2} = \\frac{${p}}{${2 * q}} = \\frac{${k}}{${N0}}$$ Vì $\\gcd(${k}, ${N0}) = 1$, chu kỳ cơ bản là <b>${N0} mẫu</b>.`
        };
      }
    },

    // 4. Năng lượng tín hiệu rời rạc hữu hạn E = sum |x(n)|^2
    {
      id: "it4172_gen_04_energy",
      chapter: 1,
      topic: "Năng lượng tín hiệu hữu hạn (Đổi số)",
      source: "Máy sinh #4 · Ch.1 (Bài 3)",
      label: "Năng lượng E = Σ |x(n)|² của dãy hữu hạn",
      generate: function () {
        const len = pick([4, 5, 6]);
        const seq = [];
        for (let i = 0; i < len; i++) seq.push(randInt(-5, 5));
        if (seq.every(v => v === 0)) seq[0] = 2;
        const ans = seq.reduce((s, v) => s + v * v, 0);
        const terms = seq.map(v => v < 0 ? `(${v})^2` : `${v}^2`).join(" + ");
        return {
          id: "it4172_gen_04_energy", chapter: 1, topic: "Năng lượng tín hiệu hữu hạn (Đổi số)",
          source: "Bài tập động #4 · Bài 3", type: "gen", inputType: "sa",
          q: `Tính năng lượng $E$ của tín hiệu rời rạc hữu hạn $x(n) = \\{${seq.join(",\\; ")}\\}$ (bằng $0$ ngoài các mẫu đã cho)?`,
          svg: null, ans, tol: 0.005, unit: "", disp: `${ans}`,
          hint: `Dùng định nghĩa năng lượng $E = \\sum_{n} |x(n)|^2$.`,
          exp: `$$E = ${terms} = ${ans}$$`
        };
      }
    },

    // 5. Giá trị một mẫu tích chập tuyến tính y(n0)
    {
      id: "it4172_gen_05_conv_sample",
      chapter: 1,
      topic: "Tích chập tuyến tính tại n₀ (Đổi số)",
      source: "Máy sinh #5 · Ch.1 (Bài 4)",
      label: "Tính mẫu y(n₀) của tích chập tuyến tính x(n) * h(n)",
      generate: function () {
        const Lx = pick([4, 5]);
        const Lh = pick([3, 4]);
        const x = []; for (let i = 0; i < Lx; i++) x.push(randInt(-3, 4));
        const h = []; for (let i = 0; i < Lh; i++) h.push(randInt(-3, 4));
        const n0 = randInt(1, Lx + Lh - 3);
        let ans = 0;
        const parts = [];
        for (let k = 0; k < Lx; k++) {
          const j = n0 - k;
          if (j >= 0 && j < Lh) {
            ans += x[k] * h[j];
            parts.push(`(${x[k]})(${h[j]})`);
          }
        }
        return {
          id: "it4172_gen_05_conv_sample", chapter: 1, topic: "Tích chập tuyến tính tại n₀ (Đổi số)",
          source: "Bài tập động #5 · Bài 4", type: "gen", inputType: "sa",
          q: `Cho hai dãy nhân quả bắt đầu tại $n = 0$: $x(n) = \\{${x.join(",\\; ")}\\}$ và $h(n) = \\{${h.join(",\\; ")}\\}$. Tính giá trị mẫu $y(${n0})$ của tích chập tuyến tính $y(n) = x(n) * h(n)$?`,
          svg: null, ans, tol: 0.005, unit: "", disp: `${ans}`,
          hint: `Cộng tất cả các tích $x(k)h(${n0} - k)$ với chỉ số $k$ và $${n0} - k$ nằm trong miền xác định của $x$ và $h$.`,
          exp: `$$y(${n0}) = \\sum_{k} x(k)h(${n0} - k) = ${parts.join(" + ")} = ${ans}$$`
        };
      }
    },

    // 6. Chiều dài & chỉ số biên tích chập tuyến tính
    {
      id: "it4172_gen_06_conv_len",
      chapter: 1,
      topic: "Chiều dài & chỉ số tích chập (Đổi số)",
      source: "Máy sinh #6 · Ch.1 (Bài 4)",
      label: "Chiều dài L_y = L_x + L_h - 1 và chỉ số đầu/cuối",
      generate: function () {
        const nx1 = randInt(-5, 3);
        const Lx = randInt(3, 12);
        const nx2 = nx1 + Lx - 1;
        const nh1 = randInt(-4, 4);
        const Lh = randInt(3, 10);
        const nh2 = nh1 + Lh - 1;
        const mode = pick(["len", "start", "end"]);
        if (mode === "len") {
          const ans = Lx + Lh - 1;
          return {
            id: "it4172_gen_06_conv_len", chapter: 1, topic: "Chiều dài & chỉ số tích chập (Đổi số)",
            source: "Bài tập động #6 · Bài 4", type: "gen", inputType: "sa",
            q: `Tín hiệu $x(n)$ chỉ khác $0$ trên $[${nx1},\\; ${nx2}]$ và $h(n)$ chỉ khác $0$ trên $[${nh1},\\; ${nh2}]$. Tích chập tuyến tính $y(n) = x(n) * h(n)$ có chiều dài $L_y$ bằng bao nhiêu mẫu?`,
            svg: null, ans, tol: 0.005, unit: "mẫu", disp: `${ans} mẫu`,
            hint: `Dùng công thức $L_y = L_x + L_h - 1$ với $L_x = n_{x2} - n_{x1} + 1$.`,
            exp: `Ta có $L_x = ${nx2} - (${nx1}) + 1 = ${Lx}$ và $L_h = ${nh2} - (${nh1}) + 1 = ${Lh}$.<br>Suy ra $L_y = ${Lx} + ${Lh} - 1 = ${ans}$ mẫu (trên đoạn $[${nx1 + nh1},\\; ${nx2 + nh2}]$).`
          };
        }
        const ans = mode === "start" ? nx1 + nh1 : nx2 + nh2;
        const label = mode === "start" ? "bắt đầu $n_{\\min}$" : "kết thúc $n_{\\max}$";
        return {
          id: "it4172_gen_06_conv_len", chapter: 1, topic: "Chiều dài & chỉ số tích chập (Đổi số)",
          source: "Bài tập động #6 · Bài 4", type: "gen", inputType: "sa",
          q: `Tín hiệu $x(n)$ chỉ khác $0$ trên $[${nx1},\\; ${nx2}]$ và $h(n)$ chỉ khác $0$ trên $[${nh1},\\; ${nh2}]$. Xác định chỉ số ${label} của miền tồn tại tích chập tuyến tính $y(n) = x(n) * h(n)$?`,
          svg: null, ans, tol: 0.005, unit: "", disp: `${ans}`,
          hint: `Chỉ số bắt đầu bằng $n_{x1} + n_{h1}$, chỉ số kết thúc bằng $n_{x2} + n_{h2}$.`,
          exp: `Miền tồn tại của $y(n)$ là $[${nx1} + (${nh1}),\\; ${nx2} + (${nh2})] = [${nx1 + nh1},\\; ${nx2 + nh2}]$.<br>Vậy chỉ số ${label} là <b>${ans}</b>.`
        };
      }
    },

    // 7. Tính ổn định BIBO của cực z_p (tính |z_p|)
    {
      id: "it4172_gen_07_pole_stability",
      chapter: 3,
      topic: "Môđun điểm cực & ổn định BIBO (Đổi số)",
      source: "Máy sinh #7 · Ch.3 (Bài 12)",
      label: "Tính môđun điểm cực phức |z_p| kiểm tra ổn định",
      generate: function () {
        const re = pick([-1.2, -0.8, -0.6, -0.5, -0.3, 0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1.2]);
        const im = pick([0.3, 0.4, 0.5, 0.6, 0.8, 0.9, 1.0]);
        const a1 = r2(-2 * re);
        const a2 = r2(re * re + im * im);
        const ans = r3(Math.sqrt(re * re + im * im));
        const stableText = ans < 1 ? "nhỏ hơn 1 nên hệ nhân quả ổn định BIBO" : (ans > 1 ? "lớn hơn 1 nên hệ nhân quả KHÔNG ổn định" : "bằng 1 nên hệ nhân quả KHÔNG ổn định BIBO");
        const signA1 = a1 === 1 ? "+ " : (a1 === -1 ? "- " : (a1 >= 0 ? `+ ${a1}` : `- ${Math.abs(a1)}`));
        return {
          id: "it4172_gen_07_pole_stability", chapter: 3, topic: "Môđun điểm cực & ổn định BIBO (Đổi số)",
          source: "Bài tập động #7 · Bài 12", type: "gen", inputType: "sa",
          q: `Cho hệ thống nhân quả có mẫu số hàm truyền đạt $A(z) = 1 ${signA1} z^{-1} + ${a2} z^{-2}$. Tính môđun $|p|$ của cực để kiểm tra ổn định BIBO? (Làm tròn 3 chữ số thập phân).`,
          svg: null, ans, tol: 0.01, unit: "", disp: `${ans}`,
          hint: `Môđun điểm cực phức $p = \\sigma \\pm j\\omega$ bằng $|p| = \\sqrt{\\sigma^2 + \\omega^2} = \\sqrt{a_2}$.`,
          exp: `$$|p| = \\sqrt{(${re})^2 + (${im})^2} = \\sqrt{${a2}} \\approx ${ans}$$ Giá trị này ${stableText}.`
        };
      }
    },

    // 8. Định lý giá trị đầu x(0) & giá trị cuối x(∞) qua biến đổi Z
    {
      id: "it4172_gen_08_z_ivt_fvt",
      chapter: 3,
      topic: "Định lý giá trị đầu / cuối (Đổi số)",
      source: "Máy sinh #8 · Ch.3 (Bài 13)",
      label: "Định lý giá trị đầu x(0) và giá trị cuối x(∞)",
      generate: function () {
        const b0 = pick([1, 2, 3, 4, 5]);
        const b1 = pick([-2, -1, 1, 2, 3, 4]);
        const p = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]);
        const b1Str = b1 === 1 ? "+" : (b1 === -1 ? "-" : (b1 >= 0 ? `+ ${b1}` : `- ${Math.abs(b1)}`));
        if (Math.random() < 0.5) {
          const ans = b0;
          return {
            id: "it4172_gen_08_z_ivt_fvt", chapter: 3, topic: "Định lý giá trị đầu / cuối (Đổi số)",
            source: "Bài tập động #8 · Bài 13", type: "gen", inputType: "sa",
            q: `Tín hiệu nhân quả có biến đổi Z là $X(z) = \\dfrac{${b0} ${b1Str} z^{-1}}{(1 - z^{-1})(1 - ${p} z^{-1})}$. Áp dụng định lý giá trị đầu để tính $x(0)$?`,
            svg: null, ans, tol: 0.005, unit: "", disp: `${ans}`,
            hint: `Với tín hiệu nhân quả, $x(0) = \\lim_{z \\to \\infty} X(z)$ (tức $\\lim_{z^{-1} \\to 0} X(z)$).`,
            exp: `Cho $z \\to \\infty$ ($z^{-1} \\to 0$): $$x(0) = \\frac{${b0}}{(1 - 0)(1 - 0)} = ${ans}$$`
          };
        }
        const ans = r2((b0 + b1) / (1 - p));
        return {
          id: "it4172_gen_08_z_ivt_fvt", chapter: 3, topic: "Định lý giá trị đầu / cuối (Đổi số)",
          source: "Bài tập động #8 · Bài 13", type: "gen", inputType: "sa",
          q: `Tín hiệu nhân quả có biến đổi Z là $X(z) = \\dfrac{${b0} ${b1Str} z^{-1}}{(1 - z^{-1})(1 - ${p} z^{-1})}$. Áp dụng định lý giá trị cuối để tính $x(\\infty)$?`,
          svg: null, ans, tol: 0.01, unit: "", disp: `${ans}`,
          hint: `Kiểm tra cực của $(1 - z^{-1})X(z)$ nằm trong đường tròn đơn vị ($|${p}| < 1$), rồi tính $x(\\infty) = \\lim_{z \\to 1}(1 - z^{-1})X(z)$.`,
          exp: `Hàm $(1 - z^{-1})X(z) = \\dfrac{${b0} ${b1Str} z^{-1}}{1 - ${p} z^{-1}}$ chỉ có cực tại $z = ${p}$ (trong đường tròn đơn vị). Thay $z = 1$: $$x(\\infty) = \\frac{${b0} ${b1Str}}{1 - ${p}} = \\frac{${b0 + b1}}{${r2(1 - p)}} = ${ans}$$`
        };
      }
    },

    // 9. Độ phân giải tần số DFT Δf = fs / N & số phép nhân phức DFT vs FFT
    {
      id: "it4172_gen_09_dft_fft",
      chapter: 2,
      topic: "Độ phân giải DFT & độ phức tạp FFT (Đổi số)",
      source: "Máy sinh #9 · Ch.2 (Bài 15)",
      label: "Độ phân giải tần số Δf và số phép nhân FFT/DFT",
      generate: function () {
        if (Math.random() < 0.5) {
          const fs = pick([1000, 2000, 4000, 8000, 16000, 48000]);
          const N = pick([64, 128, 256, 512, 1024, 2048]);
          const ans = r2(fs / N);
          return {
            id: "it4172_gen_09_dft_fft", chapter: 2, topic: "Độ phân giải DFT & độ phức tạp FFT (Đổi số)",
            source: "Bài tập động #9 · Bài 15", type: "gen", inputType: "sa",
            q: `Tín hiệu được lấy mẫu ở $F_s = ${fs}\\,\\text{Hz}$ rồi thực hiện biến đổi DFT độ dài $N = ${N}$ điểm. Tính độ phân giải tần số $\\Delta f$ giữa hai vạch DFT kề nhau?`,
            svg: null, ans, tol: 0.01, unit: "Hz", disp: `${ans} Hz`,
            hint: `Dùng công thức $\\Delta f = \\dfrac{F_s}{N}$.`,
            exp: `$$\\Delta f = \\frac{${fs}}{${N}} = ${ans}\\,\\text{Hz}$$`
          };
        }
        const m = pick([5, 6, 7, 8, 9, 10, 11, 12]);
        const N = Math.pow(2, m);
        if (Math.random() < 0.5) {
          const ans = (N / 2) * m;
          return {
            id: "it4172_gen_09_dft_fft", chapter: 2, topic: "Độ phân giải DFT & độ phức tạp FFT (Đổi số)",
            source: "Bài tập động #9 · Bài 15", type: "gen", inputType: "sa",
            q: `Tính số phép nhân phức của thuật toán FFT cơ số 2 độ dài $N = ${N}$ điểm theo công thức $\\dfrac{N}{2}\\log_2 N$?`,
            svg: null, ans, tol: 0.005, unit: "phép nhân", disp: `${ans} phép nhân`,
            hint: `Với $N = ${N} = 2^{${m}}$, thay $\\log_2 N = ${m}$ vào $\\dfrac{N}{2}\\log_2 N$.`,
            exp: `Do $\\log_2(${N}) = ${m}$, số phép nhân phức của FFT là: $$\\frac{${N}}{2} \\times ${m} = ${N / 2} \\times ${m} = ${ans}$$ (so với DFT trực tiếp cần $N^2 = ${N * N}$).`
          };
        }
        const ans = r2((2 * N) / m);
        return {
          id: "it4172_gen_09_dft_fft", chapter: 2, topic: "Độ phân giải DFT & độ phức tạp FFT (Đổi số)",
          source: "Bài tập động #9 · Bài 15", type: "gen", inputType: "sa",
          q: `Tính hệ số giảm số phép nhân phức khi dùng FFT cơ số 2 ($\\dfrac{N}{2}\\log_2 N$) thay cho DFT trực tiếp ($N^2$) với $N = ${N}$ điểm? (Làm tròn 2 chữ số thập phân).`,
          svg: null, ans, tol: 0.01, unit: "lần", disp: `${ans} lần`,
          hint: `Tính tỉ số $\\dfrac{N^2}{(N/2)\\log_2 N} = \\dfrac{2N}{\\log_2 N}$.`,
          exp: `$$\\frac{N^2}{(N/2)\\log_2 N} = \\frac{2 \\times ${N}}{${m}} \\approx ${ans}\\,\\text{lần}$$`
        };
      }
    },

    // 10. Trễ nhóm τ = (N-1)/2 & chiều dài FIR từ độ rộng búp chính cửa sổ
    {
      id: "it4172_gen_10_fir_window",
      chapter: 4,
      topic: "Trễ nhóm & cửa sổ FIR (Đổi số)",
      source: "Máy sinh #10 · Ch.4 (Bài 19–21)",
      label: "Trễ nhóm τ = (N-1)/2 và ước lượng N từ cửa sổ FIR",
      generate: function () {
        if (Math.random() < 0.5) {
          const N = pick([15, 21, 27, 33, 41, 51, 61, 67, 81, 101, 125]);
          const ans = (N - 1) / 2;
          return {
            id: "it4172_gen_10_fir_window", chapter: 4, topic: "Trễ nhóm & cửa sổ FIR (Đổi số)",
            source: "Bài tập động #10 · Bài 19–21", type: "gen", inputType: "sa",
            q: `Một bộ lọc FIR pha tuyến tính có chiều dài đáp ứng xung $N = ${N}$ mẫu. Tính độ trễ nhóm $\\tau$ của bộ lọc theo số mẫu?`,
            svg: null, ans, tol: 0.005, unit: "mẫu", disp: `${ans} mẫu`,
            hint: `Cả 4 loại FIR pha tuyến tính đều có $\\tau = \\dfrac{N - 1}{2}$.`,
            exp: `$$\\tau = \\frac{${N} - 1}{2} = ${ans}\\,\\text{mẫu}$$`
          };
        }
        const win = pick([
          { name: "Chữ nhật (Rectangular)", k: 4, As: 21 },
          { name: "Hanning", k: 8, As: 44 },
          { name: "Hamming", k: 8, As: 53 },
          { name: "Blackman", k: 12, As: 74 }
        ]);
        const dwFrac = pick([0.05, 0.08, 0.1, 0.12, 0.15, 0.2]);
        const rawN = win.k / dwFrac;
        let N = Math.ceil(rawN);
        if (N % 2 === 0) N += 1; // chọn lẻ để thiết kế FIR loại I
        return {
          id: "it4172_gen_10_fir_window", chapter: 4, topic: "Trễ nhóm & cửa sổ FIR (Đổi số)",
          source: "Bài tập động #10 · Bài 19–21", type: "gen", inputType: "sa",
          q: `Thiết kế bộ lọc thông thấp FIR loại I ($N$ lẻ) bằng cửa sổ <b>${win.name}</b> có độ rộng búp chính theo bảng slide là $\\dfrac{${win.k}\\pi}{N}$ để đạt dải chuyển tiếp $\\Delta\\omega = ${dwFrac}\\pi$. Tìm chiều dài lẻ tối thiểu $N$ thỏa mãn $\\dfrac{${win.k}\\pi}{N} \\le \\Delta\\omega$?`,
          svg: null, ans: N, tol: 0.005, unit: "mẫu", disp: `${N} mẫu`,
          hint: `Giải bất phương trình $N \\ge \\dfrac{${win.k}}{${dwFrac}}$, sau đó làm tròn lên số nguyên lẻ gần nhất.`,
          exp: `Từ $\\dfrac{${win.k}\\pi}{N} \\le ${dwFrac}\\pi$, suy ra: $$N \\ge \\frac{${win.k}}{${dwFrac}} = ${r2(rawN)}$$ Chọn số nguyên lẻ tối thiểu ta được <b>$N = ${N}$</b> mẫu (suy giảm dải chắn đặc trưng ~${win.As} dB).`
        };
      }
    }
  ];
})();
