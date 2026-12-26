// Custom SVG renderer for IT3180 (Introduction to Software Engineering)
// ONLY reproduces diagrams that ACTUALLY appear in original HUST exam PDFs.
// Uses Study Hub CSS variables so diagrams adapt automatically to Light/Dark mode.
window.STUDY_HUB_IT3180_RENDERER = (function () {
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
      "<g stroke=\"var(--ink)\" stroke-width=\"1.7\" fill=\"none\">" +
      "<circle cx=\"" + x + "\" cy=\"" + (y - 22) + "\" r=\"8\" fill=\"var(--card)\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y - 14) + "\" x2=\"" + x + "\" y2=\"" + (y + 10) + "\"/>" +
      "<line x1=\"" + (x - 12) + "\" y1=\"" + (y - 5) + "\" x2=\"" + (x + 12) + "\" y2=\"" + (y - 5) + "\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y + 10) + "\" x2=\"" + (x - 10) + "\" y2=\"" + (y + 26) + "\"/>" +
      "<line x1=\"" + x + "\" y1=\"" + (y + 10) + "\" x2=\"" + (x + 10) + "\" y2=\"" + (y + 26) + "\"/>" +
      "</g>" +
      "<text x=\"" + x + "\" y=\"" + (y + 42) + "\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"var(--ink)\">" + esc(label) + "</text>"
    );
  }

  function usecase(cx, cy, rx, ry, label) {
    return (
      "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"var(--warn-l)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      "<text x=\"" + cx + "\" y=\"" + (cy + 4.5) + "\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"var(--ink)\">" + esc(label) + "</text>"
    );
  }

  function arrowDefs(prefix) {
    return (
      "<defs>" +
      "<marker id=\"" + prefix + "Gen\" markerWidth=\"11\" markerHeight=\"11\" refX=\"10\" refY=\"5.5\" orient=\"auto\">" +
      "<path d=\"M0,0 L10,5.5 L0,11 Z\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.4\"/>" +
      "</marker>" +
      "<marker id=\"" + prefix + "Open\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\">" +
      "<path d=\"M0,0 L8,4.5 L0,9\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
      "</marker>" +
      "</defs>"
    );
  }

  // Original diagram from Đề CK 20231 (in 20232 · 18/01/2024) Tự luận Q1
  function renderUcQ120231(spec) {
    var svg =
      "<svg viewBox=\"0 0 320 220\" width=\"100%\" style=\"max-width:320px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" +
      arrowDefs("q1231") +
      "<rect x=\"102\" y=\"16\" width=\"198\" height=\"188\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.6\"/>" +
      actor(52, 58, "X") +
      actor(52, 152, "Y") +
      usecase(202, 62, 54, 26, "A") +
      usecase(202, 154, 54, 26, "B") +
      "<line x1=\"68\" y1=\"58\" x2=\"148\" y2=\"58\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
      "<line x1=\"68\" y1=\"154\" x2=\"148\" y2=\"154\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
      "<line x1=\"52\" y1=\"122\" x2=\"52\" y2=\"104\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#q1231Gen)\"/>" +
      "<line x1=\"202\" y1=\"128\" x2=\"202\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\" marker-end=\"url(#q1231Gen)\"/>" +
      "</svg>";
    return wrap(svg, spec.caption || "Biểu đồ Use Case gốc (Q1 — Đề CK IT3180 ngày 18/01/2024)");
  }

  // Generic faithful UML Use Case diagram renderer for original past-exam figures
  // spec: { actors: [{x,y,label}], ucs: [{cx,cy,rx,ry,label}], lines: [{x1,y1,x2,y2,kind,label,lx,ly}], box: [x,y,w,h], w, h, caption }
  function renderUmlUc(spec) {
    var w = spec.w || 420;
    var h = spec.h || 230;
    var p = spec.prefix || "uml";
    var body = arrowDefs(p);
    if (spec.box) {
      var b = spec.box;
      body += "<rect x=\"" + b[0] + "\" y=\"" + b[1] + "\" width=\"" + b[2] + "\" height=\"" + b[3] + "\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>";
    }
    var lines = spec.lines || [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var dash = (ln.kind === "include" || ln.kind === "extend") ? " stroke-dasharray=\"5,4\"" : "";
      var marker = "";
      if (ln.kind === "gen") marker = " marker-end=\"url(#" + p + "Gen)\"";
      else if (ln.kind === "include" || ln.kind === "extend" || ln.kind === "nav") marker = " marker-end=\"url(#" + p + "Open)\"";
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
      body += usecase(u.cx, u.cy, u.rx || 36, u.ry || 20, u.label);
    }
    var acts = spec.actors || [];
    for (var k = 0; k < acts.length; k++) {
      var a = acts[k];
      body += actor(a.x, a.y, a.label);
    }
    var svg = "<svg viewBox=\"0 0 " + w + " " + h + "\" width=\"100%\" style=\"max-width:" + w + "px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" + body + "</svg>";
    return wrap(svg, spec.caption || "");
  }

  // Faithful AON / Pert network diagram (for original IT4082E Q28-Q30)
  function renderAonNetwork(spec) {
    var nodes = spec.nodes || [
      { id: "A", d: "10", x: 18, y: 78 },
      { id: "B", d: "7", x: 120, y: 20 },
      { id: "C", d: "5", x: 222, y: 20 },
      { id: "D", d: "14", x: 120, y: 78 },
      { id: "E", d: "2", x: 222, y: 78 },
      { id: "F", d: "7", x: 120, y: 136 },
      { id: "G", d: "6", x: 222, y: 136 },
      { id: "H", d: "8", x: 324, y: 78 }
    ];
    if (spec.overrides) {
      for (var i = 0; i < nodes.length; i++) {
        if (spec.overrides[nodes[i].id] !== undefined) nodes[i].d = String(spec.overrides[nodes[i].id]);
      }
    }
    var edges = [
      [74, 88, 118, 42], [74, 100, 118, 100], [74, 112, 118, 158],
      [176, 42, 220, 42], [250, 64, 250, 78],
      [176, 100, 220, 100], [278, 100, 322, 100],
      [176, 158, 220, 158], [250, 136, 250, 122],
      [278, 158, 322, 112]
    ];
    var body =
      "<defs><marker id=\"aonArr\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\">" +
      "<path d=\"M0,0 L7,4 L0,8 Z\" fill=\"var(--ink)\"/></marker></defs>";
    for (var e = 0; e < edges.length; e++) {
      var ed = edges[e];
      body += "<line x1=\"" + ed[0] + "\" y1=\"" + ed[1] + "\" x2=\"" + ed[2] + "\" y2=\"" + ed[3] + "\" stroke=\"var(--ink)\" stroke-width=\"1.4\" marker-end=\"url(#aonArr)\"/>";
    }
    for (var n = 0; n < nodes.length; n++) {
      var nd = nodes[n];
      body +=
        "<rect x=\"" + nd.x + "\" y=\"" + nd.y + "\" width=\"56\" height=\"44\" rx=\"3\" fill=\"var(--card)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/>" +
        "<text x=\"" + (nd.x + 20) + "\" y=\"" + (nd.y + 28) + "\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"700\" fill=\"var(--ink)\">" + esc(nd.id) + "</text>" +
        "<text x=\"" + (nd.x + 44) + "\" y=\"" + (nd.y + 15) + "\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"600\" fill=\"var(--acc)\">" + esc(nd.d) + "</text>";
    }
    var svg = "<svg viewBox=\"0 0 400 200\" width=\"100%\" style=\"max-width:400px;display:block;margin:0 auto;background:var(--svg-bg);border-radius:10px\" xmlns=\"http://www.w3.org/2000/svg\">" + body + "</svg>";
    return wrap(svg, spec.caption || "Biểu đồ mạng công việc gốc (thời lượng tính bằng ngày)");
  }

  return function (spec) {
    if (!spec || !spec.kind) return "";
    switch (spec.kind) {
      case "it3180_uc_q1_20231": return renderUcQ120231(spec);
      case "uml_uc": return renderUmlUc(spec);
      case "aon_network": return renderAonNetwork(spec);
      default: return "";
    }
  };
})();
