# CNTT2 — AIDD Session 05 — Ex05

Sửa nội dung mẫu mockup lọt vào màn Phòng họp và lỗi đặt phòng làm API thoát.

## Chạy sản phẩm

Yêu cầu Node.js 22.13 trở lên (đã kiểm với Node 24.18.0).

```powershell
cd CNTT2_AIDD_Session05_Ex05/app
npm ci
npm run server
```

Mở terminal thứ hai tại cùng thư mục `app`:

```powershell
npm run dev
```

Web: http://localhost:5190 · API: http://localhost:5191/api/rooms

Build: `npm run build`. SQLite `server/data.db` tự tạo khi chạy lần đầu, không đưa lên Git. API là backend thật đi kèm bài tập, không dùng danh sách mockup trên frontend.

## Nội dung nộp

- [ai-log.md](ai-log.md): theo mẫu bộ bài tập, có bảng đối chiếu 8 điểm và kết quả nghiệm thu.
- [Lời giao mới](app/docs/request-v2.md): màn/tài liệu, phạm vi, nguồn dữ liệu, quy tắc khi mâu thuẫn, phần không dựng và tiêu chí kiểm thử.
- [Giao ở ngữ cảnh mới](evidence/04-new-context.md): agent độc lập không kế thừa hội thoại và tin giao nguyên văn.
- [evidence/](evidence/): ảnh trước/sau, ảnh đặt từng phòng, lỗi/kết quả thử lại, snapshot API và build.
- `app/`: sản phẩm và tài liệu mockup gốc để đối chiếu.

## Kiểm thử lại

1. Mở Phòng họp, so sánh với GET rooms: Sen 6, Trúc 10, Mai 20.
2. Bấm đặt lần lượt từng thẻ; kiểm tra form chọn đúng phòng. Đặt ngày 2026-12-16, 09:00–10:00 với nội dung lần lượt `EX05 UI Sen`, `EX05 UI Truc`, `EX05 UI Mai` trên DB mới.
3. Chạy `node server/verify-ex05.js` trong app: đọc lại đúng ID, thử ID 4 trả 400 và GET rooms vẫn trả 200, JSON/giờ sai trả 400, lịch trùng trả 409. Script không tạo lịch hợp lệ thay cho thao tác UI.
4. Khi đã có lịch thử, dùng giờ trống khác để thử thủ công tiếp; không gửi lặp lại rồi kỳ vọng thành công.
5. Tắt API khi form đang mở, gửi và xem thông báo; về danh sách xem lỗi tải. Bật API và bấm Thử lại để khôi phục.

Giữ nguyên Lịch của tôi; danh tính Nam và ngày mặc định là hành vi có sẵn của ứng dụng bài tập, chưa mở rộng thành hệ thống đăng nhập/chọn người dùng.
