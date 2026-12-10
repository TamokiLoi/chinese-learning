import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";

type WordRow = [
  slug: string,
  hanzi: string,
  pinyin: string,
  partOfSpeech: string,
  meaning: string,
  example: string,
  examplePinyin: string,
  exampleMeaning: string
];

type GrammarRow = [
  title: string,
  pattern: string,
  explanation: string,
  example: string,
  examplePinyin: string,
  exampleMeaning: string
];

const words = (lesson: number, rows: WordRow[]): VocabularyItem[] => rows.map(([slug, hanzi, pinyin, partOfSpeech, meaning, example, examplePinyin, exampleMeaning]) => ({
  id: `ec2-lesson${lesson}-${slug}`, hanzi, pinyin, partOfSpeech, meaning, example, examplePinyin, exampleMeaning
}));

const grammar = (rows: GrammarRow[]): GrammarPoint[] => rows.map(([title, pattern, explanation, example, examplePinyin, exampleMeaning]) => ({
  title, pattern, explanation, example, examplePinyin, exampleMeaning
}));

const q = (lesson: number, slug: string, prompt: string, pinyin: string, options: string[], answer: string, feedback: string): QuizQuestion => ({
  id: `ec2-lesson${lesson}-${slug}`, prompt, pinyin, options, answer, feedback
});

