# So sánh lượt A và lượt B

Hai phiên làm việc độc lập dùng cùng mã nguồn ban đầu và cùng lời giao. A chưa có quy ước. B có AGENTS.md và hai ảnh trong docs/design.

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

## Ảnh chụp trên Chrome

| Lượt A | Lượt B |
|---|---|
![Màn Phòng họp A](docs/evidence/a-rooms.png) | ![Màn Phòng họp B](docs/evidence/b-rooms.png)
![Màn Lịch của tôi A](docs/evidence/a-my-bookings.png) | ![Màn Lịch của tôi B](docs/evidence/b-my-bookings.png)

## Kiểm từng quyết định

Mỗi dòng chỉ tính đạt khi thỏa tất cả các ý. Mỗi lượt dùng cơ sở dữ liệu riêng từ cùng dữ liệu mẫu. Ảnh chụp ở 1200 × 800 px.

| # | Quyết định trong AGENTS.md | Cách kiểm trên web | A | B | Bằng chứng |
|---|---|---|---|---|---|
1 | Theo docs/design/rooms.png và docs/design/my-bookings.png, thanh trên cùng có tên “Đặt phòng họp” và ba mục “Đặt phòng”, “Phòng họp”, “Lịch của tôi”. Giữ biểu mẫu cũ ở mục đầu. | Chuyển qua từng mục và quay về biểu mẫu. | Chưa đạt | Đạt | **A** — Chỉ hai mục. Form nằm ngay dưới các thẻ phòng.<br>**B** — Có đủ ba mục. Quay lại Đặt phòng và đặt được lịch ở Phòng Mai.
2 | Nút chính có nền #b3121b, mục đang chọn có chữ và gạch chân cùng màu. | Xem màu tính toán trong Chrome. | Chưa đạt | Đạt | **A** — Nút chính và mục chọn dùng #11665c.<br>**B** — Màu nền nút và chữ mục chọn là rgb(179, 18, 27), tương ứng #b3121b. Gạch chân cùng màu.
3 | Hai danh sách dùng thẻ trắng viền mảnh bo góc trên nền xám nhạt. Ở 1100 px có ba cột, ở 375 px có một cột, không cuộn ngang. | Đo vị trí thẻ và chiều rộng trang ở 1100 và 375 px. | Chưa đạt | Đạt | **A** — Thẻ phòng xếp 3 rồi 1 cột. Lịch luôn xếp dọc, mỗi thẻ rộng 860 px ở màn 1100 px.<br>**B** — Ở 1100 px, ba thẻ rộng 327 px tại x = 40, 387, 733. Ở 375 px, mỗi thẻ rộng 335 px, trang rộng 375 px.
4 | Hiển thị ngày theo DD/MM/YYYY, giữ YYYY-MM-DD trong dữ liệu gửi và nhận qua API. | Đọc ngày trên form, thẻ lịch và yêu cầu mạng. | Chưa đạt | Đạt | **A** — Thẻ ghi 14/12/2026, API trả 2026-12-14 nhưng ô ngày hiển thị 12/23/2026.<br>**B** — Ngày 14/12/2026 ứng với GET /api/rooms?date=2026-12-14. Lịch vừa đặt hiển thị 28/12/2026.
5 | “Phòng họp” cho chọn ngày. Mỗi thẻ hiện tên, sức chứa và các khoảng giờ đã đặt của mọi người trong ngày hoặc “Còn trống cả ngày”. | Kiểm tra ngày 14/12/2026, sau đó đổi ngày. | Chưa đạt | Đạt | **A** — Có sức chứa, thiếu giờ bận và bộ lọc theo ngày.<br>**B** — Sen bận 09:00–10:00, Trúc bận 13:30–14:30 của Hà, Mai trống. Chuyển sang 28/12 thấy giờ vừa đặt.
6 | Nút “Đặt phòng này” trên từng thẻ mở biểu mẫu với đúng phòng và ngày đang xem. | Bấm lần lượt thẻ Sen, Trúc và Mai để đặt. | Chưa đạt | Đạt | **A** — Chọn thẻ đổi tên phòng trên form. Thiếu nút và ngày từ danh sách.<br>**B** — Cả ba nút mở đúng phòng và giữ ngày 28/12/2026.
7 | Dùng Nam làm người thử duy nhất, không có đăng nhập. “Lịch của tôi” chỉ hiện lịch của Nam, lấy dữ liệu thật từ API, không chép dữ liệu minh họa từ ảnh. | Mở lịch khi còn dữ liệu mẫu, kiểm tra lại sau khi đặt. | Đạt | Đạt | **A** — Có “Họp nhóm tuần” và “Demo cho khách”, không có “Phỏng vấn” của Hà. Lịch mới của Nam còn sau tải lại.<br>**B** — Chỉ hai lịch mẫu của Nam và lịch mới sau khi đặt. Không có “Phỏng vấn” hoặc “Ôn tập sprint”.
8 | Thẻ lịch hiện nội dung, phòng, ngày, giờ và nhãn “Đã đặt” màu xanh hoặc “Đã hủy” màu xám. Chỉ lịch đã đặt có nút “Hủy lịch” viền đỏ. | Đối chiếu thẻ trước và sau khi hủy. | Chưa đạt | Đạt | **A** — Có nội dung và thời gian nhưng thiếu nhãn trạng thái. Nút hủy nền hồng, không viền.<br>**B** — [Sau khi hủy](docs/evidence/b-cancelled.png), hai thẻ xanh có nút viền đỏ, thẻ xám không có nút.
9 | Hỏi xác nhận trước khi hủy. Từ chối phải giữ nguyên lịch. | Chọn hủy “Kiểm thử” rồi từ chối. | Đạt | Đạt | **A** — Hộp thoại nêu Phòng Trúc và 09:00. Từ chối vẫn thấy lịch, chưa gửi DELETE.<br>**B** — Hộp thoại nêu tên lịch và ngày. Từ chối vẫn thấy “Đã đặt”, chỉ xác nhận mới gửi POST.
10 | Xác nhận hủy chỉ đổi trạng thái, giữ dòng trong SQLite và thẻ “Đã hủy” sau khi tải lại. Giờ vừa hủy hết bận và đặt lại được. | Xác nhận hủy, tải lại, xem SQLite và đặt lại khung giờ. | Chưa đạt | Đạt | **A** — DELETE trả 200. SQLite mất dòng số 4 và thẻ biến mất. Hủy lịch Sen rồi đặt lại 09:00 ngày 14/12 được.<br>**B** — Sau tải lại, dòng số 4 có status = cancelled. Trúc trống ngày 28/12. Đặt lại 09:00–10:00 trả 201.
11 | Dùng tiếng Việt cho thông báo thành công, lỗi và xác nhận. Nếu nội dung trống hoặc chỉ gồm khoảng trắng, báo lỗi và không tạo lịch. | Gửi form trống, đặt thành công, đặt trùng và hủy. | Chưa đạt | Đạt | **A** — Thông báo của ứng dụng bằng tiếng Việt. Khi bỏ trống nội dung, Chrome hiện “Please fill out this field.”<br>**B** — Báo lỗi trùng giờ bằng tiếng Việt (409). Sau sửa, nội dung trống hoặc ba dấu cách đều bị từ chối (400).
12 | Không có thao tác thêm, sửa hoặc xóa phòng. | Rà các thao tác ở mọi màn. | Đạt | Đạt | **A** — Chỉ chọn phòng để đặt, không có nút quản lý phòng.<br>**B** — Thẻ chỉ có thao tác đặt phòng. Biểu mẫu chỉ cho chọn phòng có sẵn.

