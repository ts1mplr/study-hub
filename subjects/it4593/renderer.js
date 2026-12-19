// Thin adapter delegating IT4593 diagram rendering to shared/signal-kit/svg-renderer.js
// (also directly reusable by Signal Processing / DSP subjects).
window.IT4593 = window.IT4593 || {};
window.IT4593.SVG = window.STUDY_HUB && window.STUDY_HUB.Shared && window.STUDY_HUB.Shared.SignalSVG
  ? window.STUDY_HUB.Shared.SignalSVG
  : { render: function () { return ""; } };
window.STUDY_HUB_IT4593_RENDERER = window.IT4593.SVG.render;
