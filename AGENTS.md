# Quy ước ứng dụng đặt phòng

1. Theo docs/design/rooms.png và docs/design/my-bookings.png, thanh trên cùng có tên “Đặt phòng họp” và ba mục “Đặt phòng”, “Phòng họp”, “Lịch của tôi”. Giữ biểu mẫu cũ ở mục đầu.
2. Nút chính có nền #b3121b, mục đang chọn có chữ và gạch chân cùng màu.
3. Hai danh sách dùng thẻ trắng viền mảnh bo góc trên nền xám nhạt. Ở 1100 px có ba cột, ở 375 px có một cột, không cuộn ngang.
4. Hiển thị ngày theo DD/MM/YYYY, giữ YYYY-MM-DD trong dữ liệu gửi và nhận qua API.
5. “Phòng họp” cho chọn ngày. Mỗi thẻ hiện tên, sức chứa và các khoảng giờ đã đặt của mọi người trong ngày hoặc “Còn trống cả ngày”.
6. Nút “Đặt phòng này” trên từng thẻ mở biểu mẫu với đúng phòng và ngày đang xem.
7. Dùng Nam làm người thử duy nhất, không có đăng nhập. “Lịch của tôi” chỉ hiện lịch của Nam, lấy dữ liệu thật từ API, không chép dữ liệu minh họa từ ảnh.
8. Thẻ lịch hiện nội dung, phòng, ngày, giờ và nhãn “Đã đặt” màu xanh hoặc “Đã hủy” màu xám. Chỉ lịch đã đặt có nút “Hủy lịch” viền đỏ.
9. Hỏi xác nhận trước khi hủy. Từ chối phải giữ nguyên lịch.
10. Xác nhận hủy chỉ đổi trạng thái, giữ dòng trong SQLite và thẻ “Đã hủy” sau khi tải lại. Giờ vừa hủy hết bận và đặt lại được.
11. Dùng tiếng Việt cho thông báo thành công, lỗi và xác nhận. Nếu nội dung trống hoặc chỉ gồm khoảng trắng, báo lỗi và không tạo lịch.
12. Không có thao tác thêm, sửa hoặc xóa phòng.