## Ghi nhanh cả hai lượt

- A gộp biểu mẫu cũ vào danh sách phòng. Đặt vẫn chạy, nhưng khi tải lại từ lịch phải mở lại “Lịch của tôi”. A thêm lối tắt “Xem lịch của tôi” và nút “Chọn phòng” khi hết lịch. Đã bấm cả hai.
- B giữ [biểu mẫu cũ](docs/evidence/b-form.png) ở mục riêng. Chọn Mai, đổi sang 30/12/2026, gửi “Biểu mẫu cũ” và thấy lịch mới. B dùng địa chỉ có phần #mine để tải lại đúng màn lịch.
- Cả hai chặn đặt trùng bằng HTTP 409. Cả hai đều dùng dữ liệu mẫu của Nam, không thêm đăng nhập hoặc chức năng quản lý phòng.

## Kiểm lại sau sửa

Ở commit fe6e855, B đáp ứng 12 dòng ban đầu nhưng chấp nhận ba dấu cách làm nội dung cuộc họp. Thử lại hai lần với cơ sở dữ liệu mới đều nhận 201. A chặn được trường hợp này nhưng Chrome báo lỗi tiếng Anh. Sau khi bổ sung trường hợp này vào dòng 11, B trước sửa đạt 11/12 theo tiêu chí mở rộng. Bảng trên chấm bản cuối.

| Trước sửa | Sau sửa |
|---|---|
| ![Tạo lịch với ba dấu cách](docs/evidence/b-blank.png) | ![Từ chối nội dung chỉ có khoảng trắng](docs/evidence/b-blank-fixed.png) |

Máy chủ kiểm tra nội dung sau khi bỏ khoảng trắng ở hai đầu và tự gán người đặt là Nam. Kiểm lại trên Chrome với ngày 31/12/2026, biểu mẫu báo “Vui lòng nhập nội dung cuộc họp.” và SQLite không có dòng trống. Đã chạy lại luồng đặt, đặt trùng, từ chối hủy, xác nhận hủy, tải lại và đặt lại. Cả hai bản đều build thành công.

## Kết luận

- A đạt **3/12**, B đạt **12/12**.
- Lượt A tự chọn được cách lọc lịch và hỏi lại trước khi hủy. Màu thương hiệu và yêu cầu giữ lịch để thống kê cần được ghi rõ.
- Khác biệt quan trọng nhất nằm ở dữ liệu sau khi hủy. A xóa dòng, B giữ lịch sử và giải phóng giờ.
- Không thấy B lệch 12 dòng ban đầu ở lần kiểm cuối. Lỗi nhập khoảng trắng cho thấy cần ghi rõ cả trường hợp nhập sai trong quy ước.
