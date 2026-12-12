import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons14to15Examples: Record<number, Record<string, VocabularyExample[]>> = {
  14: {
    "评论|pínglùn": [
      usage("看完电影后，大家在网上写了自己的评论。", "Kàn wán diànyǐng hòu, dàjiā zài wǎngshàng xiě le zìjǐ de pínglùn.", "Xem phim xong, mọi người viết bình luận của mình lên mạng."),
      usage("这篇评论介绍了新餐厅的环境和菜的味道。", "Zhè piān pínglùn jièshào le xīn cāntīng de huánjìng hé cài de wèidao.", "Bài đánh giá này giới thiệu không gian và hương vị món ăn của nhà hàng mới."),
    ],
    "典型|diǎn xíng": [
      usage("这座古桥是当地典型的建筑，已经有几百年历史。", "Zhè zuò gǔqiáo shì dāngdì diǎnxíng de jiànzhù, yǐjīng yǒu jǐ bǎi nián lìshǐ.", "Cây cầu cổ này là kiến trúc tiêu biểu địa phương, đã có lịch sử vài trăm năm."),
      usage("他是一个典型的早起的人，天亮前就开始工作。", "Tā shì yí ge diǎnxíng de zǎoqǐ de rén, tiān liàng qián jiù kāishǐ gōngzuò.", "Anh ấy là người điển hình hay dậy sớm, bắt đầu làm trước khi trời sáng."),
    ],
    "考察|kǎo chá": [
      usage("研究人员去山区考察，了解当地的植物种类。", "Yánjiū rényuán qù shānqū kǎochá, liǎojiě dāngdì de zhíwù zhǒnglèi.", "Các nhà nghiên cứu đến vùng núi khảo sát các loài thực vật địa phương."),
      usage("公司派经理考察新市场，再决定要不要开店。", "Gōngsī pài jīnglǐ kǎochá xīn shìchǎng, zài juédìng yào bu yào kāi diàn.", "Công ty cử quản lý khảo sát thị trường mới rồi mới quyết định mở cửa hàng."),
    ],
    "访问|fǎng wèn": [
      usage("记者访问了几位居民，了解他们对新道路的看法。", "Jìzhě fǎngwèn le jǐ wèi jūmín, liǎojiě tāmen duì xīn dàolù de kànfǎ.", "Phóng viên phỏng vấn vài cư dân để biết ý kiến của họ về con đường mới."),
      usage("下个月我们要访问友好城市，参加当地的文化活动。", "Xià ge yuè wǒmen yào fǎngwèn yǒuhǎo chéngshì, cānjiā dāngdì de wénhuà huódòng.", "Tháng sau chúng tôi sẽ thăm thành phố kết nghĩa và tham gia hoạt động văn hóa địa phương."),
    ],
    "高峰|gāo fēng": [
      usage("早上八点是上班高峰，地铁里特别拥挤。", "Zǎoshang bā diǎn shì shàngbān gāofēng, dìtiě lǐ tèbié yōngjǐ.", "Tám giờ sáng là cao điểm đi làm, tàu điện ngầm đặc biệt đông."),
      usage("她在事业高峰期推出了最受欢迎的一本书。", "Tā zài shìyè gāofēngqī tuīchū le zuì shòu huānyíng de yì běn shū.", "Cô ấy ra mắt cuốn sách được yêu thích nhất vào thời kỳ đỉnh cao sự nghiệp."),
    ],
    "毅然|yìrán": [
      usage("她毅然辞掉高薪工作，回乡照顾生病的母亲。", "Tā yìrán cídiào gāoxīn gōngzuò, huí xiāng zhàogù shēngbìng de mǔqin.", "Cô ấy dứt khoát bỏ công việc lương cao, về quê chăm mẹ bị bệnh."),
      usage("面对困难，他毅然决定继续完成这项研究。", "Miànduì kùnnan, tā yìrán juédìng jìxù wánchéng zhè xiàng yánjiū.", "Đối mặt khó khăn, anh ấy kiên quyết tiếp tục hoàn thành nghiên cứu này."),
    ],
    "疲惫|píbèi": [
      usage("走了一整天以后，大家都很疲惫，想早点儿休息。", "Zǒu le yì zhěng tiān yǐhòu, dàjiā dōu hěn píbèi, xiǎng zǎodiǎnr xiūxi.", "Đi bộ cả ngày xong, mọi người đều mệt lả và muốn nghỉ sớm."),
      usage("他看起来疲惫极了，连说话的力气都没有。", "Tā kàn qǐlai píbèi jí le, lián shuōhuà de lìqi dōu méiyǒu.", "Anh ấy trông mệt rã rời, đến sức nói chuyện cũng không còn."),
    ],
    "力所能及|lìsuǒnéngjí": [
      usage("帮助邻居是我力所能及的事，我愿意多做一点儿。", "Bāngzhù línjū shì wǒ lìsuǒnéngjí de shì, wǒ yuànyì duō zuò yìdiǎnr.", "Giúp hàng xóm là việc trong khả năng của tôi, tôi sẵn lòng làm thêm chút nữa."),
      usage("学生可以从力所能及的小事做起，保护环境。", "Xuésheng kěyǐ cóng lìsuǒnéngjí de xiǎoshì zuò qǐ, bǎohù huánjìng.", "Học sinh có thể bắt đầu từ việc nhỏ trong khả năng để bảo vệ môi trường."),
    ],
    "开拓|kāi tuò": [
      usage("这家企业计划开拓海外市场，先在亚洲设立办事处。", "Zhè jiā qǐyè jìhuà kāituò hǎiwài shìchǎng, xiān zài Yàzhōu shèlì bànshìchù.", "Doanh nghiệp này định mở rộng thị trường nước ngoài, trước tiên lập văn phòng ở châu Á."),
      usage("阅读不同领域的书能开拓眼界，也能带来新的想法。", "Yuèdú bù tóng lǐngyù de shū néng kāituò yǎnjiè, yě néng dàilái xīn de xiǎngfǎ.", "Đọc sách thuộc lĩnh vực khác nhau có thể mở rộng tầm mắt và đem lại ý tưởng mới."),
    ],
    "职务|zhíwù": [
      usage("他刚接任新的职务，还在熟悉部门的工作安排。", "Tā gāng jiērèn xīn de zhíwù, hái zài shúxī bùmén de gōngzuò ānpái.", "Anh ấy vừa đảm nhận chức vụ mới, vẫn đang làm quen việc sắp xếp của bộ phận."),
      usage("申请表上要写清楚姓名、职务和联系电话。", "Shēnqǐngbiǎo shàng yào xiě qīngchu xìngmíng, zhíwù hé liánxì diànhuà.", "Trên đơn cần ghi rõ họ tên, chức vụ và số điện thoại liên lạc."),
    ],
    "捆绑|kǔn bǎng": [
      usage("搬家时他们把几根木板捆绑在一起，方便搬运。", "Bānjiā shí tāmen bǎ jǐ gēn mùbǎn kǔnbǎng zài yìqǐ, fāngbiàn bānyùn.", "Khi chuyển nhà, họ buộc vài tấm ván lại với nhau để dễ vận chuyển."),
      usage("不要把优惠服务和不需要的商品捆绑销售。", "Bú yào bǎ yōuhuì fúwù hé bù xūyào de shāngpǐn kǔnbǎng xiāoshòu.", "Đừng bán kèm dịch vụ ưu đãi với món hàng khách không cần."),
    ],
    "释放|shìfàng": [
      usage("打开窗户可以释放房间里的热气。", "Dǎkāi chuānghu kěyǐ shìfàng fángjiān lǐ de rèqì.", "Mở cửa sổ có thể thoát hơi nóng trong phòng."),
      usage("野生动物康复后，工作人员把它们释放回森林。", "Yěshēng dòngwù kāngfù hòu, gōngzuò rényuán bǎ tāmen shìfàng huí sēnlín.", "Sau khi động vật hoang dã hồi phục, nhân viên thả chúng về rừng."),
    ],
    "出身|chū shēn": [
      usage("虽然他出身普通家庭，却靠努力考上了大学。", "Suīrán tā chūshēn pǔtōng jiātíng, què kào nǔlì kǎo shàng le dàxué.", "Dù xuất thân từ gia đình bình thường, anh ấy vẫn nỗ lực thi đỗ đại học."),
      usage("她出身于一个教师家庭，从小就喜欢读书。", "Tā chūshēn yú yí ge jiàoshī jiātíng, cóng xiǎo jiù xǐhuan dú shū.", "Cô ấy xuất thân trong gia đình giáo viên, từ nhỏ đã thích đọc sách."),
    ],
    "鼓动|gǔ dòng": [
      usage("朋友鼓动我报名参加比赛，我最后也决定试试。", "Péngyou gǔdòng wǒ bàomíng cānjiā bǐsài, wǒ zuìhòu yě juédìng shìshi.", "Bạn bè khuyến khích tôi đăng ký thi, cuối cùng tôi cũng quyết định thử."),
      usage("他鼓动大家一起整理公园，周末就来了很多志愿者。", "Tā gǔdòng dàjiā yìqǐ zhěnglǐ gōngyuán, zhōumò jiù lái le hěn duō zhìyuànzhě.", "Anh ấy vận động mọi người cùng dọn công viên, cuối tuần có nhiều tình nguyện viên đến."),
    ],
    "夫妇|fū fù": [
      usage("那对夫妇开了一家小书店，每天都亲自招待客人。", "Nà duì fūfù kāi le yì jiā xiǎo shūdiàn, měitiān dōu qīnzì zhāodài kèrén.", "Vợ chồng ấy mở hiệu sách nhỏ, ngày nào cũng tự tiếp khách."),
      usage("这对夫妇结婚四十年了，仍然常常一起散步。", "Zhè duì fūfù jiéhūn sìshí nián le, réngrán chángcháng yìqǐ sànbù.", "Vợ chồng này kết hôn bốn mươi năm mà vẫn thường cùng đi dạo."),
    ],
    "头脑|tóu nǎo": [
      usage("遇到紧急情况时要保持头脑清醒，先想办法离开。", "Yùdào jǐnjí qíngkuàng shí yào bǎochí tóunǎo qīngxǐng, xiān xiǎng bànfǎ líkāi.", "Gặp tình huống khẩn cấp phải giữ đầu óc tỉnh táo, trước hết tìm cách rời đi."),
      usage("他头脑灵活，很快就想出了新的解决办法。", "Tā tóunǎo línghuó, hěn kuài jiù xiǎng chū le xīn de jiějué bànfǎ.", "Anh ấy đầu óc nhanh nhạy, nhanh chóng nghĩ ra cách giải quyết mới."),
    ],
    "遭遇|zāoyù": [
      usage("旅行途中遭遇暴雨，我们只好在小镇住一晚。", "Lǚxíng túzhōng zāoyù bàoyǔ, wǒmen zhǐhǎo zài xiǎozhèn zhù yì wǎn.", "Trên đường du lịch gặp mưa lớn, chúng tôi đành ở lại thị trấn một đêm."),
      usage("他遭遇了不少困难，但没有放弃自己的计划。", "Tā zāoyù le bù shǎo kùnnan, dàn méiyǒu fàngqì zìjǐ de jìhuà.", "Anh ấy gặp không ít khó khăn nhưng không bỏ kế hoạch của mình."),
    ],
    "摆脱|bǎi tuō": [
      usage("搬到郊外以后，她终于摆脱了每天堵车的烦恼。", "Bān dào jiāowài yǐhòu, tā zhōngyú bǎituō le měitiān dǔchē de fánnǎo.", "Sau khi chuyển ra ngoại ô, cô ấy cuối cùng thoát khỏi nỗi phiền tắc đường hàng ngày."),
      usage("他努力摆脱过去的坏习惯，开始按时睡觉。", "Tā nǔlì bǎituō guòqù de huài xíguàn, kāishǐ ànshí shuìjiào.", "Anh ấy cố gắng bỏ thói quen xấu trước đây và bắt đầu ngủ đúng giờ."),
    ],
    "本能|běn néng": [
      usage("听见身后的声音，她本能地回头看了一眼。", "Tīngjiàn shēnhòu de shēngyīn, tā běnnéng de huítóu kàn le yì yǎn.", "Nghe tiếng động phía sau, cô theo bản năng ngoái lại nhìn."),
      usage("保护孩子是许多动物的本能。", "Bǎohù háizi shì xǔduō dòngwù de běnnéng.", "Bảo vệ con là bản năng của nhiều loài động vật."),
    ],
    "并列|bìng liè": [
      usage("名单把三位获奖者并列写在第一名的位置。", "Míngdān bǎ sān wèi huòjiǎngzhě bìngliè xiě zài dì-yī míng de wèizhi.", "Danh sách ghi ba người đoạt giải cùng ở vị trí thứ nhất."),
      usage("这两项工作并列进行，周五以前都要完成。", "Zhè liǎng xiàng gōngzuò bìngliè jìnxíng, zhōuwǔ yǐqián dōu yào wánchéng.", "Hai công việc được tiến hành song song và đều phải hoàn thành trước thứ Sáu."),
    ],
    "残忍|cán rěn": [
      usage("为了取乐而伤害小动物是一种残忍的行为。", "Wèile qǔlè ér shānghài xiǎo dòngwù shì yì zhǒng cánrěn de xíngwéi.", "Làm hại động vật nhỏ để mua vui là hành vi tàn nhẫn."),
      usage("小说描写了战争给普通人带来的残忍现实。", "Xiǎoshuō miáoxiě le zhànzhēng gěi pǔtōng rén dàilái de cánrěn xiànshí.", "Tiểu thuyết miêu tả hiện thực tàn khốc mà chiến tranh đem lại cho người thường."),
    ],
    "沉重|chén zhòng": [
      usage("这个箱子太沉重了，我一个人搬不动。", "Zhège xiāngzi tài chénzhòng le, wǒ yí ge rén bān bu dòng.", "Chiếc thùng này nặng quá, một mình tôi không chuyển được."),
      usage("听到事故的消息后，大家的心情都很沉重。", "Tīngdào shìgù de xiāoxi hòu, dàjiā de xīnqíng dōu hěn chénzhòng.", "Nghe tin tai nạn, tâm trạng mọi người đều nặng nề."),
    ],
    "船舶|chuán bó": [
      usage("港口里停着各种船舶，工人正在装运货物。", "Gǎngkǒu lǐ tíngzhe gè zhǒng chuánbó, gōngrén zhèngzài zhuāngyùn huòwù.", "Nhiều loại tàu thuyền neo trong cảng, công nhân đang bốc hàng."),
      usage("这家船厂每年制造大型船舶，运送原料和设备。", "Zhè jiā chuánchǎng měi nián zhìzào dàxíng chuánbó, yùnsòng yuánliào hé shèbèi.", "Xưởng đóng tàu này chế tạo tàu lớn hàng năm để chở nguyên liệu và thiết bị."),
    ],
    "当初|dāng chū": [
      usage("当初我不想搬家，现在却很喜欢这个安静的小区。", "Dāngchū wǒ bù xiǎng bānjiā, xiànzài què hěn xǐhuan zhège ānjìng de xiǎoqū.", "Ban đầu tôi không muốn chuyển nhà, giờ lại rất thích khu dân cư yên tĩnh này."),
      usage("如果当初多问几个问题，我们就不会买错机器。", "Rúguǒ dāngchū duō wèn jǐ ge wèntí, wǒmen jiù bú huì mǎi cuò jīqì.", "Nếu lúc đầu hỏi thêm vài câu thì chúng tôi đã không mua nhầm máy."),
    ],
    "调动|diào dòng": [
      usage("公司调动了几名员工去新开的分店工作。", "Gōngsī diàodòng le jǐ míng yuángōng qù xīn kāi de fēndiàn gōngzuò.", "Công ty điều chuyển vài nhân viên đến chi nhánh mới mở làm việc."),
      usage("老师用问题调动大家的积极性，课堂气氛很活跃。", "Lǎoshī yòng wèntí diàodòng dàjiā de jījíxìng, kètáng qìfēn hěn huóyuè.", "Giáo viên dùng câu hỏi khơi dậy sự tích cực của mọi người, lớp học rất sôi nổi."),
    ],
    "堕落|duò luò": [
      usage("他不愿意堕落下去，决定重新找工作。", "Tā bú yuànyì duòluò xiàqù, juédìng chóngxīn zhǎo gōngzuò.", "Anh ấy không muốn sa sút thêm, quyết định tìm việc lại."),
      usage("朋友担心他沉迷赌博会堕落，常常劝他回家。", "Péngyou dānxīn tā chénmí dǔbó huì duòluò, chángcháng quàn tā huí jiā.", "Bạn bè lo anh ấy sa đọa vì nghiện cờ bạc nên thường khuyên anh về nhà."),
    ],
    "防止|fáng zhǐ": [
      usage("为了防止感冒传开，学校提醒学生勤洗手。", "Wèile fángzhǐ gǎnmào chuánkāi, xuéxiào tíxǐng xuésheng qín xǐ shǒu.", "Để ngăn cảm lạnh lây lan, trường nhắc học sinh rửa tay thường xuyên."),
      usage("关好窗户可以防止雨水进入房间。", "Guān hǎo chuānghu kěyǐ fángzhǐ yǔshuǐ jìnrù fángjiān.", "Đóng cửa sổ cẩn thận có thể ngăn nước mưa vào phòng."),
    ],
    "夫人|fū rén": [
      usage("王夫人邀请邻居来家里喝茶。", "Wáng fūrén yāoqǐng línjū lái jiā lǐ hē chá.", "Bà Vương mời hàng xóm đến nhà uống trà."),
      usage("会议开始前，主持人向李夫人介绍了几位来宾。", "Huìyì kāishǐ qián, zhǔchírén xiàng Lǐ fūrén jièshào le jǐ wèi láibīn.", "Trước cuộc họp, người dẫn chương trình giới thiệu vài vị khách với bà Lý."),
    ],
    "高涨|gāo zhǎng": [
      usage("比赛快开始时，观众的热情越来越高涨。", "Bǐsài kuài kāishǐ shí, guānzhòng de rèqíng yuèláiyuè gāozhǎng.", "Khi trận đấu sắp bắt đầu, sự nhiệt tình của khán giả ngày càng dâng cao."),
      usage("节日期间，商店里购物的人气明显高涨。", "Jiérì qījiān, shāngdiàn lǐ gòuwù de rénqì míngxiǎn gāozhǎng.", "Trong dịp lễ, lượng người mua sắm ở cửa hàng tăng rõ rệt."),
    ],
    "孤立|gū lì": [
      usage("新同学刚转来时有些孤立，老师安排大家和他一起做活动。", "Xīn tóngxué gāng zhuǎn lái shí yǒuxiē gūlì, lǎoshī ānpái dàjiā hé tā yìqǐ zuò huódòng.", "Bạn học mới chuyển đến lúc đầu hơi bị cô lập, giáo viên xếp mọi người cùng hoạt động với bạn."),
      usage("这个村子位置偏远，冬天常常与外界孤立。", "Zhège cūnzi wèizhi piānyuǎn, dōngtiān chángcháng yǔ wàijiè gūlì.", "Ngôi làng này ở xa, mùa đông thường bị cô lập với bên ngoài."),
    ],
    "捍卫|hàn wèi": [
      usage("律师努力捍卫当事人的合法权益。", "Lǜshī nǔlì hànwèi dāngshìrén de héfǎ quányì.", "Luật sư nỗ lực bảo vệ quyền lợi hợp pháp của thân chủ."),
      usage("每个人都应该捍卫自己的隐私和尊严。", "Měi ge rén dōu yīnggāi hànwèi zìjǐ de yǐnsī hé zūnyán.", "Mỗi người nên bảo vệ quyền riêng tư và phẩm giá của mình."),
    ],
    "化验|huà yàn": [
      usage("医生建议先化验血液，再决定用哪种药。", "Yīshēng jiànyì xiān huàyàn xuèyè, zài juédìng yòng nǎ zhǒng yào.", "Bác sĩ khuyên xét nghiệm máu trước rồi quyết định dùng thuốc nào."),
      usage("水质化验结果出来后，工作人员通知居民可以放心饮用。", "Shuǐzhì huàyàn jiéguǒ chūlai hòu, gōngzuò rényuán tōngzhī jūmín kěyǐ fàngxīn yǐnyòng.", "Có kết quả kiểm nghiệm nước, nhân viên thông báo cư dân có thể yên tâm uống."),
    ],
    "机遇|jī yù": [
      usage("这次培训给年轻员工提供了学习新技术的机遇。", "Zhè cì péixùn gěi niánqīng yuángōng tígōng le xuéxí xīn jìshù de jīyù.", "Khóa đào tạo này đem đến cơ hội học kỹ thuật mới cho nhân viên trẻ."),
      usage("出国交换是难得的机遇，她决定认真准备申请材料。", "Chūguó jiāohuàn shì nándé de jīyù, tā juédìng rènzhēn zhǔnbèi shēnqǐng cáiliào.", "Trao đổi ở nước ngoài là cơ hội hiếm có, cô ấy quyết tâm chuẩn bị hồ sơ nghiêm túc."),
    ],
    "兼职|jiān zhí": [
      usage("他在咖啡店兼职，每周工作三个晚上。", "Tā zài kāfēidiàn jiānzhí, měi zhōu gōngzuò sān ge wǎnshang.", "Anh ấy làm bán thời gian ở quán cà phê, mỗi tuần làm ba buổi tối."),
      usage("大学期间她做过家教兼职，赚一些生活费。", "Dàxué qījiān tā zuò guo jiājiào jiānzhí, zhuàn yìxiē shēnghuófèi.", "Thời đại học cô ấy từng làm gia sư bán thời gian để kiếm tiền sinh hoạt."),
    ],
    "结晶|jié jīng": [
      usage("这本书是作者多年研究的结晶。", "Zhè běn shū shì zuòzhě duō nián yánjiū de jiéjīng.", "Cuốn sách này là kết tinh của nhiều năm nghiên cứu của tác giả."),
      usage("冰箱里出现了小小的冰结晶，说明温度太低了。", "Bīngxiāng lǐ chūxiàn le xiǎoxiǎo de bīng jiéjīng, shuōmíng wēndù tài dī le.", "Trong tủ lạnh xuất hiện tinh thể băng nhỏ, chứng tỏ nhiệt độ quá thấp."),
    ],
    "纠纷|jiū fēn": [
      usage("邻居之间的停车纠纷经过调解后解决了。", "Línjū zhījiān de tíngchē jiūfēn jīngguò tiáojiě hòu jiějué le.", "Tranh chấp đỗ xe giữa hàng xóm được giải quyết sau khi hòa giải."),
      usage("这场合同纠纷拖了半年，双方终于同意坐下来谈。", "Zhè chǎng hétong jiūfēn tuō le bàn nián, shuāngfāng zhōngyú tóngyì zuò xiàlai tán.", "Tranh chấp hợp đồng kéo dài nửa năm, cuối cùng hai bên đồng ý ngồi lại nói chuyện."),
    ],
    "考古|kǎo gǔ": [
      usage("考古队在山脚下发现了一座古墓。", "Kǎogǔduì zài shānjiǎo xià fāxiàn le yí zuò gǔmù.", "Đội khảo cổ phát hiện một ngôi mộ cổ dưới chân núi."),
      usage("她从小喜欢考古，希望以后能研究古代城市。", "Tā cóng xiǎo xǐhuan kǎogǔ, xīwàng yǐhòu néng yánjiū gǔdài chéngshì.", "Từ nhỏ cô ấy đã thích khảo cổ, mong sau này nghiên cứu thành phố cổ."),
    ],
    "喇叭|lǎ ba": [
      usage("司机按了一下喇叭，提醒前面的行人注意安全。", "Sījī àn le yíxià lǎba, tíxǐng qiánmiàn de xíngrén zhùyì ānquán.", "Tài xế bấm còi nhắc người đi bộ phía trước chú ý an toàn."),
      usage("教室里的喇叭声音太小，后排学生听不清楚。", "Jiàoshì lǐ de lǎba shēngyīn tài xiǎo, hòupái xuésheng tīng bù qīngchu.", "Loa trong lớp quá nhỏ, học sinh hàng sau nghe không rõ."),
    ],
    "灵感|línggǎn": [
      usage("散步时她突然有了灵感，赶紧回家记下新故事。", "Sànbù shí tā tūrán yǒu le línggǎn, gǎnjǐn huí jiā jì xià xīn gùshi.", "Đang đi dạo cô chợt có cảm hứng, vội về nhà ghi lại câu chuyện mới."),
      usage("这首歌的灵感来自一次海边旅行。", "Zhè shǒu gē de línggǎn láizì yí cì hǎibiān lǚxíng.", "Cảm hứng cho bài hát này đến từ một chuyến đi biển."),
    ],
    "忙碌|mánglù": [
      usage("年底是商店最忙碌的时候，员工常常加班。", "Niándǐ shì shāngdiàn zuì mánglù de shíhou, yuángōng chángcháng jiābān.", "Cuối năm là lúc cửa hàng bận rộn nhất, nhân viên thường tăng ca."),
      usage("虽然生活很忙碌，她还是每天留时间陪孩子。", "Suīrán shēnghuó hěn mánglù, tā háishi měitiān liú shíjiān péi háizi.", "Dù cuộc sống bận rộn, cô ấy vẫn dành thời gian cho con mỗi ngày."),
    ],
    "默默|mòmò": [
      usage("他默默地把桌子擦干净，没有打扰正在开会的人。", "Tā mòmò de bǎ zhuōzi cā gānjìng, méiyǒu dǎrǎo zhèngzài kāihuì de rén.", "Anh ấy lặng lẽ lau sạch bàn, không làm phiền người đang họp."),
      usage("奶奶默默支持我学画画，从来没有催我放弃。", "Nǎinai mòmò zhīchí wǒ xué huàhuà, cónglái méiyǒu cuī wǒ fàngqì.", "Bà âm thầm ủng hộ tôi học vẽ, chưa bao giờ giục tôi bỏ cuộc."),
    ],
    "烹饪|pēngrèn": [
      usage("她喜欢烹饪，周末常为朋友做几道新菜。", "Tā xǐhuan pēngrèn, zhōumò cháng wèi péngyou zuò jǐ dào xīn cài.", "Cô ấy thích nấu nướng, cuối tuần thường làm vài món mới cho bạn bè."),
      usage("这门烹饪课教大家做简单的家常菜。", "Zhè mén pēngrèn kè jiāo dàjiā zuò jiǎndān de jiācháng cài.", "Lớp nấu ăn này dạy mọi người làm món gia đình đơn giản."),
    ],
    "起哄|qǐhòng": [
      usage("老师请大家安静，不要在同学回答时起哄。", "Lǎoshī qǐng dàjiā ānjìng, bú yào zài tóngxué huídá shí qǐhòng.", "Giáo viên yêu cầu mọi người yên lặng, đừng la ó khi bạn trả lời."),
      usage("有人在后排起哄，主持人停下来请他们遵守秩序。", "Yǒu rén zài hòupái qǐhòng, zhǔchírén tíng xiàlai qǐng tāmen zūnshǒu zhìxù.", "Có người gây ồn ở hàng sau, người dẫn dừng lại yêu cầu họ giữ trật tự."),
    ],
    "人家|rénjiā": [
      usage("人家已经等了半个小时，你应该早点儿告诉他们。", "Rénjiā yǐjīng děng le bàn ge xiǎoshí, nǐ yīnggāi zǎodiǎnr gàosu tāmen.", "Người ta đã đợi nửa tiếng rồi, bạn nên báo họ sớm hơn."),
      usage("这户人家住在河边，院子里种了许多花。", "Zhè hù rénjiā zhù zài hébiān, yuànzi lǐ zhòng le xǔduō huā.", "Gia đình này sống bên sông, trong sân trồng rất nhiều hoa."),
    ],
    "设想|shèxiǎng": [
      usage("我们设想了几种情况，提前准备不同的解决办法。", "Wǒmen shèxiǎng le jǐ zhǒng qíngkuàng, tíqián zhǔnbèi bù tóng de jiějué bànfǎ.", "Chúng tôi dự tính vài tình huống và chuẩn bị trước các cách giải quyết khác nhau."),
      usage("这个设想听起来不错，还需要调查顾客是否需要。", "Zhège shèxiǎng tīng qǐlai bú cuò, hái xūyào diàochá gùkè shìfǒu xūyào.", "Ý tưởng này nghe hay, vẫn cần khảo sát xem khách có cần không."),
    ],
    "时光|shíguāng": [
      usage("和老朋友聊天时，快乐的时光仿佛又回来了。", "Hé lǎo péngyou liáotiān shí, kuàilè de shíguāng fǎngfú yòu huílai le.", "Trò chuyện với bạn cũ, khoảng thời gian vui vẻ dường như quay trở lại."),
      usage("时光过得很快，转眼孩子已经长大了。", "Shíguāng guò de hěn kuài, zhuǎnyǎn háizi yǐjīng zhǎng dà le.", "Thời gian trôi nhanh, chớp mắt đứa trẻ đã lớn."),
    ],
    "竖|shù": [
      usage("他把梯子竖在墙边，准备修理屋顶。", "Tā bǎ tīzi shù zài qiángbiān, zhǔnbèi xiūlǐ wūdǐng.", "Anh ấy dựng thang dựa vào tường, chuẩn bị sửa mái nhà."),
      usage("请把这块木板竖起来，靠在门后面。", "Qǐng bǎ zhè kuài mùbǎn shù qǐlai, kào zài mén hòumiàn.", "Hãy dựng tấm ván này lên, tựa vào sau cửa."),
    ],
    "台风|táifēng": [
      usage("台风今晚会经过沿海地区，渔船都回到了港口。", "Táifēng jīnwǎn huì jīngguò yánhǎi dìqū, yúchuán dōu huí dào le gǎngkǒu.", "Bão sẽ đi qua vùng ven biển tối nay, thuyền cá đều trở về cảng."),
      usage("台风过后，街上的树枝和广告牌都需要清理。", "Táifēng guò hòu, jiē shàng de shùzhī hé guǎnggàopái dōu xūyào qīnglǐ.", "Sau bão, cành cây và biển quảng cáo trên phố đều cần dọn dẹp."),
    ],
    "停滞|tíngzhì": [
      usage("如果没有新的订单，工厂的生产可能会停滞。", "Rúguǒ méiyǒu xīn de dìngdān, gōngchǎng de shēngchǎn kěnéng huì tíngzhì.", "Nếu không có đơn hàng mới, sản xuất của nhà máy có thể đình trệ."),
      usage("道路施工让交通一度停滞，公交车晚到了二十分钟。", "Dàolù shīgōng ràng jiāotōng yídù tíngzhì, gōngjiāochē wǎn dào le èrshí fēnzhōng.", "Thi công đường khiến giao thông có lúc tê liệt, xe buýt đến muộn hai mươi phút."),
    ],
    "惋惜|wǎnxī": [
      usage("大家都为他错过决赛感到惋惜。", "Dàjiā dōu wèi tā cuòguò juésài gǎndào wǎnxī.", "Mọi người đều tiếc vì anh ấy bỏ lỡ trận chung kết."),
      usage("她惋惜地看着被雨淋坏的花，决定重新种一盆。", "Tā wǎnxī de kànzhe bèi yǔ lín huài de huā, juédìng chóngxīn zhòng yì pén.", "Cô tiếc nuối nhìn chậu hoa bị mưa làm hỏng rồi quyết định trồng lại."),
    ],
    "无知|wúzhī": [
      usage("承认自己的无知并不可怕，愿意学习才重要。", "Chéngrèn zìjǐ de wúzhī bìng bù kěpà, yuànyì xuéxí cái zhòngyào.", "Thừa nhận sự thiếu hiểu biết không đáng sợ, sẵn lòng học mới quan trọng."),
      usage("由于无知，他差点儿相信了网上的假消息。", "Yóuyú wúzhī, tā chàdiǎnr xiāngxìn le wǎngshàng de jiǎ xiāoxi.", "Vì thiếu hiểu biết, anh ấy suýt tin tin giả trên mạng."),
    ],
    "相辅相成|xiāngfǔ xiāngchéng": [
      usage("理论和实践相辅相成，缺少任何一方面都不行。", "Lǐlùn hé shíjiàn xiāngfǔxiāngchéng, quēshǎo rènhé yì fāngmiàn dōu bù xíng.", "Lý thuyết và thực hành bổ trợ lẫn nhau, thiếu mặt nào cũng không được."),
      usage("阅读和写作相辅相成，多读书能帮助你写得更好。", "Yuèdú hé xiězuò xiāngfǔxiāngchéng, duō dú shū néng bāngzhù nǐ xiě de gèng hǎo.", "Đọc và viết hỗ trợ lẫn nhau, đọc nhiều giúp bạn viết tốt hơn."),
    ],
    "兴旺|xīngwàng": [
      usage("市场恢复以后，这条街的生意又兴旺起来了。", "Shìchǎng huīfù yǐhòu, zhè tiáo jiē de shēngyi yòu xīngwàng qǐlai le.", "Sau khi thị trường phục hồi, việc kinh doanh trên phố này lại phát đạt."),
      usage("村里的养蜂业十分兴旺，蜂蜜卖到了外地。", "Cūn lǐ de yǎngfēngyè shífēn xīngwàng, fēngmì mài dào le wàidì.", "Nghề nuôi ong trong làng rất phát đạt, mật ong được bán đi nơi khác."),
    ],
    "压缩|yāsuō": [
      usage("为了赶上火车，我们压缩了在博物馆参观的时间。", "Wèile gǎn shàng huǒchē, wǒmen yāsuō le zài bówùguǎn cānguān de shíjiān.", "Để kịp tàu, chúng tôi rút ngắn thời gian tham quan bảo tàng."),
      usage("这台电脑能把大文件压缩后再发送。", "Zhè tái diànnǎo néng bǎ dà wénjiàn yāsuō hòu zài fāsòng.", "Máy tính này có thể nén tệp lớn rồi gửi đi."),
    ],
    "依赖|yīlài": [
      usage("孩子不能什么事都依赖父母，也要学着自己做决定。", "Háizi bù néng shénme shì dōu yīlài fùmǔ, yě yào xuézhe zìjǐ zuò juédìng.", "Trẻ không thể việc gì cũng dựa vào bố mẹ, cũng cần học cách tự quyết định."),
      usage("这家小店依赖附近居民的支持，生意才能继续下去。", "Zhè jiā xiǎodiàn yīlài fùjìn jūmín de zhīchí, shēngyi cái néng jìxù xiàqù.", "Cửa hàng nhỏ này dựa vào sự ủng hộ của cư dân gần đó mới tiếp tục kinh doanh được."),
    ],
    "涌现|yǒngxiàn": [
      usage("比赛中涌现出许多年轻的优秀选手。", "Bǐsài zhōng yǒngxiàn chū xǔduō niánqīng de yōuxiù xuǎnshǒu.", "Nhiều vận động viên trẻ xuất sắc đã xuất hiện trong cuộc thi."),
      usage("新技术不断涌现，工厂也需要及时更新设备。", "Xīn jìshù búduàn yǒngxiàn, gōngchǎng yě xūyào jíshí gēngxīn shèbèi.", "Công nghệ mới liên tục xuất hiện, nhà máy cũng cần kịp thời cập nhật thiết bị."),
    ],
    "酝酿|yùnniàng": [
      usage("团队正在酝酿新的活动计划，月底会公布细节。", "Tuánduì zhèngzài yùnniàng xīn de huódòng jìhuà, yuèdǐ huì gōngbù xìjié.", "Nhóm đang ấp ủ kế hoạch hoạt động mới, cuối tháng sẽ công bố chi tiết."),
      usage("经过几个月酝酿，这部电影终于开始拍摄。", "Jīngguò jǐ ge yuè yùnniàng, zhè bù diànyǐng zhōngyú kāishǐ pāishè.", "Sau vài tháng chuẩn bị, bộ phim cuối cùng cũng bắt đầu quay."),
    ],
    "占领|zhànlǐng": [
      usage("军队占领了山顶，控制了通往村子的道路。", "Jūnduì zhànlǐng le shāndǐng, kòngzhì le tōngwǎng cūnzi de dàolù.", "Quân đội chiếm đóng đỉnh núi và kiểm soát đường vào làng."),
      usage("这款手机占领了很大的市场份额，销量一直不错。", "Zhè kuǎn shǒujī zhànlǐng le hěn dà de shìchǎng fèn'é, xiāoliàng yìzhí bú cuò.", "Mẫu điện thoại này chiếm thị phần lớn, doanh số luôn khá tốt."),
    ],
    "正负|zhèngfù": [
      usage("实验报告要记录正负两种结果，不能只写成功的部分。", "Shíyàn bàogào yào jìlù zhèngfù liǎng zhǒng jiéguǒ, bù néng zhǐ xiě chénggōng de bùfen.", "Báo cáo thí nghiệm cần ghi cả kết quả dương và âm, không chỉ viết phần thành công."),
      usage("电池的正负两极不能接反，否则设备无法工作。", "Diànchí de zhèngfù liǎng jí bù néng jiē fǎn, fǒuzé shèbèi wúfǎ gōngzuò.", "Không được nối ngược hai cực dương âm của pin, nếu không thiết bị không hoạt động."),
    ],
    "肿瘤|zhǒngliú": [
      usage("医生发现肿瘤后，建议病人尽快做进一步检查。", "Yīshēng fāxiàn zhǒngliú hòu, jiànyì bìngrén jǐnkuài zuò jìnyíbù jiǎnchá.", "Sau khi phát hiện khối u, bác sĩ khuyên bệnh nhân sớm kiểm tra thêm."),
      usage("早期发现肿瘤有助于医生选择合适的治疗办法。", "Zǎoqī fāxiàn zhǒngliú yǒuzhù yú yīshēng xuǎnzé héshì de zhìliáo bànfǎ.", "Phát hiện khối u sớm giúp bác sĩ chọn cách điều trị phù hợp."),
    ],
    "壮观|zhuàngguān": [
      usage("日出时云海十分壮观，大家都拿出相机拍照。", "Rìchū shí yúnhǎi shífēn zhuàngguān, dàjiā dōu ná chū xiàngjī pāizhào.", "Biển mây lúc mặt trời mọc vô cùng hùng vĩ, mọi người đều lấy máy ảnh chụp."),
      usage("从山顶看瀑布，水流落下的景象非常壮观。", "Cóng shāndǐng kàn pùbù, shuǐliú luò xià de jǐngxiàng fēicháng zhuàngguān.", "Nhìn thác từ đỉnh núi, cảnh dòng nước đổ xuống rất hùng vĩ."),
    ],
  },
  15: {
    "山脉|shānmài": [
      usage("这条山脉横跨几个省，里面有许多珍稀动物。", "Zhè tiáo shānmài héngkuà jǐ ge shěng, lǐmiàn yǒu xǔduō zhēnxī dòngwù.", "Dãy núi này kéo dài qua vài tỉnh, có nhiều động vật quý hiếm."),
      usage("飞机飞过山脉时，乘客从窗户看见了雪峰。", "Fēijī fēi guò shānmài shí, chéngkè cóng chuānghu kànjiàn le xuěfēng.", "Khi máy bay bay qua dãy núi, hành khách nhìn thấy đỉnh tuyết qua cửa sổ."),
    ],
    "雕刻|diāo kè": [
      usage("工匠在木板上雕刻花纹，准备做成一扇屏风。", "Gōngjiàng zài mùbǎn shàng diāokè huāwén, zhǔnbèi zuò chéng yí shàn píngfēng.", "Thợ thủ công khắc hoa văn lên tấm gỗ, chuẩn bị làm bình phong."),
      usage("这尊雕像是用石头雕刻出来的。", "Zhè zūn diāoxiàng shì yòng shítou diāokè chūlai de.", "Bức tượng này được điêu khắc từ đá."),
    ],
    "干旱|gān hàn": [
      usage("连续几个月干旱，村里的水库已经快见底了。", "Liánxù jǐ ge yuè gānhàn, cūn lǐ de shuǐkù yǐjīng kuài jiàn dǐ le.", "Hạn hán liên tục vài tháng khiến hồ chứa trong làng gần cạn."),
      usage("干旱影响了庄稼的生长，农民盼着早点儿下雨。", "Gānhàn yǐngxiǎng le zhuāngjia de shēngzhǎng, nóngmín pànzhe zǎodiǎnr xià yǔ.", "Hạn hán ảnh hưởng đến cây trồng, nông dân mong trời sớm mưa."),
    ],
    "耕地|gēng dì": [
      usage("农民每天清早就下地耕地，准备种上新一季的庄稼。", "Nóngmín měitiān qīngzǎo jiù xià dì gēngdì, zhǔnbèi zhòng shàng xīn yí jì de zhuāngjia.", "Nông dân sáng sớm đã ra đồng cày đất, chuẩn bị trồng vụ mới."),
      usage("这片耕地很肥沃，种什么蔬菜都长得好。", "Zhè piàn gēngdì hěn féiwò, zhòng shénme shūcài dōu zhǎng de hǎo.", "Mảnh đất canh tác này rất màu mỡ, trồng rau gì cũng tốt."),
    ],
    "庄稼|zhuāng jià": [
      usage("雨水不足，田里的庄稼长得比往年慢。", "Yǔshuǐ bù zú, tián lǐ de zhuāngjia zhǎng de bǐ wǎngnián màn.", "Mưa không đủ nên cây trồng ngoài đồng phát triển chậm hơn năm ngoái."),
      usage("秋天到了，村民们忙着收割庄稼。", "Qiūtiān dào le, cūnmínmen mángzhe shōugē zhuāngjia.", "Mùa thu đến, dân làng bận rộn thu hoạch mùa màng."),
    ],
    "枯萎|kū wěi": [
      usage("花忘了浇水，几天以后就枯萎了。", "Huā wàng le jiāo shuǐ, jǐ tiān yǐhòu jiù kūwěi le.", "Hoa bị quên tưới nước, vài ngày sau đã héo úa."),
      usage("天气太热，路边的小草也开始枯萎。", "Tiānqì tài rè, lùbiān de xiǎocǎo yě kāishǐ kūwěi.", "Thời tiết quá nóng, cỏ nhỏ ven đường cũng bắt đầu khô héo."),
    ],
    "牲畜|shēngchù": [
      usage("牧民把牲畜赶到山坡上，让它们吃新鲜的草。", "Mùmín bǎ shēngchù gǎn dào shānpō shàng, ràng tāmen chī xīnxiān de cǎo.", "Người chăn thả lùa gia súc lên sườn đồi cho ăn cỏ tươi."),
      usage("冬天来临以前，村民要为牲畜准备足够的饲料。", "Dōngtiān láilín yǐqián, cūnmín yào wèi shēngchù zhǔnbèi zúgòu de sìliào.", "Trước khi mùa đông đến, dân làng cần chuẩn bị đủ thức ăn cho gia súc."),
    ],
    "梯田|tī tián": [
      usage("山上的梯田一层一层向上延伸，远远看去很壮观。", "Shān shàng de tītián yì céng yì céng xiàng shàng yánshēn, yuǎnyuǎn kàn qù hěn zhuàngguān.", "Ruộng bậc thang trên núi kéo dài từng tầng lên cao, nhìn xa rất hùng vĩ."),
      usage("雨季时，梯田里的水映着天空和山峰。", "Yǔjì shí, tītián lǐ de shuǐ yìngzhe tiānkōng hé shānfēng.", "Mùa mưa, nước trong ruộng bậc thang phản chiếu trời và núi."),
    ],
    "壮丽|zhuànglì": [
      usage("日出时整条山脉呈现出壮丽的景色。", "Rìchū shí zhěng tiáo shānmài chéngxiàn chū zhuànglì de jǐngsè.", "Lúc mặt trời mọc, cả dãy núi hiện ra với cảnh sắc tráng lệ."),
      usage("站在高处看瀑布，眼前的景象十分壮丽。", "Zhàn zài gāochù kàn pùbù, yǎnqián de jǐngxiàng shífēn zhuànglì.", "Đứng trên cao nhìn thác, cảnh trước mắt vô cùng tráng lệ."),
    ],
    "依旧|yījiù": [
      usage("多年过去，这座老房子依旧保存得很好。", "Duō nián guòqù, zhè zuò lǎo fángzi yījiù bǎocún de hěn hǎo.", "Nhiều năm trôi qua, căn nhà cũ này vẫn được bảo tồn tốt."),
      usage("雨停以后，山路依旧很滑，大家走得特别慢。", "Yǔ tíng yǐhòu, shānlù yījiù hěn huá, dàjiā zǒu de tèbié màn.", "Mưa tạnh rồi mà đường núi vẫn trơn, mọi người đi rất chậm."),
    ],
    "峡谷|xiágǔ": [
      usage("河水从峡谷中间流过，两边都是陡峭的山壁。", "Héshuǐ cóng xiágǔ zhōngjiān liú guò, liǎngbiān dōu shì dǒuqiào de shānbì.", "Nước sông chảy qua giữa hẻm núi, hai bên đều là vách núi dốc."),
      usage("游客站在峡谷边的观景台上拍照。", "Yóukè zhàn zài xiágǔ biān de guānjǐngtái shàng pāizhào.", "Du khách đứng trên đài ngắm cảnh bên hẻm núi chụp ảnh."),
    ],
    "铺|pū": [
      usage("工人把石板铺在小路上，方便游客走路。", "Gōngrén bǎ shíbǎn pū zài xiǎolù shàng, fāngbiàn yóukè zǒulù.", "Công nhân lát đá trên đường nhỏ để du khách dễ đi."),
      usage("她先把桌布铺平，再把碗筷放好。", "Tā xiān bǎ zhuōbù pū píng, zài bǎ wǎnkuài fàng hǎo.", "Cô ấy trải khăn bàn cho phẳng trước rồi xếp bát đũa."),
    ],
    "卷|juǎn": [
      usage("风把海边的宣传画卷了起来，工作人员重新贴好。", "Fēng bǎ hǎibiān de xuānchuánhuà juǎn le qǐlai, gōngzuò rényuán chóngxīn tiē hǎo.", "Gió cuốn tấm áp phích ven biển lên, nhân viên dán lại cho phẳng."),
      usage("她把地图卷起来放进背包，准备继续爬山。", "Tā bǎ dìtú juǎn qǐlai fàng jìn bèibāo, zhǔnbèi jìxù páshān.", "Cô ấy cuộn bản đồ bỏ vào ba lô, chuẩn bị tiếp tục leo núi."),
    ],
    "蔚蓝|wèi lán": [
      usage("晴天时，海面呈现出蔚蓝的颜色。", "Qíngtiān shí, hǎimiàn chéngxiàn chū wèilán de yánsè.", "Trời nắng, mặt biển hiện lên màu xanh thẳm."),
      usage("孩子在纸上画了蔚蓝的天空和白色的帆船。", "Háizi zài zhǐ shàng huà le wèilán de tiānkōng hé báisè de fānchuán.", "Đứa trẻ vẽ bầu trời xanh thẳm và chiếc thuyền buồm trắng lên giấy."),
    ],
    "漂浮|piāofú": [
      usage("湖面上漂浮着几片落叶，风一吹就慢慢移动。", "Húmiàn shàng piāofúzhe jǐ piàn luòyè, fēng yì chuī jiù mànmàn yídòng.", "Vài chiếc lá rụng trôi nổi trên mặt hồ, gió thổi là chậm rãi di chuyển."),
      usage("救生圈漂浮在水面上，孩子抓住它游回岸边。", "Jiùshēngquān piāofú zài shuǐmiàn shàng, háizi zhuāzhù tā yóu huí ànbiān.", "Phao cứu sinh nổi trên mặt nước, đứa trẻ bám vào và bơi về bờ."),
    ],
    "摇摆|yáobǎi": [
      usage("风一吹，树枝上的灯笼就轻轻摇摆。", "Fēng yì chuī, shùzhī shàng de dēnglong jiù qīngqīng yáobǎi.", "Gió vừa thổi, đèn lồng trên cành cây khẽ đung đưa."),
      usage("小船在浪里摇摆，乘客都坐稳了不敢站起来。", "Xiǎochuán zài làng lǐ yáobǎi, chéngkè dōu zuò wěn le bù gǎn zhàn qǐlai.", "Thuyền nhỏ chòng chành trên sóng, hành khách ngồi yên không dám đứng lên."),
    ],
    "衬托|chèn tuō": [
      usage("深色的窗帘衬托出白墙的明亮。", "Shēnsè de chuānglián chèntuō chū báiqiáng de míngliàng.", "Rèm tối màu làm nổi bật vẻ sáng của bức tường trắng."),
      usage("简单的背景衬托出雕塑的精致细节。", "Jiǎndān de bèijǐng chèntuō chū diāosù de jīngzhì xìjié.", "Phông nền đơn giản tôn lên chi tiết tinh xảo của tác phẩm điêu khắc."),
    ],
    "盘旋|pánxuán": [
      usage("几只鹰在山谷上空盘旋，寻找合适的地方落下。", "Jǐ zhī yīng zài shāngǔ shàngkōng pánxuán, xúnzhǎo héshì de dìfang luò xià.", "Vài con đại bàng lượn vòng trên thung lũng, tìm chỗ thích hợp để đáp xuống."),
      usage("直升机在医院上方盘旋了一会儿，才找到降落点。", "Zhíshēngjī zài yīyuàn shàngfāng pánxuán le yíhuìr, cái zhǎodào jiàngluòdiǎn.", "Trực thăng bay vòng phía trên bệnh viện một lúc mới tìm được điểm hạ cánh."),
    ],
    "海拔|hǎi bá": [
      usage("这座村子的海拔很高，夏天也比较凉快。", "Zhè zuò cūnzi de hǎibá hěn gāo, xiàtiān yě bǐjiào liángkuai.", "Độ cao so với mực biển của làng này khá lớn, mùa hè cũng mát."),
      usage("海拔每升高一千米，气温就会下降一些。", "Hǎibá měi shēnggāo yì qiān mǐ, qìwēn jiù huì xiàjiàng yìxiē.", "Cứ lên cao thêm một nghìn mét so với mực biển, nhiệt độ lại giảm một chút."),
    ],
    "瀑布|pùbù": [
      usage("雨季的瀑布水量很大，声音远远就能听见。", "Yǔjì de pùbù shuǐliàng hěn dà, shēngyīn yuǎnyuǎn jiù néng tīngjiàn.", "Thác vào mùa mưa có lượng nước lớn, từ xa đã nghe thấy tiếng."),
      usage("我们沿着山路走了半小时，终于看到了瀑布。", "Wǒmen yánzhe shānlù zǒu le bàn ge xiǎoshí, zhōngyú kàndào le pùbù.", "Chúng tôi đi dọc đường núi nửa giờ, cuối cùng nhìn thấy thác nước."),
    ],
    "败坏|bài huài": [
      usage("谣言败坏了他的名声，他只好公开说明事实。", "Yáoyán bàihuài le tā de míngshēng, tā zhǐhǎo gōngkāi shuōmíng shìshí.", "Tin đồn làm hoen ố danh tiếng anh ấy, anh đành công khai giải thích sự thật."),
      usage("纵容舞弊只会败坏公司的风气，领导决定严肃处理。", "Zòngróng wǔbì zhǐ huì bàihuài gōngsī de fēngqì, lǐngdǎo juédìng yánsù chǔlǐ.", "Dung túng gian lận chỉ làm hỏng nề nếp công ty, lãnh đạo quyết định xử lý nghiêm."),
    ],
    "本人|běn rén": [
      usage("报名表要由本人签名，不能让别人代签。", "Bàomíngbiǎo yào yóu běnrén qiānmíng, bù néng ràng biérén dài qiān.", "Người đăng ký phải tự ký vào đơn, không thể nhờ người khác ký thay."),
      usage("本人已经收到通知，会按时参加明天的会议。", "Běnrén yǐjīng shōudào tōngzhī, huì ànshí cānjiā míngtiān de huìyì.", "Tôi đã nhận được thông báo và sẽ tham dự cuộc họp ngày mai đúng giờ."),
    ],
    "拨打|bō dǎ": [
      usage("遇到紧急情况，请马上拨打报警电话。", "Yùdào jǐnjí qíngkuàng, qǐng mǎshàng bōdǎ bàojǐng diànhuà.", "Gặp tình huống khẩn cấp, hãy gọi số báo cảnh sát ngay."),
      usage("我拨打了旅馆的电话，确认他们还留着房间。", "Wǒ bōdǎ le lǚguǎn de diànhuà, quèrèn tāmen hái liúzhe fángjiān.", "Tôi gọi điện cho khách sạn để xác nhận họ vẫn giữ phòng."),
    ],
    "灿烂|càn làn": [
      usage("清晨的阳光灿烂，照亮了整个山谷。", "Qīngchén de yángguāng cànlàn, zhàoliàng le zhěng ge shāngǔ.", "Nắng sớm rực rỡ, chiếu sáng cả thung lũng."),
      usage("她脸上露出灿烂的笑容，大家也跟着高兴起来。", "Tā liǎn shàng lùchū cànlàn de xiàoróng, dàjiā yě gēnzhe gāoxìng qǐlai.", "Nụ cười rạng rỡ hiện trên mặt cô ấy, mọi người cũng vui theo."),
    ],
    "沉着|chén zhuó": [
      usage("比赛最后一分钟，他依然沉着地完成了传球。", "Bǐsài zuìhòu yì fēnzhōng, tā yīrán chénzhuó de wánchéng le chuánqiú.", "Phút cuối trận đấu, anh ấy vẫn bình tĩnh chuyền bóng thành công."),
      usage("遇到机器故障时，他沉着地检查线路，很快找到了原因。", "Yùdào jīqì gùzhàng shí, tā chénzhuó de jiǎnchá xiànlù, hěn kuài zhǎodào le yuányīn.", "Khi máy móc gặp sự cố, anh ấy bình tĩnh kiểm tra đường dây và nhanh chóng tìm ra nguyên nhân."),
    ],
    "传单|chuán dān": [
      usage("志愿者在地铁站发传单，介绍周末的环保活动。", "Zhìyuànzhě zài dìtiězhàn fā chuándān, jièshào zhōumò de huánbǎo huódòng.", "Tình nguyện viên phát tờ rơi ở ga tàu, giới thiệu hoạt động môi trường cuối tuần."),
      usage("这张传单上有新餐厅的地址和营业时间。", "Zhè zhāng chuándān shàng yǒu xīn cāntīng de dìzhǐ hé yíngyè shíjiān.", "Tờ rơi này có địa chỉ và giờ mở cửa của nhà hàng mới."),
    ],
    "当面|dāng miàn": [
      usage("有不同意见最好当面说清楚，别在网上吵架。", "Yǒu bù tóng yìjiàn zuìhǎo dāngmiàn shuō qīngchu, bié zài wǎngshàng chǎojià.", "Có ý kiến khác nhau thì tốt nhất nói rõ trực tiếp, đừng cãi nhau trên mạng."),
      usage("她当面向老师道歉，也解释了迟到的原因。", "Tā dāngmiàn xiàng lǎoshī dàoqiàn, yě jiěshì le chídào de yuányīn.", "Cô ấy xin lỗi thầy trực tiếp và giải thích lý do đến muộn."),
    ],
    "额外|é wài": [
      usage("这次维修没有额外收费，费用已经包括在合同里。", "Zhè cì wéixiū méiyǒu éwài shōufèi, fèiyòng yǐjīng bāokuò zài hétong lǐ.", "Lần sửa chữa này không thu thêm phí, chi phí đã gồm trong hợp đồng."),
      usage("完成作业后，老师又给了我们几道额外的练习题。", "Wánchéng zuòyè hòu, lǎoshī yòu gěi le wǒmen jǐ dào éwài de liànxítí.", "Làm xong bài tập, giáo viên còn cho chúng tôi vài bài luyện thêm."),
    ],
    "纺织|fǎng zhī": [
      usage("这座城市以前以纺织业闻名，现在发展了许多新产业。", "Zhè zuò chéngshì yǐqián yǐ fǎngzhīyè wénmíng, xiànzài fāzhǎn le xǔduō xīn chǎnyè.", "Thành phố này trước kia nổi tiếng về dệt may, nay phát triển nhiều ngành mới."),
      usage("工厂使用新的纺织机器，布料做得更细致了。", "Gōngchǎng shǐyòng xīn de fǎngzhī jīqì, bùliào zuò de gèng xìzhì le.", "Nhà máy dùng máy dệt mới, vải làm ra tinh xảo hơn."),
    ],
    "敷衍|fū yǎn": [
      usage("做报告不能敷衍了事，数据要认真核对。", "Zuò bàogào bù néng fūyǎn liǎoshì, shùjù yào rènzhēn héduì.", "Làm báo cáo không thể qua loa, số liệu cần đối chiếu kỹ."),
      usage("他没有敷衍我的问题，而是耐心解释了半天。", "Tā méiyǒu fūyǎn wǒ de wèntí, ér shì nàixīn jiěshì le bàn tiān.", "Anh ấy không trả lời qua loa mà kiên nhẫn giải thích rất lâu."),
    ],
    "稿件|gǎo jiàn": [
      usage("编辑看完稿件后，建议作者把结尾写得更清楚。", "Biānjí kàn wán gǎojiàn hòu, jiànyì zuòzhě bǎ jiéwěi xiě de gèng qīngchu.", "Biên tập viên đọc xong bản thảo, khuyên tác giả viết đoạn kết rõ hơn."),
      usage("请把稿件发给我，我明天中午以前会修改好。", "Qǐng bǎ gǎojiàn fā gěi wǒ, wǒ míngtiān zhōngwǔ yǐqián huì xiūgǎi hǎo.", "Hãy gửi bản thảo cho tôi, trước trưa mai tôi sẽ sửa xong."),
    ],
    "航空|háng kōng": [
      usage("航空公司增加了直飞航班，旅客不用中途换飞机。", "Hángkōng gōngsī zēngjiā le zhífēi hángbān, lǚkè bú yòng zhōngtú huàn fēijī.", "Hãng hàng không tăng chuyến bay thẳng, hành khách không cần đổi máy bay giữa đường."),
      usage("她在航空领域工作多年，熟悉机场的运行流程。", "Tā zài hángkōng lǐngyù gōngzuò duō nián, shúxī jīchǎng de yùnxíng liúchéng.", "Cô ấy làm việc trong ngành hàng không nhiều năm, thông thạo quy trình sân bay."),
    ],
    "怀孕|huái yùn": [
      usage("她怀孕以后开始注意休息，也调整了饮食。", "Tā huáiyùn yǐhòu kāishǐ zhùyì xiūxi, yě tiáozhěng le yǐnshí.", "Sau khi mang thai, cô ấy chú ý nghỉ ngơi và điều chỉnh chế độ ăn."),
      usage("怀孕期间如果觉得不舒服，应该及时告诉医生。", "Huáiyùn qījiān rúguǒ juéde bù shūfu, yīnggāi jíshí gàosu yīshēng.", "Trong thai kỳ nếu cảm thấy không khỏe thì nên báo bác sĩ kịp thời."),
    ],
    "机智|jī zhì": [
      usage("她机智地回答了记者的问题，没有泄露公司的计划。", "Tā jīzhì de huídá le jìzhě de wèntí, méiyǒu xièlòu gōngsī de jìhuà.", "Cô ấy trả lời phóng viên khéo léo, không tiết lộ kế hoạch công ty."),
      usage("司机机智地绕开了积水路段，避免汽车熄火。", "Sījī jīzhì de ràokāi le jīshuǐ lùduàn, bìmiǎn qìchē xīhuǒ.", "Tài xế nhanh trí tránh đoạn đường ngập, giúp xe không chết máy."),
    ],
    "拣|jiǎn": [
      usage("她在市场里拣了几个新鲜的苹果。", "Tā zài shìchǎng lǐ jiǎn le jǐ ge xīnxiān de píngguǒ.", "Cô ấy chọn vài quả táo tươi ở chợ."),
      usage("请把地上的玻璃片拣起来，别让孩子踩到。", "Qǐng bǎ dìshang de bōlipiàn jiǎn qǐlai, bié ràng háizi cǎi dào.", "Hãy nhặt mảnh kính dưới đất lên, đừng để trẻ giẫm phải."),
    ],
    "结局|jié jú": [
      usage("这部小说的结局出人意料，读者都很喜欢。", "Zhè bù xiǎoshuō de jiéjú chū rén yìliào, dúzhě dōu hěn xǐhuan.", "Kết cục cuốn tiểu thuyết này bất ngờ, độc giả đều thích."),
      usage("故事有一个圆满的结局，大家终于和好了。", "Gùshi yǒu yí ge yuánmǎn de jiéjú, dàjiā zhōngyú hé hǎo le.", "Câu chuyện có kết thúc viên mãn, cuối cùng mọi người đã làm hòa."),
    ],
    "纠正|jiū zhèng": [
      usage("老师及时纠正了我的发音，我又读了一遍。", "Lǎoshī jíshí jiūzhèng le wǒ de fāyīn, wǒ yòu dú le yí biàn.", "Giáo viên sửa phát âm cho tôi kịp thời, tôi đọc lại một lần nữa."),
      usage("发现地址写错以后，他马上联系快递员纠正信息。", "Fāxiàn dìzhǐ xiě cuò yǐhòu, tā mǎshàng liánxì kuàidìyuán jiūzhèng xìnxī.", "Phát hiện ghi sai địa chỉ, anh lập tức liên hệ nhân viên giao hàng sửa thông tin."),
    ],
    "考核|kǎo hé": [
      usage("公司每年考核员工的工作表现，并安排培训。", "Gōngsī měi nián kǎohé yuángōng de gōngzuò biǎoxiàn, bìng ānpái péixùn.", "Công ty đánh giá thành tích làm việc của nhân viên hàng năm và sắp xếp đào tạo."),
      usage("期末考核包括口语、听力和一篇短文写作。", "Qīmò kǎohé bāokuò kǒuyǔ, tīnglì hé yì piān duǎnwén xiězuò.", "Bài đánh giá cuối kỳ gồm nói, nghe và một bài viết ngắn."),
    ],
    "伶俐|línglì": [
      usage("这个孩子聪明伶俐，第一次见面就记住了大家的名字。", "Zhège háizi cōngming línglì, dì-yī cì jiànmiàn jiù jìzhù le dàjiā de míngzi.", "Đứa trẻ này lanh lợi, lần đầu gặp đã nhớ tên mọi người."),
      usage("她口齿伶俐，能把复杂的想法讲得很清楚。", "Tā kǒuchǐ línglì, néng bǎ fùzá de xiǎngfǎ jiǎng de hěn qīngchu.", "Cô ấy ăn nói lưu loát, có thể giải thích ý tưởng phức tạp rất rõ."),
    ],
    "茫茫|mángmáng": [
      usage("站在海边望向茫茫大海，我突然想起了家人。", "Zhàn zài hǎibiān wàng xiàng mángmáng dàhǎi, wǒ tūrán xiǎngqǐ le jiārén.", "Đứng bên biển nhìn đại dương mênh mông, tôi chợt nhớ gia đình."),
      usage("茫茫雪地里只有一条小路通向村子。", "Mángmáng xuědì lǐ zhǐ yǒu yì tiáo xiǎolù tōngxiàng cūnzi.", "Giữa vùng tuyết mênh mông chỉ có một con đường nhỏ dẫn vào làng."),
    ],
    "母语|mǔyǔ": [
      usage("虽然他在国外生活多年，母语说得还是很流利。", "Suīrán tā zài guówài shēnghuó duō nián, mǔyǔ shuō de háishi hěn liúlì.", "Dù sống ở nước ngoài nhiều năm, anh ấy vẫn nói tiếng mẹ đẻ rất lưu loát."),
      usage("孩子先学会母语，再开始学习其他语言。", "Háizi xiān xuéhuì mǔyǔ, zài kāishǐ xuéxí qítā yǔyán.", "Trẻ học tiếng mẹ đẻ trước rồi mới bắt đầu học ngôn ngữ khác."),
    ],
    "批发|pīfā": [
      usage("这家商店从工厂批发日用品，再卖给附近的小店。", "Zhè jiā shāngdiàn cóng gōngchǎng pīfā rìyòngpǐn, zài mài gěi fùjìn de xiǎodiàn.", "Cửa hàng này mua buôn hàng thiết yếu từ nhà máy rồi bán cho tiệm nhỏ gần đó."),
      usage("水果批发市场每天清晨就开始营业。", "Shuǐguǒ pīfā shìchǎng měitiān qīngchén jiù kāishǐ yíngyè.", "Chợ bán buôn trái cây bắt đầu hoạt động từ sáng sớm mỗi ngày."),
    ],
    "启事|qǐshì": [
      usage("学校门口贴着一张寻物启事，想找回丢失的书包。", "Xuéxiào ménkǒu tiēzhe yì zhāng xúnwù qǐshì, xiǎng zhǎohuí diūshī de shūbāo.", "Trước cổng trường dán thông báo tìm đồ thất lạc, muốn tìm lại chiếc cặp."),
      usage("报纸上的招聘启事写明了工作时间和要求。", "Bàozhǐ shàng de zhāopìn qǐshì xiěmíng le gōngzuò shíjiān hé yāoqiú.", "Thông báo tuyển dụng trên báo ghi rõ giờ làm và yêu cầu."),
    ],
    "倾向|qīngxiàng": [
      usage("调查显示，年轻人更倾向于网上购物。", "Diàochá xiǎnshì, niánqīngrén gèng qīngxiàng yú wǎngshàng gòuwù.", "Khảo sát cho thấy người trẻ có xu hướng mua sắm trực tuyến hơn."),
      usage("经理倾向于先听取员工的意见，再作决定。", "Jīnglǐ qīngxiàng yú xiān tīngqǔ yuángōng de yìjiàn, zài zuò juédìng.", "Quản lý có khuynh hướng nghe ý kiến nhân viên trước rồi mới quyết định."),
    ],
    "人间|rénjiān": [
      usage("春天来了，人间到处都是新绿和花香。", "Chūntiān lái le, rénjiān dàochù dōu shì xīnlǜ hé huāxiāng.", "Xuân đến, khắp thế gian đâu đâu cũng có sắc xanh non và hương hoa."),
      usage("她相信人间有很多善意，愿意主动帮助陌生人。", "Tā xiāngxìn rénjiān yǒu hěn duō shànyì, yuànyì zhǔdòng bāngzhù mòshēngrén.", "Cô ấy tin rằng trên đời có nhiều lòng tốt và sẵn lòng giúp người lạ."),
    ],
    "设置|shèzhì": [
      usage("你可以在手机里设置闹钟，免得早上迟到。", "Nǐ kěyǐ zài shǒujī lǐ shèzhì nàozhōng, miǎnde zǎoshang chídào.", "Bạn có thể cài báo thức trên điện thoại để khỏi đi muộn buổi sáng."),
      usage("工作人员在入口处设置了指示牌，方便游客找路。", "Gōngzuò rényuán zài rùkǒu chù shèzhì le zhǐshìpái, fāngbiàn yóukè zhǎo lù.", "Nhân viên đặt biển chỉ dẫn ở lối vào để du khách dễ tìm đường."),
    ],
    "实惠|shíhuì": [
      usage("这家饭店价格实惠，菜的分量也很足。", "Zhè jiā fàndiàn jiàgé shíhuì, cài de fènliàng yě hěn zú.", "Nhà hàng này giá phải chăng, phần ăn cũng đầy đặn."),
      usage("趁打折买生活用品比较实惠，可以省下不少钱。", "Chèn dǎzhé mǎi shēnghuó yòngpǐn bǐjiào shíhuì, kěyǐ shěng xià bù shǎo qián.", "Mua đồ sinh hoạt lúc giảm giá khá lợi, có thể tiết kiệm nhiều tiền."),
    ],
    "束|shù": [
      usage("花店把一束鲜花包好，准备送到医院。", "Huādiàn bǎ yí shù xiānhuā bāo hǎo, zhǔnbèi sòng dào yīyuàn.", "Tiệm hoa gói một bó hoa tươi để mang đến bệnh viện."),
      usage("阳光从云层里射出一束光，照亮了山顶。", "Yángguāng cóng yúncéng lǐ shè chū yí shù guāng, zhàoliàng le shāndǐng.", "Ánh nắng xuyên qua tầng mây thành một tia sáng chiếu lên đỉnh núi."),
    ],
    "泰斗|tàidǒu": [
      usage("这位医学泰斗退休以后，仍然指导年轻医生。", "Zhè wèi yīxué tàidǒu tuìxiū yǐhòu, réngrán zhǐdǎo niánqīng yīshēng.", "Vị bậc thầy y học này dù nghỉ hưu vẫn hướng dẫn bác sĩ trẻ."),
      usage("他是书法界的泰斗，许多学生专程来向他请教。", "Tā shì shūfǎjiè de tàidǒu, xǔduō xuésheng zhuānchéng lái xiàng tā qǐngjiào.", "Ông là bậc thầy thư pháp, nhiều học sinh đặc biệt đến xin chỉ dạy."),
    ],
    "亭子|tíngzi": [
      usage("公园湖边有一座亭子，游客常坐在那里休息。", "Gōngyuán húbiān yǒu yí zuò tíngzi, yóukè cháng zuò zài nàli xiūxi.", "Bên hồ công viên có một cái đình nhỏ, du khách thường ngồi nghỉ ở đó."),
      usage("下雨时我们躲进山路旁的亭子里等雨停。", "Xià yǔ shí wǒmen duǒ jìn shānlù páng de tíngzi lǐ děng yǔ tíng.", "Trời mưa, chúng tôi trú trong chòi bên đường núi đợi tạnh."),
    ],
    "往常|wǎngcháng": [
      usage("今天他比往常早到了半个小时。", "Jīntiān tā bǐ wǎngcháng zǎo dào le bàn ge xiǎoshí.", "Hôm nay anh ấy đến sớm hơn thường lệ nửa tiếng."),
      usage("这家店往常周一休息，节日期间却照常营业。", "Zhè jiā diàn wǎngcháng zhōuyī xiūxi, jiérì qījiān què zhàocháng yíngyè.", "Cửa hàng này thường nghỉ thứ Hai, nhưng dịp lễ vẫn mở bình thường."),
    ],
    "舞蹈|wǔdǎo": [
      usage("孩子从小学习舞蹈，去年参加了学校的演出。", "Háizi cóng xiǎo xuéxí wǔdǎo, qùnián cānjiā le xuéxiào de yǎnchū.", "Đứa trẻ học múa từ nhỏ, năm ngoái tham gia biểu diễn của trường."),
      usage("这段舞蹈动作简单，观众很快就跟着跳起来。", "Zhè duàn wǔdǎo dòngzuò jiǎndān, guānzhòng hěn kuài jiù gēnzhe tiào qǐlai.", "Điệu múa này có động tác đơn giản, khán giả nhanh chóng nhảy theo."),
    ],
    "想方设法|xiǎngfāng shèfǎ": [
      usage("为了赶上最后一班车，我们想方设法找到了近路。", "Wèile gǎn shàng zuìhòu yì bān chē, wǒmen xiǎngfāngshèfǎ zhǎodào le jìnlù.", "Để kịp chuyến xe cuối, chúng tôi tìm mọi cách tìm ra đường tắt."),
      usage("医生想方设法减轻病人的疼痛。", "Yīshēng xiǎngfāngshèfǎ jiǎnqīng bìngrén de téngtòng.", "Bác sĩ tìm mọi cách giảm cơn đau cho bệnh nhân."),
    ],
    "形态|xíngtài": [
      usage("这座山的岩石形态奇特，像几只蹲着的动物。", "Zhè zuò shān de yánshí xíngtài qítè, xiàng jǐ zhī dūnzhe de dòngwù.", "Hình dạng đá trên núi này kỳ lạ, trông như vài con vật đang ngồi xổm."),
      usage("科学家观察冰的形态变化，记录温度和湿度。", "Kēxuéjiā guānchá bīng de xíngtài biànhuà, jìlù wēndù hé shīdù.", "Nhà khoa học quan sát sự thay đổi hình thái của băng và ghi nhiệt độ, độ ẩm."),
    ],
    "压榨|yāzhà": [
      usage("工厂用机器压榨水果，制作新鲜果汁。", "Gōngchǎng yòng jīqì yāzhà shuǐguǒ, zhìzuò xīnxiān guǒzhī.", "Nhà máy dùng máy ép trái cây để làm nước ép tươi."),
      usage("旧制度压榨工人的劳动，让他们很难维持生活。", "Jiù zhìdù yāzhà gōngrén de láodòng, ràng tāmen hěn nán wéichí shēnghuó.", "Chế độ cũ bóc lột sức lao động công nhân, khiến họ khó duy trì cuộc sống."),
    ],
    "一流|yīliú": [
      usage("这家医院拥有一流的设备和经验丰富的医生。", "Zhè jiā yīyuàn yōngyǒu yīliú de shèbèi hé jīngyàn fēngfù de yīshēng.", "Bệnh viện này có thiết bị hàng đầu và bác sĩ giàu kinh nghiệm."),
      usage("她在一流大学学习，毕业后回家乡教书。", "Tā zài yīliú dàxué xuéxí, bìyè hòu huí jiāxiāng jiāoshū.", "Cô ấy học ở đại học hàng đầu, tốt nghiệp rồi về quê dạy học."),
    ],
    "勇于|yǒngyú": [
      usage("遇到不懂的问题，他勇于举手向老师请教。", "Yùdào bù dǒng de wèntí, tā yǒngyú jǔshǒu xiàng lǎoshī qǐngjiào.", "Gặp câu hỏi chưa hiểu, anh ấy dũng cảm giơ tay hỏi giáo viên."),
      usage("她勇于承认自己的错误，也认真想办法改正。", "Tā yǒngyú chéngrèn zìjǐ de cuòwù, yě rènzhēn xiǎng bànfǎ gǎizhèng.", "Cô ấy dũng cảm thừa nhận lỗi của mình và nghiêm túc tìm cách sửa."),
    ],
    "运算|yùnsuàn": [
      usage("这道题需要进行两步运算，别忘了检查结果。", "Zhè dào tí xūyào jìnxíng liǎng bù yùnsuàn, bié wàng le jiǎnchá jiéguǒ.", "Bài này cần tính hai bước, đừng quên kiểm tra kết quả."),
      usage("计算器能快速完成复杂的数学运算。", "Jìsuànqì néng kuài sù wánchéng fùzá de shùxué yùnsuàn.", "Máy tính có thể thực hiện phép tính phức tạp nhanh chóng."),
    ],
    "战术|zhànshù": [
      usage("教练根据对手的特点调整了比赛战术。", "Jiàoliàn gēnjù duìshǒu de tèdiǎn tiáozhěng le bǐsài zhànshù.", "Huấn luyện viên điều chỉnh chiến thuật thi đấu dựa trên đặc điểm đối thủ."),
      usage("球队改变战术以后，很快就追回了两分。", "Qiúduì gǎibiàn zhànshù yǐhòu, hěn kuài jiù zhuī huí le liǎng fēn.", "Sau khi đổi chiến thuật, đội bóng nhanh chóng gỡ lại hai điểm."),
    ],
    "正规|zhèngguī": [
      usage("报名时请通过正规渠道，不要把个人信息交给陌生人。", "Bàomíng shí qǐng tōngguò zhèngguī qúdào, bú yào bǎ gèrén xìnxī jiāo gěi mòshēngrén.", "Khi đăng ký hãy qua kênh chính thức, đừng giao thông tin cá nhân cho người lạ."),
      usage("这家维修店手续正规，修完以后会给顾客收据。", "Zhè jiā wéixiūdiàn shǒuxù zhèngguī, xiū wán yǐhòu huì gěi gùkè shōujù.", "Tiệm sửa chữa này làm thủ tục đúng quy chuẩn, sửa xong sẽ đưa hóa đơn."),
    ],
    "种子|zhǒngzi": [
      usage("孩子把几颗种子埋进土里，每天都去浇水。", "Háizi bǎ jǐ kē zhǒngzi mái jìn tǔ lǐ, měitiān dōu qù jiāo shuǐ.", "Đứa trẻ vùi vài hạt giống xuống đất và ngày nào cũng tưới nước."),
      usage("这种花的种子很小，播种时要轻轻撒开。", "Zhè zhǒng huā de zhǒngzi hěn xiǎo, bōzhǒng shí yào qīngqīng sā kāi.", "Hạt giống loài hoa này rất nhỏ, khi gieo cần rắc nhẹ ra."),
    ],
    "壮烈|zhuàngliè": [
      usage("纪念馆介绍了烈士壮烈牺牲的经过。", "Jìniànguǎn jièshào le lièshì zhuàngliè xīshēng de jīngguò.", "Nhà tưởng niệm giới thiệu sự hy sinh anh dũng của các liệt sĩ."),
      usage("那场壮烈的战斗被写进了当地的历史书。", "Nà chǎng zhuàngliè de zhàndòu bèi xiě jìn le dāngdì de lìshǐshū.", "Trận chiến oanh liệt ấy được ghi vào sách lịch sử địa phương."),
    ],
    "座右铭|zuòyòumíng": [
      usage("她把“认真生活，快乐工作”写成自己的座右铭。", "Tā bǎ “rènzhēn shēnghuó, kuàilè gōngzuò” xiě chéng zìjǐ de zuòyòumíng.", "Cô ấy viết “sống nghiêm túc, làm việc vui vẻ” thành phương châm sống của mình."),
      usage("这句座右铭贴在书桌旁，提醒我不要轻易放弃。", "Zhè jù zuòyòumíng tiē zài shūzhuō páng, tíxǐng wǒ bú yào qīngyì fàngqì.", "Câu châm ngôn này dán cạnh bàn học, nhắc tôi đừng dễ dàng bỏ cuộc."),
    ],
  },
};
