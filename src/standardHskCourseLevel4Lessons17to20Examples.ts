import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel4Lessons17to20Examples: Record<string, VocabularyExample[]> = {
  "热闹|rè nào": [
    usage("春节晚上，广场上挂满了灯笼，特别热闹。", "Chūnjié wǎnshang, guǎngchǎng shàng guà mǎn le dēnglong, tèbié rènao.", "Tối giao thừa, quảng trường treo đầy đèn lồng, vô cùng náo nhiệt."),
    usage("这条街白天很安静，到了夜市才热闹起来。", "Zhè tiáo jiē báitiān hěn ānjìng, dào le yèshì cái rènao qǐlái.", "Con phố này ban ngày rất yên tĩnh, đến chợ đêm mới trở nên náo nhiệt."),
  ],
  "广播|guǎng bō": [
    usage("车站广播通知旅客，开往上海的列车马上进站。", "Chēzhàn guǎngbō tōngzhī lǚkè, kāiwǎng Shànghǎi de lièchē mǎshàng jìnzhàn.", "Loa nhà ga thông báo tàu đi Thượng Hải sắp vào ga."),
    usage("每天早上爷爷都听广播里的新闻。", "Měitiān zǎoshang yéye dōu tīng guǎngbō lǐ de xīnwén.", "Sáng nào ông cũng nghe tin tức trên đài phát thanh."),
  ],
  "倒|dǎo": [
    usage("风太大，院子里的自行车倒在地上了。", "Fēng tài dà, yuànzi lǐ de zìxíngchē dǎo zài dìshang le.", "Gió mạnh quá làm chiếc xe đạp trong sân đổ xuống đất."),
    usage("她不小心碰了一下桌子，水杯就倒了。", "Tā bù xiǎoxīn pèng le yíxià zhuōzi, shuǐbēi jiù dǎo le.", "Cô ấy vô ý va vào bàn một cái, chiếc cốc nước liền đổ."),
  ],
  "抱|bào": [
    usage("小猫刚做完手术，护士轻轻地把它抱回笼子里。", "Xiǎomāo gāng zuòwán shǒushù, hùshi qīngqīng de bǎ tā bào huí lóngzi lǐ.", "Mèo con vừa phẫu thuật xong, y tá nhẹ nhàng bế nó về lồng."),
    usage("孩子一听见妈妈的声音，就张开手要她抱。", "Háizi yì tīngjiàn māma de shēngyīn, jiù zhāngkāi shǒu yào tā bào.", "Vừa nghe thấy tiếng mẹ, đứa bé đã dang tay đòi mẹ ôm."),
  ],
  "严格|yán gé": [
    usage("实验室对安全有严格的要求，进门前必须戴手套。", "Shíyànshì duì ānquán yǒu yángé de yāoqiú, jìnmén qián bìxū dài shǒutào.", "Phòng thí nghiệm có yêu cầu nghiêm ngặt về an toàn, phải đeo găng trước khi vào."),
    usage("这位教练训练很严格，但从来不骂学生。", "Zhè wèi jiàoliàn xùnliàn hěn yángé, dàn cónglái bú mà xuésheng.", "Huấn luyện viên này huấn luyện rất nghiêm, nhưng chưa bao giờ mắng học viên."),
  ],
  "难受|nán shòu": [
    usage("坐车时一直看手机，我现在头很晕，胃也难受。", "Zuò chē shí yìzhí kàn shǒujī, wǒ xiànzài tóu hěn yūn, wèi yě nánshòu.", "Cứ nhìn điện thoại khi đi xe khiến giờ tôi chóng mặt và bụng cũng khó chịu."),
    usage("听说老朋友要搬到国外，她心里有点儿难受。", "Tīngshuō lǎo péngyou yào bān dào guówài, tā xīnli yǒudiǎnr nánshòu.", "Nghe tin bạn cũ sắp chuyển ra nước ngoài, cô ấy thấy buồn trong lòng."),
  ],
  "趟|tàng": [
    usage("我去超市一趟，顺便帮你买些水果。", "Wǒ qù chāoshì yí tàng, shùnbiàn bāng nǐ mǎi xiē shuǐguǒ.", "Tôi đi siêu thị một chuyến, tiện thể mua ít trái cây giúp bạn."),
    usage("这趟火车要经过六个小站，晚上才能到。", "Zhè tàng huǒchē yào jīngguò liù ge xiǎo zhàn, wǎnshang cái néng dào.", "Chuyến tàu này phải qua sáu ga nhỏ, tối mới đến nơi."),
  ],
  "放暑假|fàng shǔ jià": [
    usage("学校七月初放暑假，我们打算去海边住几天。", "Xuéxiào qīyuè chū fàng shǔjià, wǒmen dǎsuàn qù hǎibiān zhù jǐ tiān.", "Đầu tháng bảy trường nghỉ hè, chúng tôi định ra biển ở vài ngày."),
    usage("放暑假以后，弟弟每天上午去游泳，下午看书。", "Fàng shǔjià yǐhòu, dìdi měitiān shàngwǔ qù yóuyǒng, xiàwǔ kàn shū.", "Sau khi nghỉ hè, em trai sáng nào cũng đi bơi, buổi chiều đọc sách."),
  ],
  "老虎|lǎo hǔ": [
    usage("动物园里的老虎趴在树下睡觉，游客都安静地看着。", "Dòngwùyuán lǐ de lǎohǔ pā zài shù xià shuìjiào, yóukè dōu ānjìng de kànzhe.", "Con hổ trong sở thú nằm ngủ dưới gốc cây, du khách đều yên lặng ngắm nhìn."),
    usage("老虎是大型动物，不能随便靠近它的笼子。", "Lǎohǔ shì dàxíng dòngwù, bù néng suíbiàn kàojìn tā de lóngzi.", "Hổ là động vật lớn, không thể tùy tiện đến gần chuồng của nó."),
  ],
  "人口|rén kǒu": [
    usage("这个小镇人口不多，大家在市场上常常碰见熟人。", "Zhège xiǎozhèn rénkǒu bù duō, dàjiā zài shìchǎng shàng chángcháng pèngjiàn shúrén.", "Thị trấn nhỏ này không đông dân, mọi người thường gặp người quen ở chợ."),
    usage("城市人口增加以后，政府修了新的地铁线。", "Chéngshì rénkǒu zēngjiā yǐhòu, zhèngfǔ xiū le xīn de dìtiě xiàn.", "Sau khi dân số thành phố tăng lên, chính quyền xây tuyến tàu điện ngầm mới."),
  ],
  "排队|pái duì": [
    usage("买电影票的人很多，我们排队等了二十分钟。", "Mǎi diànyǐngpiào de rén hěn duō, wǒmen páiduì děng le èrshí fēnzhōng.", "Có rất nhiều người mua vé xem phim, chúng tôi xếp hàng đợi hai mươi phút."),
    usage("请大家先排队，再按顺序进入展览馆。", "Qǐng dàjiā xiān páiduì, zài àn shùnxù jìnrù zhǎnlǎnguǎn.", "Mời mọi người xếp hàng trước rồi lần lượt vào nhà triển lãm."),
  ],
  "自然|zì rán": [
    usage("周末我们去郊外走走，看看自然风景，呼吸新鲜空气。", "Zhōumò wǒmen qù jiāowài zǒuzou, kànkan zìrán fēngjǐng, hūxī xīnxiān kōngqì.", "Cuối tuần chúng tôi ra ngoại ô đi dạo, ngắm cảnh thiên nhiên và hít thở không khí trong lành."),
    usage("这条小路穿过森林，沿途可以看到很多自然景色。", "Zhè tiáo xiǎolù chuānguò sēnlín, yántú kěyǐ kàndào hěn duō zìrán jǐngsè.", "Con đường nhỏ này xuyên qua rừng, dọc đường có thể ngắm nhiều cảnh thiên nhiên."),
  ],
  "感觉|gǎn jué": [
    usage("第一次站在雪山脚下，我感觉自己特别渺小。", "Dì-yī cì zhàn zài xuěshān jiǎoxià, wǒ gǎnjué zìjǐ tèbié miǎoxiǎo.", "Lần đầu đứng dưới chân núi tuyết, tôi cảm thấy mình thật nhỏ bé."),
    usage("这双鞋穿起来很舒服，走远路也没有不好的感觉。", "Zhè shuāng xié chuān qǐlái hěn shūfu, zǒu yuǎnlù yě méiyǒu bù hǎo de gǎnjué.", "Đôi giày này mang rất thoải mái, đi đường xa cũng không thấy khó chịu."),
  ],
  "举|jǔ": [
    usage("主持人请大家举手投票，支持新活动的人比较多。", "Zhǔchírén qǐng dàjiā jǔshǒu tóupiào, zhīchí xīn huódòng de rén bǐjiào duō.", "Người dẫn chương trình mời mọi người giơ tay biểu quyết, số người ủng hộ hoạt động mới đông hơn."),
    usage("他把地图举到眼前，仔细找旅馆的位置。", "Tā bǎ dìtú jǔ dào yǎnqián, zǐxì zhǎo lǚguǎn de wèizhi.", "Anh ấy giơ bản đồ lên trước mắt, tìm kỹ vị trí khách sạn."),
  ],
  "冷静|lěng jìng": [
    usage("发现钱包不见了以后，她先让自己冷静下来，再打电话挂失。", "Fāxiàn qiánbāo bú jiàn le yǐhòu, tā xiān ràng zìjǐ lěngjìng xiàlai, zài dǎ diànhuà guàshī.", "Phát hiện ví biến mất, cô ấy cố bình tĩnh lại trước rồi gọi điện báo mất."),
    usage("遇到紧急情况时，保持冷静才能想出办法。", "Yùdào jǐnjí qíngkuàng shí, bǎochí lěngjìng cái néng xiǎng chū bànfǎ.", "Khi gặp tình huống khẩn cấp, giữ bình tĩnh thì mới nghĩ ra cách giải quyết."),
  ],
  "内容|nèi róng": [
    usage("老师先介绍课程内容，再说明每周要完成哪些作业。", "Lǎoshī xiān jièshào kèchéng nèiróng, zài shuōmíng měi zhōu yào wánchéng nǎxiē zuòyè.", "Giáo viên giới thiệu nội dung khóa học trước rồi nói rõ bài tập cần hoàn thành mỗi tuần."),
    usage("这本杂志的内容很丰富，旅行、健康和科技都有。", "Zhè běn zázhì de nèiróng hěn fēngfù, lǚxíng, jiànkāng hé kējì dōu yǒu.", "Tạp chí này có nội dung phong phú, gồm du lịch, sức khỏe và công nghệ."),
  ],
  "失败|shī bài": [
    usage("第一次比赛失败以后，他每天练习发球一个小时。", "Dì-yī cì bǐsài shībài yǐhòu, tā měitiān liànxí fāqiú yí ge xiǎoshí.", "Sau khi thất bại ở cuộc thi đầu tiên, ngày nào anh ấy cũng tập phát bóng một tiếng."),
    usage("实验虽然失败了，但我们从结果里发现了问题。", "Shíyàn suīrán shībài le, dàn wǒmen cóng jiéguǒ lǐ fāxiàn le wèntí.", "Thí nghiệm tuy thất bại nhưng chúng tôi phát hiện ra vấn đề từ kết quả."),
  ],
  "所有|suǒ yǒu": [
    usage("护士检查了所有房间，确认病人都休息好了。", "Hùshi jiǎnchá le suǒyǒu fángjiān, quèrèn bìngrén dōu xiūxi hǎo le.", "Y tá kiểm tra tất cả các phòng, xác nhận bệnh nhân đều đã nghỉ ngơi."),
    usage("所有客人到齐以后，主人开始介绍今天的菜。", "Suǒyǒu kèrén dào qí yǐhòu, zhǔrén kāishǐ jièshào jīntiān de cài.", "Sau khi tất cả khách đến đủ, chủ nhà bắt đầu giới thiệu các món hôm nay."),
  ],
  "温度|wēn dù": [
    usage("冰箱里的温度太高了，牛奶最好先拿出来检查一下。", "Bīngxiāng lǐ de wēndù tài gāo le, niúnǎi zuìhǎo xiān ná chūlai jiǎnchá yíxià.", "Nhiệt độ trong tủ lạnh cao quá, tốt nhất lấy sữa ra kiểm tra trước."),
    usage("晚上温度会降到零度，出门时记得多穿一件衣服。", "Wǎnshang wēndù huì jiàng dào líng dù, chūmén shí jìde duō chuān yí jiàn yīfu.", "Buổi tối nhiệt độ sẽ xuống 0 độ, ra ngoài nhớ mặc thêm một lớp áo."),
  ],
  "尤其|yóu qí": [
    usage("这家书店的中文小说很全，尤其是儿童读物。", "Zhè jiā shūdiàn de Zhōngwén xiǎoshuō hěn quán, yóuqí shì értóng dúwù.", "Tiểu thuyết tiếng Trung ở hiệu sách này rất đầy đủ, nhất là sách thiếu nhi."),
    usage("春天去公园散步很舒服，尤其是下过雨以后。", "Chūntiān qù gōngyuán sànbù hěn shūfu, yóuqí shì xià guo yǔ yǐhòu.", "Mùa xuân đi dạo công viên rất dễ chịu, nhất là sau khi trời mưa."),
  ],
  "之|zhī": [
    usage("在我看来，互相信任是友谊之本。", "Zài wǒ kànlái, hùxiāng xìnrèn shì yǒuyì zhī běn.", "Theo tôi, tin tưởng lẫn nhau là nền tảng của tình bạn."),
    usage("她是我们学校最受欢迎的老师之一。", "Tā shì wǒmen xuéxiào zuì shòu huānyíng de lǎoshī zhī yī.", "Cô ấy là một trong những giáo viên được yêu mến nhất trường chúng tôi."),
  ],

  "降落|jiàng luò": [
    usage("飞机快要降落了，请大家回到座位并系好安全带。", "Fēijī kuài yào jiàngluò le, qǐng dàjiā huí dào zuòwèi bìng jì hǎo ānquándài.", "Máy bay sắp hạ cánh, mời mọi người về chỗ và thắt dây an toàn."),
    usage("大雾散开以后，直升机终于安全降落在医院旁边。", "Dàwù sànkāi yǐhòu, zhíshēngjī zhōngyú ānquán jiàngluò zài yīyuàn pángbiān.", "Sau khi sương mù tan, trực thăng cuối cùng đã hạ cánh an toàn cạnh bệnh viện."),
  ],
  "作者|zuò zhě": [
    usage("这本书的作者住在南方，常常写家乡的山和河。", "Zhè běn shū de zuòzhě zhù zài nánfāng, chángcháng xiě jiāxiāng de shān hé hé.", "Tác giả cuốn sách này sống ở miền Nam, thường viết về núi sông quê nhà."),
    usage("读完小说以后，我在网上找到了作者的一次采访。", "Dú wán xiǎoshuō yǐhòu, wǒ zài wǎngshàng zhǎodào le zuòzhě de yí cì cǎifǎng.", "Đọc xong tiểu thuyết, tôi tìm được một cuộc phỏng vấn tác giả trên mạng."),
  ],
  "技术|jì shù": [
    usage("医生学习了新的手术技术，病人恢复得比以前快。", "Yīshēng xuéxí le xīn de shǒushù jìshù, bìngrén huīfù de bǐ yǐqián kuài.", "Bác sĩ học kỹ thuật phẫu thuật mới, bệnh nhân hồi phục nhanh hơn trước."),
    usage("这家公司用先进技术减少工厂里的浪费。", "Zhè jiā gōngsī yòng xiānjìn jìshù jiǎnshǎo gōngchǎng lǐ de làngfèi.", "Công ty này dùng kỹ thuật tiên tiến để giảm lãng phí trong nhà máy."),
  ],
  "是否|shì fǒu": [
    usage("报名以前，请先确认自己是否符合年龄要求。", "Bàomíng yǐqián, qǐng xiān quèrèn zìjǐ shìfǒu fúhé niánlíng yāoqiú.", "Trước khi đăng ký, hãy xác nhận mình có đáp ứng yêu cầu về tuổi hay không."),
    usage("老师想知道大家是否已经读完了这篇文章。", "Lǎoshī xiǎng zhīdào dàjiā shìfǒu yǐjīng dú wán le zhè piān wénzhāng.", "Giáo viên muốn biết mọi người đã đọc xong bài viết này chưa."),
  ],
  "秒|miǎo": [
    usage("绿灯只剩下十秒了，我们还是等下一次吧。", "Lǜdēng zhǐ shèngxià shí miǎo le, wǒmen háishi děng xià yí cì ba.", "Đèn xanh chỉ còn mười giây, chúng ta cứ đợi lượt sau nhé."),
    usage("他用三十秒就回答完了这道简单的问题。", "Tā yòng sānshí miǎo jiù huídá wán le zhè dào jiǎndān de wèntí.", "Anh ấy chỉ mất ba mươi giây để trả lời xong câu hỏi đơn giản này."),
  ],
  "方式|fāng shì": [
    usage("每个人学习的方式不同，找到适合自己的最重要。", "Měi ge rén xuéxí de fāngshì bù tóng, zhǎodào shìhé zìjǐ de zuì zhòngyào.", "Mỗi người có cách học khác nhau, tìm được cách phù hợp với mình là quan trọng nhất."),
    usage("现在很多人用手机支付，这种方式让出门时不必带太多现金。", "Xiànzài hěn duō rén yòng shǒujī zhīfù, zhè zhǒng fāngshì ràng chūmén shí bú bì dài tài duō xiànjīn.", "Giờ nhiều người thanh toán bằng điện thoại; cách này giúp họ không cần mang nhiều tiền mặt khi ra ngoài."),
  ],
  "受不了|shòu bù liǎo": [
    usage("房间里太吵了，我受不了，只好去图书馆看书。", "Fángjiān lǐ tài chǎo le, wǒ shòubuliǎo, zhǐhǎo qù túshūguǎn kàn shū.", "Trong phòng ồn quá, tôi không chịu nổi nên đành ra thư viện đọc sách."),
    usage("夏天没有空调的时候，他最受不了闷热的天气。", "Xiàtiān méiyǒu kōngtiáo de shíhou, tā zuì shòubuliǎo mēnrè de tiānqì.", "Vào mùa hè không có điều hòa, anh ấy không chịu nổi nhất là thời tiết oi bức."),
  ],
  "日记|rì jì": [
    usage("她每天睡觉前写几句话，把旅行见闻记在日记里。", "Tā měitiān shuìjiào qián xiě jǐ jù huà, bǎ lǚxíng jiànwén jì zài rìjì lǐ.", "Tối nào trước khi ngủ cô ấy cũng viết vài câu, ghi chuyện đi chơi vào nhật ký."),
    usage("我从日记里发现，去年这个时候我们还住在北京。", "Wǒ cóng rìjì lǐ fāxiàn, qùnián zhège shíhou wǒmen hái zhù zài Běijīng.", "Tôi phát hiện trong nhật ký rằng đúng dịp này năm ngoái chúng tôi vẫn sống ở Bắc Kinh."),
  ],
  "安全|ān quán": [
    usage("夜里一个人走这条路不太安全，最好坐出租车回家。", "Yèlǐ yí ge rén zǒu zhè tiáo lù bú tài ānquán, zuìhǎo zuò chūzūchē huí jiā.", "Đi một mình trên đường này vào ban đêm không an toàn lắm, tốt nhất đi taxi về nhà."),
    usage("请把药放在孩子拿不到的地方，这样比较安全。", "Qǐng bǎ yào fàng zài háizi ná bú dào de dìfang, zhèyàng bǐjiào ānquán.", "Hãy để thuốc ở nơi trẻ không với tới được, như vậy sẽ an toàn hơn."),
  ],
  "密码|mì mǎ": [
    usage("我把邮箱密码忘了，只能按照提示重新设置。", "Wǒ bǎ yóuxiāng mìmǎ wàng le, zhǐ néng ànzhào tíshì chóngxīn shèzhì.", "Tôi quên mật khẩu email, chỉ còn cách làm theo hướng dẫn để đặt lại."),
    usage("为了保护账户安全，不要把密码告诉别人。", "Wèile bǎohù zhànghù ānquán, bú yào bǎ mìmǎ gàosu biérén.", "Để bảo vệ tài khoản, đừng cho người khác biết mật khẩu."),
  ],
  "允许|yǔn xǔ": [
    usage("图书馆不允许在阅览室里吃东西。", "Túshūguǎn bù yǔnxǔ zài yuèlǎnshì lǐ chī dōngxi.", "Thư viện không cho phép ăn uống trong phòng đọc."),
    usage("医生允许他每天出门散步半个小时。", "Yīshēng yǔnxǔ tā měitiān chūmén sànbù bàn ge xiǎoshí.", "Bác sĩ cho phép anh ấy ra ngoài đi dạo nửa tiếng mỗi ngày."),
  ],
  "桥|qiáo": [
    usage("这座桥刚修好，骑自行车过河只要五分钟。", "Zhè zuò qiáo gāng xiū hǎo, qí zìxíngchē guò hé zhǐ yào wǔ fēnzhōng.", "Cây cầu này vừa sửa xong, đạp xe qua sông chỉ mất năm phút."),
    usage("下雨以后桥面很滑，司机都慢慢地开车。", "Xià yǔ yǐhòu qiáomiàn hěn huá, sījī dōu mànmàn de kāichē.", "Sau mưa mặt cầu rất trơn, các tài xế đều lái xe chậm."),
  ],
  "危险|wēi xiǎn": [
    usage("河水涨得很快，孩子们在岸边玩儿太危险了。", "Héshuǐ zhǎng de hěn kuài, háizimen zài ànbiān wánr tài wēixiǎn le.", "Nước sông dâng nhanh, trẻ con chơi bên bờ nguy hiểm quá."),
    usage("看到危险的情况，请马上离开并通知工作人员。", "Kàndào wēixiǎn de qíngkuàng, qǐng mǎshàng líkāi bìng tōngzhī gōngzuò rényuán.", "Thấy tình huống nguy hiểm, hãy rời đi ngay và báo cho nhân viên."),
  ],
  "警察|jǐng chá": [
    usage("那位警察帮助迷路的孩子找到了父母。", "Nà wèi jǐngchá bāngzhù mílù de háizi zhǎodào le fùmǔ.", "Viên cảnh sát ấy giúp đứa trẻ đi lạc tìm được cha mẹ."),
    usage("东西丢了以后，我们去附近的警察局说明情况。", "Dōngxi diū le yǐhòu, wǒmen qù fùjìn de jǐngchájú shuōmíng qíngkuàng.", "Sau khi mất đồ, chúng tôi đến đồn cảnh sát gần đó trình bày sự việc."),
  ],
  "矿泉水|kuàng quán shuǐ": [
    usage("爬山的时候我带了两瓶矿泉水，路上和朋友一起喝。", "Páshān de shíhou wǒ dài le liǎng píng kuàngquánshuǐ, lùshang hé péngyou yìqǐ hē.", "Khi leo núi tôi mang hai chai nước khoáng để uống cùng bạn trên đường."),
    usage("机场里的矿泉水比较贵，我们在外面先买好了。", "Jīchǎng lǐ de kuàngquánshuǐ bǐjiào guì, wǒmen zài wàimiàn xiān mǎi hǎo le.", "Nước khoáng trong sân bay khá đắt, chúng tôi mua sẵn ở ngoài rồi."),
  ],
  "互联网|hù lián wǎng": [
    usage("通过互联网，住在不同城市的同学也能一起上课。", "Tōngguò hùliánwǎng, zhù zài bù tóng chéngshì de tóngxué yě néng yìqǐ shàngkè.", "Nhờ internet, bạn học sống ở các thành phố khác nhau cũng có thể học cùng nhau."),
    usage("互联网让我们查资料更方便，但也要注意保护个人信息。", "Hùliánwǎng ràng wǒmen chá zīliào gèng fāngbiàn, dàn yě yào zhùyì bǎohù gèrén xìnxī.", "Internet giúp chúng ta tra tài liệu thuận tiện hơn, nhưng cũng cần bảo vệ thông tin cá nhân."),
  ],
  "火|huǒ": [
    usage("厨房里闻到烧焦的味道，妈妈马上关掉了火。", "Chúfáng lǐ wéndào shāojiāo de wèidao, māma mǎshàng guān diào le huǒ.", "Ngửi thấy mùi khét trong bếp, mẹ lập tức tắt lửa."),
    usage("冬天露营时，我们围着火取暖，还烤了几个土豆。", "Dōngtiān lùyíng shí, wǒmen wéizhe huǒ qǔnuǎn, hái kǎo le jǐ ge tǔdòu.", "Khi cắm trại mùa đông, chúng tôi ngồi quanh lửa sưởi ấm và nướng vài củ khoai."),
  ],
  "社会|shè huì": [
    usage("科技发展以后，社会里的工作方式也发生了变化。", "Kējì fāzhǎn yǐhòu, shèhuì lǐ de gōngzuò fāngshì yě fāshēng le biànhuà.", "Sau khi khoa học công nghệ phát triển, cách làm việc trong xã hội cũng thay đổi."),
    usage("这部电影讲的是年轻人怎样适应社会生活。", "Zhè bù diànyǐng jiǎng de shì niánqīngrén zěnyàng shìyìng shèhuì shēnghuó.", "Bộ phim kể về cách người trẻ thích nghi với đời sống xã hội."),
  ],
  "生命|shēng mìng": [
    usage("医生说，及时送到医院救了那位司机的生命。", "Yīshēng shuō, jíshí sòng dào yīyuàn jiù le nà wèi sījī de shēngmìng.", "Bác sĩ nói việc đưa đến bệnh viện kịp thời đã cứu sống người tài xế."),
    usage("森林为许多动物提供食物和住处，是生命的重要家园。", "Sēnlín wèi xǔduō dòngwù tígōng shíwù hé zhùchù, shì shēngmìng de zhòngyào jiāyuán.", "Rừng cung cấp thức ăn và nơi ở cho nhiều động vật, là mái nhà quan trọng của sự sống."),
  ],
  "网站|wǎng zhàn": [
    usage("这个网站每天更新天气信息，出门前看一看很方便。", "Zhège wǎngzhàn měitiān gēngxīn tiānqì xìnxī, chūmén qián kàn yi kàn hěn fāngbiàn.", "Trang web này cập nhật thời tiết mỗi ngày, xem trước khi ra ngoài rất tiện."),
    usage("我在学校网站上查到了图书馆的开放时间。", "Wǒ zài xuéxiào wǎngzhàn shàng chá dào le túshūguǎn de kāifàng shíjiān.", "Tôi tra được giờ mở cửa thư viện trên trang web của trường."),
  ],
  "消息|xiāo xi": [
    usage("听到妹妹平安到家的消息以后，爸爸才放心睡觉。", "Tīngdào mèimei píng'ān dào jiā de xiāoxi yǐhòu, bàba cái fàngxīn shuìjiào.", "Nghe tin em gái đã về nhà an toàn, bố mới yên tâm đi ngủ."),
    usage("公司刚收到消息，明天的会议改到下午三点。", "Gōngsī gāng shōudào xiāoxi, míngtiān de huìyì gǎi dào xiàwǔ sān diǎn.", "Công ty vừa nhận được tin cuộc họp ngày mai đổi sang ba giờ chiều."),
  ],
  "信息|xìn xī": [
    usage("申请表上的信息要写准确，特别是电话号码和地址。", "Shēnqǐngbiǎo shàng de xìnxī yào xiě zhǔnquè, tèbié shì diànhuà hàomǎ hé dìzhǐ.", "Thông tin trên đơn đăng ký phải viết chính xác, nhất là số điện thoại và địa chỉ."),
    usage("出发前我查了火车信息，发现时间已经改过了。", "Chūfā qián wǒ chá le huǒchē xìnxī, fāxiàn shíjiān yǐjīng gǎi guo le.", "Trước khi khởi hành tôi tra thông tin tàu và phát hiện giờ chạy đã đổi."),
  ],
  "乘坐|chéng zuò": [
    usage("从机场乘坐地铁到市中心，大概需要四十分钟。", "Cóng jīchǎng chéngzuò dìtiě dào shìzhōngxīn, dàgài xūyào sìshí fēnzhōng.", "Đi tàu điện ngầm từ sân bay đến trung tâm mất khoảng bốn mươi phút."),
    usage("老人可以免费乘坐这条线路的公共汽车。", "Lǎorén kěyǐ miǎnfèi chéngzuò zhè tiáo xiànlù de gōnggòng qìchē.", "Người cao tuổi có thể đi xe buýt tuyến này miễn phí."),
  ],
  "当时|dāng shí": [
    usage("当时我还不认识他，所以没有听懂他在说谁。", "Dāngshí wǒ hái bù rènshi tā, suǒyǐ méi yǒu tīng dǒng tā zài shuō shéi.", "Lúc đó tôi chưa quen anh ấy nên không hiểu anh ấy đang nói về ai."),
    usage("路上突然下大雨，当时我们身上都没有带伞。", "Lùshang tūrán xià dàyǔ, dāngshí wǒmen shēnshang dōu méi dài sǎn.", "Trên đường đột nhiên mưa to, khi đó chúng tôi đều không mang ô."),
  ],
  "感谢|gǎn xiè": [
    usage("我想感谢邻居昨天帮我照顾生病的孩子。", "Wǒ xiǎng gǎnxiè línjū zuótiān bāng wǒ zhàogù shēngbìng de háizi.", "Tôi muốn cảm ơn người hàng xóm đã giúp chăm con tôi bị ốm hôm qua."),
    usage("她写了一封信，感谢老师多年来的耐心指导。", "Tā xiě le yì fēng xìn, gǎnxiè lǎoshī duō nián lái de nàixīn zhǐdǎo.", "Cô ấy viết thư cảm ơn sự chỉ dẫn kiên nhẫn của giáo viên suốt nhiều năm."),
  ],
  "奖金|jiǎng jīn": [
    usage("他把比赛得到的奖金存起来，准备明年去留学。", "Tā bǎ bǐsài dédào de jiǎngjīn cún qǐlai, zhǔnbèi míngnián qù liúxué.", "Anh ấy gửi tiết kiệm tiền thưởng cuộc thi, chuẩn bị đi du học năm sau."),
    usage("今年公司的奖金比去年多，大家都很高兴。", "Jīnnián gōngsī de jiǎngjīn bǐ qùnián duō, dàjiā dōu hěn gāoxìng.", "Tiền thưởng của công ty năm nay nhiều hơn năm ngoái, mọi người đều vui."),
  ],
  "举办|jǔ bàn": [
    usage("学校下个月要举办运动会，学生们每天放学后练习。", "Xuéxiào xià ge yuè yào jǔbàn yùndònghuì, xuéshengmen měitiān fàngxué hòu liànxí.", "Tháng sau trường tổ chức hội thao, học sinh ngày nào cũng luyện tập sau giờ học."),
    usage("市中心每年举办一次国际电影节，吸引很多游客。", "Shìzhōngxīn měinián jǔbàn yí cì guójì diànyǐngjié, xīyǐn hěn duō yóukè.", "Trung tâm thành phố tổ chức liên hoan phim quốc tế mỗi năm một lần, thu hút nhiều du khách."),
  ],
  "年龄|nián líng": [
    usage("报名参加这项活动没有年龄限制，老人和孩子都可以来。", "Bàomíng cānjiā zhè xiàng huódòng méiyǒu niánlíng xiànzhì, lǎorén hé háizi dōu kěyǐ lái.", "Hoạt động này không giới hạn độ tuổi đăng ký, người già và trẻ em đều có thể đến."),
    usage("虽然他们年龄相同，性格和兴趣却很不一样。", "Suīrán tāmen niánlíng xiāngtóng, xìnggé hé xìngqù què hěn bù yíyàng.", "Tuy bằng tuổi nhau nhưng tính cách và sở thích của họ rất khác."),
  ],
  "情况|qíng kuàng": [
    usage("警察到学校了解情况以后，通知家长来接孩子。", "Jǐngchá dào xuéxiào liǎojiě qíngkuàng yǐhòu, tōngzhī jiāzhǎng lái jiē háizi.", "Sau khi cảnh sát đến trường tìm hiểu tình hình, họ báo phụ huynh đến đón trẻ."),
    usage("如果身体情况没有好转，明天最好再去看一次医生。", "Rúguǒ shēntǐ qíngkuàng méiyǒu hǎozhuǎn, míngtiān zuìhǎo zài qù kàn yí cì yīshēng.", "Nếu tình trạng sức khỏe không khá hơn, ngày mai tốt nhất đi khám lại."),
  ],
  "文章|wén zhāng": [
    usage("这篇文章介绍了怎样在网上保护自己的信息。", "Zhè piān wénzhāng jièshào le zěnyàng zài wǎngshàng bǎohù zìjǐ de xìnxī.", "Bài viết này giới thiệu cách bảo vệ thông tin cá nhân trên mạng."),
    usage("我读完文章以后，才明白这个技术为什么这么重要。", "Wǒ dú wán wénzhāng yǐhòu, cái míngbai zhège jìshù wèishénme zhème zhòngyào.", "Đọc xong bài viết tôi mới hiểu vì sao kỹ thuật này quan trọng đến vậy."),
  ],
  "邮局|yóu jú": [
    usage("我去邮局寄了一个包裹，里面是给姐姐的生日礼物。", "Wǒ qù yóujú jì le yí ge bāoguǒ, lǐmiàn shì gěi jiějie de shēngrì lǐwù.", "Tôi đến bưu điện gửi một bưu kiện, bên trong là quà sinh nhật cho chị."),
    usage("邮局离我家不远，走路十分钟就能到。", "Yóujú lí wǒ jiā bù yuǎn, zǒulù shí fēnzhōng jiù néng dào.", "Bưu điện cách nhà tôi không xa, đi bộ mười phút là tới."),
  ],
  "支持|zhī chí": [
    usage("虽然计划还不够详细，经理还是支持我们先试一试。", "Suīrán jìhuà hái bú gòu xiángxì, jīnglǐ háishi zhīchí wǒmen xiān shì yi shì.", "Dù kế hoạch chưa đủ chi tiết, giám đốc vẫn ủng hộ chúng tôi thử trước."),
    usage("父母支持女儿去外地上大学，也帮她找了住处。", "Fùmǔ zhīchí nǚ'ér qù wàidì shàng dàxué, yě bāng tā zhǎo le zhùchù.", "Bố mẹ ủng hộ con gái học đại học ở xa và còn giúp cô tìm chỗ ở."),
  ],
  "座位|zuò wèi": [
    usage("电影院的座位已经坐满了，我们只好买下一场的票。", "Diànyǐngyuàn de zuòwèi yǐjīng zuò mǎn le, wǒmen zhǐhǎo mǎi xià yì chǎng de piào.", "Rạp chiếu phim đã kín chỗ, chúng tôi đành mua vé suất sau."),
    usage("请把座位让给带小孩的乘客。", "Qǐng bǎ zuòwèi ràng gěi dài xiǎohái de chéngkè.", "Xin nhường chỗ ngồi cho hành khách có con nhỏ."),
  ],

  "性别|xìng bié": [
    usage("报名时需要填写姓名、年龄和性别。", "Bàomíng shí xūyào tiánxiě xìngmíng, niánlíng hé xìngbié.", "Khi đăng ký cần điền họ tên, tuổi và giới tính."),
    usage("这份问卷不询问性别，所有人的问题都一样。", "Zhè fèn wènjuàn bù xúnwèn xìngbié, suǒyǒu rén de wèntí dōu yíyàng.", "Bảng câu hỏi này không hỏi giới tính, câu hỏi của mọi người đều giống nhau."),
  ],
  "道歉|dào qiàn": [
    usage("他迟到了半个小时，见面以后马上向大家道歉。", "Tā chídào le bàn ge xiǎoshí, jiànmiàn yǐhòu mǎshàng xiàng dàjiā dàoqiàn.", "Anh ấy đến muộn nửa tiếng, gặp mọi người liền xin lỗi."),
    usage("如果不小心说错了话，真诚地道歉就好。", "Rúguǒ bù xiǎoxīn shuō cuò le huà, zhēnchéng de dàoqiàn jiù hǎo.", "Nếu lỡ nói sai, thành thật xin lỗi là được."),
  ],
  "复印|fù yìn": [
    usage("请把这份合同复印两份，原来的文件放回桌上。", "Qǐng bǎ zhè fèn hétong fùyìn liǎng fèn, yuánlái de wénjiàn fàng huí zhuō shàng.", "Hãy photocopy hợp đồng này thành hai bản, đặt tài liệu gốc lại trên bàn."),
    usage("我先去办公室复印材料，回来再参加会议。", "Wǒ xiān qù bàngōngshì fùyìn cáiliào, huílái zài cānjiā huìyì.", "Tôi đến văn phòng photocopy tài liệu trước, rồi quay lại dự họp."),
  ],
  "刀|dāo": [
    usage("这把刀很锋利，切菜的时候要小心手指。", "Zhè bǎ dāo hěn fēnglì, qiē cài de shíhou yào xiǎoxīn shǒuzhǐ.", "Con dao này rất sắc, khi thái rau phải cẩn thận ngón tay."),
    usage("我用小刀把纸箱打开，里面的杯子没有坏。", "Wǒ yòng xiǎodāo bǎ zhǐxiāng dǎkāi, lǐmiàn de bēizi méiyǒu huài.", "Tôi dùng dao nhỏ mở thùng giấy, chiếc cốc bên trong không bị vỡ."),
  ],
  "破|pò": [
    usage("我的雨伞被风吹破了，只能在商店里再买一把。", "Wǒ de yǔsǎn bèi fēng chuī pò le, zhǐ néng zài shāngdiàn lǐ zài mǎi yì bǎ.", "Ô của tôi bị gió thổi rách, đành mua thêm một chiếc ở cửa hàng."),
    usage("孩子跑得太快，裤子在膝盖那里破了一个洞。", "Háizi pǎo de tài kuài, kùzi zài xīgài nàli pò le yí ge dòng.", "Đứa trẻ chạy nhanh quá, quần bị thủng một lỗ ở đầu gối."),
  ],
  "脱|tuō": [
    usage("进屋以后请脱鞋，地板刚刚擦干净。", "Jìn wū yǐhòu qǐng tuō xié, dìbǎn gānggāng cā gānjìng.", "Vào nhà hãy cởi giày, sàn vừa được lau sạch."),
    usage("天气变暖了，他脱下外套放在椅子上。", "Tiānqì biàn nuǎn le, tā tuō xià wàitào fàng zài yǐzi shàng.", "Trời ấm lên, anh ấy cởi áo khoác và đặt lên ghế."),
  ],
  "理发|lǐ fà": [
    usage("他每个月去附近的理发店理发一次。", "Tā měi ge yuè qù fùjìn de lǐfàdiàn lǐfà yí cì.", "Mỗi tháng anh ấy đến tiệm cắt tóc gần nhà một lần."),
    usage("我想理发，可是今天店里排队的人太多了。", "Wǒ xiǎng lǐfà, kěshì jīntiān diàn lǐ páiduì de rén tài duō le.", "Tôi muốn cắt tóc nhưng hôm nay người xếp hàng trong tiệm đông quá."),
  ],
  "包子|bāo zi": [
    usage("这家店的包子刚出锅，里面是猪肉和白菜馅儿。", "Zhè jiā diàn de bāozi gāng chū guō, lǐmiàn shì zhūròu hé báicài xiànr.", "Bánh bao ở quán này vừa hấp xong, nhân bên trong là thịt heo và cải thảo."),
    usage("我早上买了几个包子带到办公室当午饭。", "Wǒ zǎoshang mǎi le jǐ ge bāozi dài dào bàngōngshì dāng wǔfàn.", "Sáng tôi mua mấy cái bánh bao mang đến văn phòng ăn trưa."),
  ],
  "零钱|líng qián": [
    usage("坐公共汽车要准备零钱，我把硬币放进了小包里。", "Zuò gōnggòng qìchē yào zhǔnbèi língqián, wǒ bǎ yìngbì fàng jìn le xiǎo bāo lǐ.", "Đi xe buýt cần chuẩn bị tiền lẻ, tôi bỏ tiền xu vào túi nhỏ."),
    usage("买完咖啡以后，我的零钱正好够买一张报纸。", "Mǎi wán kāfēi yǐhòu, wǒ de língqián zhènghǎo gòu mǎi yì zhāng bàozhǐ.", "Mua cà phê xong, tiền lẻ của tôi vừa đủ mua một tờ báo."),
  ],
  "打招呼|dǎ zhāo hū": [
    usage("每天早上见到邻居，我都会笑着打招呼。", "Měitiān zǎoshang jiàndào línjū, wǒ dōu huì xiàozhe dǎzhāohu.", "Sáng nào gặp hàng xóm tôi cũng mỉm cười chào hỏi."),
    usage("她在会议上先向新同事打招呼，然后介绍自己。", "Tā zài huìyì shàng xiān xiàng xīn tóngshì dǎzhāohu, ránhòu jièshào zìjǐ.", "Cô ấy chào hỏi đồng nghiệp mới trong cuộc họp trước, rồi tự giới thiệu."),
  ],
  "戴|dài": [
    usage("外面阳光很强，出门以前别忘了戴帽子。", "Wàimiàn yángguāng hěn qiáng, chūmén yǐqián bié wàng le dài màozi.", "Nắng ngoài trời rất gắt, trước khi ra ngoài đừng quên đội mũ."),
    usage("他戴着手表，每隔一会儿就看一次时间。", "Tā dàizhe shǒubiǎo, měi gé yíhuìr jiù kàn yí cì shíjiān.", "Anh ấy đeo đồng hồ, cứ một lúc lại xem giờ một lần."),
  ],
  "眼镜|yǎn jìng": [
    usage("我把眼镜放在书桌上，早上起来却找不到了。", "Wǒ bǎ yǎnjìng fàng zài shūzhuō shàng, zǎoshang qǐlai què zhǎo bú dào le.", "Tôi để kính trên bàn học nhưng sáng dậy lại không tìm thấy."),
    usage("这副眼镜太旧了，戴着看东西有点儿不清楚。", "Zhè fù yǎnjìng tài jiù le, dàizhe kàn dōngxi yǒudiǎnr bù qīngchu.", "Cặp kính này cũ quá, đeo vào nhìn mọi thứ hơi không rõ."),
  ],
  "国籍|guó jí": [
    usage("登记的时候，工作人员问了我的姓名和国籍。", "Dēngjì de shíhou, gōngzuò rényuán wèn le wǒ de xìngmíng hé guójí.", "Khi làm thủ tục, nhân viên hỏi họ tên và quốc tịch của tôi."),
    usage("她虽然换了国籍，还是常常回老家看望父母。", "Tā suīrán huàn le guójí, háishi chángcháng huí lǎojiā kànwàng fùmǔ.", "Dù đã đổi quốc tịch, cô ấy vẫn thường về quê thăm cha mẹ."),
  ],
  "抬|tái": [
    usage("两个人一起抬桌子，才能把它搬到楼上。", "Liǎng ge rén yìqǐ tái zhuōzi, cái néng bǎ tā bān dào lóu shàng.", "Hai người cùng khiêng bàn thì mới chuyển nó lên tầng được."),
    usage("他抬起头看了看墙上的钟，发现已经快六点了。", "Tā tái qǐ tóu kàn le kàn qiáng shàng de zhōng, fāxiàn yǐjīng kuài liù diǎn le.", "Anh ấy ngẩng đầu nhìn đồng hồ trên tường và nhận ra đã gần sáu giờ."),
  ],
  "胳膊|gē bo": [
    usage("搬完箱子以后，我的胳膊有点儿酸。", "Bān wán xiāngzi yǐhòu, wǒ de gēbo yǒudiǎnr suān.", "Chuyển xong thùng hàng, cánh tay tôi hơi mỏi."),
    usage("小狗把头靠在我的胳膊上，很快就睡着了。", "Xiǎogǒu bǎ tóu kào zài wǒ de gēbo shàng, hěn kuài jiù shuìzháo le.", "Chú chó con tựa đầu lên cánh tay tôi rồi nhanh chóng ngủ thiếp đi."),
  ],
  "转|zhuǎn": [
    usage("走到前面的路口向左转，就能看到邮局。", "Zǒu dào qiánmiàn de lùkǒu xiàng zuǒ zhuǎn, jiù néng kàndào yóujú.", "Đi đến ngã tư phía trước rồi rẽ trái là có thể thấy bưu điện."),
    usage("他在公司工作了三年，后来转到北京的办公室。", "Tā zài gōngsī gōngzuò le sān nián, hòulái zhuǎn dào Běijīng de bàngōngshì.", "Anh ấy làm ở công ty ba năm rồi chuyển sang văn phòng Bắc Kinh."),
  ],
  "餐厅|cān tīng": [
    usage("这家餐厅离地铁站很近，中午常常找不到空桌子。", "Zhè jiā cāntīng lí dìtiězhàn hěn jìn, zhōngwǔ chángcháng zhǎo bú dào kōng zhuōzi.", "Nhà hàng này gần ga tàu điện ngầm, buổi trưa thường không tìm được bàn trống."),
    usage("我们在学校旁边的餐厅吃饭，饭后一起去上课。", "Wǒmen zài xuéxiào pángbiān de cāntīng chīfàn, fànhòu yìqǐ qù shàngkè.", "Chúng tôi ăn ở nhà ăn cạnh trường, ăn xong cùng đi học."),
  ],
  "粗心|cū xīn": [
    usage("我太粗心了，把护照忘在酒店的抽屉里。", "Wǒ tài cūxīn le, bǎ hùzhào wàng zài jiǔdiàn de chōuti lǐ.", "Tôi bất cẩn quá, để quên hộ chiếu trong ngăn kéo khách sạn."),
    usage("检查作业时再仔细一点儿，就不会因为粗心写错数字。", "Jiǎnchá zuòyè shí zài zǐxì yìdiǎnr, jiù bú huì yīnwèi cūxīn xiě cuò shùzì.", "Khi kiểm tra bài tập hãy kỹ hơn một chút thì sẽ không viết sai số vì bất cẩn."),
  ],
  "经济|jīng jì": [
    usage("这座城市的经济发展很快，来了不少年轻人找工作。", "Zhè zuò chéngshì de jīngjì fāzhǎn hěn kuài, lái le bù shǎo niánqīngrén zhǎo gōngzuò.", "Kinh tế thành phố này phát triển nhanh, nhiều người trẻ đến tìm việc."),
    usage("为了节省开支，我们选择了比较经济的旅行方式。", "Wèile jiéshěng kāizhī, wǒmen xuǎnzé le bǐjiào jīngjì de lǚxíng fāngshì.", "Để tiết kiệm chi phí, chúng tôi chọn cách đi du lịch kinh tế hơn."),
  ],
  "经历|jīng lì": [
    usage("第一次独自旅行的经历，让她变得更有自信。", "Dì-yī cì dúzì lǚxíng de jīnglì, ràng tā biàn de gèng yǒu zìxìn.", "Trải nghiệm lần đầu đi du lịch một mình khiến cô ấy tự tin hơn."),
    usage("他把自己在国外工作的经历写成了一本书。", "Tā bǎ zìjǐ zài guówài gōngzuò de jīnglì xiě chéng le yì běn shū.", "Anh ấy viết trải nghiệm làm việc ở nước ngoài của mình thành một cuốn sách."),
  ],
  "证明|zhèng míng": [
    usage("请带上收据，证明这台电脑是你买的。", "Qǐng dài shàng shōujù, zhèngmíng zhè tái diànnǎo shì nǐ mǎi de.", "Hãy mang theo hóa đơn để chứng minh chiếc máy tính này do bạn mua."),
    usage("这次考试的成绩证明她的努力没有白费。", "Zhè cì kǎoshì de chéngjì zhèngmíng tā de nǔlì méiyǒu báifèi.", "Kết quả kỳ thi lần này chứng minh nỗ lực của cô ấy không uổng phí."),
  ],
  "自信|zì xìn": [
    usage("多练习几次以后，他说中文时比以前自信多了。", "Duō liànxí jǐ cì yǐhòu, tā shuō Zhōngwén shí bǐ yǐqián zìxìn duō le.", "Sau khi luyện thêm vài lần, anh ấy nói tiếng Trung tự tin hơn trước nhiều."),
    usage("她对自己的选择很自信，不在意别人怎么评价。", "Tā duì zìjǐ de xuǎnzé hěn zìxìn, bú zàiyì biérén zěnme píngjià.", "Cô ấy rất tự tin với lựa chọn của mình và không bận tâm người khác đánh giá thế nào."),
  ],
  "穷|qióng": [
    usage("他小时候家里很穷，常常穿哥哥留下来的旧衣服。", "Tā xiǎoshíhou jiā lǐ hěn qióng, chángcháng chuān gēge liú xiàlai de jiù yīfu.", "Hồi nhỏ gia đình anh ấy rất nghèo, thường mặc quần áo cũ anh trai để lại."),
    usage("那时我们虽然穷，邻居却常常送些蔬菜给我们。", "Nà shí wǒmen suīrán qióng, línjū què chángcháng sòng xiē shūcài gěi wǒmen.", "Khi đó tuy chúng tôi nghèo nhưng hàng xóm thường tặng ít rau."),
  ],
  "态度|tài dù": [
    usage("遇到意见不同的时候，他的态度一直很平静。", "Yùdào yìjiàn bù tóng de shíhou, tā de tàidu yìzhí hěn píngjìng.", "Khi gặp ý kiến bất đồng, thái độ của anh ấy vẫn luôn điềm tĩnh."),
    usage("服务员道歉的态度很诚恳，客人也不再生气了。", "Fúwùyuán dàoqiàn de tàidu hěn chéngkěn, kèrén yě bú zài shēngqì le.", "Thái độ xin lỗi của nhân viên rất chân thành, khách cũng không còn giận nữa."),
  ],
  "无|wú": [
    usage("这家小店环境简单，屋里几乎无装饰，却让人觉得很舒服。", "Zhè jiā xiǎodiàn huánjìng jiǎndān, wū lǐ jīhū wú zhuāngshì, què ràng rén juéde hěn shūfu.", "Quán nhỏ này bài trí đơn giản, trong phòng hầu như không có đồ trang trí nhưng rất dễ chịu."),
    usage("机场附近无公共汽车，游客只好坐出租车。", "Jīchǎng fùjìn wú gōnggòng qìchē, yóukè zhǐhǎo zuò chūzūchē.", "Gần sân bay không có xe buýt, du khách đành đi taxi."),
  ],
  "许多|xǔ duō": [
    usage("搬到新城市以后，她认识了许多热心的邻居。", "Bān dào xīn chéngshì yǐhòu, tā rènshi le xǔduō rèxīn de línjū.", "Sau khi chuyển đến thành phố mới, cô ấy quen nhiều hàng xóm nhiệt tình."),
    usage("这座博物馆收藏了许多从不同国家来的艺术品。", "Zhè zuò bówùguǎn shōucáng le xǔduō cóng bù tóng guójiā lái de yìshùpǐn.", "Bảo tàng này lưu giữ nhiều tác phẩm nghệ thuật đến từ các nước khác nhau."),
  ],
  "直接|zhí jiē": [
    usage("如果你不知道怎么走，可以直接问车站的工作人员。", "Rúguǒ nǐ bù zhīdào zěnme zǒu, kěyǐ zhíjiē wèn chēzhàn de gōngzuò rényuán.", "Nếu không biết đường, bạn có thể hỏi trực tiếp nhân viên nhà ga."),
    usage("请把文件直接发给经理，不用先打印出来。", "Qǐng bǎ wénjiàn zhíjiē fā gěi jīnglǐ, bú yòng xiān dǎyìn chūlai.", "Hãy gửi thẳng tài liệu cho giám đốc, không cần in ra trước."),
  ],

  "加油站|jiā yóu zhàn": [
    usage("汽车快没油了，司机把车开进路边的加油站。", "Qìchē kuài méi yóu le, sījī bǎ chē kāi jìn lùbiān de jiāyóuzhàn.", "Xe sắp hết xăng, tài xế lái vào cây xăng bên đường."),
    usage("高速公路上的加油站也有小商店，可以买水和面包。", "Gāosùgōnglù shàng de jiāyóuzhàn yě yǒu xiǎo shāngdiàn, kěyǐ mǎi shuǐ hé miànbāo.", "Cây xăng trên đường cao tốc cũng có cửa hàng nhỏ bán nước và bánh mì."),
  ],
  "登机牌|dēng jī pái": [
    usage("办完手续后，工作人员把登机牌和护照还给了我。", "Bàn wán shǒuxù hòu, gōngzuò rényuán bǎ dēngjīpái hé hùzhào huán gěi le wǒ.", "Làm thủ tục xong, nhân viên trả thẻ lên máy bay và hộ chiếu cho tôi."),
    usage("登机牌上写着座位号码和开始登机的时间。", "Dēngjīpái shàng xiězhe zuòwèi hàomǎ hé kāishǐ dēngjī de shíjiān.", "Trên thẻ lên máy bay ghi số ghế và giờ bắt đầu lên máy bay."),
  ],
  "可怜|kě lián": [
    usage("那只可怜的小狗在雨里找不到回家的路。", "Nà zhī kělián de xiǎogǒu zài yǔ lǐ zhǎo bú dào huí jiā de lù.", "Chú chó tội nghiệp ấy không tìm được đường về nhà trong mưa."),
    usage("孩子一个人在门口等了很久，看起来很可怜。", "Háizi yí ge rén zài ménkǒu děng le hěn jiǔ, kàn qǐlai hěn kělián.", "Đứa trẻ đợi một mình ở cửa rất lâu, trông thật đáng thương."),
  ],
  "对面|duì miàn": [
    usage("银行对面有一家面包店，早上六点就开门。", "Yínháng duìmiàn yǒu yì jiā miànbāodiàn, zǎoshang liù diǎn jiù kāimén.", "Đối diện ngân hàng có một tiệm bánh mì mở cửa từ sáu giờ sáng."),
    usage("我住在邮局对面，过马路两分钟就到家。", "Wǒ zhù zài yóujú duìmiàn, guò mǎlù liǎng fēnzhōng jiù dào jiā.", "Tôi sống đối diện bưu điện, băng qua đường hai phút là về đến nhà."),
  ],
  "烤鸭|kǎo yā": [
    usage("来北京的第一天，我们和朋友一起去吃烤鸭。", "Lái Běijīng de dì-yī tiān, wǒmen hé péngyou yìqǐ qù chī kǎoyā.", "Ngày đầu đến Bắc Kinh, chúng tôi đi ăn vịt quay cùng bạn."),
    usage("这家饭店的烤鸭皮很脆，旁边还配了薄饼和黄瓜。", "Zhè jiā fàndiàn de kǎoyā pí hěn cuì, pángbiān hái pèi le báobǐng hé huángguā.", "Da vịt quay ở nhà hàng này rất giòn, còn ăn kèm bánh mỏng và dưa chuột."),
  ],
  "祝贺|zhù hè": [
    usage("朋友通过了汉语考试，我发短信祝贺她。", "Péngyou tōngguò le Hànyǔ kǎoshì, wǒ fā duǎnxìn zhùhè tā.", "Bạn tôi thi đỗ tiếng Trung, tôi nhắn tin chúc mừng cô ấy."),
    usage("大家一起祝贺新婚夫妇，祝他们生活幸福。", "Dàjiā yìqǐ zhùhè xīnhūn fūfù, zhù tāmen shēnghuó xìngfú.", "Mọi người cùng chúc mừng đôi vợ chồng mới cưới, chúc họ sống hạnh phúc."),
  ],
  "民族|mín zú": [
    usage("中国有许多民族，每个民族都有自己的文化和节日。", "Zhōngguó yǒu xǔduō mínzú, měi ge mínzú dōu yǒu zìjǐ de wénhuà hé jiérì.", "Trung Quốc có nhiều dân tộc, mỗi dân tộc đều có văn hóa và ngày lễ riêng."),
    usage("这家博物馆介绍了不同民族的服装和生活方式。", "Zhè jiā bówùguǎn jièshào le bù tóng mínzú de fúzhuāng hé shēnghuó fāngshì.", "Bảo tàng này giới thiệu trang phục và lối sống của các dân tộc khác nhau."),
  ],
  "打扮|dǎ bàn": [
    usage("参加婚礼以前，她把自己打扮得很漂亮。", "Cānjiā hūnlǐ yǐqián, tā bǎ zìjǐ dǎban de hěn piàoliang.", "Trước khi dự đám cưới, cô ấy ăn mặc thật đẹp."),
    usage("他平时打扮得很简单，工作时也不穿西装。", "Tā píngshí dǎban de hěn jiǎndān, gōngzuò shí yě bù chuān xīzhuāng.", "Ngày thường anh ấy ăn mặc giản dị, đi làm cũng không mặc vest."),
  ],
  "笑话|xiào huà": [
    usage("爷爷讲了一个小时候的笑话，把全家人都逗笑了。", "Yéye jiǎng le yí ge xiǎoshíhou de xiàohua, bǎ quán jiā rén dōu dòu xiào le.", "Ông kể một câu chuyện cười hồi nhỏ khiến cả nhà bật cười."),
    usage("这个笑话我听过很多次，每次还是忍不住笑。", "Zhège xiàohua wǒ tīng guo hěn duō cì, měi cì háishi rěn bú zhù xiào.", "Tôi nghe câu chuyện cười này nhiều lần rồi, lần nào vẫn không nhịn được cười."),
  ],
  "存|cún": [
    usage("我每个月存一点儿钱，准备年底带父母去旅行。", "Wǒ měi ge yuè cún yìdiǎnr qián, zhǔnbèi niándǐ dài fùmǔ qù lǚxíng.", "Mỗi tháng tôi tiết kiệm một ít tiền, định cuối năm đưa bố mẹ đi du lịch."),
    usage("手机里的照片太多了，我把重要的都存到电脑上。", "Shǒujī lǐ de zhàopiàn tài duō le, wǒ bǎ zhòngyào de dōu cún dào diànnǎo shàng.", "Ảnh trong điện thoại nhiều quá, tôi lưu những ảnh quan trọng vào máy tính."),
  ],
  "钥匙|yào shi": [
    usage("出门前我摸了摸口袋，确认钥匙还在里面。", "Chūmén qián wǒ mō le mō kǒudài, quèrèn yàoshi hái zài lǐmiàn.", "Trước khi ra ngoài tôi sờ túi để chắc chắn chìa khóa vẫn ở trong đó."),
    usage("他把新房子的钥匙交给了搬家公司的工作人员。", "Tā bǎ xīn fángzi de yàoshi jiāo gěi le bānjiā gōngsī de gōngzuò rényuán.", "Anh ấy đưa chìa khóa nhà mới cho nhân viên công ty chuyển nhà."),
  ],
  "高速公路|gāo sù gōng lù": [
    usage("这条高速公路连接两个城市，开车一个小时就能到。", "Zhè tiáo gāosùgōnglù liánjiē liǎng ge chéngshì, kāichē yí ge xiǎoshí jiù néng dào.", "Đường cao tốc này nối hai thành phố, lái xe một tiếng là đến."),
    usage("高速公路上发生了交通事故，后面的车排起了长队。", "Gāosùgōnglù shàng fāshēng le jiāotōng shìgù, hòumiàn de chē pái qǐ le cháng duì.", "Đã xảy ra tai nạn trên đường cao tốc, xe phía sau xếp hàng dài."),
  ],
  "合格|hé gé": [
    usage("这批产品经过检查以后，质量都合格。", "Zhè pī chǎnpǐn jīngguò jiǎnchá yǐhòu, zhìliàng dōu hégé.", "Lô sản phẩm này đều đạt chất lượng sau khi kiểm tra."),
    usage("只有成绩合格的学生才能参加下一阶段的训练。", "Zhǐyǒu chéngjì hégé de xuésheng cái néng cānjiā xià yí jiēduàn de xùnliàn.", "Chỉ học sinh đạt yêu cầu mới có thể tham gia đợt huấn luyện tiếp theo."),
  ],
  "干杯|gān bēi": [
    usage("新同事加入我们的团队，大家举起杯子一起干杯。", "Xīn tóngshì jiārù wǒmen de tuánduì, dàjiā jǔ qǐ bēizi yìqǐ gānbēi.", "Đồng nghiệp mới gia nhập nhóm, mọi người nâng cốc cùng chúc mừng."),
    usage("生日聚会上，朋友们为她的健康干杯。", "Shēngrì jùhuì shàng, péngyoumen wèi tā de jiànkāng gānbēi.", "Trong tiệc sinh nhật, bạn bè cùng nâng cốc chúc cô ấy khỏe mạnh."),
  ],
  "究竟|jiū jìng": [
    usage("大家讨论了半天，还是不知道问题究竟出在哪里。", "Dàjiā tǎolùn le bàn tiān, háishi bù zhīdào wèntí jiūjìng chū zài nǎlǐ.", "Mọi người bàn luận nửa ngày mà vẫn không biết rốt cuộc vấn đề nằm ở đâu."),
    usage("这条路究竟通不通？我们最好先问一下警察。", "Zhè tiáo lù jiūjìng tōng bu tōng? Wǒmen zuìhǎo xiān wèn yíxià jǐngchá.", "Con đường này rốt cuộc có thông không? Tốt nhất chúng ta hỏi cảnh sát trước."),
  ],
  "怪|guài": [
    usage("这家小店的面条怪好吃的，我下次还想来。", "Zhè jiā xiǎodiàn de miàntiáo guài hǎochī de, wǒ xià cì hái xiǎng lái.", "Mì ở quán nhỏ này khá ngon, lần sau tôi vẫn muốn đến."),
    usage("今天外面怪冷的，出门最好戴上围巾。", "Jīntiān wàimiàn guài lěng de, chūmén zuìhǎo dài shàng wéijīn.", "Hôm nay ngoài trời khá lạnh, ra ngoài tốt nhất quàng khăn."),
  ],
  "长江|cháng jiāng": [
    usage("长江流过许多城市，沿岸有不少历史悠久的地方。", "Chángjiāng liúguò xǔduō chéngshì, yán'àn yǒu bù shǎo lìshǐ yōujiǔ de dìfang.", "Trường Giang chảy qua nhiều thành phố, dọc bờ có nhiều nơi lâu đời."),
    usage("我们坐船游长江，傍晚时看见太阳慢慢落下去。", "Wǒmen zuò chuán yóu Chángjiāng, bàngwǎn shí kànjiàn tàiyáng mànmàn luò xiàqu.", "Chúng tôi đi thuyền trên Trường Giang, chiều tối nhìn mặt trời từ từ lặn."),
  ],
  "羽毛球|yǔ máo qiú": [
    usage("下班以后我和同事去体育馆打羽毛球。", "Xiàbān yǐhòu wǒ hé tóngshì qù tǐyùguǎn dǎ yǔmáoqiú.", "Tan làm tôi đi đánh cầu lông với đồng nghiệp ở nhà thi đấu."),
    usage("她打羽毛球打得很好，常常代表学校参加比赛。", "Tā dǎ yǔmáoqiú dǎ de hěn hǎo, chángcháng dàibiǎo xuéxiào cānjiā bǐsài.", "Cô ấy chơi cầu lông rất giỏi, thường đại diện trường đi thi đấu."),
  ],
  "不得不|bù dé bù": [
    usage("因为大雪封路，我们不得不在旅馆多住一晚。", "Yīnwèi dàxuě fēng lù, wǒmen bùdébù zài lǚguǎn duō zhù yì wǎn.", "Vì tuyết lớn chặn đường, chúng tôi đành ở thêm một đêm tại khách sạn."),
    usage("眼睛有点儿疼，他不得不暂时停下工作休息。", "Yǎnjing yǒudiǎnr téng, tā bùdébù zànshí tíng xià gōngzuò xiūxi.", "Mắt hơi đau, anh ấy đành tạm dừng công việc để nghỉ ngơi."),
  ],
  "到处|dào chù": [
    usage("春天来了，公园里到处都是刚开的花。", "Chūntiān lái le, gōngyuán lǐ dàochù dōu shì gāng kāi de huā.", "Mùa xuân đến, trong công viên khắp nơi đều có hoa vừa nở."),
    usage("搬家以后我到处找剪刀，最后才发现它在厨房。", "Bānjiā yǐhòu wǒ dàochù zhǎo jiǎndāo, zuìhòu cái fāxiàn tā zài chúfáng.", "Sau khi chuyển nhà tôi tìm kéo khắp nơi, cuối cùng mới thấy nó trong bếp."),
  ],
  "降低|jiàng dī": [
    usage("工厂换了新设备以后，生产成本降低了不少。", "Gōngchǎng huàn le xīn shèbèi yǐhòu, shēngchǎn chéngběn jiàngdī le bù shǎo.", "Sau khi nhà máy đổi thiết bị mới, chi phí sản xuất giảm đáng kể."),
    usage("医生建议少吃盐，这样可以降低得高血压的危险。", "Yīshēng jiànyì shǎo chī yán, zhèyàng kěyǐ jiàngdī dé gāoxuèyā de wēixiǎn.", "Bác sĩ khuyên ăn ít muối để giảm nguy cơ mắc huyết áp cao."),
  ],
  "拒绝|jù jué": [
    usage("她拒绝了朋友的邀请，因为那天要照顾生病的母亲。", "Tā jùjué le péngyou de yāoqǐng, yīnwèi nà tiān yào zhàogù shēngbìng de mǔqin.", "Cô ấy từ chối lời mời của bạn vì hôm đó phải chăm mẹ bị ốm."),
    usage("如果不想参加，可以礼貌地拒绝，不必找借口。", "Rúguǒ bù xiǎng cānjiā, kěyǐ lǐmào de jùjué, bú bì zhǎo jièkǒu.", "Nếu không muốn tham gia, bạn có thể lịch sự từ chối mà không cần viện cớ."),
  ],
  "理解|lǐ jiě": [
    usage("老师换了一个例子以后，我终于理解这个语法了。", "Lǎoshī huàn le yí ge lìzi yǐhòu, wǒ zhōngyú lǐjiě zhège yǔfǎ le.", "Sau khi giáo viên đổi ví dụ, cuối cùng tôi cũng hiểu ngữ pháp này."),
    usage("朋友虽然不同意我的决定，但她理解我为什么这样选择。", "Péngyou suīrán bù tóngyì wǒ de juédìng, dàn tā lǐjiě wǒ wèishénme zhèyàng xuǎnzé.", "Dù không đồng ý với quyết định của tôi, bạn vẫn hiểu vì sao tôi chọn như vậy."),
  ],
  "区别|qū bié": [
    usage("这两种手机看起来一样，最大的区别是电池时间不同。", "Zhè liǎng zhǒng shǒujī kàn qǐlai yíyàng, zuì dà de qūbié shì diànchí shíjiān bù tóng.", "Hai loại điện thoại trông giống nhau, khác biệt lớn nhất là thời lượng pin."),
    usage("老师让我们比较这两个词的区别，再各写一句话。", "Lǎoshī ràng wǒmen bǐjiào zhè liǎng ge cí de qūbié, zài gè xiě yí jù huà.", "Giáo viên yêu cầu chúng tôi so sánh sự khác nhau của hai từ rồi đặt mỗi từ một câu."),
  ],
  "十分|shí fēn": [
    usage("这家旅馆离车站十分近，走几分钟就到了。", "Zhè jiā lǚguǎn lí chēzhàn shífēn jìn, zǒu jǐ fēnzhōng jiù dào le.", "Khách sạn này rất gần nhà ga, đi bộ vài phút là tới."),
    usage("听到孩子平安回家的消息，父母十分高兴。", "Tīngdào háizi píng'ān huí jiā de xiāoxi, fùmǔ shífēn gāoxìng.", "Nghe tin con về nhà an toàn, bố mẹ vô cùng vui mừng."),
  ],
  "无聊|wú liáo": [
    usage("下雨不能出去玩儿，他在家看了一下午电影，还是觉得无聊。", "Xià yǔ bù néng chūqù wánr, tā zài jiā kàn le yí xiàwǔ diànyǐng, háishi juéde wúliáo.", "Trời mưa không đi chơi được, anh ấy xem phim cả chiều ở nhà mà vẫn thấy chán."),
    usage("如果只坐着等车，时间会过得很无聊。", "Rúguǒ zhǐ zuòzhe děng chē, shíjiān huì guò de hěn wúliáo.", "Nếu chỉ ngồi chờ xe thì thời gian sẽ trôi qua rất nhàm chán."),
  ],
  "于是|yú shì": [
    usage("外面下起了大雨，于是我们决定改坐地铁回家。", "Wàimiàn xià qǐ le dàyǔ, yúshì wǒmen juédìng gǎi zuò dìtiě huí jiā.", "Bên ngoài bắt đầu mưa to, thế là chúng tôi quyết định đổi sang đi tàu điện ngầm về."),
    usage("他在地图上找不到那家店，于是打电话请朋友说明路线。", "Tā zài dìtú shàng zhǎo bú dào nà jiā diàn, yúshì dǎ diànhuà qǐng péngyou shuōmíng lùxiàn.", "Anh ấy không tìm thấy cửa hàng trên bản đồ, thế là gọi bạn nhờ chỉ đường."),
  ],
};
