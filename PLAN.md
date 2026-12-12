# Chinese Learning — kế hoạch sản phẩm và triển khai

## Mục tiêu

Xây dựng ứng dụng web/PWA học tiếng Trung phổ thông cho người Việt. Lộ trình bài học ban đầu bám theo bộ *Emotional Chinese*, với chữ Hán giản thể, pinyin có dấu thanh và giải thích tiếng Việt. Có thể bổ sung nhãn HSK sau khi chốt phiên bản chuẩn và hoàn thành bảng đối chiếu.

Ứng dụng là dự án riêng. Có thể tham khảo cách tổ chức bài, flashcard, lưu tiến độ và phát âm trong app Japanese, đồng thời tạo dữ liệu, điều hướng và lưu trữ riêng cho tiếng Trung.

## Mục tiêu mở rộng: trọn bộ Giáo trình chuẩn HSK

Giáo trình chuẩn HSK cần trở thành một lộ trình học đầy đủ trong app, dùng cùng luồng học với Emotional Chinese: danh sách sách, bài học theo URL, từng bước từ vựng → ngữ pháp/ghi chú sách → bài khóa → bài tập, flashcard, thư viện tra cứu và lưu tiến độ. Phạm vi là HSK 1–6, tổng 146 bài.

Một bài chỉ được xem là hoàn chỉnh khi có: từ mới theo đúng bài với chữ Hán, pinyin, nghĩa và trang nguồn; hai câu ví dụ ngữ nghĩa cho mỗi từ (câu luyện mẫu được gắn nhãn riêng, không tính là ví dụ); phần ngữ pháp hoặc ghi chú dùng từ phân biệt rõ nội dung xác nhận từ sách với phần app biên soạn; bài đọc có chủ đề và mục tiêu khớp bài, có pinyin/nghĩa/nghe toàn đoạn; bài tập tương tác có đáp án, giải thích và tham chiếu workbook. Nội dung đọc và câu hỏi của app được biên soạn riêng theo mục tiêu bài, không chép toàn bộ trang sách/workbook.

Trạng thái hiện tại (12/12/2026): lộ trình có đủ 146 bài theo cấu trúc 15 + 15 + 20 + 20 + 36 + 40, với 5.559 mục từ được phân theo bài. Mỗi từ có ít nhất hai câu ví dụ Hanzi khác nhau; tất cả bài có từ vựng, ngữ pháp/ghi chú, bài đọc do app biên soạn, câu hỏi, và tham chiếu trang lý thuyết/workbook. Mỗi bài cũng có câu hỏi chọn đáp án cùng ba dạng luyện tương tác do app tạo: nghe bằng TTS, nhập pinyin và sắp xếp câu. Đây là một lộ trình học đủ cấu trúc cho HSK 1–6, **không phải bản chép lại đầy đủ từng trang sách**.

Nhãn nguồn tách heading hoặc từ theo sách khỏi ví dụ, bài đọc và giải thích do app biên soạn. HSK 4 có heading ngữ pháp được đối chiếu với mục 注释; HSK 5 dùng ghi chú trong sách và các điểm ngữ pháp do app tổng hợp; HSK 6 có 99 heading đối chiếu mục lục ghi chú ở hai tập, còn pattern, diễn giải tiếng Việt và câu minh họa do app biên soạn. HSK 1–3 đã rà cấu trúc/mốc trang theo mục lục OCR; scan/OCR chưa đủ để xác nhận nguyên văn toàn bộ nội dung hay mọi dấu thanh và sắc thái nghĩa. Các câu đọc, nghĩa ví dụ và đáp án vẫn cần người duyệt trước khi coi là bản học liệu biên tập cuối.

Kiểm kê SSR ngày 12/12/2026: HSK 1 210/210 từ, HSK 2 174/174, HSK 3 329/329, HSK 4 612/612, HSK 5 1.643/1.643, HSK 6 2.591/2.591; tổng 5.559/5.559. Cả 146/146 bài có tham chiếu trang, các mục học chính và đúng một câu cho từng dạng nghe/nhập pinyin/sắp xếp câu. Không có ID từ trùng hoặc từ thiếu hai ví dụ khác nhau. HSK 5 có dải trang lý thuyết cho đủ 36 bài: Bài 1–18 được đối chiếu trang mở đầu và số trang in; Bài 19–36 theo mục lục Tập 2. App chưa có audio thu sẵn hoặc bộ minh họa riêng cho giáo trình chuẩn HSK; bài nghe đọc nội dung bằng TTS trên thiết bị.

