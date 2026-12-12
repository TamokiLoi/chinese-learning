import type { GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";
import { standardHskVocabulary } from "./standardHskVocabulary";
import { standardHskCourseLevel2Lessons1to5Examples } from "./standardHskCourseLevel2Lessons1to5Examples";
import { standardHskCourseLevel2Lessons6to10Examples } from "./standardHskCourseLevel2Lessons6to10Examples";
import { standardHskCourseLevel2Lessons11to15Examples } from "./standardHskCourseLevel2Lessons11to15Examples";
import { standardHskCourseLevel3Lessons1to5Examples } from "./standardHskCourseLevel3Lessons1to5Examples";
import { standardHskCourseLevel3Lessons6to10Examples } from "./standardHskCourseLevel3Lessons6to10Examples";
import { standardHskCourseLevel3Lessons11to15Examples } from "./standardHskCourseLevel3Lessons11to15Examples";

const normalizeCourseExampleKey = (key: string) => key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "");
const level2CourseExamples = new Map(Object.entries(standardHskCourseLevel2Lessons1to5Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level2Lessons6to10Examples = new Map(Object.entries(standardHskCourseLevel2Lessons6to10Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level2Lessons11to15Examples = new Map(Object.entries(standardHskCourseLevel2Lessons11to15Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level3CourseExamples = new Map(Object.entries(standardHskCourseLevel3Lessons1to5Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level3Lessons6to10Examples = new Map(Object.entries(standardHskCourseLevel3Lessons6to10Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level3Lessons11to15Examples = new Map(Object.entries(standardHskCourseLevel3Lessons11to15Examples)
  .map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));
const level3Lesson20Examples = new Map(Object.entries({
  "3-20|才|cái": [
    { hanzi: "他昨天忙到晚上十点才回家。", pinyin: "Tā zuótiān máng dào wǎnshang shí diǎn cái huí jiā.", meaning: "Hôm qua anh ấy bận đến mười giờ tối mới về nhà.", kind: "usage" as const, sourceKind: "app-authored" as const },
    { hanzi: "我练了一个小时，才把这篇课文读完。", pinyin: "Wǒ liàn le yí ge xiǎoshí, cái bǎ zhè piān kèwén dú wán.", meaning: "Tôi luyện một tiếng đồng hồ mới đọc xong bài khóa này.", kind: "usage" as const, sourceKind: "app-authored" as const },
  ],
}).map(([key, examples]) => [normalizeCourseExampleKey(key), examples] as const));

type Seed = {
  title: string; topic: string; page: number; words: string; grammar: string[];
  dialogue: Array<[string, string, string, string]>;
};

// Source audit: the lesson titles, printed textbook page starts, listed vocabulary and
// grammar bullets are transcribed from the contents pages in the scanned HSK 2/3
// Sách giáo khoa PDFs (HSK 2 pp. 8, 10, 12; HSK 3 pp. 8, 10, 12, 14).
// Vocabulary lists below are the TOC's per-lesson list, not the whole level bank.
// The workbook page starts are from the scanned Sách bài tập lesson dividers; HSK 2
// lesson 1 begins on printed p. 7. Dialogues, objectives, checks, examples and any
// explanations beyond the TOC headings are original app content.
const hsk2: Seed[] = [
  { title: "九月去北京旅游最好", topic: "旅行计划与季节", page: 15, words: "旅游 觉得 最 为什么 也 运动 踢足球 一起 要 新 它 眼睛 花", grammar: ["助动词“要”|主语 + 要 + 动词", "程度副词“最”|最 + 形容词", "概数的表达：几、多|几 + 量词；多 + 数量"], dialogue: [["小林","你觉得几月去北京旅游最好？","Nǐ juéde jǐ yuè qù Běijīng lǚyóu zuì hǎo?","Bạn thấy tháng mấy đi du lịch Bắc Kinh là tốt nhất?"],["小安","九月最好。我也要去，还想和朋友一起踢足球。","Jiǔ yuè zuì hǎo. Wǒ yě yào qù, hái xiǎng hé péngyou yìqǐ tī zúqiú.","Tháng Chín là tốt nhất. Mình cũng định đi và muốn đá bóng cùng bạn."]] },
  { title: "我每天六点起床", topic: "Thói quen và sức khỏe", page: 23, words: "生病 每 早上 跑步 起床 药 身体 出院 高 米 知道 休息 忙 时间", grammar: ["用“是不是”的问句|主语 + 是不是 + 谓语？", "代词“每”|每 + lượng từ + danh từ", "疑问代词“多”|多 + tính từ？"], dialogue: [["小安","你每天早上几点起床？","Nǐ měi tiān zǎoshang jǐ diǎn qǐchuáng?","Mỗi sáng bạn thức dậy lúc mấy giờ?"],["小林","六点。我最近生病了，医生让我多休息。","Liù diǎn. Wǒ zuìjìn shēngbìng le, yīshēng ràng wǒ duō xiūxi.","Sáu giờ. Gần đây mình bị bệnh, bác sĩ bảo nghỉ ngơi nhiều hơn."]] },
  { title: "左边那个红色的是我的", topic: "Màu sắc và đồ vật", page: 31, words: "手表 千 报纸 送 粉色 颜色 一下 牛奶 房间 丈夫 旁边 真 左边 红色 生日 快乐 给 接", grammar: ["“的”字短语|修饰语 + 的 + 名词", "一下|动词 + 一下", "语气副词“真”|真 + 形容词"], dialogue: [["小林","左边那个红色的杯子是谁的？","Zuǒbian nàge hóngsè de bēizi shì shéi de?","Chiếc cốc màu đỏ bên trái là của ai?"],["小安","是我的。旁边粉色的那个是我丈夫送的。","Shì wǒ de. Pángbiān fěnsè de nàge shì wǒ zhàngfu sòng de.","Là của mình. Chiếc màu hồng bên cạnh là chồng tặng."]] },
  { title: "这个工作是他帮我介绍的", topic: "Công việc và giới thiệu", page: 39, words: "生日 快乐 给 接 晚上 问 非常 开始 已经 长 两 帮 介绍", grammar: ["“是……的”句：强调施事|主语 + 是 + 施事 + 动词 + 的", "表示时间：……的时候|时间/动作 + 的时候", "时间副词“已经”|已经 + 动词/状态"], dialogue: [["小安","这个工作是谁帮你介绍的？","Zhège gōngzuò shì shéi bāng nǐ jièshào de?","Ai đã giới thiệu công việc này cho bạn?"],["小林","是我以前的同事介绍的，我已经开始上班了。","Shì wǒ yǐqián de tóngshì jièshào de, wǒ yǐjīng kāishǐ shàngbān le.","Đồng nghiệp cũ giới thiệu; mình đã bắt đầu đi làm rồi."]] },
  { title: "就买这件吧", topic: "Mua sắm và lựa chọn", page: 47, words: "外面 准备 就 鱼 吧 件 还 可以 不错 考试 咖啡 对 以后", grammar: ["副词“就”|就 + động từ", "语气副词“还”(1)|还 + động từ/形容词", "程度副词“有点儿”|有点儿 + 形容词"], dialogue: [["小林","这件衣服怎么样？","Zhè jiàn yīfu zěnmeyàng?","Bộ quần áo này thế nào?"],["小安","颜色不错，也不贵，就买这件吧。","Yánsè búcuò, yě bú guì, jiù mǎi zhè jiàn ba.","Màu đẹp, cũng không đắt, mua bộ này nhé."]] },
  { title: "你怎么不吃了？", topic: "Gọi món và ăn uống", page: 55, words: "门 外 自行车 羊肉 好吃 面条 打篮球 因为 所以 姐姐 游泳 经常 公斤", grammar: ["疑问代词“怎么”|怎么 + động từ？", "量词的重叠|量词 + 量词", "关联词“因为……，所以……”|因为……，所以……"], dialogue: [["小安","你怎么不吃了？面条不好吃吗？","Nǐ zěnme bù chī le? Miàntiáo bù hǎochī ma?","Sao bạn không ăn nữa? Mì không ngon à?"],["小林","因为我刚吃了羊肉，现在不饿了。","Yīnwèi wǒ gāng chī le yángròu, xiànzài bú è le.","Vì mình vừa ăn thịt cừu, giờ không đói nữa."]] },
  { title: "你家离公司远吗？", topic: "Khoảng cách và đi lại", page: 63, words: "教室 机场 路 离 公司 远 公共汽车 小时 慢 快 过 走 到", grammar: ["语气副词“还”(2)|还 + 形容词/动词", "时间副词“就”|时间 + 就 + 动词", "离|A + 离 + B + 远/近", "语气助词“呢”|名词/代词 + 呢？"], dialogue: [["小林","你家离公司远吗？","Nǐ jiā lí gōngsī yuǎn ma?","Nhà bạn cách công ty xa không?"],["小安","不远，坐公共汽车半个小时就到了。","Bù yuǎn, zuò gōnggòng qìchē bàn ge xiǎoshí jiù dào le.","Không xa, đi xe buýt nửa tiếng là đến."]] },
  { title: "让我想想再告诉你", topic: "Đề nghị và quyết định", page: 71, words: "再 让 告诉 等 找 事情 服务员 白 黑 贵", grammar: ["疑问句“……，好吗”|提议 + 好吗？", "副词“再”|再 + 动词", "兼语句|主语 + 让 + 人 + 动词", "动词的重叠|动词 + 一下/重叠"], dialogue: [["小安","周末我们去哪儿？","Zhōumò wǒmen qù nǎr?","Cuối tuần mình đi đâu?"],["小林","让我想想，再告诉你，好吗？","Ràng wǒ xiǎngxiang, zài gàosu nǐ, hǎo ma?","Để mình nghĩ đã rồi nói bạn sau nhé?"],["小安","好，我等你的消息。","Hǎo, wǒ děng nǐ de xiāoxi.","Được, mình chờ tin bạn."]] },
  { title: "题太多，我没做完", topic: "Học tập và bài tập", page: 79, words: "错 从 跳舞 第一 题 上班 懂 完 希望 问题 欢迎", grammar: ["结果补语|动词 + 结果补语", "介词“从”|从 + nơi chốn/thời điểm", "“第~”表示顺序|第 + số + lượng từ"], dialogue: [["小林","题太多了，你都做完了吗？","Tí tài duō le, nǐ dōu zuò wán le ma?","Bài nhiều quá, bạn làm xong hết chưa?"],["小安","还没做完，有两道题我没看懂。","Hái méi zuò wán, yǒu liǎng dào tí wǒ méi kàn dǒng.","Mình chưa làm xong, có hai câu mình chưa hiểu."]] },
  { title: "别找了，手机在桌子上呢", topic: "Tìm đồ và vị trí", page: 87, words: "课 帮助 别 哥哥 鸡蛋 西瓜 正在 手机 洗", grammar: ["祈使句：不要……了；别……了|别/不要 + 动词 + 了", "介词“对”|对 + người/vật + động từ"], dialogue: [["小安","你看见我的手机了吗？我找不到了。","Nǐ kànjiàn wǒ de shǒujī le ma? Wǒ zhǎo bú dào le.","Bạn thấy điện thoại của mình không? Mình tìm không ra."],["小林","别找了，手机在桌子上呢。","Bié zhǎo le, shǒujī zài zhuōzi shàng ne.","Đừng tìm nữa, điện thoại ở trên bàn kìa."]] },
  { title: "他比我大三岁", topic: "So sánh tuổi tác và giá cả", page: 95, words: "唱歌 男 女 孩子 右边 比 便宜 说话 可能 去年 姓", grammar: ["动词结构做定语|动词短语 + 的 + 名词", "“比”字句（1）|A + 比 + B + 形容词", "助动词“可能”|可能 + 动词/形容词"], dialogue: [["小林","你哥哥多大？","Nǐ gēge duō dà?","Anh trai bạn bao nhiêu tuổi?"],["小安","他比我大三岁，不过我们都喜欢唱歌。","Tā bǐ wǒ dà sān suì, búguò wǒmen dōu xǐhuan chànggē.","Anh ấy lớn hơn mình ba tuổi, nhưng cả hai đều thích ca hát."]] },
  { title: "你穿得太少了", topic: "Thời tiết và trang phục", page: 103, words: "得 妻子 雪 零 度 穿 进 弟弟 近", grammar: ["状态程度补语|动词 + 得 + 程度/状态", "“比”字句（2）|A + 比 + B + 形容词 + 程度补语"], dialogue: [["小林","外面下雪了，你怎么穿得这么少？","Wàimiàn xiàxuě le, nǐ zěnme chuān de zhème shǎo?","Ngoài trời tuyết rơi, sao bạn mặc ít thế?"],["小安","我以为今天有十度，其实只有零度。","Wǒ yǐwéi jīntiān yǒu shí dù, qíshí zhǐyǒu líng dù.","Mình tưởng hôm nay mười độ, hóa ra chỉ không độ."]] },
  { title: "门开着呢", topic: "Mô tả trạng thái và vị trí", page: 111, words: "着 手 拿 铅笔 班 长 笑 宾馆 一直 往 路口 杨笑笑", grammar: ["动态助词“着”|动词 + 着 + trạng thái", "反问句“不是吗”|陈述句 + 不是吗？", "介词“往”|往 + phương hướng/địa điểm"], dialogue: [["小林","你看，门开着呢。","Nǐ kàn, mén kāizhe ne.","Nhìn kìa, cửa đang mở."],["小安","往前走到路口，不是吗？","Wǎng qián zǒu dào lùkǒu, bú shì ma?","Đi thẳng đến ngã tư phía trước, đúng không?"],["小林","对，宾馆就在那儿。","Duì, bīnguǎn jiù zài nàr.","Đúng, khách sạn ở ngay đó."]] },
  { title: "你看过这个电影吗？", topic: "Trải nghiệm và thời tiết", page: 119, words: "意思 但是 虽然 次 玩儿 晴 百", grammar: ["动态助词“过”|动词 + 过 + 宾语", "关联词“虽然……但是……”|虽然……，但是……", "动量补语“次”|动词 + 次数"], dialogue: [["小安","你看过这个电影吗？","Nǐ kànguo zhège diànyǐng ma?","Bạn đã xem bộ phim này chưa?"],["小林","看过两次。虽然有点儿长，但是很有意思。","Kànguo liǎng cì. Suīrán yǒudiǎnr cháng, dànshì hěn yǒu yìsi.","Mình xem hai lần rồi. Tuy hơi dài nhưng rất thú vị."]] },
  { title: "新年就要到了", topic: "Năm mới và thời tiết", page: 127, words: "日 新年 票 妹妹 阴 火车站 大家 更", grammar: ["动作的状态“要……了”|时间 + 要 + 动词 + 了", "“都……了”|都 + 状态/数量 + 了"], dialogue: [["小林","新年就要到了，你买票了吗？","Xīnnián jiù yào dào le, nǐ mǎi piào le ma?","Năm mới sắp đến rồi, bạn mua vé chưa?"],["小安","买好了。我们明天去火车站接妹妹。","Mǎi hǎo le. Wǒmen míngtiān qù huǒchēzhàn jiē mèimei.","Mua xong rồi. Ngày mai chúng ta đến ga đón em gái."]] }
];

const hsk3: Seed[] = [
  { title: "周末你有什么打算？", topic: "Kế hoạch cuối tuần", page: 17, words: "周末 打算 啊 跟 一直 游戏 作业 着急 复习 南方 北方 面包 带 地图 搬 小丽 小刚", grammar: ["结果补语“好”|动词 + 好", "“一……也/都 + 不/没”表示否定|一 + lượng từ + 也/都 + 不/没", "连词“那”|……，那……"], dialogue: [["小丽","周末你有什么打算？","Zhōumò nǐ yǒu shénme dǎsuàn?","Cuối tuần bạn dự định làm gì?"],["小刚","我打算先做完作业，再跟朋友玩儿。","Wǒ dǎsuàn xiān zuòwán zuòyè, zài gēn péngyou wánr.","Mình định làm xong bài tập trước rồi đi chơi với bạn."]] },
  { title: "他什么时候回来？", topic: "Hỏi thời gian và nhờ giúp", page: 27, words: "腿 疼 脚 树 容易 难 太太 秘书 经理 办公室 辆 楼 拿 把 伞 胖 其实 瘦 周 周明", grammar: ["简单趋向补语|动词 + 来/去", "两个动作连续发生|主语 + 动作一 + 动作二", "反问的表达：能……吗？|能 + 动词 + 吗？"], dialogue: [["小丽","你哥哥什么时候回来？","Nǐ gēge shénme shíhou huílai?","Khi nào anh bạn về?"],["小刚","他下班以后就回来，还会帮我拿伞。","Tā xiàbān yǐhòu jiù huílai, hái huì bāng wǒ ná sǎn.","Anh ấy sẽ về sau giờ làm và còn giúp mình mang ô về."]] },
  { title: "桌子上放着很多饮料", topic: "Mô tả đồ vật và vị trí", page: 36, words: "还是 爬山 小心 条 裤子 记得 村子 元 新鲜 甜 只 放 饮料 或者 舒服 花 绿", grammar: ["“还是”和“或者”|还是 + lựa chọn（疑问）；或者 + lựa chọn（陈述）", "存在的表达：处所词 + 动词着 + 数量词/名词|处所 + 放着 + 名词", "“会”表示可能|会 + 动词"], dialogue: [["小丽","桌子上放着很多饮料，你想喝什么？","Zhuōzi shàng fàngzhe hěn duō yǐnliào, nǐ xiǎng hē shénme?","Trên bàn có nhiều đồ uống, bạn muốn uống gì?"],["小刚","你有茶还是果汁？有水也可以。","Nǐ yǒu chá háishi guǒzhī? Yǒu shuǐ yě kěyǐ.","Bạn có trà hay nước ép không? Có nước lọc cũng được."]] },
  { title: "她总是笑着跟客人说话", topic: "Thái độ và giao tiếp", page: 45, words: "比赛 照片 年级 又 聪明 热情 努力 总是 回答 站 饿 超市 蛋糕 年轻 认真 客人 小明 马可 李小美", grammar: ["又……又……|又 + tính từ/động từ + 又 + tính từ/động từ", "动作的伴随：动词1着（宾语1）+ 动词2（宾语2）|动词1 + 着 + 动词2"], dialogue: [["小丽","王经理平时怎么跟客人说话？","Wáng jīnglǐ píngshí zěnme gēn kèrén shuōhuà?","Giám đốc Vương thường nói chuyện với khách thế nào?"],["小刚","她总是笑着回答，大家都觉得她很热情。","Tā zǒngshì xiàozhe huídá, dàjiā dōu juéde tā hěn rèqíng.","Cô ấy luôn mỉm cười trả lời, ai cũng thấy cô ấy nhiệt tình."]] },
  { title: "我最近越来越胖了", topic: "Sức khỏe và thay đổi", page: 53, words: "发烧 为 照顾 用 感冒 季节 当然 最近 越 春天 草 夏天 裙子 张", grammar: ["“了”表示变化|……了", "越来越 + 形容词/心理动词|越来越 + tính từ/động từ tâm lý"], dialogue: [["小丽","你最近怎么了？看起来越来越累。","Nǐ zuìjìn zěnme le? Kànqilai yuèláiyuè lèi.","Gần đây bạn sao vậy? Trông ngày càng mệt."],["小刚","最近工作太忙了，我得多休息。","Zuìjìn gōngzuò tài máng le, wǒ děi duō xiūxi.","Dạo này công việc bận quá, mình phải nghỉ nhiều hơn."]] },
  { title: "怎么突然找不到了？", topic: "Tìm kiếm và khả năng", page: 62, words: "眼镜 突然 离开 清楚 刚才 帮忙 特别 讲 明白 聊天儿 睡着 锻炼 音乐 公园 更", grammar: ["可能补语：动词得/不 + 结果|动词 + 得/不 + 结果补语", "“呢”询问处所：名词 + 呢|名词 + 呢？", "“刚”和“刚才”|刚 + 动词；刚才 + 时间/动作"], dialogue: [["小丽","你的眼镜呢？怎么突然找不到了？","Nǐ de yǎnjìng ne? Zěnme tūrán zhǎo bú dào le?","Kính của bạn đâu? Sao đột nhiên tìm không thấy?"],["小刚","我刚才还看见了，可能落在公园里了。","Wǒ gāngcái hái kànjiàn le, kěnéng là zài gōngyuán lǐ le.","Vừa nãy mình còn thấy, có lẽ bỏ quên trong công viên rồi."]] },
  { title: "我跟她都认识五年了", topic: "Thời gian quen biết và sở thích", page: 71, words: "同事 以前 银行 久 感兴趣 结婚 欢迎 迟到 半 接 刻 差", grammar: ["时段的表达|动词 + 了 + 时段", "表达兴趣|对……感兴趣", "用“半”“刻”“差”表示时间|半/一刻/差 + giờ"], dialogue: [["小丽","你跟王老师认识多久了？","Nǐ gēn Wáng lǎoshī rènshi duō jiǔ le?","Bạn quen cô Vương bao lâu rồi?"],["小刚","我们认识五年了，她一直对中国历史感兴趣。","Wǒmen rènshi wǔ nián le, tā yìzhí duì Zhōngguó lìshǐ gǎn xìngqù.","Chúng tôi quen nhau năm năm rồi, cô ấy luôn hứng thú với lịch sử Trung Quốc."]] },
  { title: "你去哪儿我就去哪儿", topic: "Lựa chọn và kế hoạch linh hoạt", page: 80, words: "又 满意 电梯 层 害怕 熊猫 见面 马上 洗手间 老 安静 可乐 一会儿 几乎 变化 健康 重要", grammar: ["“又”和“再”|又 + động tác đã xảy ra；再 + động tác sau này", "疑问代词活用1|疑问代词 + 都/也"], dialogue: [["小刚","下午我们去哪儿见面？","Xiàwǔ wǒmen qù nǎr jiànmiàn?","Chiều nay chúng ta gặp nhau ở đâu?"],["小丽","你去哪儿我就去哪儿，见面以后一起喝可乐吧。","Nǐ qù nǎr wǒ jiù qù nǎr, jiànmiàn yǐhòu yìqǐ hē kělè ba.","Bạn đi đâu mình đi đó; gặp rồi cùng uống cola nhé."]] },
  { title: "她的汉语说得跟中国人一样好", topic: "So sánh khả năng", page: 88, words: "中文 班 一样 最后 放心 一定 担心 比较 了解 先 中间 参加 影响 大山 李静", grammar: ["越A越B|越 + A，越 + B", "比较句：A跟B一样（+形容词）|A + 跟 + B + 一样 + 形容词"], dialogue: [["小丽","她的汉语说得怎么样？","Tā de Hànyǔ shuō de zěnmeyàng?","Cô ấy nói tiếng Trung thế nào?"],["小刚","说得跟中国人一样好，我们都为她高兴。","Shuō de gēn Zhōngguórén yíyàng hǎo, wǒmen dōu wèi tā gāoxìng.","Cô ấy nói giỏi như người Trung Quốc, chúng tôi đều mừng cho cô ấy."]] },
  { title: "数学比历史难多了", topic: "So sánh môn học và số lượng", page: 96, words: "个子 矮 历史 数学 体育 方便 一点儿 一些 得多 多了 地方 中介 主要 环境 附近 自行车 骑 旧 换", grammar: ["比较句：A比B + 形容词 + 一点儿/一些/得多/多了|A + 比 + B + 形容词 + 程度", "概数的表达1|数词 + 左右/多"], dialogue: [["小刚","你觉得数学和历史哪门课难？","Nǐ juéde shùxué hé lìshǐ nǎ mén kè nán?","Bạn thấy môn Toán và Lịch sử môn nào khó?"],["小丽","数学比历史难多了，不过体育课方便多了。","Shùxué bǐ lìshǐ nán duō le, búguò tǐyù kè fāngbiàn duō le.","Toán khó hơn Lịch sử nhiều, còn giờ Thể dục thì tiện hơn nhiều."]] },
  { title: "别忘了把空调关了", topic: "Mượn sách và việc cần làm", page: 106, words: "图书馆 借 词典 还 灯 会议 结束 忘记 空调 关 地铁 双 筷子 啤酒 口 瓶子 笔记本 电子邮件 习惯", grammar: ["“把”字句1：A把B + 动词 + ……|主语 + 把 + 宾语 + 动词", "概数的表达2：左右|数词 + 左右"], dialogue: [["小云","会议结束了，别忘了把空调关了。","Huìyì jiéshù le, bié wàng le bǎ kōngtiáo guān le.","Cuộc họp kết thúc rồi, đừng quên tắt điều hòa nhé."],["小李","好，我还要把这本词典还到图书馆。","Hǎo, wǒ hái yào bǎ zhè běn cídiǎn huán dào túshūguǎn.","Được, mình còn phải trả quyển từ điển này cho thư viện."]] },
  { title: "把重要的东西放在我这儿吧", topic: "Sắp xếp hành lý", page: 114, words: "太阳 西 生气 行李箱 自己 包 司机 教 画 需要 发现 护照 起飞 黑板", grammar: ["“才”和“就”|才 + động từ（muộn/ít）；就 + động từ（sớm/nhanh）", "“把”字句2：A把B + 动词 + 在/到/给……|把 + 宾语 + 动词 + 在/到/给 + nơi/người"], dialogue: [["小云","行李箱里有很多东西，我来帮你吧。","Xínglixiāng lǐ yǒu hěn duō dōngxi, wǒ lái bāng nǐ ba.","Trong vali có nhiều đồ, để mình giúp bạn."],["小李","谢谢，请把护照放在我这儿，别忘了。","Xièxie, qǐng bǎ hùzhào fàng zài wǒ zhèr, bié wàng le.","Cảm ơn, hãy để hộ chiếu ở chỗ mình, đừng quên nhé."]] },
  { title: "我是走回来的", topic: "Đường đi và hoạt động song song", page: 123, words: "终于 爷爷 礼物 奶奶 遇到 一边 过去 一般 愿意 起来 应该 生活 校长 坏 经常", grammar: ["复合趋向补语|动词 + 上/下/进/出/回 + 来/去", "一边……一边……|一边 + 动作一，一边 + 动作二"], dialogue: [["小云","你怎么回来的？外面刮风了。","Nǐ zěnme huílai de? Wàimiàn guāfēng le.","Bạn về bằng cách nào? Ngoài trời nổi gió rồi."],["小李","我是走回来的，一边走一边听故事。","Wǒ shì zǒu huílai de, yìbiān zǒu yìbiān tīng gùshi.","Mình đi bộ về, vừa đi vừa nghe truyện."]] },
  { title: "你把水果拿过来", topic: "Chuẩn bị thức ăn theo trình tự", page: 132, words: "打扫 干净 然后 冰箱 洗澡 节目 月亮 像 盘子 故事 声音 菜单 刮风 叔叔 阿姨 简单 香蕉", grammar: ["“把”字句3：A把B + 动词 + 结果/趋向补语|把 + 宾语 + 动词 + 结果/趋向补语", "先……，再/又……，然后……|先……，再……，然后……"], dialogue: [["小云","水果在厨房，你把水果拿过来吧。","Shuǐguǒ zài chúfáng, nǐ bǎ shuǐguǒ ná guòlai ba.","Hoa quả ở trong bếp, bạn mang vào đây nhé."],["小李","好，我先把香蕉洗干净，然后放在盘子里。","Hǎo, wǒ xiān bǎ xiāngjiāo xǐ gānjìng, ránhòu fàng zài pánzi lǐ.","Được, mình rửa chuối sạch trước rồi đặt lên đĩa."]] },
  { title: "其他都没什么问题", topic: "Học tập và tổng kết", page: 141, words: "留学 水平 提高 练习 完成 句子 注意 上网 除了 新闻 花 极了 其他 发 要求 节日 举行 世界 街道 各 文化 小云", grammar: ["除了……以外，都/还/也……|除了……以外，都/还/也……", "疑问代词活用2|疑问代词表示泛指", "程度的表达：极了|形容词 + 极了"], dialogue: [["小云","这次考试你觉得怎么样？","Zhè cì kǎoshì nǐ juéde zěnmeyàng?","Bạn thấy kỳ thi lần này thế nào?"],["小李","除了听力有点儿难，其他都没什么问题。","Chúle tīnglì yǒudiǎnr nán, qítā dōu méi shénme wèntí.","Ngoài phần nghe hơi khó, những phần khác đều không vấn đề gì."]] },
  { title: "我现在累得下了班就想睡觉", topic: "Nhịp sống và sức khỏe", page: 151, words: "城市 如果 认为 皮鞋 帽子 长 可爱 米 公斤 鼻子 头发 检查 刷牙 关系 别人 词语", grammar: ["如果……（的话），（主语）就……|如果……，就……", "复杂的状态补语|动词/形容词 + 得 + 状态", "单音节形容词重叠|AA + 的"], dialogue: [["小云","你最近怎么总是很累？","Nǐ zuìjìn zěnme zǒngshì hěn lèi?","Sao gần đây bạn lúc nào cũng mệt?"],["小李","我现在累得下了班就想睡觉。","Wǒ xiànzài lèi de xià le bān jiù xiǎng shuìjiào.","Bây giờ mình mệt đến mức tan làm là chỉ muốn ngủ."]] },
  { title: "谁都有办法看好你的“病”", topic: "Chăm sóc và điều trị", page: 159, words: "请假 一共 邻居 后来 爱好 办法 饱 为了 决定 选择 冬天 必须 根据 情况 口 渴", grammar: ["双音节动词重叠|ABAB", "疑问代词活用3|疑问代词表示任指/泛指"], dialogue: [["小云","医生说我的病能看好吗？","Yīshēng shuō wǒ de bìng néng kànhǎo ma?","Bác sĩ nói bệnh của mình có chữa khỏi được không?"],["小李","别担心，医生会根据你的情况选择办法。","Bié dānxīn, yīshēng huì gēnjù nǐ de qíngkuàng xuǎnzé bànfǎ.","Đừng lo, bác sĩ sẽ chọn cách điều trị theo tình trạng của bạn."]] },
  { title: "我相信他们会同意的", topic: "Nêu điều kiện và quan điểm", page: 167, words: "向 万 只 嘴 动物 段 不但 而且 有名 同意 相信 关于 机会 国家 种 特点 奇怪 地", grammar: ["只要……，就……|只要 + điều kiện，就 + kết quả", "介词“关于”|关于 + chủ đề"], dialogue: [["小云","关于这个活动，你觉得他们会来吗？","Guānyú zhège huódòng, nǐ juéde tāmen huì lái ma?","Về hoạt động này, bạn nghĩ họ sẽ đến không?"],["小李","我相信他们会同意的，只要时间合适就行。","Wǒ xiāngxìn tāmen huì tóngyì de, zhǐyào shíjiān héshì jiù xíng.","Mình tin họ sẽ đồng ý, miễn là thời gian phù hợp."]] },
  { title: "你没看出来吗？", topic: "Nhận xét và nhờ người khác", page: 175, words: "耳朵 脸 短 马 张 位 蓝 秋天 过 鸟 哭 黄河 船 经过", grammar: ["趋向补语的引申义|动词 + 出来/起来（引申义）", "使、叫、让|主语 + 使/叫/让 + 人 + 动词"], dialogue: [["小云","你没看出来吗？他今天有点儿难过。","Nǐ méi kàn chūlái ma? Tā jīntiān yǒudiǎnr nánguò.","Bạn không nhận ra à? Hôm nay anh ấy hơi buồn."],["小李","我刚才没注意。我们去关心一下他吧。","Wǒ gāngcái méi zhùyì. Wǒmen qù guānxīn yíxià tā ba.","Nãy mình không để ý. Chúng ta đến hỏi thăm anh ấy nhé."]] },
  { title: "我被他影响了", topic: "Ảnh hưởng và điều kiện", page: 184, words: "照相机 被 难过 东 信用卡 关心 影响 只有 才 成绩 碗 分 解决 试 真正 多么", grammar: ["“被”字句|受事 + 被 + 施事 + 动词", "只有……，才……|只有 + 条件，才 + 结果"], dialogue: [["小云","我被他的想法影响了。","Wǒ bèi tā de xiǎngfa yǐngxiǎng le.","Mình bị suy nghĩ của anh ấy ảnh hưởng."],["小李","只有多听多看，才能真正了解一个人。","Zhǐyǒu duō tīng duō kàn, cái néng zhēnzhèng liǎojiě yí ge rén.","Chỉ khi nghe và quan sát nhiều mới có thể thực sự hiểu một người."]] }
];

function pinyinForWord(item: VocabularyItem): string { return item.pinyin || item.hanzi; }
const functionWordExamples: Record<string, Array<[string, string, string]>> = {
  "吗": [["你是学生吗？", "Nǐ shì xuésheng ma?", "Bạn là học sinh à?"], ["他今天来吗？", "Tā jīntiān lái ma?", "Hôm nay anh ấy có đến không?"]],
  "呢": [["我的书呢？", "Wǒ de shū ne?", "Còn sách của tôi đâu?"], ["你呢？", "Nǐ ne?", "Còn bạn thì sao?"]],
  "吧": [["我们回家吧。", "Wǒmen huí jiā ba.", "Chúng ta về nhà nhé."], ["请坐吧。", "Qǐng zuò ba.", "Mời ngồi nhé."]],
  "了": [["下雨了。", "Xiàyǔ le.", "Trời mưa rồi."], ["我吃饭了。", "Wǒ chīfàn le.", "Tôi ăn cơm rồi."]],
  "着": [["门开着呢。", "Mén kāizhe ne.", "Cửa đang mở."], ["她笑着说话。", "Tā xiàozhe shuōhuà.", "Cô ấy vừa cười vừa nói."]],
  "过": [["我看过这部电影。", "Wǒ kànguo zhè bù diànyǐng.", "Tôi đã xem bộ phim này."], ["你去过北京吗？", "Nǐ qùguo Běijīng ma?", "Bạn từng đến Bắc Kinh chưa?"]],
  "得": [["他跑得很快。", "Tā pǎo de hěn kuài.", "Anh ấy chạy rất nhanh."], ["你今天睡得好吗？", "Nǐ jīntiān shuì de hǎo ma?", "Hôm nay bạn ngủ ngon không?"]],
  "的": [["这是我的书。", "Zhè shì wǒ de shū.", "Đây là sách của tôi."], ["红色的是我的。", "Hóngsè de shì wǒ de.", "Cái màu đỏ là của tôi."]],
  "也": [["我也想去北京。", "Wǒ yě xiǎng qù Běijīng.", "Tôi cũng muốn đi Bắc Kinh."], ["她也会说汉语。", "Tā yě huì shuō Hànyǔ.", "Cô ấy cũng biết nói tiếng Trung."]],
  "每": [["我每天早上跑步。", "Wǒ měi tiān zǎoshang pǎobù.", "Mỗi sáng tôi chạy bộ."], ["每个人都有自己的书。", "Měi ge rén dōu yǒu zìjǐ de shū.", "Mỗi người đều có sách của mình."]],
  "最": [["九月去北京旅游最好。", "Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.", "Tháng Chín là thời điểm tốt nhất để du lịch Bắc Kinh."], ["这件衣服最便宜。", "Zhè jiàn yīfu zuì piányi.", "Bộ quần áo này rẻ nhất."]],
  "要": [["我要买两张票。", "Wǒ yào mǎi liǎng zhāng piào.", "Tôi định mua hai vé."], ["明天要下雨了。", "Míngtiān yào xiàyǔ le.", "Ngày mai trời sắp mưa rồi."]],
  "就": [["我六点就起床了。", "Wǒ liù diǎn jiù qǐchuáng le.", "Tôi đã dậy từ sáu giờ."], ["他坐车很快就到了。", "Tā zuò chē hěn kuài jiù dào le.", "Anh ấy đi xe và nhanh chóng đến nơi."]],
  "还": [["你还要喝水吗？", "Nǐ hái yào hē shuǐ ma?", "Bạn còn muốn uống nước không?"], ["他还在公司工作。", "Tā hái zài gōngsī gōngzuò.", "Anh ấy vẫn đang làm việc ở công ty."]],
  "因为": [["因为下雨，我们坐公共汽车去。", "Yīnwèi xiàyǔ, wǒmen zuò gōnggòng qìchē qù.", "Vì trời mưa nên chúng tôi đi xe buýt."], ["我没去，因为我生病了。", "Wǒ méi qù, yīnwèi wǒ shēngbìng le.", "Tôi không đi vì tôi bị ốm."]],
  "所以": [["因为天冷，所以他穿得很多。", "Yīnwèi tiān lěng, suǒyǐ tā chuān de hěn duō.", "Vì trời lạnh nên anh ấy mặc nhiều đồ."], ["我很忙，所以明天再去。", "Wǒ hěn máng, suǒyǐ míngtiān zài qù.", "Tôi rất bận nên ngày mai sẽ đi."]],
  "再": [["你想想再告诉我。", "Nǐ xiǎngxiang zài gàosu wǒ.", "Bạn nghĩ kỹ rồi nói cho tôi sau nhé."], ["我明天再去一次。", "Wǒ míngtiān zài qù yí cì.", "Ngày mai tôi sẽ đi thêm một lần nữa."]],
  "才": [["他八点才来。", "Tā bā diǎn cái lái.", "Mãi tám giờ anh ấy mới đến."], ["我昨天只睡了五个小时。", "Wǒ zuótiān zhǐ shuì le wǔ ge xiǎoshí.", "Hôm qua tôi chỉ ngủ năm tiếng."]],
  "又": [["今天又下雪了。", "Jīntiān yòu xiàxuě le.", "Hôm nay lại có tuyết rơi."], ["他又来找我了。", "Tā yòu lái zhǎo wǒ le.", "Anh ấy lại đến tìm tôi rồi."]],
  "都": [["我们都认识她。", "Wǒmen dōu rènshi tā.", "Chúng tôi đều quen cô ấy."], ["教室里的人都在学习。", "Jiàoshì lǐ de rén dōu zài xuéxí.", "Mọi người trong lớp đều đang học."]],
  "把": [["请把门关上。", "Qǐng bǎ mén guānshàng.", "Xin hãy đóng cửa lại."], ["我把书放在桌子上了。", "Wǒ bǎ shū fàng zài zhuōzi shàng le.", "Tôi đã đặt sách lên bàn."]],
  "虽然": [["虽然今天很忙，但是我会来。", "Suīrán jīntiān hěn máng, dànshì wǒ huì lái.", "Tuy hôm nay rất bận nhưng tôi sẽ đến."], ["虽然下雨了，我们还是去公园。", "Suīrán xiàyǔ le, wǒmen háishi qù gōngyuán.", "Tuy trời mưa nhưng chúng tôi vẫn đi công viên."]],
  "但是": [["虽然路很远，但是公共汽车很快。", "Suīrán lù hěn yuǎn, dànshì gōnggòng qìchē hěn kuài.", "Tuy đường xa nhưng xe buýt chạy nhanh."], ["我想去，但是今天没时间。", "Wǒ xiǎng qù, dànshì jīntiān méi shíjiān.", "Tôi muốn đi nhưng hôm nay không có thời gian."]],
  "如果": [["如果你累了，就休息一会儿。", "Rúguǒ nǐ lèi le, jiù xiūxi yíhuìr.", "Nếu bạn mệt thì nghỉ một lát."], ["如果明天下雨，我们就坐车去。", "Rúguǒ míngtiān xiàyǔ, wǒmen jiù zuò chē qù.", "Nếu ngày mai trời mưa thì chúng tôi sẽ đi xe."]],
  "只有": [["只有努力学习，才能提高汉语水平。", "Zhǐyǒu nǔlì xuéxí, cái néng tígāo Hànyǔ shuǐpíng.", "Chỉ khi chăm chỉ học mới nâng cao được trình độ tiếng Trung."], ["只有你去，我才放心。", "Zhǐyǒu nǐ qù, wǒ cái fàngxīn.", "Chỉ khi bạn đi thì tôi mới yên tâm."]],
  "不但": [["她不但聪明，而且很努力。", "Tā búdàn cōngming, érqiě hěn nǔlì.", "Cô ấy không chỉ thông minh mà còn rất chăm chỉ."], ["他不但会唱歌，还会跳舞。", "Tā búdàn huì chànggē, hái huì tiàowǔ.", "Anh ấy không chỉ biết hát mà còn biết nhảy."]],
  "虽然……但是……": [["虽然今天很忙，但是我会来。", "Suīrán jīntiān hěn máng, dànshì wǒ huì lái.", "Tuy hôm nay rất bận nhưng tôi sẽ đến."], ["虽然下雨了，但是我们还是去公园。", "Suīrán xiàyǔ le, dànshì wǒmen háishi qù gōngyuán.", "Tuy trời mưa nhưng chúng tôi vẫn đi công viên."]],
  "一下": [["请你看一下这张照片。", "Qǐng nǐ kàn yíxià zhè zhāng zhàopiàn.", "Bạn xem tấm ảnh này một chút nhé."], ["我想休息一下。", "Wǒ xiǎng xiūxi yíxià.", "Tôi muốn nghỉ một chút."]],
  "一些": [["我买了一些苹果。", "Wǒ mǎi le yìxiē píngguǒ.", "Tôi mua một ít táo."], ["桌子上有一些书。", "Zhuōzi shàng yǒu yìxiē shū.", "Trên bàn có một vài quyển sách."]],
  "一点儿": [["请给我一点儿水。", "Qǐng gěi wǒ yìdiǎnr shuǐ.", "Làm ơn cho tôi một chút nước."], ["今天有一点儿冷。", "Jīntiān yǒu yìdiǎnr lěng.", "Hôm nay hơi lạnh."]],
  "得多": [["今天比昨天暖和得多。", "Jīntiān bǐ zuótiān nuǎnhuo de duō.", "Hôm nay ấm hơn hôm qua nhiều."], ["坐地铁方便得多。", "Zuò dìtiě fāngbiàn de duō.", "Đi tàu điện ngầm tiện hơn nhiều."]],
  "多了": [["这件衣服便宜多了。", "Zhè jiàn yīfu piányi duō le.", "Bộ quần áo này rẻ hơn nhiều rồi."], ["今天比昨天暖和多了。", "Jīntiān bǐ zuótiān nuǎnhuo duō le.", "Hôm nay ấm hơn hôm qua nhiều rồi."]],
  "极了": [["今天的天气好极了。", "Jīntiān de tiānqì hǎo jí le.", "Thời tiết hôm nay tuyệt vời vô cùng."], ["这道菜好吃极了。", "Zhè dào cài hǎochī jí le.", "Món ăn này ngon vô cùng."]],
  "比较": [["我今天比较忙。", "Wǒ jīntiān bǐjiào máng.", "Hôm nay tôi khá bận."], ["坐公共汽车比较方便。", "Zuò gōnggòng qìchē bǐjiào fāngbiàn.", "Đi xe buýt khá tiện."]],
  "越来越": [["天气越来越冷了。", "Tiānqì yuèláiyuè lěng le.", "Thời tiết ngày càng lạnh."], ["她的汉语说得越来越好了。", "Tā de Hànyǔ shuō de yuèláiyuè hǎo le.", "Cô ấy nói tiếng Trung ngày càng tốt."]],
  "花": [["我买了一束花送给老师。", "Wǒ mǎi le yí shù huā sòng gěi lǎoshī.", "Tôi mua một bó hoa tặng giáo viên."], ["这件衣服花了三百元。", "Zhè jiàn yīfu huā le sānbǎi yuán.", "Bộ quần áo này tốn ba trăm tệ."]],
  "发": [["我给朋友发了一封电子邮件。", "Wǒ gěi péngyou fā le yì fēng diànzǐ yóujiàn.", "Tôi gửi một email cho bạn."], ["他今天发了一个消息。", "Tā jīntiān fā le yí ge xiāoxi.", "Hôm nay anh ấy gửi một tin nhắn."]],
  "先": [["我先做完作业，再去看电影。", "Wǒ xiān zuò wán zuòyè, zài qù kàn diànyǐng.", "Tôi làm xong bài tập trước rồi đi xem phim."], ["请先坐一会儿。", "Qǐng xiān zuò yíhuìr.", "Mời ngồi trước một lát."]],
  "后面": [["学校后面有一个公园。", "Xuéxiào hòumiàn yǒu yí ge gōngyuán.", "Phía sau trường có một công viên."], ["请看后面的练习。", "Qǐng kàn hòumiàn de liànxí.", "Xin xem bài tập ở phía sau."]],
  "外面": [["外面下雪了。", "Wàimiàn xiàxuě le.", "Ngoài trời tuyết rơi rồi."], ["我在外面等你。", "Wǒ zài wàimiàn děng nǐ.", "Tôi đợi bạn ở bên ngoài."]],
  "往": [["往前走到路口，再向左拐。", "Wǎng qián zǒu dào lùkǒu, zài xiàng zuǒ guǎi.", "Đi thẳng đến ngã tư rồi rẽ trái."], ["他往家走。", "Tā wǎng jiā zǒu.", "Anh ấy đi về phía nhà."]],
  "离": [["我家离公司不远。", "Wǒ jiā lí gōngsī bù yuǎn.", "Nhà tôi cách công ty không xa."], ["学校离这儿很近。", "Xuéxiào lí zhèr hěn jìn.", "Trường học cách đây rất gần."]],
  "千": [["我家离这儿一千米。", "Wǒ jiā lí zhèr yì qiān mǐ.", "Nhà tôi cách đây một nghìn mét."], ["这个城市有几千年历史。", "Zhège chéngshì yǒu jǐ qiān nián lìshǐ.", "Thành phố này có lịch sử vài nghìn năm."]],
  "百": [["这本书有一百多页。", "Zhè běn shū yǒu yì bǎi duō yè.", "Quyển sách này có hơn một trăm trang."], ["商店里有几百个人。", "Shāngdiàn lǐ yǒu jǐ bǎi ge rén.", "Trong cửa hàng có vài trăm người."]],
  "块": [["这杯咖啡二十块。", "Zhè bēi kāfēi èrshí kuài.", "Cốc cà phê này giá hai mươi tệ."], ["我买了两块蛋糕。", "Wǒ mǎi le liǎng kuài dàngāo.", "Tôi mua hai miếng bánh."]],
  "可能": [["他可能明天回来。", "Tā kěnéng míngtiān huílai.", "Có lẽ ngày mai anh ấy sẽ về."], ["今天晚上可能下雨。", "Jīntiān wǎnshang kěnéng xiàyǔ.", "Tối nay có thể mưa."]],
  "应该": [["你应该多休息。", "Nǐ yīnggāi duō xiūxi.", "Bạn nên nghỉ ngơi nhiều hơn."], ["我们应该准时到。", "Wǒmen yīnggāi zhǔnshí dào.", "Chúng ta nên đến đúng giờ."]],
  "真": [["你说得真好。", "Nǐ shuō de zhēn hǎo.", "Bạn nói hay thật."], ["今天真冷。", "Jīntiān zhēn lěng.", "Hôm nay lạnh thật."]],
  "错": [["这个答案错了。", "Zhège dá'àn cuò le.", "Đáp án này sai rồi."], ["我把名字写错了。", "Wǒ bǎ míngzi xiě cuò le.", "Tôi viết sai tên rồi."]],
  "高": [["这座楼很高。", "Zhè zuò lóu hěn gāo.", "Tòa nhà này rất cao."], ["我哥哥比我高一点儿。", "Wǒ gēge bǐ wǒ gāo yìdiǎnr.", "Anh trai tôi cao hơn tôi một chút."]],
  "长": [["这条路很长。", "Zhè tiáo lù hěn cháng.", "Con đường này rất dài."], ["她的头发很长。", "Tā de tóufa hěn cháng.", "Tóc cô ấy rất dài." ]],
  "绿": [["这片草地很绿。", "Zhè piàn cǎodì hěn lǜ.", "Bãi cỏ này rất xanh."], ["我喜欢绿色的衣服。", "Wǒ xǐhuan lǜsè de yīfu.", "Tôi thích quần áo màu xanh lá."]],
  "左边": [["左边那个红色的是我的。", "Zuǒbian nàge hóngsè de shì wǒ de.", "Cái màu đỏ bên trái là của tôi."], ["请坐在我左边。", "Qǐng zuò zài wǒ zuǒbian.", "Mời ngồi bên trái tôi."]],
  "右边": [["服务员站在门的右边。", "Fúwùyuán zhàn zài mén de yòubian.", "Nhân viên phục vụ đứng bên phải cửa."], ["右边的桌子空着。", "Yòubian de zhuōzi kōngzhe.", "Cái bàn bên phải đang trống."]],
  "旁边": [["房间旁边有一个小花园。", "Fángjiān pángbiān yǒu yí ge xiǎo huāyuán.", "Bên cạnh căn phòng có một khu vườn nhỏ."], ["我坐在朋友旁边。", "Wǒ zuò zài péngyou pángbiān.", "Tôi ngồi cạnh bạn mình."]],
  "努力": [["她努力学习汉语。", "Tā nǔlì xuéxí Hànyǔ.", "Cô ấy chăm chỉ học tiếng Trung."], ["我们会继续努力。", "Wǒmen huì jìxù nǔlì.", "Chúng tôi sẽ tiếp tục cố gắng."]],
  "完成": [["我今天完成了作业。", "Wǒ jīntiān wánchéng le zuòyè.", "Hôm nay tôi đã hoàn thành bài tập."], ["她完成了工作以后就回家。", "Tā wánchéng le gōngzuò yǐhòu jiù huí jiā.", "Cô ấy về nhà sau khi hoàn thành công việc."]],
  "回答": [["请回答这个问题。", "Qǐng huídá zhège wèntí.", "Xin hãy trả lời câu hỏi này."], ["他认真地回答了老师。", "Tā rènzhēn de huídá le lǎoshī.", "Anh ấy nghiêm túc trả lời giáo viên."]]
};
const measureWordExamples: Record<string, Array<[string, string, string]>> = {
  "个": [["我买了三个苹果。", "Wǒ mǎi le sān ge píngguǒ.", "Tôi mua ba quả táo."], ["这个问题不难。", "Zhège wèntí bù nán.", "Vấn đề này không khó."]],
  "双": [["我买了一双鞋。", "Wǒ mǎi le yì shuāng xié.", "Tôi mua một đôi giày."], ["这双筷子很干净。", "Zhè shuāng kuàizi hěn gānjìng.", "Đôi đũa này rất sạch."]],
  "口": [["我家有四口人。", "Wǒ jiā yǒu sì kǒu rén.", "Nhà tôi có bốn người."], ["请喝一口水。", "Qǐng hē yì kǒu shuǐ.", "Mời uống một ngụm nước."]],
  "瓶": [["桌上有一瓶水。", "Zhuō shàng yǒu yì píng shuǐ.", "Trên bàn có một chai nước."], ["我买了两瓶牛奶。", "Wǒ mǎi le liǎng píng niúnǎi.", "Tôi mua hai chai sữa."]],
  "条": [["他买了一条裤子。", "Tā mǎi le yì tiáo kùzi.", "Anh ấy mua một chiếc quần."], ["这条路很长。", "Zhè tiáo lù hěn cháng.", "Con đường này rất dài."]],
  "张": [["请给我一张纸。", "Qǐng gěi wǒ yì zhāng zhǐ.", "Làm ơn đưa tôi một tờ giấy."], ["墙上有一张照片。", "Qiáng shàng yǒu yì zhāng zhàopiàn.", "Trên tường có một tấm ảnh."]],
  "位": [["那位老师姓王。", "Nà wèi lǎoshī xìng Wáng.", "Vị giáo viên kia họ Vương."], ["我认识一位医生。", "Wǒ rènshi yí wèi yīshēng.", "Tôi quen một vị bác sĩ."]],
  "次": [["我去过北京两次。", "Wǒ qùguo Běijīng liǎng cì.", "Tôi đã đến Bắc Kinh hai lần."], ["请再说一次。", "Qǐng zài shuō yí cì.", "Xin nói lại một lần nữa."]],
  "层": [["我住在三层。", "Wǒ zhù zài sān céng.", "Tôi ở tầng ba."], ["这座楼有十层。", "Zhè zuò lóu yǒu shí céng.", "Tòa nhà này có mười tầng."]],
  "段": [["我每天走一段路。", "Wǒ měi tiān zǒu yí duàn lù.", "Mỗi ngày tôi đi bộ một quãng."], ["请读这一段。", "Qǐng dú zhè yí duàn.", "Xin đọc đoạn này."]],
  "件": [["我买了一件衣服。", "Wǒ mǎi le yí jiàn yīfu.", "Tôi mua một bộ quần áo."], ["这件事很重要。", "Zhè jiàn shì hěn zhòngyào.", "Việc này rất quan trọng."]],
  "辆": [["门口有一辆自行车。", "Ménkǒu yǒu yí liàng zìxíngchē.", "Ở cửa có một chiếc xe đạp."], ["他买了两辆车。", "Tā mǎi le liǎng liàng chē.", "Anh ấy mua hai chiếc xe."]],
  "度": [["今天气温是十度。", "Jīntiān qìwēn shì shí dù.", "Hôm nay nhiệt độ là mười độ."], ["水烧到一百度了。", "Shuǐ shāo dào yì bǎi dù le.", "Nước được đun đến một trăm độ rồi."]],
  "米": [["这张桌子一米长。", "Zhè zhāng zhuōzi yì mǐ cháng.", "Cái bàn này dài một mét."], ["我买了两米布。", "Wǒ mǎi le liǎng mǐ bù.", "Tôi mua hai mét vải."]],
  "元": [["这本书十元。", "Zhè běn shū shí yuán.", "Quyển sách này giá mười tệ."], ["一杯茶八元。", "Yì bēi chá bā yuán.", "Một cốc trà giá tám tệ."]],
  "本": [["我买了两本书。", "Wǒ mǎi le liǎng běn shū.", "Tôi mua hai quyển sách."], ["这本词典很新。", "Zhè běn cídiǎn hěn xīn.", "Quyển từ điển này còn mới." ]],
  "只": [["我家有两只猫。", "Wǒ jiā yǒu liǎng zhī māo.", "Nhà tôi có hai con mèo."], ["那只鸟在树上。", "Nà zhī niǎo zài shù shàng.", "Con chim kia ở trên cây."]],
  "小时": [["我每天学习两个小时。", "Wǒ měi tiān xuéxí liǎng ge xiǎoshí.", "Mỗi ngày tôi học hai tiếng."], ["坐公共汽车要一个小时。", "Zuò gōnggòng qìchē yào yí ge xiǎoshí.", "Đi xe buýt mất một tiếng."]],
  "公斤": [["这个西瓜有五公斤。", "Zhège xīguā yǒu wǔ gōngjīn.", "Quả dưa hấu này nặng năm ký."], ["我买了两公斤苹果。", "Wǒ mǎi le liǎng gōngjīn píngguǒ.", "Tôi mua hai ký táo."]],
  "半": [["我半个小时后回来。", "Wǒ bàn ge xiǎoshí hòu huílai.", "Nửa tiếng nữa tôi sẽ quay lại."], ["现在三点半。", "Xiànzài sān diǎn bàn.", "Bây giờ là ba giờ rưỡi."]],
  "刻": [["现在三点一刻。", "Xiànzài sān diǎn yí kè.", "Bây giờ là ba giờ mười lăm."], ["他一刻钟以后回来。", "Tā yí kè zhōng yǐhòu huílai.", "Anh ấy sẽ quay lại sau mười lăm phút."]],
  "杯": [["我想喝一杯茶。", "Wǒ xiǎng hē yì bēi chá.", "Tôi muốn uống một cốc trà."], ["桌上有两杯水。", "Zhuō shàng yǒu liǎng bēi shuǐ.", "Trên bàn có hai cốc nước."]]
};
const properNames = new Set(["小丽", "小刚", "小云", "小明", "小李", "小安", "周明", "李静", "大山", "马可", "李小美", "杨笑笑"]);
const tocVocabularyExtras: Record<string, Pick<VocabularyItem, "pinyin" | "meaning" | "partOfSpeech">> = {
  "一下": { pinyin: "yíxià", meaning: "một chút; thử làm", partOfSpeech: "bổ ngữ động lượng" }, "一些": { pinyin: "yìxiē", meaning: "một vài; một ít", partOfSpeech: "từ chỉ số lượng" }, "一点儿": { pinyin: "yìdiǎnr", meaning: "một chút", partOfSpeech: "từ chỉ số lượng" },
  "不但": { pinyin: "bùdàn", meaning: "không những", partOfSpeech: "liên từ" }, "不错": { pinyin: "búcuò", meaning: "khá tốt; không tệ", partOfSpeech: "tính từ" }, "个子": { pinyin: "gèzi", meaning: "tầm vóc; chiều cao", partOfSpeech: "danh từ" },
  "中文": { pinyin: "Zhōngwén", meaning: "tiếng Trung", partOfSpeech: "danh từ" }, "信用卡": { pinyin: "xìnyòngkǎ", meaning: "thẻ tín dụng", partOfSpeech: "danh từ" }, "先": { pinyin: "xiān", meaning: "trước; trước tiên", partOfSpeech: "phó từ" },
  "冬天": { pinyin: "dōngtiān", meaning: "mùa đông", partOfSpeech: "danh từ" }, "出院": { pinyin: "chūyuàn", meaning: "xuất viện", partOfSpeech: "động từ" }, "南方": { pinyin: "nánfāng", meaning: "miền nam", partOfSpeech: "danh từ" },
  "发": { pinyin: "fā", meaning: "gửi; phát ra", partOfSpeech: "động từ" }, "只有": { pinyin: "zhǐyǒu", meaning: "chỉ có; chỉ khi", partOfSpeech: "liên từ" }, "可乐": { pinyin: "kělè", meaning: "nước cola", partOfSpeech: "danh từ" },
  "后来": { pinyin: "hòulái", meaning: "về sau", partOfSpeech: "danh từ thời gian" }, "嘴": { pinyin: "zuǐ", meaning: "miệng", partOfSpeech: "danh từ" }, "夏天": { pinyin: "xiàtiān", meaning: "mùa hè", partOfSpeech: "danh từ" },
  "外面": { pinyin: "wàimiàn", meaning: "bên ngoài", partOfSpeech: "danh từ phương vị" }, "多了": { pinyin: "duō le", meaning: "hơn nhiều", partOfSpeech: "bổ ngữ mức độ" }, "女": { pinyin: "nǚ", meaning: "nữ; con gái", partOfSpeech: "danh từ/tính từ" },
  "小云": { pinyin: "Xiǎo Yún", meaning: "Tiểu Vân (tên người)", partOfSpeech: "tên riêng" }, "小丽": { pinyin: "Xiǎo Lì", meaning: "Tiểu Lệ (tên người)", partOfSpeech: "tên riêng" }, "小刚": { pinyin: "Xiǎo Gāng", meaning: "Tiểu Cương (tên người)", partOfSpeech: "tên riêng" }, "帮": { pinyin: "bāng", meaning: "giúp đỡ", partOfSpeech: "động từ" }, "度": { pinyin: "dù", meaning: "độ (đơn vị nhiệt độ/góc)", partOfSpeech: "lượng từ" },
  "往": { pinyin: "wǎng", meaning: "hướng về; đi về phía", partOfSpeech: "giới từ" }, "得多": { pinyin: "de duō", meaning: "hơn nhiều", partOfSpeech: "bổ ngữ mức độ" }, "感兴趣": { pinyin: "gǎn xìngqù", meaning: "cảm thấy hứng thú", partOfSpeech: "động từ" },
  "愿意": { pinyin: "yuànyì", meaning: "sẵn lòng", partOfSpeech: "động từ năng nguyện" }, "手": { pinyin: "shǒu", meaning: "bàn tay", partOfSpeech: "danh từ" }, "新年": { pinyin: "xīnnián", meaning: "năm mới", partOfSpeech: "danh từ" },
  "春天": { pinyin: "chūntiān", meaning: "mùa xuân", partOfSpeech: "danh từ" }, "最后": { pinyin: "zuìhòu", meaning: "cuối cùng", partOfSpeech: "phó từ/danh từ" }, "杨笑笑": { pinyin: "Yáng Xiàoxiào", meaning: "Dương Tiếu Tiếu (tên người)", partOfSpeech: "tên riêng" },
  "极了": { pinyin: "jíle", meaning: "cực kỳ; vô cùng", partOfSpeech: "bổ ngữ mức độ" }, "渴": { pinyin: "kě", meaning: "khát", partOfSpeech: "tính từ" }, "玩儿": { pinyin: "wánr", meaning: "chơi", partOfSpeech: "động từ" },
  "瓶子": { pinyin: "píngzi", meaning: "cái chai", partOfSpeech: "danh từ" }, "电子邮件": { pinyin: "diànzǐ yóujiàn", meaning: "thư điện tử", partOfSpeech: "danh từ" }, "男": { pinyin: "nán", meaning: "nam; con trai", partOfSpeech: "danh từ/tính từ" },
  "留学": { pinyin: "liúxué", meaning: "du học", partOfSpeech: "động từ" }, "病": { pinyin: "bìng", meaning: "bệnh; ốm", partOfSpeech: "danh từ/tính từ" }, "皮鞋": { pinyin: "píxié", meaning: "giày da", partOfSpeech: "danh từ" },
  "睡着": { pinyin: "shuìzháo", meaning: "ngủ thiếp đi", partOfSpeech: "động từ + bổ ngữ kết quả" }, "秋天": { pinyin: "qiūtiān", meaning: "mùa thu", partOfSpeech: "danh từ" }, "笔记本": { pinyin: "bǐjìběn", meaning: "sổ tay; máy tính xách tay", partOfSpeech: "danh từ" },
  "经理": { pinyin: "jīnglǐ", meaning: "giám đốc; quản lý", partOfSpeech: "danh từ" }, "绿": { pinyin: "lǜ", meaning: "xanh lá cây", partOfSpeech: "tính từ/danh từ" }, "聊天儿": { pinyin: "liáotiānr", meaning: "trò chuyện", partOfSpeech: "động từ" },
  "词典": { pinyin: "cídiǎn", meaning: "từ điển", partOfSpeech: "danh từ" }, "试": { pinyin: "shì", meaning: "thử; kiểm tra", partOfSpeech: "động từ" }, "请假": { pinyin: "qǐngjià", meaning: "xin nghỉ phép", partOfSpeech: "động từ" },
  "起来": { pinyin: "qǐlai", meaning: "đứng/dậy; bắt đầu", partOfSpeech: "bổ ngữ xu hướng" }, "起飞": { pinyin: "qǐfēi", meaning: "cất cánh", partOfSpeech: "động từ" }, "越来越": { pinyin: "yuèláiyuè", meaning: "ngày càng", partOfSpeech: "phó từ" },
  "路口": { pinyin: "lùkǒu", meaning: "ngã tư; giao lộ", partOfSpeech: "danh từ" }, "过来": { pinyin: "guòlai", meaning: "qua đây; lại đây", partOfSpeech: "bổ ngữ xu hướng" }, "饮料": { pinyin: "yǐnliào", meaning: "đồ uống", partOfSpeech: "danh từ" },
  "黄河": { pinyin: "Huáng Hé", meaning: "Hoàng Hà", partOfSpeech: "tên riêng" }, "鼻子": { pinyin: "bízi", meaning: "mũi", partOfSpeech: "danh từ" },
  "红色": { pinyin: "hóngsè", meaning: "màu đỏ", partOfSpeech: "tính từ/danh từ" }, "笔记本电脑": { pinyin: "bǐjìběn diànnǎo", meaning: "máy tính xách tay", partOfSpeech: "danh từ" },
  "小明": { pinyin: "Xiǎo Míng", meaning: "Tiểu Minh (tên người)", partOfSpeech: "tên riêng" }, "大山": { pinyin: "Dà Shān", meaning: "Đại Sơn (tên người)", partOfSpeech: "tên riêng" }, "李静": { pinyin: "Lǐ Jìng", meaning: "Lý Tĩnh (tên người)", partOfSpeech: "tên riêng" },
  "马可": { pinyin: "Mǎ Kě", meaning: "Mã Khả (tên người)", partOfSpeech: "tên riêng" }, "李小美": { pinyin: "Lǐ Xiǎoměi", meaning: "Lý Tiểu Mỹ (tên người)", partOfSpeech: "tên riêng" }, "村子": { pinyin: "cūnzi", meaning: "ngôi làng", partOfSpeech: "danh từ" }
};

const verbs = new Set("旅游 运动 踢足球 生病 跑步 起床 出院 休息 吃 打篮球 游泳 走 到 跳舞 上班 唱歌 说话 爬山 站 发烧 感冒 离开 聊天儿 睡着 锻炼 结婚 迟到 见面 上网 结束 起飞 打扫 留学 刷牙 哭 练习 骑 开车 工作 学习 洗澡 刮风 旅行".split(" "));
const adjectives = new Set("好 最好 高 忙 长 不错 好吃 远 慢 快 白 黑 贵 便宜 大 小 难 容易 胖 瘦 新鲜 甜 舒服 绿 聪明 热情 年轻 认真 饿 清楚 特别 久 满意 害怕 安静 健康 重要 一样 矮 方便 旧 主要 可爱 渴 饱 奇怪 短 蓝 难过 真正 红色 粉色 高兴 累 近".split(" "));
const tangibleNouns = new Set("眼睛 手表 报纸 牛奶 鱼 咖啡 衣服 门 自行车 羊肉 面条 公斤 铅笔 鸡蛋 西瓜 手机 雪 电影 票 灯 空调 地铁 筷子 啤酒 瓶子 笔记本 电子邮件 行李箱 护照 礼物 冰箱 节目 月亮 盘子 故事 声音 菜单 香蕉 皮鞋 帽子 米 鼻子 头发 耳朵 脸 马 鸟 黄河 船 照相机 信用卡 成绩 碗".split(" "));
const foodNouns = new Set("鱼 羊肉 面条 鸡蛋 西瓜 香蕉 米饭 苹果 花 生菜 蛋糕 水果 菜".split(" "));
const drinkNouns = new Set("牛奶 咖啡 茶 水 饮料 啤酒 可乐".split(" "));
const transportNouns = new Set("自行车 地铁 公共汽车 火车 飞机 出租车".split(" "));
const peopleNouns = new Set("丈夫 姐姐 孩子 妻子 弟弟 妹妹 爷爷 奶奶 叔叔 阿姨 服务员 客人 同事 经理 秘书 司机 校长 朋友 哥哥 妈妈 爸爸 男 女 太太".split(" "));
const timeNouns = new Set("生日 新年 周末 早上 晚上 春天 夏天 秋天 冬天".split(" "));
const placeNouns = new Set("房间 公司 教室 机场 宾馆 路 路口 火车站 图书馆 银行 超市 学校 地方 办公室 外面 南方 北方".split(" "));

function makeExamples(item: VocabularyItem, seed: Seed, core: boolean, level: 2 | 3, lessonNumber: number) {
  const exactKey = normalizeCourseExampleKey(`${level}-${lessonNumber}|${item.hanzi}|${item.pinyin}`);
  const curated = (level === 2
    ? [level2CourseExamples, level2Lessons6to10Examples, level2Lessons11to15Examples]
    : [level3CourseExamples, level3Lessons6to10Examples, level3Lessons11to15Examples, level3Lesson20Examples])
    .map((examples) => examples.get(exactKey))
    .find((examples) => examples?.length);
  if (curated?.length) return curated.map((example) => ({ ...example, sourceKind: "app-authored" as const, kind: "usage" as const }));
  const special = functionWordExamples[item.hanzi] ?? measureWordExamples[item.hanzi];
  if (special) return special.map(([hanzi, pinyin, meaning]) => ({ hanzi, pinyin, meaning }));
    const timeExamples: Record<string, Array<[string, string, string]>> = {
      "以前": [["我以前住在北京。", "Wǒ yǐqián zhù zài Běijīng.", "Trước đây tôi sống ở Bắc Kinh."], ["以前我们常常一起跑步。", "Yǐqián wǒmen chángcháng yìqǐ pǎobù.", "Trước đây chúng tôi thường chạy bộ cùng nhau."]],
      "去年": [["去年我去了北京。", "Qùnián wǒ qù le Běijīng.", "Năm ngoái tôi đã đến Bắc Kinh."], ["去年冬天这里下雪了。", "Qùnián dōngtiān zhèlǐ xiàxuě le.", "Mùa đông năm ngoái ở đây có tuyết."]],
      "时间": [["我现在没有时间。", "Wǒ xiànzài méi yǒu shíjiān.", "Bây giờ tôi không có thời gian."], ["我每天花很多时间学习。", "Wǒ měi tiān huā hěn duō shíjiān xuéxí.", "Ngày nào tôi cũng dành nhiều thời gian học."]]
    };
    if (timeExamples[item.hanzi]) return timeExamples[item.hanzi].map(([hanzi, pinyin, meaning]) => ({ hanzi, pinyin, meaning }));
  if (properNames.has(item.hanzi) || /专名|人名/.test(item.partOfSpeech)) {
    return [
      { hanzi: `${item.hanzi}今天去图书馆。`, pinyin: `${item.pinyin} jīntiān qù túshūguǎn.`, meaning: `Hôm nay ${item.meaning} đến thư viện.` },
      { hanzi: `我和${item.hanzi}一起学习。`, pinyin: `Wǒ hé ${item.pinyin} yìqǐ xuéxí.`, meaning: `Tôi học cùng ${item.meaning}.` }
    ];
  }
  const inPassage = seed.dialogue.filter((line) => line[1].includes(item.hanzi));
  const examples: Array<{ hanzi: string; pinyin: string; meaning: string }> = inPassage.slice(0, 2).map((line) => ({ hanzi: line[1], pinyin: line[2], meaning: line[3] }));
  if (examples.length === 2) return examples;
  const sameLevelSeeds = hsk2.includes(seed) ? hsk2 : hsk3;
  for (const relatedSeed of sameLevelSeeds) {
    if (examples.length >= 2) break;
    for (const [, hanzi, pinyin, meaning] of relatedSeed.dialogue) {
      if (!hanzi.includes(item.hanzi) || examples.some((example) => example.hanzi === hanzi)) continue;
      examples.push({ hanzi, pinyin, meaning });
      if (examples.length >= 2) break;
    }
  }
  for (const relatedSeed of sameLevelSeeds) {
    if (examples.length >= 2) break;
    for (const grammar of relatedSeed.grammar) {
      const [hanzi, pinyin, meaning] = grammarExampleFor(grammar.split("|")[0], relatedSeed);
      if (!hanzi.includes(item.hanzi) || examples.some((example) => example.hanzi === hanzi)) continue;
      examples.push({ hanzi, pinyin, meaning });
      if (examples.length >= 2) break;
    }
  }
  if (examples.length === 2) return examples;
  if (core) {
    // TOC terms use the passage when present, otherwise a simple topic-safe sentence by word class.
    const w = item.hanzi;
    const p = pinyinForWord(item);
    let fallback: Array<[string, string, string]>;
    if (peopleNouns.has(w)) fallback = w === "男" || w === "女" ? [[`他是${w}的。`, `Tā shì ${p} de.`, `Anh ấy là ${item.meaning}.`], [`我们班有${w}学生。`, `Wǒmen bān yǒu ${p} xuésheng.`, `Lớp chúng tôi có học sinh ${item.meaning}.`]] : [[`我和${w}一起去学校。`, `Wǒ hé ${p} yìqǐ qù xuéxiào.`, `Tôi cùng ${item.meaning} đến trường.`], [`${w}今天也来上课。`, `${p} jīntiān yě lái shàngkè.`, `Hôm nay ${item.meaning} cũng đến lớp.`]];
    else if (foodNouns.has(w)) fallback = [[`我喜欢吃${w}。`, `Wǒ xǐhuan chī ${p}.`, `Tôi thích ăn ${item.meaning}.`], [`妈妈买了${w}。`, `Māma mǎi le ${p}.`, `Mẹ đã mua ${item.meaning}.`]];
    else if (drinkNouns.has(w)) fallback = [[`我想喝${w}。`, `Wǒ xiǎng hē ${p}.`, `Tôi muốn uống ${item.meaning}.`], [`桌子上有${w}。`, `Zhuōzi shàng yǒu ${p}.`, `Trên bàn có ${item.meaning}.`]];
    else if (transportNouns.has(w)) fallback = [[`我坐${w}去上班。`, `Wǒ zuò ${p} qù shàngbān.`, `Tôi đi làm bằng ${item.meaning}.`], [`${w}站离我家很近。`, `${p} zhàn lí wǒ jiā hěn jìn.`, `Bến/trạm ${item.meaning} cách nhà tôi rất gần.`]];
    else if (timeNouns.has(w)) fallback = w === "生日" ? [["今天是我的生日。", "Jīntiān shì wǒ de shēngrì.", "Hôm nay là sinh nhật tôi."], ["他生日的时候，朋友都来了。", "Tā shēngrì de shíhou, péngyou dōu lái le.", "Đến sinh nhật anh ấy, bạn bè đều đến."]] : w === "新年" ? [["新年快到了，我们很高兴。", "Xīnnián kuài dào le, wǒmen hěn gāoxìng.", "Năm mới sắp đến, chúng tôi rất vui."], ["新年我们一起去看爷爷。", "Xīnnián wǒmen yìqǐ qù kàn yéye.", "Năm mới chúng tôi cùng đi thăm ông." ]] : [[`${w}的时候，天气很舒服。`, `${p} de shíhou, tiānqì hěn shūfu.`, `Vào ${item.meaning}, thời tiết rất dễ chịu.`], [`我喜欢${w}。`, `Wǒ xǐhuan ${p}.`, `Tôi thích ${item.meaning}.`]];
    else if (placeNouns.has(w)) fallback = [[`我今天去${w}办事。`, `Wǒ jīntiān qù ${p} bàn shì.`, `Hôm nay tôi đến ${item.meaning} để giải quyết công việc.`], [`她现在在${w}。`, `Tā xiànzài zài ${p}.`, `Bây giờ cô ấy đang ở ${item.meaning}.`]];
    else if (verbs.has(w)) fallback = [[`我们今天一起${w}。`, `Wǒmen jīntiān yìqǐ ${p}.`, `Hôm nay chúng ta cùng ${item.meaning}.`], [`周末我还想${w}。`, `Zhōumò wǒ hái xiǎng ${p}.`, `Cuối tuần tôi vẫn muốn ${item.meaning}.`]];
    else if (adjectives.has(w)) fallback = [[`这个地方很${w}。`, `Zhège dìfang hěn ${p}.`, `Nơi này rất ${item.meaning}.`], [`我觉得今天有点儿${w}。`, `Wǒ juéde jīntiān yǒudiǎnr ${p}.`, `Tôi thấy hôm nay hơi ${item.meaning}.`]];
    else if (tangibleNouns.has(w)) fallback = [[`我今天带了${w}。`, `Wǒ jīntiān dài le ${p}.`, `Hôm nay tôi mang theo ${item.meaning}.`], [`桌子上有${w}。`, `Zhuōzi shàng yǒu ${p}.`, `Trên bàn có ${item.meaning}.`]];
    else fallback = [[`我今天想了解${w}。`, `Wǒ jīntiān xiǎng liǎojiě ${p}.`, `Hôm nay tôi muốn tìm hiểu về ${item.meaning}.`], [`我们可以谈谈${w}。`, `Wǒmen kěyǐ tántan ${p}.`, `Chúng ta có thể trò chuyện về ${item.meaning}.`]];
    if (examples.length === 1) {
      const [hanzi, pinyin, meaning] = fallback[0];
      return [examples[0], { hanzi, pinyin, meaning }];
    }
    return fallback.map(([hanzi, pinyin, meaning]) => ({ hanzi, pinyin, meaning }));
  }
  // The list's supplemental terms are outside this unit's TOC vocabulary; these two original study-context sentences model the word as an item to learn.
  const wordPinyin = pinyinForWord(item);
  return [
    { hanzi: `我想知道“${item.hanzi}”的意思。`, pinyin: `Wǒ xiǎng zhīdào “${wordPinyin}” de yìsi.`, meaning: `Tôi muốn biết “${item.meaning}” có nghĩa là gì.`, kind: "pattern-practice" as const },
    { hanzi: `老师今天教我们“${item.hanzi}”。`, pinyin: `Lǎoshī jīntiān jiāo wǒmen “${wordPinyin}”.`, meaning: `Hôm nay giáo viên dạy chúng tôi từ “${item.meaning}”.`, kind: "pattern-practice" as const }
  ];
}

function grammarExampleFor(title: string, seed: Seed): [string, string, string] {
  if (/助动词“要”|动作的状态.*要/.test(title)) return ["新年就要到了。", "Xīnnián jiù yào dào le.", "Năm mới sắp đến rồi."];
  if (/程度副词“最”/.test(title)) return ["九月去北京旅游最好。", "Jiǔ yuè qù Běijīng lǚyóu zuì hǎo.", "Tháng Chín là thời điểm tốt nhất để du lịch Bắc Kinh."];
  if (/概数/.test(title)) return ["我等了一个多小时。", "Wǒ děng le yí ge duō xiǎoshí.", "Tôi đã đợi hơn một tiếng."];
  if (/“是不是”/.test(title)) return ["你是不是每天早上跑步？", "Nǐ shì bú shì měi tiān zǎoshang pǎobù?", "Có phải sáng nào bạn cũng chạy bộ không?"];
  if (/代词“每”/.test(title)) return ["我每天六点起床。", "Wǒ měi tiān liù diǎn qǐchuáng.", "Ngày nào tôi cũng thức dậy lúc sáu giờ."];
  if (/疑问代词“多”/.test(title)) return ["你弟弟多大？", "Nǐ dìdi duō dà?", "Em trai bạn bao nhiêu tuổi?"];
  if (/“的”字短语/.test(title)) return ["左边红色的是我的。", "Zuǒbian hóngsè de shì wǒ de.", "Cái màu đỏ bên trái là của tôi."];
  if (/一下/.test(title)) return ["请你看一下这张照片。", "Qǐng nǐ kàn yíxià zhè zhāng zhàopiàn.", "Bạn xem tấm ảnh này một chút nhé."];
  if (/语气副词“真”/.test(title)) return ["这件衣服真漂亮。", "Zhè jiàn yīfu zhēn piàoliang.", "Bộ quần áo này thật đẹp."];
  if (/“是……的”/.test(title)) return ["我是坐飞机来的。", "Wǒ shì zuò fēijī lái de.", "Tôi đã đến bằng máy bay."];
  if (/的时候/.test(title)) return ["下班的时候，我去超市买菜。", "Xiàbān de shíhou, wǒ qù chāoshì mǎi cài.", "Lúc tan làm, tôi đi siêu thị mua thức ăn."];
  if (/“已经”/.test(title)) return ["我已经做完作业了。", "Wǒ yǐjīng zuò wán zuòyè le.", "Tôi đã làm xong bài tập rồi."];
  if (/“就”/.test(title)) return ["我六点就起床了。", "Wǒ liù diǎn jiù qǐchuáng le.", "Tôi đã dậy từ sáu giờ."];
  if (/“还”/.test(title)) return ["他还在公司工作。", "Tā hái zài gōngsī gōngzuò.", "Anh ấy vẫn đang làm việc ở công ty."];
  if (/“有点儿”/.test(title)) return ["今天有点儿冷。", "Jīntiān yǒudiǎnr lěng.", "Hôm nay hơi lạnh."];
  if (/疑问代词“怎么”/.test(title)) return ["你怎么不吃了？", "Nǐ zěnme bù chī le?", "Sao bạn không ăn nữa?"];
  if (/量词的重叠/.test(title)) return ["这些问题我个个都检查了。", "Zhèxiē wèntí wǒ gège dōu jiǎnchá le.", "Tôi đã kiểm tra từng câu hỏi này."];
  if (/因为/.test(title)) return ["因为下雨，所以我们坐公共汽车去。", "Yīnwèi xiàyǔ, suǒyǐ wǒmen zuò gōnggòng qìchē qù.", "Vì trời mưa nên chúng tôi đi xe buýt."];
  if (/离/.test(title)) return ["我家离公司不远。", "Wǒ jiā lí gōngsī bù yuǎn.", "Nhà tôi cách công ty không xa."];
  if (/语气助词“呢”|“呢”询问处所/.test(title)) return ["我的手机呢？", "Wǒ de shǒujī ne?", "Điện thoại của tôi đâu rồi?"];
  if (/好吗/.test(title)) return ["我们明天一起去，好吗？", "Wǒmen míngtiān yìqǐ qù, hǎo ma?", "Ngày mai chúng ta cùng đi nhé?"];
  if (/副词“再”/.test(title)) return ["你想想再告诉我。", "Nǐ xiǎngxiang zài gàosu wǒ.", "Bạn nghĩ kỹ rồi nói cho tôi sau nhé."];
  if (/兼语句/.test(title)) return ["妈妈让我早点儿回家。", "Māma ràng wǒ zǎodiǎnr huí jiā.", "Mẹ bảo tôi về nhà sớm một chút."];
  if (/动词的重叠|双音节动词重叠/.test(title)) return ["我们先商量商量吧。", "Wǒmen xiān shāngliang shāngliang ba.", "Chúng ta bàn bạc trước nhé."];
  if (/结果补语(?!“好”)/.test(title)) return ["我已经做完题了。", "Wǒ yǐjīng zuò wán tí le.", "Tôi đã làm xong bài tập rồi."];
  if (/介词“从”/.test(title)) return ["我从公司坐公共汽车回家。", "Wǒ cóng gōngsī zuò gōnggòng qìchē huí jiā.", "Tôi đi xe buýt từ công ty về nhà."];
  if (/“第/.test(title)) return ["她是第一个到学校的。", "Tā shì dì yí ge dào xuéxiào de.", "Cô ấy là người đầu tiên đến trường."];
  if (/祈使句/.test(title)) return ["别找了，手机在桌子上呢。", "Bié zhǎo le, shǒujī zài zhuōzi shàng ne.", "Đừng tìm nữa, điện thoại ở trên bàn kìa."];
  if (/介词“对”/.test(title)) return ["这件事对我很重要。", "Zhè jiàn shì duì wǒ hěn zhòngyào.", "Việc này rất quan trọng đối với tôi."];
  if (/动词结构做定语/.test(title)) return ["这是我昨天买的衣服。", "Zhè shì wǒ zuótiān mǎi de yīfu.", "Đây là bộ quần áo tôi mua hôm qua."];
  if (/“比”字句|比较句.*比/.test(title)) return ["他比我大三岁。", "Tā bǐ wǒ dà sān suì.", "Anh ấy lớn hơn tôi ba tuổi."];
  if (/助动词“可能”/.test(title)) return ["他可能明天回来。", "Tā kěnéng míngtiān huílai.", "Có lẽ ngày mai anh ấy sẽ về."];
  if (/状态程度补语/.test(title)) return ["你穿得太少了。", "Nǐ chuān de tài shǎo le.", "Bạn mặc ít quá rồi."];
  if (/动态助词“着”/.test(title)) return ["门开着呢。", "Mén kāizhe ne.", "Cửa đang mở kìa."];
  if (/反问句/.test(title)) return ["你不是昨天来过吗？", "Nǐ bú shì zuótiān láiguo ma?", "Chẳng phải hôm qua bạn đã đến rồi sao?"];
  if (/介词“往”/.test(title)) return ["往前走到路口，再向左拐。", "Wǎng qián zǒu dào lùkǒu, zài xiàng zuǒ guǎi.", "Đi thẳng đến ngã tư rồi rẽ trái."];
  if (/动态助词“过”/.test(title)) return ["我看过这个电影两次。", "Wǒ kànguo zhège diànyǐng liǎng cì.", "Tôi đã xem bộ phim này hai lần."];
  if (/虽然/.test(title)) return ["虽然路很远，但是我们还是走过去。", "Suīrán lù hěn yuǎn, dànshì wǒmen háishi zǒu guòqu.", "Tuy đường xa nhưng chúng tôi vẫn đi bộ qua đó."];
  if (/动量补语“次”/.test(title)) return ["我去过北京两次。", "Wǒ qùguo Běijīng liǎng cì.", "Tôi đã đến Bắc Kinh hai lần."];
  if (/“都……了”/.test(title)) return ["都十点了，我们该回家了。", "Dōu shí diǎn le, wǒmen gāi huí jiā le.", "Đã mười giờ rồi, chúng ta nên về nhà thôi."];
  if (/结果补语“好”/.test(title)) return ["我已经把行李准备好了。", "Wǒ yǐjīng bǎ xíngli zhǔnbèi hǎo le.", "Tôi đã chuẩn bị hành lý xong rồi."];
  if (/一.*也|一.*都/.test(title)) return ["今天我一杯咖啡也没喝。", "Jīntiān wǒ yì bēi kāfēi yě méi hē.", "Hôm nay tôi không uống một cốc cà phê nào."];
  if (/连词“那”/.test(title)) return ["你想去，那我们一起走吧。", "Nǐ xiǎng qù, nà wǒmen yìqǐ zǒu ba.", "Bạn muốn đi thì chúng ta cùng đi nhé."];
  if (/简单趋向补语/.test(title)) return ["他什么时候回来？", "Tā shénme shíhou huílai?", "Khi nào anh ấy quay về?"];
  if (/两个动作连续/.test(title)) return ["他下班回家以后就做饭。", "Tā xiàbān huí jiā yǐhòu jiù zuò fàn.", "Anh ấy tan làm về nhà rồi nấu cơm."];
  if (/能……吗/.test(title)) return ["这么晚了，我能不着急吗？", "Zhème wǎn le, wǒ néng bù zháojí ma?", "Muộn thế này, sao tôi không lo được?"];
  if (/“还是”和“或者”/.test(title)) return ["你想喝茶还是咖啡？", "Nǐ xiǎng hē chá háishi kāfēi?", "Bạn muốn uống trà hay cà phê?"];
  if (/存在的表达/.test(title)) return ["桌子上放着很多饮料。", "Zhuōzi shàng fàngzhe hěn duō yǐnliào.", "Trên bàn có nhiều đồ uống."];
  if (/“会”表示可能/.test(title)) return ["明天可能会下雨。", "Míngtiān kěnéng huì xiàyǔ.", "Ngày mai có thể sẽ mưa."];
  if (/又……又/.test(title)) return ["她又聪明又热情。", "Tā yòu cōngming yòu rèqíng.", "Cô ấy vừa thông minh vừa nhiệt tình."];
  if (/动作的伴随/.test(title)) return ["她笑着跟客人说话。", "Tā xiàozhe gēn kèrén shuōhuà.", "Cô ấy mỉm cười nói chuyện với khách."];
  if (/“了”表示变化/.test(title)) return ["天气越来越暖和了。", "Tiānqì yuèláiyuè nuǎnhuo le.", "Thời tiết ngày càng ấm lên rồi."];
  if (/越来越/.test(title)) return ["最近天气越来越冷。", "Zuìjìn tiānqì yuèláiyuè lěng.", "Gần đây thời tiết ngày càng lạnh."];
  if (/可能补语/.test(title)) return ["这么多题，我今天做不完。", "Zhème duō tí, wǒ jīntiān zuò bu wán.", "Nhiều bài thế này, hôm nay tôi làm không hết."];
  if (/时段的表达/.test(title)) return ["我跟她认识五年了。", "Wǒ gēn tā rènshi wǔ nián le.", "Tôi quen cô ấy được năm năm rồi."];
  if (/变化表达/.test(title)) return ["以前我住在北方，现在住在南方了。", "Yǐqián wǒ zhù zài běifāng, xiànzài zhù zài nánfāng le.", "Trước đây tôi sống ở miền Bắc, giờ đã sống ở miền Nam rồi."];
  if (/动作伴随/.test(title)) return ["他拿着地图找路。", "Tā názhe dìtú zhǎo lù.", "Anh ấy cầm bản đồ tìm đường."];
  if (/“刚”和“刚才”/.test(title)) return ["我刚到家，刚才还在路上。", "Wǒ gāng dào jiā, gāngcái hái zài lùshang.", "Tôi vừa về đến nhà, lúc nãy vẫn còn ở trên đường."];
  if (/表达兴趣/.test(title)) return ["我对中国文化很感兴趣。", "Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.", "Tôi rất hứng thú với văn hóa Trung Quốc."];
  if (/“半”“刻”“差”/.test(title)) return ["现在差一刻八点。", "Xiànzài chà yí kè bā diǎn.", "Bây giờ còn mười lăm phút nữa là tám giờ."];
  if (/“又”和“再”/.test(title)) return ["我昨天又去了一次，明天还想再去。", "Wǒ zuótiān yòu qù le yí cì, míngtiān hái xiǎng zài qù.", "Hôm qua tôi lại đi thêm lần nữa, ngày mai vẫn muốn đi tiếp."];
  if (/越A越B/.test(title)) return ["这本书越看越有意思。", "Zhè běn shū yuè kàn yuè yǒu yìsi.", "Quyển sách này càng đọc càng thú vị."];
  if (/A跟B一样/.test(title)) return ["她说汉语说得跟中国人一样好。", "Tā shuō Hànyǔ shuō de gēn Zhōngguórén yíyàng hǎo.", "Cô ấy nói tiếng Trung giỏi như người Trung Quốc."];
  if (/概数的表达/.test(title)) return ["这儿有二十多个人。", "Zhèr yǒu èrshí duō ge rén.", "Ở đây có hơn hai mươi người."];
  if (/“把”字句1/.test(title)) return ["请把名字写在这张纸上。", "Qǐng bǎ míngzi xiě zài zhè zhāng zhǐ shàng.", "Xin viết tên lên tờ giấy này."];
  if (/“把”字句2/.test(title)) return ["请把护照放在桌子上。", "Qǐng bǎ hùzhào fàng zài zhuōzi shàng.", "Xin đặt hộ chiếu lên bàn."];
  if (/“把”字句3/.test(title)) return ["你把水果拿过来吧。", "Nǐ bǎ shuǐguǒ ná guòlai ba.", "Bạn mang hoa quả lại đây nhé."];
  if (/“才”和“就”/.test(title)) return ["他八点才到，我七点就到了。", "Tā bā diǎn cái dào, wǒ qī diǎn jiù dào le.", "Anh ấy tám giờ mới đến, còn tôi đã đến từ bảy giờ."];
  if (/复合趋向补语/.test(title)) return ["我昨天走回来了。", "Wǒ zuótiān zǒu huílai le.", "Hôm qua tôi đã đi bộ về đây."];
  if (/一边/.test(title)) return ["我一边走路，一边听音乐。", "Wǒ yìbiān zǒulù, yìbiān tīng yīnyuè.", "Tôi vừa đi bộ vừa nghe nhạc."];
  if (/先……/.test(title)) return ["我先做完作业，再去看电影。", "Wǒ xiān zuò wán zuòyè, zài qù kàn diànyǐng.", "Tôi làm xong bài tập trước rồi đi xem phim."];
  if (/除了/.test(title)) return ["除了星期天以外，我每天都上班。", "Chúle xīngqītiān yǐwài, wǒ měi tiān dōu shàngbān.", "Ngoài Chủ nhật, ngày nào tôi cũng đi làm."];
  if (/程度的表达/.test(title)) return ["今天的天气好极了。", "Jīntiān de tiānqì hǎo jí le.", "Thời tiết hôm nay tuyệt vời vô cùng."];
  if (/如果/.test(title)) return ["如果你累了，就休息一会儿。", "Rúguǒ nǐ lèi le, jiù xiūxi yíhuìr.", "Nếu bạn mệt thì nghỉ một lát."];
  if (/复杂的状态补语/.test(title)) return ["我累得下了班就想睡觉。", "Wǒ lèi de xià le bān jiù xiǎng shuìjiào.", "Tôi mệt đến mức tan làm là muốn ngủ ngay."];
  if (/单音节形容词重叠/.test(title)) return ["请把房间打扫得干干净净的。", "Qǐng bǎ fángjiān dǎsǎo de gāngānjìngjìng de.", "Hãy dọn phòng thật sạch sẽ nhé."];
  if (/疑问代词活用/.test(title)) return ["你去哪儿，我就去哪儿。", "Nǐ qù nǎr, wǒ jiù qù nǎr.", "Bạn đi đâu thì tôi đi đó."];
  if (/只要/.test(title)) return ["只要你愿意，我们就一起去。", "Zhǐyào nǐ yuànyì, wǒmen jiù yìqǐ qù.", "Chỉ cần bạn sẵn lòng thì chúng ta cùng đi."];
  if (/介词“关于”/.test(title)) return ["关于这件事，我们明天再谈。", "Guānyú zhè jiàn shì, wǒmen míngtiān zài tán.", "Về việc này, ngày mai chúng ta nói tiếp."];
  if (/趋向补语的引申义/.test(title)) return ["我终于想起来他的名字了。", "Wǒ zhōngyú xiǎngqǐlái tā de míngzi le.", "Cuối cùng tôi cũng nhớ ra tên anh ấy." ]
  if (/使、叫、让/.test(title)) return ["这件事让我很高兴。", "Zhè jiàn shì ràng wǒ hěn gāoxìng.", "Việc này khiến tôi rất vui."];
  if (/“被”字句/.test(title)) return ["我的手机被弟弟拿走了。", "Wǒ de shǒujī bèi dìdi ná zǒu le.", "Điện thoại của tôi bị em trai lấy đi rồi."];
  if (/只有/.test(title)) return ["只有努力学习，才能提高汉语水平。", "Zhǐyǒu nǔlì xuéxí, cái néng tígāo Hànyǔ shuǐpíng.", "Chỉ khi chăm chỉ học mới nâng cao được trình độ tiếng Trung."];
  const fallback = seed.dialogue.find((line) => line[1].includes(title.slice(0, 1))) ?? seed.dialogue[0];
  return [fallback[1], fallback[2], fallback[3]];
}

function cards(seed: Seed): GrammarPoint[] {
  return seed.grammar.map((point) => {
    const [title, pattern] = point.split("|");
    const [example, examplePinyin, exampleMeaning] = grammarExampleFor(title, seed);
    return { title, pattern, explanation: `Dùng cấu trúc này trong ngữ cảnh ${seed.topic.toLowerCase()}; chú ý vị trí các thành phần trong mẫu câu.`, example, examplePinyin, exampleMeaning, explanationSourceKind: "app-authored-practice" };
  });
}

function continuations(seed: Seed): Array<[string, string, string]> {
  const title = seed.title;
  if (/病|累|胖|健康|药|睡觉|休息|穿得/.test(title)) return [
    ["那你今天先休息，别太累了。", "Nà nǐ jīntiān xiān xiūxi, bié tài lèi le.", "Vậy hôm nay bạn nghỉ trước nhé, đừng mệt quá."],
    ["好，我会按医生说的做。", "Hǎo, wǒ huì àn yīshēng shuō de zuò.", "Được, mình sẽ làm theo lời bác sĩ."],
    ["需要我帮你买点儿东西吗？", "Xūyào wǒ bāng nǐ mǎi diǎnr dōngxi ma?", "Bạn có cần mình mua giúp thứ gì không?"],
    ["不用了，谢谢你关心我。", "Bú yòng le, xièxie nǐ guānxīn wǒ.", "Không cần đâu, cảm ơn bạn đã quan tâm."]
  ];
  if (/吃|饮料|水果|羊肉|面条/.test(title)) return [
    ["那我们再点一份吧。", "Nà wǒmen zài diǎn yí fèn ba.", "Vậy chúng ta gọi thêm một phần nhé."],
    ["好，我们一起吃。", "Hǎo, wǒmen yìqǐ chī.", "Được, chúng ta cùng ăn."],
    ["喝点儿水以后再聊吧。", "Hē diǎnr shuǐ yǐhòu zài liáo ba.", "Uống chút nước rồi nói tiếp nhé."],
    ["可以，这里的东西也很好吃。", "Kěyǐ, zhèlǐ de dōngxi yě hěn hǎochī.", "Được, đồ ăn ở đây cũng rất ngon."]
  ];
  if (/衣服|颜色|买这件|红色|比较|数学|历史|大三岁/.test(title)) return [
    ["那我再看看别的选择。", "Nà wǒ zài kànkan bié de xuǎnzé.", "Vậy mình xem thêm lựa chọn khác."],
    ["好，你可以先试一下。", "Hǎo, nǐ kěyǐ xiān shì yíxià.", "Được, bạn có thể thử trước."],
    ["你觉得这样合适吗？", "Nǐ juéde zhèyàng héshì ma?", "Bạn thấy như vậy có phù hợp không?"],
    ["我觉得挺合适，就这样吧。", "Wǒ juéde tǐng héshì, jiù zhèyàng ba.", "Mình thấy khá hợp, cứ vậy nhé."]
  ];
  if (/旅游|北京|公司|回来|路|城市|出发|上网|飞机|地铁/.test(title)) return [
    ["那我们什么时候出发？", "Nà wǒmen shénme shíhou chūfā?", "Vậy khi nào chúng ta xuất phát?"],
    ["明天早上吧，我先把东西准备好。", "Míngtiān zǎoshang ba, wǒ xiān bǎ dōngxi zhǔnbèi hǎo.", "Sáng mai nhé, mình chuẩn bị đồ trước."],
    ["到了以后，我们先去休息一下。", "Dào le yǐhòu, wǒmen xiān qù xiūxi yíxià.", "Đến nơi rồi chúng ta nghỉ một chút trước."],
    ["好，我会提前联系你。", "Hǎo, wǒ huì tíqián liánxì nǐ.", "Được, mình sẽ liên lạc với bạn trước."]
  ];
  if (/作业|考试|练习|学校|工作|学习|词典|图书馆/.test(title)) return [
    ["那我先把练习做完。", "Nà wǒ xiān bǎ liànxí zuò wán.", "Vậy mình làm xong bài tập trước."],
    ["好，遇到问题可以问我。", "Hǎo, yùdào wèntí kěyǐ wèn wǒ.", "Được, gặp câu hỏi thì có thể hỏi mình."],
    ["我会再检查一遍。", "Wǒ huì zài jiǎnchá yí biàn.", "Mình sẽ kiểm tra lại một lượt."],
    ["这样准备就更充分了。", "Zhèyàng zhǔnbèi jiù gèng chōngfèn le.", "Chuẩn bị như vậy sẽ chu đáo hơn."]
  ];
  return [
    ["那我们先把事情安排好。", "Nà wǒmen xiān bǎ shìqing ānpái hǎo.", "Vậy chúng ta sắp xếp việc trước nhé."],
    ["好，有不明白的地方再问吧。", "Hǎo, yǒu bù míngbai de dìfang zài wèn ba.", "Được, có chỗ nào chưa rõ thì hỏi sau nhé."],
    ["我也想多听听你的意见。", "Wǒ yě xiǎng duō tīngting nǐ de yìjiàn.", "Mình cũng muốn nghe thêm ý kiến của bạn."],
    ["没问题，我们一起商量。", "Méi wèntí, wǒmen yìqǐ shāngliang.", "Không vấn đề gì, chúng ta cùng bàn bạc."]
  ];
}

function dialogueFor(seed: Seed, level: 2 | 3): LessonContent["dialogue"] {
  const lines = [...seed.dialogue];
  const extra = continuations(seed);
  const targetLength = level === 2 ? 4 : 6;
  while (lines.length < targetLength) {
    const next = extra[(lines.length - seed.dialogue.length) % extra.length];
    const speaker = lines.length % 2 === 0 ? seed.dialogue[0][0] : seed.dialogue[1][0];
    lines.push([speaker, ...next] as [string, string, string, string]);
  }
  return lines.map(([speaker, hanzi, pinyin, meaning]) => ({ speaker, hanzi, pinyin, meaning }));
}

function questions(seed: Seed, level: number, lesson: number): QuizQuestion[] {
  const spoken = seed.dialogue[1];
  const grammar = seed.grammar[0].split("|");
  return [
    { id: `standard-hsk-${level}-${lesson}-1`, kind: "choice", prompt: `Trong đoạn hội thoại, người nói thứ hai nói: “${spoken[1]}” nghĩa là gì?`, pinyin: spoken[2], options: [spoken[3], "Tôi không hiểu câu hỏi.", "Ngày mai trời sẽ mưa."], answer: spoken[3], feedback: "Đọc lời thoại và xác định thông tin chính." },
    { id: `standard-hsk-${level}-${lesson}-2`, kind: "choice", prompt: `Mẫu nào được học trong phần ${grammar[0]}?`, pinyin: "", options: [grammar[1], seed.grammar[1]?.split("|")[1] ?? "主语 + 动词 + 宾语", "主语 + 了 + 吗"], answer: grammar[1], feedback: `Mẫu câu này luyện điểm ngữ pháp ${grammar[0]}.` }
  ];
}

function buildLevel(seeds: Seed[], level: 2 | 3, firstNumber: number): LessonContent[] {
  const sourceLevel = `HSK ${level}`;
  // Printed workbook starts were checked against the lesson divider pages. The last lesson in each workbook ends before a blank verso.
  const workbookStarts = level === 2 ? [7, 17, 27, 37, 47, 57, 67, 76, 85, 94, 103, 112, 121, 130, 139] : [5, 12, 19, 26, 33, 40, 47, 54, 61, 68, 75, 82, 89, 96, 103, 110, 117, 125, 132, 139];
  const vocabularyByHanzi = new Map<string, VocabularyItem[]>();
  for (const item of standardHskVocabulary) {
    const matches = vocabularyByHanzi.get(item.hanzi) ?? [];
    matches.push(item);
    vocabularyByHanzi.set(item.hanzi, matches);
  }
  const requestedWords = new Set(seeds.flatMap((seed) => seed.words.split(/\s+/)));
  const byWord = new Map<string, VocabularyItem>();
  for (const hanzi of requestedWords) {
    const candidates = vocabularyByHanzi.get(hanzi) ?? [];
    const item = candidates.find((candidate) => candidate.sourceLevels?.includes(sourceLevel)) ?? candidates[0];
    if (item) byWord.set(hanzi, item);
  }
  for (const [hanzi, detail] of Object.entries(tocVocabularyExtras)) {
    if (!byWord.has(hanzi)) byWord.set(hanzi, { id: `standard-hsk-${level}-toc-${hanzi}`, hanzi, pinyin: detail.pinyin, meaning: detail.meaning, partOfSpeech: detail.partOfSpeech, example: "", examplePinyin: "", exampleMeaning: "", sourceLevels: [sourceLevel] });
  }
  const focused = seeds.map((seed) => seed.words.split(/\s+/).map((word) => byWord.get(word)).filter((item): item is VocabularyItem => Boolean(item)));
  const vocabPerLesson = focused.map((items) => [...items]);
  return seeds.map((seed, index) => {
    const n = index + 1;
    const vocabulary = vocabPerLesson[index].map((item, itemIndex) => {
      const examples = makeExamples(item, seed, seed.words.split(/\s+/).includes(item.hanzi), level, n).map((example) => ({ ...example, sourceKind: "app-authored" as const }));
      return { ...item, id: `standard-hsk-${level}-l${n}-v${itemIndex + 1}`, sourceKind: "textbook" as const, partOfSpeech: item.partOfSpeech || `HSK ${level} 词汇`, examples, example: examples[0].hanzi, examplePinyin: examples[0].pinyin, exampleMeaning: examples[0].meaning };
    });
    const nextLessonPage = seeds[index + 1]?.page;
    let end = nextLessonPage ? nextLessonPage - 1 : (level === 2 ? 133 : 192);
    // Culture pages are separate textbook inserts between lessons, not lesson pages.
    const culturePages = level === 2 ? [54, 94] : [61, 105, 150];
    if (culturePages.includes(end)) end -= 1;
    const workbookEnd = workbookStarts[index + 1] ? workbookStarts[index + 1] - 1 : (level === 2 ? 147 : 145);
    return {
      id: `standard-hsk-${level}-lesson-${String(n).padStart(2, "0")}`,
      bookId: `standard-hsk-${level}` as LessonContent["bookId"], bookNumber: n, number: firstNumber + index,
      title: `Bài ${n}: ${seed.title}`, titleChinese: seed.title, topic: seed.topic,
      theoryPageRange: `${seed.page}-${end}`, workbookPageRange: `${workbookStarts[index]}-${workbookEnd}`,
      objectives: [`Trao đổi về ${seed.topic.toLowerCase()}.`, `Nhận biết và vận dụng ${seed.grammar.map((x) => x.split("|")[0]).join(", ")}.`],
      dialogue: dialogueFor(seed, level),
      vocabulary, grammar: cards(seed).map((point) => ({ ...point, sourceKind: "textbook" as const })), questions: questions(seed, level, n)
    };
  });
}

export const standardHskLessonsLevels2and3: LessonContent[] = [...buildLevel(hsk2, 2, 3001), ...buildLevel(hsk3, 3, 4001)];





