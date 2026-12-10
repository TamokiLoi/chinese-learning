import type { LessonContent, VocabularyItem } from "./data";

const l6Words: VocabularyItem[] = [
  { id: "ec1-lesson6-xianzai", hanzi: "现在", pinyin: "xiànzài", meaning: "bây giờ", partOfSpeech: "danh từ chỉ thời gian", example: "现在几点了？", examplePinyin: "Xiànzài jǐ diǎn le?", exampleMeaning: "Bây giờ mấy giờ rồi?" },
  { id: "ec1-lesson6-dian", hanzi: "点", pinyin: "diǎn", meaning: "giờ; điểm", partOfSpeech: "lượng từ thời gian", example: "现在七点。", examplePinyin: "Xiànzài qī diǎn.", exampleMeaning: "Bây giờ là bảy giờ." },
  { id: "ec1-lesson6-dianzhong", hanzi: "点钟", pinyin: "diǎnzhōng", meaning: "giờ đúng", partOfSpeech: "lượng từ thời gian", example: "现在七点钟。", examplePinyin: "Xiànzài qī diǎnzhōng.", exampleMeaning: "Bây giờ là đúng bảy giờ." },
  { id: "ec1-lesson6-zhongwu", hanzi: "中午", pinyin: "zhōngwǔ", meaning: "buổi trưa", partOfSpeech: "danh từ chỉ thời gian", example: "中午我吃饭。", examplePinyin: "Zhōngwǔ wǒ chī fàn.", exampleMeaning: "Buổi trưa tôi ăn cơm." },
  { id: "ec1-lesson6-chi", hanzi: "吃", pinyin: "chī", meaning: "ăn", partOfSpeech: "động từ", example: "我早上吃饭。", examplePinyin: "Wǒ zǎoshang chī fàn.", exampleMeaning: "Buổi sáng tôi ăn cơm." },
  { id: "ec1-lesson6-fan", hanzi: "饭", pinyin: "fàn", meaning: "cơm; bữa ăn", partOfSpeech: "danh từ", example: "中午我吃饭。", examplePinyin: "Zhōngwǔ wǒ chī fàn.", exampleMeaning: "Buổi trưa tôi ăn cơm." },
  { id: "ec1-lesson6-shihou", hanzi: "时候", pinyin: "shíhou", meaning: "lúc, khi", partOfSpeech: "danh từ chỉ thời gian", example: "你什么时候出门？", examplePinyin: "Nǐ shénme shíhou chūmén?", exampleMeaning: "Khi nào bạn ra khỏi nhà?" },
  { id: "ec1-lesson6-xizao", hanzi: "洗澡", pinyin: "xǐzǎo", meaning: "tắm", partOfSpeech: "động từ ly hợp", example: "我晚上洗澡。", examplePinyin: "Wǒ wǎnshang xǐzǎo.", exampleMeaning: "Buổi tối tôi tắm." },
  { id: "ec1-lesson6-ban", hanzi: "半", pinyin: "bàn", meaning: "rưỡi; một nửa", partOfSpeech: "số từ", example: "现在七点半。", examplePinyin: "Xiànzài qī diǎn bàn.", exampleMeaning: "Bây giờ là bảy giờ rưỡi." },
  { id: "ec1-lesson6-zaoshang", hanzi: "早上", pinyin: "zǎoshang", meaning: "buổi sáng sớm", partOfSpeech: "danh từ chỉ thời gian", example: "早上我六点起床。", examplePinyin: "Zǎoshang wǒ liù diǎn qǐchuáng.", exampleMeaning: "Sáng sớm tôi dậy lúc sáu giờ." },
  { id: "ec1-lesson6-qichuang", hanzi: "起床", pinyin: "qǐchuáng", meaning: "thức dậy, rời giường", partOfSpeech: "động từ ly hợp", example: "我六点起床。", examplePinyin: "Wǒ liù diǎn qǐchuáng.", exampleMeaning: "Tôi thức dậy lúc sáu giờ." },
  { id: "ec1-lesson6-chumen", hanzi: "出门", pinyin: "chūmén", meaning: "ra khỏi nhà", partOfSpeech: "động từ ly hợp", example: "我七点出门。", examplePinyin: "Wǒ qī diǎn chūmén.", exampleMeaning: "Tôi ra khỏi nhà lúc bảy giờ." },
  { id: "ec1-lesson6-congdao", hanzi: "从…到…", pinyin: "cóng…dào…", meaning: "từ…đến…", partOfSpeech: "cấu trúc giới từ", example: "我从早上八点到下午五点工作。", examplePinyin: "Wǒ cóng zǎoshang bā diǎn dào xiàwǔ wǔ diǎn gōngzuò.", exampleMeaning: "Tôi làm việc từ tám giờ sáng đến năm giờ chiều." },
  { id: "ec1-lesson6-dao", hanzi: "到", pinyin: "dào", meaning: "đến", partOfSpeech: "động từ/giới từ", example: "我下午五点到家。", examplePinyin: "Wǒ xiàwǔ wǔ diǎn dào jiā.", exampleMeaning: "Tôi về đến nhà lúc năm giờ chiều." },
  { id: "ec1-lesson6-shangwu", hanzi: "上午", pinyin: "shàngwǔ", meaning: "buổi sáng (trước trưa)", partOfSpeech: "danh từ chỉ thời gian", example: "上午我在公司。", examplePinyin: "Shàngwǔ wǒ zài gōngsī.", exampleMeaning: "Buổi sáng tôi ở công ty." },
  { id: "ec1-lesson6-xiawu", hanzi: "下午", pinyin: "xiàwǔ", meaning: "buổi chiều", partOfSpeech: "danh từ chỉ thời gian", example: "下午我回家。", examplePinyin: "Xiàwǔ wǒ huí jiā.", exampleMeaning: "Buổi chiều tôi về nhà." },
  { id: "ec1-lesson6-wanshang", hanzi: "晚上", pinyin: "wǎnshang", meaning: "buổi tối", partOfSpeech: "danh từ chỉ thời gian", example: "晚上我看电影。", examplePinyin: "Wǎnshang wǒ kàn diànyǐng.", exampleMeaning: "Buổi tối tôi xem phim." },
  { id: "ec1-lesson6-kan", hanzi: "看", pinyin: "kàn", meaning: "xem, nhìn", partOfSpeech: "động từ", example: "我晚上看电影。", examplePinyin: "Wǒ wǎnshang kàn diànyǐng.", exampleMeaning: "Buổi tối tôi xem phim." },
  { id: "ec1-lesson6-dianying", hanzi: "电影", pinyin: "diànyǐng", meaning: "phim điện ảnh", partOfSpeech: "danh từ", example: "我喜欢看电影。", examplePinyin: "Wǒ xǐhuan kàn diànyǐng.", exampleMeaning: "Tôi thích xem phim." },
  { id: "ec1-lesson6-hui", hanzi: "回", pinyin: "huí", meaning: "trở về", partOfSpeech: "động từ", example: "我下午回家。", examplePinyin: "Wǒ xiàwǔ huí jiā.", exampleMeaning: "Buổi chiều tôi về nhà." },
  { id: "ec1-lesson6-xiuxi", hanzi: "休息", pinyin: "xiūxi", meaning: "nghỉ ngơi", partOfSpeech: "động từ", example: "晚上我休息。", examplePinyin: "Wǎnshang wǒ xiūxi.", exampleMeaning: "Buổi tối tôi nghỉ ngơi." },
  { id: "ec1-lesson6-shuijiao", hanzi: "睡觉", pinyin: "shuìjiào", meaning: "đi ngủ", partOfSpeech: "động từ ly hợp", example: "我十点睡觉。", examplePinyin: "Wǒ shí diǎn shuìjiào.", exampleMeaning: "Tôi đi ngủ lúc mười giờ." }
];