## Học liệu và phạm vi

Bộ tài liệu tiếng Trung có 10 PDF, trong đó ba cặp là tệp trùng nội dung. Các tài liệu duy nhất gồm sách phát âm, Tập 1 lý thuyết và bài tập, Tập 2 lý thuyết và bài tập, Tập 3 lý thuyết và bài tập.

| Phạm vi | Nội dung |
| --- | --- |
| Thử nghiệm dọc | Giới thiệu phát âm ngắn và Tập 1, Bài 1 |
| Bản hiện tại | Đủ 25 bài Tập 1, 25 bài Tập 2, flashcard theo bài và 8 bài cốt lõi của sách phát âm |
| Giai đoạn kế tiếp | Rà soát phát âm, lập bảng đối chiếu HSK theo phiên bản chuẩn đã chọn, sau đó nhập Tập 3 |

Mục **Phát âm** hiện có 8 bài cốt lõi theo sách: thanh mẫu, vận mẫu đơn/ghép, thanh điệu, thanh nhẹ, biến điệu thanh 3 và 不/一, âm cuốn lưỡi 儿, số đếm và quy tắc ghi pinyin. Bài có ví dụ nghe bằng TTS zh-CN trên thiết bị và câu tự kiểm tra; chưa dùng bản thu sách hoặc chấm phát âm. Phần giới thiệu trang 5–18, đáp án, bài tập bổ trợ, bài hát và thơ chưa nhập. Xem [tiêu chí nghiệm thu phát âm](docs/pronunciation-acceptance.md).

Năm bài đầu theo mục lục Tập 1:

1. **Tên của bạn là gì?** Chào hỏi, tên, quốc tịch và thông tin cơ bản.
2. **Nhà bạn có những ai?** Hỏi về gia đình.
3. **Trên bàn có một quyển sách.** Vị trí và lượng từ.
4. **Bạn có biết tiếng Trung không?** Nói về khả năng.
5. **Hôm nay ngày mấy tháng mấy?** Ngày tháng và thứ.

## Luồng học chính

1. Trang chủ hiển thị bài học tiếp theo, lộ trình, tiến độ và số thẻ đến hạn ôn.
2. Màn bài học trình bày hội thoại theo từng câu. Người học bật/tắt pinyin và nghĩa Việt, phát âm từng câu, mở từ vựng và mẫu ngữ pháp.
3. Bài luyện dùng câu hỏi do dự án biên soạn theo mục tiêu và ngữ pháp của từng bài. Bài 6–25 hiện có năm câu chọn đáp án mỗi bài; không chép lại nguyên bộ bài tập hoặc phần nghe của sách.
4. Flashcard ôn chữ Hán, pinyin và nghĩa. Người học đánh dấu mục khó và làm lại câu sai.
5. Tiến độ được lưu trên thiết bị, để người học tiếp tục sau khi đóng ứng dụng.

## Giao diện

Ưu tiên điện thoại, đồng thời hỗ trợ desktop. Thanh điều hướng gồm **Trang chủ**, **Bài học** và **Ôn tập**. Bố cục mẫu và bản kế hoạch HTML được lưu riêng trong workspace.

## Đề xuất kiến trúc ban đầu

Khởi tạo web app riêng bằng Vite, React và TypeScript, theo stack đã dùng trong app Japanese. Giữ phạm vi nền tảng ở web/PWA cho MVP.

Thư mục dự kiến:

- src/app cho điều hướng, khung ứng dụng và trạng thái.
- src/features/home cho lộ trình và tiến độ.
- src/features/lessons cho nội dung bài và bài luyện.
- src/features/review cho flashcard và mục đến hạn.
- src/features/pronunciation cho nhập môn phát âm.
- src/data/books cho giáo trình và workbook dạng JSON.
- src/lib/storage cho lưu tiến độ cục bộ.
- src/lib/speech cho phát âm zh-CN.
- public/audio/zh-CN cho bản thu đã duyệt.

