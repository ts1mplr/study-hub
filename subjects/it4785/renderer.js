// Custom SVG diagram renderer for IT4785 (Android Mobile Programming)
// Uses Study Hub CSS variables so diagrams adapt automatically to Light/Dark mode.
window.STUDY_HUB_IT4785_RENDERER = (function () {
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function wrap(svg, caption) {
    var cap = caption ? "<div class=\"svg-caption\">" + esc(caption) + "</div>" : "";
    return "<div class=\"svg-box\">" + svg + "</div>" + cap;
  }

  // 1. 5-layer Android Software Stack
  function renderAndroidStack(spec) {
    var hl = spec.highlight !== undefined ? String(spec.highlight).toLowerCase() : "";
    var layers = [
      { key: "apps", y: 18, h: 40, label: "System Apps", sub: "Home, Dialer, Email, Contacts, Camera..." },
      { key: "framework", y: 66, h: 46, label: "Java / Kotlin API Framework", sub: "Activity Manager · View System · Notification · Content Providers · Resource" },
      { key: "runtime", y: 120, h: 48, label: "Android Runtime (ART) & Native C/C++ Libraries", sub: "ART (AOT/JIT) · SQLite · OpenGL ES · WebKit · Media · SSL" },
      { key: "hal", y: 176, h: 38, label: "Hardware Abstraction Layer (HAL)", sub: "Audio · Bluetooth · Camera · Sensors" },
      { key: "kernel", y: 222, h: 44, label: "Linux Kernel", sub: "Drivers · Process & Memory Management · Power · Security" }
    ];
    var body = "";
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i];
      var isHl = hl && (hl === l.key || l.label.toLowerCase().indexOf(hl) >= 0);
      var fill = isHl ? "var(--acc-l)" : "var(--card)";
      var stroke = isHl ? "var(--acc)" : "var(--line-strong)";
      var sw = isHl ? "2.4" : "1.3";
      var tx = isHl ? "var(--acc)" : "var(--ink)";
      body +=
        "<rect x=\"24\" y=\"" + l.y + "\" width=\"512\" height=\"" + l.h + "\" rx=\"8\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" + sw + "\"/>" +
        "<text x=\"280\" y=\"" + (l.y + Math.round(l.h * 0.44)) + "\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"700\" fill=\"" + tx + "\">" + esc(l.label) + "</text>" +
        "<text x=\"280\" y=\"" + (l.y + Math.round(l.h * 0.78)) + "\" text-anchor=\"middle\" font-size=\"10.8\" fill=\"var(--mute)\">" + esc(l.sub) + "</text>";
    }
    var svg =
      "<svg viewBox=\"0 0 560 282\" width=\"100%\" style=\"max-width:560px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      body +
      "</svg>";
    return wrap(svg, spec.caption || "Kiến trúc 5 tầng của hệ điều hành Android");
  }

  // 2. Activity Lifecycle state diagram
  function renderLifecycle(spec) {
    var hlArr = Array.isArray(spec.highlight)
      ? spec.highlight.map(function (x) { return String(x).toLowerCase().replace(/\(\)$/, ""); })
      : [];
    function isHl(name) {
      return hlArr.indexOf(name.toLowerCase().replace(/\(\)$/, "")) >= 0;
    }
    function node(x, y, w, h, text, sub, kind) {
      var active = isHl(text);
      var fill = "var(--card)";
      var stroke = "var(--line-strong)";
      var tc = "var(--ink)";
      if (kind === "run") { fill = "var(--ok-l)"; stroke = "var(--ok)"; tc = "var(--ok)"; }
      if (kind === "end") { fill = "var(--bad-l)"; stroke = "var(--bad)"; tc = "var(--bad)"; }
      if (kind === "start") { fill = "var(--acc-l)"; stroke = "var(--acc)"; tc = "var(--acc)"; }
      if (active) { fill = "var(--warn-l)"; stroke = "var(--warn)"; tc = "var(--warn)"; }
      var sw = active ? "2.6" : "1.5";
      var ty = sub ? y + 17 : y + h / 2 + 4.5;
      var s =
        "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"8\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"" + sw + "\"/>" +
        "<text x=\"" + (x + w / 2) + "\" y=\"" + ty + "\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"" + tc + "\">" + esc(text) + "</text>";
      if (sub) {
        s += "<text x=\"" + (x + w / 2) + "\" y=\"" + (y + 31) + "\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">" + esc(sub) + "</text>";
      }
      return s;
    }
    var defs =
      "<defs>" +
      "<marker id=\"lcArr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6.5\" refY=\"3\" orient=\"auto\">" +
      "<path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--svg-axis)\"/>" +
      "</marker>" +
      "<marker id=\"lcArrOk\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6.5\" refY=\"3\" orient=\"auto\">" +
      "<path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--ok)\"/>" +
      "</marker>" +
      "</defs>";

    var arrows =
      // Main top row: onCreate -> onStart -> onResume -> Running
      "<line x1=\"130\" y1=\"56\" x2=\"156\" y2=\"56\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#lcArr)\"/>" +
      "<line x1=\"264\" y1=\"56\" x2=\"290\" y2=\"56\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#lcArr)\"/>" +
      "<line x1=\"402\" y1=\"56\" x2=\"428\" y2=\"56\" stroke=\"var(--ok)\" stroke-width=\"1.8\" marker-end=\"url(#lcArrOk)\"/>" +
      // Running -> onPause (down)
      "<path d=\"M492,78 L492,134 L408,134\" fill=\"none\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#lcArr)\"/>" +
      // onPause -> onResume (partial focus return)
      "<path d=\"M346,114 L346,84\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\" marker-end=\"url(#lcArrOk)\"/>" +
      // onPause -> onStop (left)
      "<line x1=\"290\" y1=\"134\" x2=\"266\" y2=\"134\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#lcArr)\"/>" +
      // onStop -> onRestart -> onStart
      "<path d=\"M210,154 L210,192 L134,192\" fill=\"none\" stroke=\"var(--svg-axis)\" stroke-width=\"1.5\" marker-end=\"url(#lcArr)\"/>" +
      "<path d=\"M76,172 L76,104 L182,104 L182,82\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\" marker-end=\"url(#lcArrOk)\"/>" +
      // onStop -> onDestroy
      "<path d=\"M210,154 L210,208 L294,208\" fill=\"none\" stroke=\"var(--bad)\" stroke-width=\"1.5\" marker-end=\"url(#lcArr)\"/>" +
      // Small labels
      "<text x=\"352\" y=\"101\" font-size=\"9\" fill=\"var(--ok)\">Quay lại</text>" +
      "<text x=\"102\" y=\"98\" font-size=\"9\" fill=\"var(--ok)\">Hiện lại</text>" +
      "<text x=\"244\" y=\"202\" font-size=\"9\" fill=\"var(--bad)\">Thoát / Xoay</text>";

    var nodes =
      node(20, 34, 110, 44, "onCreate()", "Khởi tạo UI", "start") +
      node(158, 34, 106, 44, "onStart()", "Nhìn thấy", "") +
      node(292, 34, 110, 44, "onResume()", "Nhận tương tác", "") +
      node(430, 34, 124, 44, "RUNNING", "Hoạt động", "run") +
      node(292, 114, 112, 40, "onPause()", "Mất focus", "") +
      node(156, 114, 108, 40, "onStop()", "Bị che khuất", "") +
      node(22, 172, 110, 40, "onRestart()", "Trước onStart", "") +
      node(296, 188, 124, 40, "onDestroy()", "Giải phóng", "end");

    var note = spec.note
      ? "<text x=\"288\" y=\"252\" text-anchor=\"middle\" font-size=\"10.8\" fill=\"var(--mute)\">" + esc(spec.note) + "</text>"
      : "";

    var svg =
      "<svg viewBox=\"0 0 576 266\" width=\"100%\" style=\"max-width:576px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      defs + arrows + nodes + note +
      "</svg>";
    return wrap(svg, spec.caption || "Sơ đồ vòng đời Activity trong Android");
  }

  // 3. Unidirectional Data Flow (UDF)
  function renderUdf(spec) {
    var defs =
      "<defs>" +
      "<marker id=\"udfBlue\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6.5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--acc)\"/></marker>" +
      "<marker id=\"udfOk\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6.5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--ok)\"/></marker>" +
      "</defs>";
    var svg =
      "<svg viewBox=\"0 0 520 210\" width=\"100%\" style=\"max-width:520px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      defs +
      // Top box: ViewModel
      "<rect x=\"145\" y=\"20\" width=\"230\" height=\"58\" rx=\"10\" fill=\"var(--acc-l)\" stroke=\"var(--acc)\" stroke-width=\"1.8\"/>" +
      "<text x=\"260\" y=\"45\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--acc)\">ViewModel / State Holder</text>" +
      "<text x=\"260\" y=\"64\" text-anchor=\"middle\" font-size=\"10.8\" fill=\"var(--mute)\">StateFlow&lt;UiState&gt; · Business Logic</text>" +
      // Bottom box: UI
      "<rect x=\"145\" y=\"132\" width=\"230\" height=\"58\" rx=\"10\" fill=\"var(--ok-l)\" stroke=\"var(--ok)\" stroke-width=\"1.8\"/>" +
      "<text x=\"260\" y=\"157\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"700\" fill=\"var(--ok)\">UI Layer (Composable / View)</text>" +
      "<text x=\"260\" y=\"176\" text-anchor=\"middle\" font-size=\"10.8\" fill=\"var(--mute)\">collectAsState() · Render &amp; User Input</text>" +
      // State down (left)
      "<path d=\"M185,78 L185,129\" fill=\"none\" stroke=\"var(--acc)\" stroke-width=\"2.4\" marker-end=\"url(#udfBlue)\"/>" +
      "<rect x=\"22\" y=\"88\" width=\"145\" height=\"34\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--line)\"/>" +
      "<text x=\"94\" y=\"103\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--acc)\">State chảy XUỐNG</text>" +
      "<text x=\"94\" y=\"116\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">(bất biến / immutable)</text>" +
      // Events up (right)
      "<path d=\"M335,132 L335,81\" fill=\"none\" stroke=\"var(--ok)\" stroke-width=\"2.4\" marker-end=\"url(#udfOk)\"/>" +
      "<rect x=\"353\" y=\"88\" width=\"145\" height=\"34\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--line)\"/>" +
      "<text x=\"425\" y=\"103\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ok)\">Event chảy LÊN</text>" +
      "<text x=\"425\" y=\"116\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">(click, gõ phím, cuộn)</text>" +
      "</svg>";
    return wrap(svg, spec.caption || "Luồng dữ liệu một chiều (Unidirectional Data Flow — UDF)");
  }

  // 4. RecyclerView architecture diagram
  function renderRecyclerView(spec) {
    var defs =
      "<defs>" +
      "<marker id=\"rvArr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"6.5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L0,6 L7,3 z\" fill=\"var(--svg-axis)\"/></marker>" +
      "</defs>";
    function box(x, y, w, h, title, sub1, sub2, fill, stroke, tc) {
      return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" rx=\"8\" fill=\"" + fill + "\" stroke=\"" + stroke + "\" stroke-width=\"1.5\"/>" +
        "<text x=\"" + (x + w / 2) + "\" y=\"" + (y + 21) + "\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"" + tc + "\">" + esc(title) + "</text>" +
        "<text x=\"" + (x + w / 2) + "\" y=\"" + (y + 38) + "\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">" + esc(sub1) + "</text>" +
        (sub2 ? "<text x=\"" + (x + w / 2) + "\" y=\"" + (y + 52) + "\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">" + esc(sub2) + "</text>" : "");
    }
    var svg =
      "<svg viewBox=\"0 0 580 198\" width=\"100%\" style=\"max-width:580px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      defs +
      box(16, 48, 108, 68, "Dataset", "List&lt;Item&gt;", "Dữ liệu nguồn", "var(--card)", "var(--line-strong)", "var(--ink)") +
      box(156, 30, 148, 104, "Adapter", "onCreateViewHolder()", "onBindViewHolder()", "var(--acc-l)", "var(--acc)", "var(--acc)") +
      "<text x=\"230\" y=\"100\" text-anchor=\"middle\" font-size=\"9.8\" fill=\"var(--mute)\">getItemCount()</text>" +
      "<text x=\"230\" y=\"118\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"var(--acc)\">Chuyển đổi dữ liệu → View</text>" +
      box(336, 22, 112, 62, "ViewHolder", "Giữ tham chiếu", "các View con", "var(--ok-l)", "var(--ok)", "var(--ok)") +
      box(336, 108, 112, 58, "RecycledPool", "Tái sử dụng", "item đã cuộn qua", "var(--warn-l)", "var(--warn)", "var(--warn)") +
      box(476, 48, 88, 68, "LayoutMgr", "Linear / Grid", "Staggered", "var(--card)", "var(--line-strong)", "var(--ink)") +
      "<line x1=\"124\" y1=\"82\" x2=\"154\" y2=\"82\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#rvArr)\"/>" +
      "<line x1=\"304\" y1=\"56\" x2=\"334\" y2=\"56\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#rvArr)\"/>" +
      "<line x1=\"392\" y1=\"84\" x2=\"392\" y2=\"106\" stroke=\"var(--svg-axis)\" stroke-width=\"1.4\" marker-end=\"url(#rvArr)\"/>" +
      "<line x1=\"448\" y1=\"60\" x2=\"474\" y2=\"72\" stroke=\"var(--svg-axis)\" stroke-width=\"1.6\" marker-end=\"url(#rvArr)\"/>" +
      "<line x1=\"304\" y1=\"130\" x2=\"334\" y2=\"130\" stroke=\"var(--svg-axis)\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\" marker-end=\"url(#rvArr)\"/>" +
      "<text x=\"290\" y=\"186\" text-anchor=\"middle\" font-size=\"10.4\" fill=\"var(--mute)\">Tương đương trong Jetpack Compose: LazyColumn / LazyRow / LazyVerticalGrid</text>" +
      "</svg>";
    return wrap(svg, spec.caption || "Kiến trúc hoạt động của RecyclerView trong Android");
  }

  return function (spec) {
    if (!spec || !spec.kind) return "";
    switch (spec.kind) {
      case "android_stack": return renderAndroidStack(spec);
      case "lifecycle": return renderLifecycle(spec);
      case "udf": return renderUdf(spec);
      case "recyclerview": return renderRecyclerView(spec);
      default: return "";
    }
  };
})();
