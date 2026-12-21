# Hướng dẫn thêm môn học mới vào Study Hub

Nền tảng **Study Hub** được tách riêng trong thư mục `study-hub/`, dùng chung lõi 5 tab, chấm điểm, thi thử, flashcard, đọc lý thuyết và lưu tiến độ tách biệt theo mã môn (`localStorage`). Bản IT4593 cũ ở ngoài (`it4593-study-app/` và `On_thi_NMKTTT_IT4593.html`) hoàn toàn không bị đụng tới.

## Quy trình 3 bước thêm môn mới

### Bước 1: Copy thư mục mẫu
Sao chép `subjects/_template/` thành thư mục mới theo mã môn của bạn (ví dụ `subjects/it4172/`).

### Bước 2: Chỉnh cấu hình & dữ liệu môn học
1. Mở `config.js`: đổi `id`, `code`, `name`, `subtitle`, `category`, `icon`, `accent`, danh sách `chapters`, và bật/tắt `features`:
   - `katex`: `true` nếu môn có công thức toán `$ ... $` / `$$ ... $$`, `false` nếu là môn thuần lý thuyết/code.
   - `drawer`, `formulas`, `calculators`, `chapterStats`: bật/tắt từng tiện ích.
   - `tabs`: bật/tắt hoặc đổi nhãn cho từng tab (`chapters`, `practice_exam`, `flashcards`, `mock_exam`, `theory`).
2. Điền câu hỏi, đề cũ, generator, flashcard, lý thuyết và công thức trong `data/`:
   - Hỗ trợ đủ 4 dạng câu hỏi: `mc` (chọn 1), `ms` (chọn nhiều), `sa` (trả lời số có sai số tương đối **hoặc** trả lời chữ với `saMode: "text"`), `gen` (bài tập đổi số động).
   - Hỗ trợ đa loại nội dung qua trường `visual`:
     - `{ kind: "code", lang: "python", code: "...", caption: "..." }`
     - `{ kind: "table", headers: [...], rows: [[...]], caption: "..." }`
     - `{ kind: "image", src: "data:image/png;base64,...", caption: "..." }`
     - `{ kind: "html", html: "...", caption: "..." }`
     - Hoặc vẽ SVG tùy biến trong `renderer.js` của môn đó.
   - `data/register.js`: nối đủ các mảng dữ liệu (`chapterQuestions`, `oldExams`, `generators`, `flashcards`, `theoryNotes`, `lectureNotes`, `theoryQuiz`, `formulas`).
3. **Chuẩn kiến trúc Lý thuyết 3 nhánh (bắt buộc cho các môn có giáo trình/lecture notes):**
   - `📖 Lý thuyết rút gọn` (`theoryNotes`): tóm tắt trọng tâm, bảng so sánh, sơ đồ nhanh & bẫy thi (đặt trong `data/theory-notes.js` hoặc tách `data/theory/th01.js..`).
   - `📚 Giáo trình đầy đủ` (`lectureNotes`): toàn văn giáo trình theo từng chương kèm bài tập tự luận/code (khởi tạo `data/lecture-notes.js` và tách `data/lecture/ln01.js..`; nếu chưa có `lectureNotes` thì tab phụ này tự ẩn).
   - `📝 Trắc nghiệm lý thuyết` (`theoryQuiz`): bộ câu hỏi kiểm tra lý thuyết bám sát từng chương.
   - Hỗ trợ **liên kết chéo khi lệch số chương** giữa giáo trình và đề cương: gắn `shortChapter` và `quizChapter` trên mỗi chương trong `lectureNotes` (đặt `null` nếu chương đó không có bản rút gọn/trắc nghiệm tương ứng, VD chương thực hành).
   - Giao diện chung tự có: **Mục lục nhanh dính dưới header & đóng/mở bằng mũi tên (`▾`)**, nút `↑ Đầu`, **tìm kiếm & highlight từ khóa trực tiếp trong chương**, và tiến độ đọc tách biệt (`theoryRead` vs `lectureRead`, tự đồng bộ Supabase & JSON Export/Import).
   - Quy ước định dạng HTML trong `bodyHtml`:
     - Callout chuẩn: `.th-def` (định nghĩa), `.th-thm` (định lý/tính chất), `.th-note` (ghi chú), `details.th-ex` (ví dụ/bài tập gập mở), `.code-block` (khối code).
     - Khi `katex: false`: **KHÔNG** dùng `$...$`, **bắt buộc escape** `&lt;`, `&gt;`, `&amp;` cho mọi thẻ XML/HTML minh họa và kiểu generic (`List&lt;String&gt;`, `&lt;LinearLayout&gt;`); nếu dùng JS template literal `` `...` `` nhớ escape `\${` cho cú pháp nội suy Kotlin/JS.
     - Khi `katex: true`: tách hệ phương trình, hàm phân nhánh (`\begin{cases}`) và biểu thức dài sang block `$$...$$` (hook kiểm toán sẽ tự chặn nếu nhét dồn inline).
4. Nếu môn có máy tính riêng (giống dB/Shannon/erfc của IT4593), viết trong `calculators.js`. Nếu không cần, đặt `features.calculators: false`.
5. Đổi tên biến toàn cục riêng (VD: `window.STUDY_HUB_IT4172_CONFIG`, `window.STUDY_HUB_IT4172_DATA`) và gọi `window.STUDY_HUB.registerSubject(...)` trong `data/register.js`.

### Bước 3: Khai báo vào `subjects/manifest.json` và build
Thêm 1 entry mới vào `subjects/manifest.json` với `"enabled": true`, sau đó chạy:

```powershell
# Đồng bộ index.html + build cả Study_Hub_All.html lẫn từng file môn riêng trong dist/
python study-hub/build.py

# Chỉ build 1 môn riêng lẻ (offline 1 file)
python study-hub/build.py --subject it4593

# Chỉ build file Hub gộp tất cả môn
python study-hub/build.py --all-only

# Chạy thử Hub có kèm môn mẫu _template để xem giao diện đa môn
python study-hub/build.py --include-template

# Bắt buộc trước khi git push: chạy rà soát đáp án + xuất PROOF_AUDIT.md
node scripts/audit_and_proof.mjs --write-proof
```

Hook `scripts/pre-push` (cài tại `.git/hooks/pre-push`) sẽ tự động chặn `git push` nếu kiểm tra tự động có lỗi hoặc `Content SHA-256` trong `PROOF_AUDIT.md` không khớp với dữ liệu hiện tại.

## Cấu trúc lưu trữ & sao lưu
- Tiến độ tách biệt theo mã môn:
  - Toàn cục: `study_hub_v1:global` (giao diện Sáng/Tối, môn mở gần nhất)
  - Theo môn: `study_hub_v1:sub:<id>`
- Tự động sao chép (migrate) tiến độ cũ của IT4593 từ `it4593_study_v1` sang `study_hub_v1:sub:it4593` trong lần mở đầu tiên (không xóa key cũ).
- Hỗ trợ **Export / Import JSON** cho từng môn riêng lẻ, toàn bộ các môn cùng lúc, và tương thích ngược với file JSON cũ của `IT4593-StudyApp`.
