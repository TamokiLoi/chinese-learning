export type PronunciationExample = {
  hanzi: string;
  pinyin: string;
  meaning: string;
};

export type PronunciationQuestion = {
  prompt: string;
  options: string[];
  answer: string;
  feedback: string;
};

export type PronunciationLesson = {
  number: number;
  title: string;
  pages: string;
  summary: string;
  initialGroups?: { label: string; sounds: string[] }[];
  finalGroups?: { label: string; sounds: string[] }[];
  rules: { title: string; body: string; examples?: string }[];
  examples: PronunciationExample[];
  quiz: PronunciationQuestion[];
};

export const pronunciationLessons: PronunciationLesson[] = [
  {
    number: 1,
    title: "Âm môi, nguyên âm đơn và 4 thanh",
    pages: "19–35",
    summary: "Làm quen cách ghép thanh mẫu, vận mẫu và thanh điệu; bắt đầu với b, p, m, f và a, o, e, i, u, ü.",
    initialGroups: [{ label: "Âm môi và âm môi răng", sounds: ["b", "p", "m", "f"] }],
    finalGroups: [{ label: "Nguyên âm đơn", sounds: ["a", "o", "e", "i", "u", "ü"] }],
    rules: [
      { title: "Một âm tiết có ba phần", body: "Thanh mẫu đứng đầu, vận mẫu theo sau; thanh điệu cho biết đường đi của giọng. Một âm tiết có thể không có thanh mẫu.", examples: "m + a + thanh 1 → mā" },
      { title: "Phân biệt 4 thanh cơ bản", body: "Thanh 1 cao và ngang; thanh 2 đi lên; thanh 3 hạ thấp rồi nhấc lên khi đọc riêng; thanh 4 hạ nhanh và dứt khoát.", examples: "mā · má · mǎ · mà" },
      { title: "Giữ khác biệt giữa b và p", body: "Hai âm gần vị trí cấu âm; b không bật hơi mạnh, p bật hơi rõ. Có thể đặt bàn tay trước miệng để cảm nhận luồng hơi.", examples: "bā · pā" }
    ],
    examples: [
      { hanzi: "八", pinyin: "bā", meaning: "số tám" }, { hanzi: "怕", pinyin: "pà", meaning: "sợ" },
      { hanzi: "妈", pinyin: "mā", meaning: "mẹ" }, { hanzi: "发", pinyin: "fā", meaning: "phát ra" },
      { hanzi: "波", pinyin: "bō", meaning: "làn sóng" }, { hanzi: "米", pinyin: "mǐ", meaning: "gạo" },
      { hanzi: "不", pinyin: "bù", meaning: "không" }, { hanzi: "鱼", pinyin: "yú", meaning: "cá; luyện ü" }
    ],
    quiz: [
      { prompt: "Âm tiết mā dùng thanh nào?", options: ["Thanh 1", "Thanh 2", "Thanh 4"], answer: "Thanh 1", feedback: "Đúng: mā giữ cao và ngang." },
      { prompt: "Âm nào bật hơi rõ hơn trong cặp bā / pā?", options: ["b", "p", "Hai âm bật hơi như nhau"], answer: "p", feedback: "Đúng: p là âm bật hơi; b không bật hơi mạnh." },
      { prompt: "Vận mẫu nào có hai chấm trên chữ u?", options: ["u", "ü", "o"], answer: "ü", feedback: "Đúng: ü là nguyên âm riêng, khác u." }
    ]
  },
  {
    number: 2,
    title: "Âm đầu lưỡi và âm cuống lưỡi",
    pages: "36–46",
    summary: "Học d, t, n, l cùng g, k, h; tiếp tục đọc rõ thanh mẫu và ôn thanh điệu.",
    initialGroups: [
      { label: "Âm đầu lưỡi", sounds: ["d", "t", "n", "l"] },
      { label: "Âm cuống lưỡi", sounds: ["g", "k", "h"] }
    ],
    rules: [
      { title: "Lưỡi đặt ở vị trí khác nhau", body: "Nhóm d, t, n, l tạo âm ở phía trước miệng. Nhóm g, k, h tạo âm lùi về phía cuống lưỡi.", examples: "dā · tā · nā · lā / gē · kē · hē" },
      { title: "Nhận biết bật hơi", body: "Trong cặp d/t và g/k, t và k bật hơi mạnh hơn. Đọc chậm từng cặp rồi tăng dần tốc độ.", examples: "dà / tà · gē / kē" },
      { title: "Ôn thanh điệu trên âm tiết mới", body: "Không đổi đường đi của thanh khi thay thanh mẫu. Hãy nghe và đọc trọn âm tiết thay vì gọi riêng tên chữ cái.", examples: "nǐ · lǐ · kǒu · hǎo" }
    ],
    examples: [
      { hanzi: "大", pinyin: "dà", meaning: "to, lớn" }, { hanzi: "他", pinyin: "tā", meaning: "anh ấy" },
      { hanzi: "你", pinyin: "nǐ", meaning: "bạn" }, { hanzi: "来", pinyin: "lái", meaning: "đến" },
      { hanzi: "哥", pinyin: "gē", meaning: "anh trai" }, { hanzi: "可", pinyin: "kě", meaning: "có thể" },
      { hanzi: "好", pinyin: "hǎo", meaning: "tốt" }, { hanzi: "花", pinyin: "huā", meaning: "hoa" }
    ],
    quiz: [
      { prompt: "Âm nào trong cặp g/k bật hơi?", options: ["g", "k", "Cả hai"], answer: "k", feedback: "Đúng: k bật hơi rõ hơn g." },
      { prompt: "Nhóm nào là âm đầu lưỡi trong bài này?", options: ["d, t, n, l", "g, k, h", "j, q, x"], answer: "d, t, n, l", feedback: "Đúng: bài 2 bắt đầu nhóm d, t, n, l." },
      { prompt: "Từ nào có thanh 3?", options: ["tā", "nǐ", "gē"], answer: "nǐ", feedback: "Đúng: dấu hỏi của nǐ là thanh 3." }
    ]
  },
  {
    number: 3,
    title: "Vận mẫu ghép của a, e, o",
    pages: "47–60",
    summary: "Ghép ai, ei, ao, ou, an, en, ang, eng, ong và luyện biến điệu thanh 3.",
    finalGroups: [
      { label: "Vận mẫu ghép", sounds: ["ai", "ei", "ao", "ou"] },
      { label: "Âm mũi trước", sounds: ["an", "en"] },
      { label: "Âm mũi sau", sounds: ["ang", "eng", "ong"] }
    ],
    rules: [
      { title: "Nghe rõ phần lướt của vận mẫu", body: "Vận mẫu ghép có chuyển động giữa các nguyên âm. Đọc liền mạch thành một âm tiết, không tách thành hai nhịp.", examples: "ài · méi · hǎo · gǒu" },
      { title: "Phân biệt -n và -ng", body: "Ở nhóm -n, âm kết thúc phía trước miệng; nhóm -ng kết thúc lùi về phía sau. Giữ nguyên phụ âm cuối khi đọc.", examples: "ān / āng · ēn / ēng" },
      { title: "Hai thanh 3 đứng cạnh nhau", body: "Khi một thanh 3 đứng trước một thanh 3 khác trong cùng cụm, thanh thứ nhất thường đọc thành thanh 2; dấu pinyin vẫn giữ thanh gốc.", examples: "nǐ hǎo → đọc gần như ní hǎo" }
    ],
    examples: [
      { hanzi: "爱", pinyin: "ài", meaning: "yêu" }, { hanzi: "美", pinyin: "měi", meaning: "đẹp" },
      { hanzi: "好", pinyin: "hǎo", meaning: "tốt" }, { hanzi: "走", pinyin: "zǒu", meaning: "đi bộ" },
      { hanzi: "安", pinyin: "ān", meaning: "yên bình" }, { hanzi: "冷", pinyin: "lěng", meaning: "lạnh" },
      { hanzi: "忙", pinyin: "máng", meaning: "bận" }, { hanzi: "中", pinyin: "zhōng", meaning: "ở giữa" }
    ],
    quiz: [
      { prompt: "Trong cụm nǐ hǎo, thanh 3 đầu thường được đọc gần thành thanh nào?", options: ["Thanh 1", "Thanh 2", "Thanh 4"], answer: "Thanh 2", feedback: "Đúng: nǐ hǎo thường đọc gần như ní hǎo." },
      { prompt: "Cặp nào đối chiếu âm cuối -n và -ng?", options: ["ān / āng", "mā / má", "bā / pā"], answer: "ān / āng", feedback: "Đúng: khác biệt nằm ở vị trí âm mũi cuối." },
      { prompt: "Vận mẫu nào thuộc nhóm bài 3?", options: ["iong", "ang", "üe"], answer: "ang", feedback: "Đúng: ang là vận mẫu ghép của nhóm a/e/o." }
    ]
  },
  {
    number: 4,
    title: "j, q, x; vận mẫu ü và thanh nhẹ",
    pages: "61–73",
    summary: "Luyện nhóm âm mặt lưỡi j, q, x; các vận mẫu üe, üan, ün; thanh nhẹ và cách ghi ü.",
    initialGroups: [{ label: "Âm mặt lưỡi", sounds: ["j", "q", "x"] }],
    finalGroups: [{ label: "Vận mẫu ghép của ü", sounds: ["üe", "üan", "ün"] }],
    rules: [
      { title: "Giữ lưỡi ở phía trước", body: "j, q, x là nhóm âm mặt lưỡi. q bật hơi; j và x không bật hơi như q.", examples: "jī · qī · xī" },
      { title: "Bỏ hai chấm ü sau j, q, x", body: "Sau j, q, x, chữ ü viết thành u nhưng cách đọc vẫn là ü. Sau n và l phải giữ hai chấm để tránh nhầm với u.", examples: "jū · qū · lǜ" },
      { title: "Thanh nhẹ ngắn và nhẹ", body: "Một số âm tiết không mang thanh riêng trong từ hoặc cụm quen dùng; đọc ngắn, nhẹ, cao độ phụ thuộc âm tiết đứng trước.", examples: "māma · péngyou · wǒmen" }
    ],
    examples: [
      { hanzi: "鸡", pinyin: "jī", meaning: "gà" }, { hanzi: "七", pinyin: "qī", meaning: "bảy" },
      { hanzi: "西", pinyin: "xī", meaning: "phía tây" }, { hanzi: "月", pinyin: "yuè", meaning: "mặt trăng; tháng" },
      { hanzi: "全", pinyin: "quán", meaning: "toàn bộ" }, { hanzi: "绿", pinyin: "lǜ", meaning: "xanh lá" },
      { hanzi: "妈妈", pinyin: "māma", meaning: "mẹ (âm tiết sau nhẹ)" }, { hanzi: "朋友", pinyin: "péngyou", meaning: "bạn bè (âm tiết sau nhẹ)" }
    ],
    quiz: [
      { prompt: "j, q, x thuộc nhóm nào?", options: ["Âm môi", "Âm mặt lưỡi", "Âm đầu lưỡi sau"], answer: "Âm mặt lưỡi", feedback: "Đúng: bài 4 tập trung vào j, q, x." },
      { prompt: "Sau j, ü thường được viết như thế nào?", options: ["jü", "ju", "jue"], answer: "ju", feedback: "Đúng: bỏ hai chấm sau j, nhưng vẫn đọc âm ü." },
      { prompt: "Trong péngyou, âm tiết nào thường đọc nhẹ?", options: ["péng", "you", "Cả hai"], answer: "you", feedback: "Đúng: âm tiết sau thường mang thanh nhẹ trong ví dụ này." }
    ]
  },
  {
    number: 5,
    title: "Vận mẫu ghép của i và cách ghi i",
    pages: "74–87",
    summary: "Học ia, ie, ian, iang, iao, iou, in, ing, iong; ghép vận mẫu với thanh mẫu và đọc âm mũi cuối.",
    finalGroups: [
      { label: "Vận mẫu bắt đầu bằng i", sounds: ["ia", "ie", "iao"] },
      { label: "Âm mũi trước", sounds: ["ian", "in"] },
      { label: "Âm mũi sau", sounds: ["iang", "ing", "iong"] },
      { label: "Dạng rút gọn sau thanh mẫu", sounds: ["iou → iu"] }
    ],
    rules: [
      { title: "Âm tiết i không có thanh mẫu dùng y", body: "Khi đứng đầu âm tiết, i đổi sang y theo quy tắc chính tả pinyin; âm đọc vẫn giữ nguyên.", examples: "i → yi · ia → ya · ie → ye · iao → yao" },
      { title: "Một số vận mẫu được viết gọn", body: "Sau thanh mẫu, iou thường viết thành iu. Khi không có thanh mẫu, dạng đầy đủ được ghi là you.", examples: "li + ou → liu · you" },
      { title: "Đánh dấu thanh trên nguyên âm chính", body: "Trong vận mẫu ghép, ưu tiên đặt dấu trên a; nếu không có a thì xét e hoặc o. Với iu và ui, dấu đặt trên nguyên âm đứng sau.", examples: "jiā · liú · guǐ" }
    ],
    examples: [
      { hanzi: "鸭", pinyin: "yā", meaning: "vịt" }, { hanzi: "夜", pinyin: "yè", meaning: "đêm" },
      { hanzi: "先", pinyin: "xiān", meaning: "trước" }, { hanzi: "两", pinyin: "liǎng", meaning: "hai" },
      { hanzi: "脚", pinyin: "jiǎo", meaning: "bàn chân" }, { hanzi: "流", pinyin: "liú", meaning: "chảy" },
      { hanzi: "金", pinyin: "jīn", meaning: "vàng; kim loại" }, { hanzi: "兄", pinyin: "xiōng", meaning: "anh trai" }
    ],
    quiz: [
      { prompt: "Khi i đứng đầu âm tiết mà không có thanh mẫu, thường viết thành gì?", options: ["w", "y", "ü"], answer: "y", feedback: "Đúng: i đổi sang y ở đầu âm tiết theo chính tả pinyin." },
      { prompt: "Dạng viết gọn của iou sau thanh mẫu là gì?", options: ["iu", "ui", "un"], answer: "iu", feedback: "Đúng: ví dụ liou được viết liu." },
      { prompt: "Vận mẫu nào có trong bài 5?", options: ["iong", "uang", "üan"], answer: "iong", feedback: "Đúng: iong thuộc nhóm vận mẫu ghép của i." }
    ]
  },
  {
    number: 6,
    title: "zh, ch, sh, r; âm cuốn lưỡi và biến điệu",
    pages: "88–99",
    summary: "Luyện nhóm âm đầu lưỡi sau, vận mẫu cuốn lưỡi er, cùng quy tắc biến điệu của 不 và 一.",
    initialGroups: [{ label: "Âm đầu lưỡi sau", sounds: ["zh", "ch", "sh", "r"] }],
    finalGroups: [{ label: "Vận mẫu cuốn lưỡi", sounds: ["er"] }],
    rules: [
      { title: "Phân biệt zh/ch/sh/r với z/c/s", body: "Nhóm zh, ch, sh, r đọc với đầu lưỡi cong/lùi hơn. ch bật hơi; zh không bật hơi mạnh.", examples: "zhī · chī · shī · rì" },
      { title: "Âm tiết er và âm hóa 儿", body: "er có thể đứng riêng; trong cách nói có âm hóa, 儿 nối vào âm tiết trước và làm âm cuối cuốn lưỡi. Không phải mọi từ có 儿 đều bắt buộc đọc giống nhau ở mọi vùng.", examples: "ér · zhèr · nǎr" },
      { title: "Biến điệu 不 và 一", body: "不 thường đổi từ bù sang bú trước âm tiết thanh 4. 一 thường đọc yí trước thanh 4, yì trước thanh 1, 2 hoặc 3; khi đọc riêng hoặc ở cuối cụm thường giữ yī.", examples: "bú shì · yí ge · yì tiān · dì-yī" }
    ],
    examples: [
      { hanzi: "知", pinyin: "zhī", meaning: "biết" }, { hanzi: "吃", pinyin: "chī", meaning: "ăn" },
      { hanzi: "书", pinyin: "shū", meaning: "sách" }, { hanzi: "日", pinyin: "rì", meaning: "ngày; mặt trời" },
      { hanzi: "这儿", pinyin: "zhèr", meaning: "ở đây" }, { hanzi: "哪儿", pinyin: "nǎr", meaning: "ở đâu" },
      { hanzi: "不是", pinyin: "bú shì", meaning: "không phải" }, { hanzi: "一个", pinyin: "yí ge", meaning: "một cái" }
    ],
    quiz: [
      { prompt: "Âm nào bật hơi trong cặp zh/ch?", options: ["zh", "ch", "Hai âm như nhau"], answer: "ch", feedback: "Đúng: ch bật hơi; zh không bật hơi mạnh." },
      { prompt: "不 trước âm tiết thanh 4 thường đọc thế nào?", options: ["bù", "bú", "bǔ"], answer: "bú", feedback: "Đúng: 不 đổi thành bú trước thanh 4." },
      { prompt: "一 trước âm tiết thanh 4 thường đọc thế nào?", options: ["yī", "yí", "yì"], answer: "yí", feedback: "Đúng: 一 thường đổi thành yí trước thanh 4." }
    ]
  },
  {
    number: 7,
    title: "z, c, s và số đếm",
    pages: "100–111",
    summary: "Phân biệt nhóm âm đầu lưỡi trước z, c, s và vận dụng âm tiết để đọc số đếm tiếng Trung.",
    initialGroups: [{ label: "Âm đầu lưỡi trước", sounds: ["z", "c", "s"] }],
    rules: [
      { title: "Nghe khác biệt giữa z, c, s", body: "z là âm tắc xát không bật hơi mạnh; c bật hơi rõ; s là âm xát. So sánh chúng với nhóm zh, ch, sh ở bài trước.", examples: "zī · cī · sī / zhī · chī · shī" },
      { title: "Luyện số qua cụm ngắn", body: "Đọc số cùng thanh điệu và giữ rõ âm đầu; chú ý các số có vận mẫu -i như sì và qī.", examples: "yī · èr · sān · sì · wǔ · liù · qī · bā · jiǔ · shí" }
    ],
    examples: [
      { hanzi: "零", pinyin: "líng", meaning: "không" }, { hanzi: "字", pinyin: "zì", meaning: "chữ" },
      { hanzi: "四", pinyin: "sì", meaning: "bốn" }, { hanzi: "早", pinyin: "zǎo", meaning: "sớm" },
      { hanzi: "菜", pinyin: "cài", meaning: "rau; món ăn" }, { hanzi: "三", pinyin: "sān", meaning: "ba" },
      { hanzi: "十", pinyin: "shí", meaning: "mười" }, { hanzi: "九", pinyin: "jiǔ", meaning: "chín" }
    ],
    quiz: [
      { prompt: "Âm nào bật hơi rõ trong nhóm z, c, s?", options: ["z", "c", "s"], answer: "c", feedback: "Đúng: c là âm bật hơi trong nhóm này." },
      { prompt: "Số 4 đọc là gì?", options: ["sì", "sān", "shí"], answer: "sì", feedback: "Đúng: 四 đọc sì, thanh 4." },
      { prompt: "Âm nào là âm xát trong nhóm z, c, s?", options: ["z", "c", "s"], answer: "s", feedback: "Đúng: s là âm xát; luồng hơi đi liên tục." }
    ]
  },
  {
    number: 8,
    title: "Vận mẫu ghép của u và cách ghi u",
    pages: "112–124",
    summary: "Hoàn thiện nhóm ua, uo, uai, uei, uan, uen, uang, ueng và ôn quy tắc viết pinyin.",
    finalGroups: [
      { label: "Vận mẫu ghép", sounds: ["ua", "uo", "uai"] },
      { label: "Dạng rút gọn sau thanh mẫu", sounds: ["uei → ui", "uen → un"] },
      { label: "Âm mũi cuối", sounds: ["uan", "uang", "ueng"] }
    ],
    rules: [
      { title: "Âm tiết u không có thanh mẫu dùng w", body: "Khi u đứng đầu âm tiết mà không có thanh mẫu, thêm w trong cách viết pinyin; âm đọc cơ bản không đổi.", examples: "u → wu · ua → wa · uo → wo · uai → wai" },
      { title: "Rút gọn uei và uen sau thanh mẫu", body: "Sau thanh mẫu, uei thường viết thành ui và uen thường viết thành un. Khi đứng đầu âm tiết, chúng được ghi wei và wen.", examples: "guī · lùn / wēi · wén" },
      { title: "Đọc trọn âm cuối -ng", body: "Trong uang và ueng, giữ phần âm mũi sau ở cuối âm tiết; tránh thay bằng âm -n.", examples: "guāng · wēng" }
    ],
    examples: [
      { hanzi: "我", pinyin: "wǒ", meaning: "tôi" }, { hanzi: "外", pinyin: "wài", meaning: "bên ngoài" },
      { hanzi: "花", pinyin: "huā", meaning: "hoa" }, { hanzi: "国", pinyin: "guó", meaning: "đất nước" },
      { hanzi: "归", pinyin: "guī", meaning: "trở về" }, { hanzi: "水", pinyin: "shuǐ", meaning: "nước" },
      { hanzi: "船", pinyin: "chuán", meaning: "thuyền" }, { hanzi: "光", pinyin: "guāng", meaning: "ánh sáng" }
    ],
    quiz: [
      { prompt: "u đứng đầu âm tiết thường được thêm chữ nào?", options: ["y", "w", "r"], answer: "w", feedback: "Đúng: u đổi thành wu khi đứng đầu âm tiết." },
      { prompt: "Dạng viết gọn của uei sau thanh mẫu là gì?", options: ["ui", "iu", "un"], answer: "ui", feedback: "Đúng: ví dụ gui được viết guī." },
      { prompt: "Cặp nào thể hiện quy tắc uen viết gọn sau thanh mẫu?", options: ["wen / lun", "wei / gui", "ya / jia"], answer: "wen / lun", feedback: "Đúng: uen đứng đầu là wen; sau thanh mẫu viết un như lun." }
    ]
  }
];