const l7Words: VocabularyItem[] = [
  { id: "ec1-lesson7-laoban", hanzi: "老板", pinyin: "lǎobǎn", meaning: "chủ cửa hàng, ông/bà chủ", partOfSpeech: "danh từ", example: "老板，这个苹果多少钱？", examplePinyin: "Lǎobǎn, zhège píngguǒ duōshao qián?", exampleMeaning: "Chủ quán ơi, quả táo này bao nhiêu tiền?" },
  { id: "ec1-lesson7-niunai", hanzi: "牛奶", pinyin: "niúnǎi", meaning: "sữa bò", partOfSpeech: "danh từ", example: "我要两瓶牛奶。", examplePinyin: "Wǒ yào liǎng píng niúnǎi.", exampleMeaning: "Tôi muốn hai chai sữa." },
  { id: "ec1-lesson7-kuai", hanzi: "块", pinyin: "kuài", meaning: "đồng (đơn vị tiền tệ khẩu ngữ)", partOfSpeech: "lượng từ tiền", example: "苹果十块钱一斤。", examplePinyin: "Píngguǒ shí kuài qián yì jīn.", exampleMeaning: "Táo mười tệ một cân." },
  { id: "ec1-lesson7-ping", hanzi: "瓶", pinyin: "píng", meaning: "chai, lọ", partOfSpeech: "lượng từ", example: "两瓶牛奶。", examplePinyin: "Liǎng píng niúnǎi.", exampleMeaning: "Hai chai sữa." },
  { id: "ec1-lesson7-liang", hanzi: "两", pinyin: "liǎng", meaning: "hai (đứng trước lượng từ)", partOfSpeech: "số từ", example: "我要两瓶牛奶。", examplePinyin: "Wǒ yào liǎng píng niúnǎi.", exampleMeaning: "Tôi muốn hai chai sữa." },
  { id: "ec1-lesson7-biede", hanzi: "别的", pinyin: "biéde", meaning: "khác, loại khác", partOfSpeech: "đại từ", example: "你还要别的吗？", examplePinyin: "Nǐ hái yào biéde ma?", exampleMeaning: "Bạn còn muốn thứ gì khác không?" },
  { id: "ec1-lesson7-zai", hanzi: "再", pinyin: "zài", meaning: "thêm; lại (việc sẽ làm tiếp)", partOfSpeech: "phó từ", example: "再来两个鸡蛋。", examplePinyin: "Zài lái liǎng ge jīdàn.", exampleMeaning: "Lấy thêm hai quả trứng." },
  { id: "ec1-lesson7-jidan", hanzi: "鸡蛋", pinyin: "jīdàn", meaning: "trứng gà", partOfSpeech: "danh từ", example: "我买了十个鸡蛋。", examplePinyin: "Wǒ mǎi le shí ge jīdàn.", exampleMeaning: "Tôi mua mười quả trứng." },
  { id: "ec1-lesson7-yigong", hanzi: "一共", pinyin: "yígòng", meaning: "tổng cộng", partOfSpeech: "phó từ", example: "一共多少钱？", examplePinyin: "Yígòng duōshao qián?", exampleMeaning: "Tổng cộng bao nhiêu tiền?" },
  { id: "ec1-lesson7-qian", hanzi: "钱", pinyin: "qián", meaning: "tiền", partOfSpeech: "danh từ", example: "这些水果多少钱？", examplePinyin: "Zhèxiē shuǐguǒ duōshao qián?", exampleMeaning: "Chỗ hoa quả này bao nhiêu tiền?" },
  { id: "ec1-lesson7-pingguo", hanzi: "苹果", pinyin: "píngguǒ", meaning: "táo", partOfSpeech: "danh từ", example: "苹果多少钱一斤？", examplePinyin: "Píngguǒ duōshao qián yì jīn?", exampleMeaning: "Táo bao nhiêu tiền một cân?" },
  { id: "ec1-lesson7-jin", hanzi: "斤", pinyin: "jīn", meaning: "cân (500 gam)", partOfSpeech: "lượng từ cân nặng", example: "我要一斤苹果。", examplePinyin: "Wǒ yào yì jīn píngguǒ.", exampleMeaning: "Tôi muốn nửa ký táo." },
  { id: "ec1-lesson7-tailiao", hanzi: "太…了", pinyin: "tài…le", meaning: "quá…", partOfSpeech: "cấu trúc mức độ", example: "这个苹果太贵了。", examplePinyin: "Zhège píngguǒ tài guì le.", exampleMeaning: "Quả táo này đắt quá." },
  { id: "ec1-lesson7-gui", hanzi: "贵", pinyin: "guì", meaning: "đắt", partOfSpeech: "tính từ", example: "这个苹果太贵了。", examplePinyin: "Zhège píngguǒ tài guì le.", exampleMeaning: "Quả táo này đắt quá." },
  { id: "ec1-lesson7-pianyi", hanzi: "便宜", pinyin: "piányi", meaning: "rẻ", partOfSpeech: "tính từ", example: "这个水果很便宜。", examplePinyin: "Zhège shuǐguǒ hěn piányi.", exampleMeaning: "Hoa quả này rất rẻ." },
  { id: "ec1-lesson7-xing", hanzi: "行", pinyin: "xíng", meaning: "được, ổn", partOfSpeech: "tính từ/động từ", example: "十块一斤，行吗？", examplePinyin: "Shí kuài yì jīn, xíng ma?", exampleMeaning: "Mười tệ một cân, được không?" },
  { id: "ec1-lesson7-shuiguo", hanzi: "水果", pinyin: "shuǐguǒ", meaning: "hoa quả", partOfSpeech: "danh từ", example: "我喜欢吃水果。", examplePinyin: "Wǒ xǐhuan chī shuǐguǒ.", exampleMeaning: "Tôi thích ăn hoa quả." },
  { id: "ec1-lesson7-gei", hanzi: "给", pinyin: "gěi", meaning: "đưa, cho", partOfSpeech: "động từ/giới từ", example: "我给你钱。", examplePinyin: "Wǒ gěi nǐ qián.", exampleMeaning: "Tôi đưa tiền cho bạn." },
  { id: "ec1-lesson7-man", hanzi: "慢", pinyin: "màn", meaning: "chậm", partOfSpeech: "tính từ", example: "你慢慢走。", examplePinyin: "Nǐ mànmàn zǒu.", exampleMeaning: "Bạn đi từ từ nhé." },
  { id: "ec1-lesson7-zou", hanzi: "走", pinyin: "zǒu", meaning: "đi, rời đi", partOfSpeech: "động từ", example: "我买好东西就走。", examplePinyin: "Wǒ mǎi hǎo dōngxi jiù zǒu.", exampleMeaning: "Mua xong đồ tôi sẽ đi." }
];

