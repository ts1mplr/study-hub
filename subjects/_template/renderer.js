// Optional custom visual renderer hook for this subject.
// Return an HTML/SVG string to handle a custom `spec.kind`,
// or return "" to fall back to core Media (code, image, table, html).
window.STUDY_HUB_TEMPLATE_RENDERER = function (spec) {
  if (!spec || typeof spec !== "object") return "";
  return "";
};
