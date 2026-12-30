# Hướng dẫn thêm môn học mới vào Study Hub (Chuẩn Vàng)

Nền tảng **Study Hub** nằm trong thư mục `study-hub/`, dùng chung lõi 5 tab, chấm điểm đa dạng, thi thử, flashcard, đọc lý thuyết 3 nhánh, tìm kiếm highlight và lưu tiến độ tách biệt theo mã môn (`localStorage` + Supabase Cloud Sync + Export/Import JSON). Các thư mục nguồn bên ngoài (`NMKTTT/`, `Semester/`, `it4593-study-app/`) luôn giữ **chỉ đọc (read-only)**.

---

## 1. Nguyên tắc nguyên văn 100% & Chống bịa đề (Zero Fabrication & Verbatim Policy)

Rút kinh nghiệm từ hai môn mẫu `IT4593` (toán/kỹ thuật, `katex: true`) và `IT4785` (lập trình Android, `katex: false`), mọi môn học mới phải tuân thủ nghiêm ngặt:

- **Không bịa câu hỏi (Zero Fabrication):**
  - Toàn bộ câu hỏi trong Tab 1 (`data/chapters/chXX.js`) và Tab 2 (`data/old-exams.js`) phải lấy trực tiếp từ tài liệu gốc (Lecture Notes, Slide, Quiz, PDF đề thi cũ) nằm trong thư mục nguồn **chỉ đọc (read-only)**.
  - **KHÔNG** tự chế câu mới nhét vào `old-exams.js`, **KHÔNG** chế bản `"đổi số"` trộn chung với đề thi thật. Nếu môn có bài tập tính toán cần luyện đổi số, **chỉ** đặt riêng trong `data/generators.js` (tách biệt hẳn khỏi đề gốc).
- **Giáo trình đầy đủ (`lectureNotes` trong `data/lecture/ln01.js..`):**
  - Trích **toàn văn 100%** từng câu chữ, định nghĩa, định lý, ví dụ, chú thích hình, bài tập tự luận và mã nguồn từ Lecture Notes PDF — **không tóm tắt, không lược bỏ câu chuyển ý**.
  - Khi mở Tab 5 (`Học lý thuyết`), hệ thống **mặc định mở nhánh `📚 Giáo trình đầy đủ`** (`app.js`: `tab5Sub = "lecture"` khi `lectureNotes.length > 0`). Vẫn giữ nhánh `📖 Lý thuyết rút gọn` (`theoryNotes`) ở pill kế bên để ôn nhanh trước giờ thi.
- **ĐẶC BIỆT QUAN TRỌNG — Nguyên văn 100% với Đề thi cũ (`data/old-exams.js`) & Câu hỏi gốc (`data/chapters/chXX.js`):**
  - Khôi phục **1-1 nguyên văn** từng câu `Câu X.Y`, câu đề thi cũ và đủ 4 phương án `A/B/C/D` từ PDF gốc.
  - **KHÔNG gộp 2 câu thành 1**, **KHÔNG viết gọn câu dẫn hoặc điều kiện miền**, **KHÔNG tự đổi câu trắc nghiệm gốc thành Trả lời ngắn (`sa`)**.
  - **CẤM mớm gợi ý / lộ công thức trong đề (`q`):** không chèn công thức giải, không đổi sẵn `dB → tuyến tính`, không cho sẵn giá trị `erfc(...)` hay kết quả trung gian, không viết spoiler phương án trong `q` (trừ khi chính PDF gốc ghi sẵn công thức đó). Mọi công thức, bước đổi đơn vị và gợi ý **chỉ** đặt trong `hint` và `exp`.
  - **CẤM mở ngoặc giải thích thêm vào phương án đáp án (`opts`):** giữ phương án gọn đúng nguyên văn đề gốc; tuyệt đối không tự viết thêm chú giải, lý do, giá trị hay bản dịch trong ngoặc vào đáp án đúng (VD: `(tương đương MAP...)`, `(BER giảm)`, `(như nhau trên mọi tần số)`). Mọi giải thích chỉ đặt trong `exp`.
  - **CẤM tự vẽ/thêm ảnh hoặc SVG minh họa khi đề gốc không có hình:** tuyệt đối không tự sinh biểu đồ, dạng sóng, chòm sao, phổ hay biểu đồ mắt từ dữ liệu chữ của đề bài. Chỉ gắn `svg`/`visual` vào câu hỏi khi **chính PDF gốc có hình kèm theo** (hoặc câu hỏi bắt buộc phải nhìn hình gốc để trả lời), và hình/caption tuyệt đối không được chứa nhãn hay chú thích làm lộ đáp án.
  - **Với đề thi cũ (`old-exams.js`):** chỉ chứa **100% đề thi thật** đã kiểm chứng (tuyệt đối không trộn câu `"đổi số"`). Với bài tự luận gốc: **bắt buộc dùng `type: "essay"`** để giữ nguyên văn 100% các ý a/b/c/d — **KHÔNG** tự gán số cụ thể, **KHÔNG** chế phương án trắc nghiệm giả; giao diện tự tách riêng nhánh `Tự luận đề cũ` khỏi `Trắc nghiệm đề cũ` trong Tab 2 và tự loại trừ khỏi đề Thi thử tự động.
  - **Với đề thi cũ dạng PDF ảnh scan bị cắt chữ / quá mờ không đọc chắc chắn được:** **bỏ qua**, tuyệt đối không đoán chữ, không bịa đề và không bịa năm thi.
