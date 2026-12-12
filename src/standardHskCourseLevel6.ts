import type { DialogueLine, GrammarPoint, LessonContent, QuizQuestion, VocabularyItem } from "./data";
import { standardHskVocabulary } from "./standardHskVocabulary";
import { standardHskCourseLevel6Examples } from "./standardHskCourseLevel6Examples";
import { standardHskCourseLevel6Lesson1Examples } from "./standardHskCourseLevel6Lesson1Examples";
import { standardHskCourseLevel6Lesson2Examples } from "./standardHskCourseLevel6Lesson2Examples";
import { standardHskCourseLevel6Lesson3Examples } from "./standardHskCourseLevel6Lesson3Examples";
import { standardHskCourseLevel6Lesson4Examples } from "./standardHskCourseLevel6Lesson4Examples";
import { standardHskCourseLevel6Lesson5Examples } from "./standardHskCourseLevel6Lesson5Examples";
import { standardHskCourseLevel6Lesson6Examples } from "./standardHskCourseLevel6Lesson6Examples";
import { standardHskCourseLevel6Lessons7to8Examples } from "./standardHskCourseLevel6Lessons7to8Examples";
import { standardHskCourseLevel6Lesson9Examples } from "./standardHskCourseLevel6Lesson9Examples";
import { standardHskCourseLevel6Lessons10to11Examples } from "./standardHskCourseLevel6Lessons10to11Examples";
import { standardHskCourseLevel6Lessons12to13Examples } from "./standardHskCourseLevel6Lessons12to13Examples";
import { standardHskCourseLevel6Lessons14to15Examples } from "./standardHskCourseLevel6Lessons14to15Examples";
import { standardHskCourseLevel6Lessons16to17Examples } from "./standardHskCourseLevel6Lessons16to17Examples";
import { standardHskCourseLevel6Lessons18to19Examples } from "./standardHskCourseLevel6Lessons18to19Examples";
import { standardHskCourseLevel6Lessons20to21Examples } from "./standardHskCourseLevel6Lessons20to21Examples";
import { standardHskCourseLevel6Lessons20to21SupplementExamples } from "./standardHskCourseLevel6Lessons20to21SupplementExamples";
import { standardHskCourseLevel6Lessons22to23Examples } from "./standardHskCourseLevel6Lessons22to23Examples";
import { standardHskCourseLevel6Lessons24to25Examples } from "./standardHskCourseLevel6Lessons24to25Examples";
import { standardHskCourseLevel6Lessons26to27Examples } from "./standardHskCourseLevel6Lessons26to27Examples";
import { standardHskCourseLevel6Lessons28to29Examples } from "./standardHskCourseLevel6Lessons28to29Examples";
import { standardHskCourseLevel6Lessons30to31Examples } from "./standardHskCourseLevel6Lessons30to31Examples";
import { standardHskCourseLevel6Lessons32to33Examples } from "./standardHskCourseLevel6Lessons32to33Examples";
import { standardHskCourseLevel6Lessons34to35Examples } from "./standardHskCourseLevel6Lessons34to35Examples";
import { standardHskCourseLevel6Lessons36to37Examples } from "./standardHskCourseLevel6Lessons36to37Examples";
import { standardHskCourseLevel6Lessons38to39Examples } from "./standardHskCourseLevel6Lessons38to39Examples";
import { standardHskCourseLevel6Lesson40Examples } from "./standardHskCourseLevel6Lesson40Examples";
import { standardHskCourseLevel6BookVocabulary } from "./standardHskCourseLevel6BookVocabulary";

type Pair = [hanzi: string, meaning: string, pinyin: string];
type GrammarSeed = [title: string, pattern: string, dialogueLine: number];
type Seed = {
  title: string; topic: string; page: number; anchors: string[];
  grammar: GrammarSeed[]; reading: Pair[];
};

