export type VocabularyItem = {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  partOfSpeech: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
};

export const lessons = [
  {
    number: 1,
    title: "Tên của bạn là gì?",
    titleChinese: "你叫什么名字？",
    topic: "Chào hỏi và giới thiệu",
    grammar: "什么 · 叫 · 呢",
    status: "Đang học"
  },
  {
    number: 2,
    title: "Nhà bạn có những ai?",
    titleChinese: "你家都有什么人？",
    topic: "Nói về gia đình",
    grammar: "有 · 吗 · 和",
    status: "Sắp ra mắt"
  },
  {
    number: 3,
    title: "Trên bàn có một quyển sách",
    titleChinese: "桌子上有一本书",
    topic: "Vị trí và đồ vật",
    grammar: "在 · 哪儿 · lượng từ",
    status: "Sắp ra mắt"
  },
  {
    number: 4,
    title: "Bạn biết nói tiếng Trung không?",
    titleChinese: "你会说汉语吗？",
    topic: "Nói về khả năng",
    grammar: "会 · 怎么",
    status: "Sắp ra mắt"
  },
  {
    number: 5,
    title: "Hôm nay ngày mấy tháng mấy?",
    titleChinese: "今天是几月几号？",
    topic: "Ngày tháng và thứ",
    grammar: "Thứ tự ngày tháng",
    status: "Sắp ra mắt"
  }
];

export const vocabulary: VocabularyItem[] = [
  { id: "ec1-lesson1-ni", hanzi: "你", pinyin: "nǐ", meaning: "bạn", partOfSpeech: "đại từ", example: "你好！", examplePinyin: "Nǐ hǎo!", exampleMeaning: "Chào bạn!" },
  { id: "ec1-lesson1-hao", hanzi: "好", pinyin: "hǎo", meaning: "tốt, khỏe", partOfSpeech: "tính từ", example: "你好！", examplePinyin: "Nǐ hǎo!", exampleMeaning: "Chào bạn!" },
  { id: "ec1-lesson1-jiao", hanzi: "叫", pinyin: "jiào", meaning: "gọi, tên là", partOfSpeech: "động từ", example: "我叫安。", examplePinyin: "Wǒ jiào Ān.", exampleMeaning: "Mình tên An." },
  { id: "ec1-lesson1-shenme", hanzi: "什么", pinyin: "shénme", meaning: "gì, cái gì", partOfSpeech: "đại từ nghi vấn", example: "你叫什么名字？", examplePinyin: "Nǐ jiào shénme míngzi?", exampleMeaning: "Bạn tên gì?" },
  { id: "ec1-lesson1-mingzi", hanzi: "名字", pinyin: "míngzi", meaning: "tên gọi", partOfSpeech: "danh từ", example: "我的名字是安。", examplePinyin: "Wǒ de míngzi shì Ān.", exampleMeaning: "Tên mình là An." },
  { id: "ec1-lesson1-wo", hanzi: "我", pinyin: "wǒ", meaning: "tôi, mình", partOfSpeech: "đại từ", example: "我叫安。", examplePinyin: "Wǒ jiào Ān.", exampleMeaning: "Mình tên An." },
  { id: "ec1-lesson1-ne", hanzi: "呢", pinyin: "ne", meaning: "còn… thì sao?", partOfSpeech: "trợ từ", example: "你呢？", examplePinyin: "Nǐ ne?", exampleMeaning: "Còn bạn?" },
  { id: "ec1-lesson1-shi", hanzi: "是", pinyin: "shì", meaning: "là", partOfSpeech: "động từ", example: "我是越南人。", examplePinyin: "Wǒ shì Yuènán rén.", exampleMeaning: "Mình là người Việt Nam." }
];

export const dialogue = [
  { speaker: "A", hanzi: "你好！", pinyin: "Nǐ hǎo!", meaning: "Chào bạn!" },
  { speaker: "B", hanzi: "你好！你叫什么名字？", pinyin: "Nǐ hǎo! Nǐ jiào shénme míngzi?", meaning: "Chào bạn! Bạn tên gì?" },
  { speaker: "A", hanzi: "我叫安。你呢？", pinyin: "Wǒ jiào Ān. Nǐ ne?", meaning: "Mình tên An. Còn bạn?" },
  { speaker: "B", hanzi: "我叫美玲。很高兴认识你。", pinyin: "Wǒ jiào Měilíng. Hěn gāoxìng rènshi nǐ.", meaning: "Mình tên Mỹ Linh. Rất vui được làm quen với bạn." }
];

export const tones = [
  { tone: "Thanh 1", pinyin: "mā", hanzi: "妈", meaning: "mẹ", contour: "level" },
  { tone: "Thanh 2", pinyin: "má", hanzi: "麻", meaning: "cây gai", contour: "rise" },
  { tone: "Thanh 3", pinyin: "mǎ", hanzi: "马", meaning: "ngựa", contour: "dip" },
  { tone: "Thanh 4", pinyin: "mà", hanzi: "骂", meaning: "mắng", contour: "fall" },
  { tone: "Thanh nhẹ", pinyin: "ma", hanzi: "吗", meaning: "trợ từ nghi vấn", contour: "light" }
];
