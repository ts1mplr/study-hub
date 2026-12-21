# Study Hub · Nền tảng ôn thi đa môn (Online PWA & Offline)

Nền tảng ôn thi tĩnh chạy trực tiếp trên **GitHub Pages** (cài được thành app **PWA** dùng offline trên cả **iPhone** và **Android**), đồng thời hỗ trợ đóng gói thành **1 file HTML offline duy nhất** trong `dist/`.

## Đưa lên GitHub Pages (lần đầu)

1. Tạo một repository mới trên GitHub (ví dụ `study-hub`, để Public nếu dùng GitHub Pages miễn phí).
2. Chạy lệnh đẩy code từ thư mục `study-hub/`:
   ```powershell
   git remote add origin https://github.com/<tai-khoan>/study-hub.git
   git push -u origin main
   ```
3. Trên GitHub: vào **Settings → Pages → Build and deployment → Source** chọn **GitHub Actions**.
4. Chờ ~30–60 giây để workflow `.github/workflows/deploy-pages.yml` chạy xong, rồi mở URL `https://<tai-khoan>.github.io/study-hub/`.

## Cài lên điện thoại dùng như app (offline 100%)
- **iPhone (Safari):** Mở link GitHub Pages → bấm nút **Chia sẻ (Share)** → **Thêm vào Màn hình chính (Add to Home Screen)**.
- **Android (Chrome):** Mở link GitHub Pages → bấm **⋮** → **Cài đặt ứng dụng / Thêm vào màn hình chính**.

## Lệnh build bản offline 1 file
```powershell
python build.py                  # Đồng bộ index.html + sw.js, build All + từng môn riêng
python build.py --semester 2026.1 # Build gói riêng cho 1 học kỳ
python build.py --subject it4593  # Build 1 môn riêng lẻ
python build.py --all-only        # Chỉ build Study_Hub_All.html
```

Xem hướng dẫn thêm môn học mới (gồm chuẩn **Lý thuyết 3 nhánh**: rút gọn · giáo trình đầy đủ · trắc nghiệm lý thuyết, callout chuẩn và rule kiểm toán) tại [`HOW_TO_ADD_SUBJECT.md`](./HOW_TO_ADD_SUBJECT.md).

## Về dữ liệu tiến độ (Database)
- Hiện tại **chưa cần backend/DB**: toàn bộ tiến độ lưu tự động trong `localStorage` của trình duyệt (tách riêng theo từng môn) và có nút **Export / Import JSON** để sao lưu hoặc chuyển máy.
- Khi cần đồng bộ tiến độ tự động giữa máy tính và điện thoại, có thể gắn thêm **Supabase** (gói miễn phí, chỉ cần 1 bảng `user_progress`).

## Kiểm định & Proof bắt buộc trước khi push
Mọi thay đổi về câu hỏi, đáp án, `grader.js`, `svg-renderer.js` hoặc `manifest.json` đều phải vượt qua kiểm định và có bằng chứng trong [`PROOF_AUDIT.md`](./PROOF_AUDIT.md) (được ép tự động bởi hook `.git/hooks/pre-push`):

```powershell
# 1. Cài hook pre-push (chỉ cần 1 lần trên máy mới)
Copy-Item scripts\pre-push .git\hooks\pre-push -Force

# 2. Build & đồng bộ sw.js / index.html / dist/
python build.py

# 3. Chạy kiểm định toàn bộ câu hỏi & cập nhật PROOF_AUDIT.md (sau khi rà soát bằng Neon)
node scripts/audit_and_proof.mjs --write-proof

# 4. Kiểm tra cổng pre-push
node scripts/audit_and_proof.mjs --check-proof
```