const l8Words: VocabularyItem[] = [
  { id: "ec1-lesson8-tianqi", hanzi: "天气", pinyin: "tiānqì", meaning: "thời tiết", partOfSpeech: "danh từ", example: "今天天气怎么样？", examplePinyin: "Jīntiān tiānqì zěnmeyàng?", exampleMeaning: "Thời tiết hôm nay thế nào?" },
  { id: "ec1-lesson8-zenmeyang", hanzi: "怎么样", pinyin: "zěnmeyàng", meaning: "thế nào", partOfSpeech: "đại từ nghi vấn", example: "今天的天气怎么样？", examplePinyin: "Jīntiān de tiānqì zěnmeyàng?", exampleMeaning: "Thời tiết hôm nay thế nào?" },
  { id: "ec1-lesson8-xia", hanzi: "下", pinyin: "xià", meaning: "rơi, xuống (mưa/tuyết)", partOfSpeech: "động từ", example: "今天下雨。", examplePinyin: "Jīntiān xiàyǔ.", exampleMeaning: "Hôm nay trời mưa." },
  { id: "ec1-lesson8-yu", hanzi: "雨", pinyin: "yǔ", meaning: "mưa", partOfSpeech: "danh từ", example: "外面下雨了。", examplePinyin: "Wàimian xiàyǔ le.", exampleMeaning: "Ngoài trời mưa rồi." },
  { id: "ec1-lesson8-qingtian", hanzi: "晴天", pinyin: "qíngtiān", meaning: "ngày nắng, trời quang", partOfSpeech: "danh từ", example: "明天是晴天。", examplePinyin: "Míngtiān shì qíngtiān.", exampleMeaning: "Ngày mai trời nắng." },
  { id: "ec1-lesson8-henei", hanzi: "河内", pinyin: "Hénèi", meaning: "Hà Nội", partOfSpeech: "danh từ riêng", example: "河内夏天很热。", examplePinyin: "Hénèi xiàtiān hěn rè.", exampleMeaning: "Mùa hè ở Hà Nội rất nóng." },
  { id: "ec1-lesson8-xiatian", hanzi: "夏天", pinyin: "xiàtiān", meaning: "mùa hè", partOfSpeech: "danh từ chỉ thời gian", example: "河内夏天很热。", examplePinyin: "Hénèi xiàtiān hěn rè.", exampleMeaning: "Mùa hè ở Hà Nội rất nóng." },
  { id: "ec1-lesson8-re", hanzi: "热", pinyin: "rè", meaning: "nóng", partOfSpeech: "tính từ", example: "夏天很热。", examplePinyin: "Xiàtiān hěn rè.", exampleMeaning: "Mùa hè rất nóng." },
  { id: "ec1-lesson8-du", hanzi: "度", pinyin: "dù", meaning: "độ (nhiệt độ)", partOfSpeech: "lượng từ", example: "今天三十度。", examplePinyin: "Jīntiān sānshí dù.", exampleMeaning: "Hôm nay ba mươi độ." },
  { id: "ec1-lesson8-qiutian", hanzi: "秋天", pinyin: "qiūtiān", meaning: "mùa thu", partOfSpeech: "danh từ chỉ thời gian", example: "我最喜欢秋天。", examplePinyin: "Wǒ zuì xǐhuan qiūtiān.", exampleMeaning: "Tôi thích mùa thu nhất." },
  { id: "ec1-lesson8-tingshuo", hanzi: "听说", pinyin: "tīngshuō", meaning: "nghe nói", partOfSpeech: "động từ", example: "听说河内秋天很舒服。", examplePinyin: "Tīngshuō Hénèi qiūtiān hěn shūfu.", exampleMeaning: "Nghe nói mùa thu ở Hà Nội rất dễ chịu." },
  { id: "ec1-lesson8-zui", hanzi: "最", pinyin: "zuì", meaning: "nhất", partOfSpeech: "phó từ", example: "我最喜欢春天。", examplePinyin: "Wǒ zuì xǐhuan chūntiān.", exampleMeaning: "Tôi thích mùa xuân nhất." },
  { id: "ec1-lesson8-jijie", hanzi: "季节", pinyin: "jìjié", meaning: "mùa, mùa trong năm", partOfSpeech: "danh từ", example: "你最喜欢哪个季节？", examplePinyin: "Nǐ zuì xǐhuan nǎ ge jìjié?", exampleMeaning: "Bạn thích mùa nào nhất?" },
  { id: "ec1-lesson8-dui", hanzi: "对", pinyin: "duì", meaning: "đúng; đối với", partOfSpeech: "tính từ/giới từ", example: "对，我也喜欢秋天。", examplePinyin: "Duì, wǒ yě xǐhuan qiūtiān.", exampleMeaning: "Đúng, tôi cũng thích mùa thu." },
  { id: "ec1-lesson8-leng", hanzi: "冷", pinyin: "lěng", meaning: "lạnh", partOfSpeech: "tính từ", example: "冬天很冷。", examplePinyin: "Dōngtiān hěn lěng.", exampleMeaning: "Mùa đông rất lạnh." },
  { id: "ec1-lesson8-shufu", hanzi: "舒服", pinyin: "shūfu", meaning: "dễ chịu, thoải mái", partOfSpeech: "tính từ", example: "秋天天气很舒服。", examplePinyin: "Qiūtiān tiānqì hěn shūfu.", exampleMeaning: "Thời tiết mùa thu rất dễ chịu." },
  { id: "ec1-lesson8-chuntian", hanzi: "春天", pinyin: "chūntiān", meaning: "mùa xuân", partOfSpeech: "danh từ chỉ thời gian", example: "春天不冷不热。", examplePinyin: "Chūntiān bù lěng bú rè.", exampleMeaning: "Mùa xuân không lạnh cũng không nóng." },
  { id: "ec1-lesson8-xihuan", hanzi: "喜欢", pinyin: "xǐhuan", meaning: "thích", partOfSpeech: "động từ", example: "我喜欢晴天。", examplePinyin: "Wǒ xǐhuan qíngtiān.", exampleMeaning: "Tôi thích trời nắng." },
  { id: "ec1-lesson8-dongtian", hanzi: "冬天", pinyin: "dōngtiān", meaning: "mùa đông", partOfSpeech: "danh từ chỉ thời gian", example: "冬天有时候下雪。", examplePinyin: "Dōngtiān yǒu shíhou xiàxuě.", exampleMeaning: "Mùa đông đôi khi có tuyết rơi." }
];