- **Chính sách đính chính lỗi sách gốc (Errata Policy):**
  - Giữ nguyên văn câu chữ gốc của PDF.
  - Nếu bản gốc có lỗi in ấn, toán học hoặc code rõ ràng, giữ chữ gốc và chèn khung `<div class="th-note"><b>Lưu ý đính chính:</b> ...</div>` ngay bên dưới (trong giáo trình) hoặc ghi chú giải thích trung thực trong `exp` (trong câu hỏi, không lộ đáp án trong `q`).

---

## 2. Chuẩn hiển thị công thức, code & giao diện (UI/UX Contract)

### 2.1. Với môn có toán/kỹ thuật (`katex: true`)
- Tách hệ phương trình (`\begin{cases}`), chùm tín hiệu (`\begin{aligned}`), hàm phân nhánh và công thức dài sang **display math `$$...$$`** (tự cuộn ngang `.katex-display`; biểu thức inline `.katex` dùng `white-space: nowrap` chống gãy dòng giữa phép toán).
- **Quy tắc bắt buộc** (bị kiểm tra tự động bởi `checkQuestionMathReadability` trong `scripts/audit_and_proof.mjs`):
  - Không để `(mod N)` nằm ngoài dấu `$`.
  - Không nối 3+ phương trình inline `$x=...$` bằng dấu phẩy.
  - Không đặt `\begin{cases}` hoặc `\begin{aligned}` bên trong single `$...$`.
  - Không nhét `>= 2` dấu `=` vào biểu thức inline dài hơn 55 ký tự.
  - Trong chuỗi JS `"..."` hoặc template literal `` `...` ``, ký tự xuống dòng LaTeX `\\` phải viết là `\\\\`.

### 2.2. Với môn lập trình / thuần chữ (`katex: false`)
- **KHÔNG** dùng cú pháp `$...$` / `$$...$$` LaTeX.
- **Bắt buộc escape HTML** (`&lt;`, `&gt;`, `&amp;`) cho mọi thẻ XML/HTML minh họa và kiểu generic (`List&lt;String&gt;`, `&lt;LinearLayout&gt;`, `a &lt; b`) ở cả `bodyHtml`, `<pre><code>...</code></pre>`, và `examTraps`.
- Khi viết Kotlin/JS string interpolation (`${expr}`) bên trong JS template literal `` `...` ``, **bắt buộc escape** `\${expr}` để tránh JS đánh giá nhầm gây `ReferenceError`.

