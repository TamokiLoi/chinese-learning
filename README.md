# Chinese Learning

Ứng dụng web/PWA học tiếng Trung phổ thông cho người Việt. Bản hiện tại có lộ trình 25 bài *Emotional Chinese · Tập 1*, 25 bài *Tập 2 · Tăng tốc*, 20 bài *Tập 3 · Cất cánh*, cùng flashcard và lộ trình cốt lõi 8 bài từ sách *Phát âm tiếng Trung*.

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
- Tập 2 có đủ 25 bài, đánh số riêng trong lộ trình; mỗi bài có hội thoại mới do dự án biên soạn, từ vựng kèm ví dụ, ngữ pháp, 5 câu luyện tập và ảnh minh họa cắt từ phần tranh/ảnh của sách.
- Tập 3 có đủ 20 bài theo hai tài liệu đã nhập; mỗi bài có hội thoại biên soạn theo chủ đề, 6 từ trọng tâm kèm ví dụ, thẻ ngữ pháp theo bài (các bài ôn tập được ghi rõ), 5 câu hỏi và tranh minh họa lấy từ phần hội thoại của sách. Đây là nhóm từ trọng tâm, chưa phải toàn bộ danh sách từ trong sách.
- Tìm kiếm, thư viện ngữ pháp, bài tập và flashcard hoạt động xuyên Tập 1–3; trạng thái từng từ và câu trả lời vẫn lưu theo bài.
- Bài 2–25 của Tập 1 và các bài trong Tập 2–3 có câu kiểm tra; Tập 3 có thêm bài nghe bằng giọng đọc của trình duyệt, nhập pinyin và sắp xếp câu. Bài được hoàn thành khi trả lời đúng toàn bộ câu.
- Flashcard lưu trạng thái từ đã nhớ/cần ôn riêng cho từng bài; thẻ cần ôn quay lại ở lượt mở sau.
- Câu trả lời kiểm tra được lưu theo từng bài và phục hồi sau khi tải lại trang.
- Mục tiêu, nhóm từ mới và tham chiếu trang dựa theo các sách đã nhập; riêng Bài 18–20 của Tập 2 dùng ranh giới trang in kiểm tra từ tiêu đề và đầu trang vì mục lục lệch một trang.
- Nút “Nghe toàn bài” dùng giọng zh-CN có sẵn trên thiết bị. Nếu trình duyệt không có giọng tiếng Trung, app sẽ báo để người học vẫn theo pinyin. Audio gốc chưa được đưa vào gói phát hành.
- Phần phát âm có 8 bài theo thứ tự sách: thanh mẫu, vận mẫu, thanh điệu, biến điệu, âm cuốn lưỡi và quy tắc ghi pinyin; chưa có bài nghe/phát âm được chấm điểm.
- Nhãn cấp độ HSK chưa gắn cho đến khi chốt phiên bản chuẩn và hoàn thành bảng đối chiếu.
- Chủ repo đã xác nhận có văn bản cho phép sử dụng nội dung sách trong app công khai. Hội thoại và ví dụ trong app do dự án biên soạn; không đưa scan hay audio gốc vào repo.
- Tiêu chí và trang nguồn cho [Bài 2](docs/lesson-2-acceptance.md), [Bài 3–5](docs/lessons-3-5-acceptance.md), [Bài 6–25 Tập 1](docs/lessons-6-25-acceptance.md), [Tập 2 · Tăng tốc](docs/tang-toc-acceptance.md) và [Tập 3 · Cất cánh](docs/cat-canh-acceptance.md).
- Lộ trình và tiêu chí nghiệm thu [sách phát âm](docs/pronunciation-acceptance.md); phần giới thiệu đầu sách, đáp án, bài tập bổ trợ, bài hát và thơ chưa nhập.

Xem [kế hoạch sản phẩm](PLAN.md) để biết phạm vi các giai đoạn tiếp theo.
