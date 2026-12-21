window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Shared = window.STUDY_HUB.Shared || {};
window.STUDY_HUB.Shared.SignalSVG = (function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function colorOf(name) {
    const map = {
      primary: "var(--acc)",
      ok: "var(--ok)",
      bad: "var(--bad)",
      warn: "var(--flag)",
      ms: "var(--ms)",
      gen: "var(--gen)",
      mute: "var(--mute)"
    };
    return map[name] || name || "var(--acc)";
  }

  function wrap(svgInner, w, h, caption) {
    const cap = caption ? `<div class="svg-caption">${esc(caption)}</div>` : "";
    return `<div class="svg-box"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img">${svgInner}</svg>${cap}</div>`;
  }

  function arrowDef(id, color) {
    return `<marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="${color}"/></marker>`;
  }

  // 1) Line coding waveforms
  function renderWaveform(spec) {
    const bits = String(spec.bits || "10110").replace(/[^01]/g, "") || "10110";
    const mode = spec.mode || "bipolar_nrz";
    const n = bits.length;
    const W = 560, H = 200;
    const ml = 54, mr = 24, mt = 34, mb = 34;
    const pw = W - ml - mr;
    const ph = H - mt - mb;
    const bw = pw / n;
    const isUnipolar = mode === "unipolar_nrz" || mode === "unipolar_rz";
    const yTop = mt + 14;
    const yBot = mt + ph - 14;
    const yZero = isUnipolar ? yBot : (yTop + yBot) / 2;
    const yPos = yTop;
    const yNeg = yBot;
    const yOf = lvl => (lvl > 0 ? yPos : (lvl < 0 ? yNeg : yZero));

    let amiSign = 1;
    const segments = [];
    for (let i = 0; i < n; i++) {
      const b = bits[i];
      const x0 = ml + i * bw;
      const xm = x0 + bw / 2;
      const x1 = x0 + bw;
      if (mode === "unipolar_nrz") {
        const y = yOf(b === "1" ? 1 : 0);
        segments.push([x0, y], [x1, y]);
      } else if (mode === "bipolar_nrz") {
        const y = yOf(b === "1" ? 1 : -1);
        segments.push([x0, y], [x1, y]);
      } else if (mode === "unipolar_rz") {
        const y = yOf(b === "1" ? 1 : 0);
        segments.push([x0, y], [xm, y], [xm, yZero], [x1, yZero]);
      } else if (mode === "bipolar_rz") {
        const y = yOf(b === "1" ? 1 : -1);
        segments.push([x0, y], [xm, y], [xm, yZero], [x1, yZero]);
      } else if (mode === "manchester") {
        // IEEE/standard convention: 1 -> high-to-low, 0 -> low-to-high
        const yA = yOf(b === "1" ? 1 : -1);
        const yB = yOf(b === "1" ? -1 : 1);
        segments.push([x0, yA], [xm, yA], [xm, yB], [x1, yB]);
      } else if (mode === "ami") {
        const lvl = b === "1" ? amiSign : 0;
        if (b === "1") amiSign *= -1;
        const y = yOf(lvl);
        segments.push([x0, y], [x1, y]);
      } else {
        const y = yOf(b === "1" ? 1 : -1);
        segments.push([x0, y], [x1, y]);
      }
    }

    const ptsStr = segments.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
    let out = `<defs>${arrowDef("wfArr", "var(--svg-axis)")}</defs>`;

    // Grid & bit headers
    for (let i = 0; i <= n; i++) {
      const x = ml + i * bw;
      out += `<line x1="${x}" y1="${mt}" x2="${x}" y2="${mt + ph}" stroke="var(--svg-grid)" stroke-dasharray="${i === 0 ? "" : "4 3"}" stroke-width="1"/>`;
      if (i < n) {
        out += `<text x="${x + bw / 2}" y="${mt - 10}" text-anchor="middle" fill="var(--ink)" font-size="14" font-weight="700">${bits[i]}</text>`;
        out += `<text x="${x + bw}" y="${H - 12}" text-anchor="middle" fill="var(--svg-text)" font-size="11">${i + 1}T</text>`;
      }
    }
    out += `<text x="${ml}" y="${H - 12}" text-anchor="middle" fill="var(--svg-text)" font-size="11">0</text>`;
    out += `<text x="${W - 10}" y="${yZero + 4}" text-anchor="end" fill="var(--svg-text)" font-size="12" font-style="italic">t</text>`;

    // Axes
    out += `<line x1="${ml}" y1="${yZero}" x2="${W - 16}" y2="${yZero}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#wfArr)"/>`;
    out += `<line x1="${ml}" y1="${mt + ph + 4}" x2="${ml}" y2="${mt - 2}" stroke="var(--svg-axis)" stroke-width="1.5"/>`;

    // Y labels
    out += `<text x="${ml - 8}" y="${yPos + 4}" text-anchor="end" fill="var(--svg-text)" font-size="12">+A</text>`;
    out += `<text x="${ml - 8}" y="${yZero + 4}" text-anchor="end" fill="var(--svg-text)" font-size="12">0</text>`;
    if (!isUnipolar) {
      out += `<text x="${ml - 8}" y="${yNeg + 4}" text-anchor="end" fill="var(--svg-text)" font-size="12">-A</text>`;
    }

    // Waveform path
    out += `<polyline points="${ptsStr}" fill="none" stroke="var(--acc)" stroke-width="2.8" stroke-linejoin="round"/>`;
    return wrap(out, W, H, spec.caption);
  }

  // 2) Signal transform piecewise-linear plot
  function renderTransform(spec) {
    const W = 520, H = 230;
    const ml = 46, mr = 28, mt = 24, mb = 38;
    const pw = W - ml - mr;
    const ph = H - mt - mb;
    const xMin = typeof spec.xMin === "number" ? spec.xMin : -3;
    const xMax = typeof spec.xMax === "number" ? spec.xMax : 3;
    const yMin = typeof spec.yMin === "number" ? spec.yMin : -1;
    const yMax = typeof spec.yMax === "number" ? spec.yMax : 2;
    const sx = x => ml + ((x - xMin) / (xMax - xMin)) * pw;
    const sy = y => mt + ((yMax - y) / (yMax - yMin)) * ph;

    let out = `<defs>${arrowDef("trArr", "var(--svg-axis)")}</defs>`;
    // Grid lines
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
      const px = sx(x);
      out += `<line x1="${px}" y1="${mt}" x2="${px}" y2="${mt + ph}" stroke="var(--svg-grid)" stroke-width="1"/>`;
      out += `<text x="${px}" y="${Math.min(H - 12, sy(0) + 16)}" text-anchor="middle" fill="var(--svg-text)" font-size="11">${x}</text>`;
    }
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
      const py = sy(y);
      out += `<line x1="${ml}" y1="${py}" x2="${ml + pw}" y2="${py}" stroke="var(--svg-grid)" stroke-width="1"/>`;
      if (y !== 0) {
        out += `<text x="${Math.max(12, sx(0) - 8)}" y="${py + 4}" text-anchor="end" fill="var(--svg-text)" font-size="11">${y}</text>`;
      }
    }

    // Axes
    const y0 = Math.max(mt, Math.min(mt + ph, sy(0)));
    const x0 = Math.max(ml, Math.min(ml + pw, sx(0)));
    out += `<line x1="${ml}" y1="${y0}" x2="${W - 14}" y2="${y0}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#trArr)"/>`;
    out += `<line x1="${x0}" y1="${mt + ph}" x2="${x0}" y2="${mt - 8}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#trArr)"/>`;
    out += `<text x="${W - 10}" y="${y0 - 6}" text-anchor="end" fill="var(--ink)" font-size="12" font-style="italic">t</text>`;
    out += `<text x="${x0 + 8}" y="${mt - 2}" fill="var(--ink)" font-size="12">${esc(spec.title || "g(t)")}</text>`;

    // Series
    (spec.series || []).forEach((s, idx) => {
      const col = colorOf(s.color || (idx === 0 ? "primary" : "bad"));
      const pts = (s.points || []).map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");
      const dash = s.dashed ? `stroke-dasharray="6 4"` : "";
      out += `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2.6" ${dash} stroke-linejoin="round"/>`;
      if (s.label && (spec.series || []).length > 1) {
        out += `<text x="${W - mr}" y="${mt + 14 + idx * 16}" text-anchor="end" fill="${col}" font-size="12" font-weight="600">${esc(s.label)}</text>`;
      }
    });

    return wrap(out, W, H, spec.caption);
  }

  // 3) 1D / 2D Constellation + Voronoi + received vector
  function renderConstellation(spec) {
    const dim = spec.dim || 2;
    const pts = spec.points || [];
    const xRange = spec.xRange || [-2, 2];
    const yRange = spec.yRange || [-2, 2];

    if (dim === 1) {
      const W = 500, H = 140;
      const ml = 34, mr = 34, cy = 72;
      const sx = x => ml + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (W - ml - mr);
      let out = `<defs>${arrowDef("c1Arr", "var(--svg-axis)")}</defs>`;
      out += `<line x1="${ml}" y1="${cy}" x2="${W - mr + 12}" y2="${cy}" stroke="var(--svg-axis)" stroke-width="1.6" marker-end="url(#c1Arr)"/>`;
      out += `<text x="${W - 12}" y="${cy + 4}" fill="var(--ink)" font-size="12" font-style="italic">φ₁</text>`;

      // Midpoint Voronoi boundaries
      const sorted = pts.slice().sort((a, b) => a.x - b.x);
      for (let i = 0; i < sorted.length - 1; i++) {
        const xm = sx((sorted[i].x + sorted[i + 1].x) / 2);
        out += `<line x1="${xm}" y1="${cy - 34}" x2="${xm}" y2="${cy + 34}" stroke="var(--mute)" stroke-width="1.3" stroke-dasharray="5 4"/>`;
      }
      pts.forEach(p => {
        const px = sx(p.x);
        out += `<circle cx="${px}" cy="${cy}" r="6" fill="var(--acc)" stroke="var(--card)" stroke-width="1.5"/>`;
        out += `<text x="${px}" y="${cy - 14}" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="600">${esc(p.label || "")}</text>`;
      });
      if (spec.rx) {
        const rx = sx(spec.rx.x);
        out += `<line x1="${rx - 5}" y1="${cy - 5}" x2="${rx + 5}" y2="${cy + 5}" stroke="var(--bad)" stroke-width="2.4"/>`;
        out += `<line x1="${rx + 5}" y1="${cy - 5}" x2="${rx - 5}" y2="${cy + 5}" stroke="var(--bad)" stroke-width="2.4"/>`;
        out += `<text x="${rx}" y="${cy + 26}" text-anchor="middle" fill="var(--bad)" font-size="12" font-weight="700">${esc(spec.rx.label || "ρ")}</text>`;
      }
      return wrap(out, W, H, spec.caption);
    }

    // 2D constellation
    const W = 360, H = 320;
    const pad = 42;
    const pw = W - 2 * pad, ph = H - 2 * pad;
    const sx = x => pad + ((x - xRange[0]) / (xRange[1] - xRange[0])) * pw;
    const sy = y => pad + ((yRange[1] - y) / (yRange[1] - yRange[0])) * ph;
    const x0 = sx(0), y0 = sy(0);

    let out = `<defs>${arrowDef("c2Arr", "var(--svg-axis)")}</defs>`;
    // Subtle grid
    for (let x = Math.ceil(xRange[0]); x <= Math.floor(xRange[1]); x++) {
      out += `<line x1="${sx(x)}" y1="${pad}" x2="${sx(x)}" y2="${H - pad}" stroke="var(--svg-grid)" stroke-width="1"/>`;
      if (x !== 0) out += `<text x="${sx(x)}" y="${y0 + 14}" text-anchor="middle" fill="var(--svg-text)" font-size="10.5">${x}</text>`;
    }
    for (let y = Math.ceil(yRange[0]); y <= Math.floor(yRange[1]); y++) {
      out += `<line x1="${pad}" y1="${sy(y)}" x2="${W - pad}" y2="${sy(y)}" stroke="var(--svg-grid)" stroke-width="1"/>`;
      if (y !== 0) out += `<text x="${x0 - 8}" y="${sy(y) + 4}" text-anchor="end" fill="var(--svg-text)" font-size="10.5">${y}</text>`;
    }

    // Unit/constellation circle if all points have equal radius
    if (pts.length >= 3) {
      const r0 = Math.hypot(pts[0].x, pts[0].y);
      const sameR = r0 > 0 && pts.every(p => Math.abs(Math.hypot(p.x, p.y) - r0) < 0.05);
      if (sameR) {
        const rx = (r0 / (xRange[1] - xRange[0])) * pw;
        const ry = (r0 / (yRange[1] - yRange[0])) * ph;
        out += `<ellipse cx="${x0}" cy="${y0}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="none" stroke="var(--line-strong)" stroke-dasharray="4 4" stroke-width="1.2"/>`;
      }
    }

    // Axes
    out += `<line x1="${pad - 8}" y1="${y0}" x2="${W - pad + 18}" y2="${y0}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#c2Arr)"/>`;
    out += `<line x1="${x0}" y1="${H - pad + 8}" x2="${x0}" y2="${pad - 18}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#c2Arr)"/>`;
    out += `<text x="${W - pad + 20}" y="${y0 + 4}" fill="var(--ink)" font-size="12" font-style="italic">φ₁</text>`;
    out += `<text x="${x0 + 8}" y="${pad - 14}" fill="var(--ink)" font-size="12" font-style="italic">φ₂</text>`;

    // Voronoi dashed boundaries
    if (spec.voronoi === "quadrants") {
      out += `<line x1="${pad}" y1="${y0}" x2="${W - pad}" y2="${y0}" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.7"/>`;
      out += `<line x1="${x0}" y1="${pad}" x2="${x0}" y2="${H - pad}" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="5 4" opacity="0.7"/>`;
    }
    (spec.boundaries || []).forEach(b => {
      out += `<line x1="${sx(b[0])}" y1="${sy(b[1])}" x2="${sx(b[2])}" y2="${sy(b[3])}" stroke="var(--ok)" stroke-width="1.3" stroke-dasharray="5 4"/>`;
    });

    // Connector from rx to nearest constellation point (suppressed when showNearest === false to avoid spoiling ML answers)
    if (spec.rx && spec.showNearest !== false && pts.length > 0) {
      let best = pts[0], bd = Infinity;
      pts.forEach(p => {
        const d = Math.hypot(p.x - spec.rx.x, p.y - spec.rx.y);
        if (d < bd) { bd = d; best = p; }
      });
      out += `<line x1="${sx(spec.rx.x)}" y1="${sy(spec.rx.y)}" x2="${sx(best.x)}" y2="${sy(best.y)}" stroke="var(--bad)" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.75"/>`;
    }

    // Points
    pts.forEach(p => {
      const px = sx(p.x), py = sy(p.y);
      const dy = p.y >= 0 ? -12 : 18;
      out += `<circle cx="${px}" cy="${py}" r="6" fill="var(--acc)" stroke="var(--card)" stroke-width="1.6"/>`;
      if (p.label) {
        out += `<text x="${px}" y="${py + dy}" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="600">${esc(p.label)}</text>`;
      }
    });

    // Received vector rx
    if (spec.rx) {
      const rx = sx(spec.rx.x), ry = sy(spec.rx.y);
      out += `<line x1="${rx - 5}" y1="${ry - 5}" x2="${rx + 5}" y2="${ry + 5}" stroke="var(--bad)" stroke-width="2.4"/>`;
      out += `<line x1="${rx + 5}" y1="${ry - 5}" x2="${rx - 5}" y2="${ry + 5}" stroke="var(--bad)" stroke-width="2.4"/>`;
      out += `<text x="${rx + 10}" y="${ry - 6}" fill="var(--bad)" font-size="12" font-weight="700">${esc(spec.rx.label || "ρ")}</text>`;
    }

    return wrap(out, W, H, spec.caption);
  }

  // 4) PSD & Filter frequency response plots (sinc2, ideal, rc)
  function renderPSD(spec) {
    const mode = spec.mode || "rc";
    const W = 540, H = 225;
    const ml = 46, mr = 28, mt = 24, mb = 40;
    const pw = W - ml - mr;
    const ph = H - mt - mb;
    const fMax = mode === "sinc2" ? 2.2 : 1.25;
    const sx = f => ml + ((f + fMax) / (2 * fMax)) * pw;
    const sy = v => mt + (1 - v) * ph;

    let out = `<defs>${arrowDef("psdArr", "var(--svg-axis)")}</defs>`;
    // Axes
    out += `<line x1="${ml}" y1="${sy(0)}" x2="${W - 14}" y2="${sy(0)}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#psdArr)"/>`;
    out += `<line x1="${sx(0)}" y1="${sy(0) + 4}" x2="${sx(0)}" y2="${mt - 10}" stroke="var(--svg-axis)" stroke-width="1.5" marker-end="url(#psdArr)"/>`;
    out += `<text x="${W - 10}" y="${sy(0) - 6}" text-anchor="end" fill="var(--ink)" font-size="12" font-style="italic">f</text>`;
    out += `<text x="${sx(0) + 8}" y="${mt - 4}" fill="var(--ink)" font-size="12">${mode === "sinc2" ? "S(f)/S(0)" : "H(f)/T"}</text>`;
    out += `<text x="${sx(0) - 6}" y="${sy(1) + 4}" text-anchor="end" fill="var(--svg-text)" font-size="11">1</text>`;

    const ticks = mode === "sinc2"
      ? [[-2, "-2/T"], [-1, "-1/T"], [1, "1/T"], [2, "2/T"]]
      : [[-1, "-1/T"], [-0.5, "-1/2T"], [0.5, "1/2T"], [1, "1/T"]];
    ticks.forEach(([val, lbl]) => {
      const px = sx(val);
      out += `<line x1="${px}" y1="${mt}" x2="${px}" y2="${sy(0)}" stroke="var(--svg-grid)" stroke-dasharray="4 3" stroke-width="1"/>`;
      out += `<text x="${px}" y="${sy(0) + 18}" text-anchor="middle" fill="var(--svg-text)" font-size="11">${lbl}</text>`;
    });

    const samples = 240;
    if (mode === "sinc2") {
      const pts = [];
      for (let i = 0; i <= samples; i++) {
        const f = -fMax + (2 * fMax * i) / samples;
        const v = Math.abs(f) < 1e-6 ? 1 : Math.pow(Math.sin(Math.PI * f) / (Math.PI * f), 2);
        pts.push(`${sx(f).toFixed(1)},${sy(v).toFixed(1)}`);
      }
      out += `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--acc)" stroke-width="2.6"/>`;
    } else if (mode === "ideal") {
      const pts = [
        `${sx(-fMax)},${sy(0)}`, `${sx(-0.5)},${sy(0)}`, `${sx(-0.5)},${sy(1)}`,
        `${sx(0.5)},${sy(1)}`, `${sx(0.5)},${sy(0)}`, `${sx(fMax)},${sy(0)}`
      ];
      out += `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--acc)" stroke-width="2.6"/>`;
    } else {
      const alphas = spec.alphas || [0, 0.5, 1];
      const colors = ["var(--mute)", "var(--acc)", "var(--bad)"];
      alphas.forEach((a, idx) => {
        const pts = [];
        for (let i = 0; i <= samples; i++) {
          const f = -fMax + (2 * fMax * i) / samples;
          const af = Math.abs(f);
          let v = 0;
          const f1 = (1 - a) / 2;
          const f2 = (1 + a) / 2;
          if (af <= f1) v = 1;
          else if (af <= f2 && a > 0) v = 0.5 * (1 + Math.cos((Math.PI / a) * (af - f1)));
          pts.push(`${sx(f).toFixed(1)},${sy(v).toFixed(1)}`);
        }
        const col = colors[idx % colors.length];
        const dash = a === 0 ? `stroke-dasharray="5 3"` : "";
        out += `<polyline points="${pts.join(" ")}" fill="none" stroke="${col}" stroke-width="${idx === 1 ? 2.8 : 2}" ${dash}/>`;
        out += `<text x="${W - mr}" y="${mt + 12 + idx * 15}" text-anchor="end" fill="${col}" font-size="11.5" font-weight="600">α = ${a}</text>`;
      });
    }

    return wrap(out, W, H, spec.caption);
  }

  // 5) Eye Diagram (illustrative 2T overlap trajectories + sampling line & noise margin)
  function renderEye(spec) {
    const W = 520, H = 220;
    const ml = 46, mr = 24, mt = 24, mb = 36;
    const pw = W - ml - mr;
    const ph = H - mt - mb;
    const sx = u => ml + u * pw; // u in [0, 2] -> 0..2T
    const sy = v => mt + ((1.5 - v) / 3) * ph; // v in [-1.5, 1.5]
    const tx = t => sx(t / 2);

    let out = `<defs>${arrowDef("eyeArr", "var(--svg-axis)")}</defs>`;
    // Grid / axes
    out += `<line x1="${ml}" y1="${sy(0)}" x2="${W - 14}" y2="${sy(0)}" stroke="var(--svg-axis)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
    out += `<line x1="${ml}" y1="${mt}" x2="${ml}" y2="${mt + ph}" stroke="var(--svg-axis)" stroke-width="1.4"/>`;
    out += `<text x="${ml - 8}" y="${sy(1) + 4}" text-anchor="end" fill="var(--svg-text)" font-size="11">+A</text>`;
    out += `<text x="${ml - 8}" y="${sy(0) + 4}" text-anchor="end" fill="var(--svg-text)" font-size="11">0</text>`;
    out += `<text x="${ml - 8}" y="${sy(-1) + 4}" text-anchor="end" fill="var(--svg-text)" font-size="11">-A</text>`;
    out += `<text x="${tx(0)}" y="${H - 12}" text-anchor="middle" fill="var(--svg-text)" font-size="11">0</text>`;
    out += `<text x="${tx(1)}" y="${H - 12}" text-anchor="middle" fill="var(--svg-text)" font-size="11">T</text>`;
    out += `<text x="${tx(2)}" y="${H - 12}" text-anchor="middle" fill="var(--svg-text)" font-size="11">2T</text>`;
    out += `<text x="${W - 10}" y="${sy(0) - 6}" text-anchor="end" fill="var(--ink)" font-size="11.5" font-style="italic">t</text>`;

    // Smooth trajectories (spread controls ISI closing)
    const isi = typeof spec.isi === "number" ? spec.isi : 0.14;
    const patterns = [
      [1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1],
      [-1, 1, 1], [-1, 1, -1], [-1, -1, 1], [-1, -1, -1]
    ];
    patterns.forEach((p, idx) => {
      const off = ((idx % 3) - 1) * isi;
      const y0 = p[0] + off * 0.5;
      const y1 = p[1] + off;
      const y2 = p[2] - off * 0.5;
      const d = `M ${tx(0).toFixed(1)} ${sy(y0).toFixed(1)} C ${tx(0.45).toFixed(1)} ${sy(y0).toFixed(1)}, ${tx(0.55).toFixed(1)} ${sy(y1).toFixed(1)}, ${tx(1).toFixed(1)} ${sy(y1).toFixed(1)} C ${tx(1.45).toFixed(1)} ${sy(y1).toFixed(1)}, ${tx(1.55).toFixed(1)} ${sy(y2).toFixed(1)}, ${tx(2).toFixed(1)} ${sy(y2).toFixed(1)}`;
      out += `<path d="${d}" fill="none" stroke="var(--acc)" stroke-width="1.9" opacity="0.68"/>`;
    });

    // Optimal sampling instant vertical dashed line at t = T
    if (!spec.hideLabels) {
      out += `<line x1="${tx(1)}" y1="${mt - 4}" x2="${tx(1)}" y2="${mt + ph + 2}" stroke="var(--ok)" stroke-width="1.8" stroke-dasharray="5 3"/>`;
      out += `<text x="${tx(1) + 6}" y="${mt + 10}" fill="var(--ok)" font-size="11" font-weight="700">Lấy mẫu tối ưu (t = T)</text>`;
    }

    // Vertical noise margin double-arrow indicator at t = T
    if (!spec.hideLabels) {
      const ymTop = sy(1 - isi);
      const ymBot = sy(-1 + isi);
      out += `<line x1="${tx(1) - 12}" y1="${ymTop}" x2="${tx(1) - 12}" y2="${ymBot}" stroke="var(--bad)" stroke-width="2"/>`;
      out += `<line x1="${tx(1) - 17}" y1="${ymTop}" x2="${tx(1) - 7}" y2="${ymTop}" stroke="var(--bad)" stroke-width="2"/>`;
      out += `<line x1="${tx(1) - 17}" y1="${ymBot}" x2="${tx(1) - 7}" y2="${ymBot}" stroke="var(--bad)" stroke-width="2"/>`;
      out += `<text x="${tx(1) - 20}" y="${(ymTop + ymBot) / 2 + 4}" text-anchor="end" fill="var(--bad)" font-size="10.5" font-weight="700">Độ mở mắt</text>`;
    }

    return wrap(out, W, H, spec.caption);
  }

  function render(spec) {
    if (!spec || typeof spec !== "object") return "";
    if (spec.kind === "waveform") return renderWaveform(spec);
    if (spec.kind === "transform") return renderTransform(spec);
    if (spec.kind === "constellation") return renderConstellation(spec);
    if (spec.kind === "psd") return renderPSD(spec);
    if (spec.kind === "eye") return renderEye(spec);
    return "";
  }

  return { render, renderWaveform, renderTransform, renderConstellation, renderPSD, renderEye };
})();

