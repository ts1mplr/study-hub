window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Flashcard = (function () {
  function filteredFlashcards(state) {
    return (state.fc.list || []).filter(fc => {
      if (state.fc.ch !== "all" && fc.chapter !== +state.fc.ch) return false;
      const st = state.fcStatus[fc.id] || "new";
      if (state.fc.mastery === "known" && st !== "known") return false;
      if (state.fc.mastery === "review" && st === "known") return false;
      return true;
    });
  }

  function renderFlashcards(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const E = ctx.E;
    const Drawer = window.STUDY_HUB.Drawer;
    const allFc = state.fc.list || [];
    const list = filteredFlashcards(state);
    if (state.fc.idx >= list.length) state.fc.idx = Math.max(0, list.length - 1);
    const knownCnt = allFc.filter(f => state.fcStatus[f.id] === "known").length;
    const chs = state.subject.chapters || [];
    const cm = ctx.chMap();
    const chOptions = `<option value="all">Tất cả chương</option>` +
      chs.map(c => `<option value="${c.num}"${state.fc.ch == c.num ? " selected" : ""}>Ch.${c.num} · ${c.short || c.title}</option>`).join("");

    let h = `<div class="fc-toolbar">
      <select id="fcCh">${chOptions}</select>
      <select id="fcMastery">
        <option value="all"${state.fc.mastery === "all" ? " selected" : ""}>Tất cả trạng thái</option>
        <option value="review"${state.fc.mastery === "review" ? " selected" : ""}>Cần ôn lại / Chưa nhớ</option>
        <option value="known"${state.fc.mastery === "known" ? " selected" : ""}>Đã nhớ</option>
      </select>
      <button type="button" class="btn sm" id="fcShuffle">Trộn thẻ</button>
      <span class="fc-progress">Đã nhớ: <b>${knownCnt} / ${allFc.length}</b> thẻ</span>
    </div>`;

    if (!list.length) {
      h += `<div class="card empty">Không có flashcard nào khớp bộ lọc.</div>`;
      el.fcWrap.innerHTML = h;
    } else {
      const fc = list[state.fc.idx];
      const st = state.fcStatus[fc.id];
      const badge = st === "known"
        ? `<span class="fc-badge known">✓ Đã nhớ</span>`
        : (st === "review" ? `<span class="fc-badge review">↻ Cần ôn lại</span>` : `<span class="tag">Thẻ mới</span>`);
      const chInfo = cm[fc.chapter];
      Drawer.syncChapter(fc.chapter);

      h += `<div class="fc-stage">
        <div class="fc-card${state.fc.flipped ? " flipped" : ""}" id="fcCard">
          <div class="fc-face fc-front">
            <div class="fc-meta">
              <span><b>Ch.${fc.chapter}</b>${chInfo && chInfo.slide ? ` · ${chInfo.slide}` : ""} · ${fc.category || ""}</span>
              <span>${badge} &nbsp; ${state.fc.idx + 1} / ${list.length}</span>
            </div>
            <div class="fc-body">
              <div class="fc-title">${fc.frontTitle}</div>
              <div>${fc.frontBody}</div>
            </div>
            <div class="fc-foot">Nhấn vào thẻ hoặc phím <kbd>Space</kbd> để lật xem đáp án</div>
          </div>
          <div class="fc-face fc-back">
            <div class="fc-meta">
              <span><b>Đáp án / Tổng hợp</b> · Ch.${fc.chapter}</span>
              <span>${badge} &nbsp; ${state.fc.idx + 1} / ${list.length}</span>
            </div>
            <div class="fc-body">${fc.backHtml}</div>
            <div class="fc-foot">Nhấn vào thẻ hoặc phím <kbd>Space</kbd> để lật lại mặt trước</div>
          </div>
        </div>
      </div>
      <div class="fc-controls">
        <button type="button" class="btn" id="fcPrev" ${state.fc.idx === 0 ? "disabled" : ""}>← Thẻ trước</button>
        <button type="button" class="btn pri" id="fcFlip">Lật thẻ (Space)</button>
        <button type="button" class="btn warn-btn" id="fcReview">↻ Cần ôn lại</button>
        <button type="button" class="btn ok" id="fcKnown">✓ Đã nhớ</button>
        <button type="button" class="btn" id="fcNext" ${state.fc.idx === list.length - 1 ? "disabled" : ""}>Thẻ tiếp →</button>
      </div>`;
      el.fcWrap.innerHTML = h;
      ctx.renderMath(el.fcWrap);

      E("fcCard").onclick = () => { state.fc.flipped = !state.fc.flipped; E("fcCard").classList.toggle("flipped", state.fc.flipped); };
      E("fcFlip").onclick = () => { state.fc.flipped = !state.fc.flipped; E("fcCard").classList.toggle("flipped", state.fc.flipped); };
      E("fcPrev").onclick = () => { state.fc.idx = Math.max(0, state.fc.idx - 1); state.fc.flipped = false; renderFlashcards(ctx); };
      E("fcNext").onclick = () => { state.fc.idx = Math.min(list.length - 1, state.fc.idx + 1); state.fc.flipped = false; renderFlashcards(ctx); };
      E("fcKnown").onclick = () => {
        state.fcStatus[fc.id] = "known";
        ctx.saveSubjectState();
        if (state.fc.idx < list.length - 1) state.fc.idx++;
        state.fc.flipped = false;
        renderFlashcards(ctx);
      };
      E("fcReview").onclick = () => {
        state.fcStatus[fc.id] = "review";
        ctx.saveSubjectState();
        if (state.fc.idx < list.length - 1) state.fc.idx++;
        state.fc.flipped = false;
        renderFlashcards(ctx);
      };
    }

    E("fcCh").onchange = ev => { state.fc.ch = ev.target.value; state.fc.idx = 0; state.fc.flipped = false; renderFlashcards(ctx); };
    E("fcMastery").onchange = ev => { state.fc.mastery = ev.target.value; state.fc.idx = 0; state.fc.flipped = false; renderFlashcards(ctx); };
    E("fcShuffle").onclick = () => {
      state.fc.list = ctx.shuffle(state.fc.list);
      state.fc.idx = 0;
      state.fc.flipped = false;
      renderFlashcards(ctx);
    };
  }

  return { filteredFlashcards, renderFlashcards };
})();
