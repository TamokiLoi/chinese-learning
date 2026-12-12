import { lessonContents06to10 } from "./lessonContent06to10";
import { lessonContents11to15 } from "./lessonContent11to15";
import { lessonContents16to25 } from "./lessonContent16to25";
import { lessonContentsVolume2Part1 } from "./lessonContentVolume2Part1";
import { lessonContentsVolume2Part2 } from "./lessonContentVolume2Part2";
import { lessonContentsVolume3 } from "./lessonContentVolume3";
import { newHskCourseLessons } from "./newHskCourse";
import { standardHskLessons } from "./standardHskCourse";
import { standardHskLessonsLevels2and3 } from "./standardHskCourseLevels2and3";
import { standardHskLessonsLevel4 } from "./standardHskCourseLevel4";
import { standardHskLessonsLevel5 } from "./standardHskCourseLevel5";
import { standardHskLessonsLevel6 } from "./standardHskCourseLevel6";

export type VocabularyItem = {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  partOfSpeech: string;
  example: string;
  examplePinyin: string;
  exampleMeaning: string;
  examples?: VocabularyExample[];
  sourceLevels?: string[];
  sourceReferences?: Array<{ level: string; row: number }>;
  sourceKind?: "textbook" | "syllabus-supplement";
  sourcePdfPage?: number;
  hanviet?: string;
  englishMeaning?: string;
};

export type VocabularyExample = {
  hanzi: string;
  pinyin: string;
  meaning: string;
  kind?: "usage" | "pattern-practice";
  sourceKind?: "textbook" | "workbook" | "app-authored";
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
  sourceKind?: "textbook" | "app-authored-practice";
  explanationSourceKind?: "textbook" | "app-authored-practice";
};

export type LessonBookNote = {
  title: string;
  kind: "word-usage" | "collocation" | "contrast";
  explanation: string;
  example?: string;
  examplePinyin?: string;
  exampleMeaning?: string;
  printedPage?: string | number;
};

export type QuizQuestion = {
  id: string;
  kind?: "choice" | "listening" | "pinyin" | "ordering";
  prompt: string;
  pinyin: string;
  options: string[];
  answer: string;
  feedback: string;
  audioText?: string;
  targetHanzi?: string;
  orderTokens?: Array<{ id: string; text: string }>;
};

export type LessonContent = {
  id: string;
  bookId?: "volume-1" | "volume-2" | "volume-3" | "hsk-course-1" | "hsk-course-2" | "hsk-course-3" | "standard-hsk-1" | "standard-hsk-2" | "standard-hsk-3" | "standard-hsk-4" | "standard-hsk-5" | "standard-hsk-6";
  bookNumber?: number;
  theoryPageRange?: string;
  workbookPageRange?: string;
  number: number;
  title: string;
  titleChinese: string;
  topic: string;
  objectives: string[];
  dialogue: DialogueLine[];
  vocabulary: VocabularyItem[];
  grammar: GrammarPoint[];
  bookNotes?: LessonBookNote[];
  questions: QuizQuestion[];
};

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
  { id: "ec1-lesson2-duo", hanzi: "多", pinyin: "duō", meaning: "chỉ mức độ; dùng trong câu hỏi tuổi 多大", partOfSpeech: "đại từ, phó từ", example: "你多大？", examplePinyin: "Nǐ duō dà?", exampleMeaning: "Bạn bao nhiêu tuổi?" },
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

const lessonThreeVocabulary: VocabularyItem[] = [
  { id: "ec1-lesson3-zhe", hanzi: "这", pinyin: "zhè", meaning: "này, đây", partOfSpeech: "đại từ chỉ định", example: "这是什么？", examplePinyin: "Zhè shì shénme?", exampleMeaning: "Đây là cái gì?" },
  { id: "ec1-lesson3-shu", hanzi: "书", pinyin: "shū", meaning: "sách", partOfSpeech: "danh từ", example: "这是什么书？", examplePinyin: "Zhè shì shénme shū?", exampleMeaning: "Đây là sách gì?" },
  { id: "ec1-lesson3-hanyu", hanzi: "汉语", pinyin: "hànyǔ", meaning: "tiếng Hán, tiếng Trung", partOfSpeech: "danh từ", example: "这是一本汉语书。", examplePinyin: "Zhè shì yì běn hànyǔ shū.", exampleMeaning: "Đây là một quyển sách tiếng Trung." },
  { id: "ec1-lesson3-shui", hanzi: "谁", pinyin: "shuí / shéi", meaning: "ai", partOfSpeech: "đại từ nghi vấn", example: "她是谁？", examplePinyin: "Tā shì shéi?", exampleMeaning: "Cô ấy là ai?" },
  { id: "ec1-lesson3-pengyou", hanzi: "朋友", pinyin: "péngyou", meaning: "bạn, bạn bè", partOfSpeech: "danh từ", example: "她是我的朋友。", examplePinyin: "Tā shì wǒ de péngyou.", exampleMeaning: "Cô ấy là bạn của tôi." },
  { id: "ec1-lesson3-ta", hanzi: "她", pinyin: "tā", meaning: "cô ấy", partOfSpeech: "đại từ", example: "她是谁？", examplePinyin: "Tā shì shéi?", exampleMeaning: "Cô ấy là ai?" },
  { id: "ec1-lesson3-zhuozi", hanzi: "桌子", pinyin: "zhuōzi", meaning: "cái bàn", partOfSpeech: "danh từ", example: "桌子上有什么？", examplePinyin: "Zhuōzi shàng yǒu shénme?", exampleMeaning: "Trên bàn có gì?" },
  { id: "ec1-lesson3-shang", hanzi: "上", pinyin: "shàng", meaning: "trên, phía trên", partOfSpeech: "phương vị từ", example: "桌子上有一个包。", examplePinyin: "Zhuōzi shàng yǒu yí ge bāo.", exampleMeaning: "Trên bàn có một cái túi." },
  { id: "ec1-lesson3-ben", hanzi: "本", pinyin: "běn", meaning: "quyển, cuốn (lượng từ cho sách)", partOfSpeech: "lượng từ", example: "我有一本书。", examplePinyin: "Wǒ yǒu yì běn shū.", exampleMeaning: "Tôi có một quyển sách." },
  { id: "ec1-lesson3-zai", hanzi: "在", pinyin: "zài", meaning: "ở, tại", partOfSpeech: "giới từ", example: "包在桌子上。", examplePinyin: "Bāo zài zhuōzi shàng.", exampleMeaning: "Túi ở trên bàn." },
  { id: "ec1-lesson3-nar", hanzi: "哪儿", pinyin: "nǎr", meaning: "đâu, chỗ nào", partOfSpeech: "đại từ nghi vấn", example: "你的包在哪儿？", examplePinyin: "Nǐ de bāo zài nǎr?", exampleMeaning: "Túi của bạn ở đâu?" },
  { id: "ec1-lesson3-na", hanzi: "那", pinyin: "nà", meaning: "kia, đó", partOfSpeech: "đại từ chỉ định", example: "那是什么？", examplePinyin: "Nà shì shénme?", exampleMeaning: "Kia là cái gì?" },
  { id: "ec1-lesson3-ge", hanzi: "个", pinyin: "gè", meaning: "cái, chiếc (lượng từ phổ biến)", partOfSpeech: "lượng từ", example: "那是一个包。", examplePinyin: "Nà shì yí ge bāo.", exampleMeaning: "Kia là một cái túi." },
  { id: "ec1-lesson3-bao", hanzi: "包", pinyin: "bāo", meaning: "túi, bao", partOfSpeech: "danh từ", example: "包里有一本书。", examplePinyin: "Bāo lǐ yǒu yì běn shū.", exampleMeaning: "Trong túi có một quyển sách." },
  { id: "ec1-lesson3-li", hanzi: "里", pinyin: "lǐ", meaning: "trong, bên trong", partOfSpeech: "phương vị từ", example: "书在包里。", examplePinyin: "Shū zài bāo lǐ.", exampleMeaning: "Sách ở trong túi." },
  { id: "ec1-lesson3-xiexie", hanzi: "谢谢", pinyin: "xièxie", meaning: "cảm ơn", partOfSpeech: "động từ", example: "谢谢你。", examplePinyin: "Xièxie nǐ.", exampleMeaning: "Cảm ơn bạn." },
  { id: "ec1-lesson3-bukeqi", hanzi: "不客气", pinyin: "bú kèqi", meaning: "không có gì, đừng khách sáo", partOfSpeech: "cụm từ", example: "不客气。", examplePinyin: "Bú kèqi.", exampleMeaning: "Không có gì." }
];