### Dữ liệu bài học

Mỗi mục nội dung có ID ổn định và tham chiếu nguồn để có thể sửa hoặc bổ sung bài mà không mất tiến độ học. Dữ liệu bài gồm mã sách, số bài, tiêu đề tiếng Trung và tiếng Việt, mục tiêu, hội thoại, từ vựng, ngữ pháp, câu hỏi và tham chiếu trang nguồn.

Từ vựng cần lưu chữ Hán, pinyin, nghĩa Việt, từ loại, ví dụ và tùy chọn âm Hán Việt. Hội thoại và từ vựng có tham chiếu âm thanh. Điểm ngữ pháp gồm cấu trúc, cách dùng, ví dụ và lưu ý dễ nhầm.

Trường HSK cần tách khỏi thứ tự sách. Khi xác minh xong, thêm phiên bản danh sách từ vựng và cấp độ HSK cho từng mục. Không gắn nhãn độ phủ HSK trước khi đối chiếu và duyệt.

### Tiến độ và ngoại tuyến

- Dùng kho lưu có namespace riêng như chinese-learning.v1, không dùng chung dữ liệu Japanese.
- Lưu bài đang học, bài đã hoàn thành, mục khó, câu sai và trạng thái ôn.
- PWA cache phần khung ứng dụng và nội dung đã mở. Bổ sung cache audio theo bài sau khi có bản thu.
- Không phụ thuộc giọng đọc của hệ điều hành cho bài luyện nghe có chấm đáp án. Có thể cung cấp nút đọc zh-CN như công cụ hỗ trợ riêng.

## Các giai đoạn

### Giai đoạn 0 — chuẩn bị

- Xác nhận tên sản phẩm và biểu tượng tạm.
- Đối chiếu mục lục, số trang, bài và workbook với PDF.
- Chọn phiên bản chuẩn HSK cần dùng cho nhãn đối chiếu.
- Xác minh quyền sử dụng nội dung, ảnh và âm thanh trong ứng dụng công khai.
- Tạo schema dữ liệu và quy tắc đặt ID.

**Hoàn tất khi** dữ liệu Bài 1 có thể nhập, kiểm tra và đối chiếu ngược về đúng trang nguồn.

### Giai đoạn 1 — lát cắt dọc Bài 1

- Tạo Vite/React/TypeScript app và cấu hình PWA.
- Làm điều hướng ba màn hình và trang chủ theo bố cục mẫu.
- Dựng Bài 1 với hội thoại, pinyin, nghĩa Việt, từ vựng, ngữ pháp và câu hỏi mẫu.
- Thêm một bài phát âm nhập môn ngắn.
- Thêm lưu tiến độ và một bộ flashcard.
- Chuẩn bị một bộ âm thanh tiếng Phổ thông đã duyệt.

**Hoàn tất khi** người học mở Bài 1, làm câu hỏi, xem phản hồi, ôn thẻ rồi quay lại vẫn giữ tiến độ trên điện thoại.

### Giai đoạn 2 — hoàn thành Tập 1

- Nhập và duyệt Bài 2–5 cùng bài tập tương ứng. **Đã hoàn thành.**
- Nhập nội dung Bài 6–25, nối vào lộ trình và flashcard từng bài. **Đã hoàn thành trong bản hiện tại.**
- Hoàn thiện tìm kiếm từ trong phạm vi bài đã học.
- Kiểm tra trạng thái tải lại trang, khôi phục phiên và dùng lại nội dung đã cache khi ngoại tuyến.
- Kiểm tra bố cục điện thoại và desktop, khả năng đọc pinyin/chữ Hán và các thao tác bàn phím.

**Hoàn tất khi** năm bài có đủ dữ liệu đã duyệt, liên kết nguồn, đáp án, phản hồi và đường ôn tập.

### Giai đoạn 3 — nhập Tập 2

