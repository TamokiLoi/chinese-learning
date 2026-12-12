import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons7to8Examples: Record<number, Record<string, VocabularyExample[]>> = {
  7: {
    "伤脑筋|shāng nǎojīn": [
      usage("孩子不肯吃饭，真让妈妈伤脑筋。", "Háizi bù kěn chīfàn, zhēn ràng māma shāng nǎojīn.", "Đứa trẻ không chịu ăn khiến mẹ thật đau đầu."),
      usage("怎么安排这次旅行最省钱，大家想了半天还是很伤脑筋。", "Zěnme ānpái zhè cì lǚxíng zuì shěngqián, dàjiā xiǎng le bàn tiān háishi hěn shāng nǎojīn.", "Mọi người nghĩ mãi vẫn đau đầu không biết sắp xếp chuyến đi này thế nào cho tiết kiệm nhất."),
    ],
    "枯燥|kū zào": [
      usage("光看说明书太枯燥了，我更愿意跟着视频学。", "Guāng kàn shuōmíngshū tài kūzào le, wǒ gèng yuànyì gēnzhe shìpín xué.", "Chỉ đọc sách hướng dẫn thì khô khan quá, tôi thích học theo video hơn."),
      usage("他把枯燥的数字整理成图表，报告一下子好懂多了。", "Tā bǎ kūzào de shùzì zhěnglǐ chéng túbiǎo, bàogào yíxiàzi hǎo dǒng duō le.", "Anh ấy sắp xếp những con số khô khan thành biểu đồ nên báo cáo dễ hiểu hơn hẳn."),
    ],
    "擅长|shàncháng": [
      usage("我妹妹擅长画画，家里的贺卡都是她做的。", "Wǒ mèimei shàncháng huàhuà, jiālǐ de hèkǎ dōu shì tā zuò de.", "Em gái tôi giỏi vẽ, thiệp trong nhà đều do em làm."),
      usage("他不擅长当众说话，却很会写清楚的报告。", "Tā bú shàncháng dāngzhòng shuōhuà, què hěn huì xiě qīngchu de bàogào.", "Anh ấy không giỏi nói trước đám đông nhưng viết báo cáo rất rõ ràng."),
    ],
    "成本|chéng běn": [
      usage("换成节能灯以后，店里的电费成本低了不少。", "Huàn chéng jiénéngdēng yǐhòu, diàn lǐ de diànfèi chéngběn dī le bù shǎo.", "Sau khi đổi sang đèn tiết kiệm điện, chi phí tiền điện của cửa hàng giảm khá nhiều."),
      usage("这件衣服看起来简单，制作成本却不便宜。", "Zhè jiàn yīfu kàn qǐlai jiǎndān, zhìzuò chéngběn què bù piányi.", "Bộ quần áo này trông đơn giản nhưng chi phí sản xuất không rẻ."),
    ],
    "急躁|jí zào": [
      usage("开车时别太急躁，前面堵车，着急也没有用。", "Kāichē shí bié tài jízào, qiánmiàn dǔchē, zháojí yě méi yǒu yòng.", "Lái xe đừng quá nóng vội; phía trước tắc đường, sốt ruột cũng chẳng ích gì."),
      usage("他一遇到小问题就急躁，反而更难找到办法。", "Tā yí yùdào xiǎo wèntí jiù jízào, fǎn'ér gèng nán zhǎodào bànfǎ.", "Cứ gặp vấn đề nhỏ là anh ấy nóng nảy, thành ra càng khó tìm cách giải quyết."),
    ],
    "顾虑|gù lǜ": [
      usage("她对换工作的事还有顾虑，想先和家人商量。", "Tā duì huàn gōngzuò de shì hái yǒu gùlǜ, xiǎng xiān hé jiārén shāngliang.", "Cô ấy vẫn còn băn khoăn chuyện đổi việc, muốn bàn với gia đình trước."),
      usage("不用有太多顾虑，报名以后还可以修改时间。", "Bú yòng yǒu tài duō gùlǜ, bàomíng yǐhòu hái kěyǐ xiūgǎi shíjiān.", "Không cần lo ngại quá nhiều, đăng ký xong vẫn có thể đổi giờ."),
    ],
    "过度|guò dù": [
      usage("过度使用手机会影响眼睛和睡眠。", "Guòdù shǐyòng shǒujī huì yǐngxiǎng yǎnjing hé shuìmián.", "Dùng điện thoại quá mức sẽ ảnh hưởng đến mắt và giấc ngủ."),
      usage("这次训练不要过度，身体不舒服就先休息。", "Zhè cì xùnliàn bú yào guòdù, shēntǐ bù shūfu jiù xiān xiūxi.", "Buổi tập này đừng quá sức; thấy không khỏe thì nghỉ trước."),
    ],
    "终身|zhōngshēn": [
      usage("这次旅行让他终身难忘，后来他常常给孩子讲起。", "Zhè cì lǚxíng ràng tā zhōngshēn nánwàng, hòulái tā chángcháng gěi háizi jiǎngqǐ.", "Chuyến đi này khiến anh ấy nhớ suốt đời, sau đó anh thường kể cho con nghe."),
      usage("医生建议她终身注意饮食，不能再像以前那样熬夜。", "Yīshēng jiànyì tā zhōngshēn zhùyì yǐnshí, bù néng zài xiàng yǐqián nà yàng áoyè.", "Bác sĩ khuyên cô ấy suốt đời chú ý ăn uống, không thể thức khuya như trước nữa."),
    ],
    "悔恨|huǐ hèn": [
      usage("他为当年没有陪父亲看病而悔恨了很多年。", "Tā wèi dāngnián méiyǒu péi fùqin kànbìng ér huǐhèn le hěn duō nián.", "Anh ấy ân hận nhiều năm vì ngày trước không đưa cha đi khám."),
      usage("事情已经无法挽回，与其悔恨，不如想想以后怎么做。", "Shìqing yǐjīng wúfǎ wǎnhuí, yǔqí huǐhèn, bùrú xiǎngxiang yǐhòu zěnme zuò.", "Việc đã không thể cứu vãn; thay vì hối hận, hãy nghĩ xem sau này nên làm gì."),
    ],
    "类似|lèi sì": [
      usage("我以前也遇到过类似的问题，可以和你说说经验。", "Wǒ yǐqián yě yùdào guo lèisì de wèntí, kěyǐ hé nǐ shuōshuo jīngyàn.", "Trước đây tôi cũng từng gặp vấn đề tương tự, có thể chia sẻ kinh nghiệm với bạn."),
      usage("这两种药的名字类似，买的时候要仔细看清楚。", "Zhè liǎng zhǒng yào de míngzi lèisì, mǎi de shíhou yào zǐxì kàn qīngchu.", "Tên hai loại thuốc này giống nhau, lúc mua phải xem kỹ."),
    ],
    "巴结|bā jié": [
      usage("他总是巴结领导，却不愿意帮助身边的同事。", "Tā zǒngshì bājié lǐngdǎo, què bú yuànyì bāngzhù shēnbiān de tóngshì.", "Anh ta luôn xu nịnh lãnh đạo nhưng không muốn giúp đồng nghiệp bên cạnh."),
      usage("真正的朋友不会为了得到好处而巴结你。", "Zhēnzhèng de péngyou bú huì wèile dédào hǎochu ér bājié nǐ.", "Bạn bè thật sự sẽ không xu nịnh bạn để kiếm lợi."),
    ],
    "卑鄙|bēi bǐ": [
      usage("用谣言伤害对手是一种卑鄙的做法。", "Yòng yáoyán shānghài duìshǒu shì yì zhǒng bēibǐ de zuòfǎ.", "Dùng tin đồn để hại đối thủ là một hành động đê tiện."),
      usage("大家都批评他卑鄙，因为他把责任推给了别人。", "Dàjiā dōu pīpíng tā bēibǐ, yīnwèi tā bǎ zérèn tuī gěi le biérén.", "Mọi người đều chỉ trích anh ta đê tiện vì anh đổ trách nhiệm cho người khác."),
    ],
    "标题|biāo tí": [
      usage("这篇文章的标题很有意思，我忍不住打开看了。", "Zhè piān wénzhāng de biāotí hěn yǒu yìsi, wǒ rěn bú zhù dǎkāi kàn le.", "Tiêu đề bài viết này rất thú vị, tôi không nhịn được bèn mở ra xem."),
      usage("请给报告换一个准确的标题，让读者一看就明白内容。", "Qǐng gěi bàogào huàn yí ge zhǔnquè de biāotí, ràng dúzhě yí kàn jiù míngbai nèiróng.", "Hãy đổi cho báo cáo một tiêu đề chính xác để độc giả nhìn là hiểu nội dung."),
    ],
    "财政|cái zhèng": [
      usage("市政府公布了今年的财政计划，重点是改善交通。", "Shì zhèngfǔ gōngbù le jīnnián de cáizhèng jìhuà, zhòngdiǎn shì gǎishàn jiāotōng.", "Chính quyền thành phố công bố kế hoạch tài chính năm nay, trọng tâm là cải thiện giao thông."),
      usage("学校的财政情况不太好，所以图书馆暂时不买新电脑。", "Xuéxiào de cáizhèng qíngkuàng bú tài hǎo, suǒyǐ túshūguǎn zànshí bù mǎi xīn diànnǎo.", "Tình hình tài chính của trường không tốt lắm nên thư viện tạm thời không mua máy tính mới."),
    ],
    "潮流|cháo liú": [
      usage("这家小店的衣服跟着潮流变化，每个月都有新款。", "Zhè jiā xiǎodiàn de yīfu gēnzhe cháoliú biànhuà, měi ge yuè dōu yǒu xīn kuǎn.", "Quần áo ở cửa hàng nhỏ này thay đổi theo xu hướng, tháng nào cũng có mẫu mới."),
      usage("环保已经成为一种潮流，越来越多人自带水杯。", "Huánbǎo yǐjīng chéngwéi yì zhǒng cháoliú, yuèláiyuè duō rén zì dài shuǐbēi.", "Bảo vệ môi trường đã thành một xu hướng, ngày càng nhiều người tự mang cốc nước."),
    ],
    "出洋相|chū yáng xiàng": [
      usage("我第一次上台演讲忘了词，差点儿当众出洋相。", "Wǒ dì-yī cì shàngtái yǎnjiǎng wàng le cí, chàdiǎnr dāngzhòng chū yángxiàng.", "Lần đầu diễn thuyết trên sân khấu, tôi quên lời và suýt bẽ mặt trước mọi người."),
      usage("出门前检查一下材料，免得开会时出洋相。", "Chūmén qián jiǎnchá yíxià cáiliào, miǎnde kāihuì shí chū yángxiàng.", "Kiểm tra tài liệu trước khi ra ngoài để khỏi lúng túng trong cuộc họp."),
    ],
    "怠慢|dài màn": [
      usage("客人远道而来，我们准备了晚饭，不敢怠慢。", "Kèrén yuǎndào ér lái, wǒmen zhǔnbèi le wǎnfàn, bù gǎn dàimàn.", "Khách từ xa đến, chúng tôi chuẩn bị bữa tối, không dám tiếp đãi sơ sài."),
      usage("工作人员没有怠慢任何一位顾客，问题都及时处理了。", "Gōngzuò rényuán méiyǒu dàimàn rènhé yí wèi gùkè, wèntí dōu jíshí chǔlǐ le.", "Nhân viên không hề lơ là khách nào, mọi vấn đề đều được xử lý kịp thời."),
    ],
    "点缀|diǎn zhuì": [
      usage("几朵白云点缀着蓝色的天空，远处的山也看得很清楚。", "Jǐ duǒ báiyún diǎnzhuìzhe lánsè de tiānkōng, yuǎnchù de shān yě kàn de hěn qīngchu.", "Vài đám mây trắng điểm xuyết bầu trời xanh, núi phía xa cũng hiện rõ."),
      usage("她用几枝鲜花点缀客厅，房间马上亮起来了。", "Tā yòng jǐ zhī xiānhuā diǎnzhuì kètīng, fángjiān mǎshàng liàng qǐlai le.", "Cô ấy dùng vài cành hoa tươi trang trí phòng khách, căn phòng sáng bừng lên."),
    ],
    "队伍|duì wǔ": [
      usage("参观博物馆的队伍排到了街角，大家耐心地等着。", "Cānguān bówùguǎn de duìwu pái dào le jiējiǎo, dàjiā nàixīn de děngzhe.", "Đoàn người tham quan bảo tàng xếp hàng đến góc phố, mọi người kiên nhẫn chờ."),
      usage("新队伍刚成立，成员们还需要时间互相熟悉。", "Xīn duìwu gāng chénglì, chéngyuánmen hái xūyào shíjiān hùxiāng shúxī.", "Đội ngũ mới vừa thành lập, các thành viên còn cần thời gian làm quen."),
    ],
    "范畴|fàn chóu": [
      usage("这件事属于个人选择的范畴，公司不会替你决定。", "Zhè jiàn shì shǔyú gèrén xuǎnzé de fànchóu, gōngsī bú huì tì nǐ juédìng.", "Việc này thuộc phạm vi lựa chọn cá nhân, công ty sẽ không quyết định thay bạn."),
      usage("健康问题不只是医学范畴，也和生活习惯有关。", "Jiànkāng wèntí bù zhǐ shì yīxué fànchóu, yě hé shēnghuó xíguàn yǒuguān.", "Vấn đề sức khỏe không chỉ thuộc lĩnh vực y học mà còn liên quan đến thói quen sống."),
    ],
    "丰盛|fēng shèng": [
      usage("奶奶准备了一桌丰盛的晚餐，欢迎远道来的亲戚。", "Nǎinai zhǔnbèi le yì zhuō fēngshèng de wǎncān, huānyíng yuǎndào lái de qīnqi.", "Bà chuẩn bị bàn tối thịnh soạn để đón người thân từ xa đến."),
      usage("虽然只是家庭聚会，桌上的菜还是很丰盛。", "Suīrán zhǐ shì jiātíng jùhuì, zhuō shàng de cài háishi hěn fēngshèng.", "Dù chỉ là buổi họp mặt gia đình, món ăn trên bàn vẫn rất thịnh soạn."),
    ],
    "岗位|gǎng wèi": [
      usage("她刚来到新的岗位，先花了一周熟悉工作流程。", "Tā gāng láidào xīn de gǎngwèi, xiān huā le yì zhōu shúxī gōngzuò liúchéng.", "Cô ấy vừa đến vị trí mới, dành một tuần đầu làm quen quy trình công việc."),
      usage("每个人都认真做好自己的岗位工作，活动才能顺利完成。", "Měi ge rén dōu rènzhēn zuò hǎo zìjǐ de gǎngwèi gōngzuò, huódòng cái néng shùnlì wánchéng.", "Mỗi người làm tốt công việc ở vị trí của mình thì hoạt động mới hoàn thành suôn sẻ."),
    ],
    "公证|gōng zhèng": [
      usage("签完合同以后，他们到公证处办理了公证。", "Qiān wán hétong yǐhòu, tāmen dào gōngzhèngchù bànlǐ le gōngzhèng.", "Ký hợp đồng xong, họ đến văn phòng công chứng làm thủ tục công chứng."),
      usage("这份遗嘱需要经过公证，才能作为正式文件使用。", "Zhè fèn yízhǔ xūyào jīngguò gōngzhèng, cái néng zuòwéi zhèngshì wénjiàn shǐyòng.", "Di chúc này cần được công chứng mới có thể dùng làm văn bản chính thức."),
    ],
    "规划|guī huà": [
      usage("城市正在规划新的地铁线，附近居民都很关心。", "Chéngshì zhèngzài guīhuà xīn de dìtiěxiàn, fùjìn jūmín dōu hěn guānxīn.", "Thành phố đang quy hoạch tuyến tàu điện ngầm mới, cư dân quanh đó đều quan tâm."),
      usage("他提前规划每周的时间，工作和休息都安排得很好。", "Tā tíqián guīhuà měi zhōu de shíjiān, gōngzuò hé xiūxi dōu ānpái de hěn hǎo.", "Anh ấy lên kế hoạch thời gian mỗi tuần từ trước, sắp xếp tốt cả công việc lẫn nghỉ ngơi."),
    ],
    "过奖|guò jiǎng": [
      usage("你过奖了，我只是把该做的工作做好而已。", "Nǐ guòjiǎng le, wǒ zhǐshì bǎ gāi zuò de gōngzuò zuò hǎo éryǐ.", "Bạn quá khen rồi, tôi chỉ làm tốt công việc cần làm thôi."),
      usage("听到老师夸奖她，她笑着说：“您过奖了。”", "Tīngdào lǎoshī kuājiǎng tā, tā xiàozhe shuō: “Nín guòjiǎng le.”", "Nghe giáo viên khen, cô ấy mỉm cười nói: “Thầy quá khen rồi.”"),
    ],
    "胡乱|hú luàn": [
      usage("别胡乱猜测，先把事情的经过问清楚。", "Bié húluàn cāicè, xiān bǎ shìqing de jīngguò wèn qīngchu.", "Đừng đoán bừa, hãy hỏi rõ sự việc trước."),
      usage("他没有看说明书就胡乱操作，机器很快出了问题。", "Tā méiyǒu kàn shuōmíngshū jiù húluàn cāozuò, jīqì hěn kuài chū le wèntí.", "Anh ấy không đọc hướng dẫn mà thao tác bừa, máy nhanh chóng gặp trục trặc."),
    ],
    "机关|jī guān": [
      usage("办理手续以前，先去政府机关问清楚需要哪些材料。", "Bànlǐ shǒuxù yǐqián, xiān qù zhèngfǔ jīguān wèn qīngchu xūyào nǎxiē cáiliào.", "Trước khi làm thủ tục, hãy đến cơ quan chính phủ hỏi rõ cần giấy tờ gì."),
      usage("这个机关负责检查食品安全，不管理学校的事情。", "Zhège jīguān fùzé jiǎnchá shípǐn ānquán, bù guǎnlǐ xuéxiào de shìqing.", "Cơ quan này phụ trách kiểm tra an toàn thực phẩm, không quản lý việc trường học."),
    ],
    "坚定|jiān dìng": [
      usage("她坚定地拒绝了不合理的要求，维护了自己的原则。", "Tā jiāndìng de jùjué le bù hélǐ de yāoqiú, wéihù le zìjǐ de yuánzé.", "Cô ấy kiên quyết từ chối yêu cầu vô lý và giữ vững nguyên tắc của mình."),
      usage("听完医生的解释以后，他坚定了接受治疗的决心。", "Tīng wán yīshēng de jiěshì yǐhòu, tā jiāndìng le jiēshòu zhìliáo de juéxīn.", "Nghe bác sĩ giải thích xong, anh ấy càng quyết tâm điều trị."),
    ],
    "搅拌|jiǎo bàn": [
      usage("把鸡蛋和面粉放在一起搅拌，再慢慢加牛奶。", "Bǎ jīdàn hé miànfěn fàng zài yìqǐ jiǎobàn, zài mànmàn jiā niúnǎi.", "Trộn trứng và bột mì với nhau rồi từ từ thêm sữa."),
      usage("咖啡加好糖以后搅拌几下，喝起来就不会太苦。", "Kāfēi jiā hǎo táng yǐhòu jiǎobàn jǐ xià, hē qǐlai jiù bú huì tài kǔ.", "Cho đường vào cà phê rồi khuấy vài cái thì uống sẽ không quá đắng."),
    ],
    "井|jǐng": [
      usage("村口那口井已经不用了，大家现在都喝自来水。", "Cūnkǒu nà kǒu jǐng yǐjīng bú yòng le, dàjiā xiànzài dōu hē zìláishuǐ.", "Cái giếng ở đầu làng không còn dùng nữa, giờ mọi người đều uống nước máy."),
      usage("这口井很深，小时候我们常在旁边听水声。", "Zhè kǒu jǐng hěn shēn, xiǎoshíhou wǒmen cháng zài pángbiān tīng shuǐshēng.", "Cái giếng này rất sâu, hồi nhỏ chúng tôi thường nghe tiếng nước bên cạnh."),
    ],
    "开支|kāi zhī": [
      usage("搬到离公司近的地方以后，我们每月的交通开支少了。", "Bān dào lí gōngsī jìn de dìfang yǐhòu, wǒmen měi yuè de jiāotōng kāizhī shǎo le.", "Sau khi chuyển đến gần công ty, chi phí đi lại hàng tháng của chúng tôi giảm."),
      usage("他把家庭开支记在本子上，月底再一起核对。", "Tā bǎ jiātíng kāizhī jì zài běnzi shàng, yuèdǐ zài yìqǐ héduì.", "Anh ấy ghi chi tiêu gia đình vào sổ rồi cuối tháng cùng đối chiếu."),
    ],
    "旷课|kuàng kè": [
      usage("他因为旷课太多，老师请家长来学校谈话。", "Tā yīnwèi kuàngkè tài duō, lǎoshī qǐng jiāzhǎng lái xuéxiào tánhuà.", "Vì trốn học quá nhiều, giáo viên mời phụ huynh đến trường trao đổi."),
      usage("身体不舒服就请假，不要随便旷课。", "Shēntǐ bù shūfu jiù qǐngjià, bú yào suíbiàn kuàngkè.", "Không khỏe thì xin nghỉ, đừng tùy tiện trốn học."),
    ],
    "良心|liángxīn": [
      usage("他明明知道商品有问题，却违背良心，没有告诉顾客。", "Tā míngmíng zhīdào shāngpǐn yǒu wèntí, què wéibèi liángxīn, méiyǒu gàosu gùkè.", "Anh ấy biết rõ hàng có vấn đề nhưng trái với lương tâm, không báo cho khách."),
      usage("做生意要对得起自己的良心，不能故意卖坏东西。", "Zuò shēngyi yào duì de qǐ zìjǐ de liángxīn, bù néng gùyì mài huài dōngxi.", "Làm ăn phải xứng với lương tâm mình, không thể cố ý bán đồ hỏng."),
    ],
    "迈|mài": [
      usage("他迈进教室时，大家已经开始上课了。", "Tā mài jìn jiàoshì shí, dàjiā yǐjīng kāishǐ shàngkè le.", "Khi anh ấy bước vào lớp, mọi người đã bắt đầu học."),
      usage("迈出第一步以后，她就不再害怕独自旅行了。", "Mài chū dì-yī bù yǐhòu, tā jiù bú zài hàipà dúzì lǚxíng le.", "Sau khi bước bước đầu tiên, cô ấy không còn sợ đi du lịch một mình nữa."),
    ],
    "名誉|míngyù": [
      usage("他不愿意为了赚钱损害公司的名誉。", "Tā bú yuànyì wèile zhuànqián sǔnhài gōngsī de míngyù.", "Anh ấy không muốn làm tổn hại danh tiếng công ty để kiếm tiền."),
      usage("这位医生医术好、态度认真，在当地享有很高的名誉。", "Zhè wèi yīshēng yīshù hǎo, tàidu rènzhēn, zài dāngdì xiǎngyǒu hěn gāo de míngyù.", "Vị bác sĩ này giỏi chuyên môn, tận tâm và có danh tiếng cao tại địa phương."),
    ],
    "泡沫|pàomò": [
      usage("孩子把洗手液搓出许多泡沫，玩得很开心。", "Háizi bǎ xǐshǒuyè cuō chū xǔduō pàomò, wán de hěn kāixīn.", "Đứa trẻ xoa nước rửa tay tạo ra nhiều bọt, chơi rất vui."),
      usage("咖啡上的泡沫很细，闻起来有淡淡的香味。", "Kāfēi shàng de pàomò hěn xì, wén qǐlai yǒu dàndàn de xiāngwèi.", "Lớp bọt trên cà phê rất mịn, thoang thoảng mùi thơm."),
    ],
    "旗袍|qípáo": [
      usage("奶奶年轻时穿过一件蓝色旗袍，照片保存得很好。", "Nǎinai niánqīng shí chuān guo yí jiàn lánsè qípáo, zhàopiàn bǎocún de hěn hǎo.", "Hồi trẻ bà từng mặc một chiếc sườn xám xanh, bức ảnh vẫn được giữ rất tốt."),
      usage("她参加晚会时穿着旗袍，显得优雅又大方。", "Tā cānjiā wǎnhuì shí chuānzhe qípáo, xiǎnde yōuyǎ yòu dàfang.", "Cô ấy mặc sườn xám dự buổi tiệc, trông thanh lịch và đoan trang."),
    ],
    "亲身|qīnshēn": [
      usage("只有亲身经历过那场比赛，才知道准备起来有多辛苦。", "Zhǐyǒu qīnshēn jīnglì guo nà chǎng bǐsài, cái zhīdào zhǔnbèi qǐlai yǒu duō xīnkǔ.", "Chỉ khi trực tiếp trải qua cuộc thi ấy mới biết chuẩn bị vất vả đến thế nào."),
      usage("这次亲身体验让我明白，照顾老人需要很多耐心。", "Zhè cì qīnshēn tǐyàn ràng wǒ míngbai, zhàogù lǎorén xūyào hěn duō nàixīn.", "Trải nghiệm trực tiếp lần này giúp tôi hiểu chăm sóc người già cần nhiều kiên nhẫn."),
    ],
    "让步|ràngbù": [
      usage("谈合同的时候，双方都愿意让步，最后很快达成了协议。", "Tán hétong de shíhou, shuāngfāng dōu yuànyì ràngbù, zuìhòu hěn kuài dáchéng le xiéyì.", "Khi thương lượng hợp đồng, hai bên đều sẵn lòng nhượng bộ nên nhanh chóng đạt thỏa thuận."),
      usage("如果每个人都不肯让步，小问题也会变成争吵。", "Rúguǒ měi ge rén dōu bù kěn ràngbù, xiǎo wèntí yě huì biàn chéng zhēngchǎo.", "Nếu ai cũng không chịu nhường, chuyện nhỏ cũng thành cãi vã."),
    ],
    "上游|shàngyóu": [
      usage("这座村子在河的上游，水很清，游客也不多。", "Zhè zuò cūnzi zài hé de shàngyóu, shuǐ hěn qīng, yóukè yě bù duō.", "Ngôi làng này ở thượng nguồn con sông, nước trong và khách du lịch cũng ít."),
      usage("公司想进入行业上游，就必须提高产品质量。", "Gōngsī xiǎng jìnrù hángyè shàngyóu, jiù bìxū tígāo chǎnpǐn zhìliàng.", "Công ty muốn vươn lên nhóm dẫn đầu ngành thì phải nâng cao chất lượng sản phẩm."),
    ],
    "施加|shījiā": [
      usage("父母不应该给孩子施加太多压力，要听听他们的想法。", "Fùmǔ bù yīnggāi gěi háizi shījiā tài duō yālì, yào tīngting tāmen de xiǎngfǎ.", "Cha mẹ không nên gây quá nhiều áp lực cho con mà cần lắng nghe suy nghĩ của chúng."),
      usage("新规定对小商店施加了额外的成本负担。", "Xīn guīdìng duì xiǎo shāngdiàn shījiā le éwài de chéngběn fùdān.", "Quy định mới đặt thêm gánh nặng chi phí lên các cửa hàng nhỏ."),
    ],
    "授予|shòuyǔ": [
      usage("学校授予她优秀毕业生的称号，表扬她多年的努力。", "Xuéxiào shòuyǔ tā yōuxiù bìyèshēng de chēnghào, biǎoyáng tā duō nián de nǔlì.", "Trường trao danh hiệu sinh viên tốt nghiệp xuất sắc để ghi nhận nỗ lực nhiều năm của cô."),
      usage("市政府决定授予这位医生一枚荣誉奖章。", "Shì zhèngfǔ juédìng shòuyǔ zhè wèi yīshēng yì méi róngyù jiǎngzhāng.", "Chính quyền thành phố quyết định trao tặng vị bác sĩ này một huân chương danh dự."),
    ],
    "隧道|suìdào": [
      usage("火车通过隧道时，车厢里一下子暗了下来。", "Huǒchē tōngguò suìdào shí, chēxiāng lǐ yíxiàzi àn le xiàlai.", "Khi tàu đi qua đường hầm, toa xe lập tức tối đi."),
      usage("这条隧道正在维修，司机需要绕路去机场。", "Zhè tiáo suìdào zhèngzài wéixiū, sījī xūyào ràolù qù jīchǎng.", "Đường hầm này đang sửa chữa, tài xế phải đi đường vòng ra sân bay."),
    ],
    "条款|tiáokuǎn": [
      usage("签字以前，请把合同里的每一条款都读清楚。", "Qiānzì yǐqián, qǐng bǎ hétong lǐ de měi yì tiáokuǎn dōu dú qīngchu.", "Trước khi ký, hãy đọc rõ từng điều khoản trong hợp đồng."),
      usage("双方谈了很久，终于同意修改付款条款。", "Shuāngfāng tán le hěn jiǔ, zhōngyú tóngyì xiūgǎi fùkuǎn tiáokuǎn.", "Hai bên thương lượng lâu rồi cuối cùng đồng ý sửa điều khoản thanh toán."),
    ],
    "外界|wàijiè": [
      usage("消息公布以后，外界对这项决定有很多不同的看法。", "Xiāoxi gōngbù yǐhòu, wàijiè duì zhè xiàng juédìng yǒu hěn duō bù tóng de kànfǎ.", "Sau khi tin được công bố, bên ngoài có nhiều ý kiến khác nhau về quyết định này."),
      usage("他暂时不接受外界采访，想先把工作完成。", "Tā zànshí bù jiēshòu wàijiè cǎifǎng, xiǎng xiān bǎ gōngzuò wánchéng.", "Anh ấy tạm thời không nhận phỏng vấn bên ngoài, muốn hoàn tất công việc trước."),
    ],
    "无可奈何|wúkě nàihé": [
      usage("火车已经开走了，我们无可奈何，只能等下一班。", "Huǒchē yǐjīng kāi zǒu le, wǒmen wúkě nàihé, zhǐ néng děng xià yì bān.", "Tàu đã chạy mất, chúng tôi đành chịu, chỉ có thể đợi chuyến sau."),
      usage("看着雨越下越大，他无可奈何地取消了野餐。", "Kànzhe yǔ yuè xià yuè dà, tā wúkě nàihé de qǔxiāo le yěcān.", "Thấy mưa càng lúc càng to, anh ấy bất đắc dĩ hủy buổi dã ngoại."),
    ],
    "现成|xiànchéng": [
      usage("冰箱里有现成的米饭，热一下就能吃。", "Bīngxiāng lǐ yǒu xiànchéng de mǐfàn, rè yíxià jiù néng chī.", "Trong tủ lạnh có cơm nấu sẵn, hâm nóng là ăn được."),
      usage("我们没有时间做蛋糕，就买了一个现成的。", "Wǒmen méiyǒu shíjiān zuò dàngāo, jiù mǎi le yí ge xiànchéng de.", "Chúng tôi không có thời gian làm bánh nên mua một cái làm sẵn."),
    ],
    "新颖|xīnyǐng": [
      usage("她提出了一个新颖的办法，大家都想试试看。", "Tā tíchū le yí ge xīnyǐng de bànfǎ, dàjiā dōu xiǎng shìshi kàn.", "Cô ấy đề xuất một cách làm mới lạ, mọi người đều muốn thử."),
      usage("这家店的设计很新颖，门口像一本打开的书。", "Zhè jiā diàn de shèjì hěn xīnyǐng, ménkǒu xiàng yì běn dǎkāi de shū.", "Thiết kế cửa hàng này rất mới lạ, cửa vào trông như quyển sách đang mở."),
    ],
    "血压|xuèyā": [
      usage("奶奶每天早上量血压，把结果记在日历上。", "Nǎinai měitiān zǎoshang liáng xuèyā, bǎ jiéguǒ jì zài rìlì shàng.", "Sáng nào bà cũng đo huyết áp và ghi kết quả vào lịch."),
      usage("医生说他的血压有点儿高，需要少吃盐、多走路。", "Yīshēng shuō tā de xuèyā yǒudiǎnr gāo, xūyào shǎo chī yán, duō zǒulù.", "Bác sĩ nói huyết áp anh ấy hơi cao, cần ăn ít muối và đi bộ nhiều hơn."),
    ],
    "野蛮|yěmán": [
      usage("野蛮施工破坏了附近的树木，居民要求马上停止。", "Yěmán shīgōng pòhuài le fùjìn de shùmù, jūmín yāoqiú mǎshàng tíngzhǐ.", "Việc thi công thô bạo làm hư cây cối gần đó, cư dân yêu cầu dừng ngay."),
      usage("他不接受野蛮的竞争方式，坚持公平做生意。", "Tā bù jiēshòu yěmán de jìngzhēng fāngshì, jiānchí gōngpíng zuò shēngyi.", "Anh ấy không chấp nhận cách cạnh tranh thô bạo, kiên trì kinh doanh công bằng."),
    ],
    "英勇|yīngyǒng": [
      usage("消防员英勇地冲进大楼，把被困的人救了出来。", "Xiāofángyuán yīngyǒng de chōng jìn dàlóu, bǎ bèikùn de rén jiù le chūlai.", "Lính cứu hỏa dũng cảm lao vào tòa nhà và cứu những người mắc kẹt ra ngoài."),
      usage("大家记住了她英勇救人的故事，也向她表示感谢。", "Dàjiā jìzhù le tā yīngyǒng jiùrén de gùshi, yě xiàng tā biǎoshì gǎnxiè.", "Mọi người nhớ câu chuyện cô dũng cảm cứu người và bày tỏ lòng biết ơn."),
    ],
    "源泉|yuánquán": [
      usage("家人的支持是我继续努力的源泉。", "Jiārén de zhīchí shì wǒ jìxù nǔlì de yuánquán.", "Sự ủng hộ của gia đình là nguồn động lực để tôi tiếp tục cố gắng."),
      usage("清洁的水是这座城市重要的生命源泉。", "Qīngjié de shuǐ shì zhè zuò chéngshì zhòngyào de shēngmìng yuánquán.", "Nước sạch là nguồn sống quan trọng của thành phố này."),
    ],
    "瞻仰|zhānyǎng": [
      usage("清明节那天，许多人到纪念馆瞻仰烈士的照片。", "Qīngmíngjié nà tiān, xǔduō rén dào jìniànguǎn zhānyǎng lièshì de zhàopiàn.", "Ngày Thanh Minh, nhiều người đến nhà tưởng niệm chiêm ngưỡng ảnh các liệt sĩ."),
      usage("游客走进纪念堂，安静地瞻仰伟人的雕像。", "Yóukè zǒu jìn jìniàntáng, ānjìng de zhānyǎng wěirén de diāoxiàng.", "Du khách bước vào nhà tưởng niệm và lặng lẽ chiêm ngưỡng tượng vĩ nhân."),
    ],
    "争气|zhēngqì": [
      usage("女儿努力学习，希望考上好大学给家里争气。", "Nǚ'ér nǔlì xuéxí, xīwàng kǎo shàng hǎo dàxué gěi jiā lǐ zhēngqì.", "Con gái chăm chỉ học, mong thi đỗ đại học tốt để làm gia đình nở mày nở mặt."),
      usage("他这次比赛很争气，拿到了全队最好的成绩。", "Tā zhè cì bǐsài hěn zhēngqì, ná dào le quán duì zuì hǎo de chéngjì.", "Lần thi này anh ấy đã làm vẻ vang đội nhà, đạt thành tích tốt nhất cả đội."),
    ],
    "忠诚|zhōngchéng": [
      usage("这只狗对主人非常忠诚，每天都在门口等他回家。", "Zhè zhī gǒu duì zhǔrén fēicháng zhōngchéng, měitiān dōu zài ménkǒu děng tā huí jiā.", "Chú chó này rất trung thành với chủ, ngày nào cũng đợi chủ về ở cửa."),
      usage("他忠诚地为这家公司服务很多年，大家都信任他。", "Tā zhōngchéng de wèi zhè jiā gōngsī fúwù hěn duō nián, dàjiā dōu xìnrèn tā.", "Anh ấy tận tụy phục vụ công ty nhiều năm nên mọi người đều tin tưởng."),
    ],
    "转达|zhuǎndá": [
      usage("请你把会议改期的消息转达给其他同事。", "Qǐng nǐ bǎ huìyì gǎiqī de xiāoxi zhuǎndá gěi qítā tóngshì.", "Hãy chuyển lời cho các đồng nghiệp khác rằng cuộc họp đổi ngày."),
      usage("我会把你的感谢转达给帮忙的医生。", "Wǒ huì bǎ nǐ de gǎnxiè zhuǎndá gěi bāngmáng de yīshēng.", "Tôi sẽ chuyển lời cảm ơn của bạn đến bác sĩ đã giúp đỡ."),
    ],
    "钻石|zuànshí": [
      usage("这枚钻石很小，却是奶奶结婚时收到的礼物。", "Zhè méi zuànshí hěn xiǎo, què shì nǎinai jiéhūn shí shōudào de lǐwù.", "Viên kim cương này nhỏ nhưng là món quà bà nhận được khi kết hôn."),
      usage("珠宝店把钻石放在玻璃柜里，灯光下特别亮。", "Zhūbǎodiàn bǎ zuànshí fàng zài bōliguì lǐ, dēngguāng xià tèbié liàng.", "Tiệm trang sức đặt kim cương trong tủ kính, dưới ánh đèn trông rất sáng."),
    ],
  },
  8: {
    "婴儿|yīng'ér": [
      usage("婴儿刚睡着，爸爸轻轻地关上了房门。", "Yīng'ér gāng shuìzháo, bàba qīngqīng de guān shàng le fángmén.", "Em bé vừa ngủ, bố nhẹ nhàng đóng cửa phòng."),
      usage("这家医院为婴儿准备了安静、温暖的房间。", "Zhè jiā yīyuàn wèi yīng'ér zhǔnbèi le ānjìng, wēnnuǎn de fángjiān.", "Bệnh viện này chuẩn bị phòng yên tĩnh, ấm áp cho trẻ sơ sinh."),
    ],
    "翻天覆地|fān tiān fù dì": [
      usage("搬到大城市以后，他的生活发生了翻天覆地的变化。", "Bān dào dà chéngshì yǐhòu, tā de shēnghuó fāshēng le fāntiānfùdì de biànhuà.", "Sau khi chuyển đến thành phố lớn, cuộc sống của anh ấy thay đổi sâu sắc."),
      usage("新技术给农业带来了翻天覆地的改变，收成也提高了。", "Xīn jìshù gěi nóngyè dàilái le fāntiānfùdì de gǎibiàn, shōuchéng yě tígāo le.", "Công nghệ mới đem lại thay đổi to lớn cho nông nghiệp và mùa màng cũng tăng."),
    ],
    "酒窝|jiǔ wō": [
      usage("她一笑，脸上的酒窝就显出来了。", "Tā yí xiào, liǎn shàng de jiǔwō jiù xiǎn chūlai le.", "Cô ấy vừa cười là lúm đồng tiền trên mặt hiện ra."),
      usage("孩子的酒窝很可爱，大家都喜欢逗他笑。", "Háizi de jiǔwō hěn kě'ài, dàjiā dōu xǐhuan dòu tā xiào.", "Lúm đồng tiền của đứa trẻ rất đáng yêu, ai cũng thích chọc bé cười."),
    ],
    "蹦|bèng": [
      usage("小兔子从草丛里蹦出来，把孩子吓了一跳。", "Xiǎo tùzi cóng cǎocóng lǐ bèng chūlai, bǎ háizi xià le yí tiào.", "Chú thỏ nhỏ nhảy bật ra khỏi bụi cỏ khiến đứa trẻ giật mình."),
      usage("听到自己得奖的消息，她高兴得蹦了起来。", "Tīngdào zìjǐ déjiǎng de xiāoxi, tā gāoxìng de bèng le qǐlai.", "Nghe tin mình đoạt giải, cô ấy vui đến mức nhảy cẫng lên."),
    ],
    "跌|diē": [
      usage("他在湿滑的台阶上跌了一跤，膝盖擦破了。", "Tā zài shīhuá de táijiē shàng diē le yì jiāo, xīgài cā pò le.", "Anh ấy trượt ngã trên bậc thềm ướt, đầu gối bị trầy."),
      usage("股价昨天跌了不少，今天又慢慢涨回来了。", "Gǔjià zuótiān diē le bù shǎo, jīntiān yòu mànmàn zhǎng huílai le.", "Giá cổ phiếu hôm qua giảm khá nhiều, hôm nay lại từ từ tăng lại."),
    ],
    "疤|bā": [
      usage("他小时候摔伤的疤还留在左边眉毛上。", "Tā xiǎoshíhou shuāishāng de bā hái liú zài zuǒbian méimao shàng.", "Vết sẹo do ngã hồi nhỏ vẫn còn trên lông mày trái của anh ấy."),
      usage("伤口好了以后只留下一个小疤，不会影响走路。", "Shāngkǒu hǎo le yǐhòu zhǐ liúxià yí ge xiǎo bā, bú huì yǐngxiǎng zǒulù.", "Vết thương lành chỉ để lại sẹo nhỏ, không ảnh hưởng việc đi lại."),
    ],
    "掩盖|yǎngài": [
      usage("再多的解释也掩盖不了他迟到的事实。", "Zài duō de jiěshì yě yǎngài bù liǎo tā chídào de shìshí.", "Dù giải thích nhiều đến đâu cũng không che giấu được sự thật anh ấy đến muộn."),
      usage("云层掩盖了太阳，山谷一下子暗了下来。", "Yúncéng yǎngài le tàiyáng, shāngǔ yíxiàzi àn le xiàlai.", "Mây che khuất mặt trời, thung lũng lập tức tối đi."),
    ],
    "大脑|dà nǎo": [
      usage("睡眠不足会影响大脑的注意力和记忆力。", "Shuìmián bù zú huì yǐngxiǎng dànǎo de zhùyìlì hé jìyìlì.", "Thiếu ngủ sẽ ảnh hưởng đến sự tập trung và trí nhớ của não bộ."),
      usage("运动以后，大脑也需要时间休息，别一直看屏幕。", "Yùndòng yǐhòu, dànǎo yě xūyào shíjiān xiūxi, bié yìzhí kàn píngmù.", "Sau khi vận động, não cũng cần thời gian nghỉ ngơi, đừng nhìn màn hình liên tục."),
    ],
    "确信|quèxìn": [
      usage("我确信他没有故意迟到，路上确实出了事故。", "Wǒ quèxìn tā méiyǒu gùyì chídào, lùshang quèshí chū le shìgù.", "Tôi tin chắc anh ấy không cố ý đến muộn, trên đường quả thật đã xảy ra tai nạn."),
      usage("听完两位医生的意见以后，她确信手术是最好的选择。", "Tīng wán liǎng wèi yīshēng de yìjiàn yǐhòu, tā quèxìn shǒushù shì zuì hǎo de xuǎnzé.", "Nghe ý kiến của hai bác sĩ, cô ấy tin chắc phẫu thuật là lựa chọn tốt nhất."),
    ],
    "比喻|bǐ yù": [
      usage("老师把时间比喻成流水，提醒我们要珍惜每一天。", "Lǎoshī bǎ shíjiān bǐyù chéng liúshuǐ, tíxǐng wǒmen yào zhēnxī měi yì tiān.", "Giáo viên ví thời gian như dòng nước để nhắc chúng tôi trân trọng mỗi ngày."),
      usage("这个比喻很形象，大家一下子就明白了他的意思。", "Zhège bǐyù hěn xíngxiàng, dàjiā yíxiàzi jiù míngbai le tā de yìsi.", "Cách ví von này rất sinh động, mọi người lập tức hiểu ý anh ấy."),
    ],
    "呈现|chéng xiàn": [
      usage("雨停以后，天空呈现出淡淡的粉红色。", "Yǔ tíng yǐhòu, tiānkōng chéngxiàn chū dàndàn de fěnhóngsè.", "Mưa tạnh, bầu trời hiện lên màu hồng nhạt."),
      usage("调查结果呈现出明显的变化，年轻人更喜欢网上购物。", "Diàochá jiéguǒ chéngxiàn chū míngxiǎn de biànhuà, niánqīngrén gèng xǐhuan wǎngshàng gòuwù.", "Kết quả khảo sát cho thấy thay đổi rõ rệt: người trẻ thích mua sắm trực tuyến hơn."),
    ],
    "固有|gù yǒu": [
      usage("每种语言都有固有的表达习惯，不能只按汉字翻译。", "Měi zhǒng yǔyán dōu yǒu gùyǒu de biǎodá xíguàn, bù néng zhǐ àn Hànzì fānyì.", "Mỗi ngôn ngữ đều có thói quen diễn đạt vốn có, không thể chỉ dịch theo chữ Hán."),
      usage("这是他固有的性格特点，短时间内很难改变。", "Zhè shì tā gùyǒu de xìnggé tèdiǎn, duǎn shíjiān nèi hěn nán gǎibiàn.", "Đây là nét tính cách vốn có của anh ấy, khó thay đổi trong thời gian ngắn."),
    ],
    "阐述|chǎn shù": [
      usage("她用几个例子阐述了为什么要保护河流。", "Tā yòng jǐ ge lìzi chǎnshù le wèishénme yào bǎohù héliú.", "Cô ấy dùng vài ví dụ trình bày lý do cần bảo vệ sông ngòi."),
      usage("报告详细阐述了新计划的目标和实施办法。", "Bàogào xiángxì chǎnshù le xīn jìhuà de mùbiāo hé shíshī bànfǎ.", "Báo cáo trình bày chi tiết mục tiêu và cách thực hiện kế hoạch mới."),
    ],
    "陈述|chén shù": [
      usage("请你先陈述事情经过，再回答大家的问题。", "Qǐng nǐ xiān chénshù shìqing jīngguò, zài huídá dàjiā de wèntí.", "Mời bạn trình bày diễn biến sự việc trước rồi trả lời câu hỏi của mọi người."),
      usage("他在会上清楚地陈述了自己的理由。", "Tā zài huì shàng qīngchu de chénshù le zìjǐ de lǐyóu.", "Anh ấy trình bày rõ ràng lý do của mình trong cuộc họp."),
    ],
    "把关|bǎ guān": [
      usage("编辑会为每篇文章把关，检查事实和用词。", "Biānjí huì wèi měi piān wénzhāng bǎguān, jiǎnchá shìshí hé yòngcí.", "Biên tập viên kiểm duyệt từng bài, kiểm tra sự thật và cách dùng từ."),
      usage("质量部门严格把关，不合格的产品不能出厂。", "Zhìliàng bùmén yángé bǎguān, bù hégé de chǎnpǐn bù néng chūchǎng.", "Bộ phận chất lượng kiểm tra nghiêm ngặt, sản phẩm không đạt không được xuất xưởng."),
    ],
    "悲惨|bēi cǎn": [
      usage("新闻讲述了一个悲惨的故事，听完以后大家都很难过。", "Xīnwén jiǎngshù le yí ge bēicǎn de gùshi, tīng wán yǐhòu dàjiā dōu hěn nánguò.", "Bản tin kể một câu chuyện bi thảm, nghe xong ai cũng buồn."),
      usage("战争给那座城市留下了悲惨的回忆。", "Zhànzhēng gěi nà zuò chéngshì liúxià le bēicǎn de huíyì.", "Chiến tranh để lại ký ức bi thảm cho thành phố ấy."),
    ],
    "表决|biǎo jué": [
      usage("大家讨论了半小时，最后举手表决是否通过计划。", "Dàjiā tǎolùn le bàn ge xiǎoshí, zuìhòu jǔshǒu biǎojué shìfǒu tōngguò jìhuà.", "Mọi người thảo luận nửa tiếng rồi giơ tay biểu quyết có thông qua kế hoạch không."),
      usage("会议决定明天表决新的管理办法。", "Huìyì juédìng míngtiān biǎojué xīn de guǎnlǐ bànfǎ.", "Cuộc họp quyết định ngày mai biểu quyết phương án quản lý mới."),
    ],
    "采购|cǎi gòu": [
      usage("学校统一采购课本，开学前会发到每个班。", "Xuéxiào tǒngyī cǎigòu kèběn, kāixué qián huì fā dào měi ge bān.", "Trường mua sách giáo khoa tập trung và sẽ phát cho từng lớp trước ngày khai giảng."),
      usage("这家餐厅每天清早采购新鲜的蔬菜和鱼。", "Zhè jiā cāntīng měitiān qīngzǎo cǎigòu xīnxiān de shūcài hé yú.", "Nhà hàng này sáng sớm nào cũng thu mua rau và cá tươi."),
    ],
    "储存|chǔ cún": [
      usage("这种药要放在阴凉的地方储存，不能晒太阳。", "Zhè zhǒng yào yào fàng zài yīnliáng de dìfang chǔcún, bù néng shài tàiyáng.", "Loại thuốc này cần được bảo quản nơi mát, không thể phơi nắng."),
      usage("手机可以储存很多照片，但重要文件还要备份。", "Shǒujī kěyǐ chǔcún hěn duō zhàopiàn, dàn zhòngyào wénjiàn hái yào bèifèn.", "Điện thoại có thể lưu nhiều ảnh, nhưng tài liệu quan trọng vẫn cần sao lưu."),
    ],
    "胆怯|dǎn qiè": [
      usage("她第一次参加演讲比赛有些胆怯，老师鼓励她慢慢说。", "Tā dì-yī cì cānjiā yǎnjiǎng bǐsài yǒuxiē dǎnqiè, lǎoshī gǔlì tā mànmàn shuō.", "Lần đầu thi diễn thuyết cô ấy hơi rụt rè, giáo viên khích lệ cô nói từ từ."),
      usage("虽然心里胆怯，他还是走上台回答问题。", "Suīrán xīnli dǎnqiè, tā háishi zǒu shàng tái huídá wèntí.", "Dù trong lòng sợ hãi, anh ấy vẫn bước lên sân khấu trả lời câu hỏi."),
    ],
    "垫|diàn": [
      usage("桌子有点儿矮，他在椅子上垫了一个坐垫。", "Zhuōzi yǒudiǎnr ǎi, tā zài yǐzi shàng diàn le yí ge zuòdiàn.", "Bàn hơi thấp, anh ấy đặt thêm một tấm đệm lên ghế."),
      usage("下雨后地上很湿，我拿纸箱垫在箱子下面。", "Xià yǔ hòu dìshang hěn shī, wǒ ná zhǐxiāng diàn zài xiāngzi xiàmiàn.", "Sau mưa nền rất ướt, tôi lấy thùng giấy lót dưới chiếc hộp."),
    ],
    "兑现|duì xiàn": [
      usage("公司按时兑现了奖金，员工都很高兴。", "Gōngsī ànshí duìxiàn le jiǎngjīn, yuángōng dōu hěn gāoxìng.", "Công ty thực hiện đúng lời hứa trả thưởng đúng hạn, nhân viên đều vui."),
      usage("他说会帮我找工作，希望他能兑现自己的承诺。", "Tā shuō huì bāng wǒ zhǎo gōngzuò, xīwàng tā néng duìxiàn zìjǐ de chéngnuò.", "Anh ấy nói sẽ giúp tôi tìm việc, mong anh giữ đúng lời hứa."),
    ],
    "泛滥|fàn làn": [
      usage("连日暴雨让河水泛滥，附近的道路都被淹了。", "Liánrì bàoyǔ ràng héshuǐ fànlàn, fùjìn de dàolù dōu bèi yān le.", "Mưa lớn nhiều ngày khiến sông tràn bờ, các con đường gần đó đều ngập."),
      usage("网上的假消息泛滥，读者要先核实来源。", "Wǎngshàng de jiǎ xiāoxi fànlàn, dúzhě yào xiān héshí láiyuán.", "Tin giả tràn lan trên mạng, người đọc cần xác minh nguồn trước."),
    ],
    "丰收|fēng shōu": [
      usage("今年雨水合适，村里的稻田获得了丰收。", "Jīnnián yǔshuǐ héshì, cūn lǐ de dàotián huòdé le fēngshōu.", "Năm nay mưa thuận, ruộng lúa trong làng được mùa."),
      usage("农民忙了一年，看到果园丰收，脸上都露出了笑容。", "Nóngmín máng le yì nián, kàndào guǒyuán fēngshōu, liǎn shàng dōu lùchū le xiàoróng.", "Nông dân làm lụng cả năm, thấy vườn cây được mùa ai cũng nở nụ cười."),
    ],
    "杠杆|gàng gǎn": [
      usage("修车师傅用杠杆把压住轮胎的石头挪开了。", "Xiūchē shīfu yòng gànggǎn bǎ yāzhù lúntāi de shítou nuó kāi le.", "Thợ sửa xe dùng đòn bẩy dịch hòn đá đang đè lên bánh xe."),
      usage("这根杠杆很结实，一个人就能抬起沉重的木板。", "Zhè gēn gànggǎn hěn jiēshi, yí ge rén jiù néng tái qǐ chénzhòng de mùbǎn.", "Thanh đòn bẩy này rất chắc, một người cũng nâng được tấm ván nặng."),
    ],
    "巩固|gǒng gù": [
      usage("每天复习十分钟，可以巩固新学的词语。", "Měitiān fùxí shí fēnzhōng, kěyǐ gǒnggù xīn xué de cíyǔ.", "Ôn tập mười phút mỗi ngày có thể củng cố từ mới học."),
      usage("两国签署新协议，希望巩固长期合作关系。", "Liǎng guó qiānshǔ xīn xiéyì, xīwàng gǒnggù chángqī hézuò guānxì.", "Hai nước ký thỏa thuận mới, mong muốn củng cố quan hệ hợp tác lâu dài."),
    ],
    "过滤|guò lǜ": [
      usage("咖啡煮好以后要过滤一下，喝起来才没有咖啡渣。", "Kāfēi zhǔ hǎo yǐhòu yào guòlǜ yíxià, hē qǐlai cái méiyǒu kāfēizhā.", "Pha cà phê xong cần lọc để uống không bị bã."),
      usage("这台设备可以过滤水里的杂质，让水更干净。", "Zhè tái shèbèi kěyǐ guòlǜ shuǐ lǐ de zázhì, ràng shuǐ gèng gānjìng.", "Thiết bị này có thể lọc tạp chất trong nước, làm nước sạch hơn."),
    ],
    "华丽|huá lì": [
      usage("舞台布置得十分华丽，观众一进门就停下来拍照。", "Wǔtái bùzhì de shífēn huálì, guānzhòng yí jìn mén jiù tíng xiàlai pāizhào.", "Sân khấu được trang trí vô cùng lộng lẫy, khán giả vừa vào đã dừng lại chụp ảnh."),
      usage("她穿着华丽的礼服出席晚会，大家都认出了她。", "Tā chuānzhe huálì de lǐfú chūxí wǎnhuì, dàjiā dōu rènchū le tā.", "Cô ấy mặc lễ phục lộng lẫy dự tiệc, mọi người đều nhận ra."),
    ],
    "基金|jī jīn": [
      usage("这个基金专门帮助家里困难的学生继续上学。", "Zhège jījīn zhuānmén bāngzhù jiālǐ kùnnan de xuésheng jìxù shàngxué.", "Quỹ này chuyên giúp học sinh gia đình khó khăn tiếp tục đi học."),
      usage("他每月拿一部分收入存进养老基金。", "Tā měi yuè ná yí bùfen shōurù cún jìn yǎnglǎo jījīn.", "Mỗi tháng anh ấy dành một phần thu nhập gửi vào quỹ hưu trí."),
    ],
    "监督|jiān dū": [
      usage("家长委员会负责监督学校食堂的卫生情况。", "Jiāzhǎng wěiyuánhuì fùzé jiāndū xuéxiào shítáng de wèishēng qíngkuàng.", "Hội phụ huynh chịu trách nhiệm giám sát vệ sinh nhà ăn của trường."),
      usage("经理会监督工程进度，确保新店按时开门。", "Jīnglǐ huì jiāndū gōngchéng jìndù, quèbǎo xīn diàn ànshí kāimén.", "Quản lý sẽ giám sát tiến độ công trình để bảo đảm cửa hàng mới mở đúng hạn."),
    ],
    "角落|jiǎo luò": [
      usage("房间角落放着一把旧椅子，奶奶说还可以修。", "Fángjiān jiǎoluò fàngzhe yì bǎ jiù yǐzi, nǎinai shuō hái kěyǐ xiū.", "Ở góc phòng có chiếc ghế cũ, bà nói vẫn sửa được."),
      usage("他把箱子放在房间的角落里，免得挡住门。", "Tā bǎ xiāngzi fàng zài fángjiān de jiǎoluò lǐ, miǎnde dǎngzhù mén.", "Anh ấy đặt chiếc thùng ở góc phòng để khỏi chắn cửa."),
    ],
    "警告|jǐng gào": [
      usage("医生警告他不要再熬夜，否则身体会越来越差。", "Yīshēng jǐnggào tā bú yào zài áoyè, fǒuzé shēntǐ huì yuèláiyuè chà.", "Bác sĩ cảnh báo anh đừng thức khuya nữa, nếu không sức khỏe sẽ ngày càng kém."),
      usage("海边挂着警告牌，提醒游客不要下水游泳。", "Hǎibiān guàzhe jǐnggào pái, tíxǐng yóukè bú yào xià shuǐ yóuyǒng.", "Bờ biển treo biển cảnh báo nhắc du khách không xuống nước bơi."),
    ],
    "刊登|kān dēng": [
      usage("学校的报纸刊登了学生写的旅行故事。", "Xuéxiào de bàozhǐ kāndēng le xuésheng xiě de lǚxíng gùshi.", "Báo của trường đăng câu chuyện du lịch do học sinh viết."),
      usage("这家杂志下个月会刊登我的采访文章。", "Zhè jiā zázhì xià ge yuè huì kāndēng wǒ de cǎifǎng wénzhāng.", "Tạp chí này tháng sau sẽ đăng bài phỏng vấn của tôi."),
    ],
    "亏损|kuī sǔn": [
      usage("因为顾客减少，这家饭店连续几个月都在亏损。", "Yīnwèi gùkè jiǎnshǎo, zhè jiā fàndiàn liánxù jǐ ge yuè dōu zài kuīsǔn.", "Vì khách giảm, nhà hàng này liên tục thua lỗ mấy tháng."),
      usage("如果不控制开支，公司今年可能会出现亏损。", "Rúguǒ bù kòngzhì kāizhī, gōngsī jīnnián kěnéng huì chūxiàn kuīsǔn.", "Nếu không kiểm soát chi tiêu, công ty năm nay có thể bị thua lỗ."),
    ],
    "晾|liàng": [
      usage("洗好的衣服挂在阳台上晾，下午就能干。", "Xǐ hǎo de yīfu guà zài yángtái shàng liàng, xiàwǔ jiù néng gān.", "Quần áo giặt xong treo phơi ở ban công, chiều là khô."),
      usage("汤太烫了，先放在桌上晾一会儿再喝。", "Tāng tài tàng le, xiān fàng zài zhuō shàng liàng yíhuìr zài hē.", "Canh nóng quá, cứ để trên bàn nguội một lát rồi uống."),
    ],
    "脉搏|màibó": [
      usage("护士摸了摸他的脉搏，确认心跳已经恢复正常。", "Hùshi mō le mō tā de màibó, quèrèn xīntiào yǐjīng huīfù zhèngcháng.", "Y tá bắt mạch anh ấy, xác nhận nhịp tim đã trở lại bình thường."),
      usage("跑步以后脉搏会变快，休息几分钟就慢下来了。", "Pǎobù yǐhòu màibó huì biàn kuài, xiūxi jǐ fēnzhōng jiù màn xiàlai le.", "Sau khi chạy, mạch đập nhanh hơn; nghỉ vài phút sẽ chậm lại."),
    ],
    "膜|mó": [
      usage("眼睛表面有一层薄膜，可以保护眼球。", "Yǎnjing biǎomiàn yǒu yì céng báomó, kěyǐ bǎohù yǎnqiú.", "Bề mặt mắt có một lớp màng mỏng giúp bảo vệ nhãn cầu."),
      usage("保鲜膜用完以后要收好，别让孩子拿来玩。", "Bǎoxiānmó yòng wán yǐhòu yào shōu hǎo, bié ràng háizi ná lái wán.", "Dùng xong màng bọc thực phẩm thì cất đi, đừng để trẻ lấy chơi."),
    ],
    "培训|péixùn": [
      usage("新员工要参加两周培训，熟悉公司的工作规定。", "Xīn yuángōng yào cānjiā liǎng zhōu péixùn, shúxī gōngsī de gōngzuò guīdìng.", "Nhân viên mới phải tham gia khóa đào tạo hai tuần để làm quen quy định công ty."),
      usage("医院安排培训，教护士使用新的检查设备。", "Yīyuàn ānpái péixùn, jiāo hùshi shǐyòng xīn de jiǎnchá shèbèi.", "Bệnh viện tổ chức huấn luyện cách dùng thiết bị kiểm tra mới cho y tá."),
    ],
    "歧视|qíshì": [
      usage("学校应该公平对待每个学生，不能因为家庭情况歧视他们。", "Xuéxiào yīnggāi gōngpíng duìdài měi ge xuésheng, bù néng yīnwèi jiātíng qíngkuàng qíshì tāmen.", "Trường nên đối xử công bằng với mọi học sinh, không thể kỳ thị vì hoàn cảnh gia đình."),
      usage("她拒绝接受性别歧视，要求公司认真处理投诉。", "Tā jùjué jiēshòu xìngbié qíshì, yāoqiú gōngsī rènzhēn chǔlǐ tóusù.", "Cô ấy không chấp nhận sự phân biệt giới tính và yêu cầu công ty xử lý khiếu nại nghiêm túc."),
    ],
    "勤恳|qínkěn": [
      usage("他工作勤恳，从不因为没人检查就偷懒。", "Tā gōngzuò qínkěn, cóng bù yīnwèi méi rén jiǎnchá jiù tōulǎn.", "Anh ấy làm việc cần mẫn, không bao giờ lười biếng dù không ai kiểm tra."),
      usage("勤恳的农民每天很早下地，照顾庄稼和果树。", "Qínkěn de nóngmín měitiān hěn zǎo xià dì, zhàogù zhuāngjia hé guǒshù.", "Người nông dân cần cù ngày nào cũng ra đồng sớm chăm cây trồng và cây ăn quả."),
    ],
    "热泪盈眶|rèlèiyíngkuàng": [
      usage("听到女儿平安回家的消息，母亲激动得热泪盈眶。", "Tīngdào nǚ'ér píng'ān huí jiā de xiāoxi, mǔqin jīdòng de rèlèiyíngkuàng.", "Nghe tin con gái về nhà an toàn, người mẹ xúc động đến rưng rưng nước mắt."),
      usage("老队友多年后重逢，两个人说着说着就热泪盈眶。", "Lǎo duìyǒu duō nián hòu chóngféng, liǎng ge rén shuōzhe shuōzhe jiù rèlèiyíngkuàng.", "Đồng đội cũ gặp lại sau nhiều năm, hai người trò chuyện rồi rưng rưng nước mắt."),
    ],
    "梢|shāo": [
      usage("树梢上停着一只小鸟，风一吹它就飞走了。", "Shùshāo shàng tíngzhe yì zhī xiǎoniǎo, fēng yì chuī tā jiù fēi zǒu le.", "Một con chim nhỏ đậu trên ngọn cây, gió vừa thổi là nó bay đi."),
      usage("太阳落到树梢后，山路很快就暗了。", "Tàiyáng luò dào shùshāo hòu, shānlù hěn kuài jiù àn le.", "Sau khi mặt trời khuất sau ngọn cây, đường núi nhanh chóng tối lại."),
    ],
    "尸体|shītǐ": [
      usage("调查人员在河边发现了动物的尸体，随后联系了保护区。", "Diàochá rényuán zài hébiān fāxiàn le dòngwù de shītǐ, suíhòu liánxì le bǎohùqū.", "Nhân viên điều tra phát hiện xác một con vật bên sông rồi liên hệ khu bảo tồn."),
      usage("电影里的警察检查尸体，寻找能说明身份的线索。", "Diànyǐng lǐ de jǐngchá jiǎnchá shītǐ, xúnzhǎo néng shuōmíng shēnfèn de xiànsuǒ.", "Trong phim, cảnh sát khám nghiệm thi thể để tìm manh mối xác định thân phận."),
    ],
    "舒畅|shūchàng": [
      usage("雨后的空气很清新，走在湖边让人觉得舒畅。", "Yǔ hòu de kōngqì hěn qīngxīn, zǒu zài húbiān ràng rén juéde shūchàng.", "Không khí sau mưa trong lành, đi dạo bên hồ khiến người ta thấy thư thái."),
      usage("把心里的话说出来以后，她觉得轻松舒畅多了。", "Bǎ xīnli de huà shuō chūlai yǐhòu, tā juéde qīngsōng shūchàng duō le.", "Nói ra điều trong lòng xong, cô ấy cảm thấy nhẹ nhõm và thoải mái hơn nhiều."),
    ],
    "岁月|suìyuè": [
      usage("岁月过得很快，孩子转眼已经上大学了。", "Suìyuè guò de hěn kuài, háizi zhuǎnyǎn yǐjīng shàng dàxué le.", "Thời gian trôi nhanh, chớp mắt đứa trẻ đã vào đại học."),
      usage("老照片记录了岁月留下的变化，也让奶奶想起年轻时。", "Lǎo zhàopiàn jìlù le suìyuè liúxià de biànhuà, yě ràng nǎinai xiǎngqǐ niánqīng shí.", "Ảnh cũ ghi lại đổi thay theo năm tháng và khiến bà nhớ thời trẻ."),
    ],
    "条理|tiáolǐ": [
      usage("她说话很有条理，复杂的事情也能解释得清楚。", "Tā shuōhuà hěn yǒu tiáolǐ, fùzá de shìqing yě néng jiěshì de qīngchu.", "Cô ấy nói năng có trình tự, việc phức tạp cũng giải thích rõ."),
      usage("把材料按照时间整理以后，报告看起来更有条理。", "Bǎ cáiliào ànzhào shíjiān zhěnglǐ yǐhòu, bàogào kàn qǐlai gèng yǒu tiáolǐ.", "Sắp xếp tài liệu theo thời gian xong, báo cáo trông có trật tự hơn."),
    ],
    "外向|wàixiàng": [
      usage("弟弟性格外向，刚到新学校就交了好几个朋友。", "Dìdi xìnggé wàixiàng, gāng dào xīn xuéxiào jiù jiāo le hǎo jǐ ge péngyou.", "Em trai hướng ngoại, vừa đến trường mới đã kết bạn với vài người."),
      usage("她看起来很外向，其实一个人时也喜欢安静地读书。", "Tā kàn qǐlai hěn wàixiàng, qíshí yí ge rén shí yě xǐhuan ānjìng de dú shū.", "Cô ấy trông hướng ngoại, nhưng khi ở một mình cũng thích yên tĩnh đọc sách."),
    ],
    "无赖|wúlài": [
      usage("那个无赖骗了老人家的钱，邻居们一起帮忙报警。", "Nàge wúlài piàn le lǎorénjiā de qián, línjūmen yìqǐ bāngmáng bàojǐng.", "Tên vô lại đó lừa tiền người già, hàng xóm cùng giúp báo cảnh sát."),
      usage("他像个无赖一样赖在店里不肯付账，老板只好叫警察。", "Tā xiàng ge wúlài yíyàng lài zài diàn lǐ bù kěn fùzhàng, lǎobǎn zhǐhǎo jiào jǐngchá.", "Anh ta như kẻ vô lại, lì trong quán không chịu trả tiền, chủ quán đành gọi cảnh sát."),
    ],
    "宪法|xiànfǎ": [
      usage("宪法规定了公民的基本权利和义务。", "Xiànfǎ guīdìng le gōngmín de jīběn quánlì hé yìwù.", "Hiến pháp quy định các quyền và nghĩa vụ cơ bản của công dân."),
      usage("法律课上，老师让我们讨论宪法为什么重要。", "Fǎlǜ kè shàng, lǎoshī ràng wǒmen tǎolùn xiànfǎ wèishénme zhòngyào.", "Trong giờ luật, giáo viên yêu cầu chúng tôi thảo luận vì sao hiến pháp quan trọng."),
    ],
    "信赖|xìnlài": [
      usage("顾客信赖这家药店，因为店员总会耐心解释用法。", "Gùkè xìnlài zhè jiā yàodiàn, yīnwèi diànyuán zǒng huì nàixīn jiěshì yòngfǎ.", "Khách hàng tin cậy hiệu thuốc này vì nhân viên luôn kiên nhẫn giải thích cách dùng."),
      usage("只有彼此信赖，团队合作才能一直顺利。", "Zhǐyǒu bǐcǐ xìnlài, tuánduì hézuò cái néng yìzhí shùnlì.", "Chỉ khi tin tưởng lẫn nhau thì nhóm mới có thể hợp tác suôn sẻ lâu dài."),
    ],
    "循环|xúnhuán": [
      usage("这台机器可以循环使用冷却水，节省了不少资源。", "Zhè tái jīqì kěyǐ xúnhuán shǐyòng lěngquèshuǐ, jiéshěng le bù shǎo zīyuán.", "Máy này có thể tuần hoàn sử dụng nước làm mát, tiết kiệm nhiều tài nguyên."),
      usage("水在设备里循环流动，不会被浪费。", "Shuǐ zài shèbèi lǐ xúnhuán liúdòng, bú huì bèi làngfèi.", "Nước tuần hoàn trong thiết bị nên không bị lãng phí."),
    ],
    "野心|yěxīn": [
      usage("他有很大的野心，想把自己的设计公司开到国外。", "Tā yǒu hěn dà de yěxīn, xiǎng bǎ zìjǐ de shèjì gōngsī kāi dào guówài.", "Anh ấy có tham vọng lớn, muốn mở công ty thiết kế của mình ra nước ngoài."),
      usage("有野心并不是坏事，关键是要靠努力实现目标。", "Yǒu yěxīn bìng bú shì huài shì, guānjiàn shì yào kào nǔlì shíxiàn mùbiāo.", "Có tham vọng không phải là điều xấu, quan trọng là nỗ lực để đạt mục tiêu."),
    ],
    "盈利|yínglì": [
      usage("这家咖啡店开业半年后开始盈利，生意越来越稳定。", "Zhè jiā kāfēidiàn kāiyè bàn nián hòu kāishǐ yínglì, shēngyi yuèláiyuè wěndìng.", "Quán cà phê này bắt đầu có lãi sau nửa năm mở cửa, việc kinh doanh ngày càng ổn định."),
      usage("公司今年虽然盈利不多，但已经摆脱了亏损。", "Gōngsī jīnnián suīrán yínglì bù duō, dàn yǐjīng bǎituō le kuīsǔn.", "Năm nay công ty tuy lãi không nhiều nhưng đã thoát khỏi thua lỗ."),
    ],
    "原始|yuánshǐ": [
      usage("博物馆展示了原始人使用过的石器。", "Bówùguǎn zhǎnshì le yuánshǐrén shǐyòng guo de shíqì.", "Bảo tàng trưng bày công cụ đá mà người nguyên thủy từng sử dụng."),
      usage("研究人员保存了原始数据，方便以后重新分析。", "Yánjiū rényuán bǎocún le yuánshǐ shùjù, fāngbiàn yǐhòu chóngxīn fēnxī.", "Các nhà nghiên cứu lưu dữ liệu gốc để sau này tiện phân tích lại."),
    ],
    "斩钉截铁|zhǎndīng jiétiě": [
      usage("她斩钉截铁地拒绝了这份工作，因为条件不合适。", "Tā zhǎndīngjiétiě de jùjué le zhè fèn gōngzuò, yīnwèi tiáojiàn bù héshì.", "Cô ấy dứt khoát từ chối công việc này vì điều kiện không phù hợp."),
      usage("听完解释后，他斩钉截铁地说自己不会改变决定。", "Tīng wán jiěshì hòu, tā zhǎndīngjiétiě de shuō zìjǐ bú huì gǎibiàn juédìng.", "Nghe giải thích xong, anh ấy dứt khoát nói sẽ không đổi quyết định."),
    ],
    "征收|zhēngshōu": [
      usage("市政府决定征收这片土地，用来修建新的医院。", "Shì zhèngfǔ juédìng zhēngshōu zhè piàn tǔdì, yòng lái xiūjiàn xīn de yīyuàn.", "Chính quyền thành phố quyết định thu hồi khu đất này để xây bệnh viện mới."),
      usage("从明年开始，政府将依法征收这项费用。", "Cóng míngnián kāishǐ, zhèngfǔ jiāng yīfǎ zhēngshōu zhè xiàng fèiyòng.", "Từ năm sau, chính phủ sẽ thu khoản phí này theo luật."),
    ],
    "终点|zhōngdiǎn": [
      usage("跑到终点以后，她喝了水，坐在树下休息。", "Pǎo dào zhōngdiǎn yǐhòu, tā hē le shuǐ, zuò zài shù xià xiūxi.", "Chạy đến đích xong, cô ấy uống nước rồi ngồi nghỉ dưới gốc cây."),
      usage("这趟公交车的终点是火车站，最后一站别坐过了。", "Zhè tàng gōngjiāochē de zhōngdiǎn shì huǒchēzhàn, zuìhòu yí zhàn bié zuò guò le.", "Điểm cuối của tuyến xe buýt này là ga tàu, đừng ngồi quá bến cuối."),
    ],
    "转让|zhuǎnràng": [
      usage("他准备把旧车转让给朋友，已经把价格谈好了。", "Tā zhǔnbèi bǎ jiù chē zhuǎnràng gěi péngyou, yǐjīng bǎ jiàgé tán hǎo le.", "Anh ấy định chuyển nhượng xe cũ cho bạn, giá cả đã bàn xong."),
      usage("店主要搬去别的城市，所以决定转让这家小店。", "Diànzhǔ yào bān qù bié de chéngshì, suǒyǐ juédìng zhuǎnràng zhè jiā xiǎodiàn.", "Chủ cửa hàng sắp chuyển sang thành phố khác nên quyết định sang nhượng tiệm nhỏ này."),
    ],
    "嘴唇|zuǐchún": [
      usage("冬天很干燥，我的嘴唇容易裂，所以常带润唇膏。", "Dōngtiān hěn gānzào, wǒ de zuǐchún róngyì liè, suǒyǐ cháng dài rùnchúngāo.", "Mùa đông rất khô, môi tôi dễ nứt nên thường mang son dưỡng."),
      usage("她的嘴唇有点儿发白，医生让她先坐下来休息。", "Tā de zuǐchún yǒudiǎnr fābái, yīshēng ràng tā xiān zuò xiàlai xiūxi.", "Môi cô ấy hơi tái, bác sĩ bảo cô ngồi xuống nghỉ trước."),
    ],
  },
};
