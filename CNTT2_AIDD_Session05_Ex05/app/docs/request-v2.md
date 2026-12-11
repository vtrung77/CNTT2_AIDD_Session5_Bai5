# Lời giao mới — dùng trong hội thoại mới

Sửa màn **Phòng họp** của dự án `app`. Đọc `docs/request.md`, `docs/design/README.md`, `docs/design/phong-hop-v2.png` và HTML cùng tên để hiểu bố cục tham khảo; đọc `src/Rooms.jsx`, `src/main.jsx`, `src/BookingForm.jsx`, `server/index.js`, `server/db.js` để hiểu luồng hiện có.

**Phạm vi:** chỉ danh sách phòng (tên, sức chứa) và nút “Đặt phòng này”. Dùng lại form đặt phòng hiện có; bấm phòng nào phải chọn sẵn đúng ID phòng đó. Xử lý trạng thái tải, rỗng, lỗi API và lỗi gửi form. Bổ sung kiểm tra phòng tồn tại tại POST /api/bookings để phòng không hợp lệ trả lỗi JSON, không làm server thoát. Giữ nguyên luồng Lịch của tôi hiện có; không thêm chức năng từ mockup.

**Nguồn dữ liệu:** GET /api/rooms là nguồn duy nhất của ID, tên và sức chứa trên danh sách và lựa chọn phòng. POST /api/bookings là nơi ghi đặt phòng; GET /api/bookings dùng đối chiếu kết quả. Không hardcode phòng, không dùng dữ liệu/ảnh/số liệu mẫu làm dữ liệu thật; không sửa dữ liệu seed cho khớp mockup.

**Khi mâu thuẫn:** quy tắc nghiệp vụ trong lời giao này quyết định phạm vi và hành vi; API thật quyết định dữ liệu. Mockup chỉ hướng dẫn bố cục/màu sắc, không quyết định tính năng, danh tính hay dữ liệu. Nếu API thiếu trường thì bỏ phần tương ứng và ghi rõ, không tự bịa.

**Bắt buộc liệt kê phần không dựng** trong báo cáo: sáu phòng mẫu, ảnh phòng, số lịch hôm nay, hồ sơ/ảnh đại diện Nguyễn Minh Anh, cùng mọi phần khác trong mockup ngoài phạm vi. Không mở rộng sang tìm kiếm, bộ lọc, quản trị, thống kê hay tính năng mới.

**Nghiệm thu:** chạy web + API; đối chiếu danh sách đúng GET /api/rooms; thử đặt từng phòng Sen/Trúc/Mai và kiểm tra form chọn đúng phòng, POST thành công, GET bookings lưu đúng ID. Gửi phòng ID=4 phải trả lỗi và GET rooms sau đó vẫn hoạt động. Kiểm tra lỗi tải/gửi không làm trang trắng; chạy build. Báo rõ kiểm tra nào đã chạy, kết quả và phần không dựng. Không commit/push trong bước triển khai.
