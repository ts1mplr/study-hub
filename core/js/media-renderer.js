window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Media = (function () {
  function esc(s) {
    return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[c]));
  }

  function renderCode(spec) {
    const lang = spec.lang ? `<div class="code-head"><span>${esc(spec.lang)}</span>${spec.title ? `<span>${esc(spec.title)}</span>` : ""}</div>` : "";
    const cap = spec.caption ? `<div class="svg-caption">${esc(spec.caption)}</div>` : "";
    return `<div class="code-block">${lang}<pre><code>${esc(spec.code || "")}</code></pre></div>${cap}`;
  }

  function renderImage(spec) {
    const alt = esc(spec.alt || spec.caption || "Minh họa");
    const cap = spec.caption ? `<div class="svg-caption">${esc(spec.caption)}</div>` : "";
    const style = spec.maxWidth ? ` style="max-width:${esc(spec.maxWidth)}"` : "";
    return `<div class="visual-img-box"><img src="${esc(spec.src || "")}" alt="${alt}"${style}>${cap}</div>`;
  }

  function renderTable(spec) {
    const headers = Array.isArray(spec.headers) ? spec.headers : [];
    const rows = Array.isArray(spec.rows) ? spec.rows : [];
    const thead = headers.length
      ? `<thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>`
      : "";
    const tbody = `<tbody>${rows.map(r =>
      `<tr>${(Array.isArray(r) ? r : []).map(cell => `<td>${cell}</td>`).join("")}</tr>`
    ).join("")}</tbody>`;
    const cap = spec.caption ? `<div class="svg-caption">${esc(spec.caption)}</div>` : "";
    return `<div class="visual-table-wrap"><table class="cmp-table">${thead}${tbody}</table>${cap}</div>`;
  }

  function renderHtml(spec) {
    const cap = spec.caption ? `<div class="svg-caption">${esc(spec.caption)}</div>` : "";
    return `<div class="svg-box">${spec.html || ""}${cap}</div>`;
  }

  function render(spec, subject) {
    if (!spec) return "";
    // Let subject-specific plugin renderer handle custom diagrams first (e.g. IT4593 SVGs)
    if (subject && typeof subject.renderVisual === "function") {
      const custom = subject.renderVisual(spec);
      if (custom) return custom;
    }
    switch (spec.kind) {
      case "code": return renderCode(spec);
      case "image": return renderImage(spec);
      case "table": return renderTable(spec);
      case "html": return renderHtml(spec);
      default: return "";
    }
  }

  return { render, esc };
})();
