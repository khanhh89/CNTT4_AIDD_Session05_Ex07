# S05 Bài 07 — Quy ước cho màn Lịch theo phòng (`starter-booking-app`)

## 1. Quy ước dự án (`AGENTS.md`)
Xem [AGENTS.md](./AGENTS.md) (11 dòng, mỗi dòng kiểm chứng được, bỏ qua các chi tiết code đã nêu rõ).

## 2. Lời giao đã dùng ở hội thoại mới

```text
Làm việc trong dự án `d:\Dowload\homework-session-05-bank\starter-booking-app`.

1. Đọc kỹ `AGENTS.md` và các tệp nguồn hiện có (`src/main.jsx`, `src/MyBookings.jsx`, `src/Rooms.jsx`, `src/styles.css`, `server/index.js`) để tuân thủ đúng quy ước của dự án.
2. Dựng thêm màn mới "Lịch theo phòng" phục vụ lễ tân:
   - Cho phép chọn một phòng họp (từ `GET /api/rooms`), mặc định chọn phòng đầu tiên sau khi tải xong danh sách phòng.
   - Hiển thị danh sách các lịch chưa hủy của phòng đang chọn (lấy từ `GET /api/bookings`), xếp theo ngày rồi giờ bắt đầu, mỗi lịch hiện rõ ai đặt (`owner`), nội dung (`title`), ngày và giờ.
   - Nếu phòng đang chọn chưa có lịch nào thì hiển thị lời nhắn rõ ràng trong `.empty-state`.
   - Màn này chỉ để xem, không có nút sửa, đổi giờ hay hủy lịch.
   - Tích hợp màn mới vào thanh điều hướng `.app-nav` và `TITLES` trong `src/main.jsx`, giữ nguyên hoạt động của 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`).
3. Không sửa `server/` nếu không thực sự cần thiết.
4. Sau khi hoàn tất, chạy `npm run build` trong `starter-booking-app` và báo cáo các tệp đã tạo/sửa cùng kết quả build. Không commit git.
```

## 3. Bảng đối chiếu từng dòng quy ước trong `AGENTS.md`

| Dòng quy ước trong `AGENTS.md` | Trạng thái | Đã kiểm / đã bấm gì |
|---|---|---|
| 1. Tiếng Việt có dấu cho nhãn, thông báo lỗi, trạng thái rỗng | Đạt (đã kiểm mã nguồn) | Đọc `src/RoomSchedule.jsx`; phát hiện và sửa chuỗi lặp `"Phòng Phòng Sen..."` thành `"{selectedRoom.name} hiện chưa có lịch đặt nào."` |
| 2. Định dạng ngày `"Thứ ..., DD/MM"` và giờ `"HH:MM–HH:MM"` | Đạt (đã kiểm mã nguồn) | Kiểm tra `src/dateFormat.js` được dùng chung giữa `MyBookings.jsx` và `RoomSchedule.jsx` |
| 3. Đăng ký trong `TITLES` và `.app-nav` ở `src/main.jsx`; không đổi hành vi 3 màn cũ | Đạt (mã nguồn + API + build) | Kiểm tra `src/main.jsx` và chạy kiểm thử API cho 3 màn cũ qua cổng `5190` |
| 4. Tái sử dụng class trong `src/styles.css`, không cài thư viện ngoài | Đạt | Kiểm tra `package.json` và `src/styles.css` |
| 5. Lấy từ `GET /api/rooms` và `GET /api/bookings` (chỉ lịch chưa hủy), không hardcode | Đạt | Gọi `GET /api/rooms`, `GET /api/bookings`, thử tạo mới và `PATCH /cancel` thấy số lịch giảm từ 4 về 3 |
| 6. Xếp tăng dần theo ngày rồi giờ; hiện `owner`, `title`, ngày và giờ | Đạt (đã kiểm mã nguồn) | Kiểm tra logic `.filter(...).sort(...)` và phần render thẻ `.booking-card` trong `src/RoomSchedule.jsx` |
| 7. Xử lý đủ 3 trạng thái: đang tải, lỗi tải và rỗng | Đạt (đã kiểm mã nguồn) | Kiểm tra các nhánh `loading`, `error`, `rooms.length === 0` và `roomBookings.length === 0` |
| 8. Màn chỉ xem không có nút sửa, đổi giờ hay hủy lịch | Đạt (đã kiểm mã nguồn) | Kiểm tra `src/RoomSchedule.jsx` không render bất kỳ nút hành động sửa/hủy nào |
| 9. `npm run build` thành công, không tự ý commit | Đạt | Chạy `npm run build` sau lần sửa cuối thành công (`exit code 0`, `802ms`) |

## 4. Kiểm tra lại 3 màn cũ
- `Phòng họp` (`GET /api/rooms`), `Đặt phòng` (`POST /api/bookings`), `Lịch của tôi` (`GET /api/bookings?owner=Nam`, `PATCH /reschedule`, `PATCH /cancel`) đều hoạt động đúng qua proxy cổng `5190` (chi tiết trong `evidence/api-verification.md`).