// Lesson sequence, themes, printed textbook starts, and grammar-note anchors follow the local scanned HSK6 TOCs.
// The HSK exam-list vocabulary is assigned by these TOC anchors first, then balanced across the 40 lesson topics.
// Readings, examples, objectives, and exercises are original app content, not transcribed textbook passages.
const seeds: Seed[] = [
  { title: "孩子给我们的启示", topic: "亲子关系与孩子的成长", page: 14, anchors: ["启示", "老公", "爽快", "巴不得", "嚷", "拿手", "佳肴", "异常", "勤劳", "绅士", "风度", "十足", "督促", "打架", "别扭", "融洽", "亲密", "忽略", "嫉妒"], grammar: [["巴不得", "巴不得 + 动词/句子", 1], ["别提多……了", "别提多 + 形容词 + 了", 3]], reading: [["女儿说她的同学周末要来家里，我巴不得早点儿见到她。", "Con gái nói bạn học cuối tuần sẽ đến nhà, tôi chỉ mong được gặp bạn ấy sớm.", "nǚ ér shuō tā de tóng xué zhōu mò yào lái jiā lǐ， wǒ bā bù dé zǎo diǎn ér jiàn dào tā。"], ["孩子们一起做饭、整理房间，忙得不亦乐乎。", "Bọn trẻ cùng nấu ăn và dọn phòng, bận rộn mà vui vẻ.", "hái zi men yì qǐ zuò fàn、 zhěng lǐ fáng jiān， máng de bú yì lè hū。"], ["虽然他们偶尔为小事争论，转眼又和好了。", "Dù đôi khi chúng tranh luận chuyện nhỏ, thoáng chốc lại làm hòa.", "suī rán tā men ǒu ěr wèi xiǎo shì zhēng lùn， zhuǎn yǎn yòu hé hǎo le。"], ["看着孩子互相照顾，父母别提多高兴了。", "Nhìn bọn trẻ quan tâm lẫn nhau, cha mẹ vui biết bao.", "kàn zhe hái zi hù xiāng zhào gù， fù mǔ bié tí duō gāo xìng le。"]] },
  { title: "父母之爱", topic: "父母的关心与代际沟通", page: 24, anchors: ["父母", "关心", "理解", "陪伴", "成长"], grammar: [["恨不得", "恨不得 + 立刻/马上 + 动词", 0], ["不由得", "不由得 + 动词/形容词", 3]], reading: [["我出差前，妈妈一遍遍提醒我带好证件。", "Trước chuyến công tác, mẹ nhắc đi nhắc lại tôi mang đủ giấy tờ.", "wǒ chū chāi qián， mā mā yī biàn biàn tí xǐng wǒ dài hǎo zhèng jiàn。"], ["她恨不得马上把家里的水果都装进行李。", "Mẹ chỉ muốn xếp hết hoa quả ở nhà vào hành lý ngay lập tức.", "tā hèn bù dé mǎ shàng bǎ jiā lǐ de shuǐ guǒ dōu zhuāng jìn xíng lǐ。"], ["我告诉她公司已经安排好了，她才放心。", "Tôi nói công ty đã sắp xếp xong, mẹ mới yên tâm.", "wǒ gào sù tā gōng sī yǐ jīng ān pái hǎo le， tā cái fàng xīn。"], ["离开家的时候，我不由得想起她的叮嘱。", "Khi rời nhà, tôi bất giác nhớ lời dặn dò của mẹ.", "lí kāi jiā de shí hòu， wǒ bù yóu de xiǎng qǐ tā de dīng zhǔ。"]] },
  { title: "一盒月饼", topic: "中秋节与邻里情谊", page: 33, anchors: ["月饼", "中秋", "盒", "团圆", "邻居"], grammar: [["番", "一番 + 名词/动词", 1], ["过于", "过于 + 形容词/动词", 2], ["着呢", "形容词 + 着呢", 3]], reading: [["中秋节前，爷爷寄来一盒月饼，还附了一封信。", "Trước Tết Trung thu, ông gửi đến một hộp bánh trung thu và kèm lá thư.", "zhōng qiū jié qián， yé yé jì lái yī hé yuè bǐng， hái fù le yī fēng xìn。"], ["邻居听说我们刚搬来，特意送来一番祝福。", "Người hàng xóm nghe chúng tôi mới chuyển đến nên đặc biệt gửi lời chúc.", "lín jū tīng shuō wǒ men gāng bān lái， tè yì sòng lái yī fān zhù fú。"], ["我本来担心月饼太甜，尝了一块，味道并不过于甜。", "Ban đầu tôi sợ bánh quá ngọt, nhưng ăn thử một miếng thì vị không quá ngọt.", "wǒ běn lái dān xīn yuè bǐng tài tián， cháng le yī kuài， wèi dào bìng bù guò yú tián。"], ["这份心意暖和着呢，大家约好下个月再见。", "Tấm lòng ấy thật ấm áp, mọi người hẹn tháng sau gặp lại.", "zhè fèn xīn yì nuǎn huo zhe ne， dà jiā yuē hǎo xià gè yuè zài jiàn。"]] },
  { title: "完美的胜利", topic: "团队合作与体育比赛", page: 44, anchors: ["胜利", "比赛", "队员", "合作", "训练"], grammar: [["乘机", "乘机 + 动词", 1], ["不料", "不料 + 意外结果", 2], ["未免", "未免 + 形容词/动词", 3]], reading: [["决赛前，我们把每个人的任务又确认了一遍。", "Trước trận chung kết, chúng tôi xác nhận lại nhiệm vụ của từng người.", "jué sài qián， wǒ men bǎ měi gè rén de rèn wù yòu què rèn le yī biàn。"], ["对方队员换人时，队长乘机调整了我们的阵形。", "Khi đội bạn thay người, đội trưởng nhân cơ hội điều chỉnh đội hình.", "duì fāng duì yuán huàn rén shí， duì zhǎng chéng jī tiáo zhěng le wǒ men de zhèn xíng。"], ["不料比赛刚开始就下起大雨，场地变得很滑。", "Không ngờ trận đấu vừa bắt đầu thì mưa lớn, mặt sân trở nên trơn.", "bù liào bǐ sài gāng kāi shǐ jiù xià qǐ dà yǔ， chǎng dì biàn dé hěn huá。"], ["最后大家互相补位，赢得这场胜利并不容易。", "Cuối cùng mọi người bù vị trí cho nhau; chiến thắng này không hề dễ dàng.", "zuì hòu dà jiā hù xiāng bǔ wèi， yíng dé zhè chǎng shèng lì bìng bù róng yì。"]] },
  { title: "学一门外语需要理由吗？", topic: "外语学习与个人动机", page: 54, anchors: ["外语", "理由", "学习", "语言", "交流"], grammar: [["固然……但是……", "A固然……，但是B……", 2], ["无非", "无非是 + 名词/动词短语", 3], ["而已", "……而已", 3]], reading: [["有人学外语为了工作，有人只是喜欢认识不同地方的人。", "Có người học ngoại ngữ vì công việc, có người chỉ thích làm quen với người ở nơi khác.", "yǒu rén xué wài yǔ wèi le gōng zuò， yǒu rén zhǐ shì xǐ huān rèn shí bù tóng dì fāng de rén。"], ["我最初也不清楚自己为什么学，后来发现兴趣很重要。", "Ban đầu tôi cũng không rõ vì sao mình học, sau mới nhận ra hứng thú rất quan trọng.", "wǒ zuì chū yě bù qīng chǔ zì jǐ wèi shén me xué， hòu lái fā xiàn xìng qù hěn zhòng yào。"], ["通过语言了解另一种生活方式固然要花时间，但是收获很多。", "Dùng ngôn ngữ để hiểu lối sống khác quả cần thời gian, nhưng thu hoạch được nhiều.", "tōng guò yǔ yán liǎo jiě lìng yī zhǒng shēng huó fāng shì gù rán yào huā shí jiān， dàn shì shōu huò hěn duō。"], ["学习的理由无非是让自己多一种选择而已。", "Lý do học chẳng qua là để bản thân có thêm một lựa chọn.", "xué xí de lǐ yóu wú fēi shì ràng zì jǐ duō yī zhǒng xuǎn zé ér yǐ。"]] },
  { title: "当好职场插班生", topic: "职场新人适应团队", page: 65, anchors: ["职场", "插班生", "团队", "同事", "适应"], grammar: [["唯独", "唯独 + 名词/主语", 1], ["明明……却……", "明明 + 情况，却 + 相反结果", 2], ["大不了", "大不了 + 结果", 3]], reading: [["刚进公司时，我把每个流程都记在笔记本上。", "Khi mới vào công ty, tôi ghi mọi quy trình vào sổ.", "gāng jìn gōng sī shí， wǒ bǎ měi gè liú chéng dōu jì zài bǐ jì běn shàng。"], ["团队里唯独小周主动带我熟悉系统。", "Trong nhóm chỉ có Tiểu Chu chủ động giúp tôi làm quen hệ thống.", "tuán duì lǐ wéi dú xiǎo zhōu zhǔ dòng dài wǒ shú xī xì tǒng。"], ["我明明准备了完整的报告，却还是漏掉了一个数据。", "Tôi rõ ràng đã chuẩn bị báo cáo đầy đủ, vậy mà vẫn bỏ sót một số liệu.", "wǒ míng míng zhǔn bèi le wán zhěng de bào gào， què hái shì lòu diào le yí gè shù jù。"], ["同事陪我重新检查，说出了问题大不了再改。", "Đồng nghiệp cùng tôi kiểm tra lại và bảo có sai thì cùng sửa.", "tóng shì péi wǒ chóng xīn jiǎn chá， shuō chū le wèn tí dà bù liǎo zài gǎi。"]] },
  { title: "我的人生我做主", topic: "自主选择与人生规划", page: 74, anchors: ["人生", "做主", "选择", "规划", "责任"], grammar: [["于", "动词 + 于 + 名词/范围", 0], ["致使", "原因 + 致使 + 结果", 2], ["并非", "并非 + 名词/判断", 3]], reading: [["我的决定取决于长期目标，而不只在于眼前的方便。", "Quyết định của tôi phụ thuộc mục tiêu dài hạn, không chỉ là sự tiện lợi trước mắt.", "wǒ de jué dìng qǔ jué yú cháng qī mù biāo， ér bù zhǐ zài yú yǎn qián de fāng biàn。"], ["家人一开始不太赞成，我就把计划讲清楚。", "Ban đầu gia đình không tán thành lắm nên tôi giải thích kế hoạch.", "jiā rén yī kāi shǐ bù tài zàn chéng， wǒ jiù bǎ jì huà jiǎng qīng chǔ。"], ["缺少沟通致使我们误会了彼此的想法。", "Thiếu trao đổi khiến chúng tôi hiểu lầm suy nghĩ của nhau.", "quē shǎo gōu tōng zhì shǐ wǒ men wù huì le bǐ cǐ de xiǎng fǎ。"], ["独立做主并非拒绝帮助，而是愿意承担后果。", "Tự quyết không có nghĩa là từ chối giúp đỡ, mà là sẵn lòng chịu trách nhiệm.", "dú lì zuò zhǔ bìng fēi jù jué bāng zhù， ér shì yuàn yì chéng dān hòu guǒ。"]] },
  { title: "遇见原来的我", topic: "回忆、变化与自我认识", page: 85, anchors: ["原来", "回忆", "变化", "成长", "日记"], grammar: [["对……而言", "对 + 人/范围 + 而言，……", 0], ["有关", "与……有关", 2], ["不瞒你说", "不瞒你说，……", 3]], reading: [["整理旧房间时，我翻出十年前写的日记。", "Khi dọn phòng cũ, tôi tìm thấy cuốn nhật ký viết mười năm trước.", "zhěng lǐ jiù fáng jiān shí， wǒ fān chū shí nián qián xiě de rì jì。"], ["那时我对未来而言只有模糊的想象，还没有明确计划。", "Khi ấy, đối với tương lai tôi chỉ có hình dung mơ hồ, chưa có kế hoạch rõ ràng.", "nà shí wǒ duì wèi lái ér yán zhǐ yǒu mó hú de xiǎng xiàng， hái méi yǒu míng què jì huà。"], ["照片里的笑容和今天的我有关，也提醒我走过了很长的路。", "Nụ cười trong ảnh gắn với con người hôm nay và nhắc tôi đã đi một chặng dài.", "zhào piān lǐ de xiào róng hé jīn tiān de wǒ yǒu guān， yě tí xǐng wǒ zǒu guò le hěn zhǎng de lù。"], ["不瞒你说，我看完以后既怀念，也更珍惜现在。", "Nói thật, xem xong tôi vừa hoài niệm vừa trân trọng hiện tại hơn.", "bù mán nǐ shuō， wǒ kàn wán yǐ hòu jì huái niàn， yě gèng zhēn xī xiàn zài。"]] },
  { title: "不用手机的日子", topic: "数字生活与专注力", page: 96, anchors: ["手机", "专注", "习惯", "通红", "雪白"], grammar: [["通红、雪白", "形容词重叠/颜色词加强语气", 1], ["说A就A", "说 + 动作A + 就 + 动作A", 2], ["……得要命", "形容词/动词 + 得要命", 3]], reading: [["周末我把手机放进抽屉，决定一天不看消息。", "Cuối tuần tôi cất điện thoại vào ngăn kéo và quyết định không xem tin nhắn một ngày.", "zhōu mò wǒ bǎ shǒu jī fàng jìn chōu tì， jué dìng yī tiān bù kàn xiāo xī。"], ["上午阳光很好，我沿着河边散步，脸晒得通红。", "Buổi sáng nắng đẹp, tôi đi dọc bờ sông, mặt rám đỏ.", "shàng wǔ yáng guāng hěn hǎo， wǒ yán zhe hé biān sàn bù， liǎn shài dé tōng hóng。"], ["朋友说走就走，约我去书店看新书。", "Bạn tôi nói đi là đi, rủ tôi đến hiệu sách xem sách mới.", "péng yǒu shuō zǒu jiù zǒu， yuē wǒ qù shū diàn kàn xīn shū。"], ["一开始我急得要命，后来却发现时间变慢了。", "Lúc đầu tôi sốt ruột vô cùng, nhưng sau đó thấy thời gian như chậm lại.", "yī kāi shǐ wǒ jí dé yào mìng， hòu lái què fā xiàn shí jiān biàn màn le。"]] },
  { title: "全球化视野中的中国饮食", topic: "饮食文化与全球交流", page: 107, anchors: ["全球化", "饮食", "视野", "即便", "以至", "所在"], grammar: [["以至", "原因/程度逐步发展，以至 + 结果", 2], ["即便……也……", "即便 + 条件，也 + 结果", 3], ["所在", "名词 + 所在", 1]], reading: [["在海外城市，越来越多餐馆提供不同地区的中国菜。", "Ở các thành phố nước ngoài, ngày càng nhiều nhà hàng phục vụ món Trung Quốc vùng miền khác nhau.", "zài hǎi wài chéng shì， yuè lái yuè duō cān guǎn tí gōng bù tóng dì qū de zhōng guó cài。"], ["菜单会说明食材所在的地区，也介绍做法的特点。", "Thực đơn ghi vùng xuất xứ nguyên liệu và giới thiệu đặc trưng cách chế biến.", "cài dān huì shuō míng shí cái suǒ zài de dì qū， yě jiè shào zuò fǎ de tè diǎn。"], ["有些顾客第一次尝试，觉得香料的味道新鲜，以至于想学着做。", "Một số khách lần đầu thử thấy hương vị gia vị mới lạ, đến mức muốn học nấu.", "yǒu xiē gù kè dì yī cì cháng shì， jué de xiāng liào de wèi dào xīn xiān， yǐ zhì yú xiǎng xué zhe zuò。"], ["即便口味不同，人们也能从一桌菜开始交流。", "Dù khẩu vị khác nhau, mọi người vẫn có thể bắt đầu giao lưu từ một bàn ăn.", "jí biàn kǒu wèi bù tóng， rén men yě néng cóng yī zhuō cài kāi shǐ jiāo liú。"]] },
  { title: "我不在时，猫在干什么？", topic: "宠物行为与日常观察", page: 116, anchors: ["猫", "观察", "日常", "统统", "该干吗干吗"], grammar: [["统统", "统统 + 动词/形容词", 1], ["该……就……", "该 + 动词 + 就 + 动词", 3]], reading: [["我在客厅装了摄像头，想看看猫独自在家时做什么。", "Tôi lắp camera ở phòng khách để xem mèo làm gì khi ở nhà một mình.", "wǒ zài kè tīng zhuāng le shè xiàng tóu， xiǎng kàn kàn māo dú zì zài jiā shí zuò shén me。"], ["录像显示，它先睡了两个小时，又跳上窗台看鸟。", "Video cho thấy nó ngủ hai tiếng trước, rồi nhảy lên bệ cửa sổ ngắm chim.", "lù xiàng xiǎn shì， tā xiān shuì le liǎng gè xiǎo shí， yòu tiào shàng chuāng tái kàn niǎo。"], ["桌上的纸盒被它统统拖到了地上。", "Nó kéo hết các hộp giấy trên bàn xuống sàn.", "zhuō shàng de zhǐ hé bèi tā tǒng tǒng tuō dào le dì shàng。"], ["我回来以后，它该吃饭就吃饭，像什么也没发生。", "Khi tôi về, nó cứ đến giờ thì ăn, như chẳng có chuyện gì xảy ra.", "wǒ huí lái yǐ hòu， tā gāi chī fàn jiù chī fàn， xiàng shén me yě méi fā shēng。"]] },
  { title: "我们都爱白噪音", topic: "声音环境与睡眠", page: 126, anchors: ["白噪音", "声音", "睡眠", "不妨", "务必", "鉴于"], grammar: [["不妨", "不妨 + 动词", 1], ["务必", "务必 + 动词", 2], ["鉴于", "鉴于 + 情况，……", 3]], reading: [["室友说，雨声能让她更容易入睡。", "Bạn cùng phòng nói tiếng mưa giúp cô ấy dễ ngủ hơn.", "shì yǒu shuō， yǔ shēng néng ràng tā gèng róng yì rù shuì。"], ["如果最近压力大，不妨试着播放轻柔的白噪音。", "Nếu gần đây căng thẳng, bạn có thể thử bật âm thanh trắng dịu nhẹ.", "rú guǒ zuì jìn yā lì dà， bù fáng shì zhe bō fàng qīng róu de bái zào yīn。"], ["不过音量务必调低，别影响旁边的人。", "Nhưng nhất định phải chỉnh âm lượng nhỏ, đừng ảnh hưởng người bên cạnh.", "bù guò yīn liàng wù bì diào dī， bié yǐng xiǎng páng biān de rén。"], ["鉴于每个人对声音的反应不同，我们先听一会儿再决定。", "Vì mỗi người phản ứng với âm thanh khác nhau, ta nghe thử một lúc rồi quyết định.", "jiàn yú měi gè rén duì shēng yīn de fǎn yìng bù tóng， wǒ men xiān tīng yī huì er zài jué dìng。"]] },
  { title: "从旅游指南看世事变迁", topic: "旅游出版与城市变迁", page: 136, anchors: ["旅游指南", "指南", "变迁", "便于", "犹如"], grammar: [["便于", "便于 + 动词", 1], ["犹如", "A犹如B", 2], ["和……相比", "和 + 对象 + 相比，……", 3]], reading: [["我在旧书店找到一本三十年前出版的旅游指南。", "Tôi tìm được một cuốn cẩm nang du lịch xuất bản ba mươi năm trước ở hiệu sách cũ.", "wǒ zài jiù shū diàn zhǎo dào yī běn sān shí nián qián chū bǎn de lǚ yóu zhǐ nán。"], ["它把车站和旅馆标得很清楚，便于旅客查找。", "Sách đánh dấu ga và khách sạn rõ ràng, thuận tiện cho du khách tra cứu.", "tā bǎ chē zhàn hé lǚ guǎn biāo dé hěn qīng chǔ， biàn yú lǚ kè chá zhǎo。"], ["今天的街区犹如一张不断更新的地图。", "Khu phố ngày nay như một tấm bản đồ luôn được cập nhật.", "jīn tiān de jiē qū yóu rú yī zhāng bù duàn gēng xīn de dì tú。"], ["和旧指南相比，交通变了，居民的生活也更方便。", "So với cẩm nang cũ, giao thông đã thay đổi và cuộc sống người dân cũng tiện hơn.", "hé jiù zhǐ nán xiāng bǐ， jiāo tōng biàn le， jū mín de shēng huó yě gèng fāng biàn。"]] },
  { title: "背着电饭锅拍北极", topic: "极地旅行与摄影准备", page: 147, anchors: ["电饭锅", "北极", "摄影", "数量短语", "难以", "免得"], grammar: [["数量短语重叠", "一趟一趟/一件一件 + 动词", 1], ["难以", "难以 + 动词", 2], ["免得", "先做某事，免得 + 不好结果", 3]], reading: [["出发去北极前，阿青一件一件检查相机和保暖衣。", "Trước khi đi Bắc Cực, A Thanh kiểm tra từng chiếc máy ảnh và quần áo giữ ấm.", "chū fā qù běi jí qián， ā qīng yī jiàn yī jiàn jiǎn chá xiàng jī hé bǎo nuǎn yī。"], ["他还背了一口小电饭锅，方便在营地做饭。", "Anh còn mang một nồi cơm điện nhỏ để tiện nấu ăn ở trại.", "tā hái bèi le yī kǒu xiǎo diàn fàn guō， fāng biàn zài yíng dì zuò fàn。"], ["风雪一大，拍清楚远处的冰山就难以做到。", "Khi gió tuyết mạnh, khó mà chụp rõ núi băng ở xa.", "fēng xuě yī dà， pāi qīng chǔ yuǎn chù de bīng shān jiù nán yǐ zuò dào。"], ["我们把备用电池贴身收好，免得低温影响使用。", "Chúng tôi cất pin dự phòng sát người để tránh nhiệt độ thấp ảnh hưởng.", "wǒ men bǎ bèi yòng diàn chí tiē shēn shōu hǎo， miǎn de dī wēn yǐng xiǎng shǐ yòng。"]] },
  { title: "山脉上的雕刻", topic: "山地艺术与文化遗产", page: 156, anchors: ["山脉", "雕刻", "石刻", "时而", "不禁", "无不"], grammar: [["时而……时而……", "时而 + 情况，时而 + 情况", 1], ["不禁", "不禁 + 动词", 2], ["无不", "范围 + 无不 + 动词/形容词", 3]], reading: [["向导带我们沿着山路寻找古老的石刻。", "Hướng dẫn viên đưa chúng tôi men theo đường núi tìm những bức khắc đá cổ.", "xiàng dǎo dài wǒ men yán zhe shān lù xún zhǎo gǔ lǎo de shí kè。"], ["有些图案时而清晰，时而被风雨磨得模糊。", "Có hình khắc lúc rõ nét, lúc bị mưa gió bào mòn đến mờ.", "yǒu xiē tú àn shí ér qīng xī， shí ér bèi fēng yǔ mó dé mó hú。"], ["看到工匠留下的细节，我不禁停下来仔细观察。", "Thấy chi tiết người thợ để lại, tôi bất giác dừng lại quan sát kỹ.", "kàn dào gōng jiàng liú xià de xì jié， wǒ bù jīn tíng xià lái zǐ xì guān chá。"], ["同行的人无不感叹古人的耐心和技艺。", "Mọi người đi cùng đều cảm phục sự kiên nhẫn và kỹ nghệ của người xưa.", "tóng háng de rén wú bù gǎn tàn gǔ rén de nài xīn hé jì yì。"]] },
  { title: "徐健和他的野生动物摄影师们", topic: "野生动物摄影与保护", page: 167, anchors: ["徐健", "野生动物", "摄影师", "换句话说", "为……所……", "足以"], grammar: [["换句话说", "换句话说，……", 1], ["为……所……", "受事 + 为 + 施事 + 所 + 动词", 2], ["足以", "足以 + 动词/评价", 3]], reading: [["摄影师徐健在保护区工作多年，熟悉动物活动的规律。", "Nhiếp ảnh gia Từ Kiện làm việc nhiều năm trong khu bảo tồn và hiểu quy luật hoạt động của động vật.", "shè yǐng shī xú jiàn zài bǎo hù qū gōng zuò duō nián， shú xī dòng wù huó dòng de guī lǜ。"], ["换句话说，他们先学会安静等待，再寻找合适的角度。", "Nói cách khác, họ học cách lặng lẽ chờ trước rồi tìm góc chụp thích hợp.", "huàn jù huà shuō， tā men xiān xué huì ān jìng děng dài， zài xún zhǎo hé shì de jiǎo dù。"], ["他们的照片为许多观众所喜爱，也让保护问题受到关注。", "Ảnh của họ được nhiều khán giả yêu thích và khiến vấn đề bảo tồn được quan tâm.", "tā men de zhào piān wèi xǔ duō guān zhòng suǒ xǐ ài， yě ràng bǎo hù wèn tí shòu dào guān zhù。"], ["一次真实的相遇，足以改变人们对野生动物的看法。", "Một lần gặp gỡ chân thực cũng đủ thay đổi cách nhìn về động vật hoang dã.", "yī cì zhēn shí de xiāng yù， zú yǐ gǎi biàn rén men duì yě shēng dòng wù de kàn fǎ。"]] },
  { title: "小动物眼中的慢世界", topic: "小动物与自然节奏", page: 178, anchors: ["小动物", "慢世界", "蜗牛", "东奔西跑", "姑且"], grammar: [["东A西B", "东 + 动词 + 西 + 动词", 1], ["中（zhòng）", "动词 + 中（zhòng）", 2], ["姑且", "姑且 + 动词", 3]], reading: [["清晨我蹲在草地上，观察一只蜗牛慢慢爬行。", "Sáng sớm tôi ngồi xổm trên cỏ, quan sát một con ốc sên bò chậm rãi.", "qīng chén wǒ dūn zài cǎo dì shàng， guān chá yī zhī wō niú màn màn pá xíng。"], ["我们平时东奔西跑，很少留意脚边的小生命。", "Bình thường chúng ta chạy ngược chạy xuôi, hiếm khi để ý sinh vật nhỏ bên chân.", "wǒ men píng shí dōng bēn xī pǎo， hěn shǎo liú yì jiǎo biān de xiǎo shēng mìng。"], ["它正爬在叶片中，遇到阳光就停下来。", "Nó đang bò trên lá, gặp nắng thì dừng lại.", "tā zhèng pá zài yè piàn zhōng， yù dào yáng guāng jiù tíng xià lái。"], ["我姑且放慢脚步，陪它看完一场雨。", "Tôi tạm thời chậm bước, cùng nó ngắm trọn một cơn mưa.", "wǒ gū qiě fàng màn jiǎo bù， péi tā kàn wán yī cháng yǔ。"]] },
  { title: "神奇的丝瓜", topic: "植物生长与生活观察", page: 188, anchors: ["丝瓜", "藤", "种植", "随即", "宁愿", "A归A"], grammar: [["随即", "动作一，随即 + 动作二", 1], ["宁愿……也不……", "宁愿 + 选择A，也不 + 选择B", 2], ["A归A", "形容词/名词 + 归 + 形容词/名词", 3]], reading: [["奶奶在院子里种了几株丝瓜，藤很快爬上架子。", "Bà trồng vài gốc mướp trong sân, dây leo nhanh chóng bò lên giàn.", "nǎi nǎi zài yuàn zi lǐ zhǒng le jǐ zhū sī guā， téng hěn kuài pá shàng jià zi。"], ["雨一停，她随即去看看新开的花。", "Mưa vừa tạnh, bà lập tức đi xem bông hoa mới nở.", "yǔ yī tíng， tā suí jí qù kàn kàn xīn kāi de huā。"], ["她宁愿多走几步，也不踩到刚长出的幼苗。", "Bà thà đi vòng thêm vài bước còn hơn giẫm lên mầm non vừa mọc.", "tā nìng yuàn duō zǒu jǐ bù， yě bù cǎi dào gāng zhǎng chū de yòu miáo。"], ["丝瓜普通归普通，做好了却特别鲜甜。", "Mướp thì bình thường thật, nhưng nấu ngon lên lại rất thanh ngọt.", "sī guā pǔ tōng guī pǔ tōng， zuò hǎo liǎo què tè bié xiān tián。"]] },
  { title: "无阳光的深海世界", topic: "深海生态与科学探索", page: 197, anchors: ["深海", "阳光", "海底", "得以", "偏偏", "进而"], grammar: [["得以", "得以 + 动词", 1], ["偏偏", "偏偏 + 情况/结果", 2], ["进而", "条件/行动，进而 + 结果", 3]], reading: [["深海探测器下潜以后，研究人员得以记录从未见过的生物。", "Sau khi thiết bị thăm dò lặn sâu, các nhà nghiên cứu có thể ghi lại sinh vật chưa từng thấy.", "shēn hǎi tàn cè qì xià qián yǐ hòu， yán jiū rén yuán dé yǐ jì lù cóng wèi jiàn guò de shēng wù。"], ["那里没有阳光，偏偏有些生物还能发出蓝色的光。", "Nơi đó không có ánh nắng, vậy mà vài sinh vật vẫn phát ra ánh sáng xanh.", "nà lǐ méi yǒu yáng guāng， piān piān yǒu xiē shēng wù hái néng fā chū lán sè de guāng。"], ["科学家比较不同样本，进而了解它们怎样适应环境。", "Các nhà khoa học so sánh mẫu vật khác nhau để hiểu chúng thích nghi với môi trường ra sao.", "kē xué jiā bǐ jiào bù tóng yàng běn， jìn ér liǎo jiě tā men zěn yàng shì yìng huán jìng。"], ["这些发现帮助我们重新认识海洋生态。", "Những phát hiện này giúp chúng ta hiểu lại hệ sinh thái biển.", "zhè xiē fā xiàn bāng zhù wǒ men chóng xīn rèn shí hǎi yáng shēng tài。"]] },
  { title: "金鸡窝", topic: "乡村传说与民间故事", page: 207, anchors: ["金鸡窝", "传说", "村庄", "况且", "倒不如"], grammar: [["况且", "理由A，况且 + 理由B", 1], ["倒不如", "与其……，倒不如……", 3]], reading: [["村口有座小山，老人说山洞里藏着金鸡窝。", "Ở đầu làng có ngọn đồi nhỏ, người già kể trong hang có ổ gà vàng.", "cūn kǒu yǒu zuò xiǎo shān， lǎo rén shuō shān dòng lǐ cáng zhe jīn jī wō。"], ["孩子们听了很兴奋，约好天亮后一起去找。", "Bọn trẻ nghe xong rất hào hứng, hẹn trời sáng sẽ cùng đi tìm.", "hái zi men tīng le hěn xīng fèn， yuē hǎo tiān liàng hòu yì qǐ qù zhǎo。"], ["爷爷提醒他们别走远，况且山路下过雨，很滑。", "Ông nhắc chúng đừng đi xa, hơn nữa đường núi vừa mưa nên trơn.", "yé yé tí xǐng tā men bié zǒu yuǎn， kuàng qiě shān lù xià guò yǔ， hěn huá。"], ["大家商量后觉得，倒不如请向导带路。", "Bàn bạc xong, mọi người thấy chi bằng nhờ hướng dẫn viên dẫn đường.", "dà jiā shāng liáng hòu jué de， dào bù rú qǐng xiàng dǎo dài lù。"]] },
  { title: "未来商店", topic: "未来零售与智能服务", page: 14, anchors: ["未来商店", "购物", "屏幕", "仓库", "急剧", "川流不息", "登录", "指令", "根深蒂固", "不免", "预言", "革命", "改良", "欣欣向荣", "储备", "结算", "模式", "把手", "装卸", "相应", "仪器", "以免", "清理"], grammar: [["急剧", "急剧 + 变化动词", 1], ["不免", "不免 + 动词/形容词", 2], ["以免", "先做某事，以免 + 不好结果", 3]], reading: [["未来商店里，顾客在屏幕上登录账户，输入几条指令就能选好商品。", "Trong cửa hàng tương lai, khách đăng nhập trên màn hình và nhập vài lệnh là chọn xong hàng.", "wèi lái shāng diàn lǐ， gù kè zài píng mù shàng dēng lù zhàng hù， shū rù jǐ tiáo zhǐ lìng jiù néng xuǎn hǎo shāng pǐn。"], ["智能购物车会显示货物所在的位置，便于大家快速寻找。", "Xe mua sắm thông minh hiển thị vị trí hàng hóa để mọi người tìm nhanh.", "zhì néng gòu wù chē huì xiǎn shì huò wù suǒ zài de wèi zhì， biàn yú dà jiā kuài sù xún zhǎo。"], ["这种变化来得急剧，老习惯不免受到影响。", "Sự thay đổi này đến nhanh chóng, thói quen cũ khó tránh bị ảnh hưởng.", "zhè zhǒng biàn huà lái de jí jù， lǎo xí guàn bù miǎn shòu dào yǐng xiǎng。"], ["工作人员定期检查系统，以免付款时出现问题。", "Nhân viên kiểm tra hệ thống định kỳ để tránh trục trặc khi thanh toán.", "gōng zuò rén yuán dìng qī jiǎn chá xì tǒng， yǐ miǎn fù kuǎn shí chū xiàn wèn tí。"]] },
  { title: "2050年的汽车什么样？", topic: "未来交通与汽车技术", page: 23, anchors: ["汽车", "交通", "能源", "环保", "大大", "远远", "大致"], grammar: [["动不动", "动不动就 + 动词/情况", 0], ["大大、远远", "大大/远远 + 超过/提高/改善", 2], ["大致", "大致 + 估计/说明", 3]], reading: [["你觉得五十年后的汽车会是什么样？", "Bạn nghĩ ô tô sau năm mươi năm sẽ như thế nào?", "nǐ jué de wǔ shí nián hòu de qì chē huì shì shén me yàng？"], ["工程师说，新型电池的续航能力可能远远超过现在。", "Kỹ sư nói pin mới có thể chạy được xa hơn hiện nay rất nhiều.", "gōng chéng shī shuō， xīn xíng diàn chí de xù háng néng lì kě néng yuǎn yuǎn chāo guò xiàn zài。"], ["车载系统能自动调节速度，不会动不动就急刹车。", "Hệ thống trên xe tự điều chỉnh tốc độ, không phanh gấp liên tục.", "chē zài xì tǒng néng zì dòng tiáo jié sù dù， bú huì dòng bù dòng jiù jí shā chē。"], ["我们现在只能大致预测技术方向，还要考虑安全和环保。", "Hiện chúng ta chỉ có thể dự đoán đại thể hướng công nghệ, còn phải cân nhắc an toàn và môi trường.", "wǒ men xiàn zài zhǐ néng dà zhì yù cè jì shù fāng xiàng， hái yào kǎo lǜ ān quán hé huán bǎo。"]] },
  { title: "大数据时代", topic: "数据分析与个人信息", page: 33, anchors: ["大数据", "数据", "信息", "隐私", "加以", "特意", "紧缩句"], grammar: [["加以", "加以 + 双音节动词", 1], ["特意", "特意 + 动词", 2], ["紧缩句", "条件/关联词压缩表达", 3]], reading: [["现在很多服务会根据用户数据提供个性化建议。", "Hiện nhiều dịch vụ đưa ra gợi ý cá nhân hóa dựa trên dữ liệu người dùng.", "xiàn zài hěn duō fú wù huì gēn jù yòng hù shù jù tí gōng gè xìng huà jiàn yì。"], ["企业必须加以保护，不能随意公开个人信息。", "Doanh nghiệp phải bảo vệ thông tin, không thể tùy tiện công khai dữ liệu cá nhân.", "qǐ yè bì xū jiā yǐ bǎo hù， bù néng suí yì gōng kāi gè rén xìn xī。"], ["这家平台特意设置了隐私选项，让用户自己决定。", "Nền tảng này đặc biệt thiết lập tùy chọn riêng tư để người dùng tự quyết định.", "zhè jiā píng tái tè yì shè zhì le yǐn sī xuǎn xiàng， ràng yòng hù zì jǐ jué dìng。"], ["数据越多，分析越准；但收集越多，责任也越大。", "Dữ liệu càng nhiều, phân tích càng chính xác; nhưng thu thập càng nhiều, trách nhiệm càng lớn.", "shù jù yuè duō， fēn xī yuè zhǔn； dàn shōu jí yuè duō， zé rèn yě yuè dà。"]] },
  { title: "体育明星们的离奇遭遇", topic: "体育新闻与意外事件", page: 42, anchors: ["体育明星", "遭遇", "离奇", "能A就A", "即将", "别说"], grammar: [["能A就A", "能 + 动词 + 就 + 动词", 1], ["即将", "即将 + 动词", 2], ["别说", "别说 + A，就连 + B + 也……", 3]], reading: [["比赛即将开始时，一位明星球员发现球鞋不见了。", "Khi trận đấu sắp bắt đầu, một ngôi sao phát hiện giày thi đấu biến mất.", "bǐ sài jí jiāng kāi shǐ shí， yī wèi míng xīng qiú yuán fā xiàn qiú xié bú jiàn le。"], ["工作人员能找就找，能借就借，大家一起想办法。", "Nhân viên tìm được thì tìm, mượn được thì mượn, mọi người cùng nghĩ cách.", "gōng zuò rén yuán néng zhǎo jiù zhǎo， néng jiè jiù jiè， dà jiā yì qǐ xiǎng bàn fǎ。"], ["最后球鞋在更衣室的柜子里，原来是队友拿错了。", "Cuối cùng giày nằm trong tủ phòng thay đồ; hóa ra đồng đội cầm nhầm.", "zuì hòu qiú xié zài gēng yī shì de guì zi lǐ， yuán lái shì duì yǒu ná cuò le。"], ["别说球员松了一口气，就连观众也跟着笑了。", "Đừng nói cầu thủ thở phào, ngay cả khán giả cũng bật cười.", "bié shuō qiú yuán sōng le yì kǒu qì， jiù lián guān zhòng yě gēn zhe xiào le。"]] },
  { title: "草船借箭", topic: "历史故事与谋略", page: 52, anchors: ["草船借箭", "诸葛亮", "曹操", "箭", "谋略", "来来回回", "不成", "左……右……"], grammar: [["来来回回", "来来回回 + 动词", 1], ["不成", "动词 + 不成", 2], ["左……右……", "左 + 动词 + 右 + 动词", 3]], reading: [["雾很大，诸葛亮让士兵把草船开到江面上。", "Sương mù dày, Gia Cát Lượng bảo binh lính đưa thuyền cỏ ra giữa sông.", "wù hěn dà， zhū gě liàng ràng shì bīng bǎ cǎo chuán kāi dào jiāng miàn shàng。"], ["船在江上来来回回，曹军看不清对岸的情况。", "Thuyền qua lại trên sông, quân Tào không nhìn rõ tình hình bờ bên kia.", "chuán zài jiāng shàng lái lái huí huí， cáo jūn kàn bù qīng duì àn de qíng kuàng。"], ["士兵们左敲鼓，右呐喊，城上的人都以为敌军来了。", "Binh lính đánh trống bên trái, hò hét bên phải, quân trên thành tưởng địch tới.", "shì bīng men zuǒ qiāo gǔ， yòu nà hǎn， chéng shàng de rén dōu yǐ wéi dí jūn lái le。"], ["等船装满箭，大家顺利返回，计划果然成功。", "Khi thuyền đầy tên, mọi người trở về thuận lợi; kế hoạch quả nhiên thành công.", "děng chuán zhuāng mǎn jiàn， dà jiā shùn lì fǎn huí， jì huà guǒ rán chéng gōng。"]] },
  { title: "奇异的灯光", topic: "自然现象与光学观察", page: 62, anchors: ["灯光", "光线", "夜晚", "向来", "一贯", "与‘个’相关的格式"], grammar: [["向来", "主语 + 向来 + 动词/形容词", 0], ["一贯", "一贯 + 作风/态度/做法", 1], ["与“个”相关的格式", "V + 个 + 结果/状态", 3]], reading: [["村里的老人向来相信山上偶尔出现的蓝光有原因。", "Người già trong làng vốn tin ánh sáng xanh thỉnh thoảng xuất hiện trên núi đều có nguyên nhân.", "cūn lǐ de lǎo rén xiàng lái xiāng xìn shān shàng ǒu ěr chū xiàn de lán guāng yǒu yuán yīn。"], ["小林一贯喜欢观察自然现象，便带上相机去记录。", "Tiểu Lâm vốn thích quan sát hiện tượng tự nhiên nên mang máy ảnh đi ghi lại.", "xiǎo lín yí guàn xǐ huān guān chá zì rán xiàn xiàng， biàn dài shàng xiàng jī qù jì lù。"], ["他们等到天黑，发现湿地上的气体遇火后发出微光。", "Họ đợi trời tối rồi phát hiện khí trên vùng đất ẩm phát sáng nhẹ khi gặp lửa.", "tā men děng dào tiān hēi， fā xiàn shī dì shàng de qì tǐ yù huǒ hòu fā chū wēi guāng。"], ["大家讨论个明白，才知道这不是神秘的灯，而是自然现象。", "Mọi người bàn cho rõ mới biết đó không phải đèn thần bí mà là hiện tượng tự nhiên.", "dà jiā tǎo lùn gè míng bái， cái zhī dào zhè bú shì shén mì de dēng， ér shì zì rán xiàn xiàng。"]] },
  { title: "完璧归赵", topic: "历史典故与诚信担当", page: 71, anchors: ["完璧归赵", "和氏璧", "赵国", "秦国", "预先", "哪怕", "反之"], grammar: [["预先", "预先 + 动词", 1], ["哪怕……也……", "哪怕 + 条件，也 + 结果", 2], ["反之", "正面情况；反之，……", 3]], reading: [["使者接受任务后，预先了解了秦国的安排。", "Sứ giả nhận nhiệm vụ rồi tìm hiểu trước sự sắp xếp của nước Tần.", "shǐ zhě jiē shòu rèn wù hòu， yù xiān liǎo jiě le qín guó de ān pái。"], ["他带着和氏璧进宫，仔细说明赵王的诚意。", "Ông mang ngọc Hòa Thị vào cung và giải thích kỹ thành ý của vua Triệu.", "tā dài zhe hé shì bì jìn gōng， zǐ xì shuō míng zhào wáng de chéng yì。"], ["哪怕谈判不顺利，他也要守住国家的尊严。", "Dù đàm phán không thuận lợi, ông vẫn phải giữ gìn thể diện quốc gia.", "nǎ pà tán pàn bù shùn lì， tā yě yào shǒu zhù guó jiā de zūn yán。"], ["最后宝玉完好归还赵国；反之，若失信，后果难以承担。", "Cuối cùng ngọc báu được trả nguyên vẹn về Triệu; ngược lại, thất tín thì hậu quả khó gánh.", "zuì hòu bǎo yù wán hǎo guī huán zhào guó； fǎn zhī， ruò shī xìn， hòu guǒ nán yǐ chéng dān。"]] },
  { title: "高山流水遇知音", topic: "音乐、友情与知己", page: 81, anchors: ["高山流水", "知音", "音乐", "琴", "不时", "逐", "反之"], grammar: [["不时", "不时 + 动词", 1], ["逐", "逐 + 时间/步骤", 2], ["反之", "正面判断；反之，……", 3]], reading: [["伯牙在江边弹琴，琴声不时传到山谷深处。", "Bá Nha gảy đàn bên sông, tiếng đàn thỉnh thoảng vọng sâu vào thung lũng.", "bó yá zài jiāng biān tán qín， qín shēng bù shí chuán dào shān gǔ shēn chù。"], ["钟子期听了一会儿，逐句说出自己听到的意境。", "Tử Kỳ nghe một lúc, lần lượt nói ra cảnh giới mình cảm nhận.", "zhōng zi qī tīng le yī huì er， zhú jù shuō chū zì jǐ tīng dào de yì jìng。"], ["伯牙惊讶地发现，对方真的听懂了琴声。", "Bá Nha kinh ngạc nhận ra đối phương thật sự hiểu tiếng đàn.", "bó yá jīng yà dì fā xiàn， duì fāng zhēn de tīng dǒng le qín shēng。"], ["知音难得；反之，若无人理解，再美的音乐也会孤单。", "Tri âm khó gặp; ngược lại, không ai thấu hiểu thì nhạc hay đến mấy cũng cô quạnh.", "zhī yīn nán dé； fǎn zhī， ruò wú rén lǐ jiě， zài měi de yīn yuè yě huì gū dān。"]] },
  { title: "“笑”的备忘录", topic: "笑声、情绪与人际关系", page: 92, anchors: ["笑", "备忘录", "情绪", "记录", "哪怕", "大大", "来来回回"], grammar: [["哪怕……也……", "哪怕 + 情况，也 + 结果", 0], ["大大、远远", "大大/远远 + 改变/增加", 2], ["来来回回", "来来回回 + 动词", 3]], reading: [["我开始记录每天让自己笑出来的小事。", "Tôi bắt đầu ghi lại những chuyện nhỏ khiến mình bật cười mỗi ngày.", "wǒ kāi shǐ jì lù měi tiān ràng zì jǐ xiào chū lái de xiǎo shì。"], ["哪怕工作再忙，我也会和朋友聊几分钟。", "Dù công việc bận đến đâu, tôi vẫn trò chuyện với bạn vài phút.", "nǎ pà gōng zuò zài máng， wǒ yě huì hé péng yǒu liáo jǐ fēn zhōng。"], ["坚持一段时间后，我发现心情大大改善了。", "Sau một thời gian kiên trì, tôi nhận ra tâm trạng cải thiện đáng kể.", "jiān chí yī duàn shí jiān hòu， wǒ fā xiàn xīn qíng dà dà gǎi shàn le。"], ["翻看备忘录时，那些笑声又在脑海里来来回回。", "Khi xem sổ ghi nhớ, những tiếng cười lại vang đi vang lại trong đầu.", "fān kàn bèi wàng lù shí， nà xiē xiào shēng yòu zài nǎo hǎi lǐ lái lái huí huí。"]] },
  { title: "你睡好了吗？", topic: "睡眠习惯与身心健康", page: 103, anchors: ["睡眠", "习惯", "休息", "健康", "与‘个’相关的格式", "预先"], grammar: [["与“个”相关的格式", "动词 + 个 + 结果/状态", 1], ["预先", "预先 + 安排/准备", 2], ["不时", "不时 + 动词", 3]], reading: [["医生问我最近睡得怎么样，我说常常半夜醒来。", "Bác sĩ hỏi gần đây tôi ngủ thế nào; tôi nói thường tỉnh giữa đêm.", "yī shēng wèn wǒ zuì jìn shuì dé zěn me yàng， wǒ shuō cháng cháng bàn yè xǐng lái。"], ["他建议我睡前洗个热水澡，放下手机早点儿休息。", "Bác sĩ khuyên tôi tắm nước nóng trước khi ngủ, đặt điện thoại xuống và nghỉ sớm.", "tā jiàn yì wǒ shuì qián xǐ gè rè shuǐ zǎo， fàng xià shǒu jī zǎo diǎn ér xiū xī。"], ["我预先把第二天要做的事写下来，心里轻松多了。", "Tôi ghi trước việc cần làm hôm sau, trong lòng nhẹ nhõm hơn nhiều.", "wǒ yù xiān bǎ dì èr tiān yào zuò de shì xiě xià lái， xīn lǐ qīng sōng duō le。"], ["现在我不时检查自己的作息，也更愿意听身体的信号。", "Giờ tôi thỉnh thoảng xem lại giờ giấc và sẵn lòng lắng nghe cơ thể hơn.", "xiàn zài wǒ bù shí jiǎn chá zì jǐ de zuò xī， yě gèng yuàn yì tīng shēn tǐ de xìn hào。"]] },
  { title: "运动的学问", topic: "运动计划与科学训练", page: 112, anchors: ["运动", "训练", "身体", "计划", "一时", "A的A，B的B", "尚且", "愈……愈……"], grammar: [["一时", "一时 + 动词/状态", 0], ["A的A，B的B", "名词/动词 + 的 + 重复结构", 1], ["愈……愈……", "愈 + 情况，愈 + 结果", 3]], reading: [["刚开始跑步时，我一时跑得太快，很快就觉得累。", "Mới bắt đầu chạy, có lúc tôi chạy quá nhanh nên nhanh mệt.", "gāng kāi shǐ pǎo bù shí， wǒ yī shí pǎo dé tài kuài， hěn kuài jiù jué de lèi。"], ["教练让大家按计划练，跑步的跑步，拉伸的拉伸。", "Huấn luyện viên yêu cầu mọi người tập theo kế hoạch, ai chạy thì chạy, ai giãn cơ thì giãn cơ.", "jiào liàn ràng dà jiā àn jì huà liàn， pǎo bù de pǎo bù， lā shēn de lā shēn。"], ["身体尚且需要休息，训练更不能天天加量。", "Cơ thể còn cần nghỉ ngơi, việc tập càng không thể tăng tải mỗi ngày.", "shēn tǐ shàng qiě xū yào xiū xī， xùn liàn gèng bù néng tiān tiān jiā liàng。"], ["后来我发现，方法愈科学，进步愈稳定。", "Sau đó tôi nhận ra phương pháp càng khoa học, tiến bộ càng ổn định.", "hòu lái wǒ fā xiàn， fāng fǎ yù kē xué， jìn bù yù wěn dìng。"]] },
  { title: "有时，不妨悲伤", topic: "情绪接纳与心理调适", page: 122, anchors: ["悲伤", "情绪", "压力", "接纳", "终究", "一经", "暂且"], grammar: [["终究", "终究 + 结果/判断", 1], ["一经", "一经 + 动词，……", 2], ["暂且", "暂且 + 动词", 3]], reading: [["朋友失去重要的人以后，几天都不愿意说话。", "Sau khi mất người quan trọng, bạn tôi mấy ngày không muốn nói chuyện.", "péng yǒu shī qù zhòng yào de rén yǐ hòu， jǐ tiān dōu bù yuàn yì shuō huà。"], ["悲伤终究需要时间，我们不必催他马上振作。", "Nỗi buồn rốt cuộc cần thời gian; chúng ta không cần giục bạn ấy vực dậy ngay.", "bēi shāng zhōng jiū xū yào shí jiān， wǒ men bù bì cuī tā mǎ shàng zhèn zuò。"], ["一经认真倾听，他就慢慢说出了心里的感受。", "Khi được lắng nghe nghiêm túc, bạn ấy dần nói ra cảm xúc trong lòng.", "yī jīng rèn zhēn qīng tīng， tā jiù màn màn shuō chū le xīn lǐ de gǎn shòu。"], ["我们暂且陪在他身边，让他按自己的节奏恢复。", "Chúng tôi tạm thời ở bên bạn, để bạn hồi phục theo nhịp của mình.", "wǒ men zàn qiě péi zài tā shēn biān， ràng tā àn zì jǐ de jié zòu huī fù。"]] },
  { title: "怀念慢生活", topic: "慢生活与时间管理", page: 134, anchors: ["慢生活", "生活", "时间", "节奏", "现场", "当场"], grammar: [["现场", "现场 + 名词/动词", 0], ["当场", "当场 + 动词", 2], ["尚且", "尚且……，更……", 3]], reading: [["回到小时候住过的小镇，我发现街道还是那么安静。", "Trở lại thị trấn từng sống hồi nhỏ, tôi thấy phố xá vẫn yên bình như vậy.", "huí dào xiǎo shí hòu zhù guò de xiǎo zhèn， wǒ fā xiàn jiē dào hái shì nà me ān jìng。"], ["咖啡馆里没有人催促，大家慢慢聊天、看书。", "Trong quán cà phê không ai hối thúc; mọi người thong thả trò chuyện và đọc sách.", "kā fēi guǎn lǐ méi yǒu rén cuī cù， dà jiā màn màn liáo tiān、 kàn shū。"], ["朋友当场提议周末一起骑车去郊外。", "Bạn tôi đề nghị ngay tại chỗ cuối tuần cùng đạp xe ra ngoại ô.", "péng yǒu dāng chǎng tí yì zhōu mò yì qǐ qí chē qù jiāo wài。"], ["工作尚且可以安排得更合理，休息更不该被忽略。", "Công việc còn có thể sắp xếp hợp lý hơn, nghỉ ngơi càng không nên bị bỏ quên.", "gōng zuò shàng qiě kě yǐ ān pái dé gèng hé lǐ， xiū xī gèng bù gāi bèi hū lüè。"]] },
  { title: "为文物而生的人", topic: "文物保护与修复工作", page: 143, anchors: ["文物", "保护", "修复", "专家", "温和", "连年", "本着"], grammar: [["本着 + 名词", "本着 + 原则/态度 + 动词", 1], ["温和", "温和 + 名词/态度", 2], ["连年", "连年 + 动词/状态", 3]], reading: [["修复师每天面对年代久远的文物，工作必须十分细致。", "Người phục chế mỗi ngày tiếp xúc với cổ vật lâu đời nên công việc phải rất tỉ mỉ.", "xiū fù shī měi tiān miàn duì nián dài jiǔ yuǎn de wén wù， gōng zuò bì xū shí fēn xì zhì。"], ["他们本着尊重历史的原则，先记录每一处损坏。", "Họ dựa trên nguyên tắc tôn trọng lịch sử để ghi lại từng chỗ hư hại.", "tā men běn zhe zūn zhòng lì shǐ de yuán zé， xiān jì lù měi yī chù sǔn huài。"], ["修复材料要温和，不能对原来的颜色造成伤害。", "Vật liệu phục chế phải dịu nhẹ, không được làm tổn hại màu sắc ban đầu.", "xiū fù cái liào yào wēn hé， bù néng duì yuán lái de yán sè zào chéng shāng hài。"], ["团队连年坚持研究，终于找到更合适的方法。", "Nhóm kiên trì nghiên cứu nhiều năm và cuối cùng tìm được phương pháp phù hợp hơn.", "tuán duì lián nián jiān chí yán jiū， zhōng yú zhǎo dào gèng hé shì de fāng fǎ。"]] },
  { title: "走近木版年画", topic: "传统年画与民间艺术", page: 154, anchors: ["木版年画", "年画", "木版", "雕刻", "一经", "截止", "终止"], grammar: [["一经", "一经 + 动词，……", 1], ["截止", "截止 + 时间/日期", 2], ["终止", "终止 + 活动/过程", 3]], reading: [["老师带我们走进工作室，介绍木版年画的制作过程。", "Thầy giáo dẫn chúng tôi vào xưởng, giới thiệu quy trình làm tranh Tết khắc gỗ.", "lǎo shī dài wǒ men zǒu jìn gōng zuò shì， jiè shào mù bǎn nián huà de zhì zuò guò chéng。"], ["一经上色，刻好的线条就显得更加鲜明。", "Khi được tô màu, những nét khắc trở nên rõ ràng hơn.", "yī jīng shàng sè， kè hǎo de xiàn tiáo jiù xiǎn de gèng jiā xiān míng。"], ["展览报名截止到本月底，想参加的人要提前登记。", "Đăng ký triển lãm đến hết cuối tháng; ai muốn tham gia cần ghi danh trước.", "zhǎn lǎn bào míng jié zhǐ dào běn yuè dǐ， xiǎng cān jiā de rén yào tí qián dēng jì。"], ["师傅说，机器可以帮忙，但不能终止手艺人的创造。", "Nghệ nhân nói máy móc có thể giúp, nhưng không thể chấm dứt sự sáng tạo của người thợ.", "shī fù shuō， jī qì kě yǐ bāng máng， dàn bù néng zhōng zhǐ shǒu yì rén de chuàng zào。"]] },
  { title: "中国古代书院", topic: "古代教育与书院文化", page: 165, anchors: ["书院", "教育", "历史", "读书", "为……起见", "依据", "屡次"], grammar: [["为……起见", "为 + 目的 + 起见，……", 0], ["依据", "依据 + 事实/材料 + 判断", 2], ["屡次", "屡次 + 动词", 3]], reading: [["为了了解古代书院的教学方式，我们先参观了旧址。", "Để tìm hiểu cách dạy ở thư viện cổ, chúng tôi tham quan di tích trước.", "wèi le liǎo jiě gǔ dài shū yuàn de jiào xué fāng shì， wǒ men xiān cān guān le jiù zhǐ。"], ["讲解员说，学生除读经书外，也讨论社会问题。", "Hướng dẫn viên nói ngoài đọc kinh sách, học trò còn bàn vấn đề xã hội.", "jiǎng jiě yuán shuō， xué shēng chú dú jīng shū wài， yě tǎo lùn shè huì wèn tí。"], ["研究人员依据碑文和档案，分析书院的历史。", "Nhà nghiên cứu dựa vào văn bia và hồ sơ để phân tích lịch sử thư viện.", "yán jiū rén yuán yī jù bēi wén hé dàng àn， fēn xī shū yuàn de lì shǐ。"], ["他们屡次核对资料，才确认这座建筑的年代。", "Họ nhiều lần đối chiếu tài liệu mới xác nhận niên đại tòa nhà.", "tā men lǚ cì hé duì zī liào， cái què rèn zhè zuò jiàn zhù de nián dài。"]] },
  { title: "警察的故事", topic: "社区安全与警务工作", page: 176, anchors: ["警察", "社区", "安全", "案件", "恐惧", "就近", "依据"], grammar: [["恐惧", "对……感到恐惧", 0], ["就近", "就近 + 动词/地点", 2], ["依据", "依据 + 信息 + 采取行动", 3]], reading: [["社区警察每天巡逻，听居民讲他们担心的事情。", "Cảnh sát khu phố tuần tra mỗi ngày và nghe cư dân kể điều họ lo lắng.", "shè qū jǐng chá měi tiān xún luó， tīng jū mín jiǎng tā men dān xīn de shì qíng。"], ["有位老人对陌生电话感到恐惧，担心自己被骗。", "Một cụ già sợ những cuộc gọi lạ, lo mình bị lừa.", "yǒu wèi lǎo rén duì mò shēng diàn huà gǎn dào kǒng jù， dān xīn zì jǐ bèi piàn。"], ["警察提醒她就近到服务站核实信息。", "Cảnh sát nhắc cụ đến trạm dịch vụ gần nhất để xác minh thông tin.", "jǐng chá tí xǐng tā jiù jìn dào fú wù zhàn hé shí xìn xī。"], ["他们依据线索继续调查，也教大家保护个人资料。", "Họ tiếp tục điều tra dựa trên manh mối và hướng dẫn mọi người bảo vệ dữ liệu cá nhân.", "tā men yī jù xiàn suǒ jì xù diào chá， yě jiào dà jiā bǎo hù gè rén zī liào。"]] },
  { title: "慧眼捕捉商机", topic: "创业观察与市场机会", page: 187, anchors: ["商机", "市场", "创业", "需求", "任意", "尚未", "不无"], grammar: [["任意", "任意 + 动词/名词", 1], ["尚未", "尚未 + 动词", 2], ["不无", "不无 + 名词/理由", 3]], reading: [["创业者先观察社区生活，发现大家常为买药排队。", "Người khởi nghiệp quan sát đời sống khu phố và thấy mọi người thường xếp hàng mua thuốc.", "chuàng yè zhě xiān guān chá shè qū shēng huó， fā xiàn dà jiā cháng wèi mǎi yào pái duì。"], ["他们没有任意扩大服务，而是先调查真实需求。", "Họ không tùy tiện mở rộng dịch vụ mà trước tiên khảo sát nhu cầu thực.", "tā men méi yǒu rèn yì kuò dà fú wù， ér shì xiān diào chá zhēn shí xū qiú。"], ["虽然方案尚未完成，团队已经开始测试小范围的配送。", "Dù phương án chưa hoàn thành, nhóm đã bắt đầu thử giao hàng ở quy mô nhỏ.", "suī rán fāng àn shàng wèi wán chéng， tuán duì yǐ jīng kāi shǐ cè shì xiǎo fàn wéi de pèi sòng。"], ["这次尝试不无风险，却让他们更接近合适的市场机会。", "Thử nghiệm lần này không phải không có rủi ro, nhưng giúp họ gần hơn với cơ hội phù hợp.", "zhè cì cháng shì bù wú fēng xiǎn， què ràng tā men gèng jiē jìn hé shì de shì chǎng jī huì。"]] },
  { title: "互联网时代的生活", topic: "网络生活与信息判断", page: 198, anchors: ["互联网", "网络", "信息", "生活", "放在眼里", "顽强", "先总说再分说"], grammar: [["(把)……放在眼里", "把 + 事物 + 放在眼里", 1], ["顽强", "顽强 + 名词/地 + 动词", 2], ["先总说，再分说", "总述观点 + 分项说明", 3]], reading: [["互联网让生活方便了许多，也带来新的问题。", "Internet khiến cuộc sống tiện lợi hơn nhiều nhưng cũng đem đến vấn đề mới.", "hù lián wǎng ràng shēng huó fāng biàn le xǔ duō， yě dài lái xīn de wèn tí。"], ["我们不能只把速度放在眼里，还要看信息是否可靠。", "Chúng ta không thể chỉ coi trọng tốc độ mà còn phải xem thông tin có đáng tin không.", "wǒ men bù néng zhǐ bǎ sù dù fàng zài yǎn lǐ， hái yào kàn xìn xī shì fǒu kě kào。"], ["面对谣言，社区工作人员顽强地追查来源并及时说明。", "Đối mặt tin đồn, nhân viên cộng đồng kiên trì truy nguồn và giải thích kịp thời.", "miàn duì yáo yán， shè qū gōng zuò rén yuán wán qiáng dì zhuī chá lái yuán bìng jí shí shuō míng。"], ["使用网络先要保护隐私，再核实消息，最后理性表达意见。", "Dùng mạng trước hết bảo vệ riêng tư, tiếp đó xác minh tin, cuối cùng bày tỏ ý kiến lý trí.", "shǐ yòng wǎng luò xiān yào bǎo hù yǐn sī， zài hé shí xiāo xī， zuì hòu lǐ xìng biǎo dá yì jiàn。"]] },
  { title: "人类超能力会改变世界纪录吗？", topic: "人体能力、科技与纪录", page: 208, anchors: ["超能力", "世界纪录", "人体", "科技", "尚未", "放在眼里", "不无"], grammar: [["尚未", "尚未 + 动词/发生", 0], ["不无", "不无 + 可能/道理", 2], ["(把)……放在眼里", "把 + 目标/限制 + 放在眼里", 3]], reading: [["有些运动员的表现看起来像超能力，其实经过长期训练。", "Thành tích của vài vận động viên trông như siêu năng lực, nhưng thực ra nhờ luyện tập lâu dài.", "yǒu xiē yùn dòng yuán de biǎo xiàn kàn qǐ lái xiàng chāo néng lì， qí shí jīng guò cháng qī xùn liàn。"], ["科学家尚未找到所有提升人体能力的方法。", "Các nhà khoa học chưa tìm thấy mọi cách nâng cao khả năng con người.", "kē xué jiā shàng wèi zhǎo dào suǒ yǒu tí shēng rén tǐ néng lì de fāng fǎ。"], ["新科技不无帮助，但必须先验证安全性。", "Công nghệ mới không phải không có ích, nhưng phải xác minh độ an toàn trước.", "xīn kē jì bù wú bāng zhù， dàn bì xū xiān yàn zhèng ān quán xìng。"], ["挑战世界纪录时，运动员要把身体健康放在眼里。", "Khi phá kỷ lục thế giới, vận động viên phải coi sức khỏe là quan trọng.", "tiǎo zhàn shì jiè jì lù shí， yùn dòng yuán yào bǎ shēn tǐ jiàn kāng fàng zài yǎn lǐ。"]] }
];

