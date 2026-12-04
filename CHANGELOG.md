# Nhật ký cập nhật – Tát Fờ Lâu (website)

## 1.0.4 – 04/12/2026
- Màu thanh task trên Bảng tuần theo trạng thái: xám = Cần làm, xanh dương = Đang làm, vàng cam = Chờ duyệt, xanh lá mờ = Xong; mỗi thanh có nhãn trạng thái, kèm chú thích màu cạnh bộ lọc ưu tiên.
- Bỏ tab Thống kê.
- Không cần dán lại firestore.rules.

## 1.0.3 – 04/12/2026
- Tóm tắt buổi sáng: mở app lần đầu mỗi ngày hiện việc quá hạn / làm hôm nay / ngày mai hết hạn (xem lại trong nút tài khoản → "Xem việc hôm nay").
- Nhắc hạn tự động: người làm nhận thông báo khi việc còn 1 ngày tới hạn và khi đã quá hạn.
- Checklist việc con trong chi tiết task (tick là lưu ngay, thanh task hiện tiến độ 2/5).
- Bình luận trong task, bấm tên để @nhắc người khác – người được nhắc, người làm và người order nhận thông báo.
- Tab Thống kê theo tháng: số việc, % xong, quá hạn, theo người / game / loại, 6 tháng gần nhất; chủ app xem thêm doanh thu Lúa theo game và người order.
- Trang Lúa: thanh chọn Theo tháng/năm và chọn tháng xếp thẳng hàng; các nút (Thêm việc, Bản sao lưu, Xuất Excel) nằm gọn bên phải.
- Thanh điều hướng gộp thành 1 hàng gọn: tên tab ngắn lại (Tuần, Tiến độ, Của tôi, Sản phẩm, Thống kê, Lúa), màn hình hẹp chỉ còn biểu tượng; ô tìm kiếm thu thành nút kính lúp, bấm vào mới mở ra.
- Hàng nút góc trên gọn lại: Hoàn tác/Làm lại gộp một cụm, Lịch sử và Cài đặt thành nút biểu tượng (rê chuột để xem tên), nút tài khoản ở cuối bên phải. "Quyền của bạn" và Đăng xuất chuyển vào bảng tài khoản.
- Thêm nút tài khoản (ảnh đại diện + tên): bấm vào để xem đang đăng nhập bằng email nào, vai trò, quyền ở bảng hiện tại và đăng xuất / đổi tài khoản.
- Không cần dán lại firestore.rules.

## 1.0.2 – 04/12/2026
- Bỏ hẳn dòng trạng thái ở góc dưới khung đầu trang (đồng bộ, tên, sao lưu, đăng xuất). Đăng xuất dùng nút Đăng xuất ở góc trên bên phải.
- Bảng tuần co giãn vừa màn hình nhỏ hơn: cột Chủ nhật và task ở cuối tuần không còn bị cắt.

## 1.0.1 – 04/12/2026
- Bản sao lưu: thêm nút "Nhập từ file sao lưu (.json)" để đưa dữ liệu từ bản thử trong Claude (bảng và Lúa) sang website.
- Màn hình đang tải hoặc báo lỗi có thêm nút "Đăng xuất, dùng tài khoản khác" (nút Đăng xuất chính vẫn ở hàng nút góc trên bên phải).
- Không cần dán lại firestore.rules.

## 1.0.0 – 04/12/2026
- Bản website đầu tiên: đăng nhập Gmail / email + mật khẩu, dữ liệu đồng bộ Firebase.
- Bảng tuần dạng dòng thời gian theo mức ưu tiên, kéo thả & kéo giãn task, hoàn tác/làm lại.
- Tiến độ, Việc của tôi, Sản phẩm & tiến độ, AI xếp lịch (Xếp nhanh).
- Bảng "Lúa" chỉ chủ app (duongxxx212@gmail.com) thấy.
- Phân quyền từng người; bảng mới mặc định "Chỉ xem" – ai muốn sửa phải bấm "Xin quyền chỉnh sửa", quản lý bảng Cấp quyền/Từ chối, kèm thông báo tới từng người (xin quyền, được cấp, bị từ chối, đổi quyền).
- Hiện "đang hoạt động": ai mở link là hiện ngay ảnh đại diện có chấm xanh trên thanh đầu trang, bấm vào xem từng người đang xem bảng nào.
- Chi tiết task: danh sách Người làm / Người order tự cập nhật ngay khi có người mới vào bảng (không cần đóng mở lại), người đang hoạt động có chấm xanh và được xếp lên đầu.
- Chọn người làm dễ hơn: ô "Tìm nhanh người làm" lọc ngay theo tên (gõ không dấu cũng được), Enter để chọn; người được chọn nhảy lên đầu danh sách.
- Cập nhật nhanh giữa thành viên: ai sửa/thêm/xoá task thì máy người khác hiện thông báo góc trái "X vừa cập nhật …" (bấm để mở task) và task đó sáng viền xanh vài giây.
- Sao lưu tự động lên đám mây ~20 giây sau mỗi lần chỉnh sửa (giữ 30 bản gần nhất mỗi bảng, và riêng cho Lúa); quản lý bảng xem/khôi phục/tải về trong "Cài đặt & phân quyền → Bản sao lưu", Lúa có nút "Bản sao lưu". CẦN dán lại firestore.rules.
- Kéo task dài qua nhiều tuần: các đoạn trượt mượt, không còn giật.
