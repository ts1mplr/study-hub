#!/usr/bin/env node
/**
 * Study Hub — Automated Audit & Pre-Push Proof Gate
 *
 * Usage:
 *   node scripts/audit_and_proof.mjs --write-proof   # Run full audit & write PROOF_AUDIT.md
 *   node scripts/audit_and_proof.mjs --check-proof   # Enforce valid & fresh proof (used by git pre-push hook)
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const HUB = path.resolve(__dirname, "..");
const PROOF_PATH = path.join(HUB, "PROOF_AUDIT.md");
const MODE = process.argv.includes("--write-proof")
  ? "write"
  : process.argv.includes("--check-proof")
  ? "check"
  : "verify";

const manifest = JSON.parse(fs.readFileSync(path.join(HUB, "subjects/manifest.json"), "utf8"));
const enabledSubjects = manifest.subjects.filter(s => s.enabled);

const CORE_SCRIPTS = [
  "core/js/registry.js",
  "core/js/grader.js",
  "core/js/math-utils.js",
  "core/js/media-renderer.js",
  "core/js/drawer.js",
  "core/js/exam-engine.js",
  "core/js/store.js",
  "core/js/supabase-config.js",
  "core/js/cloud-sync.js",
  "core/js/views/hub-view.js",
  "core/js/views/quiz-view.js",
  "core/js/views/flashcard-view.js",
  "core/js/views/theory-view.js",
  "core/js/views/modals-view.js",
  "core/js/app.js",
  "shared/signal-kit/svg-renderer.js",
];

function computeContentHash() {
  const h = crypto.createHash("sha256");
  const files = [
    "subjects/manifest.json",
    "core/js/grader.js",
    "core/js/registry.js",
    "core/js/exam-engine.js",
    "core/js/views/quiz-view.js",
    "shared/signal-kit/svg-renderer.js",
  ];
  for (const s of enabledSubjects) {
    for (const rel of s.scripts) {
      if (!files.includes(rel)) files.push(rel);
    }
  }
  files.sort();
  for (const rel of files) {
    const full = path.join(HUB, rel);
    if (!fs.existsSync(full)) continue;
    const raw = fs.readFileSync(full, "utf8").replace(/\r\n/g, "\n");
    h.update(rel + "\n");
    h.update(raw + "\n");
  }
  return h.digest("hex").slice(0, 16);
}

const errors = [];
const warnings = [];
function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

// 1. Syntax check & zero nullish coalescing (` ?? `) in core + shared + enabled subjects
const checkedScripts = [...CORE_SCRIPTS];
for (const s of enabledSubjects) {
  for (const rel of s.scripts) {
    if (!checkedScripts.includes(rel)) checkedScripts.push(rel);
  }
}
for (const rel of checkedScripts) {
  const full = path.join(HUB, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing script: ${rel}`);
    continue;
  }
  try {
    execFileSync(process.execPath, ["--check", full], { stdio: "pipe" });
  } catch (e) {
    fail(`Syntax error in ${rel}: ${e.stderr.toString().trim()}`);
  }
  const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
  lines.forEach((ln, idx) => {
    if (/\s\?\?\s/.test(ln)) {
      fail(`Disallowed '??' operator in ${rel}:${idx + 1}`);
    }
  });
}

// 2. Load core + vendor KaTeX + all enabled subjects into Node VM
const filteredConsole = {
  log: console.log.bind(console),
  error: console.error.bind(console),
  info: console.info.bind(console),
  warn: function (...args) {
    const first = String(args[0] || "");
    if (first.indexOf("No character metrics for ") === 0) return;
    console.warn(...args);
  },
};
const sandbox = {
  window: {},
  console: filteredConsole,
  Math,
  Date,
  Object,
  Array,
  String,
  Number,
  Boolean,
  RegExp,
  JSON,
  parseFloat,
  parseInt,
  isNaN,
  isFinite,
  encodeURIComponent,
  decodeURIComponent,
  addEventListener: () => {},
  scrollTo: () => {},
  getComputedStyle: () => ({ position: "sticky" }),
  document: {
    getElementById: () => null,
    querySelector: () => ({ getBoundingClientRect: () => ({ height: 56 }) }),
  },
};
sandbox.window = sandbox;
const ctx = vm.createContext(sandbox);

// Load KaTeX for strict LaTeX validation
vm.runInContext(fs.readFileSync(path.join(HUB, "vendor/katex/katex.min.js"), "utf8"), ctx, { filename: "katex.min.js" });
const katex = sandbox.katex || sandbox.window.katex;

for (const rel of [
  "core/js/registry.js",
  "core/js/grader.js",
  "core/js/exam-engine.js",
  "core/js/math-utils.js",
  "core/js/media-renderer.js",
  "shared/signal-kit/svg-renderer.js",
  "core/js/views/quiz-view.js",
  "core/js/views/theory-view.js",
]) {
  vm.runInContext(fs.readFileSync(path.join(HUB, rel), "utf8"), ctx, { filename: rel });
}
if (!sandbox.STUDY_HUB.Drawer) {
  sandbox.STUDY_HUB.Drawer = { syncChapter: () => {} };
}
for (const s of enabledSubjects) {
  for (const rel of s.scripts) {
    vm.runInContext(fs.readFileSync(path.join(HUB, rel), "utf8"), ctx, { filename: rel });
  }
}

const Registry = sandbox.STUDY_HUB.Registry;
const Grader = sandbox.STUDY_HUB.Grader;
const Media = sandbox.STUDY_HUB.Media;

// Smoke test Quiz view source formatting & exam-term extraction (prevents out-of-scope Media ReferenceError)
try {
  const srcOut = sandbox.STUDY_HUB.Views.Quiz.formatSourceHtml("LectureNotes Câu 1.1 · Quiz 20251 · <tag>");
  if (!srcOut.includes("src-chip is-exam") || !srcOut.includes("&lt;tag&gt;")) {
    fail("Quiz.formatSourceHtml output invalid: " + srcOut);
  }
  const terms = sandbox.STUDY_HUB.Views.Quiz.extractExamTerms({ source: "Đề CK 20241 · #3285" });
  if (!Array.isArray(terms) || terms.length !== 1 || terms[0] !== "20241") {
    fail("Quiz.extractExamTerms output invalid: " + JSON.stringify(terms));
  }
  const mf = sandbox.STUDY_HUB.Views.Quiz.matchesExamFilter;
  if (mf({ source: "Đề CK 20231 · #902042 & CK 20232 · #42e9ea" }, "ck", "20232") !== true) {
    fail("Quiz.matchesExamFilter failed ck:20232 positive case");
  }
  if (mf({ source: "Đề CK 20231 · #902042 & CK 20232 · #42e9ea" }, "gk", "20231") !== false) {
    fail("Quiz.matchesExamFilter leaked CK 20231 into gk:20231");
  }
  if (mf({ source: "Đề GK2 20231 · Đề 01 Q20" }, "gk", "20231") !== true) {
    fail("Quiz.matchesExamFilter failed gk2:20231 positive case");
  }
  const exTest = sandbox.STUDY_HUB.Exam.createExam(
    { count: 10, minutes: 30, chapters: [1], includeGen: false },
    [{ id: "t_mc", chapter: 1, type: "mc", q: "Q", opts: ["A", "B"], ans: 0 }, { id: "t_es", chapter: 1, type: "essay", q: "E", exp: "S" }],
    [{ id: "o_es", chapter: 1, type: "essay", q: "OE", exp: "OS" }],
    []
  );
  if (exTest.items.some(it => it.type === "essay") || exTest.items.length !== 1) {
    fail("Exam.createExam failed to exclude type: 'essay' questions");
  }
  const midTest = sandbox.STUDY_HUB.Exam.createExam(
    { count: 10, minutes: 45, chapters: [1, 2], includeGen: false, examMode: "midterm", onlyPhaseOld: true },
    [{ id: "ch_mc", chapter: 1, type: "mc", source: "LectureNotes Câu 1.1", q: "Q", opts: ["A", "B"], ans: 0 }],
    [
      { id: "gk_mc", chapter: 1, type: "mc", source: "Đề GK 20242 · #1", q: "GK", opts: ["A", "B"], ans: 0 },
      { id: "gk_es", chapter: 1, type: "essay", source: "Đề GK1 20231 · Tự luận", q: "GE", exp: "S" },
      { id: "ck_mc", chapter: 2, type: "mc", source: "Đề CK 20241 · #2", q: "CK", opts: ["A", "B"], ans: 0 },
    ],
    []
  );
  if (midTest.examMode !== "midterm" || midTest.items.length !== 1 || midTest.items[0].id !== "gk_mc") {
    fail("Exam.createExam midterm onlyPhaseOld failed: " + JSON.stringify(midTest.items.map(x => x.id)));
  }
  const mockPinState = {
    tab: "practice_exam",
    tab2Sub: "old",
    pinnedId: "q1",
    orders: {},
    filters: { ch: "all", phase: "all", term: "all", type: "all", status: "todo" },
    answers: { q1: { checked: true, ok: true } },
    flags: {},
    genCache: {},
    subject: {
      data: {
        chapterQuestionsFlat: [],
        theoryQuiz: [],
        generators: [],
        oldExams: [
          { id: "q1", chapter: 1, type: "mc", source: "Đề CK 20241" },
          { id: "q2", chapter: 1, type: "mc", source: "Đề CK 20241" },
          { id: "q3", chapter: 1, type: "mc", source: "Đề CK 20241" },
        ],
      },
    },
  };
  const pinnedTodo = sandbox.STUDY_HUB.Views.Quiz.currentList(mockPinState);
  if (JSON.stringify(pinnedTodo) !== JSON.stringify(["q1", "q2", "q3"])) {
    fail("Quiz.currentList failed to keep pinnedId='q1' under status='todo': " + JSON.stringify(pinnedTodo));
  }
  mockPinState.pinnedId = null;
  const unpinnedTodo = sandbox.STUDY_HUB.Views.Quiz.currentList(mockPinState);
  if (JSON.stringify(unpinnedTodo) !== JSON.stringify(["q2", "q3"]) || unpinnedTodo.indexOf("q2") !== 0) {
    fail("Quiz.currentList unpinned todo mismatch: " + JSON.stringify(unpinnedTodo));
  }
  mockPinState.filters.status = "bad";
  mockPinState.pinnedId = "q1";
  const pinnedBad = sandbox.STUDY_HUB.Views.Quiz.currentList(mockPinState);
  if (JSON.stringify(pinnedBad) !== JSON.stringify(["q1"])) {
    fail("Quiz.currentList failed to keep pinnedId='q1' under status='bad': " + JSON.stringify(pinnedBad));
  }
  const ordRef = Grader.computeOptionOrder({ type: "mc", opts: ["X", "Y", "Cả A và B đều đúng.", "Cả A và B đều sai."], ans: 2 });
  if (JSON.stringify(ordRef) !== "[0,1,2,3]") fail("computeOptionOrder should lock letter-ref opts: " + JSON.stringify(ordRef));
  const ordBin = Grader.computeOptionOrder({ type: "mc", opts: ["Đúng", "Sai"], ans: 0 });
  if (JSON.stringify(ordBin) !== "[0,1]") fail("computeOptionOrder should lock binary True/False opts: " + JSON.stringify(ordBin));
  for (let i = 0; i < 20; i++) {
    const ordTail = Grader.computeOptionOrder({ type: "mc", opts: ["Một", "Hai", "Ba", "Tất cả các đáp án trên đều đúng."], ans: 3 });
    if (ordTail[3] !== 3 || JSON.stringify(ordTail.slice(0, 3).sort()) !== "[0,1,2]") {
      fail("computeOptionOrder broke tail anchor: " + JSON.stringify(ordTail));
    }
  }
  if (Grader.formatAnswer({ type: "mc", opts: ["a", "b", "c", "d"], ans: 0 }, [2, 3, 0, 1]) !== "C") {
    fail("formatAnswer(mc, optOrder) mismatch");
  }
  if (Grader.formatAnswer({ type: "ms", opts: ["a", "b", "c", "d"], ans: [0, 3] }, [2, 3, 0, 1]) !== "B, C") {
    fail("formatAnswer(ms, optOrder) mismatch");
  }
  const cqk = sandbox.STUDY_HUB.Views.Quiz.classifyQuestionKind;
  if (cqk({ type: "mc", kind: "calc" }) !== "calc") fail("classifyQuestionKind explicit kind='calc' failed");
  if (cqk({ type: "sa", ans: 42 }) !== "calc") fail("classifyQuestionKind numeric sa failed");
  if (cqk({ type: "mc" }) !== "theory") fail("classifyQuestionKind default mc failed");
  const mockSplitSubj = {
    data: {
      chapterQuestionsFlat: [], theoryQuiz: [], generators: [],
      oldExams: [
        { id: "ot1", type: "mc", q: "T" },
        { id: "oc1", type: "mc", kind: "calc", q: "C" },
        { id: "oc2", type: "sa", ans: 5, q: "S" },
        { id: "oe1", type: "essay", q: "E" },
      ],
    },
  };
  const ptTheory = sandbox.STUDY_HUB.Views.Quiz.poolForTab({ tab: "practice_exam", tab2Sub: "old_theory", subject: mockSplitSubj, genCache: {} });
  const ptCalc = sandbox.STUDY_HUB.Views.Quiz.poolForTab({ tab: "practice_exam", tab2Sub: "old_calc", subject: mockSplitSubj, genCache: {} });
  if (JSON.stringify(ptTheory.map(x => x.id)) !== '["ot1"]') fail("poolForTab old_theory mismatch: " + JSON.stringify(ptTheory.map(x => x.id)));
  if (JSON.stringify(ptCalc.map(x => x.id)) !== '["oc1","oc2"]') fail("poolForTab old_calc mismatch: " + JSON.stringify(ptCalc.map(x => x.id)));
} catch (e) {
  fail("Quiz view smoke test threw: " + e.message);
}

// Verify grader tiny-number fix
{
  const tinyQ = { type: "sa", ans: 9.006e-9, tol: 0.03 };
  if (!Grader.grade(tinyQ, "9.01e-9")) fail("Grader failed valid tiny scientific notation answer 9.01e-9");
  if (Grader.grade(tinyQ, "0")) fail("Grader wrongly accepted '0' for tiny nonzero answer 9.006e-9");
}

// 3. Per-subject deep audit
const OCR_LEAK_RE = /Tr\s*ở\s*lại\s*lộ\s*trình|developer\.android\.com\/courses\/pathways|Bài học \d+:.*Tr\s*ở|Điền vào chỗ trống Nhập một hoặc nhiều từ|\u0323|Retrot(?![a-z])|\bhiển th(?![ịi])|\bgiá tr(?![ịiựả])|d\s+ch vụ|RecylerView|RecycleView|Acitivity|ImageButon|graddle|trìn h đơn|Sta a new Android|Add RTL suppo(?![a-z])|Đúng hay dai:/i;
const RAW_MD_RE = /`[^`]+`|\*\*[^*]+\*\*/;
const ALLOWED_HTML_TAG = /^<\/?(?:b|i|code|br|ul|ol|li|p|span|strong|em|sup|sub|div|h[1-6]|table|thead|tbody|tr|th|td|details|summary|hr|pre)\b/i;

