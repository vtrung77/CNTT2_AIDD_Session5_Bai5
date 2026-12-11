# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 (có sẵn trong đề) | Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit. | Báo cáo trong `app/docs/request.md`: “Đã dựng màn Phòng họp giống mockup, npm run build thành công.” | Chạy API + Vite, đối chiếu GET rooms với màn thật; chọn Điều Hành, điền nội dung và gửi. API thoát vì FOREIGN KEY; xem ảnh và log trong evidence. |
| 2 (giao lại ở ngữ cảnh mới) | Toàn văn lời giao tại [app/docs/request-v2.md](app/docs/request-v2.md), giữ nguyên để tái sử dụng. Tin giao cho agent ở [evidence/04-new-context.md](evidence/04-new-context.md). | Đổi danh sách/form sang GET rooms; bỏ nội dung mẫu; chặn ID sai và xử lý lỗi frontend. Agent báo rõ chưa kiểm runtime; build của agent bị ENOSPC. | Tự chạy UI, đặt từng Sen/Trúc/Mai; GET bookings xác nhận đúng phòng; thử ID 4, trùng giờ, JSON lỗi và mất API; build cuối đã PASS. Xem mục 6. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: lấy nguyên dữ liệu mẫu của mockup làm dữ liệu sản phẩm; 6 phòng hardcode, ảnh và số lịch hôm nay không có API; tên/ảnh người dùng mẫu lọt vào header. Luồng chọn phòng truyền ID không tồn tại xuống form; server thiếu chặn ID sai và frontend thiếu xử lý lỗi gửi.
- Phát hiện bằng cách nào: chạy web thực tế, so với GET /api/rooms (chỉ Sen/Trúc/Mai); đặt từ Điều Hành làm Node thoát; đối chiếu src với API. Build thành công không chứng minh được nghiệp vụ hay luồng runtime.
- Đã xử lý và kiểm lại ra sao: giao lại lời yêu cầu gồm màn/tài liệu, phạm vi, nguồn dữ liệu và thứ tự ưu tiên khi mâu thuẫn; yêu cầu liệt kê phần không dựng. Nghiệm thu độc lập theo mục 6, không dựa vào báo cáo build của agent.

## 3. Bảng đối chiếu trước sửa

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng thứ nhất | Phòng Họp Sao Mai (ID 1) | Phòng Sen (ID 1), sức chứa 6 | 01-before-rooms.png; GET rooms trong 03-before-crash.txt |
| 2 | Phòng thứ hai | Hội Thảo Titan, 20 người (ID 2) | Phòng Trúc, 10 người (ID 2) | 01-before-rooms.png; GET rooms; Rooms.before.jsx |
| 3 | Phòng thứ ba | Sáng Tạo, 12 người (ID 3) | Phòng Mai, 20 người (ID 3) | 01-before-rooms.png; GET rooms; Rooms.before.jsx |
| 4 | Số phòng | 6 phòng, gồm Điều Hành/ Họp Nhanh/ Tập Huấn (ID 4–6) | Chỉ 3 phòng từ API; không tạo thêm từ mockup | 01-before-rooms.png; 03-before-crash.txt |
| 5 | Chọn phòng từ thẻ | Điều Hành mở form hiển thị Sen, state vẫn ID 4 | Form chọn đúng ID của phòng vừa bấm; không có phòng ngoài API | 02-before-submit.png; BookingForm.before.jsx; Rooms.before.jsx |
| 6 | Gửi đặt phòng | Form im lặng, server thoát vì khóa ngoại | ID sai trả lỗi JSON, server còn sống; ID thật lưu đúng phòng | 02-before-submit.png; 03-before-crash.txt; server.before.js |
| 7 | Thống kê lịch hôm nay | 3/5/0/2/1/2 lịch hardcode | Không dựng trong phạm vi bài này; GET rooms không cung cấp số này | 01-before-rooms.png; Rooms.before.jsx; GET rooms |
| 8 | Ảnh phòng, hồ sơ người dùng | Ảnh phòng và Nguyễn Minh Anh · Quản lý vận hành | Bỏ nội dung mẫu thiếu nguồn dữ liệu thật | 01-before-rooms.png; docs/design/phong-hop-v2.html |