const lessonFourVocabulary: VocabularyItem[] = [
  { id: "ec1-lesson4-hui", hanzi: "会", pinyin: "huì", meaning: "biết, có thể (kỹ năng)", partOfSpeech: "động từ năng nguyện", example: "你会说汉语吗？", examplePinyin: "Nǐ huì shuō hànyǔ ma?", exampleMeaning: "Bạn biết nói tiếng Trung không?" },
  { id: "ec1-lesson4-shuo", hanzi: "说", pinyin: "shuō", meaning: "nói", partOfSpeech: "động từ", example: "我会说一点儿汉语。", examplePinyin: "Wǒ huì shuō yìdiǎnr hànyǔ.", exampleMeaning: "Tôi biết nói một chút tiếng Trung." },
  { id: "ec1-lesson4-yidianr", hanzi: "一点儿", pinyin: "yìdiǎnr", meaning: "một chút", partOfSpeech: "cụm số lượng", example: "我会说一点儿汉语。", examplePinyin: "Wǒ huì shuō yìdiǎnr hànyǔ.", exampleMeaning: "Tôi biết nói một chút tiếng Trung." },
  { id: "ec1-lesson4-hanzi", hanzi: "汉字", pinyin: "hànzì", meaning: "chữ Hán", partOfSpeech: "danh từ", example: "你会读汉字吗？", examplePinyin: "Nǐ huì dú hànzì ma?", exampleMeaning: "Bạn biết đọc chữ Hán không?" },
  { id: "ec1-lesson4-cai", hanzi: "菜", pinyin: "cài", meaning: "món ăn; rau", partOfSpeech: "danh từ", example: "这儿的菜很好吃。", examplePinyin: "Zhèr de cài hěn hǎochī.", exampleMeaning: "Món ăn ở đây rất ngon." },
  { id: "ec1-lesson4-ye", hanzi: "也", pinyin: "yě", meaning: "cũng", partOfSpeech: "phó từ", example: "我也会读汉字。", examplePinyin: "Wǒ yě huì dú hànzì.", exampleMeaning: "Tôi cũng biết đọc chữ Hán." },
  { id: "ec1-lesson4-du", hanzi: "读", pinyin: "dú", meaning: "đọc", partOfSpeech: "động từ", example: "我会读汉字。", examplePinyin: "Wǒ huì dú hànzì.", exampleMeaning: "Tôi biết đọc chữ Hán." },
  { id: "ec1-lesson4-meiguanxi", hanzi: "没关系", pinyin: "méi guānxi", meaning: "không sao, không có gì", partOfSpeech: "cụm từ", example: "没关系。", examplePinyin: "Méi guānxi.", exampleMeaning: "Không sao." },
  { id: "ec1-lesson4-hai", hanzi: "还", pinyin: "hái", meaning: "còn; vẫn; thêm nữa", partOfSpeech: "phó từ", example: "我还不会写汉字。", examplePinyin: "Wǒ hái bú huì xiě hànzì.", exampleMeaning: "Tôi vẫn chưa biết viết chữ Hán." },
  { id: "ec1-lesson4-haochi", hanzi: "好吃", pinyin: "hǎochī", meaning: "ngon (món ăn)", partOfSpeech: "tính từ", example: "这儿的菜很好吃。", examplePinyin: "Zhèr de cài hěn hǎochī.", exampleMeaning: "Món ăn ở đây rất ngon." },
  { id: "ec1-lesson4-zenme", hanzi: "怎么", pinyin: "zěnme", meaning: "thế nào; bằng cách nào", partOfSpeech: "đại từ nghi vấn", example: "这个汉字怎么读？", examplePinyin: "Zhège hànzì zěnme dú?", exampleMeaning: "Chữ Hán này đọc thế nào?" },
  { id: "ec1-lesson4-xie", hanzi: "写", pinyin: "xiě", meaning: "viết", partOfSpeech: "động từ", example: "我不会写汉字。", examplePinyin: "Wǒ bú huì xiě hànzì.", exampleMeaning: "Tôi chưa biết viết chữ Hán." },
  { id: "ec1-lesson4-zher", hanzi: "这儿", pinyin: "zhèr", meaning: "ở đây, chỗ này", partOfSpeech: "đại từ chỉ nơi chốn", example: "我们在这儿读汉字。", examplePinyin: "Wǒmen zài zhèr dú hànzì.", exampleMeaning: "Chúng tôi đọc chữ Hán ở đây." },
  { id: "ec1-lesson4-ba", hanzi: "吧", pinyin: "ba", meaning: "nhé, đi (gợi ý hoặc làm nhẹ câu)", partOfSpeech: "trợ từ ngữ khí", example: "我们在这儿吃菜吧。", examplePinyin: "Wǒmen zài zhèr chī cài ba.", exampleMeaning: "Chúng ta ăn ở đây nhé." },
  { id: "ec1-lesson4-duibuqi", hanzi: "对不起", pinyin: "duìbuqǐ", meaning: "xin lỗi", partOfSpeech: "cụm từ", example: "对不起，我不会写。", examplePinyin: "Duìbuqǐ, wǒ bú huì xiě.", exampleMeaning: "Xin lỗi, tôi chưa biết viết." },
  { id: "ec1-lesson4-zhi", hanzi: "只", pinyin: "zhǐ", meaning: "chỉ", partOfSpeech: "phó từ", example: "我只会写一点儿。", examplePinyin: "Wǒ zhǐ huì xiě yìdiǎnr.", exampleMeaning: "Tôi chỉ biết viết một chút." }
];

