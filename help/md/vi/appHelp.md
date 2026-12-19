# Hướng dẫn Novela

## Bắt đầu
Novela là công cụ đọc và tổng hợp nội dung: ứng dụng không kèm sẵn thư viện truyện. Bạn có thể nhập sách TXT/EPUB hoặc thêm nguồn sách tương thích để tìm kiếm, khám phá và đọc.

## Web Service trong mạng LAN
1. Bật Web Service trong ứng dụng trên điện thoại.
2. Mở địa chỉ ứng dụng hiển thị bằng trình duyệt trên thiết bị cùng mạng LAN, hoặc dùng giao diện web đã triển khai với tham số `?server=http://<ip-điện-thoại>:1122/`.
3. Các mục chính của web: **Giá sách**, **Khám phá**, **Nguồn sách**, **Nguồn RSS** và **Trợ giúp**.
4. Mở chi tiết truyện trong Khám phá để thêm vào kệ hoặc thêm và đọc ngay; chờ trạng thái đồng bộ trước khi chuyển thiết bị.
5. Tiến trình đọc được lưu giữa ứng dụng và trình duyệt qua database trên điện thoại. Request cũ không ghi đè tiến trình mới.

Web Service cần điện thoại vẫn chạy và kết nối được. Khi mất mạng, giữ tab để thử lại; chưa có hàng đợi offline bền vững sau khi đóng trình duyệt. Một số bộ lọc tương tác của nguồn cần chọn trong ứng dụng điện thoại. Giao diện web hỗ trợ lưới/danh sách, lưu lựa chọn trên trình duyệt và tự động đồng bộ trạng thái kết nối.

## Giao diện và cài đặt web
- Nút **Cài đặt** (biểu tượng bánh răng) ở góc trên bên phải mở bảng **Giao diện**.
- Chọn chế độ **Theo hệ thống**, **Sáng**, **Tối**, **Đen OLED**, **Giấy ngà**, **Xám dịu** hoặc **E-ink**; chọn bố cục Hiện tại/Phẳng/Phẳng gọn; chọn tông màu nhấn hoặc tùy chỉnh màu.
- Ngôn ngữ giao diện tự động theo ngôn ngữ hệ thống thiết bị (tiếng Việt, Trung, Anh; ngôn ngữ khác dùng tiếng Việt), không còn mục chọn ngôn ngữ riêng trong bảng cài đặt.
- Chế độ **E-ink** dùng đen trắng tương phản cao, bỏ chuyển động/bóng và phù hợp cho thiết bị mực điện tử. Làm tươi màn hình vẫn do trình duyệt và thiết bị quản lý.

## Giá sách
- Xem sách đã thêm, tìm theo tên sách/tác giả, đổi kiểu lưới hoặc danh sách và tiếp tục đọc từ tiến trình đã lưu.
- Quản lý nhóm sách, sắp xếp lại nhóm, thêm sách bằng URL nếu nguồn hỗ trợ; nhấn giữ hoặc mở menu sách để xem chi tiết và thao tác khác.
- Khi thêm lại truyện đã có trên kệ, ứng dụng giữ nguồn và tiến trình cũ.

## Khám phá
- Chọn nguồn đang bật Khám phá, lọc theo **Loại nội dung** (tiểu thuyết, manga, âm thanh, phim), chọn **Nhóm danh mục** và **Thể loại**, hoặc tìm theo tên truyện.
- Nguồn chỉ liệt kê/xếp hạng có thể không có nội dung đọc được; hãy chọn nguồn có quy tắc chi tiết, mục lục và nội dung chương phù hợp.
- Nguồn cần đăng nhập, CAPTCHA, DASH/MPD hoặc DRM riêng có thể cần xử lý trong ứng dụng điện thoại.

## Nguồn sách và nguồn RSS
- Nhập nguồn từ tệp/liên kết, tạo hoặc sửa nguồn, bật/tắt, lọc theo nhóm, chọn nhiều và sắp xếp.
- Chấm xanh: có Khám phá và đang bật; chấm đỏ: có Khám phá nhưng tắt; biểu tượng chìa khóa: nguồn có cấu hình đăng nhập.
- Gỡ lỗi nguồn qua WebSocket và kiểm tra sức khỏe nguồn giúp thử nhanh quy tắc; kết quả chỉ mang tính tham khảo. Hãy mở truyện thật để xác nhận trước khi dùng rộng.
- Đăng nhập nguồn trên điện thoại. Không chia sẻ cookie, mật khẩu hoặc token trong nguồn xuất ra.

## Đọc truyện, manga và nội dung đa phương tiện
- Trình đọc web có mục lục, tìm chương, phông/cỡ chữ, khoảng cách dòng/đoạn, chiều rộng trang và chế độ cuộn/lật phù hợp.
- Manga được hiển thị theo trang; âm thanh/phim có điều khiển phát, tua và chọn tập khi trình duyệt hỗ trợ codec. Tiến trình manga lưu theo trang; âm thanh/phim lưu theo thời gian và dùng chung với ứng dụng.
- Chương VIP hoặc đã mua giữ nhãn từ nguồn. Quyền đọc phụ thuộc nguồn và tài khoản đang đăng nhập; lỗi tải nội dung không được thay bằng nội dung giả.
- Trình đọc web chỉ hỗ trợ một số loại nội dung; nếu trình duyệt không hỗ trợ codec hoặc loại sách, hãy mở trên điện thoại.

## Sách cục bộ và WebDAV
- Thêm TXT/EPUB từ menu Giá sách trong ứng dụng hoặc mở tệp bằng Novela. Cấp quyền cho thư mục con trong vùng dùng chung như `Documents/Books`.
- Nếu mục lục TXT trống, thử quy tắc mục lục khác; nếu chữ lỗi, kiểm tra mã hóa và ưu tiên UTF-8.
- Sách WebDAV và sao lưu WebDAV là hai chức năng khác nhau. Kiểm tra bản sao lưu trước khi xóa dữ liệu hoặc khôi phục đè.

## Tiến trình, bản dịch và quy tắc
- Đồng bộ LAN dùng database trên điện thoại; không cần WebDAV khi đọc qua chính điện thoại đó. Đồng bộ cloud là cấu hình riêng.
- Bản dịch nội dung Trung → Việt hoạt động theo mặc định của ứng dụng; giao diện web không còn công tắc riêng trong bảng cài đặt. Nếu hai bên hiển thị bản dịch/thay thế khác nhau, chương vẫn dùng chung nhưng vị trí ký tự có thể gần đúng.
- Quy tắc thay thế xử lý văn bản; quy tắc đoạn xử lý toàn chương khi được bật cho sách. Thử trên một sách trước khi áp dụng rộng. Đọc trợ giúp tương ứng trước khi chỉnh JS, XPath, regex, TTS hoặc tác vụ tự động.

## Khi gặp lỗi
- Giữ tên nguồn, URL truyện, chương và thông báo lỗi để kiểm tra.
- Giảm số luồng nếu tìm kiếm làm máy chậm; kiểm tra kết nối, quyền thư mục và trang gốc.
- Kiểm tra dịch vụ Web trên điện thoại rồi thử lại; sao lưu dữ liệu trước khi nâng cấp, sửa nguồn hoặc khôi phục.
