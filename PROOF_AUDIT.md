# Study Hub — Proof of Audit & Answer Verification

> **Content SHA-256:** `cc001cb3cefd6a87`
> **Generated At:** `2026-12-30T18:52:54.101Z`
> **Automated Audit Status:** **PASS (0 errors)**
> **Static Questions Verified:** **2216** · **Dynamic Generators:** **30** (900 test runs) · **Theory Sections:** **204** · **Full Lecture Sections:** **295** · **KaTeX Expressions:** **20460** · **Visuals/SVGs:** **397**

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
| IT4785 Upgraded Old Exams (`old_001`–`150`) & `ch08_022` (2026-12-26) | 151 | 1 (`old_044` Gradle `[0,1,3]`) | 6 verbatim opt/stem fixes (`014/018/021/023/026/132`) | 18 (10 glosses + 8 `exp` bold) | PASS |
| IT4785 Verbatim Lecture Notes `ln01`–`ln11` (2026-12-26) | 11 ch / 68 secs | — | 2 missing PDF embeds (`ln06` Safe Args table, `ln10` XML) + 18 errata notes | 6 (`pages`, chains, HTML escapes) | PASS |
| IT3180 Old Exams (`old_m25/g24/c19/c22/g23` + 7 essays, 2026-12-26) | 148 | 3 (`c22_79cacd/ce86db/def710`) | 15 (`m25_22/c22_7874fe`, 10 double-esc UML, 3 essay `exp`) | 8 (SVGs, watermark, letter ref) | PASS |
| IT3180 Chapters `ch01`–`ch09`, Theory Notes, TQ & FC (2026-12-26) | 413 Qs + 9 ch + 36 TQ + 40 FC | 8 (IT4082E `Q4/Q38/Q58` + LMS `ch03_028/06_037/08_003/09_087`) | 28 (4 SVG fixes + 14 missing-fig + 10 dups removed) | 30 (prefixes, OMR leak, typos, errata) | PASS |
| IT3120 Chapters `ch01`–`ch11`, Theory Notes, TQ & FC (2026-12-27) | 72 Qs + 11 ch + 44 TQ + 44 FC | 3 (`ch01_012/013`, `ch04_012`) | 8 (7 hardcoded A/B/C/D opts + `ch06_006` SVG) | 6 (ECF sign, letter ref, topic, formula, `tq04_001`) | PASS |
| IT3120 Old Exams (GK 20242, CK 20181–20252 + 26 essays, 2026-12-27) | 278 | 1 (`old_150` BCE rule) | 5 (`old_253/254/259/260/263` UML/HTML) | 9 (4 letter refs, 6 `title→caption`, `Q25/#92ff38`, `old_165`) | PASS |
| IT4172 Verbatim LN `ln01`–`ln05`, Theory Notes, TQ & FC (2026-12-27) | 5 full LN ch + 5 ch + 30 TQ + 32 FC | 0 | 0 | 5 (`ln03` `&`, `ln04/05` traps, Cheb II & pole note, table `$$`) | PASS |
| IT4172 Chapters `ch01`–`ch05`, Old Exams & 10 Gens (2026-12-27) | 72 Qs + 91 old + 10 gens | 0 | 7 (`ch03_003` poles, `gen_02` `r4`, `gen_05` `$`, `ch04` `\\;`, `dbbe7a`, 4 spoilers, `ck211_b1`) | 6 (`gen_07/08/09`, `e5e136/298e35`, `ck211_c4`, `ck221_c3`, `ch01_009`) | PASS |
| EM1180 VHKD `qa_only` `ch01`–`ch06` (LMS PDF, 2026-12-28) | 145 (151 refs − 6 dups) | 2 (`ch04_008`, `ch04_013` PDF key errors) | 1 (`ch03_003` Moodle-shuffled `Cả A và C`) | 5 (12 `trên→còn lại`, 6 errata notes, 20 `.</b>.`) | PASS |
| IT3120 Full Slide Notes `ln01`–`ln11` (L01–L11, 1,029 slides, 2026-12-30) | 11 ch / 87 secs / 62 tables | 0 | 0 | 10 (minor polish: UML 1990/1994, counts, Slide 21/42–43/78/80, Step 5 note) | PASS |
| IT4785 Đề GK 20261 (40 câu) & Non-XML Banks (2026-12-31) | 119 old + 218 ch + 50 TQ + 32 FC | 0 (40/40 GK261 blind-verified; C15=`C. HI!`) | 6 (purged `ch04_053`, `ch09_018`, `ch08_011/012`, `ch06_018/019`, `old_009/010/091`; fixed `ch09_006/023`) | 26 (C11/C36 verbatim, 23 hints/topics, `old_130`) | PASS |
| IT4785 Compose Slide Notes `ln01`–`ln05` (2026-12-31) | 5 ch / 47 secs (337 slides) | 0 | 1 (`ln01` 4 escaped `\\n`) | 9 (`examTraps[2]`, 8 styled tables) | PASS |
| IT4785 Compose Slide Notes `ln06`–`ln09` (2026-12-31) | 4 ch / 27 secs (333 slides) | 0 | 1 (`ln07` `acitivity` OCR typo) | 3 (`ln08` `companition`, `ln07` quote & M3 dp) | PASS |
| IT4785 Ch.1–Ch.10 Short Explanations (`exp`, 2026-12-31) | 135 stub Qs → 387/387 full `exp` | 0 | 0 | 135 (1–2 sentence concise explanations added; 0 stubs) | PASS |
| Cross-Subject Short Explanations (IT4785 20 MS, IT3120 10, IT3180 43, IT4172 1, 2026-12-31) | 74 Qs (all 5 full subjects → 0 stubs) | 0 | 0 | 74 (1–2 sentence explanations; audit upgraded to hard fail) | PASS |
| **Core / Renderer Fixes** | — | — | `grader.js` relative tolerance floor (`<1e-6`); `svg-renderer.js` `showNearest: false`; `it4785/renderer.js` `isHl`; `it3180/renderer.js` AON edges; `theory-view.js` `hasLectureNotes` & cross-chapter jump fix + runtime smoke test (2026-12-31) | — | PASS |
| **Total** | **2,246 Qs/gens + 46 short + 37 full LN ch + 176 FC** | **23 fixed → 0 remaining** | **126 fixed → 0 remaining** | **233 fixed → 0 remaining** | **ALL PASS** |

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

