import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";
import { standardHskVocabulary } from "./standardHskVocabulary";

type Line = { speaker: string; hanzi: string; pinyin: string; meaning: string };
type Card = Pick<GrammarPoint, "title" | "pattern" | "explanation" | "example" | "examplePinyin" | "exampleMeaning">;
type Question = Omit<QuizQuestion, "id">;
type LessonSeed = {
  title: string; page: number; workbookPages: string; topic: string; objectives: string[];
  words: string[]; textbookWords: string[]; dialogue: Line[]; grammar: Card[]; questions: [Question, Question];
};

// Textbook lesson starts and per-unit textbookWords are taken from the scanned
// Sách giáo khoa contents pages 8, 10 and 12. The 149 core words in `words` are
// each assigned once from the standard HSK 1 list; textbookWords adds the book's
// extra per-lesson vocabulary. The TOC has no grammar entries for lessons 1–2,
// so their grammar cards remain original app guidance; lessons 3–15 follow TOC headings.
// Workbook page boundaries follow the scanned Sách bài tập contents page 5.
const lessonSeeds: LessonSeed[] = [
  { title: "你好!", page: 14, workbookPages: "7-10", topic: "Chào hỏi", objectives: ["Chào hỏi lịch sự", "Đáp lại lời chào và lời xin lỗi"], words: ["你", "好", "不", "对不起", "没关系"], textbookWords: ["你", "好", "您", "你们", "对不起", "没关系"], dialogue: [
    { speaker: "小林", hanzi: "你好！", pinyin: "Nǐ hǎo!", meaning: "Chào bạn!" },
    { speaker: "安娜", hanzi: "你好！对不起，我来晚了。", pinyin: "Nǐ hǎo! Duìbuqǐ, wǒ lái wǎn le.", meaning: "Chào bạn! Xin lỗi, mình đến muộn." },
    { speaker: "小林", hanzi: "没关系。", pinyin: "Méi guānxi.", meaning: "Không sao đâu." }
  ], grammar: [
    { title: "Lời chào", pattern: "你好！", explanation: "你好 dùng để chào hỏi; có thể đáp lại bằng cách nói lại 你好。", example: "老师，你好！", examplePinyin: "Lǎoshī, nǐ hǎo!", exampleMeaning: "Chào thầy/cô ạ!" },
    { title: "Xin lỗi và đáp lời", pattern: "对不起。—没关系。", explanation: "对不起 là lời xin lỗi; 没关系 đáp lại rằng không sao.", example: "对不起！没关系。", examplePinyin: "Duìbuqǐ! Méi guānxi.", exampleMeaning: "Xin lỗi! — Không sao." }
  ], questions: [
    { kind: "choice", prompt: "Bạn nghe ‘对不起’ thì có thể đáp gì?", pinyin: "", options: ["没关系", "再见", "谢谢"], answer: "没关系", feedback: "没关系 dùng để đáp lại lời xin lỗi." },
    { kind: "choice", prompt: "‘你好’ có nghĩa là gì?", pinyin: "Nǐ hǎo", options: ["Chào bạn", "Tạm biệt", "Cảm ơn"], answer: "Chào bạn", feedback: "你好 là lời chào thông dụng." }
  ] },
  { title: "谢谢你！", page: 20, workbookPages: "11-14", topic: "Cảm ơn và tạm biệt", objectives: ["Cảm ơn người khác", "Đáp lại lời cảm ơn và nói tạm biệt"], words: ["谢谢", "不客气", "再见"], textbookWords: ["谢谢", "不", "不客气", "再见"], dialogue: [
    { speaker: "安娜", hanzi: "谢谢你！", pinyin: "Xièxie nǐ!", meaning: "Cảm ơn bạn!" },
    { speaker: "小林", hanzi: "不客气。", pinyin: "Bú kèqi.", meaning: "Không có gì." },
    { speaker: "安娜", hanzi: "再见！", pinyin: "Zàijiàn!", meaning: "Tạm biệt!" }
  ], grammar: [
    { title: "Nói lời cảm ơn", pattern: "谢谢 + người", explanation: "Có thể thêm người được cảm ơn sau 谢谢.", example: "谢谢你。", examplePinyin: "Xièxie nǐ.", exampleMeaning: "Cảm ơn bạn." },
    { title: "Cách nói lịch sự", pattern: "请 + động từ", explanation: "请 đặt trước lời nhờ hoặc đề nghị để câu nói lịch sự hơn.", example: "请坐。", examplePinyin: "Qǐng zuò.", exampleMeaning: "Mời ngồi." }
  ], questions: [
    { kind: "choice", prompt: "‘谢谢你’ là lời gì?", pinyin: "Xièxie nǐ", options: ["Cảm ơn", "Xin lỗi", "Chào bạn"], answer: "Cảm ơn", feedback: "谢谢你 nghĩa là cảm ơn bạn." },
    { kind: "choice", prompt: "Chọn lời đáp tự nhiên cho ‘谢谢’.", pinyin: "Xièxie", options: ["不客气", "对不起", "你好"], answer: "不客气", feedback: "不客气 là cách đáp lại lời cảm ơn." }
  ] },
  { title: "你叫什么名字？", page: 26, workbookPages: "15-22", topic: "Hỏi tên", objectives: ["Hỏi tên bằng 什么", "Giới thiệu tên và hỏi lại"], words: ["叫", "什么", "名字", "我", "是", "吗", "人", "学生"], textbookWords: ["叫", "什么", "名字", "我", "是", "老师", "吗", "学生", "人", "李月", "中国", "美国"], dialogue: [
    { speaker: "老师", hanzi: "你叫什么名字？", pinyin: "Nǐ jiào shénme míngzi?", meaning: "Bạn tên là gì?" },
    { speaker: "小安", hanzi: "我叫小安。你呢？", pinyin: "Wǒ jiào Xiǎo Ān. Nǐ ne?", meaning: "Mình tên Tiểu An. Còn bạn?" },
    { speaker: "老师", hanzi: "我是王老师。你是学生吗？", pinyin: "Wǒ shì Wáng lǎoshī. Nǐ shì xuésheng ma?", meaning: "Tôi là thầy Vương. Bạn là học sinh à?" }
  ], grammar: [
    { title: "什么 hỏi thông tin", pattern: "主语 + 叫 + 什么 + 名字？", explanation: "什么 đặt ở vị trí thông tin muốn hỏi.", example: "你叫什么名字？", examplePinyin: "Nǐ jiào shénme míngzi?", exampleMeaning: "Bạn tên là gì?" },
    { title: "Câu với 是", pattern: "A + 是 + B", explanation: "是 nối chủ ngữ với danh từ chỉ nghề nghiệp hoặc thân phận.", example: "我是学生。", examplePinyin: "Wǒ shì xuésheng.", exampleMeaning: "Tôi là học sinh." },
    { title: "Câu hỏi 吗", pattern: "Câu trần thuật + 吗？", explanation: "Thêm 吗 ở cuối câu để tạo câu hỏi có/không.", example: "你是学生吗？", examplePinyin: "Nǐ shì xuésheng ma?", exampleMeaning: "Bạn là học sinh à?" }
  ], questions: [
    { kind: "choice", prompt: "Câu nào hỏi tên?", pinyin: "", options: ["你叫什么名字？", "你是学生吗？", "你好吗？"], answer: "你叫什么名字？", feedback: "什么名字 dùng để hỏi tên." },
    { kind: "choice", prompt: "‘我是学生’ nghĩa là gì?", pinyin: "Wǒ shì xuésheng", options: ["Tôi là học sinh", "Bạn tên gì?", "Tôi không phải học sinh"], answer: "Tôi là học sinh", feedback: "是 nối 我 với thân phận 学生." }
  ] },
  { title: "她是我的汉语老师。", page: 34, workbookPages: "23-30", topic: "Thầy cô và bạn bè", objectives: ["Hỏi ai và ở đâu", "Dùng 的 để nói quan hệ sở hữu"], words: ["她", "谁", "的", "汉语", "哪里 (哪儿)", "呢", "他", "朋友", "老师", "同学"], textbookWords: ["她", "谁", "的", "汉语", "哪", "国", "呢", "他", "同学", "朋友"], dialogue: [
    { speaker: "小安", hanzi: "她是谁？", pinyin: "Tā shì shéi?", meaning: "Cô ấy là ai?" },
    { speaker: "小林", hanzi: "她是我的汉语老师。她是中国人。", pinyin: "Tā shì wǒ de Hànyǔ lǎoshī. Tā shì Zhōngguó rén.", meaning: "Cô ấy là giáo viên tiếng Trung của mình. Cô ấy là người Trung Quốc." },
    { speaker: "小安", hanzi: "那他呢？", pinyin: "Nà tā ne?", meaning: "Còn anh ấy thì sao?" },
    { speaker: "小林", hanzi: "他是我的朋友。", pinyin: "Tā shì wǒ de péngyou.", meaning: "Anh ấy là bạn của mình." }
  ], grammar: [
    { title: "Hỏi người và lựa chọn với 谁 / 哪", pattern: "谁 / 哪 + danh từ？", explanation: "谁 hỏi người; 哪 đứng trước danh từ để hỏi lựa chọn hoặc loại nào.", example: "你是哪国人？", examplePinyin: "Nǐ shì nǎ guó rén?", exampleMeaning: "Bạn là người nước nào?" },
    { title: " 的 chỉ sở hữu hoặc quan hệ", pattern: "Danh từ/đại từ + 的 + danh từ", explanation: "的 nối người sở hữu hoặc quan hệ với danh từ theo sau.", example: "她是我的老师。", examplePinyin: "Tā shì wǒ de lǎoshī.", exampleMeaning: "Cô ấy là giáo viên của tôi." },
    { title: "呢 hỏi tiếp", pattern: "Danh từ/đại từ + 呢？", explanation: "呢 dùng trong câu hỏi ngắn để hỏi tiếp về người hoặc vật khác.", example: "他呢？", examplePinyin: "Tā ne?", exampleMeaning: "Còn anh ấy thì sao?" }
  ], questions: [
    { kind: "choice", prompt: "Từ nào hỏi về người?", pinyin: "", options: ["谁", "哪儿", "什么"], answer: "谁", feedback: "谁 nghĩa là ai." },
    { kind: "choice", prompt: "‘我的老师’ nghĩa là gì?", pinyin: "Wǒ de lǎoshī", options: ["Giáo viên của tôi", "Bạn của cô ấy", "Người Trung Quốc"], answer: "Giáo viên của tôi", feedback: "的 nối 我 với 老师 để chỉ quan hệ." }
  ] },
  { title: "她女儿今年二十岁。", page: 42, workbookPages: "31-38", topic: "Gia đình và tuổi", objectives: ["Nói về gia đình", "Hỏi tuổi và đọc số đến 100"], words: ["家", "女儿", "几", "岁", "了", "大", "爸爸", "妈妈", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "零", "年"], textbookWords: ["家", "有", "口", "女儿", "几", "岁", "了", "今年", "多", "大", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "零"], dialogue: [
    { speaker: "小林", hanzi: "你家有几口人？", pinyin: "Nǐ jiā yǒu jǐ kǒu rén?", meaning: "Nhà bạn có mấy người?" },
    { speaker: "安娜", hanzi: "我家有三口人：爸爸、妈妈和我。", pinyin: "Wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.", meaning: "Nhà mình có ba người: bố, mẹ và mình." },
    { speaker: "小林", hanzi: "你女儿几岁了？", pinyin: "Nǐ nǚ'ér jǐ suì le?", meaning: "Con gái bạn mấy tuổi rồi?" },
    { speaker: "安娜", hanzi: "她今年二十岁。", pinyin: "Tā jīnnián èrshí suì.", meaning: "Năm nay con bé hai mươi tuổi." }
  ], grammar: [
    { title: "Hỏi số lượng nhỏ", pattern: "几 + lượng từ + danh từ", explanation: "几 thường hỏi số lượng nhỏ; lượng từ đứng giữa 几 và danh từ.", example: "你家有几口人？", examplePinyin: "Nǐ jiā yǒu jǐ kǒu rén?", exampleMeaning: "Nhà bạn có mấy người?" },
    { title: "Số từ đến 100", pattern: "十 + số đơn vị", explanation: "Số 11–19 nói 十一 đến 十九; số tròn chục nói 二十、三十…", example: "她二十岁。", examplePinyin: "Tā èrshí suì.", exampleMeaning: "Cô ấy 20 tuổi." },
    { title: "了 chỉ thay đổi mới", pattern: "Cụm vị ngữ + 了", explanation: "Trong câu hỏi tuổi, 了 cho thấy tuổi hiện tại là thông tin mới hoặc vừa thay đổi.", example: "女儿十岁了。", examplePinyin: "Nǚ'ér shí suì le.", exampleMeaning: "Con gái đã 10 tuổi rồi." },
    { title: "Hỏi tuổi với 多大", pattern: "多大 + 了？", explanation: "多大 dùng để hỏi tuổi, thường gặp khi hỏi người lớn hoặc trẻ em.", example: "你女儿多大了？", examplePinyin: "Nǐ nǚ'ér duō dà le?", exampleMeaning: "Con gái bạn bao nhiêu tuổi rồi?" }
  ], questions: [
    { kind: "choice", prompt: "‘她今年二十岁’ cho biết điều gì?", pinyin: "Tā jīnnián èrshí suì", options: ["Cô ấy năm nay 20 tuổi", "Cô ấy có hai con gái", "Cô ấy ở nhà"], answer: "Cô ấy năm nay 20 tuổi", feedback: "今年 là năm nay; 二十岁 là 20 tuổi." },
    { kind: "choice", prompt: "Từ nào dùng để hỏi số lượng nhỏ?", pinyin: "", options: ["几", "谁", "哪儿"], answer: "几", feedback: "几 thường hỏi số lượng nhỏ." }
  ] },
  { title: "我会说汉语。", page: 52, workbookPages: "39-46", topic: "Khả năng và món ăn", objectives: ["Nói về khả năng", "Hỏi cách làm hoặc cách đọc"], words: ["会", "菜", "很", "吃", "写", "字", "怎么", "做", "读"], textbookWords: ["会", "说", "妈妈", "菜", "很", "好吃", "做", "写", "汉字", "字", "怎么", "读"], dialogue: [
    { speaker: "老师", hanzi: "你会说汉语吗？", pinyin: "Nǐ huì shuō Hànyǔ ma?", meaning: "Bạn biết nói tiếng Trung không?" },
    { speaker: "小安", hanzi: "我会说一点儿汉语，也会写汉字。", pinyin: "Wǒ huì shuō yìdiǎnr Hànyǔ, yě huì xiě Hànzì.", meaning: "Mình biết nói một chút tiếng Trung, cũng biết viết chữ Hán." },
    { speaker: "老师", hanzi: "很好！这个菜怎么做？", pinyin: "Hěn hǎo! Zhège cài zěnme zuò?", meaning: "Tốt lắm! Món này làm thế nào?" }
  ], grammar: [
    { title: "会 nói về kỹ năng", pattern: "主语 + 会 + động từ", explanation: "会 đứng trước động từ để nói người đó biết làm việc gì.", example: "我会说汉语。", examplePinyin: "Wǒ huì shuō Hànyǔ.", exampleMeaning: "Tôi biết nói tiếng Trung." },
    { title: "Vị ngữ tính từ", pattern: "主语 + 很 + tính từ", explanation: "很 thường đứng trước tính từ làm vị ngữ; trong câu đơn giản không nhất thiết mang nghĩa ‘rất’.", example: "这个菜很好吃。", examplePinyin: "Zhège cài hěn hǎochī.", exampleMeaning: "Món này ngon." },
    { title: "怎么 hỏi cách thức", pattern: "怎么 + động từ？", explanation: "怎么 đứng trước động từ để hỏi làm hoặc thực hiện việc gì bằng cách nào.", example: "这个字怎么读？", examplePinyin: "Zhège zì zěnme dú?", exampleMeaning: "Chữ này đọc thế nào?" }
  ], questions: [
    { kind: "choice", prompt: "‘我会说汉语’ nghĩa là gì?", pinyin: "Wǒ huì shuō Hànyǔ", options: ["Tôi biết nói tiếng Trung", "Tôi muốn uống trà", "Tôi đang đọc sách"], answer: "Tôi biết nói tiếng Trung", feedback: "会 đứng trước động từ để diễn tả kỹ năng." },
    { kind: "choice", prompt: "Từ nào hỏi ‘bằng cách nào’?", pinyin: "", options: ["怎么", "几", "谁"], answer: "怎么", feedback: "怎么 dùng để hỏi cách thức." }
  ] },
  { title: "今天几号？", page: 60, workbookPages: "47-54", topic: "Ngày tháng và lịch học", objectives: ["Hỏi ngày trong tháng", "Nói về lịch học và hoạt động"], words: ["今天", "星期", "昨天", "明天", "去", "学校", "看", "书", "日", "上午", "月"], textbookWords: ["请", "问", "今天", "号", "月", "星期", "昨天", "明天", "去", "学校", "看", "书"], dialogue: [
    { speaker: "小安", hanzi: "今天几号？", pinyin: "Jīntiān jǐ hào?", meaning: "Hôm nay ngày mấy?" },
    { speaker: "小林", hanzi: "今天三月五号，星期三。", pinyin: "Jīntiān sān yuè wǔ hào, xīngqī sān.", meaning: "Hôm nay là thứ Tư, ngày 5 tháng 3." },
    { speaker: "小安", hanzi: "明天上午我去学校看书。", pinyin: "Míngtiān shàngwǔ wǒ qù xuéxiào kàn shū.", meaning: "Sáng mai mình đến trường đọc sách." }
  ], grammar: [
    { title: "Ngày tháng và thứ", pattern: "年 + 月 + 日 / 号；星期 + số", explanation: "Ngày tháng xếp từ năm đến tháng rồi ngày; 号 thường dùng khi nói, 日 thường dùng khi viết.", example: "今天三月五号，星期三。", examplePinyin: "Jīntiān sān yuè wǔ hào, xīngqī sān.", exampleMeaning: "Hôm nay là thứ Tư, ngày 5 tháng 3." },
    { title: "Câu danh từ chỉ ngày", pattern: "Thời gian + 是 + ngày / thứ", explanation: "Ngày hoặc thứ có thể làm vị ngữ mà không cần 是 trong câu ngắn; thêm 是 cũng tự nhiên để nhấn mạnh.", example: "今天是星期五。", examplePinyin: "Jīntiān shì xīngqī wǔ.", exampleMeaning: "Hôm nay là thứ Sáu." },
    { title: "Hai động từ liên tiếp", pattern: "主语 + 去 + địa điểm + động từ", explanation: "去 nêu hướng đến địa điểm, sau đó nêu hoạt động tại đó.", example: "我去学校看书。", examplePinyin: "Wǒ qù xuéxiào kàn shū.", exampleMeaning: "Tôi đến trường đọc sách." }
  ], questions: [
    { kind: "choice", prompt: "‘星期三’ là thứ mấy?", pinyin: "Xīngqī sān", options: ["Thứ Tư", "Thứ Hai", "Thứ Sáu"], answer: "Thứ Tư", feedback: "星期三 là thứ Tư." },
    { kind: "choice", prompt: "Chọn câu nói ‘Ngày mai tôi đến trường đọc sách’. ", pinyin: "", options: ["明天我去学校看书。", "昨天我看电影。", "今天几号？"], answer: "明天我去学校看书。", feedback: "明天 là ngày mai; 去学校看书 là đến trường đọc sách." }
  ] },
  { title: "我想喝茶。", page: 68, workbookPages: "55-62", topic: "Đồ uống và mua sắm", objectives: ["Nói mong muốn", "Hỏi giá và số lượng"], words: ["想", "喝", "茶", "米饭", "下午", "商店", "买", "个", "杯子", "这", "多少", "钱", "块", "那", "苹果"], textbookWords: ["想", "喝", "茶", "吃", "米饭", "下午", "商店", "买", "个", "杯子", "这", "多少", "钱", "块", "那"], dialogue: [
    { speaker: "小安", hanzi: "我想喝茶。你想喝什么？", pinyin: "Wǒ xiǎng hē chá. Nǐ xiǎng hē shénme?", meaning: "Mình muốn uống trà. Bạn muốn uống gì?" },
    { speaker: "小林", hanzi: "我想喝水。下午我们去商店吧。", pinyin: "Wǒ xiǎng hē shuǐ. Xiàwǔ wǒmen qù shāngdiàn ba.", meaning: "Mình muốn uống nước. Chiều mình đi cửa hàng nhé." },
    { speaker: "小安", hanzi: "这个杯子多少钱？", pinyin: "Zhège bēizi duōshao qián?", meaning: "Cái cốc này bao nhiêu tiền?" },
    { speaker: "小林", hanzi: "十块。", pinyin: "Shí kuài.", meaning: "Mười đồng." }
  ], grammar: [
    { title: "想 + động từ", pattern: "主语 + 想 + động từ", explanation: "想 đứng trước động từ để nói mong muốn hoặc dự định.", example: "我想喝茶。", examplePinyin: "Wǒ xiǎng hē chá.", exampleMeaning: "Tôi muốn uống trà." },
    { title: "疑问代词“多少”", pattern: "多少 + danh từ / 多少钱？", explanation: "多少 hỏi số lượng; 多少钱 hỏi giá tiền.", example: "这个杯子多少钱？", examplePinyin: "Zhège bēizi duōshao qián?", exampleMeaning: "Cái cốc này bao nhiêu tiền?" },
    { title: "量词“个”“口”", pattern: "Số từ + 个/口 + danh từ", explanation: "个 thường đếm đồ vật; 口 dùng đếm số người trong gia đình.", example: "我家有三口人。", examplePinyin: "Wǒ jiā yǒu sān kǒu rén.", exampleMeaning: "Nhà tôi có ba người." },
    { title: "钱数的表达", pattern: "数词 + 块 + 钱", explanation: "块 thường dùng để nói số tiền theo đơn vị đồng/tệ.", example: "这个杯子十块。", examplePinyin: "Zhège bēizi shí kuài.", exampleMeaning: "Cái cốc này mười tệ." }
  ], questions: [
    { kind: "choice", prompt: "‘我想喝茶’ nghĩa là gì?", pinyin: "Wǒ xiǎng hē chá", options: ["Tôi muốn uống trà", "Tôi đang đi học", "Tôi mua quần áo"], answer: "Tôi muốn uống trà", feedback: "想 + động từ diễn tả mong muốn." },
    { kind: "choice", prompt: "Câu nào hỏi giá?", pinyin: "", options: ["这个杯子多少钱？", "你叫什么名字？", "今天几号？"], answer: "这个杯子多少钱？", feedback: "多少钱 dùng để hỏi giá." }
  ] },
  { title: "你儿子在哪儿工作？", page: 76, workbookPages: "63-70", topic: "Nơi ở và công việc", objectives: ["Hỏi địa điểm", "Nói nơi làm việc"], words: ["儿子", "狗", "猫", "在", "工作", "医院", "医生", "住", "火车站", "小", "多"], textbookWords: ["小", "猫", "在", "那儿", "狗", "椅子", "下面", "下", "工作", "爸爸", "儿子", "医院", "医生"], dialogue: [
    { speaker: "小林", hanzi: "你儿子在哪儿工作？", pinyin: "Nǐ érzi zài nǎr gōngzuò?", meaning: "Con trai bạn làm việc ở đâu?" },
    { speaker: "安娜", hanzi: "他在医院工作，是医生。", pinyin: "Tā zài yīyuàn gōngzuò, shì yīshēng.", meaning: "Anh ấy làm việc ở bệnh viện, là bác sĩ." },
    { speaker: "小林", hanzi: "你家在哪儿？", pinyin: "Nǐ jiā zài nǎr?", meaning: "Nhà bạn ở đâu?" },
    { speaker: "安娜", hanzi: "我家在火车站前面。", pinyin: "Wǒ jiā zài huǒchēzhàn qiánmiàn.", meaning: "Nhà mình ở phía trước ga tàu." }
  ], grammar: [
    { title: "在 là động từ ‘ở’", pattern: "主语 + 在 + địa điểm", explanation: "在 đứng sau chủ ngữ để nêu nơi ở hoặc vị trí.", example: "我在家。", examplePinyin: "Wǒ zài jiā.", exampleMeaning: "Tôi ở nhà." },
    { title: "哪儿 hỏi nơi chốn", pattern: "在 + 哪儿？", explanation: "哪儿 (cũng viết 哪里) hỏi địa điểm; 在 thường đứng trước từ hỏi.", example: "你在哪儿工作？", examplePinyin: "Nǐ zài nǎr gōngzuò?", exampleMeaning: "Bạn làm việc ở đâu?" },
    { title: "量词“个”", pattern: "一 + 个 + danh từ", explanation: "个 đứng giữa số từ và danh từ để đếm người hoặc sự vật.", example: "我家有三个人。", examplePinyin: "Wǒ jiā yǒu sān ge rén.", exampleMeaning: "Nhà tôi có ba người." },
    { title: "语气助词“呢”(2)", pattern: "Danh từ/đại từ + 呢？", explanation: "呢 đặt cuối câu để hỏi tiếp về nơi chốn hoặc tình trạng của người/vật.", example: "你儿子呢？", examplePinyin: "Nǐ érzi ne?", exampleMeaning: "Còn con trai bạn thì sao?" }
  ], questions: [
    { kind: "choice", prompt: "Con trai trong hội thoại làm ở đâu?", pinyin: "", options: ["医院", "学校", "商店"], answer: "医院", feedback: "Anh ấy在医院工作." },
    { kind: "choice", prompt: "‘哪儿’ dùng để hỏi gì?", pinyin: "Nǎr", options: ["Địa điểm", "Người", "Ngày tháng"], answer: "Địa điểm", feedback: "哪儿 nghĩa là ở đâu." }
  ] },
  { title: "我能坐这儿吗？", page: 84, workbookPages: "71-78", topic: "Vị trí và lời đề nghị", objectives: ["Hỏi vị trí đồ vật", "Xin phép và đề nghị lịch sự"], words: ["桌子", "上", "电脑", "本", "里", "前面", "后面", "椅子", "坐", "请", "能", "没", "和"], textbookWords: ["桌子", "上", "电脑", "和", "本", "里", "前面", "后面", "这儿", "没有", "没", "王方", "谢朋", "能", "坐"], dialogue: [
    { speaker: "小安", hanzi: "我能坐这儿吗？", pinyin: "Wǒ néng zuò zhèr ma?", meaning: "Mình có thể ngồi đây không?" },
    { speaker: "小林", hanzi: "能，请坐。", pinyin: "Néng, qǐng zuò.", meaning: "Được, mời ngồi." },
    { speaker: "小安", hanzi: "电脑在桌子上吗？", pinyin: "Diànnǎo zài zhuōzi shàng ma?", meaning: "Máy tính ở trên bàn à?" },
    { speaker: "小林", hanzi: "不，电脑在桌子上。", pinyin: "Bù, diànnǎo zài zhuōzi shàng.", meaning: "Không, máy tính ở trên bàn." }
  ], grammar: [
    { title: "有 diễn tả sự tồn tại", pattern: "Địa điểm + 有 + danh từ", explanation: "有 đứng sau địa điểm để nói nơi đó có gì; phủ định dùng 没有.", example: "桌子上有一本书。", examplePinyin: "Zhuōzi shàng yǒu yì běn shū.", exampleMeaning: "Trên bàn có một quyển sách." },
    { title: "和 nối danh từ", pattern: "Danh từ + 和 + danh từ", explanation: "和 nối hai danh từ hoặc cụm danh từ.", example: "桌子上有电脑和书。", examplePinyin: "Zhuōzi shàng yǒu diànnǎo hé shū.", exampleMeaning: "Trên bàn có máy tính và sách." },
    { title: "能 hỏi khả năng hoặc xin phép", pattern: "能 + động từ + 吗？", explanation: "能 đứng trước động từ để hỏi khả năng hoặc xin phép.", example: "我能坐这儿吗？", examplePinyin: "Wǒ néng zuò zhèr ma?", exampleMeaning: "Tôi có thể ngồi đây không?" },
    { title: "请 dùng trong lời đề nghị", pattern: "请 + động từ", explanation: "请 đặt trước động từ để đưa ra lời mời hoặc nhờ vả lịch sự.", example: "请坐。", examplePinyin: "Qǐng zuò.", exampleMeaning: "Mời ngồi." }
  ], questions: [
    { kind: "choice", prompt: "Máy tính ở đâu trong hội thoại?", pinyin: "", options: ["在桌子上", "在学校里", "在医院里"], answer: "在桌子上", feedback: "小林 nói máy tính ở trên bàn." },
    { kind: "choice", prompt: "Câu nào dùng để xin phép ngồi?", pinyin: "", options: ["我能坐这儿吗？", "你叫什么名字？", "今天几号？"], answer: "我能坐这儿吗？", feedback: "能…吗 dùng để hỏi xin phép." }
  ] },
  { title: "现在几点？", page: 94, workbookPages: "79-86", topic: "Giờ giấc và lịch hẹn", objectives: ["Hỏi và nói giờ", "Nêu thời điểm của hoạt động"], words: ["现在", "点", "分钟", "中午", "时候", "回", "我们", "电影"], textbookWords: ["现在", "点", "分", "中午", "吃饭", "时候", "回", "我们", "电影", "住", "前", "北京"], dialogue: [
    { speaker: "小安", hanzi: "现在几点？", pinyin: "Xiànzài jǐ diǎn?", meaning: "Bây giờ mấy giờ?" },
    { speaker: "小林", hanzi: "现在三点二十分。", pinyin: "Xiànzài sān diǎn èrshí fēn.", meaning: "Bây giờ là 3 giờ 20 phút." },
    { speaker: "小安", hanzi: "我们什么时候去看电影？", pinyin: "Wǒmen shénme shíhou qù kàn diànyǐng?", meaning: "Khi nào chúng ta đi xem phim?" },
    { speaker: "小林", hanzi: "中午我给你打电话。", pinyin: "Zhōngwǔ wǒ gěi nǐ dǎ diànhuà.", meaning: "Buổi trưa mình gọi điện cho bạn." }
  ], grammar: [
    { title: "Nói giờ", pattern: "Số giờ + 点 + số phút + 分", explanation: "点 nêu giờ; 分 có thể dùng sau số phút.", example: "现在三点二十分。", examplePinyin: "Xiànzài sān diǎn èrshí fēn.", exampleMeaning: "Bây giờ là 3 giờ 20 phút." },
    { title: "Thời gian đứng trước động từ", pattern: "主语 + thời gian + động từ", explanation: "Từ chỉ thời gian thường đứng sau chủ ngữ và trước động từ.", example: "我们中午看电影。", examplePinyin: "Wǒmen zhōngwǔ kàn diànyǐng.", exampleMeaning: "Buổi trưa chúng ta xem phim." },
    { title: "前 chỉ thời điểm trước", pattern: "Thời điểm + 前", explanation: "前 đứng sau mốc thời gian hoặc địa điểm để chỉ phía trước hoặc thời điểm trước đó.", example: "三点前给我打电话。", examplePinyin: "Sān diǎn qián gěi wǒ dǎ diànhuà.", exampleMeaning: "Gọi cho tôi trước ba giờ." }
  ], questions: [
    { kind: "choice", prompt: "Bây giờ là mấy giờ?", pinyin: "", options: ["三点二十分", "两点十分", "四点三十分"], answer: "三点二十分", feedback: "Hội thoại nói 现在三点二十分." },
    { kind: "choice", prompt: "Từ nào nghĩa là ‘buổi trưa’?", pinyin: "", options: ["中午", "上午", "下午"], answer: "中午", feedback: "中午 là buổi trưa." }
  ] },
  { title: "明天天气怎么样？", page: 102, workbookPages: "87-95", topic: "Thời tiết và sức khỏe", objectives: ["Hỏi thời tiết", "Nói về mức độ và trạng thái"], words: ["天气", "怎么样", "太", "热", "冷", "下雨", "水", "水果", "爱", "些"], textbookWords: ["天气", "怎么样", "太", "热", "冷", "下雨", "下", "雨", "小姐", "来", "身体", "爱", "些", "水果", "水"], dialogue: [
    { speaker: "小林", hanzi: "明天天气怎么样？", pinyin: "Míngtiān tiānqì zěnmeyàng?", meaning: "Ngày mai thời tiết thế nào?" },
    { speaker: "安娜", hanzi: "明天很冷，可能下雨。", pinyin: "Míngtiān hěn lěng, kěnéng xiàyǔ.", meaning: "Ngày mai trời lạnh, có thể mưa." },
    { speaker: "小林", hanzi: "太冷了！你多喝水，也吃些水果。", pinyin: "Tài lěng le! Nǐ duō hē shuǐ, yě chī xiē shuǐguǒ.", meaning: "Lạnh quá! Bạn hãy uống nhiều nước và ăn một ít trái cây nhé." }
  ], grammar: [
    { title: "怎么样 hỏi trạng thái", pattern: "Danh từ + 怎么样？", explanation: "怎么样 đặt cuối cụm hỏi để hỏi tình hình hoặc nhận xét.", example: "明天天气怎么样？", examplePinyin: "Míngtiān tiānqì zěnmeyàng?", exampleMeaning: "Ngày mai thời tiết thế nào?" },
    { title: "Câu vị ngữ chủ vị", pattern: "Danh từ + tính từ / cụm vị ngữ", explanation: "Sau chủ đề có thể dùng một cụm chủ-vị để miêu tả hoặc giải thích.", example: "明天天气很冷。", examplePinyin: "Míngtiān tiānqì hěn lěng.", exampleMeaning: "Ngày mai thời tiết rất lạnh." },
    { title: "太…了 nhấn mạnh mức độ", pattern: "太 + tính từ + 了", explanation: "太…了 diễn tả mức độ cao, thường mang sắc thái cảm thán.", example: "今天太热了！", examplePinyin: "Jīntiān tài rè le!", exampleMeaning: "Hôm nay nóng quá!" },
    { title: "会 nói khả năng có thể xảy ra", pattern: "可能 / 会 + động từ", explanation: "会 có thể nói một việc có khả năng xảy ra trong tương lai.", example: "明天会下雨。", examplePinyin: "Míngtiān huì xiàyǔ.", exampleMeaning: "Ngày mai có thể mưa." }
  ], questions: [
    { kind: "choice", prompt: "Ngày mai trong hội thoại trời thế nào?", pinyin: "", options: ["很冷，可能下雨", "很热，不下雨", "很好，不冷"], answer: "很冷，可能下雨", feedback: "安娜 nói trời lạnh và có thể mưa." },
    { kind: "choice", prompt: "‘太冷了’ thể hiện điều gì?", pinyin: "Tài lěng le", options: ["Lạnh quá", "Rất vui", "Mưa rồi"], answer: "Lạnh quá", feedback: "太…了 nhấn mạnh mức độ." }
  ] },
  { title: "他在学做中国菜呢。", page: 110, workbookPages: "96-104", topic: "Hoạt động đang diễn ra", objectives: ["Nói việc đang làm", "Trao đổi qua điện thoại"], words: ["喂", "学习", "睡觉", "电视", "喜欢", "打电话", "说话"], textbookWords: ["喂", "也", "学习", "学", "上午", "睡觉", "电视", "喜欢", "给", "打电话", "吧", "大卫"], dialogue: [
    { speaker: "小安", hanzi: "喂，你在做什么呢？", pinyin: "Wèi, nǐ zài zuò shénme ne?", meaning: "A lô, bạn đang làm gì vậy?" },
    { speaker: "小林", hanzi: "我在学做中国菜呢。", pinyin: "Wǒ zài xué zuò Zhōngguó cài ne.", meaning: "Mình đang học nấu món Trung Quốc." },
    { speaker: "小安", hanzi: "你喜欢看电视吗？", pinyin: "Nǐ xǐhuan kàn diànshì ma?", meaning: "Bạn thích xem ti vi không?" },
    { speaker: "小林", hanzi: "不喜欢，我要睡觉了。", pinyin: "Bù xǐhuan, wǒ yào shuìjiào le.", meaning: "Không thích, mình đi ngủ đây." }
  ], grammar: [
    { title: "语气助词“呢”", pattern: "Câu hỏi/đang diễn ra + 呢", explanation: "呢 dùng ở cuối câu hỏi tiếp nối hoặc câu nói về hành động đang diễn ra.", example: "你在做什么呢？", examplePinyin: "Nǐ zài zuò shénme ne?", exampleMeaning: "Bạn đang làm gì vậy?" },
    { title: "在…呢 diễn tả hành động đang diễn ra", pattern: "主语 + 在 + động từ + 呢", explanation: "在 đặt trước động từ, 呢 thường đứng cuối câu để nhấn mạnh việc đang diễn ra.", example: "他在学习呢。", examplePinyin: "Tā zài xuéxí ne.", exampleMeaning: "Anh ấy đang học." },
    { title: "Số điện thoại", pattern: "Đọc từng chữ số", explanation: "Số điện thoại thường được đọc từng chữ số; số 1 có thể đọc 幺 yā để tránh nhầm.", example: "我的电话是三五八二。", examplePinyin: "Wǒ de diànhuà shì sān wǔ bā èr.", exampleMeaning: "Số điện thoại của tôi là 3582." },
    { title: "吧 gợi ý nhẹ nhàng", pattern: "Câu đề nghị + 吧", explanation: "吧 đặt cuối câu để tạo gợi ý hoặc đề nghị nhẹ nhàng.", example: "我们看电视吧。", examplePinyin: "Wǒmen kàn diànshì ba.", exampleMeaning: "Chúng ta xem ti vi nhé." }
  ], questions: [
    { kind: "choice", prompt: "小林 đang làm gì?", pinyin: "", options: ["学做中国菜", "看书", "打篮球"], answer: "学做中国菜", feedback: "小林 nói đang học nấu món Trung Quốc." },
    { kind: "choice", prompt: "‘喂’ thường dùng khi nào?", pinyin: "Wèi", options: ["Bắt đầu cuộc gọi", "Hỏi tuổi", "Nói tạm biệt"], answer: "Bắt đầu cuộc gọi", feedback: "喂 là lời mở đầu thường dùng khi nghe hoặc gọi điện." }
  ] },
  { title: "她买了不少衣服。", page: 116, workbookPages: "105-112", topic: "Mua sắm và việc đã làm", objectives: ["Nói về việc đã hoàn thành", "Miêu tả số lượng và đồ vật"], words: ["东西", "看见", "衣服", "漂亮", "都", "下", "开", "少"], textbookWords: ["东西", "一点儿", "苹果", "看见", "先生", "开", "车", "回来", "分钟", "后", "衣服", "漂亮", "啊", "少", "不少", "这些", "都", "张"], dialogue: [
    { speaker: "小林", hanzi: "你看见安娜了吗？", pinyin: "Nǐ kànjiàn Ānnà le ma?", meaning: "Bạn có thấy Anna không?" },
    { speaker: "小安", hanzi: "看见了。她买了不少衣服。", pinyin: "Kànjiàn le. Tā mǎi le bù shǎo yīfu.", meaning: "Có thấy. Cô ấy mua khá nhiều quần áo." },
    { speaker: "小林", hanzi: "那些衣服很漂亮。", pinyin: "Nàxiē yīfu hěn piàoliang.", meaning: "Những bộ quần áo đó rất đẹp." },
    { speaker: "小安", hanzi: "我们下次一起去吧。", pinyin: "Wǒmen xià cì yìqǐ qù ba.", meaning: "Lần sau chúng ta cùng đi nhé." }
  ], grammar: [
    { title: "了 chỉ hành động hoàn thành", pattern: "动词 + 了 + 宾语", explanation: "了 đặt sau động từ để nêu hành động đã xảy ra hoặc hoàn thành.", example: "她买了衣服。", examplePinyin: "Tā mǎi le yīfu.", exampleMeaning: "Cô ấy đã mua quần áo." },
    { title: "后 chỉ thời điểm sau", pattern: "Thời điểm / sự việc + 后", explanation: "后 đứng sau danh từ hoặc cụm thời gian để chỉ thời điểm sau đó.", example: "下课后我回家。", examplePinyin: "Xiàkè hòu wǒ huí jiā.", exampleMeaning: "Sau giờ học tôi về nhà." },
    { title: "啊 làm câu cảm thán", pattern: "Cụm miêu tả + 啊", explanation: "啊 thường đứng cuối câu cảm thán, giọng điệu có thể thay đổi theo ngữ cảnh.", example: "真漂亮啊！", examplePinyin: "Zhēn piàoliang a!", exampleMeaning: "Đẹp quá!" },
    { title: "都 chỉ toàn bộ", pattern: "Chủ ngữ + 都 + vị ngữ", explanation: "都 đứng trước vị ngữ để nói tất cả đối tượng đều có đặc điểm hoặc cùng làm việc gì.", example: "这些衣服都很漂亮。", examplePinyin: "Zhèxiē yīfu dōu hěn piàoliang.", exampleMeaning: "Những bộ quần áo này đều rất đẹp." }
  ], questions: [
    { kind: "choice", prompt: "安娜 đã làm gì?", pinyin: "", options: ["买了不少衣服", "去学校看书", "在医院工作"], answer: "买了不少衣服", feedback: "Câu chuyện nói cô ấy mua khá nhiều quần áo." },
    { kind: "choice", prompt: "了 trong ‘买了衣服’ báo hiệu gì?", pinyin: "", options: ["Hành động đã xảy ra", "Địa điểm", "Câu hỏi về người"], answer: "Hành động đã xảy ra", feedback: "了 đứng sau động từ để nêu hành động đã hoàn thành." }
  ] },
  { title: "我是坐飞机来的。", page: 124, workbookPages: "113-120", topic: "Di chuyển và trải nghiệm", objectives: ["Nói phương tiện đã dùng", "Giới thiệu kinh nghiệm đến một nơi"], words: ["认识", "饭馆", "出租车", "高兴", "飞机", "先生", "小姐", "听", "中国", "北京", "来"], textbookWords: ["认识", "年", "大学", "饭店", "出租车", "一起", "高兴", "听", "飞机"], dialogue: [
    { speaker: "王先生", hanzi: "你是怎么来的？", pinyin: "Nǐ shì zěnme lái de?", meaning: "Bạn đến đây bằng cách nào?" },
    { speaker: "安娜", hanzi: "我是坐飞机来的。", pinyin: "Wǒ shì zuò fēijī lái de.", meaning: "Tôi đến bằng máy bay." },
    { speaker: "王先生", hanzi: "认识你很高兴。我们去饭馆吧。", pinyin: "Rènshi nǐ hěn gāoxìng. Wǒmen qù fànguǎn ba.", meaning: "Rất vui được làm quen với bạn. Chúng ta đến nhà hàng nhé." },
    { speaker: "安娜", hanzi: "好，我坐出租车来的。", pinyin: "Hǎo, wǒ zuò chūzūchē lái de.", meaning: "Được, tôi đi taxi đến." }
  ], grammar: [
    { title: "是…的 nói chi tiết về việc đã xảy ra", pattern: "主语 + 是 + cách thức / thời điểm + 动词 + 的", explanation: "Khung 是…的 nhấn mạnh cách thức, thời điểm hoặc nơi chốn của hành động đã xảy ra.", example: "我是坐飞机来的。", examplePinyin: "Wǒ shì zuò fēijī lái de.", exampleMeaning: "Tôi đến bằng máy bay." },
    { title: "Nói ngày tháng đầy đủ", pattern: "年 + 月 + 日 / 号 + 星期", explanation: "Ngày tháng xếp năm, tháng, ngày; thứ có thể thêm ở cuối.", example: "今天是二〇二六年六月五号。", examplePinyin: "Jīntiān shì èr líng èr liù nián liù yuè wǔ hào.", exampleMeaning: "Hôm nay là ngày 5 tháng 6 năm 2026." }
  ], questions: [
    { kind: "choice", prompt: "安娜 đã đến bằng phương tiện gì?", pinyin: "", options: ["飞机", "出租车", "火车"], answer: "飞机", feedback: "Cô ấy nói 我是坐飞机来的." },
    { kind: "choice", prompt: "Khung 是…的 ở đây nhấn mạnh điều gì?", pinyin: "", options: ["Cách thức di chuyển", "Tuổi tác", "Thời tiết"], answer: "Cách thức di chuyển", feedback: "坐飞机 là cách cô ấy đến." }
  ] }
];

