window.STUDY_HUB = window.STUDY_HUB || {};

window.STUDY_HUB.MathUtils = (function () {
  // Abramowitz & Stegun 7.1.26 approximation for erfc(x), max error ~1.5e-7
  function erfc(x) {
    if (x < 0) return 2 - erfc(-x);
    const t = 1 / (1 + 0.3275911 * x);
    const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741;
    const a4 = -1.453152027, a5 = 1.061405429;
    const poly = ((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t;
    return poly * Math.exp(-x * x);
  }

  function Q(x) {
    return 0.5 * erfc(x / Math.SQRT2);
  }

  function fmtSci(v) {
    if (!Number.isFinite(v)) return "—";
    if (v === 0) return "0";
    if (Math.abs(v) >= 1e-3 && Math.abs(v) < 1e5) return v.toPrecision(5).replace(/\.?0+$/, "");
    return v.toExponential(4);
  }

  function dbToLin(db) {
    return Math.pow(10, db / 10);
  }

  function linToDb(x) {
    if (!Number.isFinite(x) || x <= 0) return NaN;
    return 10 * Math.log10(x);
  }

  return { erfc, Q, fmtSci, dbToLin, linToDb };
})();