### IT4785 — Phát triển ứng dụng di động (Android) (`katex: false`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 30 | 29 | 1 | 0 | 4 | 3 | 5 | 1 |
| Ch.2 | 22 | 20 | 2 | 0 | 4 | 3 | 5 | 1 |
| Ch.3 | 32 | 29 | 3 | 0 | 4 | 3 | 5 | 1 |
| Ch.4 | 32 | 21 | 11 | 0 | 4 | 3 | 5 | 1 |
| Ch.5 | 12 | 9 | 3 | 0 | 4 | 3 | 5 | 1 |
| Ch.6 | 25 | 24 | 1 | 0 | 6 | 3 | 5 | 1 |
| Ch.7 | 17 | 17 | 0 | 0 | 6 | 3 | 4 | 1 |
| Ch.8 | 9 | 8 | 1 | 0 | 6 | 3 | 5 | 1 |
| Ch.9 | 15 | 14 | 1 | 0 | 6 | 4 | 5 | 1 |
| Ch.10 | 24 | 23 | 1 | 0 | 6 | 4 | 5 | 1 |

### IT3180 — Nhập môn Công nghệ Phần mềm (`katex: false`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 23 | 23 | 0 | 0 | 4 | 4 | 4 | 1 |
| Ch.2 | 37 | 37 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.3 | 48 | 48 | 0 | 0 | 4 | 5 | 4 | 1 |
| Ch.4 | 29 | 29 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.5 | 46 | 46 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.6 | 46 | 46 | 0 | 0 | 4 | 5 | 5 | 1 |
| Ch.7 | 56 | 56 | 0 | 0 | 4 | 5 | 5 | 1 |
| Ch.8 | 31 | 31 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.9 | 97 | 73 | 24 | 0 | 4 | 5 | 5 | 1 |

