import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons20to21Examples: Record<number, Record<string, VocabularyExample[]>> = {
  20: {
    "窝|wō": [
      usage("小鸟在屋檐下做了一个窝，雨天也能躲在里面。", "Xiǎoniǎo zài wūyán xià zuò le yí ge wō, yǔtiān yě néng duǒ zài lǐmiàn.", "Chim non làm một cái tổ dưới mái hiên, ngày mưa cũng có thể trú bên trong."),
      usage("猫把窝搬到了窗边，那里晒得到太阳。", "Māo bǎ wō bān dào le chuāngbiān, nàli shài de dào tàiyáng.", "Mèo chuyển ổ đến cạnh cửa sổ, nơi đó có nắng chiếu vào."),
    ],
    "畔|pàn": [
      usage("村子坐落在湖畔，清晨常有人沿着水边散步。", "Cūnzi zuòluò zài hú pàn, qīngchén cháng yǒu rén yánzhe shuǐbiān sànbù.", "Ngôi làng nằm bên hồ, sáng sớm thường có người đi dạo ven nước."),
      usage("河畔新修了一条步道，方便居民骑车和慢跑。", "Hépàn xīn xiū le yì tiáo bùdào, fāngbiàn jūmín qíchē hé mànpǎo.", "Bờ sông vừa được xây một lối đi mới, tiện cho cư dân đạp xe và chạy bộ."),
    ],
    "椭圆|tuǒyuán": [
      usage("设计师把桌面做成椭圆形，这样几个人都能看清屏幕。", "Shèjìshī bǎ zhuōmiàn zuò chéng tuǒyuán xíng, zhèyàng jǐ ge rén dōu néng kàn qīng píngmù.", "Nhà thiết kế làm mặt bàn hình elip để vài người đều nhìn rõ màn hình."),
      usage("这块椭圆形的石头表面很光滑，像是被水冲刷过。", "Zhè kuài tuǒyuán xíng de shítou biǎomiàn hěn guānghuá, xiàng shì bèi shuǐ chōngshuā guò.", "Bề mặt viên đá hình elip này rất nhẵn, trông như từng bị nước bào mòn."),
    ],
    "外表|wàibiǎo": [
      usage("这栋房子的外表很普通，里面却布置得十分舒适。", "Zhè dòng fángzi de wàibiǎo hěn pǔtōng, lǐmiàn què bùzhì de shífēn shūshì.", "Bề ngoài căn nhà này bình thường, nhưng bên trong được sắp xếp rất thoải mái."),
      usage("判断一种水果是否成熟，不能只看外表。", "Pànduàn yì zhǒng shuǐguǒ shìfǒu chéngshú, bù néng zhǐ kàn wàibiǎo.", "Muốn biết trái cây chín hay chưa thì không thể chỉ nhìn vẻ ngoài."),
    ],
    "镶嵌|xiāngqiàn": [
      usage("工匠在木盒上镶嵌了几片贝壳，图案显得很精致。", "Gōngjiàng zài mùhé shàng xiāngqiàn le jǐ piàn bèiké, tú'àn xiǎnde hěn jīngzhì.", "Thợ thủ công khảm vài mảnh vỏ sò lên hộp gỗ, khiến hoa văn trông tinh xảo."),
      usage("墙壁上镶嵌着一块铜牌，记录了这座桥的建造年份。", "Qiángbì shàng xiāngqiàn zhe yí kuài tóngpái, jìlù le zhè zuò qiáo de jiànzào niánfèn.", "Trên tường khảm một tấm biển đồng ghi năm cây cầu này được xây."),
    ],
    "坚硬|jiān yìng": [
      usage("这块坚硬的岩石挡住了去路，工人只好换一条路线。", "Zhè kuài jiānyìng de yánshí dǎngzhù le qùlù, gōngrén zhǐhǎo huàn yì tiáo lùxiàn.", "Tảng đá cứng này chắn lối đi, công nhân đành đổi sang tuyến khác."),
      usage("面包放了几天以后变得坚硬，最好不要再吃了。", "Miànbāo fàng le jǐ tiān yǐhòu biàn de jiānyìng, zuìhǎo bú yào zài chī le.", "Bánh mì để vài ngày đã cứng lại, tốt nhất đừng ăn nữa."),
    ],
    "工艺品|gōng yì pǐn": [
      usage("这家店出售当地工艺品，许多游客会买来作纪念。", "Zhè jiā diàn chūshòu dāngdì gōngyìpǐn, xǔduō yóukè huì mǎi lái zuò jìniàn.", "Cửa hàng này bán đồ thủ công mỹ nghệ địa phương, nhiều du khách mua làm kỷ niệm."),
      usage("奶奶把一件陶瓷工艺品摆在柜子里，平时舍不得使用。", "Nǎinai bǎ yí jiàn táocí gōngyìpǐn bǎi zài guìzi lǐ, píngshí shěbude shǐyòng.", "Bà đặt một món đồ gốm mỹ nghệ trong tủ, ngày thường không nỡ dùng."),
    ],
    "美观|měiguān": [
      usage("新路灯不仅节能，外形也很美观。", "Xīn lùdēng bùjǐn jiénéng, wàixíng yě hěn měiguān.", "Đèn đường mới không chỉ tiết kiệm năng lượng mà kiểu dáng cũng đẹp."),
      usage("把电线藏进墙里，房间看起来会更加美观。", "Bǎ diànxiàn cáng jìn qiáng lǐ, fángjiān kàn qǐlai huì gèngjiā měiguān.", "Giấu dây điện vào trong tường thì căn phòng sẽ trông đẹp hơn."),
    ],
    "别致|bié zhì": [
      usage("她戴了一顶别致的帽子，朋友们都问她在哪里买的。", "Tā dài le yì dǐng biézhì de màozi, péngyoumen dōu wèn tā zài nǎli mǎi de.", "Cô đội một chiếc mũ độc đáo, bạn bè đều hỏi cô mua ở đâu."),
      usage("这间咖啡馆的门面不大，装饰却十分别致。", "Zhè jiān kāfēiguǎn de ménmiàn bú dà, zhuāngshì què shífēn biézhì.", "Mặt tiền quán cà phê này không lớn nhưng trang trí rất độc đáo."),
    ],
    "浸泡|jìn pào": [
      usage("煮豆子以前先浸泡几个小时，口感会更软。", "Zhǔ dòuzi yǐqián xiān jìnpào jǐ ge xiǎoshí, kǒugǎn huì gèng ruǎn.", "Trước khi nấu đậu hãy ngâm vài tiếng để đậu mềm hơn."),
      usage("他把沾了泥的鞋子浸泡在水里，再用刷子清洗。", "Tā bǎ zhān le ní de xiézi jìnpào zài shuǐ lǐ, zài yòng shuāzi qīngxǐ.", "Anh ngâm đôi giày dính bùn vào nước rồi dùng bàn chải rửa."),
    ],
    "责怪|zéguài": [
      usage("事情已经发生了，大家先想办法解决，不要互相责怪。", "Shìqing yǐjīng fāshēng le, dàjiā xiān xiǎng bànfǎ jiějué, bú yào hùxiāng zéguài.", "Chuyện đã xảy ra rồi, mọi người hãy tìm cách giải quyết trước, đừng trách móc nhau."),
      usage("孩子忘了带伞，妈妈没有责怪他，只提醒他下次检查书包。", "Háizi wàng le dài sǎn, māma méiyǒu zéguài tā, zhǐ tíxǐng tā xià cì jiǎnchá shūbāo.", "Đứa trẻ quên mang ô, mẹ không trách mà chỉ nhắc lần sau kiểm tra cặp."),
    ],
    "嗨|hāi": [
      usage("嗨，好久不见！你最近还在那家医院工作吗？", "Hāi, hǎojiǔ bú jiàn! Nǐ zuìjìn hái zài nà jiā yīyuàn gōngzuò ma?", "Chào, lâu rồi không gặp! Gần đây bạn vẫn làm ở bệnh viện đó chứ?"),
      usage("他朝门口的朋友挥手说：“嗨，等我一下！”", "Tā cháo ménkǒu de péngyou huīshǒu shuō: “Hāi, děng wǒ yíxià!”", "Anh vẫy tay với người bạn ở cửa và nói: “Này, đợi tôi một chút!”"),
    ],
    "祖父|zǔfù": [
      usage("祖父年轻时在铁路工作，退休后常给我们讲旅行故事。", "Zǔfù niánqīng shí zài tiělù gōngzuò, tuìxiū hòu cháng gěi wǒmen jiǎng lǚxíng gùshi.", "Ông nội làm việc ngành đường sắt khi còn trẻ, nghỉ hưu rồi thường kể chuyện du lịch cho chúng tôi."),
      usage("每到春节，我们一家都会回乡下看望祖父。", "Měi dào Chūnjié, wǒmen yì jiā dōu huì huí xiāngxià kànwàng zǔfù.", "Mỗi dịp Tết, cả nhà tôi đều về quê thăm ông nội."),
    ],
    "废寝忘食|fèi qǐn wàng shí": [
      usage("为了完成这项研究，团队连续几周废寝忘食地整理资料。", "Wèile wánchéng zhè xiàng yánjiū, tuánduì liánxù jǐ zhōu fèiqǐnwàngshí de zhěnglǐ zīliào.", "Để hoàn thành nghiên cứu này, nhóm miệt mài quên ăn quên ngủ sắp xếp tài liệu suốt mấy tuần."),
      usage("他备考时废寝忘食，家人只好提醒他按时休息。", "Tā bèikǎo shí fèiqǐnwàngshí, jiārén zhǐhǎo tíxǐng tā ànshí xiūxi.", "Khi ôn thi anh mải mê quên ăn quên ngủ, gia đình đành nhắc anh nghỉ ngơi đúng giờ."),
    ],
    "勤俭|qínjiǎn": [
      usage("父母一直勤俭持家，把省下来的钱用来供孩子读书。", "Fùmǔ yìzhí qínjiǎn chíjiā, bǎ shěng xiàlai de qián yòng lái gōng háizi dúshū.", "Cha mẹ luôn cần kiệm quán xuyến gia đình, dùng tiền tiết kiệm để cho con đi học."),
      usage("勤俭的生活习惯让她养成了认真记账的习惯。", "Qínjiǎn de shēnghuó xíguàn ràng tā yǎngchéng le rènzhēn jìzhàng de xíguàn.", "Nếp sống cần kiệm giúp cô hình thành thói quen ghi chép chi tiêu cẩn thận."),
    ],
    "富裕|fù yù": [
      usage("村里的生活逐渐富裕起来，孩子们有了更好的学习条件。", "Cūn lǐ de shēnghuó zhújiàn fùyù qǐlai, háizimen yǒu le gèng hǎo de xuéxí tiáojiàn.", "Cuộc sống trong làng dần khá giả hơn, trẻ em có điều kiện học tập tốt hơn."),
      usage("他并不富裕，却愿意把一部分收入捐给社区图书馆。", "Tā bìng bù fùyù, què yuànyì bǎ yí bùfen shōurù juān gěi shèqū túshūguǎn.", "Anh không giàu có nhưng sẵn lòng quyên góp một phần thu nhập cho thư viện cộng đồng."),
    ],
    "农历|nónglì": [
      usage("奶奶习惯按照农历记生日，所以每年日期都不一样。", "Nǎinai xíguàn ànzhào nónglì jì shēngrì, suǒyǐ měinián rìqī dōu bù yíyàng.", "Bà quen ghi ngày sinh theo âm lịch nên mỗi năm ngày dương lịch đều khác."),
      usage("农历八月十五是中秋节，许多人会和家人一起赏月。", "Nónglì bā yuè shíwǔ shì Zhōngqiūjié, xǔduō rén huì hé jiārén yìqǐ shǎngyuè.", "Ngày 15 tháng 8 âm lịch là Tết Trung thu, nhiều người ngắm trăng cùng gia đình."),
    ],
    "将近|jiāng jìn": [
      usage("我们走了将近两个小时，才到达山顶的观景台。", "Wǒmen zǒu le jiāngjìn liǎng ge xiǎoshí, cái dàodá shāndǐng de guānjǐngtái.", "Chúng tôi đi gần hai tiếng mới đến đài ngắm cảnh trên đỉnh núi."),
      usage("这座桥建成将近百年，至今仍然安全通行。", "Zhè zuò qiáo jiànchéng jiāngjìn bǎi nián, zhìjīn réngrán ānquán tōngxíng.", "Cây cầu này được xây gần một trăm năm nhưng đến nay vẫn lưu thông an toàn."),
    ],
    "况且|kuàng qiě": [
      usage("今天不适合出海，况且船只还没有完成检修。", "Jīntiān bù shìhé chūhǎi, kuàngqiě chuánzhī hái méiyǒu wánchéng jiǎnxiū.", "Hôm nay không thích hợp ra biển, hơn nữa tàu vẫn chưa được kiểm tra xong."),
      usage("这条路线更短，况且沿途还有几个可以休息的地方。", "Zhè tiáo lùxiàn gèng duǎn, kuàngqiě yántú hái yǒu jǐ ge kěyǐ xiūxi de dìfang.", "Tuyến đường này ngắn hơn, vả lại dọc đường còn có vài chỗ nghỉ chân."),
    ],
    "乌黑|wūhēi": [
      usage("暴雨过后，远处的天空乌黑一片，大家赶紧收起晾晒的衣服。", "Bàoyǔ guò hòu, yuǎnchù de tiānkōng wūhēi yí piàn, dàjiā gǎnjǐn shōu qǐ liàngshài de yīfu.", "Sau cơn mưa lớn, bầu trời phía xa đen kịt, mọi người vội thu quần áo đang phơi."),
      usage("她有一头乌黑的长发，平时喜欢简单地扎起来。", "Tā yǒu yì tóu wūhēi de chángfà, píngshí xǐhuan jiǎndān de zhā qǐlai.", "Cô có mái tóc dài đen nhánh, ngày thường thích buộc gọn đơn giản."),
    ],
    "跟随|gēn suí": [
      usage("导游举着旗子走在前面，游客们跟随他穿过老街。", "Dǎoyóu jǔ zhe qízi zǒu zài qiánmiàn, yóukèmen gēnsuí tā chuānguò lǎojiē.", "Hướng dẫn viên cầm cờ đi trước, du khách theo ông băng qua phố cổ."),
      usage("孩子跟随父亲学会了修理自行车，后来还帮邻居修车。", "Háizi gēnsuí fùqīn xuéhuì le xiūlǐ zìxíngchē, hòulái hái bāng línjū xiū chē.", "Đứa trẻ theo cha học sửa xe đạp, sau này còn giúp hàng xóm sửa xe."),
    ],
    "寻觅|xúnmì": [
      usage("我们沿着山路寻觅水源，终于听见了溪水的声音。", "Wǒmen yánzhe shānlù xúnmì shuǐyuán, zhōngyú tīngjiàn le xīshuǐ de shēngyīn.", "Chúng tôi men theo đường núi tìm nguồn nước, cuối cùng nghe thấy tiếng suối."),
      usage("她在旧书店里寻觅多年以前读过的那本小说。", "Tā zài jiù shūdiàn lǐ xúnmì duōnián yǐqián dú guò de nà běn xiǎoshuō.", "Cô tìm cuốn tiểu thuyết từng đọc nhiều năm trước trong hiệu sách cũ."),
    ],
  },
  21: {
    "急剧|jí jù": [
      usage("连续几天高温，河里的水位急剧下降。", "Liánxù jǐ tiān gāowēn, hé lǐ de shuǐwèi jíjù xiàjiàng.", "Nắng nóng liên tục mấy ngày khiến mực nước sông giảm nhanh chóng."),
      usage("采用新设备后，工厂的能耗急剧减少。", "Cǎiyòng xīn shèbèi hòu, gōngchǎng de nénghào jíjù jiǎnshǎo.", "Sau khi dùng thiết bị mới, mức tiêu thụ năng lượng của nhà máy giảm mạnh."),
    ],
    "川流不息|chuān liú bù xī": [
      usage("下班时间，街上的车辆川流不息，公交车也挤满了人。", "Xiàbān shíjiān, jiē shàng de chēliàng chuānliú-bùxī, gōngjiāochē yě jǐ mǎn le rén.", "Giờ tan sở, xe cộ trên phố nối nhau không ngừng, xe buýt cũng chật kín người."),
      usage("游客川流不息地走进博物馆，入口处排起了长队。", "Yóukè chuānliú-bùxī de zǒu jìn bówùguǎn, rùkǒu chù pái qǐ le chángduì.", "Du khách liên tục đi vào bảo tàng, hàng dài xếp ở lối vào."),
    ],
    "登录|dēng lù": [
      usage("请先登录账户，再查看本月的消费记录。", "Qǐng xiān dēnglù zhànghù, zài chákàn běn yuè de xiāofèi jìlù.", "Vui lòng đăng nhập tài khoản trước rồi xem lịch sử chi tiêu tháng này."),
      usage("他登录网站后发现，预约时间已经被调整了。", "Tā dēnglù wǎngzhàn hòu fāxiàn, yùyuē shíjiān yǐjīng bèi tiáozhěng le.", "Sau khi đăng nhập trang web, anh phát hiện giờ hẹn đã được điều chỉnh."),
    ],
    "指令|zhǐlìng": [
      usage("机器人接到指令后立即停下，避免撞上行人。", "Jīqìrén jiēdào zhǐlìng hòu lìjí tíng xià, bìmiǎn zhuàng shàng xíngrén.", "Robot nhận chỉ thị rồi dừng ngay để tránh va vào người đi bộ."),
      usage("操作人员按照屏幕上的指令完成了设备检查。", "Cāozuò rényuán ànzhào píngmù shàng de zhǐlìng wánchéng le shèbèi jiǎnchá.", "Nhân viên vận hành làm theo chỉ dẫn trên màn hình để kiểm tra thiết bị."),
    ],
    "根深蒂固|gēn shēn dì gù": [
      usage("这种偏见在当地根深蒂固，需要长期沟通才能改变。", "Zhè zhǒng piānjiàn zài dāngdì gēnshēn-dìgù, xūyào chángqī gōutōng cái néng gǎibiàn.", "Định kiến này ăn sâu ở địa phương, cần trao đổi lâu dài mới thay đổi được."),
      usage("他认为节约用水的观念应该从小培养，才能根深蒂固。", "Tā rènwéi jiéyuē yòngshuǐ de guānniàn yīnggāi cóng xiǎo péiyǎng, cái néng gēnshēn-dìgù.", "Anh cho rằng ý thức tiết kiệm nước nên được rèn từ nhỏ thì mới ăn sâu bám rễ."),
    ],
    "不免|bùmiǎn": [
      usage("第一次独自出差，他心里不免有些紧张。", "Dì-yī cì dúzì chūchāi, tā xīnli bùmiǎn yǒuxiē jǐnzhāng.", "Lần đầu đi công tác một mình, anh không khỏi hơi căng thẳng."),
      usage("听到老朋友要搬走的消息，大家不免感到失落。", "Tīngdào lǎo péngyou yào bān zǒu de xiāoxi, dàjiā bùmiǎn gǎndào shīluò.", "Nghe tin bạn cũ sắp chuyển đi, mọi người không khỏi cảm thấy hụt hẫng."),
    ],
    "预言|yùyán": [
      usage("那位科学家预言，未来的交通工具会更加节能。", "Nà wèi kēxuéjiā yùyán, wèilái de jiāotōng gōngjù huì gèngjiā jiénéng.", "Nhà khoa học ấy dự đoán phương tiện giao thông tương lai sẽ tiết kiệm năng lượng hơn."),
      usage("古老的预言未必准确，研究历史还需要可靠的证据。", "Gǔlǎo de yùyán wèibì zhǔnquè, yánjiū lìshǐ hái xūyào kěkào de zhèngjù.", "Lời tiên đoán xưa chưa chắc chính xác; nghiên cứu lịch sử vẫn cần chứng cứ đáng tin."),
    ],
    "革命|gé mìng": [
      usage("蒸汽机的发明曾经推动了工业革命。", "Zhēngqìjī de fāmíng céngjīng tuīdòng le gōngyè gémìng.", "Phát minh động cơ hơi nước từng thúc đẩy cuộc cách mạng công nghiệp."),
      usage("这项技术带来革命性的变化，让远程诊断成为可能。", "Zhè xiàng jìshù dàilái gémìngxìng de biànhuà, ràng yuǎnchéng zhěnduàn chéngwéi kěnéng.", "Công nghệ này mang lại thay đổi mang tính cách mạng, giúp chẩn đoán từ xa thành hiện thực."),
    ],
    "改良|gǎi liáng": [
      usage("农民改良了灌溉方法，干旱季节也能稳定收成。", "Nóngmín gǎiliáng le guàngài fāngfǎ, gānhàn jìjié yě néng wěndìng shōuchéng.", "Nông dân cải tiến cách tưới tiêu nên mùa khô vẫn có thể thu hoạch ổn định."),
      usage("工程师打算改良这台机器，让它运行时噪音更小。", "Gōngchéngshī dǎsuàn gǎiliáng zhè tái jīqì, ràng tā yùnxíng shí zàoyīn gèng xiǎo.", "Kỹ sư định cải tiến chiếc máy này để khi chạy phát ra tiếng ồn nhỏ hơn."),
    ],
    "欣欣向荣|xīn xīn xiàng róng": [
      usage("春天一到，公园里的花草欣欣向荣，吸引了许多游客。", "Chūntiān yí dào, gōngyuán lǐ de huācǎo xīnxīn-xiàngróng, xīyǐn le xǔduō yóukè.", "Xuân vừa đến, hoa cỏ trong công viên phát triển tươi tốt, thu hút nhiều du khách."),
      usage("在大家的共同努力下，这个小镇的文化活动呈现出欣欣向荣的景象。", "Zài dàjiā de gòngtóng nǔlì xià, zhège xiǎozhèn de wénhuà huódòng chéngxiàn chū xīnxīn-xiàngróng de jǐngxiàng.", "Nhờ nỗ lực chung, hoạt động văn hóa của thị trấn nhỏ này trở nên ngày càng phát triển."),
    ],
    "仓库|cāng kù": [
      usage("新到的货物已经放进仓库，工作人员正在核对数量。", "Xīn dào de huòwù yǐjīng fàng jìn cāngkù, gōngzuò rényuán zhèngzài héduì shùliàng.", "Hàng mới đã được đưa vào kho, nhân viên đang đối chiếu số lượng."),
      usage("仓库必须保持干燥通风，以免纸箱受潮。", "Cāngkù bìxū bǎochí gānzào tōngfēng, yǐmiǎn zhǐxiāng shòucháo.", "Kho phải được giữ khô ráo, thông thoáng để tránh thùng giấy bị ẩm."),
    ],
    "储备|chǔ bèi": [
      usage("医院提前储备了药品和饮用水，以应对台风天气。", "Yīyuàn tíqián chǔbèi le yàopǐn hé yǐnyòngshuǐ, yǐ yìngduì táifēng tiānqì.", "Bệnh viện dự trữ thuốc và nước uống từ trước để ứng phó thời tiết bão."),
      usage("团队需要储备足够的资料，才能开始下一阶段的研究。", "Tuánduì xūyào chǔbèi zúgòu de zīliào, cái néng kāishǐ xià yí jiēduàn de yánjiū.", "Nhóm cần tích lũy đủ tài liệu mới có thể bắt đầu giai đoạn nghiên cứu tiếp theo."),
    ],
    "结算|jié suàn": [
      usage("顾客可以在柜台结算，也可以用手机完成付款。", "Gùkè kěyǐ zài guìtái jiésuàn, yě kěyǐ yòng shǒujī wánchéng fùkuǎn.", "Khách có thể thanh toán ở quầy hoặc trả tiền bằng điện thoại."),
      usage("月底财务部门会结算各个项目的费用。", "Yuèdǐ cáiwù bùmén huì jiésuàn gè ge xiàngmù de fèiyòng.", "Cuối tháng, bộ phận tài chính sẽ quyết toán chi phí của từng dự án."),
    ],
    "模式|móshì": [
      usage("这家公司改变了传统的销售模式，开始直接服务顾客。", "Zhè jiā gōngsī gǎibiàn le chuántǒng de xiāoshòu móshì, kāishǐ zhíjiē fúwù gùkè.", "Công ty này thay đổi mô hình bán hàng truyền thống và bắt đầu phục vụ khách trực tiếp."),
      usage("老师让学生分组讨论，尝试一种新的课堂学习模式。", "Lǎoshī ràng xuésheng fēnzǔ tǎolùn, chángshì yì zhǒng xīn de kètáng xuéxí móshì.", "Giáo viên cho học sinh thảo luận nhóm để thử một mô hình học tập mới trong lớp."),
    ],
    "把手|bǎ shǒu": [
      usage("门上的把手松了，维修人员很快就把它固定好了。", "Mén shàng de bǎshou sōng le, wéixiū rényuán hěn kuài jiù bǎ tā gùdìng hǎo le.", "Tay nắm cửa bị lỏng, nhân viên sửa chữa nhanh chóng cố định lại."),
      usage("拉开抽屉时请握住把手，不要用力拽边缘。", "Lākāi chōuti shí qǐng wòzhù bǎshou, bú yào yònglì zhuài biānyuán.", "Khi kéo ngăn kéo, hãy nắm tay cầm, đừng giật mạnh phần mép."),
    ],
    "装卸|zhuāngxiè": [
      usage("工人正在码头装卸货物，叉车来回运送集装箱。", "Gōngrén zhèngzài mǎtóu zhuāngxiè huòwù, chāchē láihuí yùnsòng jízhuāngxiāng.", "Công nhân đang bốc dỡ hàng ở bến cảng, xe nâng vận chuyển container qua lại."),
      usage("装卸易碎仪器时要轻拿轻放，并检查包装是否完整。", "Zhuāngxiè yìsuì yíqì shí yào qīng ná qīng fàng, bìng jiǎnchá bāozhuāng shìfǒu wánzhěng.", "Khi bốc dỡ thiết bị dễ vỡ phải nhẹ tay và kiểm tra bao bì còn nguyên vẹn không."),
    ],
    "屏幕|píngmù": [
      usage("手机屏幕上出现了提醒，通知用户更新应用程序。", "Shǒujī píngmù shàng chūxiàn le tíxǐng, tōngzhī yònghù gēngxīn yìngyòng chéngxù.", "Màn hình điện thoại hiện lời nhắc thông báo người dùng cập nhật ứng dụng."),
      usage("长时间盯着屏幕会让眼睛疲劳，最好每隔一会儿休息一下。", "Cháng shíjiān dīngzhe píngmù huì ràng yǎnjing píláo, zuìhǎo měi gé yíhuìr xiūxi yíxià.", "Nhìn màn hình lâu sẽ khiến mắt mỏi, tốt nhất thỉnh thoảng nên nghỉ."),
    ],
    "相应|xiāngyìng": [
      usage("申请人需要提交相应的证明材料，工作人员才能继续办理。", "Shēnqǐngrén xūyào tíjiāo xiāngyìng de zhèngmíng cáiliào, gōngzuò rényuán cái néng jìxù bànlǐ.", "Người nộp đơn cần gửi giấy tờ chứng minh tương ứng thì nhân viên mới tiếp tục xử lý."),
      usage("气温下降时，学校会采取相应措施保护户外活动的学生。", "Qìwēn xiàjiàng shí, xuéxiào huì cǎiqǔ xiāngyìng cuòshī bǎohù hùwài huódòng de xuésheng.", "Khi nhiệt độ giảm, trường sẽ áp dụng biện pháp phù hợp để bảo vệ học sinh hoạt động ngoài trời."),
    ],
    "仪器|yíqì": [
      usage("实验开始前，研究员先校准仪器，确保测量结果准确。", "Shíyàn kāishǐ qián, yánjiūyuán xiān jiàozhǔn yíqì, quèbǎo cèliáng jiéguǒ zhǔnquè.", "Trước khi thí nghiệm, nhà nghiên cứu hiệu chuẩn thiết bị để bảo đảm kết quả đo chính xác."),
      usage("这台仪器能够检测空气中的细小颗粒。", "Zhè tái yíqì nénggòu jiǎncè kōngqì zhōng de xìxiǎo kēlì.", "Thiết bị này có thể phát hiện các hạt nhỏ trong không khí."),
    ],
    "以免|yǐmiǎn": [
      usage("出门前记得关好窗户，以免下雨时房间进水。", "Chūmén qián jìde guān hǎo chuānghu, yǐmiǎn xiàyǔ shí fángjiān jìn shuǐ.", "Trước khi ra ngoài nhớ đóng cửa sổ để tránh nước mưa tràn vào phòng."),
      usage("请把文件备份到云端，以免电脑故障时资料丢失。", "Qǐng bǎ wénjiàn bèifèn dào yúnduān, yǐmiǎn diànnǎo gùzhàng shí zīliào diūshī.", "Hãy sao lưu tài liệu lên đám mây để tránh mất dữ liệu khi máy tính hỏng."),
    ],
    "嫌|xián": [
      usage("她不嫌路远，每周都去山里的学校做志愿者。", "Tā bù xián lù yuǎn, měi zhōu dōu qù shān lǐ de xuéxiào zuò zhìyuànzhě.", "Cô không ngại đường xa, tuần nào cũng đến trường trên núi làm tình nguyện."),
      usage("如果你嫌这件外套太厚，可以换一件轻便的。", "Rúguǒ nǐ xián zhè jiàn wàitào tài hòu, kěyǐ huàn yí jiàn qīngbiàn de.", "Nếu bạn thấy chiếc áo khoác này quá dày thì có thể đổi chiếc nhẹ hơn."),
    ],
    "腥|xīng": [
      usage("鱼肉有些腥，做菜前可以用姜片和料酒腌一会儿。", "Yúròu yǒuxiē xīng, zuò cài qián kěyǐ yòng jiāngpiàn hé liàojiǔ yān yíhuìr.", "Thịt cá hơi tanh, trước khi nấu có thể ướp một lúc với gừng và rượu nấu ăn."),
      usage("厨房里还有一股腥味，记得把砧板和刀具洗干净。", "Chúfáng lǐ hái yǒu yì gǔ xīngwèi, jìde bǎ zhēnbǎn hé dāojù xǐ gānjìng.", "Trong bếp vẫn còn mùi tanh, nhớ rửa sạch thớt và dao."),
    ],
    "清理|qīnglǐ": [
      usage("暴雨过后，居民一起清理街道上的树枝和泥沙。", "Bàoyǔ guò hòu, jūmín yìqǐ qīnglǐ jiēdào shàng de shùzhī hé níshā.", "Sau mưa lớn, cư dân cùng dọn cành cây và bùn cát trên phố."),
      usage("请定期清理电脑里的旧文件，给新资料留出空间。", "Qǐng dìngqī qīnglǐ diànnǎo lǐ de jiù wénjiàn, gěi xīn zīliào liú chū kōngjiān.", "Hãy dọn các tệp cũ trong máy tính định kỳ để dành chỗ cho tài liệu mới."),
    ],
  },
};
