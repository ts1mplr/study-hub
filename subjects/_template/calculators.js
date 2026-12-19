// Optional calculator widget inside the slide-over Drawer.
window.STUDY_HUB_TEMPLATE_CALCS = function (containerEl) {
  containerEl.innerHTML = `
    <div class="calc-card">
      <h4>Đổi nhanh hệ cơ số (Decimal ↔ Binary / Hex)</h4>
      <div class="calc-grid">
        <div style="grid-column: 1 / -1">
          <label>Số nguyên không âm (hệ 10)</label>
          <input type="number" id="tplDecIn" min="0" step="1" value="42">
        </div>
      </div>
      <div class="calc-out" id="tplDecOut">—</div>
    </div>
  `;
  const inp = containerEl.querySelector("#tplDecIn");
  const out = containerEl.querySelector("#tplDecOut");
  function update() {
    const n = parseInt(inp.value, 10);
    if (!Number.isFinite(n) || n < 0) {
      out.textContent = "Nhập số nguyên ≥ 0.";
      return;
    }
    out.innerHTML = `Hệ 2 (Binary): <b>${n.toString(2)}</b><br>Hệ 16 (Hex): <b>0x${n.toString(16).toUpperCase()}</b>`;
  }
  inp.oninput = update;
  update();
};