### IT3120 — OOAD (`katex: false`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 14 | 14 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.2 | 2 | 2 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.3 | 4 | 4 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.4 | 13 | 8 | 5 | 0 | 4 | 4 | 5 | 1 |
| Ch.5 | 9 | 8 | 1 | 0 | 4 | 4 | 5 | 1 |
| Ch.6 | 15 | 11 | 4 | 0 | 4 | 4 | 5 | 1 |
| Ch.7 | 3 | 3 | 0 | 0 | 4 | 4 | 5 | 1 |
| Ch.8 | 2 | 1 | 1 | 0 | 4 | 4 | 4 | 1 |
| Ch.9 | 4 | 3 | 1 | 0 | 4 | 4 | 5 | 1 |
| Ch.10 | 2 | 2 | 0 | 0 | 4 | 4 | 4 | 1 |
| Ch.11 | 4 | 4 | 0 | 0 | 4 | 4 | 4 | 1 |

### IT4172 — Xử lý tín hiệu (`katex: true`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 26 | 3 | 1 | 11 | 6 | 7 | 8 | 1 |
| Ch.2 | 18 | 1 | 0 | 7 | 6 | 7 | 9 | 1 |
| Ch.3 | 12 | 4 | 1 | 2 | 6 | 6 | 7 | 1 |
| Ch.4 | 10 | 2 | 2 | 3 | 6 | 8 | 9 | 1 |
| Ch.5 | 6 | 5 | 1 | 0 | 6 | 4 | 5 | 1 |

### EM1180 — Văn hóa kinh doanh (`katex: false`)

| Chương | Câu ôn | MC | MS | SA | Theory Quiz | Flashcard | Công thức | Lý thuyết |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Ch.1 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 0 |
| Ch.2 | 33 | 33 | 0 | 0 | 0 | 0 | 0 | 0 |
| Ch.3 | 52 | 52 | 0 | 0 | 0 | 0 | 0 | 0 |
| Ch.4 | 22 | 22 | 0 | 0 | 0 | 0 | 0 | 0 |
| Ch.5 | 22 | 22 | 0 | 0 | 0 | 0 | 0 | 0 |
| Ch.6 | 10 | 10 | 0 | 0 | 0 | 0 | 0 | 0 |

## 3. Automated Checks Verified (0 Errors)

- [x] `node --check` syntax check across all 182 core, shared & enabled subject scripts
- [x] Zero `??` nullish coalescing operators (safe for older mobile WebViews)
- [x] Unique question / generator / flashcard IDs across every subject
- [x] `Grader.grade()` tested on all **2216** static questions (correct passes, wrong fails, incomplete `ms` fails, tiny nonzero `sa` rejects `0`)
- [x] All **30** dynamic generators executed **30×** each (**900/900** valid)
- [x] All **20460** KaTeX expressions parsed strictly with zero errors
- [x] All **397** diagrams, SVGs, tables & code blocks rendered cleanly with balanced `<svg>` tags
- [x] Zero duplicate `mc` options, zero `exp` vs `opts[ans]` mismatches
- [x] Zero leaked PDF headers/URLs, zero combining-dot OCR artifacts (`U+0323`), zero raw Markdown backticks/bold in HTML fields

## 4. Offline Single-File Bundles

| Bundle | Size | External Links | External Scripts | KaTeX Included |
|---|---:|---:|---:|---|
| `dist/Study_Hub_All.html` | 4845.8 KB | 0 | 0 | true |
| `dist/Study_Hub_IT4593.html` | 2147.8 KB | 0 | 0 | true |
| `dist/Study_Hub_IT4785.html` | 929.6 KB | 0 | 0 | false |
| `dist/Study_Hub_IT3180.html` | 839.6 KB | 0 | 0 | false |
| `dist/Study_Hub_IT3120.html` | 1108.2 KB | 0 | 0 | false |
| `dist/Study_Hub_IT4172.html` | 1361.9 KB | 0 | 0 | true |
| `dist/Study_Hub_EM1180.html` | 343.0 KB | 0 | 0 | false |

---

## 5. Quy trình bắt buộc cho mọi môn / commit mới

1. Chỉnh sửa / thêm câu hỏi trong `subjects/<id>/` và cập nhật `subjects/manifest.json`.
2. Chạy `python build.py` để đồng bộ `index.html`, `sw.js` và build lại `dist/`.
3. Chạy rà soát **Gemini Neon (High)** kiểm tra đáp án & lời giải từng chương.
4. Chạy `node scripts/audit_and_proof.mjs --write-proof` để tạo/cập nhật `PROOF_AUDIT.md` với `Content SHA-256` mới.
5. `git commit` và `git push origin main` (hook `.git/hooks/pre-push` sẽ tự động kiểm tra proof trước khi đẩy lên GitHub Pages).