### 2.3. Chuẩn trả lời ngắn (`sa`) & Điều hướng Lý thuyết 3 nhánh
- **Đáp án số nguyên chính xác**: khi `Number.isInteger(q.ans)` và `tol <= 0.001`, `core/js/views/quiz-view.js` tự ẩn dòng `±0.1%` và hiển thị `"Nhập đáp án số nguyên chính xác."`.
- **Cấu trúc 3 nhánh Lý thuyết (Tab 5)**:
  - `📚 Giáo trình đầy đủ` (`lectureNotes`, mặc định khi có dữ liệu; tự ẩn nếu mảng rỗng).
  - `📖 Lý thuyết rút gọn` (`theoryNotes`, tóm tắt trọng tâm, bảng so sánh & bẫy thi).
  - `📝 Trắc nghiệm lý thuyết` (`theoryQuiz`, câu hỏi kiểm tra bám sát từng chương).
- **Liên kết chéo khi lệch số chương**: gắn `shortChapter` và `quizChapter` trên từng chương `lectureNotes` (đặt `null` nếu chương không có bản rút gọn/trắc nghiệm tương ứng, VD chương thực hành MATLAB) và tùy chỉnh `lectureSearchPlaceholder` trong `config.js`.
- **Tiện ích tự động có sẵn từ lõi**: Mục lục nhanh `.theory-toc` dính dưới header, đóng/mở bằng mũi tên `▾` + nút `↑ Đầu` + tự thu gọn khi bấm nhảy mục; sidebar mobile thu gọn `< / >`; tìm kiếm & highlight từ khóa an toàn (bỏ qua `.katex`/`.theory-toc`); tiến độ đọc tách riêng `theoryRead` & `lectureRead`.
- **Callout HTML chuẩn**: `.th-def` (định nghĩa), `.th-thm` (định lý/tính chất), `.th-note` (ghi chú/đính chính), `details.th-ex` (ví dụ/bài tập gập mở), `.code-block` (khối code).

### 2.4. Chuẩn ghi chú nguồn & năm đề thi (Question Provenance Standard)
- **Bắt buộc** có trường `source` rõ ràng trên MỌI câu hỏi (`chapters/`, `old-exams.js`, `theory-quiz.js`, `generators.js`) — bị kiểm tra tự động bởi `scripts/audit_and_proof.mjs`.
- **Cú pháp chuẩn (phân tách bằng ` · `)**: `<Nguồn gốc chính> [· Đề GK/CK/Quiz <MãKỳ5ChữSố>]` — dùng **mã học kỳ 5 chữ số HUST** (`20211`, `20221`, `20231`, `20232`, `20241`, `20242`, `20251`, **không** dùng dấu chấm `2024.1`).
  - Ví dụ: `LectureNotes Câu 1.1 · Quiz 20251`, `Đề CK 20241 · #3285`, `Đề GK 20231 · #ba6075`.
  - Giao diện (`quiz-view.js` + `.src-chip.is-exam`) tự động tách từng phần, **tô nổi màu hổ phách** cho các chip có nguồn đề thi/mã kỳ (`Đề GK`, `Đề CK`, `Quiz 20XX`, `20XXX`, `Chữa đề`, `Thi thử`, `Ngân hàng`), và **tự động sinh cụm tab `Tất cả · Giữa kỳ · Cuối kỳ` (`#examPhaseTabs`) cùng dropdown lọc `Kỳ thi / Nguồn đề` (`#fExamTerm`)** trong Tab 2 dựa trên cặp `(phase, term)` từ `extractExamMeta(q)` / `matchesExamFilter(q, phase, term)`.
- Với tài liệu tổng hợp không ghi năm từng câu trong PDF gốc, ghi rõ tên tài liệu (VD: `Tài liệu Ôn tập · Câu 3`); với câu đổi số ghi `(biến thể đổi số)`. **Tuyệt đối không bịa năm thi.**
- Với `theory-quiz.js`, ghi rõ chương Lecture Notes / Slide nguồn (VD: `IT4785 Lecture Notes Ch.1 & Slide Lec01`), **không** ghi vòng lặp kiểu `"Theory Quiz · Ch.X"`.