const subjectReports = [];
let totalStaticAll = 0;
let totalGensAll = 0;
let totalGenRunsAll = 0;
let totalKatexExprs = 0;
let totalVisualsAll = 0;

for (const subj of Registry.getSubjects()) {
  const sMeta = enabledSubjects.find(x => x.id === subj.id) || {};
  const useKatex = subj.features.katex !== false;
  const isQaOnly = subj.profile === "qa_only"
    || (subj.features && subj.features.tabs && subj.features.tabs.theory && subj.features.tabs.theory.enabled === false);
  const allStatic = [
    ...subj.data.chapterQuestionsFlat,
    ...subj.data.oldExams,
    ...subj.data.theoryQuiz,
  ];
  const seenIds = new Set();
  const chStats = [];
  let subjVisuals = 0;
  let subjKatex = 0;
  let subjGenRuns = 0;

  // Helper: check LaTeX expressions in string (decode HTML entities like &lt;/&gt;/&amp; inside math just like DOM textContent does)
  function decodeMathEntities(expr) {
    return expr.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }
  function checkLatex(str, label) {
    if (!useKatex || !str) return;
    const s = String(str);
    // Display $$...$$ first
    const dispRe = /\$\$([\s\S]*?)\$\$/g;
    let stripped = s.replace(dispRe, (_, expr) => {
      try {
        katex.renderToString(decodeMathEntities(expr), { displayMode: true, throwOnError: true, strict: false });
        subjKatex++;
      } catch (e) {
        fail(`${subj.code} ${label}: KaTeX display error '${expr.slice(0, 40)}': ${e.message}`);
      }
      return " ";
    });
    const inlRe = /\$([^$]+)\$/g;
    let m;
    while ((m = inlRe.exec(stripped)) !== null) {
      try {
        katex.renderToString(decodeMathEntities(m[1]), { displayMode: false, throwOnError: true, strict: false });
        subjKatex++;
      } catch (e) {
        fail(`${subj.code} ${label}: KaTeX inline error '${m[1].slice(0, 40)}': ${e.message}`);
      }
    }
  }

  // Helper: enforce readable display math instead of dense inline equations
  function checkQuestionMathReadability(str, label) {
    if (!useKatex || !str) return;
    const s = String(str);
    if (/\$\s*\(mod\s+\d+\)/i.test(s)) {
      fail(`${subj.code} ${label}: trailing '(mod N)' outside math — wrap each equation in \\begin{cases}...\\end{cases} with \\;(\\text{mod } N)`);
    }
    const stripped = s.replace(/\$\$[\s\S]*?\$\$/g, " ");
    if (/\$[^$]+=[^$]+\$,\s*\$[^$]+=[^$]+\$,\s*\$[^$]+=[^$]+\$/.test(stripped)) {
      fail(`${subj.code} ${label}: 3+ inline equations chained with commas — move into $$...$$ block`);
    }
    const inlRe = /\$([^$]+)\$/g;
    let m;
    while ((m = inlRe.exec(stripped)) !== null) {
      const expr = m[1];
      if (/\\begin\{(?:cases|aligned)\}/.test(expr)) {
        fail(`${subj.code} ${label}: \\begin{cases/aligned} must use display math $$...$$`);
      }
      const eqCount = (expr.match(/=/g) || []).length;
      if (eqCount >= 2 && expr.length > 55) {
        fail(`${subj.code} ${label}: dense multi-equation inline math (${expr.length} chars, ${eqCount} '=') — move into $$...$$`);
      }
    }
  }

  // Helper: text quality checks
  function checkText(str, label, opts) {
    if (!str) return;
    const s = String(str);
    const allowCourseUrl = !!(opts && opts.allowCourseUrl);
    const mOcr = s.match(OCR_LEAK_RE);
    if (mOcr && !(allowCourseUrl && /developer\.android\.com\/courses\/pathways/i.test(mOcr[0]))) {
      fail(`${subj.code} ${label}: OCR/PDF leak pattern matched: "${mOcr[0]}"`);
    }
    if (RAW_MD_RE.test(s)) {
      fail(`${subj.code} ${label}: Raw Markdown backtick/bold found in HTML field: "${s.match(RAW_MD_RE)[0].slice(0, 40)}"`);
    }
    if (!useKatex) {
      const tags = s.match(/<[^>]+>/g) || [];
      for (const tg of tags) {
        if (!ALLOWED_HTML_TAG.test(tg)) {
          fail(`${subj.code} ${label}: Unescaped non-HTML tag '${tg}'`);
        }
      }
    }
  }

  function checkVisual(vis, label) {
    if (!vis) return;
    const html = Media.render(vis, subj);
    if (!html || html.trim().length < 10) {
      fail(`${subj.code} ${label}: visual rendered empty`);
      return;
    }
    if (html.includes("<svg")) {
      const opens = (html.match(/<svg\b/g) || []).length;
      const closes = (html.match(/<\/svg>/g) || []).length;
      if (opens !== closes) fail(`${subj.code} ${label}: unbalanced <svg> tags`);
    }
    subjVisuals++;
  }

  // Check unique IDs across flashcards & generators too
  for (const g of subj.data.generators) {
    if (seenIds.has(g.id)) fail(`${subj.code}: duplicate generator id ${g.id}`);
    seenIds.add(g.id);
  }
  for (const fc of subj.data.flashcards) {
    if (seenIds.has(fc.id)) fail(`${subj.code}: duplicate flashcard id ${fc.id}`);
    seenIds.add(fc.id);
    checkLatex(fc.frontBody, `${fc.id}.frontBody`);
    checkLatex(fc.backHtml, `${fc.id}.backHtml`);
  }

  // Check every static question
  for (const q of allStatic) {
    if (!q.id) { fail(`${subj.code}: question missing id`); continue; }
    if (seenIds.has(q.id)) fail(`${subj.code}: duplicate id ${q.id}`);
    seenIds.add(q.id);

    const et = Grader.effectiveType(q);
    if (et === "essay") {
      if (!String(q.q || "").trim()) fail(`${subj.code} ${q.id}: essay missing q`);
      if (!String(q.exp || "").trim()) fail(`${subj.code} ${q.id}: essay missing exp`);
      if (Array.isArray(q.opts) && q.opts.length > 0) fail(`${subj.code} ${q.id}: essay must not define opts`);
      if (Grader.grade(q, "ok") !== true) fail(`${subj.code} ${q.id}: essay grade('ok') must be true`);
      if (Grader.grade(q, "review") !== false) fail(`${subj.code} ${q.id}: essay grade('review') must be false`);
      if (Grader.hasAnswer(q, "") !== false) fail(`${subj.code} ${q.id}: essay hasAnswer('') must be false`);
    } else if (et === "mc") {
      if (!Array.isArray(q.opts) || q.opts.length < 2) { fail(`${subj.code} ${q.id}: invalid opts`); continue; }
      if (typeof q.ans !== "number" || q.ans < 0 || q.ans >= q.opts.length) {
        fail(`${subj.code} ${q.id}: out-of-range mc ans=${q.ans}`); continue;
      }
      if (!Grader.grade(q, q.ans)) fail(`${subj.code} ${q.id}: correct mc ans failed grade()`);
      const wrong = (q.ans + 1) % q.opts.length;
      if (Grader.grade(q, wrong)) fail(`${subj.code} ${q.id}: wrong mc ans passed grade()`);
      // Exact duplicate options check (case-sensitive to preserve math signs like T-t vs t-T)
      const trimmedOpts = q.opts.map(o => String(o).trim());
      if (new Set(trimmedOpts).size !== trimmedOpts.length) {
        fail(`${subj.code} ${q.id}: duplicate option text detected`);
      }
      // Consistency between "Đáp án ...: <b>...</b>" and opts[ans]
      if (q.exp) {
        const em = q.exp.match(/Đáp án[^:]*:\s*<b>([\s\S]*?)<\/b>/);
        if (em && em[1].trim() !== q.opts[q.ans].trim()) {
          fail(`${subj.code} ${q.id}: exp bold answer '${em[1]}' !== opts[${q.ans}] '${q.opts[q.ans]}'`);
        }
      }
    } else if (et === "ms") {
      if (!Array.isArray(q.opts) || q.opts.length < 2) { fail(`${subj.code} ${q.id}: invalid opts`); continue; }
      if (!Array.isArray(q.ans) || q.ans.length < 1) { fail(`${subj.code} ${q.id}: invalid ms ans`); continue; }
      if (new Set(q.ans).size !== q.ans.length) fail(`${subj.code} ${q.id}: duplicate index in ms ans`);
      for (const a of q.ans) {
        if (typeof a !== "number" || a < 0 || a >= q.opts.length) fail(`${subj.code} ${q.id}: ms ans index out of bounds: ${a}`);
      }
      if (!Grader.grade(q, q.ans)) fail(`${subj.code} ${q.id}: correct ms ans failed grade()`);
      if (q.ans.length > 0 && Grader.grade(q, q.ans.slice(0, -1))) {
        fail(`${subj.code} ${q.id}: incomplete ms ans passed grade()`);
      }
    } else if (et === "sa") {
      if (!Grader.grade(q, String(q.ans))) fail(`${subj.code} ${q.id}: correct sa ans '${q.ans}' failed grade()`);
      if (q.saMode === "text" && Array.isArray(q.acceptText)) {
        for (const alt of q.acceptText) {
          if (!Grader.grade(q, alt)) fail(`${subj.code} ${q.id}: acceptText '${alt}' failed grade()`);
        }
      } else if (typeof q.ans === "number" && q.ans !== 0) {
        if (Grader.grade(q, "0")) fail(`${subj.code} ${q.id}: wrong numeric '0' passed grade() for ans=${q.ans}`);
      }
      if (Grader.grade(q, "__INVALID_WRONG_XYZ__")) fail(`${subj.code} ${q.id}: wrong sa ans passed grade()`);
    } else {
      fail(`${subj.code} ${q.id}: unsupported effectiveType=${et}`);
    }

    checkText(q.q, `${q.id}.q`);
    checkText(q.hint, `${q.id}.hint`);
    checkText(q.exp, `${q.id}.exp`);
    const qExpRaw = String(q.exp || "").trim();
    if (!qExpRaw) {
      fail(`${subj.code} ${q.id}: missing exp`);
    } else if (
      !isQaOnly && et !== "essay" && (
        /^Đáp án (?:chính xác|đúng)(?: là)?:\s*<b>[\s\S]*?<\/b>\.?\s*$/i.test(qExpRaw) ||
        /^Các đáp án đúng(?: gồm| là)?:\s*(?:<b>[\s\S]*?<\/b>[;, ]*)+\.?\s*$/i.test(qExpRaw)
      )
    ) {
      fail(`${subj.code} ${q.id}: stub-only exp (needs 1-2 sentence explanation)`);
    }
    (q.opts || []).forEach((o, i) => checkText(o, `${q.id}.opts[${i}]`));

    // Enforce non-empty, non-circular source provenance on every static question
    const qSrc = String(q.source || "").trim();
    if (!qSrc) {
      fail(`${subj.code} ${q.id}: missing source provenance`);
    } else if (/^(?:Theory Quiz|Đề thi cũ|Tổng hợp)$/i.test(qSrc) || /^Theory Quiz\s*·\s*Ch\.\d+$/i.test(qSrc)) {
      fail(`${subj.code} ${q.id}: circular/vague source provenance '${qSrc}'`);
    }

    checkLatex(q.q, `${q.id}.q`);
    checkQuestionMathReadability(q.q, `${q.id}.q`);
    checkLatex(q.hint, `${q.id}.hint`);
    checkLatex(q.exp, `${q.id}.exp`);
    (q.opts || []).forEach((o, i) => checkLatex(o, `${q.id}.opts[${i}]`));

    checkVisual(q.visual || q.svg, `${q.id}.visual`);
  }

  // Generators: 30 runs each
  for (const g of subj.data.generators) {
    for (let i = 0; i < 30; i++) {
      const q = g.generate();
      if (!q || !q.q || q.type !== "gen") { fail(`${subj.code} ${g.id}: invalid generated item`); continue; }
      if (!String(q.source || g.source || "").trim()) fail(`${subj.code} ${g.id} run ${i}: missing source provenance`);
      const et = Grader.effectiveType(q);
      const val = et === "sa" ? String(q.ans) : q.ans;
      if (!Grader.grade(q, val)) fail(`${subj.code} ${g.id} run ${i}: ans failed grade()`);
      if (et === "sa" && typeof q.ans === "number" && q.ans !== 0 && Grader.grade(q, "0")) {
        fail(`${subj.code} ${g.id} run ${i}: wrong '0' passed grade() for ans=${q.ans}`);
      }
      checkText(q.q, `${g.id}.q`);
      checkText(q.hint, `${g.id}.hint`);
      checkText(q.exp, `${g.id}.exp`);
      checkLatex(q.q, `${g.id}.q`);
      checkQuestionMathReadability(q.q, `${g.id}.q`);
      checkLatex(q.hint, `${g.id}.hint`);
      checkLatex(q.exp, `${g.id}.exp`);
      checkVisual(q.visual || q.svg, `${g.id}.visual`);
      subjGenRuns++;
    }
  }

  // Chapter coverage
  for (const chObj of subj.chapters) {
    const ch = chObj.num;
    const cq = subj.data.chapterQuestionsMap[ch] || [];
    const fm = (subj.data.formulas[ch] || []).length;
    const tn = subj.data.theoryNotes.filter(x => x.chapter === ch).length;
    const fc = subj.data.flashcards.filter(x => x.chapter === ch).length;
    const tq = subj.data.theoryQuiz.filter(x => x.chapter === ch).length;
    if (cq.length === 0) fail(`${subj.code} Ch.${ch}: 0 chapter questions`);
    if (!isQaOnly) {
      if (fm === 0) warn(`${subj.code} Ch.${ch}: 0 formula items`);
      if (tn === 0) warn(`${subj.code} Ch.${ch}: 0 theory notes`);
      if (fc === 0) warn(`${subj.code} Ch.${ch}: 0 flashcards`);
    }
    chStats.push({
      ch,
      total: cq.length,
      mc: cq.filter(x => x.type === "mc").length,
      ms: cq.filter(x => x.type === "ms").length,
      sa: cq.filter(x => x.type === "sa").length,
      tq,
      fc,
      fm,
      tn,
    });
  }

  // Theory notes & Full Lecture Notes audit (text hygiene, KaTeX, visuals & section counts)
  let subjTheorySections = 0;
  let subjLectureSections = 0;
  function auditNoteList(list, prefix) {
    let secCount = 0;
    for (const tn of list || []) {
      checkText(tn.summary, `${prefix}_ch${tn.chapter}.summary`);
      checkLatex(tn.summary, `${prefix}_ch${tn.chapter}.summary`);
      for (let si = 0; si < (tn.sections || []).length; si++) {
        const sec = tn.sections[si];
        secCount++;
        checkText(sec.heading, `${prefix}_ch${tn.chapter}.sec[${si}].heading`);
        checkLatex(sec.heading, `${prefix}_ch${tn.chapter}.sec[${si}].heading`);
        checkText(sec.bodyHtml, `${prefix}_ch${tn.chapter}.sec[${si}].bodyHtml`, { allowCourseUrl: prefix === "lecture" });
        checkLatex(sec.bodyHtml, `${prefix}_ch${tn.chapter}.sec[${si}].bodyHtml`);
        checkVisual(sec.visual || sec.svg, `${prefix}_ch${tn.chapter}.sec[${si}].visual`);
      }
      for (let ti = 0; ti < (tn.examTraps || []).length; ti++) {
        checkText(tn.examTraps[ti], `${prefix}_ch${tn.chapter}.traps[${ti}]`);
        checkLatex(tn.examTraps[ti], `${prefix}_ch${tn.chapter}.traps[${ti}]`);
      }
    }
    return secCount;
  }
  subjTheorySections = auditNoteList(subj.data.theoryNotes, "theory");
  subjLectureSections = auditNoteList(subj.data.lectureNotes, "lecture");

  // Validate cross-chapter jump targets (shortChapter / quizChapter) on lectureNotes
  for (const ln of subj.data.lectureNotes || []) {
    if (ln.shortChapter !== undefined && ln.shortChapter !== null) {
      if (!subj.data.theoryNotes.some(x => x.chapter === ln.shortChapter)) {
        fail(`${subj.code} lecture_ch${ln.chapter}: shortChapter=${ln.shortChapter} not found in theoryNotes`);
      }
    }
    if (ln.quizChapter !== undefined && ln.quizChapter !== null) {
      if (!subj.data.theoryQuiz.some(x => x.chapter === ln.quizChapter)) {
        fail(`${subj.code} lecture_ch${ln.chapter}: quizChapter=${ln.quizChapter} not found in theoryQuiz`);
      }
    }
  }

  // Runtime smoke test: renderTheoryReader() across every chapter in BOTH "read" and "lecture" modes
  for (const [subMode, noteList] of [
    ["read", subj.data.theoryNotes || []],
    ["lecture", subj.data.lectureNotes || []],
  ]) {
    for (const note of noteList) {
      const theoryWrap = {
        innerHTML: "",
        style: { setProperty: () => {}, removeProperty: () => {} },
        querySelector: () => null,
        querySelectorAll: () => [],
      };
      const tState = {
        subject: subj,
        tab5Sub: subMode,
        theoryCh: note.chapter,
        lectureCh: note.chapter,
        theoryRead: {},
        lectureRead: {},
        theoryQuery: "",
        lectureQuery: "",
        theoryTocOpen: true,
      };
      try {
        sandbox.STUDY_HUB.Views.Theory.renderTheoryReader({
          state: tState,
          el: { theoryWrap },
          E: () => null,
          renderMath: () => {},
          saveSubjectState: () => {},
          renderTabs: () => {},
          renderMain: () => {},
          populateFilters: () => {},
          closeSidePanel: () => {},
        });
        if (!theoryWrap.innerHTML || theoryWrap.innerHTML.length < 200) {
          fail(`${subj.code} Theory.renderTheoryReader(${subMode}, ch=${note.chapter}): rendered unexpectedly short HTML (${theoryWrap.innerHTML.length})`);
        }
        if (noteList.length > 1 && (!theoryWrap.innerHTML.includes("theory-nav-btn") || !theoryWrap.innerHTML.includes('id="thNext"'))) {
          fail(`${subj.code} Theory.renderTheoryReader(${subMode}, ch=${note.chapter}): missing chapter navigation controls`);
        }
        if (subMode === "lecture" && note.shortChapter !== undefined && note.shortChapter !== null) {
          if (!theoryWrap.innerHTML.includes("btnTheoryJumpShort")) {
            fail(`${subj.code} Theory.renderTheoryReader(lecture, ch=${note.chapter}): missing cross-chapter btnTheoryJumpShort`);
          }
        }
        if (subMode === "lecture" && note.quizChapter !== undefined && note.quizChapter !== null) {
          if (!theoryWrap.innerHTML.includes("btnTheoryJumpQuiz")) {
            fail(`${subj.code} Theory.renderTheoryReader(lecture, ch=${note.chapter}): missing cross-chapter btnTheoryJumpQuiz`);
          }
        }
      } catch (err) {
        fail(`${subj.code} Theory.renderTheoryReader(${subMode}, ch=${note.chapter}): threw ${err && err.name}: ${err && err.message}`);
      }
    }
  }

  subjectReports.push({
    code: subj.code,
    name: subj.name,
    katex: useKatex,
    chapterCount: subj.chapters.length,
    chQ: subj.data.chapterQuestionsFlat.length,
    oldQ: subj.data.oldExams.length,
    theoryQ: subj.data.theoryQuiz.length,
    totalStatic: allStatic.length,
    genCount: subj.data.generators.length,
    genRuns: subjGenRuns,
    flashcards: subj.data.flashcards.length,
    theoryNotes: subj.data.theoryNotes.length,
    theorySections: subjTheorySections,
    lectureNotes: (subj.data.lectureNotes || []).length,
    lectureSections: subjLectureSections,
    katexExprs: subjKatex,
    visuals: subjVisuals,
    chStats,
  });
  totalStaticAll += allStatic.length;
  totalGensAll += subj.data.generators.length;
  totalGenRunsAll += subjGenRuns;
  totalKatexExprs += subjKatex;
  totalVisualsAll += subjVisuals;
}

