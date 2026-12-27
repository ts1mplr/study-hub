// Mini DSP calculators for IT4172 (Xử lý tín hiệu)
window.STUDY_HUB_IT4172_CALCS = function (host) {
  host.innerHTML =
    "<div class=\"calc-card\">" +
      "<h4>1. Lấy mẫu Nyquist &amp; Lượng tử hóa PCM</h4>" +
      "<div class=\"calc-row\">" +
        "<label>f_max (Hz)</label><input id=\"cDspFmax\" type=\"number\" step=\"any\" value=\"4000\"/>" +
        "<label>Số bit b</label><input id=\"cDspBits\" type=\"number\" step=\"1\" min=\"1\" max=\"32\" value=\"8\"/>" +
      "</div>" +
      "<div class=\"calc-row\">" +
        "<label>f_s thực tế (Hz)</label><input id=\"cDspFs\" type=\"number\" step=\"any\" value=\"6000\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnDspNyq\" style=\"width:100%\">Tính f_N, Alias &amp; SQNR</button>" +
      "<div class=\"calc-out\" id=\"outDspNyq\"></div>" +
    "</div>" +
    "<div class=\"calc-card\">" +
      "<h4>2. Độ phân giải DFT &amp; Tăng tốc FFT</h4>" +
      "<div class=\"calc-row\">" +
        "<label>f_s (Hz)</label><input id=\"cDftFs\" type=\"number\" step=\"any\" value=\"8000\"/>" +
        "<label>Điểm N (2^m)</label><input id=\"cDftN\" type=\"number\" step=\"1\" min=\"2\" value=\"1024\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnDftCalc\" style=\"width:100%\">Tính Δf, DFT vs FFT</button>" +
      "<div class=\"calc-out\" id=\"outDftCalc\"></div>" +
    "</div>" +
    "<div class=\"calc-card\">" +
      "<h4>3. Bộ lọc FIR cửa sổ &amp; Trễ nhóm</h4>" +
      "<div class=\"calc-row\">" +
        "<label>Độ dài N</label><input id=\"cFirN\" type=\"number\" step=\"1\" min=\"3\" value=\"21\"/>" +
        "<label>Kiểu đối xứng</label>" +
        "<select id=\"cFirSym\">" +
          "<option value=\"sym\">Đối xứng chẵn (h[n]=h[N-1-n])</option>" +
          "<option value=\"anti\">Phản đối xứng (h[n]=-h[N-1-n])</option>" +
        "</select>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnFirCalc\" style=\"width:100%\">Xác định Loại FIR &amp; τ</button>" +
      "<div class=\"calc-out\" id=\"outFirCalc\"></div>" +
    "</div>";

  function calcNyq() {
    var fmax = parseFloat(host.querySelector("#cDspFmax").value);
    var b = parseInt(host.querySelector("#cDspBits").value, 10);
    var fs = parseFloat(host.querySelector("#cDspFs").value);
    var out = host.querySelector("#outDspNyq");
    if (!isFinite(fmax) || fmax <= 0 || !isFinite(b) || b <= 0) { out.textContent = "Nhập f_max > 0 và b > 0."; return; }
    var fn = 2 * fmax;
    var sqnr = 6.02 * b + 1.76;
    var levels = Math.pow(2, b);
    var msg = "f_Nyquist = <b>" + fn + " Hz</b> · L = 2^b = <b>" + levels + " mức</b><br>SQNR ≈ 6.02b + 1.76 = <b>" + sqnr.toFixed(2) + " dB</b>";
    if (isFinite(fs) && fs > 0) {
      if (fs >= fn) {
        msg += "<br>Không chồng phổ (f_s ≥ 2f_max), f_chuẩn = " + (fmax / fs).toFixed(4) + " chu kỳ/mẫu";
      } else {
        var r = fmax % fs;
        var falias = r > fs / 2 ? fs - r : r;
        msg += "<br>Bị chồng phổ! f_alias = <b>" + falias.toFixed(2) + " Hz</b>";
      }
    }
    out.innerHTML = msg;
  }

  function calcDft() {
    var fs = parseFloat(host.querySelector("#cDftFs").value);
    var N = parseInt(host.querySelector("#cDftN").value, 10);
    var out = host.querySelector("#outDftCalc");
    if (!isFinite(fs) || fs <= 0 || !isFinite(N) || N < 2) { out.textContent = "Nhập f_s > 0 và N ≥ 2."; return; }
    var df = fs / N;
    var dftOps = N * N;
    var log2N = Math.log(N) / Math.LN2;
    var fftOps = (N / 2) * log2N;
    var gain = dftOps / fftOps;
    out.innerHTML =
      "Δf = f_s / N = <b>" + df.toFixed(3) + " Hz</b><br>" +
      "Nhân phức DFT: N² = <b>" + dftOps.toLocaleString() + "</b><br>" +
      "Nhân phức FFT: (N/2)log₂N ≈ <b>" + Math.round(fftOps).toLocaleString() + "</b> (nhanh hơn <b>" + gain.toFixed(1) + "×</b>)";
  }

  function calcFir() {
    var N = parseInt(host.querySelector("#cFirN").value, 10);
    var sym = host.querySelector("#cFirSym").value;
    var out = host.querySelector("#outFirCalc");
    if (!isFinite(N) || N < 2) { out.textContent = "Nhập N ≥ 2."; return; }
    var isOdd = N % 2 === 1;
    var type = sym === "sym" ? (isOdd ? "Loại I (N lẻ, đối xứng)" : "Loại II (N chẵn, đối xứng)") : (isOdd ? "Loại III (N lẻ, phản đối xứng)" : "Loại IV (N chẵn, phản đối xứng)");
    var tau = (N - 1) / 2;
    var note = type.indexOf("I ") >= 0 ? "Đa năng (LP/HP/BP/BS)" :
               type.indexOf("II ") >= 0 ? "Không làm HP/BS (H(π)=0)" :
               type.indexOf("III ") >= 0 ? "Không làm LP/HP (H(0)=H(π)=0)" :
               "Không làm LP (H(0)=0)";
    out.innerHTML =
      "<b>" + type + "</b><br>" +
      "Trễ nhóm: τ = (N − 1)/2 = <b>" + tau + " mẫu</b><br>" +
      "Ứng dụng: " + note;
  }

  host.querySelector("#btnDspNyq").addEventListener("click", calcNyq);
  host.querySelector("#btnDftCalc").addEventListener("click", calcDft);
  host.querySelector("#btnFirCalc").addEventListener("click", calcFir);
  calcNyq(); calcDft(); calcFir();
};