// Headings below are cross-checked against the grammar-note rows in the scanned
// textbook TOCs (Vol. 1 pp. 9-11; Vol. 2 pp. 9-11). The app writes the patterns,
// explanations, and examples shown in the lesson cards.
const textbookGrammarByLesson: Record<number, GrammarSeed[]> = {
  1: [["巴不得", "巴不得 + 动词/句子", 0], ["别提多……了", "别提多 + 形容词 + 了", 3], ["具有语体差别的同义词", "根据语境和语体选择近义词", 2]],
  2: [["恨不得", "恨不得 + 立刻/马上 + 动词", 1], ["顿时", "顿时 + 状态/变化", 2], ["不由得", "不由得 + 动词/心理反应", 3]],
  3: [["番", "一番 + 名词", 1], ["过于", "过于 + 形容词/动词", 2], ["着呢", "形容词/状态 + 着呢", 3]],
  4: [["乘机", "乘机 + 动词", 1], ["不料", "不料 + 结果句", 2], ["未免", "未免 + 形容词/评价", 3]],
  5: [["固然……但是……", "A 固然……，但是 B……", 2], ["无非", "无非是 + 名词/动词短语", 3], ["而已", "……而已", 3]],
  6: [["唯独", "唯独 + 名词/主语", 1], ["明明……却……", "明明 + 事实，却 + 相反结果", 2], ["大不了", "大不了 + 最坏结果", 3]],
  7: [["于", "动词/形容词 + 于 + 对象/范围", 0], ["致使", "原因 + 致使 + 结果", 2], ["并非", "并非 + 判断", 3]],
  8: [["对……而言", "对 + 人/范围 + 而言，……", 0], ["有关", "与/和 + 对象 + 有关", 2], ["不瞒你说", "不瞒你说，……", 3]],
  9: [["通红、雪白", "通红/雪白 + 名词", 1], ["说A就A", "说 + 动作A + 就 + 动作A", 2], ["……得要命", "动词/形容词 + 得要命", 3]],
  10: [["以至", "原因/程度 + 以至 + 结果", 2], ["即便……也……", "即便 + 条件，也 + 结果", 3], ["所在", "名词 + 所在", 1]],
  11: [["统统", "统统 + 动词/形容词", 2], ["该干吗干吗", "该做什么就做什么", 3]],
  12: [["不妨", "不妨 + 动词", 1], ["务必", "务必 + 动词", 2], ["鉴于", "鉴于 + 情况，……", 3]],
  13: [["便于", "便于 + 动词/活动", 1], ["犹如", "A 犹如 B", 2], ["和……相比", "和 + 对象 + 相比，……", 3]],
  14: [["数量短语的重叠", "数量短语重叠 + 动词/谓语", 1], ["难以", "难以 + 动词", 2], ["免得", "先……，免得 + 不希望的结果", 3]],
  15: [["时而……时而……", "时而 + 情况A，时而 + 情况B", 0], ["不禁", "不禁 + 动词/心理反应", 2], ["无不", "无不 + 动词/形容词", 3]],
  16: [["换句话说", "换句话说，……", 1], ["为……所……", "主语 + 为 + 施事 + 所 + 动词", 2], ["足以", "足以 + 动词/结果", 3]],
  17: [["东A西B", "东 + 动作A + 西 + 动作B", 0], ["中（zhòng）", "中 + 目标（如：猜中、命中）", 1], ["姑且", "姑且 + 动词", 3]],
  18: [["随即", "事件A，随即 + 事件B", 0], ["宁愿……也不……", "宁愿 + 选择A，也不 + 选择B", 2], ["A归A", "A 归 A，后句补充另一面", 3]],
  19: [["进而", "前一过程，进而 + 下一步", 2], ["得以", "条件/努力 + 得以 + 结果", 1], ["偏偏", "偏偏 + 情况/结果", 3]],
  20: [["况且", "况且 + 补充理由", 1], ["大", "大 + 动词/形容词（固定搭配）", 2], ["倒不如", "A……，倒不如 + 选择B", 3]],
  21: [["以免", "采取措施，以免 + 不希望的结果", 0], ["嫌", "嫌 + 对象 + 形容词/麻烦", 2]],
  22: [["动不动", "动不动（就）+ 动词/状态", 0], ["甲乙丙丁……", "甲、乙、丙、丁……（列举代称）", 2]],
  23: [["加以", "加以 + 双音节动词", 1], ["大大、远远", "大大/远远 + 动词/形容词", 2]],
  24: [["紧缩句", "相关分句省略连接成分，压缩成句", 1], ["特意", "特意 + 动词（为某目的专门去做）", 2]],
  25: [["即将", "即将 + 动词/事件", 1], ["能A就A", "能 + 动作A + 就 + 动作A", 2]],
  26: [["别说", "别说 + 情况A，后句提出程度更高的情况B", 1], ["来来回回", "来来回回 + 动词/地点", 2]],
  27: [["左……右……", "左 + 动作A + 右 + 动作B（并列或反复）", 1], ["不成", "……不成？/要不……，不成就……", 2]],
  28: [["逐", "逐 + 名词/事项（表示逐一进行）", 1], ["归根到底", "归根到底，……", 3]],
  29: [["哪怕", "哪怕 + 条件，……也……", 1], ["反之", "情况A；反之，……", 3]],
  30: [["与“个”相关的格式", "动词 + 个 + 名词/结果/状态", 1], ["尚未", "尚未 + 动词/事件", 2]],
  31: [["预先", "预先 + 准备/安排类动词", 2], ["……也好，……也罢", "A 也好，B 也罢，……", 3]],
  32: [["不时", "不时 + 动词", 1], ["多多少少", "多多少少 + 动词/形容词", 2]],
  33: [["A的A，B的B", "A 的 A，B 的 B（各自进行不同活动/处于不同状态）", 1], ["一时", "一时 + 状态/动词", 0]],
  34: [["尚且", "尚且……，更/何况……", 1], ["当", "当 + 时间/情况，……", 2]],
  35: [["终究", "终究 + 结果/结论", 1], ["愈……愈……", "愈 + 情况A，愈 + 情况B", 3]],
  36: [["一经", "一经 + 动词，……", 1], ["本着 + 名词", "本着 + 原则/态度 + 动词", 2]],
  37: [["为……起见", "为 + 目的/理由 + 起见，……", 1], ["暂且", "暂且 + 动词", 3]],
  38: [["屡次", "屡次 + 动词", 1], ["依照", "依照 + 规定/说明 + 行动", 2]],
  39: [["任意", "任意 + 动词", 1], ["尚未", "尚未 + 动词/事件", 2]],
  40: [["(把)……放在眼里", "（把）+ 对象 + 放在眼里", 3], ["不无", "不无 + 名词/抽象评价（如：不无道理）", 2]]
};

