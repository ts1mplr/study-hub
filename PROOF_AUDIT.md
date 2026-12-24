# Study Hub — Proof of Audit & Answer Verification

> **Content SHA-256:** `c2911f0c587e5957`
> **Generated At:** `2026-12-24T07:59:47.532Z`
> **Automated Audit Status:** **PASS (0 errors)**
> **Static Questions Verified:** **892** · **Dynamic Generators:** **20** (600 test runs) · **Theory Sections:** **120** · **Full Lecture Sections:** **172** · **KaTeX Expressions:** **13570** · **Visuals/SVGs:** **231**

Tệp này là **bằng chứng bắt buộc (proof)** trước mỗi lần `git push`. Git hook `.git/hooks/pre-push` tự động chạy:

```powershell
node scripts/audit_and_proof.mjs --check-proof
```

Nếu dữ liệu câu hỏi, `grader.js`, `svg-renderer.js` hoặc `manifest.json` thay đổi mà chưa rà soát & cập nhật proof mới (`content_sha256` lệch), `git push` sẽ bị **chặn tự động**.

---

## 1. Gemini Neon (High) 6-Auditor Answer-Key Sign-Off (2026-12-19)

| Auditor Scope | Items Audited | `WRONG_ANSWER` Found & Fixed | `BROKEN_QUESTION` Fixed | `TEXT_OR_OCR` Fixed | Sign-Off |
|---|---:|---:|---:|---:|---|
| IT4593 Chapters 1–5 | 93 | 0 | 3 SVG spoilers (`ch02_003`, `ch05_006`, `ch05_011`) | 5 | PASS |
| IT4593 Chapters 6–11 | 160 | 0 | 4 (`ch06_006`, `ch08_026`, `ch10_031`, `ch11_019` → `ms`) | 12 | PASS |
| IT4593 Old Exams, Theory Quiz & 12 Gens | 198 | 0 | 4 (`old_062`, `old_097`, `gen_12_asymp_ber` hint & db pool) | 5 | PASS |
| IT4785 Chapters 1–4 | 136 | 3 (`ch03_013`, `ch04_009`, `ch04_058`) | 11 (leaked PDF headers, truncated code, Kotlin keywords) | 17 | PASS |
| IT4785 Chapters 5–7 | 110 | 2 (`ch05_028`, `ch06_059`) | 3 (`ch06_014`, `ch06_035`, `ch06_047`) | 25 | PASS |
| IT4785 Chapters 8–10, Old Exams, Theory Quiz & 8 Gens | 154 | 0 | 3 (`ch08_019`, `ch10_020` → Ch.4, `it4785_gen_07`) | 15 | PASS |
| IT4593 Full Theory `th01`–`th06` (from 269p LectureNotes) | 6 ch | — | 3 math/SVG fixes (`th02` table, `th03` 3/6 dB & 4-PSK Voronoi) | 4 notes | PASS |
| IT4593 Full Theory `th07`–`th11` (from 269p LectureNotes) | 5 ch | — | 5 math/example fixes (`th08`, `th09` 4-PAM, `th10` DC/3–6 dB/`x/4`, `th11` `3/2` & `1.545e-3`) | 4 notes | PASS |
| IT4593 Verbatim Lecture Notes `ln01`–`ln06` (incl. essay exercises) | 6 ch | — | 8 textbook typo/ref fixes (`ln01` VR/AR, `ln02` Eq 2.10/2.14/2.16/2.17, `ln05` Eq 5.22/`j≠l`) | 4 notes | PASS |
| IT4593 Verbatim Lecture Notes `ln07`–`ln12` (incl. Ch.12 MATLAB labs) | 6 ch | — | 4 fixes (`ln09` `P*(f)`, `ln10` Thm 10.1 norm, `ln11` raw `>`/`<`, `ln12` MATLAB `reshape`) | 1 note | PASS |
| **Core / Renderer Fixes** | — | — | `grader.js` relative tolerance floor (`<1e-6`); `svg-renderer.js` `showNearest: false`; `it4785/renderer.js` `isHl` | — | PASS |
| **Total** | **851 Qs/gens + 11 short + 12 full LN ch** | **5 fixed → 0 remaining** | **48 fixed → 0 remaining** | **92 fixed → 0 remaining** | **ALL PASS** |

---

## 2. Per-Subject & Per-Chapter Verification Breakdown