### 2.5. Đa loại nội dung & Quy tắc kỹ thuật JS
- Hỗ trợ 5 dạng câu hỏi: `mc` (chọn 1), `ms` (chọn nhiều), `sa` (số có sai số tương đối hoặc chữ với `saMode: "text"`), `essay` (tự luận nguyên văn — chỉ hiển thị đề + nút xem lời giải tham khảo & tự đánh dấu Đã làm được / Cần ôn lại, không có đáp án giả hay ô nhập số, tự tách khỏi trắc nghiệm ở Tab 2 và loại khỏi đề thi thử), `gen` (bài tập đổi số động).
- Hỗ trợ trường `visual` / `svg`: `{ kind: "code" }`, `{ kind: "table" }`, `{ kind: "image" }`, `{ kind: "html" }`, hoặc SVG tùy biến trong `renderer.js` — **chỉ sử dụng khi câu hỏi gốc thực sự có hình kèm theo** (không tự vẽ/thêm hình từ đề thuần chữ; câu hỏi ML bắt buộc đặt `showNearest: false` để không lộ đáp án).
- **Tuyệt đối không dùng toán tử ` ?? `** trong các script lõi/môn (đảm bảo tương thích WebView cũ; `audit_and_proof.mjs` chặn tự động).
- Không dùng Markdown thô (`` `...` ``, `**...**`) trong trường HTML; dùng `<code>...</code>` và `<b>...</b>`.
- Với câu `mc`, nếu `exp` có `Đáp án ...: <b>...</b>` thì nội dung trong `<b>` phải khớp chính xác `opts[ans]`.
- **Chuẩn giải thích ngắn gọn (`exp`) cho môn `profile: "full"`:** mọi câu hỏi (`chapters/`, `old-exams.js`, `theory-quiz.js`, `generators.js`) **bắt buộc** có `exp` gồm đáp án chuẩn + **1–2 câu giải thích ngắn gọn lý do đúng** (nêu bản chất, công thức hoặc phân biệt phương án nhiễu). **CẤM** để câu mẫu cụt `"Đáp án chính xác là: <b>...</b>."` hoặc chỉ lặp lại nguyên văn đáp án mà không giải thích (`audit_and_proof.mjs` tự cảnh báo stub-only `exp`). Riêng môn **`profile: "qa_only"`** (học thuộc Q&A) được miễn giải thích dài — chỉ cần đáp án chuẩn (kèm đính chính ngắn nếu PDF gốc sai).

### 2.6. Chuẩn Thi thử GK/CK (Tab 4), Tách Tự luận & Giữ câu khi lọc (Tab 2)
- **Tab 4 · Thi thử (`Giữa kỳ` & `Cuối kỳ`):**
  - Khai báo trong `config.js` (`features.tabs.mock_exam`): `{ enabled: true, label: "Thi thử", defaultCount, defaultMinutes, midtermCount, midtermMinutes, midtermChapters }`.
  - Hỗ trợ nút chuyển 2 chế độ **`📝 Thi thử Giữa kỳ`** / **`🎓 Thi thử Cuối kỳ`** và tùy chọn **`Chỉ bốc từ ngân hàng Đề Giữa kỳ / Cuối kỳ cũ`** (`onlyPhaseOld`). Tự động loại câu `type: "essay"` khỏi đề thi thử chấm tự động.
  - **Chế độ thi mù như bài thi thật (`examLive`):** trong suốt lúc thi chưa nộp bài, tự động ẩn sạch tag Chương/Slide, Dạng câu, Chủ đề, dòng `Nguồn`, tooltip ô lưới câu hỏi, nút `Thống kê theo chương`, Gợi ý, Lời giải và Ngăn kéo công thức — chỉ hiện lại đầy đủ sau khi nộp bài.
- **Tab 2 · Tách riêng Trắc nghiệm (Lý thuyết / Tính toán) & Tự luận:**
  - Tự động tách `Trắc nghiệm đề cũ` (mở mặc định khi môn có tự luận hoặc có cả lý thuyết & tính toán), **`Câu lý thuyết`**, **`Câu tính toán`** (dựa trên nhãn tường minh `kind: "calc" | "theory"` trên câu hỏi `old-exams.js`; nếu bỏ trống thì `sa` số / `gen` tự xếp vào `calc`, còn lại `theory`), `Tự luận đề cũ` (`type: "essay"`), `Tính toán đổi số` (`generators.js`) và `Tất cả`.
  - Cụm tab `Tất cả · Giữa kỳ · Cuối kỳ` (`#examPhaseTabs`) và dropdown học kỳ 5 chữ số (`#fExamTerm`) tự đếm khớp theo subtab đang chọn (tự ẩn khi xem `Tính toán đổi số`).
