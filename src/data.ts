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

export type DialogueLine = {
  speaker: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
};

export type GrammarPoint = {
  title: string;
  pattern: string;
  explanation: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  pinyin: string;
  options: string[];
  answer: string;
  feedback: string;
};

export type LessonContent = {
  id: string;
  number: number;
  title: string;
  titleChinese: string;
  topic: string;
  objectives: string[];
  dialogue: DialogueLine[];
  vocabulary: VocabularyItem[];
  grammar: GrammarPoint[];
  questions: QuizQuestion[];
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
    topic: "Gia đình, tuổi và nghề nghiệp",
    grammar: "有 · 吗 · 了 · 和 · 都",
    status: "Đang học"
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

const lessonOneVocabulary: VocabularyItem[] = [
  { id: "ec1-lesson1-ni", hanzi: "你", pinyin: "nǐ", meaning: "bạn", partOfSpeech: "đại từ", example: "你好！", examplePinyin: "Nǐ hǎo!", exampleMeaning: "Chào bạn!" },
  { id: "ec1-lesson1-hao", hanzi: "好", pinyin: "hǎo", meaning: "tốt, khỏe", partOfSpeech: "tính từ", example: "你好！", examplePinyin: "Nǐ hǎo!", exampleMeaning: "Chào bạn!" },
  { id: "ec1-lesson1-jiao", hanzi: "叫", pinyin: "jiào", meaning: "gọi, tên là", partOfSpeech: "động từ", example: "我叫安。", examplePinyin: "Wǒ jiào Ān.", exampleMeaning: "Mình tên An." },
  { id: "ec1-lesson1-shenme", hanzi: "什么", pinyin: "shénme", meaning: "gì, cái gì", partOfSpeech: "đại từ nghi vấn", example: "你叫什么名字？", examplePinyin: "Nǐ jiào shénme míngzi?", exampleMeaning: "Bạn tên gì?" },
  { id: "ec1-lesson1-mingzi", hanzi: "名字", pinyin: "míngzi", meaning: "tên gọi", partOfSpeech: "danh từ", example: "我的名字是安。", examplePinyin: "Wǒ de míngzi shì Ān.", exampleMeaning: "Tên mình là An." },
  { id: "ec1-lesson1-wo", hanzi: "我", pinyin: "wǒ", meaning: "tôi, mình", partOfSpeech: "đại từ", example: "我叫安。", examplePinyin: "Wǒ jiào Ān.", exampleMeaning: "Mình tên An." },
  { id: "ec1-lesson1-ne", hanzi: "呢", pinyin: "ne", meaning: "còn… thì sao?", partOfSpeech: "trợ từ", example: "你呢？", examplePinyin: "Nǐ ne?", exampleMeaning: "Còn bạn?" },
  { id: "ec1-lesson1-shi", hanzi: "是", pinyin: "shì", meaning: "là", partOfSpeech: "động từ", example: "我是越南人。", examplePinyin: "Wǒ shì Yuènán rén.", exampleMeaning: "Mình là người Việt Nam." }
];

const lessonTwoVocabulary: VocabularyItem[] = [
  { id: "ec1-lesson2-xuesheng", hanzi: "学生", pinyin: "xuésheng", meaning: "người đang đi học", partOfSpeech: "danh từ", example: "我不是学生。", examplePinyin: "Wǒ bú shì xuésheng.", exampleMeaning: "Tôi không phải học sinh, sinh viên." },
  { id: "ec1-lesson2-ma", hanzi: "吗", pinyin: "ma", meaning: "…không? …à?", partOfSpeech: "trợ từ nghi vấn", example: "你是学生吗？", examplePinyin: "Nǐ shì xuésheng ma?", exampleMeaning: "Bạn là học sinh, sinh viên à?" },
  { id: "ec1-lesson2-bu", hanzi: "不", pinyin: "bù", meaning: "không", partOfSpeech: "phó từ phủ định", example: "我不做老师。", examplePinyin: "Wǒ bú zuò lǎoshī.", exampleMeaning: "Tôi không làm giáo viên." },
  { id: "ec1-lesson2-gongzuo", hanzi: "工作", pinyin: "gōngzuò", meaning: "công việc; làm việc", partOfSpeech: "danh từ, động từ", example: "你做什么工作？", examplePinyin: "Nǐ zuò shénme gōngzuò?", exampleMeaning: "Bạn làm nghề gì?" },
  { id: "ec1-lesson2-zhiyuan", hanzi: "职员", pinyin: "zhíyuán", meaning: "nhân viên văn phòng", partOfSpeech: "danh từ", example: "我是职员。", examplePinyin: "Wǒ shì zhíyuán.", exampleMeaning: "Tôi là nhân viên văn phòng." },
  { id: "ec1-lesson2-duo", hanzi: "多", pinyin: "duō", meaning: "nhiều; bao nhiêu", partOfSpeech: "đại từ, phó từ", example: "你多大？", examplePinyin: "Nǐ duō dà?", exampleMeaning: "Bạn bao nhiêu tuổi?" },
  { id: "ec1-lesson2-da", hanzi: "大", pinyin: "dà", meaning: "to, lớn", partOfSpeech: "tính từ", example: "弟弟六岁，不大。", examplePinyin: "Dìdi liù suì, bú dà.", exampleMeaning: "Em trai sáu tuổi, còn nhỏ." },
  { id: "ec1-lesson2-sui", hanzi: "岁", pinyin: "suì", meaning: "tuổi", partOfSpeech: "danh từ", example: "爸爸五十四岁。", examplePinyin: "Bàba wǔshísì suì.", exampleMeaning: "Bố 54 tuổi." },
  { id: "ec1-lesson2-jia", hanzi: "家", pinyin: "jiā", meaning: "nhà, gia đình", partOfSpeech: "danh từ", example: "你家有几口人？", examplePinyin: "Nǐ jiā yǒu jǐ kǒu rén?", exampleMeaning: "Nhà bạn có mấy người?" },
  { id: "ec1-lesson2-you", hanzi: "有", pinyin: "yǒu", meaning: "có", partOfSpeech: "động từ", example: "我家有三口人。", examplePinyin: "Wǒ jiā yǒu sān kǒu rén.", exampleMeaning: "Nhà tôi có ba người." },
  { id: "ec1-lesson2-baba", hanzi: "爸爸", pinyin: "bàba", meaning: "bố, ba", partOfSpeech: "danh từ", example: "我爸爸是老师。", examplePinyin: "Wǒ bàba shì lǎoshī.", exampleMeaning: "Bố tôi là giáo viên." },
  { id: "ec1-lesson2-mama", hanzi: "妈妈", pinyin: "māma", meaning: "mẹ, má", partOfSpeech: "danh từ", example: "妈妈做什么工作？", examplePinyin: "Māma zuò shénme gōngzuò?", exampleMeaning: "Mẹ làm nghề gì?" },
  { id: "ec1-lesson2-he", hanzi: "和", pinyin: "hé", meaning: "và", partOfSpeech: "liên từ", example: "爸爸和妈妈都是老师。", examplePinyin: "Bàba hé māma dōu shì lǎoshī.", exampleMeaning: "Bố và mẹ đều là giáo viên." },
  { id: "ec1-lesson2-zuo", hanzi: "做", pinyin: "zuò", meaning: "làm", partOfSpeech: "động từ", example: "你做什么工作？", examplePinyin: "Nǐ zuò shénme gōngzuò?", exampleMeaning: "Bạn làm nghề gì?" },
  { id: "ec1-lesson2-dou", hanzi: "都", pinyin: "dōu", meaning: "đều, tất cả", partOfSpeech: "phó từ", example: "爸爸妈妈都是老师。", examplePinyin: "Bàba māma dōu shì lǎoshī.", exampleMeaning: "Bố mẹ đều là giáo viên." },
  { id: "ec1-lesson2-beijing", hanzi: "北京", pinyin: "Běijīng", meaning: "Bắc Kinh", partOfSpeech: "danh từ riêng", example: "老师在北京工作。", examplePinyin: "Lǎoshī zài Běijīng gōngzuò.", exampleMeaning: "Giáo viên làm việc ở Bắc Kinh." },
  { id: "ec1-lesson2-laoshi", hanzi: "老师", pinyin: "lǎoshī", meaning: "giáo viên", partOfSpeech: "danh từ", example: "妈妈是老师。", examplePinyin: "Māma shì lǎoshī.", exampleMeaning: "Mẹ là giáo viên." },
  { id: "ec1-lesson2-renshi", hanzi: "认识", pinyin: "rènshi", meaning: "quen, biết", partOfSpeech: "động từ", example: "很高兴认识你。", examplePinyin: "Hěn gāoxìng rènshi nǐ.", exampleMeaning: "Rất vui được làm quen với bạn." },
  { id: "ec1-lesson2-hen", hanzi: "很", pinyin: "hěn", meaning: "rất, lắm", partOfSpeech: "phó từ", example: "认识你很高兴。", examplePinyin: "Rènshi nǐ hěn gāoxìng.", exampleMeaning: "Rất vui được làm quen với bạn." },
  { id: "ec1-lesson2-gaoxing", hanzi: "高兴", pinyin: "gāoxìng", meaning: "vui", partOfSpeech: "tính từ", example: "我很高兴。", examplePinyin: "Wǒ hěn gāoxìng.", exampleMeaning: "Tôi rất vui." }
];

export const lessonContent: Record<number, LessonContent> = {
  1: {
    id: "emotional-chinese-1-1",
    number: 1,
    title: "Tên của bạn là gì?",
    titleChinese: "你叫什么名字？",
    topic: "Chào hỏi và giới thiệu",
    objectives: ["Chào hỏi khi gặp lần đầu.", "Hỏi và nói tên của mình.", "Hỏi lại bằng 呢."],
    dialogue: [
      { speaker: "A", hanzi: "你好！", pinyin: "Nǐ hǎo!", meaning: "Chào bạn!" },
      { speaker: "B", hanzi: "你好！你叫什么名字？", pinyin: "Nǐ hǎo! Nǐ jiào shénme míngzi?", meaning: "Chào bạn! Bạn tên gì?" },
      { speaker: "A", hanzi: "我叫安。你呢？", pinyin: "Wǒ jiào Ān. Nǐ ne?", meaning: "Mình tên An. Còn bạn?" },
      { speaker: "B", hanzi: "我叫美玲。很高兴认识你。", pinyin: "Wǒ jiào Měilíng. Hěn gāoxìng rènshi nǐ.", meaning: "Mình tên Mỹ Linh. Rất vui được làm quen với bạn." }
    ],
    vocabulary: lessonOneVocabulary,
    grammar: [{
      title: "Hỏi tên với 什么",
      pattern: "你叫什么名字？",
      explanation: "什么 dùng để hỏi thông tin chưa biết. Trong câu này, 什么 đứng trước 名字.",
      example: "你叫什么名字？",
      examplePinyin: "Nǐ jiào shénme míngzi?",
      exampleMeaning: "Bạn tên gì?"
    }],
    questions: [{
      id: "name-word",
      prompt: "你叫 ___ 名字？",
      pinyin: "Nǐ jiào ___ míngzi?",
      options: ["什么", "谁", "多少"],
      answer: "什么",
      feedback: "什么 dùng để hỏi “gì”."
    }]
  },
  2: {
    id: "emotional-chinese-1-2",
    number: 2,
    title: "Nhà bạn có những ai?",
    titleChinese: "你家都有什么人？",
    topic: "Gia đình, tuổi và nghề nghiệp",
    objectives: ["Hỏi và giới thiệu thành viên trong gia đình.", "Hỏi, nói tuổi và nghề nghiệp.", "Dùng 有, 吗, 和 và 都 trong câu."],
    dialogue: [
      { speaker: "A", hanzi: "你在北京工作吗？", pinyin: "Nǐ zài Běijīng gōngzuò ma?", meaning: "Bạn làm việc ở Bắc Kinh à?" },
      { speaker: "B", hanzi: "我在北京工作，是职员。", pinyin: "Wǒ zài Běijīng gōngzuò, shì zhíyuán.", meaning: "Mình làm việc ở Bắc Kinh, là nhân viên văn phòng." },
      { speaker: "A", hanzi: "你多大？", pinyin: "Nǐ duō dà?", meaning: "Bạn bao nhiêu tuổi?" },
      { speaker: "B", hanzi: "我二十五岁。", pinyin: "Wǒ èrshíwǔ suì.", meaning: "Mình 25 tuổi." },
      { speaker: "A", hanzi: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", meaning: "Nhà bạn có mấy người?" },
      { speaker: "B", hanzi: "我家有三口人：爸爸、妈妈和我。", pinyin: "Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.", meaning: "Nhà mình có ba người: bố, mẹ và mình." },
      { speaker: "A", hanzi: "你爸爸和妈妈都是老师吗？", pinyin: "Nǐ bàba hé māma dōu shì lǎoshī ma?", meaning: "Bố và mẹ bạn đều là giáo viên à?" },
      { speaker: "B", hanzi: "我爸爸是老师，妈妈是职员。", pinyin: "Wǒ bàba shì lǎoshī, māma shì zhíyuán.", meaning: "Bố mình là giáo viên, mẹ là nhân viên văn phòng." }
    ],
    vocabulary: lessonTwoVocabulary,
    grammar: [
      { title: "Câu hỏi có 吗", pattern: "Câu trần thuật + 吗？", explanation: "Đặt 吗 ở cuối câu để hỏi có hoặc không.", example: "你是学生吗？", examplePinyin: "Nǐ shì xuésheng ma?", exampleMeaning: "Bạn là học sinh, sinh viên à?" },
      { title: "了 chỉ sự thay đổi", pattern: "Câu + 了", explanation: "了 ở cuối câu cho biết tình trạng hoặc sự việc đã thay đổi.", example: "他现在不是学生了。", examplePinyin: "Tā xiànzài bú shì xuésheng le.", exampleMeaning: "Bây giờ anh ấy không còn là học sinh nữa." },
      { title: "Hỏi tuổi", pattern: "多大？ / 几岁？ / 多大年纪？", explanation: "Dùng 多大 để hỏi tuổi nói chung, 几岁 cho trẻ nhỏ và 多大年纪 khi hỏi người lớn tuổi.", example: "你爸爸多大？", examplePinyin: "Nǐ bàba duō dà?", exampleMeaning: "Bố bạn bao nhiêu tuổi?" },
      { title: "Câu có 有", pattern: "Chủ ngữ + 有 / 没有 + người hoặc sự vật", explanation: "有 diễn tả có. Dạng phủ định là 没有; có thể đặt 吗 cuối câu để hỏi.", example: "我家有三口人。", examplePinyin: "Wǒ jiā yǒu sān kǒu rén.", exampleMeaning: "Nhà tôi có ba người." },
      { title: "Liên từ 和", pattern: "Danh từ + 和 + danh từ", explanation: "和 nối hai hoặc nhiều danh từ, mang nghĩa “và”.", example: "爸爸和妈妈都是老师。", examplePinyin: "Bàba hé māma dōu shì lǎoshī.", exampleMeaning: "Bố và mẹ đều là giáo viên." },
      { title: "Phó từ 都", pattern: "Chủ ngữ + 都 + vị ngữ", explanation: "都 đứng trước vị ngữ để nói tất cả thành phần được nhắc đến đều như vậy.", example: "爸爸妈妈都是老师。", examplePinyin: "Bàba māma dōu shì lǎoshī.", exampleMeaning: "Bố mẹ đều là giáo viên." }
    ],
    questions: [
      { id: "family-exists", prompt: "我家 ___ 爸爸、妈妈和我。", pinyin: "Wǒ jiā ___ bàba, māma hé wǒ.", options: ["有", "做", "认识"], answer: "有", feedback: "有 diễn tả nhà có những thành viên đó." },
      { id: "parents-job", prompt: "爸爸和妈妈 ___ 是老师。", pinyin: "Bàba hé māma ___ shì lǎoshī.", options: ["都", "很", "岁"], answer: "都", feedback: "都 đứng trước vị ngữ để nói cả hai đều là giáo viên." },
      { id: "ask-age", prompt: "你爸爸 ___ 大？", pinyin: "Nǐ bàba ___ dà?", options: ["多", "和", "吗"], answer: "多", feedback: "多大 là cách hỏi tuổi thông thường." },
      { id: "question-particle", prompt: "你是职员 ___？", pinyin: "Nǐ shì zhíyuán ___?", options: ["吗", "和", "有"], answer: "吗", feedback: "吗 đặt ở cuối câu hỏi có hoặc không." },
      { id: "parents-occupation", prompt: "我爸爸和妈妈都是 ___。", pinyin: "Wǒ bàba hé māma dōu shì ___.", options: ["老师", "职员", "学生"], answer: "老师", feedback: "老师 là nghề nghiệp được nói đến trong câu." }
    ]
  }
};

export const vocabulary = lessonOneVocabulary;
export const dialogue = lessonContent[1].dialogue;

export const tones = [
  { tone: "Thanh 1", pinyin: "mā", hanzi: "妈", meaning: "mẹ", contour: "level" },
  { tone: "Thanh 2", pinyin: "má", hanzi: "麻", meaning: "cây gai", contour: "rise" },
  { tone: "Thanh 3", pinyin: "mǎ", hanzi: "马", meaning: "ngựa", contour: "dip" },
  { tone: "Thanh 4", pinyin: "mà", hanzi: "骂", meaning: "mắng", contour: "fall" },
  { tone: "Thanh nhẹ", pinyin: "ma", hanzi: "吗", meaning: "trợ từ nghi vấn", contour: "light" }
];
