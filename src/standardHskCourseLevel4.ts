import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";
import { standardHskVocabulary } from "./standardHskVocabulary";
import { standardHskCourseLevel4Lesson1Examples } from "./standardHskCourseLevel4Lesson1Examples";
import { standardHskCourseLevel4Lesson2Examples } from "./standardHskCourseLevel4Lesson2Examples";
import { standardHskCourseLevel4Lesson3Examples } from "./standardHskCourseLevel4Lesson3Examples";
import { standardHskCourseLevel4Lesson4Examples } from "./standardHskCourseLevel4Lesson4Examples";
import { standardHskCourseLevel4Lesson5Examples } from "./standardHskCourseLevel4Lesson5Examples";
import { standardHskCourseLevel4Lesson6Examples } from "./standardHskCourseLevel4Lesson6Examples";
import { standardHskCourseLevel4Lesson7Examples } from "./standardHskCourseLevel4Lesson7Examples";
import { standardHskCourseLevel4Lesson8Examples } from "./standardHskCourseLevel4Lesson8Examples";
import { standardHskCourseLevel4Lesson9Examples } from "./standardHskCourseLevel4Lesson9Examples";
import { standardHskCourseLevel4Lesson10Examples } from "./standardHskCourseLevel4Lesson10Examples";
import { standardHskCourseLevel4Lesson11Examples } from "./standardHskCourseLevel4Lesson11Examples";
import { standardHskCourseLevel4Lesson12Examples } from "./standardHskCourseLevel4Lesson12Examples";
import { standardHskCourseLevel4Lessons13to16Examples } from "./standardHskCourseLevel4Lessons13to16Examples";
import { standardHskCourseLevel4Lessons17to20Examples } from "./standardHskCourseLevel4Lessons17to20Examples";
import { standardHskCourseLevel4Lessons1to6and8to11Examples } from "./standardHskCourseLevel4Lessons1to6and8to11Examples";

type Line = { speaker: string; hanzi: string; pinyin: string; meaning: string };
type Grammar = Pick<GrammarPoint, "title" | "pattern" | "explanation" | "example" | "examplePinyin" | "exampleMeaning">;
type Question = Omit<QuizQuestion, "id">;
type Seed = {
  title: string; start: number; end: number; topic: string; objectives: string[];
  anchorWords: string[]; grammar: Grammar[]; dialogue: Line[]; questions: [Question, Question];
};

