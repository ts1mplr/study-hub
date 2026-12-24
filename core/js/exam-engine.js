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

  function createExam(cfg, chapterQs, oldExams, generators) {
    const hasFilter = Array.isArray(cfg.chapters) && cfg.chapters.length > 0;
    const chSet = hasFilter ? new Set(cfg.chapters) : null;
    const pool = [];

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

    const items = shuffle(chosen).map((entry, idx) => {
      const base = entry.kind === "gen" ? entry.gen.generate() : entry.q;
      return Object.assign({}, base, { examId: `ex_${idx}_${base.id}` });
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

  function renderConfigHtml(subject, maxAvail) {
    const chapters = subject.chapters || [];
    const chLabel = subject.chapterLabel || "Chương";
    const mockCfg = (subject.features && subject.features.tabs && subject.features.tabs.mock_exam) || {};
    const defCount = Math.min(mockCfg.defaultCount || 40, Math.max(1, maxAvail));
    const defMin = mockCfg.defaultMinutes || 60;
    const hasGen = ((subject.data && subject.data.generators) || []).length > 0;
    const maxInput = Math.max(1, maxAvail);

    const chBoxes = chapters.map(c => `
      <label class="ch-check">
        <input type="checkbox" class="exam-ch-cb" value="${c.num}" checked>
        <span><b>${chLabel} ${c.num}</b> · ${c.short || c.title}</span>
      </label>
    `).join("");

    const countPresets = [15, 25, 40].filter(n => n < maxAvail).map(n =>
      `<button type="button" class="btn sm ex-preset-n" data-n="${n}">${n} câu</button>`
    ).join("") + `<button type="button" class="btn sm ex-preset-n" data-n="${maxAvail}">Tất cả (${maxAvail})</button>`;

    const rangeLabel = chapters.length
      ? `Phạm vi (${chLabel} ${chapters[0].num} – ${chapters[chapters.length - 1].num})`
      : "Phạm vi";

    return `
      <div class="exam-cfg-wrap">
        <div class="card">
          <div class="meta">
            <span class="tag t-ch">Thi thử · ${subject.code}</span>
            <span class="tag">Ngân hàng hiện có: ${maxAvail} câu</span>
          </div>
          <h2 style="margin:0 0 8px">Cấu hình đề thi thử ${subject.name}</h2>
          <p style="margin:0;color:var(--mute);font-size:14px">
            Đề thi được bốc cân bằng tỷ trọng giữa các phần đã chọn (gồm Chọn 1, Chọn nhiều, Trả lời ngắn).
            Trong lúc làm bài, <b>Gợi ý</b>, <b>Lời giải</b> và <b>Ngăn kéo công thức</b> sẽ bị khóa cho tới khi nộp bài hoặc hết giờ.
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

          ${hasGen ? `
          <label style="display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13.5px;cursor:pointer">
            <input type="checkbox" id="exIncludeGen" checked style="accent-color:var(--acc);width:15px;height:15px">
            <span>Trộn thêm bài tập tính toán đổi số động vào đề thi</span>
          </label>` : ""}

          <div class="err" id="exCfgErr"></div>
          <div class="actions" style="margin-top:12px">
            <button type="button" class="btn pri" id="exStartBtn" style="padding:10px 22px;font-size:15px">Bắt đầu thi thử →</button>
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
        <div style="color:var(--mute);font-weight:600">KẾT QUẢ BÀI THI THỬ</div>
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

  return { createExam, formatMMSS, renderConfigHtml, renderResultHtml };
})();
