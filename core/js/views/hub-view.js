window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Hub = (function () {
  function renderHub(ctx) {
    const el = ctx.el;
    const state = ctx.state;
    const Registry = window.STUDY_HUB.Registry;
    const Store = window.STUDY_HUB.Store;
    const Media = window.STUDY_HUB.Media;

    const subjects = Registry.getSubjects();
    let totalQ = 0, totalGen = 0, totalDone = 0;
    const summaries = {};
    subjects.forEach(s => {
      const sum = Store.computeSubjectSummary(s);
      summaries[s.id] = sum;
      totalQ += sum.totalStatic;
      totalGen += sum.genCount;
      totalDone += sum.done;
    });

    el.hubSub.textContent = `${subjects.length} môn học · 100% offline · Tiến độ lưu tách biệt theo từng môn`;
    el.hubKpis.innerHTML = `
      <div class="hub-kpi"><b>${subjects.length}</b><span>môn học</span></div>
      <div class="hub-kpi"><b>${totalQ}</b><span>câu hỏi tĩnh</span></div>
      <div class="hub-kpi"><b>${totalGen}</b><span>bộ đổi số</span></div>
      <div class="hub-kpi"><b style="color:var(--ok)">${totalDone}</b><span>đã làm</span></div>
    `;

    // Semester & Category filter pills
    const semesters = [...new Set(subjects.map(s => s.semester).filter(Boolean))];
    const cats = [...new Set(subjects.map(s => s.category || "Tổng hợp"))];
    if (el.hubSearch && el.hubSearch.parentElement) {
      el.hubSearch.parentElement.classList.toggle("hidden", subjects.length < 2 && semesters.length < 2 && cats.length < 2);
    }

    if (el.hubCats) {
      let pillsHtml = "";
      if (semesters.length >= 2) {
        pillsHtml += ["all"].concat(semesters).map(sem =>
          `<button type="button" class="pill${state.hubSem === sem ? " on" : ""}" data-sem="${Media.esc(sem)}">${sem === "all" ? "Tất cả kỳ" : "Kỳ " + Media.esc(sem)}</button>`
        ).join("");
      }
      if (cats.length >= 2) {
        pillsHtml += ["all"].concat(cats).map(c =>
          `<button type="button" class="pill${state.hubCat === c ? " on" : ""}" data-cat="${Media.esc(c)}">${c === "all" ? "Tất cả nhóm" : Media.esc(c)}</button>`
        ).join("");
      }
      el.hubCats.innerHTML = pillsHtml;
      el.hubCats.querySelectorAll("[data-sem]").forEach(btn => {
        btn.onclick = () => {
          state.hubSem = btn.dataset.sem;
          ctx.renderHub();
        };
      });
      el.hubCats.querySelectorAll("[data-cat]").forEach(btn => {
        btn.onclick = () => {
          state.hubCat = btn.dataset.cat;
          ctx.renderHub();
        };
      });
    }

    const q = state.hubQuery.trim().toLowerCase();
    const filtered = subjects.filter(s => {
      if (state.hubSem !== "all" && (s.semester || "") !== state.hubSem) return false;
      if (state.hubCat !== "all" && (s.category || "Tổng hợp") !== state.hubCat) return false;
      if (!q) return true;
      const hay = `${s.code} ${s.name} ${s.subtitle} ${s.semester || ""} ${s.category}`.toLowerCase();
      return hay.includes(q);
    });

    const cardsHtml = filtered.map(s => {
      const sum = summaries[s.id];
      const chips = [
        s.semester ? `Kỳ ${s.semester}` : "",
        `${s.chapters.length} ${(s.chapterLabel || "chương").toLowerCase()}`,
        `${sum.totalStatic} câu`,
        sum.genCount ? `${sum.genCount} đổi số` : "",
        sum.fcTotal ? `${sum.fcTotal} thẻ` : "",
        sum.theoryTotal ? "lý thuyết" : ""
      ].filter(Boolean).map(t => `<span class="subj-chip">${Media.esc(t)}</span>`).join("");

      const accText = sum.done ? ` · Đúng ${sum.pctAcc}%` : "";
      return `
        <div class="subj-card" style="--sacc:${Media.esc(s.accent || "#1f5fd6")}">
          <div class="subj-card-top">
            <div class="subj-icon-wrap">${s.icon || "📘"}</div>
            <div class="subj-title-col">
              <div class="subj-badge">${Media.esc(s.code)} · ${Media.esc(s.category || "Tổng hợp")}</div>
              <h3>${Media.esc(s.name)}</h3>
              <div class="subj-sub">${Media.esc(s.subtitle || "")}</div>
            </div>
          </div>
          <div class="subj-chips">${chips}</div>
          <div class="subj-prog">
            <div class="subj-prog-row">
              <span>Tiến độ: <b>${sum.done}/${sum.totalStatic}</b> câu${accText}</span>
              <b>${sum.pctDone}%</b>
            </div>
            <div class="subj-prog-bar"><i style="width:${sum.pctDone}%"></i></div>
          </div>
          <div class="subj-actions">
            <button type="button" class="btn pri" data-open="${Media.esc(s.id)}">Vào học →</button>
            <button type="button" class="btn sm" title="Export tiến độ môn ${Media.esc(s.code)}" data-exp="${Media.esc(s.id)}">⬇ JSON</button>
          </div>
        </div>
      `;
    }).join("");

    const addCard = `
      <button type="button" class="subj-card-add" id="btnAddSubjCard">
        <span class="plus">+</span>
        <b>Thêm môn học mới</b>
        <span>Dựa theo mẫu chuẩn của IT4593 trong <code>subjects/_template/</code></span>
      </button>
    `;

    el.hubGrid.innerHTML = cardsHtml + addCard;
    el.hubGrid.querySelectorAll("[data-open]").forEach(btn => {
      btn.onclick = () => ctx.openSubject(btn.dataset.open, true);
    });
    el.hubGrid.querySelectorAll("[data-exp]").forEach(btn => {
      btn.onclick = ev => {
        ev.stopPropagation();
        const sid = btn.dataset.exp;
        ctx.downloadJson(Store.buildSubjectExport(sid), `${sid}-progress-${new Date().toISOString().slice(0, 10)}.json`);
      };
    });
    const addBtn = ctx.E("btnAddSubjCard");
    if (addBtn) addBtn.onclick = () => ctx.openAddSubjectModal();
  }

  return { renderHub };
})();