- **Giữ câu vừa chấm khi lọc Trạng thái (`pinnedId`):**
  - Khi lọc `Chưa làm` / `Làm sai` / `Đã gắn cờ`, câu vừa kiểm tra được ghim lại trên màn hình để xem đúng/sai và lời giải, chỉ bỏ ghim khi bấm `Câu tiếp →` / `← Câu trước` hoặc chọn ô khác (định vị đúng `targetId` trước khi bỏ ghim để không bỏ sót câu).
- **Đảo thứ tự đáp án ngẫu nhiên chống overfit (`Grader.computeOptionOrder`):**
  - Tự động xáo trộn thứ tự các phương án `mc` / `ms` ở cả chế độ Luyện tập và Thi thử, nhưng vẫn lưu chỉ số gốc (`origIdx`) để tương thích 100% với `localStorage` & Supabase Cloud Sync.
  - Tự giữ nguyên thứ tự đối với câu tham chiếu chữ cái (`"Cả A và B đều đúng"`), câu nhị phân `Đúng/Sai`, `Có/Không` hoặc câu đặt `shuffleOpts: false`; tự neo các phương án đuôi (`"Tất cả các đáp án trên"`, `"Không có đáp án đúng"`) ở cuối danh sách.
  - Đáp án tự đảo lại khi bấm **Làm lại câu này**, **Trộn thứ tự câu**, **Làm lại phần đang lọc** hoặc tạo đề **Thi thử** mới; phím số `1`–`6` ánh xạ đúng theo vị trí đang hiển thị và nhãn đáp án chuẩn (`A/B/C/D`) quy đổi qua `Grader.formatAnswer(q, optOrder)`. Khi soạn `exp`, **tránh ghi cứng `"Chọn A/B/C/D"`**.
- **Mobile & PWA:** sidebar thu gọn `< / >`, khóa cuộn nền `body.side-open`, ngăn kéo `100dvh`, `sw.js` dùng `{ cache: "no-cache" }` + `updateViaCache: "none"` chống cache cũ trên GitHub Pages.

---

## 3. Quy trình 6 bước chuẩn triển khai môn mới (End-to-End Playbook)

### Phân loại 2 nhánh môn học (`profile`: `full` vs `qa_only`)

| Profile | Đối tượng | Tabs bật | Nội dung cần nạp vs bỏ qua |
|---|---|---|---|
| **`full`** *(mặc định)* | Môn kỹ thuật / chuyên ngành (`IT4593`, `IT4785`, `IT3180`, `IT3120`, `IT4172`) | Đủ 5 tab (`chapters`, `practice_exam`, `flashcards`, `mock_exam`, `theory` 3 nhánh) | Nạp đầy đủ câu hỏi, đề cũ, lý thuyết rút gọn, giáo trình đầy đủ, flashcards, công thức/máy tính (tùy môn) |
| **`qa_only`** | **Môn học thuộc dễ học** — đại cương / kinh tế quản lý / trắc nghiệm LMS (VD: `EM1180` VHKD) | `chapters` + `mock_exam` *(chỉ bật `practice_exam` nếu có đề cũ riêng; tắt `theory`, `flashcards`, `drawer`)* | **Chỉ nạp câu hỏi & đáp án** (`chapters/ch01.js..`). Để rỗng `theory-notes.js`, `lecture-notes.js`, `theory-quiz.js`, `flashcards.js`, `formulas.js`, `generators.js`, `calculators.js` no-op; `katex: false`. `audit_and_proof.mjs` tự bỏ qua warning thiếu lý thuyết/FC/công thức nhưng **vẫn bắt buộc** Zero Fabrication, nguyên văn, kiểm chứng 2 lớp (Python + Gemini Neon High), đảo đáp án an toàn, proof gate `ERRORS: 0` và cập nhật Graphify. |

