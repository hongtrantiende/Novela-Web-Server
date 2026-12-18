## 3.26.34.150 · 18/12/2026

- Web Service mới dùng NanoHTTPD và giao diện Vue: Giá sách, Đọc truyện, Khám phá, Nguồn sách, Nguồn RSS, Tải và xuất, Gửi sách, Trợ giúp.
- Đồng bộ tiến độ đọc hai chiều giữa ứng dụng và trình duyệt trong mạng LAN; giữ tiến độ mới nhất khi mở lại trên điện thoại.
- Giao diện web đổi thương hiệu Novela, đổi mục Tủ sách thành Giá sách, thêm cài đặt địa chỉ máy chủ và chế độ E-ink.
- Bổ sung CORS cho phép Private Network để web đặt trên GitHub Pages kết nối tới dịch vụ web của điện thoại.
- Sửa lỗi máy chủ trả dữ liệu sai định dạng, lỗi tải nội dung chương và lỗi lưu tiến độ đọc trên web.

## 3.26.34.149 · 18/12/2026

- Thay dịch vụ web cũ bằng bản mới (NanoHTTPD + giao diện Vue): Giá sách, đọc truyện, nguồn sách, nguồn RSS và đồng bộ tiến độ đọc qua LAN.
- Cập nhật versionCode cho bản phát hành chính thức.

## 3.26.34.148 · 16/12/2026

- Đọc trực tiếp sources.json để báo cập nhật cho nguồn đã cài (so theo bookSourceUrl và hash nội dung, có nút Cập nhật ở Quản lý nguồn và Khám phá).
- Dịch thông báo lỗi tải xuống và dọn tính năng chia sẻ nguồn cộng đồng.