const seeds: Seed[] = [
  { title: "简单的爱情", start: 10, end: 21, topic: "感情与相识", objectives: ["讲述相识和关系的发展", "用递进和假设表达感情"], anchorWords: ["爱情", "法律", "俩", "印象", "深", "熟悉", "不仅", "性格", "开玩笑", "从来", "最好", "共同", "适合", "幸福", "浪漫", "感情", "约会", "结婚", "关系", "友谊", "兴趣", "爱好"], grammar: [
    { title: "不仅……也/还/而且……", pattern: "不仅……也 / 还 / 而且……", explanation: "不仅引出一层信息，后半句再补充更进一步的事实。", example: "他不仅认真，而且很有耐心。", examplePinyin: "Tā bùjǐn rènzhēn, érqiě hěn yǒu nàixīn.", exampleMeaning: "Anh ấy không chỉ nghiêm túc mà còn rất kiên nhẫn." },
    { title: "从来", pattern: "从来 + 不 / 没……", explanation: "从来强调从过去到现在一直如此，常和否定词连用。", example: "我从来没忘记这一天。", examplePinyin: "Wǒ cónglái méi wàngjì zhè yì tiān.", exampleMeaning: "Tôi chưa bao giờ quên ngày này." },
    { title: "刚", pattern: "主语 + 刚 + 动词", explanation: "刚放在主语后、动词前，表示事情刚刚发生。", example: "他们刚认识。", examplePinyin: "Tāmen gāng rènshi.", exampleMeaning: "Họ vừa mới quen nhau." },
    { title: "即使……也……", pattern: "即使 + 情况，也 + 结果", explanation: "即使引出让步条件，也引出仍然成立的结果。", example: "即使很忙，他们也会见面。", examplePinyin: "Jíshǐ hěn máng, tāmen yě huì jiànmiàn.", exampleMeaning: "Dù rất bận, họ vẫn gặp nhau." },
    { title: "（在）……上", pattern: "在 + 方面 + 上", explanation: "在……上指出讨论的方面或范围。", example: "他们在兴趣上很相同。", examplePinyin: "Tāmen zài xìngqù shàng hěn xiāngtóng.", exampleMeaning: "Họ rất giống nhau về sở thích." }
  ], dialogue: [
    { speaker: "孙月", hanzi: "听说你和李进是大学同学，你们怎么认识的？", pinyin: "Tīngshuō nǐ hé Lǐ Jìn shì dàxué tóngxué, nǐmen zěnme rènshi de?", meaning: "Nghe nói bạn và Lý Tiến là bạn học đại học, hai người quen nhau thế nào?" },
    { speaker: "王静", hanzi: "我们在一次比赛中认识。他不仅球踢得好，性格也很开朗。", pinyin: "Wǒmen zài yí cì bǐsài zhōng rènshi. Tā bùjǐn qiú tī de hǎo, xìnggé yě hěn kāilǎng.", meaning: "Chúng tôi quen nhau trong một trận đấu. Anh ấy đá bóng giỏi mà tính cách cũng cởi mở." },
    { speaker: "孙月", hanzi: "你们认识很久了吗？", pinyin: "Nǐmen rènshi hěn jiǔ le ma?", meaning: "Hai người quen nhau lâu chưa?" },
    { speaker: "王静", hanzi: "刚认识的时候不太熟悉，现在有很多共同的兴趣。", pinyin: "Gāng rènshi de shíhou bú tài shúxī, xiànzài yǒu hěn duō gòngtóng de xìngqù.", meaning: "Lúc mới quen chưa thân lắm, giờ chúng tôi có nhiều sở thích chung." }
  ], questions: [
    { kind: "choice", prompt: "王静和李进在哪里认识？", pinyin: "Wáng Jìng hé Lǐ Jìn zài nǎlǐ rènshi?", options: ["在一次比赛中", "在医院", "在饭店"], answer: "在一次比赛中", feedback: "王静说他们在一次比赛中认识。" },
    { kind: "choice", prompt: "他们现在有什么共同点？", pinyin: "Tāmen xiànzài yǒu shénme gòngtóng diǎn?", options: ["有共同的兴趣", "在一个班", "都学法律"], answer: "有共同的兴趣", feedback: "王静提到两人有很多共同的兴趣。" }
  ] },
  { title: "真正的朋友", start: 22, end: 33, topic: "友谊与交往", objectives: ["讲述适应新环境的过程", "安排聚会并表达邀请"], anchorWords: ["适应", "交", "平时", "逛", "短信", "正好", "聚会", "联系", "差不多", "专门", "毕业", "麻烦", "误会", "诚实", "互相", "友好", "友谊", "交流", "放心", "打招呼", "邀请", "关系"], grammar: [
    { title: "却", pattern: "前句……，却……", explanation: "却连接转折，突出实际情况和前面预期不同。", example: "他很忙，却准时来了。", examplePinyin: "Tā hěn máng, què zhǔnshí lái le.", exampleMeaning: "Anh ấy rất bận nhưng vẫn đến đúng giờ." },
    { title: "而", pattern: "A……，而 B……", explanation: "而连接两种情况作对照，常见于书面表达。", example: "我喜欢安静，而他喜欢热闹。", examplePinyin: "Wǒ xǐhuan ānjìng, ér tā xǐhuan rènao.", exampleMeaning: "Tôi thích yên tĩnh, còn anh ấy thích náo nhiệt." },
    { title: "正好", pattern: "正好 + 动词 / 情况", explanation: "正好表示时间、机会或条件刚刚合适。", example: "我们正好一起回去。", examplePinyin: "Wǒmen zhènghǎo yìqǐ huíqù.", exampleMeaning: "Chúng ta vừa đúng lúc cùng về." },
    { title: "差不多", pattern: "差不多 + 数量 / 状态", explanation: "差不多表示接近某个数量、程度或结果。", example: "参加聚会的人差不多到了。", examplePinyin: "Cānjiā jùhuì de rén chàbuduō dào le.", exampleMeaning: "Những người dự buổi gặp mặt gần như đã đến đủ." },
    { title: "尽管", pattern: "尽管 + 情况，还是 / 仍然……", explanation: "尽管引出让步情况，后句说明结果没有因此改变。", example: "尽管下雨，他还是来参加聚会。", examplePinyin: "Jǐnguǎn xiàyǔ, tā háishi lái cānjiā jùhuì.", exampleMeaning: "Dù trời mưa, anh ấy vẫn đến dự buổi gặp mặt." }
  ], dialogue: [
    { speaker: "马克", hanzi: "来中国快一年了，我最近才慢慢适应这里的生活。", pinyin: "Lái Zhōngguó kuài yì nián le, wǒ zuìjìn cái mànmàn shìyìng zhèlǐ de shēnghuó.", meaning: "Tôi đến Trung Quốc gần một năm rồi, gần đây mới dần thích nghi với cuộc sống ở đây." },
    { speaker: "小夏", hanzi: "那就好。你交了新朋友吗？", pinyin: "Nà jiù hǎo. Nǐ jiāo le xīn péngyou ma?", meaning: "Vậy tốt rồi. Bạn đã kết bạn mới chưa?" },
    { speaker: "马克", hanzi: "有一个同学很诚实，我们平时一起看书、逛街。", pinyin: "Yǒu yí ge tóngxué hěn chéngshí, wǒmen píngshí yìqǐ kàn shū, guàngjiē.", meaning: "Có một bạn học rất chân thành, bình thường chúng tôi cùng đọc sách và đi dạo phố." },
    { speaker: "小夏", hanzi: "星期天有同学聚会，正好可以介绍你们认识。", pinyin: "Xīngqītiān yǒu tóngxué jùhuì, zhènghǎo kěyǐ jièshào nǐmen rènshi.", meaning: "Chủ nhật có buổi gặp mặt bạn học, vừa đúng dịp giới thiệu mọi người với nhau." },
    { speaker: "马克", hanzi: "谢谢你！我会准时到，也给大家发短信。", pinyin: "Xièxie nǐ! Wǒ huì zhǔnshí dào, yě gěi dàjiā fā duǎnxìn.", meaning: "Cảm ơn bạn! Tôi sẽ đến đúng giờ và nhắn tin cho mọi người." }
  ], questions: [
    { kind: "choice", prompt: "马克平时和新朋友做什么？", pinyin: "Mǎkè píngshí hé xīn péngyou zuò shénme?", options: ["看书、逛街", "做饭、看病", "练琴、游泳"], answer: "看书、逛街", feedback: "马克说他们平时一起看书、逛街。" },
    { kind: "choice", prompt: "星期天有什么安排？", pinyin: "Xīngqītiān yǒu shénme ānpái?", options: ["同学聚会", "招聘会", "京剧演出"], answer: "同学聚会", feedback: "小夏邀请马克参加同学聚会。" }
  ] },
  { title: "经理对我印象不错", start: 34, end: 47, topic: "面试与招聘", objectives: ["描述面试和招聘流程", "说明能力与工作要求"], anchorWords: ["挺", "紧张", "信心", "能力", "招聘", "提供", "负责", "本来", "应聘", "材料", "符合", "通知", "经理", "面试", "工作", "工资", "职位", "招聘会", "决定", "要求"], grammar: [
    { title: "挺……的", pattern: "挺 + 形容词 + 的", explanation: "挺……的表示程度较高，语气自然、常用于口语。", example: "今天的面试挺顺利的。", examplePinyin: "Jīntiān de miànshì tǐng shùnlì de.", exampleMeaning: "Buổi phỏng vấn hôm nay khá suôn sẻ." },
    { title: "本来", pattern: "本来……，后来 / 但是……", explanation: "本来说明原先的情况或计划，后面可补充变化。", example: "本来由小李负责，后来换了人。", examplePinyin: "Běnlái yóu Xiǎo Lǐ fùzé, hòulái huàn le rén.", exampleMeaning: "Ban đầu do Tiểu Lý phụ trách, sau đó đổi người." },
    { title: "另外", pattern: "另外 + 分句", explanation: "另外引出补充的一项信息或安排。", example: "另外，周五还有一场招聘会。", examplePinyin: "Lìngwài, Zhōuwǔ hái yǒu yì chǎng zhāopìnhuì.", exampleMeaning: "Ngoài ra, thứ Sáu còn có một buổi tuyển dụng." },
    { title: "首先……其次……", pattern: "首先……，其次……", explanation: "用首先、其次按顺序列出理由、步骤或任务。", example: "首先准备材料，其次参加面试。", examplePinyin: "Shǒuxiān zhǔnbèi cáiliào, qícì cānjiā miànshì.", exampleMeaning: "Trước tiên chuẩn bị hồ sơ, tiếp theo tham gia phỏng vấn." },
    { title: "不管", pattern: "不管 + 条件，都 / 也……", explanation: "不管引出不同条件，后句说明结果不受条件影响。", example: "不管结果怎样，我都要有信心。", examplePinyin: "Bùguǎn jiéguǒ zěnyàng, wǒ dōu yào yǒu xìnxīn.", exampleMeaning: "Dù kết quả thế nào, tôi vẫn phải tự tin." }
  ], dialogue: [
    { speaker: "小雨", hanzi: "你上午的面试怎么样？", pinyin: "Nǐ shàngwǔ de miànshì zěnmeyàng?", meaning: "Buổi phỏng vấn sáng nay của bạn thế nào?" },
    { speaker: "小夏", hanzi: "还可以，就是开始的时候有点儿紧张。", pinyin: "Hái kěyǐ, jiùshì kāishǐ de shíhou yǒudiǎnr jǐnzhāng.", meaning: "Cũng được, chỉ là lúc đầu hơi căng thẳng." },
    { speaker: "小雨", hanzi: "你要相信自己的能力。招聘会还提供不少机会。", pinyin: "Nǐ yào xiāngxìn zìjǐ de nénglì. Zhāopìnhuì hái tígōng bù shǎo jīhuì.", meaning: "Bạn phải tin vào năng lực của mình. Hội tuyển dụng còn có khá nhiều cơ hội." },
    { speaker: "小夏", hanzi: "经理说我的材料符合要求，下周会通知我。", pinyin: "Jīnglǐ shuō wǒ de cáiliào fúhé yāoqiú, xià zhōu huì tōngzhī wǒ.", meaning: "Quản lý nói hồ sơ của tôi phù hợp yêu cầu, tuần sau sẽ báo cho tôi." }
  ], questions: [
    { kind: "choice", prompt: "小夏面试时有什么感觉？", pinyin: "Xiǎo Xià miànshì shí yǒu shénme gǎnjué?", options: ["开始有点儿紧张", "一直很生气", "完全不明白"], answer: "开始有点儿紧张", feedback: "她说开始的时候有点儿紧张。" },
    { kind: "choice", prompt: "经理对小夏的材料怎么评价？", pinyin: "Jīnglǐ duì Xiǎo Xià de cáiliào zěnme píngjià?", options: ["符合要求", "数量不够", "完全不清楚"], answer: "符合要求", feedback: "经理说材料符合要求。" }
  ] },
  { title: "不要太着急赚钱", start: 48, end: 59, topic: "工作选择与计划", objectives: ["讨论换工作和收入", "提出安排时间的建议"], anchorWords: ["提", "以为", "份", "完全", "赚", "调查", "原来", "计划", "提前", "保证", "提醒", "乱", "工资", "收入", "工作", "加班", "安排", "选择", "经验", "负责"], grammar: [
    { title: "以为", pattern: "以为 + 原先判断", explanation: "以为引出说话者过去的判断，后文常说明事实不同。", example: "我以为工作很轻松，原来任务不少。", examplePinyin: "Wǒ yǐwéi gōngzuò hěn qīngsōng, yuánlái rènwu bù shǎo.", exampleMeaning: "Tôi cứ nghĩ công việc nhàn, hóa ra nhiệm vụ khá nhiều." },
    { title: "原来", pattern: "原来 + 情况", explanation: "原来可引出新发现，也可说明事情原先如此。", example: "原来他已经换了工作。", examplePinyin: "Yuánlái tā yǐjīng huàn le gōngzuò.", exampleMeaning: "Hóa ra anh ấy đã đổi việc." },
    { title: "并", pattern: "并 + 不 / 没 + 谓语", explanation: "并常和否定词搭配，加强对事实或预期的对照。", example: "赚钱并不容易。", examplePinyin: "Zhuànqián bìng bù róngyì.", exampleMeaning: "Kiếm tiền không hề dễ." },
    { title: "按照", pattern: "按照 + 计划 / 要求 + 行动", explanation: "按照引出做事所依据的计划、规则或要求。", example: "我们按照计划提前完成。", examplePinyin: "Wǒmen ànzhào jìhuà tíqián wánchéng.", exampleMeaning: "Chúng tôi hoàn thành sớm theo kế hoạch." },
    { title: "甚至", pattern: "甚至 + 更进一步的信息", explanation: "甚至补充程度更高或更出乎意料的情况。", example: "他很忙，甚至周末也要加班。", examplePinyin: "Tā hěn máng, shènzhì zhōumò yě yào jiābān.", exampleMeaning: "Anh ấy rất bận, thậm chí cuối tuần cũng phải tăng ca." }
  ], dialogue: [
    { speaker: "小林", hanzi: "听说你又换工作了，今年已经换了三次。", pinyin: "Tīngshuō nǐ yòu huàn gōngzuò le, jīnnián yǐjīng huàn le sān cì.", meaning: "Nghe nói bạn lại đổi việc, năm nay đã đổi ba lần rồi." },
    { speaker: "小李", hanzi: "我以为新工作收入更高，没想到事情也更多。", pinyin: "Wǒ yǐwéi xīn gōngzuò shōurù gèng gāo, méi xiǎngdào shìqing yě gèng duō.", meaning: "Tôi cứ nghĩ việc mới thu nhập cao hơn, không ngờ việc cũng nhiều hơn." },
    { speaker: "小林", hanzi: "适应一个新环境需要时间，别太着急赚钱。", pinyin: "Shìyìng yí ge xīn huánjìng xūyào shíjiān, bié tài zháojí zhuànqián.", meaning: "Thích nghi với môi trường mới cần thời gian, đừng quá vội kiếm tiền." },
    { speaker: "小李", hanzi: "你说得对。我会按照计划安排工作，也注意身体。", pinyin: "Nǐ shuō de duì. Wǒ huì ànzhào jìhuà ānpái gōngzuò, yě zhùyì shēntǐ.", meaning: "Bạn nói đúng. Tôi sẽ sắp xếp công việc theo kế hoạch và chú ý sức khỏe." }
  ], questions: [
    { kind: "choice", prompt: "小李为什么换工作？", pinyin: "Xiǎo Lǐ wèishénme huàn gōngzuò?", options: ["以为新工作收入更高", "想去看京剧", "需要买家具"], answer: "以为新工作收入更高", feedback: "他原先以为新工作的收入会更高。" },
    { kind: "choice", prompt: "小林建议小李怎么做？", pinyin: "Xiǎo Lín jiànyì Xiǎo Lǐ zěnme zuò?", options: ["按计划安排工作", "每天换工作", "不要休息"], answer: "按计划安排工作", feedback: "小林建议他按计划安排工作并注意身体。" }
  ] },
  { title: "只买对的，不买贵的", start: 60, end: 73, topic: "家具与消费", objectives: ["比较商品价格和质量", "说明购买决定及理由"], anchorWords: ["家具", "沙发", "打折", "价格", "质量", "肯定", "流行", "顺便", "台", "光", "实在", "制冷", "效果", "现金", "冰箱", "信用卡", "顾客", "购物", "选择", "划算"], grammar: [
    { title: "肯定", pattern: "肯定 + 判断 / 结果", explanation: "肯定表示说话者对判断有把握。", example: "这把椅子的质量肯定不错。", examplePinyin: "Zhè bǎ yǐzi de zhìliàng kěndìng búcuò.", exampleMeaning: "Chất lượng chiếc ghế này chắc chắn không tệ." },
    { title: "再说", pattern: "理由一，再说，理由二", explanation: "再说补充另一个理由，常用于解释决定。", example: "这台冰箱不贵，再说也很省电。", examplePinyin: "Zhè tái bīngxiāng bú guì, zàishuō yě hěn shěngdiàn.", exampleMeaning: "Chiếc tủ lạnh này không đắt, hơn nữa còn tiết kiệm điện." },
    { title: "实际", pattern: "实际 + 情况 / 结果", explanation: "实际强调真实情况，与表面印象或原先想法相对。", example: "实际价格比标签低。", examplePinyin: "Shíjì jiàgé bǐ biāoqiān dī.", exampleMeaning: "Giá thực tế thấp hơn giá trên nhãn." },
    { title: "对……来说", pattern: "对 + 人 + 来说，……", explanation: "对……来说从某个人的角度说明看法或事实。", example: "对我来说，质量比颜色重要。", examplePinyin: "Duì wǒ lái shuō, zhìliàng bǐ yánsè zhòngyào.", exampleMeaning: "Đối với tôi, chất lượng quan trọng hơn màu sắc." },
    { title: "尤其", pattern: "尤其 + 突出的一项", explanation: "尤其突出列举内容中更值得注意的一项。", example: "这家店的家具很实用，尤其是沙发。", examplePinyin: "Zhè jiā diàn de jiājù hěn shíyòng, yóuqí shì shāfā.", exampleMeaning: "Đồ nội thất ở cửa hàng này rất thiết thực, nhất là ghế sofa." }
  ], dialogue: [
    { speaker: "售货员", hanzi: "您好，您想看哪种家具？今天沙发正在打折。", pinyin: "Nín hǎo, nín xiǎng kàn nǎ zhǒng jiājù? Jīntiān shāfā zhèngzài dǎzhé.", meaning: "Xin chào, ông/bà muốn xem loại đồ nội thất nào? Hôm nay ghế sofa đang giảm giá." },
    { speaker: "王静", hanzi: "我想买一张沙发，价格合适吗？", pinyin: "Wǒ xiǎng mǎi yì zhāng shāfā, jiàgé héshì ma?", meaning: "Tôi muốn mua một chiếc ghế sofa, giá có hợp lý không?" },
    { speaker: "售货员", hanzi: "质量有保证，颜色也很流行。您可以试一试。", pinyin: "Zhìliàng yǒu bǎozhèng, yánsè yě hěn liúxíng. Nín kěyǐ shì yi shì.", meaning: "Chất lượng được đảm bảo, màu sắc cũng đang thịnh hành. Ông/bà có thể thử." },
    { speaker: "王静", hanzi: "对我来说，舒服最重要。我看这把不错，就买它吧。", pinyin: "Duì wǒ lái shuō, shūfu zuì zhòngyào. Wǒ kàn zhè bǎ búcuò, jiù mǎi tā ba.", meaning: "Với tôi, thoải mái là quan trọng nhất. Tôi thấy chiếc này khá được, lấy nó nhé." }
  ], questions: [
    { kind: "choice", prompt: "王静准备买什么？", pinyin: "Wáng Jìng zhǔnbèi mǎi shénme?", options: ["沙发", "冰箱", "电脑"], answer: "沙发", feedback: "她说想买一张沙发。" },
    { kind: "choice", prompt: "王静最看重什么？", pinyin: "Wáng Jìng zuì kànzhòng shénme?", options: ["舒服", "颜色", "打折时间"], answer: "舒服", feedback: "她说对自己来说舒服最重要。" }
  ] },
  { title: "一分钱一分货", start: 74, end: 85, topic: "价格与质量", objectives: ["谈购物经历和价格", "比较商品质量与效果"], anchorWords: ["果汁", "售货员", "袜子", "打扰", "竟然", "西红柿", "百分之", "倍", "皮肤", "好处", "尝", "价格", "质量", "新鲜", "超市", "购物", "贵", "便宜", "效果", "现金"], grammar: [
    { title: "竟然", pattern: "竟然 + 出乎意料的事实", explanation: "竟然强调事实超出说话者原来的预料。", example: "这么便宜的水果竟然很新鲜。", examplePinyin: "Zhème piányi de shuǐguǒ jìngrán hěn xīnxiān.", exampleMeaning: "Trái cây rẻ thế mà lại rất tươi." },
    { title: "倍", pattern: "数量 + 倍", explanation: "倍用于说明倍数，常见结构是 A 是 B 的几倍。", example: "这台机器的价格是那台的两倍。", examplePinyin: "Zhè tái jīqì de jiàgé shì nà tái de liǎng bèi.", exampleMeaning: "Giá chiếc máy này gấp hai lần chiếc kia." },
    { title: "值得", pattern: "值得 + 动词", explanation: "值得表示某件事有做的价值。", example: "这家店的东西值得买。", examplePinyin: "Zhè jiā diàn de dōngxi zhídé mǎi.", exampleMeaning: "Đồ ở cửa hàng này đáng mua." },
    { title: "其中", pattern: "整体，(其中) + 部分", explanation: "其中指前面提到的整体里的某一部分。", example: "我买了三种水果，其中两种很甜。", examplePinyin: "Wǒ mǎi le sān zhǒng shuǐguǒ, qízhōng liǎng zhǒng hěn tián.", exampleMeaning: "Tôi mua ba loại trái cây, trong đó hai loại rất ngọt." },
    { title: "（在）……下", pattern: "在 + 条件 / 情况 + 下", explanation: "在……下说明某个条件或环境下发生的结果。", example: "在售货员的建议下，我选了这件。", examplePinyin: "Zài shòuhuòyuán de jiànyì xià, wǒ xuǎn le zhè jiàn.", exampleMeaning: "Theo lời khuyên của nhân viên bán hàng, tôi chọn món này." }
  ], dialogue: [
    { speaker: "李进", hanzi: "昨天我和妻子去超市买果汁，还买了几双袜子。", pinyin: "Zuótiān wǒ hé qīzi qù chāoshì mǎi guǒzhī, hái mǎi le jǐ shuāng wàzi.", meaning: "Hôm qua tôi và vợ đi siêu thị mua nước ép, còn mua vài đôi tất." },
    { speaker: "张远", hanzi: "买这么多东西，花了多少钱？", pinyin: "Mǎi zhème duō dōngxi, huā le duōshao qián?", meaning: "Mua nhiều thứ thế, hết bao nhiêu tiền?" },
    { speaker: "李进", hanzi: "没想到西红柿比上个星期贵了一倍。", pinyin: "Méi xiǎngdào xīhóngshì bǐ shàng ge xīngqī guì le yí bèi.", meaning: "Không ngờ cà chua đắt gấp đôi tuần trước." },
    { speaker: "张远", hanzi: "贵的东西不一定最好，先看看质量和新鲜程度。", pinyin: "Guì de dōngxi bú yídìng zuì hǎo, xiān kànkan zhìliàng hé xīnxiān chéngdù.", meaning: "Đồ đắt chưa chắc tốt nhất, trước tiên hãy xem chất lượng và độ tươi." },
    { speaker: "李进", hanzi: "你说得对，合适的东西才值得买。", pinyin: "Nǐ shuō de duì, héshì de dōngxi cái zhídé mǎi.", meaning: "Bạn nói đúng, món đồ phù hợp mới đáng mua." }
  ], questions: [
    { kind: "choice", prompt: "李进在超市买了什么？", pinyin: "Lǐ Jìn zài chāoshì mǎi le shénme?", options: ["果汁和袜子", "沙发和冰箱", "书和杂志"], answer: "果汁和袜子", feedback: "他提到果汁和几双袜子。" },
    { kind: "choice", prompt: "张远建议买东西时先看什么？", pinyin: "Zhāng Yuǎn jiànyì mǎi dōngxi shí xiān kàn shénme?", options: ["质量和新鲜程度", "广告和颜色", "付款方式"], answer: "质量和新鲜程度", feedback: "张远强调要看质量和新鲜程度。" }
  ] },
  { title: "最好的医生是自己", start: 86, end: 97, topic: "健康与习惯", objectives: ["描述身体不适和症状", "提出健康生活建议"], anchorWords: ["流血", "擦", "气候", "估计", "咳嗽", "严重", "窗户", "空气", "抽烟", "动作", "帅", "出现", "后悔", "来不及", "反对", "医生", "护士", "习惯", "锻炼", "健康"], grammar: [
    { title: "估计", pattern: "估计 + 判断 / 结果", explanation: "估计表示根据已有情况作出大致推测。", example: "我估计他今天不会来。", examplePinyin: "Wǒ gūjì tā jīntiān bú huì lái.", exampleMeaning: "Tôi đoán hôm nay anh ấy sẽ không đến." },
    { title: "来不及", pattern: "来不及 + 动词", explanation: "来不及表示时间不足，不能及时完成某事。", example: "现在出发也来不及了。", examplePinyin: "Xiànzài chūfā yě lái bu jí le.", exampleMeaning: "Bây giờ xuất phát cũng không kịp nữa rồi." },
    { title: "离合词重叠", pattern: "动词 + 一 + 动词 / 动词 + 动词", explanation: "部分离合词可重叠动词部分，表示短暂或轻松地做一下。", example: "不舒服时，休息休息再工作。", examplePinyin: "Bù shūfu shí, xiūxi xiūxi zài gōngzuò.", exampleMeaning: "Khi không khỏe, hãy nghỉ một chút rồi làm tiếp." },
    { title: "要是", pattern: "要是 + 条件，就……", explanation: "要是引出假设条件，后句常用就说明结果。", example: "要是一直咳嗽，就去看医生。", examplePinyin: "Yàoshi yìzhí késou, jiù qù kàn yīshēng.", exampleMeaning: "Nếu cứ ho mãi thì hãy đi khám." },
    { title: "既……又……", pattern: "既 + 特点一，又 + 特点二", explanation: "既……又……并列说明同一对象有两个特点。", example: "散步既能锻炼身体，又能放松心情。", examplePinyin: "Sànbù jì néng duànliàn shēntǐ, yòu néng fàngsōng xīnqíng.", exampleMeaning: "Đi bộ vừa rèn luyện cơ thể vừa thư giãn tinh thần." }
  ], dialogue: [
    { speaker: "小李", hanzi: "你的鼻子怎么流血了？先用纸擦一擦。", pinyin: "Nǐ de bízi zěnme liúxiě le? Xiān yòng zhǐ cā yi cā.", meaning: "Sao mũi bạn chảy máu vậy? Dùng giấy lau trước đi." },
    { speaker: "小林", hanzi: "最近气候太干，我还咳嗽了几天。", pinyin: "Zuìjìn qìhòu tài gān, wǒ hái késou le jǐ tiān.", meaning: "Gần đây khí hậu khô quá, tôi còn ho mấy ngày rồi." },
    { speaker: "小李", hanzi: "严重吗？要是一直不好，应该去看医生。", pinyin: "Yánzhòng ma? Yàoshi yìzhí bù hǎo, yīnggāi qù kàn yīshēng.", meaning: "Có nghiêm trọng không? Nếu mãi không khỏi thì nên đi khám." },
    { speaker: "小林", hanzi: "不太严重。我会多喝水、开窗户换换空气。", pinyin: "Bú tài yánzhòng. Wǒ huì duō hē shuǐ, kāi chuānghu huàn huan kōngqì.", meaning: "Không nghiêm trọng lắm. Tôi sẽ uống nhiều nước và mở cửa sổ thay không khí." },
    { speaker: "小李", hanzi: "很好，身体不舒服时别总抽烟。", pinyin: "Hěn hǎo, shēntǐ bù shūfu shí bié zǒng chōuyān.", meaning: "Tốt đấy, khi không khỏe đừng cứ hút thuốc." }
  ], questions: [
    { kind: "choice", prompt: "小林最近有什么症状？", pinyin: "Xiǎo Lín zuìjìn yǒu shénme zhèngzhuàng?", options: ["鼻子流血、咳嗽", "头发变白", "腿受伤"], answer: "鼻子流血、咳嗽", feedback: "对话提到流血和咳嗽。" },
    { kind: "choice", prompt: "小李建议什么时候看医生？", pinyin: "Xiǎo Lǐ jiànyì shénme shíhou kàn yīshēng?", options: ["一直不好时", "天气晴朗时", "周末以后"], answer: "一直不好时", feedback: "如果症状一直不好，小李建议去看医生。" }
  ] },
  { title: "生活中不缺少美", start: 98, end: 109, topic: "心情与发现", objectives: ["描述情绪和周围景色", "用条件说明变化和结果"], anchorWords: ["巧克力", "亲戚", "伤心", "使", "心情", "愉快", "景色", "放松", "压力", "回忆", "发生", "成为", "只要", "美丽", "感动", "礼物", "风景", "生活", "希望"], grammar: [
    { title: "使", pattern: "原因 + 使 + 人 + 状态", explanation: "使表示某个原因带来某种变化或结果。", example: "音乐使我放松。", examplePinyin: "Yīnyuè shǐ wǒ fàngsōng.", exampleMeaning: "Âm nhạc khiến tôi thư giãn." },
    { title: "只要", pattern: "只要 + 条件，就……", explanation: "只要指出满足一个条件就足以出现后面的结果。", example: "只要认真观察，就能发现美。", examplePinyin: "Zhǐyào rènzhēn guānchá, jiù néng fāxiàn měi.", exampleMeaning: "Chỉ cần quan sát kỹ là có thể phát hiện vẻ đẹp." },
    { title: "可不是", pattern: "可不是 + 吗 / 句子", explanation: "可不是用于口语，表示赞同或强调事实确实如此。", example: "这里的景色真美，可不是吗？", examplePinyin: "Zhèlǐ de jǐngsè zhēn měi, kě bú shì ma?", exampleMeaning: "Cảnh ở đây đẹp thật, đúng vậy không?" },
    { title: "因此", pattern: "原因，因此 + 结果", explanation: "因此连接原因和结果，常用于书面表达。", example: "她每天散步，因此心情很好。", examplePinyin: "Tā měitiān sànbù, yīncǐ xīnqíng hěn hǎo.", exampleMeaning: "Cô ấy đi dạo mỗi ngày, vì vậy tâm trạng rất tốt." },
    { title: "往往", pattern: "往往 + 经常出现的情况", explanation: "往往表示某种情况经常发生，但不是绝对如此。", example: "心情不好时，人往往想出去走走。", examplePinyin: "Xīnqíng bù hǎo shí, rén wǎngwǎng xiǎng chūqù zǒuzou.", exampleMeaning: "Khi tâm trạng không tốt, người ta thường muốn ra ngoài đi dạo." }
  ], dialogue: [
    { speaker: "李老师", hanzi: "这块巧克力味道不错，是谁买的？", pinyin: "Zhè kuài qiǎokèlì wèidào búcuò, shì shéi mǎi de?", meaning: "Miếng sô-cô-la này vị khá ngon, ai mua vậy?" },
    { speaker: "高老师", hanzi: "我女儿从国外带回来送给亲戚的。", pinyin: "Wǒ nǚ'ér cóng guówài dài huílái sòng gěi qīnqi de.", meaning: "Con gái tôi mang từ nước ngoài về tặng người thân." },
    { speaker: "李老师", hanzi: "听说有时候吃一点儿甜食能使人心情愉快。", pinyin: "Tīngshuō yǒu shíhou chī yìdiǎnr tiánshí néng shǐ rén xīnqíng yúkuài.", meaning: "Nghe nói đôi khi ăn chút đồ ngọt có thể khiến tâm trạng vui hơn." },
    { speaker: "高老师", hanzi: "可不是吗？出去看看景色，也能让人放松。", pinyin: "Kě bú shì ma? Chūqù kànkan jǐngsè, yě néng ràng rén fàngsōng.", meaning: "Đúng vậy. Ra ngoài ngắm cảnh cũng có thể giúp người ta thư giãn." }
  ], questions: [
    { kind: "choice", prompt: "巧克力是谁带回来的？", pinyin: "Qiǎokèlì shì shéi dài huílái de?", options: ["高老师的女儿", "李老师的学生", "王静的朋友"], answer: "高老师的女儿", feedback: "高老师说女儿从国外带回来。" },
    { kind: "choice", prompt: "对话提到什么可以帮助人放松？", pinyin: "Duìhuà tídào shénme kěyǐ bāngzhù rén fàngsōng?", options: ["看看景色", "多加班", "一直待在家"], answer: "看看景色", feedback: "高老师说出去看看景色也能让人放松。" }
  ] },
  { title: "阳光总在风雨后", start: 110, end: 123, topic: "减肥与坚持", objectives: ["描述计划和努力过程", "说明行动的结果"], anchorWords: ["饼干", "难道", "得", "坚持", "放弃", "主意", "网球", "国际", "轻松", "赢", "随便", "汗", "通过", "减肥", "运动", "身体", "锻炼", "习惯", "目标", "成功"], grammar: [
    { title: "难道", pattern: "难道 + 反问句 + 吗？", explanation: "难道放在反问句开头，强调说话者认为答案很明显。", example: "难道你不想把身体锻炼好吗？", examplePinyin: "Nándào nǐ bù xiǎng bǎ shēntǐ duànliàn hǎo ma?", exampleMeaning: "Chẳng lẽ bạn không muốn rèn luyện sức khỏe tốt hơn sao?" },
    { title: "通过", pattern: "通过 + 方法 / 过程 + 达到结果", explanation: "通过引出实现目标所使用的方法或途径。", example: "通过坚持运动，她减了几公斤。", examplePinyin: "Tōngguò jiānchí yùndòng, tā jiǎn le jǐ gōngjīn.", exampleMeaning: "Nhờ kiên trì tập luyện, cô ấy đã giảm vài ký." },
    { title: "可是", pattern: "想法 / 事实，可是 + 转折", explanation: "可是连接转折，语气常用于日常口语。", example: "我想去打网球，可是今天下雨。", examplePinyin: "Wǒ xiǎng qù dǎ wǎngqiú, kěshì jīntiān xiàyǔ.", exampleMeaning: "Tôi muốn đi chơi quần vợt nhưng hôm nay trời mưa." },
    { title: "结果", pattern: "原因 / 过程，结果 + 结果句", explanation: "结果引出事情最后产生的结果。", example: "他坚持练习，结果赢了比赛。", examplePinyin: "Tā jiānchí liànxí, jiéguǒ yíng le bǐsài.", exampleMeaning: "Anh ấy kiên trì luyện tập, cuối cùng đã thắng trận." },
    { title: "上", pattern: "动词 + 上", explanation: "上可放在动词后，表示达到或进入某种状态，如爱上、赶上。", example: "她渐渐爱上了运动。", examplePinyin: "Tā jiànjiàn àishàng le yùndòng.", exampleMeaning: "Cô ấy dần yêu thích vận động." }
  ], dialogue: [
    { speaker: "王静", hanzi: "你最近怎么不买饼干了？", pinyin: "Nǐ zuìjìn zěnme bù mǎi bǐnggān le?", meaning: "Sao gần đây bạn không mua bánh quy nữa?" },
    { speaker: "孙月", hanzi: "我想减肥，已经坚持运动一个月了。", pinyin: "Wǒ xiǎng jiǎnféi, yǐjīng jiānchí yùndòng yí ge yuè le.", meaning: "Tôi muốn giảm cân, đã kiên trì tập luyện một tháng rồi." },
    { speaker: "王静", hanzi: "结果怎么样？", pinyin: "Jiéguǒ zěnmeyàng?", meaning: "Kết quả thế nào?" },
    { speaker: "孙月", hanzi: "轻松多了，也出了不少汗。我不想随便放弃。", pinyin: "Qīngsōng duō le, yě chū le bù shǎo hàn. Wǒ bù xiǎng suíbiàn fàngqì.", meaning: "Tôi thấy nhẹ nhõm hơn và cũng đổ khá nhiều mồ hôi. Tôi không muốn dễ dàng bỏ cuộc." },
    { speaker: "王静", hanzi: "有目标很好，继续坚持就会看到变化。", pinyin: "Yǒu mùbiāo hěn hǎo, jìxù jiānchí jiù huì kàndào biànhuà.", meaning: "Có mục tiêu là tốt, cứ tiếp tục kiên trì sẽ thấy thay đổi." }
  ], questions: [
    { kind: "choice", prompt: "孙月最近为什么运动？", pinyin: "Sūn Yuè zuìjìn wèishénme yùndòng?", options: ["想减肥", "要参加招聘会", "准备出国"], answer: "想减肥", feedback: "孙月说自己想减肥。" },
    { kind: "choice", prompt: "孙月打算怎么做？", pinyin: "Sūn Yuè dǎsuàn zěnme zuò?", options: ["继续坚持", "马上放弃", "只吃饼干"], answer: "继续坚持", feedback: "她不想随便放弃，准备继续坚持。" }
  ] },
  { title: "幸福的标准", start: 124, end: 136, topic: "幸福与选择", objectives: ["比较不同的幸福标准", "表达看法及其依据"], anchorWords: ["礼拜天", "空儿", "母亲", "不过", "永远", "方向", "优秀", "硕士", "翻译", "确实", "兴奋", "幸福", "标准", "看来", "由于", "比如", "理想", "目标", "选择", "生活"], grammar: [
    { title: "不过", pattern: "句子，不过 + 转折信息", explanation: "不过引出补充或转折信息，语气比但是略轻。", example: "生活很忙，不过大家仍然很开心。", examplePinyin: "Shēnghuó hěn máng, búguò dàjiā réngrán hěn kāixīn.", exampleMeaning: "Cuộc sống bận rộn, nhưng mọi người vẫn vui." },
    { title: "确实", pattern: "确实 + 判断 / 事实", explanation: "确实表示说话者确认某事是真的。", example: "健康确实比很多东西重要。", examplePinyin: "Jiànkāng quèshí bǐ hěn duō dōngxi zhòngyào.", exampleMeaning: "Sức khỏe quả thật quan trọng hơn nhiều thứ." },
    { title: "在……看来", pattern: "在 + 人 + 看来，……", explanation: "在……看来说明观点是谁的看法。", example: "在我看来，幸福来自健康和朋友。", examplePinyin: "Zài wǒ kànlái, xìngfú láizì jiànkāng hé péngyou.", exampleMeaning: "Theo tôi, hạnh phúc đến từ sức khỏe và bạn bè." },
    { title: "由于", pattern: "由于 + 原因，……", explanation: "由于引出原因，常用于较正式的表达。", example: "由于工作忙，他周末也要加班。", examplePinyin: "Yóuyú gōngzuò máng, tā zhōumò yě yào jiābān.", exampleMeaning: "Do công việc bận, cuối tuần anh ấy cũng phải tăng ca." },
    { title: "比如", pattern: "观点，比如 + 例子", explanation: "比如引出一个或多个具体例子。", example: "幸福有很多标准，比如健康和家人。", examplePinyin: "Xìngfú yǒu hěn duō biāozhǔn, bǐrú jiànkāng hé jiārén.", exampleMeaning: "Hạnh phúc có nhiều tiêu chuẩn, chẳng hạn sức khỏe và gia đình." }
  ], dialogue: [
    { speaker: "李老师", hanzi: "你觉得幸福是什么？", pinyin: "Nǐ juéde xìngfú shì shénme?", meaning: "Bạn nghĩ hạnh phúc là gì?" },
    { speaker: "高老师", hanzi: "在我看来，身体健康、家人平安就很重要。", pinyin: "Zài wǒ kànlái, shēntǐ jiànkāng, jiārén píng'ān jiù hěn zhòngyào.", meaning: "Theo tôi, sức khỏe tốt và gia đình bình an là rất quan trọng." },
    { speaker: "李老师", hanzi: "确实。每个人的标准不一样，比如有的人觉得工作成功最重要。", pinyin: "Quèshí. Měi ge rén de biāozhǔn bù yíyàng, bǐrú yǒu de rén juéde gōngzuò chénggōng zuì zhòngyào.", meaning: "Đúng vậy. Tiêu chuẩn của mỗi người khác nhau, chẳng hạn có người thấy thành công trong công việc là quan trọng nhất." },
    { speaker: "高老师", hanzi: "不过，忙的时候也要留一点儿空儿陪家人。", pinyin: "Búguò, máng de shíhou yě yào liú yìdiǎnr kòngr péi jiārén.", meaning: "Nhưng lúc bận cũng nên để chút thời gian ở bên gia đình." }
  ], questions: [
    { kind: "choice", prompt: "高老师认为哪些事情很重要？", pinyin: "Gāo lǎoshī rènwéi nǎxiē shìqing hěn zhòngyào?", options: ["健康和家人平安", "只要工作成功", "买很多东西"], answer: "健康和家人平安", feedback: "他认为身体健康、家人平安很重要。" },
    { kind: "choice", prompt: "高老师建议忙的时候也做什么？", pinyin: "Gāo lǎoshī jiànyì máng de shíhou yě zuò shénme?", options: ["留时间陪家人", "停止工作", "搬到国外"], answer: "留时间陪家人", feedback: "他说忙时也要留空儿陪家人。" }
  ] },
  { title: "读书好，读好书，好读书", start: 10, end: 22, topic: "阅读与学习方法", objectives: ["介绍学习语言的方法", "讨论考试策略和阅读习惯"], anchorWords: ["流利", "厉害", "语法", "准确", "词语", "连", "阅读", "来得及", "复杂", "只好", "填空", "猜", "否则", "交流", "提高", "坚持", "复习", "词典", "方法", "学习"], grammar: [
    { title: "连……都……", pattern: "连 + 极端例子 + 都 / 也……", explanation: "连……都……用极端例子强调后面的事实也成立。", example: "他每天读书，连吃饭时也带着书。", examplePinyin: "Tā měitiān dúshū, lián chīfàn shí yě dàizhe shū.", exampleMeaning: "Anh ấy đọc sách mỗi ngày, đến lúc ăn cũng mang theo sách." },
    { title: "否则", pattern: "先提出做法，否则 + 不好的结果", explanation: "否则表示如果不按前面的做法，可能出现后果。", example: "先看清题目，否则容易选错。", examplePinyin: "Xiān kàn qīng tímù, fǒuzé róngyì xuǎn cuò.", exampleMeaning: "Hãy đọc kỹ câu hỏi trước, nếu không sẽ dễ chọn sai." },
    { title: "无论", pattern: "无论 + 条件，都 / 也……", explanation: "无论表示不管条件如何，结果都不改变。", example: "无论多忙，我每天都读一会儿书。", examplePinyin: "Wúlùn duō máng, wǒ měitiān dōu dú yíhuìr shū.", exampleMeaning: "Dù bận thế nào, ngày nào tôi cũng đọc sách một lúc." },
    { title: "然而", pattern: "前句，然而 + 转折", explanation: "然而引出与前文相反或不同的事实，语气较书面。", example: "他准备得很认真，然而时间还是不够。", examplePinyin: "Tā zhǔnbèi de hěn rènzhēn, rán'ér shíjiān háishi bú gòu.", exampleMeaning: "Anh ấy chuẩn bị rất kỹ, tuy nhiên thời gian vẫn không đủ." },
    { title: "同时", pattern: "同时 + 并行的动作 / 状态", explanation: "同时说明两件事在同一时间发生或进行。", example: "读书能学到知识，同时也能放松。", examplePinyin: "Dúshū néng xuédào zhīshi, tóngshí yě néng fàngsōng.", exampleMeaning: "Đọc sách giúp học kiến thức, đồng thời cũng giúp thư giãn." }
  ], dialogue: [
    { speaker: "大卫", hanzi: "你来中国才一年，汉语就说得这么流利，真厉害！", pinyin: "Nǐ lái Zhōngguó cái yì nián, Hànyǔ jiù shuō de zhème liúlì, zhēn lìhai!", meaning: "Bạn mới đến Trung Quốc một năm mà nói tiếng Trung lưu loát thế, giỏi thật!" },
    { speaker: "马克", hanzi: "我每天读一点儿中文，也常和朋友交流。", pinyin: "Wǒ měitiān dú yìdiǎnr Zhōngwén, yě cháng hé péngyou jiāoliú.", meaning: "Mỗi ngày tôi đọc một chút tiếng Trung và thường trò chuyện với bạn bè." },
    { speaker: "大卫", hanzi: "遇到复杂的词语怎么办？", pinyin: "Yùdào fùzá de cíyǔ zěnme bàn?", meaning: "Gặp từ phức tạp thì làm sao?" },
    { speaker: "马克", hanzi: "我先查词典，再把词语写在本子上复习。", pinyin: "Wǒ xiān chá cídiǎn, zài bǎ cíyǔ xiě zài běnzi shàng fùxí.", meaning: "Tôi tra từ điển trước, rồi ghi từ vào vở để ôn tập." },
    { speaker: "大卫", hanzi: "这个方法不错，我也试一试。", pinyin: "Zhège fāngfǎ búcuò, wǒ yě shì yi shì.", meaning: "Cách này hay đấy, tôi cũng thử xem." }
  ], questions: [
    { kind: "choice", prompt: "马克平时怎么提高汉语？", pinyin: "Mǎkè píngshí zěnme tígāo Hànyǔ?", options: ["读中文并和朋友交流", "只背语法规则", "每天看电视"], answer: "读中文并和朋友交流", feedback: "他说每天读中文，也常和朋友交流。" },
    { kind: "choice", prompt: "马克怎样复习复杂词语？", pinyin: "Mǎkè zěnyàng fùxí fùzá cíyǔ?", options: ["查词典并写下来", "马上放弃", "只问售货员"], answer: "查词典并写下来", feedback: "他查词典，再把词写在本子上。" }
  ] },
  { title: "用心发现世界", start: 23, end: 35, topic: "观察与旅行", objectives: ["描述旅行中的发现", "比较地点、体验和感受"], anchorWords: ["规定", "死", "可惜", "全部", "也许", "商量", "并且", "参观", "导游", "旅行", "景色", "地点", "方向", "到处", "文化", "游客", "美丽", "安排", "计划", "发现"], grammar: [
    { title: "并且", pattern: "情况一，并且 + 情况二", explanation: "并且连接两个递进或并列的信息。", example: "这座城市很美，并且交通方便。", examplePinyin: "Zhè zuò chéngshì hěn měi, bìngqiě jiāotōng fāngbiàn.", exampleMeaning: "Thành phố này đẹp, hơn nữa giao thông thuận tiện." },
    { title: "再……也……", pattern: "再 + 形容词 / 动词 + 也……", explanation: "再……也……表示程度或条件达到某种程度，结果仍不改变。", example: "地方再远，我也想去看看。", examplePinyin: "Dìfang zài yuǎn, wǒ yě xiǎng qù kànkan.", exampleMeaning: "Dù nơi đó xa đến đâu, tôi cũng muốn đến xem." },
    { title: "对于", pattern: "对于 + 对象，……", explanation: "对于引出讨论或评价所针对的对象。", example: "对于游客来说，地图很有用。", examplePinyin: "Duìyú yóukè lái shuō, dìtú hěn yǒuyòng.", exampleMeaning: "Đối với du khách, bản đồ rất hữu ích." },
    { title: "名量词重叠", pattern: "一 + 量词 + 一 + 量词 / 量词重叠", explanation: "量词重叠可表示逐个或每一个，具体意思看语境。", example: "导游带我们一处一处地参观。", examplePinyin: "Dǎoyóu dài wǒmen yí chù yí chù de cānguān.", exampleMeaning: "Hướng dẫn viên đưa chúng tôi tham quan từng nơi một." },
    { title: "相反", pattern: "前一种情况；相反，后一种情况", explanation: "相反引出与前文方向或结果相反的情况。", example: "他觉得路很近，相反，我觉得很远。", examplePinyin: "Tā juéde lù hěn jìn, xiāngfǎn, wǒ juéde hěn yuǎn.", exampleMeaning: "Anh ấy thấy đường gần, trái lại tôi thấy xa." }
  ], dialogue: [
    { speaker: "小雨", hanzi: "周末我们去郊区参观怎么样？", pinyin: "Zhōumò wǒmen qù jiāoqū cānguān zěnmeyàng?", meaning: "Cuối tuần chúng ta đi tham quan ngoại ô nhé?" },
    { speaker: "小夏", hanzi: "好啊。对于第一次去的人来说，最好找一位导游。", pinyin: "Hǎo a. Duìyú dì yí cì qù de rén lái shuō, zuìhǎo zhǎo yí wèi dǎoyóu.", meaning: "Được đấy. Với người đi lần đầu, tốt nhất nên tìm một hướng dẫn viên." },
    { speaker: "小雨", hanzi: "我已经看了地图，那里的景色很美，并且有很多地方可以参观。", pinyin: "Wǒ yǐjīng kàn le dìtú, nàlǐ de jǐngsè hěn měi, bìngqiě yǒu hěn duō dìfang kěyǐ cānguān.", meaning: "Tôi đã xem bản đồ rồi, cảnh ở đó đẹp và có nhiều nơi để tham quan." },
    { speaker: "小夏", hanzi: "那我们先商量路线，再安排时间吧。", pinyin: "Nà wǒmen xiān shāngliang lùxiàn, zài ānpái shíjiān ba.", meaning: "Vậy chúng ta bàn lộ trình trước, rồi sắp xếp thời gian nhé." }
  ], questions: [
    { kind: "choice", prompt: "小雨和小夏准备去哪里？", pinyin: "Xiǎo Yǔ hé Xiǎo Xià zhǔnbèi qù nǎlǐ?", options: ["郊区", "医院", "商场"], answer: "郊区", feedback: "小雨提议去郊区参观。" },
    { kind: "choice", prompt: "她们准备先做什么？", pinyin: "Tāmen zhǔnbèi xiān zuò shénme?", options: ["商量路线", "买沙发", "参加面试"], answer: "商量路线", feedback: "她们先商量路线，再安排时间。" }
  ] },
  { title: "喝着茶看京剧", start: 36, end: 49, topic: "京剧与传统艺术", objectives: ["介绍京剧演出和观众反应", "说明习惯与变化"], anchorWords: ["京剧", "演", "观众", "厚", "演出", "大概", "偶尔", "由", "进行", "随着", "演员", "艺术", "传统", "表演", "故事", "票", "精彩", "文化", "掌声", "舞台"], grammar: [
    { title: "大概", pattern: "大概 + 数量 / 判断", explanation: "大概表示估计，不把信息说成精确数字。", example: "演出大概两个小时。", examplePinyin: "Yǎnchū dàgài liǎng ge xiǎoshí.", exampleMeaning: "Buổi biểu diễn kéo dài khoảng hai tiếng." },
    { title: "偶尔", pattern: "偶尔 + 动作 / 情况", explanation: "偶尔表示某事发生的次数不多。", example: "我偶尔和爷爷去看京剧。", examplePinyin: "Wǒ ǒu'ěr hé yéye qù kàn jīngjù.", exampleMeaning: "Thỉnh thoảng tôi đi xem kinh kịch với ông." },
    { title: "由", pattern: "由 + 人 / 事物 + 动词", explanation: "由引出动作的执行者或事情的来源。", example: "这场演出由年轻演员表演。", examplePinyin: "Zhè chǎng yǎnchū yóu niánqīng yǎnyuán biǎoyǎn.", exampleMeaning: "Buổi diễn này do các diễn viên trẻ biểu diễn." },
    { title: "进行", pattern: "进行 + 活动 / 讨论 / 研究", explanation: "进行放在名词前，说明正在开展某项活动或工作。", example: "演出以后，观众进行了讨论。", examplePinyin: "Yǎnchū yǐhòu, guānzhòng jìnxíng le tǎolùn.", exampleMeaning: "Sau buổi diễn, khán giả đã thảo luận." },
    { title: "随着", pattern: "随着 + 变化，主句变化", explanation: "随着引出伴随发生的变化或条件。", example: "随着时间过去，他越来越喜欢京剧。", examplePinyin: "Suízhe shíjiān guòqù, tā yuèláiyuè xǐhuan jīngjù.", exampleMeaning: "Theo thời gian, anh ấy càng ngày càng thích kinh kịch." }
  ], dialogue: [
    { speaker: "小夏", hanzi: "你爷爷以前是京剧演员吗？", pinyin: "Nǐ yéye yǐqián shì jīngjù yǎnyuán ma?", meaning: "Ông bạn trước đây là diễn viên kinh kịch à?" },
    { speaker: "小雨", hanzi: "是的，他年轻时演过很多场，观众都很喜欢他。", pinyin: "Shì de, tā niánqīng shí yǎn guo hěn duō chǎng, guānzhòng dōu hěn xǐhuan tā.", meaning: "Đúng vậy, lúc trẻ ông diễn nhiều buổi, khán giả đều rất thích ông." },
    { speaker: "小夏", hanzi: "我偶尔也去看演出，不过有些故事听不太懂。", pinyin: "Wǒ ǒu'ěr yě qù kàn yǎnchū, búguò yǒuxiē gùshi tīng bú tài dǒng.", meaning: "Thỉnh thoảng tôi cũng đi xem, nhưng có vài câu chuyện nghe chưa hiểu lắm." },
    { speaker: "小雨", hanzi: "随着你多看几次，就会慢慢了解这种艺术。", pinyin: "Suízhe nǐ duō kàn jǐ cì, jiù huì mànmàn liǎojiě zhè zhǒng yìshù.", meaning: "Cứ xem thêm vài lần, bạn sẽ dần hiểu loại hình nghệ thuật này." },
    { speaker: "小夏", hanzi: "下次我请你喝茶，我们一起去。", pinyin: "Xià cì wǒ qǐng nǐ hē chá, wǒmen yìqǐ qù.", meaning: "Lần sau tôi mời bạn uống trà, chúng ta cùng đi nhé." }
  ], questions: [
    { kind: "choice", prompt: "小雨的爷爷以前做什么？", pinyin: "Xiǎo Yǔ de yéye yǐqián zuò shénme?", options: ["京剧演员", "导游", "医生"], answer: "京剧演员", feedback: "小雨说爷爷年轻时演过很多场京剧。" },
    { kind: "choice", prompt: "小雨说怎样才能慢慢了解京剧？", pinyin: "Xiǎo Yǔ shuō zěnyàng cái néng mànmàn liǎojiě jīngjù?", options: ["多看几次", "只看一张照片", "不听故事"], answer: "多看几次", feedback: "她说多看几次就会慢慢了解。" }
  ] },
  { title: "保护地球母亲", start: 50, end: 63, topic: "环保与生活", objectives: ["提出节约和环保做法", "说明行为对环境的影响"], anchorWords: ["出差", "毛巾", "牙膏", "重", "行", "省", "污染", "卫生间", "脏", "抱歉", "空", "盒子", "扔", "以", "速度", "保护", "环境", "地球", "资源", "塑料袋"], grammar: [
    { title: "够", pattern: "够 + 形容词 / 动词", explanation: "够表示达到所需的数量或程度，也可用于够不够。", example: "这个箱子够重了。", examplePinyin: "Zhège xiāngzi gòu zhòng le.", exampleMeaning: "Chiếc va-li này đủ nặng rồi." },
    { title: "以", pattern: "以 + 方式 / 标准 + 动词", explanation: "以引出做事的方式或采用的标准，常用于书面语。", example: "我们应该以实际行动保护环境。", examplePinyin: "Wǒmen yīnggāi yǐ shíjì xíngdòng bǎohù huánjìng.", exampleMeaning: "Chúng ta nên bảo vệ môi trường bằng hành động thực tế." },
    { title: "既然", pattern: "既然 + 已知情况，就……", explanation: "既然引出已知事实，后面说明由此作出的决定或结论。", example: "既然宾馆有毛巾，就不用带了。", examplePinyin: "Jìrán bīnguǎn yǒu máojīn, jiù búyòng dài le.", exampleMeaning: "Nếu khách sạn đã có khăn thì không cần mang theo." },
    { title: "于是", pattern: "原因 / 情况，于是 + 结果", explanation: "于是连接前后事件，表示后一个动作由前面情况引起。", example: "路上很堵，于是我们坐地铁去机场。", examplePinyin: "Lùshang hěn dǔ, yúshì wǒmen zuò dìtiě qù jīchǎng.", exampleMeaning: "Đường tắc nên chúng tôi đi tàu điện ngầm ra sân bay." },
    { title: "什么的", pattern: "名词 / 并列成分 + 什么的", explanation: "什么的放在列举内容后，表示还有其他同类事物。", example: "买毛巾、牙膏什么的都可以在附近找到。", examplePinyin: "Mǎi máojīn, yágāo shénme de dōu kěyǐ zài fùjìn zhǎodào.", exampleMeaning: "Khăn, kem đánh răng và những thứ tương tự đều có thể tìm thấy gần đây." }
  ], dialogue: [
    { speaker: "王静", hanzi: "你出差要带毛巾和牙膏吗？", pinyin: "Nǐ chūchāi yào dài máojīn hé yágāo ma?", meaning: "Bạn đi công tác có cần mang khăn và kem đánh răng không?" },
    { speaker: "李进", hanzi: "不用，宾馆都会提供。箱子已经够重了。", pinyin: "Búyòng, bīnguǎn dōu huì tígōng. Xiāngzi yǐjīng gòu zhòng le.", meaning: "Không cần, khách sạn đều cung cấp. Va-li đã đủ nặng rồi." },
    { speaker: "王静", hanzi: "我们不是一直说要保护环境吗？少带一次用品也能减少垃圾。", pinyin: "Wǒmen bú shì yìzhí shuō yào bǎohù huánjìng ma? Shǎo dài yí cì yòngpǐn yě néng jiǎnshǎo lājī.", meaning: "Chẳng phải chúng ta vẫn nói cần bảo vệ môi trường sao? Bớt mang đồ dùng một lần cũng giảm rác." },
    { speaker: "李进", hanzi: "你说得对。我会注意节约，也不乱扔东西。", pinyin: "Nǐ shuō de duì. Wǒ huì zhùyì jiéyuē, yě bú luàn rēng dōngxi.", meaning: "Bạn nói đúng. Tôi sẽ chú ý tiết kiệm và không vứt đồ bừa bãi." }
  ], questions: [
    { kind: "choice", prompt: "李进为什么不带毛巾和牙膏？", pinyin: "Lǐ Jìn wèishénme bú dài máojīn hé yágāo?", options: ["宾馆会提供", "他不出差", "他没有箱子"], answer: "宾馆会提供", feedback: "李进说宾馆会提供这些东西。" },
    { kind: "choice", prompt: "王静建议少带什么？", pinyin: "Wáng Jìng jiànyì shǎo dài shénme?", options: ["一次用品", "书和地图", "工作材料"], answer: "一次用品", feedback: "她认为少带一次用品可以减少垃圾。" }
  ] },
  { title: "教育孩子的艺术", start: 64, end: 79, topic: "孩子与好习惯", objectives: ["讨论家庭教育和习惯", "表达建议与提醒"], anchorWords: ["弹钢琴", "棒", "孙子", "寒假", "父亲", "孩子", "教育", "父母", "知识", "养成", "习惯", "练习", "优秀", "聪明", "可爱", "耐心", "帮助", "表演", "重要", "认真"], grammar: [
    { title: "想起来", pattern: "想起来 + 事情 / 人", explanation: "想起来表示记忆中的事情重新出现。", example: "我想起来了，孩子上次也表演过。", examplePinyin: "Wǒ xiǎngqǐlái le, háizi shàng cì yě biǎoyǎn guo.", exampleMeaning: "Tôi nhớ ra rồi, lần trước đứa trẻ cũng từng biểu diễn." },
    { title: "弄", pattern: "弄 + 名词 / 结果", explanation: "弄是口语动词，可表示处理、做成或造成某种结果。", example: "别把练习弄得太难。", examplePinyin: "Bié bǎ liànxí nòng de tài nán.", exampleMeaning: "Đừng làm bài luyện tập trở nên quá khó." },
    { title: "千万", pattern: "千万 + 要 / 别 + 动词", explanation: "千万用于提醒或劝告，语气较强。", example: "孩子练琴时，千万别催他。", examplePinyin: "Háizi liànqín shí, qiānwàn bié cuī tā.", exampleMeaning: "Khi trẻ luyện đàn, nhất định đừng thúc giục." },
    { title: "来", pattern: "让 / 请 + 人 + 来 + 动词", explanation: "来可放在兼语结构中，引出请某人做的动作。", example: "老师让孩子来介绍自己的习惯。", examplePinyin: "Lǎoshī ràng háizi lái jièshào zìjǐ de xíguàn.", exampleMeaning: "Giáo viên để đứa trẻ giới thiệu thói quen của mình." },
    { title: "左右", pattern: "数量 + 左右", explanation: "左右放在数量后，表示大约的数量或时间。", example: "他每天练琴一个小时左右。", examplePinyin: "Tā měitiān liànqín yí ge xiǎoshí zuǒyòu.", exampleMeaning: "Mỗi ngày cậu ấy luyện đàn khoảng một tiếng." }
  ], dialogue: [
    { speaker: "王静", hanzi: "那个一边弹钢琴一边唱歌的男孩是谁？表演得真棒！", pinyin: "Nàge yìbiān tán gāngqín yìbiān chànggē de nánháizi shì shéi? Biǎoyǎn de zhēn bàng!", meaning: "Cậu bé vừa đàn piano vừa hát kia là ai? Biểu diễn giỏi thật!" },
    { speaker: "李老师", hanzi: "是我孙子。他寒假前也表演过一次。", pinyin: "Shì wǒ sūnzi. Tā hánjià qián yě biǎoyǎn guo yí cì.", meaning: "Là cháu trai tôi. Trước kỳ nghỉ đông cậu ấy cũng từng biểu diễn một lần." },
    { speaker: "王静", hanzi: "他又聪明又可爱，你们是怎么教育他的？", pinyin: "Tā yòu cōngming yòu kě'ài, nǐmen shì zěnme jiàoyù tā de?", meaning: "Cậu ấy vừa thông minh vừa đáng yêu, mọi người giáo dục cậu ấy thế nào?" },
    { speaker: "李老师", hanzi: "父母每天帮助他养成练习的习惯，也给他很多鼓励。", pinyin: "Fùmǔ měitiān bāngzhù tā yǎngchéng liànxí de xíguàn, yě gěi tā hěn duō gǔlì.", meaning: "Cha mẹ giúp cậu ấy hình thành thói quen luyện tập mỗi ngày và động viên rất nhiều." }
  ], questions: [
    { kind: "choice", prompt: "男孩会做什么表演？", pinyin: "Nánháizi huì zuò shénme biǎoyǎn?", options: ["弹钢琴和唱歌", "做饺子", "踢足球"], answer: "弹钢琴和唱歌", feedback: "王静看到他一边弹钢琴一边唱歌。" },
    { kind: "choice", prompt: "父母怎样帮助男孩？", pinyin: "Fùmǔ zěnyàng bāngzhù nánháizi?", options: ["帮助他养成练习习惯", "替他做所有作业", "不让他表演"], answer: "帮助他养成练习习惯", feedback: "李老师说父母帮助他养成练习的习惯。" }
  ] },
  { title: "生活可以更美好", start: 80, end: 93, topic: "留学与未来计划", objectives: ["讨论出国学习的准备", "说明担心和解决办法"], anchorWords: ["博士", "签证", "报名", "表格", "传真", "号码", "硕士", "材料", "护照", "大学", "留学", "使馆", "联系", "申请", "成绩", "准备", "邀请", "机会", "将来", "打算"], grammar: [
    { title: "可", pattern: "可 + 形容词 / 动词", explanation: "可放在形容词或动词前表示程度高，也可作转折或强调。", example: "准备签证材料可不简单。", examplePinyin: "Zhǔnbèi qiānzhèng cáiliào kě bù jiǎndān.", exampleMeaning: "Chuẩn bị hồ sơ visa không hề đơn giản." },
    { title: "恐怕", pattern: "恐怕 + 判断 / 结果", explanation: "恐怕表示说话者对不利结果的推测或担心。", example: "材料今天寄不出，恐怕来不及。", examplePinyin: "Cáiliào jīntiān jì bu chū, kǒngpà láibují.", exampleMeaning: "Hôm nay không gửi hồ sơ được, e là không kịp." },
    { title: "到底", pattern: "疑问词 + 到底 + 谓语？", explanation: "到底放在疑问句中，加强追问语气。", example: "签证到底还需要什么材料？", examplePinyin: "Qiānzhèng dàodǐ hái xūyào shénme cáiliào?", exampleMeaning: "Rốt cuộc visa còn cần giấy tờ gì?" },
    { title: "拿……来说", pattern: "拿 + 例子 + 来说，……", explanation: "拿……来说引出一个例子来说明观点。", example: "拿报名表来说，每一项都要写清楚。", examplePinyin: "Ná bàomíngbiǎo lái shuō, měi yí xiàng dōu yào xiě qīngchu.", exampleMeaning: "Lấy đơn đăng ký làm ví dụ, mục nào cũng phải ghi rõ." },
    { title: "敢", pattern: "敢 + 动词", explanation: "敢表示有勇气或不害怕做某事。", example: "准备好了，我就敢去面试。", examplePinyin: "Zhǔnbèi hǎo le, wǒ jiù gǎn qù miànshì.", exampleMeaning: "Chuẩn bị xong là tôi dám đi phỏng vấn." }
  ], dialogue: [
    { speaker: "小雨", hanzi: "你马上硕士毕业了，将来有什么打算？", pinyin: "Nǐ mǎshàng shuòshì bìyè le, jiānglái yǒu shénme dǎsuàn?", meaning: "Bạn sắp tốt nghiệp thạc sĩ rồi, tương lai có dự định gì?" },
    { speaker: "小夏", hanzi: "我想出国读博士，最近一直在准备签证材料。", pinyin: "Wǒ xiǎng chūguó dú bóshì, zuìjìn yìzhí zài zhǔnbèi qiānzhèng cáiliào.", meaning: "Tôi muốn ra nước ngoài học tiến sĩ, gần đây vẫn luôn chuẩn bị hồ sơ visa." },
    { speaker: "小雨", hanzi: "护照和报名表都准备好了吗？", pinyin: "Hùzhào hé bàomíngbiǎo dōu zhǔnbèi hǎo le ma?", meaning: "Hộ chiếu và đơn đăng ký chuẩn bị xong cả chưa?" },
    { speaker: "小夏", hanzi: "护照有了，大学的邀请信还没收到，我下周打电话问问。", pinyin: "Hùzhào yǒu le, dàxué de yāoqǐngxìn hái méi shōudào, wǒ xià zhōu dǎ diànhuà wènwen.", meaning: "Có hộ chiếu rồi, thư mời của trường đại học chưa nhận được, tuần sau tôi gọi hỏi thử." },
    { speaker: "小雨", hanzi: "别担心，准备充分就敢去追自己的理想。", pinyin: "Bié dānxīn, zhǔnbèi chōngfèn jiù gǎn qù zhuī zìjǐ de lǐxiǎng.", meaning: "Đừng lo, chuẩn bị đầy đủ thì hãy dũng cảm theo đuổi lý tưởng của mình." }
  ], questions: [
    { kind: "choice", prompt: "小夏打算出国做什么？", pinyin: "Xiǎo Xià dǎsuàn chūguó zuò shénme?", options: ["读博士", "参加京剧演出", "开饭店"], answer: "读博士", feedback: "她说想出国读博士。" },
    { kind: "choice", prompt: "小夏还没收到什么？", pinyin: "Xiǎo Xià hái méi shōudào shénme?", options: ["大学邀请信", "护照", "报名表"], answer: "大学邀请信", feedback: "她还没有收到大学的邀请信。" }
  ] },
  { title: "人与自然", start: 94, end: 107, topic: "天气、动物与自然", objectives: ["描述季节和自然现象", "说明人与动物的相处"], anchorWords: ["凉快", "热闹", "云", "广播", "照", "倒", "毛", "抱", "干", "严格", "难受", "自然", "动物", "植物", "叶子", "气候", "森林", "天气", "长城", "游客"], grammar: [
    { title: "例", pattern: "例如 / 比如 + 例子", explanation: "例可用于举例，说明前面提到的类别或情况。", example: "有些动物很聪明，例如狗。", examplePinyin: "Yǒuxiē dòngwù hěn cōngming, lìrú gǒu.", exampleMeaning: "Một số loài động vật rất thông minh, ví dụ như chó." },
    { title: "干", pattern: "干 + 动词 / 名词", explanation: "干在口语中可表示做某事，具体意思要看后面的词。", example: "周末我们去森林干什么？", examplePinyin: "Zhōumò wǒmen qù sēnlín gàn shénme?", exampleMeaning: "Cuối tuần chúng ta đến rừng làm gì?" },
    { title: "超", pattern: "超 + 数量 / 标准 / 程度", explanation: "超表示超过某个范围、标准或程度。", example: "这种鸟的飞行速度超过每小时一百公里。", examplePinyin: "Zhè zhǒng niǎo de fēixíng sùdù chāoguò měi xiǎoshí yì bǎi gōnglǐ.", exampleMeaning: "Loài chim này bay nhanh hơn 100 km một giờ." },
    { title: "为了……而……", pattern: "为了 + 目的 + 而 + 行动", explanation: "为了引出目的，而连接为实现目的采取的行动。", example: "为了保护动物，我们不乱扔垃圾。", examplePinyin: "Wèile bǎohù dòngwù, wǒmen bú luàn rēng lājī.", exampleMeaning: "Để bảo vệ động vật, chúng ta không vứt rác bừa bãi." },
    { title: "仍然", pattern: "仍然 + 动词 / 形容词", explanation: "仍然表示情况持续，没有因为前面的变化而改变。", example: "天冷了，山上的树仍然很绿。", examplePinyin: "Tiān lěng le, shān shàng de shù réngrán hěn lǜ.", exampleMeaning: "Trời lạnh rồi nhưng cây trên núi vẫn xanh." }
  ], dialogue: [
    { speaker: "小夏", hanzi: "最近天气越来越凉快，看来秋天到了。", pinyin: "Zuìjìn tiānqì yuèláiyuè liángkuai, kànlái qiūtiān dào le.", meaning: "Gần đây thời tiết ngày càng mát, có vẻ mùa thu đến rồi." },
    { speaker: "安娜", hanzi: "随着气温降低，树上的叶子慢慢变黄。", pinyin: "Suízhe qìwēn jiàngdī, shù shàng de yèzi mànmàn biàn huáng.", meaning: "Khi nhiệt độ giảm, lá trên cây dần chuyển vàng." },
    { speaker: "小夏", hanzi: "你看天上的云，广播说今天可能有雨。", pinyin: "Nǐ kàn tiān shàng de yún, guǎngbō shuō jīntiān kěnéng yǒu yǔ.", meaning: "Nhìn mây trên trời kìa, đài phát thanh nói hôm nay có thể mưa." },
    { speaker: "安娜", hanzi: "那我们明天去森林散步，看看自然的变化。", pinyin: "Nà wǒmen míngtiān qù sēnlín sànbù, kànkan zìrán de biànhuà.", meaning: "Vậy ngày mai chúng ta đi dạo trong rừng, ngắm sự thay đổi của thiên nhiên." },
    { speaker: "小夏", hanzi: "好，也许还能看到小动物。", pinyin: "Hǎo, yěxǔ hái néng kàndào xiǎo dòngwù.", meaning: "Được, có lẽ còn có thể nhìn thấy động vật nhỏ." }
  ], questions: [
    { kind: "choice", prompt: "最近天气有什么变化？", pinyin: "Zuìjìn tiānqì yǒu shénme biànhuà?", options: ["越来越凉快", "越来越热", "一直下雪"], answer: "越来越凉快", feedback: "小夏说天气越来越凉快。" },
    { kind: "choice", prompt: "她们打算明天去哪里？", pinyin: "Tāmen dǎsuàn míngtiān qù nǎlǐ?", options: ["森林", "机场", "医院"], answer: "森林", feedback: "她们计划去森林散步。" }
  ] },
  { title: "科技与世界", start: 108, end: 121, topic: "科学、技术与信息", objectives: ["讨论科学读物和新技术", "表达是否能理解或完成"], anchorWords: ["降落", "火", "作者", "交通", "技术", "是否", "科学", "知识", "地球", "动物", "植物", "社会", "文化", "信息", "网站", "互联网", "传真", "消息", "飞机", "发明"], grammar: [
    { title: "是否", pattern: "是否 + 谓语", explanation: "是否表示‘是不是’，常用于较正式的问句或间接问题。", example: "我不知道这本书是否适合孩子。", examplePinyin: "Wǒ bù zhīdào zhè běn shū shìfǒu shìhé háizi.", exampleMeaning: "Tôi không biết quyển sách này có phù hợp với trẻ em không." },
    { title: "受不了", pattern: "受不了 + 情况 / 动作", explanation: "受不了表示难以忍受某种情况。", example: "声音太大，我有点儿受不了。", examplePinyin: "Shēngyīn tài dà, wǒ yǒudiǎnr shòubuliǎo.", exampleMeaning: "Âm thanh lớn quá, tôi hơi không chịu nổi." },
    { title: "接着", pattern: "动作一，接着 + 动作二", explanation: "接着表示后一个动作紧跟着前一个动作发生。", example: "先看说明，接着再打开机器。", examplePinyin: "Xiān kàn shuōmíng, jiēzhe zài dǎkāi jīqì.", exampleMeaning: "Xem hướng dẫn trước, tiếp đó mới bật máy." },
    { title: "除此以外", pattern: "除此以外，……", explanation: "除此以外补充前面没有提到的内容。", example: "书里介绍动物，除此以外还谈了交通。", examplePinyin: "Shū lǐ jièshào dòngwù, chú cǐ yǐwài hái tán le jiāotōng.", exampleMeaning: "Sách giới thiệu động vật, ngoài ra còn nói về giao thông." },
    { title: "把……叫作……", pattern: "把 + 对象 + 叫作 + 名称", explanation: "把……叫作……说明某对象被称为什么。", example: "人们把这种机器叫作机器人。", examplePinyin: "Rénmen bǎ zhè zhǒng jīqì jiàozuò jīqìrén.", exampleMeaning: "Người ta gọi loại máy này là người máy." }
  ], dialogue: [
    { speaker: "孙月", hanzi: "女儿总问飞机怎么起飞和降落，我有时不知道怎么回答。", pinyin: "Nǚ'ér zǒng wèn fēijī zěnme qǐfēi hé jiàngluò, wǒ yǒushí bù zhīdào zěnme huídá.", meaning: "Con gái tôi thường hỏi máy bay cất cánh và hạ cánh thế nào, đôi khi tôi không biết trả lời." },
    { speaker: "王静", hanzi: "我看到一本介绍科学知识的书，内容很有意思。", pinyin: "Wǒ kàndào yì běn jièshào kēxué zhīshi de shū, nèiróng hěn yǒuyìsi.", meaning: "Tôi thấy một quyển sách giới thiệu kiến thức khoa học, nội dung rất thú vị." },
    { speaker: "孙月", hanzi: "这本书适合小孩子读吗？", pinyin: "Zhè běn shū shìhé xiǎoháizi dú ma?", meaning: "Quyển sách này phù hợp cho trẻ nhỏ đọc không?" },
    { speaker: "王静", hanzi: "语言简单，介绍了地球、动物、植物和交通技术。", pinyin: "Yǔyán jiǎndān, jièshào le dìqiú, dòngwù, zhíwù hé jiāotōng jìshù.", meaning: "Ngôn ngữ đơn giản, giới thiệu về Trái Đất, động vật, thực vật và công nghệ giao thông." },
    { speaker: "孙月", hanzi: "太好了，我想买一本和女儿一起看。", pinyin: "Tài hǎo le, wǒ xiǎng mǎi yì běn hé nǚ'ér yìqǐ kàn.", meaning: "Tốt quá, tôi muốn mua một quyển để cùng con gái đọc." }
  ], questions: [
    { kind: "choice", prompt: "孙月的女儿常问什么？", pinyin: "Sūn Yuè de nǚ'ér cháng wèn shénme?", options: ["飞机怎么起飞和降落", "京剧怎么表演", "饺子怎么包"], answer: "飞机怎么起飞和降落", feedback: "她总问飞机怎样起飞和降落。" },
    { kind: "choice", prompt: "书里介绍哪些内容？", pinyin: "Shū lǐ jièshào nǎxiē nèiróng?", options: ["地球、动物、植物和交通", "家具和价格", "考试和语法"], answer: "地球、动物、植物和交通", feedback: "王静列出了书里的科学主题。" }
  ] },
  { title: "生活的味道", start: 122, end: 134, topic: "日常生活与感受", objectives: ["填写申请表和处理日常事务", "叙述意外及应对办法"], anchorWords: ["学期", "出生", "性别", "道歉", "打印", "复印", "饺子", "刀", "破", "脱", "理发", "包子", "零钱", "生活", "申请", "表格", "地址", "联系电话", "粗心", "重新"], grammar: [
    { title: "疑问代词任指", pattern: "疑问代词 + 都 / 也……", explanation: "疑问代词可表示任指，说明任何人、时间或地点都一样。", example: "有什么问题都可以问老师。", examplePinyin: "Yǒu shénme wèntí dōu kěyǐ wèn lǎoshī.", exampleMeaning: "Có vấn đề gì cũng có thể hỏi giáo viên." },
    { title: "上", pattern: "动词 + 上", explanation: "上放在部分动词后表示达到、成功进入或开始某状态。", example: "他终于赶上了公共汽车。", examplePinyin: "Tā zhōngyú gǎnshàng le gōnggòng qìchē.", exampleMeaning: "Cuối cùng anh ấy cũng kịp xe buýt." },
    { title: "出来", pattern: "动词 + 出来", explanation: "出来可表示从内到外，也可表示通过动作得到结果。", example: "我把地址写出来了。", examplePinyin: "Wǒ bǎ dìzhǐ xiě chūlái le.", exampleMeaning: "Tôi đã viết địa chỉ ra." },
    { title: "总的来说", pattern: "总的来说，……", explanation: "总的来说概括前面的内容并给出总体判断。", example: "总的来说，这学期过得很充实。", examplePinyin: "Zǒng de lái shuō, zhè xuéqī guò de hěn chōngshí.", exampleMeaning: "Nói chung, học kỳ này trôi qua rất bổ ích." },
    { title: "在于", pattern: "关键 / 问题 + 在于 + 内容", explanation: "在于说明关键所在或原因。", example: "问题在于我把号码写错了。", examplePinyin: "Wèntí zàiyú wǒ bǎ hàomǎ xiě cuò le.", exampleMeaning: "Vấn đề là tôi đã viết sai số." }
  ], dialogue: [
    { speaker: "马克", hanzi: "老师，您好！我想下个学期继续学习，还需要重新申请吗？", pinyin: "Lǎoshī, nín hǎo! Wǒ xiǎng xià ge xuéqī jìxù xuéxí, hái xūyào chóngxīn shēnqǐng ma?", meaning: "Thưa thầy/cô, em muốn tiếp tục học kỳ tới, có cần đăng ký lại không ạ?" },
    { speaker: "高老师", hanzi: "需要。请填写表格，出生年月、性别和联系地址都要写清楚。", pinyin: "Xūyào. Qǐng tiánxiě biǎogé, chūshēng niányuè, xìngbié hé liánxì dìzhǐ dōu yào xiě qīngchu.", meaning: "Cần. Hãy điền mẫu đơn, ghi rõ ngày sinh, giới tính và địa chỉ liên hệ." },
    { speaker: "马克", hanzi: "不好意思，我把联系电话写错了，能再给我一张表吗？", pinyin: "Bù hǎoyìsi, wǒ bǎ liánxì diànhuà xiě cuò le, néng zài gěi wǒ yì zhāng biǎo ma?", meaning: "Xin lỗi, tôi viết sai số điện thoại liên hệ, có thể cho tôi một tờ mẫu khác không?" },
    { speaker: "高老师", hanzi: "没关系，我帮你打印一张新的。", pinyin: "Méi guānxi, wǒ bāng nǐ dǎyìn yì zhāng xīn de.", meaning: "Không sao, tôi giúp bạn in một tờ mới." }
  ], questions: [
    { kind: "choice", prompt: "马克为什么需要重新填写表格？", pinyin: "Mǎkè wèishénme xūyào chóngxīn tiánxiě biǎogé?", options: ["把联系电话写错了", "忘了买饺子", "要去机场"], answer: "把联系电话写错了", feedback: "他说联系电话写错了。" },
    { kind: "choice", prompt: "高老师会怎么帮助他？", pinyin: "Gāo lǎoshī huì zěnme bāngzhù tā?", options: ["打印一张新表", "替他理发", "寄一张机票"], answer: "打印一张新表", feedback: "高老师说会帮他打印一张新的表格。" }
  ] },
  { title: "路上的风景", start: 135, end: 148, topic: "出行与路途", objectives: ["了解航班和出行安排", "说明路线、时间和变化"], anchorWords: ["加油站", "航班", "推迟", "高速公路", "登机牌", "首都", "长江", "长江大桥", "首都机场", "出发", "方向", "机场", "公里", "时间", "短信", "提前", "路上", "交通", "推迟", "来得及"], grammar: [
    { title: "动词 + 着 + 动词 + 着", pattern: "V着V着，……", explanation: "重叠结构表示动作持续过程中发生了后面的变化。", example: "开着开着，车突然没油了。", examplePinyin: "Kāizhe kāizhe, chē tūrán méi yóu le.", exampleMeaning: "Đang lái xe thì xe đột nhiên hết xăng." },
    { title: "一……就……", pattern: "一 + 动作一，就 + 动作二", explanation: "一……就……表示前一个动作一发生，后一个动作马上发生。", example: "我一到机场就给你发短信。", examplePinyin: "Wǒ yí dào jīchǎng jiù gěi nǐ fā duǎnxìn.", exampleMeaning: "Tôi vừa đến sân bay là nhắn tin cho bạn." },
    { title: "究竟", pattern: "究竟 + 疑问句", explanation: "究竟用于疑问句，表示追问原因、情况或结果。", example: "航班究竟几点起飞？", examplePinyin: "Hángbān jiūjìng jǐ diǎn qǐfēi?", exampleMeaning: "Rốt cuộc chuyến bay cất cánh lúc mấy giờ?" },
    { title: "起来", pattern: "动词 + 起来", explanation: "起来可表示动作开始，也可表示由动作带来的状态或评价。", example: "这条路走起来很方便。", examplePinyin: "Zhè tiáo lù zǒu qǐlái hěn fāngbiàn.", exampleMeaning: "Con đường này đi lại rất thuận tiện." },
    { title: "动词 + 起", pattern: "动词 + 起 + 数量 / 事物", explanation: "起可用于某些动词后，表示开始或提到某件事。", example: "说起旅行，他最喜欢坐火车。", examplePinyin: "Shuōqǐ lǚxíng, tā zuì xǐhuan zuò huǒchē.", exampleMeaning: "Nói đến du lịch, anh ấy thích đi tàu hỏa nhất." }
  ], dialogue: [
    { speaker: "朋友", hanzi: "去机场的路上有加油站吗？", pinyin: "Qù jīchǎng de lùshang yǒu jiāyóuzhàn ma?", meaning: "Trên đường ra sân bay có trạm xăng không?" },
    { speaker: "小张", hanzi: "过了长江大桥往右拐就有，大概四公里。", pinyin: "Guò le Chángjiāng Dàqiáo wǎng yòu guǎi jiù yǒu, dàgài sì gōnglǐ.", meaning: "Qua cầu Trường Giang rẽ phải là có, khoảng bốn cây số." },
    { speaker: "朋友", hanzi: "你去首都的航班几点？推迟了吗？", pinyin: "Nǐ qù shǒudū de hángbān jǐ diǎn? Tuīchí le ma?", meaning: "Chuyến bay đến thủ đô của bạn lúc mấy giờ? Có bị hoãn không?" },
    { speaker: "小张", hanzi: "本来是十点，机场通知推迟一小时，时间还来得及。", pinyin: "Běnlái shì shí diǎn, jīchǎng tōngzhī tuīchí yì xiǎoshí, shíjiān hái láidejí.", meaning: "Ban đầu là 10 giờ, sân bay báo hoãn một tiếng, vẫn còn kịp giờ." },
    { speaker: "朋友", hanzi: "到了首都机场以后给我发短信。", pinyin: "Dào le Shǒudū Jīchǎng yǐhòu gěi wǒ fā duǎnxìn.", meaning: "Đến sân bay thủ đô rồi thì nhắn tin cho tôi nhé." }
  ], questions: [
    { kind: "choice", prompt: "从长江大桥到加油站怎么走？", pinyin: "Cóng Chángjiāng Dàqiáo dào jiāyóuzhàn zěnme zǒu?", options: ["往右拐", "往左拐", "一直往南"], answer: "往右拐", feedback: "小张说过桥后往右拐就有加油站。" },
    { kind: "choice", prompt: "航班推迟了多长时间？", pinyin: "Hángbān tuīchí le duō cháng shíjiān?", options: ["一小时", "半小时", "两小时"], answer: "一小时", feedback: "机场通知航班推迟一小时。" }
  ] }
];