const textbookGrammarExplanationsVi: Record<string, string> = {
  "巴不得": "Diễn tả rất mong một việc xảy ra sớm, mức độ mong đợi mạnh hơn 希望.",
  "别提多……了": "Cách nói khẩu ngữ nhấn mạnh mức độ rất cao, thường dùng để bộc lộ cảm xúc.",
  "具有语体差别的同义词": "Một số từ gần nghĩa khác nhau về văn nói, văn viết hoặc sắc thái; cần chọn theo ngữ cảnh.",
  "恨不得": "Diễn tả mong muốn làm ngay một việc hoặc khiến việc đó xảy ra tức thì.",
  "顿时": "Chỉ sự việc hoặc trạng thái thay đổi ngay tại thời điểm đó.",
  "不由得": "Diễn tả phản ứng, cảm xúc hoặc hành động tự nhiên xảy ra, khó kiềm lại.",
  "番": "Lượng từ thường dùng trong 一番 để chỉ một lần trải qua, suy nghĩ hoặc nỗ lực.",
  "过于": "Chỉ mức độ vượt quá giới hạn thích hợp, gần nghĩa với 太 nhưng thường trang trọng hơn.",
  "着呢": "Đặt cuối cụm tính từ/trạng thái để nhấn mạnh mức độ, thường gặp trong khẩu ngữ.",
  "乘机": "Tận dụng một thời điểm thuận lợi để làm việc gì đó.",
  "不料": "Dẫn vào kết quả bất ngờ, trái với dự tính trước đó.",
  "未免": "Dùng khi đánh giá một mức độ hay cách làm là hơi quá hoặc chưa thích hợp.",
  "固然……但是……": "Thừa nhận ý ở vế đầu rồi dùng 但是 để nêu giới hạn hoặc ý quan trọng hơn.",
  "无非": "Giới hạn nguyên nhân, mục đích hoặc sự việc trong phạm vi đã nêu; gần nghĩa 不过/只是.",
  "而已": "Đặt cuối câu để giới hạn ý trước đó: chỉ vậy thôi, không hơn.",
  "唯独": "Nêu một đối tượng là ngoại lệ duy nhất trong một nhóm.",
  "明明……却……": "Vế đầu nêu sự thật rõ ràng, vế sau đưa ra kết quả trái với dự đoán.",
  "大不了": "Ước lượng kết quả xấu nhất có thể xảy ra: cùng lắm thì….",
  "于": "Cách dùng thiên về văn viết; 于 có thể nêu thời gian, phạm vi, đối tượng hoặc quan hệ so sánh.",
  "致使": "Nêu nguyên nhân dẫn đến kết quả, thường dùng trong văn viết và hay đi với kết quả không mong muốn.",
  "并非": "Phủ định một nhận định theo lối trang trọng, gần nghĩa 并不是.",
  "对……而言": "Nêu góc nhìn của người hoặc phạm vi được nhắc đến: đối với… mà nói.",
  "有关": "Diễn tả mối liên hệ giữa người/sự việc; thường dùng 与/和……有关.",
  "不瞒你说": "Mở đầu lời chia sẻ thẳng thắn về suy nghĩ hoặc sự thật.",
  "通红、雪白": "Dùng để miêu tả màu sắc đậm: đỏ rực hoặc trắng tinh.",
  "说A就A": "Diễn tả vừa quyết định thì hành động A diễn ra ngay.",
  "……得要命": "Đặt sau tính từ/động từ để nhấn mạnh mức độ rất cao.",
  "以至": "Dẫn vào kết quả phát triển đến từ mức độ hoặc nguyên nhân ở vế trước.",
  "即便……也……": "Quan hệ nhượng bộ: dù điều kiện ở vế đầu xảy ra, kết quả ở vế sau vẫn giữ nguyên.",
  "所在": "Đặt sau danh từ/cụm danh từ để chỉ nơi chốn hoặc phạm vi mà đối tượng thuộc về.",
  "统统": "Nhấn mạnh toàn bộ người hoặc sự vật được nói đến đều như nhau.",
  "该干吗干吗": "Diễn tả mỗi người hoặc sự việc cứ theo nếp thường lệ mà tiếp tục.",
  "不妨": "Đưa ra gợi ý nhẹ nhàng: có thể thử làm việc gì đó.",
  "务必": "Yêu cầu nhất định phải thực hiện, sắc thái trang trọng và dứt khoát.",
  "鉴于": "Nêu căn cứ hoặc tình huống cần tính đến trước khi đưa ra quyết định.",
  "便于": "Diễn tả một cách sắp xếp giúp hành động phía sau thuận tiện hơn.",
  "犹如": "Dùng trong văn viết để so sánh một sự vật với một hình ảnh khác.",
  "和……相比": "Đưa ra đối tượng so sánh để nêu điểm giống hoặc khác.",
  "数量短语的重叠": "Lặp cụm số lượng để diễn tả từng đơn vị, nhiều lượt hoặc hành động lần lượt.",
  "难以": "Đặt trước động từ để nói việc đó khó thực hiện hoặc khó đạt được.",
  "免得": "Nêu kết quả không mong muốn mà hành động trước đó nhằm tránh.",
  "时而……时而……": "Diễn tả hai trạng thái hoặc hành động luân phiên xảy ra.",
  "不禁": "Diễn tả không kìm được cảm xúc hoặc hành động.",
  "无不": "Nhấn mạnh tất cả đối tượng đều có đặc điểm hoặc thực hiện hành động phía sau.",
  "换句话说": "Dùng để diễn đạt lại ý trước bằng một cách nói khác.",
  "为……所……": "Cấu trúc bị động thiên về văn viết, nêu chủ thể chịu tác động.",
  "足以": "Diễn tả mức độ hoặc điều kiện đã đủ để tạo ra kết quả.",
  "东A西B": "Cấu trúc kết hợp hai hướng để tóm tắt hành động ở nhiều phía, như 东张西望.",
  "中（zhòng）": "Đọc zhòng khi mang nghĩa trúng, đoán đúng hoặc đạt mục tiêu; phân biệt với zhōng chỉ vị trí ở giữa.",
  "姑且": "Chỉ quyết định tạm thời làm như vậy, có thể xem xét lại sau.",
  "随即": "Diễn tả việc thứ hai xảy ra ngay sau việc thứ nhất.",
  "宁愿……也不……": "So sánh hai lựa chọn, nhấn mạnh thà chọn vế đầu chứ không chọn vế sau.",
  "A归A": "Thừa nhận một mặt của sự việc rồi bổ sung một nhận xét khác, thường có ý đối lập.",
  "进而": "Chỉ bước phát triển hoặc hành động tiếp theo dựa trên quá trình trước đó.",
  "得以": "Diễn tả cuối cùng có thể thực hiện được nhờ điều kiện hoặc nỗ lực.",
  "偏偏": "Nhấn mạnh sự việc xảy ra đúng lúc không mong muốn hoặc trái với kỳ vọng.",
  "况且": "Bổ sung một lý do mạnh hơn để củng cố nhận định trước đó.",
  "大": "Trong một số kết hợp, 大 nhấn mạnh quy mô hoặc mức độ; cần học theo cụm xuất hiện trong bài.",
  "倒不如": "Đưa ra lựa chọn sau như phương án thích hợp hơn so với điều vừa nêu.",
  "以免": "Nêu việc cần tránh; hành động trước đó nhằm ngăn kết quả không mong muốn.",
  "嫌": "Động từ chỉ chê hoặc thấy điều gì bất tiện, thường dùng 嫌 + đối tượng + tính chất.",
  "动不动": "Chỉ việc gì đó dễ xảy ra hoặc thường xảy ra, đôi khi kèm sắc thái phê bình.",
  "甲乙丙丁……": "Cách đánh dấu các mục liệt kê theo thứ tự, tương tự mục A, B, C trong tiếng Việt.",
  "加以": "Đặt trước động từ hai âm tiết để nói sẽ thực hiện một hành động đối với sự việc nào đó.",
  "大大、远远": "Đặt trước động từ/tính từ để nhấn mạnh thay đổi hoặc chênh lệch rõ rệt.",
  "紧缩句": "Câu rút gọn các vế có quan hệ chặt; khi đọc cần khôi phục quan hệ điều kiện, thời gian hoặc nguyên nhân.",
  "特意": "Diễn tả việc được làm riêng vì một mục đích cụ thể.",
  "即将": "Chỉ sự việc sắp xảy ra trong tương lai gần, thường dùng trong văn viết.",
  "能A就A": "Nêu nguyên tắc: nếu có thể làm A thì cứ làm A.",
  "别说": "Dẫn vào tình huống mạnh hơn để nhấn mức độ hoặc tạo đối chiếu.",
  "来来回回": "Diễn tả việc đi lại hoặc lặp lại nhiều lần.",
  "左……右……": "Đặt sau con số để chỉ khoảng xấp xỉ, gần nghĩa 上下/左右.",
  "不成": "Có thể dùng trong câu hỏi phản vấn hoặc để nói không được/không thành.",
  "逐": "Đặt trước danh từ hoặc hành động để nói lần lượt từng mục.",
  "归根到底": "Tóm lại nguyên nhân hoặc kết luận căn bản sau khi đã xét các khía cạnh.",
  "哪怕": "Dẫn vào điều kiện nhượng bộ: dù điều kiện xảy ra, kết quả hoặc quyết định ở vế sau vẫn giữ nguyên.",
  "反之": "Dẫn vào tình huống hoặc kết luận ngược lại với ý vừa nêu.",
  "与“个”相关的格式": "Động từ + 个 có thể nêu một lần hành động, kết quả hoặc trạng thái, như 洗个澡、睡个好觉.",
  "尚未": "Chỉ việc đến hiện tại vẫn chưa xảy ra hoặc chưa hoàn thành.",
  "预先": "Diễn tả việc chuẩn bị hoặc sắp xếp trước khi hành động chính xảy ra.",
  "……也好，……也罢": "Liệt kê hai hay nhiều khả năng; dù là khả năng nào thì nhận định sau vẫn áp dụng.",
  "不时": "Chỉ hành động thỉnh thoảng hoặc cách quãng lại xảy ra.",
  "多多少少": "Chỉ mức độ hoặc số lượng ít nhiều, không hoàn toàn chính xác.",
  "A的A，B的B": "Chia các nhóm/người vào những hoạt động khác nhau: ai làm A thì làm A, ai làm B thì làm B.",
  "一时": "Chỉ một thời điểm ngắn hoặc trạng thái nhất thời; đôi khi nêu việc chưa thể quyết định ngay.",
  "尚且": "Nêu một trường hợp còn như vậy để nhấn mạnh trường hợp sau càng có lý do hơn.",
  "当": "当 + thời điểm/tình huống dùng để nêu bối cảnh khi hành động phía sau xảy ra.",
  "终究": "Nhấn mạnh kết quả cuối cùng sau một quá trình hoặc thời gian.",
  "愈……愈……": "Hai mức độ thay đổi song song; gần nghĩa 越……越…… và thường thiên về văn viết.",
  "一经": "Dùng trước động từ để nói một khi điều kiện xảy ra thì kết quả sau đó xuất hiện.",
  "本着 + 名词": "Nêu nguyên tắc, thái độ hoặc mục tiêu làm căn cứ cho hành động.",
  "为……起见": "Nêu mục đích/lý do khiến người nói chọn cách làm phía sau.",
  "暂且": "Chỉ cách xử lý tạm thời, có thể thay đổi sau.",
  "屡次": "Diễn tả một hành động xảy ra nhiều lần, thường dùng trong văn viết.",
  "依照": "Nêu quy định, hướng dẫn hoặc căn cứ mà hành động cần làm theo.",
  "任意": "Chỉ hành động theo ý mình mà không bị giới hạn; đôi khi dùng trong lời cấm/nhắc.",
  "(把)……放在眼里": "Diễn tả việc coi trọng hoặc để tâm đến ai/cái gì; dạng phủ định thường nhắc không được xem nhẹ.",
  "不无": "Cách nói phủ định nhẹ mang nghĩa không phải là không có, thường dùng 不无 + danh từ/khả năng."
};

