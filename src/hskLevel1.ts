import type { VocabularyItem } from "./data";

// The 300 entries labeled HSK (一级) in HSK-3.0-Syllabus.pdf, printed pp. 77–83.
// Syllabus supplies Hanzi, pinyin and part of speech. Vietnamese glosses and examples use the supplied HSK 3.0 workbook where an exact example exists; missing glosses/examples were added manually.
export const hsk3Level1Vocabulary: VocabularyItem[] = [
  {
    "id": "hsk3-l1-001",
    "hanzi": "爱",
    "pinyin": "ài",
    "meaning": "yêu; yêu thích",
    "partOfSpeech": "động từ",
    "example": "我爱妈妈。",
    "examplePinyin": "Wǒ ài māma.",
    "exampleMeaning": "Tôi yêu mẹ."
  },
  {
    "id": "hsk3-l1-002",
    "hanzi": "八",
    "pinyin": "bā",
    "meaning": "số 8",
    "partOfSpeech": "số từ",
    "example": "我有八个苹果。",
    "examplePinyin": "wǒ yǒu bāgè píngguǒ",
    "exampleMeaning": "Tôi có tám quả táo."
  },
  {
    "id": "hsk3-l1-003",
    "hanzi": "爸爸",
    "pinyin": "bàba",
    "meaning": "bố, ba, cha",
    "partOfSpeech": "danh từ",
    "example": "爸爸每天都很忙。",
    "examplePinyin": "bàba měitiān dū hěn máng",
    "exampleMeaning": "Bố tôi mỗi ngày đều rất bận rộn."
  },
  {
    "id": "hsk3-l1-004",
    "hanzi": "吧",
    "pinyin": "ba",
    "meaning": "nào, nhé, chứ, đi (trợ từ)",
    "partOfSpeech": "trợ từ",
    "example": "你来吧，我在等你。",
    "examplePinyin": "nǐ lái bā ， wǒ zài děng nǐ",
    "exampleMeaning": "Bạn đến đi, tôi đang đợi bạn."
  },
  {
    "id": "hsk3-l1-005",
    "hanzi": "白天",
    "pinyin": "báitiān",
    "meaning": "ban ngày",
    "partOfSpeech": "danh từ",
    "example": "白天我们去游玩。",
    "examplePinyin": "báitiān wǒmen qù yóuwán",
    "exampleMeaning": "Ban ngày chúng ta sẽ đi chơi."
  },
  {
    "id": "hsk3-l1-006",
    "hanzi": "百",
    "pinyin": "bǎi",
    "meaning": "một trăm",
    "partOfSpeech": "số từ",
    "example": "我有一百元。",
    "examplePinyin": "wǒ yǒu yībǎiyuán",
    "exampleMeaning": "Tôi có một trăm tệ."
  },
  {
    "id": "hsk3-l1-007",
    "hanzi": "半",
    "pinyin": "bàn",
    "meaning": "một nửa",
    "partOfSpeech": "số từ, (phó từ)",
    "example": "我们花了半个小时做作业。",
    "examplePinyin": "wǒmen huā le bànge xiǎoshí zuòzuòyè",
    "exampleMeaning": "Chúng tôi mất nửa tiếng làm bài tập."
  },
  {
    "id": "hsk3-l1-008",
    "hanzi": "包子",
    "pinyin": "bāozi",
    "meaning": "bánh bao",
    "partOfSpeech": "danh từ",
    "example": "他早餐吃了两个包子。",
    "examplePinyin": "tā zǎocān chī le liǎnggè bāozi",
    "exampleMeaning": "Anh ấy ăn hai chiếc bánh bao vào bữa sáng."
  },
  {
    "id": "hsk3-l1-009",
    "hanzi": "杯子",
    "pinyin": "bēizi",
    "meaning": "cốc, chén, ly",
    "partOfSpeech": "danh từ",
    "example": "这个杯子很漂亮。",
    "examplePinyin": "zhège bēizi hěnpiāoliàng",
    "exampleMeaning": "Cái cốc này rất đẹp."
  },
  {
    "id": "hsk3-l1-010",
    "hanzi": "本",
    "pinyin": "běn",
    "meaning": "cuốn, quyển, tập",
    "partOfSpeech": "lượng từ",
    "example": "这本书很有意思。",
    "examplePinyin": "zhè běnshū hěn yǒuyìsi",
    "exampleMeaning": "Cuốn sách này rất thú vị."
  },
  {
    "id": "hsk3-l1-011",
    "hanzi": "边",
    "pinyin": "biān",
    "meaning": "bên; cạnh",
    "partOfSpeech": "danh từ, hậu tố",
    "example": "学校在我家这边。",
    "examplePinyin": "Xuéxiào zài wǒ jiā zhèbiān.",
    "exampleMeaning": "Trường ở phía nhà tôi."
  },
  {
    "id": "hsk3-l1-012",
    "hanzi": "病",
    "pinyin": "bìng",
    "meaning": "bệnh",
    "partOfSpeech": "danh từ, động từ",
    "example": "他生病了，今天不能来。",
    "examplePinyin": "tā shēngbìng le ， jīntiān bùnéng lái",
    "exampleMeaning": "Anh ấy bị bệnh, hôm nay không thể đến."
  },
  {
    "id": "hsk3-l1-013",
    "hanzi": "不",
    "pinyin": "bù",
    "meaning": "không",
    "partOfSpeech": "phó từ",
    "example": "我不喜欢吃辣的食物。",
    "examplePinyin": "wǒ bù xǐhuan chī là de shíwù",
    "exampleMeaning": "Tôi không thích ăn đồ cay."
  },
  {
    "id": "hsk3-l1-014",
    "hanzi": "不客气",
    "pinyin": "bú kèqi",
    "meaning": "không cần khách khí",
    "partOfSpeech": "cụm đáp lời",
    "example": "谢谢你！——不客气。",
    "examplePinyin": "",
    "exampleMeaning": "Cảm ơn bạn! – Không có gì."
  },
  {
    "id": "hsk3-l1-015",
    "hanzi": "不要",
    "pinyin": "búyào",
    "meaning": "đừng; không muốn",
    "partOfSpeech": "phó từ",
    "example": "不要说话。",
    "examplePinyin": "Bùyào shuōhuà.",
    "exampleMeaning": "Đừng nói chuyện."
  },
  {
    "id": "hsk3-l1-016",
    "hanzi": "菜",
    "pinyin": "cài",
    "meaning": "đồ ăn, món ăn",
    "partOfSpeech": "danh từ",
    "example": "这个菜很好吃。",
    "examplePinyin": "zhège cài hěn hàochī",
    "exampleMeaning": "Món này rất ngon."
  },
  {
    "id": "hsk3-l1-017",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "trà",
    "partOfSpeech": "danh từ",
    "example": "他每天早上喝茶。",
    "examplePinyin": "tā měitiān zǎoshang hēchá",
    "exampleMeaning": "Anh ấy uống trà mỗi sáng."
  },
  {
    "id": "hsk3-l1-018",
    "hanzi": "唱",
    "pinyin": "chàng",
    "meaning": "hát",
    "partOfSpeech": "động từ",
    "example": "在派对上，大家一起唱歌。",
    "examplePinyin": "zài pàiduì shàng ， dàjiā yīqǐ chànggē",
    "exampleMeaning": "Tại bữa tiệc, mọi người cùng hát."
  },
  {
    "id": "hsk3-l1-019",
    "hanzi": "超市",
    "pinyin": "chāoshì",
    "meaning": "siêu thị",
    "partOfSpeech": "danh từ",
    "example": "我去超市买东西。",
    "examplePinyin": "Wǒ qù chāoshì mǎi dōngxi.",
    "exampleMeaning": "Tôi đi siêu thị mua đồ."
  },
  {
    "id": "hsk3-l1-020",
    "hanzi": "车",
    "pinyin": "chē",
    "meaning": "xe",
    "partOfSpeech": "danh từ",
    "example": "他开车去上班。",
    "examplePinyin": "tā kāichē qù shàngbān",
    "exampleMeaning": "Anh ấy lái xe đi làm."
  },
  {
    "id": "hsk3-l1-021",
    "hanzi": "吃",
    "pinyin": "chī",
    "meaning": "ăn",
    "partOfSpeech": "động từ",
    "example": "我们今天晚上吃意大利面。",
    "examplePinyin": "wǒmen jīntiān wǎnshàng chī yìdàlì miàn",
    "exampleMeaning": "Tối nay chúng tôi ăn mì Ý."
  },
  {
    "id": "hsk3-l1-022",
    "hanzi": "出租车",
    "pinyin": "chūzūchē",
    "meaning": "xe taxi",
    "partOfSpeech": "danh từ",
    "example": "我们坐出租车去吧。",
    "examplePinyin": "wǒmen zuò chūzūchē qù bā",
    "exampleMeaning": "Chúng ta đi bằng taxi nhé."
  },
  {
    "id": "hsk3-l1-023",
    "hanzi": "穿",
    "pinyin": "chuān",
    "meaning": "mặc",
    "partOfSpeech": "động từ",
    "example": "她穿了一件红色的衣服。",
    "examplePinyin": "tā chuān le yījiàn hóngsè de yīfú",
    "exampleMeaning": "Cô ấy mặc một chiếc áo màu đỏ."
  },
  {
    "id": "hsk3-l1-024",
    "hanzi": "打电话",
    "pinyin": "dǎ diànhuà",
    "meaning": "gọi điện",
    "partOfSpeech": "động từ",
    "example": "我需要打电话给我的朋友。",
    "examplePinyin": "wǒ xūyào dǎdiànhuà gěi wǒ de péngyou",
    "exampleMeaning": "Tôi cần gọi điện cho bạn của mình."
  },
  {
    "id": "hsk3-l1-025",
    "hanzi": "大",
    "pinyin": "dà",
    "meaning": "to, lớn",
    "partOfSpeech": "tính từ",
    "example": "他是个大明星。",
    "examplePinyin": "tā shì gè dà míngxīng",
    "exampleMeaning": "Anh ấy là một ngôi sao lớn."
  },
  {
    "id": "hsk3-l1-026",
    "hanzi": "大家",
    "pinyin": "dàjiā",
    "meaning": "mọi người",
    "partOfSpeech": "đại từ",
    "example": "大家好！",
    "examplePinyin": "Dàjiā hǎo!",
    "exampleMeaning": "Chào mọi người!"
  },
  {
    "id": "hsk3-l1-027",
    "hanzi": "大学",
    "pinyin": "dàxué",
    "meaning": "đại học",
    "partOfSpeech": "danh từ",
    "example": "我在大学学习中文。",
    "examplePinyin": "wǒ zài dàxué xuéxí zhōngwén",
    "exampleMeaning": "Tôi học tiếng Trung ở đại học."
  },
  {
    "id": "hsk3-l1-028",
    "hanzi": "大学生",
    "pinyin": "dàxuéshēng",
    "meaning": "sinh viên đại học",
    "partOfSpeech": "danh từ",
    "example": "她是一个大一的大学生。",
    "examplePinyin": "tā shì yīgè dàyī de dàxuéshēng",
    "exampleMeaning": "Cô ấy là sinh viên năm nhất."
  },
  {
    "id": "hsk3-l1-029",
    "hanzi": "到",
    "pinyin": "dào",
    "meaning": "đến, tới",
    "partOfSpeech": "động từ",
    "example": "我们到家了。",
    "examplePinyin": "wǒmen dàojiā le",
    "exampleMeaning": "Chúng tôi đã về nhà."
  },
  {
    "id": "hsk3-l1-030",
    "hanzi": "的",
    "pinyin": "de",
    "meaning": "của (biểu thị sự sở hữu)",
    "partOfSpeech": "trợ từ",
    "example": "我的书在这儿。",
    "examplePinyin": "Wǒ de shū zài zhèr.",
    "exampleMeaning": "Sách của tôi ở đây."
  },
  {
    "id": "hsk3-l1-031",
    "hanzi": "弟弟",
    "pinyin": "dìdi",
    "meaning": "em trai",
    "partOfSpeech": "danh từ",
    "example": "我的弟弟非常聪明。",
    "examplePinyin": "wǒ de dìdi fēicháng cōngming",
    "exampleMeaning": "Em trai tôi rất thông minh."
  },
  {
    "id": "hsk3-l1-032",
    "hanzi": "第",
    "pinyin": "dì",
    "meaning": "thứ … (số thứ tự)",
    "partOfSpeech": "tiền tố",
    "example": "他是我的第一位老师。",
    "examplePinyin": "tā shì wǒ de dìyīwèi lǎoshī",
    "exampleMeaning": "Ông ấy là giáo viên đầu tiên của tôi."
  },
  {
    "id": "hsk3-l1-033",
    "hanzi": "点",
    "pinyin": "diǎn",
    "meaning": "giờ",
    "partOfSpeech": "lượng từ, (danh từ)",
    "example": "现在几点？",
    "examplePinyin": "Xiànzài jǐ diǎn?",
    "exampleMeaning": "Bây giờ là mấy giờ?"
  },
  {
    "id": "hsk3-l1-034",
    "hanzi": "电话",
    "pinyin": "diànhuà",
    "meaning": "điện thoại",
    "partOfSpeech": "danh từ",
    "example": "我在打电话给我的朋友。",
    "examplePinyin": "wǒ zài dǎdiànhuà gěi wǒ de péngyou",
    "exampleMeaning": "Tôi đang gọi điện cho bạn của mình."
  },
  {
    "id": "hsk3-l1-035",
    "hanzi": "电脑",
    "pinyin": "diànnǎo",
    "meaning": "máy tính",
    "partOfSpeech": "danh từ",
    "example": "他在用电脑工作。",
    "examplePinyin": "tā zài yòng diànnǎo gōngzuò",
    "exampleMeaning": "Anh ấy đang làm việc trên máy tính."
  },
  {
    "id": "hsk3-l1-036",
    "hanzi": "电视",
    "pinyin": "diànshì",
    "meaning": "truyền hình; TV",
    "partOfSpeech": "danh từ",
    "example": "我喜欢看电视节目。",
    "examplePinyin": "wǒ xǐhuan kàn diànshìjiémù",
    "exampleMeaning": "Tôi thích xem các chương trình trên TV."
  },
  {
    "id": "hsk3-l1-037",
    "hanzi": "电影",
    "pinyin": "diànyǐng",
    "meaning": "điện ảnh, phim",
    "partOfSpeech": "danh từ",
    "example": "这部电影非常感人。",
    "examplePinyin": "zhèbù diànyǐng fēicháng gǎnrén",
    "exampleMeaning": "Bộ phim này rất cảm động."
  },
  {
    "id": "hsk3-l1-038",
    "hanzi": "电影院",
    "pinyin": "diànyǐngyuàn",
    "meaning": "rạp chiếu phim",
    "partOfSpeech": "danh từ",
    "example": "我们去电影院看电影吧。",
    "examplePinyin": "wǒmen qù diànyǐngyuàn kàn diànyǐngbā",
    "exampleMeaning": "Hãy đi rạp chiếu phim xem phim."
  },
  {
    "id": "hsk3-l1-039",
    "hanzi": "店",
    "pinyin": "diàn",
    "meaning": "cửa hàng; tiệm",
    "partOfSpeech": "danh từ",
    "example": "我在这家店买茶。",
    "examplePinyin": "Wǒ zài zhè jiā diàn mǎi chá.",
    "exampleMeaning": "Tôi mua trà ở cửa hàng này."
  },
  {
    "id": "hsk3-l1-040",
    "hanzi": "东西",
    "pinyin": "dōngxi",
    "meaning": "đồ đạc, đồ, vật",
    "partOfSpeech": "danh từ",
    "example": "我需要去买一些东西。",
    "examplePinyin": "wǒ xūyào qù mǎi yīxiē dōngxi",
    "exampleMeaning": "Tôi cần đi mua vài thứ."
  },
  {
    "id": "hsk3-l1-041",
    "hanzi": "都",
    "pinyin": "dōu",
    "meaning": "đều",
    "partOfSpeech": "phó từ",
    "example": "我们都很喜欢这本书。",
    "examplePinyin": "wǒmen dū hěn xǐhuan zhè běnshū",
    "exampleMeaning": "Chúng tôi đều rất thích cuốn sách này."
  },
  {
    "id": "hsk3-l1-042",
    "hanzi": "读",
    "pinyin": "dú",
    "meaning": "đọc",
    "partOfSpeech": "động từ",
    "example": "她费劲地读着石柱上的名字。",
    "examplePinyin": "tā fèijìn dìdú zhe shízhù shàng de míngzì",
    "exampleMeaning": "Cô ấy đọc tên trên cột đá một cách khó khăn."
  },
  {
    "id": "hsk3-l1-043",
    "hanzi": "读书",
    "pinyin": "dúshū",
    "meaning": "đọc sách",
    "partOfSpeech": "động từ",
    "example": "他喜欢在晚上读书。",
    "examplePinyin": "tā xǐhuan zài wǎnshàng dúshū",
    "exampleMeaning": "Anh ấy thích đọc sách vào buổi tối."
  },
  {
    "id": "hsk3-l1-044",
    "hanzi": "对",
    "pinyin": "duì",
    "meaning": "đúng",
    "partOfSpeech": "tính từ, giới từ, (động từ, lượng từ)",
    "example": "你对这件事情怎么看？",
    "examplePinyin": "nǐ duì zhèjiàn shìqing zěnme kàn",
    "exampleMeaning": "Bạn nghĩ sao về việc này?"
  },
  {
    "id": "hsk3-l1-045",
    "hanzi": "对不起",
    "pinyin": "duìbuqǐ",
    "meaning": "Xin lỗi",
    "partOfSpeech": "động từ",
    "example": "对不起，我来晚了。",
    "examplePinyin": "",
    "exampleMeaning": "Xin lỗi, tôi đến muộn rồi."
  },
  {
    "id": "hsk3-l1-046",
    "hanzi": "多",
    "pinyin": "duō",
    "meaning": "nhiều (đại từ nghi vấn) bao",
    "partOfSpeech": "tính từ, động từ, đại từ, (số từ, phó từ)",
    "example": "你有多高？",
    "examplePinyin": "nǐ yǒu duō gāo",
    "exampleMeaning": "Bạn cao bao nhiêu?"
  },
  {
    "id": "hsk3-l1-047",
    "hanzi": "多少",
    "pinyin": "duōshao",
    "meaning": "bao nhiêu",
    "partOfSpeech": "đại từ",
    "example": "这双鞋多少钱？",
    "examplePinyin": "zhèshuāngxié duōshǎo qián",
    "exampleMeaning": "Đôi giày này bao nhiêu tiền?"
  },
  {
    "id": "hsk3-l1-048",
    "hanzi": "儿子",
    "pinyin": "érzi",
    "meaning": "con trai",
    "partOfSpeech": "danh từ",
    "example": "他有一个小儿子。",
    "examplePinyin": "tā yǒu yīgè xiǎorzi",
    "exampleMeaning": "Anh ấy có một cậu con trai nhỏ."
  },
  {
    "id": "hsk3-l1-049",
    "hanzi": "二",
    "pinyin": "èr",
    "meaning": "số 2",
    "partOfSpeech": "số từ",
    "example": "她是家里的二女儿。",
    "examplePinyin": "tā shì jiālǐ de èrnǚr",
    "exampleMeaning": "Cô ấy là con gái thứ hai trong gia đình."
  },
  {
    "id": "hsk3-l1-050",
    "hanzi": "饭",
    "pinyin": "fàn",
    "meaning": "cơm",
    "partOfSpeech": "danh từ",
    "example": "他在家做饭。",
    "examplePinyin": "tā zàijiā zuòfàn",
    "exampleMeaning": "Anh ấy nấu ăn ở nhà."
  },
  {
    "id": "hsk3-l1-051",
    "hanzi": "饭店",
    "pinyin": "fàndiàn",
    "meaning": "quán ăn, nhà hàng",
    "partOfSpeech": "danh từ",
    "example": "我们去了一家很有名的饭店吃饭。",
    "examplePinyin": "wǒmen qù le yījiā hěn yǒumíng de fàndiàn chīfàn",
    "exampleMeaning": "Chúng tôi đến một nhà hàng nổi tiếng để ăn."
  },
  {
    "id": "hsk3-l1-052",
    "hanzi": "房间",
    "pinyin": "fángjiān",
    "meaning": "căn phòng",
    "partOfSpeech": "danh từ",
    "example": "她的房间布置得非常温馨。",
    "examplePinyin": "tā de fángjiān bùzhì dé fēicháng wēnxīn",
    "exampleMeaning": "Phòng của cô ấy được trang trí rất ấm cúng."
  },
  {
    "id": "hsk3-l1-053",
    "hanzi": "飞机",
    "pinyin": "fēijī",
    "meaning": "máy bay",
    "partOfSpeech": "danh từ",
    "example": "我们坐飞机去旅游。",
    "examplePinyin": "wǒmen zuòfēijī qù lǚyóu",
    "exampleMeaning": "Chúng tôi đi du lịch bằng máy bay."
  },
  {
    "id": "hsk3-l1-054",
    "hanzi": "非常",
    "pinyin": "fēicháng",
    "meaning": "vô cùng, hết sức, rất",
    "partOfSpeech": "phó từ",
    "example": "他非常喜欢这道菜。",
    "examplePinyin": "tā fēicháng xǐhuan zhè dàocài",
    "exampleMeaning": "Anh ấy rất thích món này."
  },
  {
    "id": "hsk3-l1-055",
    "hanzi": "分",
    "pinyin": "fēn",
    "meaning": "phút",
    "partOfSpeech": "lượng từ, (động từ, danh từ)",
    "example": "考试时他得了高分。",
    "examplePinyin": "kǎoshì shí tā dé le gāofēn",
    "exampleMeaning": "Trong kỳ thi, anh ấy đã đạt điểm cao."
  },
  {
    "id": "hsk3-l1-056",
    "hanzi": "分钟",
    "pinyin": "fēnzhōng",
    "meaning": "phút",
    "partOfSpeech": "lượng từ",
    "example": "我等了五分钟。",
    "examplePinyin": "wǒ děng le wǔfēnzhōng",
    "exampleMeaning": "Tôi đã đợi 5 phút."
  },
  {
    "id": "hsk3-l1-057",
    "hanzi": "高兴",
    "pinyin": "gāoxìng",
    "meaning": "vui vẻ, vui mừng",
    "partOfSpeech": "tính từ",
    "example": "我很高兴认识你",
    "examplePinyin": "wǒ hěn gāoxìng rènshi nǐ",
    "exampleMeaning": "Tôi rất vui khi gặp bạn"
  },
  {
    "id": "hsk3-l1-058",
    "hanzi": "哥哥",
    "pinyin": "gēge",
    "meaning": "anh trai",
    "partOfSpeech": "danh từ",
    "example": "我的哥哥在北京",
    "examplePinyin": "wǒ de gēge zài běijīng",
    "exampleMeaning": "Anh trai tôi ở Bắc Kinh"
  },
  {
    "id": "hsk3-l1-059",
    "hanzi": "歌",
    "pinyin": "gē",
    "meaning": "bài hát",
    "partOfSpeech": "danh từ",
    "example": "这首歌很好听",
    "examplePinyin": "zhè shǒugē hěn hǎotīng",
    "exampleMeaning": "Bài hát này rất hay"
  },
  {
    "id": "hsk3-l1-060",
    "hanzi": "个",
    "pinyin": "gè",
    "meaning": "cái",
    "partOfSpeech": "lượng từ",
    "example": "我想买一个苹果",
    "examplePinyin": "wǒ xiǎng mǎi yīgè píngguǒ",
    "exampleMeaning": "Tôi muốn mua một quả táo"
  },
  {
    "id": "hsk3-l1-061",
    "hanzi": "给",
    "pinyin": "gěi",
    "meaning": "cho",
    "partOfSpeech": "động từ, (giới từ)",
    "example": "请把书给我",
    "examplePinyin": "qǐng bǎ shū gěi wǒ",
    "exampleMeaning": "Hãy đưa cho tôi cuốn sách"
  },
  {
    "id": "hsk3-l1-062",
    "hanzi": "工作",
    "pinyin": "gōngzuò",
    "meaning": "công việc",
    "partOfSpeech": "động từ, danh từ",
    "example": "我在这家公司工作",
    "examplePinyin": "wǒ zài zhèjiā gōngsī gōngzuò",
    "exampleMeaning": "Tôi làm việc ở công ty này"
  },
  {
    "id": "hsk3-l1-063",
    "hanzi": "公司",
    "pinyin": "gōngsī",
    "meaning": "công ty",
    "partOfSpeech": "danh từ",
    "example": "他在公司工作。",
    "examplePinyin": "Tā zài gōngsī gōngzuò.",
    "exampleMeaning": "Anh ấy làm việc ở công ty."
  },
  {
    "id": "hsk3-l1-064",
    "hanzi": "狗",
    "pinyin": "gǒu",
    "meaning": "con chó",
    "partOfSpeech": "danh từ",
    "example": "我养了一只狗。",
    "examplePinyin": "wǒyǎng le yīzhī gǒu",
    "exampleMeaning": "Tôi nuôi một con chó."
  },
  {
    "id": "hsk3-l1-065",
    "hanzi": "贵",
    "pinyin": "guì",
    "meaning": "đắt",
    "partOfSpeech": "tính từ",
    "example": "这个手机很贵",
    "examplePinyin": "zhège shǒujī hěn guì",
    "exampleMeaning": "Chiếc điện thoại này rất đắt"
  },
  {
    "id": "hsk3-l1-066",
    "hanzi": "国",
    "pinyin": "guó",
    "meaning": "đất nước, nước nhà, Tổ",
    "partOfSpeech": "danh từ",
    "example": "我爱我的国家",
    "examplePinyin": "wǒ ài wǒ de guójiā",
    "exampleMeaning": "Tôi yêu đất nước của mình"
  },
  {
    "id": "hsk3-l1-067",
    "hanzi": "还",
    "pinyin": "hái",
    "meaning": "vẫn, còn",
    "partOfSpeech": "phó từ",
    "example": "我还没吃饭",
    "examplePinyin": "wǒ huán méi chīfàn",
    "exampleMeaning": "Tôi vẫn chưa ăn cơm"
  },
  {
    "id": "hsk3-l1-068",
    "hanzi": "孩子",
    "pinyin": "háizi",
    "meaning": "đứa trẻ, con (tôi)",
    "partOfSpeech": "danh từ",
    "example": "孩子们在玩游戏",
    "examplePinyin": "háizi men zài wányóuxì",
    "exampleMeaning": "Bọn trẻ đang chơi trò chơi"
  },
  {
    "id": "hsk3-l1-069",
    "hanzi": "汉语",
    "pinyin": "Hànyǔ",
    "meaning": "Tiếng Trung",
    "partOfSpeech": "danh từ",
    "example": "我在学汉语。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi đang học tiếng Trung."
  },
  {
    "id": "hsk3-l1-070",
    "hanzi": "汉字",
    "pinyin": "Hànzì",
    "meaning": "chữ Hán",
    "partOfSpeech": "danh từ",
    "example": "这个汉字很难写",
    "examplePinyin": "zhège hànzì hěnnán xiě",
    "exampleMeaning": "Chữ Hán này rất khó viết"
  },
  {
    "id": "hsk3-l1-071",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "tốt, đẹp",
    "partOfSpeech": "tính từ, (phó từ), (động từ)",
    "example": "今天天气很好",
    "examplePinyin": "jīntiāntiānqì hěn hǎo",
    "exampleMeaning": "Hôm nay thời tiết rất tốt"
  },
  {
    "id": "hsk3-l1-072",
    "hanzi": "好吃",
    "pinyin": "hǎochī",
    "meaning": "ngon",
    "partOfSpeech": "tính từ",
    "example": "这道菜很好吃",
    "examplePinyin": "zhè dàocài hěn hàochī",
    "exampleMeaning": "Món này rất ngon"
  },
  {
    "id": "hsk3-l1-073",
    "hanzi": "好看",
    "pinyin": "hǎokàn",
    "meaning": "đẹp, xinh, hay",
    "partOfSpeech": "tính từ",
    "example": "这本书很好看",
    "examplePinyin": "zhè běnshū hěn hǎokàn",
    "exampleMeaning": "Quyển sách này rất hay"
  },
  {
    "id": "hsk3-l1-074",
    "hanzi": "好听",
    "pinyin": "hǎotīng",
    "meaning": "êm tai, du dương, dễ nghe",
    "partOfSpeech": "tính từ",
    "example": "这首歌很好听",
    "examplePinyin": "zhè shǒugē hěn hǎotīng",
    "exampleMeaning": "Bài hát này rất hay"
  },
  {
    "id": "hsk3-l1-075",
    "hanzi": "好玩儿",
    "pinyin": "hǎowánr",
    "meaning": "(chơi) vui",
    "partOfSpeech": "tính từ",
    "example": "动物园很好玩儿",
    "examplePinyin": "dòngwùyuán hěn hǎowánr",
    "exampleMeaning": "Sở thú rất vui"
  },
  {
    "id": "hsk3-l1-076",
    "hanzi": "号",
    "pinyin": "hào",
    "meaning": "ngày",
    "partOfSpeech": "danh từ, lượng từ",
    "example": "你的电话号码是多少",
    "examplePinyin": "nǐ de diànhuàhàomǎ shì duōshǎo",
    "exampleMeaning": "Số điện thoại của bạn là bao nhiêu"
  },
  {
    "id": "hsk3-l1-077",
    "hanzi": "喝",
    "pinyin": "hē",
    "meaning": "uống",
    "partOfSpeech": "động từ",
    "example": "我想喝水",
    "examplePinyin": "wǒ xiǎng hēshuǐ",
    "exampleMeaning": "Tôi muốn uống nước"
  },
  {
    "id": "hsk3-l1-078",
    "hanzi": "和",
    "pinyin": "hé",
    "meaning": "và",
    "partOfSpeech": "giới từ, liên từ",
    "example": "我喜欢和朋友聊天",
    "examplePinyin": "wǒ xǐhuan hé péngyou liáotiān",
    "exampleMeaning": "Tôi thích nói chuyện với bạn bè"
  },
  {
    "id": "hsk3-l1-079",
    "hanzi": "很",
    "pinyin": "hěn",
    "meaning": "rất",
    "partOfSpeech": "phó từ",
    "example": "我很喜欢这部电影",
    "examplePinyin": "wǒ hěn xǐhuan zhèbù diànyǐng",
    "exampleMeaning": "Tôi rất thích bộ phim này"
  },
  {
    "id": "hsk3-l1-080",
    "hanzi": "后",
    "pinyin": "hòu",
    "meaning": "sau",
    "partOfSpeech": "danh từ",
    "example": "他在我后面",
    "examplePinyin": "tā zài wǒ hòumiàn",
    "exampleMeaning": "Anh ấy ở phía sau tôi"
  },
  {
    "id": "hsk3-l1-081",
    "hanzi": "回",
    "pinyin": "huí",
    "meaning": "quay lại, về",
    "partOfSpeech": "động từ, (lượng từ)",
    "example": "我明天回家",
    "examplePinyin": "wǒ míngtiān huíjiā",
    "exampleMeaning": "Ngày mai tôi về nhà"
  },
  {
    "id": "hsk3-l1-082",
    "hanzi": "会",
    "pinyin": "huì",
    "meaning": "sẽ, biết làm",
    "partOfSpeech": "động từ",
    "example": "我会说汉语",
    "examplePinyin": "wǒhuì shuō hànyǔ",
    "exampleMeaning": "Tôi biết nói tiếng Trung"
  },
  {
    "id": "hsk3-l1-083",
    "hanzi": "火车",
    "pinyin": "huǒchē",
    "meaning": "xe lửa",
    "partOfSpeech": "danh từ",
    "example": "我坐火车去上海",
    "examplePinyin": "wǒ zuòhuǒchē qù shànghǎi",
    "exampleMeaning": "Tôi đi tàu hỏa đến Thượng Hải"
  },
  {
    "id": "hsk3-l1-084",
    "hanzi": "鸡蛋",
    "pinyin": "jīdàn",
    "meaning": "trứng gà",
    "partOfSpeech": "danh từ",
    "example": "我早餐吃了两个鸡蛋",
    "examplePinyin": "wǒ zǎocān chī le liǎnggè jīdàn",
    "exampleMeaning": "Tôi ăn hai quả trứng vào bữa sáng"
  },
  {
    "id": "hsk3-l1-085",
    "hanzi": "几",
    "pinyin": "jǐ",
    "meaning": "mấy, vài",
    "partOfSpeech": "đại từ, số từ",
    "example": "你有几个朋友",
    "examplePinyin": "nǐ yǒu jǐge péngyou",
    "exampleMeaning": "Bạn có mấy người bạn"
  },
  {
    "id": "hsk3-l1-086",
    "hanzi": "家",
    "pinyin": "jiā",
    "meaning": "nhà",
    "partOfSpeech": "danh từ, lượng từ, (hậu tố)",
    "example": "我的家在北京",
    "examplePinyin": "wǒ de jiā zài běijīng",
    "exampleMeaning": "Nhà tôi ở Bắc Kinh"
  },
  {
    "id": "hsk3-l1-087",
    "hanzi": "家人",
    "pinyin": "jiārén",
    "meaning": "người nhà, người trong đình",
    "partOfSpeech": "danh từ",
    "example": "我的家人都很支持我",
    "examplePinyin": "wǒ de jiārén dū hěn zhīchí wǒ",
    "exampleMeaning": "Gia đình tôi đều rất ủng hộ tôi"
  },
  {
    "id": "hsk3-l1-088",
    "hanzi": "见",
    "pinyin": "jiàn",
    "meaning": "gặp, thấy",
    "partOfSpeech": "động từ",
    "example": "很高兴见到你",
    "examplePinyin": "hěn gāoxìng jiàndào nǐ",
    "exampleMeaning": "Rất vui được gặp bạn"
  },
  {
    "id": "hsk3-l1-089",
    "hanzi": "件",
    "pinyin": "jiàn",
    "meaning": "lượng từ cho quần áo, sự việc",
    "partOfSpeech": "lượng từ",
    "example": "我买了一件衣服。",
    "examplePinyin": "Wǒ mǎi le yí jiàn yīfu.",
    "exampleMeaning": "Tôi mua một chiếc áo."
  },
  {
    "id": "hsk3-l1-090",
    "hanzi": "饺子",
    "pinyin": "jiǎozi",
    "meaning": "bánh chẻo; sủi cảo",
    "partOfSpeech": "danh từ",
    "example": "我喜欢吃饺子。",
    "examplePinyin": "Wǒ xǐhuan chī jiǎozi.",
    "exampleMeaning": "Tôi thích ăn bánh chẻo."
  },
  {
    "id": "hsk3-l1-091",
    "hanzi": "叫",
    "pinyin": "jiào",
    "meaning": "gọi là",
    "partOfSpeech": "động từ, (giới từ)",
    "example": "我叫李月。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi tên là Lý Nguyệt."
  },
  {
    "id": "hsk3-l1-092",
    "hanzi": "姐姐",
    "pinyin": "jiějie",
    "meaning": "chị gái",
    "partOfSpeech": "danh từ",
    "example": "我姐姐比我大两岁",
    "examplePinyin": "wǒ jiějie bǐ wǒ dà liǎngsuì",
    "exampleMeaning": "Chị gái tôi lớn hơn tôi hai tuổi"
  },
  {
    "id": "hsk3-l1-093",
    "hanzi": "今年",
    "pinyin": "jīnnián",
    "meaning": "năm nay",
    "partOfSpeech": "danh từ",
    "example": "我今年二十岁",
    "examplePinyin": "wǒ jīnnián èrshísuì",
    "exampleMeaning": "Năm nay tôi 20 tuổi"
  },
  {
    "id": "hsk3-l1-094",
    "hanzi": "今天",
    "pinyin": "jīntiān",
    "meaning": "ngày hôm nay",
    "partOfSpeech": "danh từ",
    "example": "今天天气很好",
    "examplePinyin": "jīntiāntiānqì hěn hǎo",
    "exampleMeaning": "Hôm nay thời tiết rất đẹp"
  },
  {
    "id": "hsk3-l1-095",
    "hanzi": "九",
    "pinyin": "jiǔ",
    "meaning": "số 9",
    "partOfSpeech": "số từ",
    "example": "现在是九点",
    "examplePinyin": "xiànzài shì jiǔdiǎn",
    "exampleMeaning": "Bây giờ là chín giờ"
  },
  {
    "id": "hsk3-l1-096",
    "hanzi": "觉得",
    "pinyin": "juéde",
    "meaning": "cảm thấy",
    "partOfSpeech": "động từ",
    "example": "我觉得这个很好",
    "examplePinyin": "wǒ juéde zhège hěn hǎo",
    "exampleMeaning": "Tôi cảm thấy cái này rất tốt"
  },
  {
    "id": "hsk3-l1-097",
    "hanzi": "开",
    "pinyin": "kāi",
    "meaning": "mở",
    "partOfSpeech": "động từ",
    "example": "请开门",
    "examplePinyin": "qǐng kāimén",
    "exampleMeaning": "Hãy mở cửa"
  },
  {
    "id": "hsk3-l1-098",
    "hanzi": "开车",
    "pinyin": "kāichē",
    "meaning": "lái xe",
    "partOfSpeech": "động từ",
    "example": "今天我开车去上班。",
    "examplePinyin": "jīntiān wǒ kāichē qù shàngbān",
    "exampleMeaning": "Hôm nay tôi lái xe đi làm."
  },
  {
    "id": "hsk3-l1-099",
    "hanzi": "看",
    "pinyin": "kàn",
    "meaning": "nhìn, xem, ngắm",
    "partOfSpeech": "động từ",
    "example": "我喜欢看书。",
    "examplePinyin": "wǒ xǐhuan kànshū",
    "exampleMeaning": "Tôi thích đọc sách."
  },
  {
    "id": "hsk3-l1-100",
    "hanzi": "看病",
    "pinyin": "kànbìng",
    "meaning": "khám bệnh",
    "partOfSpeech": "động từ",
    "example": "我需要去看病。",
    "examplePinyin": "wǒ xūyào qù kànbìng",
    "exampleMeaning": "Tôi cần phải đi khám bệnh."
  },
  {
    "id": "hsk3-l1-101",
    "hanzi": "看见",
    "pinyin": "kànjiàn",
    "meaning": "nhìn thấy",
    "partOfSpeech": "động từ",
    "example": "你看见那只鸟了吗？",
    "examplePinyin": "nǐ kànjiàn nà zhǐ niǎo le ma",
    "exampleMeaning": "Bạn có thấy con chim đó không?"
  },
  {
    "id": "hsk3-l1-102",
    "hanzi": "可以",
    "pinyin": "kěyǐ",
    "meaning": "có thể; được phép",
    "partOfSpeech": "động từ, tính từ",
    "example": "你可以坐这儿。",
    "examplePinyin": "Nǐ kěyǐ zuò zhèr.",
    "exampleMeaning": "Bạn có thể ngồi đây."
  },
  {
    "id": "hsk3-l1-103",
    "hanzi": "课",
    "pinyin": "kè",
    "meaning": "tiết (học)",
    "partOfSpeech": "danh từ",
    "example": "今天的课很有意思。",
    "examplePinyin": "jīntiān de kè hěn yǒuyìsi",
    "exampleMeaning": "Tiết học hôm nay rất thú vị."
  },
  {
    "id": "hsk3-l1-104",
    "hanzi": "口",
    "pinyin": "kǒu",
    "meaning": "lượng từ chỉ người trong gia đình",
    "partOfSpeech": "danh từ, lượng từ",
    "example": "他张开口说话。",
    "examplePinyin": "tā zhāng kāikǒu shuōhuà",
    "exampleMeaning": "Anh ấy mở miệng để nói."
  },
  {
    "id": "hsk3-l1-105",
    "hanzi": "块",
    "pinyin": "kuài",
    "meaning": "tệ (đơn vị tiền tệ)",
    "partOfSpeech": "lượng từ",
    "example": "我要一块蛋糕。",
    "examplePinyin": "wǒyào yīkuài dàngāo",
    "exampleMeaning": "Tôi muốn một miếng bánh."
  },
  {
    "id": "hsk3-l1-106",
    "hanzi": "来",
    "pinyin": "lái",
    "meaning": "đến, tới",
    "partOfSpeech": "động từ",
    "example": "他要来我家。",
    "examplePinyin": "tā yào lái wǒjiā",
    "exampleMeaning": "Anh ấy sẽ đến nhà tôi."
  },
  {
    "id": "hsk3-l1-107",
    "hanzi": "老师",
    "pinyin": "lǎoshī",
    "meaning": "giáo viên",
    "partOfSpeech": "danh từ",
    "example": "他是汉语老师。",
    "examplePinyin": "",
    "exampleMeaning": "Thầy ấy là giáo viên tiếng Trung."
  },
  {
    "id": "hsk3-l1-108",
    "hanzi": "了",
    "pinyin": "le",
    "meaning": "rồi, trợ từ biểu thị sự thay đổi",
    "partOfSpeech": "trợ từ",
    "example": "我吃了午饭。",
    "examplePinyin": "wǒ chī le wǔfàn",
    "exampleMeaning": "Tôi đã ăn trưa."
  },
  {
    "id": "hsk3-l1-109",
    "hanzi": "冷",
    "pinyin": "lěng",
    "meaning": "lạnh",
    "partOfSpeech": "tính từ",
    "example": "今天天气很冷。",
    "examplePinyin": "jīntiāntiānqì hěn lěng",
    "exampleMeaning": "Hôm nay thời tiết rất lạnh."
  },
  {
    "id": "hsk3-l1-110",
    "hanzi": "里",
    "pinyin": "lǐ",
    "meaning": "trong, bên trong",
    "partOfSpeech": "danh từ",
    "example": "我在家里。",
    "examplePinyin": "wǒ zài jiālǐ",
    "exampleMeaning": "Tôi ở trong nhà."
  },
  {
    "id": "hsk3-l1-111",
    "hanzi": "两",
    "pinyin": "liǎng",
    "meaning": "hai",
    "partOfSpeech": "số từ",
    "example": "我有两本书。",
    "examplePinyin": "wǒ yǒu liǎngběnshū",
    "exampleMeaning": "Tôi có hai cuốn sách."
  },
  {
    "id": "hsk3-l1-112",
    "hanzi": "零",
    "pinyin": "líng",
    "meaning": "số 0",
    "partOfSpeech": "số từ",
    "example": "零下五度。",
    "examplePinyin": "língxià wǔdù",
    "exampleMeaning": "Âm năm độ."
  },
  {
    "id": "hsk3-l1-113",
    "hanzi": "六",
    "pinyin": "liù",
    "meaning": "số 6",
    "partOfSpeech": "số từ",
    "example": "我六岁的时候学会了游泳。",
    "examplePinyin": "wǒ liùsuì de shíhou xuéhuì le yóuyǒng",
    "exampleMeaning": "Tôi học bơi khi sáu tuổi."
  },
  {
    "id": "hsk3-l1-114",
    "hanzi": "妈妈",
    "pinyin": "māma",
    "meaning": "mẹ",
    "partOfSpeech": "danh từ",
    "example": "妈妈正在做饭。",
    "examplePinyin": "māma zhèngzài zuòfàn",
    "exampleMeaning": "Mẹ đang nấu ăn."
  },
  {
    "id": "hsk3-l1-115",
    "hanzi": "吗",
    "pinyin": "ma",
    "meaning": "không, à",
    "partOfSpeech": "trợ từ",
    "example": "你是老师吗？",
    "examplePinyin": "",
    "exampleMeaning": "Bạn là giáo viên à?"
  },
  {
    "id": "hsk3-l1-116",
    "hanzi": "买",
    "pinyin": "mǎi",
    "meaning": "mua",
    "partOfSpeech": "động từ",
    "example": "我想买一本书。",
    "examplePinyin": "wǒ xiǎng mǎi yī běnshū",
    "exampleMeaning": "Tôi muốn mua một quyển sách."
  },
  {
    "id": "hsk3-l1-117",
    "hanzi": "卖",
    "pinyin": "mài",
    "meaning": "bán",
    "partOfSpeech": "động từ",
    "example": "这家店卖茶。",
    "examplePinyin": "Zhè jiā diàn mài chá.",
    "exampleMeaning": "Cửa hàng này bán trà."
  },
  {
    "id": "hsk3-l1-118",
    "hanzi": "忙",
    "pinyin": "máng",
    "meaning": "bận, bận rộn",
    "partOfSpeech": "tính từ, động từ",
    "example": "我今天很忙。",
    "examplePinyin": "wǒ jīntiān hěn máng",
    "exampleMeaning": "Hôm nay tôi rất bận."
  },
  {
    "id": "hsk3-l1-119",
    "hanzi": "猫",
    "pinyin": "māo",
    "meaning": "mèo",
    "partOfSpeech": "danh từ",
    "example": "她的猫很可爱。",
    "examplePinyin": "tā de māo hěn kěài",
    "exampleMeaning": "Con mèo của cô ấy rất đáng yêu."
  },
  {
    "id": "hsk3-l1-120",
    "hanzi": "没关系",
    "pinyin": "méi guānxi",
    "meaning": "Không có gì",
    "partOfSpeech": "cụm đáp lời",
    "example": "没关系，我也刚到。",
    "examplePinyin": "",
    "exampleMeaning": "Không sao, tôi cũng vừa tới."
  },
  {
    "id": "hsk3-l1-121",
    "hanzi": "没事",
    "pinyin": "méishì",
    "meaning": "không sao; không có việc gì",
    "partOfSpeech": "động từ",
    "example": "我没事，谢谢。",
    "examplePinyin": "Wǒ méi shì, xièxie.",
    "exampleMeaning": "Tôi không sao, cảm ơn."
  },
  {
    "id": "hsk3-l1-122",
    "hanzi": "没有",
    "pinyin": "méiyǒu",
    "meaning": "không có",
    "partOfSpeech": "động từ, phó từ",
    "example": "我没有钱。",
    "examplePinyin": "wǒ méiyǒu qián",
    "exampleMeaning": "Tôi không có tiền."
  },
  {
    "id": "hsk3-l1-123",
    "hanzi": "妹妹",
    "pinyin": "mèimei",
    "meaning": "em gái",
    "partOfSpeech": "danh từ",
    "example": "我有一个妹妹。",
    "examplePinyin": "wǒ yǒu yīgè mèimei",
    "exampleMeaning": "Tôi có một em gái."
  },
  {
    "id": "hsk3-l1-124",
    "hanzi": "们",
    "pinyin": "men",
    "meaning": "từ chỉ số nhiều",
    "partOfSpeech": "hậu tố",
    "example": "我们是学生。",
    "examplePinyin": "wǒmen shì xuésheng",
    "exampleMeaning": "Chúng tôi là sinh viên."
  },
  {
    "id": "hsk3-l1-125",
    "hanzi": "米饭",
    "pinyin": "mǐfàn",
    "meaning": "cơm",
    "partOfSpeech": "danh từ",
    "example": "我要一碗米饭。",
    "examplePinyin": "wǒyào yìwǎn mǐfàn",
    "exampleMeaning": "Tôi muốn một bát cơm."
  },
  {
    "id": "hsk3-l1-126",
    "hanzi": "面包",
    "pinyin": "miànbāo",
    "meaning": "bánh mì",
    "partOfSpeech": "danh từ",
    "example": "我喜欢吃面包。",
    "examplePinyin": "wǒ xǐhuan chī miànbāo",
    "exampleMeaning": "Tôi thích ăn bánh mì."
  },
  {
    "id": "hsk3-l1-127",
    "hanzi": "面条儿",
    "pinyin": "miàntiáor",
    "meaning": "mì sợi",
    "partOfSpeech": "danh từ",
    "example": "这碗面条儿很好吃。",
    "examplePinyin": "zhèwǎn miàntiáor hěn hàochī",
    "exampleMeaning": "Bát mì này rất ngon."
  },
  {
    "id": "hsk3-l1-128",
    "hanzi": "名字",
    "pinyin": "míngzi",
    "meaning": "tên",
    "partOfSpeech": "danh từ",
    "example": "你的名字是什么？",
    "examplePinyin": "",
    "exampleMeaning": "Tên bạn là gì?"
  },
  {
    "id": "hsk3-l1-129",
    "hanzi": "明年",
    "pinyin": "míngnián",
    "meaning": "năm sau, năm tới",
    "partOfSpeech": "danh từ",
    "example": "明年我会去旅行。",
    "examplePinyin": "míngnián wǒhuì qù lǚxíng",
    "exampleMeaning": "Năm sau tôi sẽ đi du lịch."
  },
  {
    "id": "hsk3-l1-130",
    "hanzi": "明天",
    "pinyin": "míngtiān",
    "meaning": "ngày mai",
    "partOfSpeech": "danh từ",
    "example": "明天会下雨吗？",
    "examplePinyin": "míngtiān huì xiàyǔ ma",
    "exampleMeaning": "Ngày mai sẽ mưa phải không?"
  },
  {
    "id": "hsk3-l1-131",
    "hanzi": "哪",
    "pinyin": "nǎ",
    "meaning": "nào",
    "partOfSpeech": "đại từ",
    "example": "你去哪里？",
    "examplePinyin": "nǐ qù nǎlǐ",
    "exampleMeaning": "Bạn đi đâu?"
  },
  {
    "id": "hsk3-l1-132",
    "hanzi": "哪个",
    "pinyin": "nǎge",
    "meaning": "cái nào; người nào",
    "partOfSpeech": "đại từ",
    "example": "你要哪个？",
    "examplePinyin": "Nǐ yào nǎge?",
    "exampleMeaning": "Bạn muốn cái nào?"
  },
  {
    "id": "hsk3-l1-133",
    "hanzi": "哪里",
    "pinyin": "nǎlǐ",
    "meaning": "đâu, ở đâu, ở chỗ nào",
    "partOfSpeech": "đại từ",
    "example": "哪里有厕所？",
    "examplePinyin": "nǎlǐ yǒu cèsuǒ",
    "exampleMeaning": "Ở đâu có nhà vệ sinh?"
  },
  {
    "id": "hsk3-l1-134",
    "hanzi": "哪儿",
    "pinyin": "nǎr",
    "meaning": "đâu, ở đâu",
    "partOfSpeech": "đại từ",
    "example": "你在哪儿？",
    "examplePinyin": "nǐ zài nǎr",
    "exampleMeaning": "Bạn ở đâu?"
  },
  {
    "id": "hsk3-l1-135",
    "hanzi": "哪些",
    "pinyin": "nǎxiē",
    "meaning": "những … nào",
    "partOfSpeech": "đại từ",
    "example": "哪些水果你喜欢？",
    "examplePinyin": "nǎxiē shuǐguǒ nǐ xǐhuan",
    "exampleMeaning": "Bạn thích những loại trái cây nào?"
  },
  {
    "id": "hsk3-l1-136",
    "hanzi": "那",
    "pinyin": "nà",
    "meaning": "kia, ấy, vậy, vậy thì",
    "partOfSpeech": "đại từ, (liên từ)",
    "example": "那本书很好。",
    "examplePinyin": "nàběnshū hěn hǎo",
    "exampleMeaning": "Quyển sách đó rất hay."
  },
  {
    "id": "hsk3-l1-137",
    "hanzi": "那边",
    "pinyin": "nàbiān",
    "meaning": "bên kia",
    "partOfSpeech": "đại từ",
    "example": "那边是我的家。",
    "examplePinyin": "nàbian shì wǒ de jiā",
    "exampleMeaning": "Ở bên kia là nhà của tôi."
  },
  {
    "id": "hsk3-l1-138",
    "hanzi": "那个",
    "pinyin": "nàge",
    "meaning": "cái kia; người đó",
    "partOfSpeech": "đại từ",
    "example": "那个是我的书。",
    "examplePinyin": "Nàge shì wǒ de shū.",
    "exampleMeaning": "Cái kia là sách của tôi."
  },
  {
    "id": "hsk3-l1-139",
    "hanzi": "那里",
    "pinyin": "nàlǐ",
    "meaning": "ở đó, nơi đó",
    "partOfSpeech": "đại từ",
    "example": "我在那里等你。",
    "examplePinyin": "wǒ zài nàli děng nǐ",
    "exampleMeaning": "Tôi đang đợi bạn ở đó."
  },
  {
    "id": "hsk3-l1-140",
    "hanzi": "那儿",
    "pinyin": "nàr",
    "meaning": "ở đó, nơi đó",
    "partOfSpeech": "đại từ",
    "example": "我在那儿等你。",
    "examplePinyin": "wǒ zài nàr děng nǐ",
    "exampleMeaning": "Tôi đang đợi bạn ở đó."
  },
  {
    "id": "hsk3-l1-141",
    "hanzi": "那些",
    "pinyin": "nàxiē",
    "meaning": "những … ấy, những",
    "partOfSpeech": "đại từ",
    "example": "那些人是谁？",
    "examplePinyin": "nàxiē rén shì shéi",
    "exampleMeaning": "Những người đó là ai?"
  },
  {
    "id": "hsk3-l1-142",
    "hanzi": "男",
    "pinyin": "nán",
    "meaning": "nam giới",
    "partOfSpeech": "tính từ",
    "example": "他是男学生。",
    "examplePinyin": "",
    "exampleMeaning": "Cậu ấy là học sinh nam."
  },
  {
    "id": "hsk3-l1-143",
    "hanzi": "男朋友",
    "pinyin": "nánpéngyou",
    "meaning": "bạn trai",
    "partOfSpeech": "danh từ",
    "example": "她有一个男朋友。",
    "examplePinyin": "tā yǒu yīgè nánpéngyou",
    "exampleMeaning": "Cô ấy có một bạn trai."
  },
  {
    "id": "hsk3-l1-144",
    "hanzi": "呢",
    "pinyin": "ne",
    "meaning": "đâu, thế, nhỉ, vậy…",
    "partOfSpeech": "trợ từ",
    "example": "你好吗？我呢？",
    "examplePinyin": "nǐhǎo ma ？ wǒ ne",
    "exampleMeaning": "Bạn khỏe không? Còn tôi thì sao?"
  },
  {
    "id": "hsk3-l1-145",
    "hanzi": "能",
    "pinyin": "néng",
    "meaning": "có thể",
    "partOfSpeech": "động từ",
    "example": "我能帮你吗？",
    "examplePinyin": "wǒnéng bāng nǐ ma",
    "exampleMeaning": "Tôi có thể giúp bạn không?"
  },
  {
    "id": "hsk3-l1-146",
    "hanzi": "你",
    "pinyin": "nǐ",
    "meaning": "anh, chị, bạn, …",
    "partOfSpeech": "đại từ",
    "example": "你喜欢这个吗？",
    "examplePinyin": "nǐ xǐhuan zhège ma",
    "exampleMeaning": "Bạn có thích cái này không?"
  },
  {
    "id": "hsk3-l1-147",
    "hanzi": "你好",
    "pinyin": "nǐ hǎo",
    "meaning": "xin chào",
    "partOfSpeech": "cụm chào hỏi",
    "example": "你好，我叫小明。",
    "examplePinyin": "Nǐ hǎo, wǒ jiào Xiǎomíng.",
    "exampleMeaning": "Xin chào, tôi tên Tiểu Minh."
  },
  {
    "id": "hsk3-l1-148",
    "hanzi": "你们",
    "pinyin": "nǐmen",
    "meaning": "các anh, các chị, các bạn",
    "partOfSpeech": "đại từ",
    "example": "你们今天要去哪里？",
    "examplePinyin": "nǐmen jīntiān yào qù nǎlǐ",
    "exampleMeaning": "Hôm nay các bạn sẽ đi đâu?"
  },
  {
    "id": "hsk3-l1-149",
    "hanzi": "年",
    "pinyin": "nián",
    "meaning": "năm",
    "partOfSpeech": "danh từ, lượng từ",
    "example": "今年我25岁。",
    "examplePinyin": "jīnnián wǒ èrwǔ suì",
    "exampleMeaning": "Năm nay tôi 25 tuổi."
  },
  {
    "id": "hsk3-l1-150",
    "hanzi": "您",
    "pinyin": "nín",
    "meaning": "ngài, ông, bà (thể hiệntrọng)",
    "partOfSpeech": "đại từ",
    "example": "您好，您怎么了？",
    "examplePinyin": "nínhǎo ， nín zěnme le",
    "exampleMeaning": "Xin chào, ngài có chuyện gì?"
  },
  {
    "id": "hsk3-l1-151",
    "hanzi": "牛奶",
    "pinyin": "niúnǎi",
    "meaning": "sữa bò",
    "partOfSpeech": "danh từ",
    "example": "我每天喝牛奶。",
    "examplePinyin": "wǒ měitiān hēniúnǎi",
    "exampleMeaning": "Tôi uống sữa mỗi ngày."
  },
  {
    "id": "hsk3-l1-152",
    "hanzi": "女",
    "pinyin": "nǚ",
    "meaning": "nữ giới",
    "partOfSpeech": "tính từ",
    "example": "她是女老师。",
    "examplePinyin": "",
    "exampleMeaning": "Cô ấy là giáo viên nữ."
  },
  {
    "id": "hsk3-l1-153",
    "hanzi": "女儿",
    "pinyin": "nǚ’ér",
    "meaning": "con gái",
    "partOfSpeech": "danh từ",
    "example": "她是我的女儿。",
    "examplePinyin": "tā shì wǒ de nǚér",
    "exampleMeaning": "Cô ấy là con gái của tôi."
  },
  {
    "id": "hsk3-l1-154",
    "hanzi": "女朋友",
    "pinyin": "nǚpéngyou",
    "meaning": "bạn gái",
    "partOfSpeech": "danh từ",
    "example": "我有一个女朋友。",
    "examplePinyin": "wǒ yǒu yīgè nǚpéngyou",
    "exampleMeaning": "Tôi có một bạn gái."
  },
  {
    "id": "hsk3-l1-155",
    "hanzi": "女士",
    "pinyin": "nǚshì",
    "meaning": "quý cô; quý bà",
    "partOfSpeech": "danh từ",
    "example": "王女士是老师。",
    "examplePinyin": "Wáng nǚshì shì lǎoshī.",
    "exampleMeaning": "Bà Vương là giáo viên."
  },
  {
    "id": "hsk3-l1-156",
    "hanzi": "朋友",
    "pinyin": "péngyou",
    "meaning": "bạn bè",
    "partOfSpeech": "danh từ",
    "example": "她是我的朋友。",
    "examplePinyin": "",
    "exampleMeaning": "Cô ấy là bạn của tôi."
  },
  {
    "id": "hsk3-l1-157",
    "hanzi": "便宜",
    "pinyin": "piányi",
    "meaning": "rẻ",
    "partOfSpeech": "tính từ",
    "example": "这个很便宜。",
    "examplePinyin": "Zhège hěn piányi.",
    "exampleMeaning": "Cái này rất rẻ."
  },
  {
    "id": "hsk3-l1-158",
    "hanzi": "漂亮",
    "pinyin": "piàoliang",
    "meaning": "xinh đẹp",
    "partOfSpeech": "tính từ",
    "example": "这朵花真漂亮。",
    "examplePinyin": "zhè duǒhuā zhēn piàoliang",
    "exampleMeaning": "Bông hoa này thật đẹp."
  },
  {
    "id": "hsk3-l1-159",
    "hanzi": "苹果",
    "pinyin": "píngguǒ",
    "meaning": "quả táo",
    "partOfSpeech": "danh từ",
    "example": "我买了几个苹果。",
    "examplePinyin": "wǒ mǎi le jǐge píngguǒ",
    "exampleMeaning": "Tôi đã mua vài quả táo."
  },
  {
    "id": "hsk3-l1-160",
    "hanzi": "七",
    "pinyin": "qī",
    "meaning": "số 7",
    "partOfSpeech": "số từ",
    "example": "我有七个苹果。",
    "examplePinyin": "wǒ yǒu qīgè píngguǒ",
    "exampleMeaning": "Tôi có bảy quả táo."
  },
  {
    "id": "hsk3-l1-161",
    "hanzi": "起床",
    "pinyin": "qǐchuáng",
    "meaning": "thức dậy, ngủ dậy",
    "partOfSpeech": "động từ",
    "example": "他每天六点起床。",
    "examplePinyin": "tā měitiān liùdiǎn qǐchuáng",
    "exampleMeaning": "Anh ấy dậy lúc sáu giờ mỗi ngày."
  },
  {
    "id": "hsk3-l1-162",
    "hanzi": "千",
    "pinyin": "qiān",
    "meaning": "nghìn",
    "partOfSpeech": "số từ",
    "example": "这本书一千元。",
    "examplePinyin": "Zhè běn shū yì qiān yuán.",
    "exampleMeaning": "Quyển sách này giá một nghìn tệ."
  },
  {
    "id": "hsk3-l1-163",
    "hanzi": "前",
    "pinyin": "qián",
    "meaning": "trước",
    "partOfSpeech": "danh từ",
    "example": "前面有一个商店。",
    "examplePinyin": "qiánmiàn yǒu yīgè shāngdiàn",
    "exampleMeaning": "Phía trước có một cửa hàng."
  },
  {
    "id": "hsk3-l1-164",
    "hanzi": "钱",
    "pinyin": "qián",
    "meaning": "tiền",
    "partOfSpeech": "danh từ",
    "example": "我没有钱。",
    "examplePinyin": "wǒ méiyǒu qián",
    "exampleMeaning": "Tôi không có tiền."
  },
  {
    "id": "hsk3-l1-165",
    "hanzi": "请",
    "pinyin": "qǐng",
    "meaning": "mời",
    "partOfSpeech": "động từ",
    "example": "请你帮我一下。",
    "examplePinyin": "qǐng nǐ bāng wǒ yīxià",
    "exampleMeaning": "Xin bạn giúp tôi một chút."
  },
  {
    "id": "hsk3-l1-166",
    "hanzi": "请问",
    "pinyin": "qǐngwèn",
    "meaning": "xin hỏi",
    "partOfSpeech": "động từ",
    "example": "请问，厕所在哪里？",
    "examplePinyin": "qǐngwèn ， cèsuǒ zài nǎlǐ",
    "exampleMeaning": "Xin hỏi, nhà vệ sinh ở đâu?"
  },
  {
    "id": "hsk3-l1-167",
    "hanzi": "去",
    "pinyin": "qù",
    "meaning": "đi",
    "partOfSpeech": "động từ",
    "example": "我想去旅游。",
    "examplePinyin": "wǒ xiǎng qù lǚyóu",
    "exampleMeaning": "Tôi muốn đi du lịch."
  },
  {
    "id": "hsk3-l1-168",
    "hanzi": "去年",
    "pinyin": "qùnián",
    "meaning": "năm ngoái, năm",
    "partOfSpeech": "danh từ",
    "example": "去年我去了中国。",
    "examplePinyin": "qùnián wǒ qù le zhōngguó",
    "exampleMeaning": "Năm ngoái tôi đã đi Trung Quốc."
  },
  {
    "id": "hsk3-l1-169",
    "hanzi": "热",
    "pinyin": "rè",
    "meaning": "nóng",
    "partOfSpeech": "tính từ",
    "example": "今天很热。",
    "examplePinyin": "jīntiān hěn rè",
    "exampleMeaning": "Hôm nay rất nóng."
  },
  {
    "id": "hsk3-l1-170",
    "hanzi": "人",
    "pinyin": "rén",
    "meaning": "mọi người",
    "partOfSpeech": "danh từ",
    "example": "中国人很多。",
    "examplePinyin": "",
    "exampleMeaning": "Người Trung Quốc rất nhiều."
  },
  {
    "id": "hsk3-l1-171",
    "hanzi": "认识",
    "pinyin": "rènshi",
    "meaning": "biết, quen",
    "partOfSpeech": "động từ",
    "example": "我认识他。",
    "examplePinyin": "wǒ rènshi tā",
    "exampleMeaning": "Tôi biết anh ấy."
  },
  {
    "id": "hsk3-l1-172",
    "hanzi": "日",
    "pinyin": "rì",
    "meaning": "ngày",
    "partOfSpeech": "lượng từ, (danh từ)",
    "example": "今天是几月几日？",
    "examplePinyin": "jīntiān shì jǐyuè jǐrì",
    "exampleMeaning": "Hôm nay là ngày mấy tháng mấy?"
  },
  {
    "id": "hsk3-l1-173",
    "hanzi": "三",
    "pinyin": "sān",
    "meaning": "số 3",
    "partOfSpeech": "số từ",
    "example": "三是一个奇数。",
    "examplePinyin": "sānshì yīgè jīshù",
    "exampleMeaning": "Ba là một số lẻ."
  },
  {
    "id": "hsk3-l1-174",
    "hanzi": "商店",
    "pinyin": "shāngdiàn",
    "meaning": "tiệm tạp hóa, cửa hàng",
    "partOfSpeech": "danh từ",
    "example": "我去商店买东西。",
    "examplePinyin": "wǒ qù shāngdiàn mǎi dōngxi",
    "exampleMeaning": "Tôi đi đến cửa hàng để mua đồ."
  },
  {
    "id": "hsk3-l1-175",
    "hanzi": "上",
    "pinyin": "shàng",
    "meaning": "trên",
    "partOfSpeech": "danh từ, động từ",
    "example": "我在上课。",
    "examplePinyin": "wǒ zài shàngkè",
    "exampleMeaning": "Tôi đang học."
  },
  {
    "id": "hsk3-l1-176",
    "hanzi": "上班",
    "pinyin": "shàngbān",
    "meaning": "đi làm",
    "partOfSpeech": "động từ",
    "example": "我每天八点上班。",
    "examplePinyin": "wǒ měitiān bādiǎn shàngbān",
    "exampleMeaning": "Tôi đi làm lúc tám giờ mỗi ngày."
  },
  {
    "id": "hsk3-l1-177",
    "hanzi": "上课",
    "pinyin": "shàngkè",
    "meaning": "vào lớp, đi học",
    "partOfSpeech": "động từ",
    "example": "我们马上要上课了。",
    "examplePinyin": "wǒmen mǎshàng yào shàngkè le",
    "exampleMeaning": "Chúng ta sắp có tiết học rồi."
  },
  {
    "id": "hsk3-l1-178",
    "hanzi": "上午",
    "pinyin": "shàngwǔ",
    "meaning": "buổi sáng",
    "partOfSpeech": "danh từ",
    "example": "我上午有一个会议。",
    "examplePinyin": "wǒ shàngwǔ yǒu yīgè huìyì",
    "exampleMeaning": "Tôi có một cuộc họp vào buổi sáng."
  },
  {
    "id": "hsk3-l1-179",
    "hanzi": "上学",
    "pinyin": "shàngxué",
    "meaning": "(đang) đi học",
    "partOfSpeech": "động từ",
    "example": "孩子们八点上学。",
    "examplePinyin": "háizi men bādiǎn shàngxué",
    "exampleMeaning": "Bọn trẻ đi học lúc tám giờ."
  },
  {
    "id": "hsk3-l1-180",
    "hanzi": "少",
    "pinyin": "shǎo",
    "meaning": "ít, thiếu",
    "partOfSpeech": "tính từ, động từ",
    "example": "我们需要少吃糖。",
    "examplePinyin": "wǒmen xūyào shǎo chītáng",
    "exampleMeaning": "Chúng ta cần ăn ít đường lại."
  },
  {
    "id": "hsk3-l1-181",
    "hanzi": "谁",
    "pinyin": "shéi/shuí",
    "meaning": "Ai",
    "partOfSpeech": "đại từ",
    "example": "他是谁？",
    "examplePinyin": "",
    "exampleMeaning": "Anh ấy là ai?"
  },
  {
    "id": "hsk3-l1-182",
    "hanzi": "什么",
    "pinyin": "shénme",
    "meaning": "Cái gì",
    "partOfSpeech": "đại từ",
    "example": "这是什么？",
    "examplePinyin": "",
    "exampleMeaning": "Đây là cái gì?"
  },
  {
    "id": "hsk3-l1-183",
    "hanzi": "生病",
    "pinyin": "shēngbìng",
    "meaning": "đổ bệnh, bị ốm",
    "partOfSpeech": "động từ",
    "example": "他最近生病了。",
    "examplePinyin": "tā zuìjìn shēngbìng le",
    "exampleMeaning": "Gần đây anh ấy bị ốm."
  },
  {
    "id": "hsk3-l1-184",
    "hanzi": "十",
    "pinyin": "shí",
    "meaning": "số 10",
    "partOfSpeech": "số từ",
    "example": "我有十本书。",
    "examplePinyin": "wǒ yǒu shí běnshū",
    "exampleMeaning": "Tôi có mười quyển sách."
  },
  {
    "id": "hsk3-l1-185",
    "hanzi": "时候",
    "pinyin": "shíhou",
    "meaning": "thời gian, lúc",
    "partOfSpeech": "danh từ",
    "example": "你什么时候来？",
    "examplePinyin": "nǐ shénme shíhou lái",
    "exampleMeaning": "Khi nào bạn đến?"
  },
  {
    "id": "hsk3-l1-186",
    "hanzi": "时间",
    "pinyin": "shíjiān",
    "meaning": "thời gian",
    "partOfSpeech": "danh từ",
    "example": "你有时间吗？",
    "examplePinyin": "nǐ yǒu shíjiān ma",
    "exampleMeaning": "Bạn có thời gian không?"
  },
  {
    "id": "hsk3-l1-187",
    "hanzi": "事",
    "pinyin": "shì",
    "meaning": "chuyện, việc",
    "partOfSpeech": "danh từ",
    "example": "我有很多事要做。",
    "examplePinyin": "wǒ yǒu hěnduō shìyào zuò",
    "exampleMeaning": "Tôi có nhiều việc phải làm."
  },
  {
    "id": "hsk3-l1-188",
    "hanzi": "是",
    "pinyin": "shì",
    "meaning": "là",
    "partOfSpeech": "động từ",
    "example": "我是老师。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi là giáo viên."
  },
  {
    "id": "hsk3-l1-189",
    "hanzi": "手机",
    "pinyin": "shǒujī",
    "meaning": "điện thoại di động",
    "partOfSpeech": "danh từ",
    "example": "我买了一部新手机。",
    "examplePinyin": "wǒ mǎi le yībù xīnshǒujī",
    "exampleMeaning": "Tôi đã mua một chiếc điện thoại mới."
  },
  {
    "id": "hsk3-l1-190",
    "hanzi": "书",
    "pinyin": "shū",
    "meaning": "Sách",
    "partOfSpeech": "danh từ",
    "example": "我有一本书。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi có một quyển sách."
  },
  {
    "id": "hsk3-l1-191",
    "hanzi": "书店",
    "pinyin": "shūdiàn",
    "meaning": "cửa hàng sách, tiệm",
    "partOfSpeech": "danh từ",
    "example": "我在书店买书。",
    "examplePinyin": "wǒ zài shūdiàn mǎi shū",
    "exampleMeaning": "Tôi mua sách ở cửa hàng sách."
  },
  {
    "id": "hsk3-l1-192",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "nước",
    "partOfSpeech": "danh từ",
    "example": "请给我一杯水。",
    "examplePinyin": "qǐng gěi wǒ yībēi shuǐ",
    "exampleMeaning": "Xin hãy cho tôi một cốc nước."
  },
  {
    "id": "hsk3-l1-193",
    "hanzi": "水果",
    "pinyin": "shuǐguǒ",
    "meaning": "hoa quả",
    "partOfSpeech": "danh từ",
    "example": "她喜欢吃水果。",
    "examplePinyin": "tā xǐhuan chīshuǐguǒ",
    "exampleMeaning": "Cô ấy thích ăn trái cây."
  },
  {
    "id": "hsk3-l1-194",
    "hanzi": "睡",
    "pinyin": "shuì",
    "meaning": "ngủ",
    "partOfSpeech": "động từ",
    "example": "我想去睡觉。",
    "examplePinyin": "wǒ xiǎng qù shuìjiào",
    "exampleMeaning": "Tôi muốn đi ngủ."
  },
  {
    "id": "hsk3-l1-195",
    "hanzi": "睡觉",
    "pinyin": "shuìjiào",
    "meaning": "ngủ",
    "partOfSpeech": "động từ",
    "example": "她每天晚上十点睡觉。",
    "examplePinyin": "tā měitiānwǎnshàng shídiǎn shuìjiào",
    "exampleMeaning": "Cô ấy ngủ lúc mười giờ tối mỗi ngày."
  },
  {
    "id": "hsk3-l1-196",
    "hanzi": "说",
    "pinyin": "shuō",
    "meaning": "nói",
    "partOfSpeech": "động từ",
    "example": "他会说英语。",
    "examplePinyin": "tāhuì shuō yīngyǔ",
    "exampleMeaning": "Anh ấy có thể nói tiếng Anh."
  },
  {
    "id": "hsk3-l1-197",
    "hanzi": "说话",
    "pinyin": "shuōhuà",
    "meaning": "nói, trò chuyện",
    "partOfSpeech": "động từ",
    "example": "他们在说话。",
    "examplePinyin": "tāmen zài shuōhuà",
    "exampleMeaning": "Họ đang nói chuyện."
  },
  {
    "id": "hsk3-l1-198",
    "hanzi": "四",
    "pinyin": "sì",
    "meaning": "số 4",
    "partOfSpeech": "số từ",
    "example": "四是一个偶数。",
    "examplePinyin": "sìshì yīgè ǒushù",
    "exampleMeaning": "Bốn là một số chẵn."
  },
  {
    "id": "hsk3-l1-199",
    "hanzi": "岁",
    "pinyin": "suì",
    "meaning": "tuổi",
    "partOfSpeech": "lượng từ",
    "example": "她今年十岁。",
    "examplePinyin": "tā jīnnián shísuì",
    "exampleMeaning": "Cô ấy năm nay mười tuổi."
  },
  {
    "id": "hsk3-l1-200",
    "hanzi": "他",
    "pinyin": "tā",
    "meaning": "Anh ta",
    "partOfSpeech": "đại từ",
    "example": "他是我的朋友。",
    "examplePinyin": "",
    "exampleMeaning": "Anh ấy là bạn của tôi."
  },
  {
    "id": "hsk3-l1-201",
    "hanzi": "他们",
    "pinyin": "tāmen",
    "meaning": "các anh ấy, bọn họ (nam)",
    "partOfSpeech": "đại từ",
    "example": "他们在公园里玩。",
    "examplePinyin": "tāmen zài gōngyuán lǐ wán",
    "exampleMeaning": "Họ đang chơi trong công viên."
  },
  {
    "id": "hsk3-l1-202",
    "hanzi": "它",
    "pinyin": "tā",
    "meaning": "Nó",
    "partOfSpeech": "đại từ",
    "example": "它是一只猫。",
    "examplePinyin": "",
    "exampleMeaning": "Nó là một con mèo."
  },
  {
    "id": "hsk3-l1-203",
    "hanzi": "它们",
    "pinyin": "tāmen",
    "meaning": "chúng; chúng nó (chỉ vật)",
    "partOfSpeech": "đại từ",
    "example": "它们在这儿。",
    "examplePinyin": "Tāmen zài zhèr.",
    "exampleMeaning": "Chúng ở đây."
  },
  {
    "id": "hsk3-l1-204",
    "hanzi": "她",
    "pinyin": "tā",
    "meaning": "cô ấy",
    "partOfSpeech": "đại từ",
    "example": "她是老师。",
    "examplePinyin": "",
    "exampleMeaning": "Cô ấy là giáo viên."
  },
  {
    "id": "hsk3-l1-205",
    "hanzi": "她们",
    "pinyin": "tāmen",
    "meaning": "các cô ấy",
    "partOfSpeech": "đại từ",
    "example": "她们正在学习汉语。",
    "examplePinyin": "tāmen zhèngzài xuéxí hànyǔ",
    "exampleMeaning": "Họ đang học tiếng Trung."
  },
  {
    "id": "hsk3-l1-206",
    "hanzi": "太",
    "pinyin": "tài",
    "meaning": "quá",
    "partOfSpeech": "phó từ",
    "example": "这个太贵了。",
    "examplePinyin": "zhège tàiguì le",
    "exampleMeaning": "Cái này quá đắt."
  },
  {
    "id": "hsk3-l1-207",
    "hanzi": "天",
    "pinyin": "tiān",
    "meaning": "trời",
    "partOfSpeech": "danh từ, lượng từ",
    "example": "今天天气很好。",
    "examplePinyin": "jīntiāntiānqì hěn hǎo",
    "exampleMeaning": "Thời tiết hôm nay rất đẹp."
  },
  {
    "id": "hsk3-l1-208",
    "hanzi": "天气",
    "pinyin": "tiānqì",
    "meaning": "thời tiết",
    "partOfSpeech": "danh từ",
    "example": "昨天的天气很糟糕。",
    "examplePinyin": "zuótiān de tiānqì hěn zāogāo",
    "exampleMeaning": "Thời tiết hôm qua rất tệ."
  },
  {
    "id": "hsk3-l1-209",
    "hanzi": "听",
    "pinyin": "tīng",
    "meaning": "nghe",
    "partOfSpeech": "động từ",
    "example": "我喜欢听音乐。",
    "examplePinyin": "wǒ xǐhuan tīng yīnyuè",
    "exampleMeaning": "Tôi thích nghe nhạc."
  },
  {
    "id": "hsk3-l1-210",
    "hanzi": "听见",
    "pinyin": "tīngjiàn",
    "meaning": "nghe thấy",
    "partOfSpeech": "động từ",
    "example": "我听见门铃响了。",
    "examplePinyin": "wǒ tīngjiàn ménlíng xiǎng le",
    "exampleMeaning": "Tôi nghe thấy tiếng chuông cửa."
  },
  {
    "id": "hsk3-l1-211",
    "hanzi": "同学",
    "pinyin": "tóngxué",
    "meaning": "bạn cùng lớp",
    "partOfSpeech": "danh từ",
    "example": "他是我的同学。",
    "examplePinyin": "",
    "exampleMeaning": "Anh ấy là bạn cùng lớp của tôi."
  },
  {
    "id": "hsk3-l1-212",
    "hanzi": "外",
    "pinyin": "wài",
    "meaning": "ngoài",
    "partOfSpeech": "danh từ",
    "example": "我住在城市外。",
    "examplePinyin": "wǒ zhù zài chéngshì wài",
    "exampleMeaning": "Tôi sống ở ngoài thành phố."
  },
  {
    "id": "hsk3-l1-213",
    "hanzi": "外边",
    "pinyin": "wàibian",
    "meaning": "bên ngoài",
    "partOfSpeech": "danh từ",
    "example": "小猫在房子外边。",
    "examplePinyin": "xiǎomāo zài fángzi wàibian",
    "exampleMeaning": "Con mèo ở bên ngoài ngôi nhà."
  },
  {
    "id": "hsk3-l1-214",
    "hanzi": "玩",
    "pinyin": "wán",
    "meaning": "chơi",
    "partOfSpeech": "động từ",
    "example": "我们去公园玩。",
    "examplePinyin": "Wǒmen qù gōngyuán wán.",
    "exampleMeaning": "Chúng ta đi công viên chơi."
  },
  {
    "id": "hsk3-l1-215",
    "hanzi": "晚",
    "pinyin": "wǎn",
    "meaning": "buổi tối, muộn",
    "partOfSpeech": "tính từ",
    "example": "今天我回家晚了。",
    "examplePinyin": "jīntiān wǒ huíjiā wǎn le",
    "exampleMeaning": "Hôm nay tôi về nhà muộn."
  },
  {
    "id": "hsk3-l1-216",
    "hanzi": "晚饭",
    "pinyin": "wǎnfàn",
    "meaning": "cơm tối, bữa tối",
    "partOfSpeech": "danh từ",
    "example": "我们一起吃晚饭吧。",
    "examplePinyin": "wǒmen yīqǐ chīwǎnfàn bā",
    "exampleMeaning": "Chúng ta cùng ăn tối nhé."
  },
  {
    "id": "hsk3-l1-217",
    "hanzi": "晚上",
    "pinyin": "wǎnshang",
    "meaning": "buổi tối",
    "partOfSpeech": "danh từ",
    "example": "晚上天气很凉快。",
    "examplePinyin": "wǎnshàng tiānqì hěn liángkuai",
    "exampleMeaning": "Thời tiết buổi tối rất mát mẻ."
  },
  {
    "id": "hsk3-l1-218",
    "hanzi": "喂",
    "pinyin": "wèi",
    "meaning": "alo",
    "partOfSpeech": "thán từ",
    "example": "他正在喂狗。",
    "examplePinyin": "tā zhèngzài wèigǒu",
    "exampleMeaning": "Anh ấy đang cho chó ăn."
  },
  {
    "id": "hsk3-l1-219",
    "hanzi": "问",
    "pinyin": "wèn",
    "meaning": "hỏi",
    "partOfSpeech": "động từ",
    "example": "我想问你一个问题。",
    "examplePinyin": "wǒ xiǎng wèn nǐ yīgè wèntí",
    "exampleMeaning": "Tôi muốn hỏi bạn một câu hỏi."
  },
  {
    "id": "hsk3-l1-220",
    "hanzi": "问题",
    "pinyin": "wèntí",
    "meaning": "vấn đề; câu hỏi",
    "partOfSpeech": "danh từ",
    "example": "我有一个问题。",
    "examplePinyin": "Wǒ yǒu yí ge wèntí.",
    "exampleMeaning": "Tôi có một câu hỏi."
  },
  {
    "id": "hsk3-l1-221",
    "hanzi": "我",
    "pinyin": "wǒ",
    "meaning": "TÔI",
    "partOfSpeech": "đại từ",
    "example": "我是中国人。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi là người Trung Quốc."
  },
  {
    "id": "hsk3-l1-222",
    "hanzi": "我们",
    "pinyin": "wǒmen",
    "meaning": "chúng ta",
    "partOfSpeech": "đại từ",
    "example": "我们是学生。",
    "examplePinyin": "",
    "exampleMeaning": "Chúng tôi là học sinh."
  },
  {
    "id": "hsk3-l1-223",
    "hanzi": "五",
    "pinyin": "wǔ",
    "meaning": "số 5",
    "partOfSpeech": "số từ",
    "example": "我家有五口人。",
    "examplePinyin": "wǒjiā yǒu wǔkǒu rén",
    "exampleMeaning": "Gia đình tôi có năm người."
  },
  {
    "id": "hsk3-l1-224",
    "hanzi": "午饭",
    "pinyin": "wǔfàn",
    "meaning": "bữa trưa",
    "partOfSpeech": "danh từ",
    "example": "我们十二点吃午饭。",
    "examplePinyin": "wǒmen shíèrdiǎn chī wǔfàn",
    "exampleMeaning": "Chúng tôi ăn trưa lúc 12 giờ."
  },
  {
    "id": "hsk3-l1-225",
    "hanzi": "喜欢",
    "pinyin": "xǐhuan",
    "meaning": "thích, được yêu thích",
    "partOfSpeech": "động từ",
    "example": "我喜欢听音乐。",
    "examplePinyin": "wǒ xǐhuan tīng yīnyuè",
    "exampleMeaning": "Tôi thích nghe nhạc."
  },
  {
    "id": "hsk3-l1-226",
    "hanzi": "下",
    "pinyin": "xià",
    "meaning": "xuống dưới bên dưới",
    "partOfSpeech": "danh từ, động từ, lượng từ",
    "example": "他下楼去了。",
    "examplePinyin": "tā xiàlóuqù le",
    "exampleMeaning": "Anh ấy đi xuống lầu rồi."
  },
  {
    "id": "hsk3-l1-227",
    "hanzi": "下班",
    "pinyin": "xiàbān",
    "meaning": "tan làm",
    "partOfSpeech": "động từ",
    "example": "我每天五点下班。",
    "examplePinyin": "wǒ měitiān wǔdiǎn xiàbān",
    "exampleMeaning": "Tôi tan làm lúc 5 giờ mỗi ngày."
  },
  {
    "id": "hsk3-l1-228",
    "hanzi": "下课",
    "pinyin": "xiàkè",
    "meaning": "tan học",
    "partOfSpeech": "động từ",
    "example": "下课后我们去吃饭。",
    "examplePinyin": "xiàkèhòu wǒmen qù chīfàn",
    "exampleMeaning": "Sau khi tan học chúng ta đi ăn nhé."
  },
  {
    "id": "hsk3-l1-229",
    "hanzi": "下午",
    "pinyin": "xiàwǔ",
    "meaning": "buổi chiều",
    "partOfSpeech": "danh từ",
    "example": "下午我有一个会议。",
    "examplePinyin": "xiàwǔ wǒ yǒu yīgè huìyì",
    "exampleMeaning": "Chiều nay tôi có một cuộc họp."
  },
  {
    "id": "hsk3-l1-230",
    "hanzi": "下雨",
    "pinyin": "xià yǔ",
    "meaning": "đổ mưa",
    "partOfSpeech": "động từ",
    "example": "今天下雨了。",
    "examplePinyin": "Jīntiān xiàyǔ le.",
    "exampleMeaning": "Hôm nay trời mưa rồi."
  },
  {
    "id": "hsk3-l1-231",
    "hanzi": "先生",
    "pinyin": "xiānsheng",
    "meaning": "quý ông (gọi tôn kính)",
    "partOfSpeech": "danh từ",
    "example": "这位先生是我的老师。",
    "examplePinyin": "zhèwèi xiānsheng shì wǒ de lǎoshī",
    "exampleMeaning": "Vị tiên sinh này là thầy của tôi."
  },
  {
    "id": "hsk3-l1-232",
    "hanzi": "现在",
    "pinyin": "xiànzài",
    "meaning": "hiện tại, bây giờ",
    "partOfSpeech": "danh từ",
    "example": "现在几点了？",
    "examplePinyin": "xiànzài jǐdiǎn le",
    "exampleMeaning": "Bây giờ là mấy giờ?"
  },
  {
    "id": "hsk3-l1-233",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "muốn, nhớ",
    "partOfSpeech": "động từ",
    "example": "我想去旅游。",
    "examplePinyin": "wǒ xiǎng qù lǚyóu",
    "exampleMeaning": "Tôi muốn đi du lịch."
  },
  {
    "id": "hsk3-l1-234",
    "hanzi": "小",
    "pinyin": "xiǎo",
    "meaning": "nhỏ, bé",
    "partOfSpeech": "tính từ, tiền tố",
    "example": "这个苹果很小。",
    "examplePinyin": "zhège píngguǒ hěnxiǎo",
    "exampleMeaning": "Quả táo này rất nhỏ."
  },
  {
    "id": "hsk3-l1-235",
    "hanzi": "小朋友",
    "pinyin": "xiǎopéngyǒu",
    "meaning": "trẻ em, bạn nhỏ",
    "partOfSpeech": "danh từ",
    "example": "小朋友们都很可爱。",
    "examplePinyin": "xiǎopéngyǒu men dū hěn kěài",
    "exampleMeaning": "Các bạn nhỏ đều rất dễ thương."
  },
  {
    "id": "hsk3-l1-236",
    "hanzi": "小时",
    "pinyin": "xiǎoshí",
    "meaning": "tiếng, giờ đồng hồ",
    "partOfSpeech": "danh từ",
    "example": "他跑了一个小时。",
    "examplePinyin": "tā pǎo le yīgè xiǎoshí",
    "exampleMeaning": "Anh ấy đã chạy một tiếng đồng hồ."
  },
  {
    "id": "hsk3-l1-237",
    "hanzi": "小学",
    "pinyin": "xiǎoxué",
    "meaning": "bậc tiểu học",
    "partOfSpeech": "danh từ",
    "example": "我弟弟上小学了。",
    "examplePinyin": "wǒ dìdi shàng xiǎoxué le",
    "exampleMeaning": "Em trai tôi đã vào tiểu học."
  },
  {
    "id": "hsk3-l1-238",
    "hanzi": "小学生",
    "pinyin": "xiǎoxuéshēng",
    "meaning": "học sinh tiểu học",
    "partOfSpeech": "danh từ",
    "example": "我妹妹是小学生。",
    "examplePinyin": "wǒ mèimei shì xiǎoxuéshēng",
    "exampleMeaning": "Em gái tôi là học sinh tiểu học."
  },
  {
    "id": "hsk3-l1-239",
    "hanzi": "些",
    "pinyin": "xiē",
    "meaning": "chút, vài",
    "partOfSpeech": "lượng từ",
    "example": "我要买些水果。",
    "examplePinyin": "wǒyào mǎixiē shuǐguǒ",
    "exampleMeaning": "Tôi muốn mua một ít trái cây."
  },
  {
    "id": "hsk3-l1-240",
    "hanzi": "写",
    "pinyin": "xiě",
    "meaning": "viết",
    "partOfSpeech": "động từ",
    "example": "我在写作业。",
    "examplePinyin": "wǒ zài xiě zuòyè",
    "exampleMeaning": "Tôi đang làm bài tập."
  },
  {
    "id": "hsk3-l1-241",
    "hanzi": "谢谢",
    "pinyin": "xièxie",
    "meaning": "cảm ơn",
    "partOfSpeech": "động từ",
    "example": "谢谢你的帮助。",
    "examplePinyin": "xièxie nǐ de bāngzhù",
    "exampleMeaning": "Cảm ơn sự giúp đỡ của bạn."
  },
  {
    "id": "hsk3-l1-242",
    "hanzi": "新",
    "pinyin": "xīn",
    "meaning": "mới",
    "partOfSpeech": "tính từ",
    "example": "这是一栋新房子。",
    "examplePinyin": "zhèshì yīdòng xīnfángzi",
    "exampleMeaning": "Đây là một ngôi nhà mới."
  },
  {
    "id": "hsk3-l1-243",
    "hanzi": "星期",
    "pinyin": "xīngqī",
    "meaning": "tuần, thứ",
    "partOfSpeech": "danh từ",
    "example": "今天是星期三。",
    "examplePinyin": "jīntiān shì xīngqīsān",
    "exampleMeaning": "Hôm nay là thứ Tư."
  },
  {
    "id": "hsk3-l1-244",
    "hanzi": "星期日",
    "pinyin": "xīngqīrì",
    "meaning": "chủ nhật",
    "partOfSpeech": "danh từ",
    "example": "星期日我去看电影。",
    "examplePinyin": "xīngqīrì wǒ qù kàn diànyǐng",
    "exampleMeaning": "Chủ nhật tôi đi xem phim."
  },
  {
    "id": "hsk3-l1-245",
    "hanzi": "星期天",
    "pinyin": "xīngqītiān",
    "meaning": "chủ nhật",
    "partOfSpeech": "danh từ",
    "example": "星期天我通常不工作。",
    "examplePinyin": "xīngqītiān wǒ tōngcháng bù gōngzuò",
    "exampleMeaning": "Tôi thường không làm việc vào Chủ nhật."
  },
  {
    "id": "hsk3-l1-246",
    "hanzi": "休息",
    "pinyin": "xiūxi",
    "meaning": "nghỉ ngơi",
    "partOfSpeech": "động từ",
    "example": "工作了一天，应该休息一下。",
    "examplePinyin": "gōngzuò le yītiān ， yīnggāi xiūxi yīxià",
    "exampleMeaning": "Làm việc cả ngày rồi, nên nghỉ ngơi một chút."
  },
  {
    "id": "hsk3-l1-247",
    "hanzi": "学",
    "pinyin": "xué",
    "meaning": "học",
    "partOfSpeech": "động từ",
    "example": "学习是一件重要的事情。",
    "examplePinyin": "xuéxí shì yījiàn zhòngyào de shìqing",
    "exampleMeaning": "Học là một việc quan trọng."
  },
  {
    "id": "hsk3-l1-248",
    "hanzi": "学生",
    "pinyin": "xuéshēng",
    "meaning": "học sinh",
    "partOfSpeech": "danh từ",
    "example": "我们是学生。",
    "examplePinyin": "",
    "exampleMeaning": "Chúng tôi là học sinh."
  },
  {
    "id": "hsk3-l1-249",
    "hanzi": "学习",
    "pinyin": "xuéxí",
    "meaning": "học tập",
    "partOfSpeech": "động từ",
    "example": "他正在学习汉语。",
    "examplePinyin": "tā zhèngzài xuéxí hànyǔ",
    "exampleMeaning": "Anh ấy đang học tiếng Trung."
  },
  {
    "id": "hsk3-l1-250",
    "hanzi": "学校",
    "pinyin": "xuéxiào",
    "meaning": "Trường học",
    "partOfSpeech": "danh từ",
    "example": "学校很大。",
    "examplePinyin": "",
    "exampleMeaning": "Trường học rất to."
  },
  {
    "id": "hsk3-l1-251",
    "hanzi": "雪",
    "pinyin": "xuě",
    "meaning": "tuyết",
    "partOfSpeech": "danh từ",
    "example": "北京下雪了。",
    "examplePinyin": "Běijīng xiàxuě le.",
    "exampleMeaning": "Bắc Kinh có tuyết rơi rồi."
  },
  {
    "id": "hsk3-l1-252",
    "hanzi": "要",
    "pinyin": "yào",
    "meaning": "muốn, cần, phải",
    "partOfSpeech": "động từ",
    "example": "我要一杯咖啡。",
    "examplePinyin": "wǒyào yībēi kāfēi",
    "exampleMeaning": "Tôi muốn một tách cà phê."
  },
  {
    "id": "hsk3-l1-253",
    "hanzi": "也",
    "pinyin": "yě",
    "meaning": "cũng",
    "partOfSpeech": "phó từ",
    "example": "我也喜欢吃苹果。",
    "examplePinyin": "wǒ yě xǐhuan chī píngguǒ",
    "exampleMeaning": "Tôi cũng thích ăn táo."
  },
  {
    "id": "hsk3-l1-254",
    "hanzi": "一",
    "pinyin": "yī",
    "meaning": "số 1",
    "partOfSpeech": "số từ",
    "example": "我只有一只猫。",
    "examplePinyin": "wǒ zhǐyǒu yīzhī māo",
    "exampleMeaning": "Tôi chỉ có một con mèo."
  },
  {
    "id": "hsk3-l1-255",
    "hanzi": "一半",
    "pinyin": "yíbàn",
    "meaning": "một nửa",
    "partOfSpeech": "số từ",
    "example": "我们已经完成了一半。",
    "examplePinyin": "wǒmen yǐjīng wánchéng le yībàn",
    "exampleMeaning": "Chúng tôi đã hoàn thành một nửa."
  },
  {
    "id": "hsk3-l1-256",
    "hanzi": "一点儿",
    "pinyin": "yìdiǎnr",
    "meaning": "một chút",
    "partOfSpeech": "từ chỉ số lượng",
    "example": "我想喝一点儿水。",
    "examplePinyin": "Wǒ xiǎng hē yìdiǎnr shuǐ.",
    "exampleMeaning": "Tôi muốn uống một chút nước."
  },
  {
    "id": "hsk3-l1-257",
    "hanzi": "一下",
    "pinyin": "yíxià",
    "meaning": "một chút; thử một chút",
    "partOfSpeech": "từ chỉ số lượng, (phó từ)",
    "example": "你看一下。",
    "examplePinyin": "Nǐ kàn yíxià.",
    "exampleMeaning": "Bạn xem một chút nhé."
  },
  {
    "id": "hsk3-l1-258",
    "hanzi": "一些",
    "pinyin": "yìxiē",
    "meaning": "một ít; một số",
    "partOfSpeech": "từ chỉ số lượng",
    "example": "我买了一些书。",
    "examplePinyin": "Wǒ mǎi le yìxiē shū.",
    "exampleMeaning": "Tôi mua một vài quyển sách."
  },
  {
    "id": "hsk3-l1-259",
    "hanzi": "衣服",
    "pinyin": "yīfu",
    "meaning": "quần áo",
    "partOfSpeech": "danh từ",
    "example": "我买了一件新衣服。",
    "examplePinyin": "wǒ mǎi le yījiàn xīn yīfú",
    "exampleMeaning": "Tôi đã mua một bộ quần áo mới."
  },
  {
    "id": "hsk3-l1-260",
    "hanzi": "医生",
    "pinyin": "yīshēng",
    "meaning": "bác sĩ",
    "partOfSpeech": "danh từ",
    "example": "他是一位医生。",
    "examplePinyin": "tā shì yīwèi yīshēng",
    "exampleMeaning": "Anh ấy là một bác sĩ."
  },
  {
    "id": "hsk3-l1-261",
    "hanzi": "医院",
    "pinyin": "yīyuàn",
    "meaning": "bệnh viện",
    "partOfSpeech": "danh từ",
    "example": "医院离这里很近。",
    "examplePinyin": "yīyuàn lí zhèlǐ hěnjìn",
    "exampleMeaning": "Bệnh viện cách đây rất gần."
  },
  {
    "id": "hsk3-l1-262",
    "hanzi": "椅子",
    "pinyin": "yǐzi",
    "meaning": "ghế",
    "partOfSpeech": "danh từ",
    "example": "请坐在椅子上。",
    "examplePinyin": "qǐng zuòzài yǐzi shàng",
    "exampleMeaning": "Xin mời ngồi trên ghế."
  },
  {
    "id": "hsk3-l1-263",
    "hanzi": "有",
    "pinyin": "yǒu",
    "meaning": "có",
    "partOfSpeech": "động từ",
    "example": "我有很多朋友。",
    "examplePinyin": "wǒ yǒu hěnduō péngyou",
    "exampleMeaning": "Tôi có nhiều bạn bè."
  },
  {
    "id": "hsk3-l1-264",
    "hanzi": "有的",
    "pinyin": "yǒude",
    "meaning": "có",
    "partOfSpeech": "đại từ",
    "example": "有的人喜欢喝咖啡。",
    "examplePinyin": "yǒu de rén xǐhuan hēkāfēi",
    "exampleMeaning": "Có người thích uống cà phê."
  },
  {
    "id": "hsk3-l1-265",
    "hanzi": "有点儿",
    "pinyin": "yǒudiǎnr",
    "meaning": "hơi; có chút",
    "partOfSpeech": "phó từ",
    "example": "今天有点儿冷。",
    "examplePinyin": "Jīntiān yǒudiǎnr lěng.",
    "exampleMeaning": "Hôm nay hơi lạnh."
  },
  {
    "id": "hsk3-l1-266",
    "hanzi": "有些",
    "pinyin": "yǒuxiē",
    "meaning": "có một tí",
    "partOfSpeech": "đại từ, (phó từ)",
    "example": "我有些问题要问。",
    "examplePinyin": "wǒ yǒuxiē wèntí yào wèn",
    "exampleMeaning": "Tôi có một số câu hỏi muốn hỏi."
  },
  {
    "id": "hsk3-l1-267",
    "hanzi": "雨",
    "pinyin": "yǔ",
    "meaning": "mưa",
    "partOfSpeech": "danh từ",
    "example": "昨天下了很大的雨。",
    "examplePinyin": "zuótiān xià le hěndà de yǔ",
    "exampleMeaning": "Hôm qua trời mưa rất to."
  },
  {
    "id": "hsk3-l1-268",
    "hanzi": "元",
    "pinyin": "yuán",
    "meaning": "đồng (đơn vị tiền tệ)",
    "partOfSpeech": "lượng từ",
    "example": "这件衣服要五十元。",
    "examplePinyin": "zhèjiàn yīfú yào wǔshíyuán",
    "exampleMeaning": "Bộ quần áo này giá 50 tệ."
  },
  {
    "id": "hsk3-l1-269",
    "hanzi": "月",
    "pinyin": "yuè",
    "meaning": "mặt trăng, tháng",
    "partOfSpeech": "danh từ",
    "example": "这个月我很忙。",
    "examplePinyin": "zhège yuè wǒ hěn máng",
    "exampleMeaning": "Tháng này tôi rất bận."
  },
  {
    "id": "hsk3-l1-270",
    "hanzi": "再",
    "pinyin": "zài",
    "meaning": "lại (chưa xảy ra)",
    "partOfSpeech": "phó từ",
    "example": "请再来一次。",
    "examplePinyin": "qǐng zài lái yīcì",
    "exampleMeaning": "Làm ơn đến lần nữa."
  },
  {
    "id": "hsk3-l1-271",
    "hanzi": "再见",
    "pinyin": "zàijiàn",
    "meaning": "tạm biệt",
    "partOfSpeech": "động từ",
    "example": "明天见，再见！",
    "examplePinyin": "",
    "exampleMeaning": "Ngày mai gặp nhé, tạm biệt!"
  },
  {
    "id": "hsk3-l1-272",
    "hanzi": "在",
    "pinyin": "zài",
    "meaning": "ở",
    "partOfSpeech": "động từ, giới từ, phó từ",
    "example": "我在学校。",
    "examplePinyin": "",
    "exampleMeaning": "Tôi ở trường học."
  },
  {
    "id": "hsk3-l1-273",
    "hanzi": "早",
    "pinyin": "zǎo",
    "meaning": "sớm",
    "partOfSpeech": "tính từ",
    "example": "他早上六点起床。",
    "examplePinyin": "tā zǎoshang liùdiǎn qǐchuáng",
    "exampleMeaning": "Anh ấy dậy lúc 6 giờ sáng."
  },
  {
    "id": "hsk3-l1-274",
    "hanzi": "早饭",
    "pinyin": "zǎofàn",
    "meaning": "bữa sáng",
    "partOfSpeech": "danh từ",
    "example": "我每天吃早饭。",
    "examplePinyin": "wǒ měitiān chī zǎofàn",
    "exampleMeaning": "Tôi ăn sáng mỗi ngày."
  },
  {
    "id": "hsk3-l1-275",
    "hanzi": "早上",
    "pinyin": "zǎoshang",
    "meaning": "buổi sáng",
    "partOfSpeech": "danh từ",
    "example": "早上天气很好。",
    "examplePinyin": "zǎoshang tiānqì hěn hǎo",
    "exampleMeaning": "Buổi sáng thời tiết rất đẹp."
  },
  {
    "id": "hsk3-l1-276",
    "hanzi": "怎么",
    "pinyin": "zěnme",
    "meaning": "làm sao, thế nào",
    "partOfSpeech": "đại từ",
    "example": "你怎么来了？",
    "examplePinyin": "nǐ zěnme lái le",
    "exampleMeaning": "Sao bạn lại đến đây?"
  },
  {
    "id": "hsk3-l1-277",
    "hanzi": "怎么样",
    "pinyin": "zěnmeyàng",
    "meaning": "như thế nào",
    "partOfSpeech": "đại từ",
    "example": "今天的天气怎么样？",
    "examplePinyin": "jīntiān de tiānqì zěnmeyàng",
    "exampleMeaning": "Thời tiết hôm nay thế nào?"
  },
  {
    "id": "hsk3-l1-278",
    "hanzi": "找",
    "pinyin": "zhǎo",
    "meaning": "tìm",
    "partOfSpeech": "động từ",
    "example": "我在找我的书。",
    "examplePinyin": "wǒ zài zhǎo wǒ de shū",
    "exampleMeaning": "Tôi đang tìm quyển sách của tôi."
  },
  {
    "id": "hsk3-l1-279",
    "hanzi": "这",
    "pinyin": "zhè",
    "meaning": "cái này",
    "partOfSpeech": "đại từ",
    "example": "这是我的书。",
    "examplePinyin": "",
    "exampleMeaning": "Đây là sách của tôi."
  },
  {
    "id": "hsk3-l1-280",
    "hanzi": "这边",
    "pinyin": "zhèbiān",
    "meaning": "bên này",
    "partOfSpeech": "đại từ",
    "example": "这边的风景很美。",
    "examplePinyin": "zhèbiān de fēngjǐng hěn měi",
    "exampleMeaning": "Cảnh đẹp bên này rất tuyệt."
  },
  {
    "id": "hsk3-l1-281",
    "hanzi": "这个",
    "pinyin": "zhège",
    "meaning": "cái này; người này",
    "partOfSpeech": "đại từ",
    "example": "这个很好吃。",
    "examplePinyin": "Zhège hěn hǎochī.",
    "exampleMeaning": "Món này rất ngon."
  },
  {
    "id": "hsk3-l1-282",
    "hanzi": "这里",
    "pinyin": "zhèlǐ",
    "meaning": "nơi đây",
    "partOfSpeech": "đại từ",
    "example": "这里很安静。",
    "examplePinyin": "zhèlǐ hěn ānjìng",
    "exampleMeaning": "Nơi này rất yên tĩnh."
  },
  {
    "id": "hsk3-l1-283",
    "hanzi": "这儿",
    "pinyin": "zhèr",
    "meaning": "nơi đây",
    "partOfSpeech": "đại từ",
    "example": "这儿是我的家。",
    "examplePinyin": "zhèr shì wǒ de jiā",
    "exampleMeaning": "Đây là nhà của tôi."
  },
  {
    "id": "hsk3-l1-284",
    "hanzi": "这些",
    "pinyin": "zhèxiē",
    "meaning": "những cái này",
    "partOfSpeech": "đại từ",
    "example": "我喜欢这些书。",
    "examplePinyin": "wǒ xǐhuan zhèxiē shū",
    "exampleMeaning": "Tôi thích những cuốn sách này."
  },
  {
    "id": "hsk3-l1-285",
    "hanzi": "真",
    "pinyin": "zhēn",
    "meaning": "thật là",
    "partOfSpeech": "phó từ, (tính từ)",
    "example": "这真是个好消息。",
    "examplePinyin": "zhè zhēnshi gè hǎoxiāoxí",
    "exampleMeaning": "Đây thật sự là một tin vui."
  },
  {
    "id": "hsk3-l1-286",
    "hanzi": "正在",
    "pinyin": "zhèngzài",
    "meaning": "đang",
    "partOfSpeech": "phó từ",
    "example": "我正在学习中文。",
    "examplePinyin": "wǒ zhèngzài xuéxí zhōngwén",
    "exampleMeaning": "Tôi đang học tiếng Trung."
  },
  {
    "id": "hsk3-l1-287",
    "hanzi": "只",
    "pinyin": "zhī",
    "meaning": "lượng từ cho động vật và một số đồ vật",
    "partOfSpeech": "lượng từ",
    "example": "我有一只猫。",
    "examplePinyin": "Wǒ yǒu yì zhī māo.",
    "exampleMeaning": "Tôi có một con mèo."
  },
  {
    "id": "hsk3-l1-288",
    "hanzi": "知道",
    "pinyin": "zhīdào",
    "meaning": "biết",
    "partOfSpeech": "động từ",
    "example": "我知道他的名字。",
    "examplePinyin": "wǒ zhīdào tā de míngzì",
    "exampleMeaning": "Tôi biết tên của anh ấy."
  },
  {
    "id": "hsk3-l1-289",
    "hanzi": "中国",
    "pinyin": "Zhōngguó",
    "meaning": "Trung Quốc",
    "partOfSpeech": "danh từ",
    "example": "中国很大。",
    "examplePinyin": "",
    "exampleMeaning": "Trung Quốc rất lớn."
  },
  {
    "id": "hsk3-l1-290",
    "hanzi": "中文",
    "pinyin": "Zhōngwén",
    "meaning": "(văn tự) Tiếng Trung",
    "partOfSpeech": "danh từ",
    "example": "他会说中文。",
    "examplePinyin": "tāhuì shuō zhōngwén",
    "exampleMeaning": "Anh ấy biết nói tiếng Trung."
  },
  {
    "id": "hsk3-l1-291",
    "hanzi": "中午",
    "pinyin": "zhōngwǔ",
    "meaning": "buổi trưa",
    "partOfSpeech": "danh từ",
    "example": "我们中午见面。",
    "examplePinyin": "wǒmen zhōngwǔ jiànmiàn",
    "exampleMeaning": "Chúng ta gặp nhau vào buổi trưa."
  },
  {
    "id": "hsk3-l1-292",
    "hanzi": "中学",
    "pinyin": "zhōngxué",
    "meaning": "cấp trung học",
    "partOfSpeech": "danh từ",
    "example": "他在中学学习。",
    "examplePinyin": "tā zài zhōngxué xuéxí",
    "exampleMeaning": "Anh ấy học ở trường trung học."
  },
  {
    "id": "hsk3-l1-293",
    "hanzi": "中学生",
    "pinyin": "zhōngxuéshēng",
    "meaning": "học sinh trung học",
    "partOfSpeech": "danh từ",
    "example": "她是一名中学生。",
    "examplePinyin": "tā shì yīmíng zhōngxuéshēng",
    "exampleMeaning": "Cô ấy là một học sinh trung học."
  },
  {
    "id": "hsk3-l1-294",
    "hanzi": "住",
    "pinyin": "zhù",
    "meaning": "ở tại",
    "partOfSpeech": "động từ",
    "example": "我住在北京。",
    "examplePinyin": "wǒ zhù zài běijīng",
    "exampleMeaning": "Tôi sống ở Bắc Kinh."
  },
  {
    "id": "hsk3-l1-295",
    "hanzi": "桌子",
    "pinyin": "zhuōzi",
    "meaning": "cái bàn",
    "partOfSpeech": "danh từ",
    "example": "他在桌子上放了一本书。",
    "examplePinyin": "tā zài zhuōzi shàngfàng le yī běnshū",
    "exampleMeaning": "Anh ấy để một quyển sách trên bàn."
  },
  {
    "id": "hsk3-l1-296",
    "hanzi": "字",
    "pinyin": "zì",
    "meaning": "chữ, chữ viết, văn tự",
    "partOfSpeech": "danh từ",
    "example": "我会写很多字。",
    "examplePinyin": "wǒhuì xiě hěnduō zì",
    "exampleMeaning": "Tôi biết viết nhiều chữ."
  },
  {
    "id": "hsk3-l1-297",
    "hanzi": "昨天",
    "pinyin": "zuótiān",
    "meaning": "hôm qua",
    "partOfSpeech": "danh từ",
    "example": "昨天我去了公园。",
    "examplePinyin": "zuótiān wǒ qù le gōngyuán",
    "exampleMeaning": "Hôm qua tôi đã đi công viên."
  },
  {
    "id": "hsk3-l1-298",
    "hanzi": "坐",
    "pinyin": "zuò",
    "meaning": "ngồi",
    "partOfSpeech": "động từ",
    "example": "请坐下休息一会儿。",
    "examplePinyin": "qǐngzuòxià xiūxi yīhuìr",
    "exampleMeaning": "Hãy ngồi xuống nghỉ ngơi một chút."
  },
  {
    "id": "hsk3-l1-299",
    "hanzi": "做",
    "pinyin": "zuò",
    "meaning": "làm",
    "partOfSpeech": "động từ",
    "example": "他在做作业。",
    "examplePinyin": "tā zài zuòzuòyè",
    "exampleMeaning": "Anh ấy đang làm bài tập."
  },
  {
    "id": "hsk3-l1-300",
    "hanzi": "做饭",
    "pinyin": "zuò fàn",
    "meaning": "nấu ăn",
    "partOfSpeech": "động từ",
    "example": "妈妈在家做饭。",
    "examplePinyin": "Māma zài jiā zuòfàn.",
    "exampleMeaning": "Mẹ nấu ăn ở nhà."
  }
];