const l9Words: VocabularyItem[] = [
  { id: "ec1-lesson9-qing", hanzi: "请", pinyin: "qǐng", meaning: "xin mời; vui lòng", partOfSpeech: "động từ", example: "请问，医院怎么走？", examplePinyin: "Qǐngwèn, yīyuàn zěnme zǒu?", exampleMeaning: "Xin hỏi, đến bệnh viện đi thế nào?" },
  { id: "ec1-lesson9-wen", hanzi: "问", pinyin: "wèn", meaning: "hỏi", partOfSpeech: "động từ", example: "我想问一下。", examplePinyin: "Wǒ xiǎng wèn yíxià.", exampleMeaning: "Tôi muốn hỏi một chút." },
  { id: "ec1-lesson9-yiyuan", hanzi: "医院", pinyin: "yīyuàn", meaning: "bệnh viện", partOfSpeech: "danh từ", example: "医院在前面。", examplePinyin: "Yīyuàn zài qiánmiàn.", exampleMeaning: "Bệnh viện ở phía trước." },
  { id: "ec1-lesson9-jiu", hanzi: "就", pinyin: "jiù", meaning: "thì; ngay", partOfSpeech: "phó từ", example: "一直走就到了。", examplePinyin: "Yìzhí zǒu jiù dào le.", exampleMeaning: "Cứ đi thẳng là đến." },
  { id: "ec1-lesson9-qianmian", hanzi: "前面", pinyin: "qiánmiàn", meaning: "phía trước", partOfSpeech: "danh từ phương vị", example: "银行在医院前面。", examplePinyin: "Yínháng zài yīyuàn qiánmiàn.", exampleMeaning: "Ngân hàng ở phía trước bệnh viện." },
  { id: "ec1-lesson9-yizhi", hanzi: "一直", pinyin: "yìzhí", meaning: "thẳng; liên tục", partOfSpeech: "phó từ", example: "一直往前走。", examplePinyin: "Yìzhí wǎng qián zǒu.", exampleMeaning: "Cứ đi thẳng về phía trước." },
  { id: "ec1-lesson9-wang", hanzi: "往", pinyin: "wǎng", meaning: "hướng về, về phía", partOfSpeech: "giới từ", example: "往左拐。", examplePinyin: "Wǎng zuǒ guǎi.", exampleMeaning: "Rẽ trái." },
  { id: "ec1-lesson9-yuan", hanzi: "远", pinyin: "yuǎn", meaning: "xa", partOfSpeech: "tính từ", example: "医院离这儿远吗？", examplePinyin: "Yīyuàn lí zhèr yuǎn ma?", exampleMeaning: "Bệnh viện cách đây có xa không?" },
  { id: "ec1-lesson9-jin", hanzi: "近", pinyin: "jìn", meaning: "gần", partOfSpeech: "tính từ", example: "银行离这儿很近。", examplePinyin: "Yínháng lí zhèr hěn jìn.", exampleMeaning: "Ngân hàng cách đây rất gần." },
  { id: "ec1-lesson9-yinhang", hanzi: "银行", pinyin: "yínháng", meaning: "ngân hàng", partOfSpeech: "danh từ", example: "医院在银行旁边。", examplePinyin: "Yīyuàn zài yínháng pángbiān.", exampleMeaning: "Bệnh viện ở cạnh ngân hàng." },
  { id: "ec1-lesson9-pangbian", hanzi: "旁边", pinyin: "pángbiān", meaning: "bên cạnh", partOfSpeech: "danh từ phương vị", example: "医院在银行旁边。", examplePinyin: "Yīyuàn zài yínháng pángbiān.", exampleMeaning: "Bệnh viện ở cạnh ngân hàng." },
  { id: "ec1-lesson9-li", hanzi: "离", pinyin: "lí", meaning: "cách (dùng để nói khoảng cách)", partOfSpeech: "động từ chỉ khoảng cách", example: "我家离医院不远。", examplePinyin: "Wǒ jiā lí yīyuàn bù yuǎn.", exampleMeaning: "Nhà tôi cách bệnh viện không xa." },
  { id: "ec1-lesson9-duoyuan", hanzi: "多远", pinyin: "duōyuǎn", meaning: "bao xa", partOfSpeech: "cụm nghi vấn", example: "医院离这儿多远？", examplePinyin: "Yīyuàn lí zhèr duōyuǎn?", exampleMeaning: "Bệnh viện cách đây bao xa?" },
  { id: "ec1-lesson9-gongli", hanzi: "公里", pinyin: "gōnglǐ", meaning: "ki-lô-mét", partOfSpeech: "lượng từ khoảng cách", example: "医院离这儿两公里。", examplePinyin: "Yīyuàn lí zhèr liǎng gōnglǐ.", exampleMeaning: "Bệnh viện cách đây hai ki-lô-mét." },
  { id: "ec1-lesson9-yihou", hanzi: "以后", pinyin: "yǐhòu", meaning: "sau, sau này", partOfSpeech: "danh từ chỉ thời gian", example: "过银行以后往左拐。", examplePinyin: "Guò yínháng yǐhòu wǎng zuǒ guǎi.", exampleMeaning: "Đi qua ngân hàng rồi rẽ trái." },
  { id: "ec1-lesson9-you", hanzi: "右", pinyin: "yòu", meaning: "phải", partOfSpeech: "danh từ phương vị", example: "往右拐。", examplePinyin: "Wǎng yòu guǎi.", exampleMeaning: "Rẽ phải." },
  { id: "ec1-lesson9-guai", hanzi: "拐", pinyin: "guǎi", meaning: "rẽ", partOfSpeech: "động từ", example: "过银行往右拐。", examplePinyin: "Guò yínháng wǎng yòu guǎi.", exampleMeaning: "Qua ngân hàng thì rẽ phải." },
  { id: "ec1-lesson9-zuo", hanzi: "左", pinyin: "zuǒ", meaning: "trái", partOfSpeech: "danh từ phương vị", example: "往左拐。", examplePinyin: "Wǎng zuǒ guǎi.", exampleMeaning: "Rẽ trái." },
  { id: "ec1-lesson9-duojiu", hanzi: "多久", pinyin: "duōjiǔ", meaning: "bao lâu", partOfSpeech: "cụm nghi vấn", example: "从这儿走到医院要多久？", examplePinyin: "Cóng zhèr zǒu dào yīyuàn yào duōjiǔ?", exampleMeaning: "Đi từ đây đến bệnh viện mất bao lâu?" },
  { id: "ec1-lesson9-fenzhong", hanzi: "分钟", pinyin: "fēnzhōng", meaning: "phút", partOfSpeech: "lượng từ thời gian", example: "走十分钟就到了。", examplePinyin: "Zǒu shí fēnzhōng jiù dào le.", exampleMeaning: "Đi bộ mười phút là đến." }
];