// The complete HSK4 search bank remains standardHskVocabulary. Only numbered
// glossary tokens that OCR matched exactly to that bank are attached to lessons;
// unmatched OCR tokens are left out instead of being assigned by topic.
const vocabHints: string[][] = [
  ["爱情", "法律", "俩", "印象", "深", "熟悉", "不仅", "性格", "开玩笑", "从来", "最好", "共同", "适合", "幸福", "浪漫", "感情", "约会", "结婚", "关系", "友谊", "兴趣", "爱好"],
  ["适应", "交", "平时", "逛", "短信", "正好", "聚会", "联系", "差不多", "专门", "毕业", "麻烦", "误会", "诚实", "互相", "友好", "交流", "放心", "打招呼", "邀请"],
  ["挺", "紧张", "信心", "能力", "招聘", "提供", "负责", "本来", "应聘", "材料", "符合", "通知", "经理", "面试", "工资", "职位", "招聘会", "决定", "要求"],
  ["提", "以为", "份", "完全", "赚", "调查", "原来", "计划", "提前", "保证", "提醒", "乱", "收入", "加班", "安排", "选择", "经验", "努力"],
  ["家具", "沙发", "打折", "价格", "质量", "肯定", "流行", "顺便", "台", "光", "实在", "制冷", "效果", "现金", "冰箱", "信用卡", "顾客", "划算"],
  ["果汁", "售货员", "袜子", "打扰", "竟然", "西红柿", "百分之", "倍", "皮肤", "好处", "尝", "新鲜", "超市", "购物", "便宜", "贵", "商品"],
  ["流血", "擦", "气候", "估计", "咳嗽", "严重", "窗户", "空气", "抽烟", "动作", "帅", "出现", "后悔", "来不及", "反对", "医生", "护士", "锻炼", "健康"],
  ["巧克力", "亲戚", "伤心", "使", "心情", "愉快", "景色", "放松", "压力", "回忆", "发生", "成为", "只要", "美丽", "感动", "礼物", "希望"],
  ["饼干", "难道", "得", "坚持", "放弃", "主意", "网球", "国际", "轻松", "赢", "随便", "汗", "通过", "减肥", "运动", "比赛", "目标", "成功"],
  ["礼拜天", "空儿", "母亲", "不过", "永远", "方向", "优秀", "硕士", "翻译", "确实", "兴奋", "标准", "看来", "由于", "比如", "理想", "选择", "生活"],
  ["流利", "厉害", "语法", "准确", "词语", "连", "阅读", "来得及", "复杂", "只好", "填空", "猜", "否则", "交流", "提高", "复习", "词典", "方法", "答案", "考试"],
  ["规定", "死", "可惜", "全部", "也许", "商量", "并且", "参观", "旅行", "景色", "地点", "游客", "文化", "安排", "计划", "地图", "导游", "美丽"],
  ["京剧", "演", "观众", "厚", "演出", "大概", "偶尔", "由", "进行", "随着", "演员", "艺术", "传统", "表演", "故事", "精彩", "票", "舞台", "掌声"],
  ["出差", "毛巾", "牙膏", "重", "行", "省", "污染", "卫生间", "脏", "抱歉", "空", "盒子", "扔", "以", "速度", "保护", "环境", "地球", "资源", "塑料袋"],
  ["弹钢琴", "棒", "孙子", "寒假", "父亲", "孩子", "教育", "父母", "知识", "养成", "习惯", "练习", "聪明", "可爱", "耐心", "帮助", "表演", "鼓励"],
  ["博士", "签证", "报名", "表格", "传真", "号码", "硕士", "材料", "护照", "大学", "留学", "使馆", "申请", "成绩", "准备", "邀请", "机会", "将来", "打算"],
  ["凉快", "热闹", "云", "广播", "照", "倒", "毛", "抱", "干", "严格", "难受", "自然", "动物", "植物", "叶子", "气候", "森林", "游客", "季节"],
  ["降落", "火", "作者", "交通", "技术", "是否", "科学", "知识", "地球", "动物", "植物", "社会", "文化", "信息", "网站", "互联网", "传真", "消息", "飞机", "发明"],
  ["学期", "出生", "性别", "道歉", "打印", "复印", "饺子", "刀", "破", "脱", "理发", "包子", "零钱", "申请", "表格", "地址", "联系电话", "粗心", "重新"],
  ["加油站", "航班", "推迟", "高速公路", "登机牌", "首都", "长江", "长江大桥", "首都机场", "出发", "机场", "公里", "短信", "路上", "交通", "来得及", "时间"]
];

