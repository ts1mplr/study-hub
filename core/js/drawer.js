window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Drawer = (function () {
  const MU = window.STUDY_HUB.MathUtils || {};
  const erfc = MU.erfc || function (x) {
    if (x < 0) return 2 - erfc(-x);
    const t = 1 / (1 + 0.3275911 * x);
    return (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-x * x);
  };
  const Q = MU.Q || function (x) { return 0.5 * erfc(x / Math.SQRT2); };
  const fmtSci = MU.fmtSci || function (v) {
    if (!Number.isFinite(v)) return "—";
    if (v === 0) return "0";
    if (Math.abs(v) >= 1e-3 && Math.abs(v) < 1e5) return v.toPrecision(5).replace(/\.?0+$/, "");
    return v.toExponential(4);
  };

  let activeSubject = null;
  let currentChapter = null;
  let activeTab = "formulas";
  let locked = false;
  let els = null;

  function renderMath(el) {
    if (activeSubject && activeSubject.features && activeSubject.features.katex === false) return;
    if (typeof window !== "undefined" && window.renderMathInElement && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function init() {
    els = {
      btn: document.getElementById("btnDrawer"),
      backdrop: document.getElementById("drawerBackdrop"),
      drawer: document.getElementById("mathDrawer"),
      title: document.getElementById("drawerTitle"),
      closeBtn: document.getElementById("drawerClose"),
      tabFormulas: document.getElementById("dTabFormulas"),
      tabCalc: document.getElementById("dTabCalc"),
      paneFormulas: document.getElementById("dPaneFormulas"),
      paneCalc: document.getElementById("dPaneCalc"),
      chSelect: document.getElementById("dFormulaCh"),
      formulaList: document.getElementById("dFormulaList")
    };
    if (!els.drawer) return;

    els.btn.onclick = toggle;
    els.closeBtn.onclick = close;
    els.backdrop.onclick = close;
    els.tabFormulas.onclick = () => switchTab("formulas");
    els.tabCalc.onclick = () => switchTab("calc");
    els.chSelect.onchange = () => {
      currentChapter = +els.chSelect.value;
      renderFormulas();
    };
  }

  function mountSubject(subject) {
    activeSubject = subject || null;
    close();
    if (!els || !subject) {
      if (els && els.btn) els.btn.classList.add("hidden");
      return;
    }

    const feat = subject.features || {};
    const hasFormulas = feat.formulas !== false && Object.keys((subject.data && subject.data.formulas) || {}).length > 0;
    const hasCalcs = !!feat.calculators && typeof subject.renderCalculators === "function";
    const showDrawer = feat.drawer !== false && (hasFormulas || hasCalcs);

    if (els.title) {
      els.title.textContent = hasCalcs
        ? `Công thức & Công cụ · ${subject.code}`
        : `Sổ tay công thức · ${subject.code}`;
    }
    if (els.btn) {
      els.btn.textContent = hasCalcs ? "📐 Công thức & Máy tính" : "📘 Sổ tay công thức";
      els.btn.classList.toggle("hidden", !showDrawer || locked);
    }

    els.tabFormulas.classList.toggle("hidden", !hasFormulas);
    els.tabCalc.classList.toggle("hidden", !hasCalcs);

    const chapters = subject.chapters || [];
    currentChapter = chapters.length ? chapters[0].num : 1;
    els.chSelect.innerHTML = chapters.map(c => {
      const sub = c.slide ? ` (${c.slide})` : "";
      return `<option value="${c.num}">${subject.chapterLabel || "Chương"} ${c.num}: ${c.short || c.title}${sub}</option>`;
    }).join("");
    els.chSelect.value = String(currentChapter);

    els.paneCalc.innerHTML = "";
    if (hasCalcs) {
      subject.renderCalculators(els.paneCalc, { erfc, Q, fmtSci, renderMath });
    }

    if (hasFormulas) switchTab("formulas");
    else if (hasCalcs) switchTab("calc");
    else els.formulaList.innerHTML = "";
  }

  function switchTab(name) {
    activeTab = name;
    if (!els) return;
    els.tabFormulas.classList.toggle("on", name === "formulas");
    els.tabCalc.classList.toggle("on", name === "calc");
    els.paneFormulas.classList.toggle("hidden", name !== "formulas");
    els.paneCalc.classList.toggle("hidden", name !== "calc");
    if (name === "formulas") renderFormulas();
  }

  function renderFormulas() {
    if (!els || !els.formulaList || !activeSubject) return;
    const formulasMap = (activeSubject.data && activeSubject.data.formulas) || {};
    els.chSelect.value = String(currentChapter);
    const items = formulasMap[currentChapter] || [];
    if (!items.length) {
      els.formulaList.innerHTML = `<div class="empty">Chưa có công thức cho phần này.</div>`;
      return;
    }
    els.formulaList.innerHTML = items.map(f => `
      <div class="formula-item">
        <div class="formula-name">${f.name}</div>
        <div class="formula-expr">${f.expr}</div>
        ${f.note ? `<div class="formula-note">${f.note}</div>` : ""}
      </div>
    `).join("");
    renderMath(els.formulaList);
  }

  function open() {
    if (locked || !els || !activeSubject) return;
    if (els.btn.classList.contains("hidden")) return;
    els.drawer.classList.add("open");
    els.backdrop.classList.add("open");
    if (activeTab === "formulas") renderFormulas();
  }

  function close() {
    if (!els) return;
    els.drawer.classList.remove("open");
    els.backdrop.classList.remove("open");
  }

  function toggle() {
    if (locked || !els) return;
    els.drawer.classList.contains("open") ? close() : open();
  }

  function setLocked(flag) {
    locked = !!flag;
    if (!els) return;
    if (!activeSubject) {
      els.btn.classList.add("hidden");
      close();
      return;
    }
    const feat = activeSubject.features || {};
    const hasFormulas = feat.formulas !== false && Object.keys((activeSubject.data && activeSubject.data.formulas) || {}).length > 0;
    const hasCalcs = !!feat.calculators && typeof activeSubject.renderCalculators === "function";
    const showDrawer = feat.drawer !== false && (hasFormulas || hasCalcs);
    els.btn.classList.toggle("hidden", locked || !showDrawer);
    if (locked) close();
  }

  function syncChapter(chNum) {
    if (!activeSubject || chNum === undefined || chNum === null) return;
    const exists = (activeSubject.chapters || []).some(c => c.num === chNum);
    if (!exists) return;
    currentChapter = chNum;
    if (els && els.drawer.classList.contains("open") && activeTab === "formulas") {
      renderFormulas();
    } else if (els && els.chSelect) {
      els.chSelect.value = String(chNum);
    }
  }

  return { init, mountSubject, open, close, toggle, setLocked, syncChapter, erfc, Q, fmtSci };
})();