const l10Words: VocabularyItem[] = [
  { id: "ec1-lesson10-wei", hanzi: "喂", pinyin: "wèi", meaning: "a lô (khi nghe điện thoại)", partOfSpeech: "thán từ", example: "喂，你在做什么呢？", examplePinyin: "Wèi, nǐ zài zuò shénme ne?", exampleMeaning: "A lô, bạn đang làm gì vậy?" },
  { id: "ec1-lesson10-zai", hanzi: "在", pinyin: "zài", meaning: "đang (đặt trước động từ)", partOfSpeech: "phó từ", example: "我在看电视呢。", examplePinyin: "Wǒ zài kàn diànshì ne.", exampleMeaning: "Tôi đang xem ti-vi." },
  { id: "ec1-lesson10-dianshi", hanzi: "电视", pinyin: "diànshì", meaning: "ti-vi", partOfSpeech: "danh từ", example: "我在看电视。", examplePinyin: "Wǒ zài kàn diànshì.", exampleMeaning: "Tôi đang xem ti-vi." },
  { id: "ec1-lesson10-kongr", hanzi: "空儿", pinyin: "kòngr", meaning: "thời gian rảnh", partOfSpeech: "danh từ", example: "你周末有空儿吗？", examplePinyin: "Nǐ zhōumò yǒu kòngr ma?", exampleMeaning: "Cuối tuần bạn có rảnh không?" },
  { id: "ec1-lesson10-zhoumo", hanzi: "周末", pinyin: "zhōumò", meaning: "cuối tuần", partOfSpeech: "danh từ chỉ thời gian", example: "周末我们一起去看电影。", examplePinyin: "Zhōumò wǒmen yìqǐ qù kàn diànyǐng.", exampleMeaning: "Cuối tuần chúng ta cùng đi xem phim." },
  { id: "ec1-lesson10-yiqi", hanzi: "一起", pinyin: "yìqǐ", meaning: "cùng nhau", partOfSpeech: "phó từ", example: "我们一起去电影院。", examplePinyin: "Wǒmen yìqǐ qù diànyǐngyuàn.", exampleMeaning: "Chúng ta cùng đi rạp chiếu phim." },
  { id: "ec1-lesson10-zhang", hanzi: "张", pinyin: "zhāng", meaning: "tờ, chiếc (lượng từ vật phẳng)", partOfSpeech: "lượng từ", example: "我买了两张电影票。", examplePinyin: "Wǒ mǎi le liǎng zhāng diànyǐng piào.", exampleMeaning: "Tôi mua hai vé xem phim." },
  { id: "ec1-lesson10-piao", hanzi: "票", pinyin: "piào", meaning: "vé", partOfSpeech: "danh từ", example: "两张票多少钱？", examplePinyin: "Liǎng zhāng piào duōshao qián?", exampleMeaning: "Hai vé bao nhiêu tiền?" },
  { id: "ec1-lesson10-xin", hanzi: "新", pinyin: "xīn", meaning: "mới", partOfSpeech: "tính từ", example: "这家电影院很新。", examplePinyin: "Zhè jiā diànyǐngyuàn hěn xīn.", exampleMeaning: "Rạp chiếu phim này còn mới." },
  { id: "ec1-lesson10-haokan", hanzi: "好看", pinyin: "hǎokàn", meaning: "đẹp; hay, đáng xem", partOfSpeech: "tính từ", example: "这部电影很好看。", examplePinyin: "Zhè bù diànyǐng hěn hǎokàn.", exampleMeaning: "Bộ phim này rất hay." },
  { id: "ec1-lesson10-xianranhou", hanzi: "先…然后…", pinyin: "xiān…ránhòu…", meaning: "trước tiên…sau đó…", partOfSpeech: "cấu trúc liên kết", example: "先吃饭，然后去看电影。", examplePinyin: "Xiān chī fàn, ránhòu qù kàn diànyǐng.", exampleMeaning: "Ăn cơm trước, sau đó đi xem phim." },
  { id: "ec1-lesson10-dianyingyuan", hanzi: "电影院", pinyin: "diànyǐngyuàn", meaning: "rạp chiếu phim", partOfSpeech: "danh từ", example: "我们去电影院吧。", examplePinyin: "Wǒmen qù diànyǐngyuàn ba.", exampleMeaning: "Chúng ta đi rạp chiếu phim nhé." },
  { id: "ec1-lesson10-xiang", hanzi: "想", pinyin: "xiǎng", meaning: "muốn; nghĩ", partOfSpeech: "động từ năng nguyện", example: "我想骑自行车去。", examplePinyin: "Wǒ xiǎng qí zìxíngchē qù.", exampleMeaning: "Tôi muốn đi bằng xe đạp." },
  { id: "ec1-lesson10-qi", hanzi: "骑", pinyin: "qí", meaning: "cưỡi, đi (xe đạp/xe máy)", partOfSpeech: "động từ", example: "我骑自行车去电影院。", examplePinyin: "Wǒ qí zìxíngchē qù diànyǐngyuàn.", exampleMeaning: "Tôi đi xe đạp đến rạp chiếu phim." },
  { id: "ec1-lesson10-zixingche", hanzi: "自行车", pinyin: "zìxíngchē", meaning: "xe đạp", partOfSpeech: "danh từ", example: "我骑自行车去。", examplePinyin: "Wǒ qí zìxíngchē qù.", exampleMeaning: "Tôi đi bằng xe đạp." },
  { id: "ec1-lesson10-zuo", hanzi: "坐", pinyin: "zuò", meaning: "đi (phương tiện)/ngồi", partOfSpeech: "động từ", example: "我坐公交车去。", examplePinyin: "Wǒ zuò gōngjiāochē qù.", exampleMeaning: "Tôi đi xe buýt đến đó." },
  { id: "ec1-lesson10-gongjiaoche", hanzi: "公交车", pinyin: "gōngjiāochē", meaning: "xe buýt", partOfSpeech: "danh từ", example: "我坐公交车去电影院。", examplePinyin: "Wǒ zuò gōngjiāochē qù diànyǐngyuàn.", exampleMeaning: "Tôi đi xe buýt đến rạp chiếu phim." }
];

