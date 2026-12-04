# Tát Fờ Lâu – bản website

Bảng việc cho nhóm: bảng tuần dạng dòng thời gian theo mức ưu tiên, Tiến độ, Việc của tôi, Sản phẩm & tiến độ, bảng tiền riêng "Lúa".
Mọi người đăng nhập bằng **Gmail** hoặc **email + mật khẩu**, dữ liệu đồng bộ ngay giữa cả nhóm (Firebase – gói miễn phí là đủ cho nhóm ≤ 10 người).

## Cài đặt một lần (~10 phút)

### 1. Tạo project Firebase
1. Vào https://console.firebase.google.com → **Add project** (Tạo dự án) → đặt tên, ví dụ `tat-fo-lau` → tắt Google Analytics → **Create**.

### 2. Bật đăng nhập
1. Menu trái **Build → Authentication → Get started**.
2. Tab **Sign-in method**:
   - Bật **Google** → chọn email hỗ trợ → **Save**.
   - Bật **Email/Password** (chỉ bật dòng đầu) → **Save**.
3. Tab **Settings → Authorized domains → Add domain** → thêm `thaiduong1394-sketch.github.io`.

### 3. Tạo cơ sở dữ liệu
1. **Build → Firestore Database → Create database** → chọn vị trí gần (ví dụ `asia-southeast1` – Singapore) → **Start in production mode** → **Create**.
2. Tab **Rules** → xoá hết nội dung cũ → dán toàn bộ file [`firestore.rules`](firestore.rules) → **Publish**.
   - Muốn chỉ người trong nhóm mới vào được: sửa hàm `member()` trong file rules theo hướng dẫn ngay trong file (liệt kê email từng người).

### 4. Lấy cấu hình web
1. Bấm bánh răng ⚙ cạnh **Project Overview → Project settings**.
2. Kéo xuống **Your apps** → bấm biểu tượng **`</>`** (Web) → đặt tên `web` → **Register app** (không cần tick Hosting).
3. Copy đoạn `firebaseConfig = { apiKey: ..., authDomain: ..., ... }`.
4. Mở file [`firebase-config.js`](firebase-config.js) trong repo này trên GitHub → bấm ✏️ **Edit** → thay các giá trị bằng giá trị vừa copy → **Commit changes**.

### 5. Bật website (GitHub Pages)
1. Repo này trên GitHub → **Settings → Pages**.
2. **Source: Deploy from a branch** → Branch **main**, thư mục **/(root)** → **Save**.
3. Đợi 1–2 phút, website chạy ở: **https://thaiduong1394-sketch.github.io/tat-fo-lau/**

## Dùng
- **Chủ app** là tài khoản Gmail `duongxxx212@gmail.com` (đổi ở `firebase-config.js` – dòng `OWNER_EMAIL` – và trong `firestore.rules`). Chỉ chủ app thấy bảng **Lúa**. Ai tạo bảng là quản lý bảng đó và phân quyền trong **Cài đặt & phân quyền**.
- Gửi link website cho đồng nghiệp → họ đăng nhập → tự hiện trong danh sách thành viên.
- Trên điện thoại: mở link bằng Safari/Chrome → **Thêm vào màn hình chính** để dùng như app.
- Bảng **Lúa** (tiền) chỉ chủ app xem và sửa được – người khác không thấy tab, và `firestore.rules` cũng chặn ở phía máy chủ.
- Nút **Đăng xuất** nằm ở góc phải phía trên.

## Cập nhật phiên bản mới (dữ liệu giữ nguyên)
Mỗi lần có tính năng mới, Claude gửi file **`Cap_nhat_<phiên bản>.zip`** (VD `Cap_nhat_1.0.1.zip`). Cách cập nhật:
1. Giải nén file `Cap_nhat_…zip`.
2. Repo `tat-fo-lau` trên GitHub → **Add file → Upload files** → kéo **tất cả** file vừa giải nén vào → **Commit changes** (file trùng tên sẽ được thay).
3. Đợi 1–2 phút. Ai đang mở website sẽ thấy thông báo **"Đã có bản cập nhật … – Tải lại ngay"**; người mới mở thì vào thẳng bản mới.

An toàn dữ liệu:
- Gói cập nhật **không có** `firebase-config.js` và `firestore.rules` → cấu hình Firebase của bạn không bị ghi đè.
- Task, bảng, Lúa… nằm trên Firebase, không nằm trong code → cập nhật không làm mất dữ liệu.
- Nếu bản nào cần đổi quy tắc bảo mật, Claude sẽ ghi rõ trong `CHANGELOG.md` và gửi kèm `firestore.rules` để dán lại vào Firebase.
- Lỡ cập nhật lỗi: repo GitHub → **Commits** → mở commit trước → **Browse files** để lấy lại file cũ, hoặc nhờ Claude gửi lại gói phiên bản trước.

Phiên bản đang chạy hiện ở cuối màn hình đăng nhập và khi rê chuột vào nút **Đăng xuất**. Lịch sử thay đổi: [`CHANGELOG.md`](CHANGELOG.md).

## Ghi chú
- Bản website không có phần "Phân tích bằng AI" (cần Claude); nút **AI xếp lịch → Xếp nhanh** vẫn dùng được.
- Cập nhật giao diện/tính năng: thay file `index.html` (và `web-shim.js` nếu có) – dữ liệu trên Firebase giữ nguyên.
