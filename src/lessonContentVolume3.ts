import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";

type WordRow = [string, string, string, string, string, string, string, string];
type GrammarRow = [string, string, string, string, string, string];
type QuestionRow = [string, string, string, string[], string, string];
type DialogueRow = [string, string, string, string];
type LessonRow = {
  title: string; titleChinese: string; topic: string; theory: string; workbook: string;
  dialogue: DialogueRow[]; words: VocabularyItem[]; grammar: GrammarPoint[]; questions: QuestionRow[];
};

const words = (lesson: number, rows: WordRow[]): VocabularyItem[] => rows.map(([slug, hanzi, pinyin, partOfSpeech, meaning, example, examplePinyin, exampleMeaning]) => ({
  id: "ec3-lesson" + String(lesson).padStart(2, "0") + "-" + slug,
  hanzi, pinyin, partOfSpeech, meaning, example, examplePinyin, exampleMeaning
}));
const grammar = (rows: GrammarRow[]): GrammarPoint[] => rows.map(([title, pattern, explanation, example, examplePinyin, exampleMeaning]) => ({
  title, pattern, explanation, example, examplePinyin, exampleMeaning
}));
const q = (lesson: number, slug: string, prompt: string, pinyin: string, options: string[], answer: string, feedback: string): QuizQuestion => ({
  id: "ec3-lesson" + String(lesson).padStart(2, "0") + "-" + slug, prompt, pinyin, options, answer, feedback
});