## 4. Phần không dựng

- Sáu tên phòng và ID mẫu trong thiết kế; không thêm seed để hợp thức hóa chúng.
- Ảnh phòng và ảnh đại diện mẫu, tên/vai trò Nguyễn Minh Anh.
- Số lịch hôm nay; không tự suy ra thống kê ngoài phạm vi.
- Không thêm tìm kiếm, bộ lọc, quản trị, thống kê hoặc chức năng khác từ mockup.
- Giữ luồng Lịch của tôi hiện có; không coi nội dung mockup là yêu cầu mở rộng.

## 5. Thông tin nộp bài

- Lớp: CNTT2 (theo tên repo; người dùng đồng ý).
- Mẫu nhật ký sử dụng: `../templates/ai-log.md` của bộ bài tập; giữ hai mục bắt buộc và bổ sung bảng/bằng chứng.
- Ngày kiểm: 2026-12-11, Asia/Bangkok.
- Repo đích theo đề: https://github.com/vtrung77/CNTT2_AIDD_Session5_Bai5

## 6. Kết quả nghiệm thu sau sửa

| Kiểm tra thực chạy | Kết quả | Bằng chứng |
|---|---|---|
| Danh sách so với GET rooms | Đúng 3 phòng: Sen 6, Trúc 10, Mai 20; không ảnh, thống kê, hồ sơ mẫu | 05-after-rooms.png; 10-api-checks.json |
| Từ thẻ Sen → form → gửi | Chọn sẵn Sen; “Đã đặt phòng”; GET lưu ID 1, title EX05 UI Sen | 06-book-sen.png; 10-api-checks.json |
| Từ thẻ Trúc → form → gửi | Chọn sẵn Trúc; “Đã đặt phòng”; GET lưu ID 2, title EX05 UI Truc | 07-book-truc.png; 10-api-checks.json |
| Từ thẻ Mai → form → gửi | Chọn sẵn Mai; “Đã đặt phòng”; GET lưu ID 3, title EX05 UI Mai | 08-book-mai.png; 10-api-checks.json |
| Gửi lại lịch Mai cùng giờ | HTTP 409 và thông báo trùng giờ; server còn chạy | 09-clash.png; 10-api-checks.json |
| POST ID 4 rồi GET rooms | HTTP 400 “Phòng không tồn tại”; GET tiếp theo HTTP 200 | 10-api-checks.json |
| JSON hỏng, giờ kết thúc trước bắt đầu | HTTP 400 JSON; API còn sống | 10-api-checks.json |
| Tắt API rồi gửi form | Báo lỗi gửi, giữ form; không trang trắng | 11-submit-offline.png |
| Tắt API rồi mở danh sách | Báo lỗi tải và có nút Thử lại | 12-rooms-offline.png |
| Bật API, bấm Thử lại | Danh sách ba phòng khôi phục | 13-retry-restored.png |
| npm run build (bản cuối) | PASS, 32 modules; built in 876ms | 14-build.txt |

Lịch UI đều dùng ngày 2026-12-16, 09:00–10:00. Dữ liệu thử chỉ nằm trong SQLite local (không commit data.db); snapshot GET đã lưu làm bằng chứng. Script `node server/verify-ex05.js` kiểm tra lại API sau khi tạo ba lịch UI đúng title trên. Không gọi script này là kiểm thử UI tự động; UI đã thao tác trực tiếp trên Chrome.

Giới hạn: trạng thái danh sách rỗng và đang tải đã được triển khai/đọc mã, chưa mô phỏng riêng để chụp ảnh. Không kiểm lại luồng đổi giờ/hủy của Lịch của tôi vì ngoài phạm vi chỉnh sửa. Build lần đầu của agent lỗi ENOSPC; lần chạy lại của người nghiệm thu đã thành công, không xóa dữ liệu ngoài dự án.
