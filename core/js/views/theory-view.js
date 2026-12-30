window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Theory = (function () {
  let _resizeWrap = null;
  let _resizeBound = false;

  function syncHeaderOffset(wrap) {
    if (!wrap) return;
    const hdr = document.querySelector("#workspaceView > header");
    if (!hdr) {
      wrap.style.setProperty("--hdr-h", "0px");
      return;
    }
    const pos = window.getComputedStyle ? window.getComputedStyle(hdr).position : "sticky";
    const h = (pos === "sticky" || pos === "fixed") ? Math.ceil(hdr.getBoundingClientRect().height) : 0;
    wrap.style.setProperty("--hdr-h", `${h > 0 ? h : 0}px`);
  }

  function bindHeaderResize(wrap) {
    _resizeWrap = wrap;
    syncHeaderOffset(wrap);
    if (!_resizeBound) {
      _resizeBound = true;
      window.addEventListener("resize", () => {
        if (_resizeWrap) syncHeaderOffset(_resizeWrap);
      });
    }
  }

  function countMatches(hay, needle) {
    if (!needle || needle.length < 2) return 0;
    const h = hay.toLowerCase();
    const n = needle.toLowerCase();
    let count = 0;
    let pos = 0;
    while ((pos = h.indexOf(n, pos)) !== -1) {
      count++;
      pos += n.length;
    }
    return count;
  }

  function stripTags(html) {
    return String(html || "").replace(/<[^>]+>/g, " ");
  }

  function highlightInElement(root, query) {
    const marks = [];
    if (!root || !query || query.length < 2) return marks;
    const qLower = query.toLowerCase();
    const qLen = query.length;
    const skipTags = { SCRIPT: 1, STYLE: 1, BUTTON: 1, MARK: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, CODE: 0 };

    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node.nodeValue || node.nodeValue.toLowerCase().indexOf(qLower) === -1) {
            return NodeFilter.FILTER_REJECT;
          }
          let p = node.parentNode;
          while (p && p !== root) {
            if (p.nodeType === 1) {
              if (skipTags[p.tagName] === 1) return NodeFilter.FILTER_REJECT;
              if (p.classList && (p.classList.contains("katex") || p.classList.contains("theory-toc") || p.classList.contains("theory-hit-bar") || p.classList.contains("theory-head-actions"))) {
                return NodeFilter.FILTER_REJECT;
              }
            }
            p = p.parentNode;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      },
      false
    );

    const nodes = [];
    let cur;
    while ((cur = walker.nextNode())) nodes.push(cur);

    nodes.forEach(node => {
      const text = node.nodeValue;
      const lower = text.toLowerCase();
      let idx = 0;
      let hit = lower.indexOf(qLower, idx);
      if (hit === -1) return;
      const frag = document.createDocumentFragment();
      while (hit !== -1) {
        if (hit > idx) frag.appendChild(document.createTextNode(text.slice(idx, hit)));
        const mark = document.createElement("mark");
        mark.className = "th-hl";
        mark.textContent = text.slice(hit, hit + qLen);
        frag.appendChild(mark);
        marks.push(mark);
        idx = hit + qLen;
        hit = lower.indexOf(qLower, idx);
      }
      if (idx < text.length) frag.appendChild(document.createTextNode(text.slice(idx)));
      if (node.parentNode) node.parentNode.replaceChild(frag, node);
    });
    return marks;
  }

  function renderTheoryReader(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const E = ctx.E;
    const Drawer = window.STUDY_HUB.Drawer;
    const Media = window.STUDY_HUB.Media;

    const isLecture = state.tab5Sub === "lecture";
    const notes = isLecture
      ? (state.subject.data.lectureNotes || [])
      : (state.subject.data.theoryNotes || []);
    const readMap = isLecture ? state.lectureRead : state.theoryRead;
    const curCh = isLecture ? state.lectureCh : state.theoryCh;
    const rawQuery = isLecture ? state.lectureQuery : state.theoryQuery;
    const q = (rawQuery || "").trim();
    const qLower = q.toLowerCase();

    const hitMap = {};
    const filtered = notes.filter(n => {
      if (!qLower) return true;
      const hay = `${n.title || ""} ${n.slide || ""} ${n.pages || ""} ${n.summary || ""} ${(n.sections || []).map(s => (s.heading || "") + " " + stripTags(s.bodyHtml)).join(" ")}`;
      const c = countMatches(hay, qLower);
      hitMap[n.chapter] = c;
      return c > 0;
    });

    const readCount = notes.filter(n => readMap[n.chapter]).length;
    const activeIdx = Math.max(0, notes.findIndex(n => n.chapter === curCh));
    const active = notes[activeIdx];
    if (!active) {
      el.theoryWrap.innerHTML = `<div class="card empty">${isLecture ? "Chưa có nội dung giáo trình đầy đủ." : "Chưa có nội dung lý thuyết."}</div>`;
      return;
    }

    if (active.chapter <= (state.subject.chapters || []).length) {
      Drawer.syncChapter(active.chapter);
    }

    const isDone = !!readMap[active.chapter];
    const hasThQuiz = (state.subject.data.theoryQuiz || []).length > 0;
    const hasShortNotes = (state.subject.data.theoryNotes || []).length > 0;
    const hasLectureNotes = (state.subject.data.lectureNotes || []).length > 0;

    const navHtml = filtered.map(n => {
      const done = !!readMap[n.chapter];
      const on = n.chapter === active.chapter;
      const hits = qLower.length >= 2 && hitMap[n.chapter] ? `<span class="theory-nav-hits">${hitMap[n.chapter]}</span>` : "";
      const subParts = [n.slide || "", n.pages || ""].filter(Boolean).join(" · ");
      return `<button type="button" class="theory-nav-btn${on ? " on" : ""}${done ? " done" : ""}" data-ch="${n.chapter}">
        <span class="th-num">${done ? "✓" : n.chapter}</span>
        <span class="theory-nav-txt">Ch.${n.chapter}: ${n.title}${subParts ? `<span class="theory-nav-slide">${subParts}</span>` : ""}</span>
        ${hits}
      </button>`;
    }).join("") || `<div class="empty" style="padding:18px 8px;font-size:13px">Không tìm thấy chương khớp từ khóa.</div>`;

    const sections = active.sections || [];
    const secHtml = sections.map((s, idx) => {
      const visual = s.visual || s.svg;
      return `<div class="theory-sec" id="th-sec-${isLecture ? "ln" : "th"}-${active.chapter}-${idx}">
        <h3>${s.heading}</h3>
        ${s.bodyHtml || ""}
        ${visual ? Media.render(visual, state.subject) : ""}
      </div>`;
    }).join("");

    const hasTraps = !!(active.examTraps && active.examTraps.length);
    const trapsHtml = hasTraps
      ? `<div class="theory-traps" id="th-traps-${active.chapter}"><h4>⚠ Lưu ý &amp; bẫy hay gặp khi thi (Ch.${active.chapter})</h4><ul>${active.examTraps.map(t => `<li>${t}</li>`).join("")}</ul></div>`
      : "";

    const tocOpen = state.theoryTocOpen !== false;
    const tocHtml = sections.length >= 3
      ? `<div class="theory-toc${tocOpen ? "" : " collapsed"}" id="theoryToc" aria-label="Mục lục chương">
          <div class="theory-toc-head">
            <button type="button" class="theory-toc-toggle" id="btnTocToggle" aria-expanded="${tocOpen ? "true" : "false"}">
              <span class="theory-toc-arrow" aria-hidden="true">▾</span>
              <span class="theory-toc-lbl">Mục lục nhanh</span>
              <span class="theory-toc-meta" id="theoryTocMeta">(${sections.length} mục)</span>
            </button>
            <button type="button" class="theory-toc-top" id="btnTocTop" title="Lên đầu chương">↑ Đầu</button>
          </div>
          <div class="theory-toc-list">
            ${sections.map((s, idx) => {
              const shortH = String(s.heading || "").replace(/<[^>]+>/g, "");
              return `<button type="button" class="theory-toc-chip" data-jump="th-sec-${isLecture ? "ln" : "th"}-${active.chapter}-${idx}" data-label="${Media.esc(shortH)}">${Media.esc(shortH)}</button>`;
            }).join("")}
            ${hasTraps ? `<button type="button" class="theory-toc-chip warn" data-jump="th-traps-${active.chapter}" data-label="Lưu ý thi">⚠ Lưu ý thi</button>` : ""}
          </div>
        </div>`
      : "";

    const sidebarTitle = isLecture ? "Tiến độ đọc giáo trình" : "Tiến độ đọc lý thuyết";
    const doneBtnLabel = isDone ? (isLecture ? "✓ Đã đọc chương này" : "✓ Đã học chương này") : (isLecture ? "Đánh dấu đã đọc" : "Đánh dấu đã học");
    const badgeTag = isLecture
      ? `<span class="tag t-ms">Giáo trình gốc${active.pages ? ` · ${active.pages}` : ""}</span>`
      : `<span class="tag">${state.subject.code}</span>`;

    const hasTargetShort = (() => {
      if (!isLecture || !hasShortNotes) return false;
      const targetShortCh = active.shortChapter !== undefined ? active.shortChapter : active.chapter;
      return targetShortCh !== null && state.subject.data.theoryNotes.some(x => x.chapter === targetShortCh);
    })();
    const targetShortCh = isLecture
      ? (active.shortChapter !== undefined ? active.shortChapter : active.chapter)
      : active.chapter;

    const matchingLecture = (!isLecture && hasLectureNotes)
      ? state.subject.data.lectureNotes.find(x =>
          x.shortChapter === active.chapter || (x.shortChapter === undefined && x.chapter === active.chapter)
        )
      : null;

    const targetQuizCh = active.quizChapter !== undefined ? active.quizChapter : active.chapter;
    const hasTargetQuiz = hasThQuiz && targetQuizCh !== null && state.subject.data.theoryQuiz.some(x => x.chapter === targetQuizCh);

    const actionJump = isLecture
      ? (hasTargetShort ? `<button type="button" class="btn sm" id="btnTheoryJumpShort">Xem bản rút gọn Ch.${targetShortCh}</button>` : "")
      : (matchingLecture ? `<button type="button" class="btn sm" id="btnTheoryJumpLecture">Đọc giáo trình đầy đủ (Ch.${matchingLecture.chapter})</button>` : "");
    const quizJump = hasTargetQuiz
      ? `<button type="button" class="btn sm pri" id="btnTheoryJumpQuiz">Làm trắc nghiệm lý thuyết Ch.${targetQuizCh} →</button>`
      : "";

    el.theoryWrap.innerHTML = `
      <aside>
        <div class="aside-mobile-head">
          <span>${isLecture ? "Mục lục giáo trình" : "Mục lục tóm tắt"}</span>
          <button type="button" class="btn sm" id="btnCloseTheorySide">✕ Đóng</button>
        </div>
        <h3>${sidebarTitle} <span>${readCount}/${notes.length}</span></h3>
        <div class="bar" style="margin-top:4px;margin-bottom:12px"><i style="width:${notes.length ? (100 * readCount) / notes.length : 0}%;background:var(--ok)"></i></div>
        <input type="text" class="theory-search" id="theorySearch" placeholder="${isLecture ? (state.subject.lectureSearchPlaceholder || "Tìm từ khóa trong giáo trình…") : "Tìm nhanh khái niệm, nội dung…"}" value="${rawQuery.replace(/"/g, "&quot;")}">
        <div class="theory-nav">${navHtml}</div>
      </aside>
      <main>
        <div class="card">
          <div class="theory-head">
            <div>
              <div class="meta" style="margin-bottom:6px">
                <span class="tag t-ch">${state.subject.chapterLabel || "Chương"} ${active.chapter}${active.slide ? ` · ${active.slide}` : ""}</span>
                ${badgeTag}
                ${isDone ? `<span class="fc-badge known">✓ ${isLecture ? "Đã đọc" : "Đã học"}</span>` : ""}
              </div>
              <h2>${active.title}</h2>
            </div>
            <div class="theory-head-actions">
              <button type="button" class="btn sm${isDone ? " ok" : ""}" id="btnTheoryDone">${doneBtnLabel}</button>
              ${actionJump}
              ${quizJump}
            </div>
          </div>
          ${active.summary ? `<div class="theory-summary"><b>${isLecture ? "Giới thiệu chương:" : "Trọng tâm:"}</b> ${active.summary}</div>` : ""}
          ${tocHtml}
          <div id="theoryHitBarMount"></div>
          ${secHtml}
          ${trapsHtml}
          <div class="actions" style="margin-top:24px">
            <button type="button" class="btn" id="thPrev" ${activeIdx <= 0 ? "disabled" : ""}>← Chương trước</button>
            <span class="sp"></span>
            <button type="button" class="btn pri" id="thNext" ${activeIdx >= notes.length - 1 ? "disabled" : ""}>Chương tiếp →</button>
          </div>
        </div>
        <div class="keys">Mẹo: Nhấn <kbd>←</kbd> <kbd>→</kbd> để chuyển chương nhanh${isLecture ? " · Gõ từ khóa ở cột trái để highlight trực tiếp trong bài" : ""}</div>
      </main>
    `;
    ctx.renderMath(el.theoryWrap);

    // Safe in-content search highlighting (after KaTeX renders)
    if (q.length >= 2) {
      const cardEl = el.theoryWrap.querySelector("main .card");
      const marks = highlightInElement(cardEl, q);
      const hitMount = E("theoryHitBarMount");
      if (hitMount) {
        if (marks.length > 0) {
          let hitIdx = 0;
          function focusHit(i) {
            marks.forEach(m => m.classList.remove("cur"));
            hitIdx = (i + marks.length) % marks.length;
            const target = marks[hitIdx];
            // Auto-open any enclosing <details>
            let p = target.parentNode;
            while (p && p !== cardEl) {
              if (p.tagName === "DETAILS" && !p.open) p.open = true;
              p = p.parentNode;
            }
            target.classList.add("cur");
            if (target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "center" });
            const cnt = E("thHitCount");
            if (cnt) cnt.textContent = `${hitIdx + 1}/${marks.length}`;
          }
          hitMount.innerHTML = `<div class="theory-hit-bar">
            <span>Tìm thấy <b>${marks.length}</b> vị trí khớp «${Media.esc(q)}» trong chương này (<b id="thHitCount">1/${marks.length}</b>)</span>
            <div class="theory-hit-btns">
              <button type="button" class="btn sm" id="thHitPrev">↑ Trước</button>
              <button type="button" class="btn sm" id="thHitNext">↓ Tiếp</button>
            </div>
          </div>`;
          marks[0].classList.add("cur");
          E("thHitPrev").onclick = () => focusHit(hitIdx - 1);
          E("thHitNext").onclick = () => focusHit(hitIdx + 1);
        } else {
          hitMount.innerHTML = `<div class="theory-hit-bar empty-hit">Không có kết quả cho «${Media.esc(q)}» trong chương ${active.chapter} — bấm sang các chương khác ở cột trái có số lượng khớp.</div>`;
        }
      }
    }

    bindHeaderResize(el.theoryWrap);

    if (E("btnCloseTheorySide")) {
      E("btnCloseTheorySide").onclick = () => {
        if (ctx.closeSidePanel) ctx.closeSidePanel(true);
      };
    }

    const tocEl = E("theoryToc");
    const tocToggleBtn = E("btnTocToggle");
    const tocTopBtn = E("btnTocTop");
    const tocMetaEl = E("theoryTocMeta");
    if (tocEl && tocToggleBtn) {
      tocToggleBtn.onclick = () => {
        const nextOpen = tocEl.classList.contains("collapsed");
        state.theoryTocOpen = nextOpen;
        tocEl.classList.toggle("collapsed", !nextOpen);
        tocToggleBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
      };
    }
    if (tocTopBtn) {
      tocTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    }
    el.theoryWrap.querySelectorAll(".theory-toc-chip").forEach(btn => {
      btn.onclick = () => {
        el.theoryWrap.querySelectorAll(".theory-toc-chip.active").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        if (tocMetaEl) {
          tocMetaEl.textContent = `· ${btn.dataset.label || btn.textContent.trim()}`;
        }
        if (tocEl && tocToggleBtn) {
          state.theoryTocOpen = false;
          tocEl.classList.add("collapsed");
          tocToggleBtn.setAttribute("aria-expanded", "false");
        }
        const target = document.getElementById(btn.dataset.jump);
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
    el.theoryWrap.querySelectorAll(".theory-nav-btn").forEach(b => {
      b.onclick = () => {
        if (isLecture) state.lectureCh = +b.dataset.ch;
        else state.theoryCh = +b.dataset.ch;
        if (ctx.closeSidePanel) ctx.closeSidePanel(true);
        renderTheoryReader(ctx);
        window.scrollTo({ top: 0 });
      };
    });
    const searchEl = E("theorySearch");
    if (searchEl) {
      searchEl.oninput = () => {
        const pos = searchEl.selectionStart;
        if (isLecture) state.lectureQuery = searchEl.value;
        else state.theoryQuery = searchEl.value;
        renderTheoryReader(ctx);
        const next = E("theorySearch");
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      };
    }
    if (E("btnTheoryDone")) {
      E("btnTheoryDone").onclick = () => {
        if (readMap[active.chapter]) delete readMap[active.chapter];
        else readMap[active.chapter] = true;
        ctx.saveSubjectState();
        renderTheoryReader(ctx);
      };
    }
    if (E("btnTheoryJumpShort")) {
      E("btnTheoryJumpShort").onclick = () => {
        state.tab5Sub = "read";
        state.theoryCh = targetShortCh;
        ctx.renderTabs();
        ctx.renderMain();
        window.scrollTo({ top: 0 });
      };
    }
    if (E("btnTheoryJumpLecture") && matchingLecture) {
      E("btnTheoryJumpLecture").onclick = () => {
        state.tab5Sub = "lecture";
        state.lectureCh = matchingLecture.chapter;
        ctx.renderTabs();
        ctx.renderMain();
        window.scrollTo({ top: 0 });
      };
    }
    if (E("btnTheoryJumpQuiz")) {
      E("btnTheoryJumpQuiz").onclick = () => {
        state.tab5Sub = "quiz";
        state.filters.ch = String(targetQuizCh);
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
      if (activeIdx > 0) {
        if (isLecture) state.lectureCh = notes[activeIdx - 1].chapter;
        else state.theoryCh = notes[activeIdx - 1].chapter;
        renderTheoryReader(ctx);
        window.scrollTo({ top: 0 });
      }
    };
    if (E("thNext")) E("thNext").onclick = () => {
      if (activeIdx < notes.length - 1) {
        if (isLecture) state.lectureCh = notes[activeIdx + 1].chapter;
        else state.theoryCh = notes[activeIdx + 1].chapter;
        renderTheoryReader(ctx);
        window.scrollTo({ top: 0 });
      }
    };
  }

  return { renderTheoryReader };
})();
