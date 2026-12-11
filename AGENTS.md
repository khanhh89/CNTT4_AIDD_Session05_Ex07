# Quy ước dự án starter-booking-app

- Giao diện, nhãn, thông báo lỗi và trạng thái rỗng dùng tiếng Việt có dấu.
- Định dạng ngày là "Thứ ..., DD/MM" và khung giờ là "HH:MM–HH:MM" (dấu en-dash), khớp với `MyBookings.jsx`.
- Màn mới phải đăng ký trong `TITLES` và `.app-nav` tại `src/main.jsx`; không đổi hành vi 3 màn cũ.
- Tái sử dụng class trong `src/styles.css` (`.booking-card`, `.empty-state`, `.status-text`, `.error-text`), không cài thư viện ngoài.
- Lấy phòng từ `GET /api/rooms` và lịch chưa hủy từ `GET /api/bookings`; không hardcode dữ liệu mẫu.
- Lịch hiển thị xếp tăng dần theo ngày rồi giờ bắt đầu; mỗi thẻ lịch theo phòng hiện người đặt (`owner`), nội dung (`title`), ngày và giờ.
- Mọi màn gọi API phải xử lý đủ trạng thái đang tải, lỗi tải và rỗng (có lời nhắn khi phòng chưa có lịch).
- Màn chỉ xem ("Lịch theo phòng") không có nút sửa, đổi giờ hay hủy lịch.
- Chạy `npm run build` thành công sau khi sửa; không tự ý commit.