const lessonFiveVocabulary: VocabularyItem[] = [
  { id: "ec1-lesson5-jintian", hanzi: "今天", pinyin: "jīntiān", meaning: "hôm nay", partOfSpeech: "danh từ chỉ thời gian", example: "今天是几月几号？", examplePinyin: "Jīntiān shì jǐ yuè jǐ hào?", exampleMeaning: "Hôm nay là ngày mấy tháng mấy?" },
  { id: "ec1-lesson5-ji", hanzi: "几", pinyin: "jǐ", meaning: "mấy, bao nhiêu", partOfSpeech: "đại từ nghi vấn", example: "今天星期几？", examplePinyin: "Jīntiān xīngqī jǐ?", exampleMeaning: "Hôm nay là thứ mấy?" },
  { id: "ec1-lesson5-yue", hanzi: "月", pinyin: "yuè", meaning: "tháng", partOfSpeech: "danh từ chỉ thời gian", example: "今天是六月。", examplePinyin: "Jīntiān shì liù yuè.", exampleMeaning: "Hôm nay là tháng Sáu." },
  { id: "ec1-lesson5-xingqi", hanzi: "星期", pinyin: "xīngqī", meaning: "tuần; thứ trong tuần", partOfSpeech: "danh từ chỉ thời gian", example: "今天是星期日。", examplePinyin: "Jīntiān shì xīngqīrì.", exampleMeaning: "Hôm nay là Chủ nhật." },
  { id: "ec1-lesson5-mingtian", hanzi: "明天", pinyin: "míngtiān", meaning: "ngày mai", partOfSpeech: "danh từ chỉ thời gian", example: "明天是我女儿的生日。", examplePinyin: "Míngtiān shì wǒ nǚ'ér de shēngrì.", exampleMeaning: "Ngày mai là sinh nhật con gái tôi." },
  { id: "ec1-lesson5-women", hanzi: "我们", pinyin: "wǒmen", meaning: "chúng tôi, chúng ta", partOfSpeech: "đại từ", example: "我们明天去玩儿。", examplePinyin: "Wǒmen míngtiān qù wánr.", exampleMeaning: "Ngày mai chúng ta đi chơi." },
  { id: "ec1-lesson5-nuer", hanzi: "女儿", pinyin: "nǚ'ér", meaning: "con gái", partOfSpeech: "danh từ", example: "我女儿九岁。", examplePinyin: "Wǒ nǚ'ér jiǔ suì.", exampleMeaning: "Con gái tôi chín tuổi." },
  { id: "ec1-lesson5-shengri", hanzi: "生日", pinyin: "shēngrì", meaning: "sinh nhật", partOfSpeech: "danh từ", example: "明天是她的生日。", examplePinyin: "Míngtiān shì tā de shēngrì.", exampleMeaning: "Ngày mai là sinh nhật của cô ấy." },
  { id: "ec1-lesson5-le", hanzi: "了", pinyin: "le", meaning: "rồi (trợ từ chỉ sự thay đổi/hoàn tất)", partOfSpeech: "trợ từ", example: "女儿的生日到了。", examplePinyin: "Nǚ'ér de shēngrì dào le.", exampleMeaning: "Sinh nhật con gái đã đến rồi." },
  { id: "ec1-lesson5-qu", hanzi: "去", pinyin: "qù", meaning: "đi", partOfSpeech: "động từ", example: "我们去公园玩儿。", examplePinyin: "Wǒmen qù gōngyuán wánr.", exampleMeaning: "Chúng ta đi công viên chơi." },
  { id: "ec1-lesson5-wanr", hanzi: "玩儿", pinyin: "wánr", meaning: "chơi", partOfSpeech: "động từ", example: "女儿喜欢玩儿。", examplePinyin: "Nǚ'ér xǐhuan wánr.", exampleMeaning: "Con gái thích chơi." },
  { id: "ec1-lesson5-ba", hanzi: "吧", pinyin: "ba", meaning: "nhé, đi (gợi ý hoặc làm nhẹ câu)", partOfSpeech: "trợ từ ngữ khí", example: "我们去公园玩儿吧。", examplePinyin: "Wǒmen qù gōngyuán wánr ba.", exampleMeaning: "Chúng ta đi công viên chơi nhé." },
  { id: "ec1-lesson5-yao", hanzi: "要", pinyin: "yào", meaning: "cần, phải", partOfSpeech: "động từ năng nguyện", example: "明天你要上班吗？", examplePinyin: "Míngtiān nǐ yào shàngbān ma?", exampleMeaning: "Ngày mai bạn phải đi làm à?" },
  { id: "ec1-lesson5-shangban", hanzi: "上班", pinyin: "shàngbān", meaning: "đi làm", partOfSpeech: "động từ", example: "爸爸在公司上班。", examplePinyin: "Bàba zài gōngsī shàngbān.", exampleMeaning: "Bố đi làm ở công ty." },
  { id: "ec1-lesson5-gongsi", hanzi: "公司", pinyin: "gōngsī", meaning: "công ty", partOfSpeech: "danh từ", example: "爸爸在公司上班。", examplePinyin: "Bàba zài gōngsī shàngbān.", exampleMeaning: "Bố đi làm ở công ty." },
  { id: "ec1-lesson5-shi", hanzi: "事", pinyin: "shì", meaning: "việc, sự việc", partOfSpeech: "danh từ", example: "公司有事。", examplePinyin: "Gōngsī yǒu shì.", exampleMeaning: "Công ty có việc." },
  { id: "ec1-lesson5-zhen", hanzi: "真", pinyin: "zhēn", meaning: "thật, thật là", partOfSpeech: "phó từ", example: "女儿真高兴。", examplePinyin: "Nǚ'ér zhēn gāoxìng.", exampleMeaning: "Con gái vui thật đấy." },
  { id: "ec1-lesson5-nanguo", hanzi: "难过", pinyin: "nánguò", meaning: "buồn, khó chịu", partOfSpeech: "tính từ", example: "女儿很难过。", examplePinyin: "Nǚ'ér hěn nánguò.", exampleMeaning: "Con gái rất buồn." }
];