// Grammar examples should illustrate the point being reviewed. Reuse an app-authored
// reading sentence when it contains the target form; use a separate authored example
// for abstract notes that do not naturally occur in the readings.
const authoredGrammarExamplesByTitle: Partial<Record<string, Pair>> = {
  "具有语体差别的同义词": ["口语里常说“马上”，正式通知则常用“即将”。", "Trong khẩu ngữ thường nói “马上”, còn thông báo trang trọng thường dùng “即将”.", "kǒu yǔ lǐ cháng shuō “mǎ shàng”， zhèng shì tōng zhī zé cháng yòng “jí jiāng”。"],
  "顿时": ["听到这个消息，他顿时愣住了。", "Nghe tin này, anh ấy sững người ngay lập tức.", "tīng dào zhè ge xiāo xi， tā dùn shí lèng zhù le。"],
  "未免": ["为了一点小事就生气，未免太不值得了。", "Chỉ vì chuyện nhỏ mà nổi giận thì quả là không đáng.", "wèi le yì diǎn xiǎo shì jiù shēng qì， wèi miǎn tài bù zhí de le。"],
  "对……而言": ["对初学者而言，汉字的笔画顺序很重要。", "Đối với người mới học, thứ tự nét viết Hán tự rất quan trọng.", "duì chū xué zhě ér yán， hàn zì de bǐ huà shùn xù hěn zhòng yào。"],
  "于": ["这项技术已经应用于医疗领域。", "Công nghệ này đã được ứng dụng trong lĩnh vực y tế.", "zhè xiàng jì shù yǐ jīng yìng yòng yú yī liáo lǐng yù。"],
  "数量短语的重叠": ["他们一件一件地检查行李，生怕漏掉重要物品。", "Họ kiểm tra hành lý từng món một, sợ bỏ sót đồ quan trọng.", "tā men yí jiàn yí jiàn de jiǎn chá xíng li， shēng pà lòu diào zhòng yào wù pǐn。"],
  "中（zhòng）": ["他一箭命中靶心，赢得了大家的掌声。", "Anh ấy bắn trúng hồng tâm bằng một mũi tên và nhận được tràng pháo tay của mọi người.", "tā yí jiàn mìng zhòng bǎ xīn， yíng dé le dà jiā de zhǎng shēng。"],
  "大": ["听完他的解释，大家大为惊讶。", "Nghe anh ấy giải thích xong, mọi người vô cùng ngạc nhiên.", "tīng wán tā de jiě shì， dà wéi jīng yà。"],
  "加以": ["企业必须对用户的个人信息加以保护，不能随意公开。", "Doanh nghiệp phải bảo vệ thông tin cá nhân của người dùng và không được công khai tùy tiện.", "qǐ yè bì xū duì yòng hù de gè rén xìn xī jiā yǐ bǎo hù， bù néng suí yì gōng kāi。"],
  "嫌": ["她嫌这间屋子太吵，决定换到楼上。", "Cô ấy chê căn phòng này quá ồn nên quyết định chuyển lên tầng trên.", "tā xián zhè jiān wū zi tài chǎo， jué dìng huàn dào lóu shàng。"],
  "甲乙丙丁……": ["请甲、乙、丙、丁四组依次上台介绍项目。", "Mời bốn nhóm Giáp, Ất, Bính, Đinh lần lượt lên sân khấu giới thiệu dự án.", "qǐng jiǎ、yǐ、bǐng、dīng sì zǔ yī cì shàng tái jiè shào xiàng mù。"],
  "紧缩句": ["有困难，随时给我打电话。", "Nếu gặp khó khăn, cứ gọi điện cho tôi bất cứ lúc nào.", "yǒu kùn nan， suí shí gěi wǒ dǎ diàn huà。"],
  "不成": ["要是没有你的同意，这件事可不成。", "Nếu không có sự đồng ý của bạn thì việc này không ổn đâu.", "yào shi méi yǒu nǐ de tóng yì， zhè jiàn shì kě bù chéng。"],
  "A归A": ["贵归贵，这件外套的质量确实很好。", "Đắt thì đúng là đắt, nhưng chất lượng chiếc áo khoác này thật sự tốt.", "guì guī guì， zhè jiàn wài tào de zhì liàng què shí hěn hǎo。"],
  "归根到底": ["归根到底，学好语言离不开持续练习。", "Xét cho cùng, muốn giỏi ngoại ngữ thì không thể thiếu việc luyện tập đều đặn.", "guī gēn dào dǐ， xué hǎo yǔ yán lí bù kāi chí xù liàn xí。"],
  "与“个”相关的格式": ["忙了一天，他回家后终于睡了个好觉。", "Bận rộn cả ngày, về nhà cuối cùng anh ấy cũng ngủ được một giấc ngon.", "máng le yì tiān， tā huí jiā hòu zhōng yú shuì le ge hǎo jiào。"],
  "……也好，……也罢": ["线上也好，线下也罢，学习都需要坚持。", "Dù học trực tuyến hay trực tiếp, việc học đều cần sự kiên trì.", "xiàn shàng yě hǎo， xiàn xià yě bà， xué xí dōu xū yào jiān chí。"],
  "多多少少": ["这次讨论让我们多多少少有了一些新的想法。", "Cuộc thảo luận lần này giúp chúng tôi ít nhiều có thêm ý tưởng mới.", "zhè cì tǎo lùn ràng wǒ men duō duō shǎo shǎo yǒu le yì xiē xīn de xiǎng fǎ。"],
  "左……右……": ["他在市场里左挑右选，最后买了一把新椅子。", "Anh ấy chọn tới chọn lui trong chợ, cuối cùng mua một chiếc ghế mới.", "tā zài shì chǎng lǐ zuǒ tiāo yòu xuǎn， zuì hòu mǎi le yì bǎ xīn yǐ zi。"],
  "A的A，B的B": ["周末一到，忙的忙，闲的闲，大家各有安排。", "Cuối tuần đến, người bận thì bận, người rảnh thì rảnh; ai cũng có kế hoạch riêng.", "zhōu mò yí dào， máng de máng， xián de xián， dà jiā gè yǒu ān pái。"],
  "当": ["当我第一次来到北京时，天正下着雪。", "Khi tôi lần đầu đến Bắc Kinh, trời đang có tuyết.", "dāng wǒ dì yī cì lái dào běi jīng shí， tiān zhèng xià zhe xuě。"],
  "为……起见": ["为安全起见，请大家不要靠近施工现场。", "Để đảm bảo an toàn, mọi người đừng đến gần công trường.", "wèi ān quán qǐ jiàn， qǐng dà jiā bú yào kào jìn shī gōng xiàn chǎng。"],
  "依照": ["请依照说明书上的步骤安装这台设备。", "Vui lòng lắp thiết bị này theo các bước trong sách hướng dẫn.", "qǐng yī zhào shuō míng shū shàng de bù zhòu ān zhuāng zhè tái shè bèi。"],
  "能A就A": ["能自己解决就自己解决，别总等别人帮忙。", "Nếu tự giải quyết được thì hãy tự giải quyết, đừng lúc nào cũng chờ người khác giúp.", "néng zì jǐ jiě jué jiù zì jǐ jiě jué， bié zǒng děng bié rén bāng máng。"],
  "(把)……放在眼里": ["他总觉得安全问题不重要，根本没把大家的提醒放在眼里。", "Anh ấy luôn nghĩ vấn đề an toàn không quan trọng, hoàn toàn không để tâm đến lời nhắc của mọi người.", "tā zǒng jué de ān quán wèn tí bù zhòng yào， gēn běn méi bǎ dà jiā de tí xǐng fàng zài yǎn lǐ。"]
};