- Nhập đủ 25 bài Tập 2 vào lộ trình, bài học, thư viện ngữ pháp, tìm kiếm, flashcard và bài tập. **Đã hoàn thành trong bản hiện tại.**
- Đối chiếu mục lục, lý thuyết và workbook; giữ trang nguồn cho từng bài. **Đã hoàn thành.**
- Dùng ảnh minh họa riêng theo bài; không đưa nguyên trang scan hoặc audio gốc vào repository.

### Giai đoạn 4 — đối chiếu HSK và mở rộng học liệu

- Nhập đủ 146 bài Giáo trình chuẩn HSK 1–6, gắn trang nguồn và đưa từ vựng vào tra cứu/flashcard. **Đã hoàn thành ở mức lộ trình app; nội dung đọc/giải thích/bài tập là phần app biên soạn theo bài.**
- Đối chiếu tiêu đề bài, từ vựng, ghi chú/ngữ pháp và mốc trang với các tài liệu hiện có. **Đã hoàn thành vòng kiểm kê cấu trúc; cần hiệu đính người đọc trên bản scan trước khi gọi là bản biên tập cuối.**
- Rà soát sách phát âm và nhập Tập 3.
- Cân nhắc đồng bộ tài khoản, nhắc ôn, luyện viết chữ và bài kiểm tra tổng hợp.
- Theo dõi phản hồi học viên trước khi mở rộng chức năng.

## Quy trình tạo nội dung

PDF là bản quét nên trích xuất chữ tự động có thể sai hoặc không có kết quả. Dùng OCR để hỗ trợ nhập liệu, rồi so từng chữ Hán, dấu thanh, nghĩa, ví dụ và đáp án với trang quét. Có người duyệt nội dung trước khi phát hành. Không đưa toàn bộ trang sách hoặc bản quét vào gói ứng dụng.

Quy trình cho mỗi bài:

1. Ghi mục tiêu, từ mới, cấu trúc và trang tham chiếu từ lý thuyết.
2. Đối chiếu workbook để lập câu luyện và đáp án.
3. Nhập dữ liệu theo schema và xác nhận ID không trùng.
4. Rà soát độc lập chữ Hán, pinyin, nghĩa Việt và đáp án.
5. Thu hoặc tạo âm thanh, duyệt phát âm và gắn tệp.
6. Kiểm tra đủ nguồn, audio, dữ liệu và liên kết trong bài.

## Tiêu chí nghiệm thu MVP

- Có thể dùng từ trang chủ đến bài học, làm bài luyện và ôn flashcard.
- Hội thoại hiển thị đúng chữ Hán, pinyin có dấu và nghĩa Việt theo tùy chọn.
- Mỗi bài có mục tiêu, đáp án và tham chiếu nguồn đã kiểm tra.
- Tiến độ cục bộ tồn tại sau khi tải lại trang.
- Nội dung đã mở có thể truy cập khi ngoại tuyến theo cấu hình cache.
- Pinyin, chữ Hán, nút bấm và thanh điều hướng đọc được trên điện thoại.
- Nhãn HSK chỉ xuất hiện sau khi ghi rõ phiên bản chuẩn và hoàn tất đối chiếu.

## Rủi ro và quyết định cần chốt

| Việc cần chốt | Ảnh hưởng |
| --- | --- |
| Phiên bản chuẩn HSK | Danh sách từ và cách gắn cấp độ có thể khác nhau |
| Quyền sử dụng nội dung sách | Quyết định nội dung nào có thể phát hành |
| Nguồn âm thanh tiếng Phổ thông | Ảnh hưởng chất lượng nghe và độ tin cậy của bài luyện |
| Phạm vi phát hành đầu tiên | Chọn bản thử một bài hay MVP đủ năm bài |

## Tài liệu tham khảo

- Sách nguồn và workbook được lưu ngoài repo. Chỉ thêm nội dung vào repo sau khi đã xác minh quyền sử dụng.
- App Japanese là tài liệu tham khảo về cấu trúc bài, flashcard, tiến độ và phát âm.
- Bố cục mẫu và kế hoạch HTML ban đầu được lưu riêng trong workspace.
- Tiêu chí và trang nguồn Bài 6–25: [docs/lessons-6-25-acceptance.md](docs/lessons-6-25-acceptance.md).
