// Custom SVG renderer for IT3120 (OOAD — Phân tích & Thiết kế Hệ thống)
// ONLY renders faithful diagrams copied from original HUST exam/review PDFs.
window.STUDY_HUB_IT3120_RENDERER = (function () {
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function wrap(svg, caption) {
    var cap = caption ? "<div class=\"svg-caption\">" + esc(caption) + "</div>" : "";
    return "<div class=\"svg-box\">" + svg + "</div>" + cap;
  }

  function actor(x, y, label) {
    return (
      "<g stroke=\"var(--ink)\" stroke-width=\"1.6\" fill=\"none\">" +
      "<circle cx=\"" + x + "\" cy=\"" + (y - 20) + "\" r=\"7.5\" fill=\"var(--card)\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y - 12.5) + "\" x2=\"" + x + "\" y2=\"" + (y + 9) + "\"/>" +
      "<line x1=\"" + (x - 11) + "\" y1=\"" + (y - 4) + "\" x2=\"" + (x + 11) + "\" y2=\"" + (y - 4) + "\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y + 9) + "\" x2=\"" + (x - 9) + "\" y2=\"" + (y + 24) + "\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y + 9) + "\" x2=\"" + (x + 9) + "\" y2=\"" + (y + 24) + "\"/>" +
      "</g>" +
      "<text x=\"" + x + "\" y=\"" + (y + 39) + "\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"700\" fill=\"var(--ink)\">" + esc(label) + "</text>"
    );
  }

  function usecase(cx, cy, rx, ry, label) {
    return (
      "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
      "<text x=\"" + cx + "\" y=\"" + (cy + 4) + "\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">" + esc(label) + "</text>"
    );
  }

  function arrowDefs(p) {
    return (
      "<defs>" +
      "<marker id=\"" + p + "Gen\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"5\" orient=\"auto\">" +
      "<path d=\"M0,0 L10,5 L0,10 Z\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.3\"/>" +
      "</marker>" +
      "<marker id=\"" + p + "Open\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\">" +
      "<path d=\"M0,0 L8,4.5 L0,9\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/>" +
      "</marker>" +
      "</defs>"
    );
  }

  function renderUmlUc(spec) {
    var w = spec.w || 420;
    var h = spec.h || 230;
    var p = spec.prefix || "ooad";
    var body = arrowDefs(p);
    if (spec.box) {
      var b = spec.box;
      body += "<rect x=\"" + b[0] + "\" y=\"" + b[1] + "\" width=\"" + b[2] + "\" height=\"" + b[3] + "\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>";
    }
    var lines = spec.lines || [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var dash = (ln.kind === "include" || ln.kind === "extend" || ln.kind === "dep") ? " stroke-dasharray=\"5,4\"" : "";
      var marker = "";
      if (ln.kind === "gen") marker = " marker-end=\"url(#" + p + "Gen)\"";
      else if (ln.kind === "include" || ln.kind === "extend" || ln.kind === "nav" || ln.kind === "dep") marker = " marker-end=\"url(#" + p + "Open)\"";
      body += "<line x1=\"" + ln.x1 + "\" y1=\"" + ln.y1 + "\" x2=\"" + ln.x2 + "\" y2=\"" + ln.y2 + "\" stroke=\"var(--ink)\" stroke-width=\"1.5\"" + dash + marker + "/>";
      if (ln.label) {
        var lx = ln.lx !== undefined ? ln.lx : (ln.x1 + ln.x2) / 2;
        var ly = ln.ly !== undefined ? ln.ly : (ln.y1 + ln.y2) / 2 - 6;
        body += "<text x=\"" + lx + "\" y=\"" + ly + "\" text-anchor=\"middle\" font-size=\"10.5\" font-style=\"italic\" fill=\"var(--ink)\">" + esc(ln.label) + "</text>";
      }
    }
    var ucs = spec.ucs || [];
    for (var j = 0; j < ucs.length; j++) {
      var u = ucs[j];
      body += usecase(u.cx, u.cy, u.rx || 38, u.ry || 20, u.label);
    }
    var acts = spec.actors || [];
    for (var k = 0; k < acts.length; k++) {
      var a = acts[k];
      body += actor(a.x, a.y, a.label);
    }
    var svg = "<svg viewBox=\"0 0 " + w + " " + h + "\" width=\"100%\" style=\"max-width:" + w + "px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" + body + "</svg>";
    return wrap(svg, spec.caption || "");
  }

  return function (spec) {
    if (!spec || !spec.kind) return "";
    if (spec.kind === "uml_uc") return renderUmlUc(spec);
    return "";
  };
})();