// One lesson assignment per source vocabulary item, grouped by the book's topic sequence.
const hsk1Vocabulary = standardHskVocabulary.filter((item) => item.sourceLevels?.includes("HSK 1"));

const verbWords = new Set(["叫", "吃", "喝", "读", "做", "写", "去", "看", "看见", "买", "回", "会", "开", "来", "工作", "坐", "住", "打电话", "睡觉", "学习", "听", "说话", "认识", "爱", "喜欢"]);
const adjectiveWords = new Set(["好", "大", "小", "漂亮", "高兴", "冷", "热", "太", "多", "少"]);
const timeWords = new Set(["今天", "明天", "昨天", "现在", "上午", "下午", "中午", "星期", "月", "年", "日", "时候", "点", "分钟"]);

function examplesFor(item: VocabularyItem): VocabularyItem["examples"] {
  const w = item.hanzi;
  const p = item.pinyin;
  const dictionary: Record<string, Array<[string, string, string]>> = {
    "你": [["你好！", "Nǐ hǎo!", "Chào bạn!"], ["你呢？", "Nǐ ne?", "Còn bạn thì sao?"]],
    "我": [["我叫小安。", "Wǒ jiào Xiǎo Ān.", "Tôi tên là Tiểu An."], ["我是学生。", "Wǒ shì xuésheng.", "Tôi là học sinh." ]],
    "人": [["我是中国人。", "Wǒ shì Zhōngguó rén.", "Tôi là người Trung Quốc."], ["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"]],
    "他": [["他是老师。", "Tā shì lǎoshī.", "Anh ấy là giáo viên."], ["他在家。", "Tā zài jiā.", "Anh ấy ở nhà."]],
    "她": [["她是我的朋友。", "Tā shì wǒ de péngyou.", "Cô ấy là bạn tôi."], ["她在学校。", "Tā zài xuéxiào.", "Cô ấy ở trường."]],
    "不": [["我不喝茶。", "Wǒ bù hē chá.", "Tôi không uống trà."], ["他不是老师。", "Tā bú shì lǎoshī.", "Anh ấy không phải giáo viên."]],
    "没": [["我没看电影。", "Wǒ méi kàn diànyǐng.", "Tôi chưa xem phim."], ["家里没人。", "Jiā lǐ méi rén.", "Trong nhà không có ai."]],
    "没关系": [["对不起！没关系。", "Duìbuqǐ! Méi guānxi.", "Xin lỗi! Không sao."], ["迟到了也没关系。", "Chídào le yě méi guānxi.", "Đến muộn cũng không sao."]],
    "谢谢": [["谢谢你。", "Xièxie nǐ.", "Cảm ơn bạn."], ["谢谢老师。", "Xièxie lǎoshī.", "Cảm ơn thầy/cô."]],
    "不客气": [["谢谢！不客气。", "Xièxie! Bú kèqi.", "Cảm ơn! — Không có gì."], ["你太客气了，不客气。", "Nǐ tài kèqi le, bú kèqi.", "Bạn khách sáo quá, không có gì đâu."]],
    "再见": [["老师，再见！", "Lǎoshī, zàijiàn!", "Tạm biệt thầy/cô!"], ["明天见，再见！", "Míngtiān jiàn, zàijiàn!", "Mai gặp nhé, tạm biệt!"]],
    "吗": [["你是学生吗？", "Nǐ shì xuésheng ma?", "Bạn là học sinh à?"], ["你好吗？", "Nǐ hǎo ma?", "Bạn khỏe không?"]],
    "呢": [["你呢？", "Nǐ ne?", "Còn bạn thì sao?"], ["他在哪儿呢？", "Tā zài nǎr ne?", "Anh ấy đang ở đâu vậy?"]],
    "的": [["这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi."], ["她是我的老师。", "Tā shì wǒ de lǎoshī.", "Cô ấy là giáo viên của tôi."]],
    "是": [["我是学生。", "Wǒ shì xuésheng.", "Tôi là học sinh."], ["他是中国人。", "Tā shì Zhōngguó rén.", "Anh ấy là người Trung Quốc."]],
    "叫": [["我叫小安。", "Wǒ jiào Xiǎo Ān.", "Tôi tên là Tiểu An."], ["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"]],
    "什么": [["你叫什么名字？", "Nǐ jiào shénme míngzi?", "Bạn tên là gì?"], ["你想喝什么？", "Nǐ xiǎng hē shénme?", "Bạn muốn uống gì?"]],
    "谁": [["她是谁？", "Tā shì shéi?", "Cô ấy là ai?"], ["谁是老师？", "Shéi shì lǎoshī?", "Ai là giáo viên?"]],
    "哪里 (哪儿)": [["你住在哪儿？", "Nǐ zhù zài nǎr?", "Bạn sống ở đâu?"], ["医院在哪儿？", "Yīyuàn zài nǎr?", "Bệnh viện ở đâu?"]],
    "哪": [["你是哪国人？", "Nǐ shì nǎ guó rén?", "Bạn là người nước nào?"], ["你去哪儿？", "Nǐ qù nǎr?", "Bạn đi đâu?"]],
    "几": [["现在几点？", "Xiànzài jǐ diǎn?", "Bây giờ mấy giờ?"], ["你家有几口人？", "Nǐ jiā yǒu jǐ kǒu rén?", "Nhà bạn có mấy người?"]],
    "了": [["女儿十岁了。", "Nǚ'ér shí suì le.", "Con gái đã 10 tuổi rồi."], ["她买了衣服。", "Tā mǎi le yīfu.", "Cô ấy đã mua quần áo."]],
    "和": [["爸爸和妈妈都在家。", "Bàba hé māma dōu zài jiā.", "Bố và mẹ đều ở nhà."], ["我喝茶和水。", "Wǒ hē chá hé shuǐ.", "Tôi uống trà và nước."]],
    "在": [["我在家。", "Wǒ zài jiā.", "Tôi ở nhà."], ["他在医院工作。", "Tā zài yīyuàn gōngzuò.", "Anh ấy làm việc ở bệnh viện."]],
    "能": [["我能坐这儿吗？", "Wǒ néng zuò zhèr ma?", "Tôi có thể ngồi đây không?"], ["你能说汉语吗？", "Nǐ néng shuō Hànyǔ ma?", "Bạn có thể nói tiếng Trung không?"]],
    "会": [["我会说汉语。", "Wǒ huì shuō Hànyǔ.", "Tôi biết nói tiếng Trung."], ["她会做中国菜。", "Tā huì zuò Zhōngguó cài.", "Cô ấy biết nấu món Trung Quốc."]],
    "想": [["我想喝茶。", "Wǒ xiǎng hē chá.", "Tôi muốn uống trà."], ["你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"]],
    "多少": [["这个杯子多少钱？", "Zhège bēizi duōshao qián?", "Cái cốc này bao nhiêu tiền?"], ["你有多少本书？", "Nǐ yǒu duōshao běn shū?", "Bạn có bao nhiêu quyển sách?"]],
    "怎么": [["这个字怎么读？", "Zhège zì zěnme dú?", "Chữ này đọc thế nào?"], ["你怎么去学校？", "Nǐ zěnme qù xuéxiào?", "Bạn đến trường bằng cách nào?"]],
    "怎么样": [["今天天气怎么样？", "Jīntiān tiānqì zěnmeyàng?", "Hôm nay thời tiết thế nào?"], ["这个菜怎么样？", "Zhège cài zěnmeyàng?", "Món này thế nào?"]],
    "很": [["我很好。", "Wǒ hěn hǎo.", "Tôi khỏe."], ["她很高兴。", "Tā hěn gāoxìng.", "Cô ấy rất vui."]],
    "太": [["今天太热了。", "Jīntiān tài rè le.", "Hôm nay nóng quá."], ["这本书太大了。", "Zhè běn shū tài dà le.", "Quyển sách này to quá."]],
    "都": [["我们都是学生。", "Wǒmen dōu shì xuésheng.", "Chúng tôi đều là học sinh."], ["这些衣服都很漂亮。", "Zhèxiē yīfu dōu hěn piàoliang.", "Những bộ quần áo này đều đẹp."]],
    "些": [["我买了些水果。", "Wǒ mǎi le xiē shuǐguǒ.", "Tôi mua một ít trái cây."], ["请喝些水。", "Qǐng hē xiē shuǐ.", "Mời uống chút nước."]],
    "请": [["请坐。", "Qǐng zuò.", "Mời ngồi."], ["请问，医院在哪儿？", "Qǐngwèn, yīyuàn zài nǎr?", "Xin hỏi, bệnh viện ở đâu?"]],
    "喂": [["喂，你好！", "Wèi, nǐ hǎo!", "A lô, xin chào!"], ["喂，你在哪儿？", "Wèi, nǐ zài nǎr?", "A lô, bạn đang ở đâu?"]],
    "吧": [["我们走吧。", "Wǒmen zǒu ba.", "Chúng ta đi nhé."], ["你喝茶吧。", "Nǐ hē chá ba.", "Bạn uống trà đi nhé."]],
    "上": [["书在桌子上。", "Shū zài zhuōzi shàng.", "Sách ở trên bàn."], ["上午我去学校。", "Shàngwǔ wǒ qù xuéxiào.", "Buổi sáng tôi đến trường."]],
    "下": [["下午我回家。", "Xiàwǔ wǒ huí jiā.", "Buổi chiều tôi về nhà."], ["猫在桌子下面。", "Māo zài zhuōzi xiàmiàn.", "Mèo ở dưới bàn."]],
    "前面": [["学校在医院前面。", "Xuéxiào zài yīyuàn qiánmiàn.", "Trường học ở phía trước bệnh viện."], ["我坐在前面。", "Wǒ zuò zài qiánmiàn.", "Tôi ngồi ở phía trước."]],
    "后面": [["商店在学校后面。", "Shāngdiàn zài xuéxiào hòumiàn.", "Cửa hàng ở phía sau trường."], ["他坐在我后面。", "Tā zuò zài wǒ hòumiàn.", "Anh ấy ngồi phía sau tôi."]],
    "里": [["书在桌子里。", "Shū zài zhuōzi lǐ.", "Sách ở trong bàn."], ["我在家里。", "Wǒ zài jiā lǐ.", "Tôi ở trong nhà."]],
    "点": [["现在三点。", "Xiànzài sān diǎn.", "Bây giờ là ba giờ."], ["我两点回家。", "Wǒ liǎng diǎn huí jiā.", "Tôi về nhà lúc hai giờ."]],
    "分钟": [["我等了十分钟。", "Wǒ děng le shí fēnzhōng.", "Tôi đã đợi 10 phút."], ["从家到学校要十分钟。", "Cóng jiā dào xuéxiào yào shí fēnzhōng.", "Từ nhà đến trường mất 10 phút."]],
    "时候": [["你什么时候回家？", "Nǐ shénme shíhou huí jiā?", "Khi nào bạn về nhà?"], ["吃饭的时候别看电视。", "Chīfàn de shíhou bié kàn diànshì.", "Đừng xem ti vi khi ăn cơm."]],
    "这": [["这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi."], ["这个杯子多少钱？", "Zhège bēizi duōshao qián?", "Cái cốc này bao nhiêu tiền?"]],
    "那": [["那是我妈妈。", "Nà shì wǒ māma.", "Kia là mẹ tôi."], ["我想买那本书。", "Wǒ xiǎng mǎi nà běn shū.", "Tôi muốn mua quyển sách kia."]],
    "本": [["我有一本书。", "Wǒ yǒu yì běn shū.", "Tôi có một quyển sách."], ["这本书很好。", "Zhè běn shū hěn hǎo.", "Quyển sách này rất hay."]],
    "个": [["一个学生在学校。", "Yí ge xuésheng zài xuéxiào.", "Một học sinh ở trường."], ["我买两个杯子。", "Wǒ mǎi liǎng ge bēizi.", "Tôi mua hai cái cốc."]],
    "块": [["这个杯子十块。", "Zhège bēizi shí kuài.", "Cái cốc này 10 đồng."], ["我有五块钱。", "Wǒ yǒu wǔ kuài qián.", "Tôi có 5 đồng."]],
    "爱": [["我爱妈妈。", "Wǒ ài māma.", "Tôi yêu mẹ."], ["她爱中国。", "Tā ài Zhōngguó.", "Cô ấy yêu Trung Quốc."]],
    "买": [["我买苹果。", "Wǒ mǎi píngguǒ.", "Tôi mua táo."], ["她买了衣服。", "Tā mǎi le yīfu.", "Cô ấy đã mua quần áo."]],
    "吃": [["我吃米饭。", "Wǒ chī mǐfàn.", "Tôi ăn cơm."], ["你想吃什么？", "Nǐ xiǎng chī shénme?", "Bạn muốn ăn gì?"]],
    "喝": [["我喝茶。", "Wǒ hē chá.", "Tôi uống trà."], ["她喝水。", "Tā hē shuǐ.", "Cô ấy uống nước."]],
    "做": [["我会做中国菜。", "Wǒ huì zuò Zhōngguó cài.", "Tôi biết nấu món Trung Quốc."], ["你做什么？", "Nǐ zuò shénme?", "Bạn làm gì?"]],
    "写": [["我写汉字。", "Wǒ xiě Hànzì.", "Tôi viết chữ Hán."], ["她在写名字。", "Tā zài xiě míngzi.", "Cô ấy đang viết tên."]],
    "读": [["我读书。", "Wǒ dú shū.", "Tôi đọc sách."], ["这个字怎么读？", "Zhège zì zěnme dú?", "Chữ này đọc thế nào?"]],
    "看": [["我看书。", "Wǒ kàn shū.", "Tôi đọc sách."], ["他喜欢看电视。", "Tā xǐhuan kàn diànshì.", "Anh ấy thích xem ti vi."]],
    "工作": [["我在医院工作。", "Wǒ zài yīyuàn gōngzuò.", "Tôi làm việc ở bệnh viện."], ["爸爸今天工作。", "Bàba jīntiān gōngzuò.", "Hôm nay bố đi làm."]],
    "说话": [["老师在说话。", "Lǎoshī zài shuōhuà.", "Giáo viên đang nói."], ["我喜欢和朋友说话。", "Wǒ xǐhuan hé péngyou shuōhuà.", "Tôi thích trò chuyện với bạn."]],
    "喜欢": [["我喜欢喝茶。", "Wǒ xǐhuan hē chá.", "Tôi thích uống trà."], ["他喜欢看书。", "Tā xǐhuan kàn shū.", "Anh ấy thích đọc sách."]],
    "开": [["我开电脑。", "Wǒ kāi diànnǎo.", "Tôi bật máy tính."], ["爸爸开车去学校。", "Bàba kāichē qù xuéxiào.", "Bố lái xe đến trường."]],
    "回": [["我回家。", "Wǒ huí jiā.", "Tôi về nhà."], ["他下午回学校。", "Tā xiàwǔ huí xuéxiào.", "Buổi chiều anh ấy về trường."]],
    "来": [["你什么时候来？", "Nǐ shénme shíhou lái?", "Khi nào bạn đến?"], ["老师来了。", "Lǎoshī lái le.", "Giáo viên đến rồi."]],
    "住": [["我住在北京。", "Wǒ zhù zài Běijīng.", "Tôi sống ở Bắc Kinh."], ["他住在学校。", "Tā zhù zài xuéxiào.", "Anh ấy ở trong trường."]],
    "认识": [["很高兴认识你。", "Hěn gāoxìng rènshi nǐ.", "Rất vui được làm quen với bạn."], ["我认识王老师。", "Wǒ rènshi Wáng lǎoshī.", "Tôi quen thầy Vương."]],
    "听": [["我听汉语。", "Wǒ tīng Hànyǔ.", "Tôi nghe tiếng Trung."], ["请听老师说话。", "Qǐng tīng lǎoshī shuōhuà.", "Hãy nghe giáo viên nói."]],
    "多": [["你多大？", "Nǐ duō dà?", "Bạn bao nhiêu tuổi?"], ["今天人很多。", "Jīntiān rén hěn duō.", "Hôm nay có nhiều người."]],
    "少": [["今天人很少。", "Jīntiān rén hěn shǎo.", "Hôm nay ít người."], ["请少吃一点儿。", "Qǐng shǎo chī yìdiǎnr.", "Hãy ăn ít đi một chút."]],
    "小": [["这是小猫。", "Zhè shì xiǎo māo.", "Đây là mèo con."], ["我女儿很小。", "Wǒ nǚ'ér hěn xiǎo.", "Con gái tôi còn nhỏ."]],
    "漂亮": [["她很漂亮。", "Tā hěn piàoliang.", "Cô ấy rất xinh."], ["这件衣服很漂亮。", "Zhè jiàn yīfu hěn piàoliang.", "Bộ quần áo này rất đẹp."]],
    "高兴": [["我很高兴。", "Wǒ hěn gāoxìng.", "Tôi rất vui."], ["认识你很高兴。", "Rènshi nǐ hěn gāoxìng.", "Rất vui được làm quen với bạn."]],
    "年": [["今年是二〇二六年。", "Jīnnián shì èr líng èr liù nián.", "Năm nay là năm 2026."], ["我今年十岁。", "Wǒ jīnnián shí suì.", "Năm nay tôi 10 tuổi."]],
    "岁": [["女儿十岁了。", "Nǚ'ér shí suì le.", "Con gái đã 10 tuổi rồi."], ["他今年二十岁。", "Tā jīnnián èrshí suì.", "Năm nay anh ấy 20 tuổi."]],
    "月": [["今天是五月。", "Jīntiān shì wǔ yuè.", "Hôm nay là tháng Năm."], ["我五月去北京。", "Wǒ wǔ yuè qù Běijīng.", "Tháng Năm tôi đi Bắc Kinh."]],
    "日": [["今天是五日。", "Jīntiān shì wǔ rì.", "Hôm nay là ngày mồng 5."], ["六月三日是星期三。", "Liù yuè sān rì shì xīngqī sān.", "Ngày 3 tháng 6 là thứ Tư."]],
    "星期": [["今天是星期五。", "Jīntiān shì xīngqī wǔ.", "Hôm nay là thứ Sáu."], ["我们星期三去学校。", "Wǒmen xīngqī sān qù xuéxiào.", "Thứ Tư chúng tôi đến trường."]],
    "家": [["我家有三口人。", "Wǒ jiā yǒu sān kǒu rén.", "Nhà tôi có ba người."], ["他下午回家。", "Tā xiàwǔ huí jiā.", "Buổi chiều anh ấy về nhà." ]],
    "女儿": [["她女儿今年二十岁。", "Tā nǚ'ér jīnnián èrshí suì.", "Con gái cô ấy năm nay 20 tuổi."], ["我女儿是学生。", "Wǒ nǚ'ér shì xuésheng.", "Con gái tôi là học sinh." ]],
    "爸爸": [["我爸爸是老师。", "Wǒ bàba shì lǎoshī.", "Bố tôi là giáo viên."], ["爸爸在家。", "Bàba zài jiā.", "Bố ở nhà." ]],
    "妈妈": [["我妈妈是医生。", "Wǒ māma shì yīshēng.", "Mẹ tôi là bác sĩ."], ["妈妈喜欢喝茶。", "Māma xǐhuan hē chá.", "Mẹ thích uống trà." ]],
    "我们": [["我们是学生。", "Wǒmen shì xuésheng.", "Chúng tôi là học sinh."], ["我们一起去看电影。", "Wǒmen yìqǐ qù kàn diànyǐng.", "Chúng tôi cùng đi xem phim." ]],
    "打电话": [["我给你打电话。", "Wǒ gěi nǐ dǎ diànhuà.", "Tôi gọi điện cho bạn."], ["爸爸给老师打电话。", "Bàba gěi lǎoshī dǎ diànhuà.", "Bố gọi điện cho giáo viên." ]],
    "看见": [["我看见他了。", "Wǒ kànjiàn tā le.", "Tôi nhìn thấy anh ấy rồi."], ["她看见一只猫。", "Tā kànjiàn yì zhī māo.", "Cô ấy nhìn thấy một con mèo." ]],
    "先生": [["王先生是老师。", "Wáng xiānsheng shì lǎoshī.", "Ông Vương là giáo viên."], ["先生，您去哪儿？", "Xiānsheng, nín qù nǎr?", "Thưa ông, ông đi đâu ạ?" ]],
    "小姐": [["王小姐是医生。", "Wáng xiǎojiě shì yīshēng.", "Cô Vương là bác sĩ."], ["小姐，您好！", "Xiǎojiě, nín hǎo!", "Xin chào cô!" ]],
    "儿子": [["我儿子在学校。", "Wǒ érzi zài xuéxiào.", "Con trai tôi ở trường."], ["她儿子是医生。", "Tā érzi shì yīshēng.", "Con trai cô ấy là bác sĩ." ]],
    "下雨": [["今天下雨了。", "Jīntiān xiàyǔ le.", "Hôm nay trời mưa rồi."], ["明天会下雨。", "Míngtiān huì xiàyǔ.", "Ngày mai có thể mưa." ]],
    "天气": [["今天天气很好。", "Jīntiān tiānqì hěn hǎo.", "Hôm nay thời tiết đẹp."], ["明天天气很冷。", "Míngtiān tiānqì hěn lěng.", "Ngày mai trời lạnh." ]],
    "东西": [["这些东西很好。", "Zhèxiē dōngxi hěn hǎo.", "Những món đồ này rất tốt."], ["我买了很多东西。", "Wǒ mǎi le hěn duō dōngxi.", "Tôi đã mua nhiều đồ." ]],
    "零": [["电话号码里有零。", "Diànhuà hàomǎ lǐ yǒu líng.", "Trong số điện thoại có số không."], ["零加一是一。", "Líng jiā yī shì yī.", "Không cộng một bằng một." ]],
    "一": [["一月去北京。", "Yī yuè qù Běijīng.", "Tháng Một đi Bắc Kinh."], ["我有一本书。", "Wǒ yǒu yì běn shū.", "Tôi có một quyển sách." ]],
    "二": [["二月去北京。", "Èr yuè qù Běijīng.", "Tháng Hai đi Bắc Kinh."], ["他二十岁。", "Tā èrshí suì.", "Anh ấy 20 tuổi." ]],
  };
  const examples = dictionary[w];
  if (examples) return examples.map(([hanzi, pinyin, meaning]) => ({ hanzi, pinyin, meaning }));
  if (["三", "四", "五", "六", "七", "八", "九", "十"].includes(w)) return [
    { hanzi: `我家有${w}口人。`, pinyin: `Wǒ jiā yǒu ${p} kǒu rén.`, meaning: `Nhà tôi có ${item.meaning} người.` },
    { hanzi: `我有${w}本书。`, pinyin: `Wǒ yǒu ${p} běn shū.`, meaning: `Tôi có ${item.meaning} quyển sách.` }
  ];
  if (timeWords.has(w)) return [
    { hanzi: `我${w}去学校。`, pinyin: `Wǒ ${p} qù xuéxiào.`, meaning: `Tôi đến trường ${item.meaning}.` },
    { hanzi: `我们${w}看书。`, pinyin: `Wǒmen ${p} kàn shū.`, meaning: `Chúng tôi đọc sách ${item.meaning}.` }
  ];
  if (verbWords.has(w)) return [
    { hanzi: `我${w}。`, pinyin: `Wǒ ${p}.`, meaning: `Tôi ${item.meaning}.` },
    { hanzi: `他也${w}。`, pinyin: `Tā yě ${p}.`, meaning: `Anh ấy cũng ${item.meaning}.` }
  ];
  if (adjectiveWords.has(w)) return [
    { hanzi: `我觉得${w}。`, pinyin: `Wǒ juéde ${p}.`, meaning: `Tôi thấy ${item.meaning}.` },
    { hanzi: `这个很${w}。`, pinyin: `Zhège hěn ${p}.`, meaning: `Cái này ${item.meaning}.` }
  ];
  return [
    { hanzi: `这是${w}。`, pinyin: `Zhè shì ${p}.`, meaning: `Đây là ${item.meaning}.` },
    { hanzi: `我喜欢${w}。`, pinyin: `Wǒ xǐhuan ${p}.`, meaning: `Tôi thích ${item.meaning}.` }
  ];
}