const meaningTopics: Array<{ lesson: number; words: string[] }> = [
  { lesson: 0, words: ["tình yêu", "yêu", "kết hôn", "cưới", "người yêu", "lãng mạn", "hạnh phúc", "tình cảm", "sở thích", "bạn đời"] },
  { lesson: 1, words: ["bạn bè", "bạn", "làm quen", "liên hệ", "tụ họp", "gặp gỡ", "thân thiết", "trung thực", "quan hệ", "giao tiếp"] },
  { lesson: 2, words: ["phỏng vấn", "tuyển dụng", "tuyển", "ứng tuyển", "nhân viên", "năng lực", "hồ sơ", "thông báo", "công ty", "nghề nghiệp"] },
  { lesson: 3, words: ["kiếm tiền", "thu nhập", "tiền lương", "đổi việc", "công việc", "kế hoạch", "tăng ca", "làm thêm", "nhắc nhở", "trách nhiệm"] },
  { lesson: 4, words: ["đồ nội thất", "ghế sofa", "giá cả", "chất lượng", "giảm giá", "tủ lạnh", "tiền mặt", "mua sắm", "sản phẩm", "tiết kiệm"] },
  { lesson: 5, words: ["nhân viên bán hàng", "cà chua", "nước ép", "siêu thị", "giảm giá", "mua sắm", "khách hàng", "đắt", "rẻ", "tỷ lệ", "phần trăm"] },
  { lesson: 6, words: ["bác sĩ", "bệnh", "ho", "sức khỏe", "cơ thể", "khí hậu", "không khí", "hút thuốc", "đau", "bệnh viện", "y tá"] },
  { lesson: 7, words: ["tâm trạng", "buồn", "vui", "sô-cô-la", "cảnh sắc", "thư giãn", "áp lực", "kỷ niệm", "hạnh phúc", "cảm động"] },
  { lesson: 8, words: ["giảm cân", "tập thể dục", "quần vợt", "thể thao", "mồ hôi", "thi đấu", "chiến thắng", "vận động", "cân nặng"] },
  { lesson: 9, words: ["tiêu chuẩn", "hạnh phúc", "lý tưởng", "mục tiêu", "cuộc sống", "tương lai", "thành công", "gia đình", "ước mơ"] },
  { lesson: 10, words: ["đọc", "ngữ pháp", "từ vựng", "bài đọc", "điền", "đáp án", "ôn tập", "từ điển", "học tập", "thi cử"] },
  { lesson: 11, words: ["tham quan", "du lịch", "hướng dẫn viên", "du khách", "phong cảnh", "địa điểm", "bản đồ", "thành phố", "văn hóa", "trải nghiệm"] },
  { lesson: 12, words: ["kinh kịch", "diễn viên", "khán giả", "biểu diễn", "sân khấu", "nghệ thuật", "truyền thống", "vở diễn", "câu chuyện"] },
  { lesson: 13, words: ["bảo vệ", "môi trường", "ô nhiễm", "Trái Đất", "tiết kiệm", "rác", "tài nguyên", "nhựa", "vệ sinh", "thùng rác"] },
  { lesson: 14, words: ["giáo dục", "trẻ em", "con cái", "cha mẹ", "thói quen", "cháu trai", "đàn piano", "luyện tập", "dạy dỗ", "học sinh"] },
  { lesson: 15, words: ["tiến sĩ", "thạc sĩ", "visa", "hộ chiếu", "đăng ký", "du học", "đại học", "bằng cấp", "tốt nghiệp", "tương lai"] },
  { lesson: 16, words: ["thiên nhiên", "mây", "thời tiết", "mùa", "động vật", "thực vật", "rừng", "lá cây", "khí hậu", "mưa"] },
  { lesson: 17, words: ["khoa học", "kỹ thuật", "công nghệ", "internet", "mạng", "thông tin", "website", "tác giả", "giao thông", "phát minh"] },
  { lesson: 18, words: ["cuộc sống", "sinh ra", "giới tính", "xin lỗi", "in", "sao chép", "bánh bao", "bánh chẻo", "cắt tóc", "tiền lẻ", "địa chỉ"] },
  { lesson: 19, words: ["sân bay", "chuyến bay", "đường cao tốc", "thẻ lên máy bay", "trạm xăng", "thủ đô", "cầu", "sông", "lộ trình", "hoãn"] }
];