const grammarExampleSearchGroupsByTitle: Record<string, string[][]> = {
  "别提多……了": [["别提多"]],
  "……得要命": [["得要命"]],
  "通红、雪白": [["通红"], ["雪白"]],
  "说A就A": [["说", "就"]],
  "即便……也……": [["即便", "也"]],
  "固然……但是……": [["固然", "但是"]],
  "明明……却……": [["明明", "却"]],
  "对……而言": [["对", "而言"]],
  "时而……时而……": [["时而"]],
  "为……所……": [["为", "所"]],
  "东A西B": [["东", "西"]],
  "宁愿……也不……": [["宁愿", "也不"]],
  "A归A": [["归"]],
  "本着 + 名词": [["本着"]],
  "该干吗干吗": [["该", "就"]],
  "和……相比": [["和", "相比"]],
  "大大、远远": [["大大"], ["远远"]],
  "能A就A": [["能", "就"]],
  "左……右……": [["左", "右"]],
  "哪怕": [["哪怕", "也"]],
  "……也好，……也罢": [["也好", "也罢"]],
  "愈……愈……": [["愈", "愈"]]
};

const allLevel6ReadingExamples = seeds.flatMap((seed) => seed.reading);
const grammarExampleFor = (reading: Pair[], title: string, preferredLine: number): Pair => {
  const authoredExample = authoredGrammarExamplesByTitle[title];
  if (authoredExample) return authoredExample;
  const groups = grammarExampleSearchGroupsByTitle[title] ?? [[title]];
  const matchingExample = [...reading, ...allLevel6ReadingExamples].find(([hanzi]) =>
    groups.some((group) => group.every((token) => hanzi.includes(token)))
  );
  return matchingExample ?? reading[preferredLine] ?? reading[0];
};