### IT4593 — Nhập môn Kỹ thuật Truyền thông (`katex: true`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 23 | 17 | 3 | 3 | 6 | 4 | 5 | 1 |
| Ch.2 | 22 | 14 | 8 | 0 | 6 | 3 | 6 | 1 |
| Ch.3 | 20 | 10 | 7 | 3 | 6 | 3 | 5 | 1 |
| Ch.4 | 19 | 11 | 6 | 2 | 6 | 2 | 6 | 1 |
| Ch.5 | 16 | 7 | 7 | 2 | 6 | 2 | 6 | 1 |
| Ch.6 | 18 | 9 | 7 | 2 | 6 | 2 | 5 | 1 |
| Ch.7 | 26 | 15 | 5 | 6 | 6 | 2 | 6 | 1 |
| Ch.8 | 27 | 19 | 5 | 3 | 6 | 2 | 5 | 1 |
| Ch.9 | 30 | 21 | 5 | 4 | 6 | 2 | 5 | 1 |
| Ch.10 | 31 | 16 | 8 | 7 | 6 | 3 | 5 | 1 |
| Ch.11 | 29 | 17 | 7 | 5 | 6 | 3 | 5 | 1 |

### IT4785 — Lập trình Di động (Android) (`katex: false`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 23 | 22 | 1 | 0 | 4 | 5 | 4 | 1 |
| Ch.2 | 10 | 8 | 2 | 0 | 4 | 4 | 4 | 1 |
| Ch.3 | 33 | 30 | 3 | 0 | 4 | 4 | 5 | 1 |
| Ch.4 | 71 | 54 | 17 | 0 | 4 | 4 | 4 | 1 |
| Ch.5 | 32 | 20 | 12 | 0 | 4 | 2 | 4 | 1 |
| Ch.6 | 61 | 54 | 7 | 0 | 4 | 3 | 4 | 1 |
| Ch.7 | 17 | 17 | 0 | 0 | 4 | 3 | 4 | 1 |
| Ch.8 | 21 | 20 | 1 | 0 | 4 | 2 | 4 | 1 |
| Ch.9 | 23 | 22 | 1 | 0 | 4 | 3 | 4 | 1 |
| Ch.10 | 29 | 28 | 1 | 0 | 4 | 2 | 4 | 1 |

## 3. Automated Checks Verified (0 Errors)

- [x] `node --check` syntax check across all 93 core, shared & enabled subject scripts
- [x] Zero `??` nullish coalescing operators (safe for older mobile WebViews)
- [x] Unique question / generator / flashcard IDs across every subject
- [x] `Grader.grade()` tested on all **892** static questions (correct passes, wrong fails, incomplete `ms` fails, tiny nonzero `sa` rejects `0`)
- [x] All **20** dynamic generators executed **30×** each (**600/600** valid)
- [x] All **13570** KaTeX expressions parsed strictly with zero errors
- [x] All **231** diagrams, SVGs, tables & code blocks rendered cleanly with balanced `<svg>` tags
- [x] Zero duplicate `mc` options, zero `exp` vs `opts[ans]` mismatches
- [x] Zero leaked PDF headers/URLs, zero combining-dot OCR artifacts (`U+0323`), zero raw Markdown backticks/bold in HTML fields

## 4. Offline Single-File Bundles

| Bundle | Size | External Links | External Scripts | KaTeX Included |
|---|---:|---:|---:|---|
| `dist/Study_Hub_All.html` | 2794.0 KB | 0 | 0 | true |
| `dist/Study_Hub_IT4593.html` | 2136.9 KB | 0 | 0 | true |
| `dist/Study_Hub_IT4785.html` | 894.7 KB | 0 | 0 | false |

---

## 5. Quy trình bắt buộc cho mọi môn / commit mới

1. Chỉnh sửa / thêm câu hỏi trong `subjects/<id>/` và cập nhật `subjects/manifest.json`.
2. Chạy `python build.py` để đồng bộ `index.html`, `sw.js` và build lại `dist/`.
3. Chạy rà soát **Gemini Neon (High)** kiểm tra đáp án & lời giải từng chương.
4. Chạy `node scripts/audit_and_proof.mjs --write-proof` để tạo/cập nhật `PROOF_AUDIT.md` với `Content SHA-256` mới.
5. `git commit` và `git push origin main` (hook `.git/hooks/pre-push` sẽ tự động kiểm tra proof trước khi đẩy lên GitHub Pages).