const topicIndex = new Map<string, number>();
vocabHints.forEach((words, lesson) => words.forEach((word) => {
  if (!topicIndex.has(word)) topicIndex.set(word, lesson);
}));

const hsk4Words = standardHskVocabulary.filter((item) => item.sourceLevels?.includes("HSK 4"));
const vocabularyByLesson: VocabularyItem[][] = Array.from({ length: 20 }, () => []);
const assignedVocabulary = new Set<string>();

function preferredLesson(item: VocabularyItem): number | undefined {
  const direct = topicIndex.get(item.hanzi);
  if (direct !== undefined) return direct;
  const meaning = item.meaning.toLocaleLowerCase();
  for (const topic of meaningTopics) {
    if (topic.words.some((hint) => meaning.includes(hint.toLocaleLowerCase()))) return topic.lesson;
  }
  return undefined;
}

// Anchor terms follow lesson-opening glossary samples; remaining level words are
// matched by their Vietnamese meanings and then balanced across course themes.
for (const item of hsk4Words) {
  if (assignedVocabulary.has(item.id)) continue;
  const lesson = preferredLesson(item);
  if (lesson !== undefined) {
    vocabularyByLesson[lesson].push(item);
    assignedVocabulary.add(item.id);
  }
}
for (const item of hsk4Words) {
  if (assignedVocabulary.has(item.id)) continue;
  let lesson = 0;
  for (let i = 1; i < vocabularyByLesson.length; i += 1) {
    if (vocabularyByLesson[i].length < vocabularyByLesson[lesson].length) lesson = i;
  }
  vocabularyByLesson[lesson].push(item);
  assignedVocabulary.add(item.id);
}

