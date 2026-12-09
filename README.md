# Chinese Learning

Ứng dụng web/PWA học tiếng Trung phổ thông cho người Việt. Bản hiện tại có đủ nội dung học cho 25 bài của *Emotional Chinese · Tập 1*, flashcard theo từng bài và lộ trình cốt lõi 8 bài từ sách *Phát âm tiếng Trung*. Tập 2 và Tập 3 chưa được nhập.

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

## Nội dung hiện có

- Chữ Hán giản thể, pinyin có dấu thanh và nghĩa tiếng Việt.
- Nội dung Bài 1–25 gồm hội thoại minh họa, mục tiêu, từ vựng trọng tâm, điểm ngữ pháp và câu hỏi luyện tập được biên soạn theo từng bài.
- Bài 2–25 có năm câu kiểm tra mỗi bài; hoàn thành bài sau khi trả lời đúng toàn bộ câu.
- Flashcard lưu trạng thái từ đã nhớ/cần ôn riêng cho từng bài; thẻ cần ôn quay lại ở lượt mở sau.
- Câu trả lời kiểm tra được lưu theo từng bài và phục hồi sau khi tải lại trang.
- Mục tiêu, nhóm từ mới và tham chiếu trang dựa theo Tập 1 của Emotional Chinese.
- Phần phát âm có 8 bài theo thứ tự sách: thanh mẫu, vận mẫu, thanh điệu, biến điệu, âm cuốn lưỡi và quy tắc ghi pinyin. Ví dụ có nút nghe bằng giọng zh-CN trên thiết bị; chưa có audio nguồn hoặc bài nghe/phát âm được chấm điểm.
- Nhãn cấp độ HSK chưa gắn cho đến khi chốt phiên bản chuẩn và hoàn thành bảng đối chiếu.
- Chủ repo đã xác nhận có văn bản cho phép sử dụng nội dung sách trong app công khai. Hội thoại và ví dụ trong app do dự án biên soạn; không đưa scan hay audio gốc vào repo.
- Tiêu chí và trang nguồn cho [Bài 2](docs/lesson-2-acceptance.md), [Bài 3–5](docs/lessons-3-5-acceptance.md) và [Bài 6–25](docs/lessons-6-25-acceptance.md).
- Lộ trình và tiêu chí nghiệm thu [sách phát âm](docs/pronunciation-acceptance.md); phần giới thiệu đầu sách, đáp án, bài tập bổ trợ, bài hát và thơ chưa nhập.

Xem [kế hoạch sản phẩm](PLAN.md) để biết phạm vi các giai đoạn tiếp theo.
