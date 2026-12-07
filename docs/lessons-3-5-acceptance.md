# Tập 1 · Bài 3–5 — tiêu chí nghiệm thu Level 1

## Phạm vi

- Bài 3 **桌子上有一本书** — vị trí, lượng từ, hỏi “ai/ở đâu”.
- Bài 4 **你会说汉语吗？** — khả năng, cách làm, mô tả món ăn.
- Bài 5 **今天是几月几号？** — ngày tháng, kế hoạch gia đình.
- Mỗi bài có hội thoại minh họa biên soạn cho app, mục tiêu, từ vựng trọng tâm, giải thích ngữ pháp và năm câu kiểm tra có phản hồi.
- Nội dung nghe và nói trong workbook chưa được chấm điểm vì bộ PDF không có audio đi kèm. Chưa gắn nhãn HSK.
- Không đưa scan, nguyên trang sách hay audio gốc vào repo.

## Tiêu chí nghiệm thu

1. Trang chủ nêu rõ pilot Tập 1 gồm Bài 1–5 và mở được cả năm bài; bài ngoài phạm vi pilot không được thể hiện như đã có nội dung. Bộ đếm tiến độ phản ánh năm bài này.
2. Bài 3 hiển thị 17 từ trọng tâm; Bài 4 hiển thị 16; Bài 5 hiển thị 18. Chữ Hán giản thể, pinyin, nghĩa Việt và ví dụ phải nhất quán.
3. Mỗi bài trình bày hội thoại, bật/tắt pinyin và nghĩa Việt, phát âm từng câu qua giọng zh-CN của thiết bị, mục từ vựng và giải thích ngữ pháp.
4. Mỗi bài có đúng năm câu kiểm tra bao phủ mục tiêu của bài. Đáp án sai cho phép thử lại; chỉ ghi hoàn thành sau khi trả lời đúng đủ năm câu. Trạng thái trả lời được phục hồi sau khi tải lại.
5. Flashcard mở đúng bộ từ của bài hiện hành; lật thẻ, nghe từ, đánh dấu đã nhớ/cần ôn, bộ đếm và lượt xem toàn bộ hoạt động như tiêu chí Bài 2. Trạng thái các bài không bị trộn.
6. Bài 1–2 tiếp tục hoạt động; chuyển giữa các bài không làm mất câu trả lời hoặc trạng thái hoàn thành. Câu trả lời, bài hoàn thành và trạng thái thẻ được lưu cục bộ sau khi tải lại.
7. `npm run build -- --base=/chinese-learning/` thành công. Bản production và service worker tải đúng dưới đường dẫn GitHub Pages.
8. Reviewer đối chiếu từ vựng, pinyin, nghĩa, quy tắc ngữ pháp và đáp án với trang nguồn được liệt kê bên dưới. Hội thoại ví dụ được ghi nhận là nội dung biên soạn, không phải trích nguyên văn hội thoại sách.
9. Không chấm bài nghe/nói khi chưa có audio đã duyệt; không gắn HSK khi chưa chọn phiên bản chuẩn và hoàn tất đối chiếu.

## Nguồn đối chiếu

| Bài | Lý thuyết (trang PDF; trang in) | Bài tập (trang PDF; trang in) | Điểm cần đối chiếu |
|---|---|---|---|
| 3 | 37–44; 18–25 | 12–14; 7–9 | Mục tiêu ở tr. 18; từ vựng tr. 20; ngữ pháp tr. 21–22 |
| 4 | 45–52; 26–33 | 15–17; 10–12 | Mục tiêu tr. 26; từ vựng tr. 28; ngữ pháp tr. 29–30 |
| 5 | 53–59; 34–40 | 18–20; 13–15 | Mục tiêu tr. 34; từ vựng tr. 35–36; ngữ pháp tr. 36–38 |

Trang bài tập có bài nghe và phản hồi nói cần audio ngoài phần PDF được cung cấp. Nguồn âm thanh phải được tìm và duyệt trước khi triển khai các bài đó.

## Cổng phát hành

Chủ repo đã xác nhận trong chat có văn bản cho phép sử dụng nội dung sách trong ứng dụng công khai. Không đưa văn bản cấp phép vào repo; rà lại phạm vi nếu sau này bổ sung scan, audio, hình ảnh hoặc nội dung nguyên văn khác.