export const lessonContents06to10: Record<number, LessonContent> = {
  6: {
    id: "emotional-chinese-1-6", number: 6,
    title: "Bây giờ mấy giờ rồi?", titleChinese: "现在几点了？", topic: "Hỏi giờ và lịch sinh hoạt",
    objectives: ["Hỏi và nói giờ trong ngày.", "Nói thời gian diễn ra các hoạt động.", "Dùng 从…到… để nêu khoảng thời gian."],
    dialogue: [
      { speaker: "A", hanzi: "现在几点了？", pinyin: "Xiànzài jǐ diǎn le?", meaning: "Bây giờ mấy giờ rồi?" },
      { speaker: "B", hanzi: "现在七点半。你早上几点起床？", pinyin: "Xiànzài qī diǎn bàn. Nǐ zǎoshang jǐ diǎn qǐchuáng?", meaning: "Bây giờ bảy giờ rưỡi. Buổi sáng bạn dậy lúc mấy giờ?" },
      { speaker: "A", hanzi: "我六点起床，七点出门。", pinyin: "Wǒ liù diǎn qǐchuáng, qī diǎn chūmén.", meaning: "Tôi dậy lúc sáu giờ, ra khỏi nhà lúc bảy giờ." },
      { speaker: "B", hanzi: "你上午几点到公司？", pinyin: "Nǐ shàngwǔ jǐ diǎn dào gōngsī?", meaning: "Buổi sáng bạn đến công ty lúc mấy giờ?" },
      { speaker: "A", hanzi: "八点。从上午八点到下午五点我都工作。", pinyin: "Bā diǎn. Cóng shàngwǔ bā diǎn dào xiàwǔ wǔ diǎn wǒ dōu gōngzuò.", meaning: "Tám giờ. Tôi làm việc từ tám giờ sáng đến năm giờ chiều." },
      { speaker: "B", hanzi: "晚上你做什么？", pinyin: "Wǎnshang nǐ zuò shénme?", meaning: "Buổi tối bạn làm gì?" },
      { speaker: "A", hanzi: "我看电影，十点睡觉。", pinyin: "Wǒ kàn diànyǐng, shí diǎn shuìjiào.", meaning: "Tôi xem phim, mười giờ đi ngủ." }
    ],
    vocabulary: l6Words,
    grammar: [
      { title: "Nói giờ", pattern: "Số + 点 (+ 分 / 秒)；半 = rưỡi", explanation: "Dùng 点 để nói giờ; 点半 là giờ rưỡi. Có thể thêm 早上、上午、中午、下午、晚上 để xác định buổi.", example: "现在七点半。", examplePinyin: "Xiànzài qī diǎn bàn.", exampleMeaning: "Bây giờ là bảy giờ rưỡi." },
      { title: "Cụm thời gian trong câu", pattern: "Thời gian + chủ ngữ + vị ngữ / Chủ ngữ + thời gian + vị ngữ", explanation: "Cụm chỉ thời gian thường đứng đầu câu hoặc sau chủ ngữ, trước hành động.", example: "我早上六点起床。", examplePinyin: "Wǒ zǎoshang liù diǎn qǐchuáng.", exampleMeaning: "Buổi sáng tôi thức dậy lúc sáu giờ." },
      { title: "Khoảng thời gian với 从…到…", pattern: "从 + mốc đầu + 到 + mốc cuối", explanation: "从…到… nêu điểm bắt đầu và kết thúc của khoảng thời gian hoặc địa điểm.", example: "我从上午八点到下午五点工作。", examplePinyin: "Wǒ cóng shàngwǔ bā diǎn dào xiàwǔ wǔ diǎn gōngzuò.", exampleMeaning: "Tôi làm việc từ tám giờ sáng đến năm giờ chiều." }
    ],
    questions: [
      { id: "clock-half", prompt: "现在七点 ___。", pinyin: "Xiànzài qī diǎn ___.", options: ["半", "钟", "到"], answer: "半", feedback: "半 theo sau giờ để nói giờ rưỡi." },
      { id: "time-adverb", prompt: "我 ___ 六点起床。", pinyin: "Wǒ ___ liù diǎn qǐchuáng.", options: ["早上", "时候", "点钟"], answer: "早上", feedback: "早上 đặt trước giờ để nêu buổi sáng." },
      { id: "range-start", prompt: "___上午八点到下午五点，我都工作。", pinyin: "___ shàngwǔ bā diǎn dào xiàwǔ wǔ diǎn, wǒ dōu gōngzuò.", options: ["从", "再", "以后"], answer: "从", feedback: "从 nêu mốc bắt đầu; 到 nêu mốc kết thúc." },
      { id: "noon", prompt: "___我在公司吃饭。", pinyin: "___ wǒ zài gōngsī chī fàn.", options: ["中午", "出门", "半"], answer: "中午", feedback: "中午 có nghĩa là buổi trưa." },
      { id: "bedtime", prompt: "我晚上十点 ___。", pinyin: "Wǒ wǎnshang shí diǎn ___.", options: ["睡觉", "点钟", "出门"], answer: "睡觉", feedback: "睡觉 là đi ngủ." }
    ]
  },
  7: {
    id: "emotional-chinese-1-7", number: 7,
    title: "Táo bao nhiêu tiền một cân?", titleChinese: "苹果多少钱一斤？", topic: "Mua bán và hỏi giá",
    objectives: ["Hỏi giá theo cân và theo món.", "Dùng 两 trước lượng từ và nói tổng tiền.", "Mặc cả hoặc đánh giá giá cả bằng 太…了."],
    dialogue: [
      { speaker: "A", hanzi: "老板，苹果多少钱一斤？", pinyin: "Lǎobǎn, píngguǒ duōshao qián yì jīn?", meaning: "Chủ quán ơi, táo bao nhiêu tiền một cân?" },
      { speaker: "B", hanzi: "十块一斤。", pinyin: "Shí kuài yì jīn.", meaning: "Mười tệ một cân." },
      { speaker: "A", hanzi: "太贵了，便宜一点儿吧。", pinyin: "Tài guì le, piányi yìdiǎnr ba.", meaning: "Đắt quá, bớt rẻ một chút nhé." },
      { speaker: "B", hanzi: "行。你还要别的吗？", pinyin: "Xíng. Nǐ hái yào biéde ma?", meaning: "Được. Bạn còn muốn thứ gì khác không?" },
      { speaker: "A", hanzi: "再来两瓶牛奶和十个鸡蛋。", pinyin: "Zài lái liǎng píng niúnǎi hé shí ge jīdàn.", meaning: "Lấy thêm hai chai sữa và mười quả trứng." },
      { speaker: "B", hanzi: "一共三十五块钱。", pinyin: "Yígòng sānshíwǔ kuài qián.", meaning: "Tổng cộng ba mươi lăm tệ." },
      { speaker: "A", hanzi: "给你钱。谢谢！", pinyin: "Gěi nǐ qián. Xièxie!", meaning: "Gửi bạn tiền. Cảm ơn!" }
    ],
    vocabulary: l7Words,
    grammar: [
      { title: "Nói giá tiền", pattern: "Giá + 块 / 元 (+ 角 / 分)", explanation: "块 là cách nói thông dụng của 元. Có thể hỏi giá bằng 多少钱 và nêu đơn giá bằng số tiền + đơn vị tính.", example: "苹果十块钱一斤。", examplePinyin: "Píngguǒ shí kuài qián yì jīn.", exampleMeaning: "Táo mười tệ một cân." },
      { title: "Hai với lượng từ: 两", pattern: "两 + lượng từ + danh từ", explanation: "Dùng 两 trước lượng từ để nói số lượng hai; không dùng 二 trong vị trí này.", example: "我要两瓶牛奶。", examplePinyin: "Wǒ yào liǎng píng niúnǎi.", exampleMeaning: "Tôi muốn hai chai sữa." },
      { title: "再 chỉ việc làm thêm", pattern: "再 + động từ", explanation: "再 đứng trước động từ để yêu cầu hoặc nói sẽ làm thêm/lại sau đó.", example: "再来两个鸡蛋。", examplePinyin: "Zài lái liǎng ge jīdàn.", exampleMeaning: "Lấy thêm hai quả trứng." },
      { title: "Quá… với 太…了", pattern: "太 + tính từ + 了", explanation: "太…了 diễn tả mức độ quá cao hoặc cảm thán.", example: "这个苹果太贵了。", examplePinyin: "Zhège píngguǒ tài guì le.", exampleMeaning: "Quả táo này đắt quá." },
      { title: "Hỏi số lượng: 几 hay 多少", pattern: "几 + lượng từ / 多少 + danh từ", explanation: "几 thường đi với lượng từ và hỏi số lượng nhỏ; 多少 dùng rộng hơn khi chưa biết số lượng.", example: "这些水果一共多少钱？", examplePinyin: "Zhèxiē shuǐguǒ yígòng duōshao qián?", exampleMeaning: "Chỗ hoa quả này tổng cộng bao nhiêu tiền?" }
    ],
    questions: [
      { id: "price-unit", prompt: "苹果多少钱一 ___？", pinyin: "Píngguǒ duōshao qián yì ___?", options: ["斤", "瓶", "张"], answer: "斤", feedback: "斤 là đơn vị cân nặng trong câu hỏi giá này." },
      { id: "two-before-classifier", prompt: "我要 ___ 瓶牛奶。", pinyin: "Wǒ yào ___ píng niúnǎi.", options: ["两", "二", "一共"], answer: "两", feedback: "Dùng 两 trước lượng từ 瓶." },
      { id: "more-again", prompt: "___来两个鸡蛋。", pinyin: "___ lái liǎng ge jīdàn.", options: ["再", "别的", "一共"], answer: "再", feedback: "再 diễn tả lấy thêm hoặc làm lại." },
      { id: "too-expensive", prompt: "这个苹果 ___ 贵了。", pinyin: "Zhège píngguǒ ___ guì le.", options: ["太", "慢", "行"], answer: "太", feedback: "太…了 diễn tả quá đắt." },
      { id: "total-price", prompt: "___三十五块钱。", pinyin: "___ sānshíwǔ kuài qián.", options: ["一共", "老板", "便宜"], answer: "一共", feedback: "一共 nêu tổng số tiền." }
    ]
  },
  8: {
    id: "emotional-chinese-1-8", number: 8,
    title: "Thời tiết hôm nay thế nào?", titleChinese: "今天的天气怎么样？", topic: "Thời tiết và các mùa",
    objectives: ["Hỏi và miêu tả thời tiết.", "Nói về nhiệt độ và mùa yêu thích.", "Dùng 怎么样, 最 và mẫu 不A不B."],
    dialogue: [
      { speaker: "A", hanzi: "今天的天气怎么样？", pinyin: "Jīntiān de tiānqì zěnmeyàng?", meaning: "Thời tiết hôm nay thế nào?" },
      { speaker: "B", hanzi: "今天下雨，有一点儿冷。", pinyin: "Jīntiān xiàyǔ, yǒu yìdiǎnr lěng.", meaning: "Hôm nay mưa, hơi lạnh một chút." },
      { speaker: "A", hanzi: "河内夏天怎么样？", pinyin: "Hénèi xiàtiān zěnmeyàng?", meaning: "Mùa hè ở Hà Nội thế nào?" },
      { speaker: "B", hanzi: "夏天很热，三十多度。", pinyin: "Xiàtiān hěn rè, sānshí duō dù.", meaning: "Mùa hè nóng lắm, hơn ba mươi độ." },
      { speaker: "A", hanzi: "你最喜欢哪个季节？", pinyin: "Nǐ zuì xǐhuan nǎ ge jìjié?", meaning: "Bạn thích mùa nào nhất?" },
      { speaker: "B", hanzi: "我喜欢春天，不冷不热，很舒服。", pinyin: "Wǒ xǐhuan chūntiān, bù lěng bú rè, hěn shūfu.", meaning: "Tôi thích mùa xuân, không lạnh cũng không nóng, rất dễ chịu." }
    ],
    vocabulary: l8Words,
    grammar: [
      { title: "Hỏi tình trạng với 怎么样", pattern: "Chủ đề + 怎么样？", explanation: "怎么样 đứng cuối câu hỏi để hỏi tình trạng, đặc điểm hoặc đánh giá.", example: "今天的天气怎么样？", examplePinyin: "Jīntiān de tiānqì zěnmeyàng?", exampleMeaning: "Thời tiết hôm nay thế nào?" },
      { title: "Cụm chủ-vị làm vị ngữ", pattern: "Chủ ngữ + [cụm chủ-vị]", explanation: "Một cụm có chủ ngữ riêng có thể làm phần miêu tả cho chủ đề lớn hơn, như 天气冷 trong 今天天气冷.", example: "今天的天气很好。", examplePinyin: "Jīntiān de tiānqì hěn hǎo.", exampleMeaning: "Thời tiết hôm nay rất đẹp." },
      { title: "Mức độ cao nhất với 最", pattern: "最 + động từ / tính từ", explanation: "最 đứng trước phần được nhấn mạnh, mang nghĩa “nhất”.", example: "我最喜欢秋天。", examplePinyin: "Wǒ zuì xǐhuan qiūtiān.", exampleMeaning: "Tôi thích mùa thu nhất." },
      { title: "Cặp phủ định 不A不B", pattern: "不 + tính từ A + 不 + tính từ B", explanation: "Cấu trúc này diễn tả trạng thái ở mức vừa phải, không A cũng không B.", example: "春天不冷不热。", examplePinyin: "Chūntiān bù lěng bú rè.", exampleMeaning: "Mùa xuân không lạnh cũng không nóng." }
    ],
    questions: [
      { id: "weather-how", prompt: "今天的天气 ___？", pinyin: "Jīntiān de tiānqì ___?", options: ["怎么样", "季节", "下雨"], answer: "怎么样", feedback: "怎么样 dùng để hỏi thời tiết ra sao." },
      { id: "rain-verb", prompt: "今天 ___ 雨。", pinyin: "Jīntiān ___ yǔ.", options: ["下", "晴天", "度"], answer: "下", feedback: "下雨 nghĩa là mưa rơi/trời mưa." },
      { id: "most", prompt: "我 ___ 喜欢春天。", pinyin: "Wǒ ___ xǐhuan chūntiān.", options: ["最", "对", "冷"], answer: "最", feedback: "最 đứng trước động từ để nói thích nhất." },
      { id: "neither-hot-cold", prompt: "春天不冷 ___ 热。", pinyin: "Chūntiān bù lěng ___ rè.", options: ["不", "最", "对"], answer: "不", feedback: "不A不B: không lạnh cũng không nóng." },
      { id: "temperature-unit", prompt: "今天三十 ___。", pinyin: "Jīntiān sānshí ___.", options: ["度", "季节", "雨"], answer: "度", feedback: "度 là đơn vị độ khi nói nhiệt độ." }
    ]
  },
  9: {
    id: "emotional-chinese-1-9", number: 9,
    title: "Xin hỏi, đến bệnh viện đi thế nào?", titleChinese: "请问，去医院怎么走？", topic: "Hỏi đường và vị trí",
    objectives: ["Hỏi và chỉ đường đến một địa điểm.", "Miêu tả vị trí tương đối và khoảng cách.", "Dùng 往, 离 và thời gian + 以后."],
    dialogue: [
      { speaker: "A", hanzi: "请问，去医院怎么走？", pinyin: "Qǐngwèn, qù yīyuàn zěnme zǒu?", meaning: "Xin hỏi, đến bệnh viện đi như thế nào?" },
      { speaker: "B", hanzi: "一直往前走，过银行以后往左拐。", pinyin: "Yìzhí wǎng qián zǒu, guò yínháng yǐhòu wǎng zuǒ guǎi.", meaning: "Cứ đi thẳng, qua ngân hàng rồi rẽ trái." },
      { speaker: "A", hanzi: "医院离这儿远吗？", pinyin: "Yīyuàn lí zhèr yuǎn ma?", meaning: "Bệnh viện cách đây có xa không?" },
      { speaker: "B", hanzi: "不远，在前面。走十分钟就到了。", pinyin: "Bù yuǎn, zài qiánmiàn. Zǒu shí fēnzhōng jiù dào le.", meaning: "Không xa, ở phía trước. Đi mười phút là đến." },
      { speaker: "A", hanzi: "从这儿到医院有多远？", pinyin: "Cóng zhèr dào yīyuàn yǒu duōyuǎn?", meaning: "Từ đây đến bệnh viện bao xa?" },
      { speaker: "B", hanzi: "大概两公里。", pinyin: "Dàgài liǎng gōnglǐ.", meaning: "Khoảng hai ki-lô-mét." }
    ],
    vocabulary: l9Words,
    grammar: [
      { title: "就 nêu kết quả gần/ngay", pattern: "Điều kiện hoặc hành động + 就 + kết quả", explanation: "就 có thể nêu kết quả xảy ra ngay hoặc tự nhiên sau hành động trước đó.", example: "一直走就到了。", examplePinyin: "Yìzhí zǒu jiù dào le.", exampleMeaning: "Cứ đi thẳng là đến." },
      { title: "Chỉ hướng với 往", pattern: "往 + hướng + động từ", explanation: "往 đứng trước hướng di chuyển để nói đi về phía nào.", example: "往左拐。", examplePinyin: "Wǎng zuǒ guǎi.", exampleMeaning: "Rẽ trái." },
      { title: "Nói vị trí", pattern: "Địa điểm + 在 + vị trí", explanation: "在 kết nối địa điểm với vị trí; phía trước, cạnh bên dùng 前面、旁边.", example: "医院在银行旁边。", examplePinyin: "Yīyuàn zài yínháng pángbiān.", exampleMeaning: "Bệnh viện ở cạnh ngân hàng." },
      { title: "Khoảng cách với 离", pattern: "A + 离 + B + (有) + khoảng cách", explanation: "离 nối hai địa điểm để nói chúng cách nhau bao xa; dùng 多远 để hỏi khoảng cách.", example: "医院离这儿两公里。", examplePinyin: "Yīyuàn lí zhèr liǎng gōnglǐ.", exampleMeaning: "Bệnh viện cách đây hai ki-lô-mét." },
      { title: "多 hỏi mức độ/khoảng cách", pattern: "多 + tính từ", explanation: "多 đứng trước từ chỉ độ dài, xa gần hoặc thời lượng để hỏi mức độ.", example: "从这儿到医院有多远？", examplePinyin: "Cóng zhèr dào yīyuàn yǒu duōyuǎn?", exampleMeaning: "Từ đây đến bệnh viện bao xa?" },
      { title: "以后 nêu mốc sau đó", pattern: "Sự việc / mốc + 以后", explanation: "以后 đứng sau một mốc để chỉ sau thời điểm hoặc sự việc đó.", example: "过银行以后往左拐。", examplePinyin: "Guò yínháng yǐhòu wǎng zuǒ guǎi.", exampleMeaning: "Qua ngân hàng rồi rẽ trái." }
    ],
    questions: [
      { id: "direction-wang", prompt: "___左拐。", pinyin: "___ zuǒ guǎi.", options: ["往", "离", "以后"], answer: "往", feedback: "往 đứng trước hướng để nói rẽ về phía nào." },
      { id: "place-side", prompt: "医院在银行 ___。", pinyin: "Yīyuàn zài yínháng ___.", options: ["旁边", "多久", "分钟"], answer: "旁边", feedback: "旁边 nghĩa là bên cạnh." },
      { id: "distance-marker", prompt: "医院 ___ 这儿不远。", pinyin: "Yīyuàn ___ zhèr bù yuǎn.", options: ["离", "拐", "问"], answer: "离", feedback: "离 nối hai địa điểm để nêu khoảng cách." },
      { id: "ask-distance", prompt: "医院离这儿多 ___？", pinyin: "Yīyuàn lí zhèr duō ___?", options: ["远", "左", "前面"], answer: "远", feedback: "多远 hỏi khoảng cách xa bao nhiêu." },
      { id: "after-marker", prompt: "过银行 ___ 往左拐。", pinyin: "Guò yínháng ___ wǎng zuǒ guǎi.", options: ["以后", "右", "近"], answer: "以后", feedback: "以后 theo sau mốc để nói sau khi qua ngân hàng." }
    ]
  },
  10: {
    id: "emotional-chinese-1-10", number: 10,
    title: "Bạn đang làm gì vậy?", titleChinese: "你在做什么呢？", topic: "Hành động đang diễn ra và đi lại",
    objectives: ["Hỏi và nói hành động đang diễn ra.", "Nêu thứ tự hai hoạt động với 先…然后….", "Nói muốn làm gì và chọn phương tiện phù hợp."],
    dialogue: [
      { speaker: "A", hanzi: "喂，你在做什么呢？", pinyin: "Wèi, nǐ zài zuò shénme ne?", meaning: "A lô, bạn đang làm gì vậy?" },
      { speaker: "B", hanzi: "我在看电视呢。你周末有空儿吗？", pinyin: "Wǒ zài kàn diànshì ne. Nǐ zhōumò yǒu kòngr ma?", meaning: "Tôi đang xem ti-vi. Cuối tuần bạn có rảnh không?" },
      { speaker: "A", hanzi: "有。我们一起去电影院吧。", pinyin: "Yǒu. Wǒmen yìqǐ qù diànyǐngyuàn ba.", meaning: "Có. Chúng ta cùng đi rạp chiếu phim nhé." },
      { speaker: "B", hanzi: "好，我想看新电影。先吃饭，然后去看电影。", pinyin: "Hǎo, wǒ xiǎng kàn xīn diànyǐng. Xiān chī fàn, ránhòu qù kàn diànyǐng.", meaning: "Được, tôi muốn xem phim mới. Ăn trước, sau đó đi xem phim." },
      { speaker: "A", hanzi: "我们怎么去？", pinyin: "Wǒmen zěnme qù?", meaning: "Chúng ta đi bằng gì?" },
      { speaker: "B", hanzi: "我骑自行车，你坐公交车。电影票我来买。", pinyin: "Wǒ qí zìxíngchē, nǐ zuò gōngjiāochē. Diànyǐng piào wǒ lái mǎi.", meaning: "Tôi đi xe đạp, bạn đi xe buýt. Vé phim để tôi mua." }
    ],
    vocabulary: l10Words,
    grammar: [
      { title: "喂 dùng để bắt đầu lời thoại qua điện thoại", pattern: "喂，+ lời hỏi / lời chào", explanation: "喂 là thán từ thường dùng khi nghe hoặc bắt đầu cuộc gọi điện thoại.", example: "喂，你在做什么呢？", examplePinyin: "Wèi, nǐ zài zuò shénme ne?", exampleMeaning: "A lô, bạn đang làm gì vậy?" },
      { title: "Hành động đang diễn ra", pattern: "在 + động từ + 呢", explanation: "在 đứng trước động từ và 呢 ở cuối câu nhấn mạnh hành động đang tiếp diễn. Phủ định thường dùng 没在 + động từ.", example: "我在看电视呢。", examplePinyin: "Wǒ zài kàn diànshì ne.", exampleMeaning: "Tôi đang xem ti-vi." },
      { title: "Nêu thứ tự với 先…然后…", pattern: "先 + hành động 1，然后 + hành động 2", explanation: "先…然后… trình bày việc làm trước rồi đến việc làm sau.", example: "先吃饭，然后去看电影。", examplePinyin: "Xiān chī fàn, ránhòu qù kàn diànyǐng.", exampleMeaning: "Ăn cơm trước, sau đó đi xem phim." },
      { title: "Nói dự định với 想", pattern: "想 + động từ", explanation: "想 đứng trước động từ để nói muốn hoặc dự định làm việc gì.", example: "我想看新电影。", examplePinyin: "Wǒ xiǎng kàn xīn diànyǐng.", exampleMeaning: "Tôi muốn xem phim mới." },
      { title: "Động từ đi với phương tiện", pattern: "骑 + xe đạp/xe máy; 坐 + xe buýt/ô tô/tàu", explanation: "骑 dùng với phương tiện người cưỡi/điều khiển; 坐 dùng với phương tiện mà người ngồi trên đó.", example: "我骑自行车去，你坐公交车去。", examplePinyin: "Wǒ qí zìxíngchē qù, nǐ zuò gōngjiāochē qù.", exampleMeaning: "Tôi đi xe đạp, bạn đi xe buýt." }
    ],
    questions: [
      { id: "ongoing-zai", prompt: "我 ___ 看电视呢。", pinyin: "Wǒ ___ kàn diànshì ne.", options: ["在", "先", "票"], answer: "在", feedback: "在 đặt trước động từ để diễn tả việc đang diễn ra." },
      { id: "sequence-first", prompt: "___吃饭，然后去看电影。", pinyin: "___ chī fàn, ránhòu qù kàn diànyǐng.", options: ["先", "想", "新"], answer: "先", feedback: "先 nêu việc làm trước; 然后 nêu việc làm sau." },
      { id: "intention-xiang", prompt: "我 ___ 看新电影。", pinyin: "Wǒ ___ kàn xīn diànyǐng.", options: ["想", "坐", "票"], answer: "想", feedback: "想 + động từ diễn tả muốn làm việc gì." },
      { id: "ride-bike", prompt: "我 ___ 自行车去电影院。", pinyin: "Wǒ ___ zìxíngchē qù diànyǐngyuàn.", options: ["骑", "坐", "张"], answer: "骑", feedback: "骑 đi với xe đạp hoặc xe máy." },
      { id: "take-bus", prompt: "我 ___ 公交车去。", pinyin: "Wǒ ___ gōngjiāochē qù.", options: ["坐", "骑", "一起"], answer: "坐", feedback: "坐 dùng với xe buýt." }
    ]
  }
};
