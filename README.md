# Chinese Learning

Ứng dụng web/PWA học tiếng Trung phổ thông cho người Việt. Pilot hiện triển khai Trang chủ, Tập 1 Bài 1–2, luyện nghe thanh điệu và flashcard ôn từ theo từng bài.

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
- Hội thoại minh họa Bài 1–2 được biên soạn cho pilot, bám chủ đề và mục tiêu của giáo trình.
- Bài 2 gồm 20 từ, sáu điểm ngữ pháp và kiểm tra năm câu về gia đình, tuổi, nghề nghiệp và cấu trúc câu; hoàn thành sau khi trả lời đúng toàn bộ câu.
- Flashcard lưu trạng thái từ đã nhớ/cần ôn riêng cho từng bài; thẻ cần ôn quay lại ở lượt mở sau.
- Câu trả lời kiểm tra được lưu theo từng bài và phục hồi sau khi tải lại trang.
- Mục tiêu và nhóm từ mới dựa theo Tập 1 của Emotional Chinese.
- Phát âm tiếng Trung dùng giọng zh-CN có trên thiết bị. Bài nghe chính thức sẽ cần bộ âm thanh được duyệt.
- Nhãn cấp độ HSK chưa gắn cho đến khi chốt phiên bản chuẩn và hoàn thành bảng đối chiếu.
- Việc phát hành nội dung Bài 2 lên repo public/GitHub Pages chờ xác minh văn bản cho phép sử dụng nội dung sách; xem [tiêu chí nghiệm thu Bài 2](docs/lesson-2-acceptance.md).

Xem [kế hoạch sản phẩm](PLAN.md) để biết phạm vi các giai đoạn tiếp theo.
