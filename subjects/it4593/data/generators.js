window.IT4593 = window.IT4593 || {};

(function () {
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function r4(x) { return Math.round(x * 10000) / 10000; }

  // Self-contained Abramowitz & Stegun 7.1.26 erfc(x)
  function erfc(x) {
    if (x < 0) return 2 - erfc(-x);
    const t = 1 / (1 + 0.3275911 * x);
    const poly = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
    return poly * Math.exp(-x * x);
  }

  function randBits(len) {
    let s = "";
    for (let i = 0; i < len; i++) s += Math.random() < 0.5 ? "0" : "1";
    return s;
  }

  function fmtSci(v) {
    if (v === 0) return "0";
    if (Math.abs(v) >= 1e-3 && Math.abs(v) < 1e4) return String(r4(v));
    return v.toExponential(3);
  }

  window.IT4593.GENERATORS = [
    // (1) Shannon capacity from SNR dB OR P, N0, B
    {
      id: "gen_01_shannon",
      chapter: 1,
      topic: "Shannon (Đổi số)",
      source: "Máy sinh #1 · Ch.1 (Lec01)",
      label: "Dung lượng kênh Shannon từ (B, SNR dB) hoặc (B, P, N0)",
      generate: function () {
        if (Math.random() < 0.5) {
          const B = pick([5, 10, 15, 20, 25, 40]);
          const snrDb = pick([7, 10, 13, 15, 20, 23, 30]);
          const snrLin = Math.pow(10, snrDb / 10);
          const ans = r2(B * Math.log2(1 + snrLin));
          return {
            id: "gen_01_shannon", chapter: 1, topic: "Shannon (Đổi số)",
            source: "Bài tập động #1 · Lec01", type: "gen", inputType: "sa",
            q: `Một kênh truyền có băng thông $B = ${B}\\,\\text{MHz}$ và $\\mathrm{SNR} = ${snrDb}\\,\\text{dB}$. Tính dung lượng kênh Shannon cực đại $C$?`,
            svg: null, ans, tol: 0.01, unit: "Mbps", disp: `${ans.toFixed(2)} Mbps`,
            hint: `Đổi $\\mathrm{SNR} = 10^{${snrDb}/10}$ rồi thay vào $C = B\\log_2(1 + \\mathrm{SNR})$.`,
            exp: `Bước 1: $\\mathrm{SNR} = 10^{${snrDb}/10} \\approx ${r4(snrLin)}$.<br>Bước 2: $$C = ${B}\\log_2(1 + ${r4(snrLin)}) \\approx ${ans.toFixed(2)}\\,\\text{Mbps}$$`
          };
        }
        const B = pick([5, 10, 20, 25]);
        const Pmw = pick([10, 20, 50, 100, 200]);
        const n0Exp = pick([9, 10]);
        const N0 = Math.pow(10, -n0Exp);
        const snrLin = (Pmw * 1e-3) / (N0 * B * 1e6);
        const ans = r2(B * Math.log2(1 + snrLin));
        return {
          id: "gen_01_shannon", chapter: 1, topic: "Shannon (Đổi số)",
          source: "Bài tập động #1 · Lec01", type: "gen", inputType: "sa",
          q: `Một kênh truyền có băng thông $B = ${B}\\,\\text{MHz}$, công suất tín hiệu $P = ${Pmw}\\,\\text{mW}$ và mật độ phổ nhiễu trắng $N_0 = 10^{-${n0Exp}}\\,\\text{W/Hz}$. Tính dung lượng kênh Shannon $C$?`,
          svg: null, ans, tol: 0.015, unit: "Mbps", disp: `${ans.toFixed(2)} Mbps`,
          hint: `Tính $\\mathrm{SNR} = \\dfrac{P}{N_0 B}$ (nhớ đổi $P$ sang W và $B$ sang Hz).`,
          exp: `Bước 1: $\\mathrm{SNR} = \\dfrac{${Pmw}\\times 10^{-3}}{10^{-${n0Exp}}\\times ${B}\\times 10^6} = ${r4(snrLin)}$.<br>Bước 2: $$C = ${B}\\log_2(1 + ${r4(snrLin)}) \\approx ${ans.toFixed(2)}\\,\\text{Mbps}$$`
        };
      }
    },

    // (2) Minimum bandwidth B_min from R and SNR dB
    {
      id: "gen_02_bmin",
      chapter: 1,
      topic: "Băng thông tối thiểu (Đổi số)",
      source: "Máy sinh #2 · Ch.1 (Lec01)",
      label: "Băng thông tối thiểu B_min từ R và SNR (dB)",
      generate: function () {
        const R = pick([20, 40, 60, 100, 200, 500, 1000]);
        const snrDb = pick([10, 15, 20, 25, 30, 35]);
        const snrLin = Math.pow(10, snrDb / 10);
        const ans = r2(R / Math.log2(1 + snrLin));
        return {
          id: "gen_02_bmin", chapter: 1, topic: "Băng thông tối thiểu (Đổi số)",
          source: "Bài tập động #2 · Lec01", type: "gen", inputType: "sa",
          q: `Cần truyền dữ liệu với tốc độ $R = ${R}\\,\\text{Mbps}$ trên kênh có $\\mathrm{SNR} = ${snrDb}\\,\\text{dB}$. Tính băng thông tối thiểu $B_{\\min}$ theo định lý Shannon?`,
          svg: null, ans, tol: 0.015, unit: "MHz", disp: `${ans.toFixed(2)} MHz`,
          hint: `Dùng $B_{\\min} = \\dfrac{R}{\\log_2(1 + 10^{\\mathrm{SNR}_{\\mathrm{dB}}/10})}$.`,
          exp: `$\\mathrm{SNR} = 10^{${snrDb}/10} \\approx ${r4(snrLin)}$.<br>$$B_{\\min} = \\frac{${R}}{\\log_2(1 + ${r4(snrLin)})} \\approx ${ans.toFixed(2)}\\,\\text{MHz}$$`
        };
      }
    },

    // (3) PCM e_max and bit rate R_b
    {
      id: "gen_03_pcm",
      chapter: 3,
      topic: "Lượng tử hóa PCM (Đổi số)",
      source: "Máy sinh #3 · Ch.3 (Lec03)",
      label: "Sai số lượng tử e_max hoặc tốc độ bit R_b của PCM",
      generate: function () {
        if (Math.random() < 0.5) {
          const vMax = pick([2, 4, 5, 8, 10, 16]);
          const n = pick([3, 4, 5, 6, 8]);
          const range = 2 * vMax;
          const eMax = range / Math.pow(2, n + 1);
          return {
            id: "gen_03_pcm", chapter: 3, topic: "Lượng tử hóa PCM (Đổi số)",
            source: "Bài tập động #3 · Lec03", type: "gen", inputType: "sa",
            q: `Tín hiệu tương tự nằm trong dải $[-${vMax}\\,\\text{V},\\; +${vMax}\\,\\text{V}]$ được lượng tử hóa đều bằng $n = ${n}$ bit/mẫu. Tính sai số lượng tử hóa cực đại $e_{\\max}$?`,
            svg: null, ans: eMax, tol: 0.015, unit: "V", disp: `${r4(eMax)} V`,
            hint: `Dải động $B = ${range}\\,\\text{V}$, dùng $e_{\\max} = B / 2^{n+1}$.`,
            exp: `$$e_{\\max} = \\frac{\\Delta}{2} = \\frac{${range}}{2^{${n + 1}}} \\approx ${r4(eMax)}\\,\\text{V}$$`
          };
        }
        const fmax = pick([4, 5, 8, 10, 12, 16, 20]);
        const n = pick([4, 6, 8, 10, 12]);
        const fs = 2 * fmax;
        const Rb = n * fs;
        return {
          id: "gen_03_pcm", chapter: 3, topic: "Lượng tử hóa PCM (Đổi số)",
          source: "Bài tập động #3 · Lec03", type: "gen", inputType: "sa",
          q: `Một tín hiệu băng hạn $f_{\\max} = ${fmax}\\,\\text{kHz}$ được lấy mẫu đúng tần số Nyquist và lượng tử hóa $2^{${n}} = ${Math.pow(2, n)}$ mức. Tính tốc độ bit $R_b$ đầu ra PCM?`,
          svg: null, ans: Rb, tol: 0.01, unit: "kbps", disp: `${Rb} kbps`,
          hint: `$f_s = 2f_{\\max}$, $n = ${n}$ bit/mẫu, sau đó $R_b = n \\cdot f_s$.`,
          exp: `$f_s = 2\\times ${fmax} = ${fs}\\,\\text{kHz}$.<br>$$R_b = n\\cdot f_s = ${n}\\times ${fs} = ${Rb}\\,\\text{kbps}$$`
        };
      }
    },

    // (4) Nyquist sampling frequency (including cos^2 term!)
    {
      id: "gen_04_nyquist",
      chapter: 2,
      topic: "Tần số Nyquist (Đổi số)",
      source: "Máy sinh #4 · Ch.2 (Lec02)",
      label: "Tần số lấy mẫu Nyquist tối thiểu của tổ hợp sóng sin/cos²",
      generate: function () {
        const f1 = pick([2, 3, 4, 5, 6]);
        const f2 = pick([5, 7, 9, 11]);
        const f3Base = pick([4, 5, 6, 7, 8, 9]);
        const f3 = 2 * f3Base; // from cos^2(2pi f3Base t)
        const fMax = Math.max(f1, f2, f3);
        const fs = 2 * fMax;
        return {
          id: "gen_04_nyquist", chapter: 2, topic: "Tần số Nyquist (Đổi số)",
          source: "Bài tập động #4 · Lec02", type: "gen", inputType: "sa",
          q: `Cho tín hiệu $x(t) = \\cos(${2 * f1}\\pi t) + \\sin(${2 * f2}\\pi t) + \\cos^2(${2 * f3Base}\\pi t)$. Tính tần số lấy mẫu tối thiểu $f_s$ theo định lý Nyquist?`,
          svg: null, ans: fs, tol: 0.001, unit: "Hz", disp: `${fs} Hz`,
          hint: `Đừng quên hạ bậc $\\cos^2(${2 * f3Base}\\pi t) = \\frac{1 + \\cos(${2 * f3}\\pi t)}{2}$!`,
          exp: `Các tần số thành phần:<br>- $\\cos(${2 * f1}\\pi t) \\Rightarrow f_1 = ${f1}\\,\\text{Hz}$<br>- $\\sin(${2 * f2}\\pi t) \\Rightarrow f_2 = ${f2}\\,\\text{Hz}$<br>- $\\cos^2(${2 * f3Base}\\pi t) \\Rightarrow f_3 = 2\\times ${f3Base} = ${f3}\\,\\text{Hz}$<br>Suy ra $f_{\\max} = ${fMax}\\,\\text{Hz} \\implies f_s \\ge 2f_{\\max} = ${fs}\\,\\text{Hz}$.`
        };
      }
    },

    // (5) Signal Energy / Power
    {
      id: "gen_05_energy_power",
      chapter: 2,
      topic: "Năng lượng / Công suất (Đổi số)",
      source: "Máy sinh #5 · Ch.2 (Lec02)",
      label: "Năng lượng xung mũ / co giãn thời gian hoặc công suất hình sin",
      generate: function () {
        if (Math.random() < 0.5) {
          const A = pick([2, 3, 4, 5, 6, 8]);
          const a = pick([1, 2, 4, 5]);
          const E = r3((A * A) / (2 * a));
          return {
            id: "gen_05_energy_power", chapter: 2, topic: "Năng lượng / Công suất (Đổi số)",
            source: "Bài tập động #5 · Lec02", type: "gen", inputType: "sa",
            q: `Tính năng lượng $E$ của tín hiệu $x(t) = ${A}e^{-${a}t}u(t)$ (bằng $0$ với $t < 0$)?`,
            svg: null, ans: E, tol: 0.01, unit: "J", disp: `${E} J`,
            hint: `Dùng công thức tích phân $E = \\int_0^{\\infty} A^2 e^{-2at}\\,dt = \\dfrac{A^2}{2a}$.`,
            exp: `$$E = \\int_0^{\\infty} ${A}^2 e^{-${2 * a}t}\\,dt = \\frac{${A * A}}{${2 * a}} = ${E}\\,\\text{J}$$`
          };
        }
        const A = pick([2, 3, 4, 5, 6, 10]);
        const f = pick([50, 100, 500, 1000]);
        const P = r2((A * A) / 2);
        return {
          id: "gen_05_energy_power", chapter: 2, topic: "Năng lượng / Công suất (Đổi số)",
          source: "Bài tập động #5 · Lec02", type: "gen", inputType: "sa",
          q: `Tính công suất trung bình $P$ của tín hiệu tuần hoàn $g(t) = ${A}\\cos(2\\pi \\cdot ${f} t + \\pi/3)$?`,
          svg: null, ans: P, tol: 0.01, unit: "W", disp: `${P} W`,
          hint: `Với $g(t) = A\\cos(\\omega t + \\phi)$, công suất $P = A^2 / 2$.`,
          exp: `$$P = \\frac{A^2}{2} = \\frac{${A}^2}{2} = ${P}\\,\\text{W}$$`
        };
      }
    },

    // (6) T_b, T = k*T_b, R_s = R_b / k
    {
      id: "gen_06_bit_symbol",
      chapter: 3,
      topic: "T_b, T và R_s (Đổi số)",
      source: "Máy sinh #6 · Ch.3 (Lec03)",
      label: "Chu kỳ ký hiệu T = k·T_b và tốc độ ký hiệu R_s = R_b/k",
      generate: function () {
        const m = pick([4, 8, 16, 64]);
        const k = Math.log2(m);
        const Rb = pick([4, 6, 8, 12, 16, 24, 30, 48]);
        const Rs = r3(Rb / k);
        const T_ns = r2((k / Rb) * 1000);
        if (Math.random() < 0.5) {
          return {
            id: "gen_06_bit_symbol", chapter: 3, topic: "T_b, T và R_s (Đổi số)",
            source: "Bài tập động #6 · Lec03", type: "gen", inputType: "sa",
            q: `Hệ thống điều chế $${m}$ mức truyền dòng bit tốc độ $R_b = ${Rb}\\,\\text{Mbps}$. Tính tốc độ ký hiệu $R_s$?`,
            svg: null, ans: Rs, tol: 0.01, unit: "MBaud", disp: `${Rs} MBaud`,
            hint: `Số bit/ký hiệu $k = \\log_2(${m}) = ${k}$. Dùng $R_s = R_b / k$.`,
            exp: `$k = \\log_2(${m}) = ${k}$ bit/ký hiệu.<br>$$R_s = \\frac{R_b}{k} = \\frac{${Rb}}{${k}} = ${Rs}\\,\\text{MBaud}$$`
          };
        }
        return {
          id: "gen_06_bit_symbol", chapter: 3, topic: "T_b, T và R_s (Đổi số)",
          source: "Bài tập động #6 · Lec03", type: "gen", inputType: "sa",
          q: `Hệ thống điều chế $${m}$ mức truyền dòng bit tốc độ $R_b = ${Rb}\\,\\text{Mbps}$. Tính thời gian tồn tại $T$ của mỗi ký hiệu (đơn vị nano giây, ns)?`,
          svg: null, ans: T_ns, tol: 0.015, unit: "ns", disp: `${T_ns} ns`,
          hint: `Tính $T_b = 1/R_b$ (ns), rồi nhân với $k = \\log_2(${m}) = ${k}$.`,
          exp: `$k = \\log_2(${m}) = ${k}$, $T_b = \\dfrac{1000}{${Rb}} \\approx ${r2(1000 / Rb)}\\,\\text{ns}$.<br>$$T = k T_b = ${k}\\times ${r2(1000 / Rb)} \\approx ${T_ns}\\,\\text{ns}$$`
        };
      }
    },

    // (7) Hamming distance
    {
      id: "gen_07_hamming",
      chapter: 3,
      topic: "Khoảng cách Hamming (Đổi số)",
      source: "Máy sinh #7 · Ch.3 (Lec03)",
      label: "Tính khoảng cách Hamming giữa hai vector nhị phân ngẫu nhiên",
      generate: function () {
        const len = pick([6, 7, 8]);
        const u = randBits(len);
        const v = randBits(len);
        let d = 0;
        const diffs = [];
        for (let i = 0; i < len; i++) {
          if (u[i] !== v[i]) { d++; diffs.push(i + 1); }
        }
        return {
          id: "gen_07_hamming", chapter: 3, topic: "Khoảng cách Hamming (Đổi số)",
          source: "Bài tập động #7 · Lec03", type: "gen", inputType: "sa",
          q: `Tính khoảng cách Hamming $d_H(\\mathbf{u}, \\mathbf{v})$ giữa hai vector nhị phân độ dài $${len}$:<br>$\\mathbf{u} = (${u})$ và $\\mathbf{v} = (${v})$.`,
          svg: null, ans: d, tol: 0.001, unit: "", disp: String(d),
          hint: `Đếm số vị trí bit khác nhau giữa $\\mathbf{u}$ và $\\mathbf{v}$ (phép XOR rồi cộng số bit 1).`,
          exp: diffs.length
            ? `Hai chuỗi khác nhau tại các vị trí: <b>${diffs.join(", ")}</b>.<br>Vậy $d_H(\\mathbf{u}, \\mathbf{v}) = ${d}$.`
            : `Hai chuỗi hoàn toàn trùng khớp nhau nên $d_H(\\mathbf{u}, \\mathbf{v}) = 0$.`
        };
      }
    },

    // (8) Constellation energy E_s, E_b
    {
      id: "gen_08_constellation_energy",
      chapter: 4,
      topic: "Năng lượng chùm E_s, E_b (Đổi số)",
      source: "Máy sinh #8 · Ch.4 (Lec04.1)",
      label: "Tính năng lượng trung bình E_s và E_b của chùm m-PAM",
      generate: function () {
        const m = pick([4, 8]);
        const k = Math.log2(m);
        const A = pick([1, 2, 3]);
        const Es = ((m * m - 1) / 3) * A * A;
        const Eb = r3(Es / k);
        const pts = [];
        for (let i = -(m - 1); i <= m - 1; i += 2) {
          pts.push({ x: i * A, y: 0, label: `${i * A}` });
        }
        const lim = (m - 1) * A + A;
        const askEb = Math.random() < 0.5;
        return {
          id: "gen_08_constellation_energy", chapter: 4, topic: "Năng lượng chùm E_s, E_b (Đổi số)",
          source: "Bài tập động #8 · Lec04.1", type: "gen", inputType: "sa",
          q: `Cho chùm tín hiệu $${m}$-PAM đồng xác suất có biên độ cách đều với $A = ${A}$ như hình vẽ. Tính năng lượng trung bình ${askEb ? "mỗi bit $E_b$" : "mỗi ký hiệu $E_s$"}?`,
          svg: {
            kind: "constellation", dim: 1, xRange: [-lim, lim], points: pts,
            caption: `Chùm tín hiệu ${m}-PAM đồng xác suất với A = ${A}`
          },
          ans: askEb ? Eb : Es,
          tol: 0.01,
          unit: askEb ? "J/bit" : "J",
          disp: askEb ? `${Eb} J/bit` : `${Es} J`,
          hint: `Dùng công thức $E_s = \\dfrac{m^2 - 1}{3}A^2$${askEb ? ` rồi chia cho $k = \\log_2(${m}) = ${k}$.` : "."}`,
          exp: `$$E_s = \\frac{${m}^2 - 1}{3}\\cdot ${A}^2 = \\frac{${m * m - 1}}{3}\\cdot ${A * A} = ${Es}\\,\\text{J}$$` +
               (askEb ? `<br>$$E_b = \\frac{E_s}{\\log_2 ${m}} = \\frac{${Es}}{${k}} = ${Eb}\\,\\text{J/bit}$$` : "")
        };
      }
    },

    // (9) 2D ML Euclidean decision
    {
      id: "gen_09_ml_euclid",
      chapter: 5,
      topic: "Quyết định ML 2D (Đổi số)",
      source: "Máy sinh #9 · Ch.5 (Lec04.2)",
      label: "Khoảng cách Euclid bình phương nhỏ nhất theo quy tắc ML 2D",
      generate: function () {
        const a = pick([1, 2]);
        const pts = [
          { x: a, y: a, label: "s0" },
          { x: -a, y: a, label: "s1" },
          { x: -a, y: -a, label: "s2" },
          { x: a, y: -a, label: "s3" }
        ];
        const offsets = [-1.4, -1.1, -0.7, -0.4, 0.4, 0.7, 1.1, 1.4].map(v => r2(v * a));
        const rx = pick(offsets);
        const ry = pick(offsets);
        let best = 0, bestD2 = Infinity;
        const lines = pts.map((p, i) => {
          const d2 = r3((rx - p.x) ** 2 + (ry - p.y) ** 2);
          if (d2 < bestD2) { bestD2 = d2; best = i; }
          return `$d^2(\\boldsymbol{\\rho}, s_${i}) = (${rx} - (${p.x}))^2 + (${ry} - (${p.y}))^2 = ${d2}$`;
        });
        const lim = a * 2;
        return {
          id: "gen_09_ml_euclid", chapter: 5, topic: "Quyết định ML 2D (Đổi số)",
          source: "Bài tập động #9 · Lec04.2", type: "gen", inputType: "sa",
          q: `Cho 4 điểm chòm sao và vector thu $\\boldsymbol{\\rho} = (${rx},\\; ${ry})$: $$s_0(${a}, ${a}),\\quad s_1(-${a}, ${a}),\\quad s_2(-${a}, -${a}),\\quad s_3(${a}, -${a}).$$ Tính bình phương khoảng cách Euclid nhỏ nhất $\\min_i \\|\\boldsymbol{\\rho} - \\mathbf{s}_i\\|^2$?`,
          svg: {
            kind: "constellation", dim: 2, xRange: [-lim, lim], yRange: [-lim, lim],
            points: pts, rx: { x: rx, y: ry, label: "ρ" }, voronoi: "quadrants",
            caption: `Chòm sao 4 điểm và vector thu ρ = (${rx}, ${ry})`
          },
          ans: bestD2, tol: 0.01, unit: "", disp: `${bestD2} (chọn s${best})`,
          hint: `Vector thu nằm ở góc phần tư của $s_${best}(${pts[best].x}, ${pts[best].y})$.`,
          exp: `${lines.join("<br>")}<br>Quy tắc ML chọn <b>$s_${best}$</b> với khoảng cách bình phương nhỏ nhất là <b>${bestD2}</b>.`
        };
      }
    },

    // (10) Matched Filter SNR_max & Correlator ML
    {
      id: "gen_10_mf_correlator",
      chapter: 6,
      topic: "Lọc phối hợp & Tương quan (Đổi số)",
      source: "Máy sinh #10 · Ch.6 (Lec04.3)",
      label: "SNR cực đại của Matched Filter hoặc chỉ số Correlator ML",
      generate: function () {
        if (Math.random() < 0.5) {
          const A = pick([1, 2, 3, 4]);
          const w1 = pick([1, 2, 3]);
          const gap = pick([1, 2]);
          const w2 = pick([1, 2]);
          const t2 = w1 + gap;
          const t3 = t2 + w2;
          const N0 = pick([0.5, 1, 2]);
          const Es = A * A * (w1 + w2);
          const snr = r3((2 * Es) / N0);
          return {
            id: "gen_10_mf_correlator", chapter: 6, topic: "Lọc phối hợp & Tương quan (Đổi số)",
            source: "Bài tập động #10 · Lec04.3", type: "gen", inputType: "sa",
            q: `Cho xung phát như hình vẽ: $$s(t) = \\begin{cases} ${A}, & t \\in [0, ${w1}] \\cup [${t2}, ${t3}], \\\\ 0, & \\text{ngược lại.} \\end{cases}$$ Nhiễu AWGN có mật độ phổ hai phía $N_0/2$ với $N_0 = ${N0}$. Tính $\\mathrm{SNR}_{\\max}$ tại đầu ra bộ lọc phối hợp?`,
            svg: {
              kind: "transform", title: "s(t)",
              xMin: -0.5, xMax: t3 + 0.5, yMin: -0.5, yMax: A + 1,
              series: [{
                label: "s(t)", color: "primary",
                points: [[-0.5, 0], [0, 0], [0, A], [w1, A], [w1, 0], [t2, 0], [t2, A], [t3, A], [t3, 0], [t3 + 0.5, 0]]
              }],
              caption: `Xung phát hai đoạn cao A = ${A} với tổng độ rộng ${w1 + w2}`
            },
            ans: snr, tol: 0.01, unit: "", disp: String(snr),
            hint: `Tính năng lượng $E_s = A^2(${w1} + ${w2})$, rồi áp dụng $\\mathrm{SNR}_{\\max} = \\dfrac{2E_s}{N_0}$.`,
            exp: `$E_s = ${A}^2\\cdot(${w1} + ${w2}) = ${Es}$.<br>$$\\mathrm{SNR}_{\\max} = \\frac{2E_s}{N_0} = \\frac{2\\times ${Es}}{${N0}} = ${snr}$$`
          };
        }
        const Es = [pick([1, 2, 3]), pick([2, 3, 4]), pick([1, 2, 4])];
        const R = [r2(0.8 + Math.random() * 2.5), r2(0.8 + Math.random() * 2.5), r2(0.8 + Math.random() * 2.5)];
        const M = R.map((rv, i) => r3(rv - Es[i] / 2));
        let best = 0;
        M.forEach((v, i) => { if (v > M[best]) best = i; });
        return {
          id: "gen_10_mf_correlator", chapter: 6, topic: "Lọc phối hợp & Tương quan (Đổi số)",
          source: "Bài tập động #10 · Lec04.3", type: "gen", inputType: "sa",
          q: `Bộ thu tương quan cho 3 ký hiệu có năng lượng và giá trị tương quan đo được: $$\\begin{aligned} &E_{s_1} = ${Es[0]},\\quad E_{s_2} = ${Es[1]},\\quad E_{s_3} = ${Es[2]}, \\\\ &R_1 = ${R[0]},\\quad R_2 = ${R[1]},\\quad R_3 = ${R[2]}. \\end{aligned}$$ Tính giá trị chỉ số quyết định ML lớn nhất $\\max_i\\left(R_i - \\dfrac{1}{2}E_{s_i}\\right)$?`,
          svg: null, ans: M[best], tol: 0.015, unit: "", disp: `${M[best]} (chọn s${best + 1})`,
          hint: `Tính $M_i = R_i - E_{s_i}/2$ cho từng $i = 1, 2, 3$ rồi lấy giá trị lớn nhất.`,
          exp: `$M_1 = ${R[0]} - ${Es[0] / 2} = ${M[0]}$<br>$M_2 = ${R[1]} - ${Es[1] / 2} = ${M[1]}$<br>$M_3 = ${R[2]} - ${Es[2] / 2} = ${M[2]}$<br>Giá trị lớn nhất là <b>${M[best]}</b> (bộ thu chọn $s_${best + 1}$).`
        };
      }
    },

    // (11) Bandwidth & spectral efficiency of RRC / PAM / PSK
    {
      id: "gen_11_rrc_bw_eta",
      chapter: 9,
      topic: "Băng thông & Hiệu suất phổ RRC (Đổi số)",
      source: "Máy sinh #11 · Ch.9–11 (Lec07–11)",
      label: "Băng thông B và hiệu suất phổ η của m-PAM/m-PSK dùng lọc RRC",
      generate: function () {
        const isPam = Math.random() < 0.5;
        const m = pick(isPam ? [2, 4, 8, 16] : [2, 4, 8, 16]);
        const k = Math.log2(m);
        const alpha = pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5]);
        const Rb = pick([8, 12, 16, 20, 24, 32, 40]);
        const Rs = Rb / k;
        const B = r3(isPam ? ((1 + alpha) / 2) * Rs : (1 + alpha) * Rs);
        const eta = r3(Rb / B);
        const askEta = Math.random() < 0.4;
        const name = isPam ? `${m}-PAM (băng gốc)` : `${m}-PSK (thông dải)`;
        return {
          id: "gen_11_rrc_bw_eta", chapter: 9, topic: "Băng thông & Hiệu suất phổ RRC (Đổi số)",
          source: "Bài tập động #11 · Lec07–11", type: "gen", inputType: "sa",
          q: `Hệ thống <b>${name}</b> truyền tốc độ bit $R_b = ${Rb}\\,\\text{Mbps}$, dùng bộ lọc RRC có hệ số uốn $\\alpha = ${alpha}$. Tính ${askEta ? "hiệu suất sử dụng phổ $\\eta$" : `băng thông ${isPam ? "băng gốc" : "thông dải"} $B$`}?`,
          svg: {
            kind: "psd", mode: "rc", alphas: [0, alpha, 1],
            caption: `Đáp ứng tần số RC tương ứng α = 0, α = ${alpha} và α = 1`
          },
          ans: askEta ? eta : B,
          tol: 0.015,
          unit: askEta ? "bps/Hz" : "MHz",
          disp: askEta ? `${eta} bps/Hz` : `${B} MHz`,
          hint: isPam
            ? `Với $m$-PAM băng gốc: $B = \\dfrac{R_b}{2k}(1+\\alpha)$ và $\\eta = \\dfrac{2k}{1+\\alpha}$ ($k = ${k}$).`
            : `Với $m$-PSK thông dải: $B = \\dfrac{R_b}{k}(1+\\alpha)$ và $\\eta = \\dfrac{k}{1+\\alpha}$ ($k = ${k}$).`,
          exp: `$k = \\log_2(${m}) = ${k}$, $R_s = ${Rb}/${k} = ${r3(Rs)}\\,\\text{MBaud}$.<br>` +
               `$$B = ${isPam ? `\\frac{1+${alpha}}{2}\\cdot ${r3(Rs)}` : `(1+${alpha})\\cdot ${r3(Rs)}`} = ${B}\\,\\text{MHz}$$` +
               (askEta ? `<br>$$\\eta = \\frac{R_b}{B} = \\frac{${Rb}}{${B}} \\approx ${eta}\\,\\text{bps/Hz}$$` : "")
        };
      }
    },

    // (12) Asymptotic BER & d_min (m-PAM / m-PSK)
    {
      id: "gen_12_asymp_ber",
      chapter: 11,
      topic: "BER tiệm cận & d_min (Đổi số)",
      source: "Máy sinh #12 · Ch.7–11 (Lec05–11)",
      label: "Tính d_min hoặc BER tiệm cận của 2-PSK / 4-PSK / 4-PAM / 8-PSK",
      generate: function () {
        if (Math.random() < 0.5) {
          const isPsk = Math.random() < 0.5;
          if (isPsk) {
            const m = pick([4, 8, 16]);
            const k = Math.log2(m);
            const Eb = pick([1, 2, 4]);
            const Es = k * Eb;
            const dmin = r3(2 * Math.sqrt(Es) * Math.sin(Math.PI / m));
            return {
              id: "gen_12_asymp_ber", chapter: 11, topic: "BER tiệm cận & d_min (Đổi số)",
              source: "Bài tập động #12 · Lec11", type: "gen", inputType: "sa",
              q: `Hệ thống <b>${m}-PSK</b> có năng lượng mỗi bit $E_b = ${Eb}\\,\\text{J}$. Tính khoảng cách Euclid cực tiểu $d_{\\min}$ giữa hai điểm chòm sao kề nhau?`,
              svg: null, ans: dmin, tol: 0.015, unit: "", disp: String(dmin),
              hint: `$E_s = kE_b = ${Es}$, dùng $d_{\\min} = 2\\sqrt{E_s}\\sin(\\pi/${m})$.`,
              exp: `$E_s = \\log_2(${m})\\cdot ${Eb} = ${Es}\\,\\text{J}$.<br>$$d_{\\min} = 2\\sqrt{${Es}}\\sin\\!\\left(\\frac{\\pi}{${m}}\\right) \\approx ${dmin}$$`
            };
          }
          const m = pick([4, 8]);
          const k = Math.log2(m);
          const Eb = pick([1, 2, 3]);
          const dmin = r3(Math.sqrt((12 * k * Eb) / (m * m - 1)));
          return {
            id: "gen_12_asymp_ber", chapter: 10, topic: "BER tiệm cận & d_min (Đổi số)",
            source: "Bài tập động #12 · Lec09.2", type: "gen", inputType: "sa",
            q: `Hệ thống <b>${m}-PAM</b> có năng lượng mỗi bit $E_b = ${Eb}\\,\\text{J}$. Tính khoảng cách Euclid cực tiểu $d_{\\min} = 2A$ giữa hai mức liền kề?`,
            svg: null, ans: dmin, tol: 0.015, unit: "", disp: String(dmin),
            hint: `Dùng $d_{\\min} = \\sqrt{\\dfrac{12\\log_2 m}{m^2 - 1}E_b}$.`,
            exp: `$$d_{\\min} = \\sqrt{\\frac{12\\cdot ${k}\\cdot ${Eb}}{${m * m - 1}}} \\approx ${dmin}$$`
          };
        }
        // Asymptotic / exact BER calculation given erfc value
        const mod = pick(["2-PSK", "4-PSK", "4-PAM", "8-PSK"]);
        const dbPools = {
          "2-PSK": [4, 5, 6, 7, 8, 9],
          "4-PSK": [4, 5, 6, 7, 8, 9],
          "4-PAM": [6, 8, 10, 12],
          "8-PSK": [6, 8, 10, 12]
        };
        const db = pick(dbPools[mod]);
        const g = Math.pow(10, db / 10);
        let arg = 0, mult = 0.5, formula = "";
        if (mod === "2-PSK" || mod === "4-PSK") {
          arg = Math.sqrt(g); mult = 0.5;
          formula = `P_b = \\frac{1}{2}\\operatorname{erfc}\\!\\left(\\sqrt{\\frac{E_b}{N_0}}\\right)`;
        } else if (mod === "4-PAM") {
          arg = Math.sqrt(0.4 * g); mult = 0.375;
          formula = `P_b \\approx \\frac{3}{8}\\operatorname{erfc}\\!\\left(\\sqrt{0.4\\frac{E_b}{N_0}}\\right)`;
        } else {
          arg = Math.sqrt(3 * g) * Math.sin(Math.PI / 8); mult = 1 / 3;
          formula = `P_b \\approx \\frac{1}{3}\\operatorname{erfc}\\!\\left(\\sqrt{3\\frac{E_b}{N_0}}\\sin\\frac{\\pi}{8}\\right)`;
        }
        const erfcVal = erfc(arg);
        const ber = mult * erfcVal;
        return {
          id: "gen_12_asymp_ber", chapter: 8, topic: "BER tiệm cận & d_min (Đổi số)",
          source: "Bài tập động #12 · Lec05–11", type: "gen", inputType: "sa",
          q: `Hệ thống <b>${mod}</b> (mã Gray) hoạt động ở $E_b/N_0 = ${db}\\,\\text{dB}$. Tính xác suất lỗi bit (BER) của hệ thống? <i>(Tham khảo bảng tra cứu / máy tính hàm $\\operatorname{erfc}$ trong ngăn kéo Công thức &amp; Máy tính.)</i>`,
          svg: null, ans: ber, tol: 0.03, unit: "", disp: fmtSci(ber),
          hint: `Dùng công thức $${formula}$. Có thể nhập dạng khoa học như <code>1.23e-4</code>.`,
          exp: `Đổi $E_b/N_0 = ${db}\\,\\text{dB} \\approx ${r3(g)}$. Đối số hàm $\\operatorname{erfc}$ là $${r3(arg)}$, cho $\\operatorname{erfc}(${r3(arg)}) \\approx ${fmtSci(erfcVal)}$.<br>$$${formula} = ${r4(mult)}\\times ${fmtSci(erfcVal)} \\approx ${fmtSci(ber)}$$`
        };
      }
    }
  ];
})();