// 4. Offline single-file bundle check (if dist/ exists)
const bundleResults = [];
const distDir = path.join(HUB, "dist");
if (fs.existsSync(distDir)) {
  const expectedBundles = [
    ["Study_Hub_All.html", enabledSubjects.some(s => s.katex !== false)],
    ...enabledSubjects.map(s => [s.output || `Study_Hub_${s.code}.html`, s.katex !== false]),
  ];
  for (const [bname, expectKatex] of expectedBundles) {
    const bp = path.join(distDir, bname);
    if (!fs.existsSync(bp)) {
      warn(`Bundle not found in dist/: ${bname} (run python build.py)`);
      continue;
    }
    const html = fs.readFileSync(bp, "utf8");
    const extLinks = (html.match(/<link[^>]+href=["'](?:https?:)?\/\//gi) || []).length;
    const extScripts = (html.match(/<script[^>]+src=["'](?:https?:)?\/\//gi) || []).length;
    const noComments = html.replace(/<!--[\s\S]*?-->/g, "");
    const hasKatex = noComments.includes("katex.min.js") || noComments.includes("window.katex");
    if (extLinks > 0 || extScripts > 0) fail(`Bundle ${bname}: external links/scripts detected (${extLinks}/${extScripts})`);
    if (expectKatex && !hasKatex) fail(`Bundle ${bname}: expected KaTeX included`);
    if (!expectKatex && hasKatex) fail(`Bundle ${bname}: expected KaTeX omitted`);
    bundleResults.push({ name: bname, kb: (html.length / 1024).toFixed(1), extLinks, extScripts, hasKatex });
  }
}

const contentHash = computeContentHash();

// Print concise stdout summary
console.log(`\n=== STUDY HUB AUDIT SUMMARY (hash=${contentHash}) ===`);
for (const r of subjectReports) {
  console.log(`  ${r.code}: ${r.totalStatic} static Qs (Ch=${r.chQ}, Old=${r.oldQ}, Theory=${r.theoryQ}) | ${r.genCount} gens (${r.genRuns} runs) | ${r.theoryNotes} theory ch (${r.theorySections} secs) | ${r.lectureNotes} lecture ch (${r.lectureSections} secs) | ${r.flashcards} FC | ${r.visuals} visuals | ${r.katexExprs} KaTeX exprs`);
}
for (const b of bundleResults) {
  console.log(`  Bundle ${b.name}: ${b.kb} KB | extLinks=${b.extLinks} | extScripts=${b.extScripts} | katex=${b.hasKatex}`);
}
if (warnings.length) {
  console.log(`  WARNINGS (${warnings.length}):`);
  warnings.forEach(w => console.log("   -", w));
}
if (errors.length) {
  console.error(`  ERRORS (${errors.length}):`);
  errors.forEach(e => console.error("   !", e));
  process.exit(1);
}
console.log(`  ERRORS: 0  (ALL CHECKS PASSED)`);

if (MODE === "write") {
  const now = new Date().toISOString();
  const chTables = subjectReports.map(r => {
    const rows = r.chStats.map(c =>
      `| Ch.${c.ch} | ${c.total} | ${c.mc} | ${c.ms} | ${c.sa} | ${c.tq} | ${c.fc} | ${c.fm} | ${c.tn} |`
    ).join("\n");
    return `### ${r.code} — ${r.name} (\`katex: ${r.katex}\`)\n\n` +
      `| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |\n` +
      `|---|---:|---:|---:|---:|---:|---:|---:|---:|\n${rows}\n`;
  }).join("\n");

  const bundleTable = bundleResults.length
    ? bundleResults.map(b => `| \`dist/${b.name}\` | ${b.kb} KB | ${b.extLinks} | ${b.extScripts} | ${b.hasKatex} |`).join("\n")
    : "| _(chưa build dist/)_ | — | — | — | — |";

  const md = `# Study Hub — Proof of Audit & Answer Verification

> **Content SHA-256:** \`${contentHash}\`
> **Generated At:** \`${now}\`
> **Automated Audit Status:** **PASS (0 errors)**
> **Static Questions Verified:** **${totalStaticAll}** · **Dynamic Generators:** **${totalGensAll}** (${totalGenRunsAll} test runs) · **Theory Sections:** **${subjectReports.reduce((a, r) => a + r.theorySections, 0)}** · **Full Lecture Sections:** **${subjectReports.reduce((a, r) => a + r.lectureSections, 0)}** · **KaTeX Expressions:** **${totalKatexExprs}** · **Visuals/SVGs:** **${totalVisualsAll}**

Tệp này là **bằng chứng bắt buộc (proof)** trước mỗi lần \`git push\`. Git hook \`.git/hooks/pre-push\` tự động chạy:

\`\`\`powershell
node scripts/audit_and_proof.mjs --check-proof
\`\`\`

Nếu dữ liệu câu hỏi, \`grader.js\`, \`svg-renderer.js\` hoặc \`manifest.json\` thay đổi mà chưa rà soát & cập nhật proof mới (\`content_sha256\` lệch), \`git push\` sẽ bị **chặn tự động**.

---

## 1. Gemini Neon (High) 6-Auditor Answer-Key Sign-Off (2026-12-19)

| Auditor Scope | Items Audited | \`WRONG_ANSWER\` Found & Fixed | \`BROKEN_QUESTION\` Fixed | \`TEXT_OR_OCR\` Fixed | Sign-Off |
|---|---:|---:|---:|---:|---|
| IT4593 Chapters 1–5 | 93 | 0 | 3 SVG spoilers (\`ch02_003\`, \`ch05_006\`, \`ch05_011\`) | 5 | PASS |
| IT4593 Chapters 6–11 | 160 | 0 | 4 (\`ch06_006\`, \`ch08_026\`, \`ch10_031\`, \`ch11_019\` → \`ms\`) | 12 | PASS |
| IT4593 Old Exams, Theory Quiz & 12 Gens | 198 | 0 | 4 (\`old_062\`, \`old_097\`, \`gen_12_asymp_ber\` hint & db pool) | 5 | PASS |
| IT4785 Chapters 1–4 | 136 | 3 (\`ch03_013\`, \`ch04_009\`, \`ch04_058\`) | 11 (leaked PDF headers, truncated code, Kotlin keywords) | 17 | PASS |
| IT4785 Chapters 5–7 | 110 | 2 (\`ch05_028\`, \`ch06_059\`) | 3 (\`ch06_014\`, \`ch06_035\`, \`ch06_047\`) | 25 | PASS |
| IT4785 Chapters 8–10, Old Exams, Theory Quiz & 8 Gens | 154 | 0 | 3 (\`ch08_019\`, \`ch10_020\` → Ch.4, \`it4785_gen_07\`) | 15 | PASS |
| IT4593 Full Theory \`th01\`–\`th06\` (from 269p LectureNotes) | 6 ch | — | 3 math/SVG fixes (\`th02\` table, \`th03\` 3/6 dB & 4-PSK Voronoi) | 4 notes | PASS |
| IT4593 Full Theory \`th07\`–\`th11\` (from 269p LectureNotes) | 5 ch | — | 5 math/example fixes (\`th08\`, \`th09\` 4-PAM, \`th10\` DC/3–6 dB/\`x/4\`, \`th11\` \`3/2\` & \`1.545e-3\`) | 4 notes | PASS |
| IT4593 Verbatim Lecture Notes \`ln01\`–\`ln06\` (incl. essay exercises) | 6 ch | — | 8 textbook typo/ref fixes (\`ln01\` VR/AR, \`ln02\` Eq 2.10/2.14/2.16/2.17, \`ln05\` Eq 5.22/\`j≠l\`) | 4 notes | PASS |
| IT4593 Verbatim Lecture Notes \`ln07\`–\`ln12\` (incl. Ch.12 MATLAB labs) | 6 ch | — | 4 fixes (\`ln09\` \`P*(f)\`, \`ln10\` Thm 10.1 norm, \`ln11\` raw \`>\`/\`<\`, \`ln12\` MATLAB \`reshape\`) | 1 note | PASS |
| IT4785 Upgraded Old Exams (\`old_001\`–\`150\`) & \`ch08_022\` (2026-12-26) | 151 | 1 (\`old_044\` Gradle \`[0,1,3]\`) | 6 verbatim opt/stem fixes (\`014/018/021/023/026/132\`) | 18 (10 glosses + 8 \`exp\` bold) | PASS |
| IT4785 Verbatim Lecture Notes \`ln01\`–\`ln11\` (2026-12-26) | 11 ch / 68 secs | — | 2 missing PDF embeds (\`ln06\` Safe Args table, \`ln10\` XML) + 18 errata notes | 6 (\`pages\`, chains, HTML escapes) | PASS |
| IT3180 Old Exams (\`old_m25/g24/c19/c22/g23\` + 7 essays, 2026-12-26) | 148 | 3 (\`c22_79cacd/ce86db/def710\`) | 15 (\`m25_22/c22_7874fe\`, 10 double-esc UML, 3 essay \`exp\`) | 8 (SVGs, watermark, letter ref) | PASS |
| IT3180 Chapters \`ch01\`–\`ch09\`, Theory Notes, TQ & FC (2026-12-26) | 413 Qs + 9 ch + 36 TQ + 40 FC | 8 (IT4082E \`Q4/Q38/Q58\` + LMS \`ch03_028/06_037/08_003/09_087\`) | 28 (4 SVG fixes + 14 missing-fig + 10 dups removed) | 30 (prefixes, OMR leak, typos, errata) | PASS |
| IT3120 Chapters \`ch01\`–\`ch11\`, Theory Notes, TQ & FC (2026-12-27) | 72 Qs + 11 ch + 44 TQ + 44 FC | 3 (\`ch01_012/013\`, \`ch04_012\`) | 8 (7 hardcoded A/B/C/D opts + \`ch06_006\` SVG) | 6 (ECF sign, letter ref, topic, formula, \`tq04_001\`) | PASS |
| IT3120 Old Exams (GK 20242, CK 20181–20252 + 26 essays, 2026-12-27) | 278 | 1 (\`old_150\` BCE rule) | 5 (\`old_253/254/259/260/263\` UML/HTML) | 9 (4 letter refs, 6 \`title→caption\`, \`Q25/#92ff38\`, \`old_165\`) | PASS |
| IT4172 Verbatim LN \`ln01\`–\`ln05\`, Theory Notes, TQ & FC (2026-12-27) | 5 full LN ch + 5 ch + 30 TQ + 32 FC | 0 | 0 | 5 (\`ln03\` \`&\`, \`ln04/05\` traps, Cheb II & pole note, table \`$$\`) | PASS |
| IT4172 Chapters \`ch01\`–\`ch05\`, Old Exams & 10 Gens (2026-12-27) | 72 Qs + 91 old + 10 gens | 0 | 7 (\`ch03_003\` poles, \`gen_02\` \`r4\`, \`gen_05\` \`$\`, \`ch04\` \`\\\\;\`, \`dbbe7a\`, 4 spoilers, \`ck211_b1\`) | 6 (\`gen_07/08/09\`, \`e5e136/298e35\`, \`ck211_c4\`, \`ck221_c3\`, \`ch01_009\`) | PASS |
| EM1180 VHKD \`qa_only\` \`ch01\`–\`ch06\` (LMS PDF, 2026-12-28) | 145 (151 refs − 6 dups) | 2 (\`ch04_008\`, \`ch04_013\` PDF key errors) | 1 (\`ch03_003\` Moodle-shuffled \`Cả A và C\`) | 5 (12 \`trên→còn lại\`, 6 errata notes, 20 \`.</b>.\`) | PASS |
| IT3120 Full Slide Notes \`ln01\`–\`ln11\` (L01–L11, 1,029 slides, 2026-12-30) | 11 ch / 87 secs / 62 tables | 0 | 0 | 10 (minor polish: UML 1990/1994, counts, Slide 21/42–43/78/80, Step 5 note) | PASS |
| IT4785 Đề GK 20261 (40 câu) & Non-XML Banks (2026-12-31) | 119 old + 218 ch + 50 TQ + 32 FC | 0 (40/40 GK261 blind-verified; C15=\`C. HI!\`) | 6 (purged \`ch04_053\`, \`ch09_018\`, \`ch08_011/012\`, \`ch06_018/019\`, \`old_009/010/091\`; fixed \`ch09_006/023\`) | 26 (C11/C36 verbatim, 23 hints/topics, \`old_130\`) | PASS |
| IT4785 Compose Slide Notes \`ln01\`–\`ln05\` (2026-12-31) | 5 ch / 47 secs (337 slides) | 0 | 1 (\`ln01\` 4 escaped \`\\\\n\`) | 9 (\`examTraps[2]\`, 8 styled tables) | PASS |
| IT4785 Compose Slide Notes \`ln06\`–\`ln09\` (2026-12-31) | 4 ch / 27 secs (333 slides) | 0 | 1 (\`ln07\` \`acitivity\` OCR typo) | 3 (\`ln08\` \`companition\`, \`ln07\` quote & M3 dp) | PASS |
| IT4785 Ch.1–Ch.10 Short Explanations (\`exp\`, 2026-12-31) | 135 stub Qs → 387/387 full \`exp\` | 0 | 0 | 135 (1–2 sentence concise explanations added; 0 stubs) | PASS |
| Cross-Subject Short Explanations (IT4785 20 MS, IT3120 10, IT3180 43, IT4172 1, 2026-12-31) | 74 Qs (all 5 full subjects → 0 stubs) | 0 | 0 | 74 (1–2 sentence explanations; audit upgraded to hard fail) | PASS |
| **Core / Renderer Fixes** | — | — | \`grader.js\` relative tolerance floor (\`<1e-6\`); \`svg-renderer.js\` \`showNearest: false\`; \`it4785/renderer.js\` \`isHl\`; \`it3180/renderer.js\` AON edges; \`theory-view.js\` \`hasLectureNotes\` & cross-chapter jump fix + runtime smoke test (2026-12-31) | — | PASS |
| **Total** | **2,246 Qs/gens + 46 short + 37 full LN ch + 176 FC** | **23 fixed → 0 remaining** | **126 fixed → 0 remaining** | **233 fixed → 0 remaining** | **ALL PASS** |

---

## 2. Per-Subject & Per-Chapter Verification Breakdown

${chTables}
## 3. Automated Checks Verified (0 Errors)

- [x] \`node --check\` syntax check across all ${checkedScripts.length} core, shared & enabled subject scripts
- [x] Zero \`??\` nullish coalescing operators (safe for older mobile WebViews)
- [x] Unique question / generator / flashcard IDs across every subject
- [x] \`Grader.grade()\` tested on all **${totalStaticAll}** static questions (correct passes, wrong fails, incomplete \`ms\` fails, tiny nonzero \`sa\` rejects \`0\`)
- [x] All **${totalGensAll}** dynamic generators executed **30×** each (**${totalGenRunsAll}/${totalGenRunsAll}** valid)
- [x] All **${totalKatexExprs}** KaTeX expressions parsed strictly with zero errors
- [x] All **${totalVisualsAll}** diagrams, SVGs, tables & code blocks rendered cleanly with balanced \`<svg>\` tags
- [x] Zero duplicate \`mc\` options, zero \`exp\` vs \`opts[ans]\` mismatches
- [x] Zero leaked PDF headers/URLs, zero combining-dot OCR artifacts (\`U+0323\`), zero raw Markdown backticks/bold in HTML fields

## 4. Offline Single-File Bundles

| Bundle | Size | External Links | External Scripts | KaTeX Included |
|---|---:|---:|---:|---|
${bundleTable}

---

## 5. Quy trình bắt buộc cho mọi môn / commit mới

1. Chỉnh sửa / thêm câu hỏi trong \`subjects/<id>/\` và cập nhật \`subjects/manifest.json\`.
2. Chạy \`python build.py\` để đồng bộ \`index.html\`, \`sw.js\` và build lại \`dist/\`.
3. Chạy rà soát **Gemini Neon (High)** kiểm tra đáp án & lời giải từng chương.
4. Chạy \`node scripts/audit_and_proof.mjs --write-proof\` để tạo/cập nhật \`PROOF_AUDIT.md\` với \`Content SHA-256\` mới.
5. \`git commit\` và \`git push origin main\` (hook \`.git/hooks/pre-push\` sẽ tự động kiểm tra proof trước khi đẩy lên GitHub Pages).
`;
  fs.writeFileSync(PROOF_PATH, md, "utf8");
  console.log(`Wrote proof: ${PROOF_PATH} (hash=${contentHash})`);
} else if (MODE === "check") {
  if (!fs.existsSync(PROOF_PATH)) {
    console.error("PROOF CHECK FAILED: Thiếu file PROOF_AUDIT.md!");
    console.error("Chạy: node scripts/audit_and_proof.mjs --write-proof (sau khi rà soát đáp án với Neon).");
    process.exit(1);
  }
  const proof = fs.readFileSync(PROOF_PATH, "utf8");
  const m = proof.match(/\*\*Content SHA-256:\*\*\s*`([a-f0-9]+)`/);
  if (!m) {
    console.error("PROOF CHECK FAILED: PROOF_AUDIT.md không có dòng Content SHA-256 hợp lệ!");
    process.exit(1);
  }
  if (m[1] !== contentHash) {
    console.error(`PROOF CHECK FAILED: PROOF_AUDIT.md đã cũ! (proof=${m[1]} !== current=${contentHash})`);
    console.error("Hãy rà soát lại đáp án bằng Neon, sau đó chạy:");
    console.error("  python build.py");
    console.error("  node scripts/audit_and_proof.mjs --write-proof");
    process.exit(1);
  }
  console.log(`PROOF CHECK PASSED: PROOF_AUDIT.md matches current content hash (${contentHash}).`);
}