1. **Bước 1 — Khảo sát & trích xuất tài liệu nguồn (read-only):**
   - Dùng `pypdf` (`extraction_mode="layout"`) trích toàn văn giáo trình và đề thi cũ có text chọn được ra thư mục tạm (`scratch/`), đồng thời đọc trực tiếp các trang PDF ảnh scan bằng vision.
   - Lập bảng kiểm kê đầy đủ: số chương, số câu `Câu X.Y`, bài tập `Bài tập X.Y`, danh sách từng file đề thi cũ kèm mã học kỳ 5 chữ số và số câu **đọc được** vs **bỏ qua do mờ/cắt chữ**.
2. **Bước 2 — Dựng khung môn từ `subjects/_template/`:**
   - Copy `subjects/_template/` thành `subjects/<id>/` (VD: `subjects/it4172/`).
   - Chỉnh `config.js` (`id`, `code`, `name`, `subtitle`, `semester`, `category`, `icon`, `accent`, `lectureSearchPlaceholder`, `chapters`, `features.katex`, `features.drawer/formulas/calculators/chapterStats`, `features.tabs`, đặc biệt cấu hình `mock_exam` gồm `defaultCount`, `defaultMinutes`, `midtermCount`, `midtermMinutes`, `midtermChapters`).
   - Đổi tên biến toàn cục riêng (VD: `window.STUDY_HUB_IT4172_CONFIG`, `window.STUDY_HUB_IT4172_DATA`).
   - Tách dữ liệu theo mô-đun:
     - `data/chapters/ch01.js..`
     - `data/old-exams.js` (chỉ chứa đề thi thật 100%, không trộn câu `"đổi số"`; bài tự luận gốc bắt buộc dùng `type: "essay"`)
     - `data/generators.js` (chỉ dùng nếu cần luyện bài tập đổi số riêng)
     - `data/flashcards.js`
     - `data/formulas.js` (nếu có)
     - `data/theory-notes.js` (hoặc `data/theory/th01.js..`)
     - `data/lecture-notes.js` + `data/lecture/ln01.js..`
     - `data/theory-quiz.js`
     - `data/register.js` (nối đủ cả `lectureNotes`)
   - Khai báo môn mới trong `subjects/manifest.json` (`"enabled": true`).
3. **Bước 3 — Đối chiếu nguyên văn, gắn mã kỳ thi & quét chống lộ gợi ý:**
   - Đối chiếu từng câu chữ PDF vs `lnXX.js` (mục tiêu ≥ 99%–100% nguyên văn, không lược đoạn).
   - Kiểm đếm `N/N` câu `Câu X.Y` và từng đề thi cũ tồn tại 1-1 với đủ 4 phương án A/B/C/D.
   - **Đối chiếu chéo ở mức block câu hỏi** giữa `chapters/` và toàn bộ đề thi để gắn đầy đủ nhãn năm/kỳ thi chuẩn 5 chữ số (`· Quiz 20251`, `· Đề GK 20242`, `· Đề CK ...`) vào trường `source`.
   - Quét tự động đảm bảo **không** có đề nào (`q`) bị lộ công thức, `erfc(...)`, đổi sẵn `dB → tuyến tính`, spoiler đáp án, toán tử `??`, Markdown thô, lỗi LaTeX (`katex: true`) hoặc thiếu escape HTML (`katex: false`); **không** có mở ngoặc giải thích tự thêm trong `opts`; đồng thời xác nhận **không** có câu thuần chữ nào bị tự gắn thêm `svg`/`visual` khi đề gốc không có hình.
4. **Bước 4 — BẮT BUỘC kiểm tra lại đáp án 2 lớp độc lập (đặc biệt với Đề cũ):**
   - **Lớp 1 (Python):** Viết script Python tính và đối chiếu 100% câu tính toán (`ans`, `tol`, `disp`, đơn vị) và kiểm tra khớp `exp` với `opts[ans]`.
   - **Lớp 2 (Gemini Neon High Review):** Rà soát chéo toàn bộ câu hỏi trong `old-exams.js` (và `chXX.js`, `lnXX.js`) trực tiếp với PDF gốc: xác nhận lại đề nguyên văn, đáp án đúng (`ans`), phương án nhiễu, lời giải (`exp`), hình vẽ/SVG — sửa triệt để mọi sai lệch trước khi sang bước 5.