const lessonRows: LessonRow[] = [
  {
    title: "Sống đến già, học đến già", titleChinese: "活到老，学到老", topic: "Học tập suốt đời và mở rộng hiểu biết", theory: "1–9", workbook: "4–7",
    dialogue: [
      ["A", "我最近开始学一门新语言。", "Wǒ zuìjìn kāishǐ xué yì mén xīn yǔyán.", "Gần đây mình bắt đầu học một ngôn ngữ mới."],
      ["B", "学起来不容易，不过很有意思。", "Xué qǐlái bù róngyì, búguò hěn yǒuyìsi.", "Bắt đầu học không dễ, nhưng rất thú vị."],
      ["A", "语言不只是交流的工具，而是了解文化的桥梁。", "Yǔyán bù zhǐ shì jiāoliú de gōngjù, ér shì liǎojiě wénhuà de qiáoliáng.", "Ngôn ngữ không chỉ là công cụ giao tiếp mà còn là cầu nối để hiểu văn hóa."],
      ["B", "只要坚持下去，就会有进步。", "Zhǐyào jiānchí xiàqù, jiù huì yǒu jìnbù.", "Chỉ cần kiên trì thì sẽ tiến bộ."]
    ],
    words: words(1, [
      ["jiā", "加", "jiā", "động từ", "cộng, thêm", "每天加一个新词。", "Měitiān jiā yí ge xīn cí.", "Mỗi ngày thêm một từ mới."],
      ["er", "而", "ér", "liên từ", "mà, nhưng mà", "学习不只是记忆，而是理解。", "Xuéxí bù zhǐ shì jìyì, ér shì lǐjiě.", "Học không chỉ là ghi nhớ mà còn là hiểu."],
      ["yuyan", "语言", "yǔyán", "danh từ", "ngôn ngữ", "语言是交流的工具。", "Yǔyán shì jiāoliú de gōngjù.", "Ngôn ngữ là công cụ giao tiếp."],
      ["chaoguo", "超过", "chāoguò", "động từ", "vượt quá", "这本书超过三百页。", "Zhè běn shū chāoguò sān bǎi yè.", "Quyển sách này có hơn ba trăm trang."],
      ["biaoda", "表达", "biǎodá", "động từ", "biểu đạt", "他能清楚地表达自己的想法。", "Tā néng qīngchu de biǎodá zìjǐ de xiǎngfǎ.", "Anh ấy có thể diễn đạt suy nghĩ của mình rõ ràng."],
      ["gongju", "工具", "gōngjù", "danh từ", "công cụ", "词典是学习语言的工具。", "Cídiǎn shì xuéxí yǔyán de gōngjù.", "Từ điển là công cụ học ngôn ngữ."]
    ]),
    grammar: grammar([
      ["Bổ ngữ xu hướng mở rộng với 起来", "Động từ + 起来", "Ngoài nghĩa chuyển động lên, 起来 còn diễn tả một hoạt động bắt đầu hoặc một ấn tượng được cảm nhận.", "大家聊起来了。", "Dàjiā liáo qǐlái le.", "Mọi người bắt đầu trò chuyện."],
      ["Nối hai ý với 而", "Mệnh đề 1，而 + mệnh đề 2", "而 nối hai vế có quan hệ bổ sung hoặc đối chiếu; sắc thái phụ thuộc nội dung hai vế.", "学习不只是记忆，而是理解。", "Xuéxí bù zhǐ shì jìyì, ér shì lǐjiě.", "Học không chỉ là ghi nhớ mà còn là hiểu."],
      ["Nguyên nhân và kết quả: 由于……于是……", "由于 + nguyên nhân，(于是) + kết quả", "由于 nêu nguyên nhân; 于是 giới thiệu kết quả hoặc hành động tiếp theo.", "由于天气很好，于是我们去公园学习。", "Yóuyú tiānqì hěn hǎo, yúshì wǒmen qù gōngyuán xuéxí.", "Vì thời tiết đẹp nên chúng tôi ra công viên học."]
    ]),
    questions: [
      ["er", "学习不只是记忆，___是理解。", "Xuéxí bù zhǐ shì jìyì, ___ shì lǐjiě.", ["而", "否则", "以"], "而", "而 nối hai ý bổ sung: không chỉ ghi nhớ mà còn hiểu."],
      ["qilai", "大家听到这个消息，都笑___了。", "Dàjiā tīngdào zhège xiāoxi, dōu xiào ___ le.", ["起来", "超过", "由于"], "起来", "Động từ + 起来 có thể diễn tả hành động bắt đầu."],
      ["cause", "___时间不够，我们明天再继续。", "___ shíjiān bú gòu, wǒmen míngtiān zài jìxù.", ["由于", "而", "于是"], "由于", "由于 mở đầu mệnh đề nêu nguyên nhân."],
      ["vocab", "“表达” nghĩa là gì?", "Biǎodá", ["biểu đạt", "vượt quá", "công cụ"], "biểu đạt", "表达 là nói hoặc thể hiện suy nghĩ, cảm xúc."],
      ["tool", "“语言” thường được dùng như một loại gì?", "Yǔyán", ["ngôn ngữ", "công cụ", "kết quả"], "ngôn ngữ", "语言 nghĩa là ngôn ngữ."]
    ]
  },
  {
    title: "Câu chuyện văn hóa", titleChinese: "文化故事", topic: "Giao tiếp khác văn hóa và cách tránh hiểu lầm", theory: "10–18", workbook: "8–11",
    dialogue: [
      ["A", "和不同国家的人交流，先了解他们的文化。", "Hé bùtóng guójiā de rén jiāoliú, xiān liǎojiě tāmen de wénhuà.", "Khi giao tiếp với người từ các nước khác nhau, hãy tìm hiểu văn hóa của họ trước."],
      ["B", "即使习惯不一样，也可以互相尊重。", "Jíshǐ xíguàn bù yíyàng, yě kěyǐ hùxiāng zūnzhòng.", "Dù thói quen khác nhau, chúng ta vẫn có thể tôn trọng lẫn nhau."],
      ["A", "有时候一句话会引起误会。", "Yǒu shíhou yí jù huà huì yǐnqǐ wùhuì.", "Đôi khi một câu nói có thể gây hiểu lầm."],
      ["B", "所以说话以前，最好想一想。", "Suǒyǐ shuōhuà yǐqián, zuìhǎo xiǎng yi xiǎng.", "Vì vậy, trước khi nói, tốt nhất nên suy nghĩ một chút."]
    ],
    words: words(2, [
      ["fouze", "否则", "fǒuzé", "liên từ", "nếu không thì", "请早点出发，否则会迟到。", "Qǐng zǎodiǎn chūfā, fǒuzé huì chídào.", "Hãy xuất phát sớm, nếu không sẽ muộn."],
      ["shao", "稍", "shāo", "phó từ", "hơi, một chút", "请稍等一下。", "Qǐng shāo děng yíxià.", "Xin đợi một chút."],
      ["yinqi", "引起", "yǐnqǐ", "động từ", "gây ra, dẫn đến", "这个问题引起了大家的注意。", "Zhège wèntí yǐnqǐ le dàjiā de zhùyì.", "Vấn đề này thu hút sự chú ý của mọi người."],
      ["wuhui", "误会", "wùhuì", "danh từ / động từ", "hiểu lầm", "请解释清楚，别让人误会。", "Qǐng jiěshì qīngchu, bié ràng rén wùhuì.", "Hãy giải thích rõ, đừng để người khác hiểu lầm."],
      ["qinqi", "亲戚", "qīnqi", "danh từ", "họ hàng", "春节时我们去看亲戚。", "Chūnjié shí wǒmen qù kàn qīnqi.", "Dịp Tết chúng tôi đi thăm họ hàng."],
      ["youhao", "友好", "yǒuhǎo", "tính từ", "thân thiện", "邻居对我们很友好。", "Línjū duì wǒmen hěn yǒuhǎo.", "Hàng xóm rất thân thiện với chúng tôi."]
    ]),
    grammar: grammar([
      ["Nêu lựa chọn còn lại với 否则", "Mệnh đề，否则 + kết quả", "否则 nêu điều có thể xảy ra nếu không thực hiện việc vừa nhắc đến.", "早点儿出门，否则会堵车。", "Zǎodiǎnr chūmén, fǒuzé huì dǔchē.", "Ra khỏi nhà sớm, nếu không sẽ tắc đường."],
      ["Nhượng bộ giả định với 即使……也……", "即使 + tình huống，(也) + kết quả", "即使 đưa ra một tình huống giả định; mệnh đề sau thường có 也 để nêu kết quả không đổi.", "即使很忙，我也会给家里打电话。", "Jíshǐ hěn máng, wǒ yě huì gěi jiālǐ dǎ diànhuà.", "Dù rất bận, tôi vẫn sẽ gọi điện về nhà."],
      ["Thói quen thường xảy ra với 往往", "往往 + động từ / cụm vị ngữ", "往往 nói về điều thường xảy ra trong những điều kiện nhất định.", "文化不同，往往容易产生误会。", "Wénhuà bùtóng, wǎngwǎng róngyì chǎnshēng wùhuì.", "Văn hóa khác nhau thường dễ gây hiểu lầm."],
      ["Giới từ 以 chỉ cách thức", "以 + phương tiện / cách thức + động từ", "以 giới thiệu phương tiện, cách làm hoặc tiêu chuẩn; cách dùng này thường gọn và trang trọng hơn 用.", "我们以行动表示感谢。", "Wǒmen yǐ xíngdòng biǎoshì gǎnxiè.", "Chúng tôi dùng hành động để bày tỏ lòng biết ơn."]
    ]),
    questions: [
      ["fouze", "快一点儿，___赶不上车了。", "Kuài yìdiǎnr, ___ gǎn bu shàng chē le.", ["否则", "即使", "稍"], "否则", "否则 nêu kết quả có thể xảy ra nếu không nhanh lên."],
      ["jishi", "___下雨，我们___要去博物馆。", "___ xiàyǔ, wǒmen ___ yào qù bówùguǎn.", ["即使 / 也", "往往 / 以", "否则 / 稍"], "即使 / 也", "Cặp 即使……也…… diễn tả nhượng bộ."],
      ["yinqi", "“引起误会” nghĩa là gì?", "Yǐnqǐ wùhuì", ["gây hiểu lầm", "tránh giao tiếp", "thân thiện"], "gây hiểu lầm", "引起 là gây ra; 误会 là hiểu lầm."],
      ["wangwang", "“往往” diễn tả điều gì?", "Wǎngwǎng", ["điều thường xảy ra", "điều vừa xảy ra", "điều không thể xảy ra"], "điều thường xảy ra", "往往 diễn tả xu hướng thường thấy."],
      ["yi-means", "我们___行动表示感谢。", "Wǒmen ___ xíngdòng biǎoshì gǎnxiè.", ["以", "往往", "否则"], "以", "以 đứng trước phương tiện hoặc cách thức: dùng hành động để bày tỏ lòng biết ơn."]
    ]
  },
  {
    title: "Đi du lịch", titleChinese: "去旅行", topic: "Kể về chuyến đi, cảnh đẹp và trải nghiệm mong ước", theory: "19–27", workbook: "12–15",
    dialogue: [
      ["A", "你最想去中国的哪个地方旅行？", "Nǐ zuì xiǎng qù Zhōngguó de nǎge dìfang lǚxíng?", "Bạn muốn đi du lịch nơi nào ở Trung Quốc nhất?"],
      ["B", "我想去长城，也想看看长江。", "Wǒ xiǎng qù Chángchéng, yě xiǎng kànkan Cháng Jiāng.", "Mình muốn đến Vạn Lý Trường Thành và ngắm sông Trường Giang."],
      ["A", "那里的风景一定十分美。", "Nàli de fēngjǐng yídìng shífēn měi.", "Phong cảnh ở đó chắc chắn vô cùng đẹp."],
      ["B", "因此我正在准备旅行计划。", "Yīncǐ wǒ zhèngzài zhǔnbèi lǚxíng jìhuà.", "Vì thế mình đang chuẩn bị kế hoạch du lịch."]
    ],
    words: words(3, [
      ["lǚxíng", "旅行", "lǚxíng", "động từ / danh từ", "du lịch, chuyến đi", "我们计划暑假去旅行。", "Wǒmen jìhuà shǔjià qù lǚxíng.", "Chúng tôi dự định đi du lịch vào kỳ nghỉ hè."],
      ["changcheng", "长城", "Chángchéng", "danh từ riêng", "Vạn Lý Trường Thành", "长城是中国著名的景点。", "Chángchéng shì Zhōngguó zhùmíng de jǐngdiǎn.", "Vạn Lý Trường Thành là thắng cảnh nổi tiếng của Trung Quốc."],
      ["changjiang", "长江", "Cháng Jiāng", "danh từ riêng", "sông Trường Giang", "长江是中国最长的河。", "Cháng Jiāng shì Zhōngguó zuì cháng de hé.", "Trường Giang là con sông dài nhất Trung Quốc."],
      ["meijing", "美景", "měijǐng", "danh từ", "cảnh đẹp", "这里有很多美景。", "Zhèli yǒu hěn duō měijǐng.", "Ở đây có nhiều cảnh đẹp."],
      ["dashi-guan", "大使馆", "dàshǐguǎn", "danh từ", "đại sứ quán", "他去大使馆办理签证。", "Tā qù dàshǐguǎn bànlǐ qiānzhèng.", "Anh ấy đến đại sứ quán làm thị thực."],
      ["qiānzheng", "签证", "qiānzhèng", "danh từ", "thị thực", "出国以前要申请签证。", "Chūguó yǐqián yào shēnqǐng qiānzhèng.", "Trước khi ra nước ngoài cần xin thị thực."]
    ]),
    grammar: grammar([
      ["Nêu kết luận với 因此", "Nguyên nhân / căn cứ，因此 + kết luận", "因此 giới thiệu kết quả hoặc kết luận rút ra từ thông tin trước đó; gần nghĩa với 所以 nhưng thường trang trọng hơn.", "时间不多，因此我们先去长城。", "Shíjiān bù duō, yīncǐ wǒmen xiān qù Chángchéng.", "Thời gian không nhiều, vì vậy chúng tôi đi Trường Thành trước."],
      ["Nhấn mạnh mức độ với 十分", "十分 + tính từ", "十分 là phó từ mức độ, nghĩa là rất/vô cùng; thường dùng trong văn viết hoặc lời nói lịch sự.", "这里的风景十分美。", "Zhèli de fēngjǐng shífēn měi.", "Phong cảnh ở đây vô cùng đẹp."],
      ["Phân biệt 所以 và 因此", "所以 / 因此 + kết quả", "Cả hai đều nối nguyên nhân với kết quả. 所以 thông dụng trong khẩu ngữ; 因此 thường có sắc thái trang trọng hơn.", "因为下雨，所以我们晚一点儿出发。", "Yīnwèi xiàyǔ, suǒyǐ wǒmen wǎn yìdiǎnr chūfā.", "Vì trời mưa nên chúng tôi xuất phát muộn hơn một chút."]
    ]),
    questions: [
      ["yinci", "天气很好，___我们去爬长城。", "Tiānqì hěn hǎo, ___ wǒmen qù pá Chángchéng.", ["因此", "十分", "然而"], "因此", "因此 mở đầu kết quả hoặc hành động suy ra từ vế trước."],
      ["shifen", "这座山___高。", "Zhè zuò shān ___ gāo.", ["十分", "因此", "签证"], "十分", "十分 đứng trước tính từ để nhấn mạnh mức độ."],
      ["travel", "“签证” là gì?", "Qiānzhèng", ["thị thực", "hành lý", "phong cảnh"], "thị thực", "签证 là giấy phép nhập cảnh hoặc lưu trú."],
      ["suoyi", "Trong hội thoại thân mật, từ nối kết quả thường gặp là gì?", "Suǒyǐ", ["所以", "因此", "十分"], "所以", "所以 phổ biến hơn trong khẩu ngữ; 因此 trang trọng hơn."],
      ["meijing", "“美景” nghĩa là gì?", "Měijǐng", ["cảnh đẹp", "đại sứ quán", "kế hoạch"], "cảnh đẹp", "美景 nghĩa là phong cảnh đẹp."]
    ]
  },
  {
    title: "Phương tiện giao thông", titleChinese: "交通工具", topic: "So sánh phương tiện và lựa chọn cách đi phù hợp", theory: "28–36", workbook: "16–19",
    dialogue: [
      ["A", "从这里去机场，坐什么最方便？", "Cóng zhèli qù jīchǎng, zuò shénme zuì fāngbiàn?", "Từ đây ra sân bay đi bằng gì thuận tiện nhất?"],
      ["B", "坐地铁比较快，而且不怕堵车。", "Zuò dìtiě bǐjiào kuài, érqiě bú pà dǔchē.", "Đi tàu điện ngầm khá nhanh, hơn nữa không sợ tắc đường."],
      ["A", "大概需要多长时间？", "Dàgài xūyào duō cháng shíjiān?", "Đại khái cần bao lâu?"],
      ["B", "半个小时左右，然而高峰期会更久。", "Bàn ge xiǎoshí zuǒyòu, rán'ér gāofēngqī huì gèng jiǔ.", "Khoảng nửa tiếng, nhưng giờ cao điểm sẽ lâu hơn."]
    ],
    words: words(4, [
      ["jiaotong", "交通", "jiāotōng", "danh từ", "giao thông", "这个城市的交通很方便。", "Zhège chéngshì de jiāotōng hěn fāngbiàn.", "Giao thông thành phố này rất thuận tiện."],
      ["gongjiao", "公交车", "gōngjiāochē", "danh từ", "xe buýt", "我每天坐公交车上班。", "Wǒ měitiān zuò gōngjiāochē shàngbān.", "Ngày nào tôi cũng đi làm bằng xe buýt."],
      ["ditie", "地铁", "dìtiě", "danh từ", "tàu điện ngầm", "地铁站就在前面。", "Dìtiě zhàn jiù zài qiánmiàn.", "Ga tàu điện ngầm ở ngay phía trước."],
      ["gaotie", "高铁", "gāotiě", "danh từ", "tàu cao tốc", "我们坐高铁去上海。", "Wǒmen zuò gāotiě qù Shànghǎi.", "Chúng tôi đi Thượng Hải bằng tàu cao tốc."],
      ["fangbian", "方便", "fāngbiàn", "tính từ", "thuận tiện", "网上买票很方便。", "Wǎngshàng mǎi piào hěn fāngbiàn.", "Mua vé trực tuyến rất thuận tiện."],
      ["dagaì", "大概", "dàgài", "phó từ", "khoảng chừng, đại khái", "坐车大概要四十分钟。", "Zuò chē dàgài yào sìshí fēnzhōng.", "Đi xe mất khoảng bốn mươi phút."]
    ]),
    grammar: grammar([
      ["Bổ sung ý với 并且", "Mệnh đề 1，并且 + mệnh đề 2", "并且 nối thêm một thông tin cùng hướng với ý trước, thường dịch là hơn nữa/đồng thời.", "这条路很宽，并且不太堵车。", "Zhè tiáo lù hěn kuān, bìngqiě bú tài dǔchē.", "Con đường này rộng, hơn nữa không quá tắc."],
      ["Ước lượng với 大概", "大概 + số lượng / cụm vị ngữ", "大概 biểu thị ước lượng, thường đứng trước số lượng hoặc vị ngữ.", "我们大概八点到。", "Wǒmen dàgài bā diǎn dào.", "Khoảng tám giờ chúng tôi đến."],
      ["Đối chiếu với 然而", "Mệnh đề 1，然而 + mệnh đề 2", "然而 nối hai ý có quan hệ tương phản; sắc thái thường trang trọng hơn 但是.", "坐地铁很快，然而价格比较贵。", "Zuò dìtiě hěn kuài, rán'ér jiàgé bǐjiào guì.", "Đi tàu điện ngầm nhanh, tuy nhiên giá khá cao."]
    ]),
    questions: [
      ["bingqie", "这条路很近，___很安全。", "Zhè tiáo lù hěn jìn, ___ hěn ānquán.", ["并且", "然而", "大概"], "并且", "并且 nối thêm một đặc điểm cùng hướng."],
      ["dagai", "路上不堵车，___二十分钟就到了。", "Lùshang bù dǔchē, ___ èrshí fēnzhōng jiù dào le.", ["大概", "然而", "并且"], "大概", "大概 cho biết thời gian ước lượng."],
      ["raner", "他会开车，___今天没有开车来。", "Tā huì kāichē, ___ jīntiān méiyǒu kāichē lái.", ["然而", "并且", "方便"], "然而", "然而 mở đầu vế có ý tương phản."],
      ["ditie", "“地铁” nghĩa là gì?", "Dìtiě", ["tàu điện ngầm", "xe buýt", "tàu cao tốc"], "tàu điện ngầm", "地铁 là tàu điện ngầm."],
      ["traffic", "“大概需要半个小时” diễn tả điều gì?", "Dàgài xūyào bàn ge xiǎoshí", ["thời gian ước lượng", "thời gian chính xác", "phương tiện giao thông"], "thời gian ước lượng", "大概 cho biết con số chưa chính xác tuyệt đối."]
    ]
  },
  {
    title: "Cơ thể mạnh khỏe", titleChinese: "身体健康", topic: "Hình thành thói quen vận động và chăm sóc sức khỏe", theory: "37–45", workbook: "20–23",
    dialogue: [
      ["A", "你最近怎么开始早起锻炼了？", "Nǐ zuìjìn zěnme kāishǐ zǎoqǐ duànliàn le?", "Sao gần đây bạn bắt đầu dậy sớm tập thể dục vậy?"],
      ["B", "我觉得健康在于每天坚持一点儿。", "Wǒ juéde jiànkāng zàiyú měitiān jiānchí yìdiǎnr.", "Mình thấy sức khỏe nằm ở chỗ kiên trì mỗi ngày một chút."],
      ["A", "你记得带水，别运动太久。", "Nǐ jìde dài shuǐ, bié yùndòng tài jiǔ.", "Nhớ mang nước, đừng tập quá lâu."],
      ["B", "谢谢，我已经记住了。", "Xièxie, wǒ yǐjīng jìzhù le.", "Cảm ơn, mình đã ghi nhớ rồi."]
    ],
    words: words(5, [
      ["shenti", "身体", "shēntǐ", "danh từ", "cơ thể, sức khỏe", "身体健康最重要。", "Shēntǐ jiànkāng zuì zhòngyào.", "Sức khỏe là quan trọng nhất."],
      ["jiankang", "健康", "jiànkāng", "tính từ / danh từ", "khỏe mạnh; sức khỏe", "每天走路对健康有好处。", "Měitiān zǒulù duì jiànkāng yǒu hǎochu.", "Đi bộ mỗi ngày tốt cho sức khỏe."],
      ["duanlian", "锻炼", "duànliàn", "động từ", "rèn luyện, tập thể dục", "我每周锻炼三次。", "Wǒ měi zhōu duànliàn sān cì.", "Mỗi tuần tôi tập thể dục ba lần."],
      ["xiguan", "习惯", "xíguàn", "danh từ / động từ", "thói quen; quen với", "早睡是一个好习惯。", "Zǎo shuì shì yí ge hǎo xíguàn.", "Ngủ sớm là một thói quen tốt."],
      ["yingyang", "营养", "yíngyǎng", "danh từ", "dinh dưỡng", "早餐要有营养。", "Zǎocān yào yǒu yíngyǎng.", "Bữa sáng cần có dinh dưỡng."],
      ["jianchi", "坚持", "jiānchí", "động từ", "kiên trì", "只要坚持，就会慢慢进步。", "Zhǐyào jiānchí, jiù huì mànmàn jìnbù.", "Chỉ cần kiên trì sẽ dần tiến bộ."]
    ]),
    grammar: grammar([
      ["Nêu trọng tâm với 在于", "Điều được nói + 在于 + trọng tâm", "在于 nêu bản chất, lý do hoặc điểm mấu chốt nằm ở đâu.", "身体健康在于有规律的生活。", "Shēntǐ jiànkāng zàiyú yǒu guīlǜ de shēnghuó.", "Sức khỏe nằm ở lối sống có quy luật."],
      ["Phân biệt 记住 và 记得", "记住 + nội dung cần ghi nhớ; 记得 + việc đã nhớ / cần làm", "记住 nhấn mạnh giữ thông tin trong trí nhớ; 记得 thường nói nhớ một sự việc hoặc nhớ phải làm gì.", "我记住了医生的话，也记得每天吃药。", "Wǒ jìzhù le yīshēng de huà, yě jìde měitiān chī yào.", "Tôi đã ghi nhớ lời bác sĩ và cũng nhớ uống thuốc mỗi ngày."],
      ["Nêu lợi ích với 对……有好处", "对 + đối tượng + 有好处", "Cụm này nói điều gì có lợi cho đối tượng nào.", "散步对身体有好处。", "Sànbù duì shēntǐ yǒu hǎochu.", "Đi dạo có lợi cho cơ thể."]
    ]),
    questions: [
      ["zaiyu", "学习效果___每天的积累。", "Xuéxí xiàoguǒ ___ měitiān de jīlěi.", ["在于", "记住", "营养"], "在于", "在于 nêu điểm mấu chốt: hiệu quả học tập nằm ở sự tích lũy mỗi ngày."],
      ["jizhu", "医生说的话我已经___了。", "Yīshēng shuō de huà wǒ yǐjīng ___ le.", ["记住", "记得", "健康"], "记住", "记住 nhấn mạnh đã ghi nội dung vào trí nhớ."],
      ["jide", "你___明天早点儿起床。", "Nǐ ___ míngtiān zǎodiǎnr qǐchuáng.", ["记得", "记住", "坚持"], "记得", "记得 có thể nhắc nhớ một việc cần làm."],
      ["duanlian", "“锻炼身体” nghĩa là gì?", "Duànliàn shēntǐ", ["rèn luyện cơ thể", "ngủ đủ giấc", "ăn uống đủ chất"], "rèn luyện cơ thể", "锻炼身体 là tập luyện để nâng cao thể lực."],
      ["health", "“在于” dùng để làm gì?", "Zàiyú", ["nêu điểm cốt yếu", "nêu địa điểm", "nêu thời gian"], "nêu điểm cốt yếu", "在于 giới thiệu bản chất hoặc trọng tâm của vấn đề."]
    ]
  },
  {
    title: "Hôn nhân và gia đình", titleChinese: "结婚成家", topic: "Quan hệ tình cảm, hôn nhân và trách nhiệm trong gia đình", theory: "46–54", workbook: "24–27",
    dialogue: [
      ["A", "你觉得两个人结婚以后，最重要的是什么？", "Nǐ juéde liǎng ge rén jiéhūn yǐhòu, zuì zhòngyào de shì shénme?", "Bạn nghĩ sau khi kết hôn, điều gì quan trọng nhất?"],
      ["B", "我觉得是互相理解，也要一起承担责任。", "Wǒ juéde shì hùxiāng lǐjiě, yě yào yìqǐ chéngdān zérèn.", "Mình nghĩ là hiểu nhau và cùng chia sẻ trách nhiệm."],
      ["A", "通过沟通，很多问题都能解决。", "Tōngguò gōutōng, hěn duō wèntí dōu néng jiějué.", "Thông qua giao tiếp, nhiều vấn đề đều có thể giải quyết."],
      ["B", "偶尔有不同意见也很正常。", "Ǒu'ěr yǒu bùtóng yìjiàn yě hěn zhèngcháng.", "Đôi khi có ý kiến khác nhau cũng là chuyện bình thường."]
    ],
    words: words(6, [
      ["jiehun", "结婚", "jiéhūn", "động từ", "kết hôn", "他们准备明年结婚。", "Tāmen zhǔnbèi míngnián jiéhūn.", "Họ dự định kết hôn vào năm sau."],
      ["chengjia", "成家", "chéngjiā", "động từ", "lập gia đình", "他工作几年以后才成家。", "Tā gōngzuò jǐ nián yǐhòu cái chéngjiā.", "Anh ấy làm việc vài năm rồi mới lập gia đình."],
      ["hunyin", "婚姻", "hūnyīn", "danh từ", "hôn nhân", "婚姻需要两个人一起经营。", "Hūnyīn xūyào liǎng ge rén yìqǐ jīngyíng.", "Hôn nhân cần hai người cùng vun đắp."],
      ["xianghu", "互相", "hùxiāng", "phó từ", "lẫn nhau", "我们应该互相帮助。", "Wǒmen yīnggāi hùxiāng bāngzhù.", "Chúng ta nên giúp đỡ lẫn nhau."],
      ["zeren", "责任", "zérèn", "danh từ", "trách nhiệm", "照顾孩子是父母的责任。", "Zhàogù háizi shì fùmǔ de zérèn.", "Chăm sóc con cái là trách nhiệm của cha mẹ."],
      ["ou'er", "偶尔", "ǒu'ěr", "phó từ", "thỉnh thoảng", "我们偶尔一起做饭。", "Wǒmen ǒu'ěr yìqǐ zuòfàn.", "Thỉnh thoảng chúng tôi cùng nấu ăn."]
    ]),
    grammar: grammar([
      ["Chỉ phương thức với 通过", "通过 + phương thức + động từ", "通过 giới thiệu cách thức hoặc phương tiện để đạt kết quả.", "通过交流，我们解决了误会。", "Tōngguò jiāoliú, wǒmen jiějué le wùhuì.", "Thông qua trao đổi, chúng tôi đã giải quyết hiểu lầm."],
      ["Đưa ra ý trái ngược với 相反", "Mệnh đề 1。相反，+ mệnh đề 2", "相反 giới thiệu thông tin đối lập với điều vừa nói.", "他不反对，相反，他很支持。", "Tā bú fǎnduì, xiāngfǎn, tā hěn zhīchí.", "Anh ấy không phản đối, trái lại còn rất ủng hộ."],
      ["Nêu phạm vi với 对于", "对于 + đối tượng，+ nhận xét", "对于 đưa đối tượng lên đầu câu để nêu nhận xét hoặc thái độ về đối tượng đó.", "对于孩子来说，父母的陪伴很重要。", "Duìyú háizi lái shuō, fùmǔ de péibàn hěn zhòngyào.", "Đối với trẻ em, sự đồng hành của cha mẹ rất quan trọng."],
      ["Tần suất không thường xuyên với 偶尔", "偶尔 + động từ / cụm vị ngữ", "偶尔 diễn tả sự việc thỉnh thoảng xảy ra, không đều đặn.", "我们偶尔一起吃晚饭。", "Wǒmen ǒu'ěr yìqǐ chī wǎnfàn.", "Thỉnh thoảng chúng tôi ăn tối cùng nhau."]
    ]),
    questions: [
      ["tongguo", "___认真交流，他们互相理解了。", "___ rènzhēn jiāoliú, tāmen hùxiāng lǐjiě le.", ["通过", "相反", "偶尔"], "通过", "通过 nêu phương thức dẫn đến kết quả."],
      ["xiangfan", "大家以为他会拒绝，___他马上答应了。", "Dàjiā yǐwéi tā huì jùjué, ___ tā mǎshàng dāying le.", ["相反", "对于", "通过"], "相反", "相反 mở đầu một thông tin trái với dự đoán trước."],
      ["ou-er", "“偶尔” nghĩa là gì?", "Ǒu'ěr", ["thỉnh thoảng", "thường xuyên", "lẫn nhau"], "thỉnh thoảng", "偶尔 diễn tả việc xảy ra không thường xuyên."],
      ["duiyu", "___我来说，家人的支持很重要。", "___ wǒ lái shuō, jiārén de zhīchí hěn zhòngyào.", ["对于", "偶尔", "相反"], "对于", "对于 đưa chủ đề/đối tượng lên đầu câu."],
      ["zeren", "“责任” nghĩa là gì?", "Zérèn", ["trách nhiệm", "hôn nhân", "ý kiến"], "trách nhiệm", "责任 nghĩa là phần việc hoặc nghĩa vụ phải đảm nhận."]
    ]
  },
  {
    title: "Lựa chọn nghề nghiệp", titleChinese: "选择职业", topic: "Tìm công việc phù hợp với năng lực và điều mình yêu thích", theory: "55–62", workbook: "28–31",
    dialogue: [
      ["A", "在你看来，选工作最重要的是什么？", "Zài nǐ kànlái, xuǎn gōngzuò zuì zhòngyào de shì shénme?", "Theo bạn, điều quan trọng nhất khi chọn việc là gì?"],
      ["B", "对我来说，兴趣和能力都很重要。", "Duì wǒ lái shuō, xìngqù hé nénglì dōu hěn zhòngyào.", "Với mình, sở thích và năng lực đều quan trọng."],
      ["A", "你可以先了解公司的工作内容。", "Nǐ kěyǐ xiān liǎojiě gōngsī de gōngzuò nèiróng.", "Bạn có thể tìm hiểu nội dung công việc của công ty trước."],
      ["B", "对，适合自己的职业才能做得长久。", "Duì, shìhé zìjǐ de zhíyè cái néng zuò de chángjiǔ.", "Đúng vậy, nghề phù hợp mới có thể làm lâu dài."]
    ],
    words: words(7, [
      ["zhiye", "职业", "zhíyè", "danh từ", "nghề nghiệp", "她想选择教师这个职业。", "Tā xiǎng xuǎnzé jiàoshī zhège zhíyè.", "Cô ấy muốn chọn nghề giáo viên."],
      ["xuanze", "选择", "xuǎnzé", "động từ / danh từ", "lựa chọn", "选择工作以前要多了解自己。", "Xuǎnzé gōngzuò yǐqián yào duō liǎojiě zìjǐ.", "Trước khi chọn việc nên hiểu bản thân hơn."],
      ["nengli", "能力", "nénglì", "danh từ", "năng lực", "他有解决问题的能力。", "Tā yǒu jiějué wèntí de nénglì.", "Anh ấy có năng lực giải quyết vấn đề."],
      ["jingyan", "经验", "jīngyàn", "danh từ", "kinh nghiệm", "这份工作需要一些经验。", "Zhè fèn gōngzuò xūyào yìxiē jīngyàn.", "Công việc này cần một chút kinh nghiệm."],
      ["xingqu", "兴趣", "xìngqù", "danh từ", "hứng thú, sở thích", "她对设计很有兴趣。", "Tā duì shèjì hěn yǒu xìngqù.", "Cô ấy rất hứng thú với thiết kế."],
      ["shiying", "适应", "shìyìng", "động từ", "thích nghi", "他很快适应了新的工作。", "Tā hěn kuài shìyìng le xīn de gōngzuò.", "Anh ấy nhanh chóng thích nghi với công việc mới."]
    ]),
    grammar: grammar([
      ["Nêu quan điểm với 在……看来", "在 + người + 看来，+ nhận xét", "Cụm này giới thiệu góc nhìn của một người, tương đương ‘theo … thì’.", "在老师看来，练习很重要。", "Zài lǎoshī kànlái, liànxí hěn zhòngyào.", "Theo giáo viên, luyện tập rất quan trọng."],
      ["Nêu tiêu chí với 对……来说", "对 + đối tượng + 来说，+ nhận xét", "Cụm này đặt đối tượng làm căn cứ đánh giá; thường dịch là ‘đối với … mà nói’.", "对年轻人来说，学习新技能很有用。", "Duì niánqīng rén lái shuō, xuéxí xīn jìnéng hěn yǒuyòng.", "Đối với người trẻ, học kỹ năng mới rất hữu ích."],
      ["Phân biệt hai cách nêu góc nhìn", "在……看来 / 对……来说", "在……看来 nhấn mạnh ý kiến chủ quan của người nêu; 对……来说 nêu điều đúng hoặc quan trọng đối với một đối tượng.", "在我看来，这份工作适合你。", "Zài wǒ kànlái, zhè fèn gōngzuò shìhé nǐ.", "Theo mình, công việc này hợp với bạn."]
    ]),
    questions: [
      ["kanlai", "___老师看来，认真最重要。", "___ lǎoshī kànlái, rènzhēn zuì zhòngyào.", ["在", "对于", "通过"], "在", "在……看来 nêu góc nhìn của người nói."],
      ["duilai", "___我来说，兴趣和能力都很重要。", "___ wǒ lái shuō, xìngqù hé nénglì dōu hěn zhòngyào.", ["对", "在", "相反"], "对", "对……来说 nêu đánh giá đối với một đối tượng."],
      ["difference", "Cụm nào thường giới thiệu ý kiến chủ quan của một người?", "Zài……kànlái", ["在……看来", "对……来说", "并且"], "在……看来", "在……看来 nhấn vào góc nhìn cá nhân."],
      ["zhiye", "“职业” nghĩa là gì?", "Zhíyè", ["nghề nghiệp", "năng lực", "kinh nghiệm"], "nghề nghiệp", "职业 là công việc hoặc nghề mà một người theo đuổi."],
      ["xingqu", "“对音乐很有兴趣” nghĩa là gì?", "Duì yīnyuè hěn yǒu xìngqù", ["rất hứng thú với âm nhạc", "không biết chơi nhạc", "đang tìm việc"], "rất hứng thú với âm nhạc", "对……有兴趣 diễn tả sự hứng thú với điều gì."]
    ]
  },
  {
    title: "Đời sống công sở", titleChinese: "办公室生活", topic: "Giao tiếp, hợp tác và xây dựng quan hệ nơi làm việc", theory: "63–70", workbook: "32–35",
    dialogue: [
      ["A", "刚加入公司的时候，你适应得怎么样？", "Gāng jiārù gōngsī de shíhou, nǐ shìyìng de zěnmeyàng?", "Khi mới vào công ty, bạn thích nghi thế nào?"],
      ["B", "同事很友好，工作也慢慢顺利起来了。", "Tóngshì hěn yǒuhǎo, gōngzuò yě mànmàn shùnlì qǐlái le.", "Đồng nghiệp rất thân thiện, công việc cũng dần suôn sẻ hơn."],
      ["A", "你除了做自己的工作，还帮新人吗？", "Nǐ chúle zuò zìjǐ de gōngzuò, hái bāng xīnrén ma?", "Ngoài làm việc của mình, bạn còn giúp người mới chứ?"],
      ["B", "当然，交流能让团队合作得更好。", "Dāngrán, jiāoliú néng ràng tuánduì hézuò de gèng hǎo.", "Tất nhiên, trao đổi giúp nhóm hợp tác tốt hơn."]
    ],
    words: words(8, [
      ["renchai", "人才", "réncái", "danh từ", "nhân tài", "公司需要培养人才。", "Gōngsī xūyào péiyǎng réncái.", "Công ty cần bồi dưỡng nhân tài."],
      ["qiye", "企业", "qǐyè", "danh từ", "doanh nghiệp", "这家企业发展得很快。", "Zhè jiā qǐyè fāzhǎn de hěn kuài.", "Doanh nghiệp này phát triển rất nhanh."],
      ["yinsu", "因素", "yīnsù", "danh từ", "nhân tố, yếu tố", "沟通是合作的重要因素。", "Gōutōng shì hézuò de zhòngyào yīnsù.", "Giao tiếp là yếu tố quan trọng của hợp tác."],
      ["fangxiang", "方向", "fāngxiàng", "danh từ", "phương hướng", "我们要找到正确的方向。", "Wǒmen yào zhǎodào zhèngquè de fāngxiàng.", "Chúng ta cần tìm đúng phương hướng."],
      ["diaocha", "调查", "diàochá", "động từ / danh từ", "điều tra, khảo sát", "公司正在调查员工的意见。", "Gōngsī zhèngzài diàochá yuángōng de yìjiàn.", "Công ty đang khảo sát ý kiến nhân viên."],
      ["xixin", "细心", "xìxīn", "tính từ", "tỉ mỉ, tinh tế", "她做事很细心。", "Tā zuòshì hěn xìxīn.", "Cô ấy làm việc rất tỉ mỉ."]
    ]),
    grammar: grammar([
      ["Ôn tập 必须", "必须 + động từ", "必须 diễn tả yêu cầu hoặc việc bắt buộc. Bài này nhắc lại cấu trúc trong phần ôn tập ngữ pháp của giáo trình.", "工作以前必须了解安全规定。", "Gōngzuò yǐqián bìxū liǎojiě ānquán guīdìng.", "Trước khi làm việc phải tìm hiểu quy định an toàn."],
      ["Ôn tập 除了……以外……", "除了 + danh từ / mệnh đề + 以外，……", "Dùng để nêu phần nằm ngoài một phạm vi; vế sau có thể thêm 还 để bổ sung thông tin.", "除了完成任务以外，他还帮助同事。", "Chúle wánchéng rènwu yǐwài, tā hái bāngzhù tóngshì.", "Ngoài hoàn thành nhiệm vụ, anh ấy còn giúp đồng nghiệp."],
      ["Ôn tập 几乎", "几乎 + động từ / tính từ", "几乎 nghĩa là gần như, dùng khi sự việc sắp đạt đến mức hoặc xảy ra trong hầu hết trường hợp.", "大家几乎每天都一起吃午饭。", "Dàjiā jīhū měitiān dōu yìqǐ chī wǔfàn.", "Mọi người gần như ngày nào cũng ăn trưa cùng nhau."]
    ]),
    questions: [
      ["must", "进入办公室以后，___遵守公司的规定。", "Jìnrù bàngōngshì yǐhòu, ___ zūnshǒu gōngsī de guīdìng.", ["必须", "几乎", "相反"], "必须", "必须 diễn tả nghĩa vụ phải làm."],
      ["chule", "___做自己的工作以外，她___帮助新人。", "___ zuò zìjǐ de gōngzuò yǐwài, tā ___ bāngzhù xīnrén.", ["除了 / 还", "由于 / 而", "即使 / 否则"], "除了 / 还", "除了……以外……还 nêu thêm việc ngoài phạm vi đầu tiên."],
      ["jihu", "“几乎每天” nghĩa là gì?", "Jīhū měitiān", ["gần như mỗi ngày", "thỉnh thoảng", "ngày mai"], "gần như mỗi ngày", "几乎 mang nghĩa gần như."],
      ["renchai", "“人才” nghĩa là gì?", "Réncái", ["nhân tài", "nhân viên mới", "khảo sát"], "nhân tài", "人才 là người có năng lực chuyên môn."],
      ["yinsu", "“重要因素” nghĩa là gì?", "Zhòngyào yīnsù", ["yếu tố quan trọng", "phương hướng mới", "công việc tỉ mỉ"], "yếu tố quan trọng", "因素 là yếu tố hoặc nhân tố."]
    ]
  },
  {
    title: "Internet", titleChinese: "互联网", topic: "Sử dụng Internet an toàn và có trách nhiệm", theory: "71–78", workbook: "36–39",
    dialogue: [
      ["A", "你每天上网多长时间？", "Nǐ měitiān shàngwǎng duō cháng shíjiān?", "Mỗi ngày bạn lên mạng bao lâu?"],
      ["B", "我常常用网络查资料，也会看新闻。", "Wǒ chángcháng yòng wǎngluò chá zīliào, yě huì kàn xīnwén.", "Mình thường dùng mạng tra tài liệu và đọc tin tức."],
      ["A", "记得保护密码，别随便转发消息。", "Jìde bǎohù mìmǎ, bié suíbiàn zhuǎnfā xiāoxi.", "Nhớ bảo vệ mật khẩu, đừng tùy tiện chuyển tiếp tin."],
      ["B", "我知道，网上的信息不一定都准确。", "Wǒ zhīdào, wǎngshàng de xìnxī bù yídìng dōu zhǔnquè.", "Mình biết, thông tin trên mạng không phải lúc nào cũng chính xác."]
    ],
    words: words(9, [
      ["hulianwang", "互联网", "hùliánwǎng", "danh từ", "Internet", "互联网改变了我们的生活。", "Hùliánwǎng gǎibiàn le wǒmen de shēnghuó.", "Internet đã thay đổi cuộc sống của chúng ta."],
      ["wangluo", "网络", "wǎngluò", "danh từ", "mạng, mạng lưới", "网络让交流更方便。", "Wǎngluò ràng jiāoliú gèng fāngbiàn.", "Mạng giúp việc giao tiếp thuận tiện hơn."],
      ["mima", "密码", "mìmǎ", "danh từ", "mật khẩu", "不要把密码告诉别人。", "Bú yào bǎ mìmǎ gàosu biérén.", "Đừng nói mật khẩu cho người khác."],
      ["xinxi", "信息", "xìnxī", "danh từ", "thông tin", "请先确认信息是否真实。", "Qǐng xiān quèrèn xìnxī shìfǒu zhēnshí.", "Hãy xác nhận thông tin có thật hay không trước."],
      ["zhuanfa", "转发", "zhuǎnfā", "động từ", "chuyển tiếp, đăng lại", "他把这条通知转发给同事。", "Tā bǎ zhè tiáo tōngzhī zhuǎnfā gěi tóngshì.", "Anh ấy chuyển tiếp thông báo này cho đồng nghiệp."],
      ["wangye", "网页", "wǎngyè", "danh từ", "trang web", "这个网页介绍了安全知识。", "Zhège wǎngyè jièshào le ānquán zhīshi.", "Trang web này giới thiệu kiến thức an toàn."]
    ]),
    grammar: grammar([
      ["Ôn tập trợ từ 着", "Động từ + 着", "着 có thể biểu thị trạng thái đang duy trì; trong một số bổ ngữ kết quả/khả năng, cách dùng và sắc thái phụ thuộc động từ đi kèm.", "门开着，大家可以进来。", "Mén kāizhe, dàjiā kěyǐ jìnlái.", "Cửa đang mở, mọi người có thể vào."],
      ["Nêu trạng thái không đạt được với 着", "Động từ + 不着", "Trong một số động từ, 不着 biểu thị không thể đạt được kết quả mong muốn, chẳng hạn 睡不着.", "我昨天太担心了，晚上睡不着。", "Wǒ zuótiān tài dānxīn le, wǎnshang shuìbuzháo.", "Hôm qua tôi lo quá nên tối không ngủ được."],
      ["Phân biệt 着 trong các động từ khác nhau", "V + 着 / V + 不着", "Không nên hiểu 着 theo một nghĩa duy nhất: nó có thể đánh dấu trạng thái tiếp diễn hoặc kết quả/khả năng trong một số kết cấu.", "我找了半天还没找着。", "Wǒ zhǎo le bàntiān hái méi zhǎozháo.", "Tôi tìm mãi mà vẫn chưa tìm thấy."]
    ]),
    questions: [
      ["zhe-state", "房间的门开___。", "Fángjiān de mén kāi ___.", ["着", "而", "以"], "着", "Động từ + 着 biểu thị trạng thái cửa đang mở."],
      ["zhaobuzhao", "东西不见了，我怎么也找不___。", "Dōngxi bú jiàn le, wǒ zěnme yě zhǎo bu ___.", ["着", "于是", "并且"], "着", "找不着 diễn tả không tìm thấy được."],
      ["internet", "“密码” nghĩa là gì?", "Mìmǎ", ["mật khẩu", "trang web", "mạng lưới"], "mật khẩu", "密码 là mật khẩu dùng để xác thực."],
      ["xinxi", "Chia sẻ một tin trực tuyến cho người khác là gì?", "Zhuǎnfā xìnxī", ["转发信息", "保护密码", "调查网络"], "转发信息", "转发 là chuyển tiếp hoặc đăng lại thông tin."],
      ["zhe-meaning", "Trong “门开着”, 着 diễn tả điều gì?", "Mén kāizhe", ["trạng thái đang duy trì", "hành động đã kết thúc", "một sự lựa chọn"], "trạng thái đang duy trì", "着 cho biết trạng thái cửa mở vẫn đang tiếp diễn."]
    ]
  },
  {
    title: "Kinh tế", titleChinese: "经济", topic: "Mua sắm, giá cả và cách so sánh sản phẩm", theory: "79–86", workbook: "40–43",
    dialogue: [
      ["A", "你买东西的时候先看价格还是质量？", "Nǐ mǎi dōngxi de shíhou xiān kàn jiàgé háishi zhìliàng?", "Khi mua hàng bạn xem giá hay chất lượng trước?"],
      ["B", "我先看质量，再比较价格。", "Wǒ xiān kàn zhìliàng, zài bǐjiào jiàgé.", "Mình xem chất lượng trước rồi mới so sánh giá."],
      ["A", "这个广告说买一送一，是真的吗？", "Zhège guǎnggào shuō mǎi yí sòng yī, shì zhēn de ma?", "Quảng cáo này nói mua một tặng một, có thật không?"],
      ["B", "先看看说明，别只看广告就决定。", "Xiān kànkan shuōmíng, bié zhǐ kàn guǎnggào jiù juédìng.", "Hãy xem hướng dẫn trước, đừng chỉ nhìn quảng cáo rồi quyết định."]
    ],
    words: words(10, [
      ["jingji", "经济", "jīngjì", "danh từ", "kinh tế", "经济发展和每个人都有关系。", "Jīngjì fāzhǎn hé měi ge rén dōu yǒu guānxi.", "Phát triển kinh tế có liên quan đến mỗi người."],
      ["jiage", "价格", "jiàgé", "danh từ", "giá cả", "这两件衣服的价格一样。", "Zhè liǎng jiàn yīfu de jiàgé yíyàng.", "Giá hai bộ quần áo này giống nhau."],
      ["zhiliang", "质量", "zhìliàng", "danh từ", "chất lượng", "我们应该先检查产品质量。", "Wǒmen yīnggāi xiān jiǎnchá chǎnpǐn zhìliàng.", "Chúng ta nên kiểm tra chất lượng sản phẩm trước."],
      ["guanggao", "广告", "guǎnggào", "danh từ", "quảng cáo", "这个广告介绍了一种新产品。", "Zhège guǎnggào jièshào le yì zhǒng xīn chǎnpǐn.", "Quảng cáo này giới thiệu một sản phẩm mới."],
      ["xiaofei", "消费", "xiāofèi", "động từ / danh từ", "tiêu dùng, tiêu thụ", "年轻人更愿意网上消费。", "Niánqīng rén gèng yuànyì wǎngshàng xiāofèi.", "Người trẻ thích mua sắm trực tuyến hơn."],
      ["shuoming", "说明", "shuōmíng", "động từ / danh từ", "giải thích; hướng dẫn", "请先看产品说明。", "Qǐng xiān kàn chǎnpǐn shuōmíng.", "Hãy đọc hướng dẫn sản phẩm trước."]
    ]),
    grammar: grammar([
      ["Đặt tên với 把……叫作", "把 + danh từ + 叫作 + tên gọi", "Cấu trúc này nói một người hoặc sự vật được gọi bằng tên hay cách gọi nào đó.", "人们把这种消费方式叫作网上购物。", "Rénmen bǎ zhè zhǒng xiāofèi fāngshì jiàozuò wǎngshàng gòuwù.", "Mọi người gọi cách tiêu dùng này là mua sắm trực tuyến."],
      ["Phân biệt 叫 và 叫作", "把 A 叫作 B", "叫作 nhấn mạnh tên gọi hoặc cách định danh của A; 叫 cũng có thể dùng trong giao tiếp nhưng kém trang trọng hơn ở một số ngữ cảnh.", "大家把这种服务叫作快递。", "Dàjiā bǎ zhè zhǒng fúwù jiàozuò kuàidì.", "Mọi người gọi dịch vụ này là chuyển phát nhanh."],
      ["Mở rộng tân ngữ với 把", "主语 + 把 + 宾语 + 动词 + 叫作 + 名称", "把 đưa đối tượng chịu tác động lên trước động từ; sau 叫作 là tên hoặc cách gọi mới.", "他把这个活动叫作绿色消费。", "Tā bǎ zhège huódòng jiàozuò lǜsè xiāofèi.", "Anh ấy gọi hoạt động này là tiêu dùng xanh."]
    ]),
    questions: [
      ["ba", "人们把这种方式___网上购物。", "Rénmen bǎ zhè zhǒng fāngshì ___ wǎngshàng gòuwù.", ["叫作", "叫来", "叫到"], "叫作", "把 A 叫作 B nghĩa là gọi A bằng tên B."],
      ["economy", "“质量” nghĩa là gì?", "Zhìliàng", ["chất lượng", "giá cả", "quảng cáo"], "chất lượng", "质量 nghĩa là chất lượng của hàng hóa hoặc dịch vụ."],
      ["consumer", "“消费” gần nghĩa nhất với từ nào?", "Xiāofèi", ["tiêu dùng", "sản xuất", "giải thích"], "tiêu dùng", "消费 nói về việc sử dụng hoặc mua hàng hóa, dịch vụ."],
      ["product", "“产品” nghĩa là gì?", "Chǎnpǐn", ["sản phẩm", "giá cả", "kinh tế"], "sản phẩm", "产品 là hàng hóa hoặc sản phẩm được tạo ra."],
      ["advert", "Để biết cách dùng hàng hóa, nên đọc gì?", "Chǎnpǐn shuōmíng", ["产品说明", "广告", "价格"], "产品说明", "说明 ở đây là phần giải thích hoặc hướng dẫn sử dụng."]
    ]
  },
  {
    title: "Vui vẻ lớn lên", titleChinese: "快乐成长", topic: "Trưởng thành qua quan hệ, trải nghiệm và những thay đổi", theory: "87–97", workbook: "44–47",
    dialogue: [
      ["A", "孩子长大以后，父母也会慢慢改变。", "Háizi zhǎngdà yǐhòu, fùmǔ yě huì mànmàn gǎibiàn.", "Khi con cái lớn lên, cha mẹ cũng dần thay đổi."],
      ["B", "是啊，我们同时要给他们自由和支持。", "Shì a, wǒmen tóngshí yào gěi tāmen zìyóu hé zhīchí.", "Đúng vậy, chúng ta đồng thời cần cho các con tự do và sự ủng hộ."],
      ["A", "有时候孩子不听话，真不知道怎么弄。", "Yǒu shíhou háizi bù tīnghuà, zhēn bù zhīdào zěnme nòng.", "Đôi khi trẻ không nghe lời, thật không biết phải xử lý thế nào."],
      ["B", "先听听他们的想法，再一起找办法。", "Xiān tīngting tāmen de xiǎngfǎ, zài yìqǐ zhǎo bànfǎ.", "Hãy nghe suy nghĩ của các con trước rồi cùng tìm cách."]
    ],
    words: words(11, [
      ["chengzhang", "成长", "chéngzhǎng", "động từ / danh từ", "trưởng thành, lớn lên", "孩子在关心中成长。", "Háizi zài guānxīn zhōng chéngzhǎng.", "Trẻ em trưởng thành trong sự quan tâm."],
      ["fumu", "父母", "fùmǔ", "danh từ", "cha mẹ", "父母应该多听孩子说话。", "Fùmǔ yīnggāi duō tīng háizi shuōhuà.", "Cha mẹ nên lắng nghe con cái nhiều hơn."],
      ["tongshi", "同时", "tóngshí", "phó từ", "đồng thời", "她工作，同时也照顾家人。", "Tā gōngzuò, tóngshí yě zhàogù jiārén.", "Cô ấy đi làm, đồng thời cũng chăm sóc gia đình."],
      ["nòng", "弄", "nòng", "động từ", "làm, xử lý; làm cho", "这件事我来弄。", "Zhè jiàn shì wǒ lái nòng.", "Việc này để tôi xử lý."],
      ["ziyou", "自由", "zìyóu", "danh từ / tính từ", "tự do", "每个人都需要一点儿自由。", "Měi ge rén dōu xūyào yìdiǎnr zìyóu.", "Mỗi người đều cần một chút tự do."],
      ["jingyan", "经验", "jīngyàn", "danh từ", "kinh nghiệm", "生活经验能帮助孩子成长。", "Shēnghuó jīngyàn néng bāngzhù háizi chéngzhǎng.", "Kinh nghiệm sống có thể giúp trẻ trưởng thành."]
    ]),
    grammar: grammar([
      ["Khẩu ngữ với 弄", "弄 + tân ngữ / bổ ngữ", "弄 là động từ khẩu ngữ, có thể nói làm, xử lý hoặc khiến sự vật thay đổi; cần dựa vào ngữ cảnh để hiểu đúng.", "这份表格我还没弄好。", "Zhè fèn biǎogé wǒ hái méi nòng hǎo.", "Tôi vẫn chưa làm xong biểu mẫu này."],
      ["Diễn tả hai việc đồng thời với 同时", "同时 + động từ / mệnh đề", "同时 cho biết một việc xảy ra cùng lúc với việc khác; có thể đứng đầu vế hoặc trước động từ.", "她一边学习，同时一边工作。", "Tā yìbiān xuéxí, tóngshí yìbiān gōngzuò.", "Cô ấy vừa học vừa làm."],
      ["Nêu thời điểm với ……以后", "Sự việc / mốc thời gian + 以后", "以后 đứng sau thời điểm hoặc sự việc để nói điều xảy ra sau đó.", "孩子长大以后，想自己选择职业。", "Háizi zhǎngdà yǐhòu, xiǎng zìjǐ xuǎnzé zhíyè.", "Sau khi lớn lên, đứa trẻ muốn tự chọn nghề nghiệp."]
    ]),
    questions: [
      ["nong", "这件事我来___，你先休息。", "Zhè jiàn shì wǒ lái ___, nǐ xiān xiūxi.", ["弄", "同时", "成长"], "弄", "弄 có thể mang nghĩa làm hoặc xử lý một việc."],
      ["tongshi", "他学习中文，___还练习书法。", "Tā xuéxí Zhōngwén, ___ hái liànxí shūfǎ.", ["同时", "到底", "光"], "同时", "同时 giới thiệu một việc diễn ra cùng lúc."],
      ["parents", "“父母” nghĩa là gì?", "Fùmǔ", ["cha mẹ", "trẻ em", "kinh nghiệm"], "cha mẹ", "父母 chỉ cả cha và mẹ."],
      ["after", "毕业___，他开始找工作。", "Bìyè ___, tā kāishǐ zhǎo gōngzuò.", ["以后", "同时", "弄"], "以后", "以后 đứng sau một mốc để diễn tả việc xảy ra sau đó."],
      ["ziyou", "“自由” nghĩa là gì?", "Zìyóu", ["tự do", "trưởng thành", "ủng hộ"], "tự do", "自由 nghĩa là tự do, không bị hạn chế."]
    ]
  },
  {
    title: "Thoát khỏi phiền não", titleChinese: "解决烦恼", topic: "Nhận diện cảm xúc và tìm cách bình tĩnh giải quyết vấn đề", theory: "98–106", workbook: "48–51",
    dialogue: [
      ["A", "你最近好像有烦恼，怎么了？", "Nǐ zuìjìn hǎoxiàng yǒu fánnǎo, zěnme le?", "Gần đây hình như bạn có điều phiền muộn, sao vậy?"],
      ["B", "总的来说，工作和休息没有安排好。", "Zǒng de lái shuō, gōngzuò hé xiūxi méi ānpái hǎo.", "Nói chung là mình chưa sắp xếp tốt việc làm và nghỉ ngơi."],
      ["A", "那你到底想先改变什么？", "Nà nǐ dàodǐ xiǎng xiān gǎibiàn shénme?", "Vậy rốt cuộc bạn muốn thay đổi điều gì trước?"],
      ["B", "我想先睡好一点儿，再慢慢解决问题。", "Wǒ xiǎng xiān shuì hǎo yìdiǎnr, zài mànmàn jiějué wèntí.", "Mình muốn ngủ tốt hơn trước rồi từ từ giải quyết vấn đề."]
    ],
    words: words(12, [
      ["fannao", "烦恼", "fánnǎo", "danh từ / động từ", "phiền não, lo lắng", "散步能让我忘掉烦恼。", "Sànbù néng ràng wǒ wàngdiào fánnǎo.", "Đi dạo có thể giúp tôi quên phiền muộn."],
      ["xiaji", "消极", "xiāojí", "tính từ", "tiêu cực", "遇到困难时不要太消极。", "Yùdào kùnnan shí bú yào tài xiāojí.", "Khi gặp khó khăn đừng quá tiêu cực."],
      ["jiji", "积极", "jījí", "tính từ", "tích cực", "我们应该积极面对问题。", "Wǒmen yīnggāi jījí miànduì wèntí.", "Chúng ta nên tích cực đối mặt với vấn đề."],
      ["houhui", "后悔", "hòuhuǐ", "động từ", "hối hận", "现在后悔也没有用。", "Xiànzài hòuhuǐ yě méiyǒu yòng.", "Bây giờ hối hận cũng không có ích."],
      ["xinxin", "信心", "xìnxīn", "danh từ", "sự tự tin, niềm tin", "请相信自己，保持信心。", "Qǐng xiāngxìn zìjǐ, bǎochí xìnxīn.", "Hãy tin bản thân và giữ sự tự tin."],
      ["zongdelai", "总的来说", "zǒng de lái shuō", "cụm từ", "nói chung, xét tổng thể", "总的来说，这次旅行很愉快。", "Zǒng de lái shuō, zhè cì lǚxíng hěn yúkuài.", "Nói chung, chuyến đi lần này rất vui."]
    ]),
    grammar: grammar([
      ["Khái quát ý với 总的来说", "总的来说，+ nhận xét / kết luận", "Cụm này báo hiệu người nói sắp tóm tắt hoặc đưa ra nhận xét tổng thể.", "总的来说，运动对身体有好处。", "Zǒng de lái shuō, yùndòng duì shēntǐ yǒu hǎochu.", "Nói chung, vận động tốt cho sức khỏe."],
      ["Nhấn mạnh câu hỏi với 到底", "疑问词 + 到底 + ……？", "到底 đặt trong câu hỏi để nhấn mạnh sự muốn biết câu trả lời; thường dịch là rốt cuộc.", "你到底想怎么办？", "Nǐ dàodǐ xiǎng zěnme bàn?", "Rốt cuộc bạn muốn giải quyết thế nào?"],
      ["Ôn tập cách nói kết luận", "总的来说 + ý tổng kết", "Dùng một câu khái quát sau khi đã nêu ví dụ hoặc các khía cạnh cụ thể.", "总的来说，休息和工作都很重要。", "Zǒng de lái shuō, xiūxi hé gōngzuò dōu hěn zhòngyào.", "Nói chung, nghỉ ngơi và làm việc đều quan trọng."]
    ]),
    questions: [
      ["zongde", "___，每天休息好也很重要。", "___, měitiān xiūxi hǎo yě hěn zhòngyào.", ["总的来说", "到底", "偶尔"], "总的来说", "总的来说 dùng để tổng kết hoặc nhận xét chung."],
      ["daodi", "你___想去哪儿？", "Nǐ ___ xiǎng qù nǎr?", ["到底", "总的来说", "于是"], "到底", "到底 nhấn mạnh câu hỏi: rốt cuộc muốn đi đâu?"],
      ["fannao", "“烦恼” nghĩa là gì?", "Fánnǎo", ["phiền não", "tự tin", "tích cực"], "phiền não", "烦恼 là điều khiến người ta lo lắng hoặc không vui."],
      ["jiji", "面对问题时，应该保持什么态度？", "Miànduì wèntí shí, yīnggāi bǎochí shénme tàidu?", ["积极", "后悔", "消极"], "积极", "积极 nghĩa là tích cực."],
      ["daodi-position", "Trong câu hỏi “你到底去哪儿？”, 到底 nhấn mạnh điều gì?", "Nǐ dàodǐ qù nǎr", ["muốn biết câu trả lời", "một kết quả đã xong", "nguyên nhân"], "muốn biết câu trả lời", "到底 làm sắc thái câu hỏi mạnh hơn."]
    ]
  },
  {
    title: "Thấu hiểu người khác", titleChinese: "理解别人", topic: "Lắng nghe, đồng cảm và tránh vội vàng phán xét", theory: "107–114", workbook: "52–55",
    dialogue: [
      ["A", "你觉得理解别人最重要的是什么？", "Nǐ juéde lǐjiě biérén zuì zhòngyào de shì shénme?", "Bạn nghĩ điều quan trọng nhất để thấu hiểu người khác là gì?"],
      ["B", "先听他们说完，不要马上下结论。", "Xiān tīng tāmen shuō wán, bú yào mǎshàng xià jiélùn.", "Hãy nghe họ nói hết trước, đừng kết luận ngay."],
      ["A", "难道每个人都能一下子说清楚吗？", "Nándào měi ge rén dōu néng yíxiàzi shuō qīngchu ma?", "Chẳng lẽ ai cũng có thể nói rõ ngay lập tức sao?"],
      ["B", "所以我们要多问，也要多一点耐心。", "Suǒyǐ wǒmen yào duō wèn, yě yào duō yìdiǎn nàixīn.", "Vì vậy chúng ta nên hỏi thêm và kiên nhẫn hơn một chút."]
    ],
    words: words(13, [
      ["lijie", "理解", "lǐjiě", "động từ", "hiểu, thấu hiểu", "我理解你的想法。", "Wǒ lǐjiě nǐ de xiǎngfǎ.", "Tôi hiểu suy nghĩ của bạn."],
      ["bierren", "别人", "biérén", "đại từ", "người khác", "不要随便批评别人。", "Bú yào suíbiàn pīpíng biérén.", "Đừng tùy tiện phê bình người khác."],
      ["naixin", "耐心", "nàixīn", "danh từ / tính từ", "kiên nhẫn", "老师很有耐心地回答问题。", "Lǎoshī hěn yǒu nàixīn de huídá wèntí.", "Giáo viên kiên nhẫn trả lời câu hỏi."],
      ["piping", "批评", "pīpíng", "động từ", "phê bình", "他接受了同事的批评。", "Tā jiēshòu le tóngshì de pīpíng.", "Anh ấy tiếp nhận lời phê bình của đồng nghiệp."],
      ["jielun", "结论", "jiélùn", "danh từ", "kết luận", "先了解情况，再下结论。", "Xiān liǎojiě qíngkuàng, zài xià jiélùn.", "Hãy tìm hiểu tình hình trước rồi hãy kết luận."],
      ["qingkuang", "情况", "qíngkuàng", "danh từ", "tình hình", "我还不清楚具体情况。", "Wǒ hái bù qīngchu jùtǐ qíngkuàng.", "Tôi vẫn chưa rõ tình hình cụ thể."]
    ]),
    grammar: grammar([
      ["Câu hỏi tu từ với 难道", "难道 + mệnh đề + 吗？", "难道 tạo câu hỏi tu từ, thường hàm ý người nói cho rằng câu trả lời đã rõ hoặc muốn nhấn mạnh sự ngạc nhiên.", "难道你不相信他吗？", "Nándào nǐ bù xiāngxìn tā ma?", "Chẳng lẽ bạn không tin anh ấy sao?"],
      ["Kết hợp phủ định trong câu tu từ", "难道 + 不 / 没 + ……吗？", "Khi đi với 不 hoặc 没, câu thường mang hàm ý khẳng định ngược lại với phần phủ định.", "难道认真听不重要吗？", "Nándào rènzhēn tīng bù zhòngyào ma?", "Chẳng lẽ lắng nghe nghiêm túc không quan trọng sao?"],
      ["Phân biệt câu hỏi thật và câu hỏi tu từ", "Câu hỏi thông tin / 难道……吗", "Câu hỏi có 难道 thường bộc lộ thái độ của người nói, không chỉ nhằm lấy thông tin mới.", "难道每个人都一样吗？", "Nándào měi ge rén dōu yíyàng ma?", "Chẳng lẽ mọi người đều giống nhau sao?"]
    ]),
    questions: [
      ["nandao", "___你不想听听他的解释吗？", "___ nǐ bù xiǎng tīngting tā de jiěshì ma?", ["难道", "于是", "光"], "难道", "难道 tạo sắc thái câu hỏi tu từ."],
      ["rhetorical", "“难道他不知道吗？” thường thể hiện điều gì?", "Nándào tā bù zhīdào ma", ["ngạc nhiên hoặc nhấn mạnh", "chỉ hỏi địa điểm", "nêu thời gian"], "ngạc nhiên hoặc nhấn mạnh", "难道 thường thể hiện thái độ hoặc điều người nói cho là hiển nhiên."],
      ["lijie", "“理解别人” nghĩa là gì?", "Lǐjiě biérén", ["thấu hiểu người khác", "phê bình người khác", "kết luận nhanh"], "thấu hiểu người khác", "理解 là hiểu; 别人 là người khác."],
      ["naixin", "“耐心” nghĩa là gì?", "Nàixīn", ["kiên nhẫn", "kết luận", "tình hình"], "kiên nhẫn", "耐心 có thể dùng như danh từ hoặc tính từ."],
      ["jielun", "“先了解情况，再下结论” nghĩa là gì?", "Xiān liǎojiě qíngkuàng, zài xià jiélùn", ["Tìm hiểu tình hình rồi hãy kết luận", "Kết luận trước khi lắng nghe", "Phê bình rồi mới hỏi"], "Tìm hiểu tình hình rồi hãy kết luận", "下结论 là đưa ra kết luận."]
    ]
  },
  {
    title: "Thái độ làm việc", titleChinese: "工作态度", topic: "Làm việc có trách nhiệm, cẩn thận và đúng thời hạn", theory: "115–122", workbook: "56–59",
    dialogue: [
      ["A", "你觉得一个人工作态度怎么样，怎么看出来？", "Nǐ juéde yí ge rén gōngzuò tàidu zěnmeyàng, zěnme kàn chūlái?", "Bạn nghĩ làm sao nhận ra thái độ làm việc của một người?"],
      ["B", "看他做事是不是认真，也看他是否守时。", "Kàn tā zuòshì shì bú shì rènzhēn, yě kàn tā shìfǒu shǒushí.", "Hãy xem họ làm việc có nghiêm túc và đúng giờ không."],
      ["A", "数量不一定代表质量。", "Shùliàng bù yídìng dàibiǎo zhìliàng.", "Số lượng không nhất thiết đại diện cho chất lượng."],
      ["B", "对，光做得快不够，还要做得好。", "Duì, guāng zuò de kuài bú gòu, hái yào zuò de hǎo.", "Đúng vậy, chỉ làm nhanh thôi chưa đủ, còn phải làm tốt."]
    ],
    words: words(14, [
      ["gongzuo", "工作", "gōngzuò", "danh từ / động từ", "công việc; làm việc", "她认真完成了工作。", "Tā rènzhēn wánchéng le gōngzuò.", "Cô ấy nghiêm túc hoàn thành công việc."],
      ["taidu", "态度", "tàidu", "danh từ", "thái độ", "他的工作态度很好。", "Tā de gōngzuò tàidu hěn hǎo.", "Thái độ làm việc của anh ấy rất tốt."],
      ["renzhen", "认真", "rènzhēn", "tính từ / phó từ", "nghiêm túc, chăm chú", "请认真检查这份报告。", "Qǐng rènzhēn jiǎnchá zhè fèn bàogào.", "Hãy kiểm tra báo cáo này thật nghiêm túc."],
      ["shuliang", "数量", "shùliàng", "danh từ", "số lượng", "我们要记录每天的数量。", "Wǒmen yào jìlù měitiān de shùliàng.", "Chúng ta cần ghi lại số lượng mỗi ngày."],
      ["guang", "光", "guāng", "phó từ", "chỉ, chỉ riêng", "光说不做没有用。", "Guāng shuō bú zuò méiyǒu yòng.", "Chỉ nói mà không làm thì vô ích."],
      ["shoushi", "守时", "shǒushí", "tính từ", "đúng giờ", "参加会议要守时。", "Cānjiā huìyì yào shǒushí.", "Tham gia cuộc họp cần đúng giờ."]
    ]),
    grammar: grammar([
      ["Đưa lượng từ lên làm trạng ngữ", "Số lượng + động từ", "Cụm số lượng có thể đứng trước động từ để nói một hành động xảy ra bao nhiêu lần hoặc kéo dài trong bao lâu.", "他每天跑步三十分钟。", "Tā měitiān pǎobù sānshí fēnzhōng.", "Ngày nào anh ấy cũng chạy bộ ba mươi phút."],
      ["Giới hạn với 光", "光 + động từ / cụm động từ", "光 nhấn mạnh rằng chỉ có hành động hoặc yếu tố được nêu; thường hàm ý như vậy là chưa đủ.", "光有计划还不够。", "Guāng yǒu jìhuà hái bú gòu.", "Chỉ có kế hoạch thôi vẫn chưa đủ."],
      ["Cấu trúc 是不是 để xác nhận", "是 + 不 + 是 + cụm vị ngữ", "是不是 dùng để hỏi xác nhận một đặc điểm hoặc tình huống, có thể đặt trước vị ngữ.", "他是不是每天都来？", "Tā shì bú shì měitiān dōu lái?", "Có phải ngày nào anh ấy cũng đến không?"]
    ]),
    questions: [
      ["quantity", "他每天练习钢琴一个小时。量词组表示什么？", "Tā měitiān liànxí gāngqín yí ge xiǎoshí.", ["thời lượng", "địa điểm", "nguyên nhân"], "thời lượng", "Cụm một tiếng cho biết thời lượng luyện tập."],
      ["guang", "___看书不练习，进步会很慢。", "___ kànshū bù liànxí, jìnbù huì hěn màn.", ["光", "同时", "因此"], "光", "光 nhấn mạnh rằng chỉ đọc sách thôi là chưa đủ."],
      ["shuliang", "“数量” nghĩa là gì?", "Shùliàng", ["số lượng", "thái độ", "chất lượng"], "số lượng", "数量 chỉ số lượng hoặc lượng của sự vật."],
      ["attitude", "“工作态度” nghĩa là gì?", "Gōngzuò tàidu", ["thái độ làm việc", "số giờ làm", "lương tháng"], "thái độ làm việc", "态度 là thái độ, cách một người nhìn nhận và hành động."],
      ["shoushi", "“参加会议要守时” nghĩa là gì?", "Cānjiā huìyì yào shǒushí", ["Dự họp cần đúng giờ", "Họp chỉ diễn ra một lần", "Cuộc họp rất dài"], "Dự họp cần đúng giờ", "守时 nghĩa là đúng giờ."]
    ]
  },
  {
    title: "Chuẩn bị cho ước mơ", titleChinese: "为梦想做好准备", topic: "Biến ước mơ thành mục tiêu và chuẩn bị từng bước", theory: "123–130", workbook: "60–63",
    dialogue: [
      ["A", "你为自己的梦想做了什么准备？", "Nǐ wèi zìjǐ de mèngxiǎng zuò le shénme zhǔnbèi?", "Bạn đã chuẩn bị gì cho ước mơ của mình?"],
      ["B", "我给自己定了计划，也开始学习新的技能。", "Wǒ gěi zìjǐ dìng le jìhuà, yě kāishǐ xuéxí xīn de jìnéng.", "Mình lập kế hoạch và bắt đầu học kỹ năng mới."],
      ["A", "有了目标以后，做事会更有方向。", "Yǒu le mùbiāo yǐhòu, zuòshì huì gèng yǒu fāngxiàng.", "Khi đã có mục tiêu, hành động sẽ có phương hướng hơn."],
      ["B", "对，机会来了才能准备好。", "Duì, jīhuì lái le cái néng zhǔnbèi hǎo.", "Đúng vậy, có chuẩn bị thì mới sẵn sàng khi cơ hội đến."]
    ],
    words: words(15, [
      ["mengxiang", "梦想", "mèngxiǎng", "danh từ / động từ", "ước mơ", "她的梦想是成为医生。", "Tā de mèngxiǎng shì chéngwéi yīshēng.", "Ước mơ của cô ấy là trở thành bác sĩ."],
      ["zhunbei", "准备", "zhǔnbèi", "động từ / danh từ", "chuẩn bị", "我们正在准备考试。", "Wǒmen zhèngzài zhǔnbèi kǎoshì.", "Chúng tôi đang chuẩn bị cho kỳ thi."],
      ["jihua", "计划", "jìhuà", "danh từ / động từ", "kế hoạch; lên kế hoạch", "先写好计划，再开始行动。", "Xiān xiě hǎo jìhuà, zài kāishǐ xíngdòng.", "Hãy viết kế hoạch trước rồi bắt đầu hành động."],
      ["jihui", "机会", "jīhuì", "danh từ", "cơ hội", "这次比赛给了我一个机会。", "Zhè cì bǐsài gěi le wǒ yí ge jīhuì.", "Cuộc thi lần này đã cho tôi một cơ hội."],
      ["mubiao", "目标", "mùbiāo", "danh từ", "mục tiêu", "我的目标是每天学习半小时。", "Wǒ de mùbiāo shì měitiān xuéxí bàn ge xiǎoshí.", "Mục tiêu của tôi là học nửa tiếng mỗi ngày."],
      ["chengwei", "成为", "chéngwéi", "động từ", "trở thành", "他希望成为一名老师。", "Tā xīwàng chéngwéi yì míng lǎoshī.", "Anh ấy hy vọng trở thành giáo viên."]
    ]),
    grammar: grammar([
      ["Ôn tập 才", "Điều kiện / thời điểm + 才 + kết quả", "才 nhấn mạnh kết quả xảy ra muộn, ít, hoặc chỉ đạt được sau khi thỏa điều kiện.", "做好准备，机会来了才能抓住。", "Zuò hǎo zhǔnbèi, jīhuì lái le cái néng zhuāzhù.", "Chuẩn bị tốt thì khi cơ hội đến mới nắm bắt được."],
      ["Nêu mục đích với 为 / 为了", "为 / 为了 + mục đích + hành động", "为了 nêu mục tiêu của hành động; 为 có thể mang nghĩa vì/cho và thường gọn hơn.", "为了实现梦想，她每天练习。", "Wèile shíxiàn mèngxiǎng, tā měitiān liànxí.", "Để thực hiện ước mơ, cô ấy luyện tập mỗi ngày."],
      ["Đối lập chính xác với 不是……而是……", "不是 A，而是 B", "Cấu trúc này phủ định cách hiểu hoặc lựa chọn A rồi khẳng định điều đúng là B.", "成功不是偶然，而是长期准备的结果。", "Chénggōng bú shì ǒurán, ér shì chángqī zhǔnbèi de jiéguǒ.", "Thành công không phải ngẫu nhiên mà là kết quả của sự chuẩn bị lâu dài."]
    ]),
    questions: [
      ["cai", "多练习，___能慢慢进步。", "Duō liànxí, ___ néng mànmàn jìnbù.", ["才", "光", "到底"], "才", "才 nhấn mạnh kết quả chỉ có thể đến sau điều kiện hoặc nỗ lực."],
      ["weilai", "___实现梦想，他每天都在学习。", "___ shíxiàn mèngxiǎng, tā měitiān dōu zài xuéxí.", ["为了", "然而", "相反"], "为了", "为了 mở đầu mục đích của hành động."],
      ["budan", "成功___靠运气，___靠努力。", "Chénggōng ___ kào yùnqi, ___ kào nǔlì.", ["不是 / 而是", "即使 / 也", "由于 / 于是"], "不是 / 而是", "不是……而是…… sửa lại cách hiểu và nêu điều đúng."],
      ["mubiao", "“目标” nghĩa là gì?", "Mùbiāo", ["mục tiêu", "cơ hội", "ước mơ"], "mục tiêu", "目标 là điều muốn đạt được."],
      ["zhunbei", "“做好准备” nghĩa là gì?", "Zuò hǎo zhǔnbèi", ["chuẩn bị sẵn sàng", "thay đổi ước mơ", "nắm bắt cơ hội"], "chuẩn bị sẵn sàng", "准备 là chuẩn bị trước cho một việc."]
    ]
  },
  {
    title: "Thường thức cuộc sống", titleChinese: "生活常识", topic: "Những phép lịch sự và quy tắc thường ngày", theory: "131–138", workbook: "64–67",
    dialogue: [
      ["A", "在亚洲家庭吃饭，有哪些礼貌要注意？", "Zài Yàzhōu jiātíng chīfàn, yǒu nǎxiē lǐmào yào zhùyì?", "Khi ăn trong gia đình châu Á, cần chú ý những phép lịch sự nào?"],
      ["B", "比如不要用筷子敲碗，也不要大声说话。", "Bǐrú bú yào yòng kuàizi qiāo wǎn, yě bú yào dàshēng shuōhuà.", "Chẳng hạn đừng gõ bát bằng đũa và đừng nói quá to."],
      ["A", "那喝汤的时候呢？", "Nà hē tāng de shíhou ne?", "Vậy khi uống canh thì sao?"],
      ["B", "尽量不要发出声音，这样比较有礼貌。", "Jǐnliàng bú yào fāchū shēngyīn, zhèyàng bǐjiào yǒu lǐmào.", "Cố gắng đừng phát ra tiếng, như vậy lịch sự hơn."]
    ],
    words: words(16, [
      ["changshi", "常识", "chángshí", "danh từ", "thường thức, kiến thức phổ thông", "这是大家都知道的生活常识。", "Zhè shì dàjiā dōu zhīdào de shēnghuó chángshí.", "Đây là thường thức cuộc sống mà ai cũng biết."],
      ["limao", "礼貌", "lǐmào", "danh từ / tính từ", "phép lịch sự; lịch sự", "在公共场所要有礼貌。", "Zài gōnggòng chǎngsuǒ yào yǒu lǐmào.", "Ở nơi công cộng cần lịch sự."],
      ["kuaizi", "筷子", "kuàizi", "danh từ", "đũa", "请用筷子夹菜。", "Qǐng yòng kuàizi jiā cài.", "Xin dùng đũa gắp thức ăn."],
      ["jinzhi", "禁止", "jìnzhǐ", "động từ", "cấm", "这里禁止吸烟。", "Zhèli jìnzhǐ xīyān.", "Ở đây cấm hút thuốc."],
      ["zhuyi", "注意", "zhùyì", "động từ", "chú ý", "过马路时要注意安全。", "Guò mǎlù shí yào zhùyì ānquán.", "Khi qua đường phải chú ý an toàn."],
      ["fasheng", "发出", "fāchū", "động từ", "phát ra", "不要发出太大的声音。", "Bú yào fāchū tài dà de shēngyīn.", "Đừng phát ra âm thanh quá lớn."]
    ]),
    grammar: grammar([
      ["Ôn tập 一天比一天", "一天比一天 + tính từ", "Cấu trúc nêu sự thay đổi tăng dần theo từng ngày; dùng để mô tả quá trình tiến triển.", "天气一天比一天暖和。", "Tiānqì yì tiān bǐ yì tiān nuǎnhuo.", "Thời tiết ngày càng ấm hơn."],
      ["Nêu tình huống với 在……的时候", "在 + thời điểm / hành động + 的时候", "Cụm này giới thiệu thời điểm mà một hành động hoặc quy tắc có hiệu lực.", "在别人家吃饭的时候，要注意礼貌。", "Zài biérén jiā chīfàn de shíhou, yào zhùyì lǐmào.", "Khi ăn ở nhà người khác cần chú ý phép lịch sự."],
      ["Đưa ví dụ với 比如", "比如 + ví dụ", "比如 dùng để đưa ra một hoặc vài ví dụ cụ thể cho ý vừa nêu.", "生活中有很多小礼貌，比如进门先敲门。", "Shēnghuó zhōng yǒu hěn duō xiǎo lǐmào, bǐrú jìnmén xiān qiāo mén.", "Trong cuộc sống có nhiều phép lịch sự nhỏ, chẳng hạn gõ cửa trước khi vào."]
    ]),
    questions: [
      ["yitian", "孩子的身体___比___健康。", "Háizi de shēntǐ ___ bǐ ___ jiànkāng.", ["一天 / 一天", "一边 / 一边", "一会儿 / 一会儿"], "一天 / 一天", "一天比一天 diễn tả sự thay đổi tăng dần qua từng ngày."],
      ["changshi", "“生活常识” nghĩa là gì?", "Shēnghuó chángshí", ["thường thức cuộc sống", "quy tắc công ty", "nghiên cứu khoa học"], "thường thức cuộc sống", "常识 là kiến thức phổ thông, cơ bản."],
      ["limao", "“有礼貌” nghĩa là gì?", "Yǒu lǐmào", ["lịch sự", "ồn ào", "cấm đoán"], "lịch sự", "礼貌 là phép lịch sự."],
      ["biju", "“比如” dùng để làm gì?", "Bǐrú", ["đưa ví dụ", "đưa kết luận", "nêu nguyên nhân"], "đưa ví dụ", "比如 giới thiệu ví dụ cụ thể."],
      ["jinzhi", "Biển báo 禁止停车 có nghĩa là gì?", "Jìnzhǐ tíngchē", ["cấm đỗ xe", "có thể đỗ xe", "chú ý đường trơn"], "cấm đỗ xe", "禁止 mang nghĩa cấm; 停车 là đỗ xe."]
    ]
  },
  {
    title: "Thưởng thức nghệ thuật", titleChinese: "艺术欣赏", topic: "Nói về các loại hình nghệ thuật và trải nghiệm thưởng thức", theory: "139–146", workbook: "68–71",
    dialogue: [
      ["A", "你最喜欢欣赏什么艺术？", "Nǐ zuì xǐhuan xīnshǎng shénme yìshù?", "Bạn thích thưởng thức loại hình nghệ thuật nào nhất?"],
      ["B", "我喜欢看戏剧，也喜欢听现场音乐。", "Wǒ xǐhuan kàn xìjù, yě xǐhuan tīng xiànchǎng yīnyuè.", "Mình thích xem kịch và nghe nhạc biểu diễn trực tiếp."],
      ["A", "你对舞蹈感兴趣吗？", "Nǐ duì wǔdǎo gǎn xìngqù ma?", "Bạn có hứng thú với múa không?"],
      ["B", "偶尔也看，艺术能让生活更丰富。", "Ǒu'ěr yě kàn, yìshù néng ràng shēnghuó gèng fēngfù.", "Thỉnh thoảng mình cũng xem; nghệ thuật làm cuộc sống phong phú hơn."]
    ],
    words: words(17, [
      ["yishu", "艺术", "yìshù", "danh từ", "nghệ thuật", "艺术让人看到不同的世界。", "Yìshù ràng rén kàndào bùtóng de shìjiè.", "Nghệ thuật giúp người ta nhìn thấy những thế giới khác nhau."],
      ["xinshang", "欣赏", "xīnshǎng", "động từ", "thưởng thức, đánh giá cao", "我很欣赏这位画家的作品。", "Wǒ hěn xīnshǎng zhè wèi huàjiā de zuòpǐn.", "Tôi rất thưởng thức tác phẩm của họa sĩ này."],
      ["huahua", "绘画", "huìhuà", "danh từ / động từ", "hội họa; vẽ tranh", "她从小喜欢绘画。", "Tā cóngxiǎo xǐhuan huìhuà.", "Cô ấy thích hội họa từ nhỏ."],
      ["diaosu", "雕塑", "diāosù", "danh từ", "điêu khắc", "广场上有一座新的雕塑。", "Guǎngchǎng shàng yǒu yí zuò xīn de diāosù.", "Trên quảng trường có một tác phẩm điêu khắc mới."],
      ["xiju", "戏剧", "xìjù", "danh từ", "kịch, sân khấu", "这部戏剧很受年轻人欢迎。", "Zhè bù xìjù hěn shòu niánqīng rén huānyíng.", "Vở kịch này được giới trẻ yêu thích."],
      ["wudao", "舞蹈", "wǔdǎo", "danh từ", "múa, khiêu vũ", "舞蹈演员正在排练。", "Wǔdǎo yǎnyuán zhèngzài páiliàn.", "Vũ công đang tập dượt."]
    ]),
    grammar: grammar([
      ["Ôn tập 无论……都……", "无论 + lựa chọn / tình huống，都 + kết quả", "Cấu trúc nói kết quả không thay đổi dù điều kiện hoặc lựa chọn nào xảy ra.", "无论你喜欢哪种艺术，都可以去体验。", "Wúlùn nǐ xǐhuan nǎ zhǒng yìshù, dōu kěyǐ qù tǐyàn.", "Dù bạn thích loại hình nghệ thuật nào, bạn cũng có thể trải nghiệm."],
      ["Ôn tập 不得不", "不得不 + động từ", "不得不 nói rằng người nói buộc phải làm điều gì đó vì hoàn cảnh.", "演出开始了，我们不得不先进去。", "Yǎnchū kāishǐ le, wǒmen bùdébù xiān jìnqù.", "Buổi diễn bắt đầu rồi, chúng tôi buộc phải vào trước."],
      ["Ôn tập 不但……而且……", "不但 + ý 1，而且 + ý 2", "Dùng để bổ sung ý thứ hai có mức độ hoặc giá trị tăng tiến so với ý thứ nhất.", "这场演出不但精彩，而且很有意思。", "Zhè chǎng yǎnchū búdàn jīngcǎi, érqiě hěn yǒuyìsi.", "Buổi diễn này không những đặc sắc mà còn rất thú vị."],
      ["Ôn tập 对……感兴趣", "对 + đối tượng + 感兴趣", "Dùng để nói một người có hứng thú với lĩnh vực, hoạt động hoặc sự vật nào.", "我对中国戏剧很感兴趣。", "Wǒ duì Zhōngguó xìjù hěn gǎn xìngqù.", "Tôi rất hứng thú với kịch Trung Quốc."],
      ["Ôn tập tần suất 偶尔", "偶尔 + động từ", "偶尔 diễn tả việc đôi khi xảy ra; phần ôn tập của bài dùng lại từ này trong ngữ cảnh thưởng thức nghệ thuật.", "她偶尔也在家唱两句。", "Tā ǒu'ěr yě zài jiā chàng liǎng jù.", "Thỉnh thoảng cô ấy cũng hát vài câu ở nhà."],
      ["Ôn tập giới từ 由", "由 + người / đơn vị + động từ", "由 nêu người hoặc đơn vị thực hiện, phụ trách hay tổ chức một hoạt động.", "这次演出由学校举办。", "Zhè cì yǎnchū yóu xuéxiào jǔbàn.", "Buổi diễn lần này do nhà trường tổ chức."]
    ]),
    questions: [
      ["wulun", "___你选哪一种，都可以来试试。", "___ nǐ xuǎn nǎ yì zhǒng, dōu kěyǐ lái shìshi.", ["无论", "同时", "光"], "无论", "无论……都…… diễn tả kết quả không đổi giữa các lựa chọn."],
      ["budebu", "演出快开始了，我们___进去。", "Yǎnchū kuài kāishǐ le, wǒmen ___ jìnqù.", ["不得不", "偶尔", "相反"], "不得不", "不得不 nói người nói buộc phải làm việc đó."],
      ["ganxingqu", "“对绘画感兴趣” nghĩa là gì?", "Duì huìhuà gǎn xìngqù", ["hứng thú với hội họa", "không hiểu hội họa", "đang vẽ tranh"], "hứng thú với hội họa", "对……感兴趣 nêu điều một người quan tâm."],
      ["yishu", "“雕塑” thuộc lĩnh vực nào?", "Diāosù", ["điêu khắc", "âm nhạc", "múa"], "điêu khắc", "雕塑 là tác phẩm nghệ thuật tạo hình ba chiều."],
      ["xinshang", "“欣赏艺术” nghĩa là gì?", "Xīnshǎng yìshù", ["thưởng thức nghệ thuật", "tổ chức triển lãm", "học lịch sử"], "thưởng thức nghệ thuật", "欣赏 nghĩa là thưởng thức hoặc đánh giá cao."]
    ]
  },
  {
    title: "Quy tắc ứng xử", titleChinese: "行为规则", topic: "Tôn trọng quy tắc chung và cách cư xử nơi công cộng", theory: "147–154", workbook: "72–75",
    dialogue: [
      ["A", "在公共场所，你最不能接受什么行为？", "Zài gōnggòng chǎngsuǒ, nǐ zuì bù néng jiēshòu shénme xíngwéi?", "Ở nơi công cộng, bạn khó chấp nhận hành vi nào nhất?"],
      ["B", "我受不了有人随地扔垃圾。", "Wǒ shòubuliǎo yǒu rén suídì rēng lājī.", "Mình không chịu được việc có người vứt rác bừa bãi."],
      ["A", "那大家究竟应该怎么做？", "Nà dàjiā jiūjìng yīnggāi zěnme zuò?", "Vậy rốt cuộc mọi người nên làm thế nào?"],
      ["B", "遵守规则，也要尊重周围的人。", "Zūnshǒu guīzé, yě yào zūnzhòng zhōuwéi de rén.", "Hãy tuân thủ quy tắc và tôn trọng những người xung quanh."]
    ],
    words: words(18, [
      ["xingwei", "行为", "xíngwéi", "danh từ", "hành vi", "这种行为会影响别人。", "Zhè zhǒng xíngwéi huì yǐngxiǎng biérén.", "Hành vi này sẽ ảnh hưởng đến người khác."],
      ["guize", "规则", "guīzé", "danh từ", "quy tắc", "每个人都应该遵守规则。", "Měi ge rén dōu yīnggāi zūnshǒu guīzé.", "Mọi người đều nên tuân thủ quy tắc."],
      ["gonggong", "公共", "gōnggòng", "tính từ", "công cộng", "请保持公共场所的安静。", "Qǐng bǎochí gōnggòng chǎngsuǒ de ānjìng.", "Xin giữ yên tĩnh ở nơi công cộng."],
      ["zunzhong", "尊重", "zūnzhòng", "động từ", "tôn trọng", "我们要尊重不同的意见。", "Wǒmen yào zūnzhòng bùtóng de yìjiàn.", "Chúng ta cần tôn trọng ý kiến khác nhau."],
      ["jiujing", "究竟", "jiūjìng", "phó từ", "rốt cuộc, thực ra", "你究竟想去哪儿？", "Nǐ jiūjìng xiǎng qù nǎr?", "Rốt cuộc bạn muốn đi đâu?"],
      ["shoubuliao", "受不了", "shòubuliǎo", "động từ", "không chịu nổi", "我受不了这么大的声音。", "Wǒ shòubuliǎo zhème dà de shēngyīn.", "Tôi không chịu nổi âm thanh lớn như vậy."]
    ]),
    grammar: grammar([
      ["Nhấn mạnh câu hỏi với 究竟", "究竟 + từ nghi vấn / mệnh đề hỏi", "究竟 nhấn mạnh mong muốn biết câu trả lời chính xác; thường dịch là rốt cuộc.", "他们究竟什么时候到？", "Tāmen jiūjìng shénme shíhou dào?", "Rốt cuộc khi nào họ đến?"],
      ["Bổ ngữ khả năng với 受不了", "受 + tân ngữ / tình huống + 不了", "受不了 diễn tả không thể chịu đựng một tác động hoặc tình huống.", "我受不了连续几天不睡觉。", "Wǒ shòubuliǎo liánxù jǐ tiān bú shuìjiào.", "Tôi không chịu nổi việc mấy ngày liền không ngủ."],
      ["Kết hợp hành động với 受不了", "受不了 + danh từ / động từ cụm", "Sau 受不了 có thể là sự vật gây khó chịu hoặc hành động mà người nói không thể tiếp tục chịu đựng.", "他受不了别人不守规则。", "Tā shòubuliǎo biérén bù shǒu guīzé.", "Anh ấy không chịu nổi việc người khác không tuân thủ quy tắc."]
    ]),
    questions: [
      ["jiujing", "你___要等多久？", "Nǐ ___ yào děng duō jiǔ?", ["究竟", "反而", "随着"], "究竟", "究竟 nhấn mạnh câu hỏi muốn biết câu trả lời rõ ràng."],
      ["shoubuliao", "我___每天晚上都听到这么大的声音。", "Wǒ ___ měitiān wǎnshang dōu tīngdào zhème dà de shēngyīn.", ["受不了", "究竟", "光"], "受不了", "受不了 nghĩa là không thể chịu đựng."],
      ["guize", "“遵守规则” nghĩa là gì?", "Zūnshǒu guīzé", ["tuân thủ quy tắc", "đưa ra ý kiến", "phát ra âm thanh"], "tuân thủ quy tắc", "遵守 là tuân thủ; 规则 là quy tắc."],
      ["public", "“公共场所” là gì?", "Gōnggòng chǎngsuǒ", ["nơi công cộng", "phòng riêng", "văn phòng"], "nơi công cộng", "公共 nghĩa là công cộng; 场所 là địa điểm."],
      ["zunzhong", "“尊重别人” nghĩa là gì?", "Zūnzhòng biérén", ["tôn trọng người khác", "chỉ trích người khác", "tránh gặp người khác"], "tôn trọng người khác", "尊重 nghĩa là tôn trọng."]
    ]
  },
  {
    title: "Kỷ niệm thời học sinh", titleChinese: "回忆学生时代", topic: "Nhớ về trường cũ, thầy cô và tình bạn", theory: "155–162", workbook: "76–79",
    dialogue: [
      ["A", "毕业以后，你还常常回母校吗？", "Bìyè yǐhòu, nǐ hái chángcháng huí mǔxiào ma?", "Sau khi tốt nghiệp, bạn còn thường về trường cũ không?"],
      ["B", "偶尔回去看看老师和同学。", "Ǒu'ěr huíqù kànkan lǎoshī hé tóngxué.", "Thỉnh thoảng mình về thăm thầy cô và bạn học."],
      ["A", "你最怀念学生时代的什么？", "Nǐ zuì huáiniàn xuésheng shídài de shénme?", "Bạn nhớ nhất điều gì của thời học sinh?"],
      ["B", "我怀念校园里的生活，还有大家一起努力的日子。", "Wǒ huáiniàn xiàoyuán lǐ de shēnghuó, háiyǒu dàjiā yìqǐ nǔlì de rìzi.", "Mình nhớ cuộc sống trong trường và những ngày mọi người cùng cố gắng."]
    ],
    words: words(19, [
      ["huiyi", "回忆", "huíyì", "động từ / danh từ", "hồi tưởng, kỷ niệm", "这张照片让我想起很多回忆。", "Zhè zhāng zhàopiàn ràng wǒ xiǎngqǐ hěn duō huíyì.", "Bức ảnh này khiến tôi nhớ lại nhiều kỷ niệm."],
      ["xuesheng", "学生", "xuésheng", "danh từ", "học sinh, sinh viên", "学生时代有很多快乐的回忆。", "Xuésheng shídài yǒu hěn duō kuàilè de huíyì.", "Thời học sinh có nhiều kỷ niệm vui."],
      ["muxiao", "母校", "mǔxiào", "danh từ", "trường cũ, trường alma mater", "毕业十年后，他回母校看老师。", "Bìyè shí nián hòu, tā huí mǔxiào kàn lǎoshī.", "Mười năm sau khi tốt nghiệp, anh ấy về trường cũ thăm thầy cô."],
      ["xiaoyuan", "校园", "xiàoyuán", "danh từ", "khuôn viên trường", "校园里种了很多树。", "Xiàoyuán lǐ zhòng le hěn duō shù.", "Trong khuôn viên trường trồng nhiều cây."],
      ["liuyan", "留言", "liúyán", "động từ / danh từ", "để lại lời nhắn", "同学们在纪念册上留言。", "Tóngxuémen zài jìniàncè shàng liúyán.", "Các bạn để lại lời nhắn trong sổ lưu niệm."],
      ["zhidao", "直到", "zhídào", "giới từ / liên từ", "cho đến khi", "直到现在，我还记得那位老师。", "Zhídào xiànzài, wǒ hái jìde nà wèi lǎoshī.", "Đến tận bây giờ, tôi vẫn nhớ người giáo viên ấy."]
    ]),
    grammar: grammar([
      ["Cách dùng văn viết của 之", "Danh từ + 之 + danh từ", "之 là yếu tố nối mang sắc thái trang trọng hoặc văn viết, thường tương đương 的 trong cụm sở hữu hay quan hệ.", "这是我学生时代的回忆。", "Zhè shì wǒ xuésheng shídài de huíyì.", "Đây là kỷ niệm thời học sinh của tôi."],
      ["Ôn tập cấu trúc với 之", "A 之 B", "Khi gặp 之 trong văn bản, hãy xác định hai thành tố được nối; trong khẩu ngữ hiện đại thường có thể diễn đạt lại bằng 的.", "求学之路需要努力。", "Qiúxué zhī lù xūyào nǔlì.", "Con đường học tập cần sự nỗ lực."],
      ["Nêu mốc thời gian với 直到", "直到 + thời điểm / sự kiện", "直到 nhấn mạnh khoảng thời gian kéo dài tới một mốc cụ thể.", "直到毕业那天，我才明白老师的话。", "Zhídào bìyè nà tiān, wǒ cái míngbai lǎoshī de huà.", "Đến ngày tốt nghiệp tôi mới hiểu lời thầy cô."]
    ]),
    questions: [
      ["zhi", "这是求学___路。", "Zhè shì qiúxué ___ lù.", ["之", "倒", "而"], "之", "之 là yếu tố nối có sắc thái trang trọng/văn viết."],
      ["until", "___今天，我还记得那次旅行。", "___ jīntiān, wǒ hái jìde nà cì lǚxíng.", ["直到", "无论", "于是"], "直到", "直到 đưa ra mốc mà khoảng thời gian kéo dài tới."],
      ["muxiao", "“母校” nghĩa là gì?", "Mǔxiào", ["trường cũ của mình", "trường mầm non", "phòng học"], "trường cũ của mình", "母校 là trường một người từng theo học."],
      ["liuyan", "“在纪念册上留言” nghĩa là gì?", "Zài jìniàncè shàng liúyán", ["để lại lời nhắn trong sổ lưu niệm", "đọc sách ở thư viện", "viết bài thi"], "để lại lời nhắn trong sổ lưu niệm", "留言 là để lại lời nhắn."],
      ["zhi-use", "Trong văn nói, 之 thường có thể tương đương với từ nào?", "Zhī", ["的", "吗", "了"], "的", "之 có thể thay 的 trong một số cụm trang trọng hoặc văn viết."]
    ]
  },
  {
    title: "Cố gắng hết sức", titleChinese: "尽力而为", topic: "Kiên trì, cân bằng nhiều mặt và làm tốt điều mình có thể", theory: "163–170", workbook: "80–83",
    dialogue: [
      ["A", "你同时准备考试和工作，会不会太累？", "Nǐ tóngshí zhǔnbèi kǎoshì hé gōngzuò, huì bú huì tài lèi?", "Bạn vừa chuẩn bị thi vừa làm việc, có mệt quá không?"],
      ["B", "有时候会累，不过我会尽力而为。", "Yǒu shíhou huì lèi, búguò wǒ huì jìnlì ér wéi.", "Đôi lúc có mệt, nhưng mình sẽ cố gắng hết sức."],
      ["A", "你打算怎么安排时间？", "Nǐ dǎsuàn zěnme ānpái shíjiān?", "Bạn định sắp xếp thời gian thế nào?"],
      ["B", "一方面要保证休息，另一方面也要坚持学习。", "Yì fāngmiàn yào bǎozhèng xiūxi, lìng yì fāngmiàn yě yào jiānchí xuéxí.", "Một mặt phải đảm bảo nghỉ ngơi, mặt khác cũng phải kiên trì học tập."]
    ],
    words: words(20, [
      ["jǐnli", "尽力", "jìnlì", "động từ", "cố hết sức", "我会尽力完成这项任务。", "Wǒ huì jìnlì wánchéng zhè xiàng rènwu.", "Tôi sẽ cố hết sức hoàn thành nhiệm vụ này."],
      ["érwei", "而为", "ér wéi", "cụm từ", "mà làm; trong 尽力而为: làm hết sức", "遇到困难时，我们要尽力而为。", "Yùdào kùnnan shí, wǒmen yào jìnlì ér wéi.", "Khi gặp khó khăn, chúng ta cần cố gắng hết sức."],
      ["jianchi", "坚持", "jiānchí", "động từ", "kiên trì", "她坚持每天读书。", "Tā jiānchí měitiān dúshū.", "Cô ấy kiên trì đọc sách mỗi ngày."],
      ["fangmian", "方面", "fāngmiàn", "danh từ", "phương diện, mặt", "这件事可以从两个方面考虑。", "Zhè jiàn shì kěyǐ cóng liǎng ge fāngmiàn kǎolǜ.", "Có thể xem xét việc này từ hai phương diện."],
      ["baozheng", "保证", "bǎozhèng", "động từ", "đảm bảo", "请保证每天有足够的睡眠。", "Qǐng bǎozhèng měitiān yǒu zúgòu de shuìmián.", "Hãy đảm bảo mỗi ngày ngủ đủ giấc."],
      ["daozhi", "导致", "dǎozhì", "động từ", "dẫn đến", "休息太少会导致注意力下降。", "Xiūxi tài shǎo huì dǎozhì zhùyìlì xiàjiàng.", "Nghỉ ngơi quá ít sẽ dẫn đến giảm tập trung."]
    ]),
    grammar: grammar([
      ["Diễn tả kết quả bất ngờ với 倒", "Chủ ngữ + 倒 + vị ngữ", "倒 có thể thể hiện kết quả hoặc tình huống trái với điều người nghe dự đoán; sắc thái phụ thuộc ngữ cảnh.", "这道题看起来难，做起来倒很简单。", "Zhè dào tí kàn qǐlái nán, zuò qǐlái dào hěn jiǎndān.", "Câu này nhìn thì khó, làm rồi lại khá đơn giản."],
      ["Chia hai phương diện với 一方面……另一方面……", "一方面 + ý 1，另一方面 + ý 2", "Dùng để lần lượt nêu hai khía cạnh của cùng một vấn đề; hai vế có thể bổ sung hoặc tạo thế cân bằng.", "一方面要努力，另一方面也要注意休息。", "Yì fāngmiàn yào nǔlì, lìng yì fāngmiàn yě yào zhùyì xiūxi.", "Một mặt phải nỗ lực, mặt khác cũng cần chú ý nghỉ ngơi."],
      ["Ôn tập cấu trúc kết hợp hai ý", "一方面……，另一方面……", "Khi dùng trong lập luận, nên giữ hai vế song song về cấu trúc để người nghe dễ theo dõi.", "一方面节约时间，另一方面提高效率。", "Yì fāngmiàn jiéyuē shíjiān, lìng yì fāngmiàn tígāo xiàolǜ.", "Một mặt tiết kiệm thời gian, mặt khác nâng cao hiệu quả."]
    ]),
    questions: [
      ["dao", "这件衣服看起来普通，穿起来___很舒服。", "Zhè jiàn yīfu kàn qǐlái pǔtōng, chuān qǐlái ___ hěn shūfu.", ["倒", "尽力", "由于"], "倒", "倒 nêu kết quả hơi trái với điều người nghe có thể nghĩ."],
      ["fangmian", "___要做好准备，___也要保持信心。", "___ yào zuò hǎo zhǔnbèi, ___ yě yào bǎochí xìnxīn.", ["一方面 / 另一方面", "不是 / 而是", "由于 / 于是"], "一方面 / 另一方面", "Cặp từ lần lượt nêu hai phương diện."],
      ["jinli", "“尽力而为” nghĩa là gì?", "Jìnlì ér wéi", ["cố gắng hết sức", "thay đổi phương hướng", "đưa ra kết luận"], "cố gắng hết sức", "尽力而为 nghĩa là làm hết sức mình."],
      ["fangmian", "“方面” nghĩa là gì?", "Fāngmiàn", ["phương diện", "kết quả", "nhiệm vụ"], "phương diện", "方面 là một mặt hoặc khía cạnh của vấn đề."],
      ["daozhi", "“休息太少会导致注意力下降” nghĩa là gì?", "Xiūxi tài shǎo huì dǎozhì zhùyìlì xiàjiàng", ["Nghỉ quá ít sẽ khiến sự tập trung giảm", "Ngủ nhiều làm tăng tập trung", "Công việc dẫn đến nghỉ ngơi"], "Nghỉ quá ít sẽ khiến sự tập trung giảm", "导致 giới thiệu hậu quả do nguyên nhân trước đó gây ra."]
    ]
  }
];

export const lessonContentsVolume3: LessonContent[] = lessonRows.map((row, index) => {
  const bookNumber = index + 1;
  return {
    id: "emotional-chinese-3-" + String(bookNumber).padStart(2, "0"),
    bookId: "volume-3",
    bookNumber,
    number: 50 + bookNumber,
    theoryPageRange: row.theory,
    workbookPageRange: row.workbook,
    title: row.title,
    titleChinese: row.titleChinese,
    topic: row.topic,
    objectives: [
      "Dùng từ vựng theo chủ đề “" + row.topic + "”.",
      "Nhận biết và vận dụng: " + row.grammar.map((point) => point.title).slice(0, 2).join("; ") + ".",
      "Luyện đọc, nghe, nhập pinyin và sắp xếp từ thành câu."
    ],
    dialogue: row.dialogue.map(([speaker, hanzi, pinyin, meaning]) => ({ speaker, hanzi, pinyin, meaning })),
    vocabulary: row.words,
    grammar: row.grammar,
    questions: row.questions.map(([slug, prompt, pinyin, options, answer, feedback]) => q(bookNumber, slug, prompt, pinyin, options, answer, feedback))
  };
});
