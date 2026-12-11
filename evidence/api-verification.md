# Bằng chứng kiểm tra API & Build (`starter-booking-app`)

- `npm run build`: exit code `0`, `33 modules transformed`, `built in 802ms`.
- Kiểm tra qua proxy `http://localhost:5190`:
  - `GET /`: HTTP `200`
  - `GET /api/rooms`: `3` phòng (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`)
  - `GET /api/bookings`: `3` lịch ban đầu
  - `GET /api/bookings?owner=Nam`: `2` lịch ban đầu
  - `POST /api/bookings` (tạo lịch test): tăng lên `4` lịch
  - `PATCH /api/bookings/:id/reschedule`: đổi giờ sang `11:00-12:00` thành công
  - `PATCH /api/bookings/:id/cancel`: hủy lịch test, `GET /api/bookings` giảm về `3` lịch (xác nhận lịch đã hủy bị loại)

> Ghi chú: Chưa có ảnh chụp màn hình PNG do Google Chrome trên máy chưa bật remote debugging (`chrome://inspect/#remote-debugging`).
