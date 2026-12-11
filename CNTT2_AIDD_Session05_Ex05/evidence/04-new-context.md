# Giao trong ngữ cảnh mới

Đã tạo agent `fresh_implementation` với `fork_turns="none"` (không kế thừa hội thoại), đọc lời giao mới từ tệp. Đây là phiên agent độc lập do công cụ tạo, không phải ảnh chụp một hội thoại người dùng tự mở trong Antigravity.

Tin giao nguyên văn:

> Người dùng yêu cầu giao việc trong hội thoại mới. Bạn là ngữ cảnh mới triển khai. Workspace C:/Users/ADMIN/Downloads/homework-session-05-bank/ex05. Đọc và thực hiện nguyên lời giao app/docs/request-v2.md. Chỉ sửa sản phẩm trong app, không commit/push. API cũ vừa crash do roomId=4, hiện chưa chạy; Vite đang chạy tại 127.0.0.1:5190 session do parent giữ. Parent sẽ tự chạy API và kiểm thử UI toàn bộ sau khi bạn sửa. Bạn kiểm tra tĩnh phù hợp, không cần tự thao tác UI. Báo chính xác thay đổi, phần không dựng và các kiểm tra đã chạy. Không đọc evidence để giả định đã kiểm. Cần giữ phạm vi hẹp. Có thể dùng tools.apply_patch. Build cần escalation nếu esbuild bị cấm đọc thư mục cha.

Toàn văn yêu cầu nghiệp vụ được giao ở `app/docs/request-v2.md`.