const sourceVocabulary = standardHskVocabulary.filter((item) => item.sourceLevels?.includes("HSK 6"));
const vocabularyByLesson: VocabularyItem[][] = seeds.map(() => []);
const textbookWordHanzi = new Set(standardHskCourseLevel6BookVocabulary.flatMap((lesson) => lesson.words.map((word) => word.hanzi)));
const textbookGlossOverrides: Partial<Record<number, Record<string, { pinyin: string; meaning: string }>>> = {
  9: {
    "智能": { pinyin: "zhìnéng", meaning: "thông minh; trí năng (人工智能 là trí tuệ nhân tạo)" },
    "受罪": { pinyin: "shòuzuì", meaning: "chịu khổ, chịu đựng" },
    "境界": { pinyin: "jìngjiè", meaning: "cảnh giới; trình độ hoặc phẩm chất đạt được" },
    "氢": { pinyin: "qīng", meaning: "hiđrô, nguyên tố hóa học ký hiệu H" },
    "展望": { pinyin: "zhǎnwàng", meaning: "nhìn về tương lai; triển vọng" }
  },
  7: {
    "井": { pinyin: "jǐng", meaning: "giếng; hố hoặc giếng sâu" },
    "上游": { pinyin: "shàngyóu", meaning: "thượng nguồn; khâu đầu nguồn trong một quá trình" }
  },
  8: {
    "兑现": { pinyin: "duìxiàn", meaning: "thực hiện (lời hứa); đổi hoặc lĩnh (phiếu, tiền)" },
    "把关": { pinyin: "bǎguān", meaning: "kiểm tra, kiểm soát chất lượng; giữ cửa" },
    "征收": { pinyin: "zhēngshōu", meaning: "thu (thuế, phí); trưng thu" }
  },
  10: {
    "诞辰": { pinyin: "dànchén", meaning: "ngày kỷ niệm ngày sinh (cách nói trang trọng)" },
    "敬礼": { pinyin: "jìnglǐ", meaning: "chào theo nghi thức; kính chào" },
    "展现": { pinyin: "zhǎnxiàn", meaning: "thể hiện; biểu lộ, trình bày" }
  },
  11: {
    "索性": { pinyin: "suǒxìng", meaning: "thôi thì; nhân tiện quyết định làm luôn" }
  },
  12: {
    "磨合": { pinyin: "móhé", meaning: "điều chỉnh để phối hợp hài hòa; chạy rà máy móc" },
    "书面": { pinyin: "shūmiàn", meaning: "bằng văn bản; thuộc văn viết" }
  },
  13: {
    "遍布": { pinyin: "biànbù", meaning: "phân bố khắp; có mặt rộng khắp" },
    "盆地": { pinyin: "péndì", meaning: "bồn địa; vùng trũng rộng giữa các dãy núi" },
    "停泊": { pinyin: "tíngbó", meaning: "neo, đậu (tàu thuyền)" }
  },
  14: {
    "人家": { pinyin: "rénjiā", meaning: "người ta, người khác; gia đình, nhà này (tùy ngữ cảnh)" },
    "正负": { pinyin: "zhèngfù", meaning: "dương và âm; cực dương và cực âm" }
  },
  15: {
    "耕地": { pinyin: "gēngdì", meaning: "đất canh tác; cày đất, làm ruộng" },
    "启事": { pinyin: "qǐshì", meaning: "thông báo công khai (như tìm đồ, tuyển dụng)" },
    "正规": { pinyin: "zhèngguī", meaning: "chính quy; đúng quy định, chính thức" },
    "座右铭": { pinyin: "zuòyòumíng", meaning: "châm ngôn; phương châm sống" }
  },
  16: {
    "人士": { pinyin: "rénshì", meaning: "người thuộc một lĩnh vực hoặc nhóm xã hội; nhân vật" }
  },
  17: {
    "企图": { pinyin: "qǐtú", meaning: "định làm, toan tính (thường mang sắc thái không hay)" },
    "纳闷儿": { pinyin: "nàmènr", meaning: "thắc mắc, băn khoăn; thấy khó hiểu" },
    "迟缓": { pinyin: "chíhuǎn", meaning: "chậm chạp, chậm trễ" },
    "通用": { pinyin: "tōngyòng", meaning: "dùng chung; phổ dụng" },
    "响应": { pinyin: "xiǎngyìng", meaning: "hưởng ứng; đáp lại lời kêu gọi" },
    "烟花爆竹": { pinyin: "yānhuā bàozhú", meaning: "pháo hoa và pháo nổ" },
    "一目了然": { pinyin: "yímùliǎorán", meaning: "nhìn vào là hiểu rõ ngay" }
  },
  18: {
    "幢": { pinyin: "zhuàng", meaning: "lượng từ dùng cho tòa nhà" },
    "俘虏": { pinyin: "fúlǔ", meaning: "tù binh; bắt làm tù binh" },
    "清真": { pinyin: "qīngzhēn", meaning: "thuộc đạo Hồi; halal (đặc biệt nói về thực phẩm)" }
  },
  19: {
    "真理": { pinyin: "zhēnlǐ", meaning: "chân lý" },
    "气味": { pinyin: "qìwèi", meaning: "mùi, mùi hương (khứu giác)" },
    "豪迈": { pinyin: "háomài", meaning: "hào sảng, hào hùng" },
    "媒介": { pinyin: "méijiè", meaning: "phương tiện hoặc trung gian truyền tải" },
    "科目": { pinyin: "kēmù", meaning: "môn học" }
  },
  20: {
    "富裕": { pinyin: "fùyù", meaning: "giàu có, khá giả" }
  },
  21: {
    "登录": { pinyin: "dēnglù", meaning: "đăng nhập; ghi danh" }
  },
  22: {
    "投机": { pinyin: "tóujī", meaning: "đầu cơ; chớp thời cơ (tùy ngữ cảnh)" }
  },
  23: {
    "通俗": { pinyin: "tōngsú", meaning: "bình dân; dễ hiểu, gần gũi" }
  },
  25: {
    "武器": { pinyin: "wǔqì", meaning: "vũ khí" },
    "委托": { pinyin: "wěituō", meaning: "ủy thác; giao phó" },
    "哺乳": { pinyin: "bǔrǔ", meaning: "cho con bú; nuôi con bằng sữa" },
    "算数": { pinyin: "suànshù", meaning: "tính toán; (lời hứa) có giá trị, được giữ lời" },
    "服气": { pinyin: "fúqì", meaning: "chịu phục; tâm phục khẩu phục" }
  },
  26: {
    "俯仰": { pinyin: "fǔyǎng", meaning: "cúi và ngẩng; (俯仰之间) trong chớp mắt" },
    "熏陶": { pinyin: "xūntáo", meaning: "hun đúc, thấm nhuần ảnh hưởng" },
    "动态": { pinyin: "dòngtài", meaning: "diễn biến; tình hình hoặc tiến độ đang thay đổi" },
    "吸取": { pinyin: "xīqǔ", meaning: "hấp thụ; rút ra hoặc tiếp thu (bài học, kinh nghiệm)" }
  },
  27: {
    "玉": { pinyin: "yù", meaning: "ngọc" },
    "得罪": { pinyin: "dézuì", meaning: "làm mất lòng; xúc phạm" },
    "捕捉": { pinyin: "bǔzhuō", meaning: "bắt, bắt lấy; ghi lại (khoảnh khắc)" },
    "稻谷": { pinyin: "dàogǔ", meaning: "thóc; lúa chưa xay" }
  },
  28: {
    "港湾": { pinyin: "gǎngwān", meaning: "vịnh; vùng nước kín gió làm nơi tàu thuyền neo đậu" },
    "照应": { pinyin: "zhàoyìng", meaning: "trông nom, hỗ trợ; tương ứng hoặc đối ứng (tùy ngữ cảnh)" }
  },
  30: {
    "顽固": { pinyin: "wán gù", meaning: "ngoan cố, cố chấp; khó thay đổi" }
  },
  31: {
    "凝聚": { pinyin: "níngjù", meaning: "kết tụ; gắn kết, tập hợp (ý chí, sức mạnh)" },
    "侦探": { pinyin: "zhēntàn", meaning: "thám tử" },
    "举世瞩目": { pinyin: "jǔshìzhǔmù", meaning: "được cả thế giới chú ý" }
  },
  32: {
    "潜移默化": { pinyin: "qiányímòhuà", meaning: "ảnh hưởng hoặc biến đổi dần dần một cách vô hình" },
    "鞭策": { pinyin: "biāncè", meaning: "thúc đẩy, thôi thúc" },
    "喜闻乐见": { pinyin: "xǐwénlèjiàn", meaning: "được đông đảo yêu thích và đón nhận" },
    "打击": { pinyin: "dǎjī", meaning: "đả kích; tác động mạnh, gây cú sốc" },
    "理智": { pinyin: "lǐzhì", meaning: "lý trí; tỉnh táo" }
  },
  33: {
    "为期": { pinyin: "wéiqī", meaning: "kéo dài trong (một khoảng thời gian)" },
    "哄": { pinyin: "hōng", meaning: "cười vang, ồn vang" },
    "不愧": { pinyin: "búkuì", meaning: "xứng là; đúng là" },
    "劲头": { pinyin: "jìntóu", meaning: "khí thế; sự hăng hái, đà làm việc" },
    "意料": { pinyin: "yìliào", meaning: "dự liệu; điều nằm trong hoặc ngoài dự kiến" }
  },
  34: {
    "霞": { pinyin: "xiá", meaning: "ráng mây; ánh đỏ trên mây lúc bình minh hoặc hoàng hôn" },
    "无偿": { pinyin: "wúcháng", meaning: "miễn phí; không lấy thù lao" },
    "利害": { pinyin: "lìhài", meaning: "điều lợi và hại; lợi ích và tác hại" }
  },
  35: {
    "盖章": { pinyin: "gàizhāng", meaning: "đóng dấu" },
    "意图": { pinyin: "yìtú", meaning: "ý định; mục đích" },
    "预料": { pinyin: "yùliào", meaning: "dự liệu; dự kiến" },
    "总和": { pinyin: "zǒnghé", meaning: "tổng số; tổng cộng" }
  },
  36: {
    "立足": { pinyin: "lìzú", meaning: "có chỗ đứng; đứng vững" },
    "牵制": { pinyin: "qiānzhì", meaning: "kiềm chế; cầm chân, hạn chế hành động" }
  },
  38: {
    "数额": { pinyin: "shù'é", meaning: "số tiền; mức tiền" },
    "无偿": { pinyin: "wúcháng", meaning: "miễn phí; không lấy thù lao" },
    "扣": { pinyin: "kòu", meaning: "cài, khuy; khấu trừ (điểm, tiền)" },
    "悬念": { pinyin: "xuánniàn", meaning: "sự hồi hộp; nút thắt chưa được giải đáp" },
    "博览会": { pinyin: "bólǎnhuì", meaning: "hội chợ triển lãm" }
  },
  39: {
    "妥善": { pinyin: "tuǒshàn", meaning: "chu đáo, thỏa đáng; cẩn thận, đúng cách" },
    "渠道": { pinyin: "qúdào", meaning: "kênh; phương thức hoặc con đường thực hiện" },
    "音响": { pinyin: "yīnxiǎng", meaning: "thiết bị hoặc hệ thống âm thanh" },
    "制订": { pinyin: "zhìdìng", meaning: "soạn thảo, đề ra (kế hoạch hoặc quy định)" }
  },
  40: {
    "大肆": { pinyin: "dàsì", meaning: "rầm rộ, không kiêng dè (thường mang sắc thái phê phán)" },
    "掀起": { pinyin: "xiānqǐ", meaning: "khơi lên; dấy lên (phong trào, làn sóng)" },
    "隐蔽": { pinyin: "yǐnbì", meaning: "ẩn kín; kín đáo" },
    "收益": { pinyin: "shōuyì", meaning: "lợi ích; khoản thu hoặc lợi nhuận" },
    "地步": { pinyin: "dìbù", meaning: "mức độ; tình trạng" }
  }
};

