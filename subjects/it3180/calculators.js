// Mini calculators for IT3180 (Introduction to Software Engineering)
window.STUDY_HUB_IT3180_CALCS = function (host) {
  host.innerHTML =
    "<div class=\"calc-card\">" +
      "<h4>1. Ước lượng 3 điểm PERT</h4>" +
      "<div class=\"calc-row\">" +
        "<label>O (Lạc quan)</label><input id=\"cPertO\" type=\"number\" step=\"any\" value=\"4\"/>" +
        "<label>M (Khả dĩ nhất)</label><input id=\"cPertM\" type=\"number\" step=\"any\" value=\"7\"/>" +
      "</div>" +
      "<div class=\"calc-row\">" +
        "<label>P (Bi quan)</label><input id=\"cPertP\" type=\"number\" step=\"any\" value=\"16\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnCalcPert\" style=\"width:100%\">Tính E &amp; SD</button>" +
      "<div class=\"calc-out\" id=\"outPert\"></div>" +
    "</div>" +
    "<div class=\"calc-card\">" +
      "<h4>2. Độ phức tạp Cyclomatic V(G)</h4>" +
      "<div class=\"calc-row\">" +
        "<label>Số cạnh (E)</label><input id=\"cCfgE\" type=\"number\" step=\"1\" value=\"10\"/>" +
        "<label>Số đỉnh (N)</label><input id=\"cCfgN\" type=\"number\" step=\"1\" value=\"8\"/>" +
      "</div>" +
      "<div class=\"calc-row\">" +
        "<label>Thành phần LT (P)</label><input id=\"cCfgP\" type=\"number\" step=\"1\" value=\"1\"/>" +
        "<label>Hoặc số quyết định (D)</label><input id=\"cCfgD\" type=\"number\" step=\"1\" value=\"3\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnCalcCc\" style=\"width:100%\">Tính V(G)</button>" +
      "<div class=\"calc-out\" id=\"outCc\"></div>" +
    "</div>" +
    "<div class=\"calc-card\">" +
      "<h4>3. Mật độ lỗi &amp; Risk Exposure (RE)</h4>" +
      "<div class=\"calc-row\">" +
        "<label>Xác suất P (0..1)</label><input id=\"cReP\" type=\"number\" step=\"0.01\" value=\"0.75\"/>" +
        "<label>Tổn thất I</label><input id=\"cReI\" type=\"number\" step=\"any\" value=\"100\"/>" +
      "</div>" +
      "<div class=\"calc-row\">" +
        "<label>Số lỗi (Defects)</label><input id=\"cDefN\" type=\"number\" step=\"1\" value=\"12\"/>" +
        "<label>Quy mô (KLOC)</label><input id=\"cDefL\" type=\"number\" step=\"any\" value=\"4\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnCalcRe\" style=\"width:100%\">Tính RE &amp; Mật độ lỗi</button>" +
      "<div class=\"calc-out\" id=\"outRe\"></div>" +
    "</div>";

  function calcPert() {
    var O = parseFloat(host.querySelector("#cPertO").value);
    var M = parseFloat(host.querySelector("#cPertM").value);
    var P = parseFloat(host.querySelector("#cPertP").value);
    var out = host.querySelector("#outPert");
    if (!isFinite(O) || !isFinite(M) || !isFinite(P)) { out.textContent = "Nhập đủ 3 số O, M, P."; return; }
    var E = (O + 4 * M + P) / 6;
    var SD = (P - O) / 6;
    var V = SD * SD;
    out.innerHTML =
      "E = (O + 4M + P)/6 = <b>" + E.toFixed(2) + "</b><br>" +
      "SD = (P − O)/6 = <b>" + SD.toFixed(2) + "</b> · Phương sai σ² = <b>" + V.toFixed(2) + "</b>";
  }

  function calcCc() {
    var E = parseFloat(host.querySelector("#cCfgE").value);
    var N = parseFloat(host.querySelector("#cCfgN").value);
    var P = parseFloat(host.querySelector("#cCfgP").value);
    var D = parseFloat(host.querySelector("#cCfgD").value);
    var out = host.querySelector("#outCc");
    if (!isFinite(E) || !isFinite(N) || !isFinite(P)) { out.textContent = "Nhập đủ E, N, P."; return; }
    var vg1 = E - N + 2 * P;
    var vg2 = isFinite(D) ? (D + 1) : null;
    out.innerHTML =
      "Theo đồ thị: V(G) = E − N + 2P = <b>" + vg1 + "</b>" +
      (vg2 !== null ? "<br>Theo số nút điều kiện (1 TP): D + 1 = <b>" + vg2 + "</b>" : "");
  }

  function calcRe() {
    var p = parseFloat(host.querySelector("#cReP").value);
    var imp = parseFloat(host.querySelector("#cReI").value);
    var d = parseFloat(host.querySelector("#cDefN").value);
    var l = parseFloat(host.querySelector("#cDefL").value);
    var out = host.querySelector("#outRe");
    var lines = [];
    if (isFinite(p) && isFinite(imp)) lines.push("Risk Exposure: RE = P × I = <b>" + (p * imp).toFixed(2) + "</b>");
    if (isFinite(d) && isFinite(l) && l > 0) lines.push("Mật độ lỗi = <b>" + (d / l).toFixed(2) + " lỗi/KLOC</b>");
    out.innerHTML = lines.join("<br>") || "Nhập dữ liệu hợp lệ.";
  }

  host.querySelector("#btnCalcPert").addEventListener("click", calcPert);
  host.querySelector("#btnCalcCc").addEventListener("click", calcCc);
  host.querySelector("#btnCalcRe").addEventListener("click", calcRe);
  calcPert(); calcCc(); calcRe();
};
