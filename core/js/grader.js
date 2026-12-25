window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.Grader = (function () {
  function parseNum(raw) {
    if (raw === null || raw === undefined) return null;
    const s = String(raw).trim()
      .replace(/\s+/g, "")
      .replace(/,/g, ".")
      .replace(/[−–]/g, "-");
    if (!s) return null;

    // Fraction a/b (supports scientific notation numerator/denominator)
    const frac = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\/([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)$/);
    if (frac) {
      const num = parseFloat(frac[1]);
      const den = parseFloat(frac[2]);
      if (!Number.isFinite(num) || !Number.isFinite(den) || den === 0) return null;
      return num / den;
    }

    // Standard decimal or scientific notation (e.g. 1e-3, -2.5E+4, .5)
    if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(s)) {
      const val = parseFloat(s);
      return Number.isFinite(val) ? val : null;
    }
    return null;
  }

  function effectiveType(q) {
    if (!q) return "mc";
    if (q.type === "gen") return q.inputType || (Array.isArray(q.opts) ? (Array.isArray(q.ans) ? "ms" : "mc") : "sa");
    return q.type;
  }

  function isTextSA(q) {
    if (!q || effectiveType(q) !== "sa") return false;
    return q.saMode === "text" || typeof q.ans === "string" || Array.isArray(q.acceptText);
  }

  function normalizeText(raw, caseSensitive) {
    const s = String(raw === null || raw === undefined ? "" : raw).trim().replace(/\s+/g, " ");
    return caseSensitive ? s : s.toLowerCase();
  }

  function hasAnswer(q, pick) {
    const t = effectiveType(q);
    if (t === "essay") return pick === true || pick === "ok" || pick === "review";
    if (t === "mc") return typeof pick === "number";
    if (t === "ms") return Array.isArray(pick) && pick.length > 0;
    return pick !== undefined && pick !== null && String(pick).trim() !== "";
  }

  function grade(q, pick) {
    const t = effectiveType(q);
    if (t === "essay") {
      return pick === true || pick === "ok";
    }
    if (t === "mc") {
      return typeof pick === "number" && pick === q.ans;
    }
    if (t === "ms") {
      if (!Array.isArray(pick) || !Array.isArray(q.ans)) return false;
      const a = [...new Set(pick)].sort((x, y) => x - y);
      const b = [...new Set(q.ans)].sort((x, y) => x - y);
      if (a.length !== b.length) return false;
      return a.every((v, i) => v === b[i]);
    }
    if (isTextSA(q)) {
      const cs = !!q.caseSensitive;
      const userVal = normalizeText(pick, cs);
      if (!userVal) return false;
      const candidates = [];
      if (typeof q.ans === "string") candidates.push(q.ans);
      if (Array.isArray(q.acceptText)) candidates.push(...q.acceptText);
      return candidates.some(c => normalizeText(c, cs) === userVal);
    }
    const v = parseNum(pick);
    if (v === null) return null;
    const tol = typeof q.tol === "number" ? q.tol : 0.01;
    const bound = q.ans === 0 ? 1e-6 : Math.max(1e-12, tol * Math.abs(q.ans));
    return Math.abs(v - q.ans) <= bound;
  }

  function msOptionState(q, pick, idx) {
    const picked = Array.isArray(pick) && pick.includes(idx);
    const expected = Array.isArray(q.ans) && q.ans.includes(idx);
    if (picked && expected) return "right";
    if (picked && !expected) return "wrong";
    if (!picked && expected) return "missed";
    return "neutral";
  }

  const LETTER_REF_RE = /(?:^\s*[A-E]\s*[:.)]\s|\b(?:cả|phương án|đáp án|câu|ở|lựa chọn|ý)\s+[A-E]\b|\b[A-E]\s*(?:và|,|&)\s*[A-E]\b)/i;
  const TAIL_ANCHOR_RE = /^(?:tất cả(?:\s+các)?\s+(?:đáp án|phương án|câu|lựa chọn|ý|phát biểu|điều)(?:\s+(?:trên|ở trên))?(?:\s+đều\s+(?:đúng|sai|chính xác))?|tất cả\s+đều\s+(?:đúng|sai|chính xác)|(?:không có|không)\s+(?:đáp án|phương án|câu|lựa chọn)(?:\s+nào)?(?:\s+(?:trên|ở trên))?(?:\s+(?:đúng|chính xác))?|đáp án khác|phương án khác|(?:các|những)\s+(?:đáp án|phương án)\s+(?:trên|ở trên)\s+đều\s+(?:đúng|sai)|all of the above|none of the above)\s*\.?$/i;
  const BINARY_FIXED_RE = /^(?:đúng|sai|có|không|true|false|yes|no)\s*\.?$/i;

  function computeOptionOrder(q) {
    if (!q || !Array.isArray(q.opts) || q.opts.length < 2) return null;
    const identity = q.opts.map((_, i) => i);
    if (q.shuffleOpts === false) return identity;
    const plains = q.opts.map(o => String(o === null || o === undefined ? "" : o).replace(/<[^>]+>/g, "").trim());
    if (q.opts.length === 2 && plains.every(p => BINARY_FIXED_RE.test(p))) return identity;
    if (plains.some(p => LETTER_REF_RE.test(p))) return identity;

    const movable = [];
    const anchored = [];
    for (let i = 0; i < plains.length; i++) {
      if (TAIL_ANCHOR_RE.test(plains[i])) anchored.push(i);
      else movable.push(i);
    }
    for (let i = movable.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = movable[i];
      movable[i] = movable[j];
      movable[j] = tmp;
    }
    return movable.concat(anchored);
  }

  function formatAnswer(q, optOrder) {
    const LETTERS = "ABCDEFGH";
    const t = effectiveType(q);
    if (t === "essay") return "Bài tự luận (xem lời giải tham khảo bên dưới)";
    if (t === "mc") {
      const dispIdx = Array.isArray(optOrder) ? optOrder.indexOf(q.ans) : q.ans;
      const idx = dispIdx >= 0 ? dispIdx : q.ans;
      return LETTERS[idx] || String(q.ans);
    }
    if (t === "ms") {
      return (q.ans || [])
        .map(origIdx => {
          const d = Array.isArray(optOrder) ? optOrder.indexOf(origIdx) : origIdx;
          return d >= 0 ? d : origIdx;
        })
        .sort((a, b) => a - b)
        .map(i => LETTERS[i] || i)
        .join(", ");
    }
    return q.disp !== undefined ? q.disp : `${q.ans}${q.unit ? " " + q.unit : ""}`;
  }

  return { parseNum, effectiveType, isTextSA, hasAnswer, grade, msOptionState, computeOptionOrder, formatAnswer };
})();