// The numbered "生词" columns from both textbook volumes define each lesson's core list.
standardHskCourseLevel6BookVocabulary.forEach((bookLesson) => {
  vocabularyByLesson[bookLesson.lesson - 1] = bookLesson.words.map((word) => {
    const glossOverride = textbookGlossOverrides[bookLesson.lesson]?.[word.hanzi];
    return {
    id: `standard-hsk-6-book-l${bookLesson.lesson}-v${word.order}`,
    hanzi: word.hanzi,
    pinyin: glossOverride?.pinyin ?? (word.hanzi === "爽快" ? "shuǎngkuai" : word.hanzi === "别扭" ? "bièniu" : word.hanzi === "挑剔" ? "tiāo tī" : word.pinyin),
    meaning: glossOverride?.meaning ?? (word.hanzi === "爽快" ? "thẳng thắn, sảng khoái; mau lẹ" : word.meaning),
    partOfSpeech: word.partOfSpeech,
    example: "",
    examplePinyin: "",
    exampleMeaning: "",
    sourceKind: "textbook"
  };
  });
});

// Keep the entire HSK6 exam list available in flashcards as a clearly labeled supplement.
const supplementalVocabulary = sourceVocabulary.filter((item) => !textbookWordHanzi.has(item.hanzi));
supplementalVocabulary.forEach((item, sourceIndex) => {
  let best = -1;
  let bestScore = 0;
  seeds.forEach((seed, index) => {
    const score = seed.anchors.reduce((total, anchor) => total + (item.hanzi.includes(anchor) ? Math.min(anchor.length, 3) : 0), 0);
    if (score > bestScore || (score === bestScore && score > 0 && index < best)) {
      best = index;
      bestScore = score;
    }
  });
  if (best < 0) best = sourceIndex % seeds.length;
  vocabularyByLesson[best].push({
    ...item,
    ...(item.hanzi === "家伙" ? { pinyin: "jiāhuo", meaning: "người, anh chàng (khẩu ngữ); đồ vật, dụng cụ" } : {}),
    ...(item.hanzi === "挑剔" ? { pinyin: "tiāo tī", meaning: "kén chọn, hay soi mói" } : {}),
    sourceKind: "syllabus-supplement"
  });
});

// Some corrected glossary items are assigned from the exam-list supplement rather
// than the textbook column, so apply lesson-level corrections after both sources merge.
Object.entries(textbookGlossOverrides).forEach(([lessonNumber, overrides]) => {
  const items = vocabularyByLesson[Number(lessonNumber) - 1];
  if (!items) return;
  vocabularyByLesson[Number(lessonNumber) - 1] = items.map((item) =>
    overrides[item.hanzi] ? { ...item, ...overrides[item.hanzi] } : item
  );
});

type Level6Example = NonNullable<VocabularyItem["examples"]>[number] & {
  sourceKind: "workbook" | "app-authored";
};

const normalizeExampleKey = (key: string) => key.toLocaleLowerCase("vi").replace(/[\s'’]+/g, "");
const workbookExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson1ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson1Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson2ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson2Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson3ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson3Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson4ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson4Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson5ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson5Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson6ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson6Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lessons7to8ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons7to8Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons10to11ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons10to11Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons12to13ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons12to13Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons14to15ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons14to15Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons16to17ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons16to17Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons18to19ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons18to19Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons20to21ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons20to21Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons20to21SupplementExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons20to21SupplementExamples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons22to23ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons22to23Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons24to25ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons24to25Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons26to27ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons26to27Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons28to29ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons28to29Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons30to31ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons30to31Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons32to33ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons32to33Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons34to35ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons34to35Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons36to37ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons36to37Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lessons38to39ExamplesByLesson = new Map(Object.entries(standardHskCourseLevel6Lessons38to39Examples)
  .map(([lesson, examples]) => [Number(lesson), new Map(Object.entries(examples)
    .map(([key, items]) => [normalizeExampleKey(key), items] as const))] as const));
const lesson40ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson40Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));
const lesson9ExamplesByWord = new Map(Object.entries(standardHskCourseLevel6Lesson9Examples)
  .map(([key, examples]) => [normalizeExampleKey(key), examples] as const));

function examplesForWord(word: VocabularyItem, lessonIndex: number): Level6Example[] {
  const sourceKey = normalizeExampleKey(`${word.hanzi}|${word.pinyin}`);
  const candidates = [
    ...(lessonIndex === 6 ? lessons7to8ExamplesByLesson.get(7)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 7 ? lessons7to8ExamplesByLesson.get(8)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 8 ? lesson9ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 9 ? lessons10to11ExamplesByLesson.get(10)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 10 ? lessons10to11ExamplesByLesson.get(11)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 11 ? lessons12to13ExamplesByLesson.get(12)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 12 ? lessons12to13ExamplesByLesson.get(13)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 13 ? lessons14to15ExamplesByLesson.get(14)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 14 ? lessons14to15ExamplesByLesson.get(15)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 15 ? lessons16to17ExamplesByLesson.get(16)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 16 ? lessons16to17ExamplesByLesson.get(17)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 17 ? lessons18to19ExamplesByLesson.get(18)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 18 ? lessons18to19ExamplesByLesson.get(19)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 19 ? lessons20to21ExamplesByLesson.get(20)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 20 ? lessons20to21ExamplesByLesson.get(21)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 19 ? lessons20to21SupplementExamplesByLesson.get(20)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 20 ? lessons20to21SupplementExamplesByLesson.get(21)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 21 ? lessons22to23ExamplesByLesson.get(22)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 22 ? lessons22to23ExamplesByLesson.get(23)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 23 ? lessons24to25ExamplesByLesson.get(24)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 24 ? lessons24to25ExamplesByLesson.get(25)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 25 ? lessons26to27ExamplesByLesson.get(26)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 26 ? lessons26to27ExamplesByLesson.get(27)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 27 ? lessons28to29ExamplesByLesson.get(28)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 28 ? lessons28to29ExamplesByLesson.get(29)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 29 ? lessons30to31ExamplesByLesson.get(30)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 30 ? lessons30to31ExamplesByLesson.get(31)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 31 ? lessons32to33ExamplesByLesson.get(32)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 32 ? lessons32to33ExamplesByLesson.get(33)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 33 ? lessons34to35ExamplesByLesson.get(34)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 34 ? lessons34to35ExamplesByLesson.get(35)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 35 ? lessons36to37ExamplesByLesson.get(36)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 36 ? lessons36to37ExamplesByLesson.get(37)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 37 ? lessons38to39ExamplesByLesson.get(38)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 38 ? lessons38to39ExamplesByLesson.get(39)?.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 39 ? lesson40ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 5 ? lesson6ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(workbookExamplesByWord.get(sourceKey) ?? [])
      .filter((example) => !(word.hanzi === "接连" && example.hanzi.includes("连续接连")))
      .map((example) => ({ ...example, sourceKind: "workbook" as const })),
    ...seeds.flatMap((readingSeed) => readingSeed.reading
      .filter(([hanzi]) => hanzi.includes(word.hanzi))
      .map(([hanzi, meaning, pinyin]) => ({ hanzi, pinyin, meaning, sourceKind: "app-authored" as const }))),
    ...(lessonIndex === 0 ? lesson1ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 1 ? lesson2ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 2 ? lesson3ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 3 ? lesson4ExamplesByWord.get(sourceKey) ?? [] : []),
    ...(lessonIndex === 4 ? lesson5ExamplesByWord.get(sourceKey) ?? [] : [])
  ];
  return candidates.filter((item, index) =>
    item.hanzi.includes(word.hanzi) && /\p{Script=Han}/u.test(item.hanzi) && !/[a-z]/iu.test(item.hanzi) &&
    /[a-z]/iu.test(item.pinyin) && !/\p{Script=Han}/u.test(item.pinyin) &&
    /[a-z\u00c0-\u024f]/iu.test(item.meaning) &&
    candidates.findIndex((other) => other.hanzi === item.hanzi && other.pinyin === item.pinyin && other.meaning === item.meaning) === index
  ).slice(0, 2).map((item) => ({ ...item, kind: "usage" as const }));
}

function readingQuestions(seed: Seed, lessonIndex: number): QuizQuestion[] {
  return [0, 2].map((targetIndex, questionIndex) => {
    const target = seed.reading[targetIndex];
    const distractors = seed.reading.filter((_, index) => index !== targetIndex).map((line) => line[1]).slice(0, 2);
    const options = [target[1], ...distractors];
    const shift = (lessonIndex + questionIndex) % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    return {
      id: `standard-hsk-6-${lessonIndex + 1}-reading-${questionIndex + 1}`,
      kind: "choice" as const,
      prompt: `${target[0]} 这句话的意思是什么？`,
      pinyin: `${target[2]} Zhè jù huà de yìsi shì shénme?`,
      options: rotated,
      answer: target[1],
      feedback: `${target[0]} — ${target[1]}`
    };
  });
}

// Printed lesson starts from both exercise-book TOCs; each volume resets at page 8.
const workbookPageStartsLevel6 = [8, 16, 24, 32, 42, 50, 58, 66, 76, 84, 92, 100, 110, 118, 126, 134, 144, 152, 160, 168];

export const standardHskLessonsLevel6: LessonContent[] = seeds.map((seed, index) => {
  const grammarSeeds = textbookGrammarByLesson[index + 1] ?? seed.grammar;
  const vocabulary = vocabularyByLesson[index].map((item, itemIndex) => {
    const examples = examplesForWord(item, index);
    return {
      ...item,
      id: `standard-hsk-6-l${index + 1}-v${itemIndex + 1}`,
      partOfSpeech: item.partOfSpeech || "HSK 6词语",
      examples,
      example: examples[0]?.hanzi ?? "",
      examplePinyin: examples[0]?.pinyin ?? "",
      exampleMeaning: examples[0]?.meaning ?? ""
    };
  });
  const dialogue: DialogueLine[] = seed.reading.map(([hanzi, meaning, pinyin]) => ({ speaker: "旁白", hanzi, pinyin, meaning }));
  const grammar: GrammarPoint[] = grammarSeeds.map(([title, pattern, lineIndex]) => {
    const example = grammarExampleFor(seed.reading, title, lineIndex);
    return {
      title,
      pattern,
      explanation: textbookGrammarExplanationsVi[title] ?? `Mẫu “${pattern}” dùng theo cấu trúc nêu trên; hãy đối chiếu cách dùng với ngữ cảnh bài đọc.`,
      example: example[0],
      examplePinyin: example[2],
      exampleMeaning: example[1],
      sourceKind: "textbook",
      explanationSourceKind: "app-authored-practice"
    };
  });
  const theoryEndPage = index === 19 ? 215 : index === 39 ? 218 : seeds[index + 1].page - 1;
  const volumeLessonIndex = index % workbookPageStartsLevel6.length;
  const workbookStartPage = workbookPageStartsLevel6[volumeLessonIndex];
  const workbookEndPage = workbookPageStartsLevel6[volumeLessonIndex + 1]
    ? workbookPageStartsLevel6[volumeLessonIndex + 1] - 1
    : 176;
  return {
    id: `standard-hsk-6-lesson-${String(index + 1).padStart(2, "0")}`,
    bookId: "standard-hsk-6",
    bookNumber: index + 1,
    theoryPageRange: `${seed.page}-${theoryEndPage}`,
    workbookPageRange: `${workbookStartPage}-${workbookEndPage}`,
    number: 7001 + index,
    title: `Bài ${index + 1}: ${seed.title}`,
    titleChinese: seed.title,
    topic: seed.topic,
    objectives: [`Hiểu nội dung bài đọc về ${seed.topic}.`, ...grammarSeeds.map(([title]) => `Nhận biết và vận dụng cấu trúc ${title}.`)],
    dialogue,
    vocabulary,
    grammar,
    questions: readingQuestions(seed, index)
  };
});
