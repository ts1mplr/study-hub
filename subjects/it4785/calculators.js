// Android interactive helper tools inside the slide-over Drawer for IT4785
window.STUDY_HUB_IT4785_CALCS = function (containerEl) {
  containerEl.innerHTML =
    "<div class=\"calc-card\">" +
      "<h4>1. Quy đổi mật độ màn hình (dp ↔ px)</h4>" +
      "<div class=\"calc-grid\">" +
        "<div><label>Giá trị dp</label><input type=\"number\" id=\"andDpIn\" min=\"0\" step=\"1\" value=\"48\"></div>" +
        "<div><label>Mật độ (density)</label>" +
          "<select id=\"andDpiSel\">" +
            "<option value=\"120\">ldpi (120 dpi · 0.75×)</option>" +
            "<option value=\"160\">mdpi (160 dpi · 1.0×)</option>" +
            "<option value=\"240\">hdpi (240 dpi · 1.5×)</option>" +
            "<option value=\"320\" selected>xhdpi (320 dpi · 2.0×)</option>" +
            "<option value=\"480\">xxhdpi (480 dpi · 3.0×)</option>" +
            "<option value=\"640\">xxxhdpi (640 dpi · 4.0×)</option>" +
          "</select>" +
        "</div>" +
        "<div style=\"grid-column:1 / -1\"><label>Hoặc nhập ngược pixel (px → dp)</label><input type=\"number\" id=\"andPxIn\" min=\"0\" step=\"1\" placeholder=\"Nhập px để quy đổi ngược\"></div>" +
      "</div>" +
      "<div class=\"calc-out\" id=\"andDpOut\">—</div>" +
    "</div>" +

    "<div class=\"calc-card\">" +
      "<h4>2. Mô phỏng Callback Vòng đời Activity</h4>" +
      "<div class=\"calc-grid\">" +
        "<div style=\"grid-column:1 / -1\"><label>Chọn tình huống chuyển trạng thái</label>" +
          "<select id=\"andLcSel\">" +
            "<option value=\"launch\">Mở ứng dụng lần đầu</option>" +
            "<option value=\"home\">Nhấn nút Home (đưa app ra nền)</option>" +
            "<option value=\"return\">Quay lại app từ màn hình Home</option>" +
            "<option value=\"dialog\">Hiện Dialog / Popup che 1 phần</option>" +
            "<option value=\"openB\">Mở Activity B che toàn màn hình A</option>" +
            "<option value=\"rotate\">Xoay màn hình (Configuration Change)</option>" +
            "<option value=\"back\">Nhấn nút Back thoát Activity</option>" +
          "</select>" +
        "</div>" +
      "</div>" +
      "<div class=\"calc-out\" id=\"andLcOut\">—</div>" +
    "</div>" +

    "<div class=\"calc-card\">" +
      "<h4>3. Tra cứu Quyền (Permissions) &amp; API Level</h4>" +
      "<div class=\"calc-grid\">" +
        "<div style=\"grid-column:1 / -1\"><label>Chọn quyền Android</label>" +
          "<select id=\"andPermSel\">" +
            "<option value=\"INTERNET\">INTERNET</option>" +
            "<option value=\"ACCESS_NETWORK_STATE\">ACCESS_NETWORK_STATE</option>" +
            "<option value=\"READ_EXTERNAL_STORAGE\">READ_EXTERNAL_STORAGE / READ_MEDIA_IMAGES</option>" +
            "<option value=\"CAMERA\">CAMERA</option>" +
            "<option value=\"ACCESS_FINE_LOCATION\">ACCESS_FINE_LOCATION</option>" +
            "<option value=\"READ_CONTACTS\">READ_CONTACTS</option>" +
            "<option value=\"POST_NOTIFICATIONS\">POST_NOTIFICATIONS</option>" +
          "</select>" +
        "</div>" +
      "</div>" +
      "<div class=\"calc-out\" id=\"andPermOut\">—</div>" +
    "</div>";

  // Widget 1: dp <-> px
  var dpIn = containerEl.querySelector("#andDpIn");
  var pxIn = containerEl.querySelector("#andPxIn");
  var dpiSel = containerEl.querySelector("#andDpiSel");
  var dpOut = containerEl.querySelector("#andDpOut");
  var densities = [
    ["ldpi", 120, 0.75],
    ["mdpi", 160, 1.0],
    ["hdpi", 240, 1.5],
    ["xhdpi", 320, 2.0],
    ["xxhdpi", 480, 3.0],
    ["xxxhdpi", 640, 4.0]
  ];

  function renderDpTable(dpVal, activeDpi) {
    var px = dpVal * (activeDpi / 160);
    var rows = densities.map(function (d) {
      var v = Math.round(dpVal * d[2] * 100) / 100;
      var style = d[1] === activeDpi ? " style=\"color:var(--acc);font-weight:700\"" : "";
      return "<div" + style + ">" + d[0] + " (" + d[1] + "): <b>" + v + " px</b></div>";
    }).join("");
    dpOut.innerHTML =
      "<div><b>" + dpVal + " dp</b> @ " + activeDpi + " dpi = <b>" + (Math.round(px * 100) / 100) + " px</b></div>" +
      "<div style=\"margin-top:6px;font-size:12px;color:var(--mute)\">Công thức: px = dp × (dpi ÷ 160)</div>" +
      "<div style=\"margin-top:6px;display:grid;grid-template-columns:1fr 1fr;gap:2px 10px;font-size:12.5px\">" + rows + "</div>";
  }

  dpIn.oninput = function () {
    var dp = parseFloat(dpIn.value);
    var dpi = parseInt(dpiSel.value, 10);
    if (!Number.isFinite(dp) || dp < 0) { dpOut.textContent = "Nhập dp ≥ 0."; return; }
    pxIn.value = "";
    renderDpTable(dp, dpi);
  };
  pxIn.oninput = function () {
    var px = parseFloat(pxIn.value);
    var dpi = parseInt(dpiSel.value, 10);
    if (!Number.isFinite(px) || px < 0) {
      renderDpTable(parseFloat(dpIn.value) || 0, dpi);
      return;
    }
    var dp = px / (dpi / 160);
    dpIn.value = Math.round(dp * 100) / 100;
    renderDpTable(Math.round(dp * 100) / 100, dpi);
  };
  dpiSel.onchange = function () {
    var px = parseFloat(pxIn.value);
    var dpi = parseInt(dpiSel.value, 10);
    if (Number.isFinite(px) && px >= 0) {
      var dp = Math.round((px / (dpi / 160)) * 100) / 100;
      dpIn.value = dp;
      renderDpTable(dp, dpi);
    } else {
      renderDpTable(parseFloat(dpIn.value) || 0, dpi);
    }
  };
  renderDpTable(48, 320);

  // Widget 2: Lifecycle Simulator
  var lcSel = containerEl.querySelector("#andLcSel");
  var lcOut = containerEl.querySelector("#andLcOut");
  var scenarios = {
    launch: {
      seq: "onCreate() → onStart() → onResume()",
      note: "Activity được khởi tạo, hiển thị lên màn hình và bắt đầu nhận tương tác (Running)."
    },
    home: {
      seq: "onPause() → onStop() → (onSaveInstanceState)",
      note: "Activity không còn nhìn thấy nhưng vẫn còn trong bộ nhớ nếu hệ thống chưa thu hồi."
    },
    return: {
      seq: "onRestart() → onStart() → onResume()",
      note: "Không gọi lại onCreate() nếu tiến trình chưa bị hệ thống hủy."
    },
    dialog: {
      seq: "onPause()",
      note: "Activity vẫn nhìn thấy một phần nên KHÔNG gọi onStop(). Khi đóng Dialog chỉ gọi onResume()."
    },
    openB: {
      seq: "A.onPause() → B.onCreate() → B.onStart() → B.onResume() → A.onStop()",
      note: "Lưu ý bẫy thi: A.onPause() chạy trước khi B hiển thị; A.onStop() chỉ chạy sau khi B đã che kín màn hình."
    },
    rotate: {
      seq: "onPause() → onStop() → onSaveInstanceState() → onDestroy() → onCreate(Bundle) → onStart() → onRestoreInstanceState() → onResume()",
      note: "Activity bị hủy và tạo lại hoàn toàn. ViewModel VẪN sống sót qua xoay màn hình (onCleared() không bị gọi)."
    },
    back: {
      seq: "onPause() → onStop() → onDestroy()",
      note: "Activity bị pop khỏi Back Stack và kết thúc hoàn toàn. ViewModel gọi onCleared()."
    }
  };
  function updateLc() {
    var sc = scenarios[lcSel.value];
    lcOut.innerHTML =
      "<div style=\"font-weight:700;color:var(--acc);word-break:break-word\">" + sc.seq + "</div>" +
      "<div style=\"margin-top:6px;font-size:12.5px;color:var(--mute)\">" + sc.note + "</div>";
  }
  lcSel.onchange = updateLc;
  updateLc();

  // Widget 3: Permissions Lookup
  var permSel = containerEl.querySelector("#andPermSel");
  var permOut = containerEl.querySelector("#andPermOut");
  var perms = {
    INTERNET: {
      level: "Normal (tự động cấp khi cài)",
      api: "Chỉ cần khai báo &lt;uses-permission&gt; trong AndroidManifest.xml.",
      constName: "Manifest.permission.INTERNET"
    },
    ACCESS_NETWORK_STATE: {
      level: "Normal (tự động cấp khi cài)",
      api: "Kiểm tra trạng thái kết nối mạng (Wi-Fi / Cellular) trước khi gọi API.",
      constName: "Manifest.permission.ACCESS_NETWORK_STATE"
    },
    READ_EXTERNAL_STORAGE: {
      level: "Dangerous (Runtime từ Android 6.0 / API 23)",
      api: "Android 13+ (API 33) tách thành READ_MEDIA_IMAGES / VIDEO / AUDIO.",
      constName: "Manifest.permission.READ_EXTERNAL_STORAGE"
    },
    CAMERA: {
      level: "Dangerous (Runtime từ Android 6.0 / API 23)",
      api: "Phải khai báo Manifest VÀ xin quyền người dùng lúc chạy ứng dụng.",
      constName: "Manifest.permission.CAMERA"
    },
    ACCESS_FINE_LOCATION: {
      level: "Dangerous (Runtime từ Android 6.0 / API 23)",
      api: "Từ Android 12+ phải kèm ACCESS_COARSE_LOCATION khi xin vị trí chính xác.",
      constName: "Manifest.permission.ACCESS_FINE_LOCATION"
    },
    READ_CONTACTS: {
      level: "Dangerous (Runtime từ Android 6.0 / API 23)",
      api: "Đọc dữ liệu danh bạ thông qua ContentProvider.",
      constName: "Manifest.permission.READ_CONTACTS"
    },
    POST_NOTIFICATIONS: {
      level: "Dangerous (Runtime từ Android 13 / API 33)",
      api: "Ứng dụng nhắm API 33+ bắt buộc xin quyền này để hiển thị thông báo.",
      constName: "Manifest.permission.POST_NOTIFICATIONS"
    }
  };
  function updatePerm() {
    var p = perms[permSel.value];
    var isDanger = p.level.indexOf("Dangerous") === 0;
    var badgeColor = isDanger ? "var(--bad)" : "var(--ok)";
    permOut.innerHTML =
      "<div>Mức độ: <b style=\"color:" + badgeColor + "\">" + p.level + "</b></div>" +
      "<div style=\"margin-top:4px;font-size:12.5px\">Hằng số: <code>" + p.constName + "</code></div>" +
      "<div style=\"margin-top:4px;font-size:12.5px;color:var(--mute)\">" + p.api + "</div>";
  }
  permSel.onchange = updatePerm;
  updatePerm();
};
