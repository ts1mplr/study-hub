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

  function formatAnswer(q) {
    const LETTERS = "ABCDEFGH";
    const t = effectiveType(q);
    if (t === "essay") return "Bài tự luận (xem lời giải tham khảo bên dưới)";
    if (t === "mc") return LETTERS[q.ans] || String(q.ans);
    if (t === "ms") return (q.ans || []).slice().sort((a, b) => a - b).map(i => LETTERS[i] || i).join(", ");
    return q.disp !== undefined ? q.disp : `${q.ans}${q.unit ? " " + q.unit : ""}`;
  }

  return { parseNum, effectiveType, isTextSA, hasAnswer, grade, msOptionState, formatAnswer };
})();
