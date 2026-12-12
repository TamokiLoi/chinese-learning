import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi,
  pinyin,
  meaning,
  kind: "usage",
  sourceKind: "app-authored",
});

// The added examples bring each lesson vocabulary item to two usage examples.
export const standardHskCourseLevel5Lessons34to36Examples: Record<string, VocabularyExample[]> = {
  "接触|jiē chù": [usage("小鸟刚接触水面，就立刻飞回了树枝上。", "Xiǎoniǎo gāng jiēchù shuǐmiàn, jiù lìkè fēi huí le shùzhī shàng.", "Chim non vừa chạm mặt nước đã lập tức bay về cành cây.")],
  "特征|tè zhēng": [usage("红色的胸口是知更鸟最明显的特征之一。", "Hóngsè de xiōngkǒu shì zhīgēngniǎo zuì míngxiǎn de tèzhēng zhī yī.", "Ngực màu đỏ là một trong những đặc điểm dễ nhận thấy nhất của chim cổ đỏ.")],
  "翅膀|chì bǎng": [usage("这只鸟的翅膀受了伤，暂时不能飞。", "Zhè zhī niǎo de chìbǎng shòu le shāng, zànshí bù néng fēi.", "Cánh của con chim này bị thương nên tạm thời không thể bay.")],
  "天空|tiān kōng": [usage("雨停以后，几只鸟又飞回了天空。", "Yǔ tíng yǐhòu, jǐ zhī niǎo yòu fēi huí le tiānkōng.", "Sau khi mưa tạnh, vài con chim lại bay lên bầu trời.")],
  "区分|qūfēn": [
    usage("观察鸟的羽毛颜色，可以帮助我们区分不同的种类。", "Guānchá niǎo de yǔmáo yánsè, kěyǐ bāngzhù wǒmen qūfēn bùtóng de zhǒnglèi.", "Quan sát màu lông chim có thể giúp chúng ta phân biệt các loài khác nhau."),
    usage("这两种鸟叫声很像，初学者不容易区分。", "Zhè liǎng zhǒng niǎo jiàoshēng hěn xiàng, chūxuézhě bù róngyì qūfēn.", "Tiếng kêu của hai loài chim này khá giống nhau, người mới học khó phân biệt.")
  ],
  "唯一|wéi yī": [usage("这棵老树是附近鸟儿唯一的栖息地。", "Zhè kē lǎoshù shì fùjìn niǎor wéi yī de qīxīdì.", "Cây cổ thụ này là nơi trú ngụ duy nhất của chim chóc gần đây.")],
  "总之|zǒng zhī": [usage("总之，给鸟洗澡时要轻轻地喷水，不能吓到它。", "Zǒngzhī, gěi niǎo xǐzǎo shí yào qīngqīng de pēn shuǐ, bù néng xià dào tā.", "Tóm lại, khi tắm cho chim cần phun nước nhẹ nhàng, không được làm nó sợ.")],
  "角色|jué sè": [usage("清洁羽毛在鸟儿保持健康的过程中扮演着重要角色。", "Qīngjié yǔmáo zài niǎor bǎochí jiànkāng de guòchéng zhōng bànyǎn zhe zhòngyào juésè.", "Làm sạch lông đóng vai trò quan trọng trong việc giữ cho chim khỏe mạnh.")],
  "爱惜|ài xī": [usage("我们应该爱惜动物，不能为了好玩就惊吓它们。", "Wǒmen yīnggāi àixī dòngwù, bù néng wèile hǎowán jiù jīngxià tāmen.", "Chúng ta nên quý trọng động vật, không thể vì vui mà làm chúng hoảng sợ.")],
  "保养|bǎo yǎng": [
    usage("定期清理笼子，是保养鸟笼的好办法。", "Dìngqī qīnglǐ lóngzi, shì bǎoyǎng niǎolóng de hǎo bànfǎ.", "Thường xuyên dọn lồng là cách tốt để bảo quản lồng chim."),
    usage("冬天要注意保养皮肤，避免天气干燥造成不适。", "Dōngtiān yào zhùyì bǎoyǎng pífū, bìmiǎn tiānqì gānzào zàochéng búshì.", "Mùa đông cần chú ý chăm sóc da, tránh thời tiết khô gây khó chịu.")
  ],
  "反复|fǎn fù": [usage("鸟儿反复整理翅膀上的羽毛，直到每一根都变得整齐。", "Niǎor fǎnfù zhěnglǐ chìbǎng shàng de yǔmáo, zhídào měi yì gēn dōu biàn de zhěngqí.", "Chim liên tục chỉnh lại lông trên cánh cho đến khi từng chiếc trở nên ngay ngắn.")],
  "梳子|shū zi": [usage("这把小梳子是专门用来整理鸟儿羽毛的。", "Zhè bǎ xiǎo shūzi shì zhuānmén yòng lái zhěnglǐ niǎor yǔmáo de.", "Chiếc lược nhỏ này chuyên dùng để chải lông cho chim.")],
  "光滑|guāng huá": [usage("健康的羽毛摸起来光滑，而且有光泽。", "Jiànkāng de yǔmáo mō qǐlái guānghuá, érqiě yǒu guāngzé.", "Lông khỏe mạnh khi sờ vào thấy mượt và bóng.")],
  "抓|zhuā": [usage("小鸟用爪子抓住树枝，稳稳地停在上面。", "Xiǎoniǎo yòng zhuǎzi zhuāzhù shùzhī, wěnwěn de tíng zài shàngmiàn.", "Chim non dùng móng vuốt bám lấy cành cây và đậu vững trên đó.")],
  "肥皂|féi zào": [usage("给鸟洗澡不能用肥皂，清水就足够了。", "Gěi niǎo xǐzǎo bù néng yòng féizào, qīngshuǐ jiù zúgòu le.", "Không được dùng xà phòng tắm cho chim, nước sạch là đủ rồi.")],
  "种类|zhǒng lèi": [usage("这个保护区有很多种类的鸟，每一种都有自己的习性。", "Zhège bǎohùqū yǒu hěn duō zhǒnglèi de niǎo, měi yì zhǒng dōu yǒu zìjǐ de xíxìng.", "Khu bảo tồn này có nhiều loài chim, mỗi loài đều có tập tính riêng.")],
  "概括|gài kuò": [usage("老师让我们用几句话概括鸟儿清洁羽毛的过程。", "Lǎoshī ràng wǒmen yòng jǐ jù huà gàikuò niǎor qīngjié yǔmáo de guòchéng.", "Giáo viên yêu cầu chúng tôi tóm tắt quá trình chim làm sạch lông bằng vài câu.")],
  "坑|kēng": [
    usage("雨水在院子里冲出了一个小坑。", "Yǔshuǐ zài yuànzi lǐ chōng chū le yí ge xiǎo kēng.", "Nước mưa xói thành một cái hố nhỏ trong sân."),
    usage("小鸟在沙地上挖了个坑，把种子藏了起来。", "Xiǎoniǎo zài shādì shàng wā le ge kēng, bǎ zhǒngzi cáng le qǐlái.", "Chim nhỏ đào một cái hố trên cát rồi giấu hạt giống vào đó.")
  ],
  "痛快|tòng kuài": [usage("大雨过后，孩子们在院子里痛快地玩了一下午。", "Dàyǔ guòhòu, háizimen zài yuànzi lǐ tòngkuai de wán le yí xiàwǔ.", "Sau cơn mưa lớn, bọn trẻ vui vẻ chơi thỏa thích trong sân suốt buổi chiều.")],
  "迎接|yíng jiē": [usage("清晨，鸟儿飞到窗边迎接新的一天。", "Qīngchén, niǎor fēi dào chuāngbiān yíngjiē xīn de yì tiān.", "Sáng sớm, chim bay đến bên cửa sổ đón chào một ngày mới.")],
  "干燥|gān zào": [usage("天气太干燥时，可以在房间里放一盆水。", "Tiānqì tài gānzào shí, kěyǐ zài fángjiān lǐ fàng yì pén shuǐ.", "Khi thời tiết quá khô, có thể đặt một chậu nước trong phòng.")],
  "秘密|mì mì": [usage("科学家发现了鸟儿用沙子清洁羽毛的秘密。", "Kēxuéjiā fāxiàn le niǎor yòng shāzi qīngjié yǔmáo de mìmì.", "Các nhà khoa học phát hiện bí mật chim dùng cát làm sạch lông.")],
  "斑|bān": [
    usage("这只鸟的胸口有一块红斑，很容易认出来。", "Zhè zhī niǎo de xiōngkǒu yǒu yí kuài hóngbān, hěn róngyì rèn chūlái.", "Ngực con chim này có một đốm đỏ, rất dễ nhận ra."),
    usage("鸟的羽毛上出现了黑斑，可能需要请兽医检查。", "Niǎo de yǔmáo shàng chūxiàn le hēibān, kěnéng xūyào qǐng shòuyī jiǎnchá.", "Trên lông chim xuất hiện đốm đen, có lẽ cần nhờ bác sĩ thú y kiểm tra.")
  ],
  "啄|zhuó": [
    usage("麻雀在地上啄食散落的谷粒。", "Máquè zài dìshàng zhuóshí sànluò de gǔlì.", "Chim sẻ mổ ăn những hạt ngũ cốc rơi vãi trên đất."),
    usage("小鸡轻轻地啄着妈妈带回来的食物。", "Xiǎojī qīngqīng de zhuózhe māma dài huílái de shíwù.", "Gà con nhẹ nhàng mổ thức ăn mẹ mang về.")
  ],
  "寄生|jìshēng": [
    usage("有些昆虫寄生在鸟的羽毛里，会让它感到不舒服。", "Yǒuxiē kūnchóng jìshēng zài niǎo de yǔmáo lǐ, huì ràng tā gǎndào bù shūfu.", "Một số côn trùng ký sinh trong lông chim, khiến nó cảm thấy khó chịu."),
    usage("这种植物寄生在树上，靠树提供水分和养料。", "Zhè zhǒng zhíwù jìshēng zài shù shàng, kào shù tígōng shuǐfèn hé yǎngliào.", "Loài cây này sống ký sinh trên cây khác, dựa vào cây chủ để lấy nước và dưỡng chất.")
  ],
  "知更鸟|zhīgēngniǎo": [
    usage("知更鸟常在清晨唱歌，提醒人们天快亮了。", "Zhīgēngniǎo cháng zài qīngchén chànggē, tíxǐng rénmen tiān kuài liàng le.", "Chim cổ đỏ thường hót vào sáng sớm, báo cho mọi người trời sắp sáng."),
    usage("这只知更鸟在花园里寻找小虫子。", "Zhè zhī zhīgēngniǎo zài huāyuán lǐ xúnzhǎo xiǎo chóngzi.", "Con chim cổ đỏ này đang tìm côn trùng nhỏ trong vườn.")
  ],
  "老鹰|lǎoyīng": [
    usage("老鹰在高空盘旋，寻找地面上的猎物。", "Lǎoyīng zài gāokōng pánxuán, xúnzhǎo dìmiàn shàng de lièwù.", "Diều hâu lượn vòng trên cao để tìm con mồi dưới mặt đất."),
    usage("看到老鹰飞过，草地上的小动物马上躲进了洞里。", "Kàndào lǎoyīng fēiguò, cǎodì shàng de xiǎo dòngwù mǎshàng duǒ jìn le dòng lǐ.", "Thấy diều hâu bay qua, những con vật nhỏ trên đồng cỏ lập tức trốn vào hang.")
  ],
  "洗礼|xǐlǐ": [
    usage("在一些宗教仪式中，洗礼象征着新的开始。", "Zài yìxiē zōngjiào yíshì zhōng, xǐlǐ xiàngzhēng zhe xīn de kāishǐ.", "Trong một số nghi lễ tôn giáo, lễ rửa tội tượng trưng cho một khởi đầu mới."),
    usage("经历了这次严峻的考验，年轻队员像是接受了一场洗礼。", "Jīnglì le zhè cì yánjùn de kǎoyàn, niánqīng duìyuán xiàng shì jiēshòu le yì chǎng xǐlǐ.", "Trải qua thử thách nghiêm khắc lần này, các thành viên trẻ như được tôi luyện một lần.")
  ],
  "沙子|shāzi": [
    usage("孩子把沙子装进小桶里，准备在海边堆城堡。", "Háizi bǎ shāzi zhuāng jìn xiǎo tǒng lǐ, zhǔnbèi zài hǎibiān duī chéngbǎo.", "Đứa trẻ xúc cát vào chiếc xô nhỏ, chuẩn bị đắp lâu đài bên bờ biển."),
    usage("风一吹，细沙子就飞进了我的眼睛。", "Fēng yì chuī, xì shāzi jiù fēi jìn le wǒ de yǎnjing.", "Gió vừa thổi, cát mịn bay vào mắt tôi.")
  ],
  "发明|fā míng": [usage("这位工程师发明了一种更安全的鸟笼门。", "Zhè wèi gōngchéngshī fāmíng le yì zhǒng gèng ānquán de niǎolóng mén.", "Kỹ sư này đã phát minh ra một loại cửa lồng chim an toàn hơn.")],
  "老鼠|lǎo shǔ": [usage("猫发现老鼠以后，悄悄地躲在柜子后面。", "Māo fāxiàn lǎoshǔ yǐhòu, qiāoqiāo de duǒ zài guìzi hòumiàn.", "Sau khi phát hiện con chuột, mèo lặng lẽ nấp sau chiếc tủ.")],
  "名片|míng piàn": [usage("鸟类研究员把名片递给了来访的学生。", "Niǎolèi yánjiūyuán bǎ míngpiàn dì gěi le láifǎng de xuésheng.", "Nhà nghiên cứu chim đưa danh thiếp cho các học sinh đến thăm.")],
  "围巾|wéi jīn": [usage("天气变冷了，她围上围巾才出门。", "Tiānqì biàn lěng le, tā wéi shàngwéijīn cái chūmén.", "Trời trở lạnh, cô ấy quàng khăn rồi mới ra ngoài.")],
  "议论|yì lùn": [usage("大家都在议论这只鸟为什么总喜欢用沙子洗澡。", "Dàjiā dōu zài yìlùn zhè zhī niǎo wèishénme zǒng xǐhuan yòng shāzi xǐzǎo.", "Mọi người đều đang bàn luận vì sao con chim này luôn thích tắm bằng cát.")],
  "预订|yù dìng": [usage("我们提前预订了旅馆，方便去附近的鸟类保护区参观。", "Wǒmen tíqián yùdìng le lǚguǎn, fāngbiàn qù fùjìn de niǎolèi bǎohùqū cānguān.", "Chúng tôi đặt trước khách sạn để tiện tham quan khu bảo tồn chim gần đó.")],
  "着凉|zháo liáng": [usage("晚上气温下降了，别让刚洗完澡的小鸟着凉。", "Wǎnshang qìwēn xiàjiàng le, bié ràng gāng xǐ wán zǎo de xiǎoniǎo zháoliáng.", "Buổi tối nhiệt độ giảm rồi, đừng để chim vừa tắm xong bị nhiễm lạnh.")],
  "治疗|zhì liáo": [usage("兽医正在治疗受伤的翅膀，过几天再检查一次。", "Shòuyī zhèngzài zhìliáo shòushāng de chìbǎng, guò jǐ tiān zài jiǎnchá yí cì.", "Bác sĩ thú y đang điều trị chiếc cánh bị thương, vài ngày nữa sẽ kiểm tra lại.")],

  "炎热|yánrè": [
    usage("天气炎热的时候，植物会通过叶片散发水分。", "Tiānqì yánrè de shíhou, zhíwù huì tōngguò yèpiàn sànfā shuǐfèn.", "Khi thời tiết nóng nực, thực vật tỏa hơi nước qua lá."),
    usage("炎热的夏天里，最好把花盆移到阴凉处。", "Yánrè de xiàtiān lǐ, zuìhǎo bǎ huāpén yí dào yìnliáng chù.", "Vào mùa hè nóng bức, tốt nhất nên chuyển chậu hoa đến chỗ râm mát.")
  ],
  "歇|xiē": [usage("爬到山顶以后，我们坐下来歇了一会儿。", "Pá dào shāndǐng yǐhòu, wǒmen zuò xiàlái xiē le yíhuìr.", "Sau khi leo lên đỉnh núi, chúng tôi ngồi xuống nghỉ một lát.")],
  "肌肉|jī ròu": [usage("运动以后要慢慢放松肌肉，身体才不会太累。", "Yùndòng yǐhòu yào mànmàn fàngsōng jīròu, shēntǐ cái bú huì tài lèi.", "Sau khi vận động cần từ từ thả lỏng cơ bắp để cơ thể không quá mệt.")],
  "恢复|huī fù": [usage("给植物浇水以后，它的叶子很快恢复了精神。", "Gěi zhíwù jiāo shuǐ yǐhòu, tā de yèzi hěn kuài huīfù le jīngshén.", "Sau khi tưới nước, lá cây nhanh chóng hồi sức.")],
  "湿润|shī rùn": [usage("雨后的空气很湿润，花园里的植物看起来格外新鲜。", "Yǔhòu de kōngqì hěn shīrùn, huāyuán lǐ de zhíwù kàn qǐlái géwài xīnxiān.", "Không khí sau mưa ẩm ướt, cây cối trong vườn trông tươi tắn hơn hẳn.")],
  "指挥|zhǐ huī": [usage("老师指挥大家一起搬花盆，免得碰坏枝条。", "Lǎoshī zhǐhuī dàjiā yìqǐ bān huāpén, miǎnde pènghuài zhītiáo.", "Giáo viên chỉ huy mọi người cùng chuyển chậu hoa để tránh làm gãy cành.")],
  "赶快|gǎn kuài": [usage("太阳太大了，赶快把刚浇过水的花搬到阴凉处吧。", "Tàiyáng tài dà le, gǎnkuài bǎ gāng jiāo guò shuǐ de huā bān dào yìnliáng chù ba.", "Nắng gắt quá, mau chuyển chậu hoa vừa tưới nước đến chỗ râm mát đi.")],
  "冒|mào": [
    usage("太阳一出来，花盆里的水很快就冒起了热气。", "Tàiyáng yí chūlái, huāpén lǐ de shuǐ hěn kuài jiù mào qǐ le rèqì.", "Mặt trời vừa ló ra, nước trong chậu hoa nhanh chóng bốc hơi nóng."),
    usage("为了给花浇水，他顾不上冒雨跑到院子里。", "Wèile gěi huā jiāo shuǐ, tā gùbushàng mào yǔ pǎo dào yuànzi lǐ.", "Để tưới hoa, anh ấy bất chấp mưa chạy ra sân.")
  ],
  "常识|cháng shí": [usage("植物需要阳光和水，这是大家都知道的常识。", "Zhíwù xūyào yángguāng hé shuǐ, zhè shì dàjiā dōu zhīdào de chángshí.", "Thực vật cần ánh sáng và nước, đó là kiến thức thường thức ai cũng biết.")],
  "吸收|xī shōu": [usage("植物的根从土壤里吸收水分和养料。", "Zhíwù de gēn cóng tǔrǎng lǐ xīshōu shuǐfèn hé yǎngliào.", "Rễ cây hấp thụ nước và chất dinh dưỡng từ đất.")],
  "控制|kòng zhì": [usage("天气太热时，植物会控制水分的散失。", "Tiānqì tài rè shí, zhíwù huì kòngzhì shuǐfèn de sànshī.", "Khi trời quá nóng, cây sẽ kiểm soát sự thất thoát nước.")],
  "成分|chéng fèn": [usage("这种肥料含有植物生长需要的多种成分。", "Zhè zhǒng féiliào hányǒu zhíwù shēngzhǎng xūyào de duō zhǒng chéngfèn.", "Loại phân bón này chứa nhiều thành phần cần thiết cho sự phát triển của cây.")],
  "梢|shāo": [
    usage("树梢上挂着几滴雨水，在阳光下闪闪发亮。", "Shùshāo shàng guàzhe jǐ dī yǔshuǐ, zài yángguāng xià shǎnshǎn fāliàng.", "Trên ngọn cây đọng vài giọt mưa, lấp lánh dưới ánh nắng."),
    usage("风吹过来，枝梢轻轻地摇动起来。", "Fēng chuī guòlái, zhīshāo qīngqīng de yáodòng qǐlái.", "Gió thổi qua, đầu cành khẽ lay động.")
  ],
  "管子|guǎn zi": [usage("园丁把管子接到水龙头上，给花园里的植物浇水。", "Yuándīng bǎ guǎnzi jiē dào shuǐlóngtóu shàng, gěi huāyuán lǐ de zhíwù jiāo shuǐ.", "Người làm vườn nối ống vào vòi nước để tưới cây trong vườn.")],
  "玻璃|bō lí": [usage("隔着玻璃看植物，叶片上的水珠特别清楚。", "Gézhe bōli kàn zhíwù, yèpiàn shàng de shuǐzhū tèbié qīngchu.", "Nhìn cây qua lớp kính, những giọt nước trên lá hiện ra rất rõ.")],
  "测验|cè yàn": [usage("老师用一个小测验检查大家是否理解了植物蒸腾的过程。", "Lǎoshī yòng yí ge xiǎo cèyàn jiǎnchá dàjiā shìfǒu lǐjiě le zhíwù zhēngténg de guòchéng.", "Giáo viên dùng một bài kiểm tra nhỏ để xem mọi người đã hiểu quá trình thoát hơi nước ở cây chưa.")],
  "根本|gēn běn": [usage("这盆花根本不缺水，叶子发黄可能是因为光线太弱。", "Zhè pén huā gēnběn bù quē shuǐ, yèzi fāhuáng kěnéng shì yīnwèi guāngxiàn tài ruò.", "Chậu hoa này hoàn toàn không thiếu nước; lá vàng có thể do ánh sáng quá yếu.")],
  "释放|shìfàng": [usage("白天，植物会吸收阳光，并释放氧气。", "Báitiān, zhíwù huì xīshōu yángguāng, bìng shìfàng yǎngqì.", "Ban ngày, thực vật hấp thụ ánh sáng mặt trời và giải phóng ôxy.")],
  "自动|zì dòng": [usage("这台自动喷水器会在土壤变干时给花浇水。", "Zhè tái zìdòng pēnshuǐqì huì zài tǔrǎng biàn gān shí gěi huā jiāo shuǐ.", "Máy phun nước tự động này sẽ tưới hoa khi đất khô.")],
  "补充|bǔ chōng": [usage("高温天气里，植物和人一样都需要及时补充水分。", "Gāowēn tiānqì lǐ, zhíwù hé rén yíyàng dōu xūyào jíshí bǔchōng shuǐfèn.", "Trong thời tiết nóng, cây cũng như người đều cần kịp thời bổ sung nước.")],
  "抽|chōu": [usage("工人用水泵把池塘里的水抽到灌溉管道中。", "Gōngrén yòng shuǐbèng bǎ chítáng lǐ de shuǐ chōu dào guàngài guǎndào zhōng.", "Công nhân dùng máy bơm hút nước trong ao vào đường ống tưới tiêu.")],
  "特殊|tè shū": [usage("这种植物有特殊的结构，可以减少水分蒸发。", "Zhè zhǒng zhíwù yǒu tèshū de jiégòu, kěyǐ jiǎnshǎo shuǐfèn zhēngfā.", "Loài cây này có cấu trúc đặc biệt, có thể giảm sự bay hơi nước.")],
  "内部|nèi bù": [usage("水分进入植物内部以后，会慢慢运到叶片上。", "Shuǐfèn jìnrù zhíwù nèibù yǐhòu, huì mànmàn yùn dào yèpiàn shàng.", "Sau khi đi vào bên trong cây, nước sẽ từ từ được vận chuyển đến lá.")],
  "系统|xì tǒng": [usage("植物的根和茎组成了运输水分的重要系统。", "Zhíwù de gēn hé jīng zǔchéng le yùnshū shuǐfèn de zhòngyào xìtǒng.", "Rễ và thân cây tạo thành một hệ thống quan trọng để vận chuyển nước.")],
  "状况|zhuàng kuàng": [usage("园丁每天检查花草的状况，发现问题就及时处理。", "Yuándīng měitiān jiǎnchá huācǎo de zhuàngkuàng, fāxiàn wèntí jiù jíshí chǔlǐ.", "Người làm vườn kiểm tra tình trạng hoa cỏ mỗi ngày và xử lý ngay khi phát hiện vấn đề.")],
  "秩序|zhì xù": [usage("大家按照秩序排队参观温室，不要碰里面的植物。", "Dàjiā ànzhào zhìxù páiduì cānguān wēnshì, bú yào pèng lǐmiàn de zhíwù.", "Mọi người xếp hàng theo trật tự để tham quan nhà kính, đừng chạm vào cây bên trong.")],
  "冰激凌|bīngjīlíng": [
    usage("天气热的时候，孩子们喜欢吃冰激凌消暑。", "Tiānqì rè de shíhou, háizimen xǐhuan chī bīngjīlíng xiāoshǔ.", "Khi trời nóng, bọn trẻ thích ăn kem để giải nhiệt."),
    usage("这家店的冰激凌是用新鲜水果做的。", "Zhè jiā diàn de bīngjīlíng shì yòng xīnxiān shuǐguǒ zuò de.", "Kem của cửa hàng này được làm từ trái cây tươi.")
  ],
  "荫凉|yìnliáng": [
    usage("中午太阳太大，我们坐在树下的荫凉处休息。", "Zhōngwǔ tàiyáng tài dà, wǒmen zuò zài shùxià de yìnliáng chù xiūxi.", "Buổi trưa nắng quá, chúng tôi ngồi nghỉ ở chỗ râm mát dưới cây."),
    usage("花盆放在荫凉的地方，叶子就不容易被晒伤。", "Huāpén fàng zài yìnliáng de dìfang, yèzi jiù bù róngyì bèi shàishāng.", "Đặt chậu hoa ở nơi râm mát thì lá sẽ ít bị nắng làm cháy hơn.")
  ],
  "汗腺|hànxiàn": [
    usage("人通过汗腺排出汗水，帮助身体降温。", "Rén tōngguò hànxiàn páichū hànshuǐ, bāngzhù shēntǐ jiàngwēn.", "Con người tiết mồ hôi qua tuyến mồ hôi để giúp cơ thể hạ nhiệt."),
    usage("植物没有汗腺，但也能通过叶片散发水分。", "Zhíwù méiyǒu hànxiàn, dàn yě néng tōngguò yèpiàn sànfā shuǐfèn.", "Thực vật không có tuyến mồ hôi nhưng cũng có thể tỏa nước qua lá.")
  ],
  "毛孔|máokǒng": [
    usage("运动以后，毛孔会张开，身体开始排汗。", "Yùndòng yǐhòu, máokǒng huì zhāngkāi, shēntǐ kāishǐ páihàn.", "Sau khi vận động, lỗ chân lông mở ra và cơ thể bắt đầu tiết mồ hôi."),
    usage("天气炎热时，皮肤上的毛孔会帮助身体散热。", "Tiānqì yánrè shí, pífū shàng de máokǒng huì bāngzhù shēntǐ sànrè.", "Khi trời nóng, lỗ chân lông trên da giúp cơ thể tỏa nhiệt.")
  ],
  "枝干|zhīgàn": [
    usage("园丁剪掉了枯萎的枝干，让树木长得更健康。", "Yuándīng jiǎn diào le kūwěi de zhīgàn, ràng shùmù zhǎng de gèng jiànkāng.", "Người làm vườn cắt bỏ cành khô để cây phát triển khỏe mạnh hơn."),
    usage("暴雨过后，几根枝干被风吹断了。", "Bàoyǔ guòhòu, jǐ gēn zhīgàn bèi fēng chuī duàn le.", "Sau trận mưa lớn, vài cành cây bị gió thổi gãy.")
  ],
  "蒸腾|zhēngténg": [
    usage("植物通过叶片蒸腾水分，这个过程能帮助它降温。", "Zhíwù tōngguò yèpiàn zhēngténg shuǐfèn, zhège guòchéng néng bāngzhù tā jiàngwēn.", "Cây thoát hơi nước qua lá; quá trình này giúp cây hạ nhiệt."),
    usage("天气越热，植物的蒸腾作用通常越明显。", "Tiānqì yuè rè, zhíwù de zhēngténg zuòyòng tōngcháng yuè míngxiǎn.", "Trời càng nóng, quá trình thoát hơi nước của cây thường càng rõ.")
  ],
  "传播|chuán bō": [usage("蜜蜂在花丛间飞来飞去，帮助传播花粉。", "Mìfēng zài huācóng jiān fēi lái fēi qù, bāngzhù chuánbō huāfěn.", "Ong bay qua lại giữa các khóm hoa, giúp phát tán phấn hoa.")],
  "发票|fā piào": [usage("买完花盆以后，记得向店员要发票。", "Mǎi wán huāpén yǐhòu, jìde xiàng diànyuán yào fāpiào.", "Mua chậu hoa xong, nhớ xin hóa đơn từ nhân viên cửa hàng.")],
  "光盘|guāng pán": [usage("爸爸把植物养护的视频刻录在光盘上，送给了我。", "Bàba bǎ zhíwù yǎnghù de shìpín kèlù zài guāngpán shàng, sòng gěi le wǒ.", "Bố ghi video chăm sóc cây lên đĩa CD rồi tặng cho tôi.")],
  "名胜古迹|míng shèng gǔ jì": [usage("旅行时，我们参观了当地的名胜古迹，也了解了它们的历史。", "Lǚxíng shí, wǒmen cānguān le dāngdì de míngshènggǔjì, yě liǎojiě le tāmen de lìshǐ.", "Khi đi du lịch, chúng tôi tham quan danh lam thắng cảnh địa phương và tìm hiểu lịch sử của chúng.")],
  "软|ruǎn": [usage("刚发芽的嫩叶很软，轻轻一碰就会弯下来。", "Gāng fāyá de nènyè hěn ruǎn, qīngqīng yí pèng jiù huì wān xiàlái.", "Lá non vừa nảy mầm rất mềm, chạm nhẹ là cong xuống.")],
  "生动|shēng dòng": [usage("老师用生动的例子解释植物怎样散发水分。", "Lǎoshī yòng shēngdòng de lìzi jiěshì zhíwù zěnyàng sànfā shuǐfèn.", "Giáo viên dùng ví dụ sinh động để giải thích cây tỏa hơi nước như thế nào.")],
  "收据|shōu jù": [usage("买完种子后，他把收据放进钱包里。", "Mǎi wán zhǒngzi hòu, tā bǎ shōujù fàng jìn qiánbāo lǐ.", "Mua hạt giống xong, anh ấy cất biên lai vào ví.")],
  "小麦|xiǎo mài": [usage("春天到了，田里的小麦开始长出嫩绿的叶子。", "Chūntiān dào le, tián lǐ de xiǎomài kāishǐ zhǎng chū nènlǜ de yèzi.", "Mùa xuân đến, lúa mì ngoài đồng bắt đầu mọc những chiếc lá xanh non.")],

  "除非|chú fēi": [usage("除非连续几天都下雨，否则这盆花需要每天浇水。", "Chúfēi liánxù jǐ tiān dōu xiàyǔ, fǒuzé zhè pén huā xūyào měitiān jiāo shuǐ.", "Trừ phi trời mưa liên tục mấy ngày, nếu không chậu hoa này cần được tưới hằng ngày.")],
  "奋斗|fèn dòu": [usage("经过多年奋斗，她终于实现了开花店的梦想。", "Jīngguò duō nián fèndòu, tā zhōngyú shíxiàn le kāi huādiàn de mèngxiǎng.", "Sau nhiều năm phấn đấu, cuối cùng cô đã thực hiện ước mơ mở tiệm hoa.")],
  "乐趣|lè qù": [usage("照顾花草虽然要花时间，却也给生活带来了很多乐趣。", "Zhàogù huācǎo suīrán yào huā shíjiān, què yě gěi shēnghuó dàilái le hěn duō lèqù.", "Chăm sóc hoa cỏ tuy tốn thời gian nhưng cũng đem lại nhiều niềm vui cho cuộc sống.")],
  "朵|duǒ": [usage("窗台上那朵红色的花开得特别鲜艳。", "Chuāngtái shàng nà duǒ hóngsè de huā kāi de tèbié xiānyàn.", "Bông hoa đỏ trên bậu cửa sổ nở rất rực rỡ.")],
  "剪刀|jiǎn dāo": [usage("她用剪刀剪掉了花枝上枯黄的叶子。", "Tā yòng jiǎndāo jiǎn diào le huāzhī shàng kūhuáng de yèzi.", "Cô dùng kéo cắt bỏ những chiếc lá úa vàng trên cành hoa.")],
  "捡|jiǎn": [usage("他弯腰捡起地上的花盆碎片，准备把它们扔掉。", "Tā wānyāo jiǎn qǐ dìshàng de huāpén suìpiàn, zhǔnbèi bǎ tāmen rēngdiào.", "Anh cúi xuống nhặt những mảnh chậu hoa dưới đất, chuẩn bị vứt chúng đi.")],
  "装饰|zhuāng shì": [usage("她用几盆鲜花装饰阳台，让那里看起来更温暖。", "Tā yòng jǐ pén xiānhuā zhuāngshì yángtái, ràng nàlǐ kàn qǐlái gèng wēnnuǎn.", "Cô dùng vài chậu hoa tươi trang trí ban công, khiến nơi đó trông ấm cúng hơn.")],
  "结合|jié hé": [usage("他把养花的经验和科学知识结合起来，写成了一本小册子。", "Tā bǎ yǎnghuā de jīngyàn hé kēxué zhīshi jiéhé qǐlái, xiě chéng le yì běn xiǎocèzi.", "Anh kết hợp kinh nghiệm trồng hoa với kiến thức khoa học và viết thành một cuốn sách nhỏ.")],
  "暴雨|bào yǔ": [
    usage("昨晚的暴雨把院子里的几盆花都打倒了。", "Zuówǎn de bàoyǔ bǎ yuànzi lǐ de jǐ pén huā dōu dǎ dǎo le.", "Trận mưa lớn tối qua làm đổ mấy chậu hoa trong sân."),
    usage("暴雨来临前，园丁把花盆搬进了屋里。", "Bàoyǔ láilín qián, yuándīng bǎ huāpén bān jìn le wū lǐ.", "Trước khi mưa lớn kéo đến, người làm vườn chuyển chậu hoa vào trong nhà.")
  ],
  "紧急|jǐn jí": [usage("暴雨后情况紧急，大家一起把倒下的花盆扶了起来。", "Bàoyǔ hòu qíngkuàng jǐnjí, dàjiā yìqǐ bǎ dǎo xià de huāpén fú le qǐlái.", "Sau trận mưa lớn, tình hình khẩn cấp, mọi người cùng dựng những chậu hoa bị đổ lên.")],
  "劳驾|láo jià": [usage("劳驾，请问附近哪里可以买到花种？", "Láojià, qǐngwèn fùjìn nǎlǐ kěyǐ mǎi dào huāzhǒng?", "Xin phiền hỏi gần đây có thể mua hạt giống hoa ở đâu?")],
  "腰|yāo": [usage("搬花盆时要弯曲膝盖，别只用腰使劲。", "Bān huāpén shí yào wānqū xīgài, bié zhǐ yòng yāo shǐjìn.", "Khi bê chậu hoa nên khuỵu gối, đừng chỉ dùng sức ở lưng.")],
  "不然|bú rán": [usage("给花浇水要适量，不然根部可能会腐烂。", "Gěi huā jiāo shuǐ yào shìliàng, bùrán gēnbù kěnéng huì fǔlàn.", "Tưới hoa cần vừa đủ, nếu không rễ có thể bị thối.")],
  "回报|huí bào": [
    usage("她多年来细心照顾花园，春天终于得到了美丽花朵的回报。", "Tā duō nián lái xìxīn zhàogù huāyuán, chūntiān zhōngyú dédào le měilì huāduǒ de huíbào.", "Cô chăm sóc khu vườn cẩn thận suốt nhiều năm, đến mùa xuân cuối cùng được đền đáp bằng những bông hoa đẹp."),
    usage("只要真心帮助别人，不一定马上就能得到回报。", "Zhǐyào zhēnxīn bāngzhù biérén, bù yídìng mǎshàng jiù néng dédào huíbào.", "Chỉ cần chân thành giúp đỡ người khác, chưa chắc sẽ nhận được báo đáp ngay lập tức.")
  ],
  "真理|zhēnlǐ": [
    usage("经过反复观察，科学家发现了植物生长的一条规律，也验证了一个真理。", "Jīngguò fǎnfù guānchá, kēxuéjiā fāxiàn le zhíwù shēngzhǎng de yì tiáo guīlǜ, yě yànzhèng le yí ge zhēnlǐ.", "Qua quan sát nhiều lần, các nhà khoa học phát hiện một quy luật phát triển của cây và kiểm chứng một chân lý."),
    usage("实践是检验真理的重要方法。", "Shíjiàn shì jiǎnyàn zhēnlǐ de zhòngyào fāngfǎ.", "Thực tiễn là phương pháp quan trọng để kiểm nghiệm chân lý.")
  ],
  "浇|jiāo": [usage("天气干燥时，最好在清晨给花浇水。", "Tiānqì gānzào shí, zuìhǎo zài qīngchén gěi huā jiāo shuǐ.", "Khi trời khô, tốt nhất nên tưới hoa vào sáng sớm.")],
  "熟练|shú liàn": [usage("她已经熟练地掌握了修剪花枝的技巧。", "Tā yǐjīng shúliàn de zhǎngwò le xiūjiǎn huāzhī de jìqiǎo.", "Cô đã thành thạo kỹ thuật tỉa cành hoa.")],
  "应付|yìng fù": [usage("遇到突如其来的暴雨，他很快想到了应付的办法。", "Yùdào tūrúqílái de bàoyǔ, tā hěn kuài xiǎngdào le yìngfù de bànfǎ.", "Khi gặp trận mưa lớn bất ngờ, anh nhanh chóng nghĩ ra cách ứng phó.")],
  "鲜艳|xiān yàn": [usage("花园里开满了鲜艳的花，远远看去十分漂亮。", "Huāyuán lǐ kāi mǎn le xiānyàn de huā, yuǎnyuǎn kàn qù shífēn piàoliang.", "Trong vườn nở đầy hoa rực rỡ, nhìn từ xa rất đẹp.")],
  "自豪|zì háo": [usage("看到自己种的花开了，她感到非常自豪。", "Kàndào zìjǐ zhòng de huā kāi le, tā gǎndào fēicháng zìháo.", "Thấy hoa mình trồng đã nở, cô cảm thấy rất tự hào.")],
  "吹|chuī": [usage("风轻轻地吹过阳台，把花香送进了屋里。", "Fēng qīngqīng de chuī guò yángtái, bǎ huāxiāng sòng jìn le wū lǐ.", "Gió khẽ thổi qua ban công, đưa hương hoa vào nhà.")],
  "爱心|ài xīn": [
    usage("邻居们带着爱心照顾生病的老人和他的花草。", "Línjūmen dàizhe àixīn zhàogù shēngbìng de lǎorén hé tā de huācǎo.", "Những người hàng xóm chăm sóc cụ già bị bệnh và cây hoa của cụ bằng cả tấm lòng."),
    usage("这场义卖活动为社区传递了温暖和爱心。", "Zhè chǎng yìmài huódòng wèi shèqū chuándì le wēnnuǎn hé àixīn.", "Buổi bán hàng gây quỹ này lan tỏa sự ấm áp và lòng nhân ái trong khu dân cư.")
  ],
  "庆祝|qìng zhù": [usage("花园重新开放那天，大家一起庆祝了这个好消息。", "Huāyuán chóngxīn kāifàng nà tiān, dàjiā yìqǐ qìngzhù le zhège hǎo xiāoxi.", "Ngày khu vườn mở cửa trở lại, mọi người cùng ăn mừng tin vui này.")],
  "保留|bǎo liú": [usage("修剪的时候要保留几片健康的叶子。", "Xiūjiǎn de shíhou yào bǎoliú jǐ piàn jiànkāng de yèzi.", "Khi tỉa cây cần giữ lại vài chiếc lá khỏe mạnh.")],
  "反正|fǎn zhèng": [usage("反正周末有空，我们可以一起去花市看看。", "Fǎnzhèng zhōumò yǒu kòng, wǒmen kěyǐ yìqǐ qù huāshì kànkan.", "Dù sao cuối tuần cũng rảnh, chúng ta có thể cùng đi chợ hoa xem thử.")],
  "热爱|rè ài": [usage("爷爷热爱养花，每天都花时间照料阳台上的植物。", "Yéye rè'ài yǎnghuā, měitiān dōu huā shíjiān zhàoliào yángtái shàng de zhíwù.", "Ông rất yêu thích việc trồng hoa, ngày nào cũng dành thời gian chăm cây ngoài ban công.")],
  "在乎|zàihu": [usage("她很在乎每一盆花的生长情况，总是仔细记录变化。", "Tā hěn zàihu měi yì pén huā de shēngzhǎng qíngkuàng, zǒngshì zǐxì jìlù biànhuà.", "Cô rất quan tâm đến tình trạng phát triển của từng chậu hoa, luôn ghi chép thay đổi cẩn thận.")],
  "抢救|qiǎngjiù": [
    usage("园丁及时抢救被暴雨打倒的花苗，保住了大部分。", "Yuándīng jíshí qiǎngjiù bèi bàoyǔ dǎ dǎo de huāmiáo, bǎozhù le dà bùfen.", "Người làm vườn kịp thời cứu những cây hoa non bị mưa lớn quật đổ và giữ được phần lớn."),
    usage("消防员赶到现场，抢救被困在房间里的老人。", "Xiāofángyuán gǎndào xiànchǎng, qiǎngjiù bèikùn zài fángjiān lǐ de lǎorén.", "Lính cứu hỏa đến hiện trường để cứu cụ già bị mắc kẹt trong phòng.")
  ],
  "砸|zá": [
    usage("冰雹砸坏了阳台上的花盆，泥土散了一地。", "Bīngbáo zá huài le yángtái shàng de huāpén, nítǔ sàn le yí dì.", "Mưa đá đập vỡ chậu hoa trên ban công, đất vương vãi khắp sàn."),
    usage("他不小心把玻璃瓶砸碎了，赶紧清理地上的碎片。", "Tā bù xiǎoxīn bǎ bōlipíng zá suì le, gǎnjǐn qīnglǐ dìshàng de suìpiàn.", "Anh vô ý đập vỡ chai thủy tinh nên vội dọn những mảnh vỡ trên đất.")
  ],
  "施肥|shīféi": [
    usage("春天给花施肥，可以帮助它长出新的枝叶。", "Chūntiān gěi huā shīféi, kěyǐ bāngzhù tā zhǎng chū xīn de zhīyè.", "Bón phân cho hoa vào mùa xuân có thể giúp cây mọc cành lá mới."),
    usage("施肥不能太多，否则会烧伤植物的根。", "Shīféi bù néng tài duō, fǒuzé huì shāoshāng zhíwù de gēn.", "Không được bón quá nhiều phân, nếu không rễ cây sẽ bị cháy.")
  ],
  "昙花|tánhuā": [
    usage("昙花通常在夜里开放，天亮前就会凋谢。", "Tánhuā tōngcháng zài yèli kāifàng, tiān liàng qián jiù huì diāoxiè.", "Hoa quỳnh thường nở vào ban đêm và tàn trước khi trời sáng."),
    usage("为了等昙花开，我和家人一直坐在阳台上聊天。", "Wèile děng tánhuā kāi, wǒ hé jiārén yìzhí zuò zài yángtái shàng liáotiān.", "Để chờ hoa quỳnh nở, tôi và gia đình ngồi trò chuyện ngoài ban công suốt.")
  ],
  "菊花|júhuā": [
    usage("秋天到了，公园里的菊花开得格外鲜艳。", "Qiūtiān dào le, gōngyuán lǐ de júhuā kāi de géwài xiānyàn.", "Mùa thu đến, hoa cúc trong công viên nở rực rỡ hơn hẳn."),
    usage("奶奶喜欢把几枝菊花插在客厅的花瓶里。", "Nǎinai xǐhuan bǎ jǐ zhī júhuā chā zài kètīng de huāpíng lǐ.", "Bà thích cắm vài cành hoa cúc vào bình trong phòng khách.")
  ],
  "悲（伤）|bēi (shāng)": [
    usage("听到花园被毁的消息，他感到十分悲伤。", "Tīngdào huāyuán bèi huǐ de xiāoxi, tā gǎndào shífēn bēishāng.", "Nghe tin khu vườn bị phá hủy, anh ấy cảm thấy vô cùng buồn bã."),
    usage("故事里那段悲伤的经历让大家沉默了很久。", "Gùshi lǐ nà duàn bēishāng de jīnglì ràng dàjiā chénmò le hěn jiǔ.", "Trải nghiệm đau buồn trong câu chuyện khiến mọi người im lặng rất lâu.")
  ],
  "传染|chuán rǎn": [usage("有些植物病害会通过昆虫传染给附近的花草。", "Yǒuxiē zhíwù bìnghài huì tōngguò kūnchóng chuánrǎn gěi fùjìn de huācǎo.", "Một số bệnh cây có thể lây sang hoa cỏ gần đó qua côn trùng.")],
  "代替|dài tì": [usage("没有剪刀时，可以用小刀代替，但要小心操作。", "Méiyǒu jiǎndāo shí, kěyǐ yòng xiǎodāo dàitì, dàn yào xiǎoxīn cāozuò.", "Khi không có kéo, có thể dùng dao nhỏ thay thế nhưng cần thao tác cẩn thận.")],
  "花生|huā shēng": [usage("她把花生种在花园的一角，秋天收获了不少。", "Tā bǎ huāshēng zhòng zài huāyuán de yì jiǎo, qiūtiān shōuhuò le bù shǎo.", "Cô trồng đậu phộng ở một góc vườn và thu hoạch được khá nhiều vào mùa thu.")],
  "软件|ruǎn jiàn": [usage("他用手机软件记录每天给花浇水的时间。", "Tā yòng shǒujī ruǎnjiàn jìlù měitiān gěi huā jiāo shuǐ de shíjiān.", "Anh dùng ứng dụng điện thoại ghi lại thời gian tưới hoa mỗi ngày.")],
  "手工|shǒu gōng": [usage("孩子们用手工纸和树枝做了一只小鸟。", "Háizimen yòng shǒugōngzhǐ hé shùzhī zuò le yì zhī xiǎoniǎo.", "Bọn trẻ dùng giấy thủ công và cành cây làm một chú chim nhỏ.")],
  "统一|tǒng yī": [usage("花园里的花盆大小不统一，看起来有些杂乱。", "Huāyuán lǐ de huāpén dàxiǎo bù tǒngyī, kàn qǐlái yǒuxiē záluàn.", "Chậu hoa trong vườn không đồng đều về kích cỡ nên trông hơi lộn xộn.")],
};