type ExtraVocabulary = Pick<VocabularyItem, "hanzi" | "pinyin" | "meaning" | "partOfSpeech"> & {
  examples: NonNullable<VocabularyItem["examples"]>;
};

const textbookExtras: Record<string, ExtraVocabulary> = {
  "也": { hanzi: "也", pinyin: "yě", meaning: "cũng", partOfSpeech: "phó từ", examples: [{ hanzi: "我也会说汉语。", pinyin: "Wǒ yě huì shuō Hànyǔ.", meaning: "Tôi cũng biết nói tiếng Trung." }, { hanzi: "她也喜欢喝茶。", pinyin: "Tā yě xǐhuan hē chá.", meaning: "Cô ấy cũng thích uống trà." }] },
  "有": { hanzi: "有", pinyin: "yǒu", meaning: "có", partOfSpeech: "động từ", examples: [{ hanzi: "我家有三口人。", pinyin: "Wǒ jiā yǒu sān kǒu rén.", meaning: "Nhà tôi có ba người." }, { hanzi: "桌子上有一本书。", pinyin: "Zhuōzi shàng yǒu yì běn shū.", meaning: "Trên bàn có một quyển sách." }] },
  "雨": { hanzi: "雨", pinyin: "yǔ", meaning: "mưa", partOfSpeech: "danh từ", examples: [{ hanzi: "今天有雨。", pinyin: "Jīntiān yǒu yǔ.", meaning: "Hôm nay có mưa." }, { hanzi: "下雨以后天气很冷。", pinyin: "Xiàyǔ yǐhòu tiānqì hěn lěng.", meaning: "Sau cơn mưa trời rất lạnh." }] },
  "您": { hanzi: "您", pinyin: "nín", meaning: "ngài; bạn (cách nói lịch sự)", partOfSpeech: "đại từ", examples: [{ hanzi: "您好！", pinyin: "Nín hǎo!", meaning: "Xin chào ngài!" }, { hanzi: "您是王老师吗？", pinyin: "Nín shì Wáng lǎoshī ma?", meaning: "Thầy/cô là thầy Vương phải không ạ?" }] },
  "你们": { hanzi: "你们", pinyin: "nǐmen", meaning: "các bạn", partOfSpeech: "đại từ", examples: [{ hanzi: "你们好！", pinyin: "Nǐmen hǎo!", meaning: "Chào các bạn!" }, { hanzi: "你们是学生吗？", pinyin: "Nǐmen shì xuésheng ma?", meaning: "Các bạn là học sinh à?" }] },
  "口": { hanzi: "口", pinyin: "kǒu", meaning: "miệng; lượng từ cho số người trong nhà", partOfSpeech: "lượng từ, danh từ", examples: [{ hanzi: "我家有三口人。", pinyin: "Wǒ jiā yǒu sān kǒu rén.", meaning: "Nhà tôi có ba người." }, { hanzi: "她家有四口人。", pinyin: "Tā jiā yǒu sì kǒu rén.", meaning: "Nhà cô ấy có bốn người." }] },
  "今年": { hanzi: "今年", pinyin: "jīnnián", meaning: "năm nay", partOfSpeech: "danh từ thời gian", examples: [{ hanzi: "我今年二十岁。", pinyin: "Wǒ jīnnián èrshí suì.", meaning: "Năm nay tôi 20 tuổi." }, { hanzi: "今年天气很冷。", pinyin: "Jīnnián tiānqì hěn lěng.", meaning: "Năm nay thời tiết rất lạnh." }] },
  "李月": { hanzi: "李月", pinyin: "Lǐ Yuè", meaning: "Lý Nguyệt (tên người)", partOfSpeech: "tên riêng", examples: [{ hanzi: "李月是学生。", pinyin: "Lǐ Yuè shì xuésheng.", meaning: "Lý Nguyệt là học sinh." }, { hanzi: "李月在学校学习。", pinyin: "Lǐ Yuè zài xuéxiào xuéxí.", meaning: "Lý Nguyệt học ở trường." }] },
  "美国": { hanzi: "美国", pinyin: "Měiguó", meaning: "Mỹ, Hoa Kỳ", partOfSpeech: "danh từ riêng", examples: [{ hanzi: "他是美国人。", pinyin: "Tā shì Měiguó rén.", meaning: "Anh ấy là người Mỹ." }, { hanzi: "我想去美国。", pinyin: "Wǒ xiǎng qù Měiguó.", meaning: "Tôi muốn đi Mỹ." }] },
  "哪": { hanzi: "哪", pinyin: "nǎ", meaning: "nào (đứng trước danh từ)", partOfSpeech: "đại từ nghi vấn", examples: [{ hanzi: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", meaning: "Bạn là người nước nào?" }, { hanzi: "你看哪本书？", pinyin: "Nǐ kàn nǎ běn shū?", meaning: "Bạn đọc quyển sách nào?" }] },
  "国": { hanzi: "国", pinyin: "guó", meaning: "nước, quốc gia", partOfSpeech: "danh từ", examples: [{ hanzi: "你是哪国人？", pinyin: "Nǐ shì nǎ guó rén?", meaning: "Bạn là người nước nào?" }, { hanzi: "中国是一个国家。", pinyin: "Zhōngguó shì yí ge guójiā.", meaning: "Trung Quốc là một quốc gia." }] },
  "说": { hanzi: "说", pinyin: "shuō", meaning: "nói", partOfSpeech: "động từ", examples: [{ hanzi: "我说汉语。", pinyin: "Wǒ shuō Hànyǔ.", meaning: "Tôi nói tiếng Trung." }, { hanzi: "老师说汉字。", pinyin: "Lǎoshī shuō Hànzì.", meaning: "Giáo viên nói về chữ Hán." }] },
  "好吃": { hanzi: "好吃", pinyin: "hǎochī", meaning: "ngon", partOfSpeech: "tính từ", examples: [{ hanzi: "这个菜很好吃。", pinyin: "Zhège cài hěn hǎochī.", meaning: "Món này rất ngon." }, { hanzi: "中国菜很好吃。", pinyin: "Zhōngguó cài hěn hǎochī.", meaning: "Món ăn Trung Quốc rất ngon." }] },
  "汉字": { hanzi: "汉字", pinyin: "Hànzì", meaning: "chữ Hán", partOfSpeech: "danh từ", examples: [{ hanzi: "我会写汉字。", pinyin: "Wǒ huì xiě Hànzì.", meaning: "Tôi biết viết chữ Hán." }, { hanzi: "这个汉字怎么读？", pinyin: "Zhège Hànzì zěnme dú?", meaning: "Chữ Hán này đọc thế nào?" }] },
  "问": { hanzi: "问", pinyin: "wèn", meaning: "hỏi", partOfSpeech: "động từ", examples: [{ hanzi: "我问老师。", pinyin: "Wǒ wèn lǎoshī.", meaning: "Tôi hỏi giáo viên." }, { hanzi: "请问，你叫什么名字？", pinyin: "Qǐngwèn, nǐ jiào shénme míngzi?", meaning: "Xin hỏi, bạn tên gì?" }] },
  "号": { hanzi: "号", pinyin: "hào", meaning: "ngày trong tháng; số", partOfSpeech: "danh từ, lượng từ", examples: [{ hanzi: "今天几号？", pinyin: "Jīntiān jǐ hào?", meaning: "Hôm nay ngày mấy?" }, { hanzi: "今天是三月五号。", pinyin: "Jīntiān shì sān yuè wǔ hào.", meaning: "Hôm nay là ngày 5 tháng 3." }] },
  "那儿": { hanzi: "那儿", pinyin: "nàr", meaning: "ở đó, chỗ kia", partOfSpeech: "đại từ chỉ nơi chốn", examples: [{ hanzi: "他在那儿。", pinyin: "Tā zài nàr.", meaning: "Anh ấy ở đó." }, { hanzi: "那儿有一家医院。", pinyin: "Nàr yǒu yì jiā yīyuàn.", meaning: "Ở đó có một bệnh viện." }] },
  "下面": { hanzi: "下面", pinyin: "xiàmiàn", meaning: "phía dưới", partOfSpeech: "phương vị từ", examples: [{ hanzi: "猫在椅子下面。", pinyin: "Māo zài yǐzi xiàmiàn.", meaning: "Mèo ở dưới ghế." }, { hanzi: "书在桌子下面。", pinyin: "Shū zài zhuōzi xiàmiàn.", meaning: "Sách ở dưới bàn." }] },
  "这儿": { hanzi: "这儿", pinyin: "zhèr", meaning: "ở đây", partOfSpeech: "đại từ chỉ nơi chốn", examples: [{ hanzi: "我在这儿。", pinyin: "Wǒ zài zhèr.", meaning: "Tôi ở đây." }, { hanzi: "这儿有一个商店。", pinyin: "Zhèr yǒu yí ge shāngdiàn.", meaning: "Ở đây có một cửa hàng." }] },
  "没有": { hanzi: "没有", pinyin: "méiyǒu", meaning: "không có", partOfSpeech: "động từ phủ định", examples: [{ hanzi: "我家没有猫。", pinyin: "Wǒ jiā méiyǒu māo.", meaning: "Nhà tôi không có mèo." }, { hanzi: "桌子上没有书。", pinyin: "Zhuōzi shàng méiyǒu shū.", meaning: "Trên bàn không có sách." }] },
  "王方": { hanzi: "王方", pinyin: "Wáng Fāng", meaning: "Vương Phương (tên người)", partOfSpeech: "tên riêng", examples: [{ hanzi: "王方是医生。", pinyin: "Wáng Fāng shì yīshēng.", meaning: "Vương Phương là bác sĩ." }, { hanzi: "王方在医院工作。", pinyin: "Wáng Fāng zài yīyuàn gōngzuò.", meaning: "Vương Phương làm việc ở bệnh viện." }] },
  "谢朋": { hanzi: "谢朋", pinyin: "Xiè Péng", meaning: "Tạ Bằng (tên người)", partOfSpeech: "tên riêng", examples: [{ hanzi: "谢朋是学生。", pinyin: "Xiè Péng shì xuésheng.", meaning: "Tạ Bằng là học sinh." }, { hanzi: "谢朋在学校。", pinyin: "Xiè Péng zài xuéxiào.", meaning: "Tạ Bằng ở trường." }] },
  "分": { hanzi: "分", pinyin: "fēn", meaning: "phút; phần", partOfSpeech: "lượng từ", examples: [{ hanzi: "现在三点十分。", pinyin: "Xiànzài sān diǎn shí fēn.", meaning: "Bây giờ là 3 giờ 10 phút." }, { hanzi: "电影十分钟后开始。", pinyin: "Diànyǐng shí fēnzhōng hòu kāishǐ.", meaning: "Phim bắt đầu sau 10 phút." }] },
  "吃饭": { hanzi: "吃饭", pinyin: "chīfàn", meaning: "ăn cơm, dùng bữa", partOfSpeech: "động từ", examples: [{ hanzi: "中午我们吃饭。", pinyin: "Zhōngwǔ wǒmen chīfàn.", meaning: "Buổi trưa chúng tôi ăn cơm." }, { hanzi: "爸爸在饭店吃饭。", pinyin: "Bàba zài fàndiàn chīfàn.", meaning: "Bố ăn cơm ở nhà hàng." }] },
  "身体": { hanzi: "身体", pinyin: "shēntǐ", meaning: "cơ thể; sức khỏe", partOfSpeech: "danh từ", examples: [{ hanzi: "我身体很好。", pinyin: "Wǒ shēntǐ hěn hǎo.", meaning: "Sức khỏe tôi rất tốt." }, { hanzi: "你身体怎么样？", pinyin: "Nǐ shēntǐ zěnmeyàng?", meaning: "Sức khỏe bạn thế nào?" }] },
  "小姐": { hanzi: "小姐", pinyin: "xiǎojiě", meaning: "cô, tiểu thư", partOfSpeech: "danh từ xưng hô", examples: [{ hanzi: "王小姐是医生。", pinyin: "Wáng xiǎojiě shì yīshēng.", meaning: "Cô Vương là bác sĩ." }, { hanzi: "小姐，您好！", pinyin: "Xiǎojiě, nín hǎo!", meaning: "Xin chào cô!" }] },
  "学": { hanzi: "学", pinyin: "xué", meaning: "học", partOfSpeech: "động từ", examples: [{ hanzi: "我学汉语。", pinyin: "Wǒ xué Hànyǔ.", meaning: "Tôi học tiếng Trung." }, { hanzi: "她在学校学汉字。", pinyin: "Tā zài xuéxiào xué Hànzì.", meaning: "Cô ấy học chữ Hán ở trường." }] },
  "给": { hanzi: "给", pinyin: "gěi", meaning: "cho; làm gì đó cho ai", partOfSpeech: "động từ, giới từ", examples: [{ hanzi: "我给你打电话。", pinyin: "Wǒ gěi nǐ dǎ diànhuà.", meaning: "Tôi gọi điện cho bạn." }, { hanzi: "老师给学生一本书。", pinyin: "Lǎoshī gěi xuésheng yì běn shū.", meaning: "Giáo viên đưa học sinh một quyển sách." }] },
  "大卫": { hanzi: "大卫", pinyin: "Dàwèi", meaning: "David (tên người)", partOfSpeech: "tên riêng", examples: [{ hanzi: "大卫是学生。", pinyin: "Dàwèi shì xuésheng.", meaning: "David là học sinh." }, { hanzi: "大卫在中国学习。", pinyin: "Dàwèi zài Zhōngguó xuéxí.", meaning: "David học ở Trung Quốc." }] },
  "一点儿": { hanzi: "一点儿", pinyin: "yìdiǎnr", meaning: "một chút", partOfSpeech: "lượng từ", examples: [{ hanzi: "我想喝一点儿水。", pinyin: "Wǒ xiǎng hē yìdiǎnr shuǐ.", meaning: "Tôi muốn uống một chút nước." }, { hanzi: "请吃一点儿米饭。", pinyin: "Qǐng chī yìdiǎnr mǐfàn.", meaning: "Mời ăn một chút cơm." }] },
  "车": { hanzi: "车", pinyin: "chē", meaning: "xe", partOfSpeech: "danh từ", examples: [{ hanzi: "我坐车去学校。", pinyin: "Wǒ zuò chē qù xuéxiào.", meaning: "Tôi đi xe đến trường." }, { hanzi: "爸爸开车回家。", pinyin: "Bàba kāichē huí jiā.", meaning: "Bố lái xe về nhà." }] },
  "回来": { hanzi: "回来", pinyin: "huílái", meaning: "quay về, trở lại", partOfSpeech: "động từ", examples: [{ hanzi: "爸爸今天回来。", pinyin: "Bàba jīntiān huílái.", meaning: "Hôm nay bố về." }, { hanzi: "你什么时候回来？", pinyin: "Nǐ shénme shíhou huílái?", meaning: "Khi nào bạn quay về?" }] },
  "不少": { hanzi: "不少", pinyin: "bù shǎo", meaning: "khá nhiều", partOfSpeech: "số lượng từ", examples: [{ hanzi: "她买了不少衣服。", pinyin: "Tā mǎi le bù shǎo yīfu.", meaning: "Cô ấy đã mua khá nhiều quần áo." }, { hanzi: "学校有不少学生。", pinyin: "Xuéxiào yǒu bù shǎo xuésheng.", meaning: "Trường có khá nhiều học sinh." }] },
  "这些": { hanzi: "这些", pinyin: "zhèxiē", meaning: "những cái này", partOfSpeech: "đại từ chỉ định", examples: [{ hanzi: "这些是我的书。", pinyin: "Zhèxiē shì wǒ de shū.", meaning: "Đây là những quyển sách của tôi." }, { hanzi: "这些衣服很漂亮。", pinyin: "Zhèxiē yīfu hěn piàoliang.", meaning: "Những bộ quần áo này rất đẹp." }] },
  "张": { hanzi: "张", pinyin: "zhāng", meaning: "lượng từ cho vật phẳng", partOfSpeech: "lượng từ", examples: [{ hanzi: "这张桌子很大。", pinyin: "Zhè zhāng zhuōzi hěn dà.", meaning: "Cái bàn này rất lớn." }, { hanzi: "我有三张桌子。", pinyin: "Wǒ yǒu sān zhāng zhuōzi.", meaning: "Tôi có ba cái bàn." }] },
  "饭店": { hanzi: "饭店", pinyin: "fàndiàn", meaning: "nhà hàng", partOfSpeech: "danh từ", examples: [{ hanzi: "我们在饭店吃饭。", pinyin: "Wǒmen zài fàndiàn chīfàn.", meaning: "Chúng tôi ăn ở nhà hàng." }, { hanzi: "饭店在学校前面。", pinyin: "Fàndiàn zài xuéxiào qiánmiàn.", meaning: "Nhà hàng ở phía trước trường." }] },
  "一起": { hanzi: "一起", pinyin: "yìqǐ", meaning: "cùng nhau", partOfSpeech: "phó từ", examples: [{ hanzi: "我们一起去学校。", pinyin: "Wǒmen yìqǐ qù xuéxiào.", meaning: "Chúng tôi cùng đi đến trường." }, { hanzi: "我和朋友一起吃饭。", pinyin: "Wǒ hé péngyou yìqǐ chīfàn.", meaning: "Tôi ăn cùng bạn." }] },
  "后": { hanzi: "后", pinyin: "hòu", meaning: "sau, phía sau", partOfSpeech: "phương vị từ", examples: [{ hanzi: "三点后我回家。", pinyin: "Sān diǎn hòu wǒ huí jiā.", meaning: "Sau ba giờ tôi về nhà." }, { hanzi: "下课后我们去看书。", pinyin: "Xiàkè hòu wǒmen qù kàn shū.", meaning: "Sau giờ học chúng tôi đi đọc sách." }] },
  "前": { hanzi: "前", pinyin: "qián", meaning: "trước, phía trước", partOfSpeech: "phương vị từ", examples: [{ hanzi: "学校前有一个商店。", pinyin: "Xuéxiào qián yǒu yí ge shāngdiàn.", meaning: "Trước trường có một cửa hàng." }, { hanzi: "三点前给我打电话。", pinyin: "Sān diǎn qián gěi wǒ dǎ diànhuà.", meaning: "Gọi cho tôi trước ba giờ." }] },
  "吧": { hanzi: "吧", pinyin: "ba", meaning: "nhé; đi (trợ từ ngữ khí)", partOfSpeech: "trợ từ", examples: [{ hanzi: "我们走吧。", pinyin: "Wǒmen zǒu ba.", meaning: "Chúng ta đi nhé." }, { hanzi: "请坐吧。", pinyin: "Qǐng zuò ba.", meaning: "Mời ngồi nhé." }] },
  "啊": { hanzi: "啊", pinyin: "a", meaning: "trợ từ cảm thán", partOfSpeech: "trợ từ", examples: [{ hanzi: "真漂亮啊！", pinyin: "Zhēn piàoliang a!", meaning: "Đẹp quá!" }, { hanzi: "今天太热了啊！", pinyin: "Jīntiān tài rè le a!", meaning: "Hôm nay nóng quá!" }] },
  "大学": { hanzi: "大学", pinyin: "dàxué", meaning: "đại học", partOfSpeech: "danh từ", examples: [{ hanzi: "我在大学学习。", pinyin: "Wǒ zài dàxué xuéxí.", meaning: "Tôi học ở đại học." }, { hanzi: "他是大学老师。", pinyin: "Tā shì dàxué lǎoshī.", meaning: "Anh ấy là giảng viên đại học." }] }
};

function vocabFor(seed: LessonSeed, lessonIndex: number): VocabularyItem[] {
  const assigned = new Set(seed.words);
  const textbookWords = new Set(seed.textbookWords);
  const selected = hsk1Vocabulary.filter((item) => assigned.has(item.hanzi));
  const selectedWords = new Set(selected.map((item) => item.hanzi));
  for (const word of seed.textbookWords) {
    if (selectedWords.has(word)) continue;
    const source = hsk1Vocabulary.find((item) => item.hanzi === word);
    if (source) {
      selected.push(source);
      selectedWords.add(word);
    }
  }
  const content = selected.map((item, itemIndex) => {
    const examples = (examplesFor(item) ?? []).map((example) => ({ ...example, sourceKind: "app-authored" as const }));
    return {
      ...item,
      id: `standard-hsk-1-l${lessonIndex + 1}-v${itemIndex + 1}`,
      sourceKind: textbookWords.has(item.hanzi) ? "textbook" as const : "syllabus-supplement" as const,
      partOfSpeech: item.partOfSpeech || "Từ vựng HSK 1",
      examples,
      example: examples[0]?.hanzi ?? "",
      examplePinyin: examples[0]?.pinyin ?? "",
      exampleMeaning: examples[0]?.meaning ?? ""
    };
  });
  for (const word of seed.textbookWords) {
    if (selectedWords.has(word)) continue;
    const extra = textbookExtras[word];
    if (!extra) throw new Error(`Missing textbook vocabulary data: ${word}`);
    const examples = extra.examples.map((example) => ({ ...example, sourceKind: "app-authored" as const }));
    content.push({
      ...extra,
      id: `standard-hsk-1-l${lessonIndex + 1}-v${content.length + 1}`,
      sourceKind: "textbook" as const,
      examples,
      example: examples[0].hanzi,
      examplePinyin: examples[0].pinyin,
      exampleMeaning: examples[0].meaning,
      sourceLevels: ["HSK 1 textbook"]
    });
  }
  return content;
}

// TOC starts are exact; lesson end pages stop before the three culture inserts on pp. 51, 93 and 131.
const textbookLessonEndPages = [19, 25, 33, 41, 50, 59, 67, 75, 83, 92, 101, 109, 115, 123, 130];

export const standardHskLessons: LessonContent[] = lessonSeeds.map((seed, index) => ({
  id: `standard-hsk-1-lesson-${String(index + 1).padStart(2, "0")}`,
  bookId: "standard-hsk-1",
  bookNumber: index + 1,
  number: 2001 + index,
  title: `Bài ${index + 1}: ${seed.title}`,
  titleChinese: seed.title,
  topic: seed.topic,
  objectives: seed.objectives,
  theoryPageRange: `${seed.page}-${textbookLessonEndPages[index]}`,
  workbookPageRange: seed.workbookPages,
  dialogue: seed.dialogue,
  vocabulary: vocabFor(seed, index),
  grammar: seed.grammar.map((point) => ({
    ...point,
    sourceKind: index < 2 ? "app-authored-practice" as const : "textbook" as const,
    explanationSourceKind: "app-authored-practice" as const
  })),
  questions: seed.questions.map((question, qIndex) => ({ ...question, id: `standard-hsk-1-${index + 1}-${qIndex + 1}` }))
}));