// The full level word bank remains available to search. Lesson vocabulary below
// uses visually checked glossary entries, including OCR corrections and three
// inline textbook terms that do not occur in the standard bank.
const verifiedTextbookWordLists: string[][] = [
  ["法律", "俩", "印象", "深", "熟悉", "不仅", "性格", "开玩笑", "从来", "最好", "共同", "适合", "幸福", "生活", "刚", "够", "接受", "浪漫", "语法", "来自"],
  ["适应", "交", "平时", "短信", "正好", "聚会", "联系", "毕业", "好像", "重新", "尽管", "真正", "友谊", "逛", "差不多", "专门", "麻烦"],
  ["挺", "紧张", "信心", "本", "应聘", "材料", "符合", "通知", "律师", "专业", "另外", "收入", "提供", "负责", "安排"],
  ["提", "以为", "份", "完全", "调查", "原来", "计划", "提前", "保证", "乱", "生意", "谈", "积累", "经验", "提醒"],
  ["家具", "沙发", "价格", "质量", "流行", "顺便", "台", "光", "实在", "效果", "现金", "葡萄", "艺术", "味道", "实际", "打折", "制冷", "邀请", "优点"],
  ["果汁", "售货员", "打扰", "百分之", "倍", "好处", "尝", "轻", "方面", "值得", "活动", "内", "免费", "修理", "袜子", "竟然", "西红柿"],
  ["擦", "气候", "严重", "窗户", "空气", "动作", "帅", "出现", "后悔", "来不及", "大夫", "植物", "研究", "超过", "估计", "咳嗽", "抽烟", "散步", "流血"],
  ["亲戚", "伤心", "使", "心情", "愉快", "景色", "放松", "压力", "回忆", "发生", "成为", "只要", "师傅", "距离", "耐心", "巧克力", "大使馆"],
  ["难道", "得", "放弃", "主意", "国际", "轻松", "赢", "随便", "汗", "通过", "篇", "作家", "当", "可是", "正确", "理想", "坚持", "网球"],
  ["母亲", "不过", "方向", "优秀", "硕士", "翻译", "确实", "兴奋", "拉", "建议", "职业", "关键", "发展", "躺", "礼拜天", "永远", "将来", "困"],
  ["厉害", "准确", "词语", "连", "阅读", "来得及", "复杂", "只好", "填空", "猜", "否则", "各", "无论", "杂志", "著名", "页", "增加", "盒子"],
  ["规定", "死", "可惜", "全部", "也许", "商量", "并且", "盐", "保护", "作用", "节", "详细", "解释", "对于", "叶子", "活泼"],
  ["京剧", "演员", "厚", "演出", "大概", "遍", "偶尔", "吃惊", "基础", "表演", "正常", "申请", "有趣", "开心", "继续", "由", "讨论"],
  ["出差", "毛巾", "牙膏", "重", "行", "省", "污染", "卫生间", "脏", "抱歉", "空", "扔", "以", "速度", "地球", "既然", "停", "得意", "目的", "出生", "饺子"],
  ["弹钢琴", "棒", "孙子", "寒假", "父亲", "响", "醒", "赶", "厕所", "批评", "弄", "管理", "打针", "表扬", "千万", "怀疑", "高速公路", "合格", "干杯", "究竟"],
  ["博士", "签证", "报名", "表格", "传真", "号码", "参观", "激动", "小伙子", "记者", "代表", "恐怕", "失望", "郊区", "到底", "呀", "导游", "礼貌", "原谅"],
  ["凉快", "热闹", "云", "广播", "照", "倒", "毛", "抱", "干", "严格", "难受", "趟", "放暑假", "老虎", "人口", "排队"],
  ["降落", "作者", "交通", "技术", "是否", "秒", "方式", "受不了", "日记", "安全", "密码", "允许", "座", "桥", "危险", "接着", "警察", "矿泉水"],
  ["学期", "性别", "道歉", "打印", "复印", "刀", "破", "脱", "理发", "包子", "零钱", "打招呼", "戴", "眼镜", "国籍", "抬", "胳膊", "转"],
  ["加油站", "航班", "推迟", "登机牌", "首都", "旅行", "可怜", "对面", "烤鸭", "祝贺", "民族", "打扮", "笑话", "存", "钥匙", "高速公路", "合格", "干杯", "究竟", "怪"]
];

const verifiedTextbookExtrasByHanzi: Record<string, VocabularyItem> = {"制冷":{"id":"standard-hsk-4-textbook-extra-制冷","hanzi":"制冷","pinyin":"zhìlěng","meaning":"làm lạnh, ướp lạnh","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"]},"流血":{"id":"standard-hsk-4-textbook-extra-流血","hanzi":"流血","pinyin":"liúxiě","meaning":"chảy máu","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"]},"怪":{"id":"standard-hsk-4-textbook-extra-怪","hanzi":"怪","pinyin":"guài","meaning":"rất, khá","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"]},"成":{"id":"workbook-00601","hanzi":"成","pinyin":"chéng","meaning":"thành, hoàn thành","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 2"],"sourceReferences":[{"level":"HSK 2","row":64}],"examples":[{"hanzi":"他终于取得了成功。","pinyin":"tā zhōngyú qǔdé le chénggōng 。","meaning":"Cuối cùng anh ấy cũng thành công."}],"hanviet":"Thành"},"空儿":{"id":"workbook-01785","hanzi":"空儿","pinyin":"kòngr","meaning":"Kong'er","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 3"],"sourceReferences":[{"level":"HSK 3","row":471}],"examples":[{"hanzi":"你有空儿吗？","pinyin":"","meaning":"Bạn có rảnh không?"}]},"缺":{"id":"workbook-01932","hanzi":"缺","pinyin":"quē","meaning":"thiếu","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 3"],"sourceReferences":[{"level":"HSK 3","row":625}],"examples":[{"hanzi":"他身体缺少锻炼。","pinyin":"","meaning":"Anh ấy thiếu vận động."}]},"定":{"id":"workbook-02432","hanzi":"定","pinyin":"dìng","meaning":"Chắc Chắn","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"],"sourceReferences":[{"level":"HSK 4","row":193}]},"反":{"id":"workbook-02467","hanzi":"反","pinyin":"fǎn","meaning":"Đối Diện","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"],"sourceReferences":[{"level":"HSK 4","row":229}]},"无法":{"id":"workbook-02979","hanzi":"无法","pinyin":"wú fǎ","meaning":"Không Thể","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 4"],"sourceReferences":[{"level":"HSK 4","row":765}]},"饼":{"id":"workbook-04808","hanzi":"饼","pinyin":"bǐng","meaning":"Bánh Ngọt","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 5"],"sourceReferences":[{"level":"HSK 5","row":1338}]},"广":{"id":"workbook-05049","hanzi":"广","pinyin":"guǎng","meaning":"Rộng","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 5"],"sourceReferences":[{"level":"HSK 5","row":1597}]},"暖":{"id":"workbook-05252","hanzi":"暖","pinyin":"nuǎn","meaning":"Ấm","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 5"],"sourceReferences":[{"level":"HSK 5","row":1830}]},"护":{"id":"workbook-06118","hanzi":"护","pinyin":"hù","meaning":"Bảo vệ","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 6"],"sourceReferences":[{"level":"HSK 6","row":387}],"englishMeaning":"protect; shield"},"勺":{"id":"workbook-06444","hanzi":"勺","pinyin":"sháo","meaning":"Thìa","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 6"],"sourceReferences":[{"level":"HSK 6","row":719}],"englishMeaning":"spoon"},"招":{"id":"workbook-06765","hanzi":"招","pinyin":"zhāo","meaning":"lừa","partOfSpeech":"","example":"","examplePinyin":"","exampleMeaning":"","sourceLevels":["HSK 6"],"sourceReferences":[{"level":"HSK 6","row":1050}],"englishMeaning":"recruit; trick; attract; beckon"}};

const vocabularyByHanzi = new Map(standardHskVocabulary.map((item) => [item.hanzi, item]));
Object.values(verifiedTextbookExtrasByHanzi).forEach((item) => vocabularyByHanzi.set(item.hanzi, item));
const verifiedTextbookVocabularyByLesson = verifiedTextbookWordLists.map((words) =>
  words.flatMap((hanzi) => {
    const item = vocabularyByHanzi.get(hanzi);
    return item ? [item] : [];
  })
);
const allVerifiedTextbookHanzi = new Set(verifiedTextbookVocabularyByLesson.flatMap((items) => items.map((item) => item.hanzi)));
const lessonVocabularyByLesson = verifiedTextbookVocabularyByLesson.map((textbookItems, lessonIndex) => {
  return [
    ...textbookItems.map((item) => ({ item, sourceKind: "textbook" as const })),
    ...vocabularyByLesson[lessonIndex]
      .filter((item) => !allVerifiedTextbookHanzi.has(item.hanzi))
      .map((item) => ({ item, sourceKind: "syllabus-supplement" as const }))
  ];
});
type VocabExample = { hanzi: string; pinyin: string; meaning: string; kind?: "usage" | "pattern-practice"; sourceKind?: "textbook" | "workbook" | "app-authored" };
const lesson1UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson1Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson2UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson2Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson3UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson3Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson4UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson4Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson5UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson5Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson6UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson6Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson7UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson7Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson8UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson8Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson9UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson9Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson10UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson10Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson11UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson11Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lesson12UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lesson12Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lessons13to16UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lessons13to16Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lessons17to20UsageExamplesByWord = new Map(Object.entries(standardHskCourseLevel4Lessons17to20Examples)
  .map(([key, examples]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), examples]));
const lessons1to6and8to11UsageExamplesByLesson = new Map(Object.entries(standardHskCourseLevel4Lessons1to6and8to11Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, values]) => [key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, ""), values]))] as const));

