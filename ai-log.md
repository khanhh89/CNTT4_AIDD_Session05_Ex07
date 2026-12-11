# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | `Làm việc trong dự án d:\Dowload\homework-session-05-bank\starter-booking-app. 1. Đọc kỹ AGENTS.md và các tệp nguồn hiện có (src/main.jsx, src/MyBookings.jsx, src/Rooms.jsx, src/styles.css, server/index.js) để tuân thủ đúng quy ước của dự án. 2. Dựng thêm màn mới "Lịch theo phòng" phục vụ lễ tân: Cho phép chọn một phòng họp (từ GET /api/rooms), mặc định chọn phòng đầu tiên sau khi tải xong danh sách phòng. Hiển thị danh sách các lịch chưa hủy của phòng đang chọn (lấy từ GET /api/bookings), xếp theo ngày rồi giờ bắt đầu, mỗi lịch hiện rõ ai đặt (owner), nội dung (title), ngày và giờ. Nếu phòng đang chọn chưa có lịch nào thì hiển thị lời nhắn rõ ràng trong .empty-state. Màn này chỉ để xem, không có nút sửa, đổi giờ hay hủy lịch. Tích hợp màn mới vào thanh điều hướng .app-nav và TITLES trong src/main.jsx, giữ nguyên hoạt động của 3 màn cũ (Phòng họp, Đặt phòng, Lịch của tôi). 3. Không sửa server/ nếu không thực sự cần thiết. 4. Sau khi hoàn tất, chạy npm run build trong starter-booking-app và báo cáo các tệp đã tạo/sửa cùng kết quả build. Không commit git.` | Tạo `src/RoomSchedule.jsx`, tách `src/dateFormat.js`, cập nhật `src/MyBookings.jsx`, `src/main.jsx`, `src/styles.css`; `npm run build` thành công. | Đọc code đối chiếu từng dòng trong `AGENTS.md`, phát hiện chuỗi thông báo rỗng ban đầu lặp chữ `"Phòng Phòng Sen..."`, sửa lại thành `"{selectedRoom.name} hiện chưa có lịch đặt nào."`, chạy lại `npm run build` (exit 0) và kiểm tra API `GET /api/rooms`, `GET /api/bookings`, `POST`, `PATCH /reschedule`, `PATCH /cancel` qua cổng 5190. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ở dòng trạng thái rỗng của `src/RoomSchedule.jsx` (dòng 87 ban đầu), agent viết `Phòng {selectedRoom.name} hiện chưa có lịch đặt nào.`, trong khi `selectedRoom.name` đã có sẵn tiền tố `"Phòng "` (ví dụ `"Phòng Sen"`), dẫn đến hiển thị lặp `"Phòng Phòng Sen..."`.
- Phát hiện bằng cách nào: Đọc lại mã nguồn `src/RoomSchedule.jsx` và đối chiếu với dữ liệu thật từ `GET /api/rooms`.
- Đã xử lý và kiểm lại ra sao: Đã sửa thành `{selectedRoom.name} hiện chưa có lịch đặt nào.` và chạy lại `npm run build` thành công (`dist/` build trong 1.02s). (Chưa click trực tiếp trên Chrome do trình duyệt chưa bật remote debugging).
