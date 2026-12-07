# Chinese Learning

Ứng dụng web/PWA học tiếng Trung phổ thông cho người Việt. Pilot hiện triển khai Trang chủ, Tập 1 Bài 1, luyện nghe thanh điệu và flashcard ôn từ.

## Chạy tại máy

Cài gói bằng npm install, sau đó chạy npm run dev. Mở địa chỉ Vite hiển thị trong terminal. Tiến độ học được lưu trong local storage trên thiết bị.

## Lệnh

- npm run dev chạy máy chủ phát triển.
- npm run build kiểm tra TypeScript và tạo bản phát hành trong dist.
- npm run preview xem bản build.

## GitHub Pages

Ứng dụng dùng đường dẫn project page `/chinese-learning/`. Build bằng `npm run build -- --base=/chinese-learning/`, sau đó publish nội dung trong `dist` lên thư mục gốc của nhánh `gh-pages`. Trong **Settings → Pages**, chọn nhánh `gh-pages` và thư mục `/(root)` làm nguồn phát hành.

Địa chỉ dự kiến là https://tamokiloi.github.io/chinese-learning/.

Service worker được đăng ký trong bản production. Các tệp giao diện sẽ được cache khi mở app để có thể tải lại khi ngoại tuyến.

## Nội dung pilot

- Chữ Hán giản thể, pinyin có dấu thanh và nghĩa tiếng Việt.
- Hội thoại minh họa Bài 1 được biên soạn cho pilot.
- Mục tiêu và nhóm từ mới dựa theo Tập 1 của Emotional Chinese.
- Phát âm tiếng Trung dùng giọng zh-CN có trên thiết bị. Bài nghe chính thức sẽ cần bộ âm thanh được duyệt.
- Nhãn cấp độ HSK chưa gắn cho đến khi chốt phiên bản chuẩn và hoàn thành bảng đối chiếu.

Xem [kế hoạch sản phẩm](PLAN.md) để biết phạm vi các giai đoạn tiếp theo.
