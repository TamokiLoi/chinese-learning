import type { LessonContent, QuizQuestion, VocabularyItem } from "./data";

type WordRow = [slug: string, hanzi: string, pinyin: string, meaning: string, partOfSpeech: string, example: string, examplePinyin: string, exampleMeaning: string];

const words = (lesson: number, rows: WordRow[]): VocabularyItem[] => rows.map(([slug, hanzi, pinyin, meaning, partOfSpeech, example, examplePinyin, exampleMeaning]) => ({
  id: `ec1-lesson${lesson}-${slug}`, hanzi, pinyin, meaning, partOfSpeech, example, examplePinyin, exampleMeaning
}));

const q = (lesson: number, slug: string, prompt: string, pinyin: string, options: string[], answer: string, feedback: string): QuizQuestion => ({
  id: `l${lesson}-${slug}`, prompt, pinyin, options, answer, feedback
});

export const lessonContents11to15: Record<number, LessonContent> = {
  11: {
    id: "emotional-chinese-1-11", number: 11, title: "Hai mẹ con đã mua những gì?", titleChinese: "你们买了什么？", topic: "Mua sắm và kể việc đã xảy ra",
    objectives: ["Kể lại việc đã làm và món đồ đã mua.", "Hỏi người khác đã làm việc gì, ở đâu và bằng cách nào.", "Nhấn mạnh thời gian hoặc địa điểm của một việc đã xảy ra."],
    // Nguồn: Lý thuyết Tập 1, trang in 86–94 (PDF 105–113); workbook trang in 31–33 (PDF 36–38).
    dialogue: [
      { speaker: "A", hanzi: "你们昨天去哪儿了？", pinyin: "Nǐmen zuótiān qù nǎr le?", meaning: "Hôm qua hai mẹ con đã đi đâu?" },
      { speaker: "B", hanzi: "我们去商店买东西了。", pinyin: "Wǒmen qù shāngdiàn mǎi dōngxi le.", meaning: "Chúng tôi đã đến cửa hàng mua đồ." },
      { speaker: "A", hanzi: "你买了什么？", pinyin: "Nǐ mǎi le shénme?", meaning: "Bạn đã mua gì?" },
      { speaker: "B", hanzi: "我给姐姐买了一件衣服，还给爸爸买了药。", pinyin: "Wǒ gěi jiějie mǎi le yí jiàn yīfu, hái gěi bàba mǎi le yào.", meaning: "Tôi mua cho chị một bộ quần áo, còn mua thuốc cho bố." },
      { speaker: "A", hanzi: "你是在哪儿买的？", pinyin: "Nǐ shì zài nǎr mǎi de?", meaning: "Bạn đã mua ở đâu vậy?" },
      { speaker: "B", hanzi: "是在学校旁边的商店买的。", pinyin: "Shì zài xuéxiào pángbiān de shāngdiàn mǎi de.", meaning: "Tôi mua ở cửa hàng cạnh trường." }
    ],
    vocabulary: words(11, [
      ["dadianhua","打电话","dǎ diànhuà","gọi điện thoại","động từ ly hợp","我昨天给姐姐打电话了。","Wǒ zuótiān gěi jiějie dǎ diànhuà le.","Hôm qua tôi đã gọi điện cho chị."],
      ["mei","没","méi","không; chưa","phó từ phủ định","我没买报纸。","Wǒ méi mǎi bàozhǐ.","Tôi chưa mua báo."],
      ["jie","接","jiē","nhận; nghe máy","động từ","姐姐接了我的电话。","Jiějie jiē le wǒ de diànhuà.","Chị đã nghe điện thoại của tôi."],
      ["shangdian","商店","shāngdiàn","cửa hàng","danh từ","学校旁边有一个商店。","Xuéxiào pángbiān yǒu yí ge shāngdiàn.","Bên cạnh trường có một cửa hàng."],
      ["dongxi","东西","dōngxi","đồ vật; thứ","danh từ","你买了什么东西？","Nǐ mǎi le shénme dōngxi?","Bạn đã mua thứ gì?"],
      ["duo","多","duō","nhiều; bao nhiêu","tính từ / đại từ nghi vấn","商店里的人很多。","Shāngdiàn lǐ de rén hěn duō.","Trong cửa hàng có rất nhiều người."],
      ["yifu","衣服","yīfu","quần áo","danh từ","这些衣服都很好看。","Zhèxiē yīfu dōu hěn hǎokàn.","Những bộ quần áo này đều rất đẹp."],
      ["zhexie","这些","zhèxiē","những…này","đại từ chỉ định","这些东西是谁的？","Zhèxiē dōngxi shì shéi de?","Những món đồ này là của ai?"],
      ["jile","极了","jíle","cực kỳ; vô cùng","bổ ngữ mức độ","这件衣服漂亮极了。","Zhè jiàn yīfu piàoliang jí le.","Bộ quần áo này đẹp vô cùng."],
      ["ta","他","tā","anh ấy; ông ấy","đại từ","他昨天去了商店。","Tā zuótiān qù le shāngdiàn.","Hôm qua anh ấy đã đến cửa hàng."],
      ["shenti","身体","shēntǐ","cơ thể; sức khỏe","danh từ","爸爸的身体很好。","Bàba de shēntǐ hěn hǎo.","Sức khỏe của bố rất tốt."],
      ["yao","药","yào","thuốc","danh từ","妈妈去药店买药。","Māma qù yàodiàn mǎi yào.","Mẹ đến hiệu thuốc mua thuốc."],
      ["jiejie","姐姐","jiějie","chị gái","danh từ","我姐姐在北京工作。","Wǒ jiějie zài Běijīng gōngzuò.","Chị gái tôi làm việc ở Bắc Kinh."],
      ["zhidao","知道","zhīdào","biết","động từ","你知道他去哪儿了吗？","Nǐ zhīdào tā qù nǎr le ma?","Bạn biết anh ấy đã đi đâu không?"],
      ["zuotian","昨天","zuótiān","hôm qua","danh từ chỉ thời gian","昨天我给老师打电话了。","Zuótiān wǒ gěi lǎoshī dǎ diànhuà le.","Hôm qua tôi đã gọi điện cho giáo viên."],
      ["baozhi","报纸","bàozhǐ","báo","danh từ","爸爸每天早上看报纸。","Bàba měitiān zǎoshang kàn bàozhǐ.","Sáng nào bố cũng đọc báo."]
    ]),
    grammar: [
      { title: "Đưa hoặc làm gì cho ai với 给", pattern: "Chủ ngữ + 给 + người nhận + động từ + tân ngữ", explanation: "给 đứng trước người nhận để nêu hành động dành cho ai.", example: "我给姐姐买了一件衣服。", examplePinyin: "Wǒ gěi jiějie mǎi le yí jiàn yīfu.", exampleMeaning: "Tôi mua cho chị một bộ quần áo." },
      { title: "了 đánh dấu hành động đã xảy ra", pattern: "Động từ + 了 + tân ngữ", explanation: "了 đứng sau động từ để nêu một hành động đã hoàn thành trong ngữ cảnh.", example: "我昨天买了药。", examplePinyin: "Wǒ zuótiān mǎi le yào.", exampleMeaning: "Hôm qua tôi đã mua thuốc." },
      { title: "Nhấn mạnh mức độ với 极了", pattern: "Tính từ + 极了", explanation: "极了 theo sau tính từ để nói mức độ rất cao.", example: "这件衣服漂亮极了。", examplePinyin: "Zhè jiàn yīfu piàoliang jí le.", exampleMeaning: "Bộ quần áo này đẹp vô cùng." },
      { title: "Cụm 的 làm định ngữ hoặc danh từ hóa", pattern: "Cụm miêu tả + 的 + danh từ / 的 + danh từ được lược", explanation: "的 nối phần miêu tả với danh từ; khi danh từ đã rõ, 的 có thể thay cho danh từ đó.", example: "这是我昨天买的。", examplePinyin: "Zhè shì wǒ zuótiān mǎi de.", exampleMeaning: "Đây là món tôi mua hôm qua." },
      { title: "Hỏi người hoặc vật đang ở đâu với 呢", pattern: "Danh từ / đại từ + 呢？", explanation: "呢 có thể dùng trong câu hỏi ngắn để hỏi người hoặc vật đang ở đâu.", example: "你姐姐呢？", examplePinyin: "Nǐ jiějie ne?", exampleMeaning: "Chị bạn đâu rồi?" },
      { title: "Nhấn mạnh mức chênh lệch với 多了", pattern: "A + 比 + B + tính từ + 多了", explanation: "多了 đứng sau tính từ trong câu so sánh để nhấn mạnh mức chênh lệch lớn; mẫu này dùng 多了, không dùng 得多.", example: "这家商店比那家大多了。", examplePinyin: "Zhè jiā shāngdiàn bǐ nà jiā dà duō le.", exampleMeaning: "Cửa hàng này lớn hơn cửa hàng kia nhiều." },
      { title: "Nhấn mạnh thời gian, nơi chốn với 是…的", pattern: "Chủ ngữ + 是 + phần cần nhấn mạnh + động từ + 的", explanation: "Cấu trúc thường dùng để nhấn mạnh thời gian, địa điểm hoặc cách thức của việc đã xảy ra.", example: "我是昨天在商店买的。", examplePinyin: "Wǒ shì zuótiān zài shāngdiàn mǎi de.", exampleMeaning: "Tôi mua ở cửa hàng vào hôm qua." }
    ],
    questions: [
      q(11,"completed-le","我昨天买 ___ 一件衣服。","Wǒ zuótiān mǎi ___ yí jiàn yīfu.",["了","呢","多"],"了","了 đặt sau động từ để đánh dấu việc đã mua."),
      q(11,"recipient-gei","我 ___ 姐姐买了药。","Wǒ ___ jiějie mǎi le yào.",["给","从","在"],"给","给 nêu người nhận hành động."),
      q(11,"very-jile","这件衣服漂亮 ___。","Zhè jiàn yīfu piàoliang ___.",["极了","哪里","昨天"],"极了","极了 theo sau tính từ để nhấn mạnh mức độ."),
      q(11,"where-ne","你姐姐 ___？","Nǐ jiějie ___?",["呢","的","吗了"],"呢","Danh từ + 呢 có thể hỏi người đó đang ở đâu."),
      q(11,"emphasis-shide","你 ___ 在哪儿买的？","Nǐ ___ zài nǎr mǎi de?",["是","多","没"],"是","是…的 nhấn mạnh nơi xảy ra hành động đã rồi.")
    ]
  },
  12: {
    id: "emotional-chinese-1-12", number: 12, title: "Mấy bộ quần áo này thế nào?", titleChinese: "这几件衣服怎么样？", topic: "Chọn quần áo và nói mức độ",
    objectives: ["Hỏi ý kiến khi chọn quần áo.", "Nói một vật hơi nhỏ, to hoặc chưa vừa ý.", "Dùng 一下 và 已经…了 trong hội thoại thường ngày."],
    // Nguồn: Lý thuyết Tập 1, trang in 95–102 (PDF 114–121); workbook trang in 34–36 (PDF 39–41).
    dialogue: [
      { speaker: "A", hanzi: "你能帮我看一下这件衣服吗？", pinyin: "Nǐ néng bāng wǒ kàn yíxià zhè jiàn yīfu ma?", meaning: "Bạn xem giúp tôi bộ quần áo này một chút được không?" },
      { speaker: "B", hanzi: "这件红的还可以，就是有点儿小。", pinyin: "Zhè jiàn hóng de hái kěyǐ, jiùshì yǒudiǎnr xiǎo.", meaning: "Bộ màu đỏ này cũng được, chỉ hơi nhỏ một chút." },
      { speaker: "A", hanzi: "那件蓝的怎么样？", pinyin: "Nà jiàn lán de zěnmeyàng?", meaning: "Bộ màu xanh kia thế nào?" },
      { speaker: "B", hanzi: "颜色不错，大小也正好。", pinyin: "Yánsè búcuò, dàxiǎo yě zhènghǎo.", meaning: "Màu đẹp, kích cỡ cũng vừa vặn." },
      { speaker: "A", hanzi: "好，我已经决定买它了。", pinyin: "Hǎo, wǒ yǐjīng juédìng mǎi tā le.", meaning: "Được, tôi đã quyết định mua nó rồi." }
    ],
    vocabulary: words(12, [
      ["bang","帮","bāng","giúp","động từ","你能帮我看一下吗？","Nǐ néng bāng wǒ kàn yíxià ma?","Bạn có thể xem giúp tôi một chút không?"],
      ["yixia","一下","yíxià","một chút; một lát","bổ ngữ động lượng","请等一下。","Qǐng děng yíxià.","Xin đợi một chút."],
      ["jian","件","jiàn","cái; chiếc (quần áo, sự việc)","lượng từ","我买了两件衣服。","Wǒ mǎi le liǎng jiàn yīfu.","Tôi đã mua hai bộ quần áo."],
      ["hong","红","hóng","màu đỏ","tính từ","这个颜色是红的。","Zhège yánsè shì hóng de.","Màu này là màu đỏ."],
      ["haikeyi","还可以","hái kěyǐ","cũng được; tạm ổn","cụm tính từ","这件衣服还可以。","Zhè jiàn yīfu hái kěyǐ.","Bộ quần áo này cũng được."],
      ["jiushi","就是","jiùshì","chỉ là; chính là","cụm phó từ","颜色很好，就是有点儿贵。","Yánsè hěn hǎo, jiùshì yǒudiǎnr guì.","Màu rất đẹp, chỉ hơi đắt một chút."],
      ["youdianr","有点儿","yǒudiǎnr","hơi; có chút","phó từ mức độ","这件衣服有点儿小。","Zhè jiàn yīfu yǒudiǎnr xiǎo.","Bộ quần áo này hơi nhỏ."],
      ["xiao","小","xiǎo","nhỏ","tính từ","这个杯子太小了。","Zhège bēizi tài xiǎo le.","Cái cốc này nhỏ quá."],
      ["lan","蓝","lán","màu xanh lam","tính từ","她买了一件蓝衣服。","Tā mǎi le yí jiàn lán yīfu.","Cô ấy mua một bộ quần áo màu xanh lam."],
      ["yanse","颜色","yánsè","màu sắc","danh từ","你喜欢什么颜色？","Nǐ xǐhuan shénme yánsè?","Bạn thích màu gì?"],
      ["lai","来","lái","đến; lấy (món hàng)","động từ","请来一杯茶。","Qǐng lái yì bēi chá.","Cho tôi một cốc trà."],
      ["rang","让","ràng","để; nhờ; cho phép","động từ","妈妈让我买西瓜。","Māma ràng wǒ mǎi xīguā.","Mẹ bảo tôi mua dưa hấu."],
      ["bucuo","不错","búcuò","không tệ; khá tốt","tính từ","这件衣服的颜色不错。","Zhè jiàn yīfu de yánsè búcuò.","Màu của bộ quần áo này khá đẹp."],
      ["ta","它","tā","nó (đồ vật/động vật)","đại từ","这个西瓜很好，我买它。","Zhège xīguā hěn hǎo, wǒ mǎi tā.","Quả dưa hấu này ngon, tôi mua nó."],
      ["kafei","咖啡","kāfēi","cà phê","danh từ","我每天早上喝咖啡。","Wǒ měitiān zǎoshang hē kāfēi.","Sáng nào tôi cũng uống cà phê."],
      ["yijing","已经","yǐjīng","đã","phó từ","商店已经关门了。","Shāngdiàn yǐjīng guān mén le.","Cửa hàng đã đóng cửa rồi."],
      ["chaoshi","超市","chāoshì","siêu thị","danh từ","我去超市买茶。","Wǒ qù chāoshì mǎi chá.","Tôi đến siêu thị mua trà."],
      ["zhenghao","正好","zhènghǎo","vừa đúng; đúng lúc","phó từ / tính từ","这双鞋大小正好。","Zhè shuāng xié dàxiǎo zhènghǎo.","Đôi giày này vừa đúng cỡ."],
      ["xigua","西瓜","xīguā","dưa hấu","danh từ","这个西瓜很甜。","Zhège xīguā hěn tián.","Quả dưa hấu này rất ngọt."],
      ["cha","茶","chá","trà","danh từ","请给我一杯茶。","Qǐng gěi wǒ yì bēi chá.","Xin cho tôi một cốc trà."]
    ]),
    grammar: [
      { title: "Làm thử hoặc làm một chút với 一下", pattern: "Động từ + 一下", explanation: "一下 đứng sau động từ để nói hành động ngắn hoặc làm lời đề nghị nhẹ hơn.", example: "请你看一下这件衣服。", examplePinyin: "Qǐng nǐ kàn yíxià zhè jiàn yīfu.", exampleMeaning: "Bạn xem bộ quần áo này một chút nhé." },
      { title: "就是 để giải thích hoặc bổ sung", pattern: "Mệnh đề, 就是 + điều muốn nói thêm", explanation: "就是 có thể giới thiệu phần bổ sung, thường nêu một điểm chưa vừa ý.", example: "颜色不错，就是有点儿贵。", examplePinyin: "Yánsè búcuò, jiùshì yǒudiǎnr guì.", exampleMeaning: "Màu khá đẹp, chỉ hơi đắt một chút." },
      { title: "Phân biệt 一点儿 và 有点儿", pattern: "Tính từ + 一点儿 / 有点儿 + tính từ", explanation: "一点儿 thường đứng sau tính từ để nói ít hơn một mức; 有点儿 đứng trước tính từ, thường nêu cảm nhận hơi không như ý.", example: "这件衣服有点儿小，请给我大一点儿的。", examplePinyin: "Zhè jiàn yīfu yǒudiǎnr xiǎo, qǐng gěi wǒ dà yìdiǎnr de.", exampleMeaning: "Bộ này hơi nhỏ, xin đưa tôi bộ lớn hơn một chút." },
      { title: "Đã…rồi với 已经…了", pattern: "已经 + động từ / tính từ + 了", explanation: "已经 thường đứng trước phần miêu tả; 了 cuối câu nêu tình trạng mới hoặc việc đã xảy ra.", example: "我已经买了这件衣服。", examplePinyin: "Wǒ yǐjīng mǎi le zhè jiàn yīfu.", exampleMeaning: "Tôi đã mua bộ quần áo này rồi." }
    ],
    questions: [
      q(12,"request-yixia","请你看 ___ 这件衣服。","Qǐng nǐ kàn ___ zhè jiàn yīfu.",["一下","已经","颜色"],"一下","一下 đứng sau động từ để làm lời nhờ nhẹ hơn."),
      q(12,"slightly-small","这件衣服 ___ 小。","Zhè jiàn yīfu ___ xiǎo.",["有点儿","一点儿","件"],"有点儿","有点儿 đứng trước tính từ."),
      q(12,"little-bigger","请给我大 ___ 的。","Qǐng gěi wǒ dà ___ de.",["一点儿","有点儿","已经"],"一点儿","一点儿 đứng sau tính từ để nói hơn/kém một chút."),
      q(12,"already-yijing","我 ___ 买了这件衣服。","Wǒ ___ mǎi le zhè jiàn yīfu.",["已经","正好","就是"],"已经","已经 đứng trước động từ để nói việc đã xảy ra."),
      q(12,"pronoun-it","这个西瓜很好，我买 ___。","Zhège xīguā hěn hǎo, wǒ mǎi ___.",["它","他","她"],"它","它 dùng để thay cho đồ vật hoặc động vật.")
    ]
  },
  13: {
    id: "emotional-chinese-1-13", number: 13, title: "Cho thêm hai phần cơm rang", titleChinese: "再来两份炒米饭", topic: "Gọi món và thanh toán ở nhà hàng",
    objectives: ["Gọi món và nói khẩu vị ở nhà hàng.", "Đưa ra lựa chọn với 还是 hoặc 或者.", "Nói một hành động kéo dài bao lâu."],
    // Nguồn: Lý thuyết Tập 1, trang in 103–112 (PDF 122–131); workbook trang in 37–39 (PDF 42–44).
    dialogue: [
      { speaker: "A", hanzi: "服务员，请给我们菜单。", pinyin: "Fúwùyuán, qǐng gěi wǒmen càidān.", meaning: "Nhân viên phục vụ ơi, cho chúng tôi xin thực đơn." },
      { speaker: "B", hanzi: "好的。你们想吃什么？", pinyin: "Hǎo de. Nǐmen xiǎng chī shénme?", meaning: "Được ạ. Mọi người muốn ăn gì?" },
      { speaker: "A", hanzi: "来一份鱼、一碗米饭，再来两份炒米饭。", pinyin: "Lái yí fèn yú, yì wǎn mǐfàn, zài lái liǎng fèn chǎo mǐfàn.", meaning: "Cho một phần cá, một bát cơm, thêm hai phần cơm rang." },
      { speaker: "B", hanzi: "你们想喝果汁还是啤酒？", pinyin: "Nǐmen xiǎng hē guǒzhī háishi píjiǔ?", meaning: "Mọi người muốn uống nước trái cây hay bia?" },
      { speaker: "A", hanzi: "果汁吧。鱼不要太辣，但是可以酸一点儿。", pinyin: "Guǒzhī ba. Yú bú yào tài là, dànshì kěyǐ suān yìdiǎnr.", meaning: "Nước trái cây nhé. Cá đừng cay quá, nhưng chua một chút thì được." },
      { speaker: "B", hanzi: "请稍等，菜马上就上。", pinyin: "Qǐng shāoděng, cài mǎshàng jiù shàng.", meaning: "Xin đợi một chút, món ăn sẽ được mang ra ngay." }
    ],
    vocabulary: words(13, [
      ["fandian","饭店","fàndiàn","nhà hàng","danh từ","我们在饭店吃晚饭。","Wǒmen zài fàndiàn chī wǎnfàn.","Chúng tôi ăn tối ở nhà hàng."],
      ["caidan","菜单","càidān","thực đơn","danh từ","请给我看一下菜单。","Qǐng gěi wǒ kàn yíxià càidān.","Cho tôi xem thực đơn một chút."],
      ["fen","份","fèn","phần; suất","lượng từ","我要两份炒米饭。","Wǒ yào liǎng fèn chǎo mǐfàn.","Tôi muốn hai phần cơm rang."],
      ["suan","酸","suān","chua","tính từ","这个鱼有点儿酸。","Zhège yú yǒudiǎnr suān.","Món cá này hơi chua."],
      ["la","辣","là","cay","tính từ","我不吃太辣的菜。","Wǒ bù chī tài là de cài.","Tôi không ăn món cay quá."],
      ["yu","鱼","yú","cá","danh từ","我们点了一份鱼。","Wǒmen diǎn le yí fèn yú.","Chúng tôi gọi một phần cá."],
      ["wan","碗","wǎn","bát; tô","lượng từ / danh từ","请给我一碗米饭。","Qǐng gěi wǒ yì wǎn mǐfàn.","Cho tôi một bát cơm."],
      ["chao","炒","chǎo","xào","động từ","我想吃炒米饭。","Wǒ xiǎng chī chǎo mǐfàn.","Tôi muốn ăn cơm rang."],
      ["mifan","米饭","mǐfàn","cơm","danh từ","我们再要一碗米饭。","Wǒmen zài yào yì wǎn mǐfàn.","Chúng tôi gọi thêm một bát cơm."],
      ["mi","米","mǐ","gạo; mét (tùy ngữ cảnh)","danh từ","一斤米多少钱？","Yì jīn mǐ duōshao qián?","Một cân gạo giá bao nhiêu?"],
      ["miantiaor","面条儿","miàntiáor","mì sợi","danh từ","他喜欢吃面条儿。","Tā xǐhuan chī miàntiáor.","Anh ấy thích ăn mì sợi."],
      ["he","喝","hē","uống","động từ","你想喝什么？","Nǐ xiǎng hē shénme?","Bạn muốn uống gì?"],
      ["guozhi","果汁","guǒzhī","nước ép trái cây","danh từ","我要一杯果汁。","Wǒ yào yì bēi guǒzhī.","Tôi muốn một cốc nước ép."],
      ["haishi","还是","háishi","hay là (câu hỏi lựa chọn)","liên từ","你喝茶还是咖啡？","Nǐ hē chá háishi kāfēi?","Bạn uống trà hay cà phê?"],
      ["pijiu","啤酒","píjiǔ","bia","danh từ","他晚上不喝啤酒。","Tā wǎnshang bù hē píjiǔ.","Buổi tối anh ấy không uống bia."],
      ["jiu","酒","jiǔ","rượu; đồ uống có cồn","danh từ","他不喝酒。","Tā bù hē jiǔ.","Anh ấy không uống rượu."],
      ["huozhe","或者","huòzhě","hoặc là","liên từ","我们可以吃鱼或者面条儿。","Wǒmen kěyǐ chī yú huòzhě miàntiáor.","Chúng ta có thể ăn cá hoặc mì sợi."],
      ["shang","上","shàng","mang món lên; ở trên","động từ / phương vị từ","服务员把菜上来了。","Fúwùyuán bǎ cài shàng lái le.","Nhân viên đã mang món ăn lên."],
      ["fuwuyuan","服务员","fúwùyuán","nhân viên phục vụ","danh từ","服务员，请买单。","Fúwùyuán, qǐng mǎidān.","Nhân viên phục vụ ơi, tính tiền giúp tôi."],
      ["maidan","买单","mǎidān","thanh toán; tính tiền","động từ ly hợp","吃完饭以后我们去买单。","Chī wán fàn yǐhòu wǒmen qù mǎidān.","Ăn xong chúng tôi đi thanh toán."],
      ["shaodeng","稍等","shāoděng","đợi một lát","động từ","请稍等，菜马上就来。","Qǐng shāoděng, cài mǎshàng jiù lái.","Xin đợi một chút, món ăn sẽ đến ngay."],
      ["deng","等","děng","đợi; chờ","động từ","我们等了十分钟。","Wǒmen děng le shí fēnzhōng.","Chúng tôi đã đợi mười phút."],
      ["danshi","但是","dànshì","nhưng","liên từ","我喜欢鱼，但是不吃辣。","Wǒ xǐhuan yú, dànshì bù chī là.","Tôi thích cá nhưng không ăn cay."]
    ]),
    grammar: [
      { title: "Động từ lặp lại: làm thử hoặc làm một chút", pattern: "Động từ đơn → AA / A一A", explanation: "Lặp động từ thường làm lời đề nghị nhẹ hơn hoặc biểu thị hành động trong thời gian ngắn.", example: "你先看看菜单。", examplePinyin: "Nǐ xiān kànkan càidān.", exampleMeaning: "Bạn xem thực đơn trước nhé." },
      { title: "Phân biệt 还是 và 或者", pattern: "Câu hỏi lựa chọn + 还是 / Câu kể + 或者", explanation: "还是 thường nối các lựa chọn trong câu hỏi; 或者 thường nối lựa chọn trong câu kể.", example: "你想喝茶还是果汁？", examplePinyin: "Nǐ xiǎng hē chá háishi guǒzhī?", exampleMeaning: "Bạn muốn uống trà hay nước ép?" },
      { title: "Bổ ngữ thời lượng", pattern: "Động từ + (了) + khoảng thời gian", explanation: "Khoảng thời gian đặt sau động từ để nói hành động kéo dài bao lâu.", example: "我们等了十分钟。", examplePinyin: "Wǒmen děng le shí fēnzhōng.", exampleMeaning: "Chúng tôi đã đợi mười phút." },
      { title: "Câu hỏi chính phản", pattern: "Động từ / tính từ + 不 + lặp lại", explanation: "Đặt 不 giữa hai dạng của động từ hoặc tính từ để hỏi người nghe có làm hoặc có thấy như vậy không.", example: "你们吃不吃鱼？", examplePinyin: "Nǐmen chī bu chī yú?", exampleMeaning: "Mọi người có ăn cá không?" }
    ],
    questions: [
      q(13,"choice-haishi","你想喝果汁 ___ 啤酒？","Nǐ xiǎng hē guǒzhī ___ píjiǔ?",["还是","或者","但是"],"还是","还是 nối hai lựa chọn trong câu hỏi."),
      q(13,"statement-huozhe","我们可以吃鱼 ___ 面条儿。","Wǒmen kěyǐ chī yú ___ miàntiáor.",["或者","还是","稍等"],"或者","或者 thường nối lựa chọn trong câu kể."),
      q(13,"repeat-verb","你先 ___ 看菜单吧。","Nǐ xiān ___ kàn càidān ba.",["看看","看了","看得"],"看看","Động từ lặp lại có thể diễn tả xem thử một chút."),
      q(13,"duration","我们在饭店等了二十 ___。","Wǒmen zài fàndiàn děng le èrshí ___.",["分钟","菜单","果汁"],"分钟","分钟 là đơn vị thời lượng."),
      q(13,"yes-no","你们 ___ 不 ___ 鱼？","Nǐmen ___ bu ___ yú?",["吃 / 吃","是 / 有","来 / 上"],"吃 / 吃","Câu hỏi chính phản lặp lại động từ ở hai bên 不.")
    ]
  },
  14: {
    id: "emotional-chinese-1-14", number: 14, title: "Anh đã giặt xong giúp em rồi", titleChinese: "我帮你洗完了", topic: "Gia đình, việc nhà và lời khuyên",
    objectives: ["Nói về việc nhà và giúp đỡ người thân.", "Đưa ra lời khuyên hoặc nhắc ai đừng làm gì.", "Dùng bổ ngữ kết quả để nói hành động đã xong hoặc nhìn thấy."],
    // Nguồn: Lý thuyết Tập 1, trang in 113–121 (PDF 132–140); workbook trang in 40–42 (PDF 45–47).
    dialogue: [
      { speaker: "A", hanzi: "哥，你今天怎么没去上课？", pinyin: "Gē, nǐ jīntiān zěnme méi qù shàngkè?", meaning: "Anh ơi, hôm nay sao anh không đi học?" },
      { speaker: "B", hanzi: "我妹妹生病了，我在家帮助她。", pinyin: "Wǒ mèimei shēngbìng le, wǒ zài jiā bāngzhù tā.", meaning: "Em gái anh bị ốm, anh ở nhà giúp em ấy." },
      { speaker: "A", hanzi: "午饭准备好了吗？", pinyin: "Wǔfàn zhǔnbèi hǎo le ma?", meaning: "Bữa trưa chuẩn bị xong chưa?" },
      { speaker: "B", hanzi: "准备好了。我还帮你洗完裤子了。", pinyin: "Zhǔnbèi hǎo le. Wǒ hái bāng nǐ xǐ wán kùzi le.", meaning: "Xong rồi. Anh còn giặt xong quần cho em nữa." },
      { speaker: "A", hanzi: "谢谢！别总是一个人做这么多事。", pinyin: "Xièxie! Bié zǒngshì yí ge rén zuò zhème duō shì.", meaning: "Cảm ơn anh! Đừng lúc nào cũng làm nhiều việc như vậy một mình." }
    ],
    vocabulary: words(14, [
      ["meimei","妹妹","mèimei","em gái","danh từ","我妹妹今天在家。","Wǒ mèimei jīntiān zài jiā.","Hôm nay em gái tôi ở nhà."],
      ["shangke","上课","shàngkè","lên lớp; đi học","động từ ly hợp","我们八点开始上课。","Wǒmen bā diǎn kāishǐ shàngkè.","Chúng tôi bắt đầu vào học lúc tám giờ."],
      ["ge","哥","gē","anh trai (cách gọi thân mật)","danh từ","我哥在北京工作。","Wǒ gē zài Běijīng gōngzuò.","Anh trai tôi làm việc ở Bắc Kinh."],
      ["bie","别","bié","đừng","phó từ phủ định mệnh lệnh","别忘了带钥匙。","Bié wàng le dài yàoshi.","Đừng quên mang chìa khóa."],
      ["zongshi","总是","zǒngshì","luôn luôn","phó từ","他总是帮助别人。","Tā zǒngshì bāngzhù biérén.","Anh ấy luôn giúp đỡ người khác."],
      ["zheyang","这样","zhèyàng","như thế này","đại từ chỉ cách thức","你别这样说。","Nǐ bié zhèyàng shuō.","Bạn đừng nói như vậy."],
      ["dong","懂","dǒng","hiểu","động từ","我懂你的意思。","Wǒ dǒng nǐ de yìsi.","Tôi hiểu ý của bạn."],
      ["bangzhu","帮助","bāngzhù","giúp đỡ","động từ / danh từ","哥哥帮助妹妹做作业。","Gēge bāngzhù mèimei zuò zuòyè.","Anh trai giúp em gái làm bài tập."],
      ["shuai","帅","shuài","đẹp trai; phong độ","tính từ","他哥哥很帅。","Tā gēge hěn shuài.","Anh trai của anh ấy rất đẹp trai."],
      ["mei","美","měi","đẹp","tính từ","这里的风景很美。","Zhèlǐ de fēngjǐng hěn měi.","Phong cảnh ở đây rất đẹp."],
      ["nv","女","nǚ","nữ; phụ nữ","danh từ / định từ","她是我的女同学。","Tā shì wǒ de nǚ tóngxué.","Cô ấy là bạn học nữ của tôi."],
      ["wufan","午饭","wǔfàn","bữa trưa","danh từ","今天的午饭很好吃。","Jīntiān de wǔfàn hěn hǎochī.","Bữa trưa hôm nay rất ngon."],
      ["wan","完","wán","xong; hoàn thành","bổ ngữ kết quả / động từ","我做完作业了。","Wǒ zuò wán zuòyè le.","Tôi làm bài tập xong rồi."],
      ["zhunbei","准备","zhǔnbèi","chuẩn bị","động từ","妈妈在准备午饭。","Māma zài zhǔnbèi wǔfàn.","Mẹ đang chuẩn bị bữa trưa."],
      ["kanjian","看见","kànjiàn","nhìn thấy","động từ + bổ ngữ kết quả","我看见哥哥回家了。","Wǒ kànjiàn gēge huí jiā le.","Tôi nhìn thấy anh trai về nhà rồi."],
      ["kuzi","裤子","kùzi","quần","danh từ","这条裤子是新的。","Zhè tiáo kùzi shì xīn de.","Chiếc quần này là đồ mới."],
      ["xi","洗","xǐ","giặt; rửa","động từ","我帮你洗衣服。","Wǒ bāng nǐ xǐ yīfu.","Tôi giặt quần áo giúp bạn."],
      ["name","那么","nàme","như vậy; đến thế","đại từ / phó từ mức độ","今天没有那么冷。","Jīntiān méiyǒu nàme lěng.","Hôm nay không lạnh đến thế."],
      ["ai","爱","ài","yêu; thích","động từ","我爱我的家人。","Wǒ ài wǒ de jiārén.","Tôi yêu gia đình mình."]
    ]),
    grammar: [
      { title: "Nhắc ai đừng làm gì với 别 / 不要", pattern: "别 / 不要 + động từ", explanation: "别 và 不要 đứng trước động từ để đưa ra lời khuyên hoặc mệnh lệnh phủ định.", example: "别总是熬夜。", examplePinyin: "Bié zǒngshì áoyè.", exampleMeaning: "Đừng lúc nào cũng thức khuya." },
      { title: "还 mang nghĩa vẫn hoặc còn", pattern: "Chủ ngữ + 还 + động từ / tính từ", explanation: "还 đứng trước động từ hoặc tính từ để bổ sung nghĩa “vẫn”, “còn” hoặc “cũng”.", example: "我还要洗一件衣服。", examplePinyin: "Wǒ hái yào xǐ yí jiàn yīfu.", exampleMeaning: "Tôi còn phải giặt một bộ quần áo nữa." },
      { title: "Đối với ai với 对", pattern: "Chủ ngữ + 对 + người + động từ / tính từ", explanation: "对 nêu người hoặc đối tượng mà hành động hay thái độ hướng tới.", example: "哥哥对妹妹很好。", examplePinyin: "Gēge duì mèimei hěn hǎo.", exampleMeaning: "Anh trai đối xử với em gái rất tốt." },
      { title: "Bổ ngữ kết quả", pattern: "Động từ + 好 / 完 / 见", explanation: "Bổ ngữ kết quả theo sau động từ để nói kết quả như chuẩn bị xong, làm xong hoặc nhìn thấy.", example: "我帮你洗完裤子了。", examplePinyin: "Wǒ bāng nǐ xǐ wán kùzi le.", exampleMeaning: "Tôi giặt xong quần giúp bạn rồi." },
      { title: "Mức độ với 这么 / 那么", pattern: "这么 / 那么 + tính từ", explanation: "这么 chỉ mức độ như thế này; 那么 chỉ mức độ như thế kia hoặc đến mức đó.", example: "今天没有那么忙。", examplePinyin: "Jīntiān méiyǒu nàme máng.", exampleMeaning: "Hôm nay không bận đến thế." }
    ],
    questions: [
      q(14,"dont-bie","___ 总是一个人做这么多事。","___ zǒngshì yí ge rén zuò zhème duō shì.",["别","还","对"],"别","别 đứng trước động từ để đưa ra lời nhắc đừng làm gì."),
      q(14,"finish-wan","我帮你洗 ___ 裤子了。","Wǒ bāng nǐ xǐ ___ kùzi le.",["完","美","女"],"完","洗完 nghĩa là giặt xong."),
      q(14,"see-jian","我 ___ 哥哥回家了。","Wǒ ___ gēge huí jiā le.",["看见","准备","帮助"],"看见","看见 là nhìn và đạt kết quả thấy được."),
      q(14,"toward-dui","哥哥 ___ 妹妹很好。","Gēge ___ mèimei hěn hǎo.",["对","别","完"],"对","对 nêu người mà thái độ hướng tới."),
      q(14,"degree-name","今天没有 ___ 冷。","Jīntiān méiyǒu ___ lěng.",["那么","这样","总是"],"那么","那么 có thể đứng trước tính từ để nói mức độ.")
    ]
  },
  15: {
    id: "emotional-chinese-1-15", number: 15, title: "Cô ấy nhỏ hơn chúng ta năm tuổi", titleChinese: "她比我们小五岁", topic: "So sánh và trò chuyện ở nơi làm việc",
    objectives: ["Nói về đồng nghiệp, khả năng và sở thích.", "Dùng 第 để đánh dấu thứ tự.", "So sánh hai người hoặc sự vật bằng 比."],
    // Nguồn: Lý thuyết Tập 1, trang in 122–130 (PDF 141–149); workbook trang in 43–45 (PDF 48–50).
    dialogue: [
      { speaker: "A", hanzi: "新同事什么时候开始工作？", pinyin: "Xīn tóngshì shénme shíhou kāishǐ gōngzuò?", meaning: "Đồng nghiệp mới khi nào bắt đầu làm việc?" },
      { speaker: "B", hanzi: "她下个星期一开始。", pinyin: "Tā xià ge xīngqīyī kāishǐ.", meaning: "Cô ấy bắt đầu vào thứ Hai tuần sau." },
      { speaker: "A", hanzi: "她比我们小五岁吗？", pinyin: "Tā bǐ wǒmen xiǎo wǔ suì ma?", meaning: "Cô ấy nhỏ hơn chúng ta năm tuổi à?" },
      { speaker: "B", hanzi: "是，她非常年轻，也很喜欢唱歌和跳舞。", pinyin: "Shì, tā fēicháng niánqīng, yě hěn xǐhuan chànggē hé tiàowǔ.", meaning: "Đúng vậy, cô ấy rất trẻ, cũng rất thích hát và nhảy." },
      { speaker: "A", hanzi: "希望她跟大家相处得好。", pinyin: "Xīwàng tā gēn dàjiā xiāngchǔ de hǎo.", meaning: "Mong cô ấy hòa hợp với mọi người." },
      { speaker: "B", hanzi: "没问题。她可能是第一个到公司的。", pinyin: "Méi wèntí. Tā kěnéng shì dìyī ge dào gōngsī de.", meaning: "Không vấn đề gì. Có lẽ cô ấy là người đầu tiên đến công ty." }
    ],
    vocabulary: words(15, [
      ["changge","唱歌","chànggē","hát","động từ ly hợp","我妹妹喜欢唱歌。","Wǒ mèimei xǐhuan chànggē.","Em gái tôi thích hát."],
      ["zanmen","咱们","zánmen","chúng ta (bao gồm người nghe)","đại từ","咱们一起去吃饭吧。","Zánmen yìqǐ qù chīfàn ba.","Chúng ta cùng đi ăn nhé."],
      ["di-yi","第一","dìyī","thứ nhất; đầu tiên","số thứ tự","她是第一个到的。","Tā shì dìyī ge dào de.","Cô ấy là người đầu tiên đến."],
      ["ci","次","cì","lần","lượng từ động lượng","这是我第一次来北京。","Zhè shì wǒ dì-yī cì lái Běijīng.","Đây là lần đầu tiên tôi đến Bắc Kinh."],
      ["keneng","可能","kěnéng","có thể; có lẽ","động từ năng nguyện / phó từ","他可能今天不来。","Tā kěnéng jīntiān bù lái.","Có lẽ hôm nay anh ấy không đến."],
      ["bi","比","bǐ","hơn; so với","giới từ","她比我小五岁。","Tā bǐ wǒ xiǎo wǔ suì.","Cô ấy nhỏ hơn tôi năm tuổi."],
      ["gao","高","gāo","cao","tính từ","哥哥比我高。","Gēge bǐ wǒ gāo.","Anh trai cao hơn tôi."],
      ["gen","跟","gēn","với; cùng","giới từ / liên từ","我跟姐姐一起学习。","Wǒ gēn jiějie yìqǐ xuéxí.","Tôi học cùng chị gái."],
      ["xuexi","学习","xuéxí","học tập","động từ","我们在学校学习汉语。","Wǒmen zài xuéxiào xuéxí Hànyǔ.","Chúng tôi học tiếng Trung ở trường."],
      ["tiaowu","跳舞","tiàowǔ","nhảy; khiêu vũ","động từ ly hợp","她会唱歌，也会跳舞。","Tā huì chànggē, yě huì tiàowǔ.","Cô ấy biết hát, cũng biết nhảy."],
      ["keyi","可以","kěyǐ","có thể; được phép","động từ năng nguyện","你可以跟我们一起去。","Nǐ kěyǐ gēn wǒmen yìqǐ qù.","Bạn có thể đi cùng chúng tôi."],
      ["xiwang","希望","xīwàng","hy vọng; mong","động từ","我希望你明天来。","Wǒ xīwàng nǐ míngtiān lái.","Tôi mong ngày mai bạn đến."],
      ["neng","能","néng","có thể; có khả năng","động từ năng nguyện","我能听懂一点儿汉语。","Wǒ néng tīngdǒng yìdiǎnr Hànyǔ.","Tôi có thể nghe hiểu một chút tiếng Trung."],
      ["mei-wenti","没问题","méi wèntí","không vấn đề gì","cụm từ","明天见面，没问题。","Míngtiān jiànmiàn, méi wèntí.","Ngày mai gặp mặt, không vấn đề gì."],
      ["feichang","非常","fēicháng","rất; vô cùng","phó từ mức độ","她非常喜欢跳舞。","Tā fēicháng xǐhuan tiàowǔ.","Cô ấy rất thích nhảy."],
      ["huanying","欢迎","huānyíng","hoan nghênh; chào đón","động từ","欢迎你来我们公司。","Huānyíng nǐ lái wǒmen gōngsī.","Hoan nghênh bạn đến công ty chúng tôi."],
      ["kaishi","开始","kāishǐ","bắt đầu","động từ","电影八点开始。","Diànyǐng bā diǎn kāishǐ.","Phim bắt đầu lúc tám giờ."]
    ]),
    grammar: [
      { title: "Cụm động từ làm định ngữ", pattern: "Cụm động từ + 的 + danh từ", explanation: "Cụm động từ đặt trước 的 để bổ nghĩa cho danh từ phía sau.", example: "这是我昨天买的书。", examplePinyin: "Zhè shì wǒ zuótiān mǎi de shū.", exampleMeaning: "Đây là quyển sách tôi mua hôm qua." },
      { title: "Câu hỏi xác nhận với 是不是", pattern: "Chủ ngữ + 是不是 + phần miêu tả？", explanation: "是不是 đặt trước phần thông tin cần xác nhận; câu trả lời có thể dùng 是 hoặc 不是.", example: "她是不是新同事？", examplePinyin: "Tā shì bu shì xīn tóngshì?", exampleMeaning: "Cô ấy có phải là đồng nghiệp mới không?" },
      { title: "Số thứ tự với 第", pattern: "第 + số từ + lượng từ + danh từ", explanation: "第 đứng trước số từ để biến số đếm thành thứ tự.", example: "他是第一个来的。", examplePinyin: "Tā shì dìyī ge lái de.", exampleMeaning: "Anh ấy là người đầu tiên đến." },
      { title: "Khả năng chưa chắc chắn với 可能", pattern: "Chủ ngữ + 可能 + động từ / tính từ", explanation: "可能 nêu điều có khả năng xảy ra hoặc phỏng đoán của người nói.", example: "她可能明天开始工作。", examplePinyin: "Tā kěnéng míngtiān kāishǐ gōngzuò.", exampleMeaning: "Có lẽ ngày mai cô ấy bắt đầu làm việc." },
      { title: "Năng lực hoặc điều kiện với 能", pattern: "Chủ ngữ + 能 + động từ", explanation: "能 đứng trước động từ để nói có khả năng hoặc điều kiện thực hiện hành động.", example: "我能跟大家一起学习。", examplePinyin: "Wǒ néng gēn dàjiā yìqǐ xuéxí.", exampleMeaning: "Tôi có thể học cùng mọi người." },
      { title: "So sánh hơn với 比", pattern: "A + 比 + B + tính từ (+ mức chênh lệch)", explanation: "比 đặt giữa hai đối tượng cần so sánh. Số lượng có thể đặt sau tính từ để nêu chênh lệch.", example: "她比我小五岁。", examplePinyin: "Tā bǐ wǒ xiǎo wǔ suì.", exampleMeaning: "Cô ấy nhỏ hơn tôi năm tuổi." }
    ],
    questions: [
      q(15,"comparison-bi","她 ___ 我小五岁。","Tā ___ wǒ xiǎo wǔ suì.",["比","跟","第"],"比","比 nối hai đối tượng trong câu so sánh."),
      q(15,"ordinal-di","她是 ___ 一个来的。","Tā shì ___ yí ge lái de.",["第","比","能"],"第","第 đứng trước số để tạo số thứ tự."),
      q(15,"possibility-keneng","他 ___ 明天开始工作。","Tā ___ míngtiān kāishǐ gōngzuò.",["可能","欢迎","次"],"可能","可能 diễn tả phỏng đoán hoặc khả năng."),
      q(15,"ability-neng","我 ___ 听懂一点儿汉语。","Wǒ ___ tīngdǒng yìdiǎnr Hànyǔ.",["能","比","唱歌"],"能","能 đứng trước động từ để nói có khả năng."),
      q(15,"confirmation-shibushi","她 ___ 新同事？","Tā ___ xīn tóngshì?",["是不是","第一","咱们"],"是不是","是不是 hỏi để xác nhận thông tin.")
    ]
  }
};
