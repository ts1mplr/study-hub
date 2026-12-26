window.STUDY_HUB = window.STUDY_HUB || {};
window.STUDY_HUB.Views = window.STUDY_HUB.Views || {};

window.STUDY_HUB.Views.Quiz = (function () {
  const LETTERS = "ABCDEFGH";
  let submitArmed = false;

  const EXAM_SRC_RE = /Đề\s+(?:CK|GK|Ôn|mẫu|cũ)|Quiz\s+20\d{2,3}|Chữa\s+đề|Thi\s+thử|Ngân\s+hàng|Google\s+Android\s+Quiz|\b20\d{3}\b/i;
  const EXAM_PAIR_RE = /\b(GK\d*|CK\d*)(?:\s+[A-Z0-9]+)?(?:\s*·\s*|\s+)(20\d{3})\b/gi;
  function extractExamMeta(q) {
    const terms = [];
    const phases = [];
    const pairs = [];
    if (!q) return { terms, phases, pairs };
    const src = String(q.source || "").replace(/\b(20\d{2})\.([123])\b/g, "$1$2");
    const add = (arr, v) => { if (v && !arr.includes(v)) arr.push(v); };

    EXAM_PAIR_RE.lastIndex = 0;
    let m;
    while ((m = EXAM_PAIR_RE.exec(src)) !== null) {
      const ph = m[1].toLowerCase().indexOf("gk") === 0 ? "gk" : "ck";
      const term = m[2];
      add(phases, ph);
      add(terms, term);
      add(pairs, ph + ":" + term);
    }
    if (/\bĐề\s+GK\d*\b/i.test(src)) add(phases, "gk");
    if (/\bĐề\s+CK\d*\b/i.test(src)) add(phases, "ck");

    const termRe = /\b(20\d{3})\b/g;
    while ((m = termRe.exec(src)) !== null) add(terms, m[1]);
    if (/Tài\s+liệu\s+Ôn\s+tập|Ôn\s+tập\s+Câu/i.test(src)) add(terms, "ontap");
    if (/Ngân\s+hàng/i.test(src)) add(terms, "nganhang");
    if (/biến\s+thể\s+đổi\s+số|\(đổi\s+số\)/i.test(src) || q.type === "gen") add(terms, "doiso");
    return { terms, phases, pairs };
  }
  function extractExamTerms(q) {
    return extractExamMeta(q).terms;
  }
  function matchesExamFilter(q, phase, term) {
    const ph = phase || "all";
    const tm = term || "all";
    if (ph === "all" && tm === "all") return true;
    const meta = extractExamMeta(q);
    if (ph === "all") return meta.terms.includes(tm);
    if (!meta.phases.includes(ph)) return false;
    if (tm === "all") return true;
    if (/^20\d{3}$/.test(tm)) return meta.pairs.includes(ph + ":" + tm);
    return meta.terms.includes(tm);
  }
  function formatSourceHtml(src) {
    const Media = window.STUDY_HUB.Media;
    const esc = Media && Media.esc ? Media.esc : s => String(s || "");
    const parts = String(src || "").split(/\s*·\s*/).filter(Boolean);
    if (!parts.length) return "";
    return parts.map(part => {
      const cls = EXAM_SRC_RE.test(part) ? "src-chip is-exam" : "src-chip";
      return `<span class="${cls}">${esc(part)}</span>`;
    }).join("");
  }

  function classifyQuestionKind(q) {
    if (!q) return "theory";
    if (q.kind === "calc" || q.kind === "theory") return q.kind;
    if (q.type === "gen") return "calc";
    if (q.type === "sa" && typeof q.ans === "number") return "calc";
    return "theory";
  }

  function poolForTab(state) {
    const s = state.subject;
    if (!s) return [];
    if (state.tab === "chapters") return s.data.chapterQuestionsFlat || [];
    if (state.tab === "theory" && state.tab5Sub === "quiz") return s.data.theoryQuiz || [];
    if (state.tab === "practice_exam") {
      const old = s.data.oldExams || [];
      const oldMcq = old.filter(q => q.type !== "essay");
      const oldEssay = old.filter(q => q.type === "essay");
      const gen = (s.data.generators || []).map(g => state.genCache[g.id]);
      if (state.tab2Sub === "old") return oldMcq;
      if (state.tab2Sub === "old_theory") return oldMcq.filter(q => classifyQuestionKind(q) === "theory");
      if (state.tab2Sub === "old_calc") return oldMcq.filter(q => classifyQuestionKind(q) === "calc");
      if (state.tab2Sub === "essay") return oldEssay;
      if (state.tab2Sub === "gen") return gen;
      return old.concat(gen);
    }
    if (state.tab === "mock_exam" && state.exam) return state.exam.items;
    return [];
  }

  function orderKey(state) {
    if (state.tab === "practice_exam") return `p2_${state.tab2Sub}`;
    if (state.tab === "theory") return "theory_quiz";
    return state.tab;
  }

  function getOptionOrder(state, q) {
    if (!q || !Array.isArray(q.opts) || q.opts.length < 2) return null;
    if (state.tab === "mock_exam" && state.exam) {
      return Array.isArray(q.optOrder) && q.optOrder.length === q.opts.length
        ? q.optOrder
        : q.opts.map((_, i) => i);
    }
    state.optOrders = state.optOrders || {};
    if (!Array.isArray(state.optOrders[q.id]) || state.optOrders[q.id].length !== q.opts.length) {
      const Grader = window.STUDY_HUB.Grader;
      state.optOrders[q.id] = Grader && Grader.computeOptionOrder
        ? Grader.computeOptionOrder(q)
        : q.opts.map((_, i) => i);
    }
    return state.optOrders[q.id];
  }

  function orderedIds(state, pool) {
    const k = orderKey(state);
    const valid = new Set(pool.map(q => q.id));
    const ord = (state.orders[k] || []).filter(id => valid.has(id));
    pool.forEach(q => { if (!ord.includes(q.id)) ord.push(q.id); });
    state.orders[k] = ord;
    return ord;
  }

  function getQById(state, id) {
    if (!state.subject) return null;
    if (state.tab === "mock_exam" && state.exam) return state.exam.byId[id] || null;
    if (state.genCache[id]) return state.genCache[id];
    const d = state.subject.data;
    return d.chapterQuestionsFlat.find(q => q.id === id)
      || d.oldExams.find(q => q.id === id)
      || d.theoryQuiz.find(q => q.id === id)
      || null;
  }

  function currentList(state) {
    const Grader = window.STUDY_HUB.Grader;
    if (state.tab === "mock_exam") return state.exam ? state.exam.ids : [];
    const pool = poolForTab(state);
    const ord = orderedIds(state, pool);
    return ord.filter(id => {
      const q = getQById(state, id);
      if (!q) return false;
      if (state.filters.ch !== "all" && q.chapter !== +state.filters.ch) return false;
      if (state.tab === "practice_exam" && !matchesExamFilter(q, state.filters.phase || "all", state.filters.term || "all")) {
        return false;
      }
      if (state.filters.type !== "all") {
        if (state.filters.type === "gen" && q.type !== "gen") return false;
        if (state.filters.type !== "gen" && Grader.effectiveType(q) !== state.filters.type) return false;
      }
      const a = state.answers[id];
      const isPinned = state.pinnedId && id === state.pinnedId;
      if (!isPinned) {
        if (state.filters.status === "todo" && a && a.checked) return false;
        if (state.filters.status === "bad" && !(a && a.checked && !a.ok)) return false;
        if (state.filters.status === "flagged" && !state.flags[id]) return false;
      }
      return true;
    });
  }

  function activeBucket(state) {
    return state.tab === "mock_exam" && state.exam ? state.exam.answers : state.answers;
  }

  function activeFlags(state) {
    return state.tab === "mock_exam" && state.exam ? state.exam.flags : state.flags;
  }

  function typeBadge(q) {
    const Grader = window.STUDY_HUB.Grader;
    if (q.type === "essay") return `<span class="tag t-essay">Tự luận</span>`;
    if (q.type === "gen") return `<span class="tag t-gen">Đổi số động</span>`;
    if (q.type === "ms") return `<span class="tag t-ms">Chọn nhiều</span>`;
    if (q.type === "sa") return `<span class="tag t-sa">${Grader.isTextSA(q) ? "Trả lời chữ" : "Trả lời ngắn"}</span>`;
    return `<span class="tag t-mc">Chọn 1</span>`;
  }

  function updateStats(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const Grader = window.STUDY_HUB.Grader;
    let done = 0, ok = 0, bad = 0, total = 0;
    if (state.tab === "mock_exam" && state.exam) {
      total = state.exam.ids.length;
      state.exam.ids.forEach(id => {
        const a = state.exam.answers[id];
        if (a && Grader.hasAnswer(state.exam.byId[id], a.pick)) done++;
        if (state.exam.submitted && a && a.checked) { a.ok ? ok++ : bad++; }
      });
    } else {
      const pool = poolForTab(state);
      total = pool.length;
      pool.forEach(q => {
        const a = state.answers[q.id];
        if (a && a.checked) { done++; a.ok ? ok++ : bad++; }
      });
    }
    el.sDone.textContent = `${done}/${total}`;
    el.sOk.textContent = ok;
    el.sBad.textContent = bad;
    el.bar.style.width = total ? `${(100 * done) / total}%` : "0%";
  }

  function drawGrid(ctx, list) {
    const state = ctx.state;
    const el = ctx.el;
    const Grader = window.STUDY_HUB.Grader;
    const bucket = activeBucket(state);
    const flags = activeFlags(state);
    const inLiveExam = state.tab === "mock_exam" && state.exam && !state.exam.submitted;
    el.grid.innerHTML = "";
    list.forEach((id, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = i + 1;
      const a = bucket[id];
      const q = getQById(state, id);
      if (inLiveExam) {
        if (a && Grader.hasAnswer(q, a.pick)) b.className = "ans";
      } else if (a && a.checked) {
        b.className = a.ok ? "ok" : "bad";
      }
      if (flags[id]) b.classList.add("flagged");
      if (i === state.cur) b.classList.add("cur");
      b.title = inLiveExam ? `Câu ${i + 1}` : (q ? `Ch.${q.chapter} · ${q.topic || ""}` : "");
      b.onclick = () => {
        if (state.tab === "mock_exam" && state.exam && state.exam.showResult) {
          state.exam.showResult = false;
          updateSubmitBtnText(ctx);
        }
        if (state.pinnedId && id !== state.pinnedId) {
          state.pinnedId = null;
          const fresh = currentList(state);
          const nextIdx = fresh.indexOf(id);
          state.cur = nextIdx >= 0 ? nextIdx : 0;
        } else {
          state.cur = i;
        }
        state.hintOpen = false;
        state.essayOpen = false;
        if (ctx.closeSidePanel) ctx.closeSidePanel(true);
        drawQuiz(ctx);
      };
      el.grid.appendChild(b);
    });
  }

  function drawQuiz(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const E = ctx.E;
    const Grader = window.STUDY_HUB.Grader;
    const Media = window.STUDY_HUB.Media;
    const Drawer = window.STUDY_HUB.Drawer;
    const Exam = window.STUDY_HUB.Exam;

    const list = currentList(state);
    if (state.cur >= list.length) state.cur = Math.max(0, list.length - 1);
    drawGrid(ctx, list);
    updateStats(ctx);

    if (state.tab === "mock_exam" && state.exam && state.exam.showResult) {
      el.card.innerHTML = Exam.renderResultHtml(state.exam, state.subject.chapters, state.subject.chapterLabel);
      E("exReviewBtn").onclick = () => {
        state.exam.showResult = false;
        state.cur = 0;
        updateSubmitBtnText(ctx);
        drawQuiz(ctx);
      };
      E("exNewBtn").onclick = () => {
        clearInterval(state.examTimer);
        state.exam = null;
        ctx.renderTabs();
        ctx.renderMain();
      };
      return;
    }

    if (!list.length) {
      el.card.innerHTML = `<div class="empty">Không có câu hỏi nào khớp với bộ lọc hiện tại.<br><span style="font-size:13px">Hãy đổi bộ lọc ở cột trái.</span></div>`;
      return;
    }

    const id = list[state.cur];
    const q = getQById(state, id);
    const bucket = activeBucket(state);
    const flags = activeFlags(state);
    const a = bucket[id] || {};
    const inExam = state.tab === "mock_exam";
    const examLive = inExam && state.exam && !state.exam.submitted;
    const locked = inExam ? state.exam.submitted : !!a.checked;
    const effType = Grader.effectiveType(q);
    const cm = ctx.chMap();
    const chInfo = cm[q.chapter];
    const isFlagged = !!flags[id];

    if (!examLive) Drawer.syncChapter(q.chapter);

    let h = `<div class="meta">`;
    if (!examLive) {
      h += `<span class="tag t-ch">Ch.${q.chapter}${chInfo && chInfo.slide ? ` · ${chInfo.slide}` : ""}</span>`;
      h += typeBadge(q);
      if (q.topic) h += `<span class="tag">${q.topic}</span>`;
    }
    h += `<div class="meta-right"${examLive ? ' style="margin-left:0;width:100%"' : ""}>`;
    h += `<span class="qno">Câu ${state.cur + 1} / ${list.length}</span>`;
    if (examLive) h += `<span style="flex:1"></span>`;
    if (!examLive && q.hint) {
      h += `<button type="button" class="btn sm${state.hintOpen ? " on" : ""}" id="btnHint" title="Phím tắt: H">💡 Gợi ý</button>`;
    }
    h += `<button type="button" class="btn sm${isFlagged ? " flagged" : ""}" id="btnFlag" title="Phím tắt: F">${isFlagged ? "⚑ Đã gắn cờ" : "⚐ Gắn cờ"}</button>`;
    if (q.type === "gen" && !inExam) {
      h += `<button type="button" class="btn sm warn-btn" id="btnRegen">↻ Đổi số bài này</button>`;
    }
    h += `</div></div>`;

    if (!examLive && q.source) h += `<div class="q-source-line"><span class="src-lbl">Nguồn:</span>${formatSourceHtml(q.source)}</div>`;
    if (!examLive && state.hintOpen && q.hint) {
      h += `<div class="hint-box"><b>Gợi ý:</b> ${q.hint}</div>`;
    }
    h += `<div class="qtext">${q.q}</div>`;

    const visualSpec = q.visual || q.svg;
    if (visualSpec) h += Media.render(visualSpec, state.subject);

    const optOrder = (effType === "mc" || effType === "ms") ? getOptionOrder(state, q) : null;
    const renderOrder = optOrder || (Array.isArray(q.opts) ? q.opts.map((_, i) => i) : []);

    if (effType === "essay") {
      // Pure essay problem: no options or input box — show only the stem (+ visual if original had one)
    } else if (effType === "mc") {
      h += `<div class="opts${locked ? " locked" : ""}">`;
      renderOrder.forEach((origIdx, dispPos) => {
        const opt = q.opts[origIdx];
        let cls = "opt";
        if (locked) {
          if (origIdx === q.ans) cls += " right";
          else if (origIdx === a.pick) cls += " wrong";
        } else if (origIdx === a.pick) cls += " sel";
        h += `<div class="${cls}" data-i="${origIdx}"><span class="k">${LETTERS[dispPos]}</span><div class="opt-txt">${opt}</div></div>`;
      });
      h += `</div>`;
    } else if (effType === "ms") {
      const picks = Array.isArray(a.pick) ? a.pick : [];
      h += `<div class="ms-note">Chọn tất cả đáp án đúng (dạng hộp kiểm)</div>`;
      h += `<div class="opts${locked ? " locked" : ""}">`;
      renderOrder.forEach((origIdx, dispPos) => {
        const opt = q.opts[origIdx];
        let cls = "opt is-ms";
        let badge = "";
        if (locked) {
          const st = Grader.msOptionState(q, picks, origIdx);
          if (st === "right") cls += " right";
          else if (st === "wrong") { cls += " wrong"; badge = `<span class="badge-wrong">Chọn nhầm</span>`; }
          else if (st === "missed") { cls += " missed"; badge = `<span class="badge-miss">Thiếu</span>`; }
        } else if (picks.includes(origIdx)) {
          cls += " sel";
        }
        const mark = locked
          ? (cls.includes("right") ? "✓" : (cls.includes("wrong") ? "✕" : (cls.includes("missed") ? "!" : LETTERS[dispPos])))
          : (picks.includes(origIdx) ? "✓" : LETTERS[dispPos]);
        h += `<div class="${cls}" data-i="${origIdx}"><span class="k">${mark}</span><div class="opt-txt">${opt}</div>${badge}</div>`;
      });
      h += `</div>`;
    } else if (Grader.isTextSA(q)) {
      const val = a.pick !== undefined ? String(a.pick).replace(/"/g, "&quot;") : "";
      h += `<p class="sa-hint">Nhập câu trả lời ngắn gọn (${q.caseSensitive ? "phân biệt hoa/thường" : "không phân biệt hoa/thường"}).</p>`;
      h += `<div class="sa-row"><input type="text" id="saIn" class="sa-text-in no-unit" placeholder="Nhập đáp án…" value="${val}" ${locked ? "disabled" : ""}></div>`;
      h += `<div class="err" id="err"></div>`;
    } else {
      const val = a.pick !== undefined ? String(a.pick).replace(/"/g, "&quot;") : "";
      const unitHtml = q.unit ? `<span class="sa-unit">${q.unit}</span>` : "";
      const noUnitCls = q.unit ? "" : "no-unit";
      const tolVal = typeof q.tol === "number" ? q.tol : 0.01;
      const isExactInt = typeof q.ans === "number" && Number.isInteger(q.ans) && tolVal <= 0.001;
      const hintText = isExactInt
        ? "Nhập đáp án số nguyên chính xác."
        : `Chấp nhận dấu phẩy (<code>,</code>) hoặc chấm (<code>.</code>), phân số <code>a/b</code>, ký hiệu khoa học <code>1e-3</code>. Sai số cho phép mặc định ±${(tolVal * 100).toFixed(1)}%.`;
      h += `<p class="sa-hint">${hintText}</p>`;
      h += `<div class="sa-row"><input type="text" id="saIn" class="${noUnitCls}" inputmode="decimal" placeholder="Nhập đáp án số…" value="${val}" ${locked ? "disabled" : ""}>${unitHtml}</div>`;
      h += `<div class="err" id="err"></div>`;
    }

    h += `<div class="actions">`;
    h += `<button type="button" class="btn" id="btnPrev" ${state.cur === 0 ? "disabled" : ""}>← Câu trước</button>`;
    if (effType === "essay") {
      if (!state.essayOpen && !a.checked) {
        h += `<button type="button" class="btn pri" id="btnRevealEssay">👁 Xem lời giải (Enter)</button>`;
      } else if (!a.checked) {
        h += `<button type="button" class="btn pri" id="btnEssayOk">✓ Đã làm được</button>`;
        h += `<button type="button" class="btn" id="btnEssayReview">↻ Cần ôn lại</button>`;
      } else {
        h += `<button type="button" class="btn" id="btnRetry">Làm lại câu này</button>`;
      }
      h += `<span class="sp"></span>`;
      h += `<button type="button" class="btn${a.checked || state.essayOpen ? " pri" : ""}" id="btnNext" ${state.cur === list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>`;
      h += `</div>`;
      if (state.essayOpen || a.checked) {
        if (a.checked) {
          h += `<div class="fb show ${a.ok ? "ok" : "bad"}">
            <h4>${a.ok ? "✓ Đã đánh dấu: Làm được — Lời giải tham khảo" : "↻ Đã đánh dấu: Cần ôn lại — Lời giải tham khảo"}</h4>
            <div class="fb-exp">${q.exp || ""}</div>
          </div>`;
        } else {
          h += `<div class="fb show essay-fb">
            <h4>📘 Lời giải tham khảo</h4>
            <div class="fb-exp">${q.exp || ""}</div>
          </div>`;
        }
      }
    } else {
      if (!examLive) {
        if (!locked) h += `<button type="button" class="btn pri" id="btnCheck">Kiểm tra (Enter)</button>`;
        else if (!inExam) h += `<button type="button" class="btn" id="btnRetry">Làm lại câu này</button>`;
      }
      h += `<span class="sp"></span>`;
      h += `<button type="button" class="btn${locked || examLive ? " pri" : ""}" id="btnNext" ${state.cur === list.length - 1 ? "disabled" : ""}>Câu tiếp →</button>`;
      h += `</div>`;

      if (locked) {
        const ansTxt = Grader.formatAnswer(q, optOrder);
        h += `<div class="fb show ${a.ok ? "ok" : "bad"}">
          <h4>${a.ok ? "✓ Chính xác!" : `✕ Chưa đúng — Đáp án chuẩn: ${ansTxt}`}</h4>
          <div class="fb-exp">${q.exp || ""}</div>
        </div>`;
      }
    }

    el.card.innerHTML = h;
    ctx.renderMath(el.card);

    if (E("btnFlag")) E("btnFlag").onclick = () => toggleFlag(ctx, id);
    if (E("btnHint")) E("btnHint").onclick = () => { state.hintOpen = !state.hintOpen; drawQuiz(ctx); };
    if (E("btnRegen")) E("btnRegen").onclick = () => regenerate(ctx, id);
    if (E("btnPrev")) E("btnPrev").onclick = () => moveCur(ctx, -1);
    if (E("btnNext")) E("btnNext").onclick = () => moveCur(ctx, 1);
    if (E("btnCheck")) E("btnCheck").onclick = () => checkAnswer(ctx, id);
    if (E("btnRevealEssay")) E("btnRevealEssay").onclick = () => { state.essayOpen = true; drawQuiz(ctx); };
    if (E("btnEssayOk")) E("btnEssayOk").onclick = () => {
      state.answers[id] = { pick: "ok", ok: true, checked: true };
      state.essayOpen = true;
      if (state.filters.status !== "all") state.pinnedId = id;
      ctx.saveSubjectState();
      drawQuiz(ctx);
    };
    if (E("btnEssayReview")) E("btnEssayReview").onclick = () => {
      state.answers[id] = { pick: "review", ok: false, checked: true };
      state.essayOpen = true;
      if (state.filters.status !== "all") state.pinnedId = id;
      ctx.saveSubjectState();
      drawQuiz(ctx);
    };
    if (E("btnRetry")) E("btnRetry").onclick = () => {
      delete state.answers[id];
      if (state.optOrders) delete state.optOrders[id];
      state.hintOpen = false;
      state.essayOpen = false;
      if (state.filters.status !== "all") state.pinnedId = id;
      ctx.saveSubjectState();
      drawQuiz(ctx);
    };

    if (!locked && (effType === "mc" || effType === "ms")) {
      el.card.querySelectorAll(".opt").forEach(optEl => {
        optEl.onclick = () => selectOption(ctx, id, +optEl.dataset.i);
      });
    }
    const saIn = E("saIn");
    if (saIn && !locked) {
      saIn.oninput = () => {
        const err = E("err"); if (err) err.textContent = "";
        savePick(ctx, id, saIn.value);
      };
      saIn.onkeydown = ev => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (!examLive) checkAnswer(ctx, id);
          else moveCur(ctx, 1);
        }
      };
      setTimeout(() => saIn.focus(), 0);
    }
  }

  function savePick(ctx, id, val) {
    const state = ctx.state;
    const b = activeBucket(state);
    b[id] = Object.assign({}, b[id], { pick: val });
    if (state.tab !== "mock_exam") ctx.saveSubjectState();
    updateStats(ctx);
    if (state.tab === "mock_exam") drawGrid(ctx, currentList(state));
  }

  function selectOption(ctx, id, idx) {
    const state = ctx.state;
    const Grader = window.STUDY_HUB.Grader;
    const q = getQById(state, id);
    const effType = Grader.effectiveType(q);
    if (effType === "essay") {
      // Pure essay problem: no options or input box — show only the stem (+ visual if original had one)
    } else if (effType === "mc") {
      savePick(ctx, id, idx);
    } else if (effType === "ms") {
      const b = activeBucket(state);
      const cur = Array.isArray((b[id] || {}).pick) ? b[id].pick.slice() : [];
      const pos = cur.indexOf(idx);
      if (pos >= 0) cur.splice(pos, 1);
      else cur.push(idx);
      savePick(ctx, id, cur);
    }
    drawQuiz(ctx);
  }

  function flashError(ctx, msg) {
    const el = ctx.el;
    let err = ctx.E("err");
    if (!err) {
      err = document.createElement("div");
      err.className = "err";
      err.id = "err";
      const opts = el.card.querySelector(".opts");
      if (opts) opts.after(err);
      else el.card.appendChild(err);
    }
    err.textContent = msg;
  }

  function checkAnswer(ctx, id) {
    const state = ctx.state;
    const Grader = window.STUDY_HUB.Grader;
    const q = getQById(state, id);
    const b = activeBucket(state);
    const a = b[id] || {};
    const effType = Grader.effectiveType(q);
    if (!Grader.hasAnswer(q, a.pick)) {
      flashError(ctx, effType === "sa" ? "Hãy nhập đáp án trước khi kiểm tra." : "Hãy chọn ít nhất một đáp án trước.");
      return;
    }
    if (effType === "sa" && !Grader.isTextSA(q) && Grader.parseNum(a.pick) === null) {
      flashError(ctx, "Định dạng số chưa hợp lệ — ví dụ hợp lệ: 12.5, 12,5, 3/4, 2.34e-3.");
      return;
    }
    a.ok = Grader.grade(q, a.pick) === true;
    a.checked = true;
    b[id] = a;
    if (state.tab !== "mock_exam") {
      if (state.filters.status !== "all") state.pinnedId = id;
      ctx.saveSubjectState();
    }
    drawQuiz(ctx);
  }

  function toggleFlag(ctx, id) {
    const state = ctx.state;
    const f = activeFlags(state);
    if (f[id]) delete f[id];
    else f[id] = true;
    if (state.tab !== "mock_exam") {
      if (state.filters.status === "flagged") state.pinnedId = id;
      ctx.saveSubjectState();
    }
    drawQuiz(ctx);
  }

  function regenerate(ctx, id) {
    const state = ctx.state;
    const gen = state.genById[id];
    if (!gen) return;
    state.genCache[id] = gen.generate();
    delete state.answers[id];
    state.hintOpen = false;
    if (state.filters.status !== "all") state.pinnedId = id;
    ctx.saveSubjectState();
    drawQuiz(ctx);
  }

  function moveCur(ctx, delta) {
    const state = ctx.state;
    const list = currentList(state);
    if (!list.length) return;
    const targetIdx = Math.min(list.length - 1, Math.max(0, state.cur + delta));
    const targetId = list[targetIdx];
    if (state.pinnedId && targetId !== state.pinnedId) {
      state.pinnedId = null;
      const fresh = currentList(state);
      const newIdx = fresh.indexOf(targetId);
      state.cur = newIdx >= 0 ? newIdx : Math.min(fresh.length - 1, Math.max(0, targetIdx));
    } else {
      state.cur = targetIdx;
    }
    state.hintOpen = false;
    state.essayOpen = false;
    drawQuiz(ctx);
    window.scrollTo({ top: 0 });
  }

  function renderExamConfig(ctx) {
    const state = ctx.state;
    const el = ctx.el;
    const E = ctx.E;
    const Exam = window.STUDY_HUB.Exam;
    const s = state.subject;
    const d = s.data;
    const maxAvail = d.chapterQuestionsFlat.filter(q => q.type !== "essay").length
      + d.oldExams.filter(q => q.type !== "essay").length
      + d.generators.length;
    const mode = state.examMode === "midterm" ? "midterm" : "final";
    let gkOldCount = 0;
    let ckOldCount = 0;
    d.oldExams.filter(q => q.type !== "essay").forEach(q => {
      const meta = extractExamMeta(q);
      if (meta.phases.includes("gk")) gkOldCount++;
      if (meta.phases.includes("ck")) ckOldCount++;
    });
    el.examCfgWrap.innerHTML = Exam.renderConfigHtml(s, maxAvail, { mode, gkOldCount, ckOldCount });

    el.examCfgWrap.querySelectorAll(".exam-mode-tab").forEach(btn => {
      btn.onclick = () => {
        state.examMode = btn.dataset.mode === "midterm" ? "midterm" : "final";
        renderExamConfig(ctx);
      };
    });
    el.examCfgWrap.querySelectorAll(".ex-preset-n").forEach(b => {
      b.onclick = () => { E("exCount").value = b.dataset.n; };
    });
    el.examCfgWrap.querySelectorAll(".ex-preset-t").forEach(b => {
      b.onclick = () => { E("exMinutes").value = b.dataset.t; };
    });
    E("exChAll").onclick = () => el.examCfgWrap.querySelectorAll(".exam-ch-cb").forEach(cb => { cb.checked = true; });
    E("exChNone").onclick = () => el.examCfgWrap.querySelectorAll(".exam-ch-cb").forEach(cb => { cb.checked = false; });

    const onlyPhaseCb = E("exOnlyPhaseOld");
    const genCbEl = E("exIncludeGen");
    const genWrapEl = E("exIncludeGenWrap");
    if (onlyPhaseCb && genCbEl) {
      const syncGenLock = () => {
        genCbEl.disabled = onlyPhaseCb.checked;
        if (genWrapEl) genWrapEl.style.opacity = onlyPhaseCb.checked ? "0.5" : "1";
      };
      onlyPhaseCb.onchange = syncGenLock;
      syncGenLock();
    }

    E("exStartBtn").onclick = () => {
      const selected = [...el.examCfgWrap.querySelectorAll(".exam-ch-cb:checked")].map(cb => +cb.value);
      if (!selected.length) {
        E("exCfgErr").textContent = "Hãy chọn ít nhất 1 chương / phần.";
        return;
      }
      const count = Math.max(1, parseInt(E("exCount").value, 10) || (mode === "midterm" ? 25 : 40));
      const minutes = Math.max(1, parseInt(E("exMinutes").value, 10) || (mode === "midterm" ? 45 : 60));
      const onlyPhaseOld = !!(onlyPhaseCb && onlyPhaseCb.checked);
      const includeGen = !onlyPhaseOld && (genCbEl ? genCbEl.checked : false);
      state.exam = Exam.createExam(
        { count, minutes, chapters: selected, includeGen, examMode: mode, onlyPhaseOld },
        d.chapterQuestionsFlat, d.oldExams, d.generators
      );
      if (!state.exam.ids.length) {
        state.exam = null;
        E("exCfgErr").textContent = onlyPhaseOld
          ? `Không có câu hỏi Đề ${mode === "midterm" ? "Giữa kỳ" : "Cuối kỳ"} cũ nào trong các chương đã chọn.`
          : "Không có câu hỏi nào trong các chương đã chọn.";
        return;
      }
      state.cur = 0;
      state.hintOpen = false;
      state.essayOpen = false;
      startExamTimer(ctx);
      ctx.renderTabs();
      ctx.renderMain();
    };
  }

  function startExamTimer(ctx) {
    clearInterval(ctx.state.examTimer);
    tickTimer(ctx);
    ctx.state.examTimer = setInterval(() => tickTimer(ctx), 1000);
  }

  function tickTimer(ctx) {
    const state = ctx.state;
    const Exam = window.STUDY_HUB.Exam;
    if (!state.exam) return;
    if (state.exam.submitted) {
      const elapsed = Math.floor(((state.exam.t1 || Date.now()) - state.exam.t0) / 1000);
      ctx.el.timer.textContent = Exam.formatMMSS(elapsed);
      ctx.el.timer.classList.remove("warn");
      return;
    }
    const elapsed = Math.floor((Date.now() - state.exam.t0) / 1000);
    const remain = state.exam.durationSec - elapsed;
    ctx.el.timer.textContent = Exam.formatMMSS(remain);
    ctx.el.timer.classList.toggle("warn", remain <= 300);
    if (remain <= 0) submitExam(ctx, true);
  }

  function updateSubmitBtnText(ctx) {
    const ex = ctx.state.exam;
    if (!ex) return;
    if (ex.submitted) {
      ctx.el.btnSubmitExam.textContent = ex.showResult ? "Xem lại từng câu" : "Xem bảng điểm";
    } else {
      ctx.el.btnSubmitExam.textContent = "Nộp bài";
    }
  }

  function submitExam(ctx, force) {
    const state = ctx.state;
    const Grader = window.STUDY_HUB.Grader;
    const ex = state.exam;
    if (!ex || ex.submitted) return;
    if (!force) {
      const left = ex.ids.filter(id => !Grader.hasAnswer(ex.byId[id], (ex.answers[id] || {}).pick)).length;
      if (left > 0 && !submitArmed) {
        submitArmed = true;
        ctx.el.btnSubmitExam.textContent = `Còn ${left} câu trống — bấm lại để nộp`;
        setTimeout(() => { submitArmed = false; updateSubmitBtnText(ctx); }, 4000);
        return;
      }
    }
    submitArmed = false;
    ex.ids.forEach(id => {
      const a = ex.answers[id] || {};
      a.ok = Grader.grade(ex.byId[id], a.pick) === true;
      a.checked = true;
      ex.answers[id] = a;
    });
    ex.submitted = true;
    ex.showResult = true;
    ex.t1 = Date.now();
    clearInterval(state.examTimer);
    tickTimer(ctx);
    ctx.updateDrawerLock();
    updateSubmitBtnText(ctx);
    ctx.renderTabs();
    drawQuiz(ctx);
  }

  return {
    formatSourceHtml,
    extractExamMeta,
    extractExamTerms,
    matchesExamFilter,
    classifyQuestionKind,
    poolForTab,
    orderKey,
    orderedIds,
    getOptionOrder,
    getQById,
    currentList,
    activeBucket,
    activeFlags,
    updateStats,
    drawGrid,
    drawQuiz,
    selectOption,
    checkAnswer,
    toggleFlag,
    moveCur,
    renderExamConfig,
    updateSubmitBtnText,
    submitExam
  };
})();