5. **Bước 5 — Build, xuất proof & kiểm tra cổng `pre-push`:**
   ```powershell
   python build.py                  # Đồng bộ index.html + sw.js, build dist/ (All + từng môn)
   python build.py --subject it4593 # Chỉ build 1 môn riêng lẻ offline
   python build.py --all-only       # Chỉ build Study_Hub_All.html
   python build.py --semester 2026.1 # Build gói riêng theo học kỳ
   python build.py --include-template # Chạy thử có kèm môn mẫu _template

   # Bắt buộc trước khi git push (hook .git/hooks/pre-push tự chặn nếu hash lệch hoặc có lỗi):
   node scripts/audit_and_proof.mjs --write-proof
   node scripts/audit_and_proof.mjs --check-proof
   ```
6. **Bước 6 — Commit cục bộ, cập nhật Graphify & đẩy lên GitHub:**
   - Commit cục bộ trên `main`, chạy `/graphify` (AST + Semantic) để cập nhật `graphify-out/`, rồi chạy `git push origin main`.

### Checklist 10 điểm bắt buộc trước khi push môn mới
1. [ ] Tài liệu nguồn giữ nguyên **chỉ đọc (read-only)**; đã kiểm kê đầy đủ từng PDF (text vs ảnh scan, câu bỏ qua do mờ/cắt chữ).
2. [ ] `lecture/lnXX.js` trích nguyên văn 100% Lecture Notes và là nhánh mặc định ở Tab 5.
3. [ ] `chapters/chXX.js` & `old-exams.js` nguyên văn 1-1, **0 câu bịa**, **0 câu `"đổi số"`** trộn vào đề cũ.
4. [ ] Không lộ công thức, đổi sẵn dB, `erfc(...)` hay spoiler trong đề (`q`) trừ khi PDF gốc ghi sẵn.
5. [ ] Không mở ngoặc giải thích/dịch nghĩa tự thêm trong các phương án đáp án (`opts`).
6. [ ] Không tự vẽ/thêm ảnh hoặc SVG khi đề gốc không có hình; hình gốc (nếu có) không chứa nhãn lộ đáp án.
7. [ ] Bài tự luận gốc dùng đúng `type: "essay"` (không gán số, không tạo đáp án giả, tự tách nhánh ở Tab 2 & loại khỏi Thi thử).
8. [ ] Mọi câu hỏi đều có `source` theo mã học kỳ 5 chữ số HUST (`20211`–`20251`), cấu hình đủ `mock_exam` (`midtermChapters`, `midtermCount`, `midtermMinutes`).
9. [ ] Đã kiểm tra đáp án **2 lớp độc lập**: script Python + rà soát **Gemini Neon (High)** trực tiếp với PDF gốc; môn `profile: "full"` có **100% câu hỏi kèm giải thích ngắn gọn 1–2 câu** (`0` câu stub-only `exp`; `qa_only` được miễn).
10. [ ] Đã chạy `python build.py`, `node scripts/audit_and_proof.mjs --write-proof` & `--check-proof` (`ERRORS: 0`, `PROOF CHECK PASSED`) và cập nhật `graphify-out/`.

---

## 4. Cấu trúc lưu trữ & sao lưu

- Tiến độ tách biệt theo mã môn trong `localStorage`:
  - Toàn cục: `study_hub_v1:global` (giao diện Sáng/Tối, môn mở gần nhất)
  - Theo môn: `study_hub_v1:sub:<id>` (gồm `answers`, `flags`, `fcStatus`, `theoryRead`, `lectureRead`, `orders`)
- Tự động sao chép (migrate) tiến độ cũ của IT4593 từ `it4593_study_v1` sang `study_hub_v1:sub:it4593` trong lần mở đầu tiên (không xóa key cũ).
- Hỗ trợ **Export / Import JSON** cho từng môn riêng lẻ, toàn bộ các môn cùng lúc, và tương thích ngược với file JSON cũ của `IT4593-StudyApp`.
