import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

// App-authored examples for lesson 20–21 targets, grounded in the scanned book glossary.
export const standardHskCourseLevel5Lessons20to23Examples: Record<string, VocabularyExample[]> = {
  "出版|chū bǎn": [
    usage("这家出版社计划年底出版她的第一本小说。", "Zhè jiā chūbǎnshè jìhuà niándǐ chūbǎn tā de dì-yī běn xiǎoshuō.", "Nhà xuất bản này dự định phát hành cuốn tiểu thuyết đầu tay của cô vào cuối năm."),
    usage("作者修改了三次稿子，书终于顺利出版了。", "Zuòzhě xiūgǎi le sān cì gǎozi, shū zhōngyú shùnlì chūbǎn le.", "Tác giả sửa bản thảo ba lần, cuối cùng cuốn sách cũng được xuất bản thuận lợi."),
  ],
  "年代|nián dài": [
    usage("这座老电影院建于二十世纪三十年代。", "Zhè zuò lǎo diànyǐngyuàn jiàn yú èrshí shìjì sānshí niándài.", "Rạp chiếu phim cũ này được xây vào thập niên 1930."),
    usage("奶奶常讲她在乡下读书的那个年代，生活虽然清苦，大家却很亲近。", "Nǎinai cháng jiǎng tā zài xiāngxià dúshū de nà ge niándài, shēnghuó suīrán qīngkǔ, dàjiā què hěn qīnjìn.", "Bà thường kể về thời mình đi học ở nông thôn: cuộc sống tuy nghèo khó nhưng mọi người rất gần gũi."),
  ],
  "单调|dān diào": [
    usage("每天只吃面包和鸡蛋，时间久了难免觉得单调。", "Měitiān zhǐ chī miànbāo hé jīdàn, shíjiān jiǔ le nánmiǎn juéde dāndiào.", "Ngày nào cũng chỉ ăn bánh mì với trứng, lâu dần khó tránh thấy đơn điệu."),
    usage("这段音乐节奏单调，听了几分钟我就走神了。", "Zhè duàn yīnyuè jiézòu dāndiào, tīng le jǐ fēnzhōng wǒ jiù zǒushén le.", "Đoạn nhạc có nhịp điệu đơn điệu, tôi nghe vài phút đã mất tập trung."),
  ],
  "动画片|dòng huà piàn": [
    usage("孩子做完作业后看了半小时动画片。", "Háizi zuò wán zuòyè hòu kàn le bàn ge xiǎoshí dònghuàpiàn.", "Làm bài xong, đứa trẻ xem phim hoạt hình nửa tiếng."),
    usage("这部动画片用有趣的故事介绍了海洋动物。", "Zhè bù dònghuàpiàn yòng yǒuqù de gùshi jièshào le hǎiyáng dòngwù.", "Bộ phim hoạt hình này giới thiệu động vật biển qua một câu chuyện thú vị."),
  ],
  "娱乐|yú lè": [
    usage("周末的音乐会既是娱乐活动，也能让大家了解本地乐队。", "Zhōumò de yīnyuèhuì jì shì yúlè huódòng, yě néng ràng dàjiā liǎojiě běndì yuèduì.", "Buổi hòa nhạc cuối tuần vừa là hoạt động giải trí vừa giúp mọi người biết các ban nhạc địa phương."),
    usage("她下班后喜欢听播客娱乐自己，不太看电视。", "Tā xiàbān hòu xǐhuan tīng bōkè yúlè zìjǐ, bú tài kàn diànshì.", "Tan làm cô thích nghe podcast để giải trí, ít xem truyền hình."),
  ],
  "无数|wú shù": [
    usage("海边的沙滩上有无数细小的贝壳。", "Hǎibiān de shātān shàng yǒu wúshù xìxiǎo de bèiké.", "Trên bãi biển có vô số vỏ sò nhỏ."),
    usage("这位医生救过无数病人，大家都很尊敬他。", "Zhè wèi yīshēng jiù guo wúshù bìngrén, dàjiā dōu hěn zūnjìng tā.", "Vị bác sĩ này từng cứu vô số bệnh nhân nên mọi người rất kính trọng ông."),
  ],
  "从事|cóng shì": [
    usage("毕业以后，她打算从事儿童教育工作。", "Bìyè yǐhòu, tā dǎsuàn cóngshì értóng jiàoyù gōngzuò.", "Sau khi tốt nghiệp, cô dự định làm trong lĩnh vực giáo dục trẻ em."),
    usage("他从事新闻编辑多年，对校对稿件很有经验。", "Tā cóngshì xīnwén biānjí duō nián, duì jiàoduì gǎojiàn hěn yǒu jīngyàn.", "Anh làm biên tập tin tức nhiều năm nên có kinh nghiệm hiệu đính bản thảo."),
  ],
  "毫无|háo wú": [
    usage("他对这次意外毫无准备，只能临时找人帮忙。", "Tā duì zhè cì yìwài háo wú zhǔnbèi, zhǐ néng línshí zhǎo rén bāngmáng.", "Anh hoàn toàn không chuẩn bị cho sự cố này, đành tìm người giúp gấp."),
    usage("证据摆在眼前，她的解释已经毫无说服力。", "Zhèngjù bǎi zài yǎnqián, tā de jiěshì yǐjīng háo wú shuōfúlì.", "Bằng chứng đã rõ trước mắt, lời giải thích của cô không còn chút sức thuyết phục nào."),
  ],
  "疑问|yí wèn": [
    usage("如果对报名条件有疑问，可以直接打电话咨询。", "Rúguǒ duì bàomíng tiáojiàn yǒu yíwèn, kěyǐ zhíjiē dǎ diànhuà zīxún.", "Nếu có thắc mắc về điều kiện đăng ký, bạn có thể gọi điện hỏi trực tiếp."),
    usage("听了他的解释，大家心里的疑问终于消除了。", "Tīng le tā de jiěshì, dàjiā xīnli de yíwèn zhōngyú xiāochú le.", "Nghe anh giải thích xong, thắc mắc trong lòng mọi người cuối cùng cũng được giải đáp."),
  ],
  "粗糙|cū cāo": [
    usage("这块木板表面很粗糙，做家具前还得打磨。", "Zhè kuài mùbǎn biǎomiàn hěn cūcāo, zuò jiājù qián hái děi dǎmó.", "Bề mặt tấm ván này rất thô ráp, trước khi làm đồ đạc còn phải mài."),
    usage("他第一次做模型，边缘处理得有些粗糙。", "Tā dì-yī cì zuò móxíng, biānyuán chǔlǐ de yǒuxiē cūcāo.", "Lần đầu làm mô hình, anh xử lý các mép còn hơi thô."),
  ],
  "木头|mù tóu": [
    usage("院子里的木头被雨淋湿了，最好先搬进屋。", "Yuànzi lǐ de mùtou bèi yǔ lín shī le, zuìhǎo xiān bān jìn wū.", "Gỗ trong sân bị mưa làm ướt, tốt nhất chuyển vào nhà trước."),
    usage("爷爷用一块木头雕出了一只小鸟。", "Yéye yòng yí kuài mùtou diāo chū le yì zhī xiǎoniǎo.", "Ông dùng một khúc gỗ chạm khắc thành chú chim nhỏ."),
  ],
  "题材|tícái": [
    usage("这部电影以普通工人的生活为题材，拍得很真实。", "Zhè bù diànyǐng yǐ pǔtōng gōngrén de shēnghuó wéi tícái, pāi de hěn zhēnshí.", "Bộ phim lấy đời sống công nhân bình thường làm đề tài và được quay rất chân thực."),
    usage("画家常从家乡的山水中寻找创作题材。", "Huàjiā cháng cóng jiāxiāng de shānshuǐ zhōng xúnzhǎo chuàngzuò tícái.", "Họa sĩ thường tìm đề tài sáng tác từ núi sông quê nhà."),
  ],
  "搭|dā": [
    usage("下雨前，工人们赶紧在菜地上搭了一个棚子。", "Xiàyǔ qián, gōngrénmen gǎnjǐn zài càidì shàng dā le yí ge péngzi.", "Trước khi mưa, công nhân vội dựng một mái che trên luống rau."),
    usage("我每天搭地铁去上班，路上大约需要四十分钟。", "Wǒ měitiān dā dìtiě qù shàngbān, lùshang dàyuē xūyào sìshí fēnzhōng.", "Ngày nào tôi cũng đi tàu điện ngầm đến chỗ làm, mất khoảng bốn mươi phút."),
  ],
  "整齐|zhěng qí": [
    usage("请把椅子排整齐，给后面的观众留出通道。", "Qǐng bǎ yǐzi pái zhěngqí, gěi hòumiàn de guānzhòng liú chū tōngdào.", "Hãy xếp ghế ngay ngắn để chừa lối đi cho khán giả phía sau."),
    usage("她把书按大小放得整整齐齐，找起来很方便。", "Tā bǎ shū àn dàxiǎo fàng de zhěngzhěngqíqí, zhǎo qǐlai hěn fāngbiàn.", "Cô xếp sách theo kích cỡ rất ngăn nắp nên tìm rất tiện."),
  ],
  "年纪|nián jì": [
    usage("他年纪不大，却已经能独立照顾弟弟了。", "Tā niánjì bú dà, què yǐjīng néng dúlì zhàogù dìdi le.", "Anh ấy còn trẻ nhưng đã có thể tự chăm sóc em trai."),
    usage("祖母年纪大了，出门时我们总陪她慢慢走。", "Zǔmǔ niánjì dà le, chūmén shí wǒmen zǒng péi tā mànmàn zǒu.", "Bà đã lớn tuổi, mỗi khi ra ngoài chúng tôi đều đi chậm cùng bà."),
  ],
  "身材|shēn cái": [
    usage("这件外套按他的身材改过，肩膀和袖子都很合适。", "Zhè jiàn wàitào àn tā de shēncái gǎi guo, jiānbǎng hé xiùzi dōu hěn héshì.", "Chiếc áo khoác này được sửa theo vóc dáng anh, vai và tay áo đều vừa."),
    usage("游泳让她保持了匀称的身材，也改善了睡眠。", "Yóuyǒng ràng tā bǎochí le yúnchèn de shēncái, yě gǎishàn le shuìmián.", "Bơi lội giúp cô giữ vóc dáng cân đối và cải thiện giấc ngủ."),
  ],
  "成人|chéng rén": [
    usage("儿童票适用于十二岁以下的孩子，成人需要买全票。", "Értóng piào shìyòng yú shí'èr suì yǐxià de háizi, chéngrén xūyào mǎi quánpiào.", "Vé trẻ em dành cho trẻ dưới mười hai tuổi; người lớn cần mua vé đầy đủ."),
    usage("他成年后才明白，照顾家人也是成人的责任。", "Tā chéngnián hòu cái míngbai, zhàogù jiārén yě shì chéngrén de zérèn.", "Sau khi trưởng thành, anh mới hiểu chăm sóc gia đình cũng là trách nhiệm của người lớn."),
  ],
  "册|cè": [
    usage("图书馆新买了三十册儿童读物，周末就能借阅。", "Túshūguǎn xīn mǎi le sānshí cè értóng dúwù, zhōumò jiù néng jièyuè.", "Thư viện mới mua ba mươi quyển sách thiếu nhi, cuối tuần có thể mượn."),
    usage("这套漫画一共六册，我已经读完了前两册。", "Zhè tào mànhuà yígòng liù cè, wǒ yǐjīng dú wán le qián liǎng cè.", "Bộ truyện tranh này có tổng cộng sáu tập, tôi đã đọc xong hai tập đầu."),
  ],
  "假如|jiǎ rú": [
    usage("假如明天继续下雨，运动会就改到下周举行。", "Jiǎrú míngtiān jìxù xiàyǔ, yùndònghuì jiù gǎi dào xià zhōu jǔxíng.", "Nếu ngày mai vẫn mưa, hội thao sẽ dời sang tuần sau."),
    usage("假如你有时间，能不能帮我把这几本书送到办公室？", "Jiǎrú nǐ yǒu shíjiān, néng bu néng bāng wǒ bǎ zhè jǐ běn shū sòng dào bàngōngshì?", "Nếu bạn có thời gian, có thể giúp tôi mang mấy cuốn sách này đến văn phòng không?"),
  ],
  "登记|dēng jì": [
    usage("到达营地后，请先登记姓名和紧急联系人的电话。", "Dàodá yíngdì hòu, qǐng xiān dēngjì xìngmíng hé jǐnjí liánxìrén de diànhuà.", "Đến khu cắm trại, vui lòng đăng ký tên và số điện thoại liên hệ khẩn cấp trước."),
    usage("前台登记了每位来访者的姓名，方便大楼管理。", "Qiántái dēngjì le měi wèi láifǎngzhě de xìngmíng, fāngbiàn dàlóu guǎnlǐ.", "Quầy lễ tân ghi danh từng khách đến thăm để tiện quản lý tòa nhà."),
  ],
  "记录|jì lù": [
    usage("护士把病人的体温和服药时间记录在表格里。", "Hùshi bǎ bìngrén de tǐwēn hé fúyào shíjiān jìlù zài biǎogé lǐ.", "Y tá ghi nhiệt độ và giờ uống thuốc của bệnh nhân vào biểu mẫu."),
    usage("这本日记记录了她在国外求学的几年生活。", "Zhè běn rìjì jìlù le tā zài guówài qiúxué de jǐ nián shēnghuó.", "Cuốn nhật ký ghi lại mấy năm cô du học ở nước ngoài."),
  ],
  "手续|shǒu xù": [
    usage("搬进新宿舍以前，学生要先办好入住手续。", "Bānjìn xīn sùshè yǐqián, xuésheng yào xiān bàn hǎo rùzhù shǒuxù.", "Trước khi chuyển vào ký túc xá mới, sinh viên cần làm xong thủ tục nhận phòng."),
    usage("手续虽然多，工作人员还是一步一步耐心地解释清楚了。", "Shǒuxù suīrán duō, gōngzuò rényuán háishi yí bù yí bù nàixīn de jiěshì qīngchu le.", "Thủ tục tuy nhiều nhưng nhân viên vẫn kiên nhẫn giải thích rõ từng bước."),
  ],
  "办理|bàn lǐ": [
    usage("她去银行办理了银行卡挂失，避免账户里的钱被冒领。", "Tā qù yínháng bànlǐ le yínhángkǎ guàshī, bìmiǎn zhànghù lǐ de qián bèi màolǐng.", "Cô đến ngân hàng làm thủ tục báo mất thẻ để tránh tiền trong tài khoản bị lấy."),
    usage("护照快到期了，我得预约时间办理换证。", "Hùzhào kuài dào qī le, wǒ děi yùyuē shíjiān bànlǐ huànzhèng.", "Hộ chiếu sắp hết hạn, tôi phải hẹn lịch làm thủ tục đổi."),
  ],
  "凭|píng": [
    usage("游客凭学生证可以半价购买门票。", "Yóukè píng xuéshēngzhèng kěyǐ bànjià gòumǎi ménpiào.", "Du khách có thể mua vé nửa giá khi xuất trình thẻ sinh viên."),
    usage("她凭自己的努力考进了理想的大学。", "Tā píng zìjǐ de nǔlì kǎo jìn le lǐxiǎng de dàxué.", "Cô ấy dựa vào nỗ lực của mình để thi đỗ vào trường đại học mơ ước."),
  ],
  "涨|zhàng": [
    usage("最近房租涨了不少，几个年轻人只好合租一套公寓。", "Zuìjìn fángzū zhǎng le bù shǎo, jǐ ge niánqīngrén zhǐhǎo hézū yí tào gōngyù.", "Gần đây tiền thuê nhà tăng nhiều, mấy người trẻ đành thuê chung một căn hộ."),
    usage("河水一夜之间涨到桥面附近，村民赶紧转移了货物。", "Héshuǐ yí yè zhījiān zhǎng dào qiáomiàn fùjìn, cūnmín gǎnjǐn zhuǎnyí le huòwù.", "Nước sông dâng gần mặt cầu chỉ sau một đêm, dân làng vội chuyển hàng hóa đi."),
  ],
  "收藏|shōucáng": [
    usage("爷爷收藏了许多旧邮票，每一张都有一段故事。", "Yéye shōucáng le xǔduō jiù yóupiào, měi yì zhāng dōu yǒu yí duàn gùshi.", "Ông sưu tầm nhiều tem cũ, mỗi con tem đều có một câu chuyện."),
    usage("我把朋友送的明信片收藏在木盒里，偶尔拿出来看看。", "Wǒ bǎ péngyou sòng de míngxìnpiàn shōucáng zài mùhé lǐ, ǒu'ěr ná chūlai kànkan.", "Tôi cất giữ những tấm bưu thiếp bạn tặng trong hộp gỗ, thỉnh thoảng lấy ra xem."),
  ],
  "连环画|liánhuánhuà": [
    usage("爷爷小时候常借连环画看，放学后还会和同学交换。", "Yéye xiǎoshíhou cháng jiè liánhuánhuà kàn, fàngxué hòu hái huì hé tóngxué jiāohuàn.", "Hồi nhỏ ông thường mượn truyện tranh liên hoàn đọc và đổi với bạn sau giờ học."),
    usage("这本连环画用图画讲故事，低年级孩子也能看懂。", "Zhè běn liánhuánhuà yòng túhuà jiǎng gùshi, dī niánjí háizi yě néng kàndǒng.", "Cuốn truyện tranh liên hoàn này kể chuyện bằng hình, trẻ lớp nhỏ cũng hiểu được."),
  ],
  "棚子|péngzi": [
    usage("农民在菜地旁搭了个棚子，放工具也能挡雨。", "Nóngmín zài càidì páng dā le ge péngzi, fàng gōngjù yě néng dǎng yǔ.", "Người nông dân dựng cái chòi cạnh vườn rau để cất dụng cụ và che mưa."),
    usage("集市的棚子拆掉以后，街道一下子显得宽敞了。", "Jíshì de péngzi chāi diào yǐhòu, jiēdào yíxiàzi xiǎnde kuānchang le.", "Sau khi tháo dỡ mái sạp ở chợ, con phố bỗng trông rộng rãi hơn."),
  ],
  "砖头|zhuāntóu": [
    usage("工人把砖头一块块码齐，准备砌院墙。", "Gōngrén bǎ zhuāntóu yí kuài kuài mǎ qí, zhǔnbèi qì yuànqiáng.", "Công nhân xếp gạch từng viên cho ngay ngắn, chuẩn bị xây tường sân."),
    usage("墙角掉下来一块砖头，管理员马上拉起了警戒线。", "Qiángjiǎo diào xiàlai yí kuài zhuāntóu, guǎnlǐyuán mǎshàng lā qǐ le jǐngjièxiàn.", "Một viên gạch rơi khỏi góc tường, người quản lý lập tức căng dây cảnh báo."),
  ],
  "博物馆|bó wù guǎn": [
    usage("博物馆周一闭馆，我们改在星期二去看陶器展。", "Bówùguǎn zhōuyī bìguǎn, wǒmen gǎi zài xīngqī'èr qù kàn táoqì zhǎn.", "Bảo tàng đóng cửa thứ Hai nên chúng tôi đổi sang thứ Ba đi xem triển lãm đồ gốm."),
    usage("这座博物馆保存着当地居民捐赠的老照片。", "Zhè zuò bówùguǎn bǎocún zhe dāngdì jūmín juānzèng de lǎo zhàopiàn.", "Bảo tàng này lưu giữ những bức ảnh cũ do cư dân địa phương hiến tặng."),
  ],
  "醋|cù": [
    usage("凉拌黄瓜时加一点儿醋，吃起来更清爽。", "Liángbàn huángguā shí jiā yìdiǎnr cù, chī qǐlai gèng qīngshuǎng.", "Khi trộn dưa chuột, thêm chút giấm sẽ ăn thanh mát hơn."),
    usage("他不小心把醋倒进了汤里，只好重新调味。", "Tā bù xiǎoxīn bǎ cù dào jìn le tāng lǐ, zhǐhǎo chóngxīn tiáowèi.", "Anh vô ý đổ giấm vào canh nên đành nêm lại từ đầu."),
  ],
  "会计|kuàijì": [
    usage("会计正在核对发票和账本，月底前要完成报表。", "Kuàijì zhèngzài héduì fāpiào hé zhàngběn, yuèdǐ qián yào wánchéng bàobiǎo.", "Kế toán đang đối chiếu hóa đơn và sổ sách, cần hoàn thành báo cáo trước cuối tháng."),
    usage("她在公司做会计，负责记录每天的收入和支出。", "Tā zài gōngsī zuò kuàijì, fùzé jìlù měitiān de shōurù hé zhīchū.", "Cô làm kế toán ở công ty, phụ trách ghi chép thu chi hằng ngày."),
  ],
  "拼音|pīn yīn": [
    usage("老师让我们先写拼音，再把生词抄到本子上。", "Lǎoshī ràng wǒmen xiān xiě pīnyīn, zài bǎ shēngcí chāo dào běnzi shàng.", "Giáo viên bảo chúng tôi viết phiên âm trước rồi chép từ mới vào vở."),
    usage("这个名字的拼音容易读错，最好听一遍录音。", "Zhège míngzi de pīnyīn róngyì dú cuò, zuìhǎo tīng yí biàn lùyīn.", "Phiên âm tên này dễ đọc sai, tốt nhất hãy nghe bản ghi âm một lần."),
  ],
  "蛇|shé": [
    usage("护林员在小路旁发现一条蛇，提醒游客不要靠近。", "Hùlínyuán zài xiǎolù páng fāxiàn yì tiáo shé, tíxǐng yóukè bú yào kàojìn.", "Kiểm lâm phát hiện một con rắn cạnh lối nhỏ và nhắc du khách đừng lại gần."),
    usage("这条蛇躲在石头下面，太阳出来后才慢慢爬走。", "Zhè tiáo shé duǒ zài shítou xiàmiàn, tàiyáng chūlai hòu cái mànmàn pá zǒu.", "Con rắn này trốn dưới tảng đá, mãi khi mặt trời lên mới từ từ bò đi."),
  ],
  "一旦|yí dàn": [
    usage("一旦发现机器发出异响，就要马上按下停止键。", "Yídàn fāxiàn jīqì fāchū yìxiǎng, jiù yào mǎshàng àn xià tíngzhǐ jiàn.", "Một khi phát hiện máy phát ra tiếng lạ, phải lập tức bấm nút dừng."),
    usage("一旦错过最后一班车，我们就得在车站等到天亮。", "Yídàn cuòguò zuìhòu yì bān chē, wǒmen jiù děi zài chēzhàn děng dào tiānliàng.", "Một khi lỡ chuyến xe cuối, chúng tôi sẽ phải đợi ở bến đến sáng."),
  ],
  "优惠|yōu huì": [
    usage("凭会员卡买这本书可以享受九折优惠。", "Píng huìyuánkǎ mǎi zhè běn shū kěyǐ xiǎngshòu jiǔ zhé yōuhuì.", "Dùng thẻ thành viên mua cuốn sách này sẽ được giảm mười phần trăm."),
    usage("淡季入住有优惠，旅馆还免费提供早餐。", "Dànjì rùzhù yǒu yōuhuì, lǚguǎn hái miǎnfèi tígōng zǎocān.", "Ở khách sạn vào mùa thấp điểm được ưu đãi, nhà nghỉ còn phục vụ bữa sáng miễn phí."),
  ],
  "总理|zǒng lǐ": [
    usage("总理在记者会上回答了有关教育改革的问题。", "Zǒnglǐ zài jìzhěhuì shàng huídá le yǒuguān jiàoyù gǎigé de wèntí.", "Thủ tướng trả lời câu hỏi về cải cách giáo dục tại buổi họp báo."),
    usage("访问结束后，总理与当地学生进行了简短交谈。", "Fǎngwèn jiéshù hòu, zǒnglǐ yǔ dāngdì xuésheng jìnxíng le jiǎnduǎn jiāotán.", "Sau chuyến thăm, thủ tướng trò chuyện ngắn với học sinh địa phương."),
  ],
  "逻辑|luó jí": [
    usage("他的推理很有逻辑，先列出证据，再解释结论。", "Tā de tuīlǐ hěn yǒu luójí, xiān liè chū zhèngjù, zài jiěshì jiélùn.", "Lập luận của anh có logic: trước tiên nêu bằng chứng rồi giải thích kết luận."),
    usage("故事的逻辑不太连贯，编辑建议作者调整几个情节。", "Gùshi de luójí bú tài liánguàn, biānjí jiànyì zuòzhě tiáozhěng jǐ ge qíngjié.", "Logic của câu chuyện chưa mạch lạc, biên tập viên đề nghị tác giả chỉnh vài tình tiết."),
  ],
  "硬|yìng": [
    usage("这块面包放了两天，已经变硬了，最好拿去烤一下。", "Zhè kuài miànbāo fàng le liǎng tiān, yǐjīng biàn yìng le, zuìhǎo ná qù kǎo yíxià.", "Ổ bánh mì này để hai ngày đã cứng, tốt nhất đem nướng lại."),
    usage("他态度很硬，不肯接受没有根据的指责。", "Tā tàidu hěn yìng, bù kěn jiēshòu méiyǒu gēnjù de zhǐzé.", "Thái độ anh rất cứng rắn, không chịu nhận lời buộc tội vô căn cứ."),
  ],
  "偶然|ǒu rán": [
    usage("我在旧书店偶然发现一本小时候读过的漫画。", "Wǒ zài jiù shūdiàn ǒurán fāxiàn yì běn xiǎoshíhou dú guo de mànhuà.", "Tôi tình cờ tìm thấy ở hiệu sách cũ một cuốn truyện tranh từng đọc hồi nhỏ."),
    usage("这次相遇并非偶然，他们早就约好在车站见面。", "Zhè cì xiāngyù bìng fēi ǒurán, tāmen zǎo jiù yuē hǎo zài chēzhàn jiànmiàn.", "Cuộc gặp này không phải tình cờ; họ đã hẹn nhau ở nhà ga từ trước."),
  ],
  "演变|yǎnbiàn": [
    usage("这个词的意思经过几百年逐渐演变，和古代用法不同了。", "Zhège cí de yìsi jīngguò jǐ bǎi nián zhújiàn yǎnbiàn, hé gǔdài yòngfǎ bù tóng le.", "Nghĩa của từ này dần biến đổi qua hàng trăm năm và khác cách dùng thời xưa."),
    usage("小村庄演变成一座现代城市，交通也方便了许多。", "Xiǎo cūnzhuāng yǎnbiàn chéng yí zuò xiàndài chéngshì, jiāotōng yě fāngbiàn le xǔduō.", "Ngôi làng nhỏ phát triển thành một thành phố hiện đại, giao thông cũng tiện hơn nhiều."),
  ],
  "遗憾|yí hàn": [
    usage("因为航班延误，他没能赶上朋友的婚礼，心里很遗憾。", "Yīnwèi hángbān yánwù, tā méi néng gǎn shàng péngyou de hūnlǐ, xīnli hěn yíhàn.", "Vì chuyến bay trễ, anh không kịp dự đám cưới bạn nên rất tiếc nuối."),
    usage("最遗憾的是，老照片上的日期已经看不清了。", "Zuì yíhàn de shì, lǎo zhàopiàn shàng de rìqī yǐjīng kàn bu qīng le.", "Điều đáng tiếc nhất là ngày tháng trên bức ảnh cũ đã không còn đọc rõ."),
  ],
  "心脏|xīnzàng": [
    usage("医生建议他定期检查心脏，尤其要注意血压变化。", "Yīshēng jiànyì tā dìngqī jiǎnchá xīnzàng, yóuqí yào zhùyì xuèyā biànhuà.", "Bác sĩ khuyên anh kiểm tra tim định kỳ, đặc biệt chú ý thay đổi huyết áp."),
    usage("跑步前先热身，能减轻心脏突然加快跳动的负担。", "Pǎobù qián xiān rèshēn, néng jiǎnqīng xīnzàng tūrán jiākuài tiàodòng de fùdān.", "Khởi động trước khi chạy giúp giảm gánh nặng cho tim khi nhịp đập tăng đột ngột."),
  ],
  "思考|sī kǎo": [
    usage("遇到难题时先独立思考，再和同学交换解法。", "Yùdào nántí shí xiān dúlì sīkǎo, zài hé tóngxué jiāohuàn jiěfǎ.", "Khi gặp bài khó, hãy tự suy nghĩ trước rồi trao đổi cách giải với bạn."),
    usage("这本书引导读者思考科技发展带来的责任。", "Zhè běn shū yǐndǎo dúzhě sīkǎo kējì fāzhǎn dàilái de zérèn.", "Cuốn sách gợi người đọc suy ngẫm về trách nhiệm do sự phát triển công nghệ mang lại."),
  ],
  "抓紧|zhuā jǐn": [
    usage("雨还没下下来，我们得抓紧时间把衣服收进屋。", "Yǔ hái méi xià xiàlai, wǒmen děi zhuājǐn shíjiān bǎ yīfu shōu jìn wū.", "Mưa chưa đổ xuống, chúng ta phải tranh thủ thu quần áo vào nhà."),
    usage("他抓紧扶手，慢慢走下结冰的台阶。", "Tā zhuājǐn fúshǒu, mànmàn zǒu xià jiébīng de táijiē.", "Anh nắm chặt tay vịn, từ từ bước xuống bậc thềm đóng băng."),
  ],
  "经典|jīng diǎn": [
    usage("这部经典电影每年都会重映，仍然吸引许多年轻观众。", "Zhè bù jīngdiǎn diànyǐng měinián dōu huì chóngyìng, réngrán xīyǐn xǔduō niánqīng guānzhòng.", "Bộ phim kinh điển này được chiếu lại hằng năm và vẫn thu hút nhiều khán giả trẻ."),
    usage("老师选了几篇经典作品，让我们比较不同作家的写法。", "Lǎoshī xuǎn le jǐ piān jīngdiǎn zuòpǐn, ràng wǒmen bǐjiào bù tóng zuòjiā de xiěfǎ.", "Giáo viên chọn vài tác phẩm kinh điển để chúng tôi so sánh lối viết của các tác giả."),
  ],
  "库|kù": [
    usage("仓库里堆着过冬的粮食，管理员每天检查门锁。", "Cāngkù lǐ duīzhe guòdōng de liángshi, guǎnlǐyuán měitiān jiǎnchá ménsuǒ.", "Trong kho chất lương thực dự trữ mùa đông, người quản lý kiểm tra khóa cửa mỗi ngày."),
    usage("资料库按年份分类，研究人员很快找到了旧报纸。", "Zīliàokù àn niánfèn fēnlèi, yánjiū rényuán hěn kuài zhǎodào le jiù bàozhǐ.", "Kho tư liệu được phân loại theo năm nên các nhà nghiên cứu nhanh chóng tìm thấy báo cũ."),
  ],
  "输入|shū rù": [
    usage("请把验证码输入页面上的方框，再点击确认。", "Qǐng bǎ yànzhèngmǎ shūrù yèmiàn shàng de fāngkuàng, zài diǎnjī quèrèn.", "Hãy nhập mã xác nhận vào ô trên trang rồi nhấn xác nhận."),
    usage("护士把测量结果输入电脑，医生马上就能查看。", "Hùshi bǎ cèliáng jiéguǒ shūrù diànnǎo, yīshēng mǎshàng jiù néng chákàn.", "Y tá nhập kết quả đo vào máy tính để bác sĩ xem ngay."),
  ],
  "元旦|yuán dàn": [
    usage("元旦那天，博物馆免费开放，门口排了很长的队。", "Yuándàn nà tiān, bówùguǎn miǎnfèi kāifàng, ménkǒu pái le hěn cháng de duì.", "Ngày đầu năm mới, bảo tàng mở cửa miễn phí và trước cửa xếp hàng dài."),
    usage("我们打算元旦去郊外走走，避开市中心的拥挤人群。", "Wǒmen dǎsuàn Yuándàn qù jiāowài zǒuzou, bìkāi shì zhōngxīn de yōngjǐ rénqún.", "Chúng tôi định đi dạo ngoại ô vào Tết Dương lịch để tránh đám đông trung tâm."),
  ],
  "疾病|jí bìng": [
    usage("早期发现疾病并及时治疗，康复的机会会更大。", "Zǎoqī fāxiàn jíbìng bìng jíshí zhìliáo, kāngfù de jīhuì huì gèng dà.", "Phát hiện bệnh sớm và điều trị kịp thời sẽ tăng cơ hội hồi phục."),
    usage("这种疾病会影响呼吸，患者需要按医嘱定期复诊。", "Zhè zhǒng jíbìng huì yǐngxiǎng hūxī, huànzhě xūyào àn yīzhǔ dìngqī fùzhěn.", "Căn bệnh này ảnh hưởng đến hô hấp, bệnh nhân cần tái khám định kỳ theo chỉ dẫn."),
  ],
  "创办|chuàng bàn": [
    usage("几位毕业生一起创办了一家小型设计工作室。", "Jǐ wèi bìyèshēng yìqǐ chuàngbàn le yì jiā xiǎoxíng shèjì gōngzuòshì.", "Một vài sinh viên tốt nghiệp cùng thành lập một xưởng thiết kế nhỏ."),
    usage("她创办的读书会每月举行一次，欢迎附近居民参加。", "Tā chuàngbàn de dúshūhuì měi yuè jǔxíng yí cì, huānyíng fùjìn jūmín cānjiā.", "Câu lạc bộ đọc sách cô thành lập họp mỗi tháng một lần, chào đón cư dân quanh vùng."),
  ],
  "公开|gōng kāi": [
    usage("比赛结束后，评委公开了评分标准和最终结果。", "Bǐsài jiéshù hòu, píngwěi gōngkāi le píngfēn biāozhǔn hé zuìzhōng jiéguǒ.", "Sau cuộc thi, ban giám khảo công bố công khai tiêu chí chấm và kết quả cuối cùng."),
    usage("他不愿公开谈论家里的事情，希望大家尊重隐私。", "Tā bú yuàn gōngkāi tánlùn jiālǐ de shìqing, xīwàng dàjiā zūnzhòng yǐnsī.", "Anh không muốn công khai chuyện gia đình và mong mọi người tôn trọng riêng tư."),
  ],
  "最初|zuì chū": [
    usage("最初我们只打算借两本书，后来发现整套都很有意思。", "Zuìchū wǒmen zhǐ dǎsuàn jiè liǎng běn shū, hòulái fāxiàn zhěng tào dōu hěn yǒuyìsi.", "Ban đầu chúng tôi chỉ định mượn hai cuốn, sau mới thấy cả bộ đều thú vị."),
    usage("这座桥最初是木头搭的，几十年后才改成石桥。", "Zhè zuò qiáo zuìchū shì mùtou dā de, jǐ shí nián hòu cái gǎi chéng shíqiáo.", "Ban đầu cây cầu này được dựng bằng gỗ, vài chục năm sau mới đổi thành cầu đá."),
  ],
  "痛苦|tòng kǔ": [
    usage("失去陪伴多年的老狗让她很痛苦，但朋友一直在身边安慰她。", "Shīqù péibàn duō nián de lǎo gǒu ràng tā hěn tòngkǔ, dàn péngyou yìzhí zài shēnbiān ānwèi tā.", "Mất chú chó già bên mình nhiều năm khiến cô đau lòng, nhưng bạn bè luôn ở bên an ủi."),
    usage("手术后伤口疼得厉害，他痛苦地闭上眼睛等药效发挥。", "Shǒushù hòu shāngkǒu téng de lìhai, tā tòngkǔ de bì shàng yǎnjing děng yàoxiào fāhuī.", "Sau phẫu thuật, vết thương đau dữ dội; anh nhắm mắt chịu đựng chờ thuốc giảm đau phát huy tác dụng."),
  ],
  "微博|wēi bó": [
    usage("她在微博上分享了旅行照片，还回答了朋友的问题。", "Tā zài Wēibó shàng fēnxiǎng le lǚxíng zhàopiàn, hái huídá le péngyou de wèntí.", "Cô chia sẻ ảnh du lịch trên Weibo và còn trả lời câu hỏi của bạn bè."),
    usage("这家博物馆通过官方微博通知了临时闭馆的消息。", "Zhè jiā bówùguǎn tōngguò guānfāng Wēibó tōngzhī le línshí bìguǎn de xiāoxi.", "Bảo tàng này thông báo việc đóng cửa tạm thời qua tài khoản Weibo chính thức."),
  ],
  "称呼|chēng hū": [
    usage("第一次见面时，我不知道该怎么称呼这位年长的邻居。", "Dì-yī cì jiànmiàn shí, wǒ bù zhīdào gāi zěnme chēnghu zhè wèi niánzhǎng de línjū.", "Lần đầu gặp mặt, tôi không biết nên xưng hô với người hàng xóm lớn tuổi này thế nào."),
    usage("在邮件里称呼客户时，最好先确认对方的职位和姓名。", "Zài yóujiàn lǐ chēnghu kèhù shí, zuìhǎo xiān quèrèn duìfāng de zhíwèi hé xìngmíng.", "Khi gọi khách hàng trong email, tốt nhất xác nhận chức vụ và tên họ trước."),
  ],
  "克服|kè fú": [
    usage("她每天练习发音，终于克服了当众说话的紧张。", "Tā měitiān liànxí fāyīn, zhōngyú kèfú le dāngzhòng shuōhuà de jǐnzhāng.", "Cô luyện phát âm mỗi ngày và cuối cùng vượt qua nỗi hồi hộp khi nói trước đám đông."),
    usage("团队一起想办法，克服了设备不足带来的困难。", "Tuánduì yìqǐ xiǎng bànfǎ, kèfú le shèbèi bùzú dàilái de kùnnan.", "Cả nhóm cùng nghĩ cách vượt qua khó khăn do thiếu thiết bị."),
  ],
  "收集|shōu jí": [
    usage("研究人员收集了不同年代的报纸，比较用词的变化。", "Yánjiū rényuán shōují le bù tóng niándài de bàozhǐ, bǐjiào yòngcí de biànhuà.", "Các nhà nghiên cứu sưu tập báo thuộc nhiều thời kỳ để so sánh sự thay đổi từ ngữ."),
    usage("孩子把海边的贝壳收集起来，准备做一幅手工作品。", "Háizi bǎ hǎibiān de bèiké shōují qǐlai, zhǔnbèi zuò yì fú shǒugōng zuòpǐn.", "Đứa trẻ nhặt gom vỏ sò bên biển để làm một tác phẩm thủ công."),
  ],
  "包含|bāo hán": [
    usage("报名费包含教材和午餐，不需要另外交钱。", "Bàomíngfèi bāohán jiàocái hé wǔcān, bù xūyào lìngwài jiāo qián.", "Phí đăng ký đã bao gồm giáo trình và bữa trưa, không cần đóng thêm."),
    usage("这份报告包含三部分：调查结果、问题分析和建议。", "Zhè fèn bàogào bāohán sān bùfen: diàochá jiéguǒ, wèntí fēnxī hé jiànyì.", "Báo cáo này gồm ba phần: kết quả khảo sát, phân tích vấn đề và kiến nghị."),
  ],
  "方言|fāng yán": [
    usage("奶奶用家乡方言讲故事，孩子们听得特别入迷。", "Nǎinai yòng jiāxiāng fāngyán jiǎng gùshi, háizimen tīng de tèbié rùmí.", "Bà kể chuyện bằng phương ngữ quê nhà, bọn trẻ nghe say mê."),
    usage("这部纪录片保留了当地人的方言和真实说法。", "Zhè bù jìlùpiàn bǎoliú le dāngdì rén de fāngyán hé zhēnshí shuōfǎ.", "Phim tài liệu này giữ lại phương ngữ và cách nói chân thực của người địa phương."),
  ],
  "称赞|chēng zàn": [
    usage("经理当着全组的面称赞她处理投诉时很有耐心。", "Jīnglǐ dāngzhe quán zǔ de miàn chēngzàn tā chǔlǐ tóusù shí hěn yǒu nàixīn.", "Quản lý khen cô kiên nhẫn khi xử lý khiếu nại trước cả nhóm."),
    usage("大家都称赞这家小店的服务周到，菜也新鲜。", "Dàjiā dōu chēngzàn zhè jiā xiǎodiàn de fúwù zhōudào, cài yě xīnxiān.", "Mọi người đều khen dịch vụ quán nhỏ chu đáo và món ăn tươi ngon."),
  ],
  "真相|zhēnxiàng": [
    usage("记者查阅了现场记录，终于弄清事故的真相。", "Jìzhě cháyuè le xiànchǎng jìlù, zhōngyú nòng qīng shìgù de zhēnxiàng.", "Phóng viên xem lại biên bản hiện trường và cuối cùng làm rõ sự thật vụ tai nạn."),
    usage("他不想隐瞒真相，于是主动向家人说明了误会。", "Tā bù xiǎng yǐnmán zhēnxiàng, yúshì zhǔdòng xiàng jiārén shuōmíng le wùhuì.", "Anh không muốn che giấu sự thật nên chủ động giải thích hiểu lầm với gia đình."),
  ],
  "佩服|pèi fú": [
    usage("我很佩服她面对困难仍然冷静解决问题的能力。", "Wǒ hěn pèifú tā miànduì kùnnan réngrán lěngjìng jiějué wèntí de nénglì.", "Tôi khâm phục khả năng vẫn bình tĩnh giải quyết vấn đề khi đối mặt khó khăn của cô ấy."),
    usage("大家都佩服老木匠的手艺，他不用量尺也能做得很准。", "Dàjiā dōu pèifú lǎo mùjiàng de shǒuyì, tā bú yòng liángchǐ yě néng zuò de hěn zhǔn.", "Mọi người khâm phục tay nghề người thợ mộc già; ông làm rất chuẩn dù không dùng thước."),
  ],
  "开放|kāi fàng": [
    usage("市图书馆周末延长开放时间，方便上班族借书。", "Shì túshūguǎn zhōumò yáncháng kāifàng shíjiān, fāngbiàn shàngbānzú jièshū.", "Thư viện thành phố kéo dài giờ mở cửa cuối tuần để người đi làm tiện mượn sách."),
    usage("这座公园向公众开放以后，附近居民多了散步的地方。", "Zhè zuò gōngyuán xiàng gōngzhòng kāifàng yǐhòu, fùjìn jūmín duō le sànbù de dìfang.", "Sau khi công viên mở cửa cho công chúng, cư dân quanh đó có thêm chỗ đi dạo."),
  ],
  "下载|xià zǎi": [
    usage("请先下载报名表，填写完以后再发回邮箱。", "Qǐng xiān xiàzǎi bàomíngbiǎo, tiánxiě wán yǐhòu zài fā huí yóuxiāng.", "Hãy tải biểu mẫu đăng ký xuống trước, điền xong rồi gửi lại qua email."),
    usage("手机存储空间不够了，我把几段旧视频下载到电脑上保存。", "Shǒujī cúnchǔ kōngjiān bú gòu le, wǒ bǎ jǐ duàn jiù shìpín xiàzǎi dào diànnǎo shàng bǎocún.", "Điện thoại hết chỗ lưu, tôi tải vài video cũ về máy tính để giữ."),
  ],
  "识别|shíbié": [
    usage("相机可以识别二维码，打开网页后就能查看展品介绍。", "Xiàngjī kěyǐ shíbié èrwéimǎ, dǎkāi wǎngyè hòu jiù néng chákàn zhǎnpǐn jièshào.", "Máy ảnh có thể nhận diện mã QR; mở trang web là xem được giới thiệu hiện vật."),
    usage("多年没见后，她还是一眼就识别出了儿时的朋友。", "Duō nián méi jiàn hòu, tā háishi yì yǎn jiù shíbié chū le érshí de péngyou.", "Sau nhiều năm không gặp, cô vẫn nhận ra người bạn thuở nhỏ ngay lập tức."),
  ],
  "查询|chá xún": [
    usage("出发前先查询列车时刻，免得到了车站才发现改点。", "Chūfā qián xiān cháxún lièchē shíkè, miǎnde dào le chēzhàn cái fāxiàn gǎidiǎn.", "Trước khi đi hãy tra giờ tàu để khỏi đến ga mới biết lịch đã đổi."),
    usage("患者可以用身份证号码查询体检报告。", "Huànzhě kěyǐ yòng shēnfènzhèng hàomǎ cháxún tǐjiǎn bàogào.", "Bệnh nhân có thể tra báo cáo khám sức khỏe bằng số căn cước."),
  ],
  "物理|wù lǐ": [
    usage("学物理时，他喜欢用生活中的例子理解抽象概念。", "Xué wùlǐ shí, tā xǐhuan yòng shēnghuó zhōng de lìzi lǐjiě chōuxiàng gàiniàn.", "Khi học vật lý, anh thích dùng ví dụ đời sống để hiểu khái niệm trừu tượng."),
    usage("物理变化不会产生新物质，比如冰融化成水。", "Wùlǐ biànhuà bú huì chǎnshēng xīn wùzhì, bǐrú bīng rónghuà chéng shuǐ.", "Biến đổi vật lý không tạo ra chất mới, chẳng hạn băng tan thành nước."),
  ],
  "完善|wán shàn": [
    usage("社区根据居民意见完善了停车规定，减少了门口拥堵。", "Shèqū gēnjù jūmín yìjiàn wánshàn le tíngchē guīdìng, jiǎnshǎo le ménkǒu yōngdǔ.", "Khu dân cư hoàn thiện quy định đỗ xe theo ý kiến cư dân, giảm ùn tắc trước cổng."),
    usage("这份计划还不完善，我们需要补上预算和时间安排。", "Zhè fèn jìhuà hái bù wánshàn, wǒmen xūyào bǔ shàng yùsuàn hé shíjiān ānpái.", "Kế hoạch này chưa hoàn chỉnh; chúng ta cần bổ sung ngân sách và lịch trình."),
  ],
  "退休|tuì xiū": [
    usage("父亲退休以后开始学画画，每周去社区上两次课。", "Fùqīn tuìxiū yǐhòu kāishǐ xué huàhuà, měi zhōu qù shèqū shàng liǎng cì kè.", "Sau khi nghỉ hưu, cha bắt đầu học vẽ và đến trung tâm cộng đồng học hai buổi mỗi tuần."),
    usage("她在这所学校工作了三十年，明年就要退休了。", "Tā zài zhè suǒ xuéxiào gōngzuò le sānshí nián, míngnián jiù yào tuìxiū le.", "Cô làm ở trường này ba mươi năm và năm sau sẽ nghỉ hưu."),
  ],
  "追求|zhuī qiú": [
    usage("他一直追求更高的写作水平，每天都坚持修改文章。", "Tā yìzhí zhuīqiú gèng gāo de xiězuò shuǐpíng, měitiān dōu jiānchí xiūgǎi wénzhāng.", "Anh luôn theo đuổi trình độ viết cao hơn và kiên trì sửa bài mỗi ngày."),
    usage("选择工作时，她不只追求收入，也看重团队气氛。", "Xuǎnzé gōngzuò shí, tā bù zhǐ zhuīqiú shōurù, yě kànzhòng tuánduì qìfēn.", "Khi chọn việc, cô không chỉ tìm kiếm thu nhập mà còn coi trọng không khí nhóm."),
  ],
  "情缘|qíngyuán": [
    usage("他们因共同的汉字兴趣结下情缘，后来一起整理古籍。", "Tāmen yīn gòngtóng de Hànzì xìngqù jiéxià qíngyuán, hòulái yìqǐ zhěnglǐ gǔjí.", "Họ nên duyên nhờ cùng yêu thích chữ Hán, sau này cùng nhau chỉnh lý sách cổ."),
    usage("这对老人年轻时相识，几十年的情缘一直没有断。", "Zhè duì lǎorén niánqīng shí xiāngshí, jǐ shí nián de qíngyuán yìzhí méiyǒu duàn.", "Hai cụ quen nhau từ thuở trẻ, mối tình duyên mấy chục năm chưa từng đứt đoạn."),
  ],
  "繁体（字）|fántǐ (zì)": [
    usage("读这本旧报纸时，我得先查几个繁体字的写法。", "Dú zhè běn jiù bàozhǐ shí, wǒ děi xiān chá jǐ ge fántǐzì de xiěfǎ.", "Đọc tờ báo cũ này, trước tiên tôi phải tra cách viết vài chữ phồn thể."),
    usage("这家书店同时出售繁体字和简体字版本的词典。", "Zhè jiā shūdiàn tóngshí chūshòu fántǐzì hé jiǎntǐzì bǎnběn de cídiǎn.", "Hiệu sách này bán từ điển bản chữ phồn thể và giản thể."),
  ],
  "简体（字）|jiǎntǐ (zì)": [
    usage("这份通知用简体字打印，方便大多数读者阅读。", "Zhè fèn tōngzhī yòng jiǎntǐzì dǎyìn, fāngbiàn dàduōshù dúzhě yuèdú.", "Thông báo này được in bằng chữ giản thể để đa số độc giả dễ đọc."),
    usage("老师让我们把这几个繁体字改写成简体字。", "Lǎoshī ràng wǒmen bǎ zhè jǐ ge fántǐzì gǎixiě chéng jiǎntǐzì.", "Giáo viên bảo chúng tôi đổi mấy chữ phồn thể này sang chữ giản thể."),
  ],
  "挂号|guà hào": [
    usage("她一早到医院挂号，随后去内科排队等医生。", "Tā yì zǎo dào yīyuàn guàhào, suíhòu qù nèikē páiduì děng yīshēng.", "Sáng sớm cô đến bệnh viện đăng ký khám, rồi xếp hàng ở khoa nội chờ bác sĩ."),
    usage("现在可以在手机上挂号，不必天没亮就去窗口排队。", "Xiànzài kěyǐ zài shǒujī shàng guàhào, bú bì tiān méi liàng jiù qù chuāngkǒu páiduì.", "Bây giờ có thể đặt lịch khám trên điện thoại, không cần đến quầy xếp hàng từ tinh mơ."),
  ],
  "内科|nèi kē": [
    usage("咳嗽一直不好，他挂了内科的号去医院检查。", "Késou yìzhí bù hǎo, tā guà le nèikē de hào qù yīyuàn jiǎnchá.", "Ho mãi không khỏi, anh đăng ký khám khoa nội ở bệnh viện."),
    usage("内科医生看过检查结果后，建议她多休息几天。", "Nèikē yīshēng kàn guo jiǎnchá jiéguǒ hòu, jiànyì tā duō xiūxi jǐ tiān.", "Sau khi xem kết quả kiểm tra, bác sĩ nội khoa khuyên cô nghỉ thêm vài ngày."),
  ],
  "频道|pín dào": [
    usage("这个频道每天早上播放新闻，晚上介绍各地美食。", "Zhège píndào měitiān zǎoshang bōfàng xīnwén, wǎnshang jièshào gèdì měishí.", "Kênh này phát tin tức mỗi sáng và giới thiệu món ngon các vùng vào buổi tối."),
    usage("我把儿童频道设成收藏，孩子找动画片更方便。", "Wǒ bǎ értóng píndào shè chéng shōucáng, háizi zhǎo dònghuàpiàn gèng fāngbiàn.", "Tôi lưu kênh thiếu nhi vào mục yêu thích để con tìm phim hoạt hình tiện hơn."),
  ],
  "人民币|rén mín bì": [
    usage("这家店只收人民币现金，出国前记得换好钱。", "Zhè jiā diàn zhǐ shōu rénmínbì xiànjīn, chūguó qián jìde huàn hǎo qián.", "Cửa hàng này chỉ nhận tiền mặt nhân dân tệ, nhớ đổi tiền trước khi ra nước ngoài."),
    usage("人民币汇率有变化，付款前最好再确认一次金额。", "Rénmínbì huìlǜ yǒu biànhuà, fùkuǎn qián zuìhǎo zài quèrèn yí cì jīn'é.", "Tỷ giá nhân dân tệ có thay đổi, tốt nhất xác nhận lại số tiền trước khi thanh toán."),
  ],
  "双方|shuāng fāng": [
    usage("双方交换了联系方式，约好下周继续讨论合作细节。", "Shuāngfāng jiāohuàn le liánxì fāngshì, yuē hǎo xià zhōu jìxù tǎolùn hézuò xìjié.", "Hai bên trao đổi thông tin liên lạc và hẹn tuần sau tiếp tục bàn chi tiết hợp tác."),
    usage("争议发生后，双方都同意先听完对方的解释。", "Zhēngyì fāshēng hòu, shuāngfāng dōu tóngyì xiān tīng wán duìfāng de jiěshì.", "Sau khi xảy ra tranh chấp, cả hai bên đều đồng ý nghe hết lời giải thích của bên kia trước."),
  ],
  "问候|wèn hòu": [
    usage("搬到新社区后，她挨家挨户拜访邻居，送上问候。", "Bān dào xīn shèqū hòu, tā āijiā āihù bàifǎng línjū, sòng shàng wènhòu.", "Chuyển đến khu mới, cô thăm từng nhà hàng xóm và gửi lời hỏi thăm."),
    usage("听说老师住院了，我们打电话问候他的身体情况。", "Tīngshuō lǎoshī zhùyuàn le, wǒmen dǎ diànhuà wènhòu tā de shēntǐ qíngkuàng.", "Nghe thầy nhập viện, chúng tôi gọi điện hỏi thăm sức khỏe của thầy."),
  ],
  "香肠|xiāng cháng": [
    usage("野餐时她切了几片香肠，和面包、奶酪一起摆在桌上。", "Yěcān shí tā qiē le jǐ piàn xiāngcháng, hé miànbāo, nǎilào yìqǐ bǎi zài zhuō shàng.", "Trong buổi dã ngoại, cô cắt vài lát xúc xích bày cùng bánh mì và phô mai."),
    usage("这家店自己灌香肠，顾客可以选择辣味或原味。", "Zhè jiā diàn zìjǐ guàn xiāngcháng, gùkè kěyǐ xuǎnzé làwèi huò yuánwèi.", "Quán này tự làm xúc xích, khách có thể chọn vị cay hoặc nguyên bản."),
  ],
  "摘|zhāi": [
    usage("篮子装满以后，孩子们就不再摘树上的橘子了。", "Lánzi zhuāng mǎn yǐhòu, háizimen jiù bú zài zhāi shù shàng de júzi le.", "Giỏ đầy rồi, bọn trẻ không hái quýt trên cây nữa."),
    usage("她摘下眼镜擦干净，再继续看桌上的说明书。", "Tā zhāi xià yǎnjìng cā gānjìng, zài jìxù kàn zhuō shàng de shuōmíngshū.", "Cô tháo kính xuống lau sạch rồi tiếp tục xem hướng dẫn trên bàn."),
  ],
  "总算|zǒng suàn": [
    usage("等了两个小时，医生总算叫到了他的名字。", "Děng le liǎng ge xiǎoshí, yīshēng zǒngsuàn jiào dào le tā de míngzi.", "Đợi hai tiếng, cuối cùng bác sĩ cũng gọi đến tên anh."),
    usage("大家反复检查了好几遍，总算找到了文件里的错误。", "Dàjiā fǎnfù jiǎnchá le hǎo jǐ biàn, zǒngsuàn zhǎodào le wénjiàn lǐ de cuòwù.", "Mọi người kiểm tra đi kiểm tra lại mấy lần, cuối cùng cũng tìm thấy lỗi trong tài liệu."),
  ],
};