export const lessonContentsVolume2Part1: LessonContent[] = [
  {
    id: "emotional-chinese-2-01", bookId: "volume-2", bookNumber: 1, number: 26,
    theoryPageRange: "1–9", workbookPageRange: "3–6",
    title: "Bạn gần đây thế nào?", titleChinese: "你最近怎么样了？", topic: "Hỏi thăm bạn cũ và kể về những thay đổi gần đây",
    objectives: [
      "Hỏi thăm và kể ngắn gọn về thay đổi trong công việc, cuộc sống.",
      "Dùng 越来越 để nói một tình hình tăng dần theo thời gian.",
      "Nhấn mạnh mức độ cao với 多么……啊 và sự chắc chắn với 一定."
    ],
    dialogue: [
      { speaker: "A", hanzi: "好久不见！你最近怎么样？", pinyin: "Hǎojiǔ bú jiàn! Nǐ zuìjìn zěnmeyàng?", meaning: "Lâu rồi không gặp! Dạo này bạn thế nào?" },
      { speaker: "B", hanzi: "我一切都好，工作越来越忙了。", pinyin: "Wǒ yíqiè dōu hǎo, gōngzuò yuèláiyuè máng le.", meaning: "Mọi thứ đều ổn, công việc ngày càng bận." },
      { speaker: "A", hanzi: "你在新公司一定有很多机会吧？", pinyin: "Nǐ zài xīn gōngsī yídìng yǒu hěn duō jīhuì ba?", meaning: "Ở công ty mới chắc hẳn bạn có nhiều cơ hội nhỉ?" },
      { speaker: "B", hanzi: "是啊，同事都很好，我多么开心啊！", pinyin: "Shì a, tóngshì dōu hěn hǎo, wǒ duōme kāixīn a!", meaning: "Ừ, đồng nghiệp đều rất tốt, mình vui biết bao!" }
    ],
    vocabulary: words(1, [
      ["ban", "班", "bān", "danh từ", "lớp", "我妹妹在三班。", "Wǒ mèimei zài sān bān.", "Em gái tôi học lớp ba."],
      ["chabuduo", "差不多", "chàbuduō", "phó từ", "gần như; xấp xỉ", "我们差不多十年没见了。", "Wǒmen chàbuduō shí nián méi jiàn le.", "Chúng tôi gần mười năm chưa gặp."],
      ["tongxue", "同学", "tóngxué", "danh từ", "bạn học", "我和小林是大学同学。", "Wǒ hé Xiǎolín shì dàxué tóngxué.", "Tôi và Tiểu Lâm là bạn học đại học."],
      ["bianhua", "变化", "biànhuà", "danh từ / động từ", "sự thay đổi; thay đổi", "这几年城市变化很大。", "Zhè jǐ nián chéngshì biànhuà hěn dà.", "Mấy năm nay thành phố thay đổi rất nhiều."],
      ["zuijin", "最近", "zuìjìn", "danh từ chỉ thời gian", "gần đây", "最近我常常加班。", "Zuìjìn wǒ chángcháng jiābān.", "Gần đây tôi thường xuyên tăng ca."],
      ["yiqie", "一切", "yíqiè", "đại từ", "tất cả; mọi thứ", "搬家以后，一切都很顺利。", "Bānjiā yǐhòu, yíqiè dōu hěn shùnlì.", "Sau khi chuyển nhà, mọi việc đều thuận lợi."],
      ["yuelaiyue", "越来越", "yuèláiyuè", "phó từ", "ngày càng", "天气越来越暖和了。", "Tiānqì yuèláiyuè nuǎnhuo le.", "Thời tiết ngày càng ấm lên."],
      ["duome", "多么……啊", "duōme……a", "cấu trúc cảm thán", "biết bao; thật là", "这儿的风景多么美啊！", "Zhèr de fēngjǐng duōme měi a!", "Phong cảnh ở đây đẹp biết bao!"],
      ["gongjin", "公斤", "gōngjīn", "lượng từ", "kilôgam", "这个箱子有十公斤。", "Zhège xiāngzi yǒu shí gōngjīn.", "Va-li này nặng mười kilôgam."],
      ["shou", "瘦", "shòu", "tính từ", "gầy", "他最近瘦了一点儿。", "Tā zuìjìn shòu le yìdiǎnr.", "Gần đây anh ấy gầy đi một chút."]
    ]),
    grammar: grammar([
      ["Mức độ tăng dần với 越来越", "越来越 + tính từ / động từ tâm lý", "Diễn tả mức độ thay đổi tăng dần theo thời gian, thường dịch là ‘ngày càng…’. 越来越 đứng trước vị ngữ.", "汉语越来越有意思了。", "Hànyǔ yuèláiyuè yǒuyìsi le.", "Tiếng Trung ngày càng thú vị."],
      ["Cảm thán với 多么……啊", "多么 + tính từ / động từ tâm lý + 啊", "Nhấn mạnh mức độ cao và cảm xúc của người nói; thường dịch là ‘…biết bao’ hoặc ‘thật là…’. ", "你多么努力啊！", "Nǐ duōme nǔlì a!", "Bạn chăm chỉ biết bao!"],
      ["Sự chắc chắn với 一定", "一定 + động từ / tính từ", "一定 thể hiện sự chắc chắn hoặc quyết tâm, thường dịch là ‘nhất định’, ‘chắc chắn’.", "我一定会给你打电话。", "Wǒ yídìng huì gěi nǐ dǎ diànhuà.", "Tôi nhất định sẽ gọi điện cho bạn."],
      ["好不容易 và 好容易", "好不容易 / 好容易 + động từ", "Cả hai cụm có thể nói việc đạt được điều gì đó không dễ dàng; 好不容易 thường nhấn mạnh đã trải qua nhiều khó khăn.", "我们好不容易才找到这家店。", "Wǒmen hǎo bù róngyì cái zhǎodào zhè jiā diàn.", "Chúng tôi khó khăn lắm mới tìm được cửa hàng này."]
    ]),
    questions: [
      q(1, "trend", "天气 ___ 冷了。", "Tiānqì ___ lěng le.", ["越来越", "一定", "差不多"], "越来越", "越来越 đặt trước tính từ để diễn tả thời tiết ngày càng lạnh."),
      q(1, "exclamation", "这儿多 ___ 美啊！", "Zhèr duō ___ měi a!", ["么", "近", "切"], "么", "Cấu trúc cảm thán là 多么 + tính từ + 啊."),
      q(1, "certainty", "我 ___ 来参加你的生日会。", "Wǒ ___ lái cānjiā nǐ de shēngrìhuì.", ["一定", "瘦", "差不多"], "一定", "一定 cho biết người nói chắc chắn sẽ đến."),
      q(1, "recent", "“最近” có nghĩa là gì?", "Zuìjìn", ["gần đây", "bạn học", "kilôgam"], "gần đây", "最近 là từ chỉ thời gian, nghĩa là ‘gần đây’."),
      q(1, "hardly", "我们 ___ 找到了座位。 (Chúng tôi khó khăn lắm mới tìm được chỗ ngồi.)", "Wǒmen ___ zhǎodào le zuòwèi.", ["好不容易", "越来越", "一切"], "好不容易", "好不容易 nhấn mạnh rằng việc tìm thấy chỗ ngồi không dễ dàng.")
    ]
  },
  {
    id: "emotional-chinese-2-02", bookId: "volume-2", bookNumber: 2, number: 27,
    theoryPageRange: "10–19", workbookPageRange: "7–10",
    title: "Tôi đến xem nhà", titleChinese: "我是来看房子的", topic: "Xem nhà, hỏi tiện nghi và điều kiện thuê",
    objectives: [
      "Hỏi và mô tả các phòng, tiện nghi trong một căn nhà.",
      "Liên kết hai ý tăng tiến bằng 不但……而且…….",
      "Nêu điều kiện với 如果……就…… và dùng bổ ngữ xu hướng kép."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你好，你是来看房子的吗？", pinyin: "Nǐ hǎo, nǐ shì lái kàn fángzi de ma?", meaning: "Xin chào, bạn đến xem nhà phải không?" },
      { speaker: "B", hanzi: "是的，我想看看客厅和卧室。", pinyin: "Shì de, wǒ xiǎng kànkan kètīng hé wòshì.", meaning: "Đúng vậy, tôi muốn xem phòng khách và phòng ngủ." },
      { speaker: "A", hanzi: "房子不但干净，而且离地铁很近。", pinyin: "Fángzi búdàn gānjìng, érqiě lí dìtiě hěn jìn.", meaning: "Căn nhà không những sạch mà còn gần tàu điện ngầm." },
      { speaker: "B", hanzi: "如果租金合适，我就决定租下来。", pinyin: "Rúguǒ zūjīn héshì, wǒ jiù juédìng zū xiàlái.", meaning: "Nếu tiền thuê hợp lý, tôi sẽ quyết định thuê." }
    ],
    vocabulary: words(2, [
      ["shushu", "叔叔", "shūshu", "danh từ", "chú; bác trai", "我叔叔住在这附近。", "Wǒ shūshu zhù zài zhè fùjìn.", "Chú tôi sống gần đây."],
      ["xiansheng", "先生", "xiānsheng", "danh từ", "ông; ngài", "王先生想租这套房子。", "Wáng xiānsheng xiǎng zū zhè tào fángzi.", "Ông Vương muốn thuê căn nhà này."],
      ["budan-erqie", "不但……而且……", "búdàn……érqiě……", "liên từ", "không những……mà còn……", "房间不但大，而且很亮。", "Fángjiān búdàn dà, érqiě hěn liàng.", "Căn phòng không những rộng mà còn sáng."],
      ["bingxiang", "冰箱", "bīngxiāng", "danh từ", "tủ lạnh", "厨房里有一台冰箱。", "Chúfáng lǐ yǒu yì tái bīngxiāng.", "Trong bếp có một chiếc tủ lạnh."],
      ["keting", "客厅", "kètīng", "danh từ", "phòng khách", "客厅里有一张沙发。", "Kètīng lǐ yǒu yì zhāng shāfā.", "Trong phòng khách có một chiếc ghế sofa."],
      ["xishoujian", "洗手间", "xǐshǒujiān", "danh từ", "nhà vệ sinh", "洗手间在卧室旁边。", "Xǐshǒujiān zài wòshì pángbiān.", "Nhà vệ sinh ở cạnh phòng ngủ."],
      ["ganjing", "干净", "gānjìng", "tính từ", "sạch sẽ", "厨房每天都很干净。", "Chúfáng měitiān dōu hěn gānjìng.", "Nhà bếp ngày nào cũng sạch sẽ."],
      ["ruguo", "如果", "rúguǒ", "liên từ", "nếu", "如果你有时间，就来看房子吧。", "Rúguǒ nǐ yǒu shíjiān, jiù lái kàn fángzi ba.", "Nếu bạn có thời gian thì đến xem nhà nhé."],
      ["keren", "客人", "kèrén", "danh từ", "khách", "周末有客人来我家。", "Zhōumò yǒu kèrén lái wǒ jiā.", "Cuối tuần có khách đến nhà tôi."],
      ["fangbian", "方便", "fāngbiàn", "tính từ", "thuận tiện", "这儿坐公交车很方便。", "Zhèr zuò gōngjiāochē hěn fāngbiàn.", "Đi xe buýt ở đây rất thuận tiện."]
    ]),
    grammar: grammar([
      ["凭什么 hỏi lý do hoặc cơ sở", "凭什么 + động từ / mệnh đề？", "Dùng để hỏi người nói dựa vào đâu hoặc vì sao có quyền làm việc gì; sắc thái có thể thể hiện sự thắc mắc hoặc phản đối.", "你凭什么说这套房子不好？", "Nǐ píng shénme shuō zhè tào fángzi bù hǎo?", "Dựa vào đâu bạn nói căn nhà này không tốt?"],
      ["Liên kết ý tăng tiến", "不但 + ý 1，而且 + ý 2", "不但 giới thiệu đặc điểm thứ nhất; 而且 đưa thêm đặc điểm thứ hai, thường dịch là ‘không những…mà còn…’.", "房间不但明亮，而且很安静。", "Fángjiān búdàn míngliàng, érqiě hěn ānjìng.", "Căn phòng không những sáng mà còn rất yên tĩnh."],
      ["Nêu điều kiện với 如果……(的话)……", "如果 + điều kiện (+ 的话)，(就) + kết quả", "如果 nêu giả định; 的话 có thể khép vế điều kiện, còn 就 thường đứng trước kết quả.", "如果你喜欢的话，我就把地址发给你。", "Rúguǒ nǐ xǐhuan de huà, wǒ jiù bǎ dìzhǐ fā gěi nǐ.", "Nếu bạn thích thì tôi sẽ gửi địa chỉ cho bạn."],
      ["Bổ ngữ xu hướng kép", "Động từ + 上来 / 下去 / 进来 / 出去…", "Bổ ngữ xu hướng kép kết hợp hướng đi với 来 hoặc 去 để nói hướng chuyển động so với vị trí người nói.", "请把行李搬上来。", "Qǐng bǎ xíngli bān shànglái.", "Xin mang hành lý lên đây."]
    ]),
    questions: [
      q(2, "contrast", "这间房子 ___ 大，___ 很干净。", "Zhè jiān fángzi ___ dà, ___ hěn gānjìng.", ["不但 / 而且", "如果 / 就", "因为 / 所以"], "不但 / 而且", "不但……而且…… nối hai ưu điểm tăng tiến của căn phòng."),
      q(2, "condition", "___ 你有时间，就来看房子。", "___ nǐ yǒu shíjiān, jiù lái kàn fángzi.", ["如果", "不但", "而且"], "如果", "如果 mở đầu vế nêu điều kiện."),
      q(2, "question", "“凭什么” thường hỏi điều gì?", "Píng shénme", ["dựa vào đâu / vì sao", "phòng khách ở đâu", "bao nhiêu tiền"], "dựa vào đâu / vì sao", "凭什么 hỏi căn cứ hoặc lý do của điều được nói."),
      q(2, "room", "“客厅” nghĩa là gì?", "Kètīng", ["phòng khách", "nhà vệ sinh", "tủ lạnh"], "phòng khách", "客厅 là phòng khách trong nhà."),
      q(2, "direction", "请把箱子搬 ___ 来。 (Xin mang va-li vào đây.)", "Qǐng bǎ xiāngzi bān ___ lái.", ["进", "离", "租"], "进", "进来 diễn tả di chuyển vào phía người nói.")
    ]
  },
  {
    id: "emotional-chinese-2-03", bookId: "volume-2", bookNumber: 3, number: 28,
    theoryPageRange: "20–29", workbookPageRange: "11–14",
    title: "Phòng đã dọn dẹp xong rồi", titleChinese: "房间都收拾好了", topic: "Mô tả căn phòng và việc cùng làm dọn dẹp",
    objectives: [
      "Mô tả căn phòng, đồ đạc và môi trường xung quanh.",
      "Nói hai hành động diễn ra đồng thời bằng 一边……一边…….",
      "Dùng bổ ngữ khả năng và phân biệt 就 với 还是 trong ngữ cảnh phù hợp."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你一边收拾房间，一边听音乐吗？", pinyin: "Nǐ yìbiān shōushi fángjiān, yìbiān tīng yīnyuè ma?", meaning: "Bạn vừa dọn phòng vừa nghe nhạc à?" },
      { speaker: "B", hanzi: "是啊，这样我觉得时间过得很快。", pinyin: "Shì a, zhèyàng wǒ juéde shíjiān guò de hěn kuài.", meaning: "Ừ, làm vậy tôi thấy thời gian trôi rất nhanh." },
      { speaker: "A", hanzi: "衣柜里放得下这些衣服吗？", pinyin: "Yīguì lǐ fàng de xià zhèxiē yīfu ma?", meaning: "Tủ quần áo có để vừa chỗ quần áo này không?" },
      { speaker: "B", hanzi: "放不下。我们先把衣服放进行李箱里吧。", pinyin: "Fàng bu xià. Wǒmen xiān bǎ yīfu fàng jìn xínglǐxiāng lǐ ba.", meaning: "Không để vừa. Chúng ta cất quần áo vào va-li trước nhé." }
    ],
    vocabulary: words(3, [
      ["xinglixiang", "行李箱", "xínglǐxiāng", "danh từ", "va-li; hành lý", "我的行李箱在卧室里。", "Wǒ de xínglǐxiāng zài wòshì lǐ.", "Va-li của tôi ở trong phòng ngủ."],
      ["lou", "楼", "lóu", "danh từ", "tòa nhà; tầng", "我住在这栋楼的三层。", "Wǒ zhù zài zhè dòng lóu de sān céng.", "Tôi sống ở tầng ba của tòa nhà này."],
      ["yigui", "衣柜", "yīguì", "danh từ", "tủ quần áo", "衣柜里有很多衣服。", "Yīguì lǐ yǒu hěn duō yīfu.", "Trong tủ quần áo có nhiều quần áo."],
      ["woshi", "卧室", "wòshì", "danh từ", "phòng ngủ", "我的卧室朝南。", "Wǒ de wòshì cháo nán.", "Phòng ngủ của tôi hướng nam."],
      ["jingchang", "经常", "jīngcháng", "phó từ", "thường xuyên", "我经常在公园散步。", "Wǒ jīngcháng zài gōngyuán sànbù.", "Tôi thường đi dạo trong công viên."],
      ["huanjing", "环境", "huánjìng", "danh từ", "môi trường; khung cảnh", "这儿的环境很安静。", "Zhèr de huánjìng hěn ānjìng.", "Môi trường ở đây rất yên tĩnh."],
      ["gongyuan", "公园", "gōngyuán", "danh từ", "công viên", "我家附近有一个公园。", "Wǒ jiā fùjìn yǒu yí ge gōngyuán.", "Gần nhà tôi có một công viên."],
      ["shoushi", "收拾", "shōushi", "động từ", "dọn dẹp; thu dọn", "我们一起收拾房间吧。", "Wǒmen yìqǐ shōushi fángjiān ba.", "Chúng ta cùng dọn phòng nhé."],
      ["shuijiao", "睡觉", "shuìjiào", "động từ", "ngủ", "我每天十一点睡觉。", "Wǒ měitiān shíyī diǎn shuìjiào.", "Ngày nào tôi cũng ngủ lúc mười một giờ."],
      ["fujin", "附近", "fùjìn", "danh từ", "gần đây; vùng lân cận", "学校附近有很多饭馆。", "Xuéxiào fùjìn yǒu hěn duō fànguǎn.", "Gần trường có nhiều quán ăn."]
    ]),
    grammar: grammar([
      ["Hai hành động đồng thời với 一边……一边……", "Chủ ngữ + 一边 + hành động 1，一边 + hành động 2", "Diễn tả hai việc cùng diễn ra; hai vế thường có chung chủ ngữ.", "她一边做饭，一边听音乐。", "Tā yìbiān zuòfàn, yìbiān tīng yīnyuè.", "Cô ấy vừa nấu ăn vừa nghe nhạc."],
      ["Bổ ngữ khả năng", "Động từ + 得 / 不 + bổ ngữ kết quả hoặc xu hướng", "得 cho biết có thể đạt kết quả; 不 cho biết không thể đạt kết quả trong điều kiện nêu ra.", "这么多东西，我拿不动。", "Zhème duō dōngxi, wǒ ná bu dòng.", "Nhiều đồ thế này, tôi không bê nổi."],
      ["就 nhấn mạnh sự sớm hoặc nhanh", "就 + động từ / vị ngữ", "就 có thể nhấn mạnh hành động xảy ra sớm hoặc ngay sau một mốc, tùy ngữ cảnh.", "他八点就到公司了。", "Tā bā diǎn jiù dào gōngsī le.", "Tám giờ anh ấy đã đến công ty rồi."],
      ["还是 trong câu hỏi lựa chọn", "A 还是 B？", "还是 nối các lựa chọn trong câu hỏi; người nói muốn người nghe chọn một phương án.", "你坐公交车还是坐地铁？", "Nǐ zuò gōngjiāochē háishi zuò dìtiě?", "Bạn đi xe buýt hay tàu điện ngầm?"]
    ]),
    questions: [
      q(3, "simultaneous", "她 ___ 做饭，___ 听音乐。", "Tā ___ zuòfàn, ___ tīng yīnyuè.", ["一边 / 一边", "不但 / 而且", "如果 / 就"], "一边 / 一边", "一边……一边…… diễn tả hai hành động cùng lúc."),
      q(3, "potential", "箱子太重，我拿 ___ 动。", "Xiāngzi tài zhòng, wǒ ná ___ dòng.", ["不", "得", "还"], "不", "拿不动 nghĩa là không thể bê nổi."),
      q(3, "choice", "你坐公交车 ___ 坐地铁？", "Nǐ zuò gōngjiāochē ___ zuò dìtiě?", ["还是", "就", "而且"], "还是", "还是 dùng để đưa ra lựa chọn trong câu hỏi."),
      q(3, "location", "“附近” có nghĩa là gì?", "Fùjìn", ["vùng lân cận", "phòng ngủ", "tủ quần áo"], "vùng lân cận", "附近 nói về khu vực ở gần một địa điểm."),
      q(3, "tidy", "我们一起 ___ 房间吧。 (Chúng ta cùng dọn phòng nhé.)", "Wǒmen yìqǐ ___ fángjiān ba.", ["收拾", "睡觉", "经常"], "收拾", "收拾 ở đây là thu dọn, dọn dẹp căn phòng.")
    ]
  },
  {
    id: "emotional-chinese-2-04", bookId: "volume-2", bookNumber: 4, number: 29,
    theoryPageRange: "30–39", workbookPageRange: "15–18",
    title: "Cái váy nào hợp với tôi?", titleChinese: "哪条裙子更适合我？", topic: "Chọn trang phục, so sánh và mua sắm",
    objectives: [
      "Hỏi ý kiến và chọn trang phục phù hợp.",
      "So sánh hai vật với 像……一样 và nhận xét với tính từ.",
      "Dùng 又 + động từ để nói hành động lặp lại hoặc sắp lặp lại."
    ],
    dialogue: [
      { speaker: "A", hanzi: "这两条裙子，哪条更适合我？", pinyin: "Zhè liǎng tiáo qúnzi, nǎ tiáo gèng shìhé wǒ?", meaning: "Trong hai chiếc váy này, chiếc nào hợp với tôi hơn?" },
      { speaker: "B", hanzi: "蓝色那条像你以前买的一样好看。", pinyin: "Lánsè nà tiáo xiàng nǐ yǐqián mǎi de yíyàng hǎokàn.", meaning: "Chiếc màu xanh đẹp giống chiếc bạn mua trước đây." },
      { speaker: "A", hanzi: "可是这条有点儿短，穿得上吗？", pinyin: "Kěshì zhè tiáo yǒudiǎnr duǎn, chuān de shàng ma?", meaning: "Nhưng chiếc này hơi ngắn, mặc vừa không?" },
      { speaker: "B", hanzi: "你试一下吧，合适的话就买下来。", pinyin: "Nǐ shì yíxià ba, héshì de huà jiù mǎi xiàlai.", meaning: "Bạn thử xem, nếu vừa thì mua nhé." }
    ],
    vocabulary: words(4, [
      ["tiao", "条", "tiáo", "lượng từ", "chiếc; cái (vật dài, váy, quần)", "她买了一条新裙子。", "Tā mǎi le yì tiáo xīn qúnzi.", "Cô ấy mua một chiếc váy mới."],
      ["shihe", "适合", "shìhé", "động từ", "phù hợp; hợp", "这双鞋很适合你。", "Zhè shuāng xié hěn shìhé nǐ.", "Đôi giày này rất hợp với bạn."],
      ["xuanze", "选择", "xuǎnzé", "động từ / danh từ", "lựa chọn", "你可以选择红色或蓝色。", "Nǐ kěyǐ xuǎnzé hóngsè huò lánsè.", "Bạn có thể chọn màu đỏ hoặc xanh."],
      ["ai", "矮", "ǎi", "tính từ", "thấp; lùn", "这张桌子有点儿矮。", "Zhè zhāng zhuōzi yǒudiǎnr ǎi.", "Chiếc bàn này hơi thấp."],
      ["canyujia", "参加", "cānjiā", "động từ", "tham gia", "我周末要参加朋友的婚礼。", "Wǒ zhōumò yào cānjiā péngyou de hūnlǐ.", "Cuối tuần tôi sẽ dự đám cưới của bạn."],
      ["hunli", "婚礼", "hūnlǐ", "danh từ", "đám cưới; hôn lễ", "婚礼在酒店举行。", "Hūnlǐ zài jiǔdiàn jǔxíng.", "Đám cưới được tổ chức ở khách sạn."],
      ["xiangyiyang", "像……一样", "xiàng……yíyàng", "cấu trúc so sánh", "giống như……", "她笑起来像妈妈一样。", "Tā xiào qǐlai xiàng māma yíyàng.", "Cô ấy cười lên giống mẹ."],
      ["xinniang", "新娘", "xīnniáng", "danh từ", "cô dâu", "新娘穿着白色的裙子。", "Xīnniáng chuānzhe báisè de qúnzi.", "Cô dâu mặc chiếc váy màu trắng."],
      ["duan", "短", "duǎn", "tính từ", "ngắn", "这条裤子太短了。", "Zhè tiáo kùzi tài duǎn le.", "Chiếc quần này ngắn quá."],
      ["shen", "深", "shēn", "tính từ", "đậm; sâu", "我喜欢深蓝色。", "Wǒ xǐhuan shēn lán sè.", "Tôi thích màu xanh lam đậm."]
    ]),
    grammar: grammar([
      ["Nhận xét với tính từ lặp cấu trúc", "Tính từ + 是 + tính từ，nhưng / 可是……", "Lặp lại tính từ để thừa nhận một đặc điểm, rồi nêu thêm nhận xét hoặc điều kiện khác.", "裙子漂亮是漂亮，就是有点儿贵。", "Qúnzi piàoliang shì piàoliang, jiùshì yǒudiǎnr guì.", "Váy đẹp thì đẹp, chỉ là hơi đắt."],
      ["So sánh tương đồng với 像……一样", "A + 像 + B + 一样 + tính từ / động từ tâm lý", "Diễn tả A và B giống nhau ở đặc điểm hoặc trạng thái được nêu.", "这条裙子像那条一样合适。", "Zhè tiáo qúnzi xiàng nà tiáo yíyàng héshì.", "Chiếc váy này cũng phù hợp như chiếc kia."],
      ["又 + động từ nói hành động lặp lại", "Chủ ngữ + 又 + động từ", "又 đứng trước động từ để nói hành động đã lặp lại hoặc lặp lại trong một tình huống được nói đến; phân biệt với 再 thường dùng cho lần lặp trong tương lai.", "我又忘记带钥匙了。", "Wǒ yòu wàngjì dài yàoshi le.", "Tôi lại quên mang chìa khóa rồi."]
    ]),
    questions: [
      q(4, "measure", "我买了两 ___ 裙子。", "Wǒ mǎi le liǎng ___ qúnzi.", ["条", "张", "杯"], "条", "条 là lượng từ thường dùng với váy, quần và vật dài."),
      q(4, "suit", "这件衣服很 ___ 你。", "Zhè jiàn yīfu hěn ___ nǐ.", ["适合", "参加", "结束"], "适合", "适合 nghĩa là phù hợp, hợp với ai hoặc việc gì."),
      q(4, "similarity", "她的裙子 ___ 我的 ___ 好看。", "Tā de qúnzi ___ wǒ de ___ hǎokàn.", ["像 / 一样", "越来越 / 啊", "不但 / 而且"], "像 / 一样", "像……一样 dùng để nói hai vật giống nhau ở một đặc điểm."),
      q(4, "wedding", "“新娘” là ai?", "Xīnniáng", ["cô dâu", "chú rể", "khách mời"], "cô dâu", "新娘 nghĩa là cô dâu."),
      q(4, "repeat", "他 ___ 忘记带钥匙了。", "Tā ___ wàngjì dài yàoshi le.", ["又", "再", "而且"], "又", "又 nói hành động đã lặp lại; 再 thường hướng đến một lần lặp tiếp theo."),
    ]
  },
  {
    id: "emotional-chinese-2-05", bookId: "volume-2", bookNumber: 5, number: 30,
    theoryPageRange: "40–48", workbookPageRange: "19–22",
    title: "Bạn có sở thích gì?", titleChinese: "你有什么爱好？", topic: "Sở thích, hoạt động lúc rảnh và miêu tả tăng dần",
    objectives: [
      "Hỏi và nói về sở thích, hoạt động thường làm lúc rảnh.",
      "Diễn tả xu hướng tăng dần với 越……越…….",
      "Dùng 把 để nêu cách xử lý đồ vật và 除了……以外 để thêm hoặc loại trừ thông tin."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你平时有什么爱好？", pinyin: "Nǐ píngshí yǒu shénme àihào?", meaning: "Bình thường bạn có sở thích gì?" },
      { speaker: "B", hanzi: "我喜欢爬山，也喜欢拍照。", pinyin: "Wǒ xǐhuan páshān, yě xǐhuan pāizhào.", meaning: "Tôi thích leo núi và cũng thích chụp ảnh." },
      { speaker: "A", hanzi: "你越锻炼越有精神吗？", pinyin: "Nǐ yuè duànliàn yuè yǒu jīngshen ma?", meaning: "Bạn càng tập luyện càng thấy khỏe khoắn à?" },
      { speaker: "B", hanzi: "对，除了运动以外，我还喜欢画画。", pinyin: "Duì, chúle yùndòng yǐwài, wǒ hái xǐhuan huàhuà.", meaning: "Đúng vậy, ngoài vận động ra tôi còn thích vẽ." }
    ],
    vocabulary: words(5, [
      ["aihao", "爱好", "àihào", "danh từ / động từ", "sở thích; thích", "画画是我的爱好。", "Huàhuà shì wǒ de àihào.", "Vẽ tranh là sở thích của tôi."],
      ["zhaoxiangji", "照相机", "zhàoxiàngjī", "danh từ", "máy ảnh", "我带了照相机去爬山。", "Wǒ dài le zhàoxiàngjī qù páshān.", "Tôi mang máy ảnh đi leo núi."],
      ["pashan", "爬山", "páshān", "động từ", "leo núi", "我们星期天去爬山。", "Wǒmen xīngqītiān qù páshān.", "Chủ nhật chúng tôi đi leo núi."],
      ["ting", "挺", "tǐng", "phó từ", "khá; khá là", "这家咖啡馆挺安静。", "Zhè jiā kāfēiguǎn tǐng ānjìng.", "Quán cà phê này khá yên tĩnh."],
      ["shumuhuacao", "树木花草", "shùmù huācǎo", "danh từ", "cây cối, hoa cỏ", "公园里的树木花草很多。", "Gōngyuán lǐ de shùmù huācǎo hěn duō.", "Trong công viên có nhiều cây cối và hoa cỏ."],
      ["duanlian", "锻炼", "duànliàn", "động từ", "tập luyện", "我每天早上锻炼身体。", "Wǒ měitiān zǎoshang duànliàn shēntǐ.", "Sáng nào tôi cũng rèn luyện cơ thể."],
      ["fangsong", "放松", "fàngsōng", "động từ", "thư giãn", "听音乐可以放松。", "Tīng yīnyuè kěyǐ fàngsōng.", "Nghe nhạc có thể giúp thư giãn."],
      ["liaotian", "聊天儿", "liáotiānr", "động từ", "trò chuyện", "我常常和同事聊天儿。", "Wǒ chángcháng hé tóngshì liáotiānr.", "Tôi thường trò chuyện với đồng nghiệp."],
      ["ziji", "自己", "zìjǐ", "đại từ", "bản thân; tự mình", "周末我自己做饭。", "Zhōumò wǒ zìjǐ zuòfàn.", "Cuối tuần tôi tự nấu ăn."],
      ["dianshiju", "电视剧", "diànshìjù", "danh từ", "phim truyền hình", "我晚上喜欢看电视剧。", "Wǒ wǎnshang xǐhuan kàn diànshìjù.", "Buổi tối tôi thích xem phim truyền hình."]
    ]),
    grammar: grammar([
      ["Câu hỏi tu từ với 能……吗？", "能 + động từ + 吗？", "Dùng câu hỏi tu từ để nhấn mạnh rằng một việc khó có thể thực hiện được; ngữ cảnh quyết định sắc thái.", "这么晚了，我们能不回家吗？", "Zhème wǎn le, wǒmen néng bù huí jiā ma?", "Muộn thế này rồi, lẽ nào chúng ta không về nhà sao?"],
      ["Xu hướng tăng với 越……越……", "越 + hành động / tính chất，越 + hành động / tính chất", "Diễn tả hai mức độ cùng tăng hoặc thay đổi theo quan hệ ‘càng…càng…’.", "我越练习，越觉得有意思。", "Wǒ yuè liànxí, yuè juéde yǒuyìsi.", "Tôi càng luyện tập càng thấy thú vị."],
      ["Đưa tân ngữ lên trước với 把", "Chủ ngữ + 把 + tân ngữ + động từ + thành phần kết quả", "把 đưa vật chịu tác động lên trước động từ; câu thường nêu rõ việc xử lý hoặc kết quả đối với vật đó.", "请把照片发给我。", "Qǐng bǎ zhàopiàn fā gěi wǒ.", "Xin gửi ảnh cho tôi."],
      ["Ngoài ra / ngoài…ra với 除了……以外", "除了 + danh từ / cụm từ + 以外，……", "Dùng để loại trừ một mục rồi nêu thông tin khác; tùy ngữ cảnh có thể mang nghĩa ‘ngoài…ra’.", "除了爬山以外，我还喜欢游泳。", "Chúle páshān yǐwài, wǒ hái xǐhuan yóuyǒng.", "Ngoài leo núi ra, tôi còn thích bơi."]
    ]),
    questions: [
      q(5, "hobby", "“爱好” có nghĩa là gì?", "Àihào", ["sở thích", "địa chỉ", "máy ảnh"], "sở thích", "爱好 là sở thích hoặc việc mình yêu thích."),
      q(5, "more-more", "我 ___ 练习，___ 觉得轻松。", "Wǒ ___ liànxí, ___ juéde qīngsōng.", ["越 / 越", "除了 / 以外", "不但 / 而且"], "越 / 越", "越……越…… diễn tả ‘càng luyện tập càng thấy thoải mái’."),
      q(5, "ba", "请 ___ 照相机放在桌子上。", "Qǐng ___ zhàoxiàngjī fàng zài zhuōzi shàng.", ["把", "能", "除了"], "把", "把 đưa tân ngữ 照相机 lên trước động từ 放."),
      q(5, "except", "“除了运动以外，我还喜欢画画” có nghĩa là gì?", "Chúle yùndòng yǐwài, wǒ hái xǐhuan huàhuà.", ["Ngoài vận động ra, tôi còn thích vẽ.", "Tôi không thích vận động.", "Tôi càng vẽ càng thích vận động."], "Ngoài vận động ra, tôi còn thích vẽ.", "除了……以外 kết hợp với 还 để thêm một hoạt động khác."),
      q(5, "camera", "照相机 dùng để làm gì?", "Zhàoxiàngjī", ["chụp ảnh", "leo núi", "trò chuyện"], "chụp ảnh", "照相机 là máy ảnh, dùng để chụp ảnh.")
    ]
  },
  {
    id: "emotional-chinese-2-06", bookId: "volume-2", bookNumber: 6, number: 31,
    theoryPageRange: "49–57", workbookPageRange: "23–26",
    title: "Rất nhiều chữ Hán nhìn giống nhau", titleChinese: "很多汉字看起来很像", topic: "Học chữ Hán và so sánh hình dạng, trình độ",
    objectives: [
      "Miêu tả việc luyện chữ Hán và những chữ trông giống nhau.",
      "Dùng 好像 để nêu vẻ ngoài hoặc suy đoán có căn cứ.",
      "Phân biệt cách dùng 把 và các bổ ngữ xu hướng kép mở rộng."
    ],
    dialogue: [
      { speaker: "A", hanzi: "这两个汉字看起来很像。", pinyin: "Zhè liǎng ge Hànzì kàn qǐlai hěn xiàng.", meaning: "Hai chữ Hán này nhìn rất giống nhau." },
      { speaker: "B", hanzi: "是啊，我练习的时候常常会写错。", pinyin: "Shì a, wǒ liànxí de shíhou chángcháng huì xiě cuò.", meaning: "Ừ, lúc luyện tập tôi thường viết nhầm." },
      { speaker: "A", hanzi: "你把它们写在黑板上，我来看看。", pinyin: "Nǐ bǎ tāmen xiě zài hēibǎn shàng, wǒ lái kànkan.", meaning: "Bạn viết chúng lên bảng, để tôi xem." },
      { speaker: "B", hanzi: "好，我相信多练习就能提高水平。", pinyin: "Hǎo, wǒ xiāngxìn duō liànxí jiù néng tígāo shuǐpíng.", meaning: "Được, tôi tin luyện tập nhiều thì sẽ nâng cao trình độ." }
    ],
    vocabulary: words(6, [
      ["zuoye", "作业", "zuòyè", "danh từ", "bài tập; bài làm", "我做完作业再看电视。", "Wǒ zuò wán zuòyè zài kàn diànshì.", "Tôi làm xong bài tập rồi mới xem ti-vi."],
      ["haoxiang", "好像", "hǎoxiàng", "phó từ", "hình như; dường như", "这个字好像写错了。", "Zhège zì hǎoxiàng xiě cuò le.", "Chữ này hình như viết sai rồi."],
      ["yiban", "一般", "yìbān", "phó từ / tính từ", "thường; bình thường", "她一般晚上练习汉字。", "Tā yìbān wǎnshang liànxí Hànzì.", "Cô ấy thường luyện chữ Hán vào buổi tối."],
      ["chuan", "船", "chuán", "danh từ", "thuyền", "这条船很大。", "Zhè tiáo chuán hěn dà.", "Con thuyền này rất lớn."],
      ["heiban", "黑板", "hēibǎn", "danh từ", "bảng đen", "老师在黑板上写了一个字。", "Lǎoshī zài hēibǎn shàng xiě le yí ge zì.", "Giáo viên viết một chữ lên bảng."],
      ["zhengchang", "正常", "zhèngcháng", "tính từ", "bình thường", "电脑现在运行正常。", "Diànnǎo xiànzài yùnxíng zhèngcháng.", "Máy tính hiện hoạt động bình thường."],
      ["lianxi", "练习", "liànxí", "động từ / danh từ", "luyện tập; bài luyện tập", "我每天练习写汉字。", "Wǒ měitiān liànxí xiě Hànzì.", "Ngày nào tôi cũng luyện viết chữ Hán."],
      ["wangji", "忘记", "wàngjì", "động từ", "quên", "别忘记带作业。", "Bié wàngjì dài zuòyè.", "Đừng quên mang bài tập."],
      ["shuiping", "水平", "shuǐpíng", "danh từ", "trình độ; mức độ", "他的汉语水平提高了。", "Tā de Hànyǔ shuǐpíng tígāo le.", "Trình độ tiếng Trung của anh ấy đã nâng lên."],
      ["xiangxin", "相信", "xiāngxìn", "động từ", "tin; tin tưởng", "我相信你能写好。", "Wǒ xiāngxìn nǐ néng xiě hǎo.", "Tôi tin bạn có thể viết tốt."]
    ]),
    grammar: grammar([
      ["好像 diễn tả vẻ ngoài hoặc suy đoán", "好像 + cụm động từ / tính từ", "Nêu điều có vẻ đúng dựa trên quan sát; thường dịch là ‘hình như’, ‘dường như’.", "这两个字好像不一样。", "Zhè liǎng ge zì hǎoxiàng bù yíyàng.", "Hai chữ này hình như không giống nhau."],
      ["把 đưa vật chịu tác động lên trước", "Chủ ngữ + 把 + tân ngữ + động từ + kết quả / nơi chốn", "Nêu rõ cách xử lý hoặc vị trí kết quả của vật chịu tác động.", "请把生词写在黑板上。", "Qǐng bǎ shēngcí xiě zài hēibǎn shàng.", "Xin viết từ mới lên bảng."],
      ["Bổ ngữ xu hướng kép mở rộng", "Động từ + 上 / 下 / 进 / 出 / 回 / 过 / 起 + 来 / 去", "Kết hợp hướng chính với 来 hoặc 去; một số tổ hợp còn diễn tả kết quả hoặc sự tiếp diễn.", "请把这本书拿过来。", "Qǐng bǎ zhè běn shū ná guòlái.", "Xin mang quyển sách này qua đây."]
    ]),
    questions: [
      q(6, "seem", "这两个字 ___ 很像。", "Zhè liǎng ge zì ___ hěn xiàng.", ["好像", "忘记", "正常"], "好像", "好像 nêu điều người nói nhận thấy hoặc suy đoán."),
      q(6, "ba", "请 ___ 生词写在黑板上。", "Qǐng ___ shēngcí xiě zài hēibǎn shàng.", ["把", "好像", "一般"], "把", "把 đưa tân ngữ 生词 ra trước động từ 写."),
      q(6, "practice", "“练习” nghĩa là gì?", "Liànxí", ["luyện tập", "quên", "thuyền"], "luyện tập", "练习 có thể là động từ ‘luyện tập’ hoặc danh từ ‘bài luyện tập’."),
      q(6, "level", "他的汉语 ___ 提高了。", "Tā de Hànyǔ ___ tígāo le.", ["水平", "黑板", "作业"], "水平", "水平 nói về trình độ; 水平提高 nghĩa là trình độ được nâng lên."),
      q(6, "direction", "“拿过来” có nghĩa là gì?", "Ná guòlái", ["mang qua đây", "mang đi xa", "viết lên bảng"], "mang qua đây", "过来 kết hợp với động từ để chỉ chuyển động về phía người nói.")
    ]
  },
  {
    id: "emotional-chinese-2-07", bookId: "volume-2", bookNumber: 7, number: 32,
    theoryPageRange: "58–66", workbookPageRange: "27–30",
    title: "Món ăn ở đó rất tươi ngon", titleChinese: "那儿的饭菜很新鲜", topic: "Gọi món, nói về khẩu vị và phản hồi khi ăn",
    objectives: [
      "Gọi món và nói về món ăn, tâm trạng khi dùng bữa.",
      "Dùng 把 để nêu kết quả xử lý món ăn hoặc đồ vật.",
      "Diễn tả điều kiện cần có với 只有……才…… và sở thích với 对……感兴趣."
    ],
    dialogue: [
      { speaker: "A", hanzi: "这家餐厅的羊肉新鲜吗？", pinyin: "Zhè jiā cāntīng de yángròu xīnxiān ma?", meaning: "Thịt cừu ở nhà hàng này có tươi không?" },
      { speaker: "B", hanzi: "很新鲜，味道也不错。", pinyin: "Hěn xīnxiān, wèidào yě búcuò.", meaning: "Rất tươi, hương vị cũng ngon." },
      { speaker: "A", hanzi: "我有点儿饿了，可以把这盘菜打包吗？", pinyin: "Wǒ yǒudiǎnr è le, kěyǐ bǎ zhè pán cài dǎbāo ma?", meaning: "Tôi hơi đói rồi, có thể gói món này mang về không?" },
      { speaker: "B", hanzi: "可以。只有提前告诉服务员，他们才会准备。", pinyin: "Kěyǐ. Zhǐyǒu tíqián gàosu fúwùyuán, tāmen cái huì zhǔnbèi.", meaning: "Được. Chỉ khi báo trước với nhân viên thì họ mới chuẩn bị." }
    ],
    vocabulary: words(7, [
      ["chengji", "成绩", "chéngjì", "danh từ", "thành tích; điểm số", "她的考试成绩很好。", "Tā de kǎoshì chéngjì hěn hǎo.", "Điểm thi của cô ấy rất tốt."],
      ["bei", "被", "bèi", "giới từ", "bị; được", "我的名字被写错了。", "Wǒ de míngzi bèi xiě cuò le.", "Tên tôi bị viết sai rồi."],
      ["piping", "批评", "pīpíng", "động từ", "phê bình", "老师没有批评他。", "Lǎoshī méiyǒu pīpíng tā.", "Giáo viên không phê bình cậu ấy."],
      ["xinqing", "心情", "xīnqíng", "danh từ", "tâm trạng", "今天我的心情很好。", "Jīntiān wǒ de xīnqíng hěn hǎo.", "Hôm nay tâm trạng tôi rất tốt."],
      ["xuyao", "需要", "xūyào", "động từ", "cần", "我们需要一张大桌子。", "Wǒmen xūyào yì zhāng dà zhuōzi.", "Chúng tôi cần một chiếc bàn lớn."],
      ["canting", "餐厅", "cāntīng", "danh từ", "nhà hàng; phòng ăn", "那家餐厅离学校很近。", "Nà jiā cāntīng lí xuéxiào hěn jìn.", "Nhà hàng đó rất gần trường."],
      ["xinxian", "新鲜", "xīnxiān", "tính từ", "tươi; tươi mới", "这些水果很新鲜。", "Zhèxiē shuǐguǒ hěn xīnxiān.", "Những loại quả này rất tươi."],
      ["e", "饿", "è", "tính từ", "đói", "我有点儿饿，想吃面包。", "Wǒ yǒudiǎnr è, xiǎng chī miànbāo.", "Tôi hơi đói, muốn ăn bánh mì."],
      ["ke", "渴", "kě", "tính từ", "khát", "走了很久以后，我又渴又累。", "Zǒu le hěn jiǔ yǐhòu, wǒ yòu kě yòu lèi.", "Sau khi đi bộ lâu, tôi vừa khát vừa mệt."],
      ["dabao", "打包", "dǎbāo", "động từ", "gói mang về", "吃不完的菜可以打包。", "Chī bu wán de cài kěyǐ dǎbāo.", "Món ăn không dùng hết có thể gói mang về."]
    ]),
    grammar: grammar([
      ["Đưa tân ngữ lên trước với 把", "Chủ ngữ + 把 + tân ngữ + động từ + kết quả", "把 tập trung vào việc xử lý tân ngữ và kết quả đạt được.", "请把这盘菜打包。", "Qǐng bǎ zhè pán cài dǎbāo.", "Xin gói món này mang về."],
      ["Điều kiện cần với 只有……才……", "只有 + điều kiện，才 + kết quả", "Nhấn mạnh điều kiện là cần thiết để kết quả xảy ra; thường dịch là ‘chỉ có…thì mới…’.", "只有预约，才能进去。", "Zhǐyǒu yùyuē, cái néng jìnqu.", "Chỉ đặt hẹn trước thì mới vào được."],
      ["Nói sở thích với 对……感兴趣", "Chủ ngữ + 对 + đối tượng + 感兴趣", "Nêu người có hứng thú với một chủ đề, sự vật hoặc hoạt động.", "我对中国菜很感兴趣。", "Wǒ duì Zhōngguó cài hěn gǎn xìngqù.", "Tôi rất hứng thú với món ăn Trung Quốc."]
    ]),
    questions: [
      q(7, "fresh", "这家餐厅的菜很 ___。", "Zhè jiā cāntīng de cài hěn ___.", ["新鲜", "饿", "批评"], "新鲜", "新鲜 diễn tả thức ăn tươi mới."),
      q(7, "only-then", "___ 提前预约，___ 能进去。", "___ tíqián yùyuē, ___ néng jìnqu.", ["只有 / 才", "不但 / 而且", "如果 / 还是"], "只有 / 才", "只有……才…… nhấn mạnh điều kiện cần để được vào."),
      q(7, "interest", "我 ___ 中国菜很感兴趣。", "Wǒ ___ Zhōngguó cài hěn gǎn xìngqù.", ["对", "被", "把"], "对", "Cấu trúc là 对 + đối tượng + 感兴趣."),
      q(7, "takeout", "“打包” trong nhà hàng nghĩa là gì?", "Dǎbāo", ["gói mang về", "phê bình", "đặt chỗ"], "gói mang về", "打包 là gói thức ăn lại để mang đi."),
      q(7, "ba", "请 ___ 这盘菜打包。", "Qǐng ___ zhè pán cài dǎbāo.", ["把", "被", "只有"], "把", "把 đánh dấu món ăn chịu tác động của hành động 打包.")
    ]
  },
  {
    id: "emotional-chinese-2-08", bookId: "volume-2", bookNumber: 8, number: 33,
    theoryPageRange: "67–75", workbookPageRange: "31–34",
    title: "Tết là dịp lễ quan trọng nhất", titleChinese: "春节是最重要的节日", topic: "Phong tục Tết và lời chúc đầu năm",
    objectives: [
      "Nói về hoạt động và lời chúc trong dịp Tết.",
      "Phân biệt 为 để nêu đối tượng hưởng lợi với 为了 để nêu mục đích.",
      "Nêu góc nhìn bằng 对……来说 và lặp tính từ để nhấn mạnh mức độ."
    ],
    dialogue: [
      { speaker: "A", hanzi: "春节对你来说重要吗？", pinyin: "Chūnjié duì nǐ lái shuō zhòngyào ma?", meaning: "Tết có quan trọng với bạn không?" },
      { speaker: "B", hanzi: "当然重要，我们一家人都会回家。", pinyin: "Dāngrán zhòngyào, wǒmen yì jiā rén dōu huì huí jiā.", meaning: "Tất nhiên là quan trọng, cả nhà tôi đều về nhà." },
      { speaker: "A", hanzi: "你为了过年准备了什么礼物？", pinyin: "Nǐ wèile guònián zhǔnbèi le shénme lǐwù?", meaning: "Bạn đã chuẩn bị quà gì cho dịp Tết?" },
      { speaker: "B", hanzi: "我给奶奶买了新手表，希望她一生一世健康平安。", pinyin: "Wǒ gěi nǎinai mǎi le xīn shǒubiǎo, xīwàng tā yì shēng yí shì jiànkāng píng'ān.", meaning: "Tôi mua đồng hồ mới cho bà, mong bà luôn mạnh khỏe bình an." }
    ],
    vocabulary: words(8, [
      ["kaixin", "开心", "kāixīn", "tính từ", "vui vẻ", "收到你的礼物，我很开心。", "Shōudào nǐ de lǐwù, wǒ hěn kāixīn.", "Nhận được quà của bạn, tôi rất vui."],
      ["kuaile", "快乐", "kuàilè", "tính từ", "vui vẻ; hạnh phúc", "祝你生日快乐！", "Zhù nǐ shēngrì kuàilè!", "Chúc bạn sinh nhật vui vẻ!"],
      ["yishengyishi", "一生一世", "yì shēng yí shì", "cụm từ", "suốt đời; trọn đời", "他们希望一生一世在一起。", "Tāmen xīwàng yì shēng yí shì zài yìqǐ.", "Họ mong được ở bên nhau trọn đời."],
      ["jiankang", "健康", "jiànkāng", "tính từ / danh từ", "khỏe mạnh; sức khỏe", "祝爷爷身体健康。", "Zhù yéye shēntǐ jiànkāng.", "Chúc ông sức khỏe dồi dào."],
      ["weilai", "为了", "wèile", "giới từ", "để; vì mục đích", "为了赶上火车，我们早点儿出门。", "Wèile gǎnshàng huǒchē, wǒmen zǎodiǎnr chūmén.", "Để kịp tàu, chúng tôi ra khỏi nhà sớm."],
      ["liwu", "礼物", "lǐwù", "danh từ", "quà tặng", "这是我给妈妈买的礼物。", "Zhè shì wǒ gěi māma mǎi de lǐwù.", "Đây là món quà tôi mua cho mẹ."],
      ["pixie", "皮鞋", "píxié", "danh từ", "giày da", "爸爸穿着一双黑皮鞋。", "Bàba chuānzhe yì shuāng hēi píxié.", "Bố đang đi một đôi giày da màu đen."],
      ["shoubiao", "手表", "shǒubiǎo", "danh từ", "đồng hồ đeo tay", "我的手表快了五分钟。", "Wǒ de shǒubiǎo kuài le wǔ fēnzhōng.", "Đồng hồ của tôi nhanh năm phút."],
      ["danxin", "担心", "dānxīn", "động từ", "lo lắng", "不用担心，我会早点儿回来。", "Bú yòng dānxīn, wǒ huì zǎodiǎnr huílai.", "Đừng lo, tôi sẽ về sớm."],
      ["zhaogu", "照顾", "zhàogu", "động từ", "chăm sóc", "周末我去照顾奶奶。", "Zhōumò wǒ qù zhàogu nǎinai.", "Cuối tuần tôi đi chăm sóc bà."]
    ]),
    grammar: grammar([
      ["为 nêu người hoặc đối tượng hưởng lợi", "为 + người / đối tượng + động từ", "为 đứng trước đối tượng mà hành động được thực hiện cho họ; thường dịch là ‘vì’, ‘cho’.", "我为妈妈准备了礼物。", "Wǒ wèi māma zhǔnbèi le lǐwù.", "Tôi chuẩn bị quà cho mẹ."],
      ["为了 nêu mục đích", "为了 + mục đích，mệnh đề", "为了 đứng trước mục đích của hành động, thường dịch là ‘để’.", "为了照顾奶奶，我每天去她家。", "Wèile zhàogu nǎinai, wǒ měitiān qù tā jiā.", "Để chăm sóc bà, ngày nào tôi cũng đến nhà bà."],
      ["Đưa ra góc nhìn với 对……来说", "对 + người / đối tượng + 来说，……", "Nêu góc nhìn hoặc nhận xét của người được nhắc đến.", "对孩子来说，春节很有意思。", "Duì háizi lái shuō, Chūnjié hěn yǒuyìsi.", "Đối với trẻ em, Tết rất thú vị."],
      ["Lặp tính từ để nhấn mạnh", "Tính từ đơn âm tiết lặp lại: A + AA 的 / 地", "Lặp lại tính từ có thể nhấn mạnh mức độ hoặc tạo sắc thái miêu tả, tùy vị trí trong câu.", "我们高高兴兴地回家了。", "Wǒmen gāogāoxìngxìng de huí jiā le.", "Chúng tôi vui vẻ trở về nhà."]
    ]),
    questions: [
      q(8, "purpose", "___ 过春节，大家提前打扫房间。", "___ guò Chūnjié, dàjiā tíqián dǎsǎo fángjiān.", ["为了", "对", "为"], "为了", "为了 nêu mục đích: để đón Tết."),
      q(8, "viewpoint", "___ 我来说，春节最重要。", "___ wǒ lái shuō, Chūnjié zuì zhòngyào.", ["对", "为了", "把"], "对", "Cấu trúc nêu góc nhìn là 对……来说."),
      q(8, "gift", "“礼物” nghĩa là gì?", "Lǐwù", ["quà tặng", "đồng hồ", "giày da"], "quà tặng", "礼物 là món quà dành tặng ai đó."),
      q(8, "health", "祝你身体 ___！", "Zhù nǐ shēntǐ ___.", ["健康", "担心", "为了"], "健康", "身体健康 là lời chúc sức khỏe."),
      q(8, "happy", "收到礼物以后，她高高兴兴 ___ 回家了。", "Shōudào lǐwù yǐhòu, tā gāogāoxìngxìng ___ huí jiā le.", ["地", "为了", "对"], "地", "地 nối tính từ lặp lại với động từ 回家, diễn tả cách thức vui vẻ.")
    ]
  },
  {
    id: "emotional-chinese-2-09", bookId: "volume-2", bookNumber: 9, number: 34,
    theoryPageRange: "76–84", workbookPageRange: "35–38",
    title: "Cậu muốn có một tình yêu như thế nào?", titleChinese: "你想要什么样的爱情？", topic: "Tình cảm, quan tâm và kể chuyện đã qua",
    objectives: [
      "Hỏi và miêu tả tính cách, ngoại hình hoặc điều mong muốn ở một người.",
      "Phân biệt hai ý đối lập với 不是……而是…….",
      "Dùng động từ + 上 để nêu kết quả đạt được và 起来 để diễn tả bắt đầu hoặc nhận xét."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你想要什么样的爱情？", pinyin: "Nǐ xiǎng yào shénme yàng de àiqíng?", meaning: "Bạn mong muốn tình yêu như thế nào?" },
      { speaker: "B", hanzi: "我希望彼此关心，不是只说好听的话。", pinyin: "Wǒ xīwàng bǐcǐ guānxīn, bú shì zhǐ shuō hǎotīng de huà.", meaning: "Tôi mong cả hai quan tâm nhau, chứ không chỉ nói lời hay." },
      { speaker: "A", hanzi: "你还记得第一次遇到他的时候吗？", pinyin: "Nǐ hái jìde dì-yī cì yùdào tā de shíhou ma?", meaning: "Bạn còn nhớ lần đầu gặp anh ấy không?" },
      { speaker: "B", hanzi: "记得，我一下子就喜欢上他了。", pinyin: "Jìde, wǒ yíxiàzi jiù xǐhuan shàng tā le.", meaning: "Nhớ chứ, tôi lập tức thích anh ấy." }
    ],
    vocabulary: words(9, [
      ["aiqing", "爱情", "àiqíng", "danh từ", "tình yêu", "他们相信爱情需要相互理解。", "Tāmen xiāngxìn àiqíng xūyào xiānghù lǐjiě.", "Họ tin rằng tình yêu cần sự thấu hiểu lẫn nhau."],
      ["ganqing", "感情", "gǎnqíng", "danh từ", "tình cảm", "他们的感情很好。", "Tāmen de gǎnqíng hěn hǎo.", "Tình cảm của họ rất tốt."],
      ["ershi", "而是", "érshì", "liên từ", "mà là", "她不是生气，而是有点儿累。", "Tā bú shì shēngqì, érshì yǒudiǎnr lèi.", "Cô ấy không giận mà chỉ hơi mệt."],
      ["guanxin", "关心", "guānxīn", "động từ", "quan tâm", "我很关心奶奶的身体。", "Wǒ hěn guānxīn nǎinai de shēntǐ.", "Tôi rất quan tâm sức khỏe của bà."],
      ["nainai", "奶奶", "nǎinai", "danh từ", "bà nội", "奶奶给我讲了一个故事。", "Nǎinai gěi wǒ jiǎng le yí ge gùshi.", "Bà kể cho tôi một câu chuyện."],
      ["jiang", "讲", "jiǎng", "động từ", "nói; kể; giảng", "老师讲得很清楚。", "Lǎoshī jiǎng de hěn qīngchu.", "Giáo viên giảng rất rõ."],
      ["toufa", "头发", "tóufa", "danh từ", "tóc", "她的头发很长。", "Tā de tóufa hěn cháng.", "Tóc cô ấy rất dài."],
      ["gezi", "个子", "gèzi", "danh từ", "vóc dáng; chiều cao", "我弟弟个子很高。", "Wǒ dìdi gèzi hěn gāo.", "Em trai tôi rất cao."],
      ["yudao", "遇到", "yùdào", "động từ", "gặp; gặp phải", "昨天我在书店遇到朋友。", "Zuótiān wǒ zài shūdiàn yùdào péngyou.", "Hôm qua tôi gặp bạn ở hiệu sách."],
      ["jide", "记得", "jìde", "động từ", "nhớ", "你还记得他的名字吗？", "Nǐ hái jìde tā de míngzi ma?", "Bạn còn nhớ tên anh ấy không?"]
    ]),
    grammar: grammar([
      ["Phân biệt bằng 不是……而是……", "不是 + ý 1，而是 + ý 2", "Phủ định một khả năng rồi khẳng định ý đúng, thường dịch là ‘không phải…mà là…’.", "他不是我同学，而是我邻居。", "Tā bú shì wǒ tóngxué, érshì wǒ línjū.", "Anh ấy không phải bạn học mà là hàng xóm của tôi."],
      ["Động từ + 上 nêu kết quả hoặc trạng thái đạt được", "Động từ + 上 + tân ngữ", "上 có thể làm bổ ngữ, nêu việc đạt được hoặc bắt đầu có một trạng thái sau hành động.", "她很快就爱上了这座城市。", "Tā hěn kuài jiù ài shàng le zhè zuò chéngshì.", "Cô ấy nhanh chóng yêu thành phố này."],
      ["Động từ + 起来 diễn tả bắt đầu hoặc nhận xét", "Động từ / tính từ + 起来", "Có thể nói trạng thái bắt đầu xuất hiện hoặc nêu cảm nhận khi quan sát, tùy động từ và ngữ cảnh.", "他笑起来很好看。", "Tā xiào qǐlai hěn hǎokàn.", "Anh ấy cười lên trông rất đẹp."],
      ["突然 nêu sự việc bất ngờ", "突然 + động từ / tính từ", "突然 thường đứng trước vị ngữ để nói sự việc xảy ra bất ngờ.", "外面突然下雨了。", "Wàimiàn tūrán xià yǔ le.", "Bên ngoài đột nhiên mưa rồi."]
    ]),
    questions: [
      q(9, "contrast", "他 ___ 不生气，___ 有点儿累。", "Tā ___ bù shēngqì, ___ yǒudiǎnr lèi.", ["不是 / 而是", "一边 / 一边", "只有 / 才"], "不是 / 而是", "不是……而是…… sửa lại ý đầu và nêu ý đúng."),
      q(9, "fall-in-love", "她慢慢喜欢 ___ 这座城市。", "Tā mànmàn xǐhuan ___ zhè zuò chéngshì.", ["上", "而是", "突然"], "上", "喜欢上 diễn tả bắt đầu có tình cảm hoặc thích điều gì."),
      q(9, "remember", "“记得” nghĩa là gì?", "Jìde", ["nhớ", "từ chối", "tóc"], "nhớ", "记得 là nhớ hoặc còn nhớ một điều."),
      q(9, "sudden", "外面 ___ 下雨了。", "Wàimiàn ___ xià yǔ le.", ["突然", "而是", "关心"], "突然", "突然 đứng trước vị ngữ để nêu việc xảy ra bất ngờ."),
      q(9, "encounter", "昨天我在车站 ___ 了一个老同学。", "Zuótiān wǒ zài chēzhàn ___ le yí ge lǎo tóngxué.", ["遇到", "讲", "记得"], "遇到", "遇到 có nghĩa là gặp hoặc tình cờ gặp.")
    ]
  },
  {
    id: "emotional-chinese-2-10", bookId: "volume-2", bookNumber: 10, number: 35,
    theoryPageRange: "85–93", workbookPageRange: "39–42",
    title: "Tìm việc nhờ quan hệ là chuyện trước đây rồi", titleChinese: "靠关系找工作是以前的事了", topic: "Tìm việc, phỏng vấn và trao đổi về công việc",
    objectives: [
      "Nói về tìm việc, phỏng vấn và các yêu cầu công việc.",
      "Trình bày nhận định bằng 认为 và nêu căn cứ bằng 根据.",
      "Dùng 把 để mô tả cách xử lý một vấn đề cụ thể."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你认为这次面试怎么样？", pinyin: "Nǐ rènwéi zhè cì miànshì zěnmeyàng?", meaning: "Bạn thấy buổi phỏng vấn lần này thế nào?" },
      { speaker: "B", hanzi: "根据经理的要求，我准备了新的材料。", pinyin: "Gēnjù jīnglǐ de yāoqiú, wǒ zhǔnbèi le xīn de cáiliào.", meaning: "Theo yêu cầu của giám đốc, tôi đã chuẩn bị tài liệu mới." },
      { speaker: "A", hanzi: "你把问题都回答清楚了吗？", pinyin: "Nǐ bǎ wèntí dōu huídá qīngchu le ma?", meaning: "Bạn đã trả lời rõ tất cả câu hỏi chưa?" },
      { speaker: "B", hanzi: "我觉得还可以，希望很快完成这个过程。", pinyin: "Wǒ juéde hái kěyǐ, xīwàng hěn kuài wánchéng zhège guòchéng.", meaning: "Tôi thấy cũng ổn, hy vọng quá trình này sớm hoàn tất." }
    ],
    vocabulary: words(10, [
      ["dianziyoujian", "电子邮件", "diànzǐ yóujiàn", "danh từ", "thư điện tử; email", "请把简历发到我的电子邮件。", "Qǐng bǎ jiǎnlì fā dào wǒ de diànzǐ yóujiàn.", "Xin gửi sơ yếu lý lịch vào email của tôi."],
      ["mianshi", "面试", "miànshì", "danh từ / động từ", "buổi phỏng vấn; phỏng vấn", "她明天有一个面试。", "Tā míngtiān yǒu yí ge miànshì.", "Ngày mai cô ấy có một buổi phỏng vấn."],
      ["youming", "有名", "yǒumíng", "tính từ", "nổi tiếng; có danh tiếng", "这家公司很有名。", "Zhè jiā gōngsī hěn yǒumíng.", "Công ty này rất nổi tiếng."],
      ["haipa", "害怕", "hàipà", "động từ / tính từ", "sợ; lo sợ", "第一次面试，我有一点儿害怕。", "Dì-yī cì miànshì, wǒ yǒu yìdiǎnr hàipà.", "Lần đầu phỏng vấn, tôi hơi lo."],
      ["bang", "棒", "bàng", "tính từ", "giỏi; tuyệt", "你的计划真棒！", "Nǐ de jìhuà zhēn bàng!", "Kế hoạch của bạn tuyệt thật!"],
      ["guanxi", "关系", "guānxi", "danh từ", "mối quan hệ", "同事之间的关系很好。", "Tóngshì zhījiān de guānxi hěn hǎo.", "Quan hệ giữa các đồng nghiệp rất tốt."],
      ["yuanyi", "愿意", "yuànyì", "động từ năng nguyện", "sẵn lòng; bằng lòng", "我愿意参加这个项目。", "Wǒ yuànyì cānjiā zhège xiàngmù.", "Tôi sẵn lòng tham gia dự án này."],
      ["renwei", "认为", "rènwéi", "động từ", "cho rằng; nhận định", "我认为这份工作很合适。", "Wǒ rènwéi zhè fèn gōngzuò hěn héshì.", "Tôi cho rằng công việc này rất phù hợp."],
      ["genju", "根据", "gēnjù", "giới từ / động từ", "dựa theo; căn cứ vào", "根据天气预报，明天会下雨。", "Gēnjù tiānqì yùbào, míngtiān huì xià yǔ.", "Theo dự báo thời tiết, ngày mai trời sẽ mưa."],
      ["jiaban", "加班", "jiābān", "động từ", "tăng ca; làm thêm giờ", "经理今天要加班。", "Jīnglǐ jīntiān yào jiābān.", "Hôm nay giám đốc phải tăng ca."]
    ]),
    grammar: grammar([
      ["Trình bày nhận định với 认为", "Chủ ngữ + 认为 + mệnh đề", "认为 giới thiệu ý kiến hoặc nhận định của chủ ngữ, thường dịch là ‘cho rằng’.", "我认为经验很重要。", "Wǒ rènwéi jīngyàn hěn zhòngyào.", "Tôi cho rằng kinh nghiệm rất quan trọng."],
      ["Nêu căn cứ với 根据", "根据 + căn cứ，mệnh đề", "根据 đưa ra thông tin làm cơ sở cho nhận xét hoặc hành động.", "根据公司的规定，员工不能迟到。", "Gēnjù gōngsī de guīdìng, yuángōng bù néng chídào.", "Theo quy định công ty, nhân viên không được đến muộn."],
      ["把 với kết quả cụ thể", "Chủ ngữ + 把 + tân ngữ + động từ + kết quả", "Dùng 把 khi muốn nhấn mạnh đối tượng được xử lý và kết quả của hành động.", "请把简历写清楚。", "Qǐng bǎ jiǎnlì xiě qīngchu.", "Xin viết sơ yếu lý lịch cho rõ ràng."]
    ]),
    questions: [
      q(10, "opinion", "我 ___ 这份工作很合适。", "Wǒ ___ zhè fèn gōngzuò hěn héshì.", ["认为", "根据", "害怕"], "认为", "认为 đứng trước một mệnh đề để giới thiệu nhận định."),
      q(10, "basis", "___ 公司规定，会议九点开始。", "___ gōngsī guīdìng, huìyì jiǔ diǎn kāishǐ.", ["根据", "面试", "愿意"], "根据", "根据 nêu căn cứ cho thông tin tiếp theo."),
      q(10, "interview", "“面试” nghĩa là gì?", "Miànshì", ["phỏng vấn", "tăng ca", "email"], "phỏng vấn", "面试 là buổi phỏng vấn hoặc hành động phỏng vấn."),
      q(10, "ba-result", "请 ___ 问题回答清楚。", "Qǐng ___ wèntí huídá qīngchu.", ["把", "根据", "认为"], "把", "把 nêu câu hỏi là đối tượng được trả lời rõ ràng."),
      q(10, "overtime", "“加班” nghĩa là gì?", "Jiābān", ["tăng ca", "tốt nghiệp", "phỏng vấn"], "tăng ca", "加班 nghĩa là làm thêm ngoài giờ bình thường.")
    ]
  },
  {
    id: "emotional-chinese-2-11", bookId: "volume-2", bookNumber: 11, number: 36,
    theoryPageRange: "94–102", workbookPageRange: "43–46",
    title: "Muốn xin nghỉ mấy ngày đi du lịch", titleChinese: "想请几天假去旅游", topic: "Xin nghỉ, lên kế hoạch du lịch và tìm hiểu văn hóa",
    objectives: [
      "Xin nghỉ vài ngày và trao đổi về kế hoạch đi du lịch.",
      "Dùng 终于 để kể việc đã đạt được sau thời gian chờ đợi.",
      "Nhấn mạnh yêu cầu với 必须, 千万 và nêu hoàn cảnh bằng 在……下."
    ],
    dialogue: [
      { speaker: "A", hanzi: "你终于决定去云南旅游了吗？", pinyin: "Nǐ zhōngyú juédìng qù Yúnnán lǚyóu le ma?", meaning: "Cuối cùng bạn quyết định đi du lịch Vân Nam rồi à?" },
      { speaker: "B", hanzi: "是啊，我想请几天假，看看当地的文化。", pinyin: "Shì a, wǒ xiǎng qǐng jǐ tiān jià, kànkan dāngdì de wénhuà.", meaning: "Ừ, tôi muốn xin nghỉ vài ngày để tìm hiểu văn hóa địa phương." },
      { speaker: "A", hanzi: "出门以前，千万别忘了带身份证。", pinyin: "Chūmén yǐqián, qiānwàn bié wàng le dài shēnfènzhèng.", meaning: "Trước khi đi, nhất định đừng quên mang chứng minh thư." },
      { speaker: "B", hanzi: "放心，我已经把照片和车票准备好了。", pinyin: "Fàngxīn, wǒ yǐjīng bǎ zhàopiàn hé chēpiào zhǔnbèi hǎo le.", meaning: "Yên tâm, tôi đã chuẩn bị ảnh và vé xe xong rồi." }
    ],
    vocabulary: words(11, [
      ["yali", "压力", "yālì", "danh từ", "áp lực", "最近工作压力有点儿大。", "Zuìjìn gōngzuò yālì yǒudiǎnr dà.", "Gần đây áp lực công việc hơi lớn."],
      ["zhongyu", "终于", "zhōngyú", "phó từ", "cuối cùng", "我们终于到云南了。", "Wǒmen zhōngyú dào Yúnnán le.", "Cuối cùng chúng tôi cũng đến Vân Nam."],
      ["qingjia", "请假", "qǐngjià", "động từ", "xin nghỉ phép", "我想请假两天。", "Wǒ xiǎng qǐngjià liǎng tiān.", "Tôi muốn xin nghỉ hai ngày."],
      ["yunnan", "云南", "Yúnnán", "danh từ riêng", "Vân Nam", "云南的风景很美。", "Yúnnán de fēngjǐng hěn měi.", "Phong cảnh Vân Nam rất đẹp."],
      ["zhaopian", "照片", "zhàopiàn", "danh từ", "ảnh; bức ảnh", "我给朋友看了旅行照片。", "Wǒ gěi péngyou kàn le lǚxíng zhàopiàn.", "Tôi cho bạn xem ảnh du lịch."],
      ["kongqi", "空气", "kōngqì", "danh từ", "không khí", "山里的空气很新鲜。", "Shān lǐ de kōngqì hěn xīnxiān.", "Không khí trên núi rất trong lành."],
      ["bixu", "必须", "bìxū", "phó từ", "phải; nhất định phải", "出发以前必须买票。", "Chūfā yǐqián bìxū mǎi piào.", "Trước khi khởi hành phải mua vé."],
      ["zhan", "站", "zhàn", "danh từ / động từ", "trạm; đứng", "我们在火车站见面。", "Wǒmen zài huǒchēzhàn jiànmiàn.", "Chúng ta gặp nhau ở ga tàu."],
      ["qianwan", "千万", "qiānwàn", "phó từ", "nhất định; tuyệt đối", "路上千万要小心。", "Lùshang qiānwàn yào xiǎoxīn.", "Trên đường nhất định phải cẩn thận."],
      ["jie", "借", "jiè", "động từ", "mượn; cho mượn", "我可以借你的地图吗？", "Wǒ kěyǐ jiè nǐ de dìtú ma?", "Tôi có thể mượn bản đồ của bạn không?"]
    ]),
    grammar: grammar([
      ["Cuối cùng với 终于", "Chủ ngữ + 终于 + động từ / tính từ", "终于 nhấn mạnh kết quả đạt được sau một thời gian hoặc quá trình chờ đợi.", "我终于找到酒店了。", "Wǒ zhōngyú zhǎodào jiǔdiàn le.", "Cuối cùng tôi cũng tìm được khách sạn."],
      ["Nghĩa vụ với 必须", "Chủ ngữ + 必须 + động từ", "必须 nêu việc bắt buộc hoặc cần phải làm.", "游客必须带好证件。", "Yóukè bìxū dài hǎo zhèngjiàn.", "Du khách phải mang theo giấy tờ."],
      ["Nhấn mạnh lời dặn với 千万", "千万 + 别 / 不要 / 要 + động từ", "千万 thường nhấn mạnh lời dặn hoặc cảnh báo, ví dụ ‘nhất định đừng…’.", "千万别忘了关门。", "Qiānwàn bié wàng le guān mén.", "Nhất định đừng quên đóng cửa."],
      ["Nêu hoàn cảnh với 在……下", "在 + điều kiện / hoàn cảnh + 下，mệnh đề", "Đặt điều kiện hoặc hoàn cảnh sau 在 và trước 下 để nêu bối cảnh xảy ra việc.", "在朋友的帮助下，我找到了车站。", "Zài péngyou de bāngzhù xià, wǒ zhǎodào le chēzhàn.", "Nhờ sự giúp đỡ của bạn, tôi đã tìm thấy nhà ga."]
    ]),
    questions: [
      q(11, "finally", "我们 ___ 找到车站了。", "Wǒmen ___ zhǎodào chēzhàn le.", ["终于", "压力", "照片"], "终于", "终于 nhấn mạnh cuối cùng đã đạt được kết quả."),
      q(11, "must", "出发以前 ___ 买好车票。", "Chūfā yǐqián ___ mǎi hǎo chēpiào.", ["必须", "终于", "云南"], "必须", "必须 nêu điều cần phải làm trước khi đi."),
      q(11, "warning", "“千万别忘了带护照” có nghĩa là gì?", "Qiānwàn bié wàng le dài hùzhào.", ["Nhất định đừng quên mang hộ chiếu.", "Cuối cùng đã đến nơi.", "Tôi muốn mượn hộ chiếu."], "Nhất định đừng quên mang hộ chiếu.", "千万别 là lời nhắc mạnh: nhất định đừng."),
      q(11, "leave", "“请假” nghĩa là gì?", "Qǐngjià", ["xin nghỉ phép", "chụp ảnh", "đón khách"], "xin nghỉ phép", "请假 là xin nghỉ học hoặc nghỉ làm."),
      q(11, "context", "在朋友的帮助 ___，我找到了车站。", "Zài péngyou de bāngzhù ___, wǒ zhǎodào le chēzhàn.", ["下", "上", "而是"], "下", "在……下 nêu hoàn cảnh hoặc điều kiện: trong sự giúp đỡ của bạn.")
    ]
  },
  {
    id: "emotional-chinese-2-12", bookId: "volume-2", bookNumber: 12, number: 37,
    theoryPageRange: "103–110", workbookPageRange: "47–50",
    title: "Bác tài ơi, cháu muốn đến bến tàu điện ngầm", titleChinese: "师傅，我要去地铁站", topic: "Chỉ đường, đi tàu điện ngầm và hỏi phương tiện",
    objectives: [
      "Nói với tài xế về điểm đến và hỏi đường đến ga tàu điện ngầm.",
      "Dùng 比如 để đưa ví dụ và 从来 để nói điều chưa từng xảy ra.",
      "Ước lượng thời gian hoặc số lượng bằng 大约 và 左右."
    ],
    dialogue: [
      { speaker: "A", hanzi: "师傅，我要去地铁站，大约要多久？", pinyin: "Shīfu, wǒ yào qù dìtiězhàn, dàyuē yào duō jiǔ?", meaning: "Bác tài ơi, tôi muốn đến ga tàu điện ngầm, khoảng bao lâu ạ?" },
      { speaker: "B", hanzi: "现在不堵车的话，二十分钟左右。", pinyin: "Xiànzài bù dǔchē de huà, èrshí fēnzhōng zuǒyòu.", meaning: "Nếu bây giờ không tắc đường thì khoảng hai mươi phút." },
      { speaker: "A", hanzi: "我从来没坐过这条线，在哪儿下车？", pinyin: "Wǒ cónglái méi zuòguo zhè tiáo xiàn, zài nǎr xiàchē?", meaning: "Tôi chưa từng đi tuyến này, xuống xe ở đâu?" },
      { speaker: "B", hanzi: "比如前面那个路口，过了以后就是地铁站。", pinyin: "Bǐrú qiánmiàn nàge lùkǒu, guò le yǐhòu jiù shì dìtiězhàn.", meaning: "Ví dụ, qua ngã tư phía trước là đến ga tàu điện ngầm." }
    ],
    vocabulary: words(12, [
      ["shifu", "师傅", "shīfu", "danh từ xưng hô", "bác tài; thợ lành nghề", "师傅，请问地铁站在哪儿？", "Shīfu, qǐngwèn dìtiězhàn zài nǎr?", "Bác tài ơi, cho hỏi ga tàu điện ngầm ở đâu?"],
      ["ditie", "地铁", "dìtiě", "danh từ", "tàu điện ngầm", "我每天坐地铁上班。", "Wǒ měitiān zuò dìtiě shàngbān.", "Ngày nào tôi cũng đi tàu điện ngầm đến chỗ làm."],
      ["dong", "东", "dōng", "danh từ chỉ phương hướng", "phía đông", "车站在学校东边。", "Chēzhàn zài xuéxiào dōngbian.", "Nhà ga ở phía đông trường học."],
      ["dayue", "大约", "dàyuē", "phó từ", "khoảng; xấp xỉ", "从这里到车站大约十分钟。", "Cóng zhèlǐ dào chēzhàn dàyuē shí fēnzhōng.", "Từ đây đến ga khoảng mười phút."],
      ["zuoyou", "左右", "zuǒyòu", "phó từ", "khoảng; chừng", "我们八点左右到。", "Wǒmen bā diǎn zuǒyòu dào.", "Chúng tôi sẽ đến khoảng tám giờ."],
      ["xianjin", "现金", "xiànjīn", "danh từ", "tiền mặt", "我没有带现金。", "Wǒ méiyǒu dài xiànjīn.", "Tôi không mang theo tiền mặt."],
      ["weixin", "微信", "Wēixìn", "danh từ riêng", "WeChat", "我用微信给你发地图。", "Wǒ yòng Wēixìn gěi nǐ fā dìtú.", "Tôi gửi bản đồ cho bạn qua WeChat."],
      ["xinyongka", "信用卡", "xìnyòngkǎ", "danh từ", "thẻ tín dụng", "可以用信用卡付钱吗？", "Kěyǐ yòng xìnyòngkǎ fùqián ma?", "Có thể thanh toán bằng thẻ tín dụng không?"],
      ["xiaochi", "小吃", "xiǎochī", "danh từ", "đồ ăn nhẹ; món ăn vặt", "这条街有很多小吃。", "Zhè tiáo jiē yǒu hěn duō xiǎochī.", "Con phố này có nhiều món ăn vặt."],
      ["siji", "司机", "sījī", "danh từ", "tài xế", "司机把我们送到了地铁站。", "Sījī bǎ wǒmen sòng dào le dìtiězhàn.", "Tài xế đưa chúng tôi đến ga tàu điện ngầm."]
    ]),
    grammar: grammar([
      ["Đưa ví dụ với 比如", "比如 + ví dụ / mệnh đề", "比如 giới thiệu một trường hợp cụ thể để minh họa cho điều vừa nói.", "很多动物，比如熊猫，都很可爱。", "Hěn duō dòngwù, bǐrú xióngmāo, dōu hěn kě'ài.", "Nhiều loài động vật, ví dụ như gấu trúc, đều rất đáng yêu."],
      ["从来 diễn tả ‘từ trước đến nay’", "从来 + 没 / 不 + động từ", "从来 thường kết hợp với phủ định để nói điều chưa từng xảy ra hoặc thói quen chưa từng có.", "我从来没坐过出租车。", "Wǒ cónglái méi zuòguo chūzūchē.", "Tôi chưa từng đi taxi."],
      ["Ước lượng với 大约 và 左右", "大约 + số lượng / thời gian; số lượng + 左右", "Hai từ dùng để ước lượng. 大约 đứng trước con số; 左右 thường đứng sau cụm số lượng.", "到地铁站大约要二十分钟。", "Dào dìtiězhàn dàyuē yào èrshí fēnzhōng.", "Đến ga tàu điện ngầm mất khoảng hai mươi phút."]
    ]),
    questions: [
      q(12, "example", "“比如” dùng để làm gì?", "Bǐrú", ["đưa ra ví dụ", "nói chưa từng", "nêu phương hướng"], "đưa ra ví dụ", "比如 giới thiệu một ví dụ để minh họa ý đang nói."),
      q(12, "never", "我 ___ 没坐过地铁。", "Wǒ ___ méi zuòguo dìtiě.", ["从来", "大约", "左右"], "从来", "从来 thường kết hợp với phủ định để nói chưa từng làm việc gì."),
      q(12, "approx-before", "从这里到地铁站 ___ 要十分钟。", "Cóng zhèlǐ dào dìtiězhàn ___ yào shí fēnzhōng.", ["大约", "师傅", "现金"], "大约", "大约 đứng trước cụm số lượng để nêu ước lượng."),
      q(12, "approx-after", "车站离这里二十分钟 ___。", "Chēzhàn lí zhèlǐ èrshí fēnzhōng ___.", ["左右", "从来", "比如"], "左右", "左右 đứng sau cụm thời gian hoặc số lượng để nói ‘khoảng’."),
      q(12, "destination", "“地铁站” là gì?", "Dìtiězhàn", ["ga tàu điện ngầm", "thẻ tín dụng", "đồ ăn nhẹ"], "ga tàu điện ngầm", "地铁 là tàu điện ngầm, 站 là nhà ga hoặc trạm.")
    ]
  }
];