// This is a small static subset copied from hskWorkbookVocabulary.ts. Keeping
// it inline avoids loading the full workbook vocabulary module at runtime.
const workbookExamplesByHanzi: Record<string, VocabExample[]> = {"表演":[{"hanzi":"她在表演节目。","pinyin":"Tā zài biǎoyǎn jiémù.","meaning":"Cô ấy đang biểu diễn chương trình."}],"出现":[{"hanzi":"她突然出现在门口。","pinyin":"tā tūrán chūxiàn zài ménkǒu 。","meaning":"Cô ấy đột ngột xuất hiện ở cửa."},{"hanzi":"我们出现了问题。","pinyin":"Wǒmen chūxiàn le wèntí.","meaning":"Chúng tôi gặp vấn đề rồi."}],"词语":[{"hanzi":"这些词语的意思很相近。","pinyin":"zhèxiē cíyǔ de yìsi hěn xiāngjìn 。","meaning":"Các từ này có nghĩa tương tự."},{"hanzi":"我喜欢学习新词语。","pinyin":"Wǒ xǐhuān xuéxí xīn cíyǔ.","meaning":"Tôi thích học từ mới."}],"低":[{"hanzi":"水位很低。","pinyin":"shuǐwèi hěn dī 。","meaning":"Mực nước rất thấp."},{"hanzi":"他的声音很低。","pinyin":"Tā de shēngyīn hěn dī.","meaning":"Giọng anh ấy rất nhỏ."}],"敢":[{"hanzi":"我敢说你是对的。","pinyin":"Wǒ gǎn shuō nǐ shì duì de.","meaning":"Tôi dám nói bạn đúng."}],"举行":[{"hanzi":"会议将在明天举行。","pinyin":"huìyì jiàng zài míngtiān jǔxíng 。","meaning":"Cuộc họp sẽ diễn ra vào ngày mai."},{"hanzi":"学校将举行运动会。","pinyin":"Xuéxiào jiāng jǔxíng yùndònghuì.","meaning":"Trường sẽ tổ chức đại hội thể thao."}],"相同":[{"hanzi":"他们的想法相同。","pinyin":"tāmen de xiǎngfǎ xiāngtóng 。","meaning":"Ý kiến của họ giống nhau."},{"hanzi":"我们的看法相同。","pinyin":"Wǒmen de kànfǎ xiāngtóng.","meaning":"Quan điểm của chúng tôi giống nhau."}],"云":[{"hanzi":"天上的云很漂亮。","pinyin":"tiānshàng de yún hěnpiāoliàng 。","meaning":"Mây trên trời rất đẹp."},{"hanzi":"天上的云很美。","pinyin":"Tiānshàng de yún hěn měi.","meaning":"Mây trên trời rất đẹp."}],"作用":[{"hanzi":"这药有很好的作用。","pinyin":"zhèyào yǒu hěn hǎo de zuòyòng 。","meaning":"Thuốc này có tác dụng rất tốt."},{"hanzi":"这个词的作用是什么？","pinyin":"Zhège cí de zuòyòng shì shénme?","meaning":"Tác dụng của từ này là gì?"}],"爱情":[{"hanzi":"他们的爱情故事很感人。","pinyin":"tāmen de àiqínggùshi hěn gǎnrén 。","meaning":"Câu chuyện tình yêu của họ rất cảm động."}],"安全":[{"hanzi":"这个地方很安全。","pinyin":"zhège dìfāng hěn ānquán 。","meaning":"Nơi này rất an toàn."}],"包子":[{"hanzi":"他早餐吃了两个包子。","pinyin":"tā zǎocān chī le liǎnggè bāozi 。","meaning":"Anh ấy ăn hai chiếc bánh bao vào bữa sáng."}],"报名":[{"hanzi":"我已经报名参加了。","pinyin":"wǒ yǐjīng bàomíng cānjiā le 。","meaning":"Tôi đã đăng ký tham gia rồi."}],"比如":[{"hanzi":"比如说，苹果和香蕉都是水果。","pinyin":"bǐrúshuō ， píngguǒ hé xiāngjiāo dū shì shuǐguǒ 。","meaning":"Ví dụ như, táo và chuối đều là trái cây."}],"遍":[{"hanzi":"我看了一遍又一遍。","pinyin":"wǒ kàn le yībiàn yòu yībiàn 。","meaning":"Tôi đã xem đi xem lại nhiều lần."}],"表示":[{"hanzi":"他表示同意。","pinyin":"tā biǎoshìtóngyì 。","meaning":"Anh ấy thể hiện sự đồng ý."},{"hanzi":"他表示同意这个计划。","pinyin":"Tā biǎoshì tóngyì zhège jìhuà.","meaning":"Anh ấy thể hiện đồng ý với kế hoạch này."}],"不过":[{"hanzi":"他很忙，不过他还是来了。","pinyin":"tā hěn máng ， bùguò tā háishi lái le 。","meaning":"Anh ấy rất bận, nhưng vẫn đến."}],"部分":[{"hanzi":"他只完成了一部分任务。","pinyin":"tā zhǐ wánchéng le yībùfen rènwu 。","meaning":"Anh ấy chỉ hoàn thành một phần nhiệm vụ."}],"参观":[{"hanzi":"我们参观了博物馆。","pinyin":"wǒmen cānguān le bówùguǎn 。","meaning":"Chúng tôi đã tham quan bảo tàng."}],"差不多":[{"hanzi":"我们差不多同一个时间到达。","pinyin":"wǒmen chàbuduō tóngyīge shíjiān dàodá 。","meaning":"Chúng tôi đến cùng thời gian."}],"场":[{"hanzi":"他在足球场踢球。","pinyin":"tā zài zúqiúchǎng tīqiú 。","meaning":"Anh ấy đang chơi bóng trên sân bóng."},{"hanzi":"比赛在操场上举行。","pinyin":"bǐsài zài cāochǎng shàng jǔxíng.","meaning":"Trận đấu được tổ chức trên sân chơi."}],"超过":[{"hanzi":"超过一半的人同意了。","pinyin":"chāoguò yībàn de rén tóngyì le 。","meaning":"Hơn một nửa số người đã đồng ý."}],"成为":[{"hanzi":"他想成为一名医生。","pinyin":"tā xiǎng chéngwéi yīmíng yīshēng 。","meaning":"Anh ấy muốn trở thành một bác sĩ."}],"重新":[{"hanzi":"我们需要重新开始这个项目。","pinyin":"wǒmen xūyào chóngxīn kāishǐ zhège xiàngmù 。","meaning":"Chúng tôi cần bắt đầu lại dự án này."}],"出发":[{"hanzi":"我们早上八点出发。","pinyin":"wǒmen zǎoshang bādiǎn chūfā 。","meaning":"Chúng tôi xuất phát lúc 8 giờ sáng."}],"出生":[{"hanzi":"他出生在北京。","pinyin":"tā chūshēng zài běijīng 。","meaning":"Anh ấy sinh ra ở Bắc Kinh."}],"厨房":[{"hanzi":"厨房很干净。","pinyin":"Chúfáng hěn gānjìng.","meaning":"Nhà bếp rất sạch."}],"打印":[{"hanzi":"请帮我打印这份文件。","pinyin":"qǐng bāng wǒ dǎyìn zhèfèn wénjiàn 。","meaning":"Vui lòng in giúp tôi tài liệu này."}],"当":[{"hanzi":"当我到家的时候，天已经黑了。","pinyin":"dāng wǒ dào jiā de shíhou ， tiān yǐjīng hēi le 。","meaning":"Khi tôi về nhà, trời đã tối."}],"当时":[{"hanzi":"我当时并不知道他会来。","pinyin":"wǒ dàngshí bìngbùzhīdào tāhuìlái 。","meaning":"Khi đó tôi không biết anh ấy sẽ đến."}],"到处":[{"hanzi":"到处都是人。","pinyin":"dàochù dū shì rén 。","meaning":"Khắp nơi đều là người."}],"倒":[{"hanzi":"他把水倒在了杯子里。","pinyin":"tā bǎ shuǐ dǎo zài le bēizi lǐ 。","meaning":"Anh ấy rót nước vào ly."}],"地点":[{"hanzi":"这个地点很好。","pinyin":"zhège dìdiǎn hěn hǎo 。","meaning":"Địa điểm này rất tốt."}],"地球":[{"hanzi":"地球是我们的家园。","pinyin":"dìqiú shì wǒmen de jiāyuán 。","meaning":"Trái đất là ngôi nhà của chúng ta."}],"掉":[{"hanzi":"手机掉在地上了。","pinyin":"shǒujī diào zài dìshang le 。","meaning":"Điện thoại rơi xuống đất."}],"动作":[{"hanzi":"他做动作很灵活。","pinyin":"tā zuò dòngzuò hěn línghuó 。","meaning":"Anh ấy thực hiện động tác rất linh hoạt."}],"短信":[{"hanzi":"我发了一条短信给她。","pinyin":"wǒfā le yītiáo duǎnxìn gěi tā 。","meaning":"Tôi đã gửi một tin nhắn cho cô ấy."}],"对话":[{"hanzi":"他们之间的对话很有意思。","pinyin":"tāmen zhījiān de duìhuà hěn yǒuyìsi 。","meaning":"Cuộc đối thoại giữa họ rất thú vị."}],"对面":[{"hanzi":"超市就在对面。","pinyin":"chāoshì jiù zài duìmiàn 。","meaning":"Siêu thị ở ngay đối diện."}],"方法":[{"hanzi":"这是一种有效的方法。","pinyin":"zhèshì yīzhǒng yǒuxiào de fāngfǎ 。","meaning":"Đây là một phương pháp hiệu quả."}],"方面":[{"hanzi":"在各个方面都很优秀。","pinyin":"zài gègèfāngmiàn dū hěn yōuxiù 。","meaning":"Xuất sắc trong mọi khía cạnh."}],"方向":[{"hanzi":"你知道怎么去那个方向吗？","pinyin":"nǐ zhīdào zěnme qù nàgè fāngxiàng ma ？","meaning":"Bạn có biết đi đến hướng đó không?"}],"份":[{"hanzi":"这是我的份。","pinyin":"zhè shì wǒ de fèn 。","meaning":"Đây là phần của tôi."}],"改变":[{"hanzi":"我想改变我的生活。","pinyin":"wǒ xiǎng gǎibiàn wǒ de shēnghuó 。","meaning":"Tôi muốn thay đổi cuộc sống của mình."}],"干杯":[{"hanzi":"为我们的友谊干杯！","pinyin":"wéi wǒmen de yǒuyì gānbēi ！","meaning":"Chúc mừng tình bạn của chúng ta!"}],"感动":[{"hanzi":"他的话让我感动。","pinyin":"tā dehuà ràng wǒ gǎndòng 。","meaning":"Lời nói của anh ấy khiến tôi cảm động."}],"感觉":[{"hanzi":"我感觉很疲惫。","pinyin":"wǒ gǎnjué hěn píbèi 。","meaning":"Tôi cảm thấy rất mệt."}],"感谢":[{"hanzi":"我感谢你帮助我。","pinyin":"wǒ gǎnxiè nǐ bāngzhù wǒ 。","meaning":"Tôi cảm ơn bạn đã giúp tôi."}],"干":[{"hanzi":"我今天有很多事情要干","pinyin":"wǒ jīntiān yǒu hěnduō shìqing yào gān","meaning":"Hôm nay tôi có nhiều việc phải làm"}],"刚":[{"hanzi":"我刚到这里。","pinyin":"wǒgāng dào zhèlǐ 。","meaning":"Tôi vừa mới đến đây."}],"公里":[{"hanzi":"这个地方离市中心有十公里。","pinyin":"zhège dìfāng lí shìzhōngxīn yǒu shígōnglǐ 。","meaning":"Nơi này cách trung tâm thành phố 10 km."}],"够":[{"hanzi":"这个钱够我用。","pinyin":"zhège qiángòu wǒ yòng 。","meaning":"Số tiền này đủ để tôi dùng."}],"故意":[{"hanzi":"他故意迟到了。","pinyin":"tā gùyì chídào le 。","meaning":"Anh ấy cố tình đến muộn."}],"顾客":[{"hanzi":"店里有很多顾客。","pinyin":"diànlǐ yǒu hěnduō gùkè 。","meaning":"Trong cửa hàng có nhiều khách hàng."}],"广告":[{"hanzi":"我看到一个有趣的广告。","pinyin":"wǒ kàndào yīgè yǒuqù de guǎnggào 。","meaning":"Tôi thấy một quảng cáo thú vị."}],"国际":[{"hanzi":"这是一个国际会议。","pinyin":"zhèshì yīgè guójì huìyì 。","meaning":"Đây là một hội nghị quốc tế."}],"果汁":[{"hanzi":"请给我一杯果汁。","pinyin":"Qǐng gěi wǒ yī bēi guǒzhī.","meaning":"Vui lòng cho tôi một ly nước ép."}],"好处":[{"hanzi":"多运动有很多好处。","pinyin":"duō yùndòng yǒu hěnduō hǎochu 。","meaning":"Tập thể dục có nhiều lợi ích."}],"好像":[{"hanzi":"她好像不太高兴。","pinyin":"tā hǎoxiàng bù tàigāoxīng 。","meaning":"Cô ấy có vẻ không vui lắm."}],"合适":[{"hanzi":"这件衣服很合适。","pinyin":"zhèjiàn yīfú hěn héshì 。","meaning":"Chiếc áo này rất vừa vặn."}],"互联网":[{"hanzi":"互联网改变了我们的生活方式。","pinyin":"Hùliánwǎng gǎibiàn le wǒmen de shēnghuó fāngshì.","meaning":"Internet đã thay đổi cách sống của chúng ta."}],"活动":[{"hanzi":"我们参加了很多活动。","pinyin":"wǒmen cānjiā le hěnduō huódòng 。","meaning":"Chúng tôi tham gia nhiều hoạt động."}],"计划":[{"hanzi":"我有一个计划。","pinyin":"wǒ yǒu yīgè jìhuà 。","meaning":"Tôi có một kế hoạch."}],"假":[{"hanzi":"我们放假了。","pinyin":"wǒmen fàngjià le 。","meaning":"Chúng ta đã nghỉ lễ."}],"交":[{"hanzi":"我们要交作业。","pinyin":"wǒmen yàojiāo zuòyè 。","meaning":"Chúng ta phải nộp bài tập."}],"交通":[{"hanzi":"这里的交通很方便。","pinyin":"zhèlǐ de jiāotōng hěn fāngbiàn 。","meaning":"Giao thông ở đây rất thuận tiện."}],"饺子":[{"hanzi":"我喜欢吃饺子。","pinyin":"wǒ xǐhuan chījiǎozi 。","meaning":"Tôi thích ăn bánh bao."}],"教育":[{"hanzi":"教育是改变人生的关键。","pinyin":"jiàoyù shì gǎibiàn rénshēng de guānjiàn 。","meaning":"Giáo dục là chìa khóa để thay đổi cuộc đời."}],"接受":[{"hanzi":"我接受你的建议。","pinyin":"wǒ jiēshòu nǐ de jiànyì 。","meaning":"Tôi chấp nhận ý kiến của bạn."}],"接着":[{"hanzi":"他接着说了很多有趣的事情。","pinyin":"tā jiēzhe shuō le hěnduō yǒuqù de shìqing 。","meaning":"Anh ấy tiếp tục nói nhiều điều thú vị."}],"结果":[{"hanzi":"结果很令人满意。","pinyin":"jiéguǒ hěn lìngrénmǎnyì 。","meaning":"Kết quả rất hài lòng."},{"hanzi":"结果显示他的努力没有白费。","pinyin":"Jiéguǒ xiǎnshì tā de nǔlì méiyǒu báifèi.","meaning":"Kết quả cho thấy nỗ lực của anh ấy không uổng phí."}],"进行":[{"hanzi":"会议正在进行中。","pinyin":"huìyì zhèngzài jìnxíng zhōng 。","meaning":"Cuộc họp đang diễn ra."}],"经历":[{"hanzi":"这是一段难忘的经历。","pinyin":"Zhè shì yī duàn nánwàng de jīnglì.","meaning":"Đây là một trải nghiệm khó quên."}],"举":[{"hanzi":"请举手发言。","pinyin":"qǐng jǔshǒufāyán 。","meaning":"Xin hãy giơ tay phát biểu."}],"开玩笑":[{"hanzi":"他总是开玩笑。","pinyin":"tā zǒngshì kāiwánxiào 。","meaning":"Anh ấy luôn thích đùa giỡn."}],"开心":[{"hanzi":"这件事让我很开心。","pinyin":"zhèjiàn shì ràng wǒ hěn kāixīn 。","meaning":"Việc này làm tôi rất vui."}],"看法":[{"hanzi":"我对这个问题有不同的看法。","pinyin":"wǒ duì zhège wèntí yǒu bùtóng de kànfǎ 。","meaning":"Tôi có quan điểm khác về vấn đề này."}],"科学":[{"hanzi":"科学是探索未知的过程。","pinyin":"kēxué shì tànsuǒ wèizhī de guòchéng 。","meaning":"Khoa học là quá trình khám phá điều chưa biết."}],"可是":[{"hanzi":"我很忙，可是我会来。","pinyin":"wǒ hěn máng ， kěshì wǒhuì lái 。","meaning":"Tôi rất bận, nhưng tôi sẽ đến."}],"空气":[{"hanzi":"外面的空气很新鲜。","pinyin":"wàimiàn de kōngqì hěn xīnxiān 。","meaning":"Không khí bên ngoài rất trong lành."}],"拉":[{"hanzi":"他拉着我的手。","pinyin":"tālāzhe wǒ de shǒu 。","meaning":"Anh ấy nắm tay tôi."}],"来自":[{"hanzi":"我来自中国。","pinyin":"wǒ láizì zhōngguó 。","meaning":"Tôi đến từ Trung Quốc."}],"理想":[{"hanzi":"我的理想是成为一名医生。","pinyin":"wǒ de lǐxiǎng shì chéngwéi yīmíng yīshēng 。","meaning":"ước mơ của tôi là trở thành một bác sĩ."}],"例如":[{"hanzi":"例如苹果和香蕉。","pinyin":"lìrú píngguǒ hé xiāngjiāo 。","meaning":"Ví dụ như táo và chuối."}],"凉快":[{"hanzi":"这里的夏天非常凉快。","pinyin":"zhèlǐ de xiàtiān fēicháng liángkuai 。","meaning":"Mùa hè ở đây rất mát mẻ."}],"留":[{"hanzi":"请留下你的名字。","pinyin":"qǐngliúxià nǐ de míngzì 。","meaning":"Xin hãy để lại tên của bạn."}],"流利":[{"hanzi":"他的中文说得很流利。","pinyin":"tā de zhōngwén shuō dé hěn liúlì 。","meaning":"Anh ấy nói tiếng Trung rất lưu loát."}],"流行":[{"hanzi":"这首歌很流行。","pinyin":"zhè shǒugē hěn liúxíng 。","meaning":"Bài hát này rất phổ biến."}],"旅行":[{"hanzi":"我喜欢旅行。","pinyin":"wǒ xǐhuan lǚxíng 。","meaning":"Tôi thích đi du lịch."}],"满":[{"hanzi":"他的心里满是幸福。","pinyin":"tā de xīnli mǎnshì xìngfú 。","meaning":"Trái tim anh đầy hạnh phúc."}],"毛":[{"hanzi":"她的狗毛很柔软。","pinyin":"tā de gǒu máo hěn róuruǎn 。","meaning":"Lông của chó cô ấy rất mềm."}],"目的":[{"hanzi":"旅行的目的是放松。","pinyin":"lǚxíng de mùdì shì fàngsōng 。","meaning":"Mục đích của chuyến đi là để thư giãn."}],"难受":[{"hanzi":"这件事让我感到难受。","pinyin":"zhèjiàn shì ràng wǒ gǎndào nánshòu 。","meaning":"Việc này làm tôi cảm thấy khó chịu."}],"弄":[{"hanzi":"他弄坏了我的电脑。","pinyin":"tā nònghuàile wǒ de diànnǎo 。","meaning":"Anh ấy làm hỏng máy tính của tôi."}],"排队":[{"hanzi":"我们在排队买票。","pinyin":"wǒmen zài páiduì mǎipiào 。","meaning":"Chúng tôi đang xếp hàng mua vé."}],"脾气":[{"hanzi":"他的脾气很暴躁。","pinyin":"Tā de píqì hěn bàozào.","meaning":"Anh ấy có tính khí rất nóng nảy."}],"篇":[{"hanzi":"这篇文章很有趣。","pinyin":"zhè piānwénzhāng hěn yǒuqù 。","meaning":"Bài viết này rất thú vị."}],"平时":[{"hanzi":"我平时早起。","pinyin":"wǒ píngshí zǎoqǐ 。","meaning":"Tôi thường dậy sớm."}],"葡萄":[{"hanzi":"我喜欢吃葡萄。","pinyin":"Wǒ xǐhuān chī pútáo.","meaning":"Tôi thích ăn nho."}],"普通话":[{"hanzi":"他会说普通话。","pinyin":"tāhuì shuō pǔtōnghuà 。","meaning":"Anh ấy biết nói tiếng phổ thông."},{"hanzi":"他说普通话说得很流利。","pinyin":"Tā shuō Pǔtōnghuà shuō de hěn liúlì.","meaning":"Anh ấy nói tiếng Phổ thông rất lưu loát."}],"其中":[{"hanzi":"其中有很多有趣的事情。","pinyin":"qízhōng yǒu hěnduō yǒuqù de shìqing 。","meaning":"Trong đó có nhiều điều thú vị."}],"轻":[{"hanzi":"这个包很轻。","pinyin":"zhège bāo hěn qīng 。","meaning":"Cái túi này rất nhẹ."}],"取":[{"hanzi":"请取下你的外套。","pinyin":"qǐngqǔ xià nǐ de wàitào 。","meaning":"Xin hãy cởi áo khoác của bạn ra."}],"全部":[{"hanzi":"我全部都读过。","pinyin":"wǒ quánbù dū dúguò 。","meaning":"Tôi đã đọc tất cả."}],"入口":[{"hanzi":"这是商店的入口。","pinyin":"zhèshì shāngdiàn de rùkǒu 。","meaning":"Đây là lối vào cửa hàng."}],"商量":[{"hanzi":"我们可以商量一下。","pinyin":"wǒmen kěyǐ shāngliàngyīxià 。","meaning":"Chúng ta có thể thảo luận một chút."}],"生活":[{"hanzi":"他的生活很幸福。","pinyin":"tā de shēnghuó hěn xìngfú 。","meaning":"Cuộc sống của anh ấy rất hạnh phúc."}],"省":[{"hanzi":"这个省的风景非常美丽。","pinyin":"zhège shěng de fēngjǐng fēicháng měilì 。","meaning":"Cảnh đẹp của tỉnh này rất tuyệt vời."},{"hanzi":"我省了一些钱。","pinyin":"wǒshěng le yīxiē qián 。","meaning":"Tôi đã tiết kiệm một chút tiền."}],"十分":[{"hanzi":"我十分喜欢这部电影。","pinyin":"wǒ shífēn xǐhuan zhèbù diànyǐng 。","meaning":"Tôi rất thích bộ phim này."}],"实际":[{"hanzi":"实际情况比我们想象的要复杂。","pinyin":"shíjì qíngkuàng bǐ wǒmen xiǎngxiàng de yào fùzá 。","meaning":"Tình hình thực tế phức tạp hơn chúng ta tưởng."}],"实在":[{"hanzi":"这实在是太好了！","pinyin":"zhè shízài shì tàihǎole ！","meaning":"Thực sự là quá tốt!"}],"使":[{"hanzi":"他使我非常生气。","pinyin":"Tā shǐ wǒ fēicháng shēngqì.","meaning":"Anh ất làm tôi cực kỳ tức giận."}],"使用":[{"hanzi":"请使用这个工具。","pinyin":"qǐng shǐyòng zhège gōngjù 。","meaning":"Xin hãy sử dụng công cụ này."}],"收":[{"hanzi":"请把信收好。","pinyin":"qǐng bǎ xìnshōu hǎo 。","meaning":"Xin hãy giữ bức thư cẩn thận."}],"收入":[{"hanzi":"他的收入很高。","pinyin":"tā de shōurù hěn gāo 。","meaning":"Thu nhập của anh ấy rất cao."}],"受到":[{"hanzi":"他受到大家的欢迎。","pinyin":"tā shòudào dàjiā de huānyíng 。","meaning":"Anh ấy được mọi người chào đón."}],"数字":[{"hanzi":"你能告诉我这个数字吗？","pinyin":"nǐ néng gàosu wǒ zhège shùzì ma ？","meaning":"Bạn có thể cho tôi biết con số này không?"}],"顺利":[{"hanzi":"希望你们的旅行顺利。","pinyin":"xīwàng nǐmen de lǚxíng shùnlì 。","meaning":"Hy vọng chuyến đi của các bạn thuận lợi."}],"说明":[{"hanzi":"请给我详细的说明。","pinyin":"qǐng gěi wǒ xiángxì de shuōmíng 。","meaning":"Xin hãy cho tôi hướng dẫn chi tiết."}],"随便":[{"hanzi":"请随便坐。","pinyin":"qǐng suíbiàn zuò 。","meaning":"Xin cứ ngồi thoải mái."}],"所有":[{"hanzi":"所有的学生都参加了活动。","pinyin":"suǒyǒu de xuésheng dū cānjiā le huódòng 。","meaning":"Tất cả học sinh đều tham gia hoạt động."}],"态度":[{"hanzi":"我喜欢她的态度。","pinyin":"wǒ xǐhuan tā de tàidu 。","meaning":"Tôi thích thái độ của cô ấy."}],"糖":[{"hanzi":"我不喜欢吃糖。","pinyin":"Wǒ bù xǐhuān chī táng.","meaning":"Tôi không thích ăn kẹo."}],"特点":[{"hanzi":"这本书的特点是情节紧凑。","pinyin":"zhè běnshū de tèdiǎn shì qíngjié jǐncòu 。","meaning":"Đặc điểm của cuốn sách này là cốt truyện chặt chẽ."}],"提":[{"hanzi":"请你提一下这个问题。","pinyin":"qǐng nǐ tí yīxià zhège wèntí 。","meaning":"Xin bạn hãy nêu vấn đề này."}],"条件":[{"hanzi":"这个工作有一些特殊的条件。","pinyin":"zhège gōngzuò yǒu yīxiē tèshū de tiáojiàn 。","meaning":"Công việc này có một số điều kiện đặc biệt."}],"停":[{"hanzi":"请停车。","pinyin":"qǐng tíngchē 。","meaning":"Xin hãy dừng lại."}],"挺":[{"hanzi":"我觉得这个地方挺好的。","pinyin":"wǒ juéde zhège dìfāng tǐng hǎo de 。","meaning":"Tôi thấy nơi này khá tốt."}],"通过":[{"hanzi":"我们通过了考试。","pinyin":"wǒmen tōngguò le kǎoshì 。","meaning":"Chúng tôi đã vượt qua kỳ thi."}],"通知":[{"hanzi":"请你通知他这个消息。","pinyin":"qǐng nǐ tōngzhī tā zhège xiāoxi 。","meaning":"Xin hãy thông báo cho anh ấy tin này."}],"同时":[{"hanzi":"她同时学习两门语言。","pinyin":"tā tóngshí xuéxí liǎngmén yǔyán 。","meaning":"Cô ấy học hai ngôn ngữ cùng một lúc."}],"推":[{"hanzi":"我推门进来了。","pinyin":"wǒ tuīmén jìnlái le 。","meaning":"Tôi đẩy cửa vào."}],"完全":[{"hanzi":"他完全理解了这个问题。","pinyin":"tā wánquán lǐjiě le zhège wèntí 。","meaning":"Anh ấy hoàn toàn hiểu vấn đề này."}],"网球":[{"hanzi":"我每天早上打网球。","pinyin":"wǒ měitiān zǎoshang dǎwǎngqiú 。","meaning":"Tôi chơi tennis mỗi sáng."}],"网站":[{"hanzi":"这个网站提供很多学习资源。","pinyin":"zhège wǎngzhàn tígōng hěnduō xuéxí zīyuán 。","meaning":"Trang web này cung cấp nhiều tài liệu học tập."}],"味道":[{"hanzi":"这道菜的味道很好。","pinyin":"zhè dàocài de wèidao hěn hǎo 。","meaning":"Món ăn này có hương vị rất ngon."}],"温度":[{"hanzi":"今天的温度很高。","pinyin":"jīntiān de wēndù hěn gāo 。","meaning":"Nhiệt độ hôm nay rất cao."}],"响":[{"hanzi":"电话响了。","pinyin":"diànhuàxiǎng le 。","meaning":"Điện thoại đổ chuông."}],"小说":[{"hanzi":"我喜欢看小说。","pinyin":"wǒ xǐhuan kàn xiǎoshuō 。","meaning":"Tôi thích đọc tiểu thuyết."}],"笑话":[{"hanzi":"他的笑话很好笑。","pinyin":"tā de xiàohuà hěn hǎoxiào 。","meaning":"Truyện cười của anh ấy rất vui."}],"心情":[{"hanzi":"今天我的心情很好。","pinyin":"jīntiān wǒ de xīnqíng hěn hǎo 。","meaning":"Hôm nay tâm trạng tôi rất tốt."}],"信息":[{"hanzi":"他给我发了一个信息。","pinyin":"tā gěiwǒfā le yīgè xìnxī 。","meaning":"Anh ấy gửi cho tôi một tin nhắn."}],"信心":[{"hanzi":"我对自己充满信心。","pinyin":"wǒ duì zìjǐ chōngmǎnxìnxīn 。","meaning":"Tôi tràn đầy niềm tin vào bản thân."}],"行":[{"hanzi":"你说的办法很行。","pinyin":"nǐ shuō de bànfǎ hěnxíng 。","meaning":"Cách của bạn rất ổn."}],"修理":[{"hanzi":"我的自行车需要修理。","pinyin":"Wǒ de zìxíngchē xūyào xiūlǐ.","meaning":"Xe đạp của tôi cần sửa chữa."}],"许多":[{"hanzi":"他有许多朋友。","pinyin":"tā yǒu xǔduō péngyou 。","meaning":"Anh ấy có nhiều bạn bè."}],"学期":[{"hanzi":"这个学期有很多课程。","pinyin":"zhège xuéqī yǒu hěnduō kèchéng 。","meaning":"Học kỳ này có nhiều khóa học."}],"眼镜":[{"hanzi":"他戴着一副眼镜。","pinyin":"Tā dài zhe yī fù yǎnjìng.","meaning":"Anh ấy đang đeo một chiếc kính."}],"样子":[{"hanzi":"他的样子很可爱。","pinyin":"tā de yàngzi hěn kěài 。","meaning":"Anh ấy trông rất dễ thương."}],"也许":[{"hanzi":"他也许不来了。","pinyin":"tā yěxǔ bùlái le 。","meaning":"Anh ấy có thể sẽ không đến."}],"页":[{"hanzi":"请打开书的第十页。","pinyin":"qǐng dǎkāi shū de dìshí yè 。","meaning":"Hãy mở trang 10 của sách."}],"以为":[{"hanzi":"我以为你不会来。","pinyin":"wǒ yǐwéi nǐ bùhuì lái 。","meaning":"Tôi tưởng rằng bạn sẽ không đến."},{"hanzi":"我以为你不来了。","pinyin":"Wǒ yǐwéi nǐ bù lái le.","meaning":"Tôi tưởng rằng bạn không đến."}],"意见":[{"hanzi":"我有不同的意见。","pinyin":"wǒ yǒu bùtóng de yìjiàn 。","meaning":"Tôi có ý kiến khác."}],"永远":[{"hanzi":"我们永远是朋友。","pinyin":"wǒmen yǒngyuǎn shì péngyou 。","meaning":"Chúng ta mãi mãi là bạn."}],"友好":[{"hanzi":"他对人很友好。","pinyin":"tā duì rén hěn yǒuhǎo 。","meaning":"Anh ấy rất thân thiện với mọi người."}],"语言":[{"hanzi":"学习一门新的语言很有趣。","pinyin":"xuéxí yīmén xīn de yǔyán hěn yǒuqù 。","meaning":"Học một ngôn ngữ mới rất thú vị."}],"原来":[{"hanzi":"原来你也在这里。","pinyin":"yuánlái nǐ yě zài zhèlǐ 。","meaning":"Thì ra bạn cũng ở đây."}],"原因":[{"hanzi":"这是他离开的原因。","pinyin":"zhè shì tā líkāi de yuányīn 。","meaning":"Đây là lý do anh ấy rời đi."}],"咱们":[{"hanzi":"咱们一起去吧。","pinyin":"zánmen yīqǐ qù bā 。","meaning":"Chúng mình cùng đi nhé."}],"脏":[{"hanzi":"他的衣服很脏。","pinyin":"tā de yīfú hěnzàng 。","meaning":"Quần áo của anh ấy rất bẩn."}],"真正":[{"hanzi":"他是真正的朋友。","pinyin":"tā shì zhēnzhèng de péngyou 。","meaning":"Anh ấy là một người bạn thật sự."}],"正常":[{"hanzi":"这是正常现象。","pinyin":"zhèshì zhèngcháng xiànxiàng 。","meaning":"Đây là hiện tượng bình thường."}],"正好":[{"hanzi":"我正好有空。","pinyin":"wǒ zhènghǎo yǒukòng 。","meaning":"Tôi vừa khéo rảnh."}],"正确":[{"hanzi":"这个答案是正确的。","pinyin":"zhège dáàn shì zhèngquè de 。","meaning":"Câu trả lời này là đúng."}],"知识":[{"hanzi":"他的知识很丰富。","pinyin":"tā de zhīshi hěn fēngfù 。","meaning":"Kiến thức của anh ấy rất phong phú."}],"直接":[{"hanzi":"请直接告诉我。","pinyin":"qǐng zhíjiē gàosu wǒ 。","meaning":"Vui lòng nói thẳng với tôi."}],"只要":[{"hanzi":"只要努力，就会成功。","pinyin":"zhǐyào nǔlì ， jiù huì chénggōng 。","meaning":"Chỉ cần cố gắng, bạn sẽ thành công."}],"重":[{"hanzi":"这个包很重。","pinyin":"zhège bāo hěnzhòng 。","meaning":"Cái túi này rất nặng."}],"重点":[{"hanzi":"他抓住了重点。","pinyin":"tā zhuāzhù le zhòngdiǎn 。","meaning":"Anh ấy nắm bắt được trọng điểm."}],"重视":[{"hanzi":"他很重视这件事。","pinyin":"tā hěn zhòngshì zhèjiàn shì 。","meaning":"Anh ấy rất coi trọng việc này."}],"准确":[{"hanzi":"他的答案非常准确。","pinyin":"tā de dáàn fēicháng zhǔnquè 。","meaning":"Câu trả lời của anh ấy rất chính xác."}],"租":[{"hanzi":"他租了一辆车。","pinyin":"tā zū le yīliàngchē 。","meaning":"Anh ấy thuê một chiếc xe."}],"最好":[{"hanzi":"你最好早点睡觉。","pinyin":"nǐ zuìhǎo zǎodiǎn shuìjiào 。","meaning":"Bạn nên đi ngủ sớm hơn."}],"左右":[{"hanzi":"他试图左右我们的决定。","pinyin":"Tā shìtú zuǒyòu wǒmen de juédìng.","meaning":"Anh ấy cố gắng ảnh hưởng đến quyết định của chúng tôi."}],"作家":[{"hanzi":"他是一位有名的作家。","pinyin":"tā shì yīwèi yǒumíng de zuòjiā 。","meaning":"Anh ấy là một nhà văn nổi tiếng."}],"座":[{"hanzi":"这是一个很高的座。","pinyin":"zhèshì yīgè hěn gāo de zuò 。","meaning":"Đây là một chiếc ghế rất cao."}],"座位":[{"hanzi":"我的座位在后面。","pinyin":"wǒ de zuòwèi zài hòumiàn 。","meaning":"Chỗ ngồi của tôi ở phía sau."}]};

