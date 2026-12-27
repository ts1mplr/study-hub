// Custom SVG renderer for IT4172 (Xử lý tín hiệu)
// ONLY renders faithful diagrams copied from original exam/lecture PDFs.
window.STUDY_HUB_IT4172_RENDERER = (function () {
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function wrap(svg, caption) {
    var cap = caption ? "<div class=\"svg-caption\">" + esc(caption) + "</div>" : "";
    return "<div class=\"svg-box\">" + svg + "</div>" + cap;
  }

  // Discrete-time stem plot for original textbook / exam figures
  function renderStem(spec) {
    var data = spec.points || []; // [[n, val], ...]
    if (!data.length) return "";
    var nMin = spec.nMin !== undefined ? spec.nMin : Math.min.apply(null, data.map(function (p) { return p[0]; })) - 1;
    var nMax = spec.nMax !== undefined ? spec.nMax : Math.max.apply(null, data.map(function (p) { return p[0]; })) + 1;
    var vMin = Math.min(0, Math.min.apply(null, data.map(function (p) { return p[1]; })));
    var vMax = Math.max(1, Math.max.apply(null, data.map(function (p) { return p[1]; })));
    var w = 440, h = 190, pl = 44, pr = 22, pt = 22, pb = 32;
    var pw = w - pl - pr, ph = h - pt - pb;
    function sx(n) { return pl + ((n - nMin) / Math.max(1, nMax - nMin)) * pw; }
    function sy(v) { return pt + ph - ((v - vMin) / Math.max(0.1, vMax - vMin)) * ph; }
    var y0 = sy(0);
    var body =
      "<line x1=\"" + pl + "\" y1=\"" + y0 + "\" x2=\"" + (w - pr) + "\" y2=\"" + y0 + "\" stroke=\"var(--svg-axis)\" stroke-width=\"1.4\"/>" +
      "<line x1=\"" + sx(0) + "\" y1=\"" + (pt - 6) + "\" x2=\"" + sx(0) + "\" y2=\"" + (h - pb) + "\" stroke=\"var(--svg-axis)\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/>";
    for (var n = Math.ceil(nMin); n <= Math.floor(nMax); n++) {
      var tx = sx(n);
      body += "<text x=\"" + tx + "\" y=\"" + (h - 10) + "\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--mute)\">" + n + "</text>";
    }
    for (var i = 0; i < data.length; i++) {
      var px = sx(data[i][0]), py = sy(data[i][1]);
      body +=
        "<line x1=\"" + px + "\" y1=\"" + y0 + "\" x2=\"" + px + "\" y2=\"" + py + "\" stroke=\"var(--acc)\" stroke-width=\"2\"/>" +
        "<circle cx=\"" + px + "\" cy=\"" + py + "\" r=\"4\" fill=\"var(--acc)\"/>" +
        "<text x=\"" + px + "\" y=\"" + (py - 8) + "\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"var(--ink)\">" + data[i][1] + "</text>";
    }
    var svg = "<svg viewBox=\"0 0 " + w + " " + h + "\" width=\"100%\" style=\"max-width:" + w + "px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" + body + "</svg>";
    return wrap(svg, spec.caption || "");
  }

  // Faithful block diagram for IT4172 CK 20211 Câu 1: (h1 -> h2) || h3 -> + -> h4
  function renderCk211B1(spec) {
    var svg =
      "<svg viewBox=\"0 0 560 164\" width=\"100%\" style=\"max-width:560px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      "<defs><marker id=\"dspArr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\"><path d=\"M0,0 L8,4 L0,8 Z\" fill=\"var(--ink)\"/></marker></defs>" +
      "<text x=\"16\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">x(n)</text>" +
      "<line x1=\"46\" y1=\"82\" x2=\"82\" y2=\"82\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<path d=\"M82,82 L82,36 L112,36\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<path d=\"M82,82 L82,128 L178,128\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<rect x=\"114\" y=\"14\" width=\"76\" height=\"44\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"152\" y=\"40\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">h₁(n)</text>" +
      "<line x1=\"190\" y1=\"36\" x2=\"226\" y2=\"36\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<rect x=\"228\" y=\"14\" width=\"76\" height=\"44\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"266\" y=\"40\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">h₂(n)</text>" +
      "<rect x=\"180\" y=\"106\" width=\"80\" height=\"44\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"220\" y=\"132\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">h₃(n)</text>" +
      "<path d=\"M304,36 L354,36 L354,65\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<path d=\"M260,128 L354,128 L354,99\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<circle cx=\"354\" cy=\"82\" r=\"15\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"354\" y=\"87\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"700\" fill=\"var(--ink)\">+</text>" +
      "<line x1=\"369\" y1=\"82\" x2=\"404\" y2=\"82\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<rect x=\"406\" y=\"60\" width=\"80\" height=\"44\" rx=\"6\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"446\" y=\"86\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"700\" fill=\"var(--ink)\">h₄(n)</text>" +
      "<line x1=\"486\" y1=\"82\" x2=\"518\" y2=\"82\" stroke=\"var(--ink)\" stroke-width=\"1.6\" marker-end=\"url(#dspArr)\"/>" +
      "<text x=\"524\" y=\"86\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">y(n)</text>" +
      "</svg>";
    return wrap(svg, spec.caption || "Sơ đồ khối hệ thống gốc (Đề CK 20211 · IT4172)");
  }

  return function (spec) {
    if (!spec || !spec.kind) return "";
    if (spec.kind === "stem") return renderStem(spec);
    if (spec.kind === "ck211_b1") return renderCk211B1(spec);
    if (spec.kind === "raw_svg") return wrap(spec.svg || "", spec.caption || "");
    return "";
  };
})();
