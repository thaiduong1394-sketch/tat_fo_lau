# Nhật ký cập nhật – Tát Fờ Lâu (website)

## 1.0.1 – 04/12/2026
- Bản sao lưu: thêm nút "Nhập từ file sao lưu (.json)" để đưa dữ liệu từ bản thử trong Claude (bảng và Lúa) sang website.
- Thêm nút "Đăng xuất / đổi tài khoản" ở góc dưới khung đầu trang; màn hình đang tải hoặc báo lỗi cũng có nút đăng xuất.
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
