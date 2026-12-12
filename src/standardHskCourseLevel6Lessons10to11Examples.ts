import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons10to11Examples: Record<number, Record<string, VocabularyExample[]>> = {
  10: {
    "视野|shìyě": [
      usage("旅行开阔了我的视野，也让我认识了新朋友。", "Lǚxíng kāikuò le wǒ de shìyě, yě ràng wǒ rènshi le xīn péngyou.", "Du lịch mở rộng tầm nhìn và giúp tôi quen bạn mới."),
      usage("多读不同国家的书，可以开阔孩子的视野。", "Duō dú bù tóng guójiā de shū, kěyǐ kāikuò háizi de shìyě.", "Đọc sách từ nhiều nước có thể mở rộng tầm nhìn của trẻ."),
    ],
    "饮食|yǐnshí": [
      usage("医生建议我调整饮食，少吃油炸食品。", "Yīshēng jiànyì wǒ tiáozhěng yǐnshí, shǎo chī yóuzhá shípǐn.", "Bác sĩ khuyên tôi điều chỉnh ăn uống, ăn ít đồ chiên."),
      usage("不同地区的饮食习惯常常很不一样。", "Bù tóng dìqū de yǐnshí xíguàn chángcháng hěn bù yíyàng.", "Thói quen ăn uống ở các vùng thường rất khác nhau."),
    ],
    "蕴藏|yùncáng": [
      usage("这片山林蕴藏着丰富的植物资源。", "Zhè piàn shānlín yùncángzhe fēngfù de zhíwù zīyuán.", "Khu rừng núi này chứa đựng nguồn thực vật phong phú."),
      usage("古老的故事里蕴藏着许多生活智慧。", "Gǔlǎo de gùshi lǐ yùncángzhe xǔduō shēnghuó zhìhuì.", "Trong những câu chuyện xưa ẩn chứa nhiều trí tuệ sống."),
    ],
    "传达|chuán dá": [
      usage("请把开会时间传达给所有同事。", "Qǐng bǎ kāihuì shíjiān chuándá gěi suǒyǒu tóngshì.", "Hãy truyền đạt giờ họp cho tất cả đồng nghiệp."),
      usage("他的笑容传达出对家人的思念。", "Tā de xiàoróng chuándá chū duì jiārén de sīniàn.", "Nụ cười của anh ấy truyền tải nỗi nhớ gia đình."),
    ],
    "鲜明|xiānmíng": [
      usage("这幅画颜色鲜明，一进门就能看见。", "Zhè fú huà yánsè xiānmíng, yí jìn mén jiù néng kànjiàn.", "Bức tranh này có màu sắc tươi rõ, vừa vào cửa đã thấy."),
      usage("两种做法的区别很鲜明，大家很容易看出来。", "Liǎng zhǒng zuòfǎ de qūbié hěn xiānmíng, dàjiā hěn róngyì kàn chūlai.", "Sự khác nhau giữa hai cách làm rất rõ, ai cũng dễ nhận ra."),
    ],
    "区域|qūyù": [
      usage("这个区域禁止停车，请把车开到前面的车场。", "Zhège qūyù jìnzhǐ tíngchē, qǐng bǎ chē kāi dào qiánmiàn de chēchǎng.", "Khu vực này cấm đỗ xe, hãy lái đến bãi phía trước."),
      usage("沿海区域夏天比较潮湿，出门最好带把伞。", "Yánhǎi qūyù xiàtiān bǐjiào cháoshī, chūmén zuìhǎo dài bǎ sǎn.", "Khu vực ven biển mùa hè khá ẩm, ra ngoài tốt nhất mang ô."),
    ],
    "优异|yōuyì": [
      usage("她成绩优异，还主动帮助班里的同学。", "Tā chéngjì yōuyì, hái zhǔdòng bāngzhù bān lǐ de tóngxué.", "Thành tích cô ấy xuất sắc, còn chủ động giúp bạn cùng lớp."),
      usage("公司因为他表现优异，决定让他负责新项目。", "Gōngsī yīnwèi tā biǎoxiàn yōuyì, juédìng ràng tā fùzé xīn xiàngmù.", "Vì anh ấy thể hiện xuất sắc, công ty quyết định giao dự án mới cho anh."),
    ],
    "以至|yǐzhì": [
      usage("他连续几天没有休息，以至今天上班时一直打哈欠。", "Tā liánxù jǐ tiān méiyǒu xiūxi, yǐzhì jīntiān shàngbān shí yìzhí dǎ hāqian.", "Anh ấy liên tục không nghỉ mấy ngày, đến mức hôm nay đi làm cứ ngáp."),
      usage("雨下得太大，以至河边的小路都被水淹了。", "Yǔ xià de tài dà, yǐzhì hébiān de xiǎolù dōu bèi shuǐ yān le.", "Mưa quá lớn đến nỗi con đường nhỏ ven sông bị ngập."),
    ],
    "辉煌|huī huáng": [
      usage("这座城市有辉煌的历史，也有热闹的夜市。", "Zhè zuò chéngshì yǒu huīhuáng de lìshǐ, yě yǒu rènào de yèshì.", "Thành phố này có lịch sử huy hoàng và chợ đêm náo nhiệt."),
      usage("经过多年努力，他终于取得了辉煌的成绩。", "Jīngguò duō nián nǔlì, tā zhōngyú qǔdé le huīhuáng de chéngjì.", "Sau nhiều năm nỗ lực, cuối cùng anh ấy đạt thành tích rực rỡ."),
    ],
    "和谐|hé xié": [
      usage("邻里之间互相照顾，关系一直很和谐。", "Línlǐ zhījiān hùxiāng zhàogù, guānxì yìzhí hěn héxié.", "Hàng xóm quan tâm lẫn nhau nên quan hệ luôn hòa thuận."),
      usage("设计师用浅色家具，让房间看起来更加和谐。", "Shèjìshī yòng qiǎnsè jiājù, ràng fángjiān kàn qǐlai gèngjiā héxié.", "Nhà thiết kế dùng đồ nội thất màu nhạt để căn phòng trông hài hòa hơn."),
    ],
    "调和|tiáohé": [
      usage("做沙拉时加一点儿柠檬汁，可以调和油的味道。", "Zuò shālā shí jiā yìdiǎnr níngméngzhī, kěyǐ tiáohé yóu de wèidao.", "Khi làm salad, thêm chút nước chanh có thể làm dịu vị dầu."),
      usage("她用温和的语气调和了两位同事之间的矛盾。", "Tā yòng wēnhé de yǔqì tiáohé le liǎng wèi tóngshì zhījiān de máodùn.", "Cô ấy dùng giọng điệu ôn hòa để hòa giải mâu thuẫn giữa hai đồng nghiệp."),
    ],
    "辽阔|liáokuò": [
      usage("从飞机上看，辽阔的草原像一张绿色的地毯。", "Cóng fēijī shàng kàn, liáokuò de cǎoyuán xiàng yì zhāng lǜsè de dìtǎn.", "Nhìn từ máy bay, thảo nguyên bao la như tấm thảm xanh."),
      usage("海边的辽阔天空让人觉得心情轻松。", "Hǎibiān de liáokuò tiānkōng ràng rén juéde xīnqíng qīngsōng.", "Bầu trời rộng lớn bên biển khiến người ta cảm thấy thư thái."),
    ],
    "飞禽走兽|fēi qín zǒu shòu": [
      usage("这片自然保护区里有许多飞禽走兽。", "Zhè piàn zìrán bǎohùqū lǐ yǒu xǔduō fēiqínzǒushòu.", "Khu bảo tồn thiên nhiên này có nhiều chim muông và thú vật."),
      usage("古画上画着各种飞禽走兽，颜色保存得很好。", "Gǔhuà shàng huàzhe gè zhǒng fēiqínzǒushòu, yánsè bǎocún de hěn hǎo.", "Tranh cổ vẽ đủ loài chim thú, màu sắc vẫn được giữ rất tốt."),
    ],
    "湖泊|hú pō": [
      usage("这个国家有很多湖泊，夏天吸引不少游客。", "Zhège guójiā yǒu hěn duō húpō, xiàtiān xīyǐn bù shǎo yóukè.", "Đất nước này có nhiều hồ, mùa hè thu hút khá nhiều du khách."),
      usage("冬天湖泊结冰以后，附近的孩子会去滑冰。", "Dōngtiān húpō jié bīng yǐhòu, fùjìn de háizi huì qù huábīng.", "Sau khi hồ đóng băng vào mùa đông, trẻ quanh đó thường đi trượt băng."),
    ],
    "溪|xī": [
      usage("我们沿着小溪走了半个小时，才找到露营的地方。", "Wǒmen yánzhe xiǎoxī zǒu le bàn ge xiǎoshí, cái zhǎodào lùyíng de dìfang.", "Chúng tôi đi dọc con suối nhỏ nửa tiếng mới tìm được chỗ cắm trại."),
      usage("溪水很清，能看见石头旁边的小鱼。", "Xīshuǐ hěn qīng, néng kànjiàn shítou pángbiān de xiǎoyú.", "Nước suối rất trong, có thể thấy cá nhỏ bên cạnh những hòn đá."),
    ],
    "丘陵|qiūlíng": [
      usage("这座城市四周是丘陵，骑车上坡需要不少力气。", "Zhè zuò chéngshì sìzhōu shì qiūlíng, qí chē shàng pō xūyào bù shǎo lìqi.", "Thành phố này được bao quanh bởi đồi thấp, đạp xe lên dốc khá tốn sức."),
      usage("丘陵上种满了茶树，远远看去像绿色的波浪。", "Qiūlíng shàng zhòng mǎn le cháshù, yuǎnyuǎn kàn qù xiàng lǜsè de bōlàng.", "Đồi thấp trồng đầy cây trà, nhìn từ xa như những con sóng xanh."),
    ],
    "种植|zhòngzhí": [
      usage("村民在山坡上种植果树，秋天就能收获水果。", "Cūnmín zài shānpō shàng zhòngzhí guǒshù, qiūtiān jiù néng shōuhuò shuǐguǒ.", "Dân làng trồng cây ăn quả trên sườn núi, đến thu sẽ thu hoạch trái cây."),
      usage("这片土地适合种植水稻，不适合种苹果。", "Zhè piàn tǔdì shìhé zhòngzhí shuǐdào, bù shìhé zhòng píngguǒ.", "Vùng đất này thích hợp trồng lúa, không hợp trồng táo."),
    ],
    "精心|jīng xīn": [
      usage("她精心准备了晚饭，欢迎远道来的朋友。", "Tā jīngxīn zhǔnbèi le wǎnfàn, huānyíng yuǎndào lái de péngyou.", "Cô ấy chuẩn bị bữa tối chu đáo để đón bạn từ xa đến."),
      usage("这份礼物是我精心挑选的，希望你会喜欢。", "Zhè fèn lǐwù shì wǒ jīngxīn tiāoxuǎn de, xīwàng nǐ huì xǐhuan.", "Món quà này tôi đã lựa chọn kỹ, mong bạn thích."),
    ],
    "构思|gòu sī": [
      usage("她花了一个晚上构思故事的结尾。", "Tā huā le yí ge wǎnshang gòusī gùshi de jiéwěi.", "Cô ấy dành cả buổi tối nghĩ cách kết thúc câu chuyện."),
      usage("这个广告的构思很新颖，大家一看就记住了。", "Zhège guǎnggào de gòusī hěn xīnyǐng, dàjiā yí kàn jiù jìzhù le.", "Ý tưởng quảng cáo này rất mới lạ, mọi người xem là nhớ ngay."),
    ],
    "耳环|ěr huán": [
      usage("她买了一对银耳环，打算送给姐姐当生日礼物。", "Tā mǎi le yí duì yín ěrhuán, dǎsuàn sòng gěi jiějie dāng shēngrì lǐwù.", "Cô ấy mua đôi khuyên tai bạc định tặng chị làm quà sinh nhật."),
      usage("这只耳环掉在地上了，你帮我找找另一只吧。", "Zhè zhī ěrhuán diào zài dìshang le, nǐ bāng wǒ zhǎozhao lìng yì zhī ba.", "Một chiếc khuyên tai rơi xuống đất rồi, tìm giúp tôi chiếc còn lại nhé."),
    ],
    "霸道|bà dào": [
      usage("他做事太霸道，从来不听同事的意见。", "Tā zuòshì tài bàdào, cónglái bù tīng tóngshì de yìjiàn.", "Anh ta làm việc quá độc đoán, chẳng bao giờ nghe ý kiến đồng nghiệp."),
      usage("这家公司的霸道规定让顾客觉得很不公平。", "Zhè jiā gōngsī de bàdào guīdìng ràng gùkè juéde hěn bù gōngpíng.", "Quy định độc đoán của công ty này khiến khách hàng thấy bất công."),
    ],
    "被告|bèi gào": [
      usage("被告在法庭上说明了事情经过，并交出了证据。", "Bèigào zài fǎtíng shàng shuōmíng le shìqing jīngguò, bìng jiāo chū le zhèngjù.", "Bị cáo trình bày sự việc tại tòa và giao nộp chứng cứ."),
      usage("法官听完被告和律师的解释后宣布休庭。", "Fǎguān tīng wán bèigào hé lǜshī de jiěshì hòu xuānbù xiūtíng.", "Thẩm phán nghe lời giải thích của bị cáo và luật sư rồi tuyên bố nghỉ phiên tòa."),
    ],
    "表彰|biǎo zhāng": [
      usage("学校表彰了帮助同学的志愿者。", "Xuéxiào biǎozhāng le bāngzhù tóngxué de zhìyuànzhě.", "Trường tuyên dương các tình nguyện viên giúp đỡ bạn học."),
      usage("公司开会表彰工作认真、成绩突出的员工。", "Gōngsī kāihuì biǎozhāng gōngzuò rènzhēn, chéngjì tūchū de yuángōng.", "Công ty họp tuyên dương nhân viên làm việc nghiêm túc, thành tích nổi bật."),
    ],
    "采纳|cǎi nà": [
      usage("经理采纳了我的建议，决定把营业时间延长一小时。", "Jīnglǐ cǎinà le wǒ de jiànyì, juédìng bǎ yíngyè shíjiān yáncháng yì xiǎoshí.", "Quản lý chấp nhận đề xuất của tôi và quyết định kéo dài giờ mở cửa một tiếng."),
      usage("她提出的办法很实际，大家一致采纳了。", "Tā tíchū de bànfǎ hěn shíjì, dàjiā yízhì cǎinà le.", "Cách cô ấy đề xuất rất thiết thực, mọi người nhất trí chấp nhận."),
    ],
    "撤销|chè xiāo": [
      usage("因为材料不完整，办公室撤销了他的申请。", "Yīnwèi cáiliào bù wánzhěng, bàngōngshì chèxiāo le tā de shēnqǐng.", "Vì hồ sơ không đầy đủ, văn phòng đã hủy đơn xin của anh ấy."),
      usage("天气变坏后，旅行社撤销了去山区的行程。", "Tiānqì biàn huài hòu, lǚxíngshè chèxiāo le qù shānqū de xíngchéng.", "Sau khi thời tiết xấu đi, công ty du lịch hủy chuyến đi vùng núi."),
    ],
    "储蓄|chǔ xù": [
      usage("她每月留一部分工资储蓄，准备以后买房。", "Tā měi yuè liú yí bùfen gōngzī chúxù, zhǔnbèi yǐhòu mǎi fáng.", "Mỗi tháng cô ấy để dành một phần lương, định sau này mua nhà."),
      usage("银行推出新的储蓄办法，利息比以前高一点儿。", "Yínháng tuīchū xīn de chúxù bànfǎ, lìxī bǐ yǐqián gāo yìdiǎnr.", "Ngân hàng đưa ra cách gửi tiết kiệm mới, lãi suất cao hơn trước một chút."),
    ],
    "诞辰|dàn chén": [
      usage("博物馆在诗人诞辰那天举办了纪念活动。", "Bówùguǎn zài shīrén dànchén nà tiān jǔbàn le jìniàn huódòng.", "Bảo tàng tổ chức hoạt động kỷ niệm vào ngày sinh của nhà thơ."),
      usage("学校为校长九十周年诞辰准备了一场音乐会。", "Xuéxiào wèi xiàozhǎng jiǔshí zhōunián dànchén zhǔnbèi le yì chǎng yīnyuèhuì.", "Trường chuẩn bị buổi hòa nhạc mừng kỷ niệm 90 năm ngày sinh hiệu trưởng."),
    ],
    "惦记|diàn jì": [
      usage("妈妈一直惦记在外地工作的儿子，常常打电话问候。", "Māma yìzhí diànjì zài wàidì gōngzuò de érzi, chángcháng dǎ diànhuà wènhòu.", "Mẹ luôn nhớ và lo cho con trai làm việc xa, thường gọi điện hỏi thăm."),
      usage("别惦记家里的事，安心把这次考试准备好。", "Bié diànjì jiālǐ de shì, ānxīn bǎ zhè cì kǎoshì zhǔnbèi hǎo.", "Đừng bận lòng chuyện ở nhà, hãy yên tâm chuẩn bị kỳ thi này."),
    ],
    "对照|duì zhào": [
      usage("请把两份名单对照一下，看看有没有漏掉名字。", "Qǐng bǎ liǎng fèn míngdān duìzhào yíxià, kànkan yǒu méiyǒu lòudiào míngzi.", "Hãy đối chiếu hai danh sách xem có bỏ sót tên nào không."),
      usage("把地图和路牌对照着看，我们就不会走错。", "Bǎ dìtú hé lùpái duìzhàozhe kàn, wǒmen jiù bú huì zǒu cuò.", "Vừa xem bản đồ vừa đối chiếu biển đường thì chúng ta sẽ không đi nhầm."),
    ],
    "方位|fāng wèi": [
      usage("房子的方位很好，早上和下午都能晒到太阳。", "Fángzi de fāngwèi hěn hǎo, zǎoshang hé xiàwǔ dōu néng shài dào tàiyáng.", "Vị trí căn nhà rất tốt, sáng chiều đều đón được nắng."),
      usage("地图上标出了山和河的方位，找路容易多了。", "Dìtú shàng biāochū le shān hé hé de fāngwèi, zhǎo lù róngyì duō le.", "Bản đồ đánh dấu vị trí núi và sông nên tìm đường dễ hơn nhiều."),
    ],
    "风土人情|fēng tǔ rén qíng": [
      usage("旅行时住在当地人家里，更容易了解风土人情。", "Lǚxíng shí zhù zài dāngdì rén jiā lǐ, gèng róngyì liǎojiě fēngtǔrénqíng.", "Khi du lịch, ở nhà người địa phương giúp hiểu phong tục tập quán hơn."),
      usage("这本书介绍了云南的风土人情和传统节日。", "Zhè běn shū jièshào le Yúnnán de fēngtǔrénqíng hé chuántǒng jiérì.", "Cuốn sách này giới thiệu phong tục và lễ hội truyền thống của Vân Nam."),
    ],
    "高潮|gāo cháo": [
      usage("音乐会到了高潮时，全场观众一起跟着唱。", "Yīnyuèhuì dào le gāocháo shí, quán chǎng guānzhòng yìqǐ gēnzhe chàng.", "Khi buổi hòa nhạc đến cao trào, khán giả cùng hát theo."),
      usage("故事的高潮出现在最后一章，读者都很紧张。", "Gùshi de gāocháo chūxiàn zài zuìhòu yì zhāng, dúzhě dōu hěn jǐnzhāng.", "Cao trào câu chuyện xuất hiện ở chương cuối khiến độc giả hồi hộp."),
    ],
    "共鸣|gòng míng": [
      usage("这首歌写出了年轻人的心情，让很多人产生共鸣。", "Zhè shǒu gē xiě chū le niánqīngrén de xīnqíng, ràng hěn duō rén chǎnshēng gòngmíng.", "Bài hát viết đúng tâm trạng người trẻ nên khiến nhiều người đồng cảm."),
      usage("她的演讲引起了共鸣，会后不少人来和她交谈。", "Tā de yǎnjiǎng yǐnqǐ le gòngmíng, huì hòu bù shǎo rén lái hé tā jiāotán.", "Bài diễn thuyết của cô ấy tạo được sự đồng cảm, nhiều người đến trò chuyện sau buổi họp."),
    ],
    "海滨|hǎi bīn": [
      usage("海滨的风很大，帽子差点儿被吹走。", "Hǎibīn de fēng hěn dà, màozi chàdiǎnr bèi chuī zǒu.", "Gió ở bờ biển rất mạnh, chiếc mũ suýt bị thổi bay."),
      usage("他们在海滨住了三天，每天早上都去散步。", "Tāmen zài hǎibīn zhù le sān tiān, měitiān zǎoshang dōu qù sànbù.", "Họ ở bờ biển ba ngày, sáng nào cũng đi dạo."),
    ],
    "化肥|huà féi": [
      usage("农民按照说明使用化肥，避免影响蔬菜的味道。", "Nóngmín ànzhào shuōmíng shǐyòng huàféi, bìmiǎn yǐngxiǎng shūcài de wèidao.", "Nông dân dùng phân bón hóa học theo hướng dẫn để tránh ảnh hưởng vị rau."),
      usage("过量使用化肥会影响土壤，最好先检查土地情况。", "Guòliàng shǐyòng huàféi huì yǐngxiǎng tǔrǎng, zuìhǎo xiān jiǎnchá tǔdì qíngkuàng.", "Dùng quá nhiều phân hóa học ảnh hưởng đất, tốt nhất kiểm tra đất trước."),
    ],
    "机密|jī mì": [
      usage("这份文件属于机密，不能随便发给别人。", "Zhè fèn wénjiàn shǔyú jīmì, bù néng suíbiàn fā gěi biérén.", "Tài liệu này thuộc loại cơ mật, không thể tùy tiện gửi người khác."),
      usage("警方要求工作人员保守案件机密。", "Jǐngfāng yāoqiú gōngzuò rényuán bǎoshǒu ànjiàn jīmì.", "Cảnh sát yêu cầu nhân viên giữ bí mật vụ án."),
    ],
    "即便|jí biàn": [
      usage("即便下雨，我们也会按计划去博物馆。", "Jíbiàn xià yǔ, wǒmen yě huì àn jìhuà qù bówùguǎn.", "Cho dù trời mưa, chúng tôi vẫn đi bảo tàng theo kế hoạch."),
      usage("即便工作很忙，他每天也会给父母打个电话。", "Jíbiàn gōngzuò hěn máng, tā měitiān yě huì gěi fùmǔ dǎ ge diànhuà.", "Dù công việc bận, ngày nào anh ấy cũng gọi điện cho bố mẹ."),
    ],
    "坚固|jiān gù": [
      usage("这座桥非常坚固，已经安全使用了几十年。", "Zhè zuò qiáo fēicháng jiāngù, yǐjīng ānquán shǐyòng le jǐ shí nián.", "Cây cầu này rất kiên cố, đã được sử dụng an toàn hàng chục năm."),
      usage("工人检查了坚固的门锁，确认仓库很安全。", "Gōngrén jiǎnchá le jiāngù de ménsuǒ, quèrèn cāngkù hěn ānquán.", "Công nhân kiểm tra ổ khóa chắc chắn và xác nhận nhà kho an toàn."),
    ],
    "阶层|jiē céng": [
      usage("这项调查比较了不同收入阶层的消费习惯。", "Zhè xiàng diàochá bǐjiào le bù tóng shōurù jiēcéng de xiāofèi xíguàn.", "Khảo sát này so sánh thói quen tiêu dùng của các tầng lớp thu nhập khác nhau."),
      usage("教育应该给每个阶层的孩子公平的机会。", "Jiàoyù yīnggāi gěi měi ge jiēcéng de háizi gōngpíng de jīhuì.", "Giáo dục nên đem lại cơ hội công bằng cho trẻ em ở mọi tầng lớp."),
    ],
    "敬礼|jìng lǐ": [
      usage("士兵向国旗敬礼，然后整齐地走过广场。", "Shìbīng xiàng guóqí jìnglǐ, ránhòu zhěngqí de zǒu guò guǎngchǎng.", "Người lính chào cờ rồi bước đều qua quảng trường."),
      usage("学生们站起来向老师敬礼，感谢他的帮助。", "Xuéshengmen zhàn qǐlai xiàng lǎoshī jìnglǐ, gǎnxiè tā de bāngzhù.", "Học sinh đứng dậy kính chào thầy và cảm ơn sự giúp đỡ của thầy."),
    ],
    "刊物|kān wù": [
      usage("学校的刊物每月出版一次，介绍校园里的新活动。", "Xuéxiào de kānwù měi yuè chūbǎn yí cì, jièshào xiàoyuán lǐ de xīn huódòng.", "Ấn phẩm của trường phát hành mỗi tháng, giới thiệu hoạt động mới trong khuôn viên."),
      usage("这本刊物登了很多读者写的旅行文章。", "Zhè běn kānwù dēng le hěn duō dúzhě xiě de lǚxíng wénzhāng.", "Ấn phẩm này đăng nhiều bài du lịch do độc giả viết."),
    ],
    "扩充|kuò chōng": [
      usage("图书馆扩充了中文书的收藏，学生选择更多了。", "Túshūguǎn kuòchōng le Zhōngwén shū de shōucáng, xuésheng xuǎnzé gèng duō le.", "Thư viện mở rộng bộ sưu tập sách tiếng Trung, học sinh có nhiều lựa chọn hơn."),
      usage("公司计划扩充服务团队，减少顾客等待的时间。", "Gōngsī jìhuà kuòchōng fúwù tuánduì, jiǎnshǎo gùkè děngdài de shíjiān.", "Công ty định mở rộng đội ngũ dịch vụ để giảm thời gian khách chờ."),
    ],
    "列举|lièjǔ": [
      usage("请列举两个例子，说明这项规定有什么用。", "Qǐng lièjǔ liǎng ge lìzi, shuōmíng zhè xiàng guīdìng yǒu shénme yòng.", "Hãy nêu hai ví dụ để giải thích quy định này có ích gì."),
      usage("报告列举了三种常见原因，帮助大家找到问题。", "Bàogào lièjǔ le sān zhǒng chángjiàn yuányīn, bāngzhù dàjiā zhǎodào wèntí.", "Báo cáo liệt kê ba nguyên nhân thường gặp để giúp mọi người tìm ra vấn đề."),
    ],
    "漫长|màncháng": [
      usage("经过漫长的等待，医生终于出来告诉我们检查结果。", "Jīngguò màncháng de děngdài, yīshēng zhōngyú chūlai gàosu wǒmen jiǎnchá jiéguǒ.", "Sau thời gian chờ đợi dài đằng đẵng, bác sĩ cuối cùng ra báo kết quả."),
      usage("从村里走到山顶是一段漫长的路，记得带水。", "Cóng cūn lǐ zǒu dào shāndǐng shì yí duàn màncháng de lù, jìde dài shuǐ.", "Đi từ làng lên đỉnh núi là quãng đường dài, nhớ mang nước."),
    ],
    "模范|mófàn": [
      usage("她是班里的模范学生，学习认真也乐于助人。", "Tā shì bān lǐ de mófàn xuésheng, xuéxí rènzhēn yě lèyú zhùrén.", "Cô ấy là học sinh gương mẫu của lớp, chăm học và hay giúp người."),
      usage("这个社区被评为模范社区，环境和服务都很好。", "Zhège shèqū bèi píngwéi mófàn shèqū, huánjìng hé fúwù dōu hěn hǎo.", "Khu dân cư này được bình chọn là khu mẫu vì môi trường và dịch vụ đều tốt."),
    ],
    "配备|pèibèi": [
      usage("新办公室配备了打印机和会议设备。", "Xīn bàngōngshì pèibèi le dǎyìnjī hé huìyì shèbèi.", "Văn phòng mới được trang bị máy in và thiết bị họp."),
      usage("每辆救护车都配备了急救药品和氧气。", "Měi liàng jiùhùchē dōu pèibèi le jíjiù yàopǐn hé yǎngqì.", "Mỗi xe cứu thương đều được trang bị thuốc cấp cứu và oxy."),
    ],
    "起草|qǐcǎo": [
      usage("法律小组正在起草新的合同，月底前可以完成。", "Fǎlǜ xiǎozǔ zhèngzài qǐcǎo xīn de hétong, yuèdǐ qián kěyǐ wánchéng.", "Nhóm pháp lý đang soạn thảo hợp đồng mới, có thể hoàn thành trước cuối tháng."),
      usage("他先起草了一封邮件，再请经理检查内容。", "Tā xiān qǐcǎo le yì fēng yóujiàn, zài qǐng jīnglǐ jiǎnchá nèiróng.", "Anh ấy soạn nháp email trước rồi nhờ quản lý kiểm tra nội dung."),
    ],
    "清除|qīngchú": [
      usage("工人清除了路上的积雪，汽车终于可以通过了。", "Gōngrén qīngchú le lù shàng de jīxuě, qìchē zhōngyú kěyǐ tōngguò le.", "Công nhân dọn tuyết trên đường, xe cuối cùng có thể đi qua."),
      usage("请清除电脑里的旧文件，给新资料留出空间。", "Qǐng qīngchú diànnǎo lǐ de jiù wénjiàn, gěi xīn zīliào liú chū kōngjiān.", "Hãy xóa tệp cũ trong máy tính để chừa chỗ cho tài liệu mới."),
    ],
    "仁慈|réncí": [
      usage("那位法官很仁慈，给第一次犯错的年轻人一次机会。", "Nà wèi fǎguān hěn réncí, gěi dì-yī cì fàncuò de niánqīngrén yí cì jīhuì.", "Vị thẩm phán ấy nhân từ, cho người trẻ phạm lỗi lần đầu một cơ hội."),
      usage("她对受伤的小动物很仁慈，马上把它送去看医生。", "Tā duì shòushāng de xiǎo dòngwù hěn réncí, mǎshàng bǎ tā sòng qù kàn yīshēng.", "Cô ấy rất nhân hậu với con vật nhỏ bị thương, lập tức đưa nó đi khám."),
    ],
    "哨|shào": [
      usage("值班的人吹响哨，提醒大家火车马上进站。", "Zhíbān de rén chuī xiǎng shào, tíxǐng dàjiā huǒchē mǎshàng jìnzhàn.", "Người trực thổi còi nhắc mọi người tàu sắp vào ga."),
      usage("比赛一开始，裁判就吹了一声哨。", "Bǐsài yì kāishǐ, cáipàn jiù chuī le yì shēng shào.", "Trận đấu vừa bắt đầu, trọng tài đã thổi một tiếng còi."),
    ],
    "失踪|shīzōng": [
      usage("那位老人昨天出门后失踪了，家人正在四处寻找。", "Nà wèi lǎorén zuótiān chūmén hòu shīzōng le, jiārén zhèngzài sìchù xúnzhǎo.", "Cụ già mất tích sau khi ra ngoài hôm qua, gia đình đang tìm khắp nơi."),
      usage("船只在海上失踪两天后，救援队终于找到了它。", "Chuánzhī zài hǎishàng shīzōng liǎng tiān hòu, jiùyuánduì zhōngyú zhǎodào le tā.", "Con tàu mất tích trên biển hai ngày, đội cứu hộ cuối cùng đã tìm thấy."),
    ],
    "疏忽|shūhū": [
      usage("因为工作疏忽，他把重要的文件忘在了车上。", "Yīnwèi gōngzuò shūhū, tā bǎ zhòngyào de wénjiàn wàng zài le chē shàng.", "Vì sơ suất trong công việc, anh ấy để quên tài liệu quan trọng trên xe."),
      usage("检查设备不能有任何疏忽，安全最重要。", "Jiǎnchá shèbèi bù néng yǒu rènhé shūhū, ānquán zuì zhòngyào.", "Kiểm tra thiết bị không thể có bất kỳ sơ suất nào, an toàn là quan trọng nhất."),
    ],
    "索赔|suǒpéi": [
      usage("行李被弄坏后，旅客向航空公司索赔。", "Xíngli bèi nòng huài hòu, lǚkè xiàng hángkōng gōngsī suǒpéi.", "Hành lý bị hỏng, hành khách yêu cầu hãng hàng không bồi thường."),
      usage("如果商品有质量问题，顾客可以凭收据索赔。", "Rúguǒ shāngpǐn yǒu zhìliàng wèntí, gùkè kěyǐ píng shōujù suǒpéi.", "Nếu hàng có vấn đề chất lượng, khách có thể yêu cầu bồi thường bằng hóa đơn."),
    ],
    "条约|tiáoyuē": [
      usage("两个国家签订了新的条约，决定加强贸易合作。", "Liǎng ge guójiā qiāndìng le xīn de tiáoyuē, juédìng jiāqiáng màoyì hézuò.", "Hai nước ký hiệp ước mới, quyết định tăng cường hợp tác thương mại."),
      usage("这项条约规定了边界和双方的责任。", "Zhè xiàng tiáoyuē guīdìng le biānjiè hé shuāngfāng de zérèn.", "Hiệp ước này quy định biên giới và trách nhiệm của hai bên."),
    ],
    "玩弄|wánnòng": [
      usage("他不该玩弄别人的感情，应该认真对待这段关系。", "Tā bù gāi wánnòng biérén de gǎnqíng, yīnggāi rènzhēn duìdài zhè duàn guānxì.", "Anh ấy không nên đùa giỡn tình cảm người khác, cần nghiêm túc với mối quan hệ này."),
      usage("有人玩弄规则占便宜，最后失去了大家的信任。", "Yǒu rén wánnòng guīzé zhàn piányi, zuìhòu shīqù le dàjiā de xìnrèn.", "Có người lợi dụng quy tắc để kiếm lợi, cuối cùng mất lòng tin của mọi người."),
    ],
    "无能为力|wúnéng wéilì": [
      usage("设备坏了又没有备用零件，我一时无能为力。", "Shèbèi huài le yòu méiyǒu bèiyòng língjiàn, wǒ yìshí wúnéngwéilì.", "Thiết bị hỏng mà không có phụ tùng dự phòng, nhất thời tôi đành bất lực."),
      usage("听说朋友生病，我很担心，却觉得无能为力。", "Tīngshuō péngyou shēngbìng, wǒ hěn dānxīn, què juéde wúnéngwéilì.", "Nghe bạn bị bệnh tôi rất lo nhưng cảm thấy không thể làm gì."),
    ],
    "馅儿|xiànr": [
      usage("这个包子是白菜馅儿的，妹妹最喜欢吃。", "Zhège bāozi shì báicài xiànr de, mèimei zuì xǐhuan chī.", "Bánh bao này nhân cải thảo, em gái thích ăn nhất."),
      usage("我想买几个肉馅儿饺子，带回家给爸爸尝尝。", "Wǒ xiǎng mǎi jǐ ge ròuxiànr jiǎozi, dài huí jiā gěi bàba chángchang.", "Tôi muốn mua vài cái sủi cảo nhân thịt mang về cho bố nếm thử."),
    ],
    "信仰|xìnyǎng": [
      usage("每个人都有选择信仰的自由，也应该尊重别人的选择。", "Měi ge rén dōu yǒu xuǎnzé xìnyǎng de zìyóu, yě yīnggāi zūnzhòng biérén de xuǎnzé.", "Mỗi người có tự do lựa chọn tín ngưỡng và nên tôn trọng lựa chọn của người khác."),
      usage("他的信仰给了他面对困难的勇气。", "Tā de xìnyǎng gěi le tā miànduì kùnnan de yǒngqì.", "Niềm tin của anh ấy cho anh dũng khí đối mặt khó khăn."),
    ],
    "循序渐进|xúnxù jiànjìn": [
      usage("学游泳要循序渐进，先练呼吸，再学动作。", "Xué yóuyǒng yào xúnxùjiànjìn, xiān liàn hūxī, zài xué dòngzuò.", "Học bơi cần tiến hành tuần tự, luyện thở trước rồi học động tác."),
      usage("老师让我们循序渐进地做练习，不要一下子跳到难题。", "Lǎoshī ràng wǒmen xúnxùjiànjìn de zuò liànxí, bú yào yíxiàzi tiào dào nántí.", "Giáo viên bảo chúng tôi luyện tập từng bước, đừng nhảy ngay đến bài khó."),
    ],
    "一度|yīdù": [
      usage("这家饭店一度很受欢迎，周末总是坐满客人。", "Zhè jiā fàndiàn yídù hěn shòu huānyíng, zhōumò zǒngshì zuò mǎn kèrén.", "Nhà hàng này từng rất được ưa chuộng, cuối tuần luôn kín khách."),
      usage("去年这里一度停水，居民只好到街上买水。", "Qùnián zhèlǐ yídù tíngshuǐ, jūmín zhǐhǎo dào jiē shàng mǎi shuǐ.", "Năm ngoái nơi này từng mất nước, cư dân đành ra phố mua nước."),
    ],
    "应酬|yìngchou": [
      usage("他晚上有工作应酬，可能要晚一点儿回家。", "Tā wǎnshang yǒu gōngzuò yìngchou, kěnéng yào wǎn yìdiǎnr huí jiā.", "Tối anh ấy có buổi xã giao công việc, có thể về nhà muộn một chút."),
      usage("她不喜欢太多应酬，下班后更愿意陪家人吃饭。", "Tā bù xǐhuan tài duō yìngchou, xiàbān hòu gèng yuànyì péi jiārén chīfàn.", "Cô ấy không thích giao tế quá nhiều, tan làm thích ăn tối với gia đình hơn."),
    ],
    "元素|yuánsù": [
      usage("水由氢和氧两种元素组成。", "Shuǐ yóu qīng hé yǎng liǎng zhǒng yuánsù zǔchéng.", "Nước được cấu tạo từ hai nguyên tố hydro và oxy."),
      usage("这部电影加入了喜剧元素，故事看起来轻松多了。", "Zhè bù diànyǐng jiārù le xǐjù yuánsù, gùshi kàn qǐlai qīngsōng duō le.", "Bộ phim thêm yếu tố hài nên câu chuyện trông nhẹ nhàng hơn."),
    ],
    "展现|zhǎnxiàn": [
      usage("这幅照片展现了海边日出时的美丽景色。", "Zhè fú zhàopiàn zhǎnxiàn le hǎibiān rìchū shí de měilì jǐngsè.", "Bức ảnh này thể hiện cảnh đẹp lúc mặt trời mọc bên biển."),
      usage("她在比赛中展现出很强的组织能力。", "Tā zài bǐsài zhōng zhǎnxiàn chū hěn qiáng de zǔzhī nénglì.", "Cô ấy thể hiện năng lực tổ chức rất tốt trong cuộc thi."),
    ],
    "正月|zhēngyuè": [
      usage("正月初一早上，家里人一起给长辈拜年。", "Zhēngyuè chūyī zǎoshang, jiālǐ rén yìqǐ gěi zhǎngbèi bàinián.", "Sáng mùng Một tháng Giêng, cả nhà cùng chúc Tết người lớn."),
      usage("我们打算正月回老家，和亲戚们团聚。", "Wǒmen dǎsuàn zhēngyuè huí lǎojiā, hé qīnqimen tuánjù.", "Chúng tôi định về quê vào tháng Giêng để đoàn tụ với họ hàng."),
    ],
    "中立|zhōnglì": [
      usage("讨论时他保持中立，没有支持任何一方。", "Tǎolùn shí tā bǎochí zhōnglì, méiyǒu zhīchí rènhé yì fāng.", "Khi thảo luận, anh ấy giữ trung lập, không ủng hộ bên nào."),
      usage("这家机构在双方之间担任中立的调解人。", "Zhè jiā jīgòu zài shuāngfāng zhījiān dānrèn zhōnglì de tiáojiěrén.", "Tổ chức này làm người hòa giải trung lập giữa hai bên."),
    ],
    "转折|zhuǎnzhé": [
      usage("故事的转折来得很突然，读者都没想到。", "Gùshi de zhuǎnzhé lái de hěn tūrán, dúzhě dōu méi xiǎngdào.", "Bước ngoặt của câu chuyện đến rất bất ngờ, độc giả đều không ngờ tới."),
      usage("生活遇到转折时，她先冷静下来再作决定。", "Shēnghuó yùdào zhuǎnzhé shí, tā xiān lěngjìng xiàlai zài zuò juédìng.", "Khi cuộc sống có bước ngoặt, cô ấy bình tĩnh lại rồi mới quyết định."),
    ],
    "作弊|zuòbì": [
      usage("考试时不能作弊，发现以后会取消成绩。", "Kǎoshì shí bù néng zuòbì, fāxiàn yǐhòu huì qǔxiāo chéngjì.", "Không được gian lận khi thi, nếu bị phát hiện sẽ hủy kết quả."),
      usage("他承认自己作弊，并向老师认真道歉。", "Tā chéngrèn zìjǐ zuòbì, bìng xiàng lǎoshī rènzhēn dàoqiàn.", "Anh ấy thừa nhận đã gian lận và nghiêm túc xin lỗi giáo viên."),
    ],
  },
  11: {
    "流浪|liúlàng": [
      usage("那只流浪猫每天在小店门口等人喂它。", "Nà zhī liúlàng māo měitiān zài xiǎodiàn ménkǒu děng rén wèi tā.", "Con mèo hoang ấy ngày nào cũng đợi người cho ăn trước cửa tiệm."),
      usage("他年轻时流浪过很多地方，后来在海边定居。", "Tā niánqīng shí liúlàng guo hěn duō dìfang, hòulái zài hǎibiān dìngjū.", "Thời trẻ anh ấy từng phiêu bạt nhiều nơi, sau đó định cư bên biển."),
    ],
    "淋|lín": [
      usage("没带伞的我在雨里淋了十分钟，衣服全湿了。", "Méi dài sǎn de wǒ zài yǔ lǐ lín le shí fēnzhōng, yīfu quán shī le.", "Không mang ô, tôi dầm mưa mười phút nên quần áo ướt hết."),
      usage("他把水淋在花根旁边，没有弄湿叶子。", "Tā bǎ shuǐ lín zài huāgēn pángbiān, méiyǒu nòng shī yèzi.", "Anh ấy tưới nước quanh gốc hoa mà không làm ướt lá."),
    ],
    "拜访|bài fǎng": [
      usage("周末我准备拜访老师，感谢他以前的帮助。", "Zhōumò wǒ zhǔnbèi bàifǎng lǎoshī, gǎnxiè tā yǐqián de bāngzhù.", "Cuối tuần tôi định đến thăm thầy để cảm ơn sự giúp đỡ trước đây."),
      usage("代表团明天拜访当地大学，了解中文教学情况。", "Dàibiǎotuán míngtiān bàifǎng dāngdì dàxué, liǎojiě Zhōngwén jiàoxué qíngkuàng.", "Ngày mai đoàn đại biểu thăm trường đại học địa phương để tìm hiểu việc dạy tiếng Trung."),
    ],
    "见多识广|jiàn duō shí guǎng": [
      usage("奶奶见多识广，常能说出老照片背后的故事。", "Nǎinai jiànduōshíguǎng, cháng néng shuō chū lǎo zhàopiàn bèihòu de gùshi.", "Bà hiểu biết rộng, thường kể được chuyện đằng sau những bức ảnh cũ."),
      usage("他见多识广，给我们介绍了不少旅行中的有趣经验。", "Tā jiànduōshíguǎng, gěi wǒmen jièshào le bù shǎo lǚxíng zhōng de yǒuqù jīngyàn.", "Anh ấy hiểu biết nhiều, giới thiệu cho chúng tôi nhiều kinh nghiệm du lịch thú vị."),
    ],
    "教养|jiào yǎng": [
      usage("孩子从小受到良好的教养，懂得尊重别人。", "Háizi cóng xiǎo shòudào liánghǎo de jiàoyǎng, dǒngde zūnzhòng biérén.", "Đứa trẻ được nuôi dạy tốt từ nhỏ, biết tôn trọng người khác."),
      usage("有教养的人即使不同意，也会耐心听完别人的话。", "Yǒu jiàoyǎng de rén jíshǐ bù tóngyì, yě huì nàixīn tīng wán biérén de huà.", "Người có giáo dưỡng dù không đồng ý vẫn kiên nhẫn nghe người khác nói hết."),
    ],
    "懒惰|lǎn duò": [
      usage("他以前很懒惰，后来每天早起锻炼身体。", "Tā yǐqián hěn lǎnduò, hòulái měitiān zǎoqǐ duànliàn shēntǐ.", "Trước đây anh ấy rất lười, sau này ngày nào cũng dậy sớm tập thể dục."),
      usage("懒惰会让简单的事情越积越多，最后更难处理。", "Lǎnduò huì ràng jiǎndān de shìqing yuè jī yuè duō, zuìhòu gèng nán chǔlǐ.", "Lười biếng khiến việc đơn giản tích tụ ngày càng nhiều, cuối cùng càng khó xử lý."),
    ],
    "馋|chán": [
      usage("刚闻到烤鸭的香味，弟弟就馋得不想等了。", "Gāng wéndào kǎoyā de xiāngwèi, dìdi jiù chán de bù xiǎng děng le.", "Vừa ngửi thấy mùi vịt quay, em trai đã thèm đến mức không muốn đợi."),
      usage("她看着菜单上的蛋糕，馋得马上点了一块。", "Tā kànzhe càidān shàng de dàngāo, chán de mǎshàng diǎn le yí kuài.", "Cô ấy nhìn bánh trên thực đơn thèm quá nên gọi ngay một miếng."),
    ],
    "趴|pā": [
      usage("小狗趴在门边，听见主人回来就摇起了尾巴。", "Xiǎo gǒu pā zài ménbiān, tīngjiàn zhǔrén huílai jiù yáo qǐ le wěiba.", "Chú chó nằm sấp cạnh cửa, nghe chủ về liền vẫy đuôi."),
      usage("他趴在桌上写字，写了一会儿就觉得腰酸。", "Tā pā zài zhuō shàng xiězì, xiě le yíhuìr jiù juéde yāo suān.", "Anh ấy nằm sấp trên bàn viết, viết một lát đã thấy mỏi lưng."),
    ],
    "知足常乐|zhīzú chánglè": [
      usage("爷爷常说知足常乐，家人平安就是最大的幸福。", "Yéye cháng shuō zhīzúchánglè, jiārén píng'ān jiù shì zuì dà de xìngfú.", "Ông thường nói biết đủ thì luôn vui, gia đình bình an là hạnh phúc lớn nhất."),
      usage("她不追求名牌，觉得生活简单、知足常乐就很好。", "Tā bù zhuīqiú míngpái, juéde shēnghuó jiǎndān, zhīzúchánglè jiù hěn hǎo.", "Cô ấy không chạy theo hàng hiệu, thấy sống giản dị và biết đủ là tốt rồi."),
    ],
    "恭敬|gōng jìng": [
      usage("学生恭敬地向老师问好，然后回到座位上。", "Xuésheng gōngjìng de xiàng lǎoshī wènhǎo, ránhòu huí dào zuòwèi shàng.", "Học sinh kính cẩn chào thầy rồi trở về chỗ ngồi."),
      usage("他恭敬地接过长辈递来的茶杯。", "Tā gōngjìng de jiē guò zhǎngbèi dì lái de chábēi.", "Anh ấy cung kính nhận chén trà người lớn đưa."),
    ],
    "君子|jūn zǐ": [
      usage("古人认为君子应该诚实守信，不欺骗朋友。", "Gǔrén rènwéi jūnzǐ yīnggāi chéngshí shǒuxìn, bù qīpiàn péngyou.", "Người xưa cho rằng bậc quân tử nên thành thật giữ chữ tín, không lừa bạn bè."),
      usage("他做事光明磊落，大家都觉得他像一位君子。", "Tā zuòshì guāngmínglěiluò, dàjiā dōu juéde tā xiàng yí wèi jūnzǐ.", "Anh ấy làm việc quang minh chính đại, mọi người đều thấy anh như người quân tử."),
    ],
    "嗅觉|xiùjué": [
      usage("狗的嗅觉很灵敏，很快就找到了丢失的手套。", "Gǒu de xiùjué hěn língmǐn, hěn kuài jiù zhǎodào le diūshī de shǒutào.", "Khứu giác của chó rất nhạy, nhanh chóng tìm được chiếc găng tay bị mất."),
      usage("感冒以后他的嗅觉变差了，闻不出咖啡的香味。", "Gǎnmào yǐhòu tā de xiùjué biàn chà le, wén bu chū kāfēi de xiāngwèi.", "Sau khi cảm, khứu giác anh ấy kém đi, không ngửi thấy mùi cà phê."),
    ],
    "灵敏|língmǐn": [
      usage("这只猫的耳朵很灵敏，远处有声音它也听得见。", "Zhè zhī māo de ěrduo hěn língmǐn, yuǎnchù yǒu shēngyīn tā yě tīng de jiàn.", "Tai con mèo này rất thính, có tiếng động xa nó cũng nghe thấy."),
      usage("新设备的感应器十分灵敏，人一靠近灯就亮了。", "Xīn shèbèi de gǎnyìngqì shífēn língmǐn, rén yí kàojìn dēng jiù liàng le.", "Cảm biến của thiết bị mới rất nhạy, người vừa lại gần đèn đã sáng."),
    ],
    "敏捷|mǐnjié": [
      usage("兔子动作敏捷，一眨眼就跑进树林里了。", "Tùzi dòngzuò mǐnjié, yì zhǎyǎn jiù pǎo jìn shùlín lǐ le.", "Thỏ di chuyển nhanh nhẹn, chớp mắt đã chạy vào rừng."),
      usage("她反应敏捷，马上接住了快掉下来的杯子。", "Tā fǎnyìng mǐnjié, mǎshàng jiē zhù le kuài diào xiàlai de bēizi.", "Cô ấy phản ứng nhanh nhẹn, lập tức đỡ chiếc cốc sắp rơi."),
    ],
    "快活|kuài huó": [
      usage("孩子们在草地上跑来跑去，玩得非常快活。", "Háizimen zài cǎodì shàng pǎo lái pǎo qù, wán de fēicháng kuàihuo.", "Bọn trẻ chạy nhảy trên bãi cỏ, chơi vui vẻ vô cùng."),
      usage("退休以后，他每天种花、散步，日子过得很快活。", "Tuìxiū yǐhòu, tā měitiān zhòng huā, sànbù, rìzi guò de hěn kuàihuo.", "Sau khi nghỉ hưu, ngày nào ông cũng trồng hoa, đi dạo và sống vui vẻ."),
    ],
    "扑|pū": [
      usage("小猫看见毛线球就扑了过去，滚得满地都是。", "Xiǎo māo kànjiàn máoxiànqiú jiù pū le guòqù, gǔn de mǎn dì dōu shì.", "Mèo con thấy cuộn len liền vồ tới, làm len lăn đầy sàn."),
      usage("孩子一回家就扑进妈妈怀里。", "Háizi yì huí jiā jiù pū jìn māma huáilǐ.", "Đứa trẻ vừa về nhà đã lao vào lòng mẹ."),
    ],
    "亲热|qīnrè": [
      usage("分别多年后，两位老朋友见面时亲热地拥抱。", "Fēnbié duō nián hòu, liǎng wèi lǎo péngyou jiànmiàn shí qīnrè de yōngbào.", "Sau nhiều năm xa cách, hai người bạn cũ thân mật ôm nhau khi gặp lại."),
      usage("孩子和小狗很亲热，常常一起在院子里玩。", "Háizi hé xiǎo gǒu hěn qīnrè, chángcháng yìqǐ zài yuànzi lǐ wán.", "Đứa trẻ và chú chó rất quấn quýt, thường chơi cùng nhau trong sân."),
    ],
    "统统|tǒngtǒng": [
      usage("桌上的旧报纸我统统收好了，准备拿去回收。", "Zhuō shàng de jiù bàozhǐ wǒ tǒngtǒng shōu hǎo le, zhǔnbèi ná qù huíshōu.", "Tôi đã thu dọn toàn bộ báo cũ trên bàn để mang đi tái chế."),
      usage("冰箱里的水果统统洗过了，大家可以直接吃。", "Bīngxiāng lǐ de shuǐguǒ tǒngtǒng xǐ guo le, dàjiā kěyǐ zhíjiē chī.", "Toàn bộ trái cây trong tủ lạnh đã rửa, mọi người có thể ăn ngay."),
    ],
    "好客|hào kè": [
      usage("这家人很热情好客，每次都留客人吃晚饭。", "Zhè jiā rén hěn rèqíng hàokè, měi cì dōu liú kèrén chī wǎnfàn.", "Gia đình này rất hiếu khách, lần nào cũng giữ khách lại ăn tối."),
      usage("当地人十分好客，主动给我们介绍附近的景点。", "Dāngdì rén shífēn hàokè, zhǔdòng gěi wǒmen jièshào fùjìn de jǐngdiǎn.", "Người địa phương rất hiếu khách, chủ động giới thiệu điểm tham quan gần đó."),
    ],
    "罢工|bà gōng": [
      usage("工人因为工资问题决定罢工，工厂暂时停了下来。", "Gōngrén yīnwèi gōngzī wèntí juédìng bàgōng, gōngchǎng zànshí tíng le xiàlai.", "Công nhân quyết định đình công vì vấn đề tiền lương, nhà máy tạm dừng."),
      usage("如果谈判没有结果，员工可能会在下周罢工。", "Rúguǒ tánpàn méiyǒu jiéguǒ, yuángōng kěnéng huì zài xià zhōu bàgōng.", "Nếu đàm phán không có kết quả, nhân viên có thể đình công tuần sau."),
    ],
    "背诵|bèi sòng": [
      usage("老师让我们背诵这首诗，下周上课时检查。", "Lǎoshī ràng wǒmen bèisòng zhè shǒu shī, xià zhōu shàngkè shí jiǎnchá.", "Giáo viên yêu cầu chúng tôi học thuộc bài thơ này và kiểm tra tuần sau."),
      usage("他每天背诵几个新句子，汉语说得越来越自然。", "Tā měitiān bèisòng jǐ ge xīn jùzi, Hànyǔ shuō de yuèláiyuè zìrán.", "Ngày nào anh ấy cũng học thuộc vài câu mới, tiếng Trung ngày càng tự nhiên."),
    ],
    "别墅|bié shù": [
      usage("他们在山脚下租了一栋别墅，周末可以全家住进去。", "Tāmen zài shānjiǎo xià zū le yí dòng biéshù, zhōumò kěyǐ quán jiā zhù jìnqù.", "Họ thuê một căn biệt thự dưới chân núi để cả nhà ở cuối tuần."),
      usage("那栋别墅带着一个小花园，春天开满了花。", "Nà dòng biéshù dàizhe yí ge xiǎo huāyuán, chūntiān kāi mǎn le huā.", "Căn biệt thự đó có vườn nhỏ, mùa xuân hoa nở đầy."),
    ],
    "彩票|cǎi piào": [
      usage("爷爷偶尔买一张彩票，只当作一种娱乐。", "Yéye ǒu'ěr mǎi yì zhāng cǎipiào, zhǐ dàngzuò yì zhǒng yúlè.", "Thỉnh thoảng ông mua một tờ vé số, chỉ xem như giải trí."),
      usage("她中了彩票的小奖，把钱拿去给孩子买书。", "Tā zhòng le cǎipiào de xiǎojiǎng, bǎ qián ná qù gěi háizi mǎi shū.", "Cô ấy trúng giải nhỏ xổ số và dùng tiền mua sách cho con."),
    ],
    "沉淀|chén diàn": [
      usage("水放了一会儿，泥沙慢慢沉淀到了杯底。", "Shuǐ fàng le yíhuìr, níshā mànmàn chéndiàn dào le bēidǐ.", "Để nước một lúc, bùn cát từ từ lắng xuống đáy cốc."),
      usage("多年的工作经验沉淀成了他的专业能力。", "Duō nián de gōngzuò jīngyàn chéndiàn chéng le tā de zhuānyè nénglì.", "Kinh nghiệm làm việc nhiều năm lắng đọng thành năng lực chuyên môn của anh."),
    ],
    "处置|chǔ zhì": [
      usage("公司已经妥善处置了这次顾客投诉。", "Gōngsī yǐjīng tuǒshàn chǔzhì le zhè cì gùkè tóusù.", "Công ty đã xử lý thỏa đáng khiếu nại lần này của khách hàng."),
      usage("发现危险物品后，警察马上赶来处置。", "Fāxiàn wēixiǎn wùpǐn hòu, jǐngchá mǎshàng gǎnlái chǔzhì.", "Phát hiện vật nguy hiểm, cảnh sát lập tức đến xử lý."),
    ],
    "淡季|dàn jì": [
      usage("旅游淡季时机票便宜，旅馆也比较容易订。", "Lǚyóu dànjì shí jīpiào piányi, lǚguǎn yě bǐjiào róngyì dìng.", "Mùa thấp điểm du lịch vé máy bay rẻ, khách sạn cũng dễ đặt hơn."),
      usage("这家饭店在淡季会推出午餐优惠。", "Zhè jiā fàndiàn zài dànjì huì tuīchū wǔcān yōuhuì.", "Nhà hàng này đưa ra ưu đãi bữa trưa vào mùa thấp điểm."),
    ],
    "叼|diāo": [
      usage("小狗叼着主人的拖鞋跑进了客厅。", "Xiǎo gǒu diāozhe zhǔrén de tuōxié pǎo jìn le kètīng.", "Chú chó ngậm dép của chủ chạy vào phòng khách."),
      usage("鸟叼着一根小树枝飞回屋檐下的窝。", "Niǎo diāozhe yì gēn xiǎo shùzhī fēi huí wūyán xià de wō.", "Con chim ngậm cành cây nhỏ bay về tổ dưới mái hiên."),
    ],
    "顿时|dùn shí": [
      usage("听到孩子平安的消息，大家顿时放心了。", "Tīngdào háizi píng'ān de xiāoxi, dàjiā dùnshí fàngxīn le.", "Nghe tin đứa trẻ bình an, mọi người lập tức yên tâm."),
      usage("灯一打开，黑暗的房间顿时亮了起来。", "Dēng yì dǎkāi, hēi'àn de fángjiān dùnshí liàng le qǐlai.", "Đèn vừa bật, căn phòng tối lập tức sáng lên."),
    ],
    "方言|fāng yán": [
      usage("爷爷说方言时我听不太懂，妈妈会帮我解释。", "Yéye shuō fāngyán shí wǒ tīng bú tài dǒng, māma huì bāng wǒ jiěshì.", "Khi ông nói tiếng địa phương tôi không hiểu lắm, mẹ sẽ giải thích giúp."),
      usage("这部电影用了不少方言，让人物听起来更真实。", "Zhè bù diànyǐng yòng le bù shǎo fāngyán, ràng rénwù tīng qǐlai gèng zhēnshí.", "Bộ phim dùng khá nhiều phương ngữ khiến nhân vật nghe chân thực hơn."),
    ],
    "风味|fēng wèi": [
      usage("这家小馆保留了老北京风味，炸酱面特别受欢迎。", "Zhè jiā xiǎoguǎn bǎoliú le Lǎo Běijīng fēngwèi, zhájiàngmiàn tèbié shòu huānyíng.", "Quán nhỏ này giữ phong vị Bắc Kinh xưa, mì tương đặc biệt được ưa thích."),
      usage("我喜欢越南菜独特的风味，尤其是酸辣汤。", "Wǒ xǐhuan Yuènán cài dútè de fēngwèi, yóuqí shì suānlàtāng.", "Tôi thích hương vị độc đáo của món Việt, nhất là canh chua cay."),
    ],
    "高考|gāo kǎo": [
      usage("姐姐准备高考时每天复习到很晚。", "Jiějie zhǔnbèi gāokǎo shí měitiān fùxí dào hěn wǎn.", "Khi chuẩn bị kỳ thi đại học, chị ngày nào cũng ôn đến khuya."),
      usage("高考结束以后，他终于可以好好休息几天。", "Gāokǎo jiéshù yǐhòu, tā zhōngyú kěyǐ hǎohāo xiūxi jǐ tiān.", "Sau khi thi đại học xong, cuối cùng anh ấy có thể nghỉ ngơi vài ngày."),
    ],
    "勾结|gōu jié": [
      usage("调查发现那名员工勾结供应商，故意提高了价格。", "Diàochá fāxiàn nà míng yuángōng gōujié gōngyìngshāng, gùyì tígāo le jiàgé.", "Điều tra phát hiện nhân viên đó cấu kết với nhà cung cấp để cố ý tăng giá."),
      usage("警察怀疑两家公司勾结起来骗取保险金。", "Jǐngchá huáiyí liǎng jiā gōngsī gōujié qǐlai piànqǔ bǎoxiǎnjīn.", "Cảnh sát nghi hai công ty thông đồng để lừa tiền bảo hiểm."),
    ],
    "寒暄|hán xuān": [
      usage("见面后我们简单寒暄了几句，就开始讨论工作。", "Jiànmiàn hòu wǒmen jiǎndān hánxuān le jǐ jù, jiù kāishǐ tǎolùn gōngzuò.", "Gặp nhau xong chúng tôi chào hỏi vài câu rồi bắt đầu bàn công việc."),
      usage("她先和新邻居寒暄，随后邀请对方来家里喝茶。", "Tā xiān hé xīn línjū hánxuān, suíhòu yāoqǐng duìfāng lái jiā lǐ hē chá.", "Cô ấy chào hỏi hàng xóm mới trước, sau đó mời họ đến nhà uống trà."),
    ],
    "划分|huà fēn": [
      usage("老师把全班划分成四组，每组负责一个话题。", "Lǎoshī bǎ quán bān huàfēn chéng sì zǔ, měi zǔ fùzé yí ge huàtí.", "Giáo viên chia cả lớp thành bốn nhóm, mỗi nhóm phụ trách một chủ đề."),
      usage("城市按照用途划分区域，住宅和工厂分开了。", "Chéngshì ànzhào yòngtú huàfēn qūyù, zhùzhái hé gōngchǎng fēnkāi le.", "Thành phố phân chia khu vực theo công năng, nhà ở và nhà máy được tách riêng."),
    ],
    "激情|jī qíng": [
      usage("他带着满腔激情投入工作，常常忘了吃午饭。", "Tā dàizhe mǎnqiāng jīqíng tóurù gōngzuò, chángcháng wàng le chī wǔfàn.", "Anh ấy dồn hết nhiệt huyết vào công việc, thường quên ăn trưa."),
      usage("观众的掌声让年轻演员更有激情地表演。", "Guānzhòng de zhǎngshēng ràng niánqīng yǎnyuán gèng yǒu jīqíng de biǎoyǎn.", "Tiếng vỗ tay của khán giả khiến diễn viên trẻ biểu diễn nhiệt tình hơn."),
    ],
    "坚韧|jiān rèn": [
      usage("她性格坚韧，遇到困难也不轻易放弃。", "Tā xìnggé jiānrèn, yùdào kùnnan yě bù qīngyì fàngqì.", "Cô ấy kiên cường, gặp khó khăn cũng không dễ dàng bỏ cuộc."),
      usage("这种植物生命力坚韧，在干燥的地方也能生长。", "Zhè zhǒng zhíwù shēngmìnglì jiānrèn, zài gānzào de dìfang yě néng shēngzhǎng.", "Loài cây này có sức sống bền bỉ, nơi khô hạn cũng mọc được."),
    ],
    "揭发|jiē fā": [
      usage("他向老师揭发了考试作弊的情况，并交出了证据。", "Tā xiàng lǎoshī jiēfā le kǎoshì zuòbì de qíngkuàng, bìng jiāo chū le zhèngjù.", "Anh ấy tố giác việc gian lận thi với giáo viên và nộp chứng cứ."),
      usage("记者揭发了这家工厂长期污染河水的问题。", "Jìzhě jiēfā le zhè jiā gōngchǎng chángqī wūrǎn héshuǐ de wèntí.", "Nhà báo phanh phui việc nhà máy này gây ô nhiễm sông trong thời gian dài."),
    ],
    "竞赛|jìng sài": [
      usage("学校举办中文演讲竞赛，吸引了很多学生报名。", "Xuéxiào jǔbàn Zhōngwén yǎnjiǎng jìngsài, xīyǐn le hěn duō xuésheng bàomíng.", "Trường tổ chức cuộc thi diễn thuyết tiếng Trung, thu hút nhiều học sinh đăng ký."),
      usage("他们参加机器人竞赛，准备了整整一个月。", "Tāmen cānjiā jīqìrén jìngsài, zhǔnbèi le zhěngzhěng yí ge yuè.", "Họ tham gia cuộc thi robot và chuẩn bị suốt một tháng."),
    ],
    "看待|kàn dài": [
      usage("遇到失败时，我们应该学会正确看待它。", "Yùdào shībài shí, wǒmen yīnggāi xuéhuì zhèngquè kàndài tā.", "Gặp thất bại, chúng ta nên học cách nhìn nhận nó đúng đắn."),
      usage("父母用不同的方式看待孩子的选择，最后还是支持了她。", "Fùmǔ yòng bù tóng de fāngshì kàndài háizi de xuǎnzé, zuìhòu háishi zhīchí le tā.", "Cha mẹ nhìn nhận lựa chọn của con theo cách khác nhau nhưng cuối cùng vẫn ủng hộ cô."),
    ],
    "扩散|kuò sàn": [
      usage("烟雾很快扩散到整栋楼，大家马上从楼梯离开。", "Yānwù hěn kuài kuòsàn dào zhěng dòng lóu, dàjiā mǎshàng cóng lóutī líkāi.", "Khói nhanh chóng lan khắp tòa nhà, mọi người lập tức rời đi bằng cầu thang."),
      usage("消息在网上扩散以后，越来越多人开始关注这件事。", "Xiāoxi zài wǎngshàng kuòsàn yǐhòu, yuèláiyuè duō rén kāishǐ guānzhù zhè jiàn shì.", "Sau khi tin lan trên mạng, ngày càng nhiều người bắt đầu quan tâm."),
    ],
    "临床|línchuáng": [
      usage("这种药还在临床试验阶段，不能随便买来吃。", "Zhè zhǒng yào hái zài línchuáng shìyàn jiēduàn, bù néng suíbiàn mǎi lái chī.", "Thuốc này vẫn đang ở giai đoạn thử nghiệm lâm sàng, không thể tùy tiện mua uống."),
      usage("医生有丰富的临床经验，能很快判断病人的情况。", "Yīshēng yǒu fēngfù de línchuáng jīngyàn, néng hěn kuài pànduàn bìngrén de qíngkuàng.", "Bác sĩ có kinh nghiệm lâm sàng phong phú, nhanh chóng đánh giá tình trạng bệnh nhân."),
    ],
    "漫画|mànhuà": [
      usage("弟弟喜欢看漫画，周末常常坐在书店里读一下午。", "Dìdi xǐhuan kàn mànhuà, zhōumò chángcháng zuò zài shūdiàn lǐ dú yí xiàwǔ.", "Em trai thích đọc truyện tranh, cuối tuần thường ngồi cả chiều trong hiệu sách."),
      usage("这本漫画用有趣的故事介绍了科学知识。", "Zhè běn mànhuà yòng yǒuqù de gùshi jièshào le kēxué zhīshi.", "Cuốn truyện tranh này giới thiệu kiến thức khoa học bằng câu chuyện thú vị."),
    ],
    "魔鬼|móguǐ": [
      usage("孩子听完魔鬼的故事以后，晚上不敢一个人睡。", "Háizi tīng wán móguǐ de gùshi yǐhòu, wǎnshang bù gǎn yí ge rén shuì.", "Nghe xong chuyện về quỷ, buổi tối đứa trẻ không dám ngủ một mình."),
      usage("他把严格的教练叫作魔鬼教练，其实很尊敬他。", "Tā bǎ yángé de jiàoliàn jiào zuò móguǐ jiàoliàn, qíshí hěn zūnzhòng tā.", "Anh ấy gọi huấn luyện viên nghiêm khắc là huấn luyện viên quỷ, nhưng thật ra rất kính trọng ông."),
    ],
    "配偶|pèi'ǒu": [
      usage("申请表要求填写配偶的姓名和联系电话。", "Shēnqǐngbiǎo yāoqiú tiánxiě pèi'ǒu de xìngmíng hé liánxì diànhuà.", "Đơn yêu cầu điền tên và số điện thoại liên lạc của vợ hoặc chồng."),
      usage("他和配偶商量以后，决定把房子卖掉。", "Tā hé pèi'ǒu shāngliang yǐhòu, juédìng bǎ fángzi mài diào.", "Sau khi bàn với bạn đời, anh ấy quyết định bán căn nhà."),
    ],
    "启程|qǐchéng": [
      usage("天刚亮我们就启程了，想赶在中午前到山脚。", "Tiān gāng liàng wǒmen jiù qǐchéng le, xiǎng gǎn zài zhōngwǔ qián dào shānjiǎo.", "Trời vừa sáng chúng tôi đã khởi hành, muốn đến chân núi trước trưa."),
      usage("列车还有十分钟启程，请乘客尽快上车。", "Lièchē hái yǒu shí fēnzhōng qǐchéng, qǐng chéngkè jǐnkuài shàng chē.", "Tàu còn mười phút nữa khởi hành, mời hành khách nhanh chóng lên tàu."),
    ],
    "轻而易举|qīng'éryìjǔ": [
      usage("这道题对她来说轻而易举，几分钟就做完了。", "Zhè dào tí duì tā lái shuō qīng'éryìjǔ, jǐ fēnzhōng jiù zuò wán le.", "Câu này với cô ấy dễ như trở bàn tay, vài phút đã làm xong."),
      usage("别以为学会一门语言轻而易举，每天都要练习。", "Bié yǐwéi xuéhuì yì mén yǔyán qīng'éryìjǔ, měitiān dōu yào liànxí.", "Đừng nghĩ học một ngôn ngữ là dễ dàng; ngày nào cũng phải luyện."),
    ],
    "人道|réndào": [
      usage("救援人员用人道的方式帮助受灾家庭。", "Jiùyuán rényuán yòng réndào de fāngshì bāngzhù shòuzāi jiātíng.", "Nhân viên cứu trợ giúp các gia đình gặp nạn bằng cách nhân đạo."),
      usage("战争中也应该遵守人道原则，保护老人和孩子。", "Zhànzhēng zhōng yě yīnggāi zūnshǒu réndào yuánzé, bǎohù lǎorén hé háizi.", "Ngay cả trong chiến tranh cũng nên tuân thủ nguyên tắc nhân đạo, bảo vệ người già và trẻ em."),
    ],
    "拾|shí": [
      usage("她在路边拾到一个钱包，马上交给了警察。", "Tā zài lùbiān shí dào yí ge qiánbāo, mǎshàng jiāo gěi le jǐngchá.", "Cô ấy nhặt được ví bên đường và lập tức giao cho cảnh sát."),
      usage("孩子们把地上的树叶拾起来，放进垃圾袋里。", "Háizimen bǎ dìshang de shùyè shí qǐlai, fàng jìn lājīdài lǐ.", "Bọn trẻ nhặt lá trên đất rồi bỏ vào túi rác."),
    ],
    "书记|shūji": [
      usage("村里的书记召集大家开会，讨论修路的计划。", "Cūn lǐ de shūji zhàojí dàjiā kāihuì, tǎolùn xiūlù de jìhuà.", "Bí thư trong làng triệu tập mọi người họp bàn kế hoạch sửa đường."),
      usage("新来的书记先走访居民，了解社区的实际需要。", "Xīn lái de shūji xiān zǒufǎng jūmín, liǎojiě shèqū de shíjì xūyào.", "Bí thư mới đến thăm cư dân trước để hiểu nhu cầu thực tế của khu dân cư."),
    ],
    "索性|suǒxìng": [
      usage("外面下着大雨，我们索性留在家里看电影。", "Wàimiàn xiàzhe dàyǔ, wǒmen suǒxìng liú zài jiā lǐ kàn diànyǐng.", "Ngoài trời mưa to, chúng tôi dứt khoát ở nhà xem phim luôn."),
      usage("既然大家都到了，索性现在开始讨论吧。", "Jìrán dàjiā dōu dào le, suǒxìng xiànzài kāishǐ tǎolùn ba.", "Mọi người đã đến đủ rồi, vậy cứ bắt đầu thảo luận luôn nhé."),
    ],
    "挑拨|tiǎobō": [
      usage("他故意挑拨两位朋友的关系，大家很快看出了问题。", "Tā gùyì tiǎobō liǎng wèi péngyou de guānxì, dàjiā hěn kuài kàn chū le wèntí.", "Anh ta cố ý chia rẽ quan hệ hai người bạn, mọi người nhanh chóng nhận ra."),
      usage("别听信挑拨的话，有误会最好当面说清楚。", "Bié tīngxìn tiǎobō de huà, yǒu wùhuì zuìhǎo dāngmiàn shuō qīngchu.", "Đừng tin lời khiêu khích, có hiểu lầm thì tốt nhất nói rõ trực tiếp."),
    ],
    "无穷无尽|wúqióng wújìn": [
      usage("孩子对星星有无穷无尽的问题，爸爸耐心地回答。", "Háizi duì xīngxing yǒu wúqióngwújìn de wèntí, bàba nàixīn de huídá.", "Đứa trẻ có vô số câu hỏi về các vì sao, bố kiên nhẫn trả lời."),
      usage("这片森林有无穷无尽的秘密，吸引研究者继续探索。", "Zhè piàn sēnlín yǒu wúqióngwújìn de mìmì, xīyǐn yánjiūzhě jìxù tànsuǒ.", "Khu rừng này có vô vàn bí mật, thu hút các nhà nghiên cứu tiếp tục khám phá."),
    ],
    "陷入|xiànrù": [
      usage("汽车陷入泥里，司机只好请附近的人帮忙。", "Qìchē xiànrù ní lǐ, sījī zhǐhǎo qǐng fùjìn de rén bāngmáng.", "Xe bị sa lầy, tài xế đành nhờ người gần đó giúp."),
      usage("他陷入沉思，没有注意到朋友已经走进房间。", "Tā xiànrù chénsī, méiyǒu zhùyì dào péngyou yǐjīng zǒu jìn fángjiān.", "Anh ấy chìm vào suy nghĩ, không để ý bạn đã bước vào phòng."),
    ],
    "信誉|xìnyù": [
      usage("这家商店信誉很好，顾客买东西都很放心。", "Zhè jiā shāngdiàn xìnyù hěn hǎo, gùkè mǎi dōngxi dōu hěn fàngxīn.", "Cửa hàng này có uy tín tốt, khách mua hàng đều yên tâm."),
      usage("公司按时完成合同，维护了在合作伙伴中的信誉。", "Gōngsī ànshí wánchéng hétong, wéihù le zài hézuò huǒbàn zhōng de xìnyù.", "Công ty hoàn thành hợp đồng đúng hạn, giữ gìn uy tín với đối tác."),
    ],
    "押金|yājīn": [
      usage("租自行车以前要交押金，还车时可以退回来。", "Zū zìxíngchē yǐqián yào jiāo yājīn, huán chē shí kěyǐ tuì huílai.", "Trước khi thuê xe đạp phải đặt cọc, trả xe thì có thể nhận lại."),
      usage("我交了一个月的押金，拿到了公寓的钥匙。", "Wǒ jiāo le yí ge yuè de yājīn, ná dào le gōngyù de yàoshi.", "Tôi đặt cọc một tháng tiền nhà rồi nhận chìa khóa căn hộ."),
    ],
    "一帆风顺|yīfān fēngshùn": [
      usage("祝你这次搬家一帆风顺，到了新家记得告诉我。", "Zhù nǐ zhè cì bānjiā yīfānfēngshùn, dào le xīn jiā jìde gàosu wǒ.", "Chúc bạn chuyển nhà lần này thuận buồm xuôi gió, đến nhà mới nhớ báo tôi."),
      usage("创业的过程并非一帆风顺，他遇到过不少困难。", "Chuàngyè de guòchéng bìng fēi yīfānfēngshùn, tā yùdào guo bù shǎo kùnnan.", "Quá trình khởi nghiệp không hề thuận buồm xuôi gió, anh ấy gặp khá nhiều khó khăn."),
    ],
    "应邀|yìngyāo": [
      usage("她应邀参加学校的活动，还给学生做了演讲。", "Tā yìngyāo cānjiā xuéxiào de huódòng, hái gěi xuésheng zuò le yǎnjiǎng.", "Cô ấy nhận lời mời dự hoạt động của trường và còn diễn thuyết cho học sinh."),
      usage("几位专家应邀来到医院，分享最新的研究结果。", "Jǐ wèi zhuānjiā yìngyāo láidào yīyuàn, fēnxiǎng zuìxīn de yánjiū jiéguǒ.", "Một số chuyên gia được mời đến bệnh viện chia sẻ kết quả nghiên cứu mới nhất."),
    ],
    "元宵节|Yuánxiāojié": [
      usage("元宵节晚上，孩子们提着灯笼去公园看花灯。", "Yuánxiāojié wǎnshang, háizimen tízhe dēnglong qù gōngyuán kàn huādēng.", "Tối Tết Nguyên Tiêu, trẻ em xách đèn lồng đến công viên ngắm đèn."),
      usage("我们打算在元宵节一起吃汤圆，庆祝新年的结束。", "Wǒmen dǎsuàn zài Yuánxiāojié yìqǐ chī tāngyuán, qìngzhù xīnnián de jiéshù.", "Chúng tôi định cùng ăn bánh trôi vào Tết Nguyên Tiêu để mừng năm mới kết thúc."),
    ],
    "崭新|zhǎnxīn": [
      usage("她穿着一双崭新的鞋去参加毕业典礼。", "Tā chuānzhe yì shuāng zhǎnxīn de xié qù cānjiā bìyè diǎnlǐ.", "Cô ấy mang đôi giày mới tinh dự lễ tốt nghiệp."),
      usage("搬进崭新的办公室以后，大家把桌椅摆得整整齐齐。", "Bān jìn zhǎnxīn de bàngōngshì yǐhòu, dàjiā bǎ zhuōyǐ bǎi de zhěngzhěngqíqí.", "Sau khi chuyển vào văn phòng mới tinh, mọi người xếp bàn ghế ngay ngắn."),
    ],
    "挣扎|zhēngzhá": [
      usage("他在水里挣扎，岸上的人赶紧把救生圈扔过去。", "Tā zài shuǐ lǐ zhēngzhá, àn shàng de rén gǎnjǐn bǎ jiùshēngquān rēng guòqù.", "Anh ấy vùng vẫy dưới nước, người trên bờ vội ném phao cứu sinh."),
      usage("她挣扎了很久，最后还是决定离开不合适的工作。", "Tā zhēngzhá le hěn jiǔ, zuìhòu háishi juédìng líkāi bù héshì de gōngzuò.", "Cô ấy đấu tranh nội tâm lâu rồi cuối cùng quyết định rời công việc không phù hợp."),
    ],
    "终年|zhōngnián": [
      usage("这座山终年积雪，登山的人必须准备足够的装备。", "Zhè zuò shān zhōngnián jīxuě, dēngshān de rén bìxū zhǔnbèi zúgòu de zhuāngbèi.", "Ngọn núi này quanh năm phủ tuyết, người leo núi phải chuẩn bị đủ trang bị."),
      usage("海岛终年温暖，冬天也有很多游客来度假。", "Hǎidǎo zhōngnián wēnnuǎn, dōngtiān yě yǒu hěn duō yóukè lái dùjià.", "Đảo ấm áp quanh năm, mùa đông cũng có nhiều du khách đến nghỉ dưỡng."),
    ],
    "装备|zhuāngbèi": [
      usage("登山前要检查装备，尤其是头灯和急救用品。", "Dēngshān qián yào jiǎnchá zhuāngbèi, yóuqí shì tóudēng hé jíjiù yòngpǐn.", "Trước khi leo núi cần kiểm tra trang bị, nhất là đèn đội đầu và đồ cấp cứu."),
      usage("这支球队装备齐全，训练时每个人都有护具。", "Zhè zhī qiúduì zhuāngbèi qíquán, xùnliàn shí měi ge rén dōu yǒu hùjù.", "Đội bóng được trang bị đầy đủ, ai cũng có đồ bảo hộ khi tập."),
    ],
    "做东|zuòdōng": [
      usage("今天我做东，请大家去新开的饭店吃饭。", "Jīntiān wǒ zuòdōng, qǐng dàjiā qù xīn kāi de fàndiàn chīfàn.", "Hôm nay tôi mời, mời mọi người đến nhà hàng mới mở ăn nhé."),
      usage("轮到姐姐做东，她请全家去海边餐厅聚餐。", "Lúndào jiějie zuòdōng, tā qǐng quán jiā qù hǎibiān cāntīng jùcān.", "Đến lượt chị làm chủ tiệc, chị mời cả nhà đến nhà hàng ven biển ăn."),
    ],
  },
};