function examplesFor(item: VocabularyItem, lessonIndex: number): NonNullable<VocabularyItem["examples"]> {
  const word = item.hanzi.replace(/（[^）]*）|\([^)]*\)/g, "");
  const seed = seeds[lessonIndex];
  const results: VocabExample[] = [];
  const seen = new Set<string>();
  const add = (example: VocabExample) => {
    const pinyin = example.pinyin?.trim().replace(/\s+([，。！？；：,.!?;:])/g, "$1")
      .replace(/^([a-zà-ǜ])/iu, (initial) => initial.toLocaleUpperCase("vi"));
    if (!example.hanzi.includes(word) || !/\p{Script=Han}/u.test(example.hanzi) || /[a-z]/iu.test(example.hanzi) || !pinyin || !/[a-z]/iu.test(pinyin) || /\p{Script=Han}/u.test(pinyin) || !example.meaning?.trim()) return;
    const key = `${example.hanzi}|${pinyin}|${example.meaning}`;
    if (seen.has(key)) return;
    seen.add(key);
    results.push({ ...example, pinyin, kind: example.kind ?? "usage" });
  };

  seed.dialogue.forEach((line) => add({ ...line, sourceKind: "app-authored" }));
  seed.grammar.forEach((point) => add({ hanzi: point.example, pinyin: point.examplePinyin, meaning: point.exampleMeaning, sourceKind: "app-authored" }));
  (workbookExamplesByHanzi[item.hanzi] ?? []).forEach((example) => add({ ...example, sourceKind: "workbook" }));
  const lessonCuratedExamples = lessons1to6and8to11UsageExamplesByLesson.get(lessonIndex + 1);
  if (lessonCuratedExamples && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lessonCuratedExamples.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 0 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson1UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 1 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson2UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 2 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson3UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 3 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson4UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 4 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson5UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 5 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson6UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 6 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson7UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 7 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson8UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 8 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson9UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 9 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson10UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 10 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson11UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex === 11 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lesson12UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex >= 12 && lessonIndex <= 15 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lessons13to16UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  if (lessonIndex >= 16 && lessonIndex <= 19 && results.length < 2) {
    const key = `${item.hanzi}|${item.pinyin.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "")}`;
    (lessons17to20UsageExamplesByWord.get(key) ?? []).forEach(add);
  }
  // Reuse semantic examples from other lessons in this level when the word is
  // absent from its own lesson; these are still contextual uses, not drills.
  if (results.length < 2) seeds.forEach((otherSeed, otherIndex) => {
    if (otherIndex === lessonIndex || results.length >= 2) return;
    otherSeed.dialogue.forEach((line) => { if (results.length < 2) add({ ...line, sourceKind: "app-authored" }); });
    otherSeed.grammar.forEach((point) => {
      if (results.length < 2) add({ hanzi: point.example, pinyin: point.examplePinyin, meaning: point.exampleMeaning, sourceKind: "app-authored" });
    });
  });
  const practice: VocabExample[] = [
    {
      hanzi: `老师把“${word}”写在黑板上，请大家一起练习。`,
      pinyin: `Lǎoshī bǎ “${item.pinyin}” xiě zài hēibǎn shàng, qǐng dàjiā yìqǐ liànxí.`,
      meaning: `Giáo viên viết từ “${item.meaning}” lên bảng để cả lớp cùng luyện.`,
      kind: "pattern-practice",
      sourceKind: "app-authored"
    },
    {
      hanzi: `请先读“${word}”，再把它放进自己的句子里。`,
      pinyin: `Qǐng xiān dú “${item.pinyin}”, zài bǎ tā fàng jìn zìjǐ de jùzi lǐ.`,
      meaning: `Hãy đọc từ “${item.meaning}” trước, rồi tự đặt câu.`,
      kind: "pattern-practice",
      sourceKind: "app-authored"
    }
  ];
  for (const example of practice) {
    if (results.length >= 2) break;
    results.push(example);
  }
  return results.slice(0, 2);
}

// Printed lesson starts from the separate upper- and lower-volume exercise-book TOCs.
const workbookPageStartsLevel4 = [7, 17, 27, 37, 47, 57, 67, 77, 87, 97];

export const standardHskLessonsLevel4: LessonContent[] = seeds.map((seed, index) => {
  const vocabulary = lessonVocabularyByLesson[index].map(({ item, sourceKind }, vocabularyIndex) => {
    const examples = examplesFor(item, index);
    const displayItem = index === 8 && (item.hanzi === "得" || item.hanzi === "得（助动词）")
      ? { ...item, pinyin: "de", meaning: "trợ từ kết cấu, nối động từ hoặc tính từ với bổ ngữ" }
      : index === 9 && item.hanzi === "等（助词）"
        ? { ...item, pinyin: "děng", meaning: "trợ từ liệt kê, nghĩa là ‘vân vân’" }
        : item;
    return {
      ...displayItem,
      id: `standard-hsk-4-l${index + 1}-v${vocabularyIndex + 1}`,
      sourceKind,
      partOfSpeech: item.partOfSpeech || "HSK 4词语",
      examples,
      example: examples[0].hanzi,
      examplePinyin: examples[0].pinyin,
      exampleMeaning: examples[0].meaning
    };
  });
  return {
    id: `standard-hsk-4-lesson-${String(index + 1).padStart(2, "0")}`,
    bookId: "standard-hsk-4",
    bookNumber: index + 1,
    number: 5001 + index,
    title: `Bài ${index + 1}: ${seed.title}`,
    titleChinese: seed.title,
    topic: seed.topic,
    objectives: seed.objectives,
    theoryPageRange: `${seed.start}-${seed.end}`,
    workbookPageRange: `${workbookPageStartsLevel4[index % 10]}-${workbookPageStartsLevel4[index % 10 + 1] ? workbookPageStartsLevel4[index % 10 + 1] - 1 : 106}`,
    dialogue: seed.dialogue,
    vocabulary,
    grammar: seed.grammar.map((point) => ({ ...point, sourceKind: "textbook" as const, explanationSourceKind: "app-authored-practice" as const })),
    questions: seed.questions.map((question, questionIndex) => ({
      ...question,
      id: `standard-hsk-4-${index + 1}-${questionIndex + 1}`
    }))
  };
});
