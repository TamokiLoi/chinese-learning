import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";

const v = (lesson: number, slug: string, hanzi: string, pinyin: string, meaning: string, partOfSpeech: string, example: string, examplePinyin: string, exampleMeaning: string): VocabularyItem => ({
  id: `ec2-lesson${lesson}-${slug}`, hanzi, pinyin, meaning, partOfSpeech, example, examplePinyin, exampleMeaning
});

const g = (title: string, pattern: string, explanation: string, example: string, examplePinyin: string, exampleMeaning: string): GrammarPoint => ({ title, pattern, explanation, example, examplePinyin, exampleMeaning });

const q = (lesson: number, slug: string, prompt: string, pinyin: string, options: string[], answer: string, feedback: string): QuizQuestion => ({
  id: `ec2-l${lesson}-${slug}`, prompt, pinyin, options, answer, feedback
});

export const lessonContentsVolume2Part2: LessonContent[] = [
  {
    id: "emotional-chinese-2-13", bookId: "volume-2", bookNumber: 13, number: 38,
    title: "Phòng học không yên tĩnh bằng thư viện", titleChinese: "教室没有图书馆安静", topic: "So sánh không gian học tập",
    theoryPageRange: "111–119", workbookPageRange: "51–54",
    objectives: ["So sánh mức độ yên tĩnh của hai nơi.", "Nói về việc học và sinh hoạt trong lớp.", "Kể trình tự sự việc bằng 后来 và 最后."],
    dialogue: [
      { speaker: "A", hanzi: "我们去图书馆学习吧。", pinyin: "Wǒmen qù túshūguǎn xuéxí ba.", meaning: "Mình đến thư viện học nhé." },
      { speaker: "B", hanzi: "好，教室没有图书馆安静。", pinyin: "Hǎo, jiàoshì méiyǒu túshūguǎn ānjìng.", meaning: "Được, phòng học không yên tĩnh bằng thư viện." },
      { speaker: "A", hanzi: "你几乎每天都来这里吗？", pinyin: "Nǐ jīhū měitiān dōu lái zhèlǐ ma?", meaning: "Gần như ngày nào bạn cũng đến đây à?" },
      { speaker: "B", hanzi: "后来我发现这里很适合看书。", pinyin: "Hòulái wǒ fāxiàn zhèlǐ hěn shìhé kànshū.", meaning: "Sau đó mình nhận ra nơi này rất hợp để đọc sách." }
    ],
    vocabulary: [
      v(13,"tushuguan","图书馆","túshūguǎn","thư viện","danh từ","我在图书馆看书。","Wǒ zài túshūguǎn kànshū.","Tôi đọc sách ở thư viện."),
      v(13,"jiaoshi","教室","jiàoshì","phòng học","danh từ","教室里有很多学生。","Jiàoshì lǐ yǒu hěn duō xuésheng.","Trong phòng học có nhiều học sinh."),
      v(13,"anjing","安静","ānjìng","yên tĩnh","tính từ","晚上这里很安静。","Wǎnshang zhèlǐ hěn ānjìng.","Buổi tối ở đây rất yên tĩnh."),
      v(13,"jihu","几乎","jīhū","gần như","phó từ","他几乎每天运动。","Tā jīhū měitiān yùndòng.","Anh ấy gần như ngày nào cũng tập thể dục."),
      v(13,"houlai","后来","hòulái","sau đó, về sau","danh từ chỉ thời gian","后来我们一起去图书馆。","Hòulái wǒmen yìqǐ qù túshūguǎn.","Sau đó chúng tôi cùng đến thư viện."),
      v(13,"zuihou","最后","zuìhòu","cuối cùng","danh từ chỉ thời gian","最后他找到了那本书。","Zuìhòu tā zhǎodào le nà běn shū.","Cuối cùng anh ấy tìm thấy quyển sách đó."),
      v(13,"bisai","比赛","bǐsài","cuộc thi, trận đấu","danh từ / động từ","学校今天有比赛。","Xuéxiào jīntiān yǒu bǐsài.","Hôm nay trường có cuộc thi."),
      v(13,"bijiben","笔记本","bǐjìběn","vở ghi chép","danh từ","请把题目写在笔记本上。","Qǐng bǎ tímù xiě zài bǐjìběn shàng.","Hãy viết câu hỏi vào vở."),
      v(13,"kending","肯定","kěndìng","chắc chắn","phó từ / tính từ","认真学习肯定有好处。","Rènzhēn xuéxí kěndìng yǒu hǎochu.","Học tập chăm chỉ chắc chắn có ích.")
    ],
    grammar: [
      g("13.1 Gần như với 几乎","几乎 + động từ / cụm thời gian","几乎 diễn tả mức độ gần đạt đến hoặc gần như xảy ra.","他几乎每天都来。","Tā jīhū měitiān dōu lái.","Anh ấy gần như ngày nào cũng đến."),
      g("13.2 Kể tiếp với 后来","后来 + câu","后来 đặt ở đầu câu để kể sự việc xảy ra sau một mốc trước đó.","后来我去了图书馆。","Hòulái wǒ qù le túshūguǎn.","Sau đó tôi đã đến thư viện."),
      g("13.3 Kết thúc trình tự với 最后","最后 + câu / hành động","最后 nêu sự việc xảy ra ở cuối một trình tự.","最后他找到了那本书。","Zuìhòu tā zhǎodào le nà běn shū.","Cuối cùng anh ấy tìm thấy quyển sách đó."),
      g("13.4 Chắc chắn với 肯定","肯定 + vị ngữ","肯定 đứng trước vị ngữ để khẳng định chắc chắn.","这样做肯定有好处。","Zhèyàng zuò kěndìng yǒu hǎochu.","Làm như vậy chắc chắn có ích.")
    ],
    questions: [
      q(13,"quiet","教室没有图书馆 ___。","Jiàoshì méiyǒu túshūguǎn ___.",["安静","比赛","笔记本"],"安静","没有……安静 dùng để nói nơi này không yên tĩnh bằng nơi kia."),
      q(13,"almost","他 ___ 每天都去图书馆。","Tā ___ měitiān dōu qù túshūguǎn.",["几乎","最后","教室"],"几乎","几乎 diễn tả gần như; đặt trước cụm thời gian."),
      q(13,"later","___，我们一起去吃饭。","___, wǒmen yìqǐ qù chīfàn.",["后来","安静","笔记本"],"后来","后来 mở đầu câu để kể việc xảy ra sau đó."),
      q(13,"certain","认真练习 ___ 会有进步。","Rènzhēn liànxí ___ huì yǒu jìnbù.",["肯定","几乎","比赛"],"肯定","肯定 đứng trước vị ngữ để nhấn mạnh sự chắc chắn."),
      q(13,"last","___，校长给大家发了奖品。","___, xiàozhǎng gěi dàjiā fā le jiǎngpǐn.",["最后","后来","几乎"],"最后","最后 dùng để giới thiệu sự việc ở cuối trình tự.")
    ]
  },
  {
    id: "emotional-chinese-2-14", bookId: "volume-2", bookNumber: 14, number: 39,
    title: "Sức khỏe quan trọng nhất", titleChinese: "健康最重要", topic: "Sức khỏe và thói quen vận động",
    theoryPageRange: "120–128", workbookPageRange: "55–58",
    objectives: ["Miêu tả sức khỏe và việc rèn luyện.", "Dùng 不仅…而且… để bổ sung ý.", "Nêu điều đặc biệt bằng 尤其 và lý do bổ sung với 再说."],
    dialogue: [
      { speaker: "A", hanzi: "你最近怎么瘦了？", pinyin: "Nǐ zuìjìn zěnme shòu le?", meaning: "Dạo này sao bạn gầy đi vậy?" },
      { speaker: "B", hanzi: "我在运动，也注意饮食。", pinyin: "Wǒ zài yùndòng, yě zhùyì yǐnshí.", meaning: "Mình đang tập thể dục và cũng chú ý ăn uống." },
      { speaker: "A", hanzi: "坚持运动有什么好处？", pinyin: "Jiānchí yùndòng yǒu shénme hǎochu?", meaning: "Kiên trì tập thể dục có ích gì?" },
      { speaker: "B", hanzi: "不仅身体更好，而且心情也更好。", pinyin: "Bùjǐn shēntǐ gèng hǎo, érqiě xīnqíng yě gèng hǎo.", meaning: "Không chỉ sức khỏe tốt hơn mà tâm trạng cũng tốt hơn." }
    ],
    vocabulary: [
      v(14,"jiankang","健康","jiànkāng","sức khỏe; khỏe mạnh","danh từ / tính từ","健康最重要。","Jiànkāng zuì zhòngyào.","Sức khỏe là quan trọng nhất."),
      v(14,"yundong","运动","yùndòng","vận động, tập thể dục","động từ / danh từ","我每天运动半个小时。","Wǒ měitiān yùndòng bàn ge xiǎoshí.","Mỗi ngày tôi tập thể dục nửa tiếng."),
      v(14,"jianchi","坚持","jiānchí","kiên trì","động từ","她坚持每天走路。","Tā jiānchí měitiān zǒulù.","Cô ấy kiên trì đi bộ mỗi ngày."),
      v(14,"jianfei","减肥","jiǎnféi","giảm cân","động từ","他想通过运动减肥。","Tā xiǎng tōngguò yùndòng jiǎnféi.","Anh ấy muốn giảm cân bằng cách tập thể dục."),
      v(14,"zhiwu","植物","zhíwù","thực vật, cây cối","danh từ","房间里有绿色植物。","Fángjiān lǐ yǒu lǜsè zhíwù.","Trong phòng có cây xanh."),
      v(14,"liqi","力气","lìqi","sức lực","danh từ","他今天没有力气跑步。","Tā jīntiān méiyǒu lìqi pǎobù.","Hôm nay anh ấy không có sức chạy bộ."),
      v(14,"xiaoguo","效果","xiàoguǒ","hiệu quả","danh từ","这个方法效果很好。","Zhège fāngfǎ xiàoguǒ hěn hǎo.","Phương pháp này có hiệu quả tốt."),
      v(14,"yexu","也许","yěxǔ","có lẽ","phó từ","也许他今天不来。","Yěxǔ tā jīntiān bù lái.","Có lẽ hôm nay anh ấy không đến."),
      v(14,"zaishuo","再说","zàishuō","vả lại, hơn nữa","liên từ","我今天很忙，再说外面在下雨。","Wǒ jīntiān hěn máng, zàishuō wàimiàn zài xiàyǔ.","Hôm nay tôi rất bận, vả lại ngoài trời đang mưa.")
    ],
    grammar: [
      g("14.1 Bổ sung ý với 再说","Câu 1，再说 + câu 2","再说 thêm một lý do hoặc ý bổ sung cho điều vừa nêu.","我不去了，再说我今天很忙。","Wǒ bú qù le, zàishuō wǒ jīntiān hěn máng.","Tôi không đi nữa, vả lại hôm nay tôi bận."),
      g("14.2 Ước đoán với 估计","估计 + câu","估计 đứng trước nhận định để diễn đạt phỏng đoán.","我估计他今天会来。","Wǒ gūjì tā jīntiān huì lái.","Tôi đoán hôm nay anh ấy sẽ đến."),
      g("14.3 Không những… mà còn…","不仅 A，而且 B","不仅 nêu ý thứ nhất; 而且 dẫn vào ý bổ sung hoặc tăng tiến.","运动不仅让身体健康，而且让人放松。","Yùndòng bùjǐn ràng shēntǐ jiànkāng, érqiě ràng rén fàngsōng.","Tập thể dục không chỉ giúp cơ thể khỏe mà còn giúp thư giãn."),
      g("14.4 Nhấn mạnh với 尤其","尤其 + cụm được nhấn mạnh","尤其 dùng để nhấn mạnh một trường hợp nổi bật trong nhóm đã nêu.","我喜欢运动，尤其喜欢游泳。","Wǒ xǐhuan yùndòng, yóuqí xǐhuan yóuyǒng.","Tôi thích vận động, đặc biệt thích bơi.")
    ],
    questions: [
      q(14,"health","___最重要。","___ zuì zhòngyào.",["健康","效果","层"],"健康","健康 nghĩa là sức khỏe; đây là chủ đề bài."),
      q(14,"persist","她每天 ___ 走路。","Tā měitiān ___ zǒulù.",["坚持","再说","尤其"],"坚持","坚持 đứng trước hành động để nói kiên trì làm việc đó."),
      q(14,"estimate","我 ___他今天会来。","Wǒ ___ tā jīntiān huì lái.",["估计","减肥","植物"],"估计","估计 đứng trước nhận định để nêu phỏng đoán."),
      q(14,"not-only","运动 ___ 能锻炼身体，___ 能让人放松。","Yùndòng ___ néng duànliàn shēntǐ, ___ néng ràng rén fàngsōng.",["不仅……而且……","虽然……但是……","因为……所以……"],"不仅……而且……","不仅……而且…… nối hai lợi ích bổ sung."),
      q(14,"especially","我喜欢水果，___喜欢苹果。","Wǒ xǐhuan shuǐguǒ, ___ xǐhuan píngguǒ.",["尤其","也许","安排"],"尤其","尤其 nhấn mạnh loại quả được yêu thích nhất.")
    ]
  },
  {
    id: "emotional-chinese-2-15", bookId: "volume-2", bookNumber: 15, number: 40,
    title: "Chào mừng đến buổi phỏng vấn hôm nay", titleChinese: "欢迎参加今天的面试", topic: "Phỏng vấn và công việc",
    theoryPageRange: "129–137", workbookPageRange: "59–62",
    objectives: ["Trao đổi lịch sự trong buổi phỏng vấn.", "Nói về kinh nghiệm và điểm mạnh của bản thân.", "Dùng 关于 và 本来 để dẫn chủ đề, nêu tình trạng ban đầu."],
    dialogue: [
      { speaker: "A", hanzi: "欢迎参加今天的面试。", pinyin: "Huānyíng cānjiā jīntiān de miànshì.", meaning: "Chào mừng bạn đến buổi phỏng vấn hôm nay." },
      { speaker: "B", hanzi: "谢谢，我本来在一家银行工作。", pinyin: "Xièxie, wǒ běnlái zài yì jiā yínháng gōngzuò.", meaning: "Cảm ơn, trước đây tôi làm ở một ngân hàng." },
      { speaker: "A", hanzi: "你对市场研究熟悉吗？", pinyin: "Nǐ duì shìchǎng yánjiū shúxī ma?", meaning: "Bạn có quen thuộc với nghiên cứu thị trường không?" },
      { speaker: "B", hanzi: "我做过研究，也经常出差。", pinyin: "Wǒ zuòguo yánjiū, yě jīngcháng chūchāi.", meaning: "Tôi từng làm nghiên cứu và cũng thường xuyên đi công tác." }
    ],
    vocabulary: [
      v(15,"mianshi","面试","miànshì","phỏng vấn","danh từ / động từ","明天上午有一个面试。","Míngtiān shàngwǔ yǒu yí ge miànshì.","Sáng mai có một buổi phỏng vấn."),
      v(15,"zhongshi","重视","zhòngshì","coi trọng","động từ","公司很重视工作经验。","Gōngsī hěn zhòngshì gōngzuò jīngyàn.","Công ty rất coi trọng kinh nghiệm làm việc."),
      v(15,"benlai","本来","běnlái","vốn dĩ, ban đầu","phó từ","我本来想早点儿到。","Wǒ běnlái xiǎng zǎodiǎnr dào.","Ban đầu tôi định đến sớm hơn."),
      v(15,"yanjiu","研究","yánjiū","nghiên cứu","động từ / danh từ","她在大学研究语言。","Tā zài dàxué yánjiū yǔyán.","Cô ấy nghiên cứu ngôn ngữ ở đại học."),
      v(15,"yanjiuyuan","研究员","yánjiūyuán","nghiên cứu viên","danh từ","他是一名研究员。","Tā shì yì míng yánjiūyuán.","Anh ấy là một nghiên cứu viên."),
      v(15,"shichang","市场","shìchǎng","thị trường","danh từ","我们要了解这个市场。","Wǒmen yào liǎojiě zhège shìchǎng.","Chúng ta cần tìm hiểu thị trường này."),
      v(15,"chuchai","出差","chūchāi","đi công tác","động từ","经理下星期要出差。","Jīnglǐ xià xīngqī yào chūchāi.","Tuần sau giám đốc sẽ đi công tác."),
      v(15,"shuxi","熟悉","shúxī","quen thuộc, thành thạo","động từ / tính từ","她很熟悉这份工作。","Tā hěn shúxī zhè fèn gōngzuò.","Cô ấy rất quen thuộc với công việc này."),
      v(15,"tongzhi","通知","tōngzhī","thông báo","động từ / danh từ","有消息请通知我。","Yǒu xiāoxi qǐng tōngzhī wǒ.","Có tin gì hãy báo cho tôi.")
    ],
    grammar: [
      g("15.1 Về mặt… với 在……上","在 + lĩnh vực + 上","在……上 giới hạn phương diện đang được nhận xét hoặc bàn đến.","在工作经验上，她很有优势。","Zài gōngzuò jīngyàn shàng, tā hěn yǒu yōushì.","Về kinh nghiệm làm việc, cô ấy có lợi thế."),
      g("15.2 Nêu tình trạng vốn có với 本来","本来 + câu","本来 nêu tình trạng hoặc ý định ban đầu, có thể đối chiếu với tình hình hiện tại.","我本来在银行工作。","Wǒ běnlái zài yínháng gōngzuò.","Trước đây tôi làm ở ngân hàng."),
      g("15.3 Dẫn chủ đề với 关于","关于 + danh từ / cụm danh từ","关于 đưa ra chủ đề sẽ bàn đến, thường ở đầu câu.","关于这份工作，我有几个问题。","Guānyú zhè fèn gōngzuò, wǒ yǒu jǐ ge wèntí.","Về công việc này, tôi có vài câu hỏi."),
      g("15.4 Nêu điều kiện với 要是……就……","要是 + điều kiện，(就) + kết quả","要是 nêu một giả định; 就 thường mở đầu kết quả nếu điều kiện được đáp ứng.","要是你有时间，就给我打电话。","Yàoshi nǐ yǒu shíjiān, jiù gěi wǒ dǎ diànhuà.","Nếu bạn có thời gian thì gọi cho tôi nhé.")
    ],
    questions: [
      q(15,"interview","欢迎参加今天的 ___。","Huānyíng cānjiā jīntiān de ___.",["面试","市场","结果"],"面试","面试 là buổi phỏng vấn."),
      q(15,"originally","我 ___ 在银行工作，现在在学校教书。","Wǒ ___ zài yínháng gōngzuò, xiànzài zài xuéxiào jiāoshū.",["本来","通知","经过"],"本来","本来 nêu công việc ban đầu trước khi thay đổi."),
      q(15,"about","___这份工作，我想了解一下工作时间。","___ zhè fèn gōngzuò, wǒ xiǎng liǎojiě yíxià gōngzuò shíjiān.",["关于","熟悉","市场"],"关于","关于 dùng để giới thiệu chủ đề được hỏi."),
      q(15,"research","他们正在 ___ 新的教学方法。","Tāmen zhèngzài ___ xīn de jiàoxué fāngfǎ.",["研究","出差","通知"],"研究","研究 là nghiên cứu một vấn đề hoặc phương pháp."),
      q(15,"familiar","我对这里的工作很 ___。","Wǒ duì zhèlǐ de gōngzuò hěn ___.",["熟悉","本来","结果"],"熟悉","熟悉 diễn tả mức độ quen thuộc với công việc.")
    ]
  },
  {
    id: "emotional-chinese-2-16", bookId: "volume-2", bookNumber: 16, number: 41,
    title: "Ngày đầu tiên đi làm", titleChinese: "第一天上班", topic: "Bắt đầu công việc mới",
    theoryPageRange: "138–147", workbookPageRange: "63–66",
    objectives: ["Kể cảm nhận trong ngày đầu đi làm.", "Phân biệt điều mình tưởng với điều thực tế qua 原来 và 以为.", "Trình bày các bước bằng 首先 và 其次."],
    dialogue: [
      { speaker: "A", hanzi: "你第一天上班感觉怎么样？", pinyin: "Nǐ dì-yī tiān shàngbān gǎnjué zěnmeyàng?", meaning: "Ngày đầu đi làm bạn cảm thấy thế nào?" },
      { speaker: "B", hanzi: "我原来以为会很紧张。", pinyin: "Wǒ yuánlái yǐwéi huì hěn jǐnzhāng.", meaning: "Ban đầu mình cứ nghĩ sẽ rất hồi hộp." },
      { speaker: "A", hanzi: "后来呢？", pinyin: "Hòulái ne?", meaning: "Rồi sau đó thì sao?" },
      { speaker: "B", hanzi: "同事很热情，我很快就适应了。", pinyin: "Tóngshì hěn rèqíng, wǒ hěn kuài jiù shìyìng le.", meaning: "Đồng nghiệp rất nhiệt tình, mình nhanh chóng thích nghi." }
    ],
    vocabulary: [
      v(16,"shangban","上班","shàngbān","đi làm","động từ","她每天八点上班。","Tā měitiān bā diǎn shàngbān.","Mỗi ngày cô ấy đi làm lúc tám giờ."),
      v(16,"xingfen","兴奋","xīngfèn","phấn khích","tính từ","听到这个消息我很兴奋。","Tīngdào zhège xiāoxi wǒ hěn xīngfèn.","Nghe tin này tôi rất phấn khích."),
      v(16,"jizhu","记住","jìzhù","ghi nhớ","động từ","请记住会议的时间。","Qǐng jìzhù huìyì de shíjiān.","Hãy nhớ thời gian cuộc họp."),
      v(16,"yuanlai","原来","yuánlái","hóa ra; vốn dĩ","phó từ","原来你也在这家公司工作。","Yuánlái nǐ yě zài zhè jiā gōngsī gōngzuò.","Hóa ra bạn cũng làm ở công ty này."),
      v(16,"yiwei","以为","yǐwéi","tưởng rằng","động từ","我以为今天不用开会。","Wǒ yǐwéi jīntiān bú yòng kāihuì.","Tôi cứ tưởng hôm nay không cần họp."),
      v(16,"bingbu","并不","bìng bù","hoàn toàn không","phó từ","这份工作并不难。","Zhè fèn gōngzuò bìng bù nán.","Công việc này không hề khó."),
      v(16,"jilei","积累","jīlěi","tích lũy","động từ","工作能积累经验。","Gōngzuò néng jīlěi jīngyàn.","Công việc giúp tích lũy kinh nghiệm."),
      v(16,"shouxian","首先","shǒuxiān","đầu tiên","liên từ","首先，请大家坐下。","Shǒuxiān, qǐng dàjiā zuòxia.","Đầu tiên, mời mọi người ngồi xuống."),
      v(16,"buguan","不管","bùguǎn","cho dù, bất kể","liên từ","不管多忙，我都准时到。","Bùguǎn duō máng, wǒ dōu zhǔnshí dào.","Dù bận đến đâu tôi cũng đến đúng giờ.")
    ],
    grammar: [
      g("16.1 Hóa ra với 原来","原来 + câu","原来 có thể nêu sự thật vừa nhận ra hoặc trạng thái vốn có.","原来新同事住在我家附近。","Yuánlái xīn tóngshì zhù zài wǒ jiā fùjìn.","Hóa ra đồng nghiệp mới sống gần nhà tôi."),
      g("16.2 Nêu suy nghĩ với 认为","认为 + nhận định","认为 dẫn vào nhận định hoặc ý kiến của người nói.","我认为第一天上班很重要。","Wǒ rènwéi dì-yī tiān shàngbān hěn zhòngyào.","Tôi cho rằng ngày đầu đi làm rất quan trọng."),
      g("16.3 Trình tự 首先…其次…","首先 + ý 1；其次 + ý 2","Dùng 首先 và 其次 để sắp xếp các lý do hoặc bước theo thứ tự.","首先要准时，其次要认真。","Shǒuxiān yào zhǔnshí, qícì yào rènzhēn.","Đầu tiên cần đúng giờ, tiếp theo cần chăm chỉ."),
      g("16.4 Muộn hơn / chỉ đến khi với 才","Mốc thời gian / điều kiện + 才 + động từ","才 nhấn mạnh việc xảy ra muộn hoặc chỉ xảy ra sau khi đủ điều kiện.","他今天才开始工作。","Tā jīntiān cái kāishǐ gōngzuò.","Hôm nay anh ấy mới bắt đầu làm việc.")
    ],
    questions: [
      q(16,"first-day","他今天第一天 ___。","Tā jīntiān dì-yī tiān ___.",["上班","市场","出差"],"上班","上班 nghĩa là đi làm; cụm 第一天下班 nói về ngày đầu làm việc."),
      q(16,"thought","我 ___ 今天是星期五，原来是星期四。","Wǒ ___ jīntiān shì xīngqīwǔ, yuánlái shì xīngqīsì.",["以为","积累","记住"],"以为","以为 diễn tả điều người nói tưởng là đúng nhưng thực tế không phải."),
      q(16,"turns-out","___他是我的新同事。","___ tā shì wǒ de xīn tóngshì.",["原来","不管","并不"],"原来","原来 giới thiệu điều vừa được phát hiện."),
      q(16,"first","___，请大家介绍一下自己。","___, qǐng dàjiā jièshào yíxià zìjǐ.",["首先","其次","并不"],"首先","首先 mở đầu bước thứ nhất."),
      q(16,"no-matter","___工作多忙，她都认真完成。","___ gōngzuò duō máng, tā dōu rènzhēn wánchéng.",["不管","原来","其次"],"不管","不管…都… diễn tả kết quả không đổi dù điều kiện nào.")
    ]
  },
  {
    id: "emotional-chinese-2-17", bookId: "volume-2", bookNumber: 17, number: 42,
    title: "Việc kinh doanh cuối cùng cũng đã đàm phán xong", titleChinese: "生意终于谈成了", topic: "Đàm phán và kết quả kinh doanh",
    theoryPageRange: "148–156", workbookPageRange: "67–70",
    objectives: ["Trao đổi về nhiệm vụ và kết quả công việc.", "Dùng 尽管…但是… để nêu nhượng bộ và kết quả.", "Nói điều kiện với 只要…就… và thời gian gấp với 来不及."],
    dialogue: [
      { speaker: "A", hanzi: "合同谈成了吗？", pinyin: "Hétong tánchéng le ma?", meaning: "Hợp đồng đàm phán xong chưa?" },
      { speaker: "B", hanzi: "终于谈成了，虽然过程很复杂。", pinyin: "Zhōngyú tánchéng le, suīrán guòchéng hěn fùzá.", meaning: "Cuối cùng cũng xong rồi, dù quá trình khá phức tạp." },
      { speaker: "A", hanzi: "你们竟然今天就完成了！", pinyin: "Nǐmen jìngrán jīntiān jiù wánchéng le!", meaning: "Các bạn hoàn thành ngay hôm nay thật đấy!" },
      { speaker: "B", hanzi: "只要大家合作，就来得及。", pinyin: "Zhǐyào dàjiā hézuò, jiù láidejí.", meaning: "Chỉ cần mọi người phối hợp thì vẫn kịp." }
    ],
    vocabulary: [
      v(17,"shengyi","生意","shēngyi","kinh doanh, việc buôn bán","danh từ","他们的生意很好。","Tāmen de shēngyi hěn hǎo.","Việc kinh doanh của họ rất tốt."),
      v(17,"tan","谈","tán","bàn bạc, đàm phán","động từ","我们正在谈合同。","Wǒmen zhèngzài tán hétong.","Chúng tôi đang bàn về hợp đồng."),
      v(17,"renwu","任务","rènwu","nhiệm vụ","danh từ","这个任务今天要完成。","Zhège rènwu jīntiān yào wánchéng.","Nhiệm vụ này cần hoàn thành hôm nay."),
      v(17,"kunnan","困难","kùnnan","khó khăn","danh từ / tính từ","工作中遇到困难很正常。","Gōngzuò zhōng yùdào kùnnan hěn zhèngcháng.","Gặp khó khăn trong công việc là bình thường."),
      v(17,"jingran","竟然","jìngrán","không ngờ lại","phó từ","他竟然一个人完成了任务。","Tā jìngrán yí ge rén wánchéng le rènwu.","Không ngờ anh ấy hoàn thành nhiệm vụ một mình."),
      v(17,"jinguang","尽管","jǐnguǎn","dù cho, mặc dù","liên từ","尽管很忙，她还是来了。","Jǐnguǎn hěn máng, tā háishi lái le.","Dù rất bận, cô ấy vẫn đến."),
      v(17,"fuzha","复杂","fùzá","phức tạp","tính từ","这个问题不太复杂。","Zhège wèntí bú tài fùzá.","Vấn đề này không phức tạp lắm."),
      v(17,"jiangjin","奖金","jiǎngjīn","tiền thưởng","danh từ","公司给了他一笔奖金。","Gōngsī gěi le tā yì bǐ jiǎngjīn.","Công ty thưởng cho anh ấy một khoản tiền."),
      v(17,"laibuji","来不及","lái bu jí","không kịp","động từ","快走吧，我们来不及了。","Kuài zǒu ba, wǒmen lái bu jí le.","Đi nhanh thôi, chúng ta không kịp nữa.")
    ],
    grammar: [
      g("17.1 Bất ngờ với 竟然","竟然 + động từ / tính từ","竟然 nhấn mạnh kết quả khác với điều người nói dự đoán.","他竟然这么快就谈成了。","Tā jìngrán zhème kuài jiù tánchéng le.","Không ngờ anh ấy đàm phán xong nhanh như vậy."),
      g("17.2 Dù… nhưng… với 尽管…但是…","尽管 A，但是 B","尽管 nêu tình huống nhượng bộ; 但是 giới thiệu điều vẫn xảy ra.","尽管过程很难，但是大家没有放弃。","Jǐnguǎn guòchéng hěn nán, dànshì dàjiā méiyǒu fàngqì.","Dù quá trình khó khăn nhưng mọi người không bỏ cuộc."),
      g("17.3 Chỉ cần… thì…","只要 A，就 B","只要 nêu điều kiện đủ; 就 nêu kết quả khi điều kiện ấy được đáp ứng.","只要按时准备，就来得及。","Zhǐyào ànshí zhǔnbèi, jiù láidejí.","Chỉ cần chuẩn bị đúng giờ thì sẽ kịp."),
      g("17.4 Không kịp với 来不及","来不及 + động từ / cụm hành động","来不及 diễn tả không còn đủ thời gian để làm một việc.","快走吧，我们来不及了。","Kuài zǒu ba, wǒmen lái bu jí le.","Đi nhanh thôi, chúng ta không kịp nữa.")
    ],
    questions: [
      q(17,"business","他们的 ___终于谈成了。","Tāmen de ___ zhōngyú tánchéng le.",["生意","态度","树叶"],"生意","生意 nói về việc kinh doanh được đàm phán."),
      q(17,"unexpected","他 ___一个人完成了这么多工作。","Tā ___ yí ge rén wánchéng le zhème duō gōngzuò.",["竟然","尽管","任务"],"竟然","竟然 biểu thị kết quả bất ngờ."),
      q(17,"although","___很困难，但是我们没有放弃。","___ hěn kùnnan, dànshì wǒmen méiyǒu fàngqì.",["尽管","只要","来不及"],"尽管","尽管 mở vế nhượng bộ, thường đi với 但是 ở vế sau."),
      q(17,"as-long-as","___大家一起努力，就能完成任务。","___ dàjiā yìqǐ nǔlì, jiù néng wánchéng rènwu.",["只要","竟然","奖金"],"只要","只要…就… diễn tả điều kiện và kết quả."),
      q(17,"not-in-time","快一点儿，不然我们就 ___了。","Kuài yìdiǎnr, bùrán wǒmen jiù ___ le.",["来不及","复杂","谈成"],"来不及","来不及 nói rằng không còn đủ thời gian để kịp làm việc.")
    ]
  },
  {
    // Rendered title/running headers place L18–20 at 157–166, 167–175, 176–184; the TOC is one page early for these spans.
    id: "emotional-chinese-2-18", bookId: "volume-2", bookNumber: 18, number: 43,
    title: "Bố, con muốn đổi công việc", titleChinese: "爸，我想换工作", topic: "Đổi việc và thích nghi",
    theoryPageRange: "157–166", workbookPageRange: "71–74",
    objectives: ["Nói về lý do muốn đổi việc.", "Dùng 过来 trong một số bổ ngữ để diễn tả khả năng hoặc sự hồi phục.", "Diễn đạt lựa chọn và kết luận bằng 还是, 与 và 反正."],
    dialogue: [
      { speaker: "A", hanzi: "爸，我想换工作。", pinyin: "Bà, wǒ xiǎng huàn gōngzuò.", meaning: "Bố, con muốn đổi công việc." },
      { speaker: "B", hanzi: "现在的工作为什么不合适？", pinyin: "Xiànzài de gōngzuò wèishénme bù héshì?", meaning: "Sao công việc hiện tại không phù hợp?" },
      { speaker: "A", hanzi: "我还没有完全适应，收入也不高。", pinyin: "Wǒ hái méiyǒu wánquán shìyìng, shōurù yě bù gāo.", meaning: "Con vẫn chưa thích nghi hoàn toàn, thu nhập cũng không cao." },
      { speaker: "B", hanzi: "反正你要先想清楚，再决定。", pinyin: "Fǎnzhèng nǐ yào xiān xiǎng qīngchu, zài juédìng.", meaning: "Dù sao con cũng nên suy nghĩ cho rõ rồi hãy quyết định." }
    ],
    vocabulary: [
      v(18,"huan","换","huàn","đổi, thay","động từ","她想换一份新工作。","Tā xiǎng huàn yí fèn xīn gōngzuò.","Cô ấy muốn đổi sang một công việc mới."),
      v(18,"shouru","收入","shōurù","thu nhập","danh từ","他的收入不太稳定。","Tā de shōurù bú tài wěndìng.","Thu nhập của anh ấy không ổn định lắm."),
      v(18,"shiying","适应","shìyìng","thích nghi","động từ","我慢慢适应了新环境。","Wǒ mànmàn shìyìng le xīn huánjìng.","Tôi dần thích nghi với môi trường mới."),
      v(18,"wanquan","完全","wánquán","hoàn toàn","phó từ","他完全明白我的意思。","Tā wánquán míngbai wǒ de yìsi.","Anh ấy hoàn toàn hiểu ý tôi."),
      v(18,"gongzi","工资","gōngzī","tiền lương","danh từ","这份工作的工资不高。","Zhè fèn gōngzuò de gōngzī bù gāo.","Lương của công việc này không cao."),
      v(18,"jingyan","经验","jīngyàn","kinh nghiệm","danh từ","她有很多工作经验。","Tā yǒu hěn duō gōngzuò jīngyàn.","Cô ấy có nhiều kinh nghiệm làm việc."),
      v(18,"zeren","责任","zérèn","trách nhiệm","danh từ","每个人都有自己的责任。","Měi ge rén dōu yǒu zìjǐ de zérèn.","Mỗi người đều có trách nhiệm của mình."),
      v(18,"jingzheng","竞争","jìngzhēng","cạnh tranh","động từ / danh từ","这个行业的竞争很大。","Zhège hángyè de jìngzhēng hěn dà.","Ngành này cạnh tranh rất cao."),
      v(18,"fanzheng","反正","fǎnzhèng","dù sao thì","phó từ","反正我们还有时间。","Fǎnzhèng wǒmen hái yǒu shíjiān.","Dù sao chúng ta vẫn còn thời gian.")
    ],
    grammar: [
      g("18.1 Bổ ngữ 过来","Động từ + 过来 / 不过来","过来 có thể tạo bổ ngữ chỉ hướng hoặc khả năng xử lý được hành động; 不过来 biểu thị không kham xuể.","这几天工作太多，我忙不过来。","Zhè jǐ tiān gōngzuò tài duō, wǒ máng bu guòlái.","Mấy hôm nay công việc nhiều quá, tôi làm không xuể."),
      g("18.2 Nối các danh từ với 与","A 与 B","与 nối các đối tượng trong văn phong trang trọng hơn 和.","收入与经验都很重要。","Shōurù yǔ jīngyàn dōu hěn zhòngyào.","Thu nhập và kinh nghiệm đều quan trọng."),
      g("18.3 Đưa ra lựa chọn với 还是","A 还是 B？","Trong câu hỏi lựa chọn, 还是 nối hai khả năng để hỏi người nghe chọn phương án nào.","你想留在这儿还是换工作？","Nǐ xiǎng liú zài zhèr háishi huàn gōngzuò?","Bạn muốn ở lại đây hay đổi việc?"),
      g("18.4 Nói kết luận với 反正","反正 + câu","反正 dẫn vào điều người nói xem là kết luận hoặc sự việc không làm thay đổi quyết định.","反正我已经决定了。","Fǎnzhèng wǒ yǐjīng juédìng le.","Dù sao thì tôi cũng quyết định rồi.")
    ],
    questions: [
      q(18,"change","我想 ___工作。","Wǒ xiǎng ___ gōngzuò.",["换","生意","意见"],"换","换工作 nghĩa là đổi công việc."),
      q(18,"adapt","她很快 ___了新的生活。","Tā hěn kuài ___ le xīn de shēnghuó.",["适应","谈成","通知"],"适应","适应 dùng với môi trường hoặc tình huống mới."),
      q(18,"income","他每个月的 ___不太高。","Tā měi ge yuè de ___ bú tài gāo.",["收入","责任","态度"],"收入","收入 nghĩa là khoản thu nhập."),
      q(18,"and","工作 ___生活都需要安排好。","Gōngzuò ___ shēnghuó dōu xūyào ānpái hǎo.",["与","反正","过来"],"与","与 nối hai danh từ: công việc và cuộc sống."),
      q(18,"anyway","___我们先把问题说清楚。","___ wǒmen xiān bǎ wèntí shuō qīngchu.",["反正","完全","收入"],"反正","反正 mở đầu nhận định mang nghĩa “dù sao thì”.")
    ]
  },
  {
    id: "emotional-chinese-2-19", bookId: "volume-2", bookNumber: 19, number: 44,
    title: "Tiết kiệm khoản nhỏ lại là lãng phí món to", titleChinese: "节约小钱，却是浪费大钱", topic: "Mua sắm và cân nhắc chi phí",
    theoryPageRange: "167–175", workbookPageRange: "75–78",
    objectives: ["Cân nhắc giá cả và chất lượng khi mua đồ.", "Đưa ra nhận định với 从……来看 và 是否.", "Nối hai ý tương phản bằng 却."],
    dialogue: [
      { speaker: "A", hanzi: "这个沙发便宜吗？", pinyin: "Zhège shāfā piányi ma?", meaning: "Chiếc sofa này có rẻ không?" },
      { speaker: "B", hanzi: "从质量来看，它很值得买。", pinyin: "Cóng zhìliàng lái kàn, tā hěn zhídé mǎi.", meaning: "Xét về chất lượng thì nó rất đáng mua." },
      { speaker: "A", hanzi: "网上买是否更方便？", pinyin: "Wǎngshàng mǎi shìfǒu gèng fāngbiàn?", meaning: "Mua trên mạng có tiện hơn không?" },
      { speaker: "B", hanzi: "方便是方便，却要先看看卖家的评价。", pinyin: "Fāngbiàn shì fāngbiàn, què yào xiān kànkan màijiā de píngjià.", meaning: "Tiện thì có tiện, nhưng cần xem đánh giá của người bán trước." }
    ],
    vocabulary: [
      v(19,"jieyue","节约","jiéyuē","tiết kiệm","động từ","我们应该节约用水。","Wǒmen yīnggāi jiéyuē yòngshuǐ.","Chúng ta nên tiết kiệm nước."),
      v(19,"langfei","浪费","làngfèi","lãng phí","động từ","不要浪费时间。","Bú yào làngfèi shíjiān.","Đừng lãng phí thời gian."),
      v(19,"fangmian","方面","fāngmiàn","phương diện","danh từ","我们要从几个方面考虑。","Wǒmen yào cóng jǐ ge fāngmiàn kǎolǜ.","Chúng ta cần suy xét từ vài phương diện."),
      v(19,"zhiliang","质量","zhìliàng","chất lượng","danh từ","这双鞋的质量很好。","Zhè shuāng xié de zhìliàng hěn hǎo.","Đôi giày này có chất lượng tốt."),
      v(19,"zhide","值得","zhídé","đáng","động từ","这本书值得一看。","Zhè běn shū zhídé yí kàn.","Quyển sách này đáng đọc."),
      v(19,"lingwai","另外","lìngwài","ngoài ra","liên từ / phó từ","另外，我们还要检查价格。","Lìngwài, wǒmen hái yào jiǎnchá jiàgé.","Ngoài ra, chúng ta còn phải kiểm tra giá."),
      v(19,"fuzhe","负责","fùzé","phụ trách","động từ","他负责修理电脑。","Tā fùzé xiūlǐ diànnǎo.","Anh ấy phụ trách sửa máy tính."),
      v(19,"xiuli","修理","xiūlǐ","sửa chữa","động từ","这家店可以修理自行车。","Zhè jiā diàn kěyǐ xiūlǐ zìxíngchē.","Cửa hàng này có thể sửa xe đạp."),
      v(19,"shifou","是否","shìfǒu","có… hay không","đại từ nghi vấn","请问是否需要发票？","Qǐngwèn shìfǒu xūyào fāpiào?","Xin hỏi có cần hóa đơn không?")
    ],
    grammar: [
      g("19.1 Nhìn từ… với 从……来看","从 + phương diện + 来看","Cụm này nêu góc độ dùng để đưa ra đánh giá.","从价格来看，这个手机不贵。","Cóng jiàgé lái kàn, zhège shǒujī bú guì.","Xét về giá thì chiếc điện thoại này không đắt."),
      g("19.2 Nêu thêm ý với 此外","此外 + câu","此外 đưa thêm một thông tin hoặc ý kiến bên cạnh điều vừa nói.","这家店很近，此外，服务也很好。","Zhè jiā diàn hěn jìn, cǐwài, fúwù yě hěn hǎo.","Cửa hàng này gần, ngoài ra dịch vụ cũng tốt."),
      g("19.3 Hỏi có hay không với 是否","是否 + vị ngữ","是否 dùng trong câu hỏi hoặc câu gián tiếp với nghĩa “có… hay không”.","我不知道这把椅子是否舒服。","Wǒ bù zhīdào zhè bǎ yǐzi shìfǒu shūfu.","Tôi không biết chiếc ghế này có thoải mái hay không."),
      g("19.4 Nối ý tương phản với 却","Chủ ngữ + 却 + vị ngữ","却 nêu điều trái với điều vừa nói; thường đứng trước vị ngữ của vế sau.","这件衣服不贵，质量却很好。","Zhè jiàn yīfu bú guì, zhìliàng què hěn hǎo.","Bộ quần áo này không đắt, nhưng chất lượng lại rất tốt.")
    ],
    questions: [
      q(19,"quality","从 ___来看，这台电脑值得买。","Cóng ___ lái kàn, zhè tái diànnǎo zhídé mǎi.",["质量","修理","浪费"],"质量","质量 là phương diện thường dùng để cân nhắc món hàng."),
      q(19,"worth","这本书很 ___一看。","Zhè běn shū hěn ___ yí kàn.",["值得","却","另外"],"值得","值得 đứng trước động từ để nói việc đó đáng làm."),
      q(19,"whether","我不知道他 ___来不来。","Wǒ bù zhīdào tā ___ lái bu lái.",["是否","质量","节约"],"是否","是否 nêu lựa chọn có xảy ra hay không."),
      q(19,"yet","这件衣服不贵，___质量很好。","Zhè jiàn yīfu bú guì, ___ zhìliàng hěn hǎo.",["却","负责","是否"],"却","却 nối ý tương phản với điều vừa nêu."),
      q(19,"additionally","___，我们可以看看别的商店。","___, wǒmen kěyǐ kànkan bié de shāngdiàn.",["另外","值得","修理"],"另外","另外 dùng để thêm một đề xuất.")
    ]
  },
  {
    id: "emotional-chinese-2-20", bookId: "volume-2", bookNumber: 20, number: 45,
    title: "Bận đến đâu cũng giữ thói quen đọc sách", titleChinese: "工作再忙也要坚持阅读习惯", topic: "Đọc sách và quản lý thời gian",
    theoryPageRange: "176–184", workbookPageRange: "79–82",
    objectives: ["Nói về sở thích đọc và loại sách yêu thích.", "Dùng 无论…都… để diễn đạt điều không đổi theo hoàn cảnh.", "Nhấn mạnh cả trường hợp ít được dự đoán bằng 连……也……."],
    dialogue: [
      { speaker: "A", hanzi: "你工作这么忙，还坚持看书吗？", pinyin: "Nǐ gōngzuò zhème máng, hái jiānchí kànshū ma?", meaning: "Bạn bận như vậy mà vẫn kiên trì đọc sách à?" },
      { speaker: "B", hanzi: "无论多忙，我每天都读一会儿。", pinyin: "Wúlùn duō máng, wǒ měitiān dōu dú yíhuìr.", meaning: "Dù bận đến đâu, mỗi ngày tôi cũng đọc một lúc." },
      { speaker: "A", hanzi: "你喜欢看什么书？", pinyin: "Nǐ xǐhuan kàn shénme shū?", meaning: "Bạn thích đọc sách gì?" },
      { speaker: "B", hanzi: "法律和历史书都喜欢，除此以外也看小说。", pinyin: "Fǎlǜ hé lìshǐ shū dōu xǐhuan, chú cǐ yǐwài yě kàn xiǎoshuō.", meaning: "Tôi thích cả sách luật và lịch sử; ngoài ra cũng đọc tiểu thuyết." }
    ],
    vocabulary: [
      v(20,"yuedu","阅读","yuèdú","đọc","động từ / danh từ","阅读能增加知识。","Yuèdú néng zēngjiā zhīshi.","Đọc sách có thể làm tăng kiến thức."),
      v(20,"jianchi","坚持","jiānchí","kiên trì","động từ","她坚持每天读书。","Tā jiānchí měitiān dúshū.","Cô ấy kiên trì đọc sách mỗi ngày."),
      v(20,"wulun","无论","wúlùn","bất luận, dù","liên từ","无论多忙，他都来。","Wúlùn duō máng, tā dōu lái.","Dù bận đến đâu anh ấy cũng đến."),
      v(20,"chuci","除此以外","chú cǐ yǐwài","ngoài điều này ra","cụm liên từ","除此以外，我还喜欢看电影。","Chú cǐ yǐwài, wǒ hái xǐhuan kàn diànyǐng.","Ngoài ra, tôi còn thích xem phim."),
      v(20,"falv","法律","fǎlǜ","pháp luật","danh từ","他对法律很感兴趣。","Tā duì fǎlǜ hěn gǎn xìngqù.","Anh ấy rất hứng thú với pháp luật."),
      v(20,"zhuming","著名","zhùmíng","nổi tiếng","tính từ","这是一本著名的小说。","Zhè shì yì běn zhùmíng de xiǎoshuō.","Đây là một cuốn tiểu thuyết nổi tiếng."),
      v(20,"xiaoshuo","小说","xiǎoshuō","tiểu thuyết","danh từ","她在看一本小说。","Tā zài kàn yì běn xiǎoshuō.","Cô ấy đang đọc một cuốn tiểu thuyết."),
      v(20,"zhishi","知识","zhīshi","kiến thức","danh từ","读书能学到很多知识。","Dúshū néng xuédào hěn duō zhīshi.","Đọc sách giúp học được nhiều kiến thức."),
      v(20,"fangsong","放松","fàngsōng","thư giãn","động từ / tính từ","听音乐可以放松。","Tīng yīnyuè kěyǐ fàngsōng.","Nghe nhạc có thể giúp thư giãn.")
    ],
    grammar: [
      g("20.1 Dù… vẫn… với 无论…都…","无论 A，都 B","无论 mở đầu các khả năng; 都 nêu kết quả vẫn đúng trong mọi trường hợp.","无论多忙，我都要读书。","Wúlùn duō máng, wǒ dōu yào dúshū.","Dù bận đến đâu tôi vẫn sẽ đọc sách."),
      g("20.2 Ngoài ra với 除此以外","除此以外，……","除此以外 bổ sung một việc hoặc thông tin ngoài điều vừa nêu.","我喜欢历史，除此以外也喜欢文学。","Wǒ xǐhuan lìshǐ, chú cǐ yǐwài yě xǐhuan wénxué.","Tôi thích lịch sử, ngoài ra cũng thích văn học."),
      g("20.3 Nhấn mạnh với 连……也……","连 + thành phần được nhấn mạnh + 也 / 都 + vị ngữ","连 đưa ra trường hợp đáng chú ý; 也 hoặc 都 nối với điều vẫn đúng ở trường hợp đó.","他连休息时间也坚持阅读。","Tā lián xiūxi shíjiān yě jiānchí yuèdú.","Anh ấy thậm chí còn kiên trì đọc trong giờ nghỉ." )
    ],
    questions: [
      q(20,"reading","他每天都坚持 ___。","Tā měitiān dōu jiānchí ___.",["阅读","市场","广告"],"阅读","阅读 là đọc; cụm 阅读习惯 chỉ thói quen đọc."),
      q(20,"regardless","___工作多忙，我都要运动。","___ gōngzuò duō máng, wǒ dōu yào yùndòng.",["无论","除此以外","甚至"],"无论","无论…都… diễn tả điều đúng trong mọi hoàn cảnh."),
      q(20,"besides","我喜欢看历史书，___也喜欢小说。","Wǒ xǐhuan kàn lìshǐ shū, ___ yě xǐhuan xiǎoshuō.",["除此以外","无论","确实"],"除此以外","除此以外 bổ sung một sở thích khác."),
      q(20,"novel","这本 ___写得很有意思。","Zhè běn ___ xiě de hěn yǒu yìsi.",["小说","法律","知识"],"小说","小说 là tiểu thuyết, có thể dùng lượng từ 本."),
      q(20,"even","他 ___休息时间 ___坚持阅读。","Tā ___ xiūxi shíjiān ___ jiānchí yuèdú.",["连……也……","无论……都……","不仅……而且……"],"连……也……","连……也…… nhấn mạnh rằng ngay cả giờ nghỉ anh ấy vẫn đọc sách.")
    ]
  },
  {
    id: "emotional-chinese-2-21", bookId: "volume-2", bookNumber: 21, number: 46,
    title: "Bạn đang xem phim của thần tượng à?", titleChinese: "你在看偶像的电视剧吧？", topic: "Thần tượng và lựa chọn nghề nghiệp",
    theoryPageRange: "185–193", workbookPageRange: "83–86",
    objectives: ["Hỏi và nói về diễn viên, thần tượng yêu thích.", "Diễn đạt điều bắt buộc phải làm bằng 不得不.", "Nói về mục đích và tỷ lệ phần trăm đơn giản."],
    dialogue: [
      { speaker: "A", hanzi: "你在看偶像的电视剧吧？", pinyin: "Nǐ zài kàn ǒuxiàng de diànshìjù ba?", meaning: "Bạn đang xem phim truyền hình của thần tượng à?" },
      { speaker: "B", hanzi: "对，她是我最喜欢的演员。", pinyin: "Duì, tā shì wǒ zuì xǐhuan de yǎnyuán.", meaning: "Đúng, cô ấy là diễn viên mình thích nhất." },
      { speaker: "A", hanzi: "她为了演好这个角色，一定很努力吧。", pinyin: "Tā wèile yǎn hǎo zhège juésè, yídìng hěn nǔlì ba.", meaning: "Để diễn tốt vai này, chắc cô ấy đã rất cố gắng." },
      { speaker: "B", hanzi: "是啊，她不得不每天练习。", pinyin: "Shì a, tā bùdébù měitiān liànxí.", meaning: "Ừ, cô ấy buộc phải luyện tập mỗi ngày." }
    ],
    vocabulary: [
      v(21,"ouxiang","偶像","ǒuxiàng","thần tượng","danh từ","很多人喜欢这个偶像。","Hěn duō rén xǐhuan zhège ǒuxiàng.","Nhiều người thích thần tượng này."),
      v(21,"dianshiju","电视剧","diànshìjù","phim truyền hình","danh từ","我晚上看电视剧。","Wǒ wǎnshang kàn diànshìjù.","Buổi tối tôi xem phim truyền hình."),
      v(21,"yanyuan","演员","yǎnyuán","diễn viên","danh từ","她想成为一名演员。","Tā xiǎng chéngwéi yì míng yǎnyuán.","Cô ấy muốn trở thành diễn viên."),
      v(21,"yishu","艺术","yìshù","nghệ thuật","danh từ","他对艺术很感兴趣。","Tā duì yìshù hěn gǎn xìngqù.","Anh ấy rất hứng thú với nghệ thuật."),
      v(21,"fangqi","放弃","fàngqì","từ bỏ","động từ","她没有放弃自己的理想。","Tā méiyǒu fàngqì zìjǐ de lǐxiǎng.","Cô ấy không từ bỏ lý tưởng của mình."),
      v(21,"biaoyan","表演","biǎoyǎn","biểu diễn","động từ / danh từ","他们晚上有表演。","Tāmen wǎnshang yǒu biǎoyǎn.","Tối nay họ có buổi biểu diễn."),
      v(21,"fensi","粉丝","fěnsī","người hâm mộ","danh từ","她有很多年轻粉丝。","Tā yǒu hěn duō niánqīng fěnsī.","Cô ấy có nhiều người hâm mộ trẻ."),
      v(21,"xianmu","羡慕","xiànmù","ngưỡng mộ","động từ","我很羡慕他的勇气。","Wǒ hěn xiànmù tā de yǒngqì.","Tôi rất ngưỡng mộ sự can đảm của anh ấy."),
      v(21,"queshi","确实","quèshí","quả thực","phó từ / tính từ","她确实很努力。","Tā quèshí hěn nǔlì.","Cô ấy quả thực rất chăm chỉ.")
    ],
    grammar: [
      g("21.1 Buộc phải với 不得不","不得不 + động từ","不得不 diễn tả việc phải làm do hoàn cảnh hoặc yêu cầu.","为了准备演出，她不得不早点儿睡。","Wèile zhǔnbèi yǎnchū, tā bùdébù zǎodiǎnr shuì.","Để chuẩn bị biểu diễn, cô ấy buộc phải ngủ sớm."),
      g("21.2 Vì… mà… với 为……而……","为 + mục đích + 而 + hành động","Cấu trúc này liên kết mục đích với hành động được thực hiện vì mục đích đó.","他为理想而努力。","Tā wèi lǐxiǎng ér nǔlì.","Anh ấy nỗ lực vì lý tưởng."),
      g("21.3 Diễn đạt tỷ lệ phần trăm","百分之 + số","Trong tiếng Trung, 百分之 đứng trước con số phần trăm.","百分之八十的学生喜欢这部电视剧。","Bǎifēnzhī bāshí de xuésheng xǐhuan zhè bù diànshìjù.","Tám mươi phần trăm học sinh thích bộ phim này."),
      g("21.4 Khẳng định với 确实","确实 + vị ngữ","确实 nhấn mạnh rằng thông tin hoặc nhận xét là đúng với thực tế.","她确实很努力。","Tā quèshí hěn nǔlì.","Cô ấy quả thực rất chăm chỉ.")
    ],
    questions: [
      q(21,"actor","她是一位很有名的 ___。","Tā shì yí wèi hěn yǒumíng de ___.",["演员","父母","纸"],"演员","演员 là người diễn xuất trong phim hoặc sân khấu."),
      q(21,"must","为了准时到，他 ___坐早班车。","Wèile zhǔnshí dào, tā ___ zuò zǎobānchē.",["不得不","确实","羡慕"],"不得不","不得不 diễn tả việc bắt buộc phải làm."),
      q(21,"for","她 ___自己的理想 ___努力。","Tā ___ zìjǐ de lǐxiǎng ___ nǔlì.",["为……而……","不但……而且……","虽然……但是……"],"为……而……","为……而…… nối mục đích với hành động."),
      q(21,"percent","百分之 ___的学生喜欢看电影。","Bǎifēnzhī ___ de xuésheng xǐhuan kàn diànyǐng.",["六十","十六","六十个"],"六十","Cách nói phần trăm đặt 百分之 trước con số, không đảo thành 十六分之."),
      q(21,"indeed","这位演员 ___很受欢迎。","Zhè wèi yǎnyuán ___ hěn shòu huānyíng.",["确实","偶像","不得不"],"确实","确实 khẳng định điều được nói là thực sự đúng.")
    ]
  },
  {
    id: "emotional-chinese-2-22", bookId: "volume-2", bookNumber: 22, number: 47,
    title: "Thực ra dạy con rất đơn giản", titleChinese: "其实教育孩子很简单", topic: "Nuôi dạy con và thói quen học tập",
    theoryPageRange: "194–201", workbookPageRange: "87–90",
    objectives: ["Nói về việc khuyến khích và dạy trẻ.", "So sánh hai cách làm bằng 不如.", "Dùng 按照 để nói làm theo hướng dẫn hoặc kế hoạch."],
    dialogue: [
      { speaker: "A", hanzi: "孩子不喜欢看书，怎么办？", pinyin: "Háizi bù xǐhuan kànshū, zěnme bàn?", meaning: "Con không thích đọc sách, phải làm sao?" },
      { speaker: "B", hanzi: "平时多陪他读书，及时表扬他。", pinyin: "Píngshí duō péi tā dúshū, jíshí biǎoyáng tā.", meaning: "Ngày thường hãy đọc cùng con và khen con kịp thời." },
      { speaker: "A", hanzi: "一直批评不如慢慢鼓励他。", pinyin: "Yìzhí pīpíng bùrú mànmàn gǔlì tā.", meaning: "Cứ phê bình mãi thì không bằng từ từ động viên con." },
      { speaker: "B", hanzi: "对，按照孩子的年龄选择书更好。", pinyin: "Duì, ànzhào háizi de niánlíng xuǎnzé shū gèng hǎo.", meaning: "Đúng, chọn sách theo độ tuổi của con thì tốt hơn." }
    ],
    vocabulary: [
      v(22,"jiaoyu","教育","jiàoyù","giáo dục, dạy dỗ","động từ / danh từ","教育孩子需要耐心。","Jiàoyù háizi xūyào nàixīn.","Dạy con cần sự kiên nhẫn."),
      v(22,"haizi","孩子","háizi","đứa trẻ, con","danh từ","孩子喜欢听故事。","Háizi xǐhuan tīng gùshi.","Trẻ con thích nghe chuyện."),
      v(22,"kanfa","看法","kànfǎ","nhận định, cách nhìn","danh từ","你对这件事有什么看法？","Nǐ duì zhè jiàn shì yǒu shénme kànfǎ?","Bạn có nhận định gì về việc này?"),
      v(22,"biaoyang","表扬","biǎoyáng","khen ngợi","động từ","老师表扬了认真学习的学生。","Lǎoshī biǎoyáng le rènzhēn xuéxí de xuésheng.","Giáo viên khen những học sinh học chăm chỉ."),
      v(22,"pingshi","平时","píngshí","ngày thường","danh từ chỉ thời gian","我平时陪孩子看书。","Wǒ píngshí péi háizi kànshū.","Ngày thường tôi đọc sách cùng con."),
      v(22,"yangcheng","养成","yǎngchéng","hình thành (thói quen)","động từ","要帮助孩子养成好习惯。","Yào bāngzhù háizi yǎngchéng hǎo xíguàn.","Cần giúp trẻ hình thành thói quen tốt."),
      v(22,"buru","不如","bùrú","không bằng, chi bằng","động từ","批评不如耐心地讲道理。","Pīpíng bùrú nàixīn de jiǎng dàoli.","Phê bình không bằng kiên nhẫn giảng giải."),
      v(22,"anzhao","按照","ànzhào","theo, căn cứ theo","giới từ","请按照说明做。","Qǐng ànzhào shuōmíng zuò.","Hãy làm theo hướng dẫn."),
      v(22,"nianling","年龄","niánlíng","độ tuổi","danh từ","这本书适合孩子的年龄。","Zhè běn shū shìhé háizi de niánlíng.","Quyển sách này phù hợp với độ tuổi của trẻ.")
    ],
    grammar: [
      g("22.1 So sánh lựa chọn với 不如","A 不如 B","不如 so sánh hai lựa chọn và cho biết A không bằng hoặc không tốt bằng B.","批评不如鼓励。","Pīpíng bùrú gǔlì.","Phê bình không bằng động viên."),
      g("22.2 Nêu ví dụ tương tự với 什么的","danh từ / cụm danh từ + 什么的","什么的 đặt sau danh sách để chỉ các thứ tương tự mà không liệt kê hết.","周末可以看书、画画什么的。","Zhōumò kěyǐ kànshū, huàhuà shénmede.","Cuối tuần có thể đọc sách, vẽ tranh các thứ."),
      g("22.3 Làm theo với 按照","按照 + hướng dẫn / kế hoạch + động từ","按照 nêu quy tắc, hướng dẫn hoặc căn cứ để thực hiện hành động.","请按照老师的要求完成作业。","Qǐng ànzhào lǎoshī de yāoqiú wánchéng zuòyè.","Hãy hoàn thành bài tập theo yêu cầu của giáo viên.")
    ],
    questions: [
      q(22,"education","其实 ___孩子很简单。","Qíshí ___ háizi hěn jiǎndān.",["教育","年龄","按照"],"教育","教育孩子 nghĩa là dạy dỗ con trẻ."),
      q(22,"praise","孩子做得好，老师应该及时 ___他。","Háizi zuò de hǎo, lǎoshī yīnggāi jíshí ___ tā.",["表扬","年龄","不如"],"表扬","表扬 nghĩa là khen ngợi."),
      q(22,"comparison","一直批评 ___多鼓励。","Yìzhí pīpíng ___ duō gǔlì.",["不如","按照","什么的"],"不如","不如 so sánh hai lựa chọn; ở đây động viên được xem tốt hơn."),
      q(22,"according","请 ___这个方法陪孩子学习。","Qǐng ___ zhège fāngfǎ péi háizi xuéxí.",["按照","平时","有趣"],"按照","按照 đứng trước căn cứ hoặc phương pháp được làm theo."),
      q(22,"habit","父母要帮助孩子 ___好习惯。","Fùmǔ yào bāngzhù háizi ___ hǎo xíguàn.",["养成","表扬","看法"],"养成","养成 thường kết hợp với 习惯, nghĩa là hình thành thói quen.")
    ]
  },
  {
    id: "emotional-chinese-2-23", bookId: "volume-2", bookNumber: 23, number: 48,
    title: "Sự phát triển của Internet", titleChinese: "互联网的发展", topic: "Internet trong đời sống",
    theoryPageRange: "202–209", workbookPageRange: "91–94",
    objectives: ["Nêu thay đổi do Internet mang lại.", "Dùng 甚至 để đưa ra ví dụ ở mức độ cao hơn.", "Liên kết hai đặc điểm cùng đúng bằng 既……又……."],
    dialogue: [
      { speaker: "A", hanzi: "互联网的发展改变了生活。", pinyin: "Hùliánwǎng de fāzhǎn gǎibiàn le shēnghuó.", meaning: "Sự phát triển của Internet đã thay đổi cuộc sống." },
      { speaker: "B", hanzi: "现在买东西、看新闻都很方便。", pinyin: "Xiànzài mǎi dōngxi, kàn xīnwén dōu hěn fāngbiàn.", meaning: "Giờ mua đồ và xem tin tức đều rất tiện." },
      { speaker: "A", hanzi: "有些人甚至在网上学习新语言。", pinyin: "Yǒuxiē rén shènzhì zài wǎngshàng xuéxí xīn yǔyán.", meaning: "Một số người thậm chí còn học ngôn ngữ mới trên mạng." },
      { speaker: "B", hanzi: "网络既方便又能帮助大家交流。", pinyin: "Wǎngluò jì fāngbiàn yòu néng bāngzhù dàjiā jiāoliú.", meaning: "Internet vừa tiện lợi vừa giúp mọi người giao tiếp." }
    ],
    vocabulary: [
      v(23,"hulianwang","互联网","hùliánwǎng","Internet","danh từ","互联网让信息传播得更快。","Hùliánwǎng ràng xìnxī chuánbō de gèng kuài.","Internet giúp thông tin lan truyền nhanh hơn."),
      v(23,"fazhan","发展","fāzhǎn","phát triển; sự phát triển","động từ / danh từ","科技发展得很快。","Kējì fāzhǎn de hěn kuài.","Khoa học công nghệ phát triển rất nhanh."),
      v(23,"wangluo","网络","wǎngluò","mạng, mạng lưới","danh từ","网络给生活带来方便。","Wǎngluò gěi shēnghuó dàilái fāngbiàn.","Mạng đem lại sự tiện lợi cho cuộc sống."),
      v(23,"fangbian","方便","fāngbiàn","tiện lợi","tính từ","网上买东西很方便。","Wǎngshàng mǎi dōngxi hěn fāngbiàn.","Mua đồ trên mạng rất tiện."),
      v(23,"shi","使","shǐ","khiến, làm cho","động từ","互联网使交流更方便。","Hùliánwǎng shǐ jiāoliú gèng fāngbiàn.","Internet khiến việc giao tiếp tiện lợi hơn."),
      v(23,"fangshi","方式","fāngshì","phương thức","danh từ","我们可以换一种方式学习。","Wǒmen kěyǐ huàn yì zhǒng fāngshì xuéxí.","Chúng ta có thể đổi sang một phương thức học."),
      v(23,"fasheng","发生","fāshēng","xảy ra","động từ","网上发生了什么事？","Wǎngshàng fāshēng le shénme shì?","Trên mạng đã xảy ra chuyện gì?"),
      v(23,"ciyu","词语","cíyǔ","từ ngữ","danh từ","请解释这个词语。","Qǐng jiěshì zhège cíyǔ.","Hãy giải thích từ ngữ này."),
      v(23,"baohu","保护","bǎohù","bảo vệ","động từ","我们要保护个人信息。","Wǒmen yào bǎohù gèrén xìnxī.","Chúng ta cần bảo vệ thông tin cá nhân.")
    ],
    grammar: [
      g("23.1 Thậm chí với 甚至","甚至 + ý được nhấn mạnh","甚至 đưa ra điều bất ngờ hoặc ở mức độ cao hơn các ý vừa nêu.","他甚至用手机学汉语。","Tā shènzhì yòng shǒujī xué Hànyǔ.","Anh ấy thậm chí còn dùng điện thoại học tiếng Trung."),
      g("23.2 Câu kiêm ngữ với 使","A + 使 + người / vật + vị ngữ","使 nối chủ thể gây tác động với đối tượng và kết quả hoặc hành động của đối tượng đó.","互联网使交流更方便。","Hùliánwǎng shǐ jiāoliú gèng fāngbiàn.","Internet khiến việc giao tiếp tiện lợi hơn."),
      g("23.3 Vừa… vừa… với 既……又……","既 + tính chất 1，又 + tính chất 2","既……又…… nêu hai đặc điểm cùng đúng về một đối tượng.","这个网站既方便又安全。","Zhège wǎngzhàn jì fāngbiàn yòu ānquán.","Trang web này vừa tiện vừa an toàn.")
    ],
    questions: [
      q(23,"internet","___的发展改变了人们的生活。","___ de fāzhǎn gǎibiàn le rénmen de shēnghuó.",["互联网","方式","作者"],"互联网","互联网 là Internet, chủ đề của bài."),
      q(23,"even","她喜欢看新闻，___会自己写文章。","Tā xǐhuan kàn xīnwén, ___ huì zìjǐ xiě wénzhāng.",["甚至","既","发生"],"甚至","甚至 giới thiệu hành động đáng chú ý hơn điều vừa nêu."),
      q(23,"both","这个应用 ___方便 ___容易使用。","Zhège yìngyòng ___ fāngbiàn ___ róngyì shǐyòng.",["既……又……","虽然……但是……","不但……所以……"],"既……又……","既……又…… nối hai đặc điểm cùng đúng."),
      q(23,"make","新的技术 ___生活更方便。","Xīn de jìshù ___ shēnghuó gèng fāngbiàn.",["使","保护","作者"],"使","使 + đối tượng + tính từ diễn tả “khiến cho”."),
      q(23,"protect","上网时要注意 ___个人信息。","Shàngwǎng shí yào zhùyì ___ gèrén xìnxī.",["保护","发生","方式"],"保护","保护个人信息 là bảo vệ thông tin cá nhân.")
    ]
  },
  {
    id: "emotional-chinese-2-24", bookId: "volume-2", bookNumber: 24, number: 49,
    title: "Áp lực của xã hội hiện đại lớn quá", titleChinese: "现代社会的压力挺大的", topic: "Áp lực và đời sống hiện đại",
    theoryPageRange: "210–218", workbookPageRange: "95–98",
    objectives: ["Nói về áp lực trong xã hội và công việc.", "Đưa ví dụ cụ thể bằng 拿……来说 và 随着.", "Diễn đạt nguyên nhân và nhóm đối tượng bằng 由于 và 所有."],
    dialogue: [
      { speaker: "A", hanzi: "现代社会的压力挺大的。", pinyin: "Xiàndài shèhuì de yālì tǐng dà de.", meaning: "Áp lực của xã hội hiện đại khá lớn." },
      { speaker: "B", hanzi: "是啊，随着生活节奏变快，大家都很忙。", pinyin: "Shì a, suízhe shēnghuó jiézòu biàn kuài, dàjiā dōu hěn máng.", meaning: "Ừ, cùng với nhịp sống nhanh lên, mọi người đều bận." },
      { speaker: "A", hanzi: "拿我来说，工作和学习常常排在一起。", pinyin: "Ná wǒ lái shuō, gōngzuò hé xuéxí chángcháng pái zài yìqǐ.", meaning: "Lấy tôi làm ví dụ, công việc và học tập thường dồn cùng lúc." },
      { speaker: "B", hanzi: "由于压力太大，所有人都要记得休息。", pinyin: "Yóuyú yālì tài dà, suǒyǒu rén dōu yào jìde xiūxi.", meaning: "Vì áp lực quá lớn, mọi người đều cần nhớ nghỉ ngơi." }
    ],
    vocabulary: [
      v(24,"xiandai","现代","xiàndài","hiện đại","danh từ / tính từ","现代生活变化很快。","Xiàndài shēnghuó biànhuà hěn kuài.","Cuộc sống hiện đại thay đổi rất nhanh."),
      v(24,"yalI","压力","yālì","áp lực","danh từ","最近他的工作压力很大。","Zuìjìn tā de gōngzuò yālì hěn dà.","Gần đây áp lực công việc của anh ấy rất lớn."),
      v(24,"suizhe","随着","suízhe","cùng với","giới từ","随着天气变冷，天黑得更早。","Suízhe tiānqì biàn lěng, tiān hēi de gèng zǎo.","Cùng với thời tiết lạnh đi, trời tối sớm hơn."),
      v(24,"jishu","技术","jìshù","kỹ thuật, công nghệ","danh từ","新技术带来了变化。","Xīn jìshù dàilái le biànhuà.","Công nghệ mới đem lại thay đổi."),
      v(24,"qihou","气候","qìhòu","khí hậu","danh từ","这个地方的气候很好。","Zhège dìfang de qìhòu hěn hǎo.","Khí hậu nơi này rất tốt."),
      v(24,"wurang","污染","wūrǎn","ô nhiễm","động từ / danh từ","我们应该减少污染。","Wǒmen yīnggāi jiǎnshǎo wūrǎn.","Chúng ta nên giảm ô nhiễm."),
      v(24,"zhiyi","之一","zhī yī","một trong số","cụm từ","这是最重要的问题之一。","Zhè shì zuì zhòngyào de wèntí zhī yī.","Đây là một trong những vấn đề quan trọng nhất."),
      v(24,"shehui","社会","shèhuì","xã hội","danh từ","社会需要每个人的努力。","Shèhuì xūyào měi ge rén de nǔlì.","Xã hội cần nỗ lực của mỗi người."),
      v(24,"suoyou","所有","suǒyǒu","tất cả","định từ","所有学生都参加了活动。","Suǒyǒu xuésheng dōu cānjiā le huódòng.","Tất cả học sinh đều tham gia hoạt động.")
    ],
    grammar: [
      g("24.1 Cùng với… với 随着","随着 + danh từ / sự thay đổi, + kết quả","随着 nêu sự việc hoặc thay đổi đi cùng với kết quả ở vế sau.","随着城市发展，交通越来越方便。","Suízhe chéngshì fāzhǎn, jiāotōng yuèláiyuè fāngbiàn.","Cùng với sự phát triển của thành phố, giao thông ngày càng tiện lợi."),
      g("24.2 Lấy… làm ví dụ với 拿……来说","拿 + đối tượng + 来说，……","Cụm này đưa một đối tượng cụ thể ra để làm ví dụ minh họa.","拿我来说，我每天都坐地铁上班。","Ná wǒ lái shuō, wǒ měitiān dōu zuò dìtiě shàngbān.","Lấy tôi làm ví dụ, ngày nào tôi cũng đi tàu điện ngầm làm."),
      g("24.3 Một trong… với 之一","danh từ + 之一","之一 theo sau danh từ để chỉ một thành viên trong một nhóm.","运动是减轻压力的方法之一。","Yùndòng shì jiǎnqīng yālì de fāngfǎ zhī yī.","Vận động là một trong những cách giảm áp lực."),
      g("24.4 Nêu tác nhân hoặc đơn vị thực hiện với 由","由 + người / tổ chức + động từ","由 nêu người hoặc đơn vị đảm nhận hành động; thường dùng trong câu bị động hoặc thông báo.","这次活动由学生会组织。","Zhè cì huódòng yóu xuéshēnghuì zǔzhī.","Hoạt động lần này do hội sinh viên tổ chức."),
      g("24.5 Bao quát toàn bộ với 所有","所有 + danh từ (+ 都 + vị ngữ)","所有 đứng trước danh từ để chỉ toàn bộ thành viên hoặc sự vật trong phạm vi đó.","所有学生都参加了活动。","Suǒyǒu xuésheng dōu cānjiā le huódòng.","Tất cả học sinh đều tham gia hoạt động.")
    ],
    questions: [
      q(24,"pressure","现代社会的 ___挺大的。","Xiàndài shèhuì de ___ tǐng dà de.",["压力","巧克力","原因"],"压力","压力 là áp lực, được nêu trong tiêu đề bài."),
      q(24,"along-with","___技术的发展，生活变得方便了。","___ jìshù de fāzhǎn, shēnghuó biàn de fāngbiàn le.",["随着","所有","拿来说"],"随着","随着 nêu thay đổi đi cùng với kết quả."),
      q(24,"example","___我来说，休息很重要。","___ wǒ lái shuō, xiūxi hěn zhòngyào.",["拿","由于","之一"],"拿","拿……来说 dùng để nêu một ví dụ cụ thể."),
      q(24,"one-of","这是解决压力的办法 ___。","Zhè shì jiějué yālì de bànfǎ ___.",["之一","随着","所有"],"之一","之一 theo sau danh từ để nói một trong nhiều cách."),
      q(24,"because","___天气太热，我们决定在家休息。","___ tiānqì tài rè, wǒmen juédìng zài jiā xiūxi.",["由于","随着","所有"],"由于","由于 đưa ra nguyên nhân của quyết định.")
    ]
  },
  {
    id: "emotional-chinese-2-25", bookId: "volume-2", bookNumber: 25, number: 50,
    title: "Từ bỏ tất cả, rời xa thành phố", titleChinese: "放弃一切，离开城市", topic: "Rời thành phố và thay đổi lối sống",
    theoryPageRange: "219–226", workbookPageRange: "99–102",
    objectives: ["Trao đổi về quyết định rời thành phố.", "Dẫn kết luận từ điều đã biết bằng 既然…就….", "Miêu tả thay đổi và nhắc đến một phần của nhóm bằng 一天比一天 và 其中."],
    dialogue: [
      { speaker: "A", hanzi: "你真的要离开城市吗？", pinyin: "Nǐ zhēn de yào líkāi chéngshì ma?", meaning: "Bạn thật sự định rời thành phố à?" },
      { speaker: "B", hanzi: "既然这里压力太大，我就想换一种生活。", pinyin: "Jìrán zhèlǐ yālì tài dà, wǒ jiù xiǎng huàn yì zhǒng shēnghuó.", meaning: "Vì ở đây áp lực quá lớn nên tôi muốn đổi sang cách sống khác." },
      { speaker: "A", hanzi: "你不后悔吗？", pinyin: "Nǐ bù hòuhuǐ ma?", meaning: "Bạn không hối hận sao?" },
      { speaker: "B", hanzi: "不后悔，到了那儿，生活会一天比一天轻松。", pinyin: "Bù hòuhuǐ, dào le nàr, shēnghuó huì yì tiān bǐ yì tiān qīngsōng.", meaning: "Không hối hận; đến đó rồi, cuộc sống sẽ ngày càng thư thả." }
    ],
    vocabulary: [
      v(25,"fangqi","放弃","fàngqì","từ bỏ","động từ","他不想放弃自己的理想。","Tā bù xiǎng fàngqì zìjǐ de lǐxiǎng.","Anh ấy không muốn từ bỏ lý tưởng của mình."),
      v(25,"likai","离开","líkāi","rời khỏi","động từ","她明天离开这座城市。","Tā míngtiān líkāi zhè zuò chéngshì.","Ngày mai cô ấy rời thành phố này."),
      v(25,"chengshi","城市","chéngshì","thành phố","danh từ","这个城市很安静。","Zhège chéngshì hěn ānjìng.","Thành phố này rất yên tĩnh."),
      v(25,"qizhong","其中","qízhōng","trong đó","đại từ","我们有十个人，其中三个人住在城外。","Wǒmen yǒu shí ge rén, qízhōng sān ge rén zhù zài chéngwài.","Chúng tôi có mười người, trong đó ba người sống ngoài thành phố."),
      v(25,"rengran","仍然","réngrán","vẫn, vẫn còn","phó từ","虽然搬家了，他仍然在这里工作。","Suīrán bānjiā le, tā réngrán zài zhèlǐ gōngzuò.","Dù đã chuyển nhà, anh ấy vẫn làm việc ở đây."),
      v(25,"hanshou","难受","nánshòu","khó chịu","tính từ","离开朋友以后，她有点儿难受。","Líkāi péngyou yǐhòu, tā yǒudiǎnr nánshòu.","Sau khi rời xa bạn bè, cô ấy hơi buồn."),
      v(25,"heshi","合适","héshì","phù hợp","tính từ","这个时间对我很合适。","Zhège shíjiān duì wǒ hěn héshì.","Thời gian này rất phù hợp với tôi."),
      v(25,"houhui","后悔","hòuhuǐ","hối hận","động từ","他从来没有后悔过。","Tā cónglái méiyǒu hòuhuǐ guo.","Anh ấy chưa từng hối hận."),
      v(25,"yezi","叶子","yèzi","chiếc lá","danh từ","秋天的叶子变黄了。","Qiūtiān de yèzi biàn huáng le.","Lá cây mùa thu chuyển vàng."),
      v(25,"jiangluo","降落","jiàngluò","hạ xuống, hạ cánh","động từ","飞机安全降落了。","Fēijī ānquán jiàngluò le.","Máy bay đã hạ cánh an toàn.")
    ],
    grammar: [
      g("25.1 Đã… thì… với 既然…就…","既然 A，就 B","既然 nêu một tình huống đã được thừa nhận; 就 dẫn đến kết luận hoặc quyết định.","既然你已经决定了，就好好准备吧。","Jìrán nǐ yǐjīng juédìng le, jiù hǎohāo zhǔnbèi ba.","Đã quyết định rồi thì hãy chuẩn bị cho tốt nhé."),
      g("25.2 Ngày càng với 一天比一天","一天比一天 + tính từ","Cụm này mô tả mức độ thay đổi tăng dần qua từng ngày.","天气一天比一天冷。","Tiānqì yì tiān bǐ yì tiān lěng.","Thời tiết ngày càng lạnh."),
      g("25.3 Trong đó với 其中","câu / nhóm + 其中 + thành phần","其中 chỉ một phần nằm trong nhóm vừa nhắc đến.","他们有五个孩子，其中两个已经工作了。","Tāmen yǒu wǔ ge háizi, qízhōng liǎng ge yǐjīng gōngzuò le.","Họ có năm người con, trong đó hai người đã đi làm."),
      g("25.4 Vẫn tiếp tục với 仍然","仍然 + động từ / tính từ","仍然 cho biết trạng thái hoặc hành động vẫn tiếp diễn dù tình huống đã thay đổi.","他搬到乡下以后，仍然每天写日记。","Tā bān dào xiāngxià yǐhòu, réngrán měitiān xiě rìjì.","Sau khi chuyển về quê, anh ấy vẫn viết nhật ký mỗi ngày.")
    ],
    questions: [
      q(25,"leave","他决定 ___这座城市。","Tā juédìng ___ zhè zuò chéngshì.",["离开","降落","仍然"],"离开","离开 là rời khỏi một nơi."),
      q(25,"since","___你已经准备好了，我们现在就出发。","___ nǐ yǐjīng zhǔnbèi hǎo le, wǒmen xiànzài jiù chūfā.",["既然","其中","仍然"],"既然","既然…就… đưa ra căn cứ rồi nêu kết luận."),
      q(25,"increasing","天气 ___暖和了。","Tiānqì ___ nuǎnhuo le.",["一天比一天","其中","既然"],"一天比一天","一天比一天 diễn tả mức độ tăng dần theo ngày."),
      q(25,"among","这些人 ___有三位老师。","Zhèxiē rén ___ yǒu sān wèi lǎoshī.",["其中","后悔","放弃"],"其中","其中 giới thiệu thành phần nằm trong nhóm vừa nêu."),
      q(25,"still","他搬到乡下以后，___每天写日记。","Tā bān dào xiāngxià yǐhòu, ___ měitiān xiě rìjì.",["仍然","降落","合适"],"仍然","仍然 diễn tả hành động vẫn tiếp diễn sau thay đổi.")
    ]
  }
];
