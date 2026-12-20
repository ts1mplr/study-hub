window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Theory = (function () {
  function renderTheoryReader(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const E = ctx.E;
    const Drawer = window.STUDY_HUB.Drawer;
    const Media = window.STUDY_HUB.Media;

    const notes = (state.subject.data.theoryNotes) || [];
    const q = state.theoryQuery.trim().toLowerCase();
    const filtered = notes.filter(n => {
      if (!q) return true;
      const hay = `${n.title} ${n.slide || ""} ${n.summary || ""} ${(n.sections || []).map(s => (s.heading || "") + " " + (s.bodyHtml || "")).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
    const readCount = notes.filter(n => state.theoryRead[n.chapter]).length;
    const activeIdx = Math.max(0, notes.findIndex(n => n.chapter === state.theoryCh));
    const active = notes[activeIdx];
    if (!active) {
      el.theoryWrap.innerHTML = `<div class="card empty">Chưa có nội dung lý thuyết.</div>`;
      return;
    }
    Drawer.syncChapter(active.chapter);
    const isDone = !!state.theoryRead[active.chapter];
    const hasThQuiz = (state.subject.data.theoryQuiz || []).some(item => item.chapter === active.chapter);
    const navHtml = filtered.map(n => {
      const done = !!state.theoryRead[n.chapter];
      const on = n.chapter === active.chapter;
      return `<button type="button" class="theory-nav-btn${on ? " on" : ""}${done ? " done" : ""}" data-ch="${n.chapter}">
        <span class="th-num">${done ? "✓" : n.chapter}</span>
        <span class="theory-nav-txt">Ch.${n.chapter}: ${n.title}${n.slide ? `<span class="theory-nav-slide">${n.slide}</span>` : ""}</span>
      </button>`;
    }).join("") || `<div class="empty" style="padding:18px 8px;font-size:13px">Không tìm thấy chương khớp từ khóa.</div>`;

    const sections = active.sections || [];
    const secHtml = sections.map((s, idx) => {
      const visual = s.visual || s.svg;
      return `<div class="theory-sec" id="th-sec-${active.chapter}-${idx}">
        <h3>${s.heading}</h3>
        ${s.bodyHtml || ""}
        ${visual ? Media.render(visual, state.subject) : ""}
      </div>`;
    }).join("");

    const hasTraps = !!(active.examTraps && active.examTraps.length);
    const trapsHtml = hasTraps
      ? `<div class="theory-traps" id="th-traps-${active.chapter}"><h4>⚠ Lưu ý &amp; bẫy hay gặp khi thi (Ch.${active.chapter})</h4><ul>${active.examTraps.map(t => `<li>${t}</li>`).join("")}</ul></div>`
      : "";

    const tocHtml = sections.length >= 3
      ? `<div class="theory-toc" aria-label="Mục lục chương">
          <div class="theory-toc-lbl">Mục lục nhanh</div>
          <div class="theory-toc-list">
            ${sections.map((s, idx) => {
              const shortH = String(s.heading || "").replace(/<[^>]+>/g, "");
              return `<button type="button" class="theory-toc-chip" data-jump="th-sec-${active.chapter}-${idx}">${Media.esc(shortH)}</button>`;
            }).join("")}
            ${hasTraps ? `<button type="button" class="theory-toc-chip warn" data-jump="th-traps-${active.chapter}">⚠ Lưu ý thi</button>` : ""}
          </div>
        </div>`
      : "";

    el.theoryWrap.innerHTML = `
      <aside>
        <h3>Tiến độ đọc lý thuyết <span>${readCount}/${notes.length}</span></h3>
        <div class="bar" style="margin-top:4px;margin-bottom:12px"><i style="width:${notes.length ? (100 * readCount) / notes.length : 0}%;background:var(--ok)"></i></div>
        <input type="text" class="theory-search" id="theorySearch" placeholder="Tìm nhanh khái niệm, công thức…" value="${state.theoryQuery.replace(/"/g, "&quot;")}">
        <div class="theory-nav">${navHtml}</div>
      </aside>
      <main>
        <div class="card">
          <div class="theory-head">
            <div>
              <div class="meta" style="margin-bottom:6px">
                <span class="tag t-ch">${state.subject.chapterLabel || "Chương"} ${active.chapter}${active.slide ? ` · ${active.slide}` : ""}</span>
                <span class="tag">${state.subject.code}</span>
                ${isDone ? `<span class="fc-badge known">✓ Đã học</span>` : ""}
              </div>
              <h2>${active.title}</h2>
            </div>
            <div class="theory-head-actions">
              <button type="button" class="btn sm${isDone ? " ok" : ""}" id="btnTheoryDone">${isDone ? "✓ Đã học chương này" : "Đánh dấu đã học"}</button>
              ${hasThQuiz ? `<button type="button" class="btn sm pri" id="btnTheoryJumpQuiz">Làm trắc nghiệm lý thuyết Ch.${active.chapter} →</button>` : ""}
            </div>
          </div>
          ${active.summary ? `<div class="theory-summary"><b>Trọng tâm:</b> ${active.summary}</div>` : ""}
          ${tocHtml}
          ${secHtml}
          ${trapsHtml}
          <div class="actions" style="margin-top:24px">
            <button type="button" class="btn" id="thPrev" ${activeIdx <= 0 ? "disabled" : ""}>← Chương trước</button>
            <span class="sp"></span>
            <button type="button" class="btn pri" id="thNext" ${activeIdx >= notes.length - 1 ? "disabled" : ""}>Chương tiếp →</button>
          </div>
        </div>
        <div class="keys">Mẹo: Nhấn <kbd>←</kbd> <kbd>→</kbd> để chuyển chương nhanh</div>
      </main>
    `;
    ctx.renderMath(el.theoryWrap);

    el.theoryWrap.querySelectorAll(".theory-toc-chip").forEach(btn => {
      btn.onclick = () => {
        const target = document.getElementById(btn.dataset.jump);
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
    el.theoryWrap.querySelectorAll(".theory-nav-btn").forEach(b => {
      b.onclick = () => {
        state.theoryCh = +b.dataset.ch;
        if (ctx.closeSidePanel) ctx.closeSidePanel(true);
        renderTheoryReader(ctx);
        window.scrollTo({ top: 0 });
      };
    });
    const searchEl = E("theorySearch");
    if (searchEl) {
      searchEl.oninput = () => {
        const pos = searchEl.selectionStart;
        state.theoryQuery = searchEl.value;
        renderTheoryReader(ctx);
        const next = E("theorySearch");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      };
    }
    if (E("btnTheoryDone")) {
      E("btnTheoryDone").onclick = () => {
        if (state.theoryRead[active.chapter]) delete state.theoryRead[active.chapter];
        else state.theoryRead[active.chapter] = true;
        ctx.saveSubjectState();
        renderTheoryReader(ctx);
      };
    }
    if (E("btnTheoryJumpQuiz")) {
      E("btnTheoryJumpQuiz").onclick = () => {
        state.tab5Sub = "quiz";
        state.filters.ch = String(active.chapter);
        state.filters.type = "all";
        state.filters.status = "all";
        state.cur = 0;
        state.hintOpen = false;
        ctx.populateFilters();
        ctx.renderTabs();
        ctx.renderMain();
        window.scrollTo({ top: 0 });
      };
    }
    if (E("thPrev")) E("thPrev").onclick = () => {
      if (activeIdx > 0) { state.theoryCh = notes[activeIdx - 1].chapter; renderTheoryReader(ctx); window.scrollTo({ top: 0 }); }
    };
    if (E("thNext")) E("thNext").onclick = () => {
      if (activeIdx < notes.length - 1) { state.theoryCh = notes[activeIdx + 1].chapter; renderTheoryReader(ctx); window.scrollTo({ top: 0 }); }
    };
  }

  return { renderTheoryReader };
})();
