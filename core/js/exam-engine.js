window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Exam = (function () {
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getModePresets(subject) {
    const mockCfg = (subject && subject.features && subject.features.tabs && subject.features.tabs.mock_exam) || {};
    const allChapters = ((subject && subject.chapters) || []).map(c => c.num);
    const defaultMidChs = allChapters.slice(0, Math.max(1, Math.ceil(allChapters.length / 2)));
    const midChs = Array.isArray(mockCfg.midtermChapters) && mockCfg.midtermChapters.length
      ? mockCfg.midtermChapters.filter(n => allChapters.includes(n))
      : defaultMidChs;
    return {
      midterm: {
        label: "Giữa kỳ",
        defaultCount: mockCfg.midtermCount || 25,
        defaultMinutes: mockCfg.midtermMinutes || 45,
        chapters: midChs.length ? midChs : defaultMidChs
      },
      final: {
        label: "Cuối kỳ",
        defaultCount: mockCfg.defaultCount || 40,
        defaultMinutes: mockCfg.defaultMinutes || 60,
        chapters: allChapters
      }
    };
  }

  function createExam(cfg, chapterQs, oldExams, generators) {
    const mode = cfg.examMode === "midterm" ? "midterm" : "final";
    const onlyPhaseOld = !!cfg.onlyPhaseOld;
    const targetPhase = mode === "midterm" ? "gk" : "ck";
    const hasFilter = Array.isArray(cfg.chapters) && cfg.chapters.length > 0;
    const chSet = hasFilter ? new Set(cfg.chapters) : null;
    const pool = [];

    const extractMeta = window.STUDY_HUB.Views
      && window.STUDY_HUB.Views.Quiz
      && window.STUDY_HUB.Views.Quiz.extractExamMeta;

    if (onlyPhaseOld && extractMeta) {
      (oldExams || []).forEach(q => {
        if (q.type === "essay") return;
        const meta = extractMeta(q);
        if (!meta.phases.includes(targetPhase)) return;
        if (!chSet || chSet.has(q.chapter)) pool.push({ kind: "static", q });
      });
    } else {
      (chapterQs || []).forEach(q => {
        if (q.type === "essay") return;
        if (!chSet || chSet.has(q.chapter)) pool.push({ kind: "static", q });
      });
      (oldExams || []).forEach(q => {
        if (q.type === "essay") return;
        if (!chSet || chSet.has(q.chapter)) pool.push({ kind: "static", q });
      });
      if (cfg.includeGen && Array.isArray(generators)) {
        generators.forEach(g => {
          if (!chSet || chSet.has(g.chapter)) pool.push({ kind: "gen", gen: g });
        });
      }
    }

    // Balanced round-robin pick across chapters
    const byCh = {};
    pool.forEach(item => {
      const ch = item.kind === "static" ? item.q.chapter : item.gen.chapter;
      byCh[ch] = byCh[ch] || [];
      byCh[ch].push(item);
    });
    Object.keys(byCh).forEach(ch => { byCh[ch] = shuffle(byCh[ch]); });
    const chKeys = shuffle(Object.keys(byCh));
    const target = Math.min(cfg.count || 40, pool.length);
    const chosen = [];
    let k = 0;
    while (chosen.length < target && chKeys.length > 0) {
      const key = chKeys[k % chKeys.length];
      if (byCh[key].length > 0) chosen.push(byCh[key].pop());
      k++;
      if (chKeys.every(c => byCh[c].length === 0)) break;
    }

    const Grader = window.STUDY_HUB.Grader;
    const items = shuffle(chosen).map((entry, idx) => {
      const base = entry.kind === "gen" ? entry.gen.generate() : entry.q;
      const optOrder = Grader && Grader.computeOptionOrder ? Grader.computeOptionOrder(base) : null;
      return Object.assign({}, base, { examId: `ex_${idx}_${base.id}`, optOrder });
    });

    const durationSec = Math.max(60, (cfg.minutes || 60) * 60);
    return {
      items,
      byId: Object.fromEntries(items.map(q => [q.examId, q])),
      ids: items.map(q => q.examId),
      answers: {},
      flags: {},
      submitted: false,
      showResult: false,
      examMode: mode,
      onlyPhaseOld,
      durationSec,
      t0: Date.now(),
      t1: null
    };
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderConfigHtml(subject, maxAvail, opts) {
    const cfgOpts = opts || {};
    const mode = cfgOpts.mode === "midterm" ? "midterm" : "final";
    const gkOldCount = cfgOpts.gkOldCount || 0;
    const ckOldCount = cfgOpts.ckOldCount || 0;
    const phaseOldCount = mode === "midterm" ? gkOldCount : ckOldCount;
    const presets = getModePresets(subject);
    const activePreset = presets[mode];
    const modeLabel = activePreset.label;
    const prechecked = new Set(activePreset.chapters);

    const chapters = subject.chapters || [];
    const chLabel = subject.chapterLabel || "Chương";
    const hasGen = ((subject.data && subject.data.generators) || []).length > 0;
    const maxInput = Math.max(1, maxAvail);
    const defCount = Math.min(activePreset.defaultCount, maxInput);
    const defMin = activePreset.defaultMinutes;

    const chBoxes = chapters.map(c => `
      <label class="ch-check">
        <input type="checkbox" class="exam-ch-cb" value="${c.num}"${prechecked.has(c.num) ? " checked" : ""}>
        <span><b>${chLabel} ${c.num}</b> · ${c.short || c.title}</span>
      </label>
    `).join("");

    const countPresets = [15, 25, 40].filter(n => n < maxAvail).map(n =>
      `<button type="button" class="btn sm ex-preset-n" data-n="${n}">${n} câu</button>`
    ).join("") + `<button type="button" class="btn sm ex-preset-n" data-n="${maxAvail}">Tất cả (${maxAvail})</button>`;

    const rangeLabel = chapters.length
      ? `Phạm vi (${chLabel} ${chapters[0].num} – ${chapters[chapters.length - 1].num})`
      : "Phạm vi";

    const onlyPhaseHtml = phaseOldCount > 0 ? `
      <label style="display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13.5px;cursor:pointer">
        <input type="checkbox" id="exOnlyPhaseOld" style="accent-color:var(--acc);width:15px;height:15px">
        <span>Chỉ bốc từ ngân hàng <b>Đề ${modeLabel} cũ</b> (${phaseOldCount} câu trắc nghiệm)</span>
      </label>` : "";

    return `
      <div class="exam-cfg-wrap">
        <div class="card">
          <div class="exam-mode-tabs" role="tablist" aria-label="Chọn chế độ thi thử">
            <button type="button" role="tab" aria-selected="${mode === "midterm" ? "true" : "false"}" class="exam-mode-tab${mode === "midterm" ? " on" : ""}" data-mode="midterm">📝 Thi thử Giữa kỳ</button>
            <button type="button" role="tab" aria-selected="${mode === "final" ? "true" : "false"}" class="exam-mode-tab${mode === "final" ? " on" : ""}" data-mode="final">🎓 Thi thử Cuối kỳ</button>
          </div>
          <div class="meta">
            <span class="tag t-ch">Thi thử ${modeLabel} · ${subject.code}</span>
            <span class="tag">Ngân hàng hiện có: ${maxAvail} câu</span>
          </div>
          <h2 style="margin:0 0 8px">Cấu hình đề thi thử ${modeLabel} · ${subject.name}</h2>
          <p style="margin:0;color:var(--mute);font-size:14px">
            Đề thi được bốc cân bằng tỷ trọng giữa các phần đã chọn (không gồm bài tự luận).
            Trong lúc làm bài, toàn bộ nhãn <b>Chương</b>, <b>Chủ đề</b>, <b>Dạng câu</b>, <b>Nguồn đề</b>, <b>Gợi ý</b>, <b>Lời giải</b> và <b>Ngăn kéo công thức</b> đều bị ẩn như một bài thi thật — chỉ hiện lại đầy đủ sau khi nộp bài.
          </p>
          <div class="exam-cfg-grid">
            <div class="field">
              <label for="exCount">Số câu hỏi</label>
              <input type="number" id="exCount" min="1" max="${maxInput}" value="${defCount}" style="width:100%">
              <div class="preset-row">${countPresets}</div>
            </div>
            <div class="field">
              <label for="exMinutes">Thời gian làm bài (phút)</label>
              <input type="number" id="exMinutes" min="1" max="180" value="${defMin}" style="width:100%">
              <div class="preset-row">
                <button type="button" class="btn sm ex-preset-t" data-t="15">15 phút</button>
                <button type="button" class="btn sm ex-preset-t" data-t="30">30 phút</button>
                <button type="button" class="btn sm ex-preset-t" data-t="45">45 phút</button>
                <button type="button" class="btn sm ex-preset-t" data-t="60">60 phút</button>
                <button type="button" class="btn sm ex-preset-t" data-t="90">90 phút</button>
              </div>
            </div>
          </div>

          <div class="field" style="margin-top:14px">
            <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span>${rangeLabel}</span>
              <span>
                <button type="button" class="btn sm" id="exChAll">Chọn tất cả</button>
                <button type="button" class="btn sm" id="exChNone">Bỏ chọn</button>
              </span>
            </label>
            <div class="ch-checks">${chBoxes}</div>
          </div>

          ${onlyPhaseHtml}

          ${hasGen ? `
          <label style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:13.5px;cursor:pointer" id="exIncludeGenWrap">
            <input type="checkbox" id="exIncludeGen" checked style="accent-color:var(--acc);width:15px;height:15px">
            <span>Trộn thêm bài tập tính toán đổi số động vào đề thi</span>
          </label>` : ""}

          <div class="err" id="exCfgErr"></div>
          <div class="actions" style="margin-top:12px">
            <button type="button" class="btn pri" id="exStartBtn" style="padding:10px 22px;font-size:15px">Bắt đầu thi thử ${modeLabel} →</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderResultHtml(exam, chapters, chapterLabel) {
    const chLbl = chapterLabel || "Ch.";
    const byCh = {};
    let ok = 0;
    exam.ids.forEach(id => {
      const q = exam.byId[id];
      const ch = q.chapter;
      byCh[ch] = byCh[ch] || [0, 0];
      byCh[ch][1]++;
      if (exam.answers[id] && exam.answers[id].ok) {
        byCh[ch][0]++;
        ok++;
      }
    });
    const total = exam.ids.length;
    const score = total > 0 ? ((10 * ok) / total).toFixed(2) : "0.00";
    const elapsed = Math.floor(((exam.t1 || Date.now()) - exam.t0) / 1000);
    const chMap = Object.fromEntries((chapters || []).map(c => [c.num, c]));
    const modeHeading = exam.examMode === "midterm" ? "GIỮA KỲ" : "CUỐI KỲ";

    const rows = Object.keys(byCh).map(Number).sort((a, b) => a - b).map(ch => {
      const [a, b] = byCh[ch];
      const pct = Math.round((100 * a) / b);
      const c = chMap[ch];
      return `<tr>
        <td><b>${chLbl} ${ch}</b> · ${c ? (c.short || c.title) : ""}</td>
        <td class="num">${a} / ${b}</td>
        <td class="num" style="color:${pct >= 70 ? "var(--ok)" : (pct >= 50 ? "var(--warn)" : "var(--bad)")}"><b>${pct}%</b></td>
      </tr>`;
    }).join("");

    return `
      <div class="result">
        <div style="color:var(--mute);font-weight:600">KẾT QUẢ BÀI THI THỬ ${modeHeading}</div>
        <div class="big">${score} / 10</div>
        <div class="result-sub">
          Đúng <b>${ok}</b> / ${total} câu (${total ? Math.round((100 * ok) / total) : 0}%) · Thời gian làm: <b>${formatMMSS(elapsed)}</b>
        </div>
        <table>
          <thead><tr><th>Chương / Phần</th><th class="num">Số câu đúng</th><th class="num">Tỷ lệ</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="actions" style="justify-content:center;margin-top:22px">
          <button type="button" class="btn pri" id="exReviewBtn">Xem lại từng câu &amp; lời giải</button>
          <button type="button" class="btn" id="exNewBtn">Cấu hình đề mới</button>
        </div>
      </div>
    `;
  }

  return { getModePresets, createExam, formatMMSS, renderConfigHtml, renderResultHtml };
})();