export const lessonContent: Record<number, LessonContent> = {
  1: {
    id: "emotional-chinese-1-1",
    number: 1,
    title: "Tên của bạn là gì?",
    titleChinese: "你叫什么名字？",
    topic: "Chào hỏi và giới thiệu",
    objectives: ["Chào hỏi khi gặp lần đầu.", "Hỏi và nói tên của mình.", "Dùng 的 để nói sở hữu, 是 để giới thiệu và 呢 để hỏi lại."],
    dialogue: [
      { speaker: "A", hanzi: "你好！", pinyin: "Nǐ hǎo!", meaning: "Chào bạn!" },
      { speaker: "B", hanzi: "你好！你叫什么名字？", pinyin: "Nǐ hǎo! Nǐ jiào shénme míngzi?", meaning: "Chào bạn! Bạn tên gì?" },
      { speaker: "A", hanzi: "我叫安。你呢？", pinyin: "Wǒ jiào Ān. Nǐ ne?", meaning: "Mình tên An. Còn bạn?" },
      { speaker: "B", hanzi: "我叫美玲。很高兴认识你。", pinyin: "Wǒ jiào Měilíng. Hěn gāoxìng rènshi nǐ.", meaning: "Mình tên Mỹ Linh. Rất vui được làm quen với bạn." }
    ],
    vocabulary: lessonOneVocabulary,
    grammar: [
      {
        title: "Hỏi tên với 什么",
        pattern: "你 + 叫 + 什么 + 名字？",
        explanation: "什么 hỏi thông tin chưa biết và đứng trước 名字 trong câu hỏi tên.",
        example: "你叫什么名字？",
        examplePinyin: "Nǐ jiào shénme míngzi?",
        exampleMeaning: "Bạn tên gì?"
      },
      {
        title: "Nói sở hữu với 的",
        pattern: "Người sở hữu + 的 + danh từ",
        explanation: "的 nối người sở hữu với vật hoặc thông tin thuộc về họ.",
        example: "这是我朋友的书。",
        examplePinyin: "Zhè shì wǒ péngyou de shū.",
        exampleMeaning: "Đây là sách của bạn tôi."
      },
      {
        title: "Dùng 呢 để hỏi lại",
        pattern: "Danh từ / đại từ + 呢？",
        explanation: "呢 đặt cuối câu hỏi ngắn để hỏi tiếp về người nghe, thường dịch là ‘còn… thì sao?’. ",
        example: "你呢？",
        examplePinyin: "Nǐ ne?",
        exampleMeaning: "Còn bạn thì sao?"
      },
      {
        title: "Giới thiệu bằng 是",
        pattern: "Chủ ngữ + 是 + danh từ / cụm danh từ",
        explanation: "是 nối người hoặc vật với thông tin nhận diện, như tên hoặc quốc tịch.",
        example: "我是越南人。",
        examplePinyin: "Wǒ shì Yuènán rén.",
        exampleMeaning: "Tôi là người Việt Nam."
      },
      {
        title: "Hỏi tuổi với 多大",
        pattern: "Chủ ngữ + 多大？",
        explanation: "多大 dùng để hỏi tuổi trong giao tiếp thông thường.",
        example: "你多大？",
        examplePinyin: "Nǐ duō dà?",
        exampleMeaning: "Bạn bao nhiêu tuổi?"
      }
    ],
    questions: [{
      id: "name-word",
      prompt: "你叫 ___ 名字？",
      pinyin: "Nǐ jiào ___ míngzi?",
      options: ["什么", "谁", "多少"],
      answer: "什么",
      feedback: "什么 dùng để hỏi “gì”."
    },
    {
      id: "greeting-hello",
      prompt: "Gặp bạn lần đầu, em chào thế nào? ___！",
      pinyin: "",
      options: ["你好", "我叫", "你呢"],
      answer: "你好",
      feedback: "你好 là lời chào “xin chào”."
    },
    {
      id: "introduce-name",
      prompt: "我 ___ 安。",
      pinyin: "Wǒ ___ Ān.",
      options: ["叫", "什么", "呢"],
      answer: "叫",
      feedback: "叫 dùng để nói tên: 我叫安 nghĩa là “Mình tên An.”"
    },
    {
      id: "ask-name-meaning",
      prompt: "你叫什么名字？ có nghĩa là gì?",
      pinyin: "Nǐ jiào shénme míngzi?",
      options: ["Bạn tên gì?", "Mình tên An.", "Còn bạn?"],
      answer: "Bạn tên gì?",
      feedback: "你叫什么名字？ dùng để hỏi tên của người đối diện."
    },
    {
      id: "ask-back-ne",
      prompt: "我叫安。你 ___？",
      pinyin: "Wǒ jiào Ān. Nǐ ___?",
      options: ["呢", "叫", "好"],
      answer: "呢",
      feedback: "呢 ở cuối 你呢？ giúp hỏi lại “Còn bạn thì sao?”"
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
  },
  3: {
    id: "emotional-chinese-1-3",
    number: 3,
    title: "Trên bàn có một quyển sách",
    titleChinese: "桌子上有一本书",
    topic: "Đồ vật, vị trí và lượng từ",
    objectives: ["Nói đồ vật ở đâu và nơi nào có đồ vật.", "Dùng lượng từ 本 cho sách và 个 cho danh từ thông dụng.", "Hỏi người là ai và đồ vật ở đâu."],
    dialogue: [
      { speaker: "A", hanzi: "这是什么？", pinyin: "Zhè shì shénme?", meaning: "Đây là cái gì?" },
      { speaker: "B", hanzi: "这是一本汉语书。", pinyin: "Zhè shì yì běn hànyǔ shū.", meaning: "Đây là một quyển sách tiếng Trung." },
      { speaker: "A", hanzi: "这是谁的书？", pinyin: "Zhè shì shéi de shū?", meaning: "Đây là sách của ai?" },
      { speaker: "B", hanzi: "这是我朋友的书。", pinyin: "Zhè shì wǒ péngyou de shū.", meaning: "Đây là sách của bạn tôi." },
      { speaker: "A", hanzi: "桌子上有什么？", pinyin: "Zhuōzi shàng yǒu shénme?", meaning: "Trên bàn có gì?" },
      { speaker: "B", hanzi: "桌子上有一个包，包里有一本书。", pinyin: "Zhuōzi shàng yǒu yí ge bāo, bāo lǐ yǒu yì běn shū.", meaning: "Trên bàn có một cái túi, trong túi có một quyển sách." },
      { speaker: "A", hanzi: "你的包在哪儿？", pinyin: "Nǐ de bāo zài nǎr?", meaning: "Túi của bạn ở đâu?" },
      { speaker: "B", hanzi: "包在桌子上。", pinyin: "Bāo zài zhuōzi shàng.", meaning: "Túi ở trên bàn." },
      { speaker: "A", hanzi: "谢谢！", pinyin: "Xièxie!", meaning: "Cảm ơn!" },
      { speaker: "B", hanzi: "不客气。", pinyin: "Bú kèqi.", meaning: "Không có gì." }
    ],
    vocabulary: lessonThreeVocabulary,
    grammar: [
      { title: "Ôn mẫu tồn tại với 有", pattern: "Nơi chốn + 有 + lượng từ + danh từ", explanation: "Ôn lại 有 đã học ở Bài 2: đặt sau nơi chốn để nói ở đó có người hoặc vật nào. Câu hỏi thường dùng 什么 để hỏi có gì.", example: "桌子上有一本书。", examplePinyin: "Zhuōzi shàng yǒu yì běn shū.", exampleMeaning: "Trên bàn có một quyển sách." },
      { title: "Từ chỉ vị trí", pattern: "Danh từ + 上 / 下 / 里", explanation: "Từ chỉ vị trí đứng sau danh từ làm mốc. 上 là trên, 下 là dưới, 里 là bên trong.", example: "书在包里。", examplePinyin: "Shū zài bāo lǐ.", exampleMeaning: "Sách ở trong túi." },
      { title: "Lượng từ 本 và 个", pattern: "Số từ + lượng từ + danh từ", explanation: "本 dùng với sách; 个 là lượng từ phổ biến cho nhiều danh từ. 这/那 thường đi với lượng từ trước danh từ.", example: "这是一本书，那是一个包。", examplePinyin: "Zhè shì yì běn shū, nà shì yí ge bāo.", exampleMeaning: "Đây là một quyển sách, kia là một cái túi." },
      { title: "Nói vị trí với 在", pattern: "Chủ ngữ + 在 + nơi chốn", explanation: "在 nối người hoặc vật với vị trí của nó.", example: "包在桌子上。", examplePinyin: "Bāo zài zhuōzi shàng.", exampleMeaning: "Túi ở trên bàn." },
      { title: "Hỏi vị trí với 哪儿", pattern: "Danh từ + 在哪儿？", explanation: "哪儿 hỏi địa điểm; 在 đứng trước 哪儿 trong câu hỏi vị trí.", example: "你的包在哪儿？", examplePinyin: "Nǐ de bāo zài nǎr?", exampleMeaning: "Túi của bạn ở đâu?" },
      { title: "Hỏi người và sở hữu với 谁", pattern: "谁？ / 谁的 + danh từ", explanation: "谁 hỏi người nào; 谁的 hỏi đồ vật thuộc về ai.", example: "这是谁的书？", examplePinyin: "Zhè shì shéi de shū?", exampleMeaning: "Đây là sách của ai?" },
      { title: "Nhận diện bằng 是", pattern: "Chủ ngữ + 是 + danh từ", explanation: "是 nối chủ ngữ với danh từ dùng để nhận diện người hoặc vật.", example: "这是一本书。", examplePinyin: "Zhè shì yì běn shū.", exampleMeaning: "Đây là một quyển sách." }
    ],
    questions: [
      { id: "table-exists", prompt: "桌子上 ___ 一本书。", pinyin: "Zhuōzi shàng ___ yì běn shū.", options: ["有", "在", "谁"], answer: "有", feedback: "有 diễn tả trên bàn đang có một quyển sách." },
      { id: "book-classifier", prompt: "这 ___ 书是我的。", pinyin: "Zhè ___ shū shì wǒ de.", options: ["本", "个", "里"], answer: "本", feedback: "本 là lượng từ dùng cho sách." },
      { id: "position-word", prompt: "书在桌子 ___。", pinyin: "Shū zài zhuōzi ___.", options: ["上", "谁", "本"], answer: "上", feedback: "上 đứng sau danh từ chỉ nơi làm mốc để nói ở phía trên." },
      { id: "ask-where", prompt: "你的包在 ___？", pinyin: "Nǐ de bāo zài ___?", options: ["哪儿", "本", "里"], answer: "哪儿", feedback: "哪儿 dùng để hỏi vị trí." },
      { id: "ask-owner", prompt: "这是谁 ___ 书？", pinyin: "Zhè shì shéi ___ shū?", options: ["的", "在", "上"], answer: "的", feedback: "谁的 hỏi quyển sách thuộc về ai." }
    ]
  },
  4: {
    id: "emotional-chinese-1-4",
    number: 4,
    title: "Bạn có biết nói tiếng Trung không?",
    titleChinese: "你会说汉语吗？",
    topic: "Khả năng, cách làm và miêu tả",
    objectives: ["Nói mình biết hoặc chưa biết làm việc gì.", "Hỏi cách đọc hoặc viết.", "Miêu tả món ăn và đưa ra gợi ý."],
    dialogue: [
      { speaker: "A", hanzi: "你会说汉语吗？", pinyin: "Nǐ huì shuō hànyǔ ma?", meaning: "Bạn biết nói tiếng Trung không?" },
      { speaker: "B", hanzi: "我会说一点儿汉语，也会读汉字。", pinyin: "Wǒ huì shuō yìdiǎnr hànyǔ, yě huì dú hànzì.", meaning: "Mình biết nói một chút tiếng Trung, cũng biết đọc chữ Hán." },
      { speaker: "A", hanzi: "这个汉字怎么读？", pinyin: "Zhège hànzì zěnme dú?", meaning: "Chữ Hán này đọc thế nào?" },
      { speaker: "B", hanzi: "我还不会读，对不起。", pinyin: "Wǒ hái bú huì dú, duìbuqǐ.", meaning: "Mình vẫn chưa biết đọc, xin lỗi nhé." },
      { speaker: "A", hanzi: "没关系。你会写汉字吗？", pinyin: "Méi guānxi. Nǐ huì xiě hànzì ma?", meaning: "Không sao. Bạn biết viết chữ Hán không?" },
      { speaker: "B", hanzi: "我只会写一点儿。", pinyin: "Wǒ zhǐ huì xiě yìdiǎnr.", meaning: "Mình chỉ biết viết một chút." },
      { speaker: "A", hanzi: "这儿的菜好吃吗？", pinyin: "Zhèr de cài hǎochī ma?", meaning: "Món ăn ở đây ngon không?" },
      { speaker: "B", hanzi: "很好吃。我们在这儿吃菜吧。", pinyin: "Hěn hǎochī. Wǒmen zài zhèr chī cài ba.", meaning: "Ngon lắm. Chúng ta ăn ở đây nhé." }
    ],
    vocabulary: lessonFourVocabulary,
    grammar: [
      { title: "Khả năng với 会", pattern: "会 / 不会 + động từ", explanation: "会 nói về kỹ năng đã biết; 不会 phủ định khả năng đó. Có thể đặt 吗 ở cuối câu để hỏi.", example: "你会说汉语吗？", examplePinyin: "Nǐ huì shuō hànyǔ ma?", exampleMeaning: "Bạn biết nói tiếng Trung không?" },
      { title: "Nói mức độ ít với 一点儿", pattern: "Động từ + 一点儿 + danh từ", explanation: "一点儿 đặt sau động từ để nói làm hoặc biết một ít.", example: "我会说一点儿汉语。", examplePinyin: "Wǒ huì shuō yìdiǎnr hànyǔ.", exampleMeaning: "Tôi biết nói một chút tiếng Trung." },
      { title: "Cũng, vẫn và chỉ", pattern: "也 / 还 / 只 + vị ngữ", explanation: "也 bổ sung nghĩa “cũng”; 还 có thể chỉ “vẫn/còn”; 只 giới hạn nghĩa “chỉ”. Các phó từ này đứng trước phần vị ngữ.", example: "我也会读汉字。", examplePinyin: "Wǒ yě huì dú hànzì.", exampleMeaning: "Tôi cũng biết đọc chữ Hán." },
      { title: "Hỏi cách làm với 怎么", pattern: "怎么 + động từ？", explanation: "怎么 đặt trước động từ để hỏi làm việc đó bằng cách nào.", example: "这个汉字怎么读？", examplePinyin: "Zhège hànzì zěnme dú?", exampleMeaning: "Chữ Hán này đọc thế nào?" },
      { title: "Nơi diễn ra hành động", pattern: "在 + nơi chốn + động từ", explanation: "在 đứng trước động từ để cho biết hành động diễn ra ở đâu.", example: "我们在这儿读汉字。", examplePinyin: "Wǒmen zài zhèr dú hànzì.", exampleMeaning: "Chúng tôi đọc chữ Hán ở đây." },
      { title: "Tính từ làm vị ngữ", pattern: "Chủ ngữ + 很 / 也 + tính từ", explanation: "Tính từ có thể làm vị ngữ; 很 thường đứng trước tính từ trong câu khẳng định.", example: "这儿的菜很好吃。", examplePinyin: "Zhèr de cài hěn hǎochī.", exampleMeaning: "Món ăn ở đây rất ngon." },
      { title: "Gợi ý với 吧", pattern: "Câu gợi ý + 吧", explanation: "吧 ở cuối câu làm lời rủ hoặc đề nghị nghe nhẹ nhàng hơn.", example: "我们在这儿吃菜吧。", examplePinyin: "Wǒmen zài zhèr chī cài ba.", exampleMeaning: "Chúng ta ăn ở đây nhé." }
    ],
    questions: [
      { id: "ability-hui", prompt: "你 ___ 说汉语吗？", pinyin: "Nǐ ___ shuō hànyǔ ma?", options: ["会", "只", "吧"], answer: "会", feedback: "会 đứng trước động từ để nói về khả năng." },
      { id: "amount-yidianr", prompt: "我会说 ___ 汉语。", pinyin: "Wǒ huì shuō ___ hànyǔ.", options: ["一点儿", "怎么", "对不起"], answer: "一点儿", feedback: "一点儿 diễn tả nói được một lượng nhỏ." },
      { id: "ask-how", prompt: "这个汉字 ___ 读？", pinyin: "Zhège hànzì ___ dú?", options: ["怎么", "还", "只"], answer: "怎么", feedback: "怎么 đứng trước động từ để hỏi cách đọc." },
      { id: "describe-food", prompt: "这儿的菜 ___ 好吃。", pinyin: "Zhèr de cài ___ hǎochī.", options: ["很", "会", "在"], answer: "很", feedback: "很 thường đứng trước tính từ làm vị ngữ trong câu khẳng định." },
      { id: "suggest-ba", prompt: "我们在这儿吃菜 ___。", pinyin: "Wǒmen zài zhèr chī cài ___.", options: ["吧", "怎么", "只"], answer: "吧", feedback: "吧 làm lời đề nghị nhẹ nhàng hơn." }
    ]
  },
  5: {
    id: "emotional-chinese-1-5",
    number: 5,
    title: "Hôm nay ngày mấy tháng mấy?",
    titleChinese: "今天是几月几号？",
    topic: "Ngày tháng và sắp xếp kế hoạch",
    objectives: ["Hỏi và nói ngày tháng, thứ trong tuần.", "Nói về kế hoạch của gia đình.", "Dùng 那, 们, câu liên động và 真 trong câu."],
    dialogue: [
      { speaker: "A", hanzi: "今天是几月几号，星期几？", pinyin: "Jīntiān shì jǐ yuè jǐ hào, xīngqī jǐ?", meaning: "Hôm nay là ngày mấy tháng mấy, thứ mấy?" },
      { speaker: "B", hanzi: "今天是六月八号，星期日。", pinyin: "Jīntiān shì liù yuè bā hào, xīngqīrì.", meaning: "Hôm nay là ngày 8 tháng Sáu, Chủ nhật." },
      { speaker: "A", hanzi: "明天是你女儿的生日吗？", pinyin: "Míngtiān shì nǐ nǚ'ér de shēngrì ma?", meaning: "Ngày mai là sinh nhật con gái bạn à?" },
      { speaker: "B", hanzi: "是。明天我不上班。", pinyin: "Shì. Míngtiān wǒ bù shàngbān.", meaning: "Đúng vậy. Ngày mai mình không đi làm." },
      { speaker: "A", hanzi: "那我们去公园玩儿吧。", pinyin: "Nà wǒmen qù gōngyuán wánr ba.", meaning: "Vậy chúng ta đi công viên chơi nhé." },
      { speaker: "B", hanzi: "好，女儿真高兴！", pinyin: "Hǎo, nǚ'ér zhēn gāoxìng!", meaning: "Được, con gái vui lắm!" }
    ],
    vocabulary: lessonFiveVocabulary,
    grammar: [
      { title: "Hỏi ngày và thứ", pattern: "几月几号？ / 星期几？", explanation: "Hỏi ngày bằng tháng trước, ngày sau; hỏi thứ bằng 星期几. Ngày tháng thường theo thứ tự năm, tháng, ngày, rồi đến thứ.", example: "今天是六月八号，星期日。", examplePinyin: "Jīntiān shì liù yuè bā hào, xīngqīrì.", exampleMeaning: "Hôm nay là ngày 8 tháng Sáu, Chủ nhật." },
      { title: "Làm danh từ số nhiều với 们", pattern: "Đại từ / danh từ chỉ người + 们", explanation: "们 đứng sau đại từ hoặc danh từ chỉ người để nói số nhiều; trong bài gặp từ 我们.", example: "我们明天去玩儿。", examplePinyin: "Wǒmen míngtiān qù wánr.", exampleMeaning: "Ngày mai chúng ta đi chơi." },
      { title: "Nối ý với 那", pattern: "那 + câu", explanation: "那 có thể mở đầu câu tiếp theo với nghĩa “vậy thì/thế thì”, nối ý với điều vừa được nói.", example: "那我们去公园玩儿吧。", examplePinyin: "Nà wǒmen qù gōngyuán wánr ba.", exampleMeaning: "Vậy chúng ta đi công viên chơi nhé." },
      { title: "Câu liên động với 去", pattern: "Chủ ngữ + 去 + nơi chốn + động từ", explanation: "Một chủ ngữ có thể thực hiện hai động tác liên tiếp; đi đến đâu để làm gì.", example: "我们去公园玩儿。", examplePinyin: "Wǒmen qù gōngyuán wánr.", exampleMeaning: "Chúng ta đi công viên chơi." },
      { title: "Nhấn mạnh với 真", pattern: "真 + tính từ", explanation: "真 đứng trước tính từ để nhấn mạnh cảm nhận “thật là/rất”; khác với 很 vốn thường dùng để nối tính từ vào vị ngữ.", example: "女儿真高兴。", examplePinyin: "Nǚ'ér zhēn gāoxìng.", exampleMeaning: "Con gái vui thật đấy." },
    ],
    questions: [
      { id: "date-has-hao", prompt: "今天是几月几 ___？", pinyin: "Jīntiān shì jǐ yuè jǐ ___?", options: ["号", "星期", "明天"], answer: "号", feedback: "号 đứng sau số ngày trong cách nói ngày tháng." },
      { id: "weekday-ji", prompt: "今天是星期 ___？", pinyin: "Jīntiān shì xīngqī ___?", options: ["几", "月", "事"], answer: "几", feedback: "星期几 hỏi hôm nay là thứ mấy." },
      { id: "plural-men", prompt: "我 ___ 去公园玩儿。", pinyin: "Wǒ ___ qù gōngyuán wánr.", options: ["们", "吗", "和"], answer: "们", feedback: "们 đứng sau 我 để tạo đại từ số nhiều 我们." },
      { id: "plan-na", prompt: "___，我们去公园玩儿吧。", pinyin: "___, wǒmen qù gōngyuán wánr ba.", options: ["那", "了", "在"], answer: "那", feedback: "那 có thể mở đầu câu sau với nghĩa “vậy thì”." },
      { id: "intensifier-zhen", prompt: "女儿 ___ 高兴。", pinyin: "Nǚ'ér ___ gāoxìng.", options: ["真", "几", "公司"], answer: "真", feedback: "真 đứng trước tính từ để nhấn mạnh cảm xúc." }
    ]
  }
};

const lessonContentsVolume2 = Object.fromEntries(
  [...lessonContentsVolume2Part1, ...lessonContentsVolume2Part2].map((lesson) => [lesson.number, lesson])
) as Record<number, LessonContent>;
const lessonContentsVolume3ByNumber = Object.fromEntries(
  lessonContentsVolume3.map((lesson) => [lesson.number, lesson])
) as Record<number, LessonContent>;

const newHskCourseByNumber = Object.fromEntries(newHskCourseLessons.map((lesson) => [lesson.number, lesson])) as Record<number, LessonContent>;
const standardHskByNumber = Object.fromEntries([...standardHskLessons, ...standardHskLessonsLevels2and3, ...standardHskLessonsLevel4, ...standardHskLessonsLevel5, ...standardHskLessonsLevel6].map((lesson) => [lesson.number, lesson])) as Record<number, LessonContent>;

Object.assign(lessonContent, lessonContents06to10, lessonContents11to15, lessonContents16to25, lessonContentsVolume2, lessonContentsVolume3ByNumber, newHskCourseByNumber, standardHskByNumber);

function cleanSentence(text: string) {
  return text.replace(/[，。！？、；：“”‘’（）,.!?;:'"()\s]/g, "");
}

function sentenceChunks(sentence: string, dictionary: string[]) {
  const units: string[] = [];
  const words = dictionary.filter((candidate) => candidate.length > 1);
  const Segmenter = (Intl as unknown as {
    Segmenter?: new (locale: string, options: { granularity: "word" }) => {
      segment: (value: string) => Iterable<{ segment: string; index: number }>;
    };
  }).Segmenter;
  const lexicalSegments = Segmenter
    ? [...new Segmenter("zh-CN", { granularity: "word" }).segment(sentence)]
    : [];
  for (let index = 0; index < sentence.length;) {
    const word = words.find((candidate) => sentence.startsWith(candidate, index));
    if (word) {
      units.push(word);
      index += word.length;
    } else {
      const segment = lexicalSegments.find((candidate) => candidate.index === index)?.segment;
      const unit = segment || sentence[index];
      units.push(unit);
      index += unit.length;
    }
  }
  return units;
}

function createLessonPractice(lesson: LessonContent, allDialogueSentences: Array<{ hanzi: string; meaning: string }>): QuizQuestion[] {
  const ownSentences = lesson.dialogue
    .map((line) => ({ hanzi: line.hanzi, meaning: line.meaning }))
    .filter((line) => cleanSentence(line.hanzi).length >= 4);
  const listeningTarget = ownSentences[lesson.number % ownSentences.length] ?? allDialogueSentences[lesson.number % allDialogueSentences.length];
  const listeningOptions = [listeningTarget.hanzi];
  for (let offset = 1; listeningOptions.length < 3 && offset < allDialogueSentences.length; offset += 1) {
    const candidate = allDialogueSentences[(lesson.number * 7 + offset) % allDialogueSentences.length]?.hanzi;
    if (candidate && !listeningOptions.includes(candidate)) listeningOptions.push(candidate);
  }
  if (lesson.number % 2) listeningOptions.reverse();

  const pinyinWord = lesson.vocabulary.find((word) => /^[\u3400-\u9fff]+$/u.test(word.hanzi)) ?? lesson.vocabulary[0];
  const dictionary = [...new Set([
    ...Object.values(lessonContent).flatMap((item) => item.vocabulary.map((word) => cleanSentence(word.hanzi))),
    "我们", "他们", "你们", "美玲", "很高兴", "三口人", "什么名字", "多少钱", "一斤", "因为", "所以", "但是", "今天", "现在", "什么", "怎么", "可以", "喜欢", "觉得", "知道", "没有", "不是", "一起", "一下", "时候", "这个", "那个", "这里", "那里", "哪里", "多少", "请问", "谢谢", "再见", "不客气", "没关系", "一边", "如果", "然后", "已经", "正在"
  ].filter((word) => word.length > 1))].sort((left, right) => right.length - left.length);
  const orderingClauses = lesson.dialogue.flatMap((line) =>
    line.hanzi.split(/[，。！？；,.!?;]+/u).map((clause) => ({ hanzi: cleanSentence(clause), meaning: line.meaning, sentence: cleanSentence(clause) }))
  ).filter((line) => line.sentence.length >= 5 && line.sentence.length <= 18);
  const orderingTarget = orderingClauses
    .sort((left, right) => Math.abs(left.sentence.length - 9) - Math.abs(right.sentence.length - 9))[0]
    ?? { hanzi: cleanSentence(listeningTarget.hanzi), meaning: listeningTarget.meaning, sentence: cleanSentence(listeningTarget.hanzi) };
  const orderedChunks = sentenceChunks(orderingTarget.sentence, dictionary);
  const orderTokens = orderedChunks.map((text, index) => ({ id: String(index), text }));
  let scrambledTokens = [...orderTokens];
  const shift = lesson.number % Math.max(scrambledTokens.length, 1);
  scrambledTokens = [...scrambledTokens.slice(shift), ...scrambledTokens.slice(0, shift)];
  if (lesson.number % 2) scrambledTokens.reverse();
  if (scrambledTokens.every((token, index) => token.id === orderTokens[index]?.id)) scrambledTokens.reverse();

  return [
    {
      id: `${lesson.id}-listen`, kind: "listening", prompt: "Nghe câu tiếng Trung rồi chọn câu bạn vừa nghe.", pinyin: "",
      audioText: listeningTarget.hanzi, options: listeningOptions, answer: listeningTarget.hanzi,
      feedback: `Nghe đúng: ${listeningTarget.hanzi} — ${listeningTarget.meaning}`
    },
    {
      id: `${lesson.id}-pinyin`, kind: "pinyin", prompt: "Nhập pinyin của từ này. Có thể dùng dấu thanh hoặc số thanh.", pinyin: "",
      targetHanzi: pinyinWord.hanzi, options: [], answer: pinyinWord.pinyin,
      feedback: `Chính xác: ${pinyinWord.hanzi} đọc là ${pinyinWord.pinyin}.`
    },
    {
      id: `${lesson.id}-order`, kind: "ordering", prompt: "Chạm các cụm từ theo đúng thứ tự để ghép thành câu.", pinyin: "",
      orderTokens: scrambledTokens, options: [], answer: orderTokens.map((token) => token.id).join("|"),
      feedback: `Đúng rồi: ${orderingTarget.hanzi} — ${orderingTarget.meaning}`
    }
  ];
}

function pinyinSignature(value: string, omitTones = false) {
  const normalized = value.toLocaleLowerCase("vi").normalize("NFD");
  const syllables: string[] = [];
  let current = "";
  let tone = "5";
  const finishSyllable = () => {
    if (current) syllables.push(current + (omitTones ? "" : tone));
    current = "";
    tone = "5";
  };
  for (const char of normalized) {
    if (/[\u0304\u0301\u030c\u0300]/u.test(char)) {
      tone = char === "\u0304" ? "1" : char === "\u0301" ? "2" : char === "\u030c" ? "3" : "4";
    } else if (char === "\u0308") {
      current = current.replace(/u$/u, "v");
    } else if (/[a-zvü]/u.test(char)) {
      current += char === "ü" ? "v" : char;
    } else if (/[1-5]/u.test(char) && current) {
      tone = char;
      finishSyllable();
    } else {
      finishSyllable();
    }
  }
  finishSyllable();
  return syllables.join(" ");
}

export function isQuizAnswerCorrect(question: QuizQuestion, submitted: string | undefined) {
  if (!submitted) return false;
  if (question.kind === "pinyin") {
    const actual = pinyinSignature(submitted);
    return actual === pinyinSignature(question.answer) || pinyinSignature(submitted, true) === pinyinSignature(question.answer, true);
  }
  return submitted === question.answer;
}

const allDialogueSentences = Object.values(lessonContent).flatMap((lesson) =>
  lesson.dialogue.map((line) => ({ hanzi: line.hanzi, meaning: line.meaning }))
);
const allGrammarExamples = Object.values(lessonContent).flatMap((lesson) => lesson.grammar.map((point) => point.example));

function createCourseKnowledgeChecks(lesson: LessonContent): QuizQuestion[] {
  const vocabularyTargetIndex = lesson.number % lesson.vocabulary.length;
  const vocabularyTarget = lesson.vocabulary[vocabularyTargetIndex];
  const vocabularyOptions = [vocabularyTarget.hanzi];
  for (let offset = 1; vocabularyOptions.length < 4 && offset < lesson.vocabulary.length; offset += 1) {
    const candidate = lesson.vocabulary[(vocabularyTargetIndex + offset) % lesson.vocabulary.length]?.hanzi;
    if (candidate && !vocabularyOptions.includes(candidate)) vocabularyOptions.push(candidate);
  }
  if (lesson.number % 2) vocabularyOptions.reverse();

  const grammarPoint = lesson.grammar[lesson.number % lesson.grammar.length];
  const grammarOptions = [grammarPoint.example];
  for (let offset = 0; grammarOptions.length < 4 && offset < allGrammarExamples.length; offset += 1) {
    const candidate = allGrammarExamples[(lesson.number * 11 + offset) % allGrammarExamples.length];
    if (candidate && !grammarOptions.includes(candidate)) grammarOptions.push(candidate);
  }
  if (lesson.number % 2) grammarOptions.reverse();

  return [
    {
      id: `${lesson.id}-vocabulary-check`, kind: "choice", prompt: `Chọn từ tiếng Trung có nghĩa là “${vocabularyTarget.meaning}”.`, pinyin: "",
      options: vocabularyOptions, answer: vocabularyTarget.hanzi, feedback: `${vocabularyTarget.hanzi} (${vocabularyTarget.pinyin}) có nghĩa là “${vocabularyTarget.meaning}”.`
    },
    {
      id: `${lesson.id}-grammar-check`, kind: "choice", prompt: `Câu nào minh hoạ đúng cho mẫu “${grammarPoint.pattern}” trong bài?`, pinyin: "",
      options: grammarOptions, answer: grammarPoint.example, feedback: `${grammarPoint.example} — ${grammarPoint.exampleMeaning}`
    }
  ];
}

for (const lesson of Object.values(lessonContent)) {
  const courseChecks = lesson.bookId?.startsWith("hsk-course-") || lesson.bookId?.startsWith("standard-hsk-") ? createCourseKnowledgeChecks(lesson) : [];
  lesson.questions = [...lesson.questions, ...courseChecks, ...createLessonPractice(lesson, allDialogueSentences)];
}

export const lessons = Object.values(lessonContent)
  .sort((a, b) => a.number - b.number)
  .map(({ number, bookId, bookNumber, title, titleChinese, topic, grammar }) => ({
    number,
    bookId: bookId ?? "volume-1",
    bookNumber: bookNumber ?? number,
    title,
    titleChinese,
    topic,
    grammar: grammar.slice(0, 3).map((point) => point.title).join(" · "),
    status: "Đang học"
  }));

export const vocabulary = lessonOneVocabulary;
export const dialogue = lessonContent[1].dialogue;

export const tones = [
  { tone: "Thanh 1", pinyin: "mā", hanzi: "妈", meaning: "mẹ", contour: "level" },
  { tone: "Thanh 2", pinyin: "má", hanzi: "麻", meaning: "cây gai", contour: "rise" },
  { tone: "Thanh 3", pinyin: "mǎ", hanzi: "马", meaning: "ngựa", contour: "dip" },
  { tone: "Thanh 4", pinyin: "mà", hanzi: "骂", meaning: "mắng", contour: "fall" },
  { tone: "Thanh nhẹ", pinyin: "ma", hanzi: "吗", meaning: "trợ từ nghi vấn", contour: "light" }
];
