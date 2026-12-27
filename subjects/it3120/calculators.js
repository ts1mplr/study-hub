// Mini calculators for IT3120 (OOAD — Phân tích khả thi kinh tế, Chương 2)
window.STUDY_HUB_IT3120_CALCS = function (host) {
  host.innerHTML =
    "<div class=\"calc-card\">" +
      "<h4>1. ROI &amp; Hoàn vốn (Break-even)</h4>" +
      "<div class=\"calc-row\">" +
        "<label>Tổng lợi ích (PV)</label><input id=\"cOoadBen\" type=\"number\" step=\"any\" value=\"1500\"/>" +
        "<label>Tổng chi phí (PV)</label><input id=\"cOoadCost\" type=\"number\" step=\"any\" value=\"1000\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnOoadRoi\" style=\"width:100%\">Tính NPV &amp; ROI</button>" +
      "<div class=\"calc-out\" id=\"outOoadRoi\"></div>" +
    "</div>" +
    "<div class=\"calc-card\">" +
      "<h4>2. Giá trị hiện tại (PV / NPV)</h4>" +
      "<div class=\"calc-row\">" +
        "<label>Chi phí đầu tư (C₀)</label><input id=\"cNpvC0\" type=\"number\" step=\"any\" value=\"500\"/>" +
        "<label>Lãi suất chiết khấu r (%)</label><input id=\"cNpvR\" type=\"number\" step=\"0.1\" value=\"10\"/>" +
      "</div>" +
      "<div class=\"calc-row\">" +
        "<label>Dòng tiền ròng/năm (dãy phẩy)</label><input id=\"cNpvCf\" type=\"text\" value=\"200, 250, 300\"/>" +
      "</div>" +
      "<button class=\"btn\" id=\"btnOoadNpv\" style=\"width:100%\">Tính NPV</button>" +
      "<div class=\"calc-out\" id=\"outOoadNpv\"></div>" +
    "</div>";

  function calcRoi() {
    var b = parseFloat(host.querySelector("#cOoadBen").value);
    var c = parseFloat(host.querySelector("#cOoadCost").value);
    var out = host.querySelector("#outOoadRoi");
    if (!isFinite(b) || !isFinite(c) || c <= 0) { out.textContent = "Nhập PV lợi ích & chi phí > 0."; return; }
    var npv = b - c;
    var roi = ((b - c) / c) * 100;
    out.innerHTML =
      "NPV = Lợi ích − Chi phí = <b>" + npv.toFixed(2) + "</b><br>" +
      "ROI = (Lợi ích − Chi phí) / Chi phí = <b>" + roi.toFixed(2) + "%</b>";
  }

  function calcNpv() {
    var c0 = parseFloat(host.querySelector("#cNpvC0").value);
    var rPct = parseFloat(host.querySelector("#cNpvR").value);
    var cfStr = host.querySelector("#cNpvCf").value;
    var out = host.querySelector("#outOoadNpv");
    var cfs = cfStr.split(",").map(function (x) { return parseFloat(x.trim()); }).filter(isFinite);
    if (!isFinite(c0) || !isFinite(rPct) || !cfs.length) { out.textContent = "Nhập C₀, r và dòng tiền."; return; }
    var r = rPct / 100;
    var pvSum = 0;
    for (var i = 0; i < cfs.length; i++) {
      pvSum += cfs[i] / Math.pow(1 + r, i + 1);
    }
    var npv = pvSum - c0;
    out.innerHTML =
      "Tổng PV dòng tiền = <b>" + pvSum.toFixed(2) + "</b><br>" +
      "NPV = PV − C₀ = <b>" + npv.toFixed(2) + "</b> (" + (npv > 0 ? "Khả thi" : "Cần cân nhắc") + ")";
  }

  host.querySelector("#btnOoadRoi").addEventListener("click", calcRoi);
  host.querySelector("#btnOoadNpv").addEventListener("click", calcNpv);
  calcRoi(); calcNpv();
};
