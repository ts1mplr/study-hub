window.STUDY_HUB_IT4593_CALCS = function (containerEl, helpers) {
  const erfc = helpers.erfc;
  const Q = helpers.Q;
  const fmtSci = helpers.fmtSci;

  containerEl.innerHTML = `
    <div class="calc-card">
      <h4>1. Quy đổi hai chiều dB ↔ Tuyến tính</h4>
      <div class="calc-grid">
        <div>
          <label>Giá trị dB (10·log₁₀x)</label>
          <input type="number" step="any" id="it4593CalcDb" placeholder="VD: 15">
        </div>
        <div>
          <label>Giá trị tuyến tính (x &gt; 0)</label>
          <input type="number" step="any" id="it4593CalcLin" placeholder="VD: 31.62">
        </div>
      </div>
      <div class="calc-out" id="it4593CalcDbOut">Nhập 1 ô để quy đổi tức thời.</div>
    </div>

    <div class="calc-card">
      <h4>2. Máy tính Shannon (C và B_min)</h4>
      <div class="calc-mode-row">
        <button type="button" class="pill on" id="it4593ShSnr">Từ B &amp; SNR</button>
        <button type="button" class="pill" id="it4593ShPn">Từ B, P &amp; N₀</button>
        <button type="button" class="pill" id="it4593ShBmin">Tìm B_min</button>
      </div>
      <div class="calc-grid" id="it4593ShInputs"></div>
      <div class="calc-out" id="it4593ShOut">—</div>
    </div>

    <div class="calc-card">
      <h4>3. Tra nhanh erfc(x), Q(x) &amp; BER</h4>
      <div class="calc-grid">
        <div>
          <label>Nhập theo</label>
          <select id="it4593QMode">
            <option value="ebn0">Eb/N0 (dB)</option>
            <option value="x">Đối số x trực tiếp</option>
          </select>
        </div>
        <div>
          <label id="it4593QValLabel">Eb/N0 (dB)</label>
          <input type="number" step="any" id="it4593QVal" value="10">
        </div>
        <div style="grid-column: 1 / -1">
          <label>Lược đồ điều chế (tính BER theo Eb/N0)</label>
          <select id="it4593QMod">
            <option value="2pam">2-PAM / 2-PSK (BPSK)</option>
            <option value="4psk">4-PSK (QPSK, Gray)</option>
            <option value="4pam">4-PAM (Gray)</option>
            <option value="8pam">8-PAM (Gray)</option>
            <option value="8psk">8-PSK (Gray)</option>
            <option value="16psk">16-PSK (Gray)</option>
          </select>
        </div>
      </div>
      <div class="calc-out" id="it4593QOut"></div>
    </div>
  `;

  // Widget 1: dB <-> Lin
  const dbIn = containerEl.querySelector("#it4593CalcDb");
  const linIn = containerEl.querySelector("#it4593CalcLin");
  const dbOut = containerEl.querySelector("#it4593CalcDbOut");
  dbIn.oninput = () => {
    const d = parseFloat(dbIn.value);
    if (!Number.isFinite(d)) { dbOut.textContent = "Nhập 1 ô để quy đổi tức thời."; return; }
    const x = Math.pow(10, d / 10);
    linIn.value = x.toPrecision(5);
    dbOut.innerHTML = `${d} dB = <b>${fmtSci(x)}</b> (tuyến tính)`;
  };
  linIn.oninput = () => {
    const x = parseFloat(linIn.value);
    if (!Number.isFinite(x) || x <= 0) { dbOut.textContent = "Giá trị tuyến tính phải > 0."; return; }
    const d = 10 * Math.log10(x);
    dbIn.value = d.toFixed(4);
    dbOut.innerHTML = `${fmtSci(x)} (tuyến tính) = <b>${d.toFixed(4)} dB</b>`;
  };

  // Widget 2: Shannon
  let shMode = "snr";
  const shInputs = containerEl.querySelector("#it4593ShInputs");
  const shOut = containerEl.querySelector("#it4593ShOut");
  const btnSnr = containerEl.querySelector("#it4593ShSnr");
  const btnPn = containerEl.querySelector("#it4593ShPn");
  const btnBmin = containerEl.querySelector("#it4593ShBmin");

  function setShMode(m) {
    shMode = m;
    btnSnr.classList.toggle("on", m === "snr");
    btnPn.classList.toggle("on", m === "pn");
    btnBmin.classList.toggle("on", m === "bmin");
    if (m === "snr") {
      shInputs.innerHTML = `
        <div><label>Băng thông B (MHz)</label><input type="number" step="any" id="shB" value="20"></div>
        <div><label>SNR</label><input type="number" step="any" id="shSnr" value="15"></div>
        <div style="grid-column:1/-1"><label>Đơn vị SNR</label>
          <select id="shUnit"><option value="db">dB</option><option value="lin">Tuyến tính</option></select>
        </div>`;
    } else if (m === "pn") {
      shInputs.innerHTML = `
        <div><label>Băng thông B (MHz)</label><input type="number" step="any" id="shB" value="10"></div>
        <div><label>Công suất P (W)</label><input type="number" step="any" id="shP" value="1e-6"></div>
        <div style="grid-column:1/-1"><label>Mật độ nhiễu N₀ (W/Hz)</label><input type="number" step="any" id="shN0" value="1e-14"></div>`;
    } else {
      shInputs.innerHTML = `
        <div><label>Tốc độ cần đạt R (Mbps)</label><input type="number" step="any" id="shR" value="30"></div>
        <div><label>SNR (dB)</label><input type="number" step="any" id="shSnr" value="10"></div>`;
    }
    shInputs.querySelectorAll("input, select").forEach(el => el.oninput = calcSh);
    calcSh();
  }

  function calcSh() {
    if (shMode === "snr") {
      const B = parseFloat(shInputs.querySelector("#shB").value);
      const raw = parseFloat(shInputs.querySelector("#shSnr").value);
      const u = shInputs.querySelector("#shUnit").value;
      if (!Number.isFinite(B) || B <= 0 || !Number.isFinite(raw)) { shOut.textContent = "Nhập giá trị hợp lệ."; return; }
      const snr = u === "db" ? Math.pow(10, raw / 10) : raw;
      if (snr < 0) { shOut.textContent = "SNR tuyến tính phải ≥ 0."; return; }
      const C = B * Math.log2(1 + snr);
      shOut.innerHTML = `SNR (tuyến tính) = <b>${fmtSci(snr)}</b><br>Dung lượng Shannon: <b>C = ${C.toFixed(3)} Mbps</b>`;
    } else if (shMode === "pn") {
      const B = parseFloat(shInputs.querySelector("#shB").value);
      const P = parseFloat(shInputs.querySelector("#shP").value);
      const N0 = parseFloat(shInputs.querySelector("#shN0").value);
      if (![B, P, N0].every(Number.isFinite) || B <= 0 || N0 <= 0 || P < 0) { shOut.textContent = "Nhập B, N₀ > 0 và P ≥ 0."; return; }
      const snr = P / (N0 * B * 1e6);
      const C = B * Math.log2(1 + snr);
      shOut.innerHTML = `SNR = P/(N₀B) = <b>${fmtSci(snr)}</b> (${(10 * Math.log10(Math.max(snr, 1e-30))).toFixed(2)} dB)<br>Dung lượng Shannon: <b>C = ${C.toFixed(3)} Mbps</b>`;
    } else {
      const R = parseFloat(shInputs.querySelector("#shR").value);
      const db = parseFloat(shInputs.querySelector("#shSnr").value);
      if (!Number.isFinite(R) || R <= 0 || !Number.isFinite(db)) { shOut.textContent = "Nhập R > 0 và SNR (dB)."; return; }
      const snr = Math.pow(10, db / 10);
      const Bmin = R / Math.log2(1 + snr);
      shOut.innerHTML = `SNR (tuyến tính) = <b>${fmtSci(snr)}</b><br>Băng thông tối thiểu: <b>B_min = ${Bmin.toFixed(3)} MHz</b>`;
    }
  }
  btnSnr.onclick = () => setShMode("snr");
  btnPn.onclick = () => setShMode("pn");
  btnBmin.onclick = () => setShMode("bmin");
  setShMode("snr");

  // Widget 3: erfc / Q / BER
  const qMode = containerEl.querySelector("#it4593QMode");
  const qVal = containerEl.querySelector("#it4593QVal");
  const qValLabel = containerEl.querySelector("#it4593QValLabel");
  const qMod = containerEl.querySelector("#it4593QMod");
  const qOut = containerEl.querySelector("#it4593QOut");

  function calcQ() {
    const mode = qMode.value;
    const v = parseFloat(qVal.value);
    const mod = qMod.value;
    qValLabel.textContent = mode === "ebn0" ? "Eb/N0 (dB)" : "Đối số x";
    if (!Number.isFinite(v)) { qOut.textContent = "Nhập số hợp lệ."; return; }
    if (mode === "x") {
      qOut.innerHTML = `erfc(${v}) = <b>${fmtSci(erfc(v))}</b><br>Q(${v}) = <b>${fmtSci(Q(v))}</b>`;
      return;
    }
    const g = Math.pow(10, v / 10);
    let ber = 0, label = "";
    if (mod === "2pam" || mod === "4psk") {
      ber = Q(Math.sqrt(2 * g));
      label = mod === "2pam" ? "2-PAM / 2-PSK" : "4-PSK (Gray)";
    } else if (mod === "4pam") {
      const ser = (2 * (4 - 1) / 4) * Q(Math.sqrt((6 * 2 / 15) * g));
      ber = ser / 2;
      label = "4-PAM (Gray)";
    } else if (mod === "8pam") {
      const ser = (2 * (8 - 1) / 8) * Q(Math.sqrt((6 * 3 / 63) * g));
      ber = ser / 3;
      label = "8-PAM (Gray)";
    } else if (mod === "8psk") {
      const ser = 2 * Q(Math.sqrt(2 * 3 * g) * Math.sin(Math.PI / 8));
      ber = ser / 3;
      label = "8-PSK (Gray, xấp xỉ)";
    } else if (mod === "16psk") {
      const ser = 2 * Q(Math.sqrt(2 * 4 * g) * Math.sin(Math.PI / 16));
      ber = ser / 4;
      label = "16-PSK (Gray, xấp xỉ)";
    }
    const sq = Math.sqrt(g);
    qOut.innerHTML = `Eb/N0 = <b>${fmtSci(g)}</b> (tuyến tính)<br>erfc(√(Eb/N0)) = <b>${fmtSci(erfc(sq))}</b><br>Q(√(2Eb/N0)) = <b>${fmtSci(Q(Math.sqrt(2 * g)))}</b><br>BER ${label} ≈ <b>${fmtSci(ber)}</b>`;
  }
  qMode.onchange = calcQ;
  qVal.oninput = calcQ;
  qMod.onchange = calcQ;
  calcQ();
};
