import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel4Lessons1to6and8to11Examples: Record<number, Record<string, VocabularyExample[]>> = {
  1: {
    "看法|kàn fǎ": [
      usage("关于搬家的事，我想听听你的看法。", "Guānyú bānjiā de shì, wǒ xiǎng tīngting nǐ de kànfǎ.", "Về chuyện chuyển nhà, tôi muốn nghe quan điểm của bạn."),
      usage("每个人对幸福的看法都不一样。", "Měi ge rén duì xìngfú de kànfǎ dōu bù yíyàng.", "Mỗi người có quan niệm khác nhau về hạnh phúc."),
    ],
    "力气|lì qì": [
      usage("箱子太重了，我一个人没有力气搬上楼。", "Xiāngzi tài zhòng le, wǒ yí ge rén méi yǒu lìqi bān shàng lóu.", "Thùng nặng quá, một mình tôi không đủ sức mang lên lầu."),
      usage("她休息了一会儿，恢复了力气，又继续走路。", "Tā xiūxi le yíhuìr, huīfù le lìqi, yòu jìxù zǒulù.", "Cô ấy nghỉ một lát, lấy lại sức rồi tiếp tục đi bộ."),
    ],
    "暖和|nuǎn huo": [
      usage("太阳出来以后，屋子里一下子暖和多了。", "Tàiyáng chūlai yǐhòu, wūzi lǐ yíxiàzi nuǎnhuo duō le.", "Sau khi mặt trời lên, trong nhà ấm hơn hẳn."),
      usage("这件毛衣很暖和，冬天穿着正合适。", "Zhè jiàn máoyī hěn nuǎnhuo, dōngtiān chuānzhe zhèng héshì.", "Áo len này rất ấm, mặc vào mùa đông vừa hợp."),
    ],
    "取|qǔ": [
      usage("我下班以后去银行取钱，再到超市买菜。", "Wǒ xiàbān yǐhòu qù yínháng qǔ qián, zài dào chāoshì mǎi cài.", "Tan làm tôi đến ngân hàng rút tiền rồi đi siêu thị mua rau."),
      usage("请到前台取房间的钥匙，退房时也交在那里。", "Qǐng dào qiántái qǔ fángjiān de yàoshi, tuìfáng shí yě jiāo zài nàli.", "Hãy đến quầy lễ tân lấy chìa khóa phòng, lúc trả phòng cũng nộp ở đó."),
    ],
    "汤|tāng": [
      usage("妈妈煮了一锅鸡汤，给刚回家的哥哥喝。", "Māma zhǔ le yì guō jītāng, gěi gāng huí jiā de gēge hē.", "Mẹ nấu một nồi canh gà cho anh trai vừa về nhà uống."),
      usage("这碗汤有点儿烫，等凉一些再喝吧。", "Zhè wǎn tāng yǒudiǎnr tàng, děng liáng yìxiē zài hē ba.", "Bát canh này hơi nóng, đợi nguội bớt rồi uống nhé."),
    ],
    "亚洲|yà zhōu": [
      usage("亚洲有很多国家，每个地方的饮食习惯都不同。", "Yàzhōu yǒu hěn duō guójiā, měi ge dìfang de yǐnshí xíguàn dōu bù tóng.", "Châu Á có nhiều quốc gia, thói quen ăn uống mỗi nơi đều khác nhau."),
      usage("我姐姐去过亚洲几个国家，最喜欢越南的海边。", "Wǒ jiějie qù guo Yàzhōu jǐ ge guójiā, zuì xǐhuan Yuènán de hǎibiān.", "Chị tôi từng đến vài nước châu Á, thích bờ biển Việt Nam nhất."),
    ],
  },
  2: {
    "骄傲|jiāo ào": [
      usage("女儿第一次自己坐飞机，父母为她感到骄傲。", "Nǚ'ér dì-yī cì zìjǐ zuò fēijī, fùmǔ wèi tā gǎndào jiāo'ào.", "Con gái lần đầu tự đi máy bay, bố mẹ cảm thấy tự hào về cô bé."),
      usage("他有一点儿骄傲，总觉得自己的办法最好。", "Tā yǒu yìdiǎnr jiāo'ào, zǒng juéde zìjǐ de bànfǎ zuì hǎo.", "Anh ấy hơi kiêu ngạo, luôn cho rằng cách của mình là tốt nhất."),
    ],
    "考虑|kǎo lǜ": [
      usage("买车以前要考虑停车和保养的费用。", "Mǎi chē yǐqián yào kǎolǜ tíngchē hé bǎoyǎng de fèiyòng.", "Trước khi mua xe cần cân nhắc chi phí đỗ xe và bảo dưỡng."),
      usage("她考虑了几天，最后决定接受这份工作。", "Tā kǎolǜ le jǐ tiān, zuìhòu juédìng jiēshòu zhè fèn gōngzuò.", "Cô ấy suy nghĩ vài ngày rồi cuối cùng quyết định nhận công việc này."),
    ],
    "缺点|quē diǎn": [
      usage("这台电脑的缺点是电池用不了太久。", "Zhè tái diànnǎo de quēdiǎn shì diànchí yòng bu liǎo tài jiǔ.", "Nhược điểm của máy tính này là pin không dùng được lâu."),
      usage("他愿意听别人指出自己的缺点，也努力改正。", "Tā yuànyì tīng biérén zhǐchū zìjǐ de quēdiǎn, yě nǔlì gǎizhèng.", "Anh ấy sẵn lòng nghe người khác chỉ ra khuyết điểm và cố gắng sửa."),
    ],
    "使用|shǐ yòng": [
      usage("第一次使用这台机器以前，请先读一下说明书。", "Dì-yī cì shǐyòng zhè tái jīqì yǐqián, qǐng xiān dú yíxià shuōmíngshū.", "Trước khi dùng chiếc máy này lần đầu, hãy đọc hướng dẫn trước."),
      usage("这个软件使用起来很简单，老年人也能学会。", "Zhège ruǎnjiàn shǐyòng qǐlai hěn jiǎndān, lǎoniánrén yě néng xuéhuì.", "Phần mềm này dùng rất đơn giản, người lớn tuổi cũng học được."),
    ],
    "糖|táng": [
      usage("医生让我少吃糖，所以我喝咖啡时不再加糖。", "Yīshēng ràng wǒ shǎo chī táng, suǒyǐ wǒ hē kāfēi shí bú zài jiā táng.", "Bác sĩ bảo tôi ăn ít đường nên tôi không cho đường vào cà phê nữa."),
      usage("这杯茶太苦了，放一点儿糖会好喝些。", "Zhè bēi chá tài kǔ le, fàng yìdiǎnr táng huì hǎohē xiē.", "Trà này đắng quá, cho một ít đường sẽ dễ uống hơn."),
    ],
    "吸引|xī yǐn": [
      usage("橱窗里的新书吸引了不少路过的学生。", "Chúchuāng lǐ de xīn shū xīyǐn le bù shǎo lùguò de xuésheng.", "Những cuốn sách mới trong tủ kính thu hút khá nhiều học sinh đi ngang."),
      usage("海边的日落很美，吸引游客停下来拍照。", "Hǎibiān de rìluò hěn měi, xīyǐn yóukè tíng xiàlai pāizhào.", "Hoàng hôn bên biển rất đẹp, thu hút du khách dừng lại chụp ảnh."),
    ],
  },
  3: {
    "厨房|chú fáng": [
      usage("厨房的窗户开着，炒菜的味道很快就散了。", "Chúfáng de chuānghu kāizhe, chǎocài de wèidao hěn kuài jiù sàn le.", "Cửa sổ bếp đang mở nên mùi xào nấu nhanh chóng bay đi."),
      usage("吃完晚饭以后，他主动把厨房收拾干净。", "Chī wán wǎnfàn yǐhòu, tā zhǔdòng bǎ chúfáng shōushi gānjìng.", "Ăn tối xong, anh ấy chủ động dọn bếp sạch sẽ."),
    ],
    "获得|huò dé": [
      usage("她因为工作认真，获得了同事们的信任。", "Tā yīnwèi gōngzuò rènzhēn, huòdé le tóngshìmen de xìnrèn.", "Vì làm việc nghiêm túc, cô ấy giành được sự tin tưởng của đồng nghiệp."),
      usage("这部电影获得了很多观众的好评。", "Zhè bù diànyǐng huòdé le hěn duō guānzhòng de hǎopíng.", "Bộ phim này nhận được nhiều lời khen từ khán giả."),
    ],
    "教授|jiào shòu": [
      usage("那位教授每周给学生讲一次中国历史。", "Nà wèi jiàoshòu měi zhōu gěi xuésheng jiǎng yí cì Zhōngguó lìshǐ.", "Vị giáo sư ấy mỗi tuần giảng lịch sử Trung Quốc cho sinh viên một lần."),
      usage("我在讲座结束后向教授请教了一个问题。", "Wǒ zài jiǎngzuò jiéshù hòu xiàng jiàoshòu qǐngjiào le yí ge wèntí.", "Sau buổi nói chuyện, tôi hỏi giáo sư một câu."),
    ],
    "排列|pái liè": [
      usage("请把这些照片按照拍摄时间排列，再放进相册。", "Qǐng bǎ zhèxiē zhàopiàn ànzhào pāishè shíjiān páiliè, zài fàng jìn xiàngcè.", "Hãy sắp xếp những bức ảnh này theo thời gian chụp rồi cho vào album."),
      usage("桌上的杯子排列得很整齐，客人来了就能直接使用。", "Zhuō shàng de bēizi páiliè de hěn zhěngqí, kèrén lái le jiù néng zhíjiē shǐyòng.", "Những chiếc cốc trên bàn được xếp ngay ngắn, khách đến có thể dùng ngay."),
    ],
    "缺少|quē shǎo": [
      usage("这份报告缺少最后一页，麻烦你再打印一张。", "Zhè fèn bàogào quēshǎo zuìhòu yí yè, máfan nǐ zài dǎyìn yì zhāng.", "Bản báo cáo này thiếu trang cuối, phiền bạn in thêm một trang."),
      usage("孩子缺少睡眠，白天上课时总是打哈欠。", "Háizi quēshǎo shuìmián, báitiān shàngkè shí zǒngshì dǎ hāqian.", "Đứa trẻ thiếu ngủ nên ban ngày đi học cứ ngáp."),
    ],
    "世纪|shì jì": [
      usage("这座钟楼建于十九世纪，已经有一百多年了。", "Zhè zuò zhōnglóu jiàn yú shíjiǔ shìjì, yǐjīng yǒu yì bǎi duō nián le.", "Tháp đồng hồ này được xây vào thế kỷ 19, đã hơn một trăm năm tuổi."),
      usage("二十一世纪的孩子从小就会使用电脑和手机。", "Èrshíyī shìjì de háizi cóng xiǎo jiù huì shǐyòng diànnǎo hé shǒujī.", "Trẻ em thế kỷ 21 biết dùng máy tính và điện thoại từ nhỏ."),
    ],
    "咸|xián": [
      usage("这碗汤有点儿咸，最好再加一些热水。", "Zhè wǎn tāng yǒudiǎnr xián, zuìhǎo zài jiā yìxiē rèshuǐ.", "Canh này hơi mặn, tốt nhất cho thêm ít nước nóng."),
      usage("妈妈做菜喜欢清淡，我觉得这道鱼不咸不辣正合适。", "Māma zuòcài xǐhuan qīngdàn, wǒ juéde zhè dào yú bù xián bú là zhèng héshì.", "Mẹ thích nấu nhạt, tôi thấy món cá này không mặn cũng không cay là vừa."),
    ],
  },
  4: {
    "积极|jī jí": [
      usage("她积极参加社区活动，认识了很多新朋友。", "Tā jījí cānjiā shèqū huódòng, rènshi le hěn duō xīn péngyou.", "Cô ấy tích cực tham gia hoạt động cộng đồng và quen nhiều bạn mới."),
      usage("面对困难时，保持积极的态度会让人更有信心。", "Miànduì kùnnan shí, bǎochí jījí de tàidu huì ràng rén gèng yǒu xìnxīn.", "Khi đối mặt khó khăn, giữ thái độ tích cực sẽ giúp người ta tự tin hơn."),
    ],
    "判断|pàn duàn": [
      usage("只看一张照片，很难判断这里的天气怎么样。", "Zhǐ kàn yì zhāng zhàopiàn, hěn nán pànduàn zhèlǐ de tiānqì zěnmeyàng.", "Chỉ nhìn một bức ảnh thì khó phán đoán thời tiết ở đây thế nào."),
      usage("请先听完双方的解释，再判断谁的办法更合适。", "Qǐng xiān tīng wán shuāngfāng de jiěshì, zài pànduàn shéi de bànfǎ gèng héshì.", "Hãy nghe lời giải thích của cả hai bên rồi mới phán đoán cách nào phù hợp hơn."),
    ],
    "却|què": [
      usage("我以为路上会很堵，没想到今天却很顺利。", "Wǒ yǐwéi lùshang huì hěn dǔ, méi xiǎngdào jīntiān què hěn shùnlì.", "Tôi tưởng đường sẽ tắc, không ngờ hôm nay lại rất thông thoáng."),
      usage("他年纪不大，却已经能独自照顾全家。", "Tā niánjì bú dà, què yǐjīng néng dúzì zhàogù quán jiā.", "Anh ấy còn trẻ nhưng đã có thể tự chăm sóc cả gia đình."),
    ],
    "羡慕|xiàn mù": [
      usage("我很羡慕哥哥能一边工作一边继续学习。", "Wǒ hěn xiànmù gēge néng yìbiān gōngzuò yìbiān jìxù xuéxí.", "Tôi rất ngưỡng mộ anh trai có thể vừa làm vừa tiếp tục học."),
      usage("她羡慕邻居家的花园，也开始在阳台上种花。", "Tā xiànmù línjū jiā de huāyuán, yě kāishǐ zài yángtái shàng zhòng huā.", "Cô ấy ngưỡng mộ khu vườn nhà hàng xóm nên cũng bắt đầu trồng hoa ở ban công."),
    ],
  },
  5: {
    "烦恼|fán nǎo": [
      usage("找工作的时候遇到一些烦恼，她就和朋友聊一聊。", "Zhǎo gōngzuò de shíhou yùdào yìxiē fánnǎo, tā jiù hé péngyou liáo yi liáo.", "Gặp vài phiền muộn khi tìm việc, cô ấy trò chuyện với bạn bè."),
      usage("孩子最近为考试成绩烦恼，晚上常常睡不着。", "Háizi zuìjìn wèi kǎoshì chéngjì fánnǎo, wǎnshang chángcháng shuì bu zháo.", "Gần đây đứa trẻ lo lắng về điểm thi, buổi tối thường không ngủ được."),
    ],
    "功夫|gōng fū": [
      usage("他花了不少功夫练习发音，现在说得清楚多了。", "Tā huā le bù shǎo gōngfu liànxí fāyīn, xiànzài shuō de qīngchu duō le.", "Anh ấy bỏ nhiều công sức luyện phát âm, giờ nói rõ hơn nhiều."),
      usage("做这道菜要下点儿功夫，光准备材料就得半个小时。", "Zuò zhè dào cài yào xià diǎnr gōngfu, guāng zhǔnbèi cáiliào jiù děi bàn ge xiǎoshí.", "Nấu món này cần bỏ công sức, riêng chuẩn bị nguyên liệu đã mất nửa tiếng."),
    ],
    "陪|péi": [
      usage("周末我陪奶奶去公园散步，顺便买些水果。", "Zhōumò wǒ péi nǎinai qù gōngyuán sànbù, shùnbiàn mǎi xiē shuǐguǒ.", "Cuối tuần tôi đi dạo công viên cùng bà, tiện thể mua ít trái cây."),
      usage("他请假在家陪生病的儿子，没有去公司。", "Tā qǐngjià zài jiā péi shēngbìng de érzi, méiyǒu qù gōngsī.", "Anh ấy xin nghỉ ở nhà chăm con trai bị ốm, không đến công ty."),
    ],
    "然而|rán ér": [
      usage("我们都做好了出发的准备，然而火车突然晚点了。", "Wǒmen dōu zuò hǎo le chūfā de zhǔnbèi, rán'ér huǒchē tūrán wǎndiǎn le.", "Chúng tôi đã chuẩn bị khởi hành, vậy mà tàu đột nhiên bị trễ."),
      usage("这份工作收入不高，然而能让我学到很多新东西。", "Zhè fèn gōngzuò shōurù bù gāo, rán'ér néng ràng wǒ xué dào hěn duō xīn dōngxi.", "Công việc này thu nhập không cao, nhưng lại giúp tôi học được nhiều điều mới."),
    ],
    "收拾|shōu shí": [
      usage("客人快到了，我们先把客厅收拾一下。", "Kèrén kuài dào le, wǒmen xiān bǎ kètīng shōushi yíxià.", "Khách sắp đến, chúng ta dọn phòng khách trước nhé."),
      usage("旅行回来以后，她把衣服收拾好，放进衣柜里。", "Lǚxíng huílai yǐhòu, tā bǎ yīfu shōushi hǎo, fàng jìn yīguì lǐ.", "Sau chuyến đi, cô ấy thu dọn quần áo và cất vào tủ."),
    ],
    "相反|xiāng fǎn": [
      usage("我以为这家店很贵，相反，午餐比附近的店便宜。", "Wǒ yǐwéi zhè jiā diàn hěn guì, xiāngfǎn, wǔcān bǐ fùjìn de diàn piányi.", "Tôi tưởng quán này đắt, trái lại bữa trưa rẻ hơn quán gần đó."),
      usage("他不但没有生气，相反还笑着安慰了我。", "Tā búdàn méiyǒu shēngqì, xiāngfǎn hái xiàozhe ānwèi le wǒ.", "Anh ấy không những không giận mà ngược lại còn mỉm cười an ủi tôi."),
    ],
    "阳光|yáng guāng": [
      usage("雨停以后，阳光照进房间，地板很快就干了。", "Yǔ tíng yǐhòu, yángguāng zhào jìn fángjiān, dìbǎn hěn kuài jiù gān le.", "Sau khi mưa tạnh, nắng chiếu vào phòng làm sàn nhanh khô."),
      usage("阳光太强的时候，我会戴帽子保护眼睛。", "Yángguāng tài qiáng de shíhou, wǒ huì dài màozi bǎohù yǎnjing.", "Khi nắng quá gắt, tôi đội mũ để bảo vệ mắt."),
    ],
  },
  6: {
    "错误|cuò wù": [
      usage("核对地址时发现了一个错误，他马上联系快递员更正。", "Héduì dìzhǐ shí fāxiàn le yí ge cuòwù, tā mǎshàng liánxì kuàidìyuán gēngzhèng.", "Khi kiểm tra địa chỉ, anh ấy phát hiện một lỗi và lập tức liên hệ nhân viên giao hàng để sửa."),
      usage("老师没有批评我，只是让我把错误的地方改正。", "Lǎoshī méiyǒu pīpíng wǒ, zhǐshì ràng wǒ bǎ cuòwù de dìfang gǎizhèng.", "Giáo viên không phê bình tôi, chỉ bảo sửa chỗ sai."),
    ],
    "客厅|kè tīng": [
      usage("爷爷坐在客厅看新闻，奶奶在厨房准备晚饭。", "Yéye zuò zài kètīng kàn xīnwén, nǎinai zài chúfáng zhǔnbèi wǎnfàn.", "Ông ngồi xem tin tức trong phòng khách, bà chuẩn bị bữa tối trong bếp."),
      usage("朋友来家里做客时，我们通常在客厅聊天。", "Péngyou lái jiā lǐ zuòkè shí, wǒmen tōngcháng zài kètīng liáotiān.", "Khi bạn đến nhà chơi, chúng tôi thường trò chuyện trong phòng khách."),
    ],
    "马虎|mǎ hu": [
      usage("检查合同不能太马虎，日期和金额都要看清楚。", "Jiǎnchá hétong bù néng tài mǎhu, rìqī hé jīn'é dōu yào kàn qīngchu.", "Kiểm tra hợp đồng không thể qua loa, phải xem rõ ngày tháng và số tiền."),
      usage("他做事有点儿马虎，常常忘记带办公室的钥匙。", "Tā zuòshì yǒudiǎnr mǎhu, chángcháng wàngjì dài bàngōngshì de yàoshi.", "Anh ấy làm việc hơi cẩu thả, thường quên mang chìa khóa văn phòng."),
    ],
    "任何|rèn hé": [
      usage("遇到任何问题，都可以给客服打电话。", "Yùdào rènhé wèntí, dōu kěyǐ gěi kèfú dǎ diànhuà.", "Gặp bất kỳ vấn đề gì, bạn đều có thể gọi dịch vụ khách hàng."),
      usage("这家旅馆不接受任何现金以外的付款方式。", "Zhè jiā lǚguǎn bù jiēshòu rènhé xiànjīn yǐwài de fùkuǎn fāngshì.", "Khách sạn này không chấp nhận phương thức thanh toán nào ngoài tiền mặt."),
    ],
    "首先|shǒu xiān": [
      usage("做饭以前首先要洗手，然后再准备新鲜的材料。", "Zuòfàn yǐqián shǒuxiān yào xǐ shǒu, ránhòu zài zhǔnbèi xīnxiān de cáiliào.", "Trước khi nấu ăn, đầu tiên phải rửa tay rồi chuẩn bị nguyên liệu tươi."),
      usage("请首先介绍一下自己，再说说你为什么喜欢这份工作。", "Qǐng shǒuxiān jièshào yíxià zìjǐ, zài shuōshuo nǐ wèishénme xǐhuan zhè fèn gōngzuò.", "Trước tiên hãy giới thiệu bản thân rồi nói vì sao bạn thích công việc này."),
    ],
    "讨厌|tǎo yàn": [
      usage("我最讨厌别人说话不算数，所以答应的事一定会做到。", "Wǒ zuì tǎoyàn biérén shuōhuà bú suànshù, suǒyǐ dāying de shì yídìng huì zuòdào.", "Tôi ghét nhất người khác thất hứa nên việc đã hứa nhất định sẽ làm."),
      usage("她讨厌下雨天，因为路上又湿又滑。", "Tā tǎoyàn xiàyǔtiān, yīnwèi lùshang yòu shī yòu huá.", "Cô ấy ghét ngày mưa vì đường vừa ướt vừa trơn."),
    ],
    "香|xiāng": [
      usage("厨房里飘出米饭的香味，弟弟马上跑去看晚饭好了没有。", "Chúfáng lǐ piāo chū mǐfàn de xiāngwèi, dìdi mǎshàng pǎo qù kàn wǎnfàn hǎo le méiyǒu.", "Mùi cơm thơm bay ra từ bếp, em trai chạy đi xem bữa tối xong chưa."),
      usage("这朵花闻起来很香，放在窗边整个房间都能闻到。", "Zhè duǒ huā wén qǐlai hěn xiāng, fàng zài chuāngbiān zhěng ge fángjiān dōu néng wéndào.", "Bông hoa này rất thơm, đặt bên cửa sổ là cả phòng đều ngửi thấy."),
    ],
    "样子|yàng zi": [
      usage("这双鞋的样子很好看，不过穿久了脚会有点儿疼。", "Zhè shuāng xié de yàngzi hěn hǎokàn, búguò chuān jiǔ le jiǎo huì yǒudiǎnr téng.", "Đôi giày này trông đẹp, nhưng mang lâu thì chân hơi đau."),
      usage("他一脸着急的样子，好像忘了带重要的文件。", "Tā yì liǎn zhāojí de yàngzi, hǎoxiàng wàng le dài zhòngyào de wénjiàn.", "Anh ấy có vẻ mặt lo lắng, hình như quên mang tài liệu quan trọng."),
    ],
  },
  8: {
    "故意|gù yì": [
      usage("她不是故意迟到的，路上发生了交通事故。", "Tā bú shì gùyì chídào de, lùshang fāshēng le jiāotōng shìgù.", "Cô ấy không cố ý đến muộn, trên đường đã xảy ra tai nạn."),
      usage("弟弟故意把声音放小，怕吵醒正在睡觉的奶奶。", "Dìdi gùyì bǎ shēngyīn fàng xiǎo, pà chǎoxǐng zhèngzài shuìjiào de nǎinai.", "Em trai cố ý hạ nhỏ tiếng vì sợ đánh thức bà đang ngủ."),
    ],
    "满|mǎn": [
      usage("地铁车厢已经坐满了人，我们等下一班吧。", "Dìtiě chēxiāng yǐjīng zuò mǎn le rén, wǒmen děng xià yì bān ba.", "Toa tàu điện ngầm đã kín người, chúng ta đợi chuyến sau nhé."),
      usage("她把行李箱装满了书，最后连衣服都放不进去。", "Tā bǎ xínglixiāng zhuāng mǎn le shū, zuìhòu lián yīfu dōu fàng bu jìnqù.", "Cô ấy nhét đầy sách vào vali, cuối cùng đến quần áo cũng không bỏ vào được."),
    ],
    "脾气|pí qì": [
      usage("他平时脾气很好，很少因为小事发火。", "Tā píngshí píqi hěn hǎo, hěn shǎo yīnwèi xiǎoshì fāhuǒ.", "Ngày thường anh ấy tính tình rất tốt, hiếm khi nổi giận vì chuyện nhỏ."),
      usage("奶奶的脾气有点儿急，不过她从来不责怪孩子。", "Nǎinai de píqi yǒudiǎnr jí, búguò tā cónglái bù zéguài háizi.", "Bà hơi nóng tính nhưng chưa bao giờ trách mắng trẻ con."),
    ],
    "任务|rèn wù": [
      usage("今天的任务是整理书架，再把旧书送到图书馆。", "Jīntiān de rènwù shì zhěnglǐ shūjià, zài bǎ jiù shū sòng dào túshūguǎn.", "Nhiệm vụ hôm nay là sắp xếp giá sách rồi mang sách cũ đến thư viện."),
      usage("经理把重要任务交给了最有经验的同事。", "Jīnglǐ bǎ zhòngyào rènwù jiāo gěi le zuì yǒu jīngyàn de tóngshì.", "Giám đốc giao nhiệm vụ quan trọng cho đồng nghiệp giàu kinh nghiệm nhất."),
    ],
    "特点|tè diǎn": [
      usage("这款手机最大的特点是电池很耐用。", "Zhè kuǎn shǒujī zuì dà de tèdiǎn shì diànchí hěn nàiyòng.", "Đặc điểm lớn nhất của mẫu điện thoại này là pin rất bền."),
      usage("南方的房子有一个特点，夏天常常比较潮湿。", "Nánfāng de fángzi yǒu yí ge tèdiǎn, xiàtiān chángcháng bǐjiào cháoshī.", "Nhà ở miền Nam có một đặc điểm là mùa hè thường khá ẩm."),
    ],
  },
  9: {
    "得（助动词）|de （ zhù dòng cí ）": [
      usage("你每天练习，就能说得更自然。", "Nǐ měitiān liànxí, jiù néng shuō de gèng zìrán.", "Bạn luyện tập mỗi ngày thì có thể nói tự nhiên hơn."),
      usage("这道题不难，我很快就做得出来。", "Zhè dào tí bù nán, wǒ hěn kuài jiù zuò de chūlai.", "Câu này không khó, tôi nhanh chóng làm ra được."),
    ],
    "房东|fáng dōng": [
      usage("房东同意把房租分两次交，减轻了我们的压力。", "Fángdōng tóngyì bǎ fángzū fēn liǎng cì jiāo, jiǎnqīng le wǒmen de yālì.", "Chủ nhà đồng ý chia tiền thuê thành hai lần đóng, giúp chúng tôi đỡ áp lực."),
      usage("我搬走以前给房东打电话，约好检查房间的时间。", "Wǒ bān zǒu yǐqián gěi fángdōng dǎ diànhuà, yuē hǎo jiǎnchá fángjiān de shíjiān.", "Trước khi chuyển đi, tôi gọi cho chủ nhà hẹn giờ kiểm tra phòng."),
    ],
    "及时|jí shí": [
      usage("多亏医生及时赶到，受伤的孩子很快就稳定下来。", "Duōkuī yīshēng jíshí gǎndào, shòushāng de háizi hěn kuài jiù wěndìng xiàlai.", "May bác sĩ đến kịp thời nên đứa trẻ bị thương nhanh chóng ổn định."),
      usage("有问题要及时告诉老师，不要等到考试前一天。", "Yǒu wèntí yào jíshí gàosu lǎoshī, bú yào děng dào kǎoshì qián yì tiān.", "Có vấn đề thì báo giáo viên kịp thời, đừng đợi đến một ngày trước kỳ thi."),
    ],
    "苦|kǔ": [
      usage("这种药很苦，孩子喝完以后马上要了一杯水。", "Zhè zhǒng yào hěn kǔ, háizi hē wán yǐhòu mǎshàng yào le yì bēi shuǐ.", "Thuốc này rất đắng, uống xong đứa trẻ liền xin một cốc nước."),
      usage("他小时候生活很苦，却一直努力学习，没有放弃。", "Tā xiǎoshíhou shēnghuó hěn kǔ, què yìzhí nǔlì xuéxí, méiyǒu fàngqì.", "Cuộc sống hồi nhỏ của anh ấy rất vất vả nhưng anh luôn chăm học, không bỏ cuộc."),
    ],
    "梦|mèng": [
      usage("昨晚我做了一个奇怪的梦，醒来以后还记得很清楚。", "Zuówǎn wǒ zuò le yí ge qíguài de mèng, xǐnglai yǐhòu hái jìde hěn qīngchu.", "Tối qua tôi mơ một giấc mơ kỳ lạ, tỉnh dậy vẫn nhớ rất rõ."),
      usage("她的梦想是开一家书店，让孩子们有地方看书。", "Tā de mèngxiǎng shì kāi yì jiā shūdiàn, ràng háizimen yǒu dìfang kàn shū.", "Ước mơ của cô ấy là mở một hiệu sách để trẻ em có chỗ đọc sách."),
    ],
    "骗|piàn": [
      usage("别相信网上的中奖消息，有人可能在骗你的钱。", "Bié xiāngxìn wǎngshàng de zhòngjiǎng xiāoxi, yǒu rén kěnéng zài piàn nǐ de qián.", "Đừng tin tin nhắn trúng thưởng trên mạng, có thể có người đang lừa tiền bạn."),
      usage("他没有骗我，真的把丢失的手机送回来了。", "Tā méiyǒu piàn wǒ, zhēn de bǎ diūshī de shǒujī sòng huílai le.", "Anh ấy không lừa tôi, thật sự đã mang điện thoại bị mất trả lại."),
    ],
    "受到|shòu dào": [
      usage("这位年轻医生受到病人和同事的尊重。", "Zhè wèi niánqīng yīshēng shòudào bìngrén hé tóngshì de zūnzhòng.", "Vị bác sĩ trẻ này nhận được sự kính trọng của bệnh nhân và đồng nghiệp."),
      usage("她的建议受到大家欢迎，会议很快就有了结果。", "Tā de jiànyì shòudào dàjiā huānyíng, huìyì hěn kuài jiù yǒu le jiéguǒ.", "Đề xuất của cô ấy được mọi người đón nhận, cuộc họp nhanh chóng có kết quả."),
    ],
    "条件|tiáo jiàn": [
      usage("这家旅馆条件简单，但是离火车站很近。", "Zhè jiā lǚguǎn tiáojiàn jiǎndān, dànshì lí huǒchēzhàn hěn jìn.", "Điều kiện của khách sạn này đơn giản nhưng rất gần ga tàu."),
      usage("申请这份工作需要满足几个条件，其中一项是会说中文。", "Shēnqǐng zhè fèn gōngzuò xūyào mǎnzú jǐ ge tiáojiàn, qízhōng yí xiàng shì huì shuō Zhōngwén.", "Ứng tuyển công việc này cần đáp ứng vài điều kiện, trong đó có biết nói tiếng Trung."),
    ],
  },
  10: {
    "等（助词）|děng （ zhù cí ）": [
      usage("苹果、香蕉、橘子等水果都放在桌子上。", "Píngguǒ, xiāngjiāo, júzi děng shuǐguǒ dōu fàng zài zhuōzi shàng.", "Các loại trái cây như táo, chuối, quýt đều đặt trên bàn."),
      usage("我买了米、油、盐等生活用品，准备周末做饭。", "Wǒ mǎi le mǐ, yóu, yán děng shēnghuó yòngpǐn, zhǔnbèi zhōumò zuòfàn.", "Tôi mua gạo, dầu, muối và những vật dụng sinh hoạt khác để nấu ăn cuối tuần."),
    ],
    "困难|kùn nán": [
      usage("遇到困难时，朋友的一句鼓励也能让我安心。", "Yùdào kùnnan shí, péngyou de yí jù gǔlì yě néng ràng wǒ ānxīn.", "Khi gặp khó khăn, một câu động viên của bạn bè cũng khiến tôi yên tâm."),
      usage("搬家比我想象的困难，光整理书就花了两天。", "Bānjiā bǐ wǒ xiǎngxiàng de kùnnan, guāng zhěnglǐ shū jiù huā le liǎng tiān.", "Chuyển nhà khó hơn tôi tưởng, riêng sắp sách đã mất hai ngày."),
    ],
    "迷路|mí lù": [
      usage("第一次来这个小镇，我在老街上迷路了。", "Dì-yī cì lái zhège xiǎozhèn, wǒ zài lǎojiē shàng mílù le.", "Lần đầu đến thị trấn nhỏ này, tôi bị lạc trên phố cổ."),
      usage("她担心天黑以后迷路，所以一路跟着地图走。", "Tā dānxīn tiānhēi yǐhòu mílù, suǒyǐ yílù gēnzhe dìtú zǒu.", "Cô ấy lo bị lạc khi trời tối nên suốt đường đi theo bản đồ."),
    ],
    "乒乓球|pīng pāng qiú": [
      usage("午休时同事们在活动室打乒乓球。", "Wǔxiū shí tóngshìmen zài huódòngshì dǎ pīngpāngqiú.", "Giờ nghỉ trưa, các đồng nghiệp chơi bóng bàn trong phòng sinh hoạt."),
      usage("这张乒乓球桌太旧了，球弹起来不太稳定。", "Zhè zhāng pīngpāngqiú zhuō tài jiù le, qiú tán qǐlai bú tài wěndìng.", "Bàn bóng bàn này cũ quá, bóng nảy lên không ổn định lắm."),
    ],
    "输|shū": [
      usage("虽然这次比赛输了，他还是感谢队友一直支持自己。", "Suīrán zhè cì bǐsài shū le, tā háishi gǎnxiè duìyǒu yìzhí zhīchí zìjǐ.", "Dù thua trận này, anh ấy vẫn cảm ơn đồng đội đã luôn ủng hộ mình."),
      usage("我不怕输，只要能从比赛中学到东西就好。", "Wǒ bú pà shū, zhǐyào néng cóng bǐsài zhōng xué dào dōngxi jiù hǎo.", "Tôi không sợ thua, chỉ cần học được điều gì từ cuộc thi là tốt rồi."),
    ],
    "橡皮|xiàng pí": [
      usage("他写错了一个字，用橡皮擦干净以后重新写。", "Tā xiě cuò le yí ge zì, yòng xiàngpí cā gānjìng yǐhòu chóngxīn xiě.", "Anh ấy viết sai một chữ, dùng cục tẩy xóa sạch rồi viết lại."),
      usage("我的橡皮掉到桌子下面了，能帮我找一下吗？", "Wǒ de xiàngpí diào dào zhuōzi xiàmiàn le, néng bāng wǒ zhǎo yíxià ma?", "Cục tẩy của tôi rơi xuống dưới bàn, bạn tìm giúp tôi được không?"),
    ],
  },
  11: {
    "底|dǐ": [
      usage("杯底还留着一点儿茶，记得洗干净再放回去。", "Bēidǐ hái liúzhe yìdiǎnr chá, jìde xǐ gānjìng zài fàng huíqù.", "Dưới đáy cốc vẫn còn một ít trà, nhớ rửa sạch rồi cất lại."),
      usage("箱子底下有一双旧鞋，是我去年旅行时穿的。", "Xiāngzi dǐxia yǒu yì shuāng jiù xié, shì wǒ qùnián lǚxíng shí chuān de.", "Dưới đáy thùng có một đôi giày cũ tôi mang khi đi du lịch năm ngoái."),
    ],
    "付款|fù kuǎn": [
      usage("网上付款以前，请先确认商品的数量和价格。", "Wǎngshàng fùkuǎn yǐqián, qǐng xiān quèrèn shāngpǐn de shùliàng hé jiàgé.", "Trước khi thanh toán trên mạng, hãy xác nhận số lượng và giá hàng."),
      usage("我们在柜台付款以后，服务员把收据交给了我。", "Wǒmen zài guìtái fùkuǎn yǐhòu, fúwùyuán bǎ shōujù jiāo gěi le wǒ.", "Sau khi thanh toán tại quầy, nhân viên đưa hóa đơn cho tôi."),
    ],
    "广告|guǎng gào": [
      usage("这则广告介绍了一种新手机，画面拍得很漂亮。", "Zhè zé guǎnggào jièshào le yì zhǒng xīn shǒujī, huàmiàn pāi de hěn piàoliang.", "Mẩu quảng cáo này giới thiệu một loại điện thoại mới, hình ảnh quay rất đẹp."),
      usage("看完广告以后，我才知道附近的书店正在打折。", "Kàn wán guǎnggào yǐhòu, wǒ cái zhīdào fùjìn de shūdiàn zhèngzài dǎzhé.", "Xem quảng cáo xong tôi mới biết hiệu sách gần đây đang giảm giá."),
    ],
    "禁止|jìn zhǐ": [
      usage("博物馆里禁止使用闪光灯，请大家遵守规定。", "Bówùguǎn lǐ jìnzhǐ shǐyòng shǎnguāngdēng, qǐng dàjiā zūnshǒu guīdìng.", "Bảo tàng cấm dùng đèn flash, mong mọi người tuân thủ quy định."),
      usage("公园禁止汽车进入，游客可以把车停在门口。", "Gōngyuán jìnzhǐ qìchē jìnrù, yóukè kěyǐ bǎ chē tíng zài ménkǒu.", "Công viên cấm ô tô đi vào, du khách có thể đỗ xe ở cổng."),
    ],
    "普遍|pǔ biàn": [
      usage("现在用手机付款已经很普遍，很多小店也接受。", "Xiànzài yòng shǒujī fùkuǎn yǐjīng hěn pǔbiàn, hěn duō xiǎodiàn yě jiēshòu.", "Giờ thanh toán bằng điện thoại đã rất phổ biến, nhiều cửa hàng nhỏ cũng chấp nhận."),
      usage("这种看法在年轻人中很普遍，不过老人有不同意见。", "Zhè zhǒng kànfǎ zài niánqīngrén zhōng hěn pǔbiàn, búguò lǎorén yǒu bù tóng yìjiàn.", "Quan điểm này khá phổ biến ở người trẻ, nhưng người lớn tuổi có ý kiến khác."),
    ],
    "入口|rù kǒu": [
      usage("入口在大楼的东边，旁边有一张地图。", "Rùkǒu zài dàlóu de dōngbian, pángbiān yǒu yì zhāng dìtú.", "Lối vào ở phía đông tòa nhà, bên cạnh có một tấm bản đồ."),
      usage("游客只能从东边的入口进入，另一扇门正在修理。", "Yóukè zhǐ néng cóng dōngbian de rùkǒu jìnrù, lìng yí shàn mén zhèngzài xiūlǐ.", "Du khách chỉ có thể vào từ lối phía đông, cánh cửa kia đang được sửa."),
    ],
    "数量|shù liàng": [
      usage("请检查一下箱子里的数量，看看有没有少东西。", "Qǐng jiǎnchá yíxià xiāngzi lǐ de shùliàng, kànkan yǒu méiyǒu shǎo dōngxi.", "Hãy kiểm tra số lượng trong thùng xem có thiếu món nào không."),
      usage("这家饭店每天准备的饺子数量有限，卖完就没有了。", "Zhè jiā fàndiàn měitiān zhǔnbèi de jiǎozi shùliàng yǒuxiàn, mài wán jiù méiyǒu le.", "Số bánh chẻo nhà hàng chuẩn bị mỗi ngày có hạn, bán hết là không còn."),
    ],
    "同情|tóng qíng": [
      usage("听说他一个人在外地生活，邻居都很同情他。", "Tīngshuō tā yí ge rén zài wàidì shēnghuó, línjū dōu hěn tóngqíng tā.", "Nghe nói anh ấy sống một mình ở nơi xa, hàng xóm đều thương cảm cho anh."),
      usage("我们同情那位受伤的司机，也主动帮他联系家人。", "Wǒmen tóngqíng nà wèi shòushāng de sījī, yě zhǔdòng bāng tā liánxì jiārén.", "Chúng tôi thương cảm người tài xế bị thương và chủ động giúp liên lạc với gia đình anh ấy."),
    ],
    "小吃|xiǎo chī": [
      usage("夜市里有很多当地小吃，我想每一种都尝一点儿。", "Yèshì lǐ yǒu hěn duō dāngdì xiǎochī, wǒ xiǎng měi yì zhǒng dōu cháng yìdiǎnr.", "Chợ đêm có nhiều món ăn vặt địa phương, tôi muốn thử một chút mỗi loại."),
      usage("火车站旁边的小吃店开得很早，早上也能买到热包子。", "Huǒchēzhàn pángbiān de xiǎochīdiàn kāi de hěn zǎo, zǎoshang yě néng mǎi dào rè bāozi.", "Quán ăn vặt cạnh ga mở cửa sớm, buổi sáng cũng mua được bánh bao nóng."),
    ],
  },
};
